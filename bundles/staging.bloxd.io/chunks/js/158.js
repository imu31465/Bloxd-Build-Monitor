export const id = 158;
export const ids = [158];
export const modules = {
  37587: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ,
      f: () => FJ,
      j: () => WJ,
      k: () => hJ
    });
    var eJ = cJ(37577),
      sJ = cJ(7);
    const nJ = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function WJ(JJ) {
      if (JJ instanceof WebAssembly.RuntimeError) return !0;
      const ZJ = JJ instanceof Error ? JJ.stack : void 0;
      return "string" === typeof ZJ && nJ.test(ZJ)
    }

    function PJ(JJ, ZJ, cJ) {
      var sJ;
      const WJ = JJ instanceof Error ? JJ.name : "thrown",
        PJ = (JJ instanceof Error && null !== (sJ = JJ.stack) && void 0 !== sJ ? sJ : "").split("\n").filter((JJ => nJ.test(JJ))).slice(0, 8).map((JJ => JJ.trim())),
        xJ = null === ZJ ? "wasm memory unknown" : `wasm memory ${Math.round(ZJ/2**20)} MB`,
        FJ = null === cJ.panic ? "" : `, panic: ${(0,eJ.k)(cJ.panic)}`,
        iJ = `${WJ}: ${JJ instanceof Error?JJ.message:String(JJ)}`;
      return `${(0,eJ.p)(cJ.kind,cJ.refusedBytes)} ${iJ} (${xJ})${FJ}${PJ.length>0?` | ${PJ.join(" < ")}`:""}`
    }
    const xJ = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function FJ(JJ) {
      var ZJ;
      let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(JJ instanceof Error) || !xJ.test(JJ.message)) return {};
      if (!("detached" in cJ)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, sJ.$)(null === (ZJ = (0, sJ.T)(cJ, "detached")) || void 0 === ZJ ? void 0 : ZJ.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const iJ = 500;

    function hJ(JJ) {
      let ZJ = "[object Object]";
      try {
        ZJ = String(JJ)
      } catch {}
      if ("[object Object]" !== ZJ) return ZJ;
      try {
        var cJ, eJ;
        return null !== (cJ = null === (eJ = JSON.stringify(JJ)) || void 0 === eJ ? void 0 : eJ.slice(0, iJ)) && void 0 !== cJ ? cJ : ZJ
      } catch {
        return ZJ
      }
    }
  },
  37619: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => oJ,
      d: () => eZ,
      g: () => XJ,
      h: () => ZZ,
      l: () => UJ,
      m: () => TJ
    });
    var eJ = cJ(2407),
      sJ = cJ(2426),
      nJ = cJ(7686),
      WJ = cJ(5560),
      PJ = cJ(2418),
      xJ = cJ(2414);
    const FJ = "bloxd-wasmDownloaded",
      iJ = 12;

    function hJ(JJ) {
      return JJ.pathname.slice(JJ.pathname.lastIndexOf("/") + 1)
    }

    function SJ() {
      try {
        if ("undefined" === typeof localStorage) return null;
        const JJ = JSON.parse(localStorage.getItem(FJ) ?? "[]");
        return Array.isArray(JJ) ? JJ.filter((JJ => "string" === typeof JJ)) : []
      } catch (JJ) {
        return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", JJ), null
      }
    }
    const RJ = Reflect.apply,
      CJ = "undefined" === typeof Worker ? void 0 : Worker,
      tJ = CJ?.prototype.postMessage,
      gJ = CJ?.prototype.terminate,
      pJ = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      qJ = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      jJ = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      IJ = function() {
        try {
          return (0, WJ.h)(CJ, "Worker", !0) && (0, WJ.h)(tJ, "postMessage") && (0, WJ.h)(gJ, "terminate") && (0, WJ.h)(jJ, "buffer") && void 0 !== pJ && void 0 !== qJ
        } catch {
          return !1
        }
      }();
    let wJ = !1;

    function LJ() {
      return IJ && !wJ
    }
    class AJ {
      worker = null;
      failed = !1;
      constructor() {
        if (LJ()) try {
          this.worker = EJ(), RJ(pJ, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const JJ = this.worker;
        if (this.worker = null, null !== JJ && this.failed) throw RJ(gJ, JJ, []), new Error("it did not run");
        return JJ
      }
      stop() {
        const JJ = this.worker;
        this.worker = null, null !== JJ && RJ(gJ, JJ, [])
      }
    }
    class bJ {
      decoded;
      worker;
      reject;
      constructor(JJ, ZJ, cJ, eJ, nJ) {
        try {
          this.worker = nJ?.take() ?? EJ()
        } catch (FJ) {
          throw wJ = !0, new Error(`The zstd decoder's worker did not start: ${(0,PJ.c)(FJ)}`)
        }
        const WJ = this.worker;
        this.decoded = (0, sJ.i)(((ZJ, sJ) => {
          this.reject = sJ;
          const nJ = (JJ, ZJ) => {
            RJ(pJ, WJ, [JJ, ZJ])
          };
          nJ("message", (JJ => {
            eJ();
            try {
              const eJ = RJ(qJ, JJ, []);
              if (!0 === eJ) ZJ();
              else {
                if ("string" === typeof eJ) throw eJ.startsWith(PJ.b) && (wJ = !0), new Error(eJ);
                cJ(eJ, RJ(xJ.x, eJ, []))
              }
            } catch (FJ) {
              sJ(FJ)
            }
          })), nJ("error", (() => {
            wJ = !0, sJ(new Error("The zstd decoder's worker did not run"))
          })), nJ("messageerror", (() => {
            sJ(new Error(`${JJ}'s decoder sent a piece that could not be read`))
          }))
        })), (0, xJ.V)(this.decoded), RJ(tJ, WJ, [
          [JJ, ZJ]
        ])
      }
      push(JJ) {
        RJ(tJ, this.worker, [JJ, [RJ(jJ, JJ, [])]])
      }
      end() {
        RJ(tJ, this.worker, [null])
      }
      markWorkerFailed() {
        wJ = !0
      }
      fail(JJ) {
        this.reject(JJ), this.terminate()
      }
      terminate() {
        RJ(gJ, this.worker, [])
      }
    }

    function EJ() {
      if (globalThis.Worker !== CJ) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(cJ.p + cJ.u(80), cJ.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const HJ = Reflect.apply,
      aJ = ArrayBuffer,
      vJ = "undefined" === typeof Response ? void 0 : Response,
      zJ = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      QJ = function() {
        let JJ;
        void 0 !== zJ && new zJ({
          __proto__: null,
          start(ZJ) {
            const {
              enqueue: cJ,
              close: eJ,
              error: sJ
            } = Object.getPrototypeOf(ZJ);
            JJ = {
              enqueue: cJ,
              close: eJ,
              error: sJ
            }
          }
        }, {
          __proto__: null
        });
        return JJ
      }(),
      VJ = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== QJ && (0, WJ.h)(vJ, "Response", !0) && (0, WJ.h)(zJ, "ReadableStream", !0) && (0, WJ.h)(QJ.enqueue, "enqueue") && (0, WJ.h)(QJ.close, "close") && (0, WJ.h)(QJ.error, "error") && (0, WJ.h)(xJ.$, "body") && (0, WJ.h)(xJ.L, "getReader") && (0, WJ.h)(xJ.Y, "read")
        } catch {
          return !1
        }
      }();
    async function GJ(JJ, ZJ, cJ, eJ, nJ, WJ, FJ) {
      const iJ = new aJ(ZJ),
        {
          controller: hJ,
          compiled: SJ
        } = function(JJ) {
          try {
            let JJ;
            const ZJ = new zJ({
                __proto__: null,
                start(ZJ) {
                  JJ = ZJ
                }
              }, {
                __proto__: null
              }),
              cJ = new vJ(ZJ, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: JJ,
              compiled: (0, xJ.V)((0, xJ.A)((0, xJ.ib)(cJ)))
            }
          } catch (ZJ) {
            throw new Error(`${JJ} could not be streamed into a compile: ${(0,PJ.c)(ZJ)}`)
          }
        }(JJ),
        {
          enqueue: RJ,
          close: CJ,
          error: tJ
        } = QJ,
        gJ = JJ => {
          try {
            HJ(tJ, hJ, [JJ])
          } catch {}
        };
      let pJ = 0;
      const qJ = (cJ, eJ) => {
        if (pJ + eJ > ZJ) throw new Error(`${JJ} decoded past its module's ${ZJ} bytes`);
        HJ(xJ.cb, new xJ.l(iJ), [new xJ.l(cJ), pJ]);
        try {
          HJ(RJ, hJ, [new xJ.l(iJ, pJ, eJ)])
        } catch {}
        pJ += eJ
      };
      let jJ, IJ;
      try {
        jJ = new bJ(JJ, ZJ, qJ, eJ, FJ)
      } catch (EJ) {
        throw gJ(EJ), EJ
      }
      const wJ = JJ => {
        jJ.fail(JJ), void 0 !== IJ && kJ(IJ)
      };
      let LJ = !1;
      cJ.addEventListener("abort", (() => {
        LJ && jJ.markWorkerFailed(), wJ(new Error(`${JJ} stalled`))
      }), {
        once: !0
      }), (0, sJ.t)(SJ, (() => {}), wJ);
      try {
        let WJ;
        try {
          WJ = await fetch(JJ, {
            signal: cJ
          })
        } catch (EJ) {
          throw new Error(`Fetching ${JJ} failed: ${(0,PJ.c)(EJ)}`)
        }
        const {
          ok: FJ,
          status: iJ,
          body: hJ
        } = function(JJ, ZJ) {
          try {
            const {
              ok: JJ,
              status: cJ
            } = ZJ;
            return {
              ok: JJ,
              status: cJ,
              body: HJ(xJ.$, ZJ, [])
            }
          } catch {
            throw new Error(`${JJ} came in a response a page script made`)
          }
        }(JJ, WJ);
        if (!FJ) throw new Error(`Fetching ${JJ} failed: HTTP ${iJ}`);
        eJ();
        const SJ = HJ(xJ.L, hJ, []);
        IJ = SJ;
        const RJ = () => {
          kJ(SJ)
        };
        for ((0, sJ.t)(jJ.decoded, RJ, RJ);;) {
          let ZJ;
          try {
            ZJ = await HJ(xJ.Y, SJ, [])
          } catch (EJ) {
            throw new Error(`Downloading ${JJ} failed: ${(0,PJ.c)(EJ)}`)
          }
          if (ZJ.done) break;
          eJ(), jJ.push(ZJ.value)
        }
        if (LJ = !0, jJ.end(), await jJ.decoded, nJ(), pJ !== ZJ) throw new Error(`${JJ} ended before its module did`)
      } catch (EJ) {
        throw gJ(EJ), wJ(EJ), EJ
      }
      jJ.terminate();
      try {
        HJ(CJ, hJ, [])
      } catch {}
      const AJ = await SJ;
      return void 0 !== WJ && await (0, xJ.z)(JJ, new xJ.l(iJ), {
        sha256: WJ.sha256,
        onMismatch: () => {}
      }), AJ
    }

    function kJ(JJ) {
      try {
        (0, xJ.V)(JJ.cancel())
      } catch {}
    }
    const dJ = ".zst.bin",
      MJ = 1e3;
    let YJ = null;

    function uJ(JJ) {
      return YJ ??= function() {
        const JJ = new Map,
          ZJ = "bloxd_wasm_webgpu:5238928,bloxd_wasm_webgl:5662882,bloxd_wasm_webgl1:4934167,bloxd_wasm_workers:203635,bloxd_wasm_models:478484,bloxd_wasm_client:3741670";
        for (const cJ of ZJ?.split(",") ?? []) {
          const [ZJ = "", eJ] = cJ.split(":"), sJ = Number(eJ);
          Number.isInteger(sJ) && sJ > 0 && JJ.set(ZJ, sJ)
        }
        return JJ
      }(), YJ.get(JJ)
    }
    async function OJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const eJ = uJ(JJ.name);
      if (void 0 === eJ) return KJ(await lJ(JJ, ZJ, cJ), "cold-wasm");
      const nJ = VJ ? new AJ : null;
      let WJ;
      try {
        if (FJ = JJ.url(), SJ()?.includes(hJ(FJ)) && await async function(JJ) {
            const ZJ = new AbortController;
            let cJ;
            const eJ = (0, sJ.i)((JJ => {
              cJ = setTimeout((() => {
                ZJ.abort(), JJ(null)
              }), MJ)
            }));
            try {
              const cJ = fetch(JJ.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: ZJ.signal
                }),
                nJ = await (0, sJ.q)([cJ, eJ]);
              return !!nJ?.ok && ((0, xJ.V)(nJ.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(cJ)
            }
          }(JJ.url())) return nJ?.stop(), await async function(JJ, ZJ, cJ, eJ) {
          let sJ = !1;
          const nJ = cJ && {
            sha256: cJ.sha256,
            onMismatch: () => {
              sJ = !0
            }
          };
          try {
            return KJ(await lJ(JJ, nJ, eJ), "warm")
          } catch (WJ) {
            const eJ = await NJ(JJ, ZJ, cJ, null);
            if (null === eJ) throw sJ && cJ.onMismatch(), WJ;
            return console.warn(`${JJ.url().href} from the HTTP cache failed: ${(0,PJ.c)(WJ)}: loaded its copy instead`), KJ(eJ, sJ ? "warm-refused" : "warm-broken")
          }
        }(JJ, eJ, ZJ, cJ);
        WJ = await NJ(JJ, eJ, ZJ, nJ)
      } finally {
        nJ?.stop()
      }
      var FJ;
      return null !== WJ ? KJ(WJ, "cold-worker") : KJ(await lJ(JJ, ZJ, cJ), "cold-wasm")
    }

    function KJ(JJ, ZJ) {
      return {
        __proto__: null,
        module: JJ,
        path: ZJ
      }
    }

    function lJ(JJ, ZJ, cJ) {
      return void 0 === uJ(JJ.name) ? (0, xJ.E)(JJ.url(), ZJ, cJ) : (0, xJ.E)(JJ.url(), ZJ, {
        ...cJ,
        hideThen: !0,
        onDownloaded: () => {
          ! function(JJ) {
            const ZJ = SJ();
            if (null === ZJ) return;
            const cJ = hJ(JJ),
              eJ = ZJ.filter((JJ => JJ !== cJ));
            eJ.push(cJ);
            try {
              localStorage.setItem(FJ, JSON.stringify(eJ.slice(-iJ)))
            } catch (sJ) {
              console.warn(`Bloxd wasm: ${cJ} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, sJ)
            }
          }(JJ.url()), cJ.onDownloaded?.()
        }
      })
    }
    async function NJ(JJ, ZJ, cJ, eJ) {
      if (!VJ || !LJ()) return null;
      const sJ = JJ.url(),
        nJ = `${sJ.href}${dJ}`;
      try {
        return await (0, xJ.fb)(nJ, ((JJ, sJ, WJ) => GJ(nJ, ZJ, JJ, sJ, WJ, cJ, eJ)))
      } catch (WJ) {
        return console.warn(`${(0,PJ.c)(WJ)}: loading ${sJ.href} instead`), null
      }
    }
    let yJ = null,
      DJ = !1;
    const BJ = new Map,
      rJ = new Map;
    let mJ = null;

    function fJ(JJ) {
      const ZJ = ZJ => JJ.filter((JJ => BJ.get(JJ)?.state === ZJ)).length,
        cJ = ZJ("compiled");
      return cJ > 0 && cJ === JJ.length ? "compiled" : cJ + ZJ("compiling") > 0 ? "compiling" : "none"
    }

    function XJ() {
      return mJ ?? fJ([...BJ.keys()])
    }

    function UJ(JJ, ZJ, cJ) {
      return null === yJ ? yJ = JZ(JJ, ZJ, cJ?.memoryMaximumBytes) : JJ !== yJ.build ? console.warn(`Bloxd wasm: ${JJ.name} was asked for after ${yJ.build.name} started loading, which this thread keeps`) : ZJ.name !== yJ.workers.name && console.warn(`Bloxd wasm: ${ZJ.name} was asked for workers after ${yJ.workers.name}, which this thread keeps`), cJ?.reloadFailedDownload && !DJ && (0, eJ.bb)() && (DJ = !0, yJ = JZ(yJ.build, yJ.workers, yJ.memoryMaximumBytes)), yJ.loaded
    }

    function TJ(JJ) {
      return null === yJ ? (0, sJ.i)((JJ => {
        JJ(!1)
      })) : ((0, eJ.Z)() && (yJ = JZ(yJ.build, yJ.workers, JJ ?? yJ.memoryMaximumBytes)), yJ.loaded)
    }

    function oJ(JJ, ZJ) {
      if (null !== yJ) return (0, sJ.g)([]);
      const cJ = JJ.filter((JJ => !BJ.has(JJ.name))).map((JJ => {
        const cJ = new AbortController,
          eJ = {
            compiled: lJ(JJ, (0, nJ.c)(JJ.name), {
              priority: ZJ,
              QJ: cJ.signal,
              onDownloaded: () => {
                eJ.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  eJ.downloaded = !1, null !== yJ && cJ.abort()
                }
              }
            }),
            cancel: cJ,
            downloaded: !1,
            state: "compiling"
          };
        return BJ.set(JJ.name, eJ), (0, sJ.i)((ZJ => {
          (0, sJ.t)(eJ.compiled, (() => {
            eJ.downloaded = !0, eJ.state = "compiled", ZJ()
          }), (sJ => {
            eJ.state = "failed", cJ.signal.aborted || console.warn(`Bloxd wasm: ${JJ.name}'s compile ahead of the load failed: the load compiles it afresh`, sJ), ZJ()
          }))
        }))
      }));
      return (0, sJ.g)(cJ)
    }

    function JZ(JJ, ZJ, cJ) {
      mJ ??= fJ(ZJ.name === JJ.name ? [JJ.name] : [JJ.name, ZJ.name]);
      const nJ = (0, eJ.H)((async () => {
        (0, WJ.y)(), rJ.clear();
        const cJ = cZ(JJ),
          eJ = ZJ.name === JJ.name ? cJ : cZ(ZJ);
        for (const {
            cancel: JJ
          }
          of BJ.values()) JJ.abort();
        BJ.clear(), await (0, sJ.g)([cJ, eJ]);
        const nJ = await cJ,
          PJ = await eJ;
        return (0, WJ.y)(), {
          module: nJ,
          workerModule: PJ
        }
      }), JJ, cJ);
      return {
        build: JJ,
        workers: ZJ,
        memoryMaximumBytes: cJ,
        loaded: nJ
      }
    }

    function ZZ(JJ) {
      return rJ.get(JJ)
    }

    function cZ(JJ) {
      const ZJ = performance.now(),
        cJ = BJ.get(JJ.name);
      BJ.delete(JJ.name);
      const eJ = !0 === cJ?.downloaded ? cJ : void 0;
      return void 0 !== cJ && void 0 === eJ && cJ.cancel.abort(), (0, sJ.i)(((cJ, nJ) => {
        const WJ = (eJ, sJ) => {
            rJ.set(JJ.name, {
              path: sJ,
              ms: performance.now() - ZJ
            }), cJ(eJ)
          },
          PJ = () => {
            (0, sJ.t)(sZ(JJ), (JJ => {
              let {
                module: ZJ,
                path: cJ
              } = JJ;
              WJ(ZJ, cJ)
            }), nJ)
          };
        void 0 === eJ ? PJ() : (0, sJ.t)(eJ.compiled, (JJ => {
          WJ(JJ, "ahead")
        }), PJ)
      }))
    }
    async function eZ(JJ, ZJ) {
      const {
        module: cJ
      } = await sZ(JJ, {
        retries: ZJ
      });
      return cJ
    }
    async function sZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await OJ(JJ, (0, nJ.c)(JJ.name), ZJ)
    }
  },
  7686: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ
    });
    var eJ = cJ(2414);
    const sJ = {
      bloxd_wasm: () => "a499e41c9676e9d6b0e4422d296bc0358d2b111321431982cf1934c8099886e4",
      bloxd_wasm_client: () => "9f341263d117b87c69c1ca107aabd92ecf783158ca3adf5e74452552d41e1e96",
      bloxd_wasm_workers: () => "d82cd23baf4e9cdf4290bb45c3fe98b92363d942bfb190043bf7602511bd3f0a",
      bloxd_wasm_models: () => "d87490f85a2b862abfa33e25beb678b104a4e4b8e8bd0ff792b1fa4e195e86ea",
      bloxd_wasm_webgpu: () => "6f2ba89d3255e52645ff096dae8039ebd40e2fafa2ba7799cb475e68e71556fc",
      bloxd_wasm_webgl: () => "707049ef4ab26f93d07a955e8e6bbfbc494cab725a732e5ecc12b419680a6f0f",
      bloxd_wasm_webgl1: () => "85ce287f7746e5ff85b5be8c45dd4de99e3b625365562018c384ed357a2bbef3",
      bloxd_wasm_replay: () => "9ba5a83a1072e5351cfd3f63a13e60dab8c7fca7256e25d73d7b72bd3f644937",
      bloxd_wasm_recorder: () => "c7d49e11d8ba9f031b9e3c5b89257dbea1f7af37d3c1486ff90a5e78c8112ed3",
      bloxd_wasm_anim: () => "da8814428fd3d23df076d3695c0316f379e39ccd76cbc27e57118021c8739884",
      bloxd_wasm_textures: () => "d679437066e0e5026b13b017ea28accb7b62e3ad8e87266464ef1eccd0dd461e",
      bloxd_wasm_shader_pack: () => "0931fb821684e5dea694b7a7cacd8aeefec5f06507b49316b9243a2d8d6714a9"
    };
    var nJ = cJ(5560);

    function WJ(JJ) {
      const ZJ = Object.prototype.hasOwnProperty.call(sJ, JJ) ? sJ[JJ]() : void 0;
      if (void 0 !== ZJ) return {
        sha256: ZJ,
        onMismatch: nJ.v
      };
      throw new eJ.g(`${JJ} has no release digest, so this build refuses it`)
    }
  },
  37577: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ,
      g: () => nJ,
      k: () => xJ,
      n: () => WJ,
      p: () => sJ
    });
    const eJ = /^alloc_failed (\d+) bytes$/;

    function sJ(JJ, ZJ) {
      return nJ(JJ, ZJ) ? `trap=alloc_failed ${ZJ} bytes` : `trap=${JJ}`
    }

    function nJ(JJ, ZJ) {
      return "unreachable" === JJ && ZJ > 0
    }

    function WJ(JJ, ZJ, cJ) {
      const eJ = function(JJ) {
        return JJ instanceof WebAssembly.RuntimeError ? /unreachable/i.test(JJ.message) ? "unreachable" : /out of bounds/i.test(JJ.message) ? "out_of_bounds" : "runtime_error" : (JJ instanceof RangeError || JJ instanceof Error && "InternalError" === JJ.name) && /call stack|recursion/i.test(JJ.message) ? "stack_overflow" : "js_error"
      }(JJ);
      if ("unreachable" !== eJ) return {
        kind: eJ,
        panic: null,
        refusedBytes: 0
      };
      const sJ = ZJ(),
        nJ = cJ();
      return {
        kind: eJ,
        panic: nJ > 0 ? null : sJ,
        refusedBytes: nJ
      }
    }
    const PJ = 300;

    function xJ(JJ) {
      return JJ.replace(/\s*\n\s*/g, " / ").slice(0, PJ)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);