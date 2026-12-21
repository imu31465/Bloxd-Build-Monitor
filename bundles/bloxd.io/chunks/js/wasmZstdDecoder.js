(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var kk = __webpack_require__.u,
        Rk = __webpack_require__.e,
        jk = {},
        rk = {};
      __webpack_require__.u = function(Rk) {
        return kk(Rk) + (jk.hasOwnProperty(Rk) ? "?" + jk[Rk] : "")
      }, __webpack_require__.e = function(Yk) {
        return Rk(Yk).catch((function(Rk) {
          var Qk = rk.hasOwnProperty(Yk) ? rk[Yk] : 4;
          if (Qk < 1) {
            var wk = kk(Yk);
            if (Rk.message = "Loading chunk " + Yk + " failed after 4 retries.\n(" + wk + ")", Rk.request = wk, jk[Yk] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete rk[Yk]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Rk.code) {
              var Tk = __webpack_require__.miniCssF(Yk);
              Rk.message = Rk.message.replace("Loading chunk", "Loading CSS chunk").replace(wk, Tk), Rk.request = Tk, "function" === typeof reportError ? reportError(Rk) : console.error(Rk);
              var ck = [];
              return __webpack_require__.f.j(Yk, ck), Promise.all(ck)
            }
            throw Rk
          }
          return new Promise((function(kk) {
            var Rk = 4 - Qk + 1;
            setTimeout((function() {
              var Rk = "cache-bust=" + Date.now();
              jk[Yk] = Rk, rk[Yk] = Qk - 1, kk(__webpack_require__.e(Yk))
            }), function(kk) {
              return 500 * Math.pow(2, kk)
            }(Rk))
          }))
        }))
      }
    }
  })();

  function kk(kk) {
    return kk instanceof Error ? kk.message : String(kk)
  }
  const Rk = ArrayBuffer,
    jk = Uint8Array,
    rk = Uint16Array,
    Yk = Int16Array,
    Qk = Int32Array,
    wk = (kk, Rk, rk) => {
      if (jk.prototype.slice) return jk.prototype.slice.call(kk, Rk, rk);
      (null == Rk || Rk < 0) && (Rk = 0), (null == rk || rk > kk.length) && (rk = kk.length);
      const Yk = new jk(rk - Rk);
      return Yk.set(kk.subarray(Rk, rk)), Yk
    },
    Tk = (kk, Rk, rk, Yk) => {
      if (jk.prototype.fill) return jk.prototype.fill.call(kk, Rk, rk, Yk);
      for ((null == rk || rk < 0) && (rk = 0), (null == Yk || Yk > kk.length) && (Yk = kk.length); rk < Yk; ++rk) kk[rk] = Rk;
      return kk
    },
    ck = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    yk = (kk, Rk, jk) => {
      const rk = new Error(Rk || ck[kk]);
      if (rk.code = kk, Error.captureStackTrace && Error.captureStackTrace(rk, yk), !jk) throw rk;
      return rk
    },
    Uk = (kk, Rk, jk) => {
      let rk = 0,
        Yk = 0;
      for (; rk < jk; ++rk) Yk |= kk[Rk++] << (rk << 3);
      return Yk
    },
    Ak = (kk, Rk) => {
      const rk = kk[0] | kk[1] << 8 | kk[2] << 16;
      if (3126568 == rk && 253 == kk[3]) {
        const rk = kk[4],
          Yk = rk >> 5 & 1,
          wk = rk >> 2 & 1,
          Tk = 3 & rk,
          ck = rk >> 6;
        8 & rk && yk(0);
        let Ak = 6 - Yk;
        const Ck = 3 == Tk ? 4 : Tk,
          Ek = Uk(kk, Ak, Ck);
        Ak += Ck;
        const Gk = ck ? 1 << ck : Yk,
          Lk = Uk(kk, Ak, Gk) + (1 == ck && 256);
        let Dk = Lk;
        if (!Yk) {
          const Rk = 1 << 10 + (kk[5] >> 3);
          Dk = Rk + (Rk >> 3) * (7 & kk[5])
        }
        Dk > 2145386496 && yk(1);
        const bk = new jk((1 == Rk ? Lk || Dk : Rk ? 0 : Dk) + 12);
        return bk[0] = 1, bk[4] = 4, bk[8] = 8, {
          b: Ak + Gk,
          y: 0,
          l: 0,
          d: Ek,
          w: Rk && 1 != Rk ? Rk : bk.subarray(12),
          e: Dk,
          o: new Qk(bk.buffer, 0, 3),
          u: Lk,
          c: wk,
          m: Math.min(131072, Dk)
        }
      }
      if (25481893 == (rk >> 4 | kk[3] << 20)) return 8 + (((Yk = kk)[wk = 4] | Yk[wk + 1] << 8 | Yk[wk + 2] << 16 | Yk[wk + 3] << 24) >>> 0);
      var Yk, wk;
      yk(0)
    },
    Ck = kk => {
      let Rk = 0;
      for (; 1 << Rk <= kk; ++Rk);
      return Rk - 1
    },
    Ek = (kk, Qk, wk) => {
      let Tk = 4 + (Qk << 3);
      const ck = 5 + (15 & kk[Qk]);
      ck > wk && yk(3);
      const Uk = 1 << ck;
      let Ak = Uk,
        Ek = -1,
        Gk = -1,
        Lk = -1,
        Dk = Uk;
      const bk = new Rk(512 + (Uk << 2)),
        Bk = new Yk(bk, 0, 256),
        Ik = new rk(bk, 0, 256),
        dk = new rk(bk, 512, Uk),
        lk = 512 + (Uk << 1),
        Sk = new jk(bk, lk, Uk),
        qk = new jk(bk, lk + Uk);
      for (; Ek < 255 && Ak > 0;) {
        const Rk = Ck(Ak + 1),
          jk = Tk >> 3,
          rk = (1 << Rk + 1) - 1;
        let Yk = (kk[jk] | kk[jk + 1] << 8 | kk[jk + 2] << 16) >> (7 & Tk) & rk;
        const Qk = (1 << Rk) - 1,
          wk = rk - Ak - 1,
          ck = Yk & Qk;
        if (ck < wk ? (Tk += Rk, Yk = ck) : (Tk += Rk + 1, Yk > Qk && (Yk -= wk)), Bk[++Ek] = --Yk, -1 == Yk ? (Ak += Yk, Sk[--Dk] = Ek) : Ak -= Yk, !Yk)
          do {
            const Rk = Tk >> 3;
            Gk = (kk[Rk] | kk[Rk + 1] << 8) >> (7 & Tk) & 3, Tk += 2, Ek += Gk
          } while (3 == Gk)
      }(Ek > 255 || Ak) && yk(0);
      let nk = 0;
      const Kk = (Uk >> 1) + (Uk >> 3) + 3,
        ak = Uk - 1;
      for (let Rk = 0; Rk <= Ek; ++Rk) {
        const kk = Bk[Rk];
        if (kk < 1) Ik[Rk] = -kk;
        else
          for (Lk = 0; Lk < kk; ++Lk) {
            Sk[nk] = Rk;
            do {
              nk = nk + Kk & ak
            } while (nk >= Dk)
          }
      }
      for (nk && yk(0), Lk = 0; Lk < Uk; ++Lk) {
        const kk = Ik[Sk[Lk]]++,
          Rk = qk[Lk] = ck - Ck(kk);
        dk[Lk] = (kk << Rk) - Uk
      }
      return [Tk + 7 >> 3, {
        b: ck,
        s: Sk,
        n: qk,
        t: dk
      }]
    },
    Gk = Ek(new jk([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Lk = Ek(new jk([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Dk = Ek(new jk([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    bk = (kk, Rk) => {
      const jk = kk.length,
        rk = new Qk(jk);
      for (let Yk = 0; Yk < jk; ++Yk) rk[Yk] = Rk, Rk += 1 << kk[Yk];
      return rk
    },
    Bk = new jk(new Qk([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Ik = bk(Bk, 0),
    dk = new jk(new Qk([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    lk = bk(dk, 3),
    Sk = (kk, Rk, jk) => {
      const rk = kk.length,
        Yk = Rk.length,
        Qk = kk[rk - 1],
        wk = (1 << jk.b) - 1,
        Tk = -jk.b;
      Qk || yk(0);
      let ck = 0,
        Uk = jk.b,
        Ak = (rk << 3) - 8 + Ck(Qk) - Uk,
        Ek = -1;
      for (; Ak > Tk && Ek < Yk;) {
        const rk = Ak >> 3;
        ck = (ck << Uk | (kk[rk] | kk[rk + 1] << 8 | kk[rk + 2] << 16) >> (7 & Ak)) & wk, Rk[++Ek] = jk.s[ck], Ak -= Uk = jk.n[ck]
      }
      Ak == Tk && Ek + 1 == Yk || yk(0)
    },
    qk = (kk, Rk, jk) => {
      let rk = 6;
      const Yk = Rk.length + 3 >> 2,
        Qk = Yk << 1,
        wk = Yk + Qk;
      Sk(kk.subarray(rk, rk += kk[0] | kk[1] << 8), Rk.subarray(0, Yk), jk), Sk(kk.subarray(rk, rk += kk[2] | kk[3] << 8), Rk.subarray(Yk, Qk), jk), Sk(kk.subarray(rk, rk += kk[4] | kk[5] << 8), Rk.subarray(Qk, wk), jk), Sk(kk.subarray(rk), Rk.subarray(wk), jk)
    },
    nk = (kk, Rk, Yk) => {
      let Qk = Rk.b;
      const ck = kk[Qk],
        Uk = ck >> 1 & 3;
      Rk.l = 1 & ck;
      const Ak = ck >> 3 | kk[Qk + 1] << 5 | kk[Qk + 2] << 13,
        bk = (Qk += 3) + Ak;
      if (1 == Uk) {
        if (Qk >= kk.length) return;
        return Rk.b = Qk + 1, Yk ? (Tk(Yk, kk[Qk], Rk.y, Rk.y += Ak), Yk) : Tk(new jk(Ak), kk[Qk])
      }
      if (!(bk > kk.length)) {
        if (0 == Uk) return Rk.b = bk, Yk ? (Yk.set(kk.subarray(Qk, bk), Rk.y), Rk.y += Ak, Yk) : wk(kk, Qk, bk);
        if (2 == Uk) {
          const ck = kk[Qk],
            Uk = 3 & ck,
            Ak = ck >> 2 & 3;
          let nk = ck >> 4,
            Kk = 0,
            ak = 0;
          Uk < 2 ? 1 & Ak ? nk |= kk[++Qk] << 4 | (2 & Ak && kk[++Qk] << 12) : nk = ck >> 3 : (ak = Ak, Ak < 2 ? (nk |= (63 & kk[++Qk]) << 4, Kk = kk[Qk] >> 6 | kk[++Qk] << 2) : 2 == Ak ? (nk |= kk[++Qk] << 4 | (3 & kk[++Qk]) << 12, Kk = kk[Qk] >> 2 | kk[++Qk] << 6) : (nk |= kk[++Qk] << 4 | (63 & kk[++Qk]) << 12, Kk = kk[Qk] >> 6 | kk[++Qk] << 2 | kk[++Qk] << 10)), ++Qk;
          let pk = Yk ? Yk.subarray(Rk.y, Rk.y + Rk.m) : new jk(Rk.m),
            zk = pk.length - nk;
          if (zk < 0 && yk(0), 0 == Uk) pk.set(kk.subarray(Qk, Qk += nk), zk);
          else if (1 == Uk) Tk(pk, kk[Qk++], zk);
          else {
            let Yk = Rk.h;
            if (2 == Uk) {
              const wk = ((kk, Rk) => {
                let Yk = 0,
                  Qk = -1;
                const wk = new jk(292),
                  ck = kk[Rk],
                  Uk = wk.subarray(0, 256),
                  Ak = wk.subarray(256, 268),
                  Gk = new rk(wk.buffer, 268);
                if (ck < 128) {
                  const [jk, rk] = Ek(kk, Rk + 1, 6), Yk = jk << 3, wk = kk[Rk += ck];
                  wk || yk(0);
                  let Tk = 0,
                    Ak = 0,
                    Gk = rk.b,
                    Lk = Gk,
                    Dk = (++Rk << 3) - 8 + Ck(wk);
                  for (; Qk > 254 && yk(0), Dk -= Gk, !(Dk < Yk);) {
                    let Rk = Dk >> 3;
                    if (Tk += (kk[Rk] | kk[Rk + 1] << 8) >> (7 & Dk) & (1 << Gk) - 1, Uk[++Qk] = rk.s[Tk], Dk -= Lk, Dk < Yk) break;
                    Rk = Dk >> 3, Ak += (kk[Rk] | kk[Rk + 1] << 8) >> (7 & Dk) & (1 << Lk) - 1, Uk[++Qk] = rk.s[Ak], Gk = rk.n[Tk], Tk = rk.t[Tk], Lk = rk.n[Ak], Ak = rk.t[Ak]
                  }++Qk > 255 && yk(0)
                } else {
                  for (Qk = ck - 127; Yk < Qk; Yk += 2) {
                    const jk = kk[++Rk];
                    Uk[Yk] = jk >> 4, Uk[Yk + 1] = 15 & jk
                  }++Rk
                }
                let Lk = 0;
                for (Yk = 0; Yk < Qk; ++Yk) {
                  const kk = Uk[Yk];
                  kk > 11 && yk(0), Lk += kk && 1 << kk - 1
                }
                const Dk = Ck(Lk) + 1,
                  bk = 1 << Dk,
                  Bk = bk - Lk;
                for (Bk & Bk - 1 && yk(0), Uk[Qk++] = Ck(Bk) + 1, Yk = 0; Yk < Qk; ++Yk) {
                  const kk = Uk[Yk];
                  ++Ak[Uk[Yk] = kk && Dk + 1 - kk]
                }
                const Ik = new jk(bk << 1),
                  dk = Ik.subarray(0, bk),
                  lk = Ik.subarray(bk);
                for (Gk[Dk] = 0, Yk = Dk; Yk > 0; --Yk) {
                  const kk = Gk[Yk];
                  Tk(lk, Yk, kk, Gk[Yk - 1] = kk + Ak[Yk] * (1 << Dk - Yk))
                }
                for (Gk[0] != bk && yk(0), Yk = 0; Yk < Qk; ++Yk) {
                  const kk = Uk[Yk];
                  if (kk) {
                    const Rk = Gk[kk];
                    Tk(dk, Yk, Rk, Gk[kk] = Rk + (1 << Dk - kk))
                  }
                }
                return [Rk, {
                  n: lk,
                  b: Dk,
                  s: dk
                }]
              })(kk, Qk);
              Kk += Qk - (Qk = wk[0]), Rk.h = Yk = wk[1]
            } else Yk || yk(0);
            (ak ? qk : Sk)(kk.subarray(Qk, Qk += Kk), pk.subarray(zk), Yk)
          }
          let Fk = kk[Qk++];
          if (Fk) {
            255 == Fk ? Fk = 32512 + (kk[Qk++] | kk[Qk++] << 8) : Fk > 127 && (Fk = Fk - 128 << 8 | kk[Qk++]);
            const Tk = kk[Qk++];
            3 & Tk && yk(0);
            const ck = [Lk, Dk, Gk];
            for (let Yk = 2; Yk > -1; --Yk) {
              const wk = Tk >> 2 + (Yk << 1) & 3;
              if (1 == wk) {
                const Rk = new jk([0, 0, kk[Qk++]]);
                ck[Yk] = {
                  s: Rk.subarray(2, 3),
                  n: Rk.subarray(0, 1),
                  t: new rk(Rk.buffer, 0, 1),
                  b: 0
                }
              } else 2 == wk ? [Qk, ck[Yk]] = Ek(kk, Qk, 9 - (1 & Yk)) : 3 == wk && (Rk.t || yk(0), ck[Yk] = Rk.t[Yk])
            }
            const [Uk, Ak, Sk] = Rk.t = ck, qk = kk[bk - 1];
            qk || yk(0);
            let nk = (bk << 3) - 8 + Ck(qk) - Sk.b,
              Kk = nk >> 3,
              ak = 0,
              Hk = (kk[Kk] | kk[Kk + 1] << 8) >> (7 & nk) & (1 << Sk.b) - 1;
            Kk = (nk -= Ak.b) >> 3;
            let Zk = (kk[Kk] | kk[Kk + 1] << 8) >> (7 & nk) & (1 << Ak.b) - 1;
            Kk = (nk -= Uk.b) >> 3;
            let tk = (kk[Kk] | kk[Kk + 1] << 8) >> (7 & nk) & (1 << Uk.b) - 1;
            for (++Fk; --Fk;) {
              const jk = Sk.s[Hk],
                rk = Sk.n[Hk],
                Yk = Uk.s[tk],
                Qk = Uk.n[tk],
                wk = Ak.s[Zk],
                Tk = Ak.n[Zk];
              Kk = (nk -= wk) >> 3;
              const ck = 1 << wk;
              let Ck = ck + ((kk[Kk] | kk[Kk + 1] << 8 | kk[Kk + 2] << 16 | kk[Kk + 3] << 24) >>> (7 & nk) & ck - 1);
              Kk = (nk -= dk[Yk]) >> 3;
              let Ek = lk[Yk] + ((kk[Kk] | kk[Kk + 1] << 8 | kk[Kk + 2] << 16) >> (7 & nk) & (1 << dk[Yk]) - 1);
              Kk = (nk -= Bk[jk]) >> 3;
              const Gk = Ik[jk] + ((kk[Kk] | kk[Kk + 1] << 8 | kk[Kk + 2] << 16) >> (7 & nk) & (1 << Bk[jk]) - 1);
              if ((nk < 0 || zk + Gk > pk.length || ak + Gk + Ek > pk.length) && yk(0), Kk = (nk -= rk) >> 3, Hk = Sk.t[Hk] + ((kk[Kk] | kk[Kk + 1] << 8) >> (7 & nk) & (1 << rk) - 1), Kk = (nk -= Qk) >> 3, tk = Uk.t[tk] + ((kk[Kk] | kk[Kk + 1] << 8) >> (7 & nk) & (1 << Qk) - 1), Kk = (nk -= Tk) >> 3, Zk = Ak.t[Zk] + ((kk[Kk] | kk[Kk + 1] << 8) >> (7 & nk) & (1 << Tk) - 1), Ck > 3) Rk.o[2] = Rk.o[1], Rk.o[1] = Rk.o[0], Rk.o[0] = Ck -= 3;
              else {
                const kk = Ck - (0 != Gk);
                kk ? (Ck = 3 == kk ? Rk.o[0] - 1 : Rk.o[kk], kk > 1 && (Rk.o[2] = Rk.o[1]), Rk.o[1] = Rk.o[0], Rk.o[0] = Ck) : Ck = Rk.o[0]
              }
              for (let kk = 0; kk < Gk; ++kk) pk[ak + kk] = pk[zk + kk];
              ak += Gk, zk += Gk;
              let Lk = ak - Ck;
              if (Lk < 0) {
                let kk = -Lk;
                const jk = Rk.e + Lk;
                jk < 0 && yk(4), kk > Ek && (kk = Ek);
                for (let rk = 0; rk < kk; ++rk) pk[ak + rk] = Rk.w[jk + rk];
                ak += kk, Ek -= kk, Lk = 0
              }
              for (let kk = 0; kk < Ek; ++kk) pk[ak + kk] = pk[Lk + kk];
              ak += Ek
            }
            if (ak != zk)
              for (; zk < pk.length;) pk[ak++] = pk[zk++];
            else ak = pk.length;
            Yk ? Rk.y += ak : pk = wk(pk, 0, ak)
          } else if (Yk) {
            if (Rk.y += nk, zk)
              for (let kk = 0; kk < nk; ++kk) pk[kk] = pk[zk + kk]
          } else zk && (pk = wk(pk, zk));
          return Rk.b = bk, pk
        }
        yk(2)
      }
    };
  class Kk {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(kk) {
      this.size = kk
    }
    push(kk) {
      if (this.done) return;
      if (this.parts.push(kk), this.held += kk.length, this.held < this.needed) return;
      const Rk = ((kk, Rk) => {
        if (1 == kk.length) return kk[0];
        const rk = new jk(Rk);
        for (let jk = 0, Yk = 0; jk < kk.length; ++jk) {
          const Rk = kk[jk];
          rk.set(Rk, Yk), Yk += Rk.length
        }
        return rk
      })(this.parts, this.held);
      let rk = this.st;
      if (!rk) {
        const kk = Ak(Rk, new jk(0));
        "number" != typeof kk && kk.u === this.size || yk(0, `not a zstd frame of ${this.size} bytes`), rk = this.st = Ak(Rk, 1), rk.e = 0, this.output = rk.w
      }
      for (;;) {
        const kk = Rk.length - rk.b;
        if (kk < 3) {
          this.needed = 3;
          break
        }
        const jk = Rk[rk.b],
          Yk = jk >> 1 & 3;
        3 == Yk && yk(2);
        const Qk = jk >> 3 | Rk[rk.b + 1] << 5 | Rk[rk.b + 2] << 13;
        Qk > rk.m && yk(0), 0 == Yk && rk.y + Qk > rk.u && yk(0);
        const wk = 1 == Yk ? 4 : 3 + Qk;
        if (kk < wk) {
          this.needed = wk;
          break
        }
        if (nk(Rk, rk, rk.w) || yk(5), rk.e = rk.y, (rk.y > rk.u || rk.l && rk.y != rk.u) && yk(0), rk.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = rk.y;
      const Yk = Rk.subarray(rk.b);
      this.parts = Yk.length ? [Yk] : [], this.held = Yk.length, rk.b = 0
    }
  }
  class ak {
    post;
    href = "";
    SA = null;
    given = 0;
    stopped = !1;
    constructor(kk) {
      this.post = kk
    }
    take(Rk) {
      if (!this.stopped) try {
        this.answer(Rk)
      } catch (jk) {
        this.stop(jk instanceof RangeError ? `out of memory decoding ${this.href}: ${kk(jk)}` : `${this.href} did not decode: ${kk(jk)}`)
      }
    }
    answer(kk) {
      if (null === this.SA) {
        const [Rk, jk] = kk;
        return this.href = Rk, void(this.SA = new Kk(jk))
      }
      if (null === kk) return void this.stop(`${this.href} ended before its module did`);
      const Rk = this.SA;
      Rk.push(kk);
      const {
        output: jk,
        decoded: rk
      } = Rk;
      if (null !== jk && rk > this.given) {
        const kk = jk.slice(this.given, rk).buffer;
        this.given = rk, this.post(kk, [kk])
      }
      Rk.done && this.stop(!0)
    }
    stop(kk) {
      this.stopped = !0, this.post(kk)
    }
  }
  const pk = globalThis.WorkerGlobalScope;
  if (void 0 !== pk && globalThis instanceof pk) {
    const kk = globalThis,
      Rk = new ak((function(Rk) {
        let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        kk.postMessage(Rk, jk)
      }));
    kk.addEventListener("message", (kk => {
      let {
        data: jk
      } = kk;
      Rk.take(jk)
    }))
  }
})();