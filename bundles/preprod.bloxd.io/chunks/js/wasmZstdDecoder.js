(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var kk = __webpack_require__.u,
        ek = __webpack_require__.e,
        Ck = {},
        Xk = {};
      __webpack_require__.u = function(ek) {
        return kk(ek) + (Ck.hasOwnProperty(ek) ? "?" + Ck[ek] : "")
      }, __webpack_require__.e = function(Sk) {
        return ek(Sk).catch((function(ek) {
          var Tk = Xk.hasOwnProperty(Sk) ? Xk[Sk] : 4;
          if (Tk < 1) {
            var wk = kk(Sk);
            if (ek.message = "Loading chunk " + Sk + " failed after 4 retries.\n(" + wk + ")", ek.request = wk, Ck[Sk] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Xk[Sk]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ek.code) {
              var ik = __webpack_require__.miniCssF(Sk);
              ek.message = ek.message.replace("Loading chunk", "Loading CSS chunk").replace(wk, ik), ek.request = ik, "function" === typeof reportError ? reportError(ek) : console.error(ek);
              var Gk = [];
              return __webpack_require__.f.j(Sk, Gk), Promise.all(Gk)
            }
            throw ek
          }
          return new Promise((function(kk) {
            var ek = 4 - Tk + 1;
            setTimeout((function() {
              var ek = "cache-bust=" + Date.now();
              Ck[Sk] = ek, Xk[Sk] = Tk - 1, kk(__webpack_require__.e(Sk))
            }), function(kk) {
              return 500 * Math.pow(2, kk)
            }(ek))
          }))
        }))
      }
    }
  })();

  function kk(kk) {
    return kk instanceof Error ? kk.message : String(kk)
  }
  const ek = ArrayBuffer,
    Ck = Uint8Array,
    Xk = Uint16Array,
    Sk = Int16Array,
    Tk = Int32Array,
    wk = (kk, ek, Xk) => {
      if (Ck.prototype.slice) return Ck.prototype.slice.call(kk, ek, Xk);
      (null == ek || ek < 0) && (ek = 0), (null == Xk || Xk > kk.length) && (Xk = kk.length);
      const Sk = new Ck(Xk - ek);
      return Sk.set(kk.subarray(ek, Xk)), Sk
    },
    ik = (kk, ek, Xk, Sk) => {
      if (Ck.prototype.fill) return Ck.prototype.fill.call(kk, ek, Xk, Sk);
      for ((null == Xk || Xk < 0) && (Xk = 0), (null == Sk || Sk > kk.length) && (Sk = kk.length); Xk < Sk; ++Xk) kk[Xk] = ek;
      return kk
    },
    Gk = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Vk = (kk, ek, Ck) => {
      const Xk = new Error(ek || Gk[kk]);
      if (Xk.code = kk, Error.captureStackTrace && Error.captureStackTrace(Xk, Vk), !Ck) throw Xk;
      return Xk
    },
    Yk = (kk, ek, Ck) => {
      let Xk = 0,
        Sk = 0;
      for (; Xk < Ck; ++Xk) Sk |= kk[ek++] << (Xk << 3);
      return Sk
    },
    dk = (kk, ek) => {
      const Xk = kk[0] | kk[1] << 8 | kk[2] << 16;
      if (3126568 == Xk && 253 == kk[3]) {
        const Xk = kk[4],
          Sk = Xk >> 5 & 1,
          wk = Xk >> 2 & 1,
          ik = 3 & Xk,
          Gk = Xk >> 6;
        8 & Xk && Vk(0);
        let dk = 6 - Sk;
        const uk = 3 == ik ? 4 : ik,
          Kk = Yk(kk, dk, uk);
        dk += uk;
        const Qk = Gk ? 1 << Gk : Sk,
          Jk = Yk(kk, dk, Qk) + (1 == Gk && 256);
        let Pk = Jk;
        if (!Sk) {
          const ek = 1 << 10 + (kk[5] >> 3);
          Pk = ek + (ek >> 3) * (7 & kk[5])
        }
        Pk > 2145386496 && Vk(1);
        const xk = new Ck((1 == ek ? Jk || Pk : ek ? 0 : Pk) + 12);
        return xk[0] = 1, xk[4] = 4, xk[8] = 8, {
          b: dk + Qk,
          y: 0,
          l: 0,
          d: Kk,
          w: ek && 1 != ek ? ek : xk.subarray(12),
          e: Pk,
          o: new Tk(xk.buffer, 0, 3),
          u: Jk,
          c: wk,
          m: Math.min(131072, Pk)
        }
      }
      if (25481893 == (Xk >> 4 | kk[3] << 20)) return 8 + (((Sk = kk)[wk = 4] | Sk[wk + 1] << 8 | Sk[wk + 2] << 16 | Sk[wk + 3] << 24) >>> 0);
      var Sk, wk;
      Vk(0)
    },
    uk = kk => {
      let ek = 0;
      for (; 1 << ek <= kk; ++ek);
      return ek - 1
    },
    Kk = (kk, Tk, wk) => {
      let ik = 4 + (Tk << 3);
      const Gk = 5 + (15 & kk[Tk]);
      Gk > wk && Vk(3);
      const Yk = 1 << Gk;
      let dk = Yk,
        Kk = -1,
        Qk = -1,
        Jk = -1,
        Pk = Yk;
      const xk = new ek(512 + (Yk << 2)),
        ck = new Sk(xk, 0, 256),
        Ak = new Xk(xk, 0, 256),
        yk = new Xk(xk, 512, Yk),
        Uk = 512 + (Yk << 1),
        Rk = new Ck(xk, Uk, Yk),
        lk = new Ck(xk, Uk + Yk);
      for (; Kk < 255 && dk > 0;) {
        const ek = uk(dk + 1),
          Ck = ik >> 3,
          Xk = (1 << ek + 1) - 1;
        let Sk = (kk[Ck] | kk[Ck + 1] << 8 | kk[Ck + 2] << 16) >> (7 & ik) & Xk;
        const Tk = (1 << ek) - 1,
          wk = Xk - dk - 1,
          Gk = Sk & Tk;
        if (Gk < wk ? (ik += ek, Sk = Gk) : (ik += ek + 1, Sk > Tk && (Sk -= wk)), ck[++Kk] = --Sk, -1 == Sk ? (dk += Sk, Rk[--Pk] = Kk) : dk -= Sk, !Sk)
          do {
            const ek = ik >> 3;
            Qk = (kk[ek] | kk[ek + 1] << 8) >> (7 & ik) & 3, ik += 2, Kk += Qk
          } while (3 == Qk)
      }(Kk > 255 || dk) && Vk(0);
      let pk = 0;
      const nk = (Yk >> 1) + (Yk >> 3) + 3,
        fk = Yk - 1;
      for (let ek = 0; ek <= Kk; ++ek) {
        const kk = ck[ek];
        if (kk < 1) Ak[ek] = -kk;
        else
          for (Jk = 0; Jk < kk; ++Jk) {
            Rk[pk] = ek;
            do {
              pk = pk + nk & fk
            } while (pk >= Pk)
          }
      }
      for (pk && Vk(0), Jk = 0; Jk < Yk; ++Jk) {
        const kk = Ak[Rk[Jk]]++,
          ek = lk[Jk] = Gk - uk(kk);
        yk[Jk] = (kk << ek) - Yk
      }
      return [ik + 7 >> 3, {
        b: Gk,
        s: Rk,
        n: lk,
        t: yk
      }]
    },
    Qk = Kk(new Ck([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Jk = Kk(new Ck([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Pk = Kk(new Ck([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    xk = (kk, ek) => {
      const Ck = kk.length,
        Xk = new Tk(Ck);
      for (let Sk = 0; Sk < Ck; ++Sk) Xk[Sk] = ek, ek += 1 << kk[Sk];
      return Xk
    },
    ck = new Ck(new Tk([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Ak = xk(ck, 0),
    yk = new Ck(new Tk([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Uk = xk(yk, 3),
    Rk = (kk, ek, Ck) => {
      const Xk = kk.length,
        Sk = ek.length,
        Tk = kk[Xk - 1],
        wk = (1 << Ck.b) - 1,
        ik = -Ck.b;
      Tk || Vk(0);
      let Gk = 0,
        Yk = Ck.b,
        dk = (Xk << 3) - 8 + uk(Tk) - Yk,
        Kk = -1;
      for (; dk > ik && Kk < Sk;) {
        const Xk = dk >> 3;
        Gk = (Gk << Yk | (kk[Xk] | kk[Xk + 1] << 8 | kk[Xk + 2] << 16) >> (7 & dk)) & wk, ek[++Kk] = Ck.s[Gk], dk -= Yk = Ck.n[Gk]
      }
      dk == ik && Kk + 1 == Sk || Vk(0)
    },
    lk = (kk, ek, Ck) => {
      let Xk = 6;
      const Sk = ek.length + 3 >> 2,
        Tk = Sk << 1,
        wk = Sk + Tk;
      Rk(kk.subarray(Xk, Xk += kk[0] | kk[1] << 8), ek.subarray(0, Sk), Ck), Rk(kk.subarray(Xk, Xk += kk[2] | kk[3] << 8), ek.subarray(Sk, Tk), Ck), Rk(kk.subarray(Xk, Xk += kk[4] | kk[5] << 8), ek.subarray(Tk, wk), Ck), Rk(kk.subarray(Xk), ek.subarray(wk), Ck)
    },
    pk = (kk, ek, Sk) => {
      let Tk = ek.b;
      const Gk = kk[Tk],
        Yk = Gk >> 1 & 3;
      ek.l = 1 & Gk;
      const dk = Gk >> 3 | kk[Tk + 1] << 5 | kk[Tk + 2] << 13,
        xk = (Tk += 3) + dk;
      if (1 == Yk) {
        if (Tk >= kk.length) return;
        return ek.b = Tk + 1, Sk ? (ik(Sk, kk[Tk], ek.y, ek.y += dk), Sk) : ik(new Ck(dk), kk[Tk])
      }
      if (!(xk > kk.length)) {
        if (0 == Yk) return ek.b = xk, Sk ? (Sk.set(kk.subarray(Tk, xk), ek.y), ek.y += dk, Sk) : wk(kk, Tk, xk);
        if (2 == Yk) {
          const Gk = kk[Tk],
            Yk = 3 & Gk,
            dk = Gk >> 2 & 3;
          let pk = Gk >> 4,
            nk = 0,
            fk = 0;
          Yk < 2 ? 1 & dk ? pk |= kk[++Tk] << 4 | (2 & dk && kk[++Tk] << 12) : pk = Gk >> 3 : (fk = dk, dk < 2 ? (pk |= (63 & kk[++Tk]) << 4, nk = kk[Tk] >> 6 | kk[++Tk] << 2) : 2 == dk ? (pk |= kk[++Tk] << 4 | (3 & kk[++Tk]) << 12, nk = kk[Tk] >> 2 | kk[++Tk] << 6) : (pk |= kk[++Tk] << 4 | (63 & kk[++Tk]) << 12, nk = kk[Tk] >> 6 | kk[++Tk] << 2 | kk[++Tk] << 10)), ++Tk;
          let Zk = Sk ? Sk.subarray(ek.y, ek.y + ek.m) : new Ck(ek.m),
            ak = Zk.length - pk;
          if (ak < 0 && Vk(0), 0 == Yk) Zk.set(kk.subarray(Tk, Tk += pk), ak);
          else if (1 == Yk) ik(Zk, kk[Tk++], ak);
          else {
            let Sk = ek.h;
            if (2 == Yk) {
              const wk = ((kk, ek) => {
                let Sk = 0,
                  Tk = -1;
                const wk = new Ck(292),
                  Gk = kk[ek],
                  Yk = wk.subarray(0, 256),
                  dk = wk.subarray(256, 268),
                  Qk = new Xk(wk.buffer, 268);
                if (Gk < 128) {
                  const [Ck, Xk] = Kk(kk, ek + 1, 6), Sk = Ck << 3, wk = kk[ek += Gk];
                  wk || Vk(0);
                  let ik = 0,
                    dk = 0,
                    Qk = Xk.b,
                    Jk = Qk,
                    Pk = (++ek << 3) - 8 + uk(wk);
                  for (; Tk > 254 && Vk(0), Pk -= Qk, !(Pk < Sk);) {
                    let ek = Pk >> 3;
                    if (ik += (kk[ek] | kk[ek + 1] << 8) >> (7 & Pk) & (1 << Qk) - 1, Yk[++Tk] = Xk.s[ik], Pk -= Jk, Pk < Sk) break;
                    ek = Pk >> 3, dk += (kk[ek] | kk[ek + 1] << 8) >> (7 & Pk) & (1 << Jk) - 1, Yk[++Tk] = Xk.s[dk], Qk = Xk.n[ik], ik = Xk.t[ik], Jk = Xk.n[dk], dk = Xk.t[dk]
                  }++Tk > 255 && Vk(0)
                } else {
                  for (Tk = Gk - 127; Sk < Tk; Sk += 2) {
                    const Ck = kk[++ek];
                    Yk[Sk] = Ck >> 4, Yk[Sk + 1] = 15 & Ck
                  }++ek
                }
                let Jk = 0;
                for (Sk = 0; Sk < Tk; ++Sk) {
                  const kk = Yk[Sk];
                  kk > 11 && Vk(0), Jk += kk && 1 << kk - 1
                }
                const Pk = uk(Jk) + 1,
                  xk = 1 << Pk,
                  ck = xk - Jk;
                for (ck & ck - 1 && Vk(0), Yk[Tk++] = uk(ck) + 1, Sk = 0; Sk < Tk; ++Sk) {
                  const kk = Yk[Sk];
                  ++dk[Yk[Sk] = kk && Pk + 1 - kk]
                }
                const Ak = new Ck(xk << 1),
                  yk = Ak.subarray(0, xk),
                  Uk = Ak.subarray(xk);
                for (Qk[Pk] = 0, Sk = Pk; Sk > 0; --Sk) {
                  const kk = Qk[Sk];
                  ik(Uk, Sk, kk, Qk[Sk - 1] = kk + dk[Sk] * (1 << Pk - Sk))
                }
                for (Qk[0] != xk && Vk(0), Sk = 0; Sk < Tk; ++Sk) {
                  const kk = Yk[Sk];
                  if (kk) {
                    const ek = Qk[kk];
                    ik(yk, Sk, ek, Qk[kk] = ek + (1 << Pk - kk))
                  }
                }
                return [ek, {
                  n: Uk,
                  b: Pk,
                  s: yk
                }]
              })(kk, Tk);
              nk += Tk - (Tk = wk[0]), ek.h = Sk = wk[1]
            } else Sk || Vk(0);
            (fk ? lk : Rk)(kk.subarray(Tk, Tk += nk), Zk.subarray(ak), Sk)
          }
          let qk = kk[Tk++];
          if (qk) {
            255 == qk ? qk = 32512 + (kk[Tk++] | kk[Tk++] << 8) : qk > 127 && (qk = qk - 128 << 8 | kk[Tk++]);
            const ik = kk[Tk++];
            3 & ik && Vk(0);
            const Gk = [Jk, Pk, Qk];
            for (let Sk = 2; Sk > -1; --Sk) {
              const wk = ik >> 2 + (Sk << 1) & 3;
              if (1 == wk) {
                const ek = new Ck([0, 0, kk[Tk++]]);
                Gk[Sk] = {
                  s: ek.subarray(2, 3),
                  n: ek.subarray(0, 1),
                  t: new Xk(ek.buffer, 0, 1),
                  b: 0
                }
              } else 2 == wk ? [Tk, Gk[Sk]] = Kk(kk, Tk, 9 - (1 & Sk)) : 3 == wk && (ek.t || Vk(0), Gk[Sk] = ek.t[Sk])
            }
            const [Yk, dk, Rk] = ek.t = Gk, lk = kk[xk - 1];
            lk || Vk(0);
            let pk = (xk << 3) - 8 + uk(lk) - Rk.b,
              nk = pk >> 3,
              fk = 0,
              bk = (kk[nk] | kk[nk + 1] << 8) >> (7 & pk) & (1 << Rk.b) - 1;
            nk = (pk -= dk.b) >> 3;
            let rk = (kk[nk] | kk[nk + 1] << 8) >> (7 & pk) & (1 << dk.b) - 1;
            nk = (pk -= Yk.b) >> 3;
            let Mk = (kk[nk] | kk[nk + 1] << 8) >> (7 & pk) & (1 << Yk.b) - 1;
            for (++qk; --qk;) {
              const Ck = Rk.s[bk],
                Xk = Rk.n[bk],
                Sk = Yk.s[Mk],
                Tk = Yk.n[Mk],
                wk = dk.s[rk],
                ik = dk.n[rk];
              nk = (pk -= wk) >> 3;
              const Gk = 1 << wk;
              let uk = Gk + ((kk[nk] | kk[nk + 1] << 8 | kk[nk + 2] << 16 | kk[nk + 3] << 24) >>> (7 & pk) & Gk - 1);
              nk = (pk -= yk[Sk]) >> 3;
              let Kk = Uk[Sk] + ((kk[nk] | kk[nk + 1] << 8 | kk[nk + 2] << 16) >> (7 & pk) & (1 << yk[Sk]) - 1);
              nk = (pk -= ck[Ck]) >> 3;
              const Qk = Ak[Ck] + ((kk[nk] | kk[nk + 1] << 8 | kk[nk + 2] << 16) >> (7 & pk) & (1 << ck[Ck]) - 1);
              if ((pk < 0 || ak + Qk > Zk.length || fk + Qk + Kk > Zk.length) && Vk(0), nk = (pk -= Xk) >> 3, bk = Rk.t[bk] + ((kk[nk] | kk[nk + 1] << 8) >> (7 & pk) & (1 << Xk) - 1), nk = (pk -= Tk) >> 3, Mk = Yk.t[Mk] + ((kk[nk] | kk[nk + 1] << 8) >> (7 & pk) & (1 << Tk) - 1), nk = (pk -= ik) >> 3, rk = dk.t[rk] + ((kk[nk] | kk[nk + 1] << 8) >> (7 & pk) & (1 << ik) - 1), uk > 3) ek.o[2] = ek.o[1], ek.o[1] = ek.o[0], ek.o[0] = uk -= 3;
              else {
                const kk = uk - (0 != Qk);
                kk ? (uk = 3 == kk ? ek.o[0] - 1 : ek.o[kk], kk > 1 && (ek.o[2] = ek.o[1]), ek.o[1] = ek.o[0], ek.o[0] = uk) : uk = ek.o[0]
              }
              for (let kk = 0; kk < Qk; ++kk) Zk[fk + kk] = Zk[ak + kk];
              fk += Qk, ak += Qk;
              let Jk = fk - uk;
              if (Jk < 0) {
                let kk = -Jk;
                const Ck = ek.e + Jk;
                Ck < 0 && Vk(4), kk > Kk && (kk = Kk);
                for (let Xk = 0; Xk < kk; ++Xk) Zk[fk + Xk] = ek.w[Ck + Xk];
                fk += kk, Kk -= kk, Jk = 0
              }
              for (let kk = 0; kk < Kk; ++kk) Zk[fk + kk] = Zk[Jk + kk];
              fk += Kk
            }
            if (fk != ak)
              for (; ak < Zk.length;) Zk[fk++] = Zk[ak++];
            else fk = Zk.length;
            Sk ? ek.y += fk : Zk = wk(Zk, 0, fk)
          } else if (Sk) {
            if (ek.y += pk, ak)
              for (let kk = 0; kk < pk; ++kk) Zk[kk] = Zk[ak + kk]
          } else ak && (Zk = wk(Zk, ak));
          return ek.b = xk, Zk
        }
        Vk(2)
      }
    };
  class nk {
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
      const ek = ((kk, ek) => {
        if (1 == kk.length) return kk[0];
        const Xk = new Ck(ek);
        for (let Ck = 0, Sk = 0; Ck < kk.length; ++Ck) {
          const ek = kk[Ck];
          Xk.set(ek, Sk), Sk += ek.length
        }
        return Xk
      })(this.parts, this.held);
      let Xk = this.st;
      if (!Xk) {
        const kk = dk(ek, new Ck(0));
        "number" != typeof kk && kk.u === this.size || Vk(0, `not a zstd frame of ${this.size} bytes`), Xk = this.st = dk(ek, 1), Xk.e = 0, this.output = Xk.w
      }
      for (;;) {
        const kk = ek.length - Xk.b;
        if (kk < 3) {
          this.needed = 3;
          break
        }
        const Ck = ek[Xk.b],
          Sk = Ck >> 1 & 3;
        3 == Sk && Vk(2);
        const Tk = Ck >> 3 | ek[Xk.b + 1] << 5 | ek[Xk.b + 2] << 13;
        Tk > Xk.m && Vk(0), 0 == Sk && Xk.y + Tk > Xk.u && Vk(0);
        const wk = 1 == Sk ? 4 : 3 + Tk;
        if (kk < wk) {
          this.needed = wk;
          break
        }
        if (pk(ek, Xk, Xk.w) || Vk(5), Xk.e = Xk.y, (Xk.y > Xk.u || Xk.l && Xk.y != Xk.u) && Vk(0), Xk.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Xk.y;
      const Sk = ek.subarray(Xk.b);
      this.parts = Sk.length ? [Sk] : [], this.held = Sk.length, Xk.b = 0
    }
  }
  class fk {
    post;
    href = "";
    Vd = null;
    given = 0;
    stopped = !1;
    constructor(kk) {
      this.post = kk
    }
    take(ek) {
      if (!this.stopped) try {
        this.answer(ek)
      } catch (Ck) {
        this.stop(Ck instanceof RangeError ? `out of memory decoding ${this.href}: ${kk(Ck)}` : `${this.href} did not decode: ${kk(Ck)}`)
      }
    }
    answer(kk) {
      if (null === this.Vd) {
        const [ek, Ck] = kk;
        return this.href = ek, void(this.Vd = new nk(Ck))
      }
      if (null === kk) return void this.stop(`${this.href} ended before its module did`);
      const ek = this.Vd;
      ek.push(kk);
      const {
        output: Ck,
        decoded: Xk
      } = ek;
      if (null !== Ck && Xk > this.given) {
        const kk = Ck.slice(this.given, Xk).buffer;
        this.given = Xk, this.post(kk, [kk])
      }
      ek.done && this.stop(!0)
    }
    stop(kk) {
      this.stopped = !0, this.post(kk)
    }
  }
  const Zk = globalThis.WorkerGlobalScope;
  if (void 0 !== Zk && globalThis instanceof Zk) {
    const kk = globalThis,
      ek = new fk((function(ek) {
        let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        kk.postMessage(ek, Ck)
      }));
    kk.addEventListener("message", (kk => {
      let {
        data: Ck
      } = kk;
      ek.take(Ck)
    }))
  }
})();