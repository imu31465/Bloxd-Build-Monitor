(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ww = __webpack_require__.u,
        Pw = __webpack_require__.e,
        Uw = {},
        Fw = {};
      __webpack_require__.u = function(Pw) {
        return ww(Pw) + (Uw.hasOwnProperty(Pw) ? "?" + Uw[Pw] : "")
      }, __webpack_require__.e = function(Dw) {
        return Pw(Dw).catch((function(Pw) {
          var uw = Fw.hasOwnProperty(Dw) ? Fw[Dw] : 4;
          if (uw < 1) {
            var jw = ww(Dw);
            if (Pw.message = "Loading chunk " + Dw + " failed after 4 retries.\n(" + jw + ")", Pw.request = jw, Uw[Dw] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Fw[Dw]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Pw.code) {
              var pw = __webpack_require__.miniCssF(Dw);
              Pw.message = Pw.message.replace("Loading chunk", "Loading CSS chunk").replace(jw, pw), Pw.request = pw, "function" === typeof reportError ? reportError(Pw) : console.error(Pw);
              var ow = [];
              return __webpack_require__.f.j(Dw, ow), Promise.all(ow)
            }
            throw Pw
          }
          return new Promise((function(ww) {
            var Pw = 4 - uw + 1;
            setTimeout((function() {
              var Pw = "cache-bust=" + Date.now();
              Uw[Dw] = Pw, Fw[Dw] = uw - 1, ww(__webpack_require__.e(Dw))
            }), function(ww) {
              return 500 * Math.pow(2, ww)
            }(Pw))
          }))
        }))
      }
    }
  })();

  function ww(ww) {
    return ww instanceof Error ? ww.message : String(ww)
  }
  const Pw = ArrayBuffer,
    Uw = Uint8Array,
    Fw = Uint16Array,
    Dw = Int16Array,
    uw = Int32Array,
    jw = (ww, Pw, Fw) => {
      if (Uw.prototype.slice) return Uw.prototype.slice.call(ww, Pw, Fw);
      (null == Pw || Pw < 0) && (Pw = 0), (null == Fw || Fw > ww.length) && (Fw = ww.length);
      const Dw = new Uw(Fw - Pw);
      return Dw.set(ww.subarray(Pw, Fw)), Dw
    },
    pw = (ww, Pw, Fw, Dw) => {
      if (Uw.prototype.fill) return Uw.prototype.fill.call(ww, Pw, Fw, Dw);
      for ((null == Fw || Fw < 0) && (Fw = 0), (null == Dw || Dw > ww.length) && (Dw = ww.length); Fw < Dw; ++Fw) ww[Fw] = Pw;
      return ww
    },
    ow = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Lw = (ww, Pw, Uw) => {
      const Fw = new Error(Pw || ow[ww]);
      if (Fw.code = ww, Error.captureStackTrace && Error.captureStackTrace(Fw, Lw), !Uw) throw Fw;
      return Fw
    },
    Kw = (ww, Pw, Uw) => {
      let Fw = 0,
        Dw = 0;
      for (; Fw < Uw; ++Fw) Dw |= ww[Pw++] << (Fw << 3);
      return Dw
    },
    tw = (ww, Pw) => {
      const Fw = ww[0] | ww[1] << 8 | ww[2] << 16;
      if (3126568 == Fw && 253 == ww[3]) {
        const Fw = ww[4],
          Dw = Fw >> 5 & 1,
          jw = Fw >> 2 & 1,
          pw = 3 & Fw,
          ow = Fw >> 6;
        8 & Fw && Lw(0);
        let tw = 6 - Dw;
        const ew = 3 == pw ? 4 : pw,
          Qw = Kw(ww, tw, ew);
        tw += ew;
        const hw = ow ? 1 << ow : Dw,
          Ew = Kw(ww, tw, hw) + (1 == ow && 256);
        let Zw = Ew;
        if (!Dw) {
          const Pw = 1 << 10 + (ww[5] >> 3);
          Zw = Pw + (Pw >> 3) * (7 & ww[5])
        }
        Zw > 2145386496 && Lw(1);
        const gw = new Uw((1 == Pw ? Ew || Zw : Pw ? 0 : Zw) + 12);
        return gw[0] = 1, gw[4] = 4, gw[8] = 8, {
          b: tw + hw,
          y: 0,
          l: 0,
          d: Qw,
          w: Pw && 1 != Pw ? Pw : gw.subarray(12),
          e: Zw,
          o: new uw(gw.buffer, 0, 3),
          u: Ew,
          c: jw,
          m: Math.min(131072, Zw)
        }
      }
      if (25481893 == (Fw >> 4 | ww[3] << 20)) return 8 + (((Dw = ww)[jw = 4] | Dw[jw + 1] << 8 | Dw[jw + 2] << 16 | Dw[jw + 3] << 24) >>> 0);
      var Dw, jw;
      Lw(0)
    },
    ew = ww => {
      let Pw = 0;
      for (; 1 << Pw <= ww; ++Pw);
      return Pw - 1
    },
    Qw = (ww, uw, jw) => {
      let pw = 4 + (uw << 3);
      const ow = 5 + (15 & ww[uw]);
      ow > jw && Lw(3);
      const Kw = 1 << ow;
      let tw = Kw,
        Qw = -1,
        hw = -1,
        Ew = -1,
        Zw = Kw;
      const gw = new Pw(512 + (Kw << 2)),
        Ww = new Dw(gw, 0, 256),
        nw = new Fw(gw, 0, 256),
        sw = new Fw(gw, 512, Kw),
        aw = 512 + (Kw << 1),
        Aw = new Uw(gw, aw, Kw),
        lw = new Uw(gw, aw + Kw);
      for (; Qw < 255 && tw > 0;) {
        const Pw = ew(tw + 1),
          Uw = pw >> 3,
          Fw = (1 << Pw + 1) - 1;
        let Dw = (ww[Uw] | ww[Uw + 1] << 8 | ww[Uw + 2] << 16) >> (7 & pw) & Fw;
        const uw = (1 << Pw) - 1,
          jw = Fw - tw - 1,
          ow = Dw & uw;
        if (ow < jw ? (pw += Pw, Dw = ow) : (pw += Pw + 1, Dw > uw && (Dw -= jw)), Ww[++Qw] = --Dw, -1 == Dw ? (tw += Dw, Aw[--Zw] = Qw) : tw -= Dw, !Dw)
          do {
            const Pw = pw >> 3;
            hw = (ww[Pw] | ww[Pw + 1] << 8) >> (7 & pw) & 3, pw += 2, Qw += hw
          } while (3 == hw)
      }(Qw > 255 || tw) && Lw(0);
      let dw = 0;
      const Hw = (Kw >> 1) + (Kw >> 3) + 3,
        qw = Kw - 1;
      for (let Pw = 0; Pw <= Qw; ++Pw) {
        const ww = Ww[Pw];
        if (ww < 1) nw[Pw] = -ww;
        else
          for (Ew = 0; Ew < ww; ++Ew) {
            Aw[dw] = Pw;
            do {
              dw = dw + Hw & qw
            } while (dw >= Zw)
          }
      }
      for (dw && Lw(0), Ew = 0; Ew < Kw; ++Ew) {
        const ww = nw[Aw[Ew]]++,
          Pw = lw[Ew] = ow - ew(ww);
        sw[Ew] = (ww << Pw) - Kw
      }
      return [pw + 7 >> 3, {
        b: ow,
        s: Aw,
        n: lw,
        t: sw
      }]
    },
    hw = Qw(new Uw([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Ew = Qw(new Uw([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Zw = Qw(new Uw([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    gw = (ww, Pw) => {
      const Uw = ww.length,
        Fw = new uw(Uw);
      for (let Dw = 0; Dw < Uw; ++Dw) Fw[Dw] = Pw, Pw += 1 << ww[Dw];
      return Fw
    },
    Ww = new Uw(new uw([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    nw = gw(Ww, 0),
    sw = new Uw(new uw([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    aw = gw(sw, 3),
    Aw = (ww, Pw, Uw) => {
      const Fw = ww.length,
        Dw = Pw.length,
        uw = ww[Fw - 1],
        jw = (1 << Uw.b) - 1,
        pw = -Uw.b;
      uw || Lw(0);
      let ow = 0,
        Kw = Uw.b,
        tw = (Fw << 3) - 8 + ew(uw) - Kw,
        Qw = -1;
      for (; tw > pw && Qw < Dw;) {
        const Fw = tw >> 3;
        ow = (ow << Kw | (ww[Fw] | ww[Fw + 1] << 8 | ww[Fw + 2] << 16) >> (7 & tw)) & jw, Pw[++Qw] = Uw.s[ow], tw -= Kw = Uw.n[ow]
      }
      tw == pw && Qw + 1 == Dw || Lw(0)
    },
    lw = (ww, Pw, Uw) => {
      let Fw = 6;
      const Dw = Pw.length + 3 >> 2,
        uw = Dw << 1,
        jw = Dw + uw;
      Aw(ww.subarray(Fw, Fw += ww[0] | ww[1] << 8), Pw.subarray(0, Dw), Uw), Aw(ww.subarray(Fw, Fw += ww[2] | ww[3] << 8), Pw.subarray(Dw, uw), Uw), Aw(ww.subarray(Fw, Fw += ww[4] | ww[5] << 8), Pw.subarray(uw, jw), Uw), Aw(ww.subarray(Fw), Pw.subarray(jw), Uw)
    },
    dw = (ww, Pw, Dw) => {
      let uw = Pw.b;
      const ow = ww[uw],
        Kw = ow >> 1 & 3;
      Pw.l = 1 & ow;
      const tw = ow >> 3 | ww[uw + 1] << 5 | ww[uw + 2] << 13,
        gw = (uw += 3) + tw;
      if (1 == Kw) {
        if (uw >= ww.length) return;
        return Pw.b = uw + 1, Dw ? (pw(Dw, ww[uw], Pw.y, Pw.y += tw), Dw) : pw(new Uw(tw), ww[uw])
      }
      if (!(gw > ww.length)) {
        if (0 == Kw) return Pw.b = gw, Dw ? (Dw.set(ww.subarray(uw, gw), Pw.y), Pw.y += tw, Dw) : jw(ww, uw, gw);
        if (2 == Kw) {
          const ow = ww[uw],
            Kw = 3 & ow,
            tw = ow >> 2 & 3;
          let dw = ow >> 4,
            Hw = 0,
            qw = 0;
          Kw < 2 ? 1 & tw ? dw |= ww[++uw] << 4 | (2 & tw && ww[++uw] << 12) : dw = ow >> 3 : (qw = tw, tw < 2 ? (dw |= (63 & ww[++uw]) << 4, Hw = ww[uw] >> 6 | ww[++uw] << 2) : 2 == tw ? (dw |= ww[++uw] << 4 | (3 & ww[++uw]) << 12, Hw = ww[uw] >> 2 | ww[++uw] << 6) : (dw |= ww[++uw] << 4 | (63 & ww[++uw]) << 12, Hw = ww[uw] >> 6 | ww[++uw] << 2 | ww[++uw] << 10)), ++uw;
          let Mw = Dw ? Dw.subarray(Pw.y, Pw.y + Pw.m) : new Uw(Pw.m),
            mw = Mw.length - dw;
          if (mw < 0 && Lw(0), 0 == Kw) Mw.set(ww.subarray(uw, uw += dw), mw);
          else if (1 == Kw) pw(Mw, ww[uw++], mw);
          else {
            let Dw = Pw.h;
            if (2 == Kw) {
              const jw = ((ww, Pw) => {
                let Dw = 0,
                  uw = -1;
                const jw = new Uw(292),
                  ow = ww[Pw],
                  Kw = jw.subarray(0, 256),
                  tw = jw.subarray(256, 268),
                  hw = new Fw(jw.buffer, 268);
                if (ow < 128) {
                  const [Uw, Fw] = Qw(ww, Pw + 1, 6), Dw = Uw << 3, jw = ww[Pw += ow];
                  jw || Lw(0);
                  let pw = 0,
                    tw = 0,
                    hw = Fw.b,
                    Ew = hw,
                    Zw = (++Pw << 3) - 8 + ew(jw);
                  for (; uw > 254 && Lw(0), Zw -= hw, !(Zw < Dw);) {
                    let Pw = Zw >> 3;
                    if (pw += (ww[Pw] | ww[Pw + 1] << 8) >> (7 & Zw) & (1 << hw) - 1, Kw[++uw] = Fw.s[pw], Zw -= Ew, Zw < Dw) break;
                    Pw = Zw >> 3, tw += (ww[Pw] | ww[Pw + 1] << 8) >> (7 & Zw) & (1 << Ew) - 1, Kw[++uw] = Fw.s[tw], hw = Fw.n[pw], pw = Fw.t[pw], Ew = Fw.n[tw], tw = Fw.t[tw]
                  }++uw > 255 && Lw(0)
                } else {
                  for (uw = ow - 127; Dw < uw; Dw += 2) {
                    const Uw = ww[++Pw];
                    Kw[Dw] = Uw >> 4, Kw[Dw + 1] = 15 & Uw
                  }++Pw
                }
                let Ew = 0;
                for (Dw = 0; Dw < uw; ++Dw) {
                  const ww = Kw[Dw];
                  ww > 11 && Lw(0), Ew += ww && 1 << ww - 1
                }
                const Zw = ew(Ew) + 1,
                  gw = 1 << Zw,
                  Ww = gw - Ew;
                for (Ww & Ww - 1 && Lw(0), Kw[uw++] = ew(Ww) + 1, Dw = 0; Dw < uw; ++Dw) {
                  const ww = Kw[Dw];
                  ++tw[Kw[Dw] = ww && Zw + 1 - ww]
                }
                const nw = new Uw(gw << 1),
                  sw = nw.subarray(0, gw),
                  aw = nw.subarray(gw);
                for (hw[Zw] = 0, Dw = Zw; Dw > 0; --Dw) {
                  const ww = hw[Dw];
                  pw(aw, Dw, ww, hw[Dw - 1] = ww + tw[Dw] * (1 << Zw - Dw))
                }
                for (hw[0] != gw && Lw(0), Dw = 0; Dw < uw; ++Dw) {
                  const ww = Kw[Dw];
                  if (ww) {
                    const Pw = hw[ww];
                    pw(sw, Dw, Pw, hw[ww] = Pw + (1 << Zw - ww))
                  }
                }
                return [Pw, {
                  n: aw,
                  b: Zw,
                  s: sw
                }]
              })(ww, uw);
              Hw += uw - (uw = jw[0]), Pw.h = Dw = jw[1]
            } else Dw || Lw(0);
            (qw ? lw : Aw)(ww.subarray(uw, uw += Hw), Mw.subarray(mw), Dw)
          }
          let fw = ww[uw++];
          if (fw) {
            255 == fw ? fw = 32512 + (ww[uw++] | ww[uw++] << 8) : fw > 127 && (fw = fw - 128 << 8 | ww[uw++]);
            const pw = ww[uw++];
            3 & pw && Lw(0);
            const ow = [Ew, Zw, hw];
            for (let Dw = 2; Dw > -1; --Dw) {
              const jw = pw >> 2 + (Dw << 1) & 3;
              if (1 == jw) {
                const Pw = new Uw([0, 0, ww[uw++]]);
                ow[Dw] = {
                  s: Pw.subarray(2, 3),
                  n: Pw.subarray(0, 1),
                  t: new Fw(Pw.buffer, 0, 1),
                  b: 0
                }
              } else 2 == jw ? [uw, ow[Dw]] = Qw(ww, uw, 9 - (1 & Dw)) : 3 == jw && (Pw.t || Lw(0), ow[Dw] = Pw.t[Dw])
            }
            const [Kw, tw, Aw] = Pw.t = ow, lw = ww[gw - 1];
            lw || Lw(0);
            let dw = (gw << 3) - 8 + ew(lw) - Aw.b,
              Hw = dw >> 3,
              qw = 0,
              Bw = (ww[Hw] | ww[Hw + 1] << 8) >> (7 & dw) & (1 << Aw.b) - 1;
            Hw = (dw -= tw.b) >> 3;
            let zw = (ww[Hw] | ww[Hw + 1] << 8) >> (7 & dw) & (1 << tw.b) - 1;
            Hw = (dw -= Kw.b) >> 3;
            let Yw = (ww[Hw] | ww[Hw + 1] << 8) >> (7 & dw) & (1 << Kw.b) - 1;
            for (++fw; --fw;) {
              const Uw = Aw.s[Bw],
                Fw = Aw.n[Bw],
                Dw = Kw.s[Yw],
                uw = Kw.n[Yw],
                jw = tw.s[zw],
                pw = tw.n[zw];
              Hw = (dw -= jw) >> 3;
              const ow = 1 << jw;
              let ew = ow + ((ww[Hw] | ww[Hw + 1] << 8 | ww[Hw + 2] << 16 | ww[Hw + 3] << 24) >>> (7 & dw) & ow - 1);
              Hw = (dw -= sw[Dw]) >> 3;
              let Qw = aw[Dw] + ((ww[Hw] | ww[Hw + 1] << 8 | ww[Hw + 2] << 16) >> (7 & dw) & (1 << sw[Dw]) - 1);
              Hw = (dw -= Ww[Uw]) >> 3;
              const hw = nw[Uw] + ((ww[Hw] | ww[Hw + 1] << 8 | ww[Hw + 2] << 16) >> (7 & dw) & (1 << Ww[Uw]) - 1);
              if ((dw < 0 || mw + hw > Mw.length || qw + hw + Qw > Mw.length) && Lw(0), Hw = (dw -= Fw) >> 3, Bw = Aw.t[Bw] + ((ww[Hw] | ww[Hw + 1] << 8) >> (7 & dw) & (1 << Fw) - 1), Hw = (dw -= uw) >> 3, Yw = Kw.t[Yw] + ((ww[Hw] | ww[Hw + 1] << 8) >> (7 & dw) & (1 << uw) - 1), Hw = (dw -= pw) >> 3, zw = tw.t[zw] + ((ww[Hw] | ww[Hw + 1] << 8) >> (7 & dw) & (1 << pw) - 1), ew > 3) Pw.o[2] = Pw.o[1], Pw.o[1] = Pw.o[0], Pw.o[0] = ew -= 3;
              else {
                const ww = ew - (0 != hw);
                ww ? (ew = 3 == ww ? Pw.o[0] - 1 : Pw.o[ww], ww > 1 && (Pw.o[2] = Pw.o[1]), Pw.o[1] = Pw.o[0], Pw.o[0] = ew) : ew = Pw.o[0]
              }
              for (let ww = 0; ww < hw; ++ww) Mw[qw + ww] = Mw[mw + ww];
              qw += hw, mw += hw;
              let Ew = qw - ew;
              if (Ew < 0) {
                let ww = -Ew;
                const Uw = Pw.e + Ew;
                Uw < 0 && Lw(4), ww > Qw && (ww = Qw);
                for (let Fw = 0; Fw < ww; ++Fw) Mw[qw + Fw] = Pw.w[Uw + Fw];
                qw += ww, Qw -= ww, Ew = 0
              }
              for (let ww = 0; ww < Qw; ++ww) Mw[qw + ww] = Mw[Ew + ww];
              qw += Qw
            }
            if (qw != mw)
              for (; mw < Mw.length;) Mw[qw++] = Mw[mw++];
            else qw = Mw.length;
            Dw ? Pw.y += qw : Mw = jw(Mw, 0, qw)
          } else if (Dw) {
            if (Pw.y += dw, mw)
              for (let ww = 0; ww < dw; ++ww) Mw[ww] = Mw[mw + ww]
          } else mw && (Mw = jw(Mw, mw));
          return Pw.b = gw, Mw
        }
        Lw(2)
      }
    };
  class Hw {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(ww) {
      this.size = ww
    }
    push(ww) {
      if (this.done) return;
      if (this.parts.push(ww), this.held += ww.length, this.held < this.needed) return;
      const Pw = ((ww, Pw) => {
        if (1 == ww.length) return ww[0];
        const Fw = new Uw(Pw);
        for (let Uw = 0, Dw = 0; Uw < ww.length; ++Uw) {
          const Pw = ww[Uw];
          Fw.set(Pw, Dw), Dw += Pw.length
        }
        return Fw
      })(this.parts, this.held);
      let Fw = this.st;
      if (!Fw) {
        const ww = tw(Pw, new Uw(0));
        "number" != typeof ww && ww.u === this.size || Lw(0, `not a zstd frame of ${this.size} bytes`), Fw = this.st = tw(Pw, 1), Fw.e = 0, this.output = Fw.w
      }
      for (;;) {
        const ww = Pw.length - Fw.b;
        if (ww < 3) {
          this.needed = 3;
          break
        }
        const Uw = Pw[Fw.b],
          Dw = Uw >> 1 & 3;
        3 == Dw && Lw(2);
        const uw = Uw >> 3 | Pw[Fw.b + 1] << 5 | Pw[Fw.b + 2] << 13;
        uw > Fw.m && Lw(0), 0 == Dw && Fw.y + uw > Fw.u && Lw(0);
        const jw = 1 == Dw ? 4 : 3 + uw;
        if (ww < jw) {
          this.needed = jw;
          break
        }
        if (dw(Pw, Fw, Fw.w) || Lw(5), Fw.e = Fw.y, (Fw.y > Fw.u || Fw.l && Fw.y != Fw.u) && Lw(0), Fw.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Fw.y;
      const Dw = Pw.subarray(Fw.b);
      this.parts = Dw.length ? [Dw] : [], this.held = Dw.length, Fw.b = 0
    }
  }
  class qw {
    post;
    href = "";
    nt = null;
    given = 0;
    stopped = !1;
    constructor(ww) {
      this.post = ww
    }
    take(Pw) {
      if (!this.stopped) try {
        this.answer(Pw)
      } catch (Uw) {
        this.stop(Uw instanceof RangeError ? `out of memory decoding ${this.href}: ${ww(Uw)}` : `${this.href} did not decode: ${ww(Uw)}`)
      }
    }
    answer(ww) {
      if (null === this.nt) {
        const [Pw, Uw] = ww;
        return this.href = Pw, void(this.nt = new Hw(Uw))
      }
      if (null === ww) return void this.stop(`${this.href} ended before its module did`);
      const Pw = this.nt;
      Pw.push(ww);
      const {
        output: Uw,
        decoded: Fw
      } = Pw;
      if (null !== Uw && Fw > this.given) {
        const ww = Uw.slice(this.given, Fw).buffer;
        this.given = Fw, this.post(ww, [ww])
      }
      Pw.done && this.stop(!0)
    }
    stop(ww) {
      this.stopped = !0, this.post(ww)
    }
  }
  const Mw = globalThis.WorkerGlobalScope;
  if (void 0 !== Mw && globalThis instanceof Mw) {
    const ww = globalThis,
      Pw = new qw((function(Pw) {
        let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ww.postMessage(Pw, Uw)
      }));
    ww.addEventListener("message", (ww => {
      let {
        data: Uw
      } = ww;
      Pw.take(Uw)
    }))
  }
})();