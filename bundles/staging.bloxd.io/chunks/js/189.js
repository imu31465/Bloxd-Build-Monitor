export const id = 189;
export const ids = [189];
export const modules = {
  44291: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      c: () => wI
    });
    var pI = iI(41579),
      rI = iI(44300),
      mI = iI(6021),
      EI = iI(3182);

    function gI() {
      (0, EI.f)() && (0, pI.l)()
    }

    function wI() {
      (0, mI.l)() && (0, rI.l)()
    }
  },
  44320: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI,
      c: () => uI
    });
    var pI = iI(44328),
      rI = iI(44274),
      mI = iI(6911),
      EI = iI(1029),
      gI = iI(41839),
      wI = iI(44291);
    async function MI(II, JI) {
      return await Promise.all([(0, mI.f)(void 0, !0), (0, EI.i)()]), (0, wI.b)(), (0, wI.c)(), (0, pI.p)(II, rI.h, {
        ...JI,
        memoryMaximumBytes: (0, gI.o)()
      })
    }
    async function uI() {
      return await (0, mI.f)(void 0, !0), (0, pI.w)((0, gI.o)())
    }
  },
  44285: (II, JI, iI) => {
    II.exports = iI.p + "static/media/bloxd_wasm_models_bg.f18368cf87889c172c49.wasm"
  },
  44278: (II, JI, iI) => {
    II.exports = iI.p + "static/media/bloxd_wasm_workers_bg.78c6453d366716f2b4ee.wasm"
  },
  44328: (II, JI, iI) => {
    iI.d(JI, {
      e: () => XI,
      f: () => ZI,
      j: () => nI,
      l: () => DI,
      o: () => yI,
      p: () => LI,
      t: () => HI,
      w: () => hI
    });
    var pI = iI(3453),
      rI = iI(3472),
      mI = iI(41579),
      EI = iI(9872),
      gI = iI(7672),
      wI = iI(44300);
    let MI = null,
      uI = !1;
    const xI = new Map,
      kI = new Map;
    let eI = null;

    function PI(II) {
      const JI = JI => II.filter((II => xI.get(II)?.state === JI)).length,
        iI = JI("compiled");
      return iI > 0 && iI === II.length ? "compiled" : iI + JI("compiling") > 0 ? "compiling" : "none"
    }

    function DI() {
      return eI ?? PI([...xI.keys()])
    }

    function LI(II, JI, iI) {
      if (null === MI) MI = KI(II, JI, iI?.memoryMaximumBytes);
      else if (function(II, JI, iI) {
          JI !== II.build ? console.warn(`Bloxd wasm: ${JI.name} was asked for after ${II.build.name} started loading, which this thread keeps`) : iI.name !== II.workers.name && console.warn(`Bloxd wasm: ${iI.name} was asked for workers after ${II.workers.name}, which this thread keeps`)
        }(MI, II, JI), MI.recycled && null !== MI.Px.compiled) return MI = qI(MI.build, MI.workers, MI.Px.compiled, iI?.memoryMaximumBytes ?? MI.memoryMaximumBytes), MI.loaded;
      return iI?.reloadFailedDownload && !uI && (0, pI.ab)() && (uI = !0, MI = KI(MI.build, MI.workers, MI.memoryMaximumBytes)), MI.loaded
    }

    function XI() {
      return null !== MI && !MI.recycled && null !== MI.Px.compiled && "ready" === (0, pI.A)() && (0, pI.o)() === MI.build && "function" === typeof MI.build.bindings.fk
    }

    function HI() {
      return !(null === MI || !XI()) && (MI.build.bindings.fk(), (0, pI.db)(), kI.clear(), MI = {
        ...MI,
        loaded: (0, rI.j)((II => {
          II(!1)
        })),
        recycled: !0
      }, !0)
    }

    function qI(II, JI, iI, rI) {
      const mI = (0, pI.F)((() => ((0, gI.q)(), kI.clear(), kI.set(II.name, {
        path: "Px",
        ms: 0
      }), kI.set(JI.name, {
        path: "Px",
        ms: 0
      }), Promise.resolve(iI))), II, rI);
      return {
        build: II,
        workers: JI,
        memoryMaximumBytes: rI,
        loaded: mI,
        Px: {
          compiled: iI
        },
        recycled: !1
      }
    }

    function hI(II) {
      if (null === MI) return (0, rI.j)((II => {
        II(!1)
      }));
      if (!MI.recycled && (0, pI.Z)()) {
        const {
          build: JI,
          workers: iI,
          Px: pI
        } = MI, rI = II ?? MI.memoryMaximumBytes;
        MI = null === pI.compiled ? KI(JI, iI, rI) : qI(JI, iI, pI.compiled, rI)
      }
      return MI.loaded
    }

    function ZI(II, JI) {
      if (null !== MI) return (0, rI.g)([]);
      const iI = II.filter((II => !xI.has(II.name))).map((II => {
        const iI = new AbortController,
          pI = () => {
            gI.downloaded = !1, null !== MI && iI.abort()
          },
          gI = {
            compiled: (0, mI.d)((() => (0, wI.d)(II, (0, EI.c)(II.name, "ahead"), {
              priority: JI,
              lJ: iI.signal,
              onDownloaded: () => {
                gI.downloaded = !0
              },
              onRefetch: pI,
              retries: {
                onRetry: pI
              }
            }))),
            cancel: iI,
            downloaded: !1,
            state: "compiling"
          };
        return xI.set(II.name, gI), (0, rI.j)((JI => {
          (0, rI.r)(gI.compiled, (() => {
            gI.downloaded = !0, gI.state = "compiled", JI()
          }), (pI => {
            gI.state = "failed", iI.signal.aborted || console.warn(`Bloxd wasm: ${II.name}'s compile ahead of the load failed: the load compiles it afresh`, pI), JI()
          }))
        }))
      }));
      return (0, rI.g)(iI)
    }

    function KI(II, JI, iI) {
      eI ??= PI(JI.name === II.name ? [II.name] : [II.name, JI.name]);
      const mI = {
          compiled: null
        },
        EI = (0, pI.F)((async () => {
          (0, gI.q)(), kI.clear();
          const iI = cI(II),
            pI = JI.name === II.name ? iI : cI(JI);
          for (const {
              cancel: II
            }
            of xI.values()) II.abort();
          xI.clear(), await (0, rI.g)([iI, pI]);
          const EI = await iI,
            wI = await pI;
          return (0, gI.q)(), mI.compiled = {
            module: EI,
            workerModule: wI
          }, mI.compiled
        }), II, iI);
      return {
        build: II,
        workers: JI,
        memoryMaximumBytes: iI,
        loaded: EI,
        Px: mI,
        recycled: !1
      }
    }

    function yI(II) {
      return kI.get(II)
    }

    function cI(II) {
      let JI = performance.now();
      const iI = xI.get(II.name);
      xI.delete(II.name);
      const pI = !0 === iI?.downloaded ? iI : void 0;
      return void 0 !== iI && void 0 === pI && iI.cancel.abort(), (0, rI.j)(((iI, EI) => {
        const gI = (pI, rI) => {
            kI.set(II.name, {
              path: rI,
              ms: performance.now() - JI
            }), iI(pI)
          },
          wI = () => {
            (0, rI.r)(CI(II, "load", {}, (() => {
              (0, mI.j)() && (JI = performance.now())
            })), (II => {
              let {
                module: JI,
                path: iI
              } = II;
              gI(JI, iI)
            }), EI)
          };
        void 0 === pI ? wI() : (0, rI.r)(pI.compiled, (II => {
          gI(II, "ahead")
        }), wI)
      }))
    }
    async function nI(II, JI) {
      const {
        module: iI
      } = await CI(II, "optional", {
        retries: JI
      });
      return iI
    }
    async function CI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        pI = arguments.length > 3 ? arguments[3] : void 0;
      const rI = () => (pI?.(), (0, wI.g)(II, (0, EI.c)(II.name, JI), iI));
      return await ("optional" === JI ? (0, mI.h)(rI) : (0, mI.d)(rI))
    }
  },
  44274: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      h: () => pI
    });
    const pI = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new iI.U(iI(44278))
      }
    };
    const rI = {
      name: "bloxd_wasm_models",
      url: function() {
        return new iI.U(iI(44285))
      }
    }
  },
  41579: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI,
      h: () => MI,
      j: () => uI,
      l: () => mI
    });
    var pI = iI(3472);
    let rI = null;

    function mI() {
      if (null === rI) {
        const II = (0, pI.j)((II => {
          II()
        }));
        rI = {
          core: II,
          optional: II
        }
      }
    }

    function EI(II) {
      return (0, pI.j)((JI => {
        const iI = () => {
          JI()
        };
        (0, pI.r)(II, iI, iI)
      }))
    }

    function gI(II, JI) {
      return (0, pI.j)(((iI, rI) => {
        const mI = () => {
          let II;
          try {
            II = JI()
          } catch (mI) {
            return void rI(mI)
          }(0, pI.r)(II, iI, rI)
        };
        (0, pI.r)(II, mI, mI)
      }))
    }

    function wI(II) {
      if (null === rI) return II();
      const JI = gI(rI.core, II);
      return rI.core = EI(JI), JI
    }

    function MI(II) {
      if (null === rI) return II();
      const JI = rI.optional,
        iI = gI((0, pI.j)((II => {
          const iI = () => {
              II()
            },
            mI = () => {
              (0, pI.r)((0, pI.j)((II => {
                const JI = () => {
                  const iI = rI?.core;
                  if (void 0 === iI) return void II();
                  const mI = () => {
                    rI?.core === iI ? II() : JI()
                  };
                  (0, pI.r)(iI, mI, mI)
                };
                JI()
              })), iI, iI)
            };
          (0, pI.r)(JI, mI, mI)
        })), II);
      return rI.optional = EI(iI), iI
    }

    function uI() {
      return null !== rI
    }
  },
  9872: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(3461);
    const rI = {
      bloxd_wasm: () => "b4013d4bf75336784d915a2aadb950b0a7ac6f36b5b3968404f7ed2aae285b07",
      bloxd_wasm_client: () => "78937f8c6261989d34197d2ebbbbddfae54ebe6b9ebb979d85b6362e6fe03840",
      bloxd_wasm_workers: () => "c85ddd234c15dc636f94043e53f5b4f6bea714f801bd2a28ac1ba8b7e44c36f9",
      bloxd_wasm_models: () => "40ef60f0a0a722cf3ee8e2b65e825ccb2355bf0632f01e6c7936eac42ef378b9",
      bloxd_wasm_webgpu: () => "08b1569c9705be99db3591f11c727f474eff283d803b859d86aac9c0b3a5960c",
      bloxd_wasm_webgl: () => "ed364299d45d7fd0e874aebc1d356ff01567163f79eac70f72d7dc15ae046c3e",
      bloxd_wasm_webgl1: () => "a5297695083b7b8b7eb80831a0e8d33d8364a96e0d8859efba42a77bfde3846f",
      bloxd_wasm_replay: () => "29063f5b95683f7ab9a165125d699b55a59cf151ca16969a7587cc1574e912e2",
      bloxd_wasm_recorder: () => "9222d010eb215de8552ea999223975676da43d2009681fd9b352bcd2fedcb61b",
      bloxd_wasm_anim: () => "0896f576eea209daf799ba315f58937fc0ce55697d1eaffc12cb7ad4ac2e3397",
      bloxd_wasm_textures: () => "1286441b5eddd05373fd1bf085f3511580f54a100c4d44ea26f29944a1a4cfc9",
      bloxd_wasm_shader_pack: () => "c7413f9f51c50016def2537bac6f88f7764984fe0057f8ab5643dbb1be3a9b24"
    };
    var mI = iI(7672);

    function EI(II, JI) {
      const iI = Object.prototype.hasOwnProperty.call(rI, II) ? rI[II]() : void 0;
      if (void 0 !== iI) return {
        sha256: iI,
        onMismatch: () => {
          (0, mI.o)(II, JI)
        },
        onReloaded: () => {
          (0, mI.o)(II, "reload")
        }
      };
      throw new pI.i(`${II} has no release digest, so this build refuses it`)
    }
  },
  44304: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      i: () => xI,
      m: () => MI,
      q: () => wI
    });
    var pI = iI(3466),
      rI = iI(3461),
      mI = iI(44312);
    const EI = new Map;
    let gI = null;

    function wI(II) {
      const JI = II.url();
      EI.set(JI.href, {
        url: JI,
        replace: !0 === EI.get(JI.href)?.replace
      })
    }

    function MI(II) {
      const JI = II.url();
      (0, mI.i)(JI), EI.set(JI.href, {
        url: JI,
        replace: !0
      })
    }

    function uI() {
      let II = 0;
      for (const {
          url: JI,
          replace: iI
        }
        of EI.values())(0, mI.f)(JI, iI) && II++;
      return {
        due: EI.size - II,
        filledBefore: II
      }
    }

    function xI() {
      return gI ??= async function() {
        const II = {
          downloaded: 0,
          failed: 0
        };
        for (const [iI, {
            url: gI,
            replace: wI
          }] of [...EI])
          if ((0, mI.f)(gI, wI)) EI.delete(iI);
          else {
            try {
              await (0, rI.z)(gI, {
                priority: "low",
                cache: wI ? "reload" : "default",
                keep: !1
              })
            } catch (JI) {
              console.warn(`Bloxd wasm: ${iI} didn't download for the HTTP cache: its next load takes its copy again: ${(0,pI.g)(JI)}`), II.failed++;
              continue
            }
            EI.delete(iI), (0, mI.n)(gI, wI), II.downloaded++
          } return II
      }().finally((() => {
        gI = null
      })), gI
    }
  },
  44312: (II, JI, iI) => {
    iI.d(JI, {
      b: () => xI,
      f: () => DI,
      i: () => eI,
      m: () => kI,
      n: () => LI
    });
    const pI = "bloxd-wasmDownloaded",
      rI = "bloxd-wasmFilled",
      mI = 12;

    function EI(II) {
      return II.pathname.slice(II.pathname.lastIndexOf("/") + 1)
    }

    function gI(II) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const JI = JSON.parse(localStorage.getItem(II) ?? "[]");
        return Array.isArray(JI) ? JI.filter((II => "string" === typeof II)) : []
      } catch (JI) {
        return console.warn(`Bloxd wasm: the record ${II} could not be read: taking it as empty`, JI), null
      }
    }

    function wI(II, JI, iI) {
      try {
        localStorage.setItem(II, JSON.stringify(JI.slice(-mI)))
      } catch (pI) {
        console.warn(`Bloxd wasm: ${iI}`, pI)
      }
    }

    function MI(II, JI) {
      return II.filter((II => II !== JI))
    }

    function uI(II, JI, iI) {
      const pI = gI(II);
      null !== pI && wI(II, [...MI(pI, JI), JI], iI)
    }

    function xI(II) {
      return function(II, JI) {
        return gI(II)?.includes(EI(JI)) ?? !1
      }(pI, II)
    }

    function kI(II) {
      uI(pI, EI(II), `${EI(II)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function eI(II) {
      const JI = gI(pI),
        iI = EI(II);
      !0 === JI?.includes(iI) && wI(pI, MI(JI, iI), `${iI} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function PI(II, JI) {
      return JI ? `${EI(II)}#replace` : EI(II)
    }

    function DI(II, JI) {
      return gI(rI)?.includes(PI(II, JI)) ?? !1
    }

    function LI(II, JI) {
      uI(rI, PI(II, JI), `${EI(II)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), kI(II)
    }
  },
  44300: (II, JI, iI) => {
    iI.d(JI, {
      g: () => fI,
      d: () => TI,
      j: () => sI,
      l: () => GI
    });
    var pI = iI(3466),
      rI = iI(3461),
      mI = iI(3472),
      EI = iI(44304),
      gI = iI(44312),
      wI = iI(7672);
    const MI = Reflect.apply,
      uI = "undefined" === typeof Worker ? void 0 : Worker,
      xI = uI?.prototype.postMessage,
      kI = uI?.prototype.terminate,
      eI = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      PI = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      DI = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      LI = function() {
        try {
          return (0, wI.f)(uI, "Worker", !0) && (0, wI.f)(xI, "postMessage") && (0, wI.f)(kI, "terminate") && (0, wI.f)(DI, "buffer") && void 0 !== eI && void 0 !== PI
        } catch {
          return !1
        }
      }();
    let XI = !1;

    function HI() {
      return LI && !XI
    }
    class qI {
      worker = null;
      failed = !1;
      constructor() {
        if (HI()) try {
          this.worker = ZI(), MI(eI, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const II = this.worker;
        if (this.worker = null, null !== II && this.failed) throw MI(kI, II, []), new Error("it did not run");
        return II
      }
      stop() {
        const II = this.worker;
        this.worker = null, null !== II && MI(kI, II, [])
      }
    }
    class hI {
      decoded;
      worker;
      reject;
      constructor(II, JI, iI, EI, gI) {
        try {
          this.worker = gI?.take() ?? ZI()
        } catch (uI) {
          throw XI = !0, new Error(`The zstd decoder's worker did not start: ${(0,pI.g)(uI)}`)
        }
        const wI = this.worker;
        this.decoded = (0, mI.j)(((JI, mI) => {
          this.reject = mI;
          const gI = (II, JI) => {
            MI(eI, wI, [II, JI])
          };
          gI("message", (II => {
            EI();
            try {
              const mI = MI(PI, II, []);
              if (!0 === mI) JI();
              else {
                if ("string" === typeof mI) throw mI.startsWith(pI.c) && (XI = !0), new Error(mI);
                iI(mI, MI(rI.o, mI, []))
              }
            } catch (uI) {
              mI(uI)
            }
          })), gI("error", (() => {
            XI = !0, mI(new Error("The zstd decoder's worker did not run"))
          })), gI("messageerror", (() => {
            mI(new Error(`${II}'s decoder sent a piece that could not be read`))
          }))
        })), (0, rI.O)(this.decoded), MI(xI, wI, [
          [II, JI]
        ])
      }
      push(II) {
        MI(xI, this.worker, [II, [MI(DI, II, [])]])
      }
      end() {
        MI(xI, this.worker, [null])
      }
      markWorkerFailed() {
        XI = !0
      }
      fail(II) {
        this.reject(II), this.terminate()
      }
      terminate() {
        MI(kI, this.worker, [])
      }
    }

    function ZI() {
      if (globalThis.Worker !== uI) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(iI.p + iI.u(97), iI.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const KI = Reflect.apply,
      yI = ArrayBuffer,
      cI = "undefined" === typeof Response ? void 0 : Response,
      nI = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      CI = function() {
        let II;
        void 0 !== nI && new nI({
          __proto__: null,
          start(JI) {
            const {
              enqueue: iI,
              close: pI,
              error: rI
            } = Object.getPrototypeOf(JI);
            II = {
              enqueue: iI,
              close: pI,
              error: rI
            }
          }
        }, {
          __proto__: null
        });
        return II
      }(),
      FI = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== CI && (0, wI.f)(cI, "Response", !0) && (0, wI.f)(nI, "ReadableStream", !0) && (0, wI.f)(CI.enqueue, "enqueue") && (0, wI.f)(CI.close, "close") && (0, wI.f)(CI.error, "error") && (0, wI.f)(rI.T, "body") && (0, wI.f)(rI.H, "getReader") && (0, wI.f)(rI.R, "read")
        } catch {
          return !1
        }
      }();
    async function NI(II, JI, iI, EI, gI, wI, MI) {
      const uI = new yI(JI),
        {
          controller: xI,
          compiled: kI
        } = function(II) {
          try {
            let II;
            const JI = new nI({
                __proto__: null,
                start(JI) {
                  II = JI
                }
              }, {
                __proto__: null
              }),
              iI = new cI(JI, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: II,
              compiled: (0, rI.O)((0, rI.s)((0, rI.bb)(iI)))
            }
          } catch (JI) {
            throw new Error(`${II} could not be streamed into a compile: ${(0,pI.g)(JI)}`)
          }
        }(II),
        {
          enqueue: eI,
          close: PI,
          error: DI
        } = CI,
        LI = II => {
          try {
            KI(DI, xI, [II])
          } catch {}
        };
      let XI = 0;
      const HI = (iI, pI) => {
        if (XI + pI > JI) throw new Error(`${II} decoded past its module's ${JI} bytes`);
        KI(rI.V, new rI.j(uI), [new rI.j(iI), XI]);
        try {
          KI(eI, xI, [new rI.j(uI, XI, pI)])
        } catch {}
        XI += pI
      };
      let qI, ZI;
      try {
        qI = new hI(II, JI, HI, EI, MI)
      } catch (bI) {
        throw LI(bI), bI
      }
      const FI = II => {
        qI.fail(II), void 0 !== ZI && AI(ZI)
      };
      let NI = !1;
      iI.addEventListener("abort", (() => {
        NI && qI.markWorkerFailed(), FI(new Error(`${II} stalled`))
      }), {
        once: !0
      }), (0, mI.r)(kI, (() => {}), FI);
      try {
        let wI;
        try {
          wI = await fetch(II, {
            signal: iI
          })
        } catch (bI) {
          throw new Error(`Fetching ${II} failed: ${(0,pI.g)(bI)}`)
        }
        const {
          ok: MI,
          status: uI,
          body: xI
        } = function(II, JI) {
          try {
            const {
              ok: II,
              status: iI
            } = JI;
            return {
              ok: II,
              status: iI,
              body: KI(rI.T, JI, [])
            }
          } catch {
            throw new Error(`${II} came in a response a page script made`)
          }
        }(II, wI);
        if (!MI) throw new Error(`Fetching ${II} failed: HTTP ${uI}`);
        EI();
        const kI = KI(rI.H, xI, []);
        ZI = kI;
        const eI = () => {
          AI(kI)
        };
        for ((0, mI.r)(qI.decoded, eI, eI);;) {
          let JI;
          try {
            JI = await KI(rI.R, kI, [])
          } catch (bI) {
            throw new Error(`Downloading ${II} failed: ${(0,pI.g)(bI)}`)
          }
          if (JI.done) break;
          EI(), qI.push(JI.value)
        }
        if (NI = !0, qI.end(), await qI.decoded, gI(), XI !== JI) throw new Error(`${II} ended before its module did`)
      } catch (bI) {
        throw LI(bI), FI(bI), bI
      }
      qI.terminate();
      try {
        KI(PI, xI, [])
      } catch {}
      const VI = await kI;
      return void 0 !== wI && await (0, rI.q)(II, new rI.j(uI), {
        sha256: wI.sha256,
        onMismatch: () => {}
      }), VI
    }

    function AI(II) {
      try {
        (0, rI.O)(II.cancel())
      } catch {}
    }
    const VI = ".zst.bin",
      bI = 1e3;
    let WI = !1;

    function GI() {
      WI = !0
    }
    let jI = null;

    function oI(II) {
      return jI ??= function() {
        const II = new Map,
          JI = "bloxd_wasm_webgpu:6109860,bloxd_wasm_webgl:6560526,bloxd_wasm_webgl1:5300701,bloxd_wasm_workers:222745,bloxd_wasm_models:479530,bloxd_wasm_client:3889896";
        for (const iI of JI?.split(",") ?? []) {
          const [JI = "", pI] = iI.split(":"), rI = Number(pI);
          Number.isInteger(rI) && rI > 0 && II.set(JI, rI)
        }
        return II
      }(), jI.get(II)
    }
    async function fI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const wI = oI(II.name);
      if (void 0 === wI) return SI(await TI(II, JI, iI), "cold-wasm");
      const MI = FI && !WI ? new qI : null;
      let uI;
      try {
        if ((0, gI.b)(II.url()) && await async function(II) {
            const JI = new AbortController;
            let iI;
            const pI = (0, mI.j)((II => {
              iI = setTimeout((() => {
                JI.abort(), II(null)
              }), bI)
            }));
            try {
              const iI = fetch(II.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: JI.signal
                }),
                EI = await (0, mI.q)([iI, pI]);
              return !!EI?.ok && ((0, rI.O)(EI.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(iI)
            }
          }(II.url())) return MI?.stop(), await async function(II, JI, iI, rI) {
          let mI = !1;
          const gI = iI && {
            sha256: iI.sha256,
            onMismatch: () => {
              mI = !0
            }
          };
          try {
            return SI(await TI(II, gI, {
              ...rI,
              reloadOnMismatch: !1
            }), "warm")
          } catch (wI) {
            const gI = await dI(II, JI, iI, null);
            if (null === gI) {
              if (!mI) throw wI;
              console.warn(`${(0,pI.g)(wI)}: downloading it again past the HTTP cache`);
              const JI = await TI(II, iI, {
                ...rI,
                reload: !0
              });
              return iI?.onReloaded?.(), SI(JI, "warm-reloaded")
            }
            return console.warn(`${II.url().href} from the HTTP cache failed: ${(0,pI.g)(wI)}: loaded its copy instead`), (0, EI.m)(II), SI(gI, mI ? "warm-refused" : "warm-broken")
          }
        }(II, wI, JI, iI);
        uI = await dI(II, wI, JI, MI)
      } finally {
        MI?.stop()
      }
      return null !== uI ? ((0, EI.q)(II), SI(uI, "cold-worker")) : SI(await TI(II, JI, iI), "cold-wasm")
    }
    async function sI(II) {
      const JI = II.url(),
        iI = void 0 !== oI(II.name);
      iI && (0, gI.b)(JI) || await (0, rI.z)((iI ? tI(II) : null) ?? JI, {
        priority: "low",
        keep: !1
      })
    }

    function tI(II) {
      return !WI && FI && HI() ? `${II.url().href}${VI}` : null
    }

    function SI(II, JI) {
      return {
        __proto__: null,
        module: II,
        path: JI
      }
    }

    function TI(II, JI, iI) {
      return void 0 === oI(II.name) ? (0, rI.y)(II.url(), JI, iI) : (0, rI.y)(II.url(), JI, {
        ...iI,
        hideThen: !0,
        onDownloaded: () => {
          (0, gI.m)(II.url()), iI.onDownloaded?.()
        }
      })
    }
    async function dI(II, JI, iI, mI) {
      const EI = tI(II);
      if (null === EI) return null;
      try {
        return await (0, rI.Z)(EI, ((II, pI, rI) => NI(EI, JI, II, pI, rI, iI, mI)))
      } catch (gI) {
        return console.warn(`${(0,pI.g)(gI)}: loading ${II.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);