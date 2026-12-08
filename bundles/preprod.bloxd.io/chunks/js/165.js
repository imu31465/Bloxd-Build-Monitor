export const id = 165;
export const ids = [165];
export const modules = {
  39445: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => EP,
      d: () => RJ,
      f: () => tP,
      j: () => PJ,
      l: () => bP,
      m: () => VP
    });
    var AP = RP(3038),
      fP = RP(3053),
      sP = RP(39427),
      SP = RP(8724),
      GP = RP(6693),
      lP = RP(3049),
      wP = RP(3042),
      IP = RP(39448),
      gP = RP(39451);
    const jP = Reflect.apply,
      vP = "undefined" === typeof Worker ? void 0 : Worker,
      yP = vP?.prototype.postMessage,
      zP = vP?.prototype.terminate,
      pP = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      xP = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      LP = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      HP = function() {
        try {
          return (0, GP.m)(vP, "Worker", !0) && (0, GP.m)(yP, "postMessage") && (0, GP.m)(zP, "terminate") && (0, GP.m)(LP, "buffer") && void 0 !== pP && void 0 !== xP
        } catch {
          return !1
        }
      }();
    let ZP = !1;

    function nP() {
      return HP && !ZP
    }
    class DP {
      worker = null;
      failed = !1;
      constructor() {
        if (nP()) try {
          this.worker = hP(), jP(pP, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const PP = this.worker;
        if (this.worker = null, null !== PP && this.failed) throw jP(zP, PP, []), new Error("it did not run");
        return PP
      }
      stop() {
        const PP = this.worker;
        this.worker = null, null !== PP && jP(zP, PP, [])
      }
    }
    class TP {
      decoded;
      worker;
      reject;
      constructor(PP, JP, RP, AP, sP) {
        try {
          this.worker = sP?.take() ?? hP()
        } catch (GP) {
          throw ZP = !0, new Error(`The zstd decoder's worker did not start: ${(0,lP.h)(GP)}`)
        }
        const SP = this.worker;
        this.decoded = (0, fP.f)(((JP, fP) => {
          this.reject = fP;
          const sP = (PP, JP) => {
            jP(pP, SP, [PP, JP])
          };
          sP("message", (PP => {
            AP();
            try {
              const AP = jP(xP, PP, []);
              if (!0 === AP) JP();
              else {
                if ("string" === typeof AP) throw AP.startsWith(lP.e) && (ZP = !0), new Error(AP);
                RP(AP, jP(wP.t, AP, []))
              }
            } catch (GP) {
              fP(GP)
            }
          })), sP("error", (() => {
            ZP = !0, fP(new Error("The zstd decoder's worker did not run"))
          })), sP("messageerror", (() => {
            fP(new Error(`${PP}'s decoder sent a piece that could not be read`))
          }))
        })), (0, wP.P)(this.decoded), jP(yP, SP, [
          [PP, JP]
        ])
      }
      push(PP) {
        jP(yP, this.worker, [PP, [jP(LP, PP, [])]])
      }
      end() {
        jP(yP, this.worker, [null])
      }
      markWorkerFailed() {
        ZP = !0
      }
      fail(PP) {
        this.reject(PP), this.terminate()
      }
      terminate() {
        jP(zP, this.worker, [])
      }
    }

    function hP() {
      if (globalThis.Worker !== vP) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(RP.p + RP.u(89), RP.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const aP = Reflect.apply,
      YP = ArrayBuffer,
      iP = "undefined" === typeof Response ? void 0 : Response,
      WP = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      mP = function() {
        let PP;
        void 0 !== WP && new WP({
          __proto__: null,
          start(JP) {
            const {
              enqueue: RP,
              close: AP,
              error: fP
            } = Object.getPrototypeOf(JP);
            PP = {
              enqueue: RP,
              close: AP,
              error: fP
            }
          }
        }, {
          __proto__: null
        });
        return PP
      }(),
      OP = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== mP && (0, GP.m)(iP, "Response", !0) && (0, GP.m)(WP, "ReadableStream", !0) && (0, GP.m)(mP.enqueue, "enqueue") && (0, GP.m)(mP.close, "close") && (0, GP.m)(mP.error, "error") && (0, GP.m)(wP.U, "body") && (0, GP.m)(wP.I, "getReader") && (0, GP.m)(wP.Q, "read")
        } catch {
          return !1
        }
      }();
    async function rP(PP, JP, RP, AP, sP, SP, GP) {
      const IP = new YP(JP),
        {
          controller: gP,
          compiled: jP
        } = function(PP) {
          try {
            let PP;
            const JP = new WP({
                __proto__: null,
                start(JP) {
                  PP = JP
                }
              }, {
                __proto__: null
              }),
              RP = new iP(JP, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: PP,
              compiled: (0, wP.P)((0, wP.B)((0, wP.$)(RP)))
            }
          } catch (JP) {
            throw new Error(`${PP} could not be streamed into a compile: ${(0,lP.h)(JP)}`)
          }
        }(PP),
        {
          enqueue: vP,
          close: yP,
          error: zP
        } = mP,
        pP = PP => {
          try {
            aP(zP, gP, [PP])
          } catch {}
        };
      let xP = 0;
      const LP = (RP, AP) => {
        if (xP + AP > JP) throw new Error(`${PP} decoded past its module's ${JP} bytes`);
        aP(wP.W, new wP.l(IP), [new wP.l(RP), xP]);
        try {
          aP(vP, gP, [new wP.l(IP, xP, AP)])
        } catch {}
        xP += AP
      };
      let HP, ZP;
      try {
        HP = new TP(PP, JP, LP, AP, GP)
      } catch (OP) {
        throw pP(OP), OP
      }
      const nP = PP => {
        HP.fail(PP), void 0 !== ZP && XP(ZP)
      };
      let DP = !1;
      RP.addEventListener("abort", (() => {
        DP && HP.markWorkerFailed(), nP(new Error(`${PP} stalled`))
      }), {
        once: !0
      }), (0, fP.t)(jP, (() => {}), nP);
      try {
        let SP;
        try {
          SP = await fetch(PP, {
            signal: RP
          })
        } catch (OP) {
          throw new Error(`Fetching ${PP} failed: ${(0,lP.h)(OP)}`)
        }
        const {
          ok: GP,
          status: IP,
          body: gP
        } = function(PP, JP) {
          try {
            const {
              ok: PP,
              status: RP
            } = JP;
            return {
              ok: PP,
              status: RP,
              body: aP(wP.U, JP, [])
            }
          } catch {
            throw new Error(`${PP} came in a response a page script made`)
          }
        }(PP, SP);
        if (!GP) throw new Error(`Fetching ${PP} failed: HTTP ${IP}`);
        AP();
        const jP = aP(wP.I, gP, []);
        ZP = jP;
        const vP = () => {
          XP(jP)
        };
        for ((0, fP.t)(HP.decoded, vP, vP);;) {
          let JP;
          try {
            JP = await aP(wP.Q, jP, [])
          } catch (OP) {
            throw new Error(`Downloading ${PP} failed: ${(0,lP.h)(OP)}`)
          }
          if (JP.done) break;
          AP(), HP.push(JP.value)
        }
        if (DP = !0, HP.end(), await HP.decoded, sP(), xP !== JP) throw new Error(`${PP} ended before its module did`)
      } catch (OP) {
        throw pP(OP), nP(OP), OP
      }
      HP.terminate();
      try {
        aP(yP, gP, [])
      } catch {}
      const hP = await jP;
      return void 0 !== SP && await (0, wP.x)(PP, new wP.l(IP), {
        sha256: SP.sha256,
        onMismatch: () => {}
      }), hP
    }

    function XP(PP) {
      try {
        (0, wP.P)(PP.cancel())
      } catch {}
    }
    const oP = ".zst.bin",
      NP = 1e3;
    let cP = null;

    function FP(PP) {
      return cP ??= function() {
        const PP = new Map,
          JP = "bloxd_wasm_webgpu:5779932,bloxd_wasm_webgl:6213972,bloxd_wasm_webgl1:5191237,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3842500";
        for (const RP of JP?.split(",") ?? []) {
          const [JP = "", AP] = RP.split(":"), fP = Number(AP);
          Number.isInteger(fP) && fP > 0 && PP.set(JP, fP)
        }
        return PP
      }(), cP.get(PP)
    }
    async function kP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const AP = FP(PP.name);
      if (void 0 === AP) return qP(await eP(PP, JP, RP), "cold-wasm");
      const sP = OP ? new DP : null;
      let SP;
      try {
        if ((0, gP.b)(PP.url()) && await async function(PP) {
            const JP = new AbortController;
            let RP;
            const AP = (0, fP.f)((PP => {
              RP = setTimeout((() => {
                JP.abort(), PP(null)
              }), NP)
            }));
            try {
              const RP = fetch(PP.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: JP.signal
                }),
                sP = await (0, fP.p)([RP, AP]);
              return !!sP?.ok && ((0, wP.P)(sP.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(RP)
            }
          }(PP.url())) return sP?.stop(), await async function(PP, JP, RP, AP) {
          let fP = !1;
          const sP = RP && {
            sha256: RP.sha256,
            onMismatch: () => {
              fP = !0
            }
          };
          try {
            return qP(await eP(PP, sP, {
              ...AP,
              reloadOnMismatch: !1
            }), "warm")
          } catch (SP) {
            const sP = await dP(PP, JP, RP, null);
            if (null === sP) {
              if (!fP) throw SP;
              console.warn(`${(0,lP.h)(SP)}: downloading it again past the HTTP cache`);
              const JP = await eP(PP, RP, {
                ...AP,
                reload: !0
              });
              return RP?.onReloaded?.(), qP(JP, "warm-reloaded")
            }
            return console.warn(`${PP.url().href} from the HTTP cache failed: ${(0,lP.h)(SP)}: loaded its copy instead`), (0, IP.k)(PP), qP(sP, fP ? "warm-refused" : "warm-broken")
          }
        }(PP, AP, JP, RP);
        SP = await dP(PP, AP, JP, sP)
      } finally {
        sP?.stop()
      }
      return null !== SP ? ((0, IP.l)(PP), qP(SP, "cold-worker")) : qP(await eP(PP, JP, RP), "cold-wasm")
    }

    function qP(PP, JP) {
      return {
        __proto__: null,
        module: PP,
        path: JP
      }
    }

    function eP(PP, JP, RP) {
      return void 0 === FP(PP.name) ? (0, wP.F)(PP.url(), JP, RP) : (0, wP.F)(PP.url(), JP, {
        ...RP,
        hideThen: !0,
        onDownloaded: () => {
          (0, gP.l)(PP.url()), RP.onDownloaded?.()
        }
      })
    }
    async function dP(PP, JP, RP, AP) {
      if (!OP || !nP()) return null;
      const fP = PP.url(),
        sP = `${fP.href}${oP}`;
      try {
        return await (0, wP.X)(sP, ((PP, fP, SP) => rP(sP, JP, PP, fP, SP, RP, AP)))
      } catch (SP) {
        return console.warn(`${(0,lP.h)(SP)}: loading ${fP.href} instead`), null
      }
    }
    let KP = null,
      BP = !1;
    const QP = new Map,
      CP = new Map;
    let MP = null;

    function UP(PP) {
      const JP = JP => PP.filter((PP => QP.get(PP)?.state === JP)).length,
        RP = JP("compiled");
      return RP > 0 && RP === PP.length ? "compiled" : RP + JP("compiling") > 0 ? "compiling" : "none"
    }

    function tP() {
      return MP ?? UP([...QP.keys()])
    }

    function bP(PP, JP, RP) {
      return null === KP ? KP = uP(PP, JP, RP?.memoryMaximumBytes) : PP !== KP.build ? console.warn(`Bloxd wasm: ${PP.name} was asked for after ${KP.build.name} started loading, which this thread keeps`) : JP.name !== KP.workers.name && console.warn(`Bloxd wasm: ${JP.name} was asked for workers after ${KP.workers.name}, which this thread keeps`), RP?.reloadFailedDownload && !BP && (0, AP.bb)() && (BP = !0, KP = uP(KP.build, KP.workers, KP.memoryMaximumBytes)), KP.loaded
    }

    function VP(PP) {
      return null === KP ? (0, fP.f)((PP => {
        PP(!1)
      })) : ((0, AP.ab)() && (KP = uP(KP.build, KP.workers, PP ?? KP.memoryMaximumBytes)), KP.loaded)
    }

    function EP(PP, JP) {
      if (null !== KP) return (0, fP.e)([]);
      const RP = PP.filter((PP => !QP.has(PP.name))).map((PP => {
        const RP = new AbortController,
          AP = () => {
            GP.downloaded = !1, null !== KP && RP.abort()
          },
          GP = {
            compiled: (0, sP.c)((() => eP(PP, (0, SP.e)(PP.name, "ahead"), {
              priority: JP,
              NR: RP.signal,
              onDownloaded: () => {
                GP.downloaded = !0
              },
              onRefetch: AP,
              retries: {
                onRetry: AP
              }
            }))),
            cancel: RP,
            downloaded: !1,
            state: "compiling"
          };
        return QP.set(PP.name, GP), (0, fP.f)((JP => {
          (0, fP.t)(GP.compiled, (() => {
            GP.downloaded = !0, GP.state = "compiled", JP()
          }), (AP => {
            GP.state = "failed", RP.signal.aborted || console.warn(`Bloxd wasm: ${PP.name}'s compile ahead of the load failed: the load compiles it afresh`, AP), JP()
          }))
        }))
      }));
      return (0, fP.e)(RP)
    }

    function uP(PP, JP, RP) {
      MP ??= UP(JP.name === PP.name ? [PP.name] : [PP.name, JP.name]);
      const sP = (0, AP.I)((async () => {
        (0, GP.F)(), CP.clear();
        const RP = JJ(PP),
          AP = JP.name === PP.name ? RP : JJ(JP);
        for (const {
            cancel: PP
          }
          of QP.values()) PP.abort();
        QP.clear(), await (0, fP.e)([RP, AP]);
        const sP = await RP,
          SP = await AP;
        return (0, GP.F)(), {
          module: sP,
          workerModule: SP
        }
      }), PP, RP);
      return {
        build: PP,
        workers: JP,
        memoryMaximumBytes: RP,
        loaded: sP
      }
    }

    function PJ(PP) {
      return CP.get(PP)
    }

    function JJ(PP) {
      let JP = performance.now();
      const RP = QP.get(PP.name);
      QP.delete(PP.name);
      const AP = !0 === RP?.downloaded ? RP : void 0;
      return void 0 !== RP && void 0 === AP && RP.cancel.abort(), (0, fP.f)(((RP, SP) => {
        const GP = (AP, fP) => {
            CP.set(PP.name, {
              path: fP,
              ms: performance.now() - JP
            }), RP(AP)
          },
          lP = () => {
            (0, fP.t)(AJ(PP, "load", {}, (() => {
              (0, sP.j)() && (JP = performance.now())
            })), (PP => {
              let {
                module: JP,
                path: RP
              } = PP;
              GP(JP, RP)
            }), SP)
          };
        void 0 === AP ? lP() : (0, fP.t)(AP.compiled, (PP => {
          GP(PP, "ahead")
        }), lP)
      }))
    }
    async function RJ(PP, JP) {
      const {
        module: RP
      } = await AJ(PP, "optional", {
        retries: JP
      });
      return RP
    }
    async function AJ(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        AP = arguments.length > 3 ? arguments[3] : void 0;
      const fP = () => (AP?.(), kP(PP, (0, SP.e)(PP.name, JP), RP));
      return await ("optional" === JP ? (0, sP.f)(fP) : (0, sP.c)(fP))
    }
  },
  39427: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP,
      f: () => wP,
      j: () => IP,
      l: () => sP
    });
    var AP = RP(3053);
    let fP = null;

    function sP() {
      if (null === fP) {
        const PP = (0, AP.f)((PP => {
          PP()
        }));
        fP = {
          core: PP,
          optional: PP
        }
      }
    }

    function SP(PP) {
      return (0, AP.f)((JP => {
        const RP = () => {
          JP()
        };
        (0, AP.t)(PP, RP, RP)
      }))
    }

    function GP(PP, JP) {
      return (0, AP.f)(((RP, fP) => {
        const sP = () => {
          let PP;
          try {
            PP = JP()
          } catch (sP) {
            return void fP(sP)
          }(0, AP.t)(PP, RP, fP)
        };
        (0, AP.t)(PP, sP, sP)
      }))
    }

    function lP(PP) {
      if (null === fP) return PP();
      const JP = GP(fP.core, PP);
      return fP.core = SP(JP), JP
    }

    function wP(PP) {
      if (null === fP) return PP();
      const JP = fP.optional,
        RP = GP((0, AP.f)((PP => {
          const RP = () => {
              PP()
            },
            sP = () => {
              (0, AP.t)((0, AP.f)((PP => {
                const JP = () => {
                  const RP = fP?.core;
                  if (void 0 === RP) return void PP();
                  const sP = () => {
                    fP?.core === RP ? PP() : JP()
                  };
                  (0, AP.t)(RP, sP, sP)
                };
                JP()
              })), RP, RP)
            };
          (0, AP.t)(JP, sP, sP)
        })), PP);
      return fP.optional = SP(RP), RP
    }

    function IP() {
      return null !== fP
    }
  },
  8724: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP
    });
    var AP = RP(3042),
      fP = RP(6697),
      sP = RP(6693);

    function SP(PP, JP) {
      const RP = Object.prototype.hasOwnProperty.call(fP.d, PP) ? fP.d[PP]() : void 0;
      if (void 0 !== RP) return {
        sha256: RP,
        onMismatch: () => {
          (0, sP.B)(PP, JP)
        },
        onReloaded: () => {
          (0, sP.B)(PP, "reload")
        }
      };
      throw new AP.h(`${PP} has no release digest, so this build refuses it`)
    }
  },
  39448: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      g: () => gP,
      k: () => wP,
      l: () => lP
    });
    var AP = RP(3049),
      fP = RP(3042),
      sP = RP(39451);
    const SP = new Map;
    let GP = null;

    function lP(PP) {
      const JP = PP.url();
      SP.set(JP.href, {
        url: JP,
        replace: !0 === SP.get(JP.href)?.replace
      })
    }

    function wP(PP) {
      const JP = PP.url();
      (0, sP.i)(JP), SP.set(JP.href, {
        url: JP,
        replace: !0
      })
    }

    function IP() {
      let PP = 0;
      for (const {
          url: JP,
          replace: RP
        }
        of SP.values())(0, sP.e)(JP, RP) && PP++;
      return {
        due: SP.size - PP,
        filledBefore: PP
      }
    }

    function gP() {
      return GP ??= async function() {
        const PP = {
          downloaded: 0,
          failed: 0
        };
        for (const [RP, {
            url: GP,
            replace: lP
          }] of [...SP])
          if ((0, sP.e)(GP, lP)) SP.delete(RP);
          else {
            try {
              await (0, fP.G)(GP, {
                priority: "low",
                cache: lP ? "reload" : "default",
                keep: !1
              })
            } catch (JP) {
              console.warn(`Bloxd wasm: ${RP} didn't download for the HTTP cache: its next load takes its copy again: ${(0,AP.h)(JP)}`), PP.failed++;
              continue
            }
            SP.delete(RP), (0, sP.o)(GP, lP), PP.downloaded++
          } return PP
      }().finally((() => {
        GP = null
      })), GP
    }
  },
  39451: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => gP,
      e: () => zP,
      i: () => vP,
      l: () => jP,
      o: () => pP
    });
    const AP = "bloxd-wasmDownloaded",
      fP = "bloxd-wasmFilled",
      sP = 12;

    function SP(PP) {
      return PP.pathname.slice(PP.pathname.lastIndexOf("/") + 1)
    }

    function GP(PP) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const JP = JSON.parse(localStorage.getItem(PP) ?? "[]");
        return Array.isArray(JP) ? JP.filter((PP => "string" === typeof PP)) : []
      } catch (JP) {
        return console.warn(`Bloxd wasm: the record ${PP} could not be read: taking it as empty`, JP), null
      }
    }

    function lP(PP, JP, RP) {
      try {
        localStorage.setItem(PP, JSON.stringify(JP.slice(-sP)))
      } catch (AP) {
        console.warn(`Bloxd wasm: ${RP}`, AP)
      }
    }

    function wP(PP, JP) {
      return PP.filter((PP => PP !== JP))
    }

    function IP(PP, JP, RP) {
      const AP = GP(PP);
      null !== AP && lP(PP, [...wP(AP, JP), JP], RP)
    }

    function gP(PP) {
      return function(PP, JP) {
        return GP(PP)?.includes(SP(JP)) ?? !1
      }(AP, PP)
    }

    function jP(PP) {
      IP(AP, SP(PP), `${SP(PP)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function vP(PP) {
      const JP = GP(AP),
        RP = SP(PP);
      !0 === JP?.includes(RP) && lP(AP, wP(JP, RP), `${RP} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function yP(PP, JP) {
      return JP ? `${SP(PP)}#replace` : SP(PP)
    }

    function zP(PP, JP) {
      return GP(fP)?.includes(yP(PP, JP)) ?? !1
    }

    function pP(PP, JP) {
      IP(fP, yP(PP, JP), `${SP(PP)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), jP(PP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);