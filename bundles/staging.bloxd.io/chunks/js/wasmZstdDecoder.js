(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        ws = __webpack_require__.e,
        Gs = {},
        us = {};
      __webpack_require__.u = function(ws) {
        return ss(ws) + (Gs.hasOwnProperty(ws) ? "?" + Gs[ws] : "")
      }, __webpack_require__.e = function(ns) {
        return ws(ns).catch((function(ws) {
          var cs = us.hasOwnProperty(ns) ? us[ns] : 4;
          if (cs < 1) {
            var Es = ss(ns);
            if (ws.message = "Loading chunk " + ns + " failed after 4 retries.\n(" + Es + ")", ws.request = Es, Gs[ns] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete us[ns]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ws.code) {
              var Ks = __webpack_require__.miniCssF(ns);
              ws.message = ws.message.replace("Loading chunk", "Loading CSS chunk").replace(Es, Ks), ws.request = Ks, "function" === typeof reportError ? reportError(ws) : console.error(ws);
              var bs = [];
              return __webpack_require__.f.j(ns, bs), Promise.all(bs)
            }
            throw ws
          }
          return new Promise((function(ss) {
            var ws = 4 - cs + 1;
            setTimeout((function() {
              var ws = "cache-bust=" + Date.now();
              Gs[ns] = ws, us[ns] = cs - 1, ss(__webpack_require__.e(ns))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(ws))
          }))
        }))
      }
    }
  })();

  function ss(ss) {
    return ss instanceof Error ? ss.message : String(ss)
  }
  const ws = ArrayBuffer,
    Gs = Uint8Array,
    us = Uint16Array,
    ns = Int16Array,
    cs = Int32Array,
    Es = (ss, ws, us) => {
      if (Gs.prototype.slice) return Gs.prototype.slice.call(ss, ws, us);
      (null == ws || ws < 0) && (ws = 0), (null == us || us > ss.length) && (us = ss.length);
      const ns = new Gs(us - ws);
      return ns.set(ss.subarray(ws, us)), ns
    },
    Ks = (ss, ws, us, ns) => {
      if (Gs.prototype.fill) return Gs.prototype.fill.call(ss, ws, us, ns);
      for ((null == us || us < 0) && (us = 0), (null == ns || ns > ss.length) && (ns = ss.length); us < ns; ++us) ss[us] = ws;
      return ss
    },
    bs = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    os = (ss, ws, Gs) => {
      const us = new Error(ws || bs[ss]);
      if (us.code = ss, Error.captureStackTrace && Error.captureStackTrace(us, os), !Gs) throw us;
      return us
    },
    Zs = (ss, ws, Gs) => {
      let us = 0,
        ns = 0;
      for (; us < Gs; ++us) ns |= ss[ws++] << (us << 3);
      return ns
    },
    Us = (ss, ws) => {
      const us = ss[0] | ss[1] << 8 | ss[2] << 16;
      if (3126568 == us && 253 == ss[3]) {
        const us = ss[4],
          ns = us >> 5 & 1,
          Es = us >> 2 & 1,
          Ks = 3 & us,
          bs = us >> 6;
        8 & us && os(0);
        let Us = 6 - ns;
        const Ps = 3 == Ks ? 4 : Ks,
          xs = Zs(ss, Us, Ps);
        Us += Ps;
        const qs = bs ? 1 << bs : ns,
          ks = Zs(ss, Us, qs) + (1 == bs && 256);
        let Qs = ks;
        if (!ns) {
          const ws = 1 << 10 + (ss[5] >> 3);
          Qs = ws + (ws >> 3) * (7 & ss[5])
        }
        Qs > 2145386496 && os(1);
        const Ms = new Gs((1 == ws ? ks || Qs : ws ? 0 : Qs) + 12);
        return Ms[0] = 1, Ms[4] = 4, Ms[8] = 8, {
          b: Us + qs,
          y: 0,
          l: 0,
          d: xs,
          w: ws && 1 != ws ? ws : Ms.subarray(12),
          e: Qs,
          o: new cs(Ms.buffer, 0, 3),
          u: ks,
          c: Es,
          m: Math.min(131072, Qs)
        }
      }
      if (25481893 == (us >> 4 | ss[3] << 20)) return 8 + (((ns = ss)[Es = 4] | ns[Es + 1] << 8 | ns[Es + 2] << 16 | ns[Es + 3] << 24) >>> 0);
      var ns, Es;
      os(0)
    },
    Ps = ss => {
      let ws = 0;
      for (; 1 << ws <= ss; ++ws);
      return ws - 1
    },
    xs = (ss, cs, Es) => {
      let Ks = 4 + (cs << 3);
      const bs = 5 + (15 & ss[cs]);
      bs > Es && os(3);
      const Zs = 1 << bs;
      let Us = Zs,
        xs = -1,
        qs = -1,
        ks = -1,
        Qs = Zs;
      const Ms = new ws(512 + (Zs << 2)),
        ls = new ns(Ms, 0, 256),
        Cs = new us(Ms, 0, 256),
        ms = new us(Ms, 512, Zs),
        gs = 512 + (Zs << 1),
        rs = new Gs(Ms, gs, Zs),
        Ds = new Gs(Ms, gs + Zs);
      for (; xs < 255 && Us > 0;) {
        const ws = Ps(Us + 1),
          Gs = Ks >> 3,
          us = (1 << ws + 1) - 1;
        let ns = (ss[Gs] | ss[Gs + 1] << 8 | ss[Gs + 2] << 16) >> (7 & Ks) & us;
        const cs = (1 << ws) - 1,
          Es = us - Us - 1,
          bs = ns & cs;
        if (bs < Es ? (Ks += ws, ns = bs) : (Ks += ws + 1, ns > cs && (ns -= Es)), ls[++xs] = --ns, -1 == ns ? (Us += ns, rs[--Qs] = xs) : Us -= ns, !ns)
          do {
            const ws = Ks >> 3;
            qs = (ss[ws] | ss[ws + 1] << 8) >> (7 & Ks) & 3, Ks += 2, xs += qs
          } while (3 == qs)
      }(xs > 255 || Us) && os(0);
      let ys = 0;
      const Fs = (Zs >> 1) + (Zs >> 3) + 3,
        zs = Zs - 1;
      for (let ws = 0; ws <= xs; ++ws) {
        const ss = ls[ws];
        if (ss < 1) Cs[ws] = -ss;
        else
          for (ks = 0; ks < ss; ++ks) {
            rs[ys] = ws;
            do {
              ys = ys + Fs & zs
            } while (ys >= Qs)
          }
      }
      for (ys && os(0), ks = 0; ks < Zs; ++ks) {
        const ss = Cs[rs[ks]]++,
          ws = Ds[ks] = bs - Ps(ss);
        ms[ks] = (ss << ws) - Zs
      }
      return [Ks + 7 >> 3, {
        b: bs,
        s: rs,
        n: Ds,
        t: ms
      }]
    },
    qs = xs(new Gs([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    ks = xs(new Gs([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Qs = xs(new Gs([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Ms = (ss, ws) => {
      const Gs = ss.length,
        us = new cs(Gs);
      for (let ns = 0; ns < Gs; ++ns) us[ns] = ws, ws += 1 << ss[ns];
      return us
    },
    ls = new Gs(new cs([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Cs = Ms(ls, 0),
    ms = new Gs(new cs([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    gs = Ms(ms, 3),
    rs = (ss, ws, Gs) => {
      const us = ss.length,
        ns = ws.length,
        cs = ss[us - 1],
        Es = (1 << Gs.b) - 1,
        Ks = -Gs.b;
      cs || os(0);
      let bs = 0,
        Zs = Gs.b,
        Us = (us << 3) - 8 + Ps(cs) - Zs,
        xs = -1;
      for (; Us > Ks && xs < ns;) {
        const us = Us >> 3;
        bs = (bs << Zs | (ss[us] | ss[us + 1] << 8 | ss[us + 2] << 16) >> (7 & Us)) & Es, ws[++xs] = Gs.s[bs], Us -= Zs = Gs.n[bs]
      }
      Us == Ks && xs + 1 == ns || os(0)
    },
    Ds = (ss, ws, Gs) => {
      let us = 6;
      const ns = ws.length + 3 >> 2,
        cs = ns << 1,
        Es = ns + cs;
      rs(ss.subarray(us, us += ss[0] | ss[1] << 8), ws.subarray(0, ns), Gs), rs(ss.subarray(us, us += ss[2] | ss[3] << 8), ws.subarray(ns, cs), Gs), rs(ss.subarray(us, us += ss[4] | ss[5] << 8), ws.subarray(cs, Es), Gs), rs(ss.subarray(us), ws.subarray(Es), Gs)
    },
    ys = (ss, ws, ns) => {
      let cs = ws.b;
      const bs = ss[cs],
        Zs = bs >> 1 & 3;
      ws.l = 1 & bs;
      const Us = bs >> 3 | ss[cs + 1] << 5 | ss[cs + 2] << 13,
        Ms = (cs += 3) + Us;
      if (1 == Zs) {
        if (cs >= ss.length) return;
        return ws.b = cs + 1, ns ? (Ks(ns, ss[cs], ws.y, ws.y += Us), ns) : Ks(new Gs(Us), ss[cs])
      }
      if (!(Ms > ss.length)) {
        if (0 == Zs) return ws.b = Ms, ns ? (ns.set(ss.subarray(cs, Ms), ws.y), ws.y += Us, ns) : Es(ss, cs, Ms);
        if (2 == Zs) {
          const bs = ss[cs],
            Zs = 3 & bs,
            Us = bs >> 2 & 3;
          let ys = bs >> 4,
            Fs = 0,
            zs = 0;
          Zs < 2 ? 1 & Us ? ys |= ss[++cs] << 4 | (2 & Us && ss[++cs] << 12) : ys = bs >> 3 : (zs = Us, Us < 2 ? (ys |= (63 & ss[++cs]) << 4, Fs = ss[cs] >> 6 | ss[++cs] << 2) : 2 == Us ? (ys |= ss[++cs] << 4 | (3 & ss[++cs]) << 12, Fs = ss[cs] >> 2 | ss[++cs] << 6) : (ys |= ss[++cs] << 4 | (63 & ss[++cs]) << 12, Fs = ss[cs] >> 6 | ss[++cs] << 2 | ss[++cs] << 10)), ++cs;
          let Os = ns ? ns.subarray(ws.y, ws.y + ws.m) : new Gs(ws.m),
            Is = Os.length - ys;
          if (Is < 0 && os(0), 0 == Zs) Os.set(ss.subarray(cs, cs += ys), Is);
          else if (1 == Zs) Ks(Os, ss[cs++], Is);
          else {
            let ns = ws.h;
            if (2 == Zs) {
              const Es = ((ss, ws) => {
                let ns = 0,
                  cs = -1;
                const Es = new Gs(292),
                  bs = ss[ws],
                  Zs = Es.subarray(0, 256),
                  Us = Es.subarray(256, 268),
                  qs = new us(Es.buffer, 268);
                if (bs < 128) {
                  const [Gs, us] = xs(ss, ws + 1, 6), ns = Gs << 3, Es = ss[ws += bs];
                  Es || os(0);
                  let Ks = 0,
                    Us = 0,
                    qs = us.b,
                    ks = qs,
                    Qs = (++ws << 3) - 8 + Ps(Es);
                  for (; cs > 254 && os(0), Qs -= qs, !(Qs < ns);) {
                    let ws = Qs >> 3;
                    if (Ks += (ss[ws] | ss[ws + 1] << 8) >> (7 & Qs) & (1 << qs) - 1, Zs[++cs] = us.s[Ks], Qs -= ks, Qs < ns) break;
                    ws = Qs >> 3, Us += (ss[ws] | ss[ws + 1] << 8) >> (7 & Qs) & (1 << ks) - 1, Zs[++cs] = us.s[Us], qs = us.n[Ks], Ks = us.t[Ks], ks = us.n[Us], Us = us.t[Us]
                  }++cs > 255 && os(0)
                } else {
                  for (cs = bs - 127; ns < cs; ns += 2) {
                    const Gs = ss[++ws];
                    Zs[ns] = Gs >> 4, Zs[ns + 1] = 15 & Gs
                  }++ws
                }
                let ks = 0;
                for (ns = 0; ns < cs; ++ns) {
                  const ss = Zs[ns];
                  ss > 11 && os(0), ks += ss && 1 << ss - 1
                }
                const Qs = Ps(ks) + 1,
                  Ms = 1 << Qs,
                  ls = Ms - ks;
                for (ls & ls - 1 && os(0), Zs[cs++] = Ps(ls) + 1, ns = 0; ns < cs; ++ns) {
                  const ss = Zs[ns];
                  ++Us[Zs[ns] = ss && Qs + 1 - ss]
                }
                const Cs = new Gs(Ms << 1),
                  ms = Cs.subarray(0, Ms),
                  gs = Cs.subarray(Ms);
                for (qs[Qs] = 0, ns = Qs; ns > 0; --ns) {
                  const ss = qs[ns];
                  Ks(gs, ns, ss, qs[ns - 1] = ss + Us[ns] * (1 << Qs - ns))
                }
                for (qs[0] != Ms && os(0), ns = 0; ns < cs; ++ns) {
                  const ss = Zs[ns];
                  if (ss) {
                    const ws = qs[ss];
                    Ks(ms, ns, ws, qs[ss] = ws + (1 << Qs - ss))
                  }
                }
                return [ws, {
                  n: gs,
                  b: Qs,
                  s: ms
                }]
              })(ss, cs);
              Fs += cs - (cs = Es[0]), ws.h = ns = Es[1]
            } else ns || os(0);
            (zs ? Ds : rs)(ss.subarray(cs, cs += Fs), Os.subarray(Is), ns)
          }
          let es = ss[cs++];
          if (es) {
            255 == es ? es = 32512 + (ss[cs++] | ss[cs++] << 8) : es > 127 && (es = es - 128 << 8 | ss[cs++]);
            const Ks = ss[cs++];
            3 & Ks && os(0);
            const bs = [ks, Qs, qs];
            for (let ns = 2; ns > -1; --ns) {
              const Es = Ks >> 2 + (ns << 1) & 3;
              if (1 == Es) {
                const ws = new Gs([0, 0, ss[cs++]]);
                bs[ns] = {
                  s: ws.subarray(2, 3),
                  n: ws.subarray(0, 1),
                  t: new us(ws.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Es ? [cs, bs[ns]] = xs(ss, cs, 9 - (1 & ns)) : 3 == Es && (ws.t || os(0), bs[ns] = ws.t[ns])
            }
            const [Zs, Us, rs] = ws.t = bs, Ds = ss[Ms - 1];
            Ds || os(0);
            let ys = (Ms << 3) - 8 + Ps(Ds) - rs.b,
              Fs = ys >> 3,
              zs = 0,
              Bs = (ss[Fs] | ss[Fs + 1] << 8) >> (7 & ys) & (1 << rs.b) - 1;
            Fs = (ys -= Us.b) >> 3;
            let Hs = (ss[Fs] | ss[Fs + 1] << 8) >> (7 & ys) & (1 << Us.b) - 1;
            Fs = (ys -= Zs.b) >> 3;
            let Ts = (ss[Fs] | ss[Fs + 1] << 8) >> (7 & ys) & (1 << Zs.b) - 1;
            for (++es; --es;) {
              const Gs = rs.s[Bs],
                us = rs.n[Bs],
                ns = Zs.s[Ts],
                cs = Zs.n[Ts],
                Es = Us.s[Hs],
                Ks = Us.n[Hs];
              Fs = (ys -= Es) >> 3;
              const bs = 1 << Es;
              let Ps = bs + ((ss[Fs] | ss[Fs + 1] << 8 | ss[Fs + 2] << 16 | ss[Fs + 3] << 24) >>> (7 & ys) & bs - 1);
              Fs = (ys -= ms[ns]) >> 3;
              let xs = gs[ns] + ((ss[Fs] | ss[Fs + 1] << 8 | ss[Fs + 2] << 16) >> (7 & ys) & (1 << ms[ns]) - 1);
              Fs = (ys -= ls[Gs]) >> 3;
              const qs = Cs[Gs] + ((ss[Fs] | ss[Fs + 1] << 8 | ss[Fs + 2] << 16) >> (7 & ys) & (1 << ls[Gs]) - 1);
              if ((ys < 0 || Is + qs > Os.length || zs + qs + xs > Os.length) && os(0), Fs = (ys -= us) >> 3, Bs = rs.t[Bs] + ((ss[Fs] | ss[Fs + 1] << 8) >> (7 & ys) & (1 << us) - 1), Fs = (ys -= cs) >> 3, Ts = Zs.t[Ts] + ((ss[Fs] | ss[Fs + 1] << 8) >> (7 & ys) & (1 << cs) - 1), Fs = (ys -= Ks) >> 3, Hs = Us.t[Hs] + ((ss[Fs] | ss[Fs + 1] << 8) >> (7 & ys) & (1 << Ks) - 1), Ps > 3) ws.o[2] = ws.o[1], ws.o[1] = ws.o[0], ws.o[0] = Ps -= 3;
              else {
                const ss = Ps - (0 != qs);
                ss ? (Ps = 3 == ss ? ws.o[0] - 1 : ws.o[ss], ss > 1 && (ws.o[2] = ws.o[1]), ws.o[1] = ws.o[0], ws.o[0] = Ps) : Ps = ws.o[0]
              }
              for (let ss = 0; ss < qs; ++ss) Os[zs + ss] = Os[Is + ss];
              zs += qs, Is += qs;
              let ks = zs - Ps;
              if (ks < 0) {
                let ss = -ks;
                const Gs = ws.e + ks;
                Gs < 0 && os(4), ss > xs && (ss = xs);
                for (let us = 0; us < ss; ++us) Os[zs + us] = ws.w[Gs + us];
                zs += ss, xs -= ss, ks = 0
              }
              for (let ss = 0; ss < xs; ++ss) Os[zs + ss] = Os[ks + ss];
              zs += xs
            }
            if (zs != Is)
              for (; Is < Os.length;) Os[zs++] = Os[Is++];
            else zs = Os.length;
            ns ? ws.y += zs : Os = Es(Os, 0, zs)
          } else if (ns) {
            if (ws.y += ys, Is)
              for (let ss = 0; ss < ys; ++ss) Os[ss] = Os[Is + ss]
          } else Is && (Os = Es(Os, Is));
          return ws.b = Ms, Os
        }
        os(2)
      }
    };
  class Fs {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(ss) {
      this.size = ss
    }
    push(ss) {
      if (this.done) return;
      if (this.parts.push(ss), this.held += ss.length, this.held < this.needed) return;
      const ws = ((ss, ws) => {
        if (1 == ss.length) return ss[0];
        const us = new Gs(ws);
        for (let Gs = 0, ns = 0; Gs < ss.length; ++Gs) {
          const ws = ss[Gs];
          us.set(ws, ns), ns += ws.length
        }
        return us
      })(this.parts, this.held);
      let us = this.st;
      if (!us) {
        const ss = Us(ws, new Gs(0));
        "number" != typeof ss && ss.u === this.size || os(0, `not a zstd frame of ${this.size} bytes`), us = this.st = Us(ws, 1), us.e = 0, this.output = us.w
      }
      for (;;) {
        const ss = ws.length - us.b;
        if (ss < 3) {
          this.needed = 3;
          break
        }
        const Gs = ws[us.b],
          ns = Gs >> 1 & 3;
        3 == ns && os(2);
        const cs = Gs >> 3 | ws[us.b + 1] << 5 | ws[us.b + 2] << 13;
        cs > us.m && os(0), 0 == ns && us.y + cs > us.u && os(0);
        const Es = 1 == ns ? 4 : 3 + cs;
        if (ss < Es) {
          this.needed = Es;
          break
        }
        if (ys(ws, us, us.w) || os(5), us.e = us.y, (us.y > us.u || us.l && us.y != us.u) && os(0), us.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = us.y;
      const ns = ws.subarray(us.b);
      this.parts = ns.length ? [ns] : [], this.held = ns.length, us.b = 0
    }
  }
  class zs {
    post;
    href = "";
    Mo = null;
    given = 0;
    stopped = !1;
    constructor(ss) {
      this.post = ss
    }
    take(ws) {
      if (!this.stopped) try {
        this.answer(ws)
      } catch (Gs) {
        this.stop(Gs instanceof RangeError ? `out of memory decoding ${this.href}: ${ss(Gs)}` : `${this.href} did not decode: ${ss(Gs)}`)
      }
    }
    answer(ss) {
      if (null === this.Mo) {
        const [ws, Gs] = ss;
        return this.href = ws, void(this.Mo = new Fs(Gs))
      }
      if (null === ss) return void this.stop(`${this.href} ended before its module did`);
      const ws = this.Mo;
      ws.push(ss);
      const {
        output: Gs,
        decoded: us
      } = ws;
      if (null !== Gs && us > this.given) {
        const ss = Gs.slice(this.given, us).buffer;
        this.given = us, this.post(ss, [ss])
      }
      ws.done && this.stop(!0)
    }
    stop(ss) {
      this.stopped = !0, this.post(ss)
    }
  }
  const Os = globalThis.WorkerGlobalScope;
  if (void 0 !== Os && globalThis instanceof Os) {
    const ss = globalThis,
      ws = new zs((function(ws) {
        let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ss.postMessage(ws, Gs)
      }));
    ss.addEventListener("message", (ss => {
      let {
        data: Gs
      } = ss;
      ws.take(Gs)
    }))
  }
})();