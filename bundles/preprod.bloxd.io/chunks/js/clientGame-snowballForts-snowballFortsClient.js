export const id = 35;
export const ids = [35];
export const modules = {
  64488: (TT, wT, NT) => {
    function dT(TT, wT, NT) {
      var dT;
      const {
        width: yT,
        height: rT
      } = NT, xT = null !== (dT = TT.text) && void 0 !== dT ? dT : TT, YT = (xT.x / 100 - .5) * yT, GT = (xT.y / 100 - .5) * rT, oT = yT / 2 - wT.x;
      if (null !== TT.text && Math.abs(YT) <= oT && GT >= wT.top - rT / 2 && GT <= rT / 2 - wT.bottom) return {
        x: xT.x,
        y: xT.y
      };
      const VT = Math.min(0 === YT ? 1 / 0 : oT / Math.abs(YT), GT > 0 ? (rT / 2 - wT.bottom) / GT : GT < 0 ? (wT.top - rT / 2) / GT : 1 / 0);
      return !Number.isFinite(VT) || VT < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + YT * VT / yT * 100,
        y: 50 + GT * VT / rT * 100
      }
    }
    NT.d(wT, {
      c: () => dT
    })
  },
  64163: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT
    });
    const dT = 1e3;

    function yT(TT, wT) {
      const NT = performance.now() + TT;
      return 0 !== wT && Math.abs(NT - wT) < dT ? wT : NT
    }
  },
  64846: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => Zw
    });
    let dT = function(TT) {
      return TT[TT.Info = 0] = "Info", TT[TT.Own = 1] = "Own", TT[TT.Present = 2] = "Present", TT[TT.Urgent = 3] = "Urgent", TT
    }({});
    const yT = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      rT = 2.5,
      xT = 1500,
      YT = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var GT = NT(78),
      oT = NT(4103),
      VT = NT(64583),
      hT = NT(64588),
      mT = NT(1318),
      WT = NT.n(mT),
      BT = NT(40474),
      FT = NT(1414),
      RT = NT(37589),
      ST = NT(1826);

    function AT(TT, wT) {
      (0, GT.useLayoutEffect)((() => {
        if (!wT) return;
        const NT = document.documentElement.classList;
        return NT.add(TT), () => {
          NT.remove(TT)
        }
      }), [TT, wT])
    }
    var DT = NT(40498),
      MT = NT(32),
      uT = NT(46),
      fT = NT(64163);
    const kT = 180,
      XT = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function UT(TT, wT, NT) {
      const [, , ...dT] = TT;
      return [wT, NT, ...dT]
    }

    function lT(TT, wT, NT) {
      const dT = JSON.stringify(wT.wire[1]),
        yT = TT.waiting.filter((TT => JSON.stringify(TT.wire[1]) !== dT)),
        rT = wT.wire[5],
        xT = yT.findIndex((TT => TT.wire[5] < rT)),
        YT = -1 === xT ? [...yT, wT] : [...yT.slice(0, xT), wT, ...yT.slice(xT)];
      if (YT.length > 4) {
        const TT = YT[YT.length - 1].wire[5];
        YT.splice(YT.findIndex((wT => wT.wire[5] === TT)), 1)
      }
      const {
        plate: GT
      } = TT, oT = null !== GT && GT.until > NT ? {
        ...GT,
        until: Math.max(NT, Math.min(GT.until, TT.plateShownAt + 1800))
      } : GT;
      return {
        ...TT,
        plate: oT,
        waiting: YT
      }
    }

    function bT(TT, wT) {
      let NT = TT;
      if (NT.big && wT >= NT.big.until + kT && (NT = {
          ...NT,
          big: null
        }), NT.plate && wT < NT.plate.until + kT) return NT;
      const dT = NT.waiting.filter((TT => wT - TT.at < 8e3));
      if (0 === dT.length) return null === NT.plate && 0 === NT.waiting.length ? NT : {
        ...NT,
        plate: null,
        waiting: []
      };
      const [yT, ...rT] = dT, xT = rT.length > 0 ? Math.min(yT.wire[3], 1800) : yT.wire[3];
      return {
        ...NT,
        plate: {
          ...yT,
          until: wT + xT
        },
        plateShownAt: wT,
        waiting: rT
      }
    }
    const gT = "fortsRoundChanged",
      eT = "fortsSelfChanged",
      LT = "fortsToastChanged",
      ET = "fortsMarkersChanged",
      iT = "fortsRoundEndChanged",
      cT = "fortsFrozenByChanged",
      KT = "fortsItemChanged",
      jT = "fortsBoardChanged",
      PT = "fortsIntroChanged",
      qT = ["", !1, 0, 0, [], null],
      zT = "snowballFortsHintsSeen";

    function sT() {
      var TT;
      return null !== (TT = uT.i.getItem(zT)) && void 0 !== TT ? TT : []
    }

    function aT(TT) {
      var wT;
      const NT = TT[1][0];
      return null !== (wT = yT.find((TT => TT === NT))) && void 0 !== wT ? wT : null
    }
    class pT {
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
        }, this.toasts = XT, this.intro = {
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
          wire: qT,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(TT) {
        const wT = "round" === TT[0] && "starting" !== TT[5] ? (0, fT.c)(TT[4], this.round.endsAt) : 0;
        this.round = {
          wire: TT,
          endsAt: wT,
          move: this.lineMove(TT)
        }, "round" === TT[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === TT[0] && this.receiveBoard(qT), MT.h.Xh(gT, this.round, !0)
      }
      lineMove(TT) {
        const wT = this.round.wire;
        if ("round" !== TT[0] || "starting" === TT[5]) return null;
        if ("round" !== wT[0] || "starting" === wT[5] || wT[2] === TT[2]) return this.round.move;
        const NT = TT[2] - wT[2],
          dT = NT > 0 ? "Ice" : "Snow",
          yT = Math.abs(NT),
          rT = performance.now(),
          xT = this.round.move,
          YT = (null === xT || void 0 === xT ? void 0 : xT.gainer) === dT && rT - this.moveAt < 100;
        return this.moveAt = rT, {
          gainer: dT,
          rows: YT ? xT.rows + yT : yT,
          key: ++this.moveKey
        }
      }
      receiveSelf(TT) {
        let [, , wT, NT, dT] = TT;
        const yT = performance.now(),
          rT = this.self.frozenEndsAt > yT;
        this.self = {
          frozenEndsAt: wT > 0 ? yT + wT : 0,
          frozenMs: wT > 0 ? rT ? this.self.frozenMs : wT : 1,
          thawing: NT,
          protectedEndsAt: dT > 0 ? yT + dT : 0
        }, MT.h.Xh(eT, this.self, !0)
      }
      receiveToast(TT) {
        const wT = this.unseenOnly(TT);
        wT && this.setToasts(function(TT, wT, NT, yT) {
          const rT = {
            wire: wT,
            key: NT,
            at: yT,
            until: yT + wT[3]
          };
          if ("big" === wT[0]) {
            if (wT[5] === dT.Urgent || yT - TT.lastBigAt >= 15e3) {
              const {
                big: wT
              } = TT;
              return bT({
                ...null !== wT && wT.until - yT > wT.wire[3] / 2 && wT.wire[5] !== dT.Urgent ? lT(TT, {
                  ...wT,
                  at: yT,
                  wire: UT(wT.wire, "plate", wT.wire[1])
                }, yT) : TT,
                big: rT,
                lastBigAt: yT
              }, yT)
            }
            return bT(lT(TT, {
              ...rT,
              wire: UT(wT, "plate", wT[1])
            }, yT), yT)
          }
          return bT(lT(TT, rT, yT), yT)
        }(this.toasts, wT, ++this.toastKey, performance.now()))
      }
      receiveIntro(TT) {
        let [wT, NT, dT, yT] = TT;
        this.intro = {
          map: wT,
          isNew: NT,
          modifier: dT,
          key: this.intro.key + 1,
          until: performance.now() + yT
        }, MT.h.Xh(PT, this.intro, !0)
      }
      receiveMarkers(TT) {
        this.markers = TT, this.markersAt = performance.now(), MT.h.Xh(ET, this.markers, !0)
      }
      receiveRoundEnd(TT) {
        const wT = "roundEnd" === TT[0] ? performance.now() + TT[6] : 0;
        this.roundEnd = {
          wire: TT,
          key: this.roundEnd.key + 1,
          closesAt: wT
        }, MT.h.Xh(iT, this.roundEnd, !0)
      }
      receiveItem(TT) {
        let [wT, NT, dT, yT] = TT;
        this.item = {
          item: wT,
          charges: NT,
          endsAt: performance.now() + dT,
          ms: Math.max(1, yT)
        }, MT.h.Xh(KT, this.item, !0)
      }
      receiveBoard(TT) {
        this.board = {
          wire: TT,
          startsAt: (0, fT.c)(TT[2], this.board.startsAt)
        }, MT.h.Xh(jT, this.board, !0)
      }
      receiveFrozenBy(TT) {
        this.frozenBy = TT, MT.h.Xh(cT, this.frozenBy, !0)
      }
      unseenOnly(TT) {
        const wT = aT(TT);
        return wT && sT().includes(wT) ? "warmGot" === wT ? UT(TT, TT[0], ["warmReady"]) : null : TT
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(TT) {
        var wT;
        window.clearTimeout(this.toastTimer);
        const {
          plate: NT
        } = TT;
        NT && NT.key !== (null === (wT = this.toasts.plate) || void 0 === wT ? void 0 : wT.key) && function(TT) {
          const wT = aT(TT),
            NT = sT();
          wT && !NT.includes(wT) && uT.i.setItem(zT, [...NT, wT])
        }(NT.wire), TT !== this.toasts && (this.toasts = TT, MT.h.Xh(LT, this.toasts, !0));
        const dT = function(TT) {
          const wT = [TT.big, TT.plate].filter((TT => null !== TT)).map((TT => TT.until + kT));
          return wT.length > 0 ? Math.min(...wT) : null
        }(TT);
        null !== dT && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(bT(this.toasts, performance.now()))
        }), Math.max(0, dT - performance.now())))
      }
    }
    const nT = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      vT = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      JT = {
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
      OT = {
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
      CT = {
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
      ZT = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      IT = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function tT(TT) {
      return TT.length > 12 ? `${TT.slice(0,12)}\u2026` : TT
    }
    var QT = NT(1513);

    function HT(TT) {
      let {
        className: wT
      } = TT;
      return (0, QT.jsx)("svg", {
        className: wT,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, QT.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((TT => (0, QT.jsxs)("g", {
            transform: `rotate(${TT})`,
            children: [(0, QT.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, QT.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, QT.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, TT)))
        })
      })
    }

    function Tw(TT) {
      let {
        className: wT
      } = TT;
      return (0, QT.jsxs)("svg", {
        className: wT,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, QT.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, QT.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, QT.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, QT.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, QT.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, QT.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, QT.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function ww(TT) {
      let {
        className: wT
      } = TT;
      return (0, QT.jsxs)("svg", {
        className: wT,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, QT.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, QT.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, QT.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, QT.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Nw(TT) {
      let {
        className: wT
      } = TT;
      return (0, QT.jsx)("svg", {
        className: wT,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, QT.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const dw = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      yw = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      rw = (0, GT.memo)((function(TT) {
        let {
          store: wT
        } = TT;
        const {
          t: NT
        } = (0, FT.G)(), dT = (0, ST.j)(iT, wT.roundEnd), yT = Math.max(0, Math.ceil((0, DT.e)(dT.closesAt))), {
          wire: rT
        } = dT, xT = "roundEnd" === rT[0];
        if (AT("FortsStateRoundOver", xT), !xT) return null;
        const [, YT, GT, oT, VT, hT, , mT, BT, RT] = rT, MT = function(TT, wT) {
          let [, , NT, dT, yT, , , , , , rT] = wT;
          if (!NT) return "suddenDeathTime" === rT ? TT("snowballFortsHud:decidedLevel") : "";
          const xT = TT(nT[NT]),
            YT = TT(nT["Ice" === NT ? "Snow" : "Ice"]),
            GT = "Ice" === NT ? dT : yT - dT;
          switch (rT) {
            case "fort":
              return TT("snowballFortsHud:decidedFort", {
                team: xT,
                loser: YT
              });
            case "ground":
              return TT("snowballFortsHud:decidedGround", {
                team: xT,
                won: GT,
                lost: yT - GT
              });
            case "suddenDeath":
              return TT("snowballFortsHud:decidedSuddenDeath", {
                team: xT
              });
            case "suddenDeathTime":
              return TT("snowballFortsHud:decidedSuddenDeathTime", {
                team: xT
              });
            case "teamLeft":
              return TT("snowballFortsHud:decidedTeamLeft", {
                team: xT,
                loser: YT
              });
            default:
              return TT("snowballFortsHud:teamWins", {
                team: xT
              })
          }
        }(NT, rT);
        return (0, QT.jsxs)("div", {
          className: WT()("FortsRoundEnd", `Result-${YT}`, GT && `Winner-${GT}`),
          children: [(0, QT.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, QT.jsx)("div", {
              className: "FortsRibbon",
              children: (0, QT.jsx)("span", {
                children: NT(dw[YT])
              })
            })
          }), MT && (0, QT.jsx)("div", {
            className: "FortsRoundEndSub",
            children: MT
          }), (0, QT.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, QT.jsx)(HT, {
              className: "FortsRoundEndCrest Ice"
            }), (0, QT.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, QT.jsx)("i", {
                style: {
                  width: oT / VT * 100 + "%"
                }
              }), (0, QT.jsx)("b", {
                style: {
                  left: oT / VT * 100 + "%"
                }
              })]
            }), (0, QT.jsx)(Tw, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, QT.jsx)("div", {
            className: "FortsRoundEndYou",
            children: NT("snowballFortsHud:youStats", {
              freezes: BT,
              thaws: RT
            })
          }), hT.length > 0 && (0, QT.jsx)("div", {
            className: "FortsAwards",
            children: hT.map((TT => {
              let [wT, dT, yT, rT] = TT;
              return (0, QT.jsxs)("div", {
                className: WT()("FortsAward", `Team-${rT}`),
                children: [(0, QT.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: NT(yw[wT].title)
                }), (0, QT.jsx)("div", {
                  className: WT()("FortsAwardName", {
                    Long: dT.length > 14
                  }),
                  children: dT
                }), (0, QT.jsx)("div", {
                  className: "FortsAwardValue",
                  children: NT(yw[wT].count, {
                    count: yT
                  })
                })]
              }, wT)
            }))
          }), (0, QT.jsxs)("div", {
            className: "FortsNextRound",
            children: [NT("snowballFortsHud:toLobby", {
              seconds: yT
            }), mT && (0, QT.jsx)("b", {
              children: NT("snowballFortsHud:nextMap", {
                map: mT
              })
            })]
          })]
        }, dT.key)
      }));
    var xw = NT(26),
      Yw = NT(1777);
    const Gw = {
      gift: {
        Icon: ww,
        fill: "Gold"
      },
      crate: {
        Icon: function(TT) {
          let {
            className: wT
          } = TT;
          return (0, QT.jsxs)("svg", {
            className: wT,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, QT.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, QT.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, QT.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, QT.jsx)("rect", {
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
        Icon: function(TT) {
          let {
            className: wT
          } = TT;
          return (0, QT.jsxs)("svg", {
            className: wT,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, QT.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, QT.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, QT.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, QT.jsx)("path", {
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
        Icon: function(TT) {
          let {
            className: wT
          } = TT;
          return (0, QT.jsxs)("svg", {
            className: wT,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, QT.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, QT.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, QT.jsx)("path", {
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
        Icon: function(TT) {
          let {
            className: wT
          } = TT;
          return (0, QT.jsxs)("svg", {
            className: wT,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, QT.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, QT.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, QT.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, QT.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, QT.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, QT.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, QT.jsx)("circle", {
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
        Icon: function(TT) {
          let {
            className: wT
          } = TT;
          return (0, QT.jsxs)("svg", {
            className: wT,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, QT.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, QT.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, QT.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, QT.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, QT.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, QT.jsx)("circle", {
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
        Icon: function(TT) {
          let {
            className: wT
          } = TT;
          return (0, QT.jsxs)("svg", {
            className: wT,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, QT.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, QT.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: HT,
        fill: "Ice"
      },
      snowman: {
        Icon: Tw,
        fill: "Ice"
      },
      star: {
        Icon: Nw,
        fill: "Pine"
      },
      wall: {
        Icon: function(TT) {
          let {
            className: wT
          } = TT;
          return (0, QT.jsxs)("svg", {
            className: wT,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, QT.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, QT.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function ow(TT) {
      let {
        icon: wT,
        className: NT
      } = TT;
      if (!wT || !(wT in Gw)) return null;
      const {
        Icon: dT,
        fill: yT
      } = Gw[wT];
      return (0, QT.jsx)("div", {
        className: `FortsBadge Fill-${yT}${NT?` ${NT}`:""}`,
        children: (0, QT.jsx)(dT, {})
      })
    }
    const Vw = "snowballFortsIntroShown";

    function hw(TT) {
      var wT;
      const NT = (0, ST.j)(PT, TT.intro),
        [dT, yT] = (0, GT.useState)(null);
      (0, GT.useEffect)((() => {
        var TT;
        const wT = performance.now();
        if (NT.until <= wT) return;
        const dT = null !== (TT = uT.i.getItem(Vw)) && void 0 !== TT ? TT : 0;
        uT.i.setItem(Vw, dT + 1);
        const rT = dT < 3;
        yT({
          view: NT,
          card: rT,
          until: rT ? wT + 11e3 : NT.until,
          closableAt: wT + 1e3
        })
      }), [NT]);
      return {
        shown: function(TT) {
          const [, wT] = (0, GT.useState)(0);
          return (0, GT.useEffect)((() => {
            const NT = TT - performance.now();
            if (NT <= 0) return;
            const dT = window.setTimeout((() => {
              wT((TT => TT + 1))
            }), NT);
            return () => {
              window.clearTimeout(dT)
            }
          }), [TT]), TT > performance.now()
        }(null !== (wT = null === dT || void 0 === dT ? void 0 : dT.until) && void 0 !== wT ? wT : 0) ? dT : null,
        close: (0, GT.useCallback)((() => {
          yT(null)
        }), [])
      }
    }

    function mw(TT) {
      let {
        view: wT
      } = TT;
      const {
        t: NT
      } = (0, FT.G)();
      return (0, QT.jsxs)(QT.Fragment, {
        children: [wT.map, wT.isNew && (0, QT.jsx)("span", {
          className: "FortsNewMap",
          children: NT("clientGameLobby:new")
        }), wT.modifier && `${wT.map?" \xb7 ":""}${NT(JT[wT.modifier].name)}`]
      })
    }

    function Ww(TT) {
      var wT, NT;
      let {
        shown: dT,
        team: yT,
        close: rT
      } = TT;
      const {
        t: xT
      } = (0, FT.G)(), {
        isTouchScreen: YT
      } = (0, xw.i)(["isTouchScreen"]), oT = (0, Yw.y)(), [VT, hT] = (0, GT.useState)(null), {
        top: mT
      } = (0, RT.F)(VT), BT = null !== (wT = null === dT || void 0 === dT ? void 0 : dT.card) && void 0 !== wT && wT;
      AT("FortsStateIntro", BT);
      const ST = null !== (NT = null === dT || void 0 === dT ? void 0 : dT.closableAt) && void 0 !== NT ? NT : 0;
      if ((0, GT.useEffect)((() => {
          if (!BT) return;
          const TT = () => {
            performance.now() >= ST && rT()
          };
          return window.addEventListener("pointerdown", TT, !0), () => {
            window.removeEventListener("pointerdown", TT, !0)
          }
        }), [BT, ST, rT]), !BT || !dT) return null;
      const DT = Boolean(dT.view.map || dT.view.modifier);
      return (0, QT.jsxs)("div", {
        ref: hT,
        className: WT()("FortsIntro", `Team-${yT}`),
        style: null === mT ? void 0 : {
          top: `max(${mT}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [DT && (0, QT.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, QT.jsx)(mw, {
            view: dT.view
          })
        }), (0, QT.jsx)("div", {
          className: "FortsIntroLead",
          children: xT("snowballFortsHud:youreOn")
        }), (0, QT.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === yT ? (0, QT.jsx)(HT, {
            className: "FortsIntroCrest"
          }) : (0, QT.jsx)(Tw, {
            className: "FortsIntroCrest"
          }), xT(nT[yT])]
        }), (0, QT.jsx)("div", {
          className: "FortsIntroGoal",
          children: xT("snowballFortsHud:introGoal")
        }), (0, QT.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, QT.jsx)(Fw, {
            icon: "snowflake",
            text: xT("snowballFortsHud:stepThrow")
          }), (0, QT.jsx)(Fw, {
            icon: "wall",
            text: xT("snowballFortsHud:stepBuild")
          }), (0, QT.jsx)(Fw, {
            icon: "snowman",
            text: xT("snowballFortsHud:stepThaw")
          })]
        }), !oT && (0, QT.jsx)("div", {
          className: "FortsIntroClose",
          children: xT(YT ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, dT.view.key)
    }

    function Bw(TT) {
      let {
        shown: wT,
        team: NT
      } = TT;
      const {
        t: dT
      } = (0, FT.G)();
      if (!wT || wT.card) return null;
      const yT = Boolean(wT.view.map || wT.view.modifier);
      return (0, QT.jsxs)("div", {
        className: WT()("FortsTeamChip", `Team-${NT}`),
        children: ["Ice" === NT ? (0, QT.jsx)(HT, {
          className: "FortsTeamChipCrest"
        }) : (0, QT.jsx)(Tw, {
          className: "FortsTeamChipCrest"
        }), (0, QT.jsx)("b", {
          children: dT(nT[NT])
        }), yT && (0, QT.jsx)("span", {
          children: (0, QT.jsx)(mw, {
            view: wT.view
          })
        })]
      }, wT.view.key)
    }

    function Fw(TT) {
      let {
        icon: wT,
        text: NT
      } = TT;
      return (0, QT.jsxs)("div", {
        className: "FortsStep",
        children: [(0, QT.jsx)(ow, {
          icon: wT,
          className: "FortsStepBadge"
        }), (0, QT.jsx)("span", {
          children: NT
        })]
      })
    }
    var Rw = NT(64172),
      Sw = NT(64177);

    function Aw(TT) {
      let {
        store: wT,
        roundOver: NT
      } = TT;
      const {
        t: dT
      } = (0, FT.G)(), {
        wire: yT,
        startsAt: rT
      } = (0, ST.j)(jT, wT.board), [xT, YT, , GT, , oT] = yT, VT = GT > 0;
      return !xT || NT && !VT ? null : (0, QT.jsx)(Rw.b, {
        status: (0, QT.jsx)(Sw.g, {
          waiting: VT,
          waitingFor: GT,
          startsAt: rT,
          lead: (0, QT.jsxs)(QT.Fragment, {
            children: [xT, YT && (0, QT.jsx)("span", {
              className: "FortsNewMap",
              children: dT("clientGameLobby:new")
            })]
          }),
          children: oT ? (0, QT.jsx)(Mw, {
            prize: oT
          }) : void 0
        }),
        cards: null
      })
    }

    function Dw(TT) {
      let {
        store: wT
      } = TT;
      const {
        t: NT
      } = (0, FT.G)(), dT = (0, ST.j)(jT, wT.board).wire[4];
      return 0 === dT.length ? null : (0, QT.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, QT.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, QT.jsx)(Nw, {
            className: "FortsStarBoardIcon"
          }), NT("snowballFortsHud:starBoard")]
        }), dT.map(((TT, wT) => {
          let [NT, dT] = TT;
          return (0, QT.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, QT.jsx)("b", {
              children: wT + 1
            }), (0, QT.jsx)("span", {
              children: NT
            }), (0, QT.jsxs)("em", {
              children: ["\u2b50 ", dT]
            })]
          }, NT)
        })), (0, QT.jsx)("div", {
          className: "FortsStarBoardHint",
          children: NT("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function Mw(TT) {
      let {
        prize: [wT, NT]
      } = TT;
      const {
        t: dT
      } = (0, FT.G)();
      return wT >= NT ? (0, QT.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, QT.jsx)(ww, {
          className: "FortsPrizeIcon"
        }), dT("snowballFortsHud:prizeEarned")]
      }) : (0, QT.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, QT.jsx)(ww, {
          className: "FortsPrizeIcon"
        }), (0, QT.jsx)("span", {
          children: dT("snowballFortsHud:prizeGoal", {
            target: NT
          })
        }), (0, QT.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, QT.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, QT.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: wT / NT * 100 + "%"
              }
            })
          }), (0, QT.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [wT, "/", NT]
          })]
        })]
      })
    }
    const uw = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function fw(TT) {
      let {
        store: wT
      } = TT;
      const {
        t: NT
      } = (0, FT.G)(), dT = (0, ST.j)(KT, wT.item), yT = (0, DT.e)(dT.endsAt);
      if (!dT.item || yT <= 0) return null;
      const rT = YT[dT.item];
      return (0, QT.jsxs)("div", {
        className: WT()("FortsItemChip", `Item-${dT.item}`),
        children: [(0, QT.jsx)(ow, {
          icon: dT.item,
          className: "FortsItemBadge"
        }), (0, QT.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, QT.jsxs)("div", {
            className: "FortsItemName",
            children: [NT(vT[dT.item]), rT > 0 && (0, QT.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: rT
              }, ((TT, wT) => (0, QT.jsx)("i", {
                className: WT()({
                  Spent: wT >= dT.charges
                })
              }, wT)))
            })]
          }), (0, QT.jsx)("div", {
            className: "FortsItemHint",
            children: NT(uw[dT.item])
          }), (0, QT.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, QT.jsx)("i", {
              style: {
                animationDuration: `${dT.ms}ms`,
                animationDelay: `${Math.round(1e3*yT-dT.ms)}ms`
              }
            })
          })]
        })]
      }, `${dT.item}${dT.endsAt}`)
    }
    const kw = (0, GT.forwardRef)((function(TT, wT) {
        let {
          item: NT
        } = TT;
        const {
          t: dT
        } = (0, FT.G)(), {
          Icon: yT,
          fill: rT
        } = Gw[NT && NT in Gw ? NT : "crate"];
        return (0, QT.jsxs)("div", {
          ref: wT,
          className: "FortsMarker Kind-crate",
          children: [(0, QT.jsx)("div", {
            className: `FortsCrateBadge Fill-${rT}`,
            children: (0, QT.jsx)(yT, {
              className: "FortsMarkerIcon"
            })
          }), (0, QT.jsx)("span", {
            children: dT(NT && NT in vT ? vT[NT] : "snowballFortsHud:grab")
          })]
        })
      })),
      Xw = "--fortsTopBarBottom",
      Uw = 2 * Math.PI * 15;

    function lw(TT) {
      let {
        store: wT,
        reticle: NT,
        markers: dT
      } = TT;
      const yT = (0, ST.j)(gT, wT.round),
        rT = (0, ST.j)(eT, wT.self),
        xT = (0, ST.j)(LT, wT.toasts),
        YT = (0, ST.j)(ET, wT.markers),
        GT = (0, ST.j)(cT, wT.frozenBy),
        oT = "roundEnd" === (0, ST.j)(iT, wT.roundEnd).wire[0],
        VT = "round" === yT.wire[0] ? yT.wire[1] : null,
        hT = hw(wT);
      return (0, QT.jsxs)(QT.Fragment, {
        children: [(0, QT.jsx)(iw, {
          wire: YT,
          markers: dT
        }), (0, QT.jsx)(Ew, {
          self: rT,
          frozenByName: GT[0],
          markers: dT
        }), (0, QT.jsx)(Lw, {
          reticle: NT
        }), VT && (0, QT.jsx)(Ww, {
          shown: hT.shown,
          team: VT,
          close: hT.close
        }), (0, QT.jsx)(rw, {
          store: wT
        }), (0, QT.jsx)(Kw, {
          toast: xT.big,
          className: "FortsBig"
        }), !oT && (0, QT.jsx)(bw, {
          round: yT,
          markers: dT,
          intro: hT.shown
        }), !VT && (0, QT.jsx)(Aw, {
          store: wT,
          roundOver: oT
        }), !VT && !oT && (0, QT.jsx)(Dw, {
          store: wT
        }), (0, QT.jsxs)(BT.g, {
          children: [(0, QT.jsx)(fw, {
            store: wT
          }), (0, QT.jsx)(Kw, {
            toast: xT.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const bw = (0, GT.memo)((function(TT) {
      let {
        round: wT,
        markers: NT,
        intro: dT
      } = TT;
      const {
        t: yT
      } = (0, FT.G)(), [rT, xT] = (0, GT.useState)(null), {
        top: YT
      } = (0, RT.F)(rT), oT = "round" === wT.wire[0] ? wT.wire[5] : null;
      if ((0, GT.useLayoutEffect)((() => {
          if (!rT) return;
          const TT = rT.querySelector(".FortsClock"),
            wT = () => {
              var wT, dT;
              const yT = (null !== TT && void 0 !== TT ? TT : rT).getBoundingClientRect().bottom;
              NT.setTopBarBottom(yT), NT.refreshRootFont();
              const xT = null !== (wT = null === (dT = rT.offsetParent) || void 0 === dT ? void 0 : dT.getBoundingClientRect().top) && void 0 !== wT ? wT : 0;
              document.documentElement.style.setProperty(Xw, `${Math.ceil(yT-xT)}px`)
            };
          wT();
          const dT = new ResizeObserver(wT);
          return dT.observe(rT), null === TT || void 0 === TT || TT.addEventListener("transitionend", wT), TT && dT.observe(TT), () => {
            dT.disconnect(), null === TT || void 0 === TT || TT.removeEventListener("transitionend", wT), NT.setTopBarBottom(0), document.documentElement.style.removeProperty(Xw)
          }
        }), [rT, YT, oT, NT]), "round" !== wT.wire[0]) return null;
      const [, VT, hT, mT, , BT] = wT.wire, ST = hT / mT * 100;
      return (0, QT.jsxs)("div", {
        ref: xT,
        className: WT()("FortsTopBar", `You-${VT}`, `Phase-${BT}`),
        style: null === YT ? void 0 : {
          top: YT
        },
        children: [(0, QT.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, QT.jsx)(HT, {
            className: "FortsCrestIcon"
          }), (0, QT.jsx)("span", {
            children: yT("snowballFortsHud:ice")
          }), "Ice" === VT && (0, QT.jsx)("em", {
            children: yT("snowballFortsHud:you")
          })]
        }), (0, QT.jsx)(gw, {
          team: "Ice",
          rows: hT,
          leading: 2 * hT > mT,
          move: wT.move
        }), (0, QT.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, QT.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${ST}%`
            }
          }), (0, QT.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${ST}%`
            }
          }, hT)]
        }), (0, QT.jsx)(gw, {
          team: "Snow",
          rows: mT - hT,
          leading: 2 * hT < mT,
          move: wT.move
        }), (0, QT.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, QT.jsx)(Tw, {
            className: "FortsCrestIcon"
          }), (0, QT.jsx)("span", {
            children: yT("snowballFortsHud:snow")
          }), "Snow" === VT && (0, QT.jsx)("em", {
            children: yT("snowballFortsHud:you")
          })]
        }), (0, QT.jsx)(ew, {
          round: wT
        }), (0, QT.jsx)(Bw, {
          shown: dT,
          team: VT
        })]
      })
    }));

    function gw(TT) {
      var wT, NT;
      let {
        team: dT,
        rows: yT,
        leading: rT,
        move: xT
      } = TT;
      const YT = (null === xT || void 0 === xT ? void 0 : xT.gainer) === dT ? xT : null,
        [oT, VT] = (0, GT.useState)(null !== (wT = null === YT || void 0 === YT ? void 0 : YT.key) && void 0 !== wT ? wT : 0),
        hT = null !== YT && YT.key !== oT;
      return (0, QT.jsxs)("div", {
        className: WT()("FortsRowsHeld", dT, {
          Leading: rT
        }),
        children: [(0, QT.jsx)("b", {
          className: WT()({
            Gained: hT
          }),
          children: yT
        }, `rows${null!==(NT=null===YT||void 0===YT?void 0:YT.key)&&void 0!==NT?NT:0}`), hT && (0, QT.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            VT(YT.key)
          },
          children: ["+", YT.rows]
        }, `gain${YT.key}`)]
      })
    }

    function ew(TT) {
      let {
        round: wT
      } = TT;
      const {
        t: NT
      } = (0, FT.G)(), dT = Math.max(0, Math.ceil((0, DT.e)(wT.endsAt)));
      if ("round" !== wT.wire[0]) return null;
      const yT = wT.wire[5],
        rT = "starting" === yT ? Math.ceil(wT.wire[4] / 1e3) : dT,
        xT = "starting" !== yT && dT <= 10;
      return (0, QT.jsxs)("div", {
        className: WT()("FortsClock", {
          Urgent: xT
        }),
        children: ["blizzard" === yT && (0, QT.jsx)("span", {
          className: "FortsClockTag",
          children: NT("snowballFortsHud:blizzard")
        }), "suddenDeath" === yT && (0, QT.jsx)("span", {
          className: "FortsClockTag",
          children: NT("snowballFortsHud:suddenDeath")
        }), (0, QT.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(rT / 60), ":", String(rT % 60).padStart(2, "0")]
        }, xT ? rT : "time")]
      })
    }
    const Lw = (0, GT.memo)((function(TT) {
      let {
        reticle: wT
      } = TT;
      return (0, QT.jsxs)("div", {
        className: "FortsReticle",
        ref: wT.bindElement,
        children: [(0, QT.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, QT.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, QT.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Uw
            }
          }), (0, QT.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, QT.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, QT.jsx)(HT, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function Ew(TT) {
      let {
        self: wT,
        frozenByName: NT,
        markers: dT
      } = TT;
      const {
        t: yT
      } = (0, FT.G)(), rT = (0, DT.e)(wT.frozenEndsAt), xT = 0 !== wT.frozenEndsAt && rT > 0, YT = (0, DT.e)(wT.protectedEndsAt) > 0 && 0 !== wT.protectedEndsAt;
      return AT("FortsStateFrozen", xT), xT ? (0, QT.jsxs)("div", {
        className: WT()("FortsFrozen", {
          Thawing: wT.thawing
        }),
        children: [(0, QT.jsx)("div", {
          className: "FortsFrost"
        }), (0, QT.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, QT.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, QT.jsx)(HT, {
              className: "FortsFrozenIcon"
            }), yT("snowballFortsHud:frozen")]
          }), NT && (0, QT.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, QT.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: dT.bindArrow,
              children: "\u25b2"
            }), yT("snowballFortsHud:frozenBy", {
              name: tT(NT)
            })]
          }), (0, QT.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, QT.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, QT.jsx)("i", {
                style: {
                  animationDuration: `${wT.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*rT-wT.frozenMs)}ms`
                }
              }, wT.frozenEndsAt)
            }), (0, QT.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(rT)
            })]
          }), (0, QT.jsx)("div", {
            className: "FortsFrozenHint",
            children: wT.thawing ? yT("snowballFortsHud:thawing") : yT("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : YT ? (0, QT.jsx)("div", {
        className: "FortsSafe",
        children: yT("snowballFortsHud:safe")
      }) : null
    }
    const iw = (0, GT.memo)((function(TT) {
      let {
        wire: wT,
        markers: NT
      } = TT;
      const {
        t: dT
      } = (0, FT.G)();
      return (0, QT.jsxs)("div", {
        ref: NT.bindRoot,
        className: "FortsMarkers",
        children: [(0, QT.jsxs)("div", {
          ref: NT.bindThawBar,
          className: "FortsThawBar",
          children: [(0, QT.jsx)("span", {
            children: dT("snowballFortsHud:thawingFriend")
          }), (0, QT.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, QT.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, QT.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, QT.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: wT.map(((TT, wT) => {
            let [dT] = TT;
            return "frozenFriend" === dT ? (0, QT.jsxs)("g", {
              ref: NT.bindRing(wT),
              children: [(0, QT.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, QT.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${dT}${wT}`) : null
          }))
        }), wT.map(((TT, wT) => {
          let [yT, , , , , , rT] = TT;
          return "crate" === yT ? (0, QT.jsx)(kw, {
            ref: NT.bindMarker(wT),
            item: null !== rT && void 0 !== rT ? rT : ""
          }, `${yT}${wT}`) : "present" === yT ? (0, QT.jsxs)("div", {
            ref: NT.bindMarker(wT),
            className: "FortsMarker Kind-present",
            children: [(0, QT.jsx)(ww, {
              className: "FortsMarkerIcon"
            }), (0, QT.jsx)("span", {
              children: dT("snowballFortsHud:grab")
            })]
          }, `${yT}${wT}`) : (0, QT.jsxs)("div", {
            ref: NT.bindMarker(wT),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, QT.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, QT.jsx)(HT, {
                className: "FortsMarkerIcon"
              }), (0, QT.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, QT.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, QT.jsx)("span", {
              className: "FortsThawOut",
              children: dT("snowballFortsHud:thaw")
            }), (0, QT.jsx)("span", {
              className: "FortsThawBlocked",
              children: dT("snowballFortsHud:thawBlocked")
            }), (0, QT.jsxs)("span", {
              className: "FortsThawIn",
              children: [dT("snowballFortsHud:thawStay"), " ", (0, QT.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${yT}${wT}`)
        }))]
      })
    }));

    function Kw(TT) {
      let {
        toast: wT,
        className: NT
      } = TT;
      const {
        t: dT
      } = (0, FT.G)(), yT = function(TT) {
        const [, wT] = (0, GT.useState)(0);
        (0, GT.useEffect)((() => {
          if (!TT) return;
          const NT = [TT.until, TT.until + kT].map((TT => window.setTimeout((() => {
            wT((TT => TT + 1))
          }), Math.max(0, TT - performance.now()))));
          return () => {
            for (const TT of NT) window.clearTimeout(TT)
          }
        }), [TT]);
        const NT = performance.now();
        if (!TT || NT >= TT.until + kT) return "hidden";
        return NT >= TT.until ? "leaving" : "shown"
      }(wT);
      if ("hidden" === yT || !wT) return null;
      const [, rT, xT, , YT] = wT.wire, {
        title: oT,
        detail: VT
      } = function(TT, wT) {
        switch (wT[0]) {
          case "countdown":
            return {
              title: String(wT[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: TT(OT[wT[1]].title), detail: TT("snowballFortsHud:toastMomentSoon", {
                seconds: wT[2]
              })
            };
          case "moment":
            return {
              title: TT(OT[wT[1]].title), detail: TT(OT[wT[1]].detail)
            };
          case "modifier": {
            const NT = JT[wT[1]];
            return {
              title: TT("snowballFortsHud:toastModifier", {
                name: TT(NT.name)
              }),
              detail: TT(NT.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: TT("streakLost" === wT[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: TT("snowballFortsHud:toastStreakEnded", {
                by: tT(wT[1]),
                name: tT(wT[2]),
                rows: wT[3]
              })
            };
          case "streakYou":
            return {
              title: TT("snowballFortsHud:toastStreakYou", {
                count: wT[1]
              }), detail: TT("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: wT[1] ? TT("snowballFortsHud:toastCrateFor", {
                team: TT(nT[wT[1]])
              }) : TT("snowballFortsHud:toastCrateDrop"), detail: TT(wT[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: TT("snowballFortsHud:toastAlreadyHaveItem", {
                item: TT(vT[wT[1]])
              }), detail: TT("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: TT(ZT[wT[0]], {
                item: TT(vT[wT[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: TT("snowballFortsHud:toastEnemyHasItem", {
                name: tT(wT[1]),
                item: TT(vT[wT[2]])
              }), detail: TT("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === wT[1] ? TT("snowballFortsHud:toastMistletoeThawedOne") : TT("snowballFortsHud:toastMistletoeThawedMany", {
                count: wT[1]
              }), detail: TT("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return wT[2] ? {
              title: TT("snowballFortsHud:toastPresentForYou"),
              detail: TT("snowballFortsHud:toastPresentGrab", {
                rows: wT[3]
              })
            } : {
              title: TT("snowballFortsHud:toastPresentFor", {
                team: TT(nT[wT[1]])
              }),
              detail: TT("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: TT("snowballFortsHud:toastGotPresent"), detail: TT("snowballFortsHud:toastPresentMoves", {
                rows: wT[1]
              })
            };
          case "almostThere":
            return {
              title: TT("snowballFortsHud:toastAlmostThere"), detail: TT("snowballFortsHud:toastPushInto", {
                team: TT(nT[wT[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [NT, dT] = IT[wT[0]];
            return {
              title: TT(NT, {
                name: tT(wT[1])
              }),
              detail: TT(dT)
            }
          }
          default: {
            const [NT, dT] = CT[wT[0]];
            return {
              title: TT(NT),
              detail: dT ? TT(dT) : ""
            }
          }
        }
      }(dT, rT), hT = (0, QT.jsxs)("div", {
        className: WT()(NT, `Tone-${xT}`, {
          Leaving: "leaving" === yT,
          HasIcon: !!YT
        }),
        children: [(0, QT.jsx)(ow, {
          icon: YT,
          className: `${NT}Badge`
        }), (0, QT.jsxs)("div", {
          className: `${NT}Text`,
          children: [(0, QT.jsx)("div", {
            className: `${NT}Title`,
            children: oT
          }), VT && (0, QT.jsx)("div", {
            className: `${NT}Detail`,
            children: VT
          })]
        })]
      }, wT.key);
      return "FortsPlate" === NT ? (0, QT.jsx)("div", {
        className: WT()("FortsPlateWrap", {
          Leaving: "leaving" === yT
        }),
        children: hT
      }, wT.key) : hT
    }
    var jw = NT(64257),
      Pw = NT(64488);
    const qw = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class zw {
      constructor(TT, wT, NT) {
        this.api = TT, this.localPlayerId = wT, this.store = NT, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = sw(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = TT => {
          this.bar = TT ? {
            root: TT,
            fill: TT.querySelector(".FortsThawBarFill"),
            seconds: TT.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = TT => {
          this.root = TT, this.shownSelfFrozen = !1
        }, this.bindArrow = TT => {
          this.arrow = TT, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.lD = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = sw()
        }, window.addEventListener("resize", this.lD)
      }
      bindMarker(TT) {
        let wT = this.refs.get(TT);
        return wT || (wT = wT => {
          this.shownFlags.delete(TT), this.shownEdgeDeg.delete(TT), wT ? this.markers.set(TT, {
            marker: wT,
            meter: wT.querySelector(".FortsThawMeterFill"),
            seconds: wT.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(TT)
        }, this.refs.set(TT, wT)), wT
      }
      bindRing(TT) {
        let wT = this.ringRefs.get(TT);
        return wT || (wT = wT => {
          wT ? this.rings.set(TT, {
            group: wT,
            paths: [...wT.querySelectorAll("path")]
          }) : this.rings.delete(TT)
        }, this.ringRefs.set(TT, wT)), wT
      }
      setTopBarBottom(TT) {
        this.topBarBottom = TT
      }
      refreshRootFont() {
        this.rootFontPx = sw()
      }
      frame(TT) {
        const wT = (50 - TT.screenBandPct.y) / 100 * this.viewport.height,
          NT = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + wT
          },
          dT = this.api.checkValid(this.localPlayerId) ? this.api.XM(this.localPlayerId) : null,
          yT = performance.now(),
          xT = this.store.self.frozenEndsAt > yT;
        this.root && xT !== this.shownSelfFrozen && (this.shownSelfFrozen = xT, this.root.classList.toggle("SelfFrozen", xT)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((TT => {
          let [wT] = TT;
          return "frozenFriend" === wT
        })).length));
        let YT = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const GT = (this.touch ? 3 : 2.5) * this.rootFontPx,
          oT = this.store.markers.map(((TT, wT) => wT)).sort(((TT, wT) => {
            var NT, dT;
            return (null !== (NT = qw[this.store.markers[TT][0]]) && void 0 !== NT ? NT : 9) - (null !== (dT = qw[this.store.markers[wT][0]]) && void 0 !== dT ? dT : 9)
          }));
        for (const VT of oT) {
          const [wT, oT, hT, mT, WT, BT] = this.store.markers[VT], FT = this.markers.get(VT);
          if (!FT) continue;
          this.target[0] = oT, this.target[1] = hT + 3.3, this.target[2] = mT;
          const RT = TT.projectWorldPosToViewport(this.target),
            ST = null !== RT && void 0 !== RT ? RT : TT.projectWorldPosToScreenPos(this.target),
            AT = (0, Pw.c)({
              x: ST.x,
              y: ST.y,
              text: RT
            }, NT, this.viewport),
            DT = !RT || AT.x !== ST.x || AT.y !== ST.y;
          if (DT && this.touch && AT.y > 55 && (AT.x = Math.min(AT.x, 78)), DT) {
            this.spreadOnEdge(AT);
            const TT = Math.round(180 * Math.atan2((AT.y - 50) / 100 * this.viewport.height, (AT.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(VT) !== TT && (this.shownEdgeDeg.set(VT, TT), FT.marker.style.setProperty("--edgeDeg", 5 * TT + "deg"))
          }
          DT || this.spreadOnScreen(AT);
          const MT = !DT && Math.hypot((AT.x - 50) / 100 * this.viewport.width, (AT.y - 50) / 100 * this.viewport.height) < GT;
          if (this.showFlags(VT, FT.marker, DT, MT), (0, jw.d)(FT.marker, Math.round(100 * AT.x) / 100, Math.round(100 * AT.y) / 100), "frozenFriend" === wT) {
            const wT = dT && !xT ? Math.hypot(dT[0] - oT, dT[2] - mT) : 1 / 0,
              NT = this.runThaw(VT, FT, wT <= rT, WT, BT, yT);
            wT <= rT && (YT = Math.max(YT, NT)), this.drawRing(VT, TT, oT, hT, mT, wT)
          }
        }
        this.showBar(YT), this.turnArrow(TT.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.lD), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(TT, wT, NT, dT, yT, rT) {
        let YT = this.thaw.get(TT);
        YT || (YT = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(TT, YT)), NT && !YT.inRange && (YT.enteredAt = rT);
        let GT = 0;
        var oT;
        (yT && (GT = dT + (rT - this.store.markersAt) / xT * 100), NT && (GT = Math.max(GT, (rT - YT.enteredAt) / xT * 100)), GT = NT || yT ? Math.min(100, Math.max(GT, YT.shownPct)) : 0, NT !== YT.inRange && (YT.inRange = NT, wT.marker.classList.toggle("InRange", NT)), Math.round(GT) !== Math.round(YT.shownPct)) && (null === (oT = wT.meter) || void 0 === oT || oT.style.setProperty("stroke-dashoffset", String(100 - Math.round(GT))));
        YT.shownPct = GT;
        const VT = aw(GT);
        return wT.seconds && VT !== YT.seconds && (YT.seconds = VT, wT.seconds.textContent = VT), GT
      }
      showFlags(TT, wT, NT, dT) {
        const yT = (NT ? 1 : 0) | (dT ? 2 : 0);
        this.shownFlags.get(TT) === yT && this.shownMarkerEls.get(TT) === wT || (this.shownFlags.set(TT, yT), this.shownMarkerEls.set(TT, wT), wT.classList.toggle("AtEdge", NT), wT.classList.toggle("NearCentre", dT))
      }
      spreadOnScreen(TT) {
        const {
          width: wT,
          height: NT
        } = this.viewport;
        for (let dT = 0; dT < 4; dT++) {
          const dT = this.screenPlaced.find((dT => Math.hypot((dT.x - TT.x) / 100 * wT, (dT.y - TT.y) / 100 * NT) < 52));
          if (!dT) break;
          const yT = TT.x >= dT.x ? 1 : -1;
          TT.x = Math.max(2, Math.min(98, dT.x + yT * (60 / wT) * 100))
        }
        this.screenPlaced.push({
          x: TT.x,
          y: TT.y
        })
      }
      spreadOnEdge(TT) {
        const {
          width: wT,
          height: NT
        } = this.viewport, dT = Math.abs(TT.x - 50) / 100 >= Math.abs(TT.y - 50) / 100 - .001 && (TT.x < 10 || TT.x > 90);
        for (let yT = 0; yT < 6; yT++) {
          if (!this.edgePlaced.some((dT => Math.hypot((dT.x - TT.x) / 100 * wT, (dT.y - TT.y) / 100 * NT) < 48))) break;
          dT ? TT.y = Math.min(90, TT.y + 48 / NT * 100) : TT.x = Math.min(90, TT.x + 48 / wT * 100)
        }
        this.edgePlaced.push({
          x: TT.x,
          y: TT.y
        })
      }
      showBar(TT) {
        var wT;
        if (!this.bar) return;
        const NT = Math.round(TT);
        if (NT === this.barShownPct) return;
        const dT = NT >= 0;
        if (dT !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", dT), this.barShownPct = NT, NT < 0) return;
        null === (wT = this.bar.fill) || void 0 === wT || wT.style.setProperty("transform", `scaleX(${NT/100})`);
        const yT = aw(TT);
        this.bar.seconds && yT !== this.barSeconds && (this.barSeconds = yT, this.bar.seconds.textContent = yT)
      }
      keepThawFor(TT) {
        TT !== this.shownCount && (this.shownCount = TT, this.thaw.clear())
      }
      drawRing(TT, wT, NT, dT, yT, xT) {
        var YT;
        const GT = this.rings.get(TT);
        if (!GT) return;
        const oT = xT <= rT;
        GT.group.classList.contains("InRange") !== oT && GT.group.classList.toggle("InRange", oT);
        let VT = "";
        if (xT <= 24) {
          let TT = !1;
          for (let xT = 0; xT <= 40; xT++) {
            const YT = xT / 40 * Math.PI * 2;
            this.target[0] = NT + Math.cos(YT) * rT, this.target[1] = dT + .06, this.target[2] = yT + Math.sin(YT) * rT;
            const GT = wT.projectWorldPosToViewport(this.target);
            GT ? (VT += `${TT?"L":"M"}${GT.x.toFixed(2)} ${GT.y.toFixed(2)}`, TT = !0) : TT = !1
          }
        }
        if ((null === (YT = GT.paths[0]) || void 0 === YT ? void 0 : YT.getAttribute("d")) !== VT)
          for (const rT of GT.paths) rT.setAttribute("d", VT)
      }
      turnArrow(TT) {
        const [wT, NT, dT] = this.store.frozenBy;
        if (!this.arrow || !wT || !this.api.checkValid(this.localPlayerId)) return;
        const yT = this.api.XM(this.localPlayerId),
          rT = Math.round(180 * (Math.atan2(NT - yT[0], dT - yT[2]) - TT) / Math.PI);
        rT !== this.shownArrowDeg && (this.shownArrowDeg = rT, this.arrow.style.transform = `rotate(${rT}deg)`)
      }
    }
    const sw = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      aw = TT => `${Math.max(0,(100-TT)/100*1.5).toFixed(1)}s`;
    var pw = NT(43229),
      nw = NT(37289);
    const vw = "FortsHudActive";
    class Jw {
      constructor(TT, wT, NT) {
        this.api = TT, this.localPlayerId = wT, this.store = NT, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = TT => {
          this.element = TT, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = TT => {
          let {
            duration: wT
          } = TT;
          if (!(wT >= 300) || !this.holdsLauncher()) return;
          const NT = performance.now();
          this.firedAt = NT, this.readyAt = NT + wT, this.fireMs = wT
        }, this.onTouchEnd = TT => {
          const wT = TT.changedTouches[0];
          wT && TT.target instanceof HTMLCanvasElement && (this.tap = {
            x: wT.clientX,
            y: wT.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(vw), this.barToken = MT.h.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const TT = this.element;
        if (!TT) return;
        const wT = performance.now(),
          NT = this.store.self.frozenEndsAt > wT,
          dT = Math.max(0, this.readyAt - wT),
          yT = Math.round(48 * (1 - Math.min(1, dT / this.fireMs))) / 48;
        yT !== this.shownFill && (this.shownFill = yT, TT.style.setProperty("--fortsReload", String(yT)));
        const rT = 0 === dT;
        rT !== this.shownReady && (rT && !1 === this.shownReady && !NT && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = rT, TT.classList.toggle("Ready", rT)), NT !== this.shownFrozen && (this.shownFrozen = NT, TT.classList.toggle("Frozen", NT));
        const xT = (0, nw.e)();
        xT !== this.shownTapAim && (this.shownTapAim = xT, TT.classList.toggle("TapAim", xT)), rT || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const YT = xT && this.tapPlaced && wT < this.tapShownUntil;
        YT !== this.shownTapVisible && (this.shownTapVisible = YT, TT.classList.toggle("TapShown", YT))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const TT = performance.now();
        if (!(this.store.self.frozenEndsAt > TT) && this.holdsLauncher()) {
          if ((0, nw.e)()) {
            if (TT - this.tap.at > 150) return;
            this.placeAtTap()
          }
          TT >= this.readyAt - pw.c || TT - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const TT of this.timers.values()) window.clearTimeout(TT);
        MT.h.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(vw), this.element = null
      }
      holdsLauncher() {
        var TT;
        return "Snowball Launcher" === (null === (TT = this.api.nH(this.localPlayerId)) || void 0 === TT ? void 0 : TT.name)
      }
      placeAtTap() {
        const TT = this.element;
        TT && (this.tapPlaced = !0, TT.style.setProperty("--fortsTapX", `${this.tap.x}px`), TT.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(TT, wT) {
        const NT = this.element;
        NT && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + wT), NT.classList.remove(TT), NT.offsetWidth, NT.classList.add(TT), window.clearTimeout(this.timers.get(TT)), this.timers.set(TT, window.setTimeout((() => {
          NT.classList.remove(TT)
        }), wT)))
      }
    }
    class Ow {
      constructor(TT) {
        this.api = TT, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(TT, wT) {
        const NT = document.createElement("div");
        NT.className = "FortsSplat Froze", NT.hidden = !0;
        for (let yT = 0; yT < 8; yT++) {
          const TT = document.createElement("i");
          TT.style.rotate = 45 * yT + "deg", NT.append(TT)
        }
        const dT = document.createElement("b");
        dT.textContent = "FROZEN!", NT.append(dT), this.root.append(NT), this.splats.push({
          element: NT,
          victimId: TT,
          feet: wT,
          until: performance.now() + 800
        })
      }
      frame(TT) {
        if (0 === this.splats.length) return;
        const wT = performance.now();
        this.splats = this.splats.filter((NT => {
          var dT;
          if (wT >= NT.until) return NT.element.remove(), !1;
          const yT = null !== (dT = this.api.getPositionView(NT.victimId)) && void 0 !== dT ? dT : NT.feet;
          this.target[0] = yT[0], this.target[1] = yT[1] + 1.1, this.target[2] = yT[2];
          const rT = TT.projectWorldPosToViewport(this.target);
          return (0, jw.e)(NT.element, !rT), rT && (0, jw.d)(NT.element, rT.x, rT.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const Cw = {
      ...hT.f,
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
    const Zw = function(TT, wT, NT, dT) {
      let {
        localPlayerId: yT
      } = dT;
      const rT = new pT;
      let xT = null,
        YT = null,
        hT = null,
        mT = null,
        WT = null;
      return {
        onCreate: TT => {
          xT = new Jw(TT, yT, rT), YT = new zw(TT, yT, rT), hT = new Ow(TT), mT = new VT.e(TT, Cw), WT = (0, oT.W)((0, GT.createElement)(lw, {
            store: rT,
            reticle: xT,
            markers: YT
          }))
        },
        onClose: () => {
          var TT, wT, NT, dT, yT;
          null === (TT = WT) || void 0 === TT || TT(), null === (wT = xT) || void 0 === wT || wT.dispose(), xT = null, null === (NT = YT) || void 0 === NT || NT.dispose(), YT = null, null === (dT = hT) || void 0 === dT || dT.dispose(), hT = null, null === (yT = mT) || void 0 === yT || yT.dispose(), mT = null, rT.dispose()
        },
        onAfterRender: (TT, wT) => {
          var NT, dT, yT, GT;
          null === (NT = xT) || void 0 === NT || NT.frame(), null === (dT = YT) || void 0 === dT || dT.frame(wT), null === (yT = hT) || void 0 === yT || yT.frame(wT), null === (GT = mT) || void 0 === GT || GT.onAfterRender(wT.cameraPosition, function(TT) {
            const wT = TT.round.wire;
            return "round" !== wT[0] ? 0 : "blizzard" === wT[5] || "suddenDeath" === wT[5] ? 1 : .25
          }(rT))
        },
        onPlayerClick: TT => {
          var wT;
          TT === yT && (null === (wT = xT) || void 0 === wT || wT.clicked())
        },
        onReceivedMessageFromServer: (TT, wT) => {
          switch (TT) {
            case "fortsRound":
              rT.receiveRound(wT);
              break;
            case "fortsSelf":
              rT.receiveSelf(wT);
              break;
            case "fortsToast":
              rT.receiveToast(wT);
              break;
            case "fortsIntro":
              rT.receiveIntro(wT);
              break;
            case "fortsHit": {
              var NT, dT;
              const [TT, yT, rT, YT] = wT;
              null === (NT = xT) || void 0 === NT || NT.hit(), null === (dT = hT) || void 0 === dT || dT.add(TT, [yT, rT, YT]);
              break
            }
            case "fortsFrozenBy":
              rT.receiveFrozenBy(wT);
              break;
            case "fortsMarkers":
              rT.receiveMarkers(wT);
              break;
            case "fortsBoard":
              rT.receiveBoard(wT);
              break;
            case "fortsItem":
              rT.receiveItem(wT);
              break;
            case "fortsRoundEnd":
              rT.receiveRoundEnd(wT)
          }
        }
      }
    }
  },
  64172: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(2541),
      yT = NT(64150),
      rT = NT(1513);

    function xT(TT) {
      let {
        status: wT,
        cards: NT
      } = TT;
      const xT = (0, dT.m)("localPlayerAlive");
      return (0, yT.j)() ? null : (0, rT.jsxs)(rT.Fragment, {
        children: [wT, xT && NT]
      })
    }
  },
  64177: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => RT,
      e: () => AT,
      g: () => BT,
      h: () => ST
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1763),
      YT = NT(1501),
      GT = NT(37589),
      oT = NT(40498),
      VT = NT(26),
      hT = NT(1414),
      mT = NT(1513);
    const WT = 10;

    function BT(TT) {
      let {
        waiting: wT,
        waitingFor: NT,
        startsAt: yT,
        lead: rT,
        children: xT
      } = TT;
      const [oT, VT] = (0, dT.useState)(null), [hT, WT] = (0, dT.useState)(null), {
        top: BT
      } = (0, GT.F)(oT, hT);
      return (0, mT.jsx)("div", {
        ref: WT,
        className: "LobbyStatusContainer",
        style: null === BT ? void 0 : {
          top: BT
        },
        children: (0, mT.jsxs)("div", {
          ref: VT,
          className: "LobbyStatus",
          children: [(0, mT.jsx)(FT, {
            waiting: wT,
            waitingFor: NT,
            startsAt: yT,
            lead: rT
          }), void 0 !== xT && (0, mT.jsx)(YT.d, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: xT
          })]
        })
      })
    }

    function FT(TT) {
      let {
        waiting: wT,
        waitingFor: NT,
        startsAt: dT,
        lead: yT
      } = TT;
      const {
        t: xT
      } = (0, hT.G)(), GT = (0, oT.i)(wT ? 0 : dT);
      return (0, mT.jsxs)(YT.d, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== yT && (0, mT.jsx)("span", {
          className: "LobbyCountdownLead",
          children: yT
        }), wT && (0, mT.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === NT ? xT("clientGameLobby:waiting") : xT(1 === NT ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: NT
          })
        }), !wT && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: xT("clientGameLobby:startingIn")
          }), (0, mT.jsx)("span", {
            className: rT()("LobbyCountdownTime", {
              Soon: GT < WT
            }),
            children: (0, oT.b)(GT)
          })]
        })]
      })
    }

    function RT(TT) {
      let {
        count: wT,
        cap: NT,
        mine: dT,
        style: yT,
        label: xT,
        className: YT,
        title: GT
      } = TT;
      const {
        t: oT
      } = (0, hT.G)();
      return (0, mT.jsxs)("span", {
        className: rT()("LobbyPad", YT, {
          Mine: dT,
          Full: wT >= NT
        }),
        style: yT,
        title: GT,
        children: [xT, (0, mT.jsx)("span", {
          className: "LobbyPadCount",
          children: oT("clientGameLobby:teamCount", {
            count: wT,
            cap: NT
          })
        })]
      })
    }

    function ST(TT) {
      let {
        onPad: wT
      } = TT;
      const {
        t: NT
      } = (0, hT.G)(), {
        isTouchScreen: dT
      } = (0, VT.i)(["isTouchScreen"]);
      return (0, mT.jsx)("span", {
        className: "LobbyTeamHint",
        children: NT(dT ? "clientGameLobby:teamHintTouch" : wT ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function AT(TT) {
      let {
        count: wT,
        max: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)();
      return (0, mT.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, mT.jsx)(xT.d, {
          name: "user-group"
        }), dT("clientGameLobby:players", {
          count: wT,
          max: NT
        })]
      })
    }
  },
  64150: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => mT,
      c: () => RT,
      e: () => FT,
      g: () => WT,
      j: () => BT,
      l: () => hT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(2541),
      YT = NT(4026),
      GT = NT(1501),
      oT = NT(1487),
      VT = NT(1513);

    function hT() {
      const TT = (0, xT.m)("hiddenPlayerNames");
      return (0, dT.useCallback)((wT => "" === wT ? "" : (0, oT.f)(wT, TT)), [TT])
    }

    function mT(TT) {
      var wT;
      let {
        playerId: NT
      } = TT;
      const dT = null === (wT = (0, xT.m)("players").byId[NT]) || void 0 === wT ? void 0 : wT.cosmetics;
      return (0, VT.jsx)(YT.d, {
        cosmetics: null !== dT && void 0 !== dT ? dT : {}
      })
    }

    function WT() {
      return (0, xT.i)("players", (TT => TT.localId))
    }

    function BT() {
      return (0, xT.i)("connectedGame", (TT => TT.replay))
    }

    function FT(TT) {
      let {
        icon: wT,
        value: NT,
        label: dT,
        gold: yT = !1,
        surface: xT
      } = TT;
      return (0, VT.jsxs)(GT.d, {
        level: 2,
        surface: xT,
        className: "MatchStat",
        children: [(0, VT.jsxs)("b", {
          className: rT()("FullyFancyText", {
            Gold: yT
          }),
          children: [wT, NT]
        }), (0, VT.jsx)("span", {
          className: "SmallTextBold",
          children: dT
        })]
      })
    }

    function RT(TT) {
      let {
        children: wT
      } = TT;
      return (0, VT.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: wT
      })
    }
  },
  64257: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      e: () => rT
    });
    const dT = new WeakMap;

    function yT(TT) {
      let wT = dT.get(TT);
      return wT || (wT = {
        hidden: TT.hidden,
        x: NaN,
        y: NaN
      }, dT.set(TT, wT)), wT
    }

    function rT(TT, wT) {
      const NT = yT(TT);
      NT.hidden !== wT && (NT.hidden = wT, TT.hidden = wT)
    }

    function xT(TT, wT, NT) {
      const dT = yT(TT);
      dT.x === wT && dT.y === NT || (dT.x = wT, dT.y = NT, TT.style.translate = `${wT}vw ${NT}vh`)
    }
  },
  43229: (TT, wT, NT) => {
    function dT(TT) {
      return void 0 !== TT && null !== TT && TT > 0 ? TT : void 0
    }

    function yT(TT, wT) {
      var NT, yT;
      const rT = TT.msPerRound,
        xT = dT(wT.fireRate),
        YT = void 0 === xT ? void 0 : 60 / xT * 1e3,
        GT = null !== YT && void 0 !== YT ? YT : rT,
        oT = dT(wT.fireRateWithHeldTouch),
        VT = void 0 === oT ? GT : 60 / oT * 1e3,
        hT = dT(wT.cadenceMs),
        mT = null !== (NT = null !== (yT = null !== hT && void 0 !== hT ? hT : YT) && void 0 !== yT ? yT : TT.cadenceMs) && void 0 !== NT ? NT : rT,
        WT = void 0 !== (BT = wT.equipDelay) && null !== BT && BT >= 0 ? BT : void 0;
      var BT;
      const FT = wT => null !== WT && void 0 !== WT ? WT : wT || void 0 !== hT ? void 0 : TT.equipDelay;
      return {
        mouseMs: GT,
        touchMs: VT,
        cadenceMs: mT,
        mouseEquipDelay: FT(void 0 !== xT),
        touchEquipDelay: FT(void 0 !== xT || void 0 !== oT)
      }
    }

    function rT(TT, wT) {
      return wT ? TT.touchMs : TT.mouseMs
    }
    NT.d(wT, {
      c: () => GT,
      e: () => YT,
      i: () => oT,
      m: () => xT,
      q: () => VT,
      s: () => hT,
      t: () => rT,
      w: () => yT
    });
    const xT = 1e3 / NT(884).e.clientTicksPerSecond / 2,
      YT = 70,
      GT = 50,
      oT = 1.2;
    class VT {
      constructor(TT) {
        this.catchUpMs = TT, this.next = 0, this.restart = !0
      }
      arm(TT) {
        this.next = TT, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(TT) {
        return function(TT, wT) {
          return wT > TT - xT
        }(this.next, TT)
      }
      fired(TT, wT, NT) {
        const dT = this.restart ? TT : function(TT, wT, NT, dT, yT) {
          return !yT || wT - TT > Math.max(NT, dT) ? Math.max(TT, wT) : Math.max(TT, wT - (dT - xT))
        }(this.next, TT, wT, this.catchUpMs, NT);
        return this.follow(dT, wT), dT
      }
      follow(TT, wT) {
        this.next = TT + wT, this.restart = !1
      }
    }

    function hT(TT, wT, NT) {
      const dT = NT - .9 * TT.cadenceMs,
        yT = wT ? TT.touchEquipDelay : TT.mouseEquipDelay;
      return {
        firstShotDue: void 0 === yT ? dT + rT(TT, wT) + xT : NT + Math.max(yT, xT),
        soundLastRoundFired: dT
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);