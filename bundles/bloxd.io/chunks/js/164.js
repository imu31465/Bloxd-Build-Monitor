export const id = 164;
export const ids = [164];
export const modules = {
  39226: (xx, px, gx) => {
    gx.d(px, {
      e: () => jx,
      i: () => pp,
      k: () => rx,
      l: () => Ax,
      p: () => mx,
      s: () => Ex
    });
    var Zx = gx(3027),
      Px = gx(3038),
      Ux = gx(8700),
      bx = gx(6661),
      Fx = gx(3034),
      fx = gx(3032),
      zx = gx(39228),
      kx = gx(39232);
    const sx = Reflect.apply,
      ax = "undefined" === typeof Worker ? void 0 : Worker,
      wx = ax?.prototype.postMessage,
      Nx = ax?.prototype.terminate,
      lx = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Ix = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      cx = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      vx = function() {
        try {
          return (0, bx.i)(ax, "Worker", !0) && (0, bx.i)(wx, "postMessage") && (0, bx.i)(Nx, "terminate") && (0, bx.i)(cx, "buffer") && void 0 !== lx && void 0 !== Ix
        } catch {
          return !1
        }
      }();
    let dx = !1;

    function Yx() {
      return vx && !dx
    }
    class qx {
      worker = null;
      failed = !1;
      constructor() {
        if (Yx()) try {
          this.worker = nx(), sx(lx, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const xx = this.worker;
        if (this.worker = null, null !== xx && this.failed) throw sx(Nx, xx, []), new Error("it did not run");
        return xx
      }
      stop() {
        const xx = this.worker;
        this.worker = null, null !== xx && sx(Nx, xx, [])
      }
    }
    class hx {
      decoded;
      worker;
      reject;
      constructor(xx, px, gx, Zx, Ux) {
        try {
          this.worker = Ux?.take() ?? nx()
        } catch (zx) {
          throw dx = !0, new Error(`The zstd decoder's worker did not start: ${(0,Fx.f)(zx)}`)
        }
        const bx = this.worker;
        this.decoded = (0, Px.g)(((px, Px) => {
          this.reject = Px;
          const Ux = (xx, px) => {
            sx(lx, bx, [xx, px])
          };
          Ux("message", (xx => {
            Zx();
            try {
              const Zx = sx(Ix, xx, []);
              if (!0 === Zx) px();
              else {
                if ("string" === typeof Zx) throw Zx.startsWith(Fx.b) && (dx = !0), new Error(Zx);
                gx(Zx, sx(fx.D, Zx, []))
              }
            } catch (zx) {
              Px(zx)
            }
          })), Ux("error", (() => {
            dx = !0, Px(new Error("The zstd decoder's worker did not run"))
          })), Ux("messageerror", (() => {
            Px(new Error(`${xx}'s decoder sent a piece that could not be read`))
          }))
        })), (0, fx._)(this.decoded), sx(wx, bx, [
          [xx, px]
        ])
      }
      push(xx) {
        sx(wx, this.worker, [xx, [sx(cx, xx, [])]])
      }
      end() {
        sx(wx, this.worker, [null])
      }
      markWorkerFailed() {
        dx = !0
      }
      fail(xx) {
        this.reject(xx), this.terminate()
      }
      terminate() {
        sx(Nx, this.worker, [])
      }
    }

    function nx() {
      if (globalThis.Worker !== ax) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(gx.p + gx.u(88), gx.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const ox = Reflect.apply,
      Lx = ArrayBuffer,
      Tx = "undefined" === typeof Response ? void 0 : Response,
      Cx = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Hx = function() {
        let xx;
        void 0 !== Cx && new Cx({
          __proto__: null,
          start(px) {
            const {
              enqueue: gx,
              close: Zx,
              error: Px
            } = Object.getPrototypeOf(px);
            xx = {
              enqueue: gx,
              close: Zx,
              error: Px
            }
          }
        }, {
          __proto__: null
        });
        return xx
      }(),
      Bx = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Hx && (0, bx.i)(Tx, "Response", !0) && (0, bx.i)(Cx, "ReadableStream", !0) && (0, bx.i)(Hx.enqueue, "enqueue") && (0, bx.i)(Hx.close, "close") && (0, bx.i)(Hx.error, "error") && (0, bx.i)(fx.fb, "body") && (0, bx.i)(fx.S, "getReader") && (0, bx.i)(fx.bb, "read")
        } catch {
          return !1
        }
      }();
    async function ex(xx, px, gx, Zx, Ux, bx, zx) {
      const kx = new Lx(px),
        {
          controller: sx,
          compiled: ax
        } = function(xx) {
          try {
            let xx;
            const px = new Cx({
                __proto__: null,
                start(px) {
                  xx = px
                }
              }, {
                __proto__: null
              }),
              gx = new Tx(px, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: xx,
              compiled: (0, fx._)((0, fx.H)((0, fx.mb)(gx)))
            }
          } catch (px) {
            throw new Error(`${xx} could not be streamed into a compile: ${(0,Fx.f)(px)}`)
          }
        }(xx),
        {
          enqueue: wx,
          close: Nx,
          error: lx
        } = Hx,
        Ix = xx => {
          try {
            ox(lx, sx, [xx])
          } catch {}
        };
      let cx = 0;
      const vx = (gx, Zx) => {
        if (cx + Zx > px) throw new Error(`${xx} decoded past its module's ${px} bytes`);
        ox(fx.gb, new fx.o(kx), [new fx.o(gx), cx]);
        try {
          ox(wx, sx, [new fx.o(kx, cx, Zx)])
        } catch {}
        cx += Zx
      };
      let dx, Yx;
      try {
        dx = new hx(xx, px, vx, Zx, zx)
      } catch (ex) {
        throw Ix(ex), ex
      }
      const qx = xx => {
        dx.fail(xx), void 0 !== Yx && Xx(Yx)
      };
      let nx = !1;
      gx.addEventListener("abort", (() => {
        nx && dx.markWorkerFailed(), qx(new Error(`${xx} stalled`))
      }), {
        once: !0
      }), (0, Px.t)(ax, (() => {}), qx);
      try {
        let bx;
        try {
          bx = await fetch(xx, {
            signal: gx
          })
        } catch (ex) {
          throw new Error(`Fetching ${xx} failed: ${(0,Fx.f)(ex)}`)
        }
        const {
          ok: zx,
          status: kx,
          body: sx
        } = function(xx, px) {
          try {
            const {
              ok: xx,
              status: gx
            } = px;
            return {
              ok: xx,
              status: gx,
              body: ox(fx.fb, px, [])
            }
          } catch {
            throw new Error(`${xx} came in a response a page script made`)
          }
        }(xx, bx);
        if (!zx) throw new Error(`Fetching ${xx} failed: HTTP ${kx}`);
        Zx();
        const ax = ox(fx.S, sx, []);
        Yx = ax;
        const wx = () => {
          Xx(ax)
        };
        for ((0, Px.t)(dx.decoded, wx, wx);;) {
          let px;
          try {
            px = await ox(fx.bb, ax, [])
          } catch (ex) {
            throw new Error(`Downloading ${xx} failed: ${(0,Fx.f)(ex)}`)
          }
          if (px.done) break;
          Zx(), dx.push(px.value)
        }
        if (nx = !0, dx.end(), await dx.decoded, Ux(), cx !== px) throw new Error(`${xx} ended before its module did`)
      } catch (ex) {
        throw Ix(ex), qx(ex), ex
      }
      dx.terminate();
      try {
        ox(Nx, sx, [])
      } catch {}
      const Bx = await ax;
      return void 0 !== bx && await (0, fx.F)(xx, new fx.o(kx), {
        sha256: bx.sha256,
        onMismatch: () => {}
      }), Bx
    }

    function Xx(xx) {
      try {
        (0, fx._)(xx.cancel())
      } catch {}
    }
    const yx = ".zst.bin",
      Dx = 1e3;
    let Jx = null;

    function Qx(xx) {
      return Jx ??= function() {
        const xx = new Map,
          px = "bloxd_wasm_webgpu:5768642,bloxd_wasm_webgl:6198190,bloxd_wasm_webgl1:5179240,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3841247";
        for (const gx of px?.split(",") ?? []) {
          const [px = "", Zx] = gx.split(":"), Px = Number(Zx);
          Number.isInteger(Px) && Px > 0 && xx.set(px, Px)
        }
        return xx
      }(), Jx.get(xx)
    }
    async function Kx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zx = Qx(xx.name);
      if (void 0 === Zx) return Wx(await tx(xx, px, gx), "cold-wasm");
      const Ux = Bx ? new qx : null;
      let bx;
      try {
        if ((0, kx.e)(xx.url()) && await async function(xx) {
            const px = new AbortController;
            let gx;
            const Zx = (0, Px.g)((xx => {
              gx = setTimeout((() => {
                px.abort(), xx(null)
              }), Dx)
            }));
            try {
              const gx = fetch(xx.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: px.signal
                }),
                Ux = await (0, Px.s)([gx, Zx]);
              return !!Ux?.ok && ((0, fx._)(Ux.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(gx)
            }
          }(xx.url())) return Ux?.stop(), await async function(xx, px, gx, Zx) {
          let Px = !1;
          const Ux = gx && {
            sha256: gx.sha256,
            onMismatch: () => {
              Px = !0
            }
          };
          try {
            return Wx(await tx(xx, Ux, {
              ...Zx,
              reloadOnMismatch: !1
            }), "warm")
          } catch (bx) {
            const Ux = await Ox(xx, px, gx, null);
            if (null === Ux) {
              if (!Px) throw bx;
              console.warn(`${(0,Fx.f)(bx)}: downloading it again past the HTTP cache`);
              const px = await tx(xx, gx, {
                ...Zx,
                reload: !0
              });
              return gx?.onReloaded?.(), Wx(px, "warm-reloaded")
            }
            return console.warn(`${xx.url().href} from the HTTP cache failed: ${(0,Fx.f)(bx)}: loaded its copy instead`), (0, zx.e)(xx), Wx(Ux, Px ? "warm-refused" : "warm-broken")
          }
        }(xx, Zx, px, gx);
        bx = await Ox(xx, Zx, px, Ux)
      } finally {
        Ux?.stop()
      }
      return null !== bx ? ((0, zx.h)(xx), Wx(bx, "cold-worker")) : Wx(await tx(xx, px, gx), "cold-wasm")
    }

    function Wx(xx, px) {
      return {
        __proto__: null,
        module: xx,
        path: px
      }
    }

    function tx(xx, px, gx) {
      return void 0 === Qx(xx.name) ? (0, fx.L)(xx.url(), px, gx) : (0, fx.L)(xx.url(), px, {
        ...gx,
        hideThen: !0,
        onDownloaded: () => {
          (0, kx.j)(xx.url()), gx.onDownloaded?.()
        }
      })
    }
    async function Ox(xx, px, gx, Zx) {
      if (!Bx || !Yx()) return null;
      const Px = xx.url(),
        Ux = `${Px.href}${yx}`;
      try {
        return await (0, fx.kb)(Ux, ((xx, Px, bx) => ex(Ux, px, xx, Px, bx, gx, Zx)))
      } catch (bx) {
        return console.warn(`${(0,Fx.f)(bx)}: loading ${Px.href} instead`), null
      }
    }
    let Vx = null,
      Mx = !1;
    const Gx = new Map,
      Sx = new Map;
    let ux = null;

    function ix(xx) {
      const px = px => xx.filter((xx => Gx.get(xx)?.state === px)).length,
        gx = px("compiled");
      return gx > 0 && gx === xx.length ? "compiled" : gx + px("compiling") > 0 ? "compiling" : "none"
    }

    function rx() {
      return ux ?? ix([...Gx.keys()])
    }

    function mx(xx, px, gx) {
      return null === Vx ? Vx = Rx(xx, px, gx?.memoryMaximumBytes) : xx !== Vx.build ? console.warn(`Bloxd wasm: ${xx.name} was asked for after ${Vx.build.name} started loading, which this thread keeps`) : px.name !== Vx.workers.name && console.warn(`Bloxd wasm: ${px.name} was asked for workers after ${Vx.workers.name}, which this thread keeps`), gx?.reloadFailedDownload && !Mx && (0, Zx.cb)() && (Mx = !0, Vx = Rx(Vx.build, Vx.workers, Vx.memoryMaximumBytes)), Vx.loaded
    }

    function Ex(xx) {
      return null === Vx ? (0, Px.g)((xx => {
        xx(!1)
      })) : ((0, Zx.$)() && (Vx = Rx(Vx.build, Vx.workers, xx ?? Vx.memoryMaximumBytes)), Vx.loaded)
    }

    function jx(xx, px) {
      if (null !== Vx) return (0, Px.d)([]);
      const gx = xx.filter((xx => !Gx.has(xx.name))).map((xx => {
        const gx = new AbortController,
          Zx = () => {
            bx.downloaded = !1, null !== Vx && gx.abort()
          },
          bx = {
            compiled: tx(xx, (0, Ux.b)(xx.name, "ahead"), {
              priority: px,
              Fx: gx.signal,
              onDownloaded: () => {
                bx.downloaded = !0
              },
              onRefetch: Zx,
              retries: {
                onRetry: Zx
              }
            }),
            cancel: gx,
            downloaded: !1,
            state: "compiling"
          };
        return Gx.set(xx.name, bx), (0, Px.g)((px => {
          (0, Px.t)(bx.compiled, (() => {
            bx.downloaded = !0, bx.state = "compiled", px()
          }), (Zx => {
            bx.state = "failed", gx.signal.aborted || console.warn(`Bloxd wasm: ${xx.name}'s compile ahead of the load failed: the load compiles it afresh`, Zx), px()
          }))
        }))
      }));
      return (0, Px.d)(gx)
    }

    function Rx(xx, px, gx) {
      ux ??= ix(px.name === xx.name ? [xx.name] : [xx.name, px.name]);
      const Ux = (0, Zx.G)((async () => {
        (0, bx.E)(), Sx.clear();
        const gx = xp(xx),
          Zx = px.name === xx.name ? gx : xp(px);
        for (const {
            cancel: xx
          }
          of Gx.values()) xx.abort();
        Gx.clear(), await (0, Px.d)([gx, Zx]);
        const Ux = await gx,
          Fx = await Zx;
        return (0, bx.E)(), {
          module: Ux,
          workerModule: Fx
        }
      }), xx, gx);
      return {
        build: xx,
        workers: px,
        memoryMaximumBytes: gx,
        loaded: Ux
      }
    }

    function Ax(xx) {
      return Sx.get(xx)
    }

    function xp(xx) {
      const px = performance.now(),
        gx = Gx.get(xx.name);
      Gx.delete(xx.name);
      const Zx = !0 === gx?.downloaded ? gx : void 0;
      return void 0 !== gx && void 0 === Zx && gx.cancel.abort(), (0, Px.g)(((gx, Ux) => {
        const bx = (Zx, Px) => {
            Sx.set(xx.name, {
              path: Px,
              ms: performance.now() - px
            }), gx(Zx)
          },
          Fx = () => {
            (0, Px.t)(gp(xx, "load"), (xx => {
              let {
                module: px,
                path: gx
              } = xx;
              bx(px, gx)
            }), Ux)
          };
        void 0 === Zx ? Fx() : (0, Px.t)(Zx.compiled, (xx => {
          bx(xx, "ahead")
        }), Fx)
      }))
    }
    async function pp(xx, px) {
      const {
        module: gx
      } = await gp(xx, "optional", {
        retries: px
      });
      return gx
    }
    async function gp(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      return await Kx(xx, (0, Ux.b)(xx.name, px), gx)
    }
  },
  8700: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(3032),
      Px = gx(6668),
      Ux = gx(6661);

    function bx(xx, px) {
      const gx = Object.prototype.hasOwnProperty.call(Px.d, xx) ? Px.d[xx]() : void 0;
      if (void 0 !== gx) return {
        sha256: gx,
        onMismatch: () => {
          (0, Ux.C)(xx, px)
        },
        onReloaded: () => {
          (0, Ux.C)(xx, "reload")
        }
      };
      throw new Zx.j(`${xx} has no release digest, so this build refuses it`)
    }
  },
  39228: (xx, px, gx) => {
    gx.d(px, {
      b: () => kx,
      d: () => sx,
      e: () => zx,
      h: () => fx
    });
    var Zx = gx(3034),
      Px = gx(3032),
      Ux = gx(39232);
    const bx = new Map;
    let Fx = null;

    function fx(xx) {
      const px = xx.url();
      bx.set(px.href, {
        url: px,
        replace: !0 === bx.get(px.href)?.replace
      })
    }

    function zx(xx) {
      const px = xx.url();
      (0, Ux.i)(px), bx.set(px.href, {
        url: px,
        replace: !0
      })
    }

    function kx() {
      let xx = 0;
      for (const {
          url: px,
          replace: gx
        }
        of bx.values())(0, Ux.h)(px, gx) && xx++;
      return {
        due: bx.size - xx,
        filledBefore: xx
      }
    }

    function sx() {
      return Fx ??= async function() {
        const xx = {
          downloaded: 0,
          failed: 0
        };
        for (const [gx, {
            url: Fx,
            replace: fx
          }] of [...bx])
          if ((0, Ux.h)(Fx, fx)) bx.delete(gx);
          else {
            try {
              await (0, Px.M)(Fx, {
                priority: "low",
                cache: fx ? "reload" : "default",
                keep: !1
              })
            } catch (px) {
              console.warn(`Bloxd wasm: ${gx} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Zx.f)(px)}`), xx.failed++;
              continue
            }
            bx.delete(gx), (0, Ux.l)(Fx, fx), xx.downloaded++
          } return xx
      }().finally((() => {
        Fx = null
      })), Fx
    }
  },
  39232: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx,
      h: () => lx,
      i: () => wx,
      j: () => ax,
      l: () => Ix
    });
    const Zx = "bloxd-wasmDownloaded",
      Px = "bloxd-wasmFilled",
      Ux = 12;

    function bx(xx) {
      return xx.pathname.slice(xx.pathname.lastIndexOf("/") + 1)
    }

    function Fx(xx) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const px = JSON.parse(localStorage.getItem(xx) ?? "[]");
        return Array.isArray(px) ? px.filter((xx => "string" === typeof xx)) : []
      } catch (px) {
        return console.warn(`Bloxd wasm: the record ${xx} could not be read: taking it as empty`, px), null
      }
    }

    function fx(xx, px, gx) {
      try {
        localStorage.setItem(xx, JSON.stringify(px.slice(-Ux)))
      } catch (Zx) {
        console.warn(`Bloxd wasm: ${gx}`, Zx)
      }
    }

    function zx(xx, px) {
      return xx.filter((xx => xx !== px))
    }

    function kx(xx, px, gx) {
      const Zx = Fx(xx);
      null !== Zx && fx(xx, [...zx(Zx, px), px], gx)
    }

    function sx(xx) {
      return function(xx, px) {
        return Fx(xx)?.includes(bx(px)) ?? !1
      }(Zx, xx)
    }

    function ax(xx) {
      kx(Zx, bx(xx), `${bx(xx)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function wx(xx) {
      const px = Fx(Zx),
        gx = bx(xx);
      !0 === px?.includes(gx) && fx(Zx, zx(px, gx), `${gx} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Nx(xx, px) {
      return px ? `${bx(xx)}#replace` : bx(xx)
    }

    function lx(xx, px) {
      return Fx(Px)?.includes(Nx(xx, px)) ?? !1
    }

    function Ix(xx, px) {
      kx(Px, Nx(xx, px), `${bx(xx)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), ax(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);