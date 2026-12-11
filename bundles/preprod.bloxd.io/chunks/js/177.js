export const id = 177;
export const ids = [177];
export const modules = {
  42175: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      g: () => fx
    });
    var Kx = Hx(39748),
      rx = Hx(42180),
      vx = Hx(5467),
      Bx = Hx(2891);

    function ox() {
      (0, Bx.g)() && (0, Kx.m)()
    }

    function fx() {
      (0, vx.h)() && (0, rx.o)()
    }
  },
  42198: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => cx,
      f: () => Tx
    });
    var Kx = Hx(42206),
      rx = Hx(42154),
      vx = Hx(6315),
      Bx = Hx(971),
      ox = Hx(39996),
      fx = Hx(42175);
    async function cx(xx, Ex) {
      return await Promise.all([(0, vx.i)(void 0, !0), (0, Bx.k)()]), (0, fx.c)(), (0, fx.g)(), (0, Kx.p)(xx, rx.e, {
        ...Ex,
        memoryMaximumBytes: (0, ox.o)()
      })
    }
    async function Tx() {
      return await (0, vx.i)(void 0, !0), (0, Kx.u)((0, ox.o)())
    }
  },
  42170: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/bloxd_wasm_models_bg.0744a248450e9c1fc216.wasm"
  },
  42163: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/bloxd_wasm_workers_bg.2f873bbccecc9bc5f93d.wasm"
  },
  42206: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Sx,
      e: () => ax,
      g: () => bx,
      h: () => jx,
      l: () => tx,
      p: () => Yx,
      q: () => dx,
      u: () => ux
    });
    var Kx = Hx(3139),
      rx = Hx(3152),
      vx = Hx(39748),
      Bx = Hx(9044),
      ox = Hx(6999),
      fx = Hx(42180);
    let cx = null,
      Tx = !1;
    const px = new Map,
      hx = new Map;
    let Px = null;

    function Zx(xx) {
      const Ex = Ex => xx.filter((xx => px.get(xx)?.state === Ex)).length,
        Hx = Ex("compiled");
      return Hx > 0 && Hx === xx.length ? "compiled" : Hx + Ex("compiling") > 0 ? "compiling" : "none"
    }

    function jx() {
      return Px ?? Zx([...px.keys()])
    }

    function Yx(xx, Ex, Hx) {
      if (null === cx) cx = Rx(xx, Ex, Hx?.memoryMaximumBytes);
      else if (function(xx, Ex, Hx) {
          Ex !== xx.build ? console.warn(`Bloxd wasm: ${Ex.name} was asked for after ${xx.build.name} started loading, which this thread keeps`) : Hx.name !== xx.workers.name && console.warn(`Bloxd wasm: ${Hx.name} was asked for workers after ${xx.workers.name}, which this thread keeps`)
        }(cx, xx, Ex), cx.recycled && null !== cx.Ap.compiled) return cx = Gx(cx.build, cx.workers, cx.Ap.compiled, Hx?.memoryMaximumBytes ?? cx.memoryMaximumBytes), cx.loaded;
      return Hx?.reloadFailedDownload && !Tx && (0, Kx.gb)() && (Tx = !0, cx = Rx(cx.build, cx.workers, cx.memoryMaximumBytes)), cx.loaded
    }

    function Sx() {
      return null !== cx && !cx.recycled && null !== cx.Ap.compiled && "ready" === (0, Kx.A)() && (0, Kx.m)() === cx.build && "function" === typeof cx.build.bindings.gh
    }

    function dx() {
      return !(null === cx || !Sx()) && (cx.build.bindings.gh(), (0, Kx.hb)(), hx.clear(), cx = {
        ...cx,
        loaded: (0, rx.g)((xx => {
          xx(!1)
        })),
        recycled: !0
      }, !0)
    }

    function Gx(xx, Ex, Hx, rx) {
      const vx = (0, Kx.K)((() => ((0, ox.o)(), hx.clear(), hx.set(xx.name, {
        path: "Ap",
        ms: 0
      }), hx.set(Ex.name, {
        path: "Ap",
        ms: 0
      }), Promise.resolve(Hx))), xx, rx);
      return {
        build: xx,
        workers: Ex,
        memoryMaximumBytes: rx,
        loaded: vx,
        Ap: {
          compiled: Hx
        },
        recycled: !1
      }
    }

    function ux(xx) {
      if (null === cx) return (0, rx.g)((xx => {
        xx(!1)
      }));
      if (!cx.recycled && (0, Kx.db)()) {
        const {
          build: Ex,
          workers: Hx,
          Ap: Kx
        } = cx, rx = xx ?? cx.memoryMaximumBytes;
        cx = null === Kx.compiled ? Rx(Ex, Hx, rx) : Gx(Ex, Hx, Kx.compiled, rx)
      }
      return cx.loaded
    }

    function ax(xx, Ex) {
      if (null !== cx) return (0, rx.e)([]);
      const Hx = xx.filter((xx => !px.has(xx.name))).map((xx => {
        const Hx = new AbortController,
          Kx = () => {
            ox.downloaded = !1, null !== cx && Hx.abort()
          },
          ox = {
            compiled: (0, vx.d)((() => (0, fx.e)(xx, (0, Bx.b)(xx.name, "ahead"), {
              priority: Ex,
              SK: Hx.signal,
              onDownloaded: () => {
                ox.downloaded = !0
              },
              onRefetch: Kx,
              retries: {
                onRetry: Kx
              }
            }))),
            cancel: Hx,
            downloaded: !1,
            state: "compiling"
          };
        return px.set(xx.name, ox), (0, rx.g)((Ex => {
          (0, rx.p)(ox.compiled, (() => {
            ox.downloaded = !0, ox.state = "compiled", Ex()
          }), (Kx => {
            ox.state = "failed", Hx.signal.aborted || console.warn(`Bloxd wasm: ${xx.name}'s compile ahead of the load failed: the load compiles it afresh`, Kx), Ex()
          }))
        }))
      }));
      return (0, rx.e)(Hx)
    }

    function Rx(xx, Ex, Hx) {
      Px ??= Zx(Ex.name === xx.name ? [xx.name] : [xx.name, Ex.name]);
      const vx = {
          compiled: null
        },
        Bx = (0, Kx.K)((async () => {
          (0, ox.o)(), hx.clear();
          const Hx = Ax(xx),
            Kx = Ex.name === xx.name ? Hx : Ax(Ex);
          for (const {
              cancel: xx
            }
            of px.values()) xx.abort();
          px.clear(), await (0, rx.e)([Hx, Kx]);
          const Bx = await Hx,
            fx = await Kx;
          return (0, ox.o)(), vx.compiled = {
            module: Bx,
            workerModule: fx
          }, vx.compiled
        }), xx, Hx);
      return {
        build: xx,
        workers: Ex,
        memoryMaximumBytes: Hx,
        loaded: Bx,
        Ap: vx,
        recycled: !1
      }
    }

    function tx(xx) {
      return hx.get(xx)
    }

    function Ax(xx) {
      let Ex = performance.now();
      const Hx = px.get(xx.name);
      px.delete(xx.name);
      const Kx = !0 === Hx?.downloaded ? Hx : void 0;
      return void 0 !== Hx && void 0 === Kx && Hx.cancel.abort(), (0, rx.g)(((Hx, Bx) => {
        const ox = (Kx, rx) => {
            hx.set(xx.name, {
              path: rx,
              ms: performance.now() - Ex
            }), Hx(Kx)
          },
          fx = () => {
            (0, rx.p)(Qx(xx, "load", {}, (() => {
              (0, vx.k)() && (Ex = performance.now())
            })), (xx => {
              let {
                module: Ex,
                path: Hx
              } = xx;
              ox(Ex, Hx)
            }), Bx)
          };
        void 0 === Kx ? fx() : (0, rx.p)(Kx.compiled, (xx => {
          ox(xx, "ahead")
        }), fx)
      }))
    }
    async function bx(xx, Ex) {
      const {
        module: Hx
      } = await Qx(xx, "optional", {
        retries: Ex
      });
      return Hx
    }
    async function Qx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Kx = arguments.length > 3 ? arguments[3] : void 0;
      const rx = () => (Kx?.(), (0, fx.i)(xx, (0, Bx.b)(xx.name, Ex), Hx));
      return await ("optional" === Ex ? (0, vx.g)(rx) : (0, vx.d)(rx))
    }
  },
  42154: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      e: () => Kx
    });
    const Kx = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Hx.U(Hx(42163))
      }
    };
    const rx = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Hx.U(Hx(42170))
      }
    }
  },
  39748: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx,
      g: () => cx,
      k: () => Tx,
      m: () => vx
    });
    var Kx = Hx(3152);
    let rx = null;

    function vx() {
      if (null === rx) {
        const xx = (0, Kx.g)((xx => {
          xx()
        }));
        rx = {
          core: xx,
          optional: xx
        }
      }
    }

    function Bx(xx) {
      return (0, Kx.g)((Ex => {
        const Hx = () => {
          Ex()
        };
        (0, Kx.p)(xx, Hx, Hx)
      }))
    }

    function ox(xx, Ex) {
      return (0, Kx.g)(((Hx, rx) => {
        const vx = () => {
          let xx;
          try {
            xx = Ex()
          } catch (vx) {
            return void rx(vx)
          }(0, Kx.p)(xx, Hx, rx)
        };
        (0, Kx.p)(xx, vx, vx)
      }))
    }

    function fx(xx) {
      if (null === rx) return xx();
      const Ex = ox(rx.core, xx);
      return rx.core = Bx(Ex), Ex
    }

    function cx(xx) {
      if (null === rx) return xx();
      const Ex = rx.optional,
        Hx = ox((0, Kx.g)((xx => {
          const Hx = () => {
              xx()
            },
            vx = () => {
              (0, Kx.p)((0, Kx.g)((xx => {
                const Ex = () => {
                  const Hx = rx?.core;
                  if (void 0 === Hx) return void xx();
                  const vx = () => {
                    rx?.core === Hx ? xx() : Ex()
                  };
                  (0, Kx.p)(Hx, vx, vx)
                };
                Ex()
              })), Hx, Hx)
            };
          (0, Kx.p)(Ex, vx, vx)
        })), xx);
      return rx.optional = Bx(Hx), Hx
    }

    function Tx() {
      return null !== rx
    }
  },
  9044: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(3148);
    const rx = {
      bloxd_wasm: () => "d5510041a48281a46df011292188a65a9b590e28e63f87de7b6b6f96e9565500",
      bloxd_wasm_client: () => "fac9f9890e3419944485994f0821fb87d764c70334d2a936d92ab5afd0ef0210",
      bloxd_wasm_workers: () => "9671855d883b8b50171732c7639f1cdb51bde92abbc67f920dd79f5f55f0fa4f",
      bloxd_wasm_models: () => "459a0e622d21277cae11c2eeb0c78b2e6281842adb1f47966ba12b22bba472d9",
      bloxd_wasm_webgpu: () => "361e8edd310721edeefebcdb6a42de88bd74c53745af66eb38a93e4874b16a9f",
      bloxd_wasm_webgl: () => "11a6b556e93ae57e204068f47f28edc6fea5efc73bc013698d63610334aade11",
      bloxd_wasm_webgl1: () => "5b1c71d2395485582ffa8ee9fbbd0194a5b97e09e1ff64623d0f404db1dc9916",
      bloxd_wasm_replay: () => "83f9905c9f19e878599908fe5dc21545ec1bd26e22957df1f80a21e5d3c0a431",
      bloxd_wasm_recorder: () => "d64e5a78f9b2c81b57ada475d3e7c9b7ebbafc9e7031265b7ec0504e1f37ebfe",
      bloxd_wasm_anim: () => "cdc5cd89112831feb345af2ac1036772afda83fef0c2a512a84a7f466bd4942e",
      bloxd_wasm_textures: () => "ca6b12ba1b3f1edeba9623081bad8bf127e934187b14c1df5092e84ff6d7ae60",
      bloxd_wasm_shader_pack: () => "5d13031b094f4cbfdb801b28c69db37565d439a5787b23fb871668197095f040"
    };
    var vx = Hx(6999);

    function Bx(xx, Ex) {
      const Hx = Object.prototype.hasOwnProperty.call(rx, xx) ? rx[xx]() : void 0;
      if (void 0 !== Hx) return {
        sha256: Hx,
        onMismatch: () => {
          (0, vx.k)(xx, Ex)
        },
        onReloaded: () => {
          (0, vx.k)(xx, "reload")
        }
      };
      throw new Kx.i(`${xx} has no release digest, so this build refuses it`)
    }
  },
  42183: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx,
      e: () => px,
      i: () => cx,
      l: () => fx
    });
    var Kx = Hx(3150),
      rx = Hx(3148),
      vx = Hx(42191);
    const Bx = new Map;
    let ox = null;

    function fx(xx) {
      const Ex = xx.url();
      Bx.set(Ex.href, {
        url: Ex,
        replace: !0 === Bx.get(Ex.href)?.replace
      })
    }

    function cx(xx) {
      const Ex = xx.url();
      (0, vx.k)(Ex), Bx.set(Ex.href, {
        url: Ex,
        replace: !0
      })
    }

    function Tx() {
      let xx = 0;
      for (const {
          url: Ex,
          replace: Hx
        }
        of Bx.values())(0, vx.i)(Ex, Hx) && xx++;
      return {
        due: Bx.size - xx,
        filledBefore: xx
      }
    }

    function px() {
      return ox ??= async function() {
        const xx = {
          downloaded: 0,
          failed: 0
        };
        for (const [Hx, {
            url: ox,
            replace: fx
          }] of [...Bx])
          if ((0, vx.i)(ox, fx)) Bx.delete(Hx);
          else {
            try {
              await (0, rx.F)(ox, {
                priority: "low",
                cache: fx ? "reload" : "default",
                keep: !1
              })
            } catch (Ex) {
              console.warn(`Bloxd wasm: ${Hx} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Kx.g)(Ex)}`), xx.failed++;
              continue
            }
            Bx.delete(Hx), (0, vx.o)(ox, fx), xx.downloaded++
          } return xx
      }().finally((() => {
        ox = null
      })), ox
    }
  },
  42191: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => px,
      i: () => jx,
      k: () => Px,
      l: () => hx,
      o: () => Yx
    });
    const Kx = "bloxd-wasmDownloaded",
      rx = "bloxd-wasmFilled",
      vx = 12;

    function Bx(xx) {
      return xx.pathname.slice(xx.pathname.lastIndexOf("/") + 1)
    }

    function ox(xx) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const Ex = JSON.parse(localStorage.getItem(xx) ?? "[]");
        return Array.isArray(Ex) ? Ex.filter((xx => "string" === typeof xx)) : []
      } catch (Ex) {
        return console.warn(`Bloxd wasm: the record ${xx} could not be read: taking it as empty`, Ex), null
      }
    }

    function fx(xx, Ex, Hx) {
      try {
        localStorage.setItem(xx, JSON.stringify(Ex.slice(-vx)))
      } catch (Kx) {
        console.warn(`Bloxd wasm: ${Hx}`, Kx)
      }
    }

    function cx(xx, Ex) {
      return xx.filter((xx => xx !== Ex))
    }

    function Tx(xx, Ex, Hx) {
      const Kx = ox(xx);
      null !== Kx && fx(xx, [...cx(Kx, Ex), Ex], Hx)
    }

    function px(xx) {
      return function(xx, Ex) {
        return ox(xx)?.includes(Bx(Ex)) ?? !1
      }(Kx, xx)
    }

    function hx(xx) {
      Tx(Kx, Bx(xx), `${Bx(xx)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Px(xx) {
      const Ex = ox(Kx),
        Hx = Bx(xx);
      !0 === Ex?.includes(Hx) && fx(Kx, cx(Ex, Hx), `${Hx} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Zx(xx, Ex) {
      return Ex ? `${Bx(xx)}#replace` : Bx(xx)
    }

    function jx(xx, Ex) {
      return ox(rx)?.includes(Zx(xx, Ex)) ?? !1
    }

    function Yx(xx, Ex) {
      Tx(rx, Zx(xx, Ex), `${Bx(xx)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), hx(xx)
    }
  },
  42180: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      i: () => lx,
      e: () => Mx,
      k: () => yx,
      o: () => gx
    });
    var Kx = Hx(3150),
      rx = Hx(3148),
      vx = Hx(3152),
      Bx = Hx(42183),
      ox = Hx(42191),
      fx = Hx(6999);
    const cx = Reflect.apply,
      Tx = "undefined" === typeof Worker ? void 0 : Worker,
      px = Tx?.prototype.postMessage,
      hx = Tx?.prototype.terminate,
      Px = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Zx = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      jx = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Yx = function() {
        try {
          return (0, fx.e)(Tx, "Worker", !0) && (0, fx.e)(px, "postMessage") && (0, fx.e)(hx, "terminate") && (0, fx.e)(jx, "buffer") && void 0 !== Px && void 0 !== Zx
        } catch {
          return !1
        }
      }();
    let Sx = !1;

    function dx() {
      return Yx && !Sx
    }
    class Gx {
      worker = null;
      failed = !1;
      constructor() {
        if (dx()) try {
          this.worker = ax(), cx(Px, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const xx = this.worker;
        if (this.worker = null, null !== xx && this.failed) throw cx(hx, xx, []), new Error("it did not run");
        return xx
      }
      stop() {
        const xx = this.worker;
        this.worker = null, null !== xx && cx(hx, xx, [])
      }
    }
    class ux {
      decoded;
      worker;
      reject;
      constructor(xx, Ex, Hx, Bx, ox) {
        try {
          this.worker = ox?.take() ?? ax()
        } catch (Tx) {
          throw Sx = !0, new Error(`The zstd decoder's worker did not start: ${(0,Kx.g)(Tx)}`)
        }
        const fx = this.worker;
        this.decoded = (0, vx.g)(((Ex, vx) => {
          this.reject = vx;
          const ox = (xx, Ex) => {
            cx(Px, fx, [xx, Ex])
          };
          ox("message", (xx => {
            Bx();
            try {
              const vx = cx(Zx, xx, []);
              if (!0 === vx) Ex();
              else {
                if ("string" === typeof vx) throw vx.startsWith(Kx.c) && (Sx = !0), new Error(vx);
                Hx(vx, cx(rx.s, vx, []))
              }
            } catch (Tx) {
              vx(Tx)
            }
          })), ox("error", (() => {
            Sx = !0, vx(new Error("The zstd decoder's worker did not run"))
          })), ox("messageerror", (() => {
            vx(new Error(`${xx}'s decoder sent a piece that could not be read`))
          }))
        })), (0, rx.R)(this.decoded), cx(px, fx, [
          [xx, Ex]
        ])
      }
      push(xx) {
        cx(px, this.worker, [xx, [cx(jx, xx, [])]])
      }
      end() {
        cx(px, this.worker, [null])
      }
      markWorkerFailed() {
        Sx = !0
      }
      fail(xx) {
        this.reject(xx), this.terminate()
      }
      terminate() {
        cx(hx, this.worker, [])
      }
    }

    function ax() {
      if (globalThis.Worker !== Tx) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Hx.p + Hx.u(92), Hx.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Rx = Reflect.apply,
      tx = ArrayBuffer,
      Ax = "undefined" === typeof Response ? void 0 : Response,
      bx = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Qx = function() {
        let xx;
        void 0 !== bx && new bx({
          __proto__: null,
          start(Ex) {
            const {
              enqueue: Hx,
              close: Kx,
              error: rx
            } = Object.getPrototypeOf(Ex);
            xx = {
              enqueue: Hx,
              close: Kx,
              error: rx
            }
          }
        }, {
          __proto__: null
        });
        return xx
      }(),
      nx = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Qx && (0, fx.e)(Ax, "Response", !0) && (0, fx.e)(bx, "ReadableStream", !0) && (0, fx.e)(Qx.enqueue, "enqueue") && (0, fx.e)(Qx.close, "close") && (0, fx.e)(Qx.error, "error") && (0, fx.e)(rx.X, "body") && (0, fx.e)(rx.K, "getReader") && (0, fx.e)(rx.V, "read")
        } catch {
          return !1
        }
      }();
    async function wx(xx, Ex, Hx, Bx, ox, fx, cx) {
      const Tx = new tx(Ex),
        {
          controller: px,
          compiled: hx
        } = function(xx) {
          try {
            let xx;
            const Ex = new bx({
                __proto__: null,
                start(Ex) {
                  xx = Ex
                }
              }, {
                __proto__: null
              }),
              Hx = new Ax(Ex, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: xx,
              compiled: (0, rx.R)((0, rx.z)((0, rx.db)(Hx)))
            }
          } catch (Ex) {
            throw new Error(`${xx} could not be streamed into a compile: ${(0,Kx.g)(Ex)}`)
          }
        }(xx),
        {
          enqueue: Px,
          close: Zx,
          error: jx
        } = Qx,
        Yx = xx => {
          try {
            Rx(jx, px, [xx])
          } catch {}
        };
      let Sx = 0;
      const dx = (Hx, Kx) => {
        if (Sx + Kx > Ex) throw new Error(`${xx} decoded past its module's ${Ex} bytes`);
        Rx(rx.Z, new rx.k(Tx), [new rx.k(Hx), Sx]);
        try {
          Rx(Px, px, [new rx.k(Tx, Sx, Kx)])
        } catch {}
        Sx += Kx
      };
      let Gx, ax;
      try {
        Gx = new ux(xx, Ex, dx, Bx, cx)
      } catch (Xx) {
        throw Yx(Xx), Xx
      }
      const nx = xx => {
        Gx.fail(xx), void 0 !== ax && Dx(ax)
      };
      let wx = !1;
      Hx.addEventListener("abort", (() => {
        wx && Gx.markWorkerFailed(), nx(new Error(`${xx} stalled`))
      }), {
        once: !0
      }), (0, vx.p)(hx, (() => {}), nx);
      try {
        let fx;
        try {
          fx = await fetch(xx, {
            signal: Hx
          })
        } catch (Xx) {
          throw new Error(`Fetching ${xx} failed: ${(0,Kx.g)(Xx)}`)
        }
        const {
          ok: cx,
          status: Tx,
          body: px
        } = function(xx, Ex) {
          try {
            const {
              ok: xx,
              status: Hx
            } = Ex;
            return {
              ok: xx,
              status: Hx,
              body: Rx(rx.X, Ex, [])
            }
          } catch {
            throw new Error(`${xx} came in a response a page script made`)
          }
        }(xx, fx);
        if (!cx) throw new Error(`Fetching ${xx} failed: HTTP ${Tx}`);
        Bx();
        const hx = Rx(rx.K, px, []);
        ax = hx;
        const Px = () => {
          Dx(hx)
        };
        for ((0, vx.p)(Gx.decoded, Px, Px);;) {
          let Ex;
          try {
            Ex = await Rx(rx.V, hx, [])
          } catch (Xx) {
            throw new Error(`Downloading ${xx} failed: ${(0,Kx.g)(Xx)}`)
          }
          if (Ex.done) break;
          Bx(), Gx.push(Ex.value)
        }
        if (wx = !0, Gx.end(), await Gx.decoded, ox(), Sx !== Ex) throw new Error(`${xx} ended before its module did`)
      } catch (Xx) {
        throw Yx(Xx), nx(Xx), Xx
      }
      Gx.terminate();
      try {
        Rx(Zx, px, [])
      } catch {}
      const Fx = await hx;
      return void 0 !== fx && await (0, rx.w)(xx, new rx.k(Tx), {
        sha256: fx.sha256,
        onMismatch: () => {}
      }), Fx
    }

    function Dx(xx) {
      try {
        (0, rx.R)(xx.cancel())
      } catch {}
    }
    const Fx = ".zst.bin",
      Xx = 1e3;
    let qx = !1;

    function gx() {
      qx = !0
    }
    let Vx = null;

    function Ix(xx) {
      return Vx ??= function() {
        const xx = new Map,
          Ex = "bloxd_wasm_webgpu:5978854,bloxd_wasm_webgl:6375528,bloxd_wasm_webgl1:5221617,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3847125";
        for (const Hx of Ex?.split(",") ?? []) {
          const [Ex = "", Kx] = Hx.split(":"), rx = Number(Kx);
          Number.isInteger(rx) && rx > 0 && xx.set(Ex, rx)
        }
        return xx
      }(), Vx.get(xx)
    }
    async function lx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const fx = Ix(xx.name);
      if (void 0 === fx) return kx(await Mx(xx, Ex, Hx), "cold-wasm");
      const cx = nx && !qx ? new Gx : null;
      let Tx;
      try {
        if ((0, ox.e)(xx.url()) && await async function(xx) {
            const Ex = new AbortController;
            let Hx;
            const Kx = (0, vx.g)((xx => {
              Hx = setTimeout((() => {
                Ex.abort(), xx(null)
              }), Xx)
            }));
            try {
              const Hx = fetch(xx.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Ex.signal
                }),
                Bx = await (0, vx.l)([Hx, Kx]);
              return !!Bx?.ok && ((0, rx.R)(Bx.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Hx)
            }
          }(xx.url())) return cx?.stop(), await async function(xx, Ex, Hx, rx) {
          let vx = !1;
          const ox = Hx && {
            sha256: Hx.sha256,
            onMismatch: () => {
              vx = !0
            }
          };
          try {
            return kx(await Mx(xx, ox, {
              ...rx,
              reloadOnMismatch: !1
            }), "warm")
          } catch (fx) {
            const ox = await Jx(xx, Ex, Hx, null);
            if (null === ox) {
              if (!vx) throw fx;
              console.warn(`${(0,Kx.g)(fx)}: downloading it again past the HTTP cache`);
              const Ex = await Mx(xx, Hx, {
                ...rx,
                reload: !0
              });
              return Hx?.onReloaded?.(), kx(Ex, "warm-reloaded")
            }
            return console.warn(`${xx.url().href} from the HTTP cache failed: ${(0,Kx.g)(fx)}: loaded its copy instead`), (0, Bx.i)(xx), kx(ox, vx ? "warm-refused" : "warm-broken")
          }
        }(xx, fx, Ex, Hx);
        Tx = await Jx(xx, fx, Ex, cx)
      } finally {
        cx?.stop()
      }
      return null !== Tx ? ((0, Bx.l)(xx), kx(Tx, "cold-worker")) : kx(await Mx(xx, Ex, Hx), "cold-wasm")
    }
    async function yx(xx) {
      const Ex = xx.url(),
        Hx = void 0 !== Ix(xx.name);
      Hx && (0, ox.e)(Ex) || await (0, rx.F)((Hx ? Ux(xx) : null) ?? Ex, {
        priority: "low",
        keep: !1
      })
    }

    function Ux(xx) {
      return !qx && nx && dx() ? `${xx.url().href}${Fx}` : null
    }

    function kx(xx, Ex) {
      return {
        __proto__: null,
        module: xx,
        path: Ex
      }
    }

    function Mx(xx, Ex, Hx) {
      return void 0 === Ix(xx.name) ? (0, rx.E)(xx.url(), Ex, Hx) : (0, rx.E)(xx.url(), Ex, {
        ...Hx,
        hideThen: !0,
        onDownloaded: () => {
          (0, ox.l)(xx.url()), Hx.onDownloaded?.()
        }
      })
    }
    async function Jx(xx, Ex, Hx, vx) {
      const Bx = Ux(xx);
      if (null === Bx) return null;
      try {
        return await (0, rx.$)(Bx, ((xx, Kx, rx) => wx(Bx, Ex, xx, Kx, rx, Hx, vx)))
      } catch (ox) {
        return console.warn(`${(0,Kx.g)(ox)}: loading ${xx.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);