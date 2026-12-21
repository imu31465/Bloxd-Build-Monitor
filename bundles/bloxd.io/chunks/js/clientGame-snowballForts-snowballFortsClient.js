export const id = 35;
export const ids = [35];
export const modules = {
  39079: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(6990),
      Yk = jk(6978);

    function Qk(kk) {
      let {
        children: Rk,
        showing: jk,
        globallyUniqueKey: Qk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: Tk = !0,
        keepsMovement: ck = !1
      } = kk;
      return (0, Yk.d)(!0, jk, Qk, ck), (0, rk.e)(Tk, jk), jk || wk ? Rk : null
    }
  },
  39280: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk
    });
    var rk = jk(76);

    function Yk(kk, Rk) {
      (0, rk.useLayoutEffect)((() => {
        if (!Rk) return;
        const jk = document.documentElement.classList;
        return jk.add(kk), () => {
          jk.remove(kk)
        }
      }), [kk, Rk])
    }
  },
  66563: (kk, Rk, jk) => {
    function rk(kk, Rk, jk) {
      var rk;
      const {
        width: Yk,
        height: Qk
      } = jk, wk = null !== (rk = kk.text) && void 0 !== rk ? rk : kk, Tk = (wk.x / 100 - .5) * Yk, ck = (wk.y / 100 - .5) * Qk, yk = Yk / 2 - Rk.x;
      if (null !== kk.text && Math.abs(Tk) <= yk && ck >= Rk.top - Qk / 2 && ck <= Qk / 2 - Rk.bottom) return {
        x: wk.x,
        y: wk.y
      };
      const Uk = Math.min(0 === Tk ? 1 / 0 : yk / Math.abs(Tk), ck > 0 ? (Qk / 2 - Rk.bottom) / ck : ck < 0 ? (Rk.top - Qk / 2) / ck : 1 / 0);
      return !Number.isFinite(Uk) || Uk < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Tk * Uk / Yk * 100,
        y: 50 + ck * Uk / Qk * 100
      }
    }
    jk.d(Rk, {
      b: () => rk
    })
  },
  66886: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => gR
    });
    let rk = function(kk) {
      return kk[kk.Info = 0] = "Info", kk[kk.Own = 1] = "Own", kk[kk.Present = 2] = "Present", kk[kk.Urgent = 3] = "Urgent", kk
    }({});
    const Yk = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      Qk = 2.5,
      wk = 1500,
      Tk = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var ck = jk(76),
      yk = jk(4343),
      Uk = jk(66651),
      Ak = jk(66657),
      Ck = jk(1383),
      Ek = jk.n(Ck),
      Gk = jk(42236),
      Lk = jk(1528),
      Dk = jk(42278),
      bk = jk(1963),
      Bk = jk(39280),
      Ik = jk(42260),
      dk = jk(29),
      lk = jk(39),
      Sk = jk(66244);
    const qk = 180,
      nk = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function Kk(kk, Rk, jk) {
      const [, , ...rk] = kk;
      return [Rk, jk, ...rk]
    }

    function ak(kk, Rk, jk) {
      const rk = JSON.stringify(Rk.wire[1]),
        Yk = kk.waiting.filter((kk => JSON.stringify(kk.wire[1]) !== rk)),
        Qk = Rk.wire[5],
        wk = Yk.findIndex((kk => kk.wire[5] < Qk)),
        Tk = -1 === wk ? [...Yk, Rk] : [...Yk.slice(0, wk), Rk, ...Yk.slice(wk)];
      if (Tk.length > 4) {
        const kk = Tk[Tk.length - 1].wire[5];
        Tk.splice(Tk.findIndex((Rk => Rk.wire[5] === kk)), 1)
      }
      const {
        plate: ck
      } = kk, yk = null !== ck && ck.until > jk ? {
        ...ck,
        until: Math.max(jk, Math.min(ck.until, kk.plateShownAt + 1800))
      } : ck;
      return {
        ...kk,
        plate: yk,
        waiting: Tk
      }
    }

    function pk(kk, Rk) {
      let jk = kk;
      if (jk.big && Rk >= jk.big.until + qk && (jk = {
          ...jk,
          big: null
        }), jk.plate && Rk < jk.plate.until + qk) return jk;
      const rk = jk.waiting.filter((kk => Rk - kk.at < 8e3));
      if (0 === rk.length) return null === jk.plate && 0 === jk.waiting.length ? jk : {
        ...jk,
        plate: null,
        waiting: []
      };
      const [Yk, ...Qk] = rk, wk = Qk.length > 0 ? Math.min(Yk.wire[3], 1800) : Yk.wire[3];
      return {
        ...jk,
        plate: {
          ...Yk,
          until: Rk + wk
        },
        plateShownAt: Rk,
        waiting: Qk
      }
    }
    const zk = "fortsRoundChanged",
      Fk = "fortsSelfChanged",
      Hk = "fortsToastChanged",
      Zk = "fortsMarkersChanged",
      tk = "fortsRoundEndChanged",
      Xk = "fortsFrozenByChanged",
      xk = "fortsItemChanged",
      Jk = "fortsBoardChanged",
      Nk = "fortsIntroChanged",
      vk = ["", !1, 0, 0, [], null],
      fk = "snowballFortsHintsSeen";

    function ik() {
      var kk;
      return null !== (kk = lk.k.getItem(fk)) && void 0 !== kk ? kk : []
    }

    function Vk(kk) {
      var Rk;
      const jk = kk[1][0];
      return null !== (Rk = Yk.find((kk => kk === jk))) && void 0 !== Rk ? Rk : null
    }
    class sk {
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
        }, this.toasts = nk, this.intro = {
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
          wire: vk,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(kk) {
        const Rk = "round" === kk[0] && "starting" !== kk[5] ? (0, Sk.c)(kk[4], this.round.endsAt) : 0;
        this.round = {
          wire: kk,
          endsAt: Rk,
          move: this.lineMove(kk)
        }, "round" === kk[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === kk[0] && this.receiveBoard(vk), dk.l.EA(zk, this.round, !0)
      }
      lineMove(kk) {
        const Rk = this.round.wire;
        if ("round" !== kk[0] || "starting" === kk[5]) return null;
        if ("round" !== Rk[0] || "starting" === Rk[5] || Rk[2] === kk[2]) return this.round.move;
        const jk = kk[2] - Rk[2],
          rk = jk > 0 ? "Ice" : "Snow",
          Yk = Math.abs(jk),
          Qk = performance.now(),
          wk = this.round.move,
          Tk = (null === wk || void 0 === wk ? void 0 : wk.gainer) === rk && Qk - this.moveAt < 100;
        return this.moveAt = Qk, {
          gainer: rk,
          rows: Tk ? wk.rows + Yk : Yk,
          key: ++this.moveKey
        }
      }
      receiveSelf(kk) {
        let [, , Rk, jk, rk] = kk;
        const Yk = performance.now(),
          Qk = this.self.frozenEndsAt > Yk;
        this.self = {
          frozenEndsAt: Rk > 0 ? Yk + Rk : 0,
          frozenMs: Rk > 0 ? Qk ? this.self.frozenMs : Rk : 1,
          thawing: jk,
          protectedEndsAt: rk > 0 ? Yk + rk : 0
        }, dk.l.EA(Fk, this.self, !0)
      }
      receiveToast(kk) {
        const Rk = this.unseenOnly(kk);
        Rk && this.setToasts(function(kk, Rk, jk, Yk) {
          const Qk = {
            wire: Rk,
            key: jk,
            at: Yk,
            until: Yk + Rk[3]
          };
          if ("big" === Rk[0]) {
            if (Rk[5] === rk.Urgent || Yk - kk.lastBigAt >= 15e3) {
              const {
                big: Rk
              } = kk;
              return pk({
                ...null !== Rk && Rk.until - Yk > Rk.wire[3] / 2 && Rk.wire[5] !== rk.Urgent ? ak(kk, {
                  ...Rk,
                  at: Yk,
                  wire: Kk(Rk.wire, "plate", Rk.wire[1])
                }, Yk) : kk,
                big: Qk,
                lastBigAt: Yk
              }, Yk)
            }
            return pk(ak(kk, {
              ...Qk,
              wire: Kk(Rk, "plate", Rk[1])
            }, Yk), Yk)
          }
          return pk(ak(kk, Qk, Yk), Yk)
        }(this.toasts, Rk, ++this.toastKey, performance.now()))
      }
      receiveIntro(kk) {
        let [Rk, jk, rk, Yk] = kk;
        this.intro = {
          map: Rk,
          isNew: jk,
          modifier: rk,
          key: this.intro.key + 1,
          until: performance.now() + Yk
        }, dk.l.EA(Nk, this.intro, !0)
      }
      receiveMarkers(kk) {
        this.markers = kk, this.markersAt = performance.now(), dk.l.EA(Zk, this.markers, !0)
      }
      receiveRoundEnd(kk) {
        const Rk = "roundEnd" === kk[0] ? performance.now() + kk[6] : 0;
        this.roundEnd = {
          wire: kk,
          key: this.roundEnd.key + 1,
          closesAt: Rk
        }, dk.l.EA(tk, this.roundEnd, !0)
      }
      receiveItem(kk) {
        let [Rk, jk, rk, Yk] = kk;
        this.item = {
          item: Rk,
          charges: jk,
          endsAt: performance.now() + rk,
          ms: Math.max(1, Yk)
        }, dk.l.EA(xk, this.item, !0)
      }
      receiveBoard(kk) {
        this.board = {
          wire: kk,
          startsAt: (0, Sk.c)(kk[2], this.board.startsAt)
        }, dk.l.EA(Jk, this.board, !0)
      }
      receiveFrozenBy(kk) {
        this.frozenBy = kk, dk.l.EA(Xk, this.frozenBy, !0)
      }
      unseenOnly(kk) {
        const Rk = Vk(kk);
        return Rk && ik().includes(Rk) ? "warmGot" === Rk ? Kk(kk, kk[0], ["warmReady"]) : null : kk
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(kk) {
        var Rk;
        window.clearTimeout(this.toastTimer);
        const {
          plate: jk
        } = kk;
        jk && jk.key !== (null === (Rk = this.toasts.plate) || void 0 === Rk ? void 0 : Rk.key) && function(kk) {
          const Rk = Vk(kk),
            jk = ik();
          Rk && !jk.includes(Rk) && lk.k.setItem(fk, [...jk, Rk])
        }(jk.wire), kk !== this.toasts && (this.toasts = kk, dk.l.EA(Hk, this.toasts, !0));
        const rk = function(kk) {
          const Rk = [kk.big, kk.plate].filter((kk => null !== kk)).map((kk => kk.until + qk));
          return Rk.length > 0 ? Math.min(...Rk) : null
        }(kk);
        null !== rk && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(pk(this.toasts, performance.now()))
        }), Math.max(0, rk - performance.now())))
      }
    }
    const uk = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Pk = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      mk = {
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
      hk = {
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
      gk = {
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
      ek = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      Wk = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Ok(kk) {
      return kk.length > 12 ? `${kk.slice(0,12)}\u2026` : kk
    }
    var Mk = jk(1413);

    function kR(kk) {
      let {
        className: Rk
      } = kk;
      return (0, Mk.jsx)("svg", {
        className: Rk,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Mk.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((kk => (0, Mk.jsxs)("g", {
            transform: `rotate(${kk})`,
            children: [(0, Mk.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Mk.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Mk.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, kk)))
        })
      })
    }

    function RR(kk) {
      let {
        className: Rk
      } = kk;
      return (0, Mk.jsxs)("svg", {
        className: Rk,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Mk.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Mk.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Mk.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Mk.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Mk.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Mk.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Mk.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function jR(kk) {
      let {
        className: Rk
      } = kk;
      return (0, Mk.jsxs)("svg", {
        className: Rk,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Mk.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Mk.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Mk.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Mk.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function rR(kk) {
      let {
        className: Rk
      } = kk;
      return (0, Mk.jsx)("svg", {
        className: Rk,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Mk.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const YR = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      QR = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      wR = (0, ck.memo)((function(kk) {
        let {
          store: Rk
        } = kk;
        const {
          t: jk
        } = (0, Lk.D)(), rk = (0, bk.h)(tk, Rk.roundEnd), Yk = Math.max(0, Math.ceil((0, Ik.f)(rk.closesAt))), {
          wire: Qk
        } = rk, wk = "roundEnd" === Qk[0];
        if ((0, Bk.b)("FortsStateRoundOver", wk), !wk) return null;
        const [, Tk, ck, yk, Uk, Ak, , Ck, Gk, Dk] = Qk, dk = function(kk, Rk) {
          let [, , jk, rk, Yk, , , , , , Qk] = Rk;
          if (!jk) return "suddenDeathTime" === Qk ? kk("snowballFortsHud:decidedLevel") : "";
          const wk = kk(uk[jk]),
            Tk = kk(uk["Ice" === jk ? "Snow" : "Ice"]),
            ck = "Ice" === jk ? rk : Yk - rk;
          switch (Qk) {
            case "fort":
              return kk("snowballFortsHud:decidedFort", {
                team: wk,
                loser: Tk
              });
            case "ground":
              return kk("snowballFortsHud:decidedGround", {
                team: wk,
                won: ck,
                lost: Yk - ck
              });
            case "suddenDeath":
              return kk("snowballFortsHud:decidedSuddenDeath", {
                team: wk
              });
            case "suddenDeathTime":
              return kk("snowballFortsHud:decidedSuddenDeathTime", {
                team: wk
              });
            case "teamLeft":
              return kk("snowballFortsHud:decidedTeamLeft", {
                team: wk,
                loser: Tk
              });
            default:
              return kk("snowballFortsHud:teamWins", {
                team: wk
              })
          }
        }(jk, Qk);
        return (0, Mk.jsxs)("div", {
          className: Ek()("FortsRoundEnd", `Result-${Tk}`, ck && `Winner-${ck}`),
          children: [(0, Mk.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, Mk.jsx)("div", {
              className: "FortsRibbon",
              children: (0, Mk.jsx)("span", {
                children: jk(YR[Tk])
              })
            })
          }), dk && (0, Mk.jsx)("div", {
            className: "FortsRoundEndSub",
            children: dk
          }), (0, Mk.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, Mk.jsx)(kR, {
              className: "FortsRoundEndCrest Ice"
            }), (0, Mk.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, Mk.jsx)("i", {
                style: {
                  width: yk / Uk * 100 + "%"
                }
              }), (0, Mk.jsx)("b", {
                style: {
                  left: yk / Uk * 100 + "%"
                }
              })]
            }), (0, Mk.jsx)(RR, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, Mk.jsx)("div", {
            className: "FortsRoundEndYou",
            children: jk("snowballFortsHud:youStats", {
              freezes: Gk,
              thaws: Dk
            })
          }), Ak.length > 0 && (0, Mk.jsx)("div", {
            className: "FortsAwards",
            children: Ak.map((kk => {
              let [Rk, rk, Yk, Qk] = kk;
              return (0, Mk.jsxs)("div", {
                className: Ek()("FortsAward", `Team-${Qk}`),
                children: [(0, Mk.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: jk(QR[Rk].title)
                }), (0, Mk.jsx)("div", {
                  className: Ek()("FortsAwardName", {
                    Long: rk.length > 14
                  }),
                  children: rk
                }), (0, Mk.jsx)("div", {
                  className: "FortsAwardValue",
                  children: jk(QR[Rk].count, {
                    count: Yk
                  })
                })]
              }, Rk)
            }))
          }), (0, Mk.jsxs)("div", {
            className: "FortsNextRound",
            children: [jk("snowballFortsHud:toLobby", {
              seconds: Yk
            }), Ck && (0, Mk.jsx)("b", {
              children: jk("snowballFortsHud:nextMap", {
                map: Ck
              })
            })]
          })]
        }, rk.key)
      }));
    var TR = jk(21),
      cR = jk(1888);
    const yR = {
      gift: {
        Icon: jR,
        fill: "Gold"
      },
      crate: {
        Icon: function(kk) {
          let {
            className: Rk
          } = kk;
          return (0, Mk.jsxs)("svg", {
            className: Rk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Mk.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Mk.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Mk.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Mk.jsx)("rect", {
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
        Icon: function(kk) {
          let {
            className: Rk
          } = kk;
          return (0, Mk.jsxs)("svg", {
            className: Rk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Mk.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Mk.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Mk.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Mk.jsx)("path", {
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
        Icon: function(kk) {
          let {
            className: Rk
          } = kk;
          return (0, Mk.jsxs)("svg", {
            className: Rk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Mk.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Mk.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Mk.jsx)("path", {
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
        Icon: function(kk) {
          let {
            className: Rk
          } = kk;
          return (0, Mk.jsxs)("svg", {
            className: Rk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Mk.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Mk.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Mk.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Mk.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Mk.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Mk.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Mk.jsx)("circle", {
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
        Icon: function(kk) {
          let {
            className: Rk
          } = kk;
          return (0, Mk.jsxs)("svg", {
            className: Rk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Mk.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Mk.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Mk.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Mk.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Mk.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Mk.jsx)("circle", {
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
        Icon: function(kk) {
          let {
            className: Rk
          } = kk;
          return (0, Mk.jsxs)("svg", {
            className: Rk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Mk.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Mk.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: kR,
        fill: "Ice"
      },
      snowman: {
        Icon: RR,
        fill: "Ice"
      },
      star: {
        Icon: rR,
        fill: "Pine"
      },
      wall: {
        Icon: function(kk) {
          let {
            className: Rk
          } = kk;
          return (0, Mk.jsxs)("svg", {
            className: Rk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Mk.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Mk.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function UR(kk) {
      let {
        icon: Rk,
        className: jk
      } = kk;
      if (!Rk || !(Rk in yR)) return null;
      const {
        Icon: rk,
        fill: Yk
      } = yR[Rk];
      return (0, Mk.jsx)("div", {
        className: `FortsBadge Fill-${Yk}${jk?` ${jk}`:""}`,
        children: (0, Mk.jsx)(rk, {})
      })
    }
    const AR = "snowballFortsIntroShown";

    function CR(kk) {
      var Rk;
      const jk = (0, bk.h)(Nk, kk.intro),
        [rk, Yk] = (0, ck.useState)(null);
      (0, ck.useEffect)((() => {
        var kk;
        const Rk = performance.now();
        if (jk.until <= Rk) return;
        const rk = null !== (kk = lk.k.getItem(AR)) && void 0 !== kk ? kk : 0;
        lk.k.setItem(AR, rk + 1);
        const Qk = rk < 3;
        Yk({
          view: jk,
          card: Qk,
          until: Qk ? Rk + 11e3 : jk.until,
          closableAt: Rk + 1e3
        })
      }), [jk]);
      return {
        shown: function(kk) {
          const [, Rk] = (0, ck.useState)(0);
          return (0, ck.useEffect)((() => {
            const jk = kk - performance.now();
            if (jk <= 0) return;
            const rk = window.setTimeout((() => {
              Rk((kk => kk + 1))
            }), jk);
            return () => {
              window.clearTimeout(rk)
            }
          }), [kk]), kk > performance.now()
        }(null !== (Rk = null === rk || void 0 === rk ? void 0 : rk.until) && void 0 !== Rk ? Rk : 0) ? rk : null,
        close: (0, ck.useCallback)((() => {
          Yk(null)
        }), [])
      }
    }

    function ER(kk) {
      let {
        view: Rk
      } = kk;
      const {
        t: jk
      } = (0, Lk.D)();
      return (0, Mk.jsxs)(Mk.Fragment, {
        children: [Rk.map, Rk.isNew && (0, Mk.jsx)("span", {
          className: "FortsNewMap",
          children: jk("clientGameLobby:new")
        }), Rk.modifier && `${Rk.map?" \xb7 ":""}${jk(mk[Rk.modifier].name)}`]
      })
    }

    function GR(kk) {
      var Rk, jk;
      let {
        shown: rk,
        team: Yk,
        close: Qk
      } = kk;
      const {
        t: wk
      } = (0, Lk.D)(), {
        isTouchScreen: Tk
      } = (0, TR.p)(["isTouchScreen"]), yk = (0, cR.z)(), [Uk, Ak] = (0, ck.useState)(null), {
        top: Ck
      } = (0, Dk.y)(Uk), Gk = null !== (Rk = null === rk || void 0 === rk ? void 0 : rk.card) && void 0 !== Rk && Rk;
      (0, Bk.b)("FortsStateIntro", Gk);
      const bk = null !== (jk = null === rk || void 0 === rk ? void 0 : rk.closableAt) && void 0 !== jk ? jk : 0;
      if ((0, ck.useEffect)((() => {
          if (!Gk) return;
          const kk = () => {
            performance.now() >= bk && Qk()
          };
          return window.addEventListener("pointerdown", kk, !0), () => {
            window.removeEventListener("pointerdown", kk, !0)
          }
        }), [Gk, bk, Qk]), !Gk || !rk) return null;
      const Ik = Boolean(rk.view.map || rk.view.modifier);
      return (0, Mk.jsxs)("div", {
        ref: Ak,
        className: Ek()("FortsIntro", `Team-${Yk}`),
        style: null === Ck ? void 0 : {
          top: `max(${Ck}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [Ik && (0, Mk.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, Mk.jsx)(ER, {
            view: rk.view
          })
        }), (0, Mk.jsx)("div", {
          className: "FortsIntroLead",
          children: wk("snowballFortsHud:youreOn")
        }), (0, Mk.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === Yk ? (0, Mk.jsx)(kR, {
            className: "FortsIntroCrest"
          }) : (0, Mk.jsx)(RR, {
            className: "FortsIntroCrest"
          }), wk(uk[Yk])]
        }), (0, Mk.jsx)("div", {
          className: "FortsIntroGoal",
          children: wk("snowballFortsHud:introGoal")
        }), (0, Mk.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Mk.jsx)(DR, {
            icon: "snowflake",
            text: wk("snowballFortsHud:stepThrow")
          }), (0, Mk.jsx)(DR, {
            icon: "wall",
            text: wk("snowballFortsHud:stepBuild")
          }), (0, Mk.jsx)(DR, {
            icon: "snowman",
            text: wk("snowballFortsHud:stepThaw")
          })]
        }), !yk && (0, Mk.jsx)("div", {
          className: "FortsIntroClose",
          children: wk(Tk ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, rk.view.key)
    }

    function LR(kk) {
      let {
        shown: Rk,
        team: jk
      } = kk;
      const {
        t: rk
      } = (0, Lk.D)();
      if (!Rk || Rk.card) return null;
      const Yk = Boolean(Rk.view.map || Rk.view.modifier);
      return (0, Mk.jsxs)("div", {
        className: Ek()("FortsTeamChip", `Team-${jk}`),
        children: ["Ice" === jk ? (0, Mk.jsx)(kR, {
          className: "FortsTeamChipCrest"
        }) : (0, Mk.jsx)(RR, {
          className: "FortsTeamChipCrest"
        }), (0, Mk.jsx)("b", {
          children: rk(uk[jk])
        }), Yk && (0, Mk.jsx)("span", {
          children: (0, Mk.jsx)(ER, {
            view: Rk.view
          })
        })]
      }, Rk.view.key)
    }

    function DR(kk) {
      let {
        icon: Rk,
        text: jk
      } = kk;
      return (0, Mk.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Mk.jsx)(UR, {
          icon: Rk,
          className: "FortsStepBadge"
        }), (0, Mk.jsx)("span", {
          children: jk
        })]
      })
    }
    var bR = jk(66248),
      BR = jk(66257);

    function IR(kk) {
      let {
        store: Rk,
        roundOver: jk
      } = kk;
      const {
        t: rk
      } = (0, Lk.D)(), {
        wire: Yk,
        startsAt: Qk
      } = (0, bk.h)(Jk, Rk.board), [wk, Tk, , ck, , yk] = Yk, Uk = ck > 0;
      return !wk || jk && !Uk ? null : (0, Mk.jsx)(bR.e, {
        status: (0, Mk.jsx)(BR.i, {
          waiting: Uk,
          waitingFor: ck,
          startsAt: Qk,
          lead: (0, Mk.jsxs)(Mk.Fragment, {
            children: [wk, Tk && (0, Mk.jsx)("span", {
              className: "FortsNewMap",
              children: rk("clientGameLobby:new")
            })]
          }),
          children: yk ? (0, Mk.jsx)(lR, {
            prize: yk
          }) : void 0
        }),
        cards: null
      })
    }

    function dR(kk) {
      let {
        store: Rk
      } = kk;
      const {
        t: jk
      } = (0, Lk.D)(), rk = (0, bk.h)(Jk, Rk.board).wire[4];
      return 0 === rk.length ? null : (0, Mk.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, Mk.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Mk.jsx)(rR, {
            className: "FortsStarBoardIcon"
          }), jk("snowballFortsHud:starBoard")]
        }), rk.map(((kk, Rk) => {
          let [jk, rk] = kk;
          return (0, Mk.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Mk.jsx)("b", {
              children: Rk + 1
            }), (0, Mk.jsx)("span", {
              children: jk
            }), (0, Mk.jsxs)("em", {
              children: ["\u2b50 ", rk]
            })]
          }, jk)
        })), (0, Mk.jsx)("div", {
          className: "FortsStarBoardHint",
          children: jk("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function lR(kk) {
      let {
        prize: [Rk, jk]
      } = kk;
      const {
        t: rk
      } = (0, Lk.D)();
      return Rk >= jk ? (0, Mk.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, Mk.jsx)(jR, {
          className: "FortsPrizeIcon"
        }), rk("snowballFortsHud:prizeEarned")]
      }) : (0, Mk.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, Mk.jsx)(jR, {
          className: "FortsPrizeIcon"
        }), (0, Mk.jsx)("span", {
          children: rk("snowballFortsHud:prizeGoal", {
            target: jk
          })
        }), (0, Mk.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, Mk.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, Mk.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: Rk / jk * 100 + "%"
              }
            })
          }), (0, Mk.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [Rk, "/", jk]
          })]
        })]
      })
    }
    const SR = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function qR(kk) {
      let {
        store: Rk
      } = kk;
      const {
        t: jk
      } = (0, Lk.D)(), rk = (0, bk.h)(xk, Rk.item), Yk = (0, Ik.f)(rk.endsAt);
      if (!rk.item || Yk <= 0) return null;
      const Qk = Tk[rk.item];
      return (0, Mk.jsxs)("div", {
        className: Ek()("FortsItemChip", `Item-${rk.item}`),
        children: [(0, Mk.jsx)(UR, {
          icon: rk.item,
          className: "FortsItemBadge"
        }), (0, Mk.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Mk.jsxs)("div", {
            className: "FortsItemName",
            children: [jk(Pk[rk.item]), Qk > 0 && (0, Mk.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Qk
              }, ((kk, Rk) => (0, Mk.jsx)("i", {
                className: Ek()({
                  Spent: Rk >= rk.charges
                })
              }, Rk)))
            })]
          }), (0, Mk.jsx)("div", {
            className: "FortsItemHint",
            children: jk(SR[rk.item])
          }), (0, Mk.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Mk.jsx)("i", {
              style: {
                animationDuration: `${rk.ms}ms`,
                animationDelay: `${Math.round(1e3*Yk-rk.ms)}ms`
              }
            })
          })]
        })]
      }, `${rk.item}${rk.endsAt}`)
    }
    const nR = (0, ck.forwardRef)((function(kk, Rk) {
        let {
          item: jk
        } = kk;
        const {
          t: rk
        } = (0, Lk.D)(), {
          Icon: Yk,
          fill: Qk
        } = yR[jk && jk in yR ? jk : "crate"];
        return (0, Mk.jsxs)("div", {
          ref: Rk,
          className: "FortsMarker Kind-crate",
          children: [(0, Mk.jsx)("div", {
            className: `FortsCrateBadge Fill-${Qk}`,
            children: (0, Mk.jsx)(Yk, {
              className: "FortsMarkerIcon"
            })
          }), (0, Mk.jsx)("span", {
            children: rk(jk && jk in Pk ? Pk[jk] : "snowballFortsHud:grab")
          })]
        })
      })),
      KR = "--fortsTopBarBottom",
      aR = 2 * Math.PI * 15;

    function pR(kk) {
      let {
        store: Rk,
        reticle: jk,
        markers: rk
      } = kk;
      const Yk = (0, bk.h)(zk, Rk.round),
        Qk = (0, bk.h)(Fk, Rk.self),
        wk = (0, bk.h)(Hk, Rk.toasts),
        Tk = (0, bk.h)(Zk, Rk.markers),
        ck = (0, bk.h)(Xk, Rk.frozenBy),
        yk = "roundEnd" === (0, bk.h)(tk, Rk.roundEnd).wire[0],
        Uk = "round" === Yk.wire[0] ? Yk.wire[1] : null,
        Ak = CR(Rk);
      return (0, Mk.jsxs)(Mk.Fragment, {
        children: [(0, Mk.jsx)(tR, {
          wire: Tk,
          markers: rk
        }), (0, Mk.jsx)(oR, {
          self: Qk,
          frozenByName: ck[0],
          markers: rk
        }), (0, Mk.jsx)(ZR, {
          reticle: jk
        }), Uk && (0, Mk.jsx)(GR, {
          shown: Ak.shown,
          team: Uk,
          close: Ak.close
        }), (0, Mk.jsx)(wR, {
          store: Rk
        }), (0, Mk.jsx)(XR, {
          toast: wk.big,
          className: "FortsBig"
        }), !yk && (0, Mk.jsx)(zR, {
          round: Yk,
          markers: rk,
          intro: Ak.shown
        }), !Uk && (0, Mk.jsx)(IR, {
          store: Rk,
          roundOver: yk
        }), !Uk && !yk && (0, Mk.jsx)(dR, {
          store: Rk
        }), (0, Mk.jsxs)(Gk.f, {
          children: [(0, Mk.jsx)(qR, {
            store: Rk
          }), (0, Mk.jsx)(XR, {
            toast: wk.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const zR = (0, ck.memo)((function(kk) {
      let {
        round: Rk,
        markers: jk,
        intro: rk
      } = kk;
      const {
        t: Yk
      } = (0, Lk.D)(), [Qk, wk] = (0, ck.useState)(null), {
        top: Tk
      } = (0, Dk.y)(Qk), yk = "round" === Rk.wire[0] ? Rk.wire[5] : null;
      if ((0, ck.useLayoutEffect)((() => {
          if (!Qk) return;
          const kk = Qk.querySelector(".FortsClock"),
            Rk = () => {
              var Rk, rk;
              const Yk = (null !== kk && void 0 !== kk ? kk : Qk).getBoundingClientRect().bottom;
              jk.setTopBarBottom(Yk), jk.refreshRootFont();
              const wk = null !== (Rk = null === (rk = Qk.offsetParent) || void 0 === rk ? void 0 : rk.getBoundingClientRect().top) && void 0 !== Rk ? Rk : 0;
              document.documentElement.style.setProperty(KR, `${Math.ceil(Yk-wk)}px`)
            };
          Rk();
          const rk = new ResizeObserver(Rk);
          return rk.observe(Qk), null === kk || void 0 === kk || kk.addEventListener("transitionend", Rk), kk && rk.observe(kk), () => {
            rk.disconnect(), null === kk || void 0 === kk || kk.removeEventListener("transitionend", Rk), jk.setTopBarBottom(0), document.documentElement.style.removeProperty(KR)
          }
        }), [Qk, Tk, yk, jk]), "round" !== Rk.wire[0]) return null;
      const [, Uk, Ak, Ck, , Gk] = Rk.wire, bk = Ak / Ck * 100;
      return (0, Mk.jsxs)("div", {
        ref: wk,
        className: Ek()("FortsTopBar", `You-${Uk}`, `Phase-${Gk}`),
        style: null === Tk ? void 0 : {
          top: Tk
        },
        children: [(0, Mk.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Mk.jsx)(kR, {
            className: "FortsCrestIcon"
          }), (0, Mk.jsx)("span", {
            children: Yk("snowballFortsHud:ice")
          }), "Ice" === Uk && (0, Mk.jsx)("em", {
            children: Yk("snowballFortsHud:you")
          })]
        }), (0, Mk.jsx)(FR, {
          team: "Ice",
          rows: Ak,
          leading: 2 * Ak > Ck,
          move: Rk.move
        }), (0, Mk.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Mk.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${bk}%`
            }
          }), (0, Mk.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${bk}%`
            }
          }, Ak)]
        }), (0, Mk.jsx)(FR, {
          team: "Snow",
          rows: Ck - Ak,
          leading: 2 * Ak < Ck,
          move: Rk.move
        }), (0, Mk.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Mk.jsx)(RR, {
            className: "FortsCrestIcon"
          }), (0, Mk.jsx)("span", {
            children: Yk("snowballFortsHud:snow")
          }), "Snow" === Uk && (0, Mk.jsx)("em", {
            children: Yk("snowballFortsHud:you")
          })]
        }), (0, Mk.jsx)(HR, {
          round: Rk
        }), (0, Mk.jsx)(LR, {
          shown: rk,
          team: Uk
        })]
      })
    }));

    function FR(kk) {
      var Rk, jk;
      let {
        team: rk,
        rows: Yk,
        leading: Qk,
        move: wk
      } = kk;
      const Tk = (null === wk || void 0 === wk ? void 0 : wk.gainer) === rk ? wk : null,
        [yk, Uk] = (0, ck.useState)(null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk.key) && void 0 !== Rk ? Rk : 0),
        Ak = null !== Tk && Tk.key !== yk;
      return (0, Mk.jsxs)("div", {
        className: Ek()("FortsRowsHeld", rk, {
          Leading: Qk
        }),
        children: [(0, Mk.jsx)("b", {
          className: Ek()({
            Gained: Ak
          }),
          children: Yk
        }, `rows${null!==(jk=null===Tk||void 0===Tk?void 0:Tk.key)&&void 0!==jk?jk:0}`), Ak && (0, Mk.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            Uk(Tk.key)
          },
          children: ["+", Tk.rows]
        }, `gain${Tk.key}`)]
      })
    }

    function HR(kk) {
      let {
        round: Rk
      } = kk;
      const {
        t: jk
      } = (0, Lk.D)(), rk = Math.max(0, Math.ceil((0, Ik.f)(Rk.endsAt)));
      if ("round" !== Rk.wire[0]) return null;
      const Yk = Rk.wire[5],
        Qk = "starting" === Yk ? Math.ceil(Rk.wire[4] / 1e3) : rk,
        wk = "starting" !== Yk && rk <= 10;
      return (0, Mk.jsxs)("div", {
        className: Ek()("FortsClock", {
          Urgent: wk
        }),
        children: ["blizzard" === Yk && (0, Mk.jsx)("span", {
          className: "FortsClockTag",
          children: jk("snowballFortsHud:blizzard")
        }), "suddenDeath" === Yk && (0, Mk.jsx)("span", {
          className: "FortsClockTag",
          children: jk("snowballFortsHud:suddenDeath")
        }), (0, Mk.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Qk / 60), ":", String(Qk % 60).padStart(2, "0")]
        }, wk ? Qk : "time")]
      })
    }
    const ZR = (0, ck.memo)((function(kk) {
      let {
        reticle: Rk
      } = kk;
      return (0, Mk.jsxs)("div", {
        className: "FortsReticle",
        ref: Rk.bindElement,
        children: [(0, Mk.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Mk.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Mk.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: aR
            }
          }), (0, Mk.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Mk.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Mk.jsx)(kR, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function oR(kk) {
      let {
        self: Rk,
        frozenByName: jk,
        markers: rk
      } = kk;
      const {
        t: Yk
      } = (0, Lk.D)(), Qk = (0, Ik.f)(Rk.frozenEndsAt), wk = 0 !== Rk.frozenEndsAt && Qk > 0, Tk = (0, Ik.f)(Rk.protectedEndsAt) > 0 && 0 !== Rk.protectedEndsAt;
      return (0, Bk.b)("FortsStateFrozen", wk), wk ? (0, Mk.jsxs)("div", {
        className: Ek()("FortsFrozen", {
          Thawing: Rk.thawing
        }),
        children: [(0, Mk.jsx)("div", {
          className: "FortsFrost"
        }), (0, Mk.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Mk.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Mk.jsx)(kR, {
              className: "FortsFrozenIcon"
            }), Yk("snowballFortsHud:frozen")]
          }), jk && (0, Mk.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Mk.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: rk.bindArrow,
              children: "\u25b2"
            }), Yk("snowballFortsHud:frozenBy", {
              name: Ok(jk)
            })]
          }), (0, Mk.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Mk.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Mk.jsx)("i", {
                style: {
                  animationDuration: `${Rk.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Qk-Rk.frozenMs)}ms`
                }
              }, Rk.frozenEndsAt)
            }), (0, Mk.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Qk)
            })]
          }), (0, Mk.jsx)("div", {
            className: "FortsFrozenHint",
            children: Rk.thawing ? Yk("snowballFortsHud:thawing") : Yk("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Tk ? (0, Mk.jsx)("div", {
        className: "FortsSafe",
        children: Yk("snowballFortsHud:safe")
      }) : null
    }
    const tR = (0, ck.memo)((function(kk) {
      let {
        wire: Rk,
        markers: jk
      } = kk;
      const {
        t: rk
      } = (0, Lk.D)();
      return (0, Mk.jsxs)("div", {
        ref: jk.bindRoot,
        className: "FortsMarkers",
        children: [(0, Mk.jsxs)("div", {
          ref: jk.bindThawBar,
          className: "FortsThawBar",
          children: [(0, Mk.jsx)("span", {
            children: rk("snowballFortsHud:thawingFriend")
          }), (0, Mk.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, Mk.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, Mk.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, Mk.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: Rk.map(((kk, Rk) => {
            let [rk] = kk;
            return "frozenFriend" === rk ? (0, Mk.jsxs)("g", {
              ref: jk.bindRing(Rk),
              children: [(0, Mk.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, Mk.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${rk}${Rk}`) : null
          }))
        }), Rk.map(((kk, Rk) => {
          let [Yk, , , , , , Qk] = kk;
          return "crate" === Yk ? (0, Mk.jsx)(nR, {
            ref: jk.bindMarker(Rk),
            item: null !== Qk && void 0 !== Qk ? Qk : ""
          }, `${Yk}${Rk}`) : "present" === Yk ? (0, Mk.jsxs)("div", {
            ref: jk.bindMarker(Rk),
            className: "FortsMarker Kind-present",
            children: [(0, Mk.jsx)(jR, {
              className: "FortsMarkerIcon"
            }), (0, Mk.jsx)("span", {
              children: rk("snowballFortsHud:grab")
            })]
          }, `${Yk}${Rk}`) : (0, Mk.jsxs)("div", {
            ref: jk.bindMarker(Rk),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, Mk.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, Mk.jsx)(kR, {
                className: "FortsMarkerIcon"
              }), (0, Mk.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, Mk.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, Mk.jsx)("span", {
              className: "FortsThawOut",
              children: rk("snowballFortsHud:thaw")
            }), (0, Mk.jsx)("span", {
              className: "FortsThawBlocked",
              children: rk("snowballFortsHud:thawBlocked")
            }), (0, Mk.jsxs)("span", {
              className: "FortsThawIn",
              children: [rk("snowballFortsHud:thawStay"), " ", (0, Mk.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${Yk}${Rk}`)
        }))]
      })
    }));

    function XR(kk) {
      let {
        toast: Rk,
        className: jk
      } = kk;
      const {
        t: rk
      } = (0, Lk.D)(), Yk = function(kk) {
        const [, Rk] = (0, ck.useState)(0);
        (0, ck.useEffect)((() => {
          if (!kk) return;
          const jk = [kk.until, kk.until + qk].map((kk => window.setTimeout((() => {
            Rk((kk => kk + 1))
          }), Math.max(0, kk - performance.now()))));
          return () => {
            for (const kk of jk) window.clearTimeout(kk)
          }
        }), [kk]);
        const jk = performance.now();
        if (!kk || jk >= kk.until + qk) return "hidden";
        return jk >= kk.until ? "leaving" : "shown"
      }(Rk);
      if ("hidden" === Yk || !Rk) return null;
      const [, Qk, wk, , Tk] = Rk.wire, {
        title: yk,
        detail: Uk
      } = function(kk, Rk) {
        switch (Rk[0]) {
          case "countdown":
            return {
              title: String(Rk[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: kk(hk[Rk[1]].title), detail: kk("snowballFortsHud:toastMomentSoon", {
                seconds: Rk[2]
              })
            };
          case "moment":
            return {
              title: kk(hk[Rk[1]].title), detail: kk(hk[Rk[1]].detail)
            };
          case "modifier": {
            const jk = mk[Rk[1]];
            return {
              title: kk("snowballFortsHud:toastModifier", {
                name: kk(jk.name)
              }),
              detail: kk(jk.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: kk("streakLost" === Rk[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: kk("snowballFortsHud:toastStreakEnded", {
                by: Ok(Rk[1]),
                name: Ok(Rk[2]),
                rows: Rk[3]
              })
            };
          case "streakYou":
            return {
              title: kk("snowballFortsHud:toastStreakYou", {
                count: Rk[1]
              }), detail: kk("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: Rk[1] ? kk("snowballFortsHud:toastCrateFor", {
                team: kk(uk[Rk[1]])
              }) : kk("snowballFortsHud:toastCrateDrop"), detail: kk(Rk[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: kk("snowballFortsHud:toastAlreadyHaveItem", {
                item: kk(Pk[Rk[1]])
              }), detail: kk("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: kk(ek[Rk[0]], {
                item: kk(Pk[Rk[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: kk("snowballFortsHud:toastEnemyHasItem", {
                name: Ok(Rk[1]),
                item: kk(Pk[Rk[2]])
              }), detail: kk("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === Rk[1] ? kk("snowballFortsHud:toastMistletoeThawedOne") : kk("snowballFortsHud:toastMistletoeThawedMany", {
                count: Rk[1]
              }), detail: kk("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return Rk[2] ? {
              title: kk("snowballFortsHud:toastPresentForYou"),
              detail: kk("snowballFortsHud:toastPresentGrab", {
                rows: Rk[3]
              })
            } : {
              title: kk("snowballFortsHud:toastPresentFor", {
                team: kk(uk[Rk[1]])
              }),
              detail: kk("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: kk("snowballFortsHud:toastGotPresent"), detail: kk("snowballFortsHud:toastPresentMoves", {
                rows: Rk[1]
              })
            };
          case "almostThere":
            return {
              title: kk("snowballFortsHud:toastAlmostThere"), detail: kk("snowballFortsHud:toastPushInto", {
                team: kk(uk[Rk[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [jk, rk] = Wk[Rk[0]];
            return {
              title: kk(jk, {
                name: Ok(Rk[1])
              }),
              detail: kk(rk)
            }
          }
          default: {
            const [jk, rk] = gk[Rk[0]];
            return {
              title: kk(jk),
              detail: rk ? kk(rk) : ""
            }
          }
        }
      }(rk, Qk), Ak = (0, Mk.jsxs)("div", {
        className: Ek()(jk, `Tone-${wk}`, {
          Leaving: "leaving" === Yk,
          HasIcon: !!Tk
        }),
        children: [(0, Mk.jsx)(UR, {
          icon: Tk,
          className: `${jk}Badge`
        }), (0, Mk.jsxs)("div", {
          className: `${jk}Text`,
          children: [(0, Mk.jsx)("div", {
            className: `${jk}Title`,
            children: yk
          }), Uk && (0, Mk.jsx)("div", {
            className: `${jk}Detail`,
            children: Uk
          })]
        })]
      }, Rk.key);
      return "FortsPlate" === jk ? (0, Mk.jsx)("div", {
        className: Ek()("FortsPlateWrap", {
          Leaving: "leaving" === Yk
        }),
        children: Ak
      }, Rk.key) : Ak
    }
    var xR = jk(66342),
      JR = jk(66563);
    const NR = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class vR {
      constructor(kk, Rk, jk) {
        this.api = kk, this.localPlayerId = Rk, this.store = jk, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = fR(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = kk => {
          this.bar = kk ? {
            root: kk,
            fill: kk.querySelector(".FortsThawBarFill"),
            seconds: kk.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = kk => {
          this.root = kk, this.shownSelfFrozen = !1
        }, this.bindArrow = kk => {
          this.arrow = kk, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.zB = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = fR()
        }, window.addEventListener("resize", this.zB)
      }
      bindMarker(kk) {
        let Rk = this.refs.get(kk);
        return Rk || (Rk = Rk => {
          this.shownFlags.delete(kk), this.shownEdgeDeg.delete(kk), Rk ? this.markers.set(kk, {
            marker: Rk,
            meter: Rk.querySelector(".FortsThawMeterFill"),
            seconds: Rk.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(kk)
        }, this.refs.set(kk, Rk)), Rk
      }
      bindRing(kk) {
        let Rk = this.ringRefs.get(kk);
        return Rk || (Rk = Rk => {
          Rk ? this.rings.set(kk, {
            group: Rk,
            paths: [...Rk.querySelectorAll("path")]
          }) : this.rings.delete(kk)
        }, this.ringRefs.set(kk, Rk)), Rk
      }
      setTopBarBottom(kk) {
        this.topBarBottom = kk
      }
      refreshRootFont() {
        this.rootFontPx = fR()
      }
      frame(kk) {
        const Rk = (50 - kk.screenBandPct.y) / 100 * this.viewport.height,
          jk = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Rk
          },
          rk = this.api.checkValid(this.localPlayerId) ? this.api.kS(this.localPlayerId) : null,
          Yk = performance.now(),
          wk = this.store.self.frozenEndsAt > Yk;
        this.root && wk !== this.shownSelfFrozen && (this.shownSelfFrozen = wk, this.root.classList.toggle("SelfFrozen", wk)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((kk => {
          let [Rk] = kk;
          return "frozenFriend" === Rk
        })).length));
        let Tk = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const ck = (this.touch ? 3 : 2.5) * this.rootFontPx,
          yk = this.store.markers.map(((kk, Rk) => Rk)).sort(((kk, Rk) => {
            var jk, rk;
            return (null !== (jk = NR[this.store.markers[kk][0]]) && void 0 !== jk ? jk : 9) - (null !== (rk = NR[this.store.markers[Rk][0]]) && void 0 !== rk ? rk : 9)
          }));
        for (const Uk of yk) {
          const [Rk, yk, Ak, Ck, Ek, Gk] = this.store.markers[Uk], Lk = this.markers.get(Uk);
          if (!Lk) continue;
          this.target[0] = yk, this.target[1] = Ak + 3.3, this.target[2] = Ck;
          const Dk = kk.projectWorldPosToViewport(this.target),
            bk = null !== Dk && void 0 !== Dk ? Dk : kk.projectWorldPosToScreenPos(this.target),
            Bk = (0, JR.b)({
              x: bk.x,
              y: bk.y,
              text: Dk
            }, jk, this.viewport),
            Ik = !Dk || Bk.x !== bk.x || Bk.y !== bk.y;
          if (Ik && this.touch && Bk.y > 55 && (Bk.x = Math.min(Bk.x, 78)), Ik) {
            this.spreadOnEdge(Bk);
            const kk = Math.round(180 * Math.atan2((Bk.y - 50) / 100 * this.viewport.height, (Bk.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Uk) !== kk && (this.shownEdgeDeg.set(Uk, kk), Lk.marker.style.setProperty("--edgeDeg", 5 * kk + "deg"))
          }
          Ik || this.spreadOnScreen(Bk);
          const dk = !Ik && Math.hypot((Bk.x - 50) / 100 * this.viewport.width, (Bk.y - 50) / 100 * this.viewport.height) < ck;
          if (this.showFlags(Uk, Lk.marker, Ik, dk), (0, xR.c)(Lk.marker, Math.round(100 * Bk.x) / 100, Math.round(100 * Bk.y) / 100), "frozenFriend" === Rk) {
            const Rk = rk && !wk ? Math.hypot(rk[0] - yk, rk[2] - Ck) : 1 / 0,
              jk = this.runThaw(Uk, Lk, Rk <= Qk, Ek, Gk, Yk);
            Rk <= Qk && (Tk = Math.max(Tk, jk)), this.drawRing(Uk, kk, yk, Ak, Ck, Rk)
          }
        }
        this.showBar(Tk), this.turnArrow(kk.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.zB), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(kk, Rk, jk, rk, Yk, Qk) {
        let Tk = this.thaw.get(kk);
        Tk || (Tk = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(kk, Tk)), jk && !Tk.inRange && (Tk.enteredAt = Qk);
        let ck = 0;
        var yk;
        (Yk && (ck = rk + (Qk - this.store.markersAt) / wk * 100), jk && (ck = Math.max(ck, (Qk - Tk.enteredAt) / wk * 100)), ck = jk || Yk ? Math.min(100, Math.max(ck, Tk.shownPct)) : 0, jk !== Tk.inRange && (Tk.inRange = jk, Rk.marker.classList.toggle("InRange", jk)), Math.round(ck) !== Math.round(Tk.shownPct)) && (null === (yk = Rk.meter) || void 0 === yk || yk.style.setProperty("stroke-dashoffset", String(100 - Math.round(ck))));
        Tk.shownPct = ck;
        const Uk = iR(ck);
        return Rk.seconds && Uk !== Tk.seconds && (Tk.seconds = Uk, Rk.seconds.textContent = Uk), ck
      }
      showFlags(kk, Rk, jk, rk) {
        const Yk = (jk ? 1 : 0) | (rk ? 2 : 0);
        this.shownFlags.get(kk) === Yk && this.shownMarkerEls.get(kk) === Rk || (this.shownFlags.set(kk, Yk), this.shownMarkerEls.set(kk, Rk), Rk.classList.toggle("AtEdge", jk), Rk.classList.toggle("NearCentre", rk))
      }
      spreadOnScreen(kk) {
        const {
          width: Rk,
          height: jk
        } = this.viewport;
        for (let rk = 0; rk < 4; rk++) {
          const rk = this.screenPlaced.find((rk => Math.hypot((rk.x - kk.x) / 100 * Rk, (rk.y - kk.y) / 100 * jk) < 52));
          if (!rk) break;
          const Yk = kk.x >= rk.x ? 1 : -1;
          kk.x = Math.max(2, Math.min(98, rk.x + Yk * (60 / Rk) * 100))
        }
        this.screenPlaced.push({
          x: kk.x,
          y: kk.y
        })
      }
      spreadOnEdge(kk) {
        const {
          width: Rk,
          height: jk
        } = this.viewport, rk = Math.abs(kk.x - 50) / 100 >= Math.abs(kk.y - 50) / 100 - .001 && (kk.x < 10 || kk.x > 90);
        for (let Yk = 0; Yk < 6; Yk++) {
          if (!this.edgePlaced.some((rk => Math.hypot((rk.x - kk.x) / 100 * Rk, (rk.y - kk.y) / 100 * jk) < 48))) break;
          rk ? kk.y = Math.min(90, kk.y + 48 / jk * 100) : kk.x = Math.min(90, kk.x + 48 / Rk * 100)
        }
        this.edgePlaced.push({
          x: kk.x,
          y: kk.y
        })
      }
      showBar(kk) {
        var Rk;
        if (!this.bar) return;
        const jk = Math.round(kk);
        if (jk === this.barShownPct) return;
        const rk = jk >= 0;
        if (rk !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", rk), this.barShownPct = jk, jk < 0) return;
        null === (Rk = this.bar.fill) || void 0 === Rk || Rk.style.setProperty("transform", `scaleX(${jk/100})`);
        const Yk = iR(kk);
        this.bar.seconds && Yk !== this.barSeconds && (this.barSeconds = Yk, this.bar.seconds.textContent = Yk)
      }
      keepThawFor(kk) {
        kk !== this.shownCount && (this.shownCount = kk, this.thaw.clear())
      }
      drawRing(kk, Rk, jk, rk, Yk, wk) {
        var Tk;
        const ck = this.rings.get(kk);
        if (!ck) return;
        const yk = wk <= Qk;
        ck.group.classList.contains("InRange") !== yk && ck.group.classList.toggle("InRange", yk);
        let Uk = "";
        if (wk <= 24) {
          let kk = !1;
          for (let wk = 0; wk <= 40; wk++) {
            const Tk = wk / 40 * Math.PI * 2;
            this.target[0] = jk + Math.cos(Tk) * Qk, this.target[1] = rk + .06, this.target[2] = Yk + Math.sin(Tk) * Qk;
            const ck = Rk.projectWorldPosToViewport(this.target);
            ck ? (Uk += `${kk?"L":"M"}${ck.x.toFixed(2)} ${ck.y.toFixed(2)}`, kk = !0) : kk = !1
          }
        }
        if ((null === (Tk = ck.paths[0]) || void 0 === Tk ? void 0 : Tk.getAttribute("d")) !== Uk)
          for (const Qk of ck.paths) Qk.setAttribute("d", Uk)
      }
      turnArrow(kk) {
        const [Rk, jk, rk] = this.store.frozenBy;
        if (!this.arrow || !Rk || !this.api.checkValid(this.localPlayerId)) return;
        const Yk = this.api.kS(this.localPlayerId),
          Qk = Math.round(180 * (Math.atan2(jk - Yk[0], rk - Yk[2]) - kk) / Math.PI);
        Qk !== this.shownArrowDeg && (this.shownArrowDeg = Qk, this.arrow.style.transform = `rotate(${Qk}deg)`)
      }
    }
    const fR = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      iR = kk => `${Math.max(0,(100-kk)/100*1.5).toFixed(1)}s`;
    var VR = jk(45562),
      sR = jk(39035);
    const uR = "FortsHudActive";
    class PR {
      constructor(kk, Rk, jk) {
        this.api = kk, this.localPlayerId = Rk, this.store = jk, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = kk => {
          this.element = kk, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = kk => {
          let {
            duration: Rk
          } = kk;
          if (!(Rk >= 300) || !this.holdsLauncher()) return;
          const jk = performance.now();
          this.firedAt = jk, this.readyAt = jk + Rk, this.fireMs = Rk
        }, this.onTouchEnd = kk => {
          const Rk = kk.changedTouches[0];
          Rk && kk.target instanceof HTMLCanvasElement && (this.tap = {
            x: Rk.clientX,
            y: Rk.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(uR), this.barToken = dk.l.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const kk = this.element;
        if (!kk) return;
        const Rk = performance.now(),
          jk = this.store.self.frozenEndsAt > Rk,
          rk = Math.max(0, this.readyAt - Rk),
          Yk = Math.round(48 * (1 - Math.min(1, rk / this.fireMs))) / 48;
        Yk !== this.shownFill && (this.shownFill = Yk, kk.style.setProperty("--fortsReload", String(Yk)));
        const Qk = 0 === rk;
        Qk !== this.shownReady && (Qk && !1 === this.shownReady && !jk && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Qk, kk.classList.toggle("Ready", Qk)), jk !== this.shownFrozen && (this.shownFrozen = jk, kk.classList.toggle("Frozen", jk));
        const wk = (0, sR.e)();
        wk !== this.shownTapAim && (this.shownTapAim = wk, kk.classList.toggle("TapAim", wk)), Qk || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const Tk = wk && this.tapPlaced && Rk < this.tapShownUntil;
        Tk !== this.shownTapVisible && (this.shownTapVisible = Tk, kk.classList.toggle("TapShown", Tk))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const kk = performance.now();
        if (!(this.store.self.frozenEndsAt > kk) && this.holdsLauncher()) {
          if ((0, sR.e)()) {
            if (kk - this.tap.at > 150) return;
            this.placeAtTap()
          }
          kk >= this.readyAt - VR.d || kk - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const kk of this.timers.values()) window.clearTimeout(kk);
        dk.l.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(uR), this.element = null
      }
      holdsLauncher() {
        var kk;
        return "Snowball Launcher" === (null === (kk = this.api.YV(this.localPlayerId)) || void 0 === kk ? void 0 : kk.name)
      }
      placeAtTap() {
        const kk = this.element;
        kk && (this.tapPlaced = !0, kk.style.setProperty("--fortsTapX", `${this.tap.x}px`), kk.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(kk, Rk) {
        const jk = this.element;
        jk && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + Rk), jk.classList.remove(kk), jk.offsetWidth, jk.classList.add(kk), window.clearTimeout(this.timers.get(kk)), this.timers.set(kk, window.setTimeout((() => {
          jk.classList.remove(kk)
        }), Rk)))
      }
    }
    class mR {
      constructor(kk) {
        this.api = kk, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(kk, Rk) {
        const jk = document.createElement("div");
        jk.className = "FortsSplat Froze", jk.hidden = !0;
        for (let Yk = 0; Yk < 8; Yk++) {
          const kk = document.createElement("i");
          kk.style.rotate = 45 * Yk + "deg", jk.append(kk)
        }
        const rk = document.createElement("b");
        rk.textContent = "FROZEN!", jk.append(rk), this.root.append(jk), this.splats.push({
          element: jk,
          victimId: kk,
          feet: Rk,
          until: performance.now() + 800
        })
      }
      frame(kk) {
        if (0 === this.splats.length) return;
        const Rk = performance.now();
        this.splats = this.splats.filter((jk => {
          var rk;
          if (Rk >= jk.until) return jk.element.remove(), !1;
          const Yk = null !== (rk = this.api.getPositionView(jk.victimId)) && void 0 !== rk ? rk : jk.feet;
          this.target[0] = Yk[0], this.target[1] = Yk[1] + 1.1, this.target[2] = Yk[2];
          const Qk = kk.projectWorldPosToViewport(this.target);
          return (0, xR.d)(jk.element, !Qk), Qk && (0, xR.c)(jk.element, Qk.x, Qk.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const hR = {
      ...Ak.f,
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
    const gR = function(kk, Rk, jk, rk) {
      let {
        localPlayerId: Yk
      } = rk;
      const Qk = new sk;
      let wk = null,
        Tk = null,
        Ak = null,
        Ck = null,
        Ek = null;
      return {
        onCreate: kk => {
          wk = new PR(kk, Yk, Qk), Tk = new vR(kk, Yk, Qk), Ak = new mR(kk), Ck = new Uk.d(kk, hR), Ek = (0, yk.V)((0, ck.createElement)(pR, {
            store: Qk,
            reticle: wk,
            markers: Tk
          }))
        },
        onClose: () => {
          var kk, Rk, jk, rk, Yk;
          null === (kk = Ek) || void 0 === kk || kk(), null === (Rk = wk) || void 0 === Rk || Rk.dispose(), wk = null, null === (jk = Tk) || void 0 === jk || jk.dispose(), Tk = null, null === (rk = Ak) || void 0 === rk || rk.dispose(), Ak = null, null === (Yk = Ck) || void 0 === Yk || Yk.dispose(), Ck = null, Qk.dispose()
        },
        onAfterRender: (kk, Rk) => {
          var jk, rk, Yk, ck;
          null === (jk = wk) || void 0 === jk || jk.frame(), null === (rk = Tk) || void 0 === rk || rk.frame(Rk), null === (Yk = Ak) || void 0 === Yk || Yk.frame(Rk), null === (ck = Ck) || void 0 === ck || ck.onAfterRender(Rk.cameraPosition, function(kk) {
            const Rk = kk.round.wire;
            return "round" !== Rk[0] ? 0 : "blizzard" === Rk[5] || "suddenDeath" === Rk[5] ? 1 : .25
          }(Qk))
        },
        onPlayerClick: kk => {
          var Rk;
          kk === Yk && (null === (Rk = wk) || void 0 === Rk || Rk.clicked())
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          switch (kk) {
            case "fortsRound":
              Qk.receiveRound(Rk);
              break;
            case "fortsSelf":
              Qk.receiveSelf(Rk);
              break;
            case "fortsToast":
              Qk.receiveToast(Rk);
              break;
            case "fortsIntro":
              Qk.receiveIntro(Rk);
              break;
            case "fortsHit": {
              var jk, rk;
              const [kk, Yk, Qk, Tk] = Rk;
              null === (jk = wk) || void 0 === jk || jk.hit(), null === (rk = Ak) || void 0 === rk || rk.add(kk, [Yk, Qk, Tk]);
              break
            }
            case "fortsFrozenBy":
              Qk.receiveFrozenBy(Rk);
              break;
            case "fortsMarkers":
              Qk.receiveMarkers(Rk);
              break;
            case "fortsBoard":
              Qk.receiveBoard(Rk);
              break;
            case "fortsItem":
              Qk.receiveItem(Rk);
              break;
            case "fortsRoundEnd":
              Qk.receiveRoundEnd(Rk)
          }
        }
      }
    }
  },
  66154: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      h: () => Qk
    });
    const rk = 1 / .6,
      Yk = {
        kind: "smokePuff"
      };
    class Qk {
      constructor(kk, Rk, jk) {
        this.style = kk, this.capacity = Rk, this.half = jk, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, Rk, jk) {
        var rk;
        let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (jk === this.lastFrame) return !1;
        if (this.lastFrame = jk, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Qk = null !== (rk = this.particles) && void 0 !== rk ? rk : this.make(kk, Rk, jk);
        return Qk && (Qk.moveTo(Rk, this.half), Qk.emit(Yk)), !0
      }
      make(kk, Rk, jk) {
        if (jk - this.failedFrame < this.retryFrames && jk >= this.failedFrame) return null;
        const Qk = kk.createParticles(function(kk, Rk) {
          var jk;
          const [
            [Qk, wk, Tk],
            [ck, yk, Uk]
          ] = kk.colours, [Ak, Ck] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, Ek = {
            minColor: [Qk, wk, Tk, Ak],
            maxColor: [ck, yk, Uk, Ck]
          }, Gk = [{
            timeFraction: 0,
            ...Ek
          }];
          return kk.hold && Gk.push({
            timeFraction: kk.hold,
            ...Ek
          }), Gk.push({
            timeFraction: 1,
            minColor: [Qk, wk, Tk, 0],
            maxColor: [ck, yk, Uk, 0]
          }), {
            texture: null !== (jk = kk.texture) && void 0 !== jk ? jk : kk.soft ? Yk : "square_particle",
            capacity: Rk,
            minLifeTime: kk.life[0] / rk,
            maxLifeTime: kk.life[1] / rk,
            minEmitPower: kk.power[0] * rk,
            maxEmitPower: kk.power[1] * rk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * rk * rk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: Gk,
            blendMode: kk.blendMode
          }
        }(this.style, this.capacity), {
          pos: Rk,
          half: this.half
        });
        return Qk.isLive() ? (this.retryFrames = 0, this.particles = Qk, Qk) : (Qk.dispose(), this.failedFrame = jk, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66651: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(117);
    class Yk {
      constructor(kk, Rk) {
        this.api = kk, this.style = Rk, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, rk.isMobile)() ? Rk.touch : Rk.desktop;
        const {
          half: jk,
          low: Yk,
          high: Qk
        } = Rk.box;
        this.boxHalfExtents = [jk, (Qk - Yk) / 2, jk]
      }
      onAfterRender(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const jk = performance.now(),
          rk = 0 === this.lastMs ? 0 : Math.min(jk - this.lastMs, 250) / 1e3;
        this.lastMs = jk;
        const {
          half: Yk,
          low: Qk,
          high: wk
        } = this.style.box, Tk = Math.hypot(kk[0] - this.last[0], kk[1] - this.last[1], kk[2] - this.last[2]) > Yk;
        if (this.last[0] = kk[0], this.last[1] = kk[1], this.last[2] = kk[2], Tk && this.dispose(), (Tk || jk >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = jk + 250, this.roofed = this.hasRoof(kk)), !this.api.particlesEnabled()) return void this.dispose();
        const ck = this.tier.perS * Rk;
        if (this.roofed || ck <= 0) return void(this.budget = 0);
        const yk = this.at;
        let Uk;
        yk[0] = kk[0], yk[1] = kk[1] + (Qk + wk) / 2, yk[2] = kk[2], this.system ? (this.budget = Math.min(this.budget + ck * rk, ck / 4), Uk = Math.floor(this.budget), this.budget -= Uk) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: yk,
          half: this.boxHalfExtents
        }), Uk = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Uk > 0 && (this.system.moveTo(yk, this.boxHalfExtents), this.system.emit(Uk))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var kk;
        null === (kk = this.system) || void 0 === kk || kk.dispose(), this.system = null
      }
      hasRoof(kk) {
        let [Rk, jk, rk] = kk;
        const Yk = Math.floor(Rk),
          Qk = Math.floor(rk);
        let wk = 0;
        for (let Tk = Math.floor(jk) + 1; Tk <= Math.floor(jk) + this.style.box.high; Tk++)
          if (wk = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Yk, Tk, Qk)) ? wk + 1 : 0, wk >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66657: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      f: () => ck
    });
    var rk = jk(3992),
      Yk = jk(66154);

    function Qk(kk, Rk, jk, rk) {
      let [Yk, Qk, wk] = kk;
      return [{
        timeFraction: 0,
        minColor: [Yk, Qk, wk, 0]
      }, {
        timeFraction: jk,
        minColor: [Yk, Qk, wk, Rk]
      }, {
        timeFraction: rk,
        minColor: [Yk, Qk, wk, Rk]
      }, {
        timeFraction: 1,
        minColor: [Yk, Qk, wk, 0]
      }]
    }
    const wk = [8, 12],
      Tk = .3,
      ck = {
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
          minLifeTime: wk[0] / Yk.d,
          maxLifeTime: wk[1] / Yk.d,
          minEmitPower: 1.1 * Yk.d * .8,
          maxEmitPower: 1.1 * Yk.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Tk, -1, Tk],
          colorGradients: Qk([245, 250, 255], .9, .12, .85),
          blendMode: rk.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      yk = [.9, 1.2],
      Uk = [.04, .1],
      Ak = {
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
          minLifeTime: yk[0] / Yk.d,
          maxLifeTime: yk[1] / Yk.d,
          minEmitPower: 14 * Yk.d * .9,
          maxEmitPower: 14 * Yk.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Uk[0], -1, Uk[0]],
          dir2: [Uk[1], -1, Uk[1]],
          colorGradients: Qk([190, 210, 235], .6, .08, .9),
          blendMode: rk.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66342: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      d: () => Qk
    });
    const rk = new WeakMap;

    function Yk(kk) {
      let Rk = rk.get(kk);
      return Rk || (Rk = {
        hidden: kk.hidden,
        x: NaN,
        y: NaN
      }, rk.set(kk, Rk)), Rk
    }

    function Qk(kk, Rk) {
      const jk = Yk(kk);
      jk.hidden !== Rk && (jk.hidden = Rk, kk.hidden = Rk)
    }

    function wk(kk, Rk, jk) {
      const rk = Yk(kk);
      rk.x === Rk && rk.y === jk || (rk.x = Rk, rk.y = jk, kk.style.translate = `${Rk}vw ${jk}vh`)
    }
  },
  45562: (kk, Rk, jk) => {
    function rk(kk) {
      return void 0 !== kk && null !== kk && kk > 0 ? kk : void 0
    }

    function Yk(kk, Rk) {
      var jk, Yk;
      const Qk = kk.msPerRound,
        wk = rk(Rk.fireRate),
        Tk = void 0 === wk ? void 0 : 60 / wk * 1e3,
        ck = null !== Tk && void 0 !== Tk ? Tk : Qk,
        yk = rk(Rk.fireRateWithHeldTouch),
        Uk = void 0 === yk ? ck : 60 / yk * 1e3,
        Ak = rk(Rk.cadenceMs),
        Ck = null !== (jk = null !== (Yk = null !== Ak && void 0 !== Ak ? Ak : Tk) && void 0 !== Yk ? Yk : kk.cadenceMs) && void 0 !== jk ? jk : Qk,
        Ek = void 0 !== (Gk = Rk.equipDelay) && null !== Gk && Gk >= 0 ? Gk : void 0;
      var Gk;
      const Lk = Rk => null !== Ek && void 0 !== Ek ? Ek : Rk || void 0 !== Ak ? void 0 : kk.equipDelay;
      return {
        mouseMs: ck,
        touchMs: Uk,
        cadenceMs: Ck,
        mouseEquipDelay: Lk(void 0 !== wk),
        touchEquipDelay: Lk(void 0 !== wk || void 0 !== yk)
      }
    }

    function Qk(kk, Rk) {
      return Rk ? kk.touchMs : kk.mouseMs
    }
    jk.d(Rk, {
      A: () => Yk,
      d: () => ck,
      e: () => Tk,
      i: () => yk,
      m: () => wk,
      q: () => Uk,
      t: () => Ak,
      w: () => Qk
    });
    const wk = 1e3 / jk(933).e.clientTicksPerSecond / 2,
      Tk = 70,
      ck = 50,
      yk = 1.2;
    class Uk {
      constructor(kk) {
        this.catchUpMs = kk, this.next = 0, this.restart = !0
      }
      arm(kk) {
        this.next = kk, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(kk) {
        return function(kk, Rk) {
          return Rk > kk - wk
        }(this.next, kk)
      }
      fired(kk, Rk, jk) {
        const rk = this.restart ? kk : function(kk, Rk, jk, rk, Yk) {
          return !Yk || Rk - kk > Math.max(jk, rk) ? Math.max(kk, Rk) : Math.max(kk, Rk - (rk - wk))
        }(this.next, kk, Rk, this.catchUpMs, jk);
        return this.follow(rk, Rk), rk
      }
      follow(kk, Rk) {
        this.next = kk + Rk, this.restart = !1
      }
    }

    function Ak(kk, Rk, jk) {
      const rk = jk - .9 * kk.cadenceMs,
        Yk = Rk ? kk.touchEquipDelay : kk.mouseEquipDelay;
      return {
        firstShotDue: void 0 === Yk ? rk + Qk(kk, Rk) + wk : jk + Math.max(Yk, wk),
        soundLastRoundFired: rk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);