export const id = 184;
export const ids = [184];
export const modules = {
  43926: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      g: () => uD
    });
    var kD = FD(41165),
      sD = FD(43931),
      UD = FD(5763),
      xD = FD(3138);

    function dD() {
      (0, xD.k)() && (0, kD.o)()
    }

    function uD() {
      (0, UD.h)() && (0, sD.l)()
    }
  },
  43946: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      h: () => zD
    });
    var kD = FD(43951),
      sD = FD(43912),
      UD = FD(6623),
      xD = FD(977),
      dD = FD(41450),
      uD = FD(43926);
    async function pD(DD, JD) {
      return await Promise.all([(0, UD.h)(void 0, !0), (0, xD.l)()]), (0, uD.d)(), (0, uD.g)(), (0, kD.p)(DD, sD.g, {
        ...JD,
        memoryMaximumBytes: (0, dD.o)()
      })
    }
    async function zD() {
      return await (0, UD.h)(void 0, !0), (0, kD.t)((0, dD.o)())
    }
  },
  43924: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/bloxd_wasm_models_bg.e540c3045f88cc8879f4.wasm"
  },
  43917: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/bloxd_wasm_workers_bg.54a57e68329665644cd7.wasm"
  },
  43951: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => GD,
      f: () => fD,
      g: () => cD,
      k: () => hD,
      o: () => qD,
      p: () => rD,
      q: () => BD,
      t: () => SD
    });
    var kD = FD(3289),
      sD = FD(3313),
      UD = FD(41165),
      xD = FD(9484),
      dD = FD(7353),
      uD = FD(43931);
    let pD = null,
      zD = !1;
    const jD = new Map,
      tD = new Map;
    let eD = null;

    function yD(DD) {
      const JD = JD => DD.filter((DD => jD.get(DD)?.state === JD)).length,
        FD = JD("compiled");
      return FD > 0 && FD === DD.length ? "compiled" : FD + JD("compiling") > 0 ? "compiling" : "none"
    }

    function hD() {
      return eD ?? yD([...jD.keys()])
    }

    function rD(DD, JD, FD) {
      if (null === pD) pD = nD(DD, JD, FD?.memoryMaximumBytes);
      else if (function(DD, JD, FD) {
          JD !== DD.build ? console.warn(`Bloxd wasm: ${JD.name} was asked for after ${DD.build.name} started loading, which this thread keeps`) : FD.name !== DD.workers.name && console.warn(`Bloxd wasm: ${FD.name} was asked for workers after ${DD.workers.name}, which this thread keeps`)
        }(pD, DD, JD), pD.recycled && null !== pD.ej.compiled) return pD = LD(pD.build, pD.workers, pD.ej.compiled, FD?.memoryMaximumBytes ?? pD.memoryMaximumBytes), pD.loaded;
      return FD?.reloadFailedDownload && !zD && (0, kD.T)() && (zD = !0, pD = nD(pD.build, pD.workers, pD.memoryMaximumBytes)), pD.loaded
    }

    function GD() {
      return null !== pD && !pD.recycled && null !== pD.ej.compiled && "ready" === (0, kD.x)() && (0, kD.k)() === pD.build && "function" === typeof pD.build.bindings.Zt
    }

    function BD() {
      return !(null === pD || !GD()) && (pD.build.bindings.Zt(), (0, kD.V)(), tD.clear(), pD = {
        ...pD,
        loaded: (0, sD.i)((DD => {
          DD(!1)
        })),
        recycled: !0
      }, !0)
    }

    function LD(DD, JD, FD, sD) {
      const UD = (0, kD.C)((() => ((0, dD.p)(), tD.clear(), tD.set(DD.name, {
        path: "ej",
        ms: 0
      }), tD.set(JD.name, {
        path: "ej",
        ms: 0
      }), Promise.resolve(FD))), DD, sD);
      return {
        build: DD,
        workers: JD,
        memoryMaximumBytes: sD,
        loaded: UD,
        ej: {
          compiled: FD
        },
        recycled: !1
      }
    }

    function SD(DD) {
      if (null === pD) return (0, sD.i)((DD => {
        DD(!1)
      }));
      if (!pD.recycled && (0, kD.R)()) {
        const {
          build: JD,
          workers: FD,
          ej: kD
        } = pD, sD = DD ?? pD.memoryMaximumBytes;
        pD = null === kD.compiled ? nD(JD, FD, sD) : LD(JD, FD, kD.compiled, sD)
      }
      return pD.loaded
    }

    function fD(DD, JD) {
      if (null !== pD) return (0, sD.g)([]);
      const FD = DD.filter((DD => !jD.has(DD.name))).map((DD => {
        const FD = new AbortController,
          kD = () => {
            dD.downloaded = !1, null !== pD && FD.abort()
          },
          dD = {
            compiled: (0, UD.d)((() => (0, uD.c)(DD, (0, xD.c)(DD.name, "ahead"), {
              priority: JD,
              yD: FD.signal,
              onDownloaded: () => {
                dD.downloaded = !0
              },
              onRefetch: kD,
              retries: {
                onRetry: kD
              }
            }))),
            cancel: FD,
            downloaded: !1,
            state: "compiling"
          };
        return jD.set(DD.name, dD), (0, sD.i)((JD => {
          (0, sD.w)(dD.compiled, (() => {
            dD.downloaded = !0, dD.state = "compiled", JD()
          }), (kD => {
            dD.state = "failed", FD.signal.aborted || console.warn(`Bloxd wasm: ${DD.name}'s compile ahead of the load failed: the load compiles it afresh`, kD), JD()
          }))
        }))
      }));
      return (0, sD.g)(FD)
    }

    function nD(DD, JD, FD) {
      eD ??= yD(JD.name === DD.name ? [DD.name] : [DD.name, JD.name]);
      const UD = {
          compiled: null
        },
        xD = (0, kD.C)((async () => {
          (0, dD.p)(), tD.clear();
          const FD = ID(DD),
            kD = JD.name === DD.name ? FD : ID(JD);
          for (const {
              cancel: DD
            }
            of jD.values()) DD.abort();
          jD.clear(), await (0, sD.g)([FD, kD]);
          const xD = await FD,
            uD = await kD;
          return (0, dD.p)(), UD.compiled = {
            module: xD,
            workerModule: uD
          }, UD.compiled
        }), DD, FD);
      return {
        build: DD,
        workers: JD,
        memoryMaximumBytes: FD,
        loaded: xD,
        ej: UD,
        recycled: !1
      }
    }

    function qD(DD) {
      return tD.get(DD)
    }

    function ID(DD) {
      let JD = performance.now();
      const FD = jD.get(DD.name);
      jD.delete(DD.name);
      const kD = !0 === FD?.downloaded ? FD : void 0;
      return void 0 !== FD && void 0 === kD && FD.cancel.abort(), (0, sD.i)(((FD, xD) => {
        const dD = (kD, sD) => {
            tD.set(DD.name, {
              path: sD,
              ms: performance.now() - JD
            }), FD(kD)
          },
          uD = () => {
            (0, sD.w)(CD(DD, "load", {}, (() => {
              (0, UD.k)() && (JD = performance.now())
            })), (DD => {
              let {
                module: JD,
                path: FD
              } = DD;
              dD(JD, FD)
            }), xD)
          };
        void 0 === kD ? uD() : (0, sD.w)(kD.compiled, (DD => {
          dD(DD, "ahead")
        }), uD)
      }))
    }
    async function cD(DD, JD) {
      const {
        module: FD
      } = await CD(DD, "optional", {
        retries: JD
      });
      return FD
    }
    async function CD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kD = arguments.length > 3 ? arguments[3] : void 0;
      const sD = () => (kD?.(), (0, uD.g)(DD, (0, xD.c)(DD.name, JD), FD));
      return await ("optional" === JD ? (0, UD.h)(sD) : (0, UD.d)(sD))
    }
  },
  43912: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD,
      g: () => kD
    });
    const kD = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new FD.U(FD(43917))
      }
    };
    const sD = {
      name: "bloxd_wasm_models",
      url: function() {
        return new FD.U(FD(43924))
      }
    }
  },
  41165: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      h: () => pD,
      k: () => zD,
      o: () => UD
    });
    var kD = FD(3313);
    let sD = null;

    function UD() {
      if (null === sD) {
        const DD = (0, kD.i)((DD => {
          DD()
        }));
        sD = {
          core: DD,
          optional: DD
        }
      }
    }

    function xD(DD) {
      return (0, kD.i)((JD => {
        const FD = () => {
          JD()
        };
        (0, kD.w)(DD, FD, FD)
      }))
    }

    function dD(DD, JD) {
      return (0, kD.i)(((FD, sD) => {
        const UD = () => {
          let DD;
          try {
            DD = JD()
          } catch (UD) {
            return void sD(UD)
          }(0, kD.w)(DD, FD, sD)
        };
        (0, kD.w)(DD, UD, UD)
      }))
    }

    function uD(DD) {
      if (null === sD) return DD();
      const JD = dD(sD.core, DD);
      return sD.core = xD(JD), JD
    }

    function pD(DD) {
      if (null === sD) return DD();
      const JD = sD.optional,
        FD = dD((0, kD.i)((DD => {
          const FD = () => {
              DD()
            },
            UD = () => {
              (0, kD.w)((0, kD.i)((DD => {
                const JD = () => {
                  const FD = sD?.core;
                  if (void 0 === FD) return void DD();
                  const UD = () => {
                    sD?.core === FD ? DD() : JD()
                  };
                  (0, kD.w)(FD, UD, UD)
                };
                JD()
              })), FD, FD)
            };
          (0, kD.w)(JD, UD, UD)
        })), DD);
      return sD.optional = xD(FD), FD
    }

    function zD() {
      return null !== sD
    }
  },
  9484: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(3297);
    const sD = {
      bloxd_wasm: () => "6256d55c279961d58dba74f0b325e636d586c3325f23eb6077bc32b8fbdb25db",
      bloxd_wasm_client: () => "1ce5822f2aca3f25f57df9456f15527596774ef786b0dca6143f840ab4557002",
      bloxd_wasm_workers: () => "59f4f914ac9b81934e8e472cbc20a57457ee12ec8104aaff53855b8bc9a96df2",
      bloxd_wasm_models: () => "59746aa40359cea33783217b83cd7bc25d9217a0935b9e417be037dda947196e",
      bloxd_wasm_webgpu: () => "60768b75b0fcfc3ec806c2983080f70e5abed296c6dede7ec4ba69285552eb97",
      bloxd_wasm_webgl: () => "c3a6f0b9a1f5820a70998d050bac7baa00ed60e223cd881e044868a6f2346803",
      bloxd_wasm_webgl1: () => "45b7c654747c6d4b336c54bafc422efaddcf32ca40599b9aeb6cf3178516aa28",
      bloxd_wasm_replay: () => "a40837462e34d08a9f0d144f78d34a769d8c47ee8d238f96bcbda74e9e92652e",
      bloxd_wasm_recorder: () => "a1d1ccf0f229ba28dd99873d60757c722cdeecd393d7e270ac46257def05a048",
      bloxd_wasm_anim: () => "667cc7d43000d99190898a3040d777e92126e26f0772a962997dac8357e8ba33",
      bloxd_wasm_textures: () => "7e79a38e1c1e0b747c6d30a15252988c6304c95caae6323d9e905694e7610123",
      bloxd_wasm_shader_pack: () => "761f0c090609ced0ea44a7b149bae02e943c4cfab2caf5d6522b26299eca5472"
    };
    var UD = FD(7353);

    function xD(DD, JD) {
      const FD = Object.prototype.hasOwnProperty.call(sD, DD) ? sD[DD]() : void 0;
      if (void 0 !== FD) return {
        sha256: FD,
        onMismatch: () => {
          (0, UD.n)(DD, JD)
        },
        onReloaded: () => {
          (0, UD.n)(DD, "reload")
        }
      };
      throw new kD.f(`${DD} has no release digest, so this build refuses it`)
    }
  },
  43938: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      g: () => jD,
      h: () => pD,
      i: () => uD
    });
    var kD = FD(3304),
      sD = FD(3297),
      UD = FD(43944);
    const xD = new Map;
    let dD = null;

    function uD(DD) {
      const JD = DD.url();
      xD.set(JD.href, {
        url: JD,
        replace: !0 === xD.get(JD.href)?.replace
      })
    }

    function pD(DD) {
      const JD = DD.url();
      (0, UD.k)(JD), xD.set(JD.href, {
        url: JD,
        replace: !0
      })
    }

    function zD() {
      let DD = 0;
      for (const {
          url: JD,
          replace: FD
        }
        of xD.values())(0, UD.i)(JD, FD) && DD++;
      return {
        due: xD.size - DD,
        filledBefore: DD
      }
    }

    function jD() {
      return dD ??= async function() {
        const DD = {
          downloaded: 0,
          failed: 0
        };
        for (const [FD, {
            url: dD,
            replace: uD
          }] of [...xD])
          if ((0, UD.i)(dD, uD)) xD.delete(FD);
          else {
            try {
              await (0, sD.y)(dD, {
                priority: "low",
                cache: uD ? "reload" : "default",
                keep: !1
              })
            } catch (JD) {
              console.warn(`Bloxd wasm: ${FD} didn't download for the HTTP cache: its next load takes its copy again: ${(0,kD.d)(JD)}`), DD.failed++;
              continue
            }
            xD.delete(FD), (0, UD.o)(dD, uD), DD.downloaded++
          } return DD
      }().finally((() => {
        dD = null
      })), dD
    }
  },
  43944: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => jD,
      i: () => hD,
      k: () => eD,
      l: () => tD,
      o: () => rD
    });
    const kD = "bloxd-wasmDownloaded",
      sD = "bloxd-wasmFilled",
      UD = 12;

    function xD(DD) {
      return DD.pathname.slice(DD.pathname.lastIndexOf("/") + 1)
    }

    function dD(DD) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const JD = JSON.parse(localStorage.getItem(DD) ?? "[]");
        return Array.isArray(JD) ? JD.filter((DD => "string" === typeof DD)) : []
      } catch (JD) {
        return console.warn(`Bloxd wasm: the record ${DD} could not be read: taking it as empty`, JD), null
      }
    }

    function uD(DD, JD, FD) {
      try {
        localStorage.setItem(DD, JSON.stringify(JD.slice(-UD)))
      } catch (kD) {
        console.warn(`Bloxd wasm: ${FD}`, kD)
      }
    }

    function pD(DD, JD) {
      return DD.filter((DD => DD !== JD))
    }

    function zD(DD, JD, FD) {
      const kD = dD(DD);
      null !== kD && uD(DD, [...pD(kD, JD), JD], FD)
    }

    function jD(DD) {
      return function(DD, JD) {
        return dD(DD)?.includes(xD(JD)) ?? !1
      }(kD, DD)
    }

    function tD(DD) {
      zD(kD, xD(DD), `${xD(DD)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function eD(DD) {
      const JD = dD(kD),
        FD = xD(DD);
      !0 === JD?.includes(FD) && uD(kD, pD(JD, FD), `${FD} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function yD(DD, JD) {
      return JD ? `${xD(DD)}#replace` : xD(DD)
    }

    function hD(DD, JD) {
      return dD(sD)?.includes(yD(DD, JD)) ?? !1
    }

    function rD(DD, JD) {
      zD(sD, yD(DD, JD), `${xD(DD)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), tD(DD)
    }
  },
  43931: (DD, JD, FD) => {
    FD.d(JD, {
      g: () => MD,
      c: () => HD,
      i: () => ND,
      l: () => KD
    });
    var kD = FD(3304),
      sD = FD(3297),
      UD = FD(3313),
      xD = FD(43938),
      dD = FD(43944),
      uD = FD(7353);
    const pD = Reflect.apply,
      zD = "undefined" === typeof Worker ? void 0 : Worker,
      jD = zD?.prototype.postMessage,
      tD = zD?.prototype.terminate,
      eD = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      yD = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      hD = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      rD = function() {
        try {
          return (0, uD.e)(zD, "Worker", !0) && (0, uD.e)(jD, "postMessage") && (0, uD.e)(tD, "terminate") && (0, uD.e)(hD, "buffer") && void 0 !== eD && void 0 !== yD
        } catch {
          return !1
        }
      }();
    let GD = !1;

    function BD() {
      return rD && !GD
    }
    class LD {
      worker = null;
      failed = !1;
      constructor() {
        if (BD()) try {
          this.worker = fD(), pD(eD, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const DD = this.worker;
        if (this.worker = null, null !== DD && this.failed) throw pD(tD, DD, []), new Error("it did not run");
        return DD
      }
      stop() {
        const DD = this.worker;
        this.worker = null, null !== DD && pD(tD, DD, [])
      }
    }
    class SD {
      decoded;
      worker;
      reject;
      constructor(DD, JD, FD, xD, dD) {
        try {
          this.worker = dD?.take() ?? fD()
        } catch (zD) {
          throw GD = !0, new Error(`The zstd decoder's worker did not start: ${(0,kD.d)(zD)}`)
        }
        const uD = this.worker;
        this.decoded = (0, UD.i)(((JD, UD) => {
          this.reject = UD;
          const dD = (DD, JD) => {
            pD(eD, uD, [DD, JD])
          };
          dD("message", (DD => {
            xD();
            try {
              const UD = pD(yD, DD, []);
              if (!0 === UD) JD();
              else {
                if ("string" === typeof UD) throw UD.startsWith(kD.b) && (GD = !0), new Error(UD);
                FD(UD, pD(sD.o, UD, []))
              }
            } catch (zD) {
              UD(zD)
            }
          })), dD("error", (() => {
            GD = !0, UD(new Error("The zstd decoder's worker did not run"))
          })), dD("messageerror", (() => {
            UD(new Error(`${DD}'s decoder sent a piece that could not be read`))
          }))
        })), (0, sD.M)(this.decoded), pD(jD, uD, [
          [DD, JD]
        ])
      }
      push(DD) {
        pD(jD, this.worker, [DD, [pD(hD, DD, [])]])
      }
      end() {
        pD(jD, this.worker, [null])
      }
      markWorkerFailed() {
        GD = !0
      }
      fail(DD) {
        this.reject(DD), this.terminate()
      }
      terminate() {
        pD(tD, this.worker, [])
      }
    }

    function fD() {
      if (globalThis.Worker !== zD) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(FD.p + FD.u(95), FD.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const nD = Reflect.apply,
      qD = ArrayBuffer,
      ID = "undefined" === typeof Response ? void 0 : Response,
      cD = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      CD = function() {
        let DD;
        void 0 !== cD && new cD({
          __proto__: null,
          start(JD) {
            const {
              enqueue: FD,
              close: kD,
              error: sD
            } = Object.getPrototypeOf(JD);
            DD = {
              enqueue: FD,
              close: kD,
              error: sD
            }
          }
        }, {
          __proto__: null
        });
        return DD
      }(),
      ZD = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== CD && (0, uD.e)(ID, "Response", !0) && (0, uD.e)(cD, "ReadableStream", !0) && (0, uD.e)(CD.enqueue, "enqueue") && (0, uD.e)(CD.close, "close") && (0, uD.e)(CD.error, "error") && (0, uD.e)(sD.Q, "body") && (0, uD.e)(sD.E, "getReader") && (0, uD.e)(sD.O, "read")
        } catch {
          return !1
        }
      }();
    async function VD(DD, JD, FD, xD, dD, uD, pD) {
      const zD = new qD(JD),
        {
          controller: jD,
          compiled: tD
        } = function(DD) {
          try {
            let DD;
            const JD = new cD({
                __proto__: null,
                start(JD) {
                  DD = JD
                }
              }, {
                __proto__: null
              }),
              FD = new ID(JD, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: DD,
              compiled: (0, sD.M)((0, sD.s)((0, sD.Z)(FD)))
            }
          } catch (JD) {
            throw new Error(`${DD} could not be streamed into a compile: ${(0,kD.d)(JD)}`)
          }
        }(DD),
        {
          enqueue: eD,
          close: yD,
          error: hD
        } = CD,
        rD = DD => {
          try {
            nD(hD, jD, [DD])
          } catch {}
        };
      let GD = 0;
      const BD = (FD, kD) => {
        if (GD + kD > JD) throw new Error(`${DD} decoded past its module's ${JD} bytes`);
        nD(sD.S, new sD.i(zD), [new sD.i(FD), GD]);
        try {
          nD(eD, jD, [new sD.i(zD, GD, kD)])
        } catch {}
        GD += kD
      };
      let LD, fD;
      try {
        LD = new SD(DD, JD, BD, xD, pD)
      } catch (iD) {
        throw rD(iD), iD
      }
      const ZD = DD => {
        LD.fail(DD), void 0 !== fD && bD(fD)
      };
      let VD = !1;
      FD.addEventListener("abort", (() => {
        VD && LD.markWorkerFailed(), ZD(new Error(`${DD} stalled`))
      }), {
        once: !0
      }), (0, UD.w)(tD, (() => {}), ZD);
      try {
        let uD;
        try {
          uD = await fetch(DD, {
            signal: FD
          })
        } catch (iD) {
          throw new Error(`Fetching ${DD} failed: ${(0,kD.d)(iD)}`)
        }
        const {
          ok: pD,
          status: zD,
          body: jD
        } = function(DD, JD) {
          try {
            const {
              ok: DD,
              status: FD
            } = JD;
            return {
              ok: DD,
              status: FD,
              body: nD(sD.Q, JD, [])
            }
          } catch {
            throw new Error(`${DD} came in a response a page script made`)
          }
        }(DD, uD);
        if (!pD) throw new Error(`Fetching ${DD} failed: HTTP ${zD}`);
        xD();
        const tD = nD(sD.E, jD, []);
        fD = tD;
        const eD = () => {
          bD(tD)
        };
        for ((0, UD.w)(LD.decoded, eD, eD);;) {
          let JD;
          try {
            JD = await nD(sD.O, tD, [])
          } catch (iD) {
            throw new Error(`Downloading ${DD} failed: ${(0,kD.d)(iD)}`)
          }
          if (JD.done) break;
          xD(), LD.push(JD.value)
        }
        if (VD = !0, LD.end(), await LD.decoded, dD(), GD !== JD) throw new Error(`${DD} ended before its module did`)
      } catch (iD) {
        throw rD(iD), ZD(iD), iD
      }
      LD.terminate();
      try {
        nD(yD, jD, [])
      } catch {}
      const TD = await tD;
      return void 0 !== uD && await (0, sD.r)(DD, new sD.i(zD), {
        sha256: uD.sha256,
        onMismatch: () => {}
      }), TD
    }

    function bD(DD) {
      try {
        (0, sD.M)(DD.cancel())
      } catch {}
    }
    const TD = ".zst.bin",
      iD = 1e3;
    let mD = !1;

    function KD() {
      mD = !0
    }
    let ED = null;

    function YD(DD) {
      return ED ??= function() {
        const DD = new Map,
          JD = "bloxd_wasm_webgpu:6079163,bloxd_wasm_webgl:6462528,bloxd_wasm_webgl1:5283443,bloxd_wasm_workers:222745,bloxd_wasm_models:479530,bloxd_wasm_client:3885095";
        for (const FD of JD?.split(",") ?? []) {
          const [JD = "", kD] = FD.split(":"), sD = Number(kD);
          Number.isInteger(sD) && sD > 0 && DD.set(JD, sD)
        }
        return DD
      }(), ED.get(DD)
    }
    async function MD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const uD = YD(DD.name);
      if (void 0 === uD) return RD(await HD(DD, JD, FD), "cold-wasm");
      const pD = ZD && !mD ? new LD : null;
      let zD;
      try {
        if ((0, dD.e)(DD.url()) && await async function(DD) {
            const JD = new AbortController;
            let FD;
            const kD = (0, UD.i)((DD => {
              FD = setTimeout((() => {
                JD.abort(), DD(null)
              }), iD)
            }));
            try {
              const FD = fetch(DD.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: JD.signal
                }),
                xD = await (0, UD.t)([FD, kD]);
              return !!xD?.ok && ((0, sD.M)(xD.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(FD)
            }
          }(DD.url())) return pD?.stop(), await async function(DD, JD, FD, sD) {
          let UD = !1;
          const dD = FD && {
            sha256: FD.sha256,
            onMismatch: () => {
              UD = !0
            }
          };
          try {
            return RD(await HD(DD, dD, {
              ...sD,
              reloadOnMismatch: !1
            }), "warm")
          } catch (uD) {
            const dD = await oD(DD, JD, FD, null);
            if (null === dD) {
              if (!UD) throw uD;
              console.warn(`${(0,kD.d)(uD)}: downloading it again past the HTTP cache`);
              const JD = await HD(DD, FD, {
                ...sD,
                reload: !0
              });
              return FD?.onReloaded?.(), RD(JD, "warm-reloaded")
            }
            return console.warn(`${DD.url().href} from the HTTP cache failed: ${(0,kD.d)(uD)}: loaded its copy instead`), (0, xD.h)(DD), RD(dD, UD ? "warm-refused" : "warm-broken")
          }
        }(DD, uD, JD, FD);
        zD = await oD(DD, uD, JD, pD)
      } finally {
        pD?.stop()
      }
      return null !== zD ? ((0, xD.i)(DD), RD(zD, "cold-worker")) : RD(await HD(DD, JD, FD), "cold-wasm")
    }
    async function ND(DD) {
      const JD = DD.url(),
        FD = void 0 !== YD(DD.name);
      FD && (0, dD.e)(JD) || await (0, sD.y)((FD ? aD(DD) : null) ?? JD, {
        priority: "low",
        keep: !1
      })
    }

    function aD(DD) {
      return !mD && ZD && BD() ? `${DD.url().href}${TD}` : null
    }

    function RD(DD, JD) {
      return {
        __proto__: null,
        module: DD,
        path: JD
      }
    }

    function HD(DD, JD, FD) {
      return void 0 === YD(DD.name) ? (0, sD.v)(DD.url(), JD, FD) : (0, sD.v)(DD.url(), JD, {
        ...FD,
        hideThen: !0,
        onDownloaded: () => {
          (0, dD.l)(DD.url()), FD.onDownloaded?.()
        }
      })
    }
    async function oD(DD, JD, FD, UD) {
      const xD = aD(DD);
      if (null === xD) return null;
      try {
        return await (0, sD.W)(xD, ((DD, kD, sD) => VD(xD, JD, DD, kD, sD, FD, UD)))
      } catch (dD) {
        return console.warn(`${(0,kD.d)(dD)}: loading ${DD.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);