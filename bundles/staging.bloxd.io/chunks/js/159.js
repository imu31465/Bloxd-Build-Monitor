export const id = 159;
export const ids = [159];
export const modules = {
  38390: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => te,
      f: () => BM,
      i: () => je,
      l: () => MM,
      n: () => se,
      o: () => he
    });
    var Be = Pe(2610),
      fe = Pe(2628),
      Ee = Pe(7834),
      Ne = Pe(5785),
      Qe = Pe(2621),
      Fe = Pe(2614);
    const ge = "bloxd-wasmDownloaded",
      Ue = 12;

    function Ke(ee) {
      return ee.pathname.slice(ee.pathname.lastIndexOf("/") + 1)
    }

    function ke() {
      try {
        if ("undefined" === typeof localStorage) return null;
        const ee = JSON.parse(localStorage.getItem(ge) ?? "[]");
        return Array.isArray(ee) ? ee.filter((ee => "string" === typeof ee)) : []
      } catch (ee) {
        return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", ee), null
      }
    }
    const ie = Reflect.apply,
      de = "undefined" === typeof Worker ? void 0 : Worker,
      me = de?.prototype.postMessage,
      Oe = de?.prototype.terminate,
      Re = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      ue = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Ze = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Se = function() {
        try {
          return (0, Ne.k)(de, "Worker", !0) && (0, Ne.k)(me, "postMessage") && (0, Ne.k)(Oe, "terminate") && (0, Ne.k)(Ze, "buffer") && void 0 !== Re && void 0 !== ue
        } catch {
          return !1
        }
      }();
    let re = !1;

    function Ie() {
      return Se && !re
    }
    class De {
      worker = null;
      failed = !1;
      constructor() {
        if (Ie()) try {
          this.worker = ve(), ie(Re, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ee = this.worker;
        if (this.worker = null, null !== ee && this.failed) throw ie(Oe, ee, []), new Error("it did not run");
        return ee
      }
      stop() {
        const ee = this.worker;
        this.worker = null, null !== ee && ie(Oe, ee, [])
      }
    }
    class be {
      decoded;
      worker;
      reject;
      constructor(ee, Me, Pe, Be, Ee) {
        try {
          this.worker = Ee?.take() ?? ve()
        } catch (ge) {
          throw re = !0, new Error(`The zstd decoder's worker did not start: ${(0,Qe.g)(ge)}`)
        }
        const Ne = this.worker;
        this.decoded = (0, fe.j)(((Me, fe) => {
          this.reject = fe;
          const Ee = (ee, Me) => {
            ie(Re, Ne, [ee, Me])
          };
          Ee("message", (ee => {
            Be();
            try {
              const Be = ie(ue, ee, []);
              if (!0 === Be) Me();
              else {
                if ("string" === typeof Be) throw Be.startsWith(Qe.e) && (re = !0), new Error(Be);
                Pe(Be, ie(Fe.r, Be, []))
              }
            } catch (ge) {
              fe(ge)
            }
          })), Ee("error", (() => {
            re = !0, fe(new Error("The zstd decoder's worker did not run"))
          })), Ee("messageerror", (() => {
            fe(new Error(`${ee}'s decoder sent a piece that could not be read`))
          }))
        })), (0, Fe.L)(this.decoded), ie(me, Ne, [
          [ee, Me]
        ])
      }
      push(ee) {
        ie(me, this.worker, [ee, [ie(Ze, ee, [])]])
      }
      end() {
        ie(me, this.worker, [null])
      }
      markWorkerFailed() {
        re = !0
      }
      fail(ee) {
        this.reject(ee), this.terminate()
      }
      terminate() {
        ie(Oe, this.worker, [])
      }
    }

    function ve() {
      if (globalThis.Worker !== de) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Pe.p + Pe.u(84), Pe.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const ne = Reflect.apply,
      Ae = ArrayBuffer,
      ae = "undefined" === typeof Response ? void 0 : Response,
      oe = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      we = function() {
        let ee;
        void 0 !== oe && new oe({
          __proto__: null,
          start(Me) {
            const {
              enqueue: Pe,
              close: Be,
              error: fe
            } = Object.getPrototypeOf(Me);
            ee = {
              enqueue: Pe,
              close: Be,
              error: fe
            }
          }
        }, {
          __proto__: null
        });
        return ee
      }(),
      Je = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== we && (0, Ne.k)(ae, "Response", !0) && (0, Ne.k)(oe, "ReadableStream", !0) && (0, Ne.k)(we.enqueue, "enqueue") && (0, Ne.k)(we.close, "close") && (0, Ne.k)(we.error, "error") && (0, Ne.k)(Fe.S, "body") && (0, Ne.k)(Fe.G, "getReader") && (0, Ne.k)(Fe.P, "read")
        } catch {
          return !1
        }
      }();
    async function Xe(ee, Me, Pe, Be, Ee, Ne, ge) {
      const Ue = new Ae(Me),
        {
          controller: Ke,
          compiled: ke
        } = function(ee) {
          try {
            let ee;
            const Me = new oe({
                __proto__: null,
                start(Me) {
                  ee = Me
                }
              }, {
                __proto__: null
              }),
              Pe = new ae(Me, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ee,
              compiled: (0, Fe.L)((0, Fe.w)((0, Fe.ab)(Pe)))
            }
          } catch (Me) {
            throw new Error(`${ee} could not be streamed into a compile: ${(0,Qe.g)(Me)}`)
          }
        }(ee),
        {
          enqueue: ie,
          close: de,
          error: me
        } = we,
        Oe = ee => {
          try {
            ne(me, Ke, [ee])
          } catch {}
        };
      let Re = 0;
      const ue = (Pe, Be) => {
        if (Re + Be > Me) throw new Error(`${ee} decoded past its module's ${Me} bytes`);
        ne(Fe.V, new Fe.m(Ue), [new Fe.m(Pe), Re]);
        try {
          ne(ie, Ke, [new Fe.m(Ue, Re, Be)])
        } catch {}
        Re += Be
      };
      let Ze, Se;
      try {
        Ze = new be(ee, Me, ue, Be, ge)
      } catch (ve) {
        throw Oe(ve), ve
      }
      const re = ee => {
        Ze.fail(ee), void 0 !== Se && le(Se)
      };
      let Ie = !1;
      Pe.addEventListener("abort", (() => {
        Ie && Ze.markWorkerFailed(), re(new Error(`${ee} stalled`))
      }), {
        once: !0
      }), (0, fe.t)(ke, (() => {}), re);
      try {
        let Ne;
        try {
          Ne = await fetch(ee, {
            signal: Pe
          })
        } catch (ve) {
          throw new Error(`Fetching ${ee} failed: ${(0,Qe.g)(ve)}`)
        }
        const {
          ok: ge,
          status: Ue,
          body: Ke
        } = function(ee, Me) {
          try {
            const {
              ok: ee,
              status: Pe
            } = Me;
            return {
              ok: ee,
              status: Pe,
              body: ne(Fe.S, Me, [])
            }
          } catch {
            throw new Error(`${ee} came in a response a page script made`)
          }
        }(ee, Ne);
        if (!ge) throw new Error(`Fetching ${ee} failed: HTTP ${Ue}`);
        Be();
        const ke = ne(Fe.G, Ke, []);
        Se = ke;
        const ie = () => {
          le(ke)
        };
        for ((0, fe.t)(Ze.decoded, ie, ie);;) {
          let Me;
          try {
            Me = await ne(Fe.P, ke, [])
          } catch (ve) {
            throw new Error(`Downloading ${ee} failed: ${(0,Qe.g)(ve)}`)
          }
          if (Me.done) break;
          Be(), Ze.push(Me.value)
        }
        if (Ie = !0, Ze.end(), await Ze.decoded, Ee(), Re !== Me) throw new Error(`${ee} ended before its module did`)
      } catch (ve) {
        throw Oe(ve), re(ve), ve
      }
      Ze.terminate();
      try {
        ne(de, Ke, [])
      } catch {}
      const De = await ke;
      return void 0 !== Ne && await (0, Fe.u)(ee, new Fe.m(Ue), {
        sha256: Ne.sha256,
        onMismatch: () => {}
      }), De
    }

    function le(ee) {
      try {
        (0, Fe.L)(ee.cancel())
      } catch {}
    }
    const Ge = ".zst.bin",
      Ve = 1e3;
    let ye = null;

    function Le(ee) {
      return ye ??= function() {
        const ee = new Map,
          Me = "bloxd_wasm_webgpu:5569701,bloxd_wasm_webgl:5936049,bloxd_wasm_webgl1:5165270,bloxd_wasm_workers:218803,bloxd_wasm_models:478531,bloxd_wasm_client:3903336";
        for (const Pe of Me?.split(",") ?? []) {
          const [Me = "", Be] = Pe.split(":"), fe = Number(Be);
          Number.isInteger(fe) && fe > 0 && ee.set(Me, fe)
        }
        return ee
      }(), ye.get(ee)
    }
    async function Ce(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Be = Le(ee.name);
      if (void 0 === Be) return We(await Ye(ee, Me, Pe), "cold-wasm");
      const Ee = Je ? new De : null;
      let Ne;
      try {
        if (ge = ee.url(), ke()?.includes(Ke(ge)) && await async function(ee) {
            const Me = new AbortController;
            let Pe;
            const Be = (0, fe.j)((ee => {
              Pe = setTimeout((() => {
                Me.abort(), ee(null)
              }), Ve)
            }));
            try {
              const Pe = fetch(ee.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Me.signal
                }),
                Ee = await (0, fe.s)([Pe, Be]);
              return !!Ee?.ok && ((0, Fe.L)(Ee.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Pe)
            }
          }(ee.url())) return Ee?.stop(), await async function(ee, Me, Pe, Be) {
          let fe = !1;
          const Ee = Pe && {
            sha256: Pe.sha256,
            onMismatch: () => {
              fe = !0
            }
          };
          try {
            return We(await Ye(ee, Ee, Be), "warm")
          } catch (Ne) {
            const Be = await Te(ee, Me, Pe, null);
            if (null === Be) throw fe && Pe.onMismatch(), Ne;
            return console.warn(`${ee.url().href} from the HTTP cache failed: ${(0,Qe.g)(Ne)}: loaded its copy instead`), We(Be, fe ? "warm-refused" : "warm-broken")
          }
        }(ee, Be, Me, Pe);
        Ne = await Te(ee, Be, Me, Ee)
      } finally {
        Ee?.stop()
      }
      var ge;
      return null !== Ne ? We(Ne, "cold-worker") : We(await Ye(ee, Me, Pe), "cold-wasm")
    }

    function We(ee, Me) {
      return {
        __proto__: null,
        module: ee,
        path: Me
      }
    }

    function Ye(ee, Me, Pe) {
      return void 0 === Le(ee.name) ? (0, Fe.B)(ee.url(), Me, Pe) : (0, Fe.B)(ee.url(), Me, {
        ...Pe,
        hideThen: !0,
        onDownloaded: () => {
          ! function(ee) {
            const Me = ke();
            if (null === Me) return;
            const Pe = Ke(ee),
              Be = Me.filter((ee => ee !== Pe));
            Be.push(Pe);
            try {
              localStorage.setItem(ge, JSON.stringify(Be.slice(-Ue)))
            } catch (fe) {
              console.warn(`Bloxd wasm: ${Pe} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, fe)
            }
          }(ee.url()), Pe.onDownloaded?.()
        }
      })
    }
    async function Te(ee, Me, Pe, Be) {
      if (!Je || !Ie()) return null;
      const fe = ee.url(),
        Ee = `${fe.href}${Ge}`;
      try {
        return await (0, Fe.Y)(Ee, ((ee, fe, Ne) => Xe(Ee, Me, ee, fe, Ne, Pe, Be)))
      } catch (Ne) {
        return console.warn(`${(0,Qe.g)(Ne)}: loading ${fe.href} instead`), null
      }
    }
    let xe = null,
      He = !1;
    const qe = new Map,
      ze = new Map;
    let pe = null;

    function ce(ee) {
      const Me = Me => ee.filter((ee => qe.get(ee)?.state === Me)).length,
        Pe = Me("compiled");
      return Pe > 0 && Pe === ee.length ? "compiled" : Pe + Me("compiling") > 0 ? "compiling" : "none"
    }

    function je() {
      return pe ?? ce([...qe.keys()])
    }

    function se(ee, Me, Pe) {
      return null === xe ? xe = eM(ee, Me, Pe?.memoryMaximumBytes) : ee !== xe.build ? console.warn(`Bloxd wasm: ${ee.name} was asked for after ${xe.build.name} started loading, which this thread keeps`) : Me.name !== xe.workers.name && console.warn(`Bloxd wasm: ${Me.name} was asked for workers after ${xe.workers.name}, which this thread keeps`), Pe?.reloadFailedDownload && !He && (0, Be.fb)() && (He = !0, xe = eM(xe.build, xe.workers, xe.memoryMaximumBytes)), xe.loaded
    }

    function he(ee) {
      return null === xe ? (0, fe.j)((ee => {
        ee(!1)
      })) : ((0, Be.db)() && (xe = eM(xe.build, xe.workers, ee ?? xe.memoryMaximumBytes)), xe.loaded)
    }

    function te(ee, Me) {
      if (null !== xe) return (0, fe.f)([]);
      const Pe = ee.filter((ee => !qe.has(ee.name))).map((ee => {
        const Pe = new AbortController,
          Be = {
            compiled: Ye(ee, (0, Ee.d)(ee.name), {
              priority: Me,
              Le: Pe.signal,
              onDownloaded: () => {
                Be.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  Be.downloaded = !1, null !== xe && Pe.abort()
                }
              }
            }),
            cancel: Pe,
            downloaded: !1,
            state: "compiling"
          };
        return qe.set(ee.name, Be), (0, fe.j)((Me => {
          (0, fe.t)(Be.compiled, (() => {
            Be.downloaded = !0, Be.state = "compiled", Me()
          }), (fe => {
            Be.state = "failed", Pe.signal.aborted || console.warn(`Bloxd wasm: ${ee.name}'s compile ahead of the load failed: the load compiles it afresh`, fe), Me()
          }))
        }))
      }));
      return (0, fe.f)(Pe)
    }

    function eM(ee, Me, Pe) {
      pe ??= ce(Me.name === ee.name ? [ee.name] : [ee.name, Me.name]);
      const Ee = (0, Be.I)((async () => {
        (0, Ne.E)(), ze.clear();
        const Pe = PM(ee),
          Be = Me.name === ee.name ? Pe : PM(Me);
        for (const {
            cancel: ee
          }
          of qe.values()) ee.abort();
        qe.clear(), await (0, fe.f)([Pe, Be]);
        const Ee = await Pe,
          Qe = await Be;
        return (0, Ne.E)(), {
          module: Ee,
          workerModule: Qe
        }
      }), ee, Pe);
      return {
        build: ee,
        workers: Me,
        memoryMaximumBytes: Pe,
        loaded: Ee
      }
    }

    function MM(ee) {
      return ze.get(ee)
    }

    function PM(ee) {
      const Me = performance.now(),
        Pe = qe.get(ee.name);
      qe.delete(ee.name);
      const Be = !0 === Pe?.downloaded ? Pe : void 0;
      return void 0 !== Pe && void 0 === Be && Pe.cancel.abort(), (0, fe.j)(((Pe, Ee) => {
        const Ne = (Be, fe) => {
            ze.set(ee.name, {
              path: fe,
              ms: performance.now() - Me
            }), Pe(Be)
          },
          Qe = () => {
            (0, fe.t)(fM(ee), (ee => {
              let {
                module: Me,
                path: Pe
              } = ee;
              Ne(Me, Pe)
            }), Ee)
          };
        void 0 === Be ? Qe() : (0, fe.t)(Be.compiled, (ee => {
          Ne(ee, "ahead")
        }), Qe)
      }))
    }
    async function BM(ee, Me) {
      const {
        module: Pe
      } = await fM(ee, {
        retries: Me
      });
      return Pe
    }
    async function fM(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await Ce(ee, (0, Ee.d)(ee.name), Me)
    }
  },
  7834: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(2614);
    const fe = {
      bloxd_wasm: () => "e36da4f347a4cdf15e1c486f9ab0b0ebadf2927405c9dded92b4907ccba3e6a6",
      bloxd_wasm_client: () => "38434259442abca1856e54e5ba703850af961fcbea79500ff1d27fdf980e0733",
      bloxd_wasm_workers: () => "de385409e7598c5b6e2b039afbd364b7f8e2a149b61c141d11e276e239f85976",
      bloxd_wasm_models: () => "d7a51568624918c7303e2cef9c6734251ab4d31a7b3255c2b2fb8dbfa0d2bb03",
      bloxd_wasm_webgpu: () => "297feab5cf8db4f469011614aa036d4d5a7823158900c7b990164a05aa253612",
      bloxd_wasm_webgl: () => "52c5ed60f69b07db1c62ee7762d9ac14af44ab14e0d32e4a9460a0b16fe442ef",
      bloxd_wasm_webgl1: () => "468befb9d242d35a15925884691028de10a920425dad4afdacc73bcb07360d51",
      bloxd_wasm_replay: () => "a9110246bbf3dae3f8a806ddb80a9b9844f794ffcb077f909dee7505c31638d6",
      bloxd_wasm_recorder: () => "43be0e1863799411ced9ca50fb70bdfa3f7583fd2e4700f1efb62ff9c30eb0a5",
      bloxd_wasm_anim: () => "5ec6de570a98327b0f188a447024a3157e6e530bfc1c5f37edc9ccd653162340",
      bloxd_wasm_textures: () => "65080962da6fb7f0d06b27831cebab72658ef72ef25ad40a603eac704691dd6b",
      bloxd_wasm_shader_pack: () => "4ef604d31c8c09b5410d3a27413b8987dd99bf5901b02333ecd90b6120e49adb"
    };
    var Ee = Pe(5785);

    function Ne(ee) {
      const Me = Object.prototype.hasOwnProperty.call(fe, ee) ? fe[ee]() : void 0;
      if (void 0 !== Me) return {
        sha256: Me,
        onMismatch: Ee.A
      };
      throw new Be.h(`${ee} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);