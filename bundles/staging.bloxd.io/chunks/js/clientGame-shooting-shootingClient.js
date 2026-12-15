export const id = 32;
export const ids = [32];
export const modules = {
  7374: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1674),
      nO = EO(1772),
      dO = EO(4856),
      BO = EO(741),
      HO = EO(4804),
      QO = EO(6079),
      hO = EO(1265);

    function VO(OO) {
      let {
        game: yO
      } = OO;
      const EO = (0, BO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kO = (0, HO.g)(yO, EO),
        VO = (0, dO.f)(kO),
        tO = void 0 !== VO.blurhash;
      return (0, hO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [VO.isLoading && !tO && (0, hO.jsx)(nO.d, {
          loaderType: "Secondary"
        }), !VO.failed && (null !== VO.src || tO) && (0, hO.jsx)("div", {
          className: LO()("SchematicImage", QO.h, {
            SchematicImageFadeIn: VO.fadeIn && !tO
          }),
          style: (0, QO.e)(VO),
          children: (0, hO.jsx)(QO.b, {
            image: VO
          })
        }), VO.failed && (0, hO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hO.jsx)(zO.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  65800: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => Cy
    });
    var kO = EO(58);
    const LO = "shootingLobby",
      zO = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var nO = EO(4114),
      dO = EO(65544),
      BO = EO(65538),
      HO = EO(65196),
      QO = EO(1230),
      hO = EO.n(QO),
      VO = EO(1674),
      tO = EO(41397),
      gO = EO(1358),
      wO = EO(65209),
      bO = EO(65211),
      DO = EO(404);
    const UO = "shootingOverlays:";

    function RO(OO, yO) {
      var EO;
      return "tdm" === yO && fO(OO) ? zO[OO] : null !== (EO = (0, DO.eb)(OO)) && void 0 !== EO ? EO : "#ffffff"
    }

    function KO(OO, yO) {
      return {
        "--team": RO(OO, yO)
      }
    }
    const cO = {
        Red: `${UO}teamRed`,
        Blue: `${UO}teamBlue`
      },
      FO = {
        diamonds: `${UO}mutation_diamonds`,
        explosives: `${UO}mutation_explosives`,
        gungame: `${UO}mutation_gungame`
      };

    function fO(OO) {
      return Object.hasOwn(zO, OO)
    }
    const GO = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function ZO(OO) {
      return GO[OO]
    }
    var vO = EO(65219),
      JO = EO(1265);
    const pO = ["Red", "Blue"],
      mO = {
        streak: `${UO}scoreIs_streak`,
        diamonds: `${UO}scoreIs_diamonds`,
        kills: `${UO}scoreIs_kills`
      };

    function jO(OO) {
      var yO;
      let {
        store: EO,
        variation: kO
      } = OO;
      const {
        t: LO
      } = (0, gO.B)(), zO = (0, vO.h)(EO, "leaderboard"), nO = (0, vO.h)(EO, "hud"), [, dO = "lobby", , BO = "normal", , , HO = "", , , QO = null] = null !== (yO = nO.wire) && void 0 !== yO ? yO : [], DO = (0, tO.j)("match" === dO ? nO.endsAt : 0), RO = (0, bO.j)(), KO = "tdm" === kO, fO = "normal" === BO ? null : FO[BO], GO = "Blue" === HO ? [...pO].reverse() : pO, jO = OO => "tdm" !== (null === QO || void 0 === QO ? void 0 : QO[0]) ? 0 : "Red" === OO ? QO[1] : QO[2];
      return (0, JO.jsxs)(wO.j, {
        titleId: "shootingBoardTitle",
        title: LO(KO ? `${UO}teamDeathmatch` : `${UO}freeForAll`),
        className: hO()({
          ShootingBoardFfa: !KO
        }),
        meta: (0, JO.jsxs)(JO.Fragment, {
          children: [fO && (0, JO.jsx)("span", {
            children: LO(fO)
          }), "match" === dO && (0, JO.jsxs)("span", {
            children: [(0, JO.jsx)(VO.c, {
              name: "stopwatch"
            }), " ", (0, tO.e)(DO)]
          })]
        }),
        footer: (0, JO.jsxs)(JO.Fragment, {
          children: [(0, JO.jsx)("span", {
            children: LO(mO[ZO(BO)])
          }), (0, JO.jsx)("span", {
            children: LO(`${UO}kdLegend`)
          })]
        }),
        children: [KO && GO.map((OO => (0, JO.jsx)(sO, {
          title: LO(cO[OO]),
          team: {
            id: OO,
            score: jO(OO),
            mine: OO === HO
          },
          rows: zO.filter((yO => yO[2] === OO)),
          localId: RO
        }, OO))), !KO && (0, JO.jsx)(sO, {
          title: LO(`${UO}players`),
          team: null,
          rows: zO,
          localId: RO
        })]
      })
    }

    function sO(OO) {
      let {
        title: yO,
        team: EO,
        rows: kO,
        localId: LO
      } = OO;
      const {
        t: zO
      } = (0, gO.B)(), nO = (0, bO.m)(), dO = [{
        key: "name",
        header: (0, JO.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, JO.jsxs)("span", {
            children: [yO, (null === EO || void 0 === EO ? void 0 : EO.mine) && (0, JO.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", zO(`${UO}you`)]
            })]
          }), EO && (0, JO.jsx)("b", {
            children: EO.score
          })]
        })
      }, {
        key: "kills",
        header: (0, JO.jsx)("abbr", {
          title: zO(`${UO}kills`),
          children: zO(`${UO}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, JO.jsx)("abbr", {
          title: zO(`${UO}deaths`),
          children: zO(`${UO}deathsShort`)
        })
      }, {
        key: "score",
        header: zO(`${UO}score`)
      }];
      return (0, JO.jsx)(wO.f, {
        columns: dO,
        teamStyle: EO ? KO(EO.id, "tdm") : void 0,
        rows: kO,
        getRowKey: OO => OO[0],
        renderRow: (OO, yO) => {
          const [kO, zO, dO, BO, HO, QO, VO] = OO, tO = yO + 1;
          return (0, JO.jsx)(wO.c, {
            playerId: kO,
            name: nO(zO),
            mine: kO === LO,
            dead: !VO,
            style: EO ? void 0 : KO(dO, "ffa"),
            lead: !EO && (0, JO.jsx)("span", {
              className: hO()("ShootingBoardPlace", `Place${tO}`),
              children: tO
            }),
            values: [BO, HO, QO]
          })
        }
      })
    }
    var oO = EO(65224);

    function iO(OO) {
      return `shooting:${OO}`
    }
    class lO extends vO.d {
      constructor() {
        super(iO, {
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
      Th(OO, yO) {
        switch (OO) {
          case "shootingHud":
            return this.receiveHud(yO), !0;
          case LO: {
            const OO = yO;
            return this.set("lobby", {
              wire: OO,
              startsAt: "lobby" === OO[0] ? (0, oO.d)(OO[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const OO = yO;
            return this.set("roundEnd", {
              wire: OO,
              lobbyAt: "roundEnd" === OO[0] ? performance.now() + OO[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", yO), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(yO)]), !0;
          case "shootingEvent":
            return this.receiveEvent(yO), !0;
          default:
            return !1
        }
      }
      receiveHud(OO) {
        var yO;
        const EO = this.get("hud"),
          kO = (null === (yO = EO.wire) || void 0 === yO ? void 0 : yO[1]) === OO[1];
        EO.wire && !kO && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: OO,
          endsAt: (0, oO.d)(OO[4], kO ? EO.endsAt : 0),
          spawnProtectionEndsAt: 0 === OO[13] ? 0 : (0, oO.d)(OO[13], EO.spawnProtectionEndsAt)
        })
      }
      receiveEvent(OO) {
        switch (OO[0]) {
          case "kill":
            this.set("kill", this.entry(OO));
            break;
          case "tier":
            this.set("tier", this.entry(OO));
            break;
          case "death":
            this.set("death", this.entry(OO))
        }
      }
    }
    var TO = EO(65227),
      uO = EO(65234),
      qO = EO(65242);

    function xO(OO) {
      var yO;
      let {
        store: EO,
        votes: kO,
        variation: LO
      } = OO;
      const {
        t: zO
      } = (0, gO.B)(), nO = (0, vO.h)(EO, "lobby");
      if ("lobby" !== nO.wire[0]) return null;
      const dO = nO.wire;
      return (0, JO.jsx)(TO.b, {
        status: (0, JO.jsx)(NO, {
          wire: dO,
          startsAt: nO.startsAt,
          variation: LO
        }),
        cards: dO[9].length > 0 && (0, JO.jsx)(qO.e, {
          maps: dO[9],
          myVoteWeight: null !== (yO = dO[10]) && void 0 !== yO ? yO : 1,
          mapAdd: dO[11],
          votes: kO,
          imageDir: "shooting",
          mutationLabel: OO => "normal" === OO ? null : zO(FO[OO])
        })
      })
    }
    const NO = (0, kO.memo)((function(OO) {
      let {
        wire: yO,
        startsAt: EO,
        variation: kO
      } = OO;
      const {
        t: LO
      } = (0, gO.B)(), [, zO, , nO, dO, BO, HO, QO, hO] = yO;
      return (0, JO.jsxs)(uO.j, {
        waiting: "waiting" === zO,
        startsAt: EO,
        children: ["tdm" === kO && (0, JO.jsxs)(JO.Fragment, {
          children: [(0, JO.jsx)(uO.d, {
            label: LO(cO.Blue),
            count: HO,
            cap: QO,
            mine: "Blue" === hO,
            style: KO("Blue", "tdm")
          }), (0, JO.jsx)(uO.l, {
            onPad: "" !== hO
          }), (0, JO.jsx)(uO.d, {
            label: LO(cO.Red),
            count: BO,
            cap: QO,
            mine: "Red" === hO,
            style: KO("Red", "tdm")
          })]
        }), "ffa" === kO && (0, JO.jsx)(uO.h, {
          count: nO,
          max: dO
        })]
      })
    }));
    var IO = EO(21),
      YO = EO(1759),
      XO = EO(41170),
      aO = EO(38415),
      CO = EO(2574),
      PO = EO(65247);
    const rO = (0, kO.memo)((function(OO) {
      let {
        wire: yO,
        endsAt: EO,
        leaderboard: LO
      } = OO;
      const {
        t: zO
      } = (0, gO.B)(), {
        isTouchScreen: nO
      } = (0, IO.r)(["isTouchScreen"]), [dO, BO] = (0, kO.useState)(null), [HO, QO] = (0, kO.useState)(null), {
        top: hO
      } = (0, aO.F)(HO, dO, nO);
      (0, PO.c)(dO, hO);
      const [, , VO, tO, , wO, bO, DO, UO, RO, KO] = yO, cO = wO > 0 ? zO("cubeWarfareHud:firstTo", {
        target: wO
      }) : zO("cubeWarfareHud:timeLeft");
      return (0, JO.jsxs)("div", {
        ref: BO,
        className: "CubeWarfareScoreBarContainer",
        style: null === hO ? void 0 : {
          top: hO
        },
        children: [(0, JO.jsxs)("div", {
          ref: QO,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === RO[0] && (0, JO.jsx)(AO, {
            myTeam: bO,
            redScore: RO[1],
            blueScore: RO[2],
            leaderboard: LO,
            target: "diamonds" === tO ? wO : 0,
            clock: (0, JO.jsx)(WO, {
              endsAt: EO,
              label: cO
            })
          }), "ffa" === RO[0] && (0, JO.jsx)(eO, {
            myTeam: bO,
            myScore: UO,
            myRank: RO[1],
            playerCount: RO[2],
            leader: RO[3],
            second: RO[4],
            spectating: DO,
            target: wO,
            clock: (0, JO.jsx)(WO, {
              endsAt: EO,
              label: cO
            })
          })]
        }), null !== KO && (0, JO.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, JO.jsx)("span", {
            children: zO("cubeWarfareHud:gungameKills", {
              kills: KO[0],
              target: wO
            })
          }), "" !== KO[2] && (0, JO.jsxs)(JO.Fragment, {
            children: [(0, JO.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, JO.jsx)("span", {
              children: zO("cubeWarfareHud:nextWeapon")
            }), (0, JO.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, JO.jsx)(CO.c, {
                itemName: KO[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === KO && "diamonds" === tO && (0, JO.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, JO.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, JO.jsx)(CO.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, JO.jsx)("span", {
            children: zO("cubeWarfareHud:collectDiamonds")
          })]
        }), null === KO && "diamonds" !== tO && "tdm" === VO && !DO && (0, JO.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, JO.jsx)("span", {
            children: zO("cubeWarfareHud:yourScore")
          }), (0, JO.jsx)("b", {
            children: UO
          })]
        })]
      })
    }));

    function WO(OO) {
      let {
        endsAt: yO,
        label: EO
      } = OO;
      const kO = (0, tO.j)(yO);
      return (0, JO.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, JO.jsx)("div", {
          className: hO()("CubeWarfareClockTime", {
            Urgent: kO < 60
          }),
          children: (0, tO.e)(kO)
        }), (0, JO.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: EO
        })]
      })
    }

    function AO(OO) {
      const {
        t: yO
      } = (0, gO.B)(), EO = yO => OO.leaderboard.filter((OO => OO[2] === yO)), kO = {
        team: "Red",
        name: yO(cO.Red),
        score: OO.redScore,
        members: EO("Red")
      }, LO = {
        team: "Blue",
        name: yO(cO.Blue),
        score: OO.blueScore,
        members: EO("Blue")
      }, [zO, nO] = "Blue" === OO.myTeam ? [LO, kO] : [kO, LO], dO = (EO, kO) => (0, JO.jsxs)("div", {
        className: hO()("CubeWarfareSide", kO, `Team-${EO.team}`, {
          Mine: EO.team === OO.myTeam
        }),
        style: KO(EO.team, "tdm"),
        children: [EO.team === OO.myTeam && (0, JO.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: yO("shootingOverlays:you")
        }), (0, JO.jsx)("div", {
          className: "CubeWarfareHeads",
          children: EO.members.map((OO => {
            let [yO, , , , , , EO] = OO;
            return (0, JO.jsx)("span", {
              className: hO()("CubeWarfareHead", {
                Dead: !EO
              }),
              children: (0, JO.jsx)(bO.c, {
                playerId: yO
              })
            }, yO)
          }))
        }), (0, JO.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, JO.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, JO.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: EO.name
            })
          }), (0, JO.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: EO.score
          })]
        }), (0, JO.jsx)(SO, {
          score: EO.score,
          target: OO.target
        })]
      });
      return (0, JO.jsxs)(JO.Fragment, {
        children: [dO(zO, "Left"), OO.clock, dO(nO, "Right")]
      })
    }

    function eO(OO) {
      var yO;
      const {
        t: EO
      } = (0, gO.B)(), kO = (0, bO.m)(), LO = null !== (yO = OO.second) && void 0 !== yO ? yO : OO.spectating || OO.playerCount > 1 ? OO.leader : null;
      return (0, JO.jsxs)(JO.Fragment, {
        children: [!OO.spectating && (0, JO.jsxs)("div", {
          className: hO()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, DO.eb)(OO.myTeam)
          },
          children: [(0, JO.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: EO("shootingOverlays:you")
          }), (0, JO.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, JO.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, JO.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: EO("cubeWarfareHud:rank", {
                  rank: OO.myRank
                })
              })
            }), (0, JO.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: OO.myScore
            })]
          }), (0, JO.jsx)(SO, {
            score: OO.myScore,
            target: OO.target
          })]
        }), OO.clock, null !== LO && (0, JO.jsxs)("div", {
          className: hO()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, JO.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, JO.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, JO.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== OO.second ? EO("cubeWarfareHud:second") : EO("cubeWarfareHud:leader")
              }), (0, JO.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: kO(LO[1])
              })]
            }), (0, JO.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: LO[2]
            })]
          }), (0, JO.jsx)(SO, {
            score: LO[2],
            target: OO.target
          })]
        })]
      })
    }

    function SO(OO) {
      let {
        score: yO,
        target: EO
      } = OO;
      return (0, JO.jsx)("div", {
        className: hO()("CubeWarfareStrip", {
          Progress: EO > 0
        }),
        children: EO > 0 && (0, JO.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,yO/EO)})`
          }
        })
      })
    }
    var MO = EO(41363),
      Oy = EO(1431);
    const yy = (0, kO.memo)((function(OO) {
      let {
        wire: yO
      } = OO;
      const {
        isTouchScreen: EO
      } = (0, IO.r)(["isTouchScreen"]);
      return EO ? (0, JO.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, JO.jsx)(Ey, {
          wire: yO,
          touch: !0
        })
      }) : (0, JO.jsx)(MO.d, {
        placement: "bottomLeft",
        children: (0, JO.jsx)(Ey, {
          wire: yO
        })
      })
    }));

    function Ey(OO) {
      let {
        wire: yO,
        touch: EO = !1
      } = OO;
      const {
        t: kO
      } = (0, gO.B)(), LO = yO[11], zO = yO[12], nO = zO.findIndex((OO => {
        let [, yO] = OO;
        return LO < yO
      }));
      return (0, JO.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, JO.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, JO.jsx)(VO.c, {
            name: "crosshairs"
          }), LO]
        }), zO.map(((OO, yO) => {
          let [dO, BO, HO, QO, tO] = OO;
          const gO = LO >= BO,
            wO = 0 === yO ? 0 : zO[yO - 1][1],
            bO = gO ? 1 : yO === nO ? Math.max(0, (LO - wO) / (BO - wO)) : 0;
          return (0, JO.jsxs)("div", {
            className: hO()("CubeWarfarePerk", {
              Active: tO,
              Reached: gO,
              Next: yO === nO
            }),
            children: [(0, JO.jsxs)(Oy.b, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!gO && (0, JO.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${bO})`
                }
              }), (0, JO.jsx)(VO.c, {
                name: QO || "lock"
              })]
            }), (0, JO.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, JO.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: HO || kO("cubeWarfareHud:tier", {
                  tier: dO
                })
              }), (0, JO.jsxs)("small", {
                children: [gO && kO(tO ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !gO && !EO && kO("cubeWarfareHud:toGo", {
                  count: BO - LO
                }), !gO && EO && (0, JO.jsxs)(JO.Fragment, {
                  children: [(0, JO.jsx)(VO.c, {
                    name: "crosshairs"
                  }), " ", BO]
                })]
              })]
            })]
          }, dO)
        }))]
      })
    }
    var ky = EO(65259);
    const Ly = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function zy(OO) {
      let {
        store: yO
      } = OO;
      const EO = Hy((0, vO.h)(yO, "kill"), 2500),
        kO = (0, bO.m)();
      return EO ? (0, JO.jsx)(dy, {
        victimName: kO(EO.wire[2]),
        headshot: EO.wire[4],
        killsThisLife: EO.wire[5],
        gold: EO.wire[6]
      }, EO.seq) : null
    }

    function ny(OO) {
      let {
        store: yO
      } = OO;
      const EO = Hy((0, vO.h)(yO, "tier"), 3500);
      return EO ? (0, JO.jsx)(By, {
        tier: EO.wire[1],
        perk: EO.wire[2],
        icon: EO.wire[3]
      }, EO.seq) : null
    }

    function dy(OO) {
      let {
        victimName: yO,
        headshot: EO,
        killsThisLife: kO,
        gold: LO
      } = OO;
      const {
        t: zO
      } = (0, gO.B)(), nO = Ly[Math.min(kO, Ly.length - 1)];
      return (0, JO.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [nO && (0, JO.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: zO(nO)
        }), (0, JO.jsxs)(Oy.b, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, JO.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: zO("cubeWarfareHud:eliminated")
          }), (0, JO.jsx)("span", {
            className: "CubeWarfareKillName",
            children: yO
          })]
        }), (0, JO.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [LO > 0 && (0, JO.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${LO}`, (0, JO.jsx)(VO.c, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), EO && (0, JO.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, JO.jsx)(VO.c, {
              name: "crosshairs"
            }), zO("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function By(OO) {
      let {
        tier: yO,
        perk: EO,
        icon: kO
      } = OO;
      const {
        t: LO
      } = (0, gO.B)();
      return (0, JO.jsxs)(Oy.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, JO.jsx)(Oy.b, {
          level: 2,
          className: "CubeWarfareTierIcon",
          children: (0, JO.jsx)(VO.c, {
            name: kO || "crosshairs"
          })
        }), (0, JO.jsxs)("div", {
          children: [(0, JO.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: LO("cubeWarfareHud:tierReached", {
              tier: yO
            })
          }), (0, JO.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: EO ? LO("cubeWarfareHud:perkActive", {
              perk: EO
            }) : LO("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Hy(OO, yO) {
      return (0, ky.c)(OO ? OO.at + yO : 0), OO && performance.now() - OO.at < yO ? OO : null
    }
    var Qy = EO(4082);

    function hy() {
      var OO, yO;
      const EO = null === (OO = (0, Qy.k)("currencyAmounts")) || void 0 === OO || null === (yO = OO.gold) || void 0 === yO ? void 0 : yO.amount,
        [LO, zO] = (0, kO.useState)(0),
        nO = (0, kO.useRef)(EO);
      return (0, kO.useEffect)((() => {
        void 0 !== EO && void 0 !== nO.current && EO > nO.current && zO((OO => OO + 1)), nO.current = EO
      }), [EO]), void 0 === EO ? null : (0, JO.jsx)(MO.d, {
        placement: "statBars",
        children: (0, JO.jsxs)(Oy.b, {
          level: 3,
          surface: "hud",
          className: hO()("CubeWarfareWallet SmallTextBold", {
            Bump: LO > 0
          }),
          children: [(0, JO.jsx)(VO.c, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), EO]
        }, LO)
      })
    }

    function Vy(OO) {
      let {
        endsAt: yO
      } = OO;
      return 0 === yO ? null : (0, JO.jsx)(gy, {
        endsAt: yO
      }, yO)
    }

    function ty(OO) {
      let {
        endsAt: yO
      } = OO;
      return (0, ky.c)(yO), yO <= performance.now() ? null : (0, JO.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function gy(OO) {
      let {
        endsAt: yO
      } = OO;
      const {
        t: EO
      } = (0, gO.B)(), [LO] = (0, kO.useState)((() => Math.max(0, yO - performance.now())));
      return (0, ky.c)(yO), yO <= performance.now() ? null : (0, JO.jsxs)(Oy.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, JO.jsx)(VO.c, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, JO.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [EO("cubeWarfareHud:spawnProtected"), (0, JO.jsx)("small", {
            children: EO("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, JO.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${LO}ms`
          }
        })]
      })
    }
    var wy = EO(65251),
      by = EO(2400);
    const Dy = OO => {
      var yO;
      const EO = null === (yO = OO.attributes.customAttributes) || void 0 === yO ? void 0 : yO.shotsLeft;
      return "number" === typeof EO && OO.clipSize ? (0, JO.jsx)(Uy, {
        item: OO,
        shotsLeft: EO,
        clipSize: OO.clipSize
      }) : null
    };

    function Uy(OO) {
      let {
        item: yO,
        shotsLeft: EO,
        clipSize: LO
      } = OO;
      const {
        t: zO
      } = (0, gO.B)(), nO = function(OO, yO, EO) {
        const [LO, zO] = (0, kO.useState)(null), nO = (0, kO.useRef)(OO), dO = (0, kO.useRef)(0);
        return (0, YO.g)("middleScreenBarInitiate", (OO => {
          let {
            duration: EO
          } = OO;
          EO >= 400 && nO.current < yO && zO({
            key: ++dO.current,
            ms: EO
          })
        })), (0, YO.g)("middleScreenBarRemove", (() => {
          zO(null)
        })), (0, kO.useEffect)((() => {
          const yO = OO > nO.current;
          nO.current = OO, yO && zO(null)
        }), [OO]), (0, kO.useEffect)((() => {
          zO(null)
        }), [EO]), (0, kO.useEffect)((() => {
          if (!LO) return;
          const OO = window.setTimeout((() => {
            zO(null)
          }), LO.ms);
          return () => {
            window.clearTimeout(OO)
          }
        }), [LO]), LO
      }(EO, LO, yO.instance), dO = EO <= Math.ceil(.25 * LO);
      return (0, JO.jsx)(MO.d, {
        placement: "statBars",
        children: (0, JO.jsxs)(Oy.b, {
          level: 3,
          surface: "hud",
          className: hO()("CubeWarfareAmmo", {
            Low: dO,
            Reloading: null !== nO
          }),
          children: [null === nO && (0, JO.jsxs)(JO.Fragment, {
            children: [(0, JO.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: EO
            }), (0, JO.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${LO}`
            })]
          }), null !== nO && (0, JO.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [zO("cubeWarfareHud:reloading"), (0, JO.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${nO.ms}ms`
              }
            }, nO.key)]
          }), (0, JO.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, JO.jsx)(CO.c, {
              itemName: yO.name,
              amount: 0,
              gunTransform: "none"
            })
          }), dO && null === nO && (0, JO.jsx)(by.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Ry(OO) {
      let {
        store: yO
      } = OO;
      const EO = (0, vO.h)(yO, "hud"),
        LO = (0, vO.h)(yO, "leaderboard"),
        zO = (0, bO.l)();
      ! function(OO) {
        (0, kO.useEffect)((() => {
          const yO = (0, XO.s)({
              headshot: (yO, EO) => {
                var kO;
                const LO = performance.now(),
                  zO = OO.get("killfeed").findLast((OO => {
                    let {
                      at: kO,
                      wire: zO
                    } = OO;
                    return zO[0] === yO && zO[1] === EO && LO - kO < 3e3
                  }));
                return null !== (kO = null === zO || void 0 === zO ? void 0 : zO.wire[3]) && void 0 !== kO && kO
              },
              streakLabel: OO => `\xd7${OO}`
            }),
            EO = (0, XO.q)(Dy);
          return () => {
            yO(), EO()
          }
        }), [OO])
      }(yO);
      const nO = EO.wire;
      if (!nO || "match" !== nO[1] || zO) return null;
      const dO = !nO[7];
      return (0, JO.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, JO.jsx)(rO, {
          wire: nO,
          endsAt: EO.endsAt,
          leaderboard: LO
        }), dO && (0, JO.jsxs)(JO.Fragment, {
          children: [(0, JO.jsx)(yy, {
            wire: nO
          }), (0, JO.jsx)(Ky, {
            store: yO,
            protectionEndsAt: EO.spawnProtectionEndsAt
          }), (0, JO.jsx)(hy, {}), (0, JO.jsx)(ty, {
            endsAt: EO.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Ky(OO) {
      let {
        store: yO,
        protectionEndsAt: EO
      } = OO;
      const {
        isTouchScreen: kO
      } = (0, IO.r)(["isTouchScreen"]), LO = (0, YO.k)("aimingOverlay", "none"), zO = (0, JO.jsx)(Vy, {
        endsAt: EO
      }), nO = (0, JO.jsx)(ny, {
        store: yO
      }), dO = (0, JO.jsx)(zy, {
        store: yO
      });
      if (!kO) return (0, JO.jsxs)(wy.e, {
        place: "OverHotbar",
        children: [zO, nO, dO]
      });
      const BO = "sniper" === LO;
      return (0, JO.jsxs)(JO.Fragment, {
        children: [(0, JO.jsxs)(wy.e, {
          place: "AboveCrosshair",
          hidden: BO,
          children: [zO, dO]
        }), (0, JO.jsx)(wy.e, {
          place: "BelowCrosshair",
          hidden: BO,
          children: nO
        })]
      })
    }
    var cy = EO(65273),
      Fy = EO(399),
      fy = EO(1235),
      Gy = EO(1768),
      Zy = EO(65280),
      vy = EO(65264);

    function Jy(OO) {
      var yO;
      let {
        store: EO,
        variation: kO,
        state: LO
      } = OO;
      const {
        t: zO
      } = (0, gO.B)(), nO = (0, vO.h)(EO, "death"), dO = (0, vO.h)(EO, "leaderboard"), BO = (0, bO.m)(), HO = (0, vy.d)(nO, LO.alive), [, QO, hO, tO, wO, DO, KO, cO, FO] = null !== HO && void 0 !== HO ? HO : [], fO = "player" === QO && "" !== hO, GO = null === (yO = dO.find((OO => OO[0] === hO))) || void 0 === yO ? void 0 : yO[2];
      return (0, JO.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": fO && GO ? RO(GO, kO) : void 0
        },
        children: [(0, JO.jsx)(Zy.c, {
          killerId: fO && null !== hO && void 0 !== hO ? hO : null,
          eyebrow: fO && zO(`${UO}killedBy`),
          title: fO ? BO(null !== tO && void 0 !== tO ? tO : "") : zO(py(QO)),
          detail: wO && (0, JO.jsxs)(JO.Fragment, {
            children: [(0, JO.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, JO.jsx)(CO.c, {
                itemName: wO,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, JO.jsx)("span", {
              children: wO
            }), DO && (0, JO.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, JO.jsx)(VO.c, {
                name: "crosshairs"
              }), " ", zO(`${UO}headshot`)]
            })]
          }),
          state: LO
        }), HO && (0, JO.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, JO.jsx)(bO.h, {
            surface: "card",
            value: String(KO),
            label: zO(`${UO}killsThisLife`)
          }), (0, JO.jsx)(bO.h, {
            surface: "card",
            icon: (0, JO.jsx)(VO.c, {
              name: "crosshairs"
            }),
            value: String(cO),
            label: zO(`${UO}streakPoints`)
          }), (0, JO.jsx)(bO.h, {
            surface: "card",
            icon: (0, JO.jsx)(VO.c, {
              name: "coins"
            }),
            value: `+${FO}`,
            label: zO(`${UO}goldEarned`),
            gold: !0
          })]
        }), (0, JO.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, JO.jsx)(Gy.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              fy.c.openPage(Fy.m.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, JO.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [zO(`${UO}changeLoadout`), (0, JO.jsx)(by.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, JO.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: LO.status
          })]
        })]
      })
    }

    function py(OO) {
      switch (OO) {
        case "self":
          return `${UO}diedSelf`;
        case "void":
          return `${UO}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var my = EO(2498);
    const jy = [1, 0, 2],
      sy = [`${UO}place1`, `${UO}place2`, `${UO}place3`],
      oy = [`${UO}place1Short`, `${UO}place2Short`, `${UO}place3Short`],
      iy = {
        streak: `${UO}reasonTimeUp_streak`,
        diamonds: `${UO}reasonTimeUp_diamonds`,
        kills: `${UO}reasonTimeUp_kills`
      },
      ly = {
        streak: null,
        diamonds: `${UO}reasonTarget_diamonds`,
        kills: `${UO}reasonTarget_kills`
      };

    function Ty(OO) {
      let {
        store: yO
      } = OO;
      const EO = (0, vO.h)(yO, "roundEnd"),
        kO = (0, vO.h)(yO, "hud").wire,
        LO = (0, my.k)("localPlayerAlive"),
        zO = (0, tO.j)(EO.lobbyAt),
        nO = (0, bO.l)();
      return "roundEnd" !== EO.wire[0] || !kO || !LO || zO <= 0 || nO ? null : (0, JO.jsx)(uy, {
        wire: EO.wire,
        hud: kO,
        lobbyAt: EO.lobbyAt,
        secondsLeft: zO
      }, EO.lobbyAt)
    }
    const uy = (0, kO.memo)((function(OO) {
      let {
        wire: yO,
        hud: EO,
        lobbyAt: LO,
        secondsLeft: zO
      } = OO;
      const {
        t: nO
      } = (0, gO.B)(), [dO] = (0, kO.useState)((() => Math.max(0, LO - performance.now()))), BO = (0, bO.m)(), [, HO, QO, tO, , wO, DO, RO, FO, fO, , GO, vO, pO, mO, jO, sO, oO] = yO, [, , iO, lO, , TO, uO, qO] = EO, xO = "tdm" === iO, NO = OO => OO === uO ? nO(`${UO}teamYours`, {
        team: nO(cO[OO])
      }) : nO(cO[OO]);
      return (0, JO.jsxs)("div", {
        className: hO()("ShootingResults", "win" === HO ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${oO}ms`,
          "--lobbyElapsedMs": `${Math.max(0,oO-dO)}ms`
        },
        children: [(0, JO.jsx)(bO.g, {
          children: qy(nO, yO, xO, qO, BO)
        }), (0, JO.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [xO && (0, JO.jsxs)(JO.Fragment, {
            children: [(0, JO.jsx)("span", {
              className: "ShootingResultsTeam",
              children: NO("Red")
            }), (0, JO.jsx)("b", {
              style: KO("Red", "tdm"),
              children: RO
            }), (0, JO.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, JO.jsx)("b", {
              style: KO("Blue", "tdm"),
              children: FO
            }), (0, JO.jsx)("span", {
              className: "ShootingResultsTeam",
              children: NO("Blue")
            })]
          }), !xO && ("win" === HO || "" !== wO) && (0, JO.jsxs)(JO.Fragment, {
            children: [(0, JO.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === HO ? nO(`${UO}youWonWith`) : nO(`${UO}playerWonWith`, {
                name: BO(wO)
              })
            }), (0, JO.jsx)("b", {
              style: KO(tO, "ffa"),
              children: fO
            })]
          })]
        }), (0, JO.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: xy(nO, DO, xO, ZO(lO), TO)
        }), GO.length > 0 && (0, JO.jsx)("div", {
          className: "ShootingResultsPodium",
          children: jy.filter((OO => OO < GO.length)).map((OO => (0, JO.jsx)(Ny, {
            entry: GO[OO],
            place: OO,
            mvp: GO[OO][0] === vO,
            tdm: xO
          }, OO)))
        }), !qO && (0, JO.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, JO.jsx)(bO.h, {
            surface: "hud",
            value: String(pO),
            label: nO(`${UO}kills`)
          }), (0, JO.jsx)(bO.h, {
            surface: "hud",
            value: String(mO),
            label: nO(`${UO}deaths`)
          }), (0, JO.jsx)(bO.h, {
            surface: "hud",
            icon: (0, JO.jsx)(VO.c, {
              name: "crosshairs"
            }),
            value: String(jO),
            label: nO(`${UO}bestStreak`)
          }), (0, JO.jsx)(bO.h, {
            surface: "hud",
            icon: (0, JO.jsx)(VO.c, {
              name: "coins"
            }),
            value: `+${sO}`,
            label: nO(`${UO}goldEarned`),
            gold: !0
          })]
        }), (0, JO.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, JO.jsx)("span", {
            children: nO(`${UO}backToLobby`, {
              seconds: String(zO)
            })
          }), (0, JO.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, JO.jsx)("i", {})
          })]
        })]
      })
    }));

    function qy(OO, yO, EO, kO, LO) {
      const [, zO, nO, dO, , BO] = yO;
      return kO && EO ? OO(`${UO}teamWins`, {
        team: fO(dO) ? OO(cO[dO]) : dO
      }) : kO ? "" === BO ? OO(`${UO}matchOver`) : OO(`${UO}playerWins`, {
        name: LO(BO)
      }) : "win" === zO ? OO(`${UO}victory`) : EO || 0 === nO ? OO(`${UO}defeat`) : nO <= sy.length ? OO(sy[nO - 1]) : OO(`${UO}placeNth`, {
        place: String(nO)
      })
    }

    function xy(OO, yO, EO, kO, LO) {
      switch (yO) {
        case "timeUp":
          return OO(iy[kO]);
        case "target": {
          const yO = ly[kO];
          return yO && LO > 0 ? OO(yO, {
            target: String(LO)
          }) : OO(`${UO}reasonTarget`)
        }
        case "lastTeam":
          return OO(EO ? `${UO}reasonLastTeam` : `${UO}reasonLastPlayer`)
      }
    }

    function Ny(OO) {
      let {
        entry: yO,
        place: EO,
        mvp: kO,
        tdm: LO
      } = OO;
      const {
        t: zO
      } = (0, gO.B)(), nO = (0, bO.m)(), [dO, BO, HO, QO, tO] = yO, wO = (0, bO.j)();
      return (0, JO.jsxs)(Oy.b, {
        level: 3,
        surface: "page",
        className: hO()("ShootingPodiumCard", `Place${EO+1}`, {
          Mvp: kO,
          Mine: dO === wO,
          Team: LO
        }),
        style: LO ? KO(HO, "tdm") : void 0,
        children: [kO && (0, JO.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, JO.jsx)(VO.c, {
            name: "crown"
          })
        }), (0, JO.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, JO.jsx)(bO.c, {
            playerId: dO
          })
        }), (0, JO.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [zO(oy[EO]), kO && ` \xb7 ${zO(`${UO}mvp`)}`]
        }), (0, JO.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: nO(BO)
        }), (0, JO.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: zO(`${UO}podiumStats`, {
            kills: String(QO),
            score: String(tO)
          })
        })]
      })
    }

    function Iy(OO) {
      var yO, EO;
      let {
        store: LO,
        variation: zO
      } = OO;
      const dO = "lobby" !== (null !== (yO = null === (EO = (0, vO.h)(LO, "hud").wire) || void 0 === EO ? void 0 : EO[1]) && void 0 !== yO ? yO : "lobby");
      return (0, cy.d)(dO), (0, kO.useEffect)((() => (0, nO.O)((OO => (0, JO.jsx)(Jy, {
        store: LO,
        variation: zO,
        state: OO
      })))), [LO, zO]), (0, JO.jsx)(Ty, {
        store: LO
      })
    }

    function Yy(OO) {
      return (0, JO.jsxs)(JO.Fragment, {
        children: [(0, JO.jsx)(Ry, {
          ...OO
        }), (0, JO.jsx)(Iy, {
          ...OO
        }), (0, JO.jsx)(xO, {
          ...OO
        })]
      })
    }
    const Xy = "CubeWarfareUi",
      ay = "CubeWarfareFfa",
      Cy = function(OO, yO, EO, zO) {
        let {
          localPlayerId: QO
        } = zO;
        const hO = new lO,
          VO = "tdm" === EO ? "tdm" : "ffa";
        let tO = null,
          gO = null,
          wO = null;
        return {
          onCreate: OO => {
            document.body.classList.add(Xy), document.body.classList.toggle(ay, "ffa" === VO), gO = new BO.c(OO, QO), wO = (0, HO.g)(OO), tO = (0, nO.S)((0, kO.createElement)(kO.Fragment, null, (0, kO.createElement)(dO.c, {
              controller: gO
            }), (0, kO.createElement)(Yy, {
              store: hO,
              votes: wO,
              variation: VO
            })), {
              content: (0, kO.createElement)(jO, {
                store: hO,
                variation: VO
              })
            })
          },
          onClose: () => {
            var OO, yO, EO;
            document.body.classList.remove(Xy, ay), null === (OO = tO) || void 0 === OO || OO(), tO = null, null === (yO = gO) || void 0 === yO || yO.dispose(), gO = null, null === (EO = wO) || void 0 === EO || EO.dispose(), wO = null
          },
          onAfterRender: (OO, yO) => {
            var EO;
            null === (EO = gO) || void 0 === EO || EO.frame(yO.cameraHeading)
          },
          onReceivedMessageFromServer: (OO, yO) => {
            if (hO.Th(OO, yO), OO === LO) {
              var EO;
              const OO = hO.get("lobby").wire;
              null === (EO = wO) || void 0 === EO || EO.onCards("lobby" === OO[0] ? OO[9] : [])
            }
          }
        }
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);