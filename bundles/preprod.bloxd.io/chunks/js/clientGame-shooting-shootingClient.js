export const id = 31;
export const ids = [31];
export const modules = {
  40473: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      f: () => LP,
      g: () => vP,
      j: () => ZP,
      l: () => jP,
      m: () => HP,
      n: () => xP
    });
    var AP = RP(37095),
      fP = RP(3902),
      sP = RP(3904),
      SP = RP(11053),
      GP = RP(1781),
      lP = RP(39959),
      wP = RP(71),
      IP = RP(93),
      gP = RP(1536);

    function jP() {
      var PP;
      return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
        children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
      })
    }

    function vP(PP) {
      var JP;
      let {
        show: RP
      } = PP;
      (0, GP.l)(fP.h, (0, fP.D)());
      const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
      return (0, wP.useEffect)((() => {
        var PP;
        RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
      }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
        showing: RP,
        globallyUniqueKey: "clientGameMenu",
        children: null === lP || void 0 === lP ? void 0 : lP.content
      })
    }
    const yP = new Map;

    function zP(PP) {
      let JP = yP.get(PP);
      return JP || (JP = new lP.b, yP.set(PP, JP)), JP
    }

    function pP(PP) {
      let {
        placement: JP = "bottom"
      } = PP;
      const RP = (0, wP.useRef)(null);
      return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
        ref: RP,
        id: `clientGameHud-${JP}`,
        style: {
          display: "contents"
        }
      })
    }

    function xP(PP) {
      return (0, lP.c)(zP(PP))
    }

    function LP(PP) {
      let {
        children: JP,
        placement: RP = "bottom"
      } = PP;
      const AP = xP(RP);
      return AP ? (0, IP.createPortal)(JP, AP) : null
    }
    const HP = new lP.b;

    function ZP() {
      const PP = (0, lP.c)(HP);
      return (0, gP.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === PP ? void 0 : {
          "--top-hud-floor": `${PP}px`
        },
        children: (0, gP.jsx)(pP, {
          placement: "topCentre"
        })
      })
    }
  },
  6957: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1706),
      SP = RP(1797),
      GP = RP(4639),
      lP = RP(832),
      wP = RP(4610),
      IP = RP(5716),
      gP = RP(1536);

    function jP(PP) {
      let {
        game: JP
      } = PP;
      const RP = (0, lP.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AP = (0, wP.d)(JP, RP),
        jP = (0, GP.f)(AP),
        vP = void 0 !== jP.blurhash;
      return (0, gP.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [jP.isLoading && !vP && (0, gP.jsx)(SP.b, {
          loaderType: "Secondary"
        }), !jP.failed && (null !== jP.src || vP) && (0, gP.jsx)("div", {
          className: fP()("SchematicImage", IP.j, {
            SchematicImageFadeIn: jP.fadeIn && !vP
          }),
          style: (0, IP.f)(jP),
          children: (0, gP.jsx)(IP.e, {
            image: jP
          })
        }), jP.failed && (0, gP.jsx)("div", {
          className: "SchematicImageError",
          children: (0, gP.jsx)(sP.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  37115: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => gP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1826),
      SP = RP(1817),
      GP = RP(2563),
      lP = RP(2359),
      wP = RP(1536);

    function IP(PP) {
      return Array.isArray(PP) ? PP.map((PP => "object" === typeof PP && "style" in PP && PP.style ? {
        ...PP,
        style: {
          ...PP.style,
          colour: void 0,
          color: void 0
        }
      } : PP)) : PP
    }

    function gP(PP) {
      var JP, RP;
      let {
        title: AP,
        buttonText: gP,
        onClick: jP,
        analyticsClick: vP,
        touchPressOn: yP,
        compact: zP = !1
      } = PP;
      return (0, wP.jsxs)("div", {
        className: fP()("ShopHyperOffer", {
          Compact: zP
        }),
        "data-pad-focusable": !0,
        ...(0, sP.getAnalyticsClickAttributes)(vP),
        ...yP ? (0, SP.f)(jP, yP) : {
          onClick: jP
        },
        children: [(0, wP.jsx)(GP.d, {
          className: "ShopHyperOfferLogo"
        }), (0, wP.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, wP.jsx)(lP.d, {
            text: null !== (JP = IP(AP)) && void 0 !== JP ? JP : ""
          })
        }), !zP && void 0 !== gP && (0, wP.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, wP.jsx)(lP.d, {
            text: null !== (RP = IP(gP)) && void 0 !== RP ? RP : ""
          })
        })]
      })
    }
  },
  37095: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(6171),
      fP = RP(6177);

    function sP(PP) {
      let {
        children: JP,
        showing: RP,
        globallyUniqueKey: sP,
        alwaysMountChildren: SP = !1,
        doGameplayStartStopOnShow: GP = !0,
        keepsMovement: lP = !1
      } = PP;
      return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
    }
  },
  6963: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1536);

    function GP(PP) {
      let {
        columns: JP,
        rows: RP,
        getRowKey: fP,
        renderRow: GP,
        className: lP
      } = PP;
      return (0, SP.jsxs)("table", {
        className: sP()("Table", lP),
        children: [(0, SP.jsx)("thead", {
          children: (0, SP.jsx)("tr", {
            children: JP.map((PP => (0, SP.jsx)("th", {
              children: PP.header
            }, PP.key)))
          })
        }), (0, SP.jsx)("tbody", {
          children: RP.map(((PP, JP) => (0, SP.jsx)(AP.Fragment, {
            children: GP(PP, JP)
          }, fP(PP))))
        })]
      })
    }
  },
  37305: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      h: () => wP,
      l: () => IP,
      o: () => gP,
      r: () => jP,
      s: () => HP
    });
    var AP = RP(71),
      fP = RP(4486),
      sP = RP(4003),
      SP = RP(23),
      GP = RP(5817);
    const lP = 8,
      wP = "InGameHeaderContainer",
      IP = "TopRightElements",
      gP = "TopRightAlerts";

    function jP(PP) {
      const [JP] = (0, fP.d)(), [RP, sP] = (0, AP.useState)(!1);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const JP = document.querySelector(`.${wP}`),
          RP = document.querySelector(`.${IP}`),
          AP = () => {
            const AP = PP.getBoundingClientRect(),
              fP = JP ? JP.getBoundingClientRect().right : 0,
              SP = RP ? RP.getBoundingClientRect().left : window.innerWidth,
              GP = AP.left < fP + lP,
              wP = AP.right > SP - lP;
            sP(GP || wP)
          };
        AP();
        const fP = new ResizeObserver(AP);
        return fP.observe(PP), JP && fP.observe(JP), RP && fP.observe(RP), () => {
          fP.disconnect()
        }
      }), [PP, JP]), RP
    }
    const vP = `.InGameUi .${wP}`,
      yP = [vP, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zP = `.InGameUi .${IP}`,
      pP = `${zP} .${GP.c}`,
      xP = 1e3,
      LP = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function HP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP,
        RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [GP, wP] = (0, AP.useState)(LP), IP = (0, AP.useRef)(null);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const AP = new ResizeObserver((() => {
          ZP()
        }));
        AP.observe(PP), JP && JP !== PP && AP.observe(JP);
        let GP = [],
          jP = null;

        function LP(PP, JP, RP) {
          wP((AP => AP.top === PP && AP.bottom === JP && AP.belowToasts === RP ? AP : {
            top: PP,
            bottom: JP,
            belowToasts: RP
          }))
        }

        function HP(PP) {
          var RP, AP;
          const fP = null !== (RP = null === JP || void 0 === JP || null === (AP = JP.offsetParent) || void 0 === AP ? void 0 : AP.getBoundingClientRect().top) && void 0 !== RP ? RP : 0;
          return Math.ceil(PP + lP / 2) - Math.round(fP)
        }

        function ZP() {
          var JP;
          const sP = PP.getBoundingClientRect(),
            SP = Math.ceil(sP.bottom),
            wP = function() {
              var PP, JP;
              const RP = yP.map((PP => document.querySelector(PP))).filter((PP => null !== PP));
              jP = fP ? document.querySelector(pP) : null;
              const sP = null === (PP = jP) || void 0 === PP ? void 0 : PP.closest(zP),
                SP = null === (JP = jP) || void 0 === JP ? void 0 : JP.closest(`.${gP}`),
                lP = jP && sP && SP ? [...RP, jP, sP, SP] : RP;
              for (const fP of lP) GP.includes(fP) || AP.observe(fP);
              for (const fP of GP) lP.includes(fP) || AP.unobserve(fP);
              return GP = lP, RP
            }(),
            IP = function(PP) {
              if (!jP) return null;
              const JP = jP.getBoundingClientRect();
              return JP.height <= 0 ? null : Array.from(jP.querySelectorAll(".NotificationToast")).some((JP => {
                const RP = JP.getBoundingClientRect();
                return RP.width > 0 && PP.left < RP.right + lP && PP.right > RP.left - lP
              })) ? HP(JP.bottom) : null
            }(sP),
            xP = wP.filter((PP => {
              const JP = PP.getBoundingClientRect();
              return JP.width > 0 && JP.height > 0 && sP.left < JP.right + lP && sP.right > JP.left - lP
            }));
          if (0 === xP.length && !RP) return void LP(null, SP, IP);
          const ZP = wP.find((PP => PP.matches(vP)));
          LP(HP(Math.max(null !== (JP = null === ZP || void 0 === ZP ? void 0 : ZP.getBoundingClientRect().bottom) && void 0 !== JP ? JP : 0, ...xP.map((PP => PP.getBoundingClientRect().bottom)))), SP, IP)
        }
        IP.current = ZP;
        const nP = setInterval(ZP, xP);
        ZP(), window.addEventListener("resize", ZP);
        const DP = (0, SP.o)(sP.f, ZP);
        return () => {
          IP.current = null, AP.disconnect(), clearInterval(nP), window.removeEventListener("resize", ZP), DP()
        }
      }), [PP, JP, RP, fP]), (0, AP.useLayoutEffect)((() => {
        var PP;
        null === (PP = IP.current) || void 0 === PP || PP.call(IP)
      }), [GP.top, GP.belowToasts]), GP
    }
  },
  40511: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => fP,
      g: () => sP
    });
    var AP = RP(71);

    function fP(PP) {
      return GP(PP, lP)
    }

    function sP(PP) {
      return GP(PP, wP)
    }

    function SP(PP) {
      return `${Math.floor(PP/60)}:${String(PP%60).padStart(2,"0")}`
    }

    function GP(PP, JP) {
      const [, RP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        if (0 === PP) return;
        const AP = window.setInterval((() => {
          const AP = JP(PP);
          RP((JP => (null === JP || void 0 === JP ? void 0 : JP.endsAt) === PP && JP.value === AP ? JP : {
            endsAt: PP,
            value: AP
          }))
        }), 250);
        return () => {
          window.clearInterval(AP)
        }
      }), [PP, JP]), JP(PP)
    }

    function lP(PP) {
      return (PP - performance.now()) / 1e3
    }

    function wP(PP) {
      return Math.max(0, Math.ceil(lP(PP)))
    }
  },
  11053: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = null;
    const fP = function(PP) {
        const JP = {
          cycle: PP,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AP = JP, () => {
          AP === JP && (AP = null)
        }
      },
      sP = () => {
        var PP;
        return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
      }
  },
  43360: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    const AP = 1e3;

    function fP(PP, JP) {
      const RP = performance.now() + PP;
      return 0 !== JP && Math.abs(RP - JP) < AP ? JP : RP
    }
  },
  40250: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      e: () => sP,
      f: () => jP,
      i: () => GP,
      l: () => lP,
      n: () => vP,
      q: () => wP
    });
    var AP = RP(23),
      fP = RP(1637);
    const sP = "clientGameKillfeedChanged";
    let SP = null;

    function GP() {
      return (0, fP.d)() ? null : SP
    }

    function lP() {
      AP.m.lg(sP)
    }

    function wP(PP) {
      return SP = PP, lP(), () => {
        SP === PP && (SP = null, lP())
      }
    }
    const IP = "clientGameHeldItemLabelChanged";
    let gP = null;

    function jP() {
      return (0, fP.d)() ? null : gP
    }

    function vP(PP) {
      return gP = PP, AP.m.lg(IP), () => {
        gP === PP && (gP = null, AP.m.lg(IP))
      }
    }
  },
  43353: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      e: () => SP
    });
    var AP = RP(23),
      fP = RP(1729);
    class sP {
      constructor(PP, JP) {
        this.sliceEvent = PP, this.slices = JP, this.seq = 0
      }
      get(PP) {
        return this.slices[PP]
      }
      set(PP, JP) {
        this.slices[PP] = JP, AP.m.lg(this.sliceEvent(PP), JP, !0)
      }
      entry(PP) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: PP
        }
      }
    }

    function SP(PP, JP) {
      return (0, fP.e)(PP.sliceEvent(JP), (() => PP.get(JP)))
    }
  },
  43808: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => BJ
    });
    var AP = RP(71);
    const fP = "shootingLobby",
      sP = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var SP = RP(3902),
      GP = RP(43620),
      lP = RP(43615),
      wP = RP(43338),
      IP = RP(1337),
      gP = RP.n(IP),
      jP = RP(1706),
      vP = RP(40511),
      yP = RP(1442),
      zP = RP(43347),
      pP = RP(43350),
      xP = RP(457);
    const LP = "shootingOverlays:";

    function HP(PP, JP) {
      var RP;
      return "tdm" === JP && TP(PP) ? sP[PP] : null !== (RP = (0, xP.xb)(PP)) && void 0 !== RP ? RP : "#ffffff"
    }

    function ZP(PP, JP) {
      return {
        "--team": HP(PP, JP)
      }
    }
    const nP = {
        Red: `${LP}teamRed`,
        Blue: `${LP}teamBlue`
      },
      DP = {
        diamonds: `${LP}mutation_diamonds`,
        explosives: `${LP}mutation_explosives`,
        gungame: `${LP}mutation_gungame`
      };

    function TP(PP) {
      return Object.hasOwn(sP, PP)
    }
    const hP = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function aP(PP) {
      return hP[PP]
    }
    var YP = RP(43353),
      iP = RP(1536);
    const WP = ["Red", "Blue"],
      mP = {
        streak: `${LP}scoreIs_streak`,
        diamonds: `${LP}scoreIs_diamonds`,
        kills: `${LP}scoreIs_kills`
      };

    function OP(PP) {
      var JP;
      let {
        store: RP,
        variation: AP
      } = PP;
      const {
        t: fP
      } = (0, yP.A)(), sP = (0, YP.e)(RP, "leaderboard"), SP = (0, YP.e)(RP, "hud"), [, GP = "lobby", , lP = "normal", , , wP = "", , , IP = null] = null !== (JP = SP.wire) && void 0 !== JP ? JP : [], xP = (0, vP.g)("match" === GP ? SP.endsAt : 0), HP = (0, pP.l)(), ZP = "tdm" === AP, TP = "normal" === lP ? null : DP[lP], hP = "Blue" === wP ? [...WP].reverse() : WP, OP = PP => "tdm" !== (null === IP || void 0 === IP ? void 0 : IP[0]) ? 0 : "Red" === PP ? IP[1] : IP[2];
      return (0, iP.jsxs)(zP.f, {
        titleId: "shootingBoardTitle",
        title: fP(ZP ? `${LP}teamDeathmatch` : `${LP}freeForAll`),
        className: gP()({
          ShootingBoardFfa: !ZP
        }),
        meta: (0, iP.jsxs)(iP.Fragment, {
          children: [TP && (0, iP.jsx)("span", {
            children: fP(TP)
          }), "match" === GP && (0, iP.jsxs)("span", {
            children: [(0, iP.jsx)(jP.b, {
              name: "stopwatch"
            }), " ", (0, vP.b)(xP)]
          })]
        }),
        footer: (0, iP.jsxs)(iP.Fragment, {
          children: [(0, iP.jsx)("span", {
            children: fP(mP[aP(lP)])
          }), (0, iP.jsx)("span", {
            children: fP(`${LP}kdLegend`)
          })]
        }),
        children: [ZP && hP.map((PP => (0, iP.jsx)(rP, {
          title: fP(nP[PP]),
          team: {
            id: PP,
            score: OP(PP),
            mine: PP === wP
          },
          rows: sP.filter((JP => JP[2] === PP)),
          localId: HP
        }, PP))), !ZP && (0, iP.jsx)(rP, {
          title: fP(`${LP}players`),
          team: null,
          rows: sP,
          localId: HP
        })]
      })
    }

    function rP(PP) {
      let {
        title: JP,
        team: RP,
        rows: AP,
        localId: fP
      } = PP;
      const {
        t: sP
      } = (0, yP.A)(), SP = (0, pP.o)(), GP = [{
        key: "name",
        header: (0, iP.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, iP.jsxs)("span", {
            children: [JP, (null === RP || void 0 === RP ? void 0 : RP.mine) && (0, iP.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", sP(`${LP}you`)]
            })]
          }), RP && (0, iP.jsx)("b", {
            children: RP.score
          })]
        })
      }, {
        key: "kills",
        header: (0, iP.jsx)("abbr", {
          title: sP(`${LP}kills`),
          children: sP(`${LP}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, iP.jsx)("abbr", {
          title: sP(`${LP}deaths`),
          children: sP(`${LP}deathsShort`)
        })
      }, {
        key: "score",
        header: sP(`${LP}score`)
      }];
      return (0, iP.jsx)(zP.c, {
        columns: GP,
        teamStyle: RP ? ZP(RP.id, "tdm") : void 0,
        rows: AP,
        getRowKey: PP => PP[0],
        renderRow: (PP, JP) => {
          const [AP, sP, GP, lP, wP, IP, jP] = PP, vP = JP + 1;
          return (0, iP.jsx)(zP.b, {
            playerId: AP,
            name: SP(sP),
            mine: AP === fP,
            dead: !jP,
            style: RP ? void 0 : ZP(GP, "ffa"),
            lead: !RP && (0, iP.jsx)("span", {
              className: gP()("ShootingBoardPlace", `Place${vP}`),
              children: vP
            }),
            values: [lP, wP, IP]
          })
        }
      })
    }
    var XP = RP(43360);

    function oP(PP) {
      return `shooting:${PP}`
    }
    class NP extends YP.c {
      constructor() {
        super(oP, {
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
      Xg(PP, JP) {
        switch (PP) {
          case "shootingHud":
            return this.receiveHud(JP), !0;
          case fP: {
            const PP = JP;
            return this.set("lobby", {
              wire: PP,
              startsAt: "lobby" === PP[0] ? (0, XP.b)(PP[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const PP = JP;
            return this.set("roundEnd", {
              wire: PP,
              lobbyAt: "roundEnd" === PP[0] ? performance.now() + PP[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", JP), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(JP)]), !0;
          case "shootingEvent":
            return this.receiveEvent(JP), !0;
          default:
            return !1
        }
      }
      receiveHud(PP) {
        var JP;
        const RP = this.get("hud"),
          AP = (null === (JP = RP.wire) || void 0 === JP ? void 0 : JP[1]) === PP[1];
        RP.wire && !AP && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: PP,
          endsAt: (0, XP.b)(PP[4], AP ? RP.endsAt : 0),
          spawnProtectionEndsAt: 0 === PP[13] ? 0 : (0, XP.b)(PP[13], RP.spawnProtectionEndsAt)
        })
      }
      receiveEvent(PP) {
        switch (PP[0]) {
          case "kill":
            this.set("kill", this.entry(PP));
            break;
          case "tier":
            this.set("tier", this.entry(PP));
            break;
          case "death":
            this.set("death", this.entry(PP))
        }
      }
    }
    var cP = RP(43364),
      FP = RP(43366),
      kP = RP(43370);

    function qP(PP) {
      var JP;
      let {
        store: RP,
        votes: AP,
        variation: fP
      } = PP;
      const {
        t: sP
      } = (0, yP.A)(), SP = (0, YP.e)(RP, "lobby");
      if ("lobby" !== SP.wire[0]) return null;
      const GP = SP.wire;
      return (0, iP.jsx)(cP.c, {
        status: (0, iP.jsx)(eP, {
          wire: GP,
          startsAt: SP.startsAt,
          variation: fP
        }),
        cards: GP[9].length > 0 && (0, iP.jsx)(kP.e, {
          maps: GP[9],
          myVoteWeight: null !== (JP = GP[10]) && void 0 !== JP ? JP : 1,
          mapAdd: GP[11],
          votes: AP,
          imageDir: "shooting",
          mutationLabel: PP => "normal" === PP ? null : sP(DP[PP])
        })
      })
    }
    const eP = (0, AP.memo)((function(PP) {
      let {
        wire: JP,
        startsAt: RP,
        variation: AP
      } = PP;
      const {
        t: fP
      } = (0, yP.A)(), [, sP, , SP, GP, lP, wP, IP, gP] = JP;
      return (0, iP.jsxs)(FP.h, {
        waiting: "waiting" === sP,
        startsAt: RP,
        children: ["tdm" === AP && (0, iP.jsxs)(iP.Fragment, {
          children: [(0, iP.jsx)(FP.c, {
            label: fP(nP.Blue),
            count: wP,
            cap: IP,
            mine: "Blue" === gP,
            style: ZP("Blue", "tdm")
          }), (0, iP.jsx)(FP.j, {
            onPad: "" !== gP
          }), (0, iP.jsx)(FP.c, {
            label: fP(nP.Red),
            count: lP,
            cap: IP,
            mine: "Red" === gP,
            style: ZP("Red", "tdm")
          })]
        }), "ffa" === AP && (0, iP.jsx)(FP.d, {
          count: SP,
          max: GP
        })]
      })
    }));
    var dP = RP(16),
      KP = RP(1781),
      BP = RP(40250),
      QP = RP(37305),
      CP = RP(2537),
      MP = RP(43377);
    const UP = (0, AP.memo)((function(PP) {
      let {
        wire: JP,
        endsAt: RP,
        leaderboard: fP
      } = PP;
      const {
        t: sP
      } = (0, yP.A)(), {
        isTouchScreen: SP
      } = (0, dP.q)(["isTouchScreen"]), [GP, lP] = (0, AP.useState)(null), [wP, IP] = (0, AP.useState)(null), {
        top: gP
      } = (0, QP.s)(wP, GP, SP);
      (0, MP.c)(GP, gP);
      const [, , jP, vP, , zP, pP, xP, LP, HP, ZP] = JP, nP = zP > 0 ? sP("cubeWarfareHud:firstTo", {
        target: zP
      }) : sP("cubeWarfareHud:timeLeft");
      return (0, iP.jsxs)("div", {
        ref: lP,
        className: "CubeWarfareScoreBarContainer",
        style: null === gP ? void 0 : {
          top: gP
        },
        children: [(0, iP.jsxs)("div", {
          ref: IP,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === HP[0] && (0, iP.jsx)(bP, {
            myTeam: pP,
            redScore: HP[1],
            blueScore: HP[2],
            leaderboard: fP,
            target: "diamonds" === vP ? zP : 0,
            clock: (0, iP.jsx)(tP, {
              endsAt: RP,
              label: nP
            })
          }), "ffa" === HP[0] && (0, iP.jsx)(VP, {
            myTeam: pP,
            myScore: LP,
            myRank: HP[1],
            playerCount: HP[2],
            leader: HP[3],
            second: HP[4],
            spectating: xP,
            target: zP,
            clock: (0, iP.jsx)(tP, {
              endsAt: RP,
              label: nP
            })
          })]
        }), null !== ZP && (0, iP.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, iP.jsx)("span", {
            children: sP("cubeWarfareHud:gungameKills", {
              kills: ZP[0],
              target: zP
            })
          }), "" !== ZP[2] && (0, iP.jsxs)(iP.Fragment, {
            children: [(0, iP.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, iP.jsx)("span", {
              children: sP("cubeWarfareHud:nextWeapon")
            }), (0, iP.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, iP.jsx)(CP.d, {
                itemName: ZP[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === ZP && "diamonds" === vP && (0, iP.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, iP.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, iP.jsx)(CP.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, iP.jsx)("span", {
            children: sP("cubeWarfareHud:collectDiamonds")
          })]
        }), null === ZP && "diamonds" !== vP && "tdm" === jP && !xP && (0, iP.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, iP.jsx)("span", {
            children: sP("cubeWarfareHud:yourScore")
          }), (0, iP.jsx)("b", {
            children: LP
          })]
        })]
      })
    }));

    function tP(PP) {
      let {
        endsAt: JP,
        label: RP
      } = PP;
      const AP = (0, vP.g)(JP);
      return (0, iP.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, iP.jsx)("div", {
          className: gP()("CubeWarfareClockTime", {
            Urgent: AP < 60
          }),
          children: (0, vP.b)(AP)
        }), (0, iP.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: RP
        })]
      })
    }

    function bP(PP) {
      const {
        t: JP
      } = (0, yP.A)(), RP = JP => PP.leaderboard.filter((PP => PP[2] === JP)), AP = {
        team: "Red",
        name: JP(nP.Red),
        score: PP.redScore,
        members: RP("Red")
      }, fP = {
        team: "Blue",
        name: JP(nP.Blue),
        score: PP.blueScore,
        members: RP("Blue")
      }, [sP, SP] = "Blue" === PP.myTeam ? [fP, AP] : [AP, fP], GP = (RP, AP) => (0, iP.jsxs)("div", {
        className: gP()("CubeWarfareSide", AP, `Team-${RP.team}`, {
          Mine: RP.team === PP.myTeam
        }),
        style: ZP(RP.team, "tdm"),
        children: [RP.team === PP.myTeam && (0, iP.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: JP("shootingOverlays:you")
        }), (0, iP.jsx)("div", {
          className: "CubeWarfareHeads",
          children: RP.members.map((PP => {
            let [JP, , , , , , RP] = PP;
            return (0, iP.jsx)("span", {
              className: gP()("CubeWarfareHead", {
                Dead: !RP
              }),
              children: (0, iP.jsx)(pP.e, {
                playerId: JP
              })
            }, JP)
          }))
        }), (0, iP.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, iP.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, iP.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: RP.name
            })
          }), (0, iP.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: RP.score
          })]
        }), (0, iP.jsx)(EP, {
          score: RP.score,
          target: PP.target
        })]
      });
      return (0, iP.jsxs)(iP.Fragment, {
        children: [GP(sP, "Left"), PP.clock, GP(SP, "Right")]
      })
    }

    function VP(PP) {
      var JP;
      const {
        t: RP
      } = (0, yP.A)(), AP = (0, pP.o)(), fP = null !== (JP = PP.second) && void 0 !== JP ? JP : PP.spectating || PP.playerCount > 1 ? PP.leader : null;
      return (0, iP.jsxs)(iP.Fragment, {
        children: [!PP.spectating && (0, iP.jsxs)("div", {
          className: gP()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, xP.xb)(PP.myTeam)
          },
          children: [(0, iP.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: RP("shootingOverlays:you")
          }), (0, iP.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, iP.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, iP.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: RP("cubeWarfareHud:rank", {
                  rank: PP.myRank
                })
              })
            }), (0, iP.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: PP.myScore
            })]
          }), (0, iP.jsx)(EP, {
            score: PP.myScore,
            target: PP.target
          })]
        }), PP.clock, null !== fP && (0, iP.jsxs)("div", {
          className: gP()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, iP.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, iP.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, iP.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== PP.second ? RP("cubeWarfareHud:second") : RP("cubeWarfareHud:leader")
              }), (0, iP.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: AP(fP[1])
              })]
            }), (0, iP.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: fP[2]
            })]
          }), (0, iP.jsx)(EP, {
            score: fP[2],
            target: PP.target
          })]
        })]
      })
    }

    function EP(PP) {
      let {
        score: JP,
        target: RP
      } = PP;
      return (0, iP.jsx)("div", {
        className: gP()("CubeWarfareStrip", {
          Progress: RP > 0
        }),
        children: RP > 0 && (0, iP.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,JP/RP)})`
          }
        })
      })
    }
    var uP = RP(40473);
    const PJ = (0, AP.memo)((function(PP) {
      let {
        wire: JP
      } = PP;
      const {
        isTouchScreen: RP
      } = (0, dP.q)(["isTouchScreen"]);
      return RP ? (0, iP.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, iP.jsx)(JJ, {
          wire: JP,
          touch: !0
        })
      }) : (0, iP.jsx)(uP.f, {
        placement: "bottomLeft",
        children: (0, iP.jsx)(JJ, {
          wire: JP
        })
      })
    }));

    function JJ(PP) {
      let {
        wire: JP,
        touch: RP = !1
      } = PP;
      const {
        t: AP
      } = (0, yP.A)(), fP = JP[11], sP = JP[12], SP = sP.findIndex((PP => {
        let [, JP] = PP;
        return fP < JP
      }));
      return (0, iP.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, iP.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, iP.jsx)(jP.b, {
            name: "crosshairs"
          }), fP]
        }), sP.map(((PP, JP) => {
          let [GP, lP, wP, IP, vP] = PP;
          const yP = fP >= lP,
            zP = 0 === JP ? 0 : sP[JP - 1][1],
            pP = yP ? 1 : JP === SP ? Math.max(0, (fP - zP) / (lP - zP)) : 0;
          return (0, iP.jsxs)("div", {
            className: gP()("CubeWarfarePerk", {
              Active: vP,
              Reached: yP,
              Next: JP === SP
            }),
            children: [(0, iP.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!yP && (0, iP.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${pP})`
                }
              }), (0, iP.jsx)(jP.b, {
                name: IP || "lock"
              })]
            }), (0, iP.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, iP.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: wP || AP("cubeWarfareHud:tier", {
                  tier: GP
                })
              }), (0, iP.jsxs)("small", {
                children: [yP && AP(vP ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !yP && !RP && AP("cubeWarfareHud:toGo", {
                  count: lP - fP
                }), !yP && RP && (0, iP.jsxs)(iP.Fragment, {
                  children: [(0, iP.jsx)(jP.b, {
                    name: "crosshairs"
                  }), " ", lP]
                })]
              })]
            })]
          }, GP)
        }))]
      })
    }
    var RJ = RP(43393);
    const AJ = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function fJ(PP) {
      let {
        store: JP
      } = PP;
      const RP = lJ((0, YP.e)(JP, "kill"), 2500),
        AP = (0, pP.o)();
      return RP ? (0, iP.jsx)(SJ, {
        victimName: AP(RP.wire[2]),
        headshot: RP.wire[4],
        killsThisLife: RP.wire[5],
        gold: RP.wire[6]
      }, RP.seq) : null
    }

    function sJ(PP) {
      let {
        store: JP
      } = PP;
      const RP = lJ((0, YP.e)(JP, "tier"), 3500);
      return RP ? (0, iP.jsx)(GJ, {
        tier: RP.wire[1],
        perk: RP.wire[2],
        icon: RP.wire[3]
      }, RP.seq) : null
    }

    function SJ(PP) {
      let {
        victimName: JP,
        headshot: RP,
        killsThisLife: AP,
        gold: fP
      } = PP;
      const {
        t: sP
      } = (0, yP.A)(), SP = AJ[Math.min(AP, AJ.length - 1)];
      return (0, iP.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [SP && (0, iP.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: sP(SP)
        }), (0, iP.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, iP.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: sP("cubeWarfareHud:eliminated")
          }), (0, iP.jsx)("span", {
            className: "CubeWarfareKillName",
            children: JP
          })]
        }), (0, iP.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [fP > 0 && (0, iP.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${fP}`, (0, iP.jsx)(jP.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), RP && (0, iP.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, iP.jsx)(jP.b, {
              name: "crosshairs"
            }), sP("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function GJ(PP) {
      let {
        tier: JP,
        perk: RP,
        icon: AP
      } = PP;
      const {
        t: fP
      } = (0, yP.A)();
      return (0, iP.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, iP.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, iP.jsx)(jP.b, {
            name: AP || "crosshairs"
          })
        }), (0, iP.jsxs)("div", {
          children: [(0, iP.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: fP("cubeWarfareHud:tierReached", {
              tier: JP
            })
          }), (0, iP.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: RP ? fP("cubeWarfareHud:perkActive", {
              perk: RP
            }) : fP("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function lJ(PP, JP) {
      return (0, RJ.e)(PP ? PP.at + JP : 0), PP && performance.now() - PP.at < JP ? PP : null
    }
    var wJ = RP(3867);

    function IJ() {
      var PP, JP;
      const RP = null === (PP = (0, wJ.j)("currencyAmounts")) || void 0 === PP || null === (JP = PP.gold) || void 0 === JP ? void 0 : JP.amount,
        [fP, sP] = (0, AP.useState)(0),
        SP = (0, AP.useRef)(RP);
      return (0, AP.useEffect)((() => {
        void 0 !== RP && void 0 !== SP.current && RP > SP.current && sP((PP => PP + 1)), SP.current = RP
      }), [RP]), void 0 === RP ? null : (0, iP.jsx)(uP.f, {
        placement: "statBars",
        children: (0, iP.jsxs)("div", {
          className: gP()("CubeWarfareWallet SmallTextBold", {
            Bump: fP > 0
          }),
          children: [(0, iP.jsx)(jP.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), RP]
        }, fP)
      })
    }

    function gJ(PP) {
      let {
        endsAt: JP
      } = PP;
      return 0 === JP ? null : (0, iP.jsx)(vJ, {
        endsAt: JP
      }, JP)
    }

    function jJ(PP) {
      let {
        endsAt: JP
      } = PP;
      return (0, RJ.e)(JP), JP <= performance.now() ? null : (0, iP.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function vJ(PP) {
      let {
        endsAt: JP
      } = PP;
      const {
        t: RP
      } = (0, yP.A)(), [fP] = (0, AP.useState)((() => Math.max(0, JP - performance.now())));
      return (0, RJ.e)(JP), JP <= performance.now() ? null : (0, iP.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, iP.jsx)(jP.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, iP.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [RP("cubeWarfareHud:spawnProtected"), (0, iP.jsx)("small", {
            children: RP("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, iP.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${fP}ms`
          }
        })]
      })
    }
    var yJ = RP(43384),
      zJ = RP(2367);
    const pJ = PP => {
      var JP;
      const RP = null === (JP = PP.attributes.customAttributes) || void 0 === JP ? void 0 : JP.shotsLeft;
      return "number" === typeof RP && PP.clipSize ? (0, iP.jsx)(xJ, {
        item: PP,
        shotsLeft: RP,
        clipSize: PP.clipSize
      }) : null
    };

    function xJ(PP) {
      let {
        item: JP,
        shotsLeft: RP,
        clipSize: fP
      } = PP;
      const {
        t: sP
      } = (0, yP.A)(), SP = function(PP, JP, RP) {
        const [fP, sP] = (0, AP.useState)(null), SP = (0, AP.useRef)(PP), GP = (0, AP.useRef)(0);
        return (0, KP.h)("middleScreenBarInitiate", (PP => {
          let {
            duration: RP
          } = PP;
          RP >= 400 && SP.current < JP && sP({
            key: ++GP.current,
            ms: RP
          })
        })), (0, KP.h)("middleScreenBarRemove", (() => {
          sP(null)
        })), (0, AP.useEffect)((() => {
          const JP = PP > SP.current;
          SP.current = PP, JP && sP(null)
        }), [PP]), (0, AP.useEffect)((() => {
          sP(null)
        }), [RP]), (0, AP.useEffect)((() => {
          if (!fP) return;
          const PP = window.setTimeout((() => {
            sP(null)
          }), fP.ms);
          return () => {
            window.clearTimeout(PP)
          }
        }), [fP]), fP
      }(RP, fP, JP.instance), GP = RP <= Math.ceil(.25 * fP);
      return (0, iP.jsx)(uP.f, {
        placement: "statBars",
        children: (0, iP.jsxs)("div", {
          className: gP()("CubeWarfareAmmo", {
            Low: GP,
            Reloading: null !== SP
          }),
          children: [null === SP && (0, iP.jsxs)(iP.Fragment, {
            children: [(0, iP.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: RP
            }), (0, iP.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${fP}`
            })]
          }), null !== SP && (0, iP.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [sP("cubeWarfareHud:reloading"), (0, iP.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${SP.ms}ms`
              }
            }, SP.key)]
          }), (0, iP.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, iP.jsx)(CP.d, {
              itemName: JP.name,
              amount: 0,
              gunTransform: "none"
            })
          }), GP && null === SP && (0, iP.jsx)(zJ.b, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function LJ(PP) {
      let {
        store: JP
      } = PP;
      const RP = (0, YP.e)(JP, "hud"),
        fP = (0, YP.e)(JP, "leaderboard"),
        sP = (0, pP.m)();
      ! function(PP) {
        (0, AP.useEffect)((() => {
          const JP = (0, BP.q)({
              headshot: (JP, RP) => {
                var AP;
                const fP = performance.now(),
                  sP = PP.get("killfeed").findLast((PP => {
                    let {
                      at: AP,
                      wire: sP
                    } = PP;
                    return sP[0] === JP && sP[1] === RP && fP - AP < 3e3
                  }));
                return null !== (AP = null === sP || void 0 === sP ? void 0 : sP.wire[3]) && void 0 !== AP && AP
              },
              streakLabel: PP => `\xd7${PP}`
            }),
            RP = (0, BP.n)(pJ);
          return () => {
            JP(), RP()
          }
        }), [PP])
      }(JP);
      const SP = RP.wire;
      if (!SP || "match" !== SP[1] || sP) return null;
      const GP = !SP[7];
      return (0, iP.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, iP.jsx)(UP, {
          wire: SP,
          endsAt: RP.endsAt,
          leaderboard: fP
        }), GP && (0, iP.jsxs)(iP.Fragment, {
          children: [(0, iP.jsx)(PJ, {
            wire: SP
          }), (0, iP.jsx)(HJ, {
            store: JP,
            protectionEndsAt: RP.spawnProtectionEndsAt
          }), (0, iP.jsx)(IJ, {}), (0, iP.jsx)(jJ, {
            endsAt: RP.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function HJ(PP) {
      let {
        store: JP,
        protectionEndsAt: RP
      } = PP;
      const {
        isTouchScreen: AP
      } = (0, dP.q)(["isTouchScreen"]), fP = (0, KP.l)("aimingOverlay", "none"), sP = (0, iP.jsx)(gJ, {
        endsAt: RP
      }), SP = (0, iP.jsx)(sJ, {
        store: JP
      }), GP = (0, iP.jsx)(fJ, {
        store: JP
      });
      if (!AP) return (0, iP.jsxs)(yJ.d, {
        place: "OverHotbar",
        children: [sP, SP, GP]
      });
      const lP = "sniper" === fP;
      return (0, iP.jsxs)(iP.Fragment, {
        children: [(0, iP.jsxs)(yJ.d, {
          place: "AboveCrosshair",
          hidden: lP,
          children: [sP, GP]
        }), (0, iP.jsx)(yJ.d, {
          place: "BelowCrosshair",
          hidden: lP,
          children: SP
        })]
      })
    }
    var ZJ = RP(43402),
      nJ = RP(445),
      DJ = RP(1784),
      TJ = RP(43405),
      hJ = RP(43398);

    function aJ(PP) {
      var JP;
      let {
        store: RP,
        variation: AP,
        state: fP
      } = PP;
      const {
        t: sP
      } = (0, yP.A)(), SP = (0, YP.e)(RP, "death"), GP = (0, YP.e)(RP, "leaderboard"), lP = (0, pP.o)(), wP = (0, hJ.e)(SP, fP.alive), [, IP, gP, vP, zP, xP, ZP, nP, DP] = null !== wP && void 0 !== wP ? wP : [], TP = "player" === IP && "" !== gP, hP = null === (JP = GP.find((PP => PP[0] === gP))) || void 0 === JP ? void 0 : JP[2];
      return (0, iP.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": TP && hP ? HP(hP, AP) : void 0
        },
        children: [(0, iP.jsx)(TJ.d, {
          killerId: TP && null !== gP && void 0 !== gP ? gP : null,
          eyebrow: TP && sP(`${LP}killedBy`),
          title: TP ? lP(null !== vP && void 0 !== vP ? vP : "") : sP(YJ(IP)),
          detail: zP && (0, iP.jsxs)(iP.Fragment, {
            children: [(0, iP.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, iP.jsx)(CP.d, {
                itemName: zP,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, iP.jsx)("span", {
              children: zP
            }), xP && (0, iP.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, iP.jsx)(jP.b, {
                name: "crosshairs"
              }), " ", sP(`${LP}headshot`)]
            })]
          }),
          state: fP
        }), wP && (0, iP.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, iP.jsx)(pP.i, {
            value: String(ZP),
            label: sP(`${LP}killsThisLife`)
          }), (0, iP.jsx)(pP.i, {
            icon: (0, iP.jsx)(jP.b, {
              name: "crosshairs"
            }),
            value: String(nP),
            label: sP(`${LP}streakPoints`)
          }), (0, iP.jsx)(pP.i, {
            icon: (0, iP.jsx)(jP.b, {
              name: "coins"
            }),
            value: `+${DP}`,
            label: sP(`${LP}goldEarned`),
            gold: !0
          })]
        }), (0, iP.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, iP.jsx)(DJ.c, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              dP.e.set({
                openEverythingMenuName: nJ.r.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, iP.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [sP(`${LP}changeLoadout`), (0, iP.jsx)(zJ.b, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, iP.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: fP.status
          })]
        })]
      })
    }

    function YJ(PP) {
      switch (PP) {
        case "self":
          return `${LP}diedSelf`;
        case "void":
          return `${LP}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var iJ = RP(2460);
    const WJ = [1, 0, 2],
      mJ = [`${LP}place1`, `${LP}place2`, `${LP}place3`],
      OJ = [`${LP}place1Short`, `${LP}place2Short`, `${LP}place3Short`],
      rJ = {
        streak: `${LP}reasonTimeUp_streak`,
        diamonds: `${LP}reasonTimeUp_diamonds`,
        kills: `${LP}reasonTimeUp_kills`
      },
      XJ = {
        streak: null,
        diamonds: `${LP}reasonTarget_diamonds`,
        kills: `${LP}reasonTarget_kills`
      };

    function oJ(PP) {
      let {
        store: JP
      } = PP;
      const RP = (0, YP.e)(JP, "roundEnd"),
        AP = (0, YP.e)(JP, "hud").wire,
        fP = (0, iJ.l)("localPlayerAlive"),
        sP = (0, vP.g)(RP.lobbyAt),
        SP = (0, pP.m)();
      return "roundEnd" !== RP.wire[0] || !AP || !fP || sP <= 0 || SP ? null : (0, iP.jsx)(NJ, {
        wire: RP.wire,
        hud: AP,
        lobbyAt: RP.lobbyAt,
        secondsLeft: sP
      }, RP.lobbyAt)
    }
    const NJ = (0, AP.memo)((function(PP) {
      let {
        wire: JP,
        hud: RP,
        lobbyAt: fP,
        secondsLeft: sP
      } = PP;
      const {
        t: SP
      } = (0, yP.A)(), [GP] = (0, AP.useState)((() => Math.max(0, fP - performance.now()))), lP = (0, pP.o)(), [, wP, IP, vP, , zP, xP, HP, DP, TP, , hP, YP, WP, mP, OP, rP, XP] = JP, [, , oP, NP, , cP, FP, kP] = RP, qP = "tdm" === oP, eP = PP => PP === FP ? SP(`${LP}teamYours`, {
        team: SP(nP[PP])
      }) : SP(nP[PP]);
      return (0, iP.jsxs)("div", {
        className: gP()("ShootingResults", "win" === wP ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${XP}ms`,
          "--lobbyElapsedMs": `${Math.max(0,XP-GP)}ms`
        },
        children: [(0, iP.jsx)(pP.h, {
          children: cJ(SP, JP, qP, kP, lP)
        }), (0, iP.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [qP && (0, iP.jsxs)(iP.Fragment, {
            children: [(0, iP.jsx)("span", {
              className: "ShootingResultsTeam",
              children: eP("Red")
            }), (0, iP.jsx)("b", {
              style: ZP("Red", "tdm"),
              children: HP
            }), (0, iP.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, iP.jsx)("b", {
              style: ZP("Blue", "tdm"),
              children: DP
            }), (0, iP.jsx)("span", {
              className: "ShootingResultsTeam",
              children: eP("Blue")
            })]
          }), !qP && ("win" === wP || "" !== zP) && (0, iP.jsxs)(iP.Fragment, {
            children: [(0, iP.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === wP ? SP(`${LP}youWonWith`) : SP(`${LP}playerWonWith`, {
                name: lP(zP)
              })
            }), (0, iP.jsx)("b", {
              style: ZP(vP, "ffa"),
              children: TP
            })]
          })]
        }), (0, iP.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: FJ(SP, xP, qP, aP(NP), cP)
        }), hP.length > 0 && (0, iP.jsx)("div", {
          className: "ShootingResultsPodium",
          children: WJ.filter((PP => PP < hP.length)).map((PP => (0, iP.jsx)(kJ, {
            entry: hP[PP],
            place: PP,
            mvp: hP[PP][0] === YP,
            tdm: qP
          }, PP)))
        }), !kP && (0, iP.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, iP.jsx)(pP.i, {
            value: String(WP),
            label: SP(`${LP}kills`)
          }), (0, iP.jsx)(pP.i, {
            value: String(mP),
            label: SP(`${LP}deaths`)
          }), (0, iP.jsx)(pP.i, {
            icon: (0, iP.jsx)(jP.b, {
              name: "crosshairs"
            }),
            value: String(OP),
            label: SP(`${LP}bestStreak`)
          }), (0, iP.jsx)(pP.i, {
            icon: (0, iP.jsx)(jP.b, {
              name: "coins"
            }),
            value: `+${rP}`,
            label: SP(`${LP}goldEarned`),
            gold: !0
          })]
        }), (0, iP.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, iP.jsx)("span", {
            children: SP(`${LP}backToLobby`, {
              seconds: String(sP)
            })
          }), (0, iP.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, iP.jsx)("i", {})
          })]
        })]
      })
    }));

    function cJ(PP, JP, RP, AP, fP) {
      const [, sP, SP, GP, , lP] = JP;
      return AP && RP ? PP(`${LP}teamWins`, {
        team: TP(GP) ? PP(nP[GP]) : GP
      }) : AP ? "" === lP ? PP(`${LP}matchOver`) : PP(`${LP}playerWins`, {
        name: fP(lP)
      }) : "win" === sP ? PP(`${LP}victory`) : RP || 0 === SP ? PP(`${LP}defeat`) : SP <= mJ.length ? PP(mJ[SP - 1]) : PP(`${LP}placeNth`, {
        place: String(SP)
      })
    }

    function FJ(PP, JP, RP, AP, fP) {
      switch (JP) {
        case "timeUp":
          return PP(rJ[AP]);
        case "target": {
          const JP = XJ[AP];
          return JP && fP > 0 ? PP(JP, {
            target: String(fP)
          }) : PP(`${LP}reasonTarget`)
        }
        case "lastTeam":
          return PP(RP ? `${LP}reasonLastTeam` : `${LP}reasonLastPlayer`)
      }
    }

    function kJ(PP) {
      let {
        entry: JP,
        place: RP,
        mvp: AP,
        tdm: fP
      } = PP;
      const {
        t: sP
      } = (0, yP.A)(), SP = (0, pP.o)(), [GP, lP, wP, IP, vP] = JP, zP = (0, pP.l)();
      return (0, iP.jsxs)("div", {
        className: gP()("ShootingPodiumCard", `Place${RP+1}`, {
          Mvp: AP,
          Mine: GP === zP,
          Team: fP
        }),
        style: fP ? ZP(wP, "tdm") : void 0,
        children: [AP && (0, iP.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, iP.jsx)(jP.b, {
            name: "crown"
          })
        }), (0, iP.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, iP.jsx)(pP.e, {
            playerId: GP
          })
        }), (0, iP.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [sP(OJ[RP]), AP && ` \xb7 ${sP(`${LP}mvp`)}`]
        }), (0, iP.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: SP(lP)
        }), (0, iP.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: sP(`${LP}podiumStats`, {
            kills: String(IP),
            score: String(vP)
          })
        })]
      })
    }

    function qJ(PP) {
      var JP, RP;
      let {
        store: fP,
        variation: sP
      } = PP;
      const GP = "lobby" !== (null !== (JP = null === (RP = (0, YP.e)(fP, "hud").wire) || void 0 === RP ? void 0 : RP[1]) && void 0 !== JP ? JP : "lobby");
      return (0, ZJ.c)(GP), (0, AP.useEffect)((() => (0, SP.Q)((PP => (0, iP.jsx)(aJ, {
        store: fP,
        variation: sP,
        state: PP
      })))), [fP, sP]), (0, iP.jsx)(oJ, {
        store: fP
      })
    }

    function eJ(PP) {
      return (0, iP.jsxs)(iP.Fragment, {
        children: [(0, iP.jsx)(LJ, {
          ...PP
        }), (0, iP.jsx)(qJ, {
          ...PP
        }), (0, iP.jsx)(qP, {
          ...PP
        })]
      })
    }
    const dJ = "CubeWarfareUi",
      KJ = "CubeWarfareFfa",
      BJ = function(PP, JP, RP, sP) {
        let {
          localPlayerId: IP
        } = sP;
        const gP = new NP,
          jP = "tdm" === RP ? "tdm" : "ffa";
        let vP = null,
          yP = null,
          zP = null;
        return {
          onCreate: PP => {
            document.body.classList.add(dJ), document.body.classList.toggle(KJ, "ffa" === jP), yP = new lP.b(PP, IP), zP = (0, wP.e)(PP), vP = (0, SP.R)((0, AP.createElement)(AP.Fragment, null, (0, AP.createElement)(GP.b, {
              controller: yP
            }), (0, AP.createElement)(eJ, {
              store: gP,
              votes: zP,
              variation: jP
            })), {
              content: (0, AP.createElement)(OP, {
                store: gP,
                variation: jP
              })
            })
          },
          onClose: () => {
            var PP, JP, RP;
            document.body.classList.remove(dJ, KJ), null === (PP = vP) || void 0 === PP || PP(), vP = null, null === (JP = yP) || void 0 === JP || JP.dispose(), yP = null, null === (RP = zP) || void 0 === RP || RP.dispose(), zP = null
          },
          onAfterRender: (PP, JP) => {
            var RP;
            null === (RP = yP) || void 0 === RP || RP.frame(JP.cameraHeading)
          },
          onReceivedMessageFromServer: (PP, JP) => {
            if (gP.Xg(PP, JP), PP === fP) {
              var RP;
              const PP = gP.get("lobby").wire;
              null === (RP = zP) || void 0 === RP || RP.onCards("lobby" === PP[0] ? PP[9] : [])
            }
          }
        }
      }
  },
  43384: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(40473),
      SP = RP(1536);

    function GP(PP) {
      let {
        place: JP,
        hidden: RP = !1,
        children: AP
      } = PP;
      return "OverHotbar" !== JP ? (0, SP.jsx)("div", {
        className: fP()("ClientGameCentreSlot", JP, {
          Hidden: RP
        }),
        children: AP
      }) : (0, SP.jsx)(sP.f, {
        children: (0, SP.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, SP.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: AP
          })
        })
      })
    }
  },
  43620: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(71),
      fP = RP(1536);
    const sP = (0, AP.memo)((function(PP) {
      let {
        controller: JP
      } = PP;
      return (0, fP.jsxs)("div", {
        className: "DamageFeedback",
        ref: JP.bindElement,
        children: [(0, fP.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, fP.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, fP.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43615: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP
    });
    var AP = RP(3884),
      fP = RP(23);
    const sP = "DamageFeedbackArcsShown",
      SP = .45,
      GP = .2;
    class lP {
      constructor(PP, JP) {
        let {
          arcs: RP = !0,
          edgeGlow: AP = !0,
          lowHealthShade: sP = !0,
          enabled: SP = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = PP, this.localPlayerId = JP, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Zs = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = PP => {
          var JP, RP;
          this.clearHits(), this.root = PP, this.lowLayer = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".DamageFeedbackLow")) && void 0 !== JP ? JP : null, this.arcLayer = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".DamageFeedbackArcs")) && void 0 !== RP ? RP : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: RP,
          edgeGlow: AP,
          lowHealthShade: sP
        }, this.enabled = SP, this.token = fP.m.subscribe("damagedByOtherPlayer", (PP => {
          let {
            direction: JP,
            Ls: RP
          } = PP;
          this.onHurt(JP, RP)
        })), this.syncHealth(), this.showCustomDamage()
      }
      lD(PP) {
        PP !== this.enabled && (this.enabled = PP, this.showCustomDamage(), PP || this.clearHits(), this.showRoot())
      }
      frame(PP) {
        this.syncHealth(), this.cameraHeading = PP;
        for (const JP of this.arcs) this.drawArcAngle(JP)
      }
      dispose() {
        fP.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(sP)
      }
      showCustomDamage() {
        document.body.classList.toggle(sP, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var PP;
        const JP = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          RP = null !== (PP = null === JP || void 0 === JP ? void 0 : JP.watchingId) && void 0 !== PP ? PP : null;
        RP !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = RP);
        const fP = (0, AP.g)(JP, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          sP = (0, AP.g)(JP, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          SP = (0, AP.g)(JP, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(fP, this.readHealth) && Object.is(sP, this.readShield) && Object.is(SP, this.readMaxHealth)) return;
        if (this.readHealth = fP, this.readShield = sP, this.readMaxHealth = SP, null === fP || void 0 === fP || !SP) return this.lastHealthPool = null, this.maxHealth = null, this.Zs = 1, this.dead = !1, void this.drawLow();
        const GP = fP + (null !== sP && void 0 !== sP ? sP : 0);
        if (null !== this.lastHealthPool && GP < this.lastHealthPool) {
          const PP = performance.now(),
            JP = (this.lastHealthPool - GP) / SP;
          this.lastDrop = PP - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + JP,
            at: this.lastDrop.at
          } : {
            frac: JP,
            at: PP
          }
        }
        this.dead = fP <= 0, this.dead && this.clearHits(), this.lastHealthPool = GP, this.maxHealth = SP, this.Zs = fP > 0 ? fP / SP : 1, this.drawLow()
      }
      onHurt(PP, JP) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const RP = Math.min(1, this.takeDamageFrac(JP) / .3);
        null !== PP && this.parts.arcs && this.showArc(PP, RP), this.parts.edgeGlow && this.flashEdge(null === PP ? null : PP - this.cameraHeading, .4 + .6 * RP)
      }
      takeDamageFrac(PP) {
        if (void 0 !== PP && this.maxHealth) return PP / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: JP
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, JP
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const PP = IP((SP - this.Zs) / .25),
          JP = IP((GP - this.Zs) / .15000000000000002),
          RP = this.Zs < SP;
        this.lowLayer.classList.toggle("Active", RP), this.lowLayer.classList.toggle("Critical", this.Zs < GP), this.lowLayer.style.opacity = String(RP ? .55 + .3 * PP + .15 * JP : 0)
      }
      showArc(PP, JP) {
        var RP, AP;
        if (!this.arcLayer) return;
        let fP = this.arcs.find((JP => wP(JP.direction, PP) < .6));
        if (!fP) {
          const JP = document.createElement("div");
          JP.className = "DamageFeedbackArc", JP.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(JP), fP = {
            element: JP,
            direction: PP,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(fP)
        }
        fP.direction = PP, this.drawArcAngle(fP);
        const sP = fP.fade ? Number(getComputedStyle(fP.element).opacity) : 0;
        null === (RP = fP.fade) || void 0 === RP || RP.cancel(), null === (AP = fP.pop) || void 0 === AP || AP.cancel(), fP.element.style.opacity = "1";
        const SP = fP.element.animate([{
          opacity: sP
        }, {
          opacity: 1
        }], 144);
        fP.fade = SP, fP.pop = fP.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * JP
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const GP = fP;
        SP.onfinish = () => {
          if (GP.fade !== SP) return;
          const PP = GP.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          PP.startTime = SP.startTime, GP.fade = PP, PP.onfinish = () => {
            GP.fade === PP && (GP.element.remove(), gP(this.arcs, GP))
          }
        }
      }
      drawArcAngle(PP) {
        const JP = PP.direction - this.cameraHeading;
        (null === PP.drawnAngle || Math.abs(JP - PP.drawnAngle) > .005) && (PP.drawnAngle = JP, PP.element.style.rotate = `${JP}rad`)
      }
      flashEdge(PP, JP) {
        var RP, AP, fP;
        if (!this.root) return;
        let sP = this.flashes.find((JP => null === JP.angle || null === PP ? JP.angle === PP : wP(JP.angle, PP) < .5));
        if (!sP) {
          const JP = document.createElement("div");
          JP.className = "DamageFeedbackFlash";
          const RP = JP.appendChild(document.createElement("div"));
          RP.className = "DamageFeedbackFlashGlow", this.root.insertBefore(JP, this.arcLayer), sP = {
            element: JP,
            glow: RP,
            angle: PP,
            level: 0,
            animation: null
          }, this.flashes.push(sP)
        }
        const SP = null === (RP = sP.animation) || void 0 === RP || null === (AP = RP.effect) || void 0 === AP ? void 0 : AP.getComputedTiming().progress,
          GP = null === SP || void 0 === SP ? 0 : sP.level * (1 - SP);
        sP.level = Math.min(1, Math.max(JP, GP + .6 * JP)), sP.angle = PP;
        const {
          x: lP,
          y: IP,
          rx: jP,
          ry: vP
        } = function(PP, JP) {
          const RP = window.innerWidth,
            AP = window.innerHeight;
          if (null === PP) return {
            x: RP / 2,
            y: AP / 2,
            rx: 0,
            ry: 0
          };
          const fP = Math.sin(PP),
            sP = -Math.cos(PP),
            SP = RP / 2 / Math.max(1e-6, Math.abs(fP)),
            GP = AP / 2 / Math.max(1e-6, Math.abs(sP)),
            lP = Math.min(SP, GP),
            wP = Math.round(RP / 2 + fP * lP),
            IP = Math.round(AP / 2 + sP * lP),
            gP = AP / 100 * (.85 + .25 * JP),
            jP = SP <= GP,
            vP = Math.round((jP ? 30 : 74) * gP),
            yP = Math.round((jP ? 58 : 26) * gP);
          return {
            x: wP,
            y: IP,
            rx: vP,
            ry: yP
          }
        }(PP, sP.level), {
          style: yP
        } = sP.glow;
        sP.glow.classList.toggle("Everywhere", null === PP), yP.setProperty("--glowX", `${lP}px`), yP.setProperty("--glowY", `${IP}px`), yP.setProperty("--glowRx", `${jP}px`), yP.setProperty("--glowRy", `${vP}px`), sP.element.style.transformOrigin = `${lP}px ${IP}px`, null === (fP = sP.animation) || void 0 === fP || fP.cancel();
        const zP = sP.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: sP.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * sP.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * sP.level
        });
        sP.animation = zP;
        const pP = sP;
        zP.onfinish = () => {
          pP.animation === zP && (pP.element.remove(), gP(this.flashes, pP))
        }
      }
      clearHits() {
        for (const AP of this.arcs) {
          var PP, JP;
          null === (PP = AP.fade) || void 0 === PP || PP.cancel(), AP.fade = null, null === (JP = AP.pop) || void 0 === JP || JP.cancel(), AP.element.remove()
        }
        this.arcs.length = 0;
        for (const AP of this.flashes) {
          var RP;
          null === (RP = AP.animation) || void 0 === RP || RP.cancel(), AP.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function wP(PP, JP) {
      return Math.abs(Math.atan2(Math.sin(PP - JP), Math.cos(PP - JP)))
    }

    function IP(PP) {
      return Math.max(0, Math.min(1, PP))
    }

    function gP(PP, JP) {
      const RP = PP.indexOf(JP); - 1 !== RP && PP.splice(RP, 1)
    }
  },
  43364: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(2460),
      fP = RP(43350),
      sP = RP(1536);

    function SP(PP) {
      let {
        status: JP,
        cards: RP
      } = PP;
      const SP = (0, AP.l)("localPlayerAlive");
      return (0, fP.m)() ? null : (0, sP.jsxs)(sP.Fragment, {
        children: [JP, SP && RP]
      })
    }
  },
  43366: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => zP,
      d: () => xP,
      h: () => vP,
      j: () => pP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1706),
      GP = RP(37305),
      lP = RP(40511),
      wP = RP(16),
      IP = RP(1442),
      gP = RP(1536);
    const jP = 10;

    function vP(PP) {
      let {
        waiting: JP,
        startsAt: RP,
        children: fP
      } = PP;
      const [sP, SP] = (0, AP.useState)(null), [lP, wP] = (0, AP.useState)(null), {
        top: IP
      } = (0, GP.s)(sP, lP);
      return (0, gP.jsx)("div", {
        ref: wP,
        className: "LobbyStatusContainer",
        style: null === IP ? void 0 : {
          top: IP
        },
        children: (0, gP.jsxs)("div", {
          ref: SP,
          className: "LobbyStatus",
          children: [(0, gP.jsx)(yP, {
            waiting: JP,
            startsAt: RP
          }), void 0 !== fP && (0, gP.jsx)("div", {
            className: "LobbyStatusRow",
            children: fP
          })]
        })
      })
    }

    function yP(PP) {
      let {
        waiting: JP,
        startsAt: RP
      } = PP;
      const {
        t: AP
      } = (0, IP.A)(), fP = (0, lP.g)(JP ? 0 : RP);
      return (0, gP.jsxs)("div", {
        className: "LobbyCountdown",
        children: [JP && (0, gP.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: AP("clientGameLobby:waiting")
        }), !JP && (0, gP.jsxs)(gP.Fragment, {
          children: [(0, gP.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: AP("clientGameLobby:startingIn")
          }), (0, gP.jsx)("span", {
            className: sP()("LobbyCountdownTime", {
              Soon: fP < jP
            }),
            children: (0, lP.b)(fP)
          })]
        })]
      })
    }

    function zP(PP) {
      let {
        count: JP,
        cap: RP,
        mine: AP,
        style: fP,
        label: SP,
        className: GP,
        title: lP
      } = PP;
      const {
        t: wP
      } = (0, IP.A)();
      return (0, gP.jsxs)("span", {
        className: sP()("LobbyPad", GP, {
          Mine: AP,
          Full: JP >= RP
        }),
        style: fP,
        title: lP,
        children: [SP, (0, gP.jsx)("span", {
          className: "LobbyPadCount",
          children: wP("clientGameLobby:teamCount", {
            count: JP,
            cap: RP
          })
        })]
      })
    }

    function pP(PP) {
      let {
        onPad: JP
      } = PP;
      const {
        t: RP
      } = (0, IP.A)(), {
        isTouchScreen: AP
      } = (0, wP.q)(["isTouchScreen"]);
      return (0, gP.jsx)("span", {
        className: "LobbyTeamHint",
        children: RP(AP ? "clientGameLobby:teamHintTouch" : JP ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function xP(PP) {
      let {
        count: JP,
        max: RP
      } = PP;
      const {
        t: AP
      } = (0, IP.A)();
      return (0, gP.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, gP.jsx)(SP.b, {
          name: "user-group"
        }), AP("clientGameLobby:players", {
          count: JP,
          max: RP
        })]
      })
    }
  },
  43338: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      e: () => lP
    });
    var AP = RP(43340),
      fP = RP(42420),
      sP = RP(23);
    const SP = "clientGame:mapVote";
    class GP {
      constructor(PP, JP) {
        this.lg = PP, this.api = JP, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = PP => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: PP
          }), this.flush()
        }, this.addMap = (PP, JP) => {
          this.api.sendMessageToServer(AP.g, {
            lobbyMapKey: PP,
            shownPrice: JP
          })
        }, this.showAddMap = PP => {
          this.api.sendMessageToServer(AP.k, {
            shown: PP
          })
        }, this.setHidden = PP => {
          this.set({
            ...this.view,
            hidden: PP
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(PP) {
        const JP = PP.map((PP => PP[0])).join("\n");
        if (JP !== this.cardsKey) return this.cardsKey = JP, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const RP = this.view.pending;
        if (null === RP) return;
        const AP = PP.find((PP => PP[0] === RP));
        (!AP || AP[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const PP = this.view.pending;
        this.unsent && null !== PP && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(AP.l, {
          lobbyMapKey: PP
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== PP || this.set({
            ...this.view,
            pending: null
          })
        }), fP.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(PP) {
        this.view = PP, this.lg(PP)
      }
    }

    function lP(PP) {
      return new GP((PP => {
        sP.m.lg(SP, PP, !0)
      }), PP)
    }
  },
  43370: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jJ
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(43340),
      GP = RP(40473),
      lP = RP(1706),
      wP = RP(37115),
      IP = RP(2486),
      gP = RP(2475),
      jP = RP(6957),
      vP = RP(3816),
      yP = RP(2367),
      zP = RP(6177),
      pP = RP(4739),
      xP = RP(1781),
      LP = RP(1548),
      HP = RP(1554),
      ZP = RP(16),
      nP = RP(2460),
      DP = RP(1442),
      TP = RP(1817),
      hP = RP(43338),
      aP = RP(997),
      YP = RP(151);
    const iP = {
      [SP.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: aP.s
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function WP(PP) {
      var JP;
      let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iP;
      return null !== (JP = (0, YP.b)(RP, PP)) && void 0 !== JP ? JP : null
    }
    var mP = RP(42420),
      OP = RP(2060),
      rP = RP(4278);
    var XP = RP(3825),
      oP = RP(2404),
      NP = RP(1600),
      cP = RP(1500),
      FP = RP(4214),
      kP = RP(1536);
    const qP = 1e4,
      eP = 6e4;
    let dP = null;

    function KP() {
      var PP, JP;
      return null !== (PP = null === (JP = WP(SP.c)) || void 0 === JP ? void 0 : JP.price) && void 0 !== PP ? PP : null
    }

    function BP(PP, JP, RP, fP) {
      const {
        t: sP
      } = (0, DP.A)(), [GP, lP] = (0, AP.useState)(!1), [wP, IP] = (0, AP.useState)(!1), gP = fP && "open" === (null === PP || void 0 === PP ? void 0 : PP[0]) ? PP[1] : null, jP = fP && "pending" === (null === PP || void 0 === PP ? void 0 : PP[0]);
      (0, AP.useEffect)((() => {
        if (!fP) return;
        JP.showAddMap(!0);
        const PP = setInterval((() => {
          JP.showAddMap(!0)
        }), qP);
        return () => {
          clearInterval(PP), JP.showAddMap(!1)
        }
      }), [fP, JP]), (0, AP.useEffect)((() => {
        if (!wP) return;
        const PP = setTimeout((() => {
          IP(!1)
        }), mP.b);
        return () => {
          clearTimeout(PP)
        }
      }), [wP, PP]);
      const vP = jP || void 0 !== PP && null !== PP && "open" !== PP[0];
      (0, AP.useEffect)((() => {
        vP && wP && IP(!1)
      }), [vP, wP]), (0, AP.useEffect)((() => {
        null === gP && lP(!1)
      }), [gP]);
      return {
        maps: gP,
        adding: jP || wP,
        pickerOpen: GP && null !== gP,
        pressAdd: () => {
          (0, OP.i)({
            id: "map_vote.add_map"
          }), lP(!0)
        },
        pressBack: () => {
          (0, OP.i)({
            id: "map_vote.add_map_back"
          }), lP(!1)
        },
        buy: PP => {
          const [AP, fP, GP] = PP;
          (0, OP.i)({
            id: "map_vote.add_map_pick",
            value: AP
          });
          const wP = function() {
            var PP, JP;
            const RP = null !== (PP = null === (JP = FP.premiumCurrencyWalletStore.getState().data) || void 0 === JP ? void 0 : JP.balance) && void 0 !== PP ? PP : null,
              AP = KP();
            if (null === RP || null === AP) return null;
            return RP < AP ? "short" : "decline"
          }();
          (async function(PP, JP, RP) {
            const AP = WP(PP);
            return null === AP ? null : await (0, rP.i)(JP, RP, AP.price, `inGameItem:${PP}`) ? AP.price : null
          })(SP.c, sP("mapPick:confirmTitle", {
            map: fP
          }), (0, kP.jsx)(QP, {
            name: fP,
            src: `/textures/games/${RP}/${GP}`
          })).then((PP => {
            (0, OP.i)({
              id: "map_vote.add_map_confirm",
              value: null !== PP ? "buy" : null !== wP && void 0 !== wP ? wP : "unknown"
            }), null !== PP && (lP(!1), IP(!0), JP.addMap(AP, PP))
          }))
        }
      }
    }

    function QP(PP) {
      let {
        name: JP,
        src: RP
      } = PP;
      const {
        t: AP
      } = (0, DP.A)();
      return (0, kP.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, kP.jsx)("img", {
          alt: "",
          src: RP
        }), (0, kP.jsx)("div", {
          className: "MapAddConfirmName",
          children: JP
        }), (0, kP.jsx)("div", {
          className: "MapAddConfirmText",
          children: AP("mapPick:confirmText")
        })]
      })
    }

    function CP(PP) {
      let {
        price: JP
      } = PP;
      return (0, kP.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, kP.jsx)(XP.g, {}), JP]
      })
    }

    function MP(PP) {
      let {
        adding: JP,
        price: RP,
        onOpen: AP
      } = PP;
      const {
        t: fP
      } = (0, DP.A)();
      return (0, kP.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: JP,
        ...(0, TP.f)(AP, "pointerup"),
        children: [(0, kP.jsx)(lP.b, {
          name: "plus"
        }), fP(JP ? "mapPick:adding" : "mapPick:addMapShort"), !JP && (0, kP.jsx)(CP, {
          price: RP
        })]
      })
    }

    function UP(PP) {
      let {
        maps: JP,
        imageDir: RP,
        onPick: AP,
        onBack: fP
      } = PP;
      const {
        t: sP
      } = (0, DP.A)();
      return (0, kP.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, kP.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, kP.jsx)("span", {
            className: "MapVoteTitle",
            children: sP("mapPick:pickTitle")
          }), (0, kP.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, TP.f)(fP, "pointerup"),
            children: [(0, kP.jsx)(lP.b, {
              name: "arrow-left"
            }), sP("mapPick:back")]
          })]
        }), (0, kP.jsx)("div", {
          className: "MapAddPickerMaps",
          children: JP.map((PP => {
            const [JP, fP, sP] = PP;
            return (0, kP.jsx)(tP, {
              name: fP,
              src: `/textures/games/${RP}/${sP}`,
              onPick: () => {
                AP(PP)
              }
            }, JP)
          }))
        })]
      })
    }

    function tP(PP) {
      let {
        name: JP,
        src: RP,
        onPick: fP
      } = PP;
      const [sP, SP] = (0, AP.useState)(!1);
      return (0, kP.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, TP.f)(fP, "pointerup"),
        children: [(0, kP.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !sP && (0, kP.jsx)("img", {
            alt: "",
            src: RP,
            onError: () => {
              SP(!0)
            }
          })
        }), (0, kP.jsx)("span", {
          className: "MapAddPickerMapName",
          children: JP
        })]
      })
    }

    function bP(PP) {
      var JP;
      let {
        addedBy: RP
      } = PP;
      const {
        t: AP
      } = (0, DP.A)(), fP = null === (JP = (0, nP.l)("players").byId[RP]) || void 0 === JP ? void 0 : JP.name, sP = fP ? AP("mapPick:addedBy", {
        player: (0, cP.h)(fP, oP.gameBridge.latest("hiddenPlayerNames"))
      }) : AP("mapPick:addedTag");
      return (0, kP.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, kP.jsx)(lP.b, {
          name: "plus"
        }), (0, kP.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: sP
        })]
      })
    }
    var VP = RP(4003),
      EP = RP(2556),
      uP = RP(5573),
      PJ = RP(1348),
      JJ = RP(23);
    const RJ = 4,
      AJ = 1e3,
      fJ = [".LobbyStatus"],
      sJ = [...fJ, ".ChatIconWrapper", ".ChatInputWrapper"],
      SJ = [...sJ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      GJ = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      lJ = [...GJ, ".HotBarContainer.Touch .TouchInventoryKey"];
    const wJ = "mapVoteStrip",
      IJ = 8;

    function gJ() {
      const PP = (0, LP.o)();
      return 1 === PP.length && PP[0] === wJ && ((0, LP.p)(wJ), !0)
    }

    function jJ(PP) {
      var JP, RP, fP, jP, vP;
      let {
        maps: LP,
        myVoteWeight: nP,
        votes: YP,
        imageDir: iP,
        mutationLabel: WP,
        className: mP,
        mapAdd: rP
      } = PP;
      const {
        t: XP
      } = (0, DP.A)(), oP = nP > 1, cP = (0, IP.e)(), FP = !oP && cP, [qP, QP] = (0, AP.useState)(null), CP = (0, xP.l)(hP.d, YP.getView()), {
        isTouchScreen: tP,
        openInGameMenuName: bP,
        openEverythingMenuName: IJ,
        loadingOverlayVisible: jJ
      } = (0, ZP.q)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), yJ = function(PP, JP) {
        const [RP, fP] = (0, AP.useState)(null);
        return (0, AP.useLayoutEffect)((() => {
          if (!PP) return;
          const RP = () => {
            const RP = PP.getBoundingClientRect(),
              AP = PP => [...document.querySelectorAll(PP.join(","))].flatMap((PP => {
                const JP = PP.getBoundingClientRect(),
                  AP = (JP.left + JP.right) / 2,
                  fP = (0, EP.e)(PP) && !PP.closest(".HudPreviewStage");
                return JP.width > 0 && JP.height > 0 && AP > RP.left && AP < RP.right && fP ? [JP] : []
              })),
              sP = JP && matchMedia("(orientation: portrait)").matches,
              SP = JP && ((0, PJ.m)(window.innerWidth, window.innerHeight) || matchMedia(PJ.e).matches);
            let GP = sP ? sJ : fJ;
            SP && (GP = SJ);
            let lP = 0;
            for (const PP of AP(GP)) lP = Math.max(lP, PP.bottom);
            let wP = sP && !SP ? window.innerHeight / 2 : window.innerHeight;
            for (const PP of AP(SP ? GJ : lJ)) wP = Math.min(wP, PP.top);
            const IP = {
              top: lP + RJ,
              bottom: Math.max(lP + RJ, wP - RJ)
            };
            fP((PP => (null === PP || void 0 === PP ? void 0 : PP.top) === IP.top && PP.bottom === IP.bottom ? PP : IP))
          };
          let AP = 0;
          const sP = () => {
            cancelAnimationFrame(AP), AP = requestAnimationFrame(RP)
          };
          RP();
          const SP = setInterval(RP, AJ);
          window.addEventListener("resize", sP);
          const GP = [(0, JJ.o)(VP.f, sP), (0, JJ.o)(uP.e, sP)];
          return () => {
            clearInterval(SP), cancelAnimationFrame(AP), window.removeEventListener("resize", sP);
            for (const PP of GP) PP()
          }
        }), [PP, JP]), RP
      }(qP, tP), zJ = function() {
        const PP = !1,
          [JP, RP] = (0, AP.useState)(!0 === dP);
        return (0, AP.useEffect)((() => {
          let PP = !0;
          return (0, NP.m)(aP.s, {
            maxAgeMs: eP
          }).catch((() => null)).then((JP => {
            dP = null !== JP && void 0 !== JP ? JP : dP, PP && RP(!0 === dP)
          })), () => {
            PP = !1
          }
        }), [PP]), JP
      }(), pJ = BP(rP, YP, iP, zJ), xJ = KP(), LJ = zJ && null !== xJ && (null !== pJ.maps || pJ.adding), HJ = null !== bP || null !== IJ;
      ! function(PP) {
        const JP = (0, AP.useRef)(!1);
        (0, AP.useEffect)((() => {
          PP && !JP.current && (JP.current = !0, (0, OP.i)({
            id: "map_vote.add_map_shown"
          }))
        }), [PP])
      }(LJ && !pJ.adding && !CP.hidden && !jJ && !HJ);
      const ZJ = (0, pP.d)(),
        nJ = !tP && !CP.hidden && !HJ && !ZJ;
      (0, zP.e)(!0, nJ, wJ, !0);
      const DJ = nJ && !jJ;
      (0, AP.useEffect)((() => {
        if (!DJ) return;
        const PP = PP => {
          var JP;
          PP.isTrusted && "mouse" === PP.pointerType && PP.target === (null === (JP = (0, HP.U)().gameRender()) || void 0 === JP ? void 0 : JP.canvas) && gJ() && YP.setHidden(!0)
        };
        return window.addEventListener("pointerdown", PP, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", PP, {
            capture: !0
          })
        }
      }), [DJ, YP]);
      const TJ = FP && !jJ;
      (0, AP.useEffect)((() => {
        TJ && (0, gP.e)()
      }), [TJ]);
      const hJ = null !== (JP = null !== (RP = CP.pending) && void 0 !== RP ? RP : null === (fP = LP.find((PP => PP[6]))) || void 0 === fP ? void 0 : fP[0]) && void 0 !== JP ? JP : null,
        aJ = null !== (jP = null === (vP = LP.find((PP => PP[0] === hJ))) || void 0 === vP ? void 0 : vP[1]) && void 0 !== jP ? jP : null;
      return jJ ? null : CP.hidden ? (0, kP.jsx)(GP.f, {
        children: (0, kP.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, TP.f)((() => {
            YP.setHidden(!1)
          }), "pointerup"),
          children: [(0, kP.jsx)("span", {
            className: "MapVoteChipLabel",
            children: XP("clientGameLobby:mapVote")
          }), (0, kP.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== aJ && void 0 !== aJ ? aJ : XP("clientGameLobby:notVoted")
          }), !tP && (0, kP.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [XP("clientGameLobby:voteInShop"), (0, kP.jsx)(yP.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, kP.jsx)(lP.b, {
            name: "angle-up"
          })]
        })
      }) : (0, kP.jsx)("div", {
        className: sP()("MapVoteOverlay", {
          Touch: tP
        }),
        style: null === yJ ? void 0 : {
          top: yJ.top,
          height: yJ.bottom - yJ.top
        },
        children: (0, kP.jsxs)("div", {
          ref: QP,
          className: sP()("MapVoteStrip", mP, {
            Touch: tP
          }),
          children: [(0, kP.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, kP.jsx)("span", {
              className: "MapVoteTitle",
              children: XP("clientGameLobby:voteTitle")
            }), (0, kP.jsx)("span", {
              className: "MapVoteHint",
              children: XP("clientGameLobby:voteHint")
            }), FP && (0, kP.jsx)(wP.d, {
              title: XP("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, gP.d)()
              }
            }), LJ && (0, kP.jsx)(MP, {
              adding: pJ.adding,
              price: xJ,
              onOpen: () => {
                pJ.adding || pJ.pressAdd()
              }
            }), (0, kP.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, TP.f)((() => {
                YP.setHidden(!0)
              }), "pointerup"),
              children: [XP("clientGameLobby:hide"), (0, kP.jsx)(lP.b, {
                name: "angle-down"
              })]
            })]
          }), oP && (0, kP.jsx)("div", {
            className: "MapVoteHyperLine",
            children: XP("hyperMapVote:yourVoteCounts")
          }), pJ.pickerOpen && null !== pJ.maps && (0, kP.jsx)(UP, {
            maps: pJ.maps,
            imageDir: iP,
            onPick: pJ.buy,
            onBack: pJ.pressBack
          }), (0, kP.jsx)("div", {
            className: "MapVoteCards",
            hidden: pJ.pickerOpen,
            style: {
              "--map-cards": LP.length
            },
            children: LP.map(((PP, JP) => (0, kP.jsx)(vJ, {
              map: PP,
              chance: (0, SP.m)(LP, JP),
              mine: hJ === PP[0],
              onVote: PP => {
                YP.vote(PP), gJ()
              },
              showHeads: !tP,
              imageDir: iP,
              mutationLabel: WP(PP[3]),
              addShown: zJ
            }, PP[0])))
          })]
        })
      })
    }

    function vJ(PP) {
      let {
        map: JP,
        chance: RP,
        mine: fP,
        onVote: SP,
        showHeads: GP,
        imageDir: wP,
        mutationLabel: IP,
        addShown: gP
      } = PP;
      const {
        t: vP
      } = (0, DP.A)(), [yP, zP, pP, , xP, , , LP, HP, ZP] = JP, [nP, hP] = (0, AP.useState)(!1);
      return (0, kP.jsxs)("button", {
        type: "button",
        className: sP()("MapVoteCard", {
          Mine: fP
        }),
        "aria-pressed": fP,
        ...(0, TP.f)((() => {
          fP || SP(yP)
        }), "pointerup"),
        children: [(0, kP.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== HP && (0, kP.jsx)(jP.e, {
            game: {
              schematicId: HP
            }
          }), null === HP && !nP && (0, kP.jsx)("img", {
            alt: "",
            src: `/textures/games/${wP}/${pP}`,
            onError: () => {
              hP(!0)
            }
          }), xP && (0, kP.jsx)("span", {
            className: "MapVoteCardNew",
            children: vP("clientGameLobby:new")
          }), ZP && gP && (0, kP.jsx)(bP, {
            addedBy: ZP
          }), null !== IP && (0, kP.jsx)("span", {
            className: "MapVoteCardMutation",
            children: IP
          }), !fP && (0, kP.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: vP("clientGameLobby:vote")
          }), fP && (0, kP.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, kP.jsx)(lP.b, {
              name: "check"
            })
          })]
        }), (0, kP.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, kP.jsx)("span", {
            className: "MapVoteCardName",
            children: zP
          }), (0, kP.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [LP.length, (0, kP.jsx)(lP.b, {
              name: "user"
            })]
          })]
        }), (0, kP.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, kP.jsx)("i", {
            style: {
              width: `${RP}%`
            }
          })
        }), (0, kP.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [GP && (0, kP.jsx)(yJ, {
            voters: LP
          }), (0, kP.jsx)("span", {
            className: "MapVoteCardChance",
            children: vP("clientGameLobby:chance", {
              percent: RP
            })
          })]
        })]
      })
    }

    function yJ(PP) {
      let {
        voters: JP
      } = PP;
      const RP = (0, nP.l)("players");
      return (0, kP.jsx)("span", {
        className: "MapVoteCardHeads",
        children: JP.slice(0, IJ).map((PP => {
          var JP;
          const AP = null === (JP = RP.byId[PP]) || void 0 === JP ? void 0 : JP.cosmetics;
          return AP && (0, kP.jsx)(vP.b, {
            cosmetics: AP
          }, PP)
        }))
      })
    }
  },
  43347: (PP, JP, RP) => {
    RP.d(JP, {
      f: () => jP,
      b: () => yP,
      c: () => vP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1706),
      SP = RP(1784),
      GP = RP(6166),
      lP = RP(6963),
      wP = RP(3902),
      IP = RP(43350),
      gP = RP(1536);

    function jP(PP) {
      let {
        titleId: JP,
        title: RP,
        meta: AP,
        leading: lP,
        className: IP,
        children: jP,
        footer: vP
      } = PP;
      return (0, gP.jsx)(GP.e, {
        close: wP.s,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, gP.jsxs)("section", {
          className: fP()("MatchBoard", IP),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": JP,
          children: [(0, gP.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [lP, (0, gP.jsxs)("h2", {
              id: JP,
              className: "SmallTextBold",
              children: [(0, gP.jsx)(sP.b, {
                name: "list"
              }), RP]
            }), (0, gP.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: AP
            }), (0, gP.jsx)(SP.g, {
              className: "MatchBoardClose",
              onClick: wP.s
            })]
          }), (0, gP.jsx)("div", {
            className: "MatchBoardColumns",
            children: jP
          }), vP && (0, gP.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: vP
          })]
        })
      })
    }

    function vP(PP) {
      let {
        columns: JP,
        teamStyle: RP,
        rows: AP,
        getRowKey: sP,
        renderRow: SP,
        className: GP
      } = PP;
      return (0, gP.jsx)("div", {
        className: fP()("MatchBoardColumn", GP),
        style: RP,
        children: (0, gP.jsx)(lP.c, {
          className: fP()("MatchBoardTable", {
            Team: void 0 !== RP
          }),
          columns: JP,
          rows: AP,
          getRowKey: sP,
          renderRow: SP
        })
      })
    }

    function yP(PP) {
      let {
        playerId: JP,
        name: RP,
        mine: AP,
        dead: sP,
        values: SP,
        lead: GP,
        note: lP,
        style: wP
      } = PP;
      return (0, gP.jsxs)("tr", {
        className: fP()({
          Mine: AP,
          Dead: sP
        }),
        style: wP,
        children: [(0, gP.jsx)("td", {
          children: (0, gP.jsxs)("span", {
            className: "MatchBoardName",
            children: [GP, (0, gP.jsx)(IP.e, {
              playerId: JP
            }), (0, gP.jsx)("span", {
              className: "MatchBoardNameText",
              children: RP
            }), lP && (0, gP.jsx)("small", {
              className: "MatchBoardNote",
              children: lP
            })]
          })
        }), SP.map(((PP, JP) => (0, gP.jsx)("td", {
          children: PP
        }, JP)))]
      })
    }
  },
  43411: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1706),
      SP = RP(1536);
    const GP = 19,
      lP = 2 * Math.PI * GP;

    function wP(PP) {
      let {
        secondsLeft: JP,
        totalSeconds: RP,
        done: AP,
        className: wP
      } = PP;
      const IP = RP > 0 ? Math.min(1, JP / RP) : 0;
      return (0, SP.jsxs)("div", {
        className: fP()("MatchCountdownRing", wP),
        children: [(0, SP.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, SP.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: GP
          }), (0, SP.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: GP,
            strokeDasharray: lP,
            strokeDashoffset: lP * (1 - (AP ? 0 : IP))
          })]
        }), (0, SP.jsxs)("b", {
          className: "FullyFancyText",
          children: [AP && (0, SP.jsx)(sP.b, {
            name: "check"
          }), !AP && JP]
        })]
      })
    }
  },
  43405: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP
    });
    var AP = RP(1706),
      fP = RP(43411),
      sP = RP(43350),
      SP = RP(1536);

    function GP(PP) {
      let {
        killerId: JP,
        eyebrow: RP,
        title: GP,
        detail: lP,
        state: wP
      } = PP;
      return (0, SP.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== JP && (0, SP.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, SP.jsx)(sP.e, {
            playerId: JP
          })
        }), null === JP && (0, SP.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, SP.jsx)(AP.b, {
            name: "skull"
          })
        }), (0, SP.jsxs)("div", {
          className: "MatchDeathWho",
          children: [RP && (0, SP.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: RP
          }), (0, SP.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: GP
          }), lP && (0, SP.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: lP
          })]
        }), (0, SP.jsx)(fP.e, {
          secondsLeft: wP.secondsLeft,
          totalSeconds: wP.totalSeconds,
          done: wP.alive || wP.secondsLeft <= 0
        })]
      })
    }
  },
  43350: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => gP,
      h: () => zP,
      i: () => yP,
      l: () => jP,
      m: () => vP,
      o: () => IP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(2460),
      GP = RP(3816),
      lP = RP(1500),
      wP = RP(1536);

    function IP() {
      const PP = (0, SP.l)("hiddenPlayerNames");
      return (0, AP.useCallback)((JP => "" === JP ? "" : (0, lP.h)(JP, PP)), [PP])
    }

    function gP(PP) {
      var JP;
      let {
        playerId: RP
      } = PP;
      const AP = null === (JP = (0, SP.l)("players").byId[RP]) || void 0 === JP ? void 0 : JP.cosmetics;
      return (0, wP.jsx)(GP.b, {
        cosmetics: null !== AP && void 0 !== AP ? AP : {}
      })
    }

    function jP() {
      return (0, SP.i)("players", (PP => PP.localId))
    }

    function vP() {
      return (0, SP.i)("connectedGame", (PP => PP.replay))
    }

    function yP(PP) {
      let {
        icon: JP,
        value: RP,
        label: AP,
        gold: fP = !1
      } = PP;
      return (0, wP.jsxs)("div", {
        className: "MatchStat",
        children: [(0, wP.jsxs)("b", {
          className: sP()("FullyFancyText", {
            Gold: fP
          }),
          children: [JP, RP]
        }), (0, wP.jsx)("span", {
          className: "SmallTextBold",
          children: AP
        })]
      })
    }

    function zP(PP) {
      let {
        children: JP
      } = PP;
      return (0, wP.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: JP
      })
    }
  },
  43402: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP
    });
    var AP = RP(71),
      fP = RP(3902);

    function sP(PP) {
      (0, AP.useEffect)((() => {
        if (!PP) return;
        const JP = (0, fP.L)(fP.E);
        return () => {
          JP(), (0, fP.q)()
        }
      }), [PP])
    }
  },
  43398: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      e: () => SP
    });
    var AP = RP(71);
    const fP = 3e3;

    function sP(PP, JP) {
      return PP >= JP - fP
    }

    function SP(PP, JP) {
      var RP;
      const fP = (0, AP.useRef)(performance.now()),
        SP = (0, AP.useRef)(JP);
      !JP && SP.current && (fP.current = performance.now()), SP.current = JP;
      const GP = (0, AP.useRef)(null);
      return PP && sP(PP.at, fP.current) && (GP.current = {
        diedAt: fP.current,
        wire: PP.wire
      }), (null === (RP = GP.current) || void 0 === RP ? void 0 : RP.diedAt) === fP.current ? GP.current.wire : null
    }
  },
  43377: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP
    });
    var AP = RP(71),
      fP = RP(37305),
      sP = RP(2160);
    const SP = "--clientGameKillfeedOffset",
      GP = .3;

    function lP(PP, JP) {
      (0, AP.useLayoutEffect)((() => {
        if (!PP || null === JP) return;
        let RP = null;
        const AP = PP => {
            RP = PP, null === PP ? document.body.style.removeProperty(SP) : document.body.style.setProperty(SP, `${PP}px`)
          },
          lP = () => {
            var JP;
            const SP = document.querySelector(".InGameUi .Killfeed");
            if (!SP) return void AP(null);
            const lP = GP * (0, sP.getRemInPx)(),
              wP = SP.getBoundingClientRect().top - (null !== (JP = RP) && void 0 !== JP ? JP : lP);
            AP(Math.max(Math.ceil(lP), Math.ceil(PP.getBoundingClientRect().bottom + fP.e - wP)))
          },
          wP = new ResizeObserver(lP);
        wP.observe(PP);
        const IP = document.querySelector(`.InGameUi .${fP.l}`);
        return IP && wP.observe(IP), lP(), window.addEventListener("resize", lP), () => {
          wP.disconnect(), window.removeEventListener("resize", lP), AP(null)
        }
      }), [PP, JP])
    }
  },
  43393: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP
    });
    var AP = RP(71);

    function fP(PP) {
      const [JP, RP] = (0, AP.useReducer)((PP => PP + 1), 0);
      (0, AP.useEffect)((() => {
        const JP = PP - performance.now();
        if (0 === PP || JP <= 0) return;
        const AP = window.setTimeout(RP, Math.ceil(JP));
        return () => {
          window.clearTimeout(AP)
        }
      }), [PP, JP])
    }
  },
  39959: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(71);
    class fP {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(PP) {
        if (PP !== this.value) {
          this.value = PP;
          for (const PP of this.listeners) PP()
        }
      }
      claim(PP) {
        return this.set(PP), () => {
          this.value === PP && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function sP(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }
  },
  43340: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => sP,
      k: () => SP,
      l: () => AP,
      m: () => fP
    });
    const AP = "lobbyMapVote";

    function fP(PP, JP) {
      const RP = PP.reduce(((PP, JP) => PP + JP[5]), 0);
      return 0 === RP ? 0 === PP.length ? 0 : Math.round(100 / PP.length) : Math.round(PP[JP][5] / RP * 100)
    }
    const sP = "lobbyMapAdd",
      SP = "lobbyMapAddShown",
      GP = "addMapToVote"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);