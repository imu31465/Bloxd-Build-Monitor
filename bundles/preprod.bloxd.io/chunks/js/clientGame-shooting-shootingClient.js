export const id = 31;
export const ids = [31];
export const modules = {
  39761: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => wI,
      h: () => cI,
      j: () => AI
    });
    var WI = sI(36594),
      QI = sI(3878),
      TI = sI(3880),
      eI = sI(10712),
      gI = sI(1825),
      MI = sI(73),
      OI = sI(95),
      lI = sI(1575);

    function AI() {
      var II;
      return (0, gI.i)(QI.f, (0, QI.z)()), (0, lI.jsx)(lI.Fragment, {
        children: null === (II = (0, QI.z)()) || void 0 === II ? void 0 : II.content
      })
    }

    function cI(II) {
      var RI;
      let {
        show: sI
      } = II;
      (0, gI.i)(QI.f, (0, QI.z)());
      const OI = null === (RI = (0, QI.z)()) || void 0 === RI ? void 0 : RI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        sI || (null === OI || void 0 === OI || null === (II = OI.onClose) || void 0 === II || II.call(OI), (0, TI.p)())
      }), [sI, OI]), (0, MI.useEffect)((() => sI ? (0, eI.f)(TI.y, TI.h) : void 0), [sI]), (0, lI.jsx)(WI.b, {
        showing: sI,
        globallyUniqueKey: "clientGameMenu",
        children: null === OI || void 0 === OI ? void 0 : OI.content
      })
    }
    const zI = new Map,
      JI = new Set;

    function qI(II, RI) {
      RI ? zI.set(II, RI) : zI.delete(II);
      for (const sI of JI) sI()
    }

    function XI(II) {
      let {
        placement: RI = "bottom"
      } = II;
      const sI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => {
        const II = sI.current;
        return qI(RI, II), () => {
          zI.get(RI) === II && qI(RI, null)
        }
      }), [RI]), (0, lI.jsx)("div", {
        ref: sI,
        id: `clientGameHud-${RI}`,
        style: {
          display: "contents"
        }
      })
    }

    function wI(II) {
      let {
        children: RI,
        placement: sI = "bottom"
      } = II;
      const [WI, QI] = (0, MI.useState)((() => {
        var II;
        return null !== (II = zI.get(sI)) && void 0 !== II ? II : null
      }));
      return (0, MI.useEffect)((() => {
        const II = () => {
          var II;
          QI(null !== (II = zI.get(sI)) && void 0 !== II ? II : null)
        };
        return JI.add(II), II(), () => {
          JI.delete(II)
        }
      }), [sI]), WI ? (0, OI.createPortal)(RI, WI) : null
    }
  },
  6546: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1747),
      eI = sI(1845),
      gI = sI(5471),
      MI = sI(157),
      OI = sI(4409),
      lI = sI(5499),
      AI = sI(1575);

    function cI(II) {
      let {
        game: RI
      } = II;
      const sI = (0, MI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        WI = (0, OI.h)(RI, sI),
        cI = (0, gI.f)(WI),
        zI = void 0 !== cI.blurhash;
      return (0, AI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [cI.isLoading && !zI && (0, AI.jsx)(eI.b, {
          loaderType: "Secondary"
        }), !cI.failed && (null !== cI.src || zI) && (0, AI.jsx)("div", {
          className: QI()("SchematicImage", lI.f, {
            SchematicImageFadeIn: cI.fadeIn && !zI
          }),
          style: (0, lI.e)(cI),
          children: (0, AI.jsx)(lI.d, {
            image: cI
          })
        }), cI.failed && (0, AI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, AI.jsx)(TI.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36615: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI
    });
    var WI = sI(1872),
      QI = sI(1867),
      TI = sI(2596),
      eI = sI(2405),
      gI = sI(1575);

    function MI(II) {
      return Array.isArray(II) ? II.map((II => "object" === typeof II && "style" in II && II.style ? {
        ...II,
        style: {
          ...II.style,
          colour: void 0,
          color: void 0
        }
      } : II)) : II
    }

    function OI(II) {
      var RI, sI;
      let {
        title: OI,
        buttonText: lI,
        onClick: AI,
        analyticsClick: cI,
        touchPressOn: zI
      } = II;
      return (0, gI.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, WI.getAnalyticsClickAttributes)(cI),
        ...zI ? (0, QI.c)(AI, zI) : {
          onClick: AI
        },
        children: [(0, gI.jsx)(TI.e, {
          className: "ShopHyperOfferLogo"
        }), (0, gI.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, gI.jsx)(eI.c, {
            text: null !== (RI = MI(OI)) && void 0 !== RI ? RI : ""
          })
        }), (0, gI.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, gI.jsx)(eI.c, {
            text: null !== (sI = MI(lI)) && void 0 !== sI ? sI : ""
          })
        })]
      })
    }
  },
  36594: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(6034),
      QI = sI(6036);

    function TI(II) {
      let {
        children: RI,
        showing: sI,
        globallyUniqueKey: TI,
        alwaysMountChildren: eI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: MI = !1
      } = II;
      return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
    }
  },
  6555: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1575);

    function gI(II) {
      let {
        columns: RI,
        rows: sI,
        getRowKey: QI,
        renderRow: gI,
        className: MI
      } = II;
      return (0, eI.jsxs)("table", {
        className: TI()("Table", MI),
        children: [(0, eI.jsx)("thead", {
          children: (0, eI.jsx)("tr", {
            children: RI.map((II => (0, eI.jsx)("th", {
              children: II.header
            }, II.key)))
          })
        }), (0, eI.jsx)("tbody", {
          children: sI.map(((II, RI) => (0, eI.jsx)(WI.Fragment, {
            children: gI(II, RI)
          }, QI(II))))
        })]
      })
    }
  },
  36787: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      f: () => MI,
      i: () => OI,
      j: () => lI,
      l: () => JI
    });
    var WI = sI(73),
      QI = sI(5031),
      TI = sI(3969),
      eI = sI(35);
    const gI = 8,
      MI = "InGameHeaderContainer",
      OI = "TopRightElements";

    function lI(II) {
      const [RI] = (0, QI.c)(), [sI, TI] = (0, WI.useState)(!1);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const RI = document.querySelector(`.${MI}`),
          sI = document.querySelector(`.${OI}`),
          WI = () => {
            const WI = II.getBoundingClientRect(),
              QI = RI ? RI.getBoundingClientRect().right : 0,
              eI = sI ? sI.getBoundingClientRect().left : window.innerWidth,
              MI = WI.left < QI + gI,
              OI = WI.right > eI - gI;
            TI(MI || OI)
          };
        WI();
        const QI = new ResizeObserver(WI);
        return QI.observe(II), RI && QI.observe(RI), sI && QI.observe(sI), () => {
          QI.disconnect()
        }
      }), [II, RI]), sI
    }
    const AI = `.InGameUi .${MI}`,
      cI = [AI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zI = 1e3;

    function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [QI, MI] = (0, WI.useState)(null);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const WI = new ResizeObserver((() => {
          OI()
        }));
        WI.observe(II), RI && RI !== II && WI.observe(RI);
        let QI = [];

        function OI() {
          var TI, eI, OI;
          const lI = II.getBoundingClientRect(),
            zI = function() {
              const II = cI.map((II => document.querySelector(II))).filter((II => null !== II));
              for (const RI of II) QI.includes(RI) || WI.observe(RI);
              for (const RI of QI) II.includes(RI) || WI.unobserve(RI);
              return QI = II, II
            }(),
            JI = zI.filter((II => {
              const RI = II.getBoundingClientRect();
              return RI.width > 0 && RI.height > 0 && lI.left < RI.right + gI && lI.right > RI.left - gI
            }));
          if (0 === JI.length && !sI) return void MI(null);
          const qI = zI.find((II => II.matches(AI))),
            XI = Math.max(null !== (TI = null === qI || void 0 === qI ? void 0 : qI.getBoundingClientRect().bottom) && void 0 !== TI ? TI : 0, ...JI.map((II => II.getBoundingClientRect().bottom))),
            wI = null !== (eI = null === RI || void 0 === RI || null === (OI = RI.offsetParent) || void 0 === OI ? void 0 : OI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          MI(Math.ceil(XI + gI / 2) - Math.round(wI))
        }
        const lI = setInterval(OI, zI);
        OI(), window.addEventListener("resize", OI);
        const JI = (0, eI.o)(TI.c, OI);
        return () => {
          WI.disconnect(), clearInterval(lI), window.removeEventListener("resize", OI), JI()
        }
      }), [II, RI, sI]), QI
    }
  },
  39796: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      g: () => QI,
      k: () => TI
    });
    var WI = sI(73);

    function QI(II) {
      return gI(II, MI)
    }

    function TI(II) {
      return gI(II, OI)
    }

    function eI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function gI(II, RI) {
      const [, sI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        if (0 === II) return;
        const WI = window.setInterval((() => {
          const WI = RI(II);
          sI((RI => (null === RI || void 0 === RI ? void 0 : RI.endsAt) === II && RI.value === WI ? RI : {
            endsAt: II,
            value: WI
          }))
        }), 250);
        return () => {
          window.clearInterval(WI)
        }
      }), [II, RI]), RI(II)
    }

    function MI(II) {
      return (II - performance.now()) / 1e3
    }

    function OI(II) {
      return Math.max(0, Math.ceil(MI(II)))
    }
  },
  10712: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => QI
    });
    let WI = null;
    const QI = function(II) {
        const RI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return WI = RI, () => {
          WI === RI && (WI = null)
        }
      },
      TI = () => {
        var II;
        return null !== (II = WI) && void 0 !== II && II.canCycle() ? WI.cycle : null
      }
  },
  42519: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    const WI = 1e3;

    function QI(II, RI) {
      const sI = performance.now() + II;
      return 0 !== RI && Math.abs(sI - RI) < WI ? RI : sI
    }
  },
  39672: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      i: () => TI,
      j: () => cI,
      l: () => gI,
      m: () => MI,
      q: () => zI,
      r: () => OI
    });
    var WI = sI(35),
      QI = sI(1686);
    const TI = "clientGameKillfeedChanged";
    let eI = null;

    function gI() {
      return (0, QI.e)() ? null : eI
    }

    function MI() {
      WI.m.QA(TI)
    }

    function OI(II) {
      return eI = II, MI(), () => {
        eI === II && (eI = null, MI())
      }
    }
    const lI = "clientGameHeldItemLabelChanged";
    let AI = null;

    function cI() {
      return (0, QI.e)() ? null : AI
    }

    function zI(II) {
      return AI = II, WI.m.QA(lI), () => {
        AI === II && (AI = null, WI.m.QA(lI))
      }
    }
  },
  42512: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      h: () => eI
    });
    var WI = sI(35),
      QI = sI(1769);
    class TI {
      constructor(II, RI) {
        this.sliceEvent = II, this.slices = RI, this.seq = 0
      }
      get(II) {
        return this.slices[II]
      }
      set(II, RI) {
        this.slices[II] = RI, WI.m.QA(this.sliceEvent(II), RI, !0)
      }
      entry(II) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: II
        }
      }
    }

    function eI(II, RI) {
      return (0, QI.e)(II.sliceEvent(RI), (() => II.get(RI)))
    }
  },
  42959: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => YR
    });
    var WI = sI(73);
    const QI = "shootingLobby",
      TI = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var eI = sI(3878),
      gI = sI(42782),
      MI = sI(42773),
      OI = sI(42490),
      lI = sI(1368),
      AI = sI.n(lI),
      cI = sI(1747),
      zI = sI(39796),
      JI = sI(1468),
      qI = sI(42502),
      XI = sI(42509),
      wI = sI(421);
    const EI = "shootingOverlays:";

    function kI(II, RI) {
      var sI;
      return "tdm" === RI && HI(II) ? TI[II] : null !== (sI = (0, wI.Bb)(II)) && void 0 !== sI ? sI : "#ffffff"
    }

    function bI(II, RI) {
      return {
        "--team": kI(II, RI)
      }
    }
    const xI = {
        Red: `${EI}teamRed`,
        Blue: `${EI}teamBlue`
      },
      SI = {
        diamonds: `${EI}mutation_diamonds`,
        explosives: `${EI}mutation_explosives`,
        gungame: `${EI}mutation_gungame`
      };

    function HI(II) {
      return Object.hasOwn(TI, II)
    }
    const pI = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function vI(II) {
      return pI[II]
    }
    var KI = sI(42512),
      rI = sI(1575);
    const dI = ["Red", "Blue"],
      jI = {
        streak: `${EI}scoreIs_streak`,
        diamonds: `${EI}scoreIs_diamonds`,
        kills: `${EI}scoreIs_kills`
      };

    function nI(II) {
      var RI;
      let {
        store: sI,
        variation: WI
      } = II;
      const {
        t: QI
      } = (0, JI.H)(), TI = (0, KI.h)(sI, "leaderboard"), eI = (0, KI.h)(sI, "hud"), [, gI = "lobby", , MI = "normal", , , OI = "", , , lI = null] = null !== (RI = eI.wire) && void 0 !== RI ? RI : [], wI = (0, zI.k)("match" === gI ? eI.endsAt : 0), kI = (0, XI.p)(), bI = "tdm" === WI, HI = "normal" === MI ? null : SI[MI], pI = "Blue" === OI ? [...dI].reverse() : dI, nI = II => "tdm" !== (null === lI || void 0 === lI ? void 0 : lI[0]) ? 0 : "Red" === II ? lI[1] : lI[2];
      return (0, rI.jsxs)(qI.j, {
        titleId: "shootingBoardTitle",
        title: QI(bI ? `${EI}teamDeathmatch` : `${EI}freeForAll`),
        className: AI()({
          ShootingBoardFfa: !bI
        }),
        meta: (0, rI.jsxs)(rI.Fragment, {
          children: [HI && (0, rI.jsx)("span", {
            children: QI(HI)
          }), "match" === gI && (0, rI.jsxs)("span", {
            children: [(0, rI.jsx)(cI.b, {
              name: "stopwatch"
            }), " ", (0, zI.e)(wI)]
          })]
        }),
        footer: (0, rI.jsxs)(rI.Fragment, {
          children: [(0, rI.jsx)("span", {
            children: QI(jI[vI(MI)])
          }), (0, rI.jsx)("span", {
            children: QI(`${EI}kdLegend`)
          })]
        }),
        children: [bI && pI.map((II => (0, rI.jsx)(ZI, {
          title: QI(xI[II]),
          team: {
            id: II,
            score: nI(II),
            mine: II === OI
          },
          rows: TI.filter((RI => RI[2] === II)),
          localId: kI
        }, II))), !bI && (0, rI.jsx)(ZI, {
          title: QI(`${EI}players`),
          team: null,
          rows: TI,
          localId: kI
        })]
      })
    }

    function ZI(II) {
      let {
        title: RI,
        team: sI,
        rows: WI,
        localId: QI
      } = II;
      const {
        t: TI
      } = (0, JI.H)(), eI = (0, XI.x)(), gI = [{
        key: "name",
        header: (0, rI.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, rI.jsxs)("span", {
            children: [RI, (null === sI || void 0 === sI ? void 0 : sI.mine) && (0, rI.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", TI(`${EI}you`)]
            })]
          }), sI && (0, rI.jsx)("b", {
            children: sI.score
          })]
        })
      }, {
        key: "kills",
        header: (0, rI.jsx)("abbr", {
          title: TI(`${EI}kills`),
          children: TI(`${EI}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, rI.jsx)("abbr", {
          title: TI(`${EI}deaths`),
          children: TI(`${EI}deathsShort`)
        })
      }, {
        key: "score",
        header: TI(`${EI}score`)
      }];
      return (0, rI.jsx)(qI.i, {
        columns: gI,
        teamStyle: sI ? bI(sI.id, "tdm") : void 0,
        rows: WI,
        getRowKey: II => II[0],
        renderRow: (II, RI) => {
          const [WI, TI, gI, MI, OI, lI, cI] = II, zI = RI + 1;
          return (0, rI.jsx)(qI.e, {
            playerId: WI,
            name: eI(TI),
            mine: WI === QI,
            dead: !cI,
            style: sI ? void 0 : bI(gI, "ffa"),
            lead: !sI && (0, rI.jsx)("span", {
              className: AI()("ShootingBoardPlace", `Place${zI}`),
              children: zI
            }),
            values: [MI, OI, lI]
          })
        }
      })
    }
    var LI = sI(42519);

    function CI(II) {
      return `shooting:${II}`
    }
    class FI extends KI.e {
      constructor() {
        super(CI, {
          hud: {
            wire: null,
            endsAt: 0,
            spawnProtectionEndsAt: 0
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
          killfeed: [],
          kill: null,
          tier: null,
          death: null
        })
      }
      rA(II, RI) {
        switch (II) {
          case "shootingHud":
            return this.receiveHud(RI), !0;
          case QI: {
            const II = RI;
            return this.set("lobby", {
              wire: II,
              startsAt: "lobby" === II[0] ? (0, LI.b)(II[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const II = RI;
            return this.set("roundEnd", {
              wire: II,
              lobbyAt: "roundEnd" === II[0] ? performance.now() + II[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", RI), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(RI)]), !0;
          case "shootingEvent":
            return this.receiveEvent(RI), !0;
          default:
            return !1
        }
      }
      receiveHud(II) {
        var RI;
        const sI = this.get("hud"),
          WI = (null === (RI = sI.wire) || void 0 === RI ? void 0 : RI[1]) === II[1];
        sI.wire && !WI && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: II,
          endsAt: (0, LI.b)(II[4], WI ? sI.endsAt : 0),
          spawnProtectionEndsAt: 0 === II[13] ? 0 : (0, LI.b)(II[13], sI.spawnProtectionEndsAt)
        })
      }
      receiveEvent(II) {
        switch (II[0]) {
          case "kill":
            this.set("kill", this.entry(II));
            break;
          case "tier":
            this.set("tier", this.entry(II));
            break;
          case "death":
            this.set("death", this.entry(II))
        }
      }
    }
    var iI = sI(42521),
      mI = sI(42530),
      VI = sI(42535);

    function DI(II) {
      var RI;
      let {
        store: sI,
        votes: WI,
        variation: QI
      } = II;
      const {
        t: TI
      } = (0, JI.H)(), eI = (0, KI.h)(sI, "lobby");
      if ("lobby" !== eI.wire[0]) return null;
      const gI = eI.wire;
      return (0, rI.jsx)(iI.e, {
        status: (0, rI.jsx)(BI, {
          wire: gI,
          startsAt: eI.startsAt,
          variation: QI
        }),
        cards: gI[9].length > 0 && (0, rI.jsx)(VI.e, {
          maps: gI[9],
          myVoteWeight: null !== (RI = gI[10]) && void 0 !== RI ? RI : 1,
          votes: WI,
          imageDir: "shooting",
          mutationLabel: II => "normal" === II ? null : TI(SI[II])
        })
      })
    }
    const BI = (0, WI.memo)((function(II) {
      let {
        wire: RI,
        startsAt: sI,
        variation: WI
      } = II;
      const {
        t: QI
      } = (0, JI.H)(), [, TI, , eI, gI, MI, OI, lI, AI] = RI;
      return (0, rI.jsxs)(mI.i, {
        waiting: "waiting" === TI,
        startsAt: sI,
        children: ["tdm" === WI && (0, rI.jsxs)(rI.Fragment, {
          children: [(0, rI.jsx)(mI.e, {
            label: QI(xI.Blue),
            count: OI,
            cap: lI,
            mine: "Blue" === AI,
            style: bI("Blue", "tdm")
          }), (0, rI.jsx)(mI.m, {
            onPad: "" !== AI
          }), (0, rI.jsx)(mI.e, {
            label: QI(xI.Red),
            count: MI,
            cap: lI,
            mine: "Red" === AI,
            style: bI("Red", "tdm")
          })]
        }), "ffa" === WI && (0, rI.jsx)(mI.g, {
          count: eI,
          max: gI
        })]
      })
    }));
    var tI = sI(30),
      fI = sI(1825),
      YI = sI(39672),
      UI = sI(36787),
      GI = sI(2579),
      uI = sI(42539);
    const NI = (0, WI.memo)((function(II) {
      let {
        wire: RI,
        endsAt: sI,
        leaderboard: QI
      } = II;
      const {
        t: TI
      } = (0, JI.H)(), {
        isTouchScreen: eI
      } = (0, tI.n)(["isTouchScreen"]), [gI, MI] = (0, WI.useState)(null), [OI, lI] = (0, WI.useState)(null), AI = (0, UI.l)(OI, gI, eI);
      (0, uI.d)(gI, AI);
      const [, , cI, zI, , qI, XI, wI, EI, kI, bI] = RI, xI = qI > 0 ? TI("cubeWarfareHud:firstTo", {
        target: qI
      }) : TI("cubeWarfareHud:timeLeft");
      return (0, rI.jsxs)("div", {
        ref: MI,
        className: "CubeWarfareScoreBarContainer",
        style: null === AI ? void 0 : {
          top: AI
        },
        children: [(0, rI.jsxs)("div", {
          ref: lI,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === kI[0] && (0, rI.jsx)(oI, {
            myTeam: XI,
            redScore: kI[1],
            blueScore: kI[2],
            leaderboard: QI,
            target: "diamonds" === zI ? qI : 0,
            clock: (0, rI.jsx)(aI, {
              endsAt: sI,
              label: xI
            })
          }), "ffa" === kI[0] && (0, rI.jsx)(PI, {
            myTeam: XI,
            myScore: EI,
            myRank: kI[1],
            playerCount: kI[2],
            leader: kI[3],
            second: kI[4],
            spectating: wI,
            target: qI,
            clock: (0, rI.jsx)(aI, {
              endsAt: sI,
              label: xI
            })
          })]
        }), null !== bI && (0, rI.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, rI.jsx)("span", {
            children: TI("cubeWarfareHud:gungameKills", {
              kills: bI[0],
              target: qI
            })
          }), "" !== bI[2] && (0, rI.jsxs)(rI.Fragment, {
            children: [(0, rI.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, rI.jsx)("span", {
              children: TI("cubeWarfareHud:nextWeapon")
            }), (0, rI.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, rI.jsx)(GI.d, {
                itemName: bI[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === bI && "diamonds" === zI && (0, rI.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, rI.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, rI.jsx)(GI.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, rI.jsx)("span", {
            children: TI("cubeWarfareHud:collectDiamonds")
          })]
        }), null === bI && "diamonds" !== zI && "tdm" === cI && !wI && (0, rI.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, rI.jsx)("span", {
            children: TI("cubeWarfareHud:yourScore")
          }), (0, rI.jsx)("b", {
            children: EI
          })]
        })]
      })
    }));

    function aI(II) {
      let {
        endsAt: RI,
        label: sI
      } = II;
      const WI = (0, zI.k)(RI);
      return (0, rI.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, rI.jsx)("div", {
          className: AI()("CubeWarfareClockTime", {
            Urgent: WI < 60
          }),
          children: (0, zI.e)(WI)
        }), (0, rI.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: sI
        })]
      })
    }

    function oI(II) {
      const {
        t: RI
      } = (0, JI.H)(), sI = RI => II.leaderboard.filter((II => II[2] === RI)), WI = {
        team: "Red",
        name: RI(xI.Red),
        score: II.redScore,
        members: sI("Red")
      }, QI = {
        team: "Blue",
        name: RI(xI.Blue),
        score: II.blueScore,
        members: sI("Blue")
      }, [TI, eI] = "Blue" === II.myTeam ? [QI, WI] : [WI, QI], gI = (sI, WI) => (0, rI.jsxs)("div", {
        className: AI()("CubeWarfareSide", WI, `Team-${sI.team}`, {
          Mine: sI.team === II.myTeam
        }),
        style: bI(sI.team, "tdm"),
        children: [sI.team === II.myTeam && (0, rI.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: RI("shootingOverlays:you")
        }), (0, rI.jsx)("div", {
          className: "CubeWarfareHeads",
          children: sI.members.map((II => {
            let [RI, , , , , , sI] = II;
            return (0, rI.jsx)("span", {
              className: AI()("CubeWarfareHead", {
                Dead: !sI
              }),
              children: (0, rI.jsx)(XI.e, {
                playerId: RI
              })
            }, RI)
          }))
        }), (0, rI.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, rI.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, rI.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: sI.name
            })
          }), (0, rI.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: sI.score
          })]
        }), (0, rI.jsx)(yI, {
          score: sI.score,
          target: II.target
        })]
      });
      return (0, rI.jsxs)(rI.Fragment, {
        children: [gI(TI, "Left"), II.clock, gI(eI, "Right")]
      })
    }

    function PI(II) {
      var RI;
      const {
        t: sI
      } = (0, JI.H)(), WI = (0, XI.x)(), QI = null !== (RI = II.second) && void 0 !== RI ? RI : II.spectating || II.playerCount > 1 ? II.leader : null;
      return (0, rI.jsxs)(rI.Fragment, {
        children: [!II.spectating && (0, rI.jsxs)("div", {
          className: AI()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, wI.Bb)(II.myTeam)
          },
          children: [(0, rI.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: sI("shootingOverlays:you")
          }), (0, rI.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, rI.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, rI.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: sI("cubeWarfareHud:rank", {
                  rank: II.myRank
                })
              })
            }), (0, rI.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: II.myScore
            })]
          }), (0, rI.jsx)(yI, {
            score: II.myScore,
            target: II.target
          })]
        }), II.clock, null !== QI && (0, rI.jsxs)("div", {
          className: AI()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, rI.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, rI.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, rI.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== II.second ? sI("cubeWarfareHud:second") : sI("cubeWarfareHud:leader")
              }), (0, rI.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: WI(QI[1])
              })]
            }), (0, rI.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: QI[2]
            })]
          }), (0, rI.jsx)(yI, {
            score: QI[2],
            target: II.target
          })]
        })]
      })
    }

    function yI(II) {
      let {
        score: RI,
        target: sI
      } = II;
      return (0, rI.jsx)("div", {
        className: AI()("CubeWarfareStrip", {
          Progress: sI > 0
        }),
        children: sI > 0 && (0, rI.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,RI/sI)})`
          }
        })
      })
    }
    var hI = sI(39761);
    const IR = (0, WI.memo)((function(II) {
      let {
        wire: RI
      } = II;
      const {
        isTouchScreen: sI
      } = (0, tI.n)(["isTouchScreen"]);
      return sI ? (0, rI.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, rI.jsx)(RR, {
          wire: RI,
          touch: !0
        })
      }) : (0, rI.jsx)(hI.d, {
        placement: "bottomLeft",
        children: (0, rI.jsx)(RR, {
          wire: RI
        })
      })
    }));

    function RR(II) {
      let {
        wire: RI,
        touch: sI = !1
      } = II;
      const {
        t: WI
      } = (0, JI.H)(), QI = RI[11], TI = RI[12], eI = TI.findIndex((II => {
        let [, RI] = II;
        return QI < RI
      }));
      return (0, rI.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, rI.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, rI.jsx)(cI.b, {
            name: "crosshairs"
          }), QI]
        }), TI.map(((II, RI) => {
          let [gI, MI, OI, lI, zI] = II;
          const JI = QI >= MI,
            qI = 0 === RI ? 0 : TI[RI - 1][1],
            XI = JI ? 1 : RI === eI ? Math.max(0, (QI - qI) / (MI - qI)) : 0;
          return (0, rI.jsxs)("div", {
            className: AI()("CubeWarfarePerk", {
              Active: zI,
              Reached: JI,
              Next: RI === eI
            }),
            children: [(0, rI.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!JI && (0, rI.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${XI})`
                }
              }), (0, rI.jsx)(cI.b, {
                name: lI || "lock"
              })]
            }), (0, rI.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, rI.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: OI || WI("cubeWarfareHud:tier", {
                  tier: gI
                })
              }), (0, rI.jsxs)("small", {
                children: [JI && WI(zI ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !JI && !sI && WI("cubeWarfareHud:toGo", {
                  count: MI - QI
                }), !JI && sI && (0, rI.jsxs)(rI.Fragment, {
                  children: [(0, rI.jsx)(cI.b, {
                    name: "crosshairs"
                  }), " ", MI]
                })]
              })]
            })]
          }, gI)
        }))]
      })
    }
    var sR = sI(42546);
    const WR = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function QR(II) {
      let {
        store: RI
      } = II;
      const sI = MR((0, KI.h)(RI, "kill"), 2500),
        WI = (0, XI.x)();
      return sI ? (0, rI.jsx)(eR, {
        victimName: WI(sI.wire[2]),
        headshot: sI.wire[4],
        killsThisLife: sI.wire[5],
        gold: sI.wire[6]
      }, sI.seq) : null
    }

    function TR(II) {
      let {
        store: RI
      } = II;
      const sI = MR((0, KI.h)(RI, "tier"), 3500);
      return sI ? (0, rI.jsx)(gR, {
        tier: sI.wire[1],
        perk: sI.wire[2],
        icon: sI.wire[3]
      }, sI.seq) : null
    }

    function eR(II) {
      let {
        victimName: RI,
        headshot: sI,
        killsThisLife: WI,
        gold: QI
      } = II;
      const {
        t: TI
      } = (0, JI.H)(), eI = WR[Math.min(WI, WR.length - 1)];
      return (0, rI.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [eI && (0, rI.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: TI(eI)
        }), (0, rI.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, rI.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: TI("cubeWarfareHud:eliminated")
          }), (0, rI.jsx)("span", {
            className: "CubeWarfareKillName",
            children: RI
          })]
        }), (0, rI.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [QI > 0 && (0, rI.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${QI}`, (0, rI.jsx)(cI.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), sI && (0, rI.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, rI.jsx)(cI.b, {
              name: "crosshairs"
            }), TI("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function gR(II) {
      let {
        tier: RI,
        perk: sI,
        icon: WI
      } = II;
      const {
        t: QI
      } = (0, JI.H)();
      return (0, rI.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, rI.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, rI.jsx)(cI.b, {
            name: WI || "crosshairs"
          })
        }), (0, rI.jsxs)("div", {
          children: [(0, rI.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: QI("cubeWarfareHud:tierReached", {
              tier: RI
            })
          }), (0, rI.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: sI ? QI("cubeWarfareHud:perkActive", {
              perk: sI
            }) : QI("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function MR(II, RI) {
      return (0, sR.e)(II ? II.at + RI : 0), II && performance.now() - II.at < RI ? II : null
    }
    var OR = sI(3850);

    function lR() {
      var II, RI;
      const sI = null === (II = (0, OR.f)("currencyAmounts")) || void 0 === II || null === (RI = II.gold) || void 0 === RI ? void 0 : RI.amount,
        [QI, TI] = (0, WI.useState)(0),
        eI = (0, WI.useRef)(sI);
      return (0, WI.useEffect)((() => {
        void 0 !== sI && void 0 !== eI.current && sI > eI.current && TI((II => II + 1)), eI.current = sI
      }), [sI]), void 0 === sI ? null : (0, rI.jsx)(hI.d, {
        placement: "statBars",
        children: (0, rI.jsxs)("div", {
          className: AI()("CubeWarfareWallet SmallTextBold", {
            Bump: QI > 0
          }),
          children: [(0, rI.jsx)(cI.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), sI]
        }, QI)
      })
    }

    function AR(II) {
      let {
        endsAt: RI
      } = II;
      return 0 === RI ? null : (0, rI.jsx)(zR, {
        endsAt: RI
      }, RI)
    }

    function cR(II) {
      let {
        endsAt: RI
      } = II;
      return (0, sR.e)(RI), RI <= performance.now() ? null : (0, rI.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function zR(II) {
      let {
        endsAt: RI
      } = II;
      const {
        t: sI
      } = (0, JI.H)(), [QI] = (0, WI.useState)((() => Math.max(0, RI - performance.now())));
      return (0, sR.e)(RI), RI <= performance.now() ? null : (0, rI.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, rI.jsx)(cI.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, rI.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [sI("cubeWarfareHud:spawnProtected"), (0, rI.jsx)("small", {
            children: sI("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, rI.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${QI}ms`
          }
        })]
      })
    }
    var JR = sI(42541),
      qR = sI(2412);
    const XR = II => {
      var RI;
      const sI = null === (RI = II.attributes.customAttributes) || void 0 === RI ? void 0 : RI.shotsLeft;
      return "number" === typeof sI && II.clipSize ? (0, rI.jsx)(wR, {
        item: II,
        shotsLeft: sI,
        clipSize: II.clipSize
      }) : null
    };

    function wR(II) {
      let {
        item: RI,
        shotsLeft: sI,
        clipSize: QI
      } = II;
      const {
        t: TI
      } = (0, JI.H)(), eI = function(II, RI, sI) {
        const [QI, TI] = (0, WI.useState)(null), eI = (0, WI.useRef)(II), gI = (0, WI.useRef)(0);
        return (0, fI.g)("middleScreenBarInitiate", (II => {
          let {
            duration: sI
          } = II;
          sI >= 400 && eI.current < RI && TI({
            key: ++gI.current,
            ms: sI
          })
        })), (0, fI.g)("middleScreenBarRemove", (() => {
          TI(null)
        })), (0, WI.useEffect)((() => {
          const RI = II > eI.current;
          eI.current = II, RI && TI(null)
        }), [II]), (0, WI.useEffect)((() => {
          TI(null)
        }), [sI]), (0, WI.useEffect)((() => {
          if (!QI) return;
          const II = window.setTimeout((() => {
            TI(null)
          }), QI.ms);
          return () => {
            window.clearTimeout(II)
          }
        }), [QI]), QI
      }(sI, QI, RI.instance), gI = sI <= Math.ceil(.25 * QI);
      return (0, rI.jsx)(hI.d, {
        placement: "statBars",
        children: (0, rI.jsxs)("div", {
          className: AI()("CubeWarfareAmmo", {
            Low: gI,
            Reloading: null !== eI
          }),
          children: [null === eI && (0, rI.jsxs)(rI.Fragment, {
            children: [(0, rI.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: sI
            }), (0, rI.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${QI}`
            })]
          }), null !== eI && (0, rI.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [TI("cubeWarfareHud:reloading"), (0, rI.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${eI.ms}ms`
              }
            }, eI.key)]
          }), (0, rI.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, rI.jsx)(GI.d, {
              itemName: RI.name,
              amount: 0,
              gunTransform: "none"
            })
          }), gI && null === eI && (0, rI.jsx)(qR.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function ER(II) {
      let {
        store: RI
      } = II;
      const sI = (0, KI.h)(RI, "hud"),
        QI = (0, KI.h)(RI, "leaderboard"),
        TI = (0, XI.t)();
      ! function(II) {
        (0, WI.useEffect)((() => {
          const RI = (0, YI.r)({
              headshot: (RI, sI) => {
                var WI;
                const QI = performance.now(),
                  TI = II.get("killfeed").findLast((II => {
                    let {
                      at: WI,
                      wire: TI
                    } = II;
                    return TI[0] === RI && TI[1] === sI && QI - WI < 3e3
                  }));
                return null !== (WI = null === TI || void 0 === TI ? void 0 : TI.wire[3]) && void 0 !== WI && WI
              },
              streakLabel: II => `\xd7${II}`
            }),
            sI = (0, YI.q)(XR);
          return () => {
            RI(), sI()
          }
        }), [II])
      }(RI);
      const eI = sI.wire;
      if (!eI || "match" !== eI[1] || TI) return null;
      const gI = !eI[7];
      return (0, rI.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, rI.jsx)(NI, {
          wire: eI,
          endsAt: sI.endsAt,
          leaderboard: QI
        }), gI && (0, rI.jsxs)(rI.Fragment, {
          children: [(0, rI.jsx)(IR, {
            wire: eI
          }), (0, rI.jsx)(kR, {
            store: RI,
            protectionEndsAt: sI.spawnProtectionEndsAt
          }), (0, rI.jsx)(lR, {}), (0, rI.jsx)(cR, {
            endsAt: sI.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function kR(II) {
      let {
        store: RI,
        protectionEndsAt: sI
      } = II;
      const {
        isTouchScreen: WI
      } = (0, tI.n)(["isTouchScreen"]), QI = (0, fI.i)("aimingOverlay", "none"), TI = (0, rI.jsx)(AR, {
        endsAt: sI
      }), eI = (0, rI.jsx)(TR, {
        store: RI
      }), gI = (0, rI.jsx)(QR, {
        store: RI
      });
      if (!WI) return (0, rI.jsxs)(JR.d, {
        place: "OverHotbar",
        children: [TI, eI, gI]
      });
      const MI = "sniper" === QI;
      return (0, rI.jsxs)(rI.Fragment, {
        children: [(0, rI.jsxs)(JR.d, {
          place: "AboveCrosshair",
          hidden: MI,
          children: [TI, gI]
        }), (0, rI.jsx)(JR.d, {
          place: "BelowCrosshair",
          hidden: MI,
          children: eI
        })]
      })
    }
    var bR = sI(42551),
      xR = sI(406),
      SR = sI(1829),
      HR = sI(42558),
      pR = sI(42548);

    function vR(II) {
      var RI;
      let {
        store: sI,
        variation: WI,
        state: QI
      } = II;
      const {
        t: TI
      } = (0, JI.H)(), eI = (0, KI.h)(sI, "death"), gI = (0, KI.h)(sI, "leaderboard"), MI = (0, XI.x)(), OI = (0, pR.g)(eI, QI.alive), [, lI, AI, zI, qI, wI, bI, xI, SI] = null !== OI && void 0 !== OI ? OI : [], HI = "player" === lI && "" !== AI, pI = null === (RI = gI.find((II => II[0] === AI))) || void 0 === RI ? void 0 : RI[2];
      return (0, rI.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": HI && pI ? kI(pI, WI) : void 0
        },
        children: [(0, rI.jsx)(HR.c, {
          killerId: HI && null !== AI && void 0 !== AI ? AI : null,
          eyebrow: HI && TI(`${EI}killedBy`),
          title: HI ? MI(null !== zI && void 0 !== zI ? zI : "") : TI(KR(lI)),
          detail: qI && (0, rI.jsxs)(rI.Fragment, {
            children: [(0, rI.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, rI.jsx)(GI.d, {
                itemName: qI,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, rI.jsx)("span", {
              children: qI
            }), wI && (0, rI.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, rI.jsx)(cI.b, {
                name: "crosshairs"
              }), " ", TI(`${EI}headshot`)]
            })]
          }),
          state: QI
        }), OI && (0, rI.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, rI.jsx)(XI.l, {
            value: String(bI),
            label: TI(`${EI}killsThisLife`)
          }), (0, rI.jsx)(XI.l, {
            icon: (0, rI.jsx)(cI.b, {
              name: "crosshairs"
            }),
            value: String(xI),
            label: TI(`${EI}streakPoints`)
          }), (0, rI.jsx)(XI.l, {
            icon: (0, rI.jsx)(cI.b, {
              name: "coins"
            }),
            value: `+${SI}`,
            label: TI(`${EI}goldEarned`),
            gold: !0
          })]
        }), (0, rI.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, rI.jsx)(SR.g, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              tI.b.set({
                openEverythingMenuName: xR.p.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, rI.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [TI(`${EI}changeLoadout`), (0, rI.jsx)(qR.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, rI.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: QI.status
          })]
        })]
      })
    }

    function KR(II) {
      switch (II) {
        case "self":
          return `${EI}diedSelf`;
        case "void":
          return `${EI}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var rR = sI(2488);
    const dR = [1, 0, 2],
      jR = [`${EI}place1`, `${EI}place2`, `${EI}place3`],
      nR = [`${EI}place1Short`, `${EI}place2Short`, `${EI}place3Short`],
      ZR = {
        streak: `${EI}reasonTimeUp_streak`,
        diamonds: `${EI}reasonTimeUp_diamonds`,
        kills: `${EI}reasonTimeUp_kills`
      },
      LR = {
        streak: null,
        diamonds: `${EI}reasonTarget_diamonds`,
        kills: `${EI}reasonTarget_kills`
      };

    function CR(II) {
      let {
        store: RI
      } = II;
      const sI = (0, KI.h)(RI, "roundEnd"),
        WI = (0, KI.h)(RI, "hud").wire,
        QI = (0, rR.g)("localPlayerAlive"),
        TI = (0, zI.k)(sI.lobbyAt),
        eI = (0, XI.t)();
      return "roundEnd" !== sI.wire[0] || !WI || !QI || TI <= 0 || eI ? null : (0, rI.jsx)(FR, {
        wire: sI.wire,
        hud: WI,
        lobbyAt: sI.lobbyAt,
        secondsLeft: TI
      }, sI.lobbyAt)
    }
    const FR = (0, WI.memo)((function(II) {
      let {
        wire: RI,
        hud: sI,
        lobbyAt: QI,
        secondsLeft: TI
      } = II;
      const {
        t: eI
      } = (0, JI.H)(), [gI] = (0, WI.useState)((() => Math.max(0, QI - performance.now()))), MI = (0, XI.x)(), [, OI, lI, zI, , qI, wI, kI, SI, HI, , pI, KI, dI, jI, nI, ZI, LI] = RI, [, , CI, FI, , iI, mI, VI] = sI, DI = "tdm" === CI, BI = II => II === mI ? eI(`${EI}teamYours`, {
        team: eI(xI[II])
      }) : eI(xI[II]);
      return (0, rI.jsxs)("div", {
        className: AI()("ShootingResults", "win" === OI ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${LI}ms`,
          "--lobbyElapsedMs": `${Math.max(0,LI-gI)}ms`
        },
        children: [(0, rI.jsx)(XI.i, {
          children: iR(eI, RI, DI, VI, MI)
        }), (0, rI.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [DI && (0, rI.jsxs)(rI.Fragment, {
            children: [(0, rI.jsx)("span", {
              className: "ShootingResultsTeam",
              children: BI("Red")
            }), (0, rI.jsx)("b", {
              style: bI("Red", "tdm"),
              children: kI
            }), (0, rI.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, rI.jsx)("b", {
              style: bI("Blue", "tdm"),
              children: SI
            }), (0, rI.jsx)("span", {
              className: "ShootingResultsTeam",
              children: BI("Blue")
            })]
          }), !DI && ("win" === OI || "" !== qI) && (0, rI.jsxs)(rI.Fragment, {
            children: [(0, rI.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === OI ? eI(`${EI}youWonWith`) : eI(`${EI}playerWonWith`, {
                name: MI(qI)
              })
            }), (0, rI.jsx)("b", {
              style: bI(zI, "ffa"),
              children: HI
            })]
          })]
        }), (0, rI.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: mR(eI, wI, DI, vI(FI), iI)
        }), pI.length > 0 && (0, rI.jsx)("div", {
          className: "ShootingResultsPodium",
          children: dR.filter((II => II < pI.length)).map((II => (0, rI.jsx)(VR, {
            entry: pI[II],
            place: II,
            mvp: pI[II][0] === KI,
            tdm: DI
          }, II)))
        }), !VI && (0, rI.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, rI.jsx)(XI.l, {
            value: String(dI),
            label: eI(`${EI}kills`)
          }), (0, rI.jsx)(XI.l, {
            value: String(jI),
            label: eI(`${EI}deaths`)
          }), (0, rI.jsx)(XI.l, {
            icon: (0, rI.jsx)(cI.b, {
              name: "crosshairs"
            }),
            value: String(nI),
            label: eI(`${EI}bestStreak`)
          }), (0, rI.jsx)(XI.l, {
            icon: (0, rI.jsx)(cI.b, {
              name: "coins"
            }),
            value: `+${ZI}`,
            label: eI(`${EI}goldEarned`),
            gold: !0
          })]
        }), (0, rI.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, rI.jsx)("span", {
            children: eI(`${EI}backToLobby`, {
              seconds: String(TI)
            })
          }), (0, rI.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, rI.jsx)("i", {})
          })]
        })]
      })
    }));

    function iR(II, RI, sI, WI, QI) {
      const [, TI, eI, gI, , MI] = RI;
      return WI && sI ? II(`${EI}teamWins`, {
        team: HI(gI) ? II(xI[gI]) : gI
      }) : WI ? "" === MI ? II(`${EI}matchOver`) : II(`${EI}playerWins`, {
        name: QI(MI)
      }) : "win" === TI ? II(`${EI}victory`) : sI || 0 === eI ? II(`${EI}defeat`) : eI <= jR.length ? II(jR[eI - 1]) : II(`${EI}placeNth`, {
        place: String(eI)
      })
    }

    function mR(II, RI, sI, WI, QI) {
      switch (RI) {
        case "timeUp":
          return II(ZR[WI]);
        case "target": {
          const RI = LR[WI];
          return RI && QI > 0 ? II(RI, {
            target: String(QI)
          }) : II(`${EI}reasonTarget`)
        }
        case "lastTeam":
          return II(sI ? `${EI}reasonLastTeam` : `${EI}reasonLastPlayer`)
      }
    }

    function VR(II) {
      let {
        entry: RI,
        place: sI,
        mvp: WI,
        tdm: QI
      } = II;
      const {
        t: TI
      } = (0, JI.H)(), eI = (0, XI.x)(), [gI, MI, OI, lI, zI] = RI, qI = (0, XI.p)();
      return (0, rI.jsxs)("div", {
        className: AI()("ShootingPodiumCard", `Place${sI+1}`, {
          Mvp: WI,
          Mine: gI === qI,
          Team: QI
        }),
        style: QI ? bI(OI, "tdm") : void 0,
        children: [WI && (0, rI.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, rI.jsx)(cI.b, {
            name: "crown"
          })
        }), (0, rI.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, rI.jsx)(XI.e, {
            playerId: gI
          })
        }), (0, rI.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [TI(nR[sI]), WI && ` \xb7 ${TI(`${EI}mvp`)}`]
        }), (0, rI.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: eI(MI)
        }), (0, rI.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: TI(`${EI}podiumStats`, {
            kills: String(lI),
            score: String(zI)
          })
        })]
      })
    }

    function DR(II) {
      var RI, sI;
      let {
        store: QI,
        variation: TI
      } = II;
      const gI = "lobby" !== (null !== (RI = null === (sI = (0, KI.h)(QI, "hud").wire) || void 0 === sI ? void 0 : sI[1]) && void 0 !== RI ? RI : "lobby");
      return (0, bR.d)(gI), (0, WI.useEffect)((() => (0, eI.L)((II => (0, rI.jsx)(vR, {
        store: QI,
        variation: TI,
        state: II
      })))), [QI, TI]), (0, rI.jsx)(CR, {
        store: QI
      })
    }

    function BR(II) {
      return (0, rI.jsxs)(rI.Fragment, {
        children: [(0, rI.jsx)(ER, {
          ...II
        }), (0, rI.jsx)(DR, {
          ...II
        }), (0, rI.jsx)(DI, {
          ...II
        })]
      })
    }
    const tR = "CubeWarfareUi",
      fR = "CubeWarfareFfa",
      YR = function(II, RI, sI, TI) {
        let {
          localPlayerId: lI
        } = TI;
        const AI = new FI,
          cI = "tdm" === sI ? "tdm" : "ffa";
        let zI = null,
          JI = null,
          qI = null;
        return {
          onCreate: II => {
            document.body.classList.add(tR), document.body.classList.toggle(fR, "ffa" === cI), JI = new MI.b(II, lI), qI = (0, OI.e)(II), zI = (0, eI.N)((0, WI.createElement)(WI.Fragment, null, (0, WI.createElement)(gI.c, {
              controller: JI
            }), (0, WI.createElement)(BR, {
              store: AI,
              votes: qI,
              variation: cI
            })), {
              content: (0, WI.createElement)(nI, {
                store: AI,
                variation: cI
              })
            })
          },
          onClose: () => {
            var II, RI, sI;
            document.body.classList.remove(tR, fR), null === (II = zI) || void 0 === II || II(), zI = null, null === (RI = JI) || void 0 === RI || RI.dispose(), JI = null, null === (sI = qI) || void 0 === sI || sI.dispose(), qI = null
          },
          onAfterRender: (II, RI) => {
            var sI;
            null === (sI = JI) || void 0 === sI || sI.frame(RI.cameraHeading)
          },
          onReceivedMessageFromServer: (II, RI) => {
            if (AI.rA(II, RI), II === QI) {
              var sI;
              const II = AI.get("lobby").wire;
              null === (sI = qI) || void 0 === sI || sI.onCards("lobby" === II[0] ? II[9] : [])
            }
          }
        }
      }
  },
  42541: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(39761),
      eI = sI(1575);

    function gI(II) {
      let {
        place: RI,
        hidden: sI = !1,
        children: WI
      } = II;
      return "OverHotbar" !== RI ? (0, eI.jsx)("div", {
        className: QI()("ClientGameCentreSlot", RI, {
          Hidden: sI
        }),
        children: WI
      }) : (0, eI.jsx)(TI.d, {
        children: (0, eI.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, eI.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: WI
          })
        })
      })
    }
  },
  42782: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(73),
      QI = sI(1575);
    const TI = (0, WI.memo)((function(II) {
      let {
        controller: RI
      } = II;
      return (0, QI.jsxs)("div", {
        className: "DamageFeedback",
        ref: RI.bindElement,
        children: [(0, QI.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, QI.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, QI.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42773: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI
    });
    var WI = sI(35);
    const QI = "DamageFeedbackArcsShown",
      TI = .45,
      eI = .2;
    class gI {
      constructor(II, RI) {
        let {
          arcs: sI = !0,
          edgeGlow: QI = !0,
          lowHealthShade: TI = !0,
          enabled: eI = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = II, this.localPlayerId = RI, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.MR = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = II => {
          var RI, sI;
          this.clearHits(), this.root = II, this.lowLayer = null !== (RI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackLow")) && void 0 !== RI ? RI : null, this.arcLayer = null !== (sI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackArcs")) && void 0 !== sI ? sI : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: sI,
          edgeGlow: QI,
          lowHealthShade: TI
        }, this.enabled = eI, this.token = WI.m.subscribe("damagedByOtherPlayer", (II => {
          let {
            direction: RI,
            eR: sI
          } = II;
          this.onHurt(RI, sI)
        })), this.syncHealth(), this.showCustomDamage()
      }
      lH(II) {
        II !== this.enabled && (this.enabled = II, this.showCustomDamage(), II || this.clearHits(), this.showRoot())
      }
      frame(II) {
        this.syncHealth(), this.cameraHeading = II;
        for (const RI of this.arcs) this.drawArcAngle(RI)
      }
      dispose() {
        WI.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(QI)
      }
      showCustomDamage() {
        document.body.classList.toggle(QI, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const II = this.api.getClientOption(this.localPlayerId, "_health"),
          RI = this.api.getClientOption(this.localPlayerId, "_shield"),
          sI = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(II, this.readHealth) && Object.is(RI, this.readShield) && Object.is(sI, this.readMaxHealth)) return;
        if (this.readHealth = II, this.readShield = RI, this.readMaxHealth = sI, null === II || void 0 === II || !sI) return this.lastHealthPool = null, this.maxHealth = null, this.MR = 1, this.dead = !1, void this.drawLow();
        const WI = II + (null !== RI && void 0 !== RI ? RI : 0);
        if (null !== this.lastHealthPool && WI < this.lastHealthPool) {
          const II = performance.now(),
            RI = (this.lastHealthPool - WI) / sI;
          this.lastDrop = II - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + RI,
            at: this.lastDrop.at
          } : {
            frac: RI,
            at: II
          }
        }
        this.dead = II <= 0, this.dead && this.clearHits(), this.lastHealthPool = WI, this.maxHealth = sI, this.MR = II > 0 ? II / sI : 1, this.drawLow()
      }
      onHurt(II, RI) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const sI = Math.min(1, this.takeDamageFrac(RI) / .3);
        null !== II && this.parts.arcs && this.showArc(II, sI), this.parts.edgeGlow && this.flashEdge(null === II ? null : II - this.cameraHeading, .4 + .6 * sI)
      }
      takeDamageFrac(II) {
        if (void 0 !== II && this.maxHealth) return II / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: RI
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, RI
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const II = OI((TI - this.MR) / .25),
          RI = OI((eI - this.MR) / .15000000000000002),
          sI = this.MR < TI;
        this.lowLayer.classList.toggle("Active", sI), this.lowLayer.classList.toggle("Critical", this.MR < eI), this.lowLayer.style.opacity = String(sI ? .55 + .3 * II + .15 * RI : 0)
      }
      showArc(II, RI) {
        var sI, WI;
        if (!this.arcLayer) return;
        let QI = this.arcs.find((RI => MI(RI.direction, II) < .6));
        if (!QI) {
          const RI = document.createElement("div");
          RI.className = "DamageFeedbackArc", RI.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(RI), QI = {
            element: RI,
            direction: II,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(QI)
        }
        QI.direction = II, this.drawArcAngle(QI);
        const TI = QI.fade ? Number(getComputedStyle(QI.element).opacity) : 0;
        null === (sI = QI.fade) || void 0 === sI || sI.cancel(), null === (WI = QI.pop) || void 0 === WI || WI.cancel(), QI.element.style.opacity = "1";
        const eI = QI.element.animate([{
          opacity: TI
        }, {
          opacity: 1
        }], 144);
        QI.fade = eI, QI.pop = QI.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * RI
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const gI = QI;
        eI.onfinish = () => {
          if (gI.fade !== eI) return;
          const II = gI.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          II.startTime = eI.startTime, gI.fade = II, II.onfinish = () => {
            gI.fade === II && (gI.element.remove(), lI(this.arcs, gI))
          }
        }
      }
      drawArcAngle(II) {
        const RI = II.direction - this.cameraHeading;
        (null === II.drawnAngle || Math.abs(RI - II.drawnAngle) > .005) && (II.drawnAngle = RI, II.element.style.rotate = `${RI}rad`)
      }
      flashEdge(II, RI) {
        var sI, WI, QI;
        if (!this.root) return;
        let TI = this.flashes.find((RI => null === RI.angle || null === II ? RI.angle === II : MI(RI.angle, II) < .5));
        if (!TI) {
          const RI = document.createElement("div");
          RI.className = "DamageFeedbackFlash";
          const sI = RI.appendChild(document.createElement("div"));
          sI.className = "DamageFeedbackFlashGlow", this.root.insertBefore(RI, this.arcLayer), TI = {
            element: RI,
            glow: sI,
            angle: II,
            level: 0,
            animation: null
          }, this.flashes.push(TI)
        }
        const eI = null === (sI = TI.animation) || void 0 === sI || null === (WI = sI.effect) || void 0 === WI ? void 0 : WI.getComputedTiming().progress,
          gI = null === eI || void 0 === eI ? 0 : TI.level * (1 - eI);
        TI.level = Math.min(1, Math.max(RI, gI + .6 * RI)), TI.angle = II;
        const {
          x: OI,
          y: AI,
          rx: cI,
          ry: zI
        } = function(II, RI) {
          const sI = window.innerWidth,
            WI = window.innerHeight;
          if (null === II) return {
            x: sI / 2,
            y: WI / 2,
            rx: 0,
            ry: 0
          };
          const QI = Math.sin(II),
            TI = -Math.cos(II),
            eI = sI / 2 / Math.max(1e-6, Math.abs(QI)),
            gI = WI / 2 / Math.max(1e-6, Math.abs(TI)),
            MI = Math.min(eI, gI),
            OI = Math.round(sI / 2 + QI * MI),
            lI = Math.round(WI / 2 + TI * MI),
            AI = WI / 100 * (.85 + .25 * RI),
            cI = eI <= gI,
            zI = Math.round((cI ? 30 : 74) * AI),
            JI = Math.round((cI ? 58 : 26) * AI);
          return {
            x: OI,
            y: lI,
            rx: zI,
            ry: JI
          }
        }(II, TI.level), {
          style: JI
        } = TI.glow;
        TI.glow.classList.toggle("Everywhere", null === II), JI.setProperty("--glowX", `${OI}px`), JI.setProperty("--glowY", `${AI}px`), JI.setProperty("--glowRx", `${cI}px`), JI.setProperty("--glowRy", `${zI}px`), TI.element.style.transformOrigin = `${OI}px ${AI}px`, null === (QI = TI.animation) || void 0 === QI || QI.cancel();
        const qI = TI.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: TI.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * TI.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * TI.level
        });
        TI.animation = qI;
        const XI = TI;
        qI.onfinish = () => {
          XI.animation === qI && (XI.element.remove(), lI(this.flashes, XI))
        }
      }
      clearHits() {
        for (const WI of this.arcs) {
          var II, RI;
          null === (II = WI.fade) || void 0 === II || II.cancel(), WI.fade = null, null === (RI = WI.pop) || void 0 === RI || RI.cancel(), WI.element.remove()
        }
        this.arcs.length = 0;
        for (const WI of this.flashes) {
          var sI;
          null === (sI = WI.animation) || void 0 === sI || sI.cancel(), WI.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function MI(II, RI) {
      return Math.abs(Math.atan2(Math.sin(II - RI), Math.cos(II - RI)))
    }

    function OI(II) {
      return Math.max(0, Math.min(1, II))
    }

    function lI(II, RI) {
      const sI = II.indexOf(RI); - 1 !== sI && II.splice(sI, 1)
    }
  },
  42521: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(2488),
      QI = sI(42509),
      TI = sI(1575);

    function eI(II) {
      let {
        status: RI,
        cards: sI
      } = II;
      const eI = (0, WI.g)("localPlayerAlive");
      return (0, QI.t)() ? null : (0, TI.jsxs)(TI.Fragment, {
        children: [RI, eI && sI]
      })
    }
  },
  42530: (II, RI, sI) => {
    sI.d(RI, {
      e: () => qI,
      g: () => wI,
      i: () => zI,
      m: () => XI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1747),
      gI = sI(36787),
      MI = sI(39796),
      OI = sI(30),
      lI = sI(1468),
      AI = sI(1575);
    const cI = 10;

    function zI(II) {
      let {
        waiting: RI,
        startsAt: sI,
        children: QI
      } = II;
      const [TI, eI] = (0, WI.useState)(null), [MI, OI] = (0, WI.useState)(null), lI = (0, gI.l)(TI, MI);
      return (0, AI.jsx)("div", {
        ref: OI,
        className: "LobbyStatusContainer",
        style: null === lI ? void 0 : {
          top: lI
        },
        children: (0, AI.jsxs)("div", {
          ref: eI,
          className: "LobbyStatus",
          children: [(0, AI.jsx)(JI, {
            waiting: RI,
            startsAt: sI
          }), void 0 !== QI && (0, AI.jsx)("div", {
            className: "LobbyStatusRow",
            children: QI
          })]
        })
      })
    }

    function JI(II) {
      let {
        waiting: RI,
        startsAt: sI
      } = II;
      const {
        t: WI
      } = (0, lI.H)(), QI = (0, MI.k)(RI ? 0 : sI);
      return (0, AI.jsxs)("div", {
        className: "LobbyCountdown",
        children: [RI && (0, AI.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: WI("clientGameLobby:waiting")
        }), !RI && (0, AI.jsxs)(AI.Fragment, {
          children: [(0, AI.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: WI("clientGameLobby:startingIn")
          }), (0, AI.jsx)("span", {
            className: TI()("LobbyCountdownTime", {
              Soon: QI < cI
            }),
            children: (0, MI.e)(QI)
          })]
        })]
      })
    }

    function qI(II) {
      let {
        count: RI,
        cap: sI,
        mine: WI,
        style: QI,
        label: eI,
        className: gI,
        title: MI
      } = II;
      const {
        t: OI
      } = (0, lI.H)();
      return (0, AI.jsxs)("span", {
        className: TI()("LobbyPad", gI, {
          Mine: WI,
          Full: RI >= sI
        }),
        style: QI,
        title: MI,
        children: [eI, (0, AI.jsx)("span", {
          className: "LobbyPadCount",
          children: OI("clientGameLobby:teamCount", {
            count: RI,
            cap: sI
          })
        })]
      })
    }

    function XI(II) {
      let {
        onPad: RI
      } = II;
      const {
        t: sI
      } = (0, lI.H)(), {
        isTouchScreen: WI
      } = (0, OI.n)(["isTouchScreen"]);
      return (0, AI.jsx)("span", {
        className: "LobbyTeamHint",
        children: sI(WI ? "clientGameLobby:teamHintTouch" : RI ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function wI(II) {
      let {
        count: RI,
        max: sI
      } = II;
      const {
        t: WI
      } = (0, lI.H)();
      return (0, AI.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, AI.jsx)(eI.b, {
          name: "user-group"
        }), WI("clientGameLobby:players", {
          count: RI,
          max: sI
        })]
      })
    }
  },
  42490: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      e: () => MI
    });
    var WI = sI(42495),
      QI = sI(41668),
      TI = sI(35);
    const eI = "clientGame:mapVote";
    class gI {
      constructor(II, RI) {
        this.QA = II, this.api = RI, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = II => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: II
          }), this.flush()
        }, this.setHidden = II => {
          this.set({
            ...this.view,
            hidden: II
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(II) {
        const RI = II.map((II => II[0])).join("\n");
        if (RI !== this.cardsKey) return this.cardsKey = RI, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const sI = this.view.pending;
        if (null === sI) return;
        const WI = II.find((II => II[0] === sI));
        (!WI || WI[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const II = this.view.pending;
        this.unsent && null !== II && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(WI.d, {
          lobbyMapKey: II
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== II || this.set({
            ...this.view,
            pending: null
          })
        }), QI.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(II) {
        this.view = II, this.QA(II)
      }
    }

    function MI(II) {
      return new gI((II => {
        TI.m.QA(eI, II, !0)
      }), II)
    }
  },
  42535: (II, RI, sI) => {
    sI.d(RI, {
      e: () => iI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(42495),
      gI = sI(39761),
      MI = sI(1747),
      OI = sI(36615),
      lI = sI(2526),
      AI = sI(2510),
      cI = sI(6546),
      zI = sI(3742),
      JI = sI(2412),
      qI = sI(6036),
      XI = sI(4157),
      wI = sI(1825),
      EI = sI(1587),
      kI = sI(1605),
      bI = sI(30),
      xI = sI(2488),
      SI = sI(1468),
      HI = sI(1867),
      pI = sI(42490),
      vI = sI(2590);
    const KI = 4,
      rI = 1e3,
      dI = [".LobbyStatus"],
      jI = [...dI, ".ChatIconWrapper", ".ChatInputWrapper"],
      nI = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".HotBarContainer.Touch .TouchInventoryKey", ".ControlsTutorialDiv"];
    var ZI = sI(1575);
    const LI = "mapVoteStrip",
      CI = 8;

    function FI() {
      const II = (0, EI.o)();
      return 1 === II.length && II[0] === LI && ((0, EI.r)(LI), !0)
    }

    function iI(II) {
      var RI, sI, QI, cI, zI;
      let {
        maps: EI,
        myVoteWeight: xI,
        votes: CI,
        imageDir: iI,
        mutationLabel: VI,
        className: DI
      } = II;
      const {
        t: BI
      } = (0, SI.H)(), tI = xI > 1, fI = (0, lI.g)(), YI = !tI && fI, [UI, GI] = (0, WI.useState)(null), uI = (0, wI.i)(pI.b, CI.getView()), {
        isTouchScreen: NI,
        openInGameMenuName: aI,
        openEverythingMenuName: oI,
        loadingOverlayVisible: PI
      } = (0, bI.n)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), yI = function(II, RI) {
        const [sI, QI] = (0, WI.useState)(null);
        return (0, WI.useLayoutEffect)((() => {
          if (!II) return;
          const sI = () => {
            const sI = II.getBoundingClientRect(),
              WI = II => [...document.querySelectorAll(II.join(","))].flatMap((II => {
                const RI = II.getBoundingClientRect(),
                  WI = (RI.left + RI.right) / 2;
                return RI.width > 0 && RI.height > 0 && WI > sI.left && WI < sI.right && (0, vI.b)(II) ? [RI] : []
              })),
              TI = RI && matchMedia("(orientation: portrait)").matches;
            let eI = 0;
            for (const II of WI(TI ? jI : dI)) eI = Math.max(eI, II.bottom);
            let gI = TI ? window.innerHeight / 2 : window.innerHeight;
            for (const II of WI(nI)) gI = Math.min(gI, II.top);
            const MI = {
              top: eI + KI,
              bottom: Math.max(eI + KI, gI - KI)
            };
            QI((II => (null === II || void 0 === II ? void 0 : II.top) === MI.top && II.bottom === MI.bottom ? II : MI))
          };
          sI();
          const WI = setInterval(sI, rI);
          return window.addEventListener("resize", sI), () => {
            clearInterval(WI), window.removeEventListener("resize", sI)
          }
        }), [II, RI]), sI
      }(UI, NI), hI = null !== aI || null !== oI, IR = (0, XI.e)(), RR = !NI && !uI.hidden && !hI && !IR;
      (0, qI.d)(!0, RR, LI, !0);
      const sR = RR && !PI;
      (0, WI.useEffect)((() => {
        if (!sR) return;
        const II = II => {
          var RI;
          II.isTrusted && "mouse" === II.pointerType && II.target === (null === (RI = (0, kI.ab)().gameRender()) || void 0 === RI ? void 0 : RI.canvas) && FI() && CI.setHidden(!0)
        };
        return window.addEventListener("pointerdown", II, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", II, {
            capture: !0
          })
        }
      }), [sR, CI]);
      const WR = YI && !PI;
      (0, WI.useEffect)((() => {
        WR && (0, AI.g)()
      }), [WR]);
      const QR = null !== (RI = null !== (sI = uI.pending) && void 0 !== sI ? sI : null === (QI = EI.find((II => II[6]))) || void 0 === QI ? void 0 : QI[0]) && void 0 !== RI ? RI : null,
        TR = null !== (cI = null === (zI = EI.find((II => II[0] === QR))) || void 0 === zI ? void 0 : zI[1]) && void 0 !== cI ? cI : null;
      return PI ? null : uI.hidden ? (0, ZI.jsx)(gI.d, {
        children: (0, ZI.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, HI.c)((() => {
            CI.setHidden(!1)
          }), "pointerup"),
          children: [(0, ZI.jsx)("span", {
            className: "MapVoteChipLabel",
            children: BI("clientGameLobby:mapVote")
          }), (0, ZI.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== TR && void 0 !== TR ? TR : BI("clientGameLobby:notVoted")
          }), !NI && (0, ZI.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [BI("clientGameLobby:voteInShop"), (0, ZI.jsx)(JI.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, ZI.jsx)(MI.b, {
            name: "angle-up"
          })]
        })
      }) : (0, ZI.jsx)("div", {
        className: TI()("MapVoteOverlay", {
          Touch: NI
        }),
        style: null === yI ? void 0 : {
          top: yI.top,
          height: yI.bottom - yI.top
        },
        children: (0, ZI.jsxs)("div", {
          ref: GI,
          className: TI()("MapVoteStrip", DI, {
            Touch: NI
          }),
          children: [(0, ZI.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, ZI.jsx)("span", {
              className: "MapVoteTitle",
              children: BI("clientGameLobby:voteTitle")
            }), (0, ZI.jsx)("span", {
              className: "MapVoteHint",
              children: BI("clientGameLobby:voteHint")
            }), (0, ZI.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, HI.c)((() => {
                CI.setHidden(!0)
              }), "pointerup"),
              children: [BI("clientGameLobby:hide"), (0, ZI.jsx)(MI.b, {
                name: "angle-down"
              })]
            })]
          }), tI && (0, ZI.jsx)("div", {
            className: "MapVoteHyperLine",
            children: BI("hyperMapVote:yourVoteCounts")
          }), (0, ZI.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": EI.length
            },
            children: [EI.map(((II, RI) => (0, ZI.jsx)(mI, {
              map: II,
              chance: (0, eI.e)(EI, RI),
              mine: QR === II[0],
              onVote: II => {
                CI.vote(II), FI()
              },
              showHeads: !NI,
              imageDir: iI,
              mutationLabel: VI(II[3])
            }, II[0]))), YI && (0, ZI.jsx)(OI.c, {
              title: BI("hyperMapVote:popupTitle"),
              buttonText: BI("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, AI.c)()
              }
            })]
          })]
        })
      })
    }

    function mI(II) {
      let {
        map: RI,
        chance: sI,
        mine: QI,
        onVote: eI,
        showHeads: gI,
        imageDir: OI,
        mutationLabel: lI
      } = II;
      const {
        t: AI
      } = (0, SI.H)(), [zI, JI, qI, , XI, , , wI, EI] = RI, [kI, bI] = (0, WI.useState)(!1);
      return (0, ZI.jsxs)("button", {
        type: "button",
        className: TI()("MapVoteCard", {
          Mine: QI
        }),
        "aria-pressed": QI,
        ...(0, HI.c)((() => {
          QI || eI(zI)
        }), "pointerup"),
        children: [(0, ZI.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== EI && (0, ZI.jsx)(cI.e, {
            game: {
              schematicId: EI
            }
          }), null === EI && !kI && (0, ZI.jsx)("img", {
            alt: "",
            src: `/textures/games/${OI}/${qI}`,
            onError: () => {
              bI(!0)
            }
          }), XI && (0, ZI.jsx)("span", {
            className: "MapVoteCardNew",
            children: AI("clientGameLobby:new")
          }), null !== lI && (0, ZI.jsx)("span", {
            className: "MapVoteCardMutation",
            children: lI
          }), !QI && (0, ZI.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: AI("clientGameLobby:vote")
          }), QI && (0, ZI.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, ZI.jsx)(MI.b, {
              name: "check"
            })
          })]
        }), (0, ZI.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, ZI.jsx)("span", {
            className: "MapVoteCardName",
            children: JI
          }), (0, ZI.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [wI.length, (0, ZI.jsx)(MI.b, {
              name: "user"
            })]
          })]
        }), (0, ZI.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, ZI.jsx)("i", {
            style: {
              width: `${sI}%`
            }
          })
        }), (0, ZI.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [gI && (0, ZI.jsx)(VI, {
            voters: wI
          }), (0, ZI.jsx)("span", {
            className: "MapVoteCardChance",
            children: AI("clientGameLobby:chance", {
              percent: sI
            })
          })]
        })]
      })
    }

    function VI(II) {
      let {
        voters: RI
      } = II;
      const sI = (0, xI.g)("players");
      return (0, ZI.jsx)("span", {
        className: "MapVoteCardHeads",
        children: RI.slice(0, CI).map((II => {
          var RI;
          const WI = null === (RI = sI.byId[II]) || void 0 === RI ? void 0 : RI.cosmetics;
          return WI && (0, ZI.jsx)(zI.d, {
            cosmetics: WI
          }, II)
        }))
      })
    }
  },
  42502: (II, RI, sI) => {
    sI.d(RI, {
      j: () => cI,
      e: () => JI,
      i: () => zI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1747),
      eI = sI(1829),
      gI = sI(6030),
      MI = sI(6555),
      OI = sI(3878),
      lI = sI(42509),
      AI = sI(1575);

    function cI(II) {
      let {
        titleId: RI,
        title: sI,
        meta: WI,
        leading: MI,
        className: lI,
        children: cI,
        footer: zI
      } = II;
      return (0, AI.jsx)(gI.c, {
        close: OI.p,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, AI.jsxs)("section", {
          className: QI()("MatchBoard", lI),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": RI,
          children: [(0, AI.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [MI, (0, AI.jsxs)("h2", {
              id: RI,
              className: "SmallTextBold",
              children: [(0, AI.jsx)(TI.b, {
                name: "list"
              }), sI]
            }), (0, AI.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: WI
            }), (0, AI.jsx)(eI.o, {
              className: "MatchBoardClose",
              onClick: OI.p
            })]
          }), (0, AI.jsx)("div", {
            className: "MatchBoardColumns",
            children: cI
          }), zI && (0, AI.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: zI
          })]
        })
      })
    }

    function zI(II) {
      let {
        columns: RI,
        teamStyle: sI,
        rows: WI,
        getRowKey: TI,
        renderRow: eI,
        className: gI
      } = II;
      return (0, AI.jsx)("div", {
        className: QI()("MatchBoardColumn", gI),
        style: sI,
        children: (0, AI.jsx)(MI.b, {
          className: QI()("MatchBoardTable", {
            Team: void 0 !== sI
          }),
          columns: RI,
          rows: WI,
          getRowKey: TI,
          renderRow: eI
        })
      })
    }

    function JI(II) {
      let {
        playerId: RI,
        name: sI,
        mine: WI,
        dead: TI,
        values: eI,
        lead: gI,
        note: MI,
        style: OI
      } = II;
      return (0, AI.jsxs)("tr", {
        className: QI()({
          Mine: WI,
          Dead: TI
        }),
        style: OI,
        children: [(0, AI.jsx)("td", {
          children: (0, AI.jsxs)("span", {
            className: "MatchBoardName",
            children: [gI, (0, AI.jsx)(lI.e, {
              playerId: RI
            }), (0, AI.jsx)("span", {
              className: "MatchBoardNameText",
              children: sI
            }), MI && (0, AI.jsx)("small", {
              className: "MatchBoardNote",
              children: MI
            })]
          })
        }), eI.map(((II, RI) => (0, AI.jsx)("td", {
          children: II
        }, RI)))]
      })
    }
  },
  42565: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1747),
      eI = sI(1575);
    const gI = 19,
      MI = 2 * Math.PI * gI;

    function OI(II) {
      let {
        secondsLeft: RI,
        totalSeconds: sI,
        done: WI,
        className: OI
      } = II;
      const lI = sI > 0 ? Math.min(1, RI / sI) : 0;
      return (0, eI.jsxs)("div", {
        className: QI()("MatchCountdownRing", OI),
        children: [(0, eI.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, eI.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: gI
          }), (0, eI.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: gI,
            strokeDasharray: MI,
            strokeDashoffset: MI * (1 - (WI ? 0 : lI))
          })]
        }), (0, eI.jsxs)("b", {
          className: "FullyFancyText",
          children: [WI && (0, eI.jsx)(TI.b, {
            name: "check"
          }), !WI && RI]
        })]
      })
    }
  },
  42558: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI
    });
    var WI = sI(1747),
      QI = sI(42565),
      TI = sI(42509),
      eI = sI(1575);

    function gI(II) {
      let {
        killerId: RI,
        eyebrow: sI,
        title: gI,
        detail: MI,
        state: OI
      } = II;
      return (0, eI.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== RI && (0, eI.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, eI.jsx)(TI.e, {
            playerId: RI
          })
        }), null === RI && (0, eI.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, eI.jsx)(WI.b, {
            name: "skull"
          })
        }), (0, eI.jsxs)("div", {
          className: "MatchDeathWho",
          children: [sI && (0, eI.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: sI
          }), (0, eI.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: gI
          }), MI && (0, eI.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: MI
          })]
        }), (0, eI.jsx)(QI.e, {
          secondsLeft: OI.secondsLeft,
          totalSeconds: OI.totalSeconds,
          done: OI.alive || OI.secondsLeft <= 0
        })]
      })
    }
  },
  42509: (II, RI, sI) => {
    sI.d(RI, {
      e: () => AI,
      i: () => qI,
      l: () => JI,
      p: () => cI,
      t: () => zI,
      x: () => lI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(2488),
      gI = sI(3742),
      MI = sI(1535),
      OI = sI(1575);

    function lI() {
      const II = (0, eI.g)("hiddenPlayerNames");
      return (0, WI.useCallback)((RI => "" === RI ? "" : (0, MI.e)(RI, II)), [II])
    }

    function AI(II) {
      var RI;
      let {
        playerId: sI
      } = II;
      const WI = null === (RI = (0, eI.g)("players").byId[sI]) || void 0 === RI ? void 0 : RI.cosmetics;
      return (0, OI.jsx)(gI.d, {
        cosmetics: null !== WI && void 0 !== WI ? WI : {}
      })
    }

    function cI() {
      return (0, eI.e)("players", (II => II.localId))
    }

    function zI() {
      return (0, eI.e)("connectedGame", (II => II.replay))
    }

    function JI(II) {
      let {
        icon: RI,
        value: sI,
        label: WI,
        gold: QI = !1
      } = II;
      return (0, OI.jsxs)("div", {
        className: "MatchStat",
        children: [(0, OI.jsxs)("b", {
          className: TI()("FullyFancyText", {
            Gold: QI
          }),
          children: [RI, sI]
        }), (0, OI.jsx)("span", {
          className: "SmallTextBold",
          children: WI
        })]
      })
    }

    function qI(II) {
      let {
        children: RI
      } = II;
      return (0, OI.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: RI
      })
    }
  },
  42551: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(73),
      QI = sI(3878);

    function TI(II) {
      (0, WI.useEffect)((() => {
        if (!II) return;
        const RI = (0, QI.G)(QI.B);
        return () => {
          RI(), (0, QI.n)()
        }
      }), [II])
    }
  },
  42548: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      g: () => eI
    });
    var WI = sI(73);
    const QI = 3e3;

    function TI(II, RI) {
      return II >= RI - QI
    }

    function eI(II, RI) {
      var sI;
      const QI = (0, WI.useRef)(performance.now()),
        eI = (0, WI.useRef)(RI);
      !RI && eI.current && (QI.current = performance.now()), eI.current = RI;
      const gI = (0, WI.useRef)(null);
      return II && TI(II.at, QI.current) && (gI.current = {
        diedAt: QI.current,
        wire: II.wire
      }), (null === (sI = gI.current) || void 0 === sI ? void 0 : sI.diedAt) === QI.current ? gI.current.wire : null
    }
  },
  42539: (II, RI, sI) => {
    sI.d(RI, {
      d: () => MI
    });
    var WI = sI(73),
      QI = sI(36787),
      TI = sI(2200);
    const eI = "--clientGameKillfeedOffset",
      gI = .3;

    function MI(II, RI) {
      (0, WI.useLayoutEffect)((() => {
        if (!II || null === RI) return;
        let sI = null;
        const WI = II => {
            sI = II, null === II ? document.body.style.removeProperty(eI) : document.body.style.setProperty(eI, `${II}px`)
          },
          MI = () => {
            var RI;
            const eI = document.querySelector(".InGameUi .Killfeed");
            if (!eI) return void WI(null);
            const MI = gI * (0, TI.getRemInPx)(),
              OI = eI.getBoundingClientRect().top - (null !== (RI = sI) && void 0 !== RI ? RI : MI);
            WI(Math.max(Math.ceil(MI), Math.ceil(II.getBoundingClientRect().bottom + QI.d - OI)))
          },
          OI = new ResizeObserver(MI);
        OI.observe(II);
        const lI = document.querySelector(`.InGameUi .${QI.i}`);
        return lI && OI.observe(lI), MI(), window.addEventListener("resize", MI), () => {
          OI.disconnect(), window.removeEventListener("resize", MI), WI(null)
        }
      }), [II, RI])
    }
  },
  42546: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(73);

    function QI(II) {
      const [RI, sI] = (0, WI.useReducer)((II => II + 1), 0);
      (0, WI.useEffect)((() => {
        const RI = II - performance.now();
        if (0 === II || RI <= 0) return;
        const WI = window.setTimeout(sI, Math.ceil(RI));
        return () => {
          window.clearTimeout(WI)
        }
      }), [II, RI])
    }
  },
  42495: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      e: () => QI
    });
    const WI = "lobbyMapVote";

    function QI(II, RI) {
      const sI = II.reduce(((II, RI) => II + RI[5]), 0);
      return 0 === sI ? 0 === II.length ? 0 : Math.round(100 / II.length) : Math.round(II[RI][5] / sI * 100)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);