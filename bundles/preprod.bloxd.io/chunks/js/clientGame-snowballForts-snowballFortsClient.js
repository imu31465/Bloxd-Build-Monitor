export const id = 35;
export const ids = [35];
export const modules = {
  64303: (rr, Wr, or) => {
    function mr(rr, Wr, or) {
      var mr;
      const {
        width: xr,
        height: Vr
      } = or, Zr = null !== (mr = rr.text) && void 0 !== mr ? mr : rr, dr = (Zr.x / 100 - .5) * xr, Rr = (Zr.y / 100 - .5) * Vr, gr = xr / 2 - Wr.x;
      if (null !== rr.text && Math.abs(dr) <= gr && Rr >= Wr.top - Vr / 2 && Rr <= Vr / 2 - Wr.bottom) return {
        x: Zr.x,
        y: Zr.y
      };
      const Xr = Math.min(0 === dr ? 1 / 0 : gr / Math.abs(dr), Rr > 0 ? (Vr / 2 - Wr.bottom) / Rr : Rr < 0 ? (Wr.top - Vr / 2) / Rr : 1 / 0);
      return !Number.isFinite(Xr) || Xr < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + dr * Xr / xr * 100,
        y: 50 + Rr * Xr / Vr * 100
      }
    }
    or.d(Wr, {
      b: () => mr
    })
  },
  63976: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr
    });
    const mr = 1e3;

    function xr(rr, Wr) {
      const or = performance.now() + rr;
      return 0 !== Wr && Math.abs(or - Wr) < mr ? Wr : or
    }
  },
  64651: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => uW
    });
    let mr = function(rr) {
      return rr[rr.Info = 0] = "Info", rr[rr.Own = 1] = "Own", rr[rr.Present = 2] = "Present", rr[rr.Urgent = 3] = "Urgent", rr
    }({});
    const xr = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      Vr = 2.5,
      Zr = 1500,
      dr = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Rr = or(68),
      gr = or(3976),
      Xr = or(64402),
      nr = or(64410),
      Sr = or(1247),
      Er = or.n(Sr),
      Br = or(40486),
      Nr = or(1329),
      Ur = or(37595),
      zr = or(1725);

    function Dr(rr, Wr) {
      (0, Rr.useLayoutEffect)((() => {
        if (!Wr) return;
        const or = document.documentElement.classList;
        return or.add(rr), () => {
          or.remove(rr)
        }
      }), [rr, Wr])
    }
    var pr = or(40518),
      Kr = or(25),
      Lr = or(37),
      lr = or(63976);
    const Qr = 180,
      Fr = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function ar(rr, Wr, or) {
      const [, , ...mr] = rr;
      return [Wr, or, ...mr]
    }

    function Cr(rr, Wr, or) {
      const mr = JSON.stringify(Wr.wire[1]),
        xr = rr.waiting.filter((rr => JSON.stringify(rr.wire[1]) !== mr)),
        Vr = Wr.wire[5],
        Zr = xr.findIndex((rr => rr.wire[5] < Vr)),
        dr = -1 === Zr ? [...xr, Wr] : [...xr.slice(0, Zr), Wr, ...xr.slice(Zr)];
      if (dr.length > 4) {
        const rr = dr[dr.length - 1].wire[5];
        dr.splice(dr.findIndex((Wr => Wr.wire[5] === rr)), 1)
      }
      const {
        plate: Rr
      } = rr, gr = null !== Rr && Rr.until > or ? {
        ...Rr,
        until: Math.max(or, Math.min(Rr.until, rr.plateShownAt + 1800))
      } : Rr;
      return {
        ...rr,
        plate: gr,
        waiting: dr
      }
    }

    function Ar(rr, Wr) {
      let or = rr;
      if (or.big && Wr >= or.big.until + Qr && (or = {
          ...or,
          big: null
        }), or.plate && Wr < or.plate.until + Qr) return or;
      const mr = or.waiting.filter((rr => Wr - rr.at < 8e3));
      if (0 === mr.length) return null === or.plate && 0 === or.waiting.length ? or : {
        ...or,
        plate: null,
        waiting: []
      };
      const [xr, ...Vr] = mr, Zr = Vr.length > 0 ? Math.min(xr.wire[3], 1800) : xr.wire[3];
      return {
        ...or,
        plate: {
          ...xr,
          until: Wr + Zr
        },
        plateShownAt: Wr,
        waiting: Vr
      }
    }
    const fr = "fortsRoundChanged",
      wr = "fortsSelfChanged",
      Or = "fortsToastChanged",
      kr = "fortsMarkersChanged",
      hr = "fortsRoundEndChanged",
      cr = "fortsFrozenByChanged",
      br = "fortsItemChanged",
      Gr = "fortsBoardChanged",
      tr = "fortsIntroChanged",
      er = ["", !1, 0, 0, []],
      Ir = "snowballFortsHintsSeen";

    function vr() {
      var rr;
      return null !== (rr = Lr.g.getItem(Ir)) && void 0 !== rr ? rr : []
    }

    function Mr(rr) {
      var Wr;
      const or = rr[1][0];
      return null !== (Wr = xr.find((rr => rr === or))) && void 0 !== Wr ? Wr : null
    }
    class Jr {
      constructor() {
        this.round = {
          wire: ["none"],
          endsAt: 0
        }, this.self = {
          frozenEndsAt: 0,
          frozenMs: 1,
          thawing: !1,
          protectedEndsAt: 0
        }, this.toasts = Fr, this.intro = {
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
          wire: er,
          startsAt: 0
        }, this.toastKey = 0, this.toastTimer = 0
      }
      receiveRound(rr) {
        const Wr = "round" === rr[0] && "starting" !== rr[5] ? (0, lr.d)(rr[4], this.round.endsAt) : 0;
        this.round = {
          wire: rr,
          endsAt: Wr
        }, "round" === rr[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === rr[0] && this.receiveBoard(er), Kr.l.Un(fr, this.round, !0)
      }
      receiveSelf(rr) {
        let [, , Wr, or, mr] = rr;
        const xr = performance.now(),
          Vr = this.self.frozenEndsAt > xr;
        this.self = {
          frozenEndsAt: Wr > 0 ? xr + Wr : 0,
          frozenMs: Wr > 0 ? Vr ? this.self.frozenMs : Wr : 1,
          thawing: or,
          protectedEndsAt: mr > 0 ? xr + mr : 0
        }, Kr.l.Un(wr, this.self, !0)
      }
      receiveToast(rr) {
        const Wr = this.unseenOnly(rr);
        Wr && this.setToasts(function(rr, Wr, or, xr) {
          const Vr = {
            wire: Wr,
            key: or,
            at: xr,
            until: xr + Wr[3]
          };
          if ("big" === Wr[0]) {
            if (Wr[5] === mr.Urgent || xr - rr.lastBigAt >= 15e3) {
              const {
                big: Wr
              } = rr;
              return Ar({
                ...null !== Wr && Wr.until - xr > Wr.wire[3] / 2 && Wr.wire[5] !== mr.Urgent ? Cr(rr, {
                  ...Wr,
                  at: xr,
                  wire: ar(Wr.wire, "plate", Wr.wire[1])
                }, xr) : rr,
                big: Vr,
                lastBigAt: xr
              }, xr)
            }
            return Ar(Cr(rr, {
              ...Vr,
              wire: ar(Wr, "plate", Wr[1])
            }, xr), xr)
          }
          return Ar(Cr(rr, Vr, xr), xr)
        }(this.toasts, Wr, ++this.toastKey, performance.now()))
      }
      receiveIntro(rr) {
        let [Wr, or, mr, xr] = rr;
        this.intro = {
          map: Wr,
          isNew: or,
          modifier: mr,
          key: this.intro.key + 1,
          until: performance.now() + xr
        }, Kr.l.Un(tr, this.intro, !0)
      }
      receiveMarkers(rr) {
        this.markers = rr, this.markersAt = performance.now(), Kr.l.Un(kr, this.markers, !0)
      }
      receiveRoundEnd(rr) {
        const Wr = "roundEnd" === rr[0] ? performance.now() + rr[6] : 0;
        this.roundEnd = {
          wire: rr,
          key: this.roundEnd.key + 1,
          closesAt: Wr
        }, Kr.l.Un(hr, this.roundEnd, !0)
      }
      receiveItem(rr) {
        let [Wr, or, mr, xr] = rr;
        this.item = {
          item: Wr,
          charges: or,
          endsAt: performance.now() + mr,
          ms: Math.max(1, xr)
        }, Kr.l.Un(br, this.item, !0)
      }
      receiveBoard(rr) {
        this.board = {
          wire: rr,
          startsAt: (0, lr.d)(rr[2], this.board.startsAt)
        }, Kr.l.Un(Gr, this.board, !0)
      }
      receiveFrozenBy(rr) {
        this.frozenBy = rr, Kr.l.Un(cr, this.frozenBy, !0)
      }
      unseenOnly(rr) {
        const Wr = Mr(rr);
        return Wr && vr().includes(Wr) ? "warmGot" === Wr ? ar(rr, rr[0], ["warmReady"]) : null : rr
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(rr) {
        var Wr;
        window.clearTimeout(this.toastTimer);
        const {
          plate: or
        } = rr;
        or && or.key !== (null === (Wr = this.toasts.plate) || void 0 === Wr ? void 0 : Wr.key) && function(rr) {
          const Wr = Mr(rr),
            or = vr();
          Wr && !or.includes(Wr) && Lr.g.setItem(Ir, [...or, Wr])
        }(or.wire), rr !== this.toasts && (this.toasts = rr, Kr.l.Un(Or, this.toasts, !0));
        const mr = function(rr) {
          const Wr = [rr.big, rr.plate].filter((rr => null !== rr)).map((rr => rr.until + Qr));
          return Wr.length > 0 ? Math.min(...Wr) : null
        }(rr);
        null !== mr && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(Ar(this.toasts, performance.now()))
        }), Math.max(0, mr - performance.now())))
      }
    }
    const qr = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Hr = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      ur = {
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
      Tr = {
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
      Yr = {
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
      sr = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      yr = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function ir(rr) {
      return rr.length > 12 ? `${rr.slice(0,12)}\u2026` : rr
    }
    var Pr = or(1425);

    function jr(rr) {
      let {
        className: Wr
      } = rr;
      return (0, Pr.jsx)("svg", {
        className: Wr,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Pr.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((rr => (0, Pr.jsxs)("g", {
            transform: `rotate(${rr})`,
            children: [(0, Pr.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Pr.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Pr.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, rr)))
        })
      })
    }

    function rW(rr) {
      let {
        className: Wr
      } = rr;
      return (0, Pr.jsxs)("svg", {
        className: Wr,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Pr.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Pr.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Pr.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Pr.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Pr.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Pr.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Pr.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function WW(rr) {
      let {
        className: Wr
      } = rr;
      return (0, Pr.jsxs)("svg", {
        className: Wr,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Pr.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Pr.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Pr.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Pr.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function oW(rr) {
      let {
        className: Wr
      } = rr;
      return (0, Pr.jsx)("svg", {
        className: Wr,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Pr.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const mW = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      xW = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      VW = (0, Rr.memo)((function(rr) {
        let {
          store: Wr
        } = rr;
        const {
          t: or
        } = (0, Nr.v)(), mr = (0, zr.i)(hr, Wr.roundEnd), xr = Math.max(0, Math.ceil((0, pr.g)(mr.closesAt))), Vr = "roundEnd" === mr.wire[0];
        if (Dr("FortsStateRoundOver", Vr), !Vr) return null;
        const [, Zr, dr, Rr, gr, Xr, , nr, Sr, Br] = mr.wire;
        return (0, Pr.jsxs)("div", {
          className: Er()("FortsRoundEnd", `Result-${Zr}`, dr && `Winner-${dr}`),
          children: [(0, Pr.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, Pr.jsx)("div", {
              className: "FortsRibbon",
              children: (0, Pr.jsx)("span", {
                children: or(mW[Zr])
              })
            })
          }), dr && (0, Pr.jsx)("div", {
            className: "FortsRoundEndSub",
            children: or("snowballFortsHud:teamWins", {
              team: or(qr[dr])
            })
          }), (0, Pr.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, Pr.jsx)(jr, {
              className: "FortsRoundEndCrest Ice"
            }), (0, Pr.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, Pr.jsx)("i", {
                style: {
                  width: Rr / gr * 100 + "%"
                }
              }), (0, Pr.jsx)("b", {
                style: {
                  left: Rr / gr * 100 + "%"
                }
              })]
            }), (0, Pr.jsx)(rW, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, Pr.jsx)("div", {
            className: "FortsRoundEndYou",
            children: or("snowballFortsHud:youStats", {
              freezes: Sr,
              thaws: Br
            })
          }), Xr.length > 0 && (0, Pr.jsx)("div", {
            className: "FortsAwards",
            children: Xr.map((rr => {
              let [Wr, mr, xr, Vr] = rr;
              return (0, Pr.jsxs)("div", {
                className: Er()("FortsAward", `Team-${Vr}`),
                children: [(0, Pr.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: or(xW[Wr].title)
                }), (0, Pr.jsx)("div", {
                  className: Er()("FortsAwardName", {
                    Long: mr.length > 14
                  }),
                  children: mr
                }), (0, Pr.jsx)("div", {
                  className: "FortsAwardValue",
                  children: or(xW[Wr].count, {
                    count: xr
                  })
                })]
              }, Wr)
            }))
          }), (0, Pr.jsxs)("div", {
            className: "FortsNextRound",
            children: [or("snowballFortsHud:toLobby", {
              seconds: xr
            }), nr && (0, Pr.jsx)("b", {
              children: or("snowballFortsHud:nextMap", {
                map: nr
              })
            })]
          })]
        }, mr.key)
      }));
    var ZW = or(20),
      dW = or(1667);
    const RW = {
      gift: {
        Icon: WW,
        fill: "Gold"
      },
      crate: {
        Icon: function(rr) {
          let {
            className: Wr
          } = rr;
          return (0, Pr.jsxs)("svg", {
            className: Wr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Pr.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Pr.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Pr.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Pr.jsx)("rect", {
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
        Icon: function(rr) {
          let {
            className: Wr
          } = rr;
          return (0, Pr.jsxs)("svg", {
            className: Wr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Pr.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Pr.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Pr.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Pr.jsx)("path", {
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
        Icon: function(rr) {
          let {
            className: Wr
          } = rr;
          return (0, Pr.jsxs)("svg", {
            className: Wr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Pr.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Pr.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Pr.jsx)("path", {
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
        Icon: function(rr) {
          let {
            className: Wr
          } = rr;
          return (0, Pr.jsxs)("svg", {
            className: Wr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Pr.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Pr.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Pr.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Pr.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Pr.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Pr.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Pr.jsx)("circle", {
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
        Icon: function(rr) {
          let {
            className: Wr
          } = rr;
          return (0, Pr.jsxs)("svg", {
            className: Wr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Pr.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Pr.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Pr.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Pr.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Pr.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Pr.jsx)("circle", {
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
        Icon: function(rr) {
          let {
            className: Wr
          } = rr;
          return (0, Pr.jsxs)("svg", {
            className: Wr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Pr.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Pr.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: jr,
        fill: "Ice"
      },
      snowman: {
        Icon: rW,
        fill: "Ice"
      },
      star: {
        Icon: oW,
        fill: "Pine"
      },
      wall: {
        Icon: function(rr) {
          let {
            className: Wr
          } = rr;
          return (0, Pr.jsxs)("svg", {
            className: Wr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Pr.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Pr.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function gW(rr) {
      let {
        icon: Wr,
        className: or
      } = rr;
      if (!Wr || !(Wr in RW)) return null;
      const {
        Icon: mr,
        fill: xr
      } = RW[Wr];
      return (0, Pr.jsx)("div", {
        className: `FortsBadge Fill-${xr}${or?` ${or}`:""}`,
        children: (0, Pr.jsx)(mr, {})
      })
    }
    const XW = "snowballFortsIntroShown";

    function nW(rr) {
      var Wr;
      const or = (0, zr.i)(tr, rr.intro),
        [mr, xr] = (0, Rr.useState)(null);
      (0, Rr.useEffect)((() => {
        var rr;
        const Wr = performance.now();
        if (or.until <= Wr) return;
        const mr = null !== (rr = Lr.g.getItem(XW)) && void 0 !== rr ? rr : 0;
        Lr.g.setItem(XW, mr + 1);
        const Vr = mr < 3;
        xr({
          view: or,
          card: Vr,
          until: Vr ? Wr + 11e3 : or.until,
          closableAt: Wr + 1e3
        })
      }), [or]);
      return {
        shown: function(rr) {
          const [, Wr] = (0, Rr.useState)(0);
          return (0, Rr.useEffect)((() => {
            const or = rr - performance.now();
            if (or <= 0) return;
            const mr = window.setTimeout((() => {
              Wr((rr => rr + 1))
            }), or);
            return () => {
              window.clearTimeout(mr)
            }
          }), [rr]), rr > performance.now()
        }(null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.until) && void 0 !== Wr ? Wr : 0) ? mr : null,
        close: (0, Rr.useCallback)((() => {
          xr(null)
        }), [])
      }
    }

    function SW(rr) {
      let {
        view: Wr
      } = rr;
      const {
        t: or
      } = (0, Nr.v)();
      return (0, Pr.jsxs)(Pr.Fragment, {
        children: [Wr.map, Wr.isNew && (0, Pr.jsx)("span", {
          className: "FortsNewMap",
          children: or("clientGameLobby:new")
        }), Wr.modifier && `${Wr.map?" \xb7 ":""}${or(ur[Wr.modifier].name)}`]
      })
    }

    function EW(rr) {
      var Wr, or;
      let {
        shown: mr,
        team: xr,
        close: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Nr.v)(), {
        isTouchScreen: dr
      } = (0, ZW.s)(["isTouchScreen"]), gr = (0, dW.v)(), [Xr, nr] = (0, Rr.useState)(null), {
        top: Sr
      } = (0, Ur.G)(Xr), Br = null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.card) && void 0 !== Wr && Wr;
      Dr("FortsStateIntro", Br);
      const zr = null !== (or = null === mr || void 0 === mr ? void 0 : mr.closableAt) && void 0 !== or ? or : 0;
      if ((0, Rr.useEffect)((() => {
          if (!Br) return;
          const rr = () => {
            performance.now() >= zr && Vr()
          };
          return window.addEventListener("pointerdown", rr, !0), () => {
            window.removeEventListener("pointerdown", rr, !0)
          }
        }), [Br, zr, Vr]), !Br || !mr) return null;
      const pr = Boolean(mr.view.map || mr.view.modifier);
      return (0, Pr.jsxs)("div", {
        ref: nr,
        className: Er()("FortsIntro", `Team-${xr}`),
        style: null === Sr ? void 0 : {
          top: `max(${Sr}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [pr && (0, Pr.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, Pr.jsx)(SW, {
            view: mr.view
          })
        }), (0, Pr.jsx)("div", {
          className: "FortsIntroLead",
          children: Zr("snowballFortsHud:youreOn")
        }), (0, Pr.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === xr ? (0, Pr.jsx)(jr, {
            className: "FortsIntroCrest"
          }) : (0, Pr.jsx)(rW, {
            className: "FortsIntroCrest"
          }), Zr(qr[xr])]
        }), (0, Pr.jsx)("div", {
          className: "FortsIntroGoal",
          children: Zr("snowballFortsHud:introGoal")
        }), (0, Pr.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Pr.jsx)(NW, {
            icon: "snowflake",
            text: Zr("snowballFortsHud:stepThrow")
          }), (0, Pr.jsx)(NW, {
            icon: "wall",
            text: Zr("snowballFortsHud:stepBuild")
          }), (0, Pr.jsx)(NW, {
            icon: "snowman",
            text: Zr("snowballFortsHud:stepThaw")
          })]
        }), !gr && (0, Pr.jsx)("div", {
          className: "FortsIntroClose",
          children: Zr(dr ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, mr.view.key)
    }

    function BW(rr) {
      let {
        shown: Wr,
        team: or
      } = rr;
      const {
        t: mr
      } = (0, Nr.v)();
      if (!Wr || Wr.card) return null;
      const xr = Boolean(Wr.view.map || Wr.view.modifier);
      return (0, Pr.jsxs)("div", {
        className: Er()("FortsTeamChip", `Team-${or}`),
        children: ["Ice" === or ? (0, Pr.jsx)(jr, {
          className: "FortsTeamChipCrest"
        }) : (0, Pr.jsx)(rW, {
          className: "FortsTeamChipCrest"
        }), (0, Pr.jsx)("b", {
          children: mr(qr[or])
        }), xr && (0, Pr.jsx)("span", {
          children: (0, Pr.jsx)(SW, {
            view: Wr.view
          })
        })]
      }, Wr.view.key)
    }

    function NW(rr) {
      let {
        icon: Wr,
        text: or
      } = rr;
      return (0, Pr.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Pr.jsx)(gW, {
          icon: Wr,
          className: "FortsStepBadge"
        }), (0, Pr.jsx)("span", {
          children: or
        })]
      })
    }
    var UW = or(63983),
      zW = or(63986);

    function DW(rr) {
      let {
        store: Wr,
        roundOver: or
      } = rr;
      const {
        t: mr
      } = (0, Nr.v)(), {
        wire: xr,
        startsAt: Vr
      } = (0, zr.i)(Gr, Wr.board), [Zr, dr, , Rr] = xr, gr = Rr > 0;
      return !Zr || or && !gr ? null : (0, Pr.jsx)(UW.c, {
        status: (0, Pr.jsx)(zW.g, {
          waiting: gr,
          waitingFor: Rr,
          startsAt: Vr,
          lead: (0, Pr.jsxs)(Pr.Fragment, {
            children: [Zr, dr && (0, Pr.jsx)("span", {
              className: "FortsNewMap",
              children: mr("clientGameLobby:new")
            })]
          })
        }),
        cards: null
      })
    }

    function pW(rr) {
      let {
        store: Wr
      } = rr;
      const {
        t: or
      } = (0, Nr.v)(), mr = (0, zr.i)(Gr, Wr.board).wire[4];
      return 0 === mr.length ? null : (0, Pr.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, Pr.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Pr.jsx)(oW, {
            className: "FortsStarBoardIcon"
          }), or("snowballFortsHud:starBoard")]
        }), mr.map(((rr, Wr) => {
          let [or, mr] = rr;
          return (0, Pr.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Pr.jsx)("b", {
              children: Wr + 1
            }), (0, Pr.jsx)("span", {
              children: or
            }), (0, Pr.jsxs)("em", {
              children: ["\u2b50 ", mr]
            })]
          }, or)
        })), (0, Pr.jsx)("div", {
          className: "FortsStarBoardHint",
          children: or("snowballFortsHud:starBoardHint")
        })]
      })
    }
    const KW = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function LW(rr) {
      let {
        store: Wr
      } = rr;
      const {
        t: or
      } = (0, Nr.v)(), mr = (0, zr.i)(br, Wr.item), xr = (0, pr.g)(mr.endsAt);
      if (!mr.item || xr <= 0) return null;
      const Vr = dr[mr.item];
      return (0, Pr.jsxs)("div", {
        className: Er()("FortsItemChip", `Item-${mr.item}`),
        children: [(0, Pr.jsx)(gW, {
          icon: mr.item,
          className: "FortsItemBadge"
        }), (0, Pr.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Pr.jsxs)("div", {
            className: "FortsItemName",
            children: [or(Hr[mr.item]), Vr > 0 && (0, Pr.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Vr
              }, ((rr, Wr) => (0, Pr.jsx)("i", {
                className: Er()({
                  Spent: Wr >= mr.charges
                })
              }, Wr)))
            })]
          }), (0, Pr.jsx)("div", {
            className: "FortsItemHint",
            children: or(KW[mr.item])
          }), (0, Pr.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Pr.jsx)("i", {
              style: {
                animationDuration: `${mr.ms}ms`,
                animationDelay: `${Math.round(1e3*xr-mr.ms)}ms`
              }
            })
          })]
        })]
      }, `${mr.item}${mr.endsAt}`)
    }
    const lW = (0, Rr.forwardRef)((function(rr, Wr) {
        let {
          item: or
        } = rr;
        const {
          t: mr
        } = (0, Nr.v)(), {
          Icon: xr,
          fill: Vr
        } = RW[or && or in RW ? or : "crate"];
        return (0, Pr.jsxs)("div", {
          ref: Wr,
          className: "FortsMarker Kind-crate",
          children: [(0, Pr.jsx)("div", {
            className: `FortsCrateBadge Fill-${Vr}`,
            children: (0, Pr.jsx)(xr, {
              className: "FortsMarkerIcon"
            })
          }), (0, Pr.jsx)("span", {
            children: mr(or && or in Hr ? Hr[or] : "snowballFortsHud:grab")
          })]
        })
      })),
      QW = "--fortsTopBarBottom",
      FW = 2 * Math.PI * 15;

    function aW(rr) {
      let {
        store: Wr,
        reticle: or,
        markers: mr
      } = rr;
      const xr = (0, zr.i)(fr, Wr.round),
        Vr = (0, zr.i)(wr, Wr.self),
        Zr = (0, zr.i)(Or, Wr.toasts),
        dr = (0, zr.i)(kr, Wr.markers),
        Rr = (0, zr.i)(cr, Wr.frozenBy),
        gr = "roundEnd" === (0, zr.i)(hr, Wr.roundEnd).wire[0],
        Xr = "round" === xr.wire[0] ? xr.wire[1] : null,
        nr = nW(Wr);
      return (0, Pr.jsxs)(Pr.Fragment, {
        children: [(0, Pr.jsx)(OW, {
          wire: dr,
          markers: mr
        }), (0, Pr.jsx)(wW, {
          self: Vr,
          frozenByName: Rr[0],
          markers: mr
        }), (0, Pr.jsx)(fW, {
          reticle: or
        }), Xr && (0, Pr.jsx)(EW, {
          shown: nr.shown,
          team: Xr,
          close: nr.close
        }), (0, Pr.jsx)(VW, {
          store: Wr
        }), (0, Pr.jsx)(kW, {
          toast: Zr.big,
          className: "FortsBig"
        }), !gr && (0, Pr.jsx)(CW, {
          round: xr,
          markers: mr,
          intro: nr.shown
        }), !Xr && (0, Pr.jsx)(DW, {
          store: Wr,
          roundOver: gr
        }), !Xr && !gr && (0, Pr.jsx)(pW, {
          store: Wr
        }), (0, Pr.jsxs)(Br.d, {
          children: [(0, Pr.jsx)(LW, {
            store: Wr
          }), (0, Pr.jsx)(kW, {
            toast: Zr.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const CW = (0, Rr.memo)((function(rr) {
      let {
        round: Wr,
        markers: or,
        intro: mr
      } = rr;
      const {
        t: xr
      } = (0, Nr.v)(), [Vr, Zr] = (0, Rr.useState)(null), {
        top: dr
      } = (0, Ur.G)(Vr), gr = "round" === Wr.wire[0] ? Wr.wire[5] : null;
      if ((0, Rr.useLayoutEffect)((() => {
          if (!Vr) return;
          const rr = Vr.querySelector(".FortsClock"),
            Wr = () => {
              var Wr, mr;
              const xr = (null !== rr && void 0 !== rr ? rr : Vr).getBoundingClientRect().bottom;
              or.setTopBarBottom(xr), or.refreshRootFont();
              const Zr = null !== (Wr = null === (mr = Vr.offsetParent) || void 0 === mr ? void 0 : mr.getBoundingClientRect().top) && void 0 !== Wr ? Wr : 0;
              document.documentElement.style.setProperty(QW, `${Math.ceil(xr-Zr)}px`)
            };
          Wr();
          const mr = new ResizeObserver(Wr);
          return mr.observe(Vr), null === rr || void 0 === rr || rr.addEventListener("transitionend", Wr), rr && mr.observe(rr), () => {
            mr.disconnect(), null === rr || void 0 === rr || rr.removeEventListener("transitionend", Wr), or.setTopBarBottom(0), document.documentElement.style.removeProperty(QW)
          }
        }), [Vr, dr, gr, or]), "round" !== Wr.wire[0]) return null;
      const [, Xr, nr, Sr, , Br] = Wr.wire, zr = nr / Sr * 100;
      return (0, Pr.jsxs)("div", {
        ref: Zr,
        className: Er()("FortsTopBar", `You-${Xr}`, `Phase-${Br}`),
        style: null === dr ? void 0 : {
          top: dr
        },
        children: [(0, Pr.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Pr.jsx)(jr, {
            className: "FortsCrestIcon"
          }), (0, Pr.jsx)("span", {
            children: xr("snowballFortsHud:ice")
          }), "Ice" === Xr && (0, Pr.jsx)("em", {
            children: xr("snowballFortsHud:you")
          })]
        }), (0, Pr.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Pr.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${zr}%`
            }
          }), (0, Pr.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${zr}%`
            }
          }, nr)]
        }), (0, Pr.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Pr.jsx)(rW, {
            className: "FortsCrestIcon"
          }), (0, Pr.jsx)("span", {
            children: xr("snowballFortsHud:snow")
          }), "Snow" === Xr && (0, Pr.jsx)("em", {
            children: xr("snowballFortsHud:you")
          })]
        }), (0, Pr.jsx)(AW, {
          round: Wr
        }), (0, Pr.jsx)(BW, {
          shown: mr,
          team: Xr
        })]
      })
    }));

    function AW(rr) {
      let {
        round: Wr
      } = rr;
      const {
        t: or
      } = (0, Nr.v)(), mr = Math.max(0, Math.ceil((0, pr.g)(Wr.endsAt)));
      if ("round" !== Wr.wire[0]) return null;
      const xr = Wr.wire[5],
        Vr = "starting" === xr ? Math.ceil(Wr.wire[4] / 1e3) : mr,
        Zr = "starting" !== xr && mr <= 10;
      return (0, Pr.jsxs)("div", {
        className: Er()("FortsClock", {
          Urgent: Zr
        }),
        children: ["blizzard" === xr && (0, Pr.jsx)("span", {
          className: "FortsClockTag",
          children: or("snowballFortsHud:blizzard")
        }), "suddenDeath" === xr && (0, Pr.jsx)("span", {
          className: "FortsClockTag",
          children: or("snowballFortsHud:suddenDeath")
        }), (0, Pr.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Vr / 60), ":", String(Vr % 60).padStart(2, "0")]
        }, Zr ? Vr : "time")]
      })
    }
    const fW = (0, Rr.memo)((function(rr) {
      let {
        reticle: Wr
      } = rr;
      return (0, Pr.jsxs)("div", {
        className: "FortsReticle",
        ref: Wr.bindElement,
        children: [(0, Pr.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Pr.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Pr.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: FW
            }
          }), (0, Pr.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Pr.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Pr.jsx)(jr, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function wW(rr) {
      let {
        self: Wr,
        frozenByName: or,
        markers: mr
      } = rr;
      const {
        t: xr
      } = (0, Nr.v)(), Vr = (0, pr.g)(Wr.frozenEndsAt), Zr = 0 !== Wr.frozenEndsAt && Vr > 0, dr = (0, pr.g)(Wr.protectedEndsAt) > 0 && 0 !== Wr.protectedEndsAt;
      return Dr("FortsStateFrozen", Zr), Zr ? (0, Pr.jsxs)("div", {
        className: Er()("FortsFrozen", {
          Thawing: Wr.thawing
        }),
        children: [(0, Pr.jsx)("div", {
          className: "FortsFrost"
        }), (0, Pr.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Pr.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Pr.jsx)(jr, {
              className: "FortsFrozenIcon"
            }), xr("snowballFortsHud:frozen")]
          }), or && (0, Pr.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Pr.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: mr.bindArrow,
              children: "\u25b2"
            }), xr("snowballFortsHud:frozenBy", {
              name: ir(or)
            })]
          }), (0, Pr.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Pr.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Pr.jsx)("i", {
                style: {
                  animationDuration: `${Wr.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Vr-Wr.frozenMs)}ms`
                }
              }, Wr.frozenEndsAt)
            }), (0, Pr.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Vr)
            })]
          }), (0, Pr.jsx)("div", {
            className: "FortsFrozenHint",
            children: Wr.thawing ? xr("snowballFortsHud:thawing") : xr("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : dr ? (0, Pr.jsx)("div", {
        className: "FortsSafe",
        children: xr("snowballFortsHud:safe")
      }) : null
    }
    const OW = (0, Rr.memo)((function(rr) {
      let {
        wire: Wr,
        markers: or
      } = rr;
      const {
        t: mr
      } = (0, Nr.v)();
      return (0, Pr.jsxs)("div", {
        ref: or.bindRoot,
        className: "FortsMarkers",
        children: [(0, Pr.jsxs)("div", {
          ref: or.bindThawBar,
          className: "FortsThawBar",
          children: [(0, Pr.jsx)("span", {
            children: mr("snowballFortsHud:thawingFriend")
          }), (0, Pr.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, Pr.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, Pr.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, Pr.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: Wr.map(((rr, Wr) => {
            let [mr] = rr;
            return "frozenFriend" === mr ? (0, Pr.jsxs)("g", {
              ref: or.bindRing(Wr),
              children: [(0, Pr.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, Pr.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${mr}${Wr}`) : null
          }))
        }), Wr.map(((rr, Wr) => {
          let [xr, , , , Vr, , Zr] = rr;
          return "streak" === xr ? (0, Pr.jsxs)("div", {
            ref: or.bindMarker(Wr),
            className: "FortsMarker Kind-streak",
            children: [(0, Pr.jsx)(oW, {
              className: "FortsMarkerIcon"
            }), (0, Pr.jsx)("span", {
              children: mr("snowballFortsHud:streak", {
                count: Vr
              })
            })]
          }, `${xr}${Wr}`) : "crate" === xr ? (0, Pr.jsx)(lW, {
            ref: or.bindMarker(Wr),
            item: null !== Zr && void 0 !== Zr ? Zr : ""
          }, `${xr}${Wr}`) : "present" === xr ? (0, Pr.jsxs)("div", {
            ref: or.bindMarker(Wr),
            className: "FortsMarker Kind-present",
            children: [(0, Pr.jsx)(WW, {
              className: "FortsMarkerIcon"
            }), (0, Pr.jsx)("span", {
              children: mr("snowballFortsHud:grab")
            })]
          }, `${xr}${Wr}`) : (0, Pr.jsxs)("div", {
            ref: or.bindMarker(Wr),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, Pr.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, Pr.jsx)(jr, {
                className: "FortsMarkerIcon"
              }), (0, Pr.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, Pr.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, Pr.jsx)("span", {
              className: "FortsThawOut",
              children: mr("snowballFortsHud:thaw")
            }), (0, Pr.jsx)("span", {
              className: "FortsThawBlocked",
              children: mr("snowballFortsHud:thawBlocked")
            }), (0, Pr.jsxs)("span", {
              className: "FortsThawIn",
              children: [mr("snowballFortsHud:thawStay"), " ", (0, Pr.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${xr}${Wr}`)
        }))]
      })
    }));

    function kW(rr) {
      let {
        toast: Wr,
        className: or
      } = rr;
      const {
        t: mr
      } = (0, Nr.v)(), xr = function(rr) {
        const [, Wr] = (0, Rr.useState)(0);
        (0, Rr.useEffect)((() => {
          if (!rr) return;
          const or = [rr.until, rr.until + Qr].map((rr => window.setTimeout((() => {
            Wr((rr => rr + 1))
          }), Math.max(0, rr - performance.now()))));
          return () => {
            for (const rr of or) window.clearTimeout(rr)
          }
        }), [rr]);
        const or = performance.now();
        if (!rr || or >= rr.until + Qr) return "hidden";
        return or >= rr.until ? "leaving" : "shown"
      }(Wr);
      if ("hidden" === xr || !Wr) return null;
      const [, Vr, Zr, , dr] = Wr.wire, {
        title: gr,
        detail: Xr
      } = function(rr, Wr) {
        switch (Wr[0]) {
          case "countdown":
            return {
              title: String(Wr[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: rr(Tr[Wr[1]].title), detail: rr("snowballFortsHud:toastMomentSoon", {
                seconds: Wr[2]
              })
            };
          case "moment":
            return {
              title: rr(Tr[Wr[1]].title), detail: rr(Tr[Wr[1]].detail)
            };
          case "modifier": {
            const or = ur[Wr[1]];
            return {
              title: rr("snowballFortsHud:toastModifier", {
                name: rr(or.name)
              }),
              detail: rr(or.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: rr("streakLost" === Wr[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: rr("snowballFortsHud:toastStreakEnded", {
                by: ir(Wr[1]),
                name: ir(Wr[2]),
                rows: Wr[3]
              })
            };
          case "streakYou":
            return {
              title: rr("snowballFortsHud:toastStreakYou", {
                count: Wr[1]
              }), detail: rr("snowballFortsHud:toastStreakYouDetail")
            };
          case "streakEnemy":
            return {
              title: rr("snowballFortsHud:toastStreakEnemy", {
                name: ir(Wr[1])
              }), detail: rr("snowballFortsHud:toastStreakEnemyDetail", {
                rows: Wr[2]
              })
            };
          case "crateDrop":
            return {
              title: Wr[1] ? rr("snowballFortsHud:toastCrateFor", {
                team: rr(qr[Wr[1]])
              }) : rr("snowballFortsHud:toastCrateDrop"), detail: rr(Wr[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: rr("snowballFortsHud:toastAlreadyHaveItem", {
                item: rr(Hr[Wr[1]])
              }), detail: rr("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: rr(sr[Wr[0]], {
                item: rr(Hr[Wr[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: rr("snowballFortsHud:toastEnemyHasItem", {
                name: ir(Wr[1]),
                item: rr(Hr[Wr[2]])
              }), detail: rr("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === Wr[1] ? rr("snowballFortsHud:toastMistletoeThawedOne") : rr("snowballFortsHud:toastMistletoeThawedMany", {
                count: Wr[1]
              }), detail: rr("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return Wr[2] ? {
              title: rr("snowballFortsHud:toastPresentForYou"),
              detail: rr("snowballFortsHud:toastPresentGrab", {
                rows: Wr[3]
              })
            } : {
              title: rr("snowballFortsHud:toastPresentFor", {
                team: rr(qr[Wr[1]])
              }),
              detail: rr("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: rr("snowballFortsHud:toastGotPresent"), detail: rr("snowballFortsHud:toastPresentMoves", {
                rows: Wr[1]
              })
            };
          case "almostThere":
            return {
              title: rr("snowballFortsHud:toastAlmostThere"), detail: rr("snowballFortsHud:toastPushInto", {
                team: rr(qr[Wr[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [or, mr] = yr[Wr[0]];
            return {
              title: rr(or, {
                name: ir(Wr[1])
              }),
              detail: rr(mr)
            }
          }
          default: {
            const [or, mr] = Yr[Wr[0]];
            return {
              title: rr(or),
              detail: mr ? rr(mr) : ""
            }
          }
        }
      }(mr, Vr), nr = (0, Pr.jsxs)("div", {
        className: Er()(or, `Tone-${Zr}`, {
          Leaving: "leaving" === xr,
          HasIcon: !!dr
        }),
        children: [(0, Pr.jsx)(gW, {
          icon: dr,
          className: `${or}Badge`
        }), (0, Pr.jsxs)("div", {
          className: `${or}Text`,
          children: [(0, Pr.jsx)("div", {
            className: `${or}Title`,
            children: gr
          }), Xr && (0, Pr.jsx)("div", {
            className: `${or}Detail`,
            children: Xr
          })]
        })]
      }, Wr.key);
      return "FortsPlate" === or ? (0, Pr.jsx)("div", {
        className: Er()("FortsPlateWrap", {
          Leaving: "leaving" === xr
        }),
        children: nr
      }, Wr.key) : nr
    }
    var hW = or(64064),
      cW = or(64303);
    const bW = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class GW {
      constructor(rr, Wr, or) {
        this.api = rr, this.localPlayerId = Wr, this.store = or, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = tW(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = rr => {
          this.bar = rr ? {
            root: rr,
            fill: rr.querySelector(".FortsThawBarFill"),
            seconds: rr.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = rr => {
          this.root = rr, this.shownSelfFrozen = !1
        }, this.bindArrow = rr => {
          this.arrow = rr, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.Dp = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = tW()
        }, window.addEventListener("resize", this.Dp)
      }
      bindMarker(rr) {
        let Wr = this.refs.get(rr);
        return Wr || (Wr = Wr => {
          this.shownFlags.delete(rr), this.shownEdgeDeg.delete(rr), Wr ? this.markers.set(rr, {
            marker: Wr,
            meter: Wr.querySelector(".FortsThawMeterFill"),
            seconds: Wr.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(rr)
        }, this.refs.set(rr, Wr)), Wr
      }
      bindRing(rr) {
        let Wr = this.ringRefs.get(rr);
        return Wr || (Wr = Wr => {
          Wr ? this.rings.set(rr, {
            group: Wr,
            paths: [...Wr.querySelectorAll("path")]
          }) : this.rings.delete(rr)
        }, this.ringRefs.set(rr, Wr)), Wr
      }
      setTopBarBottom(rr) {
        this.topBarBottom = rr
      }
      refreshRootFont() {
        this.rootFontPx = tW()
      }
      frame(rr) {
        const Wr = (50 - rr.screenBandPct.y) / 100 * this.viewport.height,
          or = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Wr
          },
          mr = this.api.checkValid(this.localPlayerId) ? this.api.GK(this.localPlayerId) : null,
          xr = performance.now(),
          Zr = this.store.self.frozenEndsAt > xr;
        this.root && Zr !== this.shownSelfFrozen && (this.shownSelfFrozen = Zr, this.root.classList.toggle("SelfFrozen", Zr)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((rr => {
          let [Wr] = rr;
          return "frozenFriend" === Wr
        })).length));
        let dr = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Rr = (this.touch ? 3 : 2.5) * this.rootFontPx,
          gr = this.store.markers.map(((rr, Wr) => Wr)).sort(((rr, Wr) => {
            var or, mr;
            return (null !== (or = bW[this.store.markers[rr][0]]) && void 0 !== or ? or : 9) - (null !== (mr = bW[this.store.markers[Wr][0]]) && void 0 !== mr ? mr : 9)
          }));
        for (const Xr of gr) {
          const [Wr, gr, nr, Sr, Er, Br] = this.store.markers[Xr], Nr = this.markers.get(Xr);
          if (!Nr) continue;
          this.target[0] = gr, this.target[1] = nr + 3.3, this.target[2] = Sr;
          const Ur = rr.projectWorldPosToViewport(this.target),
            zr = null !== Ur && void 0 !== Ur ? Ur : rr.projectWorldPosToScreenPos(this.target),
            Dr = (0, cW.b)({
              x: zr.x,
              y: zr.y,
              text: Ur
            }, or, this.viewport),
            pr = !Ur || Dr.x !== zr.x || Dr.y !== zr.y;
          if (pr && this.touch && Dr.y > 55 && (Dr.x = Math.min(Dr.x, 78)), pr) {
            this.spreadOnEdge(Dr);
            const rr = Math.round(180 * Math.atan2((Dr.y - 50) / 100 * this.viewport.height, (Dr.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Xr) !== rr && (this.shownEdgeDeg.set(Xr, rr), Nr.marker.style.setProperty("--edgeDeg", 5 * rr + "deg"))
          }
          pr || this.spreadOnScreen(Dr);
          const Kr = !pr && Math.hypot((Dr.x - 50) / 100 * this.viewport.width, (Dr.y - 50) / 100 * this.viewport.height) < Rr;
          if (this.showFlags(Xr, Nr.marker, pr, Kr), (0, hW.d)(Nr.marker, Math.round(100 * Dr.x) / 100, Math.round(100 * Dr.y) / 100), "frozenFriend" === Wr) {
            const Wr = mr && !Zr ? Math.hypot(mr[0] - gr, mr[2] - Sr) : 1 / 0,
              or = this.runThaw(Xr, Nr, Wr <= Vr, Er, Br, xr);
            Wr <= Vr && (dr = Math.max(dr, or)), this.drawRing(Xr, rr, gr, nr, Sr, Wr)
          }
        }
        this.showBar(dr), this.turnArrow(rr.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.Dp), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(rr, Wr, or, mr, xr, Vr) {
        let dr = this.thaw.get(rr);
        dr || (dr = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(rr, dr)), or && !dr.inRange && (dr.enteredAt = Vr);
        let Rr = 0;
        var gr;
        (xr && (Rr = mr + (Vr - this.store.markersAt) / Zr * 100), or && (Rr = Math.max(Rr, (Vr - dr.enteredAt) / Zr * 100)), Rr = or || xr ? Math.min(100, Math.max(Rr, dr.shownPct)) : 0, or !== dr.inRange && (dr.inRange = or, Wr.marker.classList.toggle("InRange", or)), Math.round(Rr) !== Math.round(dr.shownPct)) && (null === (gr = Wr.meter) || void 0 === gr || gr.style.setProperty("stroke-dashoffset", String(100 - Math.round(Rr))));
        dr.shownPct = Rr;
        const Xr = eW(Rr);
        return Wr.seconds && Xr !== dr.seconds && (dr.seconds = Xr, Wr.seconds.textContent = Xr), Rr
      }
      showFlags(rr, Wr, or, mr) {
        const xr = (or ? 1 : 0) | (mr ? 2 : 0);
        this.shownFlags.get(rr) === xr && this.shownMarkerEls.get(rr) === Wr || (this.shownFlags.set(rr, xr), this.shownMarkerEls.set(rr, Wr), Wr.classList.toggle("AtEdge", or), Wr.classList.toggle("NearCentre", mr))
      }
      spreadOnScreen(rr) {
        const {
          width: Wr,
          height: or
        } = this.viewport;
        for (let mr = 0; mr < 4; mr++) {
          const mr = this.screenPlaced.find((mr => Math.hypot((mr.x - rr.x) / 100 * Wr, (mr.y - rr.y) / 100 * or) < 52));
          if (!mr) break;
          const xr = rr.x >= mr.x ? 1 : -1;
          rr.x = Math.max(2, Math.min(98, mr.x + xr * (60 / Wr) * 100))
        }
        this.screenPlaced.push({
          x: rr.x,
          y: rr.y
        })
      }
      spreadOnEdge(rr) {
        const {
          width: Wr,
          height: or
        } = this.viewport, mr = Math.abs(rr.x - 50) / 100 >= Math.abs(rr.y - 50) / 100 - .001 && (rr.x < 10 || rr.x > 90);
        for (let xr = 0; xr < 6; xr++) {
          if (!this.edgePlaced.some((mr => Math.hypot((mr.x - rr.x) / 100 * Wr, (mr.y - rr.y) / 100 * or) < 48))) break;
          mr ? rr.y = Math.min(90, rr.y + 48 / or * 100) : rr.x = Math.min(90, rr.x + 48 / Wr * 100)
        }
        this.edgePlaced.push({
          x: rr.x,
          y: rr.y
        })
      }
      showBar(rr) {
        var Wr;
        if (!this.bar) return;
        const or = Math.round(rr);
        if (or === this.barShownPct) return;
        const mr = or >= 0;
        if (mr !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", mr), this.barShownPct = or, or < 0) return;
        null === (Wr = this.bar.fill) || void 0 === Wr || Wr.style.setProperty("transform", `scaleX(${or/100})`);
        const xr = eW(rr);
        this.bar.seconds && xr !== this.barSeconds && (this.barSeconds = xr, this.bar.seconds.textContent = xr)
      }
      keepThawFor(rr) {
        rr !== this.shownCount && (this.shownCount = rr, this.thaw.clear())
      }
      drawRing(rr, Wr, or, mr, xr, Zr) {
        var dr;
        const Rr = this.rings.get(rr);
        if (!Rr) return;
        const gr = Zr <= Vr;
        Rr.group.classList.contains("InRange") !== gr && Rr.group.classList.toggle("InRange", gr);
        let Xr = "";
        if (Zr <= 24) {
          let rr = !1;
          for (let Zr = 0; Zr <= 40; Zr++) {
            const dr = Zr / 40 * Math.PI * 2;
            this.target[0] = or + Math.cos(dr) * Vr, this.target[1] = mr + .06, this.target[2] = xr + Math.sin(dr) * Vr;
            const Rr = Wr.projectWorldPosToViewport(this.target);
            Rr ? (Xr += `${rr?"L":"M"}${Rr.x.toFixed(2)} ${Rr.y.toFixed(2)}`, rr = !0) : rr = !1
          }
        }
        if ((null === (dr = Rr.paths[0]) || void 0 === dr ? void 0 : dr.getAttribute("d")) !== Xr)
          for (const Vr of Rr.paths) Vr.setAttribute("d", Xr)
      }
      turnArrow(rr) {
        const [Wr, or, mr] = this.store.frozenBy;
        if (!this.arrow || !Wr || !this.api.checkValid(this.localPlayerId)) return;
        const xr = this.api.GK(this.localPlayerId),
          Vr = Math.round(180 * (Math.atan2(or - xr[0], mr - xr[2]) - rr) / Math.PI);
        Vr !== this.shownArrowDeg && (this.shownArrowDeg = Vr, this.arrow.style.transform = `rotate(${Vr}deg)`)
      }
    }
    const tW = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      eW = rr => `${Math.max(0,(100-rr)/100*1.5).toFixed(1)}s`;
    var IW = or(43316),
      vW = or(37320);
    const MW = "FortsHudActive";
    class JW {
      constructor(rr, Wr, or) {
        this.api = rr, this.localPlayerId = Wr, this.store = or, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = rr => {
          this.element = rr, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = rr => {
          let {
            duration: Wr
          } = rr;
          if (!(Wr >= 300) || !this.holdsLauncher()) return;
          const or = performance.now();
          this.firedAt = or, this.readyAt = or + Wr, this.fireMs = Wr
        }, this.onTouchEnd = rr => {
          const Wr = rr.changedTouches[0];
          Wr && rr.target instanceof HTMLCanvasElement && (this.tap = {
            x: Wr.clientX,
            y: Wr.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(MW), this.barToken = Kr.l.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const rr = this.element;
        if (!rr) return;
        const Wr = performance.now(),
          or = this.store.self.frozenEndsAt > Wr,
          mr = Math.max(0, this.readyAt - Wr),
          xr = Math.round(48 * (1 - Math.min(1, mr / this.fireMs))) / 48;
        xr !== this.shownFill && (this.shownFill = xr, rr.style.setProperty("--fortsReload", String(xr)));
        const Vr = 0 === mr;
        Vr !== this.shownReady && (Vr && !1 === this.shownReady && !or && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Vr, rr.classList.toggle("Ready", Vr)), or !== this.shownFrozen && (this.shownFrozen = or, rr.classList.toggle("Frozen", or));
        const Zr = (0, vW.c)();
        Zr !== this.shownTapAim && (this.shownTapAim = Zr, rr.classList.toggle("TapAim", Zr)), Vr || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const dr = Zr && this.tapPlaced && Wr < this.tapShownUntil;
        dr !== this.shownTapVisible && (this.shownTapVisible = dr, rr.classList.toggle("TapShown", dr))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const rr = performance.now();
        if (!(this.store.self.frozenEndsAt > rr) && this.holdsLauncher()) {
          if ((0, vW.c)()) {
            if (rr - this.tap.at > 150) return;
            this.placeAtTap()
          }
          rr >= this.readyAt - IW.d || rr - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const rr of this.timers.values()) window.clearTimeout(rr);
        Kr.l.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(MW), this.element = null
      }
      holdsLauncher() {
        var rr;
        return "Snowball Launcher" === (null === (rr = this.api.iH(this.localPlayerId)) || void 0 === rr ? void 0 : rr.name)
      }
      placeAtTap() {
        const rr = this.element;
        rr && (this.tapPlaced = !0, rr.style.setProperty("--fortsTapX", `${this.tap.x}px`), rr.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(rr, Wr) {
        const or = this.element;
        or && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + Wr), or.classList.remove(rr), or.offsetWidth, or.classList.add(rr), window.clearTimeout(this.timers.get(rr)), this.timers.set(rr, window.setTimeout((() => {
          or.classList.remove(rr)
        }), Wr)))
      }
    }
    class qW {
      constructor(rr) {
        this.api = rr, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(rr, Wr) {
        const or = document.createElement("div");
        or.className = "FortsSplat Froze", or.hidden = !0;
        for (let xr = 0; xr < 8; xr++) {
          const rr = document.createElement("i");
          rr.style.rotate = 45 * xr + "deg", or.append(rr)
        }
        const mr = document.createElement("b");
        mr.textContent = "FROZEN!", or.append(mr), this.root.append(or), this.splats.push({
          element: or,
          victimId: rr,
          feet: Wr,
          until: performance.now() + 800
        })
      }
      frame(rr) {
        if (0 === this.splats.length) return;
        const Wr = performance.now();
        this.splats = this.splats.filter((or => {
          var mr;
          if (Wr >= or.until) return or.element.remove(), !1;
          const xr = null !== (mr = this.api.getPositionView(or.victimId)) && void 0 !== mr ? mr : or.feet;
          this.target[0] = xr[0], this.target[1] = xr[1] + 1.1, this.target[2] = xr[2];
          const Vr = rr.projectWorldPosToViewport(this.target);
          return (0, hW.h)(or.element, !Vr), Vr && (0, hW.d)(or.element, Vr.x, Vr.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const HW = {
      ...nr.d,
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
    const uW = function(rr, Wr, or, mr) {
      let {
        localPlayerId: xr
      } = mr;
      const Vr = new Jr;
      let Zr = null,
        dr = null,
        nr = null,
        Sr = null,
        Er = null;
      return {
        onCreate: rr => {
          Zr = new JW(rr, xr, Vr), dr = new GW(rr, xr, Vr), nr = new qW(rr), Sr = new Xr.b(rr, HW), Er = (0, gr.P)((0, Rr.createElement)(aW, {
            store: Vr,
            reticle: Zr,
            markers: dr
          }))
        },
        onClose: () => {
          var rr, Wr, or, mr, xr;
          null === (rr = Er) || void 0 === rr || rr(), null === (Wr = Zr) || void 0 === Wr || Wr.dispose(), Zr = null, null === (or = dr) || void 0 === or || or.dispose(), dr = null, null === (mr = nr) || void 0 === mr || mr.dispose(), nr = null, null === (xr = Sr) || void 0 === xr || xr.dispose(), Sr = null, Vr.dispose()
        },
        onAfterRender: (rr, Wr) => {
          var or, mr, xr, Rr;
          null === (or = Zr) || void 0 === or || or.frame(), null === (mr = dr) || void 0 === mr || mr.frame(Wr), null === (xr = nr) || void 0 === xr || xr.frame(Wr), null === (Rr = Sr) || void 0 === Rr || Rr.onAfterRender(Wr.cameraPosition, function(rr) {
            const Wr = rr.round.wire;
            return "round" !== Wr[0] ? 0 : "blizzard" === Wr[5] || "suddenDeath" === Wr[5] ? 1 : .25
          }(Vr))
        },
        onPlayerClick: rr => {
          var Wr;
          rr === xr && (null === (Wr = Zr) || void 0 === Wr || Wr.clicked())
        },
        onReceivedMessageFromServer: (rr, Wr) => {
          switch (rr) {
            case "fortsRound":
              Vr.receiveRound(Wr);
              break;
            case "fortsSelf":
              Vr.receiveSelf(Wr);
              break;
            case "fortsToast":
              Vr.receiveToast(Wr);
              break;
            case "fortsIntro":
              Vr.receiveIntro(Wr);
              break;
            case "fortsHit": {
              var or, mr;
              const [rr, xr, Vr, dr] = Wr;
              null === (or = Zr) || void 0 === or || or.hit(), null === (mr = nr) || void 0 === mr || mr.add(rr, [xr, Vr, dr]);
              break
            }
            case "fortsFrozenBy":
              Vr.receiveFrozenBy(Wr);
              break;
            case "fortsMarkers":
              Vr.receiveMarkers(Wr);
              break;
            case "fortsBoard":
              Vr.receiveBoard(Wr);
              break;
            case "fortsItem":
              Vr.receiveItem(Wr);
              break;
            case "fortsRoundEnd":
              Vr.receiveRoundEnd(Wr)
          }
        }
      }
    }
  },
  63983: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr
    });
    var mr = or(2376),
      xr = or(63960),
      Vr = or(1425);

    function Zr(rr) {
      let {
        status: Wr,
        cards: or
      } = rr;
      const Zr = (0, mr.j)("localPlayerAlive");
      return (0, xr.o)() ? null : (0, Vr.jsxs)(Vr.Fragment, {
        children: [Wr, Zr && or]
      })
    }
  },
  63986: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Nr,
      f: () => zr,
      g: () => Er,
      j: () => Ur
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(1644),
      dr = or(37595),
      Rr = or(40518),
      gr = or(20),
      Xr = or(1329),
      nr = or(1425);
    const Sr = 10;

    function Er(rr) {
      let {
        waiting: Wr,
        waitingFor: or,
        startsAt: xr,
        lead: Vr,
        children: Zr
      } = rr;
      const [Rr, gr] = (0, mr.useState)(null), [Xr, Sr] = (0, mr.useState)(null), {
        top: Er
      } = (0, dr.G)(Rr, Xr);
      return (0, nr.jsx)("div", {
        ref: Sr,
        className: "LobbyStatusContainer",
        style: null === Er ? void 0 : {
          top: Er
        },
        children: (0, nr.jsxs)("div", {
          ref: gr,
          className: "LobbyStatus",
          children: [(0, nr.jsx)(Br, {
            waiting: Wr,
            waitingFor: or,
            startsAt: xr,
            lead: Vr
          }), void 0 !== Zr && (0, nr.jsx)("div", {
            className: "LobbyStatusRow",
            children: Zr
          })]
        })
      })
    }

    function Br(rr) {
      let {
        waiting: Wr,
        waitingFor: or,
        startsAt: mr,
        lead: xr
      } = rr;
      const {
        t: Zr
      } = (0, Xr.v)(), dr = (0, Rr.i)(Wr ? 0 : mr);
      return (0, nr.jsxs)("div", {
        className: "LobbyCountdown",
        children: [void 0 !== xr && (0, nr.jsx)("span", {
          className: "LobbyCountdownLead",
          children: xr
        }), Wr && (0, nr.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === or ? Zr("clientGameLobby:waiting") : Zr(1 === or ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: or
          })
        }), !Wr && (0, nr.jsxs)(nr.Fragment, {
          children: [(0, nr.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Zr("clientGameLobby:startingIn")
          }), (0, nr.jsx)("span", {
            className: Vr()("LobbyCountdownTime", {
              Soon: dr < Sr
            }),
            children: (0, Rr.d)(dr)
          })]
        })]
      })
    }

    function Nr(rr) {
      let {
        count: Wr,
        cap: or,
        mine: mr,
        style: xr,
        label: Zr,
        className: dr,
        title: Rr
      } = rr;
      const {
        t: gr
      } = (0, Xr.v)();
      return (0, nr.jsxs)("span", {
        className: Vr()("LobbyPad", dr, {
          Mine: mr,
          Full: Wr >= or
        }),
        style: xr,
        title: Rr,
        children: [Zr, (0, nr.jsx)("span", {
          className: "LobbyPadCount",
          children: gr("clientGameLobby:teamCount", {
            count: Wr,
            cap: or
          })
        })]
      })
    }

    function Ur(rr) {
      let {
        onPad: Wr
      } = rr;
      const {
        t: or
      } = (0, Xr.v)(), {
        isTouchScreen: mr
      } = (0, gr.s)(["isTouchScreen"]);
      return (0, nr.jsx)("span", {
        className: "LobbyTeamHint",
        children: or(mr ? "clientGameLobby:teamHintTouch" : Wr ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function zr(rr) {
      let {
        count: Wr,
        max: or
      } = rr;
      const {
        t: mr
      } = (0, Xr.v)();
      return (0, nr.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, nr.jsx)(Zr.e, {
          name: "user-group"
        }), mr("clientGameLobby:players", {
          count: Wr,
          max: or
        })]
      })
    }
  },
  63960: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => nr,
      h: () => Nr,
      j: () => Br,
      k: () => Sr,
      o: () => Er,
      p: () => Xr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(2376),
      dr = or(3880),
      Rr = or(1392),
      gr = or(1425);

    function Xr() {
      const rr = (0, Zr.j)("hiddenPlayerNames");
      return (0, mr.useCallback)((Wr => "" === Wr ? "" : (0, Rr.e)(Wr, rr)), [rr])
    }

    function nr(rr) {
      var Wr;
      let {
        playerId: or
      } = rr;
      const mr = null === (Wr = (0, Zr.j)("players").byId[or]) || void 0 === Wr ? void 0 : Wr.cosmetics;
      return (0, gr.jsx)(dr.e, {
        cosmetics: null !== mr && void 0 !== mr ? mr : {}
      })
    }

    function Sr() {
      return (0, Zr.h)("players", (rr => rr.localId))
    }

    function Er() {
      return (0, Zr.h)("connectedGame", (rr => rr.replay))
    }

    function Br(rr) {
      let {
        icon: Wr,
        value: or,
        label: mr,
        gold: xr = !1
      } = rr;
      return (0, gr.jsxs)("div", {
        className: "MatchStat",
        children: [(0, gr.jsxs)("b", {
          className: Vr()("FullyFancyText", {
            Gold: xr
          }),
          children: [Wr, or]
        }), (0, gr.jsx)("span", {
          className: "SmallTextBold",
          children: mr
        })]
      })
    }

    function Nr(rr) {
      let {
        children: Wr
      } = rr;
      return (0, gr.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Wr
      })
    }
  },
  64064: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      h: () => Vr
    });
    const mr = new WeakMap;

    function xr(rr) {
      let Wr = mr.get(rr);
      return Wr || (Wr = {
        hidden: rr.hidden,
        x: NaN,
        y: NaN
      }, mr.set(rr, Wr)), Wr
    }

    function Vr(rr, Wr) {
      const or = xr(rr);
      or.hidden !== Wr && (or.hidden = Wr, rr.hidden = Wr)
    }

    function Zr(rr, Wr, or) {
      const mr = xr(rr);
      mr.x === Wr && mr.y === or || (mr.x = Wr, mr.y = or, rr.style.translate = `${Wr}vw ${or}vh`)
    }
  },
  43316: (rr, Wr, or) => {
    function mr(rr) {
      return void 0 !== rr && null !== rr && rr > 0 ? rr : void 0
    }

    function xr(rr, Wr) {
      var or, xr;
      const Vr = rr.msPerRound,
        Zr = mr(Wr.fireRate),
        dr = void 0 === Zr ? void 0 : 60 / Zr * 1e3,
        Rr = null !== dr && void 0 !== dr ? dr : Vr,
        gr = mr(Wr.fireRateWithHeldTouch),
        Xr = void 0 === gr ? Rr : 60 / gr * 1e3,
        nr = mr(Wr.cadenceMs),
        Sr = null !== (or = null !== (xr = null !== nr && void 0 !== nr ? nr : dr) && void 0 !== xr ? xr : rr.cadenceMs) && void 0 !== or ? or : Vr,
        Er = void 0 !== (Br = Wr.equipDelay) && null !== Br && Br >= 0 ? Br : void 0;
      var Br;
      const Nr = Wr => null !== Er && void 0 !== Er ? Er : Wr || void 0 !== nr ? void 0 : rr.equipDelay;
      return {
        mouseMs: Rr,
        touchMs: Xr,
        cadenceMs: Sr,
        mouseEquipDelay: Nr(void 0 !== Zr),
        touchEquipDelay: Nr(void 0 !== Zr || void 0 !== gr)
      }
    }

    function Vr(rr, Wr) {
      return Wr ? rr.touchMs : rr.mouseMs
    }
    or.d(Wr, {
      d: () => Rr,
      e: () => dr,
      g: () => gr,
      j: () => Zr,
      n: () => Xr,
      o: () => nr,
      p: () => Vr,
      r: () => xr
    });
    const Zr = 1e3 / or(860).c.clientTicksPerSecond / 2,
      dr = 70,
      Rr = 50,
      gr = 1.2;
    class Xr {
      constructor(rr) {
        this.catchUpMs = rr, this.next = 0, this.restart = !0
      }
      arm(rr) {
        this.next = rr, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(rr) {
        return function(rr, Wr) {
          return Wr > rr - Zr
        }(this.next, rr)
      }
      fired(rr, Wr, or) {
        const mr = this.restart ? rr : function(rr, Wr, or, mr, xr) {
          return !xr || Wr - rr > Math.max(or, mr) ? Math.max(rr, Wr) : Math.max(rr, Wr - (mr - Zr))
        }(this.next, rr, Wr, this.catchUpMs, or);
        return this.follow(mr, Wr), mr
      }
      follow(rr, Wr) {
        this.next = rr + Wr, this.restart = !1
      }
    }

    function nr(rr, Wr, or) {
      const mr = or - .9 * rr.cadenceMs,
        xr = Wr ? rr.touchEquipDelay : rr.mouseEquipDelay;
      return {
        firstShotDue: void 0 === xr ? mr + Vr(rr, Wr) + Zr : or + Math.max(xr, Zr),
        soundLastRoundFired: mr
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);