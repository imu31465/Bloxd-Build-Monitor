export const id = 154;
export const ids = [154];
export const modules = {
  38019: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => pC,
      f: () => oD,
      g: () => zC,
      j: () => DD,
      k: () => YC,
      l: () => NC
    });
    var oC = lC(2567),
      aC = lC(2586),
      PC = lC(7854),
      AC = lC(5801),
      KC = lC(2579),
      LC = lC(2571);
    const vC = "bloxd-wasmDownloaded",
      bC = 12;

    function cC(CC) {
      return CC.pathname.slice(CC.pathname.lastIndexOf("/") + 1)
    }

    function hC() {
      try {
        if ("undefined" === typeof localStorage) return null;
        const CC = JSON.parse(localStorage.getItem(vC) ?? "[]");
        return Array.isArray(CC) ? CC.filter((CC => "string" === typeof CC)) : []
      } catch (CC) {
        return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", CC), null
      }
    }
    const kC = Reflect.apply,
      QC = "undefined" === typeof Worker ? void 0 : Worker,
      rC = QC?.prototype.postMessage,
      yC = QC?.prototype.terminate,
      iC = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      XC = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      RC = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      EC = function() {
        try {
          return (0, AC.h)(QC, "Worker", !0) && (0, AC.h)(rC, "postMessage") && (0, AC.h)(yC, "terminate") && (0, AC.h)(RC, "buffer") && void 0 !== iC && void 0 !== XC
        } catch {
          return !1
        }
      }();
    let xC = !1;

    function nC() {
      return EC && !xC
    }
    class wC {
      worker = null;
      failed = !1;
      constructor() {
        if (nC()) try {
          this.worker = jC(), kC(iC, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const CC = this.worker;
        if (this.worker = null, null !== CC && this.failed) throw kC(yC, CC, []), new Error("it did not run");
        return CC
      }
      stop() {
        const CC = this.worker;
        this.worker = null, null !== CC && kC(yC, CC, [])
      }
    }
    class uC {
      decoded;
      worker;
      reject;
      constructor(CC, DC, lC, oC, PC) {
        try {
          this.worker = PC?.take() ?? jC()
        } catch (vC) {
          throw xC = !0, new Error(`The zstd decoder's worker did not start: ${(0,KC.g)(vC)}`)
        }
        const AC = this.worker;
        this.decoded = (0, aC.i)(((DC, aC) => {
          this.reject = aC;
          const PC = (CC, DC) => {
            kC(iC, AC, [CC, DC])
          };
          PC("message", (CC => {
            oC();
            try {
              const oC = kC(XC, CC, []);
              if (!0 === oC) DC();
              else {
                if ("string" === typeof oC) throw oC.startsWith(KC.e) && (xC = !0), new Error(oC);
                lC(oC, kC(LC.B, oC, []))
              }
            } catch (vC) {
              aC(vC)
            }
          })), PC("error", (() => {
            xC = !0, aC(new Error("The zstd decoder's worker did not run"))
          })), PC("messageerror", (() => {
            aC(new Error(`${CC}'s decoder sent a piece that could not be read`))
          }))
        })), (0, LC.bb)(this.decoded), kC(rC, AC, [
          [CC, DC]
        ])
      }
      push(CC) {
        kC(rC, this.worker, [CC, [kC(RC, CC, [])]])
      }
      end() {
        kC(rC, this.worker, [null])
      }
      markWorkerFailed() {
        xC = !0
      }
      fail(CC) {
        this.reject(CC), this.terminate()
      }
      terminate() {
        kC(yC, this.worker, [])
      }
    }

    function jC() {
      if (globalThis.Worker !== QC) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(lC.p + lC.u(81), lC.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const SC = Reflect.apply,
      BC = ArrayBuffer,
      sC = "undefined" === typeof Response ? void 0 : Response,
      ZC = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      UC = function() {
        let CC;
        void 0 !== ZC && new ZC({
          __proto__: null,
          start(DC) {
            const {
              enqueue: lC,
              close: oC,
              error: aC
            } = Object.getPrototypeOf(DC);
            CC = {
              enqueue: lC,
              close: oC,
              error: aC
            }
          }
        }, {
          __proto__: null
        });
        return CC
      }(),
      TC = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== UC && (0, AC.h)(sC, "Response", !0) && (0, AC.h)(ZC, "ReadableStream", !0) && (0, AC.h)(UC.enqueue, "enqueue") && (0, AC.h)(UC.close, "close") && (0, AC.h)(UC.error, "error") && (0, AC.h)(LC.jb, "body") && (0, AC.h)(LC.V, "getReader") && (0, AC.h)(LC.fb, "read")
        } catch {
          return !1
        }
      }();
    async function dC(CC, DC, lC, oC, PC, AC, vC) {
      const bC = new BC(DC),
        {
          controller: cC,
          compiled: hC
        } = function(CC) {
          try {
            let CC;
            const DC = new ZC({
                __proto__: null,
                start(DC) {
                  CC = DC
                }
              }, {
                __proto__: null
              }),
              lC = new sC(DC, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: CC,
              compiled: (0, LC.bb)((0, LC.I)((0, LC.tb)(lC)))
            }
          } catch (DC) {
            throw new Error(`${CC} could not be streamed into a compile: ${(0,KC.g)(DC)}`)
          }
        }(CC),
        {
          enqueue: kC,
          close: QC,
          error: rC
        } = UC,
        yC = CC => {
          try {
            SC(rC, cC, [CC])
          } catch {}
        };
      let iC = 0;
      const XC = (lC, oC) => {
        if (iC + oC > DC) throw new Error(`${CC} decoded past its module's ${DC} bytes`);
        SC(LC.nb, new LC.p(bC), [new LC.p(lC), iC]);
        try {
          SC(kC, cC, [new LC.p(bC, iC, oC)])
        } catch {}
        iC += oC
      };
      let RC, EC;
      try {
        RC = new uC(CC, DC, XC, oC, vC)
      } catch (jC) {
        throw yC(jC), jC
      }
      const xC = CC => {
        RC.fail(CC), void 0 !== EC && MC(EC)
      };
      let nC = !1;
      lC.addEventListener("abort", (() => {
        nC && RC.markWorkerFailed(), xC(new Error(`${CC} stalled`))
      }), {
        once: !0
      }), (0, aC.t)(hC, (() => {}), xC);
      try {
        let AC;
        try {
          AC = await fetch(CC, {
            signal: lC
          })
        } catch (jC) {
          throw new Error(`Fetching ${CC} failed: ${(0,KC.g)(jC)}`)
        }
        const {
          ok: vC,
          status: bC,
          body: cC
        } = function(CC, DC) {
          try {
            const {
              ok: CC,
              status: lC
            } = DC;
            return {
              ok: CC,
              status: lC,
              body: SC(LC.jb, DC, [])
            }
          } catch {
            throw new Error(`${CC} came in a response a page script made`)
          }
        }(CC, AC);
        if (!vC) throw new Error(`Fetching ${CC} failed: HTTP ${bC}`);
        oC();
        const hC = SC(LC.V, cC, []);
        EC = hC;
        const kC = () => {
          MC(hC)
        };
        for ((0, aC.t)(RC.decoded, kC, kC);;) {
          let DC;
          try {
            DC = await SC(LC.fb, hC, [])
          } catch (jC) {
            throw new Error(`Downloading ${CC} failed: ${(0,KC.g)(jC)}`)
          }
          if (DC.done) break;
          oC(), RC.push(DC.value)
        }
        if (nC = !0, RC.end(), await RC.decoded, PC(), iC !== DC) throw new Error(`${CC} ended before its module did`)
      } catch (jC) {
        throw yC(jC), xC(jC), jC
      }
      RC.terminate();
      try {
        SC(QC, cC, [])
      } catch {}
      const wC = await hC;
      return void 0 !== AC && await (0, LC.F)(CC, new LC.p(bC), {
        sha256: AC.sha256,
        onMismatch: () => {}
      }), wC
    }

    function MC(CC) {
      try {
        (0, LC.bb)(CC.cancel())
      } catch {}
    }
    const IC = ".zst.bin",
      eC = 1e3;
    let qC = null;

    function tC(CC) {
      return qC ??= function() {
        const CC = new Map,
          DC = "bloxd_wasm_webgpu:5391444,bloxd_wasm_webgl:5845950,bloxd_wasm_webgl1:5082112,bloxd_wasm_workers:218803,bloxd_wasm_models:478499,bloxd_wasm_client:3864452";
        for (const lC of DC?.split(",") ?? []) {
          const [DC = "", oC] = lC.split(":"), aC = Number(oC);
          Number.isInteger(aC) && aC > 0 && CC.set(DC, aC)
        }
        return CC
      }(), qC.get(CC)
    }
    async function FC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const oC = tC(CC.name);
      if (void 0 === oC) return JC(await OC(CC, DC, lC), "cold-wasm");
      const PC = TC ? new wC : null;
      let AC;
      try {
        if (vC = CC.url(), hC()?.includes(cC(vC)) && await async function(CC) {
            const DC = new AbortController;
            let lC;
            const oC = (0, aC.i)((CC => {
              lC = setTimeout((() => {
                DC.abort(), CC(null)
              }), eC)
            }));
            try {
              const lC = fetch(CC.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: DC.signal
                }),
                PC = await (0, aC.p)([lC, oC]);
              return !!PC?.ok && ((0, LC.bb)(PC.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(lC)
            }
          }(CC.url())) return PC?.stop(), await async function(CC, DC, lC, oC) {
          let aC = !1;
          const PC = lC && {
            sha256: lC.sha256,
            onMismatch: () => {
              aC = !0
            }
          };
          try {
            return JC(await OC(CC, PC, oC), "warm")
          } catch (AC) {
            const oC = await VC(CC, DC, lC, null);
            if (null === oC) throw aC && lC.onMismatch(), AC;
            return console.warn(`${CC.url().href} from the HTTP cache failed: ${(0,KC.g)(AC)}: loaded its copy instead`), JC(oC, aC ? "warm-refused" : "warm-broken")
          }
        }(CC, oC, DC, lC);
        AC = await VC(CC, oC, DC, PC)
      } finally {
        PC?.stop()
      }
      var vC;
      return null !== AC ? JC(AC, "cold-worker") : JC(await OC(CC, DC, lC), "cold-wasm")
    }

    function JC(CC, DC) {
      return {
        __proto__: null,
        module: CC,
        path: DC
      }
    }

    function OC(CC, DC, lC) {
      return void 0 === tC(CC.name) ? (0, LC.O)(CC.url(), DC, lC) : (0, LC.O)(CC.url(), DC, {
        ...lC,
        hideThen: !0,
        onDownloaded: () => {
          ! function(CC) {
            const DC = hC();
            if (null === DC) return;
            const lC = cC(CC),
              oC = DC.filter((CC => CC !== lC));
            oC.push(lC);
            try {
              localStorage.setItem(vC, JSON.stringify(oC.slice(-bC)))
            } catch (aC) {
              console.warn(`Bloxd wasm: ${lC} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, aC)
            }
          }(CC.url()), lC.onDownloaded?.()
        }
      })
    }
    async function VC(CC, DC, lC, oC) {
      if (!TC || !nC()) return null;
      const aC = CC.url(),
        PC = `${aC.href}${IC}`;
      try {
        return await (0, LC.pb)(PC, ((CC, aC, AC) => dC(PC, DC, CC, aC, AC, lC, oC)))
      } catch (AC) {
        return console.warn(`${(0,KC.g)(AC)}: loading ${aC.href} instead`), null
      }
    }
    let HC = null,
      WC = !1;
    const mC = new Map,
      fC = new Map;
    let GC = null;

    function gC(CC) {
      const DC = DC => CC.filter((CC => mC.get(CC)?.state === DC)).length,
        lC = DC("compiled");
      return lC > 0 && lC === CC.length ? "compiled" : lC + DC("compiling") > 0 ? "compiling" : "none"
    }

    function zC() {
      return GC ?? gC([...mC.keys()])
    }

    function YC(CC, DC, lC) {
      return null === HC ? HC = CD(CC, DC, lC?.memoryMaximumBytes) : CC !== HC.build ? console.warn(`Bloxd wasm: ${CC.name} was asked for after ${HC.build.name} started loading, which this thread keeps`) : DC.name !== HC.workers.name && console.warn(`Bloxd wasm: ${DC.name} was asked for workers after ${HC.workers.name}, which this thread keeps`), lC?.reloadFailedDownload && !WC && (0, oC.jb)() && (WC = !0, HC = CD(HC.build, HC.workers, HC.memoryMaximumBytes)), HC.loaded
    }

    function NC(CC) {
      return null === HC ? (0, aC.i)((CC => {
        CC(!1)
      })) : ((0, oC.fb)() && (HC = CD(HC.build, HC.workers, CC ?? HC.memoryMaximumBytes)), HC.loaded)
    }

    function pC(CC, DC) {
      if (null !== HC) return (0, aC.g)([]);
      const lC = CC.filter((CC => !mC.has(CC.name))).map((CC => {
        const lC = new AbortController,
          oC = {
            compiled: OC(CC, (0, PC.c)(CC.name), {
              priority: DC,
              NC: lC.signal,
              onDownloaded: () => {
                oC.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  oC.downloaded = !1, null !== HC && lC.abort()
                }
              }
            }),
            cancel: lC,
            downloaded: !1,
            state: "compiling"
          };
        return mC.set(CC.name, oC), (0, aC.i)((DC => {
          (0, aC.t)(oC.compiled, (() => {
            oC.downloaded = !0, oC.state = "compiled", DC()
          }), (aC => {
            oC.state = "failed", lC.signal.aborted || console.warn(`Bloxd wasm: ${CC.name}'s compile ahead of the load failed: the load compiles it afresh`, aC), DC()
          }))
        }))
      }));
      return (0, aC.g)(lC)
    }

    function CD(CC, DC, lC) {
      GC ??= gC(DC.name === CC.name ? [CC.name] : [CC.name, DC.name]);
      const PC = (0, oC.K)((async () => {
        (0, AC.D)(), fC.clear();
        const lC = lD(CC),
          oC = DC.name === CC.name ? lC : lD(DC);
        for (const {
            cancel: CC
          }
          of mC.values()) CC.abort();
        mC.clear(), await (0, aC.g)([lC, oC]);
        const PC = await lC,
          KC = await oC;
        return (0, AC.D)(), {
          module: PC,
          workerModule: KC
        }
      }), CC, lC);
      return {
        build: CC,
        workers: DC,
        memoryMaximumBytes: lC,
        loaded: PC
      }
    }

    function DD(CC) {
      return fC.get(CC)
    }

    function lD(CC) {
      const DC = performance.now(),
        lC = mC.get(CC.name);
      mC.delete(CC.name);
      const oC = !0 === lC?.downloaded ? lC : void 0;
      return void 0 !== lC && void 0 === oC && lC.cancel.abort(), (0, aC.i)(((lC, PC) => {
        const AC = (oC, aC) => {
            fC.set(CC.name, {
              path: aC,
              ms: performance.now() - DC
            }), lC(oC)
          },
          KC = () => {
            (0, aC.t)(aD(CC), (CC => {
              let {
                module: DC,
                path: lC
              } = CC;
              AC(DC, lC)
            }), PC)
          };
        void 0 === oC ? KC() : (0, aC.t)(oC.compiled, (CC => {
          AC(CC, "ahead")
        }), KC)
      }))
    }
    async function oD(CC, DC) {
      const {
        module: lC
      } = await aD(CC, {
        retries: DC
      });
      return lC
    }
    async function aD(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await FC(CC, (0, PC.c)(CC.name), DC)
    }
  },
  7854: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(2571);
    const aC = {
      bloxd_wasm: () => "57affc645eb6053e64287e9ca4266565d4c6cab41eda46e2c12704568e4f925f",
      bloxd_wasm_client: () => "63e687a46fcfbebea5ec1a240956dc4beff5b2fa2856b469e8e5f379fd59b927",
      bloxd_wasm_workers: () => "2c28f77a3735be9879fc0b8828b642440da2cfb598522a965aae7537d6592810",
      bloxd_wasm_models: () => "7c5724e7c948fa73d91ccfe6cf1dbbe2febe5c9a9e2975221303ac6ced98f0d2",
      bloxd_wasm_webgpu: () => "9434e63f3e1e1f4481f43f8b131d78a077f9112aa318e0bb8ca2f3fc3559af61",
      bloxd_wasm_webgl: () => "654a653724856e91e1772969e53cf3b9a127767659ed83aaac450586d1e51c8d",
      bloxd_wasm_webgl1: () => "8c67b3cbf53c57cccde40b3879d6ef8661126fb21ad96204ecd6da977263e398",
      bloxd_wasm_replay: () => "fb259fcfcf4d82a96a1f9ae5ed875131c0db07a21a2658895890b1dc84daab3c",
      bloxd_wasm_recorder: () => "3d7629f83c1aee3287684263fcabea5cfff9ee892d97e0fce8d13617935f2b8b",
      bloxd_wasm_anim: () => "18e11094c7065d580b3ba6ef75f50eedad610a419fb1120745625381f2b611c7",
      bloxd_wasm_textures: () => "3aaefb0d8067bbd6895e0bf4a615f554ec8f1484641edc1e013ec6c29b274c75",
      bloxd_wasm_shader_pack: () => "973e5c3dc18716af02b1836f182449240b2dc944b40fa73549b69662760c196e"
    };
    var PC = lC(5801);

    function AC(CC) {
      const DC = Object.prototype.hasOwnProperty.call(aC, CC) ? aC[CC]() : void 0;
      if (void 0 !== DC) return {
        sha256: DC,
        onMismatch: PC.z
      };
      throw new oC.j(`${CC} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);