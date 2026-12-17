export const id = 199;
export const ids = [199];
export const modules = {
  43880: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      e: () => kO
    });
    var TO = MO(41168),
      SO = MO(43887),
      HO = MO(5872),
      IO = MO(3099);

    function uO() {
      (0, IO.k)() && (0, TO.j)()
    }

    function kO() {
      (0, HO.g)() && (0, SO.j)()
    }
  },
  43900: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO,
      e: () => QO
    });
    var TO = MO(43905),
      SO = MO(43866),
      HO = MO(6857),
      IO = MO(957),
      uO = MO(41428),
      kO = MO(43880);
    async function aO(OO, DO) {
      return await Promise.all([(0, HO.k)(void 0, !0), (0, IO.j)()]), (0, kO.d)(), (0, kO.e)(), (0, TO.p)(OO, SO.g, {
        ...DO,
        memoryMaximumBytes: (0, uO.l)()
      })
    }
    async function QO() {
      return await (0, HO.k)(void 0, !0), (0, TO.u)((0, uO.l)())
    }
  },
  43876: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/bloxd_wasm_models_bg.236e9f5d19e9b67db3be.wasm"
  },
  43873: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/bloxd_wasm_workers_bg.50db57e7149f5599172c.wasm"
  },
  43905: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => XO,
      g: () => ZO,
      k: () => AO,
      l: () => PO,
      n: () => UO,
      p: () => xO,
      q: () => pO,
      u: () => CO
    });
    var TO = MO(3330),
      SO = MO(3353),
      HO = MO(41168),
      IO = MO(10066),
      uO = MO(7561),
      kO = MO(43887);
    let aO = null,
      QO = !1;
    const LO = new Map,
      gO = new Map;
    let zO = null;

    function EO(OO) {
      const DO = DO => OO.filter((OO => LO.get(OO)?.state === DO)).length,
        MO = DO("compiled");
      return MO > 0 && MO === OO.length ? "compiled" : MO + DO("compiling") > 0 ? "compiling" : "none"
    }

    function PO() {
      return zO ?? EO([...LO.keys()])
    }

    function xO(OO, DO, MO) {
      if (null === aO) aO = KO(OO, DO, MO?.memoryMaximumBytes);
      else if (function(OO, DO, MO) {
          DO !== OO.build ? console.warn(`Bloxd wasm: ${DO.name} was asked for after ${OO.build.name} started loading, which this thread keeps`) : MO.name !== OO.workers.name && console.warn(`Bloxd wasm: ${MO.name} was asked for workers after ${OO.workers.name}, which this thread keeps`)
        }(aO, OO, DO), aO.recycled && null !== aO.LL.compiled) return aO = wO(aO.build, aO.workers, aO.LL.compiled, MO?.memoryMaximumBytes ?? aO.memoryMaximumBytes), aO.loaded;
      return MO?.reloadFailedDownload && !QO && (0, TO.W)() && (QO = !0, aO = KO(aO.build, aO.workers, aO.memoryMaximumBytes)), aO.loaded
    }

    function XO() {
      return null !== aO && !aO.recycled && null !== aO.LL.compiled && "ready" === (0, TO.w)() && (0, TO.l)() === aO.build && "function" === typeof aO.build.bindings.pg
    }

    function pO() {
      return !(null === aO || !XO()) && (aO.build.bindings.pg(), (0, TO.Z)(), gO.clear(), aO = {
        ...aO,
        loaded: (0, SO.h)((OO => {
          OO(!1)
        })),
        recycled: !0
      }, !0)
    }

    function wO(OO, DO, MO, SO) {
      const HO = (0, TO.C)((() => ((0, uO.m)(), gO.clear(), gO.set(OO.name, {
        path: "LL",
        ms: 0
      }), gO.set(DO.name, {
        path: "LL",
        ms: 0
      }), Promise.resolve(MO))), OO, SO);
      return {
        build: OO,
        workers: DO,
        memoryMaximumBytes: SO,
        loaded: HO,
        LL: {
          compiled: MO
        },
        recycled: !1
      }
    }

    function CO(OO) {
      if (null === aO) return (0, SO.h)((OO => {
        OO(!1)
      }));
      if (!aO.recycled && (0, TO.S)()) {
        const {
          build: DO,
          workers: MO,
          LL: TO
        } = aO, SO = OO ?? aO.memoryMaximumBytes;
        aO = null === TO.compiled ? KO(DO, MO, SO) : wO(DO, MO, TO.compiled, SO)
      }
      return aO.loaded
    }

    function ZO(OO, DO) {
      if (null !== aO) return (0, SO.e)([]);
      const MO = OO.filter((OO => !LO.has(OO.name))).map((OO => {
        const MO = new AbortController,
          TO = () => {
            uO.downloaded = !1, null !== aO && MO.abort()
          },
          uO = {
            compiled: (0, HO.d)((() => (0, kO.d)(OO, (0, IO.d)(OO.name, "ahead"), {
              priority: DO,
              WO: MO.signal,
              onDownloaded: () => {
                uO.downloaded = !0
              },
              onRefetch: TO,
              retries: {
                onRetry: TO
              }
            }))),
            cancel: MO,
            downloaded: !1,
            state: "compiling"
          };
        return LO.set(OO.name, uO), (0, SO.h)((DO => {
          (0, SO.r)(uO.compiled, (() => {
            uO.downloaded = !0, uO.state = "compiled", DO()
          }), (TO => {
            uO.state = "failed", MO.signal.aborted || console.warn(`Bloxd wasm: ${OO.name}'s compile ahead of the load failed: the load compiles it afresh`, TO), DO()
          }))
        }))
      }));
      return (0, SO.e)(MO)
    }

    function KO(OO, DO, MO) {
      zO ??= EO(DO.name === OO.name ? [OO.name] : [OO.name, DO.name]);
      const HO = {
          compiled: null
        },
        IO = (0, TO.C)((async () => {
          (0, uO.m)(), gO.clear();
          const MO = sO(OO),
            TO = DO.name === OO.name ? MO : sO(DO);
          for (const {
              cancel: OO
            }
            of LO.values()) OO.abort();
          LO.clear(), await (0, SO.e)([MO, TO]);
          const IO = await MO,
            kO = await TO;
          return (0, uO.m)(), HO.compiled = {
            module: IO,
            workerModule: kO
          }, HO.compiled
        }), OO, MO);
      return {
        build: OO,
        workers: DO,
        memoryMaximumBytes: MO,
        loaded: IO,
        LL: HO,
        recycled: !1
      }
    }

    function UO(OO) {
      return gO.get(OO)
    }

    function sO(OO) {
      let DO = performance.now();
      const MO = LO.get(OO.name);
      LO.delete(OO.name);
      const TO = !0 === MO?.downloaded ? MO : void 0;
      return void 0 !== MO && void 0 === TO && MO.cancel.abort(), (0, SO.h)(((MO, IO) => {
        const uO = (TO, SO) => {
            gO.set(OO.name, {
              path: SO,
              ms: performance.now() - DO
            }), MO(TO)
          },
          kO = () => {
            (0, SO.r)(RO(OO, "load", {}, (() => {
              (0, HO.h)() && (DO = performance.now())
            })), (OO => {
              let {
                module: DO,
                path: MO
              } = OO;
              uO(DO, MO)
            }), IO)
          };
        void 0 === TO ? kO() : (0, SO.r)(TO.compiled, (OO => {
          uO(OO, "ahead")
        }), kO)
      }))
    }
    async function AO(OO, DO) {
      const {
        module: MO
      } = await RO(OO, "optional", {
        retries: DO
      });
      return MO
    }
    async function RO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        TO = arguments.length > 3 ? arguments[3] : void 0;
      const SO = () => (TO?.(), (0, kO.g)(OO, (0, IO.d)(OO.name, DO), MO));
      return await ("optional" === DO ? (0, HO.g)(SO) : (0, HO.d)(SO))
    }
  },
  43866: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO,
      g: () => TO
    });
    const TO = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new MO.U(MO(43873))
      }
    };
    const SO = {
      name: "bloxd_wasm_models",
      url: function() {
        return new MO.U(MO(43876))
      }
    }
  },
  41168: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      g: () => aO,
      h: () => QO,
      j: () => HO
    });
    var TO = MO(3353);
    let SO = null;

    function HO() {
      if (null === SO) {
        const OO = (0, TO.h)((OO => {
          OO()
        }));
        SO = {
          core: OO,
          optional: OO
        }
      }
    }

    function IO(OO) {
      return (0, TO.h)((DO => {
        const MO = () => {
          DO()
        };
        (0, TO.r)(OO, MO, MO)
      }))
    }

    function uO(OO, DO) {
      return (0, TO.h)(((MO, SO) => {
        const HO = () => {
          let OO;
          try {
            OO = DO()
          } catch (HO) {
            return void SO(HO)
          }(0, TO.r)(OO, MO, SO)
        };
        (0, TO.r)(OO, HO, HO)
      }))
    }

    function kO(OO) {
      if (null === SO) return OO();
      const DO = uO(SO.core, OO);
      return SO.core = IO(DO), DO
    }

    function aO(OO) {
      if (null === SO) return OO();
      const DO = SO.optional,
        MO = uO((0, TO.h)((OO => {
          const MO = () => {
              OO()
            },
            HO = () => {
              (0, TO.r)((0, TO.h)((OO => {
                const DO = () => {
                  const MO = SO?.core;
                  if (void 0 === MO) return void OO();
                  const HO = () => {
                    SO?.core === MO ? OO() : DO()
                  };
                  (0, TO.r)(MO, HO, HO)
                };
                DO()
              })), MO, MO)
            };
          (0, TO.r)(DO, HO, HO)
        })), OO);
      return SO.optional = IO(MO), MO
    }

    function QO() {
      return null !== SO
    }
  },
  10066: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO
    });
    var TO = MO(3338);
    const SO = {
      bloxd_wasm: () => "ac1745b812854f0245e4dcaecd6c4517fd34a0e5cbeae62ae3e5cec2370aef3a",
      bloxd_wasm_client: () => "b1c62058b6a79b6b6644665e1932d10904aa00b788782516418e1ff72c8403bc",
      bloxd_wasm_workers: () => "9853c6fa86f7854c166d9d9e5a39c811b2f80ab8466d7158e2fad80ea8bbe1e8",
      bloxd_wasm_models: () => "0d3fbdd92dc27435d571b4b74c5849530612d424ea837582d540e6c81e273d56",
      bloxd_wasm_webgpu: () => "67f3d75cfd8aaea5f644c931408cf25c9f5881d164f4b76ffc151d3c0f37b330",
      bloxd_wasm_webgl: () => "ff98888c91b51657836efeeb58e2e156a8f03b1c854ae285d72b6e318b3f271b",
      bloxd_wasm_webgl1: () => "fd9a6fc279e51830e6dcfff114425a93a87333cce9e041a85543f48c69f21bea",
      bloxd_wasm_replay: () => "9b458f53173693283834334c54eec1452c8b1ab08b5037ab7e0bb63432e448dd",
      bloxd_wasm_recorder: () => "ed4d8434053a4a196614a191a1205d787e6fbd104524fa8ea6471a7ef73a27b8",
      bloxd_wasm_anim: () => "09f46ac75827827d12893959684881e172a509d0a94435ed90fe37d6b26d4e79",
      bloxd_wasm_textures: () => "d8e9d184ecdfe946d645e3db58b025e2ec122932639ce3af04d7ffab2d4b6052",
      bloxd_wasm_shader_pack: () => "ebe393651b15beec8c3cf5761f276cfafe08920002ee98b58dda610998232c77"
    };
    var HO = MO(7561);

    function IO(OO, DO) {
      const MO = Object.prototype.hasOwnProperty.call(SO, OO) ? SO[OO]() : void 0;
      if (void 0 !== MO) return {
        sha256: MO,
        onMismatch: () => {
          (0, HO.l)(OO, DO)
        },
        onReloaded: () => {
          (0, HO.l)(OO, "reload")
        }
      };
      throw new TO.k(`${OO} has no release digest, so this build refuses it`)
    }
  },
  43891: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => QO,
      h: () => LO,
      l: () => aO,
      o: () => kO
    });
    var TO = MO(3344),
      SO = MO(3338),
      HO = MO(43896);
    const IO = new Map;
    let uO = null;

    function kO(OO) {
      const DO = OO.url();
      IO.set(DO.href, {
        url: DO,
        replace: !0 === IO.get(DO.href)?.replace
      })
    }

    function aO(OO) {
      const DO = OO.url();
      (0, HO.j)(DO), IO.set(DO.href, {
        url: DO,
        replace: !0
      })
    }

    function QO() {
      let OO = 0;
      for (const {
          url: DO,
          replace: MO
        }
        of IO.values())(0, HO.i)(DO, MO) && OO++;
      return {
        due: IO.size - OO,
        filledBefore: OO
      }
    }

    function LO() {
      return uO ??= async function() {
        const OO = {
          downloaded: 0,
          failed: 0
        };
        for (const [MO, {
            url: uO,
            replace: kO
          }] of [...IO])
          if ((0, HO.i)(uO, kO)) IO.delete(MO);
          else {
            try {
              await (0, SO.F)(uO, {
                priority: "low",
                cache: kO ? "reload" : "default",
                keep: !1
              })
            } catch (DO) {
              console.warn(`Bloxd wasm: ${MO} didn't download for the HTTP cache: its next load takes its copy again: ${(0,TO.g)(DO)}`), OO.failed++;
              continue
            }
            IO.delete(MO), (0, HO.q)(uO, kO), OO.downloaded++
          } return OO
      }().finally((() => {
        uO = null
      })), uO
    }
  },
  43896: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO,
      i: () => PO,
      j: () => zO,
      m: () => gO,
      q: () => xO
    });
    const TO = "bloxd-wasmDownloaded",
      SO = "bloxd-wasmFilled",
      HO = 12;

    function IO(OO) {
      return OO.pathname.slice(OO.pathname.lastIndexOf("/") + 1)
    }

    function uO(OO) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const DO = JSON.parse(localStorage.getItem(OO) ?? "[]");
        return Array.isArray(DO) ? DO.filter((OO => "string" === typeof OO)) : []
      } catch (DO) {
        return console.warn(`Bloxd wasm: the record ${OO} could not be read: taking it as empty`, DO), null
      }
    }

    function kO(OO, DO, MO) {
      try {
        localStorage.setItem(OO, JSON.stringify(DO.slice(-HO)))
      } catch (TO) {
        console.warn(`Bloxd wasm: ${MO}`, TO)
      }
    }

    function aO(OO, DO) {
      return OO.filter((OO => OO !== DO))
    }

    function QO(OO, DO, MO) {
      const TO = uO(OO);
      null !== TO && kO(OO, [...aO(TO, DO), DO], MO)
    }

    function LO(OO) {
      return function(OO, DO) {
        return uO(OO)?.includes(IO(DO)) ?? !1
      }(TO, OO)
    }

    function gO(OO) {
      QO(TO, IO(OO), `${IO(OO)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function zO(OO) {
      const DO = uO(TO),
        MO = IO(OO);
      !0 === DO?.includes(MO) && kO(TO, aO(DO, MO), `${MO} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function EO(OO, DO) {
      return DO ? `${IO(OO)}#replace` : IO(OO)
    }

    function PO(OO, DO) {
      return uO(SO)?.includes(EO(OO, DO)) ?? !1
    }

    function xO(OO, DO) {
      QO(SO, EO(OO, DO), `${IO(OO)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), gO(OO)
    }
  },
  43887: (OO, DO, MO) => {
    MO.d(DO, {
      g: () => dO,
      d: () => cO,
      i: () => qO,
      j: () => fO
    });
    var TO = MO(3344),
      SO = MO(3338),
      HO = MO(3353),
      IO = MO(43891),
      uO = MO(43896),
      kO = MO(7561);
    const aO = Reflect.apply,
      QO = "undefined" === typeof Worker ? void 0 : Worker,
      LO = QO?.prototype.postMessage,
      gO = QO?.prototype.terminate,
      zO = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      EO = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      PO = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      xO = function() {
        try {
          return (0, kO.f)(QO, "Worker", !0) && (0, kO.f)(LO, "postMessage") && (0, kO.f)(gO, "terminate") && (0, kO.f)(PO, "buffer") && void 0 !== zO && void 0 !== EO
        } catch {
          return !1
        }
      }();
    let XO = !1;

    function pO() {
      return xO && !XO
    }
    class wO {
      worker = null;
      failed = !1;
      constructor() {
        if (pO()) try {
          this.worker = ZO(), aO(zO, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const OO = this.worker;
        if (this.worker = null, null !== OO && this.failed) throw aO(gO, OO, []), new Error("it did not run");
        return OO
      }
      stop() {
        const OO = this.worker;
        this.worker = null, null !== OO && aO(gO, OO, [])
      }
    }
    class CO {
      decoded;
      worker;
      reject;
      constructor(OO, DO, MO, IO, uO) {
        try {
          this.worker = uO?.take() ?? ZO()
        } catch (QO) {
          throw XO = !0, new Error(`The zstd decoder's worker did not start: ${(0,TO.g)(QO)}`)
        }
        const kO = this.worker;
        this.decoded = (0, HO.h)(((DO, HO) => {
          this.reject = HO;
          const uO = (OO, DO) => {
            aO(zO, kO, [OO, DO])
          };
          uO("message", (OO => {
            IO();
            try {
              const HO = aO(EO, OO, []);
              if (!0 === HO) DO();
              else {
                if ("string" === typeof HO) throw HO.startsWith(TO.e) && (XO = !0), new Error(HO);
                MO(HO, aO(SO.p, HO, []))
              }
            } catch (QO) {
              HO(QO)
            }
          })), uO("error", (() => {
            XO = !0, HO(new Error("The zstd decoder's worker did not run"))
          })), uO("messageerror", (() => {
            HO(new Error(`${OO}'s decoder sent a piece that could not be read`))
          }))
        })), (0, SO.T)(this.decoded), aO(LO, kO, [
          [OO, DO]
        ])
      }
      push(OO) {
        aO(LO, this.worker, [OO, [aO(PO, OO, [])]])
      }
      end() {
        aO(LO, this.worker, [null])
      }
      markWorkerFailed() {
        XO = !0
      }
      fail(OO) {
        this.reject(OO), this.terminate()
      }
      terminate() {
        aO(gO, this.worker, [])
      }
    }

    function ZO() {
      if (globalThis.Worker !== QO) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(MO.p + MO.u(97), MO.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const KO = Reflect.apply,
      UO = ArrayBuffer,
      sO = "undefined" === typeof Response ? void 0 : Response,
      AO = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      RO = function() {
        let OO;
        void 0 !== AO && new AO({
          __proto__: null,
          start(DO) {
            const {
              enqueue: MO,
              close: TO,
              error: SO
            } = Object.getPrototypeOf(DO);
            OO = {
              enqueue: MO,
              close: TO,
              error: SO
            }
          }
        }, {
          __proto__: null
        });
        return OO
      }(),
      jO = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== RO && (0, kO.f)(sO, "Response", !0) && (0, kO.f)(AO, "ReadableStream", !0) && (0, kO.f)(RO.enqueue, "enqueue") && (0, kO.f)(RO.close, "close") && (0, kO.f)(RO.error, "error") && (0, kO.f)(SO.X, "body") && (0, kO.f)(SO.L, "getReader") && (0, kO.f)(SO.W, "read")
        } catch {
          return !1
        }
      }();
    async function eO(OO, DO, MO, IO, uO, kO, aO) {
      const QO = new UO(DO),
        {
          controller: LO,
          compiled: gO
        } = function(OO) {
          try {
            let OO;
            const DO = new AO({
                __proto__: null,
                start(DO) {
                  OO = DO
                }
              }, {
                __proto__: null
              }),
              MO = new sO(DO, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: OO,
              compiled: (0, SO.T)((0, SO.x)((0, SO.gb)(MO)))
            }
          } catch (DO) {
            throw new Error(`${OO} could not be streamed into a compile: ${(0,TO.g)(DO)}`)
          }
        }(OO),
        {
          enqueue: zO,
          close: EO,
          error: PO
        } = RO,
        xO = OO => {
          try {
            KO(PO, LO, [OO])
          } catch {}
        };
      let XO = 0;
      const pO = (MO, TO) => {
        if (XO + TO > DO) throw new Error(`${OO} decoded past its module's ${DO} bytes`);
        KO(SO._, new SO.n(QO), [new SO.n(MO), XO]);
        try {
          KO(zO, LO, [new SO.n(QO, XO, TO)])
        } catch {}
        XO += TO
      };
      let wO, ZO;
      try {
        wO = new CO(OO, DO, pO, IO, aO)
      } catch (YO) {
        throw xO(YO), YO
      }
      const jO = OO => {
        wO.fail(OO), void 0 !== ZO && yO(ZO)
      };
      let eO = !1;
      MO.addEventListener("abort", (() => {
        eO && wO.markWorkerFailed(), jO(new Error(`${OO} stalled`))
      }), {
        once: !0
      }), (0, HO.r)(gO, (() => {}), jO);
      try {
        let kO;
        try {
          kO = await fetch(OO, {
            signal: MO
          })
        } catch (YO) {
          throw new Error(`Fetching ${OO} failed: ${(0,TO.g)(YO)}`)
        }
        const {
          ok: aO,
          status: QO,
          body: LO
        } = function(OO, DO) {
          try {
            const {
              ok: OO,
              status: MO
            } = DO;
            return {
              ok: OO,
              status: MO,
              body: KO(SO.X, DO, [])
            }
          } catch {
            throw new Error(`${OO} came in a response a page script made`)
          }
        }(OO, kO);
        if (!aO) throw new Error(`Fetching ${OO} failed: HTTP ${QO}`);
        IO();
        const gO = KO(SO.L, LO, []);
        ZO = gO;
        const zO = () => {
          yO(gO)
        };
        for ((0, HO.r)(wO.decoded, zO, zO);;) {
          let DO;
          try {
            DO = await KO(SO.W, gO, [])
          } catch (YO) {
            throw new Error(`Downloading ${OO} failed: ${(0,TO.g)(YO)}`)
          }
          if (DO.done) break;
          IO(), wO.push(DO.value)
        }
        if (eO = !0, wO.end(), await wO.decoded, uO(), XO !== DO) throw new Error(`${OO} ended before its module did`)
      } catch (YO) {
        throw xO(YO), jO(YO), YO
      }
      wO.terminate();
      try {
        KO(EO, LO, [])
      } catch {}
      const iO = await gO;
      return void 0 !== kO && await (0, SO.t)(OO, new SO.n(QO), {
        sha256: kO.sha256,
        onMismatch: () => {}
      }), iO
    }

    function yO(OO) {
      try {
        (0, SO.T)(OO.cancel())
      } catch {}
    }
    const iO = ".zst.bin",
      YO = 1e3;
    let WO = !1;

    function fO() {
      WO = !0
    }
    let NO = null;

    function lO(OO) {
      return NO ??= function() {
        const OO = new Map,
          DO = "bloxd_wasm_webgpu:6122630,bloxd_wasm_webgl:6594386,bloxd_wasm_webgl1:5305896,bloxd_wasm_workers:222745,bloxd_wasm_models:479530,bloxd_wasm_client:3889548";
        for (const MO of DO?.split(",") ?? []) {
          const [DO = "", TO] = MO.split(":"), SO = Number(TO);
          Number.isInteger(SO) && SO > 0 && OO.set(DO, SO)
        }
        return OO
      }(), NO.get(OO)
    }
    async function dO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kO = lO(OO.name);
      if (void 0 === kO) return rO(await cO(OO, DO, MO), "cold-wasm");
      const aO = jO && !WO ? new wO : null;
      let QO;
      try {
        if ((0, uO.e)(OO.url()) && await async function(OO) {
            const DO = new AbortController;
            let MO;
            const TO = (0, HO.h)((OO => {
              MO = setTimeout((() => {
                DO.abort(), OO(null)
              }), YO)
            }));
            try {
              const MO = fetch(OO.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: DO.signal
                }),
                IO = await (0, HO.p)([MO, TO]);
              return !!IO?.ok && ((0, SO.T)(IO.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(MO)
            }
          }(OO.url())) return aO?.stop(), await async function(OO, DO, MO, SO) {
          let HO = !1;
          const uO = MO && {
            sha256: MO.sha256,
            onMismatch: () => {
              HO = !0
            }
          };
          try {
            return rO(await cO(OO, uO, {
              ...SO,
              reloadOnMismatch: !1
            }), "warm")
          } catch (kO) {
            const uO = await JO(OO, DO, MO, null);
            if (null === uO) {
              if (!HO) throw kO;
              console.warn(`${(0,TO.g)(kO)}: downloading it again past the HTTP cache`);
              const DO = await cO(OO, MO, {
                ...SO,
                reload: !0
              });
              return MO?.onReloaded?.(), rO(DO, "warm-reloaded")
            }
            return console.warn(`${OO.url().href} from the HTTP cache failed: ${(0,TO.g)(kO)}: loaded its copy instead`), (0, IO.l)(OO), rO(uO, HO ? "warm-refused" : "warm-broken")
          }
        }(OO, kO, DO, MO);
        QO = await JO(OO, kO, DO, aO)
      } finally {
        aO?.stop()
      }
      return null !== QO ? ((0, IO.o)(OO), rO(QO, "cold-worker")) : rO(await cO(OO, DO, MO), "cold-wasm")
    }
    async function qO(OO) {
      const DO = OO.url(),
        MO = void 0 !== lO(OO.name);
      MO && (0, uO.e)(DO) || await (0, SO.F)((MO ? hO(OO) : null) ?? DO, {
        priority: "low",
        keep: !1
      })
    }

    function hO(OO) {
      return !WO && jO && pO() ? `${OO.url().href}${iO}` : null
    }

    function rO(OO, DO) {
      return {
        __proto__: null,
        module: OO,
        path: DO
      }
    }

    function cO(OO, DO, MO) {
      return void 0 === lO(OO.name) ? (0, SO.C)(OO.url(), DO, MO) : (0, SO.C)(OO.url(), DO, {
        ...MO,
        hideThen: !0,
        onDownloaded: () => {
          (0, uO.m)(OO.url()), MO.onDownloaded?.()
        }
      })
    }
    async function JO(OO, DO, MO, HO) {
      const IO = hO(OO);
      if (null === IO) return null;
      try {
        return await (0, SO.cb)(IO, ((OO, TO, SO) => eO(IO, DO, OO, TO, SO, MO, HO)))
      } catch (uO) {
        return console.warn(`${(0,TO.g)(uO)}: loading ${OO.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);