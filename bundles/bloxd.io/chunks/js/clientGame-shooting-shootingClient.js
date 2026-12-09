export const id = 31;
export const ids = [31];
export const modules = {
  40440: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      e: () => me,
      f: () => Ae,
      h: () => ce,
      i: () => ie,
      j: () => pe,
      l: () => Pe
    });
    var le = je(37090),
      Me = je(3916),
      ae = je(3923),
      Re = je(11034),
      ne = je(1765),
      Ye = je(39934),
      re = je(69),
      oe = je(89),
      Ke = je(1515);

    function ie() {
      var ee;
      return (0, ne.f)(Me.g, (0, Me.D)()), (0, Ke.jsx)(Ke.Fragment, {
        children: null === (ee = (0, Me.D)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function Ae(ee) {
      var Qe;
      let {
        show: je
      } = ee;
      (0, ne.f)(Me.g, (0, Me.D)());
      const Ye = null === (Qe = (0, Me.D)()) || void 0 === Qe ? void 0 : Qe.menu;
      return (0, re.useEffect)((() => {
        var ee;
        je || (null === Ye || void 0 === Ye || null === (ee = Ye.onClose) || void 0 === ee || ee.call(Ye), (0, ae.p)())
      }), [je, Ye]), (0, re.useEffect)((() => je ? (0, Re.f)(ae.y, ae.f) : void 0), [je]), (0, Ke.jsx)(le.e, {
        showing: je,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ye || void 0 === Ye ? void 0 : Ye.content
      })
    }
    const we = new Map;

    function fe(ee) {
      let Qe = we.get(ee);
      return Qe || (Qe = new Ye.d, we.set(ee, Qe)), Qe
    }

    function Ne(ee) {
      let {
        placement: Qe = "bottom"
      } = ee;
      const je = (0, re.useRef)(null);
      return (0, re.useLayoutEffect)((() => fe(Qe).claim(je.current)), [Qe]), (0, Ke.jsx)("div", {
        ref: je,
        id: `clientGameHud-${Qe}`,
        style: {
          display: "contents"
        }
      })
    }

    function Pe(ee) {
      return (0, Ye.h)(fe(ee))
    }

    function me(ee) {
      let {
        children: Qe,
        placement: je = "bottom"
      } = ee;
      const le = Pe(je);
      return le ? (0, oe.createPortal)(Qe, le) : null
    }
    const pe = new Ye.d;

    function ce() {
      const ee = (0, Ye.h)(pe);
      return (0, Ke.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ee ? void 0 : {
          "--top-hud-floor": `${ee}px`
        },
        children: (0, Ke.jsx)(Ne, {
          placement: "topCentre"
        })
      })
    }
  },
  6941: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1676),
      Re = je(1782),
      ne = je(4625),
      Ye = je(799),
      re = je(4581),
      oe = je(5683),
      Ke = je(1515);

    function ie(ee) {
      let {
        game: Qe
      } = ee;
      const je = (0, Ye.is99NightsCrazyGamesBundle)() ? "large" : "small",
        le = (0, re.g)(Qe, je),
        ie = (0, ne.c)(le),
        Ae = void 0 !== ie.blurhash;
      return (0, Ke.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ie.isLoading && !Ae && (0, Ke.jsx)(Re.d, {
          loaderType: "Secondary"
        }), !ie.failed && (null !== ie.src || Ae) && (0, Ke.jsx)("div", {
          className: Me()("SchematicImage", oe.h, {
            SchematicImageFadeIn: ie.fadeIn && !Ae
          }),
          style: (0, oe.e)(ie),
          children: (0, Ke.jsx)(oe.d, {
            image: ie
          })
        }), ie.failed && (0, Ke.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ke.jsx)(ae.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  37120: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ke
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1815),
      Re = je(1813),
      ne = je(2540),
      Ye = je(2320),
      re = je(1515);

    function oe(ee) {
      return Array.isArray(ee) ? ee.map((ee => "object" === typeof ee && "style" in ee && ee.style ? {
        ...ee,
        style: {
          ...ee.style,
          colour: void 0,
          color: void 0
        }
      } : ee)) : ee
    }

    function Ke(ee) {
      var Qe, je;
      let {
        title: le,
        buttonText: Ke,
        onClick: ie,
        analyticsClick: Ae,
        touchPressOn: we,
        compact: fe = !1
      } = ee;
      return (0, re.jsxs)("div", {
        className: Me()("ShopHyperOffer", {
          Compact: fe
        }),
        "data-pad-focusable": !0,
        ...(0, ae.getAnalyticsClickAttributes)(Ae),
        ...we ? (0, Re.g)(ie, we) : {
          onClick: ie
        },
        children: [(0, re.jsx)(ne.c, {
          className: "ShopHyperOfferLogo"
        }), (0, re.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, re.jsx)(Ye.e, {
            text: null !== (Qe = oe(le)) && void 0 !== Qe ? Qe : ""
          })
        }), !fe && void 0 !== Ke && (0, re.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, re.jsx)(Ye.e, {
            text: null !== (je = oe(Ke)) && void 0 !== je ? je : ""
          })
        })]
      })
    }
  },
  37090: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(6156),
      Me = je(6160);

    function ae(ee) {
      let {
        children: Qe,
        showing: je,
        globallyUniqueKey: ae,
        alwaysMountChildren: Re = !1,
        doGameplayStartStopOnShow: ne = !0,
        keepsMovement: Ye = !1
      } = ee;
      return (0, Me.b)(!0, je, ae, Ye), (0, le.d)(ne, je), je || Re ? Qe : null
    }
  },
  6950: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1515);

    function ne(ee) {
      let {
        columns: Qe,
        rows: je,
        getRowKey: Me,
        renderRow: ne,
        className: Ye
      } = ee;
      return (0, Re.jsxs)("table", {
        className: ae()("Table", Ye),
        children: [(0, Re.jsx)("thead", {
          children: (0, Re.jsx)("tr", {
            children: Qe.map((ee => (0, Re.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Re.jsx)("tbody", {
          children: je.map(((ee, Qe) => (0, Re.jsx)(le.Fragment, {
            children: ne(ee, Qe)
          }, Me(ee))))
        })]
      })
    }
  },
  37294: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      g: () => re,
      j: () => oe,
      k: () => Ke,
      m: () => ie,
      q: () => pe
    });
    var le = je(69),
      Me = je(4449),
      ae = je(4005),
      Re = je(28),
      ne = je(5784);
    const Ye = 8,
      re = "InGameHeaderContainer",
      oe = "TopRightElements",
      Ke = "TopRightAlerts";

    function ie(ee) {
      const [Qe] = (0, Me.e)(), [je, ae] = (0, le.useState)(!1);
      return (0, le.useLayoutEffect)((() => {
        if (!ee) return;
        const Qe = document.querySelector(`.${re}`),
          je = document.querySelector(`.${oe}`),
          le = () => {
            const le = ee.getBoundingClientRect(),
              Me = Qe ? Qe.getBoundingClientRect().right : 0,
              Re = je ? je.getBoundingClientRect().left : window.innerWidth,
              ne = le.left < Me + Ye,
              re = le.right > Re - Ye;
            ae(ne || re)
          };
        le();
        const Me = new ResizeObserver(le);
        return Me.observe(ee), Qe && Me.observe(Qe), je && Me.observe(je), () => {
          Me.disconnect()
        }
      }), [ee, Qe]), je
    }
    const Ae = `.InGameUi .${re}`,
      we = [Ae, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      fe = `.InGameUi .${oe}`,
      Ne = `${fe} .${ne.e}`,
      Pe = 1e3,
      me = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function pe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ne, re] = (0, le.useState)(me), oe = (0, le.useRef)(null);
      return (0, le.useLayoutEffect)((() => {
        if (!ee) return;
        const le = new ResizeObserver((() => {
          ce()
        }));
        le.observe(ee), Qe && Qe !== ee && le.observe(Qe);
        let ne = [],
          ie = null;

        function me(ee, Qe, je) {
          re((le => le.top === ee && le.bottom === Qe && le.belowToasts === je ? le : {
            top: ee,
            bottom: Qe,
            belowToasts: je
          }))
        }

        function pe(ee) {
          var je, le;
          const Me = null !== (je = null === Qe || void 0 === Qe || null === (le = Qe.offsetParent) || void 0 === le ? void 0 : le.getBoundingClientRect().top) && void 0 !== je ? je : 0;
          return Math.ceil(ee + Ye / 2) - Math.round(Me)
        }

        function ce() {
          var Qe;
          const ae = ee.getBoundingClientRect(),
            Re = Math.ceil(ae.bottom),
            re = function() {
              var ee, Qe;
              const je = we.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              ie = Me ? document.querySelector(Ne) : null;
              const ae = null === (ee = ie) || void 0 === ee ? void 0 : ee.closest(fe),
                Re = null === (Qe = ie) || void 0 === Qe ? void 0 : Qe.closest(`.${Ke}`),
                Ye = ie && ae && Re ? [...je, ie, ae, Re] : je;
              for (const Me of Ye) ne.includes(Me) || le.observe(Me);
              for (const Me of ne) Ye.includes(Me) || le.unobserve(Me);
              return ne = Ye, je
            }(),
            oe = function(ee) {
              if (!ie) return null;
              const Qe = ie.getBoundingClientRect();
              return Qe.height <= 0 ? null : Array.from(ie.querySelectorAll(".NotificationToast")).some((Qe => {
                const je = Qe.getBoundingClientRect();
                return je.width > 0 && ee.left < je.right + Ye && ee.right > je.left - Ye
              })) ? pe(Qe.bottom) : null
            }(ae),
            Pe = re.filter((ee => {
              const Qe = ee.getBoundingClientRect();
              return Qe.width > 0 && Qe.height > 0 && ae.left < Qe.right + Ye && ae.right > Qe.left - Ye
            }));
          if (0 === Pe.length && !je) return void me(null, Re, oe);
          const ce = re.find((ee => ee.matches(Ae)));
          me(pe(Math.max(null !== (Qe = null === ce || void 0 === ce ? void 0 : ce.getBoundingClientRect().bottom) && void 0 !== Qe ? Qe : 0, ...Pe.map((ee => ee.getBoundingClientRect().bottom)))), Re, oe)
        }
        oe.current = ce;
        const ve = setInterval(ce, Pe);
        ce(), window.addEventListener("resize", ce);
        const Se = (0, Re.k)(ae.e, ce);
        return () => {
          oe.current = null, le.disconnect(), clearInterval(ve), window.removeEventListener("resize", ce), Se()
        }
      }), [ee, Qe, je, Me]), (0, le.useLayoutEffect)((() => {
        var ee;
        null === (ee = oe.current) || void 0 === ee || ee.call(oe)
      }), [ne.top, ne.belowToasts]), ne
    }
  },
  40467: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      f: () => Me,
      h: () => ae
    });
    var le = je(69);

    function Me(ee) {
      return ne(ee, Ye)
    }

    function ae(ee) {
      return ne(ee, re)
    }

    function Re(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function ne(ee, Qe) {
      const [, je] = (0, le.useState)(null);
      return (0, le.useEffect)((() => {
        if (0 === ee) return;
        const le = window.setInterval((() => {
          const le = Qe(ee);
          je((Qe => (null === Qe || void 0 === Qe ? void 0 : Qe.endsAt) === ee && Qe.value === le ? Qe : {
            endsAt: ee,
            value: le
          }))
        }), 250);
        return () => {
          window.clearInterval(le)
        }
      }), [ee, Qe]), Qe(ee)
    }

    function Ye(ee) {
      return (ee - performance.now()) / 1e3
    }

    function re(ee) {
      return Math.max(0, Math.ceil(Ye(ee)))
    }
  },
  11034: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => Me
    });
    let le = null;
    const Me = function(ee) {
        const Qe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return le = Qe, () => {
          le === Qe && (le = null)
        }
      },
      ae = () => {
        var ee;
        return null !== (ee = le) && void 0 !== ee && ee.canCycle() ? le.cycle : null
      }
  },
  43316: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    const le = 1e3;

    function Me(ee, Qe) {
      const je = performance.now() + ee;
      return 0 !== Qe && Math.abs(je - Qe) < le ? Qe : je
    }
  },
  40248: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      f: () => ae,
      h: () => ie,
      j: () => ne,
      m: () => Ye,
      o: () => Ae,
      s: () => re
    });
    var le = je(28),
      Me = je(1624);
    const ae = "clientGameKillfeedChanged";
    let Re = null;

    function ne() {
      return (0, Me.h)() ? null : Re
    }

    function Ye() {
      le.i.iK(ae)
    }

    function re(ee) {
      return Re = ee, Ye(), () => {
        Re === ee && (Re = null, Ye())
      }
    }
    const oe = "clientGameHeldItemLabelChanged";
    let Ke = null;

    function ie() {
      return (0, Me.h)() ? null : Ke
    }

    function Ae(ee) {
      return Ke = ee, le.i.iK(oe), () => {
        Ke === ee && (Ke = null, le.i.iK(oe))
      }
    }
  },
  43309: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      e: () => Re
    });
    var le = je(28),
      Me = je(1709);
    class ae {
      constructor(ee, Qe) {
        this.sliceEvent = ee, this.slices = Qe, this.seq = 0
      }
      get(ee) {
        return this.slices[ee]
      }
      set(ee, Qe) {
        this.slices[ee] = Qe, le.i.iK(this.sliceEvent(ee), Qe, !0)
      }
      entry(ee) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ee
        }
      }
    }

    function Re(ee, Qe) {
      return (0, Me.d)(ee.sliceEvent(Qe), (() => ee.get(Qe)))
    }
  },
  43754: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => dQ
    });
    var le = je(69);
    const Me = "shootingLobby",
      ae = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var Re = je(3916),
      ne = je(43569),
      Ye = je(43567),
      re = je(43285),
      oe = je(1315),
      Ke = je.n(oe),
      ie = je(1676),
      Ae = je(40467),
      we = je(1412),
      fe = je(43301),
      Ne = je(43307),
      Pe = je(450);
    const me = "shootingOverlays:";

    function pe(ee, Qe) {
      var je;
      return "tdm" === Qe && he(ee) ? ae[ee] : null !== (je = (0, Pe.yb)(ee)) && void 0 !== je ? je : "#ffffff"
    }

    function ce(ee, Qe) {
      return {
        "--team": pe(ee, Qe)
      }
    }
    const ve = {
        Red: `${me}teamRed`,
        Blue: `${me}teamBlue`
      },
      Se = {
        diamonds: `${me}mutation_diamonds`,
        explosives: `${me}mutation_explosives`,
        gungame: `${me}mutation_gungame`
      };

    function he(ee) {
      return Object.hasOwn(ae, ee)
    }
    const Ge = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function Fe(ee) {
      return Ge[ee]
    }
    var ge = je(43309),
      te = je(1515);
    const Be = ["Red", "Blue"],
      ze = {
        streak: `${me}scoreIs_streak`,
        diamonds: `${me}scoreIs_diamonds`,
        kills: `${me}scoreIs_kills`
      };

    function Le(ee) {
      var Qe;
      let {
        store: je,
        variation: le
      } = ee;
      const {
        t: Me
      } = (0, we.F)(), ae = (0, ge.e)(je, "leaderboard"), Re = (0, ge.e)(je, "hud"), [, ne = "lobby", , Ye = "normal", , , re = "", , , oe = null] = null !== (Qe = Re.wire) && void 0 !== Qe ? Qe : [], Pe = (0, Ae.h)("match" === ne ? Re.endsAt : 0), pe = (0, Ne.l)(), ce = "tdm" === le, he = "normal" === Ye ? null : Se[Ye], Ge = "Blue" === re ? [...Be].reverse() : Be, Le = ee => "tdm" !== (null === oe || void 0 === oe ? void 0 : oe[0]) ? 0 : "Red" === ee ? oe[1] : oe[2];
      return (0, te.jsxs)(fe.j, {
        titleId: "shootingBoardTitle",
        title: Me(ce ? `${me}teamDeathmatch` : `${me}freeForAll`),
        className: Ke()({
          ShootingBoardFfa: !ce
        }),
        meta: (0, te.jsxs)(te.Fragment, {
          children: [he && (0, te.jsx)("span", {
            children: Me(he)
          }), "match" === ne && (0, te.jsxs)("span", {
            children: [(0, te.jsx)(ie.e, {
              name: "stopwatch"
            }), " ", (0, Ae.d)(Pe)]
          })]
        }),
        footer: (0, te.jsxs)(te.Fragment, {
          children: [(0, te.jsx)("span", {
            children: Me(ze[Fe(Ye)])
          }), (0, te.jsx)("span", {
            children: Me(`${me}kdLegend`)
          })]
        }),
        children: [ce && Ge.map((ee => (0, te.jsx)(Te, {
          title: Me(ve[ee]),
          team: {
            id: ee,
            score: Le(ee),
            mine: ee === re
          },
          rows: ae.filter((Qe => Qe[2] === ee)),
          localId: pe
        }, ee))), !ce && (0, te.jsx)(Te, {
          title: Me(`${me}players`),
          team: null,
          rows: ae,
          localId: pe
        })]
      })
    }

    function Te(ee) {
      let {
        title: Qe,
        team: je,
        rows: le,
        localId: Me
      } = ee;
      const {
        t: ae
      } = (0, we.F)(), Re = (0, Ne.q)(), ne = [{
        key: "name",
        header: (0, te.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, te.jsxs)("span", {
            children: [Qe, (null === je || void 0 === je ? void 0 : je.mine) && (0, te.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", ae(`${me}you`)]
            })]
          }), je && (0, te.jsx)("b", {
            children: je.score
          })]
        })
      }, {
        key: "kills",
        header: (0, te.jsx)("abbr", {
          title: ae(`${me}kills`),
          children: ae(`${me}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, te.jsx)("abbr", {
          title: ae(`${me}deaths`),
          children: ae(`${me}deathsShort`)
        })
      }, {
        key: "score",
        header: ae(`${me}score`)
      }];
      return (0, te.jsx)(fe.f, {
        columns: ne,
        teamStyle: je ? ce(je.id, "tdm") : void 0,
        rows: le,
        getRowKey: ee => ee[0],
        renderRow: (ee, Qe) => {
          const [le, ae, ne, Ye, re, oe, ie] = ee, Ae = Qe + 1;
          return (0, te.jsx)(fe.b, {
            playerId: le,
            name: Re(ae),
            mine: le === Me,
            dead: !ie,
            style: je ? void 0 : ce(ne, "ffa"),
            lead: !je && (0, te.jsx)("span", {
              className: Ke()("ShootingBoardPlace", `Place${Ae}`),
              children: Ae
            }),
            values: [Ye, re, oe]
          })
        }
      })
    }
    var Ue = je(43316);

    function qe(ee) {
      return `shooting:${ee}`
    }
    class Je extends ge.d {
      constructor() {
        super(qe, {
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
      WK(ee, Qe) {
        switch (ee) {
          case "shootingHud":
            return this.receiveHud(Qe), !0;
          case Me: {
            const ee = Qe;
            return this.set("lobby", {
              wire: ee,
              startsAt: "lobby" === ee[0] ? (0, Ue.c)(ee[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ee = Qe;
            return this.set("roundEnd", {
              wire: ee,
              lobbyAt: "roundEnd" === ee[0] ? performance.now() + ee[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Qe), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Qe)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Qe), !0;
          default:
            return !1
        }
      }
      receiveHud(ee) {
        var Qe;
        const je = this.get("hud"),
          le = (null === (Qe = je.wire) || void 0 === Qe ? void 0 : Qe[1]) === ee[1];
        je.wire && !le && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ee,
          endsAt: (0, Ue.c)(ee[4], le ? je.endsAt : 0),
          spawnProtectionEndsAt: 0 === ee[13] ? 0 : (0, Ue.c)(ee[13], je.spawnProtectionEndsAt)
        })
      }
      receiveEvent(ee) {
        switch (ee[0]) {
          case "kill":
            this.set("kill", this.entry(ee));
            break;
          case "tier":
            this.set("tier", this.entry(ee));
            break;
          case "death":
            this.set("death", this.entry(ee))
        }
      }
    }
    var We = je(43325),
      Ce = je(43327),
      ye = je(43329);

    function Ie(ee) {
      var Qe;
      let {
        store: je,
        votes: le,
        variation: Me
      } = ee;
      const {
        t: ae
      } = (0, we.F)(), Re = (0, ge.e)(je, "lobby");
      if ("lobby" !== Re.wire[0]) return null;
      const ne = Re.wire;
      return (0, te.jsx)(We.c, {
        status: (0, te.jsx)(He, {
          wire: ne,
          startsAt: Re.startsAt,
          variation: Me
        }),
        cards: ne[9].length > 0 && (0, te.jsx)(ye.b, {
          maps: ne[9],
          myVoteWeight: null !== (Qe = ne[10]) && void 0 !== Qe ? Qe : 1,
          mapAdd: ne[11],
          votes: le,
          imageDir: "shooting",
          mutationLabel: ee => "normal" === ee ? null : ae(Se[ee])
        })
      })
    }
    const He = (0, le.memo)((function(ee) {
      let {
        wire: Qe,
        startsAt: je,
        variation: le
      } = ee;
      const {
        t: Me
      } = (0, we.F)(), [, ae, , Re, ne, Ye, re, oe, Ke] = Qe;
      return (0, te.jsxs)(Ce.l, {
        waiting: "waiting" === ae,
        startsAt: je,
        children: ["tdm" === le && (0, te.jsxs)(te.Fragment, {
          children: [(0, te.jsx)(Ce.e, {
            label: Me(ve.Blue),
            count: re,
            cap: oe,
            mine: "Blue" === Ke,
            style: ce("Blue", "tdm")
          }), (0, te.jsx)(Ce.n, {
            onPad: "" !== Ke
          }), (0, te.jsx)(Ce.e, {
            label: Me(ve.Red),
            count: Ye,
            cap: oe,
            mine: "Red" === Ke,
            style: ce("Red", "tdm")
          })]
        }), "ffa" === le && (0, te.jsx)(Ce.i, {
          count: Re,
          max: ne
        })]
      })
    }));
    var se = je(20),
      be = je(1765),
      de = je(40248),
      ke = je(37294),
      Oe = je(2516),
      Xe = je(43338);
    const xe = (0, le.memo)((function(ee) {
      let {
        wire: Qe,
        endsAt: je,
        leaderboard: Me
      } = ee;
      const {
        t: ae
      } = (0, we.F)(), {
        isTouchScreen: Re
      } = (0, se.n)(["isTouchScreen"]), [ne, Ye] = (0, le.useState)(null), [re, oe] = (0, le.useState)(null), {
        top: Ke
      } = (0, ke.q)(re, ne, Re);
      (0, Xe.e)(ne, Ke);
      const [, , ie, Ae, , fe, Ne, Pe, me, pe, ce] = Qe, ve = fe > 0 ? ae("cubeWarfareHud:firstTo", {
        target: fe
      }) : ae("cubeWarfareHud:timeLeft");
      return (0, te.jsxs)("div", {
        ref: Ye,
        className: "CubeWarfareScoreBarContainer",
        style: null === Ke ? void 0 : {
          top: Ke
        },
        children: [(0, te.jsxs)("div", {
          ref: oe,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === pe[0] && (0, te.jsx)(Ve, {
            myTeam: Ne,
            redScore: pe[1],
            blueScore: pe[2],
            leaderboard: Me,
            target: "diamonds" === Ae ? fe : 0,
            clock: (0, te.jsx)(Ee, {
              endsAt: je,
              label: ve
            })
          }), "ffa" === pe[0] && (0, te.jsx)(ue, {
            myTeam: Ne,
            myScore: me,
            myRank: pe[1],
            playerCount: pe[2],
            leader: pe[3],
            second: pe[4],
            spectating: Pe,
            target: fe,
            clock: (0, te.jsx)(Ee, {
              endsAt: je,
              label: ve
            })
          })]
        }), null !== ce && (0, te.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, te.jsx)("span", {
            children: ae("cubeWarfareHud:gungameKills", {
              kills: ce[0],
              target: fe
            })
          }), "" !== ce[2] && (0, te.jsxs)(te.Fragment, {
            children: [(0, te.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, te.jsx)("span", {
              children: ae("cubeWarfareHud:nextWeapon")
            }), (0, te.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, te.jsx)(Oe.c, {
                itemName: ce[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === ce && "diamonds" === Ae && (0, te.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, te.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, te.jsx)(Oe.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, te.jsx)("span", {
            children: ae("cubeWarfareHud:collectDiamonds")
          })]
        }), null === ce && "diamonds" !== Ae && "tdm" === ie && !Pe && (0, te.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, te.jsx)("span", {
            children: ae("cubeWarfareHud:yourScore")
          }), (0, te.jsx)("b", {
            children: me
          })]
        })]
      })
    }));

    function Ee(ee) {
      let {
        endsAt: Qe,
        label: je
      } = ee;
      const le = (0, Ae.h)(Qe);
      return (0, te.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, te.jsx)("div", {
          className: Ke()("CubeWarfareClockTime", {
            Urgent: le < 60
          }),
          children: (0, Ae.d)(le)
        }), (0, te.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: je
        })]
      })
    }

    function Ve(ee) {
      const {
        t: Qe
      } = (0, we.F)(), je = Qe => ee.leaderboard.filter((ee => ee[2] === Qe)), le = {
        team: "Red",
        name: Qe(ve.Red),
        score: ee.redScore,
        members: je("Red")
      }, Me = {
        team: "Blue",
        name: Qe(ve.Blue),
        score: ee.blueScore,
        members: je("Blue")
      }, [ae, Re] = "Blue" === ee.myTeam ? [Me, le] : [le, Me], ne = (je, le) => (0, te.jsxs)("div", {
        className: Ke()("CubeWarfareSide", le, `Team-${je.team}`, {
          Mine: je.team === ee.myTeam
        }),
        style: ce(je.team, "tdm"),
        children: [je.team === ee.myTeam && (0, te.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Qe("shootingOverlays:you")
        }), (0, te.jsx)("div", {
          className: "CubeWarfareHeads",
          children: je.members.map((ee => {
            let [Qe, , , , , , je] = ee;
            return (0, te.jsx)("span", {
              className: Ke()("CubeWarfareHead", {
                Dead: !je
              }),
              children: (0, te.jsx)(Ne.b, {
                playerId: Qe
              })
            }, Qe)
          }))
        }), (0, te.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, te.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, te.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: je.name
            })
          }), (0, te.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: je.score
          })]
        }), (0, te.jsx)(Ze, {
          score: je.score,
          target: ee.target
        })]
      });
      return (0, te.jsxs)(te.Fragment, {
        children: [ne(ae, "Left"), ee.clock, ne(Re, "Right")]
      })
    }

    function ue(ee) {
      var Qe;
      const {
        t: je
      } = (0, we.F)(), le = (0, Ne.q)(), Me = null !== (Qe = ee.second) && void 0 !== Qe ? Qe : ee.spectating || ee.playerCount > 1 ? ee.leader : null;
      return (0, te.jsxs)(te.Fragment, {
        children: [!ee.spectating && (0, te.jsxs)("div", {
          className: Ke()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Pe.yb)(ee.myTeam)
          },
          children: [(0, te.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: je("shootingOverlays:you")
          }), (0, te.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, te.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, te.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: je("cubeWarfareHud:rank", {
                  rank: ee.myRank
                })
              })
            }), (0, te.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ee.myScore
            })]
          }), (0, te.jsx)(Ze, {
            score: ee.myScore,
            target: ee.target
          })]
        }), ee.clock, null !== Me && (0, te.jsxs)("div", {
          className: Ke()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, te.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, te.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, te.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ee.second ? je("cubeWarfareHud:second") : je("cubeWarfareHud:leader")
              }), (0, te.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: le(Me[1])
              })]
            }), (0, te.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Me[2]
            })]
          }), (0, te.jsx)(Ze, {
            score: Me[2],
            target: ee.target
          })]
        })]
      })
    }

    function Ze(ee) {
      let {
        score: Qe,
        target: je
      } = ee;
      return (0, te.jsx)("div", {
        className: Ke()("CubeWarfareStrip", {
          Progress: je > 0
        }),
        children: je > 0 && (0, te.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Qe/je)})`
          }
        })
      })
    }
    var De = je(40440);
    const eQ = (0, le.memo)((function(ee) {
      let {
        wire: Qe
      } = ee;
      const {
        isTouchScreen: je
      } = (0, se.n)(["isTouchScreen"]);
      return je ? (0, te.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, te.jsx)(QQ, {
          wire: Qe,
          touch: !0
        })
      }) : (0, te.jsx)(De.e, {
        placement: "bottomLeft",
        children: (0, te.jsx)(QQ, {
          wire: Qe
        })
      })
    }));

    function QQ(ee) {
      let {
        wire: Qe,
        touch: je = !1
      } = ee;
      const {
        t: le
      } = (0, we.F)(), Me = Qe[11], ae = Qe[12], Re = ae.findIndex((ee => {
        let [, Qe] = ee;
        return Me < Qe
      }));
      return (0, te.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, te.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, te.jsx)(ie.e, {
            name: "crosshairs"
          }), Me]
        }), ae.map(((ee, Qe) => {
          let [ne, Ye, re, oe, Ae] = ee;
          const we = Me >= Ye,
            fe = 0 === Qe ? 0 : ae[Qe - 1][1],
            Ne = we ? 1 : Qe === Re ? Math.max(0, (Me - fe) / (Ye - fe)) : 0;
          return (0, te.jsxs)("div", {
            className: Ke()("CubeWarfarePerk", {
              Active: Ae,
              Reached: we,
              Next: Qe === Re
            }),
            children: [(0, te.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!we && (0, te.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Ne})`
                }
              }), (0, te.jsx)(ie.e, {
                name: oe || "lock"
              })]
            }), (0, te.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, te.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: re || le("cubeWarfareHud:tier", {
                  tier: ne
                })
              }), (0, te.jsxs)("small", {
                children: [we && le(Ae ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !we && !je && le("cubeWarfareHud:toGo", {
                  count: Ye - Me
                }), !we && je && (0, te.jsxs)(te.Fragment, {
                  children: [(0, te.jsx)(ie.e, {
                    name: "crosshairs"
                  }), " ", Ye]
                })]
              })]
            })]
          }, ne)
        }))]
      })
    }
    var jQ = je(43352);
    const lQ = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function MQ(ee) {
      let {
        store: Qe
      } = ee;
      const je = YQ((0, ge.e)(Qe, "kill"), 2500),
        le = (0, Ne.q)();
      return je ? (0, te.jsx)(RQ, {
        victimName: le(je.wire[2]),
        headshot: je.wire[4],
        killsThisLife: je.wire[5],
        gold: je.wire[6]
      }, je.seq) : null
    }

    function aQ(ee) {
      let {
        store: Qe
      } = ee;
      const je = YQ((0, ge.e)(Qe, "tier"), 3500);
      return je ? (0, te.jsx)(nQ, {
        tier: je.wire[1],
        perk: je.wire[2],
        icon: je.wire[3]
      }, je.seq) : null
    }

    function RQ(ee) {
      let {
        victimName: Qe,
        headshot: je,
        killsThisLife: le,
        gold: Me
      } = ee;
      const {
        t: ae
      } = (0, we.F)(), Re = lQ[Math.min(le, lQ.length - 1)];
      return (0, te.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Re && (0, te.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: ae(Re)
        }), (0, te.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, te.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: ae("cubeWarfareHud:eliminated")
          }), (0, te.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Qe
          })]
        }), (0, te.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Me > 0 && (0, te.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Me}`, (0, te.jsx)(ie.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), je && (0, te.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, te.jsx)(ie.e, {
              name: "crosshairs"
            }), ae("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function nQ(ee) {
      let {
        tier: Qe,
        perk: je,
        icon: le
      } = ee;
      const {
        t: Me
      } = (0, we.F)();
      return (0, te.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, te.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, te.jsx)(ie.e, {
            name: le || "crosshairs"
          })
        }), (0, te.jsxs)("div", {
          children: [(0, te.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Me("cubeWarfareHud:tierReached", {
              tier: Qe
            })
          }), (0, te.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: je ? Me("cubeWarfareHud:perkActive", {
              perk: je
            }) : Me("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function YQ(ee, Qe) {
      return (0, jQ.d)(ee ? ee.at + Qe : 0), ee && performance.now() - ee.at < Qe ? ee : null
    }
    var rQ = je(3888);

    function oQ() {
      var ee, Qe;
      const je = null === (ee = (0, rQ.k)("currencyAmounts")) || void 0 === ee || null === (Qe = ee.gold) || void 0 === Qe ? void 0 : Qe.amount,
        [Me, ae] = (0, le.useState)(0),
        Re = (0, le.useRef)(je);
      return (0, le.useEffect)((() => {
        void 0 !== je && void 0 !== Re.current && je > Re.current && ae((ee => ee + 1)), Re.current = je
      }), [je]), void 0 === je ? null : (0, te.jsx)(De.e, {
        placement: "statBars",
        children: (0, te.jsxs)("div", {
          className: Ke()("CubeWarfareWallet SmallTextBold", {
            Bump: Me > 0
          }),
          children: [(0, te.jsx)(ie.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), je]
        }, Me)
      })
    }

    function KQ(ee) {
      let {
        endsAt: Qe
      } = ee;
      return 0 === Qe ? null : (0, te.jsx)(AQ, {
        endsAt: Qe
      }, Qe)
    }

    function iQ(ee) {
      let {
        endsAt: Qe
      } = ee;
      return (0, jQ.d)(Qe), Qe <= performance.now() ? null : (0, te.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function AQ(ee) {
      let {
        endsAt: Qe
      } = ee;
      const {
        t: je
      } = (0, we.F)(), [Me] = (0, le.useState)((() => Math.max(0, Qe - performance.now())));
      return (0, jQ.d)(Qe), Qe <= performance.now() ? null : (0, te.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, te.jsx)(ie.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, te.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [je("cubeWarfareHud:spawnProtected"), (0, te.jsx)("small", {
            children: je("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, te.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Me}ms`
          }
        })]
      })
    }
    var wQ = je(43343),
      fQ = je(2328);
    const NQ = ee => {
      var Qe;
      const je = null === (Qe = ee.attributes.customAttributes) || void 0 === Qe ? void 0 : Qe.shotsLeft;
      return "number" === typeof je && ee.clipSize ? (0, te.jsx)(PQ, {
        item: ee,
        shotsLeft: je,
        clipSize: ee.clipSize
      }) : null
    };

    function PQ(ee) {
      let {
        item: Qe,
        shotsLeft: je,
        clipSize: Me
      } = ee;
      const {
        t: ae
      } = (0, we.F)(), Re = function(ee, Qe, je) {
        const [Me, ae] = (0, le.useState)(null), Re = (0, le.useRef)(ee), ne = (0, le.useRef)(0);
        return (0, be.e)("middleScreenBarInitiate", (ee => {
          let {
            duration: je
          } = ee;
          je >= 400 && Re.current < Qe && ae({
            key: ++ne.current,
            ms: je
          })
        })), (0, be.e)("middleScreenBarRemove", (() => {
          ae(null)
        })), (0, le.useEffect)((() => {
          const Qe = ee > Re.current;
          Re.current = ee, Qe && ae(null)
        }), [ee]), (0, le.useEffect)((() => {
          ae(null)
        }), [je]), (0, le.useEffect)((() => {
          if (!Me) return;
          const ee = window.setTimeout((() => {
            ae(null)
          }), Me.ms);
          return () => {
            window.clearTimeout(ee)
          }
        }), [Me]), Me
      }(je, Me, Qe.instance), ne = je <= Math.ceil(.25 * Me);
      return (0, te.jsx)(De.e, {
        placement: "statBars",
        children: (0, te.jsxs)("div", {
          className: Ke()("CubeWarfareAmmo", {
            Low: ne,
            Reloading: null !== Re
          }),
          children: [null === Re && (0, te.jsxs)(te.Fragment, {
            children: [(0, te.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: je
            }), (0, te.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Me}`
            })]
          }), null !== Re && (0, te.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [ae("cubeWarfareHud:reloading"), (0, te.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Re.ms}ms`
              }
            }, Re.key)]
          }), (0, te.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, te.jsx)(Oe.c, {
              itemName: Qe.name,
              amount: 0,
              gunTransform: "none"
            })
          }), ne && null === Re && (0, te.jsx)(fQ.b, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function mQ(ee) {
      let {
        store: Qe
      } = ee;
      const je = (0, ge.e)(Qe, "hud"),
        Me = (0, ge.e)(Qe, "leaderboard"),
        ae = (0, Ne.o)();
      ! function(ee) {
        (0, le.useEffect)((() => {
          const Qe = (0, de.s)({
              headshot: (Qe, je) => {
                var le;
                const Me = performance.now(),
                  ae = ee.get("killfeed").findLast((ee => {
                    let {
                      at: le,
                      wire: ae
                    } = ee;
                    return ae[0] === Qe && ae[1] === je && Me - le < 3e3
                  }));
                return null !== (le = null === ae || void 0 === ae ? void 0 : ae.wire[3]) && void 0 !== le && le
              },
              streakLabel: ee => `\xd7${ee}`
            }),
            je = (0, de.o)(NQ);
          return () => {
            Qe(), je()
          }
        }), [ee])
      }(Qe);
      const Re = je.wire;
      if (!Re || "match" !== Re[1] || ae) return null;
      const ne = !Re[7];
      return (0, te.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, te.jsx)(xe, {
          wire: Re,
          endsAt: je.endsAt,
          leaderboard: Me
        }), ne && (0, te.jsxs)(te.Fragment, {
          children: [(0, te.jsx)(eQ, {
            wire: Re
          }), (0, te.jsx)(pQ, {
            store: Qe,
            protectionEndsAt: je.spawnProtectionEndsAt
          }), (0, te.jsx)(oQ, {}), (0, te.jsx)(iQ, {
            endsAt: je.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function pQ(ee) {
      let {
        store: Qe,
        protectionEndsAt: je
      } = ee;
      const {
        isTouchScreen: le
      } = (0, se.n)(["isTouchScreen"]), Me = (0, be.f)("aimingOverlay", "none"), ae = (0, te.jsx)(KQ, {
        endsAt: je
      }), Re = (0, te.jsx)(aQ, {
        store: Qe
      }), ne = (0, te.jsx)(MQ, {
        store: Qe
      });
      if (!le) return (0, te.jsxs)(wQ.b, {
        place: "OverHotbar",
        children: [ae, Re, ne]
      });
      const Ye = "sniper" === Me;
      return (0, te.jsxs)(te.Fragment, {
        children: [(0, te.jsxs)(wQ.b, {
          place: "AboveCrosshair",
          hidden: Ye,
          children: [ae, ne]
        }), (0, te.jsx)(wQ.b, {
          place: "BelowCrosshair",
          hidden: Ye,
          children: Re
        })]
      })
    }
    var cQ = je(43362),
      vQ = je(439),
      SQ = je(1768),
      hQ = je(43366),
      GQ = je(43359);

    function FQ(ee) {
      var Qe;
      let {
        store: je,
        variation: le,
        state: Me
      } = ee;
      const {
        t: ae
      } = (0, we.F)(), Re = (0, ge.e)(je, "death"), ne = (0, ge.e)(je, "leaderboard"), Ye = (0, Ne.q)(), re = (0, GQ.h)(Re, Me.alive), [, oe, Ke, Ae, fe, Pe, ce, ve, Se] = null !== re && void 0 !== re ? re : [], he = "player" === oe && "" !== Ke, Ge = null === (Qe = ne.find((ee => ee[0] === Ke))) || void 0 === Qe ? void 0 : Qe[2];
      return (0, te.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": he && Ge ? pe(Ge, le) : void 0
        },
        children: [(0, te.jsx)(hQ.b, {
          killerId: he && null !== Ke && void 0 !== Ke ? Ke : null,
          eyebrow: he && ae(`${me}killedBy`),
          title: he ? Ye(null !== Ae && void 0 !== Ae ? Ae : "") : ae(gQ(oe)),
          detail: fe && (0, te.jsxs)(te.Fragment, {
            children: [(0, te.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, te.jsx)(Oe.c, {
                itemName: fe,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, te.jsx)("span", {
              children: fe
            }), Pe && (0, te.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, te.jsx)(ie.e, {
                name: "crosshairs"
              }), " ", ae(`${me}headshot`)]
            })]
          }),
          state: Me
        }), re && (0, te.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, te.jsx)(Ne.h, {
            value: String(ce),
            label: ae(`${me}killsThisLife`)
          }), (0, te.jsx)(Ne.h, {
            icon: (0, te.jsx)(ie.e, {
              name: "crosshairs"
            }),
            value: String(ve),
            label: ae(`${me}streakPoints`)
          }), (0, te.jsx)(Ne.h, {
            icon: (0, te.jsx)(ie.e, {
              name: "coins"
            }),
            value: `+${Se}`,
            label: ae(`${me}goldEarned`),
            gold: !0
          })]
        }), (0, te.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, te.jsx)(SQ.i, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              se.d.set({
                openEverythingMenuName: vQ.r.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, te.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [ae(`${me}changeLoadout`), (0, te.jsx)(fQ.b, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, te.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Me.status
          })]
        })]
      })
    }

    function gQ(ee) {
      switch (ee) {
        case "self":
          return `${me}diedSelf`;
        case "void":
          return `${me}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var tQ = je(2434);
    const BQ = [1, 0, 2],
      zQ = [`${me}place1`, `${me}place2`, `${me}place3`],
      LQ = [`${me}place1Short`, `${me}place2Short`, `${me}place3Short`],
      TQ = {
        streak: `${me}reasonTimeUp_streak`,
        diamonds: `${me}reasonTimeUp_diamonds`,
        kills: `${me}reasonTimeUp_kills`
      },
      UQ = {
        streak: null,
        diamonds: `${me}reasonTarget_diamonds`,
        kills: `${me}reasonTarget_kills`
      };

    function qQ(ee) {
      let {
        store: Qe
      } = ee;
      const je = (0, ge.e)(Qe, "roundEnd"),
        le = (0, ge.e)(Qe, "hud").wire,
        Me = (0, tQ.m)("localPlayerAlive"),
        ae = (0, Ae.h)(je.lobbyAt),
        Re = (0, Ne.o)();
      return "roundEnd" !== je.wire[0] || !le || !Me || ae <= 0 || Re ? null : (0, te.jsx)(JQ, {
        wire: je.wire,
        hud: le,
        lobbyAt: je.lobbyAt,
        secondsLeft: ae
      }, je.lobbyAt)
    }
    const JQ = (0, le.memo)((function(ee) {
      let {
        wire: Qe,
        hud: je,
        lobbyAt: Me,
        secondsLeft: ae
      } = ee;
      const {
        t: Re
      } = (0, we.F)(), [ne] = (0, le.useState)((() => Math.max(0, Me - performance.now()))), Ye = (0, Ne.q)(), [, re, oe, Ae, , fe, Pe, pe, Se, he, , Ge, ge, Be, ze, Le, Te, Ue] = Qe, [, , qe, Je, , We, Ce, ye] = je, Ie = "tdm" === qe, He = ee => ee === Ce ? Re(`${me}teamYours`, {
        team: Re(ve[ee])
      }) : Re(ve[ee]);
      return (0, te.jsxs)("div", {
        className: Ke()("ShootingResults", "win" === re ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${Ue}ms`,
          "--lobbyElapsedMs": `${Math.max(0,Ue-ne)}ms`
        },
        children: [(0, te.jsx)(Ne.e, {
          children: WQ(Re, Qe, Ie, ye, Ye)
        }), (0, te.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Ie && (0, te.jsxs)(te.Fragment, {
            children: [(0, te.jsx)("span", {
              className: "ShootingResultsTeam",
              children: He("Red")
            }), (0, te.jsx)("b", {
              style: ce("Red", "tdm"),
              children: pe
            }), (0, te.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, te.jsx)("b", {
              style: ce("Blue", "tdm"),
              children: Se
            }), (0, te.jsx)("span", {
              className: "ShootingResultsTeam",
              children: He("Blue")
            })]
          }), !Ie && ("win" === re || "" !== fe) && (0, te.jsxs)(te.Fragment, {
            children: [(0, te.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === re ? Re(`${me}youWonWith`) : Re(`${me}playerWonWith`, {
                name: Ye(fe)
              })
            }), (0, te.jsx)("b", {
              style: ce(Ae, "ffa"),
              children: he
            })]
          })]
        }), (0, te.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: CQ(Re, Pe, Ie, Fe(Je), We)
        }), Ge.length > 0 && (0, te.jsx)("div", {
          className: "ShootingResultsPodium",
          children: BQ.filter((ee => ee < Ge.length)).map((ee => (0, te.jsx)(yQ, {
            entry: Ge[ee],
            place: ee,
            mvp: Ge[ee][0] === ge,
            tdm: Ie
          }, ee)))
        }), !ye && (0, te.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, te.jsx)(Ne.h, {
            value: String(Be),
            label: Re(`${me}kills`)
          }), (0, te.jsx)(Ne.h, {
            value: String(ze),
            label: Re(`${me}deaths`)
          }), (0, te.jsx)(Ne.h, {
            icon: (0, te.jsx)(ie.e, {
              name: "crosshairs"
            }),
            value: String(Le),
            label: Re(`${me}bestStreak`)
          }), (0, te.jsx)(Ne.h, {
            icon: (0, te.jsx)(ie.e, {
              name: "coins"
            }),
            value: `+${Te}`,
            label: Re(`${me}goldEarned`),
            gold: !0
          })]
        }), (0, te.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, te.jsx)("span", {
            children: Re(`${me}backToLobby`, {
              seconds: String(ae)
            })
          }), (0, te.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, te.jsx)("i", {})
          })]
        })]
      })
    }));

    function WQ(ee, Qe, je, le, Me) {
      const [, ae, Re, ne, , Ye] = Qe;
      return le && je ? ee(`${me}teamWins`, {
        team: he(ne) ? ee(ve[ne]) : ne
      }) : le ? "" === Ye ? ee(`${me}matchOver`) : ee(`${me}playerWins`, {
        name: Me(Ye)
      }) : "win" === ae ? ee(`${me}victory`) : je || 0 === Re ? ee(`${me}defeat`) : Re <= zQ.length ? ee(zQ[Re - 1]) : ee(`${me}placeNth`, {
        place: String(Re)
      })
    }

    function CQ(ee, Qe, je, le, Me) {
      switch (Qe) {
        case "timeUp":
          return ee(TQ[le]);
        case "target": {
          const Qe = UQ[le];
          return Qe && Me > 0 ? ee(Qe, {
            target: String(Me)
          }) : ee(`${me}reasonTarget`)
        }
        case "lastTeam":
          return ee(je ? `${me}reasonLastTeam` : `${me}reasonLastPlayer`)
      }
    }

    function yQ(ee) {
      let {
        entry: Qe,
        place: je,
        mvp: le,
        tdm: Me
      } = ee;
      const {
        t: ae
      } = (0, we.F)(), Re = (0, Ne.q)(), [ne, Ye, re, oe, Ae] = Qe, fe = (0, Ne.l)();
      return (0, te.jsxs)("div", {
        className: Ke()("ShootingPodiumCard", `Place${je+1}`, {
          Mvp: le,
          Mine: ne === fe,
          Team: Me
        }),
        style: Me ? ce(re, "tdm") : void 0,
        children: [le && (0, te.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, te.jsx)(ie.e, {
            name: "crown"
          })
        }), (0, te.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, te.jsx)(Ne.b, {
            playerId: ne
          })
        }), (0, te.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [ae(LQ[je]), le && ` \xb7 ${ae(`${me}mvp`)}`]
        }), (0, te.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Re(Ye)
        }), (0, te.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: ae(`${me}podiumStats`, {
            kills: String(oe),
            score: String(Ae)
          })
        })]
      })
    }

    function IQ(ee) {
      var Qe, je;
      let {
        store: Me,
        variation: ae
      } = ee;
      const ne = "lobby" !== (null !== (Qe = null === (je = (0, ge.e)(Me, "hud").wire) || void 0 === je ? void 0 : je[1]) && void 0 !== Qe ? Qe : "lobby");
      return (0, cQ.e)(ne), (0, le.useEffect)((() => (0, Re.R)((ee => (0, te.jsx)(FQ, {
        store: Me,
        variation: ae,
        state: ee
      })))), [Me, ae]), (0, te.jsx)(qQ, {
        store: Me
      })
    }

    function HQ(ee) {
      return (0, te.jsxs)(te.Fragment, {
        children: [(0, te.jsx)(mQ, {
          ...ee
        }), (0, te.jsx)(IQ, {
          ...ee
        }), (0, te.jsx)(Ie, {
          ...ee
        })]
      })
    }
    const sQ = "CubeWarfareUi",
      bQ = "CubeWarfareFfa",
      dQ = function(ee, Qe, je, ae) {
        let {
          localPlayerId: oe
        } = ae;
        const Ke = new Je,
          ie = "tdm" === je ? "tdm" : "ffa";
        let Ae = null,
          we = null,
          fe = null;
        return {
          onCreate: ee => {
            document.body.classList.add(sQ), document.body.classList.toggle(bQ, "ffa" === ie), we = new Ye.d(ee, oe), fe = (0, re.g)(ee), Ae = (0, Re.T)((0, le.createElement)(le.Fragment, null, (0, le.createElement)(ne.b, {
              controller: we
            }), (0, le.createElement)(HQ, {
              store: Ke,
              votes: fe,
              variation: ie
            })), {
              content: (0, le.createElement)(Le, {
                store: Ke,
                variation: ie
              })
            })
          },
          onClose: () => {
            var ee, Qe, je;
            document.body.classList.remove(sQ, bQ), null === (ee = Ae) || void 0 === ee || ee(), Ae = null, null === (Qe = we) || void 0 === Qe || Qe.dispose(), we = null, null === (je = fe) || void 0 === je || je.dispose(), fe = null
          },
          onAfterRender: (ee, Qe) => {
            var je;
            null === (je = we) || void 0 === je || je.frame(Qe.cameraHeading)
          },
          onReceivedMessageFromServer: (ee, Qe) => {
            if (Ke.WK(ee, Qe), ee === Me) {
              var je;
              const ee = Ke.get("lobby").wire;
              null === (je = fe) || void 0 === je || je.onCards("lobby" === ee[0] ? ee[9] : [])
            }
          }
        }
      }
  },
  43343: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(40440),
      Re = je(1515);

    function ne(ee) {
      let {
        place: Qe,
        hidden: je = !1,
        children: le
      } = ee;
      return "OverHotbar" !== Qe ? (0, Re.jsx)("div", {
        className: Me()("ClientGameCentreSlot", Qe, {
          Hidden: je
        }),
        children: le
      }) : (0, Re.jsx)(ae.e, {
        children: (0, Re.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Re.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: le
          })
        })
      })
    }
  },
  43569: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(69),
      Me = je(1515);
    const ae = (0, le.memo)((function(ee) {
      let {
        controller: Qe
      } = ee;
      return (0, Me.jsxs)("div", {
        className: "DamageFeedback",
        ref: Qe.bindElement,
        children: [(0, Me.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Me.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Me.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43567: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye
    });
    var le = je(3899),
      Me = je(28);
    const ae = "DamageFeedbackArcsShown",
      Re = .45,
      ne = .2;
    class Ye {
      constructor(ee, Qe) {
        let {
          arcs: je = !0,
          edgeGlow: le = !0,
          lowHealthShade: ae = !0,
          enabled: Re = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ee, this.localPlayerId = Qe, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Pa = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ee => {
          var Qe, je;
          this.clearHits(), this.root = ee, this.lowLayer = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackLow")) && void 0 !== Qe ? Qe : null, this.arcLayer = null !== (je = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackArcs")) && void 0 !== je ? je : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: je,
          edgeGlow: le,
          lowHealthShade: ae
        }, this.enabled = Re, this.token = Me.i.subscribe("damagedByOtherPlayer", (ee => {
          let {
            direction: Qe,
            fa: je
          } = ee;
          this.onHurt(Qe, je)
        })), this.syncHealth(), this.showCustomDamage()
      }
      sG(ee) {
        ee !== this.enabled && (this.enabled = ee, this.showCustomDamage(), ee || this.clearHits(), this.showRoot())
      }
      frame(ee) {
        this.syncHealth(), this.cameraHeading = ee;
        for (const Qe of this.arcs) this.drawArcAngle(Qe)
      }
      dispose() {
        Me.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(ae)
      }
      showCustomDamage() {
        document.body.classList.toggle(ae, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ee;
        const Qe = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          je = null !== (ee = null === Qe || void 0 === Qe ? void 0 : Qe.watchingId) && void 0 !== ee ? ee : null;
        je !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = je);
        const Me = (0, le.e)(Qe, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          ae = (0, le.e)(Qe, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Re = (0, le.e)(Qe, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Me, this.readHealth) && Object.is(ae, this.readShield) && Object.is(Re, this.readMaxHealth)) return;
        if (this.readHealth = Me, this.readShield = ae, this.readMaxHealth = Re, null === Me || void 0 === Me || !Re) return this.lastHealthPool = null, this.maxHealth = null, this.Pa = 1, this.dead = !1, void this.drawLow();
        const ne = Me + (null !== ae && void 0 !== ae ? ae : 0);
        if (null !== this.lastHealthPool && ne < this.lastHealthPool) {
          const ee = performance.now(),
            Qe = (this.lastHealthPool - ne) / Re;
          this.lastDrop = ee - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Qe,
            at: this.lastDrop.at
          } : {
            frac: Qe,
            at: ee
          }
        }
        this.dead = Me <= 0, this.dead && this.clearHits(), this.lastHealthPool = ne, this.maxHealth = Re, this.Pa = Me > 0 ? Me / Re : 1, this.drawLow()
      }
      onHurt(ee, Qe) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const je = Math.min(1, this.takeDamageFrac(Qe) / .3);
        null !== ee && this.parts.arcs && this.showArc(ee, je), this.parts.edgeGlow && this.flashEdge(null === ee ? null : ee - this.cameraHeading, .4 + .6 * je)
      }
      takeDamageFrac(ee) {
        if (void 0 !== ee && this.maxHealth) return ee / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Qe
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Qe
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ee = oe((Re - this.Pa) / .25),
          Qe = oe((ne - this.Pa) / .15000000000000002),
          je = this.Pa < Re;
        this.lowLayer.classList.toggle("Active", je), this.lowLayer.classList.toggle("Critical", this.Pa < ne), this.lowLayer.style.opacity = String(je ? .55 + .3 * ee + .15 * Qe : 0)
      }
      showArc(ee, Qe) {
        var je, le;
        if (!this.arcLayer) return;
        let Me = this.arcs.find((Qe => re(Qe.direction, ee) < .6));
        if (!Me) {
          const Qe = document.createElement("div");
          Qe.className = "DamageFeedbackArc", Qe.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Qe), Me = {
            element: Qe,
            direction: ee,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Me)
        }
        Me.direction = ee, this.drawArcAngle(Me);
        const ae = Me.fade ? Number(getComputedStyle(Me.element).opacity) : 0;
        null === (je = Me.fade) || void 0 === je || je.cancel(), null === (le = Me.pop) || void 0 === le || le.cancel(), Me.element.style.opacity = "1";
        const Re = Me.element.animate([{
          opacity: ae
        }, {
          opacity: 1
        }], 144);
        Me.fade = Re, Me.pop = Me.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Qe
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const ne = Me;
        Re.onfinish = () => {
          if (ne.fade !== Re) return;
          const ee = ne.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ee.startTime = Re.startTime, ne.fade = ee, ee.onfinish = () => {
            ne.fade === ee && (ne.element.remove(), Ke(this.arcs, ne))
          }
        }
      }
      drawArcAngle(ee) {
        const Qe = ee.direction - this.cameraHeading;
        (null === ee.drawnAngle || Math.abs(Qe - ee.drawnAngle) > .005) && (ee.drawnAngle = Qe, ee.element.style.rotate = `${Qe}rad`)
      }
      flashEdge(ee, Qe) {
        var je, le, Me;
        if (!this.root) return;
        let ae = this.flashes.find((Qe => null === Qe.angle || null === ee ? Qe.angle === ee : re(Qe.angle, ee) < .5));
        if (!ae) {
          const Qe = document.createElement("div");
          Qe.className = "DamageFeedbackFlash";
          const je = Qe.appendChild(document.createElement("div"));
          je.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Qe, this.arcLayer), ae = {
            element: Qe,
            glow: je,
            angle: ee,
            level: 0,
            animation: null
          }, this.flashes.push(ae)
        }
        const Re = null === (je = ae.animation) || void 0 === je || null === (le = je.effect) || void 0 === le ? void 0 : le.getComputedTiming().progress,
          ne = null === Re || void 0 === Re ? 0 : ae.level * (1 - Re);
        ae.level = Math.min(1, Math.max(Qe, ne + .6 * Qe)), ae.angle = ee;
        const {
          x: Ye,
          y: oe,
          rx: ie,
          ry: Ae
        } = function(ee, Qe) {
          const je = window.innerWidth,
            le = window.innerHeight;
          if (null === ee) return {
            x: je / 2,
            y: le / 2,
            rx: 0,
            ry: 0
          };
          const Me = Math.sin(ee),
            ae = -Math.cos(ee),
            Re = je / 2 / Math.max(1e-6, Math.abs(Me)),
            ne = le / 2 / Math.max(1e-6, Math.abs(ae)),
            Ye = Math.min(Re, ne),
            re = Math.round(je / 2 + Me * Ye),
            oe = Math.round(le / 2 + ae * Ye),
            Ke = le / 100 * (.85 + .25 * Qe),
            ie = Re <= ne,
            Ae = Math.round((ie ? 30 : 74) * Ke),
            we = Math.round((ie ? 58 : 26) * Ke);
          return {
            x: re,
            y: oe,
            rx: Ae,
            ry: we
          }
        }(ee, ae.level), {
          style: we
        } = ae.glow;
        ae.glow.classList.toggle("Everywhere", null === ee), we.setProperty("--glowX", `${Ye}px`), we.setProperty("--glowY", `${oe}px`), we.setProperty("--glowRx", `${ie}px`), we.setProperty("--glowRy", `${Ae}px`), ae.element.style.transformOrigin = `${Ye}px ${oe}px`, null === (Me = ae.animation) || void 0 === Me || Me.cancel();
        const fe = ae.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: ae.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * ae.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * ae.level
        });
        ae.animation = fe;
        const Ne = ae;
        fe.onfinish = () => {
          Ne.animation === fe && (Ne.element.remove(), Ke(this.flashes, Ne))
        }
      }
      clearHits() {
        for (const le of this.arcs) {
          var ee, Qe;
          null === (ee = le.fade) || void 0 === ee || ee.cancel(), le.fade = null, null === (Qe = le.pop) || void 0 === Qe || Qe.cancel(), le.element.remove()
        }
        this.arcs.length = 0;
        for (const le of this.flashes) {
          var je;
          null === (je = le.animation) || void 0 === je || je.cancel(), le.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function re(ee, Qe) {
      return Math.abs(Math.atan2(Math.sin(ee - Qe), Math.cos(ee - Qe)))
    }

    function oe(ee) {
      return Math.max(0, Math.min(1, ee))
    }

    function Ke(ee, Qe) {
      const je = ee.indexOf(Qe); - 1 !== je && ee.splice(je, 1)
    }
  },
  43325: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(2434),
      Me = je(43307),
      ae = je(1515);

    function Re(ee) {
      let {
        status: Qe,
        cards: je
      } = ee;
      const Re = (0, le.m)("localPlayerAlive");
      return (0, Me.o)() ? null : (0, ae.jsxs)(ae.Fragment, {
        children: [Qe, Re && je]
      })
    }
  },
  43327: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => fe,
      i: () => Pe,
      l: () => Ae,
      n: () => Ne
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1676),
      ne = je(37294),
      Ye = je(40467),
      re = je(20),
      oe = je(1412),
      Ke = je(1515);
    const ie = 10;

    function Ae(ee) {
      let {
        waiting: Qe,
        startsAt: je,
        children: Me
      } = ee;
      const [ae, Re] = (0, le.useState)(null), [Ye, re] = (0, le.useState)(null), {
        top: oe
      } = (0, ne.q)(ae, Ye);
      return (0, Ke.jsx)("div", {
        ref: re,
        className: "LobbyStatusContainer",
        style: null === oe ? void 0 : {
          top: oe
        },
        children: (0, Ke.jsxs)("div", {
          ref: Re,
          className: "LobbyStatus",
          children: [(0, Ke.jsx)(we, {
            waiting: Qe,
            startsAt: je
          }), void 0 !== Me && (0, Ke.jsx)("div", {
            className: "LobbyStatusRow",
            children: Me
          })]
        })
      })
    }

    function we(ee) {
      let {
        waiting: Qe,
        startsAt: je
      } = ee;
      const {
        t: le
      } = (0, oe.F)(), Me = (0, Ye.h)(Qe ? 0 : je);
      return (0, Ke.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Qe && (0, Ke.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: le("clientGameLobby:waiting")
        }), !Qe && (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: le("clientGameLobby:startingIn")
          }), (0, Ke.jsx)("span", {
            className: ae()("LobbyCountdownTime", {
              Soon: Me < ie
            }),
            children: (0, Ye.d)(Me)
          })]
        })]
      })
    }

    function fe(ee) {
      let {
        count: Qe,
        cap: je,
        mine: le,
        style: Me,
        label: Re,
        className: ne,
        title: Ye
      } = ee;
      const {
        t: re
      } = (0, oe.F)();
      return (0, Ke.jsxs)("span", {
        className: ae()("LobbyPad", ne, {
          Mine: le,
          Full: Qe >= je
        }),
        style: Me,
        title: Ye,
        children: [Re, (0, Ke.jsx)("span", {
          className: "LobbyPadCount",
          children: re("clientGameLobby:teamCount", {
            count: Qe,
            cap: je
          })
        })]
      })
    }

    function Ne(ee) {
      let {
        onPad: Qe
      } = ee;
      const {
        t: je
      } = (0, oe.F)(), {
        isTouchScreen: le
      } = (0, re.n)(["isTouchScreen"]);
      return (0, Ke.jsx)("span", {
        className: "LobbyTeamHint",
        children: je(le ? "clientGameLobby:teamHintTouch" : Qe ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Pe(ee) {
      let {
        count: Qe,
        max: je
      } = ee;
      const {
        t: le
      } = (0, oe.F)();
      return (0, Ke.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Ke.jsx)(Re.e, {
          name: "user-group"
        }), le("clientGameLobby:players", {
          count: Qe,
          max: je
        })]
      })
    }
  },
  43285: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      g: () => Ye
    });
    var le = je(43293),
      Me = je(42376),
      ae = je(28);
    const Re = "clientGame:mapVote";
    class ne {
      constructor(ee, Qe) {
        this.iK = ee, this.api = Qe, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ee => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ee
          }), this.flush()
        }, this.addMap = (ee, Qe) => {
          this.api.sendMessageToServer(le.f, {
            lobbyMapKey: ee,
            shownPrice: Qe
          })
        }, this.showAddMap = ee => {
          this.api.sendMessageToServer(le.j, {
            shown: ee
          })
        }, this.setHidden = ee => {
          this.set({
            ...this.view,
            hidden: ee
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(ee) {
        const Qe = ee.map((ee => ee[0])).join("\n");
        if (Qe !== this.cardsKey) return this.cardsKey = Qe, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const je = this.view.pending;
        if (null === je) return;
        const le = ee.find((ee => ee[0] === je));
        (!le || le[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ee = this.view.pending;
        this.unsent && null !== ee && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(le.n, {
          lobbyMapKey: ee
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ee || this.set({
            ...this.view,
            pending: null
          })
        }), Me.e))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ee) {
        this.view = ee, this.iK(ee)
      }
    }

    function Ye(ee) {
      return new ne((ee => {
        ae.i.iK(Re, ee, !0)
      }), ee)
    }
  },
  43329: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => iQ
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(43293),
      ne = je(40440),
      Ye = je(1676),
      re = je(37120),
      oe = je(2471),
      Ke = je(2456),
      ie = je(6941),
      Ae = je(3830),
      we = je(2328),
      fe = je(6160),
      Ne = je(4743),
      Pe = je(1765),
      me = je(1521),
      pe = je(1532),
      ce = je(20),
      ve = je(2434),
      Se = je(1412),
      he = je(1813),
      Ge = je(43285),
      Fe = je(957),
      ge = je(151);
    const te = {
      [Re.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Fe.r
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Be(ee) {
      var Qe;
      let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : te;
      return null !== (Qe = (0, ge.c)(je, ee)) && void 0 !== Qe ? Qe : null
    }
    var ze = je(42376),
      Le = je(2039),
      Te = je(4287);
    var Ue = je(3838),
      qe = je(2379),
      Je = je(1583),
      We = je(1486),
      Ce = je(4205),
      ye = je(1515);
    const Ie = 1e4,
      He = 6e4;
    let se = null;

    function be() {
      var ee, Qe;
      return null !== (ee = null === (Qe = Be(Re.c)) || void 0 === Qe ? void 0 : Qe.price) && void 0 !== ee ? ee : null
    }

    function de(ee, Qe, je, Me) {
      const {
        t: ae
      } = (0, Se.F)(), [ne, Ye] = (0, le.useState)(!1), [re, oe] = (0, le.useState)(!1), Ke = Me && "open" === (null === ee || void 0 === ee ? void 0 : ee[0]) ? ee[1] : null, ie = Me && "pending" === (null === ee || void 0 === ee ? void 0 : ee[0]);
      (0, le.useEffect)((() => {
        if (!Me) return;
        Qe.showAddMap(!0);
        const ee = setInterval((() => {
          Qe.showAddMap(!0)
        }), Ie);
        return () => {
          clearInterval(ee), Qe.showAddMap(!1)
        }
      }), [Me, Qe]), (0, le.useEffect)((() => {
        if (!re) return;
        const ee = setTimeout((() => {
          oe(!1)
        }), ze.e);
        return () => {
          clearTimeout(ee)
        }
      }), [re, ee]);
      const Ae = ie || void 0 !== ee && null !== ee && "open" !== ee[0];
      (0, le.useEffect)((() => {
        Ae && re && oe(!1)
      }), [Ae, re]), (0, le.useEffect)((() => {
        null === Ke && Ye(!1)
      }), [Ke]);
      return {
        maps: Ke,
        adding: ie || re,
        pickerOpen: ne && null !== Ke,
        pressAdd: () => {
          (0, Le.h)({
            id: "map_vote.add_map"
          }), Ye(!0)
        },
        pressBack: () => {
          (0, Le.h)({
            id: "map_vote.add_map_back"
          }), Ye(!1)
        },
        buy: ee => {
          const [le, Me, ne] = ee;
          (0, Le.h)({
            id: "map_vote.add_map_pick",
            value: le
          });
          const re = function() {
            var ee, Qe;
            const je = null !== (ee = null === (Qe = Ce.premiumCurrencyWalletStore.getState().data) || void 0 === Qe ? void 0 : Qe.balance) && void 0 !== ee ? ee : null,
              le = be();
            if (null === je || null === le) return null;
            return je < le ? "short" : "decline"
          }();
          (async function(ee, Qe, je) {
            const le = Be(ee);
            return null === le ? null : await (0, Te.q)(Qe, je, le.price, `inGameItem:${ee}`) ? le.price : null
          })(Re.c, ae("mapPick:confirmTitle", {
            map: Me
          }), (0, ye.jsx)(ke, {
            name: Me,
            src: `/textures/games/${je}/${ne}`
          })).then((ee => {
            (0, Le.h)({
              id: "map_vote.add_map_confirm",
              value: null !== ee ? "buy" : null !== re && void 0 !== re ? re : "unknown"
            }), null !== ee && (Ye(!1), oe(!0), Qe.addMap(le, ee))
          }))
        }
      }
    }

    function ke(ee) {
      let {
        name: Qe,
        src: je
      } = ee;
      const {
        t: le
      } = (0, Se.F)();
      return (0, ye.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, ye.jsx)("img", {
          alt: "",
          src: je
        }), (0, ye.jsx)("div", {
          className: "MapAddConfirmName",
          children: Qe
        }), (0, ye.jsx)("div", {
          className: "MapAddConfirmText",
          children: le("mapPick:confirmText")
        })]
      })
    }

    function Oe(ee) {
      let {
        price: Qe
      } = ee;
      return (0, ye.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, ye.jsx)(Ue.i, {}), Qe]
      })
    }

    function Xe(ee) {
      let {
        adding: Qe,
        price: je,
        onOpen: le
      } = ee;
      const {
        t: Me
      } = (0, Se.F)();
      return (0, ye.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: Qe,
        ...(0, he.g)(le, "pointerup"),
        children: [(0, ye.jsx)(Ye.e, {
          name: "plus"
        }), Me(Qe ? "mapPick:adding" : "mapPick:addMapShort"), !Qe && (0, ye.jsx)(Oe, {
          price: je
        })]
      })
    }

    function xe(ee) {
      let {
        maps: Qe,
        imageDir: je,
        onPick: le,
        onBack: Me
      } = ee;
      const {
        t: ae
      } = (0, Se.F)();
      return (0, ye.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, ye.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, ye.jsx)("span", {
            className: "MapVoteTitle",
            children: ae("mapPick:pickTitle")
          }), (0, ye.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, he.g)(Me, "pointerup"),
            children: [(0, ye.jsx)(Ye.e, {
              name: "arrow-left"
            }), ae("mapPick:back")]
          })]
        }), (0, ye.jsx)("div", {
          className: "MapAddPickerMaps",
          children: Qe.map((ee => {
            const [Qe, Me, ae] = ee;
            return (0, ye.jsx)(Ee, {
              name: Me,
              src: `/textures/games/${je}/${ae}`,
              onPick: () => {
                le(ee)
              }
            }, Qe)
          }))
        })]
      })
    }

    function Ee(ee) {
      let {
        name: Qe,
        src: je,
        onPick: Me
      } = ee;
      const [ae, Re] = (0, le.useState)(!1);
      return (0, ye.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, he.g)(Me, "pointerup"),
        children: [(0, ye.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !ae && (0, ye.jsx)("img", {
            alt: "",
            src: je,
            onError: () => {
              Re(!0)
            }
          })
        }), (0, ye.jsx)("span", {
          className: "MapAddPickerMapName",
          children: Qe
        })]
      })
    }

    function Ve(ee) {
      var Qe;
      let {
        addedBy: je
      } = ee;
      const {
        t: le
      } = (0, Se.F)(), Me = null === (Qe = (0, ve.m)("players").byId[je]) || void 0 === Qe ? void 0 : Qe.name, ae = Me ? le("mapPick:addedBy", {
        player: (0, We.g)(Me, qe.gameBridge.latest("hiddenPlayerNames"))
      }) : le("mapPick:addedTag");
      return (0, ye.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, ye.jsx)(Ye.e, {
          name: "plus"
        }), (0, ye.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: ae
        })]
      })
    }
    var ue = je(4005),
      Ze = je(2538),
      De = je(5546),
      eQ = je(1329),
      QQ = je(28);
    const jQ = 4,
      lQ = 1e3,
      MQ = [".LobbyStatus"],
      aQ = [...MQ, ".ChatIconWrapper", ".ChatInputWrapper"],
      RQ = [...aQ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      nQ = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      YQ = [...nQ, ".HotBarContainer.Touch .TouchInventoryKey"];
    const rQ = "mapVoteStrip",
      oQ = 8;

    function KQ() {
      const ee = (0, me.l)();
      return 1 === ee.length && ee[0] === rQ && ((0, me.n)(rQ), !0)
    }

    function iQ(ee) {
      var Qe, je, Me, ie, Ae;
      let {
        maps: me,
        myVoteWeight: ve,
        votes: ge,
        imageDir: te,
        mutationLabel: Be,
        className: ze,
        mapAdd: Te
      } = ee;
      const {
        t: Ue
      } = (0, Se.F)(), qe = ve > 1, We = (0, oe.c)(), Ce = !qe && We, [Ie, ke] = (0, le.useState)(null), Oe = (0, Pe.f)(Ge.d, ge.getView()), {
        isTouchScreen: Ee,
        openInGameMenuName: Ve,
        openEverythingMenuName: oQ,
        loadingOverlayVisible: iQ
      } = (0, ce.n)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), wQ = function(ee, Qe) {
        const [je, Me] = (0, le.useState)(null);
        return (0, le.useLayoutEffect)((() => {
          if (!ee) return;
          const je = () => {
            const je = ee.getBoundingClientRect(),
              le = ee => [...document.querySelectorAll(ee.join(","))].flatMap((ee => {
                const Qe = ee.getBoundingClientRect(),
                  le = (Qe.left + Qe.right) / 2,
                  Me = (0, Ze.e)(ee) && !ee.closest(".HudPreviewStage");
                return Qe.width > 0 && Qe.height > 0 && le > je.left && le < je.right && Me ? [Qe] : []
              })),
              ae = Qe && matchMedia("(orientation: portrait)").matches,
              Re = Qe && ((0, eQ.j)(window.innerWidth, window.innerHeight) || matchMedia(eQ.d).matches);
            let ne = ae ? aQ : MQ;
            Re && (ne = RQ);
            let Ye = 0;
            for (const ee of le(ne)) Ye = Math.max(Ye, ee.bottom);
            let re = ae && !Re ? window.innerHeight / 2 : window.innerHeight;
            for (const ee of le(Re ? nQ : YQ)) re = Math.min(re, ee.top);
            const oe = {
              top: Ye + jQ,
              bottom: Math.max(Ye + jQ, re - jQ)
            };
            Me((ee => (null === ee || void 0 === ee ? void 0 : ee.top) === oe.top && ee.bottom === oe.bottom ? ee : oe))
          };
          let le = 0;
          const ae = () => {
            cancelAnimationFrame(le), le = requestAnimationFrame(je)
          };
          je();
          const Re = setInterval(je, lQ);
          window.addEventListener("resize", ae);
          const ne = [(0, QQ.k)(ue.e, ae), (0, QQ.k)(De.d, ae)];
          return () => {
            clearInterval(Re), cancelAnimationFrame(le), window.removeEventListener("resize", ae);
            for (const ee of ne) ee()
          }
        }), [ee, Qe]), je
      }(Ie, Ee), fQ = function() {
        const ee = !1,
          [Qe, je] = (0, le.useState)(!0 === se);
        return (0, le.useEffect)((() => {
          let ee = !0;
          return (0, Je.n)(Fe.r, {
            maxAgeMs: He
          }).catch((() => null)).then((Qe => {
            se = null !== Qe && void 0 !== Qe ? Qe : se, ee && je(!0 === se)
          })), () => {
            ee = !1
          }
        }), [ee]), Qe
      }(), NQ = de(Te, ge, te, fQ), PQ = be(), mQ = fQ && null !== PQ && (null !== NQ.maps || NQ.adding), pQ = null !== Ve || null !== oQ;
      ! function(ee) {
        const Qe = (0, le.useRef)(!1);
        (0, le.useEffect)((() => {
          ee && !Qe.current && (Qe.current = !0, (0, Le.h)({
            id: "map_vote.add_map_shown"
          }))
        }), [ee])
      }(mQ && !NQ.adding && !Oe.hidden && !iQ && !pQ);
      const cQ = (0, Ne.b)(),
        vQ = !Ee && !Oe.hidden && !pQ && !cQ;
      (0, fe.b)(!0, vQ, rQ, !0);
      const SQ = vQ && !iQ;
      (0, le.useEffect)((() => {
        if (!SQ) return;
        const ee = ee => {
          var Qe;
          ee.isTrusted && "mouse" === ee.pointerType && ee.target === (null === (Qe = (0, pe.ab)().gameRender()) || void 0 === Qe ? void 0 : Qe.canvas) && KQ() && ge.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ee, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ee, {
            capture: !0
          })
        }
      }), [SQ, ge]);
      const hQ = Ce && !iQ;
      (0, le.useEffect)((() => {
        hQ && (0, Ke.d)()
      }), [hQ]);
      const GQ = null !== (Qe = null !== (je = Oe.pending) && void 0 !== je ? je : null === (Me = me.find((ee => ee[6]))) || void 0 === Me ? void 0 : Me[0]) && void 0 !== Qe ? Qe : null,
        FQ = null !== (ie = null === (Ae = me.find((ee => ee[0] === GQ))) || void 0 === Ae ? void 0 : Ae[1]) && void 0 !== ie ? ie : null;
      return iQ ? null : Oe.hidden ? (0, ye.jsx)(ne.e, {
        children: (0, ye.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, he.g)((() => {
            ge.setHidden(!1)
          }), "pointerup"),
          children: [(0, ye.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Ue("clientGameLobby:mapVote")
          }), (0, ye.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== FQ && void 0 !== FQ ? FQ : Ue("clientGameLobby:notVoted")
          }), !Ee && (0, ye.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Ue("clientGameLobby:voteInShop"), (0, ye.jsx)(we.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, ye.jsx)(Ye.e, {
            name: "angle-up"
          })]
        })
      }) : (0, ye.jsx)("div", {
        className: ae()("MapVoteOverlay", {
          Touch: Ee
        }),
        style: null === wQ ? void 0 : {
          top: wQ.top,
          height: wQ.bottom - wQ.top
        },
        children: (0, ye.jsxs)("div", {
          ref: ke,
          className: ae()("MapVoteStrip", ze, {
            Touch: Ee
          }),
          children: [(0, ye.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, ye.jsx)("span", {
              className: "MapVoteTitle",
              children: Ue("clientGameLobby:voteTitle")
            }), (0, ye.jsx)("span", {
              className: "MapVoteHint",
              children: Ue("clientGameLobby:voteHint")
            }), Ce && (0, ye.jsx)(re.c, {
              title: Ue("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Ke.c)()
              }
            }), mQ && (0, ye.jsx)(Xe, {
              adding: NQ.adding,
              price: PQ,
              onOpen: () => {
                NQ.adding || NQ.pressAdd()
              }
            }), (0, ye.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, he.g)((() => {
                ge.setHidden(!0)
              }), "pointerup"),
              children: [Ue("clientGameLobby:hide"), (0, ye.jsx)(Ye.e, {
                name: "angle-down"
              })]
            })]
          }), qe && (0, ye.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Ue("hyperMapVote:yourVoteCounts")
          }), NQ.pickerOpen && null !== NQ.maps && (0, ye.jsx)(xe, {
            maps: NQ.maps,
            imageDir: te,
            onPick: NQ.buy,
            onBack: NQ.pressBack
          }), (0, ye.jsx)("div", {
            className: "MapVoteCards",
            hidden: NQ.pickerOpen,
            style: {
              "--map-cards": me.length
            },
            children: me.map(((ee, Qe) => (0, ye.jsx)(AQ, {
              map: ee,
              chance: (0, Re.r)(me, Qe),
              mine: GQ === ee[0],
              onVote: ee => {
                ge.vote(ee), KQ()
              },
              showHeads: !Ee,
              imageDir: te,
              mutationLabel: Be(ee[3]),
              addShown: fQ
            }, ee[0])))
          })]
        })
      })
    }

    function AQ(ee) {
      let {
        map: Qe,
        chance: je,
        mine: Me,
        onVote: Re,
        showHeads: ne,
        imageDir: re,
        mutationLabel: oe,
        addShown: Ke
      } = ee;
      const {
        t: Ae
      } = (0, Se.F)(), [we, fe, Ne, , Pe, , , me, pe, ce] = Qe, [ve, Ge] = (0, le.useState)(!1);
      return (0, ye.jsxs)("button", {
        type: "button",
        className: ae()("MapVoteCard", {
          Mine: Me
        }),
        "aria-pressed": Me,
        ...(0, he.g)((() => {
          Me || Re(we)
        }), "pointerup"),
        children: [(0, ye.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== pe && (0, ye.jsx)(ie.b, {
            game: {
              schematicId: pe
            }
          }), null === pe && !ve && (0, ye.jsx)("img", {
            alt: "",
            src: `/textures/games/${re}/${Ne}`,
            onError: () => {
              Ge(!0)
            }
          }), Pe && (0, ye.jsx)("span", {
            className: "MapVoteCardNew",
            children: Ae("clientGameLobby:new")
          }), ce && Ke && (0, ye.jsx)(Ve, {
            addedBy: ce
          }), null !== oe && (0, ye.jsx)("span", {
            className: "MapVoteCardMutation",
            children: oe
          }), !Me && (0, ye.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Ae("clientGameLobby:vote")
          }), Me && (0, ye.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, ye.jsx)(Ye.e, {
              name: "check"
            })
          })]
        }), (0, ye.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, ye.jsx)("span", {
            className: "MapVoteCardName",
            children: fe
          }), (0, ye.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [me.length, (0, ye.jsx)(Ye.e, {
              name: "user"
            })]
          })]
        }), (0, ye.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, ye.jsx)("i", {
            style: {
              width: `${je}%`
            }
          })
        }), (0, ye.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [ne && (0, ye.jsx)(wQ, {
            voters: me
          }), (0, ye.jsx)("span", {
            className: "MapVoteCardChance",
            children: Ae("clientGameLobby:chance", {
              percent: je
            })
          })]
        })]
      })
    }

    function wQ(ee) {
      let {
        voters: Qe
      } = ee;
      const je = (0, ve.m)("players");
      return (0, ye.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Qe.slice(0, oQ).map((ee => {
          var Qe;
          const le = null === (Qe = je.byId[ee]) || void 0 === Qe ? void 0 : Qe.cosmetics;
          return le && (0, ye.jsx)(Ae.d, {
            cosmetics: le
          }, ee)
        }))
      })
    }
  },
  43301: (ee, Qe, je) => {
    je.d(Qe, {
      j: () => ie,
      b: () => we,
      f: () => Ae
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1676),
      Re = je(1768),
      ne = je(6152),
      Ye = je(6950),
      re = je(3916),
      oe = je(43307),
      Ke = je(1515);

    function ie(ee) {
      let {
        titleId: Qe,
        title: je,
        meta: le,
        leading: Ye,
        className: oe,
        children: ie,
        footer: Ae
      } = ee;
      return (0, Ke.jsx)(ne.d, {
        close: re.s,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Ke.jsxs)("section", {
          className: Me()("MatchBoard", oe),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Qe,
          children: [(0, Ke.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Ye, (0, Ke.jsxs)("h2", {
              id: Qe,
              className: "SmallTextBold",
              children: [(0, Ke.jsx)(ae.e, {
                name: "list"
              }), je]
            }), (0, Ke.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: le
            }), (0, Ke.jsx)(Re.p, {
              className: "MatchBoardClose",
              onClick: re.s
            })]
          }), (0, Ke.jsx)("div", {
            className: "MatchBoardColumns",
            children: ie
          }), Ae && (0, Ke.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Ae
          })]
        })
      })
    }

    function Ae(ee) {
      let {
        columns: Qe,
        teamStyle: je,
        rows: le,
        getRowKey: ae,
        renderRow: Re,
        className: ne
      } = ee;
      return (0, Ke.jsx)("div", {
        className: Me()("MatchBoardColumn", ne),
        style: je,
        children: (0, Ke.jsx)(Ye.b, {
          className: Me()("MatchBoardTable", {
            Team: void 0 !== je
          }),
          columns: Qe,
          rows: le,
          getRowKey: ae,
          renderRow: Re
        })
      })
    }

    function we(ee) {
      let {
        playerId: Qe,
        name: je,
        mine: le,
        dead: ae,
        values: Re,
        lead: ne,
        note: Ye,
        style: re
      } = ee;
      return (0, Ke.jsxs)("tr", {
        className: Me()({
          Mine: le,
          Dead: ae
        }),
        style: re,
        children: [(0, Ke.jsx)("td", {
          children: (0, Ke.jsxs)("span", {
            className: "MatchBoardName",
            children: [ne, (0, Ke.jsx)(oe.b, {
              playerId: Qe
            }), (0, Ke.jsx)("span", {
              className: "MatchBoardNameText",
              children: je
            }), Ye && (0, Ke.jsx)("small", {
              className: "MatchBoardNote",
              children: Ye
            })]
          })
        }), Re.map(((ee, Qe) => (0, Ke.jsx)("td", {
          children: ee
        }, Qe)))]
      })
    }
  },
  43375: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1676),
      Re = je(1515);
    const ne = 19,
      Ye = 2 * Math.PI * ne;

    function re(ee) {
      let {
        secondsLeft: Qe,
        totalSeconds: je,
        done: le,
        className: re
      } = ee;
      const oe = je > 0 ? Math.min(1, Qe / je) : 0;
      return (0, Re.jsxs)("div", {
        className: Me()("MatchCountdownRing", re),
        children: [(0, Re.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Re.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: ne
          }), (0, Re.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: ne,
            strokeDasharray: Ye,
            strokeDashoffset: Ye * (1 - (le ? 0 : oe))
          })]
        }), (0, Re.jsxs)("b", {
          className: "FullyFancyText",
          children: [le && (0, Re.jsx)(ae.e, {
            name: "check"
          }), !le && Qe]
        })]
      })
    }
  },
  43366: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne
    });
    var le = je(1676),
      Me = je(43375),
      ae = je(43307),
      Re = je(1515);

    function ne(ee) {
      let {
        killerId: Qe,
        eyebrow: je,
        title: ne,
        detail: Ye,
        state: re
      } = ee;
      return (0, Re.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Qe && (0, Re.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Re.jsx)(ae.b, {
            playerId: Qe
          })
        }), null === Qe && (0, Re.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Re.jsx)(le.e, {
            name: "skull"
          })
        }), (0, Re.jsxs)("div", {
          className: "MatchDeathWho",
          children: [je && (0, Re.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: je
          }), (0, Re.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: ne
          }), Ye && (0, Re.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Ye
          })]
        }), (0, Re.jsx)(Me.c, {
          secondsLeft: re.secondsLeft,
          totalSeconds: re.totalSeconds,
          done: re.alive || re.secondsLeft <= 0
        })]
      })
    }
  },
  43307: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke,
      e: () => fe,
      h: () => we,
      l: () => ie,
      o: () => Ae,
      q: () => oe
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(2434),
      ne = je(3830),
      Ye = je(1486),
      re = je(1515);

    function oe() {
      const ee = (0, Re.m)("hiddenPlayerNames");
      return (0, le.useCallback)((Qe => "" === Qe ? "" : (0, Ye.g)(Qe, ee)), [ee])
    }

    function Ke(ee) {
      var Qe;
      let {
        playerId: je
      } = ee;
      const le = null === (Qe = (0, Re.m)("players").byId[je]) || void 0 === Qe ? void 0 : Qe.cosmetics;
      return (0, re.jsx)(ne.d, {
        cosmetics: null !== le && void 0 !== le ? le : {}
      })
    }

    function ie() {
      return (0, Re.i)("players", (ee => ee.localId))
    }

    function Ae() {
      return (0, Re.i)("connectedGame", (ee => ee.replay))
    }

    function we(ee) {
      let {
        icon: Qe,
        value: je,
        label: le,
        gold: Me = !1
      } = ee;
      return (0, re.jsxs)("div", {
        className: "MatchStat",
        children: [(0, re.jsxs)("b", {
          className: ae()("FullyFancyText", {
            Gold: Me
          }),
          children: [Qe, je]
        }), (0, re.jsx)("span", {
          className: "SmallTextBold",
          children: le
        })]
      })
    }

    function fe(ee) {
      let {
        children: Qe
      } = ee;
      return (0, re.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Qe
      })
    }
  },
  43362: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(69),
      Me = je(3916);

    function ae(ee) {
      (0, le.useEffect)((() => {
        if (!ee) return;
        const Qe = (0, Me.O)(Me.H);
        return () => {
          Qe(), (0, Me.r)()
        }
      }), [ee])
    }
  },
  43359: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      h: () => Re
    });
    var le = je(69);
    const Me = 3e3;

    function ae(ee, Qe) {
      return ee >= Qe - Me
    }

    function Re(ee, Qe) {
      var je;
      const Me = (0, le.useRef)(performance.now()),
        Re = (0, le.useRef)(Qe);
      !Qe && Re.current && (Me.current = performance.now()), Re.current = Qe;
      const ne = (0, le.useRef)(null);
      return ee && ae(ee.at, Me.current) && (ne.current = {
        diedAt: Me.current,
        wire: ee.wire
      }), (null === (je = ne.current) || void 0 === je ? void 0 : je.diedAt) === Me.current ? ne.current.wire : null
    }
  },
  43338: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye
    });
    var le = je(69),
      Me = je(37294),
      ae = je(2119);
    const Re = "--clientGameKillfeedOffset",
      ne = .3;

    function Ye(ee, Qe) {
      (0, le.useLayoutEffect)((() => {
        if (!ee || null === Qe) return;
        let je = null;
        const le = ee => {
            je = ee, null === ee ? document.body.style.removeProperty(Re) : document.body.style.setProperty(Re, `${ee}px`)
          },
          Ye = () => {
            var Qe;
            const Re = document.querySelector(".InGameUi .Killfeed");
            if (!Re) return void le(null);
            const Ye = ne * (0, ae.getRemInPx)(),
              re = Re.getBoundingClientRect().top - (null !== (Qe = je) && void 0 !== Qe ? Qe : Ye);
            le(Math.max(Math.ceil(Ye), Math.ceil(ee.getBoundingClientRect().bottom + Me.d - re)))
          },
          re = new ResizeObserver(Ye);
        re.observe(ee);
        const oe = document.querySelector(`.InGameUi .${Me.j}`);
        return oe && re.observe(oe), Ye(), window.addEventListener("resize", Ye), () => {
          re.disconnect(), window.removeEventListener("resize", Ye), le(null)
        }
      }), [ee, Qe])
    }
  },
  43352: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = je(69);

    function Me(ee) {
      const [Qe, je] = (0, le.useReducer)((ee => ee + 1), 0);
      (0, le.useEffect)((() => {
        const Qe = ee - performance.now();
        if (0 === ee || Qe <= 0) return;
        const le = window.setTimeout(je, Math.ceil(Qe));
        return () => {
          window.clearTimeout(le)
        }
      }), [ee, Qe])
    }
  },
  39934: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => ae
    });
    var le = je(69);
    class Me {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ee) {
        if (ee !== this.value) {
          this.value = ee;
          for (const ee of this.listeners) ee()
        }
      }
      claim(ee) {
        return this.set(ee), () => {
          this.value === ee && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }

    function ae(ee) {
      const [Qe, je] = (0, le.useState)((() => ee.get()));
      return (0, le.useEffect)((() => (je(ee.get()), ee.subscribe((() => {
        je(ee.get())
      })))), [ee]), Qe
    }
  },
  43293: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      f: () => ae,
      j: () => Re,
      n: () => le,
      r: () => Me
    });
    const le = "lobbyMapVote";

    function Me(ee, Qe) {
      const je = ee.reduce(((ee, Qe) => ee + Qe[5]), 0);
      return 0 === je ? 0 === ee.length ? 0 : Math.round(100 / ee.length) : Math.round(ee[Qe][5] / je * 100)
    }
    const ae = "lobbyMapAdd",
      Re = "lobbyMapAddShown",
      ne = "addMapToVote"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);