(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        Qs = __webpack_require__.e,
        fs = {},
        Ts = {};
      __webpack_require__.u = function(Qs) {
        return ss(Qs) + (fs.hasOwnProperty(Qs) ? "?" + fs[Qs] : "")
      }, __webpack_require__.e = function(ws) {
        return Qs(ws).catch((function(Qs) {
          var Ds = Ts.hasOwnProperty(ws) ? Ts[ws] : 4;
          if (Ds < 1) {
            var Ks = ss(ws);
            if (Qs.message = "Loading chunk " + ws + " failed after 4 retries.\n(" + Ks + ")", Qs.request = Ks, fs[ws] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Ts[ws]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Qs.code) {
              var ls = __webpack_require__.miniCssF(ws);
              Qs.message = Qs.message.replace("Loading chunk", "Loading CSS chunk").replace(Ks, ls), Qs.request = ls
            }
            throw Qs
          }
          return new Promise((function(ss) {
            var Qs = 4 - Ds + 1;
            setTimeout((function() {
              var Qs = "cache-bust=" + Date.now();
              fs[ws] = Qs, Ts[ws] = Ds - 1, ss(__webpack_require__.e(ws))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(Qs))
          }))
        }))
      }
    }
  })();

  function ss(ss) {
    return ss instanceof Error ? ss.message : String(ss)
  }
  const Qs = ArrayBuffer,
    fs = Uint8Array,
    Ts = Uint16Array,
    ws = Int16Array,
    Ds = Int32Array,
    Ks = (ss, Qs, Ts) => {
      if (fs.prototype.slice) return fs.prototype.slice.call(ss, Qs, Ts);
      (null == Qs || Qs < 0) && (Qs = 0), (null == Ts || Ts > ss.length) && (Ts = ss.length);
      const ws = new fs(Ts - Qs);
      return ws.set(ss.subarray(Qs, Ts)), ws
    },
    ls = (ss, Qs, Ts, ws) => {
      if (fs.prototype.fill) return fs.prototype.fill.call(ss, Qs, Ts, ws);
      for ((null == Ts || Ts < 0) && (Ts = 0), (null == ws || ws > ss.length) && (ws = ss.length); Ts < ws; ++Ts) ss[Ts] = Qs;
      return ss
    },
    Fs = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    vs = (ss, Qs, fs) => {
      const Ts = new Error(Qs || Fs[ss]);
      if (Ts.code = ss, Error.captureStackTrace && Error.captureStackTrace(Ts, vs), !fs) throw Ts;
      return Ts
    },
    Us = (ss, Qs, fs) => {
      let Ts = 0,
        ws = 0;
      for (; Ts < fs; ++Ts) ws |= ss[Qs++] << (Ts << 3);
      return ws
    },
    Hs = (ss, Qs) => {
      const Ts = ss[0] | ss[1] << 8 | ss[2] << 16;
      if (3126568 == Ts && 253 == ss[3]) {
        const Ts = ss[4],
          ws = Ts >> 5 & 1,
          Ks = Ts >> 2 & 1,
          ls = 3 & Ts,
          Fs = Ts >> 6;
        8 & Ts && vs(0);
        let Hs = 6 - ws;
        const as = 3 == ls ? 4 : ls,
          Bs = Us(ss, Hs, as);
        Hs += as;
        const Os = Fs ? 1 << Fs : ws,
          As = Us(ss, Hs, Os) + (1 == Fs && 256);
        let Ms = As;
        if (!ws) {
          const Qs = 1 << 10 + (ss[5] >> 3);
          Ms = Qs + (Qs >> 3) * (7 & ss[5])
        }
        Ms > 2145386496 && vs(1);
        const ys = new fs((1 == Qs ? As || Ms : Qs ? 0 : Ms) + 12);
        return ys[0] = 1, ys[4] = 4, ys[8] = 8, {
          b: Hs + Os,
          y: 0,
          l: 0,
          d: Bs,
          w: Qs && 1 != Qs ? Qs : ys.subarray(12),
          e: Ms,
          o: new Ds(ys.buffer, 0, 3),
          u: As,
          c: Ks,
          m: Math.min(131072, Ms)
        }
      }
      if (25481893 == (Ts >> 4 | ss[3] << 20)) return 8 + (((ws = ss)[Ks = 4] | ws[Ks + 1] << 8 | ws[Ks + 2] << 16 | ws[Ks + 3] << 24) >>> 0);
      var ws, Ks;
      vs(0)
    },
    as = ss => {
      let Qs = 0;
      for (; 1 << Qs <= ss; ++Qs);
      return Qs - 1
    },
    Bs = (ss, Ds, Ks) => {
      let ls = 4 + (Ds << 3);
      const Fs = 5 + (15 & ss[Ds]);
      Fs > Ks && vs(3);
      const Us = 1 << Fs;
      let Hs = Us,
        Bs = -1,
        Os = -1,
        As = -1,
        Ms = Us;
      const ys = new Qs(512 + (Us << 2)),
        es = new ws(ys, 0, 256),
        ns = new Ts(ys, 0, 256),
        Ns = new Ts(ys, 512, Us),
        cs = 512 + (Us << 1),
        Gs = new fs(ys, cs, Us),
        Cs = new fs(ys, cs + Us);
      for (; Bs < 255 && Hs > 0;) {
        const Qs = as(Hs + 1),
          fs = ls >> 3,
          Ts = (1 << Qs + 1) - 1;
        let ws = (ss[fs] | ss[fs + 1] << 8 | ss[fs + 2] << 16) >> (7 & ls) & Ts;
        const Ds = (1 << Qs) - 1,
          Ks = Ts - Hs - 1,
          Fs = ws & Ds;
        if (Fs < Ks ? (ls += Qs, ws = Fs) : (ls += Qs + 1, ws > Ds && (ws -= Ks)), es[++Bs] = --ws, -1 == ws ? (Hs += ws, Gs[--Ms] = Bs) : Hs -= ws, !ws)
          do {
            const Qs = ls >> 3;
            Os = (ss[Qs] | ss[Qs + 1] << 8) >> (7 & ls) & 3, ls += 2, Bs += Os
          } while (3 == Os)
      }(Bs > 255 || Hs) && vs(0);
      let ks = 0;
      const hs = (Us >> 1) + (Us >> 3) + 3,
        Zs = Us - 1;
      for (let Qs = 0; Qs <= Bs; ++Qs) {
        const ss = es[Qs];
        if (ss < 1) ns[Qs] = -ss;
        else
          for (As = 0; As < ss; ++As) {
            Gs[ks] = Qs;
            do {
              ks = ks + hs & Zs
            } while (ks >= Ms)
          }
      }
      for (ks && vs(0), As = 0; As < Us; ++As) {
        const ss = ns[Gs[As]]++,
          Qs = Cs[As] = Fs - as(ss);
        Ns[As] = (ss << Qs) - Us
      }
      return [ls + 7 >> 3, {
        b: Fs,
        s: Gs,
        n: Cs,
        t: Ns
      }]
    },
    Os = Bs(new fs([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    As = Bs(new fs([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Ms = Bs(new fs([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    ys = (ss, Qs) => {
      const fs = ss.length,
        Ts = new Ds(fs);
      for (let ws = 0; ws < fs; ++ws) Ts[ws] = Qs, Qs += 1 << ss[ws];
      return Ts
    },
    es = new fs(new Ds([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    ns = ys(es, 0),
    Ns = new fs(new Ds([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    cs = ys(Ns, 3),
    Gs = (ss, Qs, fs) => {
      const Ts = ss.length,
        ws = Qs.length,
        Ds = ss[Ts - 1],
        Ks = (1 << fs.b) - 1,
        ls = -fs.b;
      Ds || vs(0);
      let Fs = 0,
        Us = fs.b,
        Hs = (Ts << 3) - 8 + as(Ds) - Us,
        Bs = -1;
      for (; Hs > ls && Bs < ws;) {
        const Ts = Hs >> 3;
        Fs = (Fs << Us | (ss[Ts] | ss[Ts + 1] << 8 | ss[Ts + 2] << 16) >> (7 & Hs)) & Ks, Qs[++Bs] = fs.s[Fs], Hs -= Us = fs.n[Fs]
      }
      Hs == ls && Bs + 1 == ws || vs(0)
    },
    Cs = (ss, Qs, fs) => {
      let Ts = 6;
      const ws = Qs.length + 3 >> 2,
        Ds = ws << 1,
        Ks = ws + Ds;
      Gs(ss.subarray(Ts, Ts += ss[0] | ss[1] << 8), Qs.subarray(0, ws), fs), Gs(ss.subarray(Ts, Ts += ss[2] | ss[3] << 8), Qs.subarray(ws, Ds), fs), Gs(ss.subarray(Ts, Ts += ss[4] | ss[5] << 8), Qs.subarray(Ds, Ks), fs), Gs(ss.subarray(Ts), Qs.subarray(Ks), fs)
    },
    ks = (ss, Qs, ws) => {
      let Ds = Qs.b;
      const Fs = ss[Ds],
        Us = Fs >> 1 & 3;
      Qs.l = 1 & Fs;
      const Hs = Fs >> 3 | ss[Ds + 1] << 5 | ss[Ds + 2] << 13,
        ys = (Ds += 3) + Hs;
      if (1 == Us) {
        if (Ds >= ss.length) return;
        return Qs.b = Ds + 1, ws ? (ls(ws, ss[Ds], Qs.y, Qs.y += Hs), ws) : ls(new fs(Hs), ss[Ds])
      }
      if (!(ys > ss.length)) {
        if (0 == Us) return Qs.b = ys, ws ? (ws.set(ss.subarray(Ds, ys), Qs.y), Qs.y += Hs, ws) : Ks(ss, Ds, ys);
        if (2 == Us) {
          const Fs = ss[Ds],
            Us = 3 & Fs,
            Hs = Fs >> 2 & 3;
          let ks = Fs >> 4,
            hs = 0,
            Zs = 0;
          Us < 2 ? 1 & Hs ? ks |= ss[++Ds] << 4 | (2 & Hs && ss[++Ds] << 12) : ks = Fs >> 3 : (Zs = Hs, Hs < 2 ? (ks |= (63 & ss[++Ds]) << 4, hs = ss[Ds] >> 6 | ss[++Ds] << 2) : 2 == Hs ? (ks |= ss[++Ds] << 4 | (3 & ss[++Ds]) << 12, hs = ss[Ds] >> 2 | ss[++Ds] << 6) : (ks |= ss[++Ds] << 4 | (63 & ss[++Ds]) << 12, hs = ss[Ds] >> 6 | ss[++Ds] << 2 | ss[++Ds] << 10)), ++Ds;
          let Ls = ws ? ws.subarray(Qs.y, Qs.y + Qs.m) : new fs(Qs.m),
            ds = Ls.length - ks;
          if (ds < 0 && vs(0), 0 == Us) Ls.set(ss.subarray(Ds, Ds += ks), ds);
          else if (1 == Us) ls(Ls, ss[Ds++], ds);
          else {
            let ws = Qs.h;
            if (2 == Us) {
              const Ks = ((ss, Qs) => {
                let ws = 0,
                  Ds = -1;
                const Ks = new fs(292),
                  Fs = ss[Qs],
                  Us = Ks.subarray(0, 256),
                  Hs = Ks.subarray(256, 268),
                  Os = new Ts(Ks.buffer, 268);
                if (Fs < 128) {
                  const [fs, Ts] = Bs(ss, Qs + 1, 6), ws = fs << 3, Ks = ss[Qs += Fs];
                  Ks || vs(0);
                  let ls = 0,
                    Hs = 0,
                    Os = Ts.b,
                    As = Os,
                    Ms = (++Qs << 3) - 8 + as(Ks);
                  for (; Ds > 254 && vs(0), Ms -= Os, !(Ms < ws);) {
                    let Qs = Ms >> 3;
                    if (ls += (ss[Qs] | ss[Qs + 1] << 8) >> (7 & Ms) & (1 << Os) - 1, Us[++Ds] = Ts.s[ls], Ms -= As, Ms < ws) break;
                    Qs = Ms >> 3, Hs += (ss[Qs] | ss[Qs + 1] << 8) >> (7 & Ms) & (1 << As) - 1, Us[++Ds] = Ts.s[Hs], Os = Ts.n[ls], ls = Ts.t[ls], As = Ts.n[Hs], Hs = Ts.t[Hs]
                  }++Ds > 255 && vs(0)
                } else {
                  for (Ds = Fs - 127; ws < Ds; ws += 2) {
                    const fs = ss[++Qs];
                    Us[ws] = fs >> 4, Us[ws + 1] = 15 & fs
                  }++Qs
                }
                let As = 0;
                for (ws = 0; ws < Ds; ++ws) {
                  const ss = Us[ws];
                  ss > 11 && vs(0), As += ss && 1 << ss - 1
                }
                const Ms = as(As) + 1,
                  ys = 1 << Ms,
                  es = ys - As;
                for (es & es - 1 && vs(0), Us[Ds++] = as(es) + 1, ws = 0; ws < Ds; ++ws) {
                  const ss = Us[ws];
                  ++Hs[Us[ws] = ss && Ms + 1 - ss]
                }
                const ns = new fs(ys << 1),
                  Ns = ns.subarray(0, ys),
                  cs = ns.subarray(ys);
                for (Os[Ms] = 0, ws = Ms; ws > 0; --ws) {
                  const ss = Os[ws];
                  ls(cs, ws, ss, Os[ws - 1] = ss + Hs[ws] * (1 << Ms - ws))
                }
                for (Os[0] != ys && vs(0), ws = 0; ws < Ds; ++ws) {
                  const ss = Us[ws];
                  if (ss) {
                    const Qs = Os[ss];
                    ls(Ns, ws, Qs, Os[ss] = Qs + (1 << Ms - ss))
                  }
                }
                return [Qs, {
                  n: cs,
                  b: Ms,
                  s: Ns
                }]
              })(ss, Ds);
              hs += Ds - (Ds = Ks[0]), Qs.h = ws = Ks[1]
            } else ws || vs(0);
            (Zs ? Cs : Gs)(ss.subarray(Ds, Ds += hs), Ls.subarray(ds), ws)
          }
          let ts = ss[Ds++];
          if (ts) {
            255 == ts ? ts = 32512 + (ss[Ds++] | ss[Ds++] << 8) : ts > 127 && (ts = ts - 128 << 8 | ss[Ds++]);
            const ls = ss[Ds++];
            3 & ls && vs(0);
            const Fs = [As, Ms, Os];
            for (let ws = 2; ws > -1; --ws) {
              const Ks = ls >> 2 + (ws << 1) & 3;
              if (1 == Ks) {
                const Qs = new fs([0, 0, ss[Ds++]]);
                Fs[ws] = {
                  s: Qs.subarray(2, 3),
                  n: Qs.subarray(0, 1),
                  t: new Ts(Qs.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Ks ? [Ds, Fs[ws]] = Bs(ss, Ds, 9 - (1 & ws)) : 3 == Ks && (Qs.t || vs(0), Fs[ws] = Qs.t[ws])
            }
            const [Us, Hs, Gs] = Qs.t = Fs, Cs = ss[ys - 1];
            Cs || vs(0);
            let ks = (ys << 3) - 8 + as(Cs) - Gs.b,
              hs = ks >> 3,
              Zs = 0,
              rs = (ss[hs] | ss[hs + 1] << 8) >> (7 & ks) & (1 << Gs.b) - 1;
            hs = (ks -= Hs.b) >> 3;
            let us = (ss[hs] | ss[hs + 1] << 8) >> (7 & ks) & (1 << Hs.b) - 1;
            hs = (ks -= Us.b) >> 3;
            let Is = (ss[hs] | ss[hs + 1] << 8) >> (7 & ks) & (1 << Us.b) - 1;
            for (++ts; --ts;) {
              const fs = Gs.s[rs],
                Ts = Gs.n[rs],
                ws = Us.s[Is],
                Ds = Us.n[Is],
                Ks = Hs.s[us],
                ls = Hs.n[us];
              hs = (ks -= Ks) >> 3;
              const Fs = 1 << Ks;
              let as = Fs + ((ss[hs] | ss[hs + 1] << 8 | ss[hs + 2] << 16 | ss[hs + 3] << 24) >>> (7 & ks) & Fs - 1);
              hs = (ks -= Ns[ws]) >> 3;
              let Bs = cs[ws] + ((ss[hs] | ss[hs + 1] << 8 | ss[hs + 2] << 16) >> (7 & ks) & (1 << Ns[ws]) - 1);
              hs = (ks -= es[fs]) >> 3;
              const Os = ns[fs] + ((ss[hs] | ss[hs + 1] << 8 | ss[hs + 2] << 16) >> (7 & ks) & (1 << es[fs]) - 1);
              if ((ks < 0 || ds + Os > Ls.length || Zs + Os + Bs > Ls.length) && vs(0), hs = (ks -= Ts) >> 3, rs = Gs.t[rs] + ((ss[hs] | ss[hs + 1] << 8) >> (7 & ks) & (1 << Ts) - 1), hs = (ks -= Ds) >> 3, Is = Us.t[Is] + ((ss[hs] | ss[hs + 1] << 8) >> (7 & ks) & (1 << Ds) - 1), hs = (ks -= ls) >> 3, us = Hs.t[us] + ((ss[hs] | ss[hs + 1] << 8) >> (7 & ks) & (1 << ls) - 1), as > 3) Qs.o[2] = Qs.o[1], Qs.o[1] = Qs.o[0], Qs.o[0] = as -= 3;
              else {
                const ss = as - (0 != Os);
                ss ? (as = 3 == ss ? Qs.o[0] - 1 : Qs.o[ss], ss > 1 && (Qs.o[2] = Qs.o[1]), Qs.o[1] = Qs.o[0], Qs.o[0] = as) : as = Qs.o[0]
              }
              for (let ss = 0; ss < Os; ++ss) Ls[Zs + ss] = Ls[ds + ss];
              Zs += Os, ds += Os;
              let As = Zs - as;
              if (As < 0) {
                let ss = -As;
                const fs = Qs.e + As;
                fs < 0 && vs(4), ss > Bs && (ss = Bs);
                for (let Ts = 0; Ts < ss; ++Ts) Ls[Zs + Ts] = Qs.w[fs + Ts];
                Zs += ss, Bs -= ss, As = 0
              }
              for (let ss = 0; ss < Bs; ++ss) Ls[Zs + ss] = Ls[As + ss];
              Zs += Bs
            }
            if (Zs != ds)
              for (; ds < Ls.length;) Ls[Zs++] = Ls[ds++];
            else Zs = Ls.length;
            ws ? Qs.y += Zs : Ls = Ks(Ls, 0, Zs)
          } else if (ws) {
            if (Qs.y += ks, ds)
              for (let ss = 0; ss < ks; ++ss) Ls[ss] = Ls[ds + ss]
          } else ds && (Ls = Ks(Ls, ds));
          return Qs.b = ys, Ls
        }
        vs(2)
      }
    };
  class hs {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    Vl = 0;
    needed = 18;
    size;
    constructor(ss) {
      this.size = ss
    }
    push(ss) {
      if (this.done) return;
      if (this.parts.push(ss), this.Vl += ss.length, this.Vl < this.needed) return;
      const Qs = ((ss, Qs) => {
        if (1 == ss.length) return ss[0];
        const Ts = new fs(Qs);
        for (let fs = 0, ws = 0; fs < ss.length; ++fs) {
          const Qs = ss[fs];
          Ts.set(Qs, ws), ws += Qs.length
        }
        return Ts
      })(this.parts, this.Vl);
      let Ts = this.st;
      if (!Ts) {
        const ss = Hs(Qs, new fs(0));
        "number" != typeof ss && ss.u === this.size || vs(0, `not a zstd frame of ${this.size} bytes`), Ts = this.st = Hs(Qs, 1), Ts.e = 0, this.output = Ts.w
      }
      for (;;) {
        const ss = Qs.length - Ts.b;
        if (ss < 3) {
          this.needed = 3;
          break
        }
        const fs = Qs[Ts.b],
          ws = fs >> 1 & 3;
        3 == ws && vs(2);
        const Ds = fs >> 3 | Qs[Ts.b + 1] << 5 | Qs[Ts.b + 2] << 13;
        Ds > Ts.m && vs(0), 0 == ws && Ts.y + Ds > Ts.u && vs(0);
        const Ks = 1 == ws ? 4 : 3 + Ds;
        if (ss < Ks) {
          this.needed = Ks;
          break
        }
        if (ks(Qs, Ts, Ts.w) || vs(5), Ts.e = Ts.y, (Ts.y > Ts.u || Ts.l && Ts.y != Ts.u) && vs(0), Ts.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Ts.y;
      const ws = Qs.subarray(Ts.b);
      this.parts = ws.length ? [ws] : [], this.Vl = ws.length, Ts.b = 0
    }
  }
  class Zs {
    post;
    href = "";
    lH = null;
    given = 0;
    stopped = !1;
    constructor(ss) {
      this.post = ss
    }
    take(Qs) {
      if (!this.stopped) try {
        this.answer(Qs)
      } catch (fs) {
        this.stop(fs instanceof RangeError ? `out of memory decoding ${this.href}: ${ss(fs)}` : `${this.href} did not decode: ${ss(fs)}`)
      }
    }
    answer(ss) {
      if (null === this.lH) {
        const [Qs, fs] = ss;
        return this.href = Qs, void(this.lH = new hs(fs))
      }
      if (null === ss) return void this.stop(`${this.href} ended before its module did`);
      const Qs = this.lH;
      Qs.push(ss);
      const {
        output: fs,
        decoded: Ts
      } = Qs;
      if (null !== fs && Ts > this.given) {
        const ss = fs.slice(this.given, Ts).buffer;
        this.given = Ts, this.post(ss, [ss])
      }
      Qs.done && this.stop(!0)
    }
    stop(ss) {
      this.stopped = !0, this.post(ss)
    }
  }
  const Ls = globalThis.WorkerGlobalScope;
  if (void 0 !== Ls && globalThis instanceof Ls) {
    const ss = globalThis,
      Qs = new Zs((function(Qs) {
        let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ss.postMessage(Qs, fs)
      }));
    ss.addEventListener("message", (ss => {
      let {
        data: fs
      } = ss;
      Qs.take(fs)
    }))
  }
})();