export const id = 178;
export const ids = [178];
export const modules = {
  43234: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => BY,
      f: () => VY
    });
    var lY = bY(40813),
      HY = bY(43240),
      vY = bY(5678),
      qY = bY(2993);

    function BY() {
      (0, qY.h)() && (0, lY.k)()
    }

    function VY() {
      (0, vY.i)() && (0, HY.m)()
    }
  },
  43257: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY,
      f: () => pY
    });
    var lY = bY(43262),
      HY = bY(43219),
      vY = bY(6546),
      qY = bY(1021),
      BY = bY(41041),
      VY = bY(43234);
    async function yY(YY, QY) {
      return await Promise.all([(0, vY.i)(void 0, !0), (0, qY.k)()]), (0, VY.d)(), (0, VY.f)(), (0, lY.r)(YY, HY.f, {
        ...QY,
        memoryMaximumBytes: (0, BY.n)()
      })
    }
    async function pY() {
      return await (0, vY.i)(void 0, !0), (0, lY.v)((0, BY.n)())
    }
  },
  43231: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/bloxd_wasm_models_bg.5e6b2b6aba2e30e4b982.wasm"
  },
  43226: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/bloxd_wasm_workers_bg.d15423f479801d32c7e5.wasm"
  },
  43262: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => KY,
      f: () => AY,
      i: () => rY,
      k: () => FY,
      o: () => mY,
      r: () => xY,
      t: () => eY,
      v: () => GY
    });
    var lY = bY(3224),
      HY = bY(3242),
      vY = bY(40813),
      qY = bY(9438),
      BY = bY(7289),
      VY = bY(43240);
    let yY = null,
      pY = !1;
    const ZY = new Map,
      fY = new Map;
    let CY = null;

    function oY(YY) {
      const QY = QY => YY.filter((YY => ZY.get(YY)?.state === QY)).length,
        bY = QY("compiled");
      return bY > 0 && bY === YY.length ? "compiled" : bY + QY("compiling") > 0 ? "compiling" : "none"
    }

    function FY() {
      return CY ?? oY([...ZY.keys()])
    }

    function xY(YY, QY, bY) {
      if (null === yY) yY = LY(YY, QY, bY?.memoryMaximumBytes);
      else if (function(YY, QY, bY) {
          QY !== YY.build ? console.warn(`Bloxd wasm: ${QY.name} was asked for after ${YY.build.name} started loading, which this thread keeps`) : bY.name !== YY.workers.name && console.warn(`Bloxd wasm: ${bY.name} was asked for workers after ${YY.workers.name}, which this thread keeps`)
        }(yY, YY, QY), yY.recycled && null !== yY.kp.compiled) return yY = DY(yY.build, yY.workers, yY.kp.compiled, bY?.memoryMaximumBytes ?? yY.memoryMaximumBytes), yY.loaded;
      return bY?.reloadFailedDownload && !pY && (0, lY.X)() && (pY = !0, yY = LY(yY.build, yY.workers, yY.memoryMaximumBytes)), yY.loaded
    }

    function KY() {
      return null !== yY && !yY.recycled && null !== yY.kp.compiled && "ready" === (0, lY.r)() && (0, lY.g)() === yY.build && "function" === typeof yY.build.bindings.Ff
    }

    function eY() {
      return !(null === yY || !KY()) && (yY.build.bindings.Ff(), (0, lY.Y)(), fY.clear(), yY = {
        ...yY,
        loaded: (0, HY.h)((YY => {
          YY(!1)
        })),
        recycled: !0
      }, !0)
    }

    function DY(YY, QY, bY, HY) {
      const vY = (0, lY.B)((() => ((0, BY.o)(), fY.clear(), fY.set(YY.name, {
        path: "kp",
        ms: 0
      }), fY.set(QY.name, {
        path: "kp",
        ms: 0
      }), Promise.resolve(bY))), YY, HY);
      return {
        build: YY,
        workers: QY,
        memoryMaximumBytes: HY,
        loaded: vY,
        kp: {
          compiled: bY
        },
        recycled: !1
      }
    }

    function GY(YY) {
      if (null === yY) return (0, HY.h)((YY => {
        YY(!1)
      }));
      if (!yY.recycled && (0, lY.U)()) {
        const {
          build: QY,
          workers: bY,
          kp: lY
        } = yY, HY = YY ?? yY.memoryMaximumBytes;
        yY = null === lY.compiled ? LY(QY, bY, HY) : DY(QY, bY, lY.compiled, HY)
      }
      return yY.loaded
    }

    function AY(YY, QY) {
      if (null !== yY) return (0, HY.f)([]);
      const bY = YY.filter((YY => !ZY.has(YY.name))).map((YY => {
        const bY = new AbortController,
          lY = () => {
            BY.downloaded = !1, null !== yY && bY.abort()
          },
          BY = {
            compiled: (0, vY.e)((() => (0, VY.e)(YY, (0, qY.c)(YY.name, "ahead"), {
              priority: QY,
              iQ: bY.signal,
              onDownloaded: () => {
                BY.downloaded = !0
              },
              onRefetch: lY,
              retries: {
                onRetry: lY
              }
            }))),
            cancel: bY,
            downloaded: !1,
            state: "compiling"
          };
        return ZY.set(YY.name, BY), (0, HY.h)((QY => {
          (0, HY.t)(BY.compiled, (() => {
            BY.downloaded = !0, BY.state = "compiled", QY()
          }), (lY => {
            BY.state = "failed", bY.signal.aborted || console.warn(`Bloxd wasm: ${YY.name}'s compile ahead of the load failed: the load compiles it afresh`, lY), QY()
          }))
        }))
      }));
      return (0, HY.f)(bY)
    }

    function LY(YY, QY, bY) {
      CY ??= oY(QY.name === YY.name ? [YY.name] : [YY.name, QY.name]);
      const vY = {
          compiled: null
        },
        qY = (0, lY.B)((async () => {
          (0, BY.o)(), fY.clear();
          const bY = PY(YY),
            lY = QY.name === YY.name ? bY : PY(QY);
          for (const {
              cancel: YY
            }
            of ZY.values()) YY.abort();
          ZY.clear(), await (0, HY.f)([bY, lY]);
          const qY = await bY,
            VY = await lY;
          return (0, BY.o)(), vY.compiled = {
            module: qY,
            workerModule: VY
          }, vY.compiled
        }), YY, bY);
      return {
        build: YY,
        workers: QY,
        memoryMaximumBytes: bY,
        loaded: qY,
        kp: vY,
        recycled: !1
      }
    }

    function mY(YY) {
      return fY.get(YY)
    }

    function PY(YY) {
      let QY = performance.now();
      const bY = ZY.get(YY.name);
      ZY.delete(YY.name);
      const lY = !0 === bY?.downloaded ? bY : void 0;
      return void 0 !== bY && void 0 === lY && bY.cancel.abort(), (0, HY.h)(((bY, qY) => {
        const BY = (lY, HY) => {
            fY.set(YY.name, {
              path: HY,
              ms: performance.now() - QY
            }), bY(lY)
          },
          VY = () => {
            (0, HY.t)(jY(YY, "load", {}, (() => {
              (0, vY.i)() && (QY = performance.now())
            })), (YY => {
              let {
                module: QY,
                path: bY
              } = YY;
              BY(QY, bY)
            }), qY)
          };
        void 0 === lY ? VY() : (0, HY.t)(lY.compiled, (YY => {
          BY(YY, "ahead")
        }), VY)
      }))
    }
    async function rY(YY, QY) {
      const {
        module: bY
      } = await jY(YY, "optional", {
        retries: QY
      });
      return bY
    }
    async function jY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        lY = arguments.length > 3 ? arguments[3] : void 0;
      const HY = () => (lY?.(), (0, VY.i)(YY, (0, qY.c)(YY.name, QY), bY));
      return await ("optional" === QY ? (0, vY.f)(HY) : (0, vY.e)(HY))
    }
  },
  43219: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      f: () => lY
    });
    const lY = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new bY.U(bY(43226))
      }
    };
    const HY = {
      name: "bloxd_wasm_models",
      url: function() {
        return new bY.U(bY(43231))
      }
    }
  },
  40813: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY,
      f: () => yY,
      i: () => pY,
      k: () => vY
    });
    var lY = bY(3242);
    let HY = null;

    function vY() {
      if (null === HY) {
        const YY = (0, lY.h)((YY => {
          YY()
        }));
        HY = {
          core: YY,
          optional: YY
        }
      }
    }

    function qY(YY) {
      return (0, lY.h)((QY => {
        const bY = () => {
          QY()
        };
        (0, lY.t)(YY, bY, bY)
      }))
    }

    function BY(YY, QY) {
      return (0, lY.h)(((bY, HY) => {
        const vY = () => {
          let YY;
          try {
            YY = QY()
          } catch (vY) {
            return void HY(vY)
          }(0, lY.t)(YY, bY, HY)
        };
        (0, lY.t)(YY, vY, vY)
      }))
    }

    function VY(YY) {
      if (null === HY) return YY();
      const QY = BY(HY.core, YY);
      return HY.core = qY(QY), QY
    }

    function yY(YY) {
      if (null === HY) return YY();
      const QY = HY.optional,
        bY = BY((0, lY.h)((YY => {
          const bY = () => {
              YY()
            },
            vY = () => {
              (0, lY.t)((0, lY.h)((YY => {
                const QY = () => {
                  const bY = HY?.core;
                  if (void 0 === bY) return void YY();
                  const vY = () => {
                    HY?.core === bY ? YY() : QY()
                  };
                  (0, lY.t)(bY, vY, vY)
                };
                QY()
              })), bY, bY)
            };
          (0, lY.t)(QY, vY, vY)
        })), YY);
      return HY.optional = qY(bY), bY
    }

    function pY() {
      return null !== HY
    }
  },
  9438: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(3230);
    const HY = {
      bloxd_wasm: () => "7f3573e9f7afb2acc6caf120b21c301267375724720917da1b7d4b5d4a507a3c",
      bloxd_wasm_client: () => "b1922ffd6621a4bdfc5eba8176433a765fd6a90e0c07f00b5903cbfb80a43d92",
      bloxd_wasm_workers: () => "09ce7ac5f10604816afc4d1c358e313dc81cc176bea6b865bd32d2f5e6919482",
      bloxd_wasm_models: () => "f6fdaacc81b87fcad534b8ad013367032a7ab86194ccbe669c3a9b5bdff185c0",
      bloxd_wasm_webgpu: () => "ad528ce1cc5e237aa43b21e66ed3cc1c26e70c2652a358ce0f4f09b3c03e5844",
      bloxd_wasm_webgl: () => "5d7fb9495aa4c42817a1f5df99d92aa647bff4db45f9b4c4164509f4d5b57581",
      bloxd_wasm_webgl1: () => "9897639cdbff287b19f3d7158671449eda890a2a49f13d5d451035707a3c8673",
      bloxd_wasm_replay: () => "c110ba8ebef9c6e368bf946fd3b7972f562da29c4bd2e9e930434cde319a9837",
      bloxd_wasm_recorder: () => "e5c9f1ee3f6ed8b915104df993984debe2790995d152e3edbf2787257da970d9",
      bloxd_wasm_anim: () => "4100e1505bc1179a4f171de0a8090658374565b9556afc282f0edfcb6e80649e",
      bloxd_wasm_textures: () => "aeb95a1281ad2e0a85565344bd0b5321c2fb4d9e9564df7be27b8e6c495e7bd9",
      bloxd_wasm_shader_pack: () => "3229dd24b229d54bc5e00b51770ceec933bc2c2591f16cfc04138bdfbad33aff"
    };
    var vY = bY(7289);

    function qY(YY, QY) {
      const bY = Object.prototype.hasOwnProperty.call(HY, YY) ? HY[YY]() : void 0;
      if (void 0 !== bY) return {
        sha256: bY,
        onMismatch: () => {
          (0, vY.m)(YY, QY)
        },
        onReloaded: () => {
          (0, vY.m)(YY, "reload")
        }
      };
      throw new lY.k(`${YY} has no release digest, so this build refuses it`)
    }
  },
  43246: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => pY,
      c: () => ZY,
      g: () => yY,
      h: () => VY
    });
    var lY = bY(3236),
      HY = bY(3230),
      vY = bY(43250);
    const qY = new Map;
    let BY = null;

    function VY(YY) {
      const QY = YY.url();
      qY.set(QY.href, {
        url: QY,
        replace: !0 === qY.get(QY.href)?.replace
      })
    }

    function yY(YY) {
      const QY = YY.url();
      (0, vY.k)(QY), qY.set(QY.href, {
        url: QY,
        replace: !0
      })
    }

    function pY() {
      let YY = 0;
      for (const {
          url: QY,
          replace: bY
        }
        of qY.values())(0, vY.h)(QY, bY) && YY++;
      return {
        due: qY.size - YY,
        filledBefore: YY
      }
    }

    function ZY() {
      return BY ??= async function() {
        const YY = {
          downloaded: 0,
          failed: 0
        };
        for (const [bY, {
            url: BY,
            replace: VY
          }] of [...qY])
          if ((0, vY.h)(BY, VY)) qY.delete(bY);
          else {
            try {
              await (0, HY.E)(BY, {
                priority: "low",
                cache: VY ? "reload" : "default",
                keep: !1
              })
            } catch (QY) {
              console.warn(`Bloxd wasm: ${bY} didn't download for the HTTP cache: its next load takes its copy again: ${(0,lY.h)(QY)}`), YY.failed++;
              continue
            }
            qY.delete(bY), (0, vY.q)(BY, VY), YY.downloaded++
          } return YY
      }().finally((() => {
        BY = null
      })), BY
    }
  },
  43250: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY,
      h: () => FY,
      k: () => CY,
      m: () => fY,
      q: () => xY
    });
    const lY = "bloxd-wasmDownloaded",
      HY = "bloxd-wasmFilled",
      vY = 12;

    function qY(YY) {
      return YY.pathname.slice(YY.pathname.lastIndexOf("/") + 1)
    }

    function BY(YY) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const QY = JSON.parse(localStorage.getItem(YY) ?? "[]");
        return Array.isArray(QY) ? QY.filter((YY => "string" === typeof YY)) : []
      } catch (QY) {
        return console.warn(`Bloxd wasm: the record ${YY} could not be read: taking it as empty`, QY), null
      }
    }

    function VY(YY, QY, bY) {
      try {
        localStorage.setItem(YY, JSON.stringify(QY.slice(-vY)))
      } catch (lY) {
        console.warn(`Bloxd wasm: ${bY}`, lY)
      }
    }

    function yY(YY, QY) {
      return YY.filter((YY => YY !== QY))
    }

    function pY(YY, QY, bY) {
      const lY = BY(YY);
      null !== lY && VY(YY, [...yY(lY, QY), QY], bY)
    }

    function ZY(YY) {
      return function(YY, QY) {
        return BY(YY)?.includes(qY(QY)) ?? !1
      }(lY, YY)
    }

    function fY(YY) {
      pY(lY, qY(YY), `${qY(YY)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function CY(YY) {
      const QY = BY(lY),
        bY = qY(YY);
      !0 === QY?.includes(bY) && VY(lY, yY(QY, bY), `${bY} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function oY(YY, QY) {
      return QY ? `${qY(YY)}#replace` : qY(YY)
    }

    function FY(YY, QY) {
      return BY(HY)?.includes(oY(YY, QY)) ?? !1
    }

    function xY(YY, QY) {
      pY(HY, oY(YY, QY), `${qY(YY)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), fY(YY)
    }
  },
  43240: (YY, QY, bY) => {
    bY.d(QY, {
      i: () => WY,
      e: () => NY,
      j: () => tY,
      m: () => iY
    });
    var lY = bY(3236),
      HY = bY(3230),
      vY = bY(3242),
      qY = bY(43246),
      BY = bY(43250),
      VY = bY(7289);
    const yY = Reflect.apply,
      pY = "undefined" === typeof Worker ? void 0 : Worker,
      ZY = pY?.prototype.postMessage,
      fY = pY?.prototype.terminate,
      CY = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      oY = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      FY = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      xY = function() {
        try {
          return (0, VY.d)(pY, "Worker", !0) && (0, VY.d)(ZY, "postMessage") && (0, VY.d)(fY, "terminate") && (0, VY.d)(FY, "buffer") && void 0 !== CY && void 0 !== oY
        } catch {
          return !1
        }
      }();
    let KY = !1;

    function eY() {
      return xY && !KY
    }
    class DY {
      worker = null;
      failed = !1;
      constructor() {
        if (eY()) try {
          this.worker = AY(), yY(CY, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const YY = this.worker;
        if (this.worker = null, null !== YY && this.failed) throw yY(fY, YY, []), new Error("it did not run");
        return YY
      }
      stop() {
        const YY = this.worker;
        this.worker = null, null !== YY && yY(fY, YY, [])
      }
    }
    class GY {
      decoded;
      worker;
      reject;
      constructor(YY, QY, bY, qY, BY) {
        try {
          this.worker = BY?.take() ?? AY()
        } catch (pY) {
          throw KY = !0, new Error(`The zstd decoder's worker did not start: ${(0,lY.h)(pY)}`)
        }
        const VY = this.worker;
        this.decoded = (0, vY.h)(((QY, vY) => {
          this.reject = vY;
          const BY = (YY, QY) => {
            yY(CY, VY, [YY, QY])
          };
          BY("message", (YY => {
            qY();
            try {
              const vY = yY(oY, YY, []);
              if (!0 === vY) QY();
              else {
                if ("string" === typeof vY) throw vY.startsWith(lY.d) && (KY = !0), new Error(vY);
                bY(vY, yY(HY.s, vY, []))
              }
            } catch (pY) {
              vY(pY)
            }
          })), BY("error", (() => {
            KY = !0, vY(new Error("The zstd decoder's worker did not run"))
          })), BY("messageerror", (() => {
            vY(new Error(`${YY}'s decoder sent a piece that could not be read`))
          }))
        })), (0, HY.V)(this.decoded), yY(ZY, VY, [
          [YY, QY]
        ])
      }
      push(YY) {
        yY(ZY, this.worker, [YY, [yY(FY, YY, [])]])
      }
      end() {
        yY(ZY, this.worker, [null])
      }
      markWorkerFailed() {
        KY = !0
      }
      fail(YY) {
        this.reject(YY), this.terminate()
      }
      terminate() {
        yY(fY, this.worker, [])
      }
    }

    function AY() {
      if (globalThis.Worker !== pY) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(bY.p + bY.u(92), bY.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const LY = Reflect.apply,
      mY = ArrayBuffer,
      PY = "undefined" === typeof Response ? void 0 : Response,
      rY = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      jY = function() {
        let YY;
        void 0 !== rY && new rY({
          __proto__: null,
          start(QY) {
            const {
              enqueue: bY,
              close: lY,
              error: HY
            } = Object.getPrototypeOf(QY);
            YY = {
              enqueue: bY,
              close: lY,
              error: HY
            }
          }
        }, {
          __proto__: null
        });
        return YY
      }(),
      cY = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== jY && (0, VY.d)(PY, "Response", !0) && (0, VY.d)(rY, "ReadableStream", !0) && (0, VY.d)(jY.enqueue, "enqueue") && (0, VY.d)(jY.close, "close") && (0, VY.d)(jY.error, "error") && (0, VY.d)(HY.Z, "body") && (0, VY.d)(HY.L, "getReader") && (0, VY.d)(HY.Y, "read")
        } catch {
          return !1
        }
      }();
    async function hY(YY, QY, bY, qY, BY, VY, yY) {
      const pY = new mY(QY),
        {
          controller: ZY,
          compiled: fY
        } = function(YY) {
          try {
            let YY;
            const QY = new rY({
                __proto__: null,
                start(QY) {
                  YY = QY
                }
              }, {
                __proto__: null
              }),
              bY = new PY(QY, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: YY,
              compiled: (0, HY.V)((0, HY.w)((0, HY.cb)(bY)))
            }
          } catch (QY) {
            throw new Error(`${YY} could not be streamed into a compile: ${(0,lY.h)(QY)}`)
          }
        }(YY),
        {
          enqueue: CY,
          close: oY,
          error: FY
        } = jY,
        xY = YY => {
          try {
            LY(FY, ZY, [YY])
          } catch {}
        };
      let KY = 0;
      const eY = (bY, lY) => {
        if (KY + lY > QY) throw new Error(`${YY} decoded past its module's ${QY} bytes`);
        LY(HY._, new HY.l(pY), [new HY.l(bY), KY]);
        try {
          LY(CY, ZY, [new HY.l(pY, KY, lY)])
        } catch {}
        KY += lY
      };
      let DY, AY;
      try {
        DY = new GY(YY, QY, eY, qY, yY)
      } catch (gY) {
        throw xY(gY), gY
      }
      const cY = YY => {
        DY.fail(YY), void 0 !== AY && wY(AY)
      };
      let hY = !1;
      bY.addEventListener("abort", (() => {
        hY && DY.markWorkerFailed(), cY(new Error(`${YY} stalled`))
      }), {
        once: !0
      }), (0, vY.t)(fY, (() => {}), cY);
      try {
        let VY;
        try {
          VY = await fetch(YY, {
            signal: bY
          })
        } catch (gY) {
          throw new Error(`Fetching ${YY} failed: ${(0,lY.h)(gY)}`)
        }
        const {
          ok: yY,
          status: pY,
          body: ZY
        } = function(YY, QY) {
          try {
            const {
              ok: YY,
              status: bY
            } = QY;
            return {
              ok: YY,
              status: bY,
              body: LY(HY.Z, QY, [])
            }
          } catch {
            throw new Error(`${YY} came in a response a page script made`)
          }
        }(YY, VY);
        if (!yY) throw new Error(`Fetching ${YY} failed: HTTP ${pY}`);
        qY();
        const fY = LY(HY.L, ZY, []);
        AY = fY;
        const CY = () => {
          wY(fY)
        };
        for ((0, vY.t)(DY.decoded, CY, CY);;) {
          let QY;
          try {
            QY = await LY(HY.Y, fY, [])
          } catch (gY) {
            throw new Error(`Downloading ${YY} failed: ${(0,lY.h)(gY)}`)
          }
          if (QY.done) break;
          qY(), DY.push(QY.value)
        }
        if (hY = !0, DY.end(), await DY.decoded, BY(), KY !== QY) throw new Error(`${YY} ended before its module did`)
      } catch (gY) {
        throw xY(gY), cY(gY), gY
      }
      DY.terminate();
      try {
        LY(oY, ZY, [])
      } catch {}
      const dY = await fY;
      return void 0 !== VY && await (0, HY.t)(YY, new HY.l(pY), {
        sha256: VY.sha256,
        onMismatch: () => {}
      }), dY
    }

    function wY(YY) {
      try {
        (0, HY.V)(YY.cancel())
      } catch {}
    }
    const dY = ".zst.bin",
      gY = 1e3;
    let zY = !1;

    function iY() {
      zY = !0
    }
    let uY = null;

    function OY(YY) {
      return uY ??= function() {
        const YY = new Map,
          QY = "bloxd_wasm_webgpu:6039630,bloxd_wasm_webgl:6407309,bloxd_wasm_webgl1:5251671,bloxd_wasm_workers:222769,bloxd_wasm_models:479770,bloxd_wasm_client:3865815";
        for (const bY of QY?.split(",") ?? []) {
          const [QY = "", lY] = bY.split(":"), HY = Number(lY);
          Number.isInteger(HY) && HY > 0 && YY.set(QY, HY)
        }
        return YY
      }(), uY.get(YY)
    }
    async function WY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const VY = OY(YY.name);
      if (void 0 === VY) return UY(await NY(YY, QY, bY), "cold-wasm");
      const yY = cY && !zY ? new DY : null;
      let pY;
      try {
        if ((0, BY.e)(YY.url()) && await async function(YY) {
            const QY = new AbortController;
            let bY;
            const lY = (0, vY.h)((YY => {
              bY = setTimeout((() => {
                QY.abort(), YY(null)
              }), gY)
            }));
            try {
              const bY = fetch(YY.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: QY.signal
                }),
                qY = await (0, vY.q)([bY, lY]);
              return !!qY?.ok && ((0, HY.V)(qY.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(bY)
            }
          }(YY.url())) return yY?.stop(), await async function(YY, QY, bY, HY) {
          let vY = !1;
          const BY = bY && {
            sha256: bY.sha256,
            onMismatch: () => {
              vY = !0
            }
          };
          try {
            return UY(await NY(YY, BY, {
              ...HY,
              reloadOnMismatch: !1
            }), "warm")
          } catch (VY) {
            const BY = await IY(YY, QY, bY, null);
            if (null === BY) {
              if (!vY) throw VY;
              console.warn(`${(0,lY.h)(VY)}: downloading it again past the HTTP cache`);
              const QY = await NY(YY, bY, {
                ...HY,
                reload: !0
              });
              return bY?.onReloaded?.(), UY(QY, "warm-reloaded")
            }
            return console.warn(`${YY.url().href} from the HTTP cache failed: ${(0,lY.h)(VY)}: loaded its copy instead`), (0, qY.g)(YY), UY(BY, vY ? "warm-refused" : "warm-broken")
          }
        }(YY, VY, QY, bY);
        pY = await IY(YY, VY, QY, yY)
      } finally {
        yY?.stop()
      }
      return null !== pY ? ((0, qY.h)(YY), UY(pY, "cold-worker")) : UY(await NY(YY, QY, bY), "cold-wasm")
    }
    async function tY(YY) {
      const QY = YY.url(),
        bY = void 0 !== OY(YY.name);
      bY && (0, BY.e)(QY) || await (0, HY.E)((bY ? EY(YY) : null) ?? QY, {
        priority: "low",
        keep: !1
      })
    }

    function EY(YY) {
      return !zY && cY && eY() ? `${YY.url().href}${dY}` : null
    }

    function UY(YY, QY) {
      return {
        __proto__: null,
        module: YY,
        path: QY
      }
    }

    function NY(YY, QY, bY) {
      return void 0 === OY(YY.name) ? (0, HY.B)(YY.url(), QY, bY) : (0, HY.B)(YY.url(), QY, {
        ...bY,
        hideThen: !0,
        onDownloaded: () => {
          (0, BY.m)(YY.url()), bY.onDownloaded?.()
        }
      })
    }
    async function IY(YY, QY, bY, vY) {
      const qY = EY(YY);
      if (null === qY) return null;
      try {
        return await (0, HY.$)(qY, ((YY, lY, HY) => hY(qY, QY, YY, lY, HY, bY, vY)))
      } catch (BY) {
        return console.warn(`${(0,lY.h)(BY)}: loading ${YY.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);