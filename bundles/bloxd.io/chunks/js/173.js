export const id = 173;
export const ids = [173];
export const modules = {
  41998: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef,
      e: () => af
    });
    var bf = If(39553),
      ef = If(42e3),
      Lf = If(5315),
      nf = If(2850);

    function Ef() {
      (0, nf.h)() && (0, bf.k)()
    }

    function af() {
      (0, Lf.j)() && (0, ef.h)()
    }
  },
  42015: (ff, tf, If) => {
    If.d(tf, {
      c: () => df,
      e: () => sf
    });
    var bf = If(42022),
      ef = If(41984),
      Lf = If(6172),
      nf = If(987),
      Ef = If(39803),
      af = If(41998);
    async function df(ff, tf) {
      return await Promise.all([(0, Lf.h)(void 0, !0), (0, nf.l)()]), (0, af.c)(), (0, af.e)(), (0, bf.r)(ff, ef.h, {
        ...tf,
        memoryMaximumBytes: (0, Ef.o)()
      })
    }
    async function sf() {
      return await (0, Lf.h)(void 0, !0), (0, bf.w)((0, Ef.o)())
    }
  },
  41994: (ff, tf, If) => {
    ff.exports = If.p + "static/media/bloxd_wasm_models_bg.5a5d21654d418cdff383.wasm"
  },
  41986: (ff, tf, If) => {
    ff.exports = If.p + "static/media/bloxd_wasm_workers_bg.1ad83a2f9fc2b5ff1fe7.wasm"
  },
  42022: (ff, tf, If) => {
    If.d(tf, {
      d: () => wf,
      h: () => Tf,
      j: () => lf,
      l: () => of,
      o: () => kf,
      r: () => Cf,
      s: () => Uf,
      w: () => rf
    });
    var bf = If(3087),
      ef = If(3101),
      Lf = If(39553),
      nf = If(8754),
      Ef = If(6818),
      af = If(42e3);
    let df = null,
      sf = !1;
    const Df = new Map,
      zf = new Map;
    let uf = null;

    function Xf(ff) {
      const tf = tf => ff.filter((ff => Df.get(ff)?.state === tf)).length,
        If = tf("compiled");
      return If > 0 && If === ff.length ? "compiled" : If + tf("compiling") > 0 ? "compiling" : "none"
    }

    function of() {
      return uf ?? Xf([...Df.keys()])
    }

    function Cf(ff, tf, If) {
      if (null === df) df = Of(ff, tf, If?.memoryMaximumBytes);
      else if (function(ff, tf, If) {
          tf !== ff.build ? console.warn(`Bloxd wasm: ${tf.name} was asked for after ${ff.build.name} started loading, which this thread keeps`) : If.name !== ff.workers.name && console.warn(`Bloxd wasm: ${If.name} was asked for workers after ${ff.workers.name}, which this thread keeps`)
        }(df, ff, tf), df.recycled && null !== df.ls.compiled) return df = Jf(df.build, df.workers, df.ls.compiled, If?.memoryMaximumBytes ?? df.memoryMaximumBytes), df.loaded;
      return If?.reloadFailedDownload && !sf && (0, bf.V)() && (sf = !0, df = Of(df.build, df.workers, df.memoryMaximumBytes)), df.loaded
    }

    function wf() {
      return null !== df && !df.recycled && null !== df.ls.compiled && "ready" === (0, bf.t)() && (0, bf.j)() === df.build && "function" === typeof df.build.bindings.mD
    }

    function Uf() {
      return !(null === df || !wf()) && (df.build.bindings.mD(), (0, bf.X)(), zf.clear(), df = {
        ...df,
        loaded: (0, ef.g)((ff => {
          ff(!1)
        })),
        recycled: !0
      }, !0)
    }

    function Jf(ff, tf, If, ef) {
      const Lf = (0, bf.E)((() => ((0, Ef.n)(), zf.clear(), zf.set(ff.name, {
        path: "ls",
        ms: 0
      }), zf.set(tf.name, {
        path: "ls",
        ms: 0
      }), Promise.resolve(If))), ff, ef);
      return {
        build: ff,
        workers: tf,
        memoryMaximumBytes: ef,
        loaded: Lf,
        ls: {
          compiled: If
        },
        recycled: !1
      }
    }

    function rf(ff) {
      if (null === df) return (0, ef.g)((ff => {
        ff(!1)
      }));
      if (!df.recycled && (0, bf.U)()) {
        const {
          build: tf,
          workers: If,
          ls: bf
        } = df, ef = ff ?? df.memoryMaximumBytes;
        df = null === bf.compiled ? Of(tf, If, ef) : Jf(tf, If, bf.compiled, ef)
      }
      return df.loaded
    }

    function Tf(ff, tf) {
      if (null !== df) return (0, ef.e)([]);
      const If = ff.filter((ff => !Df.has(ff.name))).map((ff => {
        const If = new AbortController,
          bf = () => {
            Ef.downloaded = !1, null !== df && If.abort()
          },
          Ef = {
            compiled: (0, Lf.e)((() => (0, af.b)(ff, (0, nf.e)(ff.name, "ahead"), {
              priority: tf,
              Ht: If.signal,
              onDownloaded: () => {
                Ef.downloaded = !0
              },
              onRefetch: bf,
              retries: {
                onRetry: bf
              }
            }))),
            cancel: If,
            downloaded: !1,
            state: "compiling"
          };
        return Df.set(ff.name, Ef), (0, ef.g)((tf => {
          (0, ef.s)(Ef.compiled, (() => {
            Ef.downloaded = !0, Ef.state = "compiled", tf()
          }), (bf => {
            Ef.state = "failed", If.signal.aborted || console.warn(`Bloxd wasm: ${ff.name}'s compile ahead of the load failed: the load compiles it afresh`, bf), tf()
          }))
        }))
      }));
      return (0, ef.e)(If)
    }

    function Of(ff, tf, If) {
      uf ??= Xf(tf.name === ff.name ? [ff.name] : [ff.name, tf.name]);
      const Lf = {
          compiled: null
        },
        nf = (0, bf.E)((async () => {
          (0, Ef.n)(), zf.clear();
          const If = Kf(ff),
            bf = tf.name === ff.name ? If : Kf(tf);
          for (const {
              cancel: ff
            }
            of Df.values()) ff.abort();
          Df.clear(), await (0, ef.e)([If, bf]);
          const nf = await If,
            af = await bf;
          return (0, Ef.n)(), Lf.compiled = {
            module: nf,
            workerModule: af
          }, Lf.compiled
        }), ff, If);
      return {
        build: ff,
        workers: tf,
        memoryMaximumBytes: If,
        loaded: nf,
        ls: Lf,
        recycled: !1
      }
    }

    function kf(ff) {
      return zf.get(ff)
    }

    function Kf(ff) {
      let tf = performance.now();
      const If = Df.get(ff.name);
      Df.delete(ff.name);
      const bf = !0 === If?.downloaded ? If : void 0;
      return void 0 !== If && void 0 === bf && If.cancel.abort(), (0, ef.g)(((If, nf) => {
        const Ef = (bf, ef) => {
            zf.set(ff.name, {
              path: ef,
              ms: performance.now() - tf
            }), If(bf)
          },
          af = () => {
            (0, ef.s)(Bf(ff, "load", {}, (() => {
              (0, Lf.j)() && (tf = performance.now())
            })), (ff => {
              let {
                module: tf,
                path: If
              } = ff;
              Ef(tf, If)
            }), nf)
          };
        void 0 === bf ? af() : (0, ef.s)(bf.compiled, (ff => {
          Ef(ff, "ahead")
        }), af)
      }))
    }
    async function lf(ff, tf) {
      const {
        module: If
      } = await Bf(ff, "optional", {
        retries: tf
      });
      return If
    }
    async function Bf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        bf = arguments.length > 3 ? arguments[3] : void 0;
      const ef = () => (bf?.(), (0, af.c)(ff, (0, nf.e)(ff.name, tf), If));
      return await ("optional" === tf ? (0, Lf.f)(ef) : (0, Lf.e)(ef))
    }
  },
  41984: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      h: () => bf
    });
    const bf = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new If.U(If(41986))
      }
    };
    const ef = {
      name: "bloxd_wasm_models",
      url: function() {
        return new If.U(If(41994))
      }
    }
  },
  39553: (ff, tf, If) => {
    If.d(tf, {
      e: () => af,
      f: () => df,
      j: () => sf,
      k: () => Lf
    });
    var bf = If(3101);
    let ef = null;

    function Lf() {
      if (null === ef) {
        const ff = (0, bf.g)((ff => {
          ff()
        }));
        ef = {
          core: ff,
          optional: ff
        }
      }
    }

    function nf(ff) {
      return (0, bf.g)((tf => {
        const If = () => {
          tf()
        };
        (0, bf.s)(ff, If, If)
      }))
    }

    function Ef(ff, tf) {
      return (0, bf.g)(((If, ef) => {
        const Lf = () => {
          let ff;
          try {
            ff = tf()
          } catch (Lf) {
            return void ef(Lf)
          }(0, bf.s)(ff, If, ef)
        };
        (0, bf.s)(ff, Lf, Lf)
      }))
    }

    function af(ff) {
      if (null === ef) return ff();
      const tf = Ef(ef.core, ff);
      return ef.core = nf(tf), tf
    }

    function df(ff) {
      if (null === ef) return ff();
      const tf = ef.optional,
        If = Ef((0, bf.g)((ff => {
          const If = () => {
              ff()
            },
            Lf = () => {
              (0, bf.s)((0, bf.g)((ff => {
                const tf = () => {
                  const If = ef?.core;
                  if (void 0 === If) return void ff();
                  const Lf = () => {
                    ef?.core === If ? ff() : tf()
                  };
                  (0, bf.s)(If, Lf, Lf)
                };
                tf()
              })), If, If)
            };
          (0, bf.s)(tf, Lf, Lf)
        })), ff);
      return ef.optional = nf(If), If
    }

    function sf() {
      return null !== ef
    }
  },
  8754: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf
    });
    var bf = If(3091);
    const ef = {
      bloxd_wasm: () => "42efe12087543225680282b7381b29361ba139b681d4fbe5ff47d8191db287a3",
      bloxd_wasm_client: () => "49c3ec4dce4952cff658cdc4bf616bd5d3b4f4e713a3667fa598897ed366ebc4",
      bloxd_wasm_workers: () => "eb64b18c163debb3cf64864c45cbb7bc645d5149074702526944a86b2a222a34",
      bloxd_wasm_models: () => "c159119937ad5c92a089ac4aaff49085e17bad73fe563891a87f266f10b9577c",
      bloxd_wasm_webgpu: () => "3de38877f89aaa9c2b623f3d63385f2b5d55eb296183cb3185295cf413330cc6",
      bloxd_wasm_webgl: () => "90386e8b168c15dcd9213cb470f9ea27575e6a662b3b4656cd4cd34bd2664ad4",
      bloxd_wasm_webgl1: () => "65218dad76e6aee51c0163041636b2354646515f06c297192f1474cfd2c4a0c2",
      bloxd_wasm_replay: () => "c32a7f1c92d2ff0dec3132aaaeca6055ec7d70a45ba509d48da6d33a8d79d1f4",
      bloxd_wasm_recorder: () => "b74096220506ae75770573e56410cbff435e71f14e930b185a28a395cae9c68a",
      bloxd_wasm_anim: () => "14d6533a7b5453d9c25ee8ae114b8c0c4eeb30c6c22a6e660af3b595a0e5ee16",
      bloxd_wasm_textures: () => "a696d858432541acb68125e21c4e68826e7d7cc96f271ee7677d0eba33096dae",
      bloxd_wasm_shader_pack: () => "a3e8dcd68d77d94d4753dba7a7145e9c5dc74c54a40986ab068ffd49dc237c51"
    };
    var Lf = If(6818);

    function nf(ff, tf) {
      const If = Object.prototype.hasOwnProperty.call(ef, ff) ? ef[ff]() : void 0;
      if (void 0 !== If) return {
        sha256: If,
        onMismatch: () => {
          (0, Lf.j)(ff, tf)
        },
        onReloaded: () => {
          (0, Lf.j)(ff, "reload")
        }
      };
      throw new bf.k(`${ff} has no release digest, so this build refuses it`)
    }
  },
  42005: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      d: () => Df,
      h: () => df,
      k: () => af
    });
    var bf = If(3097),
      ef = If(3091),
      Lf = If(42013);
    const nf = new Map;
    let Ef = null;

    function af(ff) {
      const tf = ff.url();
      nf.set(tf.href, {
        url: tf,
        replace: !0 === nf.get(tf.href)?.replace
      })
    }

    function df(ff) {
      const tf = ff.url();
      (0, Lf.j)(tf), nf.set(tf.href, {
        url: tf,
        replace: !0
      })
    }

    function sf() {
      let ff = 0;
      for (const {
          url: tf,
          replace: If
        }
        of nf.values())(0, Lf.h)(tf, If) && ff++;
      return {
        due: nf.size - ff,
        filledBefore: ff
      }
    }

    function Df() {
      return Ef ??= async function() {
        const ff = {
          downloaded: 0,
          failed: 0
        };
        for (const [If, {
            url: Ef,
            replace: af
          }] of [...nf])
          if ((0, Lf.h)(Ef, af)) nf.delete(If);
          else {
            try {
              await (0, ef.D)(Ef, {
                priority: "low",
                cache: af ? "reload" : "default",
                keep: !1
              })
            } catch (tf) {
              console.warn(`Bloxd wasm: ${If} didn't download for the HTTP cache: its next load takes its copy again: ${(0,bf.e)(tf)}`), ff.failed++;
              continue
            }
            nf.delete(If), (0, Lf.p)(Ef, af), ff.downloaded++
          } return ff
      }().finally((() => {
        Ef = null
      })), Ef
    }
  },
  42013: (ff, tf, If) => {
    If.d(tf, {
      d: () => Df,
      h: () => of,
      j: () => uf,
      l: () => zf,
      p: () => Cf
    });
    const bf = "bloxd-wasmDownloaded",
      ef = "bloxd-wasmFilled",
      Lf = 12;

    function nf(ff) {
      return ff.pathname.slice(ff.pathname.lastIndexOf("/") + 1)
    }

    function Ef(ff) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const tf = JSON.parse(localStorage.getItem(ff) ?? "[]");
        return Array.isArray(tf) ? tf.filter((ff => "string" === typeof ff)) : []
      } catch (tf) {
        return console.warn(`Bloxd wasm: the record ${ff} could not be read: taking it as empty`, tf), null
      }
    }

    function af(ff, tf, If) {
      try {
        localStorage.setItem(ff, JSON.stringify(tf.slice(-Lf)))
      } catch (bf) {
        console.warn(`Bloxd wasm: ${If}`, bf)
      }
    }

    function df(ff, tf) {
      return ff.filter((ff => ff !== tf))
    }

    function sf(ff, tf, If) {
      const bf = Ef(ff);
      null !== bf && af(ff, [...df(bf, tf), tf], If)
    }

    function Df(ff) {
      return function(ff, tf) {
        return Ef(ff)?.includes(nf(tf)) ?? !1
      }(bf, ff)
    }

    function zf(ff) {
      sf(bf, nf(ff), `${nf(ff)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function uf(ff) {
      const tf = Ef(bf),
        If = nf(ff);
      !0 === tf?.includes(If) && af(bf, df(tf, If), `${If} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Xf(ff, tf) {
      return tf ? `${nf(ff)}#replace` : nf(ff)
    }

    function of(ff, tf) {
      return Ef(ef)?.includes(Xf(ff, tf)) ?? !1
    }

    function Cf(ff, tf) {
      sf(ef, Xf(ff, tf), `${nf(ff)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), zf(ff)
    }
  },
  42e3: (ff, tf, If) => {
    If.d(tf, {
      c: () => mf,
      b: () => Gf,
      g: () => hf,
      h: () => Rf
    });
    var bf = If(3097),
      ef = If(3091),
      Lf = If(3101),
      nf = If(42005),
      Ef = If(42013),
      af = If(6818);
    const df = Reflect.apply,
      sf = "undefined" === typeof Worker ? void 0 : Worker,
      Df = sf?.prototype.postMessage,
      zf = sf?.prototype.terminate,
      uf = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Xf = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      of = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Cf = function() {
        try {
          return (0, af.d)(sf, "Worker", !0) && (0, af.d)(Df, "postMessage") && (0, af.d)(zf, "terminate") && (0, af.d)(of, "buffer") && void 0 !== uf && void 0 !== Xf
        } catch {
          return !1
        }
      }();
    let wf = !1;

    function Uf() {
      return Cf && !wf
    }
    class Jf {
      worker = null;
      failed = !1;
      constructor() {
        if (Uf()) try {
          this.worker = Tf(), df(uf, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ff = this.worker;
        if (this.worker = null, null !== ff && this.failed) throw df(zf, ff, []), new Error("it did not run");
        return ff
      }
      stop() {
        const ff = this.worker;
        this.worker = null, null !== ff && df(zf, ff, [])
      }
    }
    class rf {
      decoded;
      worker;
      reject;
      constructor(ff, tf, If, nf, Ef) {
        try {
          this.worker = Ef?.take() ?? Tf()
        } catch (sf) {
          throw wf = !0, new Error(`The zstd decoder's worker did not start: ${(0,bf.e)(sf)}`)
        }
        const af = this.worker;
        this.decoded = (0, Lf.g)(((tf, Lf) => {
          this.reject = Lf;
          const Ef = (ff, tf) => {
            df(uf, af, [ff, tf])
          };
          Ef("message", (ff => {
            nf();
            try {
              const Lf = df(Xf, ff, []);
              if (!0 === Lf) tf();
              else {
                if ("string" === typeof Lf) throw Lf.startsWith(bf.b) && (wf = !0), new Error(Lf);
                If(Lf, df(ef.q, Lf, []))
              }
            } catch (sf) {
              Lf(sf)
            }
          })), Ef("error", (() => {
            wf = !0, Lf(new Error("The zstd decoder's worker did not run"))
          })), Ef("messageerror", (() => {
            Lf(new Error(`${ff}'s decoder sent a piece that could not be read`))
          }))
        })), (0, ef.P)(this.decoded), df(Df, af, [
          [ff, tf]
        ])
      }
      push(ff) {
        df(Df, this.worker, [ff, [df(of, ff, [])]])
      }
      end() {
        df(Df, this.worker, [null])
      }
      markWorkerFailed() {
        wf = !0
      }
      fail(ff) {
        this.reject(ff), this.terminate()
      }
      terminate() {
        df(zf, this.worker, [])
      }
    }

    function Tf() {
      if (globalThis.Worker !== sf) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(If.p + If.u(92), If.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Of = Reflect.apply,
      kf = ArrayBuffer,
      Kf = "undefined" === typeof Response ? void 0 : Response,
      lf = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Bf = function() {
        let ff;
        void 0 !== lf && new lf({
          __proto__: null,
          start(tf) {
            const {
              enqueue: If,
              close: bf,
              error: ef
            } = Object.getPrototypeOf(tf);
            ff = {
              enqueue: If,
              close: bf,
              error: ef
            }
          }
        }, {
          __proto__: null
        });
        return ff
      }(),
      Qf = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Bf && (0, af.d)(Kf, "Response", !0) && (0, af.d)(lf, "ReadableStream", !0) && (0, af.d)(Bf.enqueue, "enqueue") && (0, af.d)(Bf.close, "close") && (0, af.d)(Bf.error, "error") && (0, af.d)(ef.V, "body") && (0, af.d)(ef.J, "getReader") && (0, af.d)(ef.R, "read")
        } catch {
          return !1
        }
      }();
    async function Yf(ff, tf, If, nf, Ef, af, df) {
      const sf = new kf(tf),
        {
          controller: Df,
          compiled: zf
        } = function(ff) {
          try {
            let ff;
            const tf = new lf({
                __proto__: null,
                start(tf) {
                  ff = tf
                }
              }, {
                __proto__: null
              }),
              If = new Kf(tf, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ff,
              compiled: (0, ef.P)((0, ef.u)((0, ef.$)(If)))
            }
          } catch (tf) {
            throw new Error(`${ff} could not be streamed into a compile: ${(0,bf.e)(tf)}`)
          }
        }(ff),
        {
          enqueue: uf,
          close: Xf,
          error: of
        } = Bf,
        Cf = ff => {
          try {
            Of(of, Df, [ff])
          } catch {}
        };
      let wf = 0;
      const Uf = (If, bf) => {
        if (wf + bf > tf) throw new Error(`${ff} decoded past its module's ${tf} bytes`);
        Of(ef.W, new ef.l(sf), [new ef.l(If), wf]);
        try {
          Of(uf, Df, [new ef.l(sf, wf, bf)])
        } catch {}
        wf += bf
      };
      let Jf, Tf;
      try {
        Jf = new rf(ff, tf, Uf, nf, df)
      } catch (Vf) {
        throw Cf(Vf), Vf
      }
      const Qf = ff => {
        Jf.fail(ff), void 0 !== Tf && Af(Tf)
      };
      let Yf = !1;
      If.addEventListener("abort", (() => {
        Yf && Jf.markWorkerFailed(), Qf(new Error(`${ff} stalled`))
      }), {
        once: !0
      }), (0, Lf.s)(zf, (() => {}), Qf);
      try {
        let af;
        try {
          af = await fetch(ff, {
            signal: If
          })
        } catch (Vf) {
          throw new Error(`Fetching ${ff} failed: ${(0,bf.e)(Vf)}`)
        }
        const {
          ok: df,
          status: sf,
          body: Df
        } = function(ff, tf) {
          try {
            const {
              ok: ff,
              status: If
            } = tf;
            return {
              ok: ff,
              status: If,
              body: Of(ef.V, tf, [])
            }
          } catch {
            throw new Error(`${ff} came in a response a page script made`)
          }
        }(ff, af);
        if (!df) throw new Error(`Fetching ${ff} failed: HTTP ${sf}`);
        nf();
        const zf = Of(ef.J, Df, []);
        Tf = zf;
        const uf = () => {
          Af(zf)
        };
        for ((0, Lf.s)(Jf.decoded, uf, uf);;) {
          let tf;
          try {
            tf = await Of(ef.R, zf, [])
          } catch (Vf) {
            throw new Error(`Downloading ${ff} failed: ${(0,bf.e)(Vf)}`)
          }
          if (tf.done) break;
          nf(), Jf.push(tf.value)
        }
        if (Yf = !0, Jf.end(), await Jf.decoded, Ef(), wf !== tf) throw new Error(`${ff} ended before its module did`)
      } catch (Vf) {
        throw Cf(Vf), Qf(Vf), Vf
      }
      Jf.terminate();
      try {
        Of(Xf, Df, [])
      } catch {}
      const Sf = await zf;
      return void 0 !== af && await (0, ef.t)(ff, new ef.l(sf), {
        sha256: af.sha256,
        onMismatch: () => {}
      }), Sf
    }

    function Af(ff) {
      try {
        (0, ef.P)(ff.cancel())
      } catch {}
    }
    const Sf = ".zst.bin",
      Vf = 1e3;
    let jf = !1;

    function Rf() {
      jf = !0
    }
    let Pf = null;

    function yf(ff) {
      return Pf ??= function() {
        const ff = new Map,
          tf = "bloxd_wasm_webgpu:5923681,bloxd_wasm_webgl:6353440,bloxd_wasm_webgl1:5200056,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3829330";
        for (const If of tf?.split(",") ?? []) {
          const [tf = "", bf] = If.split(":"), ef = Number(bf);
          Number.isInteger(ef) && ef > 0 && ff.set(tf, ef)
        }
        return ff
      }(), Pf.get(ff)
    }
    async function mf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const af = yf(ff.name);
      if (void 0 === af) return Nf(await Gf(ff, tf, If), "cold-wasm");
      const df = Qf && !jf ? new Jf : null;
      let sf;
      try {
        if ((0, Ef.d)(ff.url()) && await async function(ff) {
            const tf = new AbortController;
            let If;
            const bf = (0, Lf.g)((ff => {
              If = setTimeout((() => {
                tf.abort(), ff(null)
              }), Vf)
            }));
            try {
              const If = fetch(ff.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: tf.signal
                }),
                nf = await (0, Lf.q)([If, bf]);
              return !!nf?.ok && ((0, ef.P)(nf.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(If)
            }
          }(ff.url())) return df?.stop(), await async function(ff, tf, If, ef) {
          let Lf = !1;
          const Ef = If && {
            sha256: If.sha256,
            onMismatch: () => {
              Lf = !0
            }
          };
          try {
            return Nf(await Gf(ff, Ef, {
              ...ef,
              reloadOnMismatch: !1
            }), "warm")
          } catch (af) {
            const Ef = await Zf(ff, tf, If, null);
            if (null === Ef) {
              if (!Lf) throw af;
              console.warn(`${(0,bf.e)(af)}: downloading it again past the HTTP cache`);
              const tf = await Gf(ff, If, {
                ...ef,
                reload: !0
              });
              return If?.onReloaded?.(), Nf(tf, "warm-reloaded")
            }
            return console.warn(`${ff.url().href} from the HTTP cache failed: ${(0,bf.e)(af)}: loaded its copy instead`), (0, nf.h)(ff), Nf(Ef, Lf ? "warm-refused" : "warm-broken")
          }
        }(ff, af, tf, If);
        sf = await Zf(ff, af, tf, df)
      } finally {
        df?.stop()
      }
      return null !== sf ? ((0, nf.k)(ff), Nf(sf, "cold-worker")) : Nf(await Gf(ff, tf, If), "cold-wasm")
    }
    async function hf(ff) {
      const tf = ff.url(),
        If = void 0 !== yf(ff.name);
      If && (0, Ef.d)(tf) || await (0, ef.D)((If ? vf(ff) : null) ?? tf, {
        priority: "low",
        keep: !1
      })
    }

    function vf(ff) {
      return !jf && Qf && Uf() ? `${ff.url().href}${Sf}` : null
    }

    function Nf(ff, tf) {
      return {
        __proto__: null,
        module: ff,
        path: tf
      }
    }

    function Gf(ff, tf, If) {
      return void 0 === yf(ff.name) ? (0, ef.C)(ff.url(), tf, If) : (0, ef.C)(ff.url(), tf, {
        ...If,
        hideThen: !0,
        onDownloaded: () => {
          (0, Ef.l)(ff.url()), If.onDownloaded?.()
        }
      })
    }
    async function Zf(ff, tf, If, Lf) {
      const nf = vf(ff);
      if (null === nf) return null;
      try {
        return await (0, ef.Z)(nf, ((ff, bf, ef) => Yf(nf, tf, ff, bf, ef, If, Lf)))
      } catch (Ef) {
        return console.warn(`${(0,bf.e)(Ef)}: loading ${ff.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);