export const id = 159;
export const ids = [159];
export const modules = {
  38770: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => gF,
      h: () => cc,
      l: () => NF,
      o: () => vF,
      q: () => wF,
      u: () => EF
    });
    var KF = IF(2727),
      sF = IF(2745),
      AF = IF(8427),
      uF = IF(6362),
      iF = IF(2737),
      bF = IF(2729),
      oF = IF(38775),
      rF = IF(38777);
    const GF = Reflect.apply,
      kF = "undefined" === typeof Worker ? void 0 : Worker,
      QF = kF?.prototype.postMessage,
      YF = kF?.prototype.terminate,
      zF = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      BF = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      JF = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      SF = function() {
        try {
          return (0, uF.h)(kF, "Worker", !0) && (0, uF.h)(QF, "postMessage") && (0, uF.h)(YF, "terminate") && (0, uF.h)(JF, "buffer") && void 0 !== zF && void 0 !== BF
        } catch {
          return !1
        }
      }();
    let VF = !1;

    function tF() {
      return SF && !VF
    }
    class RF {
      worker = null;
      failed = !1;
      constructor() {
        if (tF()) try {
          this.worker = fF(), GF(zF, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const FF = this.worker;
        if (this.worker = null, null !== FF && this.failed) throw GF(YF, FF, []), new Error("it did not run");
        return FF
      }
      stop() {
        const FF = this.worker;
        this.worker = null, null !== FF && GF(YF, FF, [])
      }
    }
    class pF {
      decoded;
      worker;
      reject;
      constructor(FF, cF, IF, KF, AF) {
        try {
          this.worker = AF?.take() ?? fF()
        } catch (oF) {
          throw VF = !0, new Error(`The zstd decoder's worker did not start: ${(0,iF.h)(oF)}`)
        }
        const uF = this.worker;
        this.decoded = (0, sF.d)(((cF, sF) => {
          this.reject = sF;
          const AF = (FF, cF) => {
            GF(zF, uF, [FF, cF])
          };
          AF("message", (FF => {
            KF();
            try {
              const KF = GF(BF, FF, []);
              if (!0 === KF) cF();
              else {
                if ("string" === typeof KF) throw KF.startsWith(iF.e) && (VF = !0), new Error(KF);
                IF(KF, GF(bF.t, KF, []))
              }
            } catch (oF) {
              sF(oF)
            }
          })), AF("error", (() => {
            VF = !0, sF(new Error("The zstd decoder's worker did not run"))
          })), AF("messageerror", (() => {
            sF(new Error(`${FF}'s decoder sent a piece that could not be read`))
          }))
        })), (0, bF.P)(this.decoded), GF(QF, uF, [
          [FF, cF]
        ])
      }
      push(FF) {
        GF(QF, this.worker, [FF, [GF(JF, FF, [])]])
      }
      end() {
        GF(QF, this.worker, [null])
      }
      markWorkerFailed() {
        VF = !0
      }
      fail(FF) {
        this.reject(FF), this.terminate()
      }
      terminate() {
        GF(YF, this.worker, [])
      }
    }

    function fF() {
      if (globalThis.Worker !== kF) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(IF.p + IF.u(87), IF.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const MF = Reflect.apply,
      eF = ArrayBuffer,
      DF = "undefined" === typeof Response ? void 0 : Response,
      LF = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      CF = function() {
        let FF;
        void 0 !== LF && new LF({
          __proto__: null,
          start(cF) {
            const {
              enqueue: IF,
              close: KF,
              error: sF
            } = Object.getPrototypeOf(cF);
            FF = {
              enqueue: IF,
              close: KF,
              error: sF
            }
          }
        }, {
          __proto__: null
        });
        return FF
      }(),
      xF = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== CF && (0, uF.h)(DF, "Response", !0) && (0, uF.h)(LF, "ReadableStream", !0) && (0, uF.h)(CF.enqueue, "enqueue") && (0, uF.h)(CF.close, "close") && (0, uF.h)(CF.error, "error") && (0, uF.h)(bF.X, "body") && (0, uF.h)(bF.L, "getReader") && (0, uF.h)(bF.T, "read")
        } catch {
          return !1
        }
      }();
    async function aF(FF, cF, IF, KF, AF, uF, oF) {
      const rF = new eF(cF),
        {
          controller: GF,
          compiled: kF
        } = function(FF) {
          try {
            let FF;
            const cF = new LF({
                __proto__: null,
                start(cF) {
                  FF = cF
                }
              }, {
                __proto__: null
              }),
              IF = new DF(cF, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: FF,
              compiled: (0, bF.P)((0, bF.x)((0, bF.db)(IF)))
            }
          } catch (cF) {
            throw new Error(`${FF} could not be streamed into a compile: ${(0,iF.h)(cF)}`)
          }
        }(FF),
        {
          enqueue: QF,
          close: YF,
          error: zF
        } = CF,
        BF = FF => {
          try {
            MF(zF, GF, [FF])
          } catch {}
        };
      let JF = 0;
      const SF = (IF, KF) => {
        if (JF + KF > cF) throw new Error(`${FF} decoded past its module's ${cF} bytes`);
        MF(bF.Y, new bF.m(rF), [new bF.m(IF), JF]);
        try {
          MF(QF, GF, [new bF.m(rF, JF, KF)])
        } catch {}
        JF += KF
      };
      let VF, tF;
      try {
        VF = new pF(FF, cF, SF, KF, oF)
      } catch (aF) {
        throw BF(aF), aF
      }
      const RF = FF => {
        VF.fail(FF), void 0 !== tF && qF(tF)
      };
      let fF = !1;
      IF.addEventListener("abort", (() => {
        fF && VF.markWorkerFailed(), RF(new Error(`${FF} stalled`))
      }), {
        once: !0
      }), (0, sF.p)(kF, (() => {}), RF);
      try {
        let uF;
        try {
          uF = await fetch(FF, {
            signal: IF
          })
        } catch (aF) {
          throw new Error(`Fetching ${FF} failed: ${(0,iF.h)(aF)}`)
        }
        const {
          ok: oF,
          status: rF,
          body: GF
        } = function(FF, cF) {
          try {
            const {
              ok: FF,
              status: IF
            } = cF;
            return {
              ok: FF,
              status: IF,
              body: MF(bF.X, cF, [])
            }
          } catch {
            throw new Error(`${FF} came in a response a page script made`)
          }
        }(FF, uF);
        if (!oF) throw new Error(`Fetching ${FF} failed: HTTP ${rF}`);
        KF();
        const kF = MF(bF.L, GF, []);
        tF = kF;
        const QF = () => {
          qF(kF)
        };
        for ((0, sF.p)(VF.decoded, QF, QF);;) {
          let cF;
          try {
            cF = await MF(bF.T, kF, [])
          } catch (aF) {
            throw new Error(`Downloading ${FF} failed: ${(0,iF.h)(aF)}`)
          }
          if (cF.done) break;
          KF(), VF.push(cF.value)
        }
        if (fF = !0, VF.end(), await VF.decoded, AF(), JF !== cF) throw new Error(`${FF} ended before its module did`)
      } catch (aF) {
        throw BF(aF), RF(aF), aF
      }
      VF.terminate();
      try {
        MF(YF, GF, [])
      } catch {}
      const xF = await kF;
      return void 0 !== uF && await (0, bF.u)(FF, new bF.m(rF), {
        sha256: uF.sha256,
        onMismatch: () => {}
      }), xF
    }

    function qF(FF) {
      try {
        (0, bF.P)(FF.cancel())
      } catch {}
    }
    const PF = ".zst.bin",
      TF = 1e3;
    let dF = null;

    function XF(FF) {
      return dF ??= function() {
        const FF = new Map,
          cF = "bloxd_wasm_webgpu:5634151,bloxd_wasm_webgl:5870844,bloxd_wasm_webgl1:5090481,bloxd_wasm_workers:218803,bloxd_wasm_models:479395,bloxd_wasm_client:3814004";
        for (const IF of cF?.split(",") ?? []) {
          const [cF = "", KF] = IF.split(":"), sF = Number(KF);
          Number.isInteger(sF) && sF > 0 && FF.set(cF, sF)
        }
        return FF
      }(), dF.get(FF)
    }
    async function yF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const KF = XF(FF.name);
      if (void 0 === KF) return lF(await HF(FF, cF, IF), "cold-wasm");
      const AF = xF ? new RF : null;
      let uF;
      try {
        if ((0, rF.e)(FF.url()) && await async function(FF) {
            const cF = new AbortController;
            let IF;
            const KF = (0, sF.d)((FF => {
              IF = setTimeout((() => {
                cF.abort(), FF(null)
              }), TF)
            }));
            try {
              const IF = fetch(FF.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: cF.signal
                }),
                AF = await (0, sF.l)([IF, KF]);
              return !!AF?.ok && ((0, bF.P)(AF.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(IF)
            }
          }(FF.url())) return AF?.stop(), await async function(FF, cF, IF, KF) {
          let sF = !1;
          const AF = IF && {
            sha256: IF.sha256,
            onMismatch: () => {
              sF = !0
            }
          };
          try {
            return lF(await HF(FF, AF, KF), "warm")
          } catch (uF) {
            const KF = await OF(FF, cF, IF, null);
            if (null === KF) throw sF && IF.onMismatch(), uF;
            return console.warn(`${FF.url().href} from the HTTP cache failed: ${(0,iF.h)(uF)}: loaded its copy instead`), (0, oF.l)(FF), lF(KF, sF ? "warm-refused" : "warm-broken")
          }
        }(FF, KF, cF, IF);
        uF = await OF(FF, KF, cF, AF)
      } finally {
        AF?.stop()
      }
      return null !== uF ? ((0, oF.n)(FF), lF(uF, "cold-worker")) : lF(await HF(FF, cF, IF), "cold-wasm")
    }

    function lF(FF, cF) {
      return {
        __proto__: null,
        module: FF,
        path: cF
      }
    }

    function HF(FF, cF, IF) {
      return void 0 === XF(FF.name) ? (0, bF.E)(FF.url(), cF, IF) : (0, bF.E)(FF.url(), cF, {
        ...IF,
        hideThen: !0,
        onDownloaded: () => {
          (0, rF.l)(FF.url()), IF.onDownloaded?.()
        }
      })
    }
    async function OF(FF, cF, IF, KF) {
      if (!xF || !tF()) return null;
      const sF = FF.url(),
        AF = `${sF.href}${PF}`;
      try {
        return await (0, bF.ab)(AF, ((FF, sF, uF) => aF(AF, cF, FF, sF, uF, IF, KF)))
      } catch (uF) {
        return console.warn(`${(0,iF.h)(uF)}: loading ${sF.href} instead`), null
      }
    }
    let UF = null,
      hF = !1;
    const mF = new Map,
      nF = new Map;
    let ZF = null;

    function jF(FF) {
      const cF = cF => FF.filter((FF => mF.get(FF)?.state === cF)).length,
        IF = cF("compiled");
      return IF > 0 && IF === FF.length ? "compiled" : IF + cF("compiling") > 0 ? "compiling" : "none"
    }

    function NF() {
      return ZF ?? jF([...mF.keys()])
    }

    function wF(FF, cF, IF) {
      return null === UF ? UF = WF(FF, cF, IF?.memoryMaximumBytes) : FF !== UF.build ? console.warn(`Bloxd wasm: ${FF.name} was asked for after ${UF.build.name} started loading, which this thread keeps`) : cF.name !== UF.workers.name && console.warn(`Bloxd wasm: ${cF.name} was asked for workers after ${UF.workers.name}, which this thread keeps`), IF?.reloadFailedDownload && !hF && (0, KF.bb)() && (hF = !0, UF = WF(UF.build, UF.workers, UF.memoryMaximumBytes)), UF.loaded
    }

    function EF(FF) {
      return null === UF ? (0, sF.d)((FF => {
        FF(!1)
      })) : ((0, KF.$)() && (UF = WF(UF.build, UF.workers, FF ?? UF.memoryMaximumBytes)), UF.loaded)
    }

    function gF(FF, cF) {
      if (null !== UF) return (0, sF.c)([]);
      const IF = FF.filter((FF => !mF.has(FF.name))).map((FF => {
        const IF = new AbortController,
          KF = {
            compiled: HF(FF, (0, AF.d)(FF.name), {
              priority: cF,
              NF: IF.signal,
              onDownloaded: () => {
                KF.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  KF.downloaded = !1, null !== UF && IF.abort()
                }
              }
            }),
            cancel: IF,
            downloaded: !1,
            state: "compiling"
          };
        return mF.set(FF.name, KF), (0, sF.d)((cF => {
          (0, sF.p)(KF.compiled, (() => {
            KF.downloaded = !0, KF.state = "compiled", cF()
          }), (sF => {
            KF.state = "failed", IF.signal.aborted || console.warn(`Bloxd wasm: ${FF.name}'s compile ahead of the load failed: the load compiles it afresh`, sF), cF()
          }))
        }))
      }));
      return (0, sF.c)(IF)
    }

    function WF(FF, cF, IF) {
      ZF ??= jF(cF.name === FF.name ? [FF.name] : [FF.name, cF.name]);
      const AF = (0, KF.H)((async () => {
        (0, uF.y)(), nF.clear();
        const IF = Fc(FF),
          KF = cF.name === FF.name ? IF : Fc(cF);
        for (const {
            cancel: FF
          }
          of mF.values()) FF.abort();
        mF.clear(), await (0, sF.c)([IF, KF]);
        const AF = await IF,
          iF = await KF;
        return (0, uF.y)(), {
          module: AF,
          workerModule: iF
        }
      }), FF, IF);
      return {
        build: FF,
        workers: cF,
        memoryMaximumBytes: IF,
        loaded: AF
      }
    }

    function vF(FF) {
      return nF.get(FF)
    }

    function Fc(FF) {
      const cF = performance.now(),
        IF = mF.get(FF.name);
      mF.delete(FF.name);
      const KF = !0 === IF?.downloaded ? IF : void 0;
      return void 0 !== IF && void 0 === KF && IF.cancel.abort(), (0, sF.d)(((IF, AF) => {
        const uF = (KF, sF) => {
            nF.set(FF.name, {
              path: sF,
              ms: performance.now() - cF
            }), IF(KF)
          },
          iF = () => {
            (0, sF.p)(Ic(FF), (FF => {
              let {
                module: cF,
                path: IF
              } = FF;
              uF(cF, IF)
            }), AF)
          };
        void 0 === KF ? iF() : (0, sF.p)(KF.compiled, (FF => {
          uF(FF, "ahead")
        }), iF)
      }))
    }
    async function cc(FF, cF) {
      const {
        module: IF
      } = await Ic(FF, {
        retries: cF
      });
      return IF
    }
    async function Ic(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await yF(FF, (0, AF.d)(FF.name), cF)
    }
  },
  8427: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(2729);
    const sF = {
      bloxd_wasm: () => "65b6462f4f21bc3a04e33243a2f3d17a20e97a7f5ef35962437ebdb345aea137",
      bloxd_wasm_client: () => "103f9f9909fcb7e3f109b25deeb0c3e04c92dc779b61b2132aac1fd1d275e828",
      bloxd_wasm_workers: () => "a05f7c5da708570c01406b15071b0e3a7a8b4510302e59d053bbd326079edc0a",
      bloxd_wasm_models: () => "ada32179b2873b037d6e7d34bc6d4cdd4dce73b7f837d408d1a1a7532bd07bca",
      bloxd_wasm_webgpu: () => "d90356f95d63016bcb6036ce46d4d3e20589e5593bcb507771f460c2fae4b49d",
      bloxd_wasm_webgl: () => "7d0a81ac3c6904bb8ebf520e9441b7932d104fd2614d3c5a5bbda7fdb70b77cb",
      bloxd_wasm_webgl1: () => "9aafc3b5e8ee90edd5a128c00739da723a4fab0bc16977b435ae4a27b1772124",
      bloxd_wasm_replay: () => "1cd2024318a57856bd96cf0d151086bfd7fb1662f0d28d023b3bd0e724d49461",
      bloxd_wasm_recorder: () => "3df11430bc8105dc00c7ae5d770724e31e2a010419ea0b66dd9e411987f69b5e",
      bloxd_wasm_anim: () => "a39e1d11f8b8c295335ebdc705ae4adab0ec7edb8d3e01321a439075a8307c71",
      bloxd_wasm_textures: () => "69c8552f80d0db4527ceeaee223d61c715c05bea1799cd54a2ab0e52799838c1",
      bloxd_wasm_shader_pack: () => "46f5d05b409af74fb15dd35a52a471d937fca7e042e7abaa505e97fdb9b708af"
    };
    var AF = IF(6362);

    function uF(FF) {
      const cF = Object.prototype.hasOwnProperty.call(sF, FF) ? sF[FF]() : void 0;
      if (void 0 !== cF) return {
        sha256: cF,
        onMismatch: AF.x
      };
      throw new KF.j(`${FF} has no release digest, so this build refuses it`)
    }
  },
  38775: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      h: () => GF,
      l: () => oF,
      n: () => bF
    });
    var KF = IF(2737),
      sF = IF(2729),
      AF = IF(38777);
    const uF = new Map;
    let iF = null;

    function bF(FF) {
      const cF = FF.url();
      uF.set(cF.href, {
        url: cF,
        replace: !0 === uF.get(cF.href)?.replace
      })
    }

    function oF(FF) {
      const cF = FF.url();
      (0, AF.h)(cF), uF.set(cF.href, {
        url: cF,
        replace: !0
      })
    }

    function rF() {
      let FF = 0;
      for (const {
          url: cF,
          replace: IF
        }
        of uF.values())(0, AF.g)(cF, IF) && FF++;
      return {
        due: uF.size - FF,
        filledBefore: FF
      }
    }

    function GF() {
      return iF ??= async function() {
        const FF = {
          downloaded: 0,
          failed: 0
        };
        for (const [IF, {
            url: iF,
            replace: bF
          }] of [...uF])
          if ((0, AF.g)(iF, bF)) uF.delete(IF);
          else {
            try {
              await (0, sF.G)(iF, {
                priority: "low",
                cache: bF ? "reload" : "default",
                keep: !1
              })
            } catch (cF) {
              console.warn(`Bloxd wasm: ${IF} didn't download for the HTTP cache: its next load takes its copy again: ${(0,KF.h)(cF)}`), FF.failed++;
              continue
            }
            uF.delete(IF), (0, AF.n)(iF, bF), FF.downloaded++
          } return FF
      }().finally((() => {
        iF = null
      })), iF
    }
  },
  38777: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF,
      g: () => zF,
      h: () => QF,
      l: () => kF,
      n: () => BF
    });
    const KF = "bloxd-wasmDownloaded",
      sF = "bloxd-wasmFilled",
      AF = 12;

    function uF(FF) {
      return FF.pathname.slice(FF.pathname.lastIndexOf("/") + 1)
    }

    function iF(FF) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const cF = JSON.parse(localStorage.getItem(FF) ?? "[]");
        return Array.isArray(cF) ? cF.filter((FF => "string" === typeof FF)) : []
      } catch (cF) {
        return console.warn(`Bloxd wasm: the record ${FF} could not be read: taking it as empty`, cF), null
      }
    }

    function bF(FF, cF, IF) {
      try {
        localStorage.setItem(FF, JSON.stringify(cF.slice(-AF)))
      } catch (KF) {
        console.warn(`Bloxd wasm: ${IF}`, KF)
      }
    }

    function oF(FF, cF) {
      return FF.filter((FF => FF !== cF))
    }

    function rF(FF, cF, IF) {
      const KF = iF(FF);
      null !== KF && bF(FF, [...oF(KF, cF), cF], IF)
    }

    function GF(FF) {
      return function(FF, cF) {
        return iF(FF)?.includes(uF(cF)) ?? !1
      }(KF, FF)
    }

    function kF(FF) {
      rF(KF, uF(FF), `${uF(FF)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function QF(FF) {
      const cF = iF(KF),
        IF = uF(FF);
      !0 === cF?.includes(IF) && bF(KF, oF(cF, IF), `${IF} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function YF(FF, cF) {
      return cF ? `${uF(FF)}#replace` : uF(FF)
    }

    function zF(FF, cF) {
      return iF(sF)?.includes(YF(FF, cF)) ?? !1
    }

    function BF(FF, cF) {
      rF(sF, YF(FF, cF), `${uF(FF)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), kF(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);