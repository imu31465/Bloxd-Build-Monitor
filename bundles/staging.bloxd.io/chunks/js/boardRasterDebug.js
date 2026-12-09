export const id = 9;
export const ids = [9];
export const modules = {
  6742: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      f: () => Ye,
      h: () => ie,
      l: () => Re,
      n: () => Ae,
      o: () => we
    });
    var le = je(1624),
      Me = je(6749);
    const ae = "skyblock_hub";

    function Re() {
      var ee;
      const Qe = (0, le.d)();
      return Qe.gameNameWithVariation !== ae || null === Qe.websocketUrl ? null : `${Qe.websocketUrl} ${null!==(ee=Qe.lobbyName)&&void 0!==ee?ee:""}`
    }
    const ne = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Ye = "other",
      re = new Map;
    let oe = null,
      Ke = new Map;

    function ie() {
      re.clear(), oe = null
    }

    function Ae(ee, Qe, je, le) {
      var ae, ie;
      const Ae = Re();
      if (null === Ae) return;
      Ae !== oe && (re.clear(), oe = Ae);
      const we = (0, Me.i)(ee, {}),
        fe = "string" === typeof we.opts ? we.opts : null,
        Ne = "string" === typeof we.top ? we.top : null,
        Pe = JSON.stringify(null !== (ae = we.around) && void 0 !== ae ? ae : null),
        me = function(ee) {
          var Qe;
          const je = null === (Qe = (0, Me.i)(ee, null)) || void 0 === Qe ? void 0 : Qe.leaderboard;
          return "string" === typeof je ? je : ""
        }(fe),
        pe = null !== (ie = ne.get(me)) && void 0 !== ie ? ie : Ye;
      let ce = Ke.get(pe);
      void 0 === ce && (ce = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Ke.set(pe, ce)), ce.rasters++, ce.pixels += Qe * je, ce.ms += le;
      const ve = re.get(me);
      void 0 === ve ? ce.first++ : ve.text === ee ? ce.same++ : ve.top !== Ne ? ce.top++ : ve.around !== Pe ? ce.around++ : ce.opts++, re.set(me, {
        text: ee,
        top: Ne,
        around: Pe
      })
    }

    function we() {
      const ee = Ke;
      return Ke = new Map, ee
    }
  },
  6736: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      startBoardRasterDebug: () => fe
    });
    var le = je(6742);
    const Me = 6e4,
      ae = 5,
      Re = [...le.d.values(), le.f];
    var ne = je(4462);
    const Ye = 1e3,
      re = [];
    let oe = 0,
      Ke = 0,
      ie = 0,
      Ae = 0,
      we = !1;

    function fe() {
      (0, ne.z)() && (0, ne.I)((() => {
        Pe(), me()
      })), Ae = Date.now(), document.addEventListener("visibilitychange", (() => {
        we ||= document.hidden
      })), setInterval(Ne, Ye)
    }

    function Ne() {
      const ee = Date.now(),
        Qe = Math.max(0, ee - Ae);
      Ae = ee;
      const je = we || document.hidden;
      if (we = document.hidden, null === (0, le.l)()) return Pe(), void(0, le.h)();
      Ke += Qe, je && (ie += Qe), Ke >= Me && Pe()
    }

    function Pe() {
      const ee = (0, le.o)();
      if (0 === ee.size && (0 === Ke || ie >= Ke)) return Ke = 0, void(ie = 0);
      const Qe = function(ee) {
        let {
          minute: Qe,
          hubMs: je,
          hiddenMs: le,
          counts: Me
        } = ee;
        const ae = [`boards v1 min=${Qe} hubS=${Math.round(je/1e3)} hidS=${Math.round(le/1e3)}`];
        for (const ne of Re) {
          const ee = Me.get(ne);
          if (void 0 === ee || 0 === ee.rasters) continue;
          const Qe = (ee.pixels / 1e6).toFixed(1);
          ae.push(`${ne}=${ee.rasters}/${ee.first}/${ee.same}/${ee.top}/${ee.around}/${ee.opts}/${Qe}/${Math.round(ee.ms)}`)
        }
        return 1 === ae.length && ae.push("none"), ae.join(" ")
      }({
        minute: oe,
        hubMs: Ke,
        hiddenMs: ie,
        counts: ee
      });
      oe++, Ke = 0, ie = 0, (0, ne.z)() ? (re.push(Qe), re.length >= ae && me()) : (0, ne.p)("boards", Qe)
    }

    function me() {
      for (const ee of re.splice(0))(0, ne.p)("boards", ee)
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);