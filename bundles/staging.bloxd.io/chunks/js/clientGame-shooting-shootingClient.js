export const id = 31;
export const ids = [31];
export const modules = {
  39947: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      g: () => bU,
      j: () => WU,
      m: () => oU
    });
    var tU = FU(36733),
      aU = FU(3919),
      gU = FU(3925),
      pU = FU(10709),
      nU = FU(1789),
      NU = FU(55),
      dU = FU(76),
      AU = FU(1548);

    function oU() {
      var UU;
      return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
        children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function WU(UU) {
      var uU;
      let {
        show: FU
      } = UU;
      (0, nU.h)(aU.h, (0, aU.B)());
      const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
      return (0, NU.useEffect)((() => {
        var UU;
        FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
      }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
        showing: FU,
        globallyUniqueKey: "clientGameMenu",
        children: null === dU || void 0 === dU ? void 0 : dU.content
      })
    }
    const KU = new Map,
      xU = new Set;

    function LU(UU, uU) {
      uU ? KU.set(UU, uU) : KU.delete(UU);
      for (const FU of xU) FU()
    }

    function eU(UU) {
      let {
        placement: uU = "bottom"
      } = UU;
      const FU = (0, NU.useRef)(null);
      return (0, NU.useLayoutEffect)((() => {
        const UU = FU.current;
        return LU(uU, UU), () => {
          KU.get(uU) === UU && LU(uU, null)
        }
      }), [uU]), (0, AU.jsx)("div", {
        ref: FU,
        id: `clientGameHud-${uU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      let {
        children: uU,
        placement: FU = "bottom"
      } = UU;
      const [tU, aU] = (0, NU.useState)((() => {
        var UU;
        return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
      }));
      return (0, NU.useEffect)((() => {
        const UU = () => {
          var UU;
          aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
        };
        return xU.add(UU), UU(), () => {
          xU.delete(UU)
        }
      }), [FU]), tU ? (0, dU.createPortal)(uU, tU) : null
    }
  },
  6513: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1712),
      pU = FU(1811),
      nU = FU(5548),
      NU = FU(147),
      dU = FU(4473),
      AU = FU(5575),
      oU = FU(1548);

    function WU(UU) {
      let {
        game: uU
      } = UU;
      const FU = (0, NU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tU = (0, dU.f)(uU, FU),
        WU = (0, nU.g)(tU),
        KU = void 0 !== WU.blurhash;
      return (0, oU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [WU.isLoading && !KU && (0, oU.jsx)(pU.d, {
          loaderType: "Secondary"
        }), !WU.failed && (null !== WU.src || KU) && (0, oU.jsx)("div", {
          className: aU()("SchematicImage", AU.f, {
            SchematicImageFadeIn: WU.fadeIn && !KU
          }),
          style: (0, AU.d)(WU),
          children: (0, oU.jsx)(AU.c, {
            image: WU
          })
        }), WU.failed && (0, oU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oU.jsx)(gU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36751: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(1833),
      aU = FU(1828),
      gU = FU(2557),
      pU = FU(2363),
      nU = FU(1548);

    function NU(UU) {
      return Array.isArray(UU) ? UU.map((UU => "object" === typeof UU && "style" in UU && UU.style ? {
        ...UU,
        style: {
          ...UU.style,
          colour: void 0,
          color: void 0
        }
      } : UU)) : UU
    }

    function dU(UU) {
      var uU, FU;
      let {
        title: dU,
        buttonText: AU,
        onClick: oU,
        analyticsClick: WU,
        touchPressOn: KU
      } = UU;
      return (0, nU.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, tU.getAnalyticsClickAttributes)(WU),
        ...KU ? (0, aU.d)(oU, KU) : {
          onClick: oU
        },
        children: [(0, nU.jsx)(gU.b, {
          className: "ShopHyperOfferLogo"
        }), (0, nU.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, nU.jsx)(pU.c, {
            text: null !== (uU = NU(dU)) && void 0 !== uU ? uU : ""
          })
        }), (0, nU.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, nU.jsx)(pU.c, {
            text: null !== (FU = NU(AU)) && void 0 !== FU ? FU : ""
          })
        })]
      })
    }
  },
  36733: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(6046),
      aU = FU(6053);

    function gU(UU) {
      let {
        children: uU,
        showing: FU,
        globallyUniqueKey: gU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: nU = !0,
        keepsMovement: NU = !1
      } = UU;
      return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
    }
  },
  6522: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1548);

    function nU(UU) {
      let {
        columns: uU,
        rows: FU,
        getRowKey: aU,
        renderRow: nU,
        className: NU
      } = UU;
      return (0, pU.jsxs)("table", {
        className: gU()("Table", NU),
        children: [(0, pU.jsx)("thead", {
          children: (0, pU.jsx)("tr", {
            children: uU.map((UU => (0, pU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, pU.jsx)("tbody", {
          children: FU.map(((UU, uU) => (0, pU.jsx)(tU.Fragment, {
            children: nU(UU, uU)
          }, aU(UU))))
        })]
      })
    }
  },
  36932: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      e: () => NU,
      f: () => dU,
      j: () => AU,
      l: () => xU
    });
    var tU = FU(55),
      aU = FU(5075),
      gU = FU(4003),
      pU = FU(25);
    const nU = 8,
      NU = "InGameHeaderContainer",
      dU = "TopRightElements";

    function AU(UU) {
      const [uU] = (0, aU.c)(), [FU, gU] = (0, tU.useState)(!1);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const uU = document.querySelector(`.${NU}`),
          FU = document.querySelector(`.${dU}`),
          tU = () => {
            const tU = UU.getBoundingClientRect(),
              aU = uU ? uU.getBoundingClientRect().right : 0,
              pU = FU ? FU.getBoundingClientRect().left : window.innerWidth,
              NU = tU.left < aU + nU,
              dU = tU.right > pU - nU;
            gU(NU || dU)
          };
        tU();
        const aU = new ResizeObserver(tU);
        return aU.observe(UU), uU && aU.observe(uU), FU && aU.observe(FU), () => {
          aU.disconnect()
        }
      }), [UU, uU]), FU
    }
    const oU = `.InGameUi .${NU}`,
      WU = [oU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      KU = 1e3;

    function xU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aU, NU] = (0, tU.useState)(null);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const tU = new ResizeObserver((() => {
          dU()
        }));
        tU.observe(UU), uU && uU !== UU && tU.observe(uU);
        let aU = [];

        function dU() {
          var gU, pU, dU;
          const AU = UU.getBoundingClientRect(),
            KU = function() {
              const UU = WU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              for (const uU of UU) aU.includes(uU) || tU.observe(uU);
              for (const uU of aU) UU.includes(uU) || tU.unobserve(uU);
              return aU = UU, UU
            }(),
            xU = KU.filter((UU => {
              const uU = UU.getBoundingClientRect();
              return uU.width > 0 && uU.height > 0 && AU.left < uU.right + nU && AU.right > uU.left - nU
            }));
          if (0 === xU.length && !FU) return void NU(null);
          const LU = KU.find((UU => UU.matches(oU))),
            eU = Math.max(null !== (gU = null === LU || void 0 === LU ? void 0 : LU.getBoundingClientRect().bottom) && void 0 !== gU ? gU : 0, ...xU.map((UU => UU.getBoundingClientRect().bottom))),
            bU = null !== (pU = null === uU || void 0 === uU || null === (dU = uU.offsetParent) || void 0 === dU ? void 0 : dU.getBoundingClientRect().top) && void 0 !== pU ? pU : 0;
          NU(Math.ceil(eU + nU / 2) - Math.round(bU))
        }
        const AU = setInterval(dU, KU);
        dU(), window.addEventListener("resize", dU);
        const xU = (0, pU.j)(gU.e, dU);
        return () => {
          tU.disconnect(), clearInterval(AU), window.removeEventListener("resize", dU), xU()
        }
      }), [UU, uU, FU]), aU
    }
  },
  39982: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      g: () => aU,
      j: () => gU
    });
    var tU = FU(55);

    function aU(UU) {
      return nU(UU, NU)
    }

    function gU(UU) {
      return nU(UU, dU)
    }

    function pU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function nU(UU, uU) {
      const [, FU] = (0, tU.useState)(null);
      return (0, tU.useEffect)((() => {
        if (0 === UU) return;
        const tU = window.setInterval((() => {
          const tU = uU(UU);
          FU((uU => (null === uU || void 0 === uU ? void 0 : uU.endsAt) === UU && uU.value === tU ? uU : {
            endsAt: UU,
            value: tU
          }))
        }), 250);
        return () => {
          window.clearInterval(tU)
        }
      }), [UU, uU]), uU(UU)
    }

    function NU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function dU(UU) {
      return Math.max(0, Math.ceil(NU(UU)))
    }
  },
  10709: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;
    const aU = function(UU) {
        const uU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tU = uU, () => {
          tU === uU && (tU = null)
        }
      },
      gU = () => {
        var UU;
        return null !== (UU = tU) && void 0 !== UU && UU.canCycle() ? tU.cycle : null
      }
  },
  42679: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    const tU = 1e3;

    function aU(UU, uU) {
      const FU = performance.now() + UU;
      return 0 !== uU && Math.abs(FU - uU) < tU ? uU : FU
    }
  },
  39864: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => AU,
      g: () => gU,
      i: () => WU,
      j: () => nU,
      k: () => NU,
      n: () => KU,
      r: () => dU
    });
    var tU = FU(25),
      aU = FU(1646);
    const gU = "clientGameKillfeedChanged";
    let pU = null;

    function nU() {
      return (0, aU.g)() ? null : pU
    }

    function NU() {
      tU.h.ao(gU)
    }

    function dU(UU) {
      return pU = UU, NU(), () => {
        pU === UU && (pU = null, NU())
      }
    }
    const AU = "clientGameHeldItemLabelChanged";
    let oU = null;

    function WU() {
      return (0, aU.g)() ? null : oU
    }

    function KU(UU) {
      return oU = UU, tU.h.ao(AU), () => {
        oU === UU && (oU = null, tU.h.ao(AU))
      }
    }
  },
  42677: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      d: () => pU
    });
    var tU = FU(25),
      aU = FU(1730);
    class gU {
      constructor(UU, uU) {
        this.sliceEvent = UU, this.slices = uU, this.seq = 0
      }
      get(UU) {
        return this.slices[UU]
      }
      set(UU, uU) {
        this.slices[UU] = uU, tU.h.ao(this.sliceEvent(UU), uU, !0)
      }
      entry(UU) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: UU
        }
      }
    }

    function pU(UU, uU) {
      return (0, aU.c)(UU.sliceEvent(uU), (() => UU.get(uU)))
    }
  },
  43121: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => fu
    });
    var tU = FU(55);
    const aU = "shootingLobby",
      gU = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var pU = FU(3919),
      nU = FU(42934),
      NU = FU(42930),
      dU = FU(42654),
      AU = FU(1331),
      oU = FU.n(AU),
      WU = FU(1712),
      KU = FU(39982),
      xU = FU(1424),
      LU = FU(42665),
      eU = FU(42668),
      bU = FU(384);
    const qU = "shootingOverlays:";

    function CU(UU, uU) {
      var FU;
      return "tdm" === uU && GU(UU) ? gU[UU] : null !== (FU = (0, bU.pb)(UU)) && void 0 !== FU ? FU : "#ffffff"
    }

    function vU(UU, uU) {
      return {
        "--team": CU(UU, uU)
      }
    }
    const iU = {
        Red: `${qU}teamRed`,
        Blue: `${qU}teamBlue`
      },
      sU = {
        diamonds: `${qU}mutation_diamonds`,
        explosives: `${qU}mutation_explosives`,
        gungame: `${qU}mutation_gungame`
      };

    function GU(UU) {
      return Object.hasOwn(gU, UU)
    }
    const PU = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function hU(UU) {
      return PU[UU]
    }
    var EU = FU(42677),
      yU = FU(1548);
    const cU = ["Red", "Blue"],
      zU = {
        streak: `${qU}scoreIs_streak`,
        diamonds: `${qU}scoreIs_diamonds`,
        kills: `${qU}scoreIs_kills`
      };

    function JU(UU) {
      var uU;
      let {
        store: FU,
        variation: tU
      } = UU;
      const {
        t: aU
      } = (0, xU.C)(), gU = (0, EU.d)(FU, "leaderboard"), pU = (0, EU.d)(FU, "hud"), [, nU = "lobby", , NU = "normal", , , dU = "", , , AU = null] = null !== (uU = pU.wire) && void 0 !== uU ? uU : [], bU = (0, KU.j)("match" === nU ? pU.endsAt : 0), CU = (0, eU.l)(), vU = "tdm" === tU, GU = "normal" === NU ? null : sU[NU], PU = "Blue" === dU ? [...cU].reverse() : cU, JU = UU => "tdm" !== (null === AU || void 0 === AU ? void 0 : AU[0]) ? 0 : "Red" === UU ? AU[1] : AU[2];
      return (0, yU.jsxs)(LU.j, {
        titleId: "shootingBoardTitle",
        title: aU(vU ? `${qU}teamDeathmatch` : `${qU}freeForAll`),
        className: oU()({
          ShootingBoardFfa: !vU
        }),
        meta: (0, yU.jsxs)(yU.Fragment, {
          children: [GU && (0, yU.jsx)("span", {
            children: aU(GU)
          }), "match" === nU && (0, yU.jsxs)("span", {
            children: [(0, yU.jsx)(WU.c, {
              name: "stopwatch"
            }), " ", (0, KU.d)(bU)]
          })]
        }),
        footer: (0, yU.jsxs)(yU.Fragment, {
          children: [(0, yU.jsx)("span", {
            children: aU(zU[hU(NU)])
          }), (0, yU.jsx)("span", {
            children: aU(`${qU}kdLegend`)
          })]
        }),
        children: [vU && PU.map((UU => (0, yU.jsx)(SU, {
          title: aU(iU[UU]),
          team: {
            id: UU,
            score: JU(UU),
            mine: UU === dU
          },
          rows: gU.filter((uU => uU[2] === UU)),
          localId: CU
        }, UU))), !vU && (0, yU.jsx)(SU, {
          title: aU(`${qU}players`),
          team: null,
          rows: gU,
          localId: CU
        })]
      })
    }

    function SU(UU) {
      let {
        title: uU,
        team: FU,
        rows: tU,
        localId: aU
      } = UU;
      const {
        t: gU
      } = (0, xU.C)(), pU = (0, eU.t)(), nU = [{
        key: "name",
        header: (0, yU.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, yU.jsxs)("span", {
            children: [uU, (null === FU || void 0 === FU ? void 0 : FU.mine) && (0, yU.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", gU(`${qU}you`)]
            })]
          }), FU && (0, yU.jsx)("b", {
            children: FU.score
          })]
        })
      }, {
        key: "kills",
        header: (0, yU.jsx)("abbr", {
          title: gU(`${qU}kills`),
          children: gU(`${qU}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, yU.jsx)("abbr", {
          title: gU(`${qU}deaths`),
          children: gU(`${qU}deathsShort`)
        })
      }, {
        key: "score",
        header: gU(`${qU}score`)
      }];
      return (0, yU.jsx)(LU.g, {
        columns: nU,
        teamStyle: FU ? vU(FU.id, "tdm") : void 0,
        rows: tU,
        getRowKey: UU => UU[0],
        renderRow: (UU, uU) => {
          const [tU, gU, nU, NU, dU, AU, WU] = UU, KU = uU + 1;
          return (0, yU.jsx)(LU.d, {
            playerId: tU,
            name: pU(gU),
            mine: tU === aU,
            dead: !WU,
            style: FU ? void 0 : vU(nU, "ffa"),
            lead: !FU && (0, yU.jsx)("span", {
              className: oU()("ShootingBoardPlace", `Place${KU}`),
              children: KU
            }),
            values: [NU, dU, AU]
          })
        }
      })
    }
    var ZU = FU(42679);

    function jU(UU) {
      return `shooting:${UU}`
    }
    class QU extends EU.b {
      constructor() {
        super(jU, {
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
      ro(UU, uU) {
        switch (UU) {
          case "shootingHud":
            return this.receiveHud(uU), !0;
          case aU: {
            const UU = uU;
            return this.set("lobby", {
              wire: UU,
              startsAt: "lobby" === UU[0] ? (0, ZU.e)(UU[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const UU = uU;
            return this.set("roundEnd", {
              wire: UU,
              lobbyAt: "roundEnd" === UU[0] ? performance.now() + UU[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", uU), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(uU)]), !0;
          case "shootingEvent":
            return this.receiveEvent(uU), !0;
          default:
            return !1
        }
      }
      receiveHud(UU) {
        var uU;
        const FU = this.get("hud"),
          tU = (null === (uU = FU.wire) || void 0 === uU ? void 0 : uU[1]) === UU[1];
        FU.wire && !tU && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: UU,
          endsAt: (0, ZU.e)(UU[4], tU ? FU.endsAt : 0),
          spawnProtectionEndsAt: 0 === UU[13] ? 0 : (0, ZU.e)(UU[13], FU.spawnProtectionEndsAt)
        })
      }
      receiveEvent(UU) {
        switch (UU[0]) {
          case "kill":
            this.set("kill", this.entry(UU));
            break;
          case "tier":
            this.set("tier", this.entry(UU));
            break;
          case "death":
            this.set("death", this.entry(UU))
        }
      }
    }
    var rU = FU(42687),
      IU = FU(42691),
      kU = FU(42699);

    function BU(UU) {
      var uU;
      let {
        store: FU,
        votes: tU,
        variation: aU
      } = UU;
      const {
        t: gU
      } = (0, xU.C)(), pU = (0, EU.d)(FU, "lobby");
      if ("lobby" !== pU.wire[0]) return null;
      const nU = pU.wire;
      return (0, yU.jsx)(rU.b, {
        status: (0, yU.jsx)(MU, {
          wire: nU,
          startsAt: pU.startsAt,
          variation: aU
        }),
        cards: nU[9].length > 0 && (0, yU.jsx)(kU.e, {
          maps: nU[9],
          myVoteWeight: null !== (uU = nU[10]) && void 0 !== uU ? uU : 1,
          votes: tU,
          imageDir: "shooting",
          mutationLabel: UU => "normal" === UU ? null : gU(sU[UU])
        })
      })
    }
    const MU = (0, tU.memo)((function(UU) {
      let {
        wire: uU,
        startsAt: FU,
        variation: tU
      } = UU;
      const {
        t: aU
      } = (0, xU.C)(), [, gU, , pU, nU, NU, dU, AU, oU] = uU;
      return (0, yU.jsxs)(IU.f, {
        waiting: "waiting" === gU,
        startsAt: FU,
        children: ["tdm" === tU && (0, yU.jsxs)(yU.Fragment, {
          children: [(0, yU.jsx)(IU.b, {
            label: aU(iU.Blue),
            count: dU,
            cap: AU,
            mine: "Blue" === oU,
            style: vU("Blue", "tdm")
          }), (0, yU.jsx)(IU.i, {
            onPad: "" !== oU
          }), (0, yU.jsx)(IU.b, {
            label: aU(iU.Red),
            count: NU,
            cap: AU,
            mine: "Red" === oU,
            style: vU("Red", "tdm")
          })]
        }), "ffa" === tU && (0, yU.jsx)(IU.e, {
          count: pU,
          max: nU
        })]
      })
    }));
    var XU = FU(22),
      RU = FU(1789),
      fU = FU(39864),
      lU = FU(36932),
      OU = FU(2539),
      TU = FU(42705);
    const HU = (0, tU.memo)((function(UU) {
      let {
        wire: uU,
        endsAt: FU,
        leaderboard: aU
      } = UU;
      const {
        t: gU
      } = (0, xU.C)(), {
        isTouchScreen: pU
      } = (0, XU.m)(["isTouchScreen"]), [nU, NU] = (0, tU.useState)(null), [dU, AU] = (0, tU.useState)(null), oU = (0, lU.l)(dU, nU, pU);
      (0, TU.c)(nU, oU);
      const [, , WU, KU, , LU, eU, bU, qU, CU, vU] = uU, iU = LU > 0 ? gU("cubeWarfareHud:firstTo", {
        target: LU
      }) : gU("cubeWarfareHud:timeLeft");
      return (0, yU.jsxs)("div", {
        ref: NU,
        className: "CubeWarfareScoreBarContainer",
        style: null === oU ? void 0 : {
          top: oU
        },
        children: [(0, yU.jsxs)("div", {
          ref: AU,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === CU[0] && (0, yU.jsx)(wU, {
            myTeam: eU,
            redScore: CU[1],
            blueScore: CU[2],
            leaderboard: aU,
            target: "diamonds" === KU ? LU : 0,
            clock: (0, yU.jsx)(mU, {
              endsAt: FU,
              label: iU
            })
          }), "ffa" === CU[0] && (0, yU.jsx)(YU, {
            myTeam: eU,
            myScore: qU,
            myRank: CU[1],
            playerCount: CU[2],
            leader: CU[3],
            second: CU[4],
            spectating: bU,
            target: LU,
            clock: (0, yU.jsx)(mU, {
              endsAt: FU,
              label: iU
            })
          })]
        }), null !== vU && (0, yU.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, yU.jsx)("span", {
            children: gU("cubeWarfareHud:gungameKills", {
              kills: vU[0],
              target: LU
            })
          }), "" !== vU[2] && (0, yU.jsxs)(yU.Fragment, {
            children: [(0, yU.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, yU.jsx)("span", {
              children: gU("cubeWarfareHud:nextWeapon")
            }), (0, yU.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, yU.jsx)(OU.e, {
                itemName: vU[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === vU && "diamonds" === KU && (0, yU.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, yU.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, yU.jsx)(OU.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, yU.jsx)("span", {
            children: gU("cubeWarfareHud:collectDiamonds")
          })]
        }), null === vU && "diamonds" !== KU && "tdm" === WU && !bU && (0, yU.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, yU.jsx)("span", {
            children: gU("cubeWarfareHud:yourScore")
          }), (0, yU.jsx)("b", {
            children: qU
          })]
        })]
      })
    }));

    function mU(UU) {
      let {
        endsAt: uU,
        label: FU
      } = UU;
      const tU = (0, KU.j)(uU);
      return (0, yU.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, yU.jsx)("div", {
          className: oU()("CubeWarfareClockTime", {
            Urgent: tU < 60
          }),
          children: (0, KU.d)(tU)
        }), (0, yU.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: FU
        })]
      })
    }

    function wU(UU) {
      const {
        t: uU
      } = (0, xU.C)(), FU = uU => UU.leaderboard.filter((UU => UU[2] === uU)), tU = {
        team: "Red",
        name: uU(iU.Red),
        score: UU.redScore,
        members: FU("Red")
      }, aU = {
        team: "Blue",
        name: uU(iU.Blue),
        score: UU.blueScore,
        members: FU("Blue")
      }, [gU, pU] = "Blue" === UU.myTeam ? [aU, tU] : [tU, aU], nU = (FU, tU) => (0, yU.jsxs)("div", {
        className: oU()("CubeWarfareSide", tU, `Team-${FU.team}`, {
          Mine: FU.team === UU.myTeam
        }),
        style: vU(FU.team, "tdm"),
        children: [FU.team === UU.myTeam && (0, yU.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: uU("shootingOverlays:you")
        }), (0, yU.jsx)("div", {
          className: "CubeWarfareHeads",
          children: FU.members.map((UU => {
            let [uU, , , , , , FU] = UU;
            return (0, yU.jsx)("span", {
              className: oU()("CubeWarfareHead", {
                Dead: !FU
              }),
              children: (0, yU.jsx)(eU.d, {
                playerId: uU
              })
            }, uU)
          }))
        }), (0, yU.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, yU.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, yU.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: FU.name
            })
          }), (0, yU.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: FU.score
          })]
        }), (0, yU.jsx)(VU, {
          score: FU.score,
          target: UU.target
        })]
      });
      return (0, yU.jsxs)(yU.Fragment, {
        children: [nU(gU, "Left"), UU.clock, nU(pU, "Right")]
      })
    }

    function YU(UU) {
      var uU;
      const {
        t: FU
      } = (0, xU.C)(), tU = (0, eU.t)(), aU = null !== (uU = UU.second) && void 0 !== uU ? uU : UU.spectating || UU.playerCount > 1 ? UU.leader : null;
      return (0, yU.jsxs)(yU.Fragment, {
        children: [!UU.spectating && (0, yU.jsxs)("div", {
          className: oU()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, bU.pb)(UU.myTeam)
          },
          children: [(0, yU.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: FU("shootingOverlays:you")
          }), (0, yU.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, yU.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, yU.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: FU("cubeWarfareHud:rank", {
                  rank: UU.myRank
                })
              })
            }), (0, yU.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: UU.myScore
            })]
          }), (0, yU.jsx)(VU, {
            score: UU.myScore,
            target: UU.target
          })]
        }), UU.clock, null !== aU && (0, yU.jsxs)("div", {
          className: oU()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, yU.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, yU.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, yU.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== UU.second ? FU("cubeWarfareHud:second") : FU("cubeWarfareHud:leader")
              }), (0, yU.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: tU(aU[1])
              })]
            }), (0, yU.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: aU[2]
            })]
          }), (0, yU.jsx)(VU, {
            score: aU[2],
            target: UU.target
          })]
        })]
      })
    }

    function VU(UU) {
      let {
        score: uU,
        target: FU
      } = UU;
      return (0, yU.jsx)("div", {
        className: oU()("CubeWarfareStrip", {
          Progress: FU > 0
        }),
        children: FU > 0 && (0, yU.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,uU/FU)})`
          }
        })
      })
    }
    var DU = FU(39947);
    const Uu = (0, tU.memo)((function(UU) {
      let {
        wire: uU
      } = UU;
      const {
        isTouchScreen: FU
      } = (0, XU.m)(["isTouchScreen"]);
      return FU ? (0, yU.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, yU.jsx)(uu, {
          wire: uU,
          touch: !0
        })
      }) : (0, yU.jsx)(DU.g, {
        placement: "bottomLeft",
        children: (0, yU.jsx)(uu, {
          wire: uU
        })
      })
    }));

    function uu(UU) {
      let {
        wire: uU,
        touch: FU = !1
      } = UU;
      const {
        t: tU
      } = (0, xU.C)(), aU = uU[11], gU = uU[12], pU = gU.findIndex((UU => {
        let [, uU] = UU;
        return aU < uU
      }));
      return (0, yU.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, yU.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, yU.jsx)(WU.c, {
            name: "crosshairs"
          }), aU]
        }), gU.map(((UU, uU) => {
          let [nU, NU, dU, AU, KU] = UU;
          const xU = aU >= NU,
            LU = 0 === uU ? 0 : gU[uU - 1][1],
            eU = xU ? 1 : uU === pU ? Math.max(0, (aU - LU) / (NU - LU)) : 0;
          return (0, yU.jsxs)("div", {
            className: oU()("CubeWarfarePerk", {
              Active: KU,
              Reached: xU,
              Next: uU === pU
            }),
            children: [(0, yU.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!xU && (0, yU.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${eU})`
                }
              }), (0, yU.jsx)(WU.c, {
                name: AU || "lock"
              })]
            }), (0, yU.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, yU.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: dU || tU("cubeWarfareHud:tier", {
                  tier: nU
                })
              }), (0, yU.jsxs)("small", {
                children: [xU && tU(KU ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !xU && !FU && tU("cubeWarfareHud:toGo", {
                  count: NU - aU
                }), !xU && FU && (0, yU.jsxs)(yU.Fragment, {
                  children: [(0, yU.jsx)(WU.c, {
                    name: "crosshairs"
                  }), " ", NU]
                })]
              })]
            })]
          }, nU)
        }))]
      })
    }
    var Fu = FU(42715);
    const tu = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function au(UU) {
      let {
        store: uU
      } = UU;
      const FU = Nu((0, EU.d)(uU, "kill"), 2500),
        tU = (0, eU.t)();
      return FU ? (0, yU.jsx)(pu, {
        victimName: tU(FU.wire[2]),
        headshot: FU.wire[4],
        killsThisLife: FU.wire[5],
        gold: FU.wire[6]
      }, FU.seq) : null
    }

    function gu(UU) {
      let {
        store: uU
      } = UU;
      const FU = Nu((0, EU.d)(uU, "tier"), 3500);
      return FU ? (0, yU.jsx)(nu, {
        tier: FU.wire[1],
        perk: FU.wire[2],
        icon: FU.wire[3]
      }, FU.seq) : null
    }

    function pu(UU) {
      let {
        victimName: uU,
        headshot: FU,
        killsThisLife: tU,
        gold: aU
      } = UU;
      const {
        t: gU
      } = (0, xU.C)(), pU = tu[Math.min(tU, tu.length - 1)];
      return (0, yU.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [pU && (0, yU.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: gU(pU)
        }), (0, yU.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, yU.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: gU("cubeWarfareHud:eliminated")
          }), (0, yU.jsx)("span", {
            className: "CubeWarfareKillName",
            children: uU
          })]
        }), (0, yU.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [aU > 0 && (0, yU.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${aU}`, (0, yU.jsx)(WU.c, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), FU && (0, yU.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, yU.jsx)(WU.c, {
              name: "crosshairs"
            }), gU("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function nu(UU) {
      let {
        tier: uU,
        perk: FU,
        icon: tU
      } = UU;
      const {
        t: aU
      } = (0, xU.C)();
      return (0, yU.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, yU.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, yU.jsx)(WU.c, {
            name: tU || "crosshairs"
          })
        }), (0, yU.jsxs)("div", {
          children: [(0, yU.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: aU("cubeWarfareHud:tierReached", {
              tier: uU
            })
          }), (0, yU.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: FU ? aU("cubeWarfareHud:perkActive", {
              perk: FU
            }) : aU("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Nu(UU, uU) {
      return (0, Fu.d)(UU ? UU.at + uU : 0), UU && performance.now() - UU.at < uU ? UU : null
    }
    var du = FU(3888);

    function Au() {
      var UU, uU;
      const FU = null === (UU = (0, du.i)("currencyAmounts")) || void 0 === UU || null === (uU = UU.gold) || void 0 === uU ? void 0 : uU.amount,
        [aU, gU] = (0, tU.useState)(0),
        pU = (0, tU.useRef)(FU);
      return (0, tU.useEffect)((() => {
        void 0 !== FU && void 0 !== pU.current && FU > pU.current && gU((UU => UU + 1)), pU.current = FU
      }), [FU]), void 0 === FU ? null : (0, yU.jsx)(DU.g, {
        placement: "statBars",
        children: (0, yU.jsxs)("div", {
          className: oU()("CubeWarfareWallet SmallTextBold", {
            Bump: aU > 0
          }),
          children: [(0, yU.jsx)(WU.c, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), FU]
        }, aU)
      })
    }

    function ou(UU) {
      let {
        endsAt: uU
      } = UU;
      return 0 === uU ? null : (0, yU.jsx)(Ku, {
        endsAt: uU
      }, uU)
    }

    function Wu(UU) {
      let {
        endsAt: uU
      } = UU;
      return (0, Fu.d)(uU), uU <= performance.now() ? null : (0, yU.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Ku(UU) {
      let {
        endsAt: uU
      } = UU;
      const {
        t: FU
      } = (0, xU.C)(), [aU] = (0, tU.useState)((() => Math.max(0, uU - performance.now())));
      return (0, Fu.d)(uU), uU <= performance.now() ? null : (0, yU.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, yU.jsx)(WU.c, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, yU.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [FU("cubeWarfareHud:spawnProtected"), (0, yU.jsx)("small", {
            children: FU("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, yU.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${aU}ms`
          }
        })]
      })
    }
    var xu = FU(42707),
      Lu = FU(2365);
    const eu = UU => {
      var uU;
      const FU = null === (uU = UU.attributes.customAttributes) || void 0 === uU ? void 0 : uU.shotsLeft;
      return "number" === typeof FU && UU.clipSize ? (0, yU.jsx)(bu, {
        item: UU,
        shotsLeft: FU,
        clipSize: UU.clipSize
      }) : null
    };

    function bu(UU) {
      let {
        item: uU,
        shotsLeft: FU,
        clipSize: aU
      } = UU;
      const {
        t: gU
      } = (0, xU.C)(), pU = function(UU, uU, FU) {
        const [aU, gU] = (0, tU.useState)(null), pU = (0, tU.useRef)(UU), nU = (0, tU.useRef)(0);
        return (0, RU.d)("middleScreenBarInitiate", (UU => {
          let {
            duration: FU
          } = UU;
          FU >= 400 && pU.current < uU && gU({
            key: ++nU.current,
            ms: FU
          })
        })), (0, RU.d)("middleScreenBarRemove", (() => {
          gU(null)
        })), (0, tU.useEffect)((() => {
          const uU = UU > pU.current;
          pU.current = UU, uU && gU(null)
        }), [UU]), (0, tU.useEffect)((() => {
          gU(null)
        }), [FU]), (0, tU.useEffect)((() => {
          if (!aU) return;
          const UU = window.setTimeout((() => {
            gU(null)
          }), aU.ms);
          return () => {
            window.clearTimeout(UU)
          }
        }), [aU]), aU
      }(FU, aU, uU.instance), nU = FU <= Math.ceil(.25 * aU);
      return (0, yU.jsx)(DU.g, {
        placement: "statBars",
        children: (0, yU.jsxs)("div", {
          className: oU()("CubeWarfareAmmo", {
            Low: nU,
            Reloading: null !== pU
          }),
          children: [null === pU && (0, yU.jsxs)(yU.Fragment, {
            children: [(0, yU.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: FU
            }), (0, yU.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${aU}`
            })]
          }), null !== pU && (0, yU.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [gU("cubeWarfareHud:reloading"), (0, yU.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${pU.ms}ms`
              }
            }, pU.key)]
          }), (0, yU.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, yU.jsx)(OU.e, {
              itemName: uU.name,
              amount: 0,
              gunTransform: "none"
            })
          }), nU && null === pU && (0, yU.jsx)(Lu.d, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function qu(UU) {
      let {
        store: uU
      } = UU;
      const FU = (0, EU.d)(uU, "hud"),
        aU = (0, EU.d)(uU, "leaderboard"),
        gU = (0, eU.p)();
      ! function(UU) {
        (0, tU.useEffect)((() => {
          const uU = (0, fU.r)({
              headshot: (uU, FU) => {
                var tU;
                const aU = performance.now(),
                  gU = UU.get("killfeed").findLast((UU => {
                    let {
                      at: tU,
                      wire: gU
                    } = UU;
                    return gU[0] === uU && gU[1] === FU && aU - tU < 3e3
                  }));
                return null !== (tU = null === gU || void 0 === gU ? void 0 : gU.wire[3]) && void 0 !== tU && tU
              },
              streakLabel: UU => `\xd7${UU}`
            }),
            FU = (0, fU.n)(eu);
          return () => {
            uU(), FU()
          }
        }), [UU])
      }(uU);
      const pU = FU.wire;
      if (!pU || "match" !== pU[1] || gU) return null;
      const nU = !pU[7];
      return (0, yU.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, yU.jsx)(HU, {
          wire: pU,
          endsAt: FU.endsAt,
          leaderboard: aU
        }), nU && (0, yU.jsxs)(yU.Fragment, {
          children: [(0, yU.jsx)(Uu, {
            wire: pU
          }), (0, yU.jsx)(Cu, {
            store: uU,
            protectionEndsAt: FU.spawnProtectionEndsAt
          }), (0, yU.jsx)(Au, {}), (0, yU.jsx)(Wu, {
            endsAt: FU.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Cu(UU) {
      let {
        store: uU,
        protectionEndsAt: FU
      } = UU;
      const {
        isTouchScreen: tU
      } = (0, XU.m)(["isTouchScreen"]), aU = (0, RU.h)("aimingOverlay", "none"), gU = (0, yU.jsx)(ou, {
        endsAt: FU
      }), pU = (0, yU.jsx)(gu, {
        store: uU
      }), nU = (0, yU.jsx)(au, {
        store: uU
      });
      if (!tU) return (0, yU.jsxs)(xu.c, {
        place: "OverHotbar",
        children: [gU, pU, nU]
      });
      const NU = "sniper" === aU;
      return (0, yU.jsxs)(yU.Fragment, {
        children: [(0, yU.jsxs)(xu.c, {
          place: "AboveCrosshair",
          hidden: NU,
          children: [gU, nU]
        }), (0, yU.jsx)(xu.c, {
          place: "BelowCrosshair",
          hidden: NU,
          children: pU
        })]
      })
    }
    var vu = FU(42723),
      iu = FU(371),
      su = FU(1796),
      Gu = FU(42730),
      Pu = FU(42720);

    function hu(UU) {
      var uU;
      let {
        store: FU,
        variation: tU,
        state: aU
      } = UU;
      const {
        t: gU
      } = (0, xU.C)(), pU = (0, EU.d)(FU, "death"), nU = (0, EU.d)(FU, "leaderboard"), NU = (0, eU.t)(), dU = (0, Pu.d)(pU, aU.alive), [, AU, oU, KU, LU, bU, vU, iU, sU] = null !== dU && void 0 !== dU ? dU : [], GU = "player" === AU && "" !== oU, PU = null === (uU = nU.find((UU => UU[0] === oU))) || void 0 === uU ? void 0 : uU[2];
      return (0, yU.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": GU && PU ? CU(PU, tU) : void 0
        },
        children: [(0, yU.jsx)(Gu.c, {
          killerId: GU && null !== oU && void 0 !== oU ? oU : null,
          eyebrow: GU && gU(`${qU}killedBy`),
          title: GU ? NU(null !== KU && void 0 !== KU ? KU : "") : gU(Eu(AU)),
          detail: LU && (0, yU.jsxs)(yU.Fragment, {
            children: [(0, yU.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, yU.jsx)(OU.e, {
                itemName: LU,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, yU.jsx)("span", {
              children: LU
            }), bU && (0, yU.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, yU.jsx)(WU.c, {
                name: "crosshairs"
              }), " ", gU(`${qU}headshot`)]
            })]
          }),
          state: aU
        }), dU && (0, yU.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, yU.jsx)(eU.j, {
            value: String(vU),
            label: gU(`${qU}killsThisLife`)
          }), (0, yU.jsx)(eU.j, {
            icon: (0, yU.jsx)(WU.c, {
              name: "crosshairs"
            }),
            value: String(iU),
            label: gU(`${qU}streakPoints`)
          }), (0, yU.jsx)(eU.j, {
            icon: (0, yU.jsx)(WU.c, {
              name: "coins"
            }),
            value: `+${sU}`,
            label: gU(`${qU}goldEarned`),
            gold: !0
          })]
        }), (0, yU.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, yU.jsx)(su.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              XU.d.set({
                openEverythingMenuName: iu.q.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, yU.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [gU(`${qU}changeLoadout`), (0, yU.jsx)(Lu.d, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, yU.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: aU.status
          })]
        })]
      })
    }

    function Eu(UU) {
      switch (UU) {
        case "self":
          return `${qU}diedSelf`;
        case "void":
          return `${qU}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var yu = FU(2453);
    const cu = [1, 0, 2],
      zu = [`${qU}place1`, `${qU}place2`, `${qU}place3`],
      Ju = [`${qU}place1Short`, `${qU}place2Short`, `${qU}place3Short`],
      Su = {
        streak: `${qU}reasonTimeUp_streak`,
        diamonds: `${qU}reasonTimeUp_diamonds`,
        kills: `${qU}reasonTimeUp_kills`
      },
      Zu = {
        streak: null,
        diamonds: `${qU}reasonTarget_diamonds`,
        kills: `${qU}reasonTarget_kills`
      };

    function ju(UU) {
      let {
        store: uU
      } = UU;
      const FU = (0, EU.d)(uU, "roundEnd"),
        tU = (0, EU.d)(uU, "hud").wire,
        aU = (0, yu.h)("localPlayerAlive"),
        gU = (0, KU.j)(FU.lobbyAt),
        pU = (0, eU.p)();
      return "roundEnd" !== FU.wire[0] || !tU || !aU || gU <= 0 || pU ? null : (0, yU.jsx)(Qu, {
        wire: FU.wire,
        hud: tU,
        lobbyAt: FU.lobbyAt,
        secondsLeft: gU
      }, FU.lobbyAt)
    }
    const Qu = (0, tU.memo)((function(UU) {
      let {
        wire: uU,
        hud: FU,
        lobbyAt: aU,
        secondsLeft: gU
      } = UU;
      const {
        t: pU
      } = (0, xU.C)(), [nU] = (0, tU.useState)((() => Math.max(0, aU - performance.now()))), NU = (0, eU.t)(), [, dU, AU, KU, , LU, bU, CU, sU, GU, , PU, EU, cU, zU, JU, SU, ZU] = uU, [, , jU, QU, , rU, IU, kU] = FU, BU = "tdm" === jU, MU = UU => UU === IU ? pU(`${qU}teamYours`, {
        team: pU(iU[UU])
      }) : pU(iU[UU]);
      return (0, yU.jsxs)("div", {
        className: oU()("ShootingResults", "win" === dU ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${ZU}ms`,
          "--lobbyElapsedMs": `${Math.max(0,ZU-nU)}ms`
        },
        children: [(0, yU.jsx)(eU.g, {
          children: ru(pU, uU, BU, kU, NU)
        }), (0, yU.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [BU && (0, yU.jsxs)(yU.Fragment, {
            children: [(0, yU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: MU("Red")
            }), (0, yU.jsx)("b", {
              style: vU("Red", "tdm"),
              children: CU
            }), (0, yU.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, yU.jsx)("b", {
              style: vU("Blue", "tdm"),
              children: sU
            }), (0, yU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: MU("Blue")
            })]
          }), !BU && ("win" === dU || "" !== LU) && (0, yU.jsxs)(yU.Fragment, {
            children: [(0, yU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === dU ? pU(`${qU}youWonWith`) : pU(`${qU}playerWonWith`, {
                name: NU(LU)
              })
            }), (0, yU.jsx)("b", {
              style: vU(KU, "ffa"),
              children: GU
            })]
          })]
        }), (0, yU.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Iu(pU, bU, BU, hU(QU), rU)
        }), PU.length > 0 && (0, yU.jsx)("div", {
          className: "ShootingResultsPodium",
          children: cu.filter((UU => UU < PU.length)).map((UU => (0, yU.jsx)(ku, {
            entry: PU[UU],
            place: UU,
            mvp: PU[UU][0] === EU,
            tdm: BU
          }, UU)))
        }), !kU && (0, yU.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, yU.jsx)(eU.j, {
            value: String(cU),
            label: pU(`${qU}kills`)
          }), (0, yU.jsx)(eU.j, {
            value: String(zU),
            label: pU(`${qU}deaths`)
          }), (0, yU.jsx)(eU.j, {
            icon: (0, yU.jsx)(WU.c, {
              name: "crosshairs"
            }),
            value: String(JU),
            label: pU(`${qU}bestStreak`)
          }), (0, yU.jsx)(eU.j, {
            icon: (0, yU.jsx)(WU.c, {
              name: "coins"
            }),
            value: `+${SU}`,
            label: pU(`${qU}goldEarned`),
            gold: !0
          })]
        }), (0, yU.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, yU.jsx)("span", {
            children: pU(`${qU}backToLobby`, {
              seconds: String(gU)
            })
          }), (0, yU.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, yU.jsx)("i", {})
          })]
        })]
      })
    }));

    function ru(UU, uU, FU, tU, aU) {
      const [, gU, pU, nU, , NU] = uU;
      return tU && FU ? UU(`${qU}teamWins`, {
        team: GU(nU) ? UU(iU[nU]) : nU
      }) : tU ? "" === NU ? UU(`${qU}matchOver`) : UU(`${qU}playerWins`, {
        name: aU(NU)
      }) : "win" === gU ? UU(`${qU}victory`) : FU || 0 === pU ? UU(`${qU}defeat`) : pU <= zu.length ? UU(zu[pU - 1]) : UU(`${qU}placeNth`, {
        place: String(pU)
      })
    }

    function Iu(UU, uU, FU, tU, aU) {
      switch (uU) {
        case "timeUp":
          return UU(Su[tU]);
        case "target": {
          const uU = Zu[tU];
          return uU && aU > 0 ? UU(uU, {
            target: String(aU)
          }) : UU(`${qU}reasonTarget`)
        }
        case "lastTeam":
          return UU(FU ? `${qU}reasonLastTeam` : `${qU}reasonLastPlayer`)
      }
    }

    function ku(UU) {
      let {
        entry: uU,
        place: FU,
        mvp: tU,
        tdm: aU
      } = UU;
      const {
        t: gU
      } = (0, xU.C)(), pU = (0, eU.t)(), [nU, NU, dU, AU, KU] = uU, LU = (0, eU.l)();
      return (0, yU.jsxs)("div", {
        className: oU()("ShootingPodiumCard", `Place${FU+1}`, {
          Mvp: tU,
          Mine: nU === LU,
          Team: aU
        }),
        style: aU ? vU(dU, "tdm") : void 0,
        children: [tU && (0, yU.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, yU.jsx)(WU.c, {
            name: "crown"
          })
        }), (0, yU.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, yU.jsx)(eU.d, {
            playerId: nU
          })
        }), (0, yU.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [gU(Ju[FU]), tU && ` \xb7 ${gU(`${qU}mvp`)}`]
        }), (0, yU.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: pU(NU)
        }), (0, yU.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: gU(`${qU}podiumStats`, {
            kills: String(AU),
            score: String(KU)
          })
        })]
      })
    }

    function Bu(UU) {
      var uU, FU;
      let {
        store: aU,
        variation: gU
      } = UU;
      const nU = "lobby" !== (null !== (uU = null === (FU = (0, EU.d)(aU, "hud").wire) || void 0 === FU ? void 0 : FU[1]) && void 0 !== uU ? uU : "lobby");
      return (0, vu.d)(nU), (0, tU.useEffect)((() => (0, pU.K)((UU => (0, yU.jsx)(hu, {
        store: aU,
        variation: gU,
        state: UU
      })))), [aU, gU]), (0, yU.jsx)(ju, {
        store: aU
      })
    }

    function Mu(UU) {
      return (0, yU.jsxs)(yU.Fragment, {
        children: [(0, yU.jsx)(qu, {
          ...UU
        }), (0, yU.jsx)(Bu, {
          ...UU
        }), (0, yU.jsx)(BU, {
          ...UU
        })]
      })
    }
    const Xu = "CubeWarfareUi",
      Ru = "CubeWarfareFfa",
      fu = function(UU, uU, FU, gU) {
        let {
          localPlayerId: AU
        } = gU;
        const oU = new QU,
          WU = "tdm" === FU ? "tdm" : "ffa";
        let KU = null,
          xU = null,
          LU = null;
        return {
          onCreate: UU => {
            document.body.classList.add(Xu), document.body.classList.toggle(Ru, "ffa" === WU), xU = new NU.d(UU, AU), LU = (0, dU.h)(UU), KU = (0, pU.O)((0, tU.createElement)(tU.Fragment, null, (0, tU.createElement)(nU.e, {
              controller: xU
            }), (0, tU.createElement)(Mu, {
              store: oU,
              votes: LU,
              variation: WU
            })), {
              content: (0, tU.createElement)(JU, {
                store: oU,
                variation: WU
              })
            })
          },
          onClose: () => {
            var UU, uU, FU;
            document.body.classList.remove(Xu, Ru), null === (UU = KU) || void 0 === UU || UU(), KU = null, null === (uU = xU) || void 0 === uU || uU.dispose(), xU = null, null === (FU = LU) || void 0 === FU || FU.dispose(), LU = null
          },
          onAfterRender: (UU, uU) => {
            var FU;
            null === (FU = xU) || void 0 === FU || FU.frame(uU.cameraHeading)
          },
          onReceivedMessageFromServer: (UU, uU) => {
            if (oU.ro(UU, uU), UU === aU) {
              var FU;
              const UU = oU.get("lobby").wire;
              null === (FU = LU) || void 0 === FU || FU.onCards("lobby" === UU[0] ? UU[9] : [])
            }
          }
        }
      }
  },
  42707: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(39947),
      pU = FU(1548);

    function nU(UU) {
      let {
        place: uU,
        hidden: FU = !1,
        children: tU
      } = UU;
      return "OverHotbar" !== uU ? (0, pU.jsx)("div", {
        className: aU()("ClientGameCentreSlot", uU, {
          Hidden: FU
        }),
        children: tU
      }) : (0, pU.jsx)(gU.g, {
        children: (0, pU.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, pU.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: tU
          })
        })
      })
    }
  },
  42934: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(55),
      aU = FU(1548);
    const gU = (0, tU.memo)((function(UU) {
      let {
        controller: uU
      } = UU;
      return (0, aU.jsxs)("div", {
        className: "DamageFeedback",
        ref: uU.bindElement,
        children: [(0, aU.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, aU.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, aU.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42930: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU
    });
    var tU = FU(25);
    const aU = "DamageFeedbackArcsShown",
      gU = .45,
      pU = .2;
    class nU {
      constructor(UU, uU) {
        let {
          arcs: FU = !0,
          edgeGlow: aU = !0,
          lowHealthShade: gU = !0,
          enabled: pU = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = UU, this.localPlayerId = uU, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.pu = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = UU => {
          var uU, FU;
          this.clearHits(), this.root = UU, this.lowLayer = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== uU ? uU : null, this.arcLayer = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackArcs")) && void 0 !== FU ? FU : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: FU,
          edgeGlow: aU,
          lowHealthShade: gU
        }, this.enabled = pU, this.token = tU.h.subscribe("damagedByOtherPlayer", (UU => {
          let {
            direction: uU,
            au: FU
          } = UU;
          this.onHurt(uU, FU)
        })), this.syncHealth(), this.showCustomDamage()
      }
      QG(UU) {
        UU !== this.enabled && (this.enabled = UU, this.showCustomDamage(), UU || this.clearHits(), this.showRoot())
      }
      frame(UU) {
        this.syncHealth(), this.cameraHeading = UU;
        for (const uU of this.arcs) this.drawArcAngle(uU)
      }
      dispose() {
        tU.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(aU)
      }
      showCustomDamage() {
        document.body.classList.toggle(aU, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const UU = this.api.getClientOption(this.localPlayerId, "_health"),
          uU = this.api.getClientOption(this.localPlayerId, "_shield"),
          FU = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(UU, this.readHealth) && Object.is(uU, this.readShield) && Object.is(FU, this.readMaxHealth)) return;
        if (this.readHealth = UU, this.readShield = uU, this.readMaxHealth = FU, null === UU || void 0 === UU || !FU) return this.lastHealthPool = null, this.maxHealth = null, this.pu = 1, this.dead = !1, void this.drawLow();
        const tU = UU + (null !== uU && void 0 !== uU ? uU : 0);
        if (null !== this.lastHealthPool && tU < this.lastHealthPool) {
          const UU = performance.now(),
            uU = (this.lastHealthPool - tU) / FU;
          this.lastDrop = UU - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + uU,
            at: this.lastDrop.at
          } : {
            frac: uU,
            at: UU
          }
        }
        this.dead = UU <= 0, this.dead && this.clearHits(), this.lastHealthPool = tU, this.maxHealth = FU, this.pu = UU > 0 ? UU / FU : 1, this.drawLow()
      }
      onHurt(UU, uU) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const FU = Math.min(1, this.takeDamageFrac(uU) / .3);
        null !== UU && this.parts.arcs && this.showArc(UU, FU), this.parts.edgeGlow && this.flashEdge(null === UU ? null : UU - this.cameraHeading, .4 + .6 * FU)
      }
      takeDamageFrac(UU) {
        if (void 0 !== UU && this.maxHealth) return UU / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: uU
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, uU
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const UU = dU((gU - this.pu) / .25),
          uU = dU((pU - this.pu) / .15000000000000002),
          FU = this.pu < gU;
        this.lowLayer.classList.toggle("Active", FU), this.lowLayer.classList.toggle("Critical", this.pu < pU), this.lowLayer.style.opacity = String(FU ? .55 + .3 * UU + .15 * uU : 0)
      }
      showArc(UU, uU) {
        var FU, tU;
        if (!this.arcLayer) return;
        let aU = this.arcs.find((uU => NU(uU.direction, UU) < .6));
        if (!aU) {
          const uU = document.createElement("div");
          uU.className = "DamageFeedbackArc", uU.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(uU), aU = {
            element: uU,
            direction: UU,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(aU)
        }
        aU.direction = UU, this.drawArcAngle(aU);
        const gU = aU.fade ? Number(getComputedStyle(aU.element).opacity) : 0;
        null === (FU = aU.fade) || void 0 === FU || FU.cancel(), null === (tU = aU.pop) || void 0 === tU || tU.cancel(), aU.element.style.opacity = "1";
        const pU = aU.element.animate([{
          opacity: gU
        }, {
          opacity: 1
        }], 144);
        aU.fade = pU, aU.pop = aU.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * uU
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const nU = aU;
        pU.onfinish = () => {
          if (nU.fade !== pU) return;
          const UU = nU.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          UU.startTime = pU.startTime, nU.fade = UU, UU.onfinish = () => {
            nU.fade === UU && (nU.element.remove(), AU(this.arcs, nU))
          }
        }
      }
      drawArcAngle(UU) {
        const uU = UU.direction - this.cameraHeading;
        (null === UU.drawnAngle || Math.abs(uU - UU.drawnAngle) > .005) && (UU.drawnAngle = uU, UU.element.style.rotate = `${uU}rad`)
      }
      flashEdge(UU, uU) {
        var FU, tU, aU;
        if (!this.root) return;
        let gU = this.flashes.find((uU => null === uU.angle || null === UU ? uU.angle === UU : NU(uU.angle, UU) < .5));
        if (!gU) {
          const uU = document.createElement("div");
          uU.className = "DamageFeedbackFlash";
          const FU = uU.appendChild(document.createElement("div"));
          FU.className = "DamageFeedbackFlashGlow", this.root.insertBefore(uU, this.arcLayer), gU = {
            element: uU,
            glow: FU,
            angle: UU,
            level: 0,
            animation: null
          }, this.flashes.push(gU)
        }
        const pU = null === (FU = gU.animation) || void 0 === FU || null === (tU = FU.effect) || void 0 === tU ? void 0 : tU.getComputedTiming().progress,
          nU = null === pU || void 0 === pU ? 0 : gU.level * (1 - pU);
        gU.level = Math.min(1, Math.max(uU, nU + .6 * uU)), gU.angle = UU;
        const {
          x: dU,
          y: oU,
          rx: WU,
          ry: KU
        } = function(UU, uU) {
          const FU = window.innerWidth,
            tU = window.innerHeight;
          if (null === UU) return {
            x: FU / 2,
            y: tU / 2,
            rx: 0,
            ry: 0
          };
          const aU = Math.sin(UU),
            gU = -Math.cos(UU),
            pU = FU / 2 / Math.max(1e-6, Math.abs(aU)),
            nU = tU / 2 / Math.max(1e-6, Math.abs(gU)),
            NU = Math.min(pU, nU),
            dU = Math.round(FU / 2 + aU * NU),
            AU = Math.round(tU / 2 + gU * NU),
            oU = tU / 100 * (.85 + .25 * uU),
            WU = pU <= nU,
            KU = Math.round((WU ? 30 : 74) * oU),
            xU = Math.round((WU ? 58 : 26) * oU);
          return {
            x: dU,
            y: AU,
            rx: KU,
            ry: xU
          }
        }(UU, gU.level), {
          style: xU
        } = gU.glow;
        gU.glow.classList.toggle("Everywhere", null === UU), xU.setProperty("--glowX", `${dU}px`), xU.setProperty("--glowY", `${oU}px`), xU.setProperty("--glowRx", `${WU}px`), xU.setProperty("--glowRy", `${KU}px`), gU.element.style.transformOrigin = `${dU}px ${oU}px`, null === (aU = gU.animation) || void 0 === aU || aU.cancel();
        const LU = gU.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: gU.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * gU.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * gU.level
        });
        gU.animation = LU;
        const eU = gU;
        LU.onfinish = () => {
          eU.animation === LU && (eU.element.remove(), AU(this.flashes, eU))
        }
      }
      clearHits() {
        for (const tU of this.arcs) {
          var UU, uU;
          null === (UU = tU.fade) || void 0 === UU || UU.cancel(), tU.fade = null, null === (uU = tU.pop) || void 0 === uU || uU.cancel(), tU.element.remove()
        }
        this.arcs.length = 0;
        for (const tU of this.flashes) {
          var FU;
          null === (FU = tU.animation) || void 0 === FU || FU.cancel(), tU.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function NU(UU, uU) {
      return Math.abs(Math.atan2(Math.sin(UU - uU), Math.cos(UU - uU)))
    }

    function dU(UU) {
      return Math.max(0, Math.min(1, UU))
    }

    function AU(UU, uU) {
      const FU = UU.indexOf(uU); - 1 !== FU && UU.splice(FU, 1)
    }
  },
  42687: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(2453),
      aU = FU(42668),
      gU = FU(1548);

    function pU(UU) {
      let {
        status: uU,
        cards: FU
      } = UU;
      const pU = (0, tU.h)("localPlayerAlive");
      return (0, aU.p)() ? null : (0, gU.jsxs)(gU.Fragment, {
        children: [uU, pU && FU]
      })
    }
  },
  42691: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => LU,
      e: () => bU,
      f: () => KU,
      i: () => eU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1712),
      nU = FU(36932),
      NU = FU(39982),
      dU = FU(22),
      AU = FU(1424),
      oU = FU(1548);
    const WU = 10;

    function KU(UU) {
      let {
        waiting: uU,
        startsAt: FU,
        children: aU
      } = UU;
      const [gU, pU] = (0, tU.useState)(null), [NU, dU] = (0, tU.useState)(null), AU = (0, nU.l)(gU, NU);
      return (0, oU.jsx)("div", {
        ref: dU,
        className: "LobbyStatusContainer",
        style: null === AU ? void 0 : {
          top: AU
        },
        children: (0, oU.jsxs)("div", {
          ref: pU,
          className: "LobbyStatus",
          children: [(0, oU.jsx)(xU, {
            waiting: uU,
            startsAt: FU
          }), void 0 !== aU && (0, oU.jsx)("div", {
            className: "LobbyStatusRow",
            children: aU
          })]
        })
      })
    }

    function xU(UU) {
      let {
        waiting: uU,
        startsAt: FU
      } = UU;
      const {
        t: tU
      } = (0, AU.C)(), aU = (0, NU.j)(uU ? 0 : FU);
      return (0, oU.jsxs)("div", {
        className: "LobbyCountdown",
        children: [uU && (0, oU.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: tU("clientGameLobby:waiting")
        }), !uU && (0, oU.jsxs)(oU.Fragment, {
          children: [(0, oU.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: tU("clientGameLobby:startingIn")
          }), (0, oU.jsx)("span", {
            className: gU()("LobbyCountdownTime", {
              Soon: aU < WU
            }),
            children: (0, NU.d)(aU)
          })]
        })]
      })
    }

    function LU(UU) {
      let {
        count: uU,
        cap: FU,
        mine: tU,
        style: aU,
        label: pU,
        className: nU,
        title: NU
      } = UU;
      const {
        t: dU
      } = (0, AU.C)();
      return (0, oU.jsxs)("span", {
        className: gU()("LobbyPad", nU, {
          Mine: tU,
          Full: uU >= FU
        }),
        style: aU,
        title: NU,
        children: [pU, (0, oU.jsx)("span", {
          className: "LobbyPadCount",
          children: dU("clientGameLobby:teamCount", {
            count: uU,
            cap: FU
          })
        })]
      })
    }

    function eU(UU) {
      let {
        onPad: uU
      } = UU;
      const {
        t: FU
      } = (0, AU.C)(), {
        isTouchScreen: tU
      } = (0, dU.m)(["isTouchScreen"]);
      return (0, oU.jsx)("span", {
        className: "LobbyTeamHint",
        children: FU(tU ? "clientGameLobby:teamHintTouch" : uU ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function bU(UU) {
      let {
        count: uU,
        max: FU
      } = UU;
      const {
        t: tU
      } = (0, AU.C)();
      return (0, oU.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, oU.jsx)(pU.c, {
          name: "user-group"
        }), tU("clientGameLobby:players", {
          count: uU,
          max: FU
        })]
      })
    }
  },
  42654: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      h: () => NU
    });
    var tU = FU(42657),
      aU = FU(41801),
      gU = FU(25);
    const pU = "clientGame:mapVote";
    class nU {
      constructor(UU, uU) {
        this.ao = UU, this.api = uU, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = UU => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: UU
          }), this.flush()
        }, this.setHidden = UU => {
          this.set({
            ...this.view,
            hidden: UU
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(UU) {
        const uU = UU.map((UU => UU[0])).join("\n");
        if (uU !== this.cardsKey) return this.cardsKey = uU, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const FU = this.view.pending;
        if (null === FU) return;
        const tU = UU.find((UU => UU[0] === FU));
        (!tU || tU[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const UU = this.view.pending;
        this.unsent && null !== UU && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(tU.c, {
          lobbyMapKey: UU
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== UU || this.set({
            ...this.view,
            pending: null
          })
        }), aU.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(UU) {
        this.view = UU, this.ao(UU)
      }
    }

    function NU(UU) {
      return new nU((UU => {
        gU.h.ao(pU, UU, !0)
      }), UU)
    }
  },
  42699: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => rU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(42657),
      nU = FU(39947),
      NU = FU(1712),
      dU = FU(36751),
      AU = FU(2489),
      oU = FU(2473),
      WU = FU(6513),
      KU = FU(3763),
      xU = FU(2365),
      LU = FU(6053),
      eU = FU(4199),
      bU = FU(1789),
      qU = FU(1565),
      CU = FU(1576),
      vU = FU(22),
      iU = FU(2453),
      sU = FU(1424),
      GU = FU(1828),
      PU = FU(42654),
      hU = FU(2549);
    const EU = 4,
      yU = 1e3,
      cU = [".LobbyStatus"],
      zU = [...cU, ".ChatIconWrapper", ".ChatInputWrapper"],
      JU = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".HotBarContainer.Touch .TouchInventoryKey", ".ControlsTutorialDiv"];
    var SU = FU(1548);
    const ZU = "mapVoteStrip",
      jU = 8;

    function QU() {
      const UU = (0, qU.s)();
      return 1 === UU.length && UU[0] === ZU && ((0, qU.w)(ZU), !0)
    }

    function rU(UU) {
      var uU, FU, aU, WU, KU;
      let {
        maps: qU,
        myVoteWeight: iU,
        votes: jU,
        imageDir: rU,
        mutationLabel: kU,
        className: BU
      } = UU;
      const {
        t: MU
      } = (0, sU.C)(), XU = iU > 1, RU = (0, AU.e)(), fU = !XU && RU, [lU, OU] = (0, tU.useState)(null), TU = (0, bU.h)(PU.e, jU.getView()), {
        isTouchScreen: HU,
        openInGameMenuName: mU,
        openEverythingMenuName: wU,
        loadingOverlayVisible: YU
      } = (0, vU.m)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), VU = function(UU, uU) {
        const [FU, aU] = (0, tU.useState)(null);
        return (0, tU.useLayoutEffect)((() => {
          if (!UU) return;
          const FU = () => {
            const FU = UU.getBoundingClientRect(),
              tU = UU => [...document.querySelectorAll(UU.join(","))].flatMap((UU => {
                const uU = UU.getBoundingClientRect(),
                  tU = (uU.left + uU.right) / 2;
                return uU.width > 0 && uU.height > 0 && tU > FU.left && tU < FU.right && (0, hU.d)(UU) ? [uU] : []
              })),
              gU = uU && matchMedia("(orientation: portrait)").matches;
            let pU = 0;
            for (const UU of tU(gU ? zU : cU)) pU = Math.max(pU, UU.bottom);
            let nU = gU ? window.innerHeight / 2 : window.innerHeight;
            for (const UU of tU(JU)) nU = Math.min(nU, UU.top);
            const NU = {
              top: pU + EU,
              bottom: Math.max(pU + EU, nU - EU)
            };
            aU((UU => (null === UU || void 0 === UU ? void 0 : UU.top) === NU.top && UU.bottom === NU.bottom ? UU : NU))
          };
          FU();
          const tU = setInterval(FU, yU);
          return window.addEventListener("resize", FU), () => {
            clearInterval(tU), window.removeEventListener("resize", FU)
          }
        }), [UU, uU]), FU
      }(lU, HU), DU = null !== mU || null !== wU, Uu = (0, eU.b)(), uu = !HU && !TU.hidden && !DU && !Uu;
      (0, LU.d)(!0, uu, ZU, !0);
      const Fu = uu && !YU;
      (0, tU.useEffect)((() => {
        if (!Fu) return;
        const UU = UU => {
          var uU;
          UU.isTrusted && "mouse" === UU.pointerType && UU.target === (null === (uU = (0, CU.O)().gameRender()) || void 0 === uU ? void 0 : uU.canvas) && QU() && jU.setHidden(!0)
        };
        return window.addEventListener("pointerdown", UU, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", UU, {
            capture: !0
          })
        }
      }), [Fu, jU]);
      const tu = fU && !YU;
      (0, tU.useEffect)((() => {
        tu && (0, oU.f)()
      }), [tu]);
      const au = null !== (uU = null !== (FU = TU.pending) && void 0 !== FU ? FU : null === (aU = qU.find((UU => UU[6]))) || void 0 === aU ? void 0 : aU[0]) && void 0 !== uU ? uU : null,
        gu = null !== (WU = null === (KU = qU.find((UU => UU[0] === au))) || void 0 === KU ? void 0 : KU[1]) && void 0 !== WU ? WU : null;
      return YU ? null : TU.hidden ? (0, SU.jsx)(nU.g, {
        children: (0, SU.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, GU.d)((() => {
            jU.setHidden(!1)
          }), "pointerup"),
          children: [(0, SU.jsx)("span", {
            className: "MapVoteChipLabel",
            children: MU("clientGameLobby:mapVote")
          }), (0, SU.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== gu && void 0 !== gu ? gu : MU("clientGameLobby:notVoted")
          }), !HU && (0, SU.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [MU("clientGameLobby:voteInShop"), (0, SU.jsx)(xU.d, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, SU.jsx)(NU.c, {
            name: "angle-up"
          })]
        })
      }) : (0, SU.jsx)("div", {
        className: gU()("MapVoteOverlay", {
          Touch: HU
        }),
        style: null === VU ? void 0 : {
          top: VU.top,
          height: VU.bottom - VU.top
        },
        children: (0, SU.jsxs)("div", {
          ref: OU,
          className: gU()("MapVoteStrip", BU, {
            Touch: HU
          }),
          children: [(0, SU.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, SU.jsx)("span", {
              className: "MapVoteTitle",
              children: MU("clientGameLobby:voteTitle")
            }), (0, SU.jsx)("span", {
              className: "MapVoteHint",
              children: MU("clientGameLobby:voteHint")
            }), (0, SU.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, GU.d)((() => {
                jU.setHidden(!0)
              }), "pointerup"),
              children: [MU("clientGameLobby:hide"), (0, SU.jsx)(NU.c, {
                name: "angle-down"
              })]
            })]
          }), XU && (0, SU.jsx)("div", {
            className: "MapVoteHyperLine",
            children: MU("hyperMapVote:yourVoteCounts")
          }), (0, SU.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": qU.length
            },
            children: [qU.map(((UU, uU) => (0, SU.jsx)(IU, {
              map: UU,
              chance: (0, pU.d)(qU, uU),
              mine: au === UU[0],
              onVote: UU => {
                jU.vote(UU), QU()
              },
              showHeads: !HU,
              imageDir: rU,
              mutationLabel: kU(UU[3])
            }, UU[0]))), fU && (0, SU.jsx)(dU.d, {
              title: MU("hyperMapVote:popupTitle"),
              buttonText: MU("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, oU.d)()
              }
            })]
          })]
        })
      })
    }

    function IU(UU) {
      let {
        map: uU,
        chance: FU,
        mine: aU,
        onVote: pU,
        showHeads: nU,
        imageDir: dU,
        mutationLabel: AU
      } = UU;
      const {
        t: oU
      } = (0, sU.C)(), [KU, xU, LU, , eU, , , bU, qU] = uU, [CU, vU] = (0, tU.useState)(!1);
      return (0, SU.jsxs)("button", {
        type: "button",
        className: gU()("MapVoteCard", {
          Mine: aU
        }),
        "aria-pressed": aU,
        ...(0, GU.d)((() => {
          aU || pU(KU)
        }), "pointerup"),
        children: [(0, SU.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== qU && (0, SU.jsx)(WU.b, {
            game: {
              schematicId: qU
            }
          }), null === qU && !CU && (0, SU.jsx)("img", {
            alt: "",
            src: `/textures/games/${dU}/${LU}`,
            onError: () => {
              vU(!0)
            }
          }), eU && (0, SU.jsx)("span", {
            className: "MapVoteCardNew",
            children: oU("clientGameLobby:new")
          }), null !== AU && (0, SU.jsx)("span", {
            className: "MapVoteCardMutation",
            children: AU
          }), !aU && (0, SU.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: oU("clientGameLobby:vote")
          }), aU && (0, SU.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, SU.jsx)(NU.c, {
              name: "check"
            })
          })]
        }), (0, SU.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, SU.jsx)("span", {
            className: "MapVoteCardName",
            children: xU
          }), (0, SU.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [bU.length, (0, SU.jsx)(NU.c, {
              name: "user"
            })]
          })]
        }), (0, SU.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, SU.jsx)("i", {
            style: {
              width: `${FU}%`
            }
          })
        }), (0, SU.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [nU && (0, SU.jsx)(kU, {
            voters: bU
          }), (0, SU.jsx)("span", {
            className: "MapVoteCardChance",
            children: oU("clientGameLobby:chance", {
              percent: FU
            })
          })]
        })]
      })
    }

    function kU(UU) {
      let {
        voters: uU
      } = UU;
      const FU = (0, iU.h)("players");
      return (0, SU.jsx)("span", {
        className: "MapVoteCardHeads",
        children: uU.slice(0, jU).map((UU => {
          var uU;
          const tU = null === (uU = FU.byId[UU]) || void 0 === uU ? void 0 : uU.cosmetics;
          return tU && (0, SU.jsx)(KU.d, {
            cosmetics: tU
          }, UU)
        }))
      })
    }
  },
  42665: (UU, uU, FU) => {
    FU.d(uU, {
      j: () => WU,
      d: () => xU,
      g: () => KU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1712),
      pU = FU(1796),
      nU = FU(6043),
      NU = FU(6522),
      dU = FU(3919),
      AU = FU(42668),
      oU = FU(1548);

    function WU(UU) {
      let {
        titleId: uU,
        title: FU,
        meta: tU,
        leading: NU,
        className: AU,
        children: WU,
        footer: KU
      } = UU;
      return (0, oU.jsx)(nU.c, {
        close: dU.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, oU.jsxs)("section", {
          className: aU()("MatchBoard", AU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": uU,
          children: [(0, oU.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [NU, (0, oU.jsxs)("h2", {
              id: uU,
              className: "SmallTextBold",
              children: [(0, oU.jsx)(gU.c, {
                name: "list"
              }), FU]
            }), (0, oU.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: tU
            }), (0, oU.jsx)(pU.n, {
              className: "MatchBoardClose",
              onClick: dU.o
            })]
          }), (0, oU.jsx)("div", {
            className: "MatchBoardColumns",
            children: WU
          }), KU && (0, oU.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: KU
          })]
        })
      })
    }

    function KU(UU) {
      let {
        columns: uU,
        teamStyle: FU,
        rows: tU,
        getRowKey: gU,
        renderRow: pU,
        className: nU
      } = UU;
      return (0, oU.jsx)("div", {
        className: aU()("MatchBoardColumn", nU),
        style: FU,
        children: (0, oU.jsx)(NU.e, {
          className: aU()("MatchBoardTable", {
            Team: void 0 !== FU
          }),
          columns: uU,
          rows: tU,
          getRowKey: gU,
          renderRow: pU
        })
      })
    }

    function xU(UU) {
      let {
        playerId: uU,
        name: FU,
        mine: tU,
        dead: gU,
        values: pU,
        lead: nU,
        note: NU,
        style: dU
      } = UU;
      return (0, oU.jsxs)("tr", {
        className: aU()({
          Mine: tU,
          Dead: gU
        }),
        style: dU,
        children: [(0, oU.jsx)("td", {
          children: (0, oU.jsxs)("span", {
            className: "MatchBoardName",
            children: [nU, (0, oU.jsx)(AU.d, {
              playerId: uU
            }), (0, oU.jsx)("span", {
              className: "MatchBoardNameText",
              children: FU
            }), NU && (0, oU.jsx)("small", {
              className: "MatchBoardNote",
              children: NU
            })]
          })
        }), pU.map(((UU, uU) => (0, oU.jsx)("td", {
          children: UU
        }, uU)))]
      })
    }
  },
  42734: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => dU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1712),
      pU = FU(1548);
    const nU = 19,
      NU = 2 * Math.PI * nU;

    function dU(UU) {
      let {
        secondsLeft: uU,
        totalSeconds: FU,
        done: tU,
        className: dU
      } = UU;
      const AU = FU > 0 ? Math.min(1, uU / FU) : 0;
      return (0, pU.jsxs)("div", {
        className: aU()("MatchCountdownRing", dU),
        children: [(0, pU.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, pU.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: nU
          }), (0, pU.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: nU,
            strokeDasharray: NU,
            strokeDashoffset: NU * (1 - (tU ? 0 : AU))
          })]
        }), (0, pU.jsxs)("b", {
          className: "FullyFancyText",
          children: [tU && (0, pU.jsx)(gU.c, {
            name: "check"
          }), !tU && uU]
        })]
      })
    }
  },
  42730: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU
    });
    var tU = FU(1712),
      aU = FU(42734),
      gU = FU(42668),
      pU = FU(1548);

    function nU(UU) {
      let {
        killerId: uU,
        eyebrow: FU,
        title: nU,
        detail: NU,
        state: dU
      } = UU;
      return (0, pU.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== uU && (0, pU.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, pU.jsx)(gU.d, {
            playerId: uU
          })
        }), null === uU && (0, pU.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, pU.jsx)(tU.c, {
            name: "skull"
          })
        }), (0, pU.jsxs)("div", {
          className: "MatchDeathWho",
          children: [FU && (0, pU.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: FU
          }), (0, pU.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: nU
          }), NU && (0, pU.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: NU
          })]
        }), (0, pU.jsx)(aU.b, {
          secondsLeft: dU.secondsLeft,
          totalSeconds: dU.totalSeconds,
          done: dU.alive || dU.secondsLeft <= 0
        })]
      })
    }
  },
  42668: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => oU,
      g: () => LU,
      j: () => xU,
      l: () => WU,
      p: () => KU,
      t: () => AU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(2453),
      nU = FU(3763),
      NU = FU(1512),
      dU = FU(1548);

    function AU() {
      const UU = (0, pU.h)("hiddenPlayerNames");
      return (0, tU.useCallback)((uU => "" === uU ? "" : (0, NU.g)(uU, UU)), [UU])
    }

    function oU(UU) {
      var uU;
      let {
        playerId: FU
      } = UU;
      const tU = null === (uU = (0, pU.h)("players").byId[FU]) || void 0 === uU ? void 0 : uU.cosmetics;
      return (0, dU.jsx)(nU.d, {
        cosmetics: null !== tU && void 0 !== tU ? tU : {}
      })
    }

    function WU() {
      return (0, pU.g)("players", (UU => UU.localId))
    }

    function KU() {
      return (0, pU.g)("connectedGame", (UU => UU.replay))
    }

    function xU(UU) {
      let {
        icon: uU,
        value: FU,
        label: tU,
        gold: aU = !1
      } = UU;
      return (0, dU.jsxs)("div", {
        className: "MatchStat",
        children: [(0, dU.jsxs)("b", {
          className: gU()("FullyFancyText", {
            Gold: aU
          }),
          children: [uU, FU]
        }), (0, dU.jsx)("span", {
          className: "SmallTextBold",
          children: tU
        })]
      })
    }

    function LU(UU) {
      let {
        children: uU
      } = UU;
      return (0, dU.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: uU
      })
    }
  },
  42723: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    var tU = FU(55),
      aU = FU(3919);

    function gU(UU) {
      (0, tU.useEffect)((() => {
        if (!UU) return;
        const uU = (0, aU.H)(aU.E);
        return () => {
          uU(), (0, aU.l)()
        }
      }), [UU])
    }
  },
  42720: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      d: () => pU
    });
    var tU = FU(55);
    const aU = 3e3;

    function gU(UU, uU) {
      return UU >= uU - aU
    }

    function pU(UU, uU) {
      var FU;
      const aU = (0, tU.useRef)(performance.now()),
        pU = (0, tU.useRef)(uU);
      !uU && pU.current && (aU.current = performance.now()), pU.current = uU;
      const nU = (0, tU.useRef)(null);
      return UU && gU(UU.at, aU.current) && (nU.current = {
        diedAt: aU.current,
        wire: UU.wire
      }), (null === (FU = nU.current) || void 0 === FU ? void 0 : FU.diedAt) === aU.current ? nU.current.wire : null
    }
  },
  42705: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU
    });
    var tU = FU(55),
      aU = FU(36932),
      gU = FU(2155);
    const pU = "--clientGameKillfeedOffset",
      nU = .3;

    function NU(UU, uU) {
      (0, tU.useLayoutEffect)((() => {
        if (!UU || null === uU) return;
        let FU = null;
        const tU = UU => {
            FU = UU, null === UU ? document.body.style.removeProperty(pU) : document.body.style.setProperty(pU, `${UU}px`)
          },
          NU = () => {
            var uU;
            const pU = document.querySelector(".InGameUi .Killfeed");
            if (!pU) return void tU(null);
            const NU = nU * (0, gU.getRemInPx)(),
              dU = pU.getBoundingClientRect().top - (null !== (uU = FU) && void 0 !== uU ? uU : NU);
            tU(Math.max(Math.ceil(NU), Math.ceil(UU.getBoundingClientRect().bottom + aU.b - dU)))
          },
          dU = new ResizeObserver(NU);
        dU.observe(UU);
        const AU = document.querySelector(`.InGameUi .${aU.f}`);
        return AU && dU.observe(AU), NU(), window.addEventListener("resize", NU), () => {
          dU.disconnect(), window.removeEventListener("resize", NU), tU(null)
        }
      }), [UU, uU])
    }
  },
  42715: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    var tU = FU(55);

    function aU(UU) {
      const [uU, FU] = (0, tU.useReducer)((UU => UU + 1), 0);
      (0, tU.useEffect)((() => {
        const uU = UU - performance.now();
        if (0 === UU || uU <= 0) return;
        const tU = window.setTimeout(FU, Math.ceil(uU));
        return () => {
          window.clearTimeout(tU)
        }
      }), [UU, uU])
    }
  },
  42657: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      d: () => aU
    });
    const tU = "lobbyMapVote";

    function aU(UU, uU) {
      const FU = UU.reduce(((UU, uU) => UU + uU[5]), 0);
      return 0 === FU ? 0 === UU.length ? 0 : Math.round(100 / UU.length) : Math.round(UU[uU][5] / FU * 100)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);