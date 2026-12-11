(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var xx = __webpack_require__.u,
        Ex = __webpack_require__.e,
        Hx = {},
        Kx = {};
      __webpack_require__.u = function(Ex) {
        return xx(Ex) + (Hx.hasOwnProperty(Ex) ? "?" + Hx[Ex] : "")
      }, __webpack_require__.e = function(rx) {
        return Ex(rx).catch((function(Ex) {
          var vx = Kx.hasOwnProperty(rx) ? Kx[rx] : 4;
          if (vx < 1) {
            var Bx = xx(rx);
            if (Ex.message = "Loading chunk " + rx + " failed after 4 retries.\n(" + Bx + ")", Ex.request = Bx, Hx[rx] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Kx[rx]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Ex.code) {
              var ox = __webpack_require__.miniCssF(rx);
              Ex.message = Ex.message.replace("Loading chunk", "Loading CSS chunk").replace(Bx, ox), Ex.request = ox, "function" === typeof reportError ? reportError(Ex) : console.error(Ex);
              var fx = [];
              return __webpack_require__.f.j(rx, fx), Promise.all(fx)
            }
            throw Ex
          }
          return new Promise((function(xx) {
            var Ex = 4 - vx + 1;
            setTimeout((function() {
              var Ex = "cache-bust=" + Date.now();
              Hx[rx] = Ex, Kx[rx] = vx - 1, xx(__webpack_require__.e(rx))
            }), function(xx) {
              return 500 * Math.pow(2, xx)
            }(Ex))
          }))
        }))
      }
    }
  })();
  const xx = Math.SQRT1_2,
    Ex = Math.SQRT1_2 / 2,
    Hx = Math.sqrt(3) / 2,
    Kx = 2 * xx,
    rx = 2 * Ex + Hx;

  function vx(Ex, Hx) {
    const Kx = Hx > 0 ? Hx + 1 : 0,
      vx = .6 * Ex - Hx / xx;
    return Math.max(0, Math.min(vx, (Ex - 2 * Kx) / rx))
  }
  const Bx = [15, 15, 15],
    ox = {
      top: 1,
      left: .85,
      right: .7
    };

  function fx(xx, Ex, Hx, Bx) {
    const {
      vertices: ox,
      uvs: fx,
      indices: cx,
      shades: Tx
    } = xx, hx = function(xx, Ex) {
      const Hx = vx(xx, Ex),
        Bx = Kx * Hx,
        ox = rx * Hx;
      return {
        left: (xx - Bx) / 2,
        top: (xx - ox) / 2,
        width: Bx,
        height: ox
      }
    }(Hx, Bx), Px = new Float32Array(ox.length);
    for (let Kx = 0; Kx < ox.length; Kx += 3) Px[Kx] = hx.left + ox[Kx] * hx.width, Px[Kx + 1] = hx.top + ox[Kx + 1] * hx.height, Px[Kx + 2] = ox[Kx + 2];
    const Zx = new Float32Array(Hx * Hx).fill(-1 / 0),
      jx = new Uint8ClampedArray(Hx * Hx * 4),
      Yx = 255 * xx.alphaCutoff;
    for (let Kx = 0; Kx < cx.length; Kx += 3) {
      const [xx, rx, vx] = [cx[Kx], cx[Kx + 1], cx[Kx + 2]], [Bx, ox, px] = [3 * xx, 3 * rx, 3 * vx], [hx, Sx, dx, Gx, ux, ax] = [Px[Bx], Px[Bx + 1], Px[ox], Px[ox + 1], Px[px], Px[px + 1]], Rx = (dx - hx) * (ax - Sx) - (ux - hx) * (Gx - Sx);
      if (Math.abs(Rx) < 1e-9) continue;
      const tx = Tx[Kx / 3],
        [Ax, bx, Qx, nx, wx, Dx] = [fx[2 * xx], fx[2 * xx + 1], fx[2 * rx], fx[2 * rx + 1], fx[2 * vx], fx[2 * vx + 1]],
        Fx = Math.max(0, Math.floor(Math.min(hx, dx, ux))),
        Xx = Math.min(Hx - 1, Math.ceil(Math.max(hx, dx, ux))),
        qx = Math.max(0, Math.floor(Math.min(Sx, Gx, ax))),
        gx = Math.min(Hx - 1, Math.ceil(Math.max(Sx, Gx, ax)));
      for (let Kx = qx; Kx <= gx; Kx++)
        for (let xx = Fx; xx <= Xx; xx++) {
          const [rx, vx] = [xx + .5, Kx + .5], fx = ((rx - hx) * (ax - Sx) - (ux - hx) * (vx - Sx)) / Rx, cx = ((dx - hx) * (vx - Sx) - (rx - hx) * (Gx - Sx)) / Rx, Tx = 1 - fx - cx;
          if (Tx < 0 || fx < 0 || cx < 0) continue;
          const Fx = Tx * Px[Bx + 2] + fx * Px[ox + 2] + cx * Px[px + 2],
            Xx = Kx * Hx + xx;
          if (Fx <= Zx[Xx]) continue;
          const qx = Math.max(0, Math.min(Ex.width - 1, Math.floor((Tx * Ax + fx * Qx + cx * wx) * Ex.width))),
            gx = 4 * (Math.max(0, Math.min(Ex.height - 1, Math.floor((Tx * bx + fx * nx + cx * Dx) * Ex.height))) * Ex.width + qx);
          Ex.pixels[gx + 3] < Yx || (Zx[Xx] = Fx, jx[4 * Xx] = Ex.pixels[gx] * tx, jx[4 * Xx + 1] = Ex.pixels[gx + 1] * tx, jx[4 * Xx + 2] = Ex.pixels[gx + 2] * tx, jx[4 * Xx + 3] = 255)
        }
    }
    return px(jx, Hx, Bx), jx
  }
  let cx = NaN,
    Tx = new Int32Array(0);

  function px(xx, Ex, Hx) {
    let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ex => 0 !== xx[4 * Ex + 3];
    const rx = new Uint8Array(Ex * Ex);
    for (let Bx = 0; Bx < Ex * Ex; Bx++) rx[Bx] = Kx(Bx) ? 1 : 0;
    const vx = (xx, Hx) => xx >= 0 && Hx >= 0 && xx < Ex && Hx < Ex && 0 === rx[Hx * Ex + xx],
      ox = new Float32Array(Ex * Ex).fill(1 / 0),
      fx = function(xx) {
        if (xx !== cx) {
          const Ex = Math.ceil(xx + 1),
            Hx = [];
          for (let Kx = -Ex; Kx <= Ex; Kx++)
            for (let rx = -Ex; rx <= Ex; rx++) {
              const Ex = rx * rx + Kx * Kx;
              Ex > 0 && Ex < (xx + 1) ** 2 && Hx.push(rx, Kx, Ex)
            }
          cx = xx, Tx = Int32Array.from(Hx)
        }
        return Tx
      }(Hx);
    for (let Bx = 0; Bx < Ex; Bx++)
      for (let xx = 0; xx < Ex; xx++) {
        if (1 === rx[Bx * Ex + xx] && (vx(xx - 1, Bx) || vx(xx + 1, Bx) || vx(xx, Bx - 1) || vx(xx, Bx + 1)))
          for (let Hx = 0; Hx < fx.length; Hx += 3) {
            const Kx = xx + fx[Hx],
              rx = Bx + fx[Hx + 1];
            if (Kx >= 0 && rx >= 0 && Kx < Ex && rx < Ex) {
              const xx = rx * Ex + Kx;
              ox[xx] = Math.min(ox[xx], fx[Hx + 2])
            }
          }
      }
    for (let cx = 0; cx < Ex * Ex; cx++) 1 !== rx[cx] && ox[cx] !== 1 / 0 && (xx.set(Bx, 4 * cx), xx[4 * cx + 3] = Math.round(255 * Math.min(1, Hx + 1 - Math.sqrt(ox[cx]))))
  }
  const hx = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Px = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Zx = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const jx = 1e-6;

  function Yx(xx, Ex, Hx, Kx) {
    let {
      origin: rx,
      across: vx,
      down: Bx,
      texture: ox,
      rect: [fx, cx, Tx, px],
      shade: hx
    } = Kx;
    const Px = vx.x * Bx.y - vx.y * Bx.x;
    if (Math.abs(Px) < 1e-9) return;
    const Zx = [rx.x, rx.x + vx.x, rx.x + Bx.x, rx.x + vx.x + Bx.x],
      Yx = [rx.y, rx.y + vx.y, rx.y + Bx.y, rx.y + vx.y + Bx.y],
      Sx = Math.max(0, Math.floor(Math.min(...Zx))),
      dx = Math.min(Hx - 1, Math.ceil(Math.max(...Zx))),
      Gx = Math.max(0, Math.floor(Math.min(...Yx))),
      ux = Math.min(Hx - 1, Math.ceil(Math.max(...Yx)));
    for (let ax = Gx; ax <= ux; ax++)
      for (let Kx = Sx; Kx <= dx; Kx++) {
        const Zx = Kx + .5 - rx.x,
          Yx = ax + .5 - rx.y,
          Sx = (Zx * Bx.y - Yx * Bx.x) / Px,
          dx = (vx.x * Yx - vx.y * Zx) / Px;
        if (Sx < -jx || Sx > 1 + jx || dx < -jx || dx > 1 + jx) continue;
        const Gx = ax * Hx + Kx;
        Ex[Gx] = 1;
        const ux = fx + Math.min(Math.max(Sx, 0), 1) * (Tx - fx),
          Rx = cx + Math.min(Math.max(dx, 0), 1) * (px - cx),
          tx = Math.min(ox.width - 1, Math.floor(ux * ox.width)),
          Ax = 4 * (Math.min(ox.height - 1, Math.floor(Rx * ox.height)) * ox.width + tx),
          bx = ox.pixels[Ax + 3] / 255;
        if (0 === bx) continue;
        const Qx = 4 * Gx,
          nx = xx[Qx + 3] / 255 * (1 - bx),
          wx = bx + nx;
        for (let Ex = 0; Ex < 3; Ex++) xx[Qx + Ex] = (ox.pixels[Ax + Ex] * hx * bx + xx[Qx + Ex] * nx) / wx;
        xx[Qx + 3] = 255 * wx
      }
  }

  function Sx(xx, Ex, Hx) {
    const Kx = xx.get(Ex);
    if (void 0 === Kx) throw new Error(`no ${Hx} was sent for ${Ex.slice(0,100)}`);
    return Kx
  }
  const dx = {
      pixelsOf(xx) {
        const Ex = new OffscreenCanvas(xx.width, xx.height),
          Hx = Ex.getContext("2d");
        if (!Hx) throw new Error("no 2D context");
        return Hx.drawImage(xx, 0, 0), xx.close(), {
          width: Ex.width,
          height: Ex.height,
          pixels: Hx.getImageData(0, 0, Ex.width, Ex.height).data
        }
      },
      async encode(xx, Ex) {
        const Hx = new OffscreenCanvas(Ex, Ex),
          Kx = Hx.getContext("2d");
        if (!Kx) throw new Error("no 2D context");
        Kx.putImageData(new ImageData(xx, Ex, Ex), 0, 0);
        const rx = await Hx.convertToBlob();
        return new Promise(((xx, Ex) => {
          const Hx = new FileReader;
          Hx.onload = () => {
            xx(Hx.result)
          }, Hx.onerror = () => {
            var xx;
            Ex(null !== (xx = Hx.error) && void 0 !== xx ? xx : new Error("the icon did not encode"))
          }, Hx.readAsDataURL(rx)
        }))
      }
    },
    Gx = globalThis.WorkerGlobalScope;
  void 0 !== Gx && globalThis instanceof Gx && function(Kx, rx) {
    const Bx = new Map,
      cx = new Map,
      Tx = (xx, Ex, Hx) => {
        (async () => {
          try {
            Kx.postMessage({
              type: "drawn",
              id: xx,
              url: await rx.encode(Hx(), Ex)
            })
          } catch (vx) {
            Kx.postMessage({
              type: "failed",
              message: String(vx)
            })
          }
        })()
      };
    Kx.onmessage = Kx => {
      let {
        data: jx
      } = Kx;
      if ("texture" === jx.type) Bx.set(jx.url, rx.pixelsOf(jx.bitmap));
      else if ("model" === jx.type) cx.set(jx.name, {
        geometry: jx.geometry,
        texture: rx.pixelsOf(jx.bitmap)
      });
      else if ("draw" === jx.type) {
        const {
          id: Kx,
          top: rx,
          left: fx,
          right: cx,
          itemType: dx,
          size: Gx,
          outlineWidth: ux
        } = jx;
        Tx(Kx, Gx, (() => function(Kx, rx, Bx, fx) {
          const cx = vx(Bx, fx),
            Tx = cx * xx,
            hx = cx * Ex,
            Px = cx * Hx,
            Zx = Math.max(...rx.boxes.map((xx => xx[4]))),
            jx = Bx / 2,
            Sx = hx + (Bx - hx - hx - Zx * Px) / 2,
            dx = (xx, Ex, Hx) => ({
              x: jx + (xx - Hx) * Tx,
              y: Sx - hx + (xx + Hx) * hx + (Zx - Ex) * Px
            }),
            Gx = (xx, Ex, Hx, Kx, vx, Bx) => ({
              origin: xx,
              across: {
                x: Ex.x - xx.x,
                y: Ex.y - xx.y
              },
              down: {
                x: Hx.x - xx.x,
                y: Hx.y - xx.y
              },
              texture: Kx,
              rect: rx.cropFaces ? vx : [0, 0, 1, 1],
              shade: Bx
            }),
            ux = new Uint8ClampedArray(Bx * Bx * 4),
            ax = new Uint8Array(Bx * Bx),
            Rx = ox;
          for (const [xx, Ex, Hx, vx, ox, px] of rx.boxes) {
            const rx = Gx(dx(vx, ox, px), dx(vx, ox, Hx), dx(vx, Ex, px), Kx.right, [1 - px, 1 - ox, 1 - Hx, 1 - Ex], Rx.right),
              fx = Gx(dx(xx, ox, px), dx(vx, ox, px), dx(xx, Ex, px), Kx.left, [xx, 1 - ox, vx, 1 - Ex], Rx.left),
              cx = Gx(dx(xx, ox, Hx), dx(vx, ox, Hx), dx(xx, ox, px), Kx.top, [xx, Hx, vx, px], Rx.top);
            for (const xx of [rx, fx, cx]) Yx(ux, ax, Bx, xx)
          }
          return px(ux, Bx, fx, (xx => 1 === ax[xx])), ux
        }({
          top: Sx(Bx, rx, "texture"),
          left: Sx(Bx, fx, "texture"),
          right: Sx(Bx, cx, "texture")
        }, function(xx) {
          return "SlabBlock" === xx ? Px : "StairsBlock" === xx ? Zx : hx
        }(dx), Gx, ux)))
      } else {
        const {
          id: xx,
          name: Ex,
          size: Hx,
          outlineWidth: Kx
        } = jx;
        Tx(xx, Hx, (() => {
          const {
            geometry: xx,
            texture: rx
          } = Sx(cx, Ex, "model");
          return fx(xx, rx, Hx, Kx)
        }))
      }
    }, Kx.postMessage({
      type: "started"
    })
  }(globalThis, dx)
})();