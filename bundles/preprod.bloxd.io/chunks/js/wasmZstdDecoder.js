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

  function xx(xx) {
    return xx instanceof Error ? xx.message : String(xx)
  }
  const Ex = ArrayBuffer,
    Hx = Uint8Array,
    Kx = Uint16Array,
    rx = Int16Array,
    vx = Int32Array,
    Bx = (xx, Ex, Kx) => {
      if (Hx.prototype.slice) return Hx.prototype.slice.call(xx, Ex, Kx);
      (null == Ex || Ex < 0) && (Ex = 0), (null == Kx || Kx > xx.length) && (Kx = xx.length);
      const rx = new Hx(Kx - Ex);
      return rx.set(xx.subarray(Ex, Kx)), rx
    },
    ox = (xx, Ex, Kx, rx) => {
      if (Hx.prototype.fill) return Hx.prototype.fill.call(xx, Ex, Kx, rx);
      for ((null == Kx || Kx < 0) && (Kx = 0), (null == rx || rx > xx.length) && (rx = xx.length); Kx < rx; ++Kx) xx[Kx] = Ex;
      return xx
    },
    fx = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    cx = (xx, Ex, Hx) => {
      const Kx = new Error(Ex || fx[xx]);
      if (Kx.code = xx, Error.captureStackTrace && Error.captureStackTrace(Kx, cx), !Hx) throw Kx;
      return Kx
    },
    Tx = (xx, Ex, Hx) => {
      let Kx = 0,
        rx = 0;
      for (; Kx < Hx; ++Kx) rx |= xx[Ex++] << (Kx << 3);
      return rx
    },
    px = (xx, Ex) => {
      const Kx = xx[0] | xx[1] << 8 | xx[2] << 16;
      if (3126568 == Kx && 253 == xx[3]) {
        const Kx = xx[4],
          rx = Kx >> 5 & 1,
          Bx = Kx >> 2 & 1,
          ox = 3 & Kx,
          fx = Kx >> 6;
        8 & Kx && cx(0);
        let px = 6 - rx;
        const hx = 3 == ox ? 4 : ox,
          Px = Tx(xx, px, hx);
        px += hx;
        const Zx = fx ? 1 << fx : rx,
          jx = Tx(xx, px, Zx) + (1 == fx && 256);
        let Yx = jx;
        if (!rx) {
          const Ex = 1 << 10 + (xx[5] >> 3);
          Yx = Ex + (Ex >> 3) * (7 & xx[5])
        }
        Yx > 2145386496 && cx(1);
        const Sx = new Hx((1 == Ex ? jx || Yx : Ex ? 0 : Yx) + 12);
        return Sx[0] = 1, Sx[4] = 4, Sx[8] = 8, {
          b: px + Zx,
          y: 0,
          l: 0,
          d: Px,
          w: Ex && 1 != Ex ? Ex : Sx.subarray(12),
          e: Yx,
          o: new vx(Sx.buffer, 0, 3),
          u: jx,
          c: Bx,
          m: Math.min(131072, Yx)
        }
      }
      if (25481893 == (Kx >> 4 | xx[3] << 20)) return 8 + (((rx = xx)[Bx = 4] | rx[Bx + 1] << 8 | rx[Bx + 2] << 16 | rx[Bx + 3] << 24) >>> 0);
      var rx, Bx;
      cx(0)
    },
    hx = xx => {
      let Ex = 0;
      for (; 1 << Ex <= xx; ++Ex);
      return Ex - 1
    },
    Px = (xx, vx, Bx) => {
      let ox = 4 + (vx << 3);
      const fx = 5 + (15 & xx[vx]);
      fx > Bx && cx(3);
      const Tx = 1 << fx;
      let px = Tx,
        Px = -1,
        Zx = -1,
        jx = -1,
        Yx = Tx;
      const Sx = new Ex(512 + (Tx << 2)),
        dx = new rx(Sx, 0, 256),
        Gx = new Kx(Sx, 0, 256),
        ux = new Kx(Sx, 512, Tx),
        ax = 512 + (Tx << 1),
        Rx = new Hx(Sx, ax, Tx),
        tx = new Hx(Sx, ax + Tx);
      for (; Px < 255 && px > 0;) {
        const Ex = hx(px + 1),
          Hx = ox >> 3,
          Kx = (1 << Ex + 1) - 1;
        let rx = (xx[Hx] | xx[Hx + 1] << 8 | xx[Hx + 2] << 16) >> (7 & ox) & Kx;
        const vx = (1 << Ex) - 1,
          Bx = Kx - px - 1,
          fx = rx & vx;
        if (fx < Bx ? (ox += Ex, rx = fx) : (ox += Ex + 1, rx > vx && (rx -= Bx)), dx[++Px] = --rx, -1 == rx ? (px += rx, Rx[--Yx] = Px) : px -= rx, !rx)
          do {
            const Ex = ox >> 3;
            Zx = (xx[Ex] | xx[Ex + 1] << 8) >> (7 & ox) & 3, ox += 2, Px += Zx
          } while (3 == Zx)
      }(Px > 255 || px) && cx(0);
      let Ax = 0;
      const bx = (Tx >> 1) + (Tx >> 3) + 3,
        Qx = Tx - 1;
      for (let Ex = 0; Ex <= Px; ++Ex) {
        const xx = dx[Ex];
        if (xx < 1) Gx[Ex] = -xx;
        else
          for (jx = 0; jx < xx; ++jx) {
            Rx[Ax] = Ex;
            do {
              Ax = Ax + bx & Qx
            } while (Ax >= Yx)
          }
      }
      for (Ax && cx(0), jx = 0; jx < Tx; ++jx) {
        const xx = Gx[Rx[jx]]++,
          Ex = tx[jx] = fx - hx(xx);
        ux[jx] = (xx << Ex) - Tx
      }
      return [ox + 7 >> 3, {
        b: fx,
        s: Rx,
        n: tx,
        t: ux
      }]
    },
    Zx = Px(new Hx([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    jx = Px(new Hx([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Yx = Px(new Hx([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Sx = (xx, Ex) => {
      const Hx = xx.length,
        Kx = new vx(Hx);
      for (let rx = 0; rx < Hx; ++rx) Kx[rx] = Ex, Ex += 1 << xx[rx];
      return Kx
    },
    dx = new Hx(new vx([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Gx = Sx(dx, 0),
    ux = new Hx(new vx([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    ax = Sx(ux, 3),
    Rx = (xx, Ex, Hx) => {
      const Kx = xx.length,
        rx = Ex.length,
        vx = xx[Kx - 1],
        Bx = (1 << Hx.b) - 1,
        ox = -Hx.b;
      vx || cx(0);
      let fx = 0,
        Tx = Hx.b,
        px = (Kx << 3) - 8 + hx(vx) - Tx,
        Px = -1;
      for (; px > ox && Px < rx;) {
        const Kx = px >> 3;
        fx = (fx << Tx | (xx[Kx] | xx[Kx + 1] << 8 | xx[Kx + 2] << 16) >> (7 & px)) & Bx, Ex[++Px] = Hx.s[fx], px -= Tx = Hx.n[fx]
      }
      px == ox && Px + 1 == rx || cx(0)
    },
    tx = (xx, Ex, Hx) => {
      let Kx = 6;
      const rx = Ex.length + 3 >> 2,
        vx = rx << 1,
        Bx = rx + vx;
      Rx(xx.subarray(Kx, Kx += xx[0] | xx[1] << 8), Ex.subarray(0, rx), Hx), Rx(xx.subarray(Kx, Kx += xx[2] | xx[3] << 8), Ex.subarray(rx, vx), Hx), Rx(xx.subarray(Kx, Kx += xx[4] | xx[5] << 8), Ex.subarray(vx, Bx), Hx), Rx(xx.subarray(Kx), Ex.subarray(Bx), Hx)
    },
    Ax = (xx, Ex, rx) => {
      let vx = Ex.b;
      const fx = xx[vx],
        Tx = fx >> 1 & 3;
      Ex.l = 1 & fx;
      const px = fx >> 3 | xx[vx + 1] << 5 | xx[vx + 2] << 13,
        Sx = (vx += 3) + px;
      if (1 == Tx) {
        if (vx >= xx.length) return;
        return Ex.b = vx + 1, rx ? (ox(rx, xx[vx], Ex.y, Ex.y += px), rx) : ox(new Hx(px), xx[vx])
      }
      if (!(Sx > xx.length)) {
        if (0 == Tx) return Ex.b = Sx, rx ? (rx.set(xx.subarray(vx, Sx), Ex.y), Ex.y += px, rx) : Bx(xx, vx, Sx);
        if (2 == Tx) {
          const fx = xx[vx],
            Tx = 3 & fx,
            px = fx >> 2 & 3;
          let Ax = fx >> 4,
            bx = 0,
            Qx = 0;
          Tx < 2 ? 1 & px ? Ax |= xx[++vx] << 4 | (2 & px && xx[++vx] << 12) : Ax = fx >> 3 : (Qx = px, px < 2 ? (Ax |= (63 & xx[++vx]) << 4, bx = xx[vx] >> 6 | xx[++vx] << 2) : 2 == px ? (Ax |= xx[++vx] << 4 | (3 & xx[++vx]) << 12, bx = xx[vx] >> 2 | xx[++vx] << 6) : (Ax |= xx[++vx] << 4 | (63 & xx[++vx]) << 12, bx = xx[vx] >> 6 | xx[++vx] << 2 | xx[++vx] << 10)), ++vx;
          let nx = rx ? rx.subarray(Ex.y, Ex.y + Ex.m) : new Hx(Ex.m),
            wx = nx.length - Ax;
          if (wx < 0 && cx(0), 0 == Tx) nx.set(xx.subarray(vx, vx += Ax), wx);
          else if (1 == Tx) ox(nx, xx[vx++], wx);
          else {
            let rx = Ex.h;
            if (2 == Tx) {
              const Bx = ((xx, Ex) => {
                let rx = 0,
                  vx = -1;
                const Bx = new Hx(292),
                  fx = xx[Ex],
                  Tx = Bx.subarray(0, 256),
                  px = Bx.subarray(256, 268),
                  Zx = new Kx(Bx.buffer, 268);
                if (fx < 128) {
                  const [Hx, Kx] = Px(xx, Ex + 1, 6), rx = Hx << 3, Bx = xx[Ex += fx];
                  Bx || cx(0);
                  let ox = 0,
                    px = 0,
                    Zx = Kx.b,
                    jx = Zx,
                    Yx = (++Ex << 3) - 8 + hx(Bx);
                  for (; vx > 254 && cx(0), Yx -= Zx, !(Yx < rx);) {
                    let Ex = Yx >> 3;
                    if (ox += (xx[Ex] | xx[Ex + 1] << 8) >> (7 & Yx) & (1 << Zx) - 1, Tx[++vx] = Kx.s[ox], Yx -= jx, Yx < rx) break;
                    Ex = Yx >> 3, px += (xx[Ex] | xx[Ex + 1] << 8) >> (7 & Yx) & (1 << jx) - 1, Tx[++vx] = Kx.s[px], Zx = Kx.n[ox], ox = Kx.t[ox], jx = Kx.n[px], px = Kx.t[px]
                  }++vx > 255 && cx(0)
                } else {
                  for (vx = fx - 127; rx < vx; rx += 2) {
                    const Hx = xx[++Ex];
                    Tx[rx] = Hx >> 4, Tx[rx + 1] = 15 & Hx
                  }++Ex
                }
                let jx = 0;
                for (rx = 0; rx < vx; ++rx) {
                  const xx = Tx[rx];
                  xx > 11 && cx(0), jx += xx && 1 << xx - 1
                }
                const Yx = hx(jx) + 1,
                  Sx = 1 << Yx,
                  dx = Sx - jx;
                for (dx & dx - 1 && cx(0), Tx[vx++] = hx(dx) + 1, rx = 0; rx < vx; ++rx) {
                  const xx = Tx[rx];
                  ++px[Tx[rx] = xx && Yx + 1 - xx]
                }
                const Gx = new Hx(Sx << 1),
                  ux = Gx.subarray(0, Sx),
                  ax = Gx.subarray(Sx);
                for (Zx[Yx] = 0, rx = Yx; rx > 0; --rx) {
                  const xx = Zx[rx];
                  ox(ax, rx, xx, Zx[rx - 1] = xx + px[rx] * (1 << Yx - rx))
                }
                for (Zx[0] != Sx && cx(0), rx = 0; rx < vx; ++rx) {
                  const xx = Tx[rx];
                  if (xx) {
                    const Ex = Zx[xx];
                    ox(ux, rx, Ex, Zx[xx] = Ex + (1 << Yx - xx))
                  }
                }
                return [Ex, {
                  n: ax,
                  b: Yx,
                  s: ux
                }]
              })(xx, vx);
              bx += vx - (vx = Bx[0]), Ex.h = rx = Bx[1]
            } else rx || cx(0);
            (Qx ? tx : Rx)(xx.subarray(vx, vx += bx), nx.subarray(wx), rx)
          }
          let Dx = xx[vx++];
          if (Dx) {
            255 == Dx ? Dx = 32512 + (xx[vx++] | xx[vx++] << 8) : Dx > 127 && (Dx = Dx - 128 << 8 | xx[vx++]);
            const ox = xx[vx++];
            3 & ox && cx(0);
            const fx = [jx, Yx, Zx];
            for (let rx = 2; rx > -1; --rx) {
              const Bx = ox >> 2 + (rx << 1) & 3;
              if (1 == Bx) {
                const Ex = new Hx([0, 0, xx[vx++]]);
                fx[rx] = {
                  s: Ex.subarray(2, 3),
                  n: Ex.subarray(0, 1),
                  t: new Kx(Ex.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Bx ? [vx, fx[rx]] = Px(xx, vx, 9 - (1 & rx)) : 3 == Bx && (Ex.t || cx(0), fx[rx] = Ex.t[rx])
            }
            const [Tx, px, Rx] = Ex.t = fx, tx = xx[Sx - 1];
            tx || cx(0);
            let Ax = (Sx << 3) - 8 + hx(tx) - Rx.b,
              bx = Ax >> 3,
              Qx = 0,
              Fx = (xx[bx] | xx[bx + 1] << 8) >> (7 & Ax) & (1 << Rx.b) - 1;
            bx = (Ax -= px.b) >> 3;
            let Xx = (xx[bx] | xx[bx + 1] << 8) >> (7 & Ax) & (1 << px.b) - 1;
            bx = (Ax -= Tx.b) >> 3;
            let qx = (xx[bx] | xx[bx + 1] << 8) >> (7 & Ax) & (1 << Tx.b) - 1;
            for (++Dx; --Dx;) {
              const Hx = Rx.s[Fx],
                Kx = Rx.n[Fx],
                rx = Tx.s[qx],
                vx = Tx.n[qx],
                Bx = px.s[Xx],
                ox = px.n[Xx];
              bx = (Ax -= Bx) >> 3;
              const fx = 1 << Bx;
              let hx = fx + ((xx[bx] | xx[bx + 1] << 8 | xx[bx + 2] << 16 | xx[bx + 3] << 24) >>> (7 & Ax) & fx - 1);
              bx = (Ax -= ux[rx]) >> 3;
              let Px = ax[rx] + ((xx[bx] | xx[bx + 1] << 8 | xx[bx + 2] << 16) >> (7 & Ax) & (1 << ux[rx]) - 1);
              bx = (Ax -= dx[Hx]) >> 3;
              const Zx = Gx[Hx] + ((xx[bx] | xx[bx + 1] << 8 | xx[bx + 2] << 16) >> (7 & Ax) & (1 << dx[Hx]) - 1);
              if ((Ax < 0 || wx + Zx > nx.length || Qx + Zx + Px > nx.length) && cx(0), bx = (Ax -= Kx) >> 3, Fx = Rx.t[Fx] + ((xx[bx] | xx[bx + 1] << 8) >> (7 & Ax) & (1 << Kx) - 1), bx = (Ax -= vx) >> 3, qx = Tx.t[qx] + ((xx[bx] | xx[bx + 1] << 8) >> (7 & Ax) & (1 << vx) - 1), bx = (Ax -= ox) >> 3, Xx = px.t[Xx] + ((xx[bx] | xx[bx + 1] << 8) >> (7 & Ax) & (1 << ox) - 1), hx > 3) Ex.o[2] = Ex.o[1], Ex.o[1] = Ex.o[0], Ex.o[0] = hx -= 3;
              else {
                const xx = hx - (0 != Zx);
                xx ? (hx = 3 == xx ? Ex.o[0] - 1 : Ex.o[xx], xx > 1 && (Ex.o[2] = Ex.o[1]), Ex.o[1] = Ex.o[0], Ex.o[0] = hx) : hx = Ex.o[0]
              }
              for (let xx = 0; xx < Zx; ++xx) nx[Qx + xx] = nx[wx + xx];
              Qx += Zx, wx += Zx;
              let jx = Qx - hx;
              if (jx < 0) {
                let xx = -jx;
                const Hx = Ex.e + jx;
                Hx < 0 && cx(4), xx > Px && (xx = Px);
                for (let Kx = 0; Kx < xx; ++Kx) nx[Qx + Kx] = Ex.w[Hx + Kx];
                Qx += xx, Px -= xx, jx = 0
              }
              for (let xx = 0; xx < Px; ++xx) nx[Qx + xx] = nx[jx + xx];
              Qx += Px
            }
            if (Qx != wx)
              for (; wx < nx.length;) nx[Qx++] = nx[wx++];
            else Qx = nx.length;
            rx ? Ex.y += Qx : nx = Bx(nx, 0, Qx)
          } else if (rx) {
            if (Ex.y += Ax, wx)
              for (let xx = 0; xx < Ax; ++xx) nx[xx] = nx[wx + xx]
          } else wx && (nx = Bx(nx, wx));
          return Ex.b = Sx, nx
        }
        cx(2)
      }
    };
  class bx {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(xx) {
      this.size = xx
    }
    push(xx) {
      if (this.done) return;
      if (this.parts.push(xx), this.held += xx.length, this.held < this.needed) return;
      const Ex = ((xx, Ex) => {
        if (1 == xx.length) return xx[0];
        const Kx = new Hx(Ex);
        for (let Hx = 0, rx = 0; Hx < xx.length; ++Hx) {
          const Ex = xx[Hx];
          Kx.set(Ex, rx), rx += Ex.length
        }
        return Kx
      })(this.parts, this.held);
      let Kx = this.st;
      if (!Kx) {
        const xx = px(Ex, new Hx(0));
        "number" != typeof xx && xx.u === this.size || cx(0, `not a zstd frame of ${this.size} bytes`), Kx = this.st = px(Ex, 1), Kx.e = 0, this.output = Kx.w
      }
      for (;;) {
        const xx = Ex.length - Kx.b;
        if (xx < 3) {
          this.needed = 3;
          break
        }
        const Hx = Ex[Kx.b],
          rx = Hx >> 1 & 3;
        3 == rx && cx(2);
        const vx = Hx >> 3 | Ex[Kx.b + 1] << 5 | Ex[Kx.b + 2] << 13;
        vx > Kx.m && cx(0), 0 == rx && Kx.y + vx > Kx.u && cx(0);
        const Bx = 1 == rx ? 4 : 3 + vx;
        if (xx < Bx) {
          this.needed = Bx;
          break
        }
        if (Ax(Ex, Kx, Kx.w) || cx(5), Kx.e = Kx.y, (Kx.y > Kx.u || Kx.l && Kx.y != Kx.u) && cx(0), Kx.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Kx.y;
      const rx = Ex.subarray(Kx.b);
      this.parts = rx.length ? [rx] : [], this.held = rx.length, Kx.b = 0
    }
  }
  class Qx {
    post;
    href = "";
    Fp = null;
    given = 0;
    stopped = !1;
    constructor(xx) {
      this.post = xx
    }
    take(Ex) {
      if (!this.stopped) try {
        this.answer(Ex)
      } catch (Hx) {
        this.stop(Hx instanceof RangeError ? `out of memory decoding ${this.href}: ${xx(Hx)}` : `${this.href} did not decode: ${xx(Hx)}`)
      }
    }
    answer(xx) {
      if (null === this.Fp) {
        const [Ex, Hx] = xx;
        return this.href = Ex, void(this.Fp = new bx(Hx))
      }
      if (null === xx) return void this.stop(`${this.href} ended before its module did`);
      const Ex = this.Fp;
      Ex.push(xx);
      const {
        output: Hx,
        decoded: Kx
      } = Ex;
      if (null !== Hx && Kx > this.given) {
        const xx = Hx.slice(this.given, Kx).buffer;
        this.given = Kx, this.post(xx, [xx])
      }
      Ex.done && this.stop(!0)
    }
    stop(xx) {
      this.stopped = !0, this.post(xx)
    }
  }
  const nx = globalThis.WorkerGlobalScope;
  if (void 0 !== nx && globalThis instanceof nx) {
    const xx = globalThis,
      Ex = new Qx((function(Ex) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        xx.postMessage(Ex, Hx)
      }));
    xx.addEventListener("message", (xx => {
      let {
        data: Hx
      } = xx;
      Ex.take(Hx)
    }))
  }
})();