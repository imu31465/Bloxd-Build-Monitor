(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        Cs = __webpack_require__.e,
        ts = {},
        ks = {};
      __webpack_require__.u = function(Cs) {
        return ss(Cs) + (ts.hasOwnProperty(Cs) ? "?" + ts[Cs] : "")
      }, __webpack_require__.e = function(os) {
        return Cs(os).catch((function(Cs) {
          var Es = ks.hasOwnProperty(os) ? ks[os] : 4;
          if (Es < 1) {
            var Ps = ss(os);
            if (Cs.message = "Loading chunk " + os + " failed after 4 retries.\n(" + Ps + ")", Cs.request = Ps, ts[os] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete ks[os]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Cs.code) {
              var Os = __webpack_require__.miniCssF(os);
              Cs.message = Cs.message.replace("Loading chunk", "Loading CSS chunk").replace(Ps, Os), Cs.request = Os, "function" === typeof reportError ? reportError(Cs) : console.error(Cs);
              var zs = [];
              return __webpack_require__.f.j(os, zs), Promise.all(zs)
            }
            throw Cs
          }
          return new Promise((function(ss) {
            var Cs = 4 - Es + 1;
            setTimeout((function() {
              var Cs = "cache-bust=" + Date.now();
              ts[os] = Cs, ks[os] = Es - 1, ss(__webpack_require__.e(os))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(Cs))
          }))
        }))
      }
    }
  })();

  function ss(ss) {
    return ss instanceof Error ? ss.message : String(ss)
  }
  const Cs = ArrayBuffer,
    ts = Uint8Array,
    ks = Uint16Array,
    os = Int16Array,
    Es = Int32Array,
    Ps = (ss, Cs, ks) => {
      if (ts.prototype.slice) return ts.prototype.slice.call(ss, Cs, ks);
      (null == Cs || Cs < 0) && (Cs = 0), (null == ks || ks > ss.length) && (ks = ss.length);
      const os = new ts(ks - Cs);
      return os.set(ss.subarray(Cs, ks)), os
    },
    Os = (ss, Cs, ks, os) => {
      if (ts.prototype.fill) return ts.prototype.fill.call(ss, Cs, ks, os);
      for ((null == ks || ks < 0) && (ks = 0), (null == os || os > ss.length) && (os = ss.length); ks < os; ++ks) ss[ks] = Cs;
      return ss
    },
    zs = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    hs = (ss, Cs, ts) => {
      const ks = new Error(Cs || zs[ss]);
      if (ks.code = ss, Error.captureStackTrace && Error.captureStackTrace(ks, hs), !ts) throw ks;
      return ks
    },
    ps = (ss, Cs, ts) => {
      let ks = 0,
        os = 0;
      for (; ks < ts; ++ks) os |= ss[Cs++] << (ks << 3);
      return os
    },
    xs = (ss, Cs) => {
      const ks = ss[0] | ss[1] << 8 | ss[2] << 16;
      if (3126568 == ks && 253 == ss[3]) {
        const ks = ss[4],
          os = ks >> 5 & 1,
          Ps = ks >> 2 & 1,
          Os = 3 & ks,
          zs = ks >> 6;
        8 & ks && hs(0);
        let xs = 6 - os;
        const Ds = 3 == Os ? 4 : Os,
          qs = ps(ss, xs, Ds);
        xs += Ds;
        const fs = zs ? 1 << zs : os,
          Hs = ps(ss, xs, fs) + (1 == zs && 256);
        let Ts = Hs;
        if (!os) {
          const Cs = 1 << 10 + (ss[5] >> 3);
          Ts = Cs + (Cs >> 3) * (7 & ss[5])
        }
        Ts > 2145386496 && hs(1);
        const Ms = new ts((1 == Cs ? Hs || Ts : Cs ? 0 : Ts) + 12);
        return Ms[0] = 1, Ms[4] = 4, Ms[8] = 8, {
          b: xs + fs,
          y: 0,
          l: 0,
          d: qs,
          w: Cs && 1 != Cs ? Cs : Ms.subarray(12),
          e: Ts,
          o: new Es(Ms.buffer, 0, 3),
          u: Hs,
          c: Ps,
          m: Math.min(131072, Ts)
        }
      }
      if (25481893 == (ks >> 4 | ss[3] << 20)) return 8 + (((os = ss)[Ps = 4] | os[Ps + 1] << 8 | os[Ps + 2] << 16 | os[Ps + 3] << 24) >>> 0);
      var os, Ps;
      hs(0)
    },
    Ds = ss => {
      let Cs = 0;
      for (; 1 << Cs <= ss; ++Cs);
      return Cs - 1
    },
    qs = (ss, Es, Ps) => {
      let Os = 4 + (Es << 3);
      const zs = 5 + (15 & ss[Es]);
      zs > Ps && hs(3);
      const ps = 1 << zs;
      let xs = ps,
        qs = -1,
        fs = -1,
        Hs = -1,
        Ts = ps;
      const Ms = new Cs(512 + (ps << 2)),
        ws = new os(Ms, 0, 256),
        Xs = new ks(Ms, 0, 256),
        As = new ks(Ms, 512, ps),
        Ss = 512 + (ps << 1),
        us = new ts(Ms, Ss, ps),
        ns = new ts(Ms, Ss + ps);
      for (; qs < 255 && xs > 0;) {
        const Cs = Ds(xs + 1),
          ts = Os >> 3,
          ks = (1 << Cs + 1) - 1;
        let os = (ss[ts] | ss[ts + 1] << 8 | ss[ts + 2] << 16) >> (7 & Os) & ks;
        const Es = (1 << Cs) - 1,
          Ps = ks - xs - 1,
          zs = os & Es;
        if (zs < Ps ? (Os += Cs, os = zs) : (Os += Cs + 1, os > Es && (os -= Ps)), ws[++qs] = --os, -1 == os ? (xs += os, us[--Ts] = qs) : xs -= os, !os)
          do {
            const Cs = Os >> 3;
            fs = (ss[Cs] | ss[Cs + 1] << 8) >> (7 & Os) & 3, Os += 2, qs += fs
          } while (3 == fs)
      }(qs > 255 || xs) && hs(0);
      let vs = 0;
      const ls = (ps >> 1) + (ps >> 3) + 3,
        Vs = ps - 1;
      for (let Cs = 0; Cs <= qs; ++Cs) {
        const ss = ws[Cs];
        if (ss < 1) Xs[Cs] = -ss;
        else
          for (Hs = 0; Hs < ss; ++Hs) {
            us[vs] = Cs;
            do {
              vs = vs + ls & Vs
            } while (vs >= Ts)
          }
      }
      for (vs && hs(0), Hs = 0; Hs < ps; ++Hs) {
        const ss = Xs[us[Hs]]++,
          Cs = ns[Hs] = zs - Ds(ss);
        As[Hs] = (ss << Cs) - ps
      }
      return [Os + 7 >> 3, {
        b: zs,
        s: us,
        n: ns,
        t: As
      }]
    },
    fs = qs(new ts([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Hs = qs(new ts([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Ts = qs(new ts([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Ms = (ss, Cs) => {
      const ts = ss.length,
        ks = new Es(ts);
      for (let os = 0; os < ts; ++os) ks[os] = Cs, Cs += 1 << ss[os];
      return ks
    },
    ws = new ts(new Es([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Xs = Ms(ws, 0),
    As = new ts(new Es([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Ss = Ms(As, 3),
    us = (ss, Cs, ts) => {
      const ks = ss.length,
        os = Cs.length,
        Es = ss[ks - 1],
        Ps = (1 << ts.b) - 1,
        Os = -ts.b;
      Es || hs(0);
      let zs = 0,
        ps = ts.b,
        xs = (ks << 3) - 8 + Ds(Es) - ps,
        qs = -1;
      for (; xs > Os && qs < os;) {
        const ks = xs >> 3;
        zs = (zs << ps | (ss[ks] | ss[ks + 1] << 8 | ss[ks + 2] << 16) >> (7 & xs)) & Ps, Cs[++qs] = ts.s[zs], xs -= ps = ts.n[zs]
      }
      xs == Os && qs + 1 == os || hs(0)
    },
    ns = (ss, Cs, ts) => {
      let ks = 6;
      const os = Cs.length + 3 >> 2,
        Es = os << 1,
        Ps = os + Es;
      us(ss.subarray(ks, ks += ss[0] | ss[1] << 8), Cs.subarray(0, os), ts), us(ss.subarray(ks, ks += ss[2] | ss[3] << 8), Cs.subarray(os, Es), ts), us(ss.subarray(ks, ks += ss[4] | ss[5] << 8), Cs.subarray(Es, Ps), ts), us(ss.subarray(ks), Cs.subarray(Ps), ts)
    },
    vs = (ss, Cs, os) => {
      let Es = Cs.b;
      const zs = ss[Es],
        ps = zs >> 1 & 3;
      Cs.l = 1 & zs;
      const xs = zs >> 3 | ss[Es + 1] << 5 | ss[Es + 2] << 13,
        Ms = (Es += 3) + xs;
      if (1 == ps) {
        if (Es >= ss.length) return;
        return Cs.b = Es + 1, os ? (Os(os, ss[Es], Cs.y, Cs.y += xs), os) : Os(new ts(xs), ss[Es])
      }
      if (!(Ms > ss.length)) {
        if (0 == ps) return Cs.b = Ms, os ? (os.set(ss.subarray(Es, Ms), Cs.y), Cs.y += xs, os) : Ps(ss, Es, Ms);
        if (2 == ps) {
          const zs = ss[Es],
            ps = 3 & zs,
            xs = zs >> 2 & 3;
          let vs = zs >> 4,
            ls = 0,
            Vs = 0;
          ps < 2 ? 1 & xs ? vs |= ss[++Es] << 4 | (2 & xs && ss[++Es] << 12) : vs = zs >> 3 : (Vs = xs, xs < 2 ? (vs |= (63 & ss[++Es]) << 4, ls = ss[Es] >> 6 | ss[++Es] << 2) : 2 == xs ? (vs |= ss[++Es] << 4 | (3 & ss[++Es]) << 12, ls = ss[Es] >> 2 | ss[++Es] << 6) : (vs |= ss[++Es] << 4 | (63 & ss[++Es]) << 12, ls = ss[Es] >> 6 | ss[++Es] << 2 | ss[++Es] << 10)), ++Es;
          let Gs = os ? os.subarray(Cs.y, Cs.y + Cs.m) : new ts(Cs.m),
            as = Gs.length - vs;
          if (as < 0 && hs(0), 0 == ps) Gs.set(ss.subarray(Es, Es += vs), as);
          else if (1 == ps) Os(Gs, ss[Es++], as);
          else {
            let os = Cs.h;
            if (2 == ps) {
              const Ps = ((ss, Cs) => {
                let os = 0,
                  Es = -1;
                const Ps = new ts(292),
                  zs = ss[Cs],
                  ps = Ps.subarray(0, 256),
                  xs = Ps.subarray(256, 268),
                  fs = new ks(Ps.buffer, 268);
                if (zs < 128) {
                  const [ts, ks] = qs(ss, Cs + 1, 6), os = ts << 3, Ps = ss[Cs += zs];
                  Ps || hs(0);
                  let Os = 0,
                    xs = 0,
                    fs = ks.b,
                    Hs = fs,
                    Ts = (++Cs << 3) - 8 + Ds(Ps);
                  for (; Es > 254 && hs(0), Ts -= fs, !(Ts < os);) {
                    let Cs = Ts >> 3;
                    if (Os += (ss[Cs] | ss[Cs + 1] << 8) >> (7 & Ts) & (1 << fs) - 1, ps[++Es] = ks.s[Os], Ts -= Hs, Ts < os) break;
                    Cs = Ts >> 3, xs += (ss[Cs] | ss[Cs + 1] << 8) >> (7 & Ts) & (1 << Hs) - 1, ps[++Es] = ks.s[xs], fs = ks.n[Os], Os = ks.t[Os], Hs = ks.n[xs], xs = ks.t[xs]
                  }++Es > 255 && hs(0)
                } else {
                  for (Es = zs - 127; os < Es; os += 2) {
                    const ts = ss[++Cs];
                    ps[os] = ts >> 4, ps[os + 1] = 15 & ts
                  }++Cs
                }
                let Hs = 0;
                for (os = 0; os < Es; ++os) {
                  const ss = ps[os];
                  ss > 11 && hs(0), Hs += ss && 1 << ss - 1
                }
                const Ts = Ds(Hs) + 1,
                  Ms = 1 << Ts,
                  ws = Ms - Hs;
                for (ws & ws - 1 && hs(0), ps[Es++] = Ds(ws) + 1, os = 0; os < Es; ++os) {
                  const ss = ps[os];
                  ++xs[ps[os] = ss && Ts + 1 - ss]
                }
                const Xs = new ts(Ms << 1),
                  As = Xs.subarray(0, Ms),
                  Ss = Xs.subarray(Ms);
                for (fs[Ts] = 0, os = Ts; os > 0; --os) {
                  const ss = fs[os];
                  Os(Ss, os, ss, fs[os - 1] = ss + xs[os] * (1 << Ts - os))
                }
                for (fs[0] != Ms && hs(0), os = 0; os < Es; ++os) {
                  const ss = ps[os];
                  if (ss) {
                    const Cs = fs[ss];
                    Os(As, os, Cs, fs[ss] = Cs + (1 << Ts - ss))
                  }
                }
                return [Cs, {
                  n: Ss,
                  b: Ts,
                  s: As
                }]
              })(ss, Es);
              ls += Es - (Es = Ps[0]), Cs.h = os = Ps[1]
            } else os || hs(0);
            (Vs ? ns : us)(ss.subarray(Es, Es += ls), Gs.subarray(as), os)
          }
          let Fs = ss[Es++];
          if (Fs) {
            255 == Fs ? Fs = 32512 + (ss[Es++] | ss[Es++] << 8) : Fs > 127 && (Fs = Fs - 128 << 8 | ss[Es++]);
            const Os = ss[Es++];
            3 & Os && hs(0);
            const zs = [Hs, Ts, fs];
            for (let os = 2; os > -1; --os) {
              const Ps = Os >> 2 + (os << 1) & 3;
              if (1 == Ps) {
                const Cs = new ts([0, 0, ss[Es++]]);
                zs[os] = {
                  s: Cs.subarray(2, 3),
                  n: Cs.subarray(0, 1),
                  t: new ks(Cs.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Ps ? [Es, zs[os]] = qs(ss, Es, 9 - (1 & os)) : 3 == Ps && (Cs.t || hs(0), zs[os] = Cs.t[os])
            }
            const [ps, xs, us] = Cs.t = zs, ns = ss[Ms - 1];
            ns || hs(0);
            let vs = (Ms << 3) - 8 + Ds(ns) - us.b,
              ls = vs >> 3,
              Vs = 0,
              Bs = (ss[ls] | ss[ls + 1] << 8) >> (7 & vs) & (1 << us.b) - 1;
            ls = (vs -= xs.b) >> 3;
            let bs = (ss[ls] | ss[ls + 1] << 8) >> (7 & vs) & (1 << xs.b) - 1;
            ls = (vs -= ps.b) >> 3;
            let cs = (ss[ls] | ss[ls + 1] << 8) >> (7 & vs) & (1 << ps.b) - 1;
            for (++Fs; --Fs;) {
              const ts = us.s[Bs],
                ks = us.n[Bs],
                os = ps.s[cs],
                Es = ps.n[cs],
                Ps = xs.s[bs],
                Os = xs.n[bs];
              ls = (vs -= Ps) >> 3;
              const zs = 1 << Ps;
              let Ds = zs + ((ss[ls] | ss[ls + 1] << 8 | ss[ls + 2] << 16 | ss[ls + 3] << 24) >>> (7 & vs) & zs - 1);
              ls = (vs -= As[os]) >> 3;
              let qs = Ss[os] + ((ss[ls] | ss[ls + 1] << 8 | ss[ls + 2] << 16) >> (7 & vs) & (1 << As[os]) - 1);
              ls = (vs -= ws[ts]) >> 3;
              const fs = Xs[ts] + ((ss[ls] | ss[ls + 1] << 8 | ss[ls + 2] << 16) >> (7 & vs) & (1 << ws[ts]) - 1);
              if ((vs < 0 || as + fs > Gs.length || Vs + fs + qs > Gs.length) && hs(0), ls = (vs -= ks) >> 3, Bs = us.t[Bs] + ((ss[ls] | ss[ls + 1] << 8) >> (7 & vs) & (1 << ks) - 1), ls = (vs -= Es) >> 3, cs = ps.t[cs] + ((ss[ls] | ss[ls + 1] << 8) >> (7 & vs) & (1 << Es) - 1), ls = (vs -= Os) >> 3, bs = xs.t[bs] + ((ss[ls] | ss[ls + 1] << 8) >> (7 & vs) & (1 << Os) - 1), Ds > 3) Cs.o[2] = Cs.o[1], Cs.o[1] = Cs.o[0], Cs.o[0] = Ds -= 3;
              else {
                const ss = Ds - (0 != fs);
                ss ? (Ds = 3 == ss ? Cs.o[0] - 1 : Cs.o[ss], ss > 1 && (Cs.o[2] = Cs.o[1]), Cs.o[1] = Cs.o[0], Cs.o[0] = Ds) : Ds = Cs.o[0]
              }
              for (let ss = 0; ss < fs; ++ss) Gs[Vs + ss] = Gs[as + ss];
              Vs += fs, as += fs;
              let Hs = Vs - Ds;
              if (Hs < 0) {
                let ss = -Hs;
                const ts = Cs.e + Hs;
                ts < 0 && hs(4), ss > qs && (ss = qs);
                for (let ks = 0; ks < ss; ++ks) Gs[Vs + ks] = Cs.w[ts + ks];
                Vs += ss, qs -= ss, Hs = 0
              }
              for (let ss = 0; ss < qs; ++ss) Gs[Vs + ss] = Gs[Hs + ss];
              Vs += qs
            }
            if (Vs != as)
              for (; as < Gs.length;) Gs[Vs++] = Gs[as++];
            else Vs = Gs.length;
            os ? Cs.y += Vs : Gs = Ps(Gs, 0, Vs)
          } else if (os) {
            if (Cs.y += vs, as)
              for (let ss = 0; ss < vs; ++ss) Gs[ss] = Gs[as + ss]
          } else as && (Gs = Ps(Gs, as));
          return Cs.b = Ms, Gs
        }
        hs(2)
      }
    };
  class ls {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    hO = 0;
    needed = 18;
    size;
    constructor(ss) {
      this.size = ss
    }
    push(ss) {
      if (this.done) return;
      if (this.parts.push(ss), this.hO += ss.length, this.hO < this.needed) return;
      const Cs = ((ss, Cs) => {
        if (1 == ss.length) return ss[0];
        const ks = new ts(Cs);
        for (let ts = 0, os = 0; ts < ss.length; ++ts) {
          const Cs = ss[ts];
          ks.set(Cs, os), os += Cs.length
        }
        return ks
      })(this.parts, this.hO);
      let ks = this.st;
      if (!ks) {
        const ss = xs(Cs, new ts(0));
        "number" != typeof ss && ss.u === this.size || hs(0, `not a zstd frame of ${this.size} bytes`), ks = this.st = xs(Cs, 1), ks.e = 0, this.output = ks.w
      }
      for (;;) {
        const ss = Cs.length - ks.b;
        if (ss < 3) {
          this.needed = 3;
          break
        }
        const ts = Cs[ks.b],
          os = ts >> 1 & 3;
        3 == os && hs(2);
        const Es = ts >> 3 | Cs[ks.b + 1] << 5 | Cs[ks.b + 2] << 13;
        Es > ks.m && hs(0), 0 == os && ks.y + Es > ks.u && hs(0);
        const Ps = 1 == os ? 4 : 3 + Es;
        if (ss < Ps) {
          this.needed = Ps;
          break
        }
        if (vs(Cs, ks, ks.w) || hs(5), ks.e = ks.y, (ks.y > ks.u || ks.l && ks.y != ks.u) && hs(0), ks.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = ks.y;
      const os = Cs.subarray(ks.b);
      this.parts = os.length ? [os] : [], this.hO = os.length, ks.b = 0
    }
  }
  class Vs {
    post;
    href = "";
    Lx = null;
    given = 0;
    stopped = !1;
    constructor(ss) {
      this.post = ss
    }
    take(Cs) {
      if (!this.stopped) try {
        this.answer(Cs)
      } catch (ts) {
        this.stop(ts instanceof RangeError ? `out of memory decoding ${this.href}: ${ss(ts)}` : `${this.href} did not decode: ${ss(ts)}`)
      }
    }
    answer(ss) {
      if (null === this.Lx) {
        const [Cs, ts] = ss;
        return this.href = Cs, void(this.Lx = new ls(ts))
      }
      if (null === ss) return void this.stop(`${this.href} ended before its module did`);
      const Cs = this.Lx;
      Cs.push(ss);
      const {
        output: ts,
        decoded: ks
      } = Cs;
      if (null !== ts && ks > this.given) {
        const ss = ts.slice(this.given, ks).buffer;
        this.given = ks, this.post(ss, [ss])
      }
      Cs.done && this.stop(!0)
    }
    stop(ss) {
      this.stopped = !0, this.post(ss)
    }
  }
  const Gs = globalThis.WorkerGlobalScope;
  if (void 0 !== Gs && globalThis instanceof Gs) {
    const ss = globalThis,
      Cs = new Vs((function(Cs) {
        let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ss.postMessage(Cs, ts)
      }));
    ss.addEventListener("message", (ss => {
      let {
        data: ts
      } = ss;
      Cs.take(ts)
    }))
  }
})();