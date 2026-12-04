(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        Ms = __webpack_require__.e,
        qs = {},
        Ps = {};
      __webpack_require__.u = function(Ms) {
        return ss(Ms) + (qs.hasOwnProperty(Ms) ? "?" + qs[Ms] : "")
      }, __webpack_require__.e = function(as) {
        return Ms(as).catch((function(Ms) {
          var Ys = Ps.hasOwnProperty(as) ? Ps[as] : 4;
          if (Ys < 1) {
            var bs = ss(as);
            if (Ms.message = "Loading chunk " + as + " failed after 4 retries.\n(" + bs + ")", Ms.request = bs, qs[as] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Ps[as]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Ms.code) {
              var gs = __webpack_require__.miniCssF(as);
              Ms.message = Ms.message.replace("Loading chunk", "Loading CSS chunk").replace(bs, gs), Ms.request = gs, "function" === typeof reportError ? reportError(Ms) : console.error(Ms);
              var vs = [];
              return __webpack_require__.f.j(as, vs), Promise.all(vs)
            }
            throw Ms
          }
          return new Promise((function(ss) {
            var Ms = 4 - Ys + 1;
            setTimeout((function() {
              var Ms = "cache-bust=" + Date.now();
              qs[as] = Ms, Ps[as] = Ys - 1, ss(__webpack_require__.e(as))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(Ms))
          }))
        }))
      }
    }
  })();

  function ss(ss) {
    return ss instanceof Error ? ss.message : String(ss)
  }
  const Ms = ArrayBuffer,
    qs = Uint8Array,
    Ps = Uint16Array,
    as = Int16Array,
    Ys = Int32Array,
    bs = (ss, Ms, Ps) => {
      if (qs.prototype.slice) return qs.prototype.slice.call(ss, Ms, Ps);
      (null == Ms || Ms < 0) && (Ms = 0), (null == Ps || Ps > ss.length) && (Ps = ss.length);
      const as = new qs(Ps - Ms);
      return as.set(ss.subarray(Ms, Ps)), as
    },
    gs = (ss, Ms, Ps, as) => {
      if (qs.prototype.fill) return qs.prototype.fill.call(ss, Ms, Ps, as);
      for ((null == Ps || Ps < 0) && (Ps = 0), (null == as || as > ss.length) && (as = ss.length); Ps < as; ++Ps) ss[Ps] = Ms;
      return ss
    },
    vs = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Fs = (ss, Ms, qs) => {
      const Ps = new Error(Ms || vs[ss]);
      if (Ps.code = ss, Error.captureStackTrace && Error.captureStackTrace(Ps, Fs), !qs) throw Ps;
      return Ps
    },
    zs = (ss, Ms, qs) => {
      let Ps = 0,
        as = 0;
      for (; Ps < qs; ++Ps) as |= ss[Ms++] << (Ps << 3);
      return as
    },
    Xs = (ss, Ms) => {
      const Ps = ss[0] | ss[1] << 8 | ss[2] << 16;
      if (3126568 == Ps && 253 == ss[3]) {
        const Ps = ss[4],
          as = Ps >> 5 & 1,
          bs = Ps >> 2 & 1,
          gs = 3 & Ps,
          vs = Ps >> 6;
        8 & Ps && Fs(0);
        let Xs = 6 - as;
        const ds = 3 == gs ? 4 : gs,
          os = zs(ss, Xs, ds);
        Xs += ds;
        const Bs = vs ? 1 << vs : as,
          Os = zs(ss, Xs, Bs) + (1 == vs && 256);
        let is = Os;
        if (!as) {
          const Ms = 1 << 10 + (ss[5] >> 3);
          is = Ms + (Ms >> 3) * (7 & ss[5])
        }
        is > 2145386496 && Fs(1);
        const Ds = new qs((1 == Ms ? Os || is : Ms ? 0 : is) + 12);
        return Ds[0] = 1, Ds[4] = 4, Ds[8] = 8, {
          b: Xs + Bs,
          y: 0,
          l: 0,
          d: os,
          w: Ms && 1 != Ms ? Ms : Ds.subarray(12),
          e: is,
          o: new Ys(Ds.buffer, 0, 3),
          u: Os,
          c: bs,
          m: Math.min(131072, is)
        }
      }
      if (25481893 == (Ps >> 4 | ss[3] << 20)) return 8 + (((as = ss)[bs = 4] | as[bs + 1] << 8 | as[bs + 2] << 16 | as[bs + 3] << 24) >>> 0);
      var as, bs;
      Fs(0)
    },
    ds = ss => {
      let Ms = 0;
      for (; 1 << Ms <= ss; ++Ms);
      return Ms - 1
    },
    os = (ss, Ys, bs) => {
      let gs = 4 + (Ys << 3);
      const vs = 5 + (15 & ss[Ys]);
      vs > bs && Fs(3);
      const zs = 1 << vs;
      let Xs = zs,
        os = -1,
        Bs = -1,
        Os = -1,
        is = zs;
      const Ds = new Ms(512 + (zs << 2)),
        ts = new as(Ds, 0, 256),
        Gs = new Ps(Ds, 0, 256),
        Zs = new Ps(Ds, 512, zs),
        Us = 512 + (zs << 1),
        Qs = new qs(Ds, Us, zs),
        Ws = new qs(Ds, Us + zs);
      for (; os < 255 && Xs > 0;) {
        const Ms = ds(Xs + 1),
          qs = gs >> 3,
          Ps = (1 << Ms + 1) - 1;
        let as = (ss[qs] | ss[qs + 1] << 8 | ss[qs + 2] << 16) >> (7 & gs) & Ps;
        const Ys = (1 << Ms) - 1,
          bs = Ps - Xs - 1,
          vs = as & Ys;
        if (vs < bs ? (gs += Ms, as = vs) : (gs += Ms + 1, as > Ys && (as -= bs)), ts[++os] = --as, -1 == as ? (Xs += as, Qs[--is] = os) : Xs -= as, !as)
          do {
            const Ms = gs >> 3;
            Bs = (ss[Ms] | ss[Ms + 1] << 8) >> (7 & gs) & 3, gs += 2, os += Bs
          } while (3 == Bs)
      }(os > 255 || Xs) && Fs(0);
      let Es = 0;
      const cs = (zs >> 1) + (zs >> 3) + 3,
        Ss = zs - 1;
      for (let Ms = 0; Ms <= os; ++Ms) {
        const ss = ts[Ms];
        if (ss < 1) Gs[Ms] = -ss;
        else
          for (Os = 0; Os < ss; ++Os) {
            Qs[Es] = Ms;
            do {
              Es = Es + cs & Ss
            } while (Es >= is)
          }
      }
      for (Es && Fs(0), Os = 0; Os < zs; ++Os) {
        const ss = Gs[Qs[Os]]++,
          Ms = Ws[Os] = vs - ds(ss);
        Zs[Os] = (ss << Ms) - zs
      }
      return [gs + 7 >> 3, {
        b: vs,
        s: Qs,
        n: Ws,
        t: Zs
      }]
    },
    Bs = os(new qs([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Os = os(new qs([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    is = os(new qs([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Ds = (ss, Ms) => {
      const qs = ss.length,
        Ps = new Ys(qs);
      for (let as = 0; as < qs; ++as) Ps[as] = Ms, Ms += 1 << ss[as];
      return Ps
    },
    ts = new qs(new Ys([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Gs = Ds(ts, 0),
    Zs = new qs(new Ys([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Us = Ds(Zs, 3),
    Qs = (ss, Ms, qs) => {
      const Ps = ss.length,
        as = Ms.length,
        Ys = ss[Ps - 1],
        bs = (1 << qs.b) - 1,
        gs = -qs.b;
      Ys || Fs(0);
      let vs = 0,
        zs = qs.b,
        Xs = (Ps << 3) - 8 + ds(Ys) - zs,
        os = -1;
      for (; Xs > gs && os < as;) {
        const Ps = Xs >> 3;
        vs = (vs << zs | (ss[Ps] | ss[Ps + 1] << 8 | ss[Ps + 2] << 16) >> (7 & Xs)) & bs, Ms[++os] = qs.s[vs], Xs -= zs = qs.n[vs]
      }
      Xs == gs && os + 1 == as || Fs(0)
    },
    Ws = (ss, Ms, qs) => {
      let Ps = 6;
      const as = Ms.length + 3 >> 2,
        Ys = as << 1,
        bs = as + Ys;
      Qs(ss.subarray(Ps, Ps += ss[0] | ss[1] << 8), Ms.subarray(0, as), qs), Qs(ss.subarray(Ps, Ps += ss[2] | ss[3] << 8), Ms.subarray(as, Ys), qs), Qs(ss.subarray(Ps, Ps += ss[4] | ss[5] << 8), Ms.subarray(Ys, bs), qs), Qs(ss.subarray(Ps), Ms.subarray(bs), qs)
    },
    Es = (ss, Ms, as) => {
      let Ys = Ms.b;
      const vs = ss[Ys],
        zs = vs >> 1 & 3;
      Ms.l = 1 & vs;
      const Xs = vs >> 3 | ss[Ys + 1] << 5 | ss[Ys + 2] << 13,
        Ds = (Ys += 3) + Xs;
      if (1 == zs) {
        if (Ys >= ss.length) return;
        return Ms.b = Ys + 1, as ? (gs(as, ss[Ys], Ms.y, Ms.y += Xs), as) : gs(new qs(Xs), ss[Ys])
      }
      if (!(Ds > ss.length)) {
        if (0 == zs) return Ms.b = Ds, as ? (as.set(ss.subarray(Ys, Ds), Ms.y), Ms.y += Xs, as) : bs(ss, Ys, Ds);
        if (2 == zs) {
          const vs = ss[Ys],
            zs = 3 & vs,
            Xs = vs >> 2 & 3;
          let Es = vs >> 4,
            cs = 0,
            Ss = 0;
          zs < 2 ? 1 & Xs ? Es |= ss[++Ys] << 4 | (2 & Xs && ss[++Ys] << 12) : Es = vs >> 3 : (Ss = Xs, Xs < 2 ? (Es |= (63 & ss[++Ys]) << 4, cs = ss[Ys] >> 6 | ss[++Ys] << 2) : 2 == Xs ? (Es |= ss[++Ys] << 4 | (3 & ss[++Ys]) << 12, cs = ss[Ys] >> 2 | ss[++Ys] << 6) : (Es |= ss[++Ys] << 4 | (63 & ss[++Ys]) << 12, cs = ss[Ys] >> 6 | ss[++Ys] << 2 | ss[++Ys] << 10)), ++Ys;
          let ps = as ? as.subarray(Ms.y, Ms.y + Ms.m) : new qs(Ms.m),
            Hs = ps.length - Es;
          if (Hs < 0 && Fs(0), 0 == zs) ps.set(ss.subarray(Ys, Ys += Es), Hs);
          else if (1 == zs) gs(ps, ss[Ys++], Hs);
          else {
            let as = Ms.h;
            if (2 == zs) {
              const bs = ((ss, Ms) => {
                let as = 0,
                  Ys = -1;
                const bs = new qs(292),
                  vs = ss[Ms],
                  zs = bs.subarray(0, 256),
                  Xs = bs.subarray(256, 268),
                  Bs = new Ps(bs.buffer, 268);
                if (vs < 128) {
                  const [qs, Ps] = os(ss, Ms + 1, 6), as = qs << 3, bs = ss[Ms += vs];
                  bs || Fs(0);
                  let gs = 0,
                    Xs = 0,
                    Bs = Ps.b,
                    Os = Bs,
                    is = (++Ms << 3) - 8 + ds(bs);
                  for (; Ys > 254 && Fs(0), is -= Bs, !(is < as);) {
                    let Ms = is >> 3;
                    if (gs += (ss[Ms] | ss[Ms + 1] << 8) >> (7 & is) & (1 << Bs) - 1, zs[++Ys] = Ps.s[gs], is -= Os, is < as) break;
                    Ms = is >> 3, Xs += (ss[Ms] | ss[Ms + 1] << 8) >> (7 & is) & (1 << Os) - 1, zs[++Ys] = Ps.s[Xs], Bs = Ps.n[gs], gs = Ps.t[gs], Os = Ps.n[Xs], Xs = Ps.t[Xs]
                  }++Ys > 255 && Fs(0)
                } else {
                  for (Ys = vs - 127; as < Ys; as += 2) {
                    const qs = ss[++Ms];
                    zs[as] = qs >> 4, zs[as + 1] = 15 & qs
                  }++Ms
                }
                let Os = 0;
                for (as = 0; as < Ys; ++as) {
                  const ss = zs[as];
                  ss > 11 && Fs(0), Os += ss && 1 << ss - 1
                }
                const is = ds(Os) + 1,
                  Ds = 1 << is,
                  ts = Ds - Os;
                for (ts & ts - 1 && Fs(0), zs[Ys++] = ds(ts) + 1, as = 0; as < Ys; ++as) {
                  const ss = zs[as];
                  ++Xs[zs[as] = ss && is + 1 - ss]
                }
                const Gs = new qs(Ds << 1),
                  Zs = Gs.subarray(0, Ds),
                  Us = Gs.subarray(Ds);
                for (Bs[is] = 0, as = is; as > 0; --as) {
                  const ss = Bs[as];
                  gs(Us, as, ss, Bs[as - 1] = ss + Xs[as] * (1 << is - as))
                }
                for (Bs[0] != Ds && Fs(0), as = 0; as < Ys; ++as) {
                  const ss = zs[as];
                  if (ss) {
                    const Ms = Bs[ss];
                    gs(Zs, as, Ms, Bs[ss] = Ms + (1 << is - ss))
                  }
                }
                return [Ms, {
                  n: Us,
                  b: is,
                  s: Zs
                }]
              })(ss, Ys);
              cs += Ys - (Ys = bs[0]), Ms.h = as = bs[1]
            } else as || Fs(0);
            (Ss ? Ws : Qs)(ss.subarray(Ys, Ys += cs), ps.subarray(Hs), as)
          }
          let Ks = ss[Ys++];
          if (Ks) {
            255 == Ks ? Ks = 32512 + (ss[Ys++] | ss[Ys++] << 8) : Ks > 127 && (Ks = Ks - 128 << 8 | ss[Ys++]);
            const gs = ss[Ys++];
            3 & gs && Fs(0);
            const vs = [Os, is, Bs];
            for (let as = 2; as > -1; --as) {
              const bs = gs >> 2 + (as << 1) & 3;
              if (1 == bs) {
                const Ms = new qs([0, 0, ss[Ys++]]);
                vs[as] = {
                  s: Ms.subarray(2, 3),
                  n: Ms.subarray(0, 1),
                  t: new Ps(Ms.buffer, 0, 1),
                  b: 0
                }
              } else 2 == bs ? [Ys, vs[as]] = os(ss, Ys, 9 - (1 & as)) : 3 == bs && (Ms.t || Fs(0), vs[as] = Ms.t[as])
            }
            const [zs, Xs, Qs] = Ms.t = vs, Ws = ss[Ds - 1];
            Ws || Fs(0);
            let Es = (Ds << 3) - 8 + ds(Ws) - Qs.b,
              cs = Es >> 3,
              Ss = 0,
              ns = (ss[cs] | ss[cs + 1] << 8) >> (7 & Es) & (1 << Qs.b) - 1;
            cs = (Es -= Xs.b) >> 3;
            let Is = (ss[cs] | ss[cs + 1] << 8) >> (7 & Es) & (1 << Xs.b) - 1;
            cs = (Es -= zs.b) >> 3;
            let ks = (ss[cs] | ss[cs + 1] << 8) >> (7 & Es) & (1 << zs.b) - 1;
            for (++Ks; --Ks;) {
              const qs = Qs.s[ns],
                Ps = Qs.n[ns],
                as = zs.s[ks],
                Ys = zs.n[ks],
                bs = Xs.s[Is],
                gs = Xs.n[Is];
              cs = (Es -= bs) >> 3;
              const vs = 1 << bs;
              let ds = vs + ((ss[cs] | ss[cs + 1] << 8 | ss[cs + 2] << 16 | ss[cs + 3] << 24) >>> (7 & Es) & vs - 1);
              cs = (Es -= Zs[as]) >> 3;
              let os = Us[as] + ((ss[cs] | ss[cs + 1] << 8 | ss[cs + 2] << 16) >> (7 & Es) & (1 << Zs[as]) - 1);
              cs = (Es -= ts[qs]) >> 3;
              const Bs = Gs[qs] + ((ss[cs] | ss[cs + 1] << 8 | ss[cs + 2] << 16) >> (7 & Es) & (1 << ts[qs]) - 1);
              if ((Es < 0 || Hs + Bs > ps.length || Ss + Bs + os > ps.length) && Fs(0), cs = (Es -= Ps) >> 3, ns = Qs.t[ns] + ((ss[cs] | ss[cs + 1] << 8) >> (7 & Es) & (1 << Ps) - 1), cs = (Es -= Ys) >> 3, ks = zs.t[ks] + ((ss[cs] | ss[cs + 1] << 8) >> (7 & Es) & (1 << Ys) - 1), cs = (Es -= gs) >> 3, Is = Xs.t[Is] + ((ss[cs] | ss[cs + 1] << 8) >> (7 & Es) & (1 << gs) - 1), ds > 3) Ms.o[2] = Ms.o[1], Ms.o[1] = Ms.o[0], Ms.o[0] = ds -= 3;
              else {
                const ss = ds - (0 != Bs);
                ss ? (ds = 3 == ss ? Ms.o[0] - 1 : Ms.o[ss], ss > 1 && (Ms.o[2] = Ms.o[1]), Ms.o[1] = Ms.o[0], Ms.o[0] = ds) : ds = Ms.o[0]
              }
              for (let ss = 0; ss < Bs; ++ss) ps[Ss + ss] = ps[Hs + ss];
              Ss += Bs, Hs += Bs;
              let Os = Ss - ds;
              if (Os < 0) {
                let ss = -Os;
                const qs = Ms.e + Os;
                qs < 0 && Fs(4), ss > os && (ss = os);
                for (let Ps = 0; Ps < ss; ++Ps) ps[Ss + Ps] = Ms.w[qs + Ps];
                Ss += ss, os -= ss, Os = 0
              }
              for (let ss = 0; ss < os; ++ss) ps[Ss + ss] = ps[Os + ss];
              Ss += os
            }
            if (Ss != Hs)
              for (; Hs < ps.length;) ps[Ss++] = ps[Hs++];
            else Ss = ps.length;
            as ? Ms.y += Ss : ps = bs(ps, 0, Ss)
          } else if (as) {
            if (Ms.y += Es, Hs)
              for (let ss = 0; ss < Es; ++ss) ps[ss] = ps[Hs + ss]
          } else Hs && (ps = bs(ps, Hs));
          return Ms.b = Ds, ps
        }
        Fs(2)
      }
    };
  class cs {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    fb = 0;
    needed = 18;
    size;
    constructor(ss) {
      this.size = ss
    }
    push(ss) {
      if (this.done) return;
      if (this.parts.push(ss), this.fb += ss.length, this.fb < this.needed) return;
      const Ms = ((ss, Ms) => {
        if (1 == ss.length) return ss[0];
        const Ps = new qs(Ms);
        for (let qs = 0, as = 0; qs < ss.length; ++qs) {
          const Ms = ss[qs];
          Ps.set(Ms, as), as += Ms.length
        }
        return Ps
      })(this.parts, this.fb);
      let Ps = this.st;
      if (!Ps) {
        const ss = Xs(Ms, new qs(0));
        "number" != typeof ss && ss.u === this.size || Fs(0, `not a zstd frame of ${this.size} bytes`), Ps = this.st = Xs(Ms, 1), Ps.e = 0, this.output = Ps.w
      }
      for (;;) {
        const ss = Ms.length - Ps.b;
        if (ss < 3) {
          this.needed = 3;
          break
        }
        const qs = Ms[Ps.b],
          as = qs >> 1 & 3;
        3 == as && Fs(2);
        const Ys = qs >> 3 | Ms[Ps.b + 1] << 5 | Ms[Ps.b + 2] << 13;
        Ys > Ps.m && Fs(0), 0 == as && Ps.y + Ys > Ps.u && Fs(0);
        const bs = 1 == as ? 4 : 3 + Ys;
        if (ss < bs) {
          this.needed = bs;
          break
        }
        if (Es(Ms, Ps, Ps.w) || Fs(5), Ps.e = Ps.y, (Ps.y > Ps.u || Ps.l && Ps.y != Ps.u) && Fs(0), Ps.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Ps.y;
      const as = Ms.subarray(Ps.b);
      this.parts = as.length ? [as] : [], this.fb = as.length, Ps.b = 0
    }
  }
  class Ss {
    post;
    href = "";
    sX = null;
    given = 0;
    stopped = !1;
    constructor(ss) {
      this.post = ss
    }
    take(Ms) {
      if (!this.stopped) try {
        this.answer(Ms)
      } catch (qs) {
        this.stop(qs instanceof RangeError ? `out of memory decoding ${this.href}: ${ss(qs)}` : `${this.href} did not decode: ${ss(qs)}`)
      }
    }
    answer(ss) {
      if (null === this.sX) {
        const [Ms, qs] = ss;
        return this.href = Ms, void(this.sX = new cs(qs))
      }
      if (null === ss) return void this.stop(`${this.href} ended before its module did`);
      const Ms = this.sX;
      Ms.push(ss);
      const {
        output: qs,
        decoded: Ps
      } = Ms;
      if (null !== qs && Ps > this.given) {
        const ss = qs.slice(this.given, Ps).buffer;
        this.given = Ps, this.post(ss, [ss])
      }
      Ms.done && this.stop(!0)
    }
    stop(ss) {
      this.stopped = !0, this.post(ss)
    }
  }
  const ps = globalThis.WorkerGlobalScope;
  if (void 0 !== ps && globalThis instanceof ps) {
    const ss = globalThis,
      Ms = new Ss((function(Ms) {
        let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ss.postMessage(Ms, qs)
      }));
    ss.addEventListener("message", (ss => {
      let {
        data: qs
      } = ss;
      Ms.take(qs)
    }))
  }
})();