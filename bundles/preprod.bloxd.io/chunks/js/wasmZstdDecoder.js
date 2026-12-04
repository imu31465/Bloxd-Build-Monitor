(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        ds = __webpack_require__.e,
        xs = {},
        fs = {};
      __webpack_require__.u = function(ds) {
        return ss(ds) + (xs.hasOwnProperty(ds) ? "?" + xs[ds] : "")
      }, __webpack_require__.e = function(Bs) {
        return ds(Bs).catch((function(ds) {
          var Gs = fs.hasOwnProperty(Bs) ? fs[Bs] : 4;
          if (Gs < 1) {
            var Ys = ss(Bs);
            if (ds.message = "Loading chunk " + Bs + " failed after 4 retries.\n(" + Ys + ")", ds.request = Ys, xs[Bs] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete fs[Bs]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ds.code) {
              var Xs = __webpack_require__.miniCssF(Bs);
              ds.message = ds.message.replace("Loading chunk", "Loading CSS chunk").replace(Ys, Xs), ds.request = Xs, "function" === typeof reportError ? reportError(ds) : console.error(ds);
              var rs = [];
              return __webpack_require__.f.j(Bs, rs), Promise.all(rs)
            }
            throw ds
          }
          return new Promise((function(ss) {
            var ds = 4 - Gs + 1;
            setTimeout((function() {
              var ds = "cache-bust=" + Date.now();
              xs[Bs] = ds, fs[Bs] = Gs - 1, ss(__webpack_require__.e(Bs))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(ds))
          }))
        }))
      }
    }
  })();

  function ss(ss) {
    return ss instanceof Error ? ss.message : String(ss)
  }
  const ds = ArrayBuffer,
    xs = Uint8Array,
    fs = Uint16Array,
    Bs = Int16Array,
    Gs = Int32Array,
    Ys = (ss, ds, fs) => {
      if (xs.prototype.slice) return xs.prototype.slice.call(ss, ds, fs);
      (null == ds || ds < 0) && (ds = 0), (null == fs || fs > ss.length) && (fs = ss.length);
      const Bs = new xs(fs - ds);
      return Bs.set(ss.subarray(ds, fs)), Bs
    },
    Xs = (ss, ds, fs, Bs) => {
      if (xs.prototype.fill) return xs.prototype.fill.call(ss, ds, fs, Bs);
      for ((null == fs || fs < 0) && (fs = 0), (null == Bs || Bs > ss.length) && (Bs = ss.length); fs < Bs; ++fs) ss[fs] = ds;
      return ss
    },
    rs = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Es = (ss, ds, xs) => {
      const fs = new Error(ds || rs[ss]);
      if (fs.code = ss, Error.captureStackTrace && Error.captureStackTrace(fs, Es), !xs) throw fs;
      return fs
    },
    qs = (ss, ds, xs) => {
      let fs = 0,
        Bs = 0;
      for (; fs < xs; ++fs) Bs |= ss[ds++] << (fs << 3);
      return Bs
    },
    Ns = (ss, ds) => {
      const fs = ss[0] | ss[1] << 8 | ss[2] << 16;
      if (3126568 == fs && 253 == ss[3]) {
        const fs = ss[4],
          Bs = fs >> 5 & 1,
          Ys = fs >> 2 & 1,
          Xs = 3 & fs,
          rs = fs >> 6;
        8 & fs && Es(0);
        let Ns = 6 - Bs;
        const Ks = 3 == Xs ? 4 : Xs,
          ws = qs(ss, Ns, Ks);
        Ns += Ks;
        const Ls = rs ? 1 << rs : Bs,
          Vs = qs(ss, Ns, Ls) + (1 == rs && 256);
        let Fs = Vs;
        if (!Bs) {
          const ds = 1 << 10 + (ss[5] >> 3);
          Fs = ds + (ds >> 3) * (7 & ss[5])
        }
        Fs > 2145386496 && Es(1);
        const is = new xs((1 == ds ? Vs || Fs : ds ? 0 : Fs) + 12);
        return is[0] = 1, is[4] = 4, is[8] = 8, {
          b: Ns + Ls,
          y: 0,
          l: 0,
          d: ws,
          w: ds && 1 != ds ? ds : is.subarray(12),
          e: Fs,
          o: new Gs(is.buffer, 0, 3),
          u: Vs,
          c: Ys,
          m: Math.min(131072, Fs)
        }
      }
      if (25481893 == (fs >> 4 | ss[3] << 20)) return 8 + (((Bs = ss)[Ys = 4] | Bs[Ys + 1] << 8 | Bs[Ys + 2] << 16 | Bs[Ys + 3] << 24) >>> 0);
      var Bs, Ys;
      Es(0)
    },
    Ks = ss => {
      let ds = 0;
      for (; 1 << ds <= ss; ++ds);
      return ds - 1
    },
    ws = (ss, Gs, Ys) => {
      let Xs = 4 + (Gs << 3);
      const rs = 5 + (15 & ss[Gs]);
      rs > Ys && Es(3);
      const qs = 1 << rs;
      let Ns = qs,
        ws = -1,
        Ls = -1,
        Vs = -1,
        Fs = qs;
      const is = new ds(512 + (qs << 2)),
        Os = new Bs(is, 0, 256),
        ps = new fs(is, 0, 256),
        us = new fs(is, 512, qs),
        gs = 512 + (qs << 1),
        es = new xs(is, gs, qs),
        Rs = new xs(is, gs + qs);
      for (; ws < 255 && Ns > 0;) {
        const ds = Ks(Ns + 1),
          xs = Xs >> 3,
          fs = (1 << ds + 1) - 1;
        let Bs = (ss[xs] | ss[xs + 1] << 8 | ss[xs + 2] << 16) >> (7 & Xs) & fs;
        const Gs = (1 << ds) - 1,
          Ys = fs - Ns - 1,
          rs = Bs & Gs;
        if (rs < Ys ? (Xs += ds, Bs = rs) : (Xs += ds + 1, Bs > Gs && (Bs -= Ys)), Os[++ws] = --Bs, -1 == Bs ? (Ns += Bs, es[--Fs] = ws) : Ns -= Bs, !Bs)
          do {
            const ds = Xs >> 3;
            Ls = (ss[ds] | ss[ds + 1] << 8) >> (7 & Xs) & 3, Xs += 2, ws += Ls
          } while (3 == Ls)
      }(ws > 255 || Ns) && Es(0);
      let Ss = 0;
      const bs = (qs >> 1) + (qs >> 3) + 3,
        Ws = qs - 1;
      for (let ds = 0; ds <= ws; ++ds) {
        const ss = Os[ds];
        if (ss < 1) ps[ds] = -ss;
        else
          for (Vs = 0; Vs < ss; ++Vs) {
            es[Ss] = ds;
            do {
              Ss = Ss + bs & Ws
            } while (Ss >= Fs)
          }
      }
      for (Ss && Es(0), Vs = 0; Vs < qs; ++Vs) {
        const ss = ps[es[Vs]]++,
          ds = Rs[Vs] = rs - Ks(ss);
        us[Vs] = (ss << ds) - qs
      }
      return [Xs + 7 >> 3, {
        b: rs,
        s: es,
        n: Rs,
        t: us
      }]
    },
    Ls = ws(new xs([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Vs = ws(new xs([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Fs = ws(new xs([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    is = (ss, ds) => {
      const xs = ss.length,
        fs = new Gs(xs);
      for (let Bs = 0; Bs < xs; ++Bs) fs[Bs] = ds, ds += 1 << ss[Bs];
      return fs
    },
    Os = new xs(new Gs([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    ps = is(Os, 0),
    us = new xs(new Gs([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    gs = is(us, 3),
    es = (ss, ds, xs) => {
      const fs = ss.length,
        Bs = ds.length,
        Gs = ss[fs - 1],
        Ys = (1 << xs.b) - 1,
        Xs = -xs.b;
      Gs || Es(0);
      let rs = 0,
        qs = xs.b,
        Ns = (fs << 3) - 8 + Ks(Gs) - qs,
        ws = -1;
      for (; Ns > Xs && ws < Bs;) {
        const fs = Ns >> 3;
        rs = (rs << qs | (ss[fs] | ss[fs + 1] << 8 | ss[fs + 2] << 16) >> (7 & Ns)) & Ys, ds[++ws] = xs.s[rs], Ns -= qs = xs.n[rs]
      }
      Ns == Xs && ws + 1 == Bs || Es(0)
    },
    Rs = (ss, ds, xs) => {
      let fs = 6;
      const Bs = ds.length + 3 >> 2,
        Gs = Bs << 1,
        Ys = Bs + Gs;
      es(ss.subarray(fs, fs += ss[0] | ss[1] << 8), ds.subarray(0, Bs), xs), es(ss.subarray(fs, fs += ss[2] | ss[3] << 8), ds.subarray(Bs, Gs), xs), es(ss.subarray(fs, fs += ss[4] | ss[5] << 8), ds.subarray(Gs, Ys), xs), es(ss.subarray(fs), ds.subarray(Ys), xs)
    },
    Ss = (ss, ds, Bs) => {
      let Gs = ds.b;
      const rs = ss[Gs],
        qs = rs >> 1 & 3;
      ds.l = 1 & rs;
      const Ns = rs >> 3 | ss[Gs + 1] << 5 | ss[Gs + 2] << 13,
        is = (Gs += 3) + Ns;
      if (1 == qs) {
        if (Gs >= ss.length) return;
        return ds.b = Gs + 1, Bs ? (Xs(Bs, ss[Gs], ds.y, ds.y += Ns), Bs) : Xs(new xs(Ns), ss[Gs])
      }
      if (!(is > ss.length)) {
        if (0 == qs) return ds.b = is, Bs ? (Bs.set(ss.subarray(Gs, is), ds.y), ds.y += Ns, Bs) : Ys(ss, Gs, is);
        if (2 == qs) {
          const rs = ss[Gs],
            qs = 3 & rs,
            Ns = rs >> 2 & 3;
          let Ss = rs >> 4,
            bs = 0,
            Ws = 0;
          qs < 2 ? 1 & Ns ? Ss |= ss[++Gs] << 4 | (2 & Ns && ss[++Gs] << 12) : Ss = rs >> 3 : (Ws = Ns, Ns < 2 ? (Ss |= (63 & ss[++Gs]) << 4, bs = ss[Gs] >> 6 | ss[++Gs] << 2) : 2 == Ns ? (Ss |= ss[++Gs] << 4 | (3 & ss[++Gs]) << 12, bs = ss[Gs] >> 2 | ss[++Gs] << 6) : (Ss |= ss[++Gs] << 4 | (63 & ss[++Gs]) << 12, bs = ss[Gs] >> 6 | ss[++Gs] << 2 | ss[++Gs] << 10)), ++Gs;
          let cs = Bs ? Bs.subarray(ds.y, ds.y + ds.m) : new xs(ds.m),
            Hs = cs.length - Ss;
          if (Hs < 0 && Es(0), 0 == qs) cs.set(ss.subarray(Gs, Gs += Ss), Hs);
          else if (1 == qs) Xs(cs, ss[Gs++], Hs);
          else {
            let Bs = ds.h;
            if (2 == qs) {
              const Ys = ((ss, ds) => {
                let Bs = 0,
                  Gs = -1;
                const Ys = new xs(292),
                  rs = ss[ds],
                  qs = Ys.subarray(0, 256),
                  Ns = Ys.subarray(256, 268),
                  Ls = new fs(Ys.buffer, 268);
                if (rs < 128) {
                  const [xs, fs] = ws(ss, ds + 1, 6), Bs = xs << 3, Ys = ss[ds += rs];
                  Ys || Es(0);
                  let Xs = 0,
                    Ns = 0,
                    Ls = fs.b,
                    Vs = Ls,
                    Fs = (++ds << 3) - 8 + Ks(Ys);
                  for (; Gs > 254 && Es(0), Fs -= Ls, !(Fs < Bs);) {
                    let ds = Fs >> 3;
                    if (Xs += (ss[ds] | ss[ds + 1] << 8) >> (7 & Fs) & (1 << Ls) - 1, qs[++Gs] = fs.s[Xs], Fs -= Vs, Fs < Bs) break;
                    ds = Fs >> 3, Ns += (ss[ds] | ss[ds + 1] << 8) >> (7 & Fs) & (1 << Vs) - 1, qs[++Gs] = fs.s[Ns], Ls = fs.n[Xs], Xs = fs.t[Xs], Vs = fs.n[Ns], Ns = fs.t[Ns]
                  }++Gs > 255 && Es(0)
                } else {
                  for (Gs = rs - 127; Bs < Gs; Bs += 2) {
                    const xs = ss[++ds];
                    qs[Bs] = xs >> 4, qs[Bs + 1] = 15 & xs
                  }++ds
                }
                let Vs = 0;
                for (Bs = 0; Bs < Gs; ++Bs) {
                  const ss = qs[Bs];
                  ss > 11 && Es(0), Vs += ss && 1 << ss - 1
                }
                const Fs = Ks(Vs) + 1,
                  is = 1 << Fs,
                  Os = is - Vs;
                for (Os & Os - 1 && Es(0), qs[Gs++] = Ks(Os) + 1, Bs = 0; Bs < Gs; ++Bs) {
                  const ss = qs[Bs];
                  ++Ns[qs[Bs] = ss && Fs + 1 - ss]
                }
                const ps = new xs(is << 1),
                  us = ps.subarray(0, is),
                  gs = ps.subarray(is);
                for (Ls[Fs] = 0, Bs = Fs; Bs > 0; --Bs) {
                  const ss = Ls[Bs];
                  Xs(gs, Bs, ss, Ls[Bs - 1] = ss + Ns[Bs] * (1 << Fs - Bs))
                }
                for (Ls[0] != is && Es(0), Bs = 0; Bs < Gs; ++Bs) {
                  const ss = qs[Bs];
                  if (ss) {
                    const ds = Ls[ss];
                    Xs(us, Bs, ds, Ls[ss] = ds + (1 << Fs - ss))
                  }
                }
                return [ds, {
                  n: gs,
                  b: Fs,
                  s: us
                }]
              })(ss, Gs);
              bs += Gs - (Gs = Ys[0]), ds.h = Bs = Ys[1]
            } else Bs || Es(0);
            (Ws ? Rs : es)(ss.subarray(Gs, Gs += bs), cs.subarray(Hs), Bs)
          }
          let vs = ss[Gs++];
          if (vs) {
            255 == vs ? vs = 32512 + (ss[Gs++] | ss[Gs++] << 8) : vs > 127 && (vs = vs - 128 << 8 | ss[Gs++]);
            const Xs = ss[Gs++];
            3 & Xs && Es(0);
            const rs = [Vs, Fs, Ls];
            for (let Bs = 2; Bs > -1; --Bs) {
              const Ys = Xs >> 2 + (Bs << 1) & 3;
              if (1 == Ys) {
                const ds = new xs([0, 0, ss[Gs++]]);
                rs[Bs] = {
                  s: ds.subarray(2, 3),
                  n: ds.subarray(0, 1),
                  t: new fs(ds.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Ys ? [Gs, rs[Bs]] = ws(ss, Gs, 9 - (1 & Bs)) : 3 == Ys && (ds.t || Es(0), rs[Bs] = ds.t[Bs])
            }
            const [qs, Ns, es] = ds.t = rs, Rs = ss[is - 1];
            Rs || Es(0);
            let Ss = (is << 3) - 8 + Ks(Rs) - es.b,
              bs = Ss >> 3,
              Ws = 0,
              Us = (ss[bs] | ss[bs + 1] << 8) >> (7 & Ss) & (1 << es.b) - 1;
            bs = (Ss -= Ns.b) >> 3;
            let Ts = (ss[bs] | ss[bs + 1] << 8) >> (7 & Ss) & (1 << Ns.b) - 1;
            bs = (Ss -= qs.b) >> 3;
            let ys = (ss[bs] | ss[bs + 1] << 8) >> (7 & Ss) & (1 << qs.b) - 1;
            for (++vs; --vs;) {
              const xs = es.s[Us],
                fs = es.n[Us],
                Bs = qs.s[ys],
                Gs = qs.n[ys],
                Ys = Ns.s[Ts],
                Xs = Ns.n[Ts];
              bs = (Ss -= Ys) >> 3;
              const rs = 1 << Ys;
              let Ks = rs + ((ss[bs] | ss[bs + 1] << 8 | ss[bs + 2] << 16 | ss[bs + 3] << 24) >>> (7 & Ss) & rs - 1);
              bs = (Ss -= us[Bs]) >> 3;
              let ws = gs[Bs] + ((ss[bs] | ss[bs + 1] << 8 | ss[bs + 2] << 16) >> (7 & Ss) & (1 << us[Bs]) - 1);
              bs = (Ss -= Os[xs]) >> 3;
              const Ls = ps[xs] + ((ss[bs] | ss[bs + 1] << 8 | ss[bs + 2] << 16) >> (7 & Ss) & (1 << Os[xs]) - 1);
              if ((Ss < 0 || Hs + Ls > cs.length || Ws + Ls + ws > cs.length) && Es(0), bs = (Ss -= fs) >> 3, Us = es.t[Us] + ((ss[bs] | ss[bs + 1] << 8) >> (7 & Ss) & (1 << fs) - 1), bs = (Ss -= Gs) >> 3, ys = qs.t[ys] + ((ss[bs] | ss[bs + 1] << 8) >> (7 & Ss) & (1 << Gs) - 1), bs = (Ss -= Xs) >> 3, Ts = Ns.t[Ts] + ((ss[bs] | ss[bs + 1] << 8) >> (7 & Ss) & (1 << Xs) - 1), Ks > 3) ds.o[2] = ds.o[1], ds.o[1] = ds.o[0], ds.o[0] = Ks -= 3;
              else {
                const ss = Ks - (0 != Ls);
                ss ? (Ks = 3 == ss ? ds.o[0] - 1 : ds.o[ss], ss > 1 && (ds.o[2] = ds.o[1]), ds.o[1] = ds.o[0], ds.o[0] = Ks) : Ks = ds.o[0]
              }
              for (let ss = 0; ss < Ls; ++ss) cs[Ws + ss] = cs[Hs + ss];
              Ws += Ls, Hs += Ls;
              let Vs = Ws - Ks;
              if (Vs < 0) {
                let ss = -Vs;
                const xs = ds.e + Vs;
                xs < 0 && Es(4), ss > ws && (ss = ws);
                for (let fs = 0; fs < ss; ++fs) cs[Ws + fs] = ds.w[xs + fs];
                Ws += ss, ws -= ss, Vs = 0
              }
              for (let ss = 0; ss < ws; ++ss) cs[Ws + ss] = cs[Vs + ss];
              Ws += ws
            }
            if (Ws != Hs)
              for (; Hs < cs.length;) cs[Ws++] = cs[Hs++];
            else Ws = cs.length;
            Bs ? ds.y += Ws : cs = Ys(cs, 0, Ws)
          } else if (Bs) {
            if (ds.y += Ss, Hs)
              for (let ss = 0; ss < Ss; ++ss) cs[ss] = cs[Hs + ss]
          } else Hs && (cs = Ys(cs, Hs));
          return ds.b = is, cs
        }
        Es(2)
      }
    };
  class bs {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    er = 0;
    needed = 18;
    size;
    constructor(ss) {
      this.size = ss
    }
    push(ss) {
      if (this.done) return;
      if (this.parts.push(ss), this.er += ss.length, this.er < this.needed) return;
      const ds = ((ss, ds) => {
        if (1 == ss.length) return ss[0];
        const fs = new xs(ds);
        for (let xs = 0, Bs = 0; xs < ss.length; ++xs) {
          const ds = ss[xs];
          fs.set(ds, Bs), Bs += ds.length
        }
        return fs
      })(this.parts, this.er);
      let fs = this.st;
      if (!fs) {
        const ss = Ns(ds, new xs(0));
        "number" != typeof ss && ss.u === this.size || Es(0, `not a zstd frame of ${this.size} bytes`), fs = this.st = Ns(ds, 1), fs.e = 0, this.output = fs.w
      }
      for (;;) {
        const ss = ds.length - fs.b;
        if (ss < 3) {
          this.needed = 3;
          break
        }
        const xs = ds[fs.b],
          Bs = xs >> 1 & 3;
        3 == Bs && Es(2);
        const Gs = xs >> 3 | ds[fs.b + 1] << 5 | ds[fs.b + 2] << 13;
        Gs > fs.m && Es(0), 0 == Bs && fs.y + Gs > fs.u && Es(0);
        const Ys = 1 == Bs ? 4 : 3 + Gs;
        if (ss < Ys) {
          this.needed = Ys;
          break
        }
        if (Ss(ds, fs, fs.w) || Es(5), fs.e = fs.y, (fs.y > fs.u || fs.l && fs.y != fs.u) && Es(0), fs.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = fs.y;
      const Bs = ds.subarray(fs.b);
      this.parts = Bs.length ? [Bs] : [], this.er = Bs.length, fs.b = 0
    }
  }
  class Ws {
    post;
    href = "";
    OE = null;
    given = 0;
    stopped = !1;
    constructor(ss) {
      this.post = ss
    }
    take(ds) {
      if (!this.stopped) try {
        this.answer(ds)
      } catch (xs) {
        this.stop(xs instanceof RangeError ? `out of memory decoding ${this.href}: ${ss(xs)}` : `${this.href} did not decode: ${ss(xs)}`)
      }
    }
    answer(ss) {
      if (null === this.OE) {
        const [ds, xs] = ss;
        return this.href = ds, void(this.OE = new bs(xs))
      }
      if (null === ss) return void this.stop(`${this.href} ended before its module did`);
      const ds = this.OE;
      ds.push(ss);
      const {
        output: xs,
        decoded: fs
      } = ds;
      if (null !== xs && fs > this.given) {
        const ss = xs.slice(this.given, fs).buffer;
        this.given = fs, this.post(ss, [ss])
      }
      ds.done && this.stop(!0)
    }
    stop(ss) {
      this.stopped = !0, this.post(ss)
    }
  }
  const cs = globalThis.WorkerGlobalScope;
  if (void 0 !== cs && globalThis instanceof cs) {
    const ss = globalThis,
      ds = new Ws((function(ds) {
        let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ss.postMessage(ds, xs)
      }));
    ss.addEventListener("message", (ss => {
      let {
        data: xs
      } = ss;
      ds.take(xs)
    }))
  }
})();