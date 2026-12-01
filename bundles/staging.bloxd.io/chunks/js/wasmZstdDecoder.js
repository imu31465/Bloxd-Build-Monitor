(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ee = __webpack_require__.u,
        Me = __webpack_require__.e,
        Pe = {},
        Be = {};
      __webpack_require__.u = function(Me) {
        return ee(Me) + (Pe.hasOwnProperty(Me) ? "?" + Pe[Me] : "")
      }, __webpack_require__.e = function(fe) {
        return Me(fe).catch((function(Me) {
          var Ee = Be.hasOwnProperty(fe) ? Be[fe] : 4;
          if (Ee < 1) {
            var Ne = ee(fe);
            if (Me.message = "Loading chunk " + fe + " failed after 4 retries.\n(" + Ne + ")", Me.request = Ne, Pe[fe] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Be[fe]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Me.code) {
              var Qe = __webpack_require__.miniCssF(fe);
              Me.message = Me.message.replace("Loading chunk", "Loading CSS chunk").replace(Ne, Qe), Me.request = Qe
            }
            throw Me
          }
          return new Promise((function(ee) {
            var Me = 4 - Ee + 1;
            setTimeout((function() {
              var Me = "cache-bust=" + Date.now();
              Pe[fe] = Me, Be[fe] = Ee - 1, ee(__webpack_require__.e(fe))
            }), function(ee) {
              return 500 * Math.pow(2, ee)
            }(Me))
          }))
        }))
      }
    }
  })();

  function ee(ee) {
    return ee instanceof Error ? ee.message : String(ee)
  }
  const Me = ArrayBuffer,
    Pe = Uint8Array,
    Be = Uint16Array,
    fe = Int16Array,
    Ee = Int32Array,
    Ne = (ee, Me, Be) => {
      if (Pe.prototype.slice) return Pe.prototype.slice.call(ee, Me, Be);
      (null == Me || Me < 0) && (Me = 0), (null == Be || Be > ee.length) && (Be = ee.length);
      const fe = new Pe(Be - Me);
      return fe.set(ee.subarray(Me, Be)), fe
    },
    Qe = (ee, Me, Be, fe) => {
      if (Pe.prototype.fill) return Pe.prototype.fill.call(ee, Me, Be, fe);
      for ((null == Be || Be < 0) && (Be = 0), (null == fe || fe > ee.length) && (fe = ee.length); Be < fe; ++Be) ee[Be] = Me;
      return ee
    },
    Fe = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    ge = (ee, Me, Pe) => {
      const Be = new Error(Me || Fe[ee]);
      if (Be.code = ee, Error.captureStackTrace && Error.captureStackTrace(Be, ge), !Pe) throw Be;
      return Be
    },
    Ue = (ee, Me, Pe) => {
      let Be = 0,
        fe = 0;
      for (; Be < Pe; ++Be) fe |= ee[Me++] << (Be << 3);
      return fe
    },
    Ke = (ee, Me) => {
      const Be = ee[0] | ee[1] << 8 | ee[2] << 16;
      if (3126568 == Be && 253 == ee[3]) {
        const Be = ee[4],
          fe = Be >> 5 & 1,
          Ne = Be >> 2 & 1,
          Qe = 3 & Be,
          Fe = Be >> 6;
        8 & Be && ge(0);
        let Ke = 6 - fe;
        const ke = 3 == Qe ? 4 : Qe,
          ie = Ue(ee, Ke, ke);
        Ke += ke;
        const de = Fe ? 1 << Fe : fe,
          me = Ue(ee, Ke, de) + (1 == Fe && 256);
        let Oe = me;
        if (!fe) {
          const Me = 1 << 10 + (ee[5] >> 3);
          Oe = Me + (Me >> 3) * (7 & ee[5])
        }
        Oe > 2145386496 && ge(1);
        const Re = new Pe((1 == Me ? me || Oe : Me ? 0 : Oe) + 12);
        return Re[0] = 1, Re[4] = 4, Re[8] = 8, {
          b: Ke + de,
          y: 0,
          l: 0,
          d: ie,
          w: Me && 1 != Me ? Me : Re.subarray(12),
          e: Oe,
          o: new Ee(Re.buffer, 0, 3),
          u: me,
          c: Ne,
          m: Math.min(131072, Oe)
        }
      }
      if (25481893 == (Be >> 4 | ee[3] << 20)) return 8 + (((fe = ee)[Ne = 4] | fe[Ne + 1] << 8 | fe[Ne + 2] << 16 | fe[Ne + 3] << 24) >>> 0);
      var fe, Ne;
      ge(0)
    },
    ke = ee => {
      let Me = 0;
      for (; 1 << Me <= ee; ++Me);
      return Me - 1
    },
    ie = (ee, Ee, Ne) => {
      let Qe = 4 + (Ee << 3);
      const Fe = 5 + (15 & ee[Ee]);
      Fe > Ne && ge(3);
      const Ue = 1 << Fe;
      let Ke = Ue,
        ie = -1,
        de = -1,
        me = -1,
        Oe = Ue;
      const Re = new Me(512 + (Ue << 2)),
        ue = new fe(Re, 0, 256),
        Ze = new Be(Re, 0, 256),
        Se = new Be(Re, 512, Ue),
        re = 512 + (Ue << 1),
        Ie = new Pe(Re, re, Ue),
        De = new Pe(Re, re + Ue);
      for (; ie < 255 && Ke > 0;) {
        const Me = ke(Ke + 1),
          Pe = Qe >> 3,
          Be = (1 << Me + 1) - 1;
        let fe = (ee[Pe] | ee[Pe + 1] << 8 | ee[Pe + 2] << 16) >> (7 & Qe) & Be;
        const Ee = (1 << Me) - 1,
          Ne = Be - Ke - 1,
          Fe = fe & Ee;
        if (Fe < Ne ? (Qe += Me, fe = Fe) : (Qe += Me + 1, fe > Ee && (fe -= Ne)), ue[++ie] = --fe, -1 == fe ? (Ke += fe, Ie[--Oe] = ie) : Ke -= fe, !fe)
          do {
            const Me = Qe >> 3;
            de = (ee[Me] | ee[Me + 1] << 8) >> (7 & Qe) & 3, Qe += 2, ie += de
          } while (3 == de)
      }(ie > 255 || Ke) && ge(0);
      let be = 0;
      const ve = (Ue >> 1) + (Ue >> 3) + 3,
        ne = Ue - 1;
      for (let Me = 0; Me <= ie; ++Me) {
        const ee = ue[Me];
        if (ee < 1) Ze[Me] = -ee;
        else
          for (me = 0; me < ee; ++me) {
            Ie[be] = Me;
            do {
              be = be + ve & ne
            } while (be >= Oe)
          }
      }
      for (be && ge(0), me = 0; me < Ue; ++me) {
        const ee = Ze[Ie[me]]++,
          Me = De[me] = Fe - ke(ee);
        Se[me] = (ee << Me) - Ue
      }
      return [Qe + 7 >> 3, {
        b: Fe,
        s: Ie,
        n: De,
        t: Se
      }]
    },
    de = ie(new Pe([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    me = ie(new Pe([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Oe = ie(new Pe([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Re = (ee, Me) => {
      const Pe = ee.length,
        Be = new Ee(Pe);
      for (let fe = 0; fe < Pe; ++fe) Be[fe] = Me, Me += 1 << ee[fe];
      return Be
    },
    ue = new Pe(new Ee([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Ze = Re(ue, 0),
    Se = new Pe(new Ee([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    re = Re(Se, 3),
    Ie = (ee, Me, Pe) => {
      const Be = ee.length,
        fe = Me.length,
        Ee = ee[Be - 1],
        Ne = (1 << Pe.b) - 1,
        Qe = -Pe.b;
      Ee || ge(0);
      let Fe = 0,
        Ue = Pe.b,
        Ke = (Be << 3) - 8 + ke(Ee) - Ue,
        ie = -1;
      for (; Ke > Qe && ie < fe;) {
        const Be = Ke >> 3;
        Fe = (Fe << Ue | (ee[Be] | ee[Be + 1] << 8 | ee[Be + 2] << 16) >> (7 & Ke)) & Ne, Me[++ie] = Pe.s[Fe], Ke -= Ue = Pe.n[Fe]
      }
      Ke == Qe && ie + 1 == fe || ge(0)
    },
    De = (ee, Me, Pe) => {
      let Be = 6;
      const fe = Me.length + 3 >> 2,
        Ee = fe << 1,
        Ne = fe + Ee;
      Ie(ee.subarray(Be, Be += ee[0] | ee[1] << 8), Me.subarray(0, fe), Pe), Ie(ee.subarray(Be, Be += ee[2] | ee[3] << 8), Me.subarray(fe, Ee), Pe), Ie(ee.subarray(Be, Be += ee[4] | ee[5] << 8), Me.subarray(Ee, Ne), Pe), Ie(ee.subarray(Be), Me.subarray(Ne), Pe)
    },
    be = (ee, Me, fe) => {
      let Ee = Me.b;
      const Fe = ee[Ee],
        Ue = Fe >> 1 & 3;
      Me.l = 1 & Fe;
      const Ke = Fe >> 3 | ee[Ee + 1] << 5 | ee[Ee + 2] << 13,
        Re = (Ee += 3) + Ke;
      if (1 == Ue) {
        if (Ee >= ee.length) return;
        return Me.b = Ee + 1, fe ? (Qe(fe, ee[Ee], Me.y, Me.y += Ke), fe) : Qe(new Pe(Ke), ee[Ee])
      }
      if (!(Re > ee.length)) {
        if (0 == Ue) return Me.b = Re, fe ? (fe.set(ee.subarray(Ee, Re), Me.y), Me.y += Ke, fe) : Ne(ee, Ee, Re);
        if (2 == Ue) {
          const Fe = ee[Ee],
            Ue = 3 & Fe,
            Ke = Fe >> 2 & 3;
          let be = Fe >> 4,
            ve = 0,
            ne = 0;
          Ue < 2 ? 1 & Ke ? be |= ee[++Ee] << 4 | (2 & Ke && ee[++Ee] << 12) : be = Fe >> 3 : (ne = Ke, Ke < 2 ? (be |= (63 & ee[++Ee]) << 4, ve = ee[Ee] >> 6 | ee[++Ee] << 2) : 2 == Ke ? (be |= ee[++Ee] << 4 | (3 & ee[++Ee]) << 12, ve = ee[Ee] >> 2 | ee[++Ee] << 6) : (be |= ee[++Ee] << 4 | (63 & ee[++Ee]) << 12, ve = ee[Ee] >> 6 | ee[++Ee] << 2 | ee[++Ee] << 10)), ++Ee;
          let Ae = fe ? fe.subarray(Me.y, Me.y + Me.m) : new Pe(Me.m),
            ae = Ae.length - be;
          if (ae < 0 && ge(0), 0 == Ue) Ae.set(ee.subarray(Ee, Ee += be), ae);
          else if (1 == Ue) Qe(Ae, ee[Ee++], ae);
          else {
            let fe = Me.h;
            if (2 == Ue) {
              const Ne = ((ee, Me) => {
                let fe = 0,
                  Ee = -1;
                const Ne = new Pe(292),
                  Fe = ee[Me],
                  Ue = Ne.subarray(0, 256),
                  Ke = Ne.subarray(256, 268),
                  de = new Be(Ne.buffer, 268);
                if (Fe < 128) {
                  const [Pe, Be] = ie(ee, Me + 1, 6), fe = Pe << 3, Ne = ee[Me += Fe];
                  Ne || ge(0);
                  let Qe = 0,
                    Ke = 0,
                    de = Be.b,
                    me = de,
                    Oe = (++Me << 3) - 8 + ke(Ne);
                  for (; Ee > 254 && ge(0), Oe -= de, !(Oe < fe);) {
                    let Me = Oe >> 3;
                    if (Qe += (ee[Me] | ee[Me + 1] << 8) >> (7 & Oe) & (1 << de) - 1, Ue[++Ee] = Be.s[Qe], Oe -= me, Oe < fe) break;
                    Me = Oe >> 3, Ke += (ee[Me] | ee[Me + 1] << 8) >> (7 & Oe) & (1 << me) - 1, Ue[++Ee] = Be.s[Ke], de = Be.n[Qe], Qe = Be.t[Qe], me = Be.n[Ke], Ke = Be.t[Ke]
                  }++Ee > 255 && ge(0)
                } else {
                  for (Ee = Fe - 127; fe < Ee; fe += 2) {
                    const Pe = ee[++Me];
                    Ue[fe] = Pe >> 4, Ue[fe + 1] = 15 & Pe
                  }++Me
                }
                let me = 0;
                for (fe = 0; fe < Ee; ++fe) {
                  const ee = Ue[fe];
                  ee > 11 && ge(0), me += ee && 1 << ee - 1
                }
                const Oe = ke(me) + 1,
                  Re = 1 << Oe,
                  ue = Re - me;
                for (ue & ue - 1 && ge(0), Ue[Ee++] = ke(ue) + 1, fe = 0; fe < Ee; ++fe) {
                  const ee = Ue[fe];
                  ++Ke[Ue[fe] = ee && Oe + 1 - ee]
                }
                const Ze = new Pe(Re << 1),
                  Se = Ze.subarray(0, Re),
                  re = Ze.subarray(Re);
                for (de[Oe] = 0, fe = Oe; fe > 0; --fe) {
                  const ee = de[fe];
                  Qe(re, fe, ee, de[fe - 1] = ee + Ke[fe] * (1 << Oe - fe))
                }
                for (de[0] != Re && ge(0), fe = 0; fe < Ee; ++fe) {
                  const ee = Ue[fe];
                  if (ee) {
                    const Me = de[ee];
                    Qe(Se, fe, Me, de[ee] = Me + (1 << Oe - ee))
                  }
                }
                return [Me, {
                  n: re,
                  b: Oe,
                  s: Se
                }]
              })(ee, Ee);
              ve += Ee - (Ee = Ne[0]), Me.h = fe = Ne[1]
            } else fe || ge(0);
            (ne ? De : Ie)(ee.subarray(Ee, Ee += ve), Ae.subarray(ae), fe)
          }
          let oe = ee[Ee++];
          if (oe) {
            255 == oe ? oe = 32512 + (ee[Ee++] | ee[Ee++] << 8) : oe > 127 && (oe = oe - 128 << 8 | ee[Ee++]);
            const Qe = ee[Ee++];
            3 & Qe && ge(0);
            const Fe = [me, Oe, de];
            for (let fe = 2; fe > -1; --fe) {
              const Ne = Qe >> 2 + (fe << 1) & 3;
              if (1 == Ne) {
                const Me = new Pe([0, 0, ee[Ee++]]);
                Fe[fe] = {
                  s: Me.subarray(2, 3),
                  n: Me.subarray(0, 1),
                  t: new Be(Me.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Ne ? [Ee, Fe[fe]] = ie(ee, Ee, 9 - (1 & fe)) : 3 == Ne && (Me.t || ge(0), Fe[fe] = Me.t[fe])
            }
            const [Ue, Ke, Ie] = Me.t = Fe, De = ee[Re - 1];
            De || ge(0);
            let be = (Re << 3) - 8 + ke(De) - Ie.b,
              ve = be >> 3,
              ne = 0,
              we = (ee[ve] | ee[ve + 1] << 8) >> (7 & be) & (1 << Ie.b) - 1;
            ve = (be -= Ke.b) >> 3;
            let Je = (ee[ve] | ee[ve + 1] << 8) >> (7 & be) & (1 << Ke.b) - 1;
            ve = (be -= Ue.b) >> 3;
            let Xe = (ee[ve] | ee[ve + 1] << 8) >> (7 & be) & (1 << Ue.b) - 1;
            for (++oe; --oe;) {
              const Pe = Ie.s[we],
                Be = Ie.n[we],
                fe = Ue.s[Xe],
                Ee = Ue.n[Xe],
                Ne = Ke.s[Je],
                Qe = Ke.n[Je];
              ve = (be -= Ne) >> 3;
              const Fe = 1 << Ne;
              let ke = Fe + ((ee[ve] | ee[ve + 1] << 8 | ee[ve + 2] << 16 | ee[ve + 3] << 24) >>> (7 & be) & Fe - 1);
              ve = (be -= Se[fe]) >> 3;
              let ie = re[fe] + ((ee[ve] | ee[ve + 1] << 8 | ee[ve + 2] << 16) >> (7 & be) & (1 << Se[fe]) - 1);
              ve = (be -= ue[Pe]) >> 3;
              const de = Ze[Pe] + ((ee[ve] | ee[ve + 1] << 8 | ee[ve + 2] << 16) >> (7 & be) & (1 << ue[Pe]) - 1);
              if ((be < 0 || ae + de > Ae.length || ne + de + ie > Ae.length) && ge(0), ve = (be -= Be) >> 3, we = Ie.t[we] + ((ee[ve] | ee[ve + 1] << 8) >> (7 & be) & (1 << Be) - 1), ve = (be -= Ee) >> 3, Xe = Ue.t[Xe] + ((ee[ve] | ee[ve + 1] << 8) >> (7 & be) & (1 << Ee) - 1), ve = (be -= Qe) >> 3, Je = Ke.t[Je] + ((ee[ve] | ee[ve + 1] << 8) >> (7 & be) & (1 << Qe) - 1), ke > 3) Me.o[2] = Me.o[1], Me.o[1] = Me.o[0], Me.o[0] = ke -= 3;
              else {
                const ee = ke - (0 != de);
                ee ? (ke = 3 == ee ? Me.o[0] - 1 : Me.o[ee], ee > 1 && (Me.o[2] = Me.o[1]), Me.o[1] = Me.o[0], Me.o[0] = ke) : ke = Me.o[0]
              }
              for (let ee = 0; ee < de; ++ee) Ae[ne + ee] = Ae[ae + ee];
              ne += de, ae += de;
              let me = ne - ke;
              if (me < 0) {
                let ee = -me;
                const Pe = Me.e + me;
                Pe < 0 && ge(4), ee > ie && (ee = ie);
                for (let Be = 0; Be < ee; ++Be) Ae[ne + Be] = Me.w[Pe + Be];
                ne += ee, ie -= ee, me = 0
              }
              for (let ee = 0; ee < ie; ++ee) Ae[ne + ee] = Ae[me + ee];
              ne += ie
            }
            if (ne != ae)
              for (; ae < Ae.length;) Ae[ne++] = Ae[ae++];
            else ne = Ae.length;
            fe ? Me.y += ne : Ae = Ne(Ae, 0, ne)
          } else if (fe) {
            if (Me.y += be, ae)
              for (let ee = 0; ee < be; ++ee) Ae[ee] = Ae[ae + ee]
          } else ae && (Ae = Ne(Ae, ae));
          return Me.b = Re, Ae
        }
        ge(2)
      }
    };
  class ve {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    Gg = 0;
    needed = 18;
    size;
    constructor(ee) {
      this.size = ee
    }
    push(ee) {
      if (this.done) return;
      if (this.parts.push(ee), this.Gg += ee.length, this.Gg < this.needed) return;
      const Me = ((ee, Me) => {
        if (1 == ee.length) return ee[0];
        const Be = new Pe(Me);
        for (let Pe = 0, fe = 0; Pe < ee.length; ++Pe) {
          const Me = ee[Pe];
          Be.set(Me, fe), fe += Me.length
        }
        return Be
      })(this.parts, this.Gg);
      let Be = this.st;
      if (!Be) {
        const ee = Ke(Me, new Pe(0));
        "number" != typeof ee && ee.u === this.size || ge(0, `not a zstd frame of ${this.size} bytes`), Be = this.st = Ke(Me, 1), Be.e = 0, this.output = Be.w
      }
      for (;;) {
        const ee = Me.length - Be.b;
        if (ee < 3) {
          this.needed = 3;
          break
        }
        const Pe = Me[Be.b],
          fe = Pe >> 1 & 3;
        3 == fe && ge(2);
        const Ee = Pe >> 3 | Me[Be.b + 1] << 5 | Me[Be.b + 2] << 13;
        Ee > Be.m && ge(0), 0 == fe && Be.y + Ee > Be.u && ge(0);
        const Ne = 1 == fe ? 4 : 3 + Ee;
        if (ee < Ne) {
          this.needed = Ne;
          break
        }
        if (be(Me, Be, Be.w) || ge(5), Be.e = Be.y, (Be.y > Be.u || Be.l && Be.y != Be.u) && ge(0), Be.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Be.y;
      const fe = Me.subarray(Be.b);
      this.parts = fe.length ? [fe] : [], this.Gg = fe.length, Be.b = 0
    }
  }
  class ne {
    post;
    href = "";
    fK = null;
    given = 0;
    stopped = !1;
    constructor(ee) {
      this.post = ee
    }
    take(Me) {
      if (!this.stopped) try {
        this.answer(Me)
      } catch (Pe) {
        this.stop(Pe instanceof RangeError ? `out of memory decoding ${this.href}: ${ee(Pe)}` : `${this.href} did not decode: ${ee(Pe)}`)
      }
    }
    answer(ee) {
      if (null === this.fK) {
        const [Me, Pe] = ee;
        return this.href = Me, void(this.fK = new ve(Pe))
      }
      if (null === ee) return void this.stop(`${this.href} ended before its module did`);
      const Me = this.fK;
      Me.push(ee);
      const {
        output: Pe,
        decoded: Be
      } = Me;
      if (null !== Pe && Be > this.given) {
        const ee = Pe.slice(this.given, Be).buffer;
        this.given = Be, this.post(ee, [ee])
      }
      Me.done && this.stop(!0)
    }
    stop(ee) {
      this.stopped = !0, this.post(ee)
    }
  }
  const Ae = globalThis.WorkerGlobalScope;
  if (void 0 !== Ae && globalThis instanceof Ae) {
    const ee = globalThis,
      Me = new ne((function(Me) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ee.postMessage(Me, Pe)
      }));
    ee.addEventListener("message", (ee => {
      let {
        data: Pe
      } = ee;
      Me.take(Pe)
    }))
  }
})();