export const id = 154;
export const ids = [154];
export const modules = {
  38270: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => vx,
      d: () => rH,
      h: () => Cx,
      l: () => HH,
      p: () => kx,
      r: () => yx
    });
    var rx = Ox(2671),
      Kx = Ox(2687),
      hx = Ox(7941),
      cx = Ox(5844),
      Jx = Ox(2682),
      tx = Ox(2677);
    const Sx = "bloxd-wasmDownloaded",
      Dx = 12;

    function ox(xx) {
      return xx.pathname.slice(xx.pathname.lastIndexOf("/") + 1)
    }

    function ix() {
      try {
        if ("undefined" === typeof localStorage) return null;
        const xx = JSON.parse(localStorage.getItem(Sx) ?? "[]");
        return Array.isArray(xx) ? xx.filter((xx => "string" === typeof xx)) : []
      } catch (xx) {
        return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", xx), null
      }
    }
    const Xx = Reflect.apply,
      Ix = "undefined" === typeof Worker ? void 0 : Worker,
      jx = Ix?.prototype.postMessage,
      Nx = Ix?.prototype.terminate,
      Ax = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      fx = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Tx = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      ax = function() {
        try {
          return (0, cx.i)(Ix, "Worker", !0) && (0, cx.i)(jx, "postMessage") && (0, cx.i)(Nx, "terminate") && (0, cx.i)(Tx, "buffer") && void 0 !== Ax && void 0 !== fx
        } catch {
          return !1
        }
      }();
    let Px = !1;

    function zx() {
      return ax && !Px
    }
    class Wx {
      worker = null;
      failed = !1;
      constructor() {
        if (zx()) try {
          this.worker = Fx(), Xx(Ax, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const xx = this.worker;
        if (this.worker = null, null !== xx && this.failed) throw Xx(Nx, xx, []), new Error("it did not run");
        return xx
      }
      stop() {
        const xx = this.worker;
        this.worker = null, null !== xx && Xx(Nx, xx, [])
      }
    }
    class Yx {
      decoded;
      worker;
      reject;
      constructor(xx, Hx, Ox, rx, hx) {
        try {
          this.worker = hx?.take() ?? Fx()
        } catch (Sx) {
          throw Px = !0, new Error(`The zstd decoder's worker did not start: ${(0,Jx.f)(Sx)}`)
        }
        const cx = this.worker;
        this.decoded = (0, Kx.m)(((Hx, Kx) => {
          this.reject = Kx;
          const hx = (xx, Hx) => {
            Xx(Ax, cx, [xx, Hx])
          };
          hx("message", (xx => {
            rx();
            try {
              const rx = Xx(fx, xx, []);
              if (!0 === rx) Hx();
              else {
                if ("string" === typeof rx) throw rx.startsWith(Jx.c) && (Px = !0), new Error(rx);
                Ox(rx, Xx(tx.u, rx, []))
              }
            } catch (Sx) {
              Kx(Sx)
            }
          })), hx("error", (() => {
            Px = !0, Kx(new Error("The zstd decoder's worker did not run"))
          })), hx("messageerror", (() => {
            Kx(new Error(`${xx}'s decoder sent a piece that could not be read`))
          }))
        })), (0, tx.L)(this.decoded), Xx(jx, cx, [
          [xx, Hx]
        ])
      }
      push(xx) {
        Xx(jx, this.worker, [xx, [Xx(Tx, xx, [])]])
      }
      end() {
        Xx(jx, this.worker, [null])
      }
      markWorkerFailed() {
        Px = !0
      }
      fail(xx) {
        this.reject(xx), this.terminate()
      }
      terminate() {
        Xx(Nx, this.worker, [])
      }
    }

    function Fx() {
      if (globalThis.Worker !== Ix) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Ox.p + Ox.u(81), Ox.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const ux = Reflect.apply,
      dx = ArrayBuffer,
      Gx = "undefined" === typeof Response ? void 0 : Response,
      bx = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Mx = function() {
        let xx;
        void 0 !== bx && new bx({
          __proto__: null,
          start(Hx) {
            const {
              enqueue: Ox,
              close: rx,
              error: Kx
            } = Object.getPrototypeOf(Hx);
            xx = {
              enqueue: Ox,
              close: rx,
              error: Kx
            }
          }
        }, {
          __proto__: null
        });
        return xx
      }(),
      Qx = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Mx && (0, cx.i)(Gx, "Response", !0) && (0, cx.i)(bx, "ReadableStream", !0) && (0, cx.i)(Mx.enqueue, "enqueue") && (0, cx.i)(Mx.close, "close") && (0, cx.i)(Mx.error, "error") && (0, cx.i)(tx.Q, "body") && (0, cx.i)(tx.E, "getReader") && (0, cx.i)(tx.M, "read")
        } catch {
          return !1
        }
      }();
    async function mx(xx, Hx, Ox, rx, hx, cx, Sx) {
      const Dx = new dx(Hx),
        {
          controller: ox,
          compiled: ix
        } = function(xx) {
          try {
            let xx;
            const Hx = new bx({
                __proto__: null,
                start(Hx) {
                  xx = Hx
                }
              }, {
                __proto__: null
              }),
              Ox = new Gx(Hx, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: xx,
              compiled: (0, tx.L)((0, tx.w)((0, tx.V)(Ox)))
            }
          } catch (Hx) {
            throw new Error(`${xx} could not be streamed into a compile: ${(0,Jx.f)(Hx)}`)
          }
        }(xx),
        {
          enqueue: Xx,
          close: Ix,
          error: jx
        } = Mx,
        Nx = xx => {
          try {
            ux(jx, ox, [xx])
          } catch {}
        };
      let Ax = 0;
      const fx = (Ox, rx) => {
        if (Ax + rx > Hx) throw new Error(`${xx} decoded past its module's ${Hx} bytes`);
        ux(tx.R, new tx.j(Dx), [new tx.j(Ox), Ax]);
        try {
          ux(Xx, ox, [new tx.j(Dx, Ax, rx)])
        } catch {}
        Ax += rx
      };
      let Tx, ax;
      try {
        Tx = new Yx(xx, Hx, fx, rx, Sx)
      } catch (Fx) {
        throw Nx(Fx), Fx
      }
      const Px = xx => {
        Tx.fail(xx), void 0 !== ax && sx(ax)
      };
      let zx = !1;
      Ox.addEventListener("abort", (() => {
        zx && Tx.markWorkerFailed(), Px(new Error(`${xx} stalled`))
      }), {
        once: !0
      }), (0, Kx.s)(ix, (() => {}), Px);
      try {
        let cx;
        try {
          cx = await fetch(xx, {
            signal: Ox
          })
        } catch (Fx) {
          throw new Error(`Fetching ${xx} failed: ${(0,Jx.f)(Fx)}`)
        }
        const {
          ok: Sx,
          status: Dx,
          body: ox
        } = function(xx, Hx) {
          try {
            const {
              ok: xx,
              status: Ox
            } = Hx;
            return {
              ok: xx,
              status: Ox,
              body: ux(tx.Q, Hx, [])
            }
          } catch {
            throw new Error(`${xx} came in a response a page script made`)
          }
        }(xx, cx);
        if (!Sx) throw new Error(`Fetching ${xx} failed: HTTP ${Dx}`);
        rx();
        const ix = ux(tx.E, ox, []);
        ax = ix;
        const Xx = () => {
          sx(ix)
        };
        for ((0, Kx.s)(Tx.decoded, Xx, Xx);;) {
          let Hx;
          try {
            Hx = await ux(tx.M, ix, [])
          } catch (Fx) {
            throw new Error(`Downloading ${xx} failed: ${(0,Jx.f)(Fx)}`)
          }
          if (Hx.done) break;
          rx(), Tx.push(Hx.value)
        }
        if (zx = !0, Tx.end(), await Tx.decoded, hx(), Ax !== Hx) throw new Error(`${xx} ended before its module did`)
      } catch (Fx) {
        throw Nx(Fx), Px(Fx), Fx
      }
      Tx.terminate();
      try {
        ux(Ix, ox, [])
      } catch {}
      const Wx = await ix;
      return void 0 !== cx && await (0, tx.v)(xx, new tx.j(Dx), {
        sha256: cx.sha256,
        onMismatch: () => {}
      }), Wx
    }

    function sx(xx) {
      try {
        (0, tx.L)(xx.cancel())
      } catch {}
    }
    const nx = ".zst.bin",
      lx = 1e3;
    let ex = null;

    function px(xx) {
      return ex ??= function() {
        const xx = new Map,
          Hx = "bloxd_wasm_webgpu:5391444,bloxd_wasm_webgl:5845950,bloxd_wasm_webgl1:5082112,bloxd_wasm_workers:218803,bloxd_wasm_models:478499,bloxd_wasm_client:3864452";
        for (const Ox of Hx?.split(",") ?? []) {
          const [Hx = "", rx] = Ox.split(":"), Kx = Number(rx);
          Number.isInteger(Kx) && Kx > 0 && xx.set(Hx, Kx)
        }
        return xx
      }(), ex.get(xx)
    }
    async function Ex(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rx = px(xx.name);
      if (void 0 === rx) return Rx(await Ux(xx, Hx, Ox), "cold-wasm");
      const hx = Qx ? new Wx : null;
      let cx;
      try {
        if (Sx = xx.url(), ix()?.includes(ox(Sx)) && await async function(xx) {
            const Hx = new AbortController;
            let Ox;
            const rx = (0, Kx.m)((xx => {
              Ox = setTimeout((() => {
                Hx.abort(), xx(null)
              }), lx)
            }));
            try {
              const Ox = fetch(xx.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Hx.signal
                }),
                hx = await (0, Kx.r)([Ox, rx]);
              return !!hx?.ok && ((0, tx.L)(hx.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Ox)
            }
          }(xx.url())) return hx?.stop(), await async function(xx, Hx, Ox, rx) {
          let Kx = !1;
          const hx = Ox && {
            sha256: Ox.sha256,
            onMismatch: () => {
              Kx = !0
            }
          };
          try {
            return Rx(await Ux(xx, hx, rx), "warm")
          } catch (cx) {
            const rx = await qx(xx, Hx, Ox, null);
            if (null === rx) throw Kx && Ox.onMismatch(), cx;
            return console.warn(`${xx.url().href} from the HTTP cache failed: ${(0,Jx.f)(cx)}: loaded its copy instead`), Rx(rx, Kx ? "warm-refused" : "warm-broken")
          }
        }(xx, rx, Hx, Ox);
        cx = await qx(xx, rx, Hx, hx)
      } finally {
        hx?.stop()
      }
      var Sx;
      return null !== cx ? Rx(cx, "cold-worker") : Rx(await Ux(xx, Hx, Ox), "cold-wasm")
    }

    function Rx(xx, Hx) {
      return {
        __proto__: null,
        module: xx,
        path: Hx
      }
    }

    function Ux(xx, Hx, Ox) {
      return void 0 === px(xx.name) ? (0, tx.A)(xx.url(), Hx, Ox) : (0, tx.A)(xx.url(), Hx, {
        ...Ox,
        hideThen: !0,
        onDownloaded: () => {
          ! function(xx) {
            const Hx = ix();
            if (null === Hx) return;
            const Ox = ox(xx),
              rx = Hx.filter((xx => xx !== Ox));
            rx.push(Ox);
            try {
              localStorage.setItem(Sx, JSON.stringify(rx.slice(-Dx)))
            } catch (Kx) {
              console.warn(`Bloxd wasm: ${Ox} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, Kx)
            }
          }(xx.url()), Ox.onDownloaded?.()
        }
      })
    }
    async function qx(xx, Hx, Ox, rx) {
      if (!Qx || !zx()) return null;
      const Kx = xx.url(),
        hx = `${Kx.href}${nx}`;
      try {
        return await (0, tx.T)(hx, ((xx, Kx, cx) => mx(hx, Hx, xx, Kx, cx, Ox, rx)))
      } catch (cx) {
        return console.warn(`${(0,Jx.f)(cx)}: loading ${Kx.href} instead`), null
      }
    }
    let Lx = null,
      Vx = !1;
    const wx = new Map,
      Bx = new Map;
    let Zx = null;

    function gx(xx) {
      const Hx = Hx => xx.filter((xx => wx.get(xx)?.state === Hx)).length,
        Ox = Hx("compiled");
      return Ox > 0 && Ox === xx.length ? "compiled" : Ox + Hx("compiling") > 0 ? "compiling" : "none"
    }

    function Cx() {
      return Zx ?? gx([...wx.keys()])
    }

    function kx(xx, Hx, Ox) {
      return null === Lx ? Lx = xH(xx, Hx, Ox?.memoryMaximumBytes) : xx !== Lx.build ? console.warn(`Bloxd wasm: ${xx.name} was asked for after ${Lx.build.name} started loading, which this thread keeps`) : Hx.name !== Lx.workers.name && console.warn(`Bloxd wasm: ${Hx.name} was asked for workers after ${Lx.workers.name}, which this thread keeps`), Ox?.reloadFailedDownload && !Vx && (0, rx.eb)() && (Vx = !0, Lx = xH(Lx.build, Lx.workers, Lx.memoryMaximumBytes)), Lx.loaded
    }

    function yx(xx) {
      return null === Lx ? (0, Kx.m)((xx => {
        xx(!1)
      })) : ((0, rx.cb)() && (Lx = xH(Lx.build, Lx.workers, xx ?? Lx.memoryMaximumBytes)), Lx.loaded)
    }

    function vx(xx, Hx) {
      if (null !== Lx) return (0, Kx.i)([]);
      const Ox = xx.filter((xx => !wx.has(xx.name))).map((xx => {
        const Ox = new AbortController,
          rx = {
            compiled: Ux(xx, (0, hx.d)(xx.name), {
              priority: Hx,
              rH: Ox.signal,
              onDownloaded: () => {
                rx.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  rx.downloaded = !1, null !== Lx && Ox.abort()
                }
              }
            }),
            cancel: Ox,
            downloaded: !1,
            state: "compiling"
          };
        return wx.set(xx.name, rx), (0, Kx.m)((Hx => {
          (0, Kx.s)(rx.compiled, (() => {
            rx.downloaded = !0, rx.state = "compiled", Hx()
          }), (Kx => {
            rx.state = "failed", Ox.signal.aborted || console.warn(`Bloxd wasm: ${xx.name}'s compile ahead of the load failed: the load compiles it afresh`, Kx), Hx()
          }))
        }))
      }));
      return (0, Kx.i)(Ox)
    }

    function xH(xx, Hx, Ox) {
      Zx ??= gx(Hx.name === xx.name ? [xx.name] : [xx.name, Hx.name]);
      const hx = (0, rx.I)((async () => {
        (0, cx.B)(), Bx.clear();
        const Ox = OH(xx),
          rx = Hx.name === xx.name ? Ox : OH(Hx);
        for (const {
            cancel: xx
          }
          of wx.values()) xx.abort();
        wx.clear(), await (0, Kx.i)([Ox, rx]);
        const hx = await Ox,
          Jx = await rx;
        return (0, cx.B)(), {
          module: hx,
          workerModule: Jx
        }
      }), xx, Ox);
      return {
        build: xx,
        workers: Hx,
        memoryMaximumBytes: Ox,
        loaded: hx
      }
    }

    function HH(xx) {
      return Bx.get(xx)
    }

    function OH(xx) {
      const Hx = performance.now(),
        Ox = wx.get(xx.name);
      wx.delete(xx.name);
      const rx = !0 === Ox?.downloaded ? Ox : void 0;
      return void 0 !== Ox && void 0 === rx && Ox.cancel.abort(), (0, Kx.m)(((Ox, hx) => {
        const cx = (rx, Kx) => {
            Bx.set(xx.name, {
              path: Kx,
              ms: performance.now() - Hx
            }), Ox(rx)
          },
          Jx = () => {
            (0, Kx.s)(KH(xx), (xx => {
              let {
                module: Hx,
                path: Ox
              } = xx;
              cx(Hx, Ox)
            }), hx)
          };
        void 0 === rx ? Jx() : (0, Kx.s)(rx.compiled, (xx => {
          cx(xx, "ahead")
        }), Jx)
      }))
    }
    async function rH(xx, Hx) {
      const {
        module: Ox
      } = await KH(xx, {
        retries: Hx
      });
      return Ox
    }
    async function KH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await Ex(xx, (0, hx.d)(xx.name), Hx)
    }
  },
  7941: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(2677);
    const Kx = {
      bloxd_wasm: () => "6ff2d8cb677fe1c8c62cf05f174214399379ff6db547e2c4554c7965525c8eeb",
      bloxd_wasm_client: () => "133607e2603c785a908ff3da00c44686e3fb00141850977a027ba04080963c80",
      bloxd_wasm_workers: () => "35748db9936412f425424a771895b2db275403b3937f227790a1ce7204550edb",
      bloxd_wasm_models: () => "9bf6353043863e12fe538c3120a02f0604d017e2ff6b92a4493b1eaced75a4e4",
      bloxd_wasm_webgpu: () => "7a4f474f0ca2bcb826ee1aac3947477333f94b6cc6a6c3caf7bd29bf6b3c5765",
      bloxd_wasm_webgl: () => "957db2bb803d9a97ce6094ccbaaeffa134b319ba79962983d142ad7065e1dd4a",
      bloxd_wasm_webgl1: () => "8b6c8a0edd029b0d7936c9e26856208afa97ab278498b6665f606e1366ee382e",
      bloxd_wasm_replay: () => "e3449259f158155c96933ab7fe0c0e237753b60ee1fd764e3fd8d5328b5b6167",
      bloxd_wasm_recorder: () => "34cff15beb42886cde8e862d3c4aa379a43ee88c29c2cf9533718010f7d962d5",
      bloxd_wasm_anim: () => "76bcca1ea341cee61a25bcea95147517494dacba4edf79df271afaaa5c5ecaf7",
      bloxd_wasm_textures: () => "807617d6773d1dfa81a08652319aae55e94acca95a08ee7b3c8949ee4871034f",
      bloxd_wasm_shader_pack: () => "d8b475d9f13cd275c311d5367472c992e9fd0f1b95e97a2de1a416c2e3f1972c"
    };
    var hx = Ox(5844);

    function cx(xx) {
      const Hx = Object.prototype.hasOwnProperty.call(Kx, xx) ? Kx[xx]() : void 0;
      if (void 0 !== Hx) return {
        sha256: Hx,
        onMismatch: hx.y
      };
      throw new rx.e(`${xx} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);