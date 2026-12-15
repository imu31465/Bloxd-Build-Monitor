export const id = 35;
export const ids = [35];
export const modules = {
  39009: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    var kD = FD(66);

    function sD(DD, JD) {
      (0, kD.useLayoutEffect)((() => {
        if (!JD) return;
        const FD = document.documentElement.classList;
        return FD.add(DD), () => {
          FD.remove(DD)
        }
      }), [DD, JD])
    }
  },
  66683: (DD, JD, FD) => {
    function kD(DD, JD, FD) {
      var kD;
      const {
        width: sD,
        height: UD
      } = FD, xD = null !== (kD = DD.text) && void 0 !== kD ? kD : DD, dD = (xD.x / 100 - .5) * sD, uD = (xD.y / 100 - .5) * UD, pD = sD / 2 - JD.x;
      if (null !== DD.text && Math.abs(dD) <= pD && uD >= JD.top - UD / 2 && uD <= UD / 2 - JD.bottom) return {
        x: xD.x,
        y: xD.y
      };
      const zD = Math.min(0 === dD ? 1 / 0 : pD / Math.abs(dD), uD > 0 ? (UD / 2 - JD.bottom) / uD : uD < 0 ? (JD.top - UD / 2) / uD : 1 / 0);
      return !Number.isFinite(zD) || zD < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + dD * zD / sD * 100,
        y: 50 + uD * zD / UD * 100
      }
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  66339: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    const kD = 1e3;

    function sD(DD, JD) {
      const FD = performance.now() + DD;
      return 0 !== JD && Math.abs(FD - JD) < kD ? JD : FD
    }
  },
  67022: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => OJ
    });
    let kD = function(DD) {
      return DD[DD.Info = 0] = "Info", DD[DD.Own = 1] = "Own", DD[DD.Present = 2] = "Present", DD[DD.Urgent = 3] = "Urgent", DD
    }({});
    const sD = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      UD = 2.5,
      xD = 1500,
      dD = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var uD = FD(66),
      pD = FD(4181),
      zD = FD(66785),
      jD = FD(66792),
      tD = FD(1319),
      eD = FD.n(tD),
      yD = FD(42121),
      hD = FD(1447),
      rD = FD(39071),
      GD = FD(1855),
      BD = FD(39009),
      LD = FD(42142),
      SD = FD(22),
      fD = FD(27),
      nD = FD(66339);
    const qD = 180,
      ID = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function cD(DD, JD, FD) {
      const [, , ...kD] = DD;
      return [JD, FD, ...kD]
    }

    function CD(DD, JD, FD) {
      const kD = JSON.stringify(JD.wire[1]),
        sD = DD.waiting.filter((DD => JSON.stringify(DD.wire[1]) !== kD)),
        UD = JD.wire[5],
        xD = sD.findIndex((DD => DD.wire[5] < UD)),
        dD = -1 === xD ? [...sD, JD] : [...sD.slice(0, xD), JD, ...sD.slice(xD)];
      if (dD.length > 4) {
        const DD = dD[dD.length - 1].wire[5];
        dD.splice(dD.findIndex((JD => JD.wire[5] === DD)), 1)
      }
      const {
        plate: uD
      } = DD, pD = null !== uD && uD.until > FD ? {
        ...uD,
        until: Math.max(FD, Math.min(uD.until, DD.plateShownAt + 1800))
      } : uD;
      return {
        ...DD,
        plate: pD,
        waiting: dD
      }
    }

    function ZD(DD, JD) {
      let FD = DD;
      if (FD.big && JD >= FD.big.until + qD && (FD = {
          ...FD,
          big: null
        }), FD.plate && JD < FD.plate.until + qD) return FD;
      const kD = FD.waiting.filter((DD => JD - DD.at < 8e3));
      if (0 === kD.length) return null === FD.plate && 0 === FD.waiting.length ? FD : {
        ...FD,
        plate: null,
        waiting: []
      };
      const [sD, ...UD] = kD, xD = UD.length > 0 ? Math.min(sD.wire[3], 1800) : sD.wire[3];
      return {
        ...FD,
        plate: {
          ...sD,
          until: JD + xD
        },
        plateShownAt: JD,
        waiting: UD
      }
    }
    const VD = "fortsRoundChanged",
      bD = "fortsSelfChanged",
      TD = "fortsToastChanged",
      iD = "fortsMarkersChanged",
      mD = "fortsRoundEndChanged",
      KD = "fortsFrozenByChanged",
      ED = "fortsItemChanged",
      YD = "fortsBoardChanged",
      MD = "fortsIntroChanged",
      ND = ["", !1, 0, 0, [], null],
      aD = "snowballFortsHintsSeen";

    function RD() {
      var DD;
      return null !== (DD = fD.h.getItem(aD)) && void 0 !== DD ? DD : []
    }

    function HD(DD) {
      var JD;
      const FD = DD[1][0];
      return null !== (JD = sD.find((DD => DD === FD))) && void 0 !== JD ? JD : null
    }
    class oD {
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
        }, this.toasts = ID, this.intro = {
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
          wire: ND,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(DD) {
        const JD = "round" === DD[0] && "starting" !== DD[5] ? (0, nD.c)(DD[4], this.round.endsAt) : 0;
        this.round = {
          wire: DD,
          endsAt: JD,
          move: this.lineMove(DD)
        }, "round" === DD[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === DD[0] && this.receiveBoard(ND), SD.h.zj(VD, this.round, !0)
      }
      lineMove(DD) {
        const JD = this.round.wire;
        if ("round" !== DD[0] || "starting" === DD[5]) return null;
        if ("round" !== JD[0] || "starting" === JD[5] || JD[2] === DD[2]) return this.round.move;
        const FD = DD[2] - JD[2],
          kD = FD > 0 ? "Ice" : "Snow",
          sD = Math.abs(FD),
          UD = performance.now(),
          xD = this.round.move,
          dD = (null === xD || void 0 === xD ? void 0 : xD.gainer) === kD && UD - this.moveAt < 100;
        return this.moveAt = UD, {
          gainer: kD,
          rows: dD ? xD.rows + sD : sD,
          key: ++this.moveKey
        }
      }
      receiveSelf(DD) {
        let [, , JD, FD, kD] = DD;
        const sD = performance.now(),
          UD = this.self.frozenEndsAt > sD;
        this.self = {
          frozenEndsAt: JD > 0 ? sD + JD : 0,
          frozenMs: JD > 0 ? UD ? this.self.frozenMs : JD : 1,
          thawing: FD,
          protectedEndsAt: kD > 0 ? sD + kD : 0
        }, SD.h.zj(bD, this.self, !0)
      }
      receiveToast(DD) {
        const JD = this.unseenOnly(DD);
        JD && this.setToasts(function(DD, JD, FD, sD) {
          const UD = {
            wire: JD,
            key: FD,
            at: sD,
            until: sD + JD[3]
          };
          if ("big" === JD[0]) {
            if (JD[5] === kD.Urgent || sD - DD.lastBigAt >= 15e3) {
              const {
                big: JD
              } = DD;
              return ZD({
                ...null !== JD && JD.until - sD > JD.wire[3] / 2 && JD.wire[5] !== kD.Urgent ? CD(DD, {
                  ...JD,
                  at: sD,
                  wire: cD(JD.wire, "plate", JD.wire[1])
                }, sD) : DD,
                big: UD,
                lastBigAt: sD
              }, sD)
            }
            return ZD(CD(DD, {
              ...UD,
              wire: cD(JD, "plate", JD[1])
            }, sD), sD)
          }
          return ZD(CD(DD, UD, sD), sD)
        }(this.toasts, JD, ++this.toastKey, performance.now()))
      }
      receiveIntro(DD) {
        let [JD, FD, kD, sD] = DD;
        this.intro = {
          map: JD,
          isNew: FD,
          modifier: kD,
          key: this.intro.key + 1,
          until: performance.now() + sD
        }, SD.h.zj(MD, this.intro, !0)
      }
      receiveMarkers(DD) {
        this.markers = DD, this.markersAt = performance.now(), SD.h.zj(iD, this.markers, !0)
      }
      receiveRoundEnd(DD) {
        const JD = "roundEnd" === DD[0] ? performance.now() + DD[6] : 0;
        this.roundEnd = {
          wire: DD,
          key: this.roundEnd.key + 1,
          closesAt: JD
        }, SD.h.zj(mD, this.roundEnd, !0)
      }
      receiveItem(DD) {
        let [JD, FD, kD, sD] = DD;
        this.item = {
          item: JD,
          charges: FD,
          endsAt: performance.now() + kD,
          ms: Math.max(1, sD)
        }, SD.h.zj(ED, this.item, !0)
      }
      receiveBoard(DD) {
        this.board = {
          wire: DD,
          startsAt: (0, nD.c)(DD[2], this.board.startsAt)
        }, SD.h.zj(YD, this.board, !0)
      }
      receiveFrozenBy(DD) {
        this.frozenBy = DD, SD.h.zj(KD, this.frozenBy, !0)
      }
      unseenOnly(DD) {
        const JD = HD(DD);
        return JD && RD().includes(JD) ? "warmGot" === JD ? cD(DD, DD[0], ["warmReady"]) : null : DD
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(DD) {
        var JD;
        window.clearTimeout(this.toastTimer);
        const {
          plate: FD
        } = DD;
        FD && FD.key !== (null === (JD = this.toasts.plate) || void 0 === JD ? void 0 : JD.key) && function(DD) {
          const JD = HD(DD),
            FD = RD();
          JD && !FD.includes(JD) && fD.h.setItem(aD, [...FD, JD])
        }(FD.wire), DD !== this.toasts && (this.toasts = DD, SD.h.zj(TD, this.toasts, !0));
        const kD = function(DD) {
          const JD = [DD.big, DD.plate].filter((DD => null !== DD)).map((DD => DD.until + qD));
          return JD.length > 0 ? Math.min(...JD) : null
        }(DD);
        null !== kD && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(ZD(this.toasts, performance.now()))
        }), Math.max(0, kD - performance.now())))
      }
    }
    const gD = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      vD = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      PD = {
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
      lD = {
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
      OD = {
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
      QD = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      XD = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function wD(DD) {
      return DD.length > 12 ? `${DD.slice(0,12)}\u2026` : DD
    }
    var WD = FD(1349);

    function AD(DD) {
      let {
        className: JD
      } = DD;
      return (0, WD.jsx)("svg", {
        className: JD,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, WD.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((DD => (0, WD.jsxs)("g", {
            transform: `rotate(${DD})`,
            children: [(0, WD.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, WD.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, WD.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, DD)))
        })
      })
    }

    function DJ(DD) {
      let {
        className: JD
      } = DD;
      return (0, WD.jsxs)("svg", {
        className: JD,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, WD.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, WD.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, WD.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, WD.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, WD.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, WD.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, WD.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function JJ(DD) {
      let {
        className: JD
      } = DD;
      return (0, WD.jsxs)("svg", {
        className: JD,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, WD.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, WD.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, WD.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, WD.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function FJ(DD) {
      let {
        className: JD
      } = DD;
      return (0, WD.jsx)("svg", {
        className: JD,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, WD.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const kJ = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      sJ = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      UJ = (0, uD.memo)((function(DD) {
        let {
          store: JD
        } = DD;
        const {
          t: FD
        } = (0, hD.I)(), kD = (0, GD.i)(mD, JD.roundEnd), sD = Math.max(0, Math.ceil((0, LD.e)(kD.closesAt))), {
          wire: UD
        } = kD, xD = "roundEnd" === UD[0];
        if ((0, BD.c)("FortsStateRoundOver", xD), !xD) return null;
        const [, dD, uD, pD, zD, jD, , tD, yD, rD] = UD, SD = function(DD, JD) {
          let [, , FD, kD, sD, , , , , , UD] = JD;
          if (!FD) return "suddenDeathTime" === UD ? DD("snowballFortsHud:decidedLevel") : "";
          const xD = DD(gD[FD]),
            dD = DD(gD["Ice" === FD ? "Snow" : "Ice"]),
            uD = "Ice" === FD ? kD : sD - kD;
          switch (UD) {
            case "fort":
              return DD("snowballFortsHud:decidedFort", {
                team: xD,
                loser: dD
              });
            case "ground":
              return DD("snowballFortsHud:decidedGround", {
                team: xD,
                won: uD,
                lost: sD - uD
              });
            case "suddenDeath":
              return DD("snowballFortsHud:decidedSuddenDeath", {
                team: xD
              });
            case "suddenDeathTime":
              return DD("snowballFortsHud:decidedSuddenDeathTime", {
                team: xD
              });
            case "teamLeft":
              return DD("snowballFortsHud:decidedTeamLeft", {
                team: xD,
                loser: dD
              });
            default:
              return DD("snowballFortsHud:teamWins", {
                team: xD
              })
          }
        }(FD, UD);
        return (0, WD.jsxs)("div", {
          className: eD()("FortsRoundEnd", `Result-${dD}`, uD && `Winner-${uD}`),
          children: [(0, WD.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, WD.jsx)("div", {
              className: "FortsRibbon",
              children: (0, WD.jsx)("span", {
                children: FD(kJ[dD])
              })
            })
          }), SD && (0, WD.jsx)("div", {
            className: "FortsRoundEndSub",
            children: SD
          }), (0, WD.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, WD.jsx)(AD, {
              className: "FortsRoundEndCrest Ice"
            }), (0, WD.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, WD.jsx)("i", {
                style: {
                  width: pD / zD * 100 + "%"
                }
              }), (0, WD.jsx)("b", {
                style: {
                  left: pD / zD * 100 + "%"
                }
              })]
            }), (0, WD.jsx)(DJ, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, WD.jsx)("div", {
            className: "FortsRoundEndYou",
            children: FD("snowballFortsHud:youStats", {
              freezes: yD,
              thaws: rD
            })
          }), jD.length > 0 && (0, WD.jsx)("div", {
            className: "FortsAwards",
            children: jD.map((DD => {
              let [JD, kD, sD, UD] = DD;
              return (0, WD.jsxs)("div", {
                className: eD()("FortsAward", `Team-${UD}`),
                children: [(0, WD.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: FD(sJ[JD].title)
                }), (0, WD.jsx)("div", {
                  className: eD()("FortsAwardName", {
                    Long: kD.length > 14
                  }),
                  children: kD
                }), (0, WD.jsx)("div", {
                  className: "FortsAwardValue",
                  children: FD(sJ[JD].count, {
                    count: sD
                  })
                })]
              }, JD)
            }))
          }), (0, WD.jsxs)("div", {
            className: "FortsNextRound",
            children: [FD("snowballFortsHud:toLobby", {
              seconds: sD
            }), tD && (0, WD.jsx)("b", {
              children: FD("snowballFortsHud:nextMap", {
                map: tD
              })
            })]
          })]
        }, kD.key)
      }));
    var xJ = FD(18),
      dJ = FD(1812);
    const uJ = {
      gift: {
        Icon: JJ,
        fill: "Gold"
      },
      crate: {
        Icon: function(DD) {
          let {
            className: JD
          } = DD;
          return (0, WD.jsxs)("svg", {
            className: JD,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, WD.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, WD.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, WD.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, WD.jsx)("rect", {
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
        Icon: function(DD) {
          let {
            className: JD
          } = DD;
          return (0, WD.jsxs)("svg", {
            className: JD,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, WD.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, WD.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, WD.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, WD.jsx)("path", {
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
        Icon: function(DD) {
          let {
            className: JD
          } = DD;
          return (0, WD.jsxs)("svg", {
            className: JD,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, WD.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, WD.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, WD.jsx)("path", {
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
        Icon: function(DD) {
          let {
            className: JD
          } = DD;
          return (0, WD.jsxs)("svg", {
            className: JD,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, WD.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, WD.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, WD.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, WD.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, WD.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, WD.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, WD.jsx)("circle", {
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
        Icon: function(DD) {
          let {
            className: JD
          } = DD;
          return (0, WD.jsxs)("svg", {
            className: JD,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, WD.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, WD.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, WD.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, WD.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, WD.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, WD.jsx)("circle", {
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
        Icon: function(DD) {
          let {
            className: JD
          } = DD;
          return (0, WD.jsxs)("svg", {
            className: JD,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, WD.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, WD.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: AD,
        fill: "Ice"
      },
      snowman: {
        Icon: DJ,
        fill: "Ice"
      },
      star: {
        Icon: FJ,
        fill: "Pine"
      },
      wall: {
        Icon: function(DD) {
          let {
            className: JD
          } = DD;
          return (0, WD.jsxs)("svg", {
            className: JD,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, WD.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, WD.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function pJ(DD) {
      let {
        icon: JD,
        className: FD
      } = DD;
      if (!JD || !(JD in uJ)) return null;
      const {
        Icon: kD,
        fill: sD
      } = uJ[JD];
      return (0, WD.jsx)("div", {
        className: `FortsBadge Fill-${sD}${FD?` ${FD}`:""}`,
        children: (0, WD.jsx)(kD, {})
      })
    }
    const zJ = "snowballFortsIntroShown";

    function jJ(DD) {
      var JD;
      const FD = (0, GD.i)(MD, DD.intro),
        [kD, sD] = (0, uD.useState)(null);
      (0, uD.useEffect)((() => {
        var DD;
        const JD = performance.now();
        if (FD.until <= JD) return;
        const kD = null !== (DD = fD.h.getItem(zJ)) && void 0 !== DD ? DD : 0;
        fD.h.setItem(zJ, kD + 1);
        const UD = kD < 3;
        sD({
          view: FD,
          card: UD,
          until: UD ? JD + 11e3 : FD.until,
          closableAt: JD + 1e3
        })
      }), [FD]);
      return {
        shown: function(DD) {
          const [, JD] = (0, uD.useState)(0);
          return (0, uD.useEffect)((() => {
            const FD = DD - performance.now();
            if (FD <= 0) return;
            const kD = window.setTimeout((() => {
              JD((DD => DD + 1))
            }), FD);
            return () => {
              window.clearTimeout(kD)
            }
          }), [DD]), DD > performance.now()
        }(null !== (JD = null === kD || void 0 === kD ? void 0 : kD.until) && void 0 !== JD ? JD : 0) ? kD : null,
        close: (0, uD.useCallback)((() => {
          sD(null)
        }), [])
      }
    }

    function tJ(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD
      } = (0, hD.I)();
      return (0, WD.jsxs)(WD.Fragment, {
        children: [JD.map, JD.isNew && (0, WD.jsx)("span", {
          className: "FortsNewMap",
          children: FD("clientGameLobby:new")
        }), JD.modifier && `${JD.map?" \xb7 ":""}${FD(PD[JD.modifier].name)}`]
      })
    }

    function eJ(DD) {
      var JD, FD;
      let {
        shown: kD,
        team: sD,
        close: UD
      } = DD;
      const {
        t: xD
      } = (0, hD.I)(), {
        isTouchScreen: dD
      } = (0, xJ.p)(["isTouchScreen"]), pD = (0, dJ.w)(), [zD, jD] = (0, uD.useState)(null), {
        top: tD
      } = (0, rD.G)(zD), yD = null !== (JD = null === kD || void 0 === kD ? void 0 : kD.card) && void 0 !== JD && JD;
      (0, BD.c)("FortsStateIntro", yD);
      const GD = null !== (FD = null === kD || void 0 === kD ? void 0 : kD.closableAt) && void 0 !== FD ? FD : 0;
      if ((0, uD.useEffect)((() => {
          if (!yD) return;
          const DD = () => {
            performance.now() >= GD && UD()
          };
          return window.addEventListener("pointerdown", DD, !0), () => {
            window.removeEventListener("pointerdown", DD, !0)
          }
        }), [yD, GD, UD]), !yD || !kD) return null;
      const LD = Boolean(kD.view.map || kD.view.modifier);
      return (0, WD.jsxs)("div", {
        ref: jD,
        className: eD()("FortsIntro", `Team-${sD}`),
        style: null === tD ? void 0 : {
          top: `max(${tD}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [LD && (0, WD.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, WD.jsx)(tJ, {
            view: kD.view
          })
        }), (0, WD.jsx)("div", {
          className: "FortsIntroLead",
          children: xD("snowballFortsHud:youreOn")
        }), (0, WD.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === sD ? (0, WD.jsx)(AD, {
            className: "FortsIntroCrest"
          }) : (0, WD.jsx)(DJ, {
            className: "FortsIntroCrest"
          }), xD(gD[sD])]
        }), (0, WD.jsx)("div", {
          className: "FortsIntroGoal",
          children: xD("snowballFortsHud:introGoal")
        }), (0, WD.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, WD.jsx)(hJ, {
            icon: "snowflake",
            text: xD("snowballFortsHud:stepThrow")
          }), (0, WD.jsx)(hJ, {
            icon: "wall",
            text: xD("snowballFortsHud:stepBuild")
          }), (0, WD.jsx)(hJ, {
            icon: "snowman",
            text: xD("snowballFortsHud:stepThaw")
          })]
        }), !pD && (0, WD.jsx)("div", {
          className: "FortsIntroClose",
          children: xD(dD ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, kD.view.key)
    }

    function yJ(DD) {
      let {
        shown: JD,
        team: FD
      } = DD;
      const {
        t: kD
      } = (0, hD.I)();
      if (!JD || JD.card) return null;
      const sD = Boolean(JD.view.map || JD.view.modifier);
      return (0, WD.jsxs)("div", {
        className: eD()("FortsTeamChip", `Team-${FD}`),
        children: ["Ice" === FD ? (0, WD.jsx)(AD, {
          className: "FortsTeamChipCrest"
        }) : (0, WD.jsx)(DJ, {
          className: "FortsTeamChipCrest"
        }), (0, WD.jsx)("b", {
          children: kD(gD[FD])
        }), sD && (0, WD.jsx)("span", {
          children: (0, WD.jsx)(tJ, {
            view: JD.view
          })
        })]
      }, JD.view.key)
    }

    function hJ(DD) {
      let {
        icon: JD,
        text: FD
      } = DD;
      return (0, WD.jsxs)("div", {
        className: "FortsStep",
        children: [(0, WD.jsx)(pJ, {
          icon: JD,
          className: "FortsStepBadge"
        }), (0, WD.jsx)("span", {
          children: FD
        })]
      })
    }
    var rJ = FD(66346),
      GJ = FD(66351);

    function BJ(DD) {
      let {
        store: JD,
        roundOver: FD
      } = DD;
      const {
        t: kD
      } = (0, hD.I)(), {
        wire: sD,
        startsAt: UD
      } = (0, GD.i)(YD, JD.board), [xD, dD, , uD, , pD] = sD, zD = uD > 0;
      return !xD || FD && !zD ? null : (0, WD.jsx)(rJ.b, {
        status: (0, WD.jsx)(GJ.h, {
          waiting: zD,
          waitingFor: uD,
          startsAt: UD,
          lead: (0, WD.jsxs)(WD.Fragment, {
            children: [xD, dD && (0, WD.jsx)("span", {
              className: "FortsNewMap",
              children: kD("clientGameLobby:new")
            })]
          }),
          children: pD ? (0, WD.jsx)(SJ, {
            prize: pD
          }) : void 0
        }),
        cards: null
      })
    }

    function LJ(DD) {
      let {
        store: JD
      } = DD;
      const {
        t: FD
      } = (0, hD.I)(), kD = (0, GD.i)(YD, JD.board).wire[4];
      return 0 === kD.length ? null : (0, WD.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, WD.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, WD.jsx)(FJ, {
            className: "FortsStarBoardIcon"
          }), FD("snowballFortsHud:starBoard")]
        }), kD.map(((DD, JD) => {
          let [FD, kD] = DD;
          return (0, WD.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, WD.jsx)("b", {
              children: JD + 1
            }), (0, WD.jsx)("span", {
              children: FD
            }), (0, WD.jsxs)("em", {
              children: ["\u2b50 ", kD]
            })]
          }, FD)
        })), (0, WD.jsx)("div", {
          className: "FortsStarBoardHint",
          children: FD("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function SJ(DD) {
      let {
        prize: [JD, FD]
      } = DD;
      const {
        t: kD
      } = (0, hD.I)();
      return JD >= FD ? (0, WD.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, WD.jsx)(JJ, {
          className: "FortsPrizeIcon"
        }), kD("snowballFortsHud:prizeEarned")]
      }) : (0, WD.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, WD.jsx)(JJ, {
          className: "FortsPrizeIcon"
        }), (0, WD.jsx)("span", {
          children: kD("snowballFortsHud:prizeGoal", {
            target: FD
          })
        }), (0, WD.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, WD.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, WD.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: JD / FD * 100 + "%"
              }
            })
          }), (0, WD.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [JD, "/", FD]
          })]
        })]
      })
    }
    const fJ = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function nJ(DD) {
      let {
        store: JD
      } = DD;
      const {
        t: FD
      } = (0, hD.I)(), kD = (0, GD.i)(ED, JD.item), sD = (0, LD.e)(kD.endsAt);
      if (!kD.item || sD <= 0) return null;
      const UD = dD[kD.item];
      return (0, WD.jsxs)("div", {
        className: eD()("FortsItemChip", `Item-${kD.item}`),
        children: [(0, WD.jsx)(pJ, {
          icon: kD.item,
          className: "FortsItemBadge"
        }), (0, WD.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, WD.jsxs)("div", {
            className: "FortsItemName",
            children: [FD(vD[kD.item]), UD > 0 && (0, WD.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: UD
              }, ((DD, JD) => (0, WD.jsx)("i", {
                className: eD()({
                  Spent: JD >= kD.charges
                })
              }, JD)))
            })]
          }), (0, WD.jsx)("div", {
            className: "FortsItemHint",
            children: FD(fJ[kD.item])
          }), (0, WD.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, WD.jsx)("i", {
              style: {
                animationDuration: `${kD.ms}ms`,
                animationDelay: `${Math.round(1e3*sD-kD.ms)}ms`
              }
            })
          })]
        })]
      }, `${kD.item}${kD.endsAt}`)
    }
    const qJ = (0, uD.forwardRef)((function(DD, JD) {
        let {
          item: FD
        } = DD;
        const {
          t: kD
        } = (0, hD.I)(), {
          Icon: sD,
          fill: UD
        } = uJ[FD && FD in uJ ? FD : "crate"];
        return (0, WD.jsxs)("div", {
          ref: JD,
          className: "FortsMarker Kind-crate",
          children: [(0, WD.jsx)("div", {
            className: `FortsCrateBadge Fill-${UD}`,
            children: (0, WD.jsx)(sD, {
              className: "FortsMarkerIcon"
            })
          }), (0, WD.jsx)("span", {
            children: kD(FD && FD in vD ? vD[FD] : "snowballFortsHud:grab")
          })]
        })
      })),
      IJ = "--fortsTopBarBottom",
      cJ = 2 * Math.PI * 15;

    function CJ(DD) {
      let {
        store: JD,
        reticle: FD,
        markers: kD
      } = DD;
      const sD = (0, GD.i)(VD, JD.round),
        UD = (0, GD.i)(bD, JD.self),
        xD = (0, GD.i)(TD, JD.toasts),
        dD = (0, GD.i)(iD, JD.markers),
        uD = (0, GD.i)(KD, JD.frozenBy),
        pD = "roundEnd" === (0, GD.i)(mD, JD.roundEnd).wire[0],
        zD = "round" === sD.wire[0] ? sD.wire[1] : null,
        jD = jJ(JD);
      return (0, WD.jsxs)(WD.Fragment, {
        children: [(0, WD.jsx)(mJ, {
          wire: dD,
          markers: kD
        }), (0, WD.jsx)(iJ, {
          self: UD,
          frozenByName: uD[0],
          markers: kD
        }), (0, WD.jsx)(TJ, {
          reticle: FD
        }), zD && (0, WD.jsx)(eJ, {
          shown: jD.shown,
          team: zD,
          close: jD.close
        }), (0, WD.jsx)(UJ, {
          store: JD
        }), (0, WD.jsx)(KJ, {
          toast: xD.big,
          className: "FortsBig"
        }), !pD && (0, WD.jsx)(ZJ, {
          round: sD,
          markers: kD,
          intro: jD.shown
        }), !zD && (0, WD.jsx)(BJ, {
          store: JD,
          roundOver: pD
        }), !zD && !pD && (0, WD.jsx)(LJ, {
          store: JD
        }), (0, WD.jsxs)(yD.c, {
          children: [(0, WD.jsx)(nJ, {
            store: JD
          }), (0, WD.jsx)(KJ, {
            toast: xD.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const ZJ = (0, uD.memo)((function(DD) {
      let {
        round: JD,
        markers: FD,
        intro: kD
      } = DD;
      const {
        t: sD
      } = (0, hD.I)(), [UD, xD] = (0, uD.useState)(null), {
        top: dD
      } = (0, rD.G)(UD), pD = "round" === JD.wire[0] ? JD.wire[5] : null;
      if ((0, uD.useLayoutEffect)((() => {
          if (!UD) return;
          const DD = UD.querySelector(".FortsClock"),
            JD = () => {
              var JD, kD;
              const sD = (null !== DD && void 0 !== DD ? DD : UD).getBoundingClientRect().bottom;
              FD.setTopBarBottom(sD), FD.refreshRootFont();
              const xD = null !== (JD = null === (kD = UD.offsetParent) || void 0 === kD ? void 0 : kD.getBoundingClientRect().top) && void 0 !== JD ? JD : 0;
              document.documentElement.style.setProperty(IJ, `${Math.ceil(sD-xD)}px`)
            };
          JD();
          const kD = new ResizeObserver(JD);
          return kD.observe(UD), null === DD || void 0 === DD || DD.addEventListener("transitionend", JD), DD && kD.observe(DD), () => {
            kD.disconnect(), null === DD || void 0 === DD || DD.removeEventListener("transitionend", JD), FD.setTopBarBottom(0), document.documentElement.style.removeProperty(IJ)
          }
        }), [UD, dD, pD, FD]), "round" !== JD.wire[0]) return null;
      const [, zD, jD, tD, , yD] = JD.wire, GD = jD / tD * 100;
      return (0, WD.jsxs)("div", {
        ref: xD,
        className: eD()("FortsTopBar", `You-${zD}`, `Phase-${yD}`),
        style: null === dD ? void 0 : {
          top: dD
        },
        children: [(0, WD.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, WD.jsx)(AD, {
            className: "FortsCrestIcon"
          }), (0, WD.jsx)("span", {
            children: sD("snowballFortsHud:ice")
          }), "Ice" === zD && (0, WD.jsx)("em", {
            children: sD("snowballFortsHud:you")
          })]
        }), (0, WD.jsx)(VJ, {
          team: "Ice",
          rows: jD,
          leading: 2 * jD > tD,
          move: JD.move
        }), (0, WD.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, WD.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${GD}%`
            }
          }), (0, WD.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${GD}%`
            }
          }, jD)]
        }), (0, WD.jsx)(VJ, {
          team: "Snow",
          rows: tD - jD,
          leading: 2 * jD < tD,
          move: JD.move
        }), (0, WD.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, WD.jsx)(DJ, {
            className: "FortsCrestIcon"
          }), (0, WD.jsx)("span", {
            children: sD("snowballFortsHud:snow")
          }), "Snow" === zD && (0, WD.jsx)("em", {
            children: sD("snowballFortsHud:you")
          })]
        }), (0, WD.jsx)(bJ, {
          round: JD
        }), (0, WD.jsx)(yJ, {
          shown: kD,
          team: zD
        })]
      })
    }));

    function VJ(DD) {
      var JD, FD;
      let {
        team: kD,
        rows: sD,
        leading: UD,
        move: xD
      } = DD;
      const dD = (null === xD || void 0 === xD ? void 0 : xD.gainer) === kD ? xD : null,
        [pD, zD] = (0, uD.useState)(null !== (JD = null === dD || void 0 === dD ? void 0 : dD.key) && void 0 !== JD ? JD : 0),
        jD = null !== dD && dD.key !== pD;
      return (0, WD.jsxs)("div", {
        className: eD()("FortsRowsHeld", kD, {
          Leading: UD
        }),
        children: [(0, WD.jsx)("b", {
          className: eD()({
            Gained: jD
          }),
          children: sD
        }, `rows${null!==(FD=null===dD||void 0===dD?void 0:dD.key)&&void 0!==FD?FD:0}`), jD && (0, WD.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            zD(dD.key)
          },
          children: ["+", dD.rows]
        }, `gain${dD.key}`)]
      })
    }

    function bJ(DD) {
      let {
        round: JD
      } = DD;
      const {
        t: FD
      } = (0, hD.I)(), kD = Math.max(0, Math.ceil((0, LD.e)(JD.endsAt)));
      if ("round" !== JD.wire[0]) return null;
      const sD = JD.wire[5],
        UD = "starting" === sD ? Math.ceil(JD.wire[4] / 1e3) : kD,
        xD = "starting" !== sD && kD <= 10;
      return (0, WD.jsxs)("div", {
        className: eD()("FortsClock", {
          Urgent: xD
        }),
        children: ["blizzard" === sD && (0, WD.jsx)("span", {
          className: "FortsClockTag",
          children: FD("snowballFortsHud:blizzard")
        }), "suddenDeath" === sD && (0, WD.jsx)("span", {
          className: "FortsClockTag",
          children: FD("snowballFortsHud:suddenDeath")
        }), (0, WD.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(UD / 60), ":", String(UD % 60).padStart(2, "0")]
        }, xD ? UD : "time")]
      })
    }
    const TJ = (0, uD.memo)((function(DD) {
      let {
        reticle: JD
      } = DD;
      return (0, WD.jsxs)("div", {
        className: "FortsReticle",
        ref: JD.bindElement,
        children: [(0, WD.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, WD.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, WD.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: cJ
            }
          }), (0, WD.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, WD.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, WD.jsx)(AD, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function iJ(DD) {
      let {
        self: JD,
        frozenByName: FD,
        markers: kD
      } = DD;
      const {
        t: sD
      } = (0, hD.I)(), UD = (0, LD.e)(JD.frozenEndsAt), xD = 0 !== JD.frozenEndsAt && UD > 0, dD = (0, LD.e)(JD.protectedEndsAt) > 0 && 0 !== JD.protectedEndsAt;
      return (0, BD.c)("FortsStateFrozen", xD), xD ? (0, WD.jsxs)("div", {
        className: eD()("FortsFrozen", {
          Thawing: JD.thawing
        }),
        children: [(0, WD.jsx)("div", {
          className: "FortsFrost"
        }), (0, WD.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, WD.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, WD.jsx)(AD, {
              className: "FortsFrozenIcon"
            }), sD("snowballFortsHud:frozen")]
          }), FD && (0, WD.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, WD.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: kD.bindArrow,
              children: "\u25b2"
            }), sD("snowballFortsHud:frozenBy", {
              name: wD(FD)
            })]
          }), (0, WD.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, WD.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, WD.jsx)("i", {
                style: {
                  animationDuration: `${JD.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*UD-JD.frozenMs)}ms`
                }
              }, JD.frozenEndsAt)
            }), (0, WD.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(UD)
            })]
          }), (0, WD.jsx)("div", {
            className: "FortsFrozenHint",
            children: JD.thawing ? sD("snowballFortsHud:thawing") : sD("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : dD ? (0, WD.jsx)("div", {
        className: "FortsSafe",
        children: sD("snowballFortsHud:safe")
      }) : null
    }
    const mJ = (0, uD.memo)((function(DD) {
      let {
        wire: JD,
        markers: FD
      } = DD;
      const {
        t: kD
      } = (0, hD.I)();
      return (0, WD.jsxs)("div", {
        ref: FD.bindRoot,
        className: "FortsMarkers",
        children: [(0, WD.jsxs)("div", {
          ref: FD.bindThawBar,
          className: "FortsThawBar",
          children: [(0, WD.jsx)("span", {
            children: kD("snowballFortsHud:thawingFriend")
          }), (0, WD.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, WD.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, WD.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, WD.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: JD.map(((DD, JD) => {
            let [kD] = DD;
            return "frozenFriend" === kD ? (0, WD.jsxs)("g", {
              ref: FD.bindRing(JD),
              children: [(0, WD.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, WD.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${kD}${JD}`) : null
          }))
        }), JD.map(((DD, JD) => {
          let [sD, , , , , , UD] = DD;
          return "crate" === sD ? (0, WD.jsx)(qJ, {
            ref: FD.bindMarker(JD),
            item: null !== UD && void 0 !== UD ? UD : ""
          }, `${sD}${JD}`) : "present" === sD ? (0, WD.jsxs)("div", {
            ref: FD.bindMarker(JD),
            className: "FortsMarker Kind-present",
            children: [(0, WD.jsx)(JJ, {
              className: "FortsMarkerIcon"
            }), (0, WD.jsx)("span", {
              children: kD("snowballFortsHud:grab")
            })]
          }, `${sD}${JD}`) : (0, WD.jsxs)("div", {
            ref: FD.bindMarker(JD),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, WD.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, WD.jsx)(AD, {
                className: "FortsMarkerIcon"
              }), (0, WD.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, WD.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, WD.jsx)("span", {
              className: "FortsThawOut",
              children: kD("snowballFortsHud:thaw")
            }), (0, WD.jsx)("span", {
              className: "FortsThawBlocked",
              children: kD("snowballFortsHud:thawBlocked")
            }), (0, WD.jsxs)("span", {
              className: "FortsThawIn",
              children: [kD("snowballFortsHud:thawStay"), " ", (0, WD.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${sD}${JD}`)
        }))]
      })
    }));

    function KJ(DD) {
      let {
        toast: JD,
        className: FD
      } = DD;
      const {
        t: kD
      } = (0, hD.I)(), sD = function(DD) {
        const [, JD] = (0, uD.useState)(0);
        (0, uD.useEffect)((() => {
          if (!DD) return;
          const FD = [DD.until, DD.until + qD].map((DD => window.setTimeout((() => {
            JD((DD => DD + 1))
          }), Math.max(0, DD - performance.now()))));
          return () => {
            for (const DD of FD) window.clearTimeout(DD)
          }
        }), [DD]);
        const FD = performance.now();
        if (!DD || FD >= DD.until + qD) return "hidden";
        return FD >= DD.until ? "leaving" : "shown"
      }(JD);
      if ("hidden" === sD || !JD) return null;
      const [, UD, xD, , dD] = JD.wire, {
        title: pD,
        detail: zD
      } = function(DD, JD) {
        switch (JD[0]) {
          case "countdown":
            return {
              title: String(JD[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: DD(lD[JD[1]].title), detail: DD("snowballFortsHud:toastMomentSoon", {
                seconds: JD[2]
              })
            };
          case "moment":
            return {
              title: DD(lD[JD[1]].title), detail: DD(lD[JD[1]].detail)
            };
          case "modifier": {
            const FD = PD[JD[1]];
            return {
              title: DD("snowballFortsHud:toastModifier", {
                name: DD(FD.name)
              }),
              detail: DD(FD.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: DD("streakLost" === JD[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: DD("snowballFortsHud:toastStreakEnded", {
                by: wD(JD[1]),
                name: wD(JD[2]),
                rows: JD[3]
              })
            };
          case "streakYou":
            return {
              title: DD("snowballFortsHud:toastStreakYou", {
                count: JD[1]
              }), detail: DD("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: JD[1] ? DD("snowballFortsHud:toastCrateFor", {
                team: DD(gD[JD[1]])
              }) : DD("snowballFortsHud:toastCrateDrop"), detail: DD(JD[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: DD("snowballFortsHud:toastAlreadyHaveItem", {
                item: DD(vD[JD[1]])
              }), detail: DD("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: DD(QD[JD[0]], {
                item: DD(vD[JD[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: DD("snowballFortsHud:toastEnemyHasItem", {
                name: wD(JD[1]),
                item: DD(vD[JD[2]])
              }), detail: DD("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === JD[1] ? DD("snowballFortsHud:toastMistletoeThawedOne") : DD("snowballFortsHud:toastMistletoeThawedMany", {
                count: JD[1]
              }), detail: DD("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return JD[2] ? {
              title: DD("snowballFortsHud:toastPresentForYou"),
              detail: DD("snowballFortsHud:toastPresentGrab", {
                rows: JD[3]
              })
            } : {
              title: DD("snowballFortsHud:toastPresentFor", {
                team: DD(gD[JD[1]])
              }),
              detail: DD("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: DD("snowballFortsHud:toastGotPresent"), detail: DD("snowballFortsHud:toastPresentMoves", {
                rows: JD[1]
              })
            };
          case "almostThere":
            return {
              title: DD("snowballFortsHud:toastAlmostThere"), detail: DD("snowballFortsHud:toastPushInto", {
                team: DD(gD[JD[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [FD, kD] = XD[JD[0]];
            return {
              title: DD(FD, {
                name: wD(JD[1])
              }),
              detail: DD(kD)
            }
          }
          default: {
            const [FD, kD] = OD[JD[0]];
            return {
              title: DD(FD),
              detail: kD ? DD(kD) : ""
            }
          }
        }
      }(kD, UD), jD = (0, WD.jsxs)("div", {
        className: eD()(FD, `Tone-${xD}`, {
          Leaving: "leaving" === sD,
          HasIcon: !!dD
        }),
        children: [(0, WD.jsx)(pJ, {
          icon: dD,
          className: `${FD}Badge`
        }), (0, WD.jsxs)("div", {
          className: `${FD}Text`,
          children: [(0, WD.jsx)("div", {
            className: `${FD}Title`,
            children: pD
          }), zD && (0, WD.jsx)("div", {
            className: `${FD}Detail`,
            children: zD
          })]
        })]
      }, JD.key);
      return "FortsPlate" === FD ? (0, WD.jsx)("div", {
        className: eD()("FortsPlateWrap", {
          Leaving: "leaving" === sD
        }),
        children: jD
      }, JD.key) : jD
    }
    var EJ = FD(66439),
      YJ = FD(66683);
    const MJ = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class NJ {
      constructor(DD, JD, FD) {
        this.api = DD, this.localPlayerId = JD, this.store = FD, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = aJ(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = DD => {
          this.bar = DD ? {
            root: DD,
            fill: DD.querySelector(".FortsThawBarFill"),
            seconds: DD.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = DD => {
          this.root = DD, this.shownSelfFrozen = !1
        }, this.bindArrow = DD => {
          this.arrow = DD, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.WG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = aJ()
        }, window.addEventListener("resize", this.WG)
      }
      bindMarker(DD) {
        let JD = this.refs.get(DD);
        return JD || (JD = JD => {
          this.shownFlags.delete(DD), this.shownEdgeDeg.delete(DD), JD ? this.markers.set(DD, {
            marker: JD,
            meter: JD.querySelector(".FortsThawMeterFill"),
            seconds: JD.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(DD)
        }, this.refs.set(DD, JD)), JD
      }
      bindRing(DD) {
        let JD = this.ringRefs.get(DD);
        return JD || (JD = JD => {
          JD ? this.rings.set(DD, {
            group: JD,
            paths: [...JD.querySelectorAll("path")]
          }) : this.rings.delete(DD)
        }, this.ringRefs.set(DD, JD)), JD
      }
      setTopBarBottom(DD) {
        this.topBarBottom = DD
      }
      refreshRootFont() {
        this.rootFontPx = aJ()
      }
      frame(DD) {
        const JD = (50 - DD.screenBandPct.y) / 100 * this.viewport.height,
          FD = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + JD
          },
          kD = this.api.checkValid(this.localPlayerId) ? this.api.PB(this.localPlayerId) : null,
          sD = performance.now(),
          xD = this.store.self.frozenEndsAt > sD;
        this.root && xD !== this.shownSelfFrozen && (this.shownSelfFrozen = xD, this.root.classList.toggle("SelfFrozen", xD)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((DD => {
          let [JD] = DD;
          return "frozenFriend" === JD
        })).length));
        let dD = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const uD = (this.touch ? 3 : 2.5) * this.rootFontPx,
          pD = this.store.markers.map(((DD, JD) => JD)).sort(((DD, JD) => {
            var FD, kD;
            return (null !== (FD = MJ[this.store.markers[DD][0]]) && void 0 !== FD ? FD : 9) - (null !== (kD = MJ[this.store.markers[JD][0]]) && void 0 !== kD ? kD : 9)
          }));
        for (const zD of pD) {
          const [JD, pD, jD, tD, eD, yD] = this.store.markers[zD], hD = this.markers.get(zD);
          if (!hD) continue;
          this.target[0] = pD, this.target[1] = jD + 3.3, this.target[2] = tD;
          const rD = DD.projectWorldPosToViewport(this.target),
            GD = null !== rD && void 0 !== rD ? rD : DD.projectWorldPosToScreenPos(this.target),
            BD = (0, YJ.e)({
              x: GD.x,
              y: GD.y,
              text: rD
            }, FD, this.viewport),
            LD = !rD || BD.x !== GD.x || BD.y !== GD.y;
          if (LD && this.touch && BD.y > 55 && (BD.x = Math.min(BD.x, 78)), LD) {
            this.spreadOnEdge(BD);
            const DD = Math.round(180 * Math.atan2((BD.y - 50) / 100 * this.viewport.height, (BD.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(zD) !== DD && (this.shownEdgeDeg.set(zD, DD), hD.marker.style.setProperty("--edgeDeg", 5 * DD + "deg"))
          }
          LD || this.spreadOnScreen(BD);
          const SD = !LD && Math.hypot((BD.x - 50) / 100 * this.viewport.width, (BD.y - 50) / 100 * this.viewport.height) < uD;
          if (this.showFlags(zD, hD.marker, LD, SD), (0, EJ.c)(hD.marker, Math.round(100 * BD.x) / 100, Math.round(100 * BD.y) / 100), "frozenFriend" === JD) {
            const JD = kD && !xD ? Math.hypot(kD[0] - pD, kD[2] - tD) : 1 / 0,
              FD = this.runThaw(zD, hD, JD <= UD, eD, yD, sD);
            JD <= UD && (dD = Math.max(dD, FD)), this.drawRing(zD, DD, pD, jD, tD, JD)
          }
        }
        this.showBar(dD), this.turnArrow(DD.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.WG), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(DD, JD, FD, kD, sD, UD) {
        let dD = this.thaw.get(DD);
        dD || (dD = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(DD, dD)), FD && !dD.inRange && (dD.enteredAt = UD);
        let uD = 0;
        var pD;
        (sD && (uD = kD + (UD - this.store.markersAt) / xD * 100), FD && (uD = Math.max(uD, (UD - dD.enteredAt) / xD * 100)), uD = FD || sD ? Math.min(100, Math.max(uD, dD.shownPct)) : 0, FD !== dD.inRange && (dD.inRange = FD, JD.marker.classList.toggle("InRange", FD)), Math.round(uD) !== Math.round(dD.shownPct)) && (null === (pD = JD.meter) || void 0 === pD || pD.style.setProperty("stroke-dashoffset", String(100 - Math.round(uD))));
        dD.shownPct = uD;
        const zD = RJ(uD);
        return JD.seconds && zD !== dD.seconds && (dD.seconds = zD, JD.seconds.textContent = zD), uD
      }
      showFlags(DD, JD, FD, kD) {
        const sD = (FD ? 1 : 0) | (kD ? 2 : 0);
        this.shownFlags.get(DD) === sD && this.shownMarkerEls.get(DD) === JD || (this.shownFlags.set(DD, sD), this.shownMarkerEls.set(DD, JD), JD.classList.toggle("AtEdge", FD), JD.classList.toggle("NearCentre", kD))
      }
      spreadOnScreen(DD) {
        const {
          width: JD,
          height: FD
        } = this.viewport;
        for (let kD = 0; kD < 4; kD++) {
          const kD = this.screenPlaced.find((kD => Math.hypot((kD.x - DD.x) / 100 * JD, (kD.y - DD.y) / 100 * FD) < 52));
          if (!kD) break;
          const sD = DD.x >= kD.x ? 1 : -1;
          DD.x = Math.max(2, Math.min(98, kD.x + sD * (60 / JD) * 100))
        }
        this.screenPlaced.push({
          x: DD.x,
          y: DD.y
        })
      }
      spreadOnEdge(DD) {
        const {
          width: JD,
          height: FD
        } = this.viewport, kD = Math.abs(DD.x - 50) / 100 >= Math.abs(DD.y - 50) / 100 - .001 && (DD.x < 10 || DD.x > 90);
        for (let sD = 0; sD < 6; sD++) {
          if (!this.edgePlaced.some((kD => Math.hypot((kD.x - DD.x) / 100 * JD, (kD.y - DD.y) / 100 * FD) < 48))) break;
          kD ? DD.y = Math.min(90, DD.y + 48 / FD * 100) : DD.x = Math.min(90, DD.x + 48 / JD * 100)
        }
        this.edgePlaced.push({
          x: DD.x,
          y: DD.y
        })
      }
      showBar(DD) {
        var JD;
        if (!this.bar) return;
        const FD = Math.round(DD);
        if (FD === this.barShownPct) return;
        const kD = FD >= 0;
        if (kD !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", kD), this.barShownPct = FD, FD < 0) return;
        null === (JD = this.bar.fill) || void 0 === JD || JD.style.setProperty("transform", `scaleX(${FD/100})`);
        const sD = RJ(DD);
        this.bar.seconds && sD !== this.barSeconds && (this.barSeconds = sD, this.bar.seconds.textContent = sD)
      }
      keepThawFor(DD) {
        DD !== this.shownCount && (this.shownCount = DD, this.thaw.clear())
      }
      drawRing(DD, JD, FD, kD, sD, xD) {
        var dD;
        const uD = this.rings.get(DD);
        if (!uD) return;
        const pD = xD <= UD;
        uD.group.classList.contains("InRange") !== pD && uD.group.classList.toggle("InRange", pD);
        let zD = "";
        if (xD <= 24) {
          let DD = !1;
          for (let xD = 0; xD <= 40; xD++) {
            const dD = xD / 40 * Math.PI * 2;
            this.target[0] = FD + Math.cos(dD) * UD, this.target[1] = kD + .06, this.target[2] = sD + Math.sin(dD) * UD;
            const uD = JD.projectWorldPosToViewport(this.target);
            uD ? (zD += `${DD?"L":"M"}${uD.x.toFixed(2)} ${uD.y.toFixed(2)}`, DD = !0) : DD = !1
          }
        }
        if ((null === (dD = uD.paths[0]) || void 0 === dD ? void 0 : dD.getAttribute("d")) !== zD)
          for (const UD of uD.paths) UD.setAttribute("d", zD)
      }
      turnArrow(DD) {
        const [JD, FD, kD] = this.store.frozenBy;
        if (!this.arrow || !JD || !this.api.checkValid(this.localPlayerId)) return;
        const sD = this.api.PB(this.localPlayerId),
          UD = Math.round(180 * (Math.atan2(FD - sD[0], kD - sD[2]) - DD) / Math.PI);
        UD !== this.shownArrowDeg && (this.shownArrowDeg = UD, this.arrow.style.transform = `rotate(${UD}deg)`)
      }
    }
    const aJ = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      RJ = DD => `${Math.max(0,(100-DD)/100*1.5).toFixed(1)}s`;
    var HJ = FD(45640),
      oJ = FD(38585);
    const gJ = "FortsHudActive";
    class vJ {
      constructor(DD, JD, FD) {
        this.api = DD, this.localPlayerId = JD, this.store = FD, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = DD => {
          this.element = DD, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = DD => {
          let {
            duration: JD
          } = DD;
          if (!(JD >= 300) || !this.holdsLauncher()) return;
          const FD = performance.now();
          this.firedAt = FD, this.readyAt = FD + JD, this.fireMs = JD
        }, this.onTouchEnd = DD => {
          const JD = DD.changedTouches[0];
          JD && DD.target instanceof HTMLCanvasElement && (this.tap = {
            x: JD.clientX,
            y: JD.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(gJ), this.barToken = SD.h.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const DD = this.element;
        if (!DD) return;
        const JD = performance.now(),
          FD = this.store.self.frozenEndsAt > JD,
          kD = Math.max(0, this.readyAt - JD),
          sD = Math.round(48 * (1 - Math.min(1, kD / this.fireMs))) / 48;
        sD !== this.shownFill && (this.shownFill = sD, DD.style.setProperty("--fortsReload", String(sD)));
        const UD = 0 === kD;
        UD !== this.shownReady && (UD && !1 === this.shownReady && !FD && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = UD, DD.classList.toggle("Ready", UD)), FD !== this.shownFrozen && (this.shownFrozen = FD, DD.classList.toggle("Frozen", FD));
        const xD = (0, oJ.b)();
        xD !== this.shownTapAim && (this.shownTapAim = xD, DD.classList.toggle("TapAim", xD)), UD || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const dD = xD && this.tapPlaced && JD < this.tapShownUntil;
        dD !== this.shownTapVisible && (this.shownTapVisible = dD, DD.classList.toggle("TapShown", dD))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const DD = performance.now();
        if (!(this.store.self.frozenEndsAt > DD) && this.holdsLauncher()) {
          if ((0, oJ.b)()) {
            if (DD - this.tap.at > 150) return;
            this.placeAtTap()
          }
          DD >= this.readyAt - HJ.c || DD - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const DD of this.timers.values()) window.clearTimeout(DD);
        SD.h.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(gJ), this.element = null
      }
      holdsLauncher() {
        var DD;
        return "Snowball Launcher" === (null === (DD = this.api.dN(this.localPlayerId)) || void 0 === DD ? void 0 : DD.name)
      }
      placeAtTap() {
        const DD = this.element;
        DD && (this.tapPlaced = !0, DD.style.setProperty("--fortsTapX", `${this.tap.x}px`), DD.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(DD, JD) {
        const FD = this.element;
        FD && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + JD), FD.classList.remove(DD), FD.offsetWidth, FD.classList.add(DD), window.clearTimeout(this.timers.get(DD)), this.timers.set(DD, window.setTimeout((() => {
          FD.classList.remove(DD)
        }), JD)))
      }
    }
    class PJ {
      constructor(DD) {
        this.api = DD, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(DD, JD) {
        const FD = document.createElement("div");
        FD.className = "FortsSplat Froze", FD.hidden = !0;
        for (let sD = 0; sD < 8; sD++) {
          const DD = document.createElement("i");
          DD.style.rotate = 45 * sD + "deg", FD.append(DD)
        }
        const kD = document.createElement("b");
        kD.textContent = "FROZEN!", FD.append(kD), this.root.append(FD), this.splats.push({
          element: FD,
          victimId: DD,
          feet: JD,
          until: performance.now() + 800
        })
      }
      frame(DD) {
        if (0 === this.splats.length) return;
        const JD = performance.now();
        this.splats = this.splats.filter((FD => {
          var kD;
          if (JD >= FD.until) return FD.element.remove(), !1;
          const sD = null !== (kD = this.api.getPositionView(FD.victimId)) && void 0 !== kD ? kD : FD.feet;
          this.target[0] = sD[0], this.target[1] = sD[1] + 1.1, this.target[2] = sD[2];
          const UD = DD.projectWorldPosToViewport(this.target);
          return (0, EJ.g)(FD.element, !UD), UD && (0, EJ.c)(FD.element, UD.x, UD.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const lJ = {
      ...jD.g,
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
    const OJ = function(DD, JD, FD, kD) {
      let {
        localPlayerId: sD
      } = kD;
      const UD = new oD;
      let xD = null,
        dD = null,
        jD = null,
        tD = null,
        eD = null;
      return {
        onCreate: DD => {
          xD = new vJ(DD, sD, UD), dD = new NJ(DD, sD, UD), jD = new PJ(DD), tD = new zD.d(DD, lJ), eD = (0, pD.M)((0, uD.createElement)(CJ, {
            store: UD,
            reticle: xD,
            markers: dD
          }))
        },
        onClose: () => {
          var DD, JD, FD, kD, sD;
          null === (DD = eD) || void 0 === DD || DD(), null === (JD = xD) || void 0 === JD || JD.dispose(), xD = null, null === (FD = dD) || void 0 === FD || FD.dispose(), dD = null, null === (kD = jD) || void 0 === kD || kD.dispose(), jD = null, null === (sD = tD) || void 0 === sD || sD.dispose(), tD = null, UD.dispose()
        },
        onAfterRender: (DD, JD) => {
          var FD, kD, sD, uD;
          null === (FD = xD) || void 0 === FD || FD.frame(), null === (kD = dD) || void 0 === kD || kD.frame(JD), null === (sD = jD) || void 0 === sD || sD.frame(JD), null === (uD = tD) || void 0 === uD || uD.onAfterRender(JD.cameraPosition, function(DD) {
            const JD = DD.round.wire;
            return "round" !== JD[0] ? 0 : "blizzard" === JD[5] || "suddenDeath" === JD[5] ? 1 : .25
          }(UD))
        },
        onPlayerClick: DD => {
          var JD;
          DD === sD && (null === (JD = xD) || void 0 === JD || JD.clicked())
        },
        onReceivedMessageFromServer: (DD, JD) => {
          switch (DD) {
            case "fortsRound":
              UD.receiveRound(JD);
              break;
            case "fortsSelf":
              UD.receiveSelf(JD);
              break;
            case "fortsToast":
              UD.receiveToast(JD);
              break;
            case "fortsIntro":
              UD.receiveIntro(JD);
              break;
            case "fortsHit": {
              var FD, kD;
              const [DD, sD, UD, dD] = JD;
              null === (FD = xD) || void 0 === FD || FD.hit(), null === (kD = jD) || void 0 === kD || kD.add(DD, [sD, UD, dD]);
              break
            }
            case "fortsFrozenBy":
              UD.receiveFrozenBy(JD);
              break;
            case "fortsMarkers":
              UD.receiveMarkers(JD);
              break;
            case "fortsBoard":
              UD.receiveBoard(JD);
              break;
            case "fortsItem":
              UD.receiveItem(JD);
              break;
            case "fortsRoundEnd":
              UD.receiveRoundEnd(JD)
          }
        }
      }
    }
  },
  66346: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD
    });
    var kD = FD(2772),
      sD = FD(66335),
      UD = FD(1349);

    function xD(DD) {
      let {
        status: JD,
        cards: FD
      } = DD;
      const xD = (0, kD.l)("localPlayerAlive");
      return (0, sD.k)() ? null : (0, UD.jsxs)(UD.Fragment, {
        children: [JD, xD && FD]
      })
    }
  },
  66351: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => LD,
      e: () => fD,
      h: () => GD,
      j: () => SD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1788),
      dD = FD(1530),
      uD = FD(39071),
      pD = FD(1377),
      zD = FD(42142),
      jD = FD(1127),
      tD = FD(18),
      eD = FD(1447),
      yD = FD(66356),
      hD = FD(1349);
    const rD = 10;

    function GD(DD) {
      let {
        waiting: JD,
        waitingFor: FD,
        startsAt: sD,
        lead: UD,
        children: xD
      } = DD;
      const [zD, eD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(null), {
        isTouchScreen: LD
      } = (0, tD.p)(["isTouchScreen"]), SD = (0, jD.n)(pD.i) && LD, {
        top: fD,
        belowToasts: nD
      } = (0, uD.G)(zD, rD, !1, SD);
      (0, yD.c)(SD ? null : zD, fD);
      const qD = null === nD ? fD : Math.max(null !== fD && void 0 !== fD ? fD : 0, nD);
      return (0, hD.jsx)("div", {
        ref: GD,
        className: "LobbyStatusContainer",
        style: null === qD ? void 0 : {
          top: qD
        },
        children: (0, hD.jsxs)("div", {
          ref: eD,
          className: "LobbyStatus",
          children: [(0, hD.jsx)(BD, {
            waiting: JD,
            waitingFor: FD,
            startsAt: sD,
            lead: UD
          }), void 0 !== xD && (0, hD.jsx)(dD.e, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: xD
          })]
        })
      })
    }

    function BD(DD) {
      let {
        waiting: JD,
        waitingFor: FD,
        startsAt: kD,
        lead: sD
      } = DD;
      const {
        t: xD
      } = (0, eD.I)(), uD = (0, zD.f)(JD ? 0 : kD);
      return (0, hD.jsxs)(dD.e, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== sD && (0, hD.jsx)("span", {
          className: "LobbyCountdownLead",
          children: sD
        }), JD && (0, hD.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === FD ? xD("clientGameLobby:waiting") : xD(1 === FD ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: FD
          })
        }), !JD && (0, hD.jsxs)(hD.Fragment, {
          children: [(0, hD.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: xD("clientGameLobby:startingIn")
          }), (0, hD.jsx)("span", {
            className: UD()("LobbyCountdownTime", {
              Soon: uD < rD
            }),
            children: (0, zD.b)(uD)
          })]
        })]
      })
    }

    function LD(DD) {
      let {
        count: JD,
        cap: FD,
        mine: kD,
        style: sD,
        label: xD,
        className: dD,
        title: uD
      } = DD;
      const {
        t: pD
      } = (0, eD.I)();
      return (0, hD.jsxs)("span", {
        className: UD()("LobbyPad", dD, {
          Mine: kD,
          Full: JD >= FD
        }),
        style: sD,
        title: uD,
        children: [xD, (0, hD.jsx)("span", {
          className: "LobbyPadCount",
          children: pD("clientGameLobby:teamCount", {
            count: JD,
            cap: FD
          })
        })]
      })
    }

    function SD(DD) {
      let {
        onPad: JD
      } = DD;
      const {
        t: FD
      } = (0, eD.I)(), {
        isTouchScreen: kD
      } = (0, tD.p)(["isTouchScreen"]);
      return (0, hD.jsx)("span", {
        className: "LobbyTeamHint",
        children: FD(kD ? "clientGameLobby:teamHintTouch" : JD ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function fD(DD) {
      let {
        count: JD,
        max: FD
      } = DD;
      const {
        t: kD
      } = (0, eD.I)();
      return (0, hD.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, hD.jsx)(xD.e, {
          name: "user-group"
        }), kD("clientGameLobby:players", {
          count: JD,
          max: FD
        })]
      })
    }
  },
  66335: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => tD,
      d: () => rD,
      h: () => hD,
      i: () => eD,
      k: () => yD,
      n: () => jD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(2772),
      dD = FD(4108),
      uD = FD(1530),
      pD = FD(1508),
      zD = FD(1349);

    function jD() {
      const DD = (0, xD.l)("hiddenPlayerNames");
      return (0, kD.useCallback)((JD => "" === JD ? "" : (0, pD.f)(JD, DD)), [DD])
    }

    function tD(DD) {
      var JD;
      let {
        playerId: FD
      } = DD;
      const kD = null === (JD = (0, xD.l)("players").byId[FD]) || void 0 === JD ? void 0 : JD.cosmetics;
      return (0, zD.jsx)(dD.b, {
        cosmetics: null !== kD && void 0 !== kD ? kD : {}
      })
    }

    function eD() {
      return (0, xD.h)("players", (DD => DD.localId))
    }

    function yD() {
      return (0, xD.h)("connectedGame", (DD => DD.replay))
    }

    function hD(DD) {
      let {
        icon: JD,
        value: FD,
        label: kD,
        gold: sD = !1,
        surface: xD
      } = DD;
      return (0, zD.jsxs)(uD.e, {
        level: 2,
        surface: xD,
        className: "MatchStat",
        children: [(0, zD.jsxs)("b", {
          className: UD()("FullyFancyText", {
            Gold: sD
          }),
          children: [JD, FD]
        }), (0, zD.jsx)("span", {
          className: "SmallTextBold",
          children: kD
        })]
      })
    }

    function rD(DD) {
      let {
        children: JD
      } = DD;
      return (0, zD.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: JD
      })
    }
  },
  66364: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD
    });
    var kD = FD(66),
      sD = FD(39071),
      UD = FD(22),
      xD = FD(2481);

    function dD(DD, JD, FD, dD) {
      const uD = (0, kD.useRef)(dD);
      uD.current = dD, (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const {
          offsetVar: JD,
          gapRem: kD,
          find: dD,
          watch: pD
        } = FD, zD = DD => {
          const FD = null === DD ? "" : `${DD}px`;
          document.body.style.getPropertyValue(JD) !== FD && (document.body.style.setProperty(JD, FD), UD.h.zj(sD.e))
        }, jD = new ResizeObserver((() => {
          eD()
        }));
        jD.observe(DD);
        let tD = [];
        const eD = () => {
          var JD;
          (() => {
            const DD = [sD.f, ...void 0 === pD ? [] : [pD]].map((DD => document.querySelector(DD))).filter((DD => null !== DD));
            tD = (0, sD.x)(jD, tD, DD)
          })();
          const FD = DD.getBoundingClientRect(),
            UD = dD(FD);
          if (null === (JD = uD.current) || void 0 === JD || JD.call(uD, UD ? {
              part: UD,
              rect: FD
            } : null), !UD) return void zD(null);
          const eD = kD * (0, xD.getRemInPx)(),
            yD = UD.getBoundingClientRect().top - parseFloat(getComputedStyle(UD).marginTop);
          zD(Math.max(Math.ceil(eD), Math.ceil(FD.bottom + sD.k - yD)))
        };
        eD(), window.addEventListener("resize", eD);
        const yD = setInterval(eD, sD.d);
        return () => {
          var DD;
          clearInterval(yD), jD.disconnect(), window.removeEventListener("resize", eD), zD(null), null === (DD = uD.current) || void 0 === DD || DD.call(uD, null)
        }
      }), [DD, JD, FD])
    }
  },
  66356: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(39071),
      sD = FD(66364);
    const UD = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: DD => {
        const JD = document.querySelector(kD.h);
        return JD && (0, kD.z)(JD, DD) ? JD : null
      },
      watch: kD.h
    };

    function xD(DD, JD, FD) {
      (0, sD.e)(DD, JD, UD, FD && (DD => {
        FD(null !== DD && (0, kD.C)(DD.part, DD.rect))
      }))
    }
  },
  66439: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      g: () => UD
    });
    const kD = new WeakMap;

    function sD(DD) {
      let JD = kD.get(DD);
      return JD || (JD = {
        hidden: DD.hidden,
        x: NaN,
        y: NaN
      }, kD.set(DD, JD)), JD
    }

    function UD(DD, JD) {
      const FD = sD(DD);
      FD.hidden !== JD && (FD.hidden = JD, DD.hidden = JD)
    }

    function xD(DD, JD, FD) {
      const kD = sD(DD);
      kD.x === JD && kD.y === FD || (kD.x = JD, kD.y = FD, DD.style.translate = `${JD}vw ${FD}vh`)
    }
  },
  45640: (DD, JD, FD) => {
    function kD(DD) {
      return void 0 !== DD && null !== DD && DD > 0 ? DD : void 0
    }

    function sD(DD, JD) {
      var FD, sD;
      const UD = DD.msPerRound,
        xD = kD(JD.fireRate),
        dD = void 0 === xD ? void 0 : 60 / xD * 1e3,
        uD = null !== dD && void 0 !== dD ? dD : UD,
        pD = kD(JD.fireRateWithHeldTouch),
        zD = void 0 === pD ? uD : 60 / pD * 1e3,
        jD = kD(JD.cadenceMs),
        tD = null !== (FD = null !== (sD = null !== jD && void 0 !== jD ? jD : dD) && void 0 !== sD ? sD : DD.cadenceMs) && void 0 !== FD ? FD : UD,
        eD = void 0 !== (yD = JD.equipDelay) && null !== yD && yD >= 0 ? yD : void 0;
      var yD;
      const hD = JD => null !== eD && void 0 !== eD ? eD : JD || void 0 !== jD ? void 0 : DD.equipDelay;
      return {
        mouseMs: uD,
        touchMs: zD,
        cadenceMs: tD,
        mouseEquipDelay: hD(void 0 !== xD),
        touchEquipDelay: hD(void 0 !== xD || void 0 !== pD)
      }
    }

    function UD(DD, JD) {
      return JD ? DD.touchMs : DD.mouseMs
    }
    FD.d(JD, {
      c: () => uD,
      g: () => dD,
      j: () => pD,
      n: () => xD,
      r: () => zD,
      t: () => jD,
      u: () => UD,
      v: () => sD
    });
    const xD = 1e3 / FD(870).g.clientTicksPerSecond / 2,
      dD = 70,
      uD = 50,
      pD = 1.2;
    class zD {
      constructor(DD) {
        this.catchUpMs = DD, this.next = 0, this.restart = !0
      }
      arm(DD) {
        this.next = DD, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(DD) {
        return function(DD, JD) {
          return JD > DD - xD
        }(this.next, DD)
      }
      fired(DD, JD, FD) {
        const kD = this.restart ? DD : function(DD, JD, FD, kD, sD) {
          return !sD || JD - DD > Math.max(FD, kD) ? Math.max(DD, JD) : Math.max(DD, JD - (kD - xD))
        }(this.next, DD, JD, this.catchUpMs, FD);
        return this.follow(kD, JD), kD
      }
      follow(DD, JD) {
        this.next = DD + JD, this.restart = !1
      }
    }

    function jD(DD, JD, FD) {
      const kD = FD - .9 * DD.cadenceMs,
        sD = JD ? DD.touchEquipDelay : DD.mouseEquipDelay;
      return {
        firstShotDue: void 0 === sD ? kD + UD(DD, JD) + xD : FD + Math.max(sD, xD),
        soundLastRoundFired: kD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);