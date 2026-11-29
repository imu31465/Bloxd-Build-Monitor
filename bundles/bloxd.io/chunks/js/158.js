export const id = 158;
export const ids = [158];
export const modules = {
  37566: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      h: () => LX,
      i: () => AX,
      m: () => dX
    });
    var fX = CX(37550),
      aX = CX(15);
    const nX = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function AX(XX) {
      if (XX instanceof WebAssembly.RuntimeError) return !0;
      const RX = XX instanceof Error ? XX.stack : void 0;
      return "string" === typeof RX && nX.test(RX)
    }

    function oX(XX, RX, CX) {
      var aX;
      const AX = XX instanceof Error ? XX.name : "thrown",
        oX = (XX instanceof Error && null !== (aX = XX.stack) && void 0 !== aX ? aX : "").split("\n").filter((XX => nX.test(XX))).slice(0, 8).map((XX => XX.trim())),
        iX = null === RX ? "wasm memory unknown" : `wasm memory ${Math.round(RX/2**20)} MB`,
        LX = null === CX.panic ? "" : `, panic: ${(0,fX.g)(CX.panic)}`,
        cX = `${AX}: ${XX instanceof Error?XX.message:String(XX)}`;
      return `${(0,fX.m)(CX.kind,CX.refusedBytes)} ${cX} (${iX})${LX}${oX.length>0?` | ${oX.join(" < ")}`:""}`
    }
    const iX = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function LX(XX) {
      var RX;
      let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(XX instanceof Error) || !iX.test(XX.message)) return {};
      if (!("detached" in CX)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, aX.T)(null === (RX = (0, aX.O)(CX, "detached")) || void 0 === RX ? void 0 : RX.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const cX = 500;

    function dX(XX) {
      let RX = "[object Object]";
      try {
        RX = String(XX)
      } catch {}
      if ("[object Object]" !== RX) return RX;
      try {
        var CX, fX;
        return null !== (CX = null === (fX = JSON.stringify(XX)) || void 0 === fX ? void 0 : fX.slice(0, cX)) && void 0 !== CX ? CX : RX
      } catch {
        return RX
      }
    }
  },
  37600: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => rX,
      e: () => fR,
      f: () => gX,
      h: () => RR,
      l: () => EX,
      m: () => tX
    });
    var fX = CX(2471),
      aX = CX(2486),
      nX = CX(7590),
      AX = CX(5438),
      oX = CX(2484),
      iX = CX(2480);
    const LX = "bloxd-wasmDownloaded",
      cX = 12;

    function dX(XX) {
      return XX.pathname.slice(XX.pathname.lastIndexOf("/") + 1)
    }

    function hX() {
      try {
        if ("undefined" === typeof localStorage) return null;
        const XX = JSON.parse(localStorage.getItem(LX) ?? "[]");
        return Array.isArray(XX) ? XX.filter((XX => "string" === typeof XX)) : []
      } catch (XX) {
        return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", XX), null
      }
    }
    const PX = Reflect.apply,
      GX = "undefined" === typeof Worker ? void 0 : Worker,
      NX = GX?.prototype.postMessage,
      eX = GX?.prototype.terminate,
      bX = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      QX = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      TX = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      uX = function() {
        try {
          return (0, AX.j)(GX, "Worker", !0) && (0, AX.j)(NX, "postMessage") && (0, AX.j)(eX, "terminate") && (0, AX.j)(TX, "buffer") && void 0 !== bX && void 0 !== QX
        } catch {
          return !1
        }
      }();
    let jX = !1;

    function SX() {
      return uX && !jX
    }
    class zX {
      worker = null;
      failed = !1;
      constructor() {
        if (SX()) try {
          this.worker = ZX(), PX(bX, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const XX = this.worker;
        if (this.worker = null, null !== XX && this.failed) throw PX(eX, XX, []), new Error("it did not run");
        return XX
      }
      stop() {
        const XX = this.worker;
        this.worker = null, null !== XX && PX(eX, XX, [])
      }
    }
    class WX {
      decoded;
      worker;
      reject;
      constructor(XX, RX, CX, fX, nX) {
        try {
          this.worker = nX?.take() ?? ZX()
        } catch (LX) {
          throw jX = !0, new Error(`The zstd decoder's worker did not start: ${(0,oX.f)(LX)}`)
        }
        const AX = this.worker;
        this.decoded = (0, aX.h)(((RX, aX) => {
          this.reject = aX;
          const nX = (XX, RX) => {
            PX(bX, AX, [XX, RX])
          };
          nX("message", (XX => {
            fX();
            try {
              const fX = PX(QX, XX, []);
              if (!0 === fX) RX();
              else {
                if ("string" === typeof fX) throw fX.startsWith(oX.c) && (jX = !0), new Error(fX);
                CX(fX, PX(iX.w, fX, []))
              }
            } catch (LX) {
              aX(LX)
            }
          })), nX("error", (() => {
            jX = !0, aX(new Error("The zstd decoder's worker did not run"))
          })), nX("messageerror", (() => {
            aX(new Error(`${XX}'s decoder sent a piece that could not be read`))
          }))
        })), (0, iX.V)(this.decoded), PX(NX, AX, [
          [XX, RX]
        ])
      }
      push(XX) {
        PX(NX, this.worker, [XX, [PX(TX, XX, [])]])
      }
      end() {
        PX(NX, this.worker, [null])
      }
      markWorkerFailed() {
        jX = !0
      }
      fail(XX) {
        this.reject(XX), this.terminate()
      }
      terminate() {
        PX(eX, this.worker, [])
      }
    }

    function ZX() {
      if (globalThis.Worker !== GX) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(CX.p + CX.u(80), CX.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const JX = Reflect.apply,
      pX = ArrayBuffer,
      BX = "undefined" === typeof Response ? void 0 : Response,
      VX = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      MX = function() {
        let XX;
        void 0 !== VX && new VX({
          __proto__: null,
          start(RX) {
            const {
              enqueue: CX,
              close: fX,
              error: aX
            } = Object.getPrototypeOf(RX);
            XX = {
              enqueue: CX,
              close: fX,
              error: aX
            }
          }
        }, {
          __proto__: null
        });
        return XX
      }(),
      UX = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== MX && (0, AX.j)(BX, "Response", !0) && (0, AX.j)(VX, "ReadableStream", !0) && (0, AX.j)(MX.enqueue, "enqueue") && (0, AX.j)(MX.close, "close") && (0, AX.j)(MX.error, "error") && (0, AX.j)(iX.$, "body") && (0, AX.j)(iX.K, "getReader") && (0, AX.j)(iX.X, "read")
        } catch {
          return !1
        }
      }();
    async function FX(XX, RX, CX, fX, nX, AX, LX) {
      const cX = new pX(RX),
        {
          controller: dX,
          compiled: hX
        } = function(XX) {
          try {
            let XX;
            const RX = new VX({
                __proto__: null,
                start(RX) {
                  XX = RX
                }
              }, {
                __proto__: null
              }),
              CX = new BX(RX, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: XX,
              compiled: (0, iX.V)((0, iX.D)((0, iX.hb)(CX)))
            }
          } catch (RX) {
            throw new Error(`${XX} could not be streamed into a compile: ${(0,oX.f)(RX)}`)
          }
        }(XX),
        {
          enqueue: PX,
          close: GX,
          error: NX
        } = MX,
        eX = XX => {
          try {
            JX(NX, dX, [XX])
          } catch {}
        };
      let bX = 0;
      const QX = (CX, fX) => {
        if (bX + fX > RX) throw new Error(`${XX} decoded past its module's ${RX} bytes`);
        JX(iX.cb, new iX.o(cX), [new iX.o(CX), bX]);
        try {
          JX(PX, dX, [new iX.o(cX, bX, fX)])
        } catch {}
        bX += fX
      };
      let TX, uX;
      try {
        TX = new WX(XX, RX, QX, fX, LX)
      } catch (ZX) {
        throw eX(ZX), ZX
      }
      const jX = XX => {
        TX.fail(XX), void 0 !== uX && xX(uX)
      };
      let SX = !1;
      CX.addEventListener("abort", (() => {
        SX && TX.markWorkerFailed(), jX(new Error(`${XX} stalled`))
      }), {
        once: !0
      }), (0, aX.q)(hX, (() => {}), jX);
      try {
        let AX;
        try {
          AX = await fetch(XX, {
            signal: CX
          })
        } catch (ZX) {
          throw new Error(`Fetching ${XX} failed: ${(0,oX.f)(ZX)}`)
        }
        const {
          ok: LX,
          status: cX,
          body: dX
        } = function(XX, RX) {
          try {
            const {
              ok: XX,
              status: CX
            } = RX;
            return {
              ok: XX,
              status: CX,
              body: JX(iX.$, RX, [])
            }
          } catch {
            throw new Error(`${XX} came in a response a page script made`)
          }
        }(XX, AX);
        if (!LX) throw new Error(`Fetching ${XX} failed: HTTP ${cX}`);
        fX();
        const hX = JX(iX.K, dX, []);
        uX = hX;
        const PX = () => {
          xX(hX)
        };
        for ((0, aX.q)(TX.decoded, PX, PX);;) {
          let RX;
          try {
            RX = await JX(iX.X, hX, [])
          } catch (ZX) {
            throw new Error(`Downloading ${XX} failed: ${(0,oX.f)(ZX)}`)
          }
          if (RX.done) break;
          fX(), TX.push(RX.value)
        }
        if (SX = !0, TX.end(), await TX.decoded, nX(), bX !== RX) throw new Error(`${XX} ended before its module did`)
      } catch (ZX) {
        throw eX(ZX), jX(ZX), ZX
      }
      TX.terminate();
      try {
        JX(GX, dX, [])
      } catch {}
      const zX = await hX;
      return void 0 !== AX && await (0, iX.z)(XX, new iX.o(cX), {
        sha256: AX.sha256,
        onMismatch: () => {}
      }), zX
    }

    function xX(XX) {
      try {
        (0, iX.V)(XX.cancel())
      } catch {}
    }
    const yX = ".zst.bin",
      kX = 1e3;
    let mX = null;

    function vX(XX) {
      return mX ??= function() {
        const XX = new Map,
          RX = "bloxd_wasm_webgpu:5238928,bloxd_wasm_webgl:5662882,bloxd_wasm_webgl1:4934167,bloxd_wasm_workers:203635,bloxd_wasm_models:478484,bloxd_wasm_client:3741670";
        for (const CX of RX?.split(",") ?? []) {
          const [RX = "", fX] = CX.split(":"), aX = Number(fX);
          Number.isInteger(aX) && aX > 0 && XX.set(RX, aX)
        }
        return XX
      }(), mX.get(XX)
    }
    async function KX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const fX = vX(XX.name);
      if (void 0 === fX) return qX(await lX(XX, RX, CX), "cold-wasm");
      const nX = UX ? new zX : null;
      let AX;
      try {
        if (LX = XX.url(), hX()?.includes(dX(LX)) && await async function(XX) {
            const RX = new AbortController;
            let CX;
            const fX = (0, aX.h)((XX => {
              CX = setTimeout((() => {
                RX.abort(), XX(null)
              }), kX)
            }));
            try {
              const CX = fetch(XX.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: RX.signal
                }),
                nX = await (0, aX.o)([CX, fX]);
              return !!nX?.ok && ((0, iX.V)(nX.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(CX)
            }
          }(XX.url())) return nX?.stop(), await async function(XX, RX, CX, fX) {
          let aX = !1;
          const nX = CX && {
            sha256: CX.sha256,
            onMismatch: () => {
              aX = !0
            }
          };
          try {
            return qX(await lX(XX, nX, fX), "warm")
          } catch (AX) {
            const fX = await YX(XX, RX, CX, null);
            if (null === fX) throw aX && CX.onMismatch(), AX;
            return console.warn(`${XX.url().href} from the HTTP cache failed: ${(0,oX.f)(AX)}: loaded its copy instead`), qX(fX, aX ? "warm-refused" : "warm-broken")
          }
        }(XX, fX, RX, CX);
        AX = await YX(XX, fX, RX, nX)
      } finally {
        nX?.stop()
      }
      var LX;
      return null !== AX ? qX(AX, "cold-worker") : qX(await lX(XX, RX, CX), "cold-wasm")
    }

    function qX(XX, RX) {
      return {
        __proto__: null,
        module: XX,
        path: RX
      }
    }

    function lX(XX, RX, CX) {
      return void 0 === vX(XX.name) ? (0, iX.G)(XX.url(), RX, CX) : (0, iX.G)(XX.url(), RX, {
        ...CX,
        hideThen: !0,
        onDownloaded: () => {
          ! function(XX) {
            const RX = hX();
            if (null === RX) return;
            const CX = dX(XX),
              fX = RX.filter((XX => XX !== CX));
            fX.push(CX);
            try {
              localStorage.setItem(LX, JSON.stringify(fX.slice(-cX)))
            } catch (aX) {
              console.warn(`Bloxd wasm: ${CX} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, aX)
            }
          }(XX.url()), CX.onDownloaded?.()
        }
      })
    }
    async function YX(XX, RX, CX, fX) {
      if (!UX || !SX()) return null;
      const aX = XX.url(),
        nX = `${aX.href}${yX}`;
      try {
        return await (0, iX.db)(nX, ((XX, aX, AX) => FX(nX, RX, XX, aX, AX, CX, fX)))
      } catch (AX) {
        return console.warn(`${(0,oX.f)(AX)}: loading ${aX.href} instead`), null
      }
    }
    let DX = null,
      IX = !1;
    const wX = new Map,
      HX = new Map;
    let sX = null;

    function OX(XX) {
      const RX = RX => XX.filter((XX => wX.get(XX)?.state === RX)).length,
        CX = RX("compiled");
      return CX > 0 && CX === XX.length ? "compiled" : CX + RX("compiling") > 0 ? "compiling" : "none"
    }

    function gX() {
      return sX ?? OX([...wX.keys()])
    }

    function EX(XX, RX, CX) {
      return null === DX ? DX = XR(XX, RX, CX?.memoryMaximumBytes) : XX !== DX.build ? console.warn(`Bloxd wasm: ${XX.name} was asked for after ${DX.build.name} started loading, which this thread keeps`) : RX.name !== DX.workers.name && console.warn(`Bloxd wasm: ${RX.name} was asked for workers after ${DX.workers.name}, which this thread keeps`), CX?.reloadFailedDownload && !IX && (0, fX._)() && (IX = !0, DX = XR(DX.build, DX.workers, DX.memoryMaximumBytes)), DX.loaded
    }

    function tX(XX) {
      return null === DX ? (0, aX.h)((XX => {
        XX(!1)
      })) : ((0, fX.W)() && (DX = XR(DX.build, DX.workers, XX ?? DX.memoryMaximumBytes)), DX.loaded)
    }

    function rX(XX, RX) {
      if (null !== DX) return (0, aX.e)([]);
      const CX = XX.filter((XX => !wX.has(XX.name))).map((XX => {
        const CX = new AbortController,
          fX = {
            compiled: lX(XX, (0, nX.c)(XX.name), {
              priority: RX,
              MX: CX.signal,
              onDownloaded: () => {
                fX.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  fX.downloaded = !1, null !== DX && CX.abort()
                }
              }
            }),
            cancel: CX,
            downloaded: !1,
            state: "compiling"
          };
        return wX.set(XX.name, fX), (0, aX.h)((RX => {
          (0, aX.q)(fX.compiled, (() => {
            fX.downloaded = !0, fX.state = "compiled", RX()
          }), (aX => {
            fX.state = "failed", CX.signal.aborted || console.warn(`Bloxd wasm: ${XX.name}'s compile ahead of the load failed: the load compiles it afresh`, aX), RX()
          }))
        }))
      }));
      return (0, aX.e)(CX)
    }

    function XR(XX, RX, CX) {
      sX ??= OX(RX.name === XX.name ? [XX.name] : [XX.name, RX.name]);
      const nX = (0, fX.H)((async () => {
        (0, AX.B)(), HX.clear();
        const CX = CR(XX),
          fX = RX.name === XX.name ? CX : CR(RX);
        for (const {
            cancel: XX
          }
          of wX.values()) XX.abort();
        wX.clear(), await (0, aX.e)([CX, fX]);
        const nX = await CX,
          oX = await fX;
        return (0, AX.B)(), {
          module: nX,
          workerModule: oX
        }
      }), XX, CX);
      return {
        build: XX,
        workers: RX,
        memoryMaximumBytes: CX,
        loaded: nX
      }
    }

    function RR(XX) {
      return HX.get(XX)
    }

    function CR(XX) {
      const RX = performance.now(),
        CX = wX.get(XX.name);
      wX.delete(XX.name);
      const fX = !0 === CX?.downloaded ? CX : void 0;
      return void 0 !== CX && void 0 === fX && CX.cancel.abort(), (0, aX.h)(((CX, nX) => {
        const AX = (fX, aX) => {
            HX.set(XX.name, {
              path: aX,
              ms: performance.now() - RX
            }), CX(fX)
          },
          oX = () => {
            (0, aX.q)(aR(XX), (XX => {
              let {
                module: RX,
                path: CX
              } = XX;
              AX(RX, CX)
            }), nX)
          };
        void 0 === fX ? oX() : (0, aX.q)(fX.compiled, (XX => {
          AX(XX, "ahead")
        }), oX)
      }))
    }
    async function fR(XX, RX) {
      const {
        module: CX
      } = await aR(XX, {
        retries: RX
      });
      return CX
    }
    async function aR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await KX(XX, (0, nX.c)(XX.name), RX)
    }
  },
  7590: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX = CX(2480);
    const aX = {
      bloxd_wasm: () => "06a42a29fe12b2374299299a0478bde99b57265ac64d89d3242ff3b602dcb87b",
      bloxd_wasm_client: () => "9f2209ba1a2a3618e6ca2d5573c56e22ad8d5296c5ba5019c4a9f138c4ae4438",
      bloxd_wasm_workers: () => "42b4a816a7d32a753595969074eb22c438ff1c63d57038cbd584923d6d4ad674",
      bloxd_wasm_models: () => "299d1264403931e692dadc20d029a5f28e769db85905e1e9e741cf7648f27757",
      bloxd_wasm_webgpu: () => "53e79e4e52a416b43a6c9767b82d417085880ad2fd2af5cd5d625268f056a464",
      bloxd_wasm_webgl: () => "6686e6bb08a64ac5b603e7cf7085da4b1697a01c3ebbdf576c8cee1e0cdfb19f",
      bloxd_wasm_webgl1: () => "643e9fa9f5b3b8299dba51fceaeef66482e0e0ae8027a5d2ac53278226d14f20",
      bloxd_wasm_replay: () => "885b5f4c347d0b068be328d0ccc3e269b7d67050892498592dfed3b31f0605d3",
      bloxd_wasm_recorder: () => "d75fc316a926e1f1b957671d925da17105775909d5553cd8e1892371210d9e89",
      bloxd_wasm_anim: () => "778dbf53e9661a13b1688d00838e62c6959ef0f2e9ca9addebed617f99bc3b0e",
      bloxd_wasm_textures: () => "1c927cdfc8943fd166c4bfde3665b39bdbd6ad27a30a32676cfe50b6890672ea",
      bloxd_wasm_shader_pack: () => "1dcbbf72c6db732e998caa3312f557ab13ecd902fb03156b45d6ba325742bcce"
    };
    var nX = CX(5438);

    function AX(XX) {
      const RX = Object.prototype.hasOwnProperty.call(aX, XX) ? aX[XX]() : void 0;
      if (void 0 !== RX) return {
        sha256: RX,
        onMismatch: nX.x
      };
      throw new fX.g(`${XX} has no release digest, so this build refuses it`)
    }
  },
  37550: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX,
      f: () => nX,
      g: () => iX,
      k: () => AX,
      m: () => aX
    });
    const fX = /^alloc_failed (\d+) bytes$/;

    function aX(XX, RX) {
      return nX(XX, RX) ? `trap=alloc_failed ${RX} bytes` : `trap=${XX}`
    }

    function nX(XX, RX) {
      return "unreachable" === XX && RX > 0
    }

    function AX(XX, RX, CX) {
      const fX = function(XX) {
        return XX instanceof WebAssembly.RuntimeError ? /unreachable/i.test(XX.message) ? "unreachable" : /out of bounds/i.test(XX.message) ? "out_of_bounds" : "runtime_error" : (XX instanceof RangeError || XX instanceof Error && "InternalError" === XX.name) && /call stack|recursion/i.test(XX.message) ? "stack_overflow" : "js_error"
      }(XX);
      if ("unreachable" !== fX) return {
        kind: fX,
        panic: null,
        refusedBytes: 0
      };
      const aX = RX(),
        nX = CX();
      return {
        kind: fX,
        panic: nX > 0 ? null : aX,
        refusedBytes: nX
      }
    }
    const oX = 300;

    function iX(XX) {
      return XX.replace(/\s*\n\s*/g, " / ").slice(0, oX)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);