export const id = 199;
export const ids = [199];
export const modules = {
  44224: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      g: () => TU
    });
    var nU = eU(41601),
      FU = eU(44233),
      OU = eU(6070),
      pU = eU(3220);

    function KU() {
      (0, pU.k)() && (0, nU.i)()
    }

    function TU() {
      (0, OU.i)() && (0, FU.j)()
    }
  },
  44247: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => wU,
      d: () => qU
    });
    var nU = eU(44256),
      FU = eU(44215),
      OU = eU(7017),
      pU = eU(1028),
      KU = eU(41868),
      TU = eU(44224);
    async function wU(UU, jU) {
      return await Promise.all([(0, OU.h)(void 0, !0), (0, pU.o)()]), (0, TU.e)(), (0, TU.g)(), (0, nU.n)(UU, FU.g, {
        ...jU,
        memoryMaximumBytes: (0, KU.p)()
      })
    }
    async function qU() {
      return await (0, OU.h)(void 0, !0), (0, nU.t)((0, KU.p)())
    }
  },
  44221: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bloxd_wasm_models_bg.d7109ea1785888109624.wasm"
  },
  44217: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bloxd_wasm_workers_bg.3e5574ac022d78f717d9.wasm"
  },
  44256: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => zU,
      f: () => DU,
      j: () => cU,
      l: () => WU,
      m: () => LU,
      n: () => aU,
      p: () => fU,
      t: () => HU
    });
    var nU = eU(3467),
      FU = eU(3481),
      OU = eU(41601),
      pU = eU(10392),
      KU = eU(7771),
      TU = eU(44233);
    let wU = null,
      qU = !1;
    const uU = new Map,
      AU = new Map;
    let lU = null;

    function JU(UU) {
      const jU = jU => UU.filter((UU => uU.get(UU)?.state === jU)).length,
        eU = jU("compiled");
      return eU > 0 && eU === UU.length ? "compiled" : eU + jU("compiling") > 0 ? "compiling" : "none"
    }

    function WU() {
      return lU ?? JU([...uU.keys()])
    }

    function aU(UU, jU, eU) {
      if (null === wU) wU = RU(UU, jU, eU?.memoryMaximumBytes);
      else if (function(UU, jU, eU) {
          jU !== UU.build ? console.warn(`Bloxd wasm: ${jU.name} was asked for after ${UU.build.name} started loading, which this thread keeps`) : eU.name !== UU.workers.name && console.warn(`Bloxd wasm: ${eU.name} was asked for workers after ${UU.workers.name}, which this thread keeps`)
        }(wU, UU, jU), wU.recycled && null !== wU.Wu.compiled) return wU = tU(wU.build, wU.workers, wU.Wu.compiled, eU?.memoryMaximumBytes ?? wU.memoryMaximumBytes), wU.loaded;
      return eU?.reloadFailedDownload && !qU && (0, nU.ab)() && (qU = !0, wU = RU(wU.build, wU.workers, wU.memoryMaximumBytes)), wU.loaded
    }

    function zU() {
      return null !== wU && !wU.recycled && null !== wU.Wu.compiled && "ready" === (0, nU.A)() && (0, nU.m)() === wU.build && "function" === typeof wU.build.bindings.oA
    }

    function fU() {
      return !(null === wU || !zU()) && (wU.build.bindings.oA(), (0, nU.eb)(), AU.clear(), wU = {
        ...wU,
        loaded: (0, FU.l)((UU => {
          UU(!1)
        })),
        recycled: !0
      }, !0)
    }

    function tU(UU, jU, eU, FU) {
      const OU = (0, nU.H)((() => ((0, KU.u)(), AU.clear(), AU.set(UU.name, {
        path: "Wu",
        ms: 0
      }), AU.set(jU.name, {
        path: "Wu",
        ms: 0
      }), Promise.resolve(eU))), UU, FU);
      return {
        build: UU,
        workers: jU,
        memoryMaximumBytes: FU,
        loaded: OU,
        Wu: {
          compiled: eU
        },
        recycled: !1
      }
    }

    function HU(UU) {
      if (null === wU) return (0, FU.l)((UU => {
        UU(!1)
      }));
      if (!wU.recycled && (0, nU.Z)()) {
        const {
          build: jU,
          workers: eU,
          Wu: nU
        } = wU, FU = UU ?? wU.memoryMaximumBytes;
        wU = null === nU.compiled ? RU(jU, eU, FU) : tU(jU, eU, nU.compiled, FU)
      }
      return wU.loaded
    }

    function DU(UU, jU) {
      if (null !== wU) return (0, FU.h)([]);
      const eU = UU.filter((UU => !uU.has(UU.name))).map((UU => {
        const eU = new AbortController,
          nU = () => {
            KU.downloaded = !1, null !== wU && eU.abort()
          },
          KU = {
            compiled: (0, OU.d)((() => (0, TU.d)(UU, (0, pU.e)(UU.name, "ahead"), {
              priority: jU,
              ZU: eU.signal,
              onDownloaded: () => {
                KU.downloaded = !0
              },
              onRefetch: nU,
              retries: {
                onRetry: nU
              }
            }))),
            cancel: eU,
            downloaded: !1,
            state: "compiling"
          };
        return uU.set(UU.name, KU), (0, FU.l)((jU => {
          (0, FU.r)(KU.compiled, (() => {
            KU.downloaded = !0, KU.state = "compiled", jU()
          }), (nU => {
            KU.state = "failed", eU.signal.aborted || console.warn(`Bloxd wasm: ${UU.name}'s compile ahead of the load failed: the load compiles it afresh`, nU), jU()
          }))
        }))
      }));
      return (0, FU.h)(eU)
    }

    function RU(UU, jU, eU) {
      lU ??= JU(jU.name === UU.name ? [UU.name] : [UU.name, jU.name]);
      const OU = {
          compiled: null
        },
        pU = (0, nU.H)((async () => {
          (0, KU.u)(), AU.clear();
          const eU = SU(UU),
            nU = jU.name === UU.name ? eU : SU(jU);
          for (const {
              cancel: UU
            }
            of uU.values()) UU.abort();
          uU.clear(), await (0, FU.h)([eU, nU]);
          const pU = await eU,
            TU = await nU;
          return (0, KU.u)(), OU.compiled = {
            module: pU,
            workerModule: TU
          }, OU.compiled
        }), UU, eU);
      return {
        build: UU,
        workers: jU,
        memoryMaximumBytes: eU,
        loaded: pU,
        Wu: OU,
        recycled: !1
      }
    }

    function LU(UU) {
      return AU.get(UU)
    }

    function SU(UU) {
      let jU = performance.now();
      const eU = uU.get(UU.name);
      uU.delete(UU.name);
      const nU = !0 === eU?.downloaded ? eU : void 0;
      return void 0 !== eU && void 0 === nU && eU.cancel.abort(), (0, FU.l)(((eU, pU) => {
        const KU = (nU, FU) => {
            AU.set(UU.name, {
              path: FU,
              ms: performance.now() - jU
            }), eU(nU)
          },
          TU = () => {
            (0, FU.r)(NU(UU, "load", {}, (() => {
              (0, OU.f)() && (jU = performance.now())
            })), (UU => {
              let {
                module: jU,
                path: eU
              } = UU;
              KU(jU, eU)
            }), pU)
          };
        void 0 === nU ? TU() : (0, FU.r)(nU.compiled, (UU => {
          KU(UU, "ahead")
        }), TU)
      }))
    }
    async function cU(UU, jU) {
      const {
        module: eU
      } = await NU(UU, "optional", {
        retries: jU
      });
      return eU
    }
    async function NU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        nU = arguments.length > 3 ? arguments[3] : void 0;
      const FU = () => (nU?.(), (0, TU.f)(UU, (0, pU.e)(UU.name, jU), eU));
      return await ("optional" === jU ? (0, OU.e)(FU) : (0, OU.d)(FU))
    }
  },
  44215: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      g: () => nU
    });
    const nU = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new eU.U(eU(44217))
      }
    };
    const FU = {
      name: "bloxd_wasm_models",
      url: function() {
        return new eU.U(eU(44221))
      }
    }
  },
  41601: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      e: () => wU,
      f: () => qU,
      i: () => OU
    });
    var nU = eU(3481);
    let FU = null;

    function OU() {
      if (null === FU) {
        const UU = (0, nU.l)((UU => {
          UU()
        }));
        FU = {
          core: UU,
          optional: UU
        }
      }
    }

    function pU(UU) {
      return (0, nU.l)((jU => {
        const eU = () => {
          jU()
        };
        (0, nU.r)(UU, eU, eU)
      }))
    }

    function KU(UU, jU) {
      return (0, nU.l)(((eU, FU) => {
        const OU = () => {
          let UU;
          try {
            UU = jU()
          } catch (OU) {
            return void FU(OU)
          }(0, nU.r)(UU, eU, FU)
        };
        (0, nU.r)(UU, OU, OU)
      }))
    }

    function TU(UU) {
      if (null === FU) return UU();
      const jU = KU(FU.core, UU);
      return FU.core = pU(jU), jU
    }

    function wU(UU) {
      if (null === FU) return UU();
      const jU = FU.optional,
        eU = KU((0, nU.l)((UU => {
          const eU = () => {
              UU()
            },
            OU = () => {
              (0, nU.r)((0, nU.l)((UU => {
                const jU = () => {
                  const eU = FU?.core;
                  if (void 0 === eU) return void UU();
                  const OU = () => {
                    FU?.core === eU ? UU() : jU()
                  };
                  (0, nU.r)(eU, OU, OU)
                };
                jU()
              })), eU, eU)
            };
          (0, nU.r)(jU, OU, OU)
        })), UU);
      return FU.optional = pU(eU), eU
    }

    function qU() {
      return null !== FU
    }
  },
  10392: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU
    });
    var nU = eU(3470);
    const FU = {
      bloxd_wasm: () => "04815e65ac6080ff34356203111a85921968b1f1a1f568a227df6fc360fab224",
      bloxd_wasm_client: () => "4869ee95b7788304d5f6a5ccda6be8ee777b47fc0d717b19726c4889cd4241ae",
      bloxd_wasm_workers: () => "d1e7f202f860a029489d21387b6f05f2743d9ca7c16b8d5a29cd9c0b21e8a3de",
      bloxd_wasm_models: () => "2ed043414fcb2711ee39f579e2f517ae97263b93f18c573691a47e983e14da69",
      bloxd_wasm_webgpu: () => "7f80a44f345e5c96bb26a842b81749a7344aec15ab3a6b9c7aa4519f58e1ff23",
      bloxd_wasm_webgl: () => "325e49b05ce886ecde2920fdf1034ca75377125db307e6dc2097caaf10f7a1ea",
      bloxd_wasm_webgl1: () => "ec62be1470314d2b0af726d3a980dbb0a38e472f5f8fab2c077f575e4dee77ab",
      bloxd_wasm_replay: () => "8307f2e3943cdebd9e6d2266bcd78b6dc2b63a7af1709267b3c3a1b7ba06bb76",
      bloxd_wasm_recorder: () => "96a6c24ec5ee5e5efc28d2bdee61a14c0f22c2af9f40d86a404521695d8ede1d",
      bloxd_wasm_anim: () => "23645f9a13f6c2ff1cb908ff842b929fd1286399b585a09b40a5bd076a235c31",
      bloxd_wasm_textures: () => "fcecd693921f6752d030aa3309fd8d31529deb37b368626b68ea7d9ab07c6249",
      bloxd_wasm_shader_pack: () => "cde0e35fc1504959a24d3b287604bba92093fdcc34ae3fc5693465c8a5f6fb39"
    };
    var OU = eU(7771);

    function pU(UU, jU) {
      const eU = Object.prototype.hasOwnProperty.call(FU, UU) ? FU[UU]() : void 0;
      if (void 0 !== eU) return {
        sha256: eU,
        onMismatch: () => {
          (0, OU.r)(UU, jU)
        },
        onReloaded: () => {
          (0, OU.r)(UU, "reload")
        }
      };
      throw new nU.h(`${UU} has no release digest, so this build refuses it`)
    }
  },
  44235: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => qU,
      f: () => uU,
      j: () => wU,
      k: () => TU
    });
    var nU = eU(3479),
      FU = eU(3470),
      OU = eU(44241);
    const pU = new Map;
    let KU = null;

    function TU(UU) {
      const jU = UU.url();
      pU.set(jU.href, {
        url: jU,
        replace: !0 === pU.get(jU.href)?.replace
      })
    }

    function wU(UU) {
      const jU = UU.url();
      (0, OU.g)(jU), pU.set(jU.href, {
        url: jU,
        replace: !0
      })
    }

    function qU() {
      let UU = 0;
      for (const {
          url: jU,
          replace: eU
        }
        of pU.values())(0, OU.f)(jU, eU) && UU++;
      return {
        due: pU.size - UU,
        filledBefore: UU
      }
    }

    function uU() {
      return KU ??= async function() {
        const UU = {
          downloaded: 0,
          failed: 0
        };
        for (const [eU, {
            url: KU,
            replace: TU
          }] of [...pU])
          if ((0, OU.f)(KU, TU)) pU.delete(eU);
          else {
            try {
              await (0, FU.x)(KU, {
                priority: "low",
                cache: TU ? "reload" : "default",
                keep: !1
              })
            } catch (jU) {
              console.warn(`Bloxd wasm: ${eU} didn't download for the HTTP cache: its next load takes its copy again: ${(0,nU.e)(jU)}`), UU.failed++;
              continue
            }
            pU.delete(eU), (0, OU.l)(KU, TU), UU.downloaded++
          } return UU
      }().finally((() => {
        KU = null
      })), KU
    }
  },
  44241: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => uU,
      f: () => WU,
      g: () => lU,
      i: () => AU,
      l: () => aU
    });
    const nU = "bloxd-wasmDownloaded",
      FU = "bloxd-wasmFilled",
      OU = 12;

    function pU(UU) {
      return UU.pathname.slice(UU.pathname.lastIndexOf("/") + 1)
    }

    function KU(UU) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const jU = JSON.parse(localStorage.getItem(UU) ?? "[]");
        return Array.isArray(jU) ? jU.filter((UU => "string" === typeof UU)) : []
      } catch (jU) {
        return console.warn(`Bloxd wasm: the record ${UU} could not be read: taking it as empty`, jU), null
      }
    }

    function TU(UU, jU, eU) {
      try {
        localStorage.setItem(UU, JSON.stringify(jU.slice(-OU)))
      } catch (nU) {
        console.warn(`Bloxd wasm: ${eU}`, nU)
      }
    }

    function wU(UU, jU) {
      return UU.filter((UU => UU !== jU))
    }

    function qU(UU, jU, eU) {
      const nU = KU(UU);
      null !== nU && TU(UU, [...wU(nU, jU), jU], eU)
    }

    function uU(UU) {
      return function(UU, jU) {
        return KU(UU)?.includes(pU(jU)) ?? !1
      }(nU, UU)
    }

    function AU(UU) {
      qU(nU, pU(UU), `${pU(UU)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function lU(UU) {
      const jU = KU(nU),
        eU = pU(UU);
      !0 === jU?.includes(eU) && TU(nU, wU(jU, eU), `${eU} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function JU(UU, jU) {
      return jU ? `${pU(UU)}#replace` : pU(UU)
    }

    function WU(UU, jU) {
      return KU(FU)?.includes(JU(UU, jU)) ?? !1
    }

    function aU(UU, jU) {
      qU(FU, JU(UU, jU), `${pU(UU)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), AU(UU)
    }
  },
  44233: (UU, jU, eU) => {
    eU.d(jU, {
      f: () => hU,
      d: () => gU,
      h: () => VU,
      j: () => YU
    });
    var nU = eU(3479),
      FU = eU(3470),
      OU = eU(3481),
      pU = eU(44235),
      KU = eU(44241),
      TU = eU(7771);
    const wU = Reflect.apply,
      qU = "undefined" === typeof Worker ? void 0 : Worker,
      uU = qU?.prototype.postMessage,
      AU = qU?.prototype.terminate,
      lU = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      JU = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      WU = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      aU = function() {
        try {
          return (0, TU.g)(qU, "Worker", !0) && (0, TU.g)(uU, "postMessage") && (0, TU.g)(AU, "terminate") && (0, TU.g)(WU, "buffer") && void 0 !== lU && void 0 !== JU
        } catch {
          return !1
        }
      }();
    let zU = !1;

    function fU() {
      return aU && !zU
    }
    class tU {
      worker = null;
      failed = !1;
      constructor() {
        if (fU()) try {
          this.worker = DU(), wU(lU, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const UU = this.worker;
        if (this.worker = null, null !== UU && this.failed) throw wU(AU, UU, []), new Error("it did not run");
        return UU
      }
      stop() {
        const UU = this.worker;
        this.worker = null, null !== UU && wU(AU, UU, [])
      }
    }
    class HU {
      decoded;
      worker;
      reject;
      constructor(UU, jU, eU, pU, KU) {
        try {
          this.worker = KU?.take() ?? DU()
        } catch (qU) {
          throw zU = !0, new Error(`The zstd decoder's worker did not start: ${(0,nU.e)(qU)}`)
        }
        const TU = this.worker;
        this.decoded = (0, OU.l)(((jU, OU) => {
          this.reject = OU;
          const KU = (UU, jU) => {
            wU(lU, TU, [UU, jU])
          };
          KU("message", (UU => {
            pU();
            try {
              const OU = wU(JU, UU, []);
              if (!0 === OU) jU();
              else {
                if ("string" === typeof OU) throw OU.startsWith(nU.d) && (zU = !0), new Error(OU);
                eU(OU, wU(FU.l, OU, []))
              }
            } catch (qU) {
              OU(qU)
            }
          })), KU("error", (() => {
            zU = !0, OU(new Error("The zstd decoder's worker did not run"))
          })), KU("messageerror", (() => {
            OU(new Error(`${UU}'s decoder sent a piece that could not be read`))
          }))
        })), (0, FU.M)(this.decoded), wU(uU, TU, [
          [UU, jU]
        ])
      }
      push(UU) {
        wU(uU, this.worker, [UU, [wU(WU, UU, [])]])
      }
      end() {
        wU(uU, this.worker, [null])
      }
      markWorkerFailed() {
        zU = !0
      }
      fail(UU) {
        this.reject(UU), this.terminate()
      }
      terminate() {
        wU(AU, this.worker, [])
      }
    }

    function DU() {
      if (globalThis.Worker !== qU) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(eU.p + eU.u(97), eU.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const RU = Reflect.apply,
      LU = ArrayBuffer,
      SU = "undefined" === typeof Response ? void 0 : Response,
      cU = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      NU = function() {
        let UU;
        void 0 !== cU && new cU({
          __proto__: null,
          start(jU) {
            const {
              enqueue: eU,
              close: nU,
              error: FU
            } = Object.getPrototypeOf(jU);
            UU = {
              enqueue: eU,
              close: nU,
              error: FU
            }
          }
        }, {
          __proto__: null
        });
        return UU
      }(),
      XU = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== NU && (0, TU.g)(SU, "Response", !0) && (0, TU.g)(cU, "ReadableStream", !0) && (0, TU.g)(NU.enqueue, "enqueue") && (0, TU.g)(NU.close, "close") && (0, TU.g)(NU.error, "error") && (0, TU.g)(FU.U, "body") && (0, TU.g)(FU.D, "getReader") && (0, TU.g)(FU.Q, "read")
        } catch {
          return !1
        }
      }();
    async function oU(UU, jU, eU, pU, KU, TU, wU) {
      const qU = new LU(jU),
        {
          controller: uU,
          compiled: AU
        } = function(UU) {
          try {
            let UU;
            const jU = new cU({
                __proto__: null,
                start(jU) {
                  UU = jU
                }
              }, {
                __proto__: null
              }),
              eU = new SU(jU, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: UU,
              compiled: (0, FU.M)((0, FU.p)((0, FU.$)(eU)))
            }
          } catch (jU) {
            throw new Error(`${UU} could not be streamed into a compile: ${(0,nU.e)(jU)}`)
          }
        }(UU),
        {
          enqueue: lU,
          close: JU,
          error: WU
        } = NU,
        aU = UU => {
          try {
            RU(WU, uU, [UU])
          } catch {}
        };
      let zU = 0;
      const fU = (eU, nU) => {
        if (zU + nU > jU) throw new Error(`${UU} decoded past its module's ${jU} bytes`);
        RU(FU.V, new FU.i(qU), [new FU.i(eU), zU]);
        try {
          RU(lU, uU, [new FU.i(qU, zU, nU)])
        } catch {}
        zU += nU
      };
      let tU, DU;
      try {
        tU = new HU(UU, jU, fU, pU, wU)
      } catch (ZU) {
        throw aU(ZU), ZU
      }
      const XU = UU => {
        tU.fail(UU), void 0 !== DU && EU(DU)
      };
      let oU = !1;
      eU.addEventListener("abort", (() => {
        oU && tU.markWorkerFailed(), XU(new Error(`${UU} stalled`))
      }), {
        once: !0
      }), (0, OU.r)(AU, (() => {}), XU);
      try {
        let TU;
        try {
          TU = await fetch(UU, {
            signal: eU
          })
        } catch (ZU) {
          throw new Error(`Fetching ${UU} failed: ${(0,nU.e)(ZU)}`)
        }
        const {
          ok: wU,
          status: qU,
          body: uU
        } = function(UU, jU) {
          try {
            const {
              ok: UU,
              status: eU
            } = jU;
            return {
              ok: UU,
              status: eU,
              body: RU(FU.U, jU, [])
            }
          } catch {
            throw new Error(`${UU} came in a response a page script made`)
          }
        }(UU, TU);
        if (!wU) throw new Error(`Fetching ${UU} failed: HTTP ${qU}`);
        pU();
        const AU = RU(FU.D, uU, []);
        DU = AU;
        const lU = () => {
          EU(AU)
        };
        for ((0, OU.r)(tU.decoded, lU, lU);;) {
          let jU;
          try {
            jU = await RU(FU.Q, AU, [])
          } catch (ZU) {
            throw new Error(`Downloading ${UU} failed: ${(0,nU.e)(ZU)}`)
          }
          if (jU.done) break;
          pU(), tU.push(jU.value)
        }
        if (oU = !0, tU.end(), await tU.decoded, KU(), zU !== jU) throw new Error(`${UU} ended before its module did`)
      } catch (ZU) {
        throw aU(ZU), XU(ZU), ZU
      }
      tU.terminate();
      try {
        RU(JU, uU, [])
      } catch {}
      const BU = await AU;
      return void 0 !== TU && await (0, FU.n)(UU, new FU.i(qU), {
        sha256: TU.sha256,
        onMismatch: () => {}
      }), BU
    }

    function EU(UU) {
      try {
        (0, FU.M)(UU.cancel())
      } catch {}
    }
    const BU = ".zst.bin",
      ZU = 1e3;
    let rU = !1;

    function YU() {
      rU = !0
    }
    let IU = null;

    function GU(UU) {
      return IU ??= function() {
        const UU = new Map,
          jU = "bloxd_wasm_webgpu:6122630,bloxd_wasm_webgl:6594386,bloxd_wasm_webgl1:5305896,bloxd_wasm_workers:222745,bloxd_wasm_models:479530,bloxd_wasm_client:3889548";
        for (const eU of jU?.split(",") ?? []) {
          const [jU = "", nU] = eU.split(":"), FU = Number(nU);
          Number.isInteger(FU) && FU > 0 && UU.set(jU, FU)
        }
        return UU
      }(), IU.get(UU)
    }
    async function hU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const TU = GU(UU.name);
      if (void 0 === TU) return iU(await gU(UU, jU, eU), "cold-wasm");
      const wU = XU && !rU ? new tU : null;
      let qU;
      try {
        if ((0, KU.e)(UU.url()) && await async function(UU) {
            const jU = new AbortController;
            let eU;
            const nU = (0, OU.l)((UU => {
              eU = setTimeout((() => {
                jU.abort(), UU(null)
              }), ZU)
            }));
            try {
              const eU = fetch(UU.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: jU.signal
                }),
                pU = await (0, OU.q)([eU, nU]);
              return !!pU?.ok && ((0, FU.M)(pU.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(eU)
            }
          }(UU.url())) return wU?.stop(), await async function(UU, jU, eU, FU) {
          let OU = !1;
          const KU = eU && {
            sha256: eU.sha256,
            onMismatch: () => {
              OU = !0
            }
          };
          try {
            return iU(await gU(UU, KU, {
              ...FU,
              reloadOnMismatch: !1
            }), "warm")
          } catch (TU) {
            const KU = await QU(UU, jU, eU, null);
            if (null === KU) {
              if (!OU) throw TU;
              console.warn(`${(0,nU.e)(TU)}: downloading it again past the HTTP cache`);
              const jU = await gU(UU, eU, {
                ...FU,
                reload: !0
              });
              return eU?.onReloaded?.(), iU(jU, "warm-reloaded")
            }
            return console.warn(`${UU.url().href} from the HTTP cache failed: ${(0,nU.e)(TU)}: loaded its copy instead`), (0, pU.j)(UU), iU(KU, OU ? "warm-refused" : "warm-broken")
          }
        }(UU, TU, jU, eU);
        qU = await QU(UU, TU, jU, wU)
      } finally {
        wU?.stop()
      }
      return null !== qU ? ((0, pU.k)(UU), iU(qU, "cold-worker")) : iU(await gU(UU, jU, eU), "cold-wasm")
    }
    async function VU(UU) {
      const jU = UU.url(),
        eU = void 0 !== GU(UU.name);
      eU && (0, KU.e)(jU) || await (0, FU.x)((eU ? yU(UU) : null) ?? jU, {
        priority: "low",
        keep: !1
      })
    }

    function yU(UU) {
      return !rU && XU && fU() ? `${UU.url().href}${BU}` : null
    }

    function iU(UU, jU) {
      return {
        __proto__: null,
        module: UU,
        path: jU
      }
    }

    function gU(UU, jU, eU) {
      return void 0 === GU(UU.name) ? (0, FU.w)(UU.url(), jU, eU) : (0, FU.w)(UU.url(), jU, {
        ...eU,
        hideThen: !0,
        onDownloaded: () => {
          (0, KU.i)(UU.url()), eU.onDownloaded?.()
        }
      })
    }
    async function QU(UU, jU, eU, OU) {
      const pU = yU(UU);
      if (null === pU) return null;
      try {
        return await (0, FU.Y)(pU, ((UU, nU, FU) => oU(pU, jU, UU, nU, FU, eU, OU)))
      } catch (KU) {
        return console.warn(`${(0,nU.e)(KU)}: loading ${UU.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);