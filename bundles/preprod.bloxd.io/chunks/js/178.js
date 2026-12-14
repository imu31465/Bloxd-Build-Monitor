export const id = 178;
export const ids = [178];
export const modules = {
  43e3: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      e: () => ap
    });
    var Zp = gp(40575),
      Tp = gp(43008),
      zp = gp(5785),
      Op = gp(3084);

    function Dp() {
      (0, Op.i)() && (0, Zp.o)()
    }

    function ap() {
      (0, zp.e)() && (0, Tp.l)()
    }
  },
  43022: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp,
      e: () => Ip
    });
    var Zp = gp(43031),
      Tp = gp(42983),
      zp = gp(6558),
      Op = gp(1050),
      Dp = gp(40831),
      ap = gp(43e3);
    async function Bp(pp, op) {
      return await Promise.all([(0, zp.f)(void 0, !0), (0, Op.o)()]), (0, ap.c)(), (0, ap.e)(), (0, Zp.q)(pp, Tp.g, {
        ...op,
        memoryMaximumBytes: (0, Dp.p)()
      })
    }
    async function Ip() {
      return await (0, zp.f)(void 0, !0), (0, Zp.u)((0, Dp.p)())
    }
  },
  42997: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/bloxd_wasm_models_bg.499f0290285d1285b5d0.wasm"
  },
  42991: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/bloxd_wasm_workers_bg.88f832ccba8bfcda2163.wasm"
  },
  43031: (pp, op, gp) => {
    gp.d(op, {
      c: () => Up,
      f: () => vp,
      j: () => Ap,
      k: () => Cp,
      m: () => Rp,
      q: () => ip,
      r: () => rp,
      u: () => Vp
    });
    var Zp = gp(3339),
      Tp = gp(3350),
      zp = gp(40575),
      Op = gp(9293),
      Dp = gp(7247),
      ap = gp(43008);
    let Bp = null,
      Ip = !1;
    const lp = new Map,
      bp = new Map;
    let jp = null;

    function qp(pp) {
      const op = op => pp.filter((pp => lp.get(pp)?.state === op)).length,
        gp = op("compiled");
      return gp > 0 && gp === pp.length ? "compiled" : gp + op("compiling") > 0 ? "compiling" : "none"
    }

    function Cp() {
      return jp ?? qp([...lp.keys()])
    }

    function ip(pp, op, gp) {
      if (null === Bp) Bp = Sp(pp, op, gp?.memoryMaximumBytes);
      else if (function(pp, op, gp) {
          op !== pp.build ? console.warn(`Bloxd wasm: ${op.name} was asked for after ${pp.build.name} started loading, which this thread keeps`) : gp.name !== pp.workers.name && console.warn(`Bloxd wasm: ${gp.name} was asked for workers after ${pp.workers.name}, which this thread keeps`)
        }(Bp, pp, op), Bp.recycled && null !== Bp.Ol.compiled) return Bp = dp(Bp.build, Bp.workers, Bp.Ol.compiled, gp?.memoryMaximumBytes ?? Bp.memoryMaximumBytes), Bp.loaded;
      return gp?.reloadFailedDownload && !Ip && (0, Zp.W)() && (Ip = !0, Bp = Sp(Bp.build, Bp.workers, Bp.memoryMaximumBytes)), Bp.loaded
    }

    function Up() {
      return null !== Bp && !Bp.recycled && null !== Bp.Ol.compiled && "ready" === (0, Zp.u)() && (0, Zp.g)() === Bp.build && "function" === typeof Bp.build.bindings.qb
    }

    function rp() {
      return !(null === Bp || !Up()) && (Bp.build.bindings.qb(), (0, Zp.Y)(), bp.clear(), Bp = {
        ...Bp,
        loaded: (0, Tp.i)((pp => {
          pp(!1)
        })),
        recycled: !0
      }, !0)
    }

    function dp(pp, op, gp, Tp) {
      const zp = (0, Zp.G)((() => ((0, Dp.r)(), bp.clear(), bp.set(pp.name, {
        path: "Ol",
        ms: 0
      }), bp.set(op.name, {
        path: "Ol",
        ms: 0
      }), Promise.resolve(gp))), pp, Tp);
      return {
        build: pp,
        workers: op,
        memoryMaximumBytes: Tp,
        loaded: zp,
        Ol: {
          compiled: gp
        },
        recycled: !1
      }
    }

    function Vp(pp) {
      if (null === Bp) return (0, Tp.i)((pp => {
        pp(!1)
      }));
      if (!Bp.recycled && (0, Zp.U)()) {
        const {
          build: op,
          workers: gp,
          Ol: Zp
        } = Bp, Tp = pp ?? Bp.memoryMaximumBytes;
        Bp = null === Zp.compiled ? Sp(op, gp, Tp) : dp(op, gp, Zp.compiled, Tp)
      }
      return Bp.loaded
    }

    function vp(pp, op) {
      if (null !== Bp) return (0, Tp.f)([]);
      const gp = pp.filter((pp => !lp.has(pp.name))).map((pp => {
        const gp = new AbortController,
          Zp = () => {
            Dp.downloaded = !1, null !== Bp && gp.abort()
          },
          Dp = {
            compiled: (0, zp.e)((() => (0, ap.e)(pp, (0, Op.b)(pp.name, "ahead"), {
              priority: op,
              Qo: gp.signal,
              onDownloaded: () => {
                Dp.downloaded = !0
              },
              onRefetch: Zp,
              retries: {
                onRetry: Zp
              }
            }))),
            cancel: gp,
            downloaded: !1,
            state: "compiling"
          };
        return lp.set(pp.name, Dp), (0, Tp.i)((op => {
          (0, Tp.p)(Dp.compiled, (() => {
            Dp.downloaded = !0, Dp.state = "compiled", op()
          }), (Zp => {
            Dp.state = "failed", gp.signal.aborted || console.warn(`Bloxd wasm: ${pp.name}'s compile ahead of the load failed: the load compiles it afresh`, Zp), op()
          }))
        }))
      }));
      return (0, Tp.f)(gp)
    }

    function Sp(pp, op, gp) {
      jp ??= qp(op.name === pp.name ? [pp.name] : [pp.name, op.name]);
      const zp = {
          compiled: null
        },
        Op = (0, Zp.G)((async () => {
          (0, Dp.r)(), bp.clear();
          const gp = Fp(pp),
            Zp = op.name === pp.name ? gp : Fp(op);
          for (const {
              cancel: pp
            }
            of lp.values()) pp.abort();
          lp.clear(), await (0, Tp.f)([gp, Zp]);
          const Op = await gp,
            ap = await Zp;
          return (0, Dp.r)(), zp.compiled = {
            module: Op,
            workerModule: ap
          }, zp.compiled
        }), pp, gp);
      return {
        build: pp,
        workers: op,
        memoryMaximumBytes: gp,
        loaded: Op,
        Ol: zp,
        recycled: !1
      }
    }

    function Rp(pp) {
      return bp.get(pp)
    }

    function Fp(pp) {
      let op = performance.now();
      const gp = lp.get(pp.name);
      lp.delete(pp.name);
      const Zp = !0 === gp?.downloaded ? gp : void 0;
      return void 0 !== gp && void 0 === Zp && gp.cancel.abort(), (0, Tp.i)(((gp, Op) => {
        const Dp = (Zp, Tp) => {
            bp.set(pp.name, {
              path: Tp,
              ms: performance.now() - op
            }), gp(Zp)
          },
          ap = () => {
            (0, Tp.p)(yp(pp, "load", {}, (() => {
              (0, zp.l)() && (op = performance.now())
            })), (pp => {
              let {
                module: op,
                path: gp
              } = pp;
              Dp(op, gp)
            }), Op)
          };
        void 0 === Zp ? ap() : (0, Tp.p)(Zp.compiled, (pp => {
          Dp(pp, "ahead")
        }), ap)
      }))
    }
    async function Ap(pp, op) {
      const {
        module: gp
      } = await yp(pp, "optional", {
        retries: op
      });
      return gp
    }
    async function yp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Zp = arguments.length > 3 ? arguments[3] : void 0;
      const Tp = () => (Zp?.(), (0, ap.g)(pp, (0, Op.b)(pp.name, op), gp));
      return await ("optional" === op ? (0, zp.i)(Tp) : (0, zp.e)(Tp))
    }
  },
  42983: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      g: () => Zp
    });
    const Zp = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new gp.U(gp(42991))
      }
    };
    const Tp = {
      name: "bloxd_wasm_models",
      url: function() {
        return new gp.U(gp(42997))
      }
    }
  },
  40575: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      i: () => Bp,
      l: () => Ip,
      o: () => zp
    });
    var Zp = gp(3350);
    let Tp = null;

    function zp() {
      if (null === Tp) {
        const pp = (0, Zp.i)((pp => {
          pp()
        }));
        Tp = {
          core: pp,
          optional: pp
        }
      }
    }

    function Op(pp) {
      return (0, Zp.i)((op => {
        const gp = () => {
          op()
        };
        (0, Zp.p)(pp, gp, gp)
      }))
    }

    function Dp(pp, op) {
      return (0, Zp.i)(((gp, Tp) => {
        const zp = () => {
          let pp;
          try {
            pp = op()
          } catch (zp) {
            return void Tp(zp)
          }(0, Zp.p)(pp, gp, Tp)
        };
        (0, Zp.p)(pp, zp, zp)
      }))
    }

    function ap(pp) {
      if (null === Tp) return pp();
      const op = Dp(Tp.core, pp);
      return Tp.core = Op(op), op
    }

    function Bp(pp) {
      if (null === Tp) return pp();
      const op = Tp.optional,
        gp = Dp((0, Zp.i)((pp => {
          const gp = () => {
              pp()
            },
            zp = () => {
              (0, Zp.p)((0, Zp.i)((pp => {
                const op = () => {
                  const gp = Tp?.core;
                  if (void 0 === gp) return void pp();
                  const zp = () => {
                    Tp?.core === gp ? pp() : op()
                  };
                  (0, Zp.p)(gp, zp, zp)
                };
                op()
              })), gp, gp)
            };
          (0, Zp.p)(op, zp, zp)
        })), pp);
      return Tp.optional = Op(gp), gp
    }

    function Ip() {
      return null !== Tp
    }
  },
  9293: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(3341);
    const Tp = {
      bloxd_wasm: () => "55fdb021467d36a07712fe136c0c80dd0450a34a7ddfbc2abb48f78265fb37f5",
      bloxd_wasm_client: () => "8b297022599d52e29b8a0d0980090f094ec2b07948c0bc5fdf5a21e1d25d6d3f",
      bloxd_wasm_workers: () => "c770fd42c79efd6c4991b154ecafdf0518e2b3d77e6a84784d0b0d9820e5495d",
      bloxd_wasm_models: () => "bdffb2cbeabc3ab55c8806f78f63bd530efe0a0e94623504f59264f7709959f5",
      bloxd_wasm_webgpu: () => "de6d6369c90d8911c865893bc37a0280d65b1999a747bd9f334eec26275447ed",
      bloxd_wasm_webgl: () => "982aa9c3cfbd6ed204b778535cbf7a698dfa5a72cd138f4f6082a9ec21672dc2",
      bloxd_wasm_webgl1: () => "4615864545992fbf9bfaa5170ecb052cb228af9577d0c8e233dfa3d6a8ad4355",
      bloxd_wasm_replay: () => "ccf207f8bf8ca12e5243cdec6b380199b3904725f065ef2e84bebcb11c1d97b0",
      bloxd_wasm_recorder: () => "b770fe20fb1b1280c1317ce4816e5b769992031aeb79ec90f9af6d4b883cf9d4",
      bloxd_wasm_anim: () => "4939c3a337ccc020cdf13410737fe79f04ccd8b257bee4916a4f5997c01599bb",
      bloxd_wasm_textures: () => "cf1858202e8af4636fc6726370d503264042a1758c31a35f28da180be60b8ea6",
      bloxd_wasm_shader_pack: () => "9bc3d7b9a6a557d2fc0a5196a839697ff6e186b74e20ed04c7ad59eeae0d9070"
    };
    var zp = gp(7247);

    function Op(pp, op) {
      const gp = Object.prototype.hasOwnProperty.call(Tp, pp) ? Tp[pp]() : void 0;
      if (void 0 !== gp) return {
        sha256: gp,
        onMismatch: () => {
          (0, zp.q)(pp, op)
        },
        onReloaded: () => {
          (0, zp.q)(pp, "reload")
        }
      };
      throw new Zp.g(`${pp} has no release digest, so this build refuses it`)
    }
  },
  43010: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ip,
      e: () => lp,
      g: () => Bp,
      h: () => ap
    });
    var Zp = gp(3347),
      Tp = gp(3341),
      zp = gp(43018);
    const Op = new Map;
    let Dp = null;

    function ap(pp) {
      const op = pp.url();
      Op.set(op.href, {
        url: op,
        replace: !0 === Op.get(op.href)?.replace
      })
    }

    function Bp(pp) {
      const op = pp.url();
      (0, zp.g)(op), Op.set(op.href, {
        url: op,
        replace: !0
      })
    }

    function Ip() {
      let pp = 0;
      for (const {
          url: op,
          replace: gp
        }
        of Op.values())(0, zp.f)(op, gp) && pp++;
      return {
        due: Op.size - pp,
        filledBefore: pp
      }
    }

    function lp() {
      return Dp ??= async function() {
        const pp = {
          downloaded: 0,
          failed: 0
        };
        for (const [gp, {
            url: Dp,
            replace: ap
          }] of [...Op])
          if ((0, zp.f)(Dp, ap)) Op.delete(gp);
          else {
            try {
              await (0, Tp.E)(Dp, {
                priority: "low",
                cache: ap ? "reload" : "default",
                keep: !1
              })
            } catch (op) {
              console.warn(`Bloxd wasm: ${gp} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Zp.h)(op)}`), pp.failed++;
              continue
            }
            Op.delete(gp), (0, zp.m)(Dp, ap), pp.downloaded++
          } return pp
      }().finally((() => {
        Dp = null
      })), Dp
    }
  },
  43018: (pp, op, gp) => {
    gp.d(op, {
      d: () => lp,
      f: () => Cp,
      g: () => jp,
      j: () => bp,
      m: () => ip
    });
    const Zp = "bloxd-wasmDownloaded",
      Tp = "bloxd-wasmFilled",
      zp = 12;

    function Op(pp) {
      return pp.pathname.slice(pp.pathname.lastIndexOf("/") + 1)
    }

    function Dp(pp) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const op = JSON.parse(localStorage.getItem(pp) ?? "[]");
        return Array.isArray(op) ? op.filter((pp => "string" === typeof pp)) : []
      } catch (op) {
        return console.warn(`Bloxd wasm: the record ${pp} could not be read: taking it as empty`, op), null
      }
    }

    function ap(pp, op, gp) {
      try {
        localStorage.setItem(pp, JSON.stringify(op.slice(-zp)))
      } catch (Zp) {
        console.warn(`Bloxd wasm: ${gp}`, Zp)
      }
    }

    function Bp(pp, op) {
      return pp.filter((pp => pp !== op))
    }

    function Ip(pp, op, gp) {
      const Zp = Dp(pp);
      null !== Zp && ap(pp, [...Bp(Zp, op), op], gp)
    }

    function lp(pp) {
      return function(pp, op) {
        return Dp(pp)?.includes(Op(op)) ?? !1
      }(Zp, pp)
    }

    function bp(pp) {
      Ip(Zp, Op(pp), `${Op(pp)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function jp(pp) {
      const op = Dp(Zp),
        gp = Op(pp);
      !0 === op?.includes(gp) && ap(Zp, Bp(op, gp), `${gp} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function qp(pp, op) {
      return op ? `${Op(pp)}#replace` : Op(pp)
    }

    function Cp(pp, op) {
      return Dp(Tp)?.includes(qp(pp, op)) ?? !1
    }

    function ip(pp, op) {
      Ip(Tp, qp(pp, op), `${Op(pp)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), bp(pp)
    }
  },
  43008: (pp, op, gp) => {
    gp.d(op, {
      g: () => cp,
      e: () => Hp,
      h: () => Gp,
      l: () => Xp
    });
    var Zp = gp(3347),
      Tp = gp(3341),
      zp = gp(3350),
      Op = gp(43010),
      Dp = gp(43018),
      ap = gp(7247);
    const Bp = Reflect.apply,
      Ip = "undefined" === typeof Worker ? void 0 : Worker,
      lp = Ip?.prototype.postMessage,
      bp = Ip?.prototype.terminate,
      jp = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      qp = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Cp = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      ip = function() {
        try {
          return (0, ap.g)(Ip, "Worker", !0) && (0, ap.g)(lp, "postMessage") && (0, ap.g)(bp, "terminate") && (0, ap.g)(Cp, "buffer") && void 0 !== jp && void 0 !== qp
        } catch {
          return !1
        }
      }();
    let Up = !1;

    function rp() {
      return ip && !Up
    }
    class dp {
      worker = null;
      failed = !1;
      constructor() {
        if (rp()) try {
          this.worker = vp(), Bp(jp, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const pp = this.worker;
        if (this.worker = null, null !== pp && this.failed) throw Bp(bp, pp, []), new Error("it did not run");
        return pp
      }
      stop() {
        const pp = this.worker;
        this.worker = null, null !== pp && Bp(bp, pp, [])
      }
    }
    class Vp {
      decoded;
      worker;
      reject;
      constructor(pp, op, gp, Op, Dp) {
        try {
          this.worker = Dp?.take() ?? vp()
        } catch (Ip) {
          throw Up = !0, new Error(`The zstd decoder's worker did not start: ${(0,Zp.h)(Ip)}`)
        }
        const ap = this.worker;
        this.decoded = (0, zp.i)(((op, zp) => {
          this.reject = zp;
          const Dp = (pp, op) => {
            Bp(jp, ap, [pp, op])
          };
          Dp("message", (pp => {
            Op();
            try {
              const zp = Bp(qp, pp, []);
              if (!0 === zp) op();
              else {
                if ("string" === typeof zp) throw zp.startsWith(Zp.e) && (Up = !0), new Error(zp);
                gp(zp, Bp(Tp.s, zp, []))
              }
            } catch (Ip) {
              zp(Ip)
            }
          })), Dp("error", (() => {
            Up = !0, zp(new Error("The zstd decoder's worker did not run"))
          })), Dp("messageerror", (() => {
            zp(new Error(`${pp}'s decoder sent a piece that could not be read`))
          }))
        })), (0, Tp.Q)(this.decoded), Bp(lp, ap, [
          [pp, op]
        ])
      }
      push(pp) {
        Bp(lp, this.worker, [pp, [Bp(Cp, pp, [])]])
      }
      end() {
        Bp(lp, this.worker, [null])
      }
      markWorkerFailed() {
        Up = !0
      }
      fail(pp) {
        this.reject(pp), this.terminate()
      }
      terminate() {
        Bp(bp, this.worker, [])
      }
    }

    function vp() {
      if (globalThis.Worker !== Ip) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(gp.p + gp.u(92), gp.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Sp = Reflect.apply,
      Rp = ArrayBuffer,
      Fp = "undefined" === typeof Response ? void 0 : Response,
      Ap = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      yp = function() {
        let pp;
        void 0 !== Ap && new Ap({
          __proto__: null,
          start(op) {
            const {
              enqueue: gp,
              close: Zp,
              error: Tp
            } = Object.getPrototypeOf(op);
            pp = {
              enqueue: gp,
              close: Zp,
              error: Tp
            }
          }
        }, {
          __proto__: null
        });
        return pp
      }(),
      sp = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== yp && (0, ap.g)(Fp, "Response", !0) && (0, ap.g)(Ap, "ReadableStream", !0) && (0, ap.g)(yp.enqueue, "enqueue") && (0, ap.g)(yp.close, "close") && (0, ap.g)(yp.error, "error") && (0, ap.g)(Tp.Y, "body") && (0, ap.g)(Tp.J, "getReader") && (0, ap.g)(Tp.U, "read")
        } catch {
          return !1
        }
      }();
    async function Jp(pp, op, gp, Op, Dp, ap, Bp) {
      const Ip = new Rp(op),
        {
          controller: lp,
          compiled: bp
        } = function(pp) {
          try {
            let pp;
            const op = new Ap({
                __proto__: null,
                start(op) {
                  pp = op
                }
              }, {
                __proto__: null
              }),
              gp = new Fp(op, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: pp,
              compiled: (0, Tp.Q)((0, Tp.v)((0, Tp.eb)(gp)))
            }
          } catch (op) {
            throw new Error(`${pp} could not be streamed into a compile: ${(0,Zp.h)(op)}`)
          }
        }(pp),
        {
          enqueue: jp,
          close: qp,
          error: Cp
        } = yp,
        ip = pp => {
          try {
            Sp(Cp, lp, [pp])
          } catch {}
        };
      let Up = 0;
      const rp = (gp, Zp) => {
        if (Up + Zp > op) throw new Error(`${pp} decoded past its module's ${op} bytes`);
        Sp(Tp.Z, new Tp.k(Ip), [new Tp.k(gp), Up]);
        try {
          Sp(jp, lp, [new Tp.k(Ip, Up, Zp)])
        } catch {}
        Up += Zp
      };
      let dp, vp;
      try {
        dp = new Vp(pp, op, rp, Op, Bp)
      } catch (Mp) {
        throw ip(Mp), Mp
      }
      const sp = pp => {
        dp.fail(pp), void 0 !== vp && Lp(vp)
      };
      let Jp = !1;
      gp.addEventListener("abort", (() => {
        Jp && dp.markWorkerFailed(), sp(new Error(`${pp} stalled`))
      }), {
        once: !0
      }), (0, zp.p)(bp, (() => {}), sp);
      try {
        let ap;
        try {
          ap = await fetch(pp, {
            signal: gp
          })
        } catch (Mp) {
          throw new Error(`Fetching ${pp} failed: ${(0,Zp.h)(Mp)}`)
        }
        const {
          ok: Bp,
          status: Ip,
          body: lp
        } = function(pp, op) {
          try {
            const {
              ok: pp,
              status: gp
            } = op;
            return {
              ok: pp,
              status: gp,
              body: Sp(Tp.Y, op, [])
            }
          } catch {
            throw new Error(`${pp} came in a response a page script made`)
          }
        }(pp, ap);
        if (!Bp) throw new Error(`Fetching ${pp} failed: HTTP ${Ip}`);
        Op();
        const bp = Sp(Tp.J, lp, []);
        vp = bp;
        const jp = () => {
          Lp(bp)
        };
        for ((0, zp.p)(dp.decoded, jp, jp);;) {
          let op;
          try {
            op = await Sp(Tp.U, bp, [])
          } catch (Mp) {
            throw new Error(`Downloading ${pp} failed: ${(0,Zp.h)(Mp)}`)
          }
          if (op.done) break;
          Op(), dp.push(op.value)
        }
        if (Jp = !0, dp.end(), await dp.decoded, Dp(), Up !== op) throw new Error(`${pp} ended before its module did`)
      } catch (Mp) {
        throw ip(Mp), sp(Mp), Mp
      }
      dp.terminate();
      try {
        Sp(qp, lp, [])
      } catch {}
      const kp = await bp;
      return void 0 !== ap && await (0, Tp.t)(pp, new Tp.k(Ip), {
        sha256: ap.sha256,
        onMismatch: () => {}
      }), kp
    }

    function Lp(pp) {
      try {
        (0, Tp.Q)(pp.cancel())
      } catch {}
    }
    const kp = ".zst.bin",
      Mp = 1e3;
    let np = !1;

    function Xp() {
      np = !0
    }
    let mp = null;

    function Wp(pp) {
      return mp ??= function() {
        const pp = new Map,
          op = "bloxd_wasm_webgpu:6038716,bloxd_wasm_webgl:6406588,bloxd_wasm_webgl1:5250949,bloxd_wasm_workers:222745,bloxd_wasm_models:479530,bloxd_wasm_client:3865244";
        for (const gp of op?.split(",") ?? []) {
          const [op = "", Zp] = gp.split(":"), Tp = Number(Zp);
          Number.isInteger(Tp) && Tp > 0 && pp.set(op, Tp)
        }
        return pp
      }(), mp.get(pp)
    }
    async function cp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ap = Wp(pp.name);
      if (void 0 === ap) return Pp(await Hp(pp, op, gp), "cold-wasm");
      const Bp = sp && !np ? new dp : null;
      let Ip;
      try {
        if ((0, Dp.d)(pp.url()) && await async function(pp) {
            const op = new AbortController;
            let gp;
            const Zp = (0, zp.i)((pp => {
              gp = setTimeout((() => {
                op.abort(), pp(null)
              }), Mp)
            }));
            try {
              const gp = fetch(pp.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: op.signal
                }),
                Op = await (0, zp.n)([gp, Zp]);
              return !!Op?.ok && ((0, Tp.Q)(Op.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(gp)
            }
          }(pp.url())) return Bp?.stop(), await async function(pp, op, gp, Tp) {
          let zp = !1;
          const Dp = gp && {
            sha256: gp.sha256,
            onMismatch: () => {
              zp = !0
            }
          };
          try {
            return Pp(await Hp(pp, Dp, {
              ...Tp,
              reloadOnMismatch: !1
            }), "warm")
          } catch (ap) {
            const Dp = await Yp(pp, op, gp, null);
            if (null === Dp) {
              if (!zp) throw ap;
              console.warn(`${(0,Zp.h)(ap)}: downloading it again past the HTTP cache`);
              const op = await Hp(pp, gp, {
                ...Tp,
                reload: !0
              });
              return gp?.onReloaded?.(), Pp(op, "warm-reloaded")
            }
            return console.warn(`${pp.url().href} from the HTTP cache failed: ${(0,Zp.h)(ap)}: loaded its copy instead`), (0, Op.g)(pp), Pp(Dp, zp ? "warm-refused" : "warm-broken")
          }
        }(pp, ap, op, gp);
        Ip = await Yp(pp, ap, op, Bp)
      } finally {
        Bp?.stop()
      }
      return null !== Ip ? ((0, Op.h)(pp), Pp(Ip, "cold-worker")) : Pp(await Hp(pp, op, gp), "cold-wasm")
    }
    async function Gp(pp) {
      const op = pp.url(),
        gp = void 0 !== Wp(pp.name);
      gp && (0, Dp.d)(op) || await (0, Tp.E)((gp ? wp(pp) : null) ?? op, {
        priority: "low",
        keep: !1
      })
    }

    function wp(pp) {
      return !np && sp && rp() ? `${pp.url().href}${kp}` : null
    }

    function Pp(pp, op) {
      return {
        __proto__: null,
        module: pp,
        path: op
      }
    }

    function Hp(pp, op, gp) {
      return void 0 === Wp(pp.name) ? (0, Tp.A)(pp.url(), op, gp) : (0, Tp.A)(pp.url(), op, {
        ...gp,
        hideThen: !0,
        onDownloaded: () => {
          (0, Dp.j)(pp.url()), gp.onDownloaded?.()
        }
      })
    }
    async function Yp(pp, op, gp, zp) {
      const Op = wp(pp);
      if (null === Op) return null;
      try {
        return await (0, Tp.ab)(Op, ((pp, Zp, Tp) => Jp(Op, op, pp, Zp, Tp, gp, zp)))
      } catch (Dp) {
        return console.warn(`${(0,Zp.h)(Dp)}: loading ${pp.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);