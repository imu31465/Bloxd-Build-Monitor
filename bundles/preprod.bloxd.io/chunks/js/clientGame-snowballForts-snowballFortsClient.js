export const id = 35;
export const ids = [35];
export const modules = {
  38945: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(6977),
      SO = MO(6963);

    function HO(OO) {
      let {
        children: DO,
        showing: MO,
        globallyUniqueKey: HO,
        alwaysMountChildren: IO = !1,
        doGameplayStartStopOnShow: uO = !0,
        keepsMovement: kO = !1
      } = OO;
      return (0, SO.e)(!0, MO, HO, kO), (0, TO.d)(uO, MO), MO || IO ? DO : null
    }
  },
  39160: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO
    });
    var TO = MO(63);

    function SO(OO, DO) {
      (0, TO.useLayoutEffect)((() => {
        if (!DO) return;
        const MO = document.documentElement.classList;
        return MO.add(OO), () => {
          MO.remove(OO)
        }
      }), [OO, DO])
    }
  },
  66825: (OO, DO, MO) => {
    function TO(OO, DO, MO) {
      var TO;
      const {
        width: SO,
        height: HO
      } = MO, IO = null !== (TO = OO.text) && void 0 !== TO ? TO : OO, uO = (IO.x / 100 - .5) * SO, kO = (IO.y / 100 - .5) * HO, aO = SO / 2 - DO.x;
      if (null !== OO.text && Math.abs(uO) <= aO && kO >= DO.top - HO / 2 && kO <= HO / 2 - DO.bottom) return {
        x: IO.x,
        y: IO.y
      };
      const QO = Math.min(0 === uO ? 1 / 0 : aO / Math.abs(uO), kO > 0 ? (HO / 2 - DO.bottom) / kO : kO < 0 ? (DO.top - HO / 2) / kO : 1 / 0);
      return !Number.isFinite(QO) || QO < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + uO * QO / SO * 100,
        y: 50 + kO * QO / HO * 100
      }
    }
    MO.d(DO, {
      b: () => TO
    })
  },
  67172: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => oD
    });
    let TO = function(OO) {
      return OO[OO.Info = 0] = "Info", OO[OO.Own = 1] = "Own", OO[OO.Present = 2] = "Present", OO[OO.Urgent = 3] = "Urgent", OO
    }({});
    const SO = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      HO = 2.5,
      IO = 1500,
      uO = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var kO = MO(63),
      aO = MO(4260),
      QO = MO(66928),
      LO = MO(66937),
      gO = MO(1348),
      zO = MO.n(gO),
      EO = MO(42057),
      PO = MO(1489),
      xO = MO(42099),
      XO = MO(1926),
      pO = MO(39160),
      wO = MO(42081),
      CO = MO(18),
      ZO = MO(27),
      KO = MO(66515);
    const UO = 180,
      sO = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function AO(OO, DO, MO) {
      const [, , ...TO] = OO;
      return [DO, MO, ...TO]
    }

    function RO(OO, DO, MO) {
      const TO = JSON.stringify(DO.wire[1]),
        SO = OO.waiting.filter((OO => JSON.stringify(OO.wire[1]) !== TO)),
        HO = DO.wire[5],
        IO = SO.findIndex((OO => OO.wire[5] < HO)),
        uO = -1 === IO ? [...SO, DO] : [...SO.slice(0, IO), DO, ...SO.slice(IO)];
      if (uO.length > 4) {
        const OO = uO[uO.length - 1].wire[5];
        uO.splice(uO.findIndex((DO => DO.wire[5] === OO)), 1)
      }
      const {
        plate: kO
      } = OO, aO = null !== kO && kO.until > MO ? {
        ...kO,
        until: Math.max(MO, Math.min(kO.until, OO.plateShownAt + 1800))
      } : kO;
      return {
        ...OO,
        plate: aO,
        waiting: uO
      }
    }

    function jO(OO, DO) {
      let MO = OO;
      if (MO.big && DO >= MO.big.until + UO && (MO = {
          ...MO,
          big: null
        }), MO.plate && DO < MO.plate.until + UO) return MO;
      const TO = MO.waiting.filter((OO => DO - OO.at < 8e3));
      if (0 === TO.length) return null === MO.plate && 0 === MO.waiting.length ? MO : {
        ...MO,
        plate: null,
        waiting: []
      };
      const [SO, ...HO] = TO, IO = HO.length > 0 ? Math.min(SO.wire[3], 1800) : SO.wire[3];
      return {
        ...MO,
        plate: {
          ...SO,
          until: DO + IO
        },
        plateShownAt: DO,
        waiting: HO
      }
    }
    const eO = "fortsRoundChanged",
      yO = "fortsSelfChanged",
      iO = "fortsToastChanged",
      YO = "fortsMarkersChanged",
      WO = "fortsRoundEndChanged",
      fO = "fortsFrozenByChanged",
      NO = "fortsItemChanged",
      lO = "fortsBoardChanged",
      dO = "fortsIntroChanged",
      qO = ["", !1, 0, 0, [], null],
      hO = "snowballFortsHintsSeen";

    function rO() {
      var OO;
      return null !== (OO = ZO.g.getItem(hO)) && void 0 !== OO ? OO : []
    }

    function cO(OO) {
      var DO;
      const MO = OO[1][0];
      return null !== (DO = SO.find((OO => OO === MO))) && void 0 !== DO ? DO : null
    }
    class JO {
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
        }, this.toasts = sO, this.intro = {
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
          wire: qO,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(OO) {
        const DO = "round" === OO[0] && "starting" !== OO[5] ? (0, KO.e)(OO[4], this.round.endsAt) : 0;
        this.round = {
          wire: OO,
          endsAt: DO,
          move: this.lineMove(OO)
        }, "round" === OO[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === OO[0] && this.receiveBoard(qO), CO.k.kL(eO, this.round, !0)
      }
      lineMove(OO) {
        const DO = this.round.wire;
        if ("round" !== OO[0] || "starting" === OO[5]) return null;
        if ("round" !== DO[0] || "starting" === DO[5] || DO[2] === OO[2]) return this.round.move;
        const MO = OO[2] - DO[2],
          TO = MO > 0 ? "Ice" : "Snow",
          SO = Math.abs(MO),
          HO = performance.now(),
          IO = this.round.move,
          uO = (null === IO || void 0 === IO ? void 0 : IO.gainer) === TO && HO - this.moveAt < 100;
        return this.moveAt = HO, {
          gainer: TO,
          rows: uO ? IO.rows + SO : SO,
          key: ++this.moveKey
        }
      }
      receiveSelf(OO) {
        let [, , DO, MO, TO] = OO;
        const SO = performance.now(),
          HO = this.self.frozenEndsAt > SO;
        this.self = {
          frozenEndsAt: DO > 0 ? SO + DO : 0,
          frozenMs: DO > 0 ? HO ? this.self.frozenMs : DO : 1,
          thawing: MO,
          protectedEndsAt: TO > 0 ? SO + TO : 0
        }, CO.k.kL(yO, this.self, !0)
      }
      receiveToast(OO) {
        const DO = this.unseenOnly(OO);
        DO && this.setToasts(function(OO, DO, MO, SO) {
          const HO = {
            wire: DO,
            key: MO,
            at: SO,
            until: SO + DO[3]
          };
          if ("big" === DO[0]) {
            if (DO[5] === TO.Urgent || SO - OO.lastBigAt >= 15e3) {
              const {
                big: DO
              } = OO;
              return jO({
                ...null !== DO && DO.until - SO > DO.wire[3] / 2 && DO.wire[5] !== TO.Urgent ? RO(OO, {
                  ...DO,
                  at: SO,
                  wire: AO(DO.wire, "plate", DO.wire[1])
                }, SO) : OO,
                big: HO,
                lastBigAt: SO
              }, SO)
            }
            return jO(RO(OO, {
              ...HO,
              wire: AO(DO, "plate", DO[1])
            }, SO), SO)
          }
          return jO(RO(OO, HO, SO), SO)
        }(this.toasts, DO, ++this.toastKey, performance.now()))
      }
      receiveIntro(OO) {
        let [DO, MO, TO, SO] = OO;
        this.intro = {
          map: DO,
          isNew: MO,
          modifier: TO,
          key: this.intro.key + 1,
          until: performance.now() + SO
        }, CO.k.kL(dO, this.intro, !0)
      }
      receiveMarkers(OO) {
        this.markers = OO, this.markersAt = performance.now(), CO.k.kL(YO, this.markers, !0)
      }
      receiveRoundEnd(OO) {
        const DO = "roundEnd" === OO[0] ? performance.now() + OO[6] : 0;
        this.roundEnd = {
          wire: OO,
          key: this.roundEnd.key + 1,
          closesAt: DO
        }, CO.k.kL(WO, this.roundEnd, !0)
      }
      receiveItem(OO) {
        let [DO, MO, TO, SO] = OO;
        this.item = {
          item: DO,
          charges: MO,
          endsAt: performance.now() + TO,
          ms: Math.max(1, SO)
        }, CO.k.kL(NO, this.item, !0)
      }
      receiveBoard(OO) {
        this.board = {
          wire: OO,
          startsAt: (0, KO.e)(OO[2], this.board.startsAt)
        }, CO.k.kL(lO, this.board, !0)
      }
      receiveFrozenBy(OO) {
        this.frozenBy = OO, CO.k.kL(fO, this.frozenBy, !0)
      }
      unseenOnly(OO) {
        const DO = cO(OO);
        return DO && rO().includes(DO) ? "warmGot" === DO ? AO(OO, OO[0], ["warmReady"]) : null : OO
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(OO) {
        var DO;
        window.clearTimeout(this.toastTimer);
        const {
          plate: MO
        } = OO;
        MO && MO.key !== (null === (DO = this.toasts.plate) || void 0 === DO ? void 0 : DO.key) && function(OO) {
          const DO = cO(OO),
            MO = rO();
          DO && !MO.includes(DO) && ZO.g.setItem(hO, [...MO, DO])
        }(MO.wire), OO !== this.toasts && (this.toasts = OO, CO.k.kL(iO, this.toasts, !0));
        const TO = function(OO) {
          const DO = [OO.big, OO.plate].filter((OO => null !== OO)).map((OO => OO.until + UO));
          return DO.length > 0 ? Math.min(...DO) : null
        }(OO);
        null !== TO && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(jO(this.toasts, performance.now()))
        }), Math.max(0, TO - performance.now())))
      }
    }
    const BO = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      mO = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      FO = {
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
      tO = {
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
      oO = {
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
      vO = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      VO = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function bO(OO) {
      return OO.length > 12 ? `${OO.slice(0,12)}\u2026` : OO
    }
    var GO = MO(1386);

    function nO(OO) {
      let {
        className: DO
      } = OO;
      return (0, GO.jsx)("svg", {
        className: DO,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, GO.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((OO => (0, GO.jsxs)("g", {
            transform: `rotate(${OO})`,
            children: [(0, GO.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, GO.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, GO.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, OO)))
        })
      })
    }

    function OD(OO) {
      let {
        className: DO
      } = OO;
      return (0, GO.jsxs)("svg", {
        className: DO,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, GO.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, GO.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, GO.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, GO.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, GO.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, GO.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, GO.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function DD(OO) {
      let {
        className: DO
      } = OO;
      return (0, GO.jsxs)("svg", {
        className: DO,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, GO.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, GO.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, GO.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, GO.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function MD(OO) {
      let {
        className: DO
      } = OO;
      return (0, GO.jsx)("svg", {
        className: DO,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, GO.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const TD = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      SD = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      HD = (0, kO.memo)((function(OO) {
        let {
          store: DO
        } = OO;
        const {
          t: MO
        } = (0, PO.E)(), TO = (0, XO.g)(WO, DO.roundEnd), SO = Math.max(0, Math.ceil((0, wO.f)(TO.closesAt))), {
          wire: HO
        } = TO, IO = "roundEnd" === HO[0];
        if ((0, pO.d)("FortsStateRoundOver", IO), !IO) return null;
        const [, uO, kO, aO, QO, LO, , gO, EO, xO] = HO, CO = function(OO, DO) {
          let [, , MO, TO, SO, , , , , , HO] = DO;
          if (!MO) return "suddenDeathTime" === HO ? OO("snowballFortsHud:decidedLevel") : "";
          const IO = OO(BO[MO]),
            uO = OO(BO["Ice" === MO ? "Snow" : "Ice"]),
            kO = "Ice" === MO ? TO : SO - TO;
          switch (HO) {
            case "fort":
              return OO("snowballFortsHud:decidedFort", {
                team: IO,
                loser: uO
              });
            case "ground":
              return OO("snowballFortsHud:decidedGround", {
                team: IO,
                won: kO,
                lost: SO - kO
              });
            case "suddenDeath":
              return OO("snowballFortsHud:decidedSuddenDeath", {
                team: IO
              });
            case "suddenDeathTime":
              return OO("snowballFortsHud:decidedSuddenDeathTime", {
                team: IO
              });
            case "teamLeft":
              return OO("snowballFortsHud:decidedTeamLeft", {
                team: IO,
                loser: uO
              });
            default:
              return OO("snowballFortsHud:teamWins", {
                team: IO
              })
          }
        }(MO, HO);
        return (0, GO.jsxs)("div", {
          className: zO()("FortsRoundEnd", `Result-${uO}`, kO && `Winner-${kO}`),
          children: [(0, GO.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, GO.jsx)("div", {
              className: "FortsRibbon",
              children: (0, GO.jsx)("span", {
                children: MO(TD[uO])
              })
            })
          }), CO && (0, GO.jsx)("div", {
            className: "FortsRoundEndSub",
            children: CO
          }), (0, GO.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, GO.jsx)(nO, {
              className: "FortsRoundEndCrest Ice"
            }), (0, GO.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, GO.jsx)("i", {
                style: {
                  width: aO / QO * 100 + "%"
                }
              }), (0, GO.jsx)("b", {
                style: {
                  left: aO / QO * 100 + "%"
                }
              })]
            }), (0, GO.jsx)(OD, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, GO.jsx)("div", {
            className: "FortsRoundEndYou",
            children: MO("snowballFortsHud:youStats", {
              freezes: EO,
              thaws: xO
            })
          }), LO.length > 0 && (0, GO.jsx)("div", {
            className: "FortsAwards",
            children: LO.map((OO => {
              let [DO, TO, SO, HO] = OO;
              return (0, GO.jsxs)("div", {
                className: zO()("FortsAward", `Team-${HO}`),
                children: [(0, GO.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: MO(SD[DO].title)
                }), (0, GO.jsx)("div", {
                  className: zO()("FortsAwardName", {
                    Long: TO.length > 14
                  }),
                  children: TO
                }), (0, GO.jsx)("div", {
                  className: "FortsAwardValue",
                  children: MO(SD[DO].count, {
                    count: SO
                  })
                })]
              }, DO)
            }))
          }), (0, GO.jsxs)("div", {
            className: "FortsNextRound",
            children: [MO("snowballFortsHud:toLobby", {
              seconds: SO
            }), gO && (0, GO.jsx)("b", {
              children: MO("snowballFortsHud:nextMap", {
                map: gO
              })
            })]
          })]
        }, TO.key)
      }));
    var ID = MO(13),
      uD = MO(1856);
    const kD = {
      gift: {
        Icon: DD,
        fill: "Gold"
      },
      crate: {
        Icon: function(OO) {
          let {
            className: DO
          } = OO;
          return (0, GO.jsxs)("svg", {
            className: DO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, GO.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, GO.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, GO.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, GO.jsx)("rect", {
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
        Icon: function(OO) {
          let {
            className: DO
          } = OO;
          return (0, GO.jsxs)("svg", {
            className: DO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, GO.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, GO.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, GO.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, GO.jsx)("path", {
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
        Icon: function(OO) {
          let {
            className: DO
          } = OO;
          return (0, GO.jsxs)("svg", {
            className: DO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, GO.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, GO.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, GO.jsx)("path", {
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
        Icon: function(OO) {
          let {
            className: DO
          } = OO;
          return (0, GO.jsxs)("svg", {
            className: DO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, GO.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, GO.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, GO.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, GO.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, GO.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, GO.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, GO.jsx)("circle", {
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
        Icon: function(OO) {
          let {
            className: DO
          } = OO;
          return (0, GO.jsxs)("svg", {
            className: DO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, GO.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, GO.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, GO.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, GO.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, GO.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, GO.jsx)("circle", {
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
        Icon: function(OO) {
          let {
            className: DO
          } = OO;
          return (0, GO.jsxs)("svg", {
            className: DO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, GO.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, GO.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: nO,
        fill: "Ice"
      },
      snowman: {
        Icon: OD,
        fill: "Ice"
      },
      star: {
        Icon: MD,
        fill: "Pine"
      },
      wall: {
        Icon: function(OO) {
          let {
            className: DO
          } = OO;
          return (0, GO.jsxs)("svg", {
            className: DO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, GO.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, GO.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function aD(OO) {
      let {
        icon: DO,
        className: MO
      } = OO;
      if (!DO || !(DO in kD)) return null;
      const {
        Icon: TO,
        fill: SO
      } = kD[DO];
      return (0, GO.jsx)("div", {
        className: `FortsBadge Fill-${SO}${MO?` ${MO}`:""}`,
        children: (0, GO.jsx)(TO, {})
      })
    }
    const QD = "snowballFortsIntroShown";

    function LD(OO) {
      var DO;
      const MO = (0, XO.g)(dO, OO.intro),
        [TO, SO] = (0, kO.useState)(null);
      (0, kO.useEffect)((() => {
        var OO;
        const DO = performance.now();
        if (MO.until <= DO) return;
        const TO = null !== (OO = ZO.g.getItem(QD)) && void 0 !== OO ? OO : 0;
        ZO.g.setItem(QD, TO + 1);
        const HO = TO < 3;
        SO({
          view: MO,
          card: HO,
          until: HO ? DO + 11e3 : MO.until,
          closableAt: DO + 1e3
        })
      }), [MO]);
      return {
        shown: function(OO) {
          const [, DO] = (0, kO.useState)(0);
          return (0, kO.useEffect)((() => {
            const MO = OO - performance.now();
            if (MO <= 0) return;
            const TO = window.setTimeout((() => {
              DO((OO => OO + 1))
            }), MO);
            return () => {
              window.clearTimeout(TO)
            }
          }), [OO]), OO > performance.now()
        }(null !== (DO = null === TO || void 0 === TO ? void 0 : TO.until) && void 0 !== DO ? DO : 0) ? TO : null,
        close: (0, kO.useCallback)((() => {
          SO(null)
        }), [])
      }
    }

    function gD(OO) {
      let {
        view: DO
      } = OO;
      const {
        t: MO
      } = (0, PO.E)();
      return (0, GO.jsxs)(GO.Fragment, {
        children: [DO.map, DO.isNew && (0, GO.jsx)("span", {
          className: "FortsNewMap",
          children: MO("clientGameLobby:new")
        }), DO.modifier && `${DO.map?" \xb7 ":""}${MO(FO[DO.modifier].name)}`]
      })
    }

    function zD(OO) {
      var DO, MO;
      let {
        shown: TO,
        team: SO,
        close: HO
      } = OO;
      const {
        t: IO
      } = (0, PO.E)(), {
        isTouchScreen: uO
      } = (0, ID.n)(["isTouchScreen"]), aO = (0, uD.u)(), [QO, LO] = (0, kO.useState)(null), {
        top: gO
      } = (0, xO.C)(QO), EO = null !== (DO = null === TO || void 0 === TO ? void 0 : TO.card) && void 0 !== DO && DO;
      (0, pO.d)("FortsStateIntro", EO);
      const XO = null !== (MO = null === TO || void 0 === TO ? void 0 : TO.closableAt) && void 0 !== MO ? MO : 0;
      if ((0, kO.useEffect)((() => {
          if (!EO) return;
          const OO = () => {
            performance.now() >= XO && HO()
          };
          return window.addEventListener("pointerdown", OO, !0), () => {
            window.removeEventListener("pointerdown", OO, !0)
          }
        }), [EO, XO, HO]), !EO || !TO) return null;
      const wO = Boolean(TO.view.map || TO.view.modifier);
      return (0, GO.jsxs)("div", {
        ref: LO,
        className: zO()("FortsIntro", `Team-${SO}`),
        style: null === gO ? void 0 : {
          top: `max(${gO}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [wO && (0, GO.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, GO.jsx)(gD, {
            view: TO.view
          })
        }), (0, GO.jsx)("div", {
          className: "FortsIntroLead",
          children: IO("snowballFortsHud:youreOn")
        }), (0, GO.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === SO ? (0, GO.jsx)(nO, {
            className: "FortsIntroCrest"
          }) : (0, GO.jsx)(OD, {
            className: "FortsIntroCrest"
          }), IO(BO[SO])]
        }), (0, GO.jsx)("div", {
          className: "FortsIntroGoal",
          children: IO("snowballFortsHud:introGoal")
        }), (0, GO.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, GO.jsx)(PD, {
            icon: "snowflake",
            text: IO("snowballFortsHud:stepThrow")
          }), (0, GO.jsx)(PD, {
            icon: "wall",
            text: IO("snowballFortsHud:stepBuild")
          }), (0, GO.jsx)(PD, {
            icon: "snowman",
            text: IO("snowballFortsHud:stepThaw")
          })]
        }), !aO && (0, GO.jsx)("div", {
          className: "FortsIntroClose",
          children: IO(uO ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, TO.view.key)
    }

    function ED(OO) {
      let {
        shown: DO,
        team: MO
      } = OO;
      const {
        t: TO
      } = (0, PO.E)();
      if (!DO || DO.card) return null;
      const SO = Boolean(DO.view.map || DO.view.modifier);
      return (0, GO.jsxs)("div", {
        className: zO()("FortsTeamChip", `Team-${MO}`),
        children: ["Ice" === MO ? (0, GO.jsx)(nO, {
          className: "FortsTeamChipCrest"
        }) : (0, GO.jsx)(OD, {
          className: "FortsTeamChipCrest"
        }), (0, GO.jsx)("b", {
          children: TO(BO[MO])
        }), SO && (0, GO.jsx)("span", {
          children: (0, GO.jsx)(gD, {
            view: DO.view
          })
        })]
      }, DO.view.key)
    }

    function PD(OO) {
      let {
        icon: DO,
        text: MO
      } = OO;
      return (0, GO.jsxs)("div", {
        className: "FortsStep",
        children: [(0, GO.jsx)(aD, {
          icon: DO,
          className: "FortsStepBadge"
        }), (0, GO.jsx)("span", {
          children: MO
        })]
      })
    }
    var xD = MO(66522),
      XD = MO(66525);

    function pD(OO) {
      let {
        store: DO,
        roundOver: MO
      } = OO;
      const {
        t: TO
      } = (0, PO.E)(), {
        wire: SO,
        startsAt: HO
      } = (0, XO.g)(lO, DO.board), [IO, uO, , kO, , aO] = SO, QO = kO > 0;
      return !IO || MO && !QO ? null : (0, GO.jsx)(xD.e, {
        status: (0, GO.jsx)(XD.g, {
          waiting: QO,
          waitingFor: kO,
          startsAt: HO,
          lead: (0, GO.jsxs)(GO.Fragment, {
            children: [IO, uO && (0, GO.jsx)("span", {
              className: "FortsNewMap",
              children: TO("clientGameLobby:new")
            })]
          }),
          children: aO ? (0, GO.jsx)(CD, {
            prize: aO
          }) : void 0
        }),
        cards: null
      })
    }

    function wD(OO) {
      let {
        store: DO
      } = OO;
      const {
        t: MO
      } = (0, PO.E)(), TO = (0, XO.g)(lO, DO.board).wire[4];
      return 0 === TO.length ? null : (0, GO.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, GO.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, GO.jsx)(MD, {
            className: "FortsStarBoardIcon"
          }), MO("snowballFortsHud:starBoard")]
        }), TO.map(((OO, DO) => {
          let [MO, TO] = OO;
          return (0, GO.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, GO.jsx)("b", {
              children: DO + 1
            }), (0, GO.jsx)("span", {
              children: MO
            }), (0, GO.jsxs)("em", {
              children: ["\u2b50 ", TO]
            })]
          }, MO)
        })), (0, GO.jsx)("div", {
          className: "FortsStarBoardHint",
          children: MO("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function CD(OO) {
      let {
        prize: [DO, MO]
      } = OO;
      const {
        t: TO
      } = (0, PO.E)();
      return DO >= MO ? (0, GO.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, GO.jsx)(DD, {
          className: "FortsPrizeIcon"
        }), TO("snowballFortsHud:prizeEarned")]
      }) : (0, GO.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, GO.jsx)(DD, {
          className: "FortsPrizeIcon"
        }), (0, GO.jsx)("span", {
          children: TO("snowballFortsHud:prizeGoal", {
            target: MO
          })
        }), (0, GO.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, GO.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, GO.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: DO / MO * 100 + "%"
              }
            })
          }), (0, GO.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [DO, "/", MO]
          })]
        })]
      })
    }
    const ZD = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function KD(OO) {
      let {
        store: DO
      } = OO;
      const {
        t: MO
      } = (0, PO.E)(), TO = (0, XO.g)(NO, DO.item), SO = (0, wO.f)(TO.endsAt);
      if (!TO.item || SO <= 0) return null;
      const HO = uO[TO.item];
      return (0, GO.jsxs)("div", {
        className: zO()("FortsItemChip", `Item-${TO.item}`),
        children: [(0, GO.jsx)(aD, {
          icon: TO.item,
          className: "FortsItemBadge"
        }), (0, GO.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, GO.jsxs)("div", {
            className: "FortsItemName",
            children: [MO(mO[TO.item]), HO > 0 && (0, GO.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: HO
              }, ((OO, DO) => (0, GO.jsx)("i", {
                className: zO()({
                  Spent: DO >= TO.charges
                })
              }, DO)))
            })]
          }), (0, GO.jsx)("div", {
            className: "FortsItemHint",
            children: MO(ZD[TO.item])
          }), (0, GO.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, GO.jsx)("i", {
              style: {
                animationDuration: `${TO.ms}ms`,
                animationDelay: `${Math.round(1e3*SO-TO.ms)}ms`
              }
            })
          })]
        })]
      }, `${TO.item}${TO.endsAt}`)
    }
    const UD = (0, kO.forwardRef)((function(OO, DO) {
        let {
          item: MO
        } = OO;
        const {
          t: TO
        } = (0, PO.E)(), {
          Icon: SO,
          fill: HO
        } = kD[MO && MO in kD ? MO : "crate"];
        return (0, GO.jsxs)("div", {
          ref: DO,
          className: "FortsMarker Kind-crate",
          children: [(0, GO.jsx)("div", {
            className: `FortsCrateBadge Fill-${HO}`,
            children: (0, GO.jsx)(SO, {
              className: "FortsMarkerIcon"
            })
          }), (0, GO.jsx)("span", {
            children: TO(MO && MO in mO ? mO[MO] : "snowballFortsHud:grab")
          })]
        })
      })),
      sD = "--fortsTopBarBottom",
      AD = 2 * Math.PI * 15;

    function RD(OO) {
      let {
        store: DO,
        reticle: MO,
        markers: TO
      } = OO;
      const SO = (0, XO.g)(eO, DO.round),
        HO = (0, XO.g)(yO, DO.self),
        IO = (0, XO.g)(iO, DO.toasts),
        uO = (0, XO.g)(YO, DO.markers),
        kO = (0, XO.g)(fO, DO.frozenBy),
        aO = "roundEnd" === (0, XO.g)(WO, DO.roundEnd).wire[0],
        QO = "round" === SO.wire[0] ? SO.wire[1] : null,
        LO = LD(DO);
      return (0, GO.jsxs)(GO.Fragment, {
        children: [(0, GO.jsx)(WD, {
          wire: uO,
          markers: TO
        }), (0, GO.jsx)(YD, {
          self: HO,
          frozenByName: kO[0],
          markers: TO
        }), (0, GO.jsx)(iD, {
          reticle: MO
        }), QO && (0, GO.jsx)(zD, {
          shown: LO.shown,
          team: QO,
          close: LO.close
        }), (0, GO.jsx)(HD, {
          store: DO
        }), (0, GO.jsx)(fD, {
          toast: IO.big,
          className: "FortsBig"
        }), !aO && (0, GO.jsx)(jD, {
          round: SO,
          markers: TO,
          intro: LO.shown
        }), !QO && (0, GO.jsx)(pD, {
          store: DO,
          roundOver: aO
        }), !QO && !aO && (0, GO.jsx)(wD, {
          store: DO
        }), (0, GO.jsxs)(EO.h, {
          children: [(0, GO.jsx)(KD, {
            store: DO
          }), (0, GO.jsx)(fD, {
            toast: IO.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const jD = (0, kO.memo)((function(OO) {
      let {
        round: DO,
        markers: MO,
        intro: TO
      } = OO;
      const {
        t: SO
      } = (0, PO.E)(), [HO, IO] = (0, kO.useState)(null), {
        top: uO
      } = (0, xO.C)(HO), aO = "round" === DO.wire[0] ? DO.wire[5] : null;
      if ((0, kO.useLayoutEffect)((() => {
          if (!HO) return;
          const OO = HO.querySelector(".FortsClock"),
            DO = () => {
              var DO, TO;
              const SO = (null !== OO && void 0 !== OO ? OO : HO).getBoundingClientRect().bottom;
              MO.setTopBarBottom(SO), MO.refreshRootFont();
              const IO = null !== (DO = null === (TO = HO.offsetParent) || void 0 === TO ? void 0 : TO.getBoundingClientRect().top) && void 0 !== DO ? DO : 0;
              document.documentElement.style.setProperty(sD, `${Math.ceil(SO-IO)}px`)
            };
          DO();
          const TO = new ResizeObserver(DO);
          return TO.observe(HO), null === OO || void 0 === OO || OO.addEventListener("transitionend", DO), OO && TO.observe(OO), () => {
            TO.disconnect(), null === OO || void 0 === OO || OO.removeEventListener("transitionend", DO), MO.setTopBarBottom(0), document.documentElement.style.removeProperty(sD)
          }
        }), [HO, uO, aO, MO]), "round" !== DO.wire[0]) return null;
      const [, QO, LO, gO, , EO] = DO.wire, XO = LO / gO * 100;
      return (0, GO.jsxs)("div", {
        ref: IO,
        className: zO()("FortsTopBar", `You-${QO}`, `Phase-${EO}`),
        style: null === uO ? void 0 : {
          top: uO
        },
        children: [(0, GO.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, GO.jsx)(nO, {
            className: "FortsCrestIcon"
          }), (0, GO.jsx)("span", {
            children: SO("snowballFortsHud:ice")
          }), "Ice" === QO && (0, GO.jsx)("em", {
            children: SO("snowballFortsHud:you")
          })]
        }), (0, GO.jsx)(eD, {
          team: "Ice",
          rows: LO,
          leading: 2 * LO > gO,
          move: DO.move
        }), (0, GO.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, GO.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${XO}%`
            }
          }), (0, GO.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${XO}%`
            }
          }, LO)]
        }), (0, GO.jsx)(eD, {
          team: "Snow",
          rows: gO - LO,
          leading: 2 * LO < gO,
          move: DO.move
        }), (0, GO.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, GO.jsx)(OD, {
            className: "FortsCrestIcon"
          }), (0, GO.jsx)("span", {
            children: SO("snowballFortsHud:snow")
          }), "Snow" === QO && (0, GO.jsx)("em", {
            children: SO("snowballFortsHud:you")
          })]
        }), (0, GO.jsx)(yD, {
          round: DO
        }), (0, GO.jsx)(ED, {
          shown: TO,
          team: QO
        })]
      })
    }));

    function eD(OO) {
      var DO, MO;
      let {
        team: TO,
        rows: SO,
        leading: HO,
        move: IO
      } = OO;
      const uO = (null === IO || void 0 === IO ? void 0 : IO.gainer) === TO ? IO : null,
        [aO, QO] = (0, kO.useState)(null !== (DO = null === uO || void 0 === uO ? void 0 : uO.key) && void 0 !== DO ? DO : 0),
        LO = null !== uO && uO.key !== aO;
      return (0, GO.jsxs)("div", {
        className: zO()("FortsRowsHeld", TO, {
          Leading: HO
        }),
        children: [(0, GO.jsx)("b", {
          className: zO()({
            Gained: LO
          }),
          children: SO
        }, `rows${null!==(MO=null===uO||void 0===uO?void 0:uO.key)&&void 0!==MO?MO:0}`), LO && (0, GO.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            QO(uO.key)
          },
          children: ["+", uO.rows]
        }, `gain${uO.key}`)]
      })
    }

    function yD(OO) {
      let {
        round: DO
      } = OO;
      const {
        t: MO
      } = (0, PO.E)(), TO = Math.max(0, Math.ceil((0, wO.f)(DO.endsAt)));
      if ("round" !== DO.wire[0]) return null;
      const SO = DO.wire[5],
        HO = "starting" === SO ? Math.ceil(DO.wire[4] / 1e3) : TO,
        IO = "starting" !== SO && TO <= 10;
      return (0, GO.jsxs)("div", {
        className: zO()("FortsClock", {
          Urgent: IO
        }),
        children: ["blizzard" === SO && (0, GO.jsx)("span", {
          className: "FortsClockTag",
          children: MO("snowballFortsHud:blizzard")
        }), "suddenDeath" === SO && (0, GO.jsx)("span", {
          className: "FortsClockTag",
          children: MO("snowballFortsHud:suddenDeath")
        }), (0, GO.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(HO / 60), ":", String(HO % 60).padStart(2, "0")]
        }, IO ? HO : "time")]
      })
    }
    const iD = (0, kO.memo)((function(OO) {
      let {
        reticle: DO
      } = OO;
      return (0, GO.jsxs)("div", {
        className: "FortsReticle",
        ref: DO.bindElement,
        children: [(0, GO.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, GO.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, GO.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: AD
            }
          }), (0, GO.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, GO.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, GO.jsx)(nO, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function YD(OO) {
      let {
        self: DO,
        frozenByName: MO,
        markers: TO
      } = OO;
      const {
        t: SO
      } = (0, PO.E)(), HO = (0, wO.f)(DO.frozenEndsAt), IO = 0 !== DO.frozenEndsAt && HO > 0, uO = (0, wO.f)(DO.protectedEndsAt) > 0 && 0 !== DO.protectedEndsAt;
      return (0, pO.d)("FortsStateFrozen", IO), IO ? (0, GO.jsxs)("div", {
        className: zO()("FortsFrozen", {
          Thawing: DO.thawing
        }),
        children: [(0, GO.jsx)("div", {
          className: "FortsFrost"
        }), (0, GO.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, GO.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, GO.jsx)(nO, {
              className: "FortsFrozenIcon"
            }), SO("snowballFortsHud:frozen")]
          }), MO && (0, GO.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, GO.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: TO.bindArrow,
              children: "\u25b2"
            }), SO("snowballFortsHud:frozenBy", {
              name: bO(MO)
            })]
          }), (0, GO.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, GO.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, GO.jsx)("i", {
                style: {
                  animationDuration: `${DO.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*HO-DO.frozenMs)}ms`
                }
              }, DO.frozenEndsAt)
            }), (0, GO.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(HO)
            })]
          }), (0, GO.jsx)("div", {
            className: "FortsFrozenHint",
            children: DO.thawing ? SO("snowballFortsHud:thawing") : SO("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : uO ? (0, GO.jsx)("div", {
        className: "FortsSafe",
        children: SO("snowballFortsHud:safe")
      }) : null
    }
    const WD = (0, kO.memo)((function(OO) {
      let {
        wire: DO,
        markers: MO
      } = OO;
      const {
        t: TO
      } = (0, PO.E)();
      return (0, GO.jsxs)("div", {
        ref: MO.bindRoot,
        className: "FortsMarkers",
        children: [(0, GO.jsxs)("div", {
          ref: MO.bindThawBar,
          className: "FortsThawBar",
          children: [(0, GO.jsx)("span", {
            children: TO("snowballFortsHud:thawingFriend")
          }), (0, GO.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, GO.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, GO.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, GO.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: DO.map(((OO, DO) => {
            let [TO] = OO;
            return "frozenFriend" === TO ? (0, GO.jsxs)("g", {
              ref: MO.bindRing(DO),
              children: [(0, GO.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, GO.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${TO}${DO}`) : null
          }))
        }), DO.map(((OO, DO) => {
          let [SO, , , , , , HO] = OO;
          return "crate" === SO ? (0, GO.jsx)(UD, {
            ref: MO.bindMarker(DO),
            item: null !== HO && void 0 !== HO ? HO : ""
          }, `${SO}${DO}`) : "present" === SO ? (0, GO.jsxs)("div", {
            ref: MO.bindMarker(DO),
            className: "FortsMarker Kind-present",
            children: [(0, GO.jsx)(DD, {
              className: "FortsMarkerIcon"
            }), (0, GO.jsx)("span", {
              children: TO("snowballFortsHud:grab")
            })]
          }, `${SO}${DO}`) : (0, GO.jsxs)("div", {
            ref: MO.bindMarker(DO),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, GO.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, GO.jsx)(nO, {
                className: "FortsMarkerIcon"
              }), (0, GO.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, GO.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, GO.jsx)("span", {
              className: "FortsThawOut",
              children: TO("snowballFortsHud:thaw")
            }), (0, GO.jsx)("span", {
              className: "FortsThawBlocked",
              children: TO("snowballFortsHud:thawBlocked")
            }), (0, GO.jsxs)("span", {
              className: "FortsThawIn",
              children: [TO("snowballFortsHud:thawStay"), " ", (0, GO.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${SO}${DO}`)
        }))]
      })
    }));

    function fD(OO) {
      let {
        toast: DO,
        className: MO
      } = OO;
      const {
        t: TO
      } = (0, PO.E)(), SO = function(OO) {
        const [, DO] = (0, kO.useState)(0);
        (0, kO.useEffect)((() => {
          if (!OO) return;
          const MO = [OO.until, OO.until + UO].map((OO => window.setTimeout((() => {
            DO((OO => OO + 1))
          }), Math.max(0, OO - performance.now()))));
          return () => {
            for (const OO of MO) window.clearTimeout(OO)
          }
        }), [OO]);
        const MO = performance.now();
        if (!OO || MO >= OO.until + UO) return "hidden";
        return MO >= OO.until ? "leaving" : "shown"
      }(DO);
      if ("hidden" === SO || !DO) return null;
      const [, HO, IO, , uO] = DO.wire, {
        title: aO,
        detail: QO
      } = function(OO, DO) {
        switch (DO[0]) {
          case "countdown":
            return {
              title: String(DO[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: OO(tO[DO[1]].title), detail: OO("snowballFortsHud:toastMomentSoon", {
                seconds: DO[2]
              })
            };
          case "moment":
            return {
              title: OO(tO[DO[1]].title), detail: OO(tO[DO[1]].detail)
            };
          case "modifier": {
            const MO = FO[DO[1]];
            return {
              title: OO("snowballFortsHud:toastModifier", {
                name: OO(MO.name)
              }),
              detail: OO(MO.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: OO("streakLost" === DO[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: OO("snowballFortsHud:toastStreakEnded", {
                by: bO(DO[1]),
                name: bO(DO[2]),
                rows: DO[3]
              })
            };
          case "streakYou":
            return {
              title: OO("snowballFortsHud:toastStreakYou", {
                count: DO[1]
              }), detail: OO("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: DO[1] ? OO("snowballFortsHud:toastCrateFor", {
                team: OO(BO[DO[1]])
              }) : OO("snowballFortsHud:toastCrateDrop"), detail: OO(DO[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: OO("snowballFortsHud:toastAlreadyHaveItem", {
                item: OO(mO[DO[1]])
              }), detail: OO("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: OO(vO[DO[0]], {
                item: OO(mO[DO[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: OO("snowballFortsHud:toastEnemyHasItem", {
                name: bO(DO[1]),
                item: OO(mO[DO[2]])
              }), detail: OO("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === DO[1] ? OO("snowballFortsHud:toastMistletoeThawedOne") : OO("snowballFortsHud:toastMistletoeThawedMany", {
                count: DO[1]
              }), detail: OO("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return DO[2] ? {
              title: OO("snowballFortsHud:toastPresentForYou"),
              detail: OO("snowballFortsHud:toastPresentGrab", {
                rows: DO[3]
              })
            } : {
              title: OO("snowballFortsHud:toastPresentFor", {
                team: OO(BO[DO[1]])
              }),
              detail: OO("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: OO("snowballFortsHud:toastGotPresent"), detail: OO("snowballFortsHud:toastPresentMoves", {
                rows: DO[1]
              })
            };
          case "almostThere":
            return {
              title: OO("snowballFortsHud:toastAlmostThere"), detail: OO("snowballFortsHud:toastPushInto", {
                team: OO(BO[DO[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [MO, TO] = VO[DO[0]];
            return {
              title: OO(MO, {
                name: bO(DO[1])
              }),
              detail: OO(TO)
            }
          }
          default: {
            const [MO, TO] = oO[DO[0]];
            return {
              title: OO(MO),
              detail: TO ? OO(TO) : ""
            }
          }
        }
      }(TO, HO), LO = (0, GO.jsxs)("div", {
        className: zO()(MO, `Tone-${IO}`, {
          Leaving: "leaving" === SO,
          HasIcon: !!uO
        }),
        children: [(0, GO.jsx)(aD, {
          icon: uO,
          className: `${MO}Badge`
        }), (0, GO.jsxs)("div", {
          className: `${MO}Text`,
          children: [(0, GO.jsx)("div", {
            className: `${MO}Title`,
            children: aO
          }), QO && (0, GO.jsx)("div", {
            className: `${MO}Detail`,
            children: QO
          })]
        })]
      }, DO.key);
      return "FortsPlate" === MO ? (0, GO.jsx)("div", {
        className: zO()("FortsPlateWrap", {
          Leaving: "leaving" === SO
        }),
        children: LO
      }, DO.key) : LO
    }
    var ND = MO(66611),
      lD = MO(66825);
    const dD = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class qD {
      constructor(OO, DO, MO) {
        this.api = OO, this.localPlayerId = DO, this.store = MO, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = hD(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = OO => {
          this.bar = OO ? {
            root: OO,
            fill: OO.querySelector(".FortsThawBarFill"),
            seconds: OO.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = OO => {
          this.root = OO, this.shownSelfFrozen = !1
        }, this.bindArrow = OO => {
          this.arrow = OO, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.Mw = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = hD()
        }, window.addEventListener("resize", this.Mw)
      }
      bindMarker(OO) {
        let DO = this.refs.get(OO);
        return DO || (DO = DO => {
          this.shownFlags.delete(OO), this.shownEdgeDeg.delete(OO), DO ? this.markers.set(OO, {
            marker: DO,
            meter: DO.querySelector(".FortsThawMeterFill"),
            seconds: DO.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(OO)
        }, this.refs.set(OO, DO)), DO
      }
      bindRing(OO) {
        let DO = this.ringRefs.get(OO);
        return DO || (DO = DO => {
          DO ? this.rings.set(OO, {
            group: DO,
            paths: [...DO.querySelectorAll("path")]
          }) : this.rings.delete(OO)
        }, this.ringRefs.set(OO, DO)), DO
      }
      setTopBarBottom(OO) {
        this.topBarBottom = OO
      }
      refreshRootFont() {
        this.rootFontPx = hD()
      }
      frame(OO) {
        const DO = (50 - OO.screenBandPct.y) / 100 * this.viewport.height,
          MO = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + DO
          },
          TO = this.api.checkValid(this.localPlayerId) ? this.api.gC(this.localPlayerId) : null,
          SO = performance.now(),
          IO = this.store.self.frozenEndsAt > SO;
        this.root && IO !== this.shownSelfFrozen && (this.shownSelfFrozen = IO, this.root.classList.toggle("SelfFrozen", IO)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((OO => {
          let [DO] = OO;
          return "frozenFriend" === DO
        })).length));
        let uO = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const kO = (this.touch ? 3 : 2.5) * this.rootFontPx,
          aO = this.store.markers.map(((OO, DO) => DO)).sort(((OO, DO) => {
            var MO, TO;
            return (null !== (MO = dD[this.store.markers[OO][0]]) && void 0 !== MO ? MO : 9) - (null !== (TO = dD[this.store.markers[DO][0]]) && void 0 !== TO ? TO : 9)
          }));
        for (const QO of aO) {
          const [DO, aO, LO, gO, zO, EO] = this.store.markers[QO], PO = this.markers.get(QO);
          if (!PO) continue;
          this.target[0] = aO, this.target[1] = LO + 3.3, this.target[2] = gO;
          const xO = OO.projectWorldPosToViewport(this.target),
            XO = null !== xO && void 0 !== xO ? xO : OO.projectWorldPosToScreenPos(this.target),
            pO = (0, lD.b)({
              x: XO.x,
              y: XO.y,
              text: xO
            }, MO, this.viewport),
            wO = !xO || pO.x !== XO.x || pO.y !== XO.y;
          if (wO && this.touch && pO.y > 55 && (pO.x = Math.min(pO.x, 78)), wO) {
            this.spreadOnEdge(pO);
            const OO = Math.round(180 * Math.atan2((pO.y - 50) / 100 * this.viewport.height, (pO.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(QO) !== OO && (this.shownEdgeDeg.set(QO, OO), PO.marker.style.setProperty("--edgeDeg", 5 * OO + "deg"))
          }
          wO || this.spreadOnScreen(pO);
          const CO = !wO && Math.hypot((pO.x - 50) / 100 * this.viewport.width, (pO.y - 50) / 100 * this.viewport.height) < kO;
          if (this.showFlags(QO, PO.marker, wO, CO), (0, ND.d)(PO.marker, Math.round(100 * pO.x) / 100, Math.round(100 * pO.y) / 100), "frozenFriend" === DO) {
            const DO = TO && !IO ? Math.hypot(TO[0] - aO, TO[2] - gO) : 1 / 0,
              MO = this.runThaw(QO, PO, DO <= HO, zO, EO, SO);
            DO <= HO && (uO = Math.max(uO, MO)), this.drawRing(QO, OO, aO, LO, gO, DO)
          }
        }
        this.showBar(uO), this.turnArrow(OO.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.Mw), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(OO, DO, MO, TO, SO, HO) {
        let uO = this.thaw.get(OO);
        uO || (uO = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(OO, uO)), MO && !uO.inRange && (uO.enteredAt = HO);
        let kO = 0;
        var aO;
        (SO && (kO = TO + (HO - this.store.markersAt) / IO * 100), MO && (kO = Math.max(kO, (HO - uO.enteredAt) / IO * 100)), kO = MO || SO ? Math.min(100, Math.max(kO, uO.shownPct)) : 0, MO !== uO.inRange && (uO.inRange = MO, DO.marker.classList.toggle("InRange", MO)), Math.round(kO) !== Math.round(uO.shownPct)) && (null === (aO = DO.meter) || void 0 === aO || aO.style.setProperty("stroke-dashoffset", String(100 - Math.round(kO))));
        uO.shownPct = kO;
        const QO = rD(kO);
        return DO.seconds && QO !== uO.seconds && (uO.seconds = QO, DO.seconds.textContent = QO), kO
      }
      showFlags(OO, DO, MO, TO) {
        const SO = (MO ? 1 : 0) | (TO ? 2 : 0);
        this.shownFlags.get(OO) === SO && this.shownMarkerEls.get(OO) === DO || (this.shownFlags.set(OO, SO), this.shownMarkerEls.set(OO, DO), DO.classList.toggle("AtEdge", MO), DO.classList.toggle("NearCentre", TO))
      }
      spreadOnScreen(OO) {
        const {
          width: DO,
          height: MO
        } = this.viewport;
        for (let TO = 0; TO < 4; TO++) {
          const TO = this.screenPlaced.find((TO => Math.hypot((TO.x - OO.x) / 100 * DO, (TO.y - OO.y) / 100 * MO) < 52));
          if (!TO) break;
          const SO = OO.x >= TO.x ? 1 : -1;
          OO.x = Math.max(2, Math.min(98, TO.x + SO * (60 / DO) * 100))
        }
        this.screenPlaced.push({
          x: OO.x,
          y: OO.y
        })
      }
      spreadOnEdge(OO) {
        const {
          width: DO,
          height: MO
        } = this.viewport, TO = Math.abs(OO.x - 50) / 100 >= Math.abs(OO.y - 50) / 100 - .001 && (OO.x < 10 || OO.x > 90);
        for (let SO = 0; SO < 6; SO++) {
          if (!this.edgePlaced.some((TO => Math.hypot((TO.x - OO.x) / 100 * DO, (TO.y - OO.y) / 100 * MO) < 48))) break;
          TO ? OO.y = Math.min(90, OO.y + 48 / MO * 100) : OO.x = Math.min(90, OO.x + 48 / DO * 100)
        }
        this.edgePlaced.push({
          x: OO.x,
          y: OO.y
        })
      }
      showBar(OO) {
        var DO;
        if (!this.bar) return;
        const MO = Math.round(OO);
        if (MO === this.barShownPct) return;
        const TO = MO >= 0;
        if (TO !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", TO), this.barShownPct = MO, MO < 0) return;
        null === (DO = this.bar.fill) || void 0 === DO || DO.style.setProperty("transform", `scaleX(${MO/100})`);
        const SO = rD(OO);
        this.bar.seconds && SO !== this.barSeconds && (this.barSeconds = SO, this.bar.seconds.textContent = SO)
      }
      keepThawFor(OO) {
        OO !== this.shownCount && (this.shownCount = OO, this.thaw.clear())
      }
      drawRing(OO, DO, MO, TO, SO, IO) {
        var uO;
        const kO = this.rings.get(OO);
        if (!kO) return;
        const aO = IO <= HO;
        kO.group.classList.contains("InRange") !== aO && kO.group.classList.toggle("InRange", aO);
        let QO = "";
        if (IO <= 24) {
          let OO = !1;
          for (let IO = 0; IO <= 40; IO++) {
            const uO = IO / 40 * Math.PI * 2;
            this.target[0] = MO + Math.cos(uO) * HO, this.target[1] = TO + .06, this.target[2] = SO + Math.sin(uO) * HO;
            const kO = DO.projectWorldPosToViewport(this.target);
            kO ? (QO += `${OO?"L":"M"}${kO.x.toFixed(2)} ${kO.y.toFixed(2)}`, OO = !0) : OO = !1
          }
        }
        if ((null === (uO = kO.paths[0]) || void 0 === uO ? void 0 : uO.getAttribute("d")) !== QO)
          for (const HO of kO.paths) HO.setAttribute("d", QO)
      }
      turnArrow(OO) {
        const [DO, MO, TO] = this.store.frozenBy;
        if (!this.arrow || !DO || !this.api.checkValid(this.localPlayerId)) return;
        const SO = this.api.gC(this.localPlayerId),
          HO = Math.round(180 * (Math.atan2(MO - SO[0], TO - SO[2]) - OO) / Math.PI);
        HO !== this.shownArrowDeg && (this.shownArrowDeg = HO, this.arrow.style.transform = `rotate(${HO}deg)`)
      }
    }
    const hD = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      rD = OO => `${Math.max(0,(100-OO)/100*1.5).toFixed(1)}s`;
    var cD = MO(45611),
      JD = MO(38897);
    const BD = "FortsHudActive";
    class mD {
      constructor(OO, DO, MO) {
        this.api = OO, this.localPlayerId = DO, this.store = MO, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = OO => {
          this.element = OO, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = OO => {
          let {
            duration: DO
          } = OO;
          if (!(DO >= 300) || !this.holdsLauncher()) return;
          const MO = performance.now();
          this.firedAt = MO, this.readyAt = MO + DO, this.fireMs = DO
        }, this.onTouchEnd = OO => {
          const DO = OO.changedTouches[0];
          DO && OO.target instanceof HTMLCanvasElement && (this.tap = {
            x: DO.clientX,
            y: DO.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(BD), this.barToken = CO.k.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const OO = this.element;
        if (!OO) return;
        const DO = performance.now(),
          MO = this.store.self.frozenEndsAt > DO,
          TO = Math.max(0, this.readyAt - DO),
          SO = Math.round(48 * (1 - Math.min(1, TO / this.fireMs))) / 48;
        SO !== this.shownFill && (this.shownFill = SO, OO.style.setProperty("--fortsReload", String(SO)));
        const HO = 0 === TO;
        HO !== this.shownReady && (HO && !1 === this.shownReady && !MO && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = HO, OO.classList.toggle("Ready", HO)), MO !== this.shownFrozen && (this.shownFrozen = MO, OO.classList.toggle("Frozen", MO));
        const IO = (0, JD.c)();
        IO !== this.shownTapAim && (this.shownTapAim = IO, OO.classList.toggle("TapAim", IO)), HO || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const uO = IO && this.tapPlaced && DO < this.tapShownUntil;
        uO !== this.shownTapVisible && (this.shownTapVisible = uO, OO.classList.toggle("TapShown", uO))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const OO = performance.now();
        if (!(this.store.self.frozenEndsAt > OO) && this.holdsLauncher()) {
          if ((0, JD.c)()) {
            if (OO - this.tap.at > 150) return;
            this.placeAtTap()
          }
          OO >= this.readyAt - cD.d || OO - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const OO of this.timers.values()) window.clearTimeout(OO);
        CO.k.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(BD), this.element = null
      }
      holdsLauncher() {
        var OO;
        return "Snowball Launcher" === (null === (OO = this.api.lN(this.localPlayerId)) || void 0 === OO ? void 0 : OO.name)
      }
      placeAtTap() {
        const OO = this.element;
        OO && (this.tapPlaced = !0, OO.style.setProperty("--fortsTapX", `${this.tap.x}px`), OO.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(OO, DO) {
        const MO = this.element;
        MO && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + DO), MO.classList.remove(OO), MO.offsetWidth, MO.classList.add(OO), window.clearTimeout(this.timers.get(OO)), this.timers.set(OO, window.setTimeout((() => {
          MO.classList.remove(OO)
        }), DO)))
      }
    }
    class FD {
      constructor(OO) {
        this.api = OO, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(OO, DO) {
        const MO = document.createElement("div");
        MO.className = "FortsSplat Froze", MO.hidden = !0;
        for (let SO = 0; SO < 8; SO++) {
          const OO = document.createElement("i");
          OO.style.rotate = 45 * SO + "deg", MO.append(OO)
        }
        const TO = document.createElement("b");
        TO.textContent = "FROZEN!", MO.append(TO), this.root.append(MO), this.splats.push({
          element: MO,
          victimId: OO,
          feet: DO,
          until: performance.now() + 800
        })
      }
      frame(OO) {
        if (0 === this.splats.length) return;
        const DO = performance.now();
        this.splats = this.splats.filter((MO => {
          var TO;
          if (DO >= MO.until) return MO.element.remove(), !1;
          const SO = null !== (TO = this.api.getPositionView(MO.victimId)) && void 0 !== TO ? TO : MO.feet;
          this.target[0] = SO[0], this.target[1] = SO[1] + 1.1, this.target[2] = SO[2];
          const HO = OO.projectWorldPosToViewport(this.target);
          return (0, ND.g)(MO.element, !HO), HO && (0, ND.d)(MO.element, HO.x, HO.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const tD = {
      ...LO.f,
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
    const oD = function(OO, DO, MO, TO) {
      let {
        localPlayerId: SO
      } = TO;
      const HO = new JO;
      let IO = null,
        uO = null,
        LO = null,
        gO = null,
        zO = null;
      return {
        onCreate: OO => {
          IO = new mD(OO, SO, HO), uO = new qD(OO, SO, HO), LO = new FD(OO), gO = new QO.b(OO, tD), zO = (0, aO.P)((0, kO.createElement)(RD, {
            store: HO,
            reticle: IO,
            markers: uO
          }))
        },
        onClose: () => {
          var OO, DO, MO, TO, SO;
          null === (OO = zO) || void 0 === OO || OO(), null === (DO = IO) || void 0 === DO || DO.dispose(), IO = null, null === (MO = uO) || void 0 === MO || MO.dispose(), uO = null, null === (TO = LO) || void 0 === TO || TO.dispose(), LO = null, null === (SO = gO) || void 0 === SO || SO.dispose(), gO = null, HO.dispose()
        },
        onAfterRender: (OO, DO) => {
          var MO, TO, SO, kO;
          null === (MO = IO) || void 0 === MO || MO.frame(), null === (TO = uO) || void 0 === TO || TO.frame(DO), null === (SO = LO) || void 0 === SO || SO.frame(DO), null === (kO = gO) || void 0 === kO || kO.onAfterRender(DO.cameraPosition, function(OO) {
            const DO = OO.round.wire;
            return "round" !== DO[0] ? 0 : "blizzard" === DO[5] || "suddenDeath" === DO[5] ? 1 : .25
          }(HO))
        },
        onPlayerClick: OO => {
          var DO;
          OO === SO && (null === (DO = IO) || void 0 === DO || DO.clicked())
        },
        onReceivedMessageFromServer: (OO, DO) => {
          switch (OO) {
            case "fortsRound":
              HO.receiveRound(DO);
              break;
            case "fortsSelf":
              HO.receiveSelf(DO);
              break;
            case "fortsToast":
              HO.receiveToast(DO);
              break;
            case "fortsIntro":
              HO.receiveIntro(DO);
              break;
            case "fortsHit": {
              var MO, TO;
              const [OO, SO, HO, uO] = DO;
              null === (MO = IO) || void 0 === MO || MO.hit(), null === (TO = LO) || void 0 === TO || TO.add(OO, [SO, HO, uO]);
              break
            }
            case "fortsFrozenBy":
              HO.receiveFrozenBy(DO);
              break;
            case "fortsMarkers":
              HO.receiveMarkers(DO);
              break;
            case "fortsBoard":
              HO.receiveBoard(DO);
              break;
            case "fortsItem":
              HO.receiveItem(DO);
              break;
            case "fortsRoundEnd":
              HO.receiveRoundEnd(DO)
          }
        }
      }
    }
  },
  66430: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      d: () => HO
    });
    const TO = 1 / .6,
      SO = {
        kind: "smokePuff"
      };
    class HO {
      constructor(OO, DO, MO) {
        this.style = OO, this.capacity = DO, this.half = MO, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(OO, DO, MO) {
        var TO;
        let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (MO === this.lastFrame) return !1;
        if (this.lastFrame = MO, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const HO = null !== (TO = this.particles) && void 0 !== TO ? TO : this.make(OO, DO, MO);
        return HO && (HO.moveTo(DO, this.half), HO.emit(SO)), !0
      }
      make(OO, DO, MO) {
        if (MO - this.failedFrame < this.retryFrames && MO >= this.failedFrame) return null;
        const HO = OO.createParticles(function(OO, DO) {
          var MO;
          const [
            [HO, IO, uO],
            [kO, aO, QO]
          ] = OO.colours, [LO, gO] = "number" === typeof OO.alpha ? [OO.alpha, OO.alpha] : OO.alpha, zO = {
            minColor: [HO, IO, uO, LO],
            maxColor: [kO, aO, QO, gO]
          }, EO = [{
            timeFraction: 0,
            ...zO
          }];
          return OO.hold && EO.push({
            timeFraction: OO.hold,
            ...zO
          }), EO.push({
            timeFraction: 1,
            minColor: [HO, IO, uO, 0],
            maxColor: [kO, aO, QO, 0]
          }), {
            texture: null !== (MO = OO.texture) && void 0 !== MO ? MO : OO.soft ? SO : "square_particle",
            capacity: DO,
            minLifeTime: OO.life[0] / TO,
            maxLifeTime: OO.life[1] / TO,
            minEmitPower: OO.power[0] * TO,
            maxEmitPower: OO.power[1] * TO,
            minSize: OO.size[0],
            maxSize: OO.size[1],
            emitRate: 0,
            gravity: [0, OO.lift * TO * TO, 0],
            dir1: [-OO.spread, 1, -OO.spread],
            dir2: [OO.spread, 1, OO.spread],
            colorGradients: EO,
            blendMode: OO.blendMode
          }
        }(this.style, this.capacity), {
          pos: DO,
          half: this.half
        });
        return HO.isLive() ? (this.retryFrames = 0, this.particles = HO, HO) : (HO.dispose(), this.failedFrame = MO, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66928: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO
    });
    var TO = MO(96);
    class SO {
      constructor(OO, DO) {
        this.api = OO, this.style = DO, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, TO.isMobile)() ? DO.touch : DO.desktop;
        const {
          half: MO,
          low: SO,
          high: HO
        } = DO.box;
        this.boxHalfExtents = [MO, (HO - SO) / 2, MO]
      }
      onAfterRender(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const MO = performance.now(),
          TO = 0 === this.lastMs ? 0 : Math.min(MO - this.lastMs, 250) / 1e3;
        this.lastMs = MO;
        const {
          half: SO,
          low: HO,
          high: IO
        } = this.style.box, uO = Math.hypot(OO[0] - this.last[0], OO[1] - this.last[1], OO[2] - this.last[2]) > SO;
        if (this.last[0] = OO[0], this.last[1] = OO[1], this.last[2] = OO[2], uO && this.dispose(), (uO || MO >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = MO + 250, this.roofed = this.hasRoof(OO)), !this.api.particlesEnabled()) return void this.dispose();
        const kO = this.tier.perS * DO;
        if (this.roofed || kO <= 0) return void(this.budget = 0);
        const aO = this.at;
        let QO;
        aO[0] = OO[0], aO[1] = OO[1] + (HO + IO) / 2, aO[2] = OO[2], this.system ? (this.budget = Math.min(this.budget + kO * TO, kO / 4), QO = Math.floor(this.budget), this.budget -= QO) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: aO,
          half: this.boxHalfExtents
        }), QO = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), QO > 0 && (this.system.moveTo(aO, this.boxHalfExtents), this.system.emit(QO))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var OO;
        null === (OO = this.system) || void 0 === OO || OO.dispose(), this.system = null
      }
      hasRoof(OO) {
        let [DO, MO, TO] = OO;
        const SO = Math.floor(DO),
          HO = Math.floor(TO);
        let IO = 0;
        for (let uO = Math.floor(MO) + 1; uO <= Math.floor(MO) + this.style.box.high; uO++)
          if (IO = this.api.isSolidToPlayerBlockId(this.api.getBlockId(SO, uO, HO)) ? IO + 1 : 0, IO >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66937: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO,
      f: () => kO
    });
    var TO = MO(3911),
      SO = MO(66430);

    function HO(OO, DO, MO, TO) {
      let [SO, HO, IO] = OO;
      return [{
        timeFraction: 0,
        minColor: [SO, HO, IO, 0]
      }, {
        timeFraction: MO,
        minColor: [SO, HO, IO, DO]
      }, {
        timeFraction: TO,
        minColor: [SO, HO, IO, DO]
      }, {
        timeFraction: 1,
        minColor: [SO, HO, IO, 0]
      }]
    }
    const IO = [8, 12],
      uO = .3,
      kO = {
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
          minLifeTime: IO[0] / SO.c,
          maxLifeTime: IO[1] / SO.c,
          minEmitPower: 1.1 * SO.c * .8,
          maxEmitPower: 1.1 * SO.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [uO, -1, uO],
          colorGradients: HO([245, 250, 255], .9, .12, .85),
          blendMode: TO.h.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      aO = [.9, 1.2],
      QO = [.04, .1],
      LO = {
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
          minLifeTime: aO[0] / SO.c,
          maxLifeTime: aO[1] / SO.c,
          minEmitPower: 14 * SO.c * .9,
          maxEmitPower: 14 * SO.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [QO[0], -1, QO[0]],
          dir2: [QO[1], -1, QO[1]],
          colorGradients: HO([190, 210, 235], .6, .08, .9),
          blendMode: TO.h.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66611: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => HO
    });
    const TO = new WeakMap;

    function SO(OO) {
      let DO = TO.get(OO);
      return DO || (DO = {
        hidden: OO.hidden,
        x: NaN,
        y: NaN
      }, TO.set(OO, DO)), DO
    }

    function HO(OO, DO) {
      const MO = SO(OO);
      MO.hidden !== DO && (MO.hidden = DO, OO.hidden = DO)
    }

    function IO(OO, DO, MO) {
      const TO = SO(OO);
      TO.x === DO && TO.y === MO || (TO.x = DO, TO.y = MO, OO.style.translate = `${DO}vw ${MO}vh`)
    }
  },
  45611: (OO, DO, MO) => {
    function TO(OO) {
      return void 0 !== OO && null !== OO && OO > 0 ? OO : void 0
    }

    function SO(OO, DO) {
      var MO, SO;
      const HO = OO.msPerRound,
        IO = TO(DO.fireRate),
        uO = void 0 === IO ? void 0 : 60 / IO * 1e3,
        kO = null !== uO && void 0 !== uO ? uO : HO,
        aO = TO(DO.fireRateWithHeldTouch),
        QO = void 0 === aO ? kO : 60 / aO * 1e3,
        LO = TO(DO.cadenceMs),
        gO = null !== (MO = null !== (SO = null !== LO && void 0 !== LO ? LO : uO) && void 0 !== SO ? SO : OO.cadenceMs) && void 0 !== MO ? MO : HO,
        zO = void 0 !== (EO = DO.equipDelay) && null !== EO && EO >= 0 ? EO : void 0;
      var EO;
      const PO = DO => null !== zO && void 0 !== zO ? zO : DO || void 0 !== LO ? void 0 : OO.equipDelay;
      return {
        mouseMs: kO,
        touchMs: QO,
        cadenceMs: gO,
        mouseEquipDelay: PO(void 0 !== IO),
        touchEquipDelay: PO(void 0 !== IO || void 0 !== aO)
      }
    }

    function HO(OO, DO) {
      return DO ? OO.touchMs : OO.mouseMs
    }
    MO.d(DO, {
      d: () => kO,
      h: () => uO,
      j: () => aO,
      k: () => IO,
      o: () => QO,
      q: () => LO,
      s: () => HO,
      u: () => SO
    });
    const IO = 1e3 / MO(861).g.clientTicksPerSecond / 2,
      uO = 70,
      kO = 50,
      aO = 1.2;
    class QO {
      constructor(OO) {
        this.catchUpMs = OO, this.next = 0, this.restart = !0
      }
      arm(OO) {
        this.next = OO, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(OO) {
        return function(OO, DO) {
          return DO > OO - IO
        }(this.next, OO)
      }
      fired(OO, DO, MO) {
        const TO = this.restart ? OO : function(OO, DO, MO, TO, SO) {
          return !SO || DO - OO > Math.max(MO, TO) ? Math.max(OO, DO) : Math.max(OO, DO - (TO - IO))
        }(this.next, OO, DO, this.catchUpMs, MO);
        return this.follow(TO, DO), TO
      }
      follow(OO, DO) {
        this.next = OO + DO, this.restart = !1
      }
    }

    function LO(OO, DO, MO) {
      const TO = MO - .9 * OO.cadenceMs,
        SO = DO ? OO.touchEquipDelay : OO.mouseEquipDelay;
      return {
        firstShotDue: void 0 === SO ? TO + HO(OO, DO) + IO : MO + Math.max(SO, IO),
        soundLastRoundFired: TO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);