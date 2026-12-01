export const id = 9;
export const ids = [9];
export const modules = {
  5820: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      e: () => Fe,
      g: () => ke,
      h: () => Ne,
      i: () => ie,
      m: () => de
    });
    var Be = Pe(1551),
      fe = Pe(5826);
    const Ee = "skyblock_hub";

    function Ne() {
      var ee;
      const Me = (0, Be.c)();
      return Me.gameNameWithVariation !== Ee || null === Me.websocketUrl ? null : `${Me.websocketUrl} ${null!==(ee=Me.lobbyName)&&void 0!==ee?ee:""}`
    }
    const Qe = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Fe = "other",
      ge = new Map;
    let Ue = null,
      Ke = new Map;

    function ke() {
      ge.clear(), Ue = null
    }

    function ie(ee, Me, Pe, Be) {
      var Ee, ke;
      const ie = Ne();
      if (null === ie) return;
      ie !== Ue && (ge.clear(), Ue = ie);
      const de = (0, fe.m)(ee, {}),
        me = "string" === typeof de.opts ? de.opts : null,
        Oe = "string" === typeof de.top ? de.top : null,
        Re = JSON.stringify(null !== (Ee = de.around) && void 0 !== Ee ? Ee : null),
        ue = function(ee) {
          var Me;
          const Pe = null === (Me = (0, fe.m)(ee, null)) || void 0 === Me ? void 0 : Me.leaderboard;
          return "string" === typeof Pe ? Pe : ""
        }(me),
        Ze = null !== (ke = Qe.get(ue)) && void 0 !== ke ? ke : Fe;
      let Se = Ke.get(Ze);
      void 0 === Se && (Se = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Ke.set(Ze, Se)), Se.rasters++, Se.pixels += Me * Pe, Se.ms += Be;
      const re = ge.get(ue);
      void 0 === re ? Se.first++ : re.text === ee ? Se.same++ : re.top !== Oe ? Se.top++ : re.around !== Re ? Se.around++ : Se.opts++, ge.set(ue, {
        text: ee,
        top: Oe,
        around: Re
      })
    }

    function de() {
      const ee = Ke;
      return Ke = new Map, ee
    }
  },
  5812: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      startBoardRasterDebug: () => me
    });
    var Be = Pe(5820);
    const fe = 6e4,
      Ee = 5,
      Ne = [...Be.c.values(), Be.e];
    var Qe = Pe(4115);
    const Fe = 1e3,
      ge = [];
    let Ue = 0,
      Ke = 0,
      ke = 0,
      ie = 0,
      de = !1;

    function me() {
      (0, Qe.s)() && (0, Qe.C)((() => {
        Re(), ue()
      })), ie = Date.now(), document.addEventListener("visibilitychange", (() => {
        de ||= document.hidden
      })), setInterval(Oe, Fe)
    }

    function Oe() {
      const ee = Date.now(),
        Me = Math.max(0, ee - ie);
      ie = ee;
      const Pe = de || document.hidden;
      if (de = document.hidden, null === (0, Be.h)()) return Re(), void(0, Be.g)();
      Ke += Me, Pe && (ke += Me), Ke >= fe && Re()
    }

    function Re() {
      const ee = (0, Be.m)();
      if (0 === ee.size && (0 === Ke || ke >= Ke)) return Ke = 0, void(ke = 0);
      const Me = function(ee) {
        let {
          minute: Me,
          hubMs: Pe,
          hiddenMs: Be,
          counts: fe
        } = ee;
        const Ee = [`boards v1 min=${Me} hubS=${Math.round(Pe/1e3)} hidS=${Math.round(Be/1e3)}`];
        for (const Qe of Ne) {
          const ee = fe.get(Qe);
          if (void 0 === ee || 0 === ee.rasters) continue;
          const Me = (ee.pixels / 1e6).toFixed(1);
          Ee.push(`${Qe}=${ee.rasters}/${ee.first}/${ee.same}/${ee.top}/${ee.around}/${ee.opts}/${Me}/${Math.round(ee.ms)}`)
        }
        return 1 === Ee.length && Ee.push("none"), Ee.join(" ")
      }({
        minute: Ue,
        hubMs: Ke,
        hiddenMs: ke,
        counts: ee
      });
      Ue++, Ke = 0, ke = 0, (0, Qe.s)() ? (ge.push(Me), ge.length >= Ee && ue()) : (0, Qe.j)("boards", Me)
    }

    function ue() {
      for (const ee of ge.splice(0))(0, Qe.j)("boards", ee)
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);