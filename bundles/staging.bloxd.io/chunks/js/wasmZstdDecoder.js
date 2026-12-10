(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ff = __webpack_require__.u,
        tf = __webpack_require__.e,
        If = {},
        bf = {};
      __webpack_require__.u = function(tf) {
        return ff(tf) + (If.hasOwnProperty(tf) ? "?" + If[tf] : "")
      }, __webpack_require__.e = function(ef) {
        return tf(ef).catch((function(tf) {
          var Lf = bf.hasOwnProperty(ef) ? bf[ef] : 4;
          if (Lf < 1) {
            var nf = ff(ef);
            if (tf.message = "Loading chunk " + ef + " failed after 4 retries.\n(" + nf + ")", tf.request = nf, If[ef] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete bf[ef]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === tf.code) {
              var Ef = __webpack_require__.miniCssF(ef);
              tf.message = tf.message.replace("Loading chunk", "Loading CSS chunk").replace(nf, Ef), tf.request = Ef, "function" === typeof reportError ? reportError(tf) : console.error(tf);
              var af = [];
              return __webpack_require__.f.j(ef, af), Promise.all(af)
            }
            throw tf
          }
          return new Promise((function(ff) {
            var tf = 4 - Lf + 1;
            setTimeout((function() {
              var tf = "cache-bust=" + Date.now();
              If[ef] = tf, bf[ef] = Lf - 1, ff(__webpack_require__.e(ef))
            }), function(ff) {
              return 500 * Math.pow(2, ff)
            }(tf))
          }))
        }))
      }
    }
  })();

  function ff(ff) {
    return ff instanceof Error ? ff.message : String(ff)
  }
  const tf = ArrayBuffer,
    If = Uint8Array,
    bf = Uint16Array,
    ef = Int16Array,
    Lf = Int32Array,
    nf = (ff, tf, bf) => {
      if (If.prototype.slice) return If.prototype.slice.call(ff, tf, bf);
      (null == tf || tf < 0) && (tf = 0), (null == bf || bf > ff.length) && (bf = ff.length);
      const ef = new If(bf - tf);
      return ef.set(ff.subarray(tf, bf)), ef
    },
    Ef = (ff, tf, bf, ef) => {
      if (If.prototype.fill) return If.prototype.fill.call(ff, tf, bf, ef);
      for ((null == bf || bf < 0) && (bf = 0), (null == ef || ef > ff.length) && (ef = ff.length); bf < ef; ++bf) ff[bf] = tf;
      return ff
    },
    af = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    df = (ff, tf, If) => {
      const bf = new Error(tf || af[ff]);
      if (bf.code = ff, Error.captureStackTrace && Error.captureStackTrace(bf, df), !If) throw bf;
      return bf
    },
    sf = (ff, tf, If) => {
      let bf = 0,
        ef = 0;
      for (; bf < If; ++bf) ef |= ff[tf++] << (bf << 3);
      return ef
    },
    Df = (ff, tf) => {
      const bf = ff[0] | ff[1] << 8 | ff[2] << 16;
      if (3126568 == bf && 253 == ff[3]) {
        const bf = ff[4],
          ef = bf >> 5 & 1,
          nf = bf >> 2 & 1,
          Ef = 3 & bf,
          af = bf >> 6;
        8 & bf && df(0);
        let Df = 6 - ef;
        const zf = 3 == Ef ? 4 : Ef,
          uf = sf(ff, Df, zf);
        Df += zf;
        const Xf = af ? 1 << af : ef,
          of = sf(ff, Df, Xf) + (1 == af && 256);
        let Cf = of;
        if (!ef) {
          const tf = 1 << 10 + (ff[5] >> 3);
          Cf = tf + (tf >> 3) * (7 & ff[5])
        }
        Cf > 2145386496 && df(1);
        const wf = new If((1 == tf ? of || Cf : tf ? 0 : Cf) + 12);
        return wf[0] = 1, wf[4] = 4, wf[8] = 8, {
          b: Df + Xf,
          y: 0,
          l: 0,
          d: uf,
          w: tf && 1 != tf ? tf : wf.subarray(12),
          e: Cf,
          o: new Lf(wf.buffer, 0, 3),
          u: of,
          c: nf,
          m: Math.min(131072, Cf)
        }
      }
      if (25481893 == (bf >> 4 | ff[3] << 20)) return 8 + (((ef = ff)[nf = 4] | ef[nf + 1] << 8 | ef[nf + 2] << 16 | ef[nf + 3] << 24) >>> 0);
      var ef, nf;
      df(0)
    },
    zf = ff => {
      let tf = 0;
      for (; 1 << tf <= ff; ++tf);
      return tf - 1
    },
    uf = (ff, Lf, nf) => {
      let Ef = 4 + (Lf << 3);
      const af = 5 + (15 & ff[Lf]);
      af > nf && df(3);
      const sf = 1 << af;
      let Df = sf,
        uf = -1,
        Xf = -1,
        of = -1,
        Cf = sf;
      const wf = new tf(512 + (sf << 2)),
        Uf = new ef(wf, 0, 256),
        Jf = new bf(wf, 0, 256),
        rf = new bf(wf, 512, sf),
        Tf = 512 + (sf << 1),
        Of = new If(wf, Tf, sf),
        kf = new If(wf, Tf + sf);
      for (; uf < 255 && Df > 0;) {
        const tf = zf(Df + 1),
          If = Ef >> 3,
          bf = (1 << tf + 1) - 1;
        let ef = (ff[If] | ff[If + 1] << 8 | ff[If + 2] << 16) >> (7 & Ef) & bf;
        const Lf = (1 << tf) - 1,
          nf = bf - Df - 1,
          af = ef & Lf;
        if (af < nf ? (Ef += tf, ef = af) : (Ef += tf + 1, ef > Lf && (ef -= nf)), Uf[++uf] = --ef, -1 == ef ? (Df += ef, Of[--Cf] = uf) : Df -= ef, !ef)
          do {
            const tf = Ef >> 3;
            Xf = (ff[tf] | ff[tf + 1] << 8) >> (7 & Ef) & 3, Ef += 2, uf += Xf
          } while (3 == Xf)
      }(uf > 255 || Df) && df(0);
      let Kf = 0;
      const lf = (sf >> 1) + (sf >> 3) + 3,
        Bf = sf - 1;
      for (let tf = 0; tf <= uf; ++tf) {
        const ff = Uf[tf];
        if (ff < 1) Jf[tf] = -ff;
        else
          for (of = 0; of < ff; ++of) {
            Of[Kf] = tf;
            do {
              Kf = Kf + lf & Bf
            } while (Kf >= Cf)
          }
      }
      for (Kf && df(0), of = 0; of < sf; ++of) {
        const ff = Jf[Of[of]]++,
          tf = kf[of] = af - zf(ff);
        rf[of] = (ff << tf) - sf
      }
      return [Ef + 7 >> 3, {
        b: af,
        s: Of,
        n: kf,
        t: rf
      }]
    },
    Xf = uf(new If([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    of = uf(new If([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Cf = uf(new If([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    wf = (ff, tf) => {
      const If = ff.length,
        bf = new Lf(If);
      for (let ef = 0; ef < If; ++ef) bf[ef] = tf, tf += 1 << ff[ef];
      return bf
    },
    Uf = new If(new Lf([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Jf = wf(Uf, 0),
    rf = new If(new Lf([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Tf = wf(rf, 3),
    Of = (ff, tf, If) => {
      const bf = ff.length,
        ef = tf.length,
        Lf = ff[bf - 1],
        nf = (1 << If.b) - 1,
        Ef = -If.b;
      Lf || df(0);
      let af = 0,
        sf = If.b,
        Df = (bf << 3) - 8 + zf(Lf) - sf,
        uf = -1;
      for (; Df > Ef && uf < ef;) {
        const bf = Df >> 3;
        af = (af << sf | (ff[bf] | ff[bf + 1] << 8 | ff[bf + 2] << 16) >> (7 & Df)) & nf, tf[++uf] = If.s[af], Df -= sf = If.n[af]
      }
      Df == Ef && uf + 1 == ef || df(0)
    },
    kf = (ff, tf, If) => {
      let bf = 6;
      const ef = tf.length + 3 >> 2,
        Lf = ef << 1,
        nf = ef + Lf;
      Of(ff.subarray(bf, bf += ff[0] | ff[1] << 8), tf.subarray(0, ef), If), Of(ff.subarray(bf, bf += ff[2] | ff[3] << 8), tf.subarray(ef, Lf), If), Of(ff.subarray(bf, bf += ff[4] | ff[5] << 8), tf.subarray(Lf, nf), If), Of(ff.subarray(bf), tf.subarray(nf), If)
    },
    Kf = (ff, tf, ef) => {
      let Lf = tf.b;
      const af = ff[Lf],
        sf = af >> 1 & 3;
      tf.l = 1 & af;
      const Df = af >> 3 | ff[Lf + 1] << 5 | ff[Lf + 2] << 13,
        wf = (Lf += 3) + Df;
      if (1 == sf) {
        if (Lf >= ff.length) return;
        return tf.b = Lf + 1, ef ? (Ef(ef, ff[Lf], tf.y, tf.y += Df), ef) : Ef(new If(Df), ff[Lf])
      }
      if (!(wf > ff.length)) {
        if (0 == sf) return tf.b = wf, ef ? (ef.set(ff.subarray(Lf, wf), tf.y), tf.y += Df, ef) : nf(ff, Lf, wf);
        if (2 == sf) {
          const af = ff[Lf],
            sf = 3 & af,
            Df = af >> 2 & 3;
          let Kf = af >> 4,
            lf = 0,
            Bf = 0;
          sf < 2 ? 1 & Df ? Kf |= ff[++Lf] << 4 | (2 & Df && ff[++Lf] << 12) : Kf = af >> 3 : (Bf = Df, Df < 2 ? (Kf |= (63 & ff[++Lf]) << 4, lf = ff[Lf] >> 6 | ff[++Lf] << 2) : 2 == Df ? (Kf |= ff[++Lf] << 4 | (3 & ff[++Lf]) << 12, lf = ff[Lf] >> 2 | ff[++Lf] << 6) : (Kf |= ff[++Lf] << 4 | (63 & ff[++Lf]) << 12, lf = ff[Lf] >> 6 | ff[++Lf] << 2 | ff[++Lf] << 10)), ++Lf;
          let Qf = ef ? ef.subarray(tf.y, tf.y + tf.m) : new If(tf.m),
            Yf = Qf.length - Kf;
          if (Yf < 0 && df(0), 0 == sf) Qf.set(ff.subarray(Lf, Lf += Kf), Yf);
          else if (1 == sf) Ef(Qf, ff[Lf++], Yf);
          else {
            let ef = tf.h;
            if (2 == sf) {
              const nf = ((ff, tf) => {
                let ef = 0,
                  Lf = -1;
                const nf = new If(292),
                  af = ff[tf],
                  sf = nf.subarray(0, 256),
                  Df = nf.subarray(256, 268),
                  Xf = new bf(nf.buffer, 268);
                if (af < 128) {
                  const [If, bf] = uf(ff, tf + 1, 6), ef = If << 3, nf = ff[tf += af];
                  nf || df(0);
                  let Ef = 0,
                    Df = 0,
                    Xf = bf.b,
                    of = Xf,
                    Cf = (++tf << 3) - 8 + zf(nf);
                  for (; Lf > 254 && df(0), Cf -= Xf, !(Cf < ef);) {
                    let tf = Cf >> 3;
                    if (Ef += (ff[tf] | ff[tf + 1] << 8) >> (7 & Cf) & (1 << Xf) - 1, sf[++Lf] = bf.s[Ef], Cf -= of, Cf < ef) break;
                    tf = Cf >> 3, Df += (ff[tf] | ff[tf + 1] << 8) >> (7 & Cf) & (1 << of) - 1, sf[++Lf] = bf.s[Df], Xf = bf.n[Ef], Ef = bf.t[Ef], of = bf.n[Df], Df = bf.t[Df]
                  }++Lf > 255 && df(0)
                } else {
                  for (Lf = af - 127; ef < Lf; ef += 2) {
                    const If = ff[++tf];
                    sf[ef] = If >> 4, sf[ef + 1] = 15 & If
                  }++tf
                }
                let of = 0;
                for (ef = 0; ef < Lf; ++ef) {
                  const ff = sf[ef];
                  ff > 11 && df(0), of += ff && 1 << ff - 1
                }
                const Cf = zf(of) + 1,
                  wf = 1 << Cf,
                  Uf = wf - of;
                for (Uf & Uf - 1 && df(0), sf[Lf++] = zf(Uf) + 1, ef = 0; ef < Lf; ++ef) {
                  const ff = sf[ef];
                  ++Df[sf[ef] = ff && Cf + 1 - ff]
                }
                const Jf = new If(wf << 1),
                  rf = Jf.subarray(0, wf),
                  Tf = Jf.subarray(wf);
                for (Xf[Cf] = 0, ef = Cf; ef > 0; --ef) {
                  const ff = Xf[ef];
                  Ef(Tf, ef, ff, Xf[ef - 1] = ff + Df[ef] * (1 << Cf - ef))
                }
                for (Xf[0] != wf && df(0), ef = 0; ef < Lf; ++ef) {
                  const ff = sf[ef];
                  if (ff) {
                    const tf = Xf[ff];
                    Ef(rf, ef, tf, Xf[ff] = tf + (1 << Cf - ff))
                  }
                }
                return [tf, {
                  n: Tf,
                  b: Cf,
                  s: rf
                }]
              })(ff, Lf);
              lf += Lf - (Lf = nf[0]), tf.h = ef = nf[1]
            } else ef || df(0);
            (Bf ? kf : Of)(ff.subarray(Lf, Lf += lf), Qf.subarray(Yf), ef)
          }
          let Af = ff[Lf++];
          if (Af) {
            255 == Af ? Af = 32512 + (ff[Lf++] | ff[Lf++] << 8) : Af > 127 && (Af = Af - 128 << 8 | ff[Lf++]);
            const Ef = ff[Lf++];
            3 & Ef && df(0);
            const af = [of, Cf, Xf];
            for (let ef = 2; ef > -1; --ef) {
              const nf = Ef >> 2 + (ef << 1) & 3;
              if (1 == nf) {
                const tf = new If([0, 0, ff[Lf++]]);
                af[ef] = {
                  s: tf.subarray(2, 3),
                  n: tf.subarray(0, 1),
                  t: new bf(tf.buffer, 0, 1),
                  b: 0
                }
              } else 2 == nf ? [Lf, af[ef]] = uf(ff, Lf, 9 - (1 & ef)) : 3 == nf && (tf.t || df(0), af[ef] = tf.t[ef])
            }
            const [sf, Df, Of] = tf.t = af, kf = ff[wf - 1];
            kf || df(0);
            let Kf = (wf << 3) - 8 + zf(kf) - Of.b,
              lf = Kf >> 3,
              Bf = 0,
              Sf = (ff[lf] | ff[lf + 1] << 8) >> (7 & Kf) & (1 << Of.b) - 1;
            lf = (Kf -= Df.b) >> 3;
            let Vf = (ff[lf] | ff[lf + 1] << 8) >> (7 & Kf) & (1 << Df.b) - 1;
            lf = (Kf -= sf.b) >> 3;
            let jf = (ff[lf] | ff[lf + 1] << 8) >> (7 & Kf) & (1 << sf.b) - 1;
            for (++Af; --Af;) {
              const If = Of.s[Sf],
                bf = Of.n[Sf],
                ef = sf.s[jf],
                Lf = sf.n[jf],
                nf = Df.s[Vf],
                Ef = Df.n[Vf];
              lf = (Kf -= nf) >> 3;
              const af = 1 << nf;
              let zf = af + ((ff[lf] | ff[lf + 1] << 8 | ff[lf + 2] << 16 | ff[lf + 3] << 24) >>> (7 & Kf) & af - 1);
              lf = (Kf -= rf[ef]) >> 3;
              let uf = Tf[ef] + ((ff[lf] | ff[lf + 1] << 8 | ff[lf + 2] << 16) >> (7 & Kf) & (1 << rf[ef]) - 1);
              lf = (Kf -= Uf[If]) >> 3;
              const Xf = Jf[If] + ((ff[lf] | ff[lf + 1] << 8 | ff[lf + 2] << 16) >> (7 & Kf) & (1 << Uf[If]) - 1);
              if ((Kf < 0 || Yf + Xf > Qf.length || Bf + Xf + uf > Qf.length) && df(0), lf = (Kf -= bf) >> 3, Sf = Of.t[Sf] + ((ff[lf] | ff[lf + 1] << 8) >> (7 & Kf) & (1 << bf) - 1), lf = (Kf -= Lf) >> 3, jf = sf.t[jf] + ((ff[lf] | ff[lf + 1] << 8) >> (7 & Kf) & (1 << Lf) - 1), lf = (Kf -= Ef) >> 3, Vf = Df.t[Vf] + ((ff[lf] | ff[lf + 1] << 8) >> (7 & Kf) & (1 << Ef) - 1), zf > 3) tf.o[2] = tf.o[1], tf.o[1] = tf.o[0], tf.o[0] = zf -= 3;
              else {
                const ff = zf - (0 != Xf);
                ff ? (zf = 3 == ff ? tf.o[0] - 1 : tf.o[ff], ff > 1 && (tf.o[2] = tf.o[1]), tf.o[1] = tf.o[0], tf.o[0] = zf) : zf = tf.o[0]
              }
              for (let ff = 0; ff < Xf; ++ff) Qf[Bf + ff] = Qf[Yf + ff];
              Bf += Xf, Yf += Xf;
              let of = Bf - zf;
              if (of < 0) {
                let ff = -of;
                const If = tf.e + of;
                If < 0 && df(4), ff > uf && (ff = uf);
                for (let bf = 0; bf < ff; ++bf) Qf[Bf + bf] = tf.w[If + bf];
                Bf += ff, uf -= ff, of = 0
              }
              for (let ff = 0; ff < uf; ++ff) Qf[Bf + ff] = Qf[of + ff];
              Bf += uf
            }
            if (Bf != Yf)
              for (; Yf < Qf.length;) Qf[Bf++] = Qf[Yf++];
            else Bf = Qf.length;
            ef ? tf.y += Bf : Qf = nf(Qf, 0, Bf)
          } else if (ef) {
            if (tf.y += Kf, Yf)
              for (let ff = 0; ff < Kf; ++ff) Qf[ff] = Qf[Yf + ff]
          } else Yf && (Qf = nf(Qf, Yf));
          return tf.b = wf, Qf
        }
        df(2)
      }
    };
  class lf {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(ff) {
      this.size = ff
    }
    push(ff) {
      if (this.done) return;
      if (this.parts.push(ff), this.held += ff.length, this.held < this.needed) return;
      const tf = ((ff, tf) => {
        if (1 == ff.length) return ff[0];
        const bf = new If(tf);
        for (let If = 0, ef = 0; If < ff.length; ++If) {
          const tf = ff[If];
          bf.set(tf, ef), ef += tf.length
        }
        return bf
      })(this.parts, this.held);
      let bf = this.st;
      if (!bf) {
        const ff = Df(tf, new If(0));
        "number" != typeof ff && ff.u === this.size || df(0, `not a zstd frame of ${this.size} bytes`), bf = this.st = Df(tf, 1), bf.e = 0, this.output = bf.w
      }
      for (;;) {
        const ff = tf.length - bf.b;
        if (ff < 3) {
          this.needed = 3;
          break
        }
        const If = tf[bf.b],
          ef = If >> 1 & 3;
        3 == ef && df(2);
        const Lf = If >> 3 | tf[bf.b + 1] << 5 | tf[bf.b + 2] << 13;
        Lf > bf.m && df(0), 0 == ef && bf.y + Lf > bf.u && df(0);
        const nf = 1 == ef ? 4 : 3 + Lf;
        if (ff < nf) {
          this.needed = nf;
          break
        }
        if (Kf(tf, bf, bf.w) || df(5), bf.e = bf.y, (bf.y > bf.u || bf.l && bf.y != bf.u) && df(0), bf.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = bf.y;
      const ef = tf.subarray(bf.b);
      this.parts = ef.length ? [ef] : [], this.held = ef.length, bf.b = 0
    }
  }
  class Bf {
    post;
    href = "";
    Rs = null;
    given = 0;
    stopped = !1;
    constructor(ff) {
      this.post = ff
    }
    take(tf) {
      if (!this.stopped) try {
        this.answer(tf)
      } catch (If) {
        this.stop(If instanceof RangeError ? `out of memory decoding ${this.href}: ${ff(If)}` : `${this.href} did not decode: ${ff(If)}`)
      }
    }
    answer(ff) {
      if (null === this.Rs) {
        const [tf, If] = ff;
        return this.href = tf, void(this.Rs = new lf(If))
      }
      if (null === ff) return void this.stop(`${this.href} ended before its module did`);
      const tf = this.Rs;
      tf.push(ff);
      const {
        output: If,
        decoded: bf
      } = tf;
      if (null !== If && bf > this.given) {
        const ff = If.slice(this.given, bf).buffer;
        this.given = bf, this.post(ff, [ff])
      }
      tf.done && this.stop(!0)
    }
    stop(ff) {
      this.stopped = !0, this.post(ff)
    }
  }
  const Qf = globalThis.WorkerGlobalScope;
  if (void 0 !== Qf && globalThis instanceof Qf) {
    const ff = globalThis,
      tf = new Bf((function(tf) {
        let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ff.postMessage(tf, If)
      }));
    ff.addEventListener("message", (ff => {
      let {
        data: If
      } = ff;
      tf.take(If)
    }))
  }
})();