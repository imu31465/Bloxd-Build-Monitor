export const id = 178;
export const ids = [178];
export const modules = {
  42917: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      d: () => BO
    });
    var kO = EO(40452),
      LO = EO(42921),
      zO = EO(5562),
      nO = EO(2908);

    function dO() {
      (0, nO.h)() && (0, kO.j)()
    }

    function BO() {
      (0, zO.i)() && (0, LO.p)()
    }
  },
  42939: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => HO,
      d: () => QO
    });
    var kO = EO(42943),
      LO = EO(42899),
      zO = EO(6368),
      nO = EO(910),
      dO = EO(40693),
      BO = EO(42917);
    async function HO(OO, yO) {
      return await Promise.all([(0, zO.i)(void 0, !0), (0, nO.l)()]), (0, BO.c)(), (0, BO.d)(), (0, kO.m)(OO, LO.g, {
        ...yO,
        memoryMaximumBytes: (0, dO.l)()
      })
    }
    async function QO() {
      return await (0, zO.i)(void 0, !0), (0, kO.q)((0, dO.l)())
    }
  },
  42912: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/bloxd_wasm_models_bg.1301c5036f1e5b3351fe.wasm"
  },
  42908: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/bloxd_wasm_workers_bg.a92e78445250d55569d9.wasm"
  },
  42943: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => DO,
      d: () => cO,
      f: () => ZO,
      h: () => wO,
      i: () => fO,
      m: () => bO,
      o: () => UO,
      q: () => KO
    });
    var kO = EO(3171),
      LO = EO(3185),
      zO = EO(40452),
      nO = EO(9171),
      dO = EO(7087),
      BO = EO(42921);
    let HO = null,
      QO = !1;
    const hO = new Map,
      VO = new Map;
    let tO = null;

    function gO(OO) {
      const yO = yO => OO.filter((OO => hO.get(OO)?.state === yO)).length,
        EO = yO("compiled");
      return EO > 0 && EO === OO.length ? "compiled" : EO + yO("compiling") > 0 ? "compiling" : "none"
    }

    function wO() {
      return tO ?? gO([...hO.keys()])
    }

    function bO(OO, yO, EO) {
      if (null === HO) HO = FO(OO, yO, EO?.memoryMaximumBytes);
      else if (function(OO, yO, EO) {
          yO !== OO.build ? console.warn(`Bloxd wasm: ${yO.name} was asked for after ${OO.build.name} started loading, which this thread keeps`) : EO.name !== OO.workers.name && console.warn(`Bloxd wasm: ${EO.name} was asked for workers after ${OO.workers.name}, which this thread keeps`)
        }(HO, OO, yO), HO.recycled && null !== HO.hh.compiled) return HO = RO(HO.build, HO.workers, HO.hh.compiled, EO?.memoryMaximumBytes ?? HO.memoryMaximumBytes), HO.loaded;
      return EO?.reloadFailedDownload && !QO && (0, kO.eb)() && (QO = !0, HO = FO(HO.build, HO.workers, HO.memoryMaximumBytes)), HO.loaded
    }

    function DO() {
      return null !== HO && !HO.recycled && null !== HO.hh.compiled && "ready" === (0, kO.B)() && (0, kO.l)() === HO.build && "function" === typeof HO.build.bindings.GV
    }

    function UO() {
      return !(null === HO || !DO()) && (HO.build.bindings.GV(), (0, kO.ib)(), VO.clear(), HO = {
        ...HO,
        loaded: (0, LO.m)((OO => {
          OO(!1)
        })),
        recycled: !0
      }, !0)
    }

    function RO(OO, yO, EO, LO) {
      const zO = (0, kO.H)((() => ((0, dO.q)(), VO.clear(), VO.set(OO.name, {
        path: "hh",
        ms: 0
      }), VO.set(yO.name, {
        path: "hh",
        ms: 0
      }), Promise.resolve(EO))), OO, LO);
      return {
        build: OO,
        workers: yO,
        memoryMaximumBytes: LO,
        loaded: zO,
        hh: {
          compiled: EO
        },
        recycled: !1
      }
    }

    function KO(OO) {
      if (null === HO) return (0, LO.m)((OO => {
        OO(!1)
      }));
      if (!HO.recycled && (0, kO.ab)()) {
        const {
          build: yO,
          workers: EO,
          hh: kO
        } = HO, LO = OO ?? HO.memoryMaximumBytes;
        HO = null === kO.compiled ? FO(yO, EO, LO) : RO(yO, EO, kO.compiled, LO)
      }
      return HO.loaded
    }

    function cO(OO, yO) {
      if (null !== HO) return (0, LO.i)([]);
      const EO = OO.filter((OO => !hO.has(OO.name))).map((OO => {
        const EO = new AbortController,
          kO = () => {
            dO.downloaded = !1, null !== HO && EO.abort()
          },
          dO = {
            compiled: (0, zO.c)((() => (0, BO.e)(OO, (0, nO.e)(OO.name, "ahead"), {
              priority: yO,
              xy: EO.signal,
              onDownloaded: () => {
                dO.downloaded = !0
              },
              onRefetch: kO,
              retries: {
                onRetry: kO
              }
            }))),
            cancel: EO,
            downloaded: !1,
            state: "compiling"
          };
        return hO.set(OO.name, dO), (0, LO.m)((yO => {
          (0, LO.s)(dO.compiled, (() => {
            dO.downloaded = !0, dO.state = "compiled", yO()
          }), (kO => {
            dO.state = "failed", EO.signal.aborted || console.warn(`Bloxd wasm: ${OO.name}'s compile ahead of the load failed: the load compiles it afresh`, kO), yO()
          }))
        }))
      }));
      return (0, LO.i)(EO)
    }

    function FO(OO, yO, EO) {
      tO ??= gO(yO.name === OO.name ? [OO.name] : [OO.name, yO.name]);
      const zO = {
          compiled: null
        },
        nO = (0, kO.H)((async () => {
          (0, dO.q)(), VO.clear();
          const EO = GO(OO),
            kO = yO.name === OO.name ? EO : GO(yO);
          for (const {
              cancel: OO
            }
            of hO.values()) OO.abort();
          hO.clear(), await (0, LO.i)([EO, kO]);
          const nO = await EO,
            BO = await kO;
          return (0, dO.q)(), zO.compiled = {
            module: nO,
            workerModule: BO
          }, zO.compiled
        }), OO, EO);
      return {
        build: OO,
        workers: yO,
        memoryMaximumBytes: EO,
        loaded: nO,
        hh: zO,
        recycled: !1
      }
    }

    function fO(OO) {
      return VO.get(OO)
    }

    function GO(OO) {
      let yO = performance.now();
      const EO = hO.get(OO.name);
      hO.delete(OO.name);
      const kO = !0 === EO?.downloaded ? EO : void 0;
      return void 0 !== EO && void 0 === kO && EO.cancel.abort(), (0, LO.m)(((EO, nO) => {
        const dO = (kO, LO) => {
            VO.set(OO.name, {
              path: LO,
              ms: performance.now() - yO
            }), EO(kO)
          },
          BO = () => {
            (0, LO.s)(vO(OO, "load", {}, (() => {
              (0, zO.i)() && (yO = performance.now())
            })), (OO => {
              let {
                module: yO,
                path: EO
              } = OO;
              dO(yO, EO)
            }), nO)
          };
        void 0 === kO ? BO() : (0, LO.s)(kO.compiled, (OO => {
          dO(OO, "ahead")
        }), BO)
      }))
    }
    async function ZO(OO, yO) {
      const {
        module: EO
      } = await vO(OO, "optional", {
        retries: yO
      });
      return EO
    }
    async function vO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kO = arguments.length > 3 ? arguments[3] : void 0;
      const LO = () => (kO?.(), (0, BO.i)(OO, (0, nO.e)(OO.name, yO), EO));
      return await ("optional" === yO ? (0, zO.f)(LO) : (0, zO.c)(LO))
    }
  },
  42899: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      g: () => kO
    });
    const kO = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new EO.U(EO(42908))
      }
    };
    const LO = {
      name: "bloxd_wasm_models",
      url: function() {
        return new EO.U(EO(42912))
      }
    }
  },
  40452: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      f: () => HO,
      i: () => QO,
      j: () => zO
    });
    var kO = EO(3185);
    let LO = null;

    function zO() {
      if (null === LO) {
        const OO = (0, kO.m)((OO => {
          OO()
        }));
        LO = {
          core: OO,
          optional: OO
        }
      }
    }

    function nO(OO) {
      return (0, kO.m)((yO => {
        const EO = () => {
          yO()
        };
        (0, kO.s)(OO, EO, EO)
      }))
    }

    function dO(OO, yO) {
      return (0, kO.m)(((EO, LO) => {
        const zO = () => {
          let OO;
          try {
            OO = yO()
          } catch (zO) {
            return void LO(zO)
          }(0, kO.s)(OO, EO, LO)
        };
        (0, kO.s)(OO, zO, zO)
      }))
    }

    function BO(OO) {
      if (null === LO) return OO();
      const yO = dO(LO.core, OO);
      return LO.core = nO(yO), yO
    }

    function HO(OO) {
      if (null === LO) return OO();
      const yO = LO.optional,
        EO = dO((0, kO.m)((OO => {
          const EO = () => {
              OO()
            },
            zO = () => {
              (0, kO.s)((0, kO.m)((OO => {
                const yO = () => {
                  const EO = LO?.core;
                  if (void 0 === EO) return void OO();
                  const zO = () => {
                    LO?.core === EO ? OO() : yO()
                  };
                  (0, kO.s)(EO, zO, zO)
                };
                yO()
              })), EO, EO)
            };
          (0, kO.s)(yO, zO, zO)
        })), OO);
      return LO.optional = nO(EO), EO
    }

    function QO() {
      return null !== LO
    }
  },
  9171: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(3174);
    const LO = {
      bloxd_wasm: () => "0becbf2fcab4ae63aa95d6d1122e0ddde2d2ba09f9cb84769171a6ef53ebdb5c",
      bloxd_wasm_client: () => "afbca679ee0214b0077dbcc6278411a149f6b40ee1b08dee53938468278cec54",
      bloxd_wasm_workers: () => "78e1798ff8cad3c813c01d2e763ae3692b37819667193fb6e257a27f1089b18c",
      bloxd_wasm_models: () => "670b7b6356431cb55a7a2899bff1dd38d2bf2fd1528b40a6fc115b547c907756",
      bloxd_wasm_webgpu: () => "d9b6d09288632d08d3b9a56c6f72ab04f17a564ae7b5729b39d5e6c57f0f59e3",
      bloxd_wasm_webgl: () => "ffc161399f28fdafd5943f28d1ee9a378a96906ec3db9b2b4fcff1401e7e3aae",
      bloxd_wasm_webgl1: () => "82a12ac5223486bc910e2764ade1716a96fc6a7e420df92058afd5346c2fcadf",
      bloxd_wasm_replay: () => "ec8463b448f1dfc6d202335a885c8a49858a1e449d28f65607741b5027920591",
      bloxd_wasm_recorder: () => "cc263febe8934e870025af424f4636ca3b97b51a78e5ff0a4d722aaf7db3efeb",
      bloxd_wasm_anim: () => "effcbe7a2d441157c9ad69a25bda4362ce049c6058e53a88af1406e1ec266d2e",
      bloxd_wasm_textures: () => "88cf31f4fa68d99e014fa5879a4910116feb71b2cac9ecce4a7249a1205a613a",
      bloxd_wasm_shader_pack: () => "893ed599ab4147cad29fbee47cf87a35de0b80b85876ee423d110f6fbdefc785"
    };
    var zO = EO(7087);

    function nO(OO, yO) {
      const EO = Object.prototype.hasOwnProperty.call(LO, OO) ? LO[OO]() : void 0;
      if (void 0 !== EO) return {
        sha256: EO,
        onMismatch: () => {
          (0, zO.n)(OO, yO)
        },
        onReloaded: () => {
          (0, zO.n)(OO, "reload")
        }
      };
      throw new kO.k(`${OO} has no release digest, so this build refuses it`)
    }
  },
  42927: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO,
      h: () => hO,
      l: () => HO,
      n: () => BO
    });
    var kO = EO(3181),
      LO = EO(3174),
      zO = EO(42934);
    const nO = new Map;
    let dO = null;

    function BO(OO) {
      const yO = OO.url();
      nO.set(yO.href, {
        url: yO,
        replace: !0 === nO.get(yO.href)?.replace
      })
    }

    function HO(OO) {
      const yO = OO.url();
      (0, zO.k)(yO), nO.set(yO.href, {
        url: yO,
        replace: !0
      })
    }

    function QO() {
      let OO = 0;
      for (const {
          url: yO,
          replace: EO
        }
        of nO.values())(0, zO.i)(yO, EO) && OO++;
      return {
        due: nO.size - OO,
        filledBefore: OO
      }
    }

    function hO() {
      return dO ??= async function() {
        const OO = {
          downloaded: 0,
          failed: 0
        };
        for (const [EO, {
            url: dO,
            replace: BO
          }] of [...nO])
          if ((0, zO.i)(dO, BO)) nO.delete(EO);
          else {
            try {
              await (0, LO.z)(dO, {
                priority: "low",
                cache: BO ? "reload" : "default",
                keep: !1
              })
            } catch (yO) {
              console.warn(`Bloxd wasm: ${EO} didn't download for the HTTP cache: its next load takes its copy again: ${(0,kO.d)(yO)}`), OO.failed++;
              continue
            }
            nO.delete(EO), (0, zO.o)(dO, BO), OO.downloaded++
          } return OO
      }().finally((() => {
        dO = null
      })), dO
    }
  },
  42934: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => hO,
      i: () => wO,
      k: () => tO,
      n: () => VO,
      o: () => bO
    });
    const kO = "bloxd-wasmDownloaded",
      LO = "bloxd-wasmFilled",
      zO = 12;

    function nO(OO) {
      return OO.pathname.slice(OO.pathname.lastIndexOf("/") + 1)
    }

    function dO(OO) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const yO = JSON.parse(localStorage.getItem(OO) ?? "[]");
        return Array.isArray(yO) ? yO.filter((OO => "string" === typeof OO)) : []
      } catch (yO) {
        return console.warn(`Bloxd wasm: the record ${OO} could not be read: taking it as empty`, yO), null
      }
    }

    function BO(OO, yO, EO) {
      try {
        localStorage.setItem(OO, JSON.stringify(yO.slice(-zO)))
      } catch (kO) {
        console.warn(`Bloxd wasm: ${EO}`, kO)
      }
    }

    function HO(OO, yO) {
      return OO.filter((OO => OO !== yO))
    }

    function QO(OO, yO, EO) {
      const kO = dO(OO);
      null !== kO && BO(OO, [...HO(kO, yO), yO], EO)
    }

    function hO(OO) {
      return function(OO, yO) {
        return dO(OO)?.includes(nO(yO)) ?? !1
      }(kO, OO)
    }

    function VO(OO) {
      QO(kO, nO(OO), `${nO(OO)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function tO(OO) {
      const yO = dO(kO),
        EO = nO(OO);
      !0 === yO?.includes(EO) && BO(kO, HO(yO, EO), `${EO} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function gO(OO, yO) {
      return yO ? `${nO(OO)}#replace` : nO(OO)
    }

    function wO(OO, yO) {
      return dO(LO)?.includes(gO(OO, yO)) ?? !1
    }

    function bO(OO, yO) {
      QO(LO, gO(OO, yO), `${nO(OO)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), VO(OO)
    }
  },
  42921: (OO, yO, EO) => {
    EO.d(yO, {
      i: () => uO,
      e: () => IO,
      l: () => qO,
      p: () => iO
    });
    var kO = EO(3181),
      LO = EO(3174),
      zO = EO(3185),
      nO = EO(42927),
      dO = EO(42934),
      BO = EO(7087);
    const HO = Reflect.apply,
      QO = "undefined" === typeof Worker ? void 0 : Worker,
      hO = QO?.prototype.postMessage,
      VO = QO?.prototype.terminate,
      tO = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      gO = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      wO = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      bO = function() {
        try {
          return (0, BO.f)(QO, "Worker", !0) && (0, BO.f)(hO, "postMessage") && (0, BO.f)(VO, "terminate") && (0, BO.f)(wO, "buffer") && void 0 !== tO && void 0 !== gO
        } catch {
          return !1
        }
      }();
    let DO = !1;

    function UO() {
      return bO && !DO
    }
    class RO {
      worker = null;
      failed = !1;
      constructor() {
        if (UO()) try {
          this.worker = cO(), HO(tO, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const OO = this.worker;
        if (this.worker = null, null !== OO && this.failed) throw HO(VO, OO, []), new Error("it did not run");
        return OO
      }
      stop() {
        const OO = this.worker;
        this.worker = null, null !== OO && HO(VO, OO, [])
      }
    }
    class KO {
      decoded;
      worker;
      reject;
      constructor(OO, yO, EO, nO, dO) {
        try {
          this.worker = dO?.take() ?? cO()
        } catch (QO) {
          throw DO = !0, new Error(`The zstd decoder's worker did not start: ${(0,kO.d)(QO)}`)
        }
        const BO = this.worker;
        this.decoded = (0, zO.m)(((yO, zO) => {
          this.reject = zO;
          const dO = (OO, yO) => {
            HO(tO, BO, [OO, yO])
          };
          dO("message", (OO => {
            nO();
            try {
              const zO = HO(gO, OO, []);
              if (!0 === zO) yO();
              else {
                if ("string" === typeof zO) throw zO.startsWith(kO.b) && (DO = !0), new Error(zO);
                EO(zO, HO(LO.s, zO, []))
              }
            } catch (QO) {
              zO(QO)
            }
          })), dO("error", (() => {
            DO = !0, zO(new Error("The zstd decoder's worker did not run"))
          })), dO("messageerror", (() => {
            zO(new Error(`${OO}'s decoder sent a piece that could not be read`))
          }))
        })), (0, LO.K)(this.decoded), HO(hO, BO, [
          [OO, yO]
        ])
      }
      push(OO) {
        HO(hO, this.worker, [OO, [HO(wO, OO, [])]])
      }
      end() {
        HO(hO, this.worker, [null])
      }
      markWorkerFailed() {
        DO = !0
      }
      fail(OO) {
        this.reject(OO), this.terminate()
      }
      terminate() {
        HO(VO, this.worker, [])
      }
    }

    function cO() {
      if (globalThis.Worker !== QO) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(EO.p + EO.u(92), EO.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const FO = Reflect.apply,
      fO = ArrayBuffer,
      GO = "undefined" === typeof Response ? void 0 : Response,
      ZO = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      vO = function() {
        let OO;
        void 0 !== ZO && new ZO({
          __proto__: null,
          start(yO) {
            const {
              enqueue: EO,
              close: kO,
              error: LO
            } = Object.getPrototypeOf(yO);
            OO = {
              enqueue: EO,
              close: kO,
              error: LO
            }
          }
        }, {
          __proto__: null
        });
        return OO
      }(),
      JO = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== vO && (0, BO.f)(GO, "Response", !0) && (0, BO.f)(ZO, "ReadableStream", !0) && (0, BO.f)(vO.enqueue, "enqueue") && (0, BO.f)(vO.close, "close") && (0, BO.f)(vO.error, "error") && (0, BO.f)(LO.P, "body") && (0, BO.f)(LO.C, "getReader") && (0, BO.f)(LO.L, "read")
        } catch {
          return !1
        }
      }();
    async function pO(OO, yO, EO, nO, dO, BO, HO) {
      const QO = new fO(yO),
        {
          controller: hO,
          compiled: VO
        } = function(OO) {
          try {
            let OO;
            const yO = new ZO({
                __proto__: null,
                start(yO) {
                  OO = yO
                }
              }, {
                __proto__: null
              }),
              EO = new GO(yO, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: OO,
              compiled: (0, LO.K)((0, LO.v)((0, LO._)(EO)))
            }
          } catch (yO) {
            throw new Error(`${OO} could not be streamed into a compile: ${(0,kO.d)(yO)}`)
          }
        }(OO),
        {
          enqueue: tO,
          close: gO,
          error: wO
        } = vO,
        bO = OO => {
          try {
            FO(wO, hO, [OO])
          } catch {}
        };
      let DO = 0;
      const UO = (EO, kO) => {
        if (DO + kO > yO) throw new Error(`${OO} decoded past its module's ${yO} bytes`);
        FO(LO.T, new LO.m(QO), [new LO.m(EO), DO]);
        try {
          FO(tO, hO, [new LO.m(QO, DO, kO)])
        } catch {}
        DO += kO
      };
      let RO, cO;
      try {
        RO = new KO(OO, yO, UO, nO, HO)
      } catch (sO) {
        throw bO(sO), sO
      }
      const JO = OO => {
        RO.fail(OO), void 0 !== cO && mO(cO)
      };
      let pO = !1;
      EO.addEventListener("abort", (() => {
        pO && RO.markWorkerFailed(), JO(new Error(`${OO} stalled`))
      }), {
        once: !0
      }), (0, zO.s)(VO, (() => {}), JO);
      try {
        let BO;
        try {
          BO = await fetch(OO, {
            signal: EO
          })
        } catch (sO) {
          throw new Error(`Fetching ${OO} failed: ${(0,kO.d)(sO)}`)
        }
        const {
          ok: HO,
          status: QO,
          body: hO
        } = function(OO, yO) {
          try {
            const {
              ok: OO,
              status: EO
            } = yO;
            return {
              ok: OO,
              status: EO,
              body: FO(LO.P, yO, [])
            }
          } catch {
            throw new Error(`${OO} came in a response a page script made`)
          }
        }(OO, BO);
        if (!HO) throw new Error(`Fetching ${OO} failed: HTTP ${QO}`);
        nO();
        const VO = FO(LO.C, hO, []);
        cO = VO;
        const tO = () => {
          mO(VO)
        };
        for ((0, zO.s)(RO.decoded, tO, tO);;) {
          let yO;
          try {
            yO = await FO(LO.L, VO, [])
          } catch (sO) {
            throw new Error(`Downloading ${OO} failed: ${(0,kO.d)(sO)}`)
          }
          if (yO.done) break;
          nO(), RO.push(yO.value)
        }
        if (pO = !0, RO.end(), await RO.decoded, dO(), DO !== yO) throw new Error(`${OO} ended before its module did`)
      } catch (sO) {
        throw bO(sO), JO(sO), sO
      }
      RO.terminate();
      try {
        FO(gO, hO, [])
      } catch {}
      const jO = await VO;
      return void 0 !== BO && await (0, LO.u)(OO, new LO.m(QO), {
        sha256: BO.sha256,
        onMismatch: () => {}
      }), jO
    }

    function mO(OO) {
      try {
        (0, LO.K)(OO.cancel())
      } catch {}
    }
    const jO = ".zst.bin",
      sO = 1e3;
    let oO = !1;

    function iO() {
      oO = !0
    }
    let lO = null;

    function TO(OO) {
      return lO ??= function() {
        const OO = new Map,
          yO = "bloxd_wasm_webgpu:6038716,bloxd_wasm_webgl:6406588,bloxd_wasm_webgl1:5250949,bloxd_wasm_workers:222745,bloxd_wasm_models:479530,bloxd_wasm_client:3865244";
        for (const EO of yO?.split(",") ?? []) {
          const [yO = "", kO] = EO.split(":"), LO = Number(kO);
          Number.isInteger(LO) && LO > 0 && OO.set(yO, LO)
        }
        return OO
      }(), lO.get(OO)
    }
    async function uO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const BO = TO(OO.name);
      if (void 0 === BO) return NO(await IO(OO, yO, EO), "cold-wasm");
      const HO = JO && !oO ? new RO : null;
      let QO;
      try {
        if ((0, dO.e)(OO.url()) && await async function(OO) {
            const yO = new AbortController;
            let EO;
            const kO = (0, zO.m)((OO => {
              EO = setTimeout((() => {
                yO.abort(), OO(null)
              }), sO)
            }));
            try {
              const EO = fetch(OO.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: yO.signal
                }),
                nO = await (0, zO.q)([EO, kO]);
              return !!nO?.ok && ((0, LO.K)(nO.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(EO)
            }
          }(OO.url())) return HO?.stop(), await async function(OO, yO, EO, LO) {
          let zO = !1;
          const dO = EO && {
            sha256: EO.sha256,
            onMismatch: () => {
              zO = !0
            }
          };
          try {
            return NO(await IO(OO, dO, {
              ...LO,
              reloadOnMismatch: !1
            }), "warm")
          } catch (BO) {
            const dO = await YO(OO, yO, EO, null);
            if (null === dO) {
              if (!zO) throw BO;
              console.warn(`${(0,kO.d)(BO)}: downloading it again past the HTTP cache`);
              const yO = await IO(OO, EO, {
                ...LO,
                reload: !0
              });
              return EO?.onReloaded?.(), NO(yO, "warm-reloaded")
            }
            return console.warn(`${OO.url().href} from the HTTP cache failed: ${(0,kO.d)(BO)}: loaded its copy instead`), (0, nO.l)(OO), NO(dO, zO ? "warm-refused" : "warm-broken")
          }
        }(OO, BO, yO, EO);
        QO = await YO(OO, BO, yO, HO)
      } finally {
        HO?.stop()
      }
      return null !== QO ? ((0, nO.n)(OO), NO(QO, "cold-worker")) : NO(await IO(OO, yO, EO), "cold-wasm")
    }
    async function qO(OO) {
      const yO = OO.url(),
        EO = void 0 !== TO(OO.name);
      EO && (0, dO.e)(yO) || await (0, LO.z)((EO ? xO(OO) : null) ?? yO, {
        priority: "low",
        keep: !1
      })
    }

    function xO(OO) {
      return !oO && JO && UO() ? `${OO.url().href}${jO}` : null
    }

    function NO(OO, yO) {
      return {
        __proto__: null,
        module: OO,
        path: yO
      }
    }

    function IO(OO, yO, EO) {
      return void 0 === TO(OO.name) ? (0, LO.x)(OO.url(), yO, EO) : (0, LO.x)(OO.url(), yO, {
        ...EO,
        hideThen: !0,
        onDownloaded: () => {
          (0, dO.n)(OO.url()), EO.onDownloaded?.()
        }
      })
    }
    async function YO(OO, yO, EO, zO) {
      const nO = xO(OO);
      if (null === nO) return null;
      try {
        return await (0, LO.X)(nO, ((OO, kO, LO) => pO(nO, yO, OO, kO, LO, EO, zO)))
      } catch (dO) {
        return console.warn(`${(0,kO.d)(dO)}: loading ${OO.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);