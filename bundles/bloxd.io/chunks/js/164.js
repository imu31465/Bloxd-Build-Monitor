export const id = 164;
export const ids = [164];
export const modules = {
  39685: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => qN,
      e: () => en,
      g: () => mN,
      h: () => Nn,
      j: () => WN,
      l: () => zN
    });
    var tN = eN(3143),
      ON = eN(3157),
      VN = eN(39662),
      uN = eN(9102),
      KN = eN(7024),
      HN = eN(3153),
      FN = eN(3145),
      fN = eN(39689),
      rN = eN(39698);
    const dN = Reflect.apply,
      LN = "undefined" === typeof Worker ? void 0 : Worker,
      BN = LN?.prototype.postMessage,
      jN = LN?.prototype.terminate,
      TN = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      hN = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      RN = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      XN = function() {
        try {
          return (0, KN.k)(LN, "Worker", !0) && (0, KN.k)(BN, "postMessage") && (0, KN.k)(jN, "terminate") && (0, KN.k)(RN, "buffer") && void 0 !== TN && void 0 !== hN
        } catch {
          return !1
        }
      }();
    let YN = !1;

    function gN() {
      return XN && !YN
    }
    class JN {
      worker = null;
      failed = !1;
      constructor() {
        if (gN()) try {
          this.worker = wN(), dN(TN, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const NN = this.worker;
        if (this.worker = null, null !== NN && this.failed) throw dN(jN, NN, []), new Error("it did not run");
        return NN
      }
      stop() {
        const NN = this.worker;
        this.worker = null, null !== NN && dN(jN, NN, [])
      }
    }
    class iN {
      decoded;
      worker;
      reject;
      constructor(NN, nN, eN, tN, VN) {
        try {
          this.worker = VN?.take() ?? wN()
        } catch (KN) {
          throw YN = !0, new Error(`The zstd decoder's worker did not start: ${(0,HN.c)(KN)}`)
        }
        const uN = this.worker;
        this.decoded = (0, ON.e)(((nN, ON) => {
          this.reject = ON;
          const VN = (NN, nN) => {
            dN(TN, uN, [NN, nN])
          };
          VN("message", (NN => {
            tN();
            try {
              const tN = dN(hN, NN, []);
              if (!0 === tN) nN();
              else {
                if ("string" === typeof tN) throw tN.startsWith(HN.b) && (YN = !0), new Error(tN);
                eN(tN, dN(FN.z, tN, []))
              }
            } catch (KN) {
              ON(KN)
            }
          })), VN("error", (() => {
            YN = !0, ON(new Error("The zstd decoder's worker did not run"))
          })), VN("messageerror", (() => {
            ON(new Error(`${NN}'s decoder sent a piece that could not be read`))
          }))
        })), (0, FN.Y)(this.decoded), dN(BN, uN, [
          [NN, nN]
        ])
      }
      push(NN) {
        dN(BN, this.worker, [NN, [dN(RN, NN, [])]])
      }
      end() {
        dN(BN, this.worker, [null])
      }
      markWorkerFailed() {
        YN = !0
      }
      fail(NN) {
        this.reject(NN), this.terminate()
      }
      terminate() {
        dN(jN, this.worker, [])
      }
    }

    function wN() {
      if (globalThis.Worker !== LN) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(eN.p + eN.u(89), eN.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const ZN = Reflect.apply,
      bN = ArrayBuffer,
      GN = "undefined" === typeof Response ? void 0 : Response,
      sN = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      cN = function() {
        let NN;
        void 0 !== sN && new sN({
          __proto__: null,
          start(nN) {
            const {
              enqueue: eN,
              close: tN,
              error: ON
            } = Object.getPrototypeOf(nN);
            NN = {
              enqueue: eN,
              close: tN,
              error: ON
            }
          }
        }, {
          __proto__: null
        });
        return NN
      }(),
      oN = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== cN && (0, KN.k)(GN, "Response", !0) && (0, KN.k)(sN, "ReadableStream", !0) && (0, KN.k)(cN.enqueue, "enqueue") && (0, KN.k)(cN.close, "close") && (0, KN.k)(cN.error, "error") && (0, KN.k)(FN.bb, "body") && (0, KN.k)(FN.R, "getReader") && (0, KN.k)(FN.$, "read")
        } catch {
          return !1
        }
      }();
    async function yN(NN, nN, eN, tN, VN, uN, KN) {
      const fN = new bN(nN),
        {
          controller: rN,
          compiled: dN
        } = function(NN) {
          try {
            let NN;
            const nN = new sN({
                __proto__: null,
                start(nN) {
                  NN = nN
                }
              }, {
                __proto__: null
              }),
              eN = new GN(nN, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: NN,
              compiled: (0, FN.Y)((0, FN.D)((0, FN.jb)(eN)))
            }
          } catch (nN) {
            throw new Error(`${NN} could not be streamed into a compile: ${(0,HN.c)(nN)}`)
          }
        }(NN),
        {
          enqueue: LN,
          close: BN,
          error: jN
        } = cN,
        TN = NN => {
          try {
            ZN(jN, rN, [NN])
          } catch {}
        };
      let hN = 0;
      const RN = (eN, tN) => {
        if (hN + tN > nN) throw new Error(`${NN} decoded past its module's ${nN} bytes`);
        ZN(FN.cb, new FN.o(fN), [new FN.o(eN), hN]);
        try {
          ZN(LN, rN, [new FN.o(fN, hN, tN)])
        } catch {}
        hN += tN
      };
      let XN, YN;
      try {
        XN = new iN(NN, nN, RN, tN, KN)
      } catch (oN) {
        throw TN(oN), oN
      }
      const gN = NN => {
        XN.fail(NN), void 0 !== YN && CN(YN)
      };
      let JN = !1;
      eN.addEventListener("abort", (() => {
        JN && XN.markWorkerFailed(), gN(new Error(`${NN} stalled`))
      }), {
        once: !0
      }), (0, ON.q)(dN, (() => {}), gN);
      try {
        let uN;
        try {
          uN = await fetch(NN, {
            signal: eN
          })
        } catch (oN) {
          throw new Error(`Fetching ${NN} failed: ${(0,HN.c)(oN)}`)
        }
        const {
          ok: KN,
          status: fN,
          body: rN
        } = function(NN, nN) {
          try {
            const {
              ok: NN,
              status: eN
            } = nN;
            return {
              ok: NN,
              status: eN,
              body: ZN(FN.bb, nN, [])
            }
          } catch {
            throw new Error(`${NN} came in a response a page script made`)
          }
        }(NN, uN);
        if (!KN) throw new Error(`Fetching ${NN} failed: HTTP ${fN}`);
        tN();
        const dN = ZN(FN.R, rN, []);
        YN = dN;
        const LN = () => {
          CN(dN)
        };
        for ((0, ON.q)(XN.decoded, LN, LN);;) {
          let nN;
          try {
            nN = await ZN(FN.$, dN, [])
          } catch (oN) {
            throw new Error(`Downloading ${NN} failed: ${(0,HN.c)(oN)}`)
          }
          if (nN.done) break;
          tN(), XN.push(nN.value)
        }
        if (JN = !0, XN.end(), await XN.decoded, VN(), hN !== nN) throw new Error(`${NN} ended before its module did`)
      } catch (oN) {
        throw TN(oN), gN(oN), oN
      }
      XN.terminate();
      try {
        ZN(BN, rN, [])
      } catch {}
      const wN = await dN;
      return void 0 !== uN && await (0, FN.A)(NN, new FN.o(fN), {
        sha256: uN.sha256,
        onMismatch: () => {}
      }), wN
    }

    function CN(NN) {
      try {
        (0, FN.Y)(NN.cancel())
      } catch {}
    }
    const MN = ".zst.bin",
      DN = 1e3;
    let pN = null;

    function vN(NN) {
      return pN ??= function() {
        const NN = new Map,
          nN = "bloxd_wasm_webgpu:5800113,bloxd_wasm_webgl:6362095,bloxd_wasm_webgl1:5210713,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3845584";
        for (const eN of nN?.split(",") ?? []) {
          const [nN = "", tN] = eN.split(":"), ON = Number(tN);
          Number.isInteger(ON) && ON > 0 && NN.set(nN, ON)
        }
        return NN
      }(), pN.get(NN)
    }
    async function IN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tN = vN(NN.name);
      if (void 0 === tN) return SN(await kN(NN, nN, eN), "cold-wasm");
      const VN = oN ? new JN : null;
      let uN;
      try {
        if ((0, rN.e)(NN.url()) && await async function(NN) {
            const nN = new AbortController;
            let eN;
            const tN = (0, ON.e)((NN => {
              eN = setTimeout((() => {
                nN.abort(), NN(null)
              }), DN)
            }));
            try {
              const eN = fetch(NN.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: nN.signal
                }),
                VN = await (0, ON.n)([eN, tN]);
              return !!VN?.ok && ((0, FN.Y)(VN.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(eN)
            }
          }(NN.url())) return VN?.stop(), await async function(NN, nN, eN, tN) {
          let ON = !1;
          const VN = eN && {
            sha256: eN.sha256,
            onMismatch: () => {
              ON = !0
            }
          };
          try {
            return SN(await kN(NN, VN, {
              ...tN,
              reloadOnMismatch: !1
            }), "warm")
          } catch (uN) {
            const VN = await UN(NN, nN, eN, null);
            if (null === VN) {
              if (!ON) throw uN;
              console.warn(`${(0,HN.c)(uN)}: downloading it again past the HTTP cache`);
              const nN = await kN(NN, eN, {
                ...tN,
                reload: !0
              });
              return eN?.onReloaded?.(), SN(nN, "warm-reloaded")
            }
            return console.warn(`${NN.url().href} from the HTTP cache failed: ${(0,HN.c)(uN)}: loaded its copy instead`), (0, fN.j)(NN), SN(VN, ON ? "warm-refused" : "warm-broken")
          }
        }(NN, tN, nN, eN);
        uN = await UN(NN, tN, nN, VN)
      } finally {
        VN?.stop()
      }
      return null !== uN ? ((0, fN.l)(NN), SN(uN, "cold-worker")) : SN(await kN(NN, nN, eN), "cold-wasm")
    }

    function SN(NN, nN) {
      return {
        __proto__: null,
        module: NN,
        path: nN
      }
    }

    function kN(NN, nN, eN) {
      return void 0 === vN(NN.name) ? (0, FN.J)(NN.url(), nN, eN) : (0, FN.J)(NN.url(), nN, {
        ...eN,
        hideThen: !0,
        onDownloaded: () => {
          (0, rN.n)(NN.url()), eN.onDownloaded?.()
        }
      })
    }
    async function UN(NN, nN, eN, tN) {
      if (!oN || !gN()) return null;
      const ON = NN.url(),
        VN = `${ON.href}${MN}`;
      try {
        return await (0, FN.gb)(VN, ((NN, ON, uN) => yN(VN, nN, NN, ON, uN, eN, tN)))
      } catch (uN) {
        return console.warn(`${(0,HN.c)(uN)}: loading ${ON.href} instead`), null
      }
    }
    let QN = null,
      lN = !1;
    const xN = new Map,
      aN = new Map;
    let PN = null;

    function EN(NN) {
      const nN = nN => NN.filter((NN => xN.get(NN)?.state === nN)).length,
        eN = nN("compiled");
      return eN > 0 && eN === NN.length ? "compiled" : eN + nN("compiling") > 0 ? "compiling" : "none"
    }

    function mN() {
      return PN ?? EN([...xN.keys()])
    }

    function WN(NN, nN, eN) {
      return null === QN ? QN = AN(NN, nN, eN?.memoryMaximumBytes) : NN !== QN.build ? console.warn(`Bloxd wasm: ${NN.name} was asked for after ${QN.build.name} started loading, which this thread keeps`) : nN.name !== QN.workers.name && console.warn(`Bloxd wasm: ${nN.name} was asked for workers after ${QN.workers.name}, which this thread keeps`), eN?.reloadFailedDownload && !lN && (0, tN.Y)() && (lN = !0, QN = AN(QN.build, QN.workers, QN.memoryMaximumBytes)), QN.loaded
    }

    function zN(NN) {
      return null === QN ? (0, ON.e)((NN => {
        NN(!1)
      })) : ((0, tN.V)() && (QN = AN(QN.build, QN.workers, NN ?? QN.memoryMaximumBytes)), QN.loaded)
    }

    function qN(NN, nN) {
      if (null !== QN) return (0, ON.d)([]);
      const eN = NN.filter((NN => !xN.has(NN.name))).map((NN => {
        const eN = new AbortController,
          tN = () => {
            KN.downloaded = !1, null !== QN && eN.abort()
          },
          KN = {
            compiled: (0, VN.d)((() => kN(NN, (0, uN.c)(NN.name, "ahead"), {
              priority: nN,
              HV: eN.signal,
              onDownloaded: () => {
                KN.downloaded = !0
              },
              onRefetch: tN,
              retries: {
                onRetry: tN
              }
            }))),
            cancel: eN,
            downloaded: !1,
            state: "compiling"
          };
        return xN.set(NN.name, KN), (0, ON.e)((nN => {
          (0, ON.q)(KN.compiled, (() => {
            KN.downloaded = !0, KN.state = "compiled", nN()
          }), (tN => {
            KN.state = "failed", eN.signal.aborted || console.warn(`Bloxd wasm: ${NN.name}'s compile ahead of the load failed: the load compiles it afresh`, tN), nN()
          }))
        }))
      }));
      return (0, ON.d)(eN)
    }

    function AN(NN, nN, eN) {
      PN ??= EN(nN.name === NN.name ? [NN.name] : [NN.name, nN.name]);
      const VN = (0, tN.D)((async () => {
        (0, KN.A)(), aN.clear();
        const eN = nn(NN),
          tN = nN.name === NN.name ? eN : nn(nN);
        for (const {
            cancel: NN
          }
          of xN.values()) NN.abort();
        xN.clear(), await (0, ON.d)([eN, tN]);
        const VN = await eN,
          uN = await tN;
        return (0, KN.A)(), {
          module: VN,
          workerModule: uN
        }
      }), NN, eN);
      return {
        build: NN,
        workers: nN,
        memoryMaximumBytes: eN,
        loaded: VN
      }
    }

    function Nn(NN) {
      return aN.get(NN)
    }

    function nn(NN) {
      let nN = performance.now();
      const eN = xN.get(NN.name);
      xN.delete(NN.name);
      const tN = !0 === eN?.downloaded ? eN : void 0;
      return void 0 !== eN && void 0 === tN && eN.cancel.abort(), (0, ON.e)(((eN, uN) => {
        const KN = (tN, ON) => {
            aN.set(NN.name, {
              path: ON,
              ms: performance.now() - nN
            }), eN(tN)
          },
          HN = () => {
            (0, ON.q)(tn(NN, "load", {}, (() => {
              (0, VN.i)() && (nN = performance.now())
            })), (NN => {
              let {
                module: nN,
                path: eN
              } = NN;
              KN(nN, eN)
            }), uN)
          };
        void 0 === tN ? HN() : (0, ON.q)(tN.compiled, (NN => {
          KN(NN, "ahead")
        }), HN)
      }))
    }
    async function en(NN, nN) {
      const {
        module: eN
      } = await tn(NN, "optional", {
        retries: nN
      });
      return eN
    }
    async function tn(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tN = arguments.length > 3 ? arguments[3] : void 0;
      const ON = () => (tN?.(), IN(NN, (0, uN.c)(NN.name, nN), eN));
      return await ("optional" === nN ? (0, VN.f)(ON) : (0, VN.d)(ON))
    }
  },
  39662: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN,
      f: () => FN,
      i: () => fN,
      k: () => VN
    });
    var tN = eN(3157);
    let ON = null;

    function VN() {
      if (null === ON) {
        const NN = (0, tN.e)((NN => {
          NN()
        }));
        ON = {
          core: NN,
          optional: NN
        }
      }
    }

    function uN(NN) {
      return (0, tN.e)((nN => {
        const eN = () => {
          nN()
        };
        (0, tN.q)(NN, eN, eN)
      }))
    }

    function KN(NN, nN) {
      return (0, tN.e)(((eN, ON) => {
        const VN = () => {
          let NN;
          try {
            NN = nN()
          } catch (VN) {
            return void ON(VN)
          }(0, tN.q)(NN, eN, ON)
        };
        (0, tN.q)(NN, VN, VN)
      }))
    }

    function HN(NN) {
      if (null === ON) return NN();
      const nN = KN(ON.core, NN);
      return ON.core = uN(nN), nN
    }

    function FN(NN) {
      if (null === ON) return NN();
      const nN = ON.optional,
        eN = KN((0, tN.e)((NN => {
          const eN = () => {
              NN()
            },
            VN = () => {
              (0, tN.q)((0, tN.e)((NN => {
                const nN = () => {
                  const eN = ON?.core;
                  if (void 0 === eN) return void NN();
                  const VN = () => {
                    ON?.core === eN ? NN() : nN()
                  };
                  (0, tN.q)(eN, VN, VN)
                };
                nN()
              })), eN, eN)
            };
          (0, tN.q)(nN, VN, VN)
        })), NN);
      return ON.optional = uN(eN), eN
    }

    function fN() {
      return null !== ON
    }
  },
  9102: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(3145),
      ON = eN(7037),
      VN = eN(7024);

    function uN(NN, nN) {
      const eN = Object.prototype.hasOwnProperty.call(ON.b, NN) ? ON.b[NN]() : void 0;
      if (void 0 !== eN) return {
        sha256: eN,
        onMismatch: () => {
          (0, VN.z)(NN, nN)
        },
        onReloaded: () => {
          (0, VN.z)(NN, "reload")
        }
      };
      throw new tN.k(`${NN} has no release digest, so this build refuses it`)
    }
  },
  39689: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => fN,
      g: () => rN,
      j: () => FN,
      l: () => HN
    });
    var tN = eN(3153),
      ON = eN(3145),
      VN = eN(39698);
    const uN = new Map;
    let KN = null;

    function HN(NN) {
      const nN = NN.url();
      uN.set(nN.href, {
        url: nN,
        replace: !0 === uN.get(nN.href)?.replace
      })
    }

    function FN(NN) {
      const nN = NN.url();
      (0, VN.k)(nN), uN.set(nN.href, {
        url: nN,
        replace: !0
      })
    }

    function fN() {
      let NN = 0;
      for (const {
          url: nN,
          replace: eN
        }
        of uN.values())(0, VN.g)(nN, eN) && NN++;
      return {
        due: uN.size - NN,
        filledBefore: NN
      }
    }

    function rN() {
      return KN ??= async function() {
        const NN = {
          downloaded: 0,
          failed: 0
        };
        for (const [eN, {
            url: KN,
            replace: HN
          }] of [...uN])
          if ((0, VN.g)(KN, HN)) uN.delete(eN);
          else {
            try {
              await (0, ON.L)(KN, {
                priority: "low",
                cache: HN ? "reload" : "default",
                keep: !1
              })
            } catch (nN) {
              console.warn(`Bloxd wasm: ${eN} didn't download for the HTTP cache: its next load takes its copy again: ${(0,tN.c)(nN)}`), NN.failed++;
              continue
            }
            uN.delete(eN), (0, VN.p)(KN, HN), NN.downloaded++
          } return NN
      }().finally((() => {
        KN = null
      })), KN
    }
  },
  39698: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => rN,
      g: () => jN,
      k: () => LN,
      n: () => dN,
      p: () => TN
    });
    const tN = "bloxd-wasmDownloaded",
      ON = "bloxd-wasmFilled",
      VN = 12;

    function uN(NN) {
      return NN.pathname.slice(NN.pathname.lastIndexOf("/") + 1)
    }

    function KN(NN) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const nN = JSON.parse(localStorage.getItem(NN) ?? "[]");
        return Array.isArray(nN) ? nN.filter((NN => "string" === typeof NN)) : []
      } catch (nN) {
        return console.warn(`Bloxd wasm: the record ${NN} could not be read: taking it as empty`, nN), null
      }
    }

    function HN(NN, nN, eN) {
      try {
        localStorage.setItem(NN, JSON.stringify(nN.slice(-VN)))
      } catch (tN) {
        console.warn(`Bloxd wasm: ${eN}`, tN)
      }
    }

    function FN(NN, nN) {
      return NN.filter((NN => NN !== nN))
    }

    function fN(NN, nN, eN) {
      const tN = KN(NN);
      null !== tN && HN(NN, [...FN(tN, nN), nN], eN)
    }

    function rN(NN) {
      return function(NN, nN) {
        return KN(NN)?.includes(uN(nN)) ?? !1
      }(tN, NN)
    }

    function dN(NN) {
      fN(tN, uN(NN), `${uN(NN)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function LN(NN) {
      const nN = KN(tN),
        eN = uN(NN);
      !0 === nN?.includes(eN) && HN(tN, FN(nN, eN), `${eN} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function BN(NN, nN) {
      return nN ? `${uN(NN)}#replace` : uN(NN)
    }

    function jN(NN, nN) {
      return KN(ON)?.includes(BN(NN, nN)) ?? !1
    }

    function TN(NN, nN) {
      fN(ON, BN(NN, nN), `${uN(NN)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), dN(NN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);