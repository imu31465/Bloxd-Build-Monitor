export const id = 246;
export const ids = [246];
export const modules = {
  37682: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt
    });
    var dt = bt(1246);

    function qt(tt) {
      const jt = /(\d*\.?\d+)px/.exec(tt);
      return jt ? Number(jt[1]) : null
    }

    function Kt(tt) {
      return tt.split(/[\s,]+/).pop()
    }
    let Wt = !1;
    const Dt = {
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
      drawText: function(tt, jt, dt, Dt, Qt, Ct) {
        if (Qt <= 0 || Ct <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: Jt,
          fontVariant: Vt,
          fontWeight: pt,
          fontSize: It,
          font: Tt
        } = this, nt = [Jt, Vt, pt, `${It}px`, Tt].filter(Boolean).join(" "), ot = [
          [pt, `${It}px`, Kt(Tt)].filter(Boolean).join(" "), `${It}px sans-serif`
        ], rt = tt.font, it = function(tt, jt, bt) {
          for (const dt of jt) {
            tt.font = dt;
            const jt = qt(tt.font),
              Wt = Kt(dt);
            if (null !== jt && Math.abs(jt - bt) <= .5 && tt.font.toLowerCase().includes(Wt.toLowerCase())) return dt
          }
          return null
        }(tt, [nt, ...ot], It);
        it !== nt && function(tt, jt, dt) {
          Wt || (Wt = !0, Promise.resolve().then((() => bt(1344))).then((bt => {
            let {
              zT: qt
            } = bt;
            qt(new Error("A canvas didn't take canvasTxt's font"), {
              font: tt,
              tJ: jt,
              drawnWith: null !== dt && void 0 !== dt ? dt : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(nt, rt, it);
        const Rt = qt(tt.font);
        if (null === it && null !== Rt && Rt > 0) {
          const bt = It / Rt;
          tt.save();
          try {
            return tt.scale(bt, bt), {
              height: this.drawLines(tt, jt, dt / bt, Dt / bt, Qt / bt, Ct / bt, Rt).height * bt
            }
          } finally {
            tt.restore()
          }
        }
        return this.drawLines(tt, jt, dt, Dt, Qt, Ct, It)
      },
      drawLines: function(tt, jt, bt, qt, Kt, Wt, Dt) {
        const Qt = bt + Kt,
          Ct = qt + Wt;
        let Jt, Vt = qt + Wt / 2 + Dt / 2;
        "right" === this.align ? (Jt = Qt, tt.textAlign = "right") : "left" === this.align ? (Jt = bt, tt.textAlign = "left") : (Jt = bt + Kt / 2, tt.textAlign = "center");
        for (const dt of jt) {
          tt.measureText(dt).width >= Kt && (jt = jt.replace(dt, ""))
        }
        jt = (0, dt.P)(jt);
        const pt = [],
          It = jt.split("\n"),
          Tt = this.justify ? tt.measureText("\u200a").width : 0;
        It.forEach((jt => {
          let bt = tt.measureText(jt).width;
          if (bt <= Kt) pt.push(jt);
          else {
            let dt = jt;
            const qt = Kt;
            let Wt, Dt, Qt;
            for (bt = tt.measureText(dt).width; bt > qt;) {
              for (Wt = 0, Dt = 0, Qt = ""; Dt < qt;) Wt++, Qt = dt.substr(0, Wt), Dt = tt.measureText(Qt).width;
              Wt--, Qt = Qt.substr(0, Wt);
              const jt = Wt;
              if (" " !== dt.substr(Wt, 1)) {
                for (;
                  " " !== dt.substr(Wt, 1) && 0 !== Wt;) Wt--;
                0 === Wt && (Wt = jt), Qt = dt.substr(0, Wt)
              }
              Qt = this.justify ? this.justifyLine(tt, Qt, Tt, "\u200a", Kt) : Qt, dt = dt.substr(Wt), bt = tt.measureText(dt).width, pt.push(Qt)
            }
            bt > 0 && pt.push(dt)
          }
        }));
        const nt = this.lineHeight ? this.lineHeight : this.getTextHeight(tt, jt),
          ot = nt * (pt.length - 1),
          rt = ot / 2;
        let it = qt;
        "top" === this.vAlign ? Vt = qt + Dt : "bottom" === this.vAlign ? (Vt = Ct - ot, it = Ct) : (it = qt + Wt / 2, Vt -= rt), pt.forEach((jt => {
          jt = jt.trim(), tt.fillText(jt, Jt, Vt), Vt += nt
        })), this.debug && (tt.lineWidth = 3, tt.strokeStyle = "#00909e", tt.strokeRect(bt, qt, Kt, Wt), tt.lineWidth = 2, tt.strokeStyle = "#f6d743", tt.beginPath(), tt.moveTo(Jt, qt), tt.lineTo(Jt, Ct), tt.stroke(), tt.strokeStyle = "#ff6363", tt.beginPath(), tt.moveTo(bt, it), tt.lineTo(Qt, it), tt.stroke());
        return {
          height: ot + nt
        }
      },
      getTextHeight: function(tt, jt) {
        const bt = tt.textBaseline;
        tt.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: dt
        } = tt.measureText(jt);
        return tt.textBaseline = bt, dt
      },
      justifyLine: function(tt, jt, bt, dt, qt) {
        const Kt = jt.trim(),
          Wt = tt.measureText(Kt).width,
          Dt = Kt.split(/\s+/).length - 1,
          Qt = Math.floor((qt - Wt) / bt);
        if (Dt <= 0 || Qt <= 0) return Kt;
        const Ct = Math.floor(Qt / Dt);
        let Jt = Qt - Dt * Ct,
          Vt = [];
        for (let pt = 0; pt < Ct; pt++) Vt.push(dt);
        Vt = Vt.join("");
        return Kt.replace(/\s+/g, (tt => {
          const jt = Jt > 0 ? Vt + dt : Vt;
          return Jt--, tt + jt
        }))
      }
    }
  },
  37695: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => nt,
      g: () => Tt,
      k: () => pt,
      m: () => Jt,
      o: () => Vt
    });
    var dt = bt(2957),
      qt = bt(348);
    const Kt = 1024,
      Wt = 1536,
      Dt = 2 * dt.m + 1,
      Qt = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Ct = 1.5;

    function Jt(tt, jt, bt) {
      if ("string" !== typeof tt) return jt;
      try {
        const bt = JSON.parse(tt);
        return bt && "object" === typeof bt ? bt : jt
      } catch (dt) {
        return void 0 !== bt && console.error(`Couldn't parse ${bt}`, dt), jt
      }
    }

    function Vt(tt) {
      return Jt(tt, null, "a leaderboard's rows")
    }

    function pt(tt, jt) {
      var bt, dt;
      return null !== jt && void 0 !== jt ? jt : {
        status: null !== (bt = tt.status) && void 0 !== bt ? bt : "loading",
        entries: null !== (dt = tt.entries) && void 0 !== dt ? dt : []
      }
    }

    function It(tt, jt) {
      return "number" === typeof tt && Number.isFinite(tt) && tt > 0 ? tt : jt
    }

    function Tt(tt, jt) {
      const bt = It(tt.size, 1);
      let dt = It(tt.width, It(2.5 * bt, 2.5)),
        qt = It(tt.height, It(3.75 * bt, 3.75));
      Number.isFinite(Kt * qt / dt) && Number.isFinite(Wt * dt / qt) || (dt = 2.5, qt = 3.75);
      const Dt = qt / dt,
        Qt = Math.max(1, Math.min(Kt, jt / Dt));
      return {
        width: dt,
        height: qt,
        layoutWidth: Math.max(Kt, Wt / Dt),
        layoutHeight: Math.max(Wt, Kt * Dt),
        pixelWidth: Math.round(Qt),
        pixelHeight: Math.round(Math.max(1, Math.min(jt, Qt * Dt)))
      }
    }

    function nt(tt, jt, bt, Wt, Jt, Vt) {
      tt.setTransform(1, 0, 0, 1, 0, 0), tt.fillStyle = qt.M.defaultNameTagBackground, tt.fillRect(0, 0, jt, bt), tt.scale(jt / Wt.layoutWidth, bt / Wt.layoutHeight), tt.translate((Wt.layoutWidth - Kt) / 2, 0),
        function(tt, jt, bt, Kt) {
          var Wt, Jt, Vt, pt;
          const {
            top: It,
            around: Tt,
            showPlayerText: nt,
            localPlayerDbId: it
          } = bt, {
            whiteUiText: Rt,
            grayUiText: zt,
            yellowUiText: lt
          } = qt.M;
          tt.textBaseline = "middle";
          const Bt = function(jt, bt, dt, qt, Kt, Wt) {
              let Dt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              tt.font = `bold ${qt}px 'Jetbrains Mono', monospace`, tt.fillStyle = Kt, tt.textAlign = Dt;
              let Qt = jt.replace(/[\r\n\t]/g, " ");
              if (tt.measureText(Qt).width > Wt) {
                for (; Qt.length > 0 && tt.measureText(`${Qt}\u2026`).width > Wt;) Qt = Qt.slice(0, -1);
                Qt += "\u2026"
              }
              tt.fillText(Qt, bt, dt)
            },
            Yt = jt => {
              tt.fillStyle = Rt, tt.globalAlpha = .15, tt.fillRect(24, jt, 976, 2), tt.globalAlpha = 1
            },
            Nt = null === it ? null : (0, qt.xc)(it),
            vt = tt => null !== Nt && tt.playerHash === Nt,
            Ot = ot(It.entries, dt.n),
            St = "ready" === It.status && Ot.length > 0,
            Mt = null === Tt ? [] : ot(Tt.entries, Dt),
            Ht = Ot.some(vt),
            ct = null === Tt ? null : function(tt) {
              const jt = tt;
              if (!jt || !Number.isFinite(jt.rank) || !Number.isFinite(jt.tied) || !Number.isFinite(jt.total)) return null;
              return jt
            }(Tt.standing),
            st = Mt.find(vt),
            mt = Ot.find(vt),
            et = null === ct || void 0 === st ? null : {
              value: st.value,
              rank: ct.rank
            },
            Ut = rt(Ot, void 0 === mt || mt.value === (null === et || void 0 === et ? void 0 : et.value) ? et : null),
            Gt = rt(Mt, et),
            xt = (tt, jt) => {
              const bt = tt.findIndex(vt);
              return bt >= 0 ? jt[bt] : null
            },
            ht = null !== (Wt = null !== (Jt = null === ct || void 0 === ct ? void 0 : ct.rank) && void 0 !== Jt ? Jt : xt(Mt, Gt)) && void 0 !== Wt ? Wt : xt(Ot, Ut);
          tt.font = "bold 34px 'Jetbrains Mono', monospace";
          const Zt = [...St ? Ut : [], ...Ht ? [] : Gt],
            Pt = Math.min(280, Math.max(0, ...Zt.map((jt => tt.measureText(Qt.format(jt)).width)))),
            ut = Pt <= 80,
            gt = ut ? 80 : 32 + Pt,
            Xt = ut ? 148 : gt + 28,
            Et = 660 - Xt;
          Bt(`TOP ${dt.n}  /  ALL TIME`, 24, 52, 28, zt, 976), Bt(nt ? String(null !== (Vt = jt.title) && void 0 !== Vt ? Vt : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Rt, 976), Bt("RANK", 32, 174, 28, zt, Xt - 40), Bt("PLAYER", Xt, 174, 28, zt, Et), Bt(nt ? String(null !== (pt = jt.scoreLabel) && void 0 !== pt ? pt : "Score").slice(0, 24) : "Score", 992, 174, 28, zt, 304, "right"), Yt(202);
          const Ft = (Kt - 232) / (dt.n + Ct + Dt),
            yt = 208 + dt.n * Ft,
            Lt = yt + Ct * Ft,
            kt = (jt, bt, dt, qt) => {
              const Kt = vt(jt);
              tt.fillStyle = Kt ? lt : Rt, tt.globalAlpha = Kt ? .15 : qt ? .035 : 0, tt.fillRect(24, dt - Ft / 2 + 1, 976, Ft - 2), tt.globalAlpha = 1;
              const Wt = Kt ? lt : Rt;
              Bt(Qt.format(bt), gt, dt, 34, Wt, ut ? 80 : Pt, ut ? "center" : "right"), Bt(nt ? String(jt.name).slice(0, 64) : "Player", Xt, dt, 34, Wt, Et);
              const Dt = Qt.format(jt.value);
              Bt(tt.measureText(Dt).width > 304 ? jt.value.toExponential(6) : Dt, 992, dt, 34, Wt, 304, "right")
            };
          if (St)
            for (const [dt, qt] of Ot.entries()) kt(qt, Ut[dt], 208 + (dt + .5) * Ft, dt % 2 === 0);
          else {
            const tt = "error" === It.status,
              jt = tt ? "Couldn't load leaderboard" : "ready" === It.status ? "No scores yet" : "Loading leaderboard\u2026",
              bt = tt ? "Trying again shortly" : "ready" === It.status ? "Be the first on the board!" : "Fetching the top players",
              dt = (208 + yt) / 2;
            Bt(jt, 512, dt - 28, 40, tt ? qt.M.redUiText : Rt, 960, "center"), Bt(bt, 512, dt + 27, 30, zt, 960, "center")
          }
          const ft = yt + Ct * Ft / 2;
          if (null === ht) Yt(ft);
          else {
            const jt = null === ct ? 0 : ct.tied - 1,
              bt = `YOUR RANK #${Qt.format(ht)}${null===ct?"":` of ${Qt.format(ct.total)}`}`;
            tt.font = "bold 36px 'Jetbrains Mono', monospace";
            const dt = Math.max(20, Math.min(36, Math.floor(34560 / tt.measureText(bt).width)));
            Bt(bt, 512, ft - (jt > 0 ? 15 : 0), dt, lt, 960, "center"), jt > 0 && Bt(`Tied with ${Qt.format(jt)} other${1===jt?"":"s"}`, 512, ft + 24, 24, zt, 960, "center")
          }
          if (null === Tt) return;
          const wt = Lt + Dt * Ft / 2;
          if (Ht) Bt(`You're in the top ${dt.n}!`, 512, wt, 40, lt, 960, "center");
          else if (0 === Mt.length) Bt("You're not on this board yet", 512, wt, 34, zt, 960, "center");
          else
            for (const [dt, qt] of Mt.entries()) kt(qt, Gt[dt], Lt + (dt + .5) * Ft, dt % 2 === 0)
        }(tt, Jt, Vt, Wt.layoutHeight)
    }

    function ot(tt, jt) {
      return Array.isArray(tt) ? tt.slice(0, jt).filter((tt => tt && Number.isFinite(tt.rank) && Number.isFinite(tt.value))) : []
    }

    function rt(tt, jt) {
      const bt = [];
      let dt = !1;
      return tt.forEach(((qt, Kt) => {
        if (null !== jt && qt.value === jt.value) return void bt.push(jt.rank);
        const Wt = Kt > 0 && qt.value === tt[Kt - 1].value;
        Wt || (dt = 0 === Kt && 1 !== qt.rank), bt.push(Wt && !dt ? bt[Kt - 1] : qt.rank)
      })), bt
    }
  },
  37620: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      i: () => Kt
    });
    const dt = 32;

    function qt(tt) {
      return Array.from(tt).length
    }

    function Kt(tt) {
      const jt = [""];
      let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        qt = "";
      const Kt = () => {
        jt.push(""), bt = 0, qt = ""
      };
      for (const Wt of tt.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Wt)) Kt();
        else if (/^\s+$/.test(Wt)) qt += Wt;
      else if (Wt.length > 0) {
        const tt = Array.from(Wt);
        bt > 0 && bt + qt.length + tt.length > dt && Kt(), jt[jt.length - 1] += qt, bt += qt.length, qt = "";
        for (const qt of tt) bt >= dt && Kt(), jt[jt.length - 1] += qt, bt++
      }
      return jt[jt.length - 1] += qt, jt
    }
  },
  37638: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Bt,
      g: () => St,
      k: () => Mt,
      n: () => Ht
    });
    var dt = bt(37641),
      qt = bt(7890),
      Kt = bt(7972),
      Wt = bt(37644),
      Dt = bt(37646),
      Qt = bt(37650),
      Ct = bt(8296),
      Jt = bt(8413),
      Vt = bt(37657),
      pt = bt(8615),
      It = bt(7752),
      Tt = bt(8865),
      nt = bt(37660),
      ot = bt(37666),
      rt = bt(8904),
      it = bt(37668),
      Rt = bt(37674),
      zt = bt(348);
    const lt = {
        redTeam: Kt.f,
        blueTeam: ot.i,
        greenTeam: Rt.e,
        yellowTeam: rt.f,
        cyanTeam: Qt.f,
        whiteTeam: It.faPlus,
        pinkTeam: Jt.e,
        grayTeam: Vt.f,
        blackTeam: nt.e,
        orangeTeam: it.f,
        lilacTeam: Wt.g,
        purpleTeam: pt.f,
        magentaTeam: Dt.g,
        brownTeam: dt.d,
        limeTeam: qt.faBolt,
        lightGrayTeam: Ct.i,
        lightBlueTeam: Tt.f
      },
      Bt = Object.fromEntries(Object.values(lt).map((tt => [Yt(tt), tt])));

    function Yt(tt) {
      return `team-${tt.iconName}`
    }
    const Nt = new Map;
    for (const [ct, st] of Object.entries(lt)) {
      const tt = Yt(st),
        jt = zt.M[ct];
      jt && Nt.set(jt.toLowerCase(), {
        icon: tt,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let vt = !1;
    const Ot = new Set;

    function St(tt) {
      if (tt !== vt) {
        vt = tt;
        for (const tt of Ot) tt()
      }
    }

    function Mt(tt) {
      var jt;
      return "string" === typeof tt && vt && null !== (jt = Nt.get(tt.toLowerCase())) && void 0 !== jt ? jt : null
    }

    function Ht(tt) {
      return Ot.add(tt), () => {
        Ot.delete(tt)
      }
    }
  },
  37689: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Kt,
      B: () => Jt,
      E: () => Vt,
      H: () => nt,
      K: () => ot,
      L: () => rt,
      N: () => Rt,
      c: () => qt,
      g: () => It,
      j: () => Wt,
      m: () => Tt,
      p: () => it,
      t: () => pt,
      x: () => zt
    });
    var dt = bt(2031);
    const qt = [{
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

    function Kt(tt) {
      return (0, dt.s)(tt.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Wt(tt, jt) {
      const {
        numLines: bt,
        charsPerLine: dt
      } = qt[jt];
      return lt(tt, bt, dt, !1)
    }
    const Dt = 7 / 8,
      Qt = .25,
      Ct = 8;

    function Jt(tt, jt) {
      return {
        width: Math.min(tt, Ct) - 2 * Qt,
        height: Math.min(jt, Ct) - 2 * Qt
      }
    }

    function Vt(tt, jt, bt) {
      const dt = Jt(tt, jt),
        {
          numLines: Kt,
          charsPerLine: Wt
        } = qt[bt];
      return {
        numLines: Math.max(1, Math.floor(Kt / Dt * dt.height)),
        charsPerLine: Math.max(1, Math.floor(Wt * dt.width))
      }
    }

    function pt(tt, jt, bt, dt) {
      const {
        numLines: qt,
        charsPerLine: Kt
      } = Vt(bt, dt, jt);
      return lt(tt, qt, Kt, !1)
    }
    const It = 32e3;

    function Tt(tt) {
      return tt.slice(0, It)
    }
    const nt = 512e3,
      ot = 64,
      rt = nt;

    function it(tt, jt) {
      const bt = Math.max(0, rt - jt),
        dt = Math.min(nt, bt);
      return tt.slice(0, dt)
    }
    const Rt = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      IC: {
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

    function zt(tt, jt) {
      const {
        numLines: bt,
        charsPerLine: dt
      } = Rt[jt];
      return lt(tt, bt, dt, !1)
    }

    function lt(tt, jt, bt, dt, qt) {
      (qt || dt) && (tt = tt.slice(0, null !== qt && void 0 !== qt ? qt : jt * bt));
      const Kt = tt.split("\n");
      if (Kt.length > jt && Kt.splice(jt, Kt.length - jt), !dt)
        for (let Wt = 0; Wt < Kt.length; Wt++) {
          const tt = Kt[Wt];
          tt.length > bt && (Kt[Wt] = tt.substring(0, bt), Kt.length < jt && Kt.splice(Wt + 1, 0, tt.substring(bt)))
        }
      return Kt.join("\n")
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);