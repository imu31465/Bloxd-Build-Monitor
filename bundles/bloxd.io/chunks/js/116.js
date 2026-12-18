export const id = 116;
export const ids = [116];
export const modules = {
  7726: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      c: () => le,
      e: () => Re,
      i: () => Ye,
      k: () => Le,
      m: () => me
    });
    var Me = Ne(1818),
      qe = Ne(7734);
    const ye = "skyblock_hub";

    function Ye() {
      var ee;
      const Pe = (0, Me.e)();
      return Pe.gameNameWithVariation !== ye || null === Pe.websocketUrl ? null : `${Pe.websocketUrl} ${null!==(ee=Pe.lobbyName)&&void 0!==ee?ee:""}`
    }
    const te = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      le = "other",
      se = new Map;
    let Qe = null,
      xe = new Map;

    function Re() {
      se.clear(), Qe = null
    }

    function Le(ee, Pe, Ne, Me) {
      var ye, Re;
      const Le = Ye();
      if (null === Le) return;
      Le !== Qe && (se.clear(), Qe = Le);
      const me = (0, qe.i)(ee, {}),
        he = "string" === typeof me.opts ? me.opts : null,
        ue = "string" === typeof me.top ? me.top : null,
        He = JSON.stringify(null !== (ye = me.around) && void 0 !== ye ? ye : null),
        Xe = function(ee) {
          var Pe;
          const Ne = null === (Pe = (0, qe.i)(ee, null)) || void 0 === Pe ? void 0 : Pe.leaderboard;
          return "string" === typeof Ne ? Ne : ""
        }(he),
        de = null !== (Re = te.get(Xe)) && void 0 !== Re ? Re : le;
      let Ve = xe.get(de);
      void 0 === Ve && (Ve = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, xe.set(de, Ve)), Ve.rasters++, Ve.pixels += Pe * Ne, Ve.ms += Me;
      const Fe = se.get(Xe);
      void 0 === Fe ? Ve.first++ : Fe.text === ee ? Ve.same++ : Fe.top !== ue ? Ve.top++ : Fe.around !== He ? Ve.around++ : Ve.opts++, se.set(Xe, {
        text: ee,
        top: ue,
        around: He
      })
    }

    function me() {
      const ee = xe;
      return xe = new Map, ee
    }
  },
  7734: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => he,
      e: () => me,
      f: () => Re,
      i: () => Qe,
      m: () => xe
    });
    var Me = Ne(3955),
      qe = Ne(459);
    const ye = 1024,
      Ye = 1536,
      te = 2 * Me.n + 1,
      le = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      se = 1.5;

    function Qe(ee, Pe, Ne) {
      if ("string" !== typeof ee) return Pe;
      try {
        const Ne = JSON.parse(ee);
        return Ne && "object" === typeof Ne ? Ne : Pe
      } catch (Me) {
        return void 0 !== Ne && console.error(`Couldn't parse ${Ne}`, Me), Pe
      }
    }

    function xe(ee) {
      return Qe(ee, null, "a leaderboard's rows")
    }

    function Re(ee, Pe) {
      var Ne, Me;
      return null !== Pe && void 0 !== Pe ? Pe : {
        status: null !== (Ne = ee.status) && void 0 !== Ne ? Ne : "loading",
        entries: null !== (Me = ee.entries) && void 0 !== Me ? Me : []
      }
    }

    function Le(ee, Pe) {
      return "number" === typeof ee && Number.isFinite(ee) && ee > 0 ? ee : Pe
    }

    function me(ee, Pe) {
      const Ne = Le(ee.size, 1);
      let Me = Le(ee.width, Le(2.5 * Ne, 2.5)),
        qe = Le(ee.height, Le(3.75 * Ne, 3.75));
      Number.isFinite(ye * qe / Me) && Number.isFinite(Ye * Me / qe) || (Me = 2.5, qe = 3.75);
      const te = qe / Me,
        le = Math.max(1, Math.min(ye, Pe / te));
      return {
        width: Me,
        height: qe,
        layoutWidth: Math.max(ye, Ye / te),
        layoutHeight: Math.max(Ye, ye * te),
        pixelWidth: Math.round(le),
        pixelHeight: Math.round(Math.max(1, Math.min(Pe, le * te)))
      }
    }

    function he(ee, Pe, Ne, Ye, Qe, xe) {
      ee.setTransform(1, 0, 0, 1, 0, 0), ee.fillStyle = qe.x.defaultNameTagBackground, ee.fillRect(0, 0, Pe, Ne), ee.scale(Pe / Ye.layoutWidth, Ne / Ye.layoutHeight), ee.translate((Ye.layoutWidth - ye) / 2, 0),
        function(ee, Pe, Ne, ye) {
          var Ye, Qe, xe, Re;
          const {
            top: Le,
            around: me,
            showPlayerText: he,
            localPlayerDbId: Xe
          } = Ne, {
            whiteUiText: de,
            grayUiText: Ve,
            yellowUiText: Fe
          } = qe.x;
          ee.textBaseline = "middle";
          const Se = function(Pe, Ne, Me, qe, ye, Ye) {
              let te = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ee.font = `bold ${qe}px 'Jetbrains Mono', monospace`, ee.fillStyle = ye, ee.textAlign = te;
              let le = Pe.replace(/[\r\n\t]/g, " ");
              if (ee.measureText(le).width > Ye) {
                for (; le.length > 0 && ee.measureText(`${le}\u2026`).width > Ye;) le = le.slice(0, -1);
                le += "\u2026"
              }
              ee.fillText(le, Ne, Me)
            },
            Ze = Pe => {
              ee.fillStyle = de, ee.globalAlpha = .15, ee.fillRect(24, Pe, 976, 2), ee.globalAlpha = 1
            },
            je = null === Xe ? null : (0, qe.gc)(Xe),
            Ke = ee => null !== je && ee.playerHash === je,
            ze = ue(Le.entries, Me.p),
            We = "ready" === Le.status && ze.length > 0,
            ke = null === me ? [] : ue(me.entries, te),
            De = ze.some(Ke),
            Je = null === me ? null : function(ee) {
              const Pe = ee;
              if (!Pe || !Number.isFinite(Pe.rank) || !Number.isFinite(Pe.tied) || !Number.isFinite(Pe.total)) return null;
              return Pe
            }(me.standing),
            ve = ke.find(Ke),
            pe = ze.find(Ke),
            Ae = null === Je || void 0 === ve ? null : {
              value: ve.value,
              rank: Je.rank
            },
            ne = He(ze, void 0 === pe || pe.value === (null === Ae || void 0 === Ae ? void 0 : Ae.value) ? Ae : null),
            Ue = He(ke, Ae),
            we = (ee, Pe) => {
              const Ne = ee.findIndex(Ke);
              return Ne >= 0 ? Pe[Ne] : null
            },
            Ee = null !== (Ye = null !== (Qe = null === Je || void 0 === Je ? void 0 : Je.rank) && void 0 !== Qe ? Qe : we(ke, Ue)) && void 0 !== Ye ? Ye : we(ze, ne);
          ee.font = "bold 34px 'Jetbrains Mono', monospace";
          const Te = [...We ? ne : [], ...De ? [] : Ue],
            oe = Math.min(280, Math.max(0, ...Te.map((Pe => ee.measureText(le.format(Pe)).width)))),
            ge = oe <= 80,
            Ge = ge ? 80 : 32 + oe,
            re = ge ? 148 : Ge + 28,
            Be = 660 - re;
          Se(`TOP ${Me.p}  /  ALL TIME`, 24, 52, 28, Ve, 976), Se(he ? String(null !== (xe = Pe.title) && void 0 !== xe ? xe : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, de, 976), Se("RANK", 32, 174, 28, Ve, re - 40), Se("PLAYER", re, 174, 28, Ve, Be), Se(he ? String(null !== (Re = Pe.scoreLabel) && void 0 !== Re ? Re : "Score").slice(0, 24) : "Score", 992, 174, 28, Ve, 304, "right"), Ze(202);
          const Ce = (ye - 232) / (Me.p + se + te),
            fe = 208 + Me.p * Ce,
            Ie = fe + se * Ce,
            ie = (Pe, Ne, Me, qe) => {
              const ye = Ke(Pe);
              ee.fillStyle = ye ? Fe : de, ee.globalAlpha = ye ? .15 : qe ? .035 : 0, ee.fillRect(24, Me - Ce / 2 + 1, 976, Ce - 2), ee.globalAlpha = 1;
              const Ye = ye ? Fe : de;
              Se(le.format(Ne), Ge, Me, 34, Ye, ge ? 80 : oe, ge ? "center" : "right"), Se(he ? String(Pe.name).slice(0, 64) : "Player", re, Me, 34, Ye, Be);
              const te = le.format(Pe.value);
              Se(ee.measureText(te).width > 304 ? Pe.value.toExponential(6) : te, 992, Me, 34, Ye, 304, "right")
            };
          if (We)
            for (const [Me, qe] of ze.entries()) ie(qe, ne[Me], 208 + (Me + .5) * Ce, Me % 2 === 0);
          else {
            const ee = "error" === Le.status,
              Pe = ee ? "Couldn't load leaderboard" : "ready" === Le.status ? "No scores yet" : "Loading leaderboard\u2026",
              Ne = ee ? "Trying again shortly" : "ready" === Le.status ? "Be the first on the board!" : "Fetching the top players",
              Me = (208 + fe) / 2;
            Se(Pe, 512, Me - 28, 40, ee ? qe.x.redUiText : de, 960, "center"), Se(Ne, 512, Me + 27, 30, Ve, 960, "center")
          }
          const Oe = fe + se * Ce / 2;
          if (null === Ee) Ze(Oe);
          else {
            const Pe = null === Je ? 0 : Je.tied - 1,
              Ne = `YOUR RANK #${le.format(Ee)}${null===Je?"":` of ${le.format(Je.total)}`}`;
            ee.font = "bold 36px 'Jetbrains Mono', monospace";
            const Me = Math.max(20, Math.min(36, Math.floor(34560 / ee.measureText(Ne).width)));
            Se(Ne, 512, Oe - (Pe > 0 ? 15 : 0), Me, Fe, 960, "center"), Pe > 0 && Se(`Tied with ${le.format(Pe)} other${1===Pe?"":"s"}`, 512, Oe + 24, 24, Ve, 960, "center")
          }
          if (null === me) return;
          const ce = Ie + te * Ce / 2;
          if (De) Se(`You're in the top ${Me.p}!`, 512, ce, 40, Fe, 960, "center");
          else if (0 === ke.length) Se("You're not on this board yet", 512, ce, 34, Ve, 960, "center");
          else
            for (const [Me, qe] of ke.entries()) ie(qe, Ue[Me], Ie + (Me + .5) * Ce, Me % 2 === 0)
        }(ee, Qe, xe, Ye.layoutHeight)
    }

    function ue(ee, Pe) {
      return Array.isArray(ee) ? ee.slice(0, Pe).filter((ee => ee && Number.isFinite(ee.rank) && Number.isFinite(ee.value))) : []
    }

    function He(ee, Pe) {
      const Ne = [];
      let Me = !1;
      return ee.forEach(((qe, ye) => {
        if (null !== Pe && qe.value === Pe.value) return void Ne.push(Pe.rank);
        const Ye = ye > 0 && qe.value === ee[ye - 1].value;
        Ye || (Me = 0 === ye && 1 !== qe.rank), Ne.push(Ye && !Me ? Ne[ye - 1] : qe.rank)
      })), Ne
    }
  },
  41166: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me
    });
    const Me = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41175: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Oe,
      f: () => Ee,
      i: () => ge
    });
    var Me = Ne(41276),
      qe = Ne(7726),
      ye = Ne(1723),
      Ye = Ne(41183);
    const te = 32;

    function le(ee) {
      return Array.from(ee).length
    }

    function se(ee) {
      const Pe = [""];
      let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Me = "";
      const qe = () => {
        Pe.push(""), Ne = 0, Me = ""
      };
      for (const ye of ee.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(ye)) qe();
        else if (/^\s+$/.test(ye)) Me += ye;
      else if (ye.length > 0) {
        const ee = Array.from(ye);
        Ne > 0 && Ne + Me.length + ee.length > te && qe(), Pe[Pe.length - 1] += Me, Ne += Me.length, Me = "";
        for (const Me of ee) Ne >= te && qe(), Pe[Pe.length - 1] += Me, Ne++
      }
      return Pe[Pe.length - 1] += Me, Pe
    }
    var Qe = Ne(41192);

    function xe(ee, Pe, Ne) {
      const Me = "object" === typeof ee && null !== ee ? ee : {},
        qe = function(ee, Pe, Ne) {
          if (!Array.isArray(ee) || 0 === ee.length) return [];
          const Me = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const ye of (0, Qe.h)(ee, Qe.d.DEFAULT_FONT_SIZE, Ne)) {
            if ("text" !== ye.kind) {
              Me[Me.length - 1].items.push({
                content: ye,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === ye.text.length) continue;
            const ee = Me[Me.length - 1].items.reduce(((ee, Pe) => ee + ("text" === Pe.content.kind ? le(Pe.content.text) : Pe.chars)), 0);
            se(ye.text, ee).forEach(((ee, Pe) => {
              Pe > 0 && Me.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ee.length > 0 && Me[Me.length - 1].items.push({
                content: {
                  ...ye,
                  text: ee
                },
                chars: ee.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let qe = Qe.d.VERTICAL_PADDING / 2;
          for (const ye of Me) {
            if (0 === ye.items.length) continue;
            const {
              width: ee,
              height: Me,
              sizes: Ye
            } = (0, Qe.f)(ye.items.map((ee => ee.content)), Pe, Ne);
            ye.items.forEach(((ee, Pe) => {
              ee.size = Ye[Pe]
            })), ye.width = ee, ye.height = Me, ye.y = qe, qe += Me + Qe.d.LINE_SPACING
          }
          return Me
        }(Me.content, Pe, Ne);
      let ye = 0,
        Ye = Qe.d.VERTICAL_PADDING,
        te = 0;
      for (const le of qe) {
        ye = Math.max(ye, le.width + 2 * Qe.d.HORIZONTAL_PADDING), Ye += le.height + Qe.d.LINE_SPACING;
        for (const ee of le.items) te += ee.chars
      }
      const xe = "string" === typeof Me.backgroundColor ? Me.backgroundColor : "#22283b";
      return {
        width: ye,
        height: Ye,
        chars: te,
        draw: (ee, Pe) => {
          const Me = [];
          if (ee.fillStyle = xe, ee.fillRect(0, 0, ye, Ye), null === Pe)
            for (const ye of qe) ye.items.length > 0 && (0, Qe.n)(ye.items.map((ee => ee.content)), 0, ye.y, ye.height, ee, Ne, Me);
          else {
            let ye = 0;
            for (const Ye of qe)
              for (const qe of Ye.items) {
                if (ye >= Pe) break;
                const te = "text" === qe.content.kind ? {
                  ...qe.content,
                  text: qe.content.text.substring(0, Pe - ye)
                } : qe.content;
                (0, Qe.m)(te, qe.size.x, Ye.y, Ye.height, ee, Ne, Me, qe.size.width), ye += qe.chars
              }
          }(0, Qe.j)(Me, ee)
        }
      }
    }
    var Re = Ne(41211),
      Le = Ne(437);

    function me(ee) {
      const Pe = /(\d*\.?\d+)px/.exec(ee);
      return Pe ? Number(Pe[1]) : null
    }

    function he(ee) {
      return ee.split(/[\s,]+/).pop()
    }
    let ue = !1;
    const He = {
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
        drawText: function(ee, Pe, Me, qe, ye, Ye) {
          if (ye <= 0 || Ye <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: te,
            fontVariant: le,
            fontWeight: se,
            fontSize: Qe,
            font: xe
          } = this, Re = [te, le, se, `${Qe}px`, xe].filter(Boolean).join(" "), Le = [
            [se, `${Qe}px`, he(xe)].filter(Boolean).join(" "), `${Qe}px sans-serif`
          ], He = ee.font, Xe = function(ee, Pe, Ne) {
            for (const Me of Pe) {
              ee.font = Me;
              const Pe = me(ee.font),
                qe = he(Me);
              if (null !== Pe && Math.abs(Pe - Ne) <= .5 && ee.font.toLowerCase().includes(qe.toLowerCase())) return Me
            }
            return null
          }(ee, [Re, ...Le], Qe);
          Xe !== Re && function(ee, Pe, Me) {
            ue || (ue = !0, Promise.resolve().then((() => Ne(1670))).then((Ne => {
              let {
                tV: qe
              } = Ne;
              qe(new Error("A canvas didn't take canvasTxt's font"), {
                font: ee,
                Ax: Pe,
                drawnWith: null !== Me && void 0 !== Me ? Me : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(Re, He, Xe);
          const de = me(ee.font);
          if (null === Xe && null !== de && de > 0) {
            const Ne = Qe / de;
            ee.save();
            try {
              return ee.scale(Ne, Ne), {
                height: this.drawLines(ee, Pe, Me / Ne, qe / Ne, ye / Ne, Ye / Ne, de).height * Ne
              }
            } finally {
              ee.restore()
            }
          }
          return this.drawLines(ee, Pe, Me, qe, ye, Ye, Qe)
        },
        drawLines: function(ee, Pe, Ne, Me, qe, ye, Ye) {
          const te = Ne + qe,
            le = Me + ye;
          let se, Qe = Me + ye / 2 + Ye / 2;
          "right" === this.align ? (se = te, ee.textAlign = "right") : "left" === this.align ? (se = Ne, ee.textAlign = "left") : (se = Ne + qe / 2, ee.textAlign = "center");
          for (const Le of Pe) {
            ee.measureText(Le).width >= qe && (Pe = Pe.replace(Le, ""))
          }
          Pe = (0, Le.M)(Pe);
          const xe = [],
            Re = Pe.split("\n"),
            me = this.justify ? ee.measureText("\u200a").width : 0;
          Re.forEach((Pe => {
            let Ne = ee.measureText(Pe).width;
            if (Ne <= qe) xe.push(Pe);
            else {
              let Me = Pe;
              const ye = qe;
              let Ye, te, le;
              for (Ne = ee.measureText(Me).width; Ne > ye;) {
                for (Ye = 0, te = 0, le = ""; te < ye;) Ye++, le = Me.substr(0, Ye), te = ee.measureText(le).width;
                Ye--, le = le.substr(0, Ye);
                const Pe = Ye;
                if (" " !== Me.substr(Ye, 1)) {
                  for (;
                    " " !== Me.substr(Ye, 1) && 0 !== Ye;) Ye--;
                  0 === Ye && (Ye = Pe), le = Me.substr(0, Ye)
                }
                le = this.justify ? this.justifyLine(ee, le, me, "\u200a", qe) : le, Me = Me.substr(Ye), Ne = ee.measureText(Me).width, xe.push(le)
              }
              Ne > 0 && xe.push(Me)
            }
          }));
          const he = this.lineHeight ? this.lineHeight : this.getTextHeight(ee, Pe),
            ue = he * (xe.length - 1),
            He = ue / 2;
          let Xe = Me;
          "top" === this.vAlign ? Qe = Me + Ye : "bottom" === this.vAlign ? (Qe = le - ue, Xe = le) : (Xe = Me + ye / 2, Qe -= He), xe.forEach((Pe => {
            Pe = Pe.trim(), ee.fillText(Pe, se, Qe), Qe += he
          })), this.debug && (ee.lineWidth = 3, ee.strokeStyle = "#00909e", ee.strokeRect(Ne, Me, qe, ye), ee.lineWidth = 2, ee.strokeStyle = "#f6d743", ee.beginPath(), ee.moveTo(se, Me), ee.lineTo(se, le), ee.stroke(), ee.strokeStyle = "#ff6363", ee.beginPath(), ee.moveTo(Ne, Xe), ee.lineTo(te, Xe), ee.stroke());
          return {
            height: ue + he
          }
        },
        getTextHeight: function(ee, Pe) {
          const Ne = ee.textBaseline;
          ee.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: Me
          } = ee.measureText(Pe);
          return ee.textBaseline = Ne, Me
        },
        justifyLine: function(ee, Pe, Ne, Me, qe) {
          const ye = Pe.trim(),
            Ye = ee.measureText(ye).width,
            te = ye.split(/\s+/).length - 1,
            le = Math.floor((qe - Ye) / Ne);
          if (te <= 0 || le <= 0) return ye;
          const se = Math.floor(le / te);
          let Qe = le - te * se,
            xe = [];
          for (let Re = 0; Re < se; Re++) xe.push(Me);
          xe = xe.join("");
          return ye.replace(/\s+/g, (ee => {
            const Pe = Qe > 0 ? xe + Me : xe;
            return Qe--, ee + Pe
          }))
        }
      },
      Xe = 256,
      de = 1024,
      Ve = {
        width: 1,
        height: 7 / 8
      };
    var Fe = Ne(7734);
    const Se = {
      leaderboard: ""
    };
    var Ze = Ne(41278),
      je = Ne(41166);
    const Ke = 2048,
      ze = 256,
      We = 10,
      ke = 4,
      De = 65536,
      Je = new TextDecoder;
    let ve = Ze.p,
      pe = -1;
    const Ae = new Map,
      ne = new Map;
    let Ue = 0;
    const we = new TextEncoder;

    function Ee(ee, Pe) {
      const Ne = we.encode(JSON.stringify(Pe)),
        Me = new Uint8Array(Ne.length + 1);
      return Me[0] = ee, Me.set(Ne, 1), Me
    }
    const Te = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        sl: null,
        hideNameSeed: null
      },
      oe = [Ee(je.b.Nametag, Te), Ee(je.b.Nametag, {
        ...Te,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Ee(je.b.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Me.c.map(((ee, Pe) => Ee(je.b.Board, {
        shared: {
          text: "Ag",
          textSize: Pe
        },
        w: 0,
        h: 0
      })))];

    function ge(ee) {
      Ze.k.load().then((() => {
        if (ee()) return;
        const Pe = "undefined" === typeof document ? (0, Ye.h)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var Ne;
        Pe && (Ne = Pe.canvas, oe.map((ee => Oe(ee, Ne))))
      }))
    }
    let Ge = Ze.r;

    function re() {
      Ae.clear(), ne.clear()
    }

    function Be(ee, Pe) {
      const Ne = ee.get(Pe);
      return void 0 !== Ne && (ee.delete(Pe), ee.set(Pe, Ne)), Ne
    }

    function Ce(ee, Pe, Ne) {
      ee.set(Pe, Ne), ee.size > ze && ee.delete(ee.keys().next().value)
    }

    function fe(ee, Pe, Ne) {
      if (ee === je.b.Nametag) {
        let ee = Be(Ae, Pe);
        return void 0 === ee && (ee = (0, Re.d)(JSON.parse(Pe), Ne, ve), Ce(Ae, Pe, ee)), ee
      }
      if (ee === je.b.MultilineText) {
        var qe;
        const ee = JSON.parse(Pe),
          Me = JSON.stringify(null !== (qe = ee.box) && void 0 !== qe ? qe : null),
          ye = "number" === typeof ee.shown ? ee.shown : null;
        let Ye = Be(ne, Me);
        void 0 === Ye && (Ye = xe(ee.box, Ne, ve), Ce(ne, Me, Ye));
        const te = null === ye ? null : Math.min(Math.max(0, Math.floor(ye)), Ye.chars),
          le = Ye;
        return {
          width: le.width,
          height: le.height,
          draw: ee => {
            le.draw(ee, te)
          }
        }
      }
      if (ee === je.b.Board) return function(ee, Pe) {
        var Ne;
        if (!Pe.canSeePlayerWrittenText) return null;
        const {
          shared: qe,
          w: ye = 0,
          h: Ye = 0
        } = ee, te = !ye;
        let le;
        if (te) {
          var se, Qe;
          le = null !== (se = null === qe || void 0 === qe || null === (Qe = qe.text) || void 0 === Qe ? void 0 : Qe.toString()) && void 0 !== se ? se : ""
        } else {
          if ("string" !== typeof(null === qe || void 0 === qe ? void 0 : qe.text)) return null;
          le = qe.text
        }
        if ("" === le.trim()) return null;
        const xe = null !== (Ne = null === qe || void 0 === qe ? void 0 : qe.textSize) && void 0 !== Ne ? Ne : 0,
          Re = Me.c[xe].ingameFontSize;
        let Le = Ve,
          me = Xe;
        te || (le = (0, Me.p)(le, xe, ye, Ye), Le = (0, Me.z)(ye, Ye), me = Math.min(Xe, de / Math.max(Le.width, Le.height)));
        const he = Math.round(me * Le.width),
          ue = Math.round(me * Le.height),
          Fe = me / Xe;
        return {
          width: he,
          height: ue,
          draw: ee => {
            He.fontSize = Re * Fe, He.fontWeight = "bold", He.font = "'Jetbrains Mono', monospace", He.drawText(ee, le, 0, (-10 - 7 * xe) * Fe, he, ue)
          }
        }
      }(JSON.parse(Pe), ve);
      if (ee === je.b.Leaderboard) return function(ee, Pe, Ne) {
        var Me;
        const qe = (0, Fe.i)(ee.opts, Se),
          ye = (0, Fe.e)(qe, Ne),
          Ye = {
            top: (0, Fe.f)(qe, (0, Fe.m)(ee.top)),
            around: null !== (Me = ee.around) && void 0 !== Me ? Me : null,
            showPlayerText: Pe.canSeePlayerWrittenText,
            localPlayerDbId: Pe.localPlayerDbId
          };
        return {
          width: ye.pixelWidth,
          height: ye.pixelHeight,
          draw: ee => {
            const {
              a: Pe,
              d: Ne
            } = ee.getTransform();
            (0, Fe.b)(ee, Math.round(ye.pixelWidth * Pe), Math.round(ye.pixelHeight * Ne), ye, qe, Ye)
          }
        }
      }(JSON.parse(Pe), ve, Ke);
      throw new Error(`unknown text plane kind ${ee}`)
    }

    function Ie(ee, Pe) {
      Ue < We && (Ue++, console.warn(`[bloxd-wasm-client] ${ee}`, Pe))
    }
    const ie = 2 ** Math.floor(Math.log2(Ke));

    function Oe(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ee.length < 2) return [0, 0];
        const le = (0, Ye.e)(Pe);
        if (!le) return [0, 0];
        const se = Ge();
        se !== pe && (pe = se, re());
        const [Qe] = ee, xe = Je.decode(ee.subarray(1));
        Qe !== je.b.Board && Qe !== je.b.Leaderboard || (ve.boardDrawn(xe, Qe === je.b.Leaderboard), ve.canSeePlayerWrittenText && ve.glyphsShown(xe));
        const Re = Qe === je.b.Leaderboard && (0, ye.p)("boards") ? performance.now() : null;
        let Le;
        le.save();
        try {
          Le = fe(Qe, xe, le)
        } finally {
          le.restore()
        }
        if (null === Le || !(Le.width > 0 && Le.height > 0)) return [0, 0];
        const me = Math.min(1, Ke / Le.width, Ke / Le.height),
          he = ee => Me ? function(ee) {
            const Pe = 2 ** Math.ceil(Math.log2(ee));
            return Math.min(ie, Pe - ee > ee - Pe / 2 ? Pe / 2 : Pe)
          }(ee) : Math.min(Ke, Math.ceil(ee * me)),
          [ue, He] = [he(Le.width), he(Le.height)];
        ! function(ee, Pe, Ne, Me, qe) {
          const ye = Math.max(ee.width, Ne),
            Ye = Math.max(ee.height, Me),
            te = qe || ye * Ye > Math.max(ke * Ne * Me, De),
            [le, se] = te ? [Ne, Me] : [ye, Ye];
          le === ee.width && se === ee.height ? Pe.clearRect(0, 0, le, se) : (ee.width = le, ee.height = se)
        }(Pe, le, ue, He, Ne), le.save();
        try {
          const [ee, Pe] = Me ? [ue / Le.width, He / Le.height] : [me, me];
          1 === ee && 1 === Pe || le.scale(ee, Pe), Le.draw(le)
        } finally {
          le.restore()
        }
        if (null !== Re) try {
          (0, qe.k)(xe, ue, He, performance.now() - Re)
        } catch (te) {
          Ie("could not count a leaderboard raster", te)
        }
        return [ue, He]
      } catch (te) {
        Ie("could not raster a text plane", te);
        try {
          Pe.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  41276: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => xe,
      D: () => de,
      E: () => He,
      G: () => Xe,
      H: () => Fe,
      c: () => qe,
      g: () => me,
      i: () => Ye,
      l: () => he,
      m: () => Ve,
      p: () => Re,
      s: () => Se,
      w: () => ye,
      z: () => Qe
    });
    var Me = Ne(2608);
    const qe = [{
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

    function ye(ee) {
      return (0, Me.t)(ee.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Ye(ee, Pe) {
      const {
        numLines: Ne,
        charsPerLine: Me
      } = qe[Pe];
      return Ze(ee, Ne, Me, !1)
    }
    const te = 7 / 8,
      le = .25,
      se = 8;

    function Qe(ee, Pe) {
      return {
        width: Math.min(ee, se) - 2 * le,
        height: Math.min(Pe, se) - 2 * le
      }
    }

    function xe(ee, Pe, Ne) {
      const Me = Qe(ee, Pe),
        {
          numLines: ye,
          charsPerLine: Ye
        } = qe[Ne];
      return {
        numLines: Math.max(1, Math.floor(ye / te * Me.height)),
        charsPerLine: Math.max(1, Math.floor(Ye * Me.width))
      }
    }

    function Re(ee, Pe, Ne, Me) {
      const {
        numLines: qe,
        charsPerLine: ye
      } = xe(Ne, Me, Pe);
      return Ze(ee, qe, ye, !1)
    }
    const Le = Math.max(...qe.map(((ee, Pe) => {
        const {
          numLines: Ne,
          charsPerLine: Me
        } = xe(se, se, Pe);
        return Ne * (3 * Me + 1)
      }))),
      me = (Math.max(17e3, Le + 1e3), 32e3);

    function he(ee) {
      return ee.slice(0, me)
    }
    const ue = 512e3,
      He = 64,
      Xe = ue;

    function de(ee) {
      const Pe = Math.max(0, Xe - ee);
      return Math.min(ue, Pe)
    }

    function Ve(ee, Pe) {
      return ee.slice(0, de(Pe))
    }
    const Fe = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Vx: {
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

    function Se(ee, Pe) {
      const {
        numLines: Ne,
        charsPerLine: Me
      } = Fe[Pe];
      return Ze(ee, Ne, Me, !1)
    }

    function Ze(ee, Pe, Ne, Me, qe) {
      (qe || Me) && (ee = ee.slice(0, null !== qe && void 0 !== qe ? qe : Pe * Ne));
      const ye = ee.split("\n");
      if (ye.length > Pe && ye.splice(Pe, ye.length - Pe), !Me)
        for (let Ye = 0; Ye < ye.length; Ye++) {
          const ee = ye[Ye];
          ee.length > Ne && (ye[Ye] = ee.substring(0, Ne), ye.length < Pe && ye.splice(Ye + 1, 0, ee.substring(Ne)))
        }
      return ye.join("\n")
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);