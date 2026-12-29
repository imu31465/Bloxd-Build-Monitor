export const id = 34;
export const ids = [34];
export const modules = {
  40330: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(62);

    function Sk(kk, ek) {
      (0, Xk.useLayoutEffect)((() => {
        if (!ek) return;
        const Ck = document.documentElement.classList;
        return Ck.add(kk), () => {
          Ck.remove(kk)
        }
      }), [kk, ek])
    }
  },
  66622: (kk, ek, Ck) => {
    function Xk(kk, ek, Ck) {
      var Xk;
      const {
        width: Sk,
        height: Tk
      } = Ck, wk = null !== (Xk = kk.text) && void 0 !== Xk ? Xk : kk, ik = (wk.x / 100 - .5) * Sk, Gk = (wk.y / 100 - .5) * Tk, Vk = Sk / 2 - ek.x;
      if (null !== kk.text && Math.abs(ik) <= Vk && Gk >= ek.top - Tk / 2 && Gk <= Tk / 2 - ek.bottom) return {
        x: wk.x,
        y: wk.y
      };
      const Yk = Math.min(0 === ik ? 1 / 0 : Vk / Math.abs(ik), Gk > 0 ? (Tk / 2 - ek.bottom) / Gk : Gk < 0 ? (ek.top - Tk / 2) / Gk : 1 / 0);
      return !Number.isFinite(Yk) || Yk < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + ik * Yk / Sk * 100,
        y: 50 + Gk * Yk / Tk * 100
      }
    }
    Ck.d(ek, {
      b: () => Xk
    })
  },
  66957: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => me
    });
    let Xk = function(kk) {
      return kk[kk.Info = 0] = "Info", kk[kk.Own = 1] = "Own", kk[kk.Present = 2] = "Present", kk[kk.Urgent = 3] = "Urgent", kk
    }({});
    const Sk = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      Tk = 2.5,
      wk = 1500,
      ik = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Gk = Ck(62),
      Vk = Ck(4791),
      Yk = Ck(66701),
      dk = Ck(66710),
      uk = Ck(1363),
      Kk = Ck.n(uk),
      Qk = Ck(43062),
      Jk = Ck(1510),
      Pk = Ck(7323),
      xk = Ck(1994),
      ck = Ck(40330),
      Ak = Ck(43072),
      yk = Ck(26),
      Uk = Ck(34),
      Rk = Ck(66247);
    const lk = 180,
      pk = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function nk(kk, ek, Ck) {
      const [, , ...Xk] = kk;
      return [ek, Ck, ...Xk]
    }

    function fk(kk, ek, Ck) {
      const Xk = JSON.stringify(ek.wire[1]),
        Sk = kk.waiting.filter((kk => JSON.stringify(kk.wire[1]) !== Xk)),
        Tk = ek.wire[5],
        wk = Sk.findIndex((kk => kk.wire[5] < Tk)),
        ik = -1 === wk ? [...Sk, ek] : [...Sk.slice(0, wk), ek, ...Sk.slice(wk)];
      if (ik.length > 4) {
        const kk = ik[ik.length - 1].wire[5];
        ik.splice(ik.findIndex((ek => ek.wire[5] === kk)), 1)
      }
      const {
        plate: Gk
      } = kk, Vk = null !== Gk && Gk.until > Ck ? {
        ...Gk,
        until: Math.max(Ck, Math.min(Gk.until, kk.plateShownAt + 1800))
      } : Gk;
      return {
        ...kk,
        plate: Vk,
        waiting: ik
      }
    }

    function Zk(kk, ek) {
      let Ck = kk;
      if (Ck.big && ek >= Ck.big.until + lk && (Ck = {
          ...Ck,
          big: null
        }), Ck.plate && ek < Ck.plate.until + lk) return Ck;
      const Xk = Ck.waiting.filter((kk => ek - kk.at < 8e3));
      if (0 === Xk.length) return null === Ck.plate && 0 === Ck.waiting.length ? Ck : {
        ...Ck,
        plate: null,
        waiting: []
      };
      const [Sk, ...Tk] = Xk, wk = Tk.length > 0 ? Math.min(Sk.wire[3], 1800) : Sk.wire[3];
      return {
        ...Ck,
        plate: {
          ...Sk,
          until: ek + wk
        },
        plateShownAt: ek,
        waiting: Tk
      }
    }
    const ak = "fortsRoundChanged",
      qk = "fortsSelfChanged",
      bk = "fortsToastChanged",
      rk = "fortsMarkersChanged",
      Mk = "fortsRoundEndChanged",
      jk = "fortsFrozenByChanged",
      Lk = "fortsItemChanged",
      zk = "fortsBoardChanged",
      hk = "fortsIntroChanged",
      Dk = ["", !1, 0, 0, [], null],
      Ek = "snowballFortsHintsSeen";

    function sk() {
      var kk;
      return null !== (kk = Uk.f.getItem(Ek)) && void 0 !== kk ? kk : []
    }

    function Ik(kk) {
      var ek;
      const Ck = kk[1][0];
      return null !== (ek = Sk.find((kk => kk === Ck))) && void 0 !== ek ? ek : null
    }
    class tk {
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
        }, this.toasts = pk, this.intro = {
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
          wire: Dk,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(kk) {
        const ek = "round" === kk[0] && "starting" !== kk[5] ? (0, Rk.e)(kk[4], this.round.endsAt) : 0;
        this.round = {
          wire: kk,
          endsAt: ek,
          move: this.lineMove(kk)
        }, "round" === kk[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === kk[0] && this.receiveBoard(Dk), yk.k.Xd(ak, this.round, !0)
      }
      lineMove(kk) {
        const ek = this.round.wire;
        if ("round" !== kk[0] || "starting" === kk[5]) return null;
        if ("round" !== ek[0] || "starting" === ek[5] || ek[2] === kk[2]) return this.round.move;
        const Ck = kk[2] - ek[2],
          Xk = Ck > 0 ? "Ice" : "Snow",
          Sk = Math.abs(Ck),
          Tk = performance.now(),
          wk = this.round.move,
          ik = (null === wk || void 0 === wk ? void 0 : wk.gainer) === Xk && Tk - this.moveAt < 100;
        return this.moveAt = Tk, {
          gainer: Xk,
          rows: ik ? wk.rows + Sk : Sk,
          key: ++this.moveKey
        }
      }
      receiveSelf(kk) {
        let [, , ek, Ck, Xk] = kk;
        const Sk = performance.now(),
          Tk = this.self.frozenEndsAt > Sk;
        this.self = {
          frozenEndsAt: ek > 0 ? Sk + ek : 0,
          frozenMs: ek > 0 ? Tk ? this.self.frozenMs : ek : 1,
          thawing: Ck,
          protectedEndsAt: Xk > 0 ? Sk + Xk : 0
        }, yk.k.Xd(qk, this.self, !0)
      }
      receiveToast(kk) {
        const ek = this.unseenOnly(kk);
        ek && this.setToasts(function(kk, ek, Ck, Sk) {
          const Tk = {
            wire: ek,
            key: Ck,
            at: Sk,
            until: Sk + ek[3]
          };
          if ("big" === ek[0]) {
            if (ek[5] === Xk.Urgent || Sk - kk.lastBigAt >= 15e3) {
              const {
                big: ek
              } = kk;
              return Zk({
                ...null !== ek && ek.until - Sk > ek.wire[3] / 2 && ek.wire[5] !== Xk.Urgent ? fk(kk, {
                  ...ek,
                  at: Sk,
                  wire: nk(ek.wire, "plate", ek.wire[1])
                }, Sk) : kk,
                big: Tk,
                lastBigAt: Sk
              }, Sk)
            }
            return Zk(fk(kk, {
              ...Tk,
              wire: nk(ek, "plate", ek[1])
            }, Sk), Sk)
          }
          return Zk(fk(kk, Tk, Sk), Sk)
        }(this.toasts, ek, ++this.toastKey, performance.now()))
      }
      receiveIntro(kk) {
        let [ek, Ck, Xk, Sk] = kk;
        this.intro = {
          map: ek,
          isNew: Ck,
          modifier: Xk,
          key: this.intro.key + 1,
          until: performance.now() + Sk
        }, yk.k.Xd(hk, this.intro, !0)
      }
      receiveMarkers(kk) {
        this.markers = kk, this.markersAt = performance.now(), yk.k.Xd(rk, this.markers, !0)
      }
      receiveRoundEnd(kk) {
        const ek = "roundEnd" === kk[0] ? performance.now() + kk[6] : 0;
        this.roundEnd = {
          wire: kk,
          key: this.roundEnd.key + 1,
          closesAt: ek
        }, yk.k.Xd(Mk, this.roundEnd, !0)
      }
      receiveItem(kk) {
        let [ek, Ck, Xk, Sk] = kk;
        this.item = {
          item: ek,
          charges: Ck,
          endsAt: performance.now() + Xk,
          ms: Math.max(1, Sk)
        }, yk.k.Xd(Lk, this.item, !0)
      }
      receiveBoard(kk) {
        this.board = {
          wire: kk,
          startsAt: (0, Rk.e)(kk[2], this.board.startsAt)
        }, yk.k.Xd(zk, this.board, !0)
      }
      receiveFrozenBy(kk) {
        this.frozenBy = kk, yk.k.Xd(jk, this.frozenBy, !0)
      }
      unseenOnly(kk) {
        const ek = Ik(kk);
        return ek && sk().includes(ek) ? "warmGot" === ek ? nk(kk, kk[0], ["warmReady"]) : null : kk
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(kk) {
        var ek;
        window.clearTimeout(this.toastTimer);
        const {
          plate: Ck
        } = kk;
        Ck && Ck.key !== (null === (ek = this.toasts.plate) || void 0 === ek ? void 0 : ek.key) && function(kk) {
          const ek = Ik(kk),
            Ck = sk();
          ek && !Ck.includes(ek) && Uk.f.setItem(Ek, [...Ck, ek])
        }(Ck.wire), kk !== this.toasts && (this.toasts = kk, yk.k.Xd(bk, this.toasts, !0));
        const Xk = function(kk) {
          const ek = [kk.big, kk.plate].filter((kk => null !== kk)).map((kk => kk.until + lk));
          return ek.length > 0 ? Math.min(...ek) : null
        }(kk);
        null !== Xk && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(Zk(this.toasts, performance.now()))
        }), Math.max(0, Xk - performance.now())))
      }
    }
    const Wk = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Hk = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      vk = {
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
      mk = {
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
      Ok = {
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
      gk = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      Nk = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Bk(kk) {
      return kk.length > 12 ? `${kk.slice(0,12)}\u2026` : kk
    }
    var Fk = Ck(1402);

    function ke(kk) {
      let {
        className: ek
      } = kk;
      return (0, Fk.jsx)("svg", {
        className: ek,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Fk.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((kk => (0, Fk.jsxs)("g", {
            transform: `rotate(${kk})`,
            children: [(0, Fk.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Fk.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Fk.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, kk)))
        })
      })
    }

    function ee(kk) {
      let {
        className: ek
      } = kk;
      return (0, Fk.jsxs)("svg", {
        className: ek,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Fk.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Fk.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Fk.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Fk.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Fk.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Fk.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Fk.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function Ce(kk) {
      let {
        className: ek
      } = kk;
      return (0, Fk.jsxs)("svg", {
        className: ek,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Fk.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Fk.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Fk.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Fk.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Xe(kk) {
      let {
        className: ek
      } = kk;
      return (0, Fk.jsx)("svg", {
        className: ek,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Fk.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Se = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      oe = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      Te = (0, Gk.memo)((function(kk) {
        let {
          store: ek
        } = kk;
        const {
          t: Ck
        } = (0, Jk.D)(), Xk = (0, xk.i)(Mk, ek.roundEnd), Sk = Math.max(0, Math.ceil((0, Ak.e)(Xk.closesAt))), {
          wire: Tk
        } = Xk, wk = "roundEnd" === Tk[0];
        if ((0, ck.e)("FortsStateRoundOver", wk), !wk) return null;
        const [, ik, Gk, Vk, Yk, dk, , uk, Qk, Pk] = Tk, yk = function(kk, ek) {
          let [, , Ck, Xk, Sk, , , , , , Tk] = ek;
          if (!Ck) return "suddenDeathTime" === Tk ? kk("snowballFortsHud:decidedLevel") : "";
          const wk = kk(Wk[Ck]),
            ik = kk(Wk["Ice" === Ck ? "Snow" : "Ice"]),
            Gk = "Ice" === Ck ? Xk : Sk - Xk;
          switch (Tk) {
            case "fort":
              return kk("snowballFortsHud:decidedFort", {
                team: wk,
                loser: ik
              });
            case "ground":
              return kk("snowballFortsHud:decidedGround", {
                team: wk,
                won: Gk,
                lost: Sk - Gk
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
                loser: ik
              });
            default:
              return kk("snowballFortsHud:teamWins", {
                team: wk
              })
          }
        }(Ck, Tk);
        return (0, Fk.jsxs)("div", {
          className: Kk()("FortsRoundEnd", `Result-${ik}`, Gk && `Winner-${Gk}`),
          children: [(0, Fk.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, Fk.jsx)("div", {
              className: "FortsRibbon",
              children: (0, Fk.jsx)("span", {
                children: Ck(Se[ik])
              })
            })
          }), yk && (0, Fk.jsx)("div", {
            className: "FortsRoundEndSub",
            children: yk
          }), (0, Fk.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, Fk.jsx)(ke, {
              className: "FortsRoundEndCrest Ice"
            }), (0, Fk.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, Fk.jsx)("i", {
                style: {
                  width: Vk / Yk * 100 + "%"
                }
              }), (0, Fk.jsx)("b", {
                style: {
                  left: Vk / Yk * 100 + "%"
                }
              })]
            }), (0, Fk.jsx)(ee, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, Fk.jsx)("div", {
            className: "FortsRoundEndYou",
            children: Ck("snowballFortsHud:youStats", {
              freezes: Qk,
              thaws: Pk
            })
          }), dk.length > 0 && (0, Fk.jsx)("div", {
            className: "FortsAwards",
            children: dk.map((kk => {
              let [ek, Xk, Sk, Tk] = kk;
              return (0, Fk.jsxs)("div", {
                className: Kk()("FortsAward", `Team-${Tk}`),
                children: [(0, Fk.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: Ck(oe[ek].title)
                }), (0, Fk.jsx)("div", {
                  className: Kk()("FortsAwardName", {
                    Long: Xk.length > 14
                  }),
                  children: Xk
                }), (0, Fk.jsx)("div", {
                  className: "FortsAwardValue",
                  children: Ck(oe[ek].count, {
                    count: Sk
                  })
                })]
              }, ek)
            }))
          }), (0, Fk.jsxs)("div", {
            className: "FortsNextRound",
            children: [Ck("snowballFortsHud:toLobby", {
              seconds: Sk
            }), uk && (0, Fk.jsx)("b", {
              children: Ck("snowballFortsHud:nextMap", {
                map: uk
              })
            })]
          })]
        }, Xk.key)
      }));
    var we = Ck(21),
      ie = Ck(1935);
    const Ge = {
      gift: {
        Icon: Ce,
        fill: "Gold"
      },
      crate: {
        Icon: function(kk) {
          let {
            className: ek
          } = kk;
          return (0, Fk.jsxs)("svg", {
            className: ek,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fk.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Fk.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Fk.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Fk.jsx)("rect", {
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
            className: ek
          } = kk;
          return (0, Fk.jsxs)("svg", {
            className: ek,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fk.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Fk.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Fk.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Fk.jsx)("path", {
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
            className: ek
          } = kk;
          return (0, Fk.jsxs)("svg", {
            className: ek,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fk.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Fk.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Fk.jsx)("path", {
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
            className: ek
          } = kk;
          return (0, Fk.jsxs)("svg", {
            className: ek,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fk.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Fk.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Fk.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Fk.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Fk.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Fk.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Fk.jsx)("circle", {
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
            className: ek
          } = kk;
          return (0, Fk.jsxs)("svg", {
            className: ek,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fk.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Fk.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Fk.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Fk.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Fk.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Fk.jsx)("circle", {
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
            className: ek
          } = kk;
          return (0, Fk.jsxs)("svg", {
            className: ek,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fk.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Fk.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: ke,
        fill: "Ice"
      },
      snowman: {
        Icon: ee,
        fill: "Ice"
      },
      star: {
        Icon: Xe,
        fill: "Pine"
      },
      wall: {
        Icon: function(kk) {
          let {
            className: ek
          } = kk;
          return (0, Fk.jsxs)("svg", {
            className: ek,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fk.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Fk.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Ve(kk) {
      let {
        icon: ek,
        className: Ck
      } = kk;
      if (!ek || !(ek in Ge)) return null;
      const {
        Icon: Xk,
        fill: Sk
      } = Ge[ek];
      return (0, Fk.jsx)("div", {
        className: `FortsBadge Fill-${Sk}${Ck?` ${Ck}`:""}`,
        children: (0, Fk.jsx)(Xk, {})
      })
    }
    const Ye = "snowballFortsIntroShown";

    function de(kk) {
      var ek;
      const Ck = (0, xk.i)(hk, kk.intro),
        [Xk, Sk] = (0, Gk.useState)(null);
      (0, Gk.useEffect)((() => {
        var kk;
        const ek = performance.now();
        if (Ck.until <= ek) return;
        const Xk = null !== (kk = Uk.f.getItem(Ye)) && void 0 !== kk ? kk : 0;
        Uk.f.setItem(Ye, Xk + 1);
        const Tk = Xk < 3;
        Sk({
          view: Ck,
          card: Tk,
          until: Tk ? ek + 11e3 : Ck.until,
          closableAt: ek + 1e3
        })
      }), [Ck]);
      return {
        shown: function(kk) {
          const [, ek] = (0, Gk.useState)(0);
          return (0, Gk.useEffect)((() => {
            const Ck = kk - performance.now();
            if (Ck <= 0) return;
            const Xk = window.setTimeout((() => {
              ek((kk => kk + 1))
            }), Ck);
            return () => {
              window.clearTimeout(Xk)
            }
          }), [kk]), kk > performance.now()
        }(null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk.until) && void 0 !== ek ? ek : 0) ? Xk : null,
        close: (0, Gk.useCallback)((() => {
          Sk(null)
        }), [])
      }
    }

    function ue(kk) {
      let {
        view: ek
      } = kk;
      const {
        t: Ck
      } = (0, Jk.D)();
      return (0, Fk.jsxs)(Fk.Fragment, {
        children: [ek.map, ek.isNew && (0, Fk.jsx)("span", {
          className: "FortsNewMap",
          children: Ck("clientGameLobby:new")
        }), ek.modifier && `${ek.map?" \xb7 ":""}${Ck(vk[ek.modifier].name)}`]
      })
    }

    function Ke(kk) {
      var ek, Ck;
      let {
        shown: Xk,
        team: Sk,
        close: Tk
      } = kk;
      const {
        t: wk
      } = (0, Jk.D)(), {
        isTouchScreen: ik
      } = (0, we.r)(["isTouchScreen"]), Vk = (0, ie.y)(), [Yk, dk] = (0, Gk.useState)(null), {
        top: uk
      } = (0, Pk.O)(Yk), Qk = null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk.card) && void 0 !== ek && ek;
      (0, ck.e)("FortsStateIntro", Qk);
      const xk = null !== (Ck = null === Xk || void 0 === Xk ? void 0 : Xk.closableAt) && void 0 !== Ck ? Ck : 0;
      if ((0, Gk.useEffect)((() => {
          if (!Qk) return;
          const kk = () => {
            performance.now() >= xk && Tk()
          };
          return window.addEventListener("pointerdown", kk, !0), () => {
            window.removeEventListener("pointerdown", kk, !0)
          }
        }), [Qk, xk, Tk]), !Qk || !Xk) return null;
      const Ak = Boolean(Xk.view.map || Xk.view.modifier);
      return (0, Fk.jsxs)("div", {
        ref: dk,
        className: Kk()("FortsIntro", `Team-${Sk}`),
        style: null === uk ? void 0 : {
          top: `max(${uk}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [Ak && (0, Fk.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, Fk.jsx)(ue, {
            view: Xk.view
          })
        }), (0, Fk.jsx)("div", {
          className: "FortsIntroLead",
          children: wk("snowballFortsHud:youreOn")
        }), (0, Fk.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === Sk ? (0, Fk.jsx)(ke, {
            className: "FortsIntroCrest"
          }) : (0, Fk.jsx)(ee, {
            className: "FortsIntroCrest"
          }), wk(Wk[Sk])]
        }), (0, Fk.jsx)("div", {
          className: "FortsIntroGoal",
          children: wk("snowballFortsHud:introGoal")
        }), (0, Fk.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Fk.jsx)(Je, {
            icon: "snowflake",
            text: wk("snowballFortsHud:stepThrow")
          }), (0, Fk.jsx)(Je, {
            icon: "wall",
            text: wk("snowballFortsHud:stepBuild")
          }), (0, Fk.jsx)(Je, {
            icon: "snowman",
            text: wk("snowballFortsHud:stepThaw")
          })]
        }), !Vk && (0, Fk.jsx)("div", {
          className: "FortsIntroClose",
          children: wk(ik ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, Xk.view.key)
    }

    function Qe(kk) {
      let {
        shown: ek,
        team: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Jk.D)();
      if (!ek || ek.card) return null;
      const Sk = Boolean(ek.view.map || ek.view.modifier);
      return (0, Fk.jsxs)("div", {
        className: Kk()("FortsTeamChip", `Team-${Ck}`),
        children: ["Ice" === Ck ? (0, Fk.jsx)(ke, {
          className: "FortsTeamChipCrest"
        }) : (0, Fk.jsx)(ee, {
          className: "FortsTeamChipCrest"
        }), (0, Fk.jsx)("b", {
          children: Xk(Wk[Ck])
        }), Sk && (0, Fk.jsx)("span", {
          children: (0, Fk.jsx)(ue, {
            view: ek.view
          })
        })]
      }, ek.view.key)
    }

    function Je(kk) {
      let {
        icon: ek,
        text: Ck
      } = kk;
      return (0, Fk.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Fk.jsx)(Ve, {
          icon: ek,
          className: "FortsStepBadge"
        }), (0, Fk.jsx)("span", {
          children: Ck
        })]
      })
    }
    var Pe = Ck(66256),
      xe = Ck(66259);

    function ce(kk) {
      let {
        store: ek,
        roundOver: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Jk.D)(), {
        wire: Sk,
        startsAt: Tk
      } = (0, xk.i)(zk, ek.board), [wk, ik, , Gk, , Vk] = Sk, Yk = Gk > 0;
      return !wk || Ck && !Yk ? null : (0, Fk.jsx)(Pe.c, {
        status: (0, Fk.jsx)(xe.g, {
          waiting: Yk,
          waitingFor: Gk,
          startsAt: Tk,
          lead: (0, Fk.jsxs)(Fk.Fragment, {
            children: [wk, ik && (0, Fk.jsx)("span", {
              className: "FortsNewMap",
              children: Xk("clientGameLobby:new")
            })]
          }),
          children: Vk ? (0, Fk.jsx)(ye, {
            prize: Vk
          }) : void 0
        }),
        cards: null
      })
    }

    function Ae(kk) {
      let {
        store: ek
      } = kk;
      const {
        t: Ck
      } = (0, Jk.D)(), Xk = (0, xk.i)(zk, ek.board).wire[4];
      return 0 === Xk.length ? null : (0, Fk.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, Fk.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Fk.jsx)(Xe, {
            className: "FortsStarBoardIcon"
          }), Ck("snowballFortsHud:starBoard")]
        }), Xk.map(((kk, ek) => {
          let [Ck, Xk] = kk;
          return (0, Fk.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Fk.jsx)("b", {
              children: ek + 1
            }), (0, Fk.jsx)("span", {
              children: Ck
            }), (0, Fk.jsxs)("em", {
              children: ["\u2b50 ", Xk]
            })]
          }, Ck)
        })), (0, Fk.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Ck("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function ye(kk) {
      let {
        prize: [ek, Ck]
      } = kk;
      const {
        t: Xk
      } = (0, Jk.D)();
      return ek >= Ck ? (0, Fk.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, Fk.jsx)(Ce, {
          className: "FortsPrizeIcon"
        }), Xk("snowballFortsHud:prizeEarned")]
      }) : (0, Fk.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, Fk.jsx)(Ce, {
          className: "FortsPrizeIcon"
        }), (0, Fk.jsx)("span", {
          children: Xk("snowballFortsHud:prizeGoal", {
            target: Ck
          })
        }), (0, Fk.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, Fk.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, Fk.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: ek / Ck * 100 + "%"
              }
            })
          }), (0, Fk.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [ek, "/", Ck]
          })]
        })]
      })
    }
    const Ue = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function Re(kk) {
      let {
        store: ek
      } = kk;
      const {
        t: Ck
      } = (0, Jk.D)(), Xk = (0, xk.i)(Lk, ek.item), Sk = (0, Ak.e)(Xk.endsAt);
      if (!Xk.item || Sk <= 0) return null;
      const Tk = ik[Xk.item];
      return (0, Fk.jsxs)("div", {
        className: Kk()("FortsItemChip", `Item-${Xk.item}`),
        children: [(0, Fk.jsx)(Ve, {
          icon: Xk.item,
          className: "FortsItemBadge"
        }), (0, Fk.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Fk.jsxs)("div", {
            className: "FortsItemName",
            children: [Ck(Hk[Xk.item]), Tk > 0 && (0, Fk.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Tk
              }, ((kk, ek) => (0, Fk.jsx)("i", {
                className: Kk()({
                  Spent: ek >= Xk.charges
                })
              }, ek)))
            })]
          }), (0, Fk.jsx)("div", {
            className: "FortsItemHint",
            children: Ck(Ue[Xk.item])
          }), (0, Fk.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Fk.jsx)("i", {
              style: {
                animationDuration: `${Xk.ms}ms`,
                animationDelay: `${Math.round(1e3*Sk-Xk.ms)}ms`
              }
            })
          })]
        })]
      }, `${Xk.item}${Xk.endsAt}`)
    }
    const le = (0, Gk.forwardRef)((function(kk, ek) {
        let {
          item: Ck
        } = kk;
        const {
          t: Xk
        } = (0, Jk.D)(), {
          Icon: Sk,
          fill: Tk
        } = Ge[Ck && Ck in Ge ? Ck : "crate"];
        return (0, Fk.jsxs)("div", {
          ref: ek,
          className: "FortsMarker Kind-crate",
          children: [(0, Fk.jsx)("div", {
            className: `FortsCrateBadge Fill-${Tk}`,
            children: (0, Fk.jsx)(Sk, {
              className: "FortsMarkerIcon"
            })
          }), (0, Fk.jsx)("span", {
            children: Xk(Ck && Ck in Hk ? Hk[Ck] : "snowballFortsHud:grab")
          })]
        })
      })),
      pe = "--fortsTopBarBottom",
      ne = 2 * Math.PI * 15;

    function fe(kk) {
      let {
        store: ek,
        reticle: Ck,
        markers: Xk
      } = kk;
      const Sk = (0, xk.i)(ak, ek.round),
        Tk = (0, xk.i)(qk, ek.self),
        wk = (0, xk.i)(bk, ek.toasts),
        ik = (0, xk.i)(rk, ek.markers),
        Gk = (0, xk.i)(jk, ek.frozenBy),
        Vk = "roundEnd" === (0, xk.i)(Mk, ek.roundEnd).wire[0],
        Yk = "round" === Sk.wire[0] ? Sk.wire[1] : null,
        dk = de(ek);
      return (0, Fk.jsxs)(Fk.Fragment, {
        children: [(0, Fk.jsx)(Me, {
          wire: ik,
          markers: Xk
        }), (0, Fk.jsx)(re, {
          self: Tk,
          frozenByName: Gk[0],
          markers: Xk
        }), (0, Fk.jsx)(be, {
          reticle: Ck
        }), Yk && (0, Fk.jsx)(Ke, {
          shown: dk.shown,
          team: Yk,
          close: dk.close
        }), (0, Fk.jsx)(Te, {
          store: ek
        }), (0, Fk.jsx)(je, {
          toast: wk.big,
          className: "FortsBig"
        }), !Vk && (0, Fk.jsx)(Ze, {
          round: Sk,
          markers: Xk,
          intro: dk.shown
        }), !Yk && (0, Fk.jsx)(ce, {
          store: ek,
          roundOver: Vk
        }), !Yk && !Vk && (0, Fk.jsx)(Ae, {
          store: ek
        }), (0, Fk.jsxs)(Qk.f, {
          children: [(0, Fk.jsx)(Re, {
            store: ek
          }), (0, Fk.jsx)(je, {
            toast: wk.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Ze = (0, Gk.memo)((function(kk) {
      let {
        round: ek,
        markers: Ck,
        intro: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Jk.D)(), [Tk, wk] = (0, Gk.useState)(null), {
        top: ik
      } = (0, Pk.O)(Tk), Vk = "round" === ek.wire[0] ? ek.wire[5] : null;
      if ((0, Gk.useLayoutEffect)((() => {
          if (!Tk) return;
          const kk = Tk.querySelector(".FortsClock"),
            ek = () => {
              var ek, Xk;
              const Sk = (null !== kk && void 0 !== kk ? kk : Tk).getBoundingClientRect().bottom;
              Ck.setTopBarBottom(Sk), Ck.refreshRootFont();
              const wk = null !== (ek = null === (Xk = Tk.offsetParent) || void 0 === Xk ? void 0 : Xk.getBoundingClientRect().top) && void 0 !== ek ? ek : 0;
              document.documentElement.style.setProperty(pe, `${Math.ceil(Sk-wk)}px`)
            };
          ek();
          const Xk = new ResizeObserver(ek);
          return Xk.observe(Tk), null === kk || void 0 === kk || kk.addEventListener("transitionend", ek), kk && Xk.observe(kk), () => {
            Xk.disconnect(), null === kk || void 0 === kk || kk.removeEventListener("transitionend", ek), Ck.setTopBarBottom(0), document.documentElement.style.removeProperty(pe)
          }
        }), [Tk, ik, Vk, Ck]), "round" !== ek.wire[0]) return null;
      const [, Yk, dk, uk, , Qk] = ek.wire, xk = dk / uk * 100;
      return (0, Fk.jsxs)("div", {
        ref: wk,
        className: Kk()("FortsTopBar", `You-${Yk}`, `Phase-${Qk}`),
        style: null === ik ? void 0 : {
          top: ik
        },
        children: [(0, Fk.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Fk.jsx)(ke, {
            className: "FortsCrestIcon"
          }), (0, Fk.jsx)("span", {
            children: Sk("snowballFortsHud:ice")
          }), "Ice" === Yk && (0, Fk.jsx)("em", {
            children: Sk("snowballFortsHud:you")
          })]
        }), (0, Fk.jsx)(ae, {
          team: "Ice",
          rows: dk,
          leading: 2 * dk > uk,
          move: ek.move
        }), (0, Fk.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Fk.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${xk}%`
            }
          }), (0, Fk.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${xk}%`
            }
          }, dk)]
        }), (0, Fk.jsx)(ae, {
          team: "Snow",
          rows: uk - dk,
          leading: 2 * dk < uk,
          move: ek.move
        }), (0, Fk.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Fk.jsx)(ee, {
            className: "FortsCrestIcon"
          }), (0, Fk.jsx)("span", {
            children: Sk("snowballFortsHud:snow")
          }), "Snow" === Yk && (0, Fk.jsx)("em", {
            children: Sk("snowballFortsHud:you")
          })]
        }), (0, Fk.jsx)(qe, {
          round: ek
        }), (0, Fk.jsx)(Qe, {
          shown: Xk,
          team: Yk
        })]
      })
    }));

    function ae(kk) {
      var ek, Ck;
      let {
        team: Xk,
        rows: Sk,
        leading: Tk,
        move: wk
      } = kk;
      const ik = (null === wk || void 0 === wk ? void 0 : wk.gainer) === Xk ? wk : null,
        [Vk, Yk] = (0, Gk.useState)(null !== (ek = null === ik || void 0 === ik ? void 0 : ik.key) && void 0 !== ek ? ek : 0),
        dk = null !== ik && ik.key !== Vk;
      return (0, Fk.jsxs)("div", {
        className: Kk()("FortsRowsHeld", Xk, {
          Leading: Tk
        }),
        children: [(0, Fk.jsx)("b", {
          className: Kk()({
            Gained: dk
          }),
          children: Sk
        }, `rows${null!==(Ck=null===ik||void 0===ik?void 0:ik.key)&&void 0!==Ck?Ck:0}`), dk && (0, Fk.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            Yk(ik.key)
          },
          children: ["+", ik.rows]
        }, `gain${ik.key}`)]
      })
    }

    function qe(kk) {
      let {
        round: ek
      } = kk;
      const {
        t: Ck
      } = (0, Jk.D)(), Xk = Math.max(0, Math.ceil((0, Ak.e)(ek.endsAt)));
      if ("round" !== ek.wire[0]) return null;
      const Sk = ek.wire[5],
        Tk = "starting" === Sk ? Math.ceil(ek.wire[4] / 1e3) : Xk,
        wk = "starting" !== Sk && Xk <= 10;
      return (0, Fk.jsxs)("div", {
        className: Kk()("FortsClock", {
          Urgent: wk
        }),
        children: ["blizzard" === Sk && (0, Fk.jsx)("span", {
          className: "FortsClockTag",
          children: Ck("snowballFortsHud:blizzard")
        }), "suddenDeath" === Sk && (0, Fk.jsx)("span", {
          className: "FortsClockTag",
          children: Ck("snowballFortsHud:suddenDeath")
        }), (0, Fk.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Tk / 60), ":", String(Tk % 60).padStart(2, "0")]
        }, wk ? Tk : "time")]
      })
    }
    const be = (0, Gk.memo)((function(kk) {
      let {
        reticle: ek
      } = kk;
      return (0, Fk.jsxs)("div", {
        className: "FortsReticle",
        ref: ek.bindElement,
        children: [(0, Fk.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Fk.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Fk.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: ne
            }
          }), (0, Fk.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Fk.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Fk.jsx)(ke, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function re(kk) {
      let {
        self: ek,
        frozenByName: Ck,
        markers: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Jk.D)(), Tk = (0, Ak.e)(ek.frozenEndsAt), wk = 0 !== ek.frozenEndsAt && Tk > 0, ik = (0, Ak.e)(ek.protectedEndsAt) > 0 && 0 !== ek.protectedEndsAt;
      return (0, ck.e)("FortsStateFrozen", wk), wk ? (0, Fk.jsxs)("div", {
        className: Kk()("FortsFrozen", {
          Thawing: ek.thawing
        }),
        children: [(0, Fk.jsx)("div", {
          className: "FortsFrost"
        }), (0, Fk.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Fk.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Fk.jsx)(ke, {
              className: "FortsFrozenIcon"
            }), Sk("snowballFortsHud:frozen")]
          }), Ck && (0, Fk.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Fk.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: Xk.bindArrow,
              children: "\u25b2"
            }), Sk("snowballFortsHud:frozenBy", {
              name: Bk(Ck)
            })]
          }), (0, Fk.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Fk.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Fk.jsx)("i", {
                style: {
                  animationDuration: `${ek.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Tk-ek.frozenMs)}ms`
                }
              }, ek.frozenEndsAt)
            }), (0, Fk.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Tk)
            })]
          }), (0, Fk.jsx)("div", {
            className: "FortsFrozenHint",
            children: ek.thawing ? Sk("snowballFortsHud:thawing") : Sk("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : ik ? (0, Fk.jsx)("div", {
        className: "FortsSafe",
        children: Sk("snowballFortsHud:safe")
      }) : null
    }
    const Me = (0, Gk.memo)((function(kk) {
      let {
        wire: ek,
        markers: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Jk.D)();
      return (0, Fk.jsxs)("div", {
        ref: Ck.bindRoot,
        className: "FortsMarkers",
        children: [(0, Fk.jsxs)("div", {
          ref: Ck.bindThawBar,
          className: "FortsThawBar",
          children: [(0, Fk.jsx)("span", {
            children: Xk("snowballFortsHud:thawingFriend")
          }), (0, Fk.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, Fk.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, Fk.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, Fk.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: ek.map(((kk, ek) => {
            let [Xk] = kk;
            return "frozenFriend" === Xk ? (0, Fk.jsxs)("g", {
              ref: Ck.bindRing(ek),
              children: [(0, Fk.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, Fk.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${Xk}${ek}`) : null
          }))
        }), ek.map(((kk, ek) => {
          let [Sk, , , , , , Tk] = kk;
          return "crate" === Sk ? (0, Fk.jsx)(le, {
            ref: Ck.bindMarker(ek),
            item: null !== Tk && void 0 !== Tk ? Tk : ""
          }, `${Sk}${ek}`) : "present" === Sk ? (0, Fk.jsxs)("div", {
            ref: Ck.bindMarker(ek),
            className: "FortsMarker Kind-present",
            children: [(0, Fk.jsx)(Ce, {
              className: "FortsMarkerIcon"
            }), (0, Fk.jsx)("span", {
              children: Xk("snowballFortsHud:grab")
            })]
          }, `${Sk}${ek}`) : (0, Fk.jsxs)("div", {
            ref: Ck.bindMarker(ek),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, Fk.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, Fk.jsx)(ke, {
                className: "FortsMarkerIcon"
              }), (0, Fk.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, Fk.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, Fk.jsx)("span", {
              className: "FortsThawOut",
              children: Xk("snowballFortsHud:thaw")
            }), (0, Fk.jsx)("span", {
              className: "FortsThawBlocked",
              children: Xk("snowballFortsHud:thawBlocked")
            }), (0, Fk.jsxs)("span", {
              className: "FortsThawIn",
              children: [Xk("snowballFortsHud:thawStay"), " ", (0, Fk.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${Sk}${ek}`)
        }))]
      })
    }));

    function je(kk) {
      let {
        toast: ek,
        className: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Jk.D)(), Sk = function(kk) {
        const [, ek] = (0, Gk.useState)(0);
        (0, Gk.useEffect)((() => {
          if (!kk) return;
          const Ck = [kk.until, kk.until + lk].map((kk => window.setTimeout((() => {
            ek((kk => kk + 1))
          }), Math.max(0, kk - performance.now()))));
          return () => {
            for (const kk of Ck) window.clearTimeout(kk)
          }
        }), [kk]);
        const Ck = performance.now();
        if (!kk || Ck >= kk.until + lk) return "hidden";
        return Ck >= kk.until ? "leaving" : "shown"
      }(ek);
      if ("hidden" === Sk || !ek) return null;
      const [, Tk, wk, , ik] = ek.wire, {
        title: Vk,
        detail: Yk
      } = function(kk, ek) {
        switch (ek[0]) {
          case "countdown":
            return {
              title: String(ek[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: kk(mk[ek[1]].title), detail: kk("snowballFortsHud:toastMomentSoon", {
                seconds: ek[2]
              })
            };
          case "moment":
            return {
              title: kk(mk[ek[1]].title), detail: kk(mk[ek[1]].detail)
            };
          case "modifier": {
            const Ck = vk[ek[1]];
            return {
              title: kk("snowballFortsHud:toastModifier", {
                name: kk(Ck.name)
              }),
              detail: kk(Ck.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: kk("streakLost" === ek[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: kk("snowballFortsHud:toastStreakEnded", {
                by: Bk(ek[1]),
                name: Bk(ek[2]),
                rows: ek[3]
              })
            };
          case "streakYou":
            return {
              title: kk("snowballFortsHud:toastStreakYou", {
                count: ek[1]
              }), detail: kk("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: ek[1] ? kk("snowballFortsHud:toastCrateFor", {
                team: kk(Wk[ek[1]])
              }) : kk("snowballFortsHud:toastCrateDrop"), detail: kk(ek[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: kk("snowballFortsHud:toastAlreadyHaveItem", {
                item: kk(Hk[ek[1]])
              }), detail: kk("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: kk(gk[ek[0]], {
                item: kk(Hk[ek[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: kk("snowballFortsHud:toastEnemyHasItem", {
                name: Bk(ek[1]),
                item: kk(Hk[ek[2]])
              }), detail: kk("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === ek[1] ? kk("snowballFortsHud:toastMistletoeThawedOne") : kk("snowballFortsHud:toastMistletoeThawedMany", {
                count: ek[1]
              }), detail: kk("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return ek[2] ? {
              title: kk("snowballFortsHud:toastPresentForYou"),
              detail: kk("snowballFortsHud:toastPresentGrab", {
                rows: ek[3]
              })
            } : {
              title: kk("snowballFortsHud:toastPresentFor", {
                team: kk(Wk[ek[1]])
              }),
              detail: kk("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: kk("snowballFortsHud:toastGotPresent"), detail: kk("snowballFortsHud:toastPresentMoves", {
                rows: ek[1]
              })
            };
          case "almostThere":
            return {
              title: kk("snowballFortsHud:toastAlmostThere"), detail: kk("snowballFortsHud:toastPushInto", {
                team: kk(Wk[ek[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [Ck, Xk] = Nk[ek[0]];
            return {
              title: kk(Ck, {
                name: Bk(ek[1])
              }),
              detail: kk(Xk)
            }
          }
          default: {
            const [Ck, Xk] = Ok[ek[0]];
            return {
              title: kk(Ck),
              detail: Xk ? kk(Xk) : ""
            }
          }
        }
      }(Xk, Tk), dk = (0, Fk.jsxs)("div", {
        className: Kk()(Ck, `Tone-${wk}`, {
          Leaving: "leaving" === Sk,
          HasIcon: !!ik
        }),
        children: [(0, Fk.jsx)(Ve, {
          icon: ik,
          className: `${Ck}Badge`
        }), (0, Fk.jsxs)("div", {
          className: `${Ck}Text`,
          children: [(0, Fk.jsx)("div", {
            className: `${Ck}Title`,
            children: Vk
          }), Yk && (0, Fk.jsx)("div", {
            className: `${Ck}Detail`,
            children: Yk
          })]
        })]
      }, ek.key);
      return "FortsPlate" === Ck ? (0, Fk.jsx)("div", {
        className: Kk()("FortsPlateWrap", {
          Leaving: "leaving" === Sk
        }),
        children: dk
      }, ek.key) : dk
    }
    var Le = Ck(66359),
      ze = Ck(66622);
    const he = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class De {
      constructor(kk, ek, Ck) {
        this.api = kk, this.localPlayerId = ek, this.store = Ck, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Ee(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = kk => {
          this.bar = kk ? {
            root: kk,
            fill: kk.querySelector(".FortsThawBarFill"),
            seconds: kk.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = kk => {
          this.root = kk, this.shownSelfFrozen = !1
        }, this.bindArrow = kk => {
          this.arrow = kk, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.Nx = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Ee()
        }, window.addEventListener("resize", this.Nx)
      }
      bindMarker(kk) {
        let ek = this.refs.get(kk);
        return ek || (ek = ek => {
          this.shownFlags.delete(kk), this.shownEdgeDeg.delete(kk), ek ? this.markers.set(kk, {
            marker: ek,
            meter: ek.querySelector(".FortsThawMeterFill"),
            seconds: ek.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(kk)
        }, this.refs.set(kk, ek)), ek
      }
      bindRing(kk) {
        let ek = this.ringRefs.get(kk);
        return ek || (ek = ek => {
          ek ? this.rings.set(kk, {
            group: ek,
            paths: [...ek.querySelectorAll("path")]
          }) : this.rings.delete(kk)
        }, this.ringRefs.set(kk, ek)), ek
      }
      setTopBarBottom(kk) {
        this.topBarBottom = kk
      }
      refreshRootFont() {
        this.rootFontPx = Ee()
      }
      frame(kk) {
        const ek = (50 - kk.screenBandPct.y) / 100 * this.viewport.height,
          Ck = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + ek
          },
          Xk = this.api.checkValid(this.localPlayerId) ? this.api.Fy(this.localPlayerId) : null,
          Sk = performance.now(),
          wk = this.store.self.frozenEndsAt > Sk;
        this.root && wk !== this.shownSelfFrozen && (this.shownSelfFrozen = wk, this.root.classList.toggle("SelfFrozen", wk)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((kk => {
          let [ek] = kk;
          return "frozenFriend" === ek
        })).length));
        let ik = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Gk = (this.touch ? 3 : 2.5) * this.rootFontPx,
          Vk = this.store.markers.map(((kk, ek) => ek)).sort(((kk, ek) => {
            var Ck, Xk;
            return (null !== (Ck = he[this.store.markers[kk][0]]) && void 0 !== Ck ? Ck : 9) - (null !== (Xk = he[this.store.markers[ek][0]]) && void 0 !== Xk ? Xk : 9)
          }));
        for (const Yk of Vk) {
          const [ek, Vk, dk, uk, Kk, Qk] = this.store.markers[Yk], Jk = this.markers.get(Yk);
          if (!Jk) continue;
          this.target[0] = Vk, this.target[1] = dk + 3.3, this.target[2] = uk;
          const Pk = kk.projectWorldPosToViewport(this.target),
            xk = null !== Pk && void 0 !== Pk ? Pk : kk.projectWorldPosToScreenPos(this.target),
            ck = (0, ze.b)({
              x: xk.x,
              y: xk.y,
              text: Pk
            }, Ck, this.viewport),
            Ak = !Pk || ck.x !== xk.x || ck.y !== xk.y;
          if (Ak && this.touch && ck.y > 55 && (ck.x = Math.min(ck.x, 78)), Ak) {
            this.spreadOnEdge(ck);
            const kk = Math.round(180 * Math.atan2((ck.y - 50) / 100 * this.viewport.height, (ck.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Yk) !== kk && (this.shownEdgeDeg.set(Yk, kk), Jk.marker.style.setProperty("--edgeDeg", 5 * kk + "deg"))
          }
          Ak || this.spreadOnScreen(ck);
          const yk = !Ak && Math.hypot((ck.x - 50) / 100 * this.viewport.width, (ck.y - 50) / 100 * this.viewport.height) < Gk;
          if (this.showFlags(Yk, Jk.marker, Ak, yk), (0, Le.d)(Jk.marker, Math.round(100 * ck.x) / 100, Math.round(100 * ck.y) / 100), "frozenFriend" === ek) {
            const ek = Xk && !wk ? Math.hypot(Xk[0] - Vk, Xk[2] - uk) : 1 / 0,
              Ck = this.runThaw(Yk, Jk, ek <= Tk, Kk, Qk, Sk);
            ek <= Tk && (ik = Math.max(ik, Ck)), this.drawRing(Yk, kk, Vk, dk, uk, ek)
          }
        }
        this.showBar(ik), this.turnArrow(kk.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.Nx), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(kk, ek, Ck, Xk, Sk, Tk) {
        let ik = this.thaw.get(kk);
        ik || (ik = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(kk, ik)), Ck && !ik.inRange && (ik.enteredAt = Tk);
        let Gk = 0;
        var Vk;
        (Sk && (Gk = Xk + (Tk - this.store.markersAt) / wk * 100), Ck && (Gk = Math.max(Gk, (Tk - ik.enteredAt) / wk * 100)), Gk = Ck || Sk ? Math.min(100, Math.max(Gk, ik.shownPct)) : 0, Ck !== ik.inRange && (ik.inRange = Ck, ek.marker.classList.toggle("InRange", Ck)), Math.round(Gk) !== Math.round(ik.shownPct)) && (null === (Vk = ek.meter) || void 0 === Vk || Vk.style.setProperty("stroke-dashoffset", String(100 - Math.round(Gk))));
        ik.shownPct = Gk;
        const Yk = se(Gk);
        return ek.seconds && Yk !== ik.seconds && (ik.seconds = Yk, ek.seconds.textContent = Yk), Gk
      }
      showFlags(kk, ek, Ck, Xk) {
        const Sk = (Ck ? 1 : 0) | (Xk ? 2 : 0);
        this.shownFlags.get(kk) === Sk && this.shownMarkerEls.get(kk) === ek || (this.shownFlags.set(kk, Sk), this.shownMarkerEls.set(kk, ek), ek.classList.toggle("AtEdge", Ck), ek.classList.toggle("NearCentre", Xk))
      }
      spreadOnScreen(kk) {
        const {
          width: ek,
          height: Ck
        } = this.viewport;
        for (let Xk = 0; Xk < 4; Xk++) {
          const Xk = this.screenPlaced.find((Xk => Math.hypot((Xk.x - kk.x) / 100 * ek, (Xk.y - kk.y) / 100 * Ck) < 52));
          if (!Xk) break;
          const Sk = kk.x >= Xk.x ? 1 : -1;
          kk.x = Math.max(2, Math.min(98, Xk.x + Sk * (60 / ek) * 100))
        }
        this.screenPlaced.push({
          x: kk.x,
          y: kk.y
        })
      }
      spreadOnEdge(kk) {
        const {
          width: ek,
          height: Ck
        } = this.viewport, Xk = Math.abs(kk.x - 50) / 100 >= Math.abs(kk.y - 50) / 100 - .001 && (kk.x < 10 || kk.x > 90);
        for (let Sk = 0; Sk < 6; Sk++) {
          if (!this.edgePlaced.some((Xk => Math.hypot((Xk.x - kk.x) / 100 * ek, (Xk.y - kk.y) / 100 * Ck) < 48))) break;
          Xk ? kk.y = Math.min(90, kk.y + 48 / Ck * 100) : kk.x = Math.min(90, kk.x + 48 / ek * 100)
        }
        this.edgePlaced.push({
          x: kk.x,
          y: kk.y
        })
      }
      showBar(kk) {
        var ek;
        if (!this.bar) return;
        const Ck = Math.round(kk);
        if (Ck === this.barShownPct) return;
        const Xk = Ck >= 0;
        if (Xk !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Xk), this.barShownPct = Ck, Ck < 0) return;
        null === (ek = this.bar.fill) || void 0 === ek || ek.style.setProperty("transform", `scaleX(${Ck/100})`);
        const Sk = se(kk);
        this.bar.seconds && Sk !== this.barSeconds && (this.barSeconds = Sk, this.bar.seconds.textContent = Sk)
      }
      keepThawFor(kk) {
        kk !== this.shownCount && (this.shownCount = kk, this.thaw.clear())
      }
      drawRing(kk, ek, Ck, Xk, Sk, wk) {
        var ik;
        const Gk = this.rings.get(kk);
        if (!Gk) return;
        const Vk = wk <= Tk;
        Gk.group.classList.contains("InRange") !== Vk && Gk.group.classList.toggle("InRange", Vk);
        let Yk = "";
        if (wk <= 24) {
          let kk = !1;
          for (let wk = 0; wk <= 40; wk++) {
            const ik = wk / 40 * Math.PI * 2;
            this.target[0] = Ck + Math.cos(ik) * Tk, this.target[1] = Xk + .06, this.target[2] = Sk + Math.sin(ik) * Tk;
            const Gk = ek.projectWorldPosToViewport(this.target);
            Gk ? (Yk += `${kk?"L":"M"}${Gk.x.toFixed(2)} ${Gk.y.toFixed(2)}`, kk = !0) : kk = !1
          }
        }
        if ((null === (ik = Gk.paths[0]) || void 0 === ik ? void 0 : ik.getAttribute("d")) !== Yk)
          for (const Tk of Gk.paths) Tk.setAttribute("d", Yk)
      }
      turnArrow(kk) {
        const [ek, Ck, Xk] = this.store.frozenBy;
        if (!this.arrow || !ek || !this.api.checkValid(this.localPlayerId)) return;
        const Sk = this.api.Fy(this.localPlayerId),
          Tk = Math.round(180 * (Math.atan2(Ck - Sk[0], Xk - Sk[2]) - kk) / Math.PI);
        Tk !== this.shownArrowDeg && (this.shownArrowDeg = Tk, this.arrow.style.transform = `rotate(${Tk}deg)`)
      }
    }
    const Ee = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      se = kk => `${Math.max(0,(100-kk)/100*1.5).toFixed(1)}s`;
    Ck(900).k.clientTicksPerSecond;
    var Ie = Ck(40043);
    const te = "FortsHudActive";
    class We {
      constructor(kk, ek, Ck) {
        this.api = kk, this.localPlayerId = ek, this.store = Ck, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = kk => {
          this.element = kk, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = kk => {
          let {
            duration: ek
          } = kk;
          if (!(ek >= 300) || !this.holdsLauncher()) return;
          const Ck = performance.now();
          this.firedAt = Ck, this.readyAt = Ck + ek, this.fireMs = ek
        }, this.onTouchEnd = kk => {
          const ek = kk.changedTouches[0];
          ek && kk.target instanceof HTMLCanvasElement && (this.tap = {
            x: ek.clientX,
            y: ek.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(te), this.barToken = yk.k.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const kk = this.element;
        if (!kk) return;
        const ek = performance.now(),
          Ck = this.store.self.frozenEndsAt > ek,
          Xk = Math.max(0, this.readyAt - ek),
          Sk = Math.round(48 * (1 - Math.min(1, Xk / this.fireMs))) / 48;
        Sk !== this.shownFill && (this.shownFill = Sk, kk.style.setProperty("--fortsReload", String(Sk)));
        const Tk = 0 === Xk;
        Tk !== this.shownReady && (Tk && !1 === this.shownReady && !Ck && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Tk, kk.classList.toggle("Ready", Tk)), Ck !== this.shownFrozen && (this.shownFrozen = Ck, kk.classList.toggle("Frozen", Ck));
        const wk = (0, Ie.e)();
        wk !== this.shownTapAim && (this.shownTapAim = wk, kk.classList.toggle("TapAim", wk)), Tk || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const ik = wk && this.tapPlaced && ek < this.tapShownUntil;
        ik !== this.shownTapVisible && (this.shownTapVisible = ik, kk.classList.toggle("TapShown", ik))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const kk = performance.now();
        if (!(this.store.self.frozenEndsAt > kk) && this.holdsLauncher()) {
          if ((0, Ie.e)()) {
            if (kk - this.tap.at > 150) return;
            this.placeAtTap()
          }
          kk >= this.readyAt - 50 || kk - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const kk of this.timers.values()) window.clearTimeout(kk);
        yk.k.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(te), this.element = null
      }
      holdsLauncher() {
        var kk;
        return "Snowball Launcher" === (null === (kk = this.api.zW(this.localPlayerId)) || void 0 === kk ? void 0 : kk.name)
      }
      placeAtTap() {
        const kk = this.element;
        kk && (this.tapPlaced = !0, kk.style.setProperty("--fortsTapX", `${this.tap.x}px`), kk.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(kk, ek) {
        const Ck = this.element;
        Ck && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + ek), Ck.classList.remove(kk), Ck.offsetWidth, Ck.classList.add(kk), window.clearTimeout(this.timers.get(kk)), this.timers.set(kk, window.setTimeout((() => {
          Ck.classList.remove(kk)
        }), ek)))
      }
    }
    class He {
      constructor(kk) {
        this.api = kk, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(kk, ek) {
        const Ck = document.createElement("div");
        Ck.className = "FortsSplat Froze", Ck.hidden = !0;
        for (let Sk = 0; Sk < 8; Sk++) {
          const kk = document.createElement("i");
          kk.style.rotate = 45 * Sk + "deg", Ck.append(kk)
        }
        const Xk = document.createElement("b");
        Xk.textContent = "FROZEN!", Ck.append(Xk), this.root.append(Ck), this.splats.push({
          element: Ck,
          victimId: kk,
          feet: ek,
          until: performance.now() + 800
        })
      }
      frame(kk) {
        if (0 === this.splats.length) return;
        const ek = performance.now();
        this.splats = this.splats.filter((Ck => {
          var Xk;
          if (ek >= Ck.until) return Ck.element.remove(), !1;
          const Sk = null !== (Xk = this.api.getPositionView(Ck.victimId)) && void 0 !== Xk ? Xk : Ck.feet;
          this.target[0] = Sk[0], this.target[1] = Sk[1] + 1.1, this.target[2] = Sk[2];
          const Tk = kk.projectWorldPosToViewport(this.target);
          return (0, Le.g)(Ck.element, !Tk), Tk && (0, Le.d)(Ck.element, Tk.x, Tk.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const ve = {
      ...dk.e,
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
    const me = function(kk, ek, Ck, Xk) {
      let {
        localPlayerId: Sk
      } = Xk;
      const Tk = new tk;
      let wk = null,
        ik = null,
        dk = null,
        uk = null,
        Kk = null;
      return {
        onCreate: kk => {
          wk = new We(kk, Sk, Tk), ik = new De(kk, Sk, Tk), dk = new He(kk), uk = new Yk.b(kk, ve), Kk = (0, Vk.P)((0, Gk.createElement)(fe, {
            store: Tk,
            reticle: wk,
            markers: ik
          }))
        },
        onClose: () => {
          var kk, ek, Ck, Xk, Sk;
          null === (kk = Kk) || void 0 === kk || kk(), null === (ek = wk) || void 0 === ek || ek.dispose(), wk = null, null === (Ck = ik) || void 0 === Ck || Ck.dispose(), ik = null, null === (Xk = dk) || void 0 === Xk || Xk.dispose(), dk = null, null === (Sk = uk) || void 0 === Sk || Sk.dispose(), uk = null, Tk.dispose()
        },
        onAfterRender: (kk, ek) => {
          var Ck, Xk, Sk, Gk;
          null === (Ck = wk) || void 0 === Ck || Ck.frame(), null === (Xk = ik) || void 0 === Xk || Xk.frame(ek), null === (Sk = dk) || void 0 === Sk || Sk.frame(ek), null === (Gk = uk) || void 0 === Gk || Gk.onAfterRender(ek.cameraPosition, function(kk) {
            const ek = kk.round.wire;
            return "round" !== ek[0] ? 0 : "blizzard" === ek[5] || "suddenDeath" === ek[5] ? 1 : .25
          }(Tk))
        },
        onPlayerClick: kk => {
          var ek;
          kk === Sk && (null === (ek = wk) || void 0 === ek || ek.clicked())
        },
        onReceivedMessageFromServer: (kk, ek) => {
          switch (kk) {
            case "fortsRound":
              Tk.receiveRound(ek);
              break;
            case "fortsSelf":
              Tk.receiveSelf(ek);
              break;
            case "fortsToast":
              Tk.receiveToast(ek);
              break;
            case "fortsIntro":
              Tk.receiveIntro(ek);
              break;
            case "fortsHit": {
              var Ck, Xk;
              const [kk, Sk, Tk, ik] = ek;
              null === (Ck = wk) || void 0 === Ck || Ck.hit(), null === (Xk = dk) || void 0 === Xk || Xk.add(kk, [Sk, Tk, ik]);
              break
            }
            case "fortsFrozenBy":
              Tk.receiveFrozenBy(ek);
              break;
            case "fortsMarkers":
              Tk.receiveMarkers(ek);
              break;
            case "fortsBoard":
              Tk.receiveBoard(ek);
              break;
            case "fortsItem":
              Tk.receiveItem(ek);
              break;
            case "fortsRoundEnd":
              Tk.receiveRoundEnd(ek)
          }
        }
      }
    }
  },
  66135: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk,
      e: () => ik,
      g: () => Sk
    });
    const Xk = 1 / .6;

    function Sk(kk, ek, Ck) {
      return {
        at: kk,
        colours: [ek, Ck],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Tk = {
      kind: "smokePuff"
    };

    function wk(kk) {
      const [
        [ek, Ck, Xk],
        [Sk, Tk, wk]
      ] = kk.colours, [ik, Gk] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, Vk = {
        minColor: [ek, Ck, Xk, ik],
        maxColor: [Sk, Tk, wk, Gk]
      }, Yk = [{
        timeFraction: 0,
        ...Vk
      }];
      return kk.hold && Yk.push({
        timeFraction: kk.hold,
        ...Vk
      }), Yk.push({
        timeFraction: 1,
        minColor: [ek, Ck, Xk, 0],
        maxColor: [Sk, Tk, wk, 0]
      }), Yk
    }
    class ik {
      constructor(kk, ek, Ck) {
        this.style = kk, this.capacity = ek, this.half = Ck, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, ek, Ck) {
        var Xk;
        let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ck === this.lastFrame) return !1;
        if (this.lastFrame = Ck, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Tk = null !== (Xk = this.particles) && void 0 !== Xk ? Xk : this.make(kk, ek, Ck);
        return Tk && (Tk.moveTo(ek, this.half), Tk.emit(Sk)), !0
      }
      make(kk, ek, Ck) {
        if (Ck - this.failedFrame < this.retryFrames && Ck >= this.failedFrame) return null;
        const Sk = kk.createParticles(function(kk, ek) {
          var Ck, Sk;
          return {
            texture: null !== (Ck = kk.texture) && void 0 !== Ck ? Ck : kk.soft ? Tk : "square_particle",
            capacity: ek,
            minLifeTime: kk.life[0] / Xk,
            maxLifeTime: kk.life[1] / Xk,
            minEmitPower: kk.power[0] * Xk,
            maxEmitPower: kk.power[1] * Xk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * Xk * Xk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: kk.ramp ? (Sk = kk.ramp, Sk.map((kk => {
              let {
                at: ek,
                colours: [
                  [Ck, Xk, Sk],
                  [Tk, wk, ik]
                ],
                alpha: Gk
              } = kk;
              return {
                timeFraction: ek,
                minColor: [Ck, Xk, Sk, Gk],
                maxColor: [Tk, wk, ik, Gk]
              }
            }))) : wk(kk),
            blendMode: kk.blendMode,
            shrinkFrom: kk.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ek,
          half: this.half
        });
        return Sk.isLive() ? (this.retryFrames = 0, this.particles = Sk, Sk) : (Sk.dispose(), this.failedFrame = Ck, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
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
  66701: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk
    });
    var Xk = Ck(116);
    class Sk {
      constructor(kk, ek) {
        this.api = kk, this.style = ek, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Xk.isMobile)() ? ek.touch : ek.desktop;
        const {
          half: Ck,
          low: Sk,
          high: Tk
        } = ek.box;
        this.boxHalfExtents = [Ck, (Tk - Sk) / 2, Ck]
      }
      onAfterRender(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ck = performance.now(),
          Xk = 0 === this.lastMs ? 0 : Math.min(Ck - this.lastMs, 250) / 1e3;
        this.lastMs = Ck;
        const {
          half: Sk,
          low: Tk,
          high: wk
        } = this.style.box, ik = Math.hypot(kk[0] - this.last[0], kk[1] - this.last[1], kk[2] - this.last[2]) > Sk;
        if (this.last[0] = kk[0], this.last[1] = kk[1], this.last[2] = kk[2], ik && this.dispose(), (ik || Ck >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Ck + 250, this.roofed = this.hasRoof(kk)), !this.api.particlesEnabled()) return void this.dispose();
        const Gk = this.tier.perS * ek;
        if (this.roofed || Gk <= 0) return void(this.budget = 0);
        const Vk = this.at;
        let Yk;
        Vk[0] = kk[0], Vk[1] = kk[1] + (Tk + wk) / 2, Vk[2] = kk[2], this.system ? (this.budget = Math.min(this.budget + Gk * Xk, Gk / 4), Yk = Math.floor(this.budget), this.budget -= Yk) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Vk,
          half: this.boxHalfExtents
        }), Yk = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Yk > 0 && (this.system.moveTo(Vk, this.boxHalfExtents), this.system.emit(Yk))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var kk;
        null === (kk = this.system) || void 0 === kk || kk.dispose(), this.system = null
      }
      hasRoof(kk) {
        let [ek, Ck, Xk] = kk;
        const Sk = Math.floor(ek),
          Tk = Math.floor(Xk);
        let wk = 0;
        for (let ik = Math.floor(Ck) + 1; ik <= Math.floor(Ck) + this.style.box.high; ik++)
          if (wk = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Sk, ik, Tk)) ? wk + 1 : 0, wk >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66710: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => dk,
      e: () => Gk
    });
    var Xk = Ck(4162),
      Sk = Ck(66135);

    function Tk(kk, ek, Ck, Xk) {
      let [Sk, Tk, wk] = kk;
      return [{
        timeFraction: 0,
        minColor: [Sk, Tk, wk, 0]
      }, {
        timeFraction: Ck,
        minColor: [Sk, Tk, wk, ek]
      }, {
        timeFraction: Xk,
        minColor: [Sk, Tk, wk, ek]
      }, {
        timeFraction: 1,
        minColor: [Sk, Tk, wk, 0]
      }]
    }
    const wk = [8, 12],
      ik = .3,
      Gk = {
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
          minLifeTime: wk[0] / Sk.b,
          maxLifeTime: wk[1] / Sk.b,
          minEmitPower: 1.1 * Sk.b * .8,
          maxEmitPower: 1.1 * Sk.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [ik, -1, ik],
          colorGradients: Tk([245, 250, 255], .9, .12, .85),
          blendMode: Xk.c.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Vk = [.9, 1.2],
      Yk = [.04, .1],
      dk = {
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
          minLifeTime: Vk[0] / Sk.b,
          maxLifeTime: Vk[1] / Sk.b,
          minEmitPower: 14 * Sk.b * .9,
          maxEmitPower: 14 * Sk.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Yk[0], -1, Yk[0]],
          dir2: [Yk[1], -1, Yk[1]],
          colorGradients: Tk([190, 210, 235], .6, .08, .9),
          blendMode: Xk.c.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66359: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      g: () => Tk
    });
    const Xk = new WeakMap;

    function Sk(kk) {
      let ek = Xk.get(kk);
      return ek || (ek = {
        hidden: kk.hidden,
        x: NaN,
        y: NaN
      }, Xk.set(kk, ek)), ek
    }

    function Tk(kk, ek) {
      const Ck = Sk(kk);
      Ck.hidden !== ek && (Ck.hidden = ek, kk.hidden = ek)
    }

    function wk(kk, ek, Ck) {
      const Xk = Sk(kk);
      Xk.x === ek && Xk.y === Ck || (Xk.x = ek, Xk.y = Ck, kk.style.translate = `${ek}vw ${Ck}vh`)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);