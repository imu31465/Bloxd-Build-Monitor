export const id = 2;
export const ids = [2];
export const modules = {
  64012: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      drawBlockIcon: () => Gx,
      drawBlockIconUrl: () => ux,
      getDrawnBlockIcon: () => dx,
      resetBlockIconDrawingForTests: () => jx
    });
    var Kx = Hx(53820);
    const rx = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      vx = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Bx = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const ox = 1e-6;

    function fx(xx, Ex, Hx, Kx) {
      let {
        origin: rx,
        across: vx,
        down: Bx,
        texture: fx,
        rect: [cx, Tx, px, hx],
        shade: Px
      } = Kx;
      const Zx = vx.x * Bx.y - vx.y * Bx.x;
      if (Math.abs(Zx) < 1e-9) return;
      const jx = [rx.x, rx.x + vx.x, rx.x + Bx.x, rx.x + vx.x + Bx.x],
        Yx = [rx.y, rx.y + vx.y, rx.y + Bx.y, rx.y + vx.y + Bx.y],
        Sx = Math.max(0, Math.floor(Math.min(...jx))),
        dx = Math.min(Hx - 1, Math.ceil(Math.max(...jx))),
        Gx = Math.max(0, Math.floor(Math.min(...Yx))),
        ux = Math.min(Hx - 1, Math.ceil(Math.max(...Yx)));
      for (let ax = Gx; ax <= ux; ax++)
        for (let Kx = Sx; Kx <= dx; Kx++) {
          const jx = Kx + .5 - rx.x,
            Yx = ax + .5 - rx.y,
            Sx = (jx * Bx.y - Yx * Bx.x) / Zx,
            dx = (vx.x * Yx - vx.y * jx) / Zx;
          if (Sx < -ox || Sx > 1 + ox || dx < -ox || dx > 1 + ox) continue;
          const Gx = ax * Hx + Kx;
          Ex[Gx] = 1;
          const ux = cx + Math.min(Math.max(Sx, 0), 1) * (px - cx),
            Rx = Tx + Math.min(Math.max(dx, 0), 1) * (hx - Tx),
            tx = Math.min(fx.width - 1, Math.floor(ux * fx.width)),
            Ax = 4 * (Math.min(fx.height - 1, Math.floor(Rx * fx.height)) * fx.width + tx),
            bx = fx.pixels[Ax + 3] / 255;
          if (0 === bx) continue;
          const Qx = 4 * Gx,
            nx = xx[Qx + 3] / 255 * (1 - bx),
            wx = bx + nx;
          for (let Ex = 0; Ex < 3; Ex++) xx[Qx + Ex] = (fx.pixels[Ax + Ex] * Px * bx + xx[Qx + Ex] * nx) / wx;
          xx[Qx + 3] = 255 * wx
        }
    }
    var cx = Hx(42432),
      Tx = Hx(37288);
    const px = new Map,
      hx = new Map,
      Px = new Map,
      Zx = new Map;

    function jx() {
      px.clear(), hx.clear(), Px.clear(), Zx.clear()
    }

    function Yx(xx, Ex, Hx) {
      return `${Ex}|${Hx}|${xx}`
    }

    function Sx(xx, Ex, Hx) {
      let Kx = xx.get(Ex);
      return void 0 === Kx && (Kx = Hx().catch((Hx => {
        throw xx.delete(Ex), Hx
      })), xx.set(Ex, Kx)), Kx
    }

    function dx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return hx.get(Yx(xx, Ex, Hx))
    }

    function Gx(xx, Ex, Hx, Kx) {
      const rx = Yx(xx, Ex, Hx);
      return Sx(px, rx, (async () => {
        const vx = await ax(Kx(xx), Ex, Hx);
        return hx.set(rx, vx), vx
      }))
    }

    function ux(xx, Ex, Hx, Kx) {
      return Sx(Px, Yx(xx, Ex, Hx), (async () => {
        const rx = Kx(xx),
          vx = await (0, cx.e)(rx, Ex, Hx);
        if (null !== vx) return vx;
        const Bx = await ax(rx, Ex, Hx);
        return (0, Tx.m)("encodeMs", (() => Bx.toDataURL()))
      }))
    }
    async function ax(xx, Ex, Hx) {
      let {
        top: ox,
        left: cx,
        right: px,
        itemType: hx
      } = xx;
      const [Px, Zx, jx] = await Promise.all([Rx(ox), Rx(cx), Rx(px)]);
      return (0, Tx.i)(!1), (0, Tx.m)("rasterMs", (() => {
        const xx = function(xx, Ex, Hx, rx) {
            const vx = (0, Kx.h)(Hx, rx),
              Bx = vx * Kx.c.across,
              ox = vx * Kx.c.down,
              cx = vx * Kx.c.up,
              Tx = Math.max(...Ex.boxes.map((xx => xx[4]))),
              px = Hx / 2,
              hx = ox + (Hx - ox - ox - Tx * cx) / 2,
              Px = (xx, Ex, Hx) => ({
                x: px + (xx - Hx) * Bx,
                y: hx - ox + (xx + Hx) * ox + (Tx - Ex) * cx
              }),
              Zx = (xx, Hx, Kx, rx, vx, Bx) => ({
                origin: xx,
                across: {
                  x: Hx.x - xx.x,
                  y: Hx.y - xx.y
                },
                down: {
                  x: Kx.x - xx.x,
                  y: Kx.y - xx.y
                },
                texture: rx,
                rect: Ex.cropFaces ? vx : [0, 0, 1, 1],
                shade: Bx
              }),
              jx = new Uint8ClampedArray(Hx * Hx * 4),
              Yx = new Uint8Array(Hx * Hx),
              Sx = Kx.e;
            for (const [Kx, dx, Gx, ux, ax, Rx] of Ex.boxes) {
              const Ex = Zx(Px(ux, ax, Rx), Px(ux, ax, Gx), Px(ux, dx, Rx), xx.right, [1 - Rx, 1 - ax, 1 - Gx, 1 - dx], Sx.right),
                rx = Zx(Px(Kx, ax, Rx), Px(ux, ax, Rx), Px(Kx, dx, Rx), xx.left, [Kx, 1 - ax, ux, 1 - dx], Sx.left),
                vx = Zx(Px(Kx, ax, Gx), Px(ux, ax, Gx), Px(Kx, ax, Rx), xx.top, [Kx, Gx, ux, Rx], Sx.top);
              for (const xx of [Ex, rx, vx]) fx(jx, Yx, Hx, xx)
            }
            return (0, Kx.k)(jx, Hx, rx, (xx => 1 === Yx[xx])), jx
          }({
            top: Px,
            left: Zx,
            right: jx
          }, function(xx) {
            return "SlabBlock" === xx ? vx : "StairsBlock" === xx ? Bx : rx
          }(hx), Ex, Hx),
          ox = document.createElement("canvas");
        ox.width = Ex, ox.height = Ex;
        const cx = ox.getContext("2d", {
          willReadFrequently: !0
        });
        if (!cx) throw new Error("Failed to get 2D context");
        return cx.putImageData(new ImageData(xx, Ex, Ex), 0, 0), ox
      }))
    }

    function Rx(xx) {
      return Sx(Zx, xx, (async () => {
        const Ex = await (0, cx.i)(xx);
        return (0, Tx.m)("textureMs", (() => {
          const xx = document.createElement("canvas");
          xx.width = Ex.width, xx.height = Ex.height;
          const Hx = xx.getContext("2d", {
            willReadFrequently: !0
          });
          if (!Hx) throw new Error("Failed to get 2D context");
          return Hx.drawImage(Ex, 0, 0), {
            width: Ex.width,
            height: Ex.height,
            pixels: Hx.getImageData(0, 0, Ex.width, Ex.height).data
          }
        }))
      }))
    }
  },
  53820: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx,
      e: () => fx,
      h: () => Bx,
      k: () => hx,
      o: () => cx
    });
    const Kx = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      rx = .6,
      vx = {
        width: 2 * Kx.across,
        height: 2 * Kx.down + Kx.up
      };

    function Bx(xx, Ex) {
      const Hx = Ex > 0 ? Ex + 1 : 0,
        Bx = xx * rx - Ex / Kx.across;
      return Math.max(0, Math.min(Bx, (xx - 2 * Hx) / vx.height))
    }
    const ox = [15, 15, 15],
      fx = {
        top: 1,
        left: .85,
        right: .7
      };

    function cx(xx, Ex, Hx, Kx) {
      const {
        vertices: rx,
        uvs: ox,
        indices: fx,
        shades: cx
      } = xx, Tx = function(xx, Ex) {
        const Hx = Bx(xx, Ex),
          Kx = vx.width * Hx,
          rx = vx.height * Hx;
        return {
          left: (xx - Kx) / 2,
          top: (xx - rx) / 2,
          width: Kx,
          height: rx
        }
      }(Hx, Kx), px = new Float32Array(rx.length);
      for (let vx = 0; vx < rx.length; vx += 3) px[vx] = Tx.left + rx[vx] * Tx.width, px[vx + 1] = Tx.top + rx[vx + 1] * Tx.height, px[vx + 2] = rx[vx + 2];
      const Px = new Float32Array(Hx * Hx).fill(-1 / 0),
        Zx = new Uint8ClampedArray(Hx * Hx * 4),
        jx = 255 * xx.alphaCutoff;
      for (let vx = 0; vx < fx.length; vx += 3) {
        const [xx, Kx, rx] = [fx[vx], fx[vx + 1], fx[vx + 2]], [Bx, Tx, hx] = [3 * xx, 3 * Kx, 3 * rx], [Yx, Sx, dx, Gx, ux, ax] = [px[Bx], px[Bx + 1], px[Tx], px[Tx + 1], px[hx], px[hx + 1]], Rx = (dx - Yx) * (ax - Sx) - (ux - Yx) * (Gx - Sx);
        if (Math.abs(Rx) < 1e-9) continue;
        const tx = cx[vx / 3],
          [Ax, bx, Qx, nx, wx, Dx] = [ox[2 * xx], ox[2 * xx + 1], ox[2 * Kx], ox[2 * Kx + 1], ox[2 * rx], ox[2 * rx + 1]],
          Fx = Math.max(0, Math.floor(Math.min(Yx, dx, ux))),
          Xx = Math.min(Hx - 1, Math.ceil(Math.max(Yx, dx, ux))),
          qx = Math.max(0, Math.floor(Math.min(Sx, Gx, ax))),
          gx = Math.min(Hx - 1, Math.ceil(Math.max(Sx, Gx, ax)));
        for (let vx = qx; vx <= gx; vx++)
          for (let xx = Fx; xx <= Xx; xx++) {
            const [Kx, rx] = [xx + .5, vx + .5], ox = ((Kx - Yx) * (ax - Sx) - (ux - Yx) * (rx - Sx)) / Rx, fx = ((dx - Yx) * (rx - Sx) - (Kx - Yx) * (Gx - Sx)) / Rx, cx = 1 - ox - fx;
            if (cx < 0 || ox < 0 || fx < 0) continue;
            const Fx = cx * px[Bx + 2] + ox * px[Tx + 2] + fx * px[hx + 2],
              Xx = vx * Hx + xx;
            if (Fx <= Px[Xx]) continue;
            const qx = Math.max(0, Math.min(Ex.width - 1, Math.floor((cx * Ax + ox * Qx + fx * wx) * Ex.width))),
              gx = 4 * (Math.max(0, Math.min(Ex.height - 1, Math.floor((cx * bx + ox * nx + fx * Dx) * Ex.height))) * Ex.width + qx);
            Ex.pixels[gx + 3] < jx || (Px[Xx] = Fx, Zx[4 * Xx] = Ex.pixels[gx] * tx, Zx[4 * Xx + 1] = Ex.pixels[gx + 1] * tx, Zx[4 * Xx + 2] = Ex.pixels[gx + 2] * tx, Zx[4 * Xx + 3] = 255)
          }
      }
      return hx(Zx, Hx, Kx), Zx
    }
    let Tx = NaN,
      px = new Int32Array(0);

    function hx(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ex => 0 !== xx[4 * Ex + 3];
      const rx = new Uint8Array(Ex * Ex);
      for (let ox = 0; ox < Ex * Ex; ox++) rx[ox] = Kx(ox) ? 1 : 0;
      const vx = (xx, Hx) => xx >= 0 && Hx >= 0 && xx < Ex && Hx < Ex && 0 === rx[Hx * Ex + xx],
        Bx = new Float32Array(Ex * Ex).fill(1 / 0),
        fx = function(xx) {
          if (xx !== Tx) {
            const Ex = Math.ceil(xx + 1),
              Hx = [];
            for (let Kx = -Ex; Kx <= Ex; Kx++)
              for (let rx = -Ex; rx <= Ex; rx++) {
                const Ex = rx * rx + Kx * Kx;
                Ex > 0 && Ex < (xx + 1) ** 2 && Hx.push(rx, Kx, Ex)
              }
            Tx = xx, px = Int32Array.from(Hx)
          }
          return px
        }(Hx);
      for (let ox = 0; ox < Ex; ox++)
        for (let xx = 0; xx < Ex; xx++) {
          if (1 === rx[ox * Ex + xx] && (vx(xx - 1, ox) || vx(xx + 1, ox) || vx(xx, ox - 1) || vx(xx, ox + 1)))
            for (let Hx = 0; Hx < fx.length; Hx += 3) {
              const Kx = xx + fx[Hx],
                rx = ox + fx[Hx + 1];
              if (Kx >= 0 && rx >= 0 && Kx < Ex && rx < Ex) {
                const xx = rx * Ex + Kx;
                Bx[xx] = Math.min(Bx[xx], fx[Hx + 2])
              }
            }
        }
      for (let cx = 0; cx < Ex * Ex; cx++) 1 !== rx[cx] && Bx[cx] !== 1 / 0 && (xx.set(ox, 4 * cx), xx[4 * cx + 3] = Math.round(255 * Math.min(1, Hx + 1 - Math.sqrt(Bx[cx]))))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);