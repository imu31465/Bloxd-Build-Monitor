export const id = 199;
export const ids = [199];
export const modules = {
  43788: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      f: () => le
    });
    var Me = Ne(41106),
      qe = Ne(43797),
      ye = Ne(6e3),
      Ye = Ne(3152);

    function te() {
      (0, Ye.i)() && (0, Me.p)()
    }

    function le() {
      (0, ye.g)() && (0, qe.j)()
    }
  },
  43815: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      f: () => Qe
    });
    var Me = Ne(43820),
      qe = Ne(43766),
      ye = Ne(6891),
      Ye = Ne(1014),
      te = Ne(41374),
      le = Ne(43788);
    async function se(ee, Pe) {
      return await Promise.all([(0, ye.f)(void 0, !0), (0, Ye.n)()]), (0, le.c)(), (0, le.f)(), (0, Me.u)(ee, qe.i, {
        ...Pe,
        memoryMaximumBytes: (0, te.k)()
      })
    }
    async function Qe() {
      return await (0, ye.f)(void 0, !0), (0, Me.A)((0, te.k)())
    }
  },
  43779: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/bloxd_wasm_models_bg.2ef6bb0149c6add17a24.wasm"
  },
  43772: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/bloxd_wasm_workers_bg.25cf80aace9e4102e934.wasm"
  },
  43820: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => Ve,
      d: () => He,
      g: () => Fe,
      j: () => Ke,
      m: () => he,
      q: () => Ze,
      u: () => ue,
      x: () => Xe
    });
    var Me = Ne(3393),
      qe = Ne(3412),
      ye = Ne(41106),
      Ye = Ne(10224),
      te = Ne(7653),
      le = Ne(43797);
    let se = null,
      Qe = !1;
    const xe = new Map,
      Re = new Map;
    let Le = null;

    function me(ee) {
      const Pe = Pe => ee.filter((ee => xe.get(ee)?.state === Pe)).length,
        Ne = Pe("compiled");
      return Ne > 0 && Ne === ee.length ? "compiled" : Ne + Pe("compiling") > 0 ? "compiling" : "none"
    }

    function he() {
      return Le ?? me([...xe.keys()])
    }

    function ue(ee, Pe, Ne) {
      if (null === se) se = Se(ee, Pe, Ne?.memoryMaximumBytes);
      else if (function(ee, Pe, Ne) {
          Pe !== ee.build ? console.warn(`Bloxd wasm: ${Pe.name} was asked for after ${ee.build.name} started loading, which this thread keeps`) : Ne.name !== ee.workers.name && console.warn(`Bloxd wasm: ${Ne.name} was asked for workers after ${ee.workers.name}, which this thread keeps`)
        }(se, ee, Pe), se.recycled && null !== se.Ax.compiled) return se = de(se.build, se.workers, se.Ax.compiled, Ne?.memoryMaximumBytes ?? se.memoryMaximumBytes), se.loaded;
      return Ne?.reloadFailedDownload && !Qe && (0, Me.X)() && (Qe = !0, se = Se(se.build, se.workers, se.memoryMaximumBytes)), se.loaded
    }

    function He() {
      return null !== se && !se.recycled && null !== se.Ax.compiled && "ready" === (0, Me.w)() && (0, Me.l)() === se.build && "function" === typeof se.build.bindings.iR
    }

    function Xe() {
      return !(null === se || !He()) && (se.build.bindings.iR(), (0, Me.Z)(), Re.clear(), se = {
        ...se,
        loaded: (0, qe.i)((ee => {
          ee(!1)
        })),
        recycled: !0
      }, !0)
    }

    function de(ee, Pe, Ne, qe) {
      const ye = (0, Me.D)((() => ((0, te.p)(), Re.clear(), Re.set(ee.name, {
        path: "Ax",
        ms: 0
      }), Re.set(Pe.name, {
        path: "Ax",
        ms: 0
      }), Promise.resolve(Ne))), ee, qe);
      return {
        build: ee,
        workers: Pe,
        memoryMaximumBytes: qe,
        loaded: ye,
        Ax: {
          compiled: Ne
        },
        recycled: !1
      }
    }

    function Ve(ee) {
      if (null === se) return (0, qe.i)((ee => {
        ee(!1)
      }));
      if (!se.recycled && (0, Me.T)()) {
        const {
          build: Pe,
          workers: Ne,
          Ax: Me
        } = se, qe = ee ?? se.memoryMaximumBytes;
        se = null === Me.compiled ? Se(Pe, Ne, qe) : de(Pe, Ne, Me.compiled, qe)
      }
      return se.loaded
    }

    function Fe(ee, Pe) {
      if (null !== se) return (0, qe.f)([]);
      const Ne = ee.filter((ee => !xe.has(ee.name))).map((ee => {
        const Ne = new AbortController,
          Me = () => {
            te.downloaded = !1, null !== se && Ne.abort()
          },
          te = {
            compiled: (0, ye.e)((() => (0, le.d)(ee, (0, Ye.e)(ee.name, "ahead"), {
              priority: Pe,
              fN: Ne.signal,
              onDownloaded: () => {
                te.downloaded = !0
              },
              onRefetch: Me,
              retries: {
                onRetry: Me
              }
            }))),
            cancel: Ne,
            downloaded: !1,
            state: "compiling"
          };
        return xe.set(ee.name, te), (0, qe.i)((Pe => {
          (0, qe.t)(te.compiled, (() => {
            te.downloaded = !0, te.state = "compiled", Pe()
          }), (Me => {
            te.state = "failed", Ne.signal.aborted || console.warn(`Bloxd wasm: ${ee.name}'s compile ahead of the load failed: the load compiles it afresh`, Me), Pe()
          }))
        }))
      }));
      return (0, qe.f)(Ne)
    }

    function Se(ee, Pe, Ne) {
      Le ??= me(Pe.name === ee.name ? [ee.name] : [ee.name, Pe.name]);
      const ye = {
          compiled: null
        },
        Ye = (0, Me.D)((async () => {
          (0, te.p)(), Re.clear();
          const Ne = je(ee),
            Me = Pe.name === ee.name ? Ne : je(Pe);
          for (const {
              cancel: ee
            }
            of xe.values()) ee.abort();
          xe.clear(), await (0, qe.f)([Ne, Me]);
          const Ye = await Ne,
            le = await Me;
          return (0, te.p)(), ye.compiled = {
            module: Ye,
            workerModule: le
          }, ye.compiled
        }), ee, Ne);
      return {
        build: ee,
        workers: Pe,
        memoryMaximumBytes: Ne,
        loaded: Ye,
        Ax: ye,
        recycled: !1
      }
    }

    function Ze(ee) {
      return Re.get(ee)
    }

    function je(ee) {
      let Pe = performance.now();
      const Ne = xe.get(ee.name);
      xe.delete(ee.name);
      const Me = !0 === Ne?.downloaded ? Ne : void 0;
      return void 0 !== Ne && void 0 === Me && Ne.cancel.abort(), (0, qe.i)(((Ne, Ye) => {
        const te = (Me, qe) => {
            Re.set(ee.name, {
              path: qe,
              ms: performance.now() - Pe
            }), Ne(Me)
          },
          le = () => {
            (0, qe.t)(ze(ee, "load", {}, (() => {
              (0, ye.l)() && (Pe = performance.now())
            })), (ee => {
              let {
                module: Pe,
                path: Ne
              } = ee;
              te(Pe, Ne)
            }), Ye)
          };
        void 0 === Me ? le() : (0, qe.t)(Me.compiled, (ee => {
          te(ee, "ahead")
        }), le)
      }))
    }
    async function Ke(ee, Pe) {
      const {
        module: Ne
      } = await ze(ee, "optional", {
        retries: Pe
      });
      return Ne
    }
    async function ze(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Me = arguments.length > 3 ? arguments[3] : void 0;
      const qe = () => (Me?.(), (0, le.g)(ee, (0, Ye.e)(ee.name, Pe), Ne));
      return await ("optional" === Pe ? (0, ye.i)(qe) : (0, ye.e)(qe))
    }
  },
  43766: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      i: () => Me
    });
    const Me = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Ne.U(Ne(43772))
      }
    };
    const qe = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Ne.U(Ne(43779))
      }
    }
  },
  41106: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      i: () => se,
      l: () => Qe,
      p: () => ye
    });
    var Me = Ne(3412);
    let qe = null;

    function ye() {
      if (null === qe) {
        const ee = (0, Me.i)((ee => {
          ee()
        }));
        qe = {
          core: ee,
          optional: ee
        }
      }
    }

    function Ye(ee) {
      return (0, Me.i)((Pe => {
        const Ne = () => {
          Pe()
        };
        (0, Me.t)(ee, Ne, Ne)
      }))
    }

    function te(ee, Pe) {
      return (0, Me.i)(((Ne, qe) => {
        const ye = () => {
          let ee;
          try {
            ee = Pe()
          } catch (ye) {
            return void qe(ye)
          }(0, Me.t)(ee, Ne, qe)
        };
        (0, Me.t)(ee, ye, ye)
      }))
    }

    function le(ee) {
      if (null === qe) return ee();
      const Pe = te(qe.core, ee);
      return qe.core = Ye(Pe), Pe
    }

    function se(ee) {
      if (null === qe) return ee();
      const Pe = qe.optional,
        Ne = te((0, Me.i)((ee => {
          const Ne = () => {
              ee()
            },
            ye = () => {
              (0, Me.t)((0, Me.i)((ee => {
                const Pe = () => {
                  const Ne = qe?.core;
                  if (void 0 === Ne) return void ee();
                  const ye = () => {
                    qe?.core === Ne ? ee() : Pe()
                  };
                  (0, Me.t)(Ne, ye, ye)
                };
                Pe()
              })), Ne, Ne)
            };
          (0, Me.t)(Pe, ye, ye)
        })), ee);
      return qe.optional = Ye(Ne), Ne
    }

    function Qe() {
      return null !== qe
    }
  },
  10224: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(3402);
    const qe = {
      bloxd_wasm: () => "c29cda870fbf8c68c4256b5ea72c13b2b67e5c4b2c167cb6036a7d371e065595",
      bloxd_wasm_client: () => "e316433488805d2c497b619a72c7156abb244aa0cbda935575250f61e6eaa7a0",
      bloxd_wasm_workers: () => "75ca46cf634e7522200aaee11e0b239c751595852561419e0b5d56ef324ede15",
      bloxd_wasm_models: () => "582077d26572e56e7d3c9e2508b97855fc7be2d66b4c521816999b25488b41f6",
      bloxd_wasm_webgpu: () => "57b2d91ff87d1aff48dc696717bdcd8d7b7ccb35eb8152b2dde6821631eb8485",
      bloxd_wasm_webgl: () => "8fe1c74ae90d84f7e5375da766bd11e224e46319ae201902e24cfd85479b9654",
      bloxd_wasm_webgl1: () => "912866e0401b143afb6a5802dd7ca9929468b4b5719dc50ee5dfea682124d788",
      bloxd_wasm_replay: () => "55ea8e13478fe8dc94e9e6b85ec53a948345dbe69be24487aad2d226e2922c34",
      bloxd_wasm_recorder: () => "cdc35545851eb7158cd0db0608dd14827d974fac57bfd0ad96ea36b6da1285d3",
      bloxd_wasm_anim: () => "28862d2ce78c0e16fd17d8ffad415700c021be7f74cdf5781334f547f3d9dd28",
      bloxd_wasm_textures: () => "d457f62bb4b60a6db8d02b7fe0bdfaf67d1383190520ce5b200519f9c93caec7",
      bloxd_wasm_shader_pack: () => "2a1dce98d16f0b33e67c473e7d2d51459807c035552048d268c09d8e34da63b2"
    };
    var ye = Ne(7653);

    function Ye(ee, Pe) {
      const Ne = Object.prototype.hasOwnProperty.call(qe, ee) ? qe[ee]() : void 0;
      if (void 0 !== Ne) return {
        sha256: Ne,
        onMismatch: () => {
          (0, ye.n)(ee, Pe)
        },
        onReloaded: () => {
          (0, ye.n)(ee, "reload")
        }
      };
      throw new Me.e(`${ee} has no release digest, so this build refuses it`)
    }
  },
  43803: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Qe,
      g: () => xe,
      k: () => se,
      l: () => le
    });
    var Me = Ne(3408),
      qe = Ne(3402),
      ye = Ne(43811);
    const Ye = new Map;
    let te = null;

    function le(ee) {
      const Pe = ee.url();
      Ye.set(Pe.href, {
        url: Pe,
        replace: !0 === Ye.get(Pe.href)?.replace
      })
    }

    function se(ee) {
      const Pe = ee.url();
      (0, ye.i)(Pe), Ye.set(Pe.href, {
        url: Pe,
        replace: !0
      })
    }

    function Qe() {
      let ee = 0;
      for (const {
          url: Pe,
          replace: Ne
        }
        of Ye.values())(0, ye.f)(Pe, Ne) && ee++;
      return {
        due: Ye.size - ee,
        filledBefore: ee
      }
    }

    function xe() {
      return te ??= async function() {
        const ee = {
          downloaded: 0,
          failed: 0
        };
        for (const [Ne, {
            url: te,
            replace: le
          }] of [...Ye])
          if ((0, ye.f)(te, le)) Ye.delete(Ne);
          else {
            try {
              await (0, qe.y)(te, {
                priority: "low",
                cache: le ? "reload" : "default",
                keep: !1
              })
            } catch (Pe) {
              console.warn(`Bloxd wasm: ${Ne} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Me.g)(Pe)}`), ee.failed++;
              continue
            }
            Ye.delete(Ne), (0, ye.q)(te, le), ee.downloaded++
          } return ee
      }().finally((() => {
        te = null
      })), te
    }
  },
  43811: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe,
      f: () => he,
      i: () => Le,
      m: () => Re,
      q: () => ue
    });
    const Me = "bloxd-wasmDownloaded",
      qe = "bloxd-wasmFilled",
      ye = 12;

    function Ye(ee) {
      return ee.pathname.slice(ee.pathname.lastIndexOf("/") + 1)
    }

    function te(ee) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const Pe = JSON.parse(localStorage.getItem(ee) ?? "[]");
        return Array.isArray(Pe) ? Pe.filter((ee => "string" === typeof ee)) : []
      } catch (Pe) {
        return console.warn(`Bloxd wasm: the record ${ee} could not be read: taking it as empty`, Pe), null
      }
    }

    function le(ee, Pe, Ne) {
      try {
        localStorage.setItem(ee, JSON.stringify(Pe.slice(-ye)))
      } catch (Me) {
        console.warn(`Bloxd wasm: ${Ne}`, Me)
      }
    }

    function se(ee, Pe) {
      return ee.filter((ee => ee !== Pe))
    }

    function Qe(ee, Pe, Ne) {
      const Me = te(ee);
      null !== Me && le(ee, [...se(Me, Pe), Pe], Ne)
    }

    function xe(ee) {
      return function(ee, Pe) {
        return te(ee)?.includes(Ye(Pe)) ?? !1
      }(Me, ee)
    }

    function Re(ee) {
      Qe(Me, Ye(ee), `${Ye(ee)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Le(ee) {
      const Pe = te(Me),
        Ne = Ye(ee);
      !0 === Pe?.includes(Ne) && le(Me, se(Pe, Ne), `${Ne} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function me(ee, Pe) {
      return Pe ? `${Ye(ee)}#replace` : Ye(ee)
    }

    function he(ee, Pe) {
      return te(qe)?.includes(me(ee, Pe)) ?? !1
    }

    function ue(ee, Pe) {
      Qe(qe, me(ee, Pe), `${Ye(ee)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Re(ee)
    }
  },
  43797: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      g: () => we,
      d: () => ge,
      i: () => Ee,
      j: () => Ae
    });
    var Me = Ne(3408),
      qe = Ne(3402),
      ye = Ne(3412),
      Ye = Ne(43803),
      te = Ne(43811),
      le = Ne(7653);
    const se = Reflect.apply,
      Qe = "undefined" === typeof Worker ? void 0 : Worker,
      xe = Qe?.prototype.postMessage,
      Re = Qe?.prototype.terminate,
      Le = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      me = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      he = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      ue = function() {
        try {
          return (0, le.i)(Qe, "Worker", !0) && (0, le.i)(xe, "postMessage") && (0, le.i)(Re, "terminate") && (0, le.i)(he, "buffer") && void 0 !== Le && void 0 !== me
        } catch {
          return !1
        }
      }();
    let He = !1;

    function Xe() {
      return ue && !He
    }
    class de {
      worker = null;
      failed = !1;
      constructor() {
        if (Xe()) try {
          this.worker = Fe(), se(Le, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ee = this.worker;
        if (this.worker = null, null !== ee && this.failed) throw se(Re, ee, []), new Error("it did not run");
        return ee
      }
      stop() {
        const ee = this.worker;
        this.worker = null, null !== ee && se(Re, ee, [])
      }
    }
    class Ve {
      decoded;
      worker;
      reject;
      constructor(ee, Pe, Ne, Ye, te) {
        try {
          this.worker = te?.take() ?? Fe()
        } catch (Qe) {
          throw He = !0, new Error(`The zstd decoder's worker did not start: ${(0,Me.g)(Qe)}`)
        }
        const le = this.worker;
        this.decoded = (0, ye.i)(((Pe, ye) => {
          this.reject = ye;
          const te = (ee, Pe) => {
            se(Le, le, [ee, Pe])
          };
          te("message", (ee => {
            Ye();
            try {
              const ye = se(me, ee, []);
              if (!0 === ye) Pe();
              else {
                if ("string" === typeof ye) throw ye.startsWith(Me.c) && (He = !0), new Error(ye);
                Ne(ye, se(qe.j, ye, []))
              }
            } catch (Qe) {
              ye(Qe)
            }
          })), te("error", (() => {
            He = !0, ye(new Error("The zstd decoder's worker did not run"))
          })), te("messageerror", (() => {
            ye(new Error(`${ee}'s decoder sent a piece that could not be read`))
          }))
        })), (0, qe.H)(this.decoded), se(xe, le, [
          [ee, Pe]
        ])
      }
      push(ee) {
        se(xe, this.worker, [ee, [se(he, ee, [])]])
      }
      end() {
        se(xe, this.worker, [null])
      }
      markWorkerFailed() {
        He = !0
      }
      fail(ee) {
        this.reject(ee), this.terminate()
      }
      terminate() {
        se(Re, this.worker, [])
      }
    }

    function Fe() {
      if (globalThis.Worker !== Qe) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Ne.p + Ne.u(97), Ne.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Se = Reflect.apply,
      Ze = ArrayBuffer,
      je = "undefined" === typeof Response ? void 0 : Response,
      Ke = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      ze = function() {
        let ee;
        void 0 !== Ke && new Ke({
          __proto__: null,
          start(Pe) {
            const {
              enqueue: Ne,
              close: Me,
              error: qe
            } = Object.getPrototypeOf(Pe);
            ee = {
              enqueue: Ne,
              close: Me,
              error: qe
            }
          }
        }, {
          __proto__: null
        });
        return ee
      }(),
      We = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== ze && (0, le.i)(je, "Response", !0) && (0, le.i)(Ke, "ReadableStream", !0) && (0, le.i)(ze.enqueue, "enqueue") && (0, le.i)(ze.close, "close") && (0, le.i)(ze.error, "error") && (0, le.i)(qe.O, "body") && (0, le.i)(qe.C, "getReader") && (0, le.i)(qe.L, "read")
        } catch {
          return !1
        }
      }();
    async function ke(ee, Pe, Ne, Ye, te, le, se) {
      const Qe = new Ze(Pe),
        {
          controller: xe,
          compiled: Re
        } = function(ee) {
          try {
            let ee;
            const Pe = new Ke({
                __proto__: null,
                start(Pe) {
                  ee = Pe
                }
              }, {
                __proto__: null
              }),
              Ne = new je(Pe, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ee,
              compiled: (0, qe.H)((0, qe.n)((0, qe.Y)(Ne)))
            }
          } catch (Pe) {
            throw new Error(`${ee} could not be streamed into a compile: ${(0,Me.g)(Pe)}`)
          }
        }(ee),
        {
          enqueue: Le,
          close: me,
          error: he
        } = ze,
        ue = ee => {
          try {
            Se(he, xe, [ee])
          } catch {}
        };
      let He = 0;
      const Xe = (Ne, Me) => {
        if (He + Me > Pe) throw new Error(`${ee} decoded past its module's ${Pe} bytes`);
        Se(qe.S, new qe.f(Qe), [new qe.f(Ne), He]);
        try {
          Se(Le, xe, [new qe.f(Qe, He, Me)])
        } catch {}
        He += Me
      };
      let de, Fe;
      try {
        de = new Ve(ee, Pe, Xe, Ye, se)
      } catch (ve) {
        throw ue(ve), ve
      }
      const We = ee => {
        de.fail(ee), void 0 !== Fe && De(Fe)
      };
      let ke = !1;
      Ne.addEventListener("abort", (() => {
        ke && de.markWorkerFailed(), We(new Error(`${ee} stalled`))
      }), {
        once: !0
      }), (0, ye.t)(Re, (() => {}), We);
      try {
        let le;
        try {
          le = await fetch(ee, {
            signal: Ne
          })
        } catch (ve) {
          throw new Error(`Fetching ${ee} failed: ${(0,Me.g)(ve)}`)
        }
        const {
          ok: se,
          status: Qe,
          body: xe
        } = function(ee, Pe) {
          try {
            const {
              ok: ee,
              status: Ne
            } = Pe;
            return {
              ok: ee,
              status: Ne,
              body: Se(qe.O, Pe, [])
            }
          } catch {
            throw new Error(`${ee} came in a response a page script made`)
          }
        }(ee, le);
        if (!se) throw new Error(`Fetching ${ee} failed: HTTP ${Qe}`);
        Ye();
        const Re = Se(qe.C, xe, []);
        Fe = Re;
        const Le = () => {
          De(Re)
        };
        for ((0, ye.t)(de.decoded, Le, Le);;) {
          let Pe;
          try {
            Pe = await Se(qe.L, Re, [])
          } catch (ve) {
            throw new Error(`Downloading ${ee} failed: ${(0,Me.g)(ve)}`)
          }
          if (Pe.done) break;
          Ye(), de.push(Pe.value)
        }
        if (ke = !0, de.end(), await de.decoded, te(), He !== Pe) throw new Error(`${ee} ended before its module did`)
      } catch (ve) {
        throw ue(ve), We(ve), ve
      }
      de.terminate();
      try {
        Se(me, xe, [])
      } catch {}
      const Je = await Re;
      return void 0 !== le && await (0, qe.k)(ee, new qe.f(Qe), {
        sha256: le.sha256,
        onMismatch: () => {}
      }), Je
    }

    function De(ee) {
      try {
        (0, qe.H)(ee.cancel())
      } catch {}
    }
    const Je = ".zst.bin",
      ve = 1e3;
    let pe = !1;

    function Ae() {
      pe = !0
    }
    let ne = null;

    function Ue(ee) {
      return ne ??= function() {
        const ee = new Map,
          Pe = "bloxd_wasm_webgpu:6132461,bloxd_wasm_webgl:6605639,bloxd_wasm_webgl1:5321678,bloxd_wasm_workers:222745,bloxd_wasm_models:479536,bloxd_wasm_client:3895983";
        for (const Ne of Pe?.split(",") ?? []) {
          const [Pe = "", Me] = Ne.split(":"), qe = Number(Me);
          Number.isInteger(qe) && qe > 0 && ee.set(Pe, qe)
        }
        return ee
      }(), ne.get(ee)
    }
    async function we(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const le = Ue(ee.name);
      if (void 0 === le) return oe(await ge(ee, Pe, Ne), "cold-wasm");
      const se = We && !pe ? new de : null;
      let Qe;
      try {
        if ((0, te.c)(ee.url()) && await async function(ee) {
            const Pe = new AbortController;
            let Ne;
            const Me = (0, ye.i)((ee => {
              Ne = setTimeout((() => {
                Pe.abort(), ee(null)
              }), ve)
            }));
            try {
              const Ne = fetch(ee.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Pe.signal
                }),
                Ye = await (0, ye.r)([Ne, Me]);
              return !!Ye?.ok && ((0, qe.H)(Ye.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Ne)
            }
          }(ee.url())) return se?.stop(), await async function(ee, Pe, Ne, qe) {
          let ye = !1;
          const te = Ne && {
            sha256: Ne.sha256,
            onMismatch: () => {
              ye = !0
            }
          };
          try {
            return oe(await ge(ee, te, {
              ...qe,
              reloadOnMismatch: !1
            }), "warm")
          } catch (le) {
            const te = await Ge(ee, Pe, Ne, null);
            if (null === te) {
              if (!ye) throw le;
              console.warn(`${(0,Me.g)(le)}: downloading it again past the HTTP cache`);
              const Pe = await ge(ee, Ne, {
                ...qe,
                reload: !0
              });
              return Ne?.onReloaded?.(), oe(Pe, "warm-reloaded")
            }
            return console.warn(`${ee.url().href} from the HTTP cache failed: ${(0,Me.g)(le)}: loaded its copy instead`), (0, Ye.k)(ee), oe(te, ye ? "warm-refused" : "warm-broken")
          }
        }(ee, le, Pe, Ne);
        Qe = await Ge(ee, le, Pe, se)
      } finally {
        se?.stop()
      }
      return null !== Qe ? ((0, Ye.l)(ee), oe(Qe, "cold-worker")) : oe(await ge(ee, Pe, Ne), "cold-wasm")
    }
    async function Ee(ee) {
      const Pe = ee.url(),
        Ne = void 0 !== Ue(ee.name);
      Ne && (0, te.c)(Pe) || await (0, qe.y)((Ne ? Te(ee) : null) ?? Pe, {
        priority: "low",
        keep: !1
      })
    }

    function Te(ee) {
      return !pe && We && Xe() ? `${ee.url().href}${Je}` : null
    }

    function oe(ee, Pe) {
      return {
        __proto__: null,
        module: ee,
        path: Pe
      }
    }

    function ge(ee, Pe, Ne) {
      return void 0 === Ue(ee.name) ? (0, qe.v)(ee.url(), Pe, Ne) : (0, qe.v)(ee.url(), Pe, {
        ...Ne,
        hideThen: !0,
        onDownloaded: () => {
          (0, te.m)(ee.url()), Ne.onDownloaded?.()
        }
      })
    }
    async function Ge(ee, Pe, Ne, ye) {
      const Ye = Te(ee);
      if (null === Ye) return null;
      try {
        return await (0, qe.W)(Ye, ((ee, Me, qe) => ke(Ye, Pe, ee, Me, qe, Ne, ye)))
      } catch (te) {
        return console.warn(`${(0,Me.g)(te)}: loading ${ee.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);