export const id = 35;
export const ids = [35];
export const modules = {
  39038: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI
    });
    var pI = iI(7082),
      rI = iI(7064);

    function mI(II) {
      let {
        children: JI,
        showing: iI,
        globallyUniqueKey: mI,
        alwaysMountChildren: EI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: wI = !1
      } = II;
      return (0, rI.e)(!0, iI, mI, wI), (0, pI.b)(gI, iI), iI || EI ? JI : null
    }
  },
  39411: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(66);

    function rI(II, JI) {
      (0, pI.useLayoutEffect)((() => {
        if (!JI) return;
        const iI = document.documentElement.classList;
        return iI.add(II), () => {
          iI.remove(II)
        }
      }), [II, JI])
    }
  },
  67152: (II, JI, iI) => {
    function pI(II, JI, iI) {
      var pI;
      const {
        width: rI,
        height: mI
      } = iI, EI = null !== (pI = II.text) && void 0 !== pI ? pI : II, gI = (EI.x / 100 - .5) * rI, wI = (EI.y / 100 - .5) * mI, MI = rI / 2 - JI.x;
      if (null !== II.text && Math.abs(gI) <= MI && wI >= JI.top - mI / 2 && wI <= mI / 2 - JI.bottom) return {
        x: EI.x,
        y: EI.y
      };
      const uI = Math.min(0 === gI ? 1 / 0 : MI / Math.abs(gI), wI > 0 ? (mI / 2 - JI.bottom) / wI : wI < 0 ? (JI.top - mI / 2) / wI : 1 / 0);
      return !Number.isFinite(uI) || uI < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + gI * uI / rI * 100,
        y: 50 + wI * uI / mI * 100
      }
    }
    iI.d(JI, {
      b: () => pI
    })
  },
  67500: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => QJ
    });
    let pI = function(II) {
      return II[II.Info = 0] = "Info", II[II.Own = 1] = "Own", II[II.Present = 2] = "Present", II[II.Urgent = 3] = "Urgent", II
    }({});
    const rI = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      mI = 2.5,
      EI = 1500,
      gI = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var wI = iI(66),
      MI = iI(4411),
      uI = iI(67252),
      xI = iI(67259),
      kI = iI(1427),
      eI = iI.n(kI),
      PI = iI(42458),
      DI = iI(1566),
      LI = iI(42503),
      XI = iI(2002),
      HI = iI(39411),
      qI = iI(42480),
      hI = iI(19),
      ZI = iI(32),
      KI = iI(66827);
    const yI = 180,
      cI = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function nI(II, JI, iI) {
      const [, , ...pI] = II;
      return [JI, iI, ...pI]
    }

    function CI(II, JI, iI) {
      const pI = JSON.stringify(JI.wire[1]),
        rI = II.waiting.filter((II => JSON.stringify(II.wire[1]) !== pI)),
        mI = JI.wire[5],
        EI = rI.findIndex((II => II.wire[5] < mI)),
        gI = -1 === EI ? [...rI, JI] : [...rI.slice(0, EI), JI, ...rI.slice(EI)];
      if (gI.length > 4) {
        const II = gI[gI.length - 1].wire[5];
        gI.splice(gI.findIndex((JI => JI.wire[5] === II)), 1)
      }
      const {
        plate: wI
      } = II, MI = null !== wI && wI.until > iI ? {
        ...wI,
        until: Math.max(iI, Math.min(wI.until, II.plateShownAt + 1800))
      } : wI;
      return {
        ...II,
        plate: MI,
        waiting: gI
      }
    }

    function FI(II, JI) {
      let iI = II;
      if (iI.big && JI >= iI.big.until + yI && (iI = {
          ...iI,
          big: null
        }), iI.plate && JI < iI.plate.until + yI) return iI;
      const pI = iI.waiting.filter((II => JI - II.at < 8e3));
      if (0 === pI.length) return null === iI.plate && 0 === iI.waiting.length ? iI : {
        ...iI,
        plate: null,
        waiting: []
      };
      const [rI, ...mI] = pI, EI = mI.length > 0 ? Math.min(rI.wire[3], 1800) : rI.wire[3];
      return {
        ...iI,
        plate: {
          ...rI,
          until: JI + EI
        },
        plateShownAt: JI,
        waiting: mI
      }
    }
    const NI = "fortsRoundChanged",
      AI = "fortsSelfChanged",
      VI = "fortsToastChanged",
      bI = "fortsMarkersChanged",
      WI = "fortsRoundEndChanged",
      GI = "fortsFrozenByChanged",
      jI = "fortsItemChanged",
      oI = "fortsBoardChanged",
      fI = "fortsIntroChanged",
      sI = ["", !1, 0, 0, [], null],
      tI = "snowballFortsHintsSeen";

    function SI() {
      var II;
      return null !== (II = ZI.g.getItem(tI)) && void 0 !== II ? II : []
    }

    function TI(II) {
      var JI;
      const iI = II[1][0];
      return null !== (JI = rI.find((II => II === iI))) && void 0 !== JI ? JI : null
    }
    class dI {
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
        }, this.toasts = cI, this.intro = {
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
          wire: sI,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(II) {
        const JI = "round" === II[0] && "starting" !== II[5] ? (0, KI.b)(II[4], this.round.endsAt) : 0;
        this.round = {
          wire: II,
          endsAt: JI,
          move: this.lineMove(II)
        }, "round" === II[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === II[0] && this.receiveBoard(sI), hI.p.Mx(NI, this.round, !0)
      }
      lineMove(II) {
        const JI = this.round.wire;
        if ("round" !== II[0] || "starting" === II[5]) return null;
        if ("round" !== JI[0] || "starting" === JI[5] || JI[2] === II[2]) return this.round.move;
        const iI = II[2] - JI[2],
          pI = iI > 0 ? "Ice" : "Snow",
          rI = Math.abs(iI),
          mI = performance.now(),
          EI = this.round.move,
          gI = (null === EI || void 0 === EI ? void 0 : EI.gainer) === pI && mI - this.moveAt < 100;
        return this.moveAt = mI, {
          gainer: pI,
          rows: gI ? EI.rows + rI : rI,
          key: ++this.moveKey
        }
      }
      receiveSelf(II) {
        let [, , JI, iI, pI] = II;
        const rI = performance.now(),
          mI = this.self.frozenEndsAt > rI;
        this.self = {
          frozenEndsAt: JI > 0 ? rI + JI : 0,
          frozenMs: JI > 0 ? mI ? this.self.frozenMs : JI : 1,
          thawing: iI,
          protectedEndsAt: pI > 0 ? rI + pI : 0
        }, hI.p.Mx(AI, this.self, !0)
      }
      receiveToast(II) {
        const JI = this.unseenOnly(II);
        JI && this.setToasts(function(II, JI, iI, rI) {
          const mI = {
            wire: JI,
            key: iI,
            at: rI,
            until: rI + JI[3]
          };
          if ("big" === JI[0]) {
            if (JI[5] === pI.Urgent || rI - II.lastBigAt >= 15e3) {
              const {
                big: JI
              } = II;
              return FI({
                ...null !== JI && JI.until - rI > JI.wire[3] / 2 && JI.wire[5] !== pI.Urgent ? CI(II, {
                  ...JI,
                  at: rI,
                  wire: nI(JI.wire, "plate", JI.wire[1])
                }, rI) : II,
                big: mI,
                lastBigAt: rI
              }, rI)
            }
            return FI(CI(II, {
              ...mI,
              wire: nI(JI, "plate", JI[1])
            }, rI), rI)
          }
          return FI(CI(II, mI, rI), rI)
        }(this.toasts, JI, ++this.toastKey, performance.now()))
      }
      receiveIntro(II) {
        let [JI, iI, pI, rI] = II;
        this.intro = {
          map: JI,
          isNew: iI,
          modifier: pI,
          key: this.intro.key + 1,
          until: performance.now() + rI
        }, hI.p.Mx(fI, this.intro, !0)
      }
      receiveMarkers(II) {
        this.markers = II, this.markersAt = performance.now(), hI.p.Mx(bI, this.markers, !0)
      }
      receiveRoundEnd(II) {
        const JI = "roundEnd" === II[0] ? performance.now() + II[6] : 0;
        this.roundEnd = {
          wire: II,
          key: this.roundEnd.key + 1,
          closesAt: JI
        }, hI.p.Mx(WI, this.roundEnd, !0)
      }
      receiveItem(II) {
        let [JI, iI, pI, rI] = II;
        this.item = {
          item: JI,
          charges: iI,
          endsAt: performance.now() + pI,
          ms: Math.max(1, rI)
        }, hI.p.Mx(jI, this.item, !0)
      }
      receiveBoard(II) {
        this.board = {
          wire: II,
          startsAt: (0, KI.b)(II[2], this.board.startsAt)
        }, hI.p.Mx(oI, this.board, !0)
      }
      receiveFrozenBy(II) {
        this.frozenBy = II, hI.p.Mx(GI, this.frozenBy, !0)
      }
      unseenOnly(II) {
        const JI = TI(II);
        return JI && SI().includes(JI) ? "warmGot" === JI ? nI(II, II[0], ["warmReady"]) : null : II
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(II) {
        var JI;
        window.clearTimeout(this.toastTimer);
        const {
          plate: iI
        } = II;
        iI && iI.key !== (null === (JI = this.toasts.plate) || void 0 === JI ? void 0 : JI.key) && function(II) {
          const JI = TI(II),
            iI = SI();
          JI && !iI.includes(JI) && ZI.g.setItem(tI, [...iI, JI])
        }(iI.wire), II !== this.toasts && (this.toasts = II, hI.p.Mx(VI, this.toasts, !0));
        const pI = function(II) {
          const JI = [II.big, II.plate].filter((II => null !== II)).map((II => II.until + yI));
          return JI.length > 0 ? Math.min(...JI) : null
        }(II);
        null !== pI && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(FI(this.toasts, performance.now()))
        }), Math.max(0, pI - performance.now())))
      }
    }
    const aI = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      OI = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      YI = {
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
      RI = {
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
      QI = {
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
      UI = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      lI = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function vI(II) {
      return II.length > 12 ? `${II.slice(0,12)}\u2026` : II
    }
    var zI = iI(1453);

    function BI(II) {
      let {
        className: JI
      } = II;
      return (0, zI.jsx)("svg", {
        className: JI,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, zI.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((II => (0, zI.jsxs)("g", {
            transform: `rotate(${II})`,
            children: [(0, zI.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, zI.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, zI.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, II)))
        })
      })
    }

    function IJ(II) {
      let {
        className: JI
      } = II;
      return (0, zI.jsxs)("svg", {
        className: JI,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, zI.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, zI.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, zI.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, zI.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, zI.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, zI.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, zI.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function JJ(II) {
      let {
        className: JI
      } = II;
      return (0, zI.jsxs)("svg", {
        className: JI,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, zI.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, zI.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, zI.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, zI.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function iJ(II) {
      let {
        className: JI
      } = II;
      return (0, zI.jsx)("svg", {
        className: JI,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, zI.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const pJ = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      rJ = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      mJ = (0, wI.memo)((function(II) {
        let {
          store: JI
        } = II;
        const {
          t: iI
        } = (0, DI.D)(), pI = (0, XI.h)(WI, JI.roundEnd), rI = Math.max(0, Math.ceil((0, qI.g)(pI.closesAt))), {
          wire: mI
        } = pI, EI = "roundEnd" === mI[0];
        if ((0, HI.c)("FortsStateRoundOver", EI), !EI) return null;
        const [, gI, wI, MI, uI, xI, , kI, PI, LI] = mI, hI = function(II, JI) {
          let [, , iI, pI, rI, , , , , , mI] = JI;
          if (!iI) return "suddenDeathTime" === mI ? II("snowballFortsHud:decidedLevel") : "";
          const EI = II(aI[iI]),
            gI = II(aI["Ice" === iI ? "Snow" : "Ice"]),
            wI = "Ice" === iI ? pI : rI - pI;
          switch (mI) {
            case "fort":
              return II("snowballFortsHud:decidedFort", {
                team: EI,
                loser: gI
              });
            case "ground":
              return II("snowballFortsHud:decidedGround", {
                team: EI,
                won: wI,
                lost: rI - wI
              });
            case "suddenDeath":
              return II("snowballFortsHud:decidedSuddenDeath", {
                team: EI
              });
            case "suddenDeathTime":
              return II("snowballFortsHud:decidedSuddenDeathTime", {
                team: EI
              });
            case "teamLeft":
              return II("snowballFortsHud:decidedTeamLeft", {
                team: EI,
                loser: gI
              });
            default:
              return II("snowballFortsHud:teamWins", {
                team: EI
              })
          }
        }(iI, mI);
        return (0, zI.jsxs)("div", {
          className: eI()("FortsRoundEnd", `Result-${gI}`, wI && `Winner-${wI}`),
          children: [(0, zI.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, zI.jsx)("div", {
              className: "FortsRibbon",
              children: (0, zI.jsx)("span", {
                children: iI(pJ[gI])
              })
            })
          }), hI && (0, zI.jsx)("div", {
            className: "FortsRoundEndSub",
            children: hI
          }), (0, zI.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, zI.jsx)(BI, {
              className: "FortsRoundEndCrest Ice"
            }), (0, zI.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, zI.jsx)("i", {
                style: {
                  width: MI / uI * 100 + "%"
                }
              }), (0, zI.jsx)("b", {
                style: {
                  left: MI / uI * 100 + "%"
                }
              })]
            }), (0, zI.jsx)(IJ, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, zI.jsx)("div", {
            className: "FortsRoundEndYou",
            children: iI("snowballFortsHud:youStats", {
              freezes: PI,
              thaws: LI
            })
          }), xI.length > 0 && (0, zI.jsx)("div", {
            className: "FortsAwards",
            children: xI.map((II => {
              let [JI, pI, rI, mI] = II;
              return (0, zI.jsxs)("div", {
                className: eI()("FortsAward", `Team-${mI}`),
                children: [(0, zI.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: iI(rJ[JI].title)
                }), (0, zI.jsx)("div", {
                  className: eI()("FortsAwardName", {
                    Long: pI.length > 14
                  }),
                  children: pI
                }), (0, zI.jsx)("div", {
                  className: "FortsAwardValue",
                  children: iI(rJ[JI].count, {
                    count: rI
                  })
                })]
              }, JI)
            }))
          }), (0, zI.jsxs)("div", {
            className: "FortsNextRound",
            children: [iI("snowballFortsHud:toLobby", {
              seconds: rI
            }), kI && (0, zI.jsx)("b", {
              children: iI("snowballFortsHud:nextMap", {
                map: kI
              })
            })]
          })]
        }, pI.key)
      }));
    var EJ = iI(12),
      gJ = iI(1928);
    const wJ = {
      gift: {
        Icon: JJ,
        fill: "Gold"
      },
      crate: {
        Icon: function(II) {
          let {
            className: JI
          } = II;
          return (0, zI.jsxs)("svg", {
            className: JI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, zI.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, zI.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, zI.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, zI.jsx)("rect", {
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
        Icon: function(II) {
          let {
            className: JI
          } = II;
          return (0, zI.jsxs)("svg", {
            className: JI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, zI.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, zI.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, zI.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, zI.jsx)("path", {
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
        Icon: function(II) {
          let {
            className: JI
          } = II;
          return (0, zI.jsxs)("svg", {
            className: JI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, zI.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, zI.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, zI.jsx)("path", {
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
        Icon: function(II) {
          let {
            className: JI
          } = II;
          return (0, zI.jsxs)("svg", {
            className: JI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, zI.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, zI.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, zI.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, zI.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, zI.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, zI.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, zI.jsx)("circle", {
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
        Icon: function(II) {
          let {
            className: JI
          } = II;
          return (0, zI.jsxs)("svg", {
            className: JI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, zI.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, zI.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, zI.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, zI.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, zI.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, zI.jsx)("circle", {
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
        Icon: function(II) {
          let {
            className: JI
          } = II;
          return (0, zI.jsxs)("svg", {
            className: JI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, zI.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, zI.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: BI,
        fill: "Ice"
      },
      snowman: {
        Icon: IJ,
        fill: "Ice"
      },
      star: {
        Icon: iJ,
        fill: "Pine"
      },
      wall: {
        Icon: function(II) {
          let {
            className: JI
          } = II;
          return (0, zI.jsxs)("svg", {
            className: JI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, zI.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, zI.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function MJ(II) {
      let {
        icon: JI,
        className: iI
      } = II;
      if (!JI || !(JI in wJ)) return null;
      const {
        Icon: pI,
        fill: rI
      } = wJ[JI];
      return (0, zI.jsx)("div", {
        className: `FortsBadge Fill-${rI}${iI?` ${iI}`:""}`,
        children: (0, zI.jsx)(pI, {})
      })
    }
    const uJ = "snowballFortsIntroShown";

    function xJ(II) {
      var JI;
      const iI = (0, XI.h)(fI, II.intro),
        [pI, rI] = (0, wI.useState)(null);
      (0, wI.useEffect)((() => {
        var II;
        const JI = performance.now();
        if (iI.until <= JI) return;
        const pI = null !== (II = ZI.g.getItem(uJ)) && void 0 !== II ? II : 0;
        ZI.g.setItem(uJ, pI + 1);
        const mI = pI < 3;
        rI({
          view: iI,
          card: mI,
          until: mI ? JI + 11e3 : iI.until,
          closableAt: JI + 1e3
        })
      }), [iI]);
      return {
        shown: function(II) {
          const [, JI] = (0, wI.useState)(0);
          return (0, wI.useEffect)((() => {
            const iI = II - performance.now();
            if (iI <= 0) return;
            const pI = window.setTimeout((() => {
              JI((II => II + 1))
            }), iI);
            return () => {
              window.clearTimeout(pI)
            }
          }), [II]), II > performance.now()
        }(null !== (JI = null === pI || void 0 === pI ? void 0 : pI.until) && void 0 !== JI ? JI : 0) ? pI : null,
        close: (0, wI.useCallback)((() => {
          rI(null)
        }), [])
      }
    }

    function kJ(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI
      } = (0, DI.D)();
      return (0, zI.jsxs)(zI.Fragment, {
        children: [JI.map, JI.isNew && (0, zI.jsx)("span", {
          className: "FortsNewMap",
          children: iI("clientGameLobby:new")
        }), JI.modifier && `${JI.map?" \xb7 ":""}${iI(YI[JI.modifier].name)}`]
      })
    }

    function eJ(II) {
      var JI, iI;
      let {
        shown: pI,
        team: rI,
        close: mI
      } = II;
      const {
        t: EI
      } = (0, DI.D)(), {
        isTouchScreen: gI
      } = (0, EJ.o)(["isTouchScreen"]), MI = (0, gJ.D)(), [uI, xI] = (0, wI.useState)(null), {
        top: kI
      } = (0, LI.E)(uI), PI = null !== (JI = null === pI || void 0 === pI ? void 0 : pI.card) && void 0 !== JI && JI;
      (0, HI.c)("FortsStateIntro", PI);
      const XI = null !== (iI = null === pI || void 0 === pI ? void 0 : pI.closableAt) && void 0 !== iI ? iI : 0;
      if ((0, wI.useEffect)((() => {
          if (!PI) return;
          const II = () => {
            performance.now() >= XI && mI()
          };
          return window.addEventListener("pointerdown", II, !0), () => {
            window.removeEventListener("pointerdown", II, !0)
          }
        }), [PI, XI, mI]), !PI || !pI) return null;
      const qI = Boolean(pI.view.map || pI.view.modifier);
      return (0, zI.jsxs)("div", {
        ref: xI,
        className: eI()("FortsIntro", `Team-${rI}`),
        style: null === kI ? void 0 : {
          top: `max(${kI}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [qI && (0, zI.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, zI.jsx)(kJ, {
            view: pI.view
          })
        }), (0, zI.jsx)("div", {
          className: "FortsIntroLead",
          children: EI("snowballFortsHud:youreOn")
        }), (0, zI.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === rI ? (0, zI.jsx)(BI, {
            className: "FortsIntroCrest"
          }) : (0, zI.jsx)(IJ, {
            className: "FortsIntroCrest"
          }), EI(aI[rI])]
        }), (0, zI.jsx)("div", {
          className: "FortsIntroGoal",
          children: EI("snowballFortsHud:introGoal")
        }), (0, zI.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, zI.jsx)(DJ, {
            icon: "snowflake",
            text: EI("snowballFortsHud:stepThrow")
          }), (0, zI.jsx)(DJ, {
            icon: "wall",
            text: EI("snowballFortsHud:stepBuild")
          }), (0, zI.jsx)(DJ, {
            icon: "snowman",
            text: EI("snowballFortsHud:stepThaw")
          })]
        }), !MI && (0, zI.jsx)("div", {
          className: "FortsIntroClose",
          children: EI(gI ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, pI.view.key)
    }

    function PJ(II) {
      let {
        shown: JI,
        team: iI
      } = II;
      const {
        t: pI
      } = (0, DI.D)();
      if (!JI || JI.card) return null;
      const rI = Boolean(JI.view.map || JI.view.modifier);
      return (0, zI.jsxs)("div", {
        className: eI()("FortsTeamChip", `Team-${iI}`),
        children: ["Ice" === iI ? (0, zI.jsx)(BI, {
          className: "FortsTeamChipCrest"
        }) : (0, zI.jsx)(IJ, {
          className: "FortsTeamChipCrest"
        }), (0, zI.jsx)("b", {
          children: pI(aI[iI])
        }), rI && (0, zI.jsx)("span", {
          children: (0, zI.jsx)(kJ, {
            view: JI.view
          })
        })]
      }, JI.view.key)
    }

    function DJ(II) {
      let {
        icon: JI,
        text: iI
      } = II;
      return (0, zI.jsxs)("div", {
        className: "FortsStep",
        children: [(0, zI.jsx)(MJ, {
          icon: JI,
          className: "FortsStepBadge"
        }), (0, zI.jsx)("span", {
          children: iI
        })]
      })
    }
    var LJ = iI(66832),
      XJ = iI(66838);

    function HJ(II) {
      let {
        store: JI,
        roundOver: iI
      } = II;
      const {
        t: pI
      } = (0, DI.D)(), {
        wire: rI,
        startsAt: mI
      } = (0, XI.h)(oI, JI.board), [EI, gI, , wI, , MI] = rI, uI = wI > 0;
      return !EI || iI && !uI ? null : (0, zI.jsx)(LJ.e, {
        status: (0, zI.jsx)(XJ.j, {
          waiting: uI,
          waitingFor: wI,
          startsAt: mI,
          lead: (0, zI.jsxs)(zI.Fragment, {
            children: [EI, gI && (0, zI.jsx)("span", {
              className: "FortsNewMap",
              children: pI("clientGameLobby:new")
            })]
          }),
          children: MI ? (0, zI.jsx)(hJ, {
            prize: MI
          }) : void 0
        }),
        cards: null
      })
    }

    function qJ(II) {
      let {
        store: JI
      } = II;
      const {
        t: iI
      } = (0, DI.D)(), pI = (0, XI.h)(oI, JI.board).wire[4];
      return 0 === pI.length ? null : (0, zI.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, zI.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, zI.jsx)(iJ, {
            className: "FortsStarBoardIcon"
          }), iI("snowballFortsHud:starBoard")]
        }), pI.map(((II, JI) => {
          let [iI, pI] = II;
          return (0, zI.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, zI.jsx)("b", {
              children: JI + 1
            }), (0, zI.jsx)("span", {
              children: iI
            }), (0, zI.jsxs)("em", {
              children: ["\u2b50 ", pI]
            })]
          }, iI)
        })), (0, zI.jsx)("div", {
          className: "FortsStarBoardHint",
          children: iI("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function hJ(II) {
      let {
        prize: [JI, iI]
      } = II;
      const {
        t: pI
      } = (0, DI.D)();
      return JI >= iI ? (0, zI.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, zI.jsx)(JJ, {
          className: "FortsPrizeIcon"
        }), pI("snowballFortsHud:prizeEarned")]
      }) : (0, zI.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, zI.jsx)(JJ, {
          className: "FortsPrizeIcon"
        }), (0, zI.jsx)("span", {
          children: pI("snowballFortsHud:prizeGoal", {
            target: iI
          })
        }), (0, zI.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, zI.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, zI.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: JI / iI * 100 + "%"
              }
            })
          }), (0, zI.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [JI, "/", iI]
          })]
        })]
      })
    }
    const ZJ = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function KJ(II) {
      let {
        store: JI
      } = II;
      const {
        t: iI
      } = (0, DI.D)(), pI = (0, XI.h)(jI, JI.item), rI = (0, qI.g)(pI.endsAt);
      if (!pI.item || rI <= 0) return null;
      const mI = gI[pI.item];
      return (0, zI.jsxs)("div", {
        className: eI()("FortsItemChip", `Item-${pI.item}`),
        children: [(0, zI.jsx)(MJ, {
          icon: pI.item,
          className: "FortsItemBadge"
        }), (0, zI.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, zI.jsxs)("div", {
            className: "FortsItemName",
            children: [iI(OI[pI.item]), mI > 0 && (0, zI.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: mI
              }, ((II, JI) => (0, zI.jsx)("i", {
                className: eI()({
                  Spent: JI >= pI.charges
                })
              }, JI)))
            })]
          }), (0, zI.jsx)("div", {
            className: "FortsItemHint",
            children: iI(ZJ[pI.item])
          }), (0, zI.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, zI.jsx)("i", {
              style: {
                animationDuration: `${pI.ms}ms`,
                animationDelay: `${Math.round(1e3*rI-pI.ms)}ms`
              }
            })
          })]
        })]
      }, `${pI.item}${pI.endsAt}`)
    }
    const yJ = (0, wI.forwardRef)((function(II, JI) {
        let {
          item: iI
        } = II;
        const {
          t: pI
        } = (0, DI.D)(), {
          Icon: rI,
          fill: mI
        } = wJ[iI && iI in wJ ? iI : "crate"];
        return (0, zI.jsxs)("div", {
          ref: JI,
          className: "FortsMarker Kind-crate",
          children: [(0, zI.jsx)("div", {
            className: `FortsCrateBadge Fill-${mI}`,
            children: (0, zI.jsx)(rI, {
              className: "FortsMarkerIcon"
            })
          }), (0, zI.jsx)("span", {
            children: pI(iI && iI in OI ? OI[iI] : "snowballFortsHud:grab")
          })]
        })
      })),
      cJ = "--fortsTopBarBottom",
      nJ = 2 * Math.PI * 15;

    function CJ(II) {
      let {
        store: JI,
        reticle: iI,
        markers: pI
      } = II;
      const rI = (0, XI.h)(NI, JI.round),
        mI = (0, XI.h)(AI, JI.self),
        EI = (0, XI.h)(VI, JI.toasts),
        gI = (0, XI.h)(bI, JI.markers),
        wI = (0, XI.h)(GI, JI.frozenBy),
        MI = "roundEnd" === (0, XI.h)(WI, JI.roundEnd).wire[0],
        uI = "round" === rI.wire[0] ? rI.wire[1] : null,
        xI = xJ(JI);
      return (0, zI.jsxs)(zI.Fragment, {
        children: [(0, zI.jsx)(WJ, {
          wire: gI,
          markers: pI
        }), (0, zI.jsx)(bJ, {
          self: mI,
          frozenByName: wI[0],
          markers: pI
        }), (0, zI.jsx)(VJ, {
          reticle: iI
        }), uI && (0, zI.jsx)(eJ, {
          shown: xI.shown,
          team: uI,
          close: xI.close
        }), (0, zI.jsx)(mJ, {
          store: JI
        }), (0, zI.jsx)(GJ, {
          toast: EI.big,
          className: "FortsBig"
        }), !MI && (0, zI.jsx)(FJ, {
          round: rI,
          markers: pI,
          intro: xI.shown
        }), !uI && (0, zI.jsx)(HJ, {
          store: JI,
          roundOver: MI
        }), !uI && !MI && (0, zI.jsx)(qJ, {
          store: JI
        }), (0, zI.jsxs)(PI.f, {
          children: [(0, zI.jsx)(KJ, {
            store: JI
          }), (0, zI.jsx)(GJ, {
            toast: EI.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const FJ = (0, wI.memo)((function(II) {
      let {
        round: JI,
        markers: iI,
        intro: pI
      } = II;
      const {
        t: rI
      } = (0, DI.D)(), [mI, EI] = (0, wI.useState)(null), {
        top: gI
      } = (0, LI.E)(mI), MI = "round" === JI.wire[0] ? JI.wire[5] : null;
      if ((0, wI.useLayoutEffect)((() => {
          if (!mI) return;
          const II = mI.querySelector(".FortsClock"),
            JI = () => {
              var JI, pI;
              const rI = (null !== II && void 0 !== II ? II : mI).getBoundingClientRect().bottom;
              iI.setTopBarBottom(rI), iI.refreshRootFont();
              const EI = null !== (JI = null === (pI = mI.offsetParent) || void 0 === pI ? void 0 : pI.getBoundingClientRect().top) && void 0 !== JI ? JI : 0;
              document.documentElement.style.setProperty(cJ, `${Math.ceil(rI-EI)}px`)
            };
          JI();
          const pI = new ResizeObserver(JI);
          return pI.observe(mI), null === II || void 0 === II || II.addEventListener("transitionend", JI), II && pI.observe(II), () => {
            pI.disconnect(), null === II || void 0 === II || II.removeEventListener("transitionend", JI), iI.setTopBarBottom(0), document.documentElement.style.removeProperty(cJ)
          }
        }), [mI, gI, MI, iI]), "round" !== JI.wire[0]) return null;
      const [, uI, xI, kI, , PI] = JI.wire, XI = xI / kI * 100;
      return (0, zI.jsxs)("div", {
        ref: EI,
        className: eI()("FortsTopBar", `You-${uI}`, `Phase-${PI}`),
        style: null === gI ? void 0 : {
          top: gI
        },
        children: [(0, zI.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, zI.jsx)(BI, {
            className: "FortsCrestIcon"
          }), (0, zI.jsx)("span", {
            children: rI("snowballFortsHud:ice")
          }), "Ice" === uI && (0, zI.jsx)("em", {
            children: rI("snowballFortsHud:you")
          })]
        }), (0, zI.jsx)(NJ, {
          team: "Ice",
          rows: xI,
          leading: 2 * xI > kI,
          move: JI.move
        }), (0, zI.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, zI.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${XI}%`
            }
          }), (0, zI.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${XI}%`
            }
          }, xI)]
        }), (0, zI.jsx)(NJ, {
          team: "Snow",
          rows: kI - xI,
          leading: 2 * xI < kI,
          move: JI.move
        }), (0, zI.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, zI.jsx)(IJ, {
            className: "FortsCrestIcon"
          }), (0, zI.jsx)("span", {
            children: rI("snowballFortsHud:snow")
          }), "Snow" === uI && (0, zI.jsx)("em", {
            children: rI("snowballFortsHud:you")
          })]
        }), (0, zI.jsx)(AJ, {
          round: JI
        }), (0, zI.jsx)(PJ, {
          shown: pI,
          team: uI
        })]
      })
    }));

    function NJ(II) {
      var JI, iI;
      let {
        team: pI,
        rows: rI,
        leading: mI,
        move: EI
      } = II;
      const gI = (null === EI || void 0 === EI ? void 0 : EI.gainer) === pI ? EI : null,
        [MI, uI] = (0, wI.useState)(null !== (JI = null === gI || void 0 === gI ? void 0 : gI.key) && void 0 !== JI ? JI : 0),
        xI = null !== gI && gI.key !== MI;
      return (0, zI.jsxs)("div", {
        className: eI()("FortsRowsHeld", pI, {
          Leading: mI
        }),
        children: [(0, zI.jsx)("b", {
          className: eI()({
            Gained: xI
          }),
          children: rI
        }, `rows${null!==(iI=null===gI||void 0===gI?void 0:gI.key)&&void 0!==iI?iI:0}`), xI && (0, zI.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            uI(gI.key)
          },
          children: ["+", gI.rows]
        }, `gain${gI.key}`)]
      })
    }

    function AJ(II) {
      let {
        round: JI
      } = II;
      const {
        t: iI
      } = (0, DI.D)(), pI = Math.max(0, Math.ceil((0, qI.g)(JI.endsAt)));
      if ("round" !== JI.wire[0]) return null;
      const rI = JI.wire[5],
        mI = "starting" === rI ? Math.ceil(JI.wire[4] / 1e3) : pI,
        EI = "starting" !== rI && pI <= 10;
      return (0, zI.jsxs)("div", {
        className: eI()("FortsClock", {
          Urgent: EI
        }),
        children: ["blizzard" === rI && (0, zI.jsx)("span", {
          className: "FortsClockTag",
          children: iI("snowballFortsHud:blizzard")
        }), "suddenDeath" === rI && (0, zI.jsx)("span", {
          className: "FortsClockTag",
          children: iI("snowballFortsHud:suddenDeath")
        }), (0, zI.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(mI / 60), ":", String(mI % 60).padStart(2, "0")]
        }, EI ? mI : "time")]
      })
    }
    const VJ = (0, wI.memo)((function(II) {
      let {
        reticle: JI
      } = II;
      return (0, zI.jsxs)("div", {
        className: "FortsReticle",
        ref: JI.bindElement,
        children: [(0, zI.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, zI.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, zI.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: nJ
            }
          }), (0, zI.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, zI.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, zI.jsx)(BI, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function bJ(II) {
      let {
        self: JI,
        frozenByName: iI,
        markers: pI
      } = II;
      const {
        t: rI
      } = (0, DI.D)(), mI = (0, qI.g)(JI.frozenEndsAt), EI = 0 !== JI.frozenEndsAt && mI > 0, gI = (0, qI.g)(JI.protectedEndsAt) > 0 && 0 !== JI.protectedEndsAt;
      return (0, HI.c)("FortsStateFrozen", EI), EI ? (0, zI.jsxs)("div", {
        className: eI()("FortsFrozen", {
          Thawing: JI.thawing
        }),
        children: [(0, zI.jsx)("div", {
          className: "FortsFrost"
        }), (0, zI.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, zI.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, zI.jsx)(BI, {
              className: "FortsFrozenIcon"
            }), rI("snowballFortsHud:frozen")]
          }), iI && (0, zI.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, zI.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: pI.bindArrow,
              children: "\u25b2"
            }), rI("snowballFortsHud:frozenBy", {
              name: vI(iI)
            })]
          }), (0, zI.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, zI.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, zI.jsx)("i", {
                style: {
                  animationDuration: `${JI.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*mI-JI.frozenMs)}ms`
                }
              }, JI.frozenEndsAt)
            }), (0, zI.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(mI)
            })]
          }), (0, zI.jsx)("div", {
            className: "FortsFrozenHint",
            children: JI.thawing ? rI("snowballFortsHud:thawing") : rI("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : gI ? (0, zI.jsx)("div", {
        className: "FortsSafe",
        children: rI("snowballFortsHud:safe")
      }) : null
    }
    const WJ = (0, wI.memo)((function(II) {
      let {
        wire: JI,
        markers: iI
      } = II;
      const {
        t: pI
      } = (0, DI.D)();
      return (0, zI.jsxs)("div", {
        ref: iI.bindRoot,
        className: "FortsMarkers",
        children: [(0, zI.jsxs)("div", {
          ref: iI.bindThawBar,
          className: "FortsThawBar",
          children: [(0, zI.jsx)("span", {
            children: pI("snowballFortsHud:thawingFriend")
          }), (0, zI.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, zI.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, zI.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, zI.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: JI.map(((II, JI) => {
            let [pI] = II;
            return "frozenFriend" === pI ? (0, zI.jsxs)("g", {
              ref: iI.bindRing(JI),
              children: [(0, zI.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, zI.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${pI}${JI}`) : null
          }))
        }), JI.map(((II, JI) => {
          let [rI, , , , , , mI] = II;
          return "crate" === rI ? (0, zI.jsx)(yJ, {
            ref: iI.bindMarker(JI),
            item: null !== mI && void 0 !== mI ? mI : ""
          }, `${rI}${JI}`) : "present" === rI ? (0, zI.jsxs)("div", {
            ref: iI.bindMarker(JI),
            className: "FortsMarker Kind-present",
            children: [(0, zI.jsx)(JJ, {
              className: "FortsMarkerIcon"
            }), (0, zI.jsx)("span", {
              children: pI("snowballFortsHud:grab")
            })]
          }, `${rI}${JI}`) : (0, zI.jsxs)("div", {
            ref: iI.bindMarker(JI),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, zI.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, zI.jsx)(BI, {
                className: "FortsMarkerIcon"
              }), (0, zI.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, zI.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, zI.jsx)("span", {
              className: "FortsThawOut",
              children: pI("snowballFortsHud:thaw")
            }), (0, zI.jsx)("span", {
              className: "FortsThawBlocked",
              children: pI("snowballFortsHud:thawBlocked")
            }), (0, zI.jsxs)("span", {
              className: "FortsThawIn",
              children: [pI("snowballFortsHud:thawStay"), " ", (0, zI.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${rI}${JI}`)
        }))]
      })
    }));

    function GJ(II) {
      let {
        toast: JI,
        className: iI
      } = II;
      const {
        t: pI
      } = (0, DI.D)(), rI = function(II) {
        const [, JI] = (0, wI.useState)(0);
        (0, wI.useEffect)((() => {
          if (!II) return;
          const iI = [II.until, II.until + yI].map((II => window.setTimeout((() => {
            JI((II => II + 1))
          }), Math.max(0, II - performance.now()))));
          return () => {
            for (const II of iI) window.clearTimeout(II)
          }
        }), [II]);
        const iI = performance.now();
        if (!II || iI >= II.until + yI) return "hidden";
        return iI >= II.until ? "leaving" : "shown"
      }(JI);
      if ("hidden" === rI || !JI) return null;
      const [, mI, EI, , gI] = JI.wire, {
        title: MI,
        detail: uI
      } = function(II, JI) {
        switch (JI[0]) {
          case "countdown":
            return {
              title: String(JI[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: II(RI[JI[1]].title), detail: II("snowballFortsHud:toastMomentSoon", {
                seconds: JI[2]
              })
            };
          case "moment":
            return {
              title: II(RI[JI[1]].title), detail: II(RI[JI[1]].detail)
            };
          case "modifier": {
            const iI = YI[JI[1]];
            return {
              title: II("snowballFortsHud:toastModifier", {
                name: II(iI.name)
              }),
              detail: II(iI.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: II("streakLost" === JI[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: II("snowballFortsHud:toastStreakEnded", {
                by: vI(JI[1]),
                name: vI(JI[2]),
                rows: JI[3]
              })
            };
          case "streakYou":
            return {
              title: II("snowballFortsHud:toastStreakYou", {
                count: JI[1]
              }), detail: II("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: JI[1] ? II("snowballFortsHud:toastCrateFor", {
                team: II(aI[JI[1]])
              }) : II("snowballFortsHud:toastCrateDrop"), detail: II(JI[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: II("snowballFortsHud:toastAlreadyHaveItem", {
                item: II(OI[JI[1]])
              }), detail: II("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: II(UI[JI[0]], {
                item: II(OI[JI[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: II("snowballFortsHud:toastEnemyHasItem", {
                name: vI(JI[1]),
                item: II(OI[JI[2]])
              }), detail: II("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === JI[1] ? II("snowballFortsHud:toastMistletoeThawedOne") : II("snowballFortsHud:toastMistletoeThawedMany", {
                count: JI[1]
              }), detail: II("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return JI[2] ? {
              title: II("snowballFortsHud:toastPresentForYou"),
              detail: II("snowballFortsHud:toastPresentGrab", {
                rows: JI[3]
              })
            } : {
              title: II("snowballFortsHud:toastPresentFor", {
                team: II(aI[JI[1]])
              }),
              detail: II("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: II("snowballFortsHud:toastGotPresent"), detail: II("snowballFortsHud:toastPresentMoves", {
                rows: JI[1]
              })
            };
          case "almostThere":
            return {
              title: II("snowballFortsHud:toastAlmostThere"), detail: II("snowballFortsHud:toastPushInto", {
                team: II(aI[JI[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [iI, pI] = lI[JI[0]];
            return {
              title: II(iI, {
                name: vI(JI[1])
              }),
              detail: II(pI)
            }
          }
          default: {
            const [iI, pI] = QI[JI[0]];
            return {
              title: II(iI),
              detail: pI ? II(pI) : ""
            }
          }
        }
      }(pI, mI), xI = (0, zI.jsxs)("div", {
        className: eI()(iI, `Tone-${EI}`, {
          Leaving: "leaving" === rI,
          HasIcon: !!gI
        }),
        children: [(0, zI.jsx)(MJ, {
          icon: gI,
          className: `${iI}Badge`
        }), (0, zI.jsxs)("div", {
          className: `${iI}Text`,
          children: [(0, zI.jsx)("div", {
            className: `${iI}Title`,
            children: MI
          }), uI && (0, zI.jsx)("div", {
            className: `${iI}Detail`,
            children: uI
          })]
        })]
      }, JI.key);
      return "FortsPlate" === iI ? (0, zI.jsx)("div", {
        className: eI()("FortsPlateWrap", {
          Leaving: "leaving" === rI
        }),
        children: xI
      }, JI.key) : xI
    }
    var jJ = iI(66908),
      oJ = iI(67152);
    const fJ = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class sJ {
      constructor(II, JI, iI) {
        this.api = II, this.localPlayerId = JI, this.store = iI, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = tJ(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = II => {
          this.bar = II ? {
            root: II,
            fill: II.querySelector(".FortsThawBarFill"),
            seconds: II.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = II => {
          this.root = II, this.shownSelfFrozen = !1
        }, this.bindArrow = II => {
          this.arrow = II, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.mq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = tJ()
        }, window.addEventListener("resize", this.mq)
      }
      bindMarker(II) {
        let JI = this.refs.get(II);
        return JI || (JI = JI => {
          this.shownFlags.delete(II), this.shownEdgeDeg.delete(II), JI ? this.markers.set(II, {
            marker: JI,
            meter: JI.querySelector(".FortsThawMeterFill"),
            seconds: JI.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(II)
        }, this.refs.set(II, JI)), JI
      }
      bindRing(II) {
        let JI = this.ringRefs.get(II);
        return JI || (JI = JI => {
          JI ? this.rings.set(II, {
            group: JI,
            paths: [...JI.querySelectorAll("path")]
          }) : this.rings.delete(II)
        }, this.ringRefs.set(II, JI)), JI
      }
      setTopBarBottom(II) {
        this.topBarBottom = II
      }
      refreshRootFont() {
        this.rootFontPx = tJ()
      }
      frame(II) {
        const JI = (50 - II.screenBandPct.y) / 100 * this.viewport.height,
          iI = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + JI
          },
          pI = this.api.checkValid(this.localPlayerId) ? this.api.wZ(this.localPlayerId) : null,
          rI = performance.now(),
          EI = this.store.self.frozenEndsAt > rI;
        this.root && EI !== this.shownSelfFrozen && (this.shownSelfFrozen = EI, this.root.classList.toggle("SelfFrozen", EI)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((II => {
          let [JI] = II;
          return "frozenFriend" === JI
        })).length));
        let gI = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const wI = (this.touch ? 3 : 2.5) * this.rootFontPx,
          MI = this.store.markers.map(((II, JI) => JI)).sort(((II, JI) => {
            var iI, pI;
            return (null !== (iI = fJ[this.store.markers[II][0]]) && void 0 !== iI ? iI : 9) - (null !== (pI = fJ[this.store.markers[JI][0]]) && void 0 !== pI ? pI : 9)
          }));
        for (const uI of MI) {
          const [JI, MI, xI, kI, eI, PI] = this.store.markers[uI], DI = this.markers.get(uI);
          if (!DI) continue;
          this.target[0] = MI, this.target[1] = xI + 3.3, this.target[2] = kI;
          const LI = II.projectWorldPosToViewport(this.target),
            XI = null !== LI && void 0 !== LI ? LI : II.projectWorldPosToScreenPos(this.target),
            HI = (0, oJ.b)({
              x: XI.x,
              y: XI.y,
              text: LI
            }, iI, this.viewport),
            qI = !LI || HI.x !== XI.x || HI.y !== XI.y;
          if (qI && this.touch && HI.y > 55 && (HI.x = Math.min(HI.x, 78)), qI) {
            this.spreadOnEdge(HI);
            const II = Math.round(180 * Math.atan2((HI.y - 50) / 100 * this.viewport.height, (HI.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(uI) !== II && (this.shownEdgeDeg.set(uI, II), DI.marker.style.setProperty("--edgeDeg", 5 * II + "deg"))
          }
          qI || this.spreadOnScreen(HI);
          const hI = !qI && Math.hypot((HI.x - 50) / 100 * this.viewport.width, (HI.y - 50) / 100 * this.viewport.height) < wI;
          if (this.showFlags(uI, DI.marker, qI, hI), (0, jJ.c)(DI.marker, Math.round(100 * HI.x) / 100, Math.round(100 * HI.y) / 100), "frozenFriend" === JI) {
            const JI = pI && !EI ? Math.hypot(pI[0] - MI, pI[2] - kI) : 1 / 0,
              iI = this.runThaw(uI, DI, JI <= mI, eI, PI, rI);
            JI <= mI && (gI = Math.max(gI, iI)), this.drawRing(uI, II, MI, xI, kI, JI)
          }
        }
        this.showBar(gI), this.turnArrow(II.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.mq), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(II, JI, iI, pI, rI, mI) {
        let gI = this.thaw.get(II);
        gI || (gI = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(II, gI)), iI && !gI.inRange && (gI.enteredAt = mI);
        let wI = 0;
        var MI;
        (rI && (wI = pI + (mI - this.store.markersAt) / EI * 100), iI && (wI = Math.max(wI, (mI - gI.enteredAt) / EI * 100)), wI = iI || rI ? Math.min(100, Math.max(wI, gI.shownPct)) : 0, iI !== gI.inRange && (gI.inRange = iI, JI.marker.classList.toggle("InRange", iI)), Math.round(wI) !== Math.round(gI.shownPct)) && (null === (MI = JI.meter) || void 0 === MI || MI.style.setProperty("stroke-dashoffset", String(100 - Math.round(wI))));
        gI.shownPct = wI;
        const uI = SJ(wI);
        return JI.seconds && uI !== gI.seconds && (gI.seconds = uI, JI.seconds.textContent = uI), wI
      }
      showFlags(II, JI, iI, pI) {
        const rI = (iI ? 1 : 0) | (pI ? 2 : 0);
        this.shownFlags.get(II) === rI && this.shownMarkerEls.get(II) === JI || (this.shownFlags.set(II, rI), this.shownMarkerEls.set(II, JI), JI.classList.toggle("AtEdge", iI), JI.classList.toggle("NearCentre", pI))
      }
      spreadOnScreen(II) {
        const {
          width: JI,
          height: iI
        } = this.viewport;
        for (let pI = 0; pI < 4; pI++) {
          const pI = this.screenPlaced.find((pI => Math.hypot((pI.x - II.x) / 100 * JI, (pI.y - II.y) / 100 * iI) < 52));
          if (!pI) break;
          const rI = II.x >= pI.x ? 1 : -1;
          II.x = Math.max(2, Math.min(98, pI.x + rI * (60 / JI) * 100))
        }
        this.screenPlaced.push({
          x: II.x,
          y: II.y
        })
      }
      spreadOnEdge(II) {
        const {
          width: JI,
          height: iI
        } = this.viewport, pI = Math.abs(II.x - 50) / 100 >= Math.abs(II.y - 50) / 100 - .001 && (II.x < 10 || II.x > 90);
        for (let rI = 0; rI < 6; rI++) {
          if (!this.edgePlaced.some((pI => Math.hypot((pI.x - II.x) / 100 * JI, (pI.y - II.y) / 100 * iI) < 48))) break;
          pI ? II.y = Math.min(90, II.y + 48 / iI * 100) : II.x = Math.min(90, II.x + 48 / JI * 100)
        }
        this.edgePlaced.push({
          x: II.x,
          y: II.y
        })
      }
      showBar(II) {
        var JI;
        if (!this.bar) return;
        const iI = Math.round(II);
        if (iI === this.barShownPct) return;
        const pI = iI >= 0;
        if (pI !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", pI), this.barShownPct = iI, iI < 0) return;
        null === (JI = this.bar.fill) || void 0 === JI || JI.style.setProperty("transform", `scaleX(${iI/100})`);
        const rI = SJ(II);
        this.bar.seconds && rI !== this.barSeconds && (this.barSeconds = rI, this.bar.seconds.textContent = rI)
      }
      keepThawFor(II) {
        II !== this.shownCount && (this.shownCount = II, this.thaw.clear())
      }
      drawRing(II, JI, iI, pI, rI, EI) {
        var gI;
        const wI = this.rings.get(II);
        if (!wI) return;
        const MI = EI <= mI;
        wI.group.classList.contains("InRange") !== MI && wI.group.classList.toggle("InRange", MI);
        let uI = "";
        if (EI <= 24) {
          let II = !1;
          for (let EI = 0; EI <= 40; EI++) {
            const gI = EI / 40 * Math.PI * 2;
            this.target[0] = iI + Math.cos(gI) * mI, this.target[1] = pI + .06, this.target[2] = rI + Math.sin(gI) * mI;
            const wI = JI.projectWorldPosToViewport(this.target);
            wI ? (uI += `${II?"L":"M"}${wI.x.toFixed(2)} ${wI.y.toFixed(2)}`, II = !0) : II = !1
          }
        }
        if ((null === (gI = wI.paths[0]) || void 0 === gI ? void 0 : gI.getAttribute("d")) !== uI)
          for (const mI of wI.paths) mI.setAttribute("d", uI)
      }
      turnArrow(II) {
        const [JI, iI, pI] = this.store.frozenBy;
        if (!this.arrow || !JI || !this.api.checkValid(this.localPlayerId)) return;
        const rI = this.api.wZ(this.localPlayerId),
          mI = Math.round(180 * (Math.atan2(iI - rI[0], pI - rI[2]) - II) / Math.PI);
        mI !== this.shownArrowDeg && (this.shownArrowDeg = mI, this.arrow.style.transform = `rotate(${mI}deg)`)
      }
    }
    const tJ = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      SJ = II => `${Math.max(0,(100-II)/100*1.5).toFixed(1)}s`;
    var TJ = iI(46118),
      dJ = iI(38920);
    const aJ = "FortsHudActive";
    class OJ {
      constructor(II, JI, iI) {
        this.api = II, this.localPlayerId = JI, this.store = iI, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = II => {
          this.element = II, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = II => {
          let {
            duration: JI
          } = II;
          if (!(JI >= 300) || !this.holdsLauncher()) return;
          const iI = performance.now();
          this.firedAt = iI, this.readyAt = iI + JI, this.fireMs = JI
        }, this.onTouchEnd = II => {
          const JI = II.changedTouches[0];
          JI && II.target instanceof HTMLCanvasElement && (this.tap = {
            x: JI.clientX,
            y: JI.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(aJ), this.barToken = hI.p.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const II = this.element;
        if (!II) return;
        const JI = performance.now(),
          iI = this.store.self.frozenEndsAt > JI,
          pI = Math.max(0, this.readyAt - JI),
          rI = Math.round(48 * (1 - Math.min(1, pI / this.fireMs))) / 48;
        rI !== this.shownFill && (this.shownFill = rI, II.style.setProperty("--fortsReload", String(rI)));
        const mI = 0 === pI;
        mI !== this.shownReady && (mI && !1 === this.shownReady && !iI && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = mI, II.classList.toggle("Ready", mI)), iI !== this.shownFrozen && (this.shownFrozen = iI, II.classList.toggle("Frozen", iI));
        const EI = (0, dJ.c)();
        EI !== this.shownTapAim && (this.shownTapAim = EI, II.classList.toggle("TapAim", EI)), mI || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const gI = EI && this.tapPlaced && JI < this.tapShownUntil;
        gI !== this.shownTapVisible && (this.shownTapVisible = gI, II.classList.toggle("TapShown", gI))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const II = performance.now();
        if (!(this.store.self.frozenEndsAt > II) && this.holdsLauncher()) {
          if ((0, dJ.c)()) {
            if (II - this.tap.at > 150) return;
            this.placeAtTap()
          }
          II >= this.readyAt - TJ.d || II - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const II of this.timers.values()) window.clearTimeout(II);
        hI.p.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(aJ), this.element = null
      }
      holdsLauncher() {
        var II;
        return "Snowball Launcher" === (null === (II = this.api.eT(this.localPlayerId)) || void 0 === II ? void 0 : II.name)
      }
      placeAtTap() {
        const II = this.element;
        II && (this.tapPlaced = !0, II.style.setProperty("--fortsTapX", `${this.tap.x}px`), II.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(II, JI) {
        const iI = this.element;
        iI && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + JI), iI.classList.remove(II), iI.offsetWidth, iI.classList.add(II), window.clearTimeout(this.timers.get(II)), this.timers.set(II, window.setTimeout((() => {
          iI.classList.remove(II)
        }), JI)))
      }
    }
    class YJ {
      constructor(II) {
        this.api = II, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(II, JI) {
        const iI = document.createElement("div");
        iI.className = "FortsSplat Froze", iI.hidden = !0;
        for (let rI = 0; rI < 8; rI++) {
          const II = document.createElement("i");
          II.style.rotate = 45 * rI + "deg", iI.append(II)
        }
        const pI = document.createElement("b");
        pI.textContent = "FROZEN!", iI.append(pI), this.root.append(iI), this.splats.push({
          element: iI,
          victimId: II,
          feet: JI,
          until: performance.now() + 800
        })
      }
      frame(II) {
        if (0 === this.splats.length) return;
        const JI = performance.now();
        this.splats = this.splats.filter((iI => {
          var pI;
          if (JI >= iI.until) return iI.element.remove(), !1;
          const rI = null !== (pI = this.api.getPositionView(iI.victimId)) && void 0 !== pI ? pI : iI.feet;
          this.target[0] = rI[0], this.target[1] = rI[1] + 1.1, this.target[2] = rI[2];
          const mI = II.projectWorldPosToViewport(this.target);
          return (0, jJ.g)(iI.element, !mI), mI && (0, jJ.c)(iI.element, mI.x, mI.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const RJ = {
      ...xI.d,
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
    const QJ = function(II, JI, iI, pI) {
      let {
        localPlayerId: rI
      } = pI;
      const mI = new dI;
      let EI = null,
        gI = null,
        xI = null,
        kI = null,
        eI = null;
      return {
        onCreate: II => {
          EI = new OJ(II, rI, mI), gI = new sJ(II, rI, mI), xI = new YJ(II), kI = new uI.e(II, RJ), eI = (0, MI.S)((0, wI.createElement)(CJ, {
            store: mI,
            reticle: EI,
            markers: gI
          }))
        },
        onClose: () => {
          var II, JI, iI, pI, rI;
          null === (II = eI) || void 0 === II || II(), null === (JI = EI) || void 0 === JI || JI.dispose(), EI = null, null === (iI = gI) || void 0 === iI || iI.dispose(), gI = null, null === (pI = xI) || void 0 === pI || pI.dispose(), xI = null, null === (rI = kI) || void 0 === rI || rI.dispose(), kI = null, mI.dispose()
        },
        onAfterRender: (II, JI) => {
          var iI, pI, rI, wI;
          null === (iI = EI) || void 0 === iI || iI.frame(), null === (pI = gI) || void 0 === pI || pI.frame(JI), null === (rI = xI) || void 0 === rI || rI.frame(JI), null === (wI = kI) || void 0 === wI || wI.onAfterRender(JI.cameraPosition, function(II) {
            const JI = II.round.wire;
            return "round" !== JI[0] ? 0 : "blizzard" === JI[5] || "suddenDeath" === JI[5] ? 1 : .25
          }(mI))
        },
        onPlayerClick: II => {
          var JI;
          II === rI && (null === (JI = EI) || void 0 === JI || JI.clicked())
        },
        onReceivedMessageFromServer: (II, JI) => {
          switch (II) {
            case "fortsRound":
              mI.receiveRound(JI);
              break;
            case "fortsSelf":
              mI.receiveSelf(JI);
              break;
            case "fortsToast":
              mI.receiveToast(JI);
              break;
            case "fortsIntro":
              mI.receiveIntro(JI);
              break;
            case "fortsHit": {
              var iI, pI;
              const [II, rI, mI, gI] = JI;
              null === (iI = EI) || void 0 === iI || iI.hit(), null === (pI = xI) || void 0 === pI || pI.add(II, [rI, mI, gI]);
              break
            }
            case "fortsFrozenBy":
              mI.receiveFrozenBy(JI);
              break;
            case "fortsMarkers":
              mI.receiveMarkers(JI);
              break;
            case "fortsBoard":
              mI.receiveBoard(JI);
              break;
            case "fortsItem":
              mI.receiveItem(JI);
              break;
            case "fortsRoundEnd":
              mI.receiveRoundEnd(JI)
          }
        }
      }
    }
  },
  66752: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      e: () => mI
    });
    const pI = 1 / .6,
      rI = {
        kind: "smokePuff"
      };
    class mI {
      constructor(II, JI, iI) {
        this.style = II, this.capacity = JI, this.half = iI, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(II, JI, iI) {
        var pI;
        let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (iI === this.lastFrame) return !1;
        if (this.lastFrame = iI, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const mI = null !== (pI = this.particles) && void 0 !== pI ? pI : this.make(II, JI, iI);
        return mI && (mI.moveTo(JI, this.half), mI.emit(rI)), !0
      }
      make(II, JI, iI) {
        if (iI - this.failedFrame < this.retryFrames && iI >= this.failedFrame) return null;
        const mI = II.createParticles(function(II, JI) {
          var iI;
          const [
            [mI, EI, gI],
            [wI, MI, uI]
          ] = II.colours, [xI, kI] = "number" === typeof II.alpha ? [II.alpha, II.alpha] : II.alpha, eI = {
            minColor: [mI, EI, gI, xI],
            maxColor: [wI, MI, uI, kI]
          }, PI = [{
            timeFraction: 0,
            ...eI
          }];
          return II.hold && PI.push({
            timeFraction: II.hold,
            ...eI
          }), PI.push({
            timeFraction: 1,
            minColor: [mI, EI, gI, 0],
            maxColor: [wI, MI, uI, 0]
          }), {
            texture: null !== (iI = II.texture) && void 0 !== iI ? iI : II.soft ? rI : "square_particle",
            capacity: JI,
            minLifeTime: II.life[0] / pI,
            maxLifeTime: II.life[1] / pI,
            minEmitPower: II.power[0] * pI,
            maxEmitPower: II.power[1] * pI,
            minSize: II.size[0],
            maxSize: II.size[1],
            emitRate: 0,
            gravity: [0, II.lift * pI * pI, 0],
            dir1: [-II.spread, 1, -II.spread],
            dir2: [II.spread, 1, II.spread],
            colorGradients: PI,
            blendMode: II.blendMode
          }
        }(this.style, this.capacity), {
          pos: JI,
          half: this.half
        });
        return mI.isLive() ? (this.retryFrames = 0, this.particles = mI, mI) : (mI.dispose(), this.failedFrame = iI, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  67252: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    var pI = iI(114);
    class rI {
      constructor(II, JI) {
        this.api = II, this.style = JI, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, pI.isMobile)() ? JI.touch : JI.desktop;
        const {
          half: iI,
          low: rI,
          high: mI
        } = JI.box;
        this.boxHalfExtents = [iI, (mI - rI) / 2, iI]
      }
      onAfterRender(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const iI = performance.now(),
          pI = 0 === this.lastMs ? 0 : Math.min(iI - this.lastMs, 250) / 1e3;
        this.lastMs = iI;
        const {
          half: rI,
          low: mI,
          high: EI
        } = this.style.box, gI = Math.hypot(II[0] - this.last[0], II[1] - this.last[1], II[2] - this.last[2]) > rI;
        if (this.last[0] = II[0], this.last[1] = II[1], this.last[2] = II[2], gI && this.dispose(), (gI || iI >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = iI + 250, this.roofed = this.hasRoof(II)), !this.api.particlesEnabled()) return void this.dispose();
        const wI = this.tier.perS * JI;
        if (this.roofed || wI <= 0) return void(this.budget = 0);
        const MI = this.at;
        let uI;
        MI[0] = II[0], MI[1] = II[1] + (mI + EI) / 2, MI[2] = II[2], this.system ? (this.budget = Math.min(this.budget + wI * pI, wI / 4), uI = Math.floor(this.budget), this.budget -= uI) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: MI,
          half: this.boxHalfExtents
        }), uI = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), uI > 0 && (this.system.moveTo(MI, this.boxHalfExtents), this.system.emit(uI))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var II;
        null === (II = this.system) || void 0 === II || II.dispose(), this.system = null
      }
      hasRoof(II) {
        let [JI, iI, pI] = II;
        const rI = Math.floor(JI),
          mI = Math.floor(pI);
        let EI = 0;
        for (let gI = Math.floor(iI) + 1; gI <= Math.floor(iI) + this.style.box.high; gI++)
          if (EI = this.api.isSolidToPlayerBlockId(this.api.getBlockId(rI, gI, mI)) ? EI + 1 : 0, EI >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  67259: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      d: () => wI
    });
    var pI = iI(4034),
      rI = iI(66752);

    function mI(II, JI, iI, pI) {
      let [rI, mI, EI] = II;
      return [{
        timeFraction: 0,
        minColor: [rI, mI, EI, 0]
      }, {
        timeFraction: iI,
        minColor: [rI, mI, EI, JI]
      }, {
        timeFraction: pI,
        minColor: [rI, mI, EI, JI]
      }, {
        timeFraction: 1,
        minColor: [rI, mI, EI, 0]
      }]
    }
    const EI = [8, 12],
      gI = .3,
      wI = {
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
          minLifeTime: EI[0] / rI.b,
          maxLifeTime: EI[1] / rI.b,
          minEmitPower: 1.1 * rI.b * .8,
          maxEmitPower: 1.1 * rI.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [gI, -1, gI],
          colorGradients: mI([245, 250, 255], .9, .12, .85),
          blendMode: pI.f.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      MI = [.9, 1.2],
      uI = [.04, .1],
      xI = {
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
          minLifeTime: MI[0] / rI.b,
          maxLifeTime: MI[1] / rI.b,
          minEmitPower: 14 * rI.b * .9,
          maxEmitPower: 14 * rI.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [uI[0], -1, uI[0]],
          dir2: [uI[1], -1, uI[1]],
          colorGradients: mI([190, 210, 235], .6, .08, .9),
          blendMode: pI.f.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66908: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => mI
    });
    const pI = new WeakMap;

    function rI(II) {
      let JI = pI.get(II);
      return JI || (JI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, pI.set(II, JI)), JI
    }

    function mI(II, JI) {
      const iI = rI(II);
      iI.hidden !== JI && (iI.hidden = JI, II.hidden = JI)
    }

    function EI(II, JI, iI) {
      const pI = rI(II);
      pI.x === JI && pI.y === iI || (pI.x = JI, pI.y = iI, II.style.translate = `${JI}vw ${iI}vh`)
    }
  },
  46118: (II, JI, iI) => {
    function pI(II) {
      return void 0 !== II && null !== II && II > 0 ? II : void 0
    }

    function rI(II, JI) {
      var iI, rI;
      const mI = II.msPerRound,
        EI = pI(JI.fireRate),
        gI = void 0 === EI ? void 0 : 60 / EI * 1e3,
        wI = null !== gI && void 0 !== gI ? gI : mI,
        MI = pI(JI.fireRateWithHeldTouch),
        uI = void 0 === MI ? wI : 60 / MI * 1e3,
        xI = pI(JI.cadenceMs),
        kI = null !== (iI = null !== (rI = null !== xI && void 0 !== xI ? xI : gI) && void 0 !== rI ? rI : II.cadenceMs) && void 0 !== iI ? iI : mI,
        eI = void 0 !== (PI = JI.equipDelay) && null !== PI && PI >= 0 ? PI : void 0;
      var PI;
      const DI = JI => null !== eI && void 0 !== eI ? eI : JI || void 0 !== xI ? void 0 : II.equipDelay;
      return {
        mouseMs: wI,
        touchMs: uI,
        cadenceMs: kI,
        mouseEquipDelay: DI(void 0 !== EI),
        touchEquipDelay: DI(void 0 !== EI || void 0 !== MI)
      }
    }

    function mI(II, JI) {
      return JI ? II.touchMs : II.mouseMs
    }
    iI.d(JI, {
      A: () => rI,
      d: () => wI,
      h: () => gI,
      l: () => MI,
      p: () => EI,
      s: () => uI,
      t: () => xI,
      x: () => mI
    });
    const EI = 1e3 / iI(955).g.clientTicksPerSecond / 2,
      gI = 70,
      wI = 50,
      MI = 1.2;
    class uI {
      constructor(II) {
        this.catchUpMs = II, this.next = 0, this.restart = !0
      }
      arm(II) {
        this.next = II, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(II) {
        return function(II, JI) {
          return JI > II - EI
        }(this.next, II)
      }
      fired(II, JI, iI) {
        const pI = this.restart ? II : function(II, JI, iI, pI, rI) {
          return !rI || JI - II > Math.max(iI, pI) ? Math.max(II, JI) : Math.max(II, JI - (pI - EI))
        }(this.next, II, JI, this.catchUpMs, iI);
        return this.follow(pI, JI), pI
      }
      follow(II, JI) {
        this.next = II + JI, this.restart = !1
      }
    }

    function xI(II, JI, iI) {
      const pI = iI - .9 * II.cadenceMs,
        rI = JI ? II.touchEquipDelay : II.mouseEquipDelay;
      return {
        firstShotDue: void 0 === rI ? pI + mI(II, JI) + EI : iI + Math.max(rI, EI),
        soundLastRoundFired: pI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);