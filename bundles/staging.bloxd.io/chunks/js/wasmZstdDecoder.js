(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var bb = __webpack_require__.u,
        Lb = __webpack_require__.e,
        Qb = {},
        Yb = {};
      __webpack_require__.u = function(Lb) {
        return bb(Lb) + (Qb.hasOwnProperty(Lb) ? "?" + Qb[Lb] : "")
      }, __webpack_require__.e = function(Vb) {
        return Lb(Vb).catch((function(Lb) {
          var Hb = Yb.hasOwnProperty(Vb) ? Yb[Vb] : 4;
          if (Hb < 1) {
            var Sb = bb(Vb);
            if (Lb.message = "Loading chunk " + Vb + " failed after 4 retries.\n(" + Sb + ")", Lb.request = Sb, Qb[Vb] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Yb[Vb]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Lb.code) {
              var rb = __webpack_require__.miniCssF(Vb);
              Lb.message = Lb.message.replace("Loading chunk", "Loading CSS chunk").replace(Sb, rb), Lb.request = rb, "function" === typeof reportError ? reportError(Lb) : console.error(Lb);
              var fb = [];
              return __webpack_require__.f.j(Vb, fb), Promise.all(fb)
            }
            throw Lb
          }
          return new Promise((function(bb) {
            var Lb = 4 - Hb + 1;
            setTimeout((function() {
              var Lb = "cache-bust=" + Date.now();
              Qb[Vb] = Lb, Yb[Vb] = Hb - 1, bb(__webpack_require__.e(Vb))
            }), function(bb) {
              return 500 * Math.pow(2, bb)
            }(Lb))
          }))
        }))
      }
    }
  })();

  function bb(bb) {
    return bb instanceof Error ? bb.message : String(bb)
  }
  const Lb = ArrayBuffer,
    Qb = Uint8Array,
    Yb = Uint16Array,
    Vb = Int16Array,
    Hb = Int32Array,
    Sb = (bb, Lb, Yb) => {
      if (Qb.prototype.slice) return Qb.prototype.slice.call(bb, Lb, Yb);
      (null == Lb || Lb < 0) && (Lb = 0), (null == Yb || Yb > bb.length) && (Yb = bb.length);
      const Vb = new Qb(Yb - Lb);
      return Vb.set(bb.subarray(Lb, Yb)), Vb
    },
    rb = (bb, Lb, Yb, Vb) => {
      if (Qb.prototype.fill) return Qb.prototype.fill.call(bb, Lb, Yb, Vb);
      for ((null == Yb || Yb < 0) && (Yb = 0), (null == Vb || Vb > bb.length) && (Vb = bb.length); Yb < Vb; ++Yb) bb[Yb] = Lb;
      return bb
    },
    fb = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    mb = (bb, Lb, Qb) => {
      const Yb = new Error(Lb || fb[bb]);
      if (Yb.code = bb, Error.captureStackTrace && Error.captureStackTrace(Yb, mb), !Qb) throw Yb;
      return Yb
    },
    Ab = (bb, Lb, Qb) => {
      let Yb = 0,
        Vb = 0;
      for (; Yb < Qb; ++Yb) Vb |= bb[Lb++] << (Yb << 3);
      return Vb
    },
    Fb = (bb, Lb) => {
      const Yb = bb[0] | bb[1] << 8 | bb[2] << 16;
      if (3126568 == Yb && 253 == bb[3]) {
        const Yb = bb[4],
          Vb = Yb >> 5 & 1,
          Sb = Yb >> 2 & 1,
          rb = 3 & Yb,
          fb = Yb >> 6;
        8 & Yb && mb(0);
        let Fb = 6 - Vb;
        const wb = 3 == rb ? 4 : rb,
          Xb = Ab(bb, Fb, wb);
        Fb += wb;
        const Gb = fb ? 1 << fb : Vb,
          Tb = Ab(bb, Fb, Gb) + (1 == fb && 256);
        let kb = Tb;
        if (!Vb) {
          const Lb = 1 << 10 + (bb[5] >> 3);
          kb = Lb + (Lb >> 3) * (7 & bb[5])
        }
        kb > 2145386496 && mb(1);
        const ib = new Qb((1 == Lb ? Tb || kb : Lb ? 0 : kb) + 12);
        return ib[0] = 1, ib[4] = 4, ib[8] = 8, {
          b: Fb + Gb,
          y: 0,
          l: 0,
          d: Xb,
          w: Lb && 1 != Lb ? Lb : ib.subarray(12),
          e: kb,
          o: new Hb(ib.buffer, 0, 3),
          u: Tb,
          c: Sb,
          m: Math.min(131072, kb)
        }
      }
      if (25481893 == (Yb >> 4 | bb[3] << 20)) return 8 + (((Vb = bb)[Sb = 4] | Vb[Sb + 1] << 8 | Vb[Sb + 2] << 16 | Vb[Sb + 3] << 24) >>> 0);
      var Vb, Sb;
      mb(0)
    },
    wb = bb => {
      let Lb = 0;
      for (; 1 << Lb <= bb; ++Lb);
      return Lb - 1
    },
    Xb = (bb, Hb, Sb) => {
      let rb = 4 + (Hb << 3);
      const fb = 5 + (15 & bb[Hb]);
      fb > Sb && mb(3);
      const Ab = 1 << fb;
      let Fb = Ab,
        Xb = -1,
        Gb = -1,
        Tb = -1,
        kb = Ab;
      const ib = new Lb(512 + (Ab << 2)),
        ab = new Vb(ib, 0, 256),
        lb = new Yb(ib, 0, 256),
        Nb = new Yb(ib, 512, Ab),
        sb = 512 + (Ab << 1),
        xb = new Qb(ib, sb, Ab),
        zb = new Qb(ib, sb + Ab);
      for (; Xb < 255 && Fb > 0;) {
        const Lb = wb(Fb + 1),
          Qb = rb >> 3,
          Yb = (1 << Lb + 1) - 1;
        let Vb = (bb[Qb] | bb[Qb + 1] << 8 | bb[Qb + 2] << 16) >> (7 & rb) & Yb;
        const Hb = (1 << Lb) - 1,
          Sb = Yb - Fb - 1,
          fb = Vb & Hb;
        if (fb < Sb ? (rb += Lb, Vb = fb) : (rb += Lb + 1, Vb > Hb && (Vb -= Sb)), ab[++Xb] = --Vb, -1 == Vb ? (Fb += Vb, xb[--kb] = Xb) : Fb -= Vb, !Vb)
          do {
            const Lb = rb >> 3;
            Gb = (bb[Lb] | bb[Lb + 1] << 8) >> (7 & rb) & 3, rb += 2, Xb += Gb
          } while (3 == Gb)
      }(Xb > 255 || Fb) && mb(0);
      let Pb = 0;
      const gb = (Ab >> 1) + (Ab >> 3) + 3,
        Jb = Ab - 1;
      for (let Lb = 0; Lb <= Xb; ++Lb) {
        const bb = ab[Lb];
        if (bb < 1) lb[Lb] = -bb;
        else
          for (Tb = 0; Tb < bb; ++Tb) {
            xb[Pb] = Lb;
            do {
              Pb = Pb + gb & Jb
            } while (Pb >= kb)
          }
      }
      for (Pb && mb(0), Tb = 0; Tb < Ab; ++Tb) {
        const bb = lb[xb[Tb]]++,
          Lb = zb[Tb] = fb - wb(bb);
        Nb[Tb] = (bb << Lb) - Ab
      }
      return [rb + 7 >> 3, {
        b: fb,
        s: xb,
        n: zb,
        t: Nb
      }]
    },
    Gb = Xb(new Qb([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Tb = Xb(new Qb([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    kb = Xb(new Qb([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    ib = (bb, Lb) => {
      const Qb = bb.length,
        Yb = new Hb(Qb);
      for (let Vb = 0; Vb < Qb; ++Vb) Yb[Vb] = Lb, Lb += 1 << bb[Vb];
      return Yb
    },
    ab = new Qb(new Hb([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    lb = ib(ab, 0),
    Nb = new Qb(new Hb([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    sb = ib(Nb, 3),
    xb = (bb, Lb, Qb) => {
      const Yb = bb.length,
        Vb = Lb.length,
        Hb = bb[Yb - 1],
        Sb = (1 << Qb.b) - 1,
        rb = -Qb.b;
      Hb || mb(0);
      let fb = 0,
        Ab = Qb.b,
        Fb = (Yb << 3) - 8 + wb(Hb) - Ab,
        Xb = -1;
      for (; Fb > rb && Xb < Vb;) {
        const Yb = Fb >> 3;
        fb = (fb << Ab | (bb[Yb] | bb[Yb + 1] << 8 | bb[Yb + 2] << 16) >> (7 & Fb)) & Sb, Lb[++Xb] = Qb.s[fb], Fb -= Ab = Qb.n[fb]
      }
      Fb == rb && Xb + 1 == Vb || mb(0)
    },
    zb = (bb, Lb, Qb) => {
      let Yb = 6;
      const Vb = Lb.length + 3 >> 2,
        Hb = Vb << 1,
        Sb = Vb + Hb;
      xb(bb.subarray(Yb, Yb += bb[0] | bb[1] << 8), Lb.subarray(0, Vb), Qb), xb(bb.subarray(Yb, Yb += bb[2] | bb[3] << 8), Lb.subarray(Vb, Hb), Qb), xb(bb.subarray(Yb, Yb += bb[4] | bb[5] << 8), Lb.subarray(Hb, Sb), Qb), xb(bb.subarray(Yb), Lb.subarray(Sb), Qb)
    },
    Pb = (bb, Lb, Vb) => {
      let Hb = Lb.b;
      const fb = bb[Hb],
        Ab = fb >> 1 & 3;
      Lb.l = 1 & fb;
      const Fb = fb >> 3 | bb[Hb + 1] << 5 | bb[Hb + 2] << 13,
        ib = (Hb += 3) + Fb;
      if (1 == Ab) {
        if (Hb >= bb.length) return;
        return Lb.b = Hb + 1, Vb ? (rb(Vb, bb[Hb], Lb.y, Lb.y += Fb), Vb) : rb(new Qb(Fb), bb[Hb])
      }
      if (!(ib > bb.length)) {
        if (0 == Ab) return Lb.b = ib, Vb ? (Vb.set(bb.subarray(Hb, ib), Lb.y), Lb.y += Fb, Vb) : Sb(bb, Hb, ib);
        if (2 == Ab) {
          const fb = bb[Hb],
            Ab = 3 & fb,
            Fb = fb >> 2 & 3;
          let Pb = fb >> 4,
            gb = 0,
            Jb = 0;
          Ab < 2 ? 1 & Fb ? Pb |= bb[++Hb] << 4 | (2 & Fb && bb[++Hb] << 12) : Pb = fb >> 3 : (Jb = Fb, Fb < 2 ? (Pb |= (63 & bb[++Hb]) << 4, gb = bb[Hb] >> 6 | bb[++Hb] << 2) : 2 == Fb ? (Pb |= bb[++Hb] << 4 | (3 & bb[++Hb]) << 12, gb = bb[Hb] >> 2 | bb[++Hb] << 6) : (Pb |= bb[++Hb] << 4 | (63 & bb[++Hb]) << 12, gb = bb[Hb] >> 6 | bb[++Hb] << 2 | bb[++Hb] << 10)), ++Hb;
          let eb = Vb ? Vb.subarray(Lb.y, Lb.y + Lb.m) : new Qb(Lb.m),
            Kb = eb.length - Pb;
          if (Kb < 0 && mb(0), 0 == Ab) eb.set(bb.subarray(Hb, Hb += Pb), Kb);
          else if (1 == Ab) rb(eb, bb[Hb++], Kb);
          else {
            let Vb = Lb.h;
            if (2 == Ab) {
              const Sb = ((bb, Lb) => {
                let Vb = 0,
                  Hb = -1;
                const Sb = new Qb(292),
                  fb = bb[Lb],
                  Ab = Sb.subarray(0, 256),
                  Fb = Sb.subarray(256, 268),
                  Gb = new Yb(Sb.buffer, 268);
                if (fb < 128) {
                  const [Qb, Yb] = Xb(bb, Lb + 1, 6), Vb = Qb << 3, Sb = bb[Lb += fb];
                  Sb || mb(0);
                  let rb = 0,
                    Fb = 0,
                    Gb = Yb.b,
                    Tb = Gb,
                    kb = (++Lb << 3) - 8 + wb(Sb);
                  for (; Hb > 254 && mb(0), kb -= Gb, !(kb < Vb);) {
                    let Lb = kb >> 3;
                    if (rb += (bb[Lb] | bb[Lb + 1] << 8) >> (7 & kb) & (1 << Gb) - 1, Ab[++Hb] = Yb.s[rb], kb -= Tb, kb < Vb) break;
                    Lb = kb >> 3, Fb += (bb[Lb] | bb[Lb + 1] << 8) >> (7 & kb) & (1 << Tb) - 1, Ab[++Hb] = Yb.s[Fb], Gb = Yb.n[rb], rb = Yb.t[rb], Tb = Yb.n[Fb], Fb = Yb.t[Fb]
                  }++Hb > 255 && mb(0)
                } else {
                  for (Hb = fb - 127; Vb < Hb; Vb += 2) {
                    const Qb = bb[++Lb];
                    Ab[Vb] = Qb >> 4, Ab[Vb + 1] = 15 & Qb
                  }++Lb
                }
                let Tb = 0;
                for (Vb = 0; Vb < Hb; ++Vb) {
                  const bb = Ab[Vb];
                  bb > 11 && mb(0), Tb += bb && 1 << bb - 1
                }
                const kb = wb(Tb) + 1,
                  ib = 1 << kb,
                  ab = ib - Tb;
                for (ab & ab - 1 && mb(0), Ab[Hb++] = wb(ab) + 1, Vb = 0; Vb < Hb; ++Vb) {
                  const bb = Ab[Vb];
                  ++Fb[Ab[Vb] = bb && kb + 1 - bb]
                }
                const lb = new Qb(ib << 1),
                  Nb = lb.subarray(0, ib),
                  sb = lb.subarray(ib);
                for (Gb[kb] = 0, Vb = kb; Vb > 0; --Vb) {
                  const bb = Gb[Vb];
                  rb(sb, Vb, bb, Gb[Vb - 1] = bb + Fb[Vb] * (1 << kb - Vb))
                }
                for (Gb[0] != ib && mb(0), Vb = 0; Vb < Hb; ++Vb) {
                  const bb = Ab[Vb];
                  if (bb) {
                    const Lb = Gb[bb];
                    rb(Nb, Vb, Lb, Gb[bb] = Lb + (1 << kb - bb))
                  }
                }
                return [Lb, {
                  n: sb,
                  b: kb,
                  s: Nb
                }]
              })(bb, Hb);
              gb += Hb - (Hb = Sb[0]), Lb.h = Vb = Sb[1]
            } else Vb || mb(0);
            (Jb ? zb : xb)(bb.subarray(Hb, Hb += gb), eb.subarray(Kb), Vb)
          }
          let pb = bb[Hb++];
          if (pb) {
            255 == pb ? pb = 32512 + (bb[Hb++] | bb[Hb++] << 8) : pb > 127 && (pb = pb - 128 << 8 | bb[Hb++]);
            const rb = bb[Hb++];
            3 & rb && mb(0);
            const fb = [Tb, kb, Gb];
            for (let Vb = 2; Vb > -1; --Vb) {
              const Sb = rb >> 2 + (Vb << 1) & 3;
              if (1 == Sb) {
                const Lb = new Qb([0, 0, bb[Hb++]]);
                fb[Vb] = {
                  s: Lb.subarray(2, 3),
                  n: Lb.subarray(0, 1),
                  t: new Yb(Lb.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Sb ? [Hb, fb[Vb]] = Xb(bb, Hb, 9 - (1 & Vb)) : 3 == Sb && (Lb.t || mb(0), fb[Vb] = Lb.t[Vb])
            }
            const [Ab, Fb, xb] = Lb.t = fb, zb = bb[ib - 1];
            zb || mb(0);
            let Pb = (ib << 3) - 8 + wb(zb) - xb.b,
              gb = Pb >> 3,
              Jb = 0,
              Mb = (bb[gb] | bb[gb + 1] << 8) >> (7 & Pb) & (1 << xb.b) - 1;
            gb = (Pb -= Fb.b) >> 3;
            let ob = (bb[gb] | bb[gb + 1] << 8) >> (7 & Pb) & (1 << Fb.b) - 1;
            gb = (Pb -= Ab.b) >> 3;
            let jb = (bb[gb] | bb[gb + 1] << 8) >> (7 & Pb) & (1 << Ab.b) - 1;
            for (++pb; --pb;) {
              const Qb = xb.s[Mb],
                Yb = xb.n[Mb],
                Vb = Ab.s[jb],
                Hb = Ab.n[jb],
                Sb = Fb.s[ob],
                rb = Fb.n[ob];
              gb = (Pb -= Sb) >> 3;
              const fb = 1 << Sb;
              let wb = fb + ((bb[gb] | bb[gb + 1] << 8 | bb[gb + 2] << 16 | bb[gb + 3] << 24) >>> (7 & Pb) & fb - 1);
              gb = (Pb -= Nb[Vb]) >> 3;
              let Xb = sb[Vb] + ((bb[gb] | bb[gb + 1] << 8 | bb[gb + 2] << 16) >> (7 & Pb) & (1 << Nb[Vb]) - 1);
              gb = (Pb -= ab[Qb]) >> 3;
              const Gb = lb[Qb] + ((bb[gb] | bb[gb + 1] << 8 | bb[gb + 2] << 16) >> (7 & Pb) & (1 << ab[Qb]) - 1);
              if ((Pb < 0 || Kb + Gb > eb.length || Jb + Gb + Xb > eb.length) && mb(0), gb = (Pb -= Yb) >> 3, Mb = xb.t[Mb] + ((bb[gb] | bb[gb + 1] << 8) >> (7 & Pb) & (1 << Yb) - 1), gb = (Pb -= Hb) >> 3, jb = Ab.t[jb] + ((bb[gb] | bb[gb + 1] << 8) >> (7 & Pb) & (1 << Hb) - 1), gb = (Pb -= rb) >> 3, ob = Fb.t[ob] + ((bb[gb] | bb[gb + 1] << 8) >> (7 & Pb) & (1 << rb) - 1), wb > 3) Lb.o[2] = Lb.o[1], Lb.o[1] = Lb.o[0], Lb.o[0] = wb -= 3;
              else {
                const bb = wb - (0 != Gb);
                bb ? (wb = 3 == bb ? Lb.o[0] - 1 : Lb.o[bb], bb > 1 && (Lb.o[2] = Lb.o[1]), Lb.o[1] = Lb.o[0], Lb.o[0] = wb) : wb = Lb.o[0]
              }
              for (let bb = 0; bb < Gb; ++bb) eb[Jb + bb] = eb[Kb + bb];
              Jb += Gb, Kb += Gb;
              let Tb = Jb - wb;
              if (Tb < 0) {
                let bb = -Tb;
                const Qb = Lb.e + Tb;
                Qb < 0 && mb(4), bb > Xb && (bb = Xb);
                for (let Yb = 0; Yb < bb; ++Yb) eb[Jb + Yb] = Lb.w[Qb + Yb];
                Jb += bb, Xb -= bb, Tb = 0
              }
              for (let bb = 0; bb < Xb; ++bb) eb[Jb + bb] = eb[Tb + bb];
              Jb += Xb
            }
            if (Jb != Kb)
              for (; Kb < eb.length;) eb[Jb++] = eb[Kb++];
            else Jb = eb.length;
            Vb ? Lb.y += Jb : eb = Sb(eb, 0, Jb)
          } else if (Vb) {
            if (Lb.y += Pb, Kb)
              for (let bb = 0; bb < Pb; ++bb) eb[bb] = eb[Kb + bb]
          } else Kb && (eb = Sb(eb, Kb));
          return Lb.b = ib, eb
        }
        mb(2)
      }
    };
  class gb {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    zA = 0;
    needed = 18;
    size;
    constructor(bb) {
      this.size = bb
    }
    push(bb) {
      if (this.done) return;
      if (this.parts.push(bb), this.zA += bb.length, this.zA < this.needed) return;
      const Lb = ((bb, Lb) => {
        if (1 == bb.length) return bb[0];
        const Yb = new Qb(Lb);
        for (let Qb = 0, Vb = 0; Qb < bb.length; ++Qb) {
          const Lb = bb[Qb];
          Yb.set(Lb, Vb), Vb += Lb.length
        }
        return Yb
      })(this.parts, this.zA);
      let Yb = this.st;
      if (!Yb) {
        const bb = Fb(Lb, new Qb(0));
        "number" != typeof bb && bb.u === this.size || mb(0, `not a zstd frame of ${this.size} bytes`), Yb = this.st = Fb(Lb, 1), Yb.e = 0, this.output = Yb.w
      }
      for (;;) {
        const bb = Lb.length - Yb.b;
        if (bb < 3) {
          this.needed = 3;
          break
        }
        const Qb = Lb[Yb.b],
          Vb = Qb >> 1 & 3;
        3 == Vb && mb(2);
        const Hb = Qb >> 3 | Lb[Yb.b + 1] << 5 | Lb[Yb.b + 2] << 13;
        Hb > Yb.m && mb(0), 0 == Vb && Yb.y + Hb > Yb.u && mb(0);
        const Sb = 1 == Vb ? 4 : 3 + Hb;
        if (bb < Sb) {
          this.needed = Sb;
          break
        }
        if (Pb(Lb, Yb, Yb.w) || mb(5), Yb.e = Yb.y, (Yb.y > Yb.u || Yb.l && Yb.y != Yb.u) && mb(0), Yb.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Yb.y;
      const Vb = Lb.subarray(Yb.b);
      this.parts = Vb.length ? [Vb] : [], this.zA = Vb.length, Yb.b = 0
    }
  }
  class Jb {
    post;
    href = "";
    wF = null;
    given = 0;
    stopped = !1;
    constructor(bb) {
      this.post = bb
    }
    take(Lb) {
      if (!this.stopped) try {
        this.answer(Lb)
      } catch (Qb) {
        this.stop(Qb instanceof RangeError ? `out of memory decoding ${this.href}: ${bb(Qb)}` : `${this.href} did not decode: ${bb(Qb)}`)
      }
    }
    answer(bb) {
      if (null === this.wF) {
        const [Lb, Qb] = bb;
        return this.href = Lb, void(this.wF = new gb(Qb))
      }
      if (null === bb) return void this.stop(`${this.href} ended before its module did`);
      const Lb = this.wF;
      Lb.push(bb);
      const {
        output: Qb,
        decoded: Yb
      } = Lb;
      if (null !== Qb && Yb > this.given) {
        const bb = Qb.slice(this.given, Yb).buffer;
        this.given = Yb, this.post(bb, [bb])
      }
      Lb.done && this.stop(!0)
    }
    stop(bb) {
      this.stopped = !0, this.post(bb)
    }
  }
  const eb = globalThis.WorkerGlobalScope;
  if (void 0 !== eb && globalThis instanceof eb) {
    const bb = globalThis,
      Lb = new Jb((function(Lb) {
        let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        bb.postMessage(Lb, Qb)
      }));
    bb.addEventListener("message", (bb => {
      let {
        data: Qb
      } = bb;
      Lb.take(Qb)
    }))
  }
})();