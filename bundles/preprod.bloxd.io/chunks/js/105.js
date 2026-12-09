export const id = 105;
export const ids = [105];
export const modules = {
  39890: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut
    });
    var Lt = ht(417);

    function Rt(tt) {
      const pt = /(\d*\.?\d+)px/.exec(tt);
      return pt ? Number(pt[1]) : null
    }

    function At(tt) {
      return tt.split(/[\s,]+/).pop()
    }
    let bt = !1;
    const Ut = {
      debug: !1,
      align: "center",
      vAlign: "middle",
      fontSize: 14,
      fontWeight: "",
      fontStyle: "",
      fontVariant: "",
      font: "Arial",
      lineHeight: null,
      justify: !1,
      drawText: function(tt, pt, Lt, Ut, Gt, et) {
        if (Gt <= 0 || et <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: kt,
          fontVariant: mt,
          fontWeight: Tt,
          fontSize: Ot,
          font: rt
        } = this, ft = [kt, mt, Tt, `${Ot}px`, rt].filter(Boolean).join(" "), Kt = [
          [Tt, `${Ot}px`, At(rt)].filter(Boolean).join(" "), `${Ot}px sans-serif`
        ], it = tt.font, qt = function(tt, pt, ht) {
          for (const Lt of pt) {
            tt.font = Lt;
            const pt = Rt(tt.font),
              bt = At(Lt);
            if (null !== pt && Math.abs(pt - ht) <= .5 && tt.font.toLowerCase().includes(bt.toLowerCase())) return Lt
          }
          return null
        }(tt, [ft, ...Kt], Ot);
        qt !== ft && function(tt, pt, Lt) {
          bt || (bt = !0, Promise.resolve().then((() => ht(1532))).then((ht => {
            let {
              Nf: Rt
            } = ht;
            Rt(new Error("A canvas didn't take canvasTxt's font"), {
              font: tt,
              km: pt,
              drawnWith: null !== Lt && void 0 !== Lt ? Lt : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(ft, it, qt);
        const ot = Rt(tt.font);
        if (null === qt && null !== ot && ot > 0) {
          const ht = Ot / ot;
          tt.save();
          try {
            return tt.scale(ht, ht), {
              height: this.drawLines(tt, pt, Lt / ht, Ut / ht, Gt / ht, et / ht, ot).height * ht
            }
          } finally {
            tt.restore()
          }
        }
        return this.drawLines(tt, pt, Lt, Ut, Gt, et, Ot)
      },
      drawLines: function(tt, pt, ht, Rt, At, bt, Ut) {
        const Gt = ht + At,
          et = Rt + bt;
        let kt, mt = Rt + bt / 2 + Ut / 2;
        "right" === this.align ? (kt = Gt, tt.textAlign = "right") : "left" === this.align ? (kt = ht, tt.textAlign = "left") : (kt = ht + At / 2, tt.textAlign = "center");
        for (const Lt of pt) {
          tt.measureText(Lt).width >= At && (pt = pt.replace(Lt, ""))
        }
        pt = (0, Lt.R)(pt);
        const Tt = [],
          Ot = pt.split("\n"),
          rt = this.justify ? tt.measureText("\u200a").width : 0;
        Ot.forEach((pt => {
          let ht = tt.measureText(pt).width;
          if (ht <= At) Tt.push(pt);
          else {
            let Lt = pt;
            const Rt = At;
            let bt, Ut, Gt;
            for (ht = tt.measureText(Lt).width; ht > Rt;) {
              for (bt = 0, Ut = 0, Gt = ""; Ut < Rt;) bt++, Gt = Lt.substr(0, bt), Ut = tt.measureText(Gt).width;
              bt--, Gt = Gt.substr(0, bt);
              const pt = bt;
              if (" " !== Lt.substr(bt, 1)) {
                for (;
                  " " !== Lt.substr(bt, 1) && 0 !== bt;) bt--;
                0 === bt && (bt = pt), Gt = Lt.substr(0, bt)
              }
              Gt = this.justify ? this.justifyLine(tt, Gt, rt, "\u200a", At) : Gt, Lt = Lt.substr(bt), ht = tt.measureText(Lt).width, Tt.push(Gt)
            }
            ht > 0 && Tt.push(Lt)
          }
        }));
        const ft = this.lineHeight ? this.lineHeight : this.getTextHeight(tt, pt),
          Kt = ft * (Tt.length - 1),
          it = Kt / 2;
        let qt = Rt;
        "top" === this.vAlign ? mt = Rt + Ut : "bottom" === this.vAlign ? (mt = et - Kt, qt = et) : (qt = Rt + bt / 2, mt -= it), Tt.forEach((pt => {
          pt = pt.trim(), tt.fillText(pt, kt, mt), mt += ft
        })), this.debug && (tt.lineWidth = 3, tt.strokeStyle = "#00909e", tt.strokeRect(ht, Rt, At, bt), tt.lineWidth = 2, tt.strokeStyle = "#f6d743", tt.beginPath(), tt.moveTo(kt, Rt), tt.lineTo(kt, et), tt.stroke(), tt.strokeStyle = "#ff6363", tt.beginPath(), tt.moveTo(ht, qt), tt.lineTo(Gt, qt), tt.stroke());
        return {
          height: Kt + ft
        }
      },
      getTextHeight: function(tt, pt) {
        const ht = tt.textBaseline;
        tt.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: Lt
        } = tt.measureText(pt);
        return tt.textBaseline = ht, Lt
      },
      justifyLine: function(tt, pt, ht, Lt, Rt) {
        const At = pt.trim(),
          bt = tt.measureText(At).width,
          Ut = At.split(/\s+/).length - 1,
          Gt = Math.floor((Rt - bt) / ht);
        if (Ut <= 0 || Gt <= 0) return At;
        const et = Math.floor(Gt / Ut);
        let kt = Gt - Ut * et,
          mt = [];
        for (let Tt = 0; Tt < et; Tt++) mt.push(Lt);
        mt = mt.join("");
        return At.replace(/\s+/g, (tt => {
          const pt = kt > 0 ? mt + Lt : mt;
          return kt--, tt + pt
        }))
      }
    }
  },
  7054: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => ft,
      c: () => rt,
      d: () => Tt,
      h: () => kt,
      l: () => mt
    });
    var Lt = ht(3658),
      Rt = ht(432);
    const At = 1024,
      bt = 1536,
      Ut = 2 * Lt.m + 1,
      Gt = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      et = 1.5;

    function kt(tt, pt, ht) {
      if ("string" !== typeof tt) return pt;
      try {
        const ht = JSON.parse(tt);
        return ht && "object" === typeof ht ? ht : pt
      } catch (Lt) {
        return void 0 !== ht && console.error(`Couldn't parse ${ht}`, Lt), pt
      }
    }

    function mt(tt) {
      return kt(tt, null, "a leaderboard's rows")
    }

    function Tt(tt, pt) {
      var ht, Lt;
      return null !== pt && void 0 !== pt ? pt : {
        status: null !== (ht = tt.status) && void 0 !== ht ? ht : "loading",
        entries: null !== (Lt = tt.entries) && void 0 !== Lt ? Lt : []
      }
    }

    function Ot(tt, pt) {
      return "number" === typeof tt && Number.isFinite(tt) && tt > 0 ? tt : pt
    }

    function rt(tt, pt) {
      const ht = Ot(tt.size, 1);
      let Lt = Ot(tt.width, Ot(2.5 * ht, 2.5)),
        Rt = Ot(tt.height, Ot(3.75 * ht, 3.75));
      Number.isFinite(At * Rt / Lt) && Number.isFinite(bt * Lt / Rt) || (Lt = 2.5, Rt = 3.75);
      const Ut = Rt / Lt,
        Gt = Math.max(1, Math.min(At, pt / Ut));
      return {
        width: Lt,
        height: Rt,
        layoutWidth: Math.max(At, bt / Ut),
        layoutHeight: Math.max(bt, At * Ut),
        pixelWidth: Math.round(Gt),
        pixelHeight: Math.round(Math.max(1, Math.min(pt, Gt * Ut)))
      }
    }

    function ft(tt, pt, ht, bt, kt, mt) {
      tt.setTransform(1, 0, 0, 1, 0, 0), tt.fillStyle = Rt.I.defaultNameTagBackground, tt.fillRect(0, 0, pt, ht), tt.scale(pt / bt.layoutWidth, ht / bt.layoutHeight), tt.translate((bt.layoutWidth - At) / 2, 0),
        function(tt, pt, ht, At) {
          var bt, kt, mt, Tt;
          const {
            top: Ot,
            around: rt,
            showPlayerText: ft,
            localPlayerDbId: qt
          } = ht, {
            whiteUiText: ot,
            grayUiText: It,
            yellowUiText: Qt
          } = Rt.I;
          tt.textBaseline = "middle";
          const Yt = function(pt, ht, Lt, Rt, At, bt) {
              let Ut = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              tt.font = `bold ${Rt}px 'Jetbrains Mono', monospace`, tt.fillStyle = At, tt.textAlign = Ut;
              let Gt = pt.replace(/[\r\n\t]/g, " ");
              if (tt.measureText(Gt).width > bt) {
                for (; Gt.length > 0 && tt.measureText(`${Gt}\u2026`).width > bt;) Gt = Gt.slice(0, -1);
                Gt += "\u2026"
              }
              tt.fillText(Gt, ht, Lt)
            },
            Bt = pt => {
              tt.fillStyle = ot, tt.globalAlpha = .15, tt.fillRect(24, pt, 976, 2), tt.globalAlpha = 1
            },
            Dt = null === qt ? null : (0, Rt.zc)(qt),
            Mt = tt => null !== Dt && tt.playerHash === Dt,
            Ct = Kt(Ot.entries, Lt.p),
            jt = "ready" === Ot.status && Ct.length > 0,
            lt = null === rt ? [] : Kt(rt.entries, Ut),
            Xt = Ct.some(Mt),
            st = null === rt ? null : function(tt) {
              const pt = tt;
              if (!pt || !Number.isFinite(pt.rank) || !Number.isFinite(pt.tied) || !Number.isFinite(pt.total)) return null;
              return pt
            }(rt.standing),
            dt = lt.find(Mt),
            Wt = Ct.find(Mt),
            ut = null === st || void 0 === dt ? null : {
              value: dt.value,
              rank: st.rank
            },
            Pt = it(Ct, void 0 === Wt || Wt.value === (null === ut || void 0 === ut ? void 0 : ut.value) ? ut : null),
            gt = it(lt, ut),
            Ft = (tt, pt) => {
              const ht = tt.findIndex(Mt);
              return ht >= 0 ? pt[ht] : null
            },
            nt = null !== (bt = null !== (kt = null === st || void 0 === st ? void 0 : st.rank) && void 0 !== kt ? kt : Ft(lt, gt)) && void 0 !== bt ? bt : Ft(Ct, Pt);
          tt.font = "bold 34px 'Jetbrains Mono', monospace";
          const vt = [...jt ? Pt : [], ...Xt ? [] : gt],
            Zt = Math.min(280, Math.max(0, ...vt.map((pt => tt.measureText(Gt.format(pt)).width)))),
            yt = Zt <= 80,
            Nt = yt ? 80 : 32 + Zt,
            wt = yt ? 148 : Nt + 28,
            xt = 660 - wt;
          Yt(`TOP ${Lt.p}  /  ALL TIME`, 24, 52, 28, It, 976), Yt(ft ? String(null !== (mt = pt.title) && void 0 !== mt ? mt : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, ot, 976), Yt("RANK", 32, 174, 28, It, wt - 40), Yt("PLAYER", wt, 174, 28, It, xt), Yt(ft ? String(null !== (Tt = pt.scoreLabel) && void 0 !== Tt ? Tt : "Score").slice(0, 24) : "Score", 992, 174, 28, It, 304, "right"), Bt(202);
          const Ht = (At - 232) / (Lt.p + et + Ut),
            Vt = 208 + Lt.p * Ht,
            ct = Vt + et * Ht,
            zt = (pt, ht, Lt, Rt) => {
              const At = Mt(pt);
              tt.fillStyle = At ? Qt : ot, tt.globalAlpha = At ? .15 : Rt ? .035 : 0, tt.fillRect(24, Lt - Ht / 2 + 1, 976, Ht - 2), tt.globalAlpha = 1;
              const bt = At ? Qt : ot;
              Yt(Gt.format(ht), Nt, Lt, 34, bt, yt ? 80 : Zt, yt ? "center" : "right"), Yt(ft ? String(pt.name).slice(0, 64) : "Player", wt, Lt, 34, bt, xt);
              const Ut = Gt.format(pt.value);
              Yt(tt.measureText(Ut).width > 304 ? pt.value.toExponential(6) : Ut, 992, Lt, 34, bt, 304, "right")
            };
          if (jt)
            for (const [Lt, Rt] of Ct.entries()) zt(Rt, Pt[Lt], 208 + (Lt + .5) * Ht, Lt % 2 === 0);
          else {
            const tt = "error" === Ot.status,
              pt = tt ? "Couldn't load leaderboard" : "ready" === Ot.status ? "No scores yet" : "Loading leaderboard\u2026",
              ht = tt ? "Trying again shortly" : "ready" === Ot.status ? "Be the first on the board!" : "Fetching the top players",
              Lt = (208 + Vt) / 2;
            Yt(pt, 512, Lt - 28, 40, tt ? Rt.I.redUiText : ot, 960, "center"), Yt(ht, 512, Lt + 27, 30, It, 960, "center")
          }
          const Et = Vt + et * Ht / 2;
          if (null === nt) Bt(Et);
          else {
            const pt = null === st ? 0 : st.tied - 1,
              ht = `YOUR RANK #${Gt.format(nt)}${null===st?"":` of ${Gt.format(st.total)}`}`;
            tt.font = "bold 36px 'Jetbrains Mono', monospace";
            const Lt = Math.max(20, Math.min(36, Math.floor(34560 / tt.measureText(ht).width)));
            Yt(ht, 512, Et - (pt > 0 ? 15 : 0), Lt, Qt, 960, "center"), pt > 0 && Yt(`Tied with ${Gt.format(pt)} other${1===pt?"":"s"}`, 512, Et + 24, 24, It, 960, "center")
          }
          if (null === rt) return;
          const St = ct + Ut * Ht / 2;
          if (Xt) Yt(`You're in the top ${Lt.p}!`, 512, St, 40, Qt, 960, "center");
          else if (0 === lt.length) Yt("You're not on this board yet", 512, St, 34, It, 960, "center");
          else
            for (const [Lt, Rt] of lt.entries()) zt(Rt, gt[Lt], ct + (Lt + .5) * Ht, Lt % 2 === 0)
        }(tt, kt, mt, bt.layoutHeight)
    }

    function Kt(tt, pt) {
      return Array.isArray(tt) ? tt.slice(0, pt).filter((tt => tt && Number.isFinite(tt.rank) && Number.isFinite(tt.value))) : []
    }

    function it(tt, pt) {
      const ht = [];
      let Lt = !1;
      return tt.forEach(((Rt, At) => {
        if (null !== pt && Rt.value === pt.value) return void ht.push(pt.rank);
        const bt = At > 0 && Rt.value === tt[At - 1].value;
        bt || (Lt = 0 === At && 1 !== Rt.rank), ht.push(bt && !Lt ? ht[At - 1] : Rt.rank)
      })), ht
    }
  },
  39812: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      d: () => At
    });
    const Lt = 32;

    function Rt(tt) {
      return Array.from(tt).length
    }

    function At(tt) {
      const pt = [""];
      let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Rt = "";
      const At = () => {
        pt.push(""), ht = 0, Rt = ""
      };
      for (const bt of tt.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(bt)) At();
        else if (/^\s+$/.test(bt)) Rt += bt;
      else if (bt.length > 0) {
        const tt = Array.from(bt);
        ht > 0 && ht + Rt.length + tt.length > Lt && At(), pt[pt.length - 1] += Rt, ht += Rt.length, Rt = "";
        for (const Rt of tt) ht >= Lt && At(), pt[pt.length - 1] += Rt, ht++
      }
      return pt[pt.length - 1] += Rt, pt
    }
  },
  39899: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => ft,
      B: () => Kt,
      C: () => it,
      G: () => ot,
      b: () => Rt,
      e: () => Ot,
      f: () => bt,
      i: () => rt,
      m: () => qt,
      q: () => Tt,
      s: () => It,
      u: () => At,
      v: () => kt,
      x: () => mt
    });
    var Lt = ht(2345);
    const Rt = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function At(tt) {
      return (0, Lt.o)(tt.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function bt(tt, pt) {
      const {
        numLines: ht,
        charsPerLine: Lt
      } = Rt[pt];
      return Qt(tt, ht, Lt, !1)
    }
    const Ut = 7 / 8,
      Gt = .25,
      et = 8;

    function kt(tt, pt) {
      return {
        width: Math.min(tt, et) - 2 * Gt,
        height: Math.min(pt, et) - 2 * Gt
      }
    }

    function mt(tt, pt, ht) {
      const Lt = kt(tt, pt),
        {
          numLines: At,
          charsPerLine: bt
        } = Rt[ht];
      return {
        numLines: Math.max(1, Math.floor(At / Ut * Lt.height)),
        charsPerLine: Math.max(1, Math.floor(bt * Lt.width))
      }
    }

    function Tt(tt, pt, ht, Lt) {
      const {
        numLines: Rt,
        charsPerLine: At
      } = mt(ht, Lt, pt);
      return Qt(tt, Rt, At, !1)
    }
    const Ot = 32e3;

    function rt(tt) {
      return tt.slice(0, Ot)
    }
    const ft = 512e3,
      Kt = 64,
      it = ft;

    function qt(tt, pt) {
      const ht = Math.max(0, it - pt),
        Lt = Math.min(ft, ht);
      return tt.slice(0, Lt)
    }
    const ot = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Qb: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function It(tt, pt) {
      const {
        numLines: ht,
        charsPerLine: Lt
      } = ot[pt];
      return Qt(tt, ht, Lt, !1)
    }

    function Qt(tt, pt, ht, Lt, Rt) {
      (Rt || Lt) && (tt = tt.slice(0, null !== Rt && void 0 !== Rt ? Rt : pt * ht));
      const At = tt.split("\n");
      if (At.length > pt && At.splice(pt, At.length - pt), !Lt)
        for (let bt = 0; bt < At.length; bt++) {
          const tt = At[bt];
          tt.length > ht && (At[bt] = tt.substring(0, ht), At.length < pt && At.splice(bt + 1, 0, tt.substring(ht)))
        }
      return At.join("\n")
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);