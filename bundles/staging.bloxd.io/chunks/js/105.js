export const id = 105;
export const ids = [105];
export const modules = {
  39542: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne
    });
    var le = je(430);

    function Me(ee) {
      const Qe = /(\d*\.?\d+)px/.exec(ee);
      return Qe ? Number(Qe[1]) : null
    }

    function ae(ee) {
      return ee.split(/[\s,]+/).pop()
    }
    let Re = !1;
    const ne = {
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
      drawText: function(ee, Qe, le, ne, Ye, re) {
        if (Ye <= 0 || re <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: oe,
          fontVariant: Ke,
          fontWeight: ie,
          fontSize: Ae,
          font: we
        } = this, fe = [oe, Ke, ie, `${Ae}px`, we].filter(Boolean).join(" "), Ne = [
          [ie, `${Ae}px`, ae(we)].filter(Boolean).join(" "), `${Ae}px sans-serif`
        ], Pe = ee.font, me = function(ee, Qe, je) {
          for (const le of Qe) {
            ee.font = le;
            const Qe = Me(ee.font),
              Re = ae(le);
            if (null !== Qe && Math.abs(Qe - je) <= .5 && ee.font.toLowerCase().includes(Re.toLowerCase())) return le
          }
          return null
        }(ee, [fe, ...Ne], Ae);
        me !== fe && function(ee, Qe, le) {
          Re || (Re = !0, Promise.resolve().then((() => je(1539))).then((je => {
            let {
              Ef: Me
            } = je;
            Me(new Error("A canvas didn't take canvasTxt's font"), {
              font: ee,
              fK: Qe,
              drawnWith: null !== le && void 0 !== le ? le : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(fe, Pe, me);
        const pe = Me(ee.font);
        if (null === me && null !== pe && pe > 0) {
          const je = Ae / pe;
          ee.save();
          try {
            return ee.scale(je, je), {
              height: this.drawLines(ee, Qe, le / je, ne / je, Ye / je, re / je, pe).height * je
            }
          } finally {
            ee.restore()
          }
        }
        return this.drawLines(ee, Qe, le, ne, Ye, re, Ae)
      },
      drawLines: function(ee, Qe, je, Me, ae, Re, ne) {
        const Ye = je + ae,
          re = Me + Re;
        let oe, Ke = Me + Re / 2 + ne / 2;
        "right" === this.align ? (oe = Ye, ee.textAlign = "right") : "left" === this.align ? (oe = je, ee.textAlign = "left") : (oe = je + ae / 2, ee.textAlign = "center");
        for (const le of Qe) {
          ee.measureText(le).width >= ae && (Qe = Qe.replace(le, ""))
        }
        Qe = (0, le.U)(Qe);
        const ie = [],
          Ae = Qe.split("\n"),
          we = this.justify ? ee.measureText("\u200a").width : 0;
        Ae.forEach((Qe => {
          let je = ee.measureText(Qe).width;
          if (je <= ae) ie.push(Qe);
          else {
            let le = Qe;
            const Me = ae;
            let Re, ne, Ye;
            for (je = ee.measureText(le).width; je > Me;) {
              for (Re = 0, ne = 0, Ye = ""; ne < Me;) Re++, Ye = le.substr(0, Re), ne = ee.measureText(Ye).width;
              Re--, Ye = Ye.substr(0, Re);
              const Qe = Re;
              if (" " !== le.substr(Re, 1)) {
                for (;
                  " " !== le.substr(Re, 1) && 0 !== Re;) Re--;
                0 === Re && (Re = Qe), Ye = le.substr(0, Re)
              }
              Ye = this.justify ? this.justifyLine(ee, Ye, we, "\u200a", ae) : Ye, le = le.substr(Re), je = ee.measureText(le).width, ie.push(Ye)
            }
            je > 0 && ie.push(le)
          }
        }));
        const fe = this.lineHeight ? this.lineHeight : this.getTextHeight(ee, Qe),
          Ne = fe * (ie.length - 1),
          Pe = Ne / 2;
        let me = Me;
        "top" === this.vAlign ? Ke = Me + ne : "bottom" === this.vAlign ? (Ke = re - Ne, me = re) : (me = Me + Re / 2, Ke -= Pe), ie.forEach((Qe => {
          Qe = Qe.trim(), ee.fillText(Qe, oe, Ke), Ke += fe
        })), this.debug && (ee.lineWidth = 3, ee.strokeStyle = "#00909e", ee.strokeRect(je, Me, ae, Re), ee.lineWidth = 2, ee.strokeStyle = "#f6d743", ee.beginPath(), ee.moveTo(oe, Me), ee.lineTo(oe, re), ee.stroke(), ee.strokeStyle = "#ff6363", ee.beginPath(), ee.moveTo(je, me), ee.lineTo(Ye, me), ee.stroke());
        return {
          height: Ne + fe
        }
      },
      getTextHeight: function(ee, Qe) {
        const je = ee.textBaseline;
        ee.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: le
        } = ee.measureText(Qe);
        return ee.textBaseline = je, le
      },
      justifyLine: function(ee, Qe, je, le, Me) {
        const ae = Qe.trim(),
          Re = ee.measureText(ae).width,
          ne = ae.split(/\s+/).length - 1,
          Ye = Math.floor((Me - Re) / je);
        if (ne <= 0 || Ye <= 0) return ae;
        const re = Math.floor(Ye / ne);
        let oe = Ye - ne * re,
          Ke = [];
        for (let ie = 0; ie < re; ie++) Ke.push(le);
        Ke = Ke.join("");
        return ae.replace(/\s+/g, (ee => {
          const Qe = oe > 0 ? Ke + le : Ke;
          return oe--, ee + Qe
        }))
      }
    }
  },
  6749: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => fe,
      f: () => we,
      g: () => ie,
      i: () => oe,
      k: () => Ke
    });
    var le = je(3600),
      Me = je(450);
    const ae = 1024,
      Re = 1536,
      ne = 2 * le.i + 1,
      Ye = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      re = 1.5;

    function oe(ee, Qe, je) {
      if ("string" !== typeof ee) return Qe;
      try {
        const je = JSON.parse(ee);
        return je && "object" === typeof je ? je : Qe
      } catch (le) {
        return void 0 !== je && console.error(`Couldn't parse ${je}`, le), Qe
      }
    }

    function Ke(ee) {
      return oe(ee, null, "a leaderboard's rows")
    }

    function ie(ee, Qe) {
      var je, le;
      return null !== Qe && void 0 !== Qe ? Qe : {
        status: null !== (je = ee.status) && void 0 !== je ? je : "loading",
        entries: null !== (le = ee.entries) && void 0 !== le ? le : []
      }
    }

    function Ae(ee, Qe) {
      return "number" === typeof ee && Number.isFinite(ee) && ee > 0 ? ee : Qe
    }

    function we(ee, Qe) {
      const je = Ae(ee.size, 1);
      let le = Ae(ee.width, Ae(2.5 * je, 2.5)),
        Me = Ae(ee.height, Ae(3.75 * je, 3.75));
      Number.isFinite(ae * Me / le) && Number.isFinite(Re * le / Me) || (le = 2.5, Me = 3.75);
      const ne = Me / le,
        Ye = Math.max(1, Math.min(ae, Qe / ne));
      return {
        width: le,
        height: Me,
        layoutWidth: Math.max(ae, Re / ne),
        layoutHeight: Math.max(Re, ae * ne),
        pixelWidth: Math.round(Ye),
        pixelHeight: Math.round(Math.max(1, Math.min(Qe, Ye * ne)))
      }
    }

    function fe(ee, Qe, je, Re, oe, Ke) {
      ee.setTransform(1, 0, 0, 1, 0, 0), ee.fillStyle = Me.K.defaultNameTagBackground, ee.fillRect(0, 0, Qe, je), ee.scale(Qe / Re.layoutWidth, je / Re.layoutHeight), ee.translate((Re.layoutWidth - ae) / 2, 0),
        function(ee, Qe, je, ae) {
          var Re, oe, Ke, ie;
          const {
            top: Ae,
            around: we,
            showPlayerText: fe,
            localPlayerDbId: me
          } = je, {
            whiteUiText: pe,
            grayUiText: ce,
            yellowUiText: ve
          } = Me.K;
          ee.textBaseline = "middle";
          const Se = function(Qe, je, le, Me, ae, Re) {
              let ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ee.font = `bold ${Me}px 'Jetbrains Mono', monospace`, ee.fillStyle = ae, ee.textAlign = ne;
              let Ye = Qe.replace(/[\r\n\t]/g, " ");
              if (ee.measureText(Ye).width > Re) {
                for (; Ye.length > 0 && ee.measureText(`${Ye}\u2026`).width > Re;) Ye = Ye.slice(0, -1);
                Ye += "\u2026"
              }
              ee.fillText(Ye, je, le)
            },
            he = Qe => {
              ee.fillStyle = pe, ee.globalAlpha = .15, ee.fillRect(24, Qe, 976, 2), ee.globalAlpha = 1
            },
            Ge = null === me ? null : (0, Me.xc)(me),
            Fe = ee => null !== Ge && ee.playerHash === Ge,
            ge = Ne(Ae.entries, le.l),
            te = "ready" === Ae.status && ge.length > 0,
            Be = null === we ? [] : Ne(we.entries, ne),
            ze = ge.some(Fe),
            Le = null === we ? null : function(ee) {
              const Qe = ee;
              if (!Qe || !Number.isFinite(Qe.rank) || !Number.isFinite(Qe.tied) || !Number.isFinite(Qe.total)) return null;
              return Qe
            }(we.standing),
            Te = Be.find(Fe),
            Ue = ge.find(Fe),
            qe = null === Le || void 0 === Te ? null : {
              value: Te.value,
              rank: Le.rank
            },
            Je = Pe(ge, void 0 === Ue || Ue.value === (null === qe || void 0 === qe ? void 0 : qe.value) ? qe : null),
            We = Pe(Be, qe),
            Ce = (ee, Qe) => {
              const je = ee.findIndex(Fe);
              return je >= 0 ? Qe[je] : null
            },
            ye = null !== (Re = null !== (oe = null === Le || void 0 === Le ? void 0 : Le.rank) && void 0 !== oe ? oe : Ce(Be, We)) && void 0 !== Re ? Re : Ce(ge, Je);
          ee.font = "bold 34px 'Jetbrains Mono', monospace";
          const Ie = [...te ? Je : [], ...ze ? [] : We],
            He = Math.min(280, Math.max(0, ...Ie.map((Qe => ee.measureText(Ye.format(Qe)).width)))),
            se = He <= 80,
            be = se ? 80 : 32 + He,
            de = se ? 148 : be + 28,
            ke = 660 - de;
          Se(`TOP ${le.l}  /  ALL TIME`, 24, 52, 28, ce, 976), Se(fe ? String(null !== (Ke = Qe.title) && void 0 !== Ke ? Ke : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, pe, 976), Se("RANK", 32, 174, 28, ce, de - 40), Se("PLAYER", de, 174, 28, ce, ke), Se(fe ? String(null !== (ie = Qe.scoreLabel) && void 0 !== ie ? ie : "Score").slice(0, 24) : "Score", 992, 174, 28, ce, 304, "right"), he(202);
          const Oe = (ae - 232) / (le.l + re + ne),
            Xe = 208 + le.l * Oe,
            xe = Xe + re * Oe,
            Ee = (Qe, je, le, Me) => {
              const ae = Fe(Qe);
              ee.fillStyle = ae ? ve : pe, ee.globalAlpha = ae ? .15 : Me ? .035 : 0, ee.fillRect(24, le - Oe / 2 + 1, 976, Oe - 2), ee.globalAlpha = 1;
              const Re = ae ? ve : pe;
              Se(Ye.format(je), be, le, 34, Re, se ? 80 : He, se ? "center" : "right"), Se(fe ? String(Qe.name).slice(0, 64) : "Player", de, le, 34, Re, ke);
              const ne = Ye.format(Qe.value);
              Se(ee.measureText(ne).width > 304 ? Qe.value.toExponential(6) : ne, 992, le, 34, Re, 304, "right")
            };
          if (te)
            for (const [le, Me] of ge.entries()) Ee(Me, Je[le], 208 + (le + .5) * Oe, le % 2 === 0);
          else {
            const ee = "error" === Ae.status,
              Qe = ee ? "Couldn't load leaderboard" : "ready" === Ae.status ? "No scores yet" : "Loading leaderboard\u2026",
              je = ee ? "Trying again shortly" : "ready" === Ae.status ? "Be the first on the board!" : "Fetching the top players",
              le = (208 + Xe) / 2;
            Se(Qe, 512, le - 28, 40, ee ? Me.K.redUiText : pe, 960, "center"), Se(je, 512, le + 27, 30, ce, 960, "center")
          }
          const Ve = Xe + re * Oe / 2;
          if (null === ye) he(Ve);
          else {
            const Qe = null === Le ? 0 : Le.tied - 1,
              je = `YOUR RANK #${Ye.format(ye)}${null===Le?"":` of ${Ye.format(Le.total)}`}`;
            ee.font = "bold 36px 'Jetbrains Mono', monospace";
            const le = Math.max(20, Math.min(36, Math.floor(34560 / ee.measureText(je).width)));
            Se(je, 512, Ve - (Qe > 0 ? 15 : 0), le, ve, 960, "center"), Qe > 0 && Se(`Tied with ${Ye.format(Qe)} other${1===Qe?"":"s"}`, 512, Ve + 24, 24, ce, 960, "center")
          }
          if (null === we) return;
          const ue = xe + ne * Oe / 2;
          if (ze) Se(`You're in the top ${le.l}!`, 512, ue, 40, ve, 960, "center");
          else if (0 === Be.length) Se("You're not on this board yet", 512, ue, 34, ce, 960, "center");
          else
            for (const [le, Me] of Be.entries()) Ee(Me, We[le], xe + (le + .5) * Oe, le % 2 === 0)
        }(ee, oe, Ke, Re.layoutHeight)
    }

    function Ne(ee, Qe) {
      return Array.isArray(ee) ? ee.slice(0, Qe).filter((ee => ee && Number.isFinite(ee.rank) && Number.isFinite(ee.value))) : []
    }

    function Pe(ee, Qe) {
      const je = [];
      let le = !1;
      return ee.forEach(((Me, ae) => {
        if (null !== Qe && Me.value === Qe.value) return void je.push(Qe.rank);
        const Re = ae > 0 && Me.value === ee[ae - 1].value;
        Re || (le = 0 === ae && 1 !== Me.rank), je.push(Re && !le ? je[ae - 1] : Me.rank)
      })), je
    }
  },
  39467: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      g: () => ae
    });
    const le = 32;

    function Me(ee) {
      return Array.from(ee).length
    }

    function ae(ee) {
      const Qe = [""];
      let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Me = "";
      const ae = () => {
        Qe.push(""), je = 0, Me = ""
      };
      for (const Re of ee.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Re)) ae();
        else if (/^\s+$/.test(Re)) Me += Re;
      else if (Re.length > 0) {
        const ee = Array.from(Re);
        je > 0 && je + Me.length + ee.length > le && ae(), Qe[Qe.length - 1] += Me, je += Me.length, Me = "";
        for (const Me of ee) je >= le && ae(), Qe[Qe.length - 1] += Me, je++
      }
      return Qe[Qe.length - 1] += Me, Qe
    }
  },
  39544: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => fe,
      E: () => Ne,
      I: () => Pe,
      K: () => pe,
      c: () => Me,
      g: () => Ae,
      j: () => Re,
      l: () => we,
      p: () => me,
      q: () => ie,
      r: () => ce,
      v: () => ae,
      w: () => oe,
      y: () => Ke
    });
    var le = je(2311);
    const Me = [{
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

    function ae(ee) {
      return (0, le.v)(ee.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Re(ee, Qe) {
      const {
        numLines: je,
        charsPerLine: le
      } = Me[Qe];
      return ve(ee, je, le, !1)
    }
    const ne = 7 / 8,
      Ye = .25,
      re = 8;

    function oe(ee, Qe) {
      return {
        width: Math.min(ee, re) - 2 * Ye,
        height: Math.min(Qe, re) - 2 * Ye
      }
    }

    function Ke(ee, Qe, je) {
      const le = oe(ee, Qe),
        {
          numLines: ae,
          charsPerLine: Re
        } = Me[je];
      return {
        numLines: Math.max(1, Math.floor(ae / ne * le.height)),
        charsPerLine: Math.max(1, Math.floor(Re * le.width))
      }
    }

    function ie(ee, Qe, je, le) {
      const {
        numLines: Me,
        charsPerLine: ae
      } = Ke(je, le, Qe);
      return ve(ee, Me, ae, !1)
    }
    const Ae = 32e3;

    function we(ee) {
      return ee.slice(0, Ae)
    }
    const fe = 512e3,
      Ne = 64,
      Pe = fe;

    function me(ee, Qe) {
      const je = Math.max(0, Pe - Qe),
        le = Math.min(fe, je);
      return ee.slice(0, le)
    }
    const pe = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      yo: {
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

    function ce(ee, Qe) {
      const {
        numLines: je,
        charsPerLine: le
      } = pe[Qe];
      return ve(ee, je, le, !1)
    }

    function ve(ee, Qe, je, le, Me) {
      (Me || le) && (ee = ee.slice(0, null !== Me && void 0 !== Me ? Me : Qe * je));
      const ae = ee.split("\n");
      if (ae.length > Qe && ae.splice(Qe, ae.length - Qe), !le)
        for (let Re = 0; Re < ae.length; Re++) {
          const ee = ae[Re];
          ee.length > je && (ae[Re] = ee.substring(0, je), ae.length < Qe && ae.splice(Re + 1, 0, ee.substring(je)))
        }
      return ae.join("\n")
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);