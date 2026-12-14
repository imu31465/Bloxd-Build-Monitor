export const id = 177;
export const ids = [177];
export const modules = {
  41956: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      f: () => GT
    });
    var dT = NT(39557),
      yT = NT(41959),
      rT = NT(5568),
      xT = NT(2961);

    function YT() {
      (0, xT.i)() && (0, dT.k)()
    }

    function GT() {
      (0, rT.e)() && (0, yT.j)()
    }
  },
  41978: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => oT,
      h: () => VT
    });
    var dT = NT(41983),
      yT = NT(41935),
      rT = NT(6377),
      xT = NT(991),
      YT = NT(39792),
      GT = NT(41956);
    async function oT(TT, wT) {
      return await Promise.all([(0, rT.f)(void 0, !0), (0, xT.f)()]), (0, GT.b)(), (0, GT.f)(), (0, dT.r)(TT, yT.e, {
        ...wT,
        memoryMaximumBytes: (0, YT.q)()
      })
    }
    async function VT() {
      return await (0, rT.f)(void 0, !0), (0, dT.y)((0, YT.q)())
    }
  },
  41949: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bloxd_wasm_models_bg.60e89b2110d829673a1b.wasm"
  },
  41943: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bloxd_wasm_workers_bg.35466195e7645fcd989d.wasm"
  },
  41983: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => ST,
      f: () => uT,
      j: () => UT,
      m: () => FT,
      o: () => kT,
      r: () => RT,
      v: () => AT,
      y: () => MT
    });
    var dT = NT(3207),
      yT = NT(3226),
      rT = NT(39557),
      xT = NT(9040),
      YT = NT(7086),
      GT = NT(41959);
    let oT = null,
      VT = !1;
    const hT = new Map,
      mT = new Map;
    let WT = null;

    function BT(TT) {
      const wT = wT => TT.filter((TT => hT.get(TT)?.state === wT)).length,
        NT = wT("compiled");
      return NT > 0 && NT === TT.length ? "compiled" : NT + wT("compiling") > 0 ? "compiling" : "none"
    }

    function FT() {
      return WT ?? BT([...hT.keys()])
    }

    function RT(TT, wT, NT) {
      if (null === oT) oT = fT(TT, wT, NT?.memoryMaximumBytes);
      else if (function(TT, wT, NT) {
          wT !== TT.build ? console.warn(`Bloxd wasm: ${wT.name} was asked for after ${TT.build.name} started loading, which this thread keeps`) : NT.name !== TT.workers.name && console.warn(`Bloxd wasm: ${NT.name} was asked for workers after ${TT.workers.name}, which this thread keeps`)
        }(oT, TT, wT), oT.recycled && null !== oT.gh.compiled) return oT = DT(oT.build, oT.workers, oT.gh.compiled, NT?.memoryMaximumBytes ?? oT.memoryMaximumBytes), oT.loaded;
      return NT?.reloadFailedDownload && !VT && (0, dT.$)() && (VT = !0, oT = fT(oT.build, oT.workers, oT.memoryMaximumBytes)), oT.loaded
    }

    function ST() {
      return null !== oT && !oT.recycled && null !== oT.gh.compiled && "ready" === (0, dT.x)() && (0, dT.l)() === oT.build && "function" === typeof oT.build.bindings.sm
    }

    function AT() {
      return !(null === oT || !ST()) && (oT.build.bindings.sm(), (0, dT.ab)(), mT.clear(), oT = {
        ...oT,
        loaded: (0, yT.f)((TT => {
          TT(!1)
        })),
        recycled: !0
      }, !0)
    }

    function DT(TT, wT, NT, yT) {
      const rT = (0, dT.G)((() => ((0, YT.t)(), mT.clear(), mT.set(TT.name, {
        path: "gh",
        ms: 0
      }), mT.set(wT.name, {
        path: "gh",
        ms: 0
      }), Promise.resolve(NT))), TT, yT);
      return {
        build: TT,
        workers: wT,
        memoryMaximumBytes: yT,
        loaded: rT,
        gh: {
          compiled: NT
        },
        recycled: !1
      }
    }

    function MT(TT) {
      if (null === oT) return (0, yT.f)((TT => {
        TT(!1)
      }));
      if (!oT.recycled && (0, dT.Z)()) {
        const {
          build: wT,
          workers: NT,
          gh: dT
        } = oT, yT = TT ?? oT.memoryMaximumBytes;
        oT = null === dT.compiled ? fT(wT, NT, yT) : DT(wT, NT, dT.compiled, yT)
      }
      return oT.loaded
    }

    function uT(TT, wT) {
      if (null !== oT) return (0, yT.e)([]);
      const NT = TT.filter((TT => !hT.has(TT.name))).map((TT => {
        const NT = new AbortController,
          dT = () => {
            YT.downloaded = !1, null !== oT && NT.abort()
          },
          YT = {
            compiled: (0, rT.d)((() => (0, GT.e)(TT, (0, xT.b)(TT.name, "ahead"), {
              priority: wT,
              Vd: NT.signal,
              onDownloaded: () => {
                YT.downloaded = !0
              },
              onRefetch: dT,
              retries: {
                onRetry: dT
              }
            }))),
            cancel: NT,
            downloaded: !1,
            state: "compiling"
          };
        return hT.set(TT.name, YT), (0, yT.f)((wT => {
          (0, yT.n)(YT.compiled, (() => {
            YT.downloaded = !0, YT.state = "compiled", wT()
          }), (dT => {
            YT.state = "failed", NT.signal.aborted || console.warn(`Bloxd wasm: ${TT.name}'s compile ahead of the load failed: the load compiles it afresh`, dT), wT()
          }))
        }))
      }));
      return (0, yT.e)(NT)
    }

    function fT(TT, wT, NT) {
      WT ??= BT(wT.name === TT.name ? [TT.name] : [TT.name, wT.name]);
      const rT = {
          compiled: null
        },
        xT = (0, dT.G)((async () => {
          (0, YT.t)(), mT.clear();
          const NT = XT(TT),
            dT = wT.name === TT.name ? NT : XT(wT);
          for (const {
              cancel: TT
            }
            of hT.values()) TT.abort();
          hT.clear(), await (0, yT.e)([NT, dT]);
          const xT = await NT,
            GT = await dT;
          return (0, YT.t)(), rT.compiled = {
            module: xT,
            workerModule: GT
          }, rT.compiled
        }), TT, NT);
      return {
        build: TT,
        workers: wT,
        memoryMaximumBytes: NT,
        loaded: xT,
        gh: rT,
        recycled: !1
      }
    }

    function kT(TT) {
      return mT.get(TT)
    }

    function XT(TT) {
      let wT = performance.now();
      const NT = hT.get(TT.name);
      hT.delete(TT.name);
      const dT = !0 === NT?.downloaded ? NT : void 0;
      return void 0 !== NT && void 0 === dT && NT.cancel.abort(), (0, yT.f)(((NT, xT) => {
        const YT = (dT, yT) => {
            mT.set(TT.name, {
              path: yT,
              ms: performance.now() - wT
            }), NT(dT)
          },
          GT = () => {
            (0, yT.n)(lT(TT, "load", {}, (() => {
              (0, rT.i)() && (wT = performance.now())
            })), (TT => {
              let {
                module: wT,
                path: NT
              } = TT;
              YT(wT, NT)
            }), xT)
          };
        void 0 === dT ? GT() : (0, yT.n)(dT.compiled, (TT => {
          YT(TT, "ahead")
        }), GT)
      }))
    }
    async function UT(TT, wT) {
      const {
        module: NT
      } = await lT(TT, "optional", {
        retries: wT
      });
      return NT
    }
    async function lT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        dT = arguments.length > 3 ? arguments[3] : void 0;
      const yT = () => (dT?.(), (0, GT.f)(TT, (0, xT.b)(TT.name, wT), NT));
      return await ("optional" === wT ? (0, rT.g)(yT) : (0, rT.d)(yT))
    }
  },
  41935: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      e: () => dT
    });
    const dT = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new NT.U(NT(41943))
      }
    };
    const yT = {
      name: "bloxd_wasm_models",
      url: function() {
        return new NT.U(NT(41949))
      }
    }
  },
  39557: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT,
      g: () => oT,
      i: () => VT,
      k: () => rT
    });
    var dT = NT(3226);
    let yT = null;

    function rT() {
      if (null === yT) {
        const TT = (0, dT.f)((TT => {
          TT()
        }));
        yT = {
          core: TT,
          optional: TT
        }
      }
    }

    function xT(TT) {
      return (0, dT.f)((wT => {
        const NT = () => {
          wT()
        };
        (0, dT.n)(TT, NT, NT)
      }))
    }

    function YT(TT, wT) {
      return (0, dT.f)(((NT, yT) => {
        const rT = () => {
          let TT;
          try {
            TT = wT()
          } catch (rT) {
            return void yT(rT)
          }(0, dT.n)(TT, NT, yT)
        };
        (0, dT.n)(TT, rT, rT)
      }))
    }

    function GT(TT) {
      if (null === yT) return TT();
      const wT = YT(yT.core, TT);
      return yT.core = xT(wT), wT
    }

    function oT(TT) {
      if (null === yT) return TT();
      const wT = yT.optional,
        NT = YT((0, dT.f)((TT => {
          const NT = () => {
              TT()
            },
            rT = () => {
              (0, dT.n)((0, dT.f)((TT => {
                const wT = () => {
                  const NT = yT?.core;
                  if (void 0 === NT) return void TT();
                  const rT = () => {
                    yT?.core === NT ? TT() : wT()
                  };
                  (0, dT.n)(NT, rT, rT)
                };
                wT()
              })), NT, NT)
            };
          (0, dT.n)(wT, rT, rT)
        })), TT);
      return yT.optional = xT(NT), NT
    }

    function VT() {
      return null !== yT
    }
  },
  9040: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(3213);
    const yT = {
      bloxd_wasm: () => "e1e324b0046174d92ac81eadc3f7fa21084e8f605feb846766350a1147ae6991",
      bloxd_wasm_client: () => "c3adba44815cd7375b3e8c1b769a15c8ff5187029a3359562847051dfcfda816",
      bloxd_wasm_workers: () => "f349a19b92be1b5ce527a6ad526b98345db6c3dea6e28bddc9f4d64bf69634dd",
      bloxd_wasm_models: () => "31b6a4e0e5290d7371be3e546dcb2d6dd7cbe34da8a39a1a5ba1003345c501c0",
      bloxd_wasm_webgpu: () => "052bced11ac425cf5e49c8c46dbd2a75b00c9244c4f572cc66fd3bc73f15b8bf",
      bloxd_wasm_webgl: () => "0b5d18fd4315d10391e2aa95caf0d74d70cb518b4a1131df9c4895bc60dc97f8",
      bloxd_wasm_webgl1: () => "c9adb5b218e9303fa71328f7ad1466c671871b4481c6ec715cd727aa721bba62",
      bloxd_wasm_replay: () => "5d744fd7043464cfcd7cb0ae3e964464094c1bd22c632b2bccf0498cc8824260",
      bloxd_wasm_recorder: () => "72a9f9814f04a9814720d3bead967caaffc607b7a903af3542c44adad31364db",
      bloxd_wasm_anim: () => "a76decae7c233ff3952c7722a3bc144b05e4b93cf2ab77ddf55c181ae4290ef0",
      bloxd_wasm_textures: () => "feba85286ed92c1779d1cceceaa0f20b75597ce60f2dcee86bb2935552f83da8",
      bloxd_wasm_shader_pack: () => "dac1759497902cec2aace25a4586adf134bf81e5f53481ff83055923c64b7d9f"
    };
    var rT = NT(7086);

    function xT(TT, wT) {
      const NT = Object.prototype.hasOwnProperty.call(yT, TT) ? yT[TT]() : void 0;
      if (void 0 !== NT) return {
        sha256: NT,
        onMismatch: () => {
          (0, rT.p)(TT, wT)
        },
        onReloaded: () => {
          (0, rT.p)(TT, "reload")
        }
      };
      throw new dT.k(`${TT} has no release digest, so this build refuses it`)
    }
  },
  41966: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT,
      g: () => hT,
      k: () => oT,
      n: () => GT
    });
    var dT = NT(3218),
      yT = NT(3213),
      rT = NT(41975);
    const xT = new Map;
    let YT = null;

    function GT(TT) {
      const wT = TT.url();
      xT.set(wT.href, {
        url: wT,
        replace: !0 === xT.get(wT.href)?.replace
      })
    }

    function oT(TT) {
      const wT = TT.url();
      (0, rT.h)(wT), xT.set(wT.href, {
        url: wT,
        replace: !0
      })
    }

    function VT() {
      let TT = 0;
      for (const {
          url: wT,
          replace: NT
        }
        of xT.values())(0, rT.f)(wT, NT) && TT++;
      return {
        due: xT.size - TT,
        filledBefore: TT
      }
    }

    function hT() {
      return YT ??= async function() {
        const TT = {
          downloaded: 0,
          failed: 0
        };
        for (const [NT, {
            url: YT,
            replace: GT
          }] of [...xT])
          if ((0, rT.f)(YT, GT)) xT.delete(NT);
          else {
            try {
              await (0, yT.L)(YT, {
                priority: "low",
                cache: GT ? "reload" : "default",
                keep: !1
              })
            } catch (wT) {
              console.warn(`Bloxd wasm: ${NT} didn't download for the HTTP cache: its next load takes its copy again: ${(0,dT.f)(wT)}`), TT.failed++;
              continue
            }
            xT.delete(NT), (0, rT.l)(YT, GT), TT.downloaded++
          } return TT
      }().finally((() => {
        YT = null
      })), YT
    }
  },
  41975: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => hT,
      f: () => FT,
      h: () => WT,
      k: () => mT,
      l: () => RT
    });
    const dT = "bloxd-wasmDownloaded",
      yT = "bloxd-wasmFilled",
      rT = 12;

    function xT(TT) {
      return TT.pathname.slice(TT.pathname.lastIndexOf("/") + 1)
    }

    function YT(TT) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const wT = JSON.parse(localStorage.getItem(TT) ?? "[]");
        return Array.isArray(wT) ? wT.filter((TT => "string" === typeof TT)) : []
      } catch (wT) {
        return console.warn(`Bloxd wasm: the record ${TT} could not be read: taking it as empty`, wT), null
      }
    }

    function GT(TT, wT, NT) {
      try {
        localStorage.setItem(TT, JSON.stringify(wT.slice(-rT)))
      } catch (dT) {
        console.warn(`Bloxd wasm: ${NT}`, dT)
      }
    }

    function oT(TT, wT) {
      return TT.filter((TT => TT !== wT))
    }

    function VT(TT, wT, NT) {
      const dT = YT(TT);
      null !== dT && GT(TT, [...oT(dT, wT), wT], NT)
    }

    function hT(TT) {
      return function(TT, wT) {
        return YT(TT)?.includes(xT(wT)) ?? !1
      }(dT, TT)
    }

    function mT(TT) {
      VT(dT, xT(TT), `${xT(TT)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function WT(TT) {
      const wT = YT(dT),
        NT = xT(TT);
      !0 === wT?.includes(NT) && GT(dT, oT(wT, NT), `${NT} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function BT(TT, wT) {
      return wT ? `${xT(TT)}#replace` : xT(TT)
    }

    function FT(TT, wT) {
      return YT(yT)?.includes(BT(TT, wT)) ?? !1
    }

    function RT(TT, wT) {
      VT(yT, BT(TT, wT), `${xT(TT)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), mT(TT)
    }
  },
  41959: (TT, wT, NT) => {
    NT.d(wT, {
      f: () => PT,
      e: () => aT,
      h: () => qT,
      j: () => cT
    });
    var dT = NT(3218),
      yT = NT(3213),
      rT = NT(3226),
      xT = NT(41966),
      YT = NT(41975),
      GT = NT(7086);
    const oT = Reflect.apply,
      VT = "undefined" === typeof Worker ? void 0 : Worker,
      hT = VT?.prototype.postMessage,
      mT = VT?.prototype.terminate,
      WT = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      BT = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      FT = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      RT = function() {
        try {
          return (0, GT.i)(VT, "Worker", !0) && (0, GT.i)(hT, "postMessage") && (0, GT.i)(mT, "terminate") && (0, GT.i)(FT, "buffer") && void 0 !== WT && void 0 !== BT
        } catch {
          return !1
        }
      }();
    let ST = !1;

    function AT() {
      return RT && !ST
    }
    class DT {
      worker = null;
      failed = !1;
      constructor() {
        if (AT()) try {
          this.worker = uT(), oT(WT, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const TT = this.worker;
        if (this.worker = null, null !== TT && this.failed) throw oT(mT, TT, []), new Error("it did not run");
        return TT
      }
      stop() {
        const TT = this.worker;
        this.worker = null, null !== TT && oT(mT, TT, [])
      }
    }
    class MT {
      decoded;
      worker;
      reject;
      constructor(TT, wT, NT, xT, YT) {
        try {
          this.worker = YT?.take() ?? uT()
        } catch (VT) {
          throw ST = !0, new Error(`The zstd decoder's worker did not start: ${(0,dT.f)(VT)}`)
        }
        const GT = this.worker;
        this.decoded = (0, rT.f)(((wT, rT) => {
          this.reject = rT;
          const YT = (TT, wT) => {
            oT(WT, GT, [TT, wT])
          };
          YT("message", (TT => {
            xT();
            try {
              const rT = oT(BT, TT, []);
              if (!0 === rT) wT();
              else {
                if ("string" === typeof rT) throw rT.startsWith(dT.c) && (ST = !0), new Error(rT);
                NT(rT, oT(yT.w, rT, []))
              }
            } catch (VT) {
              rT(VT)
            }
          })), YT("error", (() => {
            ST = !0, rT(new Error("The zstd decoder's worker did not run"))
          })), YT("messageerror", (() => {
            rT(new Error(`${TT}'s decoder sent a piece that could not be read`))
          }))
        })), (0, yT.Y)(this.decoded), oT(hT, GT, [
          [TT, wT]
        ])
      }
      push(TT) {
        oT(hT, this.worker, [TT, [oT(FT, TT, [])]])
      }
      end() {
        oT(hT, this.worker, [null])
      }
      markWorkerFailed() {
        ST = !0
      }
      fail(TT) {
        this.reject(TT), this.terminate()
      }
      terminate() {
        oT(mT, this.worker, [])
      }
    }

    function uT() {
      if (globalThis.Worker !== VT) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(NT.p + NT.u(92), NT.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const fT = Reflect.apply,
      kT = ArrayBuffer,
      XT = "undefined" === typeof Response ? void 0 : Response,
      UT = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      lT = function() {
        let TT;
        void 0 !== UT && new UT({
          __proto__: null,
          start(wT) {
            const {
              enqueue: NT,
              close: dT,
              error: yT
            } = Object.getPrototypeOf(wT);
            TT = {
              enqueue: NT,
              close: dT,
              error: yT
            }
          }
        }, {
          __proto__: null
        });
        return TT
      }(),
      bT = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== lT && (0, GT.i)(XT, "Response", !0) && (0, GT.i)(UT, "ReadableStream", !0) && (0, GT.i)(lT.enqueue, "enqueue") && (0, GT.i)(lT.close, "close") && (0, GT.i)(lT.error, "error") && (0, GT.i)(yT.db, "body") && (0, GT.i)(yT.P, "getReader") && (0, GT.i)(yT.$, "read")
        } catch {
          return !1
        }
      }();
    async function gT(TT, wT, NT, xT, YT, GT, oT) {
      const VT = new kT(wT),
        {
          controller: hT,
          compiled: mT
        } = function(TT) {
          try {
            let TT;
            const wT = new UT({
                __proto__: null,
                start(wT) {
                  TT = wT
                }
              }, {
                __proto__: null
              }),
              NT = new XT(wT, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: TT,
              compiled: (0, yT.Y)((0, yT.B)((0, yT.lb)(NT)))
            }
          } catch (wT) {
            throw new Error(`${TT} could not be streamed into a compile: ${(0,dT.f)(wT)}`)
          }
        }(TT),
        {
          enqueue: WT,
          close: BT,
          error: FT
        } = lT,
        RT = TT => {
          try {
            fT(FT, hT, [TT])
          } catch {}
        };
      let ST = 0;
      const AT = (NT, dT) => {
        if (ST + dT > wT) throw new Error(`${TT} decoded past its module's ${wT} bytes`);
        fT(yT.hb, new yT.o(VT), [new yT.o(NT), ST]);
        try {
          fT(WT, hT, [new yT.o(VT, ST, dT)])
        } catch {}
        ST += dT
      };
      let DT, uT;
      try {
        DT = new MT(TT, wT, AT, xT, oT)
      } catch (ET) {
        throw RT(ET), ET
      }
      const bT = TT => {
        DT.fail(TT), void 0 !== uT && eT(uT)
      };
      let gT = !1;
      NT.addEventListener("abort", (() => {
        gT && DT.markWorkerFailed(), bT(new Error(`${TT} stalled`))
      }), {
        once: !0
      }), (0, rT.n)(mT, (() => {}), bT);
      try {
        let GT;
        try {
          GT = await fetch(TT, {
            signal: NT
          })
        } catch (ET) {
          throw new Error(`Fetching ${TT} failed: ${(0,dT.f)(ET)}`)
        }
        const {
          ok: oT,
          status: VT,
          body: hT
        } = function(TT, wT) {
          try {
            const {
              ok: TT,
              status: NT
            } = wT;
            return {
              ok: TT,
              status: NT,
              body: fT(yT.db, wT, [])
            }
          } catch {
            throw new Error(`${TT} came in a response a page script made`)
          }
        }(TT, GT);
        if (!oT) throw new Error(`Fetching ${TT} failed: HTTP ${VT}`);
        xT();
        const mT = fT(yT.P, hT, []);
        uT = mT;
        const WT = () => {
          eT(mT)
        };
        for ((0, rT.n)(DT.decoded, WT, WT);;) {
          let wT;
          try {
            wT = await fT(yT.$, mT, [])
          } catch (ET) {
            throw new Error(`Downloading ${TT} failed: ${(0,dT.f)(ET)}`)
          }
          if (wT.done) break;
          xT(), DT.push(wT.value)
        }
        if (gT = !0, DT.end(), await DT.decoded, YT(), ST !== wT) throw new Error(`${TT} ended before its module did`)
      } catch (ET) {
        throw RT(ET), bT(ET), ET
      }
      DT.terminate();
      try {
        fT(BT, hT, [])
      } catch {}
      const LT = await mT;
      return void 0 !== GT && await (0, yT.x)(TT, new yT.o(VT), {
        sha256: GT.sha256,
        onMismatch: () => {}
      }), LT
    }

    function eT(TT) {
      try {
        (0, yT.Y)(TT.cancel())
      } catch {}
    }
    const LT = ".zst.bin",
      ET = 1e3;
    let iT = !1;

    function cT() {
      iT = !0
    }
    let KT = null;

    function jT(TT) {
      return KT ??= function() {
        const TT = new Map,
          wT = "bloxd_wasm_webgpu:6037640,bloxd_wasm_webgl:6407032,bloxd_wasm_webgl1:5250657,bloxd_wasm_workers:222745,bloxd_wasm_models:479524,bloxd_wasm_client:3864974";
        for (const NT of wT?.split(",") ?? []) {
          const [wT = "", dT] = NT.split(":"), yT = Number(dT);
          Number.isInteger(yT) && yT > 0 && TT.set(wT, yT)
        }
        return TT
      }(), KT.get(TT)
    }
    async function PT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const GT = jT(TT.name);
      if (void 0 === GT) return sT(await aT(TT, wT, NT), "cold-wasm");
      const oT = bT && !iT ? new DT : null;
      let VT;
      try {
        if ((0, YT.c)(TT.url()) && await async function(TT) {
            const wT = new AbortController;
            let NT;
            const dT = (0, rT.f)((TT => {
              NT = setTimeout((() => {
                wT.abort(), TT(null)
              }), ET)
            }));
            try {
              const NT = fetch(TT.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: wT.signal
                }),
                xT = await (0, rT.m)([NT, dT]);
              return !!xT?.ok && ((0, yT.Y)(xT.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(NT)
            }
          }(TT.url())) return oT?.stop(), await async function(TT, wT, NT, yT) {
          let rT = !1;
          const YT = NT && {
            sha256: NT.sha256,
            onMismatch: () => {
              rT = !0
            }
          };
          try {
            return sT(await aT(TT, YT, {
              ...yT,
              reloadOnMismatch: !1
            }), "warm")
          } catch (GT) {
            const YT = await pT(TT, wT, NT, null);
            if (null === YT) {
              if (!rT) throw GT;
              console.warn(`${(0,dT.f)(GT)}: downloading it again past the HTTP cache`);
              const wT = await aT(TT, NT, {
                ...yT,
                reload: !0
              });
              return NT?.onReloaded?.(), sT(wT, "warm-reloaded")
            }
            return console.warn(`${TT.url().href} from the HTTP cache failed: ${(0,dT.f)(GT)}: loaded its copy instead`), (0, xT.k)(TT), sT(YT, rT ? "warm-refused" : "warm-broken")
          }
        }(TT, GT, wT, NT);
        VT = await pT(TT, GT, wT, oT)
      } finally {
        oT?.stop()
      }
      return null !== VT ? ((0, xT.n)(TT), sT(VT, "cold-worker")) : sT(await aT(TT, wT, NT), "cold-wasm")
    }
    async function qT(TT) {
      const wT = TT.url(),
        NT = void 0 !== jT(TT.name);
      NT && (0, YT.c)(wT) || await (0, yT.L)((NT ? zT(TT) : null) ?? wT, {
        priority: "low",
        keep: !1
      })
    }

    function zT(TT) {
      return !iT && bT && AT() ? `${TT.url().href}${LT}` : null
    }

    function sT(TT, wT) {
      return {
        __proto__: null,
        module: TT,
        path: wT
      }
    }

    function aT(TT, wT, NT) {
      return void 0 === jT(TT.name) ? (0, yT.I)(TT.url(), wT, NT) : (0, yT.I)(TT.url(), wT, {
        ...NT,
        hideThen: !0,
        onDownloaded: () => {
          (0, YT.k)(TT.url()), NT.onDownloaded?.()
        }
      })
    }
    async function pT(TT, wT, NT, rT) {
      const xT = zT(TT);
      if (null === xT) return null;
      try {
        return await (0, yT.jb)(xT, ((TT, dT, yT) => gT(xT, wT, TT, dT, yT, NT, rT)))
      } catch (YT) {
        return console.warn(`${(0,dT.f)(YT)}: loading ${TT.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);