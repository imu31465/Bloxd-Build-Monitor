(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var xx = __webpack_require__.u,
        Hx = __webpack_require__.e,
        Ox = {},
        rx = {};
      __webpack_require__.u = function(Hx) {
        return xx(Hx) + (Ox.hasOwnProperty(Hx) ? "?" + Ox[Hx] : "")
      }, __webpack_require__.e = function(Kx) {
        return Hx(Kx).catch((function(Hx) {
          var hx = rx.hasOwnProperty(Kx) ? rx[Kx] : 4;
          if (hx < 1) {
            var cx = xx(Kx);
            if (Hx.message = "Loading chunk " + Kx + " failed after 4 retries.\n(" + cx + ")", Hx.request = cx, Ox[Kx] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete rx[Kx]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Hx.code) {
              var Jx = __webpack_require__.miniCssF(Kx);
              Hx.message = Hx.message.replace("Loading chunk", "Loading CSS chunk").replace(cx, Jx), Hx.request = Jx
            }
            throw Hx
          }
          return new Promise((function(xx) {
            var Hx = 4 - hx + 1;
            setTimeout((function() {
              var Hx = "cache-bust=" + Date.now();
              Ox[Kx] = Hx, rx[Kx] = hx - 1, xx(__webpack_require__.e(Kx))
            }), function(xx) {
              return 500 * Math.pow(2, xx)
            }(Hx))
          }))
        }))
      }
    }
  })();
  const xx = Math.SQRT1_2,
    Hx = Math.SQRT1_2 / 2,
    Ox = Math.sqrt(3) / 2,
    rx = 2 * xx,
    Kx = 2 * Hx + Ox;

  function hx(Hx, Ox) {
    const rx = Ox > 0 ? Ox + 1 : 0,
      hx = .6 * Hx - Ox / xx;
    return Math.max(0, Math.min(hx, (Hx - 2 * rx) / Kx))
  }
  const cx = [15, 15, 15],
    Jx = {
      top: 1,
      left: .85,
      right: .7
    };

  function tx(xx, Hx, Ox, cx) {
    const {
      vertices: Jx,
      uvs: tx,
      indices: Sx,
      shades: Dx
    } = xx, ix = function(xx, Hx) {
      const Ox = hx(xx, Hx),
        cx = rx * Ox,
        Jx = Kx * Ox;
      return {
        left: (xx - cx) / 2,
        top: (xx - Jx) / 2,
        width: cx,
        height: Jx
      }
    }(Ox, cx), Xx = new Float32Array(Jx.length);
    for (let rx = 0; rx < Jx.length; rx += 3) Xx[rx] = ix.left + Jx[rx] * ix.width, Xx[rx + 1] = ix.top + Jx[rx + 1] * ix.height, Xx[rx + 2] = Jx[rx + 2];
    const Ix = new Float32Array(Ox * Ox).fill(-1 / 0),
      jx = new Uint8ClampedArray(Ox * Ox * 4),
      Nx = 255 * xx.alphaCutoff;
    for (let rx = 0; rx < Sx.length; rx += 3) {
      const [xx, Kx, hx] = [Sx[rx], Sx[rx + 1], Sx[rx + 2]], [cx, Jx, ox] = [3 * xx, 3 * Kx, 3 * hx], [ix, Ax, fx, Tx, ax, Px] = [Xx[cx], Xx[cx + 1], Xx[Jx], Xx[Jx + 1], Xx[ox], Xx[ox + 1]], zx = (fx - ix) * (Px - Ax) - (ax - ix) * (Tx - Ax);
      if (Math.abs(zx) < 1e-9) continue;
      const Wx = Dx[rx / 3],
        [Yx, Fx, ux, dx, Gx, bx] = [tx[2 * xx], tx[2 * xx + 1], tx[2 * Kx], tx[2 * Kx + 1], tx[2 * hx], tx[2 * hx + 1]],
        Mx = Math.max(0, Math.floor(Math.min(ix, fx, ax))),
        Qx = Math.min(Ox - 1, Math.ceil(Math.max(ix, fx, ax))),
        mx = Math.max(0, Math.floor(Math.min(Ax, Tx, Px))),
        sx = Math.min(Ox - 1, Math.ceil(Math.max(Ax, Tx, Px)));
      for (let rx = mx; rx <= sx; rx++)
        for (let xx = Mx; xx <= Qx; xx++) {
          const [Kx, hx] = [xx + .5, rx + .5], tx = ((Kx - ix) * (Px - Ax) - (ax - ix) * (hx - Ax)) / zx, Sx = ((fx - ix) * (hx - Ax) - (Kx - ix) * (Tx - Ax)) / zx, Dx = 1 - tx - Sx;
          if (Dx < 0 || tx < 0 || Sx < 0) continue;
          const Mx = Dx * Xx[cx + 2] + tx * Xx[Jx + 2] + Sx * Xx[ox + 2],
            Qx = rx * Ox + xx;
          if (Mx <= Ix[Qx]) continue;
          const mx = Math.max(0, Math.min(Hx.width - 1, Math.floor((Dx * Yx + tx * ux + Sx * Gx) * Hx.width))),
            sx = 4 * (Math.max(0, Math.min(Hx.height - 1, Math.floor((Dx * Fx + tx * dx + Sx * bx) * Hx.height))) * Hx.width + mx);
          Hx.pixels[sx + 3] < Nx || (Ix[Qx] = Mx, jx[4 * Qx] = Hx.pixels[sx] * Wx, jx[4 * Qx + 1] = Hx.pixels[sx + 1] * Wx, jx[4 * Qx + 2] = Hx.pixels[sx + 2] * Wx, jx[4 * Qx + 3] = 255)
        }
    }
    return ox(jx, Ox, cx), jx
  }
  let Sx = NaN,
    Dx = new Int32Array(0);

  function ox(xx, Hx, Ox) {
    let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hx => 0 !== xx[4 * Hx + 3];
    const Kx = new Uint8Array(Hx * Hx);
    for (let cx = 0; cx < Hx * Hx; cx++) Kx[cx] = rx(cx) ? 1 : 0;
    const hx = (xx, Ox) => xx >= 0 && Ox >= 0 && xx < Hx && Ox < Hx && 0 === Kx[Ox * Hx + xx],
      Jx = new Float32Array(Hx * Hx).fill(1 / 0),
      tx = function(xx) {
        if (xx !== Sx) {
          const Hx = Math.ceil(xx + 1),
            Ox = [];
          for (let rx = -Hx; rx <= Hx; rx++)
            for (let Kx = -Hx; Kx <= Hx; Kx++) {
              const Hx = Kx * Kx + rx * rx;
              Hx > 0 && Hx < (xx + 1) ** 2 && Ox.push(Kx, rx, Hx)
            }
          Sx = xx, Dx = Int32Array.from(Ox)
        }
        return Dx
      }(Ox);
    for (let cx = 0; cx < Hx; cx++)
      for (let xx = 0; xx < Hx; xx++) {
        if (1 === Kx[cx * Hx + xx] && (hx(xx - 1, cx) || hx(xx + 1, cx) || hx(xx, cx - 1) || hx(xx, cx + 1)))
          for (let Ox = 0; Ox < tx.length; Ox += 3) {
            const rx = xx + tx[Ox],
              Kx = cx + tx[Ox + 1];
            if (rx >= 0 && Kx >= 0 && rx < Hx && Kx < Hx) {
              const xx = Kx * Hx + rx;
              Jx[xx] = Math.min(Jx[xx], tx[Ox + 2])
            }
          }
      }
    for (let Sx = 0; Sx < Hx * Hx; Sx++) 1 !== Kx[Sx] && Jx[Sx] !== 1 / 0 && (xx.set(cx, 4 * Sx), xx[4 * Sx + 3] = Math.round(255 * Math.min(1, Ox + 1 - Math.sqrt(Jx[Sx]))))
  }
  const ix = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Xx = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Ix = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const jx = 1e-6;

  function Nx(xx, Hx, Ox, rx) {
    let {
      origin: Kx,
      across: hx,
      down: cx,
      texture: Jx,
      rect: [tx, Sx, Dx, ox],
      shade: ix
    } = rx;
    const Xx = hx.x * cx.y - hx.y * cx.x;
    if (Math.abs(Xx) < 1e-9) return;
    const Ix = [Kx.x, Kx.x + hx.x, Kx.x + cx.x, Kx.x + hx.x + cx.x],
      Nx = [Kx.y, Kx.y + hx.y, Kx.y + cx.y, Kx.y + hx.y + cx.y],
      Ax = Math.max(0, Math.floor(Math.min(...Ix))),
      fx = Math.min(Ox - 1, Math.ceil(Math.max(...Ix))),
      Tx = Math.max(0, Math.floor(Math.min(...Nx))),
      ax = Math.min(Ox - 1, Math.ceil(Math.max(...Nx)));
    for (let Px = Tx; Px <= ax; Px++)
      for (let rx = Ax; rx <= fx; rx++) {
        const Ix = rx + .5 - Kx.x,
          Nx = Px + .5 - Kx.y,
          Ax = (Ix * cx.y - Nx * cx.x) / Xx,
          fx = (hx.x * Nx - hx.y * Ix) / Xx;
        if (Ax < -jx || Ax > 1 + jx || fx < -jx || fx > 1 + jx) continue;
        const Tx = Px * Ox + rx;
        Hx[Tx] = 1;
        const ax = tx + Math.min(Math.max(Ax, 0), 1) * (Dx - tx),
          zx = Sx + Math.min(Math.max(fx, 0), 1) * (ox - Sx),
          Wx = Math.min(Jx.width - 1, Math.floor(ax * Jx.width)),
          Yx = 4 * (Math.min(Jx.height - 1, Math.floor(zx * Jx.height)) * Jx.width + Wx),
          Fx = Jx.pixels[Yx + 3] / 255;
        if (0 === Fx) continue;
        const ux = 4 * Tx,
          dx = xx[ux + 3] / 255 * (1 - Fx),
          Gx = Fx + dx;
        for (let Hx = 0; Hx < 3; Hx++) xx[ux + Hx] = (Jx.pixels[Yx + Hx] * ix * Fx + xx[ux + Hx] * dx) / Gx;
        xx[ux + 3] = 255 * Gx
      }
  }

  function Ax(xx, Hx, Ox) {
    const rx = xx.get(Hx);
    if (void 0 === rx) throw new Error(`no ${Ox} was sent for ${Hx.slice(0,100)}`);
    return rx
  }
  const fx = {
      pixelsOf(xx) {
        const Hx = new OffscreenCanvas(xx.width, xx.height),
          Ox = Hx.getContext("2d");
        if (!Ox) throw new Error("no 2D context");
        return Ox.drawImage(xx, 0, 0), xx.close(), {
          width: Hx.width,
          height: Hx.height,
          pixels: Ox.getImageData(0, 0, Hx.width, Hx.height).data
        }
      },
      async encode(xx, Hx) {
        const Ox = new OffscreenCanvas(Hx, Hx),
          rx = Ox.getContext("2d");
        if (!rx) throw new Error("no 2D context");
        rx.putImageData(new ImageData(xx, Hx, Hx), 0, 0);
        const Kx = await Ox.convertToBlob();
        return new Promise(((xx, Hx) => {
          const Ox = new FileReader;
          Ox.onload = () => {
            xx(Ox.result)
          }, Ox.onerror = () => {
            var xx;
            Hx(null !== (xx = Ox.error) && void 0 !== xx ? xx : new Error("the icon did not encode"))
          }, Ox.readAsDataURL(Kx)
        }))
      }
    },
    Tx = globalThis.WorkerGlobalScope;
  void 0 !== Tx && globalThis instanceof Tx && function(rx, Kx) {
    const cx = new Map,
      Sx = new Map,
      Dx = (xx, Hx, Ox) => {
        (async () => {
          try {
            rx.postMessage({
              type: "drawn",
              id: xx,
              url: await Kx.encode(Ox(), Hx)
            })
          } catch (hx) {
            rx.postMessage({
              type: "failed",
              message: String(hx)
            })
          }
        })()
      };
    rx.onmessage = rx => {
      let {
        data: jx
      } = rx;
      if ("texture" === jx.type) cx.set(jx.url, Kx.pixelsOf(jx.bitmap));
      else if ("model" === jx.type) Sx.set(jx.name, {
        geometry: jx.geometry,
        texture: Kx.pixelsOf(jx.bitmap)
      });
      else if ("draw" === jx.type) {
        const {
          id: rx,
          top: Kx,
          left: tx,
          right: Sx,
          itemType: fx,
          size: Tx,
          outlineWidth: ax
        } = jx;
        Dx(rx, Tx, (() => function(rx, Kx, cx, tx) {
          const Sx = hx(cx, tx),
            Dx = Sx * xx,
            ix = Sx * Hx,
            Xx = Sx * Ox,
            Ix = Math.max(...Kx.boxes.map((xx => xx[4]))),
            jx = cx / 2,
            Ax = ix + (cx - ix - ix - Ix * Xx) / 2,
            fx = (xx, Hx, Ox) => ({
              x: jx + (xx - Ox) * Dx,
              y: Ax - ix + (xx + Ox) * ix + (Ix - Hx) * Xx
            }),
            Tx = (xx, Hx, Ox, rx, hx, cx) => ({
              origin: xx,
              across: {
                x: Hx.x - xx.x,
                y: Hx.y - xx.y
              },
              down: {
                x: Ox.x - xx.x,
                y: Ox.y - xx.y
              },
              texture: rx,
              rect: Kx.cropFaces ? hx : [0, 0, 1, 1],
              shade: cx
            }),
            ax = new Uint8ClampedArray(cx * cx * 4),
            Px = new Uint8Array(cx * cx),
            zx = Jx;
          for (const [xx, Hx, Ox, hx, Jx, ox] of Kx.boxes) {
            const Kx = Tx(fx(hx, Jx, ox), fx(hx, Jx, Ox), fx(hx, Hx, ox), rx.right, [1 - ox, 1 - Jx, 1 - Ox, 1 - Hx], zx.right),
              tx = Tx(fx(xx, Jx, ox), fx(hx, Jx, ox), fx(xx, Hx, ox), rx.left, [xx, 1 - Jx, hx, 1 - Hx], zx.left),
              Sx = Tx(fx(xx, Jx, Ox), fx(hx, Jx, Ox), fx(xx, Jx, ox), rx.top, [xx, Ox, hx, ox], zx.top);
            for (const xx of [Kx, tx, Sx]) Nx(ax, Px, cx, xx)
          }
          return ox(ax, cx, tx, (xx => 1 === Px[xx])), ax
        }({
          top: Ax(cx, Kx, "texture"),
          left: Ax(cx, tx, "texture"),
          right: Ax(cx, Sx, "texture")
        }, function(xx) {
          return "SlabBlock" === xx ? Xx : "StairsBlock" === xx ? Ix : ix
        }(fx), Tx, ax)))
      } else {
        const {
          id: xx,
          name: Hx,
          size: Ox,
          outlineWidth: rx
        } = jx;
        Dx(xx, Ox, (() => {
          const {
            geometry: xx,
            texture: Kx
          } = Ax(Sx, Hx, "model");
          return tx(xx, Kx, Ox, rx)
        }))
      }
    }, rx.postMessage({
      type: "started"
    })
  }(globalThis, fx)
})();