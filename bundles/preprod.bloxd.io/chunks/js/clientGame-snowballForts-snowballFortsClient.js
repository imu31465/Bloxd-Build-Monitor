export const id = 35;
export const ids = [35];
export const modules = {
  38525: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp
    });
    var Zp = gp(64);

    function Tp(pp, op) {
      (0, Zp.useLayoutEffect)((() => {
        if (!op) return;
        const gp = document.documentElement.classList;
        return gp.add(pp), () => {
          gp.remove(pp)
        }
      }), [pp, op])
    }
  },
  65671: (pp, op, gp) => {
    function Zp(pp, op, gp) {
      var Zp;
      const {
        width: Tp,
        height: zp
      } = gp, Op = null !== (Zp = pp.text) && void 0 !== Zp ? Zp : pp, Dp = (Op.x / 100 - .5) * Tp, ap = (Op.y / 100 - .5) * zp, Bp = Tp / 2 - op.x;
      if (null !== pp.text && Math.abs(Dp) <= Bp && ap >= op.top - zp / 2 && ap <= zp / 2 - op.bottom) return {
        x: Op.x,
        y: Op.y
      };
      const Ip = Math.min(0 === Dp ? 1 / 0 : Bp / Math.abs(Dp), ap > 0 ? (zp / 2 - op.bottom) / ap : ap < 0 ? (op.top - zp / 2) / ap : 1 / 0);
      return !Number.isFinite(Ip) || Ip < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Dp * Ip / Tp * 100,
        y: 50 + ap * Ip / zp * 100
      }
    }
    gp.d(op, {
      b: () => Zp
    })
  },
  65367: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp
    });
    const Zp = 1e3;

    function Tp(pp, op) {
      const gp = performance.now() + pp;
      return 0 !== op && Math.abs(gp - op) < Zp ? op : gp
    }
  },
  66022: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => fo
    });
    let Zp = function(pp) {
      return pp[pp.Info = 0] = "Info", pp[pp.Own = 1] = "Own", pp[pp.Present = 2] = "Present", pp[pp.Urgent = 3] = "Urgent", pp
    }({});
    const Tp = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      zp = 2.5,
      Op = 1500,
      Dp = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var ap = gp(64),
      Bp = gp(4273),
      Ip = gp(65764),
      lp = gp(65772),
      bp = gp(1396),
      jp = gp.n(bp),
      qp = gp(41491),
      Cp = gp(1521),
      ip = gp(38592),
      Up = gp(1946),
      rp = gp(38525),
      dp = gp(41516),
      Vp = gp(20),
      vp = gp(33),
      Sp = gp(65367);
    const Rp = 180,
      Fp = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function Ap(pp, op, gp) {
      const [, , ...Zp] = pp;
      return [op, gp, ...Zp]
    }

    function yp(pp, op, gp) {
      const Zp = JSON.stringify(op.wire[1]),
        Tp = pp.waiting.filter((pp => JSON.stringify(pp.wire[1]) !== Zp)),
        zp = op.wire[5],
        Op = Tp.findIndex((pp => pp.wire[5] < zp)),
        Dp = -1 === Op ? [...Tp, op] : [...Tp.slice(0, Op), op, ...Tp.slice(Op)];
      if (Dp.length > 4) {
        const pp = Dp[Dp.length - 1].wire[5];
        Dp.splice(Dp.findIndex((op => op.wire[5] === pp)), 1)
      }
      const {
        plate: ap
      } = pp, Bp = null !== ap && ap.until > gp ? {
        ...ap,
        until: Math.max(gp, Math.min(ap.until, pp.plateShownAt + 1800))
      } : ap;
      return {
        ...pp,
        plate: Bp,
        waiting: Dp
      }
    }

    function sp(pp, op) {
      let gp = pp;
      if (gp.big && op >= gp.big.until + Rp && (gp = {
          ...gp,
          big: null
        }), gp.plate && op < gp.plate.until + Rp) return gp;
      const Zp = gp.waiting.filter((pp => op - pp.at < 8e3));
      if (0 === Zp.length) return null === gp.plate && 0 === gp.waiting.length ? gp : {
        ...gp,
        plate: null,
        waiting: []
      };
      const [Tp, ...zp] = Zp, Op = zp.length > 0 ? Math.min(Tp.wire[3], 1800) : Tp.wire[3];
      return {
        ...gp,
        plate: {
          ...Tp,
          until: op + Op
        },
        plateShownAt: op,
        waiting: zp
      }
    }
    const Jp = "fortsRoundChanged",
      Lp = "fortsSelfChanged",
      kp = "fortsToastChanged",
      Mp = "fortsMarkersChanged",
      np = "fortsRoundEndChanged",
      Xp = "fortsFrozenByChanged",
      mp = "fortsItemChanged",
      Wp = "fortsBoardChanged",
      cp = "fortsIntroChanged",
      Gp = ["", !1, 0, 0, [], null],
      wp = "snowballFortsHintsSeen";

    function Pp() {
      var pp;
      return null !== (pp = vp.j.getItem(wp)) && void 0 !== pp ? pp : []
    }

    function Hp(pp) {
      var op;
      const gp = pp[1][0];
      return null !== (op = Tp.find((pp => pp === gp))) && void 0 !== op ? op : null
    }
    class Yp {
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
        }, this.toasts = Fp, this.intro = {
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
          wire: Gp,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(pp) {
        const op = "round" === pp[0] && "starting" !== pp[5] ? (0, Sp.c)(pp[4], this.round.endsAt) : 0;
        this.round = {
          wire: pp,
          endsAt: op,
          move: this.lineMove(pp)
        }, "round" === pp[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === pp[0] && this.receiveBoard(Gp), Vp.e.Zl(Jp, this.round, !0)
      }
      lineMove(pp) {
        const op = this.round.wire;
        if ("round" !== pp[0] || "starting" === pp[5]) return null;
        if ("round" !== op[0] || "starting" === op[5] || op[2] === pp[2]) return this.round.move;
        const gp = pp[2] - op[2],
          Zp = gp > 0 ? "Ice" : "Snow",
          Tp = Math.abs(gp),
          zp = performance.now(),
          Op = this.round.move,
          Dp = (null === Op || void 0 === Op ? void 0 : Op.gainer) === Zp && zp - this.moveAt < 100;
        return this.moveAt = zp, {
          gainer: Zp,
          rows: Dp ? Op.rows + Tp : Tp,
          key: ++this.moveKey
        }
      }
      receiveSelf(pp) {
        let [, , op, gp, Zp] = pp;
        const Tp = performance.now(),
          zp = this.self.frozenEndsAt > Tp;
        this.self = {
          frozenEndsAt: op > 0 ? Tp + op : 0,
          frozenMs: op > 0 ? zp ? this.self.frozenMs : op : 1,
          thawing: gp,
          protectedEndsAt: Zp > 0 ? Tp + Zp : 0
        }, Vp.e.Zl(Lp, this.self, !0)
      }
      receiveToast(pp) {
        const op = this.unseenOnly(pp);
        op && this.setToasts(function(pp, op, gp, Tp) {
          const zp = {
            wire: op,
            key: gp,
            at: Tp,
            until: Tp + op[3]
          };
          if ("big" === op[0]) {
            if (op[5] === Zp.Urgent || Tp - pp.lastBigAt >= 15e3) {
              const {
                big: op
              } = pp;
              return sp({
                ...null !== op && op.until - Tp > op.wire[3] / 2 && op.wire[5] !== Zp.Urgent ? yp(pp, {
                  ...op,
                  at: Tp,
                  wire: Ap(op.wire, "plate", op.wire[1])
                }, Tp) : pp,
                big: zp,
                lastBigAt: Tp
              }, Tp)
            }
            return sp(yp(pp, {
              ...zp,
              wire: Ap(op, "plate", op[1])
            }, Tp), Tp)
          }
          return sp(yp(pp, zp, Tp), Tp)
        }(this.toasts, op, ++this.toastKey, performance.now()))
      }
      receiveIntro(pp) {
        let [op, gp, Zp, Tp] = pp;
        this.intro = {
          map: op,
          isNew: gp,
          modifier: Zp,
          key: this.intro.key + 1,
          until: performance.now() + Tp
        }, Vp.e.Zl(cp, this.intro, !0)
      }
      receiveMarkers(pp) {
        this.markers = pp, this.markersAt = performance.now(), Vp.e.Zl(Mp, this.markers, !0)
      }
      receiveRoundEnd(pp) {
        const op = "roundEnd" === pp[0] ? performance.now() + pp[6] : 0;
        this.roundEnd = {
          wire: pp,
          key: this.roundEnd.key + 1,
          closesAt: op
        }, Vp.e.Zl(np, this.roundEnd, !0)
      }
      receiveItem(pp) {
        let [op, gp, Zp, Tp] = pp;
        this.item = {
          item: op,
          charges: gp,
          endsAt: performance.now() + Zp,
          ms: Math.max(1, Tp)
        }, Vp.e.Zl(mp, this.item, !0)
      }
      receiveBoard(pp) {
        this.board = {
          wire: pp,
          startsAt: (0, Sp.c)(pp[2], this.board.startsAt)
        }, Vp.e.Zl(Wp, this.board, !0)
      }
      receiveFrozenBy(pp) {
        this.frozenBy = pp, Vp.e.Zl(Xp, this.frozenBy, !0)
      }
      unseenOnly(pp) {
        const op = Hp(pp);
        return op && Pp().includes(op) ? "warmGot" === op ? Ap(pp, pp[0], ["warmReady"]) : null : pp
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(pp) {
        var op;
        window.clearTimeout(this.toastTimer);
        const {
          plate: gp
        } = pp;
        gp && gp.key !== (null === (op = this.toasts.plate) || void 0 === op ? void 0 : op.key) && function(pp) {
          const op = Hp(pp),
            gp = Pp();
          op && !gp.includes(op) && vp.j.setItem(wp, [...gp, op])
        }(gp.wire), pp !== this.toasts && (this.toasts = pp, Vp.e.Zl(kp, this.toasts, !0));
        const Zp = function(pp) {
          const op = [pp.big, pp.plate].filter((pp => null !== pp)).map((pp => pp.until + Rp));
          return op.length > 0 ? Math.min(...op) : null
        }(pp);
        null !== Zp && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(sp(this.toasts, performance.now()))
        }), Math.max(0, Zp - performance.now())))
      }
    }
    const xp = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Qp = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Ep = {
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
      hp = {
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
      tp = {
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
      ep = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      fp = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Kp(pp) {
      return pp.length > 12 ? `${pp.slice(0,12)}\u2026` : pp
    }
    var Np = gp(1620);

    function po(pp) {
      let {
        className: op
      } = pp;
      return (0, Np.jsx)("svg", {
        className: op,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Np.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((pp => (0, Np.jsxs)("g", {
            transform: `rotate(${pp})`,
            children: [(0, Np.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Np.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Np.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, pp)))
        })
      })
    }

    function oo(pp) {
      let {
        className: op
      } = pp;
      return (0, Np.jsxs)("svg", {
        className: op,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Np.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Np.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Np.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Np.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Np.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Np.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Np.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function go(pp) {
      let {
        className: op
      } = pp;
      return (0, Np.jsxs)("svg", {
        className: op,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Np.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Np.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Np.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Np.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Zo(pp) {
      let {
        className: op
      } = pp;
      return (0, Np.jsx)("svg", {
        className: op,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Np.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const To = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      zo = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      Oo = (0, ap.memo)((function(pp) {
        let {
          store: op
        } = pp;
        const {
          t: gp
        } = (0, Cp.D)(), Zp = (0, Up.h)(np, op.roundEnd), Tp = Math.max(0, Math.ceil((0, dp.e)(Zp.closesAt))), {
          wire: zp
        } = Zp, Op = "roundEnd" === zp[0];
        if ((0, rp.d)("FortsStateRoundOver", Op), !Op) return null;
        const [, Dp, ap, Bp, Ip, lp, , bp, qp, ip] = zp, Vp = function(pp, op) {
          let [, , gp, Zp, Tp, , , , , , zp] = op;
          if (!gp) return "suddenDeathTime" === zp ? pp("snowballFortsHud:decidedLevel") : "";
          const Op = pp(xp[gp]),
            Dp = pp(xp["Ice" === gp ? "Snow" : "Ice"]),
            ap = "Ice" === gp ? Zp : Tp - Zp;
          switch (zp) {
            case "fort":
              return pp("snowballFortsHud:decidedFort", {
                team: Op,
                loser: Dp
              });
            case "ground":
              return pp("snowballFortsHud:decidedGround", {
                team: Op,
                won: ap,
                lost: Tp - ap
              });
            case "suddenDeath":
              return pp("snowballFortsHud:decidedSuddenDeath", {
                team: Op
              });
            case "suddenDeathTime":
              return pp("snowballFortsHud:decidedSuddenDeathTime", {
                team: Op
              });
            case "teamLeft":
              return pp("snowballFortsHud:decidedTeamLeft", {
                team: Op,
                loser: Dp
              });
            default:
              return pp("snowballFortsHud:teamWins", {
                team: Op
              })
          }
        }(gp, zp);
        return (0, Np.jsxs)("div", {
          className: jp()("FortsRoundEnd", `Result-${Dp}`, ap && `Winner-${ap}`),
          children: [(0, Np.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, Np.jsx)("div", {
              className: "FortsRibbon",
              children: (0, Np.jsx)("span", {
                children: gp(To[Dp])
              })
            })
          }), Vp && (0, Np.jsx)("div", {
            className: "FortsRoundEndSub",
            children: Vp
          }), (0, Np.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, Np.jsx)(po, {
              className: "FortsRoundEndCrest Ice"
            }), (0, Np.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, Np.jsx)("i", {
                style: {
                  width: Bp / Ip * 100 + "%"
                }
              }), (0, Np.jsx)("b", {
                style: {
                  left: Bp / Ip * 100 + "%"
                }
              })]
            }), (0, Np.jsx)(oo, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, Np.jsx)("div", {
            className: "FortsRoundEndYou",
            children: gp("snowballFortsHud:youStats", {
              freezes: qp,
              thaws: ip
            })
          }), lp.length > 0 && (0, Np.jsx)("div", {
            className: "FortsAwards",
            children: lp.map((pp => {
              let [op, Zp, Tp, zp] = pp;
              return (0, Np.jsxs)("div", {
                className: jp()("FortsAward", `Team-${zp}`),
                children: [(0, Np.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: gp(zo[op].title)
                }), (0, Np.jsx)("div", {
                  className: jp()("FortsAwardName", {
                    Long: Zp.length > 14
                  }),
                  children: Zp
                }), (0, Np.jsx)("div", {
                  className: "FortsAwardValue",
                  children: gp(zo[op].count, {
                    count: Tp
                  })
                })]
              }, op)
            }))
          }), (0, Np.jsxs)("div", {
            className: "FortsNextRound",
            children: [gp("snowballFortsHud:toLobby", {
              seconds: Tp
            }), bp && (0, Np.jsx)("b", {
              children: gp("snowballFortsHud:nextMap", {
                map: bp
              })
            })]
          })]
        }, Zp.key)
      }));
    var Do = gp(18),
      ao = gp(1894);
    const Bo = {
      gift: {
        Icon: go,
        fill: "Gold"
      },
      crate: {
        Icon: function(pp) {
          let {
            className: op
          } = pp;
          return (0, Np.jsxs)("svg", {
            className: op,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Np.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Np.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Np.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Np.jsx)("rect", {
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
        Icon: function(pp) {
          let {
            className: op
          } = pp;
          return (0, Np.jsxs)("svg", {
            className: op,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Np.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Np.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Np.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Np.jsx)("path", {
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
        Icon: function(pp) {
          let {
            className: op
          } = pp;
          return (0, Np.jsxs)("svg", {
            className: op,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Np.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Np.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Np.jsx)("path", {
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
        Icon: function(pp) {
          let {
            className: op
          } = pp;
          return (0, Np.jsxs)("svg", {
            className: op,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Np.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Np.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Np.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Np.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Np.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Np.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Np.jsx)("circle", {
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
        Icon: function(pp) {
          let {
            className: op
          } = pp;
          return (0, Np.jsxs)("svg", {
            className: op,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Np.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Np.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Np.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Np.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Np.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Np.jsx)("circle", {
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
        Icon: function(pp) {
          let {
            className: op
          } = pp;
          return (0, Np.jsxs)("svg", {
            className: op,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Np.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Np.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: po,
        fill: "Ice"
      },
      snowman: {
        Icon: oo,
        fill: "Ice"
      },
      star: {
        Icon: Zo,
        fill: "Pine"
      },
      wall: {
        Icon: function(pp) {
          let {
            className: op
          } = pp;
          return (0, Np.jsxs)("svg", {
            className: op,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Np.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Np.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Io(pp) {
      let {
        icon: op,
        className: gp
      } = pp;
      if (!op || !(op in Bo)) return null;
      const {
        Icon: Zp,
        fill: Tp
      } = Bo[op];
      return (0, Np.jsx)("div", {
        className: `FortsBadge Fill-${Tp}${gp?` ${gp}`:""}`,
        children: (0, Np.jsx)(Zp, {})
      })
    }
    const bo = "snowballFortsIntroShown";

    function jo(pp) {
      var op;
      const gp = (0, Up.h)(cp, pp.intro),
        [Zp, Tp] = (0, ap.useState)(null);
      (0, ap.useEffect)((() => {
        var pp;
        const op = performance.now();
        if (gp.until <= op) return;
        const Zp = null !== (pp = vp.j.getItem(bo)) && void 0 !== pp ? pp : 0;
        vp.j.setItem(bo, Zp + 1);
        const zp = Zp < 3;
        Tp({
          view: gp,
          card: zp,
          until: zp ? op + 11e3 : gp.until,
          closableAt: op + 1e3
        })
      }), [gp]);
      return {
        shown: function(pp) {
          const [, op] = (0, ap.useState)(0);
          return (0, ap.useEffect)((() => {
            const gp = pp - performance.now();
            if (gp <= 0) return;
            const Zp = window.setTimeout((() => {
              op((pp => pp + 1))
            }), gp);
            return () => {
              window.clearTimeout(Zp)
            }
          }), [pp]), pp > performance.now()
        }(null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.until) && void 0 !== op ? op : 0) ? Zp : null,
        close: (0, ap.useCallback)((() => {
          Tp(null)
        }), [])
      }
    }

    function qo(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp
      } = (0, Cp.D)();
      return (0, Np.jsxs)(Np.Fragment, {
        children: [op.map, op.isNew && (0, Np.jsx)("span", {
          className: "FortsNewMap",
          children: gp("clientGameLobby:new")
        }), op.modifier && `${op.map?" \xb7 ":""}${gp(Ep[op.modifier].name)}`]
      })
    }

    function Co(pp) {
      var op, gp;
      let {
        shown: Zp,
        team: Tp,
        close: zp
      } = pp;
      const {
        t: Op
      } = (0, Cp.D)(), {
        isTouchScreen: Dp
      } = (0, Do.m)(["isTouchScreen"]), Bp = (0, ao.w)(), [Ip, lp] = (0, ap.useState)(null), {
        top: bp
      } = (0, ip.I)(Ip), qp = null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.card) && void 0 !== op && op;
      (0, rp.d)("FortsStateIntro", qp);
      const Up = null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp.closableAt) && void 0 !== gp ? gp : 0;
      if ((0, ap.useEffect)((() => {
          if (!qp) return;
          const pp = () => {
            performance.now() >= Up && zp()
          };
          return window.addEventListener("pointerdown", pp, !0), () => {
            window.removeEventListener("pointerdown", pp, !0)
          }
        }), [qp, Up, zp]), !qp || !Zp) return null;
      const dp = Boolean(Zp.view.map || Zp.view.modifier);
      return (0, Np.jsxs)("div", {
        ref: lp,
        className: jp()("FortsIntro", `Team-${Tp}`),
        style: null === bp ? void 0 : {
          top: `max(${bp}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [dp && (0, Np.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, Np.jsx)(qo, {
            view: Zp.view
          })
        }), (0, Np.jsx)("div", {
          className: "FortsIntroLead",
          children: Op("snowballFortsHud:youreOn")
        }), (0, Np.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === Tp ? (0, Np.jsx)(po, {
            className: "FortsIntroCrest"
          }) : (0, Np.jsx)(oo, {
            className: "FortsIntroCrest"
          }), Op(xp[Tp])]
        }), (0, Np.jsx)("div", {
          className: "FortsIntroGoal",
          children: Op("snowballFortsHud:introGoal")
        }), (0, Np.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Np.jsx)(Uo, {
            icon: "snowflake",
            text: Op("snowballFortsHud:stepThrow")
          }), (0, Np.jsx)(Uo, {
            icon: "wall",
            text: Op("snowballFortsHud:stepBuild")
          }), (0, Np.jsx)(Uo, {
            icon: "snowman",
            text: Op("snowballFortsHud:stepThaw")
          })]
        }), !Bp && (0, Np.jsx)("div", {
          className: "FortsIntroClose",
          children: Op(Dp ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, Zp.view.key)
    }

    function io(pp) {
      let {
        shown: op,
        team: gp
      } = pp;
      const {
        t: Zp
      } = (0, Cp.D)();
      if (!op || op.card) return null;
      const Tp = Boolean(op.view.map || op.view.modifier);
      return (0, Np.jsxs)("div", {
        className: jp()("FortsTeamChip", `Team-${gp}`),
        children: ["Ice" === gp ? (0, Np.jsx)(po, {
          className: "FortsTeamChipCrest"
        }) : (0, Np.jsx)(oo, {
          className: "FortsTeamChipCrest"
        }), (0, Np.jsx)("b", {
          children: Zp(xp[gp])
        }), Tp && (0, Np.jsx)("span", {
          children: (0, Np.jsx)(qo, {
            view: op.view
          })
        })]
      }, op.view.key)
    }

    function Uo(pp) {
      let {
        icon: op,
        text: gp
      } = pp;
      return (0, Np.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Np.jsx)(Io, {
          icon: op,
          className: "FortsStepBadge"
        }), (0, Np.jsx)("span", {
          children: gp
        })]
      })
    }
    var ro = gp(65375),
      Vo = gp(65379);

    function vo(pp) {
      let {
        store: op,
        roundOver: gp
      } = pp;
      const {
        t: Zp
      } = (0, Cp.D)(), {
        wire: Tp,
        startsAt: zp
      } = (0, Up.h)(Wp, op.board), [Op, Dp, , ap, , Bp] = Tp, Ip = ap > 0;
      return !Op || gp && !Ip ? null : (0, Np.jsx)(ro.c, {
        status: (0, Np.jsx)(Vo.i, {
          waiting: Ip,
          waitingFor: ap,
          startsAt: zp,
          lead: (0, Np.jsxs)(Np.Fragment, {
            children: [Op, Dp && (0, Np.jsx)("span", {
              className: "FortsNewMap",
              children: Zp("clientGameLobby:new")
            })]
          }),
          children: Bp ? (0, Np.jsx)(Ro, {
            prize: Bp
          }) : void 0
        }),
        cards: null
      })
    }

    function So(pp) {
      let {
        store: op
      } = pp;
      const {
        t: gp
      } = (0, Cp.D)(), Zp = (0, Up.h)(Wp, op.board).wire[4];
      return 0 === Zp.length ? null : (0, Np.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, Np.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Np.jsx)(Zo, {
            className: "FortsStarBoardIcon"
          }), gp("snowballFortsHud:starBoard")]
        }), Zp.map(((pp, op) => {
          let [gp, Zp] = pp;
          return (0, Np.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Np.jsx)("b", {
              children: op + 1
            }), (0, Np.jsx)("span", {
              children: gp
            }), (0, Np.jsxs)("em", {
              children: ["\u2b50 ", Zp]
            })]
          }, gp)
        })), (0, Np.jsx)("div", {
          className: "FortsStarBoardHint",
          children: gp("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function Ro(pp) {
      let {
        prize: [op, gp]
      } = pp;
      const {
        t: Zp
      } = (0, Cp.D)();
      return op >= gp ? (0, Np.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, Np.jsx)(go, {
          className: "FortsPrizeIcon"
        }), Zp("snowballFortsHud:prizeEarned")]
      }) : (0, Np.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, Np.jsx)(go, {
          className: "FortsPrizeIcon"
        }), (0, Np.jsx)("span", {
          children: Zp("snowballFortsHud:prizeGoal", {
            target: gp
          })
        }), (0, Np.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, Np.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, Np.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: op / gp * 100 + "%"
              }
            })
          }), (0, Np.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [op, "/", gp]
          })]
        })]
      })
    }
    const Fo = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function Ao(pp) {
      let {
        store: op
      } = pp;
      const {
        t: gp
      } = (0, Cp.D)(), Zp = (0, Up.h)(mp, op.item), Tp = (0, dp.e)(Zp.endsAt);
      if (!Zp.item || Tp <= 0) return null;
      const zp = Dp[Zp.item];
      return (0, Np.jsxs)("div", {
        className: jp()("FortsItemChip", `Item-${Zp.item}`),
        children: [(0, Np.jsx)(Io, {
          icon: Zp.item,
          className: "FortsItemBadge"
        }), (0, Np.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Np.jsxs)("div", {
            className: "FortsItemName",
            children: [gp(Qp[Zp.item]), zp > 0 && (0, Np.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: zp
              }, ((pp, op) => (0, Np.jsx)("i", {
                className: jp()({
                  Spent: op >= Zp.charges
                })
              }, op)))
            })]
          }), (0, Np.jsx)("div", {
            className: "FortsItemHint",
            children: gp(Fo[Zp.item])
          }), (0, Np.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Np.jsx)("i", {
              style: {
                animationDuration: `${Zp.ms}ms`,
                animationDelay: `${Math.round(1e3*Tp-Zp.ms)}ms`
              }
            })
          })]
        })]
      }, `${Zp.item}${Zp.endsAt}`)
    }
    const yo = (0, ap.forwardRef)((function(pp, op) {
        let {
          item: gp
        } = pp;
        const {
          t: Zp
        } = (0, Cp.D)(), {
          Icon: Tp,
          fill: zp
        } = Bo[gp && gp in Bo ? gp : "crate"];
        return (0, Np.jsxs)("div", {
          ref: op,
          className: "FortsMarker Kind-crate",
          children: [(0, Np.jsx)("div", {
            className: `FortsCrateBadge Fill-${zp}`,
            children: (0, Np.jsx)(Tp, {
              className: "FortsMarkerIcon"
            })
          }), (0, Np.jsx)("span", {
            children: Zp(gp && gp in Qp ? Qp[gp] : "snowballFortsHud:grab")
          })]
        })
      })),
      so = "--fortsTopBarBottom",
      Jo = 2 * Math.PI * 15;

    function Lo(pp) {
      let {
        store: op,
        reticle: gp,
        markers: Zp
      } = pp;
      const Tp = (0, Up.h)(Jp, op.round),
        zp = (0, Up.h)(Lp, op.self),
        Op = (0, Up.h)(kp, op.toasts),
        Dp = (0, Up.h)(Mp, op.markers),
        ap = (0, Up.h)(Xp, op.frozenBy),
        Bp = "roundEnd" === (0, Up.h)(np, op.roundEnd).wire[0],
        Ip = "round" === Tp.wire[0] ? Tp.wire[1] : null,
        lp = jo(op);
      return (0, Np.jsxs)(Np.Fragment, {
        children: [(0, Np.jsx)(Wo, {
          wire: Dp,
          markers: Zp
        }), (0, Np.jsx)(mo, {
          self: zp,
          frozenByName: ap[0],
          markers: Zp
        }), (0, Np.jsx)(Xo, {
          reticle: gp
        }), Ip && (0, Np.jsx)(Co, {
          shown: lp.shown,
          team: Ip,
          close: lp.close
        }), (0, Np.jsx)(Oo, {
          store: op
        }), (0, Np.jsx)(co, {
          toast: Op.big,
          className: "FortsBig"
        }), !Bp && (0, Np.jsx)(ko, {
          round: Tp,
          markers: Zp,
          intro: lp.shown
        }), !Ip && (0, Np.jsx)(vo, {
          store: op,
          roundOver: Bp
        }), !Ip && !Bp && (0, Np.jsx)(So, {
          store: op
        }), (0, Np.jsxs)(qp.f, {
          children: [(0, Np.jsx)(Ao, {
            store: op
          }), (0, Np.jsx)(co, {
            toast: Op.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const ko = (0, ap.memo)((function(pp) {
      let {
        round: op,
        markers: gp,
        intro: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Cp.D)(), [zp, Op] = (0, ap.useState)(null), {
        top: Dp
      } = (0, ip.I)(zp), Bp = "round" === op.wire[0] ? op.wire[5] : null;
      if ((0, ap.useLayoutEffect)((() => {
          if (!zp) return;
          const pp = zp.querySelector(".FortsClock"),
            op = () => {
              var op, Zp;
              const Tp = (null !== pp && void 0 !== pp ? pp : zp).getBoundingClientRect().bottom;
              gp.setTopBarBottom(Tp), gp.refreshRootFont();
              const Op = null !== (op = null === (Zp = zp.offsetParent) || void 0 === Zp ? void 0 : Zp.getBoundingClientRect().top) && void 0 !== op ? op : 0;
              document.documentElement.style.setProperty(so, `${Math.ceil(Tp-Op)}px`)
            };
          op();
          const Zp = new ResizeObserver(op);
          return Zp.observe(zp), null === pp || void 0 === pp || pp.addEventListener("transitionend", op), pp && Zp.observe(pp), () => {
            Zp.disconnect(), null === pp || void 0 === pp || pp.removeEventListener("transitionend", op), gp.setTopBarBottom(0), document.documentElement.style.removeProperty(so)
          }
        }), [zp, Dp, Bp, gp]), "round" !== op.wire[0]) return null;
      const [, Ip, lp, bp, , qp] = op.wire, Up = lp / bp * 100;
      return (0, Np.jsxs)("div", {
        ref: Op,
        className: jp()("FortsTopBar", `You-${Ip}`, `Phase-${qp}`),
        style: null === Dp ? void 0 : {
          top: Dp
        },
        children: [(0, Np.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Np.jsx)(po, {
            className: "FortsCrestIcon"
          }), (0, Np.jsx)("span", {
            children: Tp("snowballFortsHud:ice")
          }), "Ice" === Ip && (0, Np.jsx)("em", {
            children: Tp("snowballFortsHud:you")
          })]
        }), (0, Np.jsx)(Mo, {
          team: "Ice",
          rows: lp,
          leading: 2 * lp > bp,
          move: op.move
        }), (0, Np.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Np.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${Up}%`
            }
          }), (0, Np.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${Up}%`
            }
          }, lp)]
        }), (0, Np.jsx)(Mo, {
          team: "Snow",
          rows: bp - lp,
          leading: 2 * lp < bp,
          move: op.move
        }), (0, Np.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Np.jsx)(oo, {
            className: "FortsCrestIcon"
          }), (0, Np.jsx)("span", {
            children: Tp("snowballFortsHud:snow")
          }), "Snow" === Ip && (0, Np.jsx)("em", {
            children: Tp("snowballFortsHud:you")
          })]
        }), (0, Np.jsx)(no, {
          round: op
        }), (0, Np.jsx)(io, {
          shown: Zp,
          team: Ip
        })]
      })
    }));

    function Mo(pp) {
      var op, gp;
      let {
        team: Zp,
        rows: Tp,
        leading: zp,
        move: Op
      } = pp;
      const Dp = (null === Op || void 0 === Op ? void 0 : Op.gainer) === Zp ? Op : null,
        [Bp, Ip] = (0, ap.useState)(null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.key) && void 0 !== op ? op : 0),
        lp = null !== Dp && Dp.key !== Bp;
      return (0, Np.jsxs)("div", {
        className: jp()("FortsRowsHeld", Zp, {
          Leading: zp
        }),
        children: [(0, Np.jsx)("b", {
          className: jp()({
            Gained: lp
          }),
          children: Tp
        }, `rows${null!==(gp=null===Dp||void 0===Dp?void 0:Dp.key)&&void 0!==gp?gp:0}`), lp && (0, Np.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            Ip(Dp.key)
          },
          children: ["+", Dp.rows]
        }, `gain${Dp.key}`)]
      })
    }

    function no(pp) {
      let {
        round: op
      } = pp;
      const {
        t: gp
      } = (0, Cp.D)(), Zp = Math.max(0, Math.ceil((0, dp.e)(op.endsAt)));
      if ("round" !== op.wire[0]) return null;
      const Tp = op.wire[5],
        zp = "starting" === Tp ? Math.ceil(op.wire[4] / 1e3) : Zp,
        Op = "starting" !== Tp && Zp <= 10;
      return (0, Np.jsxs)("div", {
        className: jp()("FortsClock", {
          Urgent: Op
        }),
        children: ["blizzard" === Tp && (0, Np.jsx)("span", {
          className: "FortsClockTag",
          children: gp("snowballFortsHud:blizzard")
        }), "suddenDeath" === Tp && (0, Np.jsx)("span", {
          className: "FortsClockTag",
          children: gp("snowballFortsHud:suddenDeath")
        }), (0, Np.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(zp / 60), ":", String(zp % 60).padStart(2, "0")]
        }, Op ? zp : "time")]
      })
    }
    const Xo = (0, ap.memo)((function(pp) {
      let {
        reticle: op
      } = pp;
      return (0, Np.jsxs)("div", {
        className: "FortsReticle",
        ref: op.bindElement,
        children: [(0, Np.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Np.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Np.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Jo
            }
          }), (0, Np.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Np.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Np.jsx)(po, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function mo(pp) {
      let {
        self: op,
        frozenByName: gp,
        markers: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Cp.D)(), zp = (0, dp.e)(op.frozenEndsAt), Op = 0 !== op.frozenEndsAt && zp > 0, Dp = (0, dp.e)(op.protectedEndsAt) > 0 && 0 !== op.protectedEndsAt;
      return (0, rp.d)("FortsStateFrozen", Op), Op ? (0, Np.jsxs)("div", {
        className: jp()("FortsFrozen", {
          Thawing: op.thawing
        }),
        children: [(0, Np.jsx)("div", {
          className: "FortsFrost"
        }), (0, Np.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Np.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Np.jsx)(po, {
              className: "FortsFrozenIcon"
            }), Tp("snowballFortsHud:frozen")]
          }), gp && (0, Np.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Np.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: Zp.bindArrow,
              children: "\u25b2"
            }), Tp("snowballFortsHud:frozenBy", {
              name: Kp(gp)
            })]
          }), (0, Np.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Np.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Np.jsx)("i", {
                style: {
                  animationDuration: `${op.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*zp-op.frozenMs)}ms`
                }
              }, op.frozenEndsAt)
            }), (0, Np.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(zp)
            })]
          }), (0, Np.jsx)("div", {
            className: "FortsFrozenHint",
            children: op.thawing ? Tp("snowballFortsHud:thawing") : Tp("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Dp ? (0, Np.jsx)("div", {
        className: "FortsSafe",
        children: Tp("snowballFortsHud:safe")
      }) : null
    }
    const Wo = (0, ap.memo)((function(pp) {
      let {
        wire: op,
        markers: gp
      } = pp;
      const {
        t: Zp
      } = (0, Cp.D)();
      return (0, Np.jsxs)("div", {
        ref: gp.bindRoot,
        className: "FortsMarkers",
        children: [(0, Np.jsxs)("div", {
          ref: gp.bindThawBar,
          className: "FortsThawBar",
          children: [(0, Np.jsx)("span", {
            children: Zp("snowballFortsHud:thawingFriend")
          }), (0, Np.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, Np.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, Np.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, Np.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: op.map(((pp, op) => {
            let [Zp] = pp;
            return "frozenFriend" === Zp ? (0, Np.jsxs)("g", {
              ref: gp.bindRing(op),
              children: [(0, Np.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, Np.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${Zp}${op}`) : null
          }))
        }), op.map(((pp, op) => {
          let [Tp, , , , , , zp] = pp;
          return "crate" === Tp ? (0, Np.jsx)(yo, {
            ref: gp.bindMarker(op),
            item: null !== zp && void 0 !== zp ? zp : ""
          }, `${Tp}${op}`) : "present" === Tp ? (0, Np.jsxs)("div", {
            ref: gp.bindMarker(op),
            className: "FortsMarker Kind-present",
            children: [(0, Np.jsx)(go, {
              className: "FortsMarkerIcon"
            }), (0, Np.jsx)("span", {
              children: Zp("snowballFortsHud:grab")
            })]
          }, `${Tp}${op}`) : (0, Np.jsxs)("div", {
            ref: gp.bindMarker(op),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, Np.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, Np.jsx)(po, {
                className: "FortsMarkerIcon"
              }), (0, Np.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, Np.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, Np.jsx)("span", {
              className: "FortsThawOut",
              children: Zp("snowballFortsHud:thaw")
            }), (0, Np.jsx)("span", {
              className: "FortsThawBlocked",
              children: Zp("snowballFortsHud:thawBlocked")
            }), (0, Np.jsxs)("span", {
              className: "FortsThawIn",
              children: [Zp("snowballFortsHud:thawStay"), " ", (0, Np.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${Tp}${op}`)
        }))]
      })
    }));

    function co(pp) {
      let {
        toast: op,
        className: gp
      } = pp;
      const {
        t: Zp
      } = (0, Cp.D)(), Tp = function(pp) {
        const [, op] = (0, ap.useState)(0);
        (0, ap.useEffect)((() => {
          if (!pp) return;
          const gp = [pp.until, pp.until + Rp].map((pp => window.setTimeout((() => {
            op((pp => pp + 1))
          }), Math.max(0, pp - performance.now()))));
          return () => {
            for (const pp of gp) window.clearTimeout(pp)
          }
        }), [pp]);
        const gp = performance.now();
        if (!pp || gp >= pp.until + Rp) return "hidden";
        return gp >= pp.until ? "leaving" : "shown"
      }(op);
      if ("hidden" === Tp || !op) return null;
      const [, zp, Op, , Dp] = op.wire, {
        title: Bp,
        detail: Ip
      } = function(pp, op) {
        switch (op[0]) {
          case "countdown":
            return {
              title: String(op[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: pp(hp[op[1]].title), detail: pp("snowballFortsHud:toastMomentSoon", {
                seconds: op[2]
              })
            };
          case "moment":
            return {
              title: pp(hp[op[1]].title), detail: pp(hp[op[1]].detail)
            };
          case "modifier": {
            const gp = Ep[op[1]];
            return {
              title: pp("snowballFortsHud:toastModifier", {
                name: pp(gp.name)
              }),
              detail: pp(gp.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: pp("streakLost" === op[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: pp("snowballFortsHud:toastStreakEnded", {
                by: Kp(op[1]),
                name: Kp(op[2]),
                rows: op[3]
              })
            };
          case "streakYou":
            return {
              title: pp("snowballFortsHud:toastStreakYou", {
                count: op[1]
              }), detail: pp("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: op[1] ? pp("snowballFortsHud:toastCrateFor", {
                team: pp(xp[op[1]])
              }) : pp("snowballFortsHud:toastCrateDrop"), detail: pp(op[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: pp("snowballFortsHud:toastAlreadyHaveItem", {
                item: pp(Qp[op[1]])
              }), detail: pp("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: pp(ep[op[0]], {
                item: pp(Qp[op[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: pp("snowballFortsHud:toastEnemyHasItem", {
                name: Kp(op[1]),
                item: pp(Qp[op[2]])
              }), detail: pp("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === op[1] ? pp("snowballFortsHud:toastMistletoeThawedOne") : pp("snowballFortsHud:toastMistletoeThawedMany", {
                count: op[1]
              }), detail: pp("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return op[2] ? {
              title: pp("snowballFortsHud:toastPresentForYou"),
              detail: pp("snowballFortsHud:toastPresentGrab", {
                rows: op[3]
              })
            } : {
              title: pp("snowballFortsHud:toastPresentFor", {
                team: pp(xp[op[1]])
              }),
              detail: pp("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: pp("snowballFortsHud:toastGotPresent"), detail: pp("snowballFortsHud:toastPresentMoves", {
                rows: op[1]
              })
            };
          case "almostThere":
            return {
              title: pp("snowballFortsHud:toastAlmostThere"), detail: pp("snowballFortsHud:toastPushInto", {
                team: pp(xp[op[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [gp, Zp] = fp[op[0]];
            return {
              title: pp(gp, {
                name: Kp(op[1])
              }),
              detail: pp(Zp)
            }
          }
          default: {
            const [gp, Zp] = tp[op[0]];
            return {
              title: pp(gp),
              detail: Zp ? pp(Zp) : ""
            }
          }
        }
      }(Zp, zp), lp = (0, Np.jsxs)("div", {
        className: jp()(gp, `Tone-${Op}`, {
          Leaving: "leaving" === Tp,
          HasIcon: !!Dp
        }),
        children: [(0, Np.jsx)(Io, {
          icon: Dp,
          className: `${gp}Badge`
        }), (0, Np.jsxs)("div", {
          className: `${gp}Text`,
          children: [(0, Np.jsx)("div", {
            className: `${gp}Title`,
            children: Bp
          }), Ip && (0, Np.jsx)("div", {
            className: `${gp}Detail`,
            children: Ip
          })]
        })]
      }, op.key);
      return "FortsPlate" === gp ? (0, Np.jsx)("div", {
        className: jp()("FortsPlateWrap", {
          Leaving: "leaving" === Tp
        }),
        children: lp
      }, op.key) : lp
    }
    var Go = gp(65455),
      wo = gp(65671);
    const Po = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class Ho {
      constructor(pp, op, gp) {
        this.api = pp, this.localPlayerId = op, this.store = gp, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = uo(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = pp => {
          this.bar = pp ? {
            root: pp,
            fill: pp.querySelector(".FortsThawBarFill"),
            seconds: pp.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = pp => {
          this.root = pp, this.shownSelfFrozen = !1
        }, this.bindArrow = pp => {
          this.arrow = pp, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.rV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = uo()
        }, window.addEventListener("resize", this.rV)
      }
      bindMarker(pp) {
        let op = this.refs.get(pp);
        return op || (op = op => {
          this.shownFlags.delete(pp), this.shownEdgeDeg.delete(pp), op ? this.markers.set(pp, {
            marker: op,
            meter: op.querySelector(".FortsThawMeterFill"),
            seconds: op.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(pp)
        }, this.refs.set(pp, op)), op
      }
      bindRing(pp) {
        let op = this.ringRefs.get(pp);
        return op || (op = op => {
          op ? this.rings.set(pp, {
            group: op,
            paths: [...op.querySelectorAll("path")]
          }) : this.rings.delete(pp)
        }, this.ringRefs.set(pp, op)), op
      }
      setTopBarBottom(pp) {
        this.topBarBottom = pp
      }
      refreshRootFont() {
        this.rootFontPx = uo()
      }
      frame(pp) {
        const op = (50 - pp.screenBandPct.y) / 100 * this.viewport.height,
          gp = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + op
          },
          Zp = this.api.checkValid(this.localPlayerId) ? this.api.kS(this.localPlayerId) : null,
          Tp = performance.now(),
          Op = this.store.self.frozenEndsAt > Tp;
        this.root && Op !== this.shownSelfFrozen && (this.shownSelfFrozen = Op, this.root.classList.toggle("SelfFrozen", Op)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((pp => {
          let [op] = pp;
          return "frozenFriend" === op
        })).length));
        let Dp = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const ap = (this.touch ? 3 : 2.5) * this.rootFontPx,
          Bp = this.store.markers.map(((pp, op) => op)).sort(((pp, op) => {
            var gp, Zp;
            return (null !== (gp = Po[this.store.markers[pp][0]]) && void 0 !== gp ? gp : 9) - (null !== (Zp = Po[this.store.markers[op][0]]) && void 0 !== Zp ? Zp : 9)
          }));
        for (const Ip of Bp) {
          const [op, Bp, lp, bp, jp, qp] = this.store.markers[Ip], Cp = this.markers.get(Ip);
          if (!Cp) continue;
          this.target[0] = Bp, this.target[1] = lp + 3.3, this.target[2] = bp;
          const ip = pp.projectWorldPosToViewport(this.target),
            Up = null !== ip && void 0 !== ip ? ip : pp.projectWorldPosToScreenPos(this.target),
            rp = (0, wo.b)({
              x: Up.x,
              y: Up.y,
              text: ip
            }, gp, this.viewport),
            dp = !ip || rp.x !== Up.x || rp.y !== Up.y;
          if (dp && this.touch && rp.y > 55 && (rp.x = Math.min(rp.x, 78)), dp) {
            this.spreadOnEdge(rp);
            const pp = Math.round(180 * Math.atan2((rp.y - 50) / 100 * this.viewport.height, (rp.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Ip) !== pp && (this.shownEdgeDeg.set(Ip, pp), Cp.marker.style.setProperty("--edgeDeg", 5 * pp + "deg"))
          }
          dp || this.spreadOnScreen(rp);
          const Vp = !dp && Math.hypot((rp.x - 50) / 100 * this.viewport.width, (rp.y - 50) / 100 * this.viewport.height) < ap;
          if (this.showFlags(Ip, Cp.marker, dp, Vp), (0, Go.c)(Cp.marker, Math.round(100 * rp.x) / 100, Math.round(100 * rp.y) / 100), "frozenFriend" === op) {
            const op = Zp && !Op ? Math.hypot(Zp[0] - Bp, Zp[2] - bp) : 1 / 0,
              gp = this.runThaw(Ip, Cp, op <= zp, jp, qp, Tp);
            op <= zp && (Dp = Math.max(Dp, gp)), this.drawRing(Ip, pp, Bp, lp, bp, op)
          }
        }
        this.showBar(Dp), this.turnArrow(pp.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.rV), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(pp, op, gp, Zp, Tp, zp) {
        let Dp = this.thaw.get(pp);
        Dp || (Dp = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(pp, Dp)), gp && !Dp.inRange && (Dp.enteredAt = zp);
        let ap = 0;
        var Bp;
        (Tp && (ap = Zp + (zp - this.store.markersAt) / Op * 100), gp && (ap = Math.max(ap, (zp - Dp.enteredAt) / Op * 100)), ap = gp || Tp ? Math.min(100, Math.max(ap, Dp.shownPct)) : 0, gp !== Dp.inRange && (Dp.inRange = gp, op.marker.classList.toggle("InRange", gp)), Math.round(ap) !== Math.round(Dp.shownPct)) && (null === (Bp = op.meter) || void 0 === Bp || Bp.style.setProperty("stroke-dashoffset", String(100 - Math.round(ap))));
        Dp.shownPct = ap;
        const Ip = Yo(ap);
        return op.seconds && Ip !== Dp.seconds && (Dp.seconds = Ip, op.seconds.textContent = Ip), ap
      }
      showFlags(pp, op, gp, Zp) {
        const Tp = (gp ? 1 : 0) | (Zp ? 2 : 0);
        this.shownFlags.get(pp) === Tp && this.shownMarkerEls.get(pp) === op || (this.shownFlags.set(pp, Tp), this.shownMarkerEls.set(pp, op), op.classList.toggle("AtEdge", gp), op.classList.toggle("NearCentre", Zp))
      }
      spreadOnScreen(pp) {
        const {
          width: op,
          height: gp
        } = this.viewport;
        for (let Zp = 0; Zp < 4; Zp++) {
          const Zp = this.screenPlaced.find((Zp => Math.hypot((Zp.x - pp.x) / 100 * op, (Zp.y - pp.y) / 100 * gp) < 52));
          if (!Zp) break;
          const Tp = pp.x >= Zp.x ? 1 : -1;
          pp.x = Math.max(2, Math.min(98, Zp.x + Tp * (60 / op) * 100))
        }
        this.screenPlaced.push({
          x: pp.x,
          y: pp.y
        })
      }
      spreadOnEdge(pp) {
        const {
          width: op,
          height: gp
        } = this.viewport, Zp = Math.abs(pp.x - 50) / 100 >= Math.abs(pp.y - 50) / 100 - .001 && (pp.x < 10 || pp.x > 90);
        for (let Tp = 0; Tp < 6; Tp++) {
          if (!this.edgePlaced.some((Zp => Math.hypot((Zp.x - pp.x) / 100 * op, (Zp.y - pp.y) / 100 * gp) < 48))) break;
          Zp ? pp.y = Math.min(90, pp.y + 48 / gp * 100) : pp.x = Math.min(90, pp.x + 48 / op * 100)
        }
        this.edgePlaced.push({
          x: pp.x,
          y: pp.y
        })
      }
      showBar(pp) {
        var op;
        if (!this.bar) return;
        const gp = Math.round(pp);
        if (gp === this.barShownPct) return;
        const Zp = gp >= 0;
        if (Zp !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Zp), this.barShownPct = gp, gp < 0) return;
        null === (op = this.bar.fill) || void 0 === op || op.style.setProperty("transform", `scaleX(${gp/100})`);
        const Tp = Yo(pp);
        this.bar.seconds && Tp !== this.barSeconds && (this.barSeconds = Tp, this.bar.seconds.textContent = Tp)
      }
      keepThawFor(pp) {
        pp !== this.shownCount && (this.shownCount = pp, this.thaw.clear())
      }
      drawRing(pp, op, gp, Zp, Tp, Op) {
        var Dp;
        const ap = this.rings.get(pp);
        if (!ap) return;
        const Bp = Op <= zp;
        ap.group.classList.contains("InRange") !== Bp && ap.group.classList.toggle("InRange", Bp);
        let Ip = "";
        if (Op <= 24) {
          let pp = !1;
          for (let Op = 0; Op <= 40; Op++) {
            const Dp = Op / 40 * Math.PI * 2;
            this.target[0] = gp + Math.cos(Dp) * zp, this.target[1] = Zp + .06, this.target[2] = Tp + Math.sin(Dp) * zp;
            const ap = op.projectWorldPosToViewport(this.target);
            ap ? (Ip += `${pp?"L":"M"}${ap.x.toFixed(2)} ${ap.y.toFixed(2)}`, pp = !0) : pp = !1
          }
        }
        if ((null === (Dp = ap.paths[0]) || void 0 === Dp ? void 0 : Dp.getAttribute("d")) !== Ip)
          for (const zp of ap.paths) zp.setAttribute("d", Ip)
      }
      turnArrow(pp) {
        const [op, gp, Zp] = this.store.frozenBy;
        if (!this.arrow || !op || !this.api.checkValid(this.localPlayerId)) return;
        const Tp = this.api.kS(this.localPlayerId),
          zp = Math.round(180 * (Math.atan2(gp - Tp[0], Zp - Tp[2]) - pp) / Math.PI);
        zp !== this.shownArrowDeg && (this.shownArrowDeg = zp, this.arrow.style.transform = `rotate(${zp}deg)`)
      }
    }
    const uo = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Yo = pp => `${Math.max(0,(100-pp)/100*1.5).toFixed(1)}s`;
    var xo = gp(44441),
      Qo = gp(38078);
    const Eo = "FortsHudActive";
    class ho {
      constructor(pp, op, gp) {
        this.api = pp, this.localPlayerId = op, this.store = gp, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = pp => {
          this.element = pp, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = pp => {
          let {
            duration: op
          } = pp;
          if (!(op >= 300) || !this.holdsLauncher()) return;
          const gp = performance.now();
          this.firedAt = gp, this.readyAt = gp + op, this.fireMs = op
        }, this.onTouchEnd = pp => {
          const op = pp.changedTouches[0];
          op && pp.target instanceof HTMLCanvasElement && (this.tap = {
            x: op.clientX,
            y: op.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(Eo), this.barToken = Vp.e.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const pp = this.element;
        if (!pp) return;
        const op = performance.now(),
          gp = this.store.self.frozenEndsAt > op,
          Zp = Math.max(0, this.readyAt - op),
          Tp = Math.round(48 * (1 - Math.min(1, Zp / this.fireMs))) / 48;
        Tp !== this.shownFill && (this.shownFill = Tp, pp.style.setProperty("--fortsReload", String(Tp)));
        const zp = 0 === Zp;
        zp !== this.shownReady && (zp && !1 === this.shownReady && !gp && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = zp, pp.classList.toggle("Ready", zp)), gp !== this.shownFrozen && (this.shownFrozen = gp, pp.classList.toggle("Frozen", gp));
        const Op = (0, Qo.c)();
        Op !== this.shownTapAim && (this.shownTapAim = Op, pp.classList.toggle("TapAim", Op)), zp || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const Dp = Op && this.tapPlaced && op < this.tapShownUntil;
        Dp !== this.shownTapVisible && (this.shownTapVisible = Dp, pp.classList.toggle("TapShown", Dp))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const pp = performance.now();
        if (!(this.store.self.frozenEndsAt > pp) && this.holdsLauncher()) {
          if ((0, Qo.c)()) {
            if (pp - this.tap.at > 150) return;
            this.placeAtTap()
          }
          pp >= this.readyAt - xo.e || pp - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const pp of this.timers.values()) window.clearTimeout(pp);
        Vp.e.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(Eo), this.element = null
      }
      holdsLauncher() {
        var pp;
        return "Snowball Launcher" === (null === (pp = this.api.xG(this.localPlayerId)) || void 0 === pp ? void 0 : pp.name)
      }
      placeAtTap() {
        const pp = this.element;
        pp && (this.tapPlaced = !0, pp.style.setProperty("--fortsTapX", `${this.tap.x}px`), pp.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(pp, op) {
        const gp = this.element;
        gp && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + op), gp.classList.remove(pp), gp.offsetWidth, gp.classList.add(pp), window.clearTimeout(this.timers.get(pp)), this.timers.set(pp, window.setTimeout((() => {
          gp.classList.remove(pp)
        }), op)))
      }
    }
    class to {
      constructor(pp) {
        this.api = pp, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(pp, op) {
        const gp = document.createElement("div");
        gp.className = "FortsSplat Froze", gp.hidden = !0;
        for (let Tp = 0; Tp < 8; Tp++) {
          const pp = document.createElement("i");
          pp.style.rotate = 45 * Tp + "deg", gp.append(pp)
        }
        const Zp = document.createElement("b");
        Zp.textContent = "FROZEN!", gp.append(Zp), this.root.append(gp), this.splats.push({
          element: gp,
          victimId: pp,
          feet: op,
          until: performance.now() + 800
        })
      }
      frame(pp) {
        if (0 === this.splats.length) return;
        const op = performance.now();
        this.splats = this.splats.filter((gp => {
          var Zp;
          if (op >= gp.until) return gp.element.remove(), !1;
          const Tp = null !== (Zp = this.api.getPositionView(gp.victimId)) && void 0 !== Zp ? Zp : gp.feet;
          this.target[0] = Tp[0], this.target[1] = Tp[1] + 1.1, this.target[2] = Tp[2];
          const zp = pp.projectWorldPosToViewport(this.target);
          return (0, Go.d)(gp.element, !zp), zp && (0, Go.c)(gp.element, zp.x, zp.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const eo = {
      ...lp.d,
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
    const fo = function(pp, op, gp, Zp) {
      let {
        localPlayerId: Tp
      } = Zp;
      const zp = new Yp;
      let Op = null,
        Dp = null,
        lp = null,
        bp = null,
        jp = null;
      return {
        onCreate: pp => {
          Op = new ho(pp, Tp, zp), Dp = new Ho(pp, Tp, zp), lp = new to(pp), bp = new Ip.b(pp, eo), jp = (0, Bp.Q)((0, ap.createElement)(Lo, {
            store: zp,
            reticle: Op,
            markers: Dp
          }))
        },
        onClose: () => {
          var pp, op, gp, Zp, Tp;
          null === (pp = jp) || void 0 === pp || pp(), null === (op = Op) || void 0 === op || op.dispose(), Op = null, null === (gp = Dp) || void 0 === gp || gp.dispose(), Dp = null, null === (Zp = lp) || void 0 === Zp || Zp.dispose(), lp = null, null === (Tp = bp) || void 0 === Tp || Tp.dispose(), bp = null, zp.dispose()
        },
        onAfterRender: (pp, op) => {
          var gp, Zp, Tp, ap;
          null === (gp = Op) || void 0 === gp || gp.frame(), null === (Zp = Dp) || void 0 === Zp || Zp.frame(op), null === (Tp = lp) || void 0 === Tp || Tp.frame(op), null === (ap = bp) || void 0 === ap || ap.onAfterRender(op.cameraPosition, function(pp) {
            const op = pp.round.wire;
            return "round" !== op[0] ? 0 : "blizzard" === op[5] || "suddenDeath" === op[5] ? 1 : .25
          }(zp))
        },
        onPlayerClick: pp => {
          var op;
          pp === Tp && (null === (op = Op) || void 0 === op || op.clicked())
        },
        onReceivedMessageFromServer: (pp, op) => {
          switch (pp) {
            case "fortsRound":
              zp.receiveRound(op);
              break;
            case "fortsSelf":
              zp.receiveSelf(op);
              break;
            case "fortsToast":
              zp.receiveToast(op);
              break;
            case "fortsIntro":
              zp.receiveIntro(op);
              break;
            case "fortsHit": {
              var gp, Zp;
              const [pp, Tp, zp, Dp] = op;
              null === (gp = Op) || void 0 === gp || gp.hit(), null === (Zp = lp) || void 0 === Zp || Zp.add(pp, [Tp, zp, Dp]);
              break
            }
            case "fortsFrozenBy":
              zp.receiveFrozenBy(op);
              break;
            case "fortsMarkers":
              zp.receiveMarkers(op);
              break;
            case "fortsBoard":
              zp.receiveBoard(op);
              break;
            case "fortsItem":
              zp.receiveItem(op);
              break;
            case "fortsRoundEnd":
              zp.receiveRoundEnd(op)
          }
        }
      }
    }
  },
  65375: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(2670),
      Tp = gp(65353),
      zp = gp(1620);

    function Op(pp) {
      let {
        status: op,
        cards: gp
      } = pp;
      const Op = (0, Zp.i)("localPlayerAlive");
      return (0, Tp.l)() ? null : (0, zp.jsxs)(zp.Fragment, {
        children: [op, Op && gp]
      })
    }
  },
  65379: (pp, op, gp) => {
    gp.d(op, {
      d: () => ip,
      g: () => rp,
      i: () => qp,
      k: () => Up
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1875),
      Dp = gp(1607),
      ap = gp(38592),
      Bp = gp(41516),
      Ip = gp(18),
      lp = gp(1521),
      bp = gp(1620);
    const jp = 10;

    function qp(pp) {
      let {
        waiting: op,
        waitingFor: gp,
        startsAt: Tp,
        lead: zp,
        children: Op
      } = pp;
      const [Bp, Ip] = (0, Zp.useState)(null), [lp, jp] = (0, Zp.useState)(null), {
        top: qp
      } = (0, ap.I)(Bp, lp);
      return (0, bp.jsx)("div", {
        ref: jp,
        className: "LobbyStatusContainer",
        style: null === qp ? void 0 : {
          top: qp
        },
        children: (0, bp.jsxs)("div", {
          ref: Ip,
          className: "LobbyStatus",
          children: [(0, bp.jsx)(Cp, {
            waiting: op,
            waitingFor: gp,
            startsAt: Tp,
            lead: zp
          }), void 0 !== Op && (0, bp.jsx)(Dp.b, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: Op
          })]
        })
      })
    }

    function Cp(pp) {
      let {
        waiting: op,
        waitingFor: gp,
        startsAt: Zp,
        lead: Tp
      } = pp;
      const {
        t: Op
      } = (0, lp.D)(), ap = (0, Bp.i)(op ? 0 : Zp);
      return (0, bp.jsxs)(Dp.b, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== Tp && (0, bp.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Tp
        }), op && (0, bp.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === gp ? Op("clientGameLobby:waiting") : Op(1 === gp ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: gp
          })
        }), !op && (0, bp.jsxs)(bp.Fragment, {
          children: [(0, bp.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Op("clientGameLobby:startingIn")
          }), (0, bp.jsx)("span", {
            className: zp()("LobbyCountdownTime", {
              Soon: ap < jp
            }),
            children: (0, Bp.d)(ap)
          })]
        })]
      })
    }

    function ip(pp) {
      let {
        count: op,
        cap: gp,
        mine: Zp,
        style: Tp,
        label: Op,
        className: Dp,
        title: ap
      } = pp;
      const {
        t: Bp
      } = (0, lp.D)();
      return (0, bp.jsxs)("span", {
        className: zp()("LobbyPad", Dp, {
          Mine: Zp,
          Full: op >= gp
        }),
        style: Tp,
        title: ap,
        children: [Op, (0, bp.jsx)("span", {
          className: "LobbyPadCount",
          children: Bp("clientGameLobby:teamCount", {
            count: op,
            cap: gp
          })
        })]
      })
    }

    function Up(pp) {
      let {
        onPad: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)(), {
        isTouchScreen: Zp
      } = (0, Ip.m)(["isTouchScreen"]);
      return (0, bp.jsx)("span", {
        className: "LobbyTeamHint",
        children: gp(Zp ? "clientGameLobby:teamHintTouch" : op ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function rp(pp) {
      let {
        count: op,
        max: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)();
      return (0, bp.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, bp.jsx)(Op.e, {
          name: "user-group"
        }), Zp("clientGameLobby:players", {
          count: op,
          max: gp
        })]
      })
    }
  },
  65353: (pp, op, gp) => {
    gp.d(op, {
      c: () => bp,
      e: () => ip,
      g: () => Cp,
      j: () => jp,
      l: () => qp,
      n: () => lp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(2670),
      Dp = gp(4191),
      ap = gp(1607),
      Bp = gp(1591),
      Ip = gp(1620);

    function lp() {
      const pp = (0, Op.i)("hiddenPlayerNames");
      return (0, Zp.useCallback)((op => "" === op ? "" : (0, Bp.d)(op, pp)), [pp])
    }

    function bp(pp) {
      var op;
      let {
        playerId: gp
      } = pp;
      const Zp = null === (op = (0, Op.i)("players").byId[gp]) || void 0 === op ? void 0 : op.cosmetics;
      return (0, Ip.jsx)(Dp.d, {
        cosmetics: null !== Zp && void 0 !== Zp ? Zp : {}
      })
    }

    function jp() {
      return (0, Op.h)("players", (pp => pp.localId))
    }

    function qp() {
      return (0, Op.h)("connectedGame", (pp => pp.replay))
    }

    function Cp(pp) {
      let {
        icon: op,
        value: gp,
        label: Zp,
        gold: Tp = !1,
        surface: Op
      } = pp;
      return (0, Ip.jsxs)(ap.b, {
        level: 2,
        surface: Op,
        className: "MatchStat",
        children: [(0, Ip.jsxs)("b", {
          className: zp()("FullyFancyText", {
            Gold: Tp
          }),
          children: [op, gp]
        }), (0, Ip.jsx)("span", {
          className: "SmallTextBold",
          children: Zp
        })]
      })
    }

    function ip(pp) {
      let {
        children: op
      } = pp;
      return (0, Ip.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: op
      })
    }
  },
  65455: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => zp
    });
    const Zp = new WeakMap;

    function Tp(pp) {
      let op = Zp.get(pp);
      return op || (op = {
        hidden: pp.hidden,
        x: NaN,
        y: NaN
      }, Zp.set(pp, op)), op
    }

    function zp(pp, op) {
      const gp = Tp(pp);
      gp.hidden !== op && (gp.hidden = op, pp.hidden = op)
    }

    function Op(pp, op, gp) {
      const Zp = Tp(pp);
      Zp.x === op && Zp.y === gp || (Zp.x = op, Zp.y = gp, pp.style.translate = `${op}vw ${gp}vh`)
    }
  },
  44441: (pp, op, gp) => {
    function Zp(pp) {
      return void 0 !== pp && null !== pp && pp > 0 ? pp : void 0
    }

    function Tp(pp, op) {
      var gp, Tp;
      const zp = pp.msPerRound,
        Op = Zp(op.fireRate),
        Dp = void 0 === Op ? void 0 : 60 / Op * 1e3,
        ap = null !== Dp && void 0 !== Dp ? Dp : zp,
        Bp = Zp(op.fireRateWithHeldTouch),
        Ip = void 0 === Bp ? ap : 60 / Bp * 1e3,
        lp = Zp(op.cadenceMs),
        bp = null !== (gp = null !== (Tp = null !== lp && void 0 !== lp ? lp : Dp) && void 0 !== Tp ? Tp : pp.cadenceMs) && void 0 !== gp ? gp : zp,
        jp = void 0 !== (qp = op.equipDelay) && null !== qp && qp >= 0 ? qp : void 0;
      var qp;
      const Cp = op => null !== jp && void 0 !== jp ? jp : op || void 0 !== lp ? void 0 : pp.equipDelay;
      return {
        mouseMs: ap,
        touchMs: Ip,
        cadenceMs: bp,
        mouseEquipDelay: Cp(void 0 !== Op),
        touchEquipDelay: Cp(void 0 !== Op || void 0 !== Bp)
      }
    }

    function zp(pp, op) {
      return op ? pp.touchMs : pp.mouseMs
    }
    gp.d(op, {
      e: () => ap,
      g: () => Dp,
      h: () => Bp,
      l: () => Op,
      n: () => Ip,
      r: () => lp,
      s: () => zp,
      t: () => Tp
    });
    const Op = 1e3 / gp(937).e.clientTicksPerSecond / 2,
      Dp = 70,
      ap = 50,
      Bp = 1.2;
    class Ip {
      constructor(pp) {
        this.catchUpMs = pp, this.next = 0, this.restart = !0
      }
      arm(pp) {
        this.next = pp, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(pp) {
        return function(pp, op) {
          return op > pp - Op
        }(this.next, pp)
      }
      fired(pp, op, gp) {
        const Zp = this.restart ? pp : function(pp, op, gp, Zp, Tp) {
          return !Tp || op - pp > Math.max(gp, Zp) ? Math.max(pp, op) : Math.max(pp, op - (Zp - Op))
        }(this.next, pp, op, this.catchUpMs, gp);
        return this.follow(Zp, op), Zp
      }
      follow(pp, op) {
        this.next = pp + op, this.restart = !1
      }
    }

    function lp(pp, op, gp) {
      const Zp = gp - .9 * pp.cadenceMs,
        Tp = op ? pp.touchEquipDelay : pp.mouseEquipDelay;
      return {
        firstShotDue: void 0 === Tp ? Zp + zp(pp, op) + Op : gp + Math.max(Tp, Op),
        soundLastRoundFired: Zp
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);