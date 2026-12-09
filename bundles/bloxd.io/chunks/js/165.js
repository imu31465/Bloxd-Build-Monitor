export const id = 165;
export const ids = [165];
export const modules = {
  39373: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ze,
      c: () => jQ,
      d: () => Ee,
      f: () => eQ,
      j: () => Ve,
      l: () => ue
    });
    var le = je(2999),
      Me = je(3020),
      ae = je(39341),
      Re = je(8658),
      ne = je(6669),
      Ye = je(3011),
      re = je(3003),
      oe = je(39375),
      Ke = je(39382);
    const ie = Reflect.apply,
      Ae = "undefined" === typeof Worker ? void 0 : Worker,
      we = Ae?.prototype.postMessage,
      fe = Ae?.prototype.terminate,
      Ne = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Pe = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      me = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      pe = function() {
        try {
          return (0, ne.i)(Ae, "Worker", !0) && (0, ne.i)(we, "postMessage") && (0, ne.i)(fe, "terminate") && (0, ne.i)(me, "buffer") && void 0 !== Ne && void 0 !== Pe
        } catch {
          return !1
        }
      }();
    let ce = !1;

    function ve() {
      return pe && !ce
    }
    class Se {
      worker = null;
      failed = !1;
      constructor() {
        if (ve()) try {
          this.worker = Ge(), ie(Ne, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ee = this.worker;
        if (this.worker = null, null !== ee && this.failed) throw ie(fe, ee, []), new Error("it did not run");
        return ee
      }
      stop() {
        const ee = this.worker;
        this.worker = null, null !== ee && ie(fe, ee, [])
      }
    }
    class he {
      decoded;
      worker;
      reject;
      constructor(ee, Qe, je, le, ae) {
        try {
          this.worker = ae?.take() ?? Ge()
        } catch (ne) {
          throw ce = !0, new Error(`The zstd decoder's worker did not start: ${(0,Ye.g)(ne)}`)
        }
        const Re = this.worker;
        this.decoded = (0, Me.i)(((Qe, Me) => {
          this.reject = Me;
          const ae = (ee, Qe) => {
            ie(Ne, Re, [ee, Qe])
          };
          ae("message", (ee => {
            le();
            try {
              const le = ie(Pe, ee, []);
              if (!0 === le) Qe();
              else {
                if ("string" === typeof le) throw le.startsWith(Ye.c) && (ce = !0), new Error(le);
                je(le, ie(re.x, le, []))
              }
            } catch (ne) {
              Me(ne)
            }
          })), ae("error", (() => {
            ce = !0, Me(new Error("The zstd decoder's worker did not run"))
          })), ae("messageerror", (() => {
            Me(new Error(`${ee}'s decoder sent a piece that could not be read`))
          }))
        })), (0, re.V)(this.decoded), ie(we, Re, [
          [ee, Qe]
        ])
      }
      push(ee) {
        ie(we, this.worker, [ee, [ie(me, ee, [])]])
      }
      end() {
        ie(we, this.worker, [null])
      }
      markWorkerFailed() {
        ce = !0
      }
      fail(ee) {
        this.reject(ee), this.terminate()
      }
      terminate() {
        ie(fe, this.worker, [])
      }
    }

    function Ge() {
      if (globalThis.Worker !== Ae) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(je.p + je.u(89), je.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Fe = Reflect.apply,
      ge = ArrayBuffer,
      te = "undefined" === typeof Response ? void 0 : Response,
      Be = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      ze = function() {
        let ee;
        void 0 !== Be && new Be({
          __proto__: null,
          start(Qe) {
            const {
              enqueue: je,
              close: le,
              error: Me
            } = Object.getPrototypeOf(Qe);
            ee = {
              enqueue: je,
              close: le,
              error: Me
            }
          }
        }, {
          __proto__: null
        });
        return ee
      }(),
      Le = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== ze && (0, ne.i)(te, "Response", !0) && (0, ne.i)(Be, "ReadableStream", !0) && (0, ne.i)(ze.enqueue, "enqueue") && (0, ne.i)(ze.close, "close") && (0, ne.i)(ze.error, "error") && (0, ne.i)(re._, "body") && (0, ne.i)(re.K, "getReader") && (0, ne.i)(re.Y, "read")
        } catch {
          return !1
        }
      }();
    async function Te(ee, Qe, je, le, ae, Re, ne) {
      const oe = new ge(Qe),
        {
          controller: Ke,
          compiled: ie
        } = function(ee) {
          try {
            let ee;
            const Qe = new Be({
                __proto__: null,
                start(Qe) {
                  ee = Qe
                }
              }, {
                __proto__: null
              }),
              je = new te(Qe, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ee,
              compiled: (0, re.V)((0, re.C)((0, re.eb)(je)))
            }
          } catch (Qe) {
            throw new Error(`${ee} could not be streamed into a compile: ${(0,Ye.g)(Qe)}`)
          }
        }(ee),
        {
          enqueue: Ae,
          close: we,
          error: fe
        } = ze,
        Ne = ee => {
          try {
            Fe(fe, Ke, [ee])
          } catch {}
        };
      let Pe = 0;
      const me = (je, le) => {
        if (Pe + le > Qe) throw new Error(`${ee} decoded past its module's ${Qe} bytes`);
        Fe(re.ab, new re.m(oe), [new re.m(je), Pe]);
        try {
          Fe(Ae, Ke, [new re.m(oe, Pe, le)])
        } catch {}
        Pe += le
      };
      let pe, ce;
      try {
        pe = new he(ee, Qe, me, le, ne)
      } catch (Le) {
        throw Ne(Le), Le
      }
      const ve = ee => {
        pe.fail(ee), void 0 !== ce && Ue(ce)
      };
      let Se = !1;
      je.addEventListener("abort", (() => {
        Se && pe.markWorkerFailed(), ve(new Error(`${ee} stalled`))
      }), {
        once: !0
      }), (0, Me.r)(ie, (() => {}), ve);
      try {
        let Re;
        try {
          Re = await fetch(ee, {
            signal: je
          })
        } catch (Le) {
          throw new Error(`Fetching ${ee} failed: ${(0,Ye.g)(Le)}`)
        }
        const {
          ok: ne,
          status: oe,
          body: Ke
        } = function(ee, Qe) {
          try {
            const {
              ok: ee,
              status: je
            } = Qe;
            return {
              ok: ee,
              status: je,
              body: Fe(re._, Qe, [])
            }
          } catch {
            throw new Error(`${ee} came in a response a page script made`)
          }
        }(ee, Re);
        if (!ne) throw new Error(`Fetching ${ee} failed: HTTP ${oe}`);
        le();
        const ie = Fe(re.K, Ke, []);
        ce = ie;
        const Ae = () => {
          Ue(ie)
        };
        for ((0, Me.r)(pe.decoded, Ae, Ae);;) {
          let Qe;
          try {
            Qe = await Fe(re.Y, ie, [])
          } catch (Le) {
            throw new Error(`Downloading ${ee} failed: ${(0,Ye.g)(Le)}`)
          }
          if (Qe.done) break;
          le(), pe.push(Qe.value)
        }
        if (Se = !0, pe.end(), await pe.decoded, ae(), Pe !== Qe) throw new Error(`${ee} ended before its module did`)
      } catch (Le) {
        throw Ne(Le), ve(Le), Le
      }
      pe.terminate();
      try {
        Fe(we, Ke, [])
      } catch {}
      const Ge = await ie;
      return void 0 !== Re && await (0, re.B)(ee, new re.m(oe), {
        sha256: Re.sha256,
        onMismatch: () => {}
      }), Ge
    }

    function Ue(ee) {
      try {
        (0, re.V)(ee.cancel())
      } catch {}
    }
    const qe = ".zst.bin",
      Je = 1e3;
    let We = null;

    function Ce(ee) {
      return We ??= function() {
        const ee = new Map,
          Qe = "bloxd_wasm_webgpu:5780975,bloxd_wasm_webgl:6214802,bloxd_wasm_webgl1:5192101,bloxd_wasm_workers:222048,bloxd_wasm_models:479641,bloxd_wasm_client:3843072";
        for (const je of Qe?.split(",") ?? []) {
          const [Qe = "", le] = je.split(":"), Me = Number(le);
          Number.isInteger(Me) && Me > 0 && ee.set(Qe, Me)
        }
        return ee
      }(), We.get(ee)
    }
    async function ye(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const le = Ce(ee.name);
      if (void 0 === le) return Ie(await He(ee, Qe, je), "cold-wasm");
      const ae = Le ? new Se : null;
      let Re;
      try {
        if ((0, Ke.b)(ee.url()) && await async function(ee) {
            const Qe = new AbortController;
            let je;
            const le = (0, Me.i)((ee => {
              je = setTimeout((() => {
                Qe.abort(), ee(null)
              }), Je)
            }));
            try {
              const je = fetch(ee.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Qe.signal
                }),
                ae = await (0, Me.q)([je, le]);
              return !!ae?.ok && ((0, re.V)(ae.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(je)
            }
          }(ee.url())) return ae?.stop(), await async function(ee, Qe, je, le) {
          let Me = !1;
          const ae = je && {
            sha256: je.sha256,
            onMismatch: () => {
              Me = !0
            }
          };
          try {
            return Ie(await He(ee, ae, {
              ...le,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Re) {
            const ae = await se(ee, Qe, je, null);
            if (null === ae) {
              if (!Me) throw Re;
              console.warn(`${(0,Ye.g)(Re)}: downloading it again past the HTTP cache`);
              const Qe = await He(ee, je, {
                ...le,
                reload: !0
              });
              return je?.onReloaded?.(), Ie(Qe, "warm-reloaded")
            }
            return console.warn(`${ee.url().href} from the HTTP cache failed: ${(0,Ye.g)(Re)}: loaded its copy instead`), (0, oe.i)(ee), Ie(ae, Me ? "warm-refused" : "warm-broken")
          }
        }(ee, le, Qe, je);
        Re = await se(ee, le, Qe, ae)
      } finally {
        ae?.stop()
      }
      return null !== Re ? ((0, oe.j)(ee), Ie(Re, "cold-worker")) : Ie(await He(ee, Qe, je), "cold-wasm")
    }

    function Ie(ee, Qe) {
      return {
        __proto__: null,
        module: ee,
        path: Qe
      }
    }

    function He(ee, Qe, je) {
      return void 0 === Ce(ee.name) ? (0, re.F)(ee.url(), Qe, je) : (0, re.F)(ee.url(), Qe, {
        ...je,
        hideThen: !0,
        onDownloaded: () => {
          (0, Ke.h)(ee.url()), je.onDownloaded?.()
        }
      })
    }
    async function se(ee, Qe, je, le) {
      if (!Le || !ve()) return null;
      const Me = ee.url(),
        ae = `${Me.href}${qe}`;
      try {
        return await (0, re.cb)(ae, ((ee, Me, Re) => Te(ae, Qe, ee, Me, Re, je, le)))
      } catch (Re) {
        return console.warn(`${(0,Ye.g)(Re)}: loading ${Me.href} instead`), null
      }
    }
    let be = null,
      de = !1;
    const ke = new Map,
      Oe = new Map;
    let Xe = null;

    function xe(ee) {
      const Qe = Qe => ee.filter((ee => ke.get(ee)?.state === Qe)).length,
        je = Qe("compiled");
      return je > 0 && je === ee.length ? "compiled" : je + Qe("compiling") > 0 ? "compiling" : "none"
    }

    function Ee() {
      return Xe ?? xe([...ke.keys()])
    }

    function Ve(ee, Qe, je) {
      return null === be ? be = De(ee, Qe, je?.memoryMaximumBytes) : ee !== be.build ? console.warn(`Bloxd wasm: ${ee.name} was asked for after ${be.build.name} started loading, which this thread keeps`) : Qe.name !== be.workers.name && console.warn(`Bloxd wasm: ${Qe.name} was asked for workers after ${be.workers.name}, which this thread keeps`), je?.reloadFailedDownload && !de && (0, le.db)() && (de = !0, be = De(be.build, be.workers, be.memoryMaximumBytes)), be.loaded
    }

    function ue(ee) {
      return null === be ? (0, Me.i)((ee => {
        ee(!1)
      })) : ((0, le.ab)() && (be = De(be.build, be.workers, ee ?? be.memoryMaximumBytes)), be.loaded)
    }

    function Ze(ee, Qe) {
      if (null !== be) return (0, Me.f)([]);
      const je = ee.filter((ee => !ke.has(ee.name))).map((ee => {
        const je = new AbortController,
          le = () => {
            ne.downloaded = !1, null !== be && je.abort()
          },
          ne = {
            compiled: (0, ae.b)((() => He(ee, (0, Re.e)(ee.name, "ahead"), {
              priority: Qe,
              sj: je.signal,
              onDownloaded: () => {
                ne.downloaded = !0
              },
              onRefetch: le,
              retries: {
                onRetry: le
              }
            }))),
            cancel: je,
            downloaded: !1,
            state: "compiling"
          };
        return ke.set(ee.name, ne), (0, Me.i)((Qe => {
          (0, Me.r)(ne.compiled, (() => {
            ne.downloaded = !0, ne.state = "compiled", Qe()
          }), (le => {
            ne.state = "failed", je.signal.aborted || console.warn(`Bloxd wasm: ${ee.name}'s compile ahead of the load failed: the load compiles it afresh`, le), Qe()
          }))
        }))
      }));
      return (0, Me.f)(je)
    }

    function De(ee, Qe, je) {
      Xe ??= xe(Qe.name === ee.name ? [ee.name] : [ee.name, Qe.name]);
      const ae = (0, le.K)((async () => {
        (0, ne.z)(), Oe.clear();
        const je = QQ(ee),
          le = Qe.name === ee.name ? je : QQ(Qe);
        for (const {
            cancel: ee
          }
          of ke.values()) ee.abort();
        ke.clear(), await (0, Me.f)([je, le]);
        const ae = await je,
          Re = await le;
        return (0, ne.z)(), {
          module: ae,
          workerModule: Re
        }
      }), ee, je);
      return {
        build: ee,
        workers: Qe,
        memoryMaximumBytes: je,
        loaded: ae
      }
    }

    function eQ(ee) {
      return Oe.get(ee)
    }

    function QQ(ee) {
      let Qe = performance.now();
      const je = ke.get(ee.name);
      ke.delete(ee.name);
      const le = !0 === je?.downloaded ? je : void 0;
      return void 0 !== je && void 0 === le && je.cancel.abort(), (0, Me.i)(((je, Re) => {
        const ne = (le, Me) => {
            Oe.set(ee.name, {
              path: Me,
              ms: performance.now() - Qe
            }), je(le)
          },
          Ye = () => {
            (0, Me.r)(lQ(ee, "load", {}, (() => {
              (0, ae.i)() && (Qe = performance.now())
            })), (ee => {
              let {
                module: Qe,
                path: je
              } = ee;
              ne(Qe, je)
            }), Re)
          };
        void 0 === le ? Ye() : (0, Me.r)(le.compiled, (ee => {
          ne(ee, "ahead")
        }), Ye)
      }))
    }
    async function jQ(ee, Qe) {
      const {
        module: je
      } = await lQ(ee, "optional", {
        retries: Qe
      });
      return je
    }
    async function lQ(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        le = arguments.length > 3 ? arguments[3] : void 0;
      const Me = () => (le?.(), ye(ee, (0, Re.e)(ee.name, Qe), je));
      return await ("optional" === Qe ? (0, ae.f)(Me) : (0, ae.b)(Me))
    }
  },
  39341: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      f: () => re,
      i: () => oe,
      m: () => ae
    });
    var le = je(3020);
    let Me = null;

    function ae() {
      if (null === Me) {
        const ee = (0, le.i)((ee => {
          ee()
        }));
        Me = {
          core: ee,
          optional: ee
        }
      }
    }

    function Re(ee) {
      return (0, le.i)((Qe => {
        const je = () => {
          Qe()
        };
        (0, le.r)(ee, je, je)
      }))
    }

    function ne(ee, Qe) {
      return (0, le.i)(((je, Me) => {
        const ae = () => {
          let ee;
          try {
            ee = Qe()
          } catch (ae) {
            return void Me(ae)
          }(0, le.r)(ee, je, Me)
        };
        (0, le.r)(ee, ae, ae)
      }))
    }

    function Ye(ee) {
      if (null === Me) return ee();
      const Qe = ne(Me.core, ee);
      return Me.core = Re(Qe), Qe
    }

    function re(ee) {
      if (null === Me) return ee();
      const Qe = Me.optional,
        je = ne((0, le.i)((ee => {
          const je = () => {
              ee()
            },
            ae = () => {
              (0, le.r)((0, le.i)((ee => {
                const Qe = () => {
                  const je = Me?.core;
                  if (void 0 === je) return void ee();
                  const ae = () => {
                    Me?.core === je ? ee() : Qe()
                  };
                  (0, le.r)(je, ae, ae)
                };
                Qe()
              })), je, je)
            };
          (0, le.r)(Qe, ae, ae)
        })), ee);
      return Me.optional = Re(je), je
    }

    function oe() {
      return null !== Me
    }
  },
  8658: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(3003),
      Me = je(6681),
      ae = je(6669);

    function Re(ee, Qe) {
      const je = Object.prototype.hasOwnProperty.call(Me.e, ee) ? Me.e[ee]() : void 0;
      if (void 0 !== je) return {
        sha256: je,
        onMismatch: () => {
          (0, ae.x)(ee, Qe)
        },
        onReloaded: () => {
          (0, ae.x)(ee, "reload")
        }
      };
      throw new le.h(`${ee} has no release digest, so this build refuses it`)
    }
  },
  39375: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      f: () => Ke,
      i: () => re,
      j: () => Ye
    });
    var le = je(3011),
      Me = je(3003),
      ae = je(39382);
    const Re = new Map;
    let ne = null;

    function Ye(ee) {
      const Qe = ee.url();
      Re.set(Qe.href, {
        url: Qe,
        replace: !0 === Re.get(Qe.href)?.replace
      })
    }

    function re(ee) {
      const Qe = ee.url();
      (0, ae.g)(Qe), Re.set(Qe.href, {
        url: Qe,
        replace: !0
      })
    }

    function oe() {
      let ee = 0;
      for (const {
          url: Qe,
          replace: je
        }
        of Re.values())(0, ae.e)(Qe, je) && ee++;
      return {
        due: Re.size - ee,
        filledBefore: ee
      }
    }

    function Ke() {
      return ne ??= async function() {
        const ee = {
          downloaded: 0,
          failed: 0
        };
        for (const [je, {
            url: ne,
            replace: Ye
          }] of [...Re])
          if ((0, ae.e)(ne, Ye)) Re.delete(je);
          else {
            try {
              await (0, Me.H)(ne, {
                priority: "low",
                cache: Ye ? "reload" : "default",
                keep: !1
              })
            } catch (Qe) {
              console.warn(`Bloxd wasm: ${je} didn't download for the HTTP cache: its next load takes its copy again: ${(0,le.g)(Qe)}`), ee.failed++;
              continue
            }
            Re.delete(je), (0, ae.k)(ne, Ye), ee.downloaded++
          } return ee
      }().finally((() => {
        ne = null
      })), ne
    }
  },
  39382: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke,
      e: () => fe,
      g: () => Ae,
      h: () => ie,
      k: () => Ne
    });
    const le = "bloxd-wasmDownloaded",
      Me = "bloxd-wasmFilled",
      ae = 12;

    function Re(ee) {
      return ee.pathname.slice(ee.pathname.lastIndexOf("/") + 1)
    }

    function ne(ee) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const Qe = JSON.parse(localStorage.getItem(ee) ?? "[]");
        return Array.isArray(Qe) ? Qe.filter((ee => "string" === typeof ee)) : []
      } catch (Qe) {
        return console.warn(`Bloxd wasm: the record ${ee} could not be read: taking it as empty`, Qe), null
      }
    }

    function Ye(ee, Qe, je) {
      try {
        localStorage.setItem(ee, JSON.stringify(Qe.slice(-ae)))
      } catch (le) {
        console.warn(`Bloxd wasm: ${je}`, le)
      }
    }

    function re(ee, Qe) {
      return ee.filter((ee => ee !== Qe))
    }

    function oe(ee, Qe, je) {
      const le = ne(ee);
      null !== le && Ye(ee, [...re(le, Qe), Qe], je)
    }

    function Ke(ee) {
      return function(ee, Qe) {
        return ne(ee)?.includes(Re(Qe)) ?? !1
      }(le, ee)
    }

    function ie(ee) {
      oe(le, Re(ee), `${Re(ee)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Ae(ee) {
      const Qe = ne(le),
        je = Re(ee);
      !0 === Qe?.includes(je) && Ye(le, re(Qe, je), `${je} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function we(ee, Qe) {
      return Qe ? `${Re(ee)}#replace` : Re(ee)
    }

    function fe(ee, Qe) {
      return ne(Me)?.includes(we(ee, Qe)) ?? !1
    }

    function Ne(ee, Qe) {
      oe(Me, we(ee, Qe), `${Re(ee)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), ie(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);