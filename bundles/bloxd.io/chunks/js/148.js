export const id = 148;
export const ids = [148, 756];
export const modules = {
  39584: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => tL
    });
    var Yb = Qb(430),
      Vb = Qb(4551),
      Hb = Qb(4515),
      Sb = Qb(4563),
      rb = Qb(5607),
      fb = Qb(1477),
      mb = Qb(40),
      Ab = Qb(2169),
      Fb = Qb(1710),
      wb = Qb(1811),
      Xb = Qb(1385),
      Gb = Qb.n(Xb),
      Tb = Qb(2100),
      kb = Qb(73),
      ib = Qb(90),
      ab = Qb(3769),
      lb = Qb(125),
      Nb = Qb(1999),
      sb = Qb(1400),
      xb = Qb(5476),
      zb = Qb(6135),
      Pb = Qb(4123),
      gb = Qb(2367),
      Jb = Qb(5585),
      eb = Qb(2179),
      Kb = Qb(1868),
      pb = Qb(4397),
      Mb = Qb(3615),
      ob = Qb(1821),
      jb = Qb(4343),
      Ib = Qb(4449),
      Eb = Qb(1569);
    const Ob = 15e3,
      Bb = 2500;

    function hb(bb) {
      var Lb;
      let {
        eventName: Qb,
        children: Yb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), Hb = eb.g[Qb], [Sb, rb] = (0, kb.useState)((() => Date.now() >= Hb.endsAt.getTime())), [mb, Ab] = (0, kb.useState)("overall"), Fb = function(bb, Lb) {
        const {
          userContext: Qb,
          isUserContextUpdating: Yb
        } = (0, sb.e)(), Vb = `${bb}:${Lb}`, [Hb, Sb] = (0, kb.useState)({
          requestKey: Vb,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, kb.useEffect)((() => {
          if (Yb) return;
          let Hb, rb = !1;
          const fb = async () => {
            if ("visible" === document.visibilityState) try {
              const Yb = await Kb.c.getGameEventLeaderboard(Qb, {
                event: bb,
                scope: Lb
              });
              rb || Sb({
                requestKey: Vb,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Yb
                }
              })
            } catch {
              rb || Sb((bb => bb.requestKey === Vb && "loaded" === bb.leaderboard.status ? bb : {
                requestKey: Vb,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            rb || (Hb = setTimeout(fb, Ob))
          };
          return fb(), () => {
            rb = !0, clearTimeout(Hb)
          }
        }), [bb, Lb, Vb, Qb, Yb]), Hb.requestKey === Vb ? Hb.leaderboard : {
          status: "loading"
        }
      }(Qb, mb), wb = function(bb) {
        const Lb = (0, kb.useRef)(null),
          Qb = (0, kb.useRef)(0),
          Yb = (0, kb.useRef)(),
          [Vb, Hb] = (0, kb.useState)({});
        return (0, kb.useEffect)((() => {
          const Vb = null === bb || void 0 === bb ? void 0 : bb.entries;
          if (!Vb) return;
          const Sb = new Map(Vb.map((bb => [bb.player.name, bb.value]))),
            rb = Lb.current;
          if (Lb.current = Sb, null === rb) return;
          const fb = {};
          for (const [bb, Lb] of Sb) {
            const Yb = rb.get(bb);
            void 0 !== Yb && Lb > Yb && (fb[bb] = {
              amount: Lb - Yb,
              key: Qb.current++
            })
          }
          0 !== Object.keys(fb).length && (Hb(fb), clearTimeout(Yb.current), Yb.current = setTimeout((() => {
            Hb({})
          }), Bb))
        }), [bb]), (0, kb.useEffect)((() => () => {
          clearTimeout(Yb.current)
        }), []), Vb
      }("loaded" === Fb.status ? Fb.leaderboard : null), Xb = function(bb) {
        const [Lb, Qb] = (0, kb.useState)(null), Yb = "loaded" === bb.status ? bb.leaderboard.goalProgress : void 0;
        return (0, kb.useEffect)((() => {
          Yb && Qb(Yb)
        }), [Yb]), Lb
      }(Fb), Tb = Mb.e[`profileEffect_${Hb.prizePack}`], ib = Tb ? null : (0, pb.d)(Hb.prizePack);
      if (Sb) return null;
      const ab = "loaded" === Fb.status ? Fb.leaderboard : null,
        lb = null !== (Lb = null === ab || void 0 === ab ? void 0 : ab.entries) && void 0 !== Lb ? Lb : null,
        Nb = null !== ab && void 0 !== ab && ab.own && null !== lb && !lb.some((bb => bb.isOwn)) ? ab.own : null;
      return (0, Eb.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, Eb.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, Eb.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Eb.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Eb.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Eb.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Vb("gameEvents:live")]
              }), (0, Eb.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Vb("gameEvents:endsIn"), (0, Eb.jsx)(Pb.d, {
                  toTime: Hb.endsAt,
                  onReachEndOfCountdown: () => {
                    rb(!0)
                  }
                })]
              })]
            }), (0, Eb.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Vb(Hb.titleKey)
            }), (0, Eb.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Eb.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Tb || ib) && (0, Eb.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Tb && (0, Eb.jsx)(Tb, {}), ib && (0, Eb.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: ib,
                    alt: ""
                  })]
                }), (0, Eb.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Eb.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Vb("gameEvents:prize")
                  }), (0, Eb.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Vb(Hb.prizeNameKey)
                  })]
                })]
              }), (0, Eb.jsx)(tb, {
                event: Hb,
                progress: Xb
              })]
            })]
          }), (0, Eb.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Eb.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Eb.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Vb(Hb.leaderboard.titleKey)
              }), (0, Eb.jsx)(Ib.d, {
                ariaLabel: Vb("gameEvents:leaderboardScope"),
                options: eb.e.map((bb => ({
                  value: bb,
                  label: Vb(`gameEvents:${bb}Scope`)
                }))),
                value: mb,
                onChange: Ab
              })]
            }), "loading" === Fb.status && (0, Eb.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Eb.jsx)(ob.c, {})
            }), ("unavailable" === Fb.status || "loaded" === Fb.status && null === lb) && (0, Eb.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Vb("gameEvents:leaderboardUnavailable")
            }), null !== lb && 0 === lb.length && (0, Eb.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Vb("friends" === mb ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== lb && lb.length > 0 && (0, Eb.jsx)("ol", {
              className: "GameEventPanelRows",
              children: lb.map((bb => {
                const Lb = wb[bb.player.name];
                return (0, Eb.jsxs)("li", {
                  className: Gb()("GameEventPanelRow", {
                    GameEventPanelRowOwn: bb.isOwn,
                    GameEventPanelRowTop: bb.rank <= 3
                  }),
                  children: [(0, Eb.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", bb.rank]
                  }), (0, Eb.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Eb.jsx)(jb.f, {
                      playerSocialPreview: {
                        ...bb.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Lb && (0, Eb.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Lb.amount.toLocaleString()]
                  }, Lb.key), (0, Eb.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: bb.value.toLocaleString()
                  })]
                }, bb.player.name)
              }))
            }), Nb && (0, Eb.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Eb.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Nb.rank.toLocaleString()]
              }), (0, Eb.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Vb("gameEvents:yourPlace")
              }), (0, Eb.jsx)("span", {
                className: "GameEventPanelScore",
                children: Nb.value.toLocaleString()
              })]
            })]
          }), Yb]
        })
      })
    }

    function tb(bb) {
      let {
        event: Lb,
        progress: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)(), Vb = null !== Qb && Lb.prizeGoals.some(((bb, Lb) => Qb[Lb] >= bb.target));
      let Hb = 1 === Lb.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Vb && (Hb = "gameEvents:prizeEarned"), (0, Eb.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Eb.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Yb(Hb)
        }), (0, Eb.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Lb.prizeGoals.map(((bb, Lb) => {
            const Vb = null === Qb ? null : Math.min(Qb[Lb], bb.target);
            return (0, Eb.jsxs)(kb.Fragment, {
              children: [Lb > 0 && (0, Eb.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Yb("gameEvents:goalsOr")
              }), (0, Eb.jsxs)("div", {
                className: Gb()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Vb === bb.target
                }),
                children: [(0, Eb.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Yb(bb.labelKey)
                }), (0, Eb.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Eb.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Vb && void 0 !== Vb ? Vb : 0) / bb.target * 100 + "%"
                    }
                  }), null !== Vb && (0, Eb.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Vb.toLocaleString(), " / ", bb.target.toLocaleString()]
                  })]
                })]
              })]
            }, bb.board)
          }))
        })]
      })
    }
    var Cb = Qb(1919),
      qb = Qb(1986),
      ub = Qb(1374),
      cb = Qb(1271),
      yb = Qb(5576);

    function Wb(bb) {
      let {
        gameNameWithVariation: Lb
      } = bb;
      const Qb = (0, Cb.C)(Lb),
        [Yb, Vb] = (0, kb.useState)(null);
      if ((0, kb.useEffect)((() => {
          if (!Qb) return;
          let bb = !0;
          return (0, qb.h)(Qb).then((Lb => {
            bb && Vb(Lb)
          })).catch((bb => {
            console.error(`Failed to load the page copy for ${Qb.name}`, bb)
          })), () => {
            bb = !1
          }
        }), [Qb]), !Qb || !Yb || Yb.name !== Qb.name) return null;
      const Hb = (0, qb.g)(Yb),
        Sb = new Set((0, ub.e)((0, cb.o)()).map((bb => (0, Cb.v)(bb)))),
        rb = Yb.similarGames.filter((bb => Sb.has((0, Cb.v)(bb))));
      return (0, Eb.jsx)("div", {
        className: "GamePageContent",
        children: (0, Eb.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Eb.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Eb.jsx)("h2", {
              children: Hb.whatIs
            }), Yb.whatIs.map((bb => (0, Eb.jsx)("p", {
              children: bb
            }, bb)))]
          }), (0, Eb.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Eb.jsx)("h2", {
              children: Hb.howToPlay
            }), Yb.howToPlay.map((bb => (0, Eb.jsx)("p", {
              children: bb
            }, bb)))]
          }), (0, Eb.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Eb.jsx)("h2", {
              children: Hb.features
            }), (0, Eb.jsx)("ul", {
              children: Yb.features.map((bb => (0, Eb.jsx)("li", {
                children: bb
              }, bb)))
            })]
          }), (0, Eb.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Eb.jsx)("h2", {
              children: Hb.tips
            }), (0, Eb.jsx)("ul", {
              children: Yb.tips.map((bb => (0, Eb.jsx)("li", {
                children: bb
              }, bb)))
            })]
          }), (0, Eb.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Eb.jsx)("h2", {
              children: Hb.faq
            }), Yb.faq.map((bb => {
              let {
                question: Lb,
                answer: Qb
              } = bb;
              return (0, Eb.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Eb.jsx)("h3", {
                  children: Lb
                }), (0, Eb.jsx)("p", {
                  children: Qb
                })]
              }, Lb)
            }))]
          }), rb.length > 0 && (0, Eb.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Eb.jsx)("h2", {
              children: Hb.similarGames
            }), (0, Eb.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: rb.map((bb => (0, Eb.jsx)("li", {
                children: (0, Eb.jsx)(yb.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: bb
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, bb)))
            })]
          })]
        })
      })
    }
    var Db = Qb(1729),
      Ub = Qb(111),
      Zb = Qb(1403),
      nb = Qb(36902),
      vb = Qb(2058),
      Rb = Qb(1905),
      db = Qb(1889),
      bL = Qb(1995),
      LL = Qb(1833),
      QL = Qb(1694),
      YL = Qb(39587),
      VL = Qb(767),
      HL = Qb(760),
      SL = Qb(445),
      rL = Qb(1360),
      fL = Qb(1916),
      mL = Qb(4179),
      AL = Qb(23),
      FL = Qb(4014),
      wL = Qb(127),
      XL = Qb(4e3),
      GL = Qb(424),
      TL = Qb(8501),
      kL = Qb(2713);

    function iL(bb) {
      let {
        preview: Lb,
        isBroken: Qb
      } = bb;
      const Yb = null === Lb ? null : (0, Hb.g)(Lb, "small"),
        Sb = (0, Vb.c)(null !== Yb && void 0 !== Yb ? Yb : Hb.o);
      return null === Lb ? (0, Eb.jsx)("div", {
        className: Gb()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Qb
        }),
        children: (0, Eb.jsx)(Db.b, {
          name: Qb ? "triangle-exclamation" : "star"
        })
      }) : (0, Eb.jsx)("div", {
        className: Gb()("FeaturedGamesPopupSlotThumbnail", rb.e),
        style: (0, rb.d)(Sb),
        role: "img",
        "aria-label": Lb.name,
        children: (0, Eb.jsx)(rb.b, {
          image: Sb
        })
      })
    }

    function aL(bb) {
      let {
        schematicId: Lb,
        gameName: Qb
      } = bb;
      const {
        userContext: Vb
      } = (0, sb.e)(), Hb = (0, kL.e)(), [Sb, rb] = (0, kb.useState)(null), [fb, mb] = (0, kb.useState)(null), [Ab, Fb] = (0, kb.useState)(!1), Xb = (0, kb.useCallback)((() => {
        mb(null), Kb.c.getFeaturedGames(Vb).then((bb => {
          Hb.current && rb(bb.slots)
        })).catch((bb => {
          console.error("Failed to get featured games", bb), Hb.current && mb("Failed to load featured games")
        }))
      }), [Vb, Hb]);
      (0, kb.useEffect)((() => {
        Xb()
      }), [Xb]);
      const Gb = (bb, Lb) => {
        Ab || (Fb(!0), Kb.c.setFeaturedGame(Vb, bb, Lb).then((() => {
          Hb.current && Xb()
        })).catch((bb => {
          console.error("Failed to set featured game", bb), Hb.current && mb("Failed to update the featured slot")
        })).finally((() => {
          Hb.current && Fb(!1)
        })))
      };
      return (0, Eb.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Eb.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !Sb && !fb && (0, Eb.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Eb.jsx)(ob.c, {})
        }), fb && (0, Eb.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: fb
        }), Sb && (0, Eb.jsxs)(Eb.Fragment, {
          children: [(0, Eb.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Sb.map((bb => {
              const Qb = bb.schematicId === Lb,
                Vb = null === bb.schematicId,
                {
                  categoryGroup: Hb
                } = Yb.N[bb.slotId];
              return (0, Eb.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Eb.jsx)(iL, {
                  preview: bb.preview,
                  isBroken: !Vb
                }), (0, Eb.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Eb.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Yb.pb)(Hb), " \xb7 position", " ", (0, Yb.Q)(bb.slotId, Yb.Tb) + 1, " of", " ", (0, Yb.Qb)(Hb, Yb.Tb)]
                  }), Vb && (0, Eb.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Vb && null !== bb.preview && (0, Eb.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: bb.preview.name
                  }), !Vb && null === bb.preview && (0, Eb.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Eb.jsx)(Db.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Eb.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Vb && (0, Eb.jsxs)(wb.t, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Gb(bb.slotId, Lb)
                    },
                    disabled: Ab,
                    children: [(0, Eb.jsx)(Db.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !Vb && !Qb && (0, Eb.jsxs)(wb.ab, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Gb(bb.slotId, Lb)
                    },
                    disabled: Ab,
                    children: [(0, Eb.jsx)(Db.b, {
                      name: "star"
                    }), " Replace"]
                  }), !Vb && (0, Eb.jsxs)(wb.S, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Gb(bb.slotId, null)
                    },
                    disabled: Ab,
                    children: [(0, Eb.jsx)(Db.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, bb.slotId)
            }))
          }), (0, Eb.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var lL = Qb(6355),
      NL = Qb(6170),
      sL = Qb(5503);
    const xL = 8,
      zL = 12;

    function PL(bb) {
      let {
        customLobbies: Lb,
        favouriteLobbies: Qb,
        toggleLikeLobby: Yb,
        showReport: Vb
      } = bb;
      const [Hb, Sb] = (0, kb.useState)(xL);
      return (0, kb.useEffect)((() => {
        if (Hb >= Lb.length) return;
        let bb = !0;
        return (0, sL.g)().then((() => {
          bb && Sb(Hb + zL)
        })), () => {
          bb = !1
        }
      }), [Hb, Lb.length]), (0, Eb.jsx)(Eb.Fragment, {
        children: Lb.slice(0, Hb).map((bb => (0, Eb.jsx)(NL.g, {
          customLobby: bb,
          favouriteLobbies: Qb,
          toggleLikeLobby: Yb,
          showReport: Vb
        }, bb.name)))
      })
    }
    var gL = Qb(6176),
      JL = Qb(6194),
      eL = Qb(6150),
      KL = Qb(5659),
      pL = Qb(6297),
      ML = Qb(11154);
    var oL = Qb(396);
    const jL = {
      skyblock: [Qb(39619).d]
    };
    var IL = Qb(745);
    const EL = {
      listedVariations: null,
      backgroundImage: Hb.o,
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

    function OL(bb, Lb) {
      const Qb = wL.h[bb.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Hb.g)(bb, "large"),
        badges: [],
        category: bb.gameCategory,
        title: void 0 !== (null === Qb || void 0 === Qb ? void 0 : Qb.title) ? Lb(Qb.title) : bb.name,
        variationTitle: null,
        description: void 0 !== (null === Qb || void 0 === Qb ? void 0 : Qb.description) ? Lb(Qb.description) : bb.description,
        ownerSocialPreviewWithoutLocation: "owner" in bb ? bb.owner : null,
        ccu: bb.ccu,
        favourites: bb.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in bb ? bb.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function BL(bb) {
      var Lb, Qb, Yb;
      return null !== (Lb = null !== (Qb = (0, oL.k)() ? function(bb) {
        for (const [Lb, Qb] of Object.entries(jL)) {
          const Yb = [Lb, ...Qb.map((bb => (0, SL.$b)(Lb, bb)))];
          if (Yb.includes(bb)) return Yb
        }
        return null
      }(bb) : null) && void 0 !== Qb ? Qb : null === (Yb = wL.d[bb]) || void 0 === Yb ? void 0 : Yb.listedVariations) && void 0 !== Lb ? Lb : null
    }
    const hL = (0, XL.c)() ? (0, kb.lazy)((() => Promise.all([Qb.e(283), Qb.e(344), Qb.e(282), Qb.e(290), Qb.e(256)]).then((() => Qb(54656))))) : null;

    function tL() {
      const {
        gameNameWithVariation: bb
      } = (0, Rb.B)();
      if ((0, kb.useEffect)(KL.p, []), bb && (0, VL.v)(bb)) return (0, Eb.jsx)(CL, {
        urlId: bb
      }, bb);
      const Lb = bb && (0, HL.l)(bb) ? bb : "firstParty";
      return (0, Eb.jsx)(uL, {}, Lb)
    }

    function CL(bb) {
      let {
        urlId: Lb
      } = bb;
      const {
        t: Qb
      } = (0, fb.F)(), {
        userContext: Yb,
        isUserContextUpdating: Vb
      } = (0, sb.e)(), Hb = (0, kb.useMemo)((() => (0, vb.j)(Lb)), [Lb]);
      (0, kb.useMemo)((() => {
        if (null === Hb) return;
        const bb = Zb.userContextManager.peekCurrentUserContext();
        (null !== bb ? Kb.c.getGame(bb, Hb.schematicId) : Zb.userContextManager.getCurrentUserContext().then((bb => Kb.c.getGame(bb, Hb.schematicId)))).catch((bb => {
          null === (0, Kb.g)(bb) && console.error(`Failed to get the custom game ${Hb.schematicId}`, bb), (0, vb.h)(Lb)
        }))
      }), [Hb, Lb]);
      const [Sb, rb] = (0, kb.useState)(null), mb = (0, nb.e)();
      (0, kb.useEffect)((() => {
        if (null !== Hb || Vb) return;
        let bb = !0;
        return Kb.c.getGameByUrlId(Yb, Lb).then((Yb => {
          bb && (Yb.takenDown ? qL(Qb, Yb) : rb({
            urlId: Lb,
            game: Yb
          }))
        })).catch((Yb => {
          const Vb = null !== (0, Kb.g)(Yb);
          Vb || console.error(`Failed to find the custom game with urlId ${Lb}`, Yb), bb && (Vb ? qL(Qb, null) : (0, db.navigateToHomePage)())
        })), () => {
          bb = !1
        }
      }), [Lb, Hb, Vb, Yb, Qb]);
      const Ab = null !== Hb && void 0 !== Hb ? Hb : (null === Sb || void 0 === Sb ? void 0 : Sb.urlId) === Lb ? Sb.game : null;
      return null === Ab ? (0, Eb.jsx)(ob.c, {}) : mb ? (0, Eb.jsx)(uL, {
        gameNameWithVariation: (0, HL.A)(Ab.schematicId),
        knownCustomGame: Ab
      }, Ab.schematicId) : null
    }

    function qL(bb, Lb) {
      (0, db.navigateToHomePage)(), (0, ML.f)(bb, Lb)
    }

    function uL(bb) {
      var Lb, Qb, Sb, Xb, eb, pb, Mb, ob;
      let {
        gameNameWithVariation: Ib,
        knownCustomGame: Ob = null
      } = bb;
      const {
        t: Bb
      } = (0, fb.F)();
      (0, FL.h)();
      const tb = (0, FL.j)(),
        {
          userContext: qb,
          isUserContextUpdating: ub
        } = (0, sb.e)(),
        cb = (0, eL.g)(),
        yb = (0, db.useNavigatePreserveSearch)(),
        Zb = (0, Rb.B)(),
        nb = (0, kb.useMemo)((() => Ib ? {
          gameNameWithVariation: Ib
        } : Zb), [Ib, Zb]),
        vb = (0, mL.m)(nb),
        LL = (0, kb.useMemo)((() => {
          const bb = function(bb) {
            var Lb, Qb;
            const Yb = BL(bb);
            if (!Yb || 0 === Yb.length || Yb.includes(bb)) return bb;
            const Vb = mb.j.getItem((0, ab.k)(bb));
            if (Vb && Yb.includes(Vb)) return Vb;
            return null !== (Lb = null === (Qb = wL.d[bb]) || void 0 === Qb ? void 0 : Qb.defaultListedVariation) && void 0 !== Lb ? Lb : Yb[0]
          }(vb.gameNameWithVariation);
          return bb === vb.gameNameWithVariation ? vb : {
            ...vb,
            gameNameWithVariation: bb
          }
        }), [vb]);
      (0, kb.useEffect)((() => {
        const bb = vb.gameNameWithVariation;
        LL.gameNameWithVariation !== bb && bb !== (0, SL.dc)(bb) && yb((0, Cb.x)(LL.gameNameWithVariation), {
          replace: !0
        })
      }), [LL.gameNameWithVariation, vb.gameNameWithVariation, yb]);
      const [VL, XL] = (0, kb.useState)(""), kL = kb.useRef(null), [iL, sL] = (0, kb.useState)(), xL = (0, HL.l)(LL.gameNameWithVariation), zL = (0, kb.useMemo)((() => xL ? null : function(bb, Lb, Qb) {
        var Yb, Vb;
        const Sb = wL.d[bb];
        return (0, IL.I)(Sb) ? null : {
          listedVariations: BL(bb),
          backgroundImage: (0, Hb.k)(bb, (0, Hb.e)(Sb)),
          badges: (0, Ab.filterBadges)(Sb.badges),
          category: Sb.type,
          title: Qb(Sb.title),
          variationTitle: Sb.variationTitle ? Qb(Sb.variationTitle) : null,
          description: Qb(Sb.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== Lb ? null !== (Yb = Lb[bb]) && void 0 !== Yb ? Yb : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Sb.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Sb.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Vb = Sb.canCreateCustomLobbies) || void 0 === Vb || Vb,
          countdownInformation: (0, ab.g)(bb)
        }
      }(LL.gameNameWithVariation, tb, Bb)), [xL, LL.gameNameWithVariation, tb, Bb]), [KL, ML] = (0, kb.useState)(!1), [oL, jL] = (0, kb.useState)(null), [tL, CL] = (0, kb.useState)((() => Ob ? OL(Ob, Bb) : EL)), uL = null !== zL && void 0 !== zL ? zL : tL, [yL] = (0, kb.useState)(uL === EL), WL = (0, Vb.c)(uL.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: DL,
        recentlyPlayedCustomLobbies: UL
      } = (0, kb.useMemo)((() => function(bb, Lb, Qb, Yb) {
        var Vb;
        const Hb = bb => {
            const Qb = (0, HL.s)(bb),
              Yb = Lb.find((Lb => "custom" === Lb.type ? Lb.schematicId === Qb : Lb.gameNameWithVariation === bb));
            return Yb ? [...Yb.recentLobbies] : []
          },
          Sb = (0, Ab.getRecentGameNameWithVariationLobbiesKey)(bb),
          rb = null !== (Vb = mb.j.getItem(Sb)) && void 0 !== Vb ? Vb : [],
          fb = [...Hb(bb), ...rb],
          Fb = [];
        for (const mb of fb)(0, GL.F)(mb) && !Fb.includes(mb) && Fb.push(mb);
        let wb = fb;
        if (Qb) {
          const bb = Hb("classic_worlds"),
            Lb = fb.filter((Lb => !bb.includes(Lb)));
          wb = [...bb, ...Lb]
        }
        const Xb = [],
          Gb = !1 === Yb ? [] : wb;
        for (const mb of Gb)(0, GL.F)(mb) || Xb.includes(mb) || Xb.push(mb);
        return {
          recentlyPlayedPublicLobbies: Fb,
          recentlyPlayedCustomLobbies: Xb
        }
      }(LL.gameNameWithVariation, cb, uL.showWorldsInsteadOfCustomLobbies, uL.canCreateCustomLobbies)), [LL.gameNameWithVariation, cb, uL.showWorldsInsteadOfCustomLobbies, uL.canCreateCustomLobbies]), [ZL, nL] = (0, kb.useState)(!0), [vL, RL] = (0, kb.useState)([]), [dL, bQ] = (0, kb.useState)(null), [LQ, QQ] = (0, kb.useState)("explore"), YQ = (0, kb.useRef)(!1), VQ = (0, kb.useCallback)((bb => {
        (0, ib.unstable_batchedUpdates)((() => {
          sL(bb), CL((Lb => ({
            ...OL(bb, Bb),
            isFavourite: Lb.isFavourite
          })))
        }))
      }), [Bb]);
      (0, kb.useEffect)((() => {
        null === AL.c.get("gameEntrySource") && (0, AL.i)("gameInformationPageDirect")
      }), []);
      const HQ = (0, kb.useRef)(null);
      (0, kb.useEffect)((() => {
        const bb = bb => {
            HQ.current = bb.target instanceof Element ? bb.target.closest("a, button") : null
          },
          Lb = bb => {
            "Tab" === bb.key && (HQ.current = null)
          };
        return document.addEventListener("pointerdown", bb, !0), document.addEventListener("keydown", Lb, !0), () => {
          document.removeEventListener("pointerdown", bb, !0), document.removeEventListener("keydown", Lb, !0)
        }
      }), []), (0, xb.d)("Enter", (bb => {
        const Lb = bb.target instanceof Element ? bb.target : null;
        if (bb.defaultPrevented || null !== Lb && void 0 !== Lb && Lb.closest("input, textarea, select")) return;
        const Qb = null === Lb || void 0 === Lb ? void 0 : Lb.closest("a, button");
        Qb && Qb !== HQ.current || (bb.preventDefault(), kQ())
      })), (0, zb.c)(db.navigateToHomePage);
      const SQ = DL.length > 0 || UL.length > 0,
        rQ = DL[0],
        fQ = !uL.useRejoinLastLobbyButton || 0 === DL.length,
        mQ = xL && null === uL.ownerSocialPreviewWithoutLocation,
        AQ = qb.getPlayerName() === (null === iL || void 0 === iL || null === (Lb = iL.owner) || void 0 === Lb ? void 0 : Lb.name),
        FQ = null !== (Qb = null === (Sb = uL.badges.find((bb => "event" === bb.type))) || void 0 === Sb ? void 0 : Sb.event) && void 0 !== Qb ? Qb : null,
        wQ = fQ ? wb.m : wb.e,
        XQ = function(bb, Lb, Qb, Yb) {
          const Vb = void 0 === Lb || Qb ? null : Yb("homePage:rejoinLobbyNumber", {
            number: Lb
          });
          return bb.length > 0 ? {
            target: bb,
            label: Yb("general:join"),
            reserveLabel: Vb
          } : {
            target: Lb,
            label: null !== Vb && void 0 !== Vb ? Vb : Yb("general:join"),
            reserveLabel: null
          }
        }(VL, rQ, !fQ, Bb),
        GQ = (0, Eb.jsx)(Fb.d, {
          tooltipInner: (0, Eb.jsx)("div", {
            children: Bb("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Eb.jsx)(wQ, {
            className: "GameInformationButton",
            padDefaultFocus: fQ,
            showPress: !0,
            onClick: () => {
              kQ()
            },
            children: (0, Eb.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [fQ && (0, Eb.jsxs)(Eb.Fragment, {
                children: [(0, Eb.jsx)(Db.b, {
                  name: "play"
                }), " "]
              }), Bb("homePage:quickPlay")]
            })
          })
        });
      (0, kb.useEffect)((() => {
        if (!xL || ub) return;
        let bb = !0;
        const Lb = (0, HL.s)(LL.gameNameWithVariation);
        return Kb.c.getGame(qb, Lb).then((Lb => {
          bb && (Lb.takenDown ? jL({
            ownGame: Lb
          }) : VQ(Lb))
        })).catch((Lb => {
          const Qb = null !== (0, Kb.g)(Lb);
          Qb || console.error("Failed to get Custom Game information", Lb), bb && (Qb ? jL({
            ownGame: null
          }) : (0, db.navigateToHomePage)())
        })), Kb.c.getFavouriteGames(qb).then((Qb => {
          bb && CL((bb => ({
            ...bb,
            isFavourite: Qb.includes(Lb)
          })))
        })).catch((Lb => {
          console.error("Failed to get favourite games", Lb), bb && ML(!0)
        })), () => {
          bb = !1
        }
      }), [xL, ub, LL.gameNameWithVariation, VQ, qb]), (0, kb.useEffect)((() => {
        null !== oL && qL(Bb, oL.ownGame)
      }), [oL, Bb]);
      const TQ = !xL && null === zL;

      function kQ(bb) {
        (0, pL.h)(), yb((0, lb.b)(LL.gameNameWithVariation, bb))
      }(0, kb.useEffect)((() => {
        TQ && (0, db.navigateToHomePage)()
      }), [TQ]), (0, kb.useEffect)((() => {
        if (!1 === uL.canCreateCustomLobbies) return;
        let bb = !0;
        return null !== uL.showWorldsInsteadOfCustomLobbies && !1 === ub && (nL(!0), Kb.c.getFavouriteLobbies(qb).then((bb => {
          bQ(bb)
        })), Kb.c.getOpenCustomLobbies(qb, {
          gameNameWithVariation: uL.showWorldsInsteadOfCustomLobbies ? "classic" : LL.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === LQ,
          onlyFavouriteLobbies: "favourite" === LQ
        }).then((Lb => {
          bb && (0, ib.unstable_batchedUpdates)((() => {
            RL(Lb), nL(!1)
          }))
        })).catch((Lb => {
          console.error("Failed to get open custom lobbies", Lb), bb && nL(!1)
        }))), () => {
          bb = !1
        }
      }), [ub, LL, LQ, uL.showWorldsInsteadOfCustomLobbies, uL.canCreateCustomLobbies, qb]);
      const iQ = (0, kb.useCallback)((async bb => {
          try {
            if (!dL) return;
            dL.includes(bb) ? (Kb.c.unfavouriteLobby(qb, bb), bQ(dL.filter((Lb => Lb !== bb)))) : (Kb.c.favouriteLobby(qb, bb).catch((bb => {
              console.error("Failed to favourite lobby", bb)
            })), bQ([...dL, bb]))
          } catch (Lb) {
            console.error("Failed to like lobby", Lb)
          }
        }), [qb, dL]),
        aQ = (null === iL || void 0 === iL ? void 0 : iL.schematicId) === (0, HL.s)(vb.gameNameWithVariation) ? iL : null,
        lQ = aQ && (0, Cb.G)(vb.gameNameWithVariation, (bb => Bb(bb)), aQ);
      (0, bL.g)(aQ && (0, Cb.x)(vb.gameNameWithVariation, aQ));
      const NQ = Ub.featureFlags.canUseCustomLobbies && !0 === uL.canCreateCustomLobbies,
        sQ = (0, Eb.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, Eb.jsx)(Wb, {
            gameNameWithVariation: LL.gameNameWithVariation
          })
        });
      return (0, Eb.jsx)(Eb.Fragment, {
        children: (0, Eb.jsxs)("article", {
          className: Gb()("GameInformation", {
            GameInformationFadeIn: yL,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Xb = uL.countdownInformation) || void 0 === Xb ? void 0 : Xb.type)
          }),
          children: [lQ && (0, Eb.jsx)(Nb.d, {
            meta: lQ
          }), (0, Eb.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Eb.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Eb.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Eb.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Eb.jsx)("div", {
                  className: Gb()("GameInformationTopBackgroundImage", rb.e),
                  style: (0, rb.d)(WL),
                  children: (0, Eb.jsx)(rb.b, {
                    image: WL
                  })
                })]
              }), (0, Eb.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Eb.jsx)(lL.c, {}), (0, Eb.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Eb.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Eb.jsxs)("div", {
                      className: Gb()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: mQ
                      }),
                      children: [uL.badges.map((bb => (0, Eb.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${bb.type}`,
                        children: (0, Eb.jsx)(Jb.e, {
                          badge: bb
                        })
                      }, bb.type))), xL && (0, Eb.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Eb.jsx)(gb.d, {
                          text: (0, Yb.hb)({
                            type: "playerCrafted"
                          })
                        })
                      }), uL.category && (0, Eb.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Eb.jsx)(gb.d, {
                          text: [{
                            str: (0, Yb.kb)(uL.category).toUpperCase()
                          }]
                        })
                      }), null !== uL.ccu && (0, Eb.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Eb.jsx)(Db.b, {
                          name: "user"
                        }), (0, GL.N)(uL.ccu), " online"]
                      }), null !== uL.ownerSocialPreviewWithoutLocation && (0, Eb.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Eb.jsx)("span", {
                          children: "Made by"
                        }), (0, Eb.jsx)(jb.f, {
                          playerSocialPreview: {
                            ...uL.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), mQ && (0, Eb.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Eb.jsx)("span", {
                          children: "Made by"
                        }), (0, Eb.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== uL.favourites && (null !== uL.isFavourite || xL && !KL) && (0, Eb.jsx)(wb.B, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== YQ.current && (YQ.current = !0, null !== uL.isFavourite)) {
                              const bb = (0, HL.s)(LL.gameNameWithVariation);
                              let Lb;
                              uL.isFavourite ? (Lb = -1, Kb.c.unfavouriteGame(qb, bb).catch((bb => {
                                console.error("Failed to get unfavourite game", bb)
                              })).finally((() => {
                                YQ.current = !1
                              }))) : (Lb = 1, Kb.c.favouriteGame(qb, bb).catch((bb => {
                                console.error("Failed to get favourite game", bb)
                              })).finally((() => {
                                YQ.current = !1
                              }))), CL((bb => ({
                                ...bb,
                                isFavourite: !bb.isFavourite
                              }))), CL((bb => ({
                                ...bb,
                                favourites: bb.favourites + Lb
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (eb = uL.isFavourite) && void 0 !== eb && eb,
                        disabled: null === uL.isFavourite,
                        className: Gb()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === uL.isFavourite
                        })
                      }, null === uL.isFavourite ? "pending" : "known"), xL && !mQ && Ub.featureFlags.useSocialFeatures && !AQ && (0, Eb.jsx)(gL.b, {
                        targetType: "customGame",
                        targetId: (0, HL.s)(LL.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (qb.playerHasRank("developer") || qb.playerHasRank("admin") && AQ) && (0, Eb.jsxs)(wb.m, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          yb((0, fL.p)((0, rL.e)(LL.gameNameWithVariation, !0)))
                        },
                        children: [(0, Eb.jsx)(Db.b, {
                          name: "star-christmas"
                        }), " ", Bb("studio:viewInStudio")]
                      }), xL && qb.playerHasRank("developer") && (0, Eb.jsxs)(wb.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, TL.d)({
                            schematicId: (0, HL.s)(LL.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Eb.jsx)(Db.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), xL && qb.playerHasRank("developer") && (0, Eb.jsxs)(wb.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          QL.NotificationProvider.showCustomPopup({
                            body: () => (0, Eb.jsx)(aL, {
                              schematicId: (0, HL.s)(LL.gameNameWithVariation),
                              gameName: uL.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Eb.jsx)(Db.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (pb = uL.countdownInformation) || void 0 === pb ? void 0 : pb.type) && (0, Eb.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Eb.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Eb.jsx)(Pb.d, {
                            toTime: uL.countdownInformation.countdownToTime
                          })]
                        }), (0, Eb.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: uL.countdownInformation.previewText
                        })]
                      })]
                    }, mQ ? "pending" : "shown"), (0, Eb.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Eb.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Eb.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [uL.title, " ", uL.variationTitle && (null === (Mb = wL.d[LL.gameNameWithVariation]) || void 0 === Mb ? void 0 : Mb.variationThumbnailUseBigRatio) && (0, Eb.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: uL.variationTitle
                          })]
                        })
                      }), uL.listedVariations && uL.listedVariations.length > 1 && (0, Eb.jsx)("div", {
                        className: Gb()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (ob = wL.d[LL.gameNameWithVariation]) || void 0 === ob ? void 0 : ob.variationThumbnailUseBigRatio
                        }),
                        children: uL.listedVariations.map((bb => {
                          var Lb, Qb;
                          return (0, Eb.jsxs)(cL, {
                            variation: bb,
                            isSelected: LL.gameNameWithVariation === bb,
                            children: [null !== tb && (0, Eb.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Eb.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Eb.jsx)(Db.b, {
                                  name: "user"
                                }), " ", (0, GL.N)(null !== (Lb = tb[bb]) && void 0 !== Lb ? Lb : 0)]
                              })
                            }), (0, Eb.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Bb(null !== (Qb = wL.d[bb].variationTitle) && void 0 !== Qb ? Qb : wL.d[bb].title)
                            }), (0, Eb.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, Ab.filterBadges)(wL.d[bb].badges).map((bb => (0, Eb.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + bb.type,
                                children: (0, Eb.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Eb.jsx)(Jb.e, {
                                    badge: bb
                                  })
                                })
                              }, bb.type)))
                            })]
                          }, bb)
                        }))
                      })]
                    }), uL.description && (0, Eb.jsx)("p", {
                      className: "GameInformationDescription",
                      children: uL.description
                    })]
                  }), (0, Eb.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Eb.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!fQ && (0, Eb.jsx)(Fb.d, {
                        tooltipInner: (0, Eb.jsx)("div", {
                          children: Bb("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Eb.jsx)(wb.m, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            kQ(rQ)
                          },
                          children: (0, Eb.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Eb.jsx)(Db.b, {
                              name: "play"
                            }), " ", Bb("homePage:rejoinLobbyNumber", {
                              number: rQ
                            })]
                          })
                        })
                      }), fQ && GQ]
                    }), (0, Eb.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!fQ && GQ, (0, Eb.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Eb.jsx)(Db.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Eb.jsx)(Tb.d, {
                          className: "JoinLobbyInput",
                          placeholderText: Bb("homePage:lobbyName"),
                          maxLength: GL.J,
                          domRef: kL,
                          onValueChange: bb => {
                            bb = (0, GL.nb)(bb), XL(bb)
                          },
                          onEnter: () => {
                            kQ(XQ.target)
                          }
                        }), (0, Eb.jsx)(wb.e, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            kQ(XQ.target)
                          },
                          children: (0, Eb.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Eb.jsx)("span", {
                              children: XQ.label
                            }), null !== XQ.reserveLabel && (0, Eb.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: XQ.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Eb.jsxs)("section", {
                      className: Gb()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !SQ
                      }),
                      children: [(0, Eb.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Eb.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Eb.jsx)(Db.b, {
                            name: "clock-rotate-left"
                          }), SQ && (0, Eb.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Bb("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Eb.jsx)(JL.d, {
                        lobbyGroups: [DL, UL],
                        onLobbyClick: bb => {
                          kQ(bb)
                        },
                        keyPrefix: LL.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== FQ && (0, Eb.jsx)(hb, {
                eventName: FQ,
                children: hL && !xL && (0, Eb.jsx)(kb.Suspense, {
                  fallback: null,
                  children: (0, Eb.jsx)(hL, {
                    gameNameWithVariation: LL.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), uL.description && (0, Eb.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: uL.description
              }), hL && null === FQ && !xL && (0, Eb.jsx)(kb.Suspense, {
                fallback: null,
                children: (0, Eb.jsx)(hL, {
                  gameNameWithVariation: LL.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), NQ && (0, Eb.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Eb.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Eb.jsxs)("div", {
                  className: Gb()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === uL.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === uL.showWorldsInsteadOfCustomLobbies && (0, Eb.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Eb.jsx)(Db.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Eb.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Eb.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Bb("game:worlds")]
                    })]
                  }), !1 === uL.showWorldsInsteadOfCustomLobbies && (0, Eb.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Eb.jsx)(Db.b, {
                      name: "joystick"
                    }), (0, Eb.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Eb.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Bb("homePage:customLobbies")]
                    })]
                  }), (0, Eb.jsx)(wb.ab, {
                    onClick: () => {
                      QQ("explore")
                    },
                    active: "explore" === LQ,
                    children: Bb("general:explore")
                  }), (0, Eb.jsx)(wb.ab, {
                    onClick: () => {
                      QQ("favourite")
                    },
                    active: "favourite" === LQ,
                    children: Bb("homePage:favouriteLobbies")
                  }), (0, Eb.jsx)(wb.ab, {
                    onClick: () => {
                      QQ("owned")
                    },
                    active: "owned" === LQ,
                    children: Bb("homePage:ownedLobbies")
                  })]
                }), (0, Eb.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Eb.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Eb.jsx)(NL.c, {
                      label: "Create",
                      onClick: () => {
                        QL.NotificationProvider.showCustomPopup({
                          body: bb => (0, Eb.jsx)(YL.CreateCustomLobby, {
                            gameNameWithVariation: LL.gameNameWithVariation,
                            close: bb
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === ZL && (0, Eb.jsx)(NL.j, {}), !1 === ZL && (0, Eb.jsx)(PL, {
                      customLobbies: vL,
                      favouriteLobbies: dL,
                      toggleLikeLobby: iQ,
                      showReport: Ub.featureFlags.useSocialFeatures && "owned" !== LQ
                    })]
                  }), sQ]
                })]
              })
            })]
          }), !NQ && sQ]
        })
      })
    }

    function cL(bb) {
      let {
        variation: Lb,
        isSelected: Qb,
        children: Yb
      } = bb;
      const fb = wL.d[Lb],
        Ab = (0, Hb.k)(Lb, (0, Hb.m)(fb)),
        Fb = (0, Vb.c)(Ab),
        wb = (0, Sb.c)([(0, Hb.h)(Lb, (0, Hb.e)(fb))]);
      return (0, Eb.jsxs)(db.LinkPreserveSearch, {
        to: (0, Cb.x)(Lb),
        replace: !0,
        className: Gb()("GameInformationVariation", rb.e, {
          SelectedGameInformationVariation: Qb
        }),
        onClick: bb => {
          if (!(0, LL.b)(bb)) return;
          const Qb = (0, ab.k)(Lb);
          mb.j.setItem(Qb, Lb)
        },
        onMouseEnter: wb.start,
        onMouseLeave: wb.cancel,
        onFocus: wb.start,
        onBlur: wb.cancel,
        style: (0, rb.d)(Fb),
        children: [(0, Eb.jsx)(rb.b, {
          image: Fb
        }), Yb]
      })
    }
  },
  8501: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => ab
    });
    var Yb = Qb(73),
      Vb = Qb(1811),
      Hb = Qb(1868),
      Sb = Qb(2713),
      rb = Qb(1400),
      fb = Qb(1821),
      mb = Qb(1710),
      Ab = Qb(1729),
      Fb = Qb(1385),
      wb = Qb.n(Fb),
      Xb = Qb(8498),
      Gb = Qb(1569);

    function Tb(bb) {
      let {
        info: Lb,
        className: Qb
      } = bb;
      const {
        statusText: Yb,
        rowText: Vb
      } = (0, Xb.g)();
      return (0, Gb.jsxs)("div", {
        className: wb()("GameApprovalInfoDetails", Qb),
        children: [(0, Gb.jsxs)("div", {
          className: wb()("GameApprovalInfoSummary", Lb.overallPassed ? "Passed" : "Failed"),
          children: [(0, Gb.jsx)(Ab.b, {
            name: Lb.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Gb.jsx)("span", {
            children: Yb(Lb.status)
          })]
        }), Lb.rows.length > 0 && (0, Gb.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Lb.rows.map((bb => {
            const {
              label: Lb,
              value: Qb
            } = Vb(bb);
            return (0, Gb.jsxs)("div", {
              className: wb()("GameApprovalInfoRow", bb.passed ? "Passed" : "Failed"),
              children: [(0, Gb.jsx)(Ab.b, {
                name: bb.passed ? "check" : "xmark"
              }), (0, Gb.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Gb.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Lb
                }), null !== Qb && (0, Gb.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Qb
                })]
              })]
            }, bb.kind)
          }))
        })]
      })
    }
    var kb = Qb(1477),
      ib = Qb(1694);

    function ab(bb) {
      ib.NotificationProvider.showCustomPopup({
        body: () => (0, Gb.jsx)(lb, {
          ...bb
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function lb(bb) {
      let {
        schematicId: Lb,
        canOverride: Qb,
        onApprovalChanged: Fb
      } = bb;
      const {
        t: wb
      } = (0, kb.F)(), {
        userContext: Xb
      } = (0, rb.e)(), ib = (0, Sb.e)(), [ab, lb] = (0, Yb.useState)(null), [Nb, sb] = (0, Yb.useState)(null), [xb, zb] = (0, Yb.useState)(!1), Pb = (0, Yb.useCallback)((() => {
        sb(null), Hb.c.getGameApprovalInfo(Xb, Lb).then((bb => {
          ib.current && lb(bb)
        })).catch((bb => {
          console.error("Failed to get game approval info", bb), ib.current && sb(wb("studio:approvalLoadFailed"))
        }))
      }), [Xb, Lb, ib, wb]);
      (0, Yb.useEffect)((() => {
        Pb()
      }), [Pb]);
      const gb = bb => {
        xb || (zb(!0), Hb.c.setGameApproval(Xb, Lb, bb).then((() => {
          null === Fb || void 0 === Fb || Fb(), ib.current && Pb()
        })).catch((bb => {
          console.error("Failed to set game approval", bb)
        })).finally((() => {
          ib.current && zb(!1)
        })))
      };
      return (0, Gb.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Gb.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: wb("studio:approvalTitle")
        }), !ab && !Nb && (0, Gb.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Gb.jsx)(fb.c, {})
        }), Nb && (0, Gb.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Nb
        }), ab && (0, Gb.jsxs)(Gb.Fragment, {
          children: [(0, Gb.jsx)(Tb, {
            info: ab
          }), Qb && (0, Gb.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== ab.manualOverride && (0, Gb.jsx)(mb.d, {
              tooltipInner: (0, Gb.jsx)("div", {
                children: wb("studio:approvalApproveTooltip")
              }),
              children: (0, Gb.jsxs)(Vb.m, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  gb(!0)
                },
                disabled: xb,
                children: [(0, Gb.jsx)(Ab.b, {
                  name: "check"
                }), " ", wb("studio:approvalApprove")]
              })
            }), !1 !== ab.manualOverride && (0, Gb.jsx)(mb.d, {
              tooltipInner: (0, Gb.jsx)("div", {
                children: wb("studio:approvalDenyTooltip")
              }),
              children: (0, Gb.jsxs)(Vb.S, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  gb(!1)
                },
                disabled: xb,
                children: [(0, Gb.jsx)(Ab.b, {
                  name: "xmark"
                }), " ", wb("studio:approvalDeny")]
              })
            }), null !== ab.manualOverride && (0, Gb.jsx)(mb.d, {
              tooltipInner: (0, Gb.jsx)("div", {
                children: wb("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Gb.jsxs)(Vb.e, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  gb(null)
                },
                disabled: xb,
                children: [(0, Gb.jsx)(Ab.b, {
                  name: "arrows-rotate"
                }), " ", wb("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8498: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      g: () => Sb
    });
    var Yb = Qb(445),
      Vb = Qb(1477);
    const Hb = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Sb() {
      const {
        t: bb,
        selectedLanguage: Lb
      } = (0, Vb.F)();
      return {
        statusText: Lb => bb(Hb[Lb]),
        rowText: Qb => {
          const Hb = (bb, Qb) => (0, Yb.fb)((0, Vb.p)(Lb.code, bb), 0, Qb),
            Sb = (Lb, Qb) => null === Qb ? Lb : bb("studio:approvalWithMinDays", {
              value: Lb,
              days: Qb
            });
          switch (Qb.kind) {
            case "ownerAccountAge": {
              const Lb = Qb.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: bb("studio:approvalAccountAgeLabel"),
                value: Sb(bb(Lb, {
                  age: Hb(Lb, Qb.accountAgeMs)
                }), Qb.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: bb("studio:approvalSinceUnbannedLabel"), value: Sb(Hb("studio:approvalSinceUnbannedLabel", Qb.sinceMs), Qb.minDays)
              };
            case "reportHold": {
              const {
                detail: Lb
              } = Qb;
              if (null === Lb) return {
                label: bb("studio:approvalUnderInvestigation"),
                value: null
              };
              const Yb = Lb.weightedReporters.toFixed(1),
                Vb = Lb.threshold.toFixed(1),
                Sb = bb("studio:approvalReportHoldLabel", {
                  hours: Lb.windowHours
                });
              if (null === Lb.heldUntil) return {
                label: Sb,
                value: bb("studio:approvalReportHoldValue", {
                  weightedReporters: Yb,
                  threshold: Vb
                })
              };
              const rb = "studio:approvalReportHoldValueHeld";
              return {
                label: Sb,
                value: bb(rb, {
                  weightedReporters: Yb,
                  threshold: Vb,
                  time: Hb(rb, Lb.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function rb(bb) {
      return null === bb.manualOverride && bb.rows.some((bb => "reportHold" === bb.kind && !bb.passed))
    }
  },
  36902: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb
    });
    var Yb = Qb(73),
      Vb = Qb(5503);

    function Hb() {
      const [bb, Lb] = (0, Yb.useState)(!1);
      return (0, Yb.useLayoutEffect)((() => {
        let bb = !0;
        return (0, Vb.g)().then((() => {
          bb && Lb(!0)
        })), () => {
          bb = !1
        }
      }), []), bb
    }
  },
  11154: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => kb,
      f: () => ib
    });
    var Yb = Qb(725),
      Vb = Qb(901),
      Hb = Qb(760),
      Sb = Qb(1360),
      rb = Qb(424),
      fb = Qb(2415),
      mb = Qb(3769),
      Ab = Qb(1868),
      Fb = Qb(1694),
      wb = Qb(1403),
      Xb = Qb(11149),
      Gb = Qb(1889),
      Tb = Qb(1916);

    function kb(bb, Lb) {
      const Qb = !0 === Lb.debugResult.gameRefused,
        Hb = Qb || Lb.code === Yb.m.REQUEST_TO_MATCHMAKING ? (0, Xb.m)(Lb.message) : null;
      if (null !== Hb) return sb(bb, bb((0, Xb.s)(Hb)), bb(Xb.q[Hb])), !0;
      if (Qb) return async function(bb) {
        const {
          gameNameWithVariation: Lb,
          lobbyName: Qb,
          shownLobbyName: Yb
        } = fb.gameBridge.latest("connectedGame"), Vb = "classic" === Lb && (0, rb.z)(Qb) ? Yb : await (0, mb.d)(bb, Lb, Qb);
        return "" !== Vb ? bb("general:cantJoinGame", {
          game: Vb
        }) : bb("general:cantJoinThisGame")
      }(bb).then((Qb => {
        sb(bb, Qb, Lb.message)
      })), !0;
      const {
        joinFailure: Sb
      } = Lb.debugResult, Ab = "refused" === (null === Sb || void 0 === Sb ? void 0 : Sb.at) ? Sb.code : null;
      return Ab === Vb.d.reviewLobbyEmpty.code ? (sb(bb, bb("general:cantJoinThisGame"), Vb.d.reviewLobbyEmpty.text), !0) : Ab === Vb.d.schematicNotPublished.code ? (async function(bb, Lb) {
        const Qb = ab(),
          Yb = await Nb(Qb);
        if (null === Yb || Yb.gamePublished || !await async function(bb) {
            const Lb = await wb.userContextManager.getCurrentUserContext();
            return !Lb.playerHasRank("developer") || Lb.getPlayerName() === bb.owner.name
          }(Yb)) return void sb(bb, bb("general:cantJoinThisGame"), Lb);
        await lb(bb, "rocket-launch", bb("studio:gameNotPublishedTitle", {
          game: Yb.name
        }), bb("studio:publishInStudio"), Qb)
      }(bb, Lb.message), !0) : (Ab === Vb.d.schematicBanned.code || Ab === Vb.d.customGameTakenDown.code) && (Nb(ab()).then((Lb => {
        ib(bb, Lb)
      })), !0)
    }

    function ib(bb, Lb) {
      !0 !== (null === Lb || void 0 === Lb ? void 0 : Lb.takenDown) ? sb(bb, bb("general:cantJoinThisGame"), Vb.d.customGameTakenDown.text) : lb(bb, "lock", bb("studio:gameTakenDownTitle", {
        game: Lb.name
      }), bb("studio:viewInStudio"), Lb.schematicId)
    }

    function ab() {
      return (0, Hb.s)(fb.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function lb(bb, Lb, Qb, Yb, Vb) {
      !0 === await Fb.NotificationProvider.showPromptPopup({
        icon: Lb,
        title: Qb,
        confirmText: Yb,
        cancelText: bb("general:cancel")
      }).getResult() && (0, Gb.navigatePreserveSearch)((0, Tb.p)((0, Sb.c)(Vb), "manage"))
    }
    async function Nb(bb) {
      try {
        return await Ab.c.getGame(await wb.userContextManager.getCurrentUserContext(), bb, !0)
      } catch (Lb) {
        return (0, Ab.f)(Lb) || console.error(`Failed to get game ${bb}`, Lb), null
      }
    }

    function sb(bb, Lb, Qb) {
      Fb.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Lb,
        subtitle: Qb,
        confirmText: bb("general:ok"),
        cancelText: ""
      })
    }
  },
  11149: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => fb,
      k: () => Sb,
      l: () => Ab,
      m: () => Fb,
      q: () => Xb,
      s: () => wb
    });
    var Yb = Qb(901),
      Vb = Qb(6206);

    function Hb(bb) {
      return Sb(bb) === Yb.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Sb(bb) {
      return "object" === typeof bb && null !== bb ? bb.code : void 0
    }
    const rb = new Set([Yb.d.failedConnectionArgs.code, Yb.d.failedConnectionArgs2.code, Yb.d.failedConnectionArgs4.code, Yb.d.failedConnectionArgs5.code]);

    function fb(bb) {
      return "refused" === (null === bb || void 0 === bb ? void 0 : bb.at) && rb.has(bb.code)
    }
    let mb = 0;

    function Ab() {
      return mb++, 1 === mb ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Fb(bb) {
      var Lb;
      return null !== (Lb = Object.keys(Vb.c).find((Lb => Vb.c[Lb] === bb))) && void 0 !== Lb ? Lb : null
    }

    function wb(bb) {
      return "notWhitelisted" === bb ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Xb = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39619: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      e: () => Yb
    });
    const Yb = "skyblockSkills",
      Vb = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);