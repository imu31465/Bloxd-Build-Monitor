export const id = 159;
export const ids = [159];
export const modules = {
  38291: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => NF,
      g: () => Hj,
      j: () => rF,
      n: () => jj,
      r: () => kF,
      v: () => PF
    });
    var HF = pF(2530),
      oF = pF(2539),
      vF = pF(7963),
      WF = pF(5933),
      tF = pF(2537),
      KF = pF(2533);
    const zF = "bloxd-wasmDownloaded",
      CF = 12;

    function qF(FF) {
      return FF.pathname.slice(FF.pathname.lastIndexOf("/") + 1)
    }

    function gF() {
      try {
        if ("undefined" === typeof localStorage) return null;
        const FF = JSON.parse(localStorage.getItem(zF) ?? "[]");
        return Array.isArray(FF) ? FF.filter((FF => "string" === typeof FF)) : []
      } catch (FF) {
        return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", FF), null
      }
    }
    const iF = Reflect.apply,
      lF = "undefined" === typeof Worker ? void 0 : Worker,
      sF = lF?.prototype.postMessage,
      ZF = lF?.prototype.terminate,
      yF = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      JF = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      RF = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      DF = function() {
        try {
          return (0, WF.l)(lF, "Worker", !0) && (0, WF.l)(sF, "postMessage") && (0, WF.l)(ZF, "terminate") && (0, WF.l)(RF, "buffer") && void 0 !== yF && void 0 !== JF
        } catch {
          return !1
        }
      }();
    let hF = !1;

    function bF() {
      return DF && !hF
    }
    class OF {
      worker = null;
      failed = !1;
      constructor() {
        if (bF()) try {
          this.worker = XF(), iF(yF, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const FF = this.worker;
        if (this.worker = null, null !== FF && this.failed) throw iF(ZF, FF, []), new Error("it did not run");
        return FF
      }
      stop() {
        const FF = this.worker;
        this.worker = null, null !== FF && iF(ZF, FF, [])
      }
    }
    class YF {
      decoded;
      worker;
      reject;
      constructor(FF, jF, pF, HF, vF) {
        try {
          this.worker = vF?.take() ?? XF()
        } catch (zF) {
          throw hF = !0, new Error(`The zstd decoder's worker did not start: ${(0,tF.f)(zF)}`)
        }
        const WF = this.worker;
        this.decoded = (0, oF.h)(((jF, oF) => {
          this.reject = oF;
          const vF = (FF, jF) => {
            iF(yF, WF, [FF, jF])
          };
          vF("message", (FF => {
            HF();
            try {
              const HF = iF(JF, FF, []);
              if (!0 === HF) jF();
              else {
                if ("string" === typeof HF) throw HF.startsWith(tF.d) && (hF = !0), new Error(HF);
                pF(HF, iF(KF.y, HF, []))
              }
            } catch (zF) {
              oF(zF)
            }
          })), vF("error", (() => {
            hF = !0, oF(new Error("The zstd decoder's worker did not run"))
          })), vF("messageerror", (() => {
            oF(new Error(`${FF}'s decoder sent a piece that could not be read`))
          }))
        })), (0, KF.W)(this.decoded), iF(sF, WF, [
          [FF, jF]
        ])
      }
      push(FF) {
        iF(sF, this.worker, [FF, [iF(RF, FF, [])]])
      }
      end() {
        iF(sF, this.worker, [null])
      }
      markWorkerFailed() {
        hF = !0
      }
      fail(FF) {
        this.reject(FF), this.terminate()
      }
      terminate() {
        iF(ZF, this.worker, [])
      }
    }

    function XF() {
      if (globalThis.Worker !== lF) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(pF.p + pF.u(84), pF.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const QF = Reflect.apply,
      mF = ArrayBuffer,
      IF = "undefined" === typeof Response ? void 0 : Response,
      MF = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      TF = function() {
        let FF;
        void 0 !== MF && new MF({
          __proto__: null,
          start(jF) {
            const {
              enqueue: pF,
              close: HF,
              error: oF
            } = Object.getPrototypeOf(jF);
            FF = {
              enqueue: pF,
              close: HF,
              error: oF
            }
          }
        }, {
          __proto__: null
        });
        return FF
      }(),
      LF = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== TF && (0, WF.l)(IF, "Response", !0) && (0, WF.l)(MF, "ReadableStream", !0) && (0, WF.l)(TF.enqueue, "enqueue") && (0, WF.l)(TF.close, "close") && (0, WF.l)(TF.error, "error") && (0, WF.l)(KF.Z, "body") && (0, WF.l)(KF.Q, "getReader") && (0, WF.l)(KF.Y, "read")
        } catch {
          return !1
        }
      }();
    async function xF(FF, jF, pF, HF, vF, WF, zF) {
      const CF = new mF(jF),
        {
          controller: qF,
          compiled: gF
        } = function(FF) {
          try {
            let FF;
            const jF = new MF({
                __proto__: null,
                start(jF) {
                  FF = jF
                }
              }, {
                __proto__: null
              }),
              pF = new IF(jF, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: FF,
              compiled: (0, KF.W)((0, KF.D)((0, KF.db)(pF)))
            }
          } catch (jF) {
            throw new Error(`${FF} could not be streamed into a compile: ${(0,tF.f)(jF)}`)
          }
        }(FF),
        {
          enqueue: iF,
          close: lF,
          error: sF
        } = TF,
        ZF = FF => {
          try {
            QF(sF, qF, [FF])
          } catch {}
        };
      let yF = 0;
      const JF = (pF, HF) => {
        if (yF + HF > jF) throw new Error(`${FF} decoded past its module's ${jF} bytes`);
        QF(KF.$, new KF.m(CF), [new KF.m(pF), yF]);
        try {
          QF(iF, qF, [new KF.m(CF, yF, HF)])
        } catch {}
        yF += HF
      };
      let RF, DF;
      try {
        RF = new YF(FF, jF, JF, HF, zF)
      } catch (XF) {
        throw ZF(XF), XF
      }
      const hF = FF => {
        RF.fail(FF), void 0 !== DF && fF(DF)
      };
      let bF = !1;
      pF.addEventListener("abort", (() => {
        bF && RF.markWorkerFailed(), hF(new Error(`${FF} stalled`))
      }), {
        once: !0
      }), (0, oF.t)(gF, (() => {}), hF);
      try {
        let WF;
        try {
          WF = await fetch(FF, {
            signal: pF
          })
        } catch (XF) {
          throw new Error(`Fetching ${FF} failed: ${(0,tF.f)(XF)}`)
        }
        const {
          ok: zF,
          status: CF,
          body: qF
        } = function(FF, jF) {
          try {
            const {
              ok: FF,
              status: pF
            } = jF;
            return {
              ok: FF,
              status: pF,
              body: QF(KF.Z, jF, [])
            }
          } catch {
            throw new Error(`${FF} came in a response a page script made`)
          }
        }(FF, WF);
        if (!zF) throw new Error(`Fetching ${FF} failed: HTTP ${CF}`);
        HF();
        const gF = QF(KF.Q, qF, []);
        DF = gF;
        const iF = () => {
          fF(gF)
        };
        for ((0, oF.t)(RF.decoded, iF, iF);;) {
          let jF;
          try {
            jF = await QF(KF.Y, gF, [])
          } catch (XF) {
            throw new Error(`Downloading ${FF} failed: ${(0,tF.f)(XF)}`)
          }
          if (jF.done) break;
          HF(), RF.push(jF.value)
        }
        if (bF = !0, RF.end(), await RF.decoded, vF(), yF !== jF) throw new Error(`${FF} ended before its module did`)
      } catch (XF) {
        throw ZF(XF), hF(XF), XF
      }
      RF.terminate();
      try {
        QF(lF, qF, [])
      } catch {}
      const OF = await gF;
      return void 0 !== WF && await (0, KF.A)(FF, new KF.m(CF), {
        sha256: WF.sha256,
        onMismatch: () => {}
      }), OF
    }

    function fF(FF) {
      try {
        (0, KF.W)(FF.cancel())
      } catch {}
    }
    const aF = ".zst.bin",
      VF = 1e3;
    let EF = null;

    function dF(FF) {
      return EF ??= function() {
        const FF = new Map,
          jF = "bloxd_wasm_webgpu:5569701,bloxd_wasm_webgl:5936049,bloxd_wasm_webgl1:5165270,bloxd_wasm_workers:218803,bloxd_wasm_models:478531,bloxd_wasm_client:3903336";
        for (const pF of jF?.split(",") ?? []) {
          const [jF = "", HF] = pF.split(":"), oF = Number(HF);
          Number.isInteger(oF) && oF > 0 && FF.set(jF, oF)
        }
        return FF
      }(), EF.get(FF)
    }
    async function nF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const HF = dF(FF.name);
      if (void 0 === HF) return BF(await AF(FF, jF, pF), "cold-wasm");
      const vF = LF ? new OF : null;
      let WF;
      try {
        if (zF = FF.url(), gF()?.includes(qF(zF)) && await async function(FF) {
            const jF = new AbortController;
            let pF;
            const HF = (0, oF.h)((FF => {
              pF = setTimeout((() => {
                jF.abort(), FF(null)
              }), VF)
            }));
            try {
              const pF = fetch(FF.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: jF.signal
                }),
                vF = await (0, oF.q)([pF, HF]);
              return !!vF?.ok && ((0, KF.W)(vF.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(pF)
            }
          }(FF.url())) return vF?.stop(), await async function(FF, jF, pF, HF) {
          let oF = !1;
          const vF = pF && {
            sha256: pF.sha256,
            onMismatch: () => {
              oF = !0
            }
          };
          try {
            return BF(await AF(FF, vF, HF), "warm")
          } catch (WF) {
            const HF = await UF(FF, jF, pF, null);
            if (null === HF) throw oF && pF.onMismatch(), WF;
            return console.warn(`${FF.url().href} from the HTTP cache failed: ${(0,tF.f)(WF)}: loaded its copy instead`), BF(HF, oF ? "warm-refused" : "warm-broken")
          }
        }(FF, HF, jF, pF);
        WF = await UF(FF, HF, jF, vF)
      } finally {
        vF?.stop()
      }
      var zF;
      return null !== WF ? BF(WF, "cold-worker") : BF(await AF(FF, jF, pF), "cold-wasm")
    }

    function BF(FF, jF) {
      return {
        __proto__: null,
        module: FF,
        path: jF
      }
    }

    function AF(FF, jF, pF) {
      return void 0 === dF(FF.name) ? (0, KF.H)(FF.url(), jF, pF) : (0, KF.H)(FF.url(), jF, {
        ...pF,
        hideThen: !0,
        onDownloaded: () => {
          ! function(FF) {
            const jF = gF();
            if (null === jF) return;
            const pF = qF(FF),
              HF = jF.filter((FF => FF !== pF));
            HF.push(pF);
            try {
              localStorage.setItem(zF, JSON.stringify(HF.slice(-CF)))
            } catch (oF) {
              console.warn(`Bloxd wasm: ${pF} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, oF)
            }
          }(FF.url()), pF.onDownloaded?.()
        }
      })
    }
    async function UF(FF, jF, pF, HF) {
      if (!LF || !bF()) return null;
      const oF = FF.url(),
        vF = `${oF.href}${aF}`;
      try {
        return await (0, KF.cb)(vF, ((FF, oF, WF) => xF(vF, jF, FF, oF, WF, pF, HF)))
      } catch (WF) {
        return console.warn(`${(0,tF.f)(WF)}: loading ${oF.href} instead`), null
      }
    }
    let eF = null,
      GF = !1;
    const SF = new Map,
      wF = new Map;
    let cF = null;

    function uF(FF) {
      const jF = jF => FF.filter((FF => SF.get(FF)?.state === jF)).length,
        pF = jF("compiled");
      return pF > 0 && pF === FF.length ? "compiled" : pF + jF("compiling") > 0 ? "compiling" : "none"
    }

    function rF() {
      return cF ?? uF([...SF.keys()])
    }

    function kF(FF, jF, pF) {
      return null === eF ? eF = Fj(FF, jF, pF?.memoryMaximumBytes) : FF !== eF.build ? console.warn(`Bloxd wasm: ${FF.name} was asked for after ${eF.build.name} started loading, which this thread keeps`) : jF.name !== eF.workers.name && console.warn(`Bloxd wasm: ${jF.name} was asked for workers after ${eF.workers.name}, which this thread keeps`), pF?.reloadFailedDownload && !GF && (0, HF.hb)() && (GF = !0, eF = Fj(eF.build, eF.workers, eF.memoryMaximumBytes)), eF.loaded
    }

    function PF(FF) {
      return null === eF ? (0, oF.h)((FF => {
        FF(!1)
      })) : ((0, HF.eb)() && (eF = Fj(eF.build, eF.workers, FF ?? eF.memoryMaximumBytes)), eF.loaded)
    }

    function NF(FF, jF) {
      if (null !== eF) return (0, oF.d)([]);
      const pF = FF.filter((FF => !SF.has(FF.name))).map((FF => {
        const pF = new AbortController,
          HF = {
            compiled: AF(FF, (0, vF.e)(FF.name), {
              priority: jF,
              xF: pF.signal,
              onDownloaded: () => {
                HF.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  HF.downloaded = !1, null !== eF && pF.abort()
                }
              }
            }),
            cancel: pF,
            downloaded: !1,
            state: "compiling"
          };
        return SF.set(FF.name, HF), (0, oF.h)((jF => {
          (0, oF.t)(HF.compiled, (() => {
            HF.downloaded = !0, HF.state = "compiled", jF()
          }), (oF => {
            HF.state = "failed", pF.signal.aborted || console.warn(`Bloxd wasm: ${FF.name}'s compile ahead of the load failed: the load compiles it afresh`, oF), jF()
          }))
        }))
      }));
      return (0, oF.d)(pF)
    }

    function Fj(FF, jF, pF) {
      cF ??= uF(jF.name === FF.name ? [FF.name] : [FF.name, jF.name]);
      const vF = (0, HF.I)((async () => {
        (0, WF.C)(), wF.clear();
        const pF = pj(FF),
          HF = jF.name === FF.name ? pF : pj(jF);
        for (const {
            cancel: FF
          }
          of SF.values()) FF.abort();
        SF.clear(), await (0, oF.d)([pF, HF]);
        const vF = await pF,
          tF = await HF;
        return (0, WF.C)(), {
          module: vF,
          workerModule: tF
        }
      }), FF, pF);
      return {
        build: FF,
        workers: jF,
        memoryMaximumBytes: pF,
        loaded: vF
      }
    }

    function jj(FF) {
      return wF.get(FF)
    }

    function pj(FF) {
      const jF = performance.now(),
        pF = SF.get(FF.name);
      SF.delete(FF.name);
      const HF = !0 === pF?.downloaded ? pF : void 0;
      return void 0 !== pF && void 0 === HF && pF.cancel.abort(), (0, oF.h)(((pF, vF) => {
        const WF = (HF, oF) => {
            wF.set(FF.name, {
              path: oF,
              ms: performance.now() - jF
            }), pF(HF)
          },
          tF = () => {
            (0, oF.t)(oj(FF), (FF => {
              let {
                module: jF,
                path: pF
              } = FF;
              WF(jF, pF)
            }), vF)
          };
        void 0 === HF ? tF() : (0, oF.t)(HF.compiled, (FF => {
          WF(FF, "ahead")
        }), tF)
      }))
    }
    async function Hj(FF, jF) {
      const {
        module: pF
      } = await oj(FF, {
        retries: jF
      });
      return pF
    }
    async function oj(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await nF(FF, (0, vF.e)(FF.name), jF)
    }
  },
  7963: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    var HF = pF(2533);
    const oF = {
      bloxd_wasm: () => "4ef99a1ea7c443af7eb69887bc22fa1c23920e4fa0f1d714f8b328de0db1b19f",
      bloxd_wasm_client: () => "e0bc2802fed16e5adba07f845c1addd2cb04d3200872330953c5d61d476b1495",
      bloxd_wasm_workers: () => "60b6b2e21352988af43eb645316c514bf518a1029a27f3d24e5c868b23459acc",
      bloxd_wasm_models: () => "ad5776236beb718ac3b9b09ec4fc233bb99d1ae15dc5ff42f4a8f651bec4664e",
      bloxd_wasm_webgpu: () => "0b3797c7a18b48539cd7be2dfff6eae2ec670117bcd2d874a650b17f05a2aa21",
      bloxd_wasm_webgl: () => "80ea3729d43beec0091990fec794209ea26b16ce06a1ef9774641e8a42d096d1",
      bloxd_wasm_webgl1: () => "e51efee239cd3c12d07f2eadc0dc84cb65ceb46a8121cf4f56cc2482dc0d1424",
      bloxd_wasm_replay: () => "892d9f2661aecd10794b0acfc35d8379324aa150db020c743de5c60762998c00",
      bloxd_wasm_recorder: () => "1de89bee09e062a370a08e1ba9153d66282dffccc2094b62f31c5ebec4cd051b",
      bloxd_wasm_anim: () => "37e13531a4d11468dc8c8fe9fa8dc65a211907244ad6898f705e33bbee1c7499",
      bloxd_wasm_textures: () => "d8591e5ab599e7343ec3b4cde5eb403ebb5ae64ffd9444a5543a9ec2fa12cb15",
      bloxd_wasm_shader_pack: () => "15780da8382838323f048e2150c1e8bfcfa1e0724c01ac6232a54d6c16de7c1f"
    };
    var vF = pF(5933);

    function WF(FF) {
      const jF = Object.prototype.hasOwnProperty.call(oF, FF) ? oF[FF]() : void 0;
      if (void 0 !== jF) return {
        sha256: jF,
        onMismatch: vF.y
      };
      throw new HF.f(`${FF} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);