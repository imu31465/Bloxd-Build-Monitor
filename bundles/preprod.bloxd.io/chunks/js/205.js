export const id = 205;
export const ids = [205];
export const modules = {
  44754: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      f: () => Gk
    });
    var Xk = Ck(42263),
      Sk = Ck(44758),
      Tk = Ck(6548),
      wk = Ck(3296);

    function ik() {
      (0, wk.f)() && (0, Xk.i)()
    }

    function Gk() {
      (0, Tk.l)() && (0, Sk.m)()
    }
  },
  44776: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk,
      g: () => Yk
    });
    var Xk = Ck(44785),
      Sk = Ck(44739),
      Tk = Ck(7563),
      wk = Ck(990),
      ik = Ck(42488),
      Gk = Ck(44754);
    async function Vk(kk, ek) {
      return await Promise.all([(0, Tk.g)(void 0, !0), (0, wk.k)()]), (0, Gk.d)(), (0, Gk.f)(), (0, Xk.l)(kk, Sk.e, {
        ...ek,
        memoryMaximumBytes: (0, ik.l)()
      })
    }
    async function Yk() {
      return await (0, Tk.g)(void 0, !0), (0, Xk.t)((0, ik.l)())
    }
  },
  44750: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/bloxd_wasm_models_bg.6df2bcef647455f5a17b.wasm"
  },
  44741: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/bloxd_wasm_workers_bg.3cb6064903b47718269f.wasm"
  },
  44785: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => xk,
      f: () => Uk,
      g: () => nk,
      i: () => Jk,
      j: () => lk,
      l: () => Pk,
      p: () => ck,
      t: () => yk
    });
    var Xk = Ck(3568),
      Sk = Ck(3589),
      Tk = Ck(42263),
      wk = Ck(11170),
      ik = Ck(8340),
      Gk = Ck(44758);
    let Vk = null,
      Yk = !1;
    const dk = new Map,
      uk = new Map;
    let Kk = null;

    function Qk(kk) {
      const ek = ek => kk.filter((kk => dk.get(kk)?.state === ek)).length,
        Ck = ek("compiled");
      return Ck > 0 && Ck === kk.length ? "compiled" : Ck + ek("compiling") > 0 ? "compiling" : "none"
    }

    function Jk() {
      return Kk ?? Qk([...dk.keys()])
    }

    function Pk(kk, ek, Ck) {
      if (null === Vk) Vk = Rk(kk, ek, Ck?.memoryMaximumBytes);
      else if (function(kk, ek, Ck) {
          ek !== kk.build ? console.warn(`Bloxd wasm: ${ek.name} was asked for after ${kk.build.name} started loading, which this thread keeps`) : Ck.name !== kk.workers.name && console.warn(`Bloxd wasm: ${Ck.name} was asked for workers after ${kk.workers.name}, which this thread keeps`)
        }(Vk, kk, ek), Vk.recycled && null !== Vk.od.compiled) return Vk = Ak(Vk.build, Vk.workers, Vk.od.compiled, Ck?.memoryMaximumBytes ?? Vk.memoryMaximumBytes), Vk.loaded;
      return Ck?.reloadFailedDownload && !Yk && (0, Xk.R)() && (Yk = !0, Vk = Rk(Vk.build, Vk.workers, Vk.memoryMaximumBytes)), Vk.loaded
    }

    function xk() {
      return null !== Vk && !Vk.recycled && null !== Vk.od.compiled && "ready" === (0, Xk.u)() && (0, Xk.g)() === Vk.build && "function" === typeof Vk.build.bindings.Wd
    }

    function ck() {
      return !(null === Vk || !xk()) && (Vk.build.bindings.Wd(), (0, Xk.U)(), uk.clear(), Vk = {
        ...Vk,
        loaded: (0, Sk.j)((kk => {
          kk(!1)
        })),
        recycled: !0
      }, !0)
    }

    function Ak(kk, ek, Ck, Sk) {
      const Tk = (0, Xk.z)((() => ((0, ik.m)(), uk.clear(), uk.set(kk.name, {
        path: "od",
        ms: 0
      }), uk.set(ek.name, {
        path: "od",
        ms: 0
      }), Promise.resolve(Ck))), kk, Sk);
      return {
        build: kk,
        workers: ek,
        memoryMaximumBytes: Sk,
        loaded: Tk,
        od: {
          compiled: Ck
        },
        recycled: !1
      }
    }

    function yk(kk) {
      if (null === Vk) return (0, Sk.j)((kk => {
        kk(!1)
      }));
      if (!Vk.recycled && (0, Xk.Q)()) {
        const {
          build: ek,
          workers: Ck,
          od: Xk
        } = Vk, Sk = kk ?? Vk.memoryMaximumBytes;
        Vk = null === Xk.compiled ? Rk(ek, Ck, Sk) : Ak(ek, Ck, Xk.compiled, Sk)
      }
      return Vk.loaded
    }

    function Uk(kk, ek, Ck) {
      if (null !== Vk) return (0, Sk.i)([]);
      const Xk = kk.filter((kk => !dk.has(kk.name))).map((kk => {
        const Xk = new AbortController,
          ik = () => {
            Yk.downloaded = !1, null !== Vk && Xk.abort()
          },
          Yk = {
            compiled: (0, Tk.b)((() => (0, Gk.c)(kk, (0, wk.e)(kk.name, "ahead"), {
              priority: ek,
              ik: Xk.signal,
              onProgress: Ck,
              onDownloaded: () => {
                Yk.downloaded = !0
              },
              onRefetch: ik,
              retries: {
                onRetry: ik
              }
            }))),
            cancel: Xk,
            downloaded: !1,
            state: "compiling"
          };
        return dk.set(kk.name, Yk), (0, Sk.j)((ek => {
          (0, Sk.w)(Yk.compiled, (() => {
            Yk.downloaded = !0, Yk.state = "compiled", ek()
          }), (Ck => {
            Yk.state = "failed", Xk.signal.aborted || console.warn(`Bloxd wasm: ${kk.name}'s compile ahead of the load failed: the load compiles it afresh`, Ck), ek()
          }))
        }))
      }));
      return (0, Sk.i)(Xk)
    }

    function Rk(kk, ek, Ck) {
      Kk ??= Qk(ek.name === kk.name ? [kk.name] : [kk.name, ek.name]);
      const Tk = {
          compiled: null
        },
        wk = (0, Xk.z)((async () => {
          (0, ik.m)(), uk.clear();
          const Ck = pk(kk),
            Xk = ek.name === kk.name ? Ck : pk(ek);
          for (const {
              cancel: kk
            }
            of dk.values()) kk.abort();
          dk.clear(), await (0, Sk.i)([Ck, Xk]);
          const wk = await Ck,
            Gk = await Xk;
          return (0, ik.m)(), Tk.compiled = {
            module: wk,
            workerModule: Gk
          }, Tk.compiled
        }), kk, Ck);
      return {
        build: kk,
        workers: ek,
        memoryMaximumBytes: Ck,
        loaded: wk,
        od: Tk,
        recycled: !1
      }
    }

    function lk(kk) {
      return uk.get(kk)
    }

    function pk(kk) {
      let ek = performance.now();
      const Ck = dk.get(kk.name);
      dk.delete(kk.name);
      const Xk = !0 === Ck?.downloaded ? Ck : void 0;
      return void 0 !== Ck && void 0 === Xk && Ck.cancel.abort(), (0, Sk.j)(((Ck, wk) => {
        const ik = (Xk, Sk) => {
            uk.set(kk.name, {
              path: Sk,
              ms: performance.now() - ek
            }), Ck(Xk)
          },
          Gk = () => {
            (0, Sk.w)(fk(kk, "load", {}, (() => {
              (0, Tk.g)() && (ek = performance.now())
            })), (kk => {
              let {
                module: ek,
                path: Ck
              } = kk;
              ik(ek, Ck)
            }), wk)
          };
        void 0 === Xk ? Gk() : (0, Sk.w)(Xk.compiled, (kk => {
          ik(kk, "ahead")
        }), Gk)
      }))
    }
    async function nk(kk, ek) {
      const {
        module: Ck
      } = await fk(kk, "optional", {
        retries: ek
      });
      return Ck
    }
    async function fk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Xk = arguments.length > 3 ? arguments[3] : void 0;
      const Sk = () => (Xk?.(), (0, Gk.g)(kk, (0, wk.e)(kk.name, ek), Ck));
      return await ("optional" === ek ? (0, Tk.f)(Sk) : (0, Tk.b)(Sk))
    }
  },
  44739: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      e: () => Xk
    });
    const Xk = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Ck.U(Ck(44741))
      }
    };
    const Sk = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Ck.U(Ck(44750))
      }
    }
  },
  42263: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk,
      f: () => Vk,
      g: () => Yk,
      i: () => Tk
    });
    var Xk = Ck(3589);
    let Sk = null;

    function Tk() {
      if (null === Sk) {
        const kk = (0, Xk.j)((kk => {
          kk()
        }));
        Sk = {
          core: kk,
          optional: kk
        }
      }
    }

    function wk(kk) {
      return (0, Xk.j)((ek => {
        const Ck = () => {
          ek()
        };
        (0, Xk.w)(kk, Ck, Ck)
      }))
    }

    function ik(kk, ek) {
      return (0, Xk.j)(((Ck, Sk) => {
        const Tk = () => {
          let kk;
          try {
            kk = ek()
          } catch (Tk) {
            return void Sk(Tk)
          }(0, Xk.w)(kk, Ck, Sk)
        };
        (0, Xk.w)(kk, Tk, Tk)
      }))
    }

    function Gk(kk) {
      if (null === Sk) return kk();
      const ek = ik(Sk.core, kk);
      return Sk.core = wk(ek), ek
    }

    function Vk(kk) {
      if (null === Sk) return kk();
      const ek = Sk.optional,
        Ck = ik((0, Xk.j)((kk => {
          const Ck = () => {
              kk()
            },
            Tk = () => {
              (0, Xk.w)((0, Xk.j)((kk => {
                const ek = () => {
                  const Ck = Sk?.core;
                  if (void 0 === Ck) return void kk();
                  const Tk = () => {
                    Sk?.core === Ck ? kk() : ek()
                  };
                  (0, Xk.w)(Ck, Tk, Tk)
                };
                ek()
              })), Ck, Ck)
            };
          (0, Xk.w)(ek, Tk, Tk)
        })), kk);
      return Sk.optional = wk(Ck), Ck
    }

    function Yk() {
      return null !== Sk
    }
  },
  11170: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(3577);
    const Sk = {
      bloxd_wasm: () => "cd6b65ef8eb1bb525436170e82a613fdef2fff4e1605b43996409ba184d6341f",
      bloxd_wasm_client: () => "e8e8a939e9f021a7f5cb93f2705dc54df721e1ba0bfdf1e28b443f60d88d1ee1",
      bloxd_wasm_workers: () => "7a5fba7941cde981cad57abd31125168ce979e34181722c87450787f51820cda",
      bloxd_wasm_models: () => "09c721fc042ff4097c6a5bc0760d74e2cb7cc16a6d8f5606feb26e2cc79c67ea",
      bloxd_wasm_webgpu: () => "b4d4a9337baeb03c413a5f17b4d005ab0db51da7fad5406f5c777764ab9af8d7",
      bloxd_wasm_webgl: () => "e02289e51d56dc99bea9bb587ab7582d2634f1f415c2dc4689cb681fa39bb5e7",
      bloxd_wasm_webgl1: () => "5bbaccf108313fa647c671324e5e13aececfb33a2e0d9e8615bcc12e618ee86c",
      bloxd_wasm_replay: () => "07fef42ee00d9658f761eb51f4011369097de41bdc50d761ab5b169a8574d958",
      bloxd_wasm_recorder: () => "696de35c07f370411cdc9f148fdd0e34b294f5f92401a492c759f6973ba0ff83",
      bloxd_wasm_anim: () => "c2847c50c0e045f375a2bb175de4b996f82cd196b8fc5112878584a23c4de6ba",
      bloxd_wasm_textures: () => "cb9a89af62fa37a3f763251f9980fc1ad48591d82455f98f3a6960d3a8763cc3",
      bloxd_wasm_shader_pack: () => "741492660518dcdeea4eacabb78f0ddc435b5ec69cd94689c639dfd11667ea40"
    };
    var Tk = Ck(8340);

    function wk(kk, ek) {
      const Ck = Object.prototype.hasOwnProperty.call(Sk, kk) ? Sk[kk]() : void 0;
      if (void 0 !== Ck) return {
        sha256: Ck,
        onMismatch: () => {
          (0, Tk.k)(kk, ek)
        },
        onReloaded: () => {
          (0, Tk.k)(kk, "reload")
        }
      };
      throw new Xk.h(`${kk} has no release digest, so this build refuses it`)
    }
  },
  44767: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk,
      e: () => dk,
      f: () => Vk,
      i: () => Gk
    });
    var Xk = Ck(3584),
      Sk = Ck(3577),
      Tk = Ck(44773);
    const wk = new Map;
    let ik = null;

    function Gk(kk) {
      const ek = kk.url();
      wk.set(ek.href, {
        url: ek,
        replace: !0 === wk.get(ek.href)?.replace
      })
    }

    function Vk(kk) {
      const ek = kk.url();
      (0, Tk.j)(ek), wk.set(ek.href, {
        url: ek,
        replace: !0
      })
    }

    function Yk() {
      let kk = 0;
      for (const {
          url: ek,
          replace: Ck
        }
        of wk.values())(0, Tk.h)(ek, Ck) && kk++;
      return {
        due: wk.size - kk,
        filledBefore: kk
      }
    }

    function dk() {
      return ik ??= async function() {
        const kk = {
          downloaded: 0,
          failed: 0
        };
        for (const [Ck, {
            url: ik,
            replace: Gk
          }] of [...wk])
          if ((0, Tk.h)(ik, Gk)) wk.delete(Ck);
          else {
            try {
              await (0, Sk.E)(ik, {
                priority: "low",
                cache: Gk ? "reload" : "default",
                keep: !1
              })
            } catch (ek) {
              console.warn(`Bloxd wasm: ${Ck} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Xk.i)(ek)}`), kk.failed++;
              continue
            }
            wk.delete(Ck), (0, Tk.n)(ik, Gk), kk.downloaded++
          } return kk
      }().finally((() => {
        ik = null
      })), ik
    }
  },
  44773: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      h: () => Jk,
      j: () => Kk,
      m: () => uk,
      n: () => Pk
    });
    const Xk = "bloxd-wasmDownloaded",
      Sk = "bloxd-wasmFilled",
      Tk = 12;

    function wk(kk) {
      return kk.pathname.slice(kk.pathname.lastIndexOf("/") + 1)
    }

    function ik(kk) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const ek = JSON.parse(localStorage.getItem(kk) ?? "[]");
        return Array.isArray(ek) ? ek.filter((kk => "string" === typeof kk)) : []
      } catch (ek) {
        return console.warn(`Bloxd wasm: the record ${kk} could not be read: taking it as empty`, ek), null
      }
    }

    function Gk(kk, ek, Ck) {
      try {
        localStorage.setItem(kk, JSON.stringify(ek.slice(-Tk)))
      } catch (Xk) {
        console.warn(`Bloxd wasm: ${Ck}`, Xk)
      }
    }

    function Vk(kk, ek) {
      return kk.filter((kk => kk !== ek))
    }

    function Yk(kk, ek, Ck) {
      const Xk = ik(kk);
      null !== Xk && Gk(kk, [...Vk(Xk, ek), ek], Ck)
    }

    function dk(kk) {
      return function(kk, ek) {
        return ik(kk)?.includes(wk(ek)) ?? !1
      }(Xk, kk)
    }

    function uk(kk) {
      Yk(Xk, wk(kk), `${wk(kk)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Kk(kk) {
      const ek = ik(Xk),
        Ck = wk(kk);
      !0 === ek?.includes(Ck) && Gk(Xk, Vk(ek, Ck), `${Ck} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Qk(kk, ek) {
      return ek ? `${wk(kk)}#replace` : wk(kk)
    }

    function Jk(kk, ek) {
      return ik(Sk)?.includes(Qk(kk, ek)) ?? !1
    }

    function Pk(kk, ek) {
      Yk(Sk, Qk(kk, ek), `${wk(kk)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), uk(kk)
    }
  },
  44758: (kk, ek, Ck) => {
    Ck.d(ek, {
      g: () => hk,
      c: () => Ik,
      j: () => Dk,
      m: () => jk
    });
    var Xk = Ck(3584),
      Sk = Ck(3577),
      Tk = Ck(3589),
      wk = Ck(44767),
      ik = Ck(44773),
      Gk = Ck(8340);
    const Vk = Reflect.apply,
      Yk = "undefined" === typeof Worker ? void 0 : Worker,
      dk = Yk?.prototype.postMessage,
      uk = Yk?.prototype.terminate,
      Kk = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Qk = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Jk = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Pk = function() {
        try {
          return (0, Gk.c)(Yk, "Worker", !0) && (0, Gk.c)(dk, "postMessage") && (0, Gk.c)(uk, "terminate") && (0, Gk.c)(Jk, "buffer") && void 0 !== Kk && void 0 !== Qk
        } catch {
          return !1
        }
      }();
    let xk = !1;

    function ck() {
      return Pk && !xk
    }
    class Ak {
      worker = null;
      failed = !1;
      constructor() {
        if (ck()) try {
          this.worker = Uk(), Vk(Kk, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const kk = this.worker;
        if (this.worker = null, null !== kk && this.failed) throw Vk(uk, kk, []), new Error("it did not run");
        return kk
      }
      stop() {
        const kk = this.worker;
        this.worker = null, null !== kk && Vk(uk, kk, [])
      }
    }
    class yk {
      decoded;
      worker;
      reject;
      constructor(kk, ek, Ck, wk, ik) {
        try {
          this.worker = ik?.take() ?? Uk()
        } catch (Yk) {
          throw xk = !0, new Error(`The zstd decoder's worker did not start: ${(0,Xk.i)(Yk)}`)
        }
        const Gk = this.worker;
        this.decoded = (0, Tk.j)(((ek, Tk) => {
          this.reject = Tk;
          const ik = (kk, ek) => {
            Vk(Kk, Gk, [kk, ek])
          };
          ik("message", (kk => {
            wk();
            try {
              const Tk = Vk(Qk, kk, []);
              if (!0 === Tk) ek();
              else {
                if ("string" === typeof Tk) throw Tk.startsWith(Xk.e) && (xk = !0), new Error(Tk);
                Ck(Tk, Vk(Sk.t, Tk, []))
              }
            } catch (Yk) {
              Tk(Yk)
            }
          })), ik("error", (() => {
            xk = !0, Tk(new Error("The zstd decoder's worker did not run"))
          })), ik("messageerror", (() => {
            Tk(new Error(`${kk}'s decoder sent a piece that could not be read`))
          }))
        })), (0, Sk.S)(this.decoded), Vk(dk, Gk, [
          [kk, ek]
        ])
      }
      push(kk) {
        Vk(dk, this.worker, [kk, [Vk(Jk, kk, [])]])
      }
      end() {
        Vk(dk, this.worker, [null])
      }
      markWorkerFailed() {
        xk = !0
      }
      fail(kk) {
        this.reject(kk), this.terminate()
      }
      terminate() {
        Vk(uk, this.worker, [])
      }
    }

    function Uk() {
      if (globalThis.Worker !== Yk) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Ck.p + Ck.u(95), Ck.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Rk = Reflect.apply,
      lk = ArrayBuffer,
      pk = "undefined" === typeof Response ? void 0 : Response,
      nk = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      fk = function() {
        let kk;
        void 0 !== nk && new nk({
          __proto__: null,
          start(ek) {
            const {
              enqueue: Ck,
              close: Xk,
              error: Sk
            } = Object.getPrototypeOf(ek);
            kk = {
              enqueue: Ck,
              close: Xk,
              error: Sk
            }
          }
        }, {
          __proto__: null
        });
        return kk
      }(),
      Zk = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== fk && (0, Gk.c)(pk, "Response", !0) && (0, Gk.c)(nk, "ReadableStream", !0) && (0, Gk.c)(fk.enqueue, "enqueue") && (0, Gk.c)(fk.close, "close") && (0, Gk.c)(fk.error, "error") && (0, Gk.c)(Sk._, "body") && (0, Gk.c)(Sk.L, "getReader") && (0, Gk.c)(Sk.W, "read")
        } catch {
          return !1
        }
      }();
    async function ak(kk, ek, Ck, wk, ik, Gk, Vk) {
      const Yk = new lk(ek),
        {
          controller: dk,
          compiled: uk
        } = function(kk) {
          try {
            let kk;
            const ek = new nk({
                __proto__: null,
                start(ek) {
                  kk = ek
                }
              }, {
                __proto__: null
              }),
              Ck = new pk(ek, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: kk,
              compiled: (0, Sk.S)((0, Sk.x)((0, Sk.eb)(Ck)))
            }
          } catch (ek) {
            throw new Error(`${kk} could not be streamed into a compile: ${(0,Xk.i)(ek)}`)
          }
        }(kk),
        {
          enqueue: Kk,
          close: Qk,
          error: Jk
        } = fk,
        Pk = kk => {
          try {
            Rk(Jk, dk, [kk])
          } catch {}
        };
      let xk = 0;
      const ck = (Ck, Xk) => {
        if (xk + Xk > ek) throw new Error(`${kk} decoded past its module's ${ek} bytes`);
        Rk(Sk.$, new Sk.l(Yk), [new Sk.l(Ck), xk]);
        try {
          Rk(Kk, dk, [new Sk.l(Yk, xk, Xk)])
        } catch {}
        xk += Xk
      };
      let Ak, Uk;
      try {
        Ak = new yk(kk, ek, ck, wk, Vk)
      } catch (rk) {
        throw Pk(rk), rk
      }
      const Zk = kk => {
        Ak.fail(kk), void 0 !== Uk && qk(Uk)
      };
      let ak = !1;
      Ck.addEventListener("abort", (() => {
        ak && Ak.markWorkerFailed(), Zk(new Error(`${kk} stalled`))
      }), {
        once: !0
      }), (0, Tk.w)(uk, (() => {}), Zk);
      try {
        let Gk;
        try {
          Gk = await fetch(kk, {
            signal: Ck
          })
        } catch (rk) {
          throw new Error(`Fetching ${kk} failed: ${(0,Xk.i)(rk)}`)
        }
        const {
          ok: Vk,
          status: Yk,
          body: dk
        } = function(kk, ek) {
          try {
            const {
              ok: kk,
              status: Ck
            } = ek;
            return {
              ok: kk,
              status: Ck,
              body: Rk(Sk._, ek, [])
            }
          } catch {
            throw new Error(`${kk} came in a response a page script made`)
          }
        }(kk, Gk);
        if (!Vk) throw new Error(`Fetching ${kk} failed: HTTP ${Yk}`);
        wk();
        const uk = Rk(Sk.L, dk, []);
        Uk = uk;
        const Kk = () => {
          qk(uk)
        };
        for ((0, Tk.w)(Ak.decoded, Kk, Kk);;) {
          let ek;
          try {
            ek = await Rk(Sk.W, uk, [])
          } catch (rk) {
            throw new Error(`Downloading ${kk} failed: ${(0,Xk.i)(rk)}`)
          }
          if (ek.done) break;
          wk(), Ak.push(ek.value)
        }
        if (ak = !0, Ak.end(), await Ak.decoded, ik(), xk !== ek) throw new Error(`${kk} ended before its module did`)
      } catch (rk) {
        throw Pk(rk), Zk(rk), rk
      }
      Ak.terminate();
      try {
        Rk(Qk, dk, [])
      } catch {}
      const bk = await uk;
      return void 0 !== Gk && await (0, Sk.u)(kk, new Sk.l(Yk), {
        sha256: Gk.sha256,
        onMismatch: () => {}
      }), bk
    }

    function qk(kk) {
      try {
        (0, Sk.S)(kk.cancel())
      } catch {}
    }
    const bk = ".zst.bin",
      rk = 1e3;
    let Mk = !1;

    function jk() {
      Mk = !0
    }
    let Lk = null;

    function zk(kk) {
      return Lk ??= function() {
        const kk = new Map,
          ek = "bloxd_wasm_webgpu:6449215,bloxd_wasm_webgl:6945762,bloxd_wasm_webgl1:5608811,bloxd_wasm_workers:601215,bloxd_wasm_models:482059,bloxd_wasm_client:4116227";
        for (const Ck of ek?.split(",") ?? []) {
          const [ek = "", Xk] = Ck.split(":"), Sk = Number(Xk);
          Number.isInteger(Sk) && Sk > 0 && kk.set(ek, Sk)
        }
        return kk
      }(), Lk.get(kk)
    }
    async function hk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Gk = zk(kk.name);
      if (void 0 === Gk) return sk(await Ik(kk, ek, Ck), "cold-wasm");
      const Vk = Zk && !Mk ? new Ak : null;
      let Yk;
      try {
        if ((0, ik.e)(kk.url()) && await async function(kk) {
            const ek = new AbortController;
            let Ck;
            const Xk = (0, Tk.j)((kk => {
              Ck = setTimeout((() => {
                ek.abort(), kk(null)
              }), rk)
            }));
            try {
              const Ck = fetch(kk.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: ek.signal
                }),
                wk = await (0, Tk.u)([Ck, Xk]);
              return !!wk?.ok && ((0, Sk.S)(wk.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Ck)
            }
          }(kk.url())) return Vk?.stop(), await async function(kk, ek, Ck, Sk) {
          let Tk = !1;
          const ik = Ck && {
            sha256: Ck.sha256,
            onMismatch: () => {
              Tk = !0
            }
          };
          try {
            return sk(await Ik(kk, ik, {
              ...Sk,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Gk) {
            const ik = await tk(kk, ek, Ck, null);
            if (null === ik) {
              if (!Tk) throw Gk;
              console.warn(`${(0,Xk.i)(Gk)}: downloading it again past the HTTP cache`);
              const ek = await Ik(kk, Ck, {
                ...Sk,
                reload: !0
              });
              return Ck?.onReloaded?.(), sk(ek, "warm-reloaded")
            }
            return console.warn(`${kk.url().href} from the HTTP cache failed: ${(0,Xk.i)(Gk)}: loaded its copy instead`), (0, wk.f)(kk), sk(ik, Tk ? "warm-refused" : "warm-broken")
          }
        }(kk, Gk, ek, Ck);
        Yk = await tk(kk, Gk, ek, Vk)
      } finally {
        Vk?.stop()
      }
      return null !== Yk ? ((0, wk.i)(kk), sk(Yk, "cold-worker")) : sk(await Ik(kk, ek, Ck), "cold-wasm")
    }
    async function Dk(kk) {
      const ek = kk.url(),
        Ck = void 0 !== zk(kk.name);
      Ck && (0, ik.e)(ek) || await (0, Sk.E)((Ck ? Ek(kk) : null) ?? ek, {
        priority: "low",
        keep: !1
      })
    }

    function Ek(kk) {
      return !Mk && Zk && ck() ? `${kk.url().href}${bk}` : null
    }

    function sk(kk, ek) {
      return {
        __proto__: null,
        module: kk,
        path: ek
      }
    }

    function Ik(kk, ek, Ck) {
      return void 0 === zk(kk.name) ? (0, Sk.A)(kk.url(), ek, Ck) : (0, Sk.A)(kk.url(), ek, {
        ...Ck,
        hideThen: !0,
        onDownloaded: () => {
          (0, ik.m)(kk.url()), Ck.onDownloaded?.()
        }
      })
    }
    async function tk(kk, ek, Ck, Tk) {
      const wk = Ek(kk);
      if (null === wk) return null;
      try {
        return await (0, Sk.ab)(wk, ((kk, Xk, Sk) => ak(wk, ek, kk, Xk, Sk, Ck, Tk)))
      } catch (ik) {
        return console.warn(`${(0,Xk.i)(ik)}: loading ${kk.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);