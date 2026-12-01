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

  function xx(xx) {
    return xx instanceof Error ? xx.message : String(xx)
  }
  const Hx = ArrayBuffer,
    Ox = Uint8Array,
    rx = Uint16Array,
    Kx = Int16Array,
    hx = Int32Array,
    cx = (xx, Hx, rx) => {
      if (Ox.prototype.slice) return Ox.prototype.slice.call(xx, Hx, rx);
      (null == Hx || Hx < 0) && (Hx = 0), (null == rx || rx > xx.length) && (rx = xx.length);
      const Kx = new Ox(rx - Hx);
      return Kx.set(xx.subarray(Hx, rx)), Kx
    },
    Jx = (xx, Hx, rx, Kx) => {
      if (Ox.prototype.fill) return Ox.prototype.fill.call(xx, Hx, rx, Kx);
      for ((null == rx || rx < 0) && (rx = 0), (null == Kx || Kx > xx.length) && (Kx = xx.length); rx < Kx; ++rx) xx[rx] = Hx;
      return xx
    },
    tx = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Sx = (xx, Hx, Ox) => {
      const rx = new Error(Hx || tx[xx]);
      if (rx.code = xx, Error.captureStackTrace && Error.captureStackTrace(rx, Sx), !Ox) throw rx;
      return rx
    },
    Dx = (xx, Hx, Ox) => {
      let rx = 0,
        Kx = 0;
      for (; rx < Ox; ++rx) Kx |= xx[Hx++] << (rx << 3);
      return Kx
    },
    ox = (xx, Hx) => {
      const rx = xx[0] | xx[1] << 8 | xx[2] << 16;
      if (3126568 == rx && 253 == xx[3]) {
        const rx = xx[4],
          Kx = rx >> 5 & 1,
          cx = rx >> 2 & 1,
          Jx = 3 & rx,
          tx = rx >> 6;
        8 & rx && Sx(0);
        let ox = 6 - Kx;
        const ix = 3 == Jx ? 4 : Jx,
          Xx = Dx(xx, ox, ix);
        ox += ix;
        const Ix = tx ? 1 << tx : Kx,
          jx = Dx(xx, ox, Ix) + (1 == tx && 256);
        let Nx = jx;
        if (!Kx) {
          const Hx = 1 << 10 + (xx[5] >> 3);
          Nx = Hx + (Hx >> 3) * (7 & xx[5])
        }
        Nx > 2145386496 && Sx(1);
        const Ax = new Ox((1 == Hx ? jx || Nx : Hx ? 0 : Nx) + 12);
        return Ax[0] = 1, Ax[4] = 4, Ax[8] = 8, {
          b: ox + Ix,
          y: 0,
          l: 0,
          d: Xx,
          w: Hx && 1 != Hx ? Hx : Ax.subarray(12),
          e: Nx,
          o: new hx(Ax.buffer, 0, 3),
          u: jx,
          c: cx,
          m: Math.min(131072, Nx)
        }
      }
      if (25481893 == (rx >> 4 | xx[3] << 20)) return 8 + (((Kx = xx)[cx = 4] | Kx[cx + 1] << 8 | Kx[cx + 2] << 16 | Kx[cx + 3] << 24) >>> 0);
      var Kx, cx;
      Sx(0)
    },
    ix = xx => {
      let Hx = 0;
      for (; 1 << Hx <= xx; ++Hx);
      return Hx - 1
    },
    Xx = (xx, hx, cx) => {
      let Jx = 4 + (hx << 3);
      const tx = 5 + (15 & xx[hx]);
      tx > cx && Sx(3);
      const Dx = 1 << tx;
      let ox = Dx,
        Xx = -1,
        Ix = -1,
        jx = -1,
        Nx = Dx;
      const Ax = new Hx(512 + (Dx << 2)),
        fx = new Kx(Ax, 0, 256),
        Tx = new rx(Ax, 0, 256),
        ax = new rx(Ax, 512, Dx),
        Px = 512 + (Dx << 1),
        zx = new Ox(Ax, Px, Dx),
        Wx = new Ox(Ax, Px + Dx);
      for (; Xx < 255 && ox > 0;) {
        const Hx = ix(ox + 1),
          Ox = Jx >> 3,
          rx = (1 << Hx + 1) - 1;
        let Kx = (xx[Ox] | xx[Ox + 1] << 8 | xx[Ox + 2] << 16) >> (7 & Jx) & rx;
        const hx = (1 << Hx) - 1,
          cx = rx - ox - 1,
          tx = Kx & hx;
        if (tx < cx ? (Jx += Hx, Kx = tx) : (Jx += Hx + 1, Kx > hx && (Kx -= cx)), fx[++Xx] = --Kx, -1 == Kx ? (ox += Kx, zx[--Nx] = Xx) : ox -= Kx, !Kx)
          do {
            const Hx = Jx >> 3;
            Ix = (xx[Hx] | xx[Hx + 1] << 8) >> (7 & Jx) & 3, Jx += 2, Xx += Ix
          } while (3 == Ix)
      }(Xx > 255 || ox) && Sx(0);
      let Yx = 0;
      const Fx = (Dx >> 1) + (Dx >> 3) + 3,
        ux = Dx - 1;
      for (let Hx = 0; Hx <= Xx; ++Hx) {
        const xx = fx[Hx];
        if (xx < 1) Tx[Hx] = -xx;
        else
          for (jx = 0; jx < xx; ++jx) {
            zx[Yx] = Hx;
            do {
              Yx = Yx + Fx & ux
            } while (Yx >= Nx)
          }
      }
      for (Yx && Sx(0), jx = 0; jx < Dx; ++jx) {
        const xx = Tx[zx[jx]]++,
          Hx = Wx[jx] = tx - ix(xx);
        ax[jx] = (xx << Hx) - Dx
      }
      return [Jx + 7 >> 3, {
        b: tx,
        s: zx,
        n: Wx,
        t: ax
      }]
    },
    Ix = Xx(new Ox([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    jx = Xx(new Ox([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Nx = Xx(new Ox([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Ax = (xx, Hx) => {
      const Ox = xx.length,
        rx = new hx(Ox);
      for (let Kx = 0; Kx < Ox; ++Kx) rx[Kx] = Hx, Hx += 1 << xx[Kx];
      return rx
    },
    fx = new Ox(new hx([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Tx = Ax(fx, 0),
    ax = new Ox(new hx([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Px = Ax(ax, 3),
    zx = (xx, Hx, Ox) => {
      const rx = xx.length,
        Kx = Hx.length,
        hx = xx[rx - 1],
        cx = (1 << Ox.b) - 1,
        Jx = -Ox.b;
      hx || Sx(0);
      let tx = 0,
        Dx = Ox.b,
        ox = (rx << 3) - 8 + ix(hx) - Dx,
        Xx = -1;
      for (; ox > Jx && Xx < Kx;) {
        const rx = ox >> 3;
        tx = (tx << Dx | (xx[rx] | xx[rx + 1] << 8 | xx[rx + 2] << 16) >> (7 & ox)) & cx, Hx[++Xx] = Ox.s[tx], ox -= Dx = Ox.n[tx]
      }
      ox == Jx && Xx + 1 == Kx || Sx(0)
    },
    Wx = (xx, Hx, Ox) => {
      let rx = 6;
      const Kx = Hx.length + 3 >> 2,
        hx = Kx << 1,
        cx = Kx + hx;
      zx(xx.subarray(rx, rx += xx[0] | xx[1] << 8), Hx.subarray(0, Kx), Ox), zx(xx.subarray(rx, rx += xx[2] | xx[3] << 8), Hx.subarray(Kx, hx), Ox), zx(xx.subarray(rx, rx += xx[4] | xx[5] << 8), Hx.subarray(hx, cx), Ox), zx(xx.subarray(rx), Hx.subarray(cx), Ox)
    },
    Yx = (xx, Hx, Kx) => {
      let hx = Hx.b;
      const tx = xx[hx],
        Dx = tx >> 1 & 3;
      Hx.l = 1 & tx;
      const ox = tx >> 3 | xx[hx + 1] << 5 | xx[hx + 2] << 13,
        Ax = (hx += 3) + ox;
      if (1 == Dx) {
        if (hx >= xx.length) return;
        return Hx.b = hx + 1, Kx ? (Jx(Kx, xx[hx], Hx.y, Hx.y += ox), Kx) : Jx(new Ox(ox), xx[hx])
      }
      if (!(Ax > xx.length)) {
        if (0 == Dx) return Hx.b = Ax, Kx ? (Kx.set(xx.subarray(hx, Ax), Hx.y), Hx.y += ox, Kx) : cx(xx, hx, Ax);
        if (2 == Dx) {
          const tx = xx[hx],
            Dx = 3 & tx,
            ox = tx >> 2 & 3;
          let Yx = tx >> 4,
            Fx = 0,
            ux = 0;
          Dx < 2 ? 1 & ox ? Yx |= xx[++hx] << 4 | (2 & ox && xx[++hx] << 12) : Yx = tx >> 3 : (ux = ox, ox < 2 ? (Yx |= (63 & xx[++hx]) << 4, Fx = xx[hx] >> 6 | xx[++hx] << 2) : 2 == ox ? (Yx |= xx[++hx] << 4 | (3 & xx[++hx]) << 12, Fx = xx[hx] >> 2 | xx[++hx] << 6) : (Yx |= xx[++hx] << 4 | (63 & xx[++hx]) << 12, Fx = xx[hx] >> 6 | xx[++hx] << 2 | xx[++hx] << 10)), ++hx;
          let dx = Kx ? Kx.subarray(Hx.y, Hx.y + Hx.m) : new Ox(Hx.m),
            Gx = dx.length - Yx;
          if (Gx < 0 && Sx(0), 0 == Dx) dx.set(xx.subarray(hx, hx += Yx), Gx);
          else if (1 == Dx) Jx(dx, xx[hx++], Gx);
          else {
            let Kx = Hx.h;
            if (2 == Dx) {
              const cx = ((xx, Hx) => {
                let Kx = 0,
                  hx = -1;
                const cx = new Ox(292),
                  tx = xx[Hx],
                  Dx = cx.subarray(0, 256),
                  ox = cx.subarray(256, 268),
                  Ix = new rx(cx.buffer, 268);
                if (tx < 128) {
                  const [Ox, rx] = Xx(xx, Hx + 1, 6), Kx = Ox << 3, cx = xx[Hx += tx];
                  cx || Sx(0);
                  let Jx = 0,
                    ox = 0,
                    Ix = rx.b,
                    jx = Ix,
                    Nx = (++Hx << 3) - 8 + ix(cx);
                  for (; hx > 254 && Sx(0), Nx -= Ix, !(Nx < Kx);) {
                    let Hx = Nx >> 3;
                    if (Jx += (xx[Hx] | xx[Hx + 1] << 8) >> (7 & Nx) & (1 << Ix) - 1, Dx[++hx] = rx.s[Jx], Nx -= jx, Nx < Kx) break;
                    Hx = Nx >> 3, ox += (xx[Hx] | xx[Hx + 1] << 8) >> (7 & Nx) & (1 << jx) - 1, Dx[++hx] = rx.s[ox], Ix = rx.n[Jx], Jx = rx.t[Jx], jx = rx.n[ox], ox = rx.t[ox]
                  }++hx > 255 && Sx(0)
                } else {
                  for (hx = tx - 127; Kx < hx; Kx += 2) {
                    const Ox = xx[++Hx];
                    Dx[Kx] = Ox >> 4, Dx[Kx + 1] = 15 & Ox
                  }++Hx
                }
                let jx = 0;
                for (Kx = 0; Kx < hx; ++Kx) {
                  const xx = Dx[Kx];
                  xx > 11 && Sx(0), jx += xx && 1 << xx - 1
                }
                const Nx = ix(jx) + 1,
                  Ax = 1 << Nx,
                  fx = Ax - jx;
                for (fx & fx - 1 && Sx(0), Dx[hx++] = ix(fx) + 1, Kx = 0; Kx < hx; ++Kx) {
                  const xx = Dx[Kx];
                  ++ox[Dx[Kx] = xx && Nx + 1 - xx]
                }
                const Tx = new Ox(Ax << 1),
                  ax = Tx.subarray(0, Ax),
                  Px = Tx.subarray(Ax);
                for (Ix[Nx] = 0, Kx = Nx; Kx > 0; --Kx) {
                  const xx = Ix[Kx];
                  Jx(Px, Kx, xx, Ix[Kx - 1] = xx + ox[Kx] * (1 << Nx - Kx))
                }
                for (Ix[0] != Ax && Sx(0), Kx = 0; Kx < hx; ++Kx) {
                  const xx = Dx[Kx];
                  if (xx) {
                    const Hx = Ix[xx];
                    Jx(ax, Kx, Hx, Ix[xx] = Hx + (1 << Nx - xx))
                  }
                }
                return [Hx, {
                  n: Px,
                  b: Nx,
                  s: ax
                }]
              })(xx, hx);
              Fx += hx - (hx = cx[0]), Hx.h = Kx = cx[1]
            } else Kx || Sx(0);
            (ux ? Wx : zx)(xx.subarray(hx, hx += Fx), dx.subarray(Gx), Kx)
          }
          let bx = xx[hx++];
          if (bx) {
            255 == bx ? bx = 32512 + (xx[hx++] | xx[hx++] << 8) : bx > 127 && (bx = bx - 128 << 8 | xx[hx++]);
            const Jx = xx[hx++];
            3 & Jx && Sx(0);
            const tx = [jx, Nx, Ix];
            for (let Kx = 2; Kx > -1; --Kx) {
              const cx = Jx >> 2 + (Kx << 1) & 3;
              if (1 == cx) {
                const Hx = new Ox([0, 0, xx[hx++]]);
                tx[Kx] = {
                  s: Hx.subarray(2, 3),
                  n: Hx.subarray(0, 1),
                  t: new rx(Hx.buffer, 0, 1),
                  b: 0
                }
              } else 2 == cx ? [hx, tx[Kx]] = Xx(xx, hx, 9 - (1 & Kx)) : 3 == cx && (Hx.t || Sx(0), tx[Kx] = Hx.t[Kx])
            }
            const [Dx, ox, zx] = Hx.t = tx, Wx = xx[Ax - 1];
            Wx || Sx(0);
            let Yx = (Ax << 3) - 8 + ix(Wx) - zx.b,
              Fx = Yx >> 3,
              ux = 0,
              Mx = (xx[Fx] | xx[Fx + 1] << 8) >> (7 & Yx) & (1 << zx.b) - 1;
            Fx = (Yx -= ox.b) >> 3;
            let Qx = (xx[Fx] | xx[Fx + 1] << 8) >> (7 & Yx) & (1 << ox.b) - 1;
            Fx = (Yx -= Dx.b) >> 3;
            let mx = (xx[Fx] | xx[Fx + 1] << 8) >> (7 & Yx) & (1 << Dx.b) - 1;
            for (++bx; --bx;) {
              const Ox = zx.s[Mx],
                rx = zx.n[Mx],
                Kx = Dx.s[mx],
                hx = Dx.n[mx],
                cx = ox.s[Qx],
                Jx = ox.n[Qx];
              Fx = (Yx -= cx) >> 3;
              const tx = 1 << cx;
              let ix = tx + ((xx[Fx] | xx[Fx + 1] << 8 | xx[Fx + 2] << 16 | xx[Fx + 3] << 24) >>> (7 & Yx) & tx - 1);
              Fx = (Yx -= ax[Kx]) >> 3;
              let Xx = Px[Kx] + ((xx[Fx] | xx[Fx + 1] << 8 | xx[Fx + 2] << 16) >> (7 & Yx) & (1 << ax[Kx]) - 1);
              Fx = (Yx -= fx[Ox]) >> 3;
              const Ix = Tx[Ox] + ((xx[Fx] | xx[Fx + 1] << 8 | xx[Fx + 2] << 16) >> (7 & Yx) & (1 << fx[Ox]) - 1);
              if ((Yx < 0 || Gx + Ix > dx.length || ux + Ix + Xx > dx.length) && Sx(0), Fx = (Yx -= rx) >> 3, Mx = zx.t[Mx] + ((xx[Fx] | xx[Fx + 1] << 8) >> (7 & Yx) & (1 << rx) - 1), Fx = (Yx -= hx) >> 3, mx = Dx.t[mx] + ((xx[Fx] | xx[Fx + 1] << 8) >> (7 & Yx) & (1 << hx) - 1), Fx = (Yx -= Jx) >> 3, Qx = ox.t[Qx] + ((xx[Fx] | xx[Fx + 1] << 8) >> (7 & Yx) & (1 << Jx) - 1), ix > 3) Hx.o[2] = Hx.o[1], Hx.o[1] = Hx.o[0], Hx.o[0] = ix -= 3;
              else {
                const xx = ix - (0 != Ix);
                xx ? (ix = 3 == xx ? Hx.o[0] - 1 : Hx.o[xx], xx > 1 && (Hx.o[2] = Hx.o[1]), Hx.o[1] = Hx.o[0], Hx.o[0] = ix) : ix = Hx.o[0]
              }
              for (let xx = 0; xx < Ix; ++xx) dx[ux + xx] = dx[Gx + xx];
              ux += Ix, Gx += Ix;
              let jx = ux - ix;
              if (jx < 0) {
                let xx = -jx;
                const Ox = Hx.e + jx;
                Ox < 0 && Sx(4), xx > Xx && (xx = Xx);
                for (let rx = 0; rx < xx; ++rx) dx[ux + rx] = Hx.w[Ox + rx];
                ux += xx, Xx -= xx, jx = 0
              }
              for (let xx = 0; xx < Xx; ++xx) dx[ux + xx] = dx[jx + xx];
              ux += Xx
            }
            if (ux != Gx)
              for (; Gx < dx.length;) dx[ux++] = dx[Gx++];
            else ux = dx.length;
            Kx ? Hx.y += ux : dx = cx(dx, 0, ux)
          } else if (Kx) {
            if (Hx.y += Yx, Gx)
              for (let xx = 0; xx < Yx; ++xx) dx[xx] = dx[Gx + xx]
          } else Gx && (dx = cx(dx, Gx));
          return Hx.b = Ax, dx
        }
        Sx(2)
      }
    };
  class Fx {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    UJ = 0;
    needed = 18;
    size;
    constructor(xx) {
      this.size = xx
    }
    push(xx) {
      if (this.done) return;
      if (this.parts.push(xx), this.UJ += xx.length, this.UJ < this.needed) return;
      const Hx = ((xx, Hx) => {
        if (1 == xx.length) return xx[0];
        const rx = new Ox(Hx);
        for (let Ox = 0, Kx = 0; Ox < xx.length; ++Ox) {
          const Hx = xx[Ox];
          rx.set(Hx, Kx), Kx += Hx.length
        }
        return rx
      })(this.parts, this.UJ);
      let rx = this.st;
      if (!rx) {
        const xx = ox(Hx, new Ox(0));
        "number" != typeof xx && xx.u === this.size || Sx(0, `not a zstd frame of ${this.size} bytes`), rx = this.st = ox(Hx, 1), rx.e = 0, this.output = rx.w
      }
      for (;;) {
        const xx = Hx.length - rx.b;
        if (xx < 3) {
          this.needed = 3;
          break
        }
        const Ox = Hx[rx.b],
          Kx = Ox >> 1 & 3;
        3 == Kx && Sx(2);
        const hx = Ox >> 3 | Hx[rx.b + 1] << 5 | Hx[rx.b + 2] << 13;
        hx > rx.m && Sx(0), 0 == Kx && rx.y + hx > rx.u && Sx(0);
        const cx = 1 == Kx ? 4 : 3 + hx;
        if (xx < cx) {
          this.needed = cx;
          break
        }
        if (Yx(Hx, rx, rx.w) || Sx(5), rx.e = rx.y, (rx.y > rx.u || rx.l && rx.y != rx.u) && Sx(0), rx.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = rx.y;
      const Kx = Hx.subarray(rx.b);
      this.parts = Kx.length ? [Kx] : [], this.UJ = Kx.length, rx.b = 0
    }
  }
  class ux {
    post;
    href = "";
    Mo = null;
    given = 0;
    stopped = !1;
    constructor(xx) {
      this.post = xx
    }
    take(Hx) {
      if (!this.stopped) try {
        this.answer(Hx)
      } catch (Ox) {
        this.stop(Ox instanceof RangeError ? `out of memory decoding ${this.href}: ${xx(Ox)}` : `${this.href} did not decode: ${xx(Ox)}`)
      }
    }
    answer(xx) {
      if (null === this.Mo) {
        const [Hx, Ox] = xx;
        return this.href = Hx, void(this.Mo = new Fx(Ox))
      }
      if (null === xx) return void this.stop(`${this.href} ended before its module did`);
      const Hx = this.Mo;
      Hx.push(xx);
      const {
        output: Ox,
        decoded: rx
      } = Hx;
      if (null !== Ox && rx > this.given) {
        const xx = Ox.slice(this.given, rx).buffer;
        this.given = rx, this.post(xx, [xx])
      }
      Hx.done && this.stop(!0)
    }
    stop(xx) {
      this.stopped = !0, this.post(xx)
    }
  }
  const dx = globalThis.WorkerGlobalScope;
  if (void 0 !== dx && globalThis instanceof dx) {
    const xx = globalThis,
      Hx = new ux((function(Hx) {
        let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        xx.postMessage(Hx, Ox)
      }));
    xx.addEventListener("message", (xx => {
      let {
        data: Ox
      } = xx;
      Hx.take(Ox)
    }))
  }
})();