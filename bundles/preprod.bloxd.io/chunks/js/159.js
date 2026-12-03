export const id = 159;
export const ids = [159];
export const modules = {
  38924: (II, RI, sI) => {
    sI.d(RI, {
      d: () => PI,
      f: () => RR,
      i: () => NI,
      l: () => hI,
      o: () => aI,
      q: () => oI
    });
    var WI = sI(2868),
      QI = sI(2882),
      TI = sI(8390),
      eI = sI(6280),
      gI = sI(2879),
      MI = sI(2872),
      OI = sI(38927),
      lI = sI(38935);
    const AI = Reflect.apply,
      cI = "undefined" === typeof Worker ? void 0 : Worker,
      zI = cI?.prototype.postMessage,
      JI = cI?.prototype.terminate,
      qI = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      XI = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      wI = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      EI = function() {
        try {
          return (0, eI.l)(cI, "Worker", !0) && (0, eI.l)(zI, "postMessage") && (0, eI.l)(JI, "terminate") && (0, eI.l)(wI, "buffer") && void 0 !== qI && void 0 !== XI
        } catch {
          return !1
        }
      }();
    let kI = !1;

    function bI() {
      return EI && !kI
    }
    class xI {
      worker = null;
      failed = !1;
      constructor() {
        if (bI()) try {
          this.worker = HI(), AI(qI, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const II = this.worker;
        if (this.worker = null, null !== II && this.failed) throw AI(JI, II, []), new Error("it did not run");
        return II
      }
      stop() {
        const II = this.worker;
        this.worker = null, null !== II && AI(JI, II, [])
      }
    }
    class SI {
      decoded;
      worker;
      reject;
      constructor(II, RI, sI, WI, TI) {
        try {
          this.worker = TI?.take() ?? HI()
        } catch (OI) {
          throw kI = !0, new Error(`The zstd decoder's worker did not start: ${(0,gI.f)(OI)}`)
        }
        const eI = this.worker;
        this.decoded = (0, QI.l)(((RI, QI) => {
          this.reject = QI;
          const TI = (II, RI) => {
            AI(qI, eI, [II, RI])
          };
          TI("message", (II => {
            WI();
            try {
              const WI = AI(XI, II, []);
              if (!0 === WI) RI();
              else {
                if ("string" === typeof WI) throw WI.startsWith(gI.e) && (kI = !0), new Error(WI);
                sI(WI, AI(MI.C, WI, []))
              }
            } catch (OI) {
              QI(OI)
            }
          })), TI("error", (() => {
            kI = !0, QI(new Error("The zstd decoder's worker did not run"))
          })), TI("messageerror", (() => {
            QI(new Error(`${II}'s decoder sent a piece that could not be read`))
          }))
        })), (0, MI.Y)(this.decoded), AI(zI, eI, [
          [II, RI]
        ])
      }
      push(II) {
        AI(zI, this.worker, [II, [AI(wI, II, [])]])
      }
      end() {
        AI(zI, this.worker, [null])
      }
      markWorkerFailed() {
        kI = !0
      }
      fail(II) {
        this.reject(II), this.terminate()
      }
      terminate() {
        AI(JI, this.worker, [])
      }
    }

    function HI() {
      if (globalThis.Worker !== cI) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(sI.p + sI.u(87), sI.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const pI = Reflect.apply,
      vI = ArrayBuffer,
      KI = "undefined" === typeof Response ? void 0 : Response,
      rI = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      dI = function() {
        let II;
        void 0 !== rI && new rI({
          __proto__: null,
          start(RI) {
            const {
              enqueue: sI,
              close: WI,
              error: QI
            } = Object.getPrototypeOf(RI);
            II = {
              enqueue: sI,
              close: WI,
              error: QI
            }
          }
        }, {
          __proto__: null
        });
        return II
      }(),
      jI = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== dI && (0, eI.l)(KI, "Response", !0) && (0, eI.l)(rI, "ReadableStream", !0) && (0, eI.l)(dI.enqueue, "enqueue") && (0, eI.l)(dI.close, "close") && (0, eI.l)(dI.error, "error") && (0, eI.l)(MI.ab, "body") && (0, eI.l)(MI.S, "getReader") && (0, eI.l)(MI._, "read")
        } catch {
          return !1
        }
      }();
    async function nI(II, RI, sI, WI, TI, eI, OI) {
      const lI = new vI(RI),
        {
          controller: AI,
          compiled: cI
        } = function(II) {
          try {
            let II;
            const RI = new rI({
                __proto__: null,
                start(RI) {
                  II = RI
                }
              }, {
                __proto__: null
              }),
              sI = new KI(RI, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: II,
              compiled: (0, MI.Y)((0, MI.H)((0, MI.kb)(sI)))
            }
          } catch (RI) {
            throw new Error(`${II} could not be streamed into a compile: ${(0,gI.f)(RI)}`)
          }
        }(II),
        {
          enqueue: zI,
          close: JI,
          error: qI
        } = dI,
        XI = II => {
          try {
            pI(qI, AI, [II])
          } catch {}
        };
      let wI = 0;
      const EI = (sI, WI) => {
        if (wI + WI > RI) throw new Error(`${II} decoded past its module's ${RI} bytes`);
        pI(MI.eb, new MI.u(lI), [new MI.u(sI), wI]);
        try {
          pI(zI, AI, [new MI.u(lI, wI, WI)])
        } catch {}
        wI += WI
      };
      let kI, bI;
      try {
        kI = new SI(II, RI, EI, WI, OI)
      } catch (nI) {
        throw XI(nI), nI
      }
      const xI = II => {
        kI.fail(II), void 0 !== bI && ZI(bI)
      };
      let HI = !1;
      sI.addEventListener("abort", (() => {
        HI && kI.markWorkerFailed(), xI(new Error(`${II} stalled`))
      }), {
        once: !0
      }), (0, QI.v)(cI, (() => {}), xI);
      try {
        let eI;
        try {
          eI = await fetch(II, {
            signal: sI
          })
        } catch (nI) {
          throw new Error(`Fetching ${II} failed: ${(0,gI.f)(nI)}`)
        }
        const {
          ok: OI,
          status: lI,
          body: AI
        } = function(II, RI) {
          try {
            const {
              ok: II,
              status: sI
            } = RI;
            return {
              ok: II,
              status: sI,
              body: pI(MI.ab, RI, [])
            }
          } catch {
            throw new Error(`${II} came in a response a page script made`)
          }
        }(II, eI);
        if (!OI) throw new Error(`Fetching ${II} failed: HTTP ${lI}`);
        WI();
        const cI = pI(MI.S, AI, []);
        bI = cI;
        const zI = () => {
          ZI(cI)
        };
        for ((0, QI.v)(kI.decoded, zI, zI);;) {
          let RI;
          try {
            RI = await pI(MI._, cI, [])
          } catch (nI) {
            throw new Error(`Downloading ${II} failed: ${(0,gI.f)(nI)}`)
          }
          if (RI.done) break;
          WI(), kI.push(RI.value)
        }
        if (HI = !0, kI.end(), await kI.decoded, TI(), wI !== RI) throw new Error(`${II} ended before its module did`)
      } catch (nI) {
        throw XI(nI), xI(nI), nI
      }
      kI.terminate();
      try {
        pI(JI, AI, [])
      } catch {}
      const jI = await cI;
      return void 0 !== eI && await (0, MI.D)(II, new MI.u(lI), {
        sha256: eI.sha256,
        onMismatch: () => {}
      }), jI
    }

    function ZI(II) {
      try {
        (0, MI.Y)(II.cancel())
      } catch {}
    }
    const LI = ".zst.bin",
      CI = 1e3;
    let FI = null;

    function iI(II) {
      return FI ??= function() {
        const II = new Map,
          RI = "bloxd_wasm_webgpu:5613722,bloxd_wasm_webgl:5853866,bloxd_wasm_webgl1:5073756,bloxd_wasm_workers:218803,bloxd_wasm_models:479338,bloxd_wasm_client:3805620";
        for (const sI of RI?.split(",") ?? []) {
          const [RI = "", WI] = sI.split(":"), QI = Number(WI);
          Number.isInteger(QI) && QI > 0 && II.set(RI, QI)
        }
        return II
      }(), FI.get(II)
    }
    async function mI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const WI = iI(II.name);
      if (void 0 === WI) return VI(await DI(II, RI, sI), "cold-wasm");
      const TI = jI ? new xI : null;
      let eI;
      try {
        if ((0, lI.c)(II.url()) && await async function(II) {
            const RI = new AbortController;
            let sI;
            const WI = (0, QI.l)((II => {
              sI = setTimeout((() => {
                RI.abort(), II(null)
              }), CI)
            }));
            try {
              const sI = fetch(II.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: RI.signal
                }),
                TI = await (0, QI.t)([sI, WI]);
              return !!TI?.ok && ((0, MI.Y)(TI.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(sI)
            }
          }(II.url())) return TI?.stop(), await async function(II, RI, sI, WI) {
          let QI = !1;
          const TI = sI && {
            sha256: sI.sha256,
            onMismatch: () => {
              QI = !0
            }
          };
          try {
            return VI(await DI(II, TI, WI), "warm")
          } catch (eI) {
            const WI = await BI(II, RI, sI, null);
            if (null === WI) throw QI && sI.onMismatch(), eI;
            return console.warn(`${II.url().href} from the HTTP cache failed: ${(0,gI.f)(eI)}: loaded its copy instead`), (0, OI.g)(II), VI(WI, QI ? "warm-refused" : "warm-broken")
          }
        }(II, WI, RI, sI);
        eI = await BI(II, WI, RI, TI)
      } finally {
        TI?.stop()
      }
      return null !== eI ? ((0, OI.i)(II), VI(eI, "cold-worker")) : VI(await DI(II, RI, sI), "cold-wasm")
    }

    function VI(II, RI) {
      return {
        __proto__: null,
        module: II,
        path: RI
      }
    }

    function DI(II, RI, sI) {
      return void 0 === iI(II.name) ? (0, MI.K)(II.url(), RI, sI) : (0, MI.K)(II.url(), RI, {
        ...sI,
        hideThen: !0,
        onDownloaded: () => {
          (0, lI.k)(II.url()), sI.onDownloaded?.()
        }
      })
    }
    async function BI(II, RI, sI, WI) {
      if (!jI || !bI()) return null;
      const QI = II.url(),
        TI = `${QI.href}${LI}`;
      try {
        return await (0, MI.gb)(TI, ((II, QI, eI) => nI(TI, RI, II, QI, eI, sI, WI)))
      } catch (eI) {
        return console.warn(`${(0,gI.f)(eI)}: loading ${QI.href} instead`), null
      }
    }
    let tI = null,
      fI = !1;
    const YI = new Map,
      UI = new Map;
    let GI = null;

    function uI(II) {
      const RI = RI => II.filter((II => YI.get(II)?.state === RI)).length,
        sI = RI("compiled");
      return sI > 0 && sI === II.length ? "compiled" : sI + RI("compiling") > 0 ? "compiling" : "none"
    }

    function NI() {
      return GI ?? uI([...YI.keys()])
    }

    function aI(II, RI, sI) {
      return null === tI ? tI = yI(II, RI, sI?.memoryMaximumBytes) : II !== tI.build ? console.warn(`Bloxd wasm: ${II.name} was asked for after ${tI.build.name} started loading, which this thread keeps`) : RI.name !== tI.workers.name && console.warn(`Bloxd wasm: ${RI.name} was asked for workers after ${tI.workers.name}, which this thread keeps`), sI?.reloadFailedDownload && !fI && (0, WI.U)() && (fI = !0, tI = yI(tI.build, tI.workers, tI.memoryMaximumBytes)), tI.loaded
    }

    function oI(II) {
      return null === tI ? (0, QI.l)((II => {
        II(!1)
      })) : ((0, WI.S)() && (tI = yI(tI.build, tI.workers, II ?? tI.memoryMaximumBytes)), tI.loaded)
    }

    function PI(II, RI) {
      if (null !== tI) return (0, QI.h)([]);
      const sI = II.filter((II => !YI.has(II.name))).map((II => {
        const sI = new AbortController,
          WI = {
            compiled: DI(II, (0, TI.e)(II.name), {
              priority: RI,
              AI: sI.signal,
              onDownloaded: () => {
                WI.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  WI.downloaded = !1, null !== tI && sI.abort()
                }
              }
            }),
            cancel: sI,
            downloaded: !1,
            state: "compiling"
          };
        return YI.set(II.name, WI), (0, QI.l)((RI => {
          (0, QI.v)(WI.compiled, (() => {
            WI.downloaded = !0, WI.state = "compiled", RI()
          }), (QI => {
            WI.state = "failed", sI.signal.aborted || console.warn(`Bloxd wasm: ${II.name}'s compile ahead of the load failed: the load compiles it afresh`, QI), RI()
          }))
        }))
      }));
      return (0, QI.h)(sI)
    }

    function yI(II, RI, sI) {
      GI ??= uI(RI.name === II.name ? [II.name] : [II.name, RI.name]);
      const TI = (0, WI.y)((async () => {
        (0, eI.E)(), UI.clear();
        const sI = IR(II),
          WI = RI.name === II.name ? sI : IR(RI);
        for (const {
            cancel: II
          }
          of YI.values()) II.abort();
        YI.clear(), await (0, QI.h)([sI, WI]);
        const TI = await sI,
          gI = await WI;
        return (0, eI.E)(), {
          module: TI,
          workerModule: gI
        }
      }), II, sI);
      return {
        build: II,
        workers: RI,
        memoryMaximumBytes: sI,
        loaded: TI
      }
    }

    function hI(II) {
      return UI.get(II)
    }

    function IR(II) {
      const RI = performance.now(),
        sI = YI.get(II.name);
      YI.delete(II.name);
      const WI = !0 === sI?.downloaded ? sI : void 0;
      return void 0 !== sI && void 0 === WI && sI.cancel.abort(), (0, QI.l)(((sI, TI) => {
        const eI = (WI, QI) => {
            UI.set(II.name, {
              path: QI,
              ms: performance.now() - RI
            }), sI(WI)
          },
          gI = () => {
            (0, QI.v)(sR(II), (II => {
              let {
                module: RI,
                path: sI
              } = II;
              eI(RI, sI)
            }), TI)
          };
        void 0 === WI ? gI() : (0, QI.v)(WI.compiled, (II => {
          eI(II, "ahead")
        }), gI)
      }))
    }
    async function RR(II, RI) {
      const {
        module: sI
      } = await sR(II, {
        retries: RI
      });
      return sI
    }
    async function sR(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await mI(II, (0, TI.e)(II.name), RI)
    }
  },
  8390: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(2872);
    const QI = {
      bloxd_wasm: () => "53ff6ddf8d4f1fd885ed231809c65d5162c5e65baef43db083ddd73b4cb1e6c7",
      bloxd_wasm_client: () => "3a30e1a8a74f02add670c17b2225d30218b8e0eb07d63186a8cdc51366f709f0",
      bloxd_wasm_workers: () => "deb9dbbec0647ff45ff5d681a5cecd498943090159658c45b066b9a859b48b26",
      bloxd_wasm_models: () => "e4f9b24e702d7c2c34730afc0deb051b8fe99d83a66e686ef3b0c898c490c3b7",
      bloxd_wasm_webgpu: () => "4c291dfcf5eee5cbcd24ea5132c8387fc45d7154bda1cd84ba129f19a98c600f",
      bloxd_wasm_webgl: () => "8984e01d8a3fa8f845f3dc484e4c7d0a1f77a590970c2ffeb424e28421936b67",
      bloxd_wasm_webgl1: () => "cf751e7df0afb454dd452af5cf357b40ea0319d24e8d4706ecc1b70a02a610d2",
      bloxd_wasm_replay: () => "11795ecc0d397ca689d1854e3c42fb84a78099507d61ae976c69479701f2926c",
      bloxd_wasm_recorder: () => "40275a59022d91c83122c1f33d89090bd4da857f9b1153b27c90386efdf8ff4b",
      bloxd_wasm_anim: () => "363ceafa7edcd2bfdc750699ff9611fcf707369f84f4b44418e29168ce2b668f",
      bloxd_wasm_textures: () => "d9f68c0b2cb74b80e7cdbb522aaf8d6da7866c003666476585d3aa12edbcfe3a",
      bloxd_wasm_shader_pack: () => "9218cc971f7f3d3bce761bdd01ddf825dbf87c1e7ebe383b6d9ceaa99c40d668"
    };
    var TI = sI(6280);

    function eI(II) {
      const RI = Object.prototype.hasOwnProperty.call(QI, II) ? QI[II]() : void 0;
      if (void 0 !== RI) return {
        sha256: RI,
        onMismatch: TI.B
      };
      throw new WI.m(`${II} has no release digest, so this build refuses it`)
    }
  },
  38927: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      g: () => OI,
      i: () => MI
    });
    var WI = sI(2879),
      QI = sI(2872),
      TI = sI(38935);
    const eI = new Map;
    let gI = null;

    function MI(II) {
      const RI = II.url().href;
      eI.set(RI, !0 === eI.get(RI))
    }

    function OI(II) {
      (0, TI.h)(II.url()), eI.set(II.url().href, !0)
    }

    function lI() {
      return gI ??= async function() {
        for (const [RI, sI] of [...eI]) {
          const gI = new URL(RI);
          if ((0, TI.f)(gI, sI)) eI.delete(RI);
          else {
            try {
              await (0, QI.O)(gI, {
                priority: "low",
                cache: sI ? "reload" : "default",
                keep: !1
              })
            } catch (II) {
              console.warn(`Bloxd wasm: ${RI} didn't download for the HTTP cache: its next load takes its copy again: ${(0,WI.f)(II)}`);
              continue
            }
            eI.delete(RI), (0, TI.n)(gI, sI)
          }
        }
      }().finally((() => {
        gI = null
      })), gI
    }
  },
  38935: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI,
      f: () => qI,
      h: () => zI,
      k: () => cI,
      n: () => XI
    });
    const WI = "bloxd-wasmDownloaded",
      QI = "bloxd-wasmFilled",
      TI = 12;

    function eI(II) {
      return II.pathname.slice(II.pathname.lastIndexOf("/") + 1)
    }

    function gI(II) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const RI = JSON.parse(localStorage.getItem(II) ?? "[]");
        return Array.isArray(RI) ? RI.filter((II => "string" === typeof II)) : []
      } catch (RI) {
        return console.warn(`Bloxd wasm: the record ${II} could not be read: taking it as empty`, RI), null
      }
    }

    function MI(II, RI, sI) {
      try {
        localStorage.setItem(II, JSON.stringify(RI.slice(-TI)))
      } catch (WI) {
        console.warn(`Bloxd wasm: ${sI}`, WI)
      }
    }

    function OI(II, RI) {
      return II.filter((II => II !== RI))
    }

    function lI(II, RI, sI) {
      const WI = gI(II);
      null !== WI && MI(II, [...OI(WI, RI), RI], sI)
    }

    function AI(II) {
      return function(II, RI) {
        return gI(II)?.includes(eI(RI)) ?? !1
      }(WI, II)
    }

    function cI(II) {
      lI(WI, eI(II), `${eI(II)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function zI(II) {
      const RI = gI(WI),
        sI = eI(II);
      !0 === RI?.includes(sI) && MI(WI, OI(RI, sI), `${sI} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function JI(II, RI) {
      return RI ? `${eI(II)}#replace` : eI(II)
    }

    function qI(II, RI) {
      return gI(QI)?.includes(JI(II, RI)) ?? !1
    }

    function XI(II, RI) {
      lI(QI, JI(II, RI), `${eI(II)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), cI(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);