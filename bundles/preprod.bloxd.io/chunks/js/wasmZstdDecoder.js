(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var rr = __webpack_require__.u,
        Wr = __webpack_require__.e,
        or = {},
        mr = {};
      __webpack_require__.u = function(Wr) {
        return rr(Wr) + (or.hasOwnProperty(Wr) ? "?" + or[Wr] : "")
      }, __webpack_require__.e = function(xr) {
        return Wr(xr).catch((function(Wr) {
          var Vr = mr.hasOwnProperty(xr) ? mr[xr] : 4;
          if (Vr < 1) {
            var Zr = rr(xr);
            if (Wr.message = "Loading chunk " + xr + " failed after 4 retries.\n(" + Zr + ")", Wr.request = Zr, or[xr] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete mr[xr]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Wr.code) {
              var dr = __webpack_require__.miniCssF(xr);
              Wr.message = Wr.message.replace("Loading chunk", "Loading CSS chunk").replace(Zr, dr), Wr.request = dr, "function" === typeof reportError ? reportError(Wr) : console.error(Wr);
              var Rr = [];
              return __webpack_require__.f.j(xr, Rr), Promise.all(Rr)
            }
            throw Wr
          }
          return new Promise((function(rr) {
            var Wr = 4 - Vr + 1;
            setTimeout((function() {
              var Wr = "cache-bust=" + Date.now();
              or[xr] = Wr, mr[xr] = Vr - 1, rr(__webpack_require__.e(xr))
            }), function(rr) {
              return 500 * Math.pow(2, rr)
            }(Wr))
          }))
        }))
      }
    }
  })();

  function rr(rr) {
    return rr instanceof Error ? rr.message : String(rr)
  }
  const Wr = ArrayBuffer,
    or = Uint8Array,
    mr = Uint16Array,
    xr = Int16Array,
    Vr = Int32Array,
    Zr = (rr, Wr, mr) => {
      if (or.prototype.slice) return or.prototype.slice.call(rr, Wr, mr);
      (null == Wr || Wr < 0) && (Wr = 0), (null == mr || mr > rr.length) && (mr = rr.length);
      const xr = new or(mr - Wr);
      return xr.set(rr.subarray(Wr, mr)), xr
    },
    dr = (rr, Wr, mr, xr) => {
      if (or.prototype.fill) return or.prototype.fill.call(rr, Wr, mr, xr);
      for ((null == mr || mr < 0) && (mr = 0), (null == xr || xr > rr.length) && (xr = rr.length); mr < xr; ++mr) rr[mr] = Wr;
      return rr
    },
    Rr = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    gr = (rr, Wr, or) => {
      const mr = new Error(Wr || Rr[rr]);
      if (mr.code = rr, Error.captureStackTrace && Error.captureStackTrace(mr, gr), !or) throw mr;
      return mr
    },
    Xr = (rr, Wr, or) => {
      let mr = 0,
        xr = 0;
      for (; mr < or; ++mr) xr |= rr[Wr++] << (mr << 3);
      return xr
    },
    nr = (rr, Wr) => {
      const mr = rr[0] | rr[1] << 8 | rr[2] << 16;
      if (3126568 == mr && 253 == rr[3]) {
        const mr = rr[4],
          xr = mr >> 5 & 1,
          Zr = mr >> 2 & 1,
          dr = 3 & mr,
          Rr = mr >> 6;
        8 & mr && gr(0);
        let nr = 6 - xr;
        const Sr = 3 == dr ? 4 : dr,
          Er = Xr(rr, nr, Sr);
        nr += Sr;
        const Br = Rr ? 1 << Rr : xr,
          Nr = Xr(rr, nr, Br) + (1 == Rr && 256);
        let Ur = Nr;
        if (!xr) {
          const Wr = 1 << 10 + (rr[5] >> 3);
          Ur = Wr + (Wr >> 3) * (7 & rr[5])
        }
        Ur > 2145386496 && gr(1);
        const zr = new or((1 == Wr ? Nr || Ur : Wr ? 0 : Ur) + 12);
        return zr[0] = 1, zr[4] = 4, zr[8] = 8, {
          b: nr + Br,
          y: 0,
          l: 0,
          d: Er,
          w: Wr && 1 != Wr ? Wr : zr.subarray(12),
          e: Ur,
          o: new Vr(zr.buffer, 0, 3),
          u: Nr,
          c: Zr,
          m: Math.min(131072, Ur)
        }
      }
      if (25481893 == (mr >> 4 | rr[3] << 20)) return 8 + (((xr = rr)[Zr = 4] | xr[Zr + 1] << 8 | xr[Zr + 2] << 16 | xr[Zr + 3] << 24) >>> 0);
      var xr, Zr;
      gr(0)
    },
    Sr = rr => {
      let Wr = 0;
      for (; 1 << Wr <= rr; ++Wr);
      return Wr - 1
    },
    Er = (rr, Vr, Zr) => {
      let dr = 4 + (Vr << 3);
      const Rr = 5 + (15 & rr[Vr]);
      Rr > Zr && gr(3);
      const Xr = 1 << Rr;
      let nr = Xr,
        Er = -1,
        Br = -1,
        Nr = -1,
        Ur = Xr;
      const zr = new Wr(512 + (Xr << 2)),
        Dr = new xr(zr, 0, 256),
        pr = new mr(zr, 0, 256),
        Kr = new mr(zr, 512, Xr),
        Lr = 512 + (Xr << 1),
        lr = new or(zr, Lr, Xr),
        Qr = new or(zr, Lr + Xr);
      for (; Er < 255 && nr > 0;) {
        const Wr = Sr(nr + 1),
          or = dr >> 3,
          mr = (1 << Wr + 1) - 1;
        let xr = (rr[or] | rr[or + 1] << 8 | rr[or + 2] << 16) >> (7 & dr) & mr;
        const Vr = (1 << Wr) - 1,
          Zr = mr - nr - 1,
          Rr = xr & Vr;
        if (Rr < Zr ? (dr += Wr, xr = Rr) : (dr += Wr + 1, xr > Vr && (xr -= Zr)), Dr[++Er] = --xr, -1 == xr ? (nr += xr, lr[--Ur] = Er) : nr -= xr, !xr)
          do {
            const Wr = dr >> 3;
            Br = (rr[Wr] | rr[Wr + 1] << 8) >> (7 & dr) & 3, dr += 2, Er += Br
          } while (3 == Br)
      }(Er > 255 || nr) && gr(0);
      let Fr = 0;
      const ar = (Xr >> 1) + (Xr >> 3) + 3,
        Cr = Xr - 1;
      for (let Wr = 0; Wr <= Er; ++Wr) {
        const rr = Dr[Wr];
        if (rr < 1) pr[Wr] = -rr;
        else
          for (Nr = 0; Nr < rr; ++Nr) {
            lr[Fr] = Wr;
            do {
              Fr = Fr + ar & Cr
            } while (Fr >= Ur)
          }
      }
      for (Fr && gr(0), Nr = 0; Nr < Xr; ++Nr) {
        const rr = pr[lr[Nr]]++,
          Wr = Qr[Nr] = Rr - Sr(rr);
        Kr[Nr] = (rr << Wr) - Xr
      }
      return [dr + 7 >> 3, {
        b: Rr,
        s: lr,
        n: Qr,
        t: Kr
      }]
    },
    Br = Er(new or([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Nr = Er(new or([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Ur = Er(new or([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    zr = (rr, Wr) => {
      const or = rr.length,
        mr = new Vr(or);
      for (let xr = 0; xr < or; ++xr) mr[xr] = Wr, Wr += 1 << rr[xr];
      return mr
    },
    Dr = new or(new Vr([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    pr = zr(Dr, 0),
    Kr = new or(new Vr([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Lr = zr(Kr, 3),
    lr = (rr, Wr, or) => {
      const mr = rr.length,
        xr = Wr.length,
        Vr = rr[mr - 1],
        Zr = (1 << or.b) - 1,
        dr = -or.b;
      Vr || gr(0);
      let Rr = 0,
        Xr = or.b,
        nr = (mr << 3) - 8 + Sr(Vr) - Xr,
        Er = -1;
      for (; nr > dr && Er < xr;) {
        const mr = nr >> 3;
        Rr = (Rr << Xr | (rr[mr] | rr[mr + 1] << 8 | rr[mr + 2] << 16) >> (7 & nr)) & Zr, Wr[++Er] = or.s[Rr], nr -= Xr = or.n[Rr]
      }
      nr == dr && Er + 1 == xr || gr(0)
    },
    Qr = (rr, Wr, or) => {
      let mr = 6;
      const xr = Wr.length + 3 >> 2,
        Vr = xr << 1,
        Zr = xr + Vr;
      lr(rr.subarray(mr, mr += rr[0] | rr[1] << 8), Wr.subarray(0, xr), or), lr(rr.subarray(mr, mr += rr[2] | rr[3] << 8), Wr.subarray(xr, Vr), or), lr(rr.subarray(mr, mr += rr[4] | rr[5] << 8), Wr.subarray(Vr, Zr), or), lr(rr.subarray(mr), Wr.subarray(Zr), or)
    },
    Fr = (rr, Wr, xr) => {
      let Vr = Wr.b;
      const Rr = rr[Vr],
        Xr = Rr >> 1 & 3;
      Wr.l = 1 & Rr;
      const nr = Rr >> 3 | rr[Vr + 1] << 5 | rr[Vr + 2] << 13,
        zr = (Vr += 3) + nr;
      if (1 == Xr) {
        if (Vr >= rr.length) return;
        return Wr.b = Vr + 1, xr ? (dr(xr, rr[Vr], Wr.y, Wr.y += nr), xr) : dr(new or(nr), rr[Vr])
      }
      if (!(zr > rr.length)) {
        if (0 == Xr) return Wr.b = zr, xr ? (xr.set(rr.subarray(Vr, zr), Wr.y), Wr.y += nr, xr) : Zr(rr, Vr, zr);
        if (2 == Xr) {
          const Rr = rr[Vr],
            Xr = 3 & Rr,
            nr = Rr >> 2 & 3;
          let Fr = Rr >> 4,
            ar = 0,
            Cr = 0;
          Xr < 2 ? 1 & nr ? Fr |= rr[++Vr] << 4 | (2 & nr && rr[++Vr] << 12) : Fr = Rr >> 3 : (Cr = nr, nr < 2 ? (Fr |= (63 & rr[++Vr]) << 4, ar = rr[Vr] >> 6 | rr[++Vr] << 2) : 2 == nr ? (Fr |= rr[++Vr] << 4 | (3 & rr[++Vr]) << 12, ar = rr[Vr] >> 2 | rr[++Vr] << 6) : (Fr |= rr[++Vr] << 4 | (63 & rr[++Vr]) << 12, ar = rr[Vr] >> 6 | rr[++Vr] << 2 | rr[++Vr] << 10)), ++Vr;
          let Ar = xr ? xr.subarray(Wr.y, Wr.y + Wr.m) : new or(Wr.m),
            fr = Ar.length - Fr;
          if (fr < 0 && gr(0), 0 == Xr) Ar.set(rr.subarray(Vr, Vr += Fr), fr);
          else if (1 == Xr) dr(Ar, rr[Vr++], fr);
          else {
            let xr = Wr.h;
            if (2 == Xr) {
              const Zr = ((rr, Wr) => {
                let xr = 0,
                  Vr = -1;
                const Zr = new or(292),
                  Rr = rr[Wr],
                  Xr = Zr.subarray(0, 256),
                  nr = Zr.subarray(256, 268),
                  Br = new mr(Zr.buffer, 268);
                if (Rr < 128) {
                  const [or, mr] = Er(rr, Wr + 1, 6), xr = or << 3, Zr = rr[Wr += Rr];
                  Zr || gr(0);
                  let dr = 0,
                    nr = 0,
                    Br = mr.b,
                    Nr = Br,
                    Ur = (++Wr << 3) - 8 + Sr(Zr);
                  for (; Vr > 254 && gr(0), Ur -= Br, !(Ur < xr);) {
                    let Wr = Ur >> 3;
                    if (dr += (rr[Wr] | rr[Wr + 1] << 8) >> (7 & Ur) & (1 << Br) - 1, Xr[++Vr] = mr.s[dr], Ur -= Nr, Ur < xr) break;
                    Wr = Ur >> 3, nr += (rr[Wr] | rr[Wr + 1] << 8) >> (7 & Ur) & (1 << Nr) - 1, Xr[++Vr] = mr.s[nr], Br = mr.n[dr], dr = mr.t[dr], Nr = mr.n[nr], nr = mr.t[nr]
                  }++Vr > 255 && gr(0)
                } else {
                  for (Vr = Rr - 127; xr < Vr; xr += 2) {
                    const or = rr[++Wr];
                    Xr[xr] = or >> 4, Xr[xr + 1] = 15 & or
                  }++Wr
                }
                let Nr = 0;
                for (xr = 0; xr < Vr; ++xr) {
                  const rr = Xr[xr];
                  rr > 11 && gr(0), Nr += rr && 1 << rr - 1
                }
                const Ur = Sr(Nr) + 1,
                  zr = 1 << Ur,
                  Dr = zr - Nr;
                for (Dr & Dr - 1 && gr(0), Xr[Vr++] = Sr(Dr) + 1, xr = 0; xr < Vr; ++xr) {
                  const rr = Xr[xr];
                  ++nr[Xr[xr] = rr && Ur + 1 - rr]
                }
                const pr = new or(zr << 1),
                  Kr = pr.subarray(0, zr),
                  Lr = pr.subarray(zr);
                for (Br[Ur] = 0, xr = Ur; xr > 0; --xr) {
                  const rr = Br[xr];
                  dr(Lr, xr, rr, Br[xr - 1] = rr + nr[xr] * (1 << Ur - xr))
                }
                for (Br[0] != zr && gr(0), xr = 0; xr < Vr; ++xr) {
                  const rr = Xr[xr];
                  if (rr) {
                    const Wr = Br[rr];
                    dr(Kr, xr, Wr, Br[rr] = Wr + (1 << Ur - rr))
                  }
                }
                return [Wr, {
                  n: Lr,
                  b: Ur,
                  s: Kr
                }]
              })(rr, Vr);
              ar += Vr - (Vr = Zr[0]), Wr.h = xr = Zr[1]
            } else xr || gr(0);
            (Cr ? Qr : lr)(rr.subarray(Vr, Vr += ar), Ar.subarray(fr), xr)
          }
          let wr = rr[Vr++];
          if (wr) {
            255 == wr ? wr = 32512 + (rr[Vr++] | rr[Vr++] << 8) : wr > 127 && (wr = wr - 128 << 8 | rr[Vr++]);
            const dr = rr[Vr++];
            3 & dr && gr(0);
            const Rr = [Nr, Ur, Br];
            for (let xr = 2; xr > -1; --xr) {
              const Zr = dr >> 2 + (xr << 1) & 3;
              if (1 == Zr) {
                const Wr = new or([0, 0, rr[Vr++]]);
                Rr[xr] = {
                  s: Wr.subarray(2, 3),
                  n: Wr.subarray(0, 1),
                  t: new mr(Wr.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Zr ? [Vr, Rr[xr]] = Er(rr, Vr, 9 - (1 & xr)) : 3 == Zr && (Wr.t || gr(0), Rr[xr] = Wr.t[xr])
            }
            const [Xr, nr, lr] = Wr.t = Rr, Qr = rr[zr - 1];
            Qr || gr(0);
            let Fr = (zr << 3) - 8 + Sr(Qr) - lr.b,
              ar = Fr >> 3,
              Cr = 0,
              Or = (rr[ar] | rr[ar + 1] << 8) >> (7 & Fr) & (1 << lr.b) - 1;
            ar = (Fr -= nr.b) >> 3;
            let kr = (rr[ar] | rr[ar + 1] << 8) >> (7 & Fr) & (1 << nr.b) - 1;
            ar = (Fr -= Xr.b) >> 3;
            let hr = (rr[ar] | rr[ar + 1] << 8) >> (7 & Fr) & (1 << Xr.b) - 1;
            for (++wr; --wr;) {
              const or = lr.s[Or],
                mr = lr.n[Or],
                xr = Xr.s[hr],
                Vr = Xr.n[hr],
                Zr = nr.s[kr],
                dr = nr.n[kr];
              ar = (Fr -= Zr) >> 3;
              const Rr = 1 << Zr;
              let Sr = Rr + ((rr[ar] | rr[ar + 1] << 8 | rr[ar + 2] << 16 | rr[ar + 3] << 24) >>> (7 & Fr) & Rr - 1);
              ar = (Fr -= Kr[xr]) >> 3;
              let Er = Lr[xr] + ((rr[ar] | rr[ar + 1] << 8 | rr[ar + 2] << 16) >> (7 & Fr) & (1 << Kr[xr]) - 1);
              ar = (Fr -= Dr[or]) >> 3;
              const Br = pr[or] + ((rr[ar] | rr[ar + 1] << 8 | rr[ar + 2] << 16) >> (7 & Fr) & (1 << Dr[or]) - 1);
              if ((Fr < 0 || fr + Br > Ar.length || Cr + Br + Er > Ar.length) && gr(0), ar = (Fr -= mr) >> 3, Or = lr.t[Or] + ((rr[ar] | rr[ar + 1] << 8) >> (7 & Fr) & (1 << mr) - 1), ar = (Fr -= Vr) >> 3, hr = Xr.t[hr] + ((rr[ar] | rr[ar + 1] << 8) >> (7 & Fr) & (1 << Vr) - 1), ar = (Fr -= dr) >> 3, kr = nr.t[kr] + ((rr[ar] | rr[ar + 1] << 8) >> (7 & Fr) & (1 << dr) - 1), Sr > 3) Wr.o[2] = Wr.o[1], Wr.o[1] = Wr.o[0], Wr.o[0] = Sr -= 3;
              else {
                const rr = Sr - (0 != Br);
                rr ? (Sr = 3 == rr ? Wr.o[0] - 1 : Wr.o[rr], rr > 1 && (Wr.o[2] = Wr.o[1]), Wr.o[1] = Wr.o[0], Wr.o[0] = Sr) : Sr = Wr.o[0]
              }
              for (let rr = 0; rr < Br; ++rr) Ar[Cr + rr] = Ar[fr + rr];
              Cr += Br, fr += Br;
              let Nr = Cr - Sr;
              if (Nr < 0) {
                let rr = -Nr;
                const or = Wr.e + Nr;
                or < 0 && gr(4), rr > Er && (rr = Er);
                for (let mr = 0; mr < rr; ++mr) Ar[Cr + mr] = Wr.w[or + mr];
                Cr += rr, Er -= rr, Nr = 0
              }
              for (let rr = 0; rr < Er; ++rr) Ar[Cr + rr] = Ar[Nr + rr];
              Cr += Er
            }
            if (Cr != fr)
              for (; fr < Ar.length;) Ar[Cr++] = Ar[fr++];
            else Cr = Ar.length;
            xr ? Wr.y += Cr : Ar = Zr(Ar, 0, Cr)
          } else if (xr) {
            if (Wr.y += Fr, fr)
              for (let rr = 0; rr < Fr; ++rr) Ar[rr] = Ar[fr + rr]
          } else fr && (Ar = Zr(Ar, fr));
          return Wr.b = zr, Ar
        }
        gr(2)
      }
    };
  class ar {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(rr) {
      this.size = rr
    }
    push(rr) {
      if (this.done) return;
      if (this.parts.push(rr), this.held += rr.length, this.held < this.needed) return;
      const Wr = ((rr, Wr) => {
        if (1 == rr.length) return rr[0];
        const mr = new or(Wr);
        for (let or = 0, xr = 0; or < rr.length; ++or) {
          const Wr = rr[or];
          mr.set(Wr, xr), xr += Wr.length
        }
        return mr
      })(this.parts, this.held);
      let mr = this.st;
      if (!mr) {
        const rr = nr(Wr, new or(0));
        "number" != typeof rr && rr.u === this.size || gr(0, `not a zstd frame of ${this.size} bytes`), mr = this.st = nr(Wr, 1), mr.e = 0, this.output = mr.w
      }
      for (;;) {
        const rr = Wr.length - mr.b;
        if (rr < 3) {
          this.needed = 3;
          break
        }
        const or = Wr[mr.b],
          xr = or >> 1 & 3;
        3 == xr && gr(2);
        const Vr = or >> 3 | Wr[mr.b + 1] << 5 | Wr[mr.b + 2] << 13;
        Vr > mr.m && gr(0), 0 == xr && mr.y + Vr > mr.u && gr(0);
        const Zr = 1 == xr ? 4 : 3 + Vr;
        if (rr < Zr) {
          this.needed = Zr;
          break
        }
        if (Fr(Wr, mr, mr.w) || gr(5), mr.e = mr.y, (mr.y > mr.u || mr.l && mr.y != mr.u) && gr(0), mr.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = mr.y;
      const xr = Wr.subarray(mr.b);
      this.parts = xr.length ? [xr] : [], this.held = xr.length, mr.b = 0
    }
  }
  class Cr {
    post;
    href = "";
    fn = null;
    given = 0;
    stopped = !1;
    constructor(rr) {
      this.post = rr
    }
    take(Wr) {
      if (!this.stopped) try {
        this.answer(Wr)
      } catch (or) {
        this.stop(or instanceof RangeError ? `out of memory decoding ${this.href}: ${rr(or)}` : `${this.href} did not decode: ${rr(or)}`)
      }
    }
    answer(rr) {
      if (null === this.fn) {
        const [Wr, or] = rr;
        return this.href = Wr, void(this.fn = new ar(or))
      }
      if (null === rr) return void this.stop(`${this.href} ended before its module did`);
      const Wr = this.fn;
      Wr.push(rr);
      const {
        output: or,
        decoded: mr
      } = Wr;
      if (null !== or && mr > this.given) {
        const rr = or.slice(this.given, mr).buffer;
        this.given = mr, this.post(rr, [rr])
      }
      Wr.done && this.stop(!0)
    }
    stop(rr) {
      this.stopped = !0, this.post(rr)
    }
  }
  const Ar = globalThis.WorkerGlobalScope;
  if (void 0 !== Ar && globalThis instanceof Ar) {
    const rr = globalThis,
      Wr = new Cr((function(Wr) {
        let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        rr.postMessage(Wr, or)
      }));
    rr.addEventListener("message", (rr => {
      let {
        data: or
      } = rr;
      Wr.take(or)
    }))
  }
})();