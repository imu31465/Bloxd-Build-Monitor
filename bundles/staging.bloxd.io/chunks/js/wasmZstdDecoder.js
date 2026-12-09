(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ee = __webpack_require__.u,
        Qe = __webpack_require__.e,
        je = {},
        le = {};
      __webpack_require__.u = function(Qe) {
        return ee(Qe) + (je.hasOwnProperty(Qe) ? "?" + je[Qe] : "")
      }, __webpack_require__.e = function(Me) {
        return Qe(Me).catch((function(Qe) {
          var ae = le.hasOwnProperty(Me) ? le[Me] : 4;
          if (ae < 1) {
            var Re = ee(Me);
            if (Qe.message = "Loading chunk " + Me + " failed after 4 retries.\n(" + Re + ")", Qe.request = Re, je[Me] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete le[Me]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Qe.code) {
              var ne = __webpack_require__.miniCssF(Me);
              Qe.message = Qe.message.replace("Loading chunk", "Loading CSS chunk").replace(Re, ne), Qe.request = ne, "function" === typeof reportError ? reportError(Qe) : console.error(Qe);
              var Ye = [];
              return __webpack_require__.f.j(Me, Ye), Promise.all(Ye)
            }
            throw Qe
          }
          return new Promise((function(ee) {
            var Qe = 4 - ae + 1;
            setTimeout((function() {
              var Qe = "cache-bust=" + Date.now();
              je[Me] = Qe, le[Me] = ae - 1, ee(__webpack_require__.e(Me))
            }), function(ee) {
              return 500 * Math.pow(2, ee)
            }(Qe))
          }))
        }))
      }
    }
  })();

  function ee(ee) {
    return ee instanceof Error ? ee.message : String(ee)
  }
  const Qe = ArrayBuffer,
    je = Uint8Array,
    le = Uint16Array,
    Me = Int16Array,
    ae = Int32Array,
    Re = (ee, Qe, le) => {
      if (je.prototype.slice) return je.prototype.slice.call(ee, Qe, le);
      (null == Qe || Qe < 0) && (Qe = 0), (null == le || le > ee.length) && (le = ee.length);
      const Me = new je(le - Qe);
      return Me.set(ee.subarray(Qe, le)), Me
    },
    ne = (ee, Qe, le, Me) => {
      if (je.prototype.fill) return je.prototype.fill.call(ee, Qe, le, Me);
      for ((null == le || le < 0) && (le = 0), (null == Me || Me > ee.length) && (Me = ee.length); le < Me; ++le) ee[le] = Qe;
      return ee
    },
    Ye = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    re = (ee, Qe, je) => {
      const le = new Error(Qe || Ye[ee]);
      if (le.code = ee, Error.captureStackTrace && Error.captureStackTrace(le, re), !je) throw le;
      return le
    },
    oe = (ee, Qe, je) => {
      let le = 0,
        Me = 0;
      for (; le < je; ++le) Me |= ee[Qe++] << (le << 3);
      return Me
    },
    Ke = (ee, Qe) => {
      const le = ee[0] | ee[1] << 8 | ee[2] << 16;
      if (3126568 == le && 253 == ee[3]) {
        const le = ee[4],
          Me = le >> 5 & 1,
          Re = le >> 2 & 1,
          ne = 3 & le,
          Ye = le >> 6;
        8 & le && re(0);
        let Ke = 6 - Me;
        const ie = 3 == ne ? 4 : ne,
          Ae = oe(ee, Ke, ie);
        Ke += ie;
        const we = Ye ? 1 << Ye : Me,
          fe = oe(ee, Ke, we) + (1 == Ye && 256);
        let Ne = fe;
        if (!Me) {
          const Qe = 1 << 10 + (ee[5] >> 3);
          Ne = Qe + (Qe >> 3) * (7 & ee[5])
        }
        Ne > 2145386496 && re(1);
        const Pe = new je((1 == Qe ? fe || Ne : Qe ? 0 : Ne) + 12);
        return Pe[0] = 1, Pe[4] = 4, Pe[8] = 8, {
          b: Ke + we,
          y: 0,
          l: 0,
          d: Ae,
          w: Qe && 1 != Qe ? Qe : Pe.subarray(12),
          e: Ne,
          o: new ae(Pe.buffer, 0, 3),
          u: fe,
          c: Re,
          m: Math.min(131072, Ne)
        }
      }
      if (25481893 == (le >> 4 | ee[3] << 20)) return 8 + (((Me = ee)[Re = 4] | Me[Re + 1] << 8 | Me[Re + 2] << 16 | Me[Re + 3] << 24) >>> 0);
      var Me, Re;
      re(0)
    },
    ie = ee => {
      let Qe = 0;
      for (; 1 << Qe <= ee; ++Qe);
      return Qe - 1
    },
    Ae = (ee, ae, Re) => {
      let ne = 4 + (ae << 3);
      const Ye = 5 + (15 & ee[ae]);
      Ye > Re && re(3);
      const oe = 1 << Ye;
      let Ke = oe,
        Ae = -1,
        we = -1,
        fe = -1,
        Ne = oe;
      const Pe = new Qe(512 + (oe << 2)),
        me = new Me(Pe, 0, 256),
        pe = new le(Pe, 0, 256),
        ce = new le(Pe, 512, oe),
        ve = 512 + (oe << 1),
        Se = new je(Pe, ve, oe),
        he = new je(Pe, ve + oe);
      for (; Ae < 255 && Ke > 0;) {
        const Qe = ie(Ke + 1),
          je = ne >> 3,
          le = (1 << Qe + 1) - 1;
        let Me = (ee[je] | ee[je + 1] << 8 | ee[je + 2] << 16) >> (7 & ne) & le;
        const ae = (1 << Qe) - 1,
          Re = le - Ke - 1,
          Ye = Me & ae;
        if (Ye < Re ? (ne += Qe, Me = Ye) : (ne += Qe + 1, Me > ae && (Me -= Re)), me[++Ae] = --Me, -1 == Me ? (Ke += Me, Se[--Ne] = Ae) : Ke -= Me, !Me)
          do {
            const Qe = ne >> 3;
            we = (ee[Qe] | ee[Qe + 1] << 8) >> (7 & ne) & 3, ne += 2, Ae += we
          } while (3 == we)
      }(Ae > 255 || Ke) && re(0);
      let Ge = 0;
      const Fe = (oe >> 1) + (oe >> 3) + 3,
        ge = oe - 1;
      for (let Qe = 0; Qe <= Ae; ++Qe) {
        const ee = me[Qe];
        if (ee < 1) pe[Qe] = -ee;
        else
          for (fe = 0; fe < ee; ++fe) {
            Se[Ge] = Qe;
            do {
              Ge = Ge + Fe & ge
            } while (Ge >= Ne)
          }
      }
      for (Ge && re(0), fe = 0; fe < oe; ++fe) {
        const ee = pe[Se[fe]]++,
          Qe = he[fe] = Ye - ie(ee);
        ce[fe] = (ee << Qe) - oe
      }
      return [ne + 7 >> 3, {
        b: Ye,
        s: Se,
        n: he,
        t: ce
      }]
    },
    we = Ae(new je([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    fe = Ae(new je([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Ne = Ae(new je([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Pe = (ee, Qe) => {
      const je = ee.length,
        le = new ae(je);
      for (let Me = 0; Me < je; ++Me) le[Me] = Qe, Qe += 1 << ee[Me];
      return le
    },
    me = new je(new ae([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    pe = Pe(me, 0),
    ce = new je(new ae([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    ve = Pe(ce, 3),
    Se = (ee, Qe, je) => {
      const le = ee.length,
        Me = Qe.length,
        ae = ee[le - 1],
        Re = (1 << je.b) - 1,
        ne = -je.b;
      ae || re(0);
      let Ye = 0,
        oe = je.b,
        Ke = (le << 3) - 8 + ie(ae) - oe,
        Ae = -1;
      for (; Ke > ne && Ae < Me;) {
        const le = Ke >> 3;
        Ye = (Ye << oe | (ee[le] | ee[le + 1] << 8 | ee[le + 2] << 16) >> (7 & Ke)) & Re, Qe[++Ae] = je.s[Ye], Ke -= oe = je.n[Ye]
      }
      Ke == ne && Ae + 1 == Me || re(0)
    },
    he = (ee, Qe, je) => {
      let le = 6;
      const Me = Qe.length + 3 >> 2,
        ae = Me << 1,
        Re = Me + ae;
      Se(ee.subarray(le, le += ee[0] | ee[1] << 8), Qe.subarray(0, Me), je), Se(ee.subarray(le, le += ee[2] | ee[3] << 8), Qe.subarray(Me, ae), je), Se(ee.subarray(le, le += ee[4] | ee[5] << 8), Qe.subarray(ae, Re), je), Se(ee.subarray(le), Qe.subarray(Re), je)
    },
    Ge = (ee, Qe, Me) => {
      let ae = Qe.b;
      const Ye = ee[ae],
        oe = Ye >> 1 & 3;
      Qe.l = 1 & Ye;
      const Ke = Ye >> 3 | ee[ae + 1] << 5 | ee[ae + 2] << 13,
        Pe = (ae += 3) + Ke;
      if (1 == oe) {
        if (ae >= ee.length) return;
        return Qe.b = ae + 1, Me ? (ne(Me, ee[ae], Qe.y, Qe.y += Ke), Me) : ne(new je(Ke), ee[ae])
      }
      if (!(Pe > ee.length)) {
        if (0 == oe) return Qe.b = Pe, Me ? (Me.set(ee.subarray(ae, Pe), Qe.y), Qe.y += Ke, Me) : Re(ee, ae, Pe);
        if (2 == oe) {
          const Ye = ee[ae],
            oe = 3 & Ye,
            Ke = Ye >> 2 & 3;
          let Ge = Ye >> 4,
            Fe = 0,
            ge = 0;
          oe < 2 ? 1 & Ke ? Ge |= ee[++ae] << 4 | (2 & Ke && ee[++ae] << 12) : Ge = Ye >> 3 : (ge = Ke, Ke < 2 ? (Ge |= (63 & ee[++ae]) << 4, Fe = ee[ae] >> 6 | ee[++ae] << 2) : 2 == Ke ? (Ge |= ee[++ae] << 4 | (3 & ee[++ae]) << 12, Fe = ee[ae] >> 2 | ee[++ae] << 6) : (Ge |= ee[++ae] << 4 | (63 & ee[++ae]) << 12, Fe = ee[ae] >> 6 | ee[++ae] << 2 | ee[++ae] << 10)), ++ae;
          let te = Me ? Me.subarray(Qe.y, Qe.y + Qe.m) : new je(Qe.m),
            Be = te.length - Ge;
          if (Be < 0 && re(0), 0 == oe) te.set(ee.subarray(ae, ae += Ge), Be);
          else if (1 == oe) ne(te, ee[ae++], Be);
          else {
            let Me = Qe.h;
            if (2 == oe) {
              const Re = ((ee, Qe) => {
                let Me = 0,
                  ae = -1;
                const Re = new je(292),
                  Ye = ee[Qe],
                  oe = Re.subarray(0, 256),
                  Ke = Re.subarray(256, 268),
                  we = new le(Re.buffer, 268);
                if (Ye < 128) {
                  const [je, le] = Ae(ee, Qe + 1, 6), Me = je << 3, Re = ee[Qe += Ye];
                  Re || re(0);
                  let ne = 0,
                    Ke = 0,
                    we = le.b,
                    fe = we,
                    Ne = (++Qe << 3) - 8 + ie(Re);
                  for (; ae > 254 && re(0), Ne -= we, !(Ne < Me);) {
                    let Qe = Ne >> 3;
                    if (ne += (ee[Qe] | ee[Qe + 1] << 8) >> (7 & Ne) & (1 << we) - 1, oe[++ae] = le.s[ne], Ne -= fe, Ne < Me) break;
                    Qe = Ne >> 3, Ke += (ee[Qe] | ee[Qe + 1] << 8) >> (7 & Ne) & (1 << fe) - 1, oe[++ae] = le.s[Ke], we = le.n[ne], ne = le.t[ne], fe = le.n[Ke], Ke = le.t[Ke]
                  }++ae > 255 && re(0)
                } else {
                  for (ae = Ye - 127; Me < ae; Me += 2) {
                    const je = ee[++Qe];
                    oe[Me] = je >> 4, oe[Me + 1] = 15 & je
                  }++Qe
                }
                let fe = 0;
                for (Me = 0; Me < ae; ++Me) {
                  const ee = oe[Me];
                  ee > 11 && re(0), fe += ee && 1 << ee - 1
                }
                const Ne = ie(fe) + 1,
                  Pe = 1 << Ne,
                  me = Pe - fe;
                for (me & me - 1 && re(0), oe[ae++] = ie(me) + 1, Me = 0; Me < ae; ++Me) {
                  const ee = oe[Me];
                  ++Ke[oe[Me] = ee && Ne + 1 - ee]
                }
                const pe = new je(Pe << 1),
                  ce = pe.subarray(0, Pe),
                  ve = pe.subarray(Pe);
                for (we[Ne] = 0, Me = Ne; Me > 0; --Me) {
                  const ee = we[Me];
                  ne(ve, Me, ee, we[Me - 1] = ee + Ke[Me] * (1 << Ne - Me))
                }
                for (we[0] != Pe && re(0), Me = 0; Me < ae; ++Me) {
                  const ee = oe[Me];
                  if (ee) {
                    const Qe = we[ee];
                    ne(ce, Me, Qe, we[ee] = Qe + (1 << Ne - ee))
                  }
                }
                return [Qe, {
                  n: ve,
                  b: Ne,
                  s: ce
                }]
              })(ee, ae);
              Fe += ae - (ae = Re[0]), Qe.h = Me = Re[1]
            } else Me || re(0);
            (ge ? he : Se)(ee.subarray(ae, ae += Fe), te.subarray(Be), Me)
          }
          let ze = ee[ae++];
          if (ze) {
            255 == ze ? ze = 32512 + (ee[ae++] | ee[ae++] << 8) : ze > 127 && (ze = ze - 128 << 8 | ee[ae++]);
            const ne = ee[ae++];
            3 & ne && re(0);
            const Ye = [fe, Ne, we];
            for (let Me = 2; Me > -1; --Me) {
              const Re = ne >> 2 + (Me << 1) & 3;
              if (1 == Re) {
                const Qe = new je([0, 0, ee[ae++]]);
                Ye[Me] = {
                  s: Qe.subarray(2, 3),
                  n: Qe.subarray(0, 1),
                  t: new le(Qe.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Re ? [ae, Ye[Me]] = Ae(ee, ae, 9 - (1 & Me)) : 3 == Re && (Qe.t || re(0), Ye[Me] = Qe.t[Me])
            }
            const [oe, Ke, Se] = Qe.t = Ye, he = ee[Pe - 1];
            he || re(0);
            let Ge = (Pe << 3) - 8 + ie(he) - Se.b,
              Fe = Ge >> 3,
              ge = 0,
              Le = (ee[Fe] | ee[Fe + 1] << 8) >> (7 & Ge) & (1 << Se.b) - 1;
            Fe = (Ge -= Ke.b) >> 3;
            let Te = (ee[Fe] | ee[Fe + 1] << 8) >> (7 & Ge) & (1 << Ke.b) - 1;
            Fe = (Ge -= oe.b) >> 3;
            let Ue = (ee[Fe] | ee[Fe + 1] << 8) >> (7 & Ge) & (1 << oe.b) - 1;
            for (++ze; --ze;) {
              const je = Se.s[Le],
                le = Se.n[Le],
                Me = oe.s[Ue],
                ae = oe.n[Ue],
                Re = Ke.s[Te],
                ne = Ke.n[Te];
              Fe = (Ge -= Re) >> 3;
              const Ye = 1 << Re;
              let ie = Ye + ((ee[Fe] | ee[Fe + 1] << 8 | ee[Fe + 2] << 16 | ee[Fe + 3] << 24) >>> (7 & Ge) & Ye - 1);
              Fe = (Ge -= ce[Me]) >> 3;
              let Ae = ve[Me] + ((ee[Fe] | ee[Fe + 1] << 8 | ee[Fe + 2] << 16) >> (7 & Ge) & (1 << ce[Me]) - 1);
              Fe = (Ge -= me[je]) >> 3;
              const we = pe[je] + ((ee[Fe] | ee[Fe + 1] << 8 | ee[Fe + 2] << 16) >> (7 & Ge) & (1 << me[je]) - 1);
              if ((Ge < 0 || Be + we > te.length || ge + we + Ae > te.length) && re(0), Fe = (Ge -= le) >> 3, Le = Se.t[Le] + ((ee[Fe] | ee[Fe + 1] << 8) >> (7 & Ge) & (1 << le) - 1), Fe = (Ge -= ae) >> 3, Ue = oe.t[Ue] + ((ee[Fe] | ee[Fe + 1] << 8) >> (7 & Ge) & (1 << ae) - 1), Fe = (Ge -= ne) >> 3, Te = Ke.t[Te] + ((ee[Fe] | ee[Fe + 1] << 8) >> (7 & Ge) & (1 << ne) - 1), ie > 3) Qe.o[2] = Qe.o[1], Qe.o[1] = Qe.o[0], Qe.o[0] = ie -= 3;
              else {
                const ee = ie - (0 != we);
                ee ? (ie = 3 == ee ? Qe.o[0] - 1 : Qe.o[ee], ee > 1 && (Qe.o[2] = Qe.o[1]), Qe.o[1] = Qe.o[0], Qe.o[0] = ie) : ie = Qe.o[0]
              }
              for (let ee = 0; ee < we; ++ee) te[ge + ee] = te[Be + ee];
              ge += we, Be += we;
              let fe = ge - ie;
              if (fe < 0) {
                let ee = -fe;
                const je = Qe.e + fe;
                je < 0 && re(4), ee > Ae && (ee = Ae);
                for (let le = 0; le < ee; ++le) te[ge + le] = Qe.w[je + le];
                ge += ee, Ae -= ee, fe = 0
              }
              for (let ee = 0; ee < Ae; ++ee) te[ge + ee] = te[fe + ee];
              ge += Ae
            }
            if (ge != Be)
              for (; Be < te.length;) te[ge++] = te[Be++];
            else ge = te.length;
            Me ? Qe.y += ge : te = Re(te, 0, ge)
          } else if (Me) {
            if (Qe.y += Ge, Be)
              for (let ee = 0; ee < Ge; ++ee) te[ee] = te[Be + ee]
          } else Be && (te = Re(te, Be));
          return Qe.b = Pe, te
        }
        re(2)
      }
    };
  class Fe {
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
      const Qe = ((ee, Qe) => {
        if (1 == ee.length) return ee[0];
        const le = new je(Qe);
        for (let je = 0, Me = 0; je < ee.length; ++je) {
          const Qe = ee[je];
          le.set(Qe, Me), Me += Qe.length
        }
        return le
      })(this.parts, this.held);
      let le = this.st;
      if (!le) {
        const ee = Ke(Qe, new je(0));
        "number" != typeof ee && ee.u === this.size || re(0, `not a zstd frame of ${this.size} bytes`), le = this.st = Ke(Qe, 1), le.e = 0, this.output = le.w
      }
      for (;;) {
        const ee = Qe.length - le.b;
        if (ee < 3) {
          this.needed = 3;
          break
        }
        const je = Qe[le.b],
          Me = je >> 1 & 3;
        3 == Me && re(2);
        const ae = je >> 3 | Qe[le.b + 1] << 5 | Qe[le.b + 2] << 13;
        ae > le.m && re(0), 0 == Me && le.y + ae > le.u && re(0);
        const Re = 1 == Me ? 4 : 3 + ae;
        if (ee < Re) {
          this.needed = Re;
          break
        }
        if (Ge(Qe, le, le.w) || re(5), le.e = le.y, (le.y > le.u || le.l && le.y != le.u) && re(0), le.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = le.y;
      const Me = Qe.subarray(le.b);
      this.parts = Me.length ? [Me] : [], this.held = Me.length, le.b = 0
    }
  }
  class ge {
    post;
    href = "";
    vK = null;
    given = 0;
    stopped = !1;
    constructor(ee) {
      this.post = ee
    }
    take(Qe) {
      if (!this.stopped) try {
        this.answer(Qe)
      } catch (je) {
        this.stop(je instanceof RangeError ? `out of memory decoding ${this.href}: ${ee(je)}` : `${this.href} did not decode: ${ee(je)}`)
      }
    }
    answer(ee) {
      if (null === this.vK) {
        const [Qe, je] = ee;
        return this.href = Qe, void(this.vK = new Fe(je))
      }
      if (null === ee) return void this.stop(`${this.href} ended before its module did`);
      const Qe = this.vK;
      Qe.push(ee);
      const {
        output: je,
        decoded: le
      } = Qe;
      if (null !== je && le > this.given) {
        const ee = je.slice(this.given, le).buffer;
        this.given = le, this.post(ee, [ee])
      }
      Qe.done && this.stop(!0)
    }
    stop(ee) {
      this.stopped = !0, this.post(ee)
    }
  }
  const te = globalThis.WorkerGlobalScope;
  if (void 0 !== te && globalThis instanceof te) {
    const ee = globalThis,
      Qe = new ge((function(Qe) {
        let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ee.postMessage(Qe, je)
      }));
    ee.addEventListener("message", (ee => {
      let {
        data: je
      } = ee;
      Qe.take(je)
    }))
  }
})();