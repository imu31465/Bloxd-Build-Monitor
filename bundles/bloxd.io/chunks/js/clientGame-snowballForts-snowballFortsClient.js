export const id = 35;
export const ids = [35];
export const modules = {
  38662: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(64);

    function HY(YY, QY) {
      (0, lY.useLayoutEffect)((() => {
        if (!QY) return;
        const bY = document.documentElement.classList;
        return bY.add(YY), () => {
          bY.remove(YY)
        }
      }), [YY, QY])
    }
  },
  65978: (YY, QY, bY) => {
    function lY(YY, QY, bY) {
      var lY;
      const {
        width: HY,
        height: vY
      } = bY, qY = null !== (lY = YY.text) && void 0 !== lY ? lY : YY, BY = (qY.x / 100 - .5) * HY, VY = (qY.y / 100 - .5) * vY, yY = HY / 2 - QY.x;
      if (null !== YY.text && Math.abs(BY) <= yY && VY >= QY.top - vY / 2 && VY <= vY / 2 - QY.bottom) return {
        x: qY.x,
        y: qY.y
      };
      const pY = Math.min(0 === BY ? 1 / 0 : yY / Math.abs(BY), VY > 0 ? (vY / 2 - QY.bottom) / VY : VY < 0 ? (QY.top - vY / 2) / VY : 1 / 0);
      return !Number.isFinite(pY) || pY < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + BY * pY / HY * 100,
        y: 50 + VY * pY / vY * 100
      }
    }
    bY.d(QY, {
      e: () => lY
    })
  },
  65649: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    const lY = 1e3;

    function HY(YY, QY) {
      const bY = performance.now() + YY;
      return 0 !== QY && Math.abs(bY - QY) < lY ? QY : bY
    }
  },
  66318: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => XQ
    });
    let lY = function(YY) {
      return YY[YY.Info = 0] = "Info", YY[YY.Own = 1] = "Own", YY[YY.Present = 2] = "Present", YY[YY.Urgent = 3] = "Urgent", YY
    }({});
    const HY = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      vY = 2.5,
      qY = 1500,
      BY = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var VY = bY(64),
      yY = bY(4196),
      pY = bY(66068),
      ZY = bY(66075),
      fY = bY(1391),
      CY = bY.n(fY),
      oY = bY(41701),
      FY = bY(1517),
      xY = bY(38720),
      KY = bY(1897),
      eY = bY(38662),
      DY = bY(41727),
      GY = bY(18),
      AY = bY(29),
      LY = bY(65649);
    const mY = 180,
      PY = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function rY(YY, QY, bY) {
      const [, , ...lY] = YY;
      return [QY, bY, ...lY]
    }

    function jY(YY, QY, bY) {
      const lY = JSON.stringify(QY.wire[1]),
        HY = YY.waiting.filter((YY => JSON.stringify(YY.wire[1]) !== lY)),
        vY = QY.wire[5],
        qY = HY.findIndex((YY => YY.wire[5] < vY)),
        BY = -1 === qY ? [...HY, QY] : [...HY.slice(0, qY), QY, ...HY.slice(qY)];
      if (BY.length > 4) {
        const YY = BY[BY.length - 1].wire[5];
        BY.splice(BY.findIndex((QY => QY.wire[5] === YY)), 1)
      }
      const {
        plate: VY
      } = YY, yY = null !== VY && VY.until > bY ? {
        ...VY,
        until: Math.max(bY, Math.min(VY.until, YY.plateShownAt + 1800))
      } : VY;
      return {
        ...YY,
        plate: yY,
        waiting: BY
      }
    }

    function cY(YY, QY) {
      let bY = YY;
      if (bY.big && QY >= bY.big.until + mY && (bY = {
          ...bY,
          big: null
        }), bY.plate && QY < bY.plate.until + mY) return bY;
      const lY = bY.waiting.filter((YY => QY - YY.at < 8e3));
      if (0 === lY.length) return null === bY.plate && 0 === bY.waiting.length ? bY : {
        ...bY,
        plate: null,
        waiting: []
      };
      const [HY, ...vY] = lY, qY = vY.length > 0 ? Math.min(HY.wire[3], 1800) : HY.wire[3];
      return {
        ...bY,
        plate: {
          ...HY,
          until: QY + qY
        },
        plateShownAt: QY,
        waiting: vY
      }
    }
    const hY = "fortsRoundChanged",
      wY = "fortsSelfChanged",
      dY = "fortsToastChanged",
      gY = "fortsMarkersChanged",
      zY = "fortsRoundEndChanged",
      iY = "fortsFrozenByChanged",
      uY = "fortsItemChanged",
      OY = "fortsBoardChanged",
      WY = "fortsIntroChanged",
      tY = ["", !1, 0, 0, [], null],
      EY = "snowballFortsHintsSeen";

    function UY() {
      var YY;
      return null !== (YY = AY.k.getItem(EY)) && void 0 !== YY ? YY : []
    }

    function NY(YY) {
      var QY;
      const bY = YY[1][0];
      return null !== (QY = HY.find((YY => YY === bY))) && void 0 !== QY ? QY : null
    }
    class IY {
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
        }, this.toasts = PY, this.intro = {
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
          wire: tY,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(YY) {
        const QY = "round" === YY[0] && "starting" !== YY[5] ? (0, LY.e)(YY[4], this.round.endsAt) : 0;
        this.round = {
          wire: YY,
          endsAt: QY,
          move: this.lineMove(YY)
        }, "round" === YY[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === YY[0] && this.receiveBoard(tY), GY.n.Rp(hY, this.round, !0)
      }
      lineMove(YY) {
        const QY = this.round.wire;
        if ("round" !== YY[0] || "starting" === YY[5]) return null;
        if ("round" !== QY[0] || "starting" === QY[5] || QY[2] === YY[2]) return this.round.move;
        const bY = YY[2] - QY[2],
          lY = bY > 0 ? "Ice" : "Snow",
          HY = Math.abs(bY),
          vY = performance.now(),
          qY = this.round.move,
          BY = (null === qY || void 0 === qY ? void 0 : qY.gainer) === lY && vY - this.moveAt < 100;
        return this.moveAt = vY, {
          gainer: lY,
          rows: BY ? qY.rows + HY : HY,
          key: ++this.moveKey
        }
      }
      receiveSelf(YY) {
        let [, , QY, bY, lY] = YY;
        const HY = performance.now(),
          vY = this.self.frozenEndsAt > HY;
        this.self = {
          frozenEndsAt: QY > 0 ? HY + QY : 0,
          frozenMs: QY > 0 ? vY ? this.self.frozenMs : QY : 1,
          thawing: bY,
          protectedEndsAt: lY > 0 ? HY + lY : 0
        }, GY.n.Rp(wY, this.self, !0)
      }
      receiveToast(YY) {
        const QY = this.unseenOnly(YY);
        QY && this.setToasts(function(YY, QY, bY, HY) {
          const vY = {
            wire: QY,
            key: bY,
            at: HY,
            until: HY + QY[3]
          };
          if ("big" === QY[0]) {
            if (QY[5] === lY.Urgent || HY - YY.lastBigAt >= 15e3) {
              const {
                big: QY
              } = YY;
              return cY({
                ...null !== QY && QY.until - HY > QY.wire[3] / 2 && QY.wire[5] !== lY.Urgent ? jY(YY, {
                  ...QY,
                  at: HY,
                  wire: rY(QY.wire, "plate", QY.wire[1])
                }, HY) : YY,
                big: vY,
                lastBigAt: HY
              }, HY)
            }
            return cY(jY(YY, {
              ...vY,
              wire: rY(QY, "plate", QY[1])
            }, HY), HY)
          }
          return cY(jY(YY, vY, HY), HY)
        }(this.toasts, QY, ++this.toastKey, performance.now()))
      }
      receiveIntro(YY) {
        let [QY, bY, lY, HY] = YY;
        this.intro = {
          map: QY,
          isNew: bY,
          modifier: lY,
          key: this.intro.key + 1,
          until: performance.now() + HY
        }, GY.n.Rp(WY, this.intro, !0)
      }
      receiveMarkers(YY) {
        this.markers = YY, this.markersAt = performance.now(), GY.n.Rp(gY, this.markers, !0)
      }
      receiveRoundEnd(YY) {
        const QY = "roundEnd" === YY[0] ? performance.now() + YY[6] : 0;
        this.roundEnd = {
          wire: YY,
          key: this.roundEnd.key + 1,
          closesAt: QY
        }, GY.n.Rp(zY, this.roundEnd, !0)
      }
      receiveItem(YY) {
        let [QY, bY, lY, HY] = YY;
        this.item = {
          item: QY,
          charges: bY,
          endsAt: performance.now() + lY,
          ms: Math.max(1, HY)
        }, GY.n.Rp(uY, this.item, !0)
      }
      receiveBoard(YY) {
        this.board = {
          wire: YY,
          startsAt: (0, LY.e)(YY[2], this.board.startsAt)
        }, GY.n.Rp(OY, this.board, !0)
      }
      receiveFrozenBy(YY) {
        this.frozenBy = YY, GY.n.Rp(iY, this.frozenBy, !0)
      }
      unseenOnly(YY) {
        const QY = NY(YY);
        return QY && UY().includes(QY) ? "warmGot" === QY ? rY(YY, YY[0], ["warmReady"]) : null : YY
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(YY) {
        var QY;
        window.clearTimeout(this.toastTimer);
        const {
          plate: bY
        } = YY;
        bY && bY.key !== (null === (QY = this.toasts.plate) || void 0 === QY ? void 0 : QY.key) && function(YY) {
          const QY = NY(YY),
            bY = UY();
          QY && !bY.includes(QY) && AY.k.setItem(EY, [...bY, QY])
        }(bY.wire), YY !== this.toasts && (this.toasts = YY, GY.n.Rp(dY, this.toasts, !0));
        const lY = function(YY) {
          const QY = [YY.big, YY.plate].filter((YY => null !== YY)).map((YY => YY.until + mY));
          return QY.length > 0 ? Math.min(...QY) : null
        }(YY);
        null !== lY && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(cY(this.toasts, performance.now()))
        }), Math.max(0, lY - performance.now())))
      }
    }
    const sY = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      nY = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      MY = {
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
      aY = {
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
      XY = {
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
      TY = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      RY = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function SY(YY) {
      return YY.length > 12 ? `${YY.slice(0,12)}\u2026` : YY
    }
    var JY = bY(1418);

    function kY(YY) {
      let {
        className: QY
      } = YY;
      return (0, JY.jsx)("svg", {
        className: QY,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, JY.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((YY => (0, JY.jsxs)("g", {
            transform: `rotate(${YY})`,
            children: [(0, JY.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, JY.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, JY.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, YY)))
        })
      })
    }

    function YQ(YY) {
      let {
        className: QY
      } = YY;
      return (0, JY.jsxs)("svg", {
        className: QY,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, JY.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, JY.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, JY.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, JY.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, JY.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, JY.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, JY.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function QQ(YY) {
      let {
        className: QY
      } = YY;
      return (0, JY.jsxs)("svg", {
        className: QY,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, JY.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, JY.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, JY.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, JY.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function bQ(YY) {
      let {
        className: QY
      } = YY;
      return (0, JY.jsx)("svg", {
        className: QY,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, JY.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const lQ = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      HQ = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      vQ = (0, VY.memo)((function(YY) {
        let {
          store: QY
        } = YY;
        const {
          t: bY
        } = (0, FY.B)(), lY = (0, KY.f)(zY, QY.roundEnd), HY = Math.max(0, Math.ceil((0, DY.e)(lY.closesAt))), {
          wire: vY
        } = lY, qY = "roundEnd" === vY[0];
        if ((0, eY.d)("FortsStateRoundOver", qY), !qY) return null;
        const [, BY, VY, yY, pY, ZY, , fY, oY, xY] = vY, GY = function(YY, QY) {
          let [, , bY, lY, HY, , , , , , vY] = QY;
          if (!bY) return "suddenDeathTime" === vY ? YY("snowballFortsHud:decidedLevel") : "";
          const qY = YY(sY[bY]),
            BY = YY(sY["Ice" === bY ? "Snow" : "Ice"]),
            VY = "Ice" === bY ? lY : HY - lY;
          switch (vY) {
            case "fort":
              return YY("snowballFortsHud:decidedFort", {
                team: qY,
                loser: BY
              });
            case "ground":
              return YY("snowballFortsHud:decidedGround", {
                team: qY,
                won: VY,
                lost: HY - VY
              });
            case "suddenDeath":
              return YY("snowballFortsHud:decidedSuddenDeath", {
                team: qY
              });
            case "suddenDeathTime":
              return YY("snowballFortsHud:decidedSuddenDeathTime", {
                team: qY
              });
            case "teamLeft":
              return YY("snowballFortsHud:decidedTeamLeft", {
                team: qY,
                loser: BY
              });
            default:
              return YY("snowballFortsHud:teamWins", {
                team: qY
              })
          }
        }(bY, vY);
        return (0, JY.jsxs)("div", {
          className: CY()("FortsRoundEnd", `Result-${BY}`, VY && `Winner-${VY}`),
          children: [(0, JY.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, JY.jsx)("div", {
              className: "FortsRibbon",
              children: (0, JY.jsx)("span", {
                children: bY(lQ[BY])
              })
            })
          }), GY && (0, JY.jsx)("div", {
            className: "FortsRoundEndSub",
            children: GY
          }), (0, JY.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, JY.jsx)(kY, {
              className: "FortsRoundEndCrest Ice"
            }), (0, JY.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, JY.jsx)("i", {
                style: {
                  width: yY / pY * 100 + "%"
                }
              }), (0, JY.jsx)("b", {
                style: {
                  left: yY / pY * 100 + "%"
                }
              })]
            }), (0, JY.jsx)(YQ, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, JY.jsx)("div", {
            className: "FortsRoundEndYou",
            children: bY("snowballFortsHud:youStats", {
              freezes: oY,
              thaws: xY
            })
          }), ZY.length > 0 && (0, JY.jsx)("div", {
            className: "FortsAwards",
            children: ZY.map((YY => {
              let [QY, lY, HY, vY] = YY;
              return (0, JY.jsxs)("div", {
                className: CY()("FortsAward", `Team-${vY}`),
                children: [(0, JY.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: bY(HQ[QY].title)
                }), (0, JY.jsx)("div", {
                  className: CY()("FortsAwardName", {
                    Long: lY.length > 14
                  }),
                  children: lY
                }), (0, JY.jsx)("div", {
                  className: "FortsAwardValue",
                  children: bY(HQ[QY].count, {
                    count: HY
                  })
                })]
              }, QY)
            }))
          }), (0, JY.jsxs)("div", {
            className: "FortsNextRound",
            children: [bY("snowballFortsHud:toLobby", {
              seconds: HY
            }), fY && (0, JY.jsx)("b", {
              children: bY("snowballFortsHud:nextMap", {
                map: fY
              })
            })]
          })]
        }, lY.key)
      }));
    var qQ = bY(16),
      BQ = bY(1843);
    const VQ = {
      gift: {
        Icon: QQ,
        fill: "Gold"
      },
      crate: {
        Icon: function(YY) {
          let {
            className: QY
          } = YY;
          return (0, JY.jsxs)("svg", {
            className: QY,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, JY.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, JY.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, JY.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, JY.jsx)("rect", {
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
        Icon: function(YY) {
          let {
            className: QY
          } = YY;
          return (0, JY.jsxs)("svg", {
            className: QY,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, JY.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, JY.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, JY.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, JY.jsx)("path", {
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
        Icon: function(YY) {
          let {
            className: QY
          } = YY;
          return (0, JY.jsxs)("svg", {
            className: QY,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, JY.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, JY.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, JY.jsx)("path", {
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
        Icon: function(YY) {
          let {
            className: QY
          } = YY;
          return (0, JY.jsxs)("svg", {
            className: QY,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, JY.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, JY.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, JY.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, JY.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, JY.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, JY.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, JY.jsx)("circle", {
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
        Icon: function(YY) {
          let {
            className: QY
          } = YY;
          return (0, JY.jsxs)("svg", {
            className: QY,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, JY.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, JY.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, JY.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, JY.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, JY.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, JY.jsx)("circle", {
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
        Icon: function(YY) {
          let {
            className: QY
          } = YY;
          return (0, JY.jsxs)("svg", {
            className: QY,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, JY.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, JY.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: kY,
        fill: "Ice"
      },
      snowman: {
        Icon: YQ,
        fill: "Ice"
      },
      star: {
        Icon: bQ,
        fill: "Pine"
      },
      wall: {
        Icon: function(YY) {
          let {
            className: QY
          } = YY;
          return (0, JY.jsxs)("svg", {
            className: QY,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, JY.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, JY.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function yQ(YY) {
      let {
        icon: QY,
        className: bY
      } = YY;
      if (!QY || !(QY in VQ)) return null;
      const {
        Icon: lY,
        fill: HY
      } = VQ[QY];
      return (0, JY.jsx)("div", {
        className: `FortsBadge Fill-${HY}${bY?` ${bY}`:""}`,
        children: (0, JY.jsx)(lY, {})
      })
    }
    const pQ = "snowballFortsIntroShown";

    function ZQ(YY) {
      var QY;
      const bY = (0, KY.f)(WY, YY.intro),
        [lY, HY] = (0, VY.useState)(null);
      (0, VY.useEffect)((() => {
        var YY;
        const QY = performance.now();
        if (bY.until <= QY) return;
        const lY = null !== (YY = AY.k.getItem(pQ)) && void 0 !== YY ? YY : 0;
        AY.k.setItem(pQ, lY + 1);
        const vY = lY < 3;
        HY({
          view: bY,
          card: vY,
          until: vY ? QY + 11e3 : bY.until,
          closableAt: QY + 1e3
        })
      }), [bY]);
      return {
        shown: function(YY) {
          const [, QY] = (0, VY.useState)(0);
          return (0, VY.useEffect)((() => {
            const bY = YY - performance.now();
            if (bY <= 0) return;
            const lY = window.setTimeout((() => {
              QY((YY => YY + 1))
            }), bY);
            return () => {
              window.clearTimeout(lY)
            }
          }), [YY]), YY > performance.now()
        }(null !== (QY = null === lY || void 0 === lY ? void 0 : lY.until) && void 0 !== QY ? QY : 0) ? lY : null,
        close: (0, VY.useCallback)((() => {
          HY(null)
        }), [])
      }
    }

    function fQ(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY
      } = (0, FY.B)();
      return (0, JY.jsxs)(JY.Fragment, {
        children: [QY.map, QY.isNew && (0, JY.jsx)("span", {
          className: "FortsNewMap",
          children: bY("clientGameLobby:new")
        }), QY.modifier && `${QY.map?" \xb7 ":""}${bY(MY[QY.modifier].name)}`]
      })
    }

    function CQ(YY) {
      var QY, bY;
      let {
        shown: lY,
        team: HY,
        close: vY
      } = YY;
      const {
        t: qY
      } = (0, FY.B)(), {
        isTouchScreen: BY
      } = (0, qQ.o)(["isTouchScreen"]), yY = (0, BQ.y)(), [pY, ZY] = (0, VY.useState)(null), {
        top: fY
      } = (0, xY.N)(pY), oY = null !== (QY = null === lY || void 0 === lY ? void 0 : lY.card) && void 0 !== QY && QY;
      (0, eY.d)("FortsStateIntro", oY);
      const KY = null !== (bY = null === lY || void 0 === lY ? void 0 : lY.closableAt) && void 0 !== bY ? bY : 0;
      if ((0, VY.useEffect)((() => {
          if (!oY) return;
          const YY = () => {
            performance.now() >= KY && vY()
          };
          return window.addEventListener("pointerdown", YY, !0), () => {
            window.removeEventListener("pointerdown", YY, !0)
          }
        }), [oY, KY, vY]), !oY || !lY) return null;
      const DY = Boolean(lY.view.map || lY.view.modifier);
      return (0, JY.jsxs)("div", {
        ref: ZY,
        className: CY()("FortsIntro", `Team-${HY}`),
        style: null === fY ? void 0 : {
          top: `max(${fY}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [DY && (0, JY.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, JY.jsx)(fQ, {
            view: lY.view
          })
        }), (0, JY.jsx)("div", {
          className: "FortsIntroLead",
          children: qY("snowballFortsHud:youreOn")
        }), (0, JY.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === HY ? (0, JY.jsx)(kY, {
            className: "FortsIntroCrest"
          }) : (0, JY.jsx)(YQ, {
            className: "FortsIntroCrest"
          }), qY(sY[HY])]
        }), (0, JY.jsx)("div", {
          className: "FortsIntroGoal",
          children: qY("snowballFortsHud:introGoal")
        }), (0, JY.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, JY.jsx)(FQ, {
            icon: "snowflake",
            text: qY("snowballFortsHud:stepThrow")
          }), (0, JY.jsx)(FQ, {
            icon: "wall",
            text: qY("snowballFortsHud:stepBuild")
          }), (0, JY.jsx)(FQ, {
            icon: "snowman",
            text: qY("snowballFortsHud:stepThaw")
          })]
        }), !yY && (0, JY.jsx)("div", {
          className: "FortsIntroClose",
          children: qY(BY ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, lY.view.key)
    }

    function oQ(YY) {
      let {
        shown: QY,
        team: bY
      } = YY;
      const {
        t: lY
      } = (0, FY.B)();
      if (!QY || QY.card) return null;
      const HY = Boolean(QY.view.map || QY.view.modifier);
      return (0, JY.jsxs)("div", {
        className: CY()("FortsTeamChip", `Team-${bY}`),
        children: ["Ice" === bY ? (0, JY.jsx)(kY, {
          className: "FortsTeamChipCrest"
        }) : (0, JY.jsx)(YQ, {
          className: "FortsTeamChipCrest"
        }), (0, JY.jsx)("b", {
          children: lY(sY[bY])
        }), HY && (0, JY.jsx)("span", {
          children: (0, JY.jsx)(fQ, {
            view: QY.view
          })
        })]
      }, QY.view.key)
    }

    function FQ(YY) {
      let {
        icon: QY,
        text: bY
      } = YY;
      return (0, JY.jsxs)("div", {
        className: "FortsStep",
        children: [(0, JY.jsx)(yQ, {
          icon: QY,
          className: "FortsStepBadge"
        }), (0, JY.jsx)("span", {
          children: bY
        })]
      })
    }
    var xQ = bY(65651),
      KQ = bY(65658);

    function eQ(YY) {
      let {
        store: QY,
        roundOver: bY
      } = YY;
      const {
        t: lY
      } = (0, FY.B)(), {
        wire: HY,
        startsAt: vY
      } = (0, KY.f)(OY, QY.board), [qY, BY, , VY, , yY] = HY, pY = VY > 0;
      return !qY || bY && !pY ? null : (0, JY.jsx)(xQ.b, {
        status: (0, JY.jsx)(KQ.k, {
          waiting: pY,
          waitingFor: VY,
          startsAt: vY,
          lead: (0, JY.jsxs)(JY.Fragment, {
            children: [qY, BY && (0, JY.jsx)("span", {
              className: "FortsNewMap",
              children: lY("clientGameLobby:new")
            })]
          }),
          children: yY ? (0, JY.jsx)(GQ, {
            prize: yY
          }) : void 0
        }),
        cards: null
      })
    }

    function DQ(YY) {
      let {
        store: QY
      } = YY;
      const {
        t: bY
      } = (0, FY.B)(), lY = (0, KY.f)(OY, QY.board).wire[4];
      return 0 === lY.length ? null : (0, JY.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, JY.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, JY.jsx)(bQ, {
            className: "FortsStarBoardIcon"
          }), bY("snowballFortsHud:starBoard")]
        }), lY.map(((YY, QY) => {
          let [bY, lY] = YY;
          return (0, JY.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, JY.jsx)("b", {
              children: QY + 1
            }), (0, JY.jsx)("span", {
              children: bY
            }), (0, JY.jsxs)("em", {
              children: ["\u2b50 ", lY]
            })]
          }, bY)
        })), (0, JY.jsx)("div", {
          className: "FortsStarBoardHint",
          children: bY("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function GQ(YY) {
      let {
        prize: [QY, bY]
      } = YY;
      const {
        t: lY
      } = (0, FY.B)();
      return QY >= bY ? (0, JY.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, JY.jsx)(QQ, {
          className: "FortsPrizeIcon"
        }), lY("snowballFortsHud:prizeEarned")]
      }) : (0, JY.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, JY.jsx)(QQ, {
          className: "FortsPrizeIcon"
        }), (0, JY.jsx)("span", {
          children: lY("snowballFortsHud:prizeGoal", {
            target: bY
          })
        }), (0, JY.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, JY.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, JY.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: QY / bY * 100 + "%"
              }
            })
          }), (0, JY.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [QY, "/", bY]
          })]
        })]
      })
    }
    const AQ = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function LQ(YY) {
      let {
        store: QY
      } = YY;
      const {
        t: bY
      } = (0, FY.B)(), lY = (0, KY.f)(uY, QY.item), HY = (0, DY.e)(lY.endsAt);
      if (!lY.item || HY <= 0) return null;
      const vY = BY[lY.item];
      return (0, JY.jsxs)("div", {
        className: CY()("FortsItemChip", `Item-${lY.item}`),
        children: [(0, JY.jsx)(yQ, {
          icon: lY.item,
          className: "FortsItemBadge"
        }), (0, JY.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, JY.jsxs)("div", {
            className: "FortsItemName",
            children: [bY(nY[lY.item]), vY > 0 && (0, JY.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: vY
              }, ((YY, QY) => (0, JY.jsx)("i", {
                className: CY()({
                  Spent: QY >= lY.charges
                })
              }, QY)))
            })]
          }), (0, JY.jsx)("div", {
            className: "FortsItemHint",
            children: bY(AQ[lY.item])
          }), (0, JY.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, JY.jsx)("i", {
              style: {
                animationDuration: `${lY.ms}ms`,
                animationDelay: `${Math.round(1e3*HY-lY.ms)}ms`
              }
            })
          })]
        })]
      }, `${lY.item}${lY.endsAt}`)
    }
    const mQ = (0, VY.forwardRef)((function(YY, QY) {
        let {
          item: bY
        } = YY;
        const {
          t: lY
        } = (0, FY.B)(), {
          Icon: HY,
          fill: vY
        } = VQ[bY && bY in VQ ? bY : "crate"];
        return (0, JY.jsxs)("div", {
          ref: QY,
          className: "FortsMarker Kind-crate",
          children: [(0, JY.jsx)("div", {
            className: `FortsCrateBadge Fill-${vY}`,
            children: (0, JY.jsx)(HY, {
              className: "FortsMarkerIcon"
            })
          }), (0, JY.jsx)("span", {
            children: lY(bY && bY in nY ? nY[bY] : "snowballFortsHud:grab")
          })]
        })
      })),
      PQ = "--fortsTopBarBottom",
      rQ = 2 * Math.PI * 15;

    function jQ(YY) {
      let {
        store: QY,
        reticle: bY,
        markers: lY
      } = YY;
      const HY = (0, KY.f)(hY, QY.round),
        vY = (0, KY.f)(wY, QY.self),
        qY = (0, KY.f)(dY, QY.toasts),
        BY = (0, KY.f)(gY, QY.markers),
        VY = (0, KY.f)(iY, QY.frozenBy),
        yY = "roundEnd" === (0, KY.f)(zY, QY.roundEnd).wire[0],
        pY = "round" === HY.wire[0] ? HY.wire[1] : null,
        ZY = ZQ(QY);
      return (0, JY.jsxs)(JY.Fragment, {
        children: [(0, JY.jsx)(zQ, {
          wire: BY,
          markers: lY
        }), (0, JY.jsx)(gQ, {
          self: vY,
          frozenByName: VY[0],
          markers: lY
        }), (0, JY.jsx)(dQ, {
          reticle: bY
        }), pY && (0, JY.jsx)(CQ, {
          shown: ZY.shown,
          team: pY,
          close: ZY.close
        }), (0, JY.jsx)(vQ, {
          store: QY
        }), (0, JY.jsx)(iQ, {
          toast: qY.big,
          className: "FortsBig"
        }), !yY && (0, JY.jsx)(cQ, {
          round: HY,
          markers: lY,
          intro: ZY.shown
        }), !pY && (0, JY.jsx)(eQ, {
          store: QY,
          roundOver: yY
        }), !pY && !yY && (0, JY.jsx)(DQ, {
          store: QY
        }), (0, JY.jsxs)(oY.g, {
          children: [(0, JY.jsx)(LQ, {
            store: QY
          }), (0, JY.jsx)(iQ, {
            toast: qY.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const cQ = (0, VY.memo)((function(YY) {
      let {
        round: QY,
        markers: bY,
        intro: lY
      } = YY;
      const {
        t: HY
      } = (0, FY.B)(), [vY, qY] = (0, VY.useState)(null), {
        top: BY
      } = (0, xY.N)(vY), yY = "round" === QY.wire[0] ? QY.wire[5] : null;
      if ((0, VY.useLayoutEffect)((() => {
          if (!vY) return;
          const YY = vY.querySelector(".FortsClock"),
            QY = () => {
              var QY, lY;
              const HY = (null !== YY && void 0 !== YY ? YY : vY).getBoundingClientRect().bottom;
              bY.setTopBarBottom(HY), bY.refreshRootFont();
              const qY = null !== (QY = null === (lY = vY.offsetParent) || void 0 === lY ? void 0 : lY.getBoundingClientRect().top) && void 0 !== QY ? QY : 0;
              document.documentElement.style.setProperty(PQ, `${Math.ceil(HY-qY)}px`)
            };
          QY();
          const lY = new ResizeObserver(QY);
          return lY.observe(vY), null === YY || void 0 === YY || YY.addEventListener("transitionend", QY), YY && lY.observe(YY), () => {
            lY.disconnect(), null === YY || void 0 === YY || YY.removeEventListener("transitionend", QY), bY.setTopBarBottom(0), document.documentElement.style.removeProperty(PQ)
          }
        }), [vY, BY, yY, bY]), "round" !== QY.wire[0]) return null;
      const [, pY, ZY, fY, , oY] = QY.wire, KY = ZY / fY * 100;
      return (0, JY.jsxs)("div", {
        ref: qY,
        className: CY()("FortsTopBar", `You-${pY}`, `Phase-${oY}`),
        style: null === BY ? void 0 : {
          top: BY
        },
        children: [(0, JY.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, JY.jsx)(kY, {
            className: "FortsCrestIcon"
          }), (0, JY.jsx)("span", {
            children: HY("snowballFortsHud:ice")
          }), "Ice" === pY && (0, JY.jsx)("em", {
            children: HY("snowballFortsHud:you")
          })]
        }), (0, JY.jsx)(hQ, {
          team: "Ice",
          rows: ZY,
          leading: 2 * ZY > fY,
          move: QY.move
        }), (0, JY.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, JY.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${KY}%`
            }
          }), (0, JY.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${KY}%`
            }
          }, ZY)]
        }), (0, JY.jsx)(hQ, {
          team: "Snow",
          rows: fY - ZY,
          leading: 2 * ZY < fY,
          move: QY.move
        }), (0, JY.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, JY.jsx)(YQ, {
            className: "FortsCrestIcon"
          }), (0, JY.jsx)("span", {
            children: HY("snowballFortsHud:snow")
          }), "Snow" === pY && (0, JY.jsx)("em", {
            children: HY("snowballFortsHud:you")
          })]
        }), (0, JY.jsx)(wQ, {
          round: QY
        }), (0, JY.jsx)(oQ, {
          shown: lY,
          team: pY
        })]
      })
    }));

    function hQ(YY) {
      var QY, bY;
      let {
        team: lY,
        rows: HY,
        leading: vY,
        move: qY
      } = YY;
      const BY = (null === qY || void 0 === qY ? void 0 : qY.gainer) === lY ? qY : null,
        [yY, pY] = (0, VY.useState)(null !== (QY = null === BY || void 0 === BY ? void 0 : BY.key) && void 0 !== QY ? QY : 0),
        ZY = null !== BY && BY.key !== yY;
      return (0, JY.jsxs)("div", {
        className: CY()("FortsRowsHeld", lY, {
          Leading: vY
        }),
        children: [(0, JY.jsx)("b", {
          className: CY()({
            Gained: ZY
          }),
          children: HY
        }, `rows${null!==(bY=null===BY||void 0===BY?void 0:BY.key)&&void 0!==bY?bY:0}`), ZY && (0, JY.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            pY(BY.key)
          },
          children: ["+", BY.rows]
        }, `gain${BY.key}`)]
      })
    }

    function wQ(YY) {
      let {
        round: QY
      } = YY;
      const {
        t: bY
      } = (0, FY.B)(), lY = Math.max(0, Math.ceil((0, DY.e)(QY.endsAt)));
      if ("round" !== QY.wire[0]) return null;
      const HY = QY.wire[5],
        vY = "starting" === HY ? Math.ceil(QY.wire[4] / 1e3) : lY,
        qY = "starting" !== HY && lY <= 10;
      return (0, JY.jsxs)("div", {
        className: CY()("FortsClock", {
          Urgent: qY
        }),
        children: ["blizzard" === HY && (0, JY.jsx)("span", {
          className: "FortsClockTag",
          children: bY("snowballFortsHud:blizzard")
        }), "suddenDeath" === HY && (0, JY.jsx)("span", {
          className: "FortsClockTag",
          children: bY("snowballFortsHud:suddenDeath")
        }), (0, JY.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(vY / 60), ":", String(vY % 60).padStart(2, "0")]
        }, qY ? vY : "time")]
      })
    }
    const dQ = (0, VY.memo)((function(YY) {
      let {
        reticle: QY
      } = YY;
      return (0, JY.jsxs)("div", {
        className: "FortsReticle",
        ref: QY.bindElement,
        children: [(0, JY.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, JY.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, JY.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: rQ
            }
          }), (0, JY.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, JY.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, JY.jsx)(kY, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function gQ(YY) {
      let {
        self: QY,
        frozenByName: bY,
        markers: lY
      } = YY;
      const {
        t: HY
      } = (0, FY.B)(), vY = (0, DY.e)(QY.frozenEndsAt), qY = 0 !== QY.frozenEndsAt && vY > 0, BY = (0, DY.e)(QY.protectedEndsAt) > 0 && 0 !== QY.protectedEndsAt;
      return (0, eY.d)("FortsStateFrozen", qY), qY ? (0, JY.jsxs)("div", {
        className: CY()("FortsFrozen", {
          Thawing: QY.thawing
        }),
        children: [(0, JY.jsx)("div", {
          className: "FortsFrost"
        }), (0, JY.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, JY.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, JY.jsx)(kY, {
              className: "FortsFrozenIcon"
            }), HY("snowballFortsHud:frozen")]
          }), bY && (0, JY.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, JY.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: lY.bindArrow,
              children: "\u25b2"
            }), HY("snowballFortsHud:frozenBy", {
              name: SY(bY)
            })]
          }), (0, JY.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, JY.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, JY.jsx)("i", {
                style: {
                  animationDuration: `${QY.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*vY-QY.frozenMs)}ms`
                }
              }, QY.frozenEndsAt)
            }), (0, JY.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(vY)
            })]
          }), (0, JY.jsx)("div", {
            className: "FortsFrozenHint",
            children: QY.thawing ? HY("snowballFortsHud:thawing") : HY("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : BY ? (0, JY.jsx)("div", {
        className: "FortsSafe",
        children: HY("snowballFortsHud:safe")
      }) : null
    }
    const zQ = (0, VY.memo)((function(YY) {
      let {
        wire: QY,
        markers: bY
      } = YY;
      const {
        t: lY
      } = (0, FY.B)();
      return (0, JY.jsxs)("div", {
        ref: bY.bindRoot,
        className: "FortsMarkers",
        children: [(0, JY.jsxs)("div", {
          ref: bY.bindThawBar,
          className: "FortsThawBar",
          children: [(0, JY.jsx)("span", {
            children: lY("snowballFortsHud:thawingFriend")
          }), (0, JY.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, JY.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, JY.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, JY.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: QY.map(((YY, QY) => {
            let [lY] = YY;
            return "frozenFriend" === lY ? (0, JY.jsxs)("g", {
              ref: bY.bindRing(QY),
              children: [(0, JY.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, JY.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${lY}${QY}`) : null
          }))
        }), QY.map(((YY, QY) => {
          let [HY, , , , , , vY] = YY;
          return "crate" === HY ? (0, JY.jsx)(mQ, {
            ref: bY.bindMarker(QY),
            item: null !== vY && void 0 !== vY ? vY : ""
          }, `${HY}${QY}`) : "present" === HY ? (0, JY.jsxs)("div", {
            ref: bY.bindMarker(QY),
            className: "FortsMarker Kind-present",
            children: [(0, JY.jsx)(QQ, {
              className: "FortsMarkerIcon"
            }), (0, JY.jsx)("span", {
              children: lY("snowballFortsHud:grab")
            })]
          }, `${HY}${QY}`) : (0, JY.jsxs)("div", {
            ref: bY.bindMarker(QY),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, JY.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, JY.jsx)(kY, {
                className: "FortsMarkerIcon"
              }), (0, JY.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, JY.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, JY.jsx)("span", {
              className: "FortsThawOut",
              children: lY("snowballFortsHud:thaw")
            }), (0, JY.jsx)("span", {
              className: "FortsThawBlocked",
              children: lY("snowballFortsHud:thawBlocked")
            }), (0, JY.jsxs)("span", {
              className: "FortsThawIn",
              children: [lY("snowballFortsHud:thawStay"), " ", (0, JY.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${HY}${QY}`)
        }))]
      })
    }));

    function iQ(YY) {
      let {
        toast: QY,
        className: bY
      } = YY;
      const {
        t: lY
      } = (0, FY.B)(), HY = function(YY) {
        const [, QY] = (0, VY.useState)(0);
        (0, VY.useEffect)((() => {
          if (!YY) return;
          const bY = [YY.until, YY.until + mY].map((YY => window.setTimeout((() => {
            QY((YY => YY + 1))
          }), Math.max(0, YY - performance.now()))));
          return () => {
            for (const YY of bY) window.clearTimeout(YY)
          }
        }), [YY]);
        const bY = performance.now();
        if (!YY || bY >= YY.until + mY) return "hidden";
        return bY >= YY.until ? "leaving" : "shown"
      }(QY);
      if ("hidden" === HY || !QY) return null;
      const [, vY, qY, , BY] = QY.wire, {
        title: yY,
        detail: pY
      } = function(YY, QY) {
        switch (QY[0]) {
          case "countdown":
            return {
              title: String(QY[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: YY(aY[QY[1]].title), detail: YY("snowballFortsHud:toastMomentSoon", {
                seconds: QY[2]
              })
            };
          case "moment":
            return {
              title: YY(aY[QY[1]].title), detail: YY(aY[QY[1]].detail)
            };
          case "modifier": {
            const bY = MY[QY[1]];
            return {
              title: YY("snowballFortsHud:toastModifier", {
                name: YY(bY.name)
              }),
              detail: YY(bY.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: YY("streakLost" === QY[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: YY("snowballFortsHud:toastStreakEnded", {
                by: SY(QY[1]),
                name: SY(QY[2]),
                rows: QY[3]
              })
            };
          case "streakYou":
            return {
              title: YY("snowballFortsHud:toastStreakYou", {
                count: QY[1]
              }), detail: YY("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: QY[1] ? YY("snowballFortsHud:toastCrateFor", {
                team: YY(sY[QY[1]])
              }) : YY("snowballFortsHud:toastCrateDrop"), detail: YY(QY[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: YY("snowballFortsHud:toastAlreadyHaveItem", {
                item: YY(nY[QY[1]])
              }), detail: YY("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: YY(TY[QY[0]], {
                item: YY(nY[QY[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: YY("snowballFortsHud:toastEnemyHasItem", {
                name: SY(QY[1]),
                item: YY(nY[QY[2]])
              }), detail: YY("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === QY[1] ? YY("snowballFortsHud:toastMistletoeThawedOne") : YY("snowballFortsHud:toastMistletoeThawedMany", {
                count: QY[1]
              }), detail: YY("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return QY[2] ? {
              title: YY("snowballFortsHud:toastPresentForYou"),
              detail: YY("snowballFortsHud:toastPresentGrab", {
                rows: QY[3]
              })
            } : {
              title: YY("snowballFortsHud:toastPresentFor", {
                team: YY(sY[QY[1]])
              }),
              detail: YY("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: YY("snowballFortsHud:toastGotPresent"), detail: YY("snowballFortsHud:toastPresentMoves", {
                rows: QY[1]
              })
            };
          case "almostThere":
            return {
              title: YY("snowballFortsHud:toastAlmostThere"), detail: YY("snowballFortsHud:toastPushInto", {
                team: YY(sY[QY[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [bY, lY] = RY[QY[0]];
            return {
              title: YY(bY, {
                name: SY(QY[1])
              }),
              detail: YY(lY)
            }
          }
          default: {
            const [bY, lY] = XY[QY[0]];
            return {
              title: YY(bY),
              detail: lY ? YY(lY) : ""
            }
          }
        }
      }(lY, vY), ZY = (0, JY.jsxs)("div", {
        className: CY()(bY, `Tone-${qY}`, {
          Leaving: "leaving" === HY,
          HasIcon: !!BY
        }),
        children: [(0, JY.jsx)(yQ, {
          icon: BY,
          className: `${bY}Badge`
        }), (0, JY.jsxs)("div", {
          className: `${bY}Text`,
          children: [(0, JY.jsx)("div", {
            className: `${bY}Title`,
            children: yY
          }), pY && (0, JY.jsx)("div", {
            className: `${bY}Detail`,
            children: pY
          })]
        })]
      }, QY.key);
      return "FortsPlate" === bY ? (0, JY.jsx)("div", {
        className: CY()("FortsPlateWrap", {
          Leaving: "leaving" === HY
        }),
        children: ZY
      }, QY.key) : ZY
    }
    var uQ = bY(65734),
      OQ = bY(65978);
    const WQ = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class tQ {
      constructor(YY, QY, bY) {
        this.api = YY, this.localPlayerId = QY, this.store = bY, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = EQ(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = YY => {
          this.bar = YY ? {
            root: YY,
            fill: YY.querySelector(".FortsThawBarFill"),
            seconds: YY.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = YY => {
          this.root = YY, this.shownSelfFrozen = !1
        }, this.bindArrow = YY => {
          this.arrow = YY, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.WK = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = EQ()
        }, window.addEventListener("resize", this.WK)
      }
      bindMarker(YY) {
        let QY = this.refs.get(YY);
        return QY || (QY = QY => {
          this.shownFlags.delete(YY), this.shownEdgeDeg.delete(YY), QY ? this.markers.set(YY, {
            marker: QY,
            meter: QY.querySelector(".FortsThawMeterFill"),
            seconds: QY.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(YY)
        }, this.refs.set(YY, QY)), QY
      }
      bindRing(YY) {
        let QY = this.ringRefs.get(YY);
        return QY || (QY = QY => {
          QY ? this.rings.set(YY, {
            group: QY,
            paths: [...QY.querySelectorAll("path")]
          }) : this.rings.delete(YY)
        }, this.ringRefs.set(YY, QY)), QY
      }
      setTopBarBottom(YY) {
        this.topBarBottom = YY
      }
      refreshRootFont() {
        this.rootFontPx = EQ()
      }
      frame(YY) {
        const QY = (50 - YY.screenBandPct.y) / 100 * this.viewport.height,
          bY = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + QY
          },
          lY = this.api.checkValid(this.localPlayerId) ? this.api.PD(this.localPlayerId) : null,
          HY = performance.now(),
          qY = this.store.self.frozenEndsAt > HY;
        this.root && qY !== this.shownSelfFrozen && (this.shownSelfFrozen = qY, this.root.classList.toggle("SelfFrozen", qY)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((YY => {
          let [QY] = YY;
          return "frozenFriend" === QY
        })).length));
        let BY = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const VY = (this.touch ? 3 : 2.5) * this.rootFontPx,
          yY = this.store.markers.map(((YY, QY) => QY)).sort(((YY, QY) => {
            var bY, lY;
            return (null !== (bY = WQ[this.store.markers[YY][0]]) && void 0 !== bY ? bY : 9) - (null !== (lY = WQ[this.store.markers[QY][0]]) && void 0 !== lY ? lY : 9)
          }));
        for (const pY of yY) {
          const [QY, yY, ZY, fY, CY, oY] = this.store.markers[pY], FY = this.markers.get(pY);
          if (!FY) continue;
          this.target[0] = yY, this.target[1] = ZY + 3.3, this.target[2] = fY;
          const xY = YY.projectWorldPosToViewport(this.target),
            KY = null !== xY && void 0 !== xY ? xY : YY.projectWorldPosToScreenPos(this.target),
            eY = (0, OQ.e)({
              x: KY.x,
              y: KY.y,
              text: xY
            }, bY, this.viewport),
            DY = !xY || eY.x !== KY.x || eY.y !== KY.y;
          if (DY && this.touch && eY.y > 55 && (eY.x = Math.min(eY.x, 78)), DY) {
            this.spreadOnEdge(eY);
            const YY = Math.round(180 * Math.atan2((eY.y - 50) / 100 * this.viewport.height, (eY.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(pY) !== YY && (this.shownEdgeDeg.set(pY, YY), FY.marker.style.setProperty("--edgeDeg", 5 * YY + "deg"))
          }
          DY || this.spreadOnScreen(eY);
          const GY = !DY && Math.hypot((eY.x - 50) / 100 * this.viewport.width, (eY.y - 50) / 100 * this.viewport.height) < VY;
          if (this.showFlags(pY, FY.marker, DY, GY), (0, uQ.e)(FY.marker, Math.round(100 * eY.x) / 100, Math.round(100 * eY.y) / 100), "frozenFriend" === QY) {
            const QY = lY && !qY ? Math.hypot(lY[0] - yY, lY[2] - fY) : 1 / 0,
              bY = this.runThaw(pY, FY, QY <= vY, CY, oY, HY);
            QY <= vY && (BY = Math.max(BY, bY)), this.drawRing(pY, YY, yY, ZY, fY, QY)
          }
        }
        this.showBar(BY), this.turnArrow(YY.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.WK), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(YY, QY, bY, lY, HY, vY) {
        let BY = this.thaw.get(YY);
        BY || (BY = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(YY, BY)), bY && !BY.inRange && (BY.enteredAt = vY);
        let VY = 0;
        var yY;
        (HY && (VY = lY + (vY - this.store.markersAt) / qY * 100), bY && (VY = Math.max(VY, (vY - BY.enteredAt) / qY * 100)), VY = bY || HY ? Math.min(100, Math.max(VY, BY.shownPct)) : 0, bY !== BY.inRange && (BY.inRange = bY, QY.marker.classList.toggle("InRange", bY)), Math.round(VY) !== Math.round(BY.shownPct)) && (null === (yY = QY.meter) || void 0 === yY || yY.style.setProperty("stroke-dashoffset", String(100 - Math.round(VY))));
        BY.shownPct = VY;
        const pY = UQ(VY);
        return QY.seconds && pY !== BY.seconds && (BY.seconds = pY, QY.seconds.textContent = pY), VY
      }
      showFlags(YY, QY, bY, lY) {
        const HY = (bY ? 1 : 0) | (lY ? 2 : 0);
        this.shownFlags.get(YY) === HY && this.shownMarkerEls.get(YY) === QY || (this.shownFlags.set(YY, HY), this.shownMarkerEls.set(YY, QY), QY.classList.toggle("AtEdge", bY), QY.classList.toggle("NearCentre", lY))
      }
      spreadOnScreen(YY) {
        const {
          width: QY,
          height: bY
        } = this.viewport;
        for (let lY = 0; lY < 4; lY++) {
          const lY = this.screenPlaced.find((lY => Math.hypot((lY.x - YY.x) / 100 * QY, (lY.y - YY.y) / 100 * bY) < 52));
          if (!lY) break;
          const HY = YY.x >= lY.x ? 1 : -1;
          YY.x = Math.max(2, Math.min(98, lY.x + HY * (60 / QY) * 100))
        }
        this.screenPlaced.push({
          x: YY.x,
          y: YY.y
        })
      }
      spreadOnEdge(YY) {
        const {
          width: QY,
          height: bY
        } = this.viewport, lY = Math.abs(YY.x - 50) / 100 >= Math.abs(YY.y - 50) / 100 - .001 && (YY.x < 10 || YY.x > 90);
        for (let HY = 0; HY < 6; HY++) {
          if (!this.edgePlaced.some((lY => Math.hypot((lY.x - YY.x) / 100 * QY, (lY.y - YY.y) / 100 * bY) < 48))) break;
          lY ? YY.y = Math.min(90, YY.y + 48 / bY * 100) : YY.x = Math.min(90, YY.x + 48 / QY * 100)
        }
        this.edgePlaced.push({
          x: YY.x,
          y: YY.y
        })
      }
      showBar(YY) {
        var QY;
        if (!this.bar) return;
        const bY = Math.round(YY);
        if (bY === this.barShownPct) return;
        const lY = bY >= 0;
        if (lY !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", lY), this.barShownPct = bY, bY < 0) return;
        null === (QY = this.bar.fill) || void 0 === QY || QY.style.setProperty("transform", `scaleX(${bY/100})`);
        const HY = UQ(YY);
        this.bar.seconds && HY !== this.barSeconds && (this.barSeconds = HY, this.bar.seconds.textContent = HY)
      }
      keepThawFor(YY) {
        YY !== this.shownCount && (this.shownCount = YY, this.thaw.clear())
      }
      drawRing(YY, QY, bY, lY, HY, qY) {
        var BY;
        const VY = this.rings.get(YY);
        if (!VY) return;
        const yY = qY <= vY;
        VY.group.classList.contains("InRange") !== yY && VY.group.classList.toggle("InRange", yY);
        let pY = "";
        if (qY <= 24) {
          let YY = !1;
          for (let qY = 0; qY <= 40; qY++) {
            const BY = qY / 40 * Math.PI * 2;
            this.target[0] = bY + Math.cos(BY) * vY, this.target[1] = lY + .06, this.target[2] = HY + Math.sin(BY) * vY;
            const VY = QY.projectWorldPosToViewport(this.target);
            VY ? (pY += `${YY?"L":"M"}${VY.x.toFixed(2)} ${VY.y.toFixed(2)}`, YY = !0) : YY = !1
          }
        }
        if ((null === (BY = VY.paths[0]) || void 0 === BY ? void 0 : BY.getAttribute("d")) !== pY)
          for (const vY of VY.paths) vY.setAttribute("d", pY)
      }
      turnArrow(YY) {
        const [QY, bY, lY] = this.store.frozenBy;
        if (!this.arrow || !QY || !this.api.checkValid(this.localPlayerId)) return;
        const HY = this.api.PD(this.localPlayerId),
          vY = Math.round(180 * (Math.atan2(bY - HY[0], lY - HY[2]) - YY) / Math.PI);
        vY !== this.shownArrowDeg && (this.shownArrowDeg = vY, this.arrow.style.transform = `rotate(${vY}deg)`)
      }
    }
    const EQ = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      UQ = YY => `${Math.max(0,(100-YY)/100*1.5).toFixed(1)}s`;
    var NQ = bY(44686),
      IQ = bY(38244);
    const sQ = "FortsHudActive";
    class nQ {
      constructor(YY, QY, bY) {
        this.api = YY, this.localPlayerId = QY, this.store = bY, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = YY => {
          this.element = YY, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = YY => {
          let {
            duration: QY
          } = YY;
          if (!(QY >= 300) || !this.holdsLauncher()) return;
          const bY = performance.now();
          this.firedAt = bY, this.readyAt = bY + QY, this.fireMs = QY
        }, this.onTouchEnd = YY => {
          const QY = YY.changedTouches[0];
          QY && YY.target instanceof HTMLCanvasElement && (this.tap = {
            x: QY.clientX,
            y: QY.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(sQ), this.barToken = GY.n.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const YY = this.element;
        if (!YY) return;
        const QY = performance.now(),
          bY = this.store.self.frozenEndsAt > QY,
          lY = Math.max(0, this.readyAt - QY),
          HY = Math.round(48 * (1 - Math.min(1, lY / this.fireMs))) / 48;
        HY !== this.shownFill && (this.shownFill = HY, YY.style.setProperty("--fortsReload", String(HY)));
        const vY = 0 === lY;
        vY !== this.shownReady && (vY && !1 === this.shownReady && !bY && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = vY, YY.classList.toggle("Ready", vY)), bY !== this.shownFrozen && (this.shownFrozen = bY, YY.classList.toggle("Frozen", bY));
        const qY = (0, IQ.c)();
        qY !== this.shownTapAim && (this.shownTapAim = qY, YY.classList.toggle("TapAim", qY)), vY || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const BY = qY && this.tapPlaced && QY < this.tapShownUntil;
        BY !== this.shownTapVisible && (this.shownTapVisible = BY, YY.classList.toggle("TapShown", BY))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const YY = performance.now();
        if (!(this.store.self.frozenEndsAt > YY) && this.holdsLauncher()) {
          if ((0, IQ.c)()) {
            if (YY - this.tap.at > 150) return;
            this.placeAtTap()
          }
          YY >= this.readyAt - NQ.d || YY - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const YY of this.timers.values()) window.clearTimeout(YY);
        GY.n.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(sQ), this.element = null
      }
      holdsLauncher() {
        var YY;
        return "Snowball Launcher" === (null === (YY = this.api.wR(this.localPlayerId)) || void 0 === YY ? void 0 : YY.name)
      }
      placeAtTap() {
        const YY = this.element;
        YY && (this.tapPlaced = !0, YY.style.setProperty("--fortsTapX", `${this.tap.x}px`), YY.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(YY, QY) {
        const bY = this.element;
        bY && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + QY), bY.classList.remove(YY), bY.offsetWidth, bY.classList.add(YY), window.clearTimeout(this.timers.get(YY)), this.timers.set(YY, window.setTimeout((() => {
          bY.classList.remove(YY)
        }), QY)))
      }
    }
    class MQ {
      constructor(YY) {
        this.api = YY, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(YY, QY) {
        const bY = document.createElement("div");
        bY.className = "FortsSplat Froze", bY.hidden = !0;
        for (let HY = 0; HY < 8; HY++) {
          const YY = document.createElement("i");
          YY.style.rotate = 45 * HY + "deg", bY.append(YY)
        }
        const lY = document.createElement("b");
        lY.textContent = "FROZEN!", bY.append(lY), this.root.append(bY), this.splats.push({
          element: bY,
          victimId: YY,
          feet: QY,
          until: performance.now() + 800
        })
      }
      frame(YY) {
        if (0 === this.splats.length) return;
        const QY = performance.now();
        this.splats = this.splats.filter((bY => {
          var lY;
          if (QY >= bY.until) return bY.element.remove(), !1;
          const HY = null !== (lY = this.api.getPositionView(bY.victimId)) && void 0 !== lY ? lY : bY.feet;
          this.target[0] = HY[0], this.target[1] = HY[1] + 1.1, this.target[2] = HY[2];
          const vY = YY.projectWorldPosToViewport(this.target);
          return (0, uQ.h)(bY.element, !vY), vY && (0, uQ.e)(bY.element, vY.x, vY.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const aQ = {
      ...ZY.d,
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
    const XQ = function(YY, QY, bY, lY) {
      let {
        localPlayerId: HY
      } = lY;
      const vY = new IY;
      let qY = null,
        BY = null,
        ZY = null,
        fY = null,
        CY = null;
      return {
        onCreate: YY => {
          qY = new nQ(YY, HY, vY), BY = new tQ(YY, HY, vY), ZY = new MQ(YY), fY = new pY.e(YY, aQ), CY = (0, yY.X)((0, VY.createElement)(jQ, {
            store: vY,
            reticle: qY,
            markers: BY
          }))
        },
        onClose: () => {
          var YY, QY, bY, lY, HY;
          null === (YY = CY) || void 0 === YY || YY(), null === (QY = qY) || void 0 === QY || QY.dispose(), qY = null, null === (bY = BY) || void 0 === bY || bY.dispose(), BY = null, null === (lY = ZY) || void 0 === lY || lY.dispose(), ZY = null, null === (HY = fY) || void 0 === HY || HY.dispose(), fY = null, vY.dispose()
        },
        onAfterRender: (YY, QY) => {
          var bY, lY, HY, VY;
          null === (bY = qY) || void 0 === bY || bY.frame(), null === (lY = BY) || void 0 === lY || lY.frame(QY), null === (HY = ZY) || void 0 === HY || HY.frame(QY), null === (VY = fY) || void 0 === VY || VY.onAfterRender(QY.cameraPosition, function(YY) {
            const QY = YY.round.wire;
            return "round" !== QY[0] ? 0 : "blizzard" === QY[5] || "suddenDeath" === QY[5] ? 1 : .25
          }(vY))
        },
        onPlayerClick: YY => {
          var QY;
          YY === HY && (null === (QY = qY) || void 0 === QY || QY.clicked())
        },
        onReceivedMessageFromServer: (YY, QY) => {
          switch (YY) {
            case "fortsRound":
              vY.receiveRound(QY);
              break;
            case "fortsSelf":
              vY.receiveSelf(QY);
              break;
            case "fortsToast":
              vY.receiveToast(QY);
              break;
            case "fortsIntro":
              vY.receiveIntro(QY);
              break;
            case "fortsHit": {
              var bY, lY;
              const [YY, HY, vY, BY] = QY;
              null === (bY = qY) || void 0 === bY || bY.hit(), null === (lY = ZY) || void 0 === lY || lY.add(YY, [HY, vY, BY]);
              break
            }
            case "fortsFrozenBy":
              vY.receiveFrozenBy(QY);
              break;
            case "fortsMarkers":
              vY.receiveMarkers(QY);
              break;
            case "fortsBoard":
              vY.receiveBoard(QY);
              break;
            case "fortsItem":
              vY.receiveItem(QY);
              break;
            case "fortsRoundEnd":
              vY.receiveRoundEnd(QY)
          }
        }
      }
    }
  },
  65651: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(2596),
      HY = bY(65643),
      vY = bY(1418);

    function qY(YY) {
      let {
        status: QY,
        cards: bY
      } = YY;
      const qY = (0, lY.k)("localPlayerAlive");
      return (0, HY.l)() ? null : (0, vY.jsxs)(vY.Fragment, {
        children: [QY, qY && bY]
      })
    }
  },
  65658: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => xY,
      h: () => eY,
      k: () => oY,
      o: () => KY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1813),
      BY = bY(1587),
      VY = bY(38720),
      yY = bY(41727),
      pY = bY(16),
      ZY = bY(1517),
      fY = bY(1418);
    const CY = 10;

    function oY(YY) {
      let {
        waiting: QY,
        waitingFor: bY,
        startsAt: HY,
        lead: vY,
        children: qY
      } = YY;
      const [yY, pY] = (0, lY.useState)(null), [ZY, CY] = (0, lY.useState)(null), {
        top: oY
      } = (0, VY.N)(yY, ZY);
      return (0, fY.jsx)("div", {
        ref: CY,
        className: "LobbyStatusContainer",
        style: null === oY ? void 0 : {
          top: oY
        },
        children: (0, fY.jsxs)("div", {
          ref: pY,
          className: "LobbyStatus",
          children: [(0, fY.jsx)(FY, {
            waiting: QY,
            waitingFor: bY,
            startsAt: HY,
            lead: vY
          }), void 0 !== qY && (0, fY.jsx)(BY.c, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: qY
          })]
        })
      })
    }

    function FY(YY) {
      let {
        waiting: QY,
        waitingFor: bY,
        startsAt: lY,
        lead: HY
      } = YY;
      const {
        t: qY
      } = (0, ZY.B)(), VY = (0, yY.f)(QY ? 0 : lY);
      return (0, fY.jsxs)(BY.c, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== HY && (0, fY.jsx)("span", {
          className: "LobbyCountdownLead",
          children: HY
        }), QY && (0, fY.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === bY ? qY("clientGameLobby:waiting") : qY(1 === bY ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: bY
          })
        }), !QY && (0, fY.jsxs)(fY.Fragment, {
          children: [(0, fY.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: qY("clientGameLobby:startingIn")
          }), (0, fY.jsx)("span", {
            className: vY()("LobbyCountdownTime", {
              Soon: VY < CY
            }),
            children: (0, yY.c)(VY)
          })]
        })]
      })
    }

    function xY(YY) {
      let {
        count: QY,
        cap: bY,
        mine: lY,
        style: HY,
        label: qY,
        className: BY,
        title: VY
      } = YY;
      const {
        t: yY
      } = (0, ZY.B)();
      return (0, fY.jsxs)("span", {
        className: vY()("LobbyPad", BY, {
          Mine: lY,
          Full: QY >= bY
        }),
        style: HY,
        title: VY,
        children: [qY, (0, fY.jsx)("span", {
          className: "LobbyPadCount",
          children: yY("clientGameLobby:teamCount", {
            count: QY,
            cap: bY
          })
        })]
      })
    }

    function KY(YY) {
      let {
        onPad: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)(), {
        isTouchScreen: lY
      } = (0, pY.o)(["isTouchScreen"]);
      return (0, fY.jsx)("span", {
        className: "LobbyTeamHint",
        children: bY(lY ? "clientGameLobby:teamHintTouch" : QY ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function eY(YY) {
      let {
        count: QY,
        max: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)();
      return (0, fY.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, fY.jsx)(qY.e, {
          name: "user-group"
        }), lY("clientGameLobby:players", {
          count: QY,
          max: bY
        })]
      })
    }
  },
  65643: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => fY,
      g: () => xY,
      h: () => FY,
      k: () => CY,
      l: () => oY,
      m: () => ZY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(2596),
      BY = bY(4110),
      VY = bY(1587),
      yY = bY(1574),
      pY = bY(1418);

    function ZY() {
      const YY = (0, qY.k)("hiddenPlayerNames");
      return (0, lY.useCallback)((QY => "" === QY ? "" : (0, yY.g)(QY, YY)), [YY])
    }

    function fY(YY) {
      var QY;
      let {
        playerId: bY
      } = YY;
      const lY = null === (QY = (0, qY.k)("players").byId[bY]) || void 0 === QY ? void 0 : QY.cosmetics;
      return (0, pY.jsx)(BY.e, {
        cosmetics: null !== lY && void 0 !== lY ? lY : {}
      })
    }

    function CY() {
      return (0, qY.h)("players", (YY => YY.localId))
    }

    function oY() {
      return (0, qY.h)("connectedGame", (YY => YY.replay))
    }

    function FY(YY) {
      let {
        icon: QY,
        value: bY,
        label: lY,
        gold: HY = !1,
        surface: qY
      } = YY;
      return (0, pY.jsxs)(VY.c, {
        level: 2,
        surface: qY,
        className: "MatchStat",
        children: [(0, pY.jsxs)("b", {
          className: vY()("FullyFancyText", {
            Gold: HY
          }),
          children: [QY, bY]
        }), (0, pY.jsx)("span", {
          className: "SmallTextBold",
          children: lY
        })]
      })
    }

    function xY(YY) {
      let {
        children: QY
      } = YY;
      return (0, pY.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: QY
      })
    }
  },
  65734: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      h: () => vY
    });
    const lY = new WeakMap;

    function HY(YY) {
      let QY = lY.get(YY);
      return QY || (QY = {
        hidden: YY.hidden,
        x: NaN,
        y: NaN
      }, lY.set(YY, QY)), QY
    }

    function vY(YY, QY) {
      const bY = HY(YY);
      bY.hidden !== QY && (bY.hidden = QY, YY.hidden = QY)
    }

    function qY(YY, QY, bY) {
      const lY = HY(YY);
      lY.x === QY && lY.y === bY || (lY.x = QY, lY.y = bY, YY.style.translate = `${QY}vw ${bY}vh`)
    }
  },
  44686: (YY, QY, bY) => {
    function lY(YY) {
      return void 0 !== YY && null !== YY && YY > 0 ? YY : void 0
    }

    function HY(YY, QY) {
      var bY, HY;
      const vY = YY.msPerRound,
        qY = lY(QY.fireRate),
        BY = void 0 === qY ? void 0 : 60 / qY * 1e3,
        VY = null !== BY && void 0 !== BY ? BY : vY,
        yY = lY(QY.fireRateWithHeldTouch),
        pY = void 0 === yY ? VY : 60 / yY * 1e3,
        ZY = lY(QY.cadenceMs),
        fY = null !== (bY = null !== (HY = null !== ZY && void 0 !== ZY ? ZY : BY) && void 0 !== HY ? HY : YY.cadenceMs) && void 0 !== bY ? bY : vY,
        CY = void 0 !== (oY = QY.equipDelay) && null !== oY && oY >= 0 ? oY : void 0;
      var oY;
      const FY = QY => null !== CY && void 0 !== CY ? CY : QY || void 0 !== ZY ? void 0 : YY.equipDelay;
      return {
        mouseMs: VY,
        touchMs: pY,
        cadenceMs: fY,
        mouseEquipDelay: FY(void 0 !== qY),
        touchEquipDelay: FY(void 0 !== qY || void 0 !== yY)
      }
    }

    function vY(YY, QY) {
      return QY ? YY.touchMs : YY.mouseMs
    }
    bY.d(QY, {
      d: () => VY,
      g: () => BY,
      i: () => yY,
      m: () => qY,
      p: () => pY,
      q: () => ZY,
      t: () => vY,
      v: () => HY
    });
    const qY = 1e3 / bY(912).f.clientTicksPerSecond / 2,
      BY = 70,
      VY = 50,
      yY = 1.2;
    class pY {
      constructor(YY) {
        this.catchUpMs = YY, this.next = 0, this.restart = !0
      }
      arm(YY) {
        this.next = YY, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(YY) {
        return function(YY, QY) {
          return QY > YY - qY
        }(this.next, YY)
      }
      fired(YY, QY, bY) {
        const lY = this.restart ? YY : function(YY, QY, bY, lY, HY) {
          return !HY || QY - YY > Math.max(bY, lY) ? Math.max(YY, QY) : Math.max(YY, QY - (lY - qY))
        }(this.next, YY, QY, this.catchUpMs, bY);
        return this.follow(lY, QY), lY
      }
      follow(YY, QY) {
        this.next = YY + QY, this.restart = !1
      }
    }

    function ZY(YY, QY, bY) {
      const lY = bY - .9 * YY.cadenceMs,
        HY = QY ? YY.touchEquipDelay : YY.mouseEquipDelay;
      return {
        firstShotDue: void 0 === HY ? lY + vY(YY, QY) + qY : bY + Math.max(HY, qY),
        soundLastRoundFired: lY
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);