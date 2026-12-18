export const id = 35;
export const ids = [35];
export const modules = {
  38885: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(7038),
      qe = Ne(7020);

    function ye(ee) {
      let {
        children: Pe,
        showing: Ne,
        globallyUniqueKey: ye,
        alwaysMountChildren: Ye = !1,
        doGameplayStartStopOnShow: te = !0,
        keepsMovement: le = !1
      } = ee;
      return (0, qe.e)(!0, Ne, ye, le), (0, Me.d)(te, Ne), Ne || Ye ? Pe : null
    }
  },
  39101: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(64);

    function qe(ee, Pe) {
      (0, Me.useLayoutEffect)((() => {
        if (!Pe) return;
        const Ne = document.documentElement.classList;
        return Ne.add(ee), () => {
          Ne.remove(ee)
        }
      }), [ee, Pe])
    }
  },
  66257: (ee, Pe, Ne) => {
    function Me(ee, Pe, Ne) {
      var Me;
      const {
        width: qe,
        height: ye
      } = Ne, Ye = null !== (Me = ee.text) && void 0 !== Me ? Me : ee, te = (Ye.x / 100 - .5) * qe, le = (Ye.y / 100 - .5) * ye, se = qe / 2 - Pe.x;
      if (null !== ee.text && Math.abs(te) <= se && le >= Pe.top - ye / 2 && le <= ye / 2 - Pe.bottom) return {
        x: Ye.x,
        y: Ye.y
      };
      const Qe = Math.min(0 === te ? 1 / 0 : se / Math.abs(te), le > 0 ? (ye / 2 - Pe.bottom) / le : le < 0 ? (Pe.top - ye / 2) / le : 1 / 0);
      return !Number.isFinite(Qe) || Qe < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + te * Qe / qe * 100,
        y: 50 + le * Qe / ye * 100
      }
    }
    Ne.d(Pe, {
      b: () => Me
    })
  },
  66594: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => IP
    });
    let Me = function(ee) {
      return ee[ee.Info = 0] = "Info", ee[ee.Own = 1] = "Own", ee[ee.Present = 2] = "Present", ee[ee.Urgent = 3] = "Urgent", ee
    }({});
    const qe = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      ye = 2.5,
      Ye = 1500,
      te = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var le = Ne(64),
      se = Ne(4286),
      Qe = Ne(66346),
      xe = Ne(66349),
      Re = Ne(1373),
      Le = Ne.n(Re),
      me = Ne(41984),
      he = Ne(1535),
      ue = Ne(42034),
      He = Ne(1966),
      Xe = Ne(39101),
      de = Ne(42015),
      Ve = Ne(29),
      Fe = Ne(37),
      Se = Ne(65923);
    const Ze = 180,
      je = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function Ke(ee, Pe, Ne) {
      const [, , ...Me] = ee;
      return [Pe, Ne, ...Me]
    }

    function ze(ee, Pe, Ne) {
      const Me = JSON.stringify(Pe.wire[1]),
        qe = ee.waiting.filter((ee => JSON.stringify(ee.wire[1]) !== Me)),
        ye = Pe.wire[5],
        Ye = qe.findIndex((ee => ee.wire[5] < ye)),
        te = -1 === Ye ? [...qe, Pe] : [...qe.slice(0, Ye), Pe, ...qe.slice(Ye)];
      if (te.length > 4) {
        const ee = te[te.length - 1].wire[5];
        te.splice(te.findIndex((Pe => Pe.wire[5] === ee)), 1)
      }
      const {
        plate: le
      } = ee, se = null !== le && le.until > Ne ? {
        ...le,
        until: Math.max(Ne, Math.min(le.until, ee.plateShownAt + 1800))
      } : le;
      return {
        ...ee,
        plate: se,
        waiting: te
      }
    }

    function We(ee, Pe) {
      let Ne = ee;
      if (Ne.big && Pe >= Ne.big.until + Ze && (Ne = {
          ...Ne,
          big: null
        }), Ne.plate && Pe < Ne.plate.until + Ze) return Ne;
      const Me = Ne.waiting.filter((ee => Pe - ee.at < 8e3));
      if (0 === Me.length) return null === Ne.plate && 0 === Ne.waiting.length ? Ne : {
        ...Ne,
        plate: null,
        waiting: []
      };
      const [qe, ...ye] = Me, Ye = ye.length > 0 ? Math.min(qe.wire[3], 1800) : qe.wire[3];
      return {
        ...Ne,
        plate: {
          ...qe,
          until: Pe + Ye
        },
        plateShownAt: Pe,
        waiting: ye
      }
    }
    const ke = "fortsRoundChanged",
      De = "fortsSelfChanged",
      Je = "fortsToastChanged",
      ve = "fortsMarkersChanged",
      pe = "fortsRoundEndChanged",
      Ae = "fortsFrozenByChanged",
      ne = "fortsItemChanged",
      Ue = "fortsBoardChanged",
      we = "fortsIntroChanged",
      Ee = ["", !1, 0, 0, [], null],
      Te = "snowballFortsHintsSeen";

    function oe() {
      var ee;
      return null !== (ee = Fe.k.getItem(Te)) && void 0 !== ee ? ee : []
    }

    function ge(ee) {
      var Pe;
      const Ne = ee[1][0];
      return null !== (Pe = qe.find((ee => ee === Ne))) && void 0 !== Pe ? Pe : null
    }
    class Ge {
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
        }, this.toasts = je, this.intro = {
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
          wire: Ee,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(ee) {
        const Pe = "round" === ee[0] && "starting" !== ee[5] ? (0, Se.b)(ee[4], this.round.endsAt) : 0;
        this.round = {
          wire: ee,
          endsAt: Pe,
          move: this.lineMove(ee)
        }, "round" === ee[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === ee[0] && this.receiveBoard(Ee), Ve.l.Dx(ke, this.round, !0)
      }
      lineMove(ee) {
        const Pe = this.round.wire;
        if ("round" !== ee[0] || "starting" === ee[5]) return null;
        if ("round" !== Pe[0] || "starting" === Pe[5] || Pe[2] === ee[2]) return this.round.move;
        const Ne = ee[2] - Pe[2],
          Me = Ne > 0 ? "Ice" : "Snow",
          qe = Math.abs(Ne),
          ye = performance.now(),
          Ye = this.round.move,
          te = (null === Ye || void 0 === Ye ? void 0 : Ye.gainer) === Me && ye - this.moveAt < 100;
        return this.moveAt = ye, {
          gainer: Me,
          rows: te ? Ye.rows + qe : qe,
          key: ++this.moveKey
        }
      }
      receiveSelf(ee) {
        let [, , Pe, Ne, Me] = ee;
        const qe = performance.now(),
          ye = this.self.frozenEndsAt > qe;
        this.self = {
          frozenEndsAt: Pe > 0 ? qe + Pe : 0,
          frozenMs: Pe > 0 ? ye ? this.self.frozenMs : Pe : 1,
          thawing: Ne,
          protectedEndsAt: Me > 0 ? qe + Me : 0
        }, Ve.l.Dx(De, this.self, !0)
      }
      receiveToast(ee) {
        const Pe = this.unseenOnly(ee);
        Pe && this.setToasts(function(ee, Pe, Ne, qe) {
          const ye = {
            wire: Pe,
            key: Ne,
            at: qe,
            until: qe + Pe[3]
          };
          if ("big" === Pe[0]) {
            if (Pe[5] === Me.Urgent || qe - ee.lastBigAt >= 15e3) {
              const {
                big: Pe
              } = ee;
              return We({
                ...null !== Pe && Pe.until - qe > Pe.wire[3] / 2 && Pe.wire[5] !== Me.Urgent ? ze(ee, {
                  ...Pe,
                  at: qe,
                  wire: Ke(Pe.wire, "plate", Pe.wire[1])
                }, qe) : ee,
                big: ye,
                lastBigAt: qe
              }, qe)
            }
            return We(ze(ee, {
              ...ye,
              wire: Ke(Pe, "plate", Pe[1])
            }, qe), qe)
          }
          return We(ze(ee, ye, qe), qe)
        }(this.toasts, Pe, ++this.toastKey, performance.now()))
      }
      receiveIntro(ee) {
        let [Pe, Ne, Me, qe] = ee;
        this.intro = {
          map: Pe,
          isNew: Ne,
          modifier: Me,
          key: this.intro.key + 1,
          until: performance.now() + qe
        }, Ve.l.Dx(we, this.intro, !0)
      }
      receiveMarkers(ee) {
        this.markers = ee, this.markersAt = performance.now(), Ve.l.Dx(ve, this.markers, !0)
      }
      receiveRoundEnd(ee) {
        const Pe = "roundEnd" === ee[0] ? performance.now() + ee[6] : 0;
        this.roundEnd = {
          wire: ee,
          key: this.roundEnd.key + 1,
          closesAt: Pe
        }, Ve.l.Dx(pe, this.roundEnd, !0)
      }
      receiveItem(ee) {
        let [Pe, Ne, Me, qe] = ee;
        this.item = {
          item: Pe,
          charges: Ne,
          endsAt: performance.now() + Me,
          ms: Math.max(1, qe)
        }, Ve.l.Dx(ne, this.item, !0)
      }
      receiveBoard(ee) {
        this.board = {
          wire: ee,
          startsAt: (0, Se.b)(ee[2], this.board.startsAt)
        }, Ve.l.Dx(Ue, this.board, !0)
      }
      receiveFrozenBy(ee) {
        this.frozenBy = ee, Ve.l.Dx(Ae, this.frozenBy, !0)
      }
      unseenOnly(ee) {
        const Pe = ge(ee);
        return Pe && oe().includes(Pe) ? "warmGot" === Pe ? Ke(ee, ee[0], ["warmReady"]) : null : ee
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(ee) {
        var Pe;
        window.clearTimeout(this.toastTimer);
        const {
          plate: Ne
        } = ee;
        Ne && Ne.key !== (null === (Pe = this.toasts.plate) || void 0 === Pe ? void 0 : Pe.key) && function(ee) {
          const Pe = ge(ee),
            Ne = oe();
          Pe && !Ne.includes(Pe) && Fe.k.setItem(Te, [...Ne, Pe])
        }(Ne.wire), ee !== this.toasts && (this.toasts = ee, Ve.l.Dx(Je, this.toasts, !0));
        const Me = function(ee) {
          const Pe = [ee.big, ee.plate].filter((ee => null !== ee)).map((ee => ee.until + Ze));
          return Pe.length > 0 ? Math.min(...Pe) : null
        }(ee);
        null !== Me && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(We(this.toasts, performance.now()))
        }), Math.max(0, Me - performance.now())))
      }
    }
    const re = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Be = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Ce = {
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
      fe = {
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
      Ie = {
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
      ie = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      Oe = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function ce(ee) {
      return ee.length > 12 ? `${ee.slice(0,12)}\u2026` : ee
    }
    var ae = Ne(1411);

    function be(ee) {
      let {
        className: Pe
      } = ee;
      return (0, ae.jsx)("svg", {
        className: Pe,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, ae.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ee => (0, ae.jsxs)("g", {
            transform: `rotate(${ee})`,
            children: [(0, ae.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, ae.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, ae.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ee)))
        })
      })
    }

    function eP(ee) {
      let {
        className: Pe
      } = ee;
      return (0, ae.jsxs)("svg", {
        className: Pe,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, ae.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, ae.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, ae.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, ae.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, ae.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, ae.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, ae.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function PP(ee) {
      let {
        className: Pe
      } = ee;
      return (0, ae.jsxs)("svg", {
        className: Pe,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, ae.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, ae.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, ae.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, ae.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function NP(ee) {
      let {
        className: Pe
      } = ee;
      return (0, ae.jsx)("svg", {
        className: Pe,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, ae.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const MP = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      qP = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      yP = (0, le.memo)((function(ee) {
        let {
          store: Pe
        } = ee;
        const {
          t: Ne
        } = (0, he.D)(), Me = (0, He.k)(pe, Pe.roundEnd), qe = Math.max(0, Math.ceil((0, de.g)(Me.closesAt))), {
          wire: ye
        } = Me, Ye = "roundEnd" === ye[0];
        if ((0, Xe.c)("FortsStateRoundOver", Ye), !Ye) return null;
        const [, te, le, se, Qe, xe, , Re, me, ue] = ye, Ve = function(ee, Pe) {
          let [, , Ne, Me, qe, , , , , , ye] = Pe;
          if (!Ne) return "suddenDeathTime" === ye ? ee("snowballFortsHud:decidedLevel") : "";
          const Ye = ee(re[Ne]),
            te = ee(re["Ice" === Ne ? "Snow" : "Ice"]),
            le = "Ice" === Ne ? Me : qe - Me;
          switch (ye) {
            case "fort":
              return ee("snowballFortsHud:decidedFort", {
                team: Ye,
                loser: te
              });
            case "ground":
              return ee("snowballFortsHud:decidedGround", {
                team: Ye,
                won: le,
                lost: qe - le
              });
            case "suddenDeath":
              return ee("snowballFortsHud:decidedSuddenDeath", {
                team: Ye
              });
            case "suddenDeathTime":
              return ee("snowballFortsHud:decidedSuddenDeathTime", {
                team: Ye
              });
            case "teamLeft":
              return ee("snowballFortsHud:decidedTeamLeft", {
                team: Ye,
                loser: te
              });
            default:
              return ee("snowballFortsHud:teamWins", {
                team: Ye
              })
          }
        }(Ne, ye);
        return (0, ae.jsxs)("div", {
          className: Le()("FortsRoundEnd", `Result-${te}`, le && `Winner-${le}`),
          children: [(0, ae.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, ae.jsx)("div", {
              className: "FortsRibbon",
              children: (0, ae.jsx)("span", {
                children: Ne(MP[te])
              })
            })
          }), Ve && (0, ae.jsx)("div", {
            className: "FortsRoundEndSub",
            children: Ve
          }), (0, ae.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, ae.jsx)(be, {
              className: "FortsRoundEndCrest Ice"
            }), (0, ae.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, ae.jsx)("i", {
                style: {
                  width: se / Qe * 100 + "%"
                }
              }), (0, ae.jsx)("b", {
                style: {
                  left: se / Qe * 100 + "%"
                }
              })]
            }), (0, ae.jsx)(eP, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, ae.jsx)("div", {
            className: "FortsRoundEndYou",
            children: Ne("snowballFortsHud:youStats", {
              freezes: me,
              thaws: ue
            })
          }), xe.length > 0 && (0, ae.jsx)("div", {
            className: "FortsAwards",
            children: xe.map((ee => {
              let [Pe, Me, qe, ye] = ee;
              return (0, ae.jsxs)("div", {
                className: Le()("FortsAward", `Team-${ye}`),
                children: [(0, ae.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: Ne(qP[Pe].title)
                }), (0, ae.jsx)("div", {
                  className: Le()("FortsAwardName", {
                    Long: Me.length > 14
                  }),
                  children: Me
                }), (0, ae.jsx)("div", {
                  className: "FortsAwardValue",
                  children: Ne(qP[Pe].count, {
                    count: qe
                  })
                })]
              }, Pe)
            }))
          }), (0, ae.jsxs)("div", {
            className: "FortsNextRound",
            children: [Ne("snowballFortsHud:toLobby", {
              seconds: qe
            }), Re && (0, ae.jsx)("b", {
              children: Ne("snowballFortsHud:nextMap", {
                map: Re
              })
            })]
          })]
        }, Me.key)
      }));
    var YP = Ne(23),
      tP = Ne(1889);
    const lP = {
      gift: {
        Icon: PP,
        fill: "Gold"
      },
      crate: {
        Icon: function(ee) {
          let {
            className: Pe
          } = ee;
          return (0, ae.jsxs)("svg", {
            className: Pe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ae.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, ae.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, ae.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, ae.jsx)("rect", {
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
        Icon: function(ee) {
          let {
            className: Pe
          } = ee;
          return (0, ae.jsxs)("svg", {
            className: Pe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ae.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, ae.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ae.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, ae.jsx)("path", {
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
        Icon: function(ee) {
          let {
            className: Pe
          } = ee;
          return (0, ae.jsxs)("svg", {
            className: Pe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ae.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ae.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ae.jsx)("path", {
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
        Icon: function(ee) {
          let {
            className: Pe
          } = ee;
          return (0, ae.jsxs)("svg", {
            className: Pe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ae.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, ae.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, ae.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, ae.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, ae.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, ae.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, ae.jsx)("circle", {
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
        Icon: function(ee) {
          let {
            className: Pe
          } = ee;
          return (0, ae.jsxs)("svg", {
            className: Pe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ae.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, ae.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ae.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ae.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ae.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, ae.jsx)("circle", {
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
        Icon: function(ee) {
          let {
            className: Pe
          } = ee;
          return (0, ae.jsxs)("svg", {
            className: Pe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ae.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, ae.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: be,
        fill: "Ice"
      },
      snowman: {
        Icon: eP,
        fill: "Ice"
      },
      star: {
        Icon: NP,
        fill: "Pine"
      },
      wall: {
        Icon: function(ee) {
          let {
            className: Pe
          } = ee;
          return (0, ae.jsxs)("svg", {
            className: Pe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ae.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, ae.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function sP(ee) {
      let {
        icon: Pe,
        className: Ne
      } = ee;
      if (!Pe || !(Pe in lP)) return null;
      const {
        Icon: Me,
        fill: qe
      } = lP[Pe];
      return (0, ae.jsx)("div", {
        className: `FortsBadge Fill-${qe}${Ne?` ${Ne}`:""}`,
        children: (0, ae.jsx)(Me, {})
      })
    }
    const QP = "snowballFortsIntroShown";

    function xP(ee) {
      var Pe;
      const Ne = (0, He.k)(we, ee.intro),
        [Me, qe] = (0, le.useState)(null);
      (0, le.useEffect)((() => {
        var ee;
        const Pe = performance.now();
        if (Ne.until <= Pe) return;
        const Me = null !== (ee = Fe.k.getItem(QP)) && void 0 !== ee ? ee : 0;
        Fe.k.setItem(QP, Me + 1);
        const ye = Me < 3;
        qe({
          view: Ne,
          card: ye,
          until: ye ? Pe + 11e3 : Ne.until,
          closableAt: Pe + 1e3
        })
      }), [Ne]);
      return {
        shown: function(ee) {
          const [, Pe] = (0, le.useState)(0);
          return (0, le.useEffect)((() => {
            const Ne = ee - performance.now();
            if (Ne <= 0) return;
            const Me = window.setTimeout((() => {
              Pe((ee => ee + 1))
            }), Ne);
            return () => {
              window.clearTimeout(Me)
            }
          }), [ee]), ee > performance.now()
        }(null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.until) && void 0 !== Pe ? Pe : 0) ? Me : null,
        close: (0, le.useCallback)((() => {
          qe(null)
        }), [])
      }
    }

    function RP(ee) {
      let {
        view: Pe
      } = ee;
      const {
        t: Ne
      } = (0, he.D)();
      return (0, ae.jsxs)(ae.Fragment, {
        children: [Pe.map, Pe.isNew && (0, ae.jsx)("span", {
          className: "FortsNewMap",
          children: Ne("clientGameLobby:new")
        }), Pe.modifier && `${Pe.map?" \xb7 ":""}${Ne(Ce[Pe.modifier].name)}`]
      })
    }

    function LP(ee) {
      var Pe, Ne;
      let {
        shown: Me,
        team: qe,
        close: ye
      } = ee;
      const {
        t: Ye
      } = (0, he.D)(), {
        isTouchScreen: te
      } = (0, YP.m)(["isTouchScreen"]), se = (0, tP.v)(), [Qe, xe] = (0, le.useState)(null), {
        top: Re
      } = (0, ue.E)(Qe), me = null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.card) && void 0 !== Pe && Pe;
      (0, Xe.c)("FortsStateIntro", me);
      const He = null !== (Ne = null === Me || void 0 === Me ? void 0 : Me.closableAt) && void 0 !== Ne ? Ne : 0;
      if ((0, le.useEffect)((() => {
          if (!me) return;
          const ee = () => {
            performance.now() >= He && ye()
          };
          return window.addEventListener("pointerdown", ee, !0), () => {
            window.removeEventListener("pointerdown", ee, !0)
          }
        }), [me, He, ye]), !me || !Me) return null;
      const de = Boolean(Me.view.map || Me.view.modifier);
      return (0, ae.jsxs)("div", {
        ref: xe,
        className: Le()("FortsIntro", `Team-${qe}`),
        style: null === Re ? void 0 : {
          top: `max(${Re}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [de && (0, ae.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, ae.jsx)(RP, {
            view: Me.view
          })
        }), (0, ae.jsx)("div", {
          className: "FortsIntroLead",
          children: Ye("snowballFortsHud:youreOn")
        }), (0, ae.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === qe ? (0, ae.jsx)(be, {
            className: "FortsIntroCrest"
          }) : (0, ae.jsx)(eP, {
            className: "FortsIntroCrest"
          }), Ye(re[qe])]
        }), (0, ae.jsx)("div", {
          className: "FortsIntroGoal",
          children: Ye("snowballFortsHud:introGoal")
        }), (0, ae.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, ae.jsx)(hP, {
            icon: "snowflake",
            text: Ye("snowballFortsHud:stepThrow")
          }), (0, ae.jsx)(hP, {
            icon: "wall",
            text: Ye("snowballFortsHud:stepBuild")
          }), (0, ae.jsx)(hP, {
            icon: "snowman",
            text: Ye("snowballFortsHud:stepThaw")
          })]
        }), !se && (0, ae.jsx)("div", {
          className: "FortsIntroClose",
          children: Ye(te ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, Me.view.key)
    }

    function mP(ee) {
      let {
        shown: Pe,
        team: Ne
      } = ee;
      const {
        t: Me
      } = (0, he.D)();
      if (!Pe || Pe.card) return null;
      const qe = Boolean(Pe.view.map || Pe.view.modifier);
      return (0, ae.jsxs)("div", {
        className: Le()("FortsTeamChip", `Team-${Ne}`),
        children: ["Ice" === Ne ? (0, ae.jsx)(be, {
          className: "FortsTeamChipCrest"
        }) : (0, ae.jsx)(eP, {
          className: "FortsTeamChipCrest"
        }), (0, ae.jsx)("b", {
          children: Me(re[Ne])
        }), qe && (0, ae.jsx)("span", {
          children: (0, ae.jsx)(RP, {
            view: Pe.view
          })
        })]
      }, Pe.view.key)
    }

    function hP(ee) {
      let {
        icon: Pe,
        text: Ne
      } = ee;
      return (0, ae.jsxs)("div", {
        className: "FortsStep",
        children: [(0, ae.jsx)(sP, {
          icon: Pe,
          className: "FortsStepBadge"
        }), (0, ae.jsx)("span", {
          children: Ne
        })]
      })
    }
    var uP = Ne(65928),
      HP = Ne(65935);

    function XP(ee) {
      let {
        store: Pe,
        roundOver: Ne
      } = ee;
      const {
        t: Me
      } = (0, he.D)(), {
        wire: qe,
        startsAt: ye
      } = (0, He.k)(Ue, Pe.board), [Ye, te, , le, , se] = qe, Qe = le > 0;
      return !Ye || Ne && !Qe ? null : (0, ae.jsx)(uP.b, {
        status: (0, ae.jsx)(HP.k, {
          waiting: Qe,
          waitingFor: le,
          startsAt: ye,
          lead: (0, ae.jsxs)(ae.Fragment, {
            children: [Ye, te && (0, ae.jsx)("span", {
              className: "FortsNewMap",
              children: Me("clientGameLobby:new")
            })]
          }),
          children: se ? (0, ae.jsx)(VP, {
            prize: se
          }) : void 0
        }),
        cards: null
      })
    }

    function dP(ee) {
      let {
        store: Pe
      } = ee;
      const {
        t: Ne
      } = (0, he.D)(), Me = (0, He.k)(Ue, Pe.board).wire[4];
      return 0 === Me.length ? null : (0, ae.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, ae.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, ae.jsx)(NP, {
            className: "FortsStarBoardIcon"
          }), Ne("snowballFortsHud:starBoard")]
        }), Me.map(((ee, Pe) => {
          let [Ne, Me] = ee;
          return (0, ae.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, ae.jsx)("b", {
              children: Pe + 1
            }), (0, ae.jsx)("span", {
              children: Ne
            }), (0, ae.jsxs)("em", {
              children: ["\u2b50 ", Me]
            })]
          }, Ne)
        })), (0, ae.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Ne("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function VP(ee) {
      let {
        prize: [Pe, Ne]
      } = ee;
      const {
        t: Me
      } = (0, he.D)();
      return Pe >= Ne ? (0, ae.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, ae.jsx)(PP, {
          className: "FortsPrizeIcon"
        }), Me("snowballFortsHud:prizeEarned")]
      }) : (0, ae.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, ae.jsx)(PP, {
          className: "FortsPrizeIcon"
        }), (0, ae.jsx)("span", {
          children: Me("snowballFortsHud:prizeGoal", {
            target: Ne
          })
        }), (0, ae.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, ae.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, ae.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: Pe / Ne * 100 + "%"
              }
            })
          }), (0, ae.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [Pe, "/", Ne]
          })]
        })]
      })
    }
    const FP = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function SP(ee) {
      let {
        store: Pe
      } = ee;
      const {
        t: Ne
      } = (0, he.D)(), Me = (0, He.k)(ne, Pe.item), qe = (0, de.g)(Me.endsAt);
      if (!Me.item || qe <= 0) return null;
      const ye = te[Me.item];
      return (0, ae.jsxs)("div", {
        className: Le()("FortsItemChip", `Item-${Me.item}`),
        children: [(0, ae.jsx)(sP, {
          icon: Me.item,
          className: "FortsItemBadge"
        }), (0, ae.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, ae.jsxs)("div", {
            className: "FortsItemName",
            children: [Ne(Be[Me.item]), ye > 0 && (0, ae.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: ye
              }, ((ee, Pe) => (0, ae.jsx)("i", {
                className: Le()({
                  Spent: Pe >= Me.charges
                })
              }, Pe)))
            })]
          }), (0, ae.jsx)("div", {
            className: "FortsItemHint",
            children: Ne(FP[Me.item])
          }), (0, ae.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, ae.jsx)("i", {
              style: {
                animationDuration: `${Me.ms}ms`,
                animationDelay: `${Math.round(1e3*qe-Me.ms)}ms`
              }
            })
          })]
        })]
      }, `${Me.item}${Me.endsAt}`)
    }
    const ZP = (0, le.forwardRef)((function(ee, Pe) {
        let {
          item: Ne
        } = ee;
        const {
          t: Me
        } = (0, he.D)(), {
          Icon: qe,
          fill: ye
        } = lP[Ne && Ne in lP ? Ne : "crate"];
        return (0, ae.jsxs)("div", {
          ref: Pe,
          className: "FortsMarker Kind-crate",
          children: [(0, ae.jsx)("div", {
            className: `FortsCrateBadge Fill-${ye}`,
            children: (0, ae.jsx)(qe, {
              className: "FortsMarkerIcon"
            })
          }), (0, ae.jsx)("span", {
            children: Me(Ne && Ne in Be ? Be[Ne] : "snowballFortsHud:grab")
          })]
        })
      })),
      jP = "--fortsTopBarBottom",
      KP = 2 * Math.PI * 15;

    function zP(ee) {
      let {
        store: Pe,
        reticle: Ne,
        markers: Me
      } = ee;
      const qe = (0, He.k)(ke, Pe.round),
        ye = (0, He.k)(De, Pe.self),
        Ye = (0, He.k)(Je, Pe.toasts),
        te = (0, He.k)(ve, Pe.markers),
        le = (0, He.k)(Ae, Pe.frozenBy),
        se = "roundEnd" === (0, He.k)(pe, Pe.roundEnd).wire[0],
        Qe = "round" === qe.wire[0] ? qe.wire[1] : null,
        xe = xP(Pe);
      return (0, ae.jsxs)(ae.Fragment, {
        children: [(0, ae.jsx)(pP, {
          wire: te,
          markers: Me
        }), (0, ae.jsx)(vP, {
          self: ye,
          frozenByName: le[0],
          markers: Me
        }), (0, ae.jsx)(JP, {
          reticle: Ne
        }), Qe && (0, ae.jsx)(LP, {
          shown: xe.shown,
          team: Qe,
          close: xe.close
        }), (0, ae.jsx)(yP, {
          store: Pe
        }), (0, ae.jsx)(AP, {
          toast: Ye.big,
          className: "FortsBig"
        }), !se && (0, ae.jsx)(WP, {
          round: qe,
          markers: Me,
          intro: xe.shown
        }), !Qe && (0, ae.jsx)(XP, {
          store: Pe,
          roundOver: se
        }), !Qe && !se && (0, ae.jsx)(dP, {
          store: Pe
        }), (0, ae.jsxs)(me.f, {
          children: [(0, ae.jsx)(SP, {
            store: Pe
          }), (0, ae.jsx)(AP, {
            toast: Ye.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const WP = (0, le.memo)((function(ee) {
      let {
        round: Pe,
        markers: Ne,
        intro: Me
      } = ee;
      const {
        t: qe
      } = (0, he.D)(), [ye, Ye] = (0, le.useState)(null), {
        top: te
      } = (0, ue.E)(ye), se = "round" === Pe.wire[0] ? Pe.wire[5] : null;
      if ((0, le.useLayoutEffect)((() => {
          if (!ye) return;
          const ee = ye.querySelector(".FortsClock"),
            Pe = () => {
              var Pe, Me;
              const qe = (null !== ee && void 0 !== ee ? ee : ye).getBoundingClientRect().bottom;
              Ne.setTopBarBottom(qe), Ne.refreshRootFont();
              const Ye = null !== (Pe = null === (Me = ye.offsetParent) || void 0 === Me ? void 0 : Me.getBoundingClientRect().top) && void 0 !== Pe ? Pe : 0;
              document.documentElement.style.setProperty(jP, `${Math.ceil(qe-Ye)}px`)
            };
          Pe();
          const Me = new ResizeObserver(Pe);
          return Me.observe(ye), null === ee || void 0 === ee || ee.addEventListener("transitionend", Pe), ee && Me.observe(ee), () => {
            Me.disconnect(), null === ee || void 0 === ee || ee.removeEventListener("transitionend", Pe), Ne.setTopBarBottom(0), document.documentElement.style.removeProperty(jP)
          }
        }), [ye, te, se, Ne]), "round" !== Pe.wire[0]) return null;
      const [, Qe, xe, Re, , me] = Pe.wire, He = xe / Re * 100;
      return (0, ae.jsxs)("div", {
        ref: Ye,
        className: Le()("FortsTopBar", `You-${Qe}`, `Phase-${me}`),
        style: null === te ? void 0 : {
          top: te
        },
        children: [(0, ae.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, ae.jsx)(be, {
            className: "FortsCrestIcon"
          }), (0, ae.jsx)("span", {
            children: qe("snowballFortsHud:ice")
          }), "Ice" === Qe && (0, ae.jsx)("em", {
            children: qe("snowballFortsHud:you")
          })]
        }), (0, ae.jsx)(kP, {
          team: "Ice",
          rows: xe,
          leading: 2 * xe > Re,
          move: Pe.move
        }), (0, ae.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, ae.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${He}%`
            }
          }), (0, ae.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${He}%`
            }
          }, xe)]
        }), (0, ae.jsx)(kP, {
          team: "Snow",
          rows: Re - xe,
          leading: 2 * xe < Re,
          move: Pe.move
        }), (0, ae.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, ae.jsx)(eP, {
            className: "FortsCrestIcon"
          }), (0, ae.jsx)("span", {
            children: qe("snowballFortsHud:snow")
          }), "Snow" === Qe && (0, ae.jsx)("em", {
            children: qe("snowballFortsHud:you")
          })]
        }), (0, ae.jsx)(DP, {
          round: Pe
        }), (0, ae.jsx)(mP, {
          shown: Me,
          team: Qe
        })]
      })
    }));

    function kP(ee) {
      var Pe, Ne;
      let {
        team: Me,
        rows: qe,
        leading: ye,
        move: Ye
      } = ee;
      const te = (null === Ye || void 0 === Ye ? void 0 : Ye.gainer) === Me ? Ye : null,
        [se, Qe] = (0, le.useState)(null !== (Pe = null === te || void 0 === te ? void 0 : te.key) && void 0 !== Pe ? Pe : 0),
        xe = null !== te && te.key !== se;
      return (0, ae.jsxs)("div", {
        className: Le()("FortsRowsHeld", Me, {
          Leading: ye
        }),
        children: [(0, ae.jsx)("b", {
          className: Le()({
            Gained: xe
          }),
          children: qe
        }, `rows${null!==(Ne=null===te||void 0===te?void 0:te.key)&&void 0!==Ne?Ne:0}`), xe && (0, ae.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            Qe(te.key)
          },
          children: ["+", te.rows]
        }, `gain${te.key}`)]
      })
    }

    function DP(ee) {
      let {
        round: Pe
      } = ee;
      const {
        t: Ne
      } = (0, he.D)(), Me = Math.max(0, Math.ceil((0, de.g)(Pe.endsAt)));
      if ("round" !== Pe.wire[0]) return null;
      const qe = Pe.wire[5],
        ye = "starting" === qe ? Math.ceil(Pe.wire[4] / 1e3) : Me,
        Ye = "starting" !== qe && Me <= 10;
      return (0, ae.jsxs)("div", {
        className: Le()("FortsClock", {
          Urgent: Ye
        }),
        children: ["blizzard" === qe && (0, ae.jsx)("span", {
          className: "FortsClockTag",
          children: Ne("snowballFortsHud:blizzard")
        }), "suddenDeath" === qe && (0, ae.jsx)("span", {
          className: "FortsClockTag",
          children: Ne("snowballFortsHud:suddenDeath")
        }), (0, ae.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(ye / 60), ":", String(ye % 60).padStart(2, "0")]
        }, Ye ? ye : "time")]
      })
    }
    const JP = (0, le.memo)((function(ee) {
      let {
        reticle: Pe
      } = ee;
      return (0, ae.jsxs)("div", {
        className: "FortsReticle",
        ref: Pe.bindElement,
        children: [(0, ae.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, ae.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, ae.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: KP
            }
          }), (0, ae.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, ae.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, ae.jsx)(be, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function vP(ee) {
      let {
        self: Pe,
        frozenByName: Ne,
        markers: Me
      } = ee;
      const {
        t: qe
      } = (0, he.D)(), ye = (0, de.g)(Pe.frozenEndsAt), Ye = 0 !== Pe.frozenEndsAt && ye > 0, te = (0, de.g)(Pe.protectedEndsAt) > 0 && 0 !== Pe.protectedEndsAt;
      return (0, Xe.c)("FortsStateFrozen", Ye), Ye ? (0, ae.jsxs)("div", {
        className: Le()("FortsFrozen", {
          Thawing: Pe.thawing
        }),
        children: [(0, ae.jsx)("div", {
          className: "FortsFrost"
        }), (0, ae.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, ae.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, ae.jsx)(be, {
              className: "FortsFrozenIcon"
            }), qe("snowballFortsHud:frozen")]
          }), Ne && (0, ae.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, ae.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: Me.bindArrow,
              children: "\u25b2"
            }), qe("snowballFortsHud:frozenBy", {
              name: ce(Ne)
            })]
          }), (0, ae.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, ae.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, ae.jsx)("i", {
                style: {
                  animationDuration: `${Pe.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*ye-Pe.frozenMs)}ms`
                }
              }, Pe.frozenEndsAt)
            }), (0, ae.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(ye)
            })]
          }), (0, ae.jsx)("div", {
            className: "FortsFrozenHint",
            children: Pe.thawing ? qe("snowballFortsHud:thawing") : qe("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : te ? (0, ae.jsx)("div", {
        className: "FortsSafe",
        children: qe("snowballFortsHud:safe")
      }) : null
    }
    const pP = (0, le.memo)((function(ee) {
      let {
        wire: Pe,
        markers: Ne
      } = ee;
      const {
        t: Me
      } = (0, he.D)();
      return (0, ae.jsxs)("div", {
        ref: Ne.bindRoot,
        className: "FortsMarkers",
        children: [(0, ae.jsxs)("div", {
          ref: Ne.bindThawBar,
          className: "FortsThawBar",
          children: [(0, ae.jsx)("span", {
            children: Me("snowballFortsHud:thawingFriend")
          }), (0, ae.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, ae.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, ae.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, ae.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: Pe.map(((ee, Pe) => {
            let [Me] = ee;
            return "frozenFriend" === Me ? (0, ae.jsxs)("g", {
              ref: Ne.bindRing(Pe),
              children: [(0, ae.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, ae.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${Me}${Pe}`) : null
          }))
        }), Pe.map(((ee, Pe) => {
          let [qe, , , , , , ye] = ee;
          return "crate" === qe ? (0, ae.jsx)(ZP, {
            ref: Ne.bindMarker(Pe),
            item: null !== ye && void 0 !== ye ? ye : ""
          }, `${qe}${Pe}`) : "present" === qe ? (0, ae.jsxs)("div", {
            ref: Ne.bindMarker(Pe),
            className: "FortsMarker Kind-present",
            children: [(0, ae.jsx)(PP, {
              className: "FortsMarkerIcon"
            }), (0, ae.jsx)("span", {
              children: Me("snowballFortsHud:grab")
            })]
          }, `${qe}${Pe}`) : (0, ae.jsxs)("div", {
            ref: Ne.bindMarker(Pe),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, ae.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, ae.jsx)(be, {
                className: "FortsMarkerIcon"
              }), (0, ae.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, ae.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, ae.jsx)("span", {
              className: "FortsThawOut",
              children: Me("snowballFortsHud:thaw")
            }), (0, ae.jsx)("span", {
              className: "FortsThawBlocked",
              children: Me("snowballFortsHud:thawBlocked")
            }), (0, ae.jsxs)("span", {
              className: "FortsThawIn",
              children: [Me("snowballFortsHud:thawStay"), " ", (0, ae.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${qe}${Pe}`)
        }))]
      })
    }));

    function AP(ee) {
      let {
        toast: Pe,
        className: Ne
      } = ee;
      const {
        t: Me
      } = (0, he.D)(), qe = function(ee) {
        const [, Pe] = (0, le.useState)(0);
        (0, le.useEffect)((() => {
          if (!ee) return;
          const Ne = [ee.until, ee.until + Ze].map((ee => window.setTimeout((() => {
            Pe((ee => ee + 1))
          }), Math.max(0, ee - performance.now()))));
          return () => {
            for (const ee of Ne) window.clearTimeout(ee)
          }
        }), [ee]);
        const Ne = performance.now();
        if (!ee || Ne >= ee.until + Ze) return "hidden";
        return Ne >= ee.until ? "leaving" : "shown"
      }(Pe);
      if ("hidden" === qe || !Pe) return null;
      const [, ye, Ye, , te] = Pe.wire, {
        title: se,
        detail: Qe
      } = function(ee, Pe) {
        switch (Pe[0]) {
          case "countdown":
            return {
              title: String(Pe[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: ee(fe[Pe[1]].title), detail: ee("snowballFortsHud:toastMomentSoon", {
                seconds: Pe[2]
              })
            };
          case "moment":
            return {
              title: ee(fe[Pe[1]].title), detail: ee(fe[Pe[1]].detail)
            };
          case "modifier": {
            const Ne = Ce[Pe[1]];
            return {
              title: ee("snowballFortsHud:toastModifier", {
                name: ee(Ne.name)
              }),
              detail: ee(Ne.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: ee("streakLost" === Pe[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: ee("snowballFortsHud:toastStreakEnded", {
                by: ce(Pe[1]),
                name: ce(Pe[2]),
                rows: Pe[3]
              })
            };
          case "streakYou":
            return {
              title: ee("snowballFortsHud:toastStreakYou", {
                count: Pe[1]
              }), detail: ee("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: Pe[1] ? ee("snowballFortsHud:toastCrateFor", {
                team: ee(re[Pe[1]])
              }) : ee("snowballFortsHud:toastCrateDrop"), detail: ee(Pe[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: ee("snowballFortsHud:toastAlreadyHaveItem", {
                item: ee(Be[Pe[1]])
              }), detail: ee("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: ee(ie[Pe[0]], {
                item: ee(Be[Pe[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: ee("snowballFortsHud:toastEnemyHasItem", {
                name: ce(Pe[1]),
                item: ee(Be[Pe[2]])
              }), detail: ee("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === Pe[1] ? ee("snowballFortsHud:toastMistletoeThawedOne") : ee("snowballFortsHud:toastMistletoeThawedMany", {
                count: Pe[1]
              }), detail: ee("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return Pe[2] ? {
              title: ee("snowballFortsHud:toastPresentForYou"),
              detail: ee("snowballFortsHud:toastPresentGrab", {
                rows: Pe[3]
              })
            } : {
              title: ee("snowballFortsHud:toastPresentFor", {
                team: ee(re[Pe[1]])
              }),
              detail: ee("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: ee("snowballFortsHud:toastGotPresent"), detail: ee("snowballFortsHud:toastPresentMoves", {
                rows: Pe[1]
              })
            };
          case "almostThere":
            return {
              title: ee("snowballFortsHud:toastAlmostThere"), detail: ee("snowballFortsHud:toastPushInto", {
                team: ee(re[Pe[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [Ne, Me] = Oe[Pe[0]];
            return {
              title: ee(Ne, {
                name: ce(Pe[1])
              }),
              detail: ee(Me)
            }
          }
          default: {
            const [Ne, Me] = Ie[Pe[0]];
            return {
              title: ee(Ne),
              detail: Me ? ee(Me) : ""
            }
          }
        }
      }(Me, ye), xe = (0, ae.jsxs)("div", {
        className: Le()(Ne, `Tone-${Ye}`, {
          Leaving: "leaving" === qe,
          HasIcon: !!te
        }),
        children: [(0, ae.jsx)(sP, {
          icon: te,
          className: `${Ne}Badge`
        }), (0, ae.jsxs)("div", {
          className: `${Ne}Text`,
          children: [(0, ae.jsx)("div", {
            className: `${Ne}Title`,
            children: se
          }), Qe && (0, ae.jsx)("div", {
            className: `${Ne}Detail`,
            children: Qe
          })]
        })]
      }, Pe.key);
      return "FortsPlate" === Ne ? (0, ae.jsx)("div", {
        className: Le()("FortsPlateWrap", {
          Leaving: "leaving" === qe
        }),
        children: xe
      }, Pe.key) : xe
    }
    var nP = Ne(66031),
      UP = Ne(66257);
    const wP = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class EP {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.localPlayerId = Pe, this.store = Ne, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = TP(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ee => {
          this.bar = ee ? {
            root: ee,
            fill: ee.querySelector(".FortsThawBarFill"),
            seconds: ee.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ee => {
          this.root = ee, this.shownSelfFrozen = !1
        }, this.bindArrow = ee => {
          this.arrow = ee, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.cX = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = TP()
        }, window.addEventListener("resize", this.cX)
      }
      bindMarker(ee) {
        let Pe = this.refs.get(ee);
        return Pe || (Pe = Pe => {
          this.shownFlags.delete(ee), this.shownEdgeDeg.delete(ee), Pe ? this.markers.set(ee, {
            marker: Pe,
            meter: Pe.querySelector(".FortsThawMeterFill"),
            seconds: Pe.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ee)
        }, this.refs.set(ee, Pe)), Pe
      }
      bindRing(ee) {
        let Pe = this.ringRefs.get(ee);
        return Pe || (Pe = Pe => {
          Pe ? this.rings.set(ee, {
            group: Pe,
            paths: [...Pe.querySelectorAll("path")]
          }) : this.rings.delete(ee)
        }, this.ringRefs.set(ee, Pe)), Pe
      }
      setTopBarBottom(ee) {
        this.topBarBottom = ee
      }
      refreshRootFont() {
        this.rootFontPx = TP()
      }
      frame(ee) {
        const Pe = (50 - ee.screenBandPct.y) / 100 * this.viewport.height,
          Ne = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Pe
          },
          Me = this.api.checkValid(this.localPlayerId) ? this.api.oV(this.localPlayerId) : null,
          qe = performance.now(),
          Ye = this.store.self.frozenEndsAt > qe;
        this.root && Ye !== this.shownSelfFrozen && (this.shownSelfFrozen = Ye, this.root.classList.toggle("SelfFrozen", Ye)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ee => {
          let [Pe] = ee;
          return "frozenFriend" === Pe
        })).length));
        let te = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const le = (this.touch ? 3 : 2.5) * this.rootFontPx,
          se = this.store.markers.map(((ee, Pe) => Pe)).sort(((ee, Pe) => {
            var Ne, Me;
            return (null !== (Ne = wP[this.store.markers[ee][0]]) && void 0 !== Ne ? Ne : 9) - (null !== (Me = wP[this.store.markers[Pe][0]]) && void 0 !== Me ? Me : 9)
          }));
        for (const Qe of se) {
          const [Pe, se, xe, Re, Le, me] = this.store.markers[Qe], he = this.markers.get(Qe);
          if (!he) continue;
          this.target[0] = se, this.target[1] = xe + 3.3, this.target[2] = Re;
          const ue = ee.projectWorldPosToViewport(this.target),
            He = null !== ue && void 0 !== ue ? ue : ee.projectWorldPosToScreenPos(this.target),
            Xe = (0, UP.b)({
              x: He.x,
              y: He.y,
              text: ue
            }, Ne, this.viewport),
            de = !ue || Xe.x !== He.x || Xe.y !== He.y;
          if (de && this.touch && Xe.y > 55 && (Xe.x = Math.min(Xe.x, 78)), de) {
            this.spreadOnEdge(Xe);
            const ee = Math.round(180 * Math.atan2((Xe.y - 50) / 100 * this.viewport.height, (Xe.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Qe) !== ee && (this.shownEdgeDeg.set(Qe, ee), he.marker.style.setProperty("--edgeDeg", 5 * ee + "deg"))
          }
          de || this.spreadOnScreen(Xe);
          const Ve = !de && Math.hypot((Xe.x - 50) / 100 * this.viewport.width, (Xe.y - 50) / 100 * this.viewport.height) < le;
          if (this.showFlags(Qe, he.marker, de, Ve), (0, nP.d)(he.marker, Math.round(100 * Xe.x) / 100, Math.round(100 * Xe.y) / 100), "frozenFriend" === Pe) {
            const Pe = Me && !Ye ? Math.hypot(Me[0] - se, Me[2] - Re) : 1 / 0,
              Ne = this.runThaw(Qe, he, Pe <= ye, Le, me, qe);
            Pe <= ye && (te = Math.max(te, Ne)), this.drawRing(Qe, ee, se, xe, Re, Pe)
          }
        }
        this.showBar(te), this.turnArrow(ee.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.cX), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ee, Pe, Ne, Me, qe, ye) {
        let te = this.thaw.get(ee);
        te || (te = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ee, te)), Ne && !te.inRange && (te.enteredAt = ye);
        let le = 0;
        var se;
        (qe && (le = Me + (ye - this.store.markersAt) / Ye * 100), Ne && (le = Math.max(le, (ye - te.enteredAt) / Ye * 100)), le = Ne || qe ? Math.min(100, Math.max(le, te.shownPct)) : 0, Ne !== te.inRange && (te.inRange = Ne, Pe.marker.classList.toggle("InRange", Ne)), Math.round(le) !== Math.round(te.shownPct)) && (null === (se = Pe.meter) || void 0 === se || se.style.setProperty("stroke-dashoffset", String(100 - Math.round(le))));
        te.shownPct = le;
        const Qe = oP(le);
        return Pe.seconds && Qe !== te.seconds && (te.seconds = Qe, Pe.seconds.textContent = Qe), le
      }
      showFlags(ee, Pe, Ne, Me) {
        const qe = (Ne ? 1 : 0) | (Me ? 2 : 0);
        this.shownFlags.get(ee) === qe && this.shownMarkerEls.get(ee) === Pe || (this.shownFlags.set(ee, qe), this.shownMarkerEls.set(ee, Pe), Pe.classList.toggle("AtEdge", Ne), Pe.classList.toggle("NearCentre", Me))
      }
      spreadOnScreen(ee) {
        const {
          width: Pe,
          height: Ne
        } = this.viewport;
        for (let Me = 0; Me < 4; Me++) {
          const Me = this.screenPlaced.find((Me => Math.hypot((Me.x - ee.x) / 100 * Pe, (Me.y - ee.y) / 100 * Ne) < 52));
          if (!Me) break;
          const qe = ee.x >= Me.x ? 1 : -1;
          ee.x = Math.max(2, Math.min(98, Me.x + qe * (60 / Pe) * 100))
        }
        this.screenPlaced.push({
          x: ee.x,
          y: ee.y
        })
      }
      spreadOnEdge(ee) {
        const {
          width: Pe,
          height: Ne
        } = this.viewport, Me = Math.abs(ee.x - 50) / 100 >= Math.abs(ee.y - 50) / 100 - .001 && (ee.x < 10 || ee.x > 90);
        for (let qe = 0; qe < 6; qe++) {
          if (!this.edgePlaced.some((Me => Math.hypot((Me.x - ee.x) / 100 * Pe, (Me.y - ee.y) / 100 * Ne) < 48))) break;
          Me ? ee.y = Math.min(90, ee.y + 48 / Ne * 100) : ee.x = Math.min(90, ee.x + 48 / Pe * 100)
        }
        this.edgePlaced.push({
          x: ee.x,
          y: ee.y
        })
      }
      showBar(ee) {
        var Pe;
        if (!this.bar) return;
        const Ne = Math.round(ee);
        if (Ne === this.barShownPct) return;
        const Me = Ne >= 0;
        if (Me !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Me), this.barShownPct = Ne, Ne < 0) return;
        null === (Pe = this.bar.fill) || void 0 === Pe || Pe.style.setProperty("transform", `scaleX(${Ne/100})`);
        const qe = oP(ee);
        this.bar.seconds && qe !== this.barSeconds && (this.barSeconds = qe, this.bar.seconds.textContent = qe)
      }
      keepThawFor(ee) {
        ee !== this.shownCount && (this.shownCount = ee, this.thaw.clear())
      }
      drawRing(ee, Pe, Ne, Me, qe, Ye) {
        var te;
        const le = this.rings.get(ee);
        if (!le) return;
        const se = Ye <= ye;
        le.group.classList.contains("InRange") !== se && le.group.classList.toggle("InRange", se);
        let Qe = "";
        if (Ye <= 24) {
          let ee = !1;
          for (let Ye = 0; Ye <= 40; Ye++) {
            const te = Ye / 40 * Math.PI * 2;
            this.target[0] = Ne + Math.cos(te) * ye, this.target[1] = Me + .06, this.target[2] = qe + Math.sin(te) * ye;
            const le = Pe.projectWorldPosToViewport(this.target);
            le ? (Qe += `${ee?"L":"M"}${le.x.toFixed(2)} ${le.y.toFixed(2)}`, ee = !0) : ee = !1
          }
        }
        if ((null === (te = le.paths[0]) || void 0 === te ? void 0 : te.getAttribute("d")) !== Qe)
          for (const ye of le.paths) ye.setAttribute("d", Qe)
      }
      turnArrow(ee) {
        const [Pe, Ne, Me] = this.store.frozenBy;
        if (!this.arrow || !Pe || !this.api.checkValid(this.localPlayerId)) return;
        const qe = this.api.oV(this.localPlayerId),
          ye = Math.round(180 * (Math.atan2(Ne - qe[0], Me - qe[2]) - ee) / Math.PI);
        ye !== this.shownArrowDeg && (this.shownArrowDeg = ye, this.arrow.style.transform = `rotate(${ye}deg)`)
      }
    }
    const TP = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      oP = ee => `${Math.max(0,(100-ee)/100*1.5).toFixed(1)}s`;
    var gP = Ne(45398),
      GP = Ne(38843);
    const rP = "FortsHudActive";
    class BP {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.localPlayerId = Pe, this.store = Ne, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = ee => {
          this.element = ee, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = ee => {
          let {
            duration: Pe
          } = ee;
          if (!(Pe >= 300) || !this.holdsLauncher()) return;
          const Ne = performance.now();
          this.firedAt = Ne, this.readyAt = Ne + Pe, this.fireMs = Pe
        }, this.onTouchEnd = ee => {
          const Pe = ee.changedTouches[0];
          Pe && ee.target instanceof HTMLCanvasElement && (this.tap = {
            x: Pe.clientX,
            y: Pe.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(rP), this.barToken = Ve.l.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const ee = this.element;
        if (!ee) return;
        const Pe = performance.now(),
          Ne = this.store.self.frozenEndsAt > Pe,
          Me = Math.max(0, this.readyAt - Pe),
          qe = Math.round(48 * (1 - Math.min(1, Me / this.fireMs))) / 48;
        qe !== this.shownFill && (this.shownFill = qe, ee.style.setProperty("--fortsReload", String(qe)));
        const ye = 0 === Me;
        ye !== this.shownReady && (ye && !1 === this.shownReady && !Ne && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = ye, ee.classList.toggle("Ready", ye)), Ne !== this.shownFrozen && (this.shownFrozen = Ne, ee.classList.toggle("Frozen", Ne));
        const Ye = (0, GP.d)();
        Ye !== this.shownTapAim && (this.shownTapAim = Ye, ee.classList.toggle("TapAim", Ye)), ye || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const te = Ye && this.tapPlaced && Pe < this.tapShownUntil;
        te !== this.shownTapVisible && (this.shownTapVisible = te, ee.classList.toggle("TapShown", te))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const ee = performance.now();
        if (!(this.store.self.frozenEndsAt > ee) && this.holdsLauncher()) {
          if ((0, GP.d)()) {
            if (ee - this.tap.at > 150) return;
            this.placeAtTap()
          }
          ee >= this.readyAt - gP.d || ee - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const ee of this.timers.values()) window.clearTimeout(ee);
        Ve.l.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(rP), this.element = null
      }
      holdsLauncher() {
        var ee;
        return "Snowball Launcher" === (null === (ee = this.api.yE(this.localPlayerId)) || void 0 === ee ? void 0 : ee.name)
      }
      placeAtTap() {
        const ee = this.element;
        ee && (this.tapPlaced = !0, ee.style.setProperty("--fortsTapX", `${this.tap.x}px`), ee.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(ee, Pe) {
        const Ne = this.element;
        Ne && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + Pe), Ne.classList.remove(ee), Ne.offsetWidth, Ne.classList.add(ee), window.clearTimeout(this.timers.get(ee)), this.timers.set(ee, window.setTimeout((() => {
          Ne.classList.remove(ee)
        }), Pe)))
      }
    }
    class CP {
      constructor(ee) {
        this.api = ee, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ee, Pe) {
        const Ne = document.createElement("div");
        Ne.className = "FortsSplat Froze", Ne.hidden = !0;
        for (let qe = 0; qe < 8; qe++) {
          const ee = document.createElement("i");
          ee.style.rotate = 45 * qe + "deg", Ne.append(ee)
        }
        const Me = document.createElement("b");
        Me.textContent = "FROZEN!", Ne.append(Me), this.root.append(Ne), this.splats.push({
          element: Ne,
          victimId: ee,
          feet: Pe,
          until: performance.now() + 800
        })
      }
      frame(ee) {
        if (0 === this.splats.length) return;
        const Pe = performance.now();
        this.splats = this.splats.filter((Ne => {
          var Me;
          if (Pe >= Ne.until) return Ne.element.remove(), !1;
          const qe = null !== (Me = this.api.getPositionView(Ne.victimId)) && void 0 !== Me ? Me : Ne.feet;
          this.target[0] = qe[0], this.target[1] = qe[1] + 1.1, this.target[2] = qe[2];
          const ye = ee.projectWorldPosToViewport(this.target);
          return (0, nP.h)(Ne.element, !ye), ye && (0, nP.d)(Ne.element, ye.x, ye.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const fP = {
      ...xe.g,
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
    const IP = function(ee, Pe, Ne, Me) {
      let {
        localPlayerId: qe
      } = Me;
      const ye = new Ge;
      let Ye = null,
        te = null,
        xe = null,
        Re = null,
        Le = null;
      return {
        onCreate: ee => {
          Ye = new BP(ee, qe, ye), te = new EP(ee, qe, ye), xe = new CP(ee), Re = new Qe.e(ee, fP), Le = (0, se.P)((0, le.createElement)(zP, {
            store: ye,
            reticle: Ye,
            markers: te
          }))
        },
        onClose: () => {
          var ee, Pe, Ne, Me, qe;
          null === (ee = Le) || void 0 === ee || ee(), null === (Pe = Ye) || void 0 === Pe || Pe.dispose(), Ye = null, null === (Ne = te) || void 0 === Ne || Ne.dispose(), te = null, null === (Me = xe) || void 0 === Me || Me.dispose(), xe = null, null === (qe = Re) || void 0 === qe || qe.dispose(), Re = null, ye.dispose()
        },
        onAfterRender: (ee, Pe) => {
          var Ne, Me, qe, le;
          null === (Ne = Ye) || void 0 === Ne || Ne.frame(), null === (Me = te) || void 0 === Me || Me.frame(Pe), null === (qe = xe) || void 0 === qe || qe.frame(Pe), null === (le = Re) || void 0 === le || le.onAfterRender(Pe.cameraPosition, function(ee) {
            const Pe = ee.round.wire;
            return "round" !== Pe[0] ? 0 : "blizzard" === Pe[5] || "suddenDeath" === Pe[5] ? 1 : .25
          }(ye))
        },
        onPlayerClick: ee => {
          var Pe;
          ee === qe && (null === (Pe = Ye) || void 0 === Pe || Pe.clicked())
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          switch (ee) {
            case "fortsRound":
              ye.receiveRound(Pe);
              break;
            case "fortsSelf":
              ye.receiveSelf(Pe);
              break;
            case "fortsToast":
              ye.receiveToast(Pe);
              break;
            case "fortsIntro":
              ye.receiveIntro(Pe);
              break;
            case "fortsHit": {
              var Ne, Me;
              const [ee, qe, ye, te] = Pe;
              null === (Ne = Ye) || void 0 === Ne || Ne.hit(), null === (Me = xe) || void 0 === Me || Me.add(ee, [qe, ye, te]);
              break
            }
            case "fortsFrozenBy":
              ye.receiveFrozenBy(Pe);
              break;
            case "fortsMarkers":
              ye.receiveMarkers(Pe);
              break;
            case "fortsBoard":
              ye.receiveBoard(Pe);
              break;
            case "fortsItem":
              ye.receiveItem(Pe);
              break;
            case "fortsRoundEnd":
              ye.receiveRoundEnd(Pe)
          }
        }
      }
    }
  },
  65841: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      f: () => ye
    });
    const Me = 1 / .6,
      qe = {
        kind: "smokePuff"
      };
    class ye {
      constructor(ee, Pe, Ne) {
        this.style = ee, this.capacity = Pe, this.half = Ne, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ee, Pe, Ne) {
        var Me;
        let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ne === this.lastFrame) return !1;
        if (this.lastFrame = Ne, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ye = null !== (Me = this.particles) && void 0 !== Me ? Me : this.make(ee, Pe, Ne);
        return ye && (ye.moveTo(Pe, this.half), ye.emit(qe)), !0
      }
      make(ee, Pe, Ne) {
        if (Ne - this.failedFrame < this.retryFrames && Ne >= this.failedFrame) return null;
        const ye = ee.createParticles(function(ee, Pe) {
          var Ne;
          const [
            [ye, Ye, te],
            [le, se, Qe]
          ] = ee.colours, [xe, Re] = "number" === typeof ee.alpha ? [ee.alpha, ee.alpha] : ee.alpha, Le = {
            minColor: [ye, Ye, te, xe],
            maxColor: [le, se, Qe, Re]
          }, me = [{
            timeFraction: 0,
            ...Le
          }];
          return ee.hold && me.push({
            timeFraction: ee.hold,
            ...Le
          }), me.push({
            timeFraction: 1,
            minColor: [ye, Ye, te, 0],
            maxColor: [le, se, Qe, 0]
          }), {
            texture: null !== (Ne = ee.texture) && void 0 !== Ne ? Ne : ee.soft ? qe : "square_particle",
            capacity: Pe,
            minLifeTime: ee.life[0] / Me,
            maxLifeTime: ee.life[1] / Me,
            minEmitPower: ee.power[0] * Me,
            maxEmitPower: ee.power[1] * Me,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            emitRate: 0,
            gravity: [0, ee.lift * Me * Me, 0],
            dir1: [-ee.spread, 1, -ee.spread],
            dir2: [ee.spread, 1, ee.spread],
            colorGradients: me,
            blendMode: ee.blendMode
          }
        }(this.style, this.capacity), {
          pos: Pe,
          half: this.half
        });
        return ye.isLive() ? (this.retryFrames = 0, this.particles = ye, ye) : (ye.dispose(), this.failedFrame = Ne, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66346: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe
    });
    var Me = Ne(99);
    class qe {
      constructor(ee, Pe) {
        this.api = ee, this.style = Pe, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Me.isMobile)() ? Pe.touch : Pe.desktop;
        const {
          half: Ne,
          low: qe,
          high: ye
        } = Pe.box;
        this.boxHalfExtents = [Ne, (ye - qe) / 2, Ne]
      }
      onAfterRender(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ne = performance.now(),
          Me = 0 === this.lastMs ? 0 : Math.min(Ne - this.lastMs, 250) / 1e3;
        this.lastMs = Ne;
        const {
          half: qe,
          low: ye,
          high: Ye
        } = this.style.box, te = Math.hypot(ee[0] - this.last[0], ee[1] - this.last[1], ee[2] - this.last[2]) > qe;
        if (this.last[0] = ee[0], this.last[1] = ee[1], this.last[2] = ee[2], te && this.dispose(), (te || Ne >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Ne + 250, this.roofed = this.hasRoof(ee)), !this.api.particlesEnabled()) return void this.dispose();
        const le = this.tier.perS * Pe;
        if (this.roofed || le <= 0) return void(this.budget = 0);
        const se = this.at;
        let Qe;
        se[0] = ee[0], se[1] = ee[1] + (ye + Ye) / 2, se[2] = ee[2], this.system ? (this.budget = Math.min(this.budget + le * Me, le / 4), Qe = Math.floor(this.budget), this.budget -= Qe) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: se,
          half: this.boxHalfExtents
        }), Qe = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Qe > 0 && (this.system.moveTo(se, this.boxHalfExtents), this.system.emit(Qe))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ee;
        null === (ee = this.system) || void 0 === ee || ee.dispose(), this.system = null
      }
      hasRoof(ee) {
        let [Pe, Ne, Me] = ee;
        const qe = Math.floor(Pe),
          ye = Math.floor(Me);
        let Ye = 0;
        for (let te = Math.floor(Ne) + 1; te <= Math.floor(Ne) + this.style.box.high; te++)
          if (Ye = this.api.isSolidToPlayerBlockId(this.api.getBlockId(qe, te, ye)) ? Ye + 1 : 0, Ye >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66349: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe,
      g: () => le
    });
    var Me = Ne(3955),
      qe = Ne(65841);

    function ye(ee, Pe, Ne, Me) {
      let [qe, ye, Ye] = ee;
      return [{
        timeFraction: 0,
        minColor: [qe, ye, Ye, 0]
      }, {
        timeFraction: Ne,
        minColor: [qe, ye, Ye, Pe]
      }, {
        timeFraction: Me,
        minColor: [qe, ye, Ye, Pe]
      }, {
        timeFraction: 1,
        minColor: [qe, ye, Ye, 0]
      }]
    }
    const Ye = [8, 12],
      te = .3,
      le = {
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
          minLifeTime: Ye[0] / qe.e,
          maxLifeTime: Ye[1] / qe.e,
          minEmitPower: 1.1 * qe.e * .8,
          maxEmitPower: 1.1 * qe.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [te, -1, te],
          colorGradients: ye([245, 250, 255], .9, .12, .85),
          blendMode: Me.i.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      se = [.9, 1.2],
      Qe = [.04, .1],
      xe = {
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
          minLifeTime: se[0] / qe.e,
          maxLifeTime: se[1] / qe.e,
          minEmitPower: 14 * qe.e * .9,
          maxEmitPower: 14 * qe.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Qe[0], -1, Qe[0]],
          dir2: [Qe[1], -1, Qe[1]],
          colorGradients: ye([190, 210, 235], .6, .08, .9),
          blendMode: Me.i.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66031: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => ye
    });
    const Me = new WeakMap;

    function qe(ee) {
      let Pe = Me.get(ee);
      return Pe || (Pe = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, Me.set(ee, Pe)), Pe
    }

    function ye(ee, Pe) {
      const Ne = qe(ee);
      Ne.hidden !== Pe && (Ne.hidden = Pe, ee.hidden = Pe)
    }

    function Ye(ee, Pe, Ne) {
      const Me = qe(ee);
      Me.x === Pe && Me.y === Ne || (Me.x = Pe, Me.y = Ne, ee.style.translate = `${Pe}vw ${Ne}vh`)
    }
  },
  45398: (ee, Pe, Ne) => {
    function Me(ee) {
      return void 0 !== ee && null !== ee && ee > 0 ? ee : void 0
    }

    function qe(ee, Pe) {
      var Ne, qe;
      const ye = ee.msPerRound,
        Ye = Me(Pe.fireRate),
        te = void 0 === Ye ? void 0 : 60 / Ye * 1e3,
        le = null !== te && void 0 !== te ? te : ye,
        se = Me(Pe.fireRateWithHeldTouch),
        Qe = void 0 === se ? le : 60 / se * 1e3,
        xe = Me(Pe.cadenceMs),
        Re = null !== (Ne = null !== (qe = null !== xe && void 0 !== xe ? xe : te) && void 0 !== qe ? qe : ee.cadenceMs) && void 0 !== Ne ? Ne : ye,
        Le = void 0 !== (me = Pe.equipDelay) && null !== me && me >= 0 ? me : void 0;
      var me;
      const he = Pe => null !== Le && void 0 !== Le ? Le : Pe || void 0 !== xe ? void 0 : ee.equipDelay;
      return {
        mouseMs: le,
        touchMs: Qe,
        cadenceMs: Re,
        mouseEquipDelay: he(void 0 !== Ye),
        touchEquipDelay: he(void 0 !== Ye || void 0 !== se)
      }
    }

    function ye(ee, Pe) {
      return Pe ? ee.touchMs : ee.mouseMs
    }
    Ne.d(Pe, {
      d: () => le,
      f: () => te,
      j: () => se,
      l: () => Ye,
      m: () => Qe,
      n: () => xe,
      o: () => ye,
      s: () => qe
    });
    const Ye = 1e3 / Ne(923).d.clientTicksPerSecond / 2,
      te = 70,
      le = 50,
      se = 1.2;
    class Qe {
      constructor(ee) {
        this.catchUpMs = ee, this.next = 0, this.restart = !0
      }
      arm(ee) {
        this.next = ee, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(ee) {
        return function(ee, Pe) {
          return Pe > ee - Ye
        }(this.next, ee)
      }
      fired(ee, Pe, Ne) {
        const Me = this.restart ? ee : function(ee, Pe, Ne, Me, qe) {
          return !qe || Pe - ee > Math.max(Ne, Me) ? Math.max(ee, Pe) : Math.max(ee, Pe - (Me - Ye))
        }(this.next, ee, Pe, this.catchUpMs, Ne);
        return this.follow(Me, Pe), Me
      }
      follow(ee, Pe) {
        this.next = ee + Pe, this.restart = !1
      }
    }

    function xe(ee, Pe, Ne) {
      const Me = Ne - .9 * ee.cadenceMs,
        qe = Pe ? ee.touchEquipDelay : ee.mouseEquipDelay;
      return {
        firstShotDue: void 0 === qe ? Me + ye(ee, Pe) + Ye : Ne + Math.max(qe, Ye),
        soundLastRoundFired: Me
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);