export const id = 158;
export const ids = [158];
export const modules = {
  37546: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      g: () => Ct,
      h: () => Wt,
      j: () => Vt
    });
    var dt = bt(37536),
      qt = bt(11);
    const Kt = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Wt(tt) {
      if (tt instanceof WebAssembly.RuntimeError) return !0;
      const jt = tt instanceof Error ? tt.stack : void 0;
      return "string" === typeof jt && Kt.test(jt)
    }

    function Dt(tt, jt, bt) {
      var qt;
      const Wt = tt instanceof Error ? tt.name : "thrown",
        Dt = (tt instanceof Error && null !== (qt = tt.stack) && void 0 !== qt ? qt : "").split("\n").filter((tt => Kt.test(tt))).slice(0, 8).map((tt => tt.trim())),
        Qt = null === jt ? "wasm memory unknown" : `wasm memory ${Math.round(jt/2**20)} MB`,
        Ct = null === bt.panic ? "" : `, panic: ${(0,dt.h)(bt.panic)}`,
        Jt = `${Wt}: ${tt instanceof Error?tt.message:String(tt)}`;
      return `${(0,dt.m)(bt.kind,bt.refusedBytes)} ${Jt} (${Qt})${Ct}${Dt.length>0?` | ${Dt.join(" < ")}`:""}`
    }
    const Qt = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Ct(tt) {
      var jt;
      let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(tt instanceof Error) || !Qt.test(tt.message)) return {};
      if (!("detached" in bt)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, qt.T)(null === (jt = (0, qt.K)(bt, "detached")) || void 0 === jt ? void 0 : jt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Jt = 500;

    function Vt(tt) {
      let jt = "[object Object]";
      try {
        jt = String(tt)
      } catch {}
      if ("[object Object]" !== jt) return jt;
      try {
        var bt, dt;
        return null !== (bt = null === (dt = JSON.stringify(tt)) || void 0 === dt ? void 0 : dt.slice(0, Jt)) && void 0 !== bt ? bt : jt
      } catch {
        return jt
      }
    }
  },
  37577: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => tj,
      f: () => qj,
      j: () => ft,
      k: () => bj,
      m: () => wt,
      p: () => At
    });
    var dt = bt(2395),
      qt = bt(2421),
      Kt = bt(7578),
      Wt = bt(5479),
      Dt = bt(2413),
      Qt = bt(2404);
    const Ct = "bloxd-wasmDownloaded",
      Jt = 12;

    function Vt(tt) {
      return tt.pathname.slice(tt.pathname.lastIndexOf("/") + 1)
    }

    function pt() {
      try {
        if ("undefined" === typeof localStorage) return null;
        const tt = JSON.parse(localStorage.getItem(Ct) ?? "[]");
        return Array.isArray(tt) ? tt.filter((tt => "string" === typeof tt)) : []
      } catch (tt) {
        return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", tt), null
      }
    }
    const It = Reflect.apply,
      Tt = "undefined" === typeof Worker ? void 0 : Worker,
      nt = Tt?.prototype.postMessage,
      ot = Tt?.prototype.terminate,
      rt = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      it = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Rt = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      zt = function() {
        try {
          return (0, Wt.m)(Tt, "Worker", !0) && (0, Wt.m)(nt, "postMessage") && (0, Wt.m)(ot, "terminate") && (0, Wt.m)(Rt, "buffer") && void 0 !== rt && void 0 !== it
        } catch {
          return !1
        }
      }();
    let lt = !1;

    function Bt() {
      return zt && !lt
    }
    class Yt {
      worker = null;
      failed = !1;
      constructor() {
        if (Bt()) try {
          this.worker = vt(), It(rt, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const tt = this.worker;
        if (this.worker = null, null !== tt && this.failed) throw It(ot, tt, []), new Error("it did not run");
        return tt
      }
      stop() {
        const tt = this.worker;
        this.worker = null, null !== tt && It(ot, tt, [])
      }
    }
    class Nt {
      decoded;
      worker;
      reject;
      constructor(tt, jt, bt, dt, Kt) {
        try {
          this.worker = Kt?.take() ?? vt()
        } catch (Ct) {
          throw lt = !0, new Error(`The zstd decoder's worker did not start: ${(0,Dt.c)(Ct)}`)
        }
        const Wt = this.worker;
        this.decoded = (0, qt.f)(((jt, qt) => {
          this.reject = qt;
          const Kt = (tt, jt) => {
            It(rt, Wt, [tt, jt])
          };
          Kt("message", (tt => {
            dt();
            try {
              const dt = It(it, tt, []);
              if (!0 === dt) jt();
              else {
                if ("string" === typeof dt) throw dt.startsWith(Dt.b) && (lt = !0), new Error(dt);
                bt(dt, It(Qt.w, dt, []))
              }
            } catch (Ct) {
              qt(Ct)
            }
          })), Kt("error", (() => {
            lt = !0, qt(new Error("The zstd decoder's worker did not run"))
          })), Kt("messageerror", (() => {
            qt(new Error(`${tt}'s decoder sent a piece that could not be read`))
          }))
        })), (0, Qt.W)(this.decoded), It(nt, Wt, [
          [tt, jt]
        ])
      }
      push(tt) {
        It(nt, this.worker, [tt, [It(Rt, tt, [])]])
      }
      end() {
        It(nt, this.worker, [null])
      }
      markWorkerFailed() {
        lt = !0
      }
      fail(tt) {
        this.reject(tt), this.terminate()
      }
      terminate() {
        It(ot, this.worker, [])
      }
    }

    function vt() {
      if (globalThis.Worker !== Tt) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(bt.p + bt.u(80), bt.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Ot = Reflect.apply,
      St = ArrayBuffer,
      Mt = "undefined" === typeof Response ? void 0 : Response,
      Ht = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      ct = function() {
        let tt;
        void 0 !== Ht && new Ht({
          __proto__: null,
          start(jt) {
            const {
              enqueue: bt,
              close: dt,
              error: qt
            } = Object.getPrototypeOf(jt);
            tt = {
              enqueue: bt,
              close: dt,
              error: qt
            }
          }
        }, {
          __proto__: null
        });
        return tt
      }(),
      st = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== ct && (0, Wt.m)(Mt, "Response", !0) && (0, Wt.m)(Ht, "ReadableStream", !0) && (0, Wt.m)(ct.enqueue, "enqueue") && (0, Wt.m)(ct.close, "close") && (0, Wt.m)(ct.error, "error") && (0, Wt.m)(Qt.Y, "body") && (0, Wt.m)(Qt.O, "getReader") && (0, Wt.m)(Qt.X, "read")
        } catch {
          return !1
        }
      }();
    async function mt(tt, jt, bt, dt, Kt, Wt, Ct) {
      const Jt = new St(jt),
        {
          controller: Vt,
          compiled: pt
        } = function(tt) {
          try {
            let tt;
            const jt = new Ht({
                __proto__: null,
                start(jt) {
                  tt = jt
                }
              }, {
                __proto__: null
              }),
              bt = new Mt(jt, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: tt,
              compiled: (0, Qt.W)((0, Qt.A)((0, Qt.cb)(bt)))
            }
          } catch (jt) {
            throw new Error(`${tt} could not be streamed into a compile: ${(0,Dt.c)(jt)}`)
          }
        }(tt),
        {
          enqueue: It,
          close: Tt,
          error: nt
        } = ct,
        ot = tt => {
          try {
            Ot(nt, Vt, [tt])
          } catch {}
        };
      let rt = 0;
      const it = (bt, dt) => {
        if (rt + dt > jt) throw new Error(`${tt} decoded past its module's ${jt} bytes`);
        Ot(Qt.Z, new Qt.n(Jt), [new Qt.n(bt), rt]);
        try {
          Ot(It, Vt, [new Qt.n(Jt, rt, dt)])
        } catch {}
        rt += dt
      };
      let Rt, zt;
      try {
        Rt = new Nt(tt, jt, it, dt, Ct)
      } catch (vt) {
        throw ot(vt), vt
      }
      const lt = tt => {
        Rt.fail(tt), void 0 !== zt && et(zt)
      };
      let Bt = !1;
      bt.addEventListener("abort", (() => {
        Bt && Rt.markWorkerFailed(), lt(new Error(`${tt} stalled`))
      }), {
        once: !0
      }), (0, qt.r)(pt, (() => {}), lt);
      try {
        let Wt;
        try {
          Wt = await fetch(tt, {
            signal: bt
          })
        } catch (vt) {
          throw new Error(`Fetching ${tt} failed: ${(0,Dt.c)(vt)}`)
        }
        const {
          ok: Ct,
          status: Jt,
          body: Vt
        } = function(tt, jt) {
          try {
            const {
              ok: tt,
              status: bt
            } = jt;
            return {
              ok: tt,
              status: bt,
              body: Ot(Qt.Y, jt, [])
            }
          } catch {
            throw new Error(`${tt} came in a response a page script made`)
          }
        }(tt, Wt);
        if (!Ct) throw new Error(`Fetching ${tt} failed: HTTP ${Jt}`);
        dt();
        const pt = Ot(Qt.O, Vt, []);
        zt = pt;
        const It = () => {
          et(pt)
        };
        for ((0, qt.r)(Rt.decoded, It, It);;) {
          let jt;
          try {
            jt = await Ot(Qt.X, pt, [])
          } catch (vt) {
            throw new Error(`Downloading ${tt} failed: ${(0,Dt.c)(vt)}`)
          }
          if (jt.done) break;
          dt(), Rt.push(jt.value)
        }
        if (Bt = !0, Rt.end(), await Rt.decoded, Kt(), rt !== jt) throw new Error(`${tt} ended before its module did`)
      } catch (vt) {
        throw ot(vt), lt(vt), vt
      }
      Rt.terminate();
      try {
        Ot(Tt, Vt, [])
      } catch {}
      const Yt = await pt;
      return void 0 !== Wt && await (0, Qt.x)(tt, new Qt.n(Jt), {
        sha256: Wt.sha256,
        onMismatch: () => {}
      }), Yt
    }

    function et(tt) {
      try {
        (0, Qt.W)(tt.cancel())
      } catch {}
    }
    const Ut = ".zst.bin",
      Gt = 1e3;
    let xt = null;

    function ht(tt) {
      return xt ??= function() {
        const tt = new Map,
          jt = "bloxd_wasm_webgpu:5238928,bloxd_wasm_webgl:5662882,bloxd_wasm_webgl1:4934167,bloxd_wasm_workers:203635,bloxd_wasm_models:478484,bloxd_wasm_client:3741670";
        for (const bt of jt?.split(",") ?? []) {
          const [jt = "", dt] = bt.split(":"), qt = Number(dt);
          Number.isInteger(qt) && qt > 0 && tt.set(jt, qt)
        }
        return tt
      }(), xt.get(tt)
    }
    async function Zt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dt = ht(tt.name);
      if (void 0 === dt) return Pt(await ut(tt, jt, bt), "cold-wasm");
      const Kt = st ? new Yt : null;
      let Wt;
      try {
        if (Ct = tt.url(), pt()?.includes(Vt(Ct)) && await async function(tt) {
            const jt = new AbortController;
            let bt;
            const dt = (0, qt.f)((tt => {
              bt = setTimeout((() => {
                jt.abort(), tt(null)
              }), Gt)
            }));
            try {
              const bt = fetch(tt.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: jt.signal
                }),
                Kt = await (0, qt.n)([bt, dt]);
              return !!Kt?.ok && ((0, Qt.W)(Kt.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(bt)
            }
          }(tt.url())) return Kt?.stop(), await async function(tt, jt, bt, dt) {
          let qt = !1;
          const Kt = bt && {
            sha256: bt.sha256,
            onMismatch: () => {
              qt = !0
            }
          };
          try {
            return Pt(await ut(tt, Kt, dt), "warm")
          } catch (Wt) {
            const dt = await gt(tt, jt, bt, null);
            if (null === dt) throw qt && bt.onMismatch(), Wt;
            return console.warn(`${tt.url().href} from the HTTP cache failed: ${(0,Dt.c)(Wt)}: loaded its copy instead`), Pt(dt, qt ? "warm-refused" : "warm-broken")
          }
        }(tt, dt, jt, bt);
        Wt = await gt(tt, dt, jt, Kt)
      } finally {
        Kt?.stop()
      }
      var Ct;
      return null !== Wt ? Pt(Wt, "cold-worker") : Pt(await ut(tt, jt, bt), "cold-wasm")
    }

    function Pt(tt, jt) {
      return {
        __proto__: null,
        module: tt,
        path: jt
      }
    }

    function ut(tt, jt, bt) {
      return void 0 === ht(tt.name) ? (0, Qt.F)(tt.url(), jt, bt) : (0, Qt.F)(tt.url(), jt, {
        ...bt,
        hideThen: !0,
        onDownloaded: () => {
          ! function(tt) {
            const jt = pt();
            if (null === jt) return;
            const bt = Vt(tt),
              dt = jt.filter((tt => tt !== bt));
            dt.push(bt);
            try {
              localStorage.setItem(Ct, JSON.stringify(dt.slice(-Jt)))
            } catch (qt) {
              console.warn(`Bloxd wasm: ${bt} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, qt)
            }
          }(tt.url()), bt.onDownloaded?.()
        }
      })
    }
    async function gt(tt, jt, bt, dt) {
      if (!st || !Bt()) return null;
      const qt = tt.url(),
        Kt = `${qt.href}${Ut}`;
      try {
        return await (0, Qt._)(Kt, ((tt, qt, Wt) => mt(Kt, jt, tt, qt, Wt, bt, dt)))
      } catch (Wt) {
        return console.warn(`${(0,Dt.c)(Wt)}: loading ${qt.href} instead`), null
      }
    }
    let Xt = null,
      Et = !1;
    const Ft = new Map,
      yt = new Map;
    let Lt = null;

    function kt(tt) {
      const jt = jt => tt.filter((tt => Ft.get(tt)?.state === jt)).length,
        bt = jt("compiled");
      return bt > 0 && bt === tt.length ? "compiled" : bt + jt("compiling") > 0 ? "compiling" : "none"
    }

    function ft() {
      return Lt ?? kt([...Ft.keys()])
    }

    function wt(tt, jt, bt) {
      return null === Xt ? Xt = jj(tt, jt, bt?.memoryMaximumBytes) : tt !== Xt.build ? console.warn(`Bloxd wasm: ${tt.name} was asked for after ${Xt.build.name} started loading, which this thread keeps`) : jt.name !== Xt.workers.name && console.warn(`Bloxd wasm: ${jt.name} was asked for workers after ${Xt.workers.name}, which this thread keeps`), bt?.reloadFailedDownload && !Et && (0, dt.fb)() && (Et = !0, Xt = jj(Xt.build, Xt.workers, Xt.memoryMaximumBytes)), Xt.loaded
    }

    function At(tt) {
      return null === Xt ? (0, qt.f)((tt => {
        tt(!1)
      })) : ((0, dt.bb)() && (Xt = jj(Xt.build, Xt.workers, tt ?? Xt.memoryMaximumBytes)), Xt.loaded)
    }

    function tj(tt, jt) {
      if (null !== Xt) return (0, qt.d)([]);
      const bt = tt.filter((tt => !Ft.has(tt.name))).map((tt => {
        const bt = new AbortController,
          dt = {
            compiled: ut(tt, (0, Kt.b)(tt.name), {
              priority: jt,
              Gt: bt.signal,
              onDownloaded: () => {
                dt.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  dt.downloaded = !1, null !== Xt && bt.abort()
                }
              }
            }),
            cancel: bt,
            downloaded: !1,
            state: "compiling"
          };
        return Ft.set(tt.name, dt), (0, qt.f)((jt => {
          (0, qt.r)(dt.compiled, (() => {
            dt.downloaded = !0, dt.state = "compiled", jt()
          }), (qt => {
            dt.state = "failed", bt.signal.aborted || console.warn(`Bloxd wasm: ${tt.name}'s compile ahead of the load failed: the load compiles it afresh`, qt), jt()
          }))
        }))
      }));
      return (0, qt.d)(bt)
    }

    function jj(tt, jt, bt) {
      Lt ??= kt(jt.name === tt.name ? [tt.name] : [tt.name, jt.name]);
      const Kt = (0, dt.J)((async () => {
        (0, Wt.F)(), yt.clear();
        const bt = dj(tt),
          dt = jt.name === tt.name ? bt : dj(jt);
        for (const {
            cancel: tt
          }
          of Ft.values()) tt.abort();
        Ft.clear(), await (0, qt.d)([bt, dt]);
        const Kt = await bt,
          Dt = await dt;
        return (0, Wt.F)(), {
          module: Kt,
          workerModule: Dt
        }
      }), tt, bt);
      return {
        build: tt,
        workers: jt,
        memoryMaximumBytes: bt,
        loaded: Kt
      }
    }

    function bj(tt) {
      return yt.get(tt)
    }

    function dj(tt) {
      const jt = performance.now(),
        bt = Ft.get(tt.name);
      Ft.delete(tt.name);
      const dt = !0 === bt?.downloaded ? bt : void 0;
      return void 0 !== bt && void 0 === dt && bt.cancel.abort(), (0, qt.f)(((bt, Kt) => {
        const Wt = (dt, qt) => {
            yt.set(tt.name, {
              path: qt,
              ms: performance.now() - jt
            }), bt(dt)
          },
          Dt = () => {
            (0, qt.r)(Kj(tt), (tt => {
              let {
                module: jt,
                path: bt
              } = tt;
              Wt(jt, bt)
            }), Kt)
          };
        void 0 === dt ? Dt() : (0, qt.r)(dt.compiled, (tt => {
          Wt(tt, "ahead")
        }), Dt)
      }))
    }
    async function qj(tt, jt) {
      const {
        module: bt
      } = await Kj(tt, {
        retries: jt
      });
      return bt
    }
    async function Kj(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await Zt(tt, (0, Kt.b)(tt.name), jt)
    }
  },
  7578: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(2404);
    const qt = {
      bloxd_wasm: () => "50c7085a2399dca97e37e05c069f99aea0d205a5cceca6908ba771d57b684cd0",
      bloxd_wasm_client: () => "7f9fa7f7318503b0f90e18aba9bc237b2148c6e02a8767a3f372026555d16915",
      bloxd_wasm_workers: () => "5b8ce2faefe4d1651937185e995819aa8fd159a28fc27c6b5156db62a351275b",
      bloxd_wasm_models: () => "8abf2c6aeb2d0a9aaacd1c7a5230ca6e5d1053d2490209aa140f84f841eb6e6d",
      bloxd_wasm_webgpu: () => "995d22dd3af3a8508fe9766eafb529048d340b73d22416112fb8ad68aff198d0",
      bloxd_wasm_webgl: () => "29f96392c66b8acd61d7701a96daa6e26403d380a4f4d666f55ee9e25e8ee301",
      bloxd_wasm_webgl1: () => "91d48e1a6299074394bcb41a399932e56ab19b62a83d2142ddee4aaef6534208",
      bloxd_wasm_replay: () => "cab7a914a58948ac85cf84508104813afa67486331775c97d2e65379d9a4669b",
      bloxd_wasm_recorder: () => "217e4540fa3c9ec64a17b147583aafdb444cd2ebb5b8142ac0011448d2e2960a",
      bloxd_wasm_anim: () => "94666bb0633e6d863f815a7e664f8cbe73980916aa10f88eeef725e4ec6e39c4",
      bloxd_wasm_textures: () => "8f214bd6926344a2a048132f501b86de56a0136bc3cff1fe098114c6d31f5b1e",
      bloxd_wasm_shader_pack: () => "cfea49348eb36e65c5c344edbd940df3dbe50189242f85b89df8fb789fb588e3"
    };
    var Kt = bt(5479);

    function Wt(tt) {
      const jt = Object.prototype.hasOwnProperty.call(qt, tt) ? qt[tt]() : void 0;
      if (void 0 !== jt) return {
        sha256: jt,
        onMismatch: Kt.C
      };
      throw new dt.i(`${tt} has no release digest, so this build refuses it`)
    }
  },
  37536: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      f: () => Kt,
      h: () => Qt,
      j: () => Wt,
      m: () => qt
    });
    const dt = /^alloc_failed (\d+) bytes$/;

    function qt(tt, jt) {
      return Kt(tt, jt) ? `trap=alloc_failed ${jt} bytes` : `trap=${tt}`
    }

    function Kt(tt, jt) {
      return "unreachable" === tt && jt > 0
    }

    function Wt(tt, jt, bt) {
      const dt = function(tt) {
        return tt instanceof WebAssembly.RuntimeError ? /unreachable/i.test(tt.message) ? "unreachable" : /out of bounds/i.test(tt.message) ? "out_of_bounds" : "runtime_error" : (tt instanceof RangeError || tt instanceof Error && "InternalError" === tt.name) && /call stack|recursion/i.test(tt.message) ? "stack_overflow" : "js_error"
      }(tt);
      if ("unreachable" !== dt) return {
        kind: dt,
        panic: null,
        refusedBytes: 0
      };
      const qt = jt(),
        Kt = bt();
      return {
        kind: dt,
        panic: Kt > 0 ? null : qt,
        refusedBytes: Kt
      }
    }
    const Dt = 300;

    function Qt(tt) {
      return tt.replace(/\s*\n\s*/g, " / ").slice(0, Dt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);