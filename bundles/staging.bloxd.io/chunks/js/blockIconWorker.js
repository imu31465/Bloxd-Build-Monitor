(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var xx = __webpack_require__.u,
        px = __webpack_require__.e,
        gx = {},
        Zx = {};
      __webpack_require__.u = function(px) {
        return xx(px) + (gx.hasOwnProperty(px) ? "?" + gx[px] : "")
      }, __webpack_require__.e = function(Px) {
        return px(Px).catch((function(px) {
          var Ux = Zx.hasOwnProperty(Px) ? Zx[Px] : 4;
          if (Ux < 1) {
            var bx = xx(Px);
            if (px.message = "Loading chunk " + Px + " failed after 4 retries.\n(" + bx + ")", px.request = bx, gx[Px] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Zx[Px]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === px.code) {
              var Fx = __webpack_require__.miniCssF(Px);
              px.message = px.message.replace("Loading chunk", "Loading CSS chunk").replace(bx, Fx), px.request = Fx, "function" === typeof reportError ? reportError(px) : console.error(px);
              var fx = [];
              return __webpack_require__.f.j(Px, fx), Promise.all(fx)
            }
            throw px
          }
          return new Promise((function(xx) {
            var px = 4 - Ux + 1;
            setTimeout((function() {
              var px = "cache-bust=" + Date.now();
              gx[Px] = px, Zx[Px] = Ux - 1, xx(__webpack_require__.e(Px))
            }), function(xx) {
              return 500 * Math.pow(2, xx)
            }(px))
          }))
        }))
      }
    }
  })();
  const xx = Math.SQRT1_2,
    px = Math.SQRT1_2 / 2,
    gx = Math.sqrt(3) / 2,
    Zx = 2 * xx,
    Px = 2 * px + gx;

  function Ux(px, gx) {
    const Zx = gx > 0 ? gx + 1 : 0,
      Ux = .6 * px - gx / xx;
    return Math.max(0, Math.min(Ux, (px - 2 * Zx) / Px))
  }
  const bx = [15, 15, 15],
    Fx = {
      top: 1,
      left: .85,
      right: .7
    };

  function fx(xx, px, gx, bx) {
    const {
      vertices: Fx,
      uvs: fx,
      indices: zx,
      shades: kx
    } = xx, ax = function(xx, px) {
      const gx = Ux(xx, px),
        bx = Zx * gx,
        Fx = Px * gx;
      return {
        left: (xx - bx) / 2,
        top: (xx - Fx) / 2,
        width: bx,
        height: Fx
      }
    }(gx, bx), wx = new Float32Array(Fx.length);
    for (let Zx = 0; Zx < Fx.length; Zx += 3) wx[Zx] = ax.left + Fx[Zx] * ax.width, wx[Zx + 1] = ax.top + Fx[Zx + 1] * ax.height, wx[Zx + 2] = Fx[Zx + 2];
    const Nx = new Float32Array(gx * gx).fill(-1 / 0),
      lx = new Uint8ClampedArray(gx * gx * 4),
      Ix = 255 * xx.alphaCutoff;
    for (let Zx = 0; Zx < zx.length; Zx += 3) {
      const [xx, Px, Ux] = [zx[Zx], zx[Zx + 1], zx[Zx + 2]], [bx, Fx, sx] = [3 * xx, 3 * Px, 3 * Ux], [ax, cx, vx, dx, Yx, qx] = [wx[bx], wx[bx + 1], wx[Fx], wx[Fx + 1], wx[sx], wx[sx + 1]], hx = (vx - ax) * (qx - cx) - (Yx - ax) * (dx - cx);
      if (Math.abs(hx) < 1e-9) continue;
      const nx = kx[Zx / 3],
        [ox, Lx, Tx, Cx, Hx, Bx] = [fx[2 * xx], fx[2 * xx + 1], fx[2 * Px], fx[2 * Px + 1], fx[2 * Ux], fx[2 * Ux + 1]],
        ex = Math.max(0, Math.floor(Math.min(ax, vx, Yx))),
        Xx = Math.min(gx - 1, Math.ceil(Math.max(ax, vx, Yx))),
        yx = Math.max(0, Math.floor(Math.min(cx, dx, qx))),
        Dx = Math.min(gx - 1, Math.ceil(Math.max(cx, dx, qx)));
      for (let Zx = yx; Zx <= Dx; Zx++)
        for (let xx = ex; xx <= Xx; xx++) {
          const [Px, Ux] = [xx + .5, Zx + .5], fx = ((Px - ax) * (qx - cx) - (Yx - ax) * (Ux - cx)) / hx, zx = ((vx - ax) * (Ux - cx) - (Px - ax) * (dx - cx)) / hx, kx = 1 - fx - zx;
          if (kx < 0 || fx < 0 || zx < 0) continue;
          const ex = kx * wx[bx + 2] + fx * wx[Fx + 2] + zx * wx[sx + 2],
            Xx = Zx * gx + xx;
          if (ex <= Nx[Xx]) continue;
          const yx = Math.max(0, Math.min(px.width - 1, Math.floor((kx * ox + fx * Tx + zx * Hx) * px.width))),
            Dx = 4 * (Math.max(0, Math.min(px.height - 1, Math.floor((kx * Lx + fx * Cx + zx * Bx) * px.height))) * px.width + yx);
          px.pixels[Dx + 3] < Ix || (Nx[Xx] = ex, lx[4 * Xx] = px.pixels[Dx] * nx, lx[4 * Xx + 1] = px.pixels[Dx + 1] * nx, lx[4 * Xx + 2] = px.pixels[Dx + 2] * nx, lx[4 * Xx + 3] = 255)
        }
    }
    return sx(lx, gx, bx), lx
  }
  let zx = NaN,
    kx = new Int32Array(0);

  function sx(xx, px, gx) {
    let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : px => 0 !== xx[4 * px + 3];
    const Px = new Uint8Array(px * px);
    for (let bx = 0; bx < px * px; bx++) Px[bx] = Zx(bx) ? 1 : 0;
    const Ux = (xx, gx) => xx >= 0 && gx >= 0 && xx < px && gx < px && 0 === Px[gx * px + xx],
      Fx = new Float32Array(px * px).fill(1 / 0),
      fx = function(xx) {
        if (xx !== zx) {
          const px = Math.ceil(xx + 1),
            gx = [];
          for (let Zx = -px; Zx <= px; Zx++)
            for (let Px = -px; Px <= px; Px++) {
              const px = Px * Px + Zx * Zx;
              px > 0 && px < (xx + 1) ** 2 && gx.push(Px, Zx, px)
            }
          zx = xx, kx = Int32Array.from(gx)
        }
        return kx
      }(gx);
    for (let bx = 0; bx < px; bx++)
      for (let xx = 0; xx < px; xx++) {
        if (1 === Px[bx * px + xx] && (Ux(xx - 1, bx) || Ux(xx + 1, bx) || Ux(xx, bx - 1) || Ux(xx, bx + 1)))
          for (let gx = 0; gx < fx.length; gx += 3) {
            const Zx = xx + fx[gx],
              Px = bx + fx[gx + 1];
            if (Zx >= 0 && Px >= 0 && Zx < px && Px < px) {
              const xx = Px * px + Zx;
              Fx[xx] = Math.min(Fx[xx], fx[gx + 2])
            }
          }
      }
    for (let zx = 0; zx < px * px; zx++) 1 !== Px[zx] && Fx[zx] !== 1 / 0 && (xx.set(bx, 4 * zx), xx[4 * zx + 3] = Math.round(255 * Math.min(1, gx + 1 - Math.sqrt(Fx[zx]))))
  }
  const ax = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    wx = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Nx = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const lx = 1e-6;

  function Ix(xx, px, gx, Zx) {
    let {
      origin: Px,
      across: Ux,
      down: bx,
      texture: Fx,
      rect: [fx, zx, kx, sx],
      shade: ax
    } = Zx;
    const wx = Ux.x * bx.y - Ux.y * bx.x;
    if (Math.abs(wx) < 1e-9) return;
    const Nx = [Px.x, Px.x + Ux.x, Px.x + bx.x, Px.x + Ux.x + bx.x],
      Ix = [Px.y, Px.y + Ux.y, Px.y + bx.y, Px.y + Ux.y + bx.y],
      cx = Math.max(0, Math.floor(Math.min(...Nx))),
      vx = Math.min(gx - 1, Math.ceil(Math.max(...Nx))),
      dx = Math.max(0, Math.floor(Math.min(...Ix))),
      Yx = Math.min(gx - 1, Math.ceil(Math.max(...Ix)));
    for (let qx = dx; qx <= Yx; qx++)
      for (let Zx = cx; Zx <= vx; Zx++) {
        const Nx = Zx + .5 - Px.x,
          Ix = qx + .5 - Px.y,
          cx = (Nx * bx.y - Ix * bx.x) / wx,
          vx = (Ux.x * Ix - Ux.y * Nx) / wx;
        if (cx < -lx || cx > 1 + lx || vx < -lx || vx > 1 + lx) continue;
        const dx = qx * gx + Zx;
        px[dx] = 1;
        const Yx = fx + Math.min(Math.max(cx, 0), 1) * (kx - fx),
          hx = zx + Math.min(Math.max(vx, 0), 1) * (sx - zx),
          nx = Math.min(Fx.width - 1, Math.floor(Yx * Fx.width)),
          ox = 4 * (Math.min(Fx.height - 1, Math.floor(hx * Fx.height)) * Fx.width + nx),
          Lx = Fx.pixels[ox + 3] / 255;
        if (0 === Lx) continue;
        const Tx = 4 * dx,
          Cx = xx[Tx + 3] / 255 * (1 - Lx),
          Hx = Lx + Cx;
        for (let px = 0; px < 3; px++) xx[Tx + px] = (Fx.pixels[ox + px] * ax * Lx + xx[Tx + px] * Cx) / Hx;
        xx[Tx + 3] = 255 * Hx
      }
  }

  function cx(xx, px, gx) {
    const Zx = xx.get(px);
    if (void 0 === Zx) throw new Error(`no ${gx} was sent for ${px.slice(0,100)}`);
    return Zx
  }
  const vx = {
      pixelsOf(xx) {
        const px = new OffscreenCanvas(xx.width, xx.height),
          gx = px.getContext("2d");
        if (!gx) throw new Error("no 2D context");
        return gx.drawImage(xx, 0, 0), xx.close(), {
          width: px.width,
          height: px.height,
          pixels: gx.getImageData(0, 0, px.width, px.height).data
        }
      },
      async encode(xx, px) {
        const gx = new OffscreenCanvas(px, px),
          Zx = gx.getContext("2d");
        if (!Zx) throw new Error("no 2D context");
        Zx.putImageData(new ImageData(xx, px, px), 0, 0);
        const Px = await gx.convertToBlob();
        return new Promise(((xx, px) => {
          const gx = new FileReader;
          gx.onload = () => {
            xx(gx.result)
          }, gx.onerror = () => {
            var xx;
            px(null !== (xx = gx.error) && void 0 !== xx ? xx : new Error("the icon did not encode"))
          }, gx.readAsDataURL(Px)
        }))
      }
    },
    dx = globalThis.WorkerGlobalScope;
  void 0 !== dx && globalThis instanceof dx && function(Zx, Px) {
    const bx = new Map,
      zx = new Map,
      kx = (xx, px, gx) => {
        (async () => {
          try {
            Zx.postMessage({
              type: "drawn",
              id: xx,
              url: await Px.encode(gx(), px)
            })
          } catch (Ux) {
            Zx.postMessage({
              type: "failed",
              message: String(Ux)
            })
          }
        })()
      };
    Zx.onmessage = Zx => {
      let {
        data: lx
      } = Zx;
      if ("texture" === lx.type) bx.set(lx.url, Px.pixelsOf(lx.bitmap));
      else if ("model" === lx.type) zx.set(lx.name, {
        geometry: lx.geometry,
        texture: Px.pixelsOf(lx.bitmap)
      });
      else if ("draw" === lx.type) {
        const {
          id: Zx,
          top: Px,
          left: fx,
          right: zx,
          itemType: vx,
          size: dx,
          outlineWidth: Yx
        } = lx;
        kx(Zx, dx, (() => function(Zx, Px, bx, fx) {
          const zx = Ux(bx, fx),
            kx = zx * xx,
            ax = zx * px,
            wx = zx * gx,
            Nx = Math.max(...Px.boxes.map((xx => xx[4]))),
            lx = bx / 2,
            cx = ax + (bx - ax - ax - Nx * wx) / 2,
            vx = (xx, px, gx) => ({
              x: lx + (xx - gx) * kx,
              y: cx - ax + (xx + gx) * ax + (Nx - px) * wx
            }),
            dx = (xx, px, gx, Zx, Ux, bx) => ({
              origin: xx,
              across: {
                x: px.x - xx.x,
                y: px.y - xx.y
              },
              down: {
                x: gx.x - xx.x,
                y: gx.y - xx.y
              },
              texture: Zx,
              rect: Px.cropFaces ? Ux : [0, 0, 1, 1],
              shade: bx
            }),
            Yx = new Uint8ClampedArray(bx * bx * 4),
            qx = new Uint8Array(bx * bx),
            hx = Fx;
          for (const [xx, px, gx, Ux, Fx, sx] of Px.boxes) {
            const Px = dx(vx(Ux, Fx, sx), vx(Ux, Fx, gx), vx(Ux, px, sx), Zx.right, [1 - sx, 1 - Fx, 1 - gx, 1 - px], hx.right),
              fx = dx(vx(xx, Fx, sx), vx(Ux, Fx, sx), vx(xx, px, sx), Zx.left, [xx, 1 - Fx, Ux, 1 - px], hx.left),
              zx = dx(vx(xx, Fx, gx), vx(Ux, Fx, gx), vx(xx, Fx, sx), Zx.top, [xx, gx, Ux, sx], hx.top);
            for (const xx of [Px, fx, zx]) Ix(Yx, qx, bx, xx)
          }
          return sx(Yx, bx, fx, (xx => 1 === qx[xx])), Yx
        }({
          top: cx(bx, Px, "texture"),
          left: cx(bx, fx, "texture"),
          right: cx(bx, zx, "texture")
        }, function(xx) {
          return "SlabBlock" === xx ? wx : "StairsBlock" === xx ? Nx : ax
        }(vx), dx, Yx)))
      } else {
        const {
          id: xx,
          name: px,
          size: gx,
          outlineWidth: Zx
        } = lx;
        kx(xx, gx, (() => {
          const {
            geometry: xx,
            texture: Px
          } = cx(zx, px, "model");
          return fx(xx, Px, gx, Zx)
        }))
      }
    }, Zx.postMessage({
      type: "started"
    })
  }(globalThis, vx)
})();