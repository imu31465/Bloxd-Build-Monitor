export const id = 10;
export const ids = [10];
export const modules = {
  39510: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => wV,
      g: () => nV,
      i: () => bV,
      m: () => cV
    });
    var tV = PV(36429),
      pV = PV(3750),
      fV = PV(3759),
      IV = PV(10445),
      SV = PV(1728),
      gV = PV(70),
      jV = PV(87),
      ZV = PV(1452);

    function cV() {
      var VV;
      return (0, SV.j)(pV.f, (0, pV.C)()), (0, ZV.jsx)(ZV.Fragment, {
        children: null === (VV = (0, pV.C)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function bV(VV) {
      var XV;
      let {
        show: PV
      } = VV;
      (0, SV.j)(pV.f, (0, pV.C)());
      const jV = null === (XV = (0, pV.C)()) || void 0 === XV ? void 0 : XV.menu;
      return (0, gV.useEffect)((() => {
        var VV;
        PV || (null === jV || void 0 === jV || null === (VV = jV.onClose) || void 0 === VV || VV.call(jV), (0, fV.p)())
      }), [PV, jV]), (0, gV.useEffect)((() => PV ? (0, IV.d)(fV.v, fV.g) : void 0), [PV]), (0, ZV.jsx)(tV.b, {
        showing: PV,
        globallyUniqueKey: "clientGameMenu",
        children: null === jV || void 0 === jV ? void 0 : jV.content
      })
    }
    const kV = new Map,
      LV = new Set;

    function TV(VV, XV) {
      XV ? kV.set(VV, XV) : kV.delete(VV);
      for (const PV of LV) PV()
    }

    function wV(VV) {
      let {
        placement: XV = "bottom"
      } = VV;
      const PV = (0, gV.useRef)(null);
      return (0, gV.useLayoutEffect)((() => {
        const VV = PV.current;
        return TV(XV, VV), () => {
          kV.get(XV) === VV && TV(XV, null)
        }
      }), [XV]), (0, ZV.jsx)("div", {
        ref: PV,
        id: `clientGameHud-${XV}`,
        style: {
          display: "contents"
        }
      })
    }

    function nV(VV) {
      let {
        children: XV,
        placement: PV = "bottom"
      } = VV;
      const [tV, pV] = (0, gV.useState)((() => {
        var VV;
        return null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null
      }));
      return (0, gV.useEffect)((() => {
        const VV = () => {
          var VV;
          pV(null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null)
        };
        return LV.add(VV), VV(), () => {
          LV.delete(VV)
        }
      }), [PV]), tV ? (0, jV.createPortal)(XV, tV) : null
    }
  },
  39519: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => lV,
      c: () => nV,
      d: () => UV
    });
    const tV = !0;
    var pV = PV(306),
      fV = PV(1574),
      IV = (PV(2323), PV(2298), PV(1516)),
      SV = PV(1728),
      gV = PV(3354),
      jV = PV(3727);
    const ZV = "postMatchShownChanged";
    let cV, bV = !1,
      kV = 0,
      LV = 0;
    const TV = 3e4;

    function wV(VV) {
      const XV = ++kV;
      return (0, IV.g)("post_match_screen_v1", {
        maxAgeMs: VV
      }).catch((VV => (console.warn("Couldn't read the post-match screen's live flag", VV), null))).then((VV => {
        if (null !== VV && XV > LV) {
          LV = XV;
          const PV = cV !== VV;
          cV = VV, PV && fV.d.mZ(ZV, !VV, !0)
        }
      }))
    }

    function nV() {
      tV && wV(null === eV ? TV : 0)
    }
    let eV = null;

    function sV(VV) {
      var XV;
      return (null === (XV = eV) || void 0 === XV ? void 0 : XV.matchKey) !== VV && (eV = {
        matchKey: VV,
        off: cV,
        noted: !1
      }), eV
    }

    function YV(VV) {
      if (bV) return !0;
      if (!tV || "results" !== pV.d.post_match_screen_v1) return !1;
      const XV = null === VV ? cV : sV(VV).off;
      return void 0 === XV ? void 0 : !XV
    }

    function UV() {
      var VV, XV;
      const PV = null !== (VV = null === (XV = (0, jV.k)("postMatchReport")) || void 0 === XV ? void 0 : XV.matchKey) && void 0 !== VV ? VV : null,
        tV = (0, gV.c)();
      return (0, SV.f)(ZV, tV), YV(PV)
    }

    function CV(VV) {
      VV.off || (0, pV.l)("post_match_screen_v1")
    }

    function lV(VV) {
      if (!tV) return;
      const XV = sV(VV);
      XV.noted || (XV.noted = !0, void 0 === XV.off ? wV(TV).then((() => {
        var PV;
        eV === XV && (XV.off = null !== (PV = cV) && void 0 !== PV && PV, CV(XV), fV.d.mZ(ZV, !0 === YV(VV), !0))
      })).catch((VV => {
        console.warn("Couldn't apply the post-match screen's live flag", VV)
      })) : CV(XV))
    }
  },
  6345: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => bV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1596),
      IV = PV(1593),
      SV = PV(5337),
      gV = PV(146),
      jV = PV(4300),
      ZV = PV(5357),
      cV = PV(1452);

    function bV(VV) {
      let {
        game: XV
      } = VV;
      const PV = (0, gV.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tV = (0, jV.f)(XV, PV),
        bV = (0, SV.d)(tV),
        kV = void 0 !== bV.blurhash;
      return (0, cV.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [bV.isLoading && !kV && (0, cV.jsx)(IV.d, {
          loaderType: "Secondary"
        }), !bV.failed && (null !== bV.src || kV) && (0, cV.jsx)("div", {
          className: pV()("SchematicImage", ZV.j, {
            SchematicImageFadeIn: bV.fadeIn && !kV
          }),
          style: (0, ZV.f)(bV),
          children: (0, cV.jsx)(ZV.e, {
            image: bV
          })
        }), bV.failed && (0, cV.jsx)("div", {
          className: "SchematicImageError",
          children: (0, cV.jsx)(fV.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6351: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1452);

    function SV(VV) {
      let {
        columns: XV,
        rows: PV,
        getRowKey: pV,
        renderRow: SV,
        className: gV
      } = VV;
      return (0, IV.jsxs)("table", {
        className: fV()("Table", gV),
        children: [(0, IV.jsx)("thead", {
          children: (0, IV.jsx)("tr", {
            children: XV.map((VV => (0, IV.jsx)("th", {
              children: VV.header
            }, VV.key)))
          })
        }), (0, IV.jsx)("tbody", {
          children: PV.map(((VV, XV) => (0, IV.jsx)(tV.Fragment, {
            children: SV(VV, XV)
          }, pV(VV))))
        })]
      })
    }
  },
  39603: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    var tV = PV(2337),
      pV = PV(1728);

    function fV(VV) {
      (0, tV.c)("shotDamageToShow", VV), (0, pV.f)("yourAttackHit", VV), (0, pV.f)("localGunHitmarker", VV), (0, pV.f)("damagedByOtherPlayer", VV)
    }
  },
  39555: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      e: () => pV,
      g: () => fV
    });
    var tV = PV(70);

    function pV(VV) {
      return SV(VV, gV)
    }

    function fV(VV) {
      return SV(VV, jV)
    }

    function IV(VV) {
      return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
    }

    function SV(VV, XV) {
      const [, PV] = (0, tV.useState)(null);
      return (0, tV.useEffect)((() => {
        if (0 === VV) return;
        const tV = window.setInterval((() => {
          const tV = XV(VV);
          PV((XV => (null === XV || void 0 === XV ? void 0 : XV.endsAt) === VV && XV.value === tV ? XV : {
            endsAt: VV,
            value: tV
          }))
        }), 250);
        return () => {
          window.clearInterval(tV)
        }
      }), [VV, XV]), XV(VV)
    }

    function gV(VV) {
      return (VV - performance.now()) / 1e3
    }

    function jV(VV) {
      return Math.max(0, Math.ceil(gV(VV)))
    }
  },
  39528: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV
    });
    var tV = PV(1579),
      pV = PV(24),
      fV = PV(2337),
      IV = PV(1551),
      SV = PV(1799);

    function gV() {
      const VV = (0, SV.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: XV
        } = (0, fV.h)("connectedGame");
      return () => {
        (0, IV.cb)((() => {
          (0, pV.j)("inGameReplay"), VV((0, tV.b)(XV))
        }), "video_start")
      }
    }
  },
  10445: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      d: () => pV
    });
    let tV = null;
    const pV = function(VV) {
        const XV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tV = XV, () => {
          tV === XV && (tV = null)
        }
      },
      fV = () => {
        var VV;
        return null !== (VV = tV) && void 0 !== VV && VV.canCycle() ? tV.cycle : null
      }
  },
  42261: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    const tV = 1e3;

    function pV(VV, XV) {
      const PV = performance.now() + VV;
      return 0 !== XV && Math.abs(PV - XV) < tV ? XV : PV
    }
  },
  39435: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => ZV,
      g: () => fV,
      k: () => bV,
      l: () => SV,
      m: () => gV,
      q: () => kV,
      u: () => jV
    });
    var tV = PV(32),
      pV = PV(1559);
    const fV = "clientGameKillfeedChanged";
    let IV = null;

    function SV() {
      return (0, pV.f)() ? null : IV
    }

    function gV() {
      tV.j.mZ(fV)
    }

    function jV(VV) {
      return IV = VV, gV(), () => {
        IV === VV && (IV = null, gV())
      }
    }
    const ZV = "clientGameHeldItemLabelChanged";
    let cV = null;

    function bV() {
      return (0, pV.f)() ? null : cV
    }

    function kV(VV) {
      return cV = VV, tV.j.mZ(ZV), () => {
        cV === VV && (cV = null, tV.j.mZ(ZV))
      }
    }
  },
  42255: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      g: () => IV
    });
    var tV = PV(32),
      pV = PV(1675);
    class fV {
      constructor(VV, XV) {
        this.sliceEvent = VV, this.slices = XV, this.seq = 0
      }
      get(VV) {
        return this.slices[VV]
      }
      set(VV, XV) {
        this.slices[VV] = XV, tV.j.mZ(this.sliceEvent(VV), XV, !0)
      }
      entry(VV) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: VV
        }
      }
    }

    function IV(VV, XV) {
      return (0, pV.e)(VV.sliceEvent(XV), (() => VV.get(XV)))
    }
  },
  42226: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => BX
    });
    var tV = PV(70);
    const pV = "bedwarsLobby";
    var fV = PV(3750),
      IV = PV(40929),
      SV = PV(42234),
      gV = PV(1250),
      jV = PV.n(gV),
      ZV = PV(2337),
      cV = PV(1596),
      bV = PV(2271),
      kV = PV(1338),
      LV = PV(42243),
      TV = PV(42250),
      wV = PV(2288),
      nV = PV(39555),
      eV = PV(42255),
      sV = PV(36484),
      YV = PV(1452);
    const UV = "bedwarsOverlays:";

    function CV(VV, XV) {
      const [, PV, tV, pV, fV] = XV;
      return "spectated" === PV ? "" === pV ? VV(`${UV}matchOver`) : VV(`${UV}teamWins`, {
        team: (0, sV.n)(VV, pV)
      }) : "win" === PV ? VV(`${UV}victory`) : 0 === tV || fV.length <= 2 ? VV(`${UV}defeat`) : VV(`${UV}placeTitle`, {
        place: String(tV)
      })
    }

    function lV(VV) {
      var XV;
      const PV = null === (XV = (0, eV.g)(VV, "hud").wire) || void 0 === XV ? void 0 : XV[0],
        {
          wire: tV,
          lobbyAt: pV
        } = (0, eV.g)(VV, "roundEnd"),
        fV = (0, nV.g)(pV) > 0;
      return "ended" === PV && "roundEnd" === tV[0] && "spectated" !== tV[1] && fV ? tV : null
    }

    function EV(VV) {
      let {
        result: XV
      } = VV;
      const {
        t: PV
      } = (0, kV.F)(), tV = XV[3];
      return (0, YV.jsxs)("div", {
        className: jV()("BedwarsResultHeading", {
          Won: "win" === XV[1]
        }),
        children: [(0, YV.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: CV(PV, XV)
        }), "" !== tV && (0, YV.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, sV.o)(tV),
          children: PV(`${UV}teamWins`, {
            team: (0, sV.n)(PV, tV)
          })
        })]
      })
    }

    function OV(VV) {
      let {
        team: XV,
        gone: PV = !1
      } = VV;
      return (0, YV.jsx)("span", {
        className: jV()("BedwarsBedIcon", {
          Gone: PV
        }),
        children: (0, YV.jsx)(wV.e, {
          itemName: (0, sV.i)(XV),
          amount: 0
        })
      })
    }

    function FV(VV) {
      var XV;
      let {
        store: PV,
        variation: tV
      } = VV;
      const {
        t: pV
      } = (0, kV.F)(), fV = (0, eV.g)(PV, "leaderboard"), [, IV = "", SV = "", gV = "", , jV = []] = null !== (XV = (0, eV.g)(PV, "hud").wire) && void 0 !== XV ? XV : [], ZV = jV.filter((VV => VV[3] > 0)), cV = (0, sV.D)(ZV, gV);
      return (0, YV.jsx)(LV.i, {
        titleId: "bedwarsBoardTitle",
        title: pV(`${UV}mode_${null!==tV&&void 0!==tV?tV:"4v4v4v4"}`),
        className: `BedwarsBoard BedwarsBoardCols${rV(cV.length)}`,
        meta: (0, YV.jsxs)(YV.Fragment, {
          children: [IV && (0, YV.jsx)("span", {
            children: IV
          }), SV && (0, YV.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: SV
          })]
        }),
        children: cV.map((VV => (0, YV.jsx)(KV, {
          team: VV,
          mine: VV[0] === gV,
          rows: fV.filter((XV => XV[2] === VV[0]))
        }, VV[0])))
      })
    }

    function KV(VV) {
      let {
        team: [XV, PV, tV, , pV],
        mine: fV,
        rows: IV
      } = VV;
      const {
        t: SV
      } = (0, kV.F)(), gV = (0, TV.n)(), bV = (0, TV.h)(), wV = (0, ZV.h)("lobbyLeaderboardRows"), nV = [{
        key: "name",
        header: (0, YV.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, YV.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, YV.jsx)(OV, {
              team: XV,
              gone: "gone" === PV
            }), (0, sV.n)(SV, XV), fV && (0, YV.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", SV(`${UV}you`)]
            })]
          }), (0, YV.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== PV && (0, YV.jsxs)(YV.Fragment, {
              children: [(0, YV.jsx)(cV.e, {
                name: "check"
              }), " ", SV(`${UV}bed`)]
            }), "gone" === PV && !pV && SV(`${UV}alive`, {
              players: String(tV)
            }), "gone" === PV && pV && SV(`${UV}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, YV.jsx)("abbr", {
          title: SV(`${UV}kills`),
          children: SV(`${UV}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, YV.jsx)("abbr", {
          title: SV(`${UV}finalKills`),
          children: SV(`${UV}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, YV.jsx)("abbr", {
          title: SV(`${UV}bedsBroken`),
          children: SV(`${UV}bedsShort`)
        })
      }];
      return (0, YV.jsx)(LV.f, {
        className: jV()("BedwarsBoardCard", {
          Mine: fV
        }),
        columns: nV,
        teamStyle: (0, sV.o)(XV),
        rows: IV,
        getRowKey: VV => VV[0],
        renderRow: VV => {
          let [XV, PV, , tV, pV, fV, IV] = VV;
          return (0, YV.jsx)(LV.b, {
            playerId: XV,
            name: gV(PV),
            mine: XV === bV,
            dead: "alive" !== IV,
            note: WV(wV[XV]),
            values: [tV, pV, fV]
          })
        }
      })
    }

    function rV(VV) {
      return VV <= 2 || 4 === VV ? 2 : VV <= 6 ? 3 : 4
    }

    function WV(VV) {
      var XV, PV;
      const tV = null === VV || void 0 === VV || null === (XV = VV.values) || void 0 === XV ? void 0 : XV.rank,
        pV = null === VV || void 0 === VV || null === (PV = VV.values) || void 0 === PV ? void 0 : PV.mmrDisplay;
      return void 0 === tV || void 0 === pV ? null : (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)(bV.b, {
          text: tV
        }), " \xb7 ", (0, YV.jsx)(bV.b, {
          text: pV
        })]
      })
    }
    var dV = PV(42261);
    const aV = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function iV(VV) {
      return `bedwars:${VV}`
    }
    class zV extends eV.d {
      constructor() {
        super(iV, {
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
      Oc(VV, XV) {
        switch (VV) {
          case "bedwarsHud":
            return this.receiveHud(XV), !0;
          case pV: {
            const VV = XV;
            return this.set("lobby", {
              wire: VV,
              startsAt: "lobby" === VV[0] ? (0, dV.b)(VV[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const VV = XV;
            return this.set("roundEnd", {
              wire: VV,
              lobbyAt: "roundEnd" === VV[0] ? performance.now() + VV[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard":
            return this.set("leaderboard", XV), !0;
          case "bedwarsEvent":
            return this.receiveEvent(XV), !0;
          default:
            return !1
        }
      }
      receiveHud(VV) {
        var XV;
        const PV = this.get("hud"),
          tV = (null === (XV = PV.wire) || void 0 === XV ? void 0 : XV[0]) === VV[0];
        if (PV.wire && !tV && "lobby" === VV[0]) {
          for (const VV of aV) this.set(VV, null);
          this.set("eliminations", [])
        }
        const pV = new Map(tV && PV.wire ? PV.wire[6].map(((VV, XV) => {
            let [tV] = VV;
            return [tV, PV.scheduleAt[XV]]
          })) : []),
          [fV, IV] = VV[7];
        this.set("hud", {
          wire: VV,
          scheduleAt: VV[6].map((VV => {
            var XV;
            let [PV, tV] = VV;
            return (0, dV.b)(tV, null !== (XV = pV.get(PV)) && void 0 !== XV ? XV : 0)
          })),
          shrinkAt: "scheduled" === fV ? (0, dV.b)(IV, PV.shrinkAt) : 0
        })
      }
      receiveEvent(VV) {
        switch (VV[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(VV)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(VV));
            break;
          case "teamEliminated": {
            const XV = this.entry(VV);
            this.set("teamEliminated", XV), this.set("eliminations", [...this.get("eliminations"), XV]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(VV));
            break;
          case "alarm":
            this.set("alarm", this.entry(VV));
            break;
          case "death":
            this.set("death", this.entry(VV))
        }
      }
    }
    var uV = PV(42264),
      vV = PV(42269),
      DV = PV(42277);

    function BV(VV) {
      let {
        store: XV,
        votes: PV
      } = VV;
      const tV = (0, eV.g)(XV, "lobby");
      if ("lobby" !== tV.wire[0]) return null;
      const pV = tV.wire;
      return (0, YV.jsx)(uV.d, {
        status: (0, YV.jsx)(QV, {
          wire: pV,
          startsAt: tV.startsAt
        }),
        cards: pV[7].length > 0 && (0, YV.jsx)(DV.c, {
          maps: pV[7],
          myVoteWeight: pV[8],
          votes: PV,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: VV => "" === VV ? null : VV
        })
      })
    }
    const QV = (0, tV.memo)((function(VV) {
      let {
        wire: XV,
        startsAt: PV
      } = VV;
      const [, tV, , pV, fV, IV, SV] = XV, {
        t: gV
      } = (0, kV.F)();
      return (0, YV.jsxs)(vV.j, {
        waiting: "waiting" === tV,
        startsAt: PV,
        children: [IV.length > 0 && (0, YV.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, YV.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: IV.map((VV => {
              let [XV, PV, tV] = VV;
              return (0, YV.jsx)(vV.d, {
                className: "BedwarsLobbyPad",
                label: SV === XV ? (0, sV.n)(gV, XV) : void 0,
                title: (0, sV.n)(gV, XV),
                count: PV,
                cap: tV,
                mine: SV === XV,
                style: (0, sV.o)(XV)
              }, XV)
            }))
          }), (0, YV.jsx)(vV.m, {
            onPad: "" !== SV
          })]
        }), 0 === IV.length && (0, YV.jsx)(vV.g, {
          count: pV,
          max: fV
        })]
      })
    }));
    var oV = PV(1728),
      hV = PV(39435),
      qV = PV(24),
      GV = PV(36623),
      JV = PV(42282),
      NV = PV(42284);

    function RV(VV) {
      let {
        moments: XV
      } = VV;
      const {
        t: PV
      } = (0, kV.F)(), {
        isTouchScreen: tV
      } = (0, qV.k)(["isTouchScreen"]), {
        bedLost: pV,
        stamp: fV
      } = XV;
      return (0, YV.jsxs)(YV.Fragment, {
        children: [null !== pV && (0, YV.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, pV), null !== fV && (0, YV.jsx)(NV.e, {
          place: tV ? "BelowCrosshair" : "OverHotbar",
          children: (0, YV.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, YV.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, YV.jsx)(cV.e, {
                name: "skull"
              }), PV(`${sV.f}finalKill`)]
            }), (0, YV.jsx)("span", {
              className: "SmallTextBold",
              children: fV.victimName
            })]
          }, fV.id)
        })]
      })
    }

    function MV(VV) {
      let {
        myTeam: XV
      } = VV;
      const {
        t: PV
      } = (0, kV.F)();
      return (0, YV.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, YV.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, YV.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, YV.jsx)(wV.e, {
              itemName: (0, sV.i)(XV),
              amount: 0
            })
          }), PV(`${sV.f}yourBedDestroyed`)]
        }), (0, YV.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: PV(`${sV.f}noMoreRespawns`)
        })]
      })
    }

    function AV(VV) {
      let {
        hud: XV,
        wire: PV,
        moments: pV
      } = VV;
      const [fV, IV] = (0, tV.useState)(null), [SV, gV] = (0, tV.useState)(null), jV = (0, GV.n)(SV, fV);
      (0, JV.b)(SV, jV);
      const [, , , ZV, , cV, bV, kV] = PV, LV = "scheduled" === kV[0] && (0 === bV.length || XV.shrinkAt < XV.scheduleAt[0]);
      return (0, YV.jsxs)("div", {
        ref: IV,
        className: "BedwarsTopHud",
        style: null === jV ? void 0 : {
          top: jV
        },
        children: [(0, YV.jsxs)("div", {
          ref: gV,
          className: "BedwarsTopStatus",
          children: [(0, YV.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, sV.D)(cV, ZV).map((VV => (0, YV.jsx)(yV, {
              team: VV,
              mine: VV[0] === ZV,
              flashing: pV.flashes.has(VV[0])
            }, VV[0])))
          }), (0, YV.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [bV.length > 0 && !LV && (0, YV.jsx)(xV, {
              phase: bV[0][0],
              endsAt: XV.scheduleAt[0]
            }), "collapsing" === kV[0] && (0, YV.jsx)(HV, {
              endsAt: 0
            }), LV && (0, YV.jsx)(HV, {
              endsAt: XV.shrinkAt
            })]
          })]
        }), null !== pV.bedLost && (0, YV.jsx)(MV, {
          myTeam: ZV
        }, pV.bedLost), null !== pV.toast && (0, YV.jsx)(mV, {
          toast: pV.toast
        }, pV.toast.id)]
      })
    }

    function yV(VV) {
      let {
        team: XV,
        mine: PV,
        flashing: tV
      } = VV;
      const {
        t: pV
      } = (0, kV.F)(), {
        isTouchScreen: fV
      } = (0, qV.k)(["isTouchScreen"]), [IV, SV, gV, ZV, bV] = XV, LV = "gone" !== SV;
      return (0, YV.jsxs)("div", {
        className: jV()("BedwarsTeamChip", {
          Mine: PV,
          Out: bV,
          NoBed: !LV && !bV,
          Flash: tV
        }),
        style: (0, sV.o)(IV),
        children: [bV && (0, YV.jsx)(cV.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !bV && LV && (0, YV.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, YV.jsx)(wV.e, {
            itemName: (0, sV.i)(IV),
            amount: 0
          })
        }), !bV && !LV && (0, YV.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: gV
        }), !bV && ZV > 1 && (0, YV.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: ZV
          }, ((VV, XV) => (0, YV.jsx)("i", {
            className: jV()({
              On: XV < gV
            })
          }, XV)))
        }), PV && !fV && (0, YV.jsx)("span", {
          className: "BedwarsYouTag",
          children: pV(`${sV.f}you`)
        })]
      })
    }

    function xV(VV) {
      let {
        phase: XV,
        endsAt: PV
      } = VV;
      const {
        t: tV
      } = (0, kV.F)(), pV = (0, nV.g)(PV), fV = (0, sV.y)(XV);
      return (0, YV.jsxs)("div", {
        className: jV()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === XV,
          Pulse: pV <= 10
        }),
        children: [null !== fV && (0, YV.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, YV.jsx)(wV.e, {
            itemName: fV,
            amount: 0
          })
        }), null === fV && (0, YV.jsx)(cV.e, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, YV.jsx)("span", {
          children: (0, sV.j)(tV, XV)
        }), (0, YV.jsx)("b", {
          children: (0, nV.c)(pV)
        })]
      })
    }

    function HV(VV) {
      let {
        endsAt: XV
      } = VV;
      const {
        t: PV
      } = (0, kV.F)(), tV = (0, nV.g)(XV);
      return (0, YV.jsxs)("div", {
        className: jV()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== XV && tV <= 10
        }),
        children: [(0, YV.jsx)(cV.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, YV.jsx)("span", {
          children: PV(0 === XV ? `${sV.f}arenaCollapsing` : `${sV.f}arenaCollapse`)
        }), 0 !== XV && (0, YV.jsx)("b", {
          children: (0, nV.c)(tV)
        })]
      })
    }

    function mV(VV) {
      let {
        toast: XV
      } = VV;
      const {
        accent: PV,
        iconItem: tV,
        title: pV,
        sub: fV
      } = XV, IV = "team" in PV ? PV.team : null;
      return (0, YV.jsxs)("div", {
        className: jV()("BedwarsToast SmallTextBold", "tone" in PV ? PV.tone : "Team"),
        style: null === IV ? void 0 : (0, sV.o)(IV),
        children: [null !== tV && (0, YV.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, YV.jsx)(wV.e, {
            itemName: tV,
            amount: 0
          })
        }), null === tV && (0, YV.jsx)(cV.e, {
          name: "arrow-up",
          className: "BedwarsToastIcon"
        }), (0, YV.jsx)("span", {
          className: "BedwarsToastTitle",
          children: pV
        }), "" !== fV && (0, YV.jsx)("span", {
          className: "BedwarsToastSub",
          children: fV
        })]
      })
    }
    var VX = PV(396),
      XX = PV(3727),
      PX = PV(39510),
      tX = PV(42287);
    const pX = "BedwarsWalletAboveBars";
    let fX = 1;

    function IX() {
      const VV = (0, XX.k)("currencyAmounts");
      return VV ? (0, YV.jsx)(PX.g, {
        placement: "statBars",
        children: (0, YV.jsx)(SX, {
          currencies: VV
        })
      }) : null
    }

    function SX(VV) {
      let {
        currencies: XV
      } = VV;
      const [PV, pV] = (0, tV.useState)(null), [fV, IV] = (0, tV.useState)(null), SV = function(VV, XV) {
        const [PV, pV] = (0, tV.useState)(!1);
        return (0, tV.useLayoutEffect)((() => {
          const PV = null === VV || void 0 === VV ? void 0 : VV.closest(".BottomScreenStatBarList");
          if (!VV || !XV || !PV) return;
          const tV = () => {
            const tV = PV.getBoundingClientRect(),
              fV = PV.querySelector(".BottomScreenStatBarWrapper"),
              IV = tV.left + XV.getBoundingClientRect().width,
              SV = fV ? fV.getBoundingClientRect().left - 8 : tV.right;
            pV(SV - IV < VV.scrollWidth)
          };
          tV();
          const fV = new ResizeObserver(tV);
          fV.observe(PV), fV.observe(VV), fV.observe(XV);
          const IV = new MutationObserver(tV);
          return IV.observe(PV, {
            childList: !0
          }), () => {
            fV.disconnect(), IV.disconnect()
          }
        }), [VV, XV]), (0, tV.useEffect)((() => (document.body.classList.toggle(pX, PV), () => {
          document.body.classList.remove(pX)
        })), [PV]), PV
      }(PV, fV), gV = function(VV) {
        const XV = (0, ZV.d)("inventory", sV.t),
          PV = (0, tV.useRef)(!1);
        null === XV ? PV.current = !1 : !PV.current && (0, sV.u)(VV, XV) && (PV.current = !0);
        const pV = PV.current ? XV : null;
        return (0, tV.useMemo)((() => (0, sV.F)(VV, pV)), [VV, pV])
      }(XV), cV = function(VV) {
        var XV, PV;
        const {
          openEverythingMenuName: pV
        } = (0, qV.k)(["openEverythingMenuName"]), fV = pV === VX.m.SHOP, [IV, SV] = (0, tV.useState)([]), gV = (0, tV.useRef)({}), jV = (0, tV.useRef)({}), ZV = (0, tV.useRef)(0);
        (0, tV.useEffect)((() => {
          let XV = !1;
          for (const tV of sV.b) {
            const pV = VV[tV],
              IV = gV.current[tV];
            var PV;
            if (gV.current[tV] = pV, void 0 !== IV && pV > IV && !fV) jV.current[tV] = (null !== (PV = jV.current[tV]) && void 0 !== PV ? PV : 0) + pV - IV, XV = !0
          }
          XV && (window.clearTimeout(ZV.current), ZV.current = window.setTimeout((() => {
            const VV = performance.now(),
              XV = sV.b.flatMap((XV => {
                var PV;
                const tV = null !== (PV = jV.current[XV]) && void 0 !== PV ? PV : 0;
                return tV > 0 ? [{
                  id: fX++,
                  currency: XV,
                  amount: tV,
                  until: VV + 1200
                }] : []
              }));
            jV.current = {}, SV((PV => [...PV.filter((XV => {
              let {
                until: PV
              } = XV;
              return PV > VV
            })), ...XV]))
          }), 600))
        }), [VV, fV]), (0, tV.useEffect)((() => () => {
          window.clearTimeout(ZV.current)
        }), []);
        const cV = performance.now(),
          bV = IV.filter((VV => {
            let {
              until: XV
            } = VV;
            return XV > cV
          }));
        return (0, tX.b)(null !== (XV = null === (PV = bV[0]) || void 0 === PV ? void 0 : PV.until) && void 0 !== XV ? XV : 0), bV
      }((0, tV.useMemo)((() => (0, sV.F)(XV, null)), [XV]));
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)("span", {
          ref: IV,
          className: "BedwarsWalletReach"
        }), (0, YV.jsx)("div", {
          ref: pV,
          className: jV()("BedwarsWallet", {
            AboveBars: SV
          }),
          children: sV.b.map((VV => {
            const XV = gV[VV];
            return (0, YV.jsxs)("div", {
              className: jV()("BedwarsWalletChip", {
                Zero: 0 === XV
              }),
              children: [(0, YV.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, YV.jsx)(wV.e, {
                  itemName: VV,
                  amount: 0
                })
              }), (0, YV.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: XV
              }), cV.filter((XV => XV.currency === VV)).map((VV => (0, YV.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${VV.amount}`
              }, VV.id)))]
            }, VV)
          }))
        })]
      })
    }
    var gX = PV(39603);
    const jX = {
      shown: null,
      waiting: []
    };
    let ZX = 1;

    function cX(VV) {
      var XV, PV;
      const {
        t: pV
      } = (0, kV.F)(), fV = (0, TV.n)(), IV = (0, TV.h)(), [SV, gV] = (0, tV.useState)(jX), jV = (0, tV.useRef)(0), [, ZV] = (0, tV.useReducer)((VV => VV + 1), 0), [cV, bV] = (0, tV.useState)(new Map), [LV, wV] = (0, tV.useState)(null), [nV, eV] = (0, tV.useState)(null), YV = (0, tV.useRef)(null);
      YV.current ??= bX(VV.get("hud"));
      const UV = VV => {
        const XV = performance.now();
        gV((PV => function(VV, XV) {
          return {
            ...VV,
            waiting: [...VV.waiting, XV].slice(-4)
          }
        }(PV, {
          ...VV,
          id: ZX++,
          at: XV
        })))
      };
      (0, gX.c)((() => {
        const VV = performance.now(),
          XV = jV.current <= VV;
        jV.current = VV + 4e3, XV && ZV()
      }));
      const CV = VV => {
        bV((XV => new Map(XV).set(VV, performance.now() + 1600)))
      };
      (0, oV.f)(iV("bedDestroyed"), (VV => {
        if (!VV) return;
        const [, XV, PV, , tV, , IV] = VV.wire;
        IV ? wV({
          until: performance.now() + 2500,
          value: VV.seq
        }) : (CV(XV), "phase" !== PV && UV({
          accent: {
            team: XV
          },
          iconItem: (0, sV.i)(XV),
          title: pV(`${sV.f}bedDestroyed`, {
            team: (0, sV.n)(pV, XV)
          }),
          sub: "" === tV ? "" : pV(`${sV.f}byPlayer`, {
            name: fV(tV)
          })
        }))
      })), (0, oV.f)(iV("teamEliminated"), (XV => {
        var PV;
        const tV = null === (PV = VV.get("hud").wire) || void 0 === PV ? void 0 : PV[3];
        if (!XV || XV.wire[1] === tV) return;
        const fV = XV.wire[1];
        CV(fV), UV({
          accent: {
            team: fV
          },
          iconItem: (0, sV.i)(fV),
          title: pV(`${sV.f}teamEliminated`, {
            team: (0, sV.n)(pV, fV)
          }),
          sub: ""
        })
      })), (0, oV.f)(iV("finalKills"), (VV => {
        const XV = VV.at(-1);
        XV && XV.wire[1] === IV && eV({
          until: performance.now() + 1800,
          value: {
            id: XV.seq,
            victimName: fV(XV.wire[5])
          }
        })
      })), (0, oV.f)(iV("upgrade"), (VV => {
        if (!VV) return;
        const [, XV, PV, tV, SV] = VV.wire;
        if (XV === IV) return;
        const gV = (0, sV.q)(pV, tV, SV);
        UV({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === XV ? pV(`${sV.f}upgradeFree`, {
            upgrade: gV
          }) : pV(`${sV.f}upgradeBought`, {
            name: fV(PV),
            upgrade: gV
          }),
          sub: ""
        })
      })), (0, oV.f)(iV("hud"), (VV => {
        var XV;
        const PV = bX(VV),
          tV = performance.now();
        if ("match" === (null === (XV = VV.wire) || void 0 === XV ? void 0 : XV[0]))
          for (const [IV, SV] of null !== (fV = YV.current) && void 0 !== fV ? fV : []) {
            var fV;
            !PV.has(IV) && SV <= tV + 2e3 && UV({
              accent: {
                tone: "bedsGone" === IV ? "Red" : "Cyan"
              },
              iconItem: (0, sV.y)(IV),
              title: (0, sV.j)(pV, IV),
              sub: pV(`${sV.f}phaseReached_${IV}`)
            })
          }
        YV.current = PV
      }));
      const lV = performance.now(),
        EV = jV.current > lV,
        {
          shown: OV
        } = SV,
        FV = null !== OV && OV.until > lV;
      (0, tV.useEffect)((() => {
        const VV = performance.now();
        gV((XV => function(VV, XV, PV) {
          const {
            shown: tV,
            waiting: pV
          } = VV, fV = null !== tV && tV.until > XV;
          if (PV > XV) return fV ? {
            shown: null,
            waiting: pV.length < 4 ? [tV.toast, ...pV] : pV
          } : VV;
          if (fV) return VV;
          const IV = pV.filter((VV => {
            let {
              at: tV
            } = VV;
            return XV - Math.max(tV, PV) < 15e3
          }));
          if (0 === IV.length) return null === tV && 0 === pV.length ? VV : jX;
          const [SV, ...gV] = IV;
          return {
            shown: {
              toast: SV,
              until: XV + (gV.length > 0 ? 2e3 : 3e3)
            },
            waiting: gV
          }
        }(XV, VV, jV.current)))
      }), [SV, FV, EV]);
      const KV = new Map([...cV].filter((VV => {
          let [, XV] = VV;
          return XV > lV
        }))),
        rV = [FV ? OV.until : 0, ...KV.values(), null !== (XV = null === LV || void 0 === LV ? void 0 : LV.until) && void 0 !== XV ? XV : 0, null !== (PV = null === nV || void 0 === nV ? void 0 : nV.until) && void 0 !== PV ? PV : 0, EV && SV.waiting.length > 0 ? jV.current : 0].filter((VV => VV > lV));
      return (0, tX.b)(rV.length > 0 ? Math.min(...rV) : 0), {
        toast: FV ? OV.toast : null,
        flashes: KV,
        bedLost: LV && LV.until > lV ? LV.value : null,
        stamp: nV && nV.until > lV ? nV.value : null
      }
    }

    function bX(VV) {
      var XV, PV;
      return new Map((null !== (XV = null === (PV = VV.wire) || void 0 === PV ? void 0 : PV[6]) && void 0 !== XV ? XV : []).map(((XV, PV) => {
        let [tV] = XV;
        return [tV, VV.scheduleAt[PV]]
      })))
    }

    function kX(VV) {
      let {
        store: XV
      } = VV;
      const PV = (0, eV.g)(XV, "hud"),
        pV = (0, TV.k)(),
        fV = cX(XV),
        {
          t: IV
        } = (0, kV.F)();
      ! function(VV, XV) {
        (0, tV.useEffect)((() => (0, hV.u)({
          mark: (PV, tV) => function(VV, XV, PV, tV) {
            const pV = null === XV.victim.id ? (0, sV.C)(XV.withItem) : null;
            if (null !== pV) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: tV(`${sV.f}bedRow`, {
                team: (0, sV.n)(tV, pV)
              })
            };
            const fV = XV.killer.id !== XV.victim.id && VV.get("leaderboard").some((VV => {
              let [PV] = VV;
              return PV === XV.killer.id
            }));
            return VV.get("finalKills").some((VV => {
              let {
                at: tV,
                wire: pV
              } = VV;
              return pV[4] === XV.victim.id && (!fV || pV[1] === XV.killer.id) && Math.abs(tV - PV) < 1e3
            })) ? {
              tag: tV(`${sV.f}finalTag`),
              className: null,
              victimName: null
            } : null
          }(VV, PV, tV, XV)
        })), [VV, XV]), (0, oV.f)(iV("finalKills"), hV.m)
      }(XV, IV);
      const SV = PV.wire;
      if (!SV || "match" !== SV[0] || pV) return null;
      const gV = SV[4];
      return (0, YV.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, YV.jsx)(AV, {
          hud: PV,
          wire: SV,
          moments: fV
        }), !gV && (0, YV.jsxs)(YV.Fragment, {
          children: [(0, YV.jsx)(IX, {}), (0, YV.jsx)(RV, {
            moments: fV
          })]
        })]
      })
    }
    var LX = PV(42294),
      TX = PV(36620),
      wX = PV(42302),
      nX = PV(42309);
    const eX = {
      void: `${UV}diedVoid`,
      fall: `${UV}diedFall`,
      mob: `${UV}diedMob`,
      other: "respawnPage:youDied"
    };

    function sX(VV) {
      var XV;
      let {
        store: PV,
        state: tV
      } = VV;
      const {
        t: pV
      } = (0, kV.F)(), fV = (0, TV.n)(), IV = (0, nX.d)((0, eV.g)(PV, "death"), tV.alive), SV = (0, eV.g)(PV, "hud").wire, gV = lV(PV);
      (0, TX.d)(tV.showing);
      const [, ZV = "other", cV = "", bV = "", LV = "", nV = "", CV = []] = null !== IV && void 0 !== IV ? IV : [], FV = "player" === ZV && "" !== cV, KV = null === SV || void 0 === SV || null === (XV = SV[5].find((VV => {
        let [XV] = VV;
        return XV === SV[3]
      }))) || void 0 === XV ? void 0 : XV[1], rV = FV && (0, YV.jsxs)(YV.Fragment, {
        children: [nV && (0, YV.jsxs)(YV.Fragment, {
          children: [(0, YV.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, YV.jsx)(wV.e, {
              itemName: nV,
              amount: 0
            })
          }), (0, YV.jsx)("span", {
            children: nV
          }), (0, YV.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, YV.jsx)(OV, {
          team: LV
        }), (0, YV.jsx)("span", {
          children: (0, sV.n)(pV, LV)
        })]
      }), WV = !FV && "" !== bV && pV(`${UV}lastHitBy`, {
        name: fV(bV)
      });
      return (0, YV.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: FV ? (0, sV.o)(LV) : void 0,
        children: [gV && (0, YV.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, YV.jsx)(EV, {
            result: gV
          })
        }), (0, YV.jsx)(wX.c, {
          killerId: FV ? cV : null,
          eyebrow: FV && pV(`${UV}killedBy`),
          title: FV ? fV(bV) : pV(eX["player" === ZV ? "other" : ZV]),
          detail: rV || WV,
          state: tV
        }), (0, YV.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [SV && KV && (0, YV.jsxs)("span", {
            className: jV()("BedwarsDeathChip SmallTextBold", "gone" === KV ? "Bad" : "Good"),
            children: [(0, YV.jsx)(OV, {
              team: SV[3],
              gone: "gone" === KV
            }), pV("gone" === KV ? `${UV}bedGoneLastLife` : `${UV}bedSafe`)]
          }), IV && CV.map((VV => (0, YV.jsx)(YX, {
            loss: VV
          }, VV[0]))), IV && 0 === CV.length && (0, YV.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: pV(`${UV}nothingLost`)
          })]
        }), (0, YV.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: tV.status
        })]
      })
    }

    function YX(VV) {
      let {
        loss: [XV, PV, tV]
      } = VV;
      const {
        t: pV
      } = (0, kV.F)();
      return (0, YV.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== tV && (0, YV.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, YV.jsx)(wV.e, {
            itemName: `${tV} ${XV}`,
            amount: 0
          })
        }), pV(`${UV}tool_${XV}`), ": ", (0, YV.jsx)("s", {
          children: PV
        }), "" !== tV && ` \u2192 ${tV}`]
      })
    }

    function UX(VV) {
      var XV;
      let {
        store: PV,
        actions: tV,
        showing: pV
      } = VV;
      const {
        t: fV
      } = (0, kV.F)(), IV = (0, eV.g)(PV, "hud").wire, SV = (0, eV.g)(PV, "eliminations"), gV = (0, eV.g)(PV, "leaderboard"), jV = lV(PV), ZV = (0, TV.h)(), bV = null !== IV && (null !== jV || "match" === IV[0] && IV[4]) && "" !== IV[3];
      if ((0, TX.d)(pV && bV), !IV || !bV) return (0, YV.jsx)(YV.Fragment, {
        children: tV
      });
      const LV = IV[3],
        wV = null === (XV = SV.find((VV => VV.wire[1] === LV))) || void 0 === XV ? void 0 : XV.wire,
        nV = gV.find((VV => VV[0] === ZV));
      return (0, YV.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, YV.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [jV && (0, YV.jsx)(EV, {
            result: jV
          }), !jV && (0, YV.jsxs)(YV.Fragment, {
            children: [(0, YV.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, YV.jsx)(cV.e, {
                name: "skull"
              }), fV(`${UV}eliminated`)]
            }), (0, YV.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [wV && (0, YV.jsxs)(YV.Fragment, {
                children: ["#", wV[2], " ", (0, YV.jsx)("span", {
                  children: fV(`${UV}ofTeams`, {
                    teams: String(wV[3])
                  })
                })]
              }), !wV && (0, YV.jsx)("span", {
                children: fV(`${UV}teamPlaysOn`)
              })]
            })]
          }), nV && (0, YV.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, YV.jsx)(TV.d, {
              value: String(nV[4]),
              label: fV(`${UV}finalKills`)
            }), (0, YV.jsx)(TV.d, {
              value: String(nV[5]),
              label: fV(`${UV}bedsBroken`)
            }), (0, YV.jsx)(TV.d, {
              value: String(nV[3]),
              label: fV(`${UV}kills`)
            })]
          })]
        }), (0, YV.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: tV
        })]
      })
    }
    var CX = PV(2619),
      lX = PV(36572),
      EX = PV(39519),
      OX = PV(39528),
      FX = PV(1736),
      KX = PV(36429),
      rX = PV(5843),
      WX = PV(42306);

    function dX(VV) {
      var XV;
      let {
        store: PV
      } = VV;
      const pV = (0, eV.g)(PV, "roundEnd"),
        [fV, , , IV = ""] = null !== (XV = (0, eV.g)(PV, "hud").wire) && void 0 !== XV ? XV : [],
        SV = (0, ZV.h)("localPlayerAlive"),
        gV = (0, nV.g)(pV.lobbyAt),
        jV = (0, TV.k)(),
        [cV, bV] = (0, tV.useState)(0),
        {
          isUiHidden: kV
        } = (0, qV.k)(["isUiHidden"]),
        LV = !1 === (0, EX.d)(),
        wV = "roundEnd" === pV.wire[0] && "ended" === fV && SV && gV > 0 && !jV && cV !== pV.lobbyAt && !kV && LV;
      return (0, TX.m)(wV), (0, YV.jsx)(KX.b, {
        showing: wV,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === pV.wire[0] && (0, YV.jsx)(aX, {
          wire: pV.wire,
          myTeam: IV,
          secondsLeft: gV,
          close: () => {
            bV(pV.lobbyAt)
          }
        })
      })
    }

    function aX(VV) {
      let {
        wire: XV,
        myTeam: PV,
        secondsLeft: pV,
        close: fV
      } = VV;
      const {
        t: IV
      } = (0, kV.F)(), SV = (0, OX.c)(), gV = (0, lX.h)(), [ZV] = (0, tV.useState)((() => performance.now())), bV = (0, TX.i)(ZV), [, LV, , wV, nV, eV, lV, EV, OV, FV] = XV;
      return (0, YV.jsx)(rX.c, {
        close: fV,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, YV.jsxs)("section", {
          className: jV()("BedwarsResults", "win" === LV ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, YV.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, YV.jsx)(TV.c, {
              children: CV(IV, XV)
            }), "spectated" !== LV && "" !== wV && (0, YV.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, sV.o)(wV),
              children: IV(`${UV}teamWins`, {
                team: (0, sV.n)(IV, wV)
              })
            })]
          }), (0, YV.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [eV && (0, YV.jsx)(iX, {
              mvp: eV
            }), "spectated" !== LV && (0, YV.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, YV.jsx)(TV.d, {
                value: String(EV),
                label: IV(`${UV}finalKills`)
              }), (0, YV.jsx)(TV.d, {
                value: String(OV),
                label: IV(`${UV}bedsBroken`)
              }), (0, YV.jsx)(TV.d, {
                value: String(lV),
                label: IV(`${UV}kills`)
              })]
            }), nV.length > 0 && (0, YV.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: nV.map((VV => (0, YV.jsx)(zX, {
                entry: VV,
                mine: VV[0] === PV && "spectated" !== LV
              }, VV[0])))
            })]
          }), (0, YV.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, YV.jsxs)(FX.I, {
              onClick: CX.e,
              disabled: !bV,
              touchPressOn: "pointerup",
              children: [(0, YV.jsx)(cV.e, {
                name: "door-open"
              }), " ", IV(`${UV}leave`)]
            }), (0, YV.jsx)(FX.d, {
              onClick: fV,
              disabled: !bV,
              touchPressOn: "pointerup",
              children: IV("sessionBasedGame:stayInLobby")
            }), (0, YV.jsxs)(FX.k, {
              className: "BedwarsResultsPlayAgain",
              onClick: SV,
              disabled: !bV,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, YV.jsx)(WX.e, {
                secondsLeft: pV,
                totalSeconds: Math.round(FV / 1e3),
                done: !1
              }), IV("respawnPage:playAgain")]
            })]
          }), null !== gV && (0, YV.jsx)(lX.g, {
            offer: gV
          })]
        })
      })
    }

    function iX(VV) {
      let {
        mvp: [XV, PV, tV, , , pV, fV]
      } = VV;
      const {
        t: IV
      } = (0, kV.F)(), SV = (0, TV.n)();
      return (0, YV.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, sV.o)(tV),
        children: [(0, YV.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, YV.jsx)(cV.e, {
            name: "crown"
          })
        }), (0, YV.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, YV.jsx)(TV.b, {
            playerId: XV
          })
        }), (0, YV.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: IV(`${UV}mvp`)
        }), (0, YV.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: SV(PV)
        }), (0, YV.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: IV(`${UV}mvpStats`, {
            finalKills: String(pV),
            beds: String(fV)
          })
        })]
      })
    }

    function zX(VV) {
      let {
        entry: [XV, PV],
        mine: tV
      } = VV;
      const {
        t: pV
      } = (0, kV.F)();
      return (0, YV.jsxs)("li", {
        className: jV()("BedwarsResultsPlace SmallTextBold", {
          Mine: tV
        }),
        style: (0, sV.o)(XV),
        children: [(0, YV.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", PV]
        }), (0, YV.jsx)(OV, {
          team: XV
        }), (0, YV.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, sV.n)(pV, XV)
        })]
      })
    }

    function uX(VV) {
      var XV, PV;
      let {
        store: pV
      } = VV;
      const IV = "lobby" !== (null !== (XV = null === (PV = (0, eV.g)(pV, "hud").wire) || void 0 === PV ? void 0 : PV[0]) && void 0 !== XV ? XV : "lobby");
      return (0, LX.e)(IV), (0, tV.useEffect)((() => {
        const VV = (0, fV.R)((VV => (0, YV.jsx)(sX, {
            store: pV,
            state: VV
          }))),
          XV = (0, fV.J)(((VV, XV) => (0, YV.jsx)(UX, {
            store: pV,
            actions: VV,
            showing: XV
          })));
        return () => {
          VV(), XV()
        }
      }), [pV]), (0, YV.jsx)(dX, {
        store: pV
      })
    }

    function vX(VV) {
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)(kX, {
          ...VV
        }), (0, YV.jsx)(uX, {
          ...VV
        }), (0, YV.jsx)(BV, {
          ...VV
        })]
      })
    }
    const DX = "BedwarsUi",
      BX = function(VV, XV, PV) {
        let gV;
        const jV = new zV;
        let ZV = null,
          cV = null;
        return {
          plugins: {
            placeAgainstBeds: (0, IV.d)()
          },
          onCreate: VV => {
            gV = VV, document.body.classList.add(DX), cV = (0, SV.g)(gV), ZV = (0, fV.U)((0, tV.createElement)(vX, {
              store: jV,
              votes: cV
            }), {
              content: (0, tV.createElement)(FV, {
                store: jV,
                variation: PV
              })
            })
          },
          onClose: () => {
            var VV, XV;
            document.body.classList.remove(DX), null === (VV = ZV) || void 0 === VV || VV(), ZV = null, null === (XV = cV) || void 0 === XV || XV.dispose(), cV = null
          },
          onReceivedMessageFromServer: (VV, XV) => {
            if (jV.Oc(VV, XV), VV === pV) {
              var PV;
              const VV = jV.get("lobby").wire;
              null === (PV = cV) || void 0 === PV || PV.onCards("lobby" === VV[0] ? VV[7] : [])
            }
          },
          onPlayerAltAction: (VV, XV, PV, tV, pV, fV) => {
            ((VV, XV) => {
              if (!XV || "Mesh" !== gV.getEntityType(XV)) return;
              const PV = gV.getEntityName(XV);
              "Upgrades" === PV ? gV.openShop(VV, !1, "Upgrades") : "Items" === PV && gV.openShop(VV, !1, "Recommended")
            })(VV, fV)
          }
        }
      }
  },
  36484: (VV, XV, PV) => {
    PV.d(XV, {
      C: () => gV,
      D: () => ZV,
      F: () => nV,
      b: () => fV,
      f: () => pV,
      i: () => SV,
      j: () => cV,
      n: () => jV,
      o: () => IV,
      q: () => LV,
      t: () => TV,
      u: () => eV,
      y: () => bV
    });
    var tV = PV(411);
    const pV = "bedwarsHud:",
      fV = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function IV(VV) {
      if ("" !== VV) return {
        "--team": (0, tV.cb)(VV),
        "--teamText": (0, tV.fb)(VV)
      }
    }

    function SV(VV) {
      return `${(0,tV.$)(VV)} Bed`
    }

    function gV(VV) {
      const XV = /^_?(\w+) Bed$/.exec(VV);
      return XV ? (0, tV.Q)(XV[1]) : null
    }

    function jV(VV, XV) {
      return VV(`${pV}team_${XV}`)
    }

    function ZV(VV, XV) {
      return [...VV.filter((VV => {
        let [PV] = VV;
        return PV === XV
      })), ...VV.filter((VV => {
        let [PV] = VV;
        return PV !== XV
      }))]
    }

    function cV(VV, XV) {
      return VV(`${pV}phase_${XV}`)
    }

    function bV(VV) {
      switch (VV) {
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
    const kV = new Set(["armour", "damage", "generator"]);

    function LV(VV, XV, PV) {
      return kV.has(XV) ? VV(`${pV}upgrade_${XV}`, {
        level: (0, tV.U)(PV)
      }) : VV("alarm" === XV && PV >= 2 ? `${pV}upgrade_recallAlarm` : `${pV}upgrade_${XV}`)
    }

    function TV(VV) {
      return VV.chest ? null : fV.map((XV => {
        let PV = 0;
        for (const pV of VV.player) {
          var tV;
          if ((null === pV || void 0 === pV ? void 0 : pV.name) === XV) PV += null !== (tV = pV.amount) && void 0 !== tV ? tV : 1
        }
        return PV
      })).join(",")
    }

    function wV(VV) {
      return VV.split(",").map(Number)
    }

    function nV(VV, XV) {
      const PV = null === XV ? void 0 : wV(XV);
      return Object.fromEntries(fV.map(((XV, tV) => {
        var pV;
        const fV = VV[XV],
          IV = null !== (pV = null === fV || void 0 === fV ? void 0 : fV.amount) && void 0 !== pV ? pV : 0,
          SV = null === fV || void 0 === fV ? void 0 : fV.inventoryAmount;
        return [XV, PV && void 0 !== SV ? Math.max(0, IV + PV[tV] - SV) : IV]
      })))
    }

    function eV(VV, XV) {
      const PV = wV(XV);
      return fV.every(((XV, tV) => {
        var pV;
        return (null === (pV = VV[XV]) || void 0 === pV ? void 0 : pV.inventoryAmount) === PV[tV]
      }))
    }
  },
  40929: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV
    });
    var tV = PV(411),
      pV = PV(39830),
      fV = PV(5785);
    const IV = ["Leaf Bed", "_Leaf Bed Head", ...tV.Zc.flatMap((VV => [`${VV} Bed`, `_${VV} Bed Head`, `${VV} Strongbed`, `_${VV} Strongbed Head`]))];

    function SV() {
      let VV;
      return {
        onCreate(XV) {
          VV = XV
        },
        altVetoBlocks: IV,
        onPlayerAttemptAltAction(XV, PV, tV, IV, SV, gV) {
          var jV;
          if ((0, pV.e)(VV.getMetaInfo(SV).rootName) && !VV.isEntityInteractable(gV) && (0, fV.f)(null === (jV = VV.HtV(XV)) || void 0 === jV ? void 0 : jV.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42284: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(39510),
      IV = PV(1452);

    function SV(VV) {
      let {
        place: XV,
        hidden: PV = !1,
        children: tV
      } = VV;
      return "OverHotbar" !== XV ? (0, IV.jsx)("div", {
        className: pV()("ClientGameCentreSlot", XV, {
          Hidden: PV
        }),
        children: tV
      }) : (0, IV.jsx)(fV.g, {
        children: (0, IV.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, IV.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: tV
          })
        })
      })
    }
  },
  42264: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV
    });
    var tV = PV(39510),
      pV = PV(2337),
      fV = PV(42250),
      IV = PV(1452);

    function SV(VV) {
      let {
        status: XV,
        cards: PV
      } = VV;
      const SV = (0, pV.h)("localPlayerAlive");
      return (0, fV.k)() ? null : (0, IV.jsxs)(IV.Fragment, {
        children: [XV, SV && PV && (0, IV.jsx)(tV.g, {
          children: PV
        })]
      })
    }
  },
  42269: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => TV,
      g: () => nV,
      j: () => kV,
      m: () => wV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1596),
      SV = PV(36623),
      gV = PV(39555),
      jV = PV(24),
      ZV = PV(1338),
      cV = PV(1452);
    const bV = 10;

    function kV(VV) {
      let {
        waiting: XV,
        startsAt: PV,
        children: pV
      } = VV;
      const [fV, IV] = (0, tV.useState)(null), [gV, jV] = (0, tV.useState)(null), ZV = (0, SV.n)(fV, gV);
      return (0, cV.jsx)("div", {
        ref: jV,
        className: "LobbyStatusContainer",
        style: null === ZV ? void 0 : {
          top: ZV
        },
        children: (0, cV.jsxs)("div", {
          ref: IV,
          className: "LobbyStatus",
          children: [(0, cV.jsx)(LV, {
            waiting: XV,
            startsAt: PV
          }), void 0 !== pV && (0, cV.jsx)("div", {
            className: "LobbyStatusRow",
            children: pV
          })]
        })
      })
    }

    function LV(VV) {
      let {
        waiting: XV,
        startsAt: PV
      } = VV;
      const {
        t: tV
      } = (0, ZV.F)(), pV = (0, gV.g)(XV ? 0 : PV);
      return (0, cV.jsxs)("div", {
        className: "LobbyCountdown",
        children: [XV && (0, cV.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: tV("clientGameLobby:waiting")
        }), !XV && (0, cV.jsxs)(cV.Fragment, {
          children: [(0, cV.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: tV("clientGameLobby:startingIn")
          }), (0, cV.jsx)("span", {
            className: fV()("LobbyCountdownTime", {
              Soon: pV < bV
            }),
            children: (0, gV.c)(pV)
          })]
        })]
      })
    }

    function TV(VV) {
      let {
        count: XV,
        cap: PV,
        mine: tV,
        style: pV,
        label: IV,
        className: SV,
        title: gV
      } = VV;
      const {
        t: jV
      } = (0, ZV.F)();
      return (0, cV.jsxs)("span", {
        className: fV()("LobbyPad", SV, {
          Mine: tV,
          Full: XV >= PV
        }),
        style: pV,
        title: gV,
        children: [IV, (0, cV.jsx)("span", {
          className: "LobbyPadCount",
          children: jV("clientGameLobby:teamCount", {
            count: XV,
            cap: PV
          })
        })]
      })
    }

    function wV(VV) {
      let {
        onPad: XV
      } = VV;
      const {
        t: PV
      } = (0, ZV.F)(), {
        isTouchScreen: tV
      } = (0, jV.k)(["isTouchScreen"]);
      return (0, cV.jsx)("span", {
        className: "LobbyTeamHint",
        children: PV(tV ? "clientGameLobby:teamHintTouch" : XV ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function nV(VV) {
      let {
        count: XV,
        max: PV
      } = VV;
      const {
        t: tV
      } = (0, ZV.F)();
      return (0, cV.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, cV.jsx)(IV.e, {
          name: "user-group"
        }), tV("clientGameLobby:players", {
          count: XV,
          max: PV
        })]
      })
    }
  },
  42234: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV,
      g: () => gV
    });
    var tV = PV(42238),
      pV = PV(41418),
      fV = PV(32);
    const IV = "clientGame:mapVote";
    class SV {
      constructor(VV, XV) {
        this.mZ = VV, this.api = XV, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = VV => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: VV
          }), this.flush()
        }, this.setHidden = VV => {
          this.set({
            ...this.view,
            hidden: VV
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(VV) {
        const XV = VV.map((VV => VV[0])).join("\n");
        if (XV !== this.cardsKey) return this.cardsKey = XV, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const PV = this.view.pending;
        if (null === PV) return;
        const tV = VV.find((VV => VV[0] === PV));
        (!tV || tV[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const VV = this.view.pending;
        this.unsent && null !== VV && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(tV.c, {
          lobbyMapKey: VV
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== VV || this.set({
            ...this.view,
            pending: null
          })
        }), pV.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(VV) {
        this.view = VV, this.mZ(VV)
      }
    }

    function gV(VV) {
      return new SV((VV => {
        fV.j.mZ(IV, VV, !0)
      }), VV)
    }
  },
  42277: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => aV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(42238),
      SV = PV(2416),
      gV = PV(2421),
      jV = PV(1596),
      ZV = PV(2445),
      cV = PV(2448),
      bV = PV(2412),
      kV = PV(1736),
      LV = PV(6345),
      TV = PV(3633),
      wV = PV(2349),
      nV = PV(5858),
      eV = PV(4036),
      sV = PV(1728),
      YV = PV(1458),
      UV = PV(1470),
      CV = PV(24),
      lV = PV(2337),
      EV = PV(1338),
      OV = PV(1759),
      FV = PV(42234),
      KV = PV(1452);
    const rV = "MapVoteStripOpen",
      WV = "mapVoteStrip",
      dV = 8;

    function aV(VV) {
      var XV, PV, pV, SV, LV;
      let {
        maps: TV,
        myVoteWeight: lV,
        votes: dV,
        imageDir: aV,
        mutationLabel: zV,
        className: uV
      } = VV;
      const {
        t: vV
      } = (0, EV.F)(), DV = (0, gV.usePurchasesAllowed)(), BV = lV > 1, QV = !BV && DV && (0, ZV.d)(Date.now()), oV = (0, sV.j)(FV.d, dV.getView()), {
        isTouchScreen: hV,
        openInGameMenuName: qV,
        openEverythingMenuName: GV,
        loadingOverlayVisible: JV
      } = (0, CV.k)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), NV = null !== qV || null !== GV, RV = (0, eV.c)(), MV = !hV && !oV.hidden && !NV && !RV;
      (0, nV.b)(!0, MV, WV, !0);
      const AV = MV && !JV;
      (0, tV.useEffect)((() => {
        if (!AV) return;
        const VV = VV => {
          var XV;
          if (!VV.isTrusted || "mouse" !== VV.pointerType || VV.target !== (null === (XV = (0, UV.O)().gameRender()) || void 0 === XV ? void 0 : XV.canvas)) return;
          const PV = (0, YV.o)();
          1 === PV.length && PV[0] === WV && (dV.setHidden(!0), (0, YV.p)(WV))
        };
        return window.addEventListener("pointerdown", VV, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", VV, {
            capture: !0
          })
        }
      }), [AV, dV]), (0, tV.useEffect)((() => {
        if (!oV.hidden && !hV) return document.body.classList.add(rV), () => {
          document.body.classList.remove(rV)
        }
      }), [oV.hidden, hV]);
      const yV = null !== (XV = null !== (PV = oV.pending) && void 0 !== PV ? PV : null === (pV = TV.find((VV => VV[6]))) || void 0 === pV ? void 0 : pV[0]) && void 0 !== XV ? XV : null,
        xV = null !== (SV = null === (LV = TV.find((VV => VV[0] === yV))) || void 0 === LV ? void 0 : LV[1]) && void 0 !== SV ? SV : null;
      return JV ? null : oV.hidden ? (0, KV.jsxs)("button", {
        type: "button",
        className: "MapVoteChip",
        "data-over-keys": "",
        ...(0, OV.f)((() => {
          dV.setHidden(!1)
        }), "pointerup"),
        children: [(0, KV.jsx)("span", {
          className: "MapVoteChipLabel",
          children: vV("clientGameLobby:mapVote")
        }), (0, KV.jsx)("span", {
          className: "MapVoteChipVote",
          children: null !== xV && void 0 !== xV ? xV : vV("clientGameLobby:notVoted")
        }), !hV && (0, KV.jsxs)("span", {
          className: "MapVoteChipShop",
          children: [vV("clientGameLobby:voteInShop"), (0, KV.jsx)(wV.d, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, KV.jsx)(jV.e, {
          name: "angle-up"
        })]
      }) : (0, KV.jsxs)("div", {
        className: fV()("MapVoteStrip", uV, {
          Touch: hV
        }),
        "data-over-keys": "",
        children: [(0, KV.jsxs)("div", {
          className: "MapVoteHeader",
          children: [(0, KV.jsx)("span", {
            className: "MapVoteTitle",
            children: vV(hV && QV ? "clientGameLobby:mapVote" : "clientGameLobby:voteTitle")
          }), (0, KV.jsx)("span", {
            className: "MapVoteHint",
            children: vV("clientGameLobby:voteHint")
          }), QV && (0, KV.jsxs)(kV.q, {
            className: "MapVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, bV.c)()
            },
            children: [(0, KV.jsx)(cV.c, {}), vV("hyperMapVote:getForVote")]
          }), (0, KV.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, OV.f)((() => {
              dV.setHidden(!0)
            }), "pointerup"),
            children: [vV("clientGameLobby:hide"), (0, KV.jsx)(jV.e, {
              name: "angle-down"
            })]
          })]
        }), (0, KV.jsx)("div", {
          className: "MapVoteCards",
          style: {
            "--map-cards": TV.length
          },
          children: TV.map(((VV, XV) => (0, KV.jsx)(iV, {
            map: VV,
            chance: (0, IV.e)(TV, XV),
            mine: yV === VV[0],
            doubleVote: BV,
            onVote: dV.vote,
            showHeads: !hV,
            imageDir: aV,
            mutationLabel: zV(VV[3])
          }, VV[0])))
        })]
      })
    }

    function iV(VV) {
      let {
        map: XV,
        chance: PV,
        mine: pV,
        doubleVote: IV,
        onVote: gV,
        showHeads: ZV,
        imageDir: bV,
        mutationLabel: kV
      } = VV;
      const {
        t: TV
      } = (0, EV.F)(), [wV, nV, eV, , sV, , , YV, UV] = XV, [CV, lV] = (0, tV.useState)(!1);
      return (0, KV.jsxs)("button", {
        type: "button",
        className: fV()("MapVoteCard", {
          Mine: pV
        }),
        "aria-pressed": pV,
        ...(0, OV.f)((() => {
          pV || gV(wV)
        }), "pointerup"),
        children: [(0, KV.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== UV && (0, KV.jsx)(LV.d, {
            game: {
              schematicId: UV
            }
          }), null === UV && !CV && (0, KV.jsx)("img", {
            alt: "",
            src: `/textures/games/${bV}/${eV}`,
            onError: () => {
              lV(!0)
            }
          }), sV && (0, KV.jsx)("span", {
            className: "MapVoteCardNew",
            children: TV("clientGameLobby:new")
          }), null !== kV && (0, KV.jsx)("span", {
            className: "MapVoteCardMutation",
            children: kV
          }), !pV && (0, KV.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: TV("clientGameLobby:vote")
          }), pV && (0, KV.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, KV.jsx)(jV.e, {
              name: "check"
            })
          })]
        }), (0, KV.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, KV.jsx)("span", {
            className: "MapVoteCardName",
            children: nV
          }), pV && IV && (0, KV.jsxs)("span", {
            className: "MapVoteCardHyper",
            title: TV("clientGameLobby:hyperVote", {
              weight: SV.e
            }),
            children: [(0, KV.jsx)(cV.c, {}), TV("clientGameLobby:hyperVoteMark", {
              weight: SV.e
            })]
          }), (0, KV.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [YV.length, (0, KV.jsx)(jV.e, {
              name: "user"
            })]
          })]
        }), (0, KV.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, KV.jsx)("i", {
            style: {
              width: `${PV}%`
            }
          })
        }), (0, KV.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [ZV && (0, KV.jsx)(zV, {
            voters: YV
          }), (0, KV.jsx)("span", {
            className: "MapVoteCardChance",
            children: TV("clientGameLobby:chance", {
              percent: PV
            })
          })]
        })]
      })
    }

    function zV(VV) {
      let {
        voters: XV
      } = VV;
      const PV = (0, lV.h)("players");
      return (0, KV.jsx)("span", {
        className: "MapVoteCardHeads",
        children: XV.slice(0, dV).map((VV => {
          var XV;
          const tV = null === (XV = PV.byId[VV]) || void 0 === XV ? void 0 : XV.cosmetics;
          return tV && (0, KV.jsx)(TV.b, {
            cosmetics: tV
          }, VV)
        }))
      })
    }
  },
  42243: (VV, XV, PV) => {
    PV.d(XV, {
      i: () => bV,
      b: () => LV,
      f: () => kV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1596),
      IV = PV(1736),
      SV = PV(5843),
      gV = PV(6351),
      jV = PV(3750),
      ZV = PV(42250),
      cV = PV(1452);

    function bV(VV) {
      let {
        titleId: XV,
        title: PV,
        meta: tV,
        className: gV,
        children: ZV,
        footer: bV
      } = VV;
      return (0, cV.jsx)(SV.c, {
        close: jV.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, cV.jsxs)("section", {
          className: pV()("MatchBoard", gV),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": XV,
          children: [(0, cV.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [(0, cV.jsxs)("h2", {
              id: XV,
              className: "SmallTextBold",
              children: [(0, cV.jsx)(fV.e, {
                name: "list"
              }), PV]
            }), (0, cV.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: tV
            }), (0, cV.jsx)(IV.g, {
              className: "MatchBoardClose",
              onClick: jV.o
            })]
          }), (0, cV.jsx)("div", {
            className: "MatchBoardColumns",
            children: ZV
          }), bV && (0, cV.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: bV
          })]
        })
      })
    }

    function kV(VV) {
      let {
        columns: XV,
        teamStyle: PV,
        rows: tV,
        getRowKey: fV,
        renderRow: IV,
        className: SV
      } = VV;
      return (0, cV.jsx)("div", {
        className: pV()("MatchBoardColumn", SV),
        style: PV,
        children: (0, cV.jsx)(gV.c, {
          className: pV()("MatchBoardTable", {
            Team: void 0 !== PV
          }),
          columns: XV,
          rows: tV,
          getRowKey: fV,
          renderRow: IV
        })
      })
    }

    function LV(VV) {
      let {
        playerId: XV,
        name: PV,
        mine: tV,
        dead: fV,
        values: IV,
        lead: SV,
        note: gV,
        style: jV
      } = VV;
      return (0, cV.jsxs)("tr", {
        className: pV()({
          Mine: tV,
          Dead: fV
        }),
        style: jV,
        children: [(0, cV.jsx)("td", {
          children: (0, cV.jsxs)("span", {
            className: "MatchBoardName",
            children: [SV, (0, cV.jsx)(ZV.b, {
              playerId: XV
            }), (0, cV.jsx)("span", {
              className: "MatchBoardNameText",
              children: PV
            }), gV && (0, cV.jsx)("small", {
              className: "MatchBoardNote",
              children: gV
            })]
          })
        }), IV.map(((VV, XV) => (0, cV.jsx)("td", {
          children: VV
        }, XV)))]
      })
    }
  },
  42306: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => jV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1596),
      IV = PV(1452);
    const SV = 19,
      gV = 2 * Math.PI * SV;

    function jV(VV) {
      let {
        secondsLeft: XV,
        totalSeconds: PV,
        done: tV,
        className: jV
      } = VV;
      const ZV = PV > 0 ? Math.min(1, XV / PV) : 0;
      return (0, IV.jsxs)("div", {
        className: pV()("MatchCountdownRing", jV),
        children: [(0, IV.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, IV.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: SV
          }), (0, IV.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: SV,
            strokeDasharray: gV,
            strokeDashoffset: gV * (1 - (tV ? 0 : ZV))
          })]
        }), (0, IV.jsxs)("b", {
          className: "FullyFancyText",
          children: [tV && (0, IV.jsx)(fV.e, {
            name: "check"
          }), !tV && XV]
        })]
      })
    }
  },
  42302: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV
    });
    var tV = PV(1596),
      pV = PV(42306),
      fV = PV(42250),
      IV = PV(1452);

    function SV(VV) {
      let {
        killerId: XV,
        eyebrow: PV,
        title: SV,
        detail: gV,
        state: jV
      } = VV;
      return (0, IV.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== XV && (0, IV.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, IV.jsx)(fV.b, {
            playerId: XV
          })
        }), null === XV && (0, IV.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, IV.jsx)(tV.e, {
            name: "skull"
          })
        }), (0, IV.jsxs)("div", {
          className: "MatchDeathWho",
          children: [PV && (0, IV.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: PV
          }), (0, IV.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: SV
          }), gV && (0, IV.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: gV
          })]
        }), (0, IV.jsx)(pV.e, {
          secondsLeft: jV.secondsLeft,
          totalSeconds: jV.totalSeconds,
          done: jV.alive || jV.secondsLeft <= 0
        })]
      })
    }
  },
  42250: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => cV,
      c: () => TV,
      d: () => LV,
      h: () => bV,
      k: () => kV,
      n: () => ZV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(2337),
      SV = PV(3633),
      gV = PV(1422),
      jV = PV(1452);

    function ZV() {
      const VV = (0, IV.h)("hiddenPlayerNames");
      return (0, tV.useCallback)((XV => "" === XV ? "" : (0, gV.g)(XV, VV)), [VV])
    }

    function cV(VV) {
      var XV;
      let {
        playerId: PV
      } = VV;
      const tV = null === (XV = (0, IV.h)("players").byId[PV]) || void 0 === XV ? void 0 : XV.cosmetics;
      return (0, jV.jsx)(SV.b, {
        cosmetics: null !== tV && void 0 !== tV ? tV : {}
      })
    }

    function bV() {
      return (0, IV.d)("players", (VV => VV.localId))
    }

    function kV() {
      return (0, IV.d)("connectedGame", (VV => VV.replay))
    }

    function LV(VV) {
      let {
        icon: XV,
        value: PV,
        label: tV,
        gold: pV = !1
      } = VV;
      return (0, jV.jsxs)("div", {
        className: "MatchStat",
        children: [(0, jV.jsxs)("b", {
          className: fV()("FullyFancyText", {
            Gold: pV
          }),
          children: [XV, PV]
        }), (0, jV.jsx)("span", {
          className: "SmallTextBold",
          children: tV
        })]
      })
    }

    function TV(VV) {
      let {
        children: XV
      } = VV;
      return (0, jV.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: XV
      })
    }
  },
  42294: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV
    });
    var tV = PV(70),
      pV = PV(3750);

    function fV(VV) {
      (0, tV.useEffect)((() => {
        if (!VV) return;
        const XV = (0, pV.M)(pV.G);
        return () => {
          XV(), (0, pV.n)()
        }
      }), [VV])
    }
  },
  42309: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(70);
    const pV = 3e3;

    function fV(VV, XV) {
      var PV;
      const fV = (0, tV.useRef)(performance.now()),
        IV = (0, tV.useRef)(XV);
      !XV && IV.current && (fV.current = performance.now()), IV.current = XV;
      const SV = (0, tV.useRef)(null);
      return VV && VV.at >= fV.current - pV && (SV.current = {
        diedAt: fV.current,
        wire: VV.wire
      }), (null === (PV = SV.current) || void 0 === PV ? void 0 : PV.diedAt) === fV.current ? SV.current.wire : null
    }
  },
  42282: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => gV
    });
    var tV = PV(70),
      pV = PV(36623),
      fV = PV(2068);
    const IV = "--clientGameKillfeedOffset",
      SV = .3;

    function gV(VV, XV) {
      (0, tV.useLayoutEffect)((() => {
        if (!VV || null === XV) return;
        let PV = null;
        const tV = VV => {
            PV = VV, null === VV ? document.body.style.removeProperty(IV) : document.body.style.setProperty(IV, `${VV}px`)
          },
          gV = () => {
            var XV;
            const IV = document.querySelector(".InGameUi .Killfeed");
            if (!IV) return void tV(null);
            const gV = SV * (0, fV.getRemInPx)(),
              jV = IV.getBoundingClientRect().top - (null !== (XV = PV) && void 0 !== XV ? XV : gV);
            tV(Math.max(Math.ceil(gV), Math.ceil(VV.getBoundingClientRect().bottom + pV.b - jV)))
          },
          jV = new ResizeObserver(gV);
        jV.observe(VV);
        const ZV = document.querySelector(`.InGameUi .${pV.h}`);
        return ZV && jV.observe(ZV), gV(), window.addEventListener("resize", gV), () => {
          jV.disconnect(), window.removeEventListener("resize", gV), tV(null)
        }
      }), [VV, XV])
    }
  },
  42287: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    var tV = PV(70);

    function pV(VV) {
      const [XV, PV] = (0, tV.useReducer)((VV => VV + 1), 0);
      (0, tV.useEffect)((() => {
        const XV = VV - performance.now();
        if (0 === VV || XV <= 0) return;
        const tV = window.setTimeout(PV, Math.ceil(XV));
        return () => {
          window.clearTimeout(tV)
        }
      }), [VV, XV])
    }
  },
  42238: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      e: () => pV
    });
    const tV = "lobbyMapVote";

    function pV(VV, XV) {
      const PV = VV.reduce(((VV, XV) => VV + XV[5]), 0);
      return 0 === PV ? 0 === VV.length ? 0 : Math.round(100 / VV.length) : Math.round(VV[XV][5] / PV * 100)
    }
  },
  39830: (VV, XV, PV) => {
    function tV(VV) {
      return VV.includes("Leaf Bed")
    }

    function pV(VV) {
      return / Bed(?: Head)?(?:\||$)/.test(VV) && !tV(VV)
    }

    function fV(VV) {
      return VV.includes(" Strongbed")
    }

    function IV(VV) {
      return tV(VV) || pV(VV) || fV(VV)
    }
    PV.d(XV, {
      e: () => IV,
      i: () => tV,
      m: () => fV,
      q: () => pV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);