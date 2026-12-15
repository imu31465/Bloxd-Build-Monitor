export const id = 35;
export const ids = [35];
export const modules = {
  38368: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO
    });
    var kO = EO(58);

    function LO(OO, yO) {
      (0, kO.useLayoutEffect)((() => {
        if (!yO) return;
        const EO = document.documentElement.classList;
        return EO.add(OO), () => {
          EO.remove(OO)
        }
      }), [OO, yO])
    }
  },
  65554: (OO, yO, EO) => {
    function kO(OO, yO, EO) {
      var kO;
      const {
        width: LO,
        height: zO
      } = EO, nO = null !== (kO = OO.text) && void 0 !== kO ? kO : OO, dO = (nO.x / 100 - .5) * LO, BO = (nO.y / 100 - .5) * zO, HO = LO / 2 - yO.x;
      if (null !== OO.text && Math.abs(dO) <= HO && BO >= yO.top - zO / 2 && BO <= zO / 2 - yO.bottom) return {
        x: nO.x,
        y: nO.y
      };
      const QO = Math.min(0 === dO ? 1 / 0 : HO / Math.abs(dO), BO > 0 ? (zO / 2 - yO.bottom) / BO : BO < 0 ? (yO.top - zO / 2) / BO : 1 / 0);
      return !Number.isFinite(QO) || QO < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + dO * QO / LO * 100,
        y: 50 + BO * QO / zO * 100
      }
    }
    EO.d(yO, {
      c: () => kO
    })
  },
  65224: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    const kO = 1e3;

    function LO(OO, yO) {
      const EO = performance.now() + OO;
      return 0 !== yO && Math.abs(EO - yO) < kO ? yO : EO
    }
  },
  65885: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => ry
    });
    let kO = function(OO) {
      return OO[OO.Info = 0] = "Info", OO[OO.Own = 1] = "Own", OO[OO.Present = 2] = "Present", OO[OO.Urgent = 3] = "Urgent", OO
    }({});
    const LO = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      zO = 2.5,
      nO = 1500,
      dO = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var BO = EO(58),
      HO = EO(4114),
      QO = EO(65646),
      hO = EO(65648),
      VO = EO(1230),
      tO = EO.n(VO),
      gO = EO(41363),
      wO = EO(1358),
      bO = EO(38415),
      DO = EO(1759),
      UO = EO(38368),
      RO = EO(41397),
      KO = EO(24),
      cO = EO(32),
      FO = EO(65224);
    const fO = 180,
      GO = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function ZO(OO, yO, EO) {
      const [, , ...kO] = OO;
      return [yO, EO, ...kO]
    }

    function vO(OO, yO, EO) {
      const kO = JSON.stringify(yO.wire[1]),
        LO = OO.waiting.filter((OO => JSON.stringify(OO.wire[1]) !== kO)),
        zO = yO.wire[5],
        nO = LO.findIndex((OO => OO.wire[5] < zO)),
        dO = -1 === nO ? [...LO, yO] : [...LO.slice(0, nO), yO, ...LO.slice(nO)];
      if (dO.length > 4) {
        const OO = dO[dO.length - 1].wire[5];
        dO.splice(dO.findIndex((yO => yO.wire[5] === OO)), 1)
      }
      const {
        plate: BO
      } = OO, HO = null !== BO && BO.until > EO ? {
        ...BO,
        until: Math.max(EO, Math.min(BO.until, OO.plateShownAt + 1800))
      } : BO;
      return {
        ...OO,
        plate: HO,
        waiting: dO
      }
    }

    function JO(OO, yO) {
      let EO = OO;
      if (EO.big && yO >= EO.big.until + fO && (EO = {
          ...EO,
          big: null
        }), EO.plate && yO < EO.plate.until + fO) return EO;
      const kO = EO.waiting.filter((OO => yO - OO.at < 8e3));
      if (0 === kO.length) return null === EO.plate && 0 === EO.waiting.length ? EO : {
        ...EO,
        plate: null,
        waiting: []
      };
      const [LO, ...zO] = kO, nO = zO.length > 0 ? Math.min(LO.wire[3], 1800) : LO.wire[3];
      return {
        ...EO,
        plate: {
          ...LO,
          until: yO + nO
        },
        plateShownAt: yO,
        waiting: zO
      }
    }
    const pO = "fortsRoundChanged",
      mO = "fortsSelfChanged",
      jO = "fortsToastChanged",
      sO = "fortsMarkersChanged",
      oO = "fortsRoundEndChanged",
      iO = "fortsFrozenByChanged",
      lO = "fortsItemChanged",
      TO = "fortsBoardChanged",
      uO = "fortsIntroChanged",
      qO = ["", !1, 0, 0, [], null],
      xO = "snowballFortsHintsSeen";

    function NO() {
      var OO;
      return null !== (OO = cO.i.getItem(xO)) && void 0 !== OO ? OO : []
    }

    function IO(OO) {
      var yO;
      const EO = OO[1][0];
      return null !== (yO = LO.find((OO => OO === EO))) && void 0 !== yO ? yO : null
    }
    class YO {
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
        }, this.toasts = GO, this.intro = {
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
        const yO = "round" === OO[0] && "starting" !== OO[5] ? (0, FO.d)(OO[4], this.round.endsAt) : 0;
        this.round = {
          wire: OO,
          endsAt: yO,
          move: this.lineMove(OO)
        }, "round" === OO[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === OO[0] && this.receiveBoard(qO), KO.l.Bh(pO, this.round, !0)
      }
      lineMove(OO) {
        const yO = this.round.wire;
        if ("round" !== OO[0] || "starting" === OO[5]) return null;
        if ("round" !== yO[0] || "starting" === yO[5] || yO[2] === OO[2]) return this.round.move;
        const EO = OO[2] - yO[2],
          kO = EO > 0 ? "Ice" : "Snow",
          LO = Math.abs(EO),
          zO = performance.now(),
          nO = this.round.move,
          dO = (null === nO || void 0 === nO ? void 0 : nO.gainer) === kO && zO - this.moveAt < 100;
        return this.moveAt = zO, {
          gainer: kO,
          rows: dO ? nO.rows + LO : LO,
          key: ++this.moveKey
        }
      }
      receiveSelf(OO) {
        let [, , yO, EO, kO] = OO;
        const LO = performance.now(),
          zO = this.self.frozenEndsAt > LO;
        this.self = {
          frozenEndsAt: yO > 0 ? LO + yO : 0,
          frozenMs: yO > 0 ? zO ? this.self.frozenMs : yO : 1,
          thawing: EO,
          protectedEndsAt: kO > 0 ? LO + kO : 0
        }, KO.l.Bh(mO, this.self, !0)
      }
      receiveToast(OO) {
        const yO = this.unseenOnly(OO);
        yO && this.setToasts(function(OO, yO, EO, LO) {
          const zO = {
            wire: yO,
            key: EO,
            at: LO,
            until: LO + yO[3]
          };
          if ("big" === yO[0]) {
            if (yO[5] === kO.Urgent || LO - OO.lastBigAt >= 15e3) {
              const {
                big: yO
              } = OO;
              return JO({
                ...null !== yO && yO.until - LO > yO.wire[3] / 2 && yO.wire[5] !== kO.Urgent ? vO(OO, {
                  ...yO,
                  at: LO,
                  wire: ZO(yO.wire, "plate", yO.wire[1])
                }, LO) : OO,
                big: zO,
                lastBigAt: LO
              }, LO)
            }
            return JO(vO(OO, {
              ...zO,
              wire: ZO(yO, "plate", yO[1])
            }, LO), LO)
          }
          return JO(vO(OO, zO, LO), LO)
        }(this.toasts, yO, ++this.toastKey, performance.now()))
      }
      receiveIntro(OO) {
        let [yO, EO, kO, LO] = OO;
        this.intro = {
          map: yO,
          isNew: EO,
          modifier: kO,
          key: this.intro.key + 1,
          until: performance.now() + LO
        }, KO.l.Bh(uO, this.intro, !0)
      }
      receiveMarkers(OO) {
        this.markers = OO, this.markersAt = performance.now(), KO.l.Bh(sO, this.markers, !0)
      }
      receiveRoundEnd(OO) {
        const yO = "roundEnd" === OO[0] ? performance.now() + OO[6] : 0;
        this.roundEnd = {
          wire: OO,
          key: this.roundEnd.key + 1,
          closesAt: yO
        }, KO.l.Bh(oO, this.roundEnd, !0)
      }
      receiveItem(OO) {
        let [yO, EO, kO, LO] = OO;
        this.item = {
          item: yO,
          charges: EO,
          endsAt: performance.now() + kO,
          ms: Math.max(1, LO)
        }, KO.l.Bh(lO, this.item, !0)
      }
      receiveBoard(OO) {
        this.board = {
          wire: OO,
          startsAt: (0, FO.d)(OO[2], this.board.startsAt)
        }, KO.l.Bh(TO, this.board, !0)
      }
      receiveFrozenBy(OO) {
        this.frozenBy = OO, KO.l.Bh(iO, this.frozenBy, !0)
      }
      unseenOnly(OO) {
        const yO = IO(OO);
        return yO && NO().includes(yO) ? "warmGot" === yO ? ZO(OO, OO[0], ["warmReady"]) : null : OO
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(OO) {
        var yO;
        window.clearTimeout(this.toastTimer);
        const {
          plate: EO
        } = OO;
        EO && EO.key !== (null === (yO = this.toasts.plate) || void 0 === yO ? void 0 : yO.key) && function(OO) {
          const yO = IO(OO),
            EO = NO();
          yO && !EO.includes(yO) && cO.i.setItem(xO, [...EO, yO])
        }(EO.wire), OO !== this.toasts && (this.toasts = OO, KO.l.Bh(jO, this.toasts, !0));
        const kO = function(OO) {
          const yO = [OO.big, OO.plate].filter((OO => null !== OO)).map((OO => OO.until + fO));
          return yO.length > 0 ? Math.min(...yO) : null
        }(OO);
        null !== kO && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(JO(this.toasts, performance.now()))
        }), Math.max(0, kO - performance.now())))
      }
    }
    const XO = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      aO = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      CO = {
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
      PO = {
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
      rO = {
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
      WO = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      AO = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function eO(OO) {
      return OO.length > 12 ? `${OO.slice(0,12)}\u2026` : OO
    }
    var SO = EO(1265);

    function MO(OO) {
      let {
        className: yO
      } = OO;
      return (0, SO.jsx)("svg", {
        className: yO,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, SO.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((OO => (0, SO.jsxs)("g", {
            transform: `rotate(${OO})`,
            children: [(0, SO.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, SO.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, SO.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, OO)))
        })
      })
    }

    function Oy(OO) {
      let {
        className: yO
      } = OO;
      return (0, SO.jsxs)("svg", {
        className: yO,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, SO.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, SO.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, SO.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, SO.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, SO.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, SO.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, SO.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function yy(OO) {
      let {
        className: yO
      } = OO;
      return (0, SO.jsxs)("svg", {
        className: yO,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, SO.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, SO.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, SO.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, SO.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Ey(OO) {
      let {
        className: yO
      } = OO;
      return (0, SO.jsx)("svg", {
        className: yO,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, SO.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const ky = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Ly = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      zy = (0, BO.memo)((function(OO) {
        let {
          store: yO
        } = OO;
        const {
          t: EO
        } = (0, wO.B)(), kO = (0, DO.k)(oO, yO.roundEnd), LO = Math.max(0, Math.ceil((0, RO.h)(kO.closesAt))), {
          wire: zO
        } = kO, nO = "roundEnd" === zO[0];
        if ((0, UO.e)("FortsStateRoundOver", nO), !nO) return null;
        const [, dO, BO, HO, QO, hO, , VO, gO, bO] = zO, KO = function(OO, yO) {
          let [, , EO, kO, LO, , , , , , zO] = yO;
          if (!EO) return "suddenDeathTime" === zO ? OO("snowballFortsHud:decidedLevel") : "";
          const nO = OO(XO[EO]),
            dO = OO(XO["Ice" === EO ? "Snow" : "Ice"]),
            BO = "Ice" === EO ? kO : LO - kO;
          switch (zO) {
            case "fort":
              return OO("snowballFortsHud:decidedFort", {
                team: nO,
                loser: dO
              });
            case "ground":
              return OO("snowballFortsHud:decidedGround", {
                team: nO,
                won: BO,
                lost: LO - BO
              });
            case "suddenDeath":
              return OO("snowballFortsHud:decidedSuddenDeath", {
                team: nO
              });
            case "suddenDeathTime":
              return OO("snowballFortsHud:decidedSuddenDeathTime", {
                team: nO
              });
            case "teamLeft":
              return OO("snowballFortsHud:decidedTeamLeft", {
                team: nO,
                loser: dO
              });
            default:
              return OO("snowballFortsHud:teamWins", {
                team: nO
              })
          }
        }(EO, zO);
        return (0, SO.jsxs)("div", {
          className: tO()("FortsRoundEnd", `Result-${dO}`, BO && `Winner-${BO}`),
          children: [(0, SO.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, SO.jsx)("div", {
              className: "FortsRibbon",
              children: (0, SO.jsx)("span", {
                children: EO(ky[dO])
              })
            })
          }), KO && (0, SO.jsx)("div", {
            className: "FortsRoundEndSub",
            children: KO
          }), (0, SO.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, SO.jsx)(MO, {
              className: "FortsRoundEndCrest Ice"
            }), (0, SO.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, SO.jsx)("i", {
                style: {
                  width: HO / QO * 100 + "%"
                }
              }), (0, SO.jsx)("b", {
                style: {
                  left: HO / QO * 100 + "%"
                }
              })]
            }), (0, SO.jsx)(Oy, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, SO.jsx)("div", {
            className: "FortsRoundEndYou",
            children: EO("snowballFortsHud:youStats", {
              freezes: gO,
              thaws: bO
            })
          }), hO.length > 0 && (0, SO.jsx)("div", {
            className: "FortsAwards",
            children: hO.map((OO => {
              let [yO, kO, LO, zO] = OO;
              return (0, SO.jsxs)("div", {
                className: tO()("FortsAward", `Team-${zO}`),
                children: [(0, SO.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: EO(Ly[yO].title)
                }), (0, SO.jsx)("div", {
                  className: tO()("FortsAwardName", {
                    Long: kO.length > 14
                  }),
                  children: kO
                }), (0, SO.jsx)("div", {
                  className: "FortsAwardValue",
                  children: EO(Ly[yO].count, {
                    count: LO
                  })
                })]
              }, yO)
            }))
          }), (0, SO.jsxs)("div", {
            className: "FortsNextRound",
            children: [EO("snowballFortsHud:toLobby", {
              seconds: LO
            }), VO && (0, SO.jsx)("b", {
              children: EO("snowballFortsHud:nextMap", {
                map: VO
              })
            })]
          })]
        }, kO.key)
      }));
    var ny = EO(21),
      dy = EO(1693);
    const By = {
      gift: {
        Icon: yy,
        fill: "Gold"
      },
      crate: {
        Icon: function(OO) {
          let {
            className: yO
          } = OO;
          return (0, SO.jsxs)("svg", {
            className: yO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, SO.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, SO.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, SO.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, SO.jsx)("rect", {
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
            className: yO
          } = OO;
          return (0, SO.jsxs)("svg", {
            className: yO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, SO.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, SO.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, SO.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, SO.jsx)("path", {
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
            className: yO
          } = OO;
          return (0, SO.jsxs)("svg", {
            className: yO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, SO.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, SO.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, SO.jsx)("path", {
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
            className: yO
          } = OO;
          return (0, SO.jsxs)("svg", {
            className: yO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, SO.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, SO.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, SO.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, SO.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, SO.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, SO.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, SO.jsx)("circle", {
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
            className: yO
          } = OO;
          return (0, SO.jsxs)("svg", {
            className: yO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, SO.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, SO.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, SO.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, SO.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, SO.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, SO.jsx)("circle", {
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
            className: yO
          } = OO;
          return (0, SO.jsxs)("svg", {
            className: yO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, SO.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, SO.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: MO,
        fill: "Ice"
      },
      snowman: {
        Icon: Oy,
        fill: "Ice"
      },
      star: {
        Icon: Ey,
        fill: "Pine"
      },
      wall: {
        Icon: function(OO) {
          let {
            className: yO
          } = OO;
          return (0, SO.jsxs)("svg", {
            className: yO,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, SO.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, SO.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Hy(OO) {
      let {
        icon: yO,
        className: EO
      } = OO;
      if (!yO || !(yO in By)) return null;
      const {
        Icon: kO,
        fill: LO
      } = By[yO];
      return (0, SO.jsx)("div", {
        className: `FortsBadge Fill-${LO}${EO?` ${EO}`:""}`,
        children: (0, SO.jsx)(kO, {})
      })
    }
    const Qy = "snowballFortsIntroShown";

    function hy(OO) {
      var yO;
      const EO = (0, DO.k)(uO, OO.intro),
        [kO, LO] = (0, BO.useState)(null);
      (0, BO.useEffect)((() => {
        var OO;
        const yO = performance.now();
        if (EO.until <= yO) return;
        const kO = null !== (OO = cO.i.getItem(Qy)) && void 0 !== OO ? OO : 0;
        cO.i.setItem(Qy, kO + 1);
        const zO = kO < 3;
        LO({
          view: EO,
          card: zO,
          until: zO ? yO + 11e3 : EO.until,
          closableAt: yO + 1e3
        })
      }), [EO]);
      return {
        shown: function(OO) {
          const [, yO] = (0, BO.useState)(0);
          return (0, BO.useEffect)((() => {
            const EO = OO - performance.now();
            if (EO <= 0) return;
            const kO = window.setTimeout((() => {
              yO((OO => OO + 1))
            }), EO);
            return () => {
              window.clearTimeout(kO)
            }
          }), [OO]), OO > performance.now()
        }(null !== (yO = null === kO || void 0 === kO ? void 0 : kO.until) && void 0 !== yO ? yO : 0) ? kO : null,
        close: (0, BO.useCallback)((() => {
          LO(null)
        }), [])
      }
    }

    function Vy(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO
      } = (0, wO.B)();
      return (0, SO.jsxs)(SO.Fragment, {
        children: [yO.map, yO.isNew && (0, SO.jsx)("span", {
          className: "FortsNewMap",
          children: EO("clientGameLobby:new")
        }), yO.modifier && `${yO.map?" \xb7 ":""}${EO(CO[yO.modifier].name)}`]
      })
    }

    function ty(OO) {
      var yO, EO;
      let {
        shown: kO,
        team: LO,
        close: zO
      } = OO;
      const {
        t: nO
      } = (0, wO.B)(), {
        isTouchScreen: dO
      } = (0, ny.r)(["isTouchScreen"]), HO = (0, dy.x)(), [QO, hO] = (0, BO.useState)(null), {
        top: VO
      } = (0, bO.F)(QO), gO = null !== (yO = null === kO || void 0 === kO ? void 0 : kO.card) && void 0 !== yO && yO;
      (0, UO.e)("FortsStateIntro", gO);
      const DO = null !== (EO = null === kO || void 0 === kO ? void 0 : kO.closableAt) && void 0 !== EO ? EO : 0;
      if ((0, BO.useEffect)((() => {
          if (!gO) return;
          const OO = () => {
            performance.now() >= DO && zO()
          };
          return window.addEventListener("pointerdown", OO, !0), () => {
            window.removeEventListener("pointerdown", OO, !0)
          }
        }), [gO, DO, zO]), !gO || !kO) return null;
      const RO = Boolean(kO.view.map || kO.view.modifier);
      return (0, SO.jsxs)("div", {
        ref: hO,
        className: tO()("FortsIntro", `Team-${LO}`),
        style: null === VO ? void 0 : {
          top: `max(${VO}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [RO && (0, SO.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, SO.jsx)(Vy, {
            view: kO.view
          })
        }), (0, SO.jsx)("div", {
          className: "FortsIntroLead",
          children: nO("snowballFortsHud:youreOn")
        }), (0, SO.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === LO ? (0, SO.jsx)(MO, {
            className: "FortsIntroCrest"
          }) : (0, SO.jsx)(Oy, {
            className: "FortsIntroCrest"
          }), nO(XO[LO])]
        }), (0, SO.jsx)("div", {
          className: "FortsIntroGoal",
          children: nO("snowballFortsHud:introGoal")
        }), (0, SO.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, SO.jsx)(wy, {
            icon: "snowflake",
            text: nO("snowballFortsHud:stepThrow")
          }), (0, SO.jsx)(wy, {
            icon: "wall",
            text: nO("snowballFortsHud:stepBuild")
          }), (0, SO.jsx)(wy, {
            icon: "snowman",
            text: nO("snowballFortsHud:stepThaw")
          })]
        }), !HO && (0, SO.jsx)("div", {
          className: "FortsIntroClose",
          children: nO(dO ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, kO.view.key)
    }

    function gy(OO) {
      let {
        shown: yO,
        team: EO
      } = OO;
      const {
        t: kO
      } = (0, wO.B)();
      if (!yO || yO.card) return null;
      const LO = Boolean(yO.view.map || yO.view.modifier);
      return (0, SO.jsxs)("div", {
        className: tO()("FortsTeamChip", `Team-${EO}`),
        children: ["Ice" === EO ? (0, SO.jsx)(MO, {
          className: "FortsTeamChipCrest"
        }) : (0, SO.jsx)(Oy, {
          className: "FortsTeamChipCrest"
        }), (0, SO.jsx)("b", {
          children: kO(XO[EO])
        }), LO && (0, SO.jsx)("span", {
          children: (0, SO.jsx)(Vy, {
            view: yO.view
          })
        })]
      }, yO.view.key)
    }

    function wy(OO) {
      let {
        icon: yO,
        text: EO
      } = OO;
      return (0, SO.jsxs)("div", {
        className: "FortsStep",
        children: [(0, SO.jsx)(Hy, {
          icon: yO,
          className: "FortsStepBadge"
        }), (0, SO.jsx)("span", {
          children: EO
        })]
      })
    }
    var by = EO(65227),
      Dy = EO(65234);

    function Uy(OO) {
      let {
        store: yO,
        roundOver: EO
      } = OO;
      const {
        t: kO
      } = (0, wO.B)(), {
        wire: LO,
        startsAt: zO
      } = (0, DO.k)(TO, yO.board), [nO, dO, , BO, , HO] = LO, QO = BO > 0;
      return !nO || EO && !QO ? null : (0, SO.jsx)(by.b, {
        status: (0, SO.jsx)(Dy.j, {
          waiting: QO,
          waitingFor: BO,
          startsAt: zO,
          lead: (0, SO.jsxs)(SO.Fragment, {
            children: [nO, dO && (0, SO.jsx)("span", {
              className: "FortsNewMap",
              children: kO("clientGameLobby:new")
            })]
          }),
          children: HO ? (0, SO.jsx)(Ky, {
            prize: HO
          }) : void 0
        }),
        cards: null
      })
    }

    function Ry(OO) {
      let {
        store: yO
      } = OO;
      const {
        t: EO
      } = (0, wO.B)(), kO = (0, DO.k)(TO, yO.board).wire[4];
      return 0 === kO.length ? null : (0, SO.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, SO.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, SO.jsx)(Ey, {
            className: "FortsStarBoardIcon"
          }), EO("snowballFortsHud:starBoard")]
        }), kO.map(((OO, yO) => {
          let [EO, kO] = OO;
          return (0, SO.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, SO.jsx)("b", {
              children: yO + 1
            }), (0, SO.jsx)("span", {
              children: EO
            }), (0, SO.jsxs)("em", {
              children: ["\u2b50 ", kO]
            })]
          }, EO)
        })), (0, SO.jsx)("div", {
          className: "FortsStarBoardHint",
          children: EO("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function Ky(OO) {
      let {
        prize: [yO, EO]
      } = OO;
      const {
        t: kO
      } = (0, wO.B)();
      return yO >= EO ? (0, SO.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, SO.jsx)(yy, {
          className: "FortsPrizeIcon"
        }), kO("snowballFortsHud:prizeEarned")]
      }) : (0, SO.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, SO.jsx)(yy, {
          className: "FortsPrizeIcon"
        }), (0, SO.jsx)("span", {
          children: kO("snowballFortsHud:prizeGoal", {
            target: EO
          })
        }), (0, SO.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, SO.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, SO.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: yO / EO * 100 + "%"
              }
            })
          }), (0, SO.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [yO, "/", EO]
          })]
        })]
      })
    }
    const cy = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function Fy(OO) {
      let {
        store: yO
      } = OO;
      const {
        t: EO
      } = (0, wO.B)(), kO = (0, DO.k)(lO, yO.item), LO = (0, RO.h)(kO.endsAt);
      if (!kO.item || LO <= 0) return null;
      const zO = dO[kO.item];
      return (0, SO.jsxs)("div", {
        className: tO()("FortsItemChip", `Item-${kO.item}`),
        children: [(0, SO.jsx)(Hy, {
          icon: kO.item,
          className: "FortsItemBadge"
        }), (0, SO.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, SO.jsxs)("div", {
            className: "FortsItemName",
            children: [EO(aO[kO.item]), zO > 0 && (0, SO.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: zO
              }, ((OO, yO) => (0, SO.jsx)("i", {
                className: tO()({
                  Spent: yO >= kO.charges
                })
              }, yO)))
            })]
          }), (0, SO.jsx)("div", {
            className: "FortsItemHint",
            children: EO(cy[kO.item])
          }), (0, SO.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, SO.jsx)("i", {
              style: {
                animationDuration: `${kO.ms}ms`,
                animationDelay: `${Math.round(1e3*LO-kO.ms)}ms`
              }
            })
          })]
        })]
      }, `${kO.item}${kO.endsAt}`)
    }
    const fy = (0, BO.forwardRef)((function(OO, yO) {
        let {
          item: EO
        } = OO;
        const {
          t: kO
        } = (0, wO.B)(), {
          Icon: LO,
          fill: zO
        } = By[EO && EO in By ? EO : "crate"];
        return (0, SO.jsxs)("div", {
          ref: yO,
          className: "FortsMarker Kind-crate",
          children: [(0, SO.jsx)("div", {
            className: `FortsCrateBadge Fill-${zO}`,
            children: (0, SO.jsx)(LO, {
              className: "FortsMarkerIcon"
            })
          }), (0, SO.jsx)("span", {
            children: kO(EO && EO in aO ? aO[EO] : "snowballFortsHud:grab")
          })]
        })
      })),
      Gy = "--fortsTopBarBottom",
      Zy = 2 * Math.PI * 15;

    function vy(OO) {
      let {
        store: yO,
        reticle: EO,
        markers: kO
      } = OO;
      const LO = (0, DO.k)(pO, yO.round),
        zO = (0, DO.k)(mO, yO.self),
        nO = (0, DO.k)(jO, yO.toasts),
        dO = (0, DO.k)(sO, yO.markers),
        BO = (0, DO.k)(iO, yO.frozenBy),
        HO = "roundEnd" === (0, DO.k)(oO, yO.roundEnd).wire[0],
        QO = "round" === LO.wire[0] ? LO.wire[1] : null,
        hO = hy(yO);
      return (0, SO.jsxs)(SO.Fragment, {
        children: [(0, SO.jsx)(oy, {
          wire: dO,
          markers: kO
        }), (0, SO.jsx)(sy, {
          self: zO,
          frozenByName: BO[0],
          markers: kO
        }), (0, SO.jsx)(jy, {
          reticle: EO
        }), QO && (0, SO.jsx)(ty, {
          shown: hO.shown,
          team: QO,
          close: hO.close
        }), (0, SO.jsx)(zy, {
          store: yO
        }), (0, SO.jsx)(iy, {
          toast: nO.big,
          className: "FortsBig"
        }), !HO && (0, SO.jsx)(Jy, {
          round: LO,
          markers: kO,
          intro: hO.shown
        }), !QO && (0, SO.jsx)(Uy, {
          store: yO,
          roundOver: HO
        }), !QO && !HO && (0, SO.jsx)(Ry, {
          store: yO
        }), (0, SO.jsxs)(gO.d, {
          children: [(0, SO.jsx)(Fy, {
            store: yO
          }), (0, SO.jsx)(iy, {
            toast: nO.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Jy = (0, BO.memo)((function(OO) {
      let {
        round: yO,
        markers: EO,
        intro: kO
      } = OO;
      const {
        t: LO
      } = (0, wO.B)(), [zO, nO] = (0, BO.useState)(null), {
        top: dO
      } = (0, bO.F)(zO), HO = "round" === yO.wire[0] ? yO.wire[5] : null;
      if ((0, BO.useLayoutEffect)((() => {
          if (!zO) return;
          const OO = zO.querySelector(".FortsClock"),
            yO = () => {
              var yO, kO;
              const LO = (null !== OO && void 0 !== OO ? OO : zO).getBoundingClientRect().bottom;
              EO.setTopBarBottom(LO), EO.refreshRootFont();
              const nO = null !== (yO = null === (kO = zO.offsetParent) || void 0 === kO ? void 0 : kO.getBoundingClientRect().top) && void 0 !== yO ? yO : 0;
              document.documentElement.style.setProperty(Gy, `${Math.ceil(LO-nO)}px`)
            };
          yO();
          const kO = new ResizeObserver(yO);
          return kO.observe(zO), null === OO || void 0 === OO || OO.addEventListener("transitionend", yO), OO && kO.observe(OO), () => {
            kO.disconnect(), null === OO || void 0 === OO || OO.removeEventListener("transitionend", yO), EO.setTopBarBottom(0), document.documentElement.style.removeProperty(Gy)
          }
        }), [zO, dO, HO, EO]), "round" !== yO.wire[0]) return null;
      const [, QO, hO, VO, , gO] = yO.wire, DO = hO / VO * 100;
      return (0, SO.jsxs)("div", {
        ref: nO,
        className: tO()("FortsTopBar", `You-${QO}`, `Phase-${gO}`),
        style: null === dO ? void 0 : {
          top: dO
        },
        children: [(0, SO.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, SO.jsx)(MO, {
            className: "FortsCrestIcon"
          }), (0, SO.jsx)("span", {
            children: LO("snowballFortsHud:ice")
          }), "Ice" === QO && (0, SO.jsx)("em", {
            children: LO("snowballFortsHud:you")
          })]
        }), (0, SO.jsx)(py, {
          team: "Ice",
          rows: hO,
          leading: 2 * hO > VO,
          move: yO.move
        }), (0, SO.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, SO.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${DO}%`
            }
          }), (0, SO.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${DO}%`
            }
          }, hO)]
        }), (0, SO.jsx)(py, {
          team: "Snow",
          rows: VO - hO,
          leading: 2 * hO < VO,
          move: yO.move
        }), (0, SO.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, SO.jsx)(Oy, {
            className: "FortsCrestIcon"
          }), (0, SO.jsx)("span", {
            children: LO("snowballFortsHud:snow")
          }), "Snow" === QO && (0, SO.jsx)("em", {
            children: LO("snowballFortsHud:you")
          })]
        }), (0, SO.jsx)(my, {
          round: yO
        }), (0, SO.jsx)(gy, {
          shown: kO,
          team: QO
        })]
      })
    }));

    function py(OO) {
      var yO, EO;
      let {
        team: kO,
        rows: LO,
        leading: zO,
        move: nO
      } = OO;
      const dO = (null === nO || void 0 === nO ? void 0 : nO.gainer) === kO ? nO : null,
        [HO, QO] = (0, BO.useState)(null !== (yO = null === dO || void 0 === dO ? void 0 : dO.key) && void 0 !== yO ? yO : 0),
        hO = null !== dO && dO.key !== HO;
      return (0, SO.jsxs)("div", {
        className: tO()("FortsRowsHeld", kO, {
          Leading: zO
        }),
        children: [(0, SO.jsx)("b", {
          className: tO()({
            Gained: hO
          }),
          children: LO
        }, `rows${null!==(EO=null===dO||void 0===dO?void 0:dO.key)&&void 0!==EO?EO:0}`), hO && (0, SO.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            QO(dO.key)
          },
          children: ["+", dO.rows]
        }, `gain${dO.key}`)]
      })
    }

    function my(OO) {
      let {
        round: yO
      } = OO;
      const {
        t: EO
      } = (0, wO.B)(), kO = Math.max(0, Math.ceil((0, RO.h)(yO.endsAt)));
      if ("round" !== yO.wire[0]) return null;
      const LO = yO.wire[5],
        zO = "starting" === LO ? Math.ceil(yO.wire[4] / 1e3) : kO,
        nO = "starting" !== LO && kO <= 10;
      return (0, SO.jsxs)("div", {
        className: tO()("FortsClock", {
          Urgent: nO
        }),
        children: ["blizzard" === LO && (0, SO.jsx)("span", {
          className: "FortsClockTag",
          children: EO("snowballFortsHud:blizzard")
        }), "suddenDeath" === LO && (0, SO.jsx)("span", {
          className: "FortsClockTag",
          children: EO("snowballFortsHud:suddenDeath")
        }), (0, SO.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(zO / 60), ":", String(zO % 60).padStart(2, "0")]
        }, nO ? zO : "time")]
      })
    }
    const jy = (0, BO.memo)((function(OO) {
      let {
        reticle: yO
      } = OO;
      return (0, SO.jsxs)("div", {
        className: "FortsReticle",
        ref: yO.bindElement,
        children: [(0, SO.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, SO.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, SO.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Zy
            }
          }), (0, SO.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, SO.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, SO.jsx)(MO, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function sy(OO) {
      let {
        self: yO,
        frozenByName: EO,
        markers: kO
      } = OO;
      const {
        t: LO
      } = (0, wO.B)(), zO = (0, RO.h)(yO.frozenEndsAt), nO = 0 !== yO.frozenEndsAt && zO > 0, dO = (0, RO.h)(yO.protectedEndsAt) > 0 && 0 !== yO.protectedEndsAt;
      return (0, UO.e)("FortsStateFrozen", nO), nO ? (0, SO.jsxs)("div", {
        className: tO()("FortsFrozen", {
          Thawing: yO.thawing
        }),
        children: [(0, SO.jsx)("div", {
          className: "FortsFrost"
        }), (0, SO.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, SO.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, SO.jsx)(MO, {
              className: "FortsFrozenIcon"
            }), LO("snowballFortsHud:frozen")]
          }), EO && (0, SO.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, SO.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: kO.bindArrow,
              children: "\u25b2"
            }), LO("snowballFortsHud:frozenBy", {
              name: eO(EO)
            })]
          }), (0, SO.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, SO.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, SO.jsx)("i", {
                style: {
                  animationDuration: `${yO.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*zO-yO.frozenMs)}ms`
                }
              }, yO.frozenEndsAt)
            }), (0, SO.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(zO)
            })]
          }), (0, SO.jsx)("div", {
            className: "FortsFrozenHint",
            children: yO.thawing ? LO("snowballFortsHud:thawing") : LO("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : dO ? (0, SO.jsx)("div", {
        className: "FortsSafe",
        children: LO("snowballFortsHud:safe")
      }) : null
    }
    const oy = (0, BO.memo)((function(OO) {
      let {
        wire: yO,
        markers: EO
      } = OO;
      const {
        t: kO
      } = (0, wO.B)();
      return (0, SO.jsxs)("div", {
        ref: EO.bindRoot,
        className: "FortsMarkers",
        children: [(0, SO.jsxs)("div", {
          ref: EO.bindThawBar,
          className: "FortsThawBar",
          children: [(0, SO.jsx)("span", {
            children: kO("snowballFortsHud:thawingFriend")
          }), (0, SO.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, SO.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, SO.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, SO.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: yO.map(((OO, yO) => {
            let [kO] = OO;
            return "frozenFriend" === kO ? (0, SO.jsxs)("g", {
              ref: EO.bindRing(yO),
              children: [(0, SO.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, SO.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${kO}${yO}`) : null
          }))
        }), yO.map(((OO, yO) => {
          let [LO, , , , , , zO] = OO;
          return "crate" === LO ? (0, SO.jsx)(fy, {
            ref: EO.bindMarker(yO),
            item: null !== zO && void 0 !== zO ? zO : ""
          }, `${LO}${yO}`) : "present" === LO ? (0, SO.jsxs)("div", {
            ref: EO.bindMarker(yO),
            className: "FortsMarker Kind-present",
            children: [(0, SO.jsx)(yy, {
              className: "FortsMarkerIcon"
            }), (0, SO.jsx)("span", {
              children: kO("snowballFortsHud:grab")
            })]
          }, `${LO}${yO}`) : (0, SO.jsxs)("div", {
            ref: EO.bindMarker(yO),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, SO.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, SO.jsx)(MO, {
                className: "FortsMarkerIcon"
              }), (0, SO.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, SO.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, SO.jsx)("span", {
              className: "FortsThawOut",
              children: kO("snowballFortsHud:thaw")
            }), (0, SO.jsx)("span", {
              className: "FortsThawBlocked",
              children: kO("snowballFortsHud:thawBlocked")
            }), (0, SO.jsxs)("span", {
              className: "FortsThawIn",
              children: [kO("snowballFortsHud:thawStay"), " ", (0, SO.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${LO}${yO}`)
        }))]
      })
    }));

    function iy(OO) {
      let {
        toast: yO,
        className: EO
      } = OO;
      const {
        t: kO
      } = (0, wO.B)(), LO = function(OO) {
        const [, yO] = (0, BO.useState)(0);
        (0, BO.useEffect)((() => {
          if (!OO) return;
          const EO = [OO.until, OO.until + fO].map((OO => window.setTimeout((() => {
            yO((OO => OO + 1))
          }), Math.max(0, OO - performance.now()))));
          return () => {
            for (const OO of EO) window.clearTimeout(OO)
          }
        }), [OO]);
        const EO = performance.now();
        if (!OO || EO >= OO.until + fO) return "hidden";
        return EO >= OO.until ? "leaving" : "shown"
      }(yO);
      if ("hidden" === LO || !yO) return null;
      const [, zO, nO, , dO] = yO.wire, {
        title: HO,
        detail: QO
      } = function(OO, yO) {
        switch (yO[0]) {
          case "countdown":
            return {
              title: String(yO[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: OO(PO[yO[1]].title), detail: OO("snowballFortsHud:toastMomentSoon", {
                seconds: yO[2]
              })
            };
          case "moment":
            return {
              title: OO(PO[yO[1]].title), detail: OO(PO[yO[1]].detail)
            };
          case "modifier": {
            const EO = CO[yO[1]];
            return {
              title: OO("snowballFortsHud:toastModifier", {
                name: OO(EO.name)
              }),
              detail: OO(EO.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: OO("streakLost" === yO[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: OO("snowballFortsHud:toastStreakEnded", {
                by: eO(yO[1]),
                name: eO(yO[2]),
                rows: yO[3]
              })
            };
          case "streakYou":
            return {
              title: OO("snowballFortsHud:toastStreakYou", {
                count: yO[1]
              }), detail: OO("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: yO[1] ? OO("snowballFortsHud:toastCrateFor", {
                team: OO(XO[yO[1]])
              }) : OO("snowballFortsHud:toastCrateDrop"), detail: OO(yO[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: OO("snowballFortsHud:toastAlreadyHaveItem", {
                item: OO(aO[yO[1]])
              }), detail: OO("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: OO(WO[yO[0]], {
                item: OO(aO[yO[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: OO("snowballFortsHud:toastEnemyHasItem", {
                name: eO(yO[1]),
                item: OO(aO[yO[2]])
              }), detail: OO("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === yO[1] ? OO("snowballFortsHud:toastMistletoeThawedOne") : OO("snowballFortsHud:toastMistletoeThawedMany", {
                count: yO[1]
              }), detail: OO("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return yO[2] ? {
              title: OO("snowballFortsHud:toastPresentForYou"),
              detail: OO("snowballFortsHud:toastPresentGrab", {
                rows: yO[3]
              })
            } : {
              title: OO("snowballFortsHud:toastPresentFor", {
                team: OO(XO[yO[1]])
              }),
              detail: OO("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: OO("snowballFortsHud:toastGotPresent"), detail: OO("snowballFortsHud:toastPresentMoves", {
                rows: yO[1]
              })
            };
          case "almostThere":
            return {
              title: OO("snowballFortsHud:toastAlmostThere"), detail: OO("snowballFortsHud:toastPushInto", {
                team: OO(XO[yO[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [EO, kO] = AO[yO[0]];
            return {
              title: OO(EO, {
                name: eO(yO[1])
              }),
              detail: OO(kO)
            }
          }
          default: {
            const [EO, kO] = rO[yO[0]];
            return {
              title: OO(EO),
              detail: kO ? OO(kO) : ""
            }
          }
        }
      }(kO, zO), hO = (0, SO.jsxs)("div", {
        className: tO()(EO, `Tone-${nO}`, {
          Leaving: "leaving" === LO,
          HasIcon: !!dO
        }),
        children: [(0, SO.jsx)(Hy, {
          icon: dO,
          className: `${EO}Badge`
        }), (0, SO.jsxs)("div", {
          className: `${EO}Text`,
          children: [(0, SO.jsx)("div", {
            className: `${EO}Title`,
            children: HO
          }), QO && (0, SO.jsx)("div", {
            className: `${EO}Detail`,
            children: QO
          })]
        })]
      }, yO.key);
      return "FortsPlate" === EO ? (0, SO.jsx)("div", {
        className: tO()("FortsPlateWrap", {
          Leaving: "leaving" === LO
        }),
        children: hO
      }, yO.key) : hO
    }
    var ly = EO(65316),
      Ty = EO(65554);
    const uy = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class qy {
      constructor(OO, yO, EO) {
        this.api = OO, this.localPlayerId = yO, this.store = EO, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = xy(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = OO => {
          this.bar = OO ? {
            root: OO,
            fill: OO.querySelector(".FortsThawBarFill"),
            seconds: OO.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = OO => {
          this.root = OO, this.shownSelfFrozen = !1
        }, this.bindArrow = OO => {
          this.arrow = OO, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.kR = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = xy()
        }, window.addEventListener("resize", this.kR)
      }
      bindMarker(OO) {
        let yO = this.refs.get(OO);
        return yO || (yO = yO => {
          this.shownFlags.delete(OO), this.shownEdgeDeg.delete(OO), yO ? this.markers.set(OO, {
            marker: yO,
            meter: yO.querySelector(".FortsThawMeterFill"),
            seconds: yO.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(OO)
        }, this.refs.set(OO, yO)), yO
      }
      bindRing(OO) {
        let yO = this.ringRefs.get(OO);
        return yO || (yO = yO => {
          yO ? this.rings.set(OO, {
            group: yO,
            paths: [...yO.querySelectorAll("path")]
          }) : this.rings.delete(OO)
        }, this.ringRefs.set(OO, yO)), yO
      }
      setTopBarBottom(OO) {
        this.topBarBottom = OO
      }
      refreshRootFont() {
        this.rootFontPx = xy()
      }
      frame(OO) {
        const yO = (50 - OO.screenBandPct.y) / 100 * this.viewport.height,
          EO = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + yO
          },
          kO = this.api.checkValid(this.localPlayerId) ? this.api.oR(this.localPlayerId) : null,
          LO = performance.now(),
          nO = this.store.self.frozenEndsAt > LO;
        this.root && nO !== this.shownSelfFrozen && (this.shownSelfFrozen = nO, this.root.classList.toggle("SelfFrozen", nO)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((OO => {
          let [yO] = OO;
          return "frozenFriend" === yO
        })).length));
        let dO = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const BO = (this.touch ? 3 : 2.5) * this.rootFontPx,
          HO = this.store.markers.map(((OO, yO) => yO)).sort(((OO, yO) => {
            var EO, kO;
            return (null !== (EO = uy[this.store.markers[OO][0]]) && void 0 !== EO ? EO : 9) - (null !== (kO = uy[this.store.markers[yO][0]]) && void 0 !== kO ? kO : 9)
          }));
        for (const QO of HO) {
          const [yO, HO, hO, VO, tO, gO] = this.store.markers[QO], wO = this.markers.get(QO);
          if (!wO) continue;
          this.target[0] = HO, this.target[1] = hO + 3.3, this.target[2] = VO;
          const bO = OO.projectWorldPosToViewport(this.target),
            DO = null !== bO && void 0 !== bO ? bO : OO.projectWorldPosToScreenPos(this.target),
            UO = (0, Ty.c)({
              x: DO.x,
              y: DO.y,
              text: bO
            }, EO, this.viewport),
            RO = !bO || UO.x !== DO.x || UO.y !== DO.y;
          if (RO && this.touch && UO.y > 55 && (UO.x = Math.min(UO.x, 78)), RO) {
            this.spreadOnEdge(UO);
            const OO = Math.round(180 * Math.atan2((UO.y - 50) / 100 * this.viewport.height, (UO.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(QO) !== OO && (this.shownEdgeDeg.set(QO, OO), wO.marker.style.setProperty("--edgeDeg", 5 * OO + "deg"))
          }
          RO || this.spreadOnScreen(UO);
          const KO = !RO && Math.hypot((UO.x - 50) / 100 * this.viewport.width, (UO.y - 50) / 100 * this.viewport.height) < BO;
          if (this.showFlags(QO, wO.marker, RO, KO), (0, ly.e)(wO.marker, Math.round(100 * UO.x) / 100, Math.round(100 * UO.y) / 100), "frozenFriend" === yO) {
            const yO = kO && !nO ? Math.hypot(kO[0] - HO, kO[2] - VO) : 1 / 0,
              EO = this.runThaw(QO, wO, yO <= zO, tO, gO, LO);
            yO <= zO && (dO = Math.max(dO, EO)), this.drawRing(QO, OO, HO, hO, VO, yO)
          }
        }
        this.showBar(dO), this.turnArrow(OO.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.kR), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(OO, yO, EO, kO, LO, zO) {
        let dO = this.thaw.get(OO);
        dO || (dO = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(OO, dO)), EO && !dO.inRange && (dO.enteredAt = zO);
        let BO = 0;
        var HO;
        (LO && (BO = kO + (zO - this.store.markersAt) / nO * 100), EO && (BO = Math.max(BO, (zO - dO.enteredAt) / nO * 100)), BO = EO || LO ? Math.min(100, Math.max(BO, dO.shownPct)) : 0, EO !== dO.inRange && (dO.inRange = EO, yO.marker.classList.toggle("InRange", EO)), Math.round(BO) !== Math.round(dO.shownPct)) && (null === (HO = yO.meter) || void 0 === HO || HO.style.setProperty("stroke-dashoffset", String(100 - Math.round(BO))));
        dO.shownPct = BO;
        const QO = Ny(BO);
        return yO.seconds && QO !== dO.seconds && (dO.seconds = QO, yO.seconds.textContent = QO), BO
      }
      showFlags(OO, yO, EO, kO) {
        const LO = (EO ? 1 : 0) | (kO ? 2 : 0);
        this.shownFlags.get(OO) === LO && this.shownMarkerEls.get(OO) === yO || (this.shownFlags.set(OO, LO), this.shownMarkerEls.set(OO, yO), yO.classList.toggle("AtEdge", EO), yO.classList.toggle("NearCentre", kO))
      }
      spreadOnScreen(OO) {
        const {
          width: yO,
          height: EO
        } = this.viewport;
        for (let kO = 0; kO < 4; kO++) {
          const kO = this.screenPlaced.find((kO => Math.hypot((kO.x - OO.x) / 100 * yO, (kO.y - OO.y) / 100 * EO) < 52));
          if (!kO) break;
          const LO = OO.x >= kO.x ? 1 : -1;
          OO.x = Math.max(2, Math.min(98, kO.x + LO * (60 / yO) * 100))
        }
        this.screenPlaced.push({
          x: OO.x,
          y: OO.y
        })
      }
      spreadOnEdge(OO) {
        const {
          width: yO,
          height: EO
        } = this.viewport, kO = Math.abs(OO.x - 50) / 100 >= Math.abs(OO.y - 50) / 100 - .001 && (OO.x < 10 || OO.x > 90);
        for (let LO = 0; LO < 6; LO++) {
          if (!this.edgePlaced.some((kO => Math.hypot((kO.x - OO.x) / 100 * yO, (kO.y - OO.y) / 100 * EO) < 48))) break;
          kO ? OO.y = Math.min(90, OO.y + 48 / EO * 100) : OO.x = Math.min(90, OO.x + 48 / yO * 100)
        }
        this.edgePlaced.push({
          x: OO.x,
          y: OO.y
        })
      }
      showBar(OO) {
        var yO;
        if (!this.bar) return;
        const EO = Math.round(OO);
        if (EO === this.barShownPct) return;
        const kO = EO >= 0;
        if (kO !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", kO), this.barShownPct = EO, EO < 0) return;
        null === (yO = this.bar.fill) || void 0 === yO || yO.style.setProperty("transform", `scaleX(${EO/100})`);
        const LO = Ny(OO);
        this.bar.seconds && LO !== this.barSeconds && (this.barSeconds = LO, this.bar.seconds.textContent = LO)
      }
      keepThawFor(OO) {
        OO !== this.shownCount && (this.shownCount = OO, this.thaw.clear())
      }
      drawRing(OO, yO, EO, kO, LO, nO) {
        var dO;
        const BO = this.rings.get(OO);
        if (!BO) return;
        const HO = nO <= zO;
        BO.group.classList.contains("InRange") !== HO && BO.group.classList.toggle("InRange", HO);
        let QO = "";
        if (nO <= 24) {
          let OO = !1;
          for (let nO = 0; nO <= 40; nO++) {
            const dO = nO / 40 * Math.PI * 2;
            this.target[0] = EO + Math.cos(dO) * zO, this.target[1] = kO + .06, this.target[2] = LO + Math.sin(dO) * zO;
            const BO = yO.projectWorldPosToViewport(this.target);
            BO ? (QO += `${OO?"L":"M"}${BO.x.toFixed(2)} ${BO.y.toFixed(2)}`, OO = !0) : OO = !1
          }
        }
        if ((null === (dO = BO.paths[0]) || void 0 === dO ? void 0 : dO.getAttribute("d")) !== QO)
          for (const zO of BO.paths) zO.setAttribute("d", QO)
      }
      turnArrow(OO) {
        const [yO, EO, kO] = this.store.frozenBy;
        if (!this.arrow || !yO || !this.api.checkValid(this.localPlayerId)) return;
        const LO = this.api.oR(this.localPlayerId),
          zO = Math.round(180 * (Math.atan2(EO - LO[0], kO - LO[2]) - OO) / Math.PI);
        zO !== this.shownArrowDeg && (this.shownArrowDeg = zO, this.arrow.style.transform = `rotate(${zO}deg)`)
      }
    }
    const xy = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Ny = OO => `${Math.max(0,(100-OO)/100*1.5).toFixed(1)}s`;
    var Iy = EO(44358),
      Yy = EO(37946);
    const Xy = "FortsHudActive";
    class ay {
      constructor(OO, yO, EO) {
        this.api = OO, this.localPlayerId = yO, this.store = EO, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = OO => {
          this.element = OO, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = OO => {
          let {
            duration: yO
          } = OO;
          if (!(yO >= 300) || !this.holdsLauncher()) return;
          const EO = performance.now();
          this.firedAt = EO, this.readyAt = EO + yO, this.fireMs = yO
        }, this.onTouchEnd = OO => {
          const yO = OO.changedTouches[0];
          yO && OO.target instanceof HTMLCanvasElement && (this.tap = {
            x: yO.clientX,
            y: yO.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(Xy), this.barToken = KO.l.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const OO = this.element;
        if (!OO) return;
        const yO = performance.now(),
          EO = this.store.self.frozenEndsAt > yO,
          kO = Math.max(0, this.readyAt - yO),
          LO = Math.round(48 * (1 - Math.min(1, kO / this.fireMs))) / 48;
        LO !== this.shownFill && (this.shownFill = LO, OO.style.setProperty("--fortsReload", String(LO)));
        const zO = 0 === kO;
        zO !== this.shownReady && (zO && !1 === this.shownReady && !EO && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = zO, OO.classList.toggle("Ready", zO)), EO !== this.shownFrozen && (this.shownFrozen = EO, OO.classList.toggle("Frozen", EO));
        const nO = (0, Yy.d)();
        nO !== this.shownTapAim && (this.shownTapAim = nO, OO.classList.toggle("TapAim", nO)), zO || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const dO = nO && this.tapPlaced && yO < this.tapShownUntil;
        dO !== this.shownTapVisible && (this.shownTapVisible = dO, OO.classList.toggle("TapShown", dO))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const OO = performance.now();
        if (!(this.store.self.frozenEndsAt > OO) && this.holdsLauncher()) {
          if ((0, Yy.d)()) {
            if (OO - this.tap.at > 150) return;
            this.placeAtTap()
          }
          OO >= this.readyAt - Iy.d || OO - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const OO of this.timers.values()) window.clearTimeout(OO);
        KO.l.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(Xy), this.element = null
      }
      holdsLauncher() {
        var OO;
        return "Snowball Launcher" === (null === (OO = this.api.fY(this.localPlayerId)) || void 0 === OO ? void 0 : OO.name)
      }
      placeAtTap() {
        const OO = this.element;
        OO && (this.tapPlaced = !0, OO.style.setProperty("--fortsTapX", `${this.tap.x}px`), OO.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(OO, yO) {
        const EO = this.element;
        EO && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + yO), EO.classList.remove(OO), EO.offsetWidth, EO.classList.add(OO), window.clearTimeout(this.timers.get(OO)), this.timers.set(OO, window.setTimeout((() => {
          EO.classList.remove(OO)
        }), yO)))
      }
    }
    class Cy {
      constructor(OO) {
        this.api = OO, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(OO, yO) {
        const EO = document.createElement("div");
        EO.className = "FortsSplat Froze", EO.hidden = !0;
        for (let LO = 0; LO < 8; LO++) {
          const OO = document.createElement("i");
          OO.style.rotate = 45 * LO + "deg", EO.append(OO)
        }
        const kO = document.createElement("b");
        kO.textContent = "FROZEN!", EO.append(kO), this.root.append(EO), this.splats.push({
          element: EO,
          victimId: OO,
          feet: yO,
          until: performance.now() + 800
        })
      }
      frame(OO) {
        if (0 === this.splats.length) return;
        const yO = performance.now();
        this.splats = this.splats.filter((EO => {
          var kO;
          if (yO >= EO.until) return EO.element.remove(), !1;
          const LO = null !== (kO = this.api.getPositionView(EO.victimId)) && void 0 !== kO ? kO : EO.feet;
          this.target[0] = LO[0], this.target[1] = LO[1] + 1.1, this.target[2] = LO[2];
          const zO = OO.projectWorldPosToViewport(this.target);
          return (0, ly.g)(EO.element, !zO), zO && (0, ly.e)(EO.element, zO.x, zO.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const Py = {
      ...hO.f,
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
    const ry = function(OO, yO, EO, kO) {
      let {
        localPlayerId: LO
      } = kO;
      const zO = new YO;
      let nO = null,
        dO = null,
        hO = null,
        VO = null,
        tO = null;
      return {
        onCreate: OO => {
          nO = new ay(OO, LO, zO), dO = new qy(OO, LO, zO), hO = new Cy(OO), VO = new QO.d(OO, Py), tO = (0, HO.S)((0, BO.createElement)(vy, {
            store: zO,
            reticle: nO,
            markers: dO
          }))
        },
        onClose: () => {
          var OO, yO, EO, kO, LO;
          null === (OO = tO) || void 0 === OO || OO(), null === (yO = nO) || void 0 === yO || yO.dispose(), nO = null, null === (EO = dO) || void 0 === EO || EO.dispose(), dO = null, null === (kO = hO) || void 0 === kO || kO.dispose(), hO = null, null === (LO = VO) || void 0 === LO || LO.dispose(), VO = null, zO.dispose()
        },
        onAfterRender: (OO, yO) => {
          var EO, kO, LO, BO;
          null === (EO = nO) || void 0 === EO || EO.frame(), null === (kO = dO) || void 0 === kO || kO.frame(yO), null === (LO = hO) || void 0 === LO || LO.frame(yO), null === (BO = VO) || void 0 === BO || BO.onAfterRender(yO.cameraPosition, function(OO) {
            const yO = OO.round.wire;
            return "round" !== yO[0] ? 0 : "blizzard" === yO[5] || "suddenDeath" === yO[5] ? 1 : .25
          }(zO))
        },
        onPlayerClick: OO => {
          var yO;
          OO === LO && (null === (yO = nO) || void 0 === yO || yO.clicked())
        },
        onReceivedMessageFromServer: (OO, yO) => {
          switch (OO) {
            case "fortsRound":
              zO.receiveRound(yO);
              break;
            case "fortsSelf":
              zO.receiveSelf(yO);
              break;
            case "fortsToast":
              zO.receiveToast(yO);
              break;
            case "fortsIntro":
              zO.receiveIntro(yO);
              break;
            case "fortsHit": {
              var EO, kO;
              const [OO, LO, zO, dO] = yO;
              null === (EO = nO) || void 0 === EO || EO.hit(), null === (kO = hO) || void 0 === kO || kO.add(OO, [LO, zO, dO]);
              break
            }
            case "fortsFrozenBy":
              zO.receiveFrozenBy(yO);
              break;
            case "fortsMarkers":
              zO.receiveMarkers(yO);
              break;
            case "fortsBoard":
              zO.receiveBoard(yO);
              break;
            case "fortsItem":
              zO.receiveItem(yO);
              break;
            case "fortsRoundEnd":
              zO.receiveRoundEnd(yO)
          }
        }
      }
    }
  },
  65227: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(2498),
      LO = EO(65211),
      zO = EO(1265);

    function nO(OO) {
      let {
        status: yO,
        cards: EO
      } = OO;
      const nO = (0, kO.k)("localPlayerAlive");
      return (0, LO.l)() ? null : (0, zO.jsxs)(zO.Fragment, {
        children: [yO, nO && EO]
      })
    }
  },
  65234: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => bO,
      h: () => UO,
      j: () => gO,
      l: () => DO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1674),
      dO = EO(1431),
      BO = EO(38415),
      HO = EO(41397),
      QO = EO(21),
      hO = EO(1358),
      VO = EO(1265);
    const tO = 10;

    function gO(OO) {
      let {
        waiting: yO,
        waitingFor: EO,
        startsAt: LO,
        lead: zO,
        children: nO
      } = OO;
      const [HO, QO] = (0, kO.useState)(null), [hO, tO] = (0, kO.useState)(null), {
        top: gO
      } = (0, BO.F)(HO, hO);
      return (0, VO.jsx)("div", {
        ref: tO,
        className: "LobbyStatusContainer",
        style: null === gO ? void 0 : {
          top: gO
        },
        children: (0, VO.jsxs)("div", {
          ref: QO,
          className: "LobbyStatus",
          children: [(0, VO.jsx)(wO, {
            waiting: yO,
            waitingFor: EO,
            startsAt: LO,
            lead: zO
          }), void 0 !== nO && (0, VO.jsx)(dO.b, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: nO
          })]
        })
      })
    }

    function wO(OO) {
      let {
        waiting: yO,
        waitingFor: EO,
        startsAt: kO,
        lead: LO
      } = OO;
      const {
        t: nO
      } = (0, hO.B)(), BO = (0, HO.j)(yO ? 0 : kO);
      return (0, VO.jsxs)(dO.b, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== LO && (0, VO.jsx)("span", {
          className: "LobbyCountdownLead",
          children: LO
        }), yO && (0, VO.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === EO ? nO("clientGameLobby:waiting") : nO(1 === EO ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: EO
          })
        }), !yO && (0, VO.jsxs)(VO.Fragment, {
          children: [(0, VO.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: nO("clientGameLobby:startingIn")
          }), (0, VO.jsx)("span", {
            className: zO()("LobbyCountdownTime", {
              Soon: BO < tO
            }),
            children: (0, HO.e)(BO)
          })]
        })]
      })
    }

    function bO(OO) {
      let {
        count: yO,
        cap: EO,
        mine: kO,
        style: LO,
        label: nO,
        className: dO,
        title: BO
      } = OO;
      const {
        t: HO
      } = (0, hO.B)();
      return (0, VO.jsxs)("span", {
        className: zO()("LobbyPad", dO, {
          Mine: kO,
          Full: yO >= EO
        }),
        style: LO,
        title: BO,
        children: [nO, (0, VO.jsx)("span", {
          className: "LobbyPadCount",
          children: HO("clientGameLobby:teamCount", {
            count: yO,
            cap: EO
          })
        })]
      })
    }

    function DO(OO) {
      let {
        onPad: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)(), {
        isTouchScreen: kO
      } = (0, QO.r)(["isTouchScreen"]);
      return (0, VO.jsx)("span", {
        className: "LobbyTeamHint",
        children: EO(kO ? "clientGameLobby:teamHintTouch" : yO ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function UO(OO) {
      let {
        count: yO,
        max: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)();
      return (0, VO.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, VO.jsx)(nO.c, {
          name: "user-group"
        }), kO("clientGameLobby:players", {
          count: yO,
          max: EO
        })]
      })
    }
  },
  65211: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      g: () => bO,
      h: () => wO,
      j: () => tO,
      l: () => gO,
      m: () => hO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(2498),
      dO = EO(4028),
      BO = EO(1431),
      HO = EO(1409),
      QO = EO(1265);

    function hO() {
      const OO = (0, nO.k)("hiddenPlayerNames");
      return (0, kO.useCallback)((yO => "" === yO ? "" : (0, HO.h)(yO, OO)), [OO])
    }

    function VO(OO) {
      var yO;
      let {
        playerId: EO
      } = OO;
      const kO = null === (yO = (0, nO.k)("players").byId[EO]) || void 0 === yO ? void 0 : yO.cosmetics;
      return (0, QO.jsx)(dO.d, {
        cosmetics: null !== kO && void 0 !== kO ? kO : {}
      })
    }

    function tO() {
      return (0, nO.h)("players", (OO => OO.localId))
    }

    function gO() {
      return (0, nO.h)("connectedGame", (OO => OO.replay))
    }

    function wO(OO) {
      let {
        icon: yO,
        value: EO,
        label: kO,
        gold: LO = !1,
        surface: nO
      } = OO;
      return (0, QO.jsxs)(BO.b, {
        level: 2,
        surface: nO,
        className: "MatchStat",
        children: [(0, QO.jsxs)("b", {
          className: zO()("FullyFancyText", {
            Gold: LO
          }),
          children: [yO, EO]
        }), (0, QO.jsx)("span", {
          className: "SmallTextBold",
          children: kO
        })]
      })
    }

    function bO(OO) {
      let {
        children: yO
      } = OO;
      return (0, QO.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: yO
      })
    }
  },
  65316: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      g: () => zO
    });
    const kO = new WeakMap;

    function LO(OO) {
      let yO = kO.get(OO);
      return yO || (yO = {
        hidden: OO.hidden,
        x: NaN,
        y: NaN
      }, kO.set(OO, yO)), yO
    }

    function zO(OO, yO) {
      const EO = LO(OO);
      EO.hidden !== yO && (EO.hidden = yO, OO.hidden = yO)
    }

    function nO(OO, yO, EO) {
      const kO = LO(OO);
      kO.x === yO && kO.y === EO || (kO.x = yO, kO.y = EO, OO.style.translate = `${yO}vw ${EO}vh`)
    }
  },
  44358: (OO, yO, EO) => {
    function kO(OO) {
      return void 0 !== OO && null !== OO && OO > 0 ? OO : void 0
    }

    function LO(OO, yO) {
      var EO, LO;
      const zO = OO.msPerRound,
        nO = kO(yO.fireRate),
        dO = void 0 === nO ? void 0 : 60 / nO * 1e3,
        BO = null !== dO && void 0 !== dO ? dO : zO,
        HO = kO(yO.fireRateWithHeldTouch),
        QO = void 0 === HO ? BO : 60 / HO * 1e3,
        hO = kO(yO.cadenceMs),
        VO = null !== (EO = null !== (LO = null !== hO && void 0 !== hO ? hO : dO) && void 0 !== LO ? LO : OO.cadenceMs) && void 0 !== EO ? EO : zO,
        tO = void 0 !== (gO = yO.equipDelay) && null !== gO && gO >= 0 ? gO : void 0;
      var gO;
      const wO = yO => null !== tO && void 0 !== tO ? tO : yO || void 0 !== hO ? void 0 : OO.equipDelay;
      return {
        mouseMs: BO,
        touchMs: QO,
        cadenceMs: VO,
        mouseEquipDelay: wO(void 0 !== nO),
        touchEquipDelay: wO(void 0 !== nO || void 0 !== HO)
      }
    }

    function zO(OO, yO) {
      return yO ? OO.touchMs : OO.mouseMs
    }
    EO.d(yO, {
      d: () => BO,
      f: () => dO,
      g: () => HO,
      j: () => nO,
      n: () => QO,
      r: () => hO,
      u: () => zO,
      v: () => LO
    });
    const nO = 1e3 / EO(809).i.clientTicksPerSecond / 2,
      dO = 70,
      BO = 50,
      HO = 1.2;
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
        return function(OO, yO) {
          return yO > OO - nO
        }(this.next, OO)
      }
      fired(OO, yO, EO) {
        const kO = this.restart ? OO : function(OO, yO, EO, kO, LO) {
          return !LO || yO - OO > Math.max(EO, kO) ? Math.max(OO, yO) : Math.max(OO, yO - (kO - nO))
        }(this.next, OO, yO, this.catchUpMs, EO);
        return this.follow(kO, yO), kO
      }
      follow(OO, yO) {
        this.next = OO + yO, this.restart = !1
      }
    }

    function hO(OO, yO, EO) {
      const kO = EO - .9 * OO.cadenceMs,
        LO = yO ? OO.touchEquipDelay : OO.mouseEquipDelay;
      return {
        firstShotDue: void 0 === LO ? kO + zO(OO, yO) + nO : EO + Math.max(LO, nO),
        soundLastRoundFired: kO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);