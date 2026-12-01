(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var rr = __webpack_require__.u,
        Lr = __webpack_require__.e,
        tr = {},
        pr = {};
      __webpack_require__.u = function(Lr) {
        return rr(Lr) + (tr.hasOwnProperty(Lr) ? "?" + tr[Lr] : "")
      }, __webpack_require__.e = function(sr) {
        return Lr(sr).catch((function(Lr) {
          var Kr = pr.hasOwnProperty(sr) ? pr[sr] : 4;
          if (Kr < 1) {
            var Cr = rr(sr);
            if (Lr.message = "Loading chunk " + sr + " failed after 4 retries.\n(" + Cr + ")", Lr.request = Cr, tr[sr] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete pr[sr]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Lr.code) {
              var br = __webpack_require__.miniCssF(sr);
              Lr.message = Lr.message.replace("Loading chunk", "Loading CSS chunk").replace(Cr, br), Lr.request = br
            }
            throw Lr
          }
          return new Promise((function(rr) {
            var Lr = 4 - Kr + 1;
            setTimeout((function() {
              var Lr = "cache-bust=" + Date.now();
              tr[sr] = Lr, pr[sr] = Kr - 1, rr(__webpack_require__.e(sr))
            }), function(rr) {
              return 500 * Math.pow(2, rr)
            }(Lr))
          }))
        }))
      }
    }
  })();

  function rr(rr) {
    return rr instanceof Error ? rr.message : String(rr)
  }
  const Lr = ArrayBuffer,
    tr = Uint8Array,
    pr = Uint16Array,
    sr = Int16Array,
    Kr = Int32Array,
    Cr = (rr, Lr, pr) => {
      if (tr.prototype.slice) return tr.prototype.slice.call(rr, Lr, pr);
      (null == Lr || Lr < 0) && (Lr = 0), (null == pr || pr > rr.length) && (pr = rr.length);
      const sr = new tr(pr - Lr);
      return sr.set(rr.subarray(Lr, pr)), sr
    },
    br = (rr, Lr, pr, sr) => {
      if (tr.prototype.fill) return tr.prototype.fill.call(rr, Lr, pr, sr);
      for ((null == pr || pr < 0) && (pr = 0), (null == sr || sr > rr.length) && (sr = rr.length); pr < sr; ++pr) rr[pr] = Lr;
      return rr
    },
    kr = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Sr = (rr, Lr, tr) => {
      const pr = new Error(Lr || kr[rr]);
      if (pr.code = rr, Error.captureStackTrace && Error.captureStackTrace(pr, Sr), !tr) throw pr;
      return pr
    },
    Rr = (rr, Lr, tr) => {
      let pr = 0,
        sr = 0;
      for (; pr < tr; ++pr) sr |= rr[Lr++] << (pr << 3);
      return sr
    },
    Nr = (rr, Lr) => {
      const pr = rr[0] | rr[1] << 8 | rr[2] << 16;
      if (3126568 == pr && 253 == rr[3]) {
        const pr = rr[4],
          sr = pr >> 5 & 1,
          Cr = pr >> 2 & 1,
          br = 3 & pr,
          kr = pr >> 6;
        8 & pr && Sr(0);
        let Nr = 6 - sr;
        const yr = 3 == br ? 4 : br,
          qr = Rr(rr, Nr, yr);
        Nr += yr;
        const Br = kr ? 1 << kr : sr,
          ar = Rr(rr, Nr, Br) + (1 == kr && 256);
        let er = ar;
        if (!sr) {
          const Lr = 1 << 10 + (rr[5] >> 3);
          er = Lr + (Lr >> 3) * (7 & rr[5])
        }
        er > 2145386496 && Sr(1);
        const Zr = new tr((1 == Lr ? ar || er : Lr ? 0 : er) + 12);
        return Zr[0] = 1, Zr[4] = 4, Zr[8] = 8, {
          b: Nr + Br,
          y: 0,
          l: 0,
          d: qr,
          w: Lr && 1 != Lr ? Lr : Zr.subarray(12),
          e: er,
          o: new Kr(Zr.buffer, 0, 3),
          u: ar,
          c: Cr,
          m: Math.min(131072, er)
        }
      }
      if (25481893 == (pr >> 4 | rr[3] << 20)) return 8 + (((sr = rr)[Cr = 4] | sr[Cr + 1] << 8 | sr[Cr + 2] << 16 | sr[Cr + 3] << 24) >>> 0);
      var sr, Cr;
      Sr(0)
    },
    yr = rr => {
      let Lr = 0;
      for (; 1 << Lr <= rr; ++Lr);
      return Lr - 1
    },
    qr = (rr, Kr, Cr) => {
      let br = 4 + (Kr << 3);
      const kr = 5 + (15 & rr[Kr]);
      kr > Cr && Sr(3);
      const Rr = 1 << kr;
      let Nr = Rr,
        qr = -1,
        Br = -1,
        ar = -1,
        er = Rr;
      const Zr = new Lr(512 + (Rr << 2)),
        vr = new sr(Zr, 0, 256),
        wr = new pr(Zr, 0, 256),
        xr = new pr(Zr, 512, Rr),
        jr = 512 + (Rr << 1),
        gr = new tr(Zr, jr, Rr),
        cr = new tr(Zr, jr + Rr);
      for (; qr < 255 && Nr > 0;) {
        const Lr = yr(Nr + 1),
          tr = br >> 3,
          pr = (1 << Lr + 1) - 1;
        let sr = (rr[tr] | rr[tr + 1] << 8 | rr[tr + 2] << 16) >> (7 & br) & pr;
        const Kr = (1 << Lr) - 1,
          Cr = pr - Nr - 1,
          kr = sr & Kr;
        if (kr < Cr ? (br += Lr, sr = kr) : (br += Lr + 1, sr > Kr && (sr -= Cr)), vr[++qr] = --sr, -1 == sr ? (Nr += sr, gr[--er] = qr) : Nr -= sr, !sr)
          do {
            const Lr = br >> 3;
            Br = (rr[Lr] | rr[Lr + 1] << 8) >> (7 & br) & 3, br += 2, qr += Br
          } while (3 == Br)
      }(qr > 255 || Nr) && Sr(0);
      let lr = 0;
      const fr = (Rr >> 1) + (Rr >> 3) + 3,
        ur = Rr - 1;
      for (let Lr = 0; Lr <= qr; ++Lr) {
        const rr = vr[Lr];
        if (rr < 1) wr[Lr] = -rr;
        else
          for (ar = 0; ar < rr; ++ar) {
            gr[lr] = Lr;
            do {
              lr = lr + fr & ur
            } while (lr >= er)
          }
      }
      for (lr && Sr(0), ar = 0; ar < Rr; ++ar) {
        const rr = wr[gr[ar]]++,
          Lr = cr[ar] = kr - yr(rr);
        xr[ar] = (rr << Lr) - Rr
      }
      return [br + 7 >> 3, {
        b: kr,
        s: gr,
        n: cr,
        t: xr
      }]
    },
    Br = qr(new tr([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    ar = qr(new tr([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    er = qr(new tr([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Zr = (rr, Lr) => {
      const tr = rr.length,
        pr = new Kr(tr);
      for (let sr = 0; sr < tr; ++sr) pr[sr] = Lr, Lr += 1 << rr[sr];
      return pr
    },
    vr = new tr(new Kr([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    wr = Zr(vr, 0),
    xr = new tr(new Kr([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    jr = Zr(xr, 3),
    gr = (rr, Lr, tr) => {
      const pr = rr.length,
        sr = Lr.length,
        Kr = rr[pr - 1],
        Cr = (1 << tr.b) - 1,
        br = -tr.b;
      Kr || Sr(0);
      let kr = 0,
        Rr = tr.b,
        Nr = (pr << 3) - 8 + yr(Kr) - Rr,
        qr = -1;
      for (; Nr > br && qr < sr;) {
        const pr = Nr >> 3;
        kr = (kr << Rr | (rr[pr] | rr[pr + 1] << 8 | rr[pr + 2] << 16) >> (7 & Nr)) & Cr, Lr[++qr] = tr.s[kr], Nr -= Rr = tr.n[kr]
      }
      Nr == br && qr + 1 == sr || Sr(0)
    },
    cr = (rr, Lr, tr) => {
      let pr = 6;
      const sr = Lr.length + 3 >> 2,
        Kr = sr << 1,
        Cr = sr + Kr;
      gr(rr.subarray(pr, pr += rr[0] | rr[1] << 8), Lr.subarray(0, sr), tr), gr(rr.subarray(pr, pr += rr[2] | rr[3] << 8), Lr.subarray(sr, Kr), tr), gr(rr.subarray(pr, pr += rr[4] | rr[5] << 8), Lr.subarray(Kr, Cr), tr), gr(rr.subarray(pr), Lr.subarray(Cr), tr)
    },
    lr = (rr, Lr, sr) => {
      let Kr = Lr.b;
      const kr = rr[Kr],
        Rr = kr >> 1 & 3;
      Lr.l = 1 & kr;
      const Nr = kr >> 3 | rr[Kr + 1] << 5 | rr[Kr + 2] << 13,
        Zr = (Kr += 3) + Nr;
      if (1 == Rr) {
        if (Kr >= rr.length) return;
        return Lr.b = Kr + 1, sr ? (br(sr, rr[Kr], Lr.y, Lr.y += Nr), sr) : br(new tr(Nr), rr[Kr])
      }
      if (!(Zr > rr.length)) {
        if (0 == Rr) return Lr.b = Zr, sr ? (sr.set(rr.subarray(Kr, Zr), Lr.y), Lr.y += Nr, sr) : Cr(rr, Kr, Zr);
        if (2 == Rr) {
          const kr = rr[Kr],
            Rr = 3 & kr,
            Nr = kr >> 2 & 3;
          let lr = kr >> 4,
            fr = 0,
            ur = 0;
          Rr < 2 ? 1 & Nr ? lr |= rr[++Kr] << 4 | (2 & Nr && rr[++Kr] << 12) : lr = kr >> 3 : (ur = Nr, Nr < 2 ? (lr |= (63 & rr[++Kr]) << 4, fr = rr[Kr] >> 6 | rr[++Kr] << 2) : 2 == Nr ? (lr |= rr[++Kr] << 4 | (3 & rr[++Kr]) << 12, fr = rr[Kr] >> 2 | rr[++Kr] << 6) : (lr |= rr[++Kr] << 4 | (63 & rr[++Kr]) << 12, fr = rr[Kr] >> 6 | rr[++Kr] << 2 | rr[++Kr] << 10)), ++Kr;
          let Hr = sr ? sr.subarray(Lr.y, Lr.y + Lr.m) : new tr(Lr.m),
            Er = Hr.length - lr;
          if (Er < 0 && Sr(0), 0 == Rr) Hr.set(rr.subarray(Kr, Kr += lr), Er);
          else if (1 == Rr) br(Hr, rr[Kr++], Er);
          else {
            let sr = Lr.h;
            if (2 == Rr) {
              const Cr = ((rr, Lr) => {
                let sr = 0,
                  Kr = -1;
                const Cr = new tr(292),
                  kr = rr[Lr],
                  Rr = Cr.subarray(0, 256),
                  Nr = Cr.subarray(256, 268),
                  Br = new pr(Cr.buffer, 268);
                if (kr < 128) {
                  const [tr, pr] = qr(rr, Lr + 1, 6), sr = tr << 3, Cr = rr[Lr += kr];
                  Cr || Sr(0);
                  let br = 0,
                    Nr = 0,
                    Br = pr.b,
                    ar = Br,
                    er = (++Lr << 3) - 8 + yr(Cr);
                  for (; Kr > 254 && Sr(0), er -= Br, !(er < sr);) {
                    let Lr = er >> 3;
                    if (br += (rr[Lr] | rr[Lr + 1] << 8) >> (7 & er) & (1 << Br) - 1, Rr[++Kr] = pr.s[br], er -= ar, er < sr) break;
                    Lr = er >> 3, Nr += (rr[Lr] | rr[Lr + 1] << 8) >> (7 & er) & (1 << ar) - 1, Rr[++Kr] = pr.s[Nr], Br = pr.n[br], br = pr.t[br], ar = pr.n[Nr], Nr = pr.t[Nr]
                  }++Kr > 255 && Sr(0)
                } else {
                  for (Kr = kr - 127; sr < Kr; sr += 2) {
                    const tr = rr[++Lr];
                    Rr[sr] = tr >> 4, Rr[sr + 1] = 15 & tr
                  }++Lr
                }
                let ar = 0;
                for (sr = 0; sr < Kr; ++sr) {
                  const rr = Rr[sr];
                  rr > 11 && Sr(0), ar += rr && 1 << rr - 1
                }
                const er = yr(ar) + 1,
                  Zr = 1 << er,
                  vr = Zr - ar;
                for (vr & vr - 1 && Sr(0), Rr[Kr++] = yr(vr) + 1, sr = 0; sr < Kr; ++sr) {
                  const rr = Rr[sr];
                  ++Nr[Rr[sr] = rr && er + 1 - rr]
                }
                const wr = new tr(Zr << 1),
                  xr = wr.subarray(0, Zr),
                  jr = wr.subarray(Zr);
                for (Br[er] = 0, sr = er; sr > 0; --sr) {
                  const rr = Br[sr];
                  br(jr, sr, rr, Br[sr - 1] = rr + Nr[sr] * (1 << er - sr))
                }
                for (Br[0] != Zr && Sr(0), sr = 0; sr < Kr; ++sr) {
                  const rr = Rr[sr];
                  if (rr) {
                    const Lr = Br[rr];
                    br(xr, sr, Lr, Br[rr] = Lr + (1 << er - rr))
                  }
                }
                return [Lr, {
                  n: jr,
                  b: er,
                  s: xr
                }]
              })(rr, Kr);
              fr += Kr - (Kr = Cr[0]), Lr.h = sr = Cr[1]
            } else sr || Sr(0);
            (ur ? cr : gr)(rr.subarray(Kr, Kr += fr), Hr.subarray(Er), sr)
          }
          let Yr = rr[Kr++];
          if (Yr) {
            255 == Yr ? Yr = 32512 + (rr[Kr++] | rr[Kr++] << 8) : Yr > 127 && (Yr = Yr - 128 << 8 | rr[Kr++]);
            const br = rr[Kr++];
            3 & br && Sr(0);
            const kr = [ar, er, Br];
            for (let sr = 2; sr > -1; --sr) {
              const Cr = br >> 2 + (sr << 1) & 3;
              if (1 == Cr) {
                const Lr = new tr([0, 0, rr[Kr++]]);
                kr[sr] = {
                  s: Lr.subarray(2, 3),
                  n: Lr.subarray(0, 1),
                  t: new pr(Lr.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Cr ? [Kr, kr[sr]] = qr(rr, Kr, 9 - (1 & sr)) : 3 == Cr && (Lr.t || Sr(0), kr[sr] = Lr.t[sr])
            }
            const [Rr, Nr, gr] = Lr.t = kr, cr = rr[Zr - 1];
            cr || Sr(0);
            let lr = (Zr << 3) - 8 + yr(cr) - gr.b,
              fr = lr >> 3,
              ur = 0,
              Fr = (rr[fr] | rr[fr + 1] << 8) >> (7 & lr) & (1 << gr.b) - 1;
            fr = (lr -= Nr.b) >> 3;
            let ir = (rr[fr] | rr[fr + 1] << 8) >> (7 & lr) & (1 << Nr.b) - 1;
            fr = (lr -= Rr.b) >> 3;
            let nr = (rr[fr] | rr[fr + 1] << 8) >> (7 & lr) & (1 << Rr.b) - 1;
            for (++Yr; --Yr;) {
              const tr = gr.s[Fr],
                pr = gr.n[Fr],
                sr = Rr.s[nr],
                Kr = Rr.n[nr],
                Cr = Nr.s[ir],
                br = Nr.n[ir];
              fr = (lr -= Cr) >> 3;
              const kr = 1 << Cr;
              let yr = kr + ((rr[fr] | rr[fr + 1] << 8 | rr[fr + 2] << 16 | rr[fr + 3] << 24) >>> (7 & lr) & kr - 1);
              fr = (lr -= xr[sr]) >> 3;
              let qr = jr[sr] + ((rr[fr] | rr[fr + 1] << 8 | rr[fr + 2] << 16) >> (7 & lr) & (1 << xr[sr]) - 1);
              fr = (lr -= vr[tr]) >> 3;
              const Br = wr[tr] + ((rr[fr] | rr[fr + 1] << 8 | rr[fr + 2] << 16) >> (7 & lr) & (1 << vr[tr]) - 1);
              if ((lr < 0 || Er + Br > Hr.length || ur + Br + qr > Hr.length) && Sr(0), fr = (lr -= pr) >> 3, Fr = gr.t[Fr] + ((rr[fr] | rr[fr + 1] << 8) >> (7 & lr) & (1 << pr) - 1), fr = (lr -= Kr) >> 3, nr = Rr.t[nr] + ((rr[fr] | rr[fr + 1] << 8) >> (7 & lr) & (1 << Kr) - 1), fr = (lr -= br) >> 3, ir = Nr.t[ir] + ((rr[fr] | rr[fr + 1] << 8) >> (7 & lr) & (1 << br) - 1), yr > 3) Lr.o[2] = Lr.o[1], Lr.o[1] = Lr.o[0], Lr.o[0] = yr -= 3;
              else {
                const rr = yr - (0 != Br);
                rr ? (yr = 3 == rr ? Lr.o[0] - 1 : Lr.o[rr], rr > 1 && (Lr.o[2] = Lr.o[1]), Lr.o[1] = Lr.o[0], Lr.o[0] = yr) : yr = Lr.o[0]
              }
              for (let rr = 0; rr < Br; ++rr) Hr[ur + rr] = Hr[Er + rr];
              ur += Br, Er += Br;
              let ar = ur - yr;
              if (ar < 0) {
                let rr = -ar;
                const tr = Lr.e + ar;
                tr < 0 && Sr(4), rr > qr && (rr = qr);
                for (let pr = 0; pr < rr; ++pr) Hr[ur + pr] = Lr.w[tr + pr];
                ur += rr, qr -= rr, ar = 0
              }
              for (let rr = 0; rr < qr; ++rr) Hr[ur + rr] = Hr[ar + rr];
              ur += qr
            }
            if (ur != Er)
              for (; Er < Hr.length;) Hr[ur++] = Hr[Er++];
            else ur = Hr.length;
            sr ? Lr.y += ur : Hr = Cr(Hr, 0, ur)
          } else if (sr) {
            if (Lr.y += lr, Er)
              for (let rr = 0; rr < lr; ++rr) Hr[rr] = Hr[Er + rr]
          } else Er && (Hr = Cr(Hr, Er));
          return Lr.b = Zr, Hr
        }
        Sr(2)
      }
    };
  class fr {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    QS = 0;
    needed = 18;
    size;
    constructor(rr) {
      this.size = rr
    }
    push(rr) {
      if (this.done) return;
      if (this.parts.push(rr), this.QS += rr.length, this.QS < this.needed) return;
      const Lr = ((rr, Lr) => {
        if (1 == rr.length) return rr[0];
        const pr = new tr(Lr);
        for (let tr = 0, sr = 0; tr < rr.length; ++tr) {
          const Lr = rr[tr];
          pr.set(Lr, sr), sr += Lr.length
        }
        return pr
      })(this.parts, this.QS);
      let pr = this.st;
      if (!pr) {
        const rr = Nr(Lr, new tr(0));
        "number" != typeof rr && rr.u === this.size || Sr(0, `not a zstd frame of ${this.size} bytes`), pr = this.st = Nr(Lr, 1), pr.e = 0, this.output = pr.w
      }
      for (;;) {
        const rr = Lr.length - pr.b;
        if (rr < 3) {
          this.needed = 3;
          break
        }
        const tr = Lr[pr.b],
          sr = tr >> 1 & 3;
        3 == sr && Sr(2);
        const Kr = tr >> 3 | Lr[pr.b + 1] << 5 | Lr[pr.b + 2] << 13;
        Kr > pr.m && Sr(0), 0 == sr && pr.y + Kr > pr.u && Sr(0);
        const Cr = 1 == sr ? 4 : 3 + Kr;
        if (rr < Cr) {
          this.needed = Cr;
          break
        }
        if (lr(Lr, pr, pr.w) || Sr(5), pr.e = pr.y, (pr.y > pr.u || pr.l && pr.y != pr.u) && Sr(0), pr.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = pr.y;
      const sr = Lr.subarray(pr.b);
      this.parts = sr.length ? [sr] : [], this.QS = sr.length, pr.b = 0
    }
  }
  class ur {
    post;
    href = "";
    gN = null;
    given = 0;
    stopped = !1;
    constructor(rr) {
      this.post = rr
    }
    take(Lr) {
      if (!this.stopped) try {
        this.answer(Lr)
      } catch (tr) {
        this.stop(tr instanceof RangeError ? `out of memory decoding ${this.href}: ${rr(tr)}` : `${this.href} did not decode: ${rr(tr)}`)
      }
    }
    answer(rr) {
      if (null === this.gN) {
        const [Lr, tr] = rr;
        return this.href = Lr, void(this.gN = new fr(tr))
      }
      if (null === rr) return void this.stop(`${this.href} ended before its module did`);
      const Lr = this.gN;
      Lr.push(rr);
      const {
        output: tr,
        decoded: pr
      } = Lr;
      if (null !== tr && pr > this.given) {
        const rr = tr.slice(this.given, pr).buffer;
        this.given = pr, this.post(rr, [rr])
      }
      Lr.done && this.stop(!0)
    }
    stop(rr) {
      this.stopped = !0, this.post(rr)
    }
  }
  const Hr = globalThis.WorkerGlobalScope;
  if (void 0 !== Hr && globalThis instanceof Hr) {
    const rr = globalThis,
      Lr = new ur((function(Lr) {
        let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        rr.postMessage(Lr, tr)
      }));
    rr.addEventListener("message", (rr => {
      let {
        data: tr
      } = rr;
      Lr.take(tr)
    }))
  }
})();