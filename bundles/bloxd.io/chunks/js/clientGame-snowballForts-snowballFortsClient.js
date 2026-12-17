export const id = 35;
export const ids = [35];
export const modules = {
  39368: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(7148),
      FU = eU(7132);

    function OU(UU) {
      let {
        children: jU,
        showing: eU,
        globallyUniqueKey: OU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: KU = !0,
        keepsMovement: TU = !1
      } = UU;
      return (0, FU.c)(!0, eU, OU, TU), (0, nU.b)(KU, eU), eU || pU ? jU : null
    }
  },
  39585: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(70);

    function FU(UU, jU) {
      (0, nU.useLayoutEffect)((() => {
        if (!jU) return;
        const eU = document.documentElement.classList;
        return eU.add(UU), () => {
          eU.remove(UU)
        }
      }), [UU, jU])
    }
  },
  66822: (UU, jU, eU) => {
    function nU(UU, jU, eU) {
      var nU;
      const {
        width: FU,
        height: OU
      } = eU, pU = null !== (nU = UU.text) && void 0 !== nU ? nU : UU, KU = (pU.x / 100 - .5) * FU, TU = (pU.y / 100 - .5) * OU, wU = FU / 2 - jU.x;
      if (null !== UU.text && Math.abs(KU) <= wU && TU >= jU.top - OU / 2 && TU <= OU / 2 - jU.bottom) return {
        x: pU.x,
        y: pU.y
      };
      const qU = Math.min(0 === KU ? 1 / 0 : wU / Math.abs(KU), TU > 0 ? (OU / 2 - jU.bottom) / TU : TU < 0 ? (jU.top - OU / 2) / TU : 1 / 0);
      return !Number.isFinite(qU) || qU < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + KU * qU / FU * 100,
        y: 50 + TU * qU / OU * 100
      }
    }
    eU.d(jU, {
      b: () => nU
    })
  },
  67191: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => bj
    });
    let nU = function(UU) {
      return UU[UU.Info = 0] = "Info", UU[UU.Own = 1] = "Own", UU[UU.Present = 2] = "Present", UU[UU.Urgent = 3] = "Urgent", UU
    }({});
    const FU = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      OU = 2.5,
      pU = 1500,
      KU = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var TU = eU(70),
      wU = eU(4375),
      qU = eU(66919),
      uU = eU(66922),
      AU = eU(1406),
      lU = eU.n(AU),
      JU = eU(42433),
      WU = eU(1527),
      aU = eU(42487),
      zU = eU(1970),
      fU = eU(39585),
      tU = eU(42466),
      HU = eU(22),
      DU = eU(32),
      RU = eU(66466);
    const LU = 180,
      SU = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function cU(UU, jU, eU) {
      const [, , ...nU] = UU;
      return [jU, eU, ...nU]
    }

    function NU(UU, jU, eU) {
      const nU = JSON.stringify(jU.wire[1]),
        FU = UU.waiting.filter((UU => JSON.stringify(UU.wire[1]) !== nU)),
        OU = jU.wire[5],
        pU = FU.findIndex((UU => UU.wire[5] < OU)),
        KU = -1 === pU ? [...FU, jU] : [...FU.slice(0, pU), jU, ...FU.slice(pU)];
      if (KU.length > 4) {
        const UU = KU[KU.length - 1].wire[5];
        KU.splice(KU.findIndex((jU => jU.wire[5] === UU)), 1)
      }
      const {
        plate: TU
      } = UU, wU = null !== TU && TU.until > eU ? {
        ...TU,
        until: Math.max(eU, Math.min(TU.until, UU.plateShownAt + 1800))
      } : TU;
      return {
        ...UU,
        plate: wU,
        waiting: KU
      }
    }

    function XU(UU, jU) {
      let eU = UU;
      if (eU.big && jU >= eU.big.until + LU && (eU = {
          ...eU,
          big: null
        }), eU.plate && jU < eU.plate.until + LU) return eU;
      const nU = eU.waiting.filter((UU => jU - UU.at < 8e3));
      if (0 === nU.length) return null === eU.plate && 0 === eU.waiting.length ? eU : {
        ...eU,
        plate: null,
        waiting: []
      };
      const [FU, ...OU] = nU, pU = OU.length > 0 ? Math.min(FU.wire[3], 1800) : FU.wire[3];
      return {
        ...eU,
        plate: {
          ...FU,
          until: jU + pU
        },
        plateShownAt: jU,
        waiting: OU
      }
    }
    const oU = "fortsRoundChanged",
      EU = "fortsSelfChanged",
      BU = "fortsToastChanged",
      ZU = "fortsMarkersChanged",
      rU = "fortsRoundEndChanged",
      YU = "fortsFrozenByChanged",
      IU = "fortsItemChanged",
      GU = "fortsBoardChanged",
      hU = "fortsIntroChanged",
      VU = ["", !1, 0, 0, [], null],
      yU = "snowballFortsHintsSeen";

    function iU() {
      var UU;
      return null !== (UU = DU.g.getItem(yU)) && void 0 !== UU ? UU : []
    }

    function gU(UU) {
      var jU;
      const eU = UU[1][0];
      return null !== (jU = FU.find((UU => UU === eU))) && void 0 !== jU ? jU : null
    }
    class QU {
      constructor() {
        this.round = {
          wire: ["none"],
          endsAt: 0,
          move: null
        }, this.self = {
          frozenEndsAt: 0,
          frozenMs: 1,
          thawing: !1,
          protectedEndsAt: 0
        }, this.toasts = SU, this.intro = {
          map: "",
          isNew: !1,
          modifier: "",
          key: 0,
          until: 0
        }, this.markers = [], this.markersAt = 0, this.roundEnd = {
          wire: ["none"],
          key: 0,
          closesAt: 0
        }, this.frozenBy = ["", 0, 0], this.item = {
          item: "",
          charges: 0,
          endsAt: 0,
          ms: 1
        }, this.board = {
          wire: VU,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(UU) {
        const jU = "round" === UU[0] && "starting" !== UU[5] ? (0, RU.d)(UU[4], this.round.endsAt) : 0;
        this.round = {
          wire: UU,
          endsAt: jU,
          move: this.lineMove(UU)
        }, "round" === UU[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === UU[0] && this.receiveBoard(VU), HU.m.Au(oU, this.round, !0)
      }
      lineMove(UU) {
        const jU = this.round.wire;
        if ("round" !== UU[0] || "starting" === UU[5]) return null;
        if ("round" !== jU[0] || "starting" === jU[5] || jU[2] === UU[2]) return this.round.move;
        const eU = UU[2] - jU[2],
          nU = eU > 0 ? "Ice" : "Snow",
          FU = Math.abs(eU),
          OU = performance.now(),
          pU = this.round.move,
          KU = (null === pU || void 0 === pU ? void 0 : pU.gainer) === nU && OU - this.moveAt < 100;
        return this.moveAt = OU, {
          gainer: nU,
          rows: KU ? pU.rows + FU : FU,
          key: ++this.moveKey
        }
      }
      receiveSelf(UU) {
        let [, , jU, eU, nU] = UU;
        const FU = performance.now(),
          OU = this.self.frozenEndsAt > FU;
        this.self = {
          frozenEndsAt: jU > 0 ? FU + jU : 0,
          frozenMs: jU > 0 ? OU ? this.self.frozenMs : jU : 1,
          thawing: eU,
          protectedEndsAt: nU > 0 ? FU + nU : 0
        }, HU.m.Au(EU, this.self, !0)
      }
      receiveToast(UU) {
        const jU = this.unseenOnly(UU);
        jU && this.setToasts(function(UU, jU, eU, FU) {
          const OU = {
            wire: jU,
            key: eU,
            at: FU,
            until: FU + jU[3]
          };
          if ("big" === jU[0]) {
            if (jU[5] === nU.Urgent || FU - UU.lastBigAt >= 15e3) {
              const {
                big: jU
              } = UU;
              return XU({
                ...null !== jU && jU.until - FU > jU.wire[3] / 2 && jU.wire[5] !== nU.Urgent ? NU(UU, {
                  ...jU,
                  at: FU,
                  wire: cU(jU.wire, "plate", jU.wire[1])
                }, FU) : UU,
                big: OU,
                lastBigAt: FU
              }, FU)
            }
            return XU(NU(UU, {
              ...OU,
              wire: cU(jU, "plate", jU[1])
            }, FU), FU)
          }
          return XU(NU(UU, OU, FU), FU)
        }(this.toasts, jU, ++this.toastKey, performance.now()))
      }
      receiveIntro(UU) {
        let [jU, eU, nU, FU] = UU;
        this.intro = {
          map: jU,
          isNew: eU,
          modifier: nU,
          key: this.intro.key + 1,
          until: performance.now() + FU
        }, HU.m.Au(hU, this.intro, !0)
      }
      receiveMarkers(UU) {
        this.markers = UU, this.markersAt = performance.now(), HU.m.Au(ZU, this.markers, !0)
      }
      receiveRoundEnd(UU) {
        const jU = "roundEnd" === UU[0] ? performance.now() + UU[6] : 0;
        this.roundEnd = {
          wire: UU,
          key: this.roundEnd.key + 1,
          closesAt: jU
        }, HU.m.Au(rU, this.roundEnd, !0)
      }
      receiveItem(UU) {
        let [jU, eU, nU, FU] = UU;
        this.item = {
          item: jU,
          charges: eU,
          endsAt: performance.now() + nU,
          ms: Math.max(1, FU)
        }, HU.m.Au(IU, this.item, !0)
      }
      receiveBoard(UU) {
        this.board = {
          wire: UU,
          startsAt: (0, RU.d)(UU[2], this.board.startsAt)
        }, HU.m.Au(GU, this.board, !0)
      }
      receiveFrozenBy(UU) {
        this.frozenBy = UU, HU.m.Au(YU, this.frozenBy, !0)
      }
      unseenOnly(UU) {
        const jU = gU(UU);
        return jU && iU().includes(jU) ? "warmGot" === jU ? cU(UU, UU[0], ["warmReady"]) : null : UU
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(UU) {
        var jU;
        window.clearTimeout(this.toastTimer);
        const {
          plate: eU
        } = UU;
        eU && eU.key !== (null === (jU = this.toasts.plate) || void 0 === jU ? void 0 : jU.key) && function(UU) {
          const jU = gU(UU),
            eU = iU();
          jU && !eU.includes(jU) && DU.g.setItem(yU, [...eU, jU])
        }(eU.wire), UU !== this.toasts && (this.toasts = UU, HU.m.Au(BU, this.toasts, !0));
        const nU = function(UU) {
          const jU = [UU.big, UU.plate].filter((UU => null !== UU)).map((UU => UU.until + LU));
          return jU.length > 0 ? Math.min(...jU) : null
        }(UU);
        null !== nU && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(XU(this.toasts, performance.now()))
        }), Math.max(0, nU - performance.now())))
      }
    }
    const CU = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      mU = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      kU = {
        elfSpeed: {
          name: "snowballFortsHud:modifierElfSpeed",
          detail: "snowballFortsHud:modifierElfSpeedDetail"
        },
        moonJump: {
          name: "snowballFortsHud:modifierMoonJump",
          detail: "snowballFortsHud:modifierMoonJumpDetail"
        },
        crateParty: {
          name: "snowballFortsHud:modifierCrateParty",
          detail: "snowballFortsHud:modifierCratePartyDetail"
        }
      },
      sU = {
        snowdrift: {
          title: "snowballFortsHud:momentSnowdrift",
          detail: "snowballFortsHud:momentSnowdriftDetail"
        },
        crumble: {
          title: "snowballFortsHud:momentCrumble",
          detail: "snowballFortsHud:momentCrumbleDetail"
        },
        avalanche: {
          title: "snowballFortsHud:momentAvalanche",
          detail: "snowballFortsHud:momentAvalancheDetail"
        },
        sleighRun: {
          title: "snowballFortsHud:momentSleighRun",
          detail: "snowballFortsHud:momentSleighRunDetail"
        },
        hayDrop: {
          title: "snowballFortsHud:momentHayDrop",
          detail: "snowballFortsHud:momentHayDropDetail"
        },
        iceCracks: {
          title: "snowballFortsHud:momentIceCracks",
          detail: "snowballFortsHud:momentIceCracksDetail"
        },
        giftRun: {
          title: "snowballFortsHud:momentGiftRun",
          detail: "snowballFortsHud:momentGiftRunDetail"
        },
        sugarRush: {
          title: "snowballFortsHud:momentSugarRush",
          detail: "snowballFortsHud:momentRushDetail"
        },
        toyDelivery: {
          title: "snowballFortsHud:momentToyDelivery",
          detail: "snowballFortsHud:momentToyDeliveryDetail"
        },
        luggageDrop: {
          title: "snowballFortsHud:momentLuggageDrop",
          detail: "snowballFortsHud:momentLuggageDropDetail"
        },
        shake: {
          title: "snowballFortsHud:momentShake",
          detail: "snowballFortsHud:momentShakeDetail"
        },
        auroraRush: {
          title: "snowballFortsHud:momentAuroraRush",
          detail: "snowballFortsHud:momentRushDetail"
        },
        yetiStomp: {
          title: "snowballFortsHud:momentYetiStomp",
          detail: "snowballFortsHud:momentYetiStompDetail"
        },
        cookieDrop: {
          title: "snowballFortsHud:momentCookieDrop",
          detail: "snowballFortsHud:momentSleighRunDetail"
        },
        timber: {
          title: "snowballFortsHud:momentTimber",
          detail: "snowballFortsHud:momentTimberDetail"
        },
        mailRun: {
          title: "snowballFortsHud:momentMailRun",
          detail: "snowballFortsHud:momentMailRunDetail"
        },
        iceberg: {
          title: "snowballFortsHud:momentIceberg",
          detail: "snowballFortsHud:momentIcebergDetail"
        }
      },
      bU = {
        throw: ["snowballFortsHud:toastThrow", ""],
        blizzard: ["snowballFortsHud:toastBlizzard", "snowballFortsHud:toastBlizzardDetail"],
        suddenDeath: ["snowballFortsHud:toastSuddenDeath", "snowballFortsHud:toastSuddenDeathDetail"],
        buildHint: ["snowballFortsHud:toastBuildHint", "snowballFortsHud:toastBuildHintDetail"],
        hutThrow: ["snowballFortsHud:toastHutThrow", "snowballFortsHud:toastHutThrowDetail"],
        cantCross: ["snowballFortsHud:toastCantCross", "snowballFortsHud:toastCantCrossDetail"],
        buildOnYourSide: ["snowballFortsHud:toastBuildOnYourSide", "snowballFortsHud:toastBuildOnYourSideDetail"],
        friendFrozen: ["snowballFortsHud:toastFriendFrozen", "snowballFortsHud:toastFriendFrozenDetail"],
        warmGot: ["snowballFortsHud:toastWarmGot", "snowballFortsHud:toastWarmGotDetail"],
        fortDanger: ["snowballFortsHud:toastFortDanger", "snowballFortsHud:toastFortDangerDetail"],
        lobbyStar: ["snowballFortsHud:toastLobbyStar", "snowballFortsHud:toastLobbyStarDetail"],
        mvp: ["snowballFortsHud:toastMvp", "snowballFortsHud:toastMvpDetail"],
        teamNeedsYou: ["snowballFortsHud:toastTeamNeedsYou", "snowballFortsHud:toastTeamNeedsYouDetail"],
        warmReady: ["snowballFortsHud:toastWarmReady", "snowballFortsHud:toastInYourHotbar"],
        warmWhere: ["snowballFortsHud:toastWarmWhere", "snowballFortsHud:toastWarmWhereDetail"],
        nextRoundSoon: ["snowballFortsHud:toastNextRoundSoon", "snowballFortsHud:toastNextRoundSoonDetail"]
      },
      MU = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      xU = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function vU(UU) {
      return UU.length > 12 ? `${UU.slice(0,12)}\u2026` : UU
    }
    var PU = eU(1435);

    function dU(UU) {
      let {
        className: jU
      } = UU;
      return (0, PU.jsx)("svg", {
        className: jU,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, PU.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((UU => (0, PU.jsxs)("g", {
            transform: `rotate(${UU})`,
            children: [(0, PU.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, PU.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, PU.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, UU)))
        })
      })
    }

    function Uj(UU) {
      let {
        className: jU
      } = UU;
      return (0, PU.jsxs)("svg", {
        className: jU,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, PU.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, PU.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, PU.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, PU.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, PU.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, PU.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, PU.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function jj(UU) {
      let {
        className: jU
      } = UU;
      return (0, PU.jsxs)("svg", {
        className: jU,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, PU.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, PU.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, PU.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, PU.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function ej(UU) {
      let {
        className: jU
      } = UU;
      return (0, PU.jsx)("svg", {
        className: jU,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, PU.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const nj = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Fj = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      Oj = (0, TU.memo)((function(UU) {
        let {
          store: jU
        } = UU;
        const {
          t: eU
        } = (0, WU.P)(), nU = (0, zU.i)(rU, jU.roundEnd), FU = Math.max(0, Math.ceil((0, tU.e)(nU.closesAt))), {
          wire: OU
        } = nU, pU = "roundEnd" === OU[0];
        if ((0, fU.b)("FortsStateRoundOver", pU), !pU) return null;
        const [, KU, TU, wU, qU, uU, , AU, JU, aU] = OU, HU = function(UU, jU) {
          let [, , eU, nU, FU, , , , , , OU] = jU;
          if (!eU) return "suddenDeathTime" === OU ? UU("snowballFortsHud:decidedLevel") : "";
          const pU = UU(CU[eU]),
            KU = UU(CU["Ice" === eU ? "Snow" : "Ice"]),
            TU = "Ice" === eU ? nU : FU - nU;
          switch (OU) {
            case "fort":
              return UU("snowballFortsHud:decidedFort", {
                team: pU,
                loser: KU
              });
            case "ground":
              return UU("snowballFortsHud:decidedGround", {
                team: pU,
                won: TU,
                lost: FU - TU
              });
            case "suddenDeath":
              return UU("snowballFortsHud:decidedSuddenDeath", {
                team: pU
              });
            case "suddenDeathTime":
              return UU("snowballFortsHud:decidedSuddenDeathTime", {
                team: pU
              });
            case "teamLeft":
              return UU("snowballFortsHud:decidedTeamLeft", {
                team: pU,
                loser: KU
              });
            default:
              return UU("snowballFortsHud:teamWins", {
                team: pU
              })
          }
        }(eU, OU);
        return (0, PU.jsxs)("div", {
          className: lU()("FortsRoundEnd", `Result-${KU}`, TU && `Winner-${TU}`),
          children: [(0, PU.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, PU.jsx)("div", {
              className: "FortsRibbon",
              children: (0, PU.jsx)("span", {
                children: eU(nj[KU])
              })
            })
          }), HU && (0, PU.jsx)("div", {
            className: "FortsRoundEndSub",
            children: HU
          }), (0, PU.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, PU.jsx)(dU, {
              className: "FortsRoundEndCrest Ice"
            }), (0, PU.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, PU.jsx)("i", {
                style: {
                  width: wU / qU * 100 + "%"
                }
              }), (0, PU.jsx)("b", {
                style: {
                  left: wU / qU * 100 + "%"
                }
              })]
            }), (0, PU.jsx)(Uj, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, PU.jsx)("div", {
            className: "FortsRoundEndYou",
            children: eU("snowballFortsHud:youStats", {
              freezes: JU,
              thaws: aU
            })
          }), uU.length > 0 && (0, PU.jsx)("div", {
            className: "FortsAwards",
            children: uU.map((UU => {
              let [jU, nU, FU, OU] = UU;
              return (0, PU.jsxs)("div", {
                className: lU()("FortsAward", `Team-${OU}`),
                children: [(0, PU.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: eU(Fj[jU].title)
                }), (0, PU.jsx)("div", {
                  className: lU()("FortsAwardName", {
                    Long: nU.length > 14
                  }),
                  children: nU
                }), (0, PU.jsx)("div", {
                  className: "FortsAwardValue",
                  children: eU(Fj[jU].count, {
                    count: FU
                  })
                })]
              }, jU)
            }))
          }), (0, PU.jsxs)("div", {
            className: "FortsNextRound",
            children: [eU("snowballFortsHud:toLobby", {
              seconds: FU
            }), AU && (0, PU.jsx)("b", {
              children: eU("snowballFortsHud:nextMap", {
                map: AU
              })
            })]
          })]
        }, nU.key)
      }));
    var pj = eU(15),
      Kj = eU(1908);
    const Tj = {
      gift: {
        Icon: jj,
        fill: "Gold"
      },
      crate: {
        Icon: function(UU) {
          let {
            className: jU
          } = UU;
          return (0, PU.jsxs)("svg", {
            className: jU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, PU.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, PU.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, PU.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, PU.jsx)("rect", {
              x: "10.5",
              y: "4",
              width: "3",
              height: "16",
              fill: "#c8102e"
            })]
          })
        },
        fill: "Gold"
      },
      jingle: {
        Icon: function(UU) {
          let {
            className: jU
          } = UU;
          return (0, PU.jsxs)("svg", {
            className: jU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, PU.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, PU.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, PU.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, PU.jsx)("path", {
              d: "M8.5 3.5 L12 1.5 L15.5 3.5",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round",
              fill: "none"
            })]
          })
        },
        fill: "Berry"
      },
      scatter: {
        Icon: function(UU) {
          let {
            className: jU
          } = UU;
          return (0, PU.jsxs)("svg", {
            className: jU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, PU.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, PU.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, PU.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#c8102e",
              strokeWidth: "3.4",
              strokeDasharray: "2.2 2.2",
              fill: "none"
            })]
          })
        },
        fill: "Candy"
      },
      reindeer: {
        Icon: function(UU) {
          let {
            className: jU
          } = UU;
          return (0, PU.jsxs)("svg", {
            className: jU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, PU.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, PU.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, PU.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, PU.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, PU.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, PU.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, PU.jsx)("circle", {
              cx: "13.7",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            })]
          })
        },
        fill: "Brown"
      },
      mistletoe: {
        Icon: function(UU) {
          let {
            className: jU
          } = UU;
          return (0, PU.jsxs)("svg", {
            className: jU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, PU.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, PU.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, PU.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, PU.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, PU.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, PU.jsx)("circle", {
              cx: "14.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            })]
          })
        },
        fill: "Pine"
      },
      warm: {
        Icon: function(UU) {
          let {
            className: jU
          } = UU;
          return (0, PU.jsxs)("svg", {
            className: jU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, PU.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, PU.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: dU,
        fill: "Ice"
      },
      snowman: {
        Icon: Uj,
        fill: "Ice"
      },
      star: {
        Icon: ej,
        fill: "Pine"
      },
      wall: {
        Icon: function(UU) {
          let {
            className: jU
          } = UU;
          return (0, PU.jsxs)("svg", {
            className: jU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, PU.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, PU.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function wj(UU) {
      let {
        icon: jU,
        className: eU
      } = UU;
      if (!jU || !(jU in Tj)) return null;
      const {
        Icon: nU,
        fill: FU
      } = Tj[jU];
      return (0, PU.jsx)("div", {
        className: `FortsBadge Fill-${FU}${eU?` ${eU}`:""}`,
        children: (0, PU.jsx)(nU, {})
      })
    }
    const qj = "snowballFortsIntroShown";

    function uj(UU) {
      var jU;
      const eU = (0, zU.i)(hU, UU.intro),
        [nU, FU] = (0, TU.useState)(null);
      (0, TU.useEffect)((() => {
        var UU;
        const jU = performance.now();
        if (eU.until <= jU) return;
        const nU = null !== (UU = DU.g.getItem(qj)) && void 0 !== UU ? UU : 0;
        DU.g.setItem(qj, nU + 1);
        const OU = nU < 3;
        FU({
          view: eU,
          card: OU,
          until: OU ? jU + 11e3 : eU.until,
          closableAt: jU + 1e3
        })
      }), [eU]);
      return {
        shown: function(UU) {
          const [, jU] = (0, TU.useState)(0);
          return (0, TU.useEffect)((() => {
            const eU = UU - performance.now();
            if (eU <= 0) return;
            const nU = window.setTimeout((() => {
              jU((UU => UU + 1))
            }), eU);
            return () => {
              window.clearTimeout(nU)
            }
          }), [UU]), UU > performance.now()
        }(null !== (jU = null === nU || void 0 === nU ? void 0 : nU.until) && void 0 !== jU ? jU : 0) ? nU : null,
        close: (0, TU.useCallback)((() => {
          FU(null)
        }), [])
      }
    }

    function Aj(UU) {
      let {
        view: jU
      } = UU;
      const {
        t: eU
      } = (0, WU.P)();
      return (0, PU.jsxs)(PU.Fragment, {
        children: [jU.map, jU.isNew && (0, PU.jsx)("span", {
          className: "FortsNewMap",
          children: eU("clientGameLobby:new")
        }), jU.modifier && `${jU.map?" \xb7 ":""}${eU(kU[jU.modifier].name)}`]
      })
    }

    function lj(UU) {
      var jU, eU;
      let {
        shown: nU,
        team: FU,
        close: OU
      } = UU;
      const {
        t: pU
      } = (0, WU.P)(), {
        isTouchScreen: KU
      } = (0, pj.p)(["isTouchScreen"]), wU = (0, Kj.v)(), [qU, uU] = (0, TU.useState)(null), {
        top: AU
      } = (0, aU.K)(qU), JU = null !== (jU = null === nU || void 0 === nU ? void 0 : nU.card) && void 0 !== jU && jU;
      (0, fU.b)("FortsStateIntro", JU);
      const zU = null !== (eU = null === nU || void 0 === nU ? void 0 : nU.closableAt) && void 0 !== eU ? eU : 0;
      if ((0, TU.useEffect)((() => {
          if (!JU) return;
          const UU = () => {
            performance.now() >= zU && OU()
          };
          return window.addEventListener("pointerdown", UU, !0), () => {
            window.removeEventListener("pointerdown", UU, !0)
          }
        }), [JU, zU, OU]), !JU || !nU) return null;
      const tU = Boolean(nU.view.map || nU.view.modifier);
      return (0, PU.jsxs)("div", {
        ref: uU,
        className: lU()("FortsIntro", `Team-${FU}`),
        style: null === AU ? void 0 : {
          top: `max(${AU}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [tU && (0, PU.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, PU.jsx)(Aj, {
            view: nU.view
          })
        }), (0, PU.jsx)("div", {
          className: "FortsIntroLead",
          children: pU("snowballFortsHud:youreOn")
        }), (0, PU.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === FU ? (0, PU.jsx)(dU, {
            className: "FortsIntroCrest"
          }) : (0, PU.jsx)(Uj, {
            className: "FortsIntroCrest"
          }), pU(CU[FU])]
        }), (0, PU.jsx)("div", {
          className: "FortsIntroGoal",
          children: pU("snowballFortsHud:introGoal")
        }), (0, PU.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, PU.jsx)(Wj, {
            icon: "snowflake",
            text: pU("snowballFortsHud:stepThrow")
          }), (0, PU.jsx)(Wj, {
            icon: "wall",
            text: pU("snowballFortsHud:stepBuild")
          }), (0, PU.jsx)(Wj, {
            icon: "snowman",
            text: pU("snowballFortsHud:stepThaw")
          })]
        }), !wU && (0, PU.jsx)("div", {
          className: "FortsIntroClose",
          children: pU(KU ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, nU.view.key)
    }

    function Jj(UU) {
      let {
        shown: jU,
        team: eU
      } = UU;
      const {
        t: nU
      } = (0, WU.P)();
      if (!jU || jU.card) return null;
      const FU = Boolean(jU.view.map || jU.view.modifier);
      return (0, PU.jsxs)("div", {
        className: lU()("FortsTeamChip", `Team-${eU}`),
        children: ["Ice" === eU ? (0, PU.jsx)(dU, {
          className: "FortsTeamChipCrest"
        }) : (0, PU.jsx)(Uj, {
          className: "FortsTeamChipCrest"
        }), (0, PU.jsx)("b", {
          children: nU(CU[eU])
        }), FU && (0, PU.jsx)("span", {
          children: (0, PU.jsx)(Aj, {
            view: jU.view
          })
        })]
      }, jU.view.key)
    }

    function Wj(UU) {
      let {
        icon: jU,
        text: eU
      } = UU;
      return (0, PU.jsxs)("div", {
        className: "FortsStep",
        children: [(0, PU.jsx)(wj, {
          icon: jU,
          className: "FortsStepBadge"
        }), (0, PU.jsx)("span", {
          children: eU
        })]
      })
    }
    var aj = eU(66474),
      zj = eU(66479);

    function fj(UU) {
      let {
        store: jU,
        roundOver: eU
      } = UU;
      const {
        t: nU
      } = (0, WU.P)(), {
        wire: FU,
        startsAt: OU
      } = (0, zU.i)(GU, jU.board), [pU, KU, , TU, , wU] = FU, qU = TU > 0;
      return !pU || eU && !qU ? null : (0, PU.jsx)(aj.d, {
        status: (0, PU.jsx)(zj.h, {
          waiting: qU,
          waitingFor: TU,
          startsAt: OU,
          lead: (0, PU.jsxs)(PU.Fragment, {
            children: [pU, KU && (0, PU.jsx)("span", {
              className: "FortsNewMap",
              children: nU("clientGameLobby:new")
            })]
          }),
          children: wU ? (0, PU.jsx)(Hj, {
            prize: wU
          }) : void 0
        }),
        cards: null
      })
    }

    function tj(UU) {
      let {
        store: jU
      } = UU;
      const {
        t: eU
      } = (0, WU.P)(), nU = (0, zU.i)(GU, jU.board).wire[4];
      return 0 === nU.length ? null : (0, PU.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, PU.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, PU.jsx)(ej, {
            className: "FortsStarBoardIcon"
          }), eU("snowballFortsHud:starBoard")]
        }), nU.map(((UU, jU) => {
          let [eU, nU] = UU;
          return (0, PU.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, PU.jsx)("b", {
              children: jU + 1
            }), (0, PU.jsx)("span", {
              children: eU
            }), (0, PU.jsxs)("em", {
              children: ["\u2b50 ", nU]
            })]
          }, eU)
        })), (0, PU.jsx)("div", {
          className: "FortsStarBoardHint",
          children: eU("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function Hj(UU) {
      let {
        prize: [jU, eU]
      } = UU;
      const {
        t: nU
      } = (0, WU.P)();
      return jU >= eU ? (0, PU.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, PU.jsx)(jj, {
          className: "FortsPrizeIcon"
        }), nU("snowballFortsHud:prizeEarned")]
      }) : (0, PU.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, PU.jsx)(jj, {
          className: "FortsPrizeIcon"
        }), (0, PU.jsx)("span", {
          children: nU("snowballFortsHud:prizeGoal", {
            target: eU
          })
        }), (0, PU.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, PU.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, PU.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: jU / eU * 100 + "%"
              }
            })
          }), (0, PU.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [jU, "/", eU]
          })]
        })]
      })
    }
    const Dj = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function Rj(UU) {
      let {
        store: jU
      } = UU;
      const {
        t: eU
      } = (0, WU.P)(), nU = (0, zU.i)(IU, jU.item), FU = (0, tU.e)(nU.endsAt);
      if (!nU.item || FU <= 0) return null;
      const OU = KU[nU.item];
      return (0, PU.jsxs)("div", {
        className: lU()("FortsItemChip", `Item-${nU.item}`),
        children: [(0, PU.jsx)(wj, {
          icon: nU.item,
          className: "FortsItemBadge"
        }), (0, PU.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, PU.jsxs)("div", {
            className: "FortsItemName",
            children: [eU(mU[nU.item]), OU > 0 && (0, PU.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: OU
              }, ((UU, jU) => (0, PU.jsx)("i", {
                className: lU()({
                  Spent: jU >= nU.charges
                })
              }, jU)))
            })]
          }), (0, PU.jsx)("div", {
            className: "FortsItemHint",
            children: eU(Dj[nU.item])
          }), (0, PU.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, PU.jsx)("i", {
              style: {
                animationDuration: `${nU.ms}ms`,
                animationDelay: `${Math.round(1e3*FU-nU.ms)}ms`
              }
            })
          })]
        })]
      }, `${nU.item}${nU.endsAt}`)
    }
    const Lj = (0, TU.forwardRef)((function(UU, jU) {
        let {
          item: eU
        } = UU;
        const {
          t: nU
        } = (0, WU.P)(), {
          Icon: FU,
          fill: OU
        } = Tj[eU && eU in Tj ? eU : "crate"];
        return (0, PU.jsxs)("div", {
          ref: jU,
          className: "FortsMarker Kind-crate",
          children: [(0, PU.jsx)("div", {
            className: `FortsCrateBadge Fill-${OU}`,
            children: (0, PU.jsx)(FU, {
              className: "FortsMarkerIcon"
            })
          }), (0, PU.jsx)("span", {
            children: nU(eU && eU in mU ? mU[eU] : "snowballFortsHud:grab")
          })]
        })
      })),
      Sj = "--fortsTopBarBottom",
      cj = 2 * Math.PI * 15;

    function Nj(UU) {
      let {
        store: jU,
        reticle: eU,
        markers: nU
      } = UU;
      const FU = (0, zU.i)(oU, jU.round),
        OU = (0, zU.i)(EU, jU.self),
        pU = (0, zU.i)(BU, jU.toasts),
        KU = (0, zU.i)(ZU, jU.markers),
        TU = (0, zU.i)(YU, jU.frozenBy),
        wU = "roundEnd" === (0, zU.i)(rU, jU.roundEnd).wire[0],
        qU = "round" === FU.wire[0] ? FU.wire[1] : null,
        uU = uj(jU);
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsx)(rj, {
          wire: KU,
          markers: nU
        }), (0, PU.jsx)(Zj, {
          self: OU,
          frozenByName: TU[0],
          markers: nU
        }), (0, PU.jsx)(Bj, {
          reticle: eU
        }), qU && (0, PU.jsx)(lj, {
          shown: uU.shown,
          team: qU,
          close: uU.close
        }), (0, PU.jsx)(Oj, {
          store: jU
        }), (0, PU.jsx)(Yj, {
          toast: pU.big,
          className: "FortsBig"
        }), !wU && (0, PU.jsx)(Xj, {
          round: FU,
          markers: nU,
          intro: uU.shown
        }), !qU && (0, PU.jsx)(fj, {
          store: jU,
          roundOver: wU
        }), !qU && !wU && (0, PU.jsx)(tj, {
          store: jU
        }), (0, PU.jsxs)(JU.g, {
          children: [(0, PU.jsx)(Rj, {
            store: jU
          }), (0, PU.jsx)(Yj, {
            toast: pU.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Xj = (0, TU.memo)((function(UU) {
      let {
        round: jU,
        markers: eU,
        intro: nU
      } = UU;
      const {
        t: FU
      } = (0, WU.P)(), [OU, pU] = (0, TU.useState)(null), {
        top: KU
      } = (0, aU.K)(OU), wU = "round" === jU.wire[0] ? jU.wire[5] : null;
      if ((0, TU.useLayoutEffect)((() => {
          if (!OU) return;
          const UU = OU.querySelector(".FortsClock"),
            jU = () => {
              var jU, nU;
              const FU = (null !== UU && void 0 !== UU ? UU : OU).getBoundingClientRect().bottom;
              eU.setTopBarBottom(FU), eU.refreshRootFont();
              const pU = null !== (jU = null === (nU = OU.offsetParent) || void 0 === nU ? void 0 : nU.getBoundingClientRect().top) && void 0 !== jU ? jU : 0;
              document.documentElement.style.setProperty(Sj, `${Math.ceil(FU-pU)}px`)
            };
          jU();
          const nU = new ResizeObserver(jU);
          return nU.observe(OU), null === UU || void 0 === UU || UU.addEventListener("transitionend", jU), UU && nU.observe(UU), () => {
            nU.disconnect(), null === UU || void 0 === UU || UU.removeEventListener("transitionend", jU), eU.setTopBarBottom(0), document.documentElement.style.removeProperty(Sj)
          }
        }), [OU, KU, wU, eU]), "round" !== jU.wire[0]) return null;
      const [, qU, uU, AU, , JU] = jU.wire, zU = uU / AU * 100;
      return (0, PU.jsxs)("div", {
        ref: pU,
        className: lU()("FortsTopBar", `You-${qU}`, `Phase-${JU}`),
        style: null === KU ? void 0 : {
          top: KU
        },
        children: [(0, PU.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, PU.jsx)(dU, {
            className: "FortsCrestIcon"
          }), (0, PU.jsx)("span", {
            children: FU("snowballFortsHud:ice")
          }), "Ice" === qU && (0, PU.jsx)("em", {
            children: FU("snowballFortsHud:you")
          })]
        }), (0, PU.jsx)(oj, {
          team: "Ice",
          rows: uU,
          leading: 2 * uU > AU,
          move: jU.move
        }), (0, PU.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, PU.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${zU}%`
            }
          }), (0, PU.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${zU}%`
            }
          }, uU)]
        }), (0, PU.jsx)(oj, {
          team: "Snow",
          rows: AU - uU,
          leading: 2 * uU < AU,
          move: jU.move
        }), (0, PU.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, PU.jsx)(Uj, {
            className: "FortsCrestIcon"
          }), (0, PU.jsx)("span", {
            children: FU("snowballFortsHud:snow")
          }), "Snow" === qU && (0, PU.jsx)("em", {
            children: FU("snowballFortsHud:you")
          })]
        }), (0, PU.jsx)(Ej, {
          round: jU
        }), (0, PU.jsx)(Jj, {
          shown: nU,
          team: qU
        })]
      })
    }));

    function oj(UU) {
      var jU, eU;
      let {
        team: nU,
        rows: FU,
        leading: OU,
        move: pU
      } = UU;
      const KU = (null === pU || void 0 === pU ? void 0 : pU.gainer) === nU ? pU : null,
        [wU, qU] = (0, TU.useState)(null !== (jU = null === KU || void 0 === KU ? void 0 : KU.key) && void 0 !== jU ? jU : 0),
        uU = null !== KU && KU.key !== wU;
      return (0, PU.jsxs)("div", {
        className: lU()("FortsRowsHeld", nU, {
          Leading: OU
        }),
        children: [(0, PU.jsx)("b", {
          className: lU()({
            Gained: uU
          }),
          children: FU
        }, `rows${null!==(eU=null===KU||void 0===KU?void 0:KU.key)&&void 0!==eU?eU:0}`), uU && (0, PU.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            qU(KU.key)
          },
          children: ["+", KU.rows]
        }, `gain${KU.key}`)]
      })
    }

    function Ej(UU) {
      let {
        round: jU
      } = UU;
      const {
        t: eU
      } = (0, WU.P)(), nU = Math.max(0, Math.ceil((0, tU.e)(jU.endsAt)));
      if ("round" !== jU.wire[0]) return null;
      const FU = jU.wire[5],
        OU = "starting" === FU ? Math.ceil(jU.wire[4] / 1e3) : nU,
        pU = "starting" !== FU && nU <= 10;
      return (0, PU.jsxs)("div", {
        className: lU()("FortsClock", {
          Urgent: pU
        }),
        children: ["blizzard" === FU && (0, PU.jsx)("span", {
          className: "FortsClockTag",
          children: eU("snowballFortsHud:blizzard")
        }), "suddenDeath" === FU && (0, PU.jsx)("span", {
          className: "FortsClockTag",
          children: eU("snowballFortsHud:suddenDeath")
        }), (0, PU.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(OU / 60), ":", String(OU % 60).padStart(2, "0")]
        }, pU ? OU : "time")]
      })
    }
    const Bj = (0, TU.memo)((function(UU) {
      let {
        reticle: jU
      } = UU;
      return (0, PU.jsxs)("div", {
        className: "FortsReticle",
        ref: jU.bindElement,
        children: [(0, PU.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, PU.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, PU.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: cj
            }
          }), (0, PU.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, PU.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, PU.jsx)(dU, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function Zj(UU) {
      let {
        self: jU,
        frozenByName: eU,
        markers: nU
      } = UU;
      const {
        t: FU
      } = (0, WU.P)(), OU = (0, tU.e)(jU.frozenEndsAt), pU = 0 !== jU.frozenEndsAt && OU > 0, KU = (0, tU.e)(jU.protectedEndsAt) > 0 && 0 !== jU.protectedEndsAt;
      return (0, fU.b)("FortsStateFrozen", pU), pU ? (0, PU.jsxs)("div", {
        className: lU()("FortsFrozen", {
          Thawing: jU.thawing
        }),
        children: [(0, PU.jsx)("div", {
          className: "FortsFrost"
        }), (0, PU.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, PU.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, PU.jsx)(dU, {
              className: "FortsFrozenIcon"
            }), FU("snowballFortsHud:frozen")]
          }), eU && (0, PU.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, PU.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: nU.bindArrow,
              children: "\u25b2"
            }), FU("snowballFortsHud:frozenBy", {
              name: vU(eU)
            })]
          }), (0, PU.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, PU.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, PU.jsx)("i", {
                style: {
                  animationDuration: `${jU.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*OU-jU.frozenMs)}ms`
                }
              }, jU.frozenEndsAt)
            }), (0, PU.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(OU)
            })]
          }), (0, PU.jsx)("div", {
            className: "FortsFrozenHint",
            children: jU.thawing ? FU("snowballFortsHud:thawing") : FU("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : KU ? (0, PU.jsx)("div", {
        className: "FortsSafe",
        children: FU("snowballFortsHud:safe")
      }) : null
    }
    const rj = (0, TU.memo)((function(UU) {
      let {
        wire: jU,
        markers: eU
      } = UU;
      const {
        t: nU
      } = (0, WU.P)();
      return (0, PU.jsxs)("div", {
        ref: eU.bindRoot,
        className: "FortsMarkers",
        children: [(0, PU.jsxs)("div", {
          ref: eU.bindThawBar,
          className: "FortsThawBar",
          children: [(0, PU.jsx)("span", {
            children: nU("snowballFortsHud:thawingFriend")
          }), (0, PU.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, PU.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, PU.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, PU.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: jU.map(((UU, jU) => {
            let [nU] = UU;
            return "frozenFriend" === nU ? (0, PU.jsxs)("g", {
              ref: eU.bindRing(jU),
              children: [(0, PU.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, PU.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${nU}${jU}`) : null
          }))
        }), jU.map(((UU, jU) => {
          let [FU, , , , , , OU] = UU;
          return "crate" === FU ? (0, PU.jsx)(Lj, {
            ref: eU.bindMarker(jU),
            item: null !== OU && void 0 !== OU ? OU : ""
          }, `${FU}${jU}`) : "present" === FU ? (0, PU.jsxs)("div", {
            ref: eU.bindMarker(jU),
            className: "FortsMarker Kind-present",
            children: [(0, PU.jsx)(jj, {
              className: "FortsMarkerIcon"
            }), (0, PU.jsx)("span", {
              children: nU("snowballFortsHud:grab")
            })]
          }, `${FU}${jU}`) : (0, PU.jsxs)("div", {
            ref: eU.bindMarker(jU),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, PU.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, PU.jsx)(dU, {
                className: "FortsMarkerIcon"
              }), (0, PU.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, PU.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, PU.jsx)("span", {
              className: "FortsThawOut",
              children: nU("snowballFortsHud:thaw")
            }), (0, PU.jsx)("span", {
              className: "FortsThawBlocked",
              children: nU("snowballFortsHud:thawBlocked")
            }), (0, PU.jsxs)("span", {
              className: "FortsThawIn",
              children: [nU("snowballFortsHud:thawStay"), " ", (0, PU.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${FU}${jU}`)
        }))]
      })
    }));

    function Yj(UU) {
      let {
        toast: jU,
        className: eU
      } = UU;
      const {
        t: nU
      } = (0, WU.P)(), FU = function(UU) {
        const [, jU] = (0, TU.useState)(0);
        (0, TU.useEffect)((() => {
          if (!UU) return;
          const eU = [UU.until, UU.until + LU].map((UU => window.setTimeout((() => {
            jU((UU => UU + 1))
          }), Math.max(0, UU - performance.now()))));
          return () => {
            for (const UU of eU) window.clearTimeout(UU)
          }
        }), [UU]);
        const eU = performance.now();
        if (!UU || eU >= UU.until + LU) return "hidden";
        return eU >= UU.until ? "leaving" : "shown"
      }(jU);
      if ("hidden" === FU || !jU) return null;
      const [, OU, pU, , KU] = jU.wire, {
        title: wU,
        detail: qU
      } = function(UU, jU) {
        switch (jU[0]) {
          case "countdown":
            return {
              title: String(jU[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: UU(sU[jU[1]].title), detail: UU("snowballFortsHud:toastMomentSoon", {
                seconds: jU[2]
              })
            };
          case "moment":
            return {
              title: UU(sU[jU[1]].title), detail: UU(sU[jU[1]].detail)
            };
          case "modifier": {
            const eU = kU[jU[1]];
            return {
              title: UU("snowballFortsHud:toastModifier", {
                name: UU(eU.name)
              }),
              detail: UU(eU.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: UU("streakLost" === jU[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: UU("snowballFortsHud:toastStreakEnded", {
                by: vU(jU[1]),
                name: vU(jU[2]),
                rows: jU[3]
              })
            };
          case "streakYou":
            return {
              title: UU("snowballFortsHud:toastStreakYou", {
                count: jU[1]
              }), detail: UU("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: jU[1] ? UU("snowballFortsHud:toastCrateFor", {
                team: UU(CU[jU[1]])
              }) : UU("snowballFortsHud:toastCrateDrop"), detail: UU(jU[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: UU("snowballFortsHud:toastAlreadyHaveItem", {
                item: UU(mU[jU[1]])
              }), detail: UU("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: UU(MU[jU[0]], {
                item: UU(mU[jU[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: UU("snowballFortsHud:toastEnemyHasItem", {
                name: vU(jU[1]),
                item: UU(mU[jU[2]])
              }), detail: UU("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === jU[1] ? UU("snowballFortsHud:toastMistletoeThawedOne") : UU("snowballFortsHud:toastMistletoeThawedMany", {
                count: jU[1]
              }), detail: UU("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return jU[2] ? {
              title: UU("snowballFortsHud:toastPresentForYou"),
              detail: UU("snowballFortsHud:toastPresentGrab", {
                rows: jU[3]
              })
            } : {
              title: UU("snowballFortsHud:toastPresentFor", {
                team: UU(CU[jU[1]])
              }),
              detail: UU("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: UU("snowballFortsHud:toastGotPresent"), detail: UU("snowballFortsHud:toastPresentMoves", {
                rows: jU[1]
              })
            };
          case "almostThere":
            return {
              title: UU("snowballFortsHud:toastAlmostThere"), detail: UU("snowballFortsHud:toastPushInto", {
                team: UU(CU[jU[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [eU, nU] = xU[jU[0]];
            return {
              title: UU(eU, {
                name: vU(jU[1])
              }),
              detail: UU(nU)
            }
          }
          default: {
            const [eU, nU] = bU[jU[0]];
            return {
              title: UU(eU),
              detail: nU ? UU(nU) : ""
            }
          }
        }
      }(nU, OU), uU = (0, PU.jsxs)("div", {
        className: lU()(eU, `Tone-${pU}`, {
          Leaving: "leaving" === FU,
          HasIcon: !!KU
        }),
        children: [(0, PU.jsx)(wj, {
          icon: KU,
          className: `${eU}Badge`
        }), (0, PU.jsxs)("div", {
          className: `${eU}Text`,
          children: [(0, PU.jsx)("div", {
            className: `${eU}Title`,
            children: wU
          }), qU && (0, PU.jsx)("div", {
            className: `${eU}Detail`,
            children: qU
          })]
        })]
      }, jU.key);
      return "FortsPlate" === eU ? (0, PU.jsx)("div", {
        className: lU()("FortsPlateWrap", {
          Leaving: "leaving" === FU
        }),
        children: uU
      }, jU.key) : uU
    }
    var Ij = eU(66576),
      Gj = eU(66822);
    const hj = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class Vj {
      constructor(UU, jU, eU) {
        this.api = UU, this.localPlayerId = jU, this.store = eU, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = yj(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = UU => {
          this.bar = UU ? {
            root: UU,
            fill: UU.querySelector(".FortsThawBarFill"),
            seconds: UU.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = UU => {
          this.root = UU, this.shownSelfFrozen = !1
        }, this.bindArrow = UU => {
          this.arrow = UU, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.nD = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = yj()
        }, window.addEventListener("resize", this.nD)
      }
      bindMarker(UU) {
        let jU = this.refs.get(UU);
        return jU || (jU = jU => {
          this.shownFlags.delete(UU), this.shownEdgeDeg.delete(UU), jU ? this.markers.set(UU, {
            marker: jU,
            meter: jU.querySelector(".FortsThawMeterFill"),
            seconds: jU.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(UU)
        }, this.refs.set(UU, jU)), jU
      }
      bindRing(UU) {
        let jU = this.ringRefs.get(UU);
        return jU || (jU = jU => {
          jU ? this.rings.set(UU, {
            group: jU,
            paths: [...jU.querySelectorAll("path")]
          }) : this.rings.delete(UU)
        }, this.ringRefs.set(UU, jU)), jU
      }
      setTopBarBottom(UU) {
        this.topBarBottom = UU
      }
      refreshRootFont() {
        this.rootFontPx = yj()
      }
      frame(UU) {
        const jU = (50 - UU.screenBandPct.y) / 100 * this.viewport.height,
          eU = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + jU
          },
          nU = this.api.checkValid(this.localPlayerId) ? this.api.jR(this.localPlayerId) : null,
          FU = performance.now(),
          pU = this.store.self.frozenEndsAt > FU;
        this.root && pU !== this.shownSelfFrozen && (this.shownSelfFrozen = pU, this.root.classList.toggle("SelfFrozen", pU)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((UU => {
          let [jU] = UU;
          return "frozenFriend" === jU
        })).length));
        let KU = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const TU = (this.touch ? 3 : 2.5) * this.rootFontPx,
          wU = this.store.markers.map(((UU, jU) => jU)).sort(((UU, jU) => {
            var eU, nU;
            return (null !== (eU = hj[this.store.markers[UU][0]]) && void 0 !== eU ? eU : 9) - (null !== (nU = hj[this.store.markers[jU][0]]) && void 0 !== nU ? nU : 9)
          }));
        for (const qU of wU) {
          const [jU, wU, uU, AU, lU, JU] = this.store.markers[qU], WU = this.markers.get(qU);
          if (!WU) continue;
          this.target[0] = wU, this.target[1] = uU + 3.3, this.target[2] = AU;
          const aU = UU.projectWorldPosToViewport(this.target),
            zU = null !== aU && void 0 !== aU ? aU : UU.projectWorldPosToScreenPos(this.target),
            fU = (0, Gj.b)({
              x: zU.x,
              y: zU.y,
              text: aU
            }, eU, this.viewport),
            tU = !aU || fU.x !== zU.x || fU.y !== zU.y;
          if (tU && this.touch && fU.y > 55 && (fU.x = Math.min(fU.x, 78)), tU) {
            this.spreadOnEdge(fU);
            const UU = Math.round(180 * Math.atan2((fU.y - 50) / 100 * this.viewport.height, (fU.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(qU) !== UU && (this.shownEdgeDeg.set(qU, UU), WU.marker.style.setProperty("--edgeDeg", 5 * UU + "deg"))
          }
          tU || this.spreadOnScreen(fU);
          const HU = !tU && Math.hypot((fU.x - 50) / 100 * this.viewport.width, (fU.y - 50) / 100 * this.viewport.height) < TU;
          if (this.showFlags(qU, WU.marker, tU, HU), (0, Ij.d)(WU.marker, Math.round(100 * fU.x) / 100, Math.round(100 * fU.y) / 100), "frozenFriend" === jU) {
            const jU = nU && !pU ? Math.hypot(nU[0] - wU, nU[2] - AU) : 1 / 0,
              eU = this.runThaw(qU, WU, jU <= OU, lU, JU, FU);
            jU <= OU && (KU = Math.max(KU, eU)), this.drawRing(qU, UU, wU, uU, AU, jU)
          }
        }
        this.showBar(KU), this.turnArrow(UU.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.nD), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(UU, jU, eU, nU, FU, OU) {
        let KU = this.thaw.get(UU);
        KU || (KU = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(UU, KU)), eU && !KU.inRange && (KU.enteredAt = OU);
        let TU = 0;
        var wU;
        (FU && (TU = nU + (OU - this.store.markersAt) / pU * 100), eU && (TU = Math.max(TU, (OU - KU.enteredAt) / pU * 100)), TU = eU || FU ? Math.min(100, Math.max(TU, KU.shownPct)) : 0, eU !== KU.inRange && (KU.inRange = eU, jU.marker.classList.toggle("InRange", eU)), Math.round(TU) !== Math.round(KU.shownPct)) && (null === (wU = jU.meter) || void 0 === wU || wU.style.setProperty("stroke-dashoffset", String(100 - Math.round(TU))));
        KU.shownPct = TU;
        const qU = ij(TU);
        return jU.seconds && qU !== KU.seconds && (KU.seconds = qU, jU.seconds.textContent = qU), TU
      }
      showFlags(UU, jU, eU, nU) {
        const FU = (eU ? 1 : 0) | (nU ? 2 : 0);
        this.shownFlags.get(UU) === FU && this.shownMarkerEls.get(UU) === jU || (this.shownFlags.set(UU, FU), this.shownMarkerEls.set(UU, jU), jU.classList.toggle("AtEdge", eU), jU.classList.toggle("NearCentre", nU))
      }
      spreadOnScreen(UU) {
        const {
          width: jU,
          height: eU
        } = this.viewport;
        for (let nU = 0; nU < 4; nU++) {
          const nU = this.screenPlaced.find((nU => Math.hypot((nU.x - UU.x) / 100 * jU, (nU.y - UU.y) / 100 * eU) < 52));
          if (!nU) break;
          const FU = UU.x >= nU.x ? 1 : -1;
          UU.x = Math.max(2, Math.min(98, nU.x + FU * (60 / jU) * 100))
        }
        this.screenPlaced.push({
          x: UU.x,
          y: UU.y
        })
      }
      spreadOnEdge(UU) {
        const {
          width: jU,
          height: eU
        } = this.viewport, nU = Math.abs(UU.x - 50) / 100 >= Math.abs(UU.y - 50) / 100 - .001 && (UU.x < 10 || UU.x > 90);
        for (let FU = 0; FU < 6; FU++) {
          if (!this.edgePlaced.some((nU => Math.hypot((nU.x - UU.x) / 100 * jU, (nU.y - UU.y) / 100 * eU) < 48))) break;
          nU ? UU.y = Math.min(90, UU.y + 48 / eU * 100) : UU.x = Math.min(90, UU.x + 48 / jU * 100)
        }
        this.edgePlaced.push({
          x: UU.x,
          y: UU.y
        })
      }
      showBar(UU) {
        var jU;
        if (!this.bar) return;
        const eU = Math.round(UU);
        if (eU === this.barShownPct) return;
        const nU = eU >= 0;
        if (nU !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", nU), this.barShownPct = eU, eU < 0) return;
        null === (jU = this.bar.fill) || void 0 === jU || jU.style.setProperty("transform", `scaleX(${eU/100})`);
        const FU = ij(UU);
        this.bar.seconds && FU !== this.barSeconds && (this.barSeconds = FU, this.bar.seconds.textContent = FU)
      }
      keepThawFor(UU) {
        UU !== this.shownCount && (this.shownCount = UU, this.thaw.clear())
      }
      drawRing(UU, jU, eU, nU, FU, pU) {
        var KU;
        const TU = this.rings.get(UU);
        if (!TU) return;
        const wU = pU <= OU;
        TU.group.classList.contains("InRange") !== wU && TU.group.classList.toggle("InRange", wU);
        let qU = "";
        if (pU <= 24) {
          let UU = !1;
          for (let pU = 0; pU <= 40; pU++) {
            const KU = pU / 40 * Math.PI * 2;
            this.target[0] = eU + Math.cos(KU) * OU, this.target[1] = nU + .06, this.target[2] = FU + Math.sin(KU) * OU;
            const TU = jU.projectWorldPosToViewport(this.target);
            TU ? (qU += `${UU?"L":"M"}${TU.x.toFixed(2)} ${TU.y.toFixed(2)}`, UU = !0) : UU = !1
          }
        }
        if ((null === (KU = TU.paths[0]) || void 0 === KU ? void 0 : KU.getAttribute("d")) !== qU)
          for (const OU of TU.paths) OU.setAttribute("d", qU)
      }
      turnArrow(UU) {
        const [jU, eU, nU] = this.store.frozenBy;
        if (!this.arrow || !jU || !this.api.checkValid(this.localPlayerId)) return;
        const FU = this.api.jR(this.localPlayerId),
          OU = Math.round(180 * (Math.atan2(eU - FU[0], nU - FU[2]) - UU) / Math.PI);
        OU !== this.shownArrowDeg && (this.shownArrowDeg = OU, this.arrow.style.transform = `rotate(${OU}deg)`)
      }
    }
    const yj = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      ij = UU => `${Math.max(0,(100-UU)/100*1.5).toFixed(1)}s`;
    var gj = eU(45912),
      Qj = eU(39323);
    const Cj = "FortsHudActive";
    class mj {
      constructor(UU, jU, eU) {
        this.api = UU, this.localPlayerId = jU, this.store = eU, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = UU => {
          this.element = UU, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = UU => {
          let {
            duration: jU
          } = UU;
          if (!(jU >= 300) || !this.holdsLauncher()) return;
          const eU = performance.now();
          this.firedAt = eU, this.readyAt = eU + jU, this.fireMs = jU
        }, this.onTouchEnd = UU => {
          const jU = UU.changedTouches[0];
          jU && UU.target instanceof HTMLCanvasElement && (this.tap = {
            x: jU.clientX,
            y: jU.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(Cj), this.barToken = HU.m.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const UU = this.element;
        if (!UU) return;
        const jU = performance.now(),
          eU = this.store.self.frozenEndsAt > jU,
          nU = Math.max(0, this.readyAt - jU),
          FU = Math.round(48 * (1 - Math.min(1, nU / this.fireMs))) / 48;
        FU !== this.shownFill && (this.shownFill = FU, UU.style.setProperty("--fortsReload", String(FU)));
        const OU = 0 === nU;
        OU !== this.shownReady && (OU && !1 === this.shownReady && !eU && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = OU, UU.classList.toggle("Ready", OU)), eU !== this.shownFrozen && (this.shownFrozen = eU, UU.classList.toggle("Frozen", eU));
        const pU = (0, Qj.d)();
        pU !== this.shownTapAim && (this.shownTapAim = pU, UU.classList.toggle("TapAim", pU)), OU || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const KU = pU && this.tapPlaced && jU < this.tapShownUntil;
        KU !== this.shownTapVisible && (this.shownTapVisible = KU, UU.classList.toggle("TapShown", KU))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const UU = performance.now();
        if (!(this.store.self.frozenEndsAt > UU) && this.holdsLauncher()) {
          if ((0, Qj.d)()) {
            if (UU - this.tap.at > 150) return;
            this.placeAtTap()
          }
          UU >= this.readyAt - gj.e || UU - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const UU of this.timers.values()) window.clearTimeout(UU);
        HU.m.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(Cj), this.element = null
      }
      holdsLauncher() {
        var UU;
        return "Snowball Launcher" === (null === (UU = this.api.yV(this.localPlayerId)) || void 0 === UU ? void 0 : UU.name)
      }
      placeAtTap() {
        const UU = this.element;
        UU && (this.tapPlaced = !0, UU.style.setProperty("--fortsTapX", `${this.tap.x}px`), UU.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(UU, jU) {
        const eU = this.element;
        eU && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + jU), eU.classList.remove(UU), eU.offsetWidth, eU.classList.add(UU), window.clearTimeout(this.timers.get(UU)), this.timers.set(UU, window.setTimeout((() => {
          eU.classList.remove(UU)
        }), jU)))
      }
    }
    class kj {
      constructor(UU) {
        this.api = UU, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(UU, jU) {
        const eU = document.createElement("div");
        eU.className = "FortsSplat Froze", eU.hidden = !0;
        for (let FU = 0; FU < 8; FU++) {
          const UU = document.createElement("i");
          UU.style.rotate = 45 * FU + "deg", eU.append(UU)
        }
        const nU = document.createElement("b");
        nU.textContent = "FROZEN!", eU.append(nU), this.root.append(eU), this.splats.push({
          element: eU,
          victimId: UU,
          feet: jU,
          until: performance.now() + 800
        })
      }
      frame(UU) {
        if (0 === this.splats.length) return;
        const jU = performance.now();
        this.splats = this.splats.filter((eU => {
          var nU;
          if (jU >= eU.until) return eU.element.remove(), !1;
          const FU = null !== (nU = this.api.getPositionView(eU.victimId)) && void 0 !== nU ? nU : eU.feet;
          this.target[0] = FU[0], this.target[1] = FU[1] + 1.1, this.target[2] = FU[2];
          const OU = UU.projectWorldPosToViewport(this.target);
          return (0, Ij.h)(eU.element, !OU), OU && (0, Ij.d)(eU.element, OU.x, OU.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const sj = {
      ...uU.e,
      desktop: {
        capacity: 1400,
        perS: 120
      },
      touch: {
        capacity: 600,
        perS: 50
      },
      roofThickness: 1
    };
    const bj = function(UU, jU, eU, nU) {
      let {
        localPlayerId: FU
      } = nU;
      const OU = new QU;
      let pU = null,
        KU = null,
        uU = null,
        AU = null,
        lU = null;
      return {
        onCreate: UU => {
          pU = new mj(UU, FU, OU), KU = new Vj(UU, FU, OU), uU = new kj(UU), AU = new qU.b(UU, sj), lU = (0, wU.K)((0, TU.createElement)(Nj, {
            store: OU,
            reticle: pU,
            markers: KU
          }))
        },
        onClose: () => {
          var UU, jU, eU, nU, FU;
          null === (UU = lU) || void 0 === UU || UU(), null === (jU = pU) || void 0 === jU || jU.dispose(), pU = null, null === (eU = KU) || void 0 === eU || eU.dispose(), KU = null, null === (nU = uU) || void 0 === nU || nU.dispose(), uU = null, null === (FU = AU) || void 0 === FU || FU.dispose(), AU = null, OU.dispose()
        },
        onAfterRender: (UU, jU) => {
          var eU, nU, FU, TU;
          null === (eU = pU) || void 0 === eU || eU.frame(), null === (nU = KU) || void 0 === nU || nU.frame(jU), null === (FU = uU) || void 0 === FU || FU.frame(jU), null === (TU = AU) || void 0 === TU || TU.onAfterRender(jU.cameraPosition, function(UU) {
            const jU = UU.round.wire;
            return "round" !== jU[0] ? 0 : "blizzard" === jU[5] || "suddenDeath" === jU[5] ? 1 : .25
          }(OU))
        },
        onPlayerClick: UU => {
          var jU;
          UU === FU && (null === (jU = pU) || void 0 === jU || jU.clicked())
        },
        onReceivedMessageFromServer: (UU, jU) => {
          switch (UU) {
            case "fortsRound":
              OU.receiveRound(jU);
              break;
            case "fortsSelf":
              OU.receiveSelf(jU);
              break;
            case "fortsToast":
              OU.receiveToast(jU);
              break;
            case "fortsIntro":
              OU.receiveIntro(jU);
              break;
            case "fortsHit": {
              var eU, nU;
              const [UU, FU, OU, KU] = jU;
              null === (eU = pU) || void 0 === eU || eU.hit(), null === (nU = uU) || void 0 === nU || nU.add(UU, [FU, OU, KU]);
              break
            }
            case "fortsFrozenBy":
              OU.receiveFrozenBy(jU);
              break;
            case "fortsMarkers":
              OU.receiveMarkers(jU);
              break;
            case "fortsBoard":
              OU.receiveBoard(jU);
              break;
            case "fortsItem":
              OU.receiveItem(jU);
              break;
            case "fortsRoundEnd":
              OU.receiveRoundEnd(jU)
          }
        }
      }
    }
  },
  66381: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      g: () => OU
    });
    const nU = 1 / .6,
      FU = {
        kind: "smokePuff"
      };
    class OU {
      constructor(UU, jU, eU) {
        this.style = UU, this.capacity = jU, this.half = eU, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(UU, jU, eU) {
        var nU;
        let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eU === this.lastFrame) return !1;
        if (this.lastFrame = eU, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const OU = null !== (nU = this.particles) && void 0 !== nU ? nU : this.make(UU, jU, eU);
        return OU && (OU.moveTo(jU, this.half), OU.emit(FU)), !0
      }
      make(UU, jU, eU) {
        if (eU - this.failedFrame < this.retryFrames && eU >= this.failedFrame) return null;
        const OU = UU.createParticles(function(UU, jU) {
          var eU;
          const [
            [OU, pU, KU],
            [TU, wU, qU]
          ] = UU.colours, [uU, AU] = "number" === typeof UU.alpha ? [UU.alpha, UU.alpha] : UU.alpha, lU = {
            minColor: [OU, pU, KU, uU],
            maxColor: [TU, wU, qU, AU]
          }, JU = [{
            timeFraction: 0,
            ...lU
          }];
          return UU.hold && JU.push({
            timeFraction: UU.hold,
            ...lU
          }), JU.push({
            timeFraction: 1,
            minColor: [OU, pU, KU, 0],
            maxColor: [TU, wU, qU, 0]
          }), {
            texture: null !== (eU = UU.texture) && void 0 !== eU ? eU : UU.soft ? FU : "square_particle",
            capacity: jU,
            minLifeTime: UU.life[0] / nU,
            maxLifeTime: UU.life[1] / nU,
            minEmitPower: UU.power[0] * nU,
            maxEmitPower: UU.power[1] * nU,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            emitRate: 0,
            gravity: [0, UU.lift * nU * nU, 0],
            dir1: [-UU.spread, 1, -UU.spread],
            dir2: [UU.spread, 1, UU.spread],
            colorGradients: JU,
            blendMode: UU.blendMode
          }
        }(this.style, this.capacity), {
          pos: jU,
          half: this.half
        });
        return OU.isLive() ? (this.retryFrames = 0, this.particles = OU, OU) : (OU.dispose(), this.failedFrame = eU, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66919: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(113);
    class FU {
      constructor(UU, jU) {
        this.api = UU, this.style = jU, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, nU.isMobile)() ? jU.touch : jU.desktop;
        const {
          half: eU,
          low: FU,
          high: OU
        } = jU.box;
        this.boxHalfExtents = [eU, (OU - FU) / 2, eU]
      }
      onAfterRender(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eU = performance.now(),
          nU = 0 === this.lastMs ? 0 : Math.min(eU - this.lastMs, 250) / 1e3;
        this.lastMs = eU;
        const {
          half: FU,
          low: OU,
          high: pU
        } = this.style.box, KU = Math.hypot(UU[0] - this.last[0], UU[1] - this.last[1], UU[2] - this.last[2]) > FU;
        if (this.last[0] = UU[0], this.last[1] = UU[1], this.last[2] = UU[2], KU && this.dispose(), (KU || eU >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = eU + 250, this.roofed = this.hasRoof(UU)), !this.api.particlesEnabled()) return void this.dispose();
        const TU = this.tier.perS * jU;
        if (this.roofed || TU <= 0) return void(this.budget = 0);
        const wU = this.at;
        let qU;
        wU[0] = UU[0], wU[1] = UU[1] + (OU + pU) / 2, wU[2] = UU[2], this.system ? (this.budget = Math.min(this.budget + TU * nU, TU / 4), qU = Math.floor(this.budget), this.budget -= qU) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: wU,
          half: this.boxHalfExtents
        }), qU = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), qU > 0 && (this.system.moveTo(wU, this.boxHalfExtents), this.system.emit(qU))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var UU;
        null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
      }
      hasRoof(UU) {
        let [jU, eU, nU] = UU;
        const FU = Math.floor(jU),
          OU = Math.floor(nU);
        let pU = 0;
        for (let KU = Math.floor(eU) + 1; KU <= Math.floor(eU) + this.style.box.high; KU++)
          if (pU = this.api.isSolidToPlayerBlockId(this.api.getBlockId(FU, KU, OU)) ? pU + 1 : 0, pU >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66922: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => uU,
      e: () => TU
    });
    var nU = eU(4005),
      FU = eU(66381);

    function OU(UU, jU, eU, nU) {
      let [FU, OU, pU] = UU;
      return [{
        timeFraction: 0,
        minColor: [FU, OU, pU, 0]
      }, {
        timeFraction: eU,
        minColor: [FU, OU, pU, jU]
      }, {
        timeFraction: nU,
        minColor: [FU, OU, pU, jU]
      }, {
        timeFraction: 1,
        minColor: [FU, OU, pU, 0]
      }]
    }
    const pU = [8, 12],
      KU = .3,
      TU = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: pU[0] / FU.c,
          maxLifeTime: pU[1] / FU.c,
          minEmitPower: 1.1 * FU.c * .8,
          maxEmitPower: 1.1 * FU.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [KU, -1, KU],
          colorGradients: OU([245, 250, 255], .9, .12, .85),
          blendMode: nU.h.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      wU = [.9, 1.2],
      qU = [.04, .1],
      uU = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: wU[0] / FU.c,
          maxLifeTime: wU[1] / FU.c,
          minEmitPower: 14 * FU.c * .9,
          maxEmitPower: 14 * FU.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [qU[0], -1, qU[0]],
          dir2: [qU[1], -1, qU[1]],
          colorGradients: OU([190, 210, 235], .6, .08, .9),
          blendMode: nU.h.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66576: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      h: () => OU
    });
    const nU = new WeakMap;

    function FU(UU) {
      let jU = nU.get(UU);
      return jU || (jU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, nU.set(UU, jU)), jU
    }

    function OU(UU, jU) {
      const eU = FU(UU);
      eU.hidden !== jU && (eU.hidden = jU, UU.hidden = jU)
    }

    function pU(UU, jU, eU) {
      const nU = FU(UU);
      nU.x === jU && nU.y === eU || (nU.x = jU, nU.y = eU, UU.style.translate = `${jU}vw ${eU}vh`)
    }
  },
  45912: (UU, jU, eU) => {
    function nU(UU) {
      return void 0 !== UU && null !== UU && UU > 0 ? UU : void 0
    }

    function FU(UU, jU) {
      var eU, FU;
      const OU = UU.msPerRound,
        pU = nU(jU.fireRate),
        KU = void 0 === pU ? void 0 : 60 / pU * 1e3,
        TU = null !== KU && void 0 !== KU ? KU : OU,
        wU = nU(jU.fireRateWithHeldTouch),
        qU = void 0 === wU ? TU : 60 / wU * 1e3,
        uU = nU(jU.cadenceMs),
        AU = null !== (eU = null !== (FU = null !== uU && void 0 !== uU ? uU : KU) && void 0 !== FU ? FU : UU.cadenceMs) && void 0 !== eU ? eU : OU,
        lU = void 0 !== (JU = jU.equipDelay) && null !== JU && JU >= 0 ? JU : void 0;
      var JU;
      const WU = jU => null !== lU && void 0 !== lU ? lU : jU || void 0 !== uU ? void 0 : UU.equipDelay;
      return {
        mouseMs: TU,
        touchMs: qU,
        cadenceMs: AU,
        mouseEquipDelay: WU(void 0 !== pU),
        touchEquipDelay: WU(void 0 !== pU || void 0 !== wU)
      }
    }

    function OU(UU, jU) {
      return jU ? UU.touchMs : UU.mouseMs
    }
    eU.d(jU, {
      e: () => TU,
      i: () => KU,
      l: () => wU,
      p: () => pU,
      s: () => qU,
      v: () => uU,
      w: () => OU,
      x: () => FU
    });
    const pU = 1e3 / eU(938).g.clientTicksPerSecond / 2,
      KU = 70,
      TU = 50,
      wU = 1.2;
    class qU {
      constructor(UU) {
        this.catchUpMs = UU, this.next = 0, this.restart = !0
      }
      arm(UU) {
        this.next = UU, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(UU) {
        return function(UU, jU) {
          return jU > UU - pU
        }(this.next, UU)
      }
      fired(UU, jU, eU) {
        const nU = this.restart ? UU : function(UU, jU, eU, nU, FU) {
          return !FU || jU - UU > Math.max(eU, nU) ? Math.max(UU, jU) : Math.max(UU, jU - (nU - pU))
        }(this.next, UU, jU, this.catchUpMs, eU);
        return this.follow(nU, jU), nU
      }
      follow(UU, jU) {
        this.next = UU + jU, this.restart = !1
      }
    }

    function uU(UU, jU, eU) {
      const nU = eU - .9 * UU.cadenceMs,
        FU = jU ? UU.touchEquipDelay : UU.mouseEquipDelay;
      return {
        firstShotDue: void 0 === FU ? nU + OU(UU, jU) + pU : eU + Math.max(FU, pU),
        soundLastRoundFired: nU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);