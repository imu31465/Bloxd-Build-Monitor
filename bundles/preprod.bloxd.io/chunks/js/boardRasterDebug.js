export const id = 9;
export const ids = [9];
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
  7724: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      startBoardRasterDebug: () => he
    });
    var Me = Ne(7726);
    const qe = 6e4,
      ye = 5,
      Ye = [...Me.b.values(), Me.c];
    var te = Ne(1723);
    const le = 1e3,
      se = [];
    let Qe = 0,
      xe = 0,
      Re = 0,
      Le = 0,
      me = !1;

    function he() {
      (0, te.q)() && (0, te.B)((() => {
        He(), Xe()
      })), Le = Date.now(), document.addEventListener("visibilitychange", (() => {
        me ||= document.hidden
      })), setInterval(ue, le)
    }

    function ue() {
      const ee = Date.now(),
        Pe = Math.max(0, ee - Le);
      Le = ee;
      const Ne = me || document.hidden;
      if (me = document.hidden, null === (0, Me.i)()) return He(), void(0, Me.e)();
      xe += Pe, Ne && (Re += Pe), xe >= qe && He()
    }

    function He() {
      const ee = (0, Me.m)();
      if (0 === ee.size && (0 === xe || Re >= xe)) return xe = 0, void(Re = 0);
      const Pe = function(ee) {
        let {
          minute: Pe,
          hubMs: Ne,
          hiddenMs: Me,
          counts: qe
        } = ee;
        const ye = [`boards v1 min=${Pe} hubS=${Math.round(Ne/1e3)} hidS=${Math.round(Me/1e3)}`];
        for (const te of Ye) {
          const ee = qe.get(te);
          if (void 0 === ee || 0 === ee.rasters) continue;
          const Pe = (ee.pixels / 1e6).toFixed(1);
          ye.push(`${te}=${ee.rasters}/${ee.first}/${ee.same}/${ee.top}/${ee.around}/${ee.opts}/${Pe}/${Math.round(ee.ms)}`)
        }
        return 1 === ye.length && ye.push("none"), ye.join(" ")
      }({
        minute: Qe,
        hubMs: xe,
        hiddenMs: Re,
        counts: ee
      });
      Qe++, xe = 0, Re = 0, (0, te.q)() ? (se.push(Pe), se.length >= ye && Xe()) : (0, te.l)("boards", Pe)
    }

    function Xe() {
      for (const ee of se.splice(0))(0, te.l)("boards", ee)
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);