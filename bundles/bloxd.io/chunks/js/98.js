export const id = 98;
export const ids = [98];
export const modules = {
  38526: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe
    });
    var Be = Pe(1394);

    function fe(ee) {
      const Me = /(\d*\.?\d+)px/.exec(ee);
      return Me ? Number(Me[1]) : null
    }

    function Ee(ee) {
      return ee.split(/[\s,]+/).pop()
    }
    let Ne = !1;
    const Qe = {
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
      drawText: function(ee, Me, Be, Qe, Fe, ge) {
        if (Fe <= 0 || ge <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: Ue,
          fontVariant: Ke,
          fontWeight: ke,
          fontSize: ie,
          font: de
        } = this, me = [Ue, Ke, ke, `${ie}px`, de].filter(Boolean).join(" "), Oe = [
          [ke, `${ie}px`, Ee(de)].filter(Boolean).join(" "), `${ie}px sans-serif`
        ], Re = ee.font, ue = function(ee, Me, Pe) {
          for (const Be of Me) {
            ee.font = Be;
            const Me = fe(ee.font),
              Ne = Ee(Be);
            if (null !== Me && Math.abs(Me - Pe) <= .5 && ee.font.toLowerCase().includes(Ne.toLowerCase())) return Be
          }
          return null
        }(ee, [me, ...Oe], ie);
        ue !== me && function(ee, Me, Be) {
          Ne || (Ne = !0, Promise.resolve().then((() => Pe(1478))).then((Pe => {
            let {
              ym: fe
            } = Pe;
            fe(new Error("A canvas didn't take canvasTxt's font"), {
              font: ee,
              hU: Me,
              drawnWith: null !== Be && void 0 !== Be ? Be : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(me, Re, ue);
        const Ze = fe(ee.font);
        if (null === ue && null !== Ze && Ze > 0) {
          const Pe = ie / Ze;
          ee.save();
          try {
            return ee.scale(Pe, Pe), {
              height: this.drawLines(ee, Me, Be / Pe, Qe / Pe, Fe / Pe, ge / Pe, Ze).height * Pe
            }
          } finally {
            ee.restore()
          }
        }
        return this.drawLines(ee, Me, Be, Qe, Fe, ge, ie)
      },
      drawLines: function(ee, Me, Pe, fe, Ee, Ne, Qe) {
        const Fe = Pe + Ee,
          ge = fe + Ne;
        let Ue, Ke = fe + Ne / 2 + Qe / 2;
        "right" === this.align ? (Ue = Fe, ee.textAlign = "right") : "left" === this.align ? (Ue = Pe, ee.textAlign = "left") : (Ue = Pe + Ee / 2, ee.textAlign = "center");
        for (const Be of Me) {
          ee.measureText(Be).width >= Ee && (Me = Me.replace(Be, ""))
        }
        Me = (0, Be.J)(Me);
        const ke = [],
          ie = Me.split("\n"),
          de = this.justify ? ee.measureText("\u200a").width : 0;
        ie.forEach((Me => {
          let Pe = ee.measureText(Me).width;
          if (Pe <= Ee) ke.push(Me);
          else {
            let Be = Me;
            const fe = Ee;
            let Ne, Qe, Fe;
            for (Pe = ee.measureText(Be).width; Pe > fe;) {
              for (Ne = 0, Qe = 0, Fe = ""; Qe < fe;) Ne++, Fe = Be.substr(0, Ne), Qe = ee.measureText(Fe).width;
              Ne--, Fe = Fe.substr(0, Ne);
              const Me = Ne;
              if (" " !== Be.substr(Ne, 1)) {
                for (;
                  " " !== Be.substr(Ne, 1) && 0 !== Ne;) Ne--;
                0 === Ne && (Ne = Me), Fe = Be.substr(0, Ne)
              }
              Fe = this.justify ? this.justifyLine(ee, Fe, de, "\u200a", Ee) : Fe, Be = Be.substr(Ne), Pe = ee.measureText(Be).width, ke.push(Fe)
            }
            Pe > 0 && ke.push(Be)
          }
        }));
        const me = this.lineHeight ? this.lineHeight : this.getTextHeight(ee, Me),
          Oe = me * (ke.length - 1),
          Re = Oe / 2;
        let ue = fe;
        "top" === this.vAlign ? Ke = fe + Qe : "bottom" === this.vAlign ? (Ke = ge - Oe, ue = ge) : (ue = fe + Ne / 2, Ke -= Re), ke.forEach((Me => {
          Me = Me.trim(), ee.fillText(Me, Ue, Ke), Ke += me
        })), this.debug && (ee.lineWidth = 3, ee.strokeStyle = "#00909e", ee.strokeRect(Pe, fe, Ee, Ne), ee.lineWidth = 2, ee.strokeStyle = "#f6d743", ee.beginPath(), ee.moveTo(Ue, fe), ee.lineTo(Ue, ge), ee.stroke(), ee.strokeStyle = "#ff6363", ee.beginPath(), ee.moveTo(Pe, ue), ee.lineTo(Fe, ue), ee.stroke());
        return {
          height: Oe + me
        }
      },
      getTextHeight: function(ee, Me) {
        const Pe = ee.textBaseline;
        ee.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: Be
        } = ee.measureText(Me);
        return ee.textBaseline = Pe, Be
      },
      justifyLine: function(ee, Me, Pe, Be, fe) {
        const Ee = Me.trim(),
          Ne = ee.measureText(Ee).width,
          Qe = Ee.split(/\s+/).length - 1,
          Fe = Math.floor((fe - Ne) / Pe);
        if (Qe <= 0 || Fe <= 0) return Ee;
        const ge = Math.floor(Fe / Qe);
        let Ue = Fe - Qe * ge,
          Ke = [];
        for (let ke = 0; ke < ge; ke++) Ke.push(Be);
        Ke = Ke.join("");
        return Ee.replace(/\s+/g, (ee => {
          const Me = Ue > 0 ? Ke + Be : Ke;
          return Ue--, ee + Me
        }))
      }
    }
  },
  5826: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => me,
      i: () => de,
      k: () => ke,
      m: () => Ue,
      q: () => Ke
    });
    var Be = Pe(3133),
      fe = Pe(349);
    const Ee = 1024,
      Ne = 1536,
      Qe = 2 * Be.o + 1,
      Fe = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      ge = 1.5;

    function Ue(ee, Me, Pe) {
      if ("string" !== typeof ee) return Me;
      try {
        const Pe = JSON.parse(ee);
        return Pe && "object" === typeof Pe ? Pe : Me
      } catch (Be) {
        return void 0 !== Pe && console.error(`Couldn't parse ${Pe}`, Be), Me
      }
    }

    function Ke(ee) {
      return Ue(ee, null, "a leaderboard's rows")
    }

    function ke(ee, Me) {
      var Pe, Be;
      return null !== Me && void 0 !== Me ? Me : {
        status: null !== (Pe = ee.status) && void 0 !== Pe ? Pe : "loading",
        entries: null !== (Be = ee.entries) && void 0 !== Be ? Be : []
      }
    }

    function ie(ee, Me) {
      return "number" === typeof ee && Number.isFinite(ee) && ee > 0 ? ee : Me
    }

    function de(ee, Me) {
      const Pe = ie(ee.size, 1);
      let Be = ie(ee.width, ie(2.5 * Pe, 2.5)),
        fe = ie(ee.height, ie(3.75 * Pe, 3.75));
      Number.isFinite(Ee * fe / Be) && Number.isFinite(Ne * Be / fe) || (Be = 2.5, fe = 3.75);
      const Qe = fe / Be,
        Fe = Math.max(1, Math.min(Ee, Me / Qe));
      return {
        width: Be,
        height: fe,
        layoutWidth: Math.max(Ee, Ne / Qe),
        layoutHeight: Math.max(Ne, Ee * Qe),
        pixelWidth: Math.round(Fe),
        pixelHeight: Math.round(Math.max(1, Math.min(Me, Fe * Qe)))
      }
    }

    function me(ee, Me, Pe, Ne, Ue, Ke) {
      ee.setTransform(1, 0, 0, 1, 0, 0), ee.fillStyle = fe.D.defaultNameTagBackground, ee.fillRect(0, 0, Me, Pe), ee.scale(Me / Ne.layoutWidth, Pe / Ne.layoutHeight), ee.translate((Ne.layoutWidth - Ee) / 2, 0),
        function(ee, Me, Pe, Ee) {
          var Ne, Ue, Ke, ke;
          const {
            top: ie,
            around: de,
            showPlayerText: me,
            localPlayerDbId: ue
          } = Pe, {
            whiteUiText: Ze,
            grayUiText: Se,
            yellowUiText: re
          } = fe.D;
          ee.textBaseline = "middle";
          const Ie = function(Me, Pe, Be, fe, Ee, Ne) {
              let Qe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ee.font = `bold ${fe}px 'Jetbrains Mono', monospace`, ee.fillStyle = Ee, ee.textAlign = Qe;
              let Fe = Me.replace(/[\r\n\t]/g, " ");
              if (ee.measureText(Fe).width > Ne) {
                for (; Fe.length > 0 && ee.measureText(`${Fe}\u2026`).width > Ne;) Fe = Fe.slice(0, -1);
                Fe += "\u2026"
              }
              ee.fillText(Fe, Pe, Be)
            },
            De = Me => {
              ee.fillStyle = Ze, ee.globalAlpha = .15, ee.fillRect(24, Me, 976, 2), ee.globalAlpha = 1
            },
            be = null === ue ? null : (0, fe.rc)(ue),
            ve = ee => null !== be && ee.playerHash === be,
            ne = Oe(ie.entries, Be.s),
            Ae = "ready" === ie.status && ne.length > 0,
            ae = null === de ? [] : Oe(de.entries, Qe),
            oe = ne.some(ve),
            we = null === de ? null : function(ee) {
              const Me = ee;
              if (!Me || !Number.isFinite(Me.rank) || !Number.isFinite(Me.tied) || !Number.isFinite(Me.total)) return null;
              return Me
            }(de.standing),
            Je = ae.find(ve),
            Xe = ne.find(ve),
            le = null === we || void 0 === Je ? null : {
              value: Je.value,
              rank: we.rank
            },
            Ge = Re(ne, void 0 === Xe || Xe.value === (null === le || void 0 === le ? void 0 : le.value) ? le : null),
            Ve = Re(ae, le),
            ye = (ee, Me) => {
              const Pe = ee.findIndex(ve);
              return Pe >= 0 ? Me[Pe] : null
            },
            Le = null !== (Ne = null !== (Ue = null === we || void 0 === we ? void 0 : we.rank) && void 0 !== Ue ? Ue : ye(ae, Ve)) && void 0 !== Ne ? Ne : ye(ne, Ge);
          ee.font = "bold 34px 'Jetbrains Mono', monospace";
          const Ce = [...Ae ? Ge : [], ...oe ? [] : Ve],
            We = Math.min(280, Math.max(0, ...Ce.map((Me => ee.measureText(Fe.format(Me)).width)))),
            Ye = We <= 80,
            Te = Ye ? 80 : 32 + We,
            xe = Ye ? 148 : Te + 28,
            He = 660 - xe;
          Ie(`TOP ${Be.s}  /  ALL TIME`, 24, 52, 28, Se, 976), Ie(me ? String(null !== (Ke = Me.title) && void 0 !== Ke ? Ke : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Ze, 976), Ie("RANK", 32, 174, 28, Se, xe - 40), Ie("PLAYER", xe, 174, 28, Se, He), Ie(me ? String(null !== (ke = Me.scoreLabel) && void 0 !== ke ? ke : "Score").slice(0, 24) : "Score", 992, 174, 28, Se, 304, "right"), De(202);
          const qe = (Ee - 232) / (Be.s + ge + Qe),
            ze = 208 + Be.s * qe,
            pe = ze + ge * qe,
            ce = (Me, Pe, Be, fe) => {
              const Ee = ve(Me);
              ee.fillStyle = Ee ? re : Ze, ee.globalAlpha = Ee ? .15 : fe ? .035 : 0, ee.fillRect(24, Be - qe / 2 + 1, 976, qe - 2), ee.globalAlpha = 1;
              const Ne = Ee ? re : Ze;
              Ie(Fe.format(Pe), Te, Be, 34, Ne, Ye ? 80 : We, Ye ? "center" : "right"), Ie(me ? String(Me.name).slice(0, 64) : "Player", xe, Be, 34, Ne, He);
              const Qe = Fe.format(Me.value);
              Ie(ee.measureText(Qe).width > 304 ? Me.value.toExponential(6) : Qe, 992, Be, 34, Ne, 304, "right")
            };
          if (Ae)
            for (const [Be, fe] of ne.entries()) ce(fe, Ge[Be], 208 + (Be + .5) * qe, Be % 2 === 0);
          else {
            const ee = "error" === ie.status,
              Me = ee ? "Couldn't load leaderboard" : "ready" === ie.status ? "No scores yet" : "Loading leaderboard\u2026",
              Pe = ee ? "Trying again shortly" : "ready" === ie.status ? "Be the first on the board!" : "Fetching the top players",
              Be = (208 + ze) / 2;
            Ie(Me, 512, Be - 28, 40, ee ? fe.D.redUiText : Ze, 960, "center"), Ie(Pe, 512, Be + 27, 30, Se, 960, "center")
          }
          const je = ze + ge * qe / 2;
          if (null === Le) De(je);
          else {
            const Me = null === we ? 0 : we.tied - 1,
              Pe = `YOUR RANK #${Fe.format(Le)}${null===we?"":` of ${Fe.format(we.total)}`}`;
            ee.font = "bold 36px 'Jetbrains Mono', monospace";
            const Be = Math.max(20, Math.min(36, Math.floor(34560 / ee.measureText(Pe).width)));
            Ie(Pe, 512, je - (Me > 0 ? 15 : 0), Be, re, 960, "center"), Me > 0 && Ie(`Tied with ${Fe.format(Me)} other${1===Me?"":"s"}`, 512, je + 24, 24, Se, 960, "center")
          }
          if (null === de) return;
          const se = pe + Qe * qe / 2;
          if (oe) Ie(`You're in the top ${Be.s}!`, 512, se, 40, re, 960, "center");
          else if (0 === ae.length) Ie("You're not on this board yet", 512, se, 34, Se, 960, "center");
          else
            for (const [Be, fe] of ae.entries()) ce(fe, Ve[Be], pe + (Be + .5) * qe, Be % 2 === 0)
        }(ee, Ue, Ke, Ne.layoutHeight)
    }

    function Oe(ee, Me) {
      return Array.isArray(ee) ? ee.slice(0, Me).filter((ee => ee && Number.isFinite(ee.rank) && Number.isFinite(ee.value))) : []
    }

    function Re(ee, Me) {
      const Pe = [];
      let Be = !1;
      return ee.forEach(((fe, Ee) => {
        if (null !== Me && fe.value === Me.value) return void Pe.push(Me.rank);
        const Ne = Ee > 0 && fe.value === ee[Ee - 1].value;
        Ne || (Be = 0 === Ee && 1 !== fe.rank), Pe.push(Ne && !Be ? Pe[Ee - 1] : fe.rank)
      })), Pe
    }
  },
  38436: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe,
      g: () => Ee
    });
    const Be = 32;

    function fe(ee) {
      return Array.from(ee).length
    }

    function Ee(ee) {
      const Me = [""];
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        fe = "";
      const Ee = () => {
        Me.push(""), Pe = 0, fe = ""
      };
      for (const Ne of ee.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Ne)) Ee();
        else if (/^\s+$/.test(Ne)) fe += Ne;
      else if (Ne.length > 0) {
        const ee = Array.from(Ne);
        Pe > 0 && Pe + fe.length + ee.length > Be && Ee(), Me[Me.length - 1] += fe, Pe += fe.length, fe = "";
        for (const fe of ee) Pe >= Be && Ee(), Me[Me.length - 1] += fe, Pe++
      }
      return Me[Me.length - 1] += fe, Me
    }
  },
  38461: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ie,
      c: () => Ae,
      f: () => ae,
      i: () => oe
    });
    var Be = Pe(38468),
      fe = Pe(8119),
      Ee = Pe(8219),
      Ne = Pe(38476),
      Qe = Pe(38481),
      Fe = Pe(38488),
      ge = Pe(8546),
      Ue = Pe(8685),
      Ke = Pe(38495),
      ke = Pe(8900),
      ie = Pe(7970),
      de = Pe(9159),
      me = Pe(38504),
      Oe = Pe(38508),
      Re = Pe(9197),
      ue = Pe(38514),
      Ze = Pe(38520),
      Se = Pe(349);
    const re = {
        redTeam: Ee.e,
        blueTeam: Oe.h,
        greenTeam: Ze.e,
        yellowTeam: Re.f,
        cyanTeam: Fe.d,
        whiteTeam: ie.faPlus,
        pinkTeam: Ue.g,
        grayTeam: Ke.c,
        blackTeam: me.f,
        orangeTeam: ue.f,
        lilacTeam: Ne.f,
        purpleTeam: ke.f,
        magentaTeam: Qe.h,
        brownTeam: Be.f,
        limeTeam: fe.faBolt,
        lightGrayTeam: ge.f,
        lightBlueTeam: de.g
      },
      Ie = Object.fromEntries(Object.values(re).map((ee => [De(ee), ee])));

    function De(ee) {
      return `team-${ee.iconName}`
    }
    const be = new Map;
    for (const [we, Je] of Object.entries(re)) {
      const ee = De(Je),
        Me = Se.D[we];
      Me && be.set(Me.toLowerCase(), {
        icon: ee,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ve = !1;
    const ne = new Set;

    function Ae(ee) {
      if (ee !== ve) {
        ve = ee;
        for (const ee of ne) ee()
      }
    }

    function ae(ee) {
      var Me;
      return "string" === typeof ee && ve && null !== (Me = be.get(ee.toLowerCase())) && void 0 !== Me ? Me : null
    }

    function oe(ee) {
      return ne.add(ee), () => {
        ne.delete(ee)
      }
    }
  },
  38450: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      i: () => Ne
    });
    var Be = Pe(9289);

    function fe(ee) {
      const [Me, Pe, , , Be] = ee.icon;
      return {
        width: Me,
        height: Pe,
        path: "string" === typeof Be ? Be : Be.join(" ")
      }
    }
    const Ee = new Map([
      ["trophy", fe(Be.f)]
    ]);

    function Ne(ee) {
      var Me;
      return null !== (Me = Ee.get(ee)) && void 0 !== Me ? Me : null
    }
  },
  38529: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => me,
      D: () => Oe,
      H: () => Re,
      K: () => Ze,
      e: () => fe,
      g: () => ie,
      i: () => Ne,
      j: () => de,
      m: () => ue,
      n: () => ke,
      q: () => Se,
      t: () => Ee,
      x: () => Ue,
      y: () => Ke
    });
    var Be = Pe(2239);
    const fe = [{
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

    function Ee(ee) {
      return (0, Be.w)(ee.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Ne(ee, Me) {
      const {
        numLines: Pe,
        charsPerLine: Be
      } = fe[Me];
      return re(ee, Pe, Be, !1)
    }
    const Qe = 7 / 8,
      Fe = .25,
      ge = 8;

    function Ue(ee, Me) {
      return {
        width: Math.min(ee, ge) - 2 * Fe,
        height: Math.min(Me, ge) - 2 * Fe
      }
    }

    function Ke(ee, Me, Pe) {
      const Be = Ue(ee, Me),
        {
          numLines: Ee,
          charsPerLine: Ne
        } = fe[Pe];
      return {
        numLines: Math.max(1, Math.floor(Ee / Qe * Be.height)),
        charsPerLine: Math.max(1, Math.floor(Ne * Be.width))
      }
    }

    function ke(ee, Me, Pe, Be) {
      const {
        numLines: fe,
        charsPerLine: Ee
      } = Ke(Pe, Be, Me);
      return re(ee, fe, Ee, !1)
    }
    const ie = 32e3;

    function de(ee) {
      return ee.slice(0, ie)
    }
    const me = 512e3,
      Oe = 64,
      Re = me;

    function ue(ee, Me) {
      const Pe = Math.max(0, Re - Me),
        Be = Math.min(me, Pe);
      return ee.slice(0, Be)
    }
    const Ze = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      JN: {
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

    function Se(ee, Me) {
      const {
        numLines: Pe,
        charsPerLine: Be
      } = Ze[Me];
      return re(ee, Pe, Be, !1)
    }

    function re(ee, Me, Pe, Be, fe) {
      (fe || Be) && (ee = ee.slice(0, null !== fe && void 0 !== fe ? fe : Me * Pe));
      const Ee = ee.split("\n");
      if (Ee.length > Me && Ee.splice(Me, Ee.length - Me), !Be)
        for (let Ne = 0; Ne < Ee.length; Ne++) {
          const ee = Ee[Ne];
          ee.length > Pe && (Ee[Ne] = ee.substring(0, Pe), Ee.length < Me && Ee.splice(Ne + 1, 0, ee.substring(Pe)))
        }
      return Ee.join("\n")
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);