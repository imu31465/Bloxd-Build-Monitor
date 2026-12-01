export const id = 10;
export const ids = [10];
export const modules = {
  39134: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      i: () => Re,
      l: () => ke,
      o: () => Ke
    });
    var Be = Pe(36108),
      fe = Pe(3547),
      Ee = Pe(3551),
      Ne = Pe(10155),
      Qe = Pe(1697),
      Fe = Pe(59),
      ge = Pe(80),
      Ue = Pe(1456);

    function Ke() {
      var ee;
      return (0, Qe.i)(fe.g, (0, fe.F)()), (0, Ue.jsx)(Ue.Fragment, {
        children: null === (ee = (0, fe.F)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function ke(ee) {
      var Me;
      let {
        show: Pe
      } = ee;
      (0, Qe.i)(fe.g, (0, fe.F)());
      const ge = null === (Me = (0, fe.F)()) || void 0 === Me ? void 0 : Me.menu;
      return (0, Fe.useEffect)((() => {
        var ee;
        Pe || (null === ge || void 0 === ge || null === (ee = ge.onClose) || void 0 === ee || ee.call(ge), (0, Ee.r)())
      }), [Pe, ge]), (0, Fe.useEffect)((() => Pe ? (0, Ne.f)(Ee.z, Ee.g) : void 0), [Pe]), (0, Ue.jsx)(Be.d, {
        showing: Pe,
        globallyUniqueKey: "clientGameMenu",
        children: null === ge || void 0 === ge ? void 0 : ge.content
      })
    }
    const ie = new Map,
      de = new Set;

    function me(ee, Me) {
      Me ? ie.set(ee, Me) : ie.delete(ee);
      for (const Pe of de) Pe()
    }

    function Oe(ee) {
      let {
        placement: Me = "bottom"
      } = ee;
      const Pe = (0, Fe.useRef)(null);
      return (0, Fe.useLayoutEffect)((() => {
        const ee = Pe.current;
        return me(Me, ee), () => {
          ie.get(Me) === ee && me(Me, null)
        }
      }), [Me]), (0, Ue.jsx)("div", {
        ref: Pe,
        id: `clientGameHud-${Me}`,
        style: {
          display: "contents"
        }
      })
    }

    function Re(ee) {
      let {
        children: Me,
        placement: Pe = "bottom"
      } = ee;
      const [Be, fe] = (0, Fe.useState)((() => {
        var ee;
        return null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null
      }));
      return (0, Fe.useEffect)((() => {
        const ee = () => {
          var ee;
          fe(null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null)
        };
        return de.add(ee), ee(), () => {
          de.delete(ee)
        }
      }), [Pe]), Be ? (0, ge.createPortal)(Me, Be) : null
    }
  },
  39136: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => De,
      g: () => Re,
      h: () => re
    });
    const Be = !0;
    var fe = Pe(282),
      Ee = Pe(1562),
      Ne = (Pe(2293), Pe(2269), Pe(4505)),
      Qe = Pe(1697),
      Fe = Pe(3159),
      ge = Pe(3529);
    const Ue = "postMatchShownChanged";
    let Ke, ke = !1,
      ie = 0,
      de = 0;
    const me = 3e4;

    function Oe(ee) {
      const Me = ++ie;
      return (0, Ne.e)("post_match_screen_v1", {
        maxAgeMs: ee
      }).catch((ee => (console.warn("Couldn't read the post-match screen's live flag", ee), null))).then((ee => {
        if (null !== ee && Me > de) {
          de = Me;
          const Pe = Ke !== ee;
          Ke = ee, Pe && Ee.d.cU(Ue, !ee, !0)
        }
      }))
    }

    function Re() {
      Be && Oe(null === ue ? me : 0)
    }
    let ue = null;

    function Ze(ee) {
      var Me;
      return (null === (Me = ue) || void 0 === Me ? void 0 : Me.matchKey) !== ee && (ue = {
        matchKey: ee,
        off: Ke,
        noted: !1
      }), ue
    }

    function Se(ee) {
      if (ke) return !0;
      if (!Be || "results" !== fe.c.post_match_screen_v1) return !1;
      const Me = null === ee ? Ke : Ze(ee).off;
      return void 0 === Me ? void 0 : !Me
    }

    function re() {
      var ee, Me;
      const Pe = null !== (ee = null === (Me = (0, ge.k)("postMatchReport")) || void 0 === Me ? void 0 : Me.matchKey) && void 0 !== ee ? ee : null,
        Be = (0, Fe.c)();
      return (0, Qe.h)(Ue, Be), Se(Pe)
    }

    function Ie(ee) {
      ee.off || (0, fe.k)("post_match_screen_v1")
    }

    function De(ee) {
      if (!Be) return;
      const Me = Ze(ee);
      Me.noted || (Me.noted = !0, void 0 === Me.off ? Oe(me).then((() => {
        var Pe;
        ue === Me && (Me.off = null !== (Pe = Ke) && void 0 !== Pe && Pe, Ie(Me), Ee.d.cU(Ue, !0 === Se(ee), !0))
      })).catch((ee => {
        console.warn("Couldn't apply the post-match screen's live flag", ee)
      })) : Ie(Me))
    }
  },
  6053: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ke
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1585),
      Ne = Pe(1576),
      Qe = Pe(4969),
      Fe = Pe(151),
      ge = Pe(5024),
      Ue = Pe(5001),
      Ke = Pe(1456);

    function ke(ee) {
      let {
        game: Me
      } = ee;
      const Pe = (0, Fe.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Be = (0, ge.g)(Me, Pe),
        ke = (0, Qe.f)(Be),
        ie = void 0 !== ke.blurhash;
      return (0, Ke.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ke.isLoading && !ie && (0, Ke.jsx)(Ne.d, {
          loaderType: "Secondary"
        }), !ke.failed && (null !== ke.src || ie) && (0, Ke.jsx)("div", {
          className: fe()("SchematicImage", Ue.h, {
            SchematicImageFadeIn: ke.fadeIn && !ie
          }),
          style: (0, Ue.f)(ke),
          children: (0, Ke.jsx)(Ue.d, {
            image: ke
          })
        }), ke.failed && (0, Ke.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ke.jsx)(Ee.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6061: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        columns: Me,
        rows: Pe,
        getRowKey: fe,
        renderRow: Qe,
        className: Fe
      } = ee;
      return (0, Ne.jsxs)("table", {
        className: Ee()("Table", Fe),
        children: [(0, Ne.jsx)("thead", {
          children: (0, Ne.jsx)("tr", {
            children: Me.map((ee => (0, Ne.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Ne.jsx)("tbody", {
          children: Pe.map(((ee, Me) => (0, Ne.jsx)(Be.Fragment, {
            children: Qe(ee, Me)
          }, fe(ee))))
        })]
      })
    }
  },
  39165: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      e: () => fe,
      g: () => Ee
    });
    var Be = Pe(59);

    function fe(ee) {
      return Qe(ee, Fe)
    }

    function Ee(ee) {
      return Qe(ee, ge)
    }

    function Ne(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function Qe(ee, Me) {
      const [, Pe] = (0, Be.useState)(null);
      return (0, Be.useEffect)((() => {
        if (0 === ee) return;
        const Be = window.setInterval((() => {
          const Be = Me(ee);
          Pe((Me => (null === Me || void 0 === Me ? void 0 : Me.endsAt) === ee && Me.value === Be ? Me : {
            endsAt: ee,
            value: Be
          }))
        }), 250);
        return () => {
          window.clearInterval(Be)
        }
      }), [ee, Me]), Me(ee)
    }

    function Fe(ee) {
      return (ee - performance.now()) / 1e3
    }

    function ge(ee) {
      return Math.max(0, Math.ceil(Fe(ee)))
    }
  },
  39142: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Fe
    });
    var Be = Pe(1564),
      fe = Pe(24),
      Ee = Pe(2306),
      Ne = Pe(1540),
      Qe = Pe(1769);

    function Fe() {
      const ee = (0, Qe.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Me
        } = (0, Ee.h)("connectedGame");
      return () => {
        (0, Ne.X)((() => {
          (0, fe.k)("inGameReplay"), ee((0, Be.e)(Me))
        }), "video_start")
      }
    }
  },
  10155: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    let Be = null;
    const fe = function(ee) {
        const Me = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Be = Me, () => {
          Be === Me && (Be = null)
        }
      },
      Ee = () => {
        var ee;
        return null !== (ee = Be) && void 0 !== ee && ee.canCycle() ? Be.cycle : null
      }
  },
  41147: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    const Be = 4,
      fe = 12e3,
      Ee = 1e3;
    class Ne {
      constructor() {
        let {
          limit: ee = Be,
          windowMs: Me = fe,
          spacingMs: Pe = Ee,
          now: Ne = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = ee, this.windowMs = Me, this.spacingMs = Pe, this.now = Ne
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const ee of this.priority) ee.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const ee = this.now();
        this.sent.push(ee), this.lastSentAt = ee, this.schedule(), this.notify()
      }
      addPriority(ee) {
        return this.priority.add(ee), () => {
          this.priority.delete(ee)
        }
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const ee of this.priority)
          if (ee.waiting()) return !0;
        return !1
      }
      prune() {
        const ee = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= ee;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const ee = this.now(),
          Me = this.lastSentAt + this.spacingMs,
          Pe = Math.min(Me > ee ? Me : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        Pe !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, Pe - ee)))
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  41887: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    const Be = 1e3;

    function fe(ee, Me) {
      const Pe = performance.now() + ee;
      return 0 !== Me && Math.abs(Pe - Me) < Be ? Me : Pe
    }
  },
  39061: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ue,
      g: () => Ee,
      i: () => ke,
      l: () => Qe,
      n: () => Fe,
      r: () => ie,
      s: () => ge
    });
    var Be = Pe(26),
      fe = Pe(1551);
    const Ee = "clientGameKillfeedChanged";
    let Ne = null;

    function Qe() {
      return (0, fe.f)() ? null : Ne
    }

    function Fe() {
      Be.i.cU(Ee)
    }

    function ge(ee) {
      return Ne = ee, Fe(), () => {
        Ne === ee && (Ne = null, Fe())
      }
    }
    const Ue = "clientGameHeldItemLabelChanged";
    let Ke = null;

    function ke() {
      return (0, fe.f)() ? null : Ke
    }

    function ie(ee) {
      return Ke = ee, Be.i.cU(Ue), () => {
        Ke === ee && (Ke = null, Be.i.cU(Ue))
      }
    }
  },
  41883: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      c: () => Ne
    });
    var Be = Pe(26),
      fe = Pe(1650);
    class Ee {
      constructor(ee, Me) {
        this.sliceEvent = ee, this.slices = Me, this.seq = 0
      }
      get(ee) {
        return this.slices[ee]
      }
      set(ee, Me) {
        this.slices[ee] = Me, Be.i.cU(this.sliceEvent(ee), Me, !0)
      }
      entry(ee) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ee
        }
      }
    }

    function Ne(ee, Me) {
      return (0, fe.b)(ee.sliceEvent(Me), (() => ee.get(Me)))
    }
  },
  41855: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => zM
    });
    var Be = Pe(59);
    const fe = "bedwarsLobby";
    var Ee = Pe(3547),
      Ne = Pe(40546),
      Qe = Pe(41857),
      Fe = Pe(1251),
      ge = Pe.n(Fe),
      Ue = Pe(2306),
      Ke = Pe(1585),
      ke = Pe(2242),
      ie = Pe(1355),
      de = Pe(41871),
      me = Pe(41879),
      Oe = Pe(2261),
      Re = Pe(39165),
      ue = Pe(41883),
      Ze = Pe(349);
    const Se = "bedwarsHud:",
      re = ["Coal", "Iron Bar", "Moonstone", "Diamond"];

    function Ie(ee) {
      if ("" !== ee) return {
        "--team": (0, Ze.X)(ee),
        "--teamText": (0, Ze.Y)(ee)
      }
    }

    function De(ee) {
      return `${(0,Ze.W)(ee)} Bed`
    }

    function be(ee, Me) {
      return ee(`${Se}team_${Me}`)
    }

    function ve(ee, Me) {
      return [...ee.filter((ee => {
        let [Pe] = ee;
        return Pe === Me
      })), ...ee.filter((ee => {
        let [Pe] = ee;
        return Pe !== Me
      }))]
    }

    function ne(ee, Me) {
      return ee(`${Se}phase_${Me}`)
    }

    function Ae(ee) {
      switch (ee) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
          return null
      }
    }
    const ae = new Set(["armour", "damage", "generator"]);
    var oe = Pe(1456);
    const we = "bedwarsOverlays:";

    function Je(ee, Me) {
      const [, Pe, Be, fe, Ee] = Me;
      return "spectated" === Pe ? "" === fe ? ee(`${we}matchOver`) : ee(`${we}teamWins`, {
        team: be(ee, fe)
      }) : "win" === Pe ? ee(`${we}victory`) : 0 === Be || Ee.length <= 2 ? ee(`${we}defeat`) : ee(`${we}placeTitle`, {
        place: String(Be)
      })
    }

    function Xe(ee) {
      var Me;
      const Pe = null === (Me = (0, ue.c)(ee, "hud").wire) || void 0 === Me ? void 0 : Me[0],
        {
          wire: Be,
          lobbyAt: fe
        } = (0, ue.c)(ee, "roundEnd"),
        Ee = (0, Re.g)(fe) > 0;
      return "ended" === Pe && "roundEnd" === Be[0] && "spectated" !== Be[1] && Ee ? Be : null
    }

    function le(ee) {
      let {
        result: Me
      } = ee;
      const {
        t: Pe
      } = (0, ie.A)(), Be = Me[3];
      return (0, oe.jsxs)("div", {
        className: ge()("BedwarsResultHeading", {
          Won: "win" === Me[1]
        }),
        children: [(0, oe.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Je(Pe, Me)
        }), "" !== Be && (0, oe.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: Ie(Be),
          children: Pe(`${we}teamWins`, {
            team: be(Pe, Be)
          })
        })]
      })
    }

    function Ge(ee) {
      let {
        team: Me,
        gone: Pe = !1
      } = ee;
      return (0, oe.jsx)("span", {
        className: ge()("BedwarsBedIcon", {
          Gone: Pe
        }),
        children: (0, oe.jsx)(Oe.d, {
          itemName: De(Me),
          amount: 0
        })
      })
    }

    function Ve(ee) {
      var Me;
      let {
        store: Pe,
        variation: Be
      } = ee;
      const {
        t: fe
      } = (0, ie.A)(), Ee = (0, ue.c)(Pe, "leaderboard"), [, Ne = "", Qe = "", Fe = "", , ge = []] = null !== (Me = (0, ue.c)(Pe, "hud").wire) && void 0 !== Me ? Me : [], Ue = ve(ge.filter((ee => ee[3] > 0)), Fe);
      return (0, oe.jsx)(de.j, {
        titleId: "bedwarsBoardTitle",
        title: fe(`${we}mode_${null!==Be&&void 0!==Be?Be:"4v4v4v4"}`),
        className: `BedwarsBoard BedwarsBoardCols${Le(Ue.length)}`,
        meta: (0, oe.jsxs)(oe.Fragment, {
          children: [Ne && (0, oe.jsx)("span", {
            children: Ne
          }), Qe && (0, oe.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Qe
          })]
        }),
        children: Ue.map((ee => (0, oe.jsx)(ye, {
          team: ee,
          mine: ee[0] === Fe,
          rows: Ee.filter((Me => Me[2] === ee[0]))
        }, ee[0])))
      })
    }

    function ye(ee) {
      let {
        team: [Me, Pe, Be, , fe],
        mine: Ee,
        rows: Ne
      } = ee;
      const {
        t: Qe
      } = (0, ie.A)(), Fe = (0, me.s)(), ke = (0, me.n)(), Oe = (0, Ue.h)("lobbyLeaderboardRows"), Re = [{
        key: "name",
        header: (0, oe.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, oe.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, oe.jsx)(Ge, {
              team: Me,
              gone: "gone" === Pe
            }), be(Qe, Me), Ee && (0, oe.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Qe(`${we}you`)]
            })]
          }), (0, oe.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Pe && (0, oe.jsxs)(oe.Fragment, {
              children: [(0, oe.jsx)(Ke.c, {
                name: "check"
              }), " ", Qe(`${we}bed`)]
            }), "gone" === Pe && !fe && Qe(`${we}alive`, {
              players: String(Be)
            }), "gone" === Pe && fe && Qe(`${we}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, oe.jsx)("abbr", {
          title: Qe(`${we}kills`),
          children: Qe(`${we}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, oe.jsx)("abbr", {
          title: Qe(`${we}finalKills`),
          children: Qe(`${we}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, oe.jsx)("abbr", {
          title: Qe(`${we}bedsBroken`),
          children: Qe(`${we}bedsShort`)
        })
      }];
      return (0, oe.jsx)(de.g, {
        className: ge()("BedwarsBoardCard", {
          Mine: Ee
        }),
        columns: Re,
        teamStyle: Ie(Me),
        rows: Ne,
        getRowKey: ee => ee[0],
        renderRow: ee => {
          let [Me, Pe, , Be, fe, Ee, Ne] = ee;
          return (0, oe.jsx)(de.e, {
            playerId: Me,
            name: Fe(Pe),
            mine: Me === ke,
            dead: "alive" !== Ne,
            note: Ce(Oe[Me]),
            values: [Be, fe, Ee]
          })
        }
      })
    }

    function Le(ee) {
      return ee <= 2 || 4 === ee ? 2 : ee <= 6 ? 3 : 4
    }

    function Ce(ee) {
      var Me, Pe;
      const Be = null === ee || void 0 === ee || null === (Me = ee.values) || void 0 === Me ? void 0 : Me.rank,
        fe = null === ee || void 0 === ee || null === (Pe = ee.values) || void 0 === Pe ? void 0 : Pe.mmrDisplay;
      return void 0 === Be || void 0 === fe ? null : (0, oe.jsxs)(oe.Fragment, {
        children: [(0, oe.jsx)(ke.e, {
          text: Be
        }), " \xb7 ", (0, oe.jsx)(ke.e, {
          text: fe
        })]
      })
    }
    var We = Pe(41887);
    const Ye = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Te(ee) {
      return `bedwars:${ee}`
    }
    class xe extends ue.b {
      constructor() {
        super(Te, {
          hud: {
            wire: null,
            scheduleAt: [],
            shrinkAt: 0
          },
          lobby: {
            wire: ["none"],
            startsAt: 0
          },
          roundEnd: {
            wire: ["none"],
            lobbyAt: 0
          },
          leaderboard: [],
          finalKills: [],
          bedDestroyed: null,
          teamEliminated: null,
          eliminations: [],
          upgrade: null,
          alarm: null,
          death: null
        })
      }
      ZK(ee, Me) {
        switch (ee) {
          case "bedwarsHud":
            return this.receiveHud(Me), !0;
          case fe: {
            const ee = Me;
            return this.set("lobby", {
              wire: ee,
              startsAt: "lobby" === ee[0] ? (0, We.e)(ee[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ee = Me;
            return this.set("roundEnd", {
              wire: ee,
              lobbyAt: "roundEnd" === ee[0] ? performance.now() + ee[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard":
            return this.set("leaderboard", Me), !0;
          case "bedwarsEvent":
            return this.receiveEvent(Me), !0;
          default:
            return !1
        }
      }
      receiveHud(ee) {
        var Me;
        const Pe = this.get("hud"),
          Be = (null === (Me = Pe.wire) || void 0 === Me ? void 0 : Me[0]) === ee[0];
        if (Pe.wire && !Be && "lobby" === ee[0]) {
          for (const ee of Ye) this.set(ee, null);
          this.set("eliminations", [])
        }
        const fe = new Map(Be && Pe.wire ? Pe.wire[6].map(((ee, Me) => {
            let [Be] = ee;
            return [Be, Pe.scheduleAt[Me]]
          })) : []),
          [Ee, Ne] = ee[7];
        this.set("hud", {
          wire: ee,
          scheduleAt: ee[6].map((ee => {
            var Me;
            let [Pe, Be] = ee;
            return (0, We.e)(Be, null !== (Me = fe.get(Pe)) && void 0 !== Me ? Me : 0)
          })),
          shrinkAt: "scheduled" === Ee ? (0, We.e)(Ne, Pe.shrinkAt) : 0
        })
      }
      receiveEvent(ee) {
        switch (ee[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(ee)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(ee));
            break;
          case "teamEliminated": {
            const Me = this.entry(ee);
            this.set("teamEliminated", Me), this.set("eliminations", [...this.get("eliminations"), Me]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(ee));
            break;
          case "alarm":
            this.set("alarm", this.entry(ee));
            break;
          case "death":
            this.set("death", this.entry(ee))
        }
      }
    }
    var He = Pe(41892),
      qe = Pe(41895),
      ze = Pe(41904);

    function pe(ee) {
      let {
        store: Me,
        votes: Pe
      } = ee;
      const Be = (0, ue.c)(Me, "lobby");
      if ("lobby" !== Be.wire[0]) return null;
      const fe = Be.wire;
      return (0, oe.jsx)(He.c, {
        status: (0, oe.jsx)(ce, {
          wire: fe,
          startsAt: Be.startsAt
        }),
        cards: fe[7].length > 0 && (0, oe.jsx)(ze.b, {
          maps: fe[7],
          myVoteWeight: fe[8],
          votes: Pe,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: ee => "" === ee ? null : ee
        })
      })
    }
    const ce = (0, Be.memo)((function(ee) {
      let {
        wire: Me,
        startsAt: Pe
      } = ee;
      const [, Be, , fe, Ee, Ne, Qe] = Me, {
        t: Fe
      } = (0, ie.A)();
      return (0, oe.jsxs)(qe.l, {
        waiting: "waiting" === Be,
        startsAt: Pe,
        children: [Ne.length > 0 && (0, oe.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, oe.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Ne.map((ee => {
              let [Me, Pe, Be] = ee;
              return (0, oe.jsx)(qe.e, {
                className: "BedwarsLobbyPad",
                label: Qe === Me ? be(Fe, Me) : void 0,
                title: be(Fe, Me),
                count: Pe,
                cap: Be,
                mine: Qe === Me,
                style: Ie(Me)
              }, Me)
            }))
          }), (0, oe.jsx)(qe.m, {
            onPad: "" !== Qe
          })]
        }), 0 === Ne.length && (0, oe.jsx)(qe.i, {
          count: fe,
          max: Ee
        })]
      })
    }));
    var je = Pe(1697),
      se = Pe(39061),
      he = Pe(24),
      te = Pe(36302),
      eM = Pe(41906),
      MM = Pe(41915);

    function PM(ee) {
      let {
        moments: Me
      } = ee;
      const {
        t: Pe
      } = (0, ie.A)(), {
        isTouchScreen: Be
      } = (0, he.o)(["isTouchScreen"]), {
        bedLost: fe,
        stamp: Ee
      } = Me;
      return (0, oe.jsxs)(oe.Fragment, {
        children: [null !== fe && (0, oe.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, fe), null !== Ee && (0, oe.jsx)(MM.b, {
          place: Be ? "BelowCrosshair" : "OverHotbar",
          children: (0, oe.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, oe.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, oe.jsx)(Ke.c, {
                name: "skull"
              }), Pe(`${Se}finalKill`)]
            }), (0, oe.jsx)("span", {
              className: "SmallTextBold",
              children: Ee.victimName
            })]
          }, Ee.id)
        })]
      })
    }

    function BM(ee) {
      let {
        myTeam: Me
      } = ee;
      const {
        t: Pe
      } = (0, ie.A)();
      return (0, oe.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, oe.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, oe.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, oe.jsx)(Oe.d, {
              itemName: De(Me),
              amount: 0
            })
          }), Pe(`${Se}yourBedDestroyed`)]
        }), (0, oe.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Pe(`${Se}noMoreRespawns`)
        })]
      })
    }

    function fM(ee) {
      let {
        hud: Me,
        wire: Pe,
        moments: fe
      } = ee;
      const [Ee, Ne] = (0, Be.useState)(null), [Qe, Fe] = (0, Be.useState)(null), ge = (0, te.p)(Qe, Ee);
      (0, eM.c)(Qe, ge);
      const [, , , Ue, , Ke, ke, ie] = Pe, de = "scheduled" === ie[0] && (0 === ke.length || Me.shrinkAt < Me.scheduleAt[0]);
      return (0, oe.jsxs)("div", {
        ref: Ne,
        className: "BedwarsTopHud",
        style: null === ge ? void 0 : {
          top: ge
        },
        children: [(0, oe.jsxs)("div", {
          ref: Fe,
          className: "BedwarsTopStatus",
          children: [(0, oe.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: ve(Ke, Ue).map((ee => (0, oe.jsx)(EM, {
              team: ee,
              mine: ee[0] === Ue,
              flashing: fe.flashes.has(ee[0])
            }, ee[0])))
          }), (0, oe.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [ke.length > 0 && !de && (0, oe.jsx)(NM, {
              phase: ke[0][0],
              endsAt: Me.scheduleAt[0]
            }), "collapsing" === ie[0] && (0, oe.jsx)(QM, {
              endsAt: 0
            }), de && (0, oe.jsx)(QM, {
              endsAt: Me.shrinkAt
            })]
          })]
        }), null !== fe.bedLost && (0, oe.jsx)(BM, {
          myTeam: Ue
        }, fe.bedLost), fe.toasts.length > 0 && (0, oe.jsx)("div", {
          className: "BedwarsToasts",
          children: fe.toasts.map((ee => (0, oe.jsx)(FM, {
            toast: ee
          }, ee.id)))
        })]
      })
    }

    function EM(ee) {
      let {
        team: Me,
        mine: Pe,
        flashing: Be
      } = ee;
      const {
        t: fe
      } = (0, ie.A)(), {
        isTouchScreen: Ee
      } = (0, he.o)(["isTouchScreen"]), [Ne, Qe, Fe, Ue, ke] = Me, de = "gone" !== Qe;
      return (0, oe.jsxs)("div", {
        className: ge()("BedwarsTeamChip", {
          Mine: Pe,
          Out: ke,
          NoBed: !de && !ke,
          Flash: Be
        }),
        style: Ie(Ne),
        children: [ke && (0, oe.jsx)(Ke.c, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !ke && de && (0, oe.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, oe.jsx)(Oe.d, {
            itemName: De(Ne),
            amount: 0
          })
        }), !ke && !de && (0, oe.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Fe
        }), !ke && Ue > 1 && (0, oe.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Ue
          }, ((ee, Me) => (0, oe.jsx)("i", {
            className: ge()({
              On: Me < Fe
            })
          }, Me)))
        }), Pe && !Ee && (0, oe.jsx)("span", {
          className: "BedwarsYouTag",
          children: fe(`${Se}you`)
        })]
      })
    }

    function NM(ee) {
      let {
        phase: Me,
        endsAt: Pe
      } = ee;
      const {
        t: Be
      } = (0, ie.A)(), fe = (0, Re.g)(Pe), Ee = Ae(Me);
      return (0, oe.jsxs)("div", {
        className: ge()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Me,
          Pulse: fe <= 10
        }),
        children: [null !== Ee && (0, oe.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, oe.jsx)(Oe.d, {
            itemName: Ee,
            amount: 0
          })
        }), null === Ee && (0, oe.jsx)(Ke.c, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, oe.jsx)("span", {
          children: ne(Be, Me)
        }), (0, oe.jsx)("b", {
          children: (0, Re.c)(fe)
        })]
      })
    }

    function QM(ee) {
      let {
        endsAt: Me
      } = ee;
      const {
        t: Pe
      } = (0, ie.A)(), Be = (0, Re.g)(Me);
      return (0, oe.jsxs)("div", {
        className: ge()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Me && Be <= 10
        }),
        children: [(0, oe.jsx)(Ke.c, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, oe.jsx)("span", {
          children: Pe(0 === Me ? `${Se}arenaCollapsing` : `${Se}arenaCollapse`)
        }), 0 !== Me && (0, oe.jsx)("b", {
          children: (0, Re.c)(Be)
        })]
      })
    }

    function FM(ee) {
      let {
        toast: Me
      } = ee;
      const {
        accent: Pe,
        iconItem: Be,
        title: fe,
        sub: Ee
      } = Me, Ne = "team" in Pe ? Pe.team : null;
      return (0, oe.jsxs)("div", {
        className: ge()("BedwarsToast SmallTextBold", "tone" in Pe ? Pe.tone : "Team"),
        style: null === Ne ? void 0 : Ie(Ne),
        children: [null !== Be && (0, oe.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, oe.jsx)(Oe.d, {
            itemName: Be,
            amount: 0
          })
        }), null === Be && (0, oe.jsx)(Ke.c, {
          name: "arrow-up",
          className: "BedwarsToastIcon"
        }), (0, oe.jsx)("span", {
          className: "BedwarsToastTitle",
          children: fe
        }), "" !== Ee && (0, oe.jsx)("span", {
          className: "BedwarsToastSub",
          children: Ee
        })]
      })
    }
    var gM = Pe(340),
      UM = Pe(3529),
      KM = Pe(39134),
      kM = Pe(41922);
    const iM = "BedwarsWalletAboveBars";
    let dM = 1;

    function mM() {
      const ee = (0, UM.k)("currencyAmounts");
      return ee ? (0, oe.jsx)(KM.i, {
        placement: "statBars",
        children: (0, oe.jsx)(OM, {
          currencies: ee
        })
      }) : null
    }

    function OM(ee) {
      let {
        currencies: Me
      } = ee;
      const [Pe, fe] = (0, Be.useState)(null), [Ee, Ne] = (0, Be.useState)(null), Qe = function(ee, Me) {
        const [Pe, fe] = (0, Be.useState)(!1);
        return (0, Be.useLayoutEffect)((() => {
          const Pe = null === ee || void 0 === ee ? void 0 : ee.closest(".BottomScreenStatBarList");
          if (!ee || !Me || !Pe) return;
          const Be = () => {
            const Be = Pe.getBoundingClientRect(),
              Ee = Pe.querySelector(".BottomScreenStatBarWrapper"),
              Ne = Be.left + Me.getBoundingClientRect().width,
              Qe = Ee ? Ee.getBoundingClientRect().left - 8 : Be.right;
            fe(Qe - Ne < ee.scrollWidth)
          };
          Be();
          const Ee = new ResizeObserver(Be);
          Ee.observe(Pe), Ee.observe(ee), Ee.observe(Me);
          const Ne = new MutationObserver(Be);
          return Ne.observe(Pe, {
            childList: !0
          }), () => {
            Ee.disconnect(), Ne.disconnect()
          }
        }), [ee, Me]), (0, Be.useEffect)((() => (document.body.classList.toggle(iM, Pe), () => {
          document.body.classList.remove(iM)
        })), [Pe]), Pe
      }(Pe, Ee), Fe = function(ee) {
        var Me, Pe;
        const {
          openEverythingMenuName: fe
        } = (0, he.o)(["openEverythingMenuName"]), Ee = fe === gM.r.SHOP, [Ne, Qe] = (0, Be.useState)([]), Fe = (0, Be.useRef)({}), ge = (0, Be.useRef)({}), Ue = (0, Be.useRef)(0);
        (0, Be.useEffect)((() => {
          let Me = !1;
          for (const Ne of re) {
            var Pe, Be;
            const Qe = null !== (Pe = null === (Be = ee[Ne]) || void 0 === Be ? void 0 : Be.amount) && void 0 !== Pe ? Pe : 0,
              Ue = Fe.current[Ne];
            var fe;
            if (Fe.current[Ne] = Qe, void 0 !== Ue && Qe > Ue && !Ee) ge.current[Ne] = (null !== (fe = ge.current[Ne]) && void 0 !== fe ? fe : 0) + Qe - Ue, Me = !0
          }
          Me && (window.clearTimeout(Ue.current), Ue.current = window.setTimeout((() => {
            const ee = performance.now(),
              Me = re.flatMap((Me => {
                var Pe;
                const Be = null !== (Pe = ge.current[Me]) && void 0 !== Pe ? Pe : 0;
                return Be > 0 ? [{
                  id: dM++,
                  currency: Me,
                  amount: Be,
                  until: ee + 1200
                }] : []
              }));
            ge.current = {}, Qe((Pe => [...Pe.filter((Me => {
              let {
                until: Pe
              } = Me;
              return Pe > ee
            })), ...Me]))
          }), 600))
        }), [ee, Ee]), (0, Be.useEffect)((() => () => {
          window.clearTimeout(Ue.current)
        }), []);
        const Ke = performance.now(),
          ke = Ne.filter((ee => {
            let {
              until: Me
            } = ee;
            return Me > Ke
          }));
        return (0, kM.e)(null !== (Me = null === (Pe = ke[0]) || void 0 === Pe ? void 0 : Pe.until) && void 0 !== Me ? Me : 0), ke
      }(Me);
      return (0, oe.jsxs)(oe.Fragment, {
        children: [(0, oe.jsx)("span", {
          ref: Ne,
          className: "BedwarsWalletReach"
        }), (0, oe.jsx)("div", {
          ref: fe,
          className: ge()("BedwarsWallet", {
            AboveBars: Qe
          }),
          children: re.map((ee => {
            var Pe, Be;
            const fe = null !== (Pe = null === (Be = Me[ee]) || void 0 === Be ? void 0 : Be.amount) && void 0 !== Pe ? Pe : 0;
            return (0, oe.jsxs)("div", {
              className: ge()("BedwarsWalletChip", {
                Zero: 0 === fe
              }),
              children: [(0, oe.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, oe.jsx)(Oe.d, {
                  itemName: ee,
                  amount: 0
                })
              }), (0, oe.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: fe
              }), Fe.filter((Me => Me.currency === ee)).map((ee => (0, oe.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ee.amount}`
              }, ee.id)))]
            }, ee)
          }))
        })]
      })
    }
    let RM = 1;

    function uM(ee) {
      var Me, Pe;
      const {
        t: fe
      } = (0, ie.A)(), Ee = (0, me.s)(), Ne = (0, me.n)(), {
        isTouchScreen: Qe
      } = (0, he.o)(["isTouchScreen"]), [Fe, ge] = (0, Be.useState)([]), [Ue, Ke] = (0, Be.useState)(new Map), [ke, de] = (0, Be.useState)(null), [Oe, Re] = (0, Be.useState)(null), ue = (0, Be.useRef)(null);
      ue.current ??= ZM(ee.get("hud"));
      const re = ee => {
          const Me = performance.now();
          ge((Pe => {
            const Be = Pe.filter((ee => {
              let {
                until: Pe
              } = ee;
              return Pe > Me
            }));
            return [{
              ...ee,
              id: RM++,
              until: Me + 3e3
            }, ...Be]
          }))
        },
        Ie = ee => {
          Ke((Me => new Map(Me).set(ee, performance.now() + 1600)))
        };
      (0, je.h)(Te("bedDestroyed"), (ee => {
        if (!ee) return;
        const [, Me, Pe, , Be, , Ne] = ee.wire;
        Ne ? de({
          until: performance.now() + 2500,
          value: ee.seq
        }) : (Ie(Me), "phase" !== Pe && re({
          accent: {
            team: Me
          },
          iconItem: De(Me),
          title: fe(`${Se}bedDestroyed`, {
            team: be(fe, Me)
          }),
          sub: "" === Be ? "" : fe(`${Se}byPlayer`, {
            name: Ee(Be)
          })
        }))
      })), (0, je.h)(Te("teamEliminated"), (Me => {
        var Pe;
        const Be = null === (Pe = ee.get("hud").wire) || void 0 === Pe ? void 0 : Pe[3];
        if (!Me || Me.wire[1] === Be) return;
        const Ee = Me.wire[1];
        Ie(Ee), re({
          accent: {
            team: Ee
          },
          iconItem: De(Ee),
          title: fe(`${Se}teamEliminated`, {
            team: be(fe, Ee)
          }),
          sub: ""
        })
      })), (0, je.h)(Te("finalKills"), (ee => {
        const Me = ee.at(-1);
        Me && Me.wire[1] === Ne && Re({
          until: performance.now() + 1800,
          value: {
            id: Me.seq,
            victimName: Ee(Me.wire[5])
          }
        })
      })), (0, je.h)(Te("upgrade"), (ee => {
        if (!ee) return;
        const [, Me, Pe, Be, Qe] = ee.wire;
        if (Me === Ne) return;
        const Fe = function(ee, Me, Pe) {
          return ae.has(Me) ? ee(`${Se}upgrade_${Me}`, {
            level: (0, Ze.N)(Pe)
          }) : ee("alarm" === Me && Pe >= 2 ? `${Se}upgrade_recallAlarm` : `${Se}upgrade_${Me}`)
        }(fe, Be, Qe);
        re({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Me ? fe(`${Se}upgradeFree`, {
            upgrade: Fe
          }) : fe(`${Se}upgradeBought`, {
            name: Ee(Pe),
            upgrade: Fe
          }),
          sub: ""
        })
      })), (0, je.h)(Te("hud"), (ee => {
        var Me;
        const Pe = ZM(ee),
          Be = performance.now();
        if ("match" === (null === (Me = ee.wire) || void 0 === Me ? void 0 : Me[0]))
          for (const [Ne, Qe] of null !== (Ee = ue.current) && void 0 !== Ee ? Ee : []) {
            var Ee;
            !Pe.has(Ne) && Qe <= Be + 2e3 && re({
              accent: {
                tone: "bedsGone" === Ne ? "Red" : "Cyan"
              },
              iconItem: Ae(Ne),
              title: ne(fe, Ne),
              sub: fe(`${Se}phaseReached_${Ne}`)
            })
          }
        ue.current = Pe
      }));
      const ve = performance.now(),
        oe = Fe.filter((ee => {
          let {
            until: Me
          } = ee;
          return Me > ve
        })).slice(0, Qe ? 2 : 3),
        we = new Map([...Ue].filter((ee => {
          let [, Me] = ee;
          return Me > ve
        }))),
        Je = [...oe.map((ee => {
          let {
            until: Me
          } = ee;
          return Me
        })), ...we.values(), null !== (Me = null === ke || void 0 === ke ? void 0 : ke.until) && void 0 !== Me ? Me : 0, null !== (Pe = null === Oe || void 0 === Oe ? void 0 : Oe.until) && void 0 !== Pe ? Pe : 0].filter((ee => ee > ve));
      return (0, kM.e)(Je.length > 0 ? Math.min(...Je) : 0), {
        toasts: oe,
        flashes: we,
        bedLost: ke && ke.until > ve ? ke.value : null,
        stamp: Oe && Oe.until > ve ? Oe.value : null
      }
    }

    function ZM(ee) {
      var Me, Pe;
      return new Map((null !== (Me = null === (Pe = ee.wire) || void 0 === Pe ? void 0 : Pe[6]) && void 0 !== Me ? Me : []).map(((Me, Pe) => {
        let [Be] = Me;
        return [Be, ee.scheduleAt[Pe]]
      })))
    }

    function SM(ee, Me, Pe, Be) {
      const fe = null === Me.victim.id ? function(ee) {
        const Me = /^_?(\w+) Bed$/.exec(ee);
        return Me ? (0, Ze.L)(Me[1]) : null
      }(Me.withItem) : null;
      if (null !== fe) {
        var Ee;
        return {
          tag: null,
          className: fe === (null === (Ee = ee.get("hud").wire) || void 0 === Ee ? void 0 : Ee[3]) ? "BedwarsBedRow BedwarsMine" : "BedwarsBedRow",
          victimName: Be(`${Se}bedRow`, {
            team: be(Be, fe)
          })
        }
      }
      const Ne = Me.killer.id !== Me.victim.id && ee.get("leaderboard").some((ee => {
        let [Pe] = ee;
        return Pe === Me.killer.id
      }));
      return ee.get("finalKills").some((ee => {
        let {
          at: Be,
          wire: fe
        } = ee;
        return fe[4] === Me.victim.id && (!Ne || fe[1] === Me.killer.id) && Math.abs(Be - Pe) < 1e3
      })) ? {
        tag: Be(`${Se}finalTag`),
        className: null,
        victimName: null
      } : null
    }

    function rM(ee) {
      let {
        store: Me
      } = ee;
      const Pe = (0, ue.c)(Me, "hud"),
        fe = (0, me.o)(),
        Ee = uM(Me),
        {
          t: Ne
        } = (0, ie.A)();
      ! function(ee, Me) {
        (0, Be.useEffect)((() => (0, se.s)({
          mark: (Pe, Be) => SM(ee, Pe, Be, Me)
        })), [ee, Me]), (0, je.h)(Te("finalKills"), se.n)
      }(Me, Ne);
      const Qe = Pe.wire;
      if (!Qe || "match" !== Qe[0] || fe) return null;
      const Fe = Qe[4];
      return (0, oe.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, oe.jsx)(fM, {
          hud: Pe,
          wire: Qe,
          moments: Ee
        }), !Fe && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)(mM, {}), (0, oe.jsx)(PM, {
            moments: Ee
          })]
        })]
      })
    }
    var IM = Pe(41930),
      DM = Pe(36294),
      bM = Pe(41933),
      vM = Pe(41941);
    const nM = {
      void: `${we}diedVoid`,
      fall: `${we}diedFall`,
      mob: `${we}diedMob`,
      other: "respawnPage:youDied"
    };

    function AM(ee) {
      var Me;
      let {
        store: Pe,
        state: Be
      } = ee;
      const {
        t: fe
      } = (0, ie.A)(), Ee = (0, me.s)(), Ne = (0, vM.b)((0, ue.c)(Pe, "death"), Be.alive), Qe = (0, ue.c)(Pe, "hud").wire, Fe = Xe(Pe);
      (0, DM.d)(Be.showing);
      const [, Ue = "other", Ke = "", ke = "", de = "", Re = "", Ze = []] = null !== Ne && void 0 !== Ne ? Ne : [], Se = "player" === Ue && "" !== Ke, re = null === Qe || void 0 === Qe || null === (Me = Qe[5].find((ee => {
        let [Me] = ee;
        return Me === Qe[3]
      }))) || void 0 === Me ? void 0 : Me[1], De = Se && (0, oe.jsxs)(oe.Fragment, {
        children: [Re && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, oe.jsx)(Oe.d, {
              itemName: Re,
              amount: 0
            })
          }), (0, oe.jsx)("span", {
            children: Re
          }), (0, oe.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, oe.jsx)(Ge, {
          team: de
        }), (0, oe.jsx)("span", {
          children: be(fe, de)
        })]
      }), ve = !Se && "" !== ke && fe(`${we}lastHitBy`, {
        name: Ee(ke)
      });
      return (0, oe.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Se ? Ie(de) : void 0,
        children: [Fe && (0, oe.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, oe.jsx)(le, {
            result: Fe
          })
        }), (0, oe.jsx)(bM.c, {
          killerId: Se ? Ke : null,
          eyebrow: Se && fe(`${we}killedBy`),
          title: Se ? Ee(ke) : fe(nM["player" === Ue ? "other" : Ue]),
          detail: De || ve,
          state: Be
        }), (0, oe.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Qe && re && (0, oe.jsxs)("span", {
            className: ge()("BedwarsDeathChip SmallTextBold", "gone" === re ? "Bad" : "Good"),
            children: [(0, oe.jsx)(Ge, {
              team: Qe[3],
              gone: "gone" === re
            }), fe("gone" === re ? `${we}bedGoneLastLife` : `${we}bedSafe`)]
          }), Ne && Ze.map((ee => (0, oe.jsx)(aM, {
            loss: ee
          }, ee[0]))), Ne && 0 === Ze.length && (0, oe.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: fe(`${we}nothingLost`)
          })]
        }), (0, oe.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: Be.status
        })]
      })
    }

    function aM(ee) {
      let {
        loss: [Me, Pe, Be]
      } = ee;
      const {
        t: fe
      } = (0, ie.A)();
      return (0, oe.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== Be && (0, oe.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, oe.jsx)(Oe.d, {
            itemName: `${Be} ${Me}`,
            amount: 0
          })
        }), fe(`${we}tool_${Me}`), ": ", (0, oe.jsx)("s", {
          children: Pe
        }), "" !== Be && ` \u2192 ${Be}`]
      })
    }

    function oM(ee) {
      var Me;
      let {
        store: Pe,
        actions: Be,
        showing: fe
      } = ee;
      const {
        t: Ee
      } = (0, ie.A)(), Ne = (0, ue.c)(Pe, "hud").wire, Qe = (0, ue.c)(Pe, "eliminations"), Fe = (0, ue.c)(Pe, "leaderboard"), ge = Xe(Pe), Ue = (0, me.n)(), ke = null !== Ne && (null !== ge || "match" === Ne[0] && Ne[4]) && "" !== Ne[3];
      if ((0, DM.d)(fe && ke), !Ne || !ke) return (0, oe.jsx)(oe.Fragment, {
        children: Be
      });
      const de = Ne[3],
        Oe = null === (Me = Qe.find((ee => ee.wire[1] === de))) || void 0 === Me ? void 0 : Me.wire,
        Re = Fe.find((ee => ee[0] === Ue));
      return (0, oe.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, oe.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [ge && (0, oe.jsx)(le, {
            result: ge
          }), !ge && (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, oe.jsx)(Ke.c, {
                name: "skull"
              }), Ee(`${we}eliminated`)]
            }), (0, oe.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [Oe && (0, oe.jsxs)(oe.Fragment, {
                children: ["#", Oe[2], " ", (0, oe.jsx)("span", {
                  children: Ee(`${we}ofTeams`, {
                    teams: String(Oe[3])
                  })
                })]
              }), !Oe && (0, oe.jsx)("span", {
                children: Ee(`${we}teamPlaysOn`)
              })]
            })]
          }), Re && (0, oe.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, oe.jsx)(me.j, {
              value: String(Re[4]),
              label: Ee(`${we}finalKills`)
            }), (0, oe.jsx)(me.j, {
              value: String(Re[5]),
              label: Ee(`${we}bedsBroken`)
            }), (0, oe.jsx)(me.j, {
              value: String(Re[3]),
              label: Ee(`${we}kills`)
            })]
          })]
        }), (0, oe.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Be
        })]
      })
    }
    var wM = Pe(2516),
      JM = Pe(36260),
      XM = Pe(39136),
      lM = Pe(39142),
      GM = Pe(1702),
      VM = Pe(36108),
      yM = Pe(5522),
      LM = Pe(41936);

    function CM(ee) {
      var Me;
      let {
        store: Pe
      } = ee;
      const fe = (0, ue.c)(Pe, "roundEnd"),
        [Ee, , , Ne = ""] = null !== (Me = (0, ue.c)(Pe, "hud").wire) && void 0 !== Me ? Me : [],
        Qe = (0, Ue.h)("localPlayerAlive"),
        Fe = (0, Re.g)(fe.lobbyAt),
        ge = (0, me.o)(),
        [Ke, ke] = (0, Be.useState)(0),
        {
          isUiHidden: ie
        } = (0, he.o)(["isUiHidden"]),
        de = !1 === (0, XM.h)(),
        Oe = "roundEnd" === fe.wire[0] && "ended" === Ee && Qe && Fe > 0 && !ge && Ke !== fe.lobbyAt && !ie && de;
      return (0, DM.k)(Oe), (0, oe.jsx)(VM.d, {
        showing: Oe,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === fe.wire[0] && (0, oe.jsx)(WM, {
          wire: fe.wire,
          myTeam: Ne,
          secondsLeft: Fe,
          close: () => {
            ke(fe.lobbyAt)
          }
        })
      })
    }

    function WM(ee) {
      let {
        wire: Me,
        myTeam: Pe,
        secondsLeft: fe,
        close: Ee
      } = ee;
      const {
        t: Ne
      } = (0, ie.A)(), Qe = (0, lM.c)(), Fe = (0, JM.i)(), [Ue] = (0, Be.useState)((() => performance.now())), ke = (0, DM.j)(Ue), [, de, , Oe, Re, ue, Ze, Se, re, De] = Me;
      return (0, oe.jsx)(yM.c, {
        close: Ee,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, oe.jsxs)("section", {
          className: ge()("BedwarsResults", "win" === de ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, oe.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, oe.jsx)(me.f, {
              children: Je(Ne, Me)
            }), "spectated" !== de && "" !== Oe && (0, oe.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: Ie(Oe),
              children: Ne(`${we}teamWins`, {
                team: be(Ne, Oe)
              })
            })]
          }), (0, oe.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [ue && (0, oe.jsx)(YM, {
              mvp: ue
            }), "spectated" !== de && (0, oe.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, oe.jsx)(me.j, {
                value: String(Se),
                label: Ne(`${we}finalKills`)
              }), (0, oe.jsx)(me.j, {
                value: String(re),
                label: Ne(`${we}bedsBroken`)
              }), (0, oe.jsx)(me.j, {
                value: String(Ze),
                label: Ne(`${we}kills`)
              })]
            }), Re.length > 0 && (0, oe.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Re.map((ee => (0, oe.jsx)(TM, {
                entry: ee,
                mine: ee[0] === Pe && "spectated" !== de
              }, ee[0])))
            })]
          }), (0, oe.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, oe.jsxs)(GM.K, {
              onClick: wM.g,
              disabled: !ke,
              touchPressOn: "pointerup",
              children: [(0, oe.jsx)(Ke.c, {
                name: "door-open"
              }), " ", Ne(`${we}leave`)]
            }), (0, oe.jsx)(GM.h, {
              onClick: Ee,
              disabled: !ke,
              touchPressOn: "pointerup",
              children: Ne("sessionBasedGame:stayInLobby")
            }), (0, oe.jsxs)(GM.o, {
              className: "BedwarsResultsPlayAgain",
              onClick: Qe,
              disabled: !ke,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, oe.jsx)(LM.c, {
                secondsLeft: fe,
                totalSeconds: Math.round(De / 1e3),
                done: !1
              }), Ne("respawnPage:playAgain")]
            })]
          }), null !== Fe && (0, oe.jsx)(JM.h, {
            offer: Fe
          })]
        })
      })
    }

    function YM(ee) {
      let {
        mvp: [Me, Pe, Be, , , fe, Ee]
      } = ee;
      const {
        t: Ne
      } = (0, ie.A)(), Qe = (0, me.s)();
      return (0, oe.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: Ie(Be),
        children: [(0, oe.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, oe.jsx)(Ke.c, {
            name: "crown"
          })
        }), (0, oe.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, oe.jsx)(me.e, {
            playerId: Me
          })
        }), (0, oe.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Ne(`${we}mvp`)
        }), (0, oe.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Qe(Pe)
        }), (0, oe.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Ne(`${we}mvpStats`, {
            finalKills: String(fe),
            beds: String(Ee)
          })
        })]
      })
    }

    function TM(ee) {
      let {
        entry: [Me, Pe],
        mine: Be
      } = ee;
      const {
        t: fe
      } = (0, ie.A)();
      return (0, oe.jsxs)("li", {
        className: ge()("BedwarsResultsPlace SmallTextBold", {
          Mine: Be
        }),
        style: Ie(Me),
        children: [(0, oe.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Pe]
        }), (0, oe.jsx)(Ge, {
          team: Me
        }), (0, oe.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: be(fe, Me)
        })]
      })
    }

    function xM(ee) {
      var Me, Pe;
      let {
        store: fe
      } = ee;
      const Ne = "lobby" !== (null !== (Me = null === (Pe = (0, ue.c)(fe, "hud").wire) || void 0 === Pe ? void 0 : Pe[0]) && void 0 !== Me ? Me : "lobby");
      return (0, IM.d)(Ne), (0, Be.useEffect)((() => {
        const ee = (0, Ee.R)((ee => (0, oe.jsx)(AM, {
            store: fe,
            state: ee
          }))),
          Me = (0, Ee.K)(((ee, Me) => (0, oe.jsx)(oM, {
            store: fe,
            actions: ee,
            showing: Me
          })));
        return () => {
          ee(), Me()
        }
      }), [fe]), (0, oe.jsx)(CM, {
        store: fe
      })
    }

    function HM(ee) {
      return (0, oe.jsxs)(oe.Fragment, {
        children: [(0, oe.jsx)(rM, {
          ...ee
        }), (0, oe.jsx)(xM, {
          ...ee
        }), (0, oe.jsx)(pe, {
          ...ee
        })]
      })
    }
    const qM = "BedwarsUi",
      zM = function(ee, Me, Pe) {
        let Fe;
        const ge = new xe;
        let Ue = null,
          Ke = null;
        return {
          plugins: {
            placeAgainstBeds: (0, Ne.b)()
          },
          onCreate: ee => {
            Fe = ee, document.body.classList.add(qM), Ke = (0, Qe.d)(Fe), Ue = (0, Ee.S)((0, Be.createElement)(HM, {
              store: ge,
              votes: Ke
            }), {
              content: (0, Be.createElement)(Ve, {
                store: ge,
                variation: Pe
              })
            })
          },
          onClose: () => {
            var ee, Me;
            document.body.classList.remove(qM), null === (ee = Ue) || void 0 === ee || ee(), Ue = null, null === (Me = Ke) || void 0 === Me || Me.dispose(), Ke = null
          },
          onReceivedMessageFromServer: (ee, Me) => {
            if (ge.ZK(ee, Me), ee === fe) {
              var Pe;
              const ee = ge.get("lobby").wire;
              null === (Pe = Ke) || void 0 === Pe || Pe.onCards("lobby" === ee[0] ? ee[7] : [])
            }
          },
          onPlayerAltAction: (ee, Me, Pe, Be, fe, Ee) => {
            ((ee, Me) => {
              if (!Me || "Mesh" !== Fe.getEntityType(Me)) return;
              const Pe = Fe.getEntityName(Me);
              "Upgrades" === Pe ? Fe.openShop(ee, !1, "Upgrades") : "Items" === Pe && Fe.openShop(ee, !1, "Recommended")
            })(ee, Ee)
          }
        }
      }
  },
  40546: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe
    });
    var Be = Pe(349),
      fe = Pe(39405),
      Ee = Pe(5458);
    const Ne = ["Leaf Bed", "_Leaf Bed Head", ...Be.Gc.flatMap((ee => [`${ee} Bed`, `_${ee} Bed Head`, `${ee} Strongbed`, `_${ee} Strongbed Head`]))];

    function Qe() {
      let ee;
      return {
        onCreate(Me) {
          ee = Me
        },
        altVetoBlocks: Ne,
        onPlayerAttemptAltAction(Me, Pe, Be, Ne, Qe, Fe) {
          var ge;
          if ((0, fe.e)(ee.getMetaInfo(Qe).rootName) && !ee.isEntityInteractable(Fe) && (0, Ee.f)(null === (ge = ee.Pfe(Me)) || void 0 === ge ? void 0 : ge.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  41915: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(39134),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        place: Me,
        hidden: Pe = !1,
        children: Be
      } = ee;
      return "OverHotbar" !== Me ? (0, Ne.jsx)("div", {
        className: fe()("ClientGameCentreSlot", Me, {
          Hidden: Pe
        }),
        children: Be
      }) : (0, Ne.jsx)(Ee.i, {
        children: (0, Ne.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Ne.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Be
          })
        })
      })
    }
  },
  41892: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe
    });
    var Be = Pe(39134),
      fe = Pe(2306),
      Ee = Pe(41879),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        status: Me,
        cards: Pe
      } = ee;
      const Qe = (0, fe.h)("localPlayerAlive");
      return (0, Ee.o)() ? null : (0, Ne.jsxs)(Ne.Fragment, {
        children: [Me, Qe && Pe && (0, Ne.jsx)(Be.i, {
          children: Pe
        })]
      })
    }
  },
  41895: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => me,
      i: () => Re,
      l: () => ie,
      m: () => Oe
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1585),
      Qe = Pe(36302),
      Fe = Pe(39165),
      ge = Pe(24),
      Ue = Pe(1355),
      Ke = Pe(1456);
    const ke = 10;

    function ie(ee) {
      let {
        waiting: Me,
        startsAt: Pe,
        children: fe
      } = ee;
      const [Ee, Ne] = (0, Be.useState)(null), [Fe, ge] = (0, Be.useState)(null), Ue = (0, Qe.p)(Ee, Fe);
      return (0, Ke.jsx)("div", {
        ref: ge,
        className: "LobbyStatusContainer",
        style: null === Ue ? void 0 : {
          top: Ue
        },
        children: (0, Ke.jsxs)("div", {
          ref: Ne,
          className: "LobbyStatus",
          children: [(0, Ke.jsx)(de, {
            waiting: Me,
            startsAt: Pe
          }), void 0 !== fe && (0, Ke.jsx)("div", {
            className: "LobbyStatusRow",
            children: fe
          })]
        })
      })
    }

    function de(ee) {
      let {
        waiting: Me,
        startsAt: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ue.A)(), fe = (0, Fe.g)(Me ? 0 : Pe);
      return (0, Ke.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Me && (0, Ke.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: Be("clientGameLobby:waiting")
        }), !Me && (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Be("clientGameLobby:startingIn")
          }), (0, Ke.jsx)("span", {
            className: Ee()("LobbyCountdownTime", {
              Soon: fe < ke
            }),
            children: (0, Fe.c)(fe)
          })]
        })]
      })
    }

    function me(ee) {
      let {
        count: Me,
        cap: Pe,
        mine: Be,
        style: fe,
        label: Ne,
        className: Qe,
        title: Fe
      } = ee;
      const {
        t: ge
      } = (0, Ue.A)();
      return (0, Ke.jsxs)("span", {
        className: Ee()("LobbyPad", Qe, {
          Mine: Be,
          Full: Me >= Pe
        }),
        style: fe,
        title: Fe,
        children: [Ne, (0, Ke.jsx)("span", {
          className: "LobbyPadCount",
          children: ge("clientGameLobby:teamCount", {
            count: Me,
            cap: Pe
          })
        })]
      })
    }

    function Oe(ee) {
      let {
        onPad: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ue.A)(), {
        isTouchScreen: Be
      } = (0, ge.o)(["isTouchScreen"]);
      return (0, Ke.jsx)("span", {
        className: "LobbyTeamHint",
        children: Pe(Be ? "clientGameLobby:teamHintTouch" : Me ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Re(ee) {
      let {
        count: Me,
        max: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ue.A)();
      return (0, Ke.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Ke.jsx)(Ne.c, {
          name: "user-group"
        }), Be("clientGameLobby:players", {
          count: Me,
          max: Pe
        })]
      })
    }
  },
  41857: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      d: () => Fe
    });
    var Be = Pe(41863),
      fe = Pe(26),
      Ee = Pe(41147);
    const Ne = "clientGame:mapVote";
    class Qe {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ee.d;
        this.cU = ee, this.sendCommand = Me, this.pacer = Pe, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = ee => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: ee
          }), this.flush()
        }, this.setHidden = ee => {
          this.set({
            ...this.view,
            hidden: ee
          })
        }, this.flush = () => {
          const ee = this.view.pending;
          this.unsent && null !== ee && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`${Be.e} ${ee}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== ee || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = Pe.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onCards(ee) {
        const Me = ee.map((ee => ee[0])).join("\n");
        if (Me !== this.cardsKey) return this.cardsKey = Me, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Pe = this.view.pending;
        if (null === Pe) return;
        const Be = ee.find((ee => ee[0] === Pe));
        (!Be || Be[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.unsubscribePacer(), this.pacer.dispose(), this.clearPendingTimer()
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ee) {
        this.view = ee, this.cU(ee)
      }
    }

    function Fe(ee) {
      return new Qe((ee => {
        fe.i.cU(Ne, ee, !0)
      }), (Me => {
        ee.sendCommand(Me)
      }))
    }
  },
  41904: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ae
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(3276),
      Qe = Pe(41863),
      Fe = Pe(3168),
      ge = Pe(1585),
      Ue = Pe(3191),
      Ke = Pe(2381),
      ke = Pe(3186),
      ie = Pe(1702),
      de = Pe(6053),
      me = Pe(3448),
      Oe = Pe(2317),
      Re = Pe(5533),
      ue = Pe(3817),
      Ze = Pe(1697),
      Se = Pe(24),
      re = Pe(2306),
      Ie = Pe(1355),
      De = Pe(1727),
      be = Pe(41857),
      ve = Pe(1456);
    const ne = "MapVoteStripOpen",
      Ae = 8;

    function ae(ee) {
      var Me, Pe, fe, de, me;
      let {
        maps: re,
        myVoteWeight: Ae,
        votes: ae,
        imageDir: we,
        mutationLabel: Je,
        className: Xe
      } = ee;
      const {
        t: le
      } = (0, Ie.A)(), Ge = (0, Fe.usePurchasesAllowed)(), Ve = Ae > 1, ye = !Ve && Ge && (0, Ue.b)(Date.now()), Le = (0, Ze.i)(be.b, ae.getView()), {
        isTouchScreen: Ce,
        openInGameMenuName: We,
        openEverythingMenuName: Ye
      } = (0, Se.o)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), Te = null !== We || null !== Ye, xe = (0, ue.e)();
      (0, Re.b)(!0, !Ce && !Le.hidden && !Te && !xe, "mapVoteStrip", !0), (0, Be.useEffect)((() => {
        if (!Le.hidden && !Ce) return document.body.classList.add(ne), () => {
          document.body.classList.remove(ne)
        }
      }), [Le.hidden, Ce]);
      const He = null !== (Me = null !== (Pe = Le.pending) && void 0 !== Pe ? Pe : null === (fe = re.find((ee => ee[6]))) || void 0 === fe ? void 0 : fe[0]) && void 0 !== Me ? Me : null,
        qe = null !== (de = null === (me = re.find((ee => ee[0] === He))) || void 0 === me ? void 0 : me[1]) && void 0 !== de ? de : null;
      return Le.hidden ? (0, ve.jsxs)("button", {
        type: "button",
        className: "MapVoteChip",
        "data-over-keys": "",
        ...(0, De.d)((() => {
          ae.setHidden(!1)
        }), "pointerup"),
        children: [(0, ve.jsx)("span", {
          className: "MapVoteChipLabel",
          children: le("clientGameLobby:mapVote")
        }), (0, ve.jsx)("span", {
          className: "MapVoteChipVote",
          children: null !== qe && void 0 !== qe ? qe : le("clientGameLobby:notVoted")
        }), !Ce && (0, ve.jsxs)("span", {
          className: "MapVoteChipShop",
          children: [le("clientGameLobby:voteInShop"), (0, ve.jsx)(Oe.e, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, ve.jsx)(ge.c, {
          name: "angle-up"
        })]
      }) : (0, ve.jsxs)("div", {
        className: Ee()("MapVoteStrip", Xe, {
          Touch: Ce
        }),
        "data-over-keys": "",
        children: [(0, ve.jsxs)("div", {
          className: "MapVoteHeader",
          children: [(0, ve.jsx)("span", {
            className: "MapVoteTitle",
            children: le(Ce && ye ? "clientGameLobby:mapVote" : "clientGameLobby:voteTitle")
          }), (0, ve.jsx)("span", {
            className: "MapVoteHint",
            children: le("clientGameLobby:voteHint")
          }), ye && (0, ve.jsxs)(ie.y, {
            className: "MapVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, ke.q)("mapVotes", "hyperLimit")
            },
            children: [(0, ve.jsx)(Ke.c, {}), le(Ce ? "clientGameLobby:hyperUpsellShort" : "clientGameLobby:hyperUpsell", {
              weight: Ne.c
            })]
          }), (0, ve.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, De.d)((() => {
              ae.setHidden(!0)
            }), "pointerup"),
            children: [le("clientGameLobby:hide"), (0, ve.jsx)(ge.c, {
              name: "angle-down"
            })]
          })]
        }), (0, ve.jsx)("div", {
          className: "MapVoteCards",
          style: {
            "--map-cards": re.length
          },
          children: re.map(((ee, Me) => (0, ve.jsx)(oe, {
            map: ee,
            chance: (0, Qe.g)(re, Me),
            mine: He === ee[0],
            doubleVote: Ve,
            onVote: ae.vote,
            showHeads: !Ce,
            imageDir: we,
            mutationLabel: Je(ee[3])
          }, ee[0])))
        })]
      })
    }

    function oe(ee) {
      let {
        map: Me,
        chance: Pe,
        mine: fe,
        doubleVote: Qe,
        onVote: Fe,
        showHeads: Ue,
        imageDir: ke,
        mutationLabel: ie
      } = ee;
      const {
        t: me
      } = (0, Ie.A)(), [Oe, Re, ue, , Ze, , , Se, re] = Me, [be, ne] = (0, Be.useState)(!1);
      return (0, ve.jsxs)("button", {
        type: "button",
        className: Ee()("MapVoteCard", {
          Mine: fe
        }),
        "aria-pressed": fe,
        ...(0, De.d)((() => {
          fe || Fe(Oe)
        }), "pointerup"),
        children: [(0, ve.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== re && (0, ve.jsx)(de.b, {
            game: {
              schematicId: re
            }
          }), null === re && !be && (0, ve.jsx)("img", {
            alt: "",
            src: `/textures/games/${ke}/${ue}`,
            onError: () => {
              ne(!0)
            }
          }), Ze && (0, ve.jsx)("span", {
            className: "MapVoteCardNew",
            children: me("clientGameLobby:new")
          }), null !== ie && (0, ve.jsx)("span", {
            className: "MapVoteCardMutation",
            children: ie
          }), fe && (0, ve.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, ve.jsx)(ge.c, {
              name: "check"
            })
          })]
        }), (0, ve.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, ve.jsx)("span", {
            className: "MapVoteCardName",
            children: Re
          }), fe && Qe && (0, ve.jsxs)("span", {
            className: "MapVoteCardHyper",
            title: me("clientGameLobby:hyperVote", {
              weight: Ne.c
            }),
            children: [(0, ve.jsx)(Ke.c, {}), me("clientGameLobby:hyperVoteMark", {
              weight: Ne.c
            })]
          }), (0, ve.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Se.length, (0, ve.jsx)(ge.c, {
              name: "user"
            })]
          })]
        }), (0, ve.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, ve.jsx)("i", {
            style: {
              width: `${Pe}%`
            }
          })
        }), (0, ve.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Ue && (0, ve.jsx)(we, {
            voters: Se
          }), (0, ve.jsx)("span", {
            className: "MapVoteCardChance",
            children: me("clientGameLobby:chance", {
              percent: Pe
            })
          })]
        })]
      })
    }

    function we(ee) {
      let {
        voters: Me
      } = ee;
      const Pe = (0, re.h)("players");
      return (0, ve.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Me.slice(0, Ae).map((ee => {
          var Me;
          const Be = null === (Me = Pe.byId[ee]) || void 0 === Me ? void 0 : Me.cosmetics;
          return Be && (0, ve.jsx)(me.c, {
            cosmetics: Be
          }, ee)
        }))
      })
    }
  },
  41871: (ee, Me, Pe) => {
    Pe.d(Me, {
      j: () => ke,
      e: () => de,
      g: () => ie
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1585),
      Ne = Pe(1702),
      Qe = Pe(5522),
      Fe = Pe(6061),
      ge = Pe(3547),
      Ue = Pe(41879),
      Ke = Pe(1456);

    function ke(ee) {
      let {
        titleId: Me,
        title: Pe,
        meta: Be,
        className: Fe,
        children: Ue,
        footer: ke
      } = ee;
      return (0, Ke.jsx)(Qe.c, {
        close: ge.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Ke.jsxs)("section", {
          className: fe()("MatchBoard", Fe),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Me,
          children: [(0, Ke.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [(0, Ke.jsxs)("h2", {
              id: Me,
              className: "SmallTextBold",
              children: [(0, Ke.jsx)(Ee.c, {
                name: "list"
              }), Pe]
            }), (0, Ke.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Be
            }), (0, Ke.jsx)(Ne.n, {
              className: "MatchBoardClose",
              onClick: ge.r
            })]
          }), (0, Ke.jsx)("div", {
            className: "MatchBoardColumns",
            children: Ue
          }), ke && (0, Ke.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: ke
          })]
        })
      })
    }

    function ie(ee) {
      let {
        columns: Me,
        teamStyle: Pe,
        rows: Be,
        getRowKey: Ee,
        renderRow: Ne,
        className: Qe
      } = ee;
      return (0, Ke.jsx)("div", {
        className: fe()("MatchBoardColumn", Qe),
        style: Pe,
        children: (0, Ke.jsx)(Fe.c, {
          className: fe()("MatchBoardTable", {
            Team: void 0 !== Pe
          }),
          columns: Me,
          rows: Be,
          getRowKey: Ee,
          renderRow: Ne
        })
      })
    }

    function de(ee) {
      let {
        playerId: Me,
        name: Pe,
        mine: Be,
        dead: Ee,
        values: Ne,
        lead: Qe,
        note: Fe,
        style: ge
      } = ee;
      return (0, Ke.jsxs)("tr", {
        className: fe()({
          Mine: Be,
          Dead: Ee
        }),
        style: ge,
        children: [(0, Ke.jsx)("td", {
          children: (0, Ke.jsxs)("span", {
            className: "MatchBoardName",
            children: [Qe, (0, Ke.jsx)(Ue.e, {
              playerId: Me
            }), (0, Ke.jsx)("span", {
              className: "MatchBoardNameText",
              children: Pe
            }), Fe && (0, Ke.jsx)("small", {
              className: "MatchBoardNote",
              children: Fe
            })]
          })
        }), Ne.map(((ee, Me) => (0, Ke.jsx)("td", {
          children: ee
        }, Me)))]
      })
    }
  },
  41936: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ge
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1585),
      Ne = Pe(1456);
    const Qe = 19,
      Fe = 2 * Math.PI * Qe;

    function ge(ee) {
      let {
        secondsLeft: Me,
        totalSeconds: Pe,
        done: Be,
        className: ge
      } = ee;
      const Ue = Pe > 0 ? Math.min(1, Me / Pe) : 0;
      return (0, Ne.jsxs)("div", {
        className: fe()("MatchCountdownRing", ge),
        children: [(0, Ne.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Ne.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Qe
          }), (0, Ne.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Qe,
            strokeDasharray: Fe,
            strokeDashoffset: Fe * (1 - (Be ? 0 : Ue))
          })]
        }), (0, Ne.jsxs)("b", {
          className: "FullyFancyText",
          children: [Be && (0, Ne.jsx)(Ee.c, {
            name: "check"
          }), !Be && Me]
        })]
      })
    }
  },
  41933: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe
    });
    var Be = Pe(1585),
      fe = Pe(41936),
      Ee = Pe(41879),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        killerId: Me,
        eyebrow: Pe,
        title: Qe,
        detail: Fe,
        state: ge
      } = ee;
      return (0, Ne.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Me && (0, Ne.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Ne.jsx)(Ee.e, {
            playerId: Me
          })
        }), null === Me && (0, Ne.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Ne.jsx)(Be.c, {
            name: "skull"
          })
        }), (0, Ne.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Pe && (0, Ne.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Pe
          }), (0, Ne.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Qe
          }), Fe && (0, Ne.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Fe
          })]
        }), (0, Ne.jsx)(fe.c, {
          secondsLeft: ge.secondsLeft,
          totalSeconds: ge.totalSeconds,
          done: ge.alive || ge.secondsLeft <= 0
        })]
      })
    }
  },
  41879: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ke,
      f: () => me,
      j: () => de,
      n: () => ke,
      o: () => ie,
      s: () => Ue
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(2306),
      Qe = Pe(3448),
      Fe = Pe(1426),
      ge = Pe(1456);

    function Ue() {
      const ee = (0, Ne.h)("hiddenPlayerNames");
      return (0, Be.useCallback)((Me => "" === Me ? "" : (0, Fe.g)(Me, ee)), [ee])
    }

    function Ke(ee) {
      var Me;
      let {
        playerId: Pe
      } = ee;
      const Be = null === (Me = (0, Ne.h)("players").byId[Pe]) || void 0 === Me ? void 0 : Me.cosmetics;
      return (0, ge.jsx)(Qe.c, {
        cosmetics: null !== Be && void 0 !== Be ? Be : {}
      })
    }

    function ke() {
      return (0, Ne.e)("players", (ee => ee.localId))
    }

    function ie() {
      return (0, Ne.e)("connectedGame", (ee => ee.replay))
    }

    function de(ee) {
      let {
        icon: Me,
        value: Pe,
        label: Be,
        gold: fe = !1
      } = ee;
      return (0, ge.jsxs)("div", {
        className: "MatchStat",
        children: [(0, ge.jsxs)("b", {
          className: Ee()("FullyFancyText", {
            Gold: fe
          }),
          children: [Me, Pe]
        }), (0, ge.jsx)("span", {
          className: "SmallTextBold",
          children: Be
        })]
      })
    }

    function me(ee) {
      let {
        children: Me
      } = ee;
      return (0, ge.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Me
      })
    }
  },
  41930: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(3547);

    function Ee(ee) {
      (0, Be.useEffect)((() => {
        if (!ee) return;
        const Me = (0, fe.L)(fe.I);
        return () => {
          Me(), (0, fe.n)()
        }
      }), [ee])
    }
  },
  41941: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    var Be = Pe(59);
    const fe = 3e3;

    function Ee(ee, Me) {
      var Pe;
      const Ee = (0, Be.useRef)(performance.now()),
        Ne = (0, Be.useRef)(Me);
      !Me && Ne.current && (Ee.current = performance.now()), Ne.current = Me;
      const Qe = (0, Be.useRef)(null);
      return ee && ee.at >= Ee.current - fe && (Qe.current = {
        diedAt: Ee.current,
        wire: ee.wire
      }), (null === (Pe = Qe.current) || void 0 === Pe ? void 0 : Pe.diedAt) === Ee.current ? Qe.current.wire : null
    }
  },
  41906: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Fe
    });
    var Be = Pe(59),
      fe = Pe(36302),
      Ee = Pe(2034);
    const Ne = "--clientGameKillfeedOffset",
      Qe = .3;

    function Fe(ee, Me) {
      (0, Be.useLayoutEffect)((() => {
        if (!ee || null === Me) return;
        let Pe = null;
        const Be = ee => {
            Pe = ee, null === ee ? document.body.style.removeProperty(Ne) : document.body.style.setProperty(Ne, `${ee}px`)
          },
          Fe = () => {
            var Me;
            const Ne = document.querySelector(".InGameUi .Killfeed");
            if (!Ne) return void Be(null);
            const Fe = Qe * (0, Ee.getRemInPx)(),
              ge = Ne.getBoundingClientRect().top - (null !== (Me = Pe) && void 0 !== Me ? Me : Fe);
            Be(Math.max(Math.ceil(Fe), Math.ceil(ee.getBoundingClientRect().bottom + fe.e - ge)))
          },
          ge = new ResizeObserver(Fe);
        ge.observe(ee);
        const Ue = document.querySelector(`.InGameUi .${fe.k}`);
        return Ue && ge.observe(Ue), Fe(), window.addEventListener("resize", Fe), () => {
          ge.disconnect(), window.removeEventListener("resize", Fe), Be(null)
        }
      }), [ee, Me])
    }
  },
  41922: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    var Be = Pe(59);

    function fe(ee) {
      const [, Me] = (0, Be.useReducer)((ee => ee + 1), 0);
      (0, Be.useEffect)((() => {
        const Pe = ee - performance.now();
        if (0 === ee || Pe <= 0) return;
        const Be = window.setTimeout(Me, Pe);
        return () => {
          window.clearTimeout(Be)
        }
      }), [ee])
    }
  },
  41863: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      g: () => fe
    });
    const Be = "mapvote";

    function fe(ee, Me) {
      const Pe = ee.reduce(((ee, Me) => ee + Me[5]), 0);
      return 0 === Pe ? 0 === ee.length ? 0 : Math.round(100 / ee.length) : Math.round(ee[Me][5] / Pe * 100)
    }
  },
  39405: (ee, Me, Pe) => {
    function Be(ee) {
      return ee.includes("Leaf Bed")
    }

    function fe(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !Be(ee)
    }

    function Ee(ee) {
      return ee.includes(" Strongbed")
    }

    function Ne(ee) {
      return Be(ee) || fe(ee) || Ee(ee)
    }
    Pe.d(Me, {
      e: () => Ne,
      g: () => Be,
      h: () => Ee,
      i: () => fe
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);