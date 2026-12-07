export const id = 2;
export const ids = [2];
export const modules = {
  39852: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      drawBlockIcon: () => dx,
      drawBlockIconUrl: () => Yx,
      getDrawnBlockIcon: () => vx,
      resetBlockIconDrawingForTests: () => lx
    });
    var Zx = gx(39857);
    const Px = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Ux = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      bx = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const Fx = 1e-6;

    function fx(xx, px, gx, Zx) {
      let {
        origin: Px,
        across: Ux,
        down: bx,
        texture: fx,
        rect: [zx, kx, sx, ax],
        shade: wx
      } = Zx;
      const Nx = Ux.x * bx.y - Ux.y * bx.x;
      if (Math.abs(Nx) < 1e-9) return;
      const lx = [Px.x, Px.x + Ux.x, Px.x + bx.x, Px.x + Ux.x + bx.x],
        Ix = [Px.y, Px.y + Ux.y, Px.y + bx.y, Px.y + Ux.y + bx.y],
        cx = Math.max(0, Math.floor(Math.min(...lx))),
        vx = Math.min(gx - 1, Math.ceil(Math.max(...lx))),
        dx = Math.max(0, Math.floor(Math.min(...Ix))),
        Yx = Math.min(gx - 1, Math.ceil(Math.max(...Ix)));
      for (let qx = dx; qx <= Yx; qx++)
        for (let Zx = cx; Zx <= vx; Zx++) {
          const lx = Zx + .5 - Px.x,
            Ix = qx + .5 - Px.y,
            cx = (lx * bx.y - Ix * bx.x) / Nx,
            vx = (Ux.x * Ix - Ux.y * lx) / Nx;
          if (cx < -Fx || cx > 1 + Fx || vx < -Fx || vx > 1 + Fx) continue;
          const dx = qx * gx + Zx;
          px[dx] = 1;
          const Yx = zx + Math.min(Math.max(cx, 0), 1) * (sx - zx),
            hx = kx + Math.min(Math.max(vx, 0), 1) * (ax - kx),
            nx = Math.min(fx.width - 1, Math.floor(Yx * fx.width)),
            ox = 4 * (Math.min(fx.height - 1, Math.floor(hx * fx.height)) * fx.width + nx),
            Lx = fx.pixels[ox + 3] / 255;
          if (0 === Lx) continue;
          const Tx = 4 * dx,
            Cx = xx[Tx + 3] / 255 * (1 - Lx),
            Hx = Lx + Cx;
          for (let px = 0; px < 3; px++) xx[Tx + px] = (fx.pixels[ox + px] * wx * Lx + xx[Tx + px] * Cx) / Hx;
          xx[Tx + 3] = 255 * Hx
        }
    }
    var zx = gx(39862),
      kx = gx(36768);
    const sx = new Map,
      ax = new Map,
      wx = new Map,
      Nx = new Map;

    function lx() {
      sx.clear(), ax.clear(), wx.clear(), Nx.clear()
    }

    function Ix(xx, px, gx) {
      return `${px}|${gx}|${xx}`
    }

    function cx(xx, px, gx) {
      let Zx = xx.get(px);
      return void 0 === Zx && (Zx = gx().catch((gx => {
        throw xx.delete(px), gx
      })), xx.set(px, Zx)), Zx
    }

    function vx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return ax.get(Ix(xx, px, gx))
    }

    function dx(xx, px, gx, Zx) {
      const Px = Ix(xx, px, gx);
      return cx(sx, Px, (async () => {
        const Ux = await qx(Zx(xx), px, gx);
        return ax.set(Px, Ux), Ux
      }))
    }

    function Yx(xx, px, gx, Zx) {
      return cx(wx, Ix(xx, px, gx), (async () => {
        const Px = Zx(xx),
          Ux = await (0, zx.b)(Px, px, gx);
        if (null !== Ux) return Ux;
        const bx = await qx(Px, px, gx);
        return (0, kx.w)("encodeMs", (() => bx.toDataURL()))
      }))
    }
    async function qx(xx, px, gx) {
      let {
        top: Fx,
        left: zx,
        right: sx,
        itemType: ax
      } = xx;
      const [wx, Nx, lx] = await Promise.all([hx(Fx), hx(zx), hx(sx)]);
      return (0, kx.p)(!1), (0, kx.w)("rasterMs", (() => {
        const xx = function(xx, px, gx, Px) {
            const Ux = (0, Zx.g)(gx, Px),
              bx = Ux * Zx.b.across,
              Fx = Ux * Zx.b.down,
              zx = Ux * Zx.b.up,
              kx = Math.max(...px.boxes.map((xx => xx[4]))),
              sx = gx / 2,
              ax = Fx + (gx - Fx - Fx - kx * zx) / 2,
              wx = (xx, px, gx) => ({
                x: sx + (xx - gx) * bx,
                y: ax - Fx + (xx + gx) * Fx + (kx - px) * zx
              }),
              Nx = (xx, gx, Zx, Px, Ux, bx) => ({
                origin: xx,
                across: {
                  x: gx.x - xx.x,
                  y: gx.y - xx.y
                },
                down: {
                  x: Zx.x - xx.x,
                  y: Zx.y - xx.y
                },
                texture: Px,
                rect: px.cropFaces ? Ux : [0, 0, 1, 1],
                shade: bx
              }),
              lx = new Uint8ClampedArray(gx * gx * 4),
              Ix = new Uint8Array(gx * gx),
              cx = Zx.f;
            for (const [Zx, vx, dx, Yx, qx, hx] of px.boxes) {
              const px = Nx(wx(Yx, qx, hx), wx(Yx, qx, dx), wx(Yx, vx, hx), xx.right, [1 - hx, 1 - qx, 1 - dx, 1 - vx], cx.right),
                Px = Nx(wx(Zx, qx, hx), wx(Yx, qx, hx), wx(Zx, vx, hx), xx.left, [Zx, 1 - qx, Yx, 1 - vx], cx.left),
                Ux = Nx(wx(Zx, qx, dx), wx(Yx, qx, dx), wx(Zx, qx, hx), xx.top, [Zx, dx, Yx, hx], cx.top);
              for (const xx of [px, Px, Ux]) fx(lx, Ix, gx, xx)
            }
            return (0, Zx.k)(lx, gx, Px, (xx => 1 === Ix[xx])), lx
          }({
            top: wx,
            left: Nx,
            right: lx
          }, function(xx) {
            return "SlabBlock" === xx ? Ux : "StairsBlock" === xx ? bx : Px
          }(ax), px, gx),
          Fx = document.createElement("canvas");
        Fx.width = px, Fx.height = px;
        const zx = Fx.getContext("2d", {
          willReadFrequently: !0
        });
        if (!zx) throw new Error("Failed to get 2D context");
        return zx.putImageData(new ImageData(xx, px, px), 0, 0), Fx
      }))
    }

    function hx(xx) {
      return cx(Nx, xx, (async () => {
        const px = await (0, zx.i)(xx);
        return (0, kx.w)("textureMs", (() => {
          const xx = document.createElement("canvas");
          xx.width = px.width, xx.height = px.height;
          const gx = xx.getContext("2d", {
            willReadFrequently: !0
          });
          if (!gx) throw new Error("Failed to get 2D context");
          return gx.drawImage(px, 0, 0), {
            width: px.width,
            height: px.height,
            pixels: gx.getImageData(0, 0, px.width, px.height).data
          }
        }))
      }))
    }
  },
  36768: (xx, px, gx) => {
    gx.d(px, {
      d: () => Nx,
      e: () => wx,
      i: () => kx,
      m: () => sx,
      p: () => fx,
      s: () => zx,
      w: () => Fx
    });
    var Zx = gx(4468),
      Px = gx(32);
    const Ux = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function bx() {
      return (0, Zx.k)("frame")
    }

    function Fx(xx, px) {
      if (!bx()) return px();
      const gx = performance.now();
      try {
        return px()
      } finally {
        const px = performance.now() - gx;
        Ux[xx] += px, Ux.maxMs = Math.max(Ux.maxMs, px)
      }
    }

    function fx(xx) {
      bx() && (xx ? Ux.modelPageDraws++ : Ux.pageDraws++)
    }

    function zx() {
      bx() && Ux.workerDraws++
    }

    function kx() {
      bx() && Ux.workerAskedMs < 0 && (Ux.workerAskedMs = performance.now())
    }

    function sx() {
      bx() && Ux.workerStartedMs < 0 && (Ux.workerStartedMs = performance.now())
    }
    let ax = null;

    function wx() {
      return ax
    }

    function Nx() {
      return {
        ...Ux
      }
    }
    Px.m.subscribe("gameJoined", (() => {
      bx() && (Ux.maxMs = 0, ax = {
        atJoin: Nx(),
        joinedMs: performance.now()
      })
    }))
  },
  39862: (xx, px, gx) => {
    gx.d(px, {
      b: () => Hx,
      e: () => Bx,
      f: () => hx,
      i: () => Yx,
      k: () => nx
    });
    var Zx = gx(967),
      Px = gx(110);
    const Ux = new(gx(39271).d)(new URL(gx.p + gx.u(3), gx.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var bx = gx(1233),
      Fx = gx(2740),
      fx = gx(36768);
    const zx = 1e4,
      kx = 3e4;
    let sx = null,
      ax = null,
      wx = null,
      Nx = !1,
      lx = 0;
    const Ix = new Map;
    let cx = null;
    const vx = new Map,
      dx = new Map;

    function Yx(xx) {
      const px = new Promise(((px, gx) => {
        const Zx = new Image;
        Zx.crossOrigin = "anonymous", Zx.fetchPriority = "high", Zx.onload = () => {
          px(Zx)
        }, Zx.onerror = () => {
          gx(new Error(`A block icon's texture did not load: ${xx.slice(0,100)}`))
        }, Zx.src = xx
      }));
      return (0, Fx.e)(px)
    }

    function qx(xx) {
      var px, gx;
      Nx || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${xx}`), Nx = !0, null === (px = sx) || void 0 === px || px.terminate(), sx = null, ax = null, vx.clear(), dx.clear();
      for (const Zx of Ix.values()) Zx(null);
      Ix.clear(), null === (gx = cx) || void 0 === gx || gx()
    }

    function hx() {
      return null !== ax
    }

    function nx() {
      return (0, fx.i)(), wx ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Zx.e.ios_icon_worker_v1 && (0, Px.isWebKit)()) return;
        try {
          sx = await async function() {
            return await Ux.ready(), Ux.start()
          }()
        } catch (Fx) {
          return void qx(`did not start (${String(Fx)})`)
        }
        let xx = () => {};
        const px = new Promise((px => {
          xx = px
        }));
        sx.onmessage = px => {
          let {
            data: gx
          } = px;
          if ("started" === gx.type) ax = sx, (0, fx.m)(), xx();
          else if ("failed" === gx.type) qx(`failed a draw (${gx.message})`);
          else {
            var Zx;
            const xx = Ix.get(gx.id);
            xx && ((0, fx.s)(), xx(gx.url), Ix.delete(gx.id)), null === (Zx = cx) || void 0 === Zx || Zx()
          }
        }, sx.onerror = px => {
          px.preventDefault(), qx(`stopped (${px.message||"its script did not load or run"})`), xx()
        };
        const gx = `did not start in ${kx/1e3} s`;
        await (0, bx.k)(px, kx, gx).catch((() => {
          qx(gx)
        }))
      }(), wx
    }

    function ox() {
      if (null !== cx || 0 === Ix.size) return;
      const xx = new Promise((xx => {
          cx = xx
        })),
        px = `did not answer in ${zx/1e3} s`;
      (0, bx.k)(xx, zx, px).then((() => {
        cx = null, ox()
      }), (() => {
        cx = null, qx(px)
      }))
    }

    function Lx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      xx.postMessage(px, gx)
    }

    function Tx(xx, px, gx, Zx) {
      let Px = px.get(gx);
      return void 0 === Px && (Px = Zx().then((async px => {
        let {
          image: gx,
          request: Zx
        } = px;
        try {
          const px = await createImageBitmap(gx);
          Lx(xx, Zx(px), [px])
        } catch (Px) {
          qx(`could not take an image (${String(Px)})`)
        }
      })), Px.catch((() => {
        px.get(gx) === Px && px.delete(gx)
      })), px.set(gx, Px)), Px
    }
    async function Cx(xx, px) {
      nx();
      const gx = ax;
      if (null === gx) return null;
      if (await xx(gx), ax !== gx) return null;
      const Zx = ++lx;
      return new Promise((xx => {
        Ix.set(Zx, xx), Lx(gx, px(Zx)), ox()
      }))
    }

    function Hx(xx, px, gx) {
      return Cx((px => Promise.all([xx.top, xx.left, xx.right].map((xx => function(xx, px) {
        return Tx(xx, vx, px, (async () => ({
          image: await Yx(px),
          request: xx => ({
            type: "texture",
            url: px,
            bitmap: xx
          })
        })))
      }(px, xx))))), (Zx => ({
        type: "draw",
        id: Zx,
        ...xx,
        size: px,
        outlineWidth: gx
      })))
    }

    function Bx(xx, px, gx, Zx) {
      return Cx((gx => function(xx, px, gx) {
        return Tx(xx, dx, px, (async () => {
          const {
            texture: xx,
            ...Zx
          } = await gx();
          return {
            image: await Yx(xx),
            request: xx => ({
              type: "model",
              name: px,
              bitmap: xx,
              geometry: Zx
            })
          }
        }))
      }(gx, xx, px)), (px => ({
        type: "drawModel",
        id: px,
        name: xx,
        size: gx,
        outlineWidth: Zx
      })))
    }
  },
  39857: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      f: () => fx,
      g: () => bx,
      k: () => ax,
      l: () => zx
    });
    const Zx = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Px = .6,
      Ux = {
        width: 2 * Zx.across,
        height: 2 * Zx.down + Zx.up
      };

    function bx(xx, px) {
      const gx = px > 0 ? px + 1 : 0,
        bx = xx * Px - px / Zx.across;
      return Math.max(0, Math.min(bx, (xx - 2 * gx) / Ux.height))
    }
    const Fx = [15, 15, 15],
      fx = {
        top: 1,
        left: .85,
        right: .7
      };

    function zx(xx, px, gx, Zx) {
      const {
        vertices: Px,
        uvs: Fx,
        indices: fx,
        shades: zx
      } = xx, kx = function(xx, px) {
        const gx = bx(xx, px),
          Zx = Ux.width * gx,
          Px = Ux.height * gx;
        return {
          left: (xx - Zx) / 2,
          top: (xx - Px) / 2,
          width: Zx,
          height: Px
        }
      }(gx, Zx), sx = new Float32Array(Px.length);
      for (let Ux = 0; Ux < Px.length; Ux += 3) sx[Ux] = kx.left + Px[Ux] * kx.width, sx[Ux + 1] = kx.top + Px[Ux + 1] * kx.height, sx[Ux + 2] = Px[Ux + 2];
      const wx = new Float32Array(gx * gx).fill(-1 / 0),
        Nx = new Uint8ClampedArray(gx * gx * 4),
        lx = 255 * xx.alphaCutoff;
      for (let Ux = 0; Ux < fx.length; Ux += 3) {
        const [xx, Zx, Px] = [fx[Ux], fx[Ux + 1], fx[Ux + 2]], [bx, kx, ax] = [3 * xx, 3 * Zx, 3 * Px], [Ix, cx, vx, dx, Yx, qx] = [sx[bx], sx[bx + 1], sx[kx], sx[kx + 1], sx[ax], sx[ax + 1]], hx = (vx - Ix) * (qx - cx) - (Yx - Ix) * (dx - cx);
        if (Math.abs(hx) < 1e-9) continue;
        const nx = zx[Ux / 3],
          [ox, Lx, Tx, Cx, Hx, Bx] = [Fx[2 * xx], Fx[2 * xx + 1], Fx[2 * Zx], Fx[2 * Zx + 1], Fx[2 * Px], Fx[2 * Px + 1]],
          ex = Math.max(0, Math.floor(Math.min(Ix, vx, Yx))),
          Xx = Math.min(gx - 1, Math.ceil(Math.max(Ix, vx, Yx))),
          yx = Math.max(0, Math.floor(Math.min(cx, dx, qx))),
          Dx = Math.min(gx - 1, Math.ceil(Math.max(cx, dx, qx)));
        for (let Ux = yx; Ux <= Dx; Ux++)
          for (let xx = ex; xx <= Xx; xx++) {
            const [Zx, Px] = [xx + .5, Ux + .5], Fx = ((Zx - Ix) * (qx - cx) - (Yx - Ix) * (Px - cx)) / hx, fx = ((vx - Ix) * (Px - cx) - (Zx - Ix) * (dx - cx)) / hx, zx = 1 - Fx - fx;
            if (zx < 0 || Fx < 0 || fx < 0) continue;
            const ex = zx * sx[bx + 2] + Fx * sx[kx + 2] + fx * sx[ax + 2],
              Xx = Ux * gx + xx;
            if (ex <= wx[Xx]) continue;
            const yx = Math.max(0, Math.min(px.width - 1, Math.floor((zx * ox + Fx * Tx + fx * Hx) * px.width))),
              Dx = 4 * (Math.max(0, Math.min(px.height - 1, Math.floor((zx * Lx + Fx * Cx + fx * Bx) * px.height))) * px.width + yx);
            px.pixels[Dx + 3] < lx || (wx[Xx] = ex, Nx[4 * Xx] = px.pixels[Dx] * nx, Nx[4 * Xx + 1] = px.pixels[Dx + 1] * nx, Nx[4 * Xx + 2] = px.pixels[Dx + 2] * nx, Nx[4 * Xx + 3] = 255)
          }
      }
      return ax(Nx, gx, Zx), Nx
    }
    let kx = NaN,
      sx = new Int32Array(0);

    function ax(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : px => 0 !== xx[4 * px + 3];
      const Px = new Uint8Array(px * px);
      for (let Fx = 0; Fx < px * px; Fx++) Px[Fx] = Zx(Fx) ? 1 : 0;
      const Ux = (xx, gx) => xx >= 0 && gx >= 0 && xx < px && gx < px && 0 === Px[gx * px + xx],
        bx = new Float32Array(px * px).fill(1 / 0),
        fx = function(xx) {
          if (xx !== kx) {
            const px = Math.ceil(xx + 1),
              gx = [];
            for (let Zx = -px; Zx <= px; Zx++)
              for (let Px = -px; Px <= px; Px++) {
                const px = Px * Px + Zx * Zx;
                px > 0 && px < (xx + 1) ** 2 && gx.push(Px, Zx, px)
              }
            kx = xx, sx = Int32Array.from(gx)
          }
          return sx
        }(gx);
      for (let Fx = 0; Fx < px; Fx++)
        for (let xx = 0; xx < px; xx++) {
          if (1 === Px[Fx * px + xx] && (Ux(xx - 1, Fx) || Ux(xx + 1, Fx) || Ux(xx, Fx - 1) || Ux(xx, Fx + 1)))
            for (let gx = 0; gx < fx.length; gx += 3) {
              const Zx = xx + fx[gx],
                Px = Fx + fx[gx + 1];
              if (Zx >= 0 && Px >= 0 && Zx < px && Px < px) {
                const xx = Px * px + Zx;
                bx[xx] = Math.min(bx[xx], fx[gx + 2])
              }
            }
        }
      for (let zx = 0; zx < px * px; zx++) 1 !== Px[zx] && bx[zx] !== 1 / 0 && (xx.set(Fx, 4 * zx), xx[4 * zx + 3] = Math.round(255 * Math.min(1, gx + 1 - Math.sqrt(bx[zx]))))
    }
  },
  39271: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    const Zx = {
      wait: function(xx) {
        return new Promise((px => {
          setTimeout(px, xx)
        }))
      },
      stallMs: 2e4
    };
    class Px {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zx;
        this.url = xx, this.options = px, this.timing = gx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((px => (this.fetchAbort === xx && (this.fetchAbort = null), px)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(xx) {
        for (let px = 0;; px++) {
          const gx = new URL(this.url);
          if (px > 0 && gx.searchParams.set("cache-bust", `${Date.now()}-${px}`), await this.fetchWhole(gx, xx)) return this.scriptUrl = gx, !0;
          if (px >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** px), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, px) {
        const gx = new AbortController;
        let Zx;
        const Px = () => {
            clearTimeout(Zx), Zx = setTimeout((() => {
              gx.abort()
            }), this.timing.stallMs)
          },
          Ux = () => {
            gx.abort()
          };
        px.addEventListener("abort", Ux, {
          once: !0
        }), Px();
        try {
          var bx;
          const px = await fetch(xx, {
            signal: gx.signal
          });
          if (!px.ok) return !1;
          const Zx = null === (bx = px.body) || void 0 === bx ? void 0 : bx.getReader();
          if (!Zx) return !1;
          for (;;) {
            const {
              done: xx
            } = await Zx.read();
            if (xx) return !0;
            Px()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Zx), px.removeEventListener("abort", Ux)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);