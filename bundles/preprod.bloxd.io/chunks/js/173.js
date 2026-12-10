export const id = 173;
export const ids = [173];
export const modules = {
  42026: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      h: () => Rr
    });
    var mr = or(39543),
      xr = or(42030),
      Vr = or(5356),
      Zr = or(2770);

    function dr() {
      (0, Zr.k)() && (0, mr.j)()
    }

    function Rr() {
      (0, Vr.i)() && (0, xr.f)()
    }
  },
  42042: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr,
      f: () => Xr
    });
    var mr = or(42044),
      xr = or(42011),
      Vr = or(6185),
      Zr = or(949),
      dr = or(39781),
      Rr = or(42026);
    async function gr(rr, Wr) {
      return await Promise.all([(0, Vr.i)(void 0, !0), (0, Zr.l)()]), (0, Rr.e)(), (0, Rr.h)(), (0, mr.r)(rr, xr.d, {
        ...Wr,
        memoryMaximumBytes: (0, dr.m)()
      })
    }
    async function Xr() {
      return await (0, Vr.i)(void 0, !0), (0, mr.u)((0, dr.m)())
    }
  },
  42019: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/bloxd_wasm_models_bg.8738ab40b0bc9eba25cc.wasm"
  },
  42014: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/bloxd_wasm_workers_bg.a8e331507cd623cd5c3e.wasm"
  },
  42044: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => zr,
      h: () => Lr,
      k: () => ar,
      l: () => Nr,
      p: () => Qr,
      r: () => Ur,
      t: () => Dr,
      u: () => Kr
    });
    var mr = or(3042),
      xr = or(3063),
      Vr = or(39543),
      Zr = or(8829),
      dr = or(6820),
      Rr = or(42030);
    let gr = null,
      Xr = !1;
    const nr = new Map,
      Sr = new Map;
    let Er = null;

    function Br(rr) {
      const Wr = Wr => rr.filter((rr => nr.get(rr)?.state === Wr)).length,
        or = Wr("compiled");
      return or > 0 && or === rr.length ? "compiled" : or + Wr("compiling") > 0 ? "compiling" : "none"
    }

    function Nr() {
      return Er ?? Br([...nr.keys()])
    }

    function Ur(rr, Wr, or) {
      if (null === gr) gr = lr(rr, Wr, or?.memoryMaximumBytes);
      else if (function(rr, Wr, or) {
          Wr !== rr.build ? console.warn(`Bloxd wasm: ${Wr.name} was asked for after ${rr.build.name} started loading, which this thread keeps`) : or.name !== rr.workers.name && console.warn(`Bloxd wasm: ${or.name} was asked for workers after ${rr.workers.name}, which this thread keeps`)
        }(gr, rr, Wr), gr.recycled && null !== gr.pn.compiled) return gr = pr(gr.build, gr.workers, gr.pn.compiled, or?.memoryMaximumBytes ?? gr.memoryMaximumBytes), gr.loaded;
      return or?.reloadFailedDownload && !Xr && (0, mr.cb)() && (Xr = !0, gr = lr(gr.build, gr.workers, gr.memoryMaximumBytes)), gr.loaded
    }

    function zr() {
      return null !== gr && !gr.recycled && null !== gr.pn.compiled && "ready" === (0, mr.B)() && (0, mr.n)() === gr.build && "function" === typeof gr.build.bindings.qS
    }

    function Dr() {
      return !(null === gr || !zr()) && (gr.build.bindings.qS(), (0, mr.db)(), Sr.clear(), gr = {
        ...gr,
        loaded: (0, xr.k)((rr => {
          rr(!1)
        })),
        recycled: !0
      }, !0)
    }

    function pr(rr, Wr, or, xr) {
      const Vr = (0, mr.K)((() => ((0, dr.p)(), Sr.clear(), Sr.set(rr.name, {
        path: "pn",
        ms: 0
      }), Sr.set(Wr.name, {
        path: "pn",
        ms: 0
      }), Promise.resolve(or))), rr, xr);
      return {
        build: rr,
        workers: Wr,
        memoryMaximumBytes: xr,
        loaded: Vr,
        pn: {
          compiled: or
        },
        recycled: !1
      }
    }

    function Kr(rr) {
      if (null === gr) return (0, xr.k)((rr => {
        rr(!1)
      }));
      if (!gr.recycled && (0, mr.ab)()) {
        const {
          build: Wr,
          workers: or,
          pn: mr
        } = gr, xr = rr ?? gr.memoryMaximumBytes;
        gr = null === mr.compiled ? lr(Wr, or, xr) : pr(Wr, or, mr.compiled, xr)
      }
      return gr.loaded
    }

    function Lr(rr, Wr) {
      if (null !== gr) return (0, xr.i)([]);
      const or = rr.filter((rr => !nr.has(rr.name))).map((rr => {
        const or = new AbortController,
          mr = () => {
            dr.downloaded = !1, null !== gr && or.abort()
          },
          dr = {
            compiled: (0, Vr.b)((() => (0, Rr.b)(rr, (0, Zr.b)(rr.name, "ahead"), {
              priority: Wr,
              uW: or.signal,
              onDownloaded: () => {
                dr.downloaded = !0
              },
              onRefetch: mr,
              retries: {
                onRetry: mr
              }
            }))),
            cancel: or,
            downloaded: !1,
            state: "compiling"
          };
        return nr.set(rr.name, dr), (0, xr.k)((Wr => {
          (0, xr.s)(dr.compiled, (() => {
            dr.downloaded = !0, dr.state = "compiled", Wr()
          }), (mr => {
            dr.state = "failed", or.signal.aborted || console.warn(`Bloxd wasm: ${rr.name}'s compile ahead of the load failed: the load compiles it afresh`, mr), Wr()
          }))
        }))
      }));
      return (0, xr.i)(or)
    }

    function lr(rr, Wr, or) {
      Er ??= Br(Wr.name === rr.name ? [rr.name] : [rr.name, Wr.name]);
      const Vr = {
          compiled: null
        },
        Zr = (0, mr.K)((async () => {
          (0, dr.p)(), Sr.clear();
          const or = Fr(rr),
            mr = Wr.name === rr.name ? or : Fr(Wr);
          for (const {
              cancel: rr
            }
            of nr.values()) rr.abort();
          nr.clear(), await (0, xr.i)([or, mr]);
          const Zr = await or,
            Rr = await mr;
          return (0, dr.p)(), Vr.compiled = {
            module: Zr,
            workerModule: Rr
          }, Vr.compiled
        }), rr, or);
      return {
        build: rr,
        workers: Wr,
        memoryMaximumBytes: or,
        loaded: Zr,
        pn: Vr,
        recycled: !1
      }
    }

    function Qr(rr) {
      return Sr.get(rr)
    }

    function Fr(rr) {
      let Wr = performance.now();
      const or = nr.get(rr.name);
      nr.delete(rr.name);
      const mr = !0 === or?.downloaded ? or : void 0;
      return void 0 !== or && void 0 === mr && or.cancel.abort(), (0, xr.k)(((or, Zr) => {
        const dr = (mr, xr) => {
            Sr.set(rr.name, {
              path: xr,
              ms: performance.now() - Wr
            }), or(mr)
          },
          Rr = () => {
            (0, xr.s)(Cr(rr, "load", {}, (() => {
              (0, Vr.f)() && (Wr = performance.now())
            })), (rr => {
              let {
                module: Wr,
                path: or
              } = rr;
              dr(Wr, or)
            }), Zr)
          };
        void 0 === mr ? Rr() : (0, xr.s)(mr.compiled, (rr => {
          dr(rr, "ahead")
        }), Rr)
      }))
    }
    async function ar(rr, Wr) {
      const {
        module: or
      } = await Cr(rr, "optional", {
        retries: Wr
      });
      return or
    }
    async function Cr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        mr = arguments.length > 3 ? arguments[3] : void 0;
      const xr = () => (mr?.(), (0, Rr.c)(rr, (0, Zr.b)(rr.name, Wr), or));
      return await ("optional" === Wr ? (0, Vr.d)(xr) : (0, Vr.b)(xr))
    }
  },
  42011: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr,
      d: () => mr
    });
    const mr = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new or.U(or(42014))
      }
    };
    const xr = {
      name: "bloxd_wasm_models",
      url: function() {
        return new or.U(or(42019))
      }
    }
  },
  39543: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      d: () => gr,
      f: () => Xr,
      j: () => Vr
    });
    var mr = or(3063);
    let xr = null;

    function Vr() {
      if (null === xr) {
        const rr = (0, mr.k)((rr => {
          rr()
        }));
        xr = {
          core: rr,
          optional: rr
        }
      }
    }

    function Zr(rr) {
      return (0, mr.k)((Wr => {
        const or = () => {
          Wr()
        };
        (0, mr.s)(rr, or, or)
      }))
    }

    function dr(rr, Wr) {
      return (0, mr.k)(((or, xr) => {
        const Vr = () => {
          let rr;
          try {
            rr = Wr()
          } catch (Vr) {
            return void xr(Vr)
          }(0, mr.s)(rr, or, xr)
        };
        (0, mr.s)(rr, Vr, Vr)
      }))
    }

    function Rr(rr) {
      if (null === xr) return rr();
      const Wr = dr(xr.core, rr);
      return xr.core = Zr(Wr), Wr
    }

    function gr(rr) {
      if (null === xr) return rr();
      const Wr = xr.optional,
        or = dr((0, mr.k)((rr => {
          const or = () => {
              rr()
            },
            Vr = () => {
              (0, mr.s)((0, mr.k)((rr => {
                const Wr = () => {
                  const or = xr?.core;
                  if (void 0 === or) return void rr();
                  const Vr = () => {
                    xr?.core === or ? rr() : Wr()
                  };
                  (0, mr.s)(or, Vr, Vr)
                };
                Wr()
              })), or, or)
            };
          (0, mr.s)(Wr, Vr, Vr)
        })), rr);
      return xr.optional = Zr(or), or
    }

    function Xr() {
      return null !== xr
    }
  },
  8829: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(3050);
    const xr = {
      bloxd_wasm: () => "a4c8704d29adfe0267e0d96530255885e198ec98940fa77e2aada430fbeacac3",
      bloxd_wasm_client: () => "f830db2978ff6e58442eac4451b738b397013b41d2ea31cf3e49b66e2805757c",
      bloxd_wasm_workers: () => "d1c52f34cc3f61aa7fae0ff5a866b0c43048422278f6387b9b910ac365b42b1f",
      bloxd_wasm_models: () => "cc7a643c5649f6b29d2909e5d466e4576ce85365d3a693d25aa54e80e84a7952",
      bloxd_wasm_webgpu: () => "a9b512bc8af0c995dd60b7c6475234bc72ddbdb19cc863e7885f074154aa799a",
      bloxd_wasm_webgl: () => "aab589f7da56b5d09194fde2394bf9858eba8dac450560cf446b6d334cb0810e",
      bloxd_wasm_webgl1: () => "f7df82f92f47441651e1e9df846117eeaa872aff64e72190b8506ebc7607de77",
      bloxd_wasm_replay: () => "028e21db483a3e4bfa47cb07774b46a3d09b4b99f6c9e1b29031c305fa11559f",
      bloxd_wasm_recorder: () => "0654b66492573bbd40e15fa85c311ff64969f0a131b872f1cc27e83d5230e88a",
      bloxd_wasm_anim: () => "80ed336a09d71f06d680fd19a0c6f42a14c9ed7b4654129372c3ceaebe1db57f",
      bloxd_wasm_textures: () => "e9d2e6ace2397773fbc010d29109d3ca1412086e83e6ce04ae5995578b106c18",
      bloxd_wasm_shader_pack: () => "7257f78d4d2bf723e254e12433c400b4416fc4b2570ce0ed7847c6a27629180c"
    };
    var Vr = or(6820);

    function Zr(rr, Wr) {
      const or = Object.prototype.hasOwnProperty.call(xr, rr) ? xr[rr]() : void 0;
      if (void 0 !== or) return {
        sha256: or,
        onMismatch: () => {
          (0, Vr.n)(rr, Wr)
        },
        onReloaded: () => {
          (0, Vr.n)(rr, "reload")
        }
      };
      throw new mr.i(`${rr} has no release digest, so this build refuses it`)
    }
  },
  42037: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Xr,
      e: () => nr,
      h: () => gr,
      k: () => Rr
    });
    var mr = or(3054),
      xr = or(3050),
      Vr = or(42040);
    const Zr = new Map;
    let dr = null;

    function Rr(rr) {
      const Wr = rr.url();
      Zr.set(Wr.href, {
        url: Wr,
        replace: !0 === Zr.get(Wr.href)?.replace
      })
    }

    function gr(rr) {
      const Wr = rr.url();
      (0, Vr.j)(Wr), Zr.set(Wr.href, {
        url: Wr,
        replace: !0
      })
    }

    function Xr() {
      let rr = 0;
      for (const {
          url: Wr,
          replace: or
        }
        of Zr.values())(0, Vr.f)(Wr, or) && rr++;
      return {
        due: Zr.size - rr,
        filledBefore: rr
      }
    }

    function nr() {
      return dr ??= async function() {
        const rr = {
          downloaded: 0,
          failed: 0
        };
        for (const [or, {
            url: dr,
            replace: Rr
          }] of [...Zr])
          if ((0, Vr.f)(dr, Rr)) Zr.delete(or);
          else {
            try {
              await (0, xr.G)(dr, {
                priority: "low",
                cache: Rr ? "reload" : "default",
                keep: !1
              })
            } catch (Wr) {
              console.warn(`Bloxd wasm: ${or} didn't download for the HTTP cache: its next load takes its copy again: ${(0,mr.f)(Wr)}`), rr.failed++;
              continue
            }
            Zr.delete(or), (0, Vr.n)(dr, Rr), rr.downloaded++
          } return rr
      }().finally((() => {
        dr = null
      })), dr
    }
  },
  42040: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => nr,
      f: () => Nr,
      j: () => Er,
      l: () => Sr,
      n: () => Ur
    });
    const mr = "bloxd-wasmDownloaded",
      xr = "bloxd-wasmFilled",
      Vr = 12;

    function Zr(rr) {
      return rr.pathname.slice(rr.pathname.lastIndexOf("/") + 1)
    }

    function dr(rr) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const Wr = JSON.parse(localStorage.getItem(rr) ?? "[]");
        return Array.isArray(Wr) ? Wr.filter((rr => "string" === typeof rr)) : []
      } catch (Wr) {
        return console.warn(`Bloxd wasm: the record ${rr} could not be read: taking it as empty`, Wr), null
      }
    }

    function Rr(rr, Wr, or) {
      try {
        localStorage.setItem(rr, JSON.stringify(Wr.slice(-Vr)))
      } catch (mr) {
        console.warn(`Bloxd wasm: ${or}`, mr)
      }
    }

    function gr(rr, Wr) {
      return rr.filter((rr => rr !== Wr))
    }

    function Xr(rr, Wr, or) {
      const mr = dr(rr);
      null !== mr && Rr(rr, [...gr(mr, Wr), Wr], or)
    }

    function nr(rr) {
      return function(rr, Wr) {
        return dr(rr)?.includes(Zr(Wr)) ?? !1
      }(mr, rr)
    }

    function Sr(rr) {
      Xr(mr, Zr(rr), `${Zr(rr)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Er(rr) {
      const Wr = dr(mr),
        or = Zr(rr);
      !0 === Wr?.includes(or) && Rr(mr, gr(Wr, or), `${or} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Br(rr, Wr) {
      return Wr ? `${Zr(rr)}#replace` : Zr(rr)
    }

    function Nr(rr, Wr) {
      return dr(xr)?.includes(Br(rr, Wr)) ?? !1
    }

    function Ur(rr, Wr) {
      Xr(xr, Br(rr, Wr), `${Zr(rr)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Sr(rr)
    }
  },
  42030: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => tr,
      b: () => Mr,
      e: () => er,
      f: () => cr
    });
    var mr = or(3054),
      xr = or(3050),
      Vr = or(3063),
      Zr = or(42037),
      dr = or(42040),
      Rr = or(6820);
    const gr = Reflect.apply,
      Xr = "undefined" === typeof Worker ? void 0 : Worker,
      nr = Xr?.prototype.postMessage,
      Sr = Xr?.prototype.terminate,
      Er = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Br = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Nr = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Ur = function() {
        try {
          return (0, Rr.h)(Xr, "Worker", !0) && (0, Rr.h)(nr, "postMessage") && (0, Rr.h)(Sr, "terminate") && (0, Rr.h)(Nr, "buffer") && void 0 !== Er && void 0 !== Br
        } catch {
          return !1
        }
      }();
    let zr = !1;

    function Dr() {
      return Ur && !zr
    }
    class pr {
      worker = null;
      failed = !1;
      constructor() {
        if (Dr()) try {
          this.worker = Lr(), gr(Er, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const rr = this.worker;
        if (this.worker = null, null !== rr && this.failed) throw gr(Sr, rr, []), new Error("it did not run");
        return rr
      }
      stop() {
        const rr = this.worker;
        this.worker = null, null !== rr && gr(Sr, rr, [])
      }
    }
    class Kr {
      decoded;
      worker;
      reject;
      constructor(rr, Wr, or, Zr, dr) {
        try {
          this.worker = dr?.take() ?? Lr()
        } catch (Xr) {
          throw zr = !0, new Error(`The zstd decoder's worker did not start: ${(0,mr.f)(Xr)}`)
        }
        const Rr = this.worker;
        this.decoded = (0, Vr.k)(((Wr, Vr) => {
          this.reject = Vr;
          const dr = (rr, Wr) => {
            gr(Er, Rr, [rr, Wr])
          };
          dr("message", (rr => {
            Zr();
            try {
              const Vr = gr(Br, rr, []);
              if (!0 === Vr) Wr();
              else {
                if ("string" === typeof Vr) throw Vr.startsWith(mr.e) && (zr = !0), new Error(Vr);
                or(Vr, gr(xr.r, Vr, []))
              }
            } catch (Xr) {
              Vr(Xr)
            }
          })), dr("error", (() => {
            zr = !0, Vr(new Error("The zstd decoder's worker did not run"))
          })), dr("messageerror", (() => {
            Vr(new Error(`${rr}'s decoder sent a piece that could not be read`))
          }))
        })), (0, xr.V)(this.decoded), gr(nr, Rr, [
          [rr, Wr]
        ])
      }
      push(rr) {
        gr(nr, this.worker, [rr, [gr(Nr, rr, [])]])
      }
      end() {
        gr(nr, this.worker, [null])
      }
      markWorkerFailed() {
        zr = !0
      }
      fail(rr) {
        this.reject(rr), this.terminate()
      }
      terminate() {
        gr(Sr, this.worker, [])
      }
    }

    function Lr() {
      if (globalThis.Worker !== Xr) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(or.p + or.u(92), or.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const lr = Reflect.apply,
      Qr = ArrayBuffer,
      Fr = "undefined" === typeof Response ? void 0 : Response,
      ar = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Cr = function() {
        let rr;
        void 0 !== ar && new ar({
          __proto__: null,
          start(Wr) {
            const {
              enqueue: or,
              close: mr,
              error: xr
            } = Object.getPrototypeOf(Wr);
            rr = {
              enqueue: or,
              close: mr,
              error: xr
            }
          }
        }, {
          __proto__: null
        });
        return rr
      }(),
      Ar = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Cr && (0, Rr.h)(Fr, "Response", !0) && (0, Rr.h)(ar, "ReadableStream", !0) && (0, Rr.h)(Cr.enqueue, "enqueue") && (0, Rr.h)(Cr.close, "close") && (0, Rr.h)(Cr.error, "error") && (0, Rr.h)(xr.X, "body") && (0, Rr.h)(xr.O, "getReader") && (0, Rr.h)(xr.W, "read")
        } catch {
          return !1
        }
      }();
    async function fr(rr, Wr, or, Zr, dr, Rr, gr) {
      const Xr = new Qr(Wr),
        {
          controller: nr,
          compiled: Sr
        } = function(rr) {
          try {
            let rr;
            const Wr = new ar({
                __proto__: null,
                start(Wr) {
                  rr = Wr
                }
              }, {
                __proto__: null
              }),
              or = new Fr(Wr, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: rr,
              compiled: (0, xr.V)((0, xr.z)((0, xr.$)(or)))
            }
          } catch (Wr) {
            throw new Error(`${rr} could not be streamed into a compile: ${(0,mr.f)(Wr)}`)
          }
        }(rr),
        {
          enqueue: Er,
          close: Br,
          error: Nr
        } = Cr,
        Ur = rr => {
          try {
            lr(Nr, nr, [rr])
          } catch {}
        };
      let zr = 0;
      const Dr = (or, mr) => {
        if (zr + mr > Wr) throw new Error(`${rr} decoded past its module's ${Wr} bytes`);
        lr(xr.Y, new xr.m(Xr), [new xr.m(or), zr]);
        try {
          lr(Er, nr, [new xr.m(Xr, zr, mr)])
        } catch {}
        zr += mr
      };
      let pr, Lr;
      try {
        pr = new Kr(rr, Wr, Dr, Zr, gr)
      } catch (kr) {
        throw Ur(kr), kr
      }
      const Ar = rr => {
        pr.fail(rr), void 0 !== Lr && wr(Lr)
      };
      let fr = !1;
      or.addEventListener("abort", (() => {
        fr && pr.markWorkerFailed(), Ar(new Error(`${rr} stalled`))
      }), {
        once: !0
      }), (0, Vr.s)(Sr, (() => {}), Ar);
      try {
        let Rr;
        try {
          Rr = await fetch(rr, {
            signal: or
          })
        } catch (kr) {
          throw new Error(`Fetching ${rr} failed: ${(0,mr.f)(kr)}`)
        }
        const {
          ok: gr,
          status: Xr,
          body: nr
        } = function(rr, Wr) {
          try {
            const {
              ok: rr,
              status: or
            } = Wr;
            return {
              ok: rr,
              status: or,
              body: lr(xr.X, Wr, [])
            }
          } catch {
            throw new Error(`${rr} came in a response a page script made`)
          }
        }(rr, Rr);
        if (!gr) throw new Error(`Fetching ${rr} failed: HTTP ${Xr}`);
        Zr();
        const Sr = lr(xr.O, nr, []);
        Lr = Sr;
        const Er = () => {
          wr(Sr)
        };
        for ((0, Vr.s)(pr.decoded, Er, Er);;) {
          let Wr;
          try {
            Wr = await lr(xr.W, Sr, [])
          } catch (kr) {
            throw new Error(`Downloading ${rr} failed: ${(0,mr.f)(kr)}`)
          }
          if (Wr.done) break;
          Zr(), pr.push(Wr.value)
        }
        if (fr = !0, pr.end(), await pr.decoded, dr(), zr !== Wr) throw new Error(`${rr} ended before its module did`)
      } catch (kr) {
        throw Ur(kr), Ar(kr), kr
      }
      pr.terminate();
      try {
        lr(Br, nr, [])
      } catch {}
      const Or = await Sr;
      return void 0 !== Rr && await (0, xr.v)(rr, new xr.m(Xr), {
        sha256: Rr.sha256,
        onMismatch: () => {}
      }), Or
    }

    function wr(rr) {
      try {
        (0, xr.V)(rr.cancel())
      } catch {}
    }
    const Or = ".zst.bin",
      kr = 1e3;
    let hr = !1;

    function cr() {
      hr = !0
    }
    let br = null;

    function Gr(rr) {
      return br ??= function() {
        const rr = new Map,
          Wr = "bloxd_wasm_webgpu:5923681,bloxd_wasm_webgl:6353440,bloxd_wasm_webgl1:5200056,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3829330";
        for (const or of Wr?.split(",") ?? []) {
          const [Wr = "", mr] = or.split(":"), xr = Number(mr);
          Number.isInteger(xr) && xr > 0 && rr.set(Wr, xr)
        }
        return rr
      }(), br.get(rr)
    }
    async function tr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Rr = Gr(rr.name);
      if (void 0 === Rr) return vr(await Mr(rr, Wr, or), "cold-wasm");
      const gr = Ar && !hr ? new pr : null;
      let Xr;
      try {
        if ((0, dr.e)(rr.url()) && await async function(rr) {
            const Wr = new AbortController;
            let or;
            const mr = (0, Vr.k)((rr => {
              or = setTimeout((() => {
                Wr.abort(), rr(null)
              }), kr)
            }));
            try {
              const or = fetch(rr.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Wr.signal
                }),
                Zr = await (0, Vr.r)([or, mr]);
              return !!Zr?.ok && ((0, xr.V)(Zr.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(or)
            }
          }(rr.url())) return gr?.stop(), await async function(rr, Wr, or, xr) {
          let Vr = !1;
          const dr = or && {
            sha256: or.sha256,
            onMismatch: () => {
              Vr = !0
            }
          };
          try {
            return vr(await Mr(rr, dr, {
              ...xr,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Rr) {
            const dr = await Jr(rr, Wr, or, null);
            if (null === dr) {
              if (!Vr) throw Rr;
              console.warn(`${(0,mr.f)(Rr)}: downloading it again past the HTTP cache`);
              const Wr = await Mr(rr, or, {
                ...xr,
                reload: !0
              });
              return or?.onReloaded?.(), vr(Wr, "warm-reloaded")
            }
            return console.warn(`${rr.url().href} from the HTTP cache failed: ${(0,mr.f)(Rr)}: loaded its copy instead`), (0, Zr.h)(rr), vr(dr, Vr ? "warm-refused" : "warm-broken")
          }
        }(rr, Rr, Wr, or);
        Xr = await Jr(rr, Rr, Wr, gr)
      } finally {
        gr?.stop()
      }
      return null !== Xr ? ((0, Zr.k)(rr), vr(Xr, "cold-worker")) : vr(await Mr(rr, Wr, or), "cold-wasm")
    }
    async function er(rr) {
      const Wr = rr.url(),
        or = void 0 !== Gr(rr.name);
      or && (0, dr.e)(Wr) || await (0, xr.G)((or ? Ir(rr) : null) ?? Wr, {
        priority: "low",
        keep: !1
      })
    }

    function Ir(rr) {
      return !hr && Ar && Dr() ? `${rr.url().href}${Or}` : null
    }

    function vr(rr, Wr) {
      return {
        __proto__: null,
        module: rr,
        path: Wr
      }
    }

    function Mr(rr, Wr, or) {
      return void 0 === Gr(rr.name) ? (0, xr.F)(rr.url(), Wr, or) : (0, xr.F)(rr.url(), Wr, {
        ...or,
        hideThen: !0,
        onDownloaded: () => {
          (0, dr.l)(rr.url()), or.onDownloaded?.()
        }
      })
    }
    async function Jr(rr, Wr, or, Vr) {
      const Zr = Ir(rr);
      if (null === Zr) return null;
      try {
        return await (0, xr.Z)(Zr, ((rr, mr, xr) => fr(Zr, Wr, rr, mr, xr, or, Vr)))
      } catch (dr) {
        return console.warn(`${(0,mr.f)(dr)}: loading ${rr.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);