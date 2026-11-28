export const id = 144;
export const ids = [144, 715];
export const modules = {
  37730: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Gj
    });
    var dt = bt(331),
      qt = bt(4763),
      Kt = bt(4802),
      Wt = bt(4796),
      Dt = bt(4793),
      Qt = bt(1204),
      Ct = bt(27),
      Jt = bt(1880),
      Vt = bt(1473),
      pt = bt(1545),
      It = bt(1116),
      Tt = bt.n(It),
      nt = bt(1814),
      ot = bt(44),
      rt = bt(64),
      it = bt(3253),
      Rt = bt(1412),
      zt = bt(1720),
      lt = bt(1136),
      Bt = bt(4661),
      Yt = bt(5295),
      Nt = bt(3651),
      vt = bt(2037),
      Ot = bt(4761),
      St = bt(1889),
      Mt = bt(1590),
      Ht = bt(3007),
      ct = bt(1427),
      st = bt(3685),
      mt = bt(4216),
      et = bt(1317);
    const Ut = 15e3,
      Gt = 2500;

    function xt(tt) {
      var jt;
      let {
        eventName: bt
      } = tt;
      const {
        t: dt
      } = (0, Qt.J)(), qt = St.f[bt], [Kt, Wt] = (0, ot.useState)((() => Date.now() >= qt.endsAt.getTime())), [Dt, Ct] = (0, ot.useState)("overall"), Jt = function(tt, jt) {
        const {
          userContext: bt,
          isUserContextUpdating: dt
        } = (0, lt.d)(), qt = `${tt}:${jt}`, [Kt, Wt] = (0, ot.useState)({
          requestKey: qt,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, ot.useEffect)((() => {
          if (dt) return;
          let Kt, Dt = !1;
          const Qt = async () => {
            if ("visible" === document.visibilityState) try {
              const dt = await Mt.c.getGameEventLeaderboard(bt, {
                event: tt,
                scope: jt
              });
              Dt || Wt({
                requestKey: qt,
                leaderboard: {
                  status: "loaded",
                  leaderboard: dt
                }
              })
            } catch {
              Dt || Wt((tt => tt.requestKey === qt && "loaded" === tt.leaderboard.status ? tt : {
                requestKey: qt,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Dt || (Kt = setTimeout(Qt, Ut))
          };
          return Qt(), () => {
            Dt = !0, clearTimeout(Kt)
          }
        }), [tt, jt, qt, bt, dt]), Kt.requestKey === qt ? Kt.leaderboard : {
          status: "loading"
        }
      }(bt, Dt), Vt = function(tt) {
        const jt = (0, ot.useRef)(null),
          bt = (0, ot.useRef)(0),
          dt = (0, ot.useRef)(),
          [qt, Kt] = (0, ot.useState)({});
        return (0, ot.useEffect)((() => {
          const qt = null === tt || void 0 === tt ? void 0 : tt.entries;
          if (!qt) return;
          const Wt = new Map(qt.map((tt => [tt.player.name, tt.value]))),
            Dt = jt.current;
          if (jt.current = Wt, null === Dt) return;
          const Qt = {};
          for (const [tt, jt] of Wt) {
            const dt = Dt.get(tt);
            void 0 !== dt && jt > dt && (Qt[tt] = {
              amount: jt - dt,
              key: bt.current++
            })
          }
          0 !== Object.keys(Qt).length && (Kt(Qt), clearTimeout(dt.current), dt.current = setTimeout((() => {
            Kt({})
          }), Gt))
        }), [tt]), (0, ot.useEffect)((() => () => {
          clearTimeout(dt.current)
        }), []), qt
      }("loaded" === Jt.status ? Jt.leaderboard : null), pt = function(tt) {
        const [jt, bt] = (0, ot.useState)(null), dt = "loaded" === tt.status ? tt.leaderboard.goalProgress : void 0;
        return (0, ot.useEffect)((() => {
          dt && bt(dt)
        }), [dt]), jt
      }(Jt), It = Ht.e[`profileEffect_${qt.prizePack}`];
      if (Kt) return null;
      const nt = "loaded" === Jt.status ? Jt.leaderboard : null,
        rt = null !== (jt = null === nt || void 0 === nt ? void 0 : nt.entries) && void 0 !== jt ? jt : null,
        it = null !== nt && void 0 !== nt && nt.own && null !== rt && !rt.some((tt => tt.isOwn)) ? nt.own : null;
      return (0, et.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, et.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, et.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, et.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, et.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, et.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), dt("gameEvents:live")]
              }), (0, et.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [dt("gameEvents:endsIn"), (0, et.jsx)(Nt.b, {
                  toTime: qt.endsAt,
                  onReachEndOfCountdown: () => {
                    Wt(!0)
                  }
                })]
              })]
            }), (0, et.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: dt(qt.titleKey)
            }), (0, et.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, et.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [It && (0, et.jsx)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: (0, et.jsx)(It, {})
                }), (0, et.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, et.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: dt("gameEvents:prize")
                  }), (0, et.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: dt(qt.prizeNameKey)
                  })]
                })]
              }), (0, et.jsx)(ht, {
                event: qt,
                progress: pt
              })]
            })]
          }), (0, et.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, et.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, et.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: dt(qt.leaderboard.titleKey)
              }), (0, et.jsx)(mt.d, {
                ariaLabel: dt("gameEvents:leaderboardScope"),
                options: St.e.map((tt => ({
                  value: tt,
                  label: dt(`gameEvents:${tt}Scope`)
                }))),
                value: Dt,
                onChange: Ct
              })]
            }), "loading" === Jt.status && (0, et.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, et.jsx)(ct.b, {})
            }), ("unavailable" === Jt.status || "loaded" === Jt.status && null === rt) && (0, et.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: dt("gameEvents:leaderboardUnavailable")
            }), null !== rt && 0 === rt.length && (0, et.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: dt("friends" === Dt ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== rt && rt.length > 0 && (0, et.jsx)("ol", {
              className: "GameEventPanelRows",
              children: rt.map((tt => {
                const jt = Vt[tt.player.name];
                return (0, et.jsxs)("li", {
                  className: Tt()("GameEventPanelRow", {
                    GameEventPanelRowOwn: tt.isOwn,
                    GameEventPanelRowTop: tt.rank <= 3
                  }),
                  children: [(0, et.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", tt.rank]
                  }), (0, et.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, et.jsx)(st.c, {
                      playerSocialPreview: {
                        ...tt.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== jt && (0, et.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", jt.amount.toLocaleString()]
                  }, jt.key), (0, et.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: tt.value.toLocaleString()
                  })]
                }, tt.player.name)
              }))
            }), it && (0, et.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, et.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", it.rank.toLocaleString()]
              }), (0, et.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: dt("gameEvents:yourPlace")
              }), (0, et.jsx)("span", {
                className: "GameEventPanelScore",
                children: it.value.toLocaleString()
              })]
            })]
          })]
        })
      })
    }

    function ht(tt) {
      let {
        event: jt,
        progress: bt
      } = tt;
      const {
        t: dt
      } = (0, Qt.J)(), qt = null !== bt && jt.prizeGoals.some(((tt, jt) => bt[jt] >= tt.target));
      return (0, et.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, et.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: dt(qt ? "gameEvents:prizeEarned" : "gameEvents:goalsHeading")
        }), (0, et.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: jt.prizeGoals.map(((tt, jt) => {
            const qt = null === bt ? null : Math.min(bt[jt], tt.target);
            return (0, et.jsxs)(ot.Fragment, {
              children: [jt > 0 && (0, et.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: dt("gameEvents:goalsOr")
              }), (0, et.jsxs)("div", {
                className: Tt()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: qt === tt.target
                }),
                children: [(0, et.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: dt(tt.labelKey)
                }), (0, et.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, et.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== qt && void 0 !== qt ? qt : 0) / tt.target * 100 + "%"
                    }
                  }), null !== qt && (0, et.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [qt.toLocaleString(), " / ", tt.target.toLocaleString()]
                  })]
                })]
              })]
            }, tt.board)
          }))
        })]
      })
    }
    var Zt = bt(1639),
      Pt = bt(1699),
      ut = bt(1103),
      gt = bt(784),
      Xt = bt(4743);

    function Et(tt) {
      let {
        gameNameWithVariation: jt
      } = tt;
      const bt = (0, Zt.v)(jt),
        [dt, qt] = (0, ot.useState)(null);
      if ((0, ot.useEffect)((() => {
          if (!bt) return;
          let tt = !0;
          return (0, Pt.i)(bt).then((jt => {
            tt && qt(jt)
          })).catch((tt => {
            console.error(`Failed to load the page copy for ${bt.name}`, tt)
          })), () => {
            tt = !1
          }
        }), [bt]), !bt || !dt || dt.name !== bt.name) return null;
      const Kt = (0, Pt.f)(dt),
        Wt = new Set((0, ut.b)((0, gt.j)()).map((tt => (0, Zt.q)(tt)))),
        Dt = dt.similarGames.filter((tt => Wt.has((0, Zt.q)(tt))));
      return (0, et.jsx)("div", {
        className: "GamePageContent",
        children: (0, et.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, et.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, et.jsx)("h2", {
              children: Kt.whatIs
            }), dt.whatIs.map((tt => (0, et.jsx)("p", {
              children: tt
            }, tt)))]
          }), (0, et.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, et.jsx)("h2", {
              children: Kt.howToPlay
            }), dt.howToPlay.map((tt => (0, et.jsx)("p", {
              children: tt
            }, tt)))]
          }), (0, et.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, et.jsx)("h2", {
              children: Kt.features
            }), (0, et.jsx)("ul", {
              children: dt.features.map((tt => (0, et.jsx)("li", {
                children: tt
              }, tt)))
            })]
          }), (0, et.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, et.jsx)("h2", {
              children: Kt.tips
            }), (0, et.jsx)("ul", {
              children: dt.tips.map((tt => (0, et.jsx)("li", {
                children: tt
              }, tt)))
            })]
          }), (0, et.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, et.jsx)("h2", {
              children: Kt.faq
            }), dt.faq.map((tt => {
              let {
                question: jt,
                answer: bt
              } = tt;
              return (0, et.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, et.jsx)("h3", {
                  children: jt
                }), (0, et.jsx)("p", {
                  children: bt
                })]
              }, jt)
            }))]
          }), Dt.length > 0 && (0, et.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, et.jsx)("h2", {
              children: Kt.similarGames
            }), (0, et.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Dt.map((tt => (0, et.jsx)("li", {
                children: (0, et.jsx)(Xt.d, {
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
    var Ft = bt(1434),
      yt = bt(75),
      Lt = bt(1145),
      kt = bt(35517),
      ft = bt(1769),
      wt = bt(1616),
      At = bt(1600),
      tj = bt(1716),
      jj = bt(1553),
      bj = bt(1461),
      dj = bt(37737),
      qj = bt(1256),
      Kj = bt(1076),
      Wj = bt(348),
      Dj = bt(1093),
      aj = bt(1632),
      Qj = bt(10120),
      Cj = bt(16),
      Jj = bt(3549),
      Vj = bt(830),
      pj = bt(1246),
      Ij = bt(7442),
      Tj = bt(4748);

    function nj(tt) {
      let {
        preview: jt,
        isBroken: bt
      } = tt;
      const dt = null === jt ? null : (0, Kt.c)(jt, "small"),
        Wt = (0, qt.f)(null !== dt && void 0 !== dt ? dt : Kt.l);
      return null === jt ? (0, et.jsx)("div", {
        className: Tt()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: bt
        }),
        children: (0, et.jsx)(Ft.d, {
          name: bt ? "triangle-exclamation" : "star"
        })
      }) : (0, et.jsx)("div", {
        className: Tt()("FeaturedGamesPopupSlotThumbnail", Dt.f),
        style: (0, Dt.d)(Wt),
        role: "img",
        "aria-label": jt.name,
        children: (0, et.jsx)(Dt.b, {
          image: Wt
        })
      })
    }

    function oj(tt) {
      let {
        schematicId: jt,
        gameName: bt
      } = tt;
      const {
        userContext: qt
      } = (0, lt.d)(), Kt = (0, Tj.e)(), [Wt, Dt] = (0, ot.useState)(null), [Qt, Ct] = (0, ot.useState)(null), [Jt, Vt] = (0, ot.useState)(!1), It = (0, ot.useCallback)((() => {
        Ct(null), Mt.c.getFeaturedGames(qt).then((tt => {
          Kt.current && Dt(tt.slots)
        })).catch((tt => {
          console.error("Failed to get featured games", tt), Kt.current && Ct("Failed to load featured games")
        }))
      }), [qt, Kt]);
      (0, ot.useEffect)((() => {
        It()
      }), [It]);
      const Tt = (tt, jt) => {
        Jt || (Vt(!0), Mt.c.setFeaturedGame(qt, tt, jt).then((() => {
          Kt.current && It()
        })).catch((tt => {
          console.error("Failed to set featured game", tt), Kt.current && Ct("Failed to update the featured slot")
        })).finally((() => {
          Kt.current && Vt(!1)
        })))
      };
      return (0, et.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, et.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !Wt && !Qt && (0, et.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, et.jsx)(ct.b, {})
        }), Qt && (0, et.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Qt
        }), Wt && (0, et.jsxs)(et.Fragment, {
          children: [(0, et.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Wt.map((tt => {
              const bt = tt.schematicId === jt,
                qt = null === tt.schematicId,
                {
                  categoryGroup: Kt
                } = dt.O[tt.slotId];
              return (0, et.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, et.jsx)(nj, {
                  preview: tt.preview,
                  isBroken: !qt
                }), (0, et.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, et.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, dt.ob)(Kt), " \xb7 position", " ", (0, dt.R)(tt.slotId, dt.Wb) + 1, " of", " ", (0, dt.Sb)(Kt, dt.Wb)]
                  }), qt && (0, et.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !qt && null !== tt.preview && (0, et.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: tt.preview.name
                  }), !qt && null === tt.preview && (0, et.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, et.jsx)(Ft.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, et.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [qt && (0, et.jsxs)(pt.u, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Tt(tt.slotId, jt)
                    },
                    disabled: Jt,
                    children: [(0, et.jsx)(Ft.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !qt && !bt && (0, et.jsxs)(pt.P, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Tt(tt.slotId, jt)
                    },
                    disabled: Jt,
                    children: [(0, et.jsx)(Ft.d, {
                      name: "star"
                    }), " Replace"]
                  }), !qt && (0, et.jsxs)(pt.H, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Tt(tt.slotId, null)
                    },
                    disabled: Jt,
                    children: [(0, et.jsx)(Ft.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, tt.slotId)
            }))
          }), (0, et.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var rj = bt(5459),
      ij = bt(5338),
      Rj = bt(4690);
    const zj = 8,
      lj = 12;

    function Bj(tt) {
      let {
        customLobbies: jt,
        favouriteLobbies: bt,
        toggleLikeLobby: dt,
        showReport: qt
      } = tt;
      const [Kt, Wt] = (0, ot.useState)(zj);
      return (0, ot.useEffect)((() => {
        if (Kt >= jt.length) return;
        let tt = !0;
        return (0, Rj.c)().then((() => {
          tt && Wt(Kt + lj)
        })), () => {
          tt = !1
        }
      }), [Kt, jt.length]), (0, et.jsx)(et.Fragment, {
        children: jt.slice(0, Kt).map((tt => (0, et.jsx)(ij.i, {
          customLobby: tt,
          favouriteLobbies: bt,
          toggleLikeLobby: dt,
          showReport: qt
        }, tt.name)))
      })
    }
    var Yj = bt(5340),
      Nj = bt(5350),
      vj = bt(5308),
      Oj = bt(4833),
      Sj = bt(5405),
      Mj = bt(10102),
      Hj = bt(202);
    const cj = {
      skyblock: [bt(37764).b]
    };
    var sj = bt(645);
    const mj = {
      listedVariations: null,
      backgroundImage: Kt.l,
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

    function ej(tt, jt) {
      const bt = Vj.f[tt.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Kt.c)(tt, "large"),
        badges: [],
        category: tt.gameCategory,
        title: void 0 !== (null === bt || void 0 === bt ? void 0 : bt.title) ? jt(bt.title) : tt.name,
        variationTitle: null,
        description: void 0 !== (null === bt || void 0 === bt ? void 0 : bt.description) ? jt(bt.description) : tt.description,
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

    function Uj(tt) {
      var jt, bt, dt;
      return null !== (jt = null !== (bt = (0, Hj.i)() ? function(tt) {
        for (const [jt, bt] of Object.entries(cj)) {
          const dt = [jt, ...bt.map((tt => (0, Wj.Xb)(jt, tt)))];
          if (dt.includes(tt)) return dt
        }
        return null
      }(tt) : null) && void 0 !== bt ? bt : null === (dt = Vj.d[tt]) || void 0 === dt ? void 0 : dt.listedVariations) && void 0 !== jt ? jt : null
    }

    function Gj() {
      const {
        gameNameWithVariation: tt
      } = (0, wt.C)();
      if ((0, ot.useEffect)(Oj.r, []), tt && (0, qj.q)(tt)) return (0, et.jsx)(xj, {
        urlId: tt
      }, tt);
      const jt = tt && (0, Kj.m)(tt) ? tt : "firstParty";
      return (0, et.jsx)(Zj, {}, jt)
    }

    function xj(tt) {
      let {
        urlId: jt
      } = tt;
      const {
        t: bt
      } = (0, Qt.J)(), {
        userContext: dt,
        isUserContextUpdating: qt
      } = (0, lt.d)(), Kt = (0, ot.useMemo)((() => (0, ft.i)(jt)), [jt]);
      (0, ot.useMemo)((() => {
        if (null === Kt) return;
        const tt = Lt.userContextManager.peekCurrentUserContext();
        (null !== tt ? Mt.c.getGame(tt, Kt.schematicId) : Lt.userContextManager.getCurrentUserContext().then((tt => Mt.c.getGame(tt, Kt.schematicId)))).catch((tt => {
          null === (0, Mt.h)(tt) && console.error(`Failed to get the custom game ${Kt.schematicId}`, tt), (0, ft.e)(jt)
        }))
      }), [Kt, jt]);
      const [Wt, Dt] = (0, ot.useState)(null), Ct = (0, kt.e)();
      (0, ot.useEffect)((() => {
        if (null !== Kt || qt) return;
        let tt = !0;
        return Mt.c.getGameByUrlId(dt, jt).then((dt => {
          tt && (dt.takenDown ? hj(bt, dt) : Dt({
            urlId: jt,
            game: dt
          }))
        })).catch((dt => {
          const qt = null !== (0, Mt.h)(dt);
          qt || console.error(`Failed to find the custom game with urlId ${jt}`, dt), tt && (qt ? hj(bt, null) : (0, At.navigateToHomePage)())
        })), () => {
          tt = !1
        }
      }), [jt, Kt, qt, dt, bt]);
      const Jt = null !== Kt && void 0 !== Kt ? Kt : (null === Wt || void 0 === Wt ? void 0 : Wt.urlId) === jt ? Wt.game : null;
      return null === Jt ? (0, et.jsx)(ct.b, {}) : Ct ? (0, et.jsx)(Zj, {
        gameNameWithVariation: (0, Kj.v)(Jt.schematicId),
        knownCustomGame: Jt
      }, Jt.schematicId) : null
    }

    function hj(tt, jt) {
      (0, At.navigateToHomePage)(), (0, Mj.d)(tt, jt)
    }

    function Zj(tt) {
      var jt, bt, Wt, It, St, Ht, ct, mt;
      let {
        gameNameWithVariation: Ut,
        knownCustomGame: Gt = null
      } = tt;
      const {
        t: ht
      } = (0, Qt.J)();
      (0, Jj.m)();
      const Pt = (0, Jj.s)(),
        {
          userContext: ut,
          isUserContextUpdating: gt
        } = (0, lt.d)(),
        Xt = (0, vj.g)(),
        Lt = (0, At.useNavigatePreserveSearch)(),
        kt = (0, wt.C)(),
        ft = (0, ot.useMemo)((() => Ut ? {
          gameNameWithVariation: Ut
        } : kt), [Ut, kt]),
        jj = (0, Qj.d)(ft),
        qj = (0, ot.useMemo)((() => {
          const tt = function(tt) {
            var jt, bt;
            const dt = Uj(tt);
            if (!dt || 0 === dt.length || dt.includes(tt)) return tt;
            const qt = Ct.f.getItem((0, it.l)(tt));
            if (qt && dt.includes(qt)) return qt;
            return null !== (jt = null === (bt = Vj.d[tt]) || void 0 === bt ? void 0 : bt.defaultListedVariation) && void 0 !== jt ? jt : dt[0]
          }(jj.gameNameWithVariation);
          return tt === jj.gameNameWithVariation ? jj : {
            ...jj,
            gameNameWithVariation: tt
          }
        }), [jj]);
      (0, ot.useEffect)((() => {
        const tt = jj.gameNameWithVariation;
        qj.gameNameWithVariation !== tt && tt !== (0, Wj._b)(tt) && Lt((0, Zt.r)(qj.gameNameWithVariation), {
          replace: !0
        })
      }), [qj.gameNameWithVariation, jj.gameNameWithVariation, Lt]);
      const [Tj, nj] = (0, ot.useState)(""), Rj = ot.useRef(null), [zj, lj] = (0, ot.useState)(), Oj = (0, Kj.m)(qj.gameNameWithVariation), Mj = (0, ot.useMemo)((() => Oj ? null : function(tt, jt, bt) {
        var dt, qt;
        const Wt = Vj.d[tt];
        return (0, sj.C)(Wt) ? null : {
          listedVariations: Uj(tt),
          backgroundImage: (0, Kt.f)(tt, (0, Kt.b)(Wt)),
          badges: (0, Jt.filterBadges)(Wt.badges),
          category: Wt.type,
          title: bt(Wt.title),
          variationTitle: Wt.variationTitle ? bt(Wt.variationTitle) : null,
          description: bt(Wt.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== jt ? null !== (dt = jt[tt]) && void 0 !== dt ? dt : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Wt.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Wt.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (qt = Wt.canCreateCustomLobbies) || void 0 === qt || qt,
          countdownInformation: (0, it.h)(tt)
        }
      }(qj.gameNameWithVariation, Pt, ht)), [Oj, qj.gameNameWithVariation, Pt, ht]), [Hj, cj] = (0, ot.useState)(!1), [Gj, xj] = (0, ot.useState)(null), [Zj, uj] = (0, ot.useState)((() => Gt ? ej(Gt, ht) : mj)), gj = null !== Mj && void 0 !== Mj ? Mj : Zj, [Xj] = (0, ot.useState)(gj === mj), Ej = (0, qt.f)(gj.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: Fj,
        recentlyPlayedCustomLobbies: yj
      } = (0, ot.useMemo)((() => function(tt, jt, bt, dt) {
        var qt;
        const Kt = tt => {
            const bt = (0, Kj.q)(tt),
              dt = jt.find((jt => "custom" === jt.type ? jt.schematicId === bt : jt.gameNameWithVariation === tt));
            return dt ? [...dt.recentLobbies] : []
          },
          Wt = (0, Jt.getRecentGameNameWithVariationLobbiesKey)(tt),
          Dt = null !== (qt = Ct.f.getItem(Wt)) && void 0 !== qt ? qt : [],
          Qt = [...Kt(tt), ...Dt],
          Vt = [];
        for (const Ct of Qt)(0, pj.F)(Ct) && !Vt.includes(Ct) && Vt.push(Ct);
        let pt = Qt;
        if (bt) {
          const tt = Kt("classic_worlds"),
            jt = Qt.filter((jt => !tt.includes(jt)));
          pt = [...tt, ...jt]
        }
        const It = [],
          Tt = !1 === dt ? [] : pt;
        for (const Ct of Tt)(0, pj.F)(Ct) || It.includes(Ct) || It.push(Ct);
        return {
          recentlyPlayedPublicLobbies: Vt,
          recentlyPlayedCustomLobbies: It
        }
      }(qj.gameNameWithVariation, Xt, gj.showWorldsInsteadOfCustomLobbies, gj.canCreateCustomLobbies)), [qj.gameNameWithVariation, Xt, gj.showWorldsInsteadOfCustomLobbies, gj.canCreateCustomLobbies]), [Lj, kj] = (0, ot.useState)(!0), [fj, wj] = (0, ot.useState)([]), [Aj, tb] = (0, ot.useState)(null), [jb, bb] = (0, ot.useState)("explore"), db = (0, ot.useRef)(!1), qb = (0, ot.useCallback)((tt => {
        (0, rt.unstable_batchedUpdates)((() => {
          lj(tt), uj((jt => ({
            ...ej(tt, ht),
            isFavourite: jt.isFavourite
          })))
        }))
      }), [ht]);
      (0, ot.useEffect)((() => {
        null === Cj.e.get("gameEntrySource") && (0, Cj.j)("gameInformationPageDirect")
      }), []);
      const Kb = (0, ot.useRef)(null);
      (0, ot.useEffect)((() => {
        const tt = tt => {
            Kb.current = tt.target instanceof Element ? tt.target.closest("a, button") : null
          },
          jt = tt => {
            "Tab" === tt.key && (Kb.current = null)
          };
        return document.addEventListener("pointerdown", tt, !0), document.addEventListener("keydown", jt, !0), () => {
          document.removeEventListener("pointerdown", tt, !0), document.removeEventListener("keydown", jt, !0)
        }
      }), []), (0, Bt.c)("Enter", (tt => {
        const jt = tt.target instanceof Element ? tt.target : null;
        if (tt.defaultPrevented || null !== jt && void 0 !== jt && jt.closest("input, textarea, select")) return;
        const bt = null === jt || void 0 === jt ? void 0 : jt.closest("a, button");
        bt && bt !== Kb.current || (tt.preventDefault(), Ib())
      })), (0, Yt.b)(At.navigateToHomePage);
      const Wb = Fj.length > 0 || yj.length > 0,
        Db = !gj.useRejoinLastLobbyButton || 0 === Fj.length,
        ab = Oj && null === gj.ownerSocialPreviewWithoutLocation,
        Qb = ut.getPlayerName() === (null === zj || void 0 === zj || null === (jt = zj.owner) || void 0 === jt ? void 0 : jt.name),
        Cb = null !== (bt = null === (Wt = gj.badges.find((tt => "event" === tt.type))) || void 0 === Wt ? void 0 : Wt.event) && void 0 !== bt ? bt : null,
        Jb = Db ? pt.q : pt.f,
        Vb = (0, et.jsx)(Vt.f, {
          tooltipInner: (0, et.jsx)("div", {
            children: ht("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, et.jsx)(Jb, {
            className: "GameInformationButton",
            padDefaultFocus: Db,
            showPress: !0,
            onClick: () => {
              Ib()
            },
            children: (0, et.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Db && (0, et.jsxs)(et.Fragment, {
                children: [(0, et.jsx)(Ft.d, {
                  name: "play"
                }), " "]
              }), ht("homePage:quickPlay")]
            })
          })
        });
      (0, ot.useEffect)((() => {
        if (!Oj || gt) return;
        let tt = !0;
        const jt = (0, Kj.q)(qj.gameNameWithVariation);
        return Mt.c.getGame(ut, jt).then((jt => {
          tt && (jt.takenDown ? xj({
            ownGame: jt
          }) : qb(jt))
        })).catch((jt => {
          const bt = null !== (0, Mt.h)(jt);
          bt || console.error("Failed to get Custom Game information", jt), tt && (bt ? xj({
            ownGame: null
          }) : (0, At.navigateToHomePage)())
        })), Mt.c.getFavouriteGames(ut).then((bt => {
          tt && uj((tt => ({
            ...tt,
            isFavourite: bt.includes(jt)
          })))
        })).catch((jt => {
          console.error("Failed to get favourite games", jt), tt && cj(!0)
        })), () => {
          tt = !1
        }
      }), [Oj, gt, qj.gameNameWithVariation, qb, ut]), (0, ot.useEffect)((() => {
        null !== Gj && hj(ht, Gj.ownGame)
      }), [Gj, ht]);
      const pb = !Oj && null === Mj;

      function Ib(tt) {
        (0, Sj.f)(), Lt((0, Rt.e)(qj.gameNameWithVariation, tt))
      }(0, ot.useEffect)((() => {
        pb && (0, At.navigateToHomePage)()
      }), [pb]), (0, ot.useEffect)((() => {
        if (!1 === gj.canCreateCustomLobbies) return;
        let tt = !0;
        return null !== gj.showWorldsInsteadOfCustomLobbies && !1 === gt && (kj(!0), Mt.c.getFavouriteLobbies(ut).then((tt => {
          tb(tt)
        })), Mt.c.getOpenCustomLobbies(ut, {
          gameNameWithVariation: gj.showWorldsInsteadOfCustomLobbies ? "classic" : qj.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === jb,
          onlyFavouriteLobbies: "favourite" === jb
        }).then((jt => {
          tt && (0, rt.unstable_batchedUpdates)((() => {
            wj(jt), kj(!1)
          }))
        })).catch((jt => {
          console.error("Failed to get open custom lobbies", jt), tt && kj(!1)
        }))), () => {
          tt = !1
        }
      }), [gt, qj, jb, gj.showWorldsInsteadOfCustomLobbies, gj.canCreateCustomLobbies, ut]);
      const Tb = (0, ot.useCallback)((async tt => {
          try {
            if (!Aj) return;
            Aj.includes(tt) ? (Mt.c.unfavouriteLobby(ut, tt), tb(Aj.filter((jt => jt !== tt)))) : (Mt.c.favouriteLobby(ut, tt).catch((tt => {
              console.error("Failed to favourite lobby", tt)
            })), tb([...Aj, tt]))
          } catch (jt) {
            console.error("Failed to like lobby", jt)
          }
        }), [ut, Aj]),
        nb = (null === zj || void 0 === zj ? void 0 : zj.schematicId) === (0, Kj.q)(jj.gameNameWithVariation) ? zj : null,
        ob = nb && (0, Zt.x)(jj.gameNameWithVariation, (tt => ht(tt)), nb);
      (0, tj.i)(nb && (0, Zt.r)(jj.gameNameWithVariation, nb));
      const rb = yt.featureFlags.canUseCustomLobbies && !0 === gj.canCreateCustomLobbies,
        ib = (0, et.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, et.jsx)(Et, {
            gameNameWithVariation: qj.gameNameWithVariation
          })
        });
      return (0, et.jsx)(et.Fragment, {
        children: (0, et.jsxs)("article", {
          className: Tt()("GameInformation", {
            GameInformationFadeIn: Xj,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (It = gj.countdownInformation) || void 0 === It ? void 0 : It.type)
          }),
          children: [ob && (0, et.jsx)(zt.d, {
            meta: ob
          }), (0, et.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, et.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, et.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, et.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, et.jsx)("div", {
                  className: Tt()("GameInformationTopBackgroundImage", Dt.f),
                  style: (0, Dt.d)(Ej),
                  children: (0, et.jsx)(Dt.b, {
                    image: Ej
                  })
                })]
              }), (0, et.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, et.jsx)(rj.b, {}), (0, et.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, et.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, et.jsxs)("div", {
                      className: Tt()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: ab
                      }),
                      children: [gj.badges.map((tt => (0, et.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${tt.type}`,
                        children: (0, et.jsx)(Ot.e, {
                          badge: tt
                        })
                      }, tt.type))), Oj && (0, et.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, et.jsx)(vt.b, {
                          text: (0, dt.eb)({
                            type: "playerCrafted"
                          })
                        })
                      }), gj.category && (0, et.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, et.jsx)(vt.b, {
                          text: [{
                            str: (0, dt.hb)(gj.category).toUpperCase()
                          }]
                        })
                      }), null !== gj.ccu && (0, et.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, et.jsx)(Ft.d, {
                          name: "user"
                        }), (0, pj.N)(gj.ccu), " online"]
                      }), null !== gj.ownerSocialPreviewWithoutLocation && (0, et.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, et.jsx)("span", {
                          children: "Made by"
                        }), (0, et.jsx)(st.c, {
                          playerSocialPreview: {
                            ...gj.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), ab && (0, et.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, et.jsx)("span", {
                          children: "Made by"
                        }), (0, et.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== gj.favourites && (null !== gj.isFavourite || Oj && !Hj) && (0, et.jsx)(pt.w, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== db.current && (db.current = !0, null !== gj.isFavourite)) {
                              const tt = (0, Kj.q)(qj.gameNameWithVariation);
                              let jt;
                              gj.isFavourite ? (jt = -1, Mt.c.unfavouriteGame(ut, tt).catch((tt => {
                                console.error("Failed to get unfavourite game", tt)
                              })).finally((() => {
                                db.current = !1
                              }))) : (jt = 1, Mt.c.favouriteGame(ut, tt).catch((tt => {
                                console.error("Failed to get favourite game", tt)
                              })).finally((() => {
                                db.current = !1
                              }))), uj((tt => ({
                                ...tt,
                                isFavourite: !tt.isFavourite
                              }))), uj((tt => ({
                                ...tt,
                                favourites: tt.favourites + jt
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (St = gj.isFavourite) && void 0 !== St && St,
                        disabled: null === gj.isFavourite,
                        className: Tt()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === gj.isFavourite
                        })
                      }, null === gj.isFavourite ? "pending" : "known"), Oj && !ab && yt.featureFlags.useSocialFeatures && !Qb && (0, et.jsx)(Yj.d, {
                        targetType: "customGame",
                        targetId: (0, Kj.q)(qj.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (ut.playerHasRank("developer") || ut.playerHasRank("admin") && Qb) && (0, et.jsxs)(pt.q, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Lt((0, aj.u)((0, Dj.e)(qj.gameNameWithVariation, !0)))
                        },
                        children: [(0, et.jsx)(Ft.d, {
                          name: "star-christmas"
                        }), " ", ht("studio:viewInStudio")]
                      }), Oj && ut.playerHasRank("developer") && (0, et.jsxs)(pt.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, Ij.b)({
                            schematicId: (0, Kj.q)(qj.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, et.jsx)(Ft.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Oj && ut.playerHasRank("developer") && (0, et.jsxs)(pt.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          bj.NotificationProvider.showCustomPopup({
                            body: () => (0, et.jsx)(oj, {
                              schematicId: (0, Kj.q)(qj.gameNameWithVariation),
                              gameName: gj.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, et.jsx)(Ft.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Ht = gj.countdownInformation) || void 0 === Ht ? void 0 : Ht.type) && (0, et.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, et.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, et.jsx)(Nt.b, {
                            toTime: gj.countdownInformation.countdownToTime
                          })]
                        }), (0, et.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: gj.countdownInformation.previewText
                        })]
                      })]
                    }, ab ? "pending" : "shown"), (0, et.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, et.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, et.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [gj.title, " ", gj.variationTitle && (null === (ct = Vj.d[qj.gameNameWithVariation]) || void 0 === ct ? void 0 : ct.variationThumbnailUseBigRatio) && (0, et.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: gj.variationTitle
                          })]
                        })
                      }), gj.listedVariations && gj.listedVariations.length > 1 && (0, et.jsx)("div", {
                        className: Tt()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (mt = Vj.d[qj.gameNameWithVariation]) || void 0 === mt ? void 0 : mt.variationThumbnailUseBigRatio
                        }),
                        children: gj.listedVariations.map((tt => {
                          var jt, bt;
                          return (0, et.jsxs)(Pj, {
                            variation: tt,
                            isSelected: qj.gameNameWithVariation === tt,
                            children: [null !== Pt && (0, et.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, et.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, et.jsx)(Ft.d, {
                                  name: "user"
                                }), " ", (0, pj.N)(null !== (jt = Pt[tt]) && void 0 !== jt ? jt : 0)]
                              })
                            }), (0, et.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: ht(null !== (bt = Vj.d[tt].variationTitle) && void 0 !== bt ? bt : Vj.d[tt].title)
                            }), (0, et.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, Jt.filterBadges)(Vj.d[tt].badges).map((tt => (0, et.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + tt.type,
                                children: (0, et.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, et.jsx)(Ot.e, {
                                    badge: tt
                                  })
                                })
                              }, tt.type)))
                            })]
                          }, tt)
                        }))
                      })]
                    }), gj.description && (0, et.jsx)("p", {
                      className: "GameInformationDescription",
                      children: gj.description
                    })]
                  }), (0, et.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, et.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Db && (0, et.jsx)(Vt.f, {
                        tooltipInner: (0, et.jsx)("div", {
                          children: ht("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, et.jsx)(pt.q, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            Ib(Fj[0])
                          },
                          children: (0, et.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, et.jsx)(Ft.d, {
                              name: "play"
                            }), " ", ht("homePage:rejoinLobbyNumber", {
                              number: Fj[0]
                            })]
                          })
                        })
                      }), Db && Vb]
                    }), (0, et.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Db && Vb, (0, et.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, et.jsx)(Ft.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, et.jsx)(nt.c, {
                          className: "JoinLobbyInput",
                          placeholderText: ht("homePage:lobbyName"),
                          maxLength: pj.J,
                          domRef: Rj,
                          onValueChange: tt => {
                            tt = (0, pj.mb)(tt), nj(tt)
                          },
                          onEnter: () => {
                            0 === Tj.length ? Ib(Fj[0]) : Ib(Tj)
                          }
                        }), (0, et.jsx)(pt.f, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            0 === Tj.length ? Ib(Fj[0]) : Ib(Tj)
                          },
                          children: ht("general:join")
                        })]
                      })]
                    }), (0, et.jsxs)("section", {
                      className: Tt()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Wb
                      }),
                      children: [(0, et.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, et.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, et.jsx)(Ft.d, {
                            name: "clock-rotate-left"
                          }), Wb && (0, et.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: ht("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, et.jsx)(Nj.d, {
                        lobbyGroups: [Fj, yj],
                        onLobbyClick: tt => {
                          Ib(tt)
                        },
                        keyPrefix: qj.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Cb && (0, et.jsx)(xt, {
                eventName: Cb
              })]
            }), rb && (0, et.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, et.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, et.jsxs)("div", {
                  className: Tt()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === gj.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === gj.showWorldsInsteadOfCustomLobbies && (0, et.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, et.jsx)(Ft.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, et.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, et.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), ht("game:worlds")]
                    })]
                  }), !1 === gj.showWorldsInsteadOfCustomLobbies && (0, et.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, et.jsx)(Ft.d, {
                      name: "joystick"
                    }), (0, et.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, et.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), ht("homePage:customLobbies")]
                    })]
                  }), (0, et.jsx)(pt.P, {
                    onClick: () => {
                      bb("explore")
                    },
                    active: "explore" === jb,
                    children: ht("general:explore")
                  }), (0, et.jsx)(pt.P, {
                    onClick: () => {
                      bb("favourite")
                    },
                    active: "favourite" === jb,
                    children: ht("homePage:favouriteLobbies")
                  }), (0, et.jsx)(pt.P, {
                    onClick: () => {
                      bb("owned")
                    },
                    active: "owned" === jb,
                    children: ht("homePage:ownedLobbies")
                  })]
                }), (0, et.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, et.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, et.jsx)(ij.e, {
                      label: "Create",
                      onClick: () => {
                        bj.NotificationProvider.showCustomPopup({
                          body: tt => (0, et.jsx)(dj.CreateCustomLobby, {
                            gameNameWithVariation: qj.gameNameWithVariation,
                            close: tt
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === Lj && (0, et.jsx)(ij.k, {}), !1 === Lj && (0, et.jsx)(Bj, {
                      customLobbies: fj,
                      favouriteLobbies: Aj,
                      toggleLikeLobby: Tb,
                      showReport: yt.featureFlags.useSocialFeatures && "owned" !== jb
                    })]
                  }), ib]
                })]
              })
            })]
          }), !rb && ib]
        })
      })
    }

    function Pj(tt) {
      let {
        variation: jt,
        isSelected: bt,
        children: dt
      } = tt;
      const Qt = Vj.d[jt],
        Jt = (0, Kt.f)(jt, (0, Kt.h)(Qt)),
        Vt = (0, qt.f)(Jt),
        pt = (0, Wt.g)([(0, Kt.d)(jt, (0, Kt.b)(Qt))]);
      return (0, et.jsxs)(At.LinkPreserveSearch, {
        to: (0, Zt.r)(jt),
        replace: !0,
        className: Tt()("GameInformationVariation", Dt.f, {
          SelectedGameInformationVariation: bt
        }),
        onClick: tt => {
          if (!(0, jj.c)(tt)) return;
          const bt = (0, it.l)(jt);
          Ct.f.setItem(bt, jt)
        },
        onMouseEnter: pt.start,
        onMouseLeave: pt.cancel,
        onFocus: pt.start,
        onBlur: pt.cancel,
        style: (0, Dt.d)(Vt),
        children: [(0, et.jsx)(Dt.b, {
          image: Vt
        }), dt]
      })
    }
  },
  7442: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => it
    });
    var dt = bt(44),
      qt = bt(1545),
      Kt = bt(1590),
      Wt = bt(4748),
      Dt = bt(1136),
      Qt = bt(1427),
      Ct = bt(1473),
      Jt = bt(1434),
      Vt = bt(1116),
      pt = bt.n(Vt),
      It = bt(7438),
      Tt = bt(1317);

    function nt(tt) {
      let {
        info: jt,
        className: bt
      } = tt;
      const {
        statusText: dt,
        rowText: qt
      } = (0, It.f)();
      return (0, Tt.jsxs)("div", {
        className: pt()("GameApprovalInfoDetails", bt),
        children: [(0, Tt.jsxs)("div", {
          className: pt()("GameApprovalInfoSummary", jt.overallPassed ? "Passed" : "Failed"),
          children: [(0, Tt.jsx)(Jt.d, {
            name: jt.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Tt.jsx)("span", {
            children: dt(jt.status)
          })]
        }), jt.rows.length > 0 && (0, Tt.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: jt.rows.map((tt => {
            const {
              label: jt,
              value: bt
            } = qt(tt);
            return (0, Tt.jsxs)("div", {
              className: pt()("GameApprovalInfoRow", tt.passed ? "Passed" : "Failed"),
              children: [(0, Tt.jsx)(Jt.d, {
                name: tt.passed ? "check" : "xmark"
              }), (0, Tt.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Tt.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: jt
                }), null !== bt && (0, Tt.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: bt
                })]
              })]
            }, tt.kind)
          }))
        })]
      })
    }
    var ot = bt(1204),
      rt = bt(1461);

    function it(tt) {
      rt.NotificationProvider.showCustomPopup({
        body: () => (0, Tt.jsx)(Rt, {
          ...tt
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Rt(tt) {
      let {
        schematicId: jt,
        canOverride: bt,
        onApprovalChanged: Vt
      } = tt;
      const {
        t: pt
      } = (0, ot.J)(), {
        userContext: It
      } = (0, Dt.d)(), rt = (0, Wt.e)(), [it, Rt] = (0, dt.useState)(null), [zt, lt] = (0, dt.useState)(null), [Bt, Yt] = (0, dt.useState)(!1), Nt = (0, dt.useCallback)((() => {
        lt(null), Kt.c.getGameApprovalInfo(It, jt).then((tt => {
          rt.current && Rt(tt)
        })).catch((tt => {
          console.error("Failed to get game approval info", tt), rt.current && lt(pt("studio:approvalLoadFailed"))
        }))
      }), [It, jt, rt, pt]);
      (0, dt.useEffect)((() => {
        Nt()
      }), [Nt]);
      const vt = tt => {
        Bt || (Yt(!0), Kt.c.setGameApproval(It, jt, tt).then((() => {
          null === Vt || void 0 === Vt || Vt(), rt.current && Nt()
        })).catch((tt => {
          console.error("Failed to set game approval", tt)
        })).finally((() => {
          rt.current && Yt(!1)
        })))
      };
      return (0, Tt.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Tt.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: pt("studio:approvalTitle")
        }), !it && !zt && (0, Tt.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Tt.jsx)(Qt.b, {})
        }), zt && (0, Tt.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: zt
        }), it && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsx)(nt, {
            info: it
          }), bt && (0, Tt.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== it.manualOverride && (0, Tt.jsx)(Ct.f, {
              tooltipInner: (0, Tt.jsx)("div", {
                children: pt("studio:approvalApproveTooltip")
              }),
              children: (0, Tt.jsxs)(qt.q, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  vt(!0)
                },
                disabled: Bt,
                children: [(0, Tt.jsx)(Jt.d, {
                  name: "check"
                }), " ", pt("studio:approvalApprove")]
              })
            }), !1 !== it.manualOverride && (0, Tt.jsx)(Ct.f, {
              tooltipInner: (0, Tt.jsx)("div", {
                children: pt("studio:approvalDenyTooltip")
              }),
              children: (0, Tt.jsxs)(qt.H, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  vt(!1)
                },
                disabled: Bt,
                children: [(0, Tt.jsx)(Jt.d, {
                  name: "xmark"
                }), " ", pt("studio:approvalDeny")]
              })
            }), null !== it.manualOverride && (0, Tt.jsx)(Ct.f, {
              tooltipInner: (0, Tt.jsx)("div", {
                children: pt("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Tt.jsxs)(qt.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  vt(null)
                },
                disabled: Bt,
                children: [(0, Tt.jsx)(Jt.d, {
                  name: "arrows-rotate"
                }), " ", pt("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  7438: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      f: () => Wt
    });
    var dt = bt(348),
      qt = bt(1204);
    const Kt = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Wt() {
      const {
        t: tt,
        selectedLanguage: jt
      } = (0, qt.J)();
      return {
        statusText: jt => tt(Kt[jt]),
        rowText: bt => {
          const Kt = (tt, bt) => (0, dt.eb)((0, qt.r)(jt.code, tt), 0, bt),
            Wt = (jt, bt) => null === bt ? jt : tt("studio:approvalWithMinDays", {
              value: jt,
              days: bt
            });
          switch (bt.kind) {
            case "ownerAccountAge": {
              const jt = bt.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: tt("studio:approvalAccountAgeLabel"),
                value: Wt(tt(jt, {
                  age: Kt(jt, bt.accountAgeMs)
                }), bt.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: tt("studio:approvalSinceUnbannedLabel"), value: Wt(Kt("studio:approvalSinceUnbannedLabel", bt.sinceMs), bt.minDays)
              };
            case "reportHold": {
              const {
                detail: jt
              } = bt;
              if (null === jt) return {
                label: tt("studio:approvalUnderInvestigation"),
                value: null
              };
              const dt = jt.weightedReporters.toFixed(1),
                qt = jt.threshold.toFixed(1),
                Wt = tt("studio:approvalReportHoldLabel", {
                  hours: jt.windowHours
                });
              if (null === jt.heldUntil) return {
                label: Wt,
                value: tt("studio:approvalReportHoldValue", {
                  weightedReporters: dt,
                  threshold: qt
                })
              };
              const Dt = "studio:approvalReportHoldValueHeld";
              return {
                label: Wt,
                value: tt(Dt, {
                  weightedReporters: dt,
                  threshold: qt,
                  time: Kt(Dt, jt.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Dt(tt) {
      return null === tt.manualOverride && tt.rows.some((tt => "reportHold" === tt.kind && !tt.passed))
    }
  },
  35517: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt
    });
    var dt = bt(44),
      qt = bt(4690);

    function Kt() {
      const [tt, jt] = (0, dt.useState)(!1);
      return (0, dt.useLayoutEffect)((() => {
        let tt = !0;
        return (0, qt.c)().then((() => {
          tt && jt(!0)
        })), () => {
          tt = !1
        }
      }), []), tt
    }
  },
  10102: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => ot,
      d: () => rt
    });
    var dt = bt(142),
      qt = bt(182),
      Kt = bt(1076),
      Wt = bt(1093),
      Dt = bt(1246),
      Qt = bt(2063),
      Ct = bt(3253),
      Jt = bt(1590),
      Vt = bt(1461),
      pt = bt(1145),
      It = bt(10105),
      Tt = bt(1600),
      nt = bt(1632);

    function ot(tt, jt) {
      const bt = !0 === jt.debugResult.gameRefused,
        Kt = bt || jt.code === dt.k.REQUEST_TO_MATCHMAKING ? (0, It.g)(jt.message) : null;
      if (null !== Kt) return lt(tt, tt((0, It.l)(Kt)), tt(It.k[Kt])), !0;
      if (bt) return async function(tt) {
        const {
          gameNameWithVariation: jt,
          lobbyName: bt,
          shownLobbyName: dt
        } = Qt.gameBridge.latest("connectedGame"), qt = "classic" === jt && (0, Dt.D)(bt) ? dt : await (0, Ct.f)(tt, jt, bt);
        return "" !== qt ? tt("general:cantJoinGame", {
          game: qt
        }) : tt("general:cantJoinThisGame")
      }(tt).then((bt => {
        lt(tt, bt, jt.message)
      })), !0;
      const {
        joinFailure: Wt
      } = jt.debugResult, Jt = "refused" === (null === Wt || void 0 === Wt ? void 0 : Wt.at) ? Wt.code : null;
      return Jt === qt.b.schematicNotPublished.code ? (async function(tt, jt) {
        const bt = it(),
          dt = await zt(bt);
        if (null === dt || dt.gamePublished) return void lt(tt, tt("general:cantJoinThisGame"), jt);
        await Rt(tt, "rocket-launch", tt("studio:gameNotPublishedTitle", {
          game: dt.name
        }), tt("studio:publishInStudio"), bt)
      }(tt, jt.message), !0) : (Jt === qt.b.schematicBanned.code || Jt === qt.b.customGameTakenDown.code) && (zt(it()).then((jt => {
        rt(tt, jt)
      })), !0)
    }

    function rt(tt, jt) {
      !0 !== (null === jt || void 0 === jt ? void 0 : jt.takenDown) ? lt(tt, tt("general:cantJoinThisGame"), qt.b.customGameTakenDown.text) : Rt(tt, "lock", tt("studio:gameTakenDownTitle", {
        game: jt.name
      }), tt("studio:viewInStudio"), jt.schematicId)
    }

    function it() {
      return (0, Kt.q)(Qt.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Rt(tt, jt, bt, dt, qt) {
      !0 === await Vt.NotificationProvider.showPromptPopup({
        icon: jt,
        title: bt,
        confirmText: dt,
        cancelText: tt("general:cancel")
      }).getResult() && (0, Tt.navigatePreserveSearch)((0, nt.u)((0, Wt.b)(qt), "manage"))
    }
    async function zt(tt) {
      try {
        return await Jt.c.getGame(await pt.userContextManager.getCurrentUserContext(), tt, !0)
      } catch (jt) {
        return (0, Jt.g)(jt) || console.error(`Failed to get game ${tt}`, jt), null
      }
    }

    function lt(tt, jt, bt) {
      Vt.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: jt,
        subtitle: bt,
        confirmText: tt("general:ok"),
        cancelText: ""
      })
    }
  },
  10120: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    var dt = bt(1412),
      qt = bt(1246),
      Kt = bt(645);

    function Wt(tt) {
      return tt = function(tt, jt) {
        var bt;
        const dt = new URLSearchParams(jt),
          qt = dt.get("lobby"),
          Kt = dt.get("vm"),
          Wt = null !== (bt = qt) && void 0 !== bt ? bt : tt.lobbyName,
          Dt = null !== Kt && void 0 !== Kt ? Kt : tt.directJoinVmUrl;
        if (Wt === tt.lobbyName && Dt === tt.directJoinVmUrl) return tt;
        return {
          ...tt,
          lobbyName: Wt,
          directJoinVmUrl: Dt
        }
      }(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), tt = function(tt) {
        if ((0, Kt.C)(tt.directJoinVmUrl)) return tt;
        const jt = (0, qt.T)(tt.directJoinVmUrl);
        null === jt && (tt.directJoinVmUrl = void 0);
        return tt
      }(tt = function(tt) {
        if ((0, Kt.C)(tt.gameNameWithVariation)) return tt;
        return tt.gameNameWithVariation = (0, dt.n)(tt.gameNameWithVariation), tt
      }(tt))
    }
  },
  10105: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      f: () => Wt,
      g: () => Dt,
      k: () => Ct,
      l: () => Qt
    });
    var dt = bt(182),
      qt = bt(5363);

    function Kt(tt) {
      return Wt(tt) === dt.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function Wt(tt) {
      return "object" === typeof tt && null !== tt ? tt.code : void 0
    }

    function Dt(tt) {
      var jt;
      return null !== (jt = Object.keys(qt.b).find((jt => qt.b[jt] === tt))) && void 0 !== jt ? jt : null
    }

    function Qt(tt) {
      return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ct = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  37764: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt,
      c: () => dt
    });
    const dt = "skyblockSkills",
      qt = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);