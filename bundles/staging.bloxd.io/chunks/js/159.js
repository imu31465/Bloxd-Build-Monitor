export const id = 159;
export const ids = [159];
export const modules = {
  39061: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => YU,
      g: () => uu,
      j: () => HU,
      l: () => DU,
      n: () => mU,
      r: () => wU
    });
    var tU = FU(2863),
      aU = FU(2873),
      gU = FU(8294),
      pU = FU(6279),
      nU = FU(2871),
      NU = FU(2869),
      dU = FU(39068),
      AU = FU(39077);
    const oU = Reflect.apply,
      WU = "undefined" === typeof Worker ? void 0 : Worker,
      KU = WU?.prototype.postMessage,
      xU = WU?.prototype.terminate,
      LU = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      eU = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      bU = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      qU = function() {
        try {
          return (0, pU.k)(WU, "Worker", !0) && (0, pU.k)(KU, "postMessage") && (0, pU.k)(xU, "terminate") && (0, pU.k)(bU, "buffer") && void 0 !== LU && void 0 !== eU
        } catch {
          return !1
        }
      }();
    let CU = !1;

    function vU() {
      return qU && !CU
    }
    class iU {
      worker = null;
      failed = !1;
      constructor() {
        if (vU()) try {
          this.worker = GU(), oU(LU, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const UU = this.worker;
        if (this.worker = null, null !== UU && this.failed) throw oU(xU, UU, []), new Error("it did not run");
        return UU
      }
      stop() {
        const UU = this.worker;
        this.worker = null, null !== UU && oU(xU, UU, [])
      }
    }
    class sU {
      decoded;
      worker;
      reject;
      constructor(UU, uU, FU, tU, gU) {
        try {
          this.worker = gU?.take() ?? GU()
        } catch (dU) {
          throw CU = !0, new Error(`The zstd decoder's worker did not start: ${(0,nU.h)(dU)}`)
        }
        const pU = this.worker;
        this.decoded = (0, aU.h)(((uU, aU) => {
          this.reject = aU;
          const gU = (UU, uU) => {
            oU(LU, pU, [UU, uU])
          };
          gU("message", (UU => {
            tU();
            try {
              const tU = oU(eU, UU, []);
              if (!0 === tU) uU();
              else {
                if ("string" === typeof tU) throw tU.startsWith(nU.e) && (CU = !0), new Error(tU);
                FU(tU, oU(NU.x, tU, []))
              }
            } catch (dU) {
              aU(dU)
            }
          })), gU("error", (() => {
            CU = !0, aU(new Error("The zstd decoder's worker did not run"))
          })), gU("messageerror", (() => {
            aU(new Error(`${UU}'s decoder sent a piece that could not be read`))
          }))
        })), (0, NU.V)(this.decoded), oU(KU, pU, [
          [UU, uU]
        ])
      }
      push(UU) {
        oU(KU, this.worker, [UU, [oU(bU, UU, [])]])
      }
      end() {
        oU(KU, this.worker, [null])
      }
      markWorkerFailed() {
        CU = !0
      }
      fail(UU) {
        this.reject(UU), this.terminate()
      }
      terminate() {
        oU(xU, this.worker, [])
      }
    }

    function GU() {
      if (globalThis.Worker !== WU) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(FU.p + FU.u(87), FU.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const PU = Reflect.apply,
      hU = ArrayBuffer,
      EU = "undefined" === typeof Response ? void 0 : Response,
      yU = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      cU = function() {
        let UU;
        void 0 !== yU && new yU({
          __proto__: null,
          start(uU) {
            const {
              enqueue: FU,
              close: tU,
              error: aU
            } = Object.getPrototypeOf(uU);
            UU = {
              enqueue: FU,
              close: tU,
              error: aU
            }
          }
        }, {
          __proto__: null
        });
        return UU
      }(),
      zU = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== cU && (0, pU.k)(EU, "Response", !0) && (0, pU.k)(yU, "ReadableStream", !0) && (0, pU.k)(cU.enqueue, "enqueue") && (0, pU.k)(cU.close, "close") && (0, pU.k)(cU.error, "error") && (0, pU.k)(NU._, "body") && (0, pU.k)(NU.P, "getReader") && (0, pU.k)(NU.W, "read")
        } catch {
          return !1
        }
      }();
    async function JU(UU, uU, FU, tU, gU, pU, dU) {
      const AU = new hU(uU),
        {
          controller: oU,
          compiled: WU
        } = function(UU) {
          try {
            let UU;
            const uU = new yU({
                __proto__: null,
                start(uU) {
                  UU = uU
                }
              }, {
                __proto__: null
              }),
              FU = new EU(uU, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: UU,
              compiled: (0, NU.V)((0, NU.D)((0, NU.kb)(FU)))
            }
          } catch (uU) {
            throw new Error(`${UU} could not be streamed into a compile: ${(0,nU.h)(uU)}`)
          }
        }(UU),
        {
          enqueue: KU,
          close: xU,
          error: LU
        } = cU,
        eU = UU => {
          try {
            PU(LU, oU, [UU])
          } catch {}
        };
      let bU = 0;
      const qU = (FU, tU) => {
        if (bU + tU > uU) throw new Error(`${UU} decoded past its module's ${uU} bytes`);
        PU(NU.cb, new NU.n(AU), [new NU.n(FU), bU]);
        try {
          PU(KU, oU, [new NU.n(AU, bU, tU)])
        } catch {}
        bU += tU
      };
      let CU, vU;
      try {
        CU = new sU(UU, uU, qU, tU, dU)
      } catch (JU) {
        throw eU(JU), JU
      }
      const iU = UU => {
        CU.fail(UU), void 0 !== vU && SU(vU)
      };
      let GU = !1;
      FU.addEventListener("abort", (() => {
        GU && CU.markWorkerFailed(), iU(new Error(`${UU} stalled`))
      }), {
        once: !0
      }), (0, aU.r)(WU, (() => {}), iU);
      try {
        let pU;
        try {
          pU = await fetch(UU, {
            signal: FU
          })
        } catch (JU) {
          throw new Error(`Fetching ${UU} failed: ${(0,nU.h)(JU)}`)
        }
        const {
          ok: dU,
          status: AU,
          body: oU
        } = function(UU, uU) {
          try {
            const {
              ok: UU,
              status: FU
            } = uU;
            return {
              ok: UU,
              status: FU,
              body: PU(NU._, uU, [])
            }
          } catch {
            throw new Error(`${UU} came in a response a page script made`)
          }
        }(UU, pU);
        if (!dU) throw new Error(`Fetching ${UU} failed: HTTP ${AU}`);
        tU();
        const WU = PU(NU.P, oU, []);
        vU = WU;
        const KU = () => {
          SU(WU)
        };
        for ((0, aU.r)(CU.decoded, KU, KU);;) {
          let uU;
          try {
            uU = await PU(NU.W, WU, [])
          } catch (JU) {
            throw new Error(`Downloading ${UU} failed: ${(0,nU.h)(JU)}`)
          }
          if (uU.done) break;
          tU(), CU.push(uU.value)
        }
        if (GU = !0, CU.end(), await CU.decoded, gU(), bU !== uU) throw new Error(`${UU} ended before its module did`)
      } catch (JU) {
        throw eU(JU), iU(JU), JU
      }
      CU.terminate();
      try {
        PU(xU, oU, [])
      } catch {}
      const zU = await WU;
      return void 0 !== pU && await (0, NU.B)(UU, new NU.n(AU), {
        sha256: pU.sha256,
        onMismatch: () => {}
      }), zU
    }

    function SU(UU) {
      try {
        (0, NU.V)(UU.cancel())
      } catch {}
    }
    const ZU = ".zst.bin",
      jU = 1e3;
    let QU = null;

    function rU(UU) {
      return QU ??= function() {
        const UU = new Map,
          uU = "bloxd_wasm_webgpu:5613722,bloxd_wasm_webgl:5853866,bloxd_wasm_webgl1:5073756,bloxd_wasm_workers:218803,bloxd_wasm_models:479338,bloxd_wasm_client:3805620";
        for (const FU of uU?.split(",") ?? []) {
          const [uU = "", tU] = FU.split(":"), aU = Number(tU);
          Number.isInteger(aU) && aU > 0 && UU.set(uU, aU)
        }
        return UU
      }(), QU.get(UU)
    }
    async function IU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tU = rU(UU.name);
      if (void 0 === tU) return kU(await BU(UU, uU, FU), "cold-wasm");
      const gU = zU ? new iU : null;
      let pU;
      try {
        if ((0, AU.b)(UU.url()) && await async function(UU) {
            const uU = new AbortController;
            let FU;
            const tU = (0, aU.h)((UU => {
              FU = setTimeout((() => {
                uU.abort(), UU(null)
              }), jU)
            }));
            try {
              const FU = fetch(UU.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: uU.signal
                }),
                gU = await (0, aU.n)([FU, tU]);
              return !!gU?.ok && ((0, NU.V)(gU.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(FU)
            }
          }(UU.url())) return gU?.stop(), await async function(UU, uU, FU, tU) {
          let aU = !1;
          const gU = FU && {
            sha256: FU.sha256,
            onMismatch: () => {
              aU = !0
            }
          };
          try {
            return kU(await BU(UU, gU, tU), "warm")
          } catch (pU) {
            const tU = await MU(UU, uU, FU, null);
            if (null === tU) throw aU && FU.onMismatch(), pU;
            return console.warn(`${UU.url().href} from the HTTP cache failed: ${(0,nU.h)(pU)}: loaded its copy instead`), (0, dU.g)(UU), kU(tU, aU ? "warm-refused" : "warm-broken")
          }
        }(UU, tU, uU, FU);
        pU = await MU(UU, tU, uU, gU)
      } finally {
        gU?.stop()
      }
      return null !== pU ? ((0, dU.h)(UU), kU(pU, "cold-worker")) : kU(await BU(UU, uU, FU), "cold-wasm")
    }

    function kU(UU, uU) {
      return {
        __proto__: null,
        module: UU,
        path: uU
      }
    }

    function BU(UU, uU, FU) {
      return void 0 === rU(UU.name) ? (0, NU.H)(UU.url(), uU, FU) : (0, NU.H)(UU.url(), uU, {
        ...FU,
        hideThen: !0,
        onDownloaded: () => {
          (0, AU.j)(UU.url()), FU.onDownloaded?.()
        }
      })
    }
    async function MU(UU, uU, FU, tU) {
      if (!zU || !vU()) return null;
      const aU = UU.url(),
        gU = `${aU.href}${ZU}`;
      try {
        return await (0, NU.gb)(gU, ((UU, aU, pU) => JU(gU, uU, UU, aU, pU, FU, tU)))
      } catch (pU) {
        return console.warn(`${(0,nU.h)(pU)}: loading ${aU.href} instead`), null
      }
    }
    let XU = null,
      RU = !1;
    const fU = new Map,
      lU = new Map;
    let OU = null;

    function TU(UU) {
      const uU = uU => UU.filter((UU => fU.get(UU)?.state === uU)).length,
        FU = uU("compiled");
      return FU > 0 && FU === UU.length ? "compiled" : FU + uU("compiling") > 0 ? "compiling" : "none"
    }

    function HU() {
      return OU ?? TU([...fU.keys()])
    }

    function mU(UU, uU, FU) {
      return null === XU ? XU = VU(UU, uU, FU?.memoryMaximumBytes) : UU !== XU.build ? console.warn(`Bloxd wasm: ${UU.name} was asked for after ${XU.build.name} started loading, which this thread keeps`) : uU.name !== XU.workers.name && console.warn(`Bloxd wasm: ${uU.name} was asked for workers after ${XU.workers.name}, which this thread keeps`), FU?.reloadFailedDownload && !RU && (0, tU.db)() && (RU = !0, XU = VU(XU.build, XU.workers, XU.memoryMaximumBytes)), XU.loaded
    }

    function wU(UU) {
      return null === XU ? (0, aU.h)((UU => {
        UU(!1)
      })) : ((0, tU.ab)() && (XU = VU(XU.build, XU.workers, UU ?? XU.memoryMaximumBytes)), XU.loaded)
    }

    function YU(UU, uU) {
      if (null !== XU) return (0, aU.f)([]);
      const FU = UU.filter((UU => !fU.has(UU.name))).map((UU => {
        const FU = new AbortController,
          tU = {
            compiled: BU(UU, (0, gU.d)(UU.name), {
              priority: uU,
              oU: FU.signal,
              onDownloaded: () => {
                tU.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  tU.downloaded = !1, null !== XU && FU.abort()
                }
              }
            }),
            cancel: FU,
            downloaded: !1,
            state: "compiling"
          };
        return fU.set(UU.name, tU), (0, aU.h)((uU => {
          (0, aU.r)(tU.compiled, (() => {
            tU.downloaded = !0, tU.state = "compiled", uU()
          }), (aU => {
            tU.state = "failed", FU.signal.aborted || console.warn(`Bloxd wasm: ${UU.name}'s compile ahead of the load failed: the load compiles it afresh`, aU), uU()
          }))
        }))
      }));
      return (0, aU.f)(FU)
    }

    function VU(UU, uU, FU) {
      OU ??= TU(uU.name === UU.name ? [UU.name] : [UU.name, uU.name]);
      const gU = (0, tU.G)((async () => {
        (0, pU.A)(), lU.clear();
        const FU = Uu(UU),
          tU = uU.name === UU.name ? FU : Uu(uU);
        for (const {
            cancel: UU
          }
          of fU.values()) UU.abort();
        fU.clear(), await (0, aU.f)([FU, tU]);
        const gU = await FU,
          nU = await tU;
        return (0, pU.A)(), {
          module: gU,
          workerModule: nU
        }
      }), UU, FU);
      return {
        build: UU,
        workers: uU,
        memoryMaximumBytes: FU,
        loaded: gU
      }
    }

    function DU(UU) {
      return lU.get(UU)
    }

    function Uu(UU) {
      const uU = performance.now(),
        FU = fU.get(UU.name);
      fU.delete(UU.name);
      const tU = !0 === FU?.downloaded ? FU : void 0;
      return void 0 !== FU && void 0 === tU && FU.cancel.abort(), (0, aU.h)(((FU, gU) => {
        const pU = (tU, aU) => {
            lU.set(UU.name, {
              path: aU,
              ms: performance.now() - uU
            }), FU(tU)
          },
          nU = () => {
            (0, aU.r)(Fu(UU), (UU => {
              let {
                module: uU,
                path: FU
              } = UU;
              pU(uU, FU)
            }), gU)
          };
        void 0 === tU ? nU() : (0, aU.r)(tU.compiled, (UU => {
          pU(UU, "ahead")
        }), nU)
      }))
    }
    async function uu(UU, uU) {
      const {
        module: FU
      } = await Fu(UU, {
        retries: uU
      });
      return FU
    }
    async function Fu(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await IU(UU, (0, gU.d)(UU.name), uU)
    }
  },
  8294: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    var tU = FU(2869);
    const aU = {
      bloxd_wasm: () => "9fecae377af2c2b8633e8da43c7cf23864faf9144a29442a83a71435f38b5ec7",
      bloxd_wasm_client: () => "d499112d90ed84fe9ca31558fd368ab0c7a6db0a50b2ec8c42ebc0b47fc2b512",
      bloxd_wasm_workers: () => "72570fd2798d13a91095acfb4709f2f2c6f799d9022c03bed64568f6b3fc790e",
      bloxd_wasm_models: () => "c2f082b9c25f05b4eba8e92cb8f88b6c859167c98417fc24f960af4e259ed462",
      bloxd_wasm_webgpu: () => "874e60c70299c4fd0f19ab3440b75ef1e80fd97bbaa15c05d17051c6bde8a31e",
      bloxd_wasm_webgl: () => "d59b89598f16915d694e78b995bb039434eefaa93893a69e363370bd33d30209",
      bloxd_wasm_webgl1: () => "1cc4d61233b0407afbaaba33b754233f1f62aaaac3e6731798585c8b0f79e5e8",
      bloxd_wasm_replay: () => "9e780261a5bfd1cf5128ba1bcb96a72ba0b49dc0b5baaa0a54a67a79ac12a3a0",
      bloxd_wasm_recorder: () => "03517a2cad7d090f8fa8a968f9d5a3bce84d4d6496c0f3dc2eee842a06edb6f2",
      bloxd_wasm_anim: () => "741ebf25a7744fc5790c868eb1d1dca22619b6e52457524b5a4c91f02ed8d5e2",
      bloxd_wasm_textures: () => "cf48663e5ea58ccd58550c5e0c7264358b59c2a1c7adfdde29a871a1d902b12b",
      bloxd_wasm_shader_pack: () => "f80dfa56e18e6ed99dc2f27c8718ca4ad66cae91745b97f195c20311b5df41f9"
    };
    var gU = FU(6279);

    function pU(UU) {
      const uU = Object.prototype.hasOwnProperty.call(aU, UU) ? aU[UU]() : void 0;
      if (void 0 !== uU) return {
        sha256: uU,
        onMismatch: gU.x
      };
      throw new tU.i(`${UU} has no release digest, so this build refuses it`)
    }
  },
  39068: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU,
      g: () => dU,
      h: () => NU
    });
    var tU = FU(2871),
      aU = FU(2869),
      gU = FU(39077);
    const pU = new Map;
    let nU = null;

    function NU(UU) {
      const uU = UU.url().href;
      pU.set(uU, !0 === pU.get(uU))
    }

    function dU(UU) {
      (0, gU.i)(UU.url()), pU.set(UU.url().href, !0)
    }

    function AU() {
      return nU ??= async function() {
        for (const [uU, FU] of [...pU]) {
          const nU = new URL(uU);
          if ((0, gU.f)(nU, FU)) pU.delete(uU);
          else {
            try {
              await (0, aU.K)(nU, {
                priority: "low",
                cache: FU ? "reload" : "default",
                keep: !1
              })
            } catch (UU) {
              console.warn(`Bloxd wasm: ${uU} didn't download for the HTTP cache: its next load takes its copy again: ${(0,tU.h)(UU)}`);
              continue
            }
            pU.delete(uU), (0, gU.m)(nU, FU)
          }
        }
      }().finally((() => {
        nU = null
      })), nU
    }
  },
  39077: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => oU,
      f: () => LU,
      i: () => KU,
      j: () => WU,
      m: () => eU
    });
    const tU = "bloxd-wasmDownloaded",
      aU = "bloxd-wasmFilled",
      gU = 12;

    function pU(UU) {
      return UU.pathname.slice(UU.pathname.lastIndexOf("/") + 1)
    }

    function nU(UU) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const uU = JSON.parse(localStorage.getItem(UU) ?? "[]");
        return Array.isArray(uU) ? uU.filter((UU => "string" === typeof UU)) : []
      } catch (uU) {
        return console.warn(`Bloxd wasm: the record ${UU} could not be read: taking it as empty`, uU), null
      }
    }

    function NU(UU, uU, FU) {
      try {
        localStorage.setItem(UU, JSON.stringify(uU.slice(-gU)))
      } catch (tU) {
        console.warn(`Bloxd wasm: ${FU}`, tU)
      }
    }

    function dU(UU, uU) {
      return UU.filter((UU => UU !== uU))
    }

    function AU(UU, uU, FU) {
      const tU = nU(UU);
      null !== tU && NU(UU, [...dU(tU, uU), uU], FU)
    }

    function oU(UU) {
      return function(UU, uU) {
        return nU(UU)?.includes(pU(uU)) ?? !1
      }(tU, UU)
    }

    function WU(UU) {
      AU(tU, pU(UU), `${pU(UU)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function KU(UU) {
      const uU = nU(tU),
        FU = pU(UU);
      !0 === uU?.includes(FU) && NU(tU, dU(uU, FU), `${FU} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function xU(UU, uU) {
      return uU ? `${pU(UU)}#replace` : pU(UU)
    }

    function LU(UU, uU) {
      return nU(aU)?.includes(xU(UU, uU)) ?? !1
    }

    function eU(UU, uU) {
      AU(aU, xU(UU, uU), `${pU(UU)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), WU(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);