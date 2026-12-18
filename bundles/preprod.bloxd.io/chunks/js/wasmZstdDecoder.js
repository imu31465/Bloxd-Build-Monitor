(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ee = __webpack_require__.u,
        Pe = __webpack_require__.e,
        Ne = {},
        Me = {};
      __webpack_require__.u = function(Pe) {
        return ee(Pe) + (Ne.hasOwnProperty(Pe) ? "?" + Ne[Pe] : "")
      }, __webpack_require__.e = function(qe) {
        return Pe(qe).catch((function(Pe) {
          var ye = Me.hasOwnProperty(qe) ? Me[qe] : 4;
          if (ye < 1) {
            var Ye = ee(qe);
            if (Pe.message = "Loading chunk " + qe + " failed after 4 retries.\n(" + Ye + ")", Pe.request = Ye, Ne[qe] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Me[qe]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Pe.code) {
              var te = __webpack_require__.miniCssF(qe);
              Pe.message = Pe.message.replace("Loading chunk", "Loading CSS chunk").replace(Ye, te), Pe.request = te, "function" === typeof reportError ? reportError(Pe) : console.error(Pe);
              var le = [];
              return __webpack_require__.f.j(qe, le), Promise.all(le)
            }
            throw Pe
          }
          return new Promise((function(ee) {
            var Pe = 4 - ye + 1;
            setTimeout((function() {
              var Pe = "cache-bust=" + Date.now();
              Ne[qe] = Pe, Me[qe] = ye - 1, ee(__webpack_require__.e(qe))
            }), function(ee) {
              return 500 * Math.pow(2, ee)
            }(Pe))
          }))
        }))
      }
    }
  })();

  function ee(ee) {
    return ee instanceof Error ? ee.message : String(ee)
  }
  const Pe = ArrayBuffer,
    Ne = Uint8Array,
    Me = Uint16Array,
    qe = Int16Array,
    ye = Int32Array,
    Ye = (ee, Pe, Me) => {
      if (Ne.prototype.slice) return Ne.prototype.slice.call(ee, Pe, Me);
      (null == Pe || Pe < 0) && (Pe = 0), (null == Me || Me > ee.length) && (Me = ee.length);
      const qe = new Ne(Me - Pe);
      return qe.set(ee.subarray(Pe, Me)), qe
    },
    te = (ee, Pe, Me, qe) => {
      if (Ne.prototype.fill) return Ne.prototype.fill.call(ee, Pe, Me, qe);
      for ((null == Me || Me < 0) && (Me = 0), (null == qe || qe > ee.length) && (qe = ee.length); Me < qe; ++Me) ee[Me] = Pe;
      return ee
    },
    le = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    se = (ee, Pe, Ne) => {
      const Me = new Error(Pe || le[ee]);
      if (Me.code = ee, Error.captureStackTrace && Error.captureStackTrace(Me, se), !Ne) throw Me;
      return Me
    },
    Qe = (ee, Pe, Ne) => {
      let Me = 0,
        qe = 0;
      for (; Me < Ne; ++Me) qe |= ee[Pe++] << (Me << 3);
      return qe
    },
    xe = (ee, Pe) => {
      const Me = ee[0] | ee[1] << 8 | ee[2] << 16;
      if (3126568 == Me && 253 == ee[3]) {
        const Me = ee[4],
          qe = Me >> 5 & 1,
          Ye = Me >> 2 & 1,
          te = 3 & Me,
          le = Me >> 6;
        8 & Me && se(0);
        let xe = 6 - qe;
        const Re = 3 == te ? 4 : te,
          Le = Qe(ee, xe, Re);
        xe += Re;
        const me = le ? 1 << le : qe,
          he = Qe(ee, xe, me) + (1 == le && 256);
        let ue = he;
        if (!qe) {
          const Pe = 1 << 10 + (ee[5] >> 3);
          ue = Pe + (Pe >> 3) * (7 & ee[5])
        }
        ue > 2145386496 && se(1);
        const He = new Ne((1 == Pe ? he || ue : Pe ? 0 : ue) + 12);
        return He[0] = 1, He[4] = 4, He[8] = 8, {
          b: xe + me,
          y: 0,
          l: 0,
          d: Le,
          w: Pe && 1 != Pe ? Pe : He.subarray(12),
          e: ue,
          o: new ye(He.buffer, 0, 3),
          u: he,
          c: Ye,
          m: Math.min(131072, ue)
        }
      }
      if (25481893 == (Me >> 4 | ee[3] << 20)) return 8 + (((qe = ee)[Ye = 4] | qe[Ye + 1] << 8 | qe[Ye + 2] << 16 | qe[Ye + 3] << 24) >>> 0);
      var qe, Ye;
      se(0)
    },
    Re = ee => {
      let Pe = 0;
      for (; 1 << Pe <= ee; ++Pe);
      return Pe - 1
    },
    Le = (ee, ye, Ye) => {
      let te = 4 + (ye << 3);
      const le = 5 + (15 & ee[ye]);
      le > Ye && se(3);
      const Qe = 1 << le;
      let xe = Qe,
        Le = -1,
        me = -1,
        he = -1,
        ue = Qe;
      const He = new Pe(512 + (Qe << 2)),
        Xe = new qe(He, 0, 256),
        de = new Me(He, 0, 256),
        Ve = new Me(He, 512, Qe),
        Fe = 512 + (Qe << 1),
        Se = new Ne(He, Fe, Qe),
        Ze = new Ne(He, Fe + Qe);
      for (; Le < 255 && xe > 0;) {
        const Pe = Re(xe + 1),
          Ne = te >> 3,
          Me = (1 << Pe + 1) - 1;
        let qe = (ee[Ne] | ee[Ne + 1] << 8 | ee[Ne + 2] << 16) >> (7 & te) & Me;
        const ye = (1 << Pe) - 1,
          Ye = Me - xe - 1,
          le = qe & ye;
        if (le < Ye ? (te += Pe, qe = le) : (te += Pe + 1, qe > ye && (qe -= Ye)), Xe[++Le] = --qe, -1 == qe ? (xe += qe, Se[--ue] = Le) : xe -= qe, !qe)
          do {
            const Pe = te >> 3;
            me = (ee[Pe] | ee[Pe + 1] << 8) >> (7 & te) & 3, te += 2, Le += me
          } while (3 == me)
      }(Le > 255 || xe) && se(0);
      let je = 0;
      const Ke = (Qe >> 1) + (Qe >> 3) + 3,
        ze = Qe - 1;
      for (let Pe = 0; Pe <= Le; ++Pe) {
        const ee = Xe[Pe];
        if (ee < 1) de[Pe] = -ee;
        else
          for (he = 0; he < ee; ++he) {
            Se[je] = Pe;
            do {
              je = je + Ke & ze
            } while (je >= ue)
          }
      }
      for (je && se(0), he = 0; he < Qe; ++he) {
        const ee = de[Se[he]]++,
          Pe = Ze[he] = le - Re(ee);
        Ve[he] = (ee << Pe) - Qe
      }
      return [te + 7 >> 3, {
        b: le,
        s: Se,
        n: Ze,
        t: Ve
      }]
    },
    me = Le(new Ne([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    he = Le(new Ne([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    ue = Le(new Ne([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    He = (ee, Pe) => {
      const Ne = ee.length,
        Me = new ye(Ne);
      for (let qe = 0; qe < Ne; ++qe) Me[qe] = Pe, Pe += 1 << ee[qe];
      return Me
    },
    Xe = new Ne(new ye([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    de = He(Xe, 0),
    Ve = new Ne(new ye([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Fe = He(Ve, 3),
    Se = (ee, Pe, Ne) => {
      const Me = ee.length,
        qe = Pe.length,
        ye = ee[Me - 1],
        Ye = (1 << Ne.b) - 1,
        te = -Ne.b;
      ye || se(0);
      let le = 0,
        Qe = Ne.b,
        xe = (Me << 3) - 8 + Re(ye) - Qe,
        Le = -1;
      for (; xe > te && Le < qe;) {
        const Me = xe >> 3;
        le = (le << Qe | (ee[Me] | ee[Me + 1] << 8 | ee[Me + 2] << 16) >> (7 & xe)) & Ye, Pe[++Le] = Ne.s[le], xe -= Qe = Ne.n[le]
      }
      xe == te && Le + 1 == qe || se(0)
    },
    Ze = (ee, Pe, Ne) => {
      let Me = 6;
      const qe = Pe.length + 3 >> 2,
        ye = qe << 1,
        Ye = qe + ye;
      Se(ee.subarray(Me, Me += ee[0] | ee[1] << 8), Pe.subarray(0, qe), Ne), Se(ee.subarray(Me, Me += ee[2] | ee[3] << 8), Pe.subarray(qe, ye), Ne), Se(ee.subarray(Me, Me += ee[4] | ee[5] << 8), Pe.subarray(ye, Ye), Ne), Se(ee.subarray(Me), Pe.subarray(Ye), Ne)
    },
    je = (ee, Pe, qe) => {
      let ye = Pe.b;
      const le = ee[ye],
        Qe = le >> 1 & 3;
      Pe.l = 1 & le;
      const xe = le >> 3 | ee[ye + 1] << 5 | ee[ye + 2] << 13,
        He = (ye += 3) + xe;
      if (1 == Qe) {
        if (ye >= ee.length) return;
        return Pe.b = ye + 1, qe ? (te(qe, ee[ye], Pe.y, Pe.y += xe), qe) : te(new Ne(xe), ee[ye])
      }
      if (!(He > ee.length)) {
        if (0 == Qe) return Pe.b = He, qe ? (qe.set(ee.subarray(ye, He), Pe.y), Pe.y += xe, qe) : Ye(ee, ye, He);
        if (2 == Qe) {
          const le = ee[ye],
            Qe = 3 & le,
            xe = le >> 2 & 3;
          let je = le >> 4,
            Ke = 0,
            ze = 0;
          Qe < 2 ? 1 & xe ? je |= ee[++ye] << 4 | (2 & xe && ee[++ye] << 12) : je = le >> 3 : (ze = xe, xe < 2 ? (je |= (63 & ee[++ye]) << 4, Ke = ee[ye] >> 6 | ee[++ye] << 2) : 2 == xe ? (je |= ee[++ye] << 4 | (3 & ee[++ye]) << 12, Ke = ee[ye] >> 2 | ee[++ye] << 6) : (je |= ee[++ye] << 4 | (63 & ee[++ye]) << 12, Ke = ee[ye] >> 6 | ee[++ye] << 2 | ee[++ye] << 10)), ++ye;
          let We = qe ? qe.subarray(Pe.y, Pe.y + Pe.m) : new Ne(Pe.m),
            ke = We.length - je;
          if (ke < 0 && se(0), 0 == Qe) We.set(ee.subarray(ye, ye += je), ke);
          else if (1 == Qe) te(We, ee[ye++], ke);
          else {
            let qe = Pe.h;
            if (2 == Qe) {
              const Ye = ((ee, Pe) => {
                let qe = 0,
                  ye = -1;
                const Ye = new Ne(292),
                  le = ee[Pe],
                  Qe = Ye.subarray(0, 256),
                  xe = Ye.subarray(256, 268),
                  me = new Me(Ye.buffer, 268);
                if (le < 128) {
                  const [Ne, Me] = Le(ee, Pe + 1, 6), qe = Ne << 3, Ye = ee[Pe += le];
                  Ye || se(0);
                  let te = 0,
                    xe = 0,
                    me = Me.b,
                    he = me,
                    ue = (++Pe << 3) - 8 + Re(Ye);
                  for (; ye > 254 && se(0), ue -= me, !(ue < qe);) {
                    let Pe = ue >> 3;
                    if (te += (ee[Pe] | ee[Pe + 1] << 8) >> (7 & ue) & (1 << me) - 1, Qe[++ye] = Me.s[te], ue -= he, ue < qe) break;
                    Pe = ue >> 3, xe += (ee[Pe] | ee[Pe + 1] << 8) >> (7 & ue) & (1 << he) - 1, Qe[++ye] = Me.s[xe], me = Me.n[te], te = Me.t[te], he = Me.n[xe], xe = Me.t[xe]
                  }++ye > 255 && se(0)
                } else {
                  for (ye = le - 127; qe < ye; qe += 2) {
                    const Ne = ee[++Pe];
                    Qe[qe] = Ne >> 4, Qe[qe + 1] = 15 & Ne
                  }++Pe
                }
                let he = 0;
                for (qe = 0; qe < ye; ++qe) {
                  const ee = Qe[qe];
                  ee > 11 && se(0), he += ee && 1 << ee - 1
                }
                const ue = Re(he) + 1,
                  He = 1 << ue,
                  Xe = He - he;
                for (Xe & Xe - 1 && se(0), Qe[ye++] = Re(Xe) + 1, qe = 0; qe < ye; ++qe) {
                  const ee = Qe[qe];
                  ++xe[Qe[qe] = ee && ue + 1 - ee]
                }
                const de = new Ne(He << 1),
                  Ve = de.subarray(0, He),
                  Fe = de.subarray(He);
                for (me[ue] = 0, qe = ue; qe > 0; --qe) {
                  const ee = me[qe];
                  te(Fe, qe, ee, me[qe - 1] = ee + xe[qe] * (1 << ue - qe))
                }
                for (me[0] != He && se(0), qe = 0; qe < ye; ++qe) {
                  const ee = Qe[qe];
                  if (ee) {
                    const Pe = me[ee];
                    te(Ve, qe, Pe, me[ee] = Pe + (1 << ue - ee))
                  }
                }
                return [Pe, {
                  n: Fe,
                  b: ue,
                  s: Ve
                }]
              })(ee, ye);
              Ke += ye - (ye = Ye[0]), Pe.h = qe = Ye[1]
            } else qe || se(0);
            (ze ? Ze : Se)(ee.subarray(ye, ye += Ke), We.subarray(ke), qe)
          }
          let De = ee[ye++];
          if (De) {
            255 == De ? De = 32512 + (ee[ye++] | ee[ye++] << 8) : De > 127 && (De = De - 128 << 8 | ee[ye++]);
            const te = ee[ye++];
            3 & te && se(0);
            const le = [he, ue, me];
            for (let qe = 2; qe > -1; --qe) {
              const Ye = te >> 2 + (qe << 1) & 3;
              if (1 == Ye) {
                const Pe = new Ne([0, 0, ee[ye++]]);
                le[qe] = {
                  s: Pe.subarray(2, 3),
                  n: Pe.subarray(0, 1),
                  t: new Me(Pe.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Ye ? [ye, le[qe]] = Le(ee, ye, 9 - (1 & qe)) : 3 == Ye && (Pe.t || se(0), le[qe] = Pe.t[qe])
            }
            const [Qe, xe, Se] = Pe.t = le, Ze = ee[He - 1];
            Ze || se(0);
            let je = (He << 3) - 8 + Re(Ze) - Se.b,
              Ke = je >> 3,
              ze = 0,
              Je = (ee[Ke] | ee[Ke + 1] << 8) >> (7 & je) & (1 << Se.b) - 1;
            Ke = (je -= xe.b) >> 3;
            let ve = (ee[Ke] | ee[Ke + 1] << 8) >> (7 & je) & (1 << xe.b) - 1;
            Ke = (je -= Qe.b) >> 3;
            let pe = (ee[Ke] | ee[Ke + 1] << 8) >> (7 & je) & (1 << Qe.b) - 1;
            for (++De; --De;) {
              const Ne = Se.s[Je],
                Me = Se.n[Je],
                qe = Qe.s[pe],
                ye = Qe.n[pe],
                Ye = xe.s[ve],
                te = xe.n[ve];
              Ke = (je -= Ye) >> 3;
              const le = 1 << Ye;
              let Re = le + ((ee[Ke] | ee[Ke + 1] << 8 | ee[Ke + 2] << 16 | ee[Ke + 3] << 24) >>> (7 & je) & le - 1);
              Ke = (je -= Ve[qe]) >> 3;
              let Le = Fe[qe] + ((ee[Ke] | ee[Ke + 1] << 8 | ee[Ke + 2] << 16) >> (7 & je) & (1 << Ve[qe]) - 1);
              Ke = (je -= Xe[Ne]) >> 3;
              const me = de[Ne] + ((ee[Ke] | ee[Ke + 1] << 8 | ee[Ke + 2] << 16) >> (7 & je) & (1 << Xe[Ne]) - 1);
              if ((je < 0 || ke + me > We.length || ze + me + Le > We.length) && se(0), Ke = (je -= Me) >> 3, Je = Se.t[Je] + ((ee[Ke] | ee[Ke + 1] << 8) >> (7 & je) & (1 << Me) - 1), Ke = (je -= ye) >> 3, pe = Qe.t[pe] + ((ee[Ke] | ee[Ke + 1] << 8) >> (7 & je) & (1 << ye) - 1), Ke = (je -= te) >> 3, ve = xe.t[ve] + ((ee[Ke] | ee[Ke + 1] << 8) >> (7 & je) & (1 << te) - 1), Re > 3) Pe.o[2] = Pe.o[1], Pe.o[1] = Pe.o[0], Pe.o[0] = Re -= 3;
              else {
                const ee = Re - (0 != me);
                ee ? (Re = 3 == ee ? Pe.o[0] - 1 : Pe.o[ee], ee > 1 && (Pe.o[2] = Pe.o[1]), Pe.o[1] = Pe.o[0], Pe.o[0] = Re) : Re = Pe.o[0]
              }
              for (let ee = 0; ee < me; ++ee) We[ze + ee] = We[ke + ee];
              ze += me, ke += me;
              let he = ze - Re;
              if (he < 0) {
                let ee = -he;
                const Ne = Pe.e + he;
                Ne < 0 && se(4), ee > Le && (ee = Le);
                for (let Me = 0; Me < ee; ++Me) We[ze + Me] = Pe.w[Ne + Me];
                ze += ee, Le -= ee, he = 0
              }
              for (let ee = 0; ee < Le; ++ee) We[ze + ee] = We[he + ee];
              ze += Le
            }
            if (ze != ke)
              for (; ke < We.length;) We[ze++] = We[ke++];
            else ze = We.length;
            qe ? Pe.y += ze : We = Ye(We, 0, ze)
          } else if (qe) {
            if (Pe.y += je, ke)
              for (let ee = 0; ee < je; ++ee) We[ee] = We[ke + ee]
          } else ke && (We = Ye(We, ke));
          return Pe.b = He, We
        }
        se(2)
      }
    };
  class Ke {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(ee) {
      this.size = ee
    }
    push(ee) {
      if (this.done) return;
      if (this.parts.push(ee), this.held += ee.length, this.held < this.needed) return;
      const Pe = ((ee, Pe) => {
        if (1 == ee.length) return ee[0];
        const Me = new Ne(Pe);
        for (let Ne = 0, qe = 0; Ne < ee.length; ++Ne) {
          const Pe = ee[Ne];
          Me.set(Pe, qe), qe += Pe.length
        }
        return Me
      })(this.parts, this.held);
      let Me = this.st;
      if (!Me) {
        const ee = xe(Pe, new Ne(0));
        "number" != typeof ee && ee.u === this.size || se(0, `not a zstd frame of ${this.size} bytes`), Me = this.st = xe(Pe, 1), Me.e = 0, this.output = Me.w
      }
      for (;;) {
        const ee = Pe.length - Me.b;
        if (ee < 3) {
          this.needed = 3;
          break
        }
        const Ne = Pe[Me.b],
          qe = Ne >> 1 & 3;
        3 == qe && se(2);
        const ye = Ne >> 3 | Pe[Me.b + 1] << 5 | Pe[Me.b + 2] << 13;
        ye > Me.m && se(0), 0 == qe && Me.y + ye > Me.u && se(0);
        const Ye = 1 == qe ? 4 : 3 + ye;
        if (ee < Ye) {
          this.needed = Ye;
          break
        }
        if (je(Pe, Me, Me.w) || se(5), Me.e = Me.y, (Me.y > Me.u || Me.l && Me.y != Me.u) && se(0), Me.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Me.y;
      const qe = Pe.subarray(Me.b);
      this.parts = qe.length ? [qe] : [], this.held = qe.length, Me.b = 0
    }
  }
  class ze {
    post;
    href = "";
    ox = null;
    given = 0;
    stopped = !1;
    constructor(ee) {
      this.post = ee
    }
    take(Pe) {
      if (!this.stopped) try {
        this.answer(Pe)
      } catch (Ne) {
        this.stop(Ne instanceof RangeError ? `out of memory decoding ${this.href}: ${ee(Ne)}` : `${this.href} did not decode: ${ee(Ne)}`)
      }
    }
    answer(ee) {
      if (null === this.ox) {
        const [Pe, Ne] = ee;
        return this.href = Pe, void(this.ox = new Ke(Ne))
      }
      if (null === ee) return void this.stop(`${this.href} ended before its module did`);
      const Pe = this.ox;
      Pe.push(ee);
      const {
        output: Ne,
        decoded: Me
      } = Pe;
      if (null !== Ne && Me > this.given) {
        const ee = Ne.slice(this.given, Me).buffer;
        this.given = Me, this.post(ee, [ee])
      }
      Pe.done && this.stop(!0)
    }
    stop(ee) {
      this.stopped = !0, this.post(ee)
    }
  }
  const We = globalThis.WorkerGlobalScope;
  if (void 0 !== We && globalThis instanceof We) {
    const ee = globalThis,
      Pe = new ze((function(Pe) {
        let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ee.postMessage(Pe, Ne)
      }));
    ee.addEventListener("message", (ee => {
      let {
        data: Ne
      } = ee;
      Pe.take(Ne)
    }))
  }
})();