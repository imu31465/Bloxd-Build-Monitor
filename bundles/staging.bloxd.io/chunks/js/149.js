export const id = 149;
export const ids = [149, 758];
export const modules = {
  39830: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => IQ
    });
    var le = je(439),
      Me = je(4625),
      ae = je(4581),
      Re = je(4647),
      ne = je(5683),
      Ye = je(1412),
      re = je(42),
      oe = je(2119),
      Ke = je(1652),
      ie = je(1768),
      Ae = je(1315),
      we = je.n(Ae),
      fe = je(2052),
      Ne = je(69),
      Pe = je(89),
      me = je(3828),
      pe = je(136),
      ce = je(1950),
      ve = je(1333),
      Se = je(5551),
      he = je(6182),
      Ge = je(4182),
      Fe = je(2320),
      ge = je(5657),
      te = je(2129),
      Be = je(1837),
      ze = je(4438),
      Le = je(3684),
      Te = je(1782),
      Ue = je(4395),
      qe = je(4521),
      Je = je(1515);
    const We = 15e3,
      Ce = 2500;

    function ye(ee) {
      var Qe;
      let {
        eventName: je,
        children: le
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)(), ae = te.f[je], [Re, ne] = (0, Ne.useState)((() => Date.now() >= ae.endsAt.getTime())), [re, oe] = (0, Ne.useState)("overall"), Ke = function(ee, Qe) {
        const {
          userContext: je,
          isUserContextUpdating: le
        } = (0, ve.c)(), Me = `${ee}:${Qe}`, [ae, Re] = (0, Ne.useState)({
          requestKey: Me,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Ne.useEffect)((() => {
          if (le) return;
          let ae, ne = !1;
          const Ye = async () => {
            if ("visible" === document.visibilityState) try {
              const le = await Be.b.getGameEventLeaderboard(je, {
                event: ee,
                scope: Qe
              });
              ne || Re({
                requestKey: Me,
                leaderboard: {
                  status: "loaded",
                  leaderboard: le
                }
              })
            } catch {
              ne || Re((ee => ee.requestKey === Me && "loaded" === ee.leaderboard.status ? ee : {
                requestKey: Me,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            ne || (ae = setTimeout(Ye, We))
          };
          return Ye(), () => {
            ne = !0, clearTimeout(ae)
          }
        }), [ee, Qe, Me, je, le]), ae.requestKey === Me ? ae.leaderboard : {
          status: "loading"
        }
      }(je, re), ie = function(ee) {
        const Qe = (0, Ne.useRef)(null),
          je = (0, Ne.useRef)(0),
          le = (0, Ne.useRef)(),
          [Me, ae] = (0, Ne.useState)({});
        return (0, Ne.useEffect)((() => {
          const Me = null === ee || void 0 === ee ? void 0 : ee.entries;
          if (!Me) return;
          const Re = new Map(Me.map((ee => [ee.player.name, ee.value]))),
            ne = Qe.current;
          if (Qe.current = Re, null === ne) return;
          const Ye = {};
          for (const [ee, Qe] of Re) {
            const le = ne.get(ee);
            void 0 !== le && Qe > le && (Ye[ee] = {
              amount: Qe - le,
              key: je.current++
            })
          }
          0 !== Object.keys(Ye).length && (ae(Ye), clearTimeout(le.current), le.current = setTimeout((() => {
            ae({})
          }), Ce))
        }), [ee]), (0, Ne.useEffect)((() => () => {
          clearTimeout(le.current)
        }), []), Me
      }("loaded" === Ke.status ? Ke.leaderboard : null), Ae = function(ee) {
        const [Qe, je] = (0, Ne.useState)(null), le = "loaded" === ee.status ? ee.leaderboard.goalProgress : void 0;
        return (0, Ne.useEffect)((() => {
          le && je(le)
        }), [le]), Qe
      }(Ke), fe = Le.f[`profileEffect_${ae.prizePack}`], Pe = fe ? null : (0, ze.d)(ae.prizePack);
      if (Re) return null;
      const me = "loaded" === Ke.status ? Ke.leaderboard : null,
        pe = null !== (Qe = null === me || void 0 === me ? void 0 : me.entries) && void 0 !== Qe ? Qe : null,
        ce = null !== me && void 0 !== me && me.own && null !== pe && !pe.some((ee => ee.isOwn)) ? me.own : null;
      return (0, Je.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, Je.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, Je.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Je.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Je.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Je.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Me("gameEvents:live")]
              }), (0, Je.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Me("gameEvents:endsIn"), (0, Je.jsx)(Ge.d, {
                  toTime: ae.endsAt,
                  onReachEndOfCountdown: () => {
                    ne(!0)
                  }
                })]
              })]
            }), (0, Je.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Me(ae.titleKey)
            }), (0, Je.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Je.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(fe || Pe) && (0, Je.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [fe && (0, Je.jsx)(fe, {}), Pe && (0, Je.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: Pe,
                    alt: ""
                  })]
                }), (0, Je.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Je.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Me("gameEvents:prize")
                  }), (0, Je.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Me(ae.prizeNameKey)
                  })]
                })]
              }), (0, Je.jsx)(Ie, {
                event: ae,
                progress: Ae
              })]
            })]
          }), (0, Je.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Je.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Je.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Me(ae.leaderboard.titleKey)
              }), (0, Je.jsx)(qe.b, {
                ariaLabel: Me("gameEvents:leaderboardScope"),
                options: te.b.map((ee => ({
                  value: ee,
                  label: Me(`gameEvents:${ee}Scope`)
                }))),
                value: re,
                onChange: oe
              })]
            }), "loading" === Ke.status && (0, Je.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Je.jsx)(Te.d, {})
            }), ("unavailable" === Ke.status || "loaded" === Ke.status && null === pe) && (0, Je.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Me("gameEvents:leaderboardUnavailable")
            }), null !== pe && 0 === pe.length && (0, Je.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Me("friends" === re ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== pe && pe.length > 0 && (0, Je.jsx)("ol", {
              className: "GameEventPanelRows",
              children: pe.map((ee => {
                const Qe = ie[ee.player.name];
                return (0, Je.jsxs)("li", {
                  className: we()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ee.isOwn,
                    GameEventPanelRowTop: ee.rank <= 3
                  }),
                  children: [(0, Je.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ee.rank]
                  }), (0, Je.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Je.jsx)(Ue.d, {
                      playerSocialPreview: {
                        ...ee.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Qe && (0, Je.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Qe.amount.toLocaleString()]
                  }, Qe.key), (0, Je.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ee.value.toLocaleString()
                  })]
                }, ee.player.name)
              }))
            }), ce && (0, Je.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Je.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", ce.rank.toLocaleString()]
              }), (0, Je.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Me("gameEvents:yourPlace")
              }), (0, Je.jsx)("span", {
                className: "GameEventPanelScore",
                children: ce.value.toLocaleString()
              })]
            })]
          }), le]
        })
      })
    }

    function Ie(ee) {
      let {
        event: Qe,
        progress: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)(), Me = null !== je && Qe.prizeGoals.some(((ee, Qe) => je[Qe] >= ee.target));
      let ae = 1 === Qe.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Me && (ae = "gameEvents:prizeEarned"), (0, Je.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Je.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: le(ae)
        }), (0, Je.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Qe.prizeGoals.map(((ee, Qe) => {
            const Me = null === je ? null : Math.min(je[Qe], ee.target);
            return (0, Je.jsxs)(Ne.Fragment, {
              children: [Qe > 0 && (0, Je.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: le("gameEvents:goalsOr")
              }), (0, Je.jsxs)("div", {
                className: we()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Me === ee.target
                }),
                children: [(0, Je.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: le(ee.labelKey)
                }), (0, Je.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Je.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Me && void 0 !== Me ? Me : 0) / ee.target * 100 + "%"
                    }
                  }), null !== Me && (0, Je.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Me.toLocaleString(), " / ", ee.target.toLocaleString()]
                  })]
                })]
              })]
            }, ee.board)
          }))
        })]
      })
    }
    var He = je(1884),
      se = je(1938),
      be = je(1301),
      de = je(1209),
      ke = je(5648);

    function Oe(ee) {
      let {
        gameNameWithVariation: Qe
      } = ee;
      const je = (0, He.w)(Qe),
        [le, Me] = (0, Ne.useState)(null);
      if ((0, Ne.useEffect)((() => {
          if (!je) return;
          let ee = !0;
          return (0, se.g)(je).then((Qe => {
            ee && Me(Qe)
          })).catch((ee => {
            console.error(`Failed to load the page copy for ${je.name}`, ee)
          })), () => {
            ee = !1
          }
        }), [je]), !je || !le || le.name !== je.name) return null;
      const ae = (0, se.c)(le),
        Re = new Set((0, be.b)((0, de.i)()).map((ee => (0, He.t)(ee)))),
        ne = le.similarGames.filter((ee => Re.has((0, He.t)(ee))));
      return (0, Je.jsx)("div", {
        className: "GamePageContent",
        children: (0, Je.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Je.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Je.jsx)("h2", {
              children: ae.whatIs
            }), le.whatIs.map((ee => (0, Je.jsx)("p", {
              children: ee
            }, ee)))]
          }), (0, Je.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Je.jsx)("h2", {
              children: ae.howToPlay
            }), le.howToPlay.map((ee => (0, Je.jsx)("p", {
              children: ee
            }, ee)))]
          }), (0, Je.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Je.jsx)("h2", {
              children: ae.features
            }), (0, Je.jsx)("ul", {
              children: le.features.map((ee => (0, Je.jsx)("li", {
                children: ee
              }, ee)))
            })]
          }), (0, Je.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Je.jsx)("h2", {
              children: ae.tips
            }), (0, Je.jsx)("ul", {
              children: le.tips.map((ee => (0, Je.jsx)("li", {
                children: ee
              }, ee)))
            })]
          }), (0, Je.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Je.jsx)("h2", {
              children: ae.faq
            }), le.faq.map((ee => {
              let {
                question: Qe,
                answer: je
              } = ee;
              return (0, Je.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Je.jsx)("h3", {
                  children: Qe
                }), (0, Je.jsx)("p", {
                  children: je
                })]
              }, Qe)
            }))]
          }), ne.length > 0 && (0, Je.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Je.jsx)("h2", {
              children: ae.similarGames
            }), (0, Je.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: ne.map((ee => (0, Je.jsx)("li", {
                children: (0, Je.jsx)(ke.d, {
                  source: {
                    type: "game",
                    gameNameWithVariation: ee
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, ee)))
            })]
          })]
        })
      })
    }
    var Xe = je(1676),
      xe = je(117),
      Ee = je(1336),
      Ve = je(37190),
      ue = je(2014),
      Ze = je(1863),
      De = je(1850),
      eQ = je(1948),
      QQ = je(1796),
      jQ = je(1638),
      lQ = je(39832),
      MQ = je(762),
      aQ = je(746),
      RQ = je(450),
      nQ = je(1288),
      YQ = je(1876),
      rQ = je(4234),
      oQ = je(20),
      KQ = je(4080),
      iQ = je(145),
      AQ = je(4067),
      wQ = je(430),
      fQ = je(8528),
      NQ = je(2703);

    function PQ(ee) {
      let {
        preview: Qe,
        isBroken: je
      } = ee;
      const le = null === Qe ? null : (0, ae.g)(Qe, "small"),
        Re = (0, Me.c)(null !== le && void 0 !== le ? le : ae.r);
      return null === Qe ? (0, Je.jsx)("div", {
        className: we()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: je
        }),
        children: (0, Je.jsx)(Xe.e, {
          name: je ? "triangle-exclamation" : "star"
        })
      }) : (0, Je.jsx)("div", {
        className: we()("FeaturedGamesPopupSlotThumbnail", ne.h),
        style: (0, ne.e)(Re),
        role: "img",
        "aria-label": Qe.name,
        children: (0, Je.jsx)(ne.d, {
          image: Re
        })
      })
    }

    function mQ(ee) {
      let {
        schematicId: Qe,
        gameName: je
      } = ee;
      const {
        userContext: Me
      } = (0, ve.c)(), ae = (0, NQ.b)(), [Re, ne] = (0, Ne.useState)(null), [Ye, re] = (0, Ne.useState)(null), [oe, Ke] = (0, Ne.useState)(!1), Ae = (0, Ne.useCallback)((() => {
        re(null), Be.b.getFeaturedGames(Me).then((ee => {
          ae.current && ne(ee.slots)
        })).catch((ee => {
          console.error("Failed to get featured games", ee), ae.current && re("Failed to load featured games")
        }))
      }), [Me, ae]);
      (0, Ne.useEffect)((() => {
        Ae()
      }), [Ae]);
      const we = (ee, Qe) => {
        oe || (Ke(!0), Be.b.setFeaturedGame(Me, ee, Qe).then((() => {
          ae.current && Ae()
        })).catch((ee => {
          console.error("Failed to set featured game", ee), ae.current && re("Failed to update the featured slot")
        })).finally((() => {
          ae.current && Ke(!1)
        })))
      };
      return (0, Je.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Je.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !Re && !Ye && (0, Je.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Je.jsx)(Te.d, {})
        }), Ye && (0, Je.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Ye
        }), Re && (0, Je.jsxs)(Je.Fragment, {
          children: [(0, Je.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Re.map((ee => {
              const je = ee.schematicId === Qe,
                Me = null === ee.schematicId,
                {
                  categoryGroup: ae
                } = le.T[ee.slotId];
              return (0, Je.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Je.jsx)(PQ, {
                  preview: ee.preview,
                  isBroken: !Me
                }), (0, Je.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Je.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, le.ub)(ae), " \xb7 position", " ", (0, le.W)(ee.slotId, le.Ub) + 1, " of", " ", (0, le.Tb)(ae, le.Ub)]
                  }), Me && (0, Je.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Me && null !== ee.preview && (0, Je.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ee.preview.name
                  }), !Me && null === ee.preview && (0, Je.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Je.jsx)(Xe.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Je.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Me && (0, Je.jsxs)(ie.w, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      we(ee.slotId, Qe)
                    },
                    disabled: oe,
                    children: [(0, Je.jsx)(Xe.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !Me && !je && (0, Je.jsxs)(ie.$, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      we(ee.slotId, Qe)
                    },
                    disabled: oe,
                    children: [(0, Je.jsx)(Xe.e, {
                      name: "star"
                    }), " Replace"]
                  }), !Me && (0, Je.jsxs)(ie.T, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      we(ee.slotId, null)
                    },
                    disabled: oe,
                    children: [(0, Je.jsx)(Xe.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ee.slotId)
            }))
          }), (0, Je.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var pQ = je(6398),
      cQ = je(6231),
      vQ = je(5582);
    const SQ = 8,
      hQ = 12;

    function GQ(ee) {
      let {
        customLobbies: Qe,
        favouriteLobbies: je,
        toggleLikeLobby: le,
        showReport: Me
      } = ee;
      const [ae, Re] = (0, Ne.useState)(SQ);
      return (0, Ne.useEffect)((() => {
        if (ae >= Qe.length) return;
        let ee = !0;
        return (0, vQ.f)().then((() => {
          ee && Re(ae + hQ)
        })), () => {
          ee = !1
        }
      }), [ae, Qe.length]), (0, Je.jsx)(Je.Fragment, {
        children: Qe.slice(0, ae).map((ee => (0, Je.jsx)(cQ.i, {
          customLobby: ee,
          favouriteLobbies: je,
          toggleLikeLobby: le,
          showReport: Me
        }, ee.name)))
      })
    }
    var FQ = je(6234),
      gQ = je(6249),
      tQ = je(6202),
      BQ = je(5717),
      zQ = je(6353),
      LQ = je(11311);
    var TQ = je(409);
    const UQ = {
      skyblock: [je(39863).c]
    };
    var qQ = je(735);
    const JQ = {
      listedVariations: null,
      backgroundImage: ae.r,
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

    function WQ(ee, Qe) {
      const je = iQ.f[ee.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, ae.g)(ee, "large"),
        badges: [],
        category: ee.gameCategory,
        title: void 0 !== (null === je || void 0 === je ? void 0 : je.title) ? Qe(je.title) : ee.name,
        variationTitle: null,
        description: void 0 !== (null === je || void 0 === je ? void 0 : je.description) ? Qe(je.description) : ee.description,
        ownerSocialPreviewWithoutLocation: "owner" in ee ? ee.owner : null,
        ccu: ee.ccu,
        favourites: ee.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in ee ? ee.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function CQ(ee) {
      var Qe, je, le;
      return null !== (Qe = null !== (je = (0, TQ.k)() ? function(ee) {
        for (const [Qe, je] of Object.entries(UQ)) {
          const le = [Qe, ...je.map((ee => (0, RQ.bc)(Qe, ee)))];
          if (le.includes(ee)) return le
        }
        return null
      }(ee) : null) && void 0 !== je ? je : null === (le = iQ.d[ee]) || void 0 === le ? void 0 : le.listedVariations) && void 0 !== Qe ? Qe : null
    }
    const yQ = (0, AQ.d)() ? (0, Ne.lazy)((() => Promise.all([je.e(284), je.e(346), je.e(283), je.e(291), je.e(257)]).then((() => je(54904))))) : null;

    function IQ() {
      const {
        gameNameWithVariation: ee
      } = (0, Ze.z)();
      if ((0, Ne.useEffect)(BQ.u, []), ee && (0, MQ.t)(ee)) return (0, Je.jsx)(HQ, {
        urlId: ee
      }, ee);
      const Qe = ee && (0, aQ.j)(ee) ? ee : "firstParty";
      return (0, Je.jsx)(bQ, {}, Qe)
    }

    function HQ(ee) {
      let {
        urlId: Qe
      } = ee;
      const {
        t: je
      } = (0, Ye.F)(), {
        userContext: le,
        isUserContextUpdating: Me
      } = (0, ve.c)(), ae = (0, Ne.useMemo)((() => (0, ue.j)(Qe)), [Qe]);
      (0, Ne.useMemo)((() => {
        if (null === ae) return;
        const ee = Ee.userContextManager.peekCurrentUserContext();
        (null !== ee ? Be.b.getGame(ee, ae.schematicId) : Ee.userContextManager.getCurrentUserContext().then((ee => Be.b.getGame(ee, ae.schematicId)))).catch((ee => {
          null === (0, Be.e)(ee) && console.error(`Failed to get the custom game ${ae.schematicId}`, ee), (0, ue.i)(Qe)
        }))
      }), [ae, Qe]);
      const [Re, ne] = (0, Ne.useState)(null), re = (0, Ve.c)();
      (0, Ne.useEffect)((() => {
        if (null !== ae || Me) return;
        let ee = !0;
        return Be.b.getGameByUrlId(le, Qe).then((le => {
          ee && (le.takenDown ? sQ(je, le) : ne({
            urlId: Qe,
            game: le
          }))
        })).catch((le => {
          const Me = null !== (0, Be.e)(le);
          Me || console.error(`Failed to find the custom game with urlId ${Qe}`, le), ee && (Me ? sQ(je, null) : (0, De.navigateToHomePage)())
        })), () => {
          ee = !1
        }
      }), [Qe, ae, Me, le, je]);
      const oe = null !== ae && void 0 !== ae ? ae : (null === Re || void 0 === Re ? void 0 : Re.urlId) === Qe ? Re.game : null;
      return null === oe ? (0, Je.jsx)(Te.d, {}) : re ? (0, Je.jsx)(bQ, {
        gameNameWithVariation: (0, aQ.v)(oe.schematicId),
        knownCustomGame: oe
      }, oe.schematicId) : null
    }

    function sQ(ee, Qe) {
      (0, De.navigateToHomePage)(), (0, LQ.e)(ee, Qe)
    }

    function bQ(ee) {
      var Qe, je, Re, Ae, te, ze, Le, Te;
      let {
        gameNameWithVariation: qe,
        knownCustomGame: We = null
      } = ee;
      const {
        t: Ce
      } = (0, Ye.F)();
      (0, KQ.f)();
      const Ie = (0, KQ.j)(),
        {
          userContext: se,
          isUserContextUpdating: be
        } = (0, ve.c)(),
        de = (0, tQ.c)(),
        ke = (0, De.useNavigatePreserveSearch)(),
        Ee = (0, Ze.z)(),
        Ve = (0, Ne.useMemo)((() => qe ? {
          gameNameWithVariation: qe
        } : Ee), [qe, Ee]),
        ue = (0, rQ.r)(Ve),
        QQ = (0, Ne.useMemo)((() => {
          const ee = function(ee) {
            var Qe, je;
            const le = CQ(ee);
            if (!le || 0 === le.length || le.includes(ee)) return ee;
            const Me = re.i.getItem((0, me.j)(ee));
            if (Me && le.includes(Me)) return Me;
            return null !== (Qe = null === (je = iQ.d[ee]) || void 0 === je ? void 0 : je.defaultListedVariation) && void 0 !== Qe ? Qe : le[0]
          }(ue.gameNameWithVariation);
          return ee === ue.gameNameWithVariation ? ue : {
            ...ue,
            gameNameWithVariation: ee
          }
        }), [ue]);
      (0, Ne.useEffect)((() => {
        const ee = ue.gameNameWithVariation;
        QQ.gameNameWithVariation !== ee && ee !== (0, RQ.dc)(ee) && ke((0, He.u)(QQ.gameNameWithVariation), {
          replace: !0
        })
      }), [QQ.gameNameWithVariation, ue.gameNameWithVariation, ke]);
      const [MQ, AQ] = (0, Ne.useState)(""), NQ = Ne.useRef(null), [PQ, vQ] = (0, Ne.useState)(), SQ = (0, aQ.j)(QQ.gameNameWithVariation), hQ = (0, Ne.useMemo)((() => SQ ? null : function(ee, Qe, je) {
        var le, Me;
        const Re = iQ.d[ee];
        return (0, qQ.F)(Re) ? null : {
          listedVariations: CQ(ee),
          backgroundImage: (0, ae.m)(ee, (0, ae.e)(Re)),
          badges: (0, oe.filterBadges)(Re.badges),
          category: Re.type,
          title: je(Re.title),
          variationTitle: Re.variationTitle ? je(Re.variationTitle) : null,
          description: je(Re.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== Qe ? null !== (le = Qe[ee]) && void 0 !== le ? le : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Re.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Re.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Me = Re.canCreateCustomLobbies) || void 0 === Me || Me,
          countdownInformation: (0, me.h)(ee)
        }
      }(QQ.gameNameWithVariation, Ie, Ce)), [SQ, QQ.gameNameWithVariation, Ie, Ce]), [BQ, LQ] = (0, Ne.useState)(!1), [TQ, UQ] = (0, Ne.useState)(null), [IQ, HQ] = (0, Ne.useState)((() => We ? WQ(We, Ce) : JQ)), bQ = null !== hQ && void 0 !== hQ ? hQ : IQ, [kQ] = (0, Ne.useState)(bQ === JQ), OQ = (0, Me.c)(bQ.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: XQ,
        recentlyPlayedCustomLobbies: xQ
      } = (0, Ne.useMemo)((() => function(ee, Qe, je, le) {
        var Me;
        const ae = ee => {
            const je = (0, aQ.p)(ee),
              le = Qe.find((Qe => "custom" === Qe.type ? Qe.schematicId === je : Qe.gameNameWithVariation === ee));
            return le ? [...le.recentLobbies] : []
          },
          Re = (0, oe.getRecentGameNameWithVariationLobbiesKey)(ee),
          ne = null !== (Me = re.i.getItem(Re)) && void 0 !== Me ? Me : [],
          Ye = [...ae(ee), ...ne],
          Ke = [];
        for (const re of Ye)(0, wQ.J)(re) && !Ke.includes(re) && Ke.push(re);
        let ie = Ye;
        if (je) {
          const ee = ae("classic_worlds"),
            Qe = Ye.filter((Qe => !ee.includes(Qe)));
          ie = [...ee, ...Qe]
        }
        const Ae = [],
          we = !1 === le ? [] : ie;
        for (const re of we)(0, wQ.J)(re) || Ae.includes(re) || Ae.push(re);
        return {
          recentlyPlayedPublicLobbies: Ke,
          recentlyPlayedCustomLobbies: Ae
        }
      }(QQ.gameNameWithVariation, de, bQ.showWorldsInsteadOfCustomLobbies, bQ.canCreateCustomLobbies)), [QQ.gameNameWithVariation, de, bQ.showWorldsInsteadOfCustomLobbies, bQ.canCreateCustomLobbies]), [EQ, VQ] = (0, Ne.useState)(!0), [uQ, ZQ] = (0, Ne.useState)([]), [DQ, ej] = (0, Ne.useState)(null), [Qj, jj] = (0, Ne.useState)("explore"), lj = (0, Ne.useRef)(!1), Mj = (0, Ne.useCallback)((ee => {
        (0, Pe.unstable_batchedUpdates)((() => {
          vQ(ee), HQ((Qe => ({
            ...WQ(ee, Ce),
            isFavourite: Qe.isFavourite
          })))
        }))
      }), [Ce]);
      (0, Ne.useEffect)((() => {
        null === oQ.d.get("gameEntrySource") && (0, oQ.k)("gameInformationPageDirect")
      }), []);
      const aj = (0, Ne.useRef)(null);
      (0, Ne.useEffect)((() => {
        const ee = ee => {
            aj.current = ee.target instanceof Element ? ee.target.closest("a, button") : null
          },
          Qe = ee => {
            "Tab" === ee.key && (aj.current = null)
          };
        return document.addEventListener("pointerdown", ee, !0), document.addEventListener("keydown", Qe, !0), () => {
          document.removeEventListener("pointerdown", ee, !0), document.removeEventListener("keydown", Qe, !0)
        }
      }), []), (0, Se.b)("Enter", (ee => {
        const Qe = ee.target instanceof Element ? ee.target : null;
        if (ee.defaultPrevented || null !== Qe && void 0 !== Qe && Qe.closest("input, textarea, select")) return;
        const je = null === Qe || void 0 === Qe ? void 0 : Qe.closest("a, button");
        je && je !== aj.current || (ee.preventDefault(), Nj())
      })), (0, he.d)(De.navigateToHomePage);
      const Rj = XQ.length > 0 || xQ.length > 0,
        nj = XQ[0],
        Yj = !bQ.useRejoinLastLobbyButton || 0 === XQ.length,
        rj = SQ && null === bQ.ownerSocialPreviewWithoutLocation,
        oj = se.getPlayerName() === (null === PQ || void 0 === PQ || null === (Qe = PQ.owner) || void 0 === Qe ? void 0 : Qe.name),
        Kj = null !== (je = null === (Re = bQ.badges.find((ee => "event" === ee.type))) || void 0 === Re ? void 0 : Re.event) && void 0 !== je ? je : null,
        ij = Yj ? ie.t : ie.i,
        Aj = function(ee, Qe, je, le) {
          const Me = void 0 === Qe || je ? null : le("homePage:rejoinLobbyNumber", {
            number: Qe
          });
          return ee.length > 0 ? {
            target: ee,
            label: le("general:join"),
            reserveLabel: Me
          } : {
            target: Qe,
            label: null !== Me && void 0 !== Me ? Me : le("general:join"),
            reserveLabel: null
          }
        }(MQ, nj, !Yj, Ce),
        wj = (0, Je.jsx)(Ke.g, {
          tooltipInner: (0, Je.jsx)("div", {
            children: Ce("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Je.jsx)(ij, {
            className: "GameInformationButton",
            padDefaultFocus: Yj,
            showPress: !0,
            onClick: () => {
              Nj()
            },
            children: (0, Je.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Yj && (0, Je.jsxs)(Je.Fragment, {
                children: [(0, Je.jsx)(Xe.e, {
                  name: "play"
                }), " "]
              }), Ce("homePage:quickPlay")]
            })
          })
        });
      (0, Ne.useEffect)((() => {
        if (!SQ || be) return;
        let ee = !0;
        const Qe = (0, aQ.p)(QQ.gameNameWithVariation);
        return Be.b.getGame(se, Qe).then((Qe => {
          ee && (Qe.takenDown ? UQ({
            ownGame: Qe
          }) : Mj(Qe))
        })).catch((Qe => {
          const je = null !== (0, Be.e)(Qe);
          je || console.error("Failed to get Custom Game information", Qe), ee && (je ? UQ({
            ownGame: null
          }) : (0, De.navigateToHomePage)())
        })), Be.b.getFavouriteGames(se).then((je => {
          ee && HQ((ee => ({
            ...ee,
            isFavourite: je.includes(Qe)
          })))
        })).catch((Qe => {
          console.error("Failed to get favourite games", Qe), ee && LQ(!0)
        })), () => {
          ee = !1
        }
      }), [SQ, be, QQ.gameNameWithVariation, Mj, se]), (0, Ne.useEffect)((() => {
        null !== TQ && sQ(Ce, TQ.ownGame)
      }), [TQ, Ce]);
      const fj = !SQ && null === hQ;

      function Nj(ee) {
        (0, zQ.g)(), ke((0, pe.b)(QQ.gameNameWithVariation, ee))
      }(0, Ne.useEffect)((() => {
        fj && (0, De.navigateToHomePage)()
      }), [fj]), (0, Ne.useEffect)((() => {
        if (!1 === bQ.canCreateCustomLobbies) return;
        let ee = !0;
        return null !== bQ.showWorldsInsteadOfCustomLobbies && !1 === be && (VQ(!0), Be.b.getFavouriteLobbies(se).then((ee => {
          ej(ee)
        })), Be.b.getOpenCustomLobbies(se, {
          gameNameWithVariation: bQ.showWorldsInsteadOfCustomLobbies ? "classic" : QQ.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Qj,
          onlyFavouriteLobbies: "favourite" === Qj
        }).then((Qe => {
          ee && (0, Pe.unstable_batchedUpdates)((() => {
            ZQ(Qe), VQ(!1)
          }))
        })).catch((Qe => {
          console.error("Failed to get open custom lobbies", Qe), ee && VQ(!1)
        }))), () => {
          ee = !1
        }
      }), [be, QQ, Qj, bQ.showWorldsInsteadOfCustomLobbies, bQ.canCreateCustomLobbies, se]);
      const Pj = (0, Ne.useCallback)((async ee => {
          try {
            if (!DQ) return;
            DQ.includes(ee) ? (Be.b.unfavouriteLobby(se, ee), ej(DQ.filter((Qe => Qe !== ee)))) : (Be.b.favouriteLobby(se, ee).catch((ee => {
              console.error("Failed to favourite lobby", ee)
            })), ej([...DQ, ee]))
          } catch (Qe) {
            console.error("Failed to like lobby", Qe)
          }
        }), [se, DQ]),
        mj = (null === PQ || void 0 === PQ ? void 0 : PQ.schematicId) === (0, aQ.p)(ue.gameNameWithVariation) ? PQ : null,
        pj = mj && (0, He.y)(ue.gameNameWithVariation, (ee => Ce(ee)), mj);
      (0, eQ.g)(mj && (0, He.u)(ue.gameNameWithVariation, mj));
      const cj = xe.featureFlags.canUseCustomLobbies && !0 === bQ.canCreateCustomLobbies,
        vj = (0, Je.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, Je.jsx)(Oe, {
            gameNameWithVariation: QQ.gameNameWithVariation
          })
        });
      return (0, Je.jsx)(Je.Fragment, {
        children: (0, Je.jsxs)("article", {
          className: we()("GameInformation", {
            GameInformationFadeIn: kQ,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Ae = bQ.countdownInformation) || void 0 === Ae ? void 0 : Ae.type)
          }),
          children: [pj && (0, Je.jsx)(ce.d, {
            meta: pj
          }), (0, Je.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Je.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Je.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Je.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Je.jsx)("div", {
                  className: we()("GameInformationTopBackgroundImage", ne.h),
                  style: (0, ne.e)(OQ),
                  children: (0, Je.jsx)(ne.d, {
                    image: OQ
                  })
                })]
              }), (0, Je.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Je.jsx)(pQ.b, {}), (0, Je.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Je.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Je.jsxs)("div", {
                      className: we()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: rj
                      }),
                      children: [bQ.badges.map((ee => (0, Je.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ee.type}`,
                        children: (0, Je.jsx)(ge.b, {
                          badge: ee
                        })
                      }, ee.type))), SQ && (0, Je.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Je.jsx)(Fe.e, {
                          text: (0, le.nb)({
                            type: "playerCrafted"
                          })
                        })
                      }), bQ.category && (0, Je.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Je.jsx)(Fe.e, {
                          text: [{
                            str: (0, le.qb)(bQ.category).toUpperCase()
                          }]
                        })
                      }), null !== bQ.ccu && (0, Je.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Je.jsx)(Xe.e, {
                          name: "user"
                        }), (0, wQ.T)(bQ.ccu), " online"]
                      }), null !== bQ.ownerSocialPreviewWithoutLocation && (0, Je.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Je.jsx)("span", {
                          children: "Made by"
                        }), (0, Je.jsx)(Ue.d, {
                          playerSocialPreview: {
                            ...bQ.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), rj && (0, Je.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Je.jsx)("span", {
                          children: "Made by"
                        }), (0, Je.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== bQ.favourites && (null !== bQ.isFavourite || SQ && !BQ) && (0, Je.jsx)(ie.F, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== lj.current && (lj.current = !0, null !== bQ.isFavourite)) {
                              const ee = (0, aQ.p)(QQ.gameNameWithVariation);
                              let Qe;
                              bQ.isFavourite ? (Qe = -1, Be.b.unfavouriteGame(se, ee).catch((ee => {
                                console.error("Failed to get unfavourite game", ee)
                              })).finally((() => {
                                lj.current = !1
                              }))) : (Qe = 1, Be.b.favouriteGame(se, ee).catch((ee => {
                                console.error("Failed to get favourite game", ee)
                              })).finally((() => {
                                lj.current = !1
                              }))), HQ((ee => ({
                                ...ee,
                                isFavourite: !ee.isFavourite
                              }))), HQ((ee => ({
                                ...ee,
                                favourites: ee.favourites + Qe
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (te = bQ.isFavourite) && void 0 !== te && te,
                        disabled: null === bQ.isFavourite,
                        className: we()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === bQ.isFavourite
                        })
                      }, null === bQ.isFavourite ? "pending" : "known"), SQ && !rj && xe.featureFlags.useSocialFeatures && !oj && (0, Je.jsx)(FQ.e, {
                        targetType: "customGame",
                        targetId: (0, aQ.p)(QQ.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (se.playerHasRank("developer") || se.playerHasRank("admin") && oj) && (0, Je.jsxs)(ie.t, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          ke((0, YQ.w)((0, nQ.d)(QQ.gameNameWithVariation, !0)))
                        },
                        children: [(0, Je.jsx)(Xe.e, {
                          name: "star-christmas"
                        }), " ", Ce("studio:viewInStudio")]
                      }), SQ && se.playerHasRank("developer") && (0, Je.jsxs)(ie.i, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, fQ.b)({
                            schematicId: (0, aQ.p)(QQ.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Je.jsx)(Xe.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), SQ && se.playerHasRank("developer") && (0, Je.jsxs)(ie.i, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          jQ.NotificationProvider.showCustomPopup({
                            body: () => (0, Je.jsx)(mQ, {
                              schematicId: (0, aQ.p)(QQ.gameNameWithVariation),
                              gameName: bQ.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Je.jsx)(Xe.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (ze = bQ.countdownInformation) || void 0 === ze ? void 0 : ze.type) && (0, Je.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Je.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Je.jsx)(Ge.d, {
                            toTime: bQ.countdownInformation.countdownToTime
                          })]
                        }), (0, Je.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: bQ.countdownInformation.previewText
                        })]
                      })]
                    }, rj ? "pending" : "shown"), (0, Je.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Je.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Je.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [bQ.title, " ", bQ.variationTitle && (null === (Le = iQ.d[QQ.gameNameWithVariation]) || void 0 === Le ? void 0 : Le.variationThumbnailUseBigRatio) && (0, Je.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: bQ.variationTitle
                          })]
                        })
                      }), bQ.listedVariations && bQ.listedVariations.length > 1 && (0, Je.jsx)("div", {
                        className: we()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Te = iQ.d[QQ.gameNameWithVariation]) || void 0 === Te ? void 0 : Te.variationThumbnailUseBigRatio
                        }),
                        children: bQ.listedVariations.map((ee => {
                          var Qe, je;
                          return (0, Je.jsxs)(dQ, {
                            variation: ee,
                            isSelected: QQ.gameNameWithVariation === ee,
                            children: [null !== Ie && (0, Je.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Je.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Je.jsx)(Xe.e, {
                                  name: "user"
                                }), " ", (0, wQ.T)(null !== (Qe = Ie[ee]) && void 0 !== Qe ? Qe : 0)]
                              })
                            }), (0, Je.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Ce(null !== (je = iQ.d[ee].variationTitle) && void 0 !== je ? je : iQ.d[ee].title)
                            }), (0, Je.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, oe.filterBadges)(iQ.d[ee].badges).map((ee => (0, Je.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ee.type,
                                children: (0, Je.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Je.jsx)(ge.b, {
                                    badge: ee
                                  })
                                })
                              }, ee.type)))
                            })]
                          }, ee)
                        }))
                      })]
                    }), bQ.description && (0, Je.jsx)("p", {
                      className: "GameInformationDescription",
                      children: bQ.description
                    })]
                  }), (0, Je.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Je.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Yj && (0, Je.jsx)(Ke.g, {
                        tooltipInner: (0, Je.jsx)("div", {
                          children: Ce("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Je.jsx)(ie.t, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            Nj(nj)
                          },
                          children: (0, Je.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Je.jsx)(Xe.e, {
                              name: "play"
                            }), " ", Ce("homePage:rejoinLobbyNumber", {
                              number: nj
                            })]
                          })
                        })
                      }), Yj && wj]
                    }), (0, Je.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Yj && wj, (0, Je.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Je.jsx)(Xe.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Je.jsx)(fe.b, {
                          className: "JoinLobbyInput",
                          placeholderText: Ce("homePage:lobbyName"),
                          maxLength: wQ.R,
                          domRef: NQ,
                          onValueChange: ee => {
                            ee = (0, wQ.tb)(ee), AQ(ee)
                          },
                          onEnter: () => {
                            Nj(Aj.target)
                          }
                        }), (0, Je.jsx)(ie.i, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            Nj(Aj.target)
                          },
                          children: (0, Je.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Je.jsx)("span", {
                              children: Aj.label
                            }), null !== Aj.reserveLabel && (0, Je.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Aj.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Je.jsxs)("section", {
                      className: we()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Rj
                      }),
                      children: [(0, Je.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Je.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Je.jsx)(Xe.e, {
                            name: "clock-rotate-left"
                          }), Rj && (0, Je.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Ce("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Je.jsx)(gQ.c, {
                        lobbyGroups: [XQ, xQ],
                        onLobbyClick: ee => {
                          Nj(ee)
                        },
                        keyPrefix: QQ.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Kj && (0, Je.jsx)(ye, {
                eventName: Kj,
                children: yQ && !SQ && (0, Je.jsx)(Ne.Suspense, {
                  fallback: null,
                  children: (0, Je.jsx)(yQ, {
                    gameNameWithVariation: QQ.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), bQ.description && (0, Je.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: bQ.description
              }), yQ && null === Kj && !SQ && (0, Je.jsx)(Ne.Suspense, {
                fallback: null,
                children: (0, Je.jsx)(yQ, {
                  gameNameWithVariation: QQ.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), cj && (0, Je.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Je.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Je.jsxs)("div", {
                  className: we()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === bQ.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === bQ.showWorldsInsteadOfCustomLobbies && (0, Je.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Je.jsx)(Xe.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Je.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Je.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Ce("game:worlds")]
                    })]
                  }), !1 === bQ.showWorldsInsteadOfCustomLobbies && (0, Je.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Je.jsx)(Xe.e, {
                      name: "joystick"
                    }), (0, Je.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Je.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Ce("homePage:customLobbies")]
                    })]
                  }), (0, Je.jsx)(ie.$, {
                    onClick: () => {
                      jj("explore")
                    },
                    active: "explore" === Qj,
                    children: Ce("general:explore")
                  }), (0, Je.jsx)(ie.$, {
                    onClick: () => {
                      jj("favourite")
                    },
                    active: "favourite" === Qj,
                    children: Ce("homePage:favouriteLobbies")
                  }), (0, Je.jsx)(ie.$, {
                    onClick: () => {
                      jj("owned")
                    },
                    active: "owned" === Qj,
                    children: Ce("homePage:ownedLobbies")
                  })]
                }), (0, Je.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Je.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Je.jsx)(cQ.e, {
                      label: "Create",
                      onClick: () => {
                        jQ.NotificationProvider.showCustomPopup({
                          body: ee => (0, Je.jsx)(lQ.CreateCustomLobby, {
                            gameNameWithVariation: QQ.gameNameWithVariation,
                            close: ee
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === EQ && (0, Je.jsx)(cQ.m, {}), !1 === EQ && (0, Je.jsx)(GQ, {
                      customLobbies: uQ,
                      favouriteLobbies: DQ,
                      toggleLikeLobby: Pj,
                      showReport: xe.featureFlags.useSocialFeatures && "owned" !== Qj
                    })]
                  }), vj]
                })]
              })
            })]
          }), !cj && vj]
        })
      })
    }

    function dQ(ee) {
      let {
        variation: Qe,
        isSelected: je,
        children: le
      } = ee;
      const Ye = iQ.d[Qe],
        oe = (0, ae.m)(Qe, (0, ae.o)(Ye)),
        Ke = (0, Me.c)(oe),
        ie = (0, Re.e)([(0, ae.k)(Qe, (0, ae.e)(Ye))]);
      return (0, Je.jsxs)(De.LinkPreserveSearch, {
        to: (0, He.u)(Qe),
        replace: !0,
        className: we()("GameInformationVariation", ne.h, {
          SelectedGameInformationVariation: je
        }),
        onClick: ee => {
          if (!(0, QQ.e)(ee)) return;
          const je = (0, me.j)(Qe);
          re.i.setItem(je, Qe)
        },
        onMouseEnter: ie.start,
        onMouseLeave: ie.cancel,
        onFocus: ie.start,
        onBlur: ie.cancel,
        style: (0, ne.e)(Ke),
        children: [(0, Je.jsx)(ne.d, {
          image: Ke
        }), le]
      })
    }
  },
  8528: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => me
    });
    var le = je(69),
      Me = je(1768),
      ae = je(1837),
      Re = je(2703),
      ne = je(1333),
      Ye = je(1782),
      re = je(1652),
      oe = je(1676),
      Ke = je(1315),
      ie = je.n(Ke),
      Ae = je(8526),
      we = je(1515);

    function fe(ee) {
      let {
        info: Qe,
        className: je
      } = ee;
      const {
        statusText: le,
        rowText: Me
      } = (0, Ae.e)();
      return (0, we.jsxs)("div", {
        className: ie()("GameApprovalInfoDetails", je),
        children: [(0, we.jsxs)("div", {
          className: ie()("GameApprovalInfoSummary", Qe.overallPassed ? "Passed" : "Failed"),
          children: [(0, we.jsx)(oe.e, {
            name: Qe.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, we.jsx)("span", {
            children: le(Qe.status)
          })]
        }), Qe.rows.length > 0 && (0, we.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Qe.rows.map((ee => {
            const {
              label: Qe,
              value: je
            } = Me(ee);
            return (0, we.jsxs)("div", {
              className: ie()("GameApprovalInfoRow", ee.passed ? "Passed" : "Failed"),
              children: [(0, we.jsx)(oe.e, {
                name: ee.passed ? "check" : "xmark"
              }), (0, we.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, we.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Qe
                }), null !== je && (0, we.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: je
                })]
              })]
            }, ee.kind)
          }))
        })]
      })
    }
    var Ne = je(1412),
      Pe = je(1638);

    function me(ee) {
      Pe.NotificationProvider.showCustomPopup({
        body: () => (0, we.jsx)(pe, {
          ...ee
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function pe(ee) {
      let {
        schematicId: Qe,
        canOverride: je,
        onApprovalChanged: Ke
      } = ee;
      const {
        t: ie
      } = (0, Ne.F)(), {
        userContext: Ae
      } = (0, ne.c)(), Pe = (0, Re.b)(), [me, pe] = (0, le.useState)(null), [ce, ve] = (0, le.useState)(null), [Se, he] = (0, le.useState)(!1), Ge = (0, le.useCallback)((() => {
        ve(null), ae.b.getGameApprovalInfo(Ae, Qe).then((ee => {
          Pe.current && pe(ee)
        })).catch((ee => {
          console.error("Failed to get game approval info", ee), Pe.current && ve(ie("studio:approvalLoadFailed"))
        }))
      }), [Ae, Qe, Pe, ie]);
      (0, le.useEffect)((() => {
        Ge()
      }), [Ge]);
      const Fe = ee => {
        Se || (he(!0), ae.b.setGameApproval(Ae, Qe, ee).then((() => {
          null === Ke || void 0 === Ke || Ke(), Pe.current && Ge()
        })).catch((ee => {
          console.error("Failed to set game approval", ee)
        })).finally((() => {
          Pe.current && he(!1)
        })))
      };
      return (0, we.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, we.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: ie("studio:approvalTitle")
        }), !me && !ce && (0, we.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, we.jsx)(Ye.d, {})
        }), ce && (0, we.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: ce
        }), me && (0, we.jsxs)(we.Fragment, {
          children: [(0, we.jsx)(fe, {
            info: me
          }), je && (0, we.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== me.manualOverride && (0, we.jsx)(re.g, {
              tooltipInner: (0, we.jsx)("div", {
                children: ie("studio:approvalApproveTooltip")
              }),
              children: (0, we.jsxs)(Me.t, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Fe(!0)
                },
                disabled: Se,
                children: [(0, we.jsx)(oe.e, {
                  name: "check"
                }), " ", ie("studio:approvalApprove")]
              })
            }), !1 !== me.manualOverride && (0, we.jsx)(re.g, {
              tooltipInner: (0, we.jsx)("div", {
                children: ie("studio:approvalDenyTooltip")
              }),
              children: (0, we.jsxs)(Me.T, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Fe(!1)
                },
                disabled: Se,
                children: [(0, we.jsx)(oe.e, {
                  name: "xmark"
                }), " ", ie("studio:approvalDeny")]
              })
            }), null !== me.manualOverride && (0, we.jsx)(re.g, {
              tooltipInner: (0, we.jsx)("div", {
                children: ie("studio:approvalClearOverrideTooltip")
              }),
              children: (0, we.jsxs)(Me.i, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Fe(null)
                },
                disabled: Se,
                children: [(0, we.jsx)(oe.e, {
                  name: "arrows-rotate"
                }), " ", ie("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8526: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      e: () => Re
    });
    var le = je(450),
      Me = je(1412);
    const ae = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Re() {
      const {
        t: ee,
        selectedLanguage: Qe
      } = (0, Me.F)();
      return {
        statusText: Qe => ee(ae[Qe]),
        rowText: je => {
          const ae = (ee, je) => (0, le.jb)((0, Me.r)(Qe.code, ee), 0, je),
            Re = (Qe, je) => null === je ? Qe : ee("studio:approvalWithMinDays", {
              value: Qe,
              days: je
            });
          switch (je.kind) {
            case "ownerAccountAge": {
              const Qe = je.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ee("studio:approvalAccountAgeLabel"),
                value: Re(ee(Qe, {
                  age: ae(Qe, je.accountAgeMs)
                }), je.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ee("studio:approvalSinceUnbannedLabel"), value: Re(ae("studio:approvalSinceUnbannedLabel", je.sinceMs), je.minDays)
              };
            case "reportHold": {
              const {
                detail: Qe
              } = je;
              if (null === Qe) return {
                label: ee("studio:approvalUnderInvestigation"),
                value: null
              };
              const le = Qe.weightedReporters.toFixed(1),
                Me = Qe.threshold.toFixed(1),
                Re = ee("studio:approvalReportHoldLabel", {
                  hours: Qe.windowHours
                });
              if (null === Qe.heldUntil) return {
                label: Re,
                value: ee("studio:approvalReportHoldValue", {
                  weightedReporters: le,
                  threshold: Me
                })
              };
              const ne = "studio:approvalReportHoldValueHeld";
              return {
                label: Re,
                value: ee(ne, {
                  weightedReporters: le,
                  threshold: Me,
                  time: ae(ne, Qe.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function ne(ee) {
      return null === ee.manualOverride && ee.rows.some((ee => "reportHold" === ee.kind && !ee.passed))
    }
  },
  37190: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(69),
      Me = je(5582);

    function ae() {
      const [ee, Qe] = (0, le.useState)(!1);
      return (0, le.useLayoutEffect)((() => {
        let ee = !0;
        return (0, Me.f)().then((() => {
          ee && Qe(!0)
        })), () => {
          ee = !1
        }
      }), []), ee
    }
  },
  11311: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ne,
      e: () => Pe
    });
    var le = je(713),
      Me = je(862),
      ae = je(746),
      Re = je(1288),
      ne = je(430),
      Ye = je(2379),
      re = je(3828),
      oe = je(1837),
      Ke = je(1638),
      ie = je(1336),
      Ae = je(11305),
      we = je(1850),
      fe = je(1876);

    function Ne(ee, Qe) {
      const je = !0 === Qe.debugResult.gameRefused,
        ae = je || Qe.code === le.p.REQUEST_TO_MATCHMAKING ? (0, Ae.n)(Qe.message) : null;
      if (null !== ae) return ve(ee, ee((0, Ae.t)(ae)), ee(Ae.r[ae])), !0;
      if (je) return async function(ee) {
        const {
          gameNameWithVariation: Qe,
          lobbyName: je,
          shownLobbyName: le
        } = Ye.gameBridge.latest("connectedGame"), Me = "classic" === Qe && (0, ne.D)(je) ? le : await (0, re.e)(ee, Qe, je);
        return "" !== Me ? ee("general:cantJoinGame", {
          game: Me
        }) : ee("general:cantJoinThisGame")
      }(ee).then((je => {
        ve(ee, je, Qe.message)
      })), !0;
      const {
        joinFailure: Re
      } = Qe.debugResult, oe = "refused" === (null === Re || void 0 === Re ? void 0 : Re.at) ? Re.code : null;
      return oe === Me.e.reviewLobbyEmpty.code ? (ve(ee, ee("general:cantJoinThisGame"), Me.e.reviewLobbyEmpty.text), !0) : oe === Me.e.schematicNotPublished.code ? (async function(ee, Qe) {
        const je = me(),
          le = await ce(je);
        if (null === le || le.gamePublished || !await async function(ee) {
            const Qe = await ie.userContextManager.getCurrentUserContext();
            return !Qe.playerHasRank("developer") || Qe.getPlayerName() === ee.owner.name
          }(le)) return void ve(ee, ee("general:cantJoinThisGame"), Qe);
        await pe(ee, "rocket-launch", ee("studio:gameNotPublishedTitle", {
          game: le.name
        }), ee("studio:publishInStudio"), je)
      }(ee, Qe.message), !0) : (oe === Me.e.schematicBanned.code || oe === Me.e.customGameTakenDown.code) && (ce(me()).then((Qe => {
        Pe(ee, Qe)
      })), !0)
    }

    function Pe(ee, Qe) {
      !0 !== (null === Qe || void 0 === Qe ? void 0 : Qe.takenDown) ? ve(ee, ee("general:cantJoinThisGame"), Me.e.customGameTakenDown.text) : pe(ee, "lock", ee("studio:gameTakenDownTitle", {
        game: Qe.name
      }), ee("studio:viewInStudio"), Qe.schematicId)
    }

    function me() {
      return (0, ae.p)(Ye.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function pe(ee, Qe, je, le, Me) {
      !0 === await Ke.NotificationProvider.showPromptPopup({
        icon: Qe,
        title: je,
        confirmText: le,
        cancelText: ee("general:cancel")
      }).getResult() && (0, we.navigatePreserveSearch)((0, fe.w)((0, Re.b)(Me), "manage"))
    }
    async function ce(ee) {
      try {
        return await oe.b.getGame(await ie.userContextManager.getCurrentUserContext(), ee, !0)
      } catch (Qe) {
        return (0, oe.d)(Qe) || console.error(`Failed to get game ${ee}`, Qe), null
      }
    }

    function ve(ee, Qe, je) {
      Ke.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Qe,
        subtitle: je,
        confirmText: ee("general:ok"),
        cancelText: ""
      })
    }
  },
  11305: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => Ye,
      h: () => Re,
      l: () => oe,
      n: () => Ke,
      r: () => Ae,
      t: () => ie
    });
    var le = je(862),
      Me = je(6265);

    function ae(ee) {
      return Re(ee) === le.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Re(ee) {
      return "object" === typeof ee && null !== ee ? ee.code : void 0
    }
    const ne = new Set([le.e.failedConnectionArgs.code, le.e.failedConnectionArgs2.code, le.e.failedConnectionArgs4.code, le.e.failedConnectionArgs5.code]);

    function Ye(ee) {
      return "refused" === (null === ee || void 0 === ee ? void 0 : ee.at) && ne.has(ee.code)
    }
    let re = 0;

    function oe() {
      return re++, 1 === re ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Ke(ee) {
      var Qe;
      return null !== (Qe = Object.keys(Me.c).find((Qe => Me.c[Qe] === ee))) && void 0 !== Qe ? Qe : null
    }

    function ie(ee) {
      return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ae = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39863: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => le
    });
    const le = "skyblockSkills",
      Me = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);