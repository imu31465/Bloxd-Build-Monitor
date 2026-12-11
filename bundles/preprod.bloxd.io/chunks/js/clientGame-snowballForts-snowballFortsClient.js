export const id = 35;
export const ids = [35];
export const modules = {
  64514: (xx, Ex, Hx) => {
    function Kx(xx, Ex, Hx) {
      var Kx;
      const {
        width: rx,
        height: vx
      } = Hx, Bx = null !== (Kx = xx.text) && void 0 !== Kx ? Kx : xx, ox = (Bx.x / 100 - .5) * rx, fx = (Bx.y / 100 - .5) * vx, cx = rx / 2 - Ex.x;
      if (null !== xx.text && Math.abs(ox) <= cx && fx >= Ex.top - vx / 2 && fx <= vx / 2 - Ex.bottom) return {
        x: Bx.x,
        y: Bx.y
      };
      const Tx = Math.min(0 === ox ? 1 / 0 : cx / Math.abs(ox), fx > 0 ? (vx / 2 - Ex.bottom) / fx : fx < 0 ? (Ex.top - vx / 2) / fx : 1 / 0);
      return !Number.isFinite(Tx) || Tx < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + ox * Tx / rx * 100,
        y: 50 + fx * Tx / vx * 100
      }
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  },
  64211: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx
    });
    const Kx = 1e3;

    function rx(xx, Ex) {
      const Hx = performance.now() + xx;
      return 0 !== Ex && Math.abs(Hx - Ex) < Kx ? Ex : Hx
    }
  },
  64844: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => WE
    });
    let Kx = function(xx) {
      return xx[xx.Info = 0] = "Info", xx[xx.Own = 1] = "Own", xx[xx.Present = 2] = "Present", xx[xx.Urgent = 3] = "Urgent", xx
    }({});
    const rx = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      vx = 2.5,
      Bx = 1500,
      ox = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var fx = Hx(76),
      cx = Hx(4058),
      Tx = Hx(64599),
      px = Hx(64604),
      hx = Hx(1311),
      Px = Hx.n(hx),
      Zx = Hx(40687),
      jx = Hx(1391),
      Yx = Hx(37679),
      Sx = Hx(1766);

    function dx(xx, Ex) {
      (0, fx.useLayoutEffect)((() => {
        if (!Ex) return;
        const Hx = document.documentElement.classList;
        return Hx.add(xx), () => {
          Hx.remove(xx)
        }
      }), [xx, Ex])
    }
    var Gx = Hx(40722),
      ux = Hx(30),
      ax = Hx(42),
      Rx = Hx(64211);
    const tx = 180,
      Ax = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function bx(xx, Ex, Hx) {
      const [, , ...Kx] = xx;
      return [Ex, Hx, ...Kx]
    }

    function Qx(xx, Ex, Hx) {
      const Kx = JSON.stringify(Ex.wire[1]),
        rx = xx.waiting.filter((xx => JSON.stringify(xx.wire[1]) !== Kx)),
        vx = Ex.wire[5],
        Bx = rx.findIndex((xx => xx.wire[5] < vx)),
        ox = -1 === Bx ? [...rx, Ex] : [...rx.slice(0, Bx), Ex, ...rx.slice(Bx)];
      if (ox.length > 4) {
        const xx = ox[ox.length - 1].wire[5];
        ox.splice(ox.findIndex((Ex => Ex.wire[5] === xx)), 1)
      }
      const {
        plate: fx
      } = xx, cx = null !== fx && fx.until > Hx ? {
        ...fx,
        until: Math.max(Hx, Math.min(fx.until, xx.plateShownAt + 1800))
      } : fx;
      return {
        ...xx,
        plate: cx,
        waiting: ox
      }
    }

    function nx(xx, Ex) {
      let Hx = xx;
      if (Hx.big && Ex >= Hx.big.until + tx && (Hx = {
          ...Hx,
          big: null
        }), Hx.plate && Ex < Hx.plate.until + tx) return Hx;
      const Kx = Hx.waiting.filter((xx => Ex - xx.at < 8e3));
      if (0 === Kx.length) return null === Hx.plate && 0 === Hx.waiting.length ? Hx : {
        ...Hx,
        plate: null,
        waiting: []
      };
      const [rx, ...vx] = Kx, Bx = vx.length > 0 ? Math.min(rx.wire[3], 1800) : rx.wire[3];
      return {
        ...Hx,
        plate: {
          ...rx,
          until: Ex + Bx
        },
        plateShownAt: Ex,
        waiting: vx
      }
    }
    const wx = "fortsRoundChanged",
      Dx = "fortsSelfChanged",
      Fx = "fortsToastChanged",
      Xx = "fortsMarkersChanged",
      qx = "fortsRoundEndChanged",
      gx = "fortsFrozenByChanged",
      Vx = "fortsItemChanged",
      Ix = "fortsBoardChanged",
      lx = "fortsIntroChanged",
      yx = ["", !1, 0, 0, [], null],
      Ux = "snowballFortsHintsSeen";

    function kx() {
      var xx;
      return null !== (xx = ax.j.getItem(Ux)) && void 0 !== xx ? xx : []
    }

    function Mx(xx) {
      var Ex;
      const Hx = xx[1][0];
      return null !== (Ex = rx.find((xx => xx === Hx))) && void 0 !== Ex ? Ex : null
    }
    class Jx {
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
        }, this.toasts = Ax, this.intro = {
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
          wire: yx,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(xx) {
        const Ex = "round" === xx[0] && "starting" !== xx[5] ? (0, Rx.b)(xx[4], this.round.endsAt) : 0;
        this.round = {
          wire: xx,
          endsAt: Ex,
          move: this.lineMove(xx)
        }, "round" === xx[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === xx[0] && this.receiveBoard(yx), ux.l.ap(wx, this.round, !0)
      }
      lineMove(xx) {
        const Ex = this.round.wire;
        if ("round" !== xx[0] || "starting" === xx[5]) return null;
        if ("round" !== Ex[0] || "starting" === Ex[5] || Ex[2] === xx[2]) return this.round.move;
        const Hx = xx[2] - Ex[2],
          Kx = Hx > 0 ? "Ice" : "Snow",
          rx = Math.abs(Hx),
          vx = performance.now(),
          Bx = this.round.move,
          ox = (null === Bx || void 0 === Bx ? void 0 : Bx.gainer) === Kx && vx - this.moveAt < 100;
        return this.moveAt = vx, {
          gainer: Kx,
          rows: ox ? Bx.rows + rx : rx,
          key: ++this.moveKey
        }
      }
      receiveSelf(xx) {
        let [, , Ex, Hx, Kx] = xx;
        const rx = performance.now(),
          vx = this.self.frozenEndsAt > rx;
        this.self = {
          frozenEndsAt: Ex > 0 ? rx + Ex : 0,
          frozenMs: Ex > 0 ? vx ? this.self.frozenMs : Ex : 1,
          thawing: Hx,
          protectedEndsAt: Kx > 0 ? rx + Kx : 0
        }, ux.l.ap(Dx, this.self, !0)
      }
      receiveToast(xx) {
        const Ex = this.unseenOnly(xx);
        Ex && this.setToasts(function(xx, Ex, Hx, rx) {
          const vx = {
            wire: Ex,
            key: Hx,
            at: rx,
            until: rx + Ex[3]
          };
          if ("big" === Ex[0]) {
            if (Ex[5] === Kx.Urgent || rx - xx.lastBigAt >= 15e3) {
              const {
                big: Ex
              } = xx;
              return nx({
                ...null !== Ex && Ex.until - rx > Ex.wire[3] / 2 && Ex.wire[5] !== Kx.Urgent ? Qx(xx, {
                  ...Ex,
                  at: rx,
                  wire: bx(Ex.wire, "plate", Ex.wire[1])
                }, rx) : xx,
                big: vx,
                lastBigAt: rx
              }, rx)
            }
            return nx(Qx(xx, {
              ...vx,
              wire: bx(Ex, "plate", Ex[1])
            }, rx), rx)
          }
          return nx(Qx(xx, vx, rx), rx)
        }(this.toasts, Ex, ++this.toastKey, performance.now()))
      }
      receiveIntro(xx) {
        let [Ex, Hx, Kx, rx] = xx;
        this.intro = {
          map: Ex,
          isNew: Hx,
          modifier: Kx,
          key: this.intro.key + 1,
          until: performance.now() + rx
        }, ux.l.ap(lx, this.intro, !0)
      }
      receiveMarkers(xx) {
        this.markers = xx, this.markersAt = performance.now(), ux.l.ap(Xx, this.markers, !0)
      }
      receiveRoundEnd(xx) {
        const Ex = "roundEnd" === xx[0] ? performance.now() + xx[6] : 0;
        this.roundEnd = {
          wire: xx,
          key: this.roundEnd.key + 1,
          closesAt: Ex
        }, ux.l.ap(qx, this.roundEnd, !0)
      }
      receiveItem(xx) {
        let [Ex, Hx, Kx, rx] = xx;
        this.item = {
          item: Ex,
          charges: Hx,
          endsAt: performance.now() + Kx,
          ms: Math.max(1, rx)
        }, ux.l.ap(Vx, this.item, !0)
      }
      receiveBoard(xx) {
        this.board = {
          wire: xx,
          startsAt: (0, Rx.b)(xx[2], this.board.startsAt)
        }, ux.l.ap(Ix, this.board, !0)
      }
      receiveFrozenBy(xx) {
        this.frozenBy = xx, ux.l.ap(gx, this.frozenBy, !0)
      }
      unseenOnly(xx) {
        const Ex = Mx(xx);
        return Ex && kx().includes(Ex) ? "warmGot" === Ex ? bx(xx, xx[0], ["warmReady"]) : null : xx
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(xx) {
        var Ex;
        window.clearTimeout(this.toastTimer);
        const {
          plate: Hx
        } = xx;
        Hx && Hx.key !== (null === (Ex = this.toasts.plate) || void 0 === Ex ? void 0 : Ex.key) && function(xx) {
          const Ex = Mx(xx),
            Hx = kx();
          Ex && !Hx.includes(Ex) && ax.j.setItem(Ux, [...Hx, Ex])
        }(Hx.wire), xx !== this.toasts && (this.toasts = xx, ux.l.ap(Fx, this.toasts, !0));
        const Kx = function(xx) {
          const Ex = [xx.big, xx.plate].filter((xx => null !== xx)).map((xx => xx.until + tx));
          return Ex.length > 0 ? Math.min(...Ex) : null
        }(xx);
        null !== Kx && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(nx(this.toasts, performance.now()))
        }), Math.max(0, Kx - performance.now())))
      }
    }
    const ex = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      mx = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Lx = {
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
      Ox = {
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
      Wx = {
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
      ix = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      zx = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Nx(xx) {
      return xx.length > 12 ? `${xx.slice(0,12)}\u2026` : xx
    }
    var Cx = Hx(1482);

    function sx(xx) {
      let {
        className: Ex
      } = xx;
      return (0, Cx.jsx)("svg", {
        className: Ex,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Cx.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((xx => (0, Cx.jsxs)("g", {
            transform: `rotate(${xx})`,
            children: [(0, Cx.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Cx.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Cx.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, xx)))
        })
      })
    }

    function xE(xx) {
      let {
        className: Ex
      } = xx;
      return (0, Cx.jsxs)("svg", {
        className: Ex,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Cx.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Cx.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Cx.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Cx.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Cx.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Cx.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Cx.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function EE(xx) {
      let {
        className: Ex
      } = xx;
      return (0, Cx.jsxs)("svg", {
        className: Ex,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Cx.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Cx.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Cx.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Cx.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function HE(xx) {
      let {
        className: Ex
      } = xx;
      return (0, Cx.jsx)("svg", {
        className: Ex,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Cx.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const KE = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      rE = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      vE = (0, fx.memo)((function(xx) {
        let {
          store: Ex
        } = xx;
        const {
          t: Hx
        } = (0, jx.J)(), Kx = (0, Sx.j)(qx, Ex.roundEnd), rx = Math.max(0, Math.ceil((0, Gx.f)(Kx.closesAt))), {
          wire: vx
        } = Kx, Bx = "roundEnd" === vx[0];
        if (dx("FortsStateRoundOver", Bx), !Bx) return null;
        const [, ox, fx, cx, Tx, px, , hx, Zx, Yx] = vx, ux = function(xx, Ex) {
          let [, , Hx, Kx, rx, , , , , , vx] = Ex;
          if (!Hx) return "suddenDeathTime" === vx ? xx("snowballFortsHud:decidedLevel") : "";
          const Bx = xx(ex[Hx]),
            ox = xx(ex["Ice" === Hx ? "Snow" : "Ice"]),
            fx = "Ice" === Hx ? Kx : rx - Kx;
          switch (vx) {
            case "fort":
              return xx("snowballFortsHud:decidedFort", {
                team: Bx,
                loser: ox
              });
            case "ground":
              return xx("snowballFortsHud:decidedGround", {
                team: Bx,
                won: fx,
                lost: rx - fx
              });
            case "suddenDeath":
              return xx("snowballFortsHud:decidedSuddenDeath", {
                team: Bx
              });
            case "suddenDeathTime":
              return xx("snowballFortsHud:decidedSuddenDeathTime", {
                team: Bx
              });
            case "teamLeft":
              return xx("snowballFortsHud:decidedTeamLeft", {
                team: Bx,
                loser: ox
              });
            default:
              return xx("snowballFortsHud:teamWins", {
                team: Bx
              })
          }
        }(Hx, vx);
        return (0, Cx.jsxs)("div", {
          className: Px()("FortsRoundEnd", `Result-${ox}`, fx && `Winner-${fx}`),
          children: [(0, Cx.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, Cx.jsx)("div", {
              className: "FortsRibbon",
              children: (0, Cx.jsx)("span", {
                children: Hx(KE[ox])
              })
            })
          }), ux && (0, Cx.jsx)("div", {
            className: "FortsRoundEndSub",
            children: ux
          }), (0, Cx.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, Cx.jsx)(sx, {
              className: "FortsRoundEndCrest Ice"
            }), (0, Cx.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, Cx.jsx)("i", {
                style: {
                  width: cx / Tx * 100 + "%"
                }
              }), (0, Cx.jsx)("b", {
                style: {
                  left: cx / Tx * 100 + "%"
                }
              })]
            }), (0, Cx.jsx)(xE, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, Cx.jsx)("div", {
            className: "FortsRoundEndYou",
            children: Hx("snowballFortsHud:youStats", {
              freezes: Zx,
              thaws: Yx
            })
          }), px.length > 0 && (0, Cx.jsx)("div", {
            className: "FortsAwards",
            children: px.map((xx => {
              let [Ex, Kx, rx, vx] = xx;
              return (0, Cx.jsxs)("div", {
                className: Px()("FortsAward", `Team-${vx}`),
                children: [(0, Cx.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: Hx(rE[Ex].title)
                }), (0, Cx.jsx)("div", {
                  className: Px()("FortsAwardName", {
                    Long: Kx.length > 14
                  }),
                  children: Kx
                }), (0, Cx.jsx)("div", {
                  className: "FortsAwardValue",
                  children: Hx(rE[Ex].count, {
                    count: rx
                  })
                })]
              }, Ex)
            }))
          }), (0, Cx.jsxs)("div", {
            className: "FortsNextRound",
            children: [Hx("snowballFortsHud:toLobby", {
              seconds: rx
            }), hx && (0, Cx.jsx)("b", {
              children: Hx("snowballFortsHud:nextMap", {
                map: hx
              })
            })]
          })]
        }, Kx.key)
      }));
    var BE = Hx(25),
      oE = Hx(1722);
    const fE = {
      gift: {
        Icon: EE,
        fill: "Gold"
      },
      crate: {
        Icon: function(xx) {
          let {
            className: Ex
          } = xx;
          return (0, Cx.jsxs)("svg", {
            className: Ex,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Cx.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Cx.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Cx.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Cx.jsx)("rect", {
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
        Icon: function(xx) {
          let {
            className: Ex
          } = xx;
          return (0, Cx.jsxs)("svg", {
            className: Ex,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Cx.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Cx.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Cx.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Cx.jsx)("path", {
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
        Icon: function(xx) {
          let {
            className: Ex
          } = xx;
          return (0, Cx.jsxs)("svg", {
            className: Ex,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Cx.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Cx.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Cx.jsx)("path", {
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
        Icon: function(xx) {
          let {
            className: Ex
          } = xx;
          return (0, Cx.jsxs)("svg", {
            className: Ex,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Cx.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Cx.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Cx.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Cx.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Cx.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Cx.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Cx.jsx)("circle", {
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
        Icon: function(xx) {
          let {
            className: Ex
          } = xx;
          return (0, Cx.jsxs)("svg", {
            className: Ex,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Cx.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Cx.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Cx.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Cx.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Cx.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Cx.jsx)("circle", {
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
        Icon: function(xx) {
          let {
            className: Ex
          } = xx;
          return (0, Cx.jsxs)("svg", {
            className: Ex,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Cx.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Cx.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: sx,
        fill: "Ice"
      },
      snowman: {
        Icon: xE,
        fill: "Ice"
      },
      star: {
        Icon: HE,
        fill: "Pine"
      },
      wall: {
        Icon: function(xx) {
          let {
            className: Ex
          } = xx;
          return (0, Cx.jsxs)("svg", {
            className: Ex,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Cx.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Cx.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function cE(xx) {
      let {
        icon: Ex,
        className: Hx
      } = xx;
      if (!Ex || !(Ex in fE)) return null;
      const {
        Icon: Kx,
        fill: rx
      } = fE[Ex];
      return (0, Cx.jsx)("div", {
        className: `FortsBadge Fill-${rx}${Hx?` ${Hx}`:""}`,
        children: (0, Cx.jsx)(Kx, {})
      })
    }
    const TE = "snowballFortsIntroShown";

    function pE(xx) {
      var Ex;
      const Hx = (0, Sx.j)(lx, xx.intro),
        [Kx, rx] = (0, fx.useState)(null);
      (0, fx.useEffect)((() => {
        var xx;
        const Ex = performance.now();
        if (Hx.until <= Ex) return;
        const Kx = null !== (xx = ax.j.getItem(TE)) && void 0 !== xx ? xx : 0;
        ax.j.setItem(TE, Kx + 1);
        const vx = Kx < 3;
        rx({
          view: Hx,
          card: vx,
          until: vx ? Ex + 11e3 : Hx.until,
          closableAt: Ex + 1e3
        })
      }), [Hx]);
      return {
        shown: function(xx) {
          const [, Ex] = (0, fx.useState)(0);
          return (0, fx.useEffect)((() => {
            const Hx = xx - performance.now();
            if (Hx <= 0) return;
            const Kx = window.setTimeout((() => {
              Ex((xx => xx + 1))
            }), Hx);
            return () => {
              window.clearTimeout(Kx)
            }
          }), [xx]), xx > performance.now()
        }(null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.until) && void 0 !== Ex ? Ex : 0) ? Kx : null,
        close: (0, fx.useCallback)((() => {
          rx(null)
        }), [])
      }
    }

    function hE(xx) {
      let {
        view: Ex
      } = xx;
      const {
        t: Hx
      } = (0, jx.J)();
      return (0, Cx.jsxs)(Cx.Fragment, {
        children: [Ex.map, Ex.isNew && (0, Cx.jsx)("span", {
          className: "FortsNewMap",
          children: Hx("clientGameLobby:new")
        }), Ex.modifier && `${Ex.map?" \xb7 ":""}${Hx(Lx[Ex.modifier].name)}`]
      })
    }

    function PE(xx) {
      var Ex, Hx;
      let {
        shown: Kx,
        team: rx,
        close: vx
      } = xx;
      const {
        t: Bx
      } = (0, jx.J)(), {
        isTouchScreen: ox
      } = (0, BE.j)(["isTouchScreen"]), cx = (0, oE.z)(), [Tx, px] = (0, fx.useState)(null), {
        top: hx
      } = (0, Yx.B)(Tx), Zx = null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.card) && void 0 !== Ex && Ex;
      dx("FortsStateIntro", Zx);
      const Sx = null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.closableAt) && void 0 !== Hx ? Hx : 0;
      if ((0, fx.useEffect)((() => {
          if (!Zx) return;
          const xx = () => {
            performance.now() >= Sx && vx()
          };
          return window.addEventListener("pointerdown", xx, !0), () => {
            window.removeEventListener("pointerdown", xx, !0)
          }
        }), [Zx, Sx, vx]), !Zx || !Kx) return null;
      const Gx = Boolean(Kx.view.map || Kx.view.modifier);
      return (0, Cx.jsxs)("div", {
        ref: px,
        className: Px()("FortsIntro", `Team-${rx}`),
        style: null === hx ? void 0 : {
          top: `max(${hx}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [Gx && (0, Cx.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, Cx.jsx)(hE, {
            view: Kx.view
          })
        }), (0, Cx.jsx)("div", {
          className: "FortsIntroLead",
          children: Bx("snowballFortsHud:youreOn")
        }), (0, Cx.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === rx ? (0, Cx.jsx)(sx, {
            className: "FortsIntroCrest"
          }) : (0, Cx.jsx)(xE, {
            className: "FortsIntroCrest"
          }), Bx(ex[rx])]
        }), (0, Cx.jsx)("div", {
          className: "FortsIntroGoal",
          children: Bx("snowballFortsHud:introGoal")
        }), (0, Cx.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Cx.jsx)(jE, {
            icon: "snowflake",
            text: Bx("snowballFortsHud:stepThrow")
          }), (0, Cx.jsx)(jE, {
            icon: "wall",
            text: Bx("snowballFortsHud:stepBuild")
          }), (0, Cx.jsx)(jE, {
            icon: "snowman",
            text: Bx("snowballFortsHud:stepThaw")
          })]
        }), !cx && (0, Cx.jsx)("div", {
          className: "FortsIntroClose",
          children: Bx(ox ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, Kx.view.key)
    }

    function ZE(xx) {
      let {
        shown: Ex,
        team: Hx
      } = xx;
      const {
        t: Kx
      } = (0, jx.J)();
      if (!Ex || Ex.card) return null;
      const rx = Boolean(Ex.view.map || Ex.view.modifier);
      return (0, Cx.jsxs)("div", {
        className: Px()("FortsTeamChip", `Team-${Hx}`),
        children: ["Ice" === Hx ? (0, Cx.jsx)(sx, {
          className: "FortsTeamChipCrest"
        }) : (0, Cx.jsx)(xE, {
          className: "FortsTeamChipCrest"
        }), (0, Cx.jsx)("b", {
          children: Kx(ex[Hx])
        }), rx && (0, Cx.jsx)("span", {
          children: (0, Cx.jsx)(hE, {
            view: Ex.view
          })
        })]
      }, Ex.view.key)
    }

    function jE(xx) {
      let {
        icon: Ex,
        text: Hx
      } = xx;
      return (0, Cx.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Cx.jsx)(cE, {
          icon: Ex,
          className: "FortsStepBadge"
        }), (0, Cx.jsx)("span", {
          children: Hx
        })]
      })
    }
    var YE = Hx(64214),
      SE = Hx(64216);

    function dE(xx) {
      let {
        store: Ex,
        roundOver: Hx
      } = xx;
      const {
        t: Kx
      } = (0, jx.J)(), {
        wire: rx,
        startsAt: vx
      } = (0, Sx.j)(Ix, Ex.board), [Bx, ox, , fx, , cx] = rx, Tx = fx > 0;
      return !Bx || Hx && !Tx ? null : (0, Cx.jsx)(YE.c, {
        status: (0, Cx.jsx)(SE.l, {
          waiting: Tx,
          waitingFor: fx,
          startsAt: vx,
          lead: (0, Cx.jsxs)(Cx.Fragment, {
            children: [Bx, ox && (0, Cx.jsx)("span", {
              className: "FortsNewMap",
              children: Kx("clientGameLobby:new")
            })]
          }),
          children: cx ? (0, Cx.jsx)(uE, {
            prize: cx
          }) : void 0
        }),
        cards: null
      })
    }

    function GE(xx) {
      let {
        store: Ex
      } = xx;
      const {
        t: Hx
      } = (0, jx.J)(), Kx = (0, Sx.j)(Ix, Ex.board).wire[4];
      return 0 === Kx.length ? null : (0, Cx.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, Cx.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Cx.jsx)(HE, {
            className: "FortsStarBoardIcon"
          }), Hx("snowballFortsHud:starBoard")]
        }), Kx.map(((xx, Ex) => {
          let [Hx, Kx] = xx;
          return (0, Cx.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Cx.jsx)("b", {
              children: Ex + 1
            }), (0, Cx.jsx)("span", {
              children: Hx
            }), (0, Cx.jsxs)("em", {
              children: ["\u2b50 ", Kx]
            })]
          }, Hx)
        })), (0, Cx.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Hx("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function uE(xx) {
      let {
        prize: [Ex, Hx]
      } = xx;
      const {
        t: Kx
      } = (0, jx.J)();
      return Ex >= Hx ? (0, Cx.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, Cx.jsx)(EE, {
          className: "FortsPrizeIcon"
        }), Kx("snowballFortsHud:prizeEarned")]
      }) : (0, Cx.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, Cx.jsx)(EE, {
          className: "FortsPrizeIcon"
        }), (0, Cx.jsx)("span", {
          children: Kx("snowballFortsHud:prizeGoal", {
            target: Hx
          })
        }), (0, Cx.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, Cx.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, Cx.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: Ex / Hx * 100 + "%"
              }
            })
          }), (0, Cx.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [Ex, "/", Hx]
          })]
        })]
      })
    }
    const aE = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function RE(xx) {
      let {
        store: Ex
      } = xx;
      const {
        t: Hx
      } = (0, jx.J)(), Kx = (0, Sx.j)(Vx, Ex.item), rx = (0, Gx.f)(Kx.endsAt);
      if (!Kx.item || rx <= 0) return null;
      const vx = ox[Kx.item];
      return (0, Cx.jsxs)("div", {
        className: Px()("FortsItemChip", `Item-${Kx.item}`),
        children: [(0, Cx.jsx)(cE, {
          icon: Kx.item,
          className: "FortsItemBadge"
        }), (0, Cx.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Cx.jsxs)("div", {
            className: "FortsItemName",
            children: [Hx(mx[Kx.item]), vx > 0 && (0, Cx.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: vx
              }, ((xx, Ex) => (0, Cx.jsx)("i", {
                className: Px()({
                  Spent: Ex >= Kx.charges
                })
              }, Ex)))
            })]
          }), (0, Cx.jsx)("div", {
            className: "FortsItemHint",
            children: Hx(aE[Kx.item])
          }), (0, Cx.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Cx.jsx)("i", {
              style: {
                animationDuration: `${Kx.ms}ms`,
                animationDelay: `${Math.round(1e3*rx-Kx.ms)}ms`
              }
            })
          })]
        })]
      }, `${Kx.item}${Kx.endsAt}`)
    }
    const tE = (0, fx.forwardRef)((function(xx, Ex) {
        let {
          item: Hx
        } = xx;
        const {
          t: Kx
        } = (0, jx.J)(), {
          Icon: rx,
          fill: vx
        } = fE[Hx && Hx in fE ? Hx : "crate"];
        return (0, Cx.jsxs)("div", {
          ref: Ex,
          className: "FortsMarker Kind-crate",
          children: [(0, Cx.jsx)("div", {
            className: `FortsCrateBadge Fill-${vx}`,
            children: (0, Cx.jsx)(rx, {
              className: "FortsMarkerIcon"
            })
          }), (0, Cx.jsx)("span", {
            children: Kx(Hx && Hx in mx ? mx[Hx] : "snowballFortsHud:grab")
          })]
        })
      })),
      AE = "--fortsTopBarBottom",
      bE = 2 * Math.PI * 15;

    function QE(xx) {
      let {
        store: Ex,
        reticle: Hx,
        markers: Kx
      } = xx;
      const rx = (0, Sx.j)(wx, Ex.round),
        vx = (0, Sx.j)(Dx, Ex.self),
        Bx = (0, Sx.j)(Fx, Ex.toasts),
        ox = (0, Sx.j)(Xx, Ex.markers),
        fx = (0, Sx.j)(gx, Ex.frozenBy),
        cx = "roundEnd" === (0, Sx.j)(qx, Ex.roundEnd).wire[0],
        Tx = "round" === rx.wire[0] ? rx.wire[1] : null,
        px = pE(Ex);
      return (0, Cx.jsxs)(Cx.Fragment, {
        children: [(0, Cx.jsx)(qE, {
          wire: ox,
          markers: Kx
        }), (0, Cx.jsx)(XE, {
          self: vx,
          frozenByName: fx[0],
          markers: Kx
        }), (0, Cx.jsx)(FE, {
          reticle: Hx
        }), Tx && (0, Cx.jsx)(PE, {
          shown: px.shown,
          team: Tx,
          close: px.close
        }), (0, Cx.jsx)(vE, {
          store: Ex
        }), (0, Cx.jsx)(gE, {
          toast: Bx.big,
          className: "FortsBig"
        }), !cx && (0, Cx.jsx)(nE, {
          round: rx,
          markers: Kx,
          intro: px.shown
        }), !Tx && (0, Cx.jsx)(dE, {
          store: Ex,
          roundOver: cx
        }), !Tx && !cx && (0, Cx.jsx)(GE, {
          store: Ex
        }), (0, Cx.jsxs)(Zx.g, {
          children: [(0, Cx.jsx)(RE, {
            store: Ex
          }), (0, Cx.jsx)(gE, {
            toast: Bx.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const nE = (0, fx.memo)((function(xx) {
      let {
        round: Ex,
        markers: Hx,
        intro: Kx
      } = xx;
      const {
        t: rx
      } = (0, jx.J)(), [vx, Bx] = (0, fx.useState)(null), {
        top: ox
      } = (0, Yx.B)(vx), cx = "round" === Ex.wire[0] ? Ex.wire[5] : null;
      if ((0, fx.useLayoutEffect)((() => {
          if (!vx) return;
          const xx = vx.querySelector(".FortsClock"),
            Ex = () => {
              var Ex, Kx;
              const rx = (null !== xx && void 0 !== xx ? xx : vx).getBoundingClientRect().bottom;
              Hx.setTopBarBottom(rx), Hx.refreshRootFont();
              const Bx = null !== (Ex = null === (Kx = vx.offsetParent) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Ex ? Ex : 0;
              document.documentElement.style.setProperty(AE, `${Math.ceil(rx-Bx)}px`)
            };
          Ex();
          const Kx = new ResizeObserver(Ex);
          return Kx.observe(vx), null === xx || void 0 === xx || xx.addEventListener("transitionend", Ex), xx && Kx.observe(xx), () => {
            Kx.disconnect(), null === xx || void 0 === xx || xx.removeEventListener("transitionend", Ex), Hx.setTopBarBottom(0), document.documentElement.style.removeProperty(AE)
          }
        }), [vx, ox, cx, Hx]), "round" !== Ex.wire[0]) return null;
      const [, Tx, px, hx, , Zx] = Ex.wire, Sx = px / hx * 100;
      return (0, Cx.jsxs)("div", {
        ref: Bx,
        className: Px()("FortsTopBar", `You-${Tx}`, `Phase-${Zx}`),
        style: null === ox ? void 0 : {
          top: ox
        },
        children: [(0, Cx.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Cx.jsx)(sx, {
            className: "FortsCrestIcon"
          }), (0, Cx.jsx)("span", {
            children: rx("snowballFortsHud:ice")
          }), "Ice" === Tx && (0, Cx.jsx)("em", {
            children: rx("snowballFortsHud:you")
          })]
        }), (0, Cx.jsx)(wE, {
          team: "Ice",
          rows: px,
          leading: 2 * px > hx,
          move: Ex.move
        }), (0, Cx.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Cx.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${Sx}%`
            }
          }), (0, Cx.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${Sx}%`
            }
          }, px)]
        }), (0, Cx.jsx)(wE, {
          team: "Snow",
          rows: hx - px,
          leading: 2 * px < hx,
          move: Ex.move
        }), (0, Cx.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Cx.jsx)(xE, {
            className: "FortsCrestIcon"
          }), (0, Cx.jsx)("span", {
            children: rx("snowballFortsHud:snow")
          }), "Snow" === Tx && (0, Cx.jsx)("em", {
            children: rx("snowballFortsHud:you")
          })]
        }), (0, Cx.jsx)(DE, {
          round: Ex
        }), (0, Cx.jsx)(ZE, {
          shown: Kx,
          team: Tx
        })]
      })
    }));

    function wE(xx) {
      var Ex, Hx;
      let {
        team: Kx,
        rows: rx,
        leading: vx,
        move: Bx
      } = xx;
      const ox = (null === Bx || void 0 === Bx ? void 0 : Bx.gainer) === Kx ? Bx : null,
        [cx, Tx] = (0, fx.useState)(null !== (Ex = null === ox || void 0 === ox ? void 0 : ox.key) && void 0 !== Ex ? Ex : 0),
        px = null !== ox && ox.key !== cx;
      return (0, Cx.jsxs)("div", {
        className: Px()("FortsRowsHeld", Kx, {
          Leading: vx
        }),
        children: [(0, Cx.jsx)("b", {
          className: Px()({
            Gained: px
          }),
          children: rx
        }, `rows${null!==(Hx=null===ox||void 0===ox?void 0:ox.key)&&void 0!==Hx?Hx:0}`), px && (0, Cx.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            Tx(ox.key)
          },
          children: ["+", ox.rows]
        }, `gain${ox.key}`)]
      })
    }

    function DE(xx) {
      let {
        round: Ex
      } = xx;
      const {
        t: Hx
      } = (0, jx.J)(), Kx = Math.max(0, Math.ceil((0, Gx.f)(Ex.endsAt)));
      if ("round" !== Ex.wire[0]) return null;
      const rx = Ex.wire[5],
        vx = "starting" === rx ? Math.ceil(Ex.wire[4] / 1e3) : Kx,
        Bx = "starting" !== rx && Kx <= 10;
      return (0, Cx.jsxs)("div", {
        className: Px()("FortsClock", {
          Urgent: Bx
        }),
        children: ["blizzard" === rx && (0, Cx.jsx)("span", {
          className: "FortsClockTag",
          children: Hx("snowballFortsHud:blizzard")
        }), "suddenDeath" === rx && (0, Cx.jsx)("span", {
          className: "FortsClockTag",
          children: Hx("snowballFortsHud:suddenDeath")
        }), (0, Cx.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(vx / 60), ":", String(vx % 60).padStart(2, "0")]
        }, Bx ? vx : "time")]
      })
    }
    const FE = (0, fx.memo)((function(xx) {
      let {
        reticle: Ex
      } = xx;
      return (0, Cx.jsxs)("div", {
        className: "FortsReticle",
        ref: Ex.bindElement,
        children: [(0, Cx.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Cx.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Cx.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: bE
            }
          }), (0, Cx.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Cx.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Cx.jsx)(sx, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function XE(xx) {
      let {
        self: Ex,
        frozenByName: Hx,
        markers: Kx
      } = xx;
      const {
        t: rx
      } = (0, jx.J)(), vx = (0, Gx.f)(Ex.frozenEndsAt), Bx = 0 !== Ex.frozenEndsAt && vx > 0, ox = (0, Gx.f)(Ex.protectedEndsAt) > 0 && 0 !== Ex.protectedEndsAt;
      return dx("FortsStateFrozen", Bx), Bx ? (0, Cx.jsxs)("div", {
        className: Px()("FortsFrozen", {
          Thawing: Ex.thawing
        }),
        children: [(0, Cx.jsx)("div", {
          className: "FortsFrost"
        }), (0, Cx.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Cx.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Cx.jsx)(sx, {
              className: "FortsFrozenIcon"
            }), rx("snowballFortsHud:frozen")]
          }), Hx && (0, Cx.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Cx.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: Kx.bindArrow,
              children: "\u25b2"
            }), rx("snowballFortsHud:frozenBy", {
              name: Nx(Hx)
            })]
          }), (0, Cx.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Cx.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Cx.jsx)("i", {
                style: {
                  animationDuration: `${Ex.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*vx-Ex.frozenMs)}ms`
                }
              }, Ex.frozenEndsAt)
            }), (0, Cx.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(vx)
            })]
          }), (0, Cx.jsx)("div", {
            className: "FortsFrozenHint",
            children: Ex.thawing ? rx("snowballFortsHud:thawing") : rx("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : ox ? (0, Cx.jsx)("div", {
        className: "FortsSafe",
        children: rx("snowballFortsHud:safe")
      }) : null
    }
    const qE = (0, fx.memo)((function(xx) {
      let {
        wire: Ex,
        markers: Hx
      } = xx;
      const {
        t: Kx
      } = (0, jx.J)();
      return (0, Cx.jsxs)("div", {
        ref: Hx.bindRoot,
        className: "FortsMarkers",
        children: [(0, Cx.jsxs)("div", {
          ref: Hx.bindThawBar,
          className: "FortsThawBar",
          children: [(0, Cx.jsx)("span", {
            children: Kx("snowballFortsHud:thawingFriend")
          }), (0, Cx.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, Cx.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, Cx.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, Cx.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: Ex.map(((xx, Ex) => {
            let [Kx] = xx;
            return "frozenFriend" === Kx ? (0, Cx.jsxs)("g", {
              ref: Hx.bindRing(Ex),
              children: [(0, Cx.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, Cx.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${Kx}${Ex}`) : null
          }))
        }), Ex.map(((xx, Ex) => {
          let [rx, , , , , , vx] = xx;
          return "crate" === rx ? (0, Cx.jsx)(tE, {
            ref: Hx.bindMarker(Ex),
            item: null !== vx && void 0 !== vx ? vx : ""
          }, `${rx}${Ex}`) : "present" === rx ? (0, Cx.jsxs)("div", {
            ref: Hx.bindMarker(Ex),
            className: "FortsMarker Kind-present",
            children: [(0, Cx.jsx)(EE, {
              className: "FortsMarkerIcon"
            }), (0, Cx.jsx)("span", {
              children: Kx("snowballFortsHud:grab")
            })]
          }, `${rx}${Ex}`) : (0, Cx.jsxs)("div", {
            ref: Hx.bindMarker(Ex),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, Cx.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, Cx.jsx)(sx, {
                className: "FortsMarkerIcon"
              }), (0, Cx.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, Cx.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, Cx.jsx)("span", {
              className: "FortsThawOut",
              children: Kx("snowballFortsHud:thaw")
            }), (0, Cx.jsx)("span", {
              className: "FortsThawBlocked",
              children: Kx("snowballFortsHud:thawBlocked")
            }), (0, Cx.jsxs)("span", {
              className: "FortsThawIn",
              children: [Kx("snowballFortsHud:thawStay"), " ", (0, Cx.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${rx}${Ex}`)
        }))]
      })
    }));

    function gE(xx) {
      let {
        toast: Ex,
        className: Hx
      } = xx;
      const {
        t: Kx
      } = (0, jx.J)(), rx = function(xx) {
        const [, Ex] = (0, fx.useState)(0);
        (0, fx.useEffect)((() => {
          if (!xx) return;
          const Hx = [xx.until, xx.until + tx].map((xx => window.setTimeout((() => {
            Ex((xx => xx + 1))
          }), Math.max(0, xx - performance.now()))));
          return () => {
            for (const xx of Hx) window.clearTimeout(xx)
          }
        }), [xx]);
        const Hx = performance.now();
        if (!xx || Hx >= xx.until + tx) return "hidden";
        return Hx >= xx.until ? "leaving" : "shown"
      }(Ex);
      if ("hidden" === rx || !Ex) return null;
      const [, vx, Bx, , ox] = Ex.wire, {
        title: cx,
        detail: Tx
      } = function(xx, Ex) {
        switch (Ex[0]) {
          case "countdown":
            return {
              title: String(Ex[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: xx(Ox[Ex[1]].title), detail: xx("snowballFortsHud:toastMomentSoon", {
                seconds: Ex[2]
              })
            };
          case "moment":
            return {
              title: xx(Ox[Ex[1]].title), detail: xx(Ox[Ex[1]].detail)
            };
          case "modifier": {
            const Hx = Lx[Ex[1]];
            return {
              title: xx("snowballFortsHud:toastModifier", {
                name: xx(Hx.name)
              }),
              detail: xx(Hx.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: xx("streakLost" === Ex[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: xx("snowballFortsHud:toastStreakEnded", {
                by: Nx(Ex[1]),
                name: Nx(Ex[2]),
                rows: Ex[3]
              })
            };
          case "streakYou":
            return {
              title: xx("snowballFortsHud:toastStreakYou", {
                count: Ex[1]
              }), detail: xx("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: Ex[1] ? xx("snowballFortsHud:toastCrateFor", {
                team: xx(ex[Ex[1]])
              }) : xx("snowballFortsHud:toastCrateDrop"), detail: xx(Ex[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: xx("snowballFortsHud:toastAlreadyHaveItem", {
                item: xx(mx[Ex[1]])
              }), detail: xx("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: xx(ix[Ex[0]], {
                item: xx(mx[Ex[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: xx("snowballFortsHud:toastEnemyHasItem", {
                name: Nx(Ex[1]),
                item: xx(mx[Ex[2]])
              }), detail: xx("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === Ex[1] ? xx("snowballFortsHud:toastMistletoeThawedOne") : xx("snowballFortsHud:toastMistletoeThawedMany", {
                count: Ex[1]
              }), detail: xx("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return Ex[2] ? {
              title: xx("snowballFortsHud:toastPresentForYou"),
              detail: xx("snowballFortsHud:toastPresentGrab", {
                rows: Ex[3]
              })
            } : {
              title: xx("snowballFortsHud:toastPresentFor", {
                team: xx(ex[Ex[1]])
              }),
              detail: xx("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: xx("snowballFortsHud:toastGotPresent"), detail: xx("snowballFortsHud:toastPresentMoves", {
                rows: Ex[1]
              })
            };
          case "almostThere":
            return {
              title: xx("snowballFortsHud:toastAlmostThere"), detail: xx("snowballFortsHud:toastPushInto", {
                team: xx(ex[Ex[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [Hx, Kx] = zx[Ex[0]];
            return {
              title: xx(Hx, {
                name: Nx(Ex[1])
              }),
              detail: xx(Kx)
            }
          }
          default: {
            const [Hx, Kx] = Wx[Ex[0]];
            return {
              title: xx(Hx),
              detail: Kx ? xx(Kx) : ""
            }
          }
        }
      }(Kx, vx), px = (0, Cx.jsxs)("div", {
        className: Px()(Hx, `Tone-${Bx}`, {
          Leaving: "leaving" === rx,
          HasIcon: !!ox
        }),
        children: [(0, Cx.jsx)(cE, {
          icon: ox,
          className: `${Hx}Badge`
        }), (0, Cx.jsxs)("div", {
          className: `${Hx}Text`,
          children: [(0, Cx.jsx)("div", {
            className: `${Hx}Title`,
            children: cx
          }), Tx && (0, Cx.jsx)("div", {
            className: `${Hx}Detail`,
            children: Tx
          })]
        })]
      }, Ex.key);
      return "FortsPlate" === Hx ? (0, Cx.jsx)("div", {
        className: Px()("FortsPlateWrap", {
          Leaving: "leaving" === rx
        }),
        children: px
      }, Ex.key) : px
    }
    var VE = Hx(64284),
      IE = Hx(64514);
    const lE = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class yE {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.localPlayerId = Ex, this.store = Hx, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = UE(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = xx => {
          this.bar = xx ? {
            root: xx,
            fill: xx.querySelector(".FortsThawBarFill"),
            seconds: xx.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = xx => {
          this.root = xx, this.shownSelfFrozen = !1
        }, this.bindArrow = xx => {
          this.arrow = xx, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.pG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = UE()
        }, window.addEventListener("resize", this.pG)
      }
      bindMarker(xx) {
        let Ex = this.refs.get(xx);
        return Ex || (Ex = Ex => {
          this.shownFlags.delete(xx), this.shownEdgeDeg.delete(xx), Ex ? this.markers.set(xx, {
            marker: Ex,
            meter: Ex.querySelector(".FortsThawMeterFill"),
            seconds: Ex.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(xx)
        }, this.refs.set(xx, Ex)), Ex
      }
      bindRing(xx) {
        let Ex = this.ringRefs.get(xx);
        return Ex || (Ex = Ex => {
          Ex ? this.rings.set(xx, {
            group: Ex,
            paths: [...Ex.querySelectorAll("path")]
          }) : this.rings.delete(xx)
        }, this.ringRefs.set(xx, Ex)), Ex
      }
      setTopBarBottom(xx) {
        this.topBarBottom = xx
      }
      refreshRootFont() {
        this.rootFontPx = UE()
      }
      frame(xx) {
        const Ex = (50 - xx.screenBandPct.y) / 100 * this.viewport.height,
          Hx = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Ex
          },
          Kx = this.api.checkValid(this.localPlayerId) ? this.api.kG(this.localPlayerId) : null,
          rx = performance.now(),
          Bx = this.store.self.frozenEndsAt > rx;
        this.root && Bx !== this.shownSelfFrozen && (this.shownSelfFrozen = Bx, this.root.classList.toggle("SelfFrozen", Bx)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((xx => {
          let [Ex] = xx;
          return "frozenFriend" === Ex
        })).length));
        let ox = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const fx = (this.touch ? 3 : 2.5) * this.rootFontPx,
          cx = this.store.markers.map(((xx, Ex) => Ex)).sort(((xx, Ex) => {
            var Hx, Kx;
            return (null !== (Hx = lE[this.store.markers[xx][0]]) && void 0 !== Hx ? Hx : 9) - (null !== (Kx = lE[this.store.markers[Ex][0]]) && void 0 !== Kx ? Kx : 9)
          }));
        for (const Tx of cx) {
          const [Ex, cx, px, hx, Px, Zx] = this.store.markers[Tx], jx = this.markers.get(Tx);
          if (!jx) continue;
          this.target[0] = cx, this.target[1] = px + 3.3, this.target[2] = hx;
          const Yx = xx.projectWorldPosToViewport(this.target),
            Sx = null !== Yx && void 0 !== Yx ? Yx : xx.projectWorldPosToScreenPos(this.target),
            dx = (0, IE.d)({
              x: Sx.x,
              y: Sx.y,
              text: Yx
            }, Hx, this.viewport),
            Gx = !Yx || dx.x !== Sx.x || dx.y !== Sx.y;
          if (Gx && this.touch && dx.y > 55 && (dx.x = Math.min(dx.x, 78)), Gx) {
            this.spreadOnEdge(dx);
            const xx = Math.round(180 * Math.atan2((dx.y - 50) / 100 * this.viewport.height, (dx.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Tx) !== xx && (this.shownEdgeDeg.set(Tx, xx), jx.marker.style.setProperty("--edgeDeg", 5 * xx + "deg"))
          }
          Gx || this.spreadOnScreen(dx);
          const ux = !Gx && Math.hypot((dx.x - 50) / 100 * this.viewport.width, (dx.y - 50) / 100 * this.viewport.height) < fx;
          if (this.showFlags(Tx, jx.marker, Gx, ux), (0, VE.b)(jx.marker, Math.round(100 * dx.x) / 100, Math.round(100 * dx.y) / 100), "frozenFriend" === Ex) {
            const Ex = Kx && !Bx ? Math.hypot(Kx[0] - cx, Kx[2] - hx) : 1 / 0,
              Hx = this.runThaw(Tx, jx, Ex <= vx, Px, Zx, rx);
            Ex <= vx && (ox = Math.max(ox, Hx)), this.drawRing(Tx, xx, cx, px, hx, Ex)
          }
        }
        this.showBar(ox), this.turnArrow(xx.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.pG), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(xx, Ex, Hx, Kx, rx, vx) {
        let ox = this.thaw.get(xx);
        ox || (ox = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(xx, ox)), Hx && !ox.inRange && (ox.enteredAt = vx);
        let fx = 0;
        var cx;
        (rx && (fx = Kx + (vx - this.store.markersAt) / Bx * 100), Hx && (fx = Math.max(fx, (vx - ox.enteredAt) / Bx * 100)), fx = Hx || rx ? Math.min(100, Math.max(fx, ox.shownPct)) : 0, Hx !== ox.inRange && (ox.inRange = Hx, Ex.marker.classList.toggle("InRange", Hx)), Math.round(fx) !== Math.round(ox.shownPct)) && (null === (cx = Ex.meter) || void 0 === cx || cx.style.setProperty("stroke-dashoffset", String(100 - Math.round(fx))));
        ox.shownPct = fx;
        const Tx = kE(fx);
        return Ex.seconds && Tx !== ox.seconds && (ox.seconds = Tx, Ex.seconds.textContent = Tx), fx
      }
      showFlags(xx, Ex, Hx, Kx) {
        const rx = (Hx ? 1 : 0) | (Kx ? 2 : 0);
        this.shownFlags.get(xx) === rx && this.shownMarkerEls.get(xx) === Ex || (this.shownFlags.set(xx, rx), this.shownMarkerEls.set(xx, Ex), Ex.classList.toggle("AtEdge", Hx), Ex.classList.toggle("NearCentre", Kx))
      }
      spreadOnScreen(xx) {
        const {
          width: Ex,
          height: Hx
        } = this.viewport;
        for (let Kx = 0; Kx < 4; Kx++) {
          const Kx = this.screenPlaced.find((Kx => Math.hypot((Kx.x - xx.x) / 100 * Ex, (Kx.y - xx.y) / 100 * Hx) < 52));
          if (!Kx) break;
          const rx = xx.x >= Kx.x ? 1 : -1;
          xx.x = Math.max(2, Math.min(98, Kx.x + rx * (60 / Ex) * 100))
        }
        this.screenPlaced.push({
          x: xx.x,
          y: xx.y
        })
      }
      spreadOnEdge(xx) {
        const {
          width: Ex,
          height: Hx
        } = this.viewport, Kx = Math.abs(xx.x - 50) / 100 >= Math.abs(xx.y - 50) / 100 - .001 && (xx.x < 10 || xx.x > 90);
        for (let rx = 0; rx < 6; rx++) {
          if (!this.edgePlaced.some((Kx => Math.hypot((Kx.x - xx.x) / 100 * Ex, (Kx.y - xx.y) / 100 * Hx) < 48))) break;
          Kx ? xx.y = Math.min(90, xx.y + 48 / Hx * 100) : xx.x = Math.min(90, xx.x + 48 / Ex * 100)
        }
        this.edgePlaced.push({
          x: xx.x,
          y: xx.y
        })
      }
      showBar(xx) {
        var Ex;
        if (!this.bar) return;
        const Hx = Math.round(xx);
        if (Hx === this.barShownPct) return;
        const Kx = Hx >= 0;
        if (Kx !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Kx), this.barShownPct = Hx, Hx < 0) return;
        null === (Ex = this.bar.fill) || void 0 === Ex || Ex.style.setProperty("transform", `scaleX(${Hx/100})`);
        const rx = kE(xx);
        this.bar.seconds && rx !== this.barSeconds && (this.barSeconds = rx, this.bar.seconds.textContent = rx)
      }
      keepThawFor(xx) {
        xx !== this.shownCount && (this.shownCount = xx, this.thaw.clear())
      }
      drawRing(xx, Ex, Hx, Kx, rx, Bx) {
        var ox;
        const fx = this.rings.get(xx);
        if (!fx) return;
        const cx = Bx <= vx;
        fx.group.classList.contains("InRange") !== cx && fx.group.classList.toggle("InRange", cx);
        let Tx = "";
        if (Bx <= 24) {
          let xx = !1;
          for (let Bx = 0; Bx <= 40; Bx++) {
            const ox = Bx / 40 * Math.PI * 2;
            this.target[0] = Hx + Math.cos(ox) * vx, this.target[1] = Kx + .06, this.target[2] = rx + Math.sin(ox) * vx;
            const fx = Ex.projectWorldPosToViewport(this.target);
            fx ? (Tx += `${xx?"L":"M"}${fx.x.toFixed(2)} ${fx.y.toFixed(2)}`, xx = !0) : xx = !1
          }
        }
        if ((null === (ox = fx.paths[0]) || void 0 === ox ? void 0 : ox.getAttribute("d")) !== Tx)
          for (const vx of fx.paths) vx.setAttribute("d", Tx)
      }
      turnArrow(xx) {
        const [Ex, Hx, Kx] = this.store.frozenBy;
        if (!this.arrow || !Ex || !this.api.checkValid(this.localPlayerId)) return;
        const rx = this.api.kG(this.localPlayerId),
          vx = Math.round(180 * (Math.atan2(Hx - rx[0], Kx - rx[2]) - xx) / Math.PI);
        vx !== this.shownArrowDeg && (this.shownArrowDeg = vx, this.arrow.style.transform = `rotate(${vx}deg)`)
      }
    }
    const UE = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      kE = xx => `${Math.max(0,(100-xx)/100*1.5).toFixed(1)}s`;
    var ME = Hx(43507),
      JE = Hx(37408);
    const eE = "FortsHudActive";
    class mE {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.localPlayerId = Ex, this.store = Hx, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = xx => {
          this.element = xx, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = xx => {
          let {
            duration: Ex
          } = xx;
          if (!(Ex >= 300) || !this.holdsLauncher()) return;
          const Hx = performance.now();
          this.firedAt = Hx, this.readyAt = Hx + Ex, this.fireMs = Ex
        }, this.onTouchEnd = xx => {
          const Ex = xx.changedTouches[0];
          Ex && xx.target instanceof HTMLCanvasElement && (this.tap = {
            x: Ex.clientX,
            y: Ex.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(eE), this.barToken = ux.l.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const xx = this.element;
        if (!xx) return;
        const Ex = performance.now(),
          Hx = this.store.self.frozenEndsAt > Ex,
          Kx = Math.max(0, this.readyAt - Ex),
          rx = Math.round(48 * (1 - Math.min(1, Kx / this.fireMs))) / 48;
        rx !== this.shownFill && (this.shownFill = rx, xx.style.setProperty("--fortsReload", String(rx)));
        const vx = 0 === Kx;
        vx !== this.shownReady && (vx && !1 === this.shownReady && !Hx && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = vx, xx.classList.toggle("Ready", vx)), Hx !== this.shownFrozen && (this.shownFrozen = Hx, xx.classList.toggle("Frozen", Hx));
        const Bx = (0, JE.b)();
        Bx !== this.shownTapAim && (this.shownTapAim = Bx, xx.classList.toggle("TapAim", Bx)), vx || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const ox = Bx && this.tapPlaced && Ex < this.tapShownUntil;
        ox !== this.shownTapVisible && (this.shownTapVisible = ox, xx.classList.toggle("TapShown", ox))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const xx = performance.now();
        if (!(this.store.self.frozenEndsAt > xx) && this.holdsLauncher()) {
          if ((0, JE.b)()) {
            if (xx - this.tap.at > 150) return;
            this.placeAtTap()
          }
          xx >= this.readyAt - ME.b || xx - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const xx of this.timers.values()) window.clearTimeout(xx);
        ux.l.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(eE), this.element = null
      }
      holdsLauncher() {
        var xx;
        return "Snowball Launcher" === (null === (xx = this.api.Tm(this.localPlayerId)) || void 0 === xx ? void 0 : xx.name)
      }
      placeAtTap() {
        const xx = this.element;
        xx && (this.tapPlaced = !0, xx.style.setProperty("--fortsTapX", `${this.tap.x}px`), xx.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(xx, Ex) {
        const Hx = this.element;
        Hx && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + Ex), Hx.classList.remove(xx), Hx.offsetWidth, Hx.classList.add(xx), window.clearTimeout(this.timers.get(xx)), this.timers.set(xx, window.setTimeout((() => {
          Hx.classList.remove(xx)
        }), Ex)))
      }
    }
    class LE {
      constructor(xx) {
        this.api = xx, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(xx, Ex) {
        const Hx = document.createElement("div");
        Hx.className = "FortsSplat Froze", Hx.hidden = !0;
        for (let rx = 0; rx < 8; rx++) {
          const xx = document.createElement("i");
          xx.style.rotate = 45 * rx + "deg", Hx.append(xx)
        }
        const Kx = document.createElement("b");
        Kx.textContent = "FROZEN!", Hx.append(Kx), this.root.append(Hx), this.splats.push({
          element: Hx,
          victimId: xx,
          feet: Ex,
          until: performance.now() + 800
        })
      }
      frame(xx) {
        if (0 === this.splats.length) return;
        const Ex = performance.now();
        this.splats = this.splats.filter((Hx => {
          var Kx;
          if (Ex >= Hx.until) return Hx.element.remove(), !1;
          const rx = null !== (Kx = this.api.getPositionView(Hx.victimId)) && void 0 !== Kx ? Kx : Hx.feet;
          this.target[0] = rx[0], this.target[1] = rx[1] + 1.1, this.target[2] = rx[2];
          const vx = xx.projectWorldPosToViewport(this.target);
          return (0, VE.d)(Hx.element, !vx), vx && (0, VE.b)(Hx.element, vx.x, vx.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const OE = {
      ...px.d,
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
    const WE = function(xx, Ex, Hx, Kx) {
      let {
        localPlayerId: rx
      } = Kx;
      const vx = new Jx;
      let Bx = null,
        ox = null,
        px = null,
        hx = null,
        Px = null;
      return {
        onCreate: xx => {
          Bx = new mE(xx, rx, vx), ox = new yE(xx, rx, vx), px = new LE(xx), hx = new Tx.e(xx, OE), Px = (0, cx.O)((0, fx.createElement)(QE, {
            store: vx,
            reticle: Bx,
            markers: ox
          }))
        },
        onClose: () => {
          var xx, Ex, Hx, Kx, rx;
          null === (xx = Px) || void 0 === xx || xx(), null === (Ex = Bx) || void 0 === Ex || Ex.dispose(), Bx = null, null === (Hx = ox) || void 0 === Hx || Hx.dispose(), ox = null, null === (Kx = px) || void 0 === Kx || Kx.dispose(), px = null, null === (rx = hx) || void 0 === rx || rx.dispose(), hx = null, vx.dispose()
        },
        onAfterRender: (xx, Ex) => {
          var Hx, Kx, rx, fx;
          null === (Hx = Bx) || void 0 === Hx || Hx.frame(), null === (Kx = ox) || void 0 === Kx || Kx.frame(Ex), null === (rx = px) || void 0 === rx || rx.frame(Ex), null === (fx = hx) || void 0 === fx || fx.onAfterRender(Ex.cameraPosition, function(xx) {
            const Ex = xx.round.wire;
            return "round" !== Ex[0] ? 0 : "blizzard" === Ex[5] || "suddenDeath" === Ex[5] ? 1 : .25
          }(vx))
        },
        onPlayerClick: xx => {
          var Ex;
          xx === rx && (null === (Ex = Bx) || void 0 === Ex || Ex.clicked())
        },
        onReceivedMessageFromServer: (xx, Ex) => {
          switch (xx) {
            case "fortsRound":
              vx.receiveRound(Ex);
              break;
            case "fortsSelf":
              vx.receiveSelf(Ex);
              break;
            case "fortsToast":
              vx.receiveToast(Ex);
              break;
            case "fortsIntro":
              vx.receiveIntro(Ex);
              break;
            case "fortsHit": {
              var Hx, Kx;
              const [xx, rx, vx, ox] = Ex;
              null === (Hx = Bx) || void 0 === Hx || Hx.hit(), null === (Kx = px) || void 0 === Kx || Kx.add(xx, [rx, vx, ox]);
              break
            }
            case "fortsFrozenBy":
              vx.receiveFrozenBy(Ex);
              break;
            case "fortsMarkers":
              vx.receiveMarkers(Ex);
              break;
            case "fortsBoard":
              vx.receiveBoard(Ex);
              break;
            case "fortsItem":
              vx.receiveItem(Ex);
              break;
            case "fortsRoundEnd":
              vx.receiveRoundEnd(Ex)
          }
        }
      }
    }
  },
  64214: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx
    });
    var Kx = Hx(2487),
      rx = Hx(64200),
      vx = Hx(1482);

    function Bx(xx) {
      let {
        status: Ex,
        cards: Hx
      } = xx;
      const Bx = (0, Kx.m)("localPlayerAlive");
      return (0, rx.j)() ? null : (0, vx.jsxs)(vx.Fragment, {
        children: [Ex, Bx && Hx]
      })
    }
  },
  64216: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Yx,
      h: () => dx,
      l: () => Zx,
      p: () => Sx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1700),
      ox = Hx(1475),
      fx = Hx(37679),
      cx = Hx(40722),
      Tx = Hx(25),
      px = Hx(1391),
      hx = Hx(1482);
    const Px = 10;

    function Zx(xx) {
      let {
        waiting: Ex,
        waitingFor: Hx,
        startsAt: rx,
        lead: vx,
        children: Bx
      } = xx;
      const [cx, Tx] = (0, Kx.useState)(null), [px, Px] = (0, Kx.useState)(null), {
        top: Zx
      } = (0, fx.B)(cx, px);
      return (0, hx.jsx)("div", {
        ref: Px,
        className: "LobbyStatusContainer",
        style: null === Zx ? void 0 : {
          top: Zx
        },
        children: (0, hx.jsxs)("div", {
          ref: Tx,
          className: "LobbyStatus",
          children: [(0, hx.jsx)(jx, {
            waiting: Ex,
            waitingFor: Hx,
            startsAt: rx,
            lead: vx
          }), void 0 !== Bx && (0, hx.jsx)(ox.b, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: Bx
          })]
        })
      })
    }

    function jx(xx) {
      let {
        waiting: Ex,
        waitingFor: Hx,
        startsAt: Kx,
        lead: rx
      } = xx;
      const {
        t: Bx
      } = (0, px.J)(), fx = (0, cx.i)(Ex ? 0 : Kx);
      return (0, hx.jsxs)(ox.b, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== rx && (0, hx.jsx)("span", {
          className: "LobbyCountdownLead",
          children: rx
        }), Ex && (0, hx.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Hx ? Bx("clientGameLobby:waiting") : Bx(1 === Hx ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Hx
          })
        }), !Ex && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Bx("clientGameLobby:startingIn")
          }), (0, hx.jsx)("span", {
            className: vx()("LobbyCountdownTime", {
              Soon: fx < Px
            }),
            children: (0, cx.d)(fx)
          })]
        })]
      })
    }

    function Yx(xx) {
      let {
        count: Ex,
        cap: Hx,
        mine: Kx,
        style: rx,
        label: Bx,
        className: ox,
        title: fx
      } = xx;
      const {
        t: cx
      } = (0, px.J)();
      return (0, hx.jsxs)("span", {
        className: vx()("LobbyPad", ox, {
          Mine: Kx,
          Full: Ex >= Hx
        }),
        style: rx,
        title: fx,
        children: [Bx, (0, hx.jsx)("span", {
          className: "LobbyPadCount",
          children: cx("clientGameLobby:teamCount", {
            count: Ex,
            cap: Hx
          })
        })]
      })
    }

    function Sx(xx) {
      let {
        onPad: Ex
      } = xx;
      const {
        t: Hx
      } = (0, px.J)(), {
        isTouchScreen: Kx
      } = (0, Tx.j)(["isTouchScreen"]);
      return (0, hx.jsx)("span", {
        className: "LobbyTeamHint",
        children: Hx(Kx ? "clientGameLobby:teamHintTouch" : Ex ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function dx(xx) {
      let {
        count: Ex,
        max: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)();
      return (0, hx.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, hx.jsx)(Bx.c, {
          name: "user-group"
        }), Kx("clientGameLobby:players", {
          count: Ex,
          max: Hx
        })]
      })
    }
  },
  64200: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx,
      f: () => Yx,
      h: () => jx,
      i: () => Px,
      j: () => Zx,
      l: () => px
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(2487),
      ox = Hx(3978),
      fx = Hx(1475),
      cx = Hx(1452),
      Tx = Hx(1482);

    function px() {
      const xx = (0, Bx.m)("hiddenPlayerNames");
      return (0, Kx.useCallback)((Ex => "" === Ex ? "" : (0, cx.f)(Ex, xx)), [xx])
    }

    function hx(xx) {
      var Ex;
      let {
        playerId: Hx
      } = xx;
      const Kx = null === (Ex = (0, Bx.m)("players").byId[Hx]) || void 0 === Ex ? void 0 : Ex.cosmetics;
      return (0, Tx.jsx)(ox.b, {
        cosmetics: null !== Kx && void 0 !== Kx ? Kx : {}
      })
    }

    function Px() {
      return (0, Bx.l)("players", (xx => xx.localId))
    }

    function Zx() {
      return (0, Bx.l)("connectedGame", (xx => xx.replay))
    }

    function jx(xx) {
      let {
        icon: Ex,
        value: Hx,
        label: Kx,
        gold: rx = !1,
        surface: Bx
      } = xx;
      return (0, Tx.jsxs)(fx.b, {
        level: 2,
        surface: Bx,
        className: "MatchStat",
        children: [(0, Tx.jsxs)("b", {
          className: vx()("FullyFancyText", {
            Gold: rx
          }),
          children: [Ex, Hx]
        }), (0, Tx.jsx)("span", {
          className: "SmallTextBold",
          children: Kx
        })]
      })
    }

    function Yx(xx) {
      let {
        children: Ex
      } = xx;
      return (0, Tx.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Ex
      })
    }
  },
  64284: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      d: () => vx
    });
    const Kx = new WeakMap;

    function rx(xx) {
      let Ex = Kx.get(xx);
      return Ex || (Ex = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, Kx.set(xx, Ex)), Ex
    }

    function vx(xx, Ex) {
      const Hx = rx(xx);
      Hx.hidden !== Ex && (Hx.hidden = Ex, xx.hidden = Ex)
    }

    function Bx(xx, Ex, Hx) {
      const Kx = rx(xx);
      Kx.x === Ex && Kx.y === Hx || (Kx.x = Ex, Kx.y = Hx, xx.style.translate = `${Ex}vw ${Hx}vh`)
    }
  },
  43507: (xx, Ex, Hx) => {
    function Kx(xx) {
      return void 0 !== xx && null !== xx && xx > 0 ? xx : void 0
    }

    function rx(xx, Ex) {
      var Hx, rx;
      const vx = xx.msPerRound,
        Bx = Kx(Ex.fireRate),
        ox = void 0 === Bx ? void 0 : 60 / Bx * 1e3,
        fx = null !== ox && void 0 !== ox ? ox : vx,
        cx = Kx(Ex.fireRateWithHeldTouch),
        Tx = void 0 === cx ? fx : 60 / cx * 1e3,
        px = Kx(Ex.cadenceMs),
        hx = null !== (Hx = null !== (rx = null !== px && void 0 !== px ? px : ox) && void 0 !== rx ? rx : xx.cadenceMs) && void 0 !== Hx ? Hx : vx,
        Px = void 0 !== (Zx = Ex.equipDelay) && null !== Zx && Zx >= 0 ? Zx : void 0;
      var Zx;
      const jx = Ex => null !== Px && void 0 !== Px ? Px : Ex || void 0 !== px ? void 0 : xx.equipDelay;
      return {
        mouseMs: fx,
        touchMs: Tx,
        cadenceMs: hx,
        mouseEquipDelay: jx(void 0 !== Bx),
        touchEquipDelay: jx(void 0 !== Bx || void 0 !== cx)
      }
    }

    function vx(xx, Ex) {
      return Ex ? xx.touchMs : xx.mouseMs
    }
    Hx.d(Ex, {
      b: () => fx,
      e: () => ox,
      h: () => cx,
      j: () => Bx,
      k: () => Tx,
      m: () => px,
      o: () => vx,
      s: () => rx
    });
    const Bx = 1e3 / Hx(873).f.clientTicksPerSecond / 2,
      ox = 70,
      fx = 50,
      cx = 1.2;
    class Tx {
      constructor(xx) {
        this.catchUpMs = xx, this.next = 0, this.restart = !0
      }
      arm(xx) {
        this.next = xx, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(xx) {
        return function(xx, Ex) {
          return Ex > xx - Bx
        }(this.next, xx)
      }
      fired(xx, Ex, Hx) {
        const Kx = this.restart ? xx : function(xx, Ex, Hx, Kx, rx) {
          return !rx || Ex - xx > Math.max(Hx, Kx) ? Math.max(xx, Ex) : Math.max(xx, Ex - (Kx - Bx))
        }(this.next, xx, Ex, this.catchUpMs, Hx);
        return this.follow(Kx, Ex), Kx
      }
      follow(xx, Ex) {
        this.next = xx + Ex, this.restart = !1
      }
    }

    function px(xx, Ex, Hx) {
      const Kx = Hx - .9 * xx.cadenceMs,
        rx = Ex ? xx.touchEquipDelay : xx.mouseEquipDelay;
      return {
        firstShotDue: void 0 === rx ? Kx + vx(xx, Ex) + Bx : Hx + Math.max(rx, Bx),
        soundLastRoundFired: Kx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);