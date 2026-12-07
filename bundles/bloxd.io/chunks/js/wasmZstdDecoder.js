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

  function xx(xx) {
    return xx instanceof Error ? xx.message : String(xx)
  }
  const px = ArrayBuffer,
    gx = Uint8Array,
    Zx = Uint16Array,
    Px = Int16Array,
    Ux = Int32Array,
    bx = (xx, px, Zx) => {
      if (gx.prototype.slice) return gx.prototype.slice.call(xx, px, Zx);
      (null == px || px < 0) && (px = 0), (null == Zx || Zx > xx.length) && (Zx = xx.length);
      const Px = new gx(Zx - px);
      return Px.set(xx.subarray(px, Zx)), Px
    },
    Fx = (xx, px, Zx, Px) => {
      if (gx.prototype.fill) return gx.prototype.fill.call(xx, px, Zx, Px);
      for ((null == Zx || Zx < 0) && (Zx = 0), (null == Px || Px > xx.length) && (Px = xx.length); Zx < Px; ++Zx) xx[Zx] = px;
      return xx
    },
    fx = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    zx = (xx, px, gx) => {
      const Zx = new Error(px || fx[xx]);
      if (Zx.code = xx, Error.captureStackTrace && Error.captureStackTrace(Zx, zx), !gx) throw Zx;
      return Zx
    },
    kx = (xx, px, gx) => {
      let Zx = 0,
        Px = 0;
      for (; Zx < gx; ++Zx) Px |= xx[px++] << (Zx << 3);
      return Px
    },
    sx = (xx, px) => {
      const Zx = xx[0] | xx[1] << 8 | xx[2] << 16;
      if (3126568 == Zx && 253 == xx[3]) {
        const Zx = xx[4],
          Px = Zx >> 5 & 1,
          bx = Zx >> 2 & 1,
          Fx = 3 & Zx,
          fx = Zx >> 6;
        8 & Zx && zx(0);
        let sx = 6 - Px;
        const ax = 3 == Fx ? 4 : Fx,
          wx = kx(xx, sx, ax);
        sx += ax;
        const Nx = fx ? 1 << fx : Px,
          lx = kx(xx, sx, Nx) + (1 == fx && 256);
        let Ix = lx;
        if (!Px) {
          const px = 1 << 10 + (xx[5] >> 3);
          Ix = px + (px >> 3) * (7 & xx[5])
        }
        Ix > 2145386496 && zx(1);
        const cx = new gx((1 == px ? lx || Ix : px ? 0 : Ix) + 12);
        return cx[0] = 1, cx[4] = 4, cx[8] = 8, {
          b: sx + Nx,
          y: 0,
          l: 0,
          d: wx,
          w: px && 1 != px ? px : cx.subarray(12),
          e: Ix,
          o: new Ux(cx.buffer, 0, 3),
          u: lx,
          c: bx,
          m: Math.min(131072, Ix)
        }
      }
      if (25481893 == (Zx >> 4 | xx[3] << 20)) return 8 + (((Px = xx)[bx = 4] | Px[bx + 1] << 8 | Px[bx + 2] << 16 | Px[bx + 3] << 24) >>> 0);
      var Px, bx;
      zx(0)
    },
    ax = xx => {
      let px = 0;
      for (; 1 << px <= xx; ++px);
      return px - 1
    },
    wx = (xx, Ux, bx) => {
      let Fx = 4 + (Ux << 3);
      const fx = 5 + (15 & xx[Ux]);
      fx > bx && zx(3);
      const kx = 1 << fx;
      let sx = kx,
        wx = -1,
        Nx = -1,
        lx = -1,
        Ix = kx;
      const cx = new px(512 + (kx << 2)),
        vx = new Px(cx, 0, 256),
        dx = new Zx(cx, 0, 256),
        Yx = new Zx(cx, 512, kx),
        qx = 512 + (kx << 1),
        hx = new gx(cx, qx, kx),
        nx = new gx(cx, qx + kx);
      for (; wx < 255 && sx > 0;) {
        const px = ax(sx + 1),
          gx = Fx >> 3,
          Zx = (1 << px + 1) - 1;
        let Px = (xx[gx] | xx[gx + 1] << 8 | xx[gx + 2] << 16) >> (7 & Fx) & Zx;
        const Ux = (1 << px) - 1,
          bx = Zx - sx - 1,
          fx = Px & Ux;
        if (fx < bx ? (Fx += px, Px = fx) : (Fx += px + 1, Px > Ux && (Px -= bx)), vx[++wx] = --Px, -1 == Px ? (sx += Px, hx[--Ix] = wx) : sx -= Px, !Px)
          do {
            const px = Fx >> 3;
            Nx = (xx[px] | xx[px + 1] << 8) >> (7 & Fx) & 3, Fx += 2, wx += Nx
          } while (3 == Nx)
      }(wx > 255 || sx) && zx(0);
      let ox = 0;
      const Lx = (kx >> 1) + (kx >> 3) + 3,
        Tx = kx - 1;
      for (let px = 0; px <= wx; ++px) {
        const xx = vx[px];
        if (xx < 1) dx[px] = -xx;
        else
          for (lx = 0; lx < xx; ++lx) {
            hx[ox] = px;
            do {
              ox = ox + Lx & Tx
            } while (ox >= Ix)
          }
      }
      for (ox && zx(0), lx = 0; lx < kx; ++lx) {
        const xx = dx[hx[lx]]++,
          px = nx[lx] = fx - ax(xx);
        Yx[lx] = (xx << px) - kx
      }
      return [Fx + 7 >> 3, {
        b: fx,
        s: hx,
        n: nx,
        t: Yx
      }]
    },
    Nx = wx(new gx([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    lx = wx(new gx([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Ix = wx(new gx([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    cx = (xx, px) => {
      const gx = xx.length,
        Zx = new Ux(gx);
      for (let Px = 0; Px < gx; ++Px) Zx[Px] = px, px += 1 << xx[Px];
      return Zx
    },
    vx = new gx(new Ux([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    dx = cx(vx, 0),
    Yx = new gx(new Ux([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    qx = cx(Yx, 3),
    hx = (xx, px, gx) => {
      const Zx = xx.length,
        Px = px.length,
        Ux = xx[Zx - 1],
        bx = (1 << gx.b) - 1,
        Fx = -gx.b;
      Ux || zx(0);
      let fx = 0,
        kx = gx.b,
        sx = (Zx << 3) - 8 + ax(Ux) - kx,
        wx = -1;
      for (; sx > Fx && wx < Px;) {
        const Zx = sx >> 3;
        fx = (fx << kx | (xx[Zx] | xx[Zx + 1] << 8 | xx[Zx + 2] << 16) >> (7 & sx)) & bx, px[++wx] = gx.s[fx], sx -= kx = gx.n[fx]
      }
      sx == Fx && wx + 1 == Px || zx(0)
    },
    nx = (xx, px, gx) => {
      let Zx = 6;
      const Px = px.length + 3 >> 2,
        Ux = Px << 1,
        bx = Px + Ux;
      hx(xx.subarray(Zx, Zx += xx[0] | xx[1] << 8), px.subarray(0, Px), gx), hx(xx.subarray(Zx, Zx += xx[2] | xx[3] << 8), px.subarray(Px, Ux), gx), hx(xx.subarray(Zx, Zx += xx[4] | xx[5] << 8), px.subarray(Ux, bx), gx), hx(xx.subarray(Zx), px.subarray(bx), gx)
    },
    ox = (xx, px, Px) => {
      let Ux = px.b;
      const fx = xx[Ux],
        kx = fx >> 1 & 3;
      px.l = 1 & fx;
      const sx = fx >> 3 | xx[Ux + 1] << 5 | xx[Ux + 2] << 13,
        cx = (Ux += 3) + sx;
      if (1 == kx) {
        if (Ux >= xx.length) return;
        return px.b = Ux + 1, Px ? (Fx(Px, xx[Ux], px.y, px.y += sx), Px) : Fx(new gx(sx), xx[Ux])
      }
      if (!(cx > xx.length)) {
        if (0 == kx) return px.b = cx, Px ? (Px.set(xx.subarray(Ux, cx), px.y), px.y += sx, Px) : bx(xx, Ux, cx);
        if (2 == kx) {
          const fx = xx[Ux],
            kx = 3 & fx,
            sx = fx >> 2 & 3;
          let ox = fx >> 4,
            Lx = 0,
            Tx = 0;
          kx < 2 ? 1 & sx ? ox |= xx[++Ux] << 4 | (2 & sx && xx[++Ux] << 12) : ox = fx >> 3 : (Tx = sx, sx < 2 ? (ox |= (63 & xx[++Ux]) << 4, Lx = xx[Ux] >> 6 | xx[++Ux] << 2) : 2 == sx ? (ox |= xx[++Ux] << 4 | (3 & xx[++Ux]) << 12, Lx = xx[Ux] >> 2 | xx[++Ux] << 6) : (ox |= xx[++Ux] << 4 | (63 & xx[++Ux]) << 12, Lx = xx[Ux] >> 6 | xx[++Ux] << 2 | xx[++Ux] << 10)), ++Ux;
          let Cx = Px ? Px.subarray(px.y, px.y + px.m) : new gx(px.m),
            Hx = Cx.length - ox;
          if (Hx < 0 && zx(0), 0 == kx) Cx.set(xx.subarray(Ux, Ux += ox), Hx);
          else if (1 == kx) Fx(Cx, xx[Ux++], Hx);
          else {
            let Px = px.h;
            if (2 == kx) {
              const bx = ((xx, px) => {
                let Px = 0,
                  Ux = -1;
                const bx = new gx(292),
                  fx = xx[px],
                  kx = bx.subarray(0, 256),
                  sx = bx.subarray(256, 268),
                  Nx = new Zx(bx.buffer, 268);
                if (fx < 128) {
                  const [gx, Zx] = wx(xx, px + 1, 6), Px = gx << 3, bx = xx[px += fx];
                  bx || zx(0);
                  let Fx = 0,
                    sx = 0,
                    Nx = Zx.b,
                    lx = Nx,
                    Ix = (++px << 3) - 8 + ax(bx);
                  for (; Ux > 254 && zx(0), Ix -= Nx, !(Ix < Px);) {
                    let px = Ix >> 3;
                    if (Fx += (xx[px] | xx[px + 1] << 8) >> (7 & Ix) & (1 << Nx) - 1, kx[++Ux] = Zx.s[Fx], Ix -= lx, Ix < Px) break;
                    px = Ix >> 3, sx += (xx[px] | xx[px + 1] << 8) >> (7 & Ix) & (1 << lx) - 1, kx[++Ux] = Zx.s[sx], Nx = Zx.n[Fx], Fx = Zx.t[Fx], lx = Zx.n[sx], sx = Zx.t[sx]
                  }++Ux > 255 && zx(0)
                } else {
                  for (Ux = fx - 127; Px < Ux; Px += 2) {
                    const gx = xx[++px];
                    kx[Px] = gx >> 4, kx[Px + 1] = 15 & gx
                  }++px
                }
                let lx = 0;
                for (Px = 0; Px < Ux; ++Px) {
                  const xx = kx[Px];
                  xx > 11 && zx(0), lx += xx && 1 << xx - 1
                }
                const Ix = ax(lx) + 1,
                  cx = 1 << Ix,
                  vx = cx - lx;
                for (vx & vx - 1 && zx(0), kx[Ux++] = ax(vx) + 1, Px = 0; Px < Ux; ++Px) {
                  const xx = kx[Px];
                  ++sx[kx[Px] = xx && Ix + 1 - xx]
                }
                const dx = new gx(cx << 1),
                  Yx = dx.subarray(0, cx),
                  qx = dx.subarray(cx);
                for (Nx[Ix] = 0, Px = Ix; Px > 0; --Px) {
                  const xx = Nx[Px];
                  Fx(qx, Px, xx, Nx[Px - 1] = xx + sx[Px] * (1 << Ix - Px))
                }
                for (Nx[0] != cx && zx(0), Px = 0; Px < Ux; ++Px) {
                  const xx = kx[Px];
                  if (xx) {
                    const px = Nx[xx];
                    Fx(Yx, Px, px, Nx[xx] = px + (1 << Ix - xx))
                  }
                }
                return [px, {
                  n: qx,
                  b: Ix,
                  s: Yx
                }]
              })(xx, Ux);
              Lx += Ux - (Ux = bx[0]), px.h = Px = bx[1]
            } else Px || zx(0);
            (Tx ? nx : hx)(xx.subarray(Ux, Ux += Lx), Cx.subarray(Hx), Px)
          }
          let Bx = xx[Ux++];
          if (Bx) {
            255 == Bx ? Bx = 32512 + (xx[Ux++] | xx[Ux++] << 8) : Bx > 127 && (Bx = Bx - 128 << 8 | xx[Ux++]);
            const Fx = xx[Ux++];
            3 & Fx && zx(0);
            const fx = [lx, Ix, Nx];
            for (let Px = 2; Px > -1; --Px) {
              const bx = Fx >> 2 + (Px << 1) & 3;
              if (1 == bx) {
                const px = new gx([0, 0, xx[Ux++]]);
                fx[Px] = {
                  s: px.subarray(2, 3),
                  n: px.subarray(0, 1),
                  t: new Zx(px.buffer, 0, 1),
                  b: 0
                }
              } else 2 == bx ? [Ux, fx[Px]] = wx(xx, Ux, 9 - (1 & Px)) : 3 == bx && (px.t || zx(0), fx[Px] = px.t[Px])
            }
            const [kx, sx, hx] = px.t = fx, nx = xx[cx - 1];
            nx || zx(0);
            let ox = (cx << 3) - 8 + ax(nx) - hx.b,
              Lx = ox >> 3,
              Tx = 0,
              ex = (xx[Lx] | xx[Lx + 1] << 8) >> (7 & ox) & (1 << hx.b) - 1;
            Lx = (ox -= sx.b) >> 3;
            let Xx = (xx[Lx] | xx[Lx + 1] << 8) >> (7 & ox) & (1 << sx.b) - 1;
            Lx = (ox -= kx.b) >> 3;
            let yx = (xx[Lx] | xx[Lx + 1] << 8) >> (7 & ox) & (1 << kx.b) - 1;
            for (++Bx; --Bx;) {
              const gx = hx.s[ex],
                Zx = hx.n[ex],
                Px = kx.s[yx],
                Ux = kx.n[yx],
                bx = sx.s[Xx],
                Fx = sx.n[Xx];
              Lx = (ox -= bx) >> 3;
              const fx = 1 << bx;
              let ax = fx + ((xx[Lx] | xx[Lx + 1] << 8 | xx[Lx + 2] << 16 | xx[Lx + 3] << 24) >>> (7 & ox) & fx - 1);
              Lx = (ox -= Yx[Px]) >> 3;
              let wx = qx[Px] + ((xx[Lx] | xx[Lx + 1] << 8 | xx[Lx + 2] << 16) >> (7 & ox) & (1 << Yx[Px]) - 1);
              Lx = (ox -= vx[gx]) >> 3;
              const Nx = dx[gx] + ((xx[Lx] | xx[Lx + 1] << 8 | xx[Lx + 2] << 16) >> (7 & ox) & (1 << vx[gx]) - 1);
              if ((ox < 0 || Hx + Nx > Cx.length || Tx + Nx + wx > Cx.length) && zx(0), Lx = (ox -= Zx) >> 3, ex = hx.t[ex] + ((xx[Lx] | xx[Lx + 1] << 8) >> (7 & ox) & (1 << Zx) - 1), Lx = (ox -= Ux) >> 3, yx = kx.t[yx] + ((xx[Lx] | xx[Lx + 1] << 8) >> (7 & ox) & (1 << Ux) - 1), Lx = (ox -= Fx) >> 3, Xx = sx.t[Xx] + ((xx[Lx] | xx[Lx + 1] << 8) >> (7 & ox) & (1 << Fx) - 1), ax > 3) px.o[2] = px.o[1], px.o[1] = px.o[0], px.o[0] = ax -= 3;
              else {
                const xx = ax - (0 != Nx);
                xx ? (ax = 3 == xx ? px.o[0] - 1 : px.o[xx], xx > 1 && (px.o[2] = px.o[1]), px.o[1] = px.o[0], px.o[0] = ax) : ax = px.o[0]
              }
              for (let xx = 0; xx < Nx; ++xx) Cx[Tx + xx] = Cx[Hx + xx];
              Tx += Nx, Hx += Nx;
              let lx = Tx - ax;
              if (lx < 0) {
                let xx = -lx;
                const gx = px.e + lx;
                gx < 0 && zx(4), xx > wx && (xx = wx);
                for (let Zx = 0; Zx < xx; ++Zx) Cx[Tx + Zx] = px.w[gx + Zx];
                Tx += xx, wx -= xx, lx = 0
              }
              for (let xx = 0; xx < wx; ++xx) Cx[Tx + xx] = Cx[lx + xx];
              Tx += wx
            }
            if (Tx != Hx)
              for (; Hx < Cx.length;) Cx[Tx++] = Cx[Hx++];
            else Tx = Cx.length;
            Px ? px.y += Tx : Cx = bx(Cx, 0, Tx)
          } else if (Px) {
            if (px.y += ox, Hx)
              for (let xx = 0; xx < ox; ++xx) Cx[xx] = Cx[Hx + xx]
          } else Hx && (Cx = bx(Cx, Hx));
          return px.b = cx, Cx
        }
        zx(2)
      }
    };
  class Lx {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    vk = 0;
    needed = 18;
    size;
    constructor(xx) {
      this.size = xx
    }
    push(xx) {
      if (this.done) return;
      if (this.parts.push(xx), this.vk += xx.length, this.vk < this.needed) return;
      const px = ((xx, px) => {
        if (1 == xx.length) return xx[0];
        const Zx = new gx(px);
        for (let gx = 0, Px = 0; gx < xx.length; ++gx) {
          const px = xx[gx];
          Zx.set(px, Px), Px += px.length
        }
        return Zx
      })(this.parts, this.vk);
      let Zx = this.st;
      if (!Zx) {
        const xx = sx(px, new gx(0));
        "number" != typeof xx && xx.u === this.size || zx(0, `not a zstd frame of ${this.size} bytes`), Zx = this.st = sx(px, 1), Zx.e = 0, this.output = Zx.w
      }
      for (;;) {
        const xx = px.length - Zx.b;
        if (xx < 3) {
          this.needed = 3;
          break
        }
        const gx = px[Zx.b],
          Px = gx >> 1 & 3;
        3 == Px && zx(2);
        const Ux = gx >> 3 | px[Zx.b + 1] << 5 | px[Zx.b + 2] << 13;
        Ux > Zx.m && zx(0), 0 == Px && Zx.y + Ux > Zx.u && zx(0);
        const bx = 1 == Px ? 4 : 3 + Ux;
        if (xx < bx) {
          this.needed = bx;
          break
        }
        if (ox(px, Zx, Zx.w) || zx(5), Zx.e = Zx.y, (Zx.y > Zx.u || Zx.l && Zx.y != Zx.u) && zx(0), Zx.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Zx.y;
      const Px = px.subarray(Zx.b);
      this.parts = Px.length ? [Px] : [], this.vk = Px.length, Zx.b = 0
    }
  }
  class Tx {
    post;
    href = "";
    zs = null;
    given = 0;
    stopped = !1;
    constructor(xx) {
      this.post = xx
    }
    take(px) {
      if (!this.stopped) try {
        this.answer(px)
      } catch (gx) {
        this.stop(gx instanceof RangeError ? `out of memory decoding ${this.href}: ${xx(gx)}` : `${this.href} did not decode: ${xx(gx)}`)
      }
    }
    answer(xx) {
      if (null === this.zs) {
        const [px, gx] = xx;
        return this.href = px, void(this.zs = new Lx(gx))
      }
      if (null === xx) return void this.stop(`${this.href} ended before its module did`);
      const px = this.zs;
      px.push(xx);
      const {
        output: gx,
        decoded: Zx
      } = px;
      if (null !== gx && Zx > this.given) {
        const xx = gx.slice(this.given, Zx).buffer;
        this.given = Zx, this.post(xx, [xx])
      }
      px.done && this.stop(!0)
    }
    stop(xx) {
      this.stopped = !0, this.post(xx)
    }
  }
  const Cx = globalThis.WorkerGlobalScope;
  if (void 0 !== Cx && globalThis instanceof Cx) {
    const xx = globalThis,
      px = new Tx((function(px) {
        let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        xx.postMessage(px, gx)
      }));
    xx.addEventListener("message", (xx => {
      let {
        data: gx
      } = xx;
      px.take(gx)
    }))
  }
})();