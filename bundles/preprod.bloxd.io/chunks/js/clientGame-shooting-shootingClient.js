export const id = 31;
export const ids = [31];
export const modules = {
  66863: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Ne
    });
    var Xk = Ck(62);
    const Sk = "shootingLobby",
      Tk = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var wk = Ck(4791),
      ik = Ck(66610),
      Gk = Ck(66602),
      Vk = Ck(66218),
      Yk = Ck(1363),
      dk = Ck.n(Yk),
      uk = Ck(1917),
      Kk = Ck(43072),
      Qk = Ck(1510),
      Jk = Ck(66230),
      Pk = Ck(66235),
      xk = Ck(156);
    const ck = "shootingOverlays:";

    function Ak(kk, ek) {
      var Ck;
      return "tdm" === ek && lk(kk) ? Tk[kk] : null !== (Ck = (0, xk.kb)(kk)) && void 0 !== Ck ? Ck : "#ffffff"
    }

    function yk(kk, ek) {
      return {
        "--team": Ak(kk, ek)
      }
    }
    const Uk = {
        Red: `${ck}teamRed`,
        Blue: `${ck}teamBlue`
      },
      Rk = {
        diamonds: `${ck}mutation_diamonds`,
        explosives: `${ck}mutation_explosives`,
        gungame: `${ck}mutation_gungame`
      };

    function lk(kk) {
      return Object.hasOwn(Tk, kk)
    }
    const pk = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function nk(kk) {
      return pk[kk]
    }
    var fk = Ck(66239),
      Zk = Ck(1402);
    const ak = ["Red", "Blue"],
      qk = {
        streak: `${ck}scoreIs_streak`,
        diamonds: `${ck}scoreIs_diamonds`,
        kills: `${ck}scoreIs_kills`
      };

    function bk(kk) {
      var ek;
      let {
        store: Ck,
        variation: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Qk.D)(), Tk = (0, fk.e)(Ck, "leaderboard"), wk = (0, fk.e)(Ck, "hud"), [, ik = "lobby", , Gk = "normal", , , Vk = "", , , Yk = null] = null !== (ek = wk.wire) && void 0 !== ek ? ek : [], xk = (0, Kk.g)("match" === ik ? wk.endsAt : 0), Ak = (0, Pk.j)(), yk = "tdm" === Xk, lk = "normal" === Gk ? null : Rk[Gk], pk = "Blue" === Vk ? [...ak].reverse() : ak, bk = kk => "tdm" !== (null === Yk || void 0 === Yk ? void 0 : Yk[0]) ? 0 : "Red" === kk ? Yk[1] : Yk[2];
      return (0, Zk.jsxs)(Jk.k, {
        titleId: "shootingBoardTitle",
        title: Sk(yk ? `${ck}teamDeathmatch` : `${ck}freeForAll`),
        className: dk()({
          ShootingBoardFfa: !yk
        }),
        meta: (0, Zk.jsxs)(Zk.Fragment, {
          children: [lk && (0, Zk.jsx)("span", {
            children: Sk(lk)
          }), "match" === ik && (0, Zk.jsxs)("span", {
            children: [(0, Zk.jsx)(uk.c, {
              name: "stopwatch"
            }), " ", (0, Kk.c)(xk)]
          })]
        }),
        footer: (0, Zk.jsxs)(Zk.Fragment, {
          children: [(0, Zk.jsx)("span", {
            children: Sk(qk[nk(Gk)])
          }), (0, Zk.jsx)("span", {
            children: Sk(`${ck}kdLegend`)
          })]
        }),
        children: [yk && pk.map((kk => (0, Zk.jsx)(rk, {
          title: Sk(Uk[kk]),
          team: {
            id: kk,
            score: bk(kk),
            mine: kk === Vk
          },
          rows: Tk.filter((ek => ek[2] === kk)),
          localId: Ak
        }, kk))), !yk && (0, Zk.jsx)(rk, {
          title: Sk(`${ck}players`),
          team: null,
          rows: Tk,
          localId: Ak
        })]
      })
    }

    function rk(kk) {
      let {
        title: ek,
        team: Ck,
        rows: Xk,
        localId: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Qk.D)(), wk = (0, Pk.q)(), ik = [{
        key: "name",
        header: (0, Zk.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Zk.jsxs)("span", {
            children: [ek, (null === Ck || void 0 === Ck ? void 0 : Ck.mine) && (0, Zk.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Tk(`${ck}you`)]
            })]
          }), Ck && (0, Zk.jsx)("b", {
            children: Ck.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Zk.jsx)("abbr", {
          title: Tk(`${ck}kills`),
          children: Tk(`${ck}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Zk.jsx)("abbr", {
          title: Tk(`${ck}deaths`),
          children: Tk(`${ck}deathsShort`)
        })
      }, {
        key: "score",
        header: Tk(`${ck}score`)
      }];
      return (0, Zk.jsx)(Jk.g, {
        columns: ik,
        teamStyle: Ck ? yk(Ck.id, "tdm") : void 0,
        rows: Xk,
        getRowKey: kk => kk[0],
        renderRow: (kk, ek) => {
          const [Xk, Tk, ik, Gk, Vk, Yk, uk] = kk, Kk = ek + 1;
          return (0, Zk.jsx)(Jk.c, {
            playerId: Xk,
            name: wk(Tk),
            mine: Xk === Sk,
            dead: !uk,
            style: Ck ? void 0 : yk(ik, "ffa"),
            lead: !Ck && (0, Zk.jsx)("span", {
              className: dk()("ShootingBoardPlace", `Place${Kk}`),
              children: Kk
            }),
            values: [Gk, Vk, Yk]
          })
        }
      })
    }
    var Mk = Ck(66247);

    function jk(kk) {
      return `shooting:${kk}`
    }
    class Lk extends fk.d {
      constructor() {
        super(jk, {
          hud: {
            wire: null,
            endsAt: 0,
            spawnProtectionEndsAt: 0
          },
          lobby: {
            wire: ["none"],
            startsAt: 0
          },
          roundEnd: {
            wire: ["none"],
            lobbyAt: 0
          },
          leaderboard: [],
          killfeed: [],
          kill: null,
          tier: null,
          death: null
        })
      }
      Rd(kk, ek) {
        switch (kk) {
          case "shootingHud":
            return this.receiveHud(ek), !0;
          case Sk: {
            const kk = ek;
            return this.set("lobby", {
              wire: kk,
              startsAt: "lobby" === kk[0] ? (0, Mk.e)(kk[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const kk = ek;
            return this.set("roundEnd", {
              wire: kk,
              lobbyAt: "roundEnd" === kk[0] ? performance.now() + kk[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", ek), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(ek)]), !0;
          case "shootingEvent":
            return this.receiveEvent(ek), !0;
          default:
            return !1
        }
      }
      receiveHud(kk) {
        var ek;
        const Ck = this.get("hud"),
          Xk = (null === (ek = Ck.wire) || void 0 === ek ? void 0 : ek[1]) === kk[1];
        Ck.wire && !Xk && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: kk,
          endsAt: (0, Mk.e)(kk[4], Xk ? Ck.endsAt : 0),
          spawnProtectionEndsAt: 0 === kk[13] ? 0 : (0, Mk.e)(kk[13], Ck.spawnProtectionEndsAt)
        })
      }
      receiveEvent(kk) {
        switch (kk[0]) {
          case "kill":
            this.set("kill", this.entry(kk));
            break;
          case "tier":
            this.set("tier", this.entry(kk));
            break;
          case "death":
            this.set("death", this.entry(kk))
        }
      }
    }
    var zk = Ck(66256),
      hk = Ck(66259),
      Dk = Ck(66284);

    function Ek(kk) {
      var ek;
      let {
        store: Ck,
        votes: Xk,
        variation: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Qk.D)(), wk = (0, fk.e)(Ck, "lobby");
      if ("lobby" !== wk.wire[0]) return null;
      const ik = wk.wire;
      return (0, Zk.jsx)(zk.c, {
        status: (0, Zk.jsx)(sk, {
          wire: ik,
          startsAt: wk.startsAt,
          variation: Sk
        }),
        cards: ik[9].length > 0 && (0, Zk.jsx)(Dk.e, {
          maps: ik[9],
          myVoteWeight: null !== (ek = ik[10]) && void 0 !== ek ? ek : 1,
          mapAdd: ik[11],
          votes: Xk,
          imageDir: "shooting",
          mutationLabel: kk => "normal" === kk ? null : Tk(Rk[kk])
        })
      })
    }
    const sk = (0, Xk.memo)((function(kk) {
      let {
        wire: ek,
        startsAt: Ck,
        variation: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Qk.D)(), [, Tk, , wk, ik, Gk, Vk, Yk, dk] = ek;
      return (0, Zk.jsxs)(hk.g, {
        waiting: "waiting" === Tk,
        startsAt: Ck,
        children: ["tdm" === Xk && (0, Zk.jsxs)(Zk.Fragment, {
          children: [(0, Zk.jsx)(hk.e, {
            label: Sk(Uk.Blue),
            count: Vk,
            cap: Yk,
            mine: "Blue" === dk,
            style: yk("Blue", "tdm")
          }), (0, Zk.jsx)(hk.k, {
            onPad: "" !== dk
          }), (0, Zk.jsx)(hk.e, {
            label: Sk(Uk.Red),
            count: Gk,
            cap: Yk,
            mine: "Red" === dk,
            style: yk("Red", "tdm")
          })]
        }), "ffa" === Xk && (0, Zk.jsx)(hk.f, {
          count: wk,
          max: ik
        })]
      })
    }));
    var Ik = Ck(21),
      tk = Ck(1994),
      Wk = Ck(4762);
    const Hk = "CubeWarfareLoneOfferCovered";

    function vk(kk) {
      var ek, Ck;
      let {
        store: Sk,
        votes: Tk
      } = kk;
      const wk = null !== (ek = null === (Ck = (0, Wk.i)("customButtons")) || void 0 === Ck ? void 0 : Ck.some((kk => "findFullerMatch" === kk.id))) && void 0 !== ek && ek,
        ik = (0, tk.i)(Vk.e, Tk.getView()),
        {
          isTouchScreen: Gk,
          loadingOverlayVisible: Yk
        } = (0, Ik.r)(["isTouchScreen", "loadingOverlayVisible"]),
        dk = (0, Xk.useRef)(!1),
        uk = function() {
          const kk = (0, Xk.useRef)(-1 / 0),
            ek = (0, Xk.useRef)(-1 / 0);
          return (0, Xk.useEffect)((() => {
            const Ck = ek => {
                ek.target instanceof Element && ek.target.closest(".MapVoteOverlay") && (kk.current = performance.now())
              },
              Xk = () => {
                ek.current = performance.now()
              };
            return window.addEventListener("pointerdown", Ck, {
              capture: !0
            }), window.addEventListener("pointerup", Xk, {
              capture: !0
            }), window.addEventListener("pointercancel", Xk, {
              capture: !0
            }), () => {
              window.removeEventListener("pointerdown", Ck, {
                capture: !0
              }), window.removeEventListener("pointerup", Xk, {
                capture: !0
              }), window.removeEventListener("pointercancel", Xk, {
                capture: !0
              })
            }
          }), []), (0, Xk.useCallback)((() => {
            const Ck = performance.now() - kk.current;
            return Ck < 1500 || ek.current < kk.current && Ck < 1e4
          }), [])
        }(),
        Kk = wk && !ik.hidden,
        Qk = (0, fk.e)(Sk, "lobby").wire;
      return mk("CubeWarfareLoneOfferPlace", "lobby" === Qk[0] && !0 === Qk[12]), mk("CubeWarfareLoneOffer", wk), (0, Xk.useEffect)((() => {
        dk.current = wk && Tk.getView().hidden
      }), [wk, Tk]), (0, Xk.useEffect)((() => {
        if (!Kk) return;
        const kk = document.body.classList;
        kk.add(Hk);
        const ek = () => {
          const ek = function() {
            var kk;
            const ek = null === (kk = document.querySelector(".MapVoteStrip")) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
            if (!ek) return !1;
            const Ck = [...document.querySelectorAll(".CustomIcon, .CustomIconDescription")].map((kk => kk.getBoundingClientRect())).filter((kk => kk.height > 0));
            if (0 === Ck.length) return null;
            return Ck.some((kk => ek.left - 4 < kk.right && kk.left < ek.right + 4 && ek.top - 4 < kk.bottom && kk.top < ek.bottom + 4))
          }();
          if (!0 === ek && Gk && !dk.current && !uk() && null === document.querySelector(".MapVoteStrip .MapVoteCards[hidden]")) return dk.current = !0, void Tk.setHidden(!0);
          kk.toggle(Hk, !1 !== ek)
        };
        let Ck = 0,
          Xk = 0;
        const Sk = () => {
            ek(), Ck = performance.now() < Xk ? requestAnimationFrame(Sk) : 0
          },
          wk = () => {
            Xk = performance.now() + 600, 0 === Ck && (Ck = requestAnimationFrame(Sk))
          },
          ik = () => {
            kk.add(Hk), wk()
          };
        wk();
        const Vk = setInterval(ek, 250);
        return window.addEventListener("resize", ik), () => {
          clearInterval(Vk), cancelAnimationFrame(Ck), window.removeEventListener("resize", ik), kk.remove(Hk)
        }
      }), [Kk, Yk, Gk, Tk, uk]), null
    }

    function mk(kk, ek) {
      (0, Xk.useLayoutEffect)((() => {
        if (ek) return document.body.classList.add(kk), () => {
          document.body.classList.remove(kk)
        }
      }), [kk, ek])
    }
    var Ok = Ck(42994),
      gk = Ck(7323),
      Nk = Ck(2921),
      Bk = Ck(1579),
      Fk = Ck(66293);
    const ke = (0, Xk.memo)((function(kk) {
      let {
        wire: ek,
        endsAt: Ck,
        leaderboard: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Qk.D)(), {
        isTouchScreen: wk
      } = (0, Ik.r)(["isTouchScreen"]), [ik, Gk] = (0, Xk.useState)(null), [Vk, Yk] = (0, Xk.useState)(null), {
        top: dk
      } = (0, gk.O)(Vk, ik, wk);
      (0, Fk.b)(ik, dk);
      const [, , uk, Kk, , Jk, Pk, xk, ck, Ak, yk] = ek, Uk = Jk > 0 ? Tk("cubeWarfareHud:firstTo", {
        target: Jk
      }) : Tk("cubeWarfareHud:timeLeft");
      return (0, Zk.jsxs)("div", {
        ref: Gk,
        className: "CubeWarfareScoreBarContainer",
        style: null === dk ? void 0 : {
          top: dk
        },
        children: [(0, Zk.jsxs)("div", {
          ref: Yk,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === Ak[0] && (0, Zk.jsx)(Xe, {
            myTeam: Pk,
            redScore: Ak[1],
            blueScore: Ak[2],
            leaderboard: Sk,
            target: "diamonds" === Kk ? Jk : 0,
            clock: (0, Zk.jsx)(Ce, {
              endsAt: Ck,
              label: Uk
            })
          }), "ffa" === Ak[0] && (0, Zk.jsx)(Se, {
            myTeam: Pk,
            myScore: ck,
            myRank: Ak[1],
            playerCount: Ak[2],
            leader: Ak[3],
            second: Ak[4],
            spectating: xk,
            target: Jk,
            clock: (0, Zk.jsx)(Ce, {
              endsAt: Ck,
              label: Uk
            })
          })]
        }), null !== yk && (0, Zk.jsxs)(ee, {
          children: [(0, Zk.jsx)("span", {
            children: Tk("cubeWarfareHud:gungameKills", {
              kills: yk[0],
              target: Jk
            })
          }), "" !== yk[2] && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, Zk.jsx)("span", {
              children: Tk("cubeWarfareHud:nextWeapon")
            }), (0, Zk.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Zk.jsx)(Nk.d, {
                itemName: yk[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === yk && "diamonds" === Kk && (0, Zk.jsxs)(ee, {
          children: [(0, Zk.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, Zk.jsx)(Nk.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, Zk.jsx)("span", {
            children: Tk("cubeWarfareHud:collectDiamonds")
          })]
        }), null === yk && "diamonds" !== Kk && "tdm" === uk && !xk && (0, Zk.jsxs)(ee, {
          children: [(0, Zk.jsx)("span", {
            children: Tk("cubeWarfareHud:yourScore")
          }), (0, Zk.jsx)("b", {
            children: ck
          })]
        })]
      })
    }));

    function ee(kk) {
      let {
        children: ek
      } = kk;
      return (0, Zk.jsx)(Bk.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: ek
      })
    }

    function Ce(kk) {
      let {
        endsAt: ek,
        label: Ck
      } = kk;
      const Xk = (0, Kk.g)(ek);
      return (0, Zk.jsxs)(Bk.e, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, Zk.jsx)("div", {
          className: dk()("CubeWarfareClockTime", {
            Urgent: Xk < 60
          }),
          children: (0, Kk.c)(Xk)
        }), (0, Zk.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Ck
        })]
      })
    }

    function Xe(kk) {
      const {
        t: ek
      } = (0, Qk.D)(), Ck = ek => kk.leaderboard.filter((kk => kk[2] === ek)), Xk = {
        team: "Red",
        name: ek(Uk.Red),
        score: kk.redScore,
        members: Ck("Red")
      }, Sk = {
        team: "Blue",
        name: ek(Uk.Blue),
        score: kk.blueScore,
        members: Ck("Blue")
      }, [Tk, wk] = "Blue" === kk.myTeam ? [Sk, Xk] : [Xk, Sk], ik = (Ck, Xk) => (0, Zk.jsxs)(Bk.e, {
        level: 3,
        surface: "hud",
        className: dk()("CubeWarfareSide", Xk, `Team-${Ck.team}`, {
          Mine: Ck.team === kk.myTeam
        }),
        style: yk(Ck.team, "tdm"),
        children: [Ck.team === kk.myTeam && (0, Zk.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: ek("shootingOverlays:you")
        }), (0, Zk.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Ck.members.map((kk => {
            let [ek, , , , , , Ck] = kk;
            return (0, Zk.jsx)("span", {
              className: dk()("CubeWarfareHead", {
                Dead: !Ck
              }),
              children: (0, Zk.jsx)(Pk.b, {
                playerId: ek
              })
            }, ek)
          }))
        }), (0, Zk.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Zk.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Zk.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Ck.name
            })
          }), (0, Zk.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Ck.score
          })]
        }), (0, Zk.jsx)(oe, {
          score: Ck.score,
          target: kk.target
        })]
      });
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [ik(Tk, "Left"), kk.clock, ik(wk, "Right")]
      })
    }

    function Se(kk) {
      var ek;
      const {
        t: Ck
      } = (0, Qk.D)(), Xk = (0, Pk.q)(), Sk = null !== (ek = kk.second) && void 0 !== ek ? ek : kk.spectating || kk.playerCount > 1 ? kk.leader : null;
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [!kk.spectating && (0, Zk.jsxs)(Bk.e, {
          level: 3,
          surface: "hud",
          className: dk()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, xk.kb)(kk.myTeam)
          },
          children: [(0, Zk.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Ck("shootingOverlays:you")
          }), (0, Zk.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Zk.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Zk.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Ck("cubeWarfareHud:rank", {
                  rank: kk.myRank
                })
              })
            }), (0, Zk.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: kk.myScore
            })]
          }), (0, Zk.jsx)(oe, {
            score: kk.myScore,
            target: kk.target
          })]
        }), kk.clock, null !== Sk && (0, Zk.jsxs)(Bk.e, {
          level: 3,
          surface: "hud",
          className: dk()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Zk.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Zk.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Zk.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== kk.second ? Ck("cubeWarfareHud:second") : Ck("cubeWarfareHud:leader")
              }), (0, Zk.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Xk(Sk[1])
              })]
            }), (0, Zk.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Sk[2]
            })]
          }), (0, Zk.jsx)(oe, {
            score: Sk[2],
            target: kk.target
          })]
        })]
      })
    }

    function oe(kk) {
      let {
        score: ek,
        target: Ck
      } = kk;
      return (0, Zk.jsx)("div", {
        className: dk()("CubeWarfareStrip", {
          Progress: Ck > 0
        }),
        children: Ck > 0 && (0, Zk.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,ek/Ck)})`
          }
        })
      })
    }
    var Te = Ck(43062);
    const we = (0, Xk.memo)((function(kk) {
      let {
        wire: ek
      } = kk;
      const {
        isTouchScreen: Ck
      } = (0, Ik.r)(["isTouchScreen"]);
      return Ck ? (0, Zk.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Zk.jsx)(ie, {
          wire: ek,
          touch: !0
        })
      }) : (0, Zk.jsx)(Te.f, {
        placement: "bottomLeft",
        children: (0, Zk.jsx)(ie, {
          wire: ek
        })
      })
    }));

    function ie(kk) {
      let {
        wire: ek,
        touch: Ck = !1
      } = kk;
      const {
        t: Xk
      } = (0, Qk.D)(), Sk = ek[11], Tk = ek[12], wk = Tk.findIndex((kk => {
        let [, ek] = kk;
        return Sk < ek
      }));
      return (0, Zk.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Zk.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Zk.jsx)(uk.c, {
            name: "crosshairs"
          }), Sk]
        }), Tk.map(((kk, ek) => {
          let [ik, Gk, Vk, Yk, Kk] = kk;
          const Qk = Sk >= Gk,
            Jk = 0 === ek ? 0 : Tk[ek - 1][1],
            Pk = Qk ? 1 : ek === wk ? Math.max(0, (Sk - Jk) / (Gk - Jk)) : 0;
          return (0, Zk.jsxs)("div", {
            className: dk()("CubeWarfarePerk", {
              Active: Kk,
              Reached: Qk,
              Next: ek === wk
            }),
            children: [(0, Zk.jsxs)(Bk.e, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!Qk && (0, Zk.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Pk})`
                }
              }), (0, Zk.jsx)(uk.c, {
                name: Yk || "lock"
              })]
            }), (0, Zk.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Zk.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Vk || Xk("cubeWarfareHud:tier", {
                  tier: ik
                })
              }), (0, Zk.jsxs)("small", {
                children: [Qk && Xk(Kk ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Qk && !Ck && Xk("cubeWarfareHud:toGo", {
                  count: Gk - Sk
                }), !Qk && Ck && (0, Zk.jsxs)(Zk.Fragment, {
                  children: [(0, Zk.jsx)(uk.c, {
                    name: "crosshairs"
                  }), " ", Gk]
                })]
              })]
            })]
          }, ik)
        }))]
      })
    }
    var Ge = Ck(66306);
    const Ve = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Ye(kk) {
      let {
        store: ek
      } = kk;
      const Ck = Qe((0, fk.e)(ek, "kill"), 2500),
        Xk = (0, Pk.q)();
      return Ck ? (0, Zk.jsx)(ue, {
        victimName: Xk(Ck.wire[2]),
        headshot: Ck.wire[4],
        killsThisLife: Ck.wire[5],
        gold: Ck.wire[6]
      }, Ck.seq) : null
    }

    function de(kk) {
      let {
        store: ek
      } = kk;
      const Ck = Qe((0, fk.e)(ek, "tier"), 3500);
      return Ck ? (0, Zk.jsx)(Ke, {
        tier: Ck.wire[1],
        perk: Ck.wire[2],
        icon: Ck.wire[3]
      }, Ck.seq) : null
    }

    function ue(kk) {
      let {
        victimName: ek,
        headshot: Ck,
        killsThisLife: Xk,
        gold: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Qk.D)(), wk = Ve[Math.min(Xk, Ve.length - 1)];
      return (0, Zk.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [wk && (0, Zk.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Tk(wk)
        }), (0, Zk.jsxs)(Bk.e, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Zk.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Tk("cubeWarfareHud:eliminated")
          }), (0, Zk.jsx)("span", {
            className: "CubeWarfareKillName",
            children: ek
          })]
        }), (0, Zk.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Sk > 0 && (0, Zk.jsxs)(Bk.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Sk}`, (0, Zk.jsx)(uk.c, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Ck && (0, Zk.jsxs)(Bk.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Zk.jsx)(uk.c, {
              name: "crosshairs"
            }), Tk("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Ke(kk) {
      let {
        tier: ek,
        perk: Ck,
        icon: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Qk.D)();
      return (0, Zk.jsxs)(Bk.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, Zk.jsx)(Bk.e, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, Zk.jsx)(uk.c, {
            name: Xk || "crosshairs"
          })
        }), (0, Zk.jsxs)("div", {
          children: [(0, Zk.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Sk("cubeWarfareHud:tierReached", {
              tier: ek
            })
          }), (0, Zk.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Ck ? Sk("cubeWarfareHud:perkActive", {
              perk: Ck
            }) : Sk("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Qe(kk, ek) {
      return (0, Ge.e)(kk ? kk.at + ek : 0), kk && performance.now() - kk.at < ek ? kk : null
    }

    function Je() {
      var kk, ek;
      const Ck = null === (kk = (0, Wk.i)("currencyAmounts")) || void 0 === kk || null === (ek = kk.gold) || void 0 === ek ? void 0 : ek.amount,
        [Sk, Tk] = (0, Xk.useState)(0),
        wk = (0, Xk.useRef)(Ck);
      return (0, Xk.useEffect)((() => {
        void 0 !== Ck && void 0 !== wk.current && Ck > wk.current && Tk((kk => kk + 1)), wk.current = Ck
      }), [Ck]), void 0 === Ck ? null : (0, Zk.jsx)(Te.f, {
        placement: "statBars",
        children: (0, Zk.jsxs)(Bk.e, {
          level: 3,
          surface: "hud",
          className: dk()("CubeWarfareWallet SmallTextBold", {
            Bump: Sk > 0
          }),
          children: [(0, Zk.jsx)(uk.c, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Ck]
        }, Sk)
      })
    }

    function Pe(kk) {
      let {
        endsAt: ek
      } = kk;
      return 0 === ek ? null : (0, Zk.jsx)(ce, {
        endsAt: ek
      }, ek)
    }

    function xe(kk) {
      let {
        endsAt: ek
      } = kk;
      return (0, Ge.e)(ek), ek <= performance.now() ? null : (0, Zk.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function ce(kk) {
      let {
        endsAt: ek
      } = kk;
      const {
        t: Ck
      } = (0, Qk.D)(), [Sk] = (0, Xk.useState)((() => Math.max(0, ek - performance.now())));
      return (0, Ge.e)(ek), ek <= performance.now() ? null : (0, Zk.jsxs)(Bk.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, Zk.jsx)(uk.c, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Zk.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Ck("cubeWarfareHud:spawnProtected"), (0, Zk.jsx)("small", {
            children: Ck("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Zk.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Sk}ms`
          }
        })]
      })
    }
    var Ae = Ck(66301),
      ye = Ck(2725);
    const Ue = kk => {
      var ek;
      const Ck = null === (ek = kk.attributes.customAttributes) || void 0 === ek ? void 0 : ek.shotsLeft;
      return "number" === typeof Ck && kk.clipSize ? (0, Zk.jsx)(Re, {
        item: kk,
        shotsLeft: Ck,
        clipSize: kk.clipSize
      }) : null
    };

    function Re(kk) {
      let {
        item: ek,
        shotsLeft: Ck,
        clipSize: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Qk.D)(), wk = function(kk, ek, Ck) {
        const [Sk, Tk] = (0, Xk.useState)(null), wk = (0, Xk.useRef)(kk), ik = (0, Xk.useRef)(0);
        return (0, tk.h)("middleScreenBarInitiate", (kk => {
          let {
            duration: Ck
          } = kk;
          Ck >= 400 && wk.current < ek && Tk({
            key: ++ik.current,
            ms: Ck
          })
        })), (0, tk.h)("middleScreenBarRemove", (() => {
          Tk(null)
        })), (0, Xk.useEffect)((() => {
          const ek = kk > wk.current;
          wk.current = kk, ek && Tk(null)
        }), [kk]), (0, Xk.useEffect)((() => {
          Tk(null)
        }), [Ck]), (0, Xk.useEffect)((() => {
          if (!Sk) return;
          const kk = window.setTimeout((() => {
            Tk(null)
          }), Sk.ms);
          return () => {
            window.clearTimeout(kk)
          }
        }), [Sk]), Sk
      }(Ck, Sk, ek.instance), ik = Ck <= Math.ceil(.25 * Sk);
      return (0, Zk.jsx)(Te.f, {
        placement: "statBars",
        children: (0, Zk.jsxs)(Bk.e, {
          level: 3,
          surface: "hud",
          className: dk()("CubeWarfareAmmo", {
            Low: ik,
            Reloading: null !== wk
          }),
          children: [null === wk && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Ck
            }), (0, Zk.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Sk}`
            })]
          }), null !== wk && (0, Zk.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Tk("cubeWarfareHud:reloading"), (0, Zk.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${wk.ms}ms`
              }
            }, wk.key)]
          }), (0, Zk.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Zk.jsx)(Nk.d, {
              itemName: ek.name,
              amount: 0,
              gunTransform: "none"
            })
          }), ik && null === wk && (0, Zk.jsx)(ye.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function le(kk) {
      let {
        store: ek
      } = kk;
      const Ck = (0, fk.e)(ek, "hud"),
        Sk = (0, fk.e)(ek, "leaderboard"),
        Tk = (0, Pk.m)();
      ! function(kk) {
        (0, Xk.useEffect)((() => {
          const ek = (0, Ok.u)({
              headshot: (ek, Ck) => {
                var Xk;
                const Sk = performance.now(),
                  Tk = kk.get("killfeed").findLast((kk => {
                    let {
                      at: Xk,
                      wire: Tk
                    } = kk;
                    return Tk[0] === ek && Tk[1] === Ck && Sk - Xk < 3e3
                  }));
                return null !== (Xk = null === Tk || void 0 === Tk ? void 0 : Tk.wire[3]) && void 0 !== Xk && Xk
              },
              streakLabel: kk => `\xd7${kk}`
            }),
            Ck = (0, Ok.s)(Ue);
          return () => {
            ek(), Ck()
          }
        }), [kk])
      }(ek);
      const wk = Ck.wire;
      if (!wk || "match" !== wk[1] || Tk) return null;
      const ik = !wk[7];
      return (0, Zk.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Zk.jsx)(ke, {
          wire: wk,
          endsAt: Ck.endsAt,
          leaderboard: Sk
        }), ik && (0, Zk.jsxs)(Zk.Fragment, {
          children: [(0, Zk.jsx)(we, {
            wire: wk
          }), (0, Zk.jsx)(pe, {
            store: ek,
            protectionEndsAt: Ck.spawnProtectionEndsAt
          }), (0, Zk.jsx)(Je, {}), (0, Zk.jsx)(xe, {
            endsAt: Ck.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function pe(kk) {
      let {
        store: ek,
        protectionEndsAt: Ck
      } = kk;
      const {
        isTouchScreen: Xk
      } = (0, Ik.r)(["isTouchScreen"]), Sk = (0, tk.i)("aimingOverlay", "none"), Tk = (0, Zk.jsx)(Pe, {
        endsAt: Ck
      }), wk = (0, Zk.jsx)(de, {
        store: ek
      }), ik = (0, Zk.jsx)(Ye, {
        store: ek
      });
      if (!Xk) return (0, Zk.jsxs)(Ae.d, {
        place: "OverHotbar",
        children: [Tk, wk, ik]
      });
      const Gk = "sniper" === Sk;
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsxs)(Ae.d, {
          place: "AboveCrosshair",
          hidden: Gk,
          children: [Tk, ik]
        }), (0, Zk.jsx)(Ae.d, {
          place: "BelowCrosshair",
          hidden: Gk,
          children: wk
        })]
      })
    }
    var ne = Ck(66319),
      fe = Ck(447),
      Ze = Ck(1369),
      ae = Ck(2007),
      qe = Ck(66322),
      be = Ck(66314);

    function re(kk) {
      var ek;
      let {
        store: Ck,
        variation: Xk,
        state: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Qk.D)(), wk = (0, fk.e)(Ck, "death"), ik = (0, fk.e)(Ck, "leaderboard"), Gk = (0, Pk.q)(), Vk = (0, be.f)(wk, Sk.alive), [, Yk, dk, Kk, Jk, xk, yk, Uk, Rk] = null !== Vk && void 0 !== Vk ? Vk : [], lk = "player" === Yk && "" !== dk, pk = null === (ek = ik.find((kk => kk[0] === dk))) || void 0 === ek ? void 0 : ek[2];
      return (0, Zk.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": lk && pk ? Ak(pk, Xk) : void 0
        },
        children: [(0, Zk.jsx)(qe.b, {
          killerId: lk && null !== dk && void 0 !== dk ? dk : null,
          eyebrow: lk && Tk(`${ck}killedBy`),
          title: lk ? Gk(null !== Kk && void 0 !== Kk ? Kk : "") : Tk(Me(Yk)),
          detail: Jk && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, Zk.jsx)(Nk.d, {
                itemName: Jk,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, Zk.jsx)("span", {
              children: Jk
            }), xk && (0, Zk.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, Zk.jsx)(uk.c, {
                name: "crosshairs"
              }), " ", Tk(`${ck}headshot`)]
            })]
          }),
          state: Sk
        }), Vk && (0, Zk.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Zk.jsx)(Pk.f, {
            surface: "card",
            value: String(yk),
            label: Tk(`${ck}killsThisLife`)
          }), (0, Zk.jsx)(Pk.f, {
            surface: "card",
            icon: (0, Zk.jsx)(uk.c, {
              name: "crosshairs"
            }),
            value: String(Uk),
            label: Tk(`${ck}streakPoints`)
          }), (0, Zk.jsx)(Pk.f, {
            surface: "card",
            icon: (0, Zk.jsx)(uk.c, {
              name: "coins"
            }),
            value: `+${Rk}`,
            label: Tk(`${ck}goldEarned`),
            gold: !0
          })]
        }), (0, Zk.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Zk.jsx)(ae.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Ze.g.openPage(fe.q.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, Zk.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Tk(`${ck}changeLoadout`), (0, Zk.jsx)(ye.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Zk.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Sk.status
          })]
        })]
      })
    }

    function Me(kk) {
      switch (kk) {
        case "self":
          return `${ck}diedSelf`;
        case "void":
          return `${ck}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var je = Ck(2816);
    const Le = [1, 0, 2],
      ze = [`${ck}place1`, `${ck}place2`, `${ck}place3`],
      he = [`${ck}place1Short`, `${ck}place2Short`, `${ck}place3Short`],
      De = {
        streak: `${ck}reasonTimeUp_streak`,
        diamonds: `${ck}reasonTimeUp_diamonds`,
        kills: `${ck}reasonTimeUp_kills`
      },
      Ee = {
        streak: null,
        diamonds: `${ck}reasonTarget_diamonds`,
        kills: `${ck}reasonTarget_kills`
      };

    function se(kk) {
      let {
        store: ek
      } = kk;
      const Ck = (0, fk.e)(ek, "roundEnd"),
        Xk = (0, fk.e)(ek, "hud").wire,
        Sk = (0, je.i)("localPlayerAlive"),
        Tk = (0, Kk.g)(Ck.lobbyAt),
        wk = (0, Pk.m)();
      return "roundEnd" !== Ck.wire[0] || !Xk || !Sk || Tk <= 0 || wk ? null : (0, Zk.jsx)(Ie, {
        wire: Ck.wire,
        hud: Xk,
        lobbyAt: Ck.lobbyAt,
        secondsLeft: Tk
      }, Ck.lobbyAt)
    }
    const Ie = (0, Xk.memo)((function(kk) {
      let {
        wire: ek,
        hud: Ck,
        lobbyAt: Sk,
        secondsLeft: Tk
      } = kk;
      const {
        t: wk
      } = (0, Qk.D)(), [ik] = (0, Xk.useState)((() => Math.max(0, Sk - performance.now()))), Gk = (0, Pk.q)(), [, Vk, Yk, Kk, , Jk, xk, Ak, Rk, lk, , pk, fk, ak, qk, bk, rk, Mk] = ek, [, , jk, Lk, , zk, hk, Dk] = Ck, Ek = "tdm" === jk, sk = kk => kk === hk ? wk(`${ck}teamYours`, {
        team: wk(Uk[kk])
      }) : wk(Uk[kk]);
      return (0, Zk.jsxs)("div", {
        className: dk()("ShootingResults", "win" === Vk ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${Mk}ms`,
          "--lobbyElapsedMs": `${Math.max(0,Mk-ik)}ms`
        },
        children: [(0, Zk.jsx)(Pk.e, {
          children: te(wk, ek, Ek, Dk, Gk)
        }), (0, Zk.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Ek && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)("span", {
              className: "ShootingResultsTeam",
              children: sk("Red")
            }), (0, Zk.jsx)("b", {
              style: yk("Red", "tdm"),
              children: Ak
            }), (0, Zk.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Zk.jsx)("b", {
              style: yk("Blue", "tdm"),
              children: Rk
            }), (0, Zk.jsx)("span", {
              className: "ShootingResultsTeam",
              children: sk("Blue")
            })]
          }), !Ek && ("win" === Vk || "" !== Jk) && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Vk ? wk(`${ck}youWonWith`) : wk(`${ck}playerWonWith`, {
                name: Gk(Jk)
              })
            }), (0, Zk.jsx)("b", {
              style: yk(Kk, "ffa"),
              children: lk
            })]
          })]
        }), (0, Zk.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: We(wk, xk, Ek, nk(Lk), zk)
        }), pk.length > 0 && (0, Zk.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Le.filter((kk => kk < pk.length)).map((kk => (0, Zk.jsx)(He, {
            entry: pk[kk],
            place: kk,
            mvp: pk[kk][0] === fk,
            tdm: Ek
          }, kk)))
        }), !Dk && (0, Zk.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Zk.jsx)(Pk.f, {
            surface: "hud",
            value: String(ak),
            label: wk(`${ck}kills`)
          }), (0, Zk.jsx)(Pk.f, {
            surface: "hud",
            value: String(qk),
            label: wk(`${ck}deaths`)
          }), (0, Zk.jsx)(Pk.f, {
            surface: "hud",
            icon: (0, Zk.jsx)(uk.c, {
              name: "crosshairs"
            }),
            value: String(bk),
            label: wk(`${ck}bestStreak`)
          }), (0, Zk.jsx)(Pk.f, {
            surface: "hud",
            icon: (0, Zk.jsx)(uk.c, {
              name: "coins"
            }),
            value: `+${rk}`,
            label: wk(`${ck}goldEarned`),
            gold: !0
          })]
        }), (0, Zk.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Zk.jsx)("span", {
            children: wk(`${ck}backToLobby`, {
              seconds: String(Tk)
            })
          }), (0, Zk.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Zk.jsx)("i", {})
          })]
        })]
      })
    }));

    function te(kk, ek, Ck, Xk, Sk) {
      const [, Tk, wk, ik, , Gk] = ek;
      return Xk && Ck ? kk(`${ck}teamWins`, {
        team: lk(ik) ? kk(Uk[ik]) : ik
      }) : Xk ? "" === Gk ? kk(`${ck}matchOver`) : kk(`${ck}playerWins`, {
        name: Sk(Gk)
      }) : "win" === Tk ? kk(`${ck}victory`) : Ck || 0 === wk ? kk(`${ck}defeat`) : wk <= ze.length ? kk(ze[wk - 1]) : kk(`${ck}placeNth`, {
        place: String(wk)
      })
    }

    function We(kk, ek, Ck, Xk, Sk) {
      switch (ek) {
        case "timeUp":
          return kk(De[Xk]);
        case "target": {
          const ek = Ee[Xk];
          return ek && Sk > 0 ? kk(ek, {
            target: String(Sk)
          }) : kk(`${ck}reasonTarget`)
        }
        case "lastTeam":
          return kk(Ck ? `${ck}reasonLastTeam` : `${ck}reasonLastPlayer`)
      }
    }

    function He(kk) {
      let {
        entry: ek,
        place: Ck,
        mvp: Xk,
        tdm: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Qk.D)(), wk = (0, Pk.q)(), [ik, Gk, Vk, Yk, Kk] = ek, Jk = (0, Pk.j)();
      return (0, Zk.jsxs)(Bk.e, {
        level: 3,
        surface: "page",
        className: dk()("ShootingPodiumCard", `Place${Ck+1}`, {
          Mvp: Xk,
          Mine: ik === Jk,
          Team: Sk
        }),
        style: Sk ? yk(Vk, "tdm") : void 0,
        children: [Xk && (0, Zk.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Zk.jsx)(uk.c, {
            name: "crown"
          })
        }), (0, Zk.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Zk.jsx)(Pk.b, {
            playerId: ik
          })
        }), (0, Zk.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Tk(he[Ck]), Xk && ` \xb7 ${Tk(`${ck}mvp`)}`]
        }), (0, Zk.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: wk(Gk)
        }), (0, Zk.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Tk(`${ck}podiumStats`, {
            kills: String(Yk),
            score: String(Kk)
          })
        })]
      })
    }

    function ve(kk) {
      var ek, Ck;
      let {
        store: Sk,
        variation: Tk
      } = kk;
      const ik = "lobby" !== (null !== (ek = null === (Ck = (0, fk.e)(Sk, "hud").wire) || void 0 === Ck ? void 0 : Ck[1]) && void 0 !== ek ? ek : "lobby");
      return (0, ne.b)(ik), (0, Xk.useEffect)((() => (0, wk.L)((kk => (0, Zk.jsx)(re, {
        store: Sk,
        variation: Tk,
        state: kk
      })))), [Sk, Tk]), (0, Zk.jsx)(se, {
        store: Sk
      })
    }

    function me(kk) {
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsx)(le, {
          ...kk
        }), (0, Zk.jsx)(ve, {
          ...kk
        }), (0, Zk.jsx)(Ek, {
          ...kk
        }), (0, Zk.jsx)(vk, {
          ...kk
        })]
      })
    }
    const Oe = "CubeWarfareUi",
      ge = "CubeWarfareFfa",
      Ne = function(kk, ek, Ck, Tk) {
        let {
          localPlayerId: Yk
        } = Tk;
        const dk = new Lk,
          uk = "tdm" === Ck ? "tdm" : "ffa";
        let Kk = null,
          Qk = null,
          Jk = null;
        return {
          onCreate: kk => {
            document.body.classList.add(Oe), document.body.classList.toggle(ge, "ffa" === uk), Qk = new Gk.d(kk, Yk), Jk = (0, Vk.i)(kk), Kk = (0, wk.P)((0, Xk.createElement)(Xk.Fragment, null, (0, Xk.createElement)(ik.c, {
              controller: Qk
            }), (0, Xk.createElement)(me, {
              store: dk,
              votes: Jk,
              variation: uk
            })), {
              content: (0, Xk.createElement)(bk, {
                store: dk,
                variation: uk
              })
            })
          },
          onClose: () => {
            var kk, ek, Ck;
            document.body.classList.remove(Oe, ge), null === (kk = Kk) || void 0 === kk || kk(), Kk = null, null === (ek = Qk) || void 0 === ek || ek.dispose(), Qk = null, null === (Ck = Jk) || void 0 === Ck || Ck.dispose(), Jk = null
          },
          onAfterRender: (kk, ek) => {
            var Ck;
            null === (Ck = Qk) || void 0 === Ck || Ck.frame(ek.cameraHeading)
          },
          onReceivedMessageFromServer: (kk, ek) => {
            if (dk.Rd(kk, ek), kk === Sk) {
              var Ck;
              const kk = dk.get("lobby").wire;
              null === (Ck = Jk) || void 0 === Ck || Ck.onCards("lobby" === kk[0] ? kk[9] : [])
            }
          }
        }
      }
  },
  66610: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk
    });
    var Xk = Ck(62),
      Sk = Ck(1402);
    const Tk = (0, Xk.memo)((function(kk) {
      let {
        controller: ek
      } = kk;
      return (0, Sk.jsxs)("div", {
        className: "DamageFeedback",
        ref: ek.bindElement,
        children: [(0, Sk.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Sk.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Sk.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66602: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk
    });
    var Xk = Ck(4769),
      Sk = Ck(26);
    const Tk = "DamageFeedbackArcsShown",
      wk = "DamageFeedbackLowShown",
      ik = .45,
      Gk = .2;
    class Vk {
      constructor(kk, ek) {
        let {
          arcs: Ck = !0,
          edgeGlow: Xk = !0,
          lowHealthShade: Tk = !0,
          enabled: wk = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = kk, this.localPlayerId = ek, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.zT = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = kk => {
          var ek, Ck;
          this.clearHits(), this.root = kk, this.lowLayer = null !== (ek = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackLow")) && void 0 !== ek ? ek : null, this.arcLayer = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackArcs")) && void 0 !== Ck ? Ck : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Ck,
          edgeGlow: Xk,
          lowHealthShade: Tk
        }, this.enabled = wk, this.token = Sk.k.subscribe("damagedByOtherPlayer", (kk => {
          let {
            direction: ek,
            MT: Ck
          } = kk;
          this.onHurt(ek, Ck)
        })), this.syncHealth(), this.showBodyClasses()
      }
      HZ(kk) {
        kk !== this.enabled && (this.enabled = kk, this.showBodyClasses(), kk || this.clearHits(), this.showRoot())
      }
      frame(kk) {
        this.syncHealth(), this.cameraHeading = kk;
        for (const ek of this.arcs) this.drawArcAngle(ek)
      }
      dispose() {
        Sk.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Tk, wk)
      }
      showBodyClasses() {
        document.body.classList.toggle(Tk, this.enabled && this.parts.arcs), document.body.classList.toggle(wk, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var kk;
        const ek = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Ck = null !== (kk = null === ek || void 0 === ek ? void 0 : ek.watchingId) && void 0 !== kk ? kk : null;
        Ck !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Ck);
        const Sk = (0, Xk.i)(ek, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Tk = (0, Xk.i)(ek, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          wk = (0, Xk.i)(ek, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Sk, this.readHealth) && Object.is(Tk, this.readShield) && Object.is(wk, this.readMaxHealth)) return;
        if (this.readHealth = Sk, this.readShield = Tk, this.readMaxHealth = wk, null === Sk || void 0 === Sk || !wk) return this.lastHealthPool = null, this.maxHealth = null, this.zT = 1, this.dead = !1, void this.drawLow();
        const ik = Sk + (null !== Tk && void 0 !== Tk ? Tk : 0);
        if (null !== this.lastHealthPool && ik < this.lastHealthPool) {
          const kk = performance.now(),
            ek = (this.lastHealthPool - ik) / wk;
          this.lastDrop = kk - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ek,
            at: this.lastDrop.at
          } : {
            frac: ek,
            at: kk
          }
        }
        this.dead = Sk <= 0, this.dead && this.clearHits(), this.lastHealthPool = ik, this.maxHealth = wk, this.zT = Sk > 0 ? Sk / wk : 1, this.drawLow()
      }
      onHurt(kk, ek) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Ck = Math.min(1, this.takeDamageFrac(ek) / .3);
        null !== kk && this.parts.arcs && this.showArc(kk, Ck), this.parts.edgeGlow && this.flashEdge(null === kk ? null : kk - this.cameraHeading, .4 + .6 * Ck)
      }
      takeDamageFrac(kk) {
        if (void 0 !== kk && this.maxHealth) return kk / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ek
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ek
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const kk = dk((ik - this.zT) / .25),
          ek = dk((Gk - this.zT) / .15000000000000002),
          Ck = this.zT < ik;
        this.lowLayer.classList.toggle("Active", Ck), this.lowLayer.classList.toggle("Critical", this.zT < Gk), this.lowLayer.style.opacity = String(Ck ? .55 + .3 * kk + .15 * ek : 0)
      }
      showArc(kk, ek) {
        var Ck, Xk;
        if (!this.arcLayer) return;
        let Sk = this.arcs.find((ek => Yk(ek.direction, kk) < .6));
        if (!Sk) {
          const ek = document.createElement("div");
          ek.className = "DamageFeedbackArc", ek.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ek), Sk = {
            element: ek,
            direction: kk,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Sk)
        }
        Sk.direction = kk, this.drawArcAngle(Sk);
        const Tk = Sk.fade ? Number(getComputedStyle(Sk.element).opacity) : 0;
        null === (Ck = Sk.fade) || void 0 === Ck || Ck.cancel(), null === (Xk = Sk.pop) || void 0 === Xk || Xk.cancel(), Sk.element.style.opacity = "1";
        const wk = Sk.element.animate([{
          opacity: Tk
        }, {
          opacity: 1
        }], 144);
        Sk.fade = wk, Sk.pop = Sk.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ek
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const ik = Sk;
        wk.onfinish = () => {
          if (ik.fade !== wk) return;
          const kk = ik.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          kk.startTime = wk.startTime, ik.fade = kk, kk.onfinish = () => {
            ik.fade === kk && (ik.element.remove(), uk(this.arcs, ik))
          }
        }
      }
      drawArcAngle(kk) {
        const ek = kk.direction - this.cameraHeading;
        (null === kk.drawnAngle || Math.abs(ek - kk.drawnAngle) > .005) && (kk.drawnAngle = ek, kk.element.style.rotate = `${ek}rad`)
      }
      flashEdge(kk, ek) {
        var Ck, Xk, Sk;
        if (!this.root) return;
        let Tk = this.flashes.find((ek => null === ek.angle || null === kk ? ek.angle === kk : Yk(ek.angle, kk) < .5));
        if (!Tk) {
          const ek = document.createElement("div");
          ek.className = "DamageFeedbackFlash";
          const Ck = ek.appendChild(document.createElement("div"));
          Ck.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ek, this.arcLayer), Tk = {
            element: ek,
            glow: Ck,
            angle: kk,
            level: 0,
            animation: null
          }, this.flashes.push(Tk)
        }
        const wk = null === (Ck = Tk.animation) || void 0 === Ck || null === (Xk = Ck.effect) || void 0 === Xk ? void 0 : Xk.getComputedTiming().progress,
          ik = null === wk || void 0 === wk ? 0 : Tk.level * (1 - wk);
        Tk.level = Math.min(1, Math.max(ek, ik + .6 * ek)), Tk.angle = kk;
        const {
          x: Gk,
          y: Vk,
          rx: dk,
          ry: Kk
        } = function(kk, ek) {
          const Ck = window.innerWidth,
            Xk = window.innerHeight;
          if (null === kk) return {
            x: Ck / 2,
            y: Xk / 2,
            rx: 0,
            ry: 0
          };
          const Sk = Math.sin(kk),
            Tk = -Math.cos(kk),
            wk = Ck / 2 / Math.max(1e-6, Math.abs(Sk)),
            ik = Xk / 2 / Math.max(1e-6, Math.abs(Tk)),
            Gk = Math.min(wk, ik),
            Vk = Math.round(Ck / 2 + Sk * Gk),
            Yk = Math.round(Xk / 2 + Tk * Gk),
            dk = Xk / 100 * (.85 + .25 * ek),
            uk = wk <= ik,
            Kk = Math.round((uk ? 30 : 74) * dk),
            Qk = Math.round((uk ? 58 : 26) * dk);
          return {
            x: Vk,
            y: Yk,
            rx: Kk,
            ry: Qk
          }
        }(kk, Tk.level), {
          style: Qk
        } = Tk.glow;
        Tk.glow.classList.toggle("Everywhere", null === kk), Qk.setProperty("--glowX", `${Gk}px`), Qk.setProperty("--glowY", `${Vk}px`), Qk.setProperty("--glowRx", `${dk}px`), Qk.setProperty("--glowRy", `${Kk}px`), Tk.element.style.transformOrigin = `${Gk}px ${Vk}px`, null === (Sk = Tk.animation) || void 0 === Sk || Sk.cancel();
        const Jk = Tk.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Tk.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Tk.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Tk.level
        });
        Tk.animation = Jk;
        const Pk = Tk;
        Jk.onfinish = () => {
          Pk.animation === Jk && (Pk.element.remove(), uk(this.flashes, Pk))
        }
      }
      clearHits() {
        for (const Xk of this.arcs) {
          var kk, ek;
          null === (kk = Xk.fade) || void 0 === kk || kk.cancel(), Xk.fade = null, null === (ek = Xk.pop) || void 0 === ek || ek.cancel(), Xk.element.remove()
        }
        this.arcs.length = 0;
        for (const Xk of this.flashes) {
          var Ck;
          null === (Ck = Xk.animation) || void 0 === Ck || Ck.cancel(), Xk.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Yk(kk, ek) {
      return Math.abs(Math.atan2(Math.sin(kk - ek), Math.cos(kk - ek)))
    }

    function dk(kk) {
      return Math.max(0, Math.min(1, kk))
    }

    function uk(kk, ek) {
      const Ck = kk.indexOf(ek); - 1 !== Ck && kk.splice(Ck, 1)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);