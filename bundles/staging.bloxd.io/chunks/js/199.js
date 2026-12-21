export const id = 199;
export const ids = [199];
export const modules = {
  43970: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      h: () => ck
    });
    var rk = jk(41356),
      Yk = jk(43978),
      Qk = jk(5971),
      wk = jk(3134);

    function Tk() {
      (0, wk.h)() && (0, rk.j)()
    }

    function ck() {
      (0, Qk.i)() && (0, Yk.k)()
    }
  },
  43998: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => yk,
      f: () => Uk
    });
    var rk = jk(44005),
      Yk = jk(43951),
      Qk = jk(6883),
      wk = jk(1026),
      Tk = jk(41620),
      ck = jk(43970);
    async function yk(kk, Rk) {
      return await Promise.all([(0, Qk.h)(void 0, !0), (0, wk.k)()]), (0, ck.d)(), (0, ck.h)(), (0, rk.p)(kk, Yk.g, {
        ...Rk,
        memoryMaximumBytes: (0, Tk.l)()
      })
    }
    async function Uk() {
      return await (0, Qk.h)(void 0, !0), (0, rk.u)((0, Tk.l)())
    }
  },
  43967: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/bloxd_wasm_models_bg.5725eb8f79ca69bbd0fe.wasm"
  },
  43958: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/bloxd_wasm_workers_bg.3b35e6de51488d47b83e.wasm"
  },
  44005: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => bk,
      g: () => lk,
      j: () => Kk,
      n: () => Lk,
      o: () => qk,
      p: () => Dk,
      s: () => Bk,
      u: () => dk
    });
    var rk = jk(3369),
      Yk = jk(3390),
      Qk = jk(41356),
      wk = jk(10114),
      Tk = jk(7623),
      ck = jk(43978);
    let yk = null,
      Uk = !1;
    const Ak = new Map,
      Ck = new Map;
    let Ek = null;

    function Gk(kk) {
      const Rk = Rk => kk.filter((kk => Ak.get(kk)?.state === Rk)).length,
        jk = Rk("compiled");
      return jk > 0 && jk === kk.length ? "compiled" : jk + Rk("compiling") > 0 ? "compiling" : "none"
    }

    function Lk() {
      return Ek ?? Gk([...Ak.keys()])
    }

    function Dk(kk, Rk, jk) {
      if (null === yk) yk = Sk(kk, Rk, jk?.memoryMaximumBytes);
      else if (function(kk, Rk, jk) {
          Rk !== kk.build ? console.warn(`Bloxd wasm: ${Rk.name} was asked for after ${kk.build.name} started loading, which this thread keeps`) : jk.name !== kk.workers.name && console.warn(`Bloxd wasm: ${jk.name} was asked for workers after ${kk.workers.name}, which this thread keeps`)
        }(yk, kk, Rk), yk.recycled && null !== yk.DA.compiled) return yk = Ik(yk.build, yk.workers, yk.DA.compiled, jk?.memoryMaximumBytes ?? yk.memoryMaximumBytes), yk.loaded;
      return jk?.reloadFailedDownload && !Uk && (0, rk.N)() && (Uk = !0, yk = Sk(yk.build, yk.workers, yk.memoryMaximumBytes)), yk.loaded
    }

    function bk() {
      return null !== yk && !yk.recycled && null !== yk.DA.compiled && "ready" === (0, rk.s)() && (0, rk.i)() === yk.build && "function" === typeof yk.build.bindings.oC
    }

    function Bk() {
      return !(null === yk || !bk()) && (yk.build.bindings.oC(), (0, rk.Q)(), Ck.clear(), yk = {
        ...yk,
        loaded: (0, Yk.f)((kk => {
          kk(!1)
        })),
        recycled: !0
      }, !0)
    }

    function Ik(kk, Rk, jk, Yk) {
      const Qk = (0, rk.x)((() => ((0, Tk.r)(), Ck.clear(), Ck.set(kk.name, {
        path: "DA",
        ms: 0
      }), Ck.set(Rk.name, {
        path: "DA",
        ms: 0
      }), Promise.resolve(jk))), kk, Yk);
      return {
        build: kk,
        workers: Rk,
        memoryMaximumBytes: Yk,
        loaded: Qk,
        DA: {
          compiled: jk
        },
        recycled: !1
      }
    }

    function dk(kk) {
      if (null === yk) return (0, Yk.f)((kk => {
        kk(!1)
      }));
      if (!yk.recycled && (0, rk.L)()) {
        const {
          build: Rk,
          workers: jk,
          DA: rk
        } = yk, Yk = kk ?? yk.memoryMaximumBytes;
        yk = null === rk.compiled ? Sk(Rk, jk, Yk) : Ik(Rk, jk, rk.compiled, Yk)
      }
      return yk.loaded
    }

    function lk(kk, Rk) {
      if (null !== yk) return (0, Yk.c)([]);
      const jk = kk.filter((kk => !Ak.has(kk.name))).map((kk => {
        const jk = new AbortController,
          rk = () => {
            Tk.downloaded = !1, null !== yk && jk.abort()
          },
          Tk = {
            compiled: (0, Qk.c)((() => (0, ck.b)(kk, (0, wk.d)(kk.name, "ahead"), {
              priority: Rk,
              ij: jk.signal,
              onDownloaded: () => {
                Tk.downloaded = !0
              },
              onRefetch: rk,
              retries: {
                onRetry: rk
              }
            }))),
            cancel: jk,
            downloaded: !1,
            state: "compiling"
          };
        return Ak.set(kk.name, Tk), (0, Yk.f)((Rk => {
          (0, Yk.m)(Tk.compiled, (() => {
            Tk.downloaded = !0, Tk.state = "compiled", Rk()
          }), (rk => {
            Tk.state = "failed", jk.signal.aborted || console.warn(`Bloxd wasm: ${kk.name}'s compile ahead of the load failed: the load compiles it afresh`, rk), Rk()
          }))
        }))
      }));
      return (0, Yk.c)(jk)
    }

    function Sk(kk, Rk, jk) {
      Ek ??= Gk(Rk.name === kk.name ? [kk.name] : [kk.name, Rk.name]);
      const Qk = {
          compiled: null
        },
        wk = (0, rk.x)((async () => {
          (0, Tk.r)(), Ck.clear();
          const jk = nk(kk),
            rk = Rk.name === kk.name ? jk : nk(Rk);
          for (const {
              cancel: kk
            }
            of Ak.values()) kk.abort();
          Ak.clear(), await (0, Yk.c)([jk, rk]);
          const wk = await jk,
            ck = await rk;
          return (0, Tk.r)(), Qk.compiled = {
            module: wk,
            workerModule: ck
          }, Qk.compiled
        }), kk, jk);
      return {
        build: kk,
        workers: Rk,
        memoryMaximumBytes: jk,
        loaded: wk,
        DA: Qk,
        recycled: !1
      }
    }

    function qk(kk) {
      return Ck.get(kk)
    }

    function nk(kk) {
      let Rk = performance.now();
      const jk = Ak.get(kk.name);
      Ak.delete(kk.name);
      const rk = !0 === jk?.downloaded ? jk : void 0;
      return void 0 !== jk && void 0 === rk && jk.cancel.abort(), (0, Yk.f)(((jk, wk) => {
        const Tk = (rk, Yk) => {
            Ck.set(kk.name, {
              path: Yk,
              ms: performance.now() - Rk
            }), jk(rk)
          },
          ck = () => {
            (0, Yk.m)(ak(kk, "load", {}, (() => {
              (0, Qk.g)() && (Rk = performance.now())
            })), (kk => {
              let {
                module: Rk,
                path: jk
              } = kk;
              Tk(Rk, jk)
            }), wk)
          };
        void 0 === rk ? ck() : (0, Yk.m)(rk.compiled, (kk => {
          Tk(kk, "ahead")
        }), ck)
      }))
    }
    async function Kk(kk, Rk) {
      const {
        module: jk
      } = await ak(kk, "optional", {
        retries: Rk
      });
      return jk
    }
    async function ak(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        rk = arguments.length > 3 ? arguments[3] : void 0;
      const Yk = () => (rk?.(), (0, ck.d)(kk, (0, wk.d)(kk.name, Rk), jk));
      return await ("optional" === Rk ? (0, Qk.d)(Yk) : (0, Qk.c)(Yk))
    }
  },
  43951: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      g: () => rk
    });
    const rk = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new jk.U(jk(43958))
      }
    };
    const Yk = {
      name: "bloxd_wasm_models",
      url: function() {
        return new jk.U(jk(43967))
      }
    }
  },
  41356: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      d: () => yk,
      g: () => Uk,
      j: () => Qk
    });
    var rk = jk(3390);
    let Yk = null;

    function Qk() {
      if (null === Yk) {
        const kk = (0, rk.f)((kk => {
          kk()
        }));
        Yk = {
          core: kk,
          optional: kk
        }
      }
    }

    function wk(kk) {
      return (0, rk.f)((Rk => {
        const jk = () => {
          Rk()
        };
        (0, rk.m)(kk, jk, jk)
      }))
    }

    function Tk(kk, Rk) {
      return (0, rk.f)(((jk, Yk) => {
        const Qk = () => {
          let kk;
          try {
            kk = Rk()
          } catch (Qk) {
            return void Yk(Qk)
          }(0, rk.m)(kk, jk, Yk)
        };
        (0, rk.m)(kk, Qk, Qk)
      }))
    }

    function ck(kk) {
      if (null === Yk) return kk();
      const Rk = Tk(Yk.core, kk);
      return Yk.core = wk(Rk), Rk
    }

    function yk(kk) {
      if (null === Yk) return kk();
      const Rk = Yk.optional,
        jk = Tk((0, rk.f)((kk => {
          const jk = () => {
              kk()
            },
            Qk = () => {
              (0, rk.m)((0, rk.f)((kk => {
                const Rk = () => {
                  const jk = Yk?.core;
                  if (void 0 === jk) return void kk();
                  const Qk = () => {
                    Yk?.core === jk ? kk() : Rk()
                  };
                  (0, rk.m)(jk, Qk, Qk)
                };
                Rk()
              })), jk, jk)
            };
          (0, rk.m)(Rk, Qk, Qk)
        })), kk);
      return Yk.optional = wk(jk), jk
    }

    function Uk() {
      return null !== Yk
    }
  },
  10114: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(3373);
    const Yk = {
      bloxd_wasm: () => "98d28265b77a5057e373a661f7a2caa0678147d4d47e3da4620a942b4ed0429d",
      bloxd_wasm_client: () => "cc40583641b5bee0d03c64c3d1a0ef81fd378238a797cf5d20d5ad6349b535f5",
      bloxd_wasm_workers: () => "14ff90a2cf0672bb8906091e2285e1c13241fb57ce88eb51e2b3d8a1fd3a9272",
      bloxd_wasm_models: () => "6b98ce6a128c9a234fc14273598ec118b7ffbe4a697bd5eb6e4c9825a9af51e1",
      bloxd_wasm_webgpu: () => "da83e0b83a9ca19a4500cdd444647d6bed25eacd5af9927dd35f47e3022aa7af",
      bloxd_wasm_webgl: () => "5cfe6f748879e889d8af50f31ee0da7ac8af4bea5e23baa841718d049a3daad8",
      bloxd_wasm_webgl1: () => "57c35e645e7655ace7a199497f3ec667b9519c2f8e40b437d5f5b147ef39391e",
      bloxd_wasm_replay: () => "3ed44889e63edad7fd7cc3effc96a628c53304f539792417fd701bd63b9b2662",
      bloxd_wasm_recorder: () => "8ba45dde72694ba340c2709962dfb03b33930b0677f76dfa4605ba8466e11f60",
      bloxd_wasm_anim: () => "4c020fadd517db97192de43dc408576a662cd60620f91da78aed06591106e044",
      bloxd_wasm_textures: () => "cb0d618701161dd5ebf7e60d031094649b287fc3147a75f27b6993cdf2df5627",
      bloxd_wasm_shader_pack: () => "afa960d6520746def8bc5c13c32ce0538aed015788e3831f5235bf0fbe83d084"
    };
    var Qk = jk(7623);

    function wk(kk, Rk) {
      const jk = Object.prototype.hasOwnProperty.call(Yk, kk) ? Yk[kk]() : void 0;
      if (void 0 !== jk) return {
        sha256: jk,
        onMismatch: () => {
          (0, Qk.o)(kk, Rk)
        },
        onReloaded: () => {
          (0, Qk.o)(kk, "reload")
        }
      };
      throw new rk.j(`${kk} has no release digest, so this build refuses it`)
    }
  },
  43983: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      f: () => Ak,
      h: () => yk,
      i: () => ck
    });
    var rk = jk(3382),
      Yk = jk(3373),
      Qk = jk(43991);
    const wk = new Map;
    let Tk = null;

    function ck(kk) {
      const Rk = kk.url();
      wk.set(Rk.href, {
        url: Rk,
        replace: !0 === wk.get(Rk.href)?.replace
      })
    }

    function yk(kk) {
      const Rk = kk.url();
      (0, Qk.f)(Rk), wk.set(Rk.href, {
        url: Rk,
        replace: !0
      })
    }

    function Uk() {
      let kk = 0;
      for (const {
          url: Rk,
          replace: jk
        }
        of wk.values())(0, Qk.d)(Rk, jk) && kk++;
      return {
        due: wk.size - kk,
        filledBefore: kk
      }
    }

    function Ak() {
      return Tk ??= async function() {
        const kk = {
          downloaded: 0,
          failed: 0
        };
        for (const [jk, {
            url: Tk,
            replace: ck
          }] of [...wk])
          if ((0, Qk.d)(Tk, ck)) wk.delete(jk);
          else {
            try {
              await (0, Yk.E)(Tk, {
                priority: "low",
                cache: ck ? "reload" : "default",
                keep: !1
              })
            } catch (Rk) {
              console.warn(`Bloxd wasm: ${jk} didn't download for the HTTP cache: its next load takes its copy again: ${(0,rk.f)(Rk)}`), kk.failed++;
              continue
            }
            wk.delete(jk), (0, Qk.l)(Tk, ck), kk.downloaded++
          } return kk
      }().finally((() => {
        Tk = null
      })), Tk
    }
  },
  43991: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      d: () => Lk,
      f: () => Ek,
      i: () => Ck,
      l: () => Dk
    });
    const rk = "bloxd-wasmDownloaded",
      Yk = "bloxd-wasmFilled",
      Qk = 12;

    function wk(kk) {
      return kk.pathname.slice(kk.pathname.lastIndexOf("/") + 1)
    }

    function Tk(kk) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const Rk = JSON.parse(localStorage.getItem(kk) ?? "[]");
        return Array.isArray(Rk) ? Rk.filter((kk => "string" === typeof kk)) : []
      } catch (Rk) {
        return console.warn(`Bloxd wasm: the record ${kk} could not be read: taking it as empty`, Rk), null
      }
    }

    function ck(kk, Rk, jk) {
      try {
        localStorage.setItem(kk, JSON.stringify(Rk.slice(-Qk)))
      } catch (rk) {
        console.warn(`Bloxd wasm: ${jk}`, rk)
      }
    }

    function yk(kk, Rk) {
      return kk.filter((kk => kk !== Rk))
    }

    function Uk(kk, Rk, jk) {
      const rk = Tk(kk);
      null !== rk && ck(kk, [...yk(rk, Rk), Rk], jk)
    }

    function Ak(kk) {
      return function(kk, Rk) {
        return Tk(kk)?.includes(wk(Rk)) ?? !1
      }(rk, kk)
    }

    function Ck(kk) {
      Uk(rk, wk(kk), `${wk(kk)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Ek(kk) {
      const Rk = Tk(rk),
        jk = wk(kk);
      !0 === Rk?.includes(jk) && ck(rk, yk(Rk, jk), `${jk} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Gk(kk, Rk) {
      return Rk ? `${wk(kk)}#replace` : wk(kk)
    }

    function Lk(kk, Rk) {
      return Tk(Yk)?.includes(Gk(kk, Rk)) ?? !1
    }

    function Dk(kk, Rk) {
      Uk(Yk, Gk(kk, Rk), `${wk(kk)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Ck(kk)
    }
  },
  43978: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Nk,
      b: () => Vk,
      g: () => vk,
      k: () => Xk
    });
    var rk = jk(3382),
      Yk = jk(3373),
      Qk = jk(3390),
      wk = jk(43983),
      Tk = jk(43991),
      ck = jk(7623);
    const yk = Reflect.apply,
      Uk = "undefined" === typeof Worker ? void 0 : Worker,
      Ak = Uk?.prototype.postMessage,
      Ck = Uk?.prototype.terminate,
      Ek = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Gk = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Lk = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Dk = function() {
        try {
          return (0, ck.i)(Uk, "Worker", !0) && (0, ck.i)(Ak, "postMessage") && (0, ck.i)(Ck, "terminate") && (0, ck.i)(Lk, "buffer") && void 0 !== Ek && void 0 !== Gk
        } catch {
          return !1
        }
      }();
    let bk = !1;

    function Bk() {
      return Dk && !bk
    }
    class Ik {
      worker = null;
      failed = !1;
      constructor() {
        if (Bk()) try {
          this.worker = lk(), yk(Ek, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const kk = this.worker;
        if (this.worker = null, null !== kk && this.failed) throw yk(Ck, kk, []), new Error("it did not run");
        return kk
      }
      stop() {
        const kk = this.worker;
        this.worker = null, null !== kk && yk(Ck, kk, [])
      }
    }
    class dk {
      decoded;
      worker;
      reject;
      constructor(kk, Rk, jk, wk, Tk) {
        try {
          this.worker = Tk?.take() ?? lk()
        } catch (Uk) {
          throw bk = !0, new Error(`The zstd decoder's worker did not start: ${(0,rk.f)(Uk)}`)
        }
        const ck = this.worker;
        this.decoded = (0, Qk.f)(((Rk, Qk) => {
          this.reject = Qk;
          const Tk = (kk, Rk) => {
            yk(Ek, ck, [kk, Rk])
          };
          Tk("message", (kk => {
            wk();
            try {
              const Qk = yk(Gk, kk, []);
              if (!0 === Qk) Rk();
              else {
                if ("string" === typeof Qk) throw Qk.startsWith(rk.b) && (bk = !0), new Error(Qk);
                jk(Qk, yk(Yk.r, Qk, []))
              }
            } catch (Uk) {
              Qk(Uk)
            }
          })), Tk("error", (() => {
            bk = !0, Qk(new Error("The zstd decoder's worker did not run"))
          })), Tk("messageerror", (() => {
            Qk(new Error(`${kk}'s decoder sent a piece that could not be read`))
          }))
        })), (0, Yk.R)(this.decoded), yk(Ak, ck, [
          [kk, Rk]
        ])
      }
      push(kk) {
        yk(Ak, this.worker, [kk, [yk(Lk, kk, [])]])
      }
      end() {
        yk(Ak, this.worker, [null])
      }
      markWorkerFailed() {
        bk = !0
      }
      fail(kk) {
        this.reject(kk), this.terminate()
      }
      terminate() {
        yk(Ck, this.worker, [])
      }
    }

    function lk() {
      if (globalThis.Worker !== Uk) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(jk.p + jk.u(97), jk.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Sk = Reflect.apply,
      qk = ArrayBuffer,
      nk = "undefined" === typeof Response ? void 0 : Response,
      Kk = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      ak = function() {
        let kk;
        void 0 !== Kk && new Kk({
          __proto__: null,
          start(Rk) {
            const {
              enqueue: jk,
              close: rk,
              error: Yk
            } = Object.getPrototypeOf(Rk);
            kk = {
              enqueue: jk,
              close: rk,
              error: Yk
            }
          }
        }, {
          __proto__: null
        });
        return kk
      }(),
      pk = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== ak && (0, ck.i)(nk, "Response", !0) && (0, ck.i)(Kk, "ReadableStream", !0) && (0, ck.i)(ak.enqueue, "enqueue") && (0, ck.i)(ak.close, "close") && (0, ck.i)(ak.error, "error") && (0, ck.i)(Yk.V, "body") && (0, ck.i)(Yk.J, "getReader") && (0, ck.i)(Yk.U, "read")
        } catch {
          return !1
        }
      }();
    async function zk(kk, Rk, jk, wk, Tk, ck, yk) {
      const Uk = new qk(Rk),
        {
          controller: Ak,
          compiled: Ck
        } = function(kk) {
          try {
            let kk;
            const Rk = new Kk({
                __proto__: null,
                start(Rk) {
                  kk = Rk
                }
              }, {
                __proto__: null
              }),
              jk = new nk(Rk, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: kk,
              compiled: (0, Yk.R)((0, Yk.x)((0, Yk.ab)(jk)))
            }
          } catch (Rk) {
            throw new Error(`${kk} could not be streamed into a compile: ${(0,rk.f)(Rk)}`)
          }
        }(kk),
        {
          enqueue: Ek,
          close: Gk,
          error: Lk
        } = ak,
        Dk = kk => {
          try {
            Sk(Lk, Ak, [kk])
          } catch {}
        };
      let bk = 0;
      const Bk = (jk, rk) => {
        if (bk + rk > Rk) throw new Error(`${kk} decoded past its module's ${Rk} bytes`);
        Sk(Yk.Z, new Yk.n(Uk), [new Yk.n(jk), bk]);
        try {
          Sk(Ek, Ak, [new Yk.n(Uk, bk, rk)])
        } catch {}
        bk += rk
      };
      let Ik, lk;
      try {
        Ik = new dk(kk, Rk, Bk, wk, yk)
      } catch (Zk) {
        throw Dk(Zk), Zk
      }
      const pk = kk => {
        Ik.fail(kk), void 0 !== lk && Fk(lk)
      };
      let zk = !1;
      jk.addEventListener("abort", (() => {
        zk && Ik.markWorkerFailed(), pk(new Error(`${kk} stalled`))
      }), {
        once: !0
      }), (0, Qk.m)(Ck, (() => {}), pk);
      try {
        let ck;
        try {
          ck = await fetch(kk, {
            signal: jk
          })
        } catch (Zk) {
          throw new Error(`Fetching ${kk} failed: ${(0,rk.f)(Zk)}`)
        }
        const {
          ok: yk,
          status: Uk,
          body: Ak
        } = function(kk, Rk) {
          try {
            const {
              ok: kk,
              status: jk
            } = Rk;
            return {
              ok: kk,
              status: jk,
              body: Sk(Yk.V, Rk, [])
            }
          } catch {
            throw new Error(`${kk} came in a response a page script made`)
          }
        }(kk, ck);
        if (!yk) throw new Error(`Fetching ${kk} failed: HTTP ${Uk}`);
        wk();
        const Ck = Sk(Yk.J, Ak, []);
        lk = Ck;
        const Ek = () => {
          Fk(Ck)
        };
        for ((0, Qk.m)(Ik.decoded, Ek, Ek);;) {
          let Rk;
          try {
            Rk = await Sk(Yk.U, Ck, [])
          } catch (Zk) {
            throw new Error(`Downloading ${kk} failed: ${(0,rk.f)(Zk)}`)
          }
          if (Rk.done) break;
          wk(), Ik.push(Rk.value)
        }
        if (zk = !0, Ik.end(), await Ik.decoded, Tk(), bk !== Rk) throw new Error(`${kk} ended before its module did`)
      } catch (Zk) {
        throw Dk(Zk), pk(Zk), Zk
      }
      Ik.terminate();
      try {
        Sk(Gk, Ak, [])
      } catch {}
      const Hk = await Ck;
      return void 0 !== ck && await (0, Yk.v)(kk, new Yk.n(Uk), {
        sha256: ck.sha256,
        onMismatch: () => {}
      }), Hk
    }

    function Fk(kk) {
      try {
        (0, Yk.R)(kk.cancel())
      } catch {}
    }
    const Hk = ".zst.bin",
      Zk = 1e3;
    let tk = !1;

    function Xk() {
      tk = !0
    }
    let xk = null;

    function Jk(kk) {
      return xk ??= function() {
        const kk = new Map,
          Rk = "bloxd_wasm_webgpu:6132461,bloxd_wasm_webgl:6605639,bloxd_wasm_webgl1:5321678,bloxd_wasm_workers:222745,bloxd_wasm_models:479536,bloxd_wasm_client:3895983";
        for (const jk of Rk?.split(",") ?? []) {
          const [Rk = "", rk] = jk.split(":"), Yk = Number(rk);
          Number.isInteger(Yk) && Yk > 0 && kk.set(Rk, Yk)
        }
        return kk
      }(), xk.get(kk)
    }
    async function Nk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ck = Jk(kk.name);
      if (void 0 === ck) return ik(await Vk(kk, Rk, jk), "cold-wasm");
      const yk = pk && !tk ? new Ik : null;
      let Uk;
      try {
        if ((0, Tk.c)(kk.url()) && await async function(kk) {
            const Rk = new AbortController;
            let jk;
            const rk = (0, Qk.f)((kk => {
              jk = setTimeout((() => {
                Rk.abort(), kk(null)
              }), Zk)
            }));
            try {
              const jk = fetch(kk.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Rk.signal
                }),
                wk = await (0, Qk.l)([jk, rk]);
              return !!wk?.ok && ((0, Yk.R)(wk.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(jk)
            }
          }(kk.url())) return yk?.stop(), await async function(kk, Rk, jk, Yk) {
          let Qk = !1;
          const Tk = jk && {
            sha256: jk.sha256,
            onMismatch: () => {
              Qk = !0
            }
          };
          try {
            return ik(await Vk(kk, Tk, {
              ...Yk,
              reloadOnMismatch: !1
            }), "warm")
          } catch (ck) {
            const Tk = await sk(kk, Rk, jk, null);
            if (null === Tk) {
              if (!Qk) throw ck;
              console.warn(`${(0,rk.f)(ck)}: downloading it again past the HTTP cache`);
              const Rk = await Vk(kk, jk, {
                ...Yk,
                reload: !0
              });
              return jk?.onReloaded?.(), ik(Rk, "warm-reloaded")
            }
            return console.warn(`${kk.url().href} from the HTTP cache failed: ${(0,rk.f)(ck)}: loaded its copy instead`), (0, wk.h)(kk), ik(Tk, Qk ? "warm-refused" : "warm-broken")
          }
        }(kk, ck, Rk, jk);
        Uk = await sk(kk, ck, Rk, yk)
      } finally {
        yk?.stop()
      }
      return null !== Uk ? ((0, wk.i)(kk), ik(Uk, "cold-worker")) : ik(await Vk(kk, Rk, jk), "cold-wasm")
    }
    async function vk(kk) {
      const Rk = kk.url(),
        jk = void 0 !== Jk(kk.name);
      jk && (0, Tk.c)(Rk) || await (0, Yk.E)((jk ? fk(kk) : null) ?? Rk, {
        priority: "low",
        keep: !1
      })
    }

    function fk(kk) {
      return !tk && pk && Bk() ? `${kk.url().href}${Hk}` : null
    }

    function ik(kk, Rk) {
      return {
        __proto__: null,
        module: kk,
        path: Rk
      }
    }

    function Vk(kk, Rk, jk) {
      return void 0 === Jk(kk.name) ? (0, Yk.D)(kk.url(), Rk, jk) : (0, Yk.D)(kk.url(), Rk, {
        ...jk,
        hideThen: !0,
        onDownloaded: () => {
          (0, Tk.i)(kk.url()), jk.onDownloaded?.()
        }
      })
    }
    async function sk(kk, Rk, jk, Qk) {
      const wk = fk(kk);
      if (null === wk) return null;
      try {
        return await (0, Yk.$)(wk, ((kk, rk, Yk) => zk(wk, Rk, kk, rk, Yk, jk, Qk)))
      } catch (Tk) {
        return console.warn(`${(0,rk.f)(Tk)}: loading ${kk.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);