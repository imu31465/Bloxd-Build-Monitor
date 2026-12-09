export const id = 149;
export const ids = [149];
export const modules = {
  40192: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => wp
    });
    var Lt = ht(424),
      Rt = ht(4685),
      At = ht(4649),
      bt = ht(4701),
      Ut = ht(5950),
      Gt = ht(1418),
      et = ht(39),
      kt = ht(2169),
      mt = ht(1646),
      Tt = ht(1762),
      Ot = ht(1330),
      rt = ht.n(Ot),
      ft = ht(2084),
      Kt = ht(64),
      it = ht(77),
      qt = ht(2767),
      ot = ht(118),
      It = ht(1964),
      Qt = ht(1345),
      Yt = ht(5796),
      Bt = ht(6481),
      Dt = ht(4252),
      Mt = ht(2353),
      Ct = ht(5929),
      jt = ht(2183),
      lt = ht(1823),
      Xt = ht(4536),
      st = ht(3748),
      dt = ht(1771),
      Wt = ht(4466),
      ut = ht(4587),
      Pt = ht(1504);
    const gt = 15e3,
      Ft = 2500;

    function nt(tt) {
      var pt;
      let {
        eventName: ht,
        children: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), At = jt.e[ht], [bt, Ut] = (0, Kt.useState)((() => Date.now() >= At.endsAt.getTime())), [et, kt] = (0, Kt.useState)("overall"), mt = function(tt, pt) {
        const {
          userContext: ht,
          isUserContextUpdating: Lt
        } = (0, Qt.d)(), Rt = `${tt}:${pt}`, [At, bt] = (0, Kt.useState)({
          requestKey: Rt,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Kt.useEffect)((() => {
          if (Lt) return;
          let At, Ut = !1;
          const Gt = async () => {
            if ("visible" === document.visibilityState) try {
              const Lt = await lt.d.getGameEventLeaderboard(ht, {
                event: tt,
                scope: pt
              });
              Ut || bt({
                requestKey: Rt,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Lt
                }
              })
            } catch {
              Ut || bt((tt => tt.requestKey === Rt && "loaded" === tt.leaderboard.status ? tt : {
                requestKey: Rt,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Ut || (At = setTimeout(Gt, gt))
          };
          return Gt(), () => {
            Ut = !0, clearTimeout(At)
          }
        }), [tt, pt, Rt, ht, Lt]), At.requestKey === Rt ? At.leaderboard : {
          status: "loading"
        }
      }(ht, et), Tt = function(tt) {
        const pt = (0, Kt.useRef)(null),
          ht = (0, Kt.useRef)(0),
          Lt = (0, Kt.useRef)(),
          [Rt, At] = (0, Kt.useState)({});
        return (0, Kt.useEffect)((() => {
          const Rt = null === tt || void 0 === tt ? void 0 : tt.entries;
          if (!Rt) return;
          const bt = new Map(Rt.map((tt => [tt.player.name, tt.value]))),
            Ut = pt.current;
          if (pt.current = bt, null === Ut) return;
          const Gt = {};
          for (const [tt, pt] of bt) {
            const Lt = Ut.get(tt);
            void 0 !== Lt && pt > Lt && (Gt[tt] = {
              amount: pt - Lt,
              key: ht.current++
            })
          }
          0 !== Object.keys(Gt).length && (At(Gt), clearTimeout(Lt.current), Lt.current = setTimeout((() => {
            At({})
          }), Ft))
        }), [tt]), (0, Kt.useEffect)((() => () => {
          clearTimeout(Lt.current)
        }), []), Rt
      }("loaded" === mt.status ? mt.leaderboard : null), Ot = function(tt) {
        const [pt, ht] = (0, Kt.useState)(null), Lt = "loaded" === tt.status ? tt.leaderboard.goalProgress : void 0;
        return (0, Kt.useEffect)((() => {
          Lt && ht(Lt)
        }), [Lt]), pt
      }(mt), ft = st.h[`profileEffect_${At.prizePack}`], it = ft ? null : (0, Xt.e)(At.prizePack);
      if (bt) return null;
      const qt = "loaded" === mt.status ? mt.leaderboard : null,
        ot = null !== (pt = null === qt || void 0 === qt ? void 0 : qt.entries) && void 0 !== pt ? pt : null,
        It = null !== qt && void 0 !== qt && qt.own && null !== ot && !ot.some((tt => tt.isOwn)) ? qt.own : null;
      return (0, Pt.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, Pt.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, Pt.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Pt.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Pt.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Pt.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Rt("gameEvents:live")]
              }), (0, Pt.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Rt("gameEvents:endsIn"), (0, Pt.jsx)(Dt.e, {
                  toTime: At.endsAt,
                  onReachEndOfCountdown: () => {
                    Ut(!0)
                  }
                })]
              })]
            }), (0, Pt.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Rt(At.titleKey)
            }), (0, Pt.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Pt.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(ft || it) && (0, Pt.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [ft && (0, Pt.jsx)(ft, {}), it && (0, Pt.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: it,
                    alt: ""
                  })]
                }), (0, Pt.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Pt.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Rt("gameEvents:prize")
                  }), (0, Pt.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Rt(At.prizeNameKey)
                  })]
                })]
              }), (0, Pt.jsx)(vt, {
                event: At,
                progress: Ot
              })]
            })]
          }), (0, Pt.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Pt.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Pt.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Rt(At.leaderboard.titleKey)
              }), (0, Pt.jsx)(ut.c, {
                ariaLabel: Rt("gameEvents:leaderboardScope"),
                options: jt.c.map((tt => ({
                  value: tt,
                  label: Rt(`gameEvents:${tt}Scope`)
                }))),
                value: et,
                onChange: kt
              })]
            }), "loading" === mt.status && (0, Pt.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Pt.jsx)(dt.b, {})
            }), ("unavailable" === mt.status || "loaded" === mt.status && null === ot) && (0, Pt.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Rt("gameEvents:leaderboardUnavailable")
            }), null !== ot && 0 === ot.length && (0, Pt.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Rt("friends" === et ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== ot && ot.length > 0 && (0, Pt.jsx)("ol", {
              className: "GameEventPanelRows",
              children: ot.map((tt => {
                const pt = Tt[tt.player.name];
                return (0, Pt.jsxs)("li", {
                  className: rt()("GameEventPanelRow", {
                    GameEventPanelRowOwn: tt.isOwn,
                    GameEventPanelRowTop: tt.rank <= 3
                  }),
                  children: [(0, Pt.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", tt.rank]
                  }), (0, Pt.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Pt.jsx)(Wt.d, {
                      playerSocialPreview: {
                        ...tt.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== pt && (0, Pt.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", pt.amount.toLocaleString()]
                  }, pt.key), (0, Pt.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: tt.value.toLocaleString()
                  })]
                }, tt.player.name)
              }))
            }), It && (0, Pt.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Pt.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", It.rank.toLocaleString()]
              }), (0, Pt.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Rt("gameEvents:yourPlace")
              }), (0, Pt.jsx)("span", {
                className: "GameEventPanelScore",
                children: It.value.toLocaleString()
              })]
            })]
          }), Lt]
        })
      })
    }

    function vt(tt) {
      let {
        event: pt,
        progress: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)(), Rt = null !== ht && pt.prizeGoals.some(((tt, pt) => ht[pt] >= tt.target));
      let At = 1 === pt.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Rt && (At = "gameEvents:prizeEarned"), (0, Pt.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Pt.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Lt(At)
        }), (0, Pt.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: pt.prizeGoals.map(((tt, pt) => {
            const Rt = null === ht ? null : Math.min(ht[pt], tt.target);
            return (0, Pt.jsxs)(Kt.Fragment, {
              children: [pt > 0 && (0, Pt.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Lt("gameEvents:goalsOr")
              }), (0, Pt.jsxs)("div", {
                className: rt()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Rt === tt.target
                }),
                children: [(0, Pt.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Lt(tt.labelKey)
                }), (0, Pt.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Pt.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Rt && void 0 !== Rt ? Rt : 0) / tt.target * 100 + "%"
                    }
                  }), null !== Rt && (0, Pt.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Rt.toLocaleString(), " / ", tt.target.toLocaleString()]
                  })]
                })]
              })]
            }, tt.board)
          }))
        })]
      })
    }
    var Zt = ht(1880),
      yt = ht(1951),
      Nt = ht(1317),
      wt = ht(1210),
      xt = ht(5911);

    function Ht(tt) {
      let {
        gameNameWithVariation: pt
      } = tt;
      const ht = (0, Zt.A)(pt),
        [Lt, Rt] = (0, Kt.useState)(null);
      if ((0, Kt.useEffect)((() => {
          if (!ht) return;
          let tt = !0;
          return (0, yt.h)(ht).then((pt => {
            tt && Rt(pt)
          })).catch((tt => {
            console.error(`Failed to load the page copy for ${ht.name}`, tt)
          })), () => {
            tt = !1
          }
        }), [ht]), !ht || !Lt || Lt.name !== ht.name) return null;
      const At = (0, yt.e)(Lt),
        bt = new Set((0, Nt.e)((0, wt.o)()).map((tt => (0, Zt.u)(tt)))),
        Ut = Lt.similarGames.filter((tt => bt.has((0, Zt.u)(tt))));
      return (0, Pt.jsx)("div", {
        className: "GamePageContent",
        children: (0, Pt.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Pt.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Pt.jsx)("h2", {
              children: At.whatIs
            }), Lt.whatIs.map((tt => (0, Pt.jsx)("p", {
              children: tt
            }, tt)))]
          }), (0, Pt.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Pt.jsx)("h2", {
              children: At.howToPlay
            }), Lt.howToPlay.map((tt => (0, Pt.jsx)("p", {
              children: tt
            }, tt)))]
          }), (0, Pt.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Pt.jsx)("h2", {
              children: At.features
            }), (0, Pt.jsx)("ul", {
              children: Lt.features.map((tt => (0, Pt.jsx)("li", {
                children: tt
              }, tt)))
            })]
          }), (0, Pt.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Pt.jsx)("h2", {
              children: At.tips
            }), (0, Pt.jsx)("ul", {
              children: Lt.tips.map((tt => (0, Pt.jsx)("li", {
                children: tt
              }, tt)))
            })]
          }), (0, Pt.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Pt.jsx)("h2", {
              children: At.faq
            }), Lt.faq.map((tt => {
              let {
                question: pt,
                answer: ht
              } = tt;
              return (0, Pt.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Pt.jsx)("h3", {
                  children: pt
                }), (0, Pt.jsx)("p", {
                  children: ht
                })]
              }, pt)
            }))]
          }), Ut.length > 0 && (0, Pt.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Pt.jsx)("h2", {
              children: At.similarGames
            }), (0, Pt.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Ut.map((tt => (0, Pt.jsx)("li", {
                children: (0, Pt.jsx)(xt.g, {
                  source: {
                    type: "game",
                    gameNameWithVariation: tt
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, tt)))
            })]
          })]
        })
      })
    }
    var Vt = ht(1679),
      ct = ht(97),
      zt = ht(1348),
      Et = ht(37515),
      St = ht(2039),
      Jt = ht(1857),
      tp = ht(1847),
      pp = ht(1961),
      hp = ht(1782),
      Lp = ht(1631),
      Rp = ht(2742),
      Ap = ht(750),
      bp = ht(741),
      Up = ht(432),
      Gp = ht(1300),
      ep = ht(1874),
      kp = ht(4293),
      mp = ht(22),
      Tp = ht(4160),
      Op = ht(123),
      rp = ht(4142),
      fp = ht(417),
      Kp = ht(8880),
      ip = ht(2680);

    function qp(tt) {
      let {
        preview: pt,
        isBroken: ht
      } = tt;
      const Lt = null === pt ? null : (0, At.h)(pt, "small"),
        bt = (0, Rt.d)(null !== Lt && void 0 !== Lt ? Lt : At.r);
      return null === pt ? (0, Pt.jsx)("div", {
        className: rt()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: ht
        }),
        children: (0, Pt.jsx)(Vt.e, {
          name: ht ? "triangle-exclamation" : "star"
        })
      }) : (0, Pt.jsx)("div", {
        className: rt()("FeaturedGamesPopupSlotThumbnail", Ut.l),
        style: (0, Ut.h)(bt),
        role: "img",
        "aria-label": pt.name,
        children: (0, Pt.jsx)(Ut.e, {
          image: bt
        })
      })
    }

    function op(tt) {
      let {
        schematicId: pt,
        gameName: ht
      } = tt;
      const {
        userContext: Rt
      } = (0, Qt.d)(), At = (0, ip.d)(), [bt, Ut] = (0, Kt.useState)(null), [Gt, et] = (0, Kt.useState)(null), [kt, mt] = (0, Kt.useState)(!1), Ot = (0, Kt.useCallback)((() => {
        et(null), lt.d.getFeaturedGames(Rt).then((tt => {
          At.current && Ut(tt.slots)
        })).catch((tt => {
          console.error("Failed to get featured games", tt), At.current && et("Failed to load featured games")
        }))
      }), [Rt, At]);
      (0, Kt.useEffect)((() => {
        Ot()
      }), [Ot]);
      const rt = (tt, pt) => {
        kt || (mt(!0), lt.d.setFeaturedGame(Rt, tt, pt).then((() => {
          At.current && Ot()
        })).catch((tt => {
          console.error("Failed to set featured game", tt), At.current && et("Failed to update the featured slot")
        })).finally((() => {
          At.current && mt(!1)
        })))
      };
      return (0, Pt.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Pt.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !bt && !Gt && (0, Pt.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Pt.jsx)(dt.b, {})
        }), Gt && (0, Pt.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Gt
        }), bt && (0, Pt.jsxs)(Pt.Fragment, {
          children: [(0, Pt.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: bt.map((tt => {
              const ht = tt.schematicId === pt,
                Rt = null === tt.schematicId,
                {
                  categoryGroup: At
                } = Lt.V[tt.slotId];
              return (0, Pt.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Pt.jsx)(qp, {
                  preview: tt.preview,
                  isBroken: !Rt
                }), (0, Pt.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Pt.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Lt.tb)(At), " \xb7 position", " ", (0, Lt.Z)(tt.slotId, Lt.Xb) + 1, " of", " ", (0, Lt.Ub)(At, Lt.Xb)]
                  }), Rt && (0, Pt.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Rt && null !== tt.preview && (0, Pt.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: tt.preview.name
                  }), !Rt && null === tt.preview && (0, Pt.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Pt.jsx)(Vt.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Pt.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Rt && (0, Pt.jsxs)(Tt.q, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      rt(tt.slotId, pt)
                    },
                    disabled: kt,
                    children: [(0, Pt.jsx)(Vt.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !Rt && !ht && (0, Pt.jsxs)(Tt.S, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      rt(tt.slotId, pt)
                    },
                    disabled: kt,
                    children: [(0, Pt.jsx)(Vt.e, {
                      name: "star"
                    }), " Replace"]
                  }), !Rt && (0, Pt.jsxs)(Tt.J, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      rt(tt.slotId, null)
                    },
                    disabled: kt,
                    children: [(0, Pt.jsx)(Vt.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, tt.slotId)
            }))
          }), (0, Pt.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var Ip = ht(6705),
      Qp = ht(6514),
      Yp = ht(5821);
    const Bp = 8,
      Dp = 12;

    function Mp(tt) {
      let {
        customLobbies: pt,
        favouriteLobbies: ht,
        toggleLikeLobby: Lt,
        showReport: Rt
      } = tt;
      const [At, bt] = (0, Kt.useState)(Bp);
      return (0, Kt.useEffect)((() => {
        if (At >= pt.length) return;
        let tt = !0;
        return (0, Yp.g)().then((() => {
          tt && bt(At + Dp)
        })), () => {
          tt = !1
        }
      }), [At, pt.length]), (0, Pt.jsx)(Pt.Fragment, {
        children: pt.slice(0, At).map((tt => (0, Pt.jsx)(Qp.d, {
          customLobby: tt,
          favouriteLobbies: ht,
          toggleLikeLobby: Lt,
          showReport: Rt
        }, tt.name)))
      })
    }
    var Cp = ht(6517),
      jp = ht(6538),
      lp = ht(6492),
      Xp = ht(5983),
      sp = ht(6668),
      dp = ht(2765),
      Wp = ht(1994);
    var Pp = ht(11615);
    var gp = ht(396);
    const Fp = {
      skyblock: [ht(40199).e]
    };
    var np = ht(723);
    const vp = {
      listedVariations: null,
      backgroundImage: At.r,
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

    function Zp(tt, pt) {
      const ht = Op.i[tt.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, At.h)(tt, "large"),
        badges: [],
        category: tt.gameCategory,
        title: void 0 !== (null === ht || void 0 === ht ? void 0 : ht.title) ? pt(ht.title) : tt.name,
        variationTitle: null,
        description: void 0 !== (null === ht || void 0 === ht ? void 0 : ht.description) ? pt(ht.description) : tt.description,
        ownerSocialPreviewWithoutLocation: "owner" in tt ? tt.owner : null,
        ccu: tt.ccu,
        favourites: tt.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in tt ? tt.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function yp(tt) {
      var pt, ht, Lt;
      return null !== (pt = null !== (ht = (0, gp.l)() ? function(tt) {
        for (const [pt, ht] of Object.entries(Fp)) {
          const Lt = [pt, ...ht.map((tt => (0, Up.cc)(pt, tt)))];
          if (Lt.includes(tt)) return Lt
        }
        return null
      }(tt) : null) && void 0 !== ht ? ht : null === (Lt = Op.d[tt]) || void 0 === Lt ? void 0 : Lt.listedVariations) && void 0 !== pt ? pt : null
    }
    const Np = (0, rp.e)() ? (0, Kt.lazy)((() => Promise.all([ht.e(287), ht.e(350), ht.e(286), ht.e(297), ht.e(262)]).then((() => ht(55351))))) : null;

    function wp() {
      const {
        gameNameWithVariation: tt
      } = (0, Jt.w)();
      if ((0, Kt.useEffect)(Xp.j, []), tt && (0, Ap.p)(tt)) return (0, Pt.jsx)(xp, {
        urlId: tt
      }, tt);
      const pt = tt && (0, bp.j)(tt) ? tt : "firstParty";
      return (0, Pt.jsx)(Vp, {}, pt)
    }

    function xp(tt) {
      let {
        urlId: pt
      } = tt;
      const {
        t: ht
      } = (0, Gt.A)(), {
        userContext: Lt,
        isUserContextUpdating: Rt
      } = (0, Qt.d)(), At = (0, Kt.useMemo)((() => (0, St.g)(pt)), [pt]);
      (0, Kt.useMemo)((() => {
        if (null === At) return;
        const tt = zt.userContextManager.peekCurrentUserContext();
        (null !== tt ? lt.d.getGame(tt, At.schematicId) : zt.userContextManager.getCurrentUserContext().then((tt => lt.d.getGame(tt, At.schematicId)))).catch((tt => {
          null === (0, lt.i)(tt) && console.error(`Failed to get the custom game ${At.schematicId}`, tt), (0, St.f)(pt)
        }))
      }), [At, pt]);
      const [bt, Ut] = (0, Kt.useState)(null), et = (0, Et.b)();
      (0, Kt.useEffect)((() => {
        if (null !== At || Rt) return;
        let tt = !0;
        return lt.d.getGameByUrlId(Lt, pt).then((Lt => {
          tt && (Lt.takenDown ? Hp(ht, Lt) : Ut({
            urlId: pt,
            game: Lt
          }))
        })).catch((Lt => {
          const Rt = null !== (0, lt.i)(Lt);
          Rt || console.error(`Failed to find the custom game with urlId ${pt}`, Lt), tt && (Rt ? Hp(ht, null) : (0, tp.navigateToHomePage)())
        })), () => {
          tt = !1
        }
      }), [pt, At, Rt, Lt, ht]);
      const kt = null !== At && void 0 !== At ? At : (null === bt || void 0 === bt ? void 0 : bt.urlId) === pt ? bt.game : null;
      return null === kt ? (0, Pt.jsx)(dt.b, {}) : et ? (0, Pt.jsx)(Vp, {
        gameNameWithVariation: (0, bp.t)(kt.schematicId),
        knownCustomGame: kt
      }, kt.schematicId) : null
    }

    function Hp(tt, pt) {
      (0, tp.navigateToHomePage)(), (0, Pp.f)(tt, pt)
    }

    function Vp(tt) {
      var pt, ht, bt, Ot, jt, Xt, st, dt;
      let {
        gameNameWithVariation: ut,
        knownCustomGame: gt = null
      } = tt;
      const {
        t: Ft
      } = (0, Gt.A)();
      (0, Tp.i)();
      const vt = (0, Tp.p)(),
        {
          userContext: yt,
          isUserContextUpdating: Nt
        } = (0, Qt.d)(),
        wt = (0, lp.e)(),
        xt = (0, tp.useNavigatePreserveSearch)(),
        zt = (0, Jt.w)(),
        Et = (0, Kt.useMemo)((() => ut ? {
          gameNameWithVariation: ut
        } : zt), [ut, zt]),
        St = (0, kp.q)(Et),
        hp = (0, Kt.useMemo)((() => {
          const tt = function(tt) {
            var pt, ht;
            const Lt = yp(tt);
            if (!Lt || 0 === Lt.length || Lt.includes(tt)) return tt;
            const Rt = et.g.getItem((0, qt.o)(tt));
            if (Rt && Lt.includes(Rt)) return Rt;
            return null !== (pt = null === (ht = Op.d[tt]) || void 0 === ht ? void 0 : ht.defaultListedVariation) && void 0 !== pt ? pt : Lt[0]
          }(St.gameNameWithVariation);
          return tt === St.gameNameWithVariation ? St : {
            ...St,
            gameNameWithVariation: tt
          }
        }), [St]);
      (0, Kt.useEffect)((() => {
        const tt = St.gameNameWithVariation;
        hp.gameNameWithVariation !== tt && tt !== (0, Up.gc)(tt) && xt((0, Zt.v)(hp.gameNameWithVariation), {
          replace: !0
        })
      }), [hp.gameNameWithVariation, St.gameNameWithVariation, xt]);
      const Ap = (0, dp.l)({
        kind: "play",
        gameNameWithVariation: hp.gameNameWithVariation,
        lobbyName: null
      });
      var rp;
      rp = St.gameNameWithVariation, (0, Kt.useEffect)((() => (Wp.c.setViewingGame(rp), () => {
        Wp.c.setViewingGame(null)
      })), [rp]);
      const [ip, qp] = (0, Kt.useState)(""), Yp = Kt.useRef(null), [Bp, Dp] = (0, Kt.useState)(), Xp = (0, bp.j)(hp.gameNameWithVariation), Pp = (0, Kt.useMemo)((() => Xp ? null : function(tt, pt, ht) {
        var Lt, Rt;
        const bt = Op.d[tt];
        return (0, np.I)(bt) ? null : {
          listedVariations: yp(tt),
          backgroundImage: (0, At.k)(tt, (0, At.e)(bt)),
          badges: (0, kt.filterBadges)(bt.badges),
          category: bt.type,
          title: ht(bt.title),
          variationTitle: bt.variationTitle ? ht(bt.variationTitle) : null,
          description: ht(bt.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== pt ? null !== (Lt = pt[tt]) && void 0 !== Lt ? Lt : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: bt.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: bt.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Rt = bt.canCreateCustomLobbies) || void 0 === Rt || Rt,
          countdownInformation: (0, qt.k)(tt)
        }
      }(hp.gameNameWithVariation, vt, Ft)), [Xp, hp.gameNameWithVariation, vt, Ft]), [gp, Fp] = (0, Kt.useState)(!1), [wp, xp] = (0, Kt.useState)(null), [Vp, zp] = (0, Kt.useState)((() => gt ? Zp(gt, Ft) : vp)), ap = null !== Pp && void 0 !== Pp ? Pp : Vp, [Ep] = (0, Kt.useState)(ap === vp), Sp = (0, Rt.d)(ap.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: Jp,
        recentlyPlayedCustomLobbies: th
      } = (0, Kt.useMemo)((() => function(tt, pt, ht, Lt) {
        var Rt;
        const At = tt => {
            const ht = (0, bp.o)(tt),
              Lt = pt.find((pt => "custom" === pt.type ? pt.schematicId === ht : pt.gameNameWithVariation === tt));
            return Lt ? [...Lt.recentLobbies] : []
          },
          bt = (0, kt.getRecentGameNameWithVariationLobbiesKey)(tt),
          Ut = null !== (Rt = et.g.getItem(bt)) && void 0 !== Rt ? Rt : [],
          Gt = [...At(tt), ...Ut],
          mt = [];
        for (const et of Gt)(0, fp.H)(et) && !mt.includes(et) && mt.push(et);
        let Tt = Gt;
        if (ht) {
          const tt = At("classic_worlds"),
            pt = Gt.filter((pt => !tt.includes(pt)));
          Tt = [...tt, ...pt]
        }
        const Ot = [],
          rt = !1 === Lt ? [] : Tt;
        for (const et of rt)(0, fp.H)(et) || Ot.includes(et) || Ot.push(et);
        return {
          recentlyPlayedPublicLobbies: mt,
          recentlyPlayedCustomLobbies: Ot
        }
      }(hp.gameNameWithVariation, wt, ap.showWorldsInsteadOfCustomLobbies, ap.canCreateCustomLobbies)), [hp.gameNameWithVariation, wt, ap.showWorldsInsteadOfCustomLobbies, ap.canCreateCustomLobbies]), [ph, hh] = (0, Kt.useState)(!0), [Lh, Rh] = (0, Kt.useState)([]), [Ah, bh] = (0, Kt.useState)(null), [Uh, Gh] = (0, Kt.useState)("explore"), eh = (0, Kt.useRef)(!1), kh = (0, Kt.useCallback)((tt => {
        (0, it.unstable_batchedUpdates)((() => {
          Dp(tt), zp((pt => ({
            ...Zp(tt, Ft),
            isFavourite: pt.isFavourite
          })))
        }))
      }), [Ft]);
      (0, Kt.useEffect)((() => {
        null === mp.b.get("gameEntrySource") && (0, mp.k)("gameInformationPageDirect")
      }), []);
      const mh = (0, Kt.useRef)(null);
      (0, Kt.useEffect)((() => {
        const tt = tt => {
            mh.current = tt.target instanceof Element ? tt.target.closest("a, button") : null
          },
          pt = tt => {
            "Tab" === tt.key && (mh.current = null)
          };
        return document.addEventListener("pointerdown", tt, !0), document.addEventListener("keydown", pt, !0), () => {
          document.removeEventListener("pointerdown", tt, !0), document.removeEventListener("keydown", pt, !0)
        }
      }), []), (0, Yt.e)("Enter", (tt => {
        const pt = tt.target instanceof Element ? tt.target : null;
        if (tt.defaultPrevented || null !== pt && void 0 !== pt && pt.closest("input, textarea, select")) return;
        const ht = null === pt || void 0 === pt ? void 0 : pt.closest("a, button");
        ht && ht !== mh.current || (tt.preventDefault(), Yh())
      })), (0, Bt.c)(tp.navigateToHomePage);
      const Th = Jp.length > 0 || th.length > 0,
        Oh = Jp[0],
        rh = Ap.asksLeader || !ap.useRejoinLastLobbyButton || 0 === Jp.length,
        fh = Xp && null === ap.ownerSocialPreviewWithoutLocation,
        Kh = yt.getPlayerName() === (null === Bp || void 0 === Bp || null === (pt = Bp.owner) || void 0 === pt ? void 0 : pt.name),
        ih = null !== (ht = null === (bt = ap.badges.find((tt => "event" === tt.type))) || void 0 === bt ? void 0 : bt.event) && void 0 !== ht ? ht : null,
        qh = rh ? Tt.m : Tt.e,
        oh = function(tt, pt, ht, Lt) {
          const Rt = void 0 === pt || ht ? null : Lt("homePage:rejoinLobbyNumber", {
            number: pt
          });
          return tt.length > 0 ? {
            target: tt,
            label: Lt("general:join"),
            reserveLabel: Rt
          } : {
            target: pt,
            label: null !== Rt && void 0 !== Rt ? Rt : Lt("general:join"),
            reserveLabel: null
          }
        }(ip, Oh, !rh, Ft),
        Ih = (0, Pt.jsx)(mt.d, {
          tooltipInner: (0, Pt.jsx)("div", {
            children: Ft("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Pt.jsx)(qh, {
            className: "GameInformationButton",
            padDefaultFocus: rh,
            showPress: !0,
            disabled: Ap.requested,
            onClick: () => {
              Yh()
            },
            children: (0, Pt.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [rh && !Ap.requested && (0, Pt.jsxs)(Pt.Fragment, {
                children: [(0, Pt.jsx)(Vt.e, {
                  name: "play"
                }), " "]
              }), (0, dp.b)(Ft, Ap, "homePage:quickPlay")]
            })
          })
        });
      (0, Kt.useEffect)((() => {
        if (!Xp || Nt) return;
        let tt = !0;
        const pt = (0, bp.o)(hp.gameNameWithVariation);
        return lt.d.getGame(yt, pt).then((pt => {
          tt && (pt.takenDown ? xp({
            ownGame: pt
          }) : kh(pt))
        })).catch((pt => {
          const ht = null !== (0, lt.i)(pt);
          ht || console.error("Failed to get Custom Game information", pt), tt && (ht ? xp({
            ownGame: null
          }) : (0, tp.navigateToHomePage)())
        })), lt.d.getFavouriteGames(yt).then((ht => {
          tt && zp((tt => ({
            ...tt,
            isFavourite: ht.includes(pt)
          })))
        })).catch((pt => {
          console.error("Failed to get favourite games", pt), tt && Fp(!0)
        })), () => {
          tt = !1
        }
      }), [Xp, Nt, hp.gameNameWithVariation, kh, yt]), (0, Kt.useEffect)((() => {
        null !== wp && Hp(Ft, wp.ownGame)
      }), [wp, Ft]);
      const Qh = !Xp && null === Pp;

      function Yh(tt) {
        (0, dp.i)(hp.gameNameWithVariation, null !== tt && void 0 !== tt ? tt : null, "game_page", void 0 !== tt) || function(tt) {
          (0, sp.h)(), xt((0, ot.e)(hp.gameNameWithVariation, tt))
        }(tt)
      }(0, Kt.useEffect)((() => {
        Qh && (0, tp.navigateToHomePage)()
      }), [Qh]), (0, Kt.useEffect)((() => {
        if (!1 === ap.canCreateCustomLobbies) return;
        let tt = !0;
        return null !== ap.showWorldsInsteadOfCustomLobbies && !1 === Nt && (hh(!0), lt.d.getFavouriteLobbies(yt).then((tt => {
          bh(tt)
        })), lt.d.getOpenCustomLobbies(yt, {
          gameNameWithVariation: ap.showWorldsInsteadOfCustomLobbies ? "classic" : hp.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Uh,
          onlyFavouriteLobbies: "favourite" === Uh
        }).then((pt => {
          tt && (0, it.unstable_batchedUpdates)((() => {
            Rh(pt), hh(!1)
          }))
        })).catch((pt => {
          console.error("Failed to get open custom lobbies", pt), tt && hh(!1)
        }))), () => {
          tt = !1
        }
      }), [Nt, hp, Uh, ap.showWorldsInsteadOfCustomLobbies, ap.canCreateCustomLobbies, yt]);
      const Bh = (0, Kt.useCallback)((async tt => {
          try {
            if (!Ah) return;
            Ah.includes(tt) ? (lt.d.unfavouriteLobby(yt, tt), bh(Ah.filter((pt => pt !== tt)))) : (lt.d.favouriteLobby(yt, tt).catch((tt => {
              console.error("Failed to favourite lobby", tt)
            })), bh([...Ah, tt]))
          } catch (pt) {
            console.error("Failed to like lobby", pt)
          }
        }), [yt, Ah]),
        Dh = (null === Bp || void 0 === Bp ? void 0 : Bp.schematicId) === (0, bp.o)(St.gameNameWithVariation) ? Bp : null,
        Mh = Dh && (0, Zt.E)(St.gameNameWithVariation, (tt => Ft(tt)), Dh);
      (0, pp.d)(Dh && (0, Zt.v)(St.gameNameWithVariation, Dh));
      const Ch = ct.featureFlags.canUseCustomLobbies && !0 === ap.canCreateCustomLobbies;
      (0, Kt.useEffect)((() => {
        Ch && (0, Rp.j)()
      }), [Ch]);
      const jh = (0, Pt.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, Pt.jsx)(Ht, {
          gameNameWithVariation: hp.gameNameWithVariation
        })
      });
      return (0, Pt.jsx)(Pt.Fragment, {
        children: (0, Pt.jsxs)("article", {
          className: rt()("GameInformation", {
            GameInformationFadeIn: Ep,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Ot = ap.countdownInformation) || void 0 === Ot ? void 0 : Ot.type)
          }),
          children: [Mh && (0, Pt.jsx)(It.e, {
            meta: Mh
          }), (0, Pt.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Pt.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Pt.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Pt.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Pt.jsx)("div", {
                  className: rt()("GameInformationTopBackgroundImage", Ut.l),
                  style: (0, Ut.h)(Sp),
                  children: (0, Pt.jsx)(Ut.e, {
                    image: Sp
                  })
                })]
              }), (0, Pt.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Pt.jsx)(Ip.c, {}), (0, Pt.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Pt.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Pt.jsxs)("div", {
                      className: rt()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: fh
                      }),
                      children: [ap.badges.map((tt => (0, Pt.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${tt.type}`,
                        children: (0, Pt.jsx)(Ct.e, {
                          badge: tt
                        })
                      }, tt.type))), Xp && (0, Pt.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Pt.jsx)(Mt.c, {
                          text: (0, Lt.mb)({
                            type: "playerCrafted"
                          })
                        })
                      }), ap.category && (0, Pt.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Pt.jsx)(Mt.c, {
                          text: [{
                            str: (0, Lt.nb)(ap.category).toUpperCase()
                          }]
                        })
                      }), null !== ap.ccu && (0, Pt.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Pt.jsx)(Vt.e, {
                          name: "user"
                        }), (0, fp.N)(ap.ccu), " online"]
                      }), null !== ap.ownerSocialPreviewWithoutLocation && (0, Pt.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Pt.jsx)("span", {
                          children: "Made by"
                        }), (0, Pt.jsx)(Wt.d, {
                          playerSocialPreview: {
                            ...ap.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), fh && (0, Pt.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Pt.jsx)("span", {
                          children: "Made by"
                        }), (0, Pt.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== ap.favourites && (null !== ap.isFavourite || Xp && !gp) && (0, Pt.jsx)(Tt.v, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== eh.current && (eh.current = !0, null !== ap.isFavourite)) {
                              const tt = (0, bp.o)(hp.gameNameWithVariation);
                              let pt;
                              ap.isFavourite ? (pt = -1, lt.d.unfavouriteGame(yt, tt).catch((tt => {
                                console.error("Failed to get unfavourite game", tt)
                              })).finally((() => {
                                eh.current = !1
                              }))) : (pt = 1, lt.d.favouriteGame(yt, tt).catch((tt => {
                                console.error("Failed to get favourite game", tt)
                              })).finally((() => {
                                eh.current = !1
                              }))), zp((tt => ({
                                ...tt,
                                isFavourite: !tt.isFavourite
                              }))), zp((tt => ({
                                ...tt,
                                favourites: tt.favourites + pt
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (jt = ap.isFavourite) && void 0 !== jt && jt,
                        disabled: null === ap.isFavourite,
                        className: rt()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === ap.isFavourite
                        })
                      }, null === ap.isFavourite ? "pending" : "known"), Xp && !fh && ct.featureFlags.useSocialFeatures && !Kh && (0, Pt.jsx)(Cp.d, {
                        targetType: "customGame",
                        targetId: (0, bp.o)(hp.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (yt.playerHasRank("developer") || yt.playerHasRank("admin") && Kh) && (0, Pt.jsxs)(Tt.m, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          xt((0, ep.u)((0, Gp.e)(hp.gameNameWithVariation, !0)))
                        },
                        children: [(0, Pt.jsx)(Vt.e, {
                          name: "star-christmas"
                        }), " ", Ft("studio:viewInStudio")]
                      }), Xp && yt.playerHasRank("developer") && (0, Pt.jsxs)(Tt.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, Kp.e)({
                            schematicId: (0, bp.o)(hp.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Pt.jsx)(Vt.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Xp && yt.playerHasRank("developer") && (0, Pt.jsxs)(Tt.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Lp.NotificationProvider.showCustomPopup({
                            body: () => (0, Pt.jsx)(op, {
                              schematicId: (0, bp.o)(hp.gameNameWithVariation),
                              gameName: ap.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Pt.jsx)(Vt.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Xt = ap.countdownInformation) || void 0 === Xt ? void 0 : Xt.type) && (0, Pt.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Pt.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Pt.jsx)(Dt.e, {
                            toTime: ap.countdownInformation.countdownToTime
                          })]
                        }), (0, Pt.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: ap.countdownInformation.previewText
                        })]
                      })]
                    }, fh ? "pending" : "shown"), (0, Pt.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Pt.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Pt.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [ap.title, " ", ap.variationTitle && (null === (st = Op.d[hp.gameNameWithVariation]) || void 0 === st ? void 0 : st.variationThumbnailUseBigRatio) && (0, Pt.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: ap.variationTitle
                          })]
                        })
                      }), ap.listedVariations && ap.listedVariations.length > 1 && (0, Pt.jsx)("div", {
                        className: rt()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (dt = Op.d[hp.gameNameWithVariation]) || void 0 === dt ? void 0 : dt.variationThumbnailUseBigRatio
                        }),
                        children: ap.listedVariations.map((tt => {
                          var pt, ht;
                          return (0, Pt.jsxs)(cp, {
                            variation: tt,
                            isSelected: hp.gameNameWithVariation === tt,
                            children: [null !== vt && (0, Pt.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Pt.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Pt.jsx)(Vt.e, {
                                  name: "user"
                                }), " ", (0, fp.N)(null !== (pt = vt[tt]) && void 0 !== pt ? pt : 0)]
                              })
                            }), (0, Pt.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Ft(null !== (ht = Op.d[tt].variationTitle) && void 0 !== ht ? ht : Op.d[tt].title)
                            }), (0, Pt.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, kt.filterBadges)(Op.d[tt].badges).map((tt => (0, Pt.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + tt.type,
                                children: (0, Pt.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Pt.jsx)(Ct.e, {
                                    badge: tt
                                  })
                                })
                              }, tt.type)))
                            })]
                          }, tt)
                        }))
                      })]
                    }), ap.description && (0, Pt.jsx)("p", {
                      className: "GameInformationDescription",
                      children: ap.description
                    })]
                  }), (0, Pt.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Pt.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!rh && (0, Pt.jsx)(mt.d, {
                        tooltipInner: (0, Pt.jsx)("div", {
                          children: Ft("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Pt.jsx)(Tt.m, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            Yh(Oh)
                          },
                          children: (0, Pt.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Pt.jsx)(Vt.e, {
                              name: "play"
                            }), " ", Ft("homePage:rejoinLobbyNumber", {
                              number: Oh
                            })]
                          })
                        })
                      }), rh && Ih]
                    }), (0, Pt.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!rh && Ih, (0, Pt.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Pt.jsx)(Vt.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Pt.jsx)(ft.b, {
                          className: "JoinLobbyInput",
                          placeholderText: Ft("homePage:lobbyName"),
                          maxLength: fp.M,
                          domRef: Yp,
                          onValueChange: tt => {
                            tt = (0, fp.jb)(tt), qp(tt)
                          },
                          onEnter: () => {
                            Yh(oh.target)
                          }
                        }), (0, Pt.jsx)(Tt.e, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            Yh(oh.target)
                          },
                          children: (0, Pt.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Pt.jsx)("span", {
                              children: oh.label
                            }), null !== oh.reserveLabel && (0, Pt.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: oh.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Pt.jsxs)("section", {
                      className: rt()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Th
                      }),
                      children: [(0, Pt.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Pt.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Pt.jsx)(Vt.e, {
                            name: "clock-rotate-left"
                          }), Th && (0, Pt.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Ft("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Pt.jsx)(jp.d, {
                        lobbyGroups: [Jp, th],
                        onLobbyClick: tt => {
                          Yh(tt)
                        },
                        keyPrefix: hp.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== ih && (0, Pt.jsx)(nt, {
                eventName: ih,
                children: Np && !Xp && (0, Pt.jsx)(Kt.Suspense, {
                  fallback: null,
                  children: (0, Pt.jsx)(Np, {
                    gameNameWithVariation: hp.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), ap.description && (0, Pt.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: ap.description
              }), Np && null === ih && !Xp && (0, Pt.jsx)(Kt.Suspense, {
                fallback: null,
                children: (0, Pt.jsx)(Np, {
                  gameNameWithVariation: hp.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), Ch && (0, Pt.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Pt.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Pt.jsxs)("div", {
                  className: rt()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === ap.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === ap.showWorldsInsteadOfCustomLobbies && (0, Pt.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Pt.jsx)(Vt.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Pt.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Pt.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Ft("game:worlds")]
                    })]
                  }), !1 === ap.showWorldsInsteadOfCustomLobbies && (0, Pt.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Pt.jsx)(Vt.e, {
                      name: "joystick"
                    }), (0, Pt.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Pt.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Ft("homePage:customLobbies")]
                    })]
                  }), (0, Pt.jsx)(Tt.S, {
                    onClick: () => {
                      Gh("explore")
                    },
                    active: "explore" === Uh,
                    children: Ft("general:explore")
                  }), (0, Pt.jsx)(Tt.S, {
                    onClick: () => {
                      Gh("favourite")
                    },
                    active: "favourite" === Uh,
                    children: Ft("homePage:favouriteLobbies")
                  }), (0, Pt.jsx)(Tt.S, {
                    onClick: () => {
                      Gh("owned")
                    },
                    active: "owned" === Uh,
                    children: Ft("homePage:ownedLobbies")
                  })]
                }), (0, Pt.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Pt.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Pt.jsx)(Qp.b, {
                      label: "Create",
                      gameNameWithVariation: hp.gameNameWithVariation,
                      onClick: () => {
                        (0, Rp.f)(hp.gameNameWithVariation)
                      }
                    }), !0 === ph && (0, Pt.jsx)(Qp.h, {}), !1 === ph && (0, Pt.jsx)(Mp, {
                      customLobbies: Lh,
                      favouriteLobbies: Ah,
                      toggleLikeLobby: Bh,
                      showReport: ct.featureFlags.useSocialFeatures && "owned" !== Uh
                    })]
                  }), jh]
                })]
              })
            })]
          }), !Ch && jh]
        })
      })
    }

    function cp(tt) {
      let {
        variation: pt,
        isSelected: ht,
        children: Lt
      } = tt;
      const Gt = Op.d[pt],
        kt = (0, At.k)(pt, (0, At.n)(Gt)),
        mt = (0, Rt.d)(kt),
        Tt = (0, bt.d)([(0, At.j)(pt, (0, At.e)(Gt))]);
      return (0, Pt.jsxs)(tp.LinkPreserveSearch, {
        to: (0, Zt.v)(pt),
        replace: !0,
        className: rt()("GameInformationVariation", Ut.l, {
          SelectedGameInformationVariation: ht
        }),
        onClick: tt => {
          if (!(0, hp.b)(tt)) return;
          const ht = (0, qt.o)(pt);
          et.g.setItem(ht, pt)
        },
        onMouseEnter: Tt.start,
        onMouseLeave: Tt.cancel,
        onFocus: Tt.start,
        onBlur: Tt.cancel,
        style: (0, Ut.h)(mt),
        children: [(0, Pt.jsx)(Ut.e, {
          image: mt
        }), Lt]
      })
    }
  },
  8880: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => qt
    });
    var Lt = ht(64),
      Rt = ht(1762),
      At = ht(1823),
      bt = ht(2680),
      Ut = ht(1345),
      Gt = ht(1771),
      et = ht(1646),
      kt = ht(1679),
      mt = ht(1330),
      Tt = ht.n(mt),
      Ot = ht(8872),
      rt = ht(1504);

    function ft(tt) {
      let {
        info: pt,
        className: ht
      } = tt;
      const {
        statusText: Lt,
        rowText: Rt
      } = (0, Ot.f)();
      return (0, rt.jsxs)("div", {
        className: Tt()("GameApprovalInfoDetails", ht),
        children: [(0, rt.jsxs)("div", {
          className: Tt()("GameApprovalInfoSummary", pt.overallPassed ? "Passed" : "Failed"),
          children: [(0, rt.jsx)(kt.e, {
            name: pt.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, rt.jsx)("span", {
            children: Lt(pt.status)
          })]
        }), pt.rows.length > 0 && (0, rt.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: pt.rows.map((tt => {
            const {
              label: pt,
              value: ht
            } = Rt(tt);
            return (0, rt.jsxs)("div", {
              className: Tt()("GameApprovalInfoRow", tt.passed ? "Passed" : "Failed"),
              children: [(0, rt.jsx)(kt.e, {
                name: tt.passed ? "check" : "xmark"
              }), (0, rt.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, rt.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: pt
                }), null !== ht && (0, rt.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: ht
                })]
              })]
            }, tt.kind)
          }))
        })]
      })
    }
    var Kt = ht(1418),
      it = ht(1631);

    function qt(tt) {
      it.NotificationProvider.showCustomPopup({
        body: () => (0, rt.jsx)(ot, {
          ...tt
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function ot(tt) {
      let {
        schematicId: pt,
        canOverride: ht,
        onApprovalChanged: mt
      } = tt;
      const {
        t: Tt
      } = (0, Kt.A)(), {
        userContext: Ot
      } = (0, Ut.d)(), it = (0, bt.d)(), [qt, ot] = (0, Lt.useState)(null), [It, Qt] = (0, Lt.useState)(null), [Yt, Bt] = (0, Lt.useState)(!1), Dt = (0, Lt.useCallback)((() => {
        Qt(null), At.d.getGameApprovalInfo(Ot, pt).then((tt => {
          it.current && ot(tt)
        })).catch((tt => {
          console.error("Failed to get game approval info", tt), it.current && Qt(Tt("studio:approvalLoadFailed"))
        }))
      }), [Ot, pt, it, Tt]);
      (0, Lt.useEffect)((() => {
        Dt()
      }), [Dt]);
      const Mt = tt => {
        Yt || (Bt(!0), At.d.setGameApproval(Ot, pt, tt).then((() => {
          null === mt || void 0 === mt || mt(), it.current && Dt()
        })).catch((tt => {
          console.error("Failed to set game approval", tt)
        })).finally((() => {
          it.current && Bt(!1)
        })))
      };
      return (0, rt.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, rt.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: Tt("studio:approvalTitle")
        }), !qt && !It && (0, rt.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, rt.jsx)(Gt.b, {})
        }), It && (0, rt.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: It
        }), qt && (0, rt.jsxs)(rt.Fragment, {
          children: [(0, rt.jsx)(ft, {
            info: qt
          }), ht && (0, rt.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== qt.manualOverride && (0, rt.jsx)(et.d, {
              tooltipInner: (0, rt.jsx)("div", {
                children: Tt("studio:approvalApproveTooltip")
              }),
              children: (0, rt.jsxs)(Rt.m, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Mt(!0)
                },
                disabled: Yt,
                children: [(0, rt.jsx)(kt.e, {
                  name: "check"
                }), " ", Tt("studio:approvalApprove")]
              })
            }), !1 !== qt.manualOverride && (0, rt.jsx)(et.d, {
              tooltipInner: (0, rt.jsx)("div", {
                children: Tt("studio:approvalDenyTooltip")
              }),
              children: (0, rt.jsxs)(Rt.J, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Mt(!1)
                },
                disabled: Yt,
                children: [(0, rt.jsx)(kt.e, {
                  name: "xmark"
                }), " ", Tt("studio:approvalDeny")]
              })
            }), null !== qt.manualOverride && (0, rt.jsx)(et.d, {
              tooltipInner: (0, rt.jsx)("div", {
                children: Tt("studio:approvalClearOverrideTooltip")
              }),
              children: (0, rt.jsxs)(Rt.e, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Mt(null)
                },
                disabled: Yt,
                children: [(0, rt.jsx)(kt.e, {
                  name: "arrows-rotate"
                }), " ", Tt("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8872: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      f: () => bt
    });
    var Lt = ht(432),
      Rt = ht(1418);
    const At = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function bt() {
      const {
        t: tt,
        selectedLanguage: pt
      } = (0, Rt.A)();
      return {
        statusText: pt => tt(At[pt]),
        rowText: ht => {
          const At = (tt, ht) => (0, Lt.ib)((0, Rt.p)(pt.code, tt), 0, ht),
            bt = (pt, ht) => null === ht ? pt : tt("studio:approvalWithMinDays", {
              value: pt,
              days: ht
            });
          switch (ht.kind) {
            case "ownerAccountAge": {
              const pt = ht.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: tt("studio:approvalAccountAgeLabel"),
                value: bt(tt(pt, {
                  age: At(pt, ht.accountAgeMs)
                }), ht.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: tt("studio:approvalSinceUnbannedLabel"), value: bt(At("studio:approvalSinceUnbannedLabel", ht.sinceMs), ht.minDays)
              };
            case "reportHold": {
              const {
                detail: pt
              } = ht;
              if (null === pt) return {
                label: tt("studio:approvalUnderInvestigation"),
                value: null
              };
              const Lt = pt.weightedReporters.toFixed(1),
                Rt = pt.threshold.toFixed(1),
                bt = tt("studio:approvalReportHoldLabel", {
                  hours: pt.windowHours
                });
              if (null === pt.heldUntil) return {
                label: bt,
                value: tt("studio:approvalReportHoldValue", {
                  weightedReporters: Lt,
                  threshold: Rt
                })
              };
              const Ut = "studio:approvalReportHoldValueHeld";
              return {
                label: bt,
                value: tt(Ut, {
                  weightedReporters: Lt,
                  threshold: Rt,
                  time: At(Ut, pt.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Ut(tt) {
      return null === tt.manualOverride && tt.rows.some((tt => "reportHold" === tt.kind && !tt.passed))
    }
  },
  37515: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(64),
      Rt = ht(5821);

    function At() {
      const [tt, pt] = (0, Lt.useState)(!1);
      return (0, Lt.useLayoutEffect)((() => {
        let tt = !0;
        return (0, Rt.g)().then((() => {
          tt && pt(!0)
        })), () => {
          tt = !1
        }
      }), []), tt
    }
  },
  11615: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      f: () => it
    });
    var Lt = ht(707),
      Rt = ht(864),
      At = ht(741),
      bt = ht(1300),
      Ut = ht(417),
      Gt = ht(2391),
      et = ht(2767),
      kt = ht(1823),
      mt = ht(1631),
      Tt = ht(1348),
      Ot = ht(11613),
      rt = ht(1847),
      ft = ht(1874);

    function Kt(tt, pt) {
      const ht = !0 === pt.debugResult.gameRefused,
        At = ht || pt.code === Lt.k.REQUEST_TO_MATCHMAKING ? (0, Ot.j)(pt.message) : null;
      if (null !== At) return Qt(tt, tt((0, Ot.q)(At)), tt(Ot.m[At])), !0;
      if (ht) return async function(tt) {
        const {
          gameNameWithVariation: pt,
          lobbyName: ht,
          shownLobbyName: Lt
        } = Gt.gameBridge.latest("connectedGame"), Rt = "classic" === pt && (0, Ut.C)(ht) ? Lt : await (0, et.g)(tt, pt, ht);
        return "" !== Rt ? tt("general:cantJoinGame", {
          game: Rt
        }) : tt("general:cantJoinThisGame")
      }(tt).then((ht => {
        Qt(tt, ht, pt.message)
      })), !0;
      const {
        joinFailure: bt
      } = pt.debugResult, kt = "refused" === (null === bt || void 0 === bt ? void 0 : bt.at) ? bt.code : null;
      return kt === Rt.c.reviewLobbyEmpty.code ? (Qt(tt, tt("general:cantJoinThisGame"), Rt.c.reviewLobbyEmpty.text), !0) : kt === Rt.c.schematicNotPublished.code ? (async function(tt, pt) {
        const ht = qt(),
          Lt = await It(ht);
        if (null === Lt || Lt.gamePublished || !await async function(tt) {
            const pt = await Tt.userContextManager.getCurrentUserContext();
            return !pt.playerHasRank("developer") || pt.getPlayerName() === tt.owner.name
          }(Lt)) return void Qt(tt, tt("general:cantJoinThisGame"), pt);
        await ot(tt, "rocket-launch", tt("studio:gameNotPublishedTitle", {
          game: Lt.name
        }), tt("studio:publishInStudio"), ht)
      }(tt, pt.message), !0) : (kt === Rt.c.schematicBanned.code || kt === Rt.c.customGameTakenDown.code) && (It(qt()).then((pt => {
        it(tt, pt)
      })), !0)
    }

    function it(tt, pt) {
      !0 !== (null === pt || void 0 === pt ? void 0 : pt.takenDown) ? Qt(tt, tt("general:cantJoinThisGame"), Rt.c.customGameTakenDown.text) : ot(tt, "lock", tt("studio:gameTakenDownTitle", {
        game: pt.name
      }), tt("studio:viewInStudio"), pt.schematicId)
    }

    function qt() {
      return (0, At.o)(Gt.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function ot(tt, pt, ht, Lt, Rt) {
      !0 === await mt.NotificationProvider.showPromptPopup({
        icon: pt,
        title: ht,
        confirmText: Lt,
        cancelText: tt("general:cancel")
      }).getResult() && (0, rt.navigatePreserveSearch)((0, ft.u)((0, bt.d)(Rt), "manage"))
    }
    async function It(tt) {
      try {
        return await kt.d.getGame(await Tt.userContextManager.getCurrentUserContext(), tt, !0)
      } catch (pt) {
        return (0, kt.g)(pt) || console.error(`Failed to get game ${tt}`, pt), null
      }
    }

    function Qt(tt, pt, ht) {
      mt.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: pt,
        subtitle: ht,
        confirmText: tt("general:ok"),
        cancelText: ""
      })
    }
  },
  11613: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Gt,
      f: () => bt,
      i: () => kt,
      j: () => mt,
      m: () => Ot,
      q: () => Tt
    });
    var Lt = ht(864),
      Rt = ht(6550);

    function At(tt) {
      return bt(tt) === Lt.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function bt(tt) {
      return "object" === typeof tt && null !== tt ? tt.code : void 0
    }
    const Ut = new Set([Lt.c.failedConnectionArgs.code, Lt.c.failedConnectionArgs2.code, Lt.c.failedConnectionArgs4.code, Lt.c.failedConnectionArgs5.code]);

    function Gt(tt) {
      return "refused" === (null === tt || void 0 === tt ? void 0 : tt.at) && Ut.has(tt.code)
    }
    let et = 0;

    function kt() {
      return et++, 1 === et ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function mt(tt) {
      var pt;
      return null !== (pt = Object.keys(Rt.c).find((pt => Rt.c[pt] === tt))) && void 0 !== pt ? pt : null
    }

    function Tt(tt) {
      return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ot = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  40199: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt,
      g: () => Lt
    });
    const Lt = "skyblockSkills",
      Rt = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);