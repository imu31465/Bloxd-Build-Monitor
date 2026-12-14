export const id = 159;
export const ids = [159];
export const modules = {
  41018: (pp, op, gp) => {
    gp.d(op, {
      d: () => Vp
    });
    var Zp = gp(1607),
      Tp = gp(1390),
      zp = gp(1396),
      Op = gp.n(zp),
      Dp = gp(64),
      ap = gp(2011),
      Bp = gp(4861),
      Ip = gp(1521),
      lp = gp(4036),
      bp = gp(1962),
      jp = gp(4782),
      qp = gp(4537),
      Cp = gp(4904),
      ip = gp(1437),
      Up = gp(1620);
    const rp = 15e3,
      dp = 2500;

    function Vp(pp) {
      var op;
      let {
        eventName: gp,
        inPlace: zp = !1,
        children: Vp
      } = pp;
      const {
        t: Sp
      } = (0, Ip.D)(), Rp = Tp.h[gp], [Fp, Ap] = (0, Dp.useState)((() => Date.now() >= Rp.endsAt.getTime())), [yp, sp] = (0, Dp.useState)("overall"), Jp = function(pp, op) {
        const {
          userContext: gp,
          isUserContextUpdating: Zp
        } = (0, ip.d)(), Tp = `${pp}:${op}`, [zp, Op] = (0, Dp.useState)({
          requestKey: Tp,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Dp.useEffect)((() => {
          if (Zp) return;
          let zp, Dp = !1;
          const Bp = async () => {
            if ("visible" === document.visibilityState) try {
              const Zp = await ap.d.getGameEventLeaderboard(gp, {
                event: pp,
                scope: op
              });
              Dp || Op({
                requestKey: Tp,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Zp
                }
              })
            } catch {
              Dp || Op((pp => pp.requestKey === Tp && "loaded" === pp.leaderboard.status ? pp : {
                requestKey: Tp,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Dp || (zp = setTimeout(Bp, rp))
          };
          return Bp(), () => {
            Dp = !0, clearTimeout(zp)
          }
        }), [pp, op, Tp, gp, Zp]), zp.requestKey === Tp ? zp.leaderboard : {
          status: "loading"
        }
      }(gp, yp), Lp = function(pp) {
        const op = (0, Dp.useRef)(null),
          gp = (0, Dp.useRef)(0),
          Zp = (0, Dp.useRef)(),
          [Tp, zp] = (0, Dp.useState)({});
        return (0, Dp.useEffect)((() => {
          const Tp = null === pp || void 0 === pp ? void 0 : pp.entries;
          if (!Tp) return;
          const Op = new Map(Tp.map((pp => [pp.player.name, pp.value]))),
            Dp = op.current;
          if (op.current = Op, null === Dp) return;
          const ap = {};
          for (const [pp, op] of Op) {
            const Zp = Dp.get(pp);
            void 0 !== Zp && op > Zp && (ap[pp] = {
              amount: op - Zp,
              key: gp.current++
            })
          }
          0 !== Object.keys(ap).length && (zp(ap), clearTimeout(Zp.current), Zp.current = setTimeout((() => {
            zp({})
          }), dp))
        }), [pp]), (0, Dp.useEffect)((() => () => {
          clearTimeout(Zp.current)
        }), []), Tp
      }("loaded" === Jp.status ? Jp.leaderboard : null), kp = function(pp) {
        const [op, gp] = (0, Dp.useState)(null), Zp = "loaded" === pp.status ? pp.leaderboard.goalProgress : void 0;
        return (0, Dp.useEffect)((() => {
          Zp && gp(Zp)
        }), [Zp]), op
      }(Jp), Mp = lp.d[`profileEffect_${Rp.prizePack}`], np = Mp ? null : (0, Bp.e)(Rp.prizePack);
      if (Fp) return null;
      const Xp = "loaded" === Jp.status ? Jp.leaderboard : null,
        mp = null !== (op = null === Xp || void 0 === Xp ? void 0 : Xp.entries) && void 0 !== op ? op : null,
        Wp = null !== Xp && void 0 !== Xp && Xp.own && null !== mp && !mp.some((pp => pp.isOwn)) ? Xp.own : null;
      return (0, Up.jsx)("section", {
        className: Op()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: zp
        }),
        children: (0, Up.jsxs)(Zp.b, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, Up.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Up.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Up.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Up.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Sp("gameEvents:live")]
              }), (0, Up.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Sp("gameEvents:endsIn"), (0, Up.jsx)(qp.e, {
                  toTime: Rp.endsAt,
                  onReachEndOfCountdown: () => {
                    Ap(!0)
                  }
                })]
              })]
            }), (0, Up.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Sp(Rp.titleKey)
            }), Rp.descriptionKey && (0, Up.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Sp(Rp.descriptionKey)
            }), (0, Up.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Up.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Mp || np) && (0, Up.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Mp && (0, Up.jsx)(Mp, {}), np && (0, Up.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: np,
                    alt: ""
                  })]
                }), (0, Up.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Up.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Sp("gameEvents:prize")
                  }), (0, Up.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Sp(Rp.prizeNameKey)
                  })]
                })]
              }), (0, Up.jsx)(vp, {
                event: Rp,
                progress: kp
              })]
            })]
          }), (0, Up.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Up.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Up.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Sp(Rp.leaderboard.titleKey)
              }), (0, Up.jsx)(Cp.d, {
                ariaLabel: Sp("gameEvents:leaderboardScope"),
                options: Tp.e.map((pp => ({
                  value: pp,
                  label: Sp(`gameEvents:${pp}Scope`)
                }))),
                value: yp,
                onChange: sp
              })]
            }), "loading" === Jp.status && (0, Up.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Up.jsx)(bp.d, {})
            }), ("unavailable" === Jp.status || "loaded" === Jp.status && null === mp) && (0, Up.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Sp("gameEvents:leaderboardUnavailable")
            }), null !== mp && 0 === mp.length && (0, Up.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Sp("friends" === yp ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== mp && mp.length > 0 && (0, Up.jsx)("ol", {
              className: "GameEventPanelRows",
              children: mp.map((pp => {
                const op = Lp[pp.player.name];
                return (0, Up.jsxs)("li", {
                  className: Op()("GameEventPanelRow", {
                    GameEventPanelRowOwn: pp.isOwn,
                    GameEventPanelRowTop: pp.rank <= 3
                  }),
                  children: [(0, Up.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", pp.rank]
                  }), (0, Up.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Up.jsx)(jp.g, {
                      playerSocialPreview: {
                        ...pp.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== op && (0, Up.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", op.amount.toLocaleString()]
                  }, op.key), (0, Up.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: pp.value.toLocaleString()
                  })]
                }, pp.player.name)
              }))
            }), Wp && (0, Up.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Up.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Wp.rank.toLocaleString()]
              }), (0, Up.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Sp("gameEvents:yourPlace")
              }), (0, Up.jsx)("span", {
                className: "GameEventPanelScore",
                children: Wp.value.toLocaleString()
              })]
            })]
          }), Vp]
        })
      })
    }

    function vp(pp) {
      let {
        event: op,
        progress: gp
      } = pp;
      const {
        t: Zp
      } = (0, Ip.D)(), Tp = null !== gp && op.prizeGoals.some(((pp, op) => gp[op] >= pp.target));
      let zp = 1 === op.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Tp && (zp = "gameEvents:prizeEarned"), (0, Up.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Up.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Zp(zp)
        }), (0, Up.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: op.prizeGoals.map(((pp, op) => {
            const Tp = null === gp ? null : Math.min(gp[op], pp.target);
            return (0, Up.jsxs)(Dp.Fragment, {
              children: [op > 0 && (0, Up.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Zp("gameEvents:goalsOr")
              }), (0, Up.jsxs)("div", {
                className: Op()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Tp === pp.target
                }),
                children: [(0, Up.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Zp(pp.labelKey)
                }), (0, Up.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Up.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Tp && void 0 !== Tp ? Tp : 0) / pp.target * 100 + "%"
                    }
                  }), null !== Tp && (0, Up.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Tp.toLocaleString(), " / ", pp.target.toLocaleString()]
                  })]
                })]
              })]
            }, pp.board)
          }))
        })]
      })
    }
  },
  41015: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Po
    });
    var Zp = gp(1607),
      Tp = gp(432),
      zp = gp(5043),
      Op = gp(4986),
      Dp = gp(5063),
      ap = gp(6288),
      Bp = gp(1521),
      Ip = gp(33),
      lp = gp(2348),
      bp = gp(1847),
      jp = gp(1954),
      qp = gp(1396),
      Cp = gp.n(qp),
      ip = gp(2279),
      Up = gp(64),
      rp = gp(79),
      dp = gp(3048),
      Vp = gp(127),
      vp = gp(2126),
      Sp = gp(1437),
      Rp = gp(6170),
      Fp = gp(6689),
      Ap = gp(4537),
      yp = gp(2552),
      sp = gp(6270),
      Jp = gp(41018),
      Lp = gp(2056),
      kp = gp(2114),
      Mp = gp(1377),
      np = gp(1287),
      Xp = gp(6261),
      mp = gp(1620);

    function Wp(pp) {
      let {
        gameNameWithVariation: op
      } = pp;
      const gp = (0, Lp.D)(op),
        [Zp, Tp] = (0, Up.useState)(null);
      if ((0, Up.useEffect)((() => {
          if (!gp) return;
          let pp = !0;
          return (0, kp.l)(gp).then((op => {
            pp && Tp(op)
          })).catch((pp => {
            console.error(`Failed to load the page copy for ${gp.name}`, pp)
          })), () => {
            pp = !1
          }
        }), [gp]), !gp || !Zp || Zp.name !== gp.name) return null;
      const zp = (0, kp.h)(Zp),
        Op = new Set((0, Mp.b)((0, np.k)()).map((pp => (0, Lp.v)(pp)))),
        Dp = Zp.similarGames.filter((pp => Op.has((0, Lp.v)(pp))));
      return (0, mp.jsx)("div", {
        className: "GamePageContent",
        children: (0, mp.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, mp.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, mp.jsx)("h2", {
              children: zp.whatIs
            }), Zp.whatIs.map((pp => (0, mp.jsx)("p", {
              children: pp
            }, pp)))]
          }), (0, mp.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, mp.jsx)("h2", {
              children: zp.howToPlay
            }), Zp.howToPlay.map((pp => (0, mp.jsx)("p", {
              children: pp
            }, pp)))]
          }), (0, mp.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, mp.jsx)("h2", {
              children: zp.features
            }), (0, mp.jsx)("ul", {
              children: Zp.features.map((pp => (0, mp.jsx)("li", {
                children: pp
              }, pp)))
            })]
          }), (0, mp.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, mp.jsx)("h2", {
              children: zp.tips
            }), (0, mp.jsx)("ul", {
              children: Zp.tips.map((pp => (0, mp.jsx)("li", {
                children: pp
              }, pp)))
            })]
          }), (0, mp.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, mp.jsx)("h2", {
              children: zp.faq
            }), Zp.faq.map((pp => {
              let {
                question: op,
                answer: gp
              } = pp;
              return (0, mp.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, mp.jsx)("h3", {
                  children: op
                }), (0, mp.jsx)("p", {
                  children: gp
                })]
              }, op)
            }))]
          }), Dp.length > 0 && (0, mp.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, mp.jsx)("h2", {
              children: zp.similarGames
            }), (0, mp.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Dp.map((pp => (0, mp.jsx)("li", {
                children: (0, mp.jsx)(Xp.e, {
                  source: {
                    type: "game",
                    gameNameWithVariation: pp
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, pp)))
            })]
          })]
        })
      })
    }
    var cp = gp(1962),
      Gp = gp(1875),
      wp = gp(106),
      Pp = gp(2011),
      Hp = gp(1446),
      Yp = gp(38401),
      xp = gp(2211),
      Qp = gp(2030),
      Ep = gp(2023),
      hp = gp(2123),
      tp = gp(1972),
      ep = gp(1840),
      fp = gp(3023),
      Kp = gp(4782),
      Np = gp(804),
      po = gp(792),
      oo = gp(441),
      go = gp(1362),
      Zo = gp(2050),
      To = gp(1249),
      zo = gp(1243),
      Oo = gp(18),
      Do = gp(4429),
      ao = gp(129),
      Bo = gp(4415),
      Io = gp(421),
      bo = gp(9112),
      jo = gp(2958),
      qo = gp(1655);

    function Co(pp) {
      let {
        preview: op,
        isBroken: gp
      } = pp;
      const Zp = null === op ? null : (0, Op.f)(op, "small"),
        Tp = (0, zp.c)(null !== Zp && void 0 !== Zp ? Zp : Op.p);
      return null === op ? (0, mp.jsx)("div", {
        className: Cp()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: gp
        }),
        children: (0, mp.jsx)(Gp.e, {
          name: gp ? "triangle-exclamation" : "star"
        })
      }) : (0, mp.jsx)("div", {
        className: Cp()("FeaturedGamesPopupSlotThumbnail", ap.j),
        style: (0, ap.f)(Tp),
        role: "img",
        "aria-label": op.name,
        children: (0, mp.jsx)(ap.c, {
          image: Tp
        })
      })
    }

    function io(pp) {
      let {
        schematicId: op,
        gameName: gp
      } = pp;
      const {
        userContext: Zp
      } = (0, Sp.d)(), zp = (0, jo.d)(), [Op, Dp] = (0, Up.useState)(null), [ap, Bp] = (0, Up.useState)(null), [Ip, lp] = (0, Up.useState)(!1), bp = (0, Up.useCallback)((() => {
        Bp(null), Pp.d.getFeaturedGames(Zp).then((pp => {
          zp.current && Dp(pp.slots)
        })).catch((pp => {
          console.error("Failed to get featured games", pp), zp.current && Bp("Failed to load featured games")
        }))
      }), [Zp, zp]);
      (0, Up.useEffect)((() => {
        bp()
      }), [bp]);
      const qp = (pp, op) => {
        Ip || (lp(!0), Pp.d.setFeaturedGame(Zp, pp, op).then((() => {
          zp.current && bp()
        })).catch((pp => {
          console.error("Failed to set featured game", pp), zp.current && Bp("Failed to update the featured slot")
        })).finally((() => {
          zp.current && lp(!1)
        })))
      };
      return (0, mp.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, mp.jsx)(qo.b, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !Op && !ap && (0, mp.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, mp.jsx)(cp.d, {})
        }), ap && (0, mp.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: ap
        }), Op && (0, mp.jsxs)(mp.Fragment, {
          children: [(0, mp.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Op.map((pp => {
              const gp = pp.schematicId === op,
                Zp = null === pp.schematicId,
                {
                  categoryGroup: zp
                } = Tp.O[pp.slotId];
              return (0, mp.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, mp.jsx)(Co, {
                  preview: pp.preview,
                  isBroken: !Zp
                }), (0, mp.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, mp.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Tp.mb)(zp), " \xb7 position", " ", (0, Tp.Q)(pp.slotId, Tp.Kb) + 1, " of", " ", (0, Tp.Jb)(zp, Tp.Kb)]
                  }), Zp && (0, mp.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Zp && null !== pp.preview && (0, mp.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: pp.preview.name
                  }), !Zp && null === pp.preview && (0, mp.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, mp.jsx)(Gp.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, mp.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Zp && (0, mp.jsxs)(jp.s, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      qp(pp.slotId, op)
                    },
                    disabled: Ip,
                    children: [(0, mp.jsx)(Gp.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !Zp && !gp && (0, mp.jsxs)(jp.Y, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      qp(pp.slotId, op)
                    },
                    disabled: Ip,
                    children: [(0, mp.jsx)(Gp.e, {
                      name: "star"
                    }), " Replace"]
                  }), !Zp && (0, mp.jsxs)(jp.T, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      qp(pp.slotId, null)
                    },
                    disabled: Ip,
                    children: [(0, mp.jsx)(Gp.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, pp.slotId)
            }))
          }), (0, mp.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var Uo = gp(6956),
      ro = gp(6715),
      Vo = gp(6194);
    const vo = 8,
      So = 12;

    function Ro(pp) {
      let {
        customLobbies: op,
        favouriteLobbies: gp,
        toggleLikeLobby: Zp,
        showReport: Tp
      } = pp;
      const [zp, Op] = (0, Up.useState)(vo);
      return (0, Up.useEffect)((() => {
        if (zp >= op.length) return;
        let pp = !0;
        return (0, Vo.f)().then((() => {
          pp && Op(zp + So)
        })), () => {
          pp = !1
        }
      }), [zp, op.length]), (0, mp.jsx)(mp.Fragment, {
        children: op.slice(0, zp).map((pp => (0, mp.jsx)(ro.g, {
          customLobby: pp,
          favouriteLobbies: gp,
          toggleLikeLobby: Zp,
          showReport: Tp
        }, pp.name)))
      })
    }
    var Fo = gp(6721),
      Ao = gp(6742),
      yo = gp(6699),
      so = gp(6324),
      Jo = gp(6898),
      Lo = gp(3042),
      ko = gp(2153);
    var Mo = gp(11974);
    var no = gp(399);
    const Xo = {
      skyblock: [gp(41027).d]
    };
    var mo = gp(776);
    const Wo = {
      listedVariations: null,
      backgroundImage: Op.p,
      badges: [],
      category: null,
      title: null,
      variationTitle: null,
      description: null,
      ownerSocialPreviewWithoutLocation: null,
      ccu: null,
      favourites: null,
      isFavourite: null,
      useRejoinLastLobbyButton: null,
      showWorldsInsteadOfCustomLobbies: null,
      canCreateCustomLobbies: null,
      countdownInformation: null
    };

    function co(pp, op) {
      const gp = ao.h[pp.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Op.f)(pp, "large"),
        badges: [],
        category: pp.gameCategory,
        title: void 0 !== (null === gp || void 0 === gp ? void 0 : gp.title) ? op(gp.title) : pp.name,
        variationTitle: null,
        description: void 0 !== (null === gp || void 0 === gp ? void 0 : gp.description) ? op(gp.description) : pp.description,
        ownerSocialPreviewWithoutLocation: "owner" in pp ? pp.owner : null,
        ccu: pp.ccu,
        favourites: pp.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in pp ? pp.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Go(pp) {
      var op, gp, Zp;
      return null !== (op = null !== (gp = (0, no.j)() ? function(pp) {
        for (const [op, gp] of Object.entries(Xo)) {
          const Zp = [op, ...gp.map((pp => (0, oo.Mb)(op, pp)))];
          if (Zp.includes(pp)) return Zp
        }
        return null
      }(pp) : null) && void 0 !== gp ? gp : null === (Zp = ao.e[pp]) || void 0 === Zp ? void 0 : Zp.listedVariations) && void 0 !== op ? op : null
    }
    const wo = (0, Bo.c)() ? (0, Up.lazy)((() => Promise.all([gp.e(303), gp.e(334), gp.e(302), gp.e(314), gp.e(282)]).then((() => gp(54237))))) : null;

    function Po() {
      const {
        gameNameWithVariation: pp
      } = (0, Qp.x)();
      if ((0, Up.useEffect)(so.m, []), pp && (0, Np.v)(pp)) return (0, mp.jsx)(Ho, {
        urlId: pp
      }, pp);
      const op = pp && (0, po.l)(pp) ? pp : "firstParty";
      return (0, mp.jsx)(Yo, {}, op)
    }

    function Ho(pp) {
      let {
        urlId: op
      } = pp;
      const {
        t: gp
      } = (0, Bp.D)(), {
        userContext: Zp,
        isUserContextUpdating: Tp
      } = (0, Sp.d)(), zp = (0, Up.useMemo)((() => (0, xp.i)(op)), [op]);
      (0, Up.useMemo)((() => {
        if (null === zp) return;
        const pp = Hp.userContextManager.peekCurrentUserContext();
        (null !== pp ? Pp.d.getGame(pp, zp.schematicId) : Hp.userContextManager.getCurrentUserContext().then((pp => Pp.d.getGame(pp, zp.schematicId)))).catch((pp => {
          null === (0, Pp.j)(pp) && console.error(`Failed to get the custom game ${zp.schematicId}`, pp), (0, xp.f)(op)
        }))
      }), [zp, op]);
      const [Op, Dp] = (0, Up.useState)(null), ap = (0, Yp.b)();
      (0, Up.useEffect)((() => {
        if (null !== zp || Tp) return;
        let pp = !0;
        return Pp.d.getGameByUrlId(Zp, op).then((Zp => {
          pp && (Zp.takenDown ? uo(gp, Zp) : Dp({
            urlId: op,
            game: Zp
          }))
        })).catch((Zp => {
          const Tp = null !== (0, Pp.j)(Zp);
          Tp || console.error(`Failed to find the custom game with urlId ${op}`, Zp), pp && (Tp ? uo(gp, null) : (0, Ep.navigateToHomePage)())
        })), () => {
          pp = !1
        }
      }), [op, zp, Tp, Zp, gp]);
      const Ip = null !== zp && void 0 !== zp ? zp : (null === Op || void 0 === Op ? void 0 : Op.urlId) === op ? Op.game : null;
      return null === Ip ? (0, mp.jsx)(cp.d, {}) : ap ? (0, mp.jsx)(Yo, {
        gameNameWithVariation: (0, po.B)(Ip.schematicId),
        knownCustomGame: Ip
      }, Ip.schematicId) : null
    }

    function uo(pp, op) {
      (0, Ep.navigateToHomePage)(), (0, Mo.f)(pp, op)
    }

    function Yo(pp) {
      var op, gp, Dp, qp, kp, Mp, np, Xp;
      let {
        gameNameWithVariation: cp,
        knownCustomGame: Hp = null
      } = pp;
      const {
        t: Yp
      } = (0, Bp.D)();
      (0, Do.m)();
      const xp = (0, Do.u)(),
        {
          userContext: tp,
          isUserContextUpdating: Np
        } = (0, Sp.d)(),
        Bo = (0, yo.f)(),
        jo = (0, Ep.useNavigatePreserveSearch)(),
        qo = (0, Qp.x)(),
        Co = (0, Up.useMemo)((() => cp ? {
          gameNameWithVariation: cp
        } : qo), [cp, qo]),
        Vo = (0, To.o)(Co),
        vo = (0, Up.useMemo)((() => {
          const pp = function(pp) {
            var op, gp;
            const Zp = Go(pp);
            if (!Zp || 0 === Zp.length || Zp.includes(pp)) return pp;
            const Tp = Ip.j.getItem((0, dp.h)(pp));
            if (Tp && Zp.includes(Tp)) return Tp;
            return null !== (op = null === (gp = ao.e[pp]) || void 0 === gp ? void 0 : gp.defaultListedVariation) && void 0 !== op ? op : Zp[0]
          }(Vo.gameNameWithVariation);
          return pp === Vo.gameNameWithVariation ? Vo : {
            ...Vo,
            gameNameWithVariation: pp
          }
        }), [Vo]);
      (0, Up.useEffect)((() => {
        const pp = Vo.gameNameWithVariation;
        vo.gameNameWithVariation !== pp && pp !== (0, oo.Ob)(pp) && jo((0, Lp.y)(vo.gameNameWithVariation), {
          replace: !0
        })
      }), [vo.gameNameWithVariation, Vo.gameNameWithVariation, jo]);
      const So = (0, Lo.n)({
        kind: "play",
        gameNameWithVariation: vo.gameNameWithVariation,
        lobbyName: null
      });
      var so;
      so = Vo.gameNameWithVariation, (0, Up.useEffect)((() => (ko.e.setViewingGame(so), () => {
        ko.e.setViewingGame(null)
      })), [so]);
      const [Mo, no] = (0, Up.useState)(""), Xo = Up.useRef(null), [Po, Ho] = (0, Up.useState)(), Yo = (0, po.l)(vo.gameNameWithVariation), Qo = (0, Up.useMemo)((() => Yo ? null : function(pp, op, gp) {
        var Zp, Tp;
        const zp = ao.e[pp];
        return (0, mo.G)(zp) ? null : {
          listedVariations: Go(pp),
          backgroundImage: (0, Op.k)(pp, (0, Op.e)(zp)),
          badges: (0, lp.filterBadges)(zp.badges),
          category: zp.type,
          title: gp(zp.title),
          variationTitle: zp.variationTitle ? gp(zp.variationTitle) : null,
          description: gp(zp.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== op ? null !== (Zp = op[pp]) && void 0 !== Zp ? Zp : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: zp.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: zp.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Tp = zp.canCreateCustomLobbies) || void 0 === Tp || Tp,
          countdownInformation: (0, dp.f)(pp)
        }
      }(vo.gameNameWithVariation, xp, Yp)), [Yo, vo.gameNameWithVariation, xp, Yp]), [Eo, ho] = (0, Up.useState)(!1), [to, eo] = (0, Up.useState)(null), [fo, Ko] = (0, Up.useState)((() => Hp ? co(Hp, Yp) : Wo)), No = null !== Qo && void 0 !== Qo ? Qo : fo, [pg] = (0, Up.useState)(No === Wo), og = (0, zp.c)(No.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: gg,
        recentlyPlayedCustomLobbies: Zg
      } = (0, Up.useMemo)((() => function(pp, op, gp, Zp) {
        var Tp;
        const zp = pp => {
            const gp = (0, po.t)(pp),
              Zp = op.find((op => "custom" === op.type ? op.schematicId === gp : op.gameNameWithVariation === pp));
            return Zp ? [...Zp.recentLobbies] : []
          },
          Op = (0, lp.getRecentGameNameWithVariationLobbiesKey)(pp),
          Dp = null !== (Tp = Ip.j.getItem(Op)) && void 0 !== Tp ? Tp : [],
          ap = [...zp(pp), ...Dp],
          Bp = [];
        for (const Ip of ap)(0, Io.y)(Ip) && !Bp.includes(Ip) && Bp.push(Ip);
        let bp = ap;
        if (gp) {
          const pp = zp("classic_worlds"),
            op = ap.filter((op => !pp.includes(op)));
          bp = [...pp, ...op]
        }
        const jp = [],
          qp = !1 === Zp ? [] : bp;
        for (const Ip of qp)(0, Io.y)(Ip) || jp.includes(Ip) || jp.push(Ip);
        return {
          recentlyPlayedPublicLobbies: Bp,
          recentlyPlayedCustomLobbies: jp
        }
      }(vo.gameNameWithVariation, Bo, No.showWorldsInsteadOfCustomLobbies, No.canCreateCustomLobbies)), [vo.gameNameWithVariation, Bo, No.showWorldsInsteadOfCustomLobbies, No.canCreateCustomLobbies]), [Tg, zg] = (0, Up.useState)(!0), [Og, Dg] = (0, Up.useState)([]), [ag, Bg] = (0, Up.useState)(null), [Ig, lg] = (0, Up.useState)("explore"), bg = (0, Up.useRef)(!1), jg = (0, Up.useCallback)((pp => {
        (0, rp.unstable_batchedUpdates)((() => {
          Ho(pp), Ko((op => ({
            ...co(pp, Yp),
            isFavourite: op.isFavourite
          })))
        }))
      }), [Yp]);
      (0, Up.useEffect)((() => {
        null === Oo.b.get("gameEntrySource") && (0, Oo.j)("gameInformationPageDirect")
      }), []);
      const qg = (0, Up.useRef)(null);
      (0, Up.useEffect)((() => {
        const pp = pp => {
            qg.current = pp.target instanceof Element ? pp.target.closest("a, button") : null
          },
          op = pp => {
            "Tab" === pp.key && (qg.current = null)
          };
        return document.addEventListener("pointerdown", pp, !0), document.addEventListener("keydown", op, !0), () => {
          document.removeEventListener("pointerdown", pp, !0), document.removeEventListener("keydown", op, !0)
        }
      }), []), (0, Rp.c)("Enter", (pp => {
        const op = pp.target instanceof Element ? pp.target : null;
        if (pp.defaultPrevented || null !== op && void 0 !== op && op.closest("input, textarea, select")) return;
        const gp = null === op || void 0 === op ? void 0 : op.closest("a, button");
        gp && gp !== qg.current || (pp.preventDefault(), Ag())
      })), (0, Fp.e)(Ep.navigateToHomePage);
      const Cg = gg.length > 0 || Zg.length > 0,
        ig = gg[0],
        Ug = So.asksLeader || !No.useRejoinLastLobbyButton || 0 === gg.length,
        rg = Yo && null === No.ownerSocialPreviewWithoutLocation,
        dg = tp.getPlayerName() === (null === Po || void 0 === Po || null === (op = Po.owner) || void 0 === op ? void 0 : op.name),
        Vg = null !== (gp = null === (Dp = No.badges.find((pp => "event" === pp.type))) || void 0 === Dp ? void 0 : Dp.event) && void 0 !== gp ? gp : null,
        vg = Ug ? jp.m : jp.d,
        Sg = function(pp, op, gp, Zp) {
          const Tp = void 0 === op || gp ? null : Zp("homePage:rejoinLobbyNumber", {
            number: op
          });
          return pp.length > 0 ? {
            target: pp,
            label: Zp("general:join"),
            reserveLabel: Tp
          } : {
            target: op,
            label: null !== Tp && void 0 !== Tp ? Tp : Zp("general:join"),
            reserveLabel: null
          }
        }(Mo, ig, !Ug, Yp),
        Rg = (0, mp.jsx)(bp.d, {
          tooltipInner: (0, mp.jsx)("div", {
            children: Yp("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, mp.jsx)(vg, {
            className: "GameInformationButton",
            padDefaultFocus: Ug,
            disabled: So.requested,
            onClick: () => {
              Ag()
            },
            children: (0, mp.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Ug && !So.requested && (0, mp.jsxs)(mp.Fragment, {
                children: [(0, mp.jsx)(Gp.e, {
                  name: "play"
                }), " "]
              }), (0, Lo.c)(Yp, So, "homePage:quickPlay")]
            })
          })
        });
      (0, Up.useEffect)((() => {
        if (!Yo || Np) return;
        let pp = !0;
        const op = (0, po.t)(vo.gameNameWithVariation);
        return Pp.d.getGame(tp, op).then((op => {
          pp && (op.takenDown ? eo({
            ownGame: op
          }) : jg(op))
        })).catch((op => {
          const gp = null !== (0, Pp.j)(op);
          gp || console.error("Failed to get Custom Game information", op), pp && (gp ? eo({
            ownGame: null
          }) : (0, Ep.navigateToHomePage)())
        })), Pp.d.getFavouriteGames(tp).then((gp => {
          pp && Ko((pp => ({
            ...pp,
            isFavourite: gp.includes(op)
          })))
        })).catch((op => {
          console.error("Failed to get favourite games", op), pp && ho(!0)
        })), () => {
          pp = !1
        }
      }), [Yo, Np, vo.gameNameWithVariation, jg, tp]), (0, Up.useEffect)((() => {
        null !== to && uo(Yp, to.ownGame)
      }), [to, Yp]);
      const Fg = !Yo && null === Qo;

      function Ag(pp) {
        (0, Lo.m)(vo.gameNameWithVariation, null !== pp && void 0 !== pp ? pp : null, "game_page", void 0 !== pp) || function(pp) {
          (0, Jo.g)();
          const op = void 0 === pp ? (0, zo.e)() : null;
          jo(null !== op && void 0 !== op ? op : (0, Vp.c)(vo.gameNameWithVariation, pp))
        }(pp)
      }(0, Up.useEffect)((() => {
        Fg && (0, Ep.navigateToHomePage)()
      }), [Fg]), (0, Up.useEffect)((() => {
        if (!1 === No.canCreateCustomLobbies) return;
        let pp = !0;
        return null !== No.showWorldsInsteadOfCustomLobbies && !1 === Np && (zg(!0), Pp.d.getFavouriteLobbies(tp).then((pp => {
          Bg(pp)
        })), Pp.d.getOpenCustomLobbies(tp, {
          gameNameWithVariation: No.showWorldsInsteadOfCustomLobbies ? "classic" : vo.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Ig,
          onlyFavouriteLobbies: "favourite" === Ig
        }).then((op => {
          pp && (0, rp.unstable_batchedUpdates)((() => {
            Dg(op), zg(!1)
          }))
        })).catch((op => {
          console.error("Failed to get open custom lobbies", op), pp && zg(!1)
        }))), () => {
          pp = !1
        }
      }), [Np, vo, Ig, No.showWorldsInsteadOfCustomLobbies, No.canCreateCustomLobbies, tp]);
      const yg = (0, Up.useCallback)((async pp => {
          try {
            if (!ag) return;
            ag.includes(pp) ? (Pp.d.unfavouriteLobby(tp, pp), Bg(ag.filter((op => op !== pp)))) : (Pp.d.favouriteLobby(tp, pp).catch((pp => {
              console.error("Failed to favourite lobby", pp)
            })), Bg([...ag, pp]))
          } catch (op) {
            console.error("Failed to like lobby", op)
          }
        }), [tp, ag]),
        sg = (null === Po || void 0 === Po ? void 0 : Po.schematicId) === (0, po.t)(Vo.gameNameWithVariation) ? Po : null,
        Jg = sg && (0, Lp.G)(Vo.gameNameWithVariation, (pp => Yp(pp)), sg);
      (0, hp.f)(sg && (0, Lp.y)(Vo.gameNameWithVariation, sg));
      const Lg = wp.featureFlags.canUseCustomLobbies && !0 === No.canCreateCustomLobbies;
      (0, Up.useEffect)((() => {
        Lg && (0, fp.i)()
      }), [Lg]);
      const kg = (0, mp.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, mp.jsx)(Wp, {
          gameNameWithVariation: vo.gameNameWithVariation
        })
      });
      return (0, mp.jsx)(mp.Fragment, {
        children: (0, mp.jsxs)("article", {
          className: Cp()("GameInformation", {
            GameInformationFadeIn: pg,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (qp = No.countdownInformation) || void 0 === qp ? void 0 : qp.type)
          }),
          children: [Jg && (0, mp.jsx)(vp.c, {
            meta: Jg
          }), (0, mp.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, mp.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, mp.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, mp.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, mp.jsx)("div", {
                  className: Cp()("GameInformationTopBackgroundImage", ap.j),
                  style: (0, ap.f)(og),
                  children: (0, mp.jsx)(ap.c, {
                    image: og
                  })
                })]
              }), (0, mp.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, mp.jsx)(Uo.e, {}), (0, mp.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, mp.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, mp.jsxs)("div", {
                      className: Cp()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: rg
                      }),
                      children: [No.badges.map((pp => (0, mp.jsx)(Zp.b, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${pp.type}`,
                        children: (0, mp.jsx)(sp.b, {
                          badge: pp
                        })
                      }, pp.type))), Yo && (0, mp.jsx)(Zp.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, mp.jsx)(yp.d, {
                          text: (0, Tp.cb)({
                            type: "playerCrafted"
                          })
                        })
                      }), No.category && (0, mp.jsx)(Zp.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, mp.jsx)(yp.d, {
                          text: [{
                            str: (0, Tp.fb)(No.category).toUpperCase()
                          }]
                        })
                      }), null !== No.ccu && (0, mp.jsxs)(Zp.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, mp.jsx)(Gp.e, {
                          name: "user"
                        }), (0, Io.H)(No.ccu), " online"]
                      }), null !== No.ownerSocialPreviewWithoutLocation && (0, mp.jsxs)(Zp.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, mp.jsx)("span", {
                          children: "Made by"
                        }), (0, mp.jsx)(Kp.g, {
                          playerSocialPreview: {
                            ...No.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), rg && (0, mp.jsxs)(Zp.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, mp.jsx)("span", {
                          children: "Made by"
                        }), (0, mp.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== No.favourites && (null !== No.isFavourite || Yo && !Eo) && (0, mp.jsx)(jp.B, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== bg.current && (bg.current = !0, null !== No.isFavourite)) {
                              const pp = (0, po.t)(vo.gameNameWithVariation);
                              let op;
                              No.isFavourite ? (op = -1, Pp.d.unfavouriteGame(tp, pp).catch((pp => {
                                console.error("Failed to get unfavourite game", pp)
                              })).finally((() => {
                                bg.current = !1
                              }))) : (op = 1, Pp.d.favouriteGame(tp, pp).catch((pp => {
                                console.error("Failed to get favourite game", pp)
                              })).finally((() => {
                                bg.current = !1
                              }))), Ko((pp => ({
                                ...pp,
                                isFavourite: !pp.isFavourite
                              }))), Ko((pp => ({
                                ...pp,
                                favourites: pp.favourites + op
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (kp = No.isFavourite) && void 0 !== kp && kp,
                        disabled: null === No.isFavourite,
                        className: Cp()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === No.isFavourite
                        })
                      }, null === No.isFavourite ? "pending" : "known"), Yo && !rg && wp.featureFlags.useSocialFeatures && !dg && (0, mp.jsx)(Fo.d, {
                        targetType: "customGame",
                        targetId: (0, po.t)(vo.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (tp.playerHasRank("developer") || tp.playerHasRank("admin") && dg) && (0, mp.jsxs)(jp.m, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          jo((0, Zo.q)((0, go.e)(vo.gameNameWithVariation, !0)))
                        },
                        children: [(0, mp.jsx)(Gp.e, {
                          name: "star-christmas"
                        }), " ", Yp("studio:viewInStudio")]
                      }), Yo && tp.playerHasRank("developer") && (0, mp.jsxs)(jp.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, bo.c)({
                            schematicId: (0, po.t)(vo.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, mp.jsx)(Gp.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Yo && tp.playerHasRank("developer") && (0, mp.jsxs)(jp.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          ep.NotificationProvider.showCustomPopup({
                            body: () => (0, mp.jsx)(io, {
                              schematicId: (0, po.t)(vo.gameNameWithVariation),
                              gameName: No.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, mp.jsx)(Gp.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Mp = No.countdownInformation) || void 0 === Mp ? void 0 : Mp.type) && (0, mp.jsxs)(Zp.b, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, mp.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, mp.jsx)(Ap.e, {
                            toTime: No.countdownInformation.countdownToTime
                          })]
                        }), (0, mp.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: No.countdownInformation.previewText
                        })]
                      })]
                    }, rg ? "pending" : "shown"), (0, mp.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, mp.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, mp.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [No.title, " ", No.variationTitle && (null === (np = ao.e[vo.gameNameWithVariation]) || void 0 === np ? void 0 : np.variationThumbnailUseBigRatio) && (0, mp.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: No.variationTitle
                          })]
                        })
                      }), No.listedVariations && No.listedVariations.length > 1 && (0, mp.jsx)("div", {
                        className: Cp()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Xp = ao.e[vo.gameNameWithVariation]) || void 0 === Xp ? void 0 : Xp.variationThumbnailUseBigRatio
                        }),
                        children: No.listedVariations.map((pp => {
                          var op, gp;
                          return (0, mp.jsxs)(xo, {
                            variation: pp,
                            isSelected: vo.gameNameWithVariation === pp,
                            children: [null !== xp && (0, mp.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, mp.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, mp.jsx)(Gp.e, {
                                  name: "user"
                                }), " ", (0, Io.H)(null !== (op = xp[pp]) && void 0 !== op ? op : 0)]
                              })
                            }), (0, mp.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Yp(null !== (gp = ao.e[pp].variationTitle) && void 0 !== gp ? gp : ao.e[pp].title)
                            }), (0, mp.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, lp.filterBadges)(ao.e[pp].badges).map((pp => (0, mp.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + pp.type,
                                children: (0, mp.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, mp.jsx)(sp.b, {
                                    badge: pp
                                  })
                                })
                              }, pp.type)))
                            })]
                          }, pp)
                        }))
                      })]
                    }), No.description && (0, mp.jsx)("p", {
                      className: "GameInformationDescription",
                      children: No.description
                    })]
                  }), (0, mp.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, mp.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Ug && (0, mp.jsx)(bp.d, {
                        tooltipInner: (0, mp.jsx)("div", {
                          children: Yp("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, mp.jsx)(jp.m, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            Ag(ig)
                          },
                          children: (0, mp.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, mp.jsx)(Gp.e, {
                              name: "play"
                            }), " ", Yp("homePage:rejoinLobbyNumber", {
                              number: ig
                            })]
                          })
                        })
                      }), Ug && Rg]
                    }), (0, mp.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Ug && Rg, (0, mp.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, mp.jsx)(Gp.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, mp.jsx)(ip.b, {
                          className: "JoinLobbyInput",
                          placeholderText: Yp("homePage:lobbyName"),
                          maxLength: Io.E,
                          domRef: Xo,
                          onValueChange: pp => {
                            pp = (0, Io.db)(pp), no(pp)
                          },
                          onEnter: () => {
                            Ag(Sg.target)
                          }
                        }), (0, mp.jsx)(jp.d, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            Ag(Sg.target)
                          },
                          children: (0, mp.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, mp.jsx)("span", {
                              children: Sg.label
                            }), null !== Sg.reserveLabel && (0, mp.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Sg.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, mp.jsxs)("section", {
                      className: Cp()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Cg
                      }),
                      children: [(0, mp.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, mp.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, mp.jsx)(Gp.e, {
                            name: "clock-rotate-left"
                          }), Cg && (0, mp.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Yp("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, mp.jsx)(Ao.d, {
                        lobbyGroups: [gg, Zg],
                        onLobbyClick: pp => {
                          Ag(pp)
                        },
                        keyPrefix: vo.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Vg && (0, mp.jsx)(Jp.d, {
                eventName: Vg,
                children: wo && !Yo && (0, mp.jsx)(Up.Suspense, {
                  fallback: null,
                  children: (0, mp.jsx)(wo, {
                    gameNameWithVariation: vo.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), No.description && (0, mp.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: No.description
              }), wo && null === Vg && !Yo && (0, mp.jsx)(Up.Suspense, {
                fallback: null,
                children: (0, mp.jsx)(wo, {
                  gameNameWithVariation: vo.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), Lg && (0, mp.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, mp.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, mp.jsxs)("div", {
                  className: Cp()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === No.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === No.showWorldsInsteadOfCustomLobbies && (0, mp.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, mp.jsx)(Gp.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, mp.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, mp.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Yp("game:worlds")]
                    })]
                  }), !1 === No.showWorldsInsteadOfCustomLobbies && (0, mp.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, mp.jsx)(Gp.e, {
                      name: "joystick"
                    }), (0, mp.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, mp.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Yp("homePage:customLobbies")]
                    })]
                  }), (0, mp.jsx)(jp.Y, {
                    onClick: () => {
                      lg("explore")
                    },
                    active: "explore" === Ig,
                    children: Yp("general:explore")
                  }), (0, mp.jsx)(jp.Y, {
                    onClick: () => {
                      lg("favourite")
                    },
                    active: "favourite" === Ig,
                    children: Yp("homePage:favouriteLobbies")
                  }), (0, mp.jsx)(jp.Y, {
                    onClick: () => {
                      lg("owned")
                    },
                    active: "owned" === Ig,
                    children: Yp("homePage:ownedLobbies")
                  })]
                }), (0, mp.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, mp.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, mp.jsx)(ro.e, {
                      label: "Create",
                      gameNameWithVariation: vo.gameNameWithVariation,
                      onClick: () => {
                        (0, fp.f)(vo.gameNameWithVariation)
                      }
                    }), !0 === Tg && (0, mp.jsx)(ro.i, {}), !1 === Tg && (0, mp.jsx)(Ro, {
                      customLobbies: Og,
                      favouriteLobbies: ag,
                      toggleLikeLobby: yg,
                      showReport: wp.featureFlags.useSocialFeatures && "owned" !== Ig
                    })]
                  }), kg]
                })]
              })
            })]
          }), !Lg && kg]
        })
      })
    }

    function xo(pp) {
      let {
        variation: op,
        isSelected: gp,
        children: Tp
      } = pp;
      const Bp = ao.e[op],
        lp = (0, Op.k)(op, (0, Op.o)(Bp)),
        bp = (0, zp.c)(lp),
        jp = (0, Dp.f)([(0, Op.h)(op, (0, Op.e)(Bp))]);
      return (0, mp.jsxs)(Zp.b, {
        as: Ep.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, Lp.y)(op),
        replace: !0,
        className: Cp()("GameInformationVariation", ap.j, {
          SelectedGameInformationVariation: gp
        }),
        onClick: pp => {
          if (!(0, tp.e)(pp)) return;
          const gp = (0, dp.h)(op);
          Ip.j.setItem(gp, op)
        },
        onMouseEnter: jp.start,
        onMouseLeave: jp.cancel,
        onFocus: jp.start,
        onBlur: jp.cancel,
        style: null !== bp.src ? {
          "--variation-art": `url(${bp.src})`
        } : void 0,
        children: [(0, mp.jsx)(ap.c, {
          image: bp
        }), Tp]
      })
    }
  },
  9112: (pp, op, gp) => {
    gp.d(op, {
      c: () => dp
    });
    var Zp = gp(64),
      Tp = gp(1954),
      zp = gp(2011),
      Op = gp(2958),
      Dp = gp(1437),
      ap = gp(1962),
      Bp = gp(1847),
      Ip = gp(1875),
      lp = gp(1396),
      bp = gp.n(lp),
      jp = gp(9105),
      qp = gp(1620);

    function Cp(pp) {
      let {
        info: op,
        className: gp
      } = pp;
      const {
        statusText: Zp,
        rowText: Tp
      } = (0, jp.g)();
      return (0, qp.jsxs)("div", {
        className: bp()("GameApprovalInfoDetails", gp),
        children: [(0, qp.jsxs)("div", {
          className: bp()("GameApprovalInfoSummary", op.overallPassed ? "Passed" : "Failed"),
          children: [(0, qp.jsx)(Ip.e, {
            name: op.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, qp.jsx)("span", {
            children: Zp(op.status)
          })]
        }), op.rows.length > 0 && (0, qp.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: op.rows.map((pp => {
            const {
              label: op,
              value: gp
            } = Tp(pp);
            return (0, qp.jsxs)("div", {
              className: bp()("GameApprovalInfoRow", pp.passed ? "Passed" : "Failed"),
              children: [(0, qp.jsx)(Ip.e, {
                name: pp.passed ? "check" : "xmark"
              }), (0, qp.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, qp.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: op
                }), null !== gp && (0, qp.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: gp
                })]
              })]
            }, pp.kind)
          }))
        })]
      })
    }
    var ip = gp(1521),
      Up = gp(1840),
      rp = gp(1655);

    function dp(pp) {
      Up.NotificationProvider.showCustomPopup({
        body: () => (0, qp.jsx)(Vp, {
          ...pp
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Vp(pp) {
      let {
        schematicId: op,
        canOverride: gp,
        onApprovalChanged: lp
      } = pp;
      const {
        t: bp
      } = (0, ip.D)(), {
        userContext: jp
      } = (0, Dp.d)(), Up = (0, Op.d)(), [dp, Vp] = (0, Zp.useState)(null), [vp, Sp] = (0, Zp.useState)(null), [Rp, Fp] = (0, Zp.useState)(!1), Ap = (0, Zp.useCallback)((() => {
        Sp(null), zp.d.getGameApprovalInfo(jp, op).then((pp => {
          Up.current && Vp(pp)
        })).catch((pp => {
          console.error("Failed to get game approval info", pp), Up.current && Sp(bp("studio:approvalLoadFailed"))
        }))
      }), [jp, op, Up, bp]);
      (0, Zp.useEffect)((() => {
        Ap()
      }), [Ap]);
      const yp = pp => {
        Rp || (Fp(!0), zp.d.setGameApproval(jp, op, pp).then((() => {
          null === lp || void 0 === lp || lp(), Up.current && Ap()
        })).catch((pp => {
          console.error("Failed to set game approval", pp)
        })).finally((() => {
          Up.current && Fp(!1)
        })))
      };
      return (0, qp.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, qp.jsx)(rp.b, {
          role: "heading",
          "aria-level": 1,
          children: bp("studio:approvalTitle")
        }), !dp && !vp && (0, qp.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, qp.jsx)(ap.d, {})
        }), vp && (0, qp.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: vp
        }), dp && (0, qp.jsxs)(qp.Fragment, {
          children: [(0, qp.jsx)(Cp, {
            info: dp
          }), gp && (0, qp.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== dp.manualOverride && (0, qp.jsx)(Bp.d, {
              tooltipInner: (0, qp.jsx)("div", {
                children: bp("studio:approvalApproveTooltip")
              }),
              children: (0, qp.jsxs)(Tp.m, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  yp(!0)
                },
                disabled: Rp,
                children: [(0, qp.jsx)(Ip.e, {
                  name: "check"
                }), " ", bp("studio:approvalApprove")]
              })
            }), !1 !== dp.manualOverride && (0, qp.jsx)(Bp.d, {
              tooltipInner: (0, qp.jsx)("div", {
                children: bp("studio:approvalDenyTooltip")
              }),
              children: (0, qp.jsxs)(Tp.T, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  yp(!1)
                },
                disabled: Rp,
                children: [(0, qp.jsx)(Ip.e, {
                  name: "xmark"
                }), " ", bp("studio:approvalDeny")]
              })
            }), null !== dp.manualOverride && (0, qp.jsx)(Bp.d, {
              tooltipInner: (0, qp.jsx)("div", {
                children: bp("studio:approvalClearOverrideTooltip")
              }),
              children: (0, qp.jsxs)(Tp.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  yp(null)
                },
                disabled: Rp,
                children: [(0, qp.jsx)(Ip.e, {
                  name: "arrows-rotate"
                }), " ", bp("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9105: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      g: () => Op
    });
    var Zp = gp(441),
      Tp = gp(1521);
    const zp = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Op() {
      const {
        t: pp,
        selectedLanguage: op
      } = (0, Tp.D)();
      return {
        statusText: op => pp(zp[op]),
        rowText: gp => {
          const zp = (pp, gp) => (0, Zp.bb)((0, Tp.o)(op.code, pp), 0, gp),
            Op = (op, gp) => null === gp ? op : pp("studio:approvalWithMinDays", {
              value: op,
              days: gp
            });
          switch (gp.kind) {
            case "ownerAccountAge": {
              const op = gp.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: pp("studio:approvalAccountAgeLabel"),
                value: Op(pp(op, {
                  age: zp(op, gp.accountAgeMs)
                }), gp.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: pp("studio:approvalSinceUnbannedLabel"), value: Op(zp("studio:approvalSinceUnbannedLabel", gp.sinceMs), gp.minDays)
              };
            case "reportHold": {
              const {
                detail: op
              } = gp;
              if (null === op) return {
                label: pp("studio:approvalUnderInvestigation"),
                value: null
              };
              const Zp = op.weightedReporters.toFixed(1),
                Tp = op.threshold.toFixed(1),
                Op = pp("studio:approvalReportHoldLabel", {
                  hours: op.windowHours
                });
              if (null === op.heldUntil) return {
                label: Op,
                value: pp("studio:approvalReportHoldValue", {
                  weightedReporters: Zp,
                  threshold: Tp
                })
              };
              const Dp = "studio:approvalReportHoldValueHeld";
              return {
                label: Op,
                value: pp(Dp, {
                  weightedReporters: Zp,
                  threshold: Tp,
                  time: zp(Dp, op.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Dp(pp) {
      return null === pp.manualOverride && pp.rows.some((pp => "reportHold" === pp.kind && !pp.passed))
    }
  },
  38401: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp
    });
    var Zp = gp(64),
      Tp = gp(6194);

    function zp() {
      const [pp, op] = (0, Zp.useState)(!1);
      return (0, Zp.useLayoutEffect)((() => {
        let pp = !0;
        return (0, Tp.f)().then((() => {
          pp && op(!0)
        })), () => {
          pp = !1
        }
      }), []), pp
    }
  },
  11974: (pp, op, gp) => {
    gp.d(op, {
      d: () => ip,
      f: () => Up
    });
    var Zp = gp(762),
      Tp = gp(937),
      zp = gp(792),
      Op = gp(1362),
      Dp = gp(421),
      ap = gp(2611),
      Bp = gp(3048),
      Ip = gp(2011),
      lp = gp(1840),
      bp = gp(1446),
      jp = gp(11970),
      qp = gp(2023),
      Cp = gp(2050);

    function ip(pp, op) {
      const gp = !0 === op.debugResult.gameRefused,
        zp = gp || op.code === Zp.o.REQUEST_TO_MATCHMAKING ? (0, jp.o)(op.message) : null;
      if (null !== zp) return vp(pp, pp((0, jp.t)(zp)), pp(jp.q[zp])), !0;
      if (gp) return async function(pp) {
        const {
          gameNameWithVariation: op,
          lobbyName: gp,
          shownLobbyName: Zp
        } = ap.gameBridge.latest("connectedGame"), Tp = "classic" === op && (0, Dp.u)(gp) ? Zp : await (0, Bp.e)(pp, op, gp);
        return "" !== Tp ? pp("general:cantJoinGame", {
          game: Tp
        }) : pp("general:cantJoinThisGame")
      }(pp).then((gp => {
        vp(pp, gp, op.message)
      })), !0;
      const {
        joinFailure: Op
      } = op.debugResult, Ip = "refused" === (null === Op || void 0 === Op ? void 0 : Op.at) ? Op.code : null;
      return Ip === Tp.d.reviewLobbyEmpty.code ? (vp(pp, pp("general:cantJoinThisGame"), Tp.d.reviewLobbyEmpty.text), !0) : Ip === Tp.d.schematicNotPublished.code ? (async function(pp, op) {
        const gp = rp(),
          Zp = await Vp(gp);
        if (null === Zp || Zp.gamePublished || !await async function(pp) {
            const op = await bp.userContextManager.getCurrentUserContext();
            return !op.playerHasRank("developer") || op.getPlayerName() === pp.owner.name
          }(Zp)) return void vp(pp, pp("general:cantJoinThisGame"), op);
        await dp(pp, "rocket-launch", pp("studio:gameNotPublishedTitle", {
          game: Zp.name
        }), pp("studio:publishInStudio"), gp)
      }(pp, op.message), !0) : (Ip === Tp.d.schematicBanned.code || Ip === Tp.d.customGameTakenDown.code) && (Vp(rp()).then((op => {
        Up(pp, op)
      })), !0)
    }

    function Up(pp, op) {
      !0 !== (null === op || void 0 === op ? void 0 : op.takenDown) ? vp(pp, pp("general:cantJoinThisGame"), Tp.d.customGameTakenDown.text) : dp(pp, "lock", pp("studio:gameTakenDownTitle", {
        game: op.name
      }), pp("studio:viewInStudio"), op.schematicId)
    }

    function rp() {
      return (0, zp.t)(ap.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function dp(pp, op, gp, Zp, Tp) {
      !0 === await lp.NotificationProvider.showPromptPopup({
        icon: op,
        title: gp,
        confirmText: Zp,
        cancelText: pp("general:cancel")
      }).getResult() && (0, qp.navigatePreserveSearch)((0, Cp.q)((0, Op.c)(Tp), "manage"))
    }
    async function Vp(pp) {
      try {
        return await Ip.d.getGame(await bp.userContextManager.getCurrentUserContext(), pp, !0)
      } catch (op) {
        return (0, Ip.f)(op) || console.error(`Failed to get game ${pp}`, op), null
      }
    }

    function vp(pp, op, gp) {
      lp.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: op,
        subtitle: gp,
        confirmText: pp("general:ok"),
        cancelText: ""
      })
    }
  },
  11970: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      g: () => ap,
      k: () => Op,
      m: () => Ip,
      o: () => lp,
      q: () => jp,
      t: () => bp
    });
    var Zp = gp(937),
      Tp = gp(6752);

    function zp(pp) {
      return Op(pp) === Zp.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Op(pp) {
      return "object" === typeof pp && null !== pp ? pp.code : void 0
    }
    const Dp = new Set([Zp.d.failedConnectionArgs.code, Zp.d.failedConnectionArgs2.code, Zp.d.failedConnectionArgs4.code, Zp.d.failedConnectionArgs5.code]);

    function ap(pp) {
      return "refused" === (null === pp || void 0 === pp ? void 0 : pp.at) && Dp.has(pp.code)
    }
    let Bp = 0;

    function Ip() {
      return Bp++, 1 === Bp ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function lp(pp) {
      var op;
      return null !== (op = Object.keys(Tp.e).find((op => Tp.e[op] === pp))) && void 0 !== op ? op : null
    }

    function bp(pp) {
      return "notWhitelisted" === pp ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const jp = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41027: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      h: () => Zp
    });
    const Zp = "skyblockSkills",
      Tp = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);