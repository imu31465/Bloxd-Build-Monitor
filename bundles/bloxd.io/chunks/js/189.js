export const id = 189;
export const ids = [189];
export const modules = {
  43762: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      f: () => ow
    });
    var Fw = Uw(41122),
      Dw = Uw(43770),
      uw = Uw(5924),
      jw = Uw(3142);

    function pw() {
      (0, jw.m)() && (0, Fw.k)()
    }

    function ow() {
      (0, uw.k)() && (0, Dw.l)()
    }
  },
  43789: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw,
      d: () => Kw
    });
    var Fw = Uw(43794),
      Dw = Uw(43745),
      uw = Uw(6842),
      jw = Uw(1037),
      pw = Uw(41358),
      ow = Uw(43762);
    async function Lw(ww, Pw) {
      return await Promise.all([(0, uw.i)(void 0, !0), (0, jw.i)()]), (0, ow.b)(), (0, ow.f)(), (0, Fw.s)(ww, Dw.g, {
        ...Pw,
        memoryMaximumBytes: (0, pw.p)()
      })
    }
    async function Kw() {
      return await (0, uw.i)(void 0, !0), (0, Fw.y)((0, pw.p)())
    }
  },
  43755: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/bloxd_wasm_models_bg.0055c2a2cc7d78e56961.wasm"
  },
  43751: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/bloxd_wasm_workers_bg.60aa0ed3565d7a5435cf.wasm"
  },
  43794: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => gw,
      h: () => aw,
      j: () => Hw,
      n: () => Ew,
      o: () => lw,
      s: () => Zw,
      w: () => Ww,
      y: () => sw
    });
    var Fw = Uw(3392),
      Dw = Uw(3406),
      uw = Uw(41122),
      jw = Uw(9644),
      pw = Uw(7592),
      ow = Uw(43770);
    let Lw = null,
      Kw = !1;
    const tw = new Map,
      ew = new Map;
    let Qw = null;

    function hw(ww) {
      const Pw = Pw => ww.filter((ww => tw.get(ww)?.state === Pw)).length,
        Uw = Pw("compiled");
      return Uw > 0 && Uw === ww.length ? "compiled" : Uw + Pw("compiling") > 0 ? "compiling" : "none"
    }

    function Ew() {
      return Qw ?? hw([...tw.keys()])
    }

    function Zw(ww, Pw, Uw) {
      if (null === Lw) Lw = Aw(ww, Pw, Uw?.memoryMaximumBytes);
      else if (function(ww, Pw, Uw) {
          Pw !== ww.build ? console.warn(`Bloxd wasm: ${Pw.name} was asked for after ${ww.build.name} started loading, which this thread keeps`) : Uw.name !== ww.workers.name && console.warn(`Bloxd wasm: ${Uw.name} was asked for workers after ${ww.workers.name}, which this thread keeps`)
        }(Lw, ww, Pw), Lw.recycled && null !== Lw.Qt.compiled) return Lw = nw(Lw.build, Lw.workers, Lw.Qt.compiled, Uw?.memoryMaximumBytes ?? Lw.memoryMaximumBytes), Lw.loaded;
      return Uw?.reloadFailedDownload && !Kw && (0, Fw.Z)() && (Kw = !0, Lw = Aw(Lw.build, Lw.workers, Lw.memoryMaximumBytes)), Lw.loaded
    }

    function gw() {
      return null !== Lw && !Lw.recycled && null !== Lw.Qt.compiled && "ready" === (0, Fw.v)() && (0, Fw.m)() === Lw.build && "function" === typeof Lw.build.bindings.fe
    }

    function Ww() {
      return !(null === Lw || !gw()) && (Lw.build.bindings.fe(), (0, Fw._)(), ew.clear(), Lw = {
        ...Lw,
        loaded: (0, Dw.f)((ww => {
          ww(!1)
        })),
        recycled: !0
      }, !0)
    }

    function nw(ww, Pw, Uw, Dw) {
      const uw = (0, Fw.C)((() => ((0, pw.n)(), ew.clear(), ew.set(ww.name, {
        path: "Qt",
        ms: 0
      }), ew.set(Pw.name, {
        path: "Qt",
        ms: 0
      }), Promise.resolve(Uw))), ww, Dw);
      return {
        build: ww,
        workers: Pw,
        memoryMaximumBytes: Dw,
        loaded: uw,
        Qt: {
          compiled: Uw
        },
        recycled: !1
      }
    }

    function sw(ww) {
      if (null === Lw) return (0, Dw.f)((ww => {
        ww(!1)
      }));
      if (!Lw.recycled && (0, Fw.V)()) {
        const {
          build: Pw,
          workers: Uw,
          Qt: Fw
        } = Lw, Dw = ww ?? Lw.memoryMaximumBytes;
        Lw = null === Fw.compiled ? Aw(Pw, Uw, Dw) : nw(Pw, Uw, Fw.compiled, Dw)
      }
      return Lw.loaded
    }

    function aw(ww, Pw) {
      if (null !== Lw) return (0, Dw.c)([]);
      const Uw = ww.filter((ww => !tw.has(ww.name))).map((ww => {
        const Uw = new AbortController,
          Fw = () => {
            pw.downloaded = !1, null !== Lw && Uw.abort()
          },
          pw = {
            compiled: (0, uw.c)((() => (0, ow.e)(ww, (0, jw.b)(ww.name, "ahead"), {
              priority: Pw,
              bP: Uw.signal,
              onDownloaded: () => {
                pw.downloaded = !0
              },
              onRefetch: Fw,
              retries: {
                onRetry: Fw
              }
            }))),
            cancel: Uw,
            downloaded: !1,
            state: "compiling"
          };
        return tw.set(ww.name, pw), (0, Dw.f)((Pw => {
          (0, Dw.p)(pw.compiled, (() => {
            pw.downloaded = !0, pw.state = "compiled", Pw()
          }), (Fw => {
            pw.state = "failed", Uw.signal.aborted || console.warn(`Bloxd wasm: ${ww.name}'s compile ahead of the load failed: the load compiles it afresh`, Fw), Pw()
          }))
        }))
      }));
      return (0, Dw.c)(Uw)
    }

    function Aw(ww, Pw, Uw) {
      Qw ??= hw(Pw.name === ww.name ? [ww.name] : [ww.name, Pw.name]);
      const uw = {
          compiled: null
        },
        jw = (0, Fw.C)((async () => {
          (0, pw.n)(), ew.clear();
          const Uw = dw(ww),
            Fw = Pw.name === ww.name ? Uw : dw(Pw);
          for (const {
              cancel: ww
            }
            of tw.values()) ww.abort();
          tw.clear(), await (0, Dw.c)([Uw, Fw]);
          const jw = await Uw,
            ow = await Fw;
          return (0, pw.n)(), uw.compiled = {
            module: jw,
            workerModule: ow
          }, uw.compiled
        }), ww, Uw);
      return {
        build: ww,
        workers: Pw,
        memoryMaximumBytes: Uw,
        loaded: jw,
        Qt: uw,
        recycled: !1
      }
    }

    function lw(ww) {
      return ew.get(ww)
    }

    function dw(ww) {
      let Pw = performance.now();
      const Uw = tw.get(ww.name);
      tw.delete(ww.name);
      const Fw = !0 === Uw?.downloaded ? Uw : void 0;
      return void 0 !== Uw && void 0 === Fw && Uw.cancel.abort(), (0, Dw.f)(((Uw, jw) => {
        const pw = (Fw, Dw) => {
            ew.set(ww.name, {
              path: Dw,
              ms: performance.now() - Pw
            }), Uw(Fw)
          },
          ow = () => {
            (0, Dw.p)(qw(ww, "load", {}, (() => {
              (0, uw.j)() && (Pw = performance.now())
            })), (ww => {
              let {
                module: Pw,
                path: Uw
              } = ww;
              pw(Pw, Uw)
            }), jw)
          };
        void 0 === Fw ? ow() : (0, Dw.p)(Fw.compiled, (ww => {
          pw(ww, "ahead")
        }), ow)
      }))
    }
    async function Hw(ww, Pw) {
      const {
        module: Uw
      } = await qw(ww, "optional", {
        retries: Pw
      });
      return Uw
    }
    async function qw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Fw = arguments.length > 3 ? arguments[3] : void 0;
      const Dw = () => (Fw?.(), (0, ow.h)(ww, (0, jw.b)(ww.name, Pw), Uw));
      return await ("optional" === Pw ? (0, uw.g)(Dw) : (0, uw.c)(Dw))
    }
  },
  43745: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      g: () => Fw
    });
    const Fw = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Uw.U(Uw(43751))
      }
    };
    const Dw = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Uw.U(Uw(43755))
      }
    }
  },
  41122: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      g: () => Lw,
      j: () => Kw,
      k: () => uw
    });
    var Fw = Uw(3406);
    let Dw = null;

    function uw() {
      if (null === Dw) {
        const ww = (0, Fw.f)((ww => {
          ww()
        }));
        Dw = {
          core: ww,
          optional: ww
        }
      }
    }

    function jw(ww) {
      return (0, Fw.f)((Pw => {
        const Uw = () => {
          Pw()
        };
        (0, Fw.p)(ww, Uw, Uw)
      }))
    }

    function pw(ww, Pw) {
      return (0, Fw.f)(((Uw, Dw) => {
        const uw = () => {
          let ww;
          try {
            ww = Pw()
          } catch (uw) {
            return void Dw(uw)
          }(0, Fw.p)(ww, Uw, Dw)
        };
        (0, Fw.p)(ww, uw, uw)
      }))
    }

    function ow(ww) {
      if (null === Dw) return ww();
      const Pw = pw(Dw.core, ww);
      return Dw.core = jw(Pw), Pw
    }

    function Lw(ww) {
      if (null === Dw) return ww();
      const Pw = Dw.optional,
        Uw = pw((0, Fw.f)((ww => {
          const Uw = () => {
              ww()
            },
            uw = () => {
              (0, Fw.p)((0, Fw.f)((ww => {
                const Pw = () => {
                  const Uw = Dw?.core;
                  if (void 0 === Uw) return void ww();
                  const uw = () => {
                    Dw?.core === Uw ? ww() : Pw()
                  };
                  (0, Fw.p)(Uw, uw, uw)
                };
                Pw()
              })), Uw, Uw)
            };
          (0, Fw.p)(Pw, uw, uw)
        })), ww);
      return Dw.optional = jw(Uw), Uw
    }

    function Kw() {
      return null !== Dw
    }
  },
  9644: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(3395);
    const Dw = {
      bloxd_wasm: () => "7074ae63d6c9ec38ee872b10dd79eb9120b2be7e35aa48d5bbe7b12df58bc635",
      bloxd_wasm_client: () => "bfb99498daddad2e13a03c72019a68bcf1c537ed164549832020ef1048b52ec4",
      bloxd_wasm_workers: () => "07bc295ec6f91079f166b04f7835867c3c5c7f5dc0b5133c259b3079debe9bfb",
      bloxd_wasm_models: () => "0a1c68bc6e3d4bdd8eacb695d19cd4d627b24bff11386a971bf0ab82d037cce7",
      bloxd_wasm_webgpu: () => "0741be0c4d90c45bc2fb09b211141fc13fee5fac60dd80be010e83b182dca05c",
      bloxd_wasm_webgl: () => "b3c71fe291f2170e46dd2ea2091a92482aac007d97edd1d6313c2ee1917f46bd",
      bloxd_wasm_webgl1: () => "5f86128f25138d73277e87d69c0095e73d70f0077e2e8cc43f9294b9b0b686cd",
      bloxd_wasm_replay: () => "32c02a4cc56270f5f270b9d764f52b02bbd4d32ec3038bd98e3bc18188dfb656",
      bloxd_wasm_recorder: () => "393ff6a5a7953d49769fe3674d2a00cea10062f0ae465a59ea57136e71e3aab6",
      bloxd_wasm_anim: () => "f344121c33e513bb01818419f3ae5b080ee28cb66292efc2f35e9c8cbb5ed90a",
      bloxd_wasm_textures: () => "238f357e47c91b6ba8456fb5eac6db4223ad3dc7f6f3bc37f456235119420355",
      bloxd_wasm_shader_pack: () => "366f5ec761f0433a3fda722e0d74c7c5423a191e030109632149abd49ccfb6b2"
    };
    var uw = Uw(7592);

    function jw(ww, Pw) {
      const Uw = Object.prototype.hasOwnProperty.call(Dw, ww) ? Dw[ww]() : void 0;
      if (void 0 !== Uw) return {
        sha256: Uw,
        onMismatch: () => {
          (0, uw.m)(ww, Pw)
        },
        onReloaded: () => {
          (0, uw.m)(ww, "reload")
        }
      };
      throw new Fw.i(`${ww} has no release digest, so this build refuses it`)
    }
  },
  43777: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      g: () => tw,
      k: () => Lw,
      n: () => ow
    });
    var Fw = Uw(3397),
      Dw = Uw(3395),
      uw = Uw(43786);
    const jw = new Map;
    let pw = null;

    function ow(ww) {
      const Pw = ww.url();
      jw.set(Pw.href, {
        url: Pw,
        replace: !0 === jw.get(Pw.href)?.replace
      })
    }

    function Lw(ww) {
      const Pw = ww.url();
      (0, uw.k)(Pw), jw.set(Pw.href, {
        url: Pw,
        replace: !0
      })
    }

    function Kw() {
      let ww = 0;
      for (const {
          url: Pw,
          replace: Uw
        }
        of jw.values())(0, uw.g)(Pw, Uw) && ww++;
      return {
        due: jw.size - ww,
        filledBefore: ww
      }
    }

    function tw() {
      return pw ??= async function() {
        const ww = {
          downloaded: 0,
          failed: 0
        };
        for (const [Uw, {
            url: pw,
            replace: ow
          }] of [...jw])
          if ((0, uw.g)(pw, ow)) jw.delete(Uw);
          else {
            try {
              await (0, Dw.z)(pw, {
                priority: "low",
                cache: ow ? "reload" : "default",
                keep: !1
              })
            } catch (Pw) {
              console.warn(`Bloxd wasm: ${Uw} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Fw.g)(Pw)}`), ww.failed++;
              continue
            }
            jw.delete(Uw), (0, uw.p)(pw, ow), ww.downloaded++
          } return ww
      }().finally((() => {
        pw = null
      })), pw
    }
  },
  43786: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw,
      g: () => Ew,
      k: () => Qw,
      m: () => ew,
      p: () => Zw
    });
    const Fw = "bloxd-wasmDownloaded",
      Dw = "bloxd-wasmFilled",
      uw = 12;

    function jw(ww) {
      return ww.pathname.slice(ww.pathname.lastIndexOf("/") + 1)
    }

    function pw(ww) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const Pw = JSON.parse(localStorage.getItem(ww) ?? "[]");
        return Array.isArray(Pw) ? Pw.filter((ww => "string" === typeof ww)) : []
      } catch (Pw) {
        return console.warn(`Bloxd wasm: the record ${ww} could not be read: taking it as empty`, Pw), null
      }
    }

    function ow(ww, Pw, Uw) {
      try {
        localStorage.setItem(ww, JSON.stringify(Pw.slice(-uw)))
      } catch (Fw) {
        console.warn(`Bloxd wasm: ${Uw}`, Fw)
      }
    }

    function Lw(ww, Pw) {
      return ww.filter((ww => ww !== Pw))
    }

    function Kw(ww, Pw, Uw) {
      const Fw = pw(ww);
      null !== Fw && ow(ww, [...Lw(Fw, Pw), Pw], Uw)
    }

    function tw(ww) {
      return function(ww, Pw) {
        return pw(ww)?.includes(jw(Pw)) ?? !1
      }(Fw, ww)
    }

    function ew(ww) {
      Kw(Fw, jw(ww), `${jw(ww)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Qw(ww) {
      const Pw = pw(Fw),
        Uw = jw(ww);
      !0 === Pw?.includes(Uw) && ow(Fw, Lw(Pw, Uw), `${Uw} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function hw(ww, Pw) {
      return Pw ? `${jw(ww)}#replace` : jw(ww)
    }

    function Ew(ww, Pw) {
      return pw(Dw)?.includes(hw(ww, Pw)) ?? !1
    }

    function Zw(ww, Pw) {
      Kw(Dw, hw(ww, Pw), `${jw(ww)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), ew(ww)
    }
  },
  43770: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      h: () => xw,
      e: () => yw,
      k: () => Gw,
      l: () => Sw
    });
    var Fw = Uw(3397),
      Dw = Uw(3395),
      uw = Uw(3406),
      jw = Uw(43777),
      pw = Uw(43786),
      ow = Uw(7592);
    const Lw = Reflect.apply,
      Kw = "undefined" === typeof Worker ? void 0 : Worker,
      tw = Kw?.prototype.postMessage,
      ew = Kw?.prototype.terminate,
      Qw = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      hw = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Ew = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Zw = function() {
        try {
          return (0, ow.d)(Kw, "Worker", !0) && (0, ow.d)(tw, "postMessage") && (0, ow.d)(ew, "terminate") && (0, ow.d)(Ew, "buffer") && void 0 !== Qw && void 0 !== hw
        } catch {
          return !1
        }
      }();
    let gw = !1;

    function Ww() {
      return Zw && !gw
    }
    class nw {
      worker = null;
      failed = !1;
      constructor() {
        if (Ww()) try {
          this.worker = aw(), Lw(Qw, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ww = this.worker;
        if (this.worker = null, null !== ww && this.failed) throw Lw(ew, ww, []), new Error("it did not run");
        return ww
      }
      stop() {
        const ww = this.worker;
        this.worker = null, null !== ww && Lw(ew, ww, [])
      }
    }
    class sw {
      decoded;
      worker;
      reject;
      constructor(ww, Pw, Uw, jw, pw) {
        try {
          this.worker = pw?.take() ?? aw()
        } catch (Kw) {
          throw gw = !0, new Error(`The zstd decoder's worker did not start: ${(0,Fw.g)(Kw)}`)
        }
        const ow = this.worker;
        this.decoded = (0, uw.f)(((Pw, uw) => {
          this.reject = uw;
          const pw = (ww, Pw) => {
            Lw(Qw, ow, [ww, Pw])
          };
          pw("message", (ww => {
            jw();
            try {
              const uw = Lw(hw, ww, []);
              if (!0 === uw) Pw();
              else {
                if ("string" === typeof uw) throw uw.startsWith(Fw.c) && (gw = !0), new Error(uw);
                Uw(uw, Lw(Dw.m, uw, []))
              }
            } catch (Kw) {
              uw(Kw)
            }
          })), pw("error", (() => {
            gw = !0, uw(new Error("The zstd decoder's worker did not run"))
          })), pw("messageerror", (() => {
            uw(new Error(`${ww}'s decoder sent a piece that could not be read`))
          }))
        })), (0, Dw.N)(this.decoded), Lw(tw, ow, [
          [ww, Pw]
        ])
      }
      push(ww) {
        Lw(tw, this.worker, [ww, [Lw(Ew, ww, [])]])
      }
      end() {
        Lw(tw, this.worker, [null])
      }
      markWorkerFailed() {
        gw = !0
      }
      fail(ww) {
        this.reject(ww), this.terminate()
      }
      terminate() {
        Lw(ew, this.worker, [])
      }
    }

    function aw() {
      if (globalThis.Worker !== Kw) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Uw.p + Uw.u(97), Uw.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Aw = Reflect.apply,
      lw = ArrayBuffer,
      dw = "undefined" === typeof Response ? void 0 : Response,
      Hw = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      qw = function() {
        let ww;
        void 0 !== Hw && new Hw({
          __proto__: null,
          start(Pw) {
            const {
              enqueue: Uw,
              close: Fw,
              error: Dw
            } = Object.getPrototypeOf(Pw);
            ww = {
              enqueue: Uw,
              close: Fw,
              error: Dw
            }
          }
        }, {
          __proto__: null
        });
        return ww
      }(),
      Mw = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== qw && (0, ow.d)(dw, "Response", !0) && (0, ow.d)(Hw, "ReadableStream", !0) && (0, ow.d)(qw.enqueue, "enqueue") && (0, ow.d)(qw.close, "close") && (0, ow.d)(qw.error, "error") && (0, ow.d)(Dw.T, "body") && (0, ow.d)(Dw.E, "getReader") && (0, ow.d)(Dw.P, "read")
        } catch {
          return !1
        }
      }();
    async function mw(ww, Pw, Uw, jw, pw, ow, Lw) {
      const Kw = new lw(Pw),
        {
          controller: tw,
          compiled: ew
        } = function(ww) {
          try {
            let ww;
            const Pw = new Hw({
                __proto__: null,
                start(Pw) {
                  ww = Pw
                }
              }, {
                __proto__: null
              }),
              Uw = new dw(Pw, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ww,
              compiled: (0, Dw.N)((0, Dw.q)((0, Dw.$)(Uw)))
            }
          } catch (Pw) {
            throw new Error(`${ww} could not be streamed into a compile: ${(0,Fw.g)(Pw)}`)
          }
        }(ww),
        {
          enqueue: Qw,
          close: hw,
          error: Ew
        } = qw,
        Zw = ww => {
          try {
            Aw(Ew, tw, [ww])
          } catch {}
        };
      let gw = 0;
      const Ww = (Uw, Fw) => {
        if (gw + Fw > Pw) throw new Error(`${ww} decoded past its module's ${Pw} bytes`);
        Aw(Dw.W, new Dw.k(Kw), [new Dw.k(Uw), gw]);
        try {
          Aw(Qw, tw, [new Dw.k(Kw, gw, Fw)])
        } catch {}
        gw += Fw
      };
      let nw, aw;
      try {
        nw = new sw(ww, Pw, Ww, jw, Lw)
      } catch (zw) {
        throw Zw(zw), zw
      }
      const Mw = ww => {
        nw.fail(ww), void 0 !== aw && fw(aw)
      };
      let mw = !1;
      Uw.addEventListener("abort", (() => {
        mw && nw.markWorkerFailed(), Mw(new Error(`${ww} stalled`))
      }), {
        once: !0
      }), (0, uw.p)(ew, (() => {}), Mw);
      try {
        let ow;
        try {
          ow = await fetch(ww, {
            signal: Uw
          })
        } catch (zw) {
          throw new Error(`Fetching ${ww} failed: ${(0,Fw.g)(zw)}`)
        }
        const {
          ok: Lw,
          status: Kw,
          body: tw
        } = function(ww, Pw) {
          try {
            const {
              ok: ww,
              status: Uw
            } = Pw;
            return {
              ok: ww,
              status: Uw,
              body: Aw(Dw.T, Pw, [])
            }
          } catch {
            throw new Error(`${ww} came in a response a page script made`)
          }
        }(ww, ow);
        if (!Lw) throw new Error(`Fetching ${ww} failed: HTTP ${Kw}`);
        jw();
        const ew = Aw(Dw.E, tw, []);
        aw = ew;
        const Qw = () => {
          fw(ew)
        };
        for ((0, uw.p)(nw.decoded, Qw, Qw);;) {
          let Pw;
          try {
            Pw = await Aw(Dw.P, ew, [])
          } catch (zw) {
            throw new Error(`Downloading ${ww} failed: ${(0,Fw.g)(zw)}`)
          }
          if (Pw.done) break;
          jw(), nw.push(Pw.value)
        }
        if (mw = !0, nw.end(), await nw.decoded, pw(), gw !== Pw) throw new Error(`${ww} ended before its module did`)
      } catch (zw) {
        throw Zw(zw), Mw(zw), zw
      }
      nw.terminate();
      try {
        Aw(hw, tw, [])
      } catch {}
      const Bw = await ew;
      return void 0 !== ow && await (0, Dw.p)(ww, new Dw.k(Kw), {
        sha256: ow.sha256,
        onMismatch: () => {}
      }), Bw
    }

    function fw(ww) {
      try {
        (0, Dw.N)(ww.cancel())
      } catch {}
    }
    const Bw = ".zst.bin",
      zw = 1e3;
    let Yw = !1;

    function Sw() {
      Yw = !0
    }
    let iw = null;

    function kw(ww) {
      return iw ??= function() {
        const ww = new Map,
          Pw = "bloxd_wasm_webgpu:6110773,bloxd_wasm_webgl:6561268,bloxd_wasm_webgl1:5301440,bloxd_wasm_workers:222769,bloxd_wasm_models:479770,bloxd_wasm_client:3890469";
        for (const Uw of Pw?.split(",") ?? []) {
          const [Pw = "", Fw] = Uw.split(":"), Dw = Number(Fw);
          Number.isInteger(Dw) && Dw > 0 && ww.set(Pw, Dw)
        }
        return ww
      }(), iw.get(ww)
    }
    async function xw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ow = kw(ww.name);
      if (void 0 === ow) return Cw(await yw(ww, Pw, Uw), "cold-wasm");
      const Lw = Mw && !Yw ? new nw : null;
      let Kw;
      try {
        if ((0, pw.c)(ww.url()) && await async function(ww) {
            const Pw = new AbortController;
            let Uw;
            const Fw = (0, uw.f)((ww => {
              Uw = setTimeout((() => {
                Pw.abort(), ww(null)
              }), zw)
            }));
            try {
              const Uw = fetch(ww.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Pw.signal
                }),
                jw = await (0, uw.l)([Uw, Fw]);
              return !!jw?.ok && ((0, Dw.N)(jw.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Uw)
            }
          }(ww.url())) return Lw?.stop(), await async function(ww, Pw, Uw, Dw) {
          let uw = !1;
          const pw = Uw && {
            sha256: Uw.sha256,
            onMismatch: () => {
              uw = !0
            }
          };
          try {
            return Cw(await yw(ww, pw, {
              ...Dw,
              reloadOnMismatch: !1
            }), "warm")
          } catch (ow) {
            const pw = await Rw(ww, Pw, Uw, null);
            if (null === pw) {
              if (!uw) throw ow;
              console.warn(`${(0,Fw.g)(ow)}: downloading it again past the HTTP cache`);
              const Pw = await yw(ww, Uw, {
                ...Dw,
                reload: !0
              });
              return Uw?.onReloaded?.(), Cw(Pw, "warm-reloaded")
            }
            return console.warn(`${ww.url().href} from the HTTP cache failed: ${(0,Fw.g)(ow)}: loaded its copy instead`), (0, jw.k)(ww), Cw(pw, uw ? "warm-refused" : "warm-broken")
          }
        }(ww, ow, Pw, Uw);
        Kw = await Rw(ww, ow, Pw, Lw)
      } finally {
        Lw?.stop()
      }
      return null !== Kw ? ((0, jw.n)(ww), Cw(Kw, "cold-worker")) : Cw(await yw(ww, Pw, Uw), "cold-wasm")
    }
    async function Gw(ww) {
      const Pw = ww.url(),
        Uw = void 0 !== kw(ww.name);
      Uw && (0, pw.c)(Pw) || await (0, Dw.z)((Uw ? vw(ww) : null) ?? Pw, {
        priority: "low",
        keep: !1
      })
    }

    function vw(ww) {
      return !Yw && Mw && Ww() ? `${ww.url().href}${Bw}` : null
    }

    function Cw(ww, Pw) {
      return {
        __proto__: null,
        module: ww,
        path: Pw
      }
    }

    function yw(ww, Pw, Uw) {
      return void 0 === kw(ww.name) ? (0, Dw.v)(ww.url(), Pw, Uw) : (0, Dw.v)(ww.url(), Pw, {
        ...Uw,
        hideThen: !0,
        onDownloaded: () => {
          (0, pw.m)(ww.url()), Uw.onDownloaded?.()
        }
      })
    }
    async function Rw(ww, Pw, Uw, uw) {
      const jw = vw(ww);
      if (null === jw) return null;
      try {
        return await (0, Dw.Y)(jw, ((ww, Fw, Dw) => mw(jw, Pw, ww, Fw, Dw, Uw, uw)))
      } catch (pw) {
        return console.warn(`${(0,Fw.g)(pw)}: loading ${ww.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);