export const id = 35;
export const ids = [35];
export const modules = {
  38667: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(6987),
      Dw = Uw(6968);

    function uw(ww) {
      let {
        children: Pw,
        showing: Uw,
        globallyUniqueKey: uw,
        alwaysMountChildren: jw = !1,
        doGameplayStartStopOnShow: pw = !0,
        keepsMovement: ow = !1
      } = ww;
      return (0, Dw.d)(!0, Uw, uw, ow), (0, Fw.e)(pw, Uw), Uw || jw ? Pw : null
    }
  },
  39018: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(76);

    function Dw(ww, Pw) {
      (0, Fw.useLayoutEffect)((() => {
        if (!Pw) return;
        const Uw = document.documentElement.classList;
        return Uw.add(ww), () => {
          Uw.remove(ww)
        }
      }), [ww, Pw])
    }
  },
  66640: (ww, Pw, Uw) => {
    function Fw(ww, Pw, Uw) {
      var Fw;
      const {
        width: Dw,
        height: uw
      } = Uw, jw = null !== (Fw = ww.text) && void 0 !== Fw ? Fw : ww, pw = (jw.x / 100 - .5) * Dw, ow = (jw.y / 100 - .5) * uw, Lw = Dw / 2 - Pw.x;
      if (null !== ww.text && Math.abs(pw) <= Lw && ow >= Pw.top - uw / 2 && ow <= uw / 2 - Pw.bottom) return {
        x: jw.x,
        y: jw.y
      };
      const Kw = Math.min(0 === pw ? 1 / 0 : Lw / Math.abs(pw), ow > 0 ? (uw / 2 - Pw.bottom) / ow : ow < 0 ? (Pw.top - uw / 2) / ow : 1 / 0);
      return !Number.isFinite(Kw) || Kw < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + pw * Kw / Dw * 100,
        y: 50 + ow * Kw / uw * 100
      }
    }
    Uw.d(Pw, {
      b: () => Fw
    })
  },
  66992: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => rP
    });
    let Fw = function(ww) {
      return ww[ww.Info = 0] = "Info", ww[ww.Own = 1] = "Own", ww[ww.Present = 2] = "Present", ww[ww.Urgent = 3] = "Urgent", ww
    }({});
    const Dw = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      uw = 2.5,
      jw = 1500,
      pw = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var ow = Uw(76),
      Lw = Uw(4349),
      Kw = Uw(66751),
      tw = Uw(66754),
      ew = Uw(1390),
      Qw = Uw.n(ew),
      hw = Uw(41992),
      Ew = Uw(1527),
      Zw = Uw(42038),
      gw = Uw(1938),
      Ww = Uw(39018),
      nw = Uw(42019),
      sw = Uw(25),
      aw = Uw(36),
      Aw = Uw(66318);
    const lw = 180,
      dw = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function Hw(ww, Pw, Uw) {
      const [, , ...Fw] = ww;
      return [Pw, Uw, ...Fw]
    }

    function qw(ww, Pw, Uw) {
      const Fw = JSON.stringify(Pw.wire[1]),
        Dw = ww.waiting.filter((ww => JSON.stringify(ww.wire[1]) !== Fw)),
        uw = Pw.wire[5],
        jw = Dw.findIndex((ww => ww.wire[5] < uw)),
        pw = -1 === jw ? [...Dw, Pw] : [...Dw.slice(0, jw), Pw, ...Dw.slice(jw)];
      if (pw.length > 4) {
        const ww = pw[pw.length - 1].wire[5];
        pw.splice(pw.findIndex((Pw => Pw.wire[5] === ww)), 1)
      }
      const {
        plate: ow
      } = ww, Lw = null !== ow && ow.until > Uw ? {
        ...ow,
        until: Math.max(Uw, Math.min(ow.until, ww.plateShownAt + 1800))
      } : ow;
      return {
        ...ww,
        plate: Lw,
        waiting: pw
      }
    }

    function Mw(ww, Pw) {
      let Uw = ww;
      if (Uw.big && Pw >= Uw.big.until + lw && (Uw = {
          ...Uw,
          big: null
        }), Uw.plate && Pw < Uw.plate.until + lw) return Uw;
      const Fw = Uw.waiting.filter((ww => Pw - ww.at < 8e3));
      if (0 === Fw.length) return null === Uw.plate && 0 === Uw.waiting.length ? Uw : {
        ...Uw,
        plate: null,
        waiting: []
      };
      const [Dw, ...uw] = Fw, jw = uw.length > 0 ? Math.min(Dw.wire[3], 1800) : Dw.wire[3];
      return {
        ...Uw,
        plate: {
          ...Dw,
          until: Pw + jw
        },
        plateShownAt: Pw,
        waiting: uw
      }
    }
    const mw = "fortsRoundChanged",
      fw = "fortsSelfChanged",
      Bw = "fortsToastChanged",
      zw = "fortsMarkersChanged",
      Yw = "fortsRoundEndChanged",
      Sw = "fortsFrozenByChanged",
      iw = "fortsItemChanged",
      kw = "fortsBoardChanged",
      xw = "fortsIntroChanged",
      Gw = ["", !1, 0, 0, [], null],
      vw = "snowballFortsHintsSeen";

    function Cw() {
      var ww;
      return null !== (ww = aw.h.getItem(vw)) && void 0 !== ww ? ww : []
    }

    function yw(ww) {
      var Pw;
      const Uw = ww[1][0];
      return null !== (Pw = Dw.find((ww => ww === Uw))) && void 0 !== Pw ? Pw : null
    }
    class Rw {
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
        }, this.toasts = dw, this.intro = {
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
          wire: Gw,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(ww) {
        const Pw = "round" === ww[0] && "starting" !== ww[5] ? (0, Aw.c)(ww[4], this.round.endsAt) : 0;
        this.round = {
          wire: ww,
          endsAt: Pw,
          move: this.lineMove(ww)
        }, "round" === ww[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === ww[0] && this.receiveBoard(Gw), sw.l.Kt(mw, this.round, !0)
      }
      lineMove(ww) {
        const Pw = this.round.wire;
        if ("round" !== ww[0] || "starting" === ww[5]) return null;
        if ("round" !== Pw[0] || "starting" === Pw[5] || Pw[2] === ww[2]) return this.round.move;
        const Uw = ww[2] - Pw[2],
          Fw = Uw > 0 ? "Ice" : "Snow",
          Dw = Math.abs(Uw),
          uw = performance.now(),
          jw = this.round.move,
          pw = (null === jw || void 0 === jw ? void 0 : jw.gainer) === Fw && uw - this.moveAt < 100;
        return this.moveAt = uw, {
          gainer: Fw,
          rows: pw ? jw.rows + Dw : Dw,
          key: ++this.moveKey
        }
      }
      receiveSelf(ww) {
        let [, , Pw, Uw, Fw] = ww;
        const Dw = performance.now(),
          uw = this.self.frozenEndsAt > Dw;
        this.self = {
          frozenEndsAt: Pw > 0 ? Dw + Pw : 0,
          frozenMs: Pw > 0 ? uw ? this.self.frozenMs : Pw : 1,
          thawing: Uw,
          protectedEndsAt: Fw > 0 ? Dw + Fw : 0
        }, sw.l.Kt(fw, this.self, !0)
      }
      receiveToast(ww) {
        const Pw = this.unseenOnly(ww);
        Pw && this.setToasts(function(ww, Pw, Uw, Dw) {
          const uw = {
            wire: Pw,
            key: Uw,
            at: Dw,
            until: Dw + Pw[3]
          };
          if ("big" === Pw[0]) {
            if (Pw[5] === Fw.Urgent || Dw - ww.lastBigAt >= 15e3) {
              const {
                big: Pw
              } = ww;
              return Mw({
                ...null !== Pw && Pw.until - Dw > Pw.wire[3] / 2 && Pw.wire[5] !== Fw.Urgent ? qw(ww, {
                  ...Pw,
                  at: Dw,
                  wire: Hw(Pw.wire, "plate", Pw.wire[1])
                }, Dw) : ww,
                big: uw,
                lastBigAt: Dw
              }, Dw)
            }
            return Mw(qw(ww, {
              ...uw,
              wire: Hw(Pw, "plate", Pw[1])
            }, Dw), Dw)
          }
          return Mw(qw(ww, uw, Dw), Dw)
        }(this.toasts, Pw, ++this.toastKey, performance.now()))
      }
      receiveIntro(ww) {
        let [Pw, Uw, Fw, Dw] = ww;
        this.intro = {
          map: Pw,
          isNew: Uw,
          modifier: Fw,
          key: this.intro.key + 1,
          until: performance.now() + Dw
        }, sw.l.Kt(xw, this.intro, !0)
      }
      receiveMarkers(ww) {
        this.markers = ww, this.markersAt = performance.now(), sw.l.Kt(zw, this.markers, !0)
      }
      receiveRoundEnd(ww) {
        const Pw = "roundEnd" === ww[0] ? performance.now() + ww[6] : 0;
        this.roundEnd = {
          wire: ww,
          key: this.roundEnd.key + 1,
          closesAt: Pw
        }, sw.l.Kt(Yw, this.roundEnd, !0)
      }
      receiveItem(ww) {
        let [Pw, Uw, Fw, Dw] = ww;
        this.item = {
          item: Pw,
          charges: Uw,
          endsAt: performance.now() + Fw,
          ms: Math.max(1, Dw)
        }, sw.l.Kt(iw, this.item, !0)
      }
      receiveBoard(ww) {
        this.board = {
          wire: ww,
          startsAt: (0, Aw.c)(ww[2], this.board.startsAt)
        }, sw.l.Kt(kw, this.board, !0)
      }
      receiveFrozenBy(ww) {
        this.frozenBy = ww, sw.l.Kt(Sw, this.frozenBy, !0)
      }
      unseenOnly(ww) {
        const Pw = yw(ww);
        return Pw && Cw().includes(Pw) ? "warmGot" === Pw ? Hw(ww, ww[0], ["warmReady"]) : null : ww
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(ww) {
        var Pw;
        window.clearTimeout(this.toastTimer);
        const {
          plate: Uw
        } = ww;
        Uw && Uw.key !== (null === (Pw = this.toasts.plate) || void 0 === Pw ? void 0 : Pw.key) && function(ww) {
          const Pw = yw(ww),
            Uw = Cw();
          Pw && !Uw.includes(Pw) && aw.h.setItem(vw, [...Uw, Pw])
        }(Uw.wire), ww !== this.toasts && (this.toasts = ww, sw.l.Kt(Bw, this.toasts, !0));
        const Fw = function(ww) {
          const Pw = [ww.big, ww.plate].filter((ww => null !== ww)).map((ww => ww.until + lw));
          return Pw.length > 0 ? Math.min(...Pw) : null
        }(ww);
        null !== Fw && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(Mw(this.toasts, performance.now()))
        }), Math.max(0, Fw - performance.now())))
      }
    }
    const Ow = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Tw = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Jw = {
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
      Vw = {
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
      rw = {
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
      Iw = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      Xw = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Nw(ww) {
      return ww.length > 12 ? `${ww.slice(0,12)}\u2026` : ww
    }
    var bw = Uw(1428);

    function wP(ww) {
      let {
        className: Pw
      } = ww;
      return (0, bw.jsx)("svg", {
        className: Pw,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, bw.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ww => (0, bw.jsxs)("g", {
            transform: `rotate(${ww})`,
            children: [(0, bw.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, bw.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, bw.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ww)))
        })
      })
    }

    function PP(ww) {
      let {
        className: Pw
      } = ww;
      return (0, bw.jsxs)("svg", {
        className: Pw,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, bw.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, bw.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, bw.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, bw.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, bw.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, bw.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, bw.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function UP(ww) {
      let {
        className: Pw
      } = ww;
      return (0, bw.jsxs)("svg", {
        className: Pw,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, bw.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, bw.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, bw.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, bw.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function FP(ww) {
      let {
        className: Pw
      } = ww;
      return (0, bw.jsx)("svg", {
        className: Pw,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, bw.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const DP = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      uP = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      jP = (0, ow.memo)((function(ww) {
        let {
          store: Pw
        } = ww;
        const {
          t: Uw
        } = (0, Ew.F)(), Fw = (0, gw.m)(Yw, Pw.roundEnd), Dw = Math.max(0, Math.ceil((0, nw.e)(Fw.closesAt))), {
          wire: uw
        } = Fw, jw = "roundEnd" === uw[0];
        if ((0, Ww.d)("FortsStateRoundOver", jw), !jw) return null;
        const [, pw, ow, Lw, Kw, tw, , ew, hw, Zw] = uw, sw = function(ww, Pw) {
          let [, , Uw, Fw, Dw, , , , , , uw] = Pw;
          if (!Uw) return "suddenDeathTime" === uw ? ww("snowballFortsHud:decidedLevel") : "";
          const jw = ww(Ow[Uw]),
            pw = ww(Ow["Ice" === Uw ? "Snow" : "Ice"]),
            ow = "Ice" === Uw ? Fw : Dw - Fw;
          switch (uw) {
            case "fort":
              return ww("snowballFortsHud:decidedFort", {
                team: jw,
                loser: pw
              });
            case "ground":
              return ww("snowballFortsHud:decidedGround", {
                team: jw,
                won: ow,
                lost: Dw - ow
              });
            case "suddenDeath":
              return ww("snowballFortsHud:decidedSuddenDeath", {
                team: jw
              });
            case "suddenDeathTime":
              return ww("snowballFortsHud:decidedSuddenDeathTime", {
                team: jw
              });
            case "teamLeft":
              return ww("snowballFortsHud:decidedTeamLeft", {
                team: jw,
                loser: pw
              });
            default:
              return ww("snowballFortsHud:teamWins", {
                team: jw
              })
          }
        }(Uw, uw);
        return (0, bw.jsxs)("div", {
          className: Qw()("FortsRoundEnd", `Result-${pw}`, ow && `Winner-${ow}`),
          children: [(0, bw.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, bw.jsx)("div", {
              className: "FortsRibbon",
              children: (0, bw.jsx)("span", {
                children: Uw(DP[pw])
              })
            })
          }), sw && (0, bw.jsx)("div", {
            className: "FortsRoundEndSub",
            children: sw
          }), (0, bw.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, bw.jsx)(wP, {
              className: "FortsRoundEndCrest Ice"
            }), (0, bw.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, bw.jsx)("i", {
                style: {
                  width: Lw / Kw * 100 + "%"
                }
              }), (0, bw.jsx)("b", {
                style: {
                  left: Lw / Kw * 100 + "%"
                }
              })]
            }), (0, bw.jsx)(PP, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, bw.jsx)("div", {
            className: "FortsRoundEndYou",
            children: Uw("snowballFortsHud:youStats", {
              freezes: hw,
              thaws: Zw
            })
          }), tw.length > 0 && (0, bw.jsx)("div", {
            className: "FortsAwards",
            children: tw.map((ww => {
              let [Pw, Fw, Dw, uw] = ww;
              return (0, bw.jsxs)("div", {
                className: Qw()("FortsAward", `Team-${uw}`),
                children: [(0, bw.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: Uw(uP[Pw].title)
                }), (0, bw.jsx)("div", {
                  className: Qw()("FortsAwardName", {
                    Long: Fw.length > 14
                  }),
                  children: Fw
                }), (0, bw.jsx)("div", {
                  className: "FortsAwardValue",
                  children: Uw(uP[Pw].count, {
                    count: Dw
                  })
                })]
              }, Pw)
            }))
          }), (0, bw.jsxs)("div", {
            className: "FortsNextRound",
            children: [Uw("snowballFortsHud:toLobby", {
              seconds: Dw
            }), ew && (0, bw.jsx)("b", {
              children: Uw("snowballFortsHud:nextMap", {
                map: ew
              })
            })]
          })]
        }, Fw.key)
      }));
    var pP = Uw(18),
      oP = Uw(1869);
    const LP = {
      gift: {
        Icon: UP,
        fill: "Gold"
      },
      crate: {
        Icon: function(ww) {
          let {
            className: Pw
          } = ww;
          return (0, bw.jsxs)("svg", {
            className: Pw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bw.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, bw.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, bw.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, bw.jsx)("rect", {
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
        Icon: function(ww) {
          let {
            className: Pw
          } = ww;
          return (0, bw.jsxs)("svg", {
            className: Pw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bw.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, bw.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, bw.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, bw.jsx)("path", {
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
        Icon: function(ww) {
          let {
            className: Pw
          } = ww;
          return (0, bw.jsxs)("svg", {
            className: Pw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bw.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, bw.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, bw.jsx)("path", {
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
        Icon: function(ww) {
          let {
            className: Pw
          } = ww;
          return (0, bw.jsxs)("svg", {
            className: Pw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bw.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, bw.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, bw.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, bw.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, bw.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, bw.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, bw.jsx)("circle", {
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
        Icon: function(ww) {
          let {
            className: Pw
          } = ww;
          return (0, bw.jsxs)("svg", {
            className: Pw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bw.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, bw.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, bw.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, bw.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, bw.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, bw.jsx)("circle", {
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
        Icon: function(ww) {
          let {
            className: Pw
          } = ww;
          return (0, bw.jsxs)("svg", {
            className: Pw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bw.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, bw.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: wP,
        fill: "Ice"
      },
      snowman: {
        Icon: PP,
        fill: "Ice"
      },
      star: {
        Icon: FP,
        fill: "Pine"
      },
      wall: {
        Icon: function(ww) {
          let {
            className: Pw
          } = ww;
          return (0, bw.jsxs)("svg", {
            className: Pw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bw.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, bw.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function KP(ww) {
      let {
        icon: Pw,
        className: Uw
      } = ww;
      if (!Pw || !(Pw in LP)) return null;
      const {
        Icon: Fw,
        fill: Dw
      } = LP[Pw];
      return (0, bw.jsx)("div", {
        className: `FortsBadge Fill-${Dw}${Uw?` ${Uw}`:""}`,
        children: (0, bw.jsx)(Fw, {})
      })
    }
    const tP = "snowballFortsIntroShown";

    function eP(ww) {
      var Pw;
      const Uw = (0, gw.m)(xw, ww.intro),
        [Fw, Dw] = (0, ow.useState)(null);
      (0, ow.useEffect)((() => {
        var ww;
        const Pw = performance.now();
        if (Uw.until <= Pw) return;
        const Fw = null !== (ww = aw.h.getItem(tP)) && void 0 !== ww ? ww : 0;
        aw.h.setItem(tP, Fw + 1);
        const uw = Fw < 3;
        Dw({
          view: Uw,
          card: uw,
          until: uw ? Pw + 11e3 : Uw.until,
          closableAt: Pw + 1e3
        })
      }), [Uw]);
      return {
        shown: function(ww) {
          const [, Pw] = (0, ow.useState)(0);
          return (0, ow.useEffect)((() => {
            const Uw = ww - performance.now();
            if (Uw <= 0) return;
            const Fw = window.setTimeout((() => {
              Pw((ww => ww + 1))
            }), Uw);
            return () => {
              window.clearTimeout(Fw)
            }
          }), [ww]), ww > performance.now()
        }(null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.until) && void 0 !== Pw ? Pw : 0) ? Fw : null,
        close: (0, ow.useCallback)((() => {
          Dw(null)
        }), [])
      }
    }

    function QP(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Ew.F)();
      return (0, bw.jsxs)(bw.Fragment, {
        children: [Pw.map, Pw.isNew && (0, bw.jsx)("span", {
          className: "FortsNewMap",
          children: Uw("clientGameLobby:new")
        }), Pw.modifier && `${Pw.map?" \xb7 ":""}${Uw(Jw[Pw.modifier].name)}`]
      })
    }

    function hP(ww) {
      var Pw, Uw;
      let {
        shown: Fw,
        team: Dw,
        close: uw
      } = ww;
      const {
        t: jw
      } = (0, Ew.F)(), {
        isTouchScreen: pw
      } = (0, pP.p)(["isTouchScreen"]), Lw = (0, oP.u)(), [Kw, tw] = (0, ow.useState)(null), {
        top: ew
      } = (0, Zw.A)(Kw), hw = null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.card) && void 0 !== Pw && Pw;
      (0, Ww.d)("FortsStateIntro", hw);
      const gw = null !== (Uw = null === Fw || void 0 === Fw ? void 0 : Fw.closableAt) && void 0 !== Uw ? Uw : 0;
      if ((0, ow.useEffect)((() => {
          if (!hw) return;
          const ww = () => {
            performance.now() >= gw && uw()
          };
          return window.addEventListener("pointerdown", ww, !0), () => {
            window.removeEventListener("pointerdown", ww, !0)
          }
        }), [hw, gw, uw]), !hw || !Fw) return null;
      const nw = Boolean(Fw.view.map || Fw.view.modifier);
      return (0, bw.jsxs)("div", {
        ref: tw,
        className: Qw()("FortsIntro", `Team-${Dw}`),
        style: null === ew ? void 0 : {
          top: `max(${ew}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [nw && (0, bw.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, bw.jsx)(QP, {
            view: Fw.view
          })
        }), (0, bw.jsx)("div", {
          className: "FortsIntroLead",
          children: jw("snowballFortsHud:youreOn")
        }), (0, bw.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === Dw ? (0, bw.jsx)(wP, {
            className: "FortsIntroCrest"
          }) : (0, bw.jsx)(PP, {
            className: "FortsIntroCrest"
          }), jw(Ow[Dw])]
        }), (0, bw.jsx)("div", {
          className: "FortsIntroGoal",
          children: jw("snowballFortsHud:introGoal")
        }), (0, bw.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, bw.jsx)(ZP, {
            icon: "snowflake",
            text: jw("snowballFortsHud:stepThrow")
          }), (0, bw.jsx)(ZP, {
            icon: "wall",
            text: jw("snowballFortsHud:stepBuild")
          }), (0, bw.jsx)(ZP, {
            icon: "snowman",
            text: jw("snowballFortsHud:stepThaw")
          })]
        }), !Lw && (0, bw.jsx)("div", {
          className: "FortsIntroClose",
          children: jw(pw ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, Fw.view.key)
    }

    function EP(ww) {
      let {
        shown: Pw,
        team: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Ew.F)();
      if (!Pw || Pw.card) return null;
      const Dw = Boolean(Pw.view.map || Pw.view.modifier);
      return (0, bw.jsxs)("div", {
        className: Qw()("FortsTeamChip", `Team-${Uw}`),
        children: ["Ice" === Uw ? (0, bw.jsx)(wP, {
          className: "FortsTeamChipCrest"
        }) : (0, bw.jsx)(PP, {
          className: "FortsTeamChipCrest"
        }), (0, bw.jsx)("b", {
          children: Fw(Ow[Uw])
        }), Dw && (0, bw.jsx)("span", {
          children: (0, bw.jsx)(QP, {
            view: Pw.view
          })
        })]
      }, Pw.view.key)
    }

    function ZP(ww) {
      let {
        icon: Pw,
        text: Uw
      } = ww;
      return (0, bw.jsxs)("div", {
        className: "FortsStep",
        children: [(0, bw.jsx)(KP, {
          icon: Pw,
          className: "FortsStepBadge"
        }), (0, bw.jsx)("span", {
          children: Uw
        })]
      })
    }
    var gP = Uw(66326),
      WP = Uw(66330);

    function nP(ww) {
      let {
        store: Pw,
        roundOver: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Ew.F)(), {
        wire: Dw,
        startsAt: uw
      } = (0, gw.m)(kw, Pw.board), [jw, pw, , ow, , Lw] = Dw, Kw = ow > 0;
      return !jw || Uw && !Kw ? null : (0, bw.jsx)(gP.d, {
        status: (0, bw.jsx)(WP.g, {
          waiting: Kw,
          waitingFor: ow,
          startsAt: uw,
          lead: (0, bw.jsxs)(bw.Fragment, {
            children: [jw, pw && (0, bw.jsx)("span", {
              className: "FortsNewMap",
              children: Fw("clientGameLobby:new")
            })]
          }),
          children: Lw ? (0, bw.jsx)(aP, {
            prize: Lw
          }) : void 0
        }),
        cards: null
      })
    }

    function sP(ww) {
      let {
        store: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Ew.F)(), Fw = (0, gw.m)(kw, Pw.board).wire[4];
      return 0 === Fw.length ? null : (0, bw.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, bw.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, bw.jsx)(FP, {
            className: "FortsStarBoardIcon"
          }), Uw("snowballFortsHud:starBoard")]
        }), Fw.map(((ww, Pw) => {
          let [Uw, Fw] = ww;
          return (0, bw.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, bw.jsx)("b", {
              children: Pw + 1
            }), (0, bw.jsx)("span", {
              children: Uw
            }), (0, bw.jsxs)("em", {
              children: ["\u2b50 ", Fw]
            })]
          }, Uw)
        })), (0, bw.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Uw("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function aP(ww) {
      let {
        prize: [Pw, Uw]
      } = ww;
      const {
        t: Fw
      } = (0, Ew.F)();
      return Pw >= Uw ? (0, bw.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, bw.jsx)(UP, {
          className: "FortsPrizeIcon"
        }), Fw("snowballFortsHud:prizeEarned")]
      }) : (0, bw.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, bw.jsx)(UP, {
          className: "FortsPrizeIcon"
        }), (0, bw.jsx)("span", {
          children: Fw("snowballFortsHud:prizeGoal", {
            target: Uw
          })
        }), (0, bw.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, bw.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, bw.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: Pw / Uw * 100 + "%"
              }
            })
          }), (0, bw.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [Pw, "/", Uw]
          })]
        })]
      })
    }
    const AP = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function lP(ww) {
      let {
        store: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Ew.F)(), Fw = (0, gw.m)(iw, Pw.item), Dw = (0, nw.e)(Fw.endsAt);
      if (!Fw.item || Dw <= 0) return null;
      const uw = pw[Fw.item];
      return (0, bw.jsxs)("div", {
        className: Qw()("FortsItemChip", `Item-${Fw.item}`),
        children: [(0, bw.jsx)(KP, {
          icon: Fw.item,
          className: "FortsItemBadge"
        }), (0, bw.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, bw.jsxs)("div", {
            className: "FortsItemName",
            children: [Uw(Tw[Fw.item]), uw > 0 && (0, bw.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: uw
              }, ((ww, Pw) => (0, bw.jsx)("i", {
                className: Qw()({
                  Spent: Pw >= Fw.charges
                })
              }, Pw)))
            })]
          }), (0, bw.jsx)("div", {
            className: "FortsItemHint",
            children: Uw(AP[Fw.item])
          }), (0, bw.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, bw.jsx)("i", {
              style: {
                animationDuration: `${Fw.ms}ms`,
                animationDelay: `${Math.round(1e3*Dw-Fw.ms)}ms`
              }
            })
          })]
        })]
      }, `${Fw.item}${Fw.endsAt}`)
    }
    const dP = (0, ow.forwardRef)((function(ww, Pw) {
        let {
          item: Uw
        } = ww;
        const {
          t: Fw
        } = (0, Ew.F)(), {
          Icon: Dw,
          fill: uw
        } = LP[Uw && Uw in LP ? Uw : "crate"];
        return (0, bw.jsxs)("div", {
          ref: Pw,
          className: "FortsMarker Kind-crate",
          children: [(0, bw.jsx)("div", {
            className: `FortsCrateBadge Fill-${uw}`,
            children: (0, bw.jsx)(Dw, {
              className: "FortsMarkerIcon"
            })
          }), (0, bw.jsx)("span", {
            children: Fw(Uw && Uw in Tw ? Tw[Uw] : "snowballFortsHud:grab")
          })]
        })
      })),
      HP = "--fortsTopBarBottom",
      qP = 2 * Math.PI * 15;

    function MP(ww) {
      let {
        store: Pw,
        reticle: Uw,
        markers: Fw
      } = ww;
      const Dw = (0, gw.m)(mw, Pw.round),
        uw = (0, gw.m)(fw, Pw.self),
        jw = (0, gw.m)(Bw, Pw.toasts),
        pw = (0, gw.m)(zw, Pw.markers),
        ow = (0, gw.m)(Sw, Pw.frozenBy),
        Lw = "roundEnd" === (0, gw.m)(Yw, Pw.roundEnd).wire[0],
        Kw = "round" === Dw.wire[0] ? Dw.wire[1] : null,
        tw = eP(Pw);
      return (0, bw.jsxs)(bw.Fragment, {
        children: [(0, bw.jsx)(SP, {
          wire: pw,
          markers: Fw
        }), (0, bw.jsx)(YP, {
          self: uw,
          frozenByName: ow[0],
          markers: Fw
        }), (0, bw.jsx)(zP, {
          reticle: Uw
        }), Kw && (0, bw.jsx)(hP, {
          shown: tw.shown,
          team: Kw,
          close: tw.close
        }), (0, bw.jsx)(jP, {
          store: Pw
        }), (0, bw.jsx)(iP, {
          toast: jw.big,
          className: "FortsBig"
        }), !Lw && (0, bw.jsx)(mP, {
          round: Dw,
          markers: Fw,
          intro: tw.shown
        }), !Kw && (0, bw.jsx)(nP, {
          store: Pw,
          roundOver: Lw
        }), !Kw && !Lw && (0, bw.jsx)(sP, {
          store: Pw
        }), (0, bw.jsxs)(hw.f, {
          children: [(0, bw.jsx)(lP, {
            store: Pw
          }), (0, bw.jsx)(iP, {
            toast: jw.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const mP = (0, ow.memo)((function(ww) {
      let {
        round: Pw,
        markers: Uw,
        intro: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Ew.F)(), [uw, jw] = (0, ow.useState)(null), {
        top: pw
      } = (0, Zw.A)(uw), Lw = "round" === Pw.wire[0] ? Pw.wire[5] : null;
      if ((0, ow.useLayoutEffect)((() => {
          if (!uw) return;
          const ww = uw.querySelector(".FortsClock"),
            Pw = () => {
              var Pw, Fw;
              const Dw = (null !== ww && void 0 !== ww ? ww : uw).getBoundingClientRect().bottom;
              Uw.setTopBarBottom(Dw), Uw.refreshRootFont();
              const jw = null !== (Pw = null === (Fw = uw.offsetParent) || void 0 === Fw ? void 0 : Fw.getBoundingClientRect().top) && void 0 !== Pw ? Pw : 0;
              document.documentElement.style.setProperty(HP, `${Math.ceil(Dw-jw)}px`)
            };
          Pw();
          const Fw = new ResizeObserver(Pw);
          return Fw.observe(uw), null === ww || void 0 === ww || ww.addEventListener("transitionend", Pw), ww && Fw.observe(ww), () => {
            Fw.disconnect(), null === ww || void 0 === ww || ww.removeEventListener("transitionend", Pw), Uw.setTopBarBottom(0), document.documentElement.style.removeProperty(HP)
          }
        }), [uw, pw, Lw, Uw]), "round" !== Pw.wire[0]) return null;
      const [, Kw, tw, ew, , hw] = Pw.wire, gw = tw / ew * 100;
      return (0, bw.jsxs)("div", {
        ref: jw,
        className: Qw()("FortsTopBar", `You-${Kw}`, `Phase-${hw}`),
        style: null === pw ? void 0 : {
          top: pw
        },
        children: [(0, bw.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, bw.jsx)(wP, {
            className: "FortsCrestIcon"
          }), (0, bw.jsx)("span", {
            children: Dw("snowballFortsHud:ice")
          }), "Ice" === Kw && (0, bw.jsx)("em", {
            children: Dw("snowballFortsHud:you")
          })]
        }), (0, bw.jsx)(fP, {
          team: "Ice",
          rows: tw,
          leading: 2 * tw > ew,
          move: Pw.move
        }), (0, bw.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, bw.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${gw}%`
            }
          }), (0, bw.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${gw}%`
            }
          }, tw)]
        }), (0, bw.jsx)(fP, {
          team: "Snow",
          rows: ew - tw,
          leading: 2 * tw < ew,
          move: Pw.move
        }), (0, bw.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, bw.jsx)(PP, {
            className: "FortsCrestIcon"
          }), (0, bw.jsx)("span", {
            children: Dw("snowballFortsHud:snow")
          }), "Snow" === Kw && (0, bw.jsx)("em", {
            children: Dw("snowballFortsHud:you")
          })]
        }), (0, bw.jsx)(BP, {
          round: Pw
        }), (0, bw.jsx)(EP, {
          shown: Fw,
          team: Kw
        })]
      })
    }));

    function fP(ww) {
      var Pw, Uw;
      let {
        team: Fw,
        rows: Dw,
        leading: uw,
        move: jw
      } = ww;
      const pw = (null === jw || void 0 === jw ? void 0 : jw.gainer) === Fw ? jw : null,
        [Lw, Kw] = (0, ow.useState)(null !== (Pw = null === pw || void 0 === pw ? void 0 : pw.key) && void 0 !== Pw ? Pw : 0),
        tw = null !== pw && pw.key !== Lw;
      return (0, bw.jsxs)("div", {
        className: Qw()("FortsRowsHeld", Fw, {
          Leading: uw
        }),
        children: [(0, bw.jsx)("b", {
          className: Qw()({
            Gained: tw
          }),
          children: Dw
        }, `rows${null!==(Uw=null===pw||void 0===pw?void 0:pw.key)&&void 0!==Uw?Uw:0}`), tw && (0, bw.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            Kw(pw.key)
          },
          children: ["+", pw.rows]
        }, `gain${pw.key}`)]
      })
    }

    function BP(ww) {
      let {
        round: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Ew.F)(), Fw = Math.max(0, Math.ceil((0, nw.e)(Pw.endsAt)));
      if ("round" !== Pw.wire[0]) return null;
      const Dw = Pw.wire[5],
        uw = "starting" === Dw ? Math.ceil(Pw.wire[4] / 1e3) : Fw,
        jw = "starting" !== Dw && Fw <= 10;
      return (0, bw.jsxs)("div", {
        className: Qw()("FortsClock", {
          Urgent: jw
        }),
        children: ["blizzard" === Dw && (0, bw.jsx)("span", {
          className: "FortsClockTag",
          children: Uw("snowballFortsHud:blizzard")
        }), "suddenDeath" === Dw && (0, bw.jsx)("span", {
          className: "FortsClockTag",
          children: Uw("snowballFortsHud:suddenDeath")
        }), (0, bw.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(uw / 60), ":", String(uw % 60).padStart(2, "0")]
        }, jw ? uw : "time")]
      })
    }
    const zP = (0, ow.memo)((function(ww) {
      let {
        reticle: Pw
      } = ww;
      return (0, bw.jsxs)("div", {
        className: "FortsReticle",
        ref: Pw.bindElement,
        children: [(0, bw.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, bw.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, bw.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: qP
            }
          }), (0, bw.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, bw.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, bw.jsx)(wP, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function YP(ww) {
      let {
        self: Pw,
        frozenByName: Uw,
        markers: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Ew.F)(), uw = (0, nw.e)(Pw.frozenEndsAt), jw = 0 !== Pw.frozenEndsAt && uw > 0, pw = (0, nw.e)(Pw.protectedEndsAt) > 0 && 0 !== Pw.protectedEndsAt;
      return (0, Ww.d)("FortsStateFrozen", jw), jw ? (0, bw.jsxs)("div", {
        className: Qw()("FortsFrozen", {
          Thawing: Pw.thawing
        }),
        children: [(0, bw.jsx)("div", {
          className: "FortsFrost"
        }), (0, bw.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, bw.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, bw.jsx)(wP, {
              className: "FortsFrozenIcon"
            }), Dw("snowballFortsHud:frozen")]
          }), Uw && (0, bw.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, bw.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: Fw.bindArrow,
              children: "\u25b2"
            }), Dw("snowballFortsHud:frozenBy", {
              name: Nw(Uw)
            })]
          }), (0, bw.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, bw.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, bw.jsx)("i", {
                style: {
                  animationDuration: `${Pw.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*uw-Pw.frozenMs)}ms`
                }
              }, Pw.frozenEndsAt)
            }), (0, bw.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(uw)
            })]
          }), (0, bw.jsx)("div", {
            className: "FortsFrozenHint",
            children: Pw.thawing ? Dw("snowballFortsHud:thawing") : Dw("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : pw ? (0, bw.jsx)("div", {
        className: "FortsSafe",
        children: Dw("snowballFortsHud:safe")
      }) : null
    }
    const SP = (0, ow.memo)((function(ww) {
      let {
        wire: Pw,
        markers: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Ew.F)();
      return (0, bw.jsxs)("div", {
        ref: Uw.bindRoot,
        className: "FortsMarkers",
        children: [(0, bw.jsxs)("div", {
          ref: Uw.bindThawBar,
          className: "FortsThawBar",
          children: [(0, bw.jsx)("span", {
            children: Fw("snowballFortsHud:thawingFriend")
          }), (0, bw.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, bw.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, bw.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, bw.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: Pw.map(((ww, Pw) => {
            let [Fw] = ww;
            return "frozenFriend" === Fw ? (0, bw.jsxs)("g", {
              ref: Uw.bindRing(Pw),
              children: [(0, bw.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, bw.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${Fw}${Pw}`) : null
          }))
        }), Pw.map(((ww, Pw) => {
          let [Dw, , , , , , uw] = ww;
          return "crate" === Dw ? (0, bw.jsx)(dP, {
            ref: Uw.bindMarker(Pw),
            item: null !== uw && void 0 !== uw ? uw : ""
          }, `${Dw}${Pw}`) : "present" === Dw ? (0, bw.jsxs)("div", {
            ref: Uw.bindMarker(Pw),
            className: "FortsMarker Kind-present",
            children: [(0, bw.jsx)(UP, {
              className: "FortsMarkerIcon"
            }), (0, bw.jsx)("span", {
              children: Fw("snowballFortsHud:grab")
            })]
          }, `${Dw}${Pw}`) : (0, bw.jsxs)("div", {
            ref: Uw.bindMarker(Pw),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, bw.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, bw.jsx)(wP, {
                className: "FortsMarkerIcon"
              }), (0, bw.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, bw.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, bw.jsx)("span", {
              className: "FortsThawOut",
              children: Fw("snowballFortsHud:thaw")
            }), (0, bw.jsx)("span", {
              className: "FortsThawBlocked",
              children: Fw("snowballFortsHud:thawBlocked")
            }), (0, bw.jsxs)("span", {
              className: "FortsThawIn",
              children: [Fw("snowballFortsHud:thawStay"), " ", (0, bw.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${Dw}${Pw}`)
        }))]
      })
    }));

    function iP(ww) {
      let {
        toast: Pw,
        className: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Ew.F)(), Dw = function(ww) {
        const [, Pw] = (0, ow.useState)(0);
        (0, ow.useEffect)((() => {
          if (!ww) return;
          const Uw = [ww.until, ww.until + lw].map((ww => window.setTimeout((() => {
            Pw((ww => ww + 1))
          }), Math.max(0, ww - performance.now()))));
          return () => {
            for (const ww of Uw) window.clearTimeout(ww)
          }
        }), [ww]);
        const Uw = performance.now();
        if (!ww || Uw >= ww.until + lw) return "hidden";
        return Uw >= ww.until ? "leaving" : "shown"
      }(Pw);
      if ("hidden" === Dw || !Pw) return null;
      const [, uw, jw, , pw] = Pw.wire, {
        title: Lw,
        detail: Kw
      } = function(ww, Pw) {
        switch (Pw[0]) {
          case "countdown":
            return {
              title: String(Pw[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: ww(Vw[Pw[1]].title), detail: ww("snowballFortsHud:toastMomentSoon", {
                seconds: Pw[2]
              })
            };
          case "moment":
            return {
              title: ww(Vw[Pw[1]].title), detail: ww(Vw[Pw[1]].detail)
            };
          case "modifier": {
            const Uw = Jw[Pw[1]];
            return {
              title: ww("snowballFortsHud:toastModifier", {
                name: ww(Uw.name)
              }),
              detail: ww(Uw.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: ww("streakLost" === Pw[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: ww("snowballFortsHud:toastStreakEnded", {
                by: Nw(Pw[1]),
                name: Nw(Pw[2]),
                rows: Pw[3]
              })
            };
          case "streakYou":
            return {
              title: ww("snowballFortsHud:toastStreakYou", {
                count: Pw[1]
              }), detail: ww("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: Pw[1] ? ww("snowballFortsHud:toastCrateFor", {
                team: ww(Ow[Pw[1]])
              }) : ww("snowballFortsHud:toastCrateDrop"), detail: ww(Pw[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: ww("snowballFortsHud:toastAlreadyHaveItem", {
                item: ww(Tw[Pw[1]])
              }), detail: ww("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: ww(Iw[Pw[0]], {
                item: ww(Tw[Pw[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: ww("snowballFortsHud:toastEnemyHasItem", {
                name: Nw(Pw[1]),
                item: ww(Tw[Pw[2]])
              }), detail: ww("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === Pw[1] ? ww("snowballFortsHud:toastMistletoeThawedOne") : ww("snowballFortsHud:toastMistletoeThawedMany", {
                count: Pw[1]
              }), detail: ww("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return Pw[2] ? {
              title: ww("snowballFortsHud:toastPresentForYou"),
              detail: ww("snowballFortsHud:toastPresentGrab", {
                rows: Pw[3]
              })
            } : {
              title: ww("snowballFortsHud:toastPresentFor", {
                team: ww(Ow[Pw[1]])
              }),
              detail: ww("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: ww("snowballFortsHud:toastGotPresent"), detail: ww("snowballFortsHud:toastPresentMoves", {
                rows: Pw[1]
              })
            };
          case "almostThere":
            return {
              title: ww("snowballFortsHud:toastAlmostThere"), detail: ww("snowballFortsHud:toastPushInto", {
                team: ww(Ow[Pw[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [Uw, Fw] = Xw[Pw[0]];
            return {
              title: ww(Uw, {
                name: Nw(Pw[1])
              }),
              detail: ww(Fw)
            }
          }
          default: {
            const [Uw, Fw] = rw[Pw[0]];
            return {
              title: ww(Uw),
              detail: Fw ? ww(Fw) : ""
            }
          }
        }
      }(Fw, uw), tw = (0, bw.jsxs)("div", {
        className: Qw()(Uw, `Tone-${jw}`, {
          Leaving: "leaving" === Dw,
          HasIcon: !!pw
        }),
        children: [(0, bw.jsx)(KP, {
          icon: pw,
          className: `${Uw}Badge`
        }), (0, bw.jsxs)("div", {
          className: `${Uw}Text`,
          children: [(0, bw.jsx)("div", {
            className: `${Uw}Title`,
            children: Lw
          }), Kw && (0, bw.jsx)("div", {
            className: `${Uw}Detail`,
            children: Kw
          })]
        })]
      }, Pw.key);
      return "FortsPlate" === Uw ? (0, bw.jsx)("div", {
        className: Qw()("FortsPlateWrap", {
          Leaving: "leaving" === Dw
        }),
        children: tw
      }, Pw.key) : tw
    }
    var kP = Uw(66406),
      xP = Uw(66640);
    const GP = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class vP {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.localPlayerId = Pw, this.store = Uw, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = CP(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ww => {
          this.bar = ww ? {
            root: ww,
            fill: ww.querySelector(".FortsThawBarFill"),
            seconds: ww.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ww => {
          this.root = ww, this.shownSelfFrozen = !1
        }, this.bindArrow = ww => {
          this.arrow = ww, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.zW = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = CP()
        }, window.addEventListener("resize", this.zW)
      }
      bindMarker(ww) {
        let Pw = this.refs.get(ww);
        return Pw || (Pw = Pw => {
          this.shownFlags.delete(ww), this.shownEdgeDeg.delete(ww), Pw ? this.markers.set(ww, {
            marker: Pw,
            meter: Pw.querySelector(".FortsThawMeterFill"),
            seconds: Pw.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ww)
        }, this.refs.set(ww, Pw)), Pw
      }
      bindRing(ww) {
        let Pw = this.ringRefs.get(ww);
        return Pw || (Pw = Pw => {
          Pw ? this.rings.set(ww, {
            group: Pw,
            paths: [...Pw.querySelectorAll("path")]
          }) : this.rings.delete(ww)
        }, this.ringRefs.set(ww, Pw)), Pw
      }
      setTopBarBottom(ww) {
        this.topBarBottom = ww
      }
      refreshRootFont() {
        this.rootFontPx = CP()
      }
      frame(ww) {
        const Pw = (50 - ww.screenBandPct.y) / 100 * this.viewport.height,
          Uw = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Pw
          },
          Fw = this.api.checkValid(this.localPlayerId) ? this.api.pH(this.localPlayerId) : null,
          Dw = performance.now(),
          jw = this.store.self.frozenEndsAt > Dw;
        this.root && jw !== this.shownSelfFrozen && (this.shownSelfFrozen = jw, this.root.classList.toggle("SelfFrozen", jw)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ww => {
          let [Pw] = ww;
          return "frozenFriend" === Pw
        })).length));
        let pw = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const ow = (this.touch ? 3 : 2.5) * this.rootFontPx,
          Lw = this.store.markers.map(((ww, Pw) => Pw)).sort(((ww, Pw) => {
            var Uw, Fw;
            return (null !== (Uw = GP[this.store.markers[ww][0]]) && void 0 !== Uw ? Uw : 9) - (null !== (Fw = GP[this.store.markers[Pw][0]]) && void 0 !== Fw ? Fw : 9)
          }));
        for (const Kw of Lw) {
          const [Pw, Lw, tw, ew, Qw, hw] = this.store.markers[Kw], Ew = this.markers.get(Kw);
          if (!Ew) continue;
          this.target[0] = Lw, this.target[1] = tw + 3.3, this.target[2] = ew;
          const Zw = ww.projectWorldPosToViewport(this.target),
            gw = null !== Zw && void 0 !== Zw ? Zw : ww.projectWorldPosToScreenPos(this.target),
            Ww = (0, xP.b)({
              x: gw.x,
              y: gw.y,
              text: Zw
            }, Uw, this.viewport),
            nw = !Zw || Ww.x !== gw.x || Ww.y !== gw.y;
          if (nw && this.touch && Ww.y > 55 && (Ww.x = Math.min(Ww.x, 78)), nw) {
            this.spreadOnEdge(Ww);
            const ww = Math.round(180 * Math.atan2((Ww.y - 50) / 100 * this.viewport.height, (Ww.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Kw) !== ww && (this.shownEdgeDeg.set(Kw, ww), Ew.marker.style.setProperty("--edgeDeg", 5 * ww + "deg"))
          }
          nw || this.spreadOnScreen(Ww);
          const sw = !nw && Math.hypot((Ww.x - 50) / 100 * this.viewport.width, (Ww.y - 50) / 100 * this.viewport.height) < ow;
          if (this.showFlags(Kw, Ew.marker, nw, sw), (0, kP.e)(Ew.marker, Math.round(100 * Ww.x) / 100, Math.round(100 * Ww.y) / 100), "frozenFriend" === Pw) {
            const Pw = Fw && !jw ? Math.hypot(Fw[0] - Lw, Fw[2] - ew) : 1 / 0,
              Uw = this.runThaw(Kw, Ew, Pw <= uw, Qw, hw, Dw);
            Pw <= uw && (pw = Math.max(pw, Uw)), this.drawRing(Kw, ww, Lw, tw, ew, Pw)
          }
        }
        this.showBar(pw), this.turnArrow(ww.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.zW), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ww, Pw, Uw, Fw, Dw, uw) {
        let pw = this.thaw.get(ww);
        pw || (pw = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ww, pw)), Uw && !pw.inRange && (pw.enteredAt = uw);
        let ow = 0;
        var Lw;
        (Dw && (ow = Fw + (uw - this.store.markersAt) / jw * 100), Uw && (ow = Math.max(ow, (uw - pw.enteredAt) / jw * 100)), ow = Uw || Dw ? Math.min(100, Math.max(ow, pw.shownPct)) : 0, Uw !== pw.inRange && (pw.inRange = Uw, Pw.marker.classList.toggle("InRange", Uw)), Math.round(ow) !== Math.round(pw.shownPct)) && (null === (Lw = Pw.meter) || void 0 === Lw || Lw.style.setProperty("stroke-dashoffset", String(100 - Math.round(ow))));
        pw.shownPct = ow;
        const Kw = yP(ow);
        return Pw.seconds && Kw !== pw.seconds && (pw.seconds = Kw, Pw.seconds.textContent = Kw), ow
      }
      showFlags(ww, Pw, Uw, Fw) {
        const Dw = (Uw ? 1 : 0) | (Fw ? 2 : 0);
        this.shownFlags.get(ww) === Dw && this.shownMarkerEls.get(ww) === Pw || (this.shownFlags.set(ww, Dw), this.shownMarkerEls.set(ww, Pw), Pw.classList.toggle("AtEdge", Uw), Pw.classList.toggle("NearCentre", Fw))
      }
      spreadOnScreen(ww) {
        const {
          width: Pw,
          height: Uw
        } = this.viewport;
        for (let Fw = 0; Fw < 4; Fw++) {
          const Fw = this.screenPlaced.find((Fw => Math.hypot((Fw.x - ww.x) / 100 * Pw, (Fw.y - ww.y) / 100 * Uw) < 52));
          if (!Fw) break;
          const Dw = ww.x >= Fw.x ? 1 : -1;
          ww.x = Math.max(2, Math.min(98, Fw.x + Dw * (60 / Pw) * 100))
        }
        this.screenPlaced.push({
          x: ww.x,
          y: ww.y
        })
      }
      spreadOnEdge(ww) {
        const {
          width: Pw,
          height: Uw
        } = this.viewport, Fw = Math.abs(ww.x - 50) / 100 >= Math.abs(ww.y - 50) / 100 - .001 && (ww.x < 10 || ww.x > 90);
        for (let Dw = 0; Dw < 6; Dw++) {
          if (!this.edgePlaced.some((Fw => Math.hypot((Fw.x - ww.x) / 100 * Pw, (Fw.y - ww.y) / 100 * Uw) < 48))) break;
          Fw ? ww.y = Math.min(90, ww.y + 48 / Uw * 100) : ww.x = Math.min(90, ww.x + 48 / Pw * 100)
        }
        this.edgePlaced.push({
          x: ww.x,
          y: ww.y
        })
      }
      showBar(ww) {
        var Pw;
        if (!this.bar) return;
        const Uw = Math.round(ww);
        if (Uw === this.barShownPct) return;
        const Fw = Uw >= 0;
        if (Fw !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Fw), this.barShownPct = Uw, Uw < 0) return;
        null === (Pw = this.bar.fill) || void 0 === Pw || Pw.style.setProperty("transform", `scaleX(${Uw/100})`);
        const Dw = yP(ww);
        this.bar.seconds && Dw !== this.barSeconds && (this.barSeconds = Dw, this.bar.seconds.textContent = Dw)
      }
      keepThawFor(ww) {
        ww !== this.shownCount && (this.shownCount = ww, this.thaw.clear())
      }
      drawRing(ww, Pw, Uw, Fw, Dw, jw) {
        var pw;
        const ow = this.rings.get(ww);
        if (!ow) return;
        const Lw = jw <= uw;
        ow.group.classList.contains("InRange") !== Lw && ow.group.classList.toggle("InRange", Lw);
        let Kw = "";
        if (jw <= 24) {
          let ww = !1;
          for (let jw = 0; jw <= 40; jw++) {
            const pw = jw / 40 * Math.PI * 2;
            this.target[0] = Uw + Math.cos(pw) * uw, this.target[1] = Fw + .06, this.target[2] = Dw + Math.sin(pw) * uw;
            const ow = Pw.projectWorldPosToViewport(this.target);
            ow ? (Kw += `${ww?"L":"M"}${ow.x.toFixed(2)} ${ow.y.toFixed(2)}`, ww = !0) : ww = !1
          }
        }
        if ((null === (pw = ow.paths[0]) || void 0 === pw ? void 0 : pw.getAttribute("d")) !== Kw)
          for (const uw of ow.paths) uw.setAttribute("d", Kw)
      }
      turnArrow(ww) {
        const [Pw, Uw, Fw] = this.store.frozenBy;
        if (!this.arrow || !Pw || !this.api.checkValid(this.localPlayerId)) return;
        const Dw = this.api.pH(this.localPlayerId),
          uw = Math.round(180 * (Math.atan2(Uw - Dw[0], Fw - Dw[2]) - ww) / Math.PI);
        uw !== this.shownArrowDeg && (this.shownArrowDeg = uw, this.arrow.style.transform = `rotate(${uw}deg)`)
      }
    }
    const CP = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      yP = ww => `${Math.max(0,(100-ww)/100*1.5).toFixed(1)}s`;
    var RP = Uw(45538),
      OP = Uw(38538);
    const cP = "FortsHudActive";
    class TP {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.localPlayerId = Pw, this.store = Uw, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = ww => {
          this.element = ww, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = ww => {
          let {
            duration: Pw
          } = ww;
          if (!(Pw >= 300) || !this.holdsLauncher()) return;
          const Uw = performance.now();
          this.firedAt = Uw, this.readyAt = Uw + Pw, this.fireMs = Pw
        }, this.onTouchEnd = ww => {
          const Pw = ww.changedTouches[0];
          Pw && ww.target instanceof HTMLCanvasElement && (this.tap = {
            x: Pw.clientX,
            y: Pw.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(cP), this.barToken = sw.l.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const ww = this.element;
        if (!ww) return;
        const Pw = performance.now(),
          Uw = this.store.self.frozenEndsAt > Pw,
          Fw = Math.max(0, this.readyAt - Pw),
          Dw = Math.round(48 * (1 - Math.min(1, Fw / this.fireMs))) / 48;
        Dw !== this.shownFill && (this.shownFill = Dw, ww.style.setProperty("--fortsReload", String(Dw)));
        const uw = 0 === Fw;
        uw !== this.shownReady && (uw && !1 === this.shownReady && !Uw && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = uw, ww.classList.toggle("Ready", uw)), Uw !== this.shownFrozen && (this.shownFrozen = Uw, ww.classList.toggle("Frozen", Uw));
        const jw = (0, OP.e)();
        jw !== this.shownTapAim && (this.shownTapAim = jw, ww.classList.toggle("TapAim", jw)), uw || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const pw = jw && this.tapPlaced && Pw < this.tapShownUntil;
        pw !== this.shownTapVisible && (this.shownTapVisible = pw, ww.classList.toggle("TapShown", pw))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const ww = performance.now();
        if (!(this.store.self.frozenEndsAt > ww) && this.holdsLauncher()) {
          if ((0, OP.e)()) {
            if (ww - this.tap.at > 150) return;
            this.placeAtTap()
          }
          ww >= this.readyAt - RP.c || ww - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const ww of this.timers.values()) window.clearTimeout(ww);
        sw.l.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(cP), this.element = null
      }
      holdsLauncher() {
        var ww;
        return "Snowball Launcher" === (null === (ww = this.api.oR(this.localPlayerId)) || void 0 === ww ? void 0 : ww.name)
      }
      placeAtTap() {
        const ww = this.element;
        ww && (this.tapPlaced = !0, ww.style.setProperty("--fortsTapX", `${this.tap.x}px`), ww.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(ww, Pw) {
        const Uw = this.element;
        Uw && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + Pw), Uw.classList.remove(ww), Uw.offsetWidth, Uw.classList.add(ww), window.clearTimeout(this.timers.get(ww)), this.timers.set(ww, window.setTimeout((() => {
          Uw.classList.remove(ww)
        }), Pw)))
      }
    }
    class JP {
      constructor(ww) {
        this.api = ww, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ww, Pw) {
        const Uw = document.createElement("div");
        Uw.className = "FortsSplat Froze", Uw.hidden = !0;
        for (let Dw = 0; Dw < 8; Dw++) {
          const ww = document.createElement("i");
          ww.style.rotate = 45 * Dw + "deg", Uw.append(ww)
        }
        const Fw = document.createElement("b");
        Fw.textContent = "FROZEN!", Uw.append(Fw), this.root.append(Uw), this.splats.push({
          element: Uw,
          victimId: ww,
          feet: Pw,
          until: performance.now() + 800
        })
      }
      frame(ww) {
        if (0 === this.splats.length) return;
        const Pw = performance.now();
        this.splats = this.splats.filter((Uw => {
          var Fw;
          if (Pw >= Uw.until) return Uw.element.remove(), !1;
          const Dw = null !== (Fw = this.api.getPositionView(Uw.victimId)) && void 0 !== Fw ? Fw : Uw.feet;
          this.target[0] = Dw[0], this.target[1] = Dw[1] + 1.1, this.target[2] = Dw[2];
          const uw = ww.projectWorldPosToViewport(this.target);
          return (0, kP.f)(Uw.element, !uw), uw && (0, kP.e)(Uw.element, uw.x, uw.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const VP = {
      ...tw.f,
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
    const rP = function(ww, Pw, Uw, Fw) {
      let {
        localPlayerId: Dw
      } = Fw;
      const uw = new Rw;
      let jw = null,
        pw = null,
        tw = null,
        ew = null,
        Qw = null;
      return {
        onCreate: ww => {
          jw = new TP(ww, Dw, uw), pw = new vP(ww, Dw, uw), tw = new JP(ww), ew = new Kw.d(ww, VP), Qw = (0, Lw.W)((0, ow.createElement)(MP, {
            store: uw,
            reticle: jw,
            markers: pw
          }))
        },
        onClose: () => {
          var ww, Pw, Uw, Fw, Dw;
          null === (ww = Qw) || void 0 === ww || ww(), null === (Pw = jw) || void 0 === Pw || Pw.dispose(), jw = null, null === (Uw = pw) || void 0 === Uw || Uw.dispose(), pw = null, null === (Fw = tw) || void 0 === Fw || Fw.dispose(), tw = null, null === (Dw = ew) || void 0 === Dw || Dw.dispose(), ew = null, uw.dispose()
        },
        onAfterRender: (ww, Pw) => {
          var Uw, Fw, Dw, ow;
          null === (Uw = jw) || void 0 === Uw || Uw.frame(), null === (Fw = pw) || void 0 === Fw || Fw.frame(Pw), null === (Dw = tw) || void 0 === Dw || Dw.frame(Pw), null === (ow = ew) || void 0 === ow || ow.onAfterRender(Pw.cameraPosition, function(ww) {
            const Pw = ww.round.wire;
            return "round" !== Pw[0] ? 0 : "blizzard" === Pw[5] || "suddenDeath" === Pw[5] ? 1 : .25
          }(uw))
        },
        onPlayerClick: ww => {
          var Pw;
          ww === Dw && (null === (Pw = jw) || void 0 === Pw || Pw.clicked())
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          switch (ww) {
            case "fortsRound":
              uw.receiveRound(Pw);
              break;
            case "fortsSelf":
              uw.receiveSelf(Pw);
              break;
            case "fortsToast":
              uw.receiveToast(Pw);
              break;
            case "fortsIntro":
              uw.receiveIntro(Pw);
              break;
            case "fortsHit": {
              var Uw, Fw;
              const [ww, Dw, uw, pw] = Pw;
              null === (Uw = jw) || void 0 === Uw || Uw.hit(), null === (Fw = tw) || void 0 === Fw || Fw.add(ww, [Dw, uw, pw]);
              break
            }
            case "fortsFrozenBy":
              uw.receiveFrozenBy(Pw);
              break;
            case "fortsMarkers":
              uw.receiveMarkers(Pw);
              break;
            case "fortsBoard":
              uw.receiveBoard(Pw);
              break;
            case "fortsItem":
              uw.receiveItem(Pw);
              break;
            case "fortsRoundEnd":
              uw.receiveRoundEnd(Pw)
          }
        }
      }
    }
  },
  66214: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      c: () => uw
    });
    const Fw = 1 / .6,
      Dw = {
        kind: "smokePuff"
      };
    class uw {
      constructor(ww, Pw, Uw) {
        this.style = ww, this.capacity = Pw, this.half = Uw, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ww, Pw, Uw) {
        var Fw;
        let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Uw === this.lastFrame) return !1;
        if (this.lastFrame = Uw, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const uw = null !== (Fw = this.particles) && void 0 !== Fw ? Fw : this.make(ww, Pw, Uw);
        return uw && (uw.moveTo(Pw, this.half), uw.emit(Dw)), !0
      }
      make(ww, Pw, Uw) {
        if (Uw - this.failedFrame < this.retryFrames && Uw >= this.failedFrame) return null;
        const uw = ww.createParticles(function(ww, Pw) {
          var Uw;
          const [
            [uw, jw, pw],
            [ow, Lw, Kw]
          ] = ww.colours, [tw, ew] = "number" === typeof ww.alpha ? [ww.alpha, ww.alpha] : ww.alpha, Qw = {
            minColor: [uw, jw, pw, tw],
            maxColor: [ow, Lw, Kw, ew]
          }, hw = [{
            timeFraction: 0,
            ...Qw
          }];
          return ww.hold && hw.push({
            timeFraction: ww.hold,
            ...Qw
          }), hw.push({
            timeFraction: 1,
            minColor: [uw, jw, pw, 0],
            maxColor: [ow, Lw, Kw, 0]
          }), {
            texture: null !== (Uw = ww.texture) && void 0 !== Uw ? Uw : ww.soft ? Dw : "square_particle",
            capacity: Pw,
            minLifeTime: ww.life[0] / Fw,
            maxLifeTime: ww.life[1] / Fw,
            minEmitPower: ww.power[0] * Fw,
            maxEmitPower: ww.power[1] * Fw,
            minSize: ww.size[0],
            maxSize: ww.size[1],
            emitRate: 0,
            gravity: [0, ww.lift * Fw * Fw, 0],
            dir1: [-ww.spread, 1, -ww.spread],
            dir2: [ww.spread, 1, ww.spread],
            colorGradients: hw,
            blendMode: ww.blendMode
          }
        }(this.style, this.capacity), {
          pos: Pw,
          half: this.half
        });
        return uw.isLive() ? (this.retryFrames = 0, this.particles = uw, uw) : (uw.dispose(), this.failedFrame = Uw, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66751: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(127);
    class Dw {
      constructor(ww, Pw) {
        this.api = ww, this.style = Pw, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Fw.isMobile)() ? Pw.touch : Pw.desktop;
        const {
          half: Uw,
          low: Dw,
          high: uw
        } = Pw.box;
        this.boxHalfExtents = [Uw, (uw - Dw) / 2, Uw]
      }
      onAfterRender(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Uw = performance.now(),
          Fw = 0 === this.lastMs ? 0 : Math.min(Uw - this.lastMs, 250) / 1e3;
        this.lastMs = Uw;
        const {
          half: Dw,
          low: uw,
          high: jw
        } = this.style.box, pw = Math.hypot(ww[0] - this.last[0], ww[1] - this.last[1], ww[2] - this.last[2]) > Dw;
        if (this.last[0] = ww[0], this.last[1] = ww[1], this.last[2] = ww[2], pw && this.dispose(), (pw || Uw >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Uw + 250, this.roofed = this.hasRoof(ww)), !this.api.particlesEnabled()) return void this.dispose();
        const ow = this.tier.perS * Pw;
        if (this.roofed || ow <= 0) return void(this.budget = 0);
        const Lw = this.at;
        let Kw;
        Lw[0] = ww[0], Lw[1] = ww[1] + (uw + jw) / 2, Lw[2] = ww[2], this.system ? (this.budget = Math.min(this.budget + ow * Fw, ow / 4), Kw = Math.floor(this.budget), this.budget -= Kw) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Lw,
          half: this.boxHalfExtents
        }), Kw = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Kw > 0 && (this.system.moveTo(Lw, this.boxHalfExtents), this.system.emit(Kw))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ww;
        null === (ww = this.system) || void 0 === ww || ww.dispose(), this.system = null
      }
      hasRoof(ww) {
        let [Pw, Uw, Fw] = ww;
        const Dw = Math.floor(Pw),
          uw = Math.floor(Fw);
        let jw = 0;
        for (let pw = Math.floor(Uw) + 1; pw <= Math.floor(Uw) + this.style.box.high; pw++)
          if (jw = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Dw, pw, uw)) ? jw + 1 : 0, jw >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66754: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => tw,
      f: () => ow
    });
    var Fw = Uw(4014),
      Dw = Uw(66214);

    function uw(ww, Pw, Uw, Fw) {
      let [Dw, uw, jw] = ww;
      return [{
        timeFraction: 0,
        minColor: [Dw, uw, jw, 0]
      }, {
        timeFraction: Uw,
        minColor: [Dw, uw, jw, Pw]
      }, {
        timeFraction: Fw,
        minColor: [Dw, uw, jw, Pw]
      }, {
        timeFraction: 1,
        minColor: [Dw, uw, jw, 0]
      }]
    }
    const jw = [8, 12],
      pw = .3,
      ow = {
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
          minLifeTime: jw[0] / Dw.b,
          maxLifeTime: jw[1] / Dw.b,
          minEmitPower: 1.1 * Dw.b * .8,
          maxEmitPower: 1.1 * Dw.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [pw, -1, pw],
          colorGradients: uw([245, 250, 255], .9, .12, .85),
          blendMode: Fw.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Lw = [.9, 1.2],
      Kw = [.04, .1],
      tw = {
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
          minLifeTime: Lw[0] / Dw.b,
          maxLifeTime: Lw[1] / Dw.b,
          minEmitPower: 14 * Dw.b * .9,
          maxEmitPower: 14 * Dw.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Kw[0], -1, Kw[0]],
          dir2: [Kw[1], -1, Kw[1]],
          colorGradients: uw([190, 210, 235], .6, .08, .9),
          blendMode: Fw.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66406: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => uw
    });
    const Fw = new WeakMap;

    function Dw(ww) {
      let Pw = Fw.get(ww);
      return Pw || (Pw = {
        hidden: ww.hidden,
        x: NaN,
        y: NaN
      }, Fw.set(ww, Pw)), Pw
    }

    function uw(ww, Pw) {
      const Uw = Dw(ww);
      Uw.hidden !== Pw && (Uw.hidden = Pw, ww.hidden = Pw)
    }

    function jw(ww, Pw, Uw) {
      const Fw = Dw(ww);
      Fw.x === Pw && Fw.y === Uw || (Fw.x = Pw, Fw.y = Uw, ww.style.translate = `${Pw}vw ${Uw}vh`)
    }
  },
  45538: (ww, Pw, Uw) => {
    function Fw(ww) {
      return void 0 !== ww && null !== ww && ww > 0 ? ww : void 0
    }

    function Dw(ww, Pw) {
      var Uw, Dw;
      const uw = ww.msPerRound,
        jw = Fw(Pw.fireRate),
        pw = void 0 === jw ? void 0 : 60 / jw * 1e3,
        ow = null !== pw && void 0 !== pw ? pw : uw,
        Lw = Fw(Pw.fireRateWithHeldTouch),
        Kw = void 0 === Lw ? ow : 60 / Lw * 1e3,
        tw = Fw(Pw.cadenceMs),
        ew = null !== (Uw = null !== (Dw = null !== tw && void 0 !== tw ? tw : pw) && void 0 !== Dw ? Dw : ww.cadenceMs) && void 0 !== Uw ? Uw : uw,
        Qw = void 0 !== (hw = Pw.equipDelay) && null !== hw && hw >= 0 ? hw : void 0;
      var hw;
      const Ew = Pw => null !== Qw && void 0 !== Qw ? Qw : Pw || void 0 !== tw ? void 0 : ww.equipDelay;
      return {
        mouseMs: ow,
        touchMs: Kw,
        cadenceMs: ew,
        mouseEquipDelay: Ew(void 0 !== jw),
        touchEquipDelay: Ew(void 0 !== jw || void 0 !== Lw)
      }
    }

    function uw(ww, Pw) {
      return Pw ? ww.touchMs : ww.mouseMs
    }
    Uw.d(Pw, {
      c: () => ow,
      d: () => pw,
      g: () => Lw,
      i: () => jw,
      m: () => Kw,
      q: () => tw,
      u: () => uw,
      v: () => Dw
    });
    const jw = 1e3 / Uw(958).h.clientTicksPerSecond / 2,
      pw = 70,
      ow = 50,
      Lw = 1.2;
    class Kw {
      constructor(ww) {
        this.catchUpMs = ww, this.next = 0, this.restart = !0
      }
      arm(ww) {
        this.next = ww, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(ww) {
        return function(ww, Pw) {
          return Pw > ww - jw
        }(this.next, ww)
      }
      fired(ww, Pw, Uw) {
        const Fw = this.restart ? ww : function(ww, Pw, Uw, Fw, Dw) {
          return !Dw || Pw - ww > Math.max(Uw, Fw) ? Math.max(ww, Pw) : Math.max(ww, Pw - (Fw - jw))
        }(this.next, ww, Pw, this.catchUpMs, Uw);
        return this.follow(Fw, Pw), Fw
      }
      follow(ww, Pw) {
        this.next = ww + Pw, this.restart = !1
      }
    }

    function tw(ww, Pw, Uw) {
      const Fw = Uw - .9 * ww.cadenceMs,
        Dw = Pw ? ww.touchEquipDelay : ww.mouseEquipDelay;
      return {
        firstShotDue: void 0 === Dw ? Fw + uw(ww, Pw) + jw : Uw + Math.max(Dw, jw),
        soundLastRoundFired: Fw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);