export const id = 156;
export const ids = [156];
export const modules = {
  39972: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => JW
    });
    var mr = or(412),
      xr = or(4717),
      Vr = or(4683),
      Zr = or(4735),
      dr = or(5864),
      Rr = or(1329),
      gr = or(37),
      Xr = or(2083),
      nr = or(1618),
      Sr = or(1733),
      Er = or(1247),
      Br = or.n(Er),
      Nr = or(2016),
      Ur = or(68),
      zr = or(79),
      Dr = or(2735),
      pr = or(119),
      Kr = or(1904),
      Lr = or(1267),
      lr = or(5732),
      Qr = or(6299),
      Fr = or(4262),
      ar = or(2286),
      Cr = or(5842),
      Ar = or(2097),
      fr = or(1793),
      wr = or(4561),
      Or = or(3749),
      kr = or(1743),
      hr = or(4494),
      cr = or(4618),
      br = or(1425);
    const Gr = 15e3,
      tr = 2500;

    function er(rr) {
      var Wr;
      let {
        eventName: or,
        children: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), Vr = Ar.d[or], [Zr, dr] = (0, Ur.useState)((() => Date.now() >= Vr.endsAt.getTime())), [gr, Xr] = (0, Ur.useState)("overall"), nr = function(rr, Wr) {
        const {
          userContext: or,
          isUserContextUpdating: mr
        } = (0, Lr.d)(), xr = `${rr}:${Wr}`, [Vr, Zr] = (0, Ur.useState)({
          requestKey: xr,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Ur.useEffect)((() => {
          if (mr) return;
          let Vr, dr = !1;
          const Rr = async () => {
            if ("visible" === document.visibilityState) try {
              const mr = await fr.e.getGameEventLeaderboard(or, {
                event: rr,
                scope: Wr
              });
              dr || Zr({
                requestKey: xr,
                leaderboard: {
                  status: "loaded",
                  leaderboard: mr
                }
              })
            } catch {
              dr || Zr((rr => rr.requestKey === xr && "loaded" === rr.leaderboard.status ? rr : {
                requestKey: xr,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            dr || (Vr = setTimeout(Rr, Gr))
          };
          return Rr(), () => {
            dr = !0, clearTimeout(Vr)
          }
        }), [rr, Wr, xr, or, mr]), Vr.requestKey === xr ? Vr.leaderboard : {
          status: "loading"
        }
      }(or, gr), Sr = function(rr) {
        const Wr = (0, Ur.useRef)(null),
          or = (0, Ur.useRef)(0),
          mr = (0, Ur.useRef)(),
          [xr, Vr] = (0, Ur.useState)({});
        return (0, Ur.useEffect)((() => {
          const xr = null === rr || void 0 === rr ? void 0 : rr.entries;
          if (!xr) return;
          const Zr = new Map(xr.map((rr => [rr.player.name, rr.value]))),
            dr = Wr.current;
          if (Wr.current = Zr, null === dr) return;
          const Rr = {};
          for (const [rr, Wr] of Zr) {
            const mr = dr.get(rr);
            void 0 !== mr && Wr > mr && (Rr[rr] = {
              amount: Wr - mr,
              key: or.current++
            })
          }
          0 !== Object.keys(Rr).length && (Vr(Rr), clearTimeout(mr.current), mr.current = setTimeout((() => {
            Vr({})
          }), tr))
        }), [rr]), (0, Ur.useEffect)((() => () => {
          clearTimeout(mr.current)
        }), []), xr
      }("loaded" === nr.status ? nr.leaderboard : null), Er = function(rr) {
        const [Wr, or] = (0, Ur.useState)(null), mr = "loaded" === rr.status ? rr.leaderboard.goalProgress : void 0;
        return (0, Ur.useEffect)((() => {
          mr && or(mr)
        }), [mr]), Wr
      }(nr), Nr = Or.h[`profileEffect_${Vr.prizePack}`], zr = Nr ? null : (0, wr.e)(Vr.prizePack);
      if (Zr) return null;
      const Dr = "loaded" === nr.status ? nr.leaderboard : null,
        pr = null !== (Wr = null === Dr || void 0 === Dr ? void 0 : Dr.entries) && void 0 !== Wr ? Wr : null,
        Kr = null !== Dr && void 0 !== Dr && Dr.own && null !== pr && !pr.some((rr => rr.isOwn)) ? Dr.own : null;
      return (0, br.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, br.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, br.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, br.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, br.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, br.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), xr("gameEvents:live")]
              }), (0, br.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [xr("gameEvents:endsIn"), (0, br.jsx)(Fr.b, {
                  toTime: Vr.endsAt,
                  onReachEndOfCountdown: () => {
                    dr(!0)
                  }
                })]
              })]
            }), (0, br.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: xr(Vr.titleKey)
            }), (0, br.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, br.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Nr || zr) && (0, br.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Nr && (0, br.jsx)(Nr, {}), zr && (0, br.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: zr,
                    alt: ""
                  })]
                }), (0, br.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, br.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: xr("gameEvents:prize")
                  }), (0, br.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: xr(Vr.prizeNameKey)
                  })]
                })]
              }), (0, br.jsx)(Ir, {
                event: Vr,
                progress: Er
              })]
            })]
          }), (0, br.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, br.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, br.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: xr(Vr.leaderboard.titleKey)
              }), (0, br.jsx)(cr.e, {
                ariaLabel: xr("gameEvents:leaderboardScope"),
                options: Ar.c.map((rr => ({
                  value: rr,
                  label: xr(`gameEvents:${rr}Scope`)
                }))),
                value: gr,
                onChange: Xr
              })]
            }), "loading" === nr.status && (0, br.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, br.jsx)(kr.d, {})
            }), ("unavailable" === nr.status || "loaded" === nr.status && null === pr) && (0, br.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: xr("gameEvents:leaderboardUnavailable")
            }), null !== pr && 0 === pr.length && (0, br.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: xr("friends" === gr ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== pr && pr.length > 0 && (0, br.jsx)("ol", {
              className: "GameEventPanelRows",
              children: pr.map((rr => {
                const Wr = Sr[rr.player.name];
                return (0, br.jsxs)("li", {
                  className: Br()("GameEventPanelRow", {
                    GameEventPanelRowOwn: rr.isOwn,
                    GameEventPanelRowTop: rr.rank <= 3
                  }),
                  children: [(0, br.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", rr.rank]
                  }), (0, br.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, br.jsx)(hr.e, {
                      playerSocialPreview: {
                        ...rr.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Wr && (0, br.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Wr.amount.toLocaleString()]
                  }, Wr.key), (0, br.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: rr.value.toLocaleString()
                  })]
                }, rr.player.name)
              }))
            }), Kr && (0, br.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, br.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Kr.rank.toLocaleString()]
              }), (0, br.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: xr("gameEvents:yourPlace")
              }), (0, br.jsx)("span", {
                className: "GameEventPanelScore",
                children: Kr.value.toLocaleString()
              })]
            })]
          }), mr]
        })
      })
    }

    function Ir(rr) {
      let {
        event: Wr,
        progress: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)(), xr = null !== or && Wr.prizeGoals.some(((rr, Wr) => or[Wr] >= rr.target));
      let Vr = 1 === Wr.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return xr && (Vr = "gameEvents:prizeEarned"), (0, br.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, br.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: mr(Vr)
        }), (0, br.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Wr.prizeGoals.map(((rr, Wr) => {
            const xr = null === or ? null : Math.min(or[Wr], rr.target);
            return (0, br.jsxs)(Ur.Fragment, {
              children: [Wr > 0 && (0, br.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: mr("gameEvents:goalsOr")
              }), (0, br.jsxs)("div", {
                className: Br()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: xr === rr.target
                }),
                children: [(0, br.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: mr(rr.labelKey)
                }), (0, br.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, br.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== xr && void 0 !== xr ? xr : 0) / rr.target * 100 + "%"
                    }
                  }), null !== xr && (0, br.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [xr.toLocaleString(), " / ", rr.target.toLocaleString()]
                  })]
                })]
              })]
            }, rr.board)
          }))
        })]
      })
    }
    var vr = or(1842),
      Mr = or(1895),
      Jr = or(1234),
      qr = or(1153),
      Hr = or(5832);

    function ur(rr) {
      let {
        gameNameWithVariation: Wr
      } = rr;
      const or = (0, vr.w)(Wr),
        [mr, xr] = (0, Ur.useState)(null);
      if ((0, Ur.useEffect)((() => {
          if (!or) return;
          let rr = !0;
          return (0, Mr.g)(or).then((Wr => {
            rr && xr(Wr)
          })).catch((rr => {
            console.error(`Failed to load the page copy for ${or.name}`, rr)
          })), () => {
            rr = !1
          }
        }), [or]), !or || !mr || mr.name !== or.name) return null;
      const Vr = (0, Mr.d)(mr),
        Zr = new Set((0, Jr.b)((0, qr.k)()).map((rr => (0, vr.t)(rr)))),
        dr = mr.similarGames.filter((rr => Zr.has((0, vr.t)(rr))));
      return (0, br.jsx)("div", {
        className: "GamePageContent",
        children: (0, br.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, br.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, br.jsx)("h2", {
              children: Vr.whatIs
            }), mr.whatIs.map((rr => (0, br.jsx)("p", {
              children: rr
            }, rr)))]
          }), (0, br.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, br.jsx)("h2", {
              children: Vr.howToPlay
            }), mr.howToPlay.map((rr => (0, br.jsx)("p", {
              children: rr
            }, rr)))]
          }), (0, br.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, br.jsx)("h2", {
              children: Vr.features
            }), (0, br.jsx)("ul", {
              children: mr.features.map((rr => (0, br.jsx)("li", {
                children: rr
              }, rr)))
            })]
          }), (0, br.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, br.jsx)("h2", {
              children: Vr.tips
            }), (0, br.jsx)("ul", {
              children: mr.tips.map((rr => (0, br.jsx)("li", {
                children: rr
              }, rr)))
            })]
          }), (0, br.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, br.jsx)("h2", {
              children: Vr.faq
            }), mr.faq.map((rr => {
              let {
                question: Wr,
                answer: or
              } = rr;
              return (0, br.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, br.jsx)("h3", {
                  children: Wr
                }), (0, br.jsx)("p", {
                  children: or
                })]
              }, Wr)
            }))]
          }), dr.length > 0 && (0, br.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, br.jsx)("h2", {
              children: Vr.similarGames
            }), (0, br.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: dr.map((rr => (0, br.jsx)("li", {
                children: (0, br.jsx)(Hr.e, {
                  source: {
                    type: "game",
                    gameNameWithVariation: rr
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, rr)))
            })]
          })]
        })
      })
    }
    var Tr = or(1644),
      Yr = or(103),
      sr = or(1270),
      yr = or(37489),
      ir = or(1960),
      Pr = or(1820),
      jr = or(1806),
      rW = or(1902),
      WW = or(1753),
      oW = or(1604),
      mW = or(2700),
      xW = or(721),
      VW = or(707),
      ZW = or(423),
      dW = or(1224),
      RW = or(1839),
      gW = or(1121),
      XW = or(1117),
      nW = or(20),
      SW = or(4145),
      EW = or(125),
      BW = or(4133),
      NW = or(400),
      UW = or(8713),
      zW = or(2635);

    function DW(rr) {
      let {
        preview: Wr,
        isBroken: or
      } = rr;
      const mr = null === Wr ? null : (0, Vr.g)(Wr, "small"),
        Zr = (0, xr.f)(null !== mr && void 0 !== mr ? mr : Vr.s);
      return null === Wr ? (0, br.jsx)("div", {
        className: Br()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: or
        }),
        children: (0, br.jsx)(Tr.e, {
          name: or ? "triangle-exclamation" : "star"
        })
      }) : (0, br.jsx)("div", {
        className: Br()("FeaturedGamesPopupSlotThumbnail", dr.h),
        style: (0, dr.d)(Zr),
        role: "img",
        "aria-label": Wr.name,
        children: (0, br.jsx)(dr.b, {
          image: Zr
        })
      })
    }

    function pW(rr) {
      let {
        schematicId: Wr,
        gameName: or
      } = rr;
      const {
        userContext: xr
      } = (0, Lr.d)(), Vr = (0, zW.d)(), [Zr, dr] = (0, Ur.useState)(null), [Rr, gr] = (0, Ur.useState)(null), [Xr, nr] = (0, Ur.useState)(!1), Er = (0, Ur.useCallback)((() => {
        gr(null), fr.e.getFeaturedGames(xr).then((rr => {
          Vr.current && dr(rr.slots)
        })).catch((rr => {
          console.error("Failed to get featured games", rr), Vr.current && gr("Failed to load featured games")
        }))
      }), [xr, Vr]);
      (0, Ur.useEffect)((() => {
        Er()
      }), [Er]);
      const Br = (rr, Wr) => {
        Xr || (nr(!0), fr.e.setFeaturedGame(xr, rr, Wr).then((() => {
          Vr.current && Er()
        })).catch((rr => {
          console.error("Failed to set featured game", rr), Vr.current && gr("Failed to update the featured slot")
        })).finally((() => {
          Vr.current && nr(!1)
        })))
      };
      return (0, br.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, br.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !Zr && !Rr && (0, br.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, br.jsx)(kr.d, {})
        }), Rr && (0, br.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Rr
        }), Zr && (0, br.jsxs)(br.Fragment, {
          children: [(0, br.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Zr.map((rr => {
              const or = rr.schematicId === Wr,
                xr = null === rr.schematicId,
                {
                  categoryGroup: Vr
                } = mr.F[rr.slotId];
              return (0, br.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, br.jsx)(DW, {
                  preview: rr.preview,
                  isBroken: !xr
                }), (0, br.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, br.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, mr.bb)(Vr), " \xb7 position", " ", (0, mr.G)(rr.slotId, mr.Db) + 1, " of", " ", (0, mr.Bb)(Vr, mr.Db)]
                  }), xr && (0, br.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !xr && null !== rr.preview && (0, br.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: rr.preview.name
                  }), !xr && null === rr.preview && (0, br.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, br.jsx)(Tr.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, br.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [xr && (0, br.jsxs)(Sr.v, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Br(rr.slotId, Wr)
                    },
                    disabled: Xr,
                    children: [(0, br.jsx)(Tr.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !xr && !or && (0, br.jsxs)(Sr.cb, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Br(rr.slotId, Wr)
                    },
                    disabled: Xr,
                    children: [(0, br.jsx)(Tr.e, {
                      name: "star"
                    }), " Replace"]
                  }), !xr && (0, br.jsxs)(Sr.T, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Br(rr.slotId, null)
                    },
                    disabled: Xr,
                    children: [(0, br.jsx)(Tr.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, rr.slotId)
            }))
          }), (0, br.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var KW = or(6541),
      LW = or(6332),
      lW = or(5761);
    const QW = 8,
      FW = 12;

    function aW(rr) {
      let {
        customLobbies: Wr,
        favouriteLobbies: or,
        toggleLikeLobby: mr,
        showReport: xr
      } = rr;
      const [Vr, Zr] = (0, Ur.useState)(QW);
      return (0, Ur.useEffect)((() => {
        if (Vr >= Wr.length) return;
        let rr = !0;
        return (0, lW.f)().then((() => {
          rr && Zr(Vr + FW)
        })), () => {
          rr = !1
        }
      }), [Vr, Wr.length]), (0, br.jsx)(br.Fragment, {
        children: Wr.slice(0, Vr).map((rr => (0, br.jsx)(LW.f, {
          customLobby: rr,
          favouriteLobbies: or,
          toggleLikeLobby: mr,
          showReport: xr
        }, rr.name)))
      })
    }
    var CW = or(6337),
      AW = or(6349),
      fW = or(6313),
      wW = or(5902),
      OW = or(6469),
      kW = or(2728),
      hW = or(1928);
    var cW = or(11522);
    var bW = or(382);
    const GW = {
      skyblock: [or(39980).c]
    };
    var tW = or(699);
    const eW = {
      listedVariations: null,
      backgroundImage: Vr.s,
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

    function IW(rr, Wr) {
      const or = EW.g[rr.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Vr.g)(rr, "large"),
        badges: [],
        category: rr.gameCategory,
        title: void 0 !== (null === or || void 0 === or ? void 0 : or.title) ? Wr(or.title) : rr.name,
        variationTitle: null,
        description: void 0 !== (null === or || void 0 === or ? void 0 : or.description) ? Wr(or.description) : rr.description,
        ownerSocialPreviewWithoutLocation: "owner" in rr ? rr.owner : null,
        ccu: rr.ccu,
        favourites: rr.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in rr ? rr.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function vW(rr) {
      var Wr, or, mr;
      return null !== (Wr = null !== (or = (0, bW.j)() ? function(rr) {
        for (const [Wr, or] of Object.entries(GW)) {
          const mr = [Wr, ...or.map((rr => (0, ZW.Yb)(Wr, rr)))];
          if (mr.includes(rr)) return mr
        }
        return null
      }(rr) : null) && void 0 !== or ? or : null === (mr = EW.c[rr]) || void 0 === mr ? void 0 : mr.listedVariations) && void 0 !== Wr ? Wr : null
    }
    const MW = (0, BW.d)() ? (0, Ur.lazy)((() => Promise.all([or.e(281), or.e(313), or.e(280), or.e(293), or.e(263)]).then((() => or(52854))))) : null;

    function JW() {
      const {
        gameNameWithVariation: rr
      } = (0, Pr.q)();
      if ((0, Ur.useEffect)(wW.s, []), rr && (0, xW.p)(rr)) return (0, br.jsx)(qW, {
        urlId: rr
      }, rr);
      const Wr = rr && (0, VW.l)(rr) ? rr : "firstParty";
      return (0, br.jsx)(uW, {}, Wr)
    }

    function qW(rr) {
      let {
        urlId: Wr
      } = rr;
      const {
        t: or
      } = (0, Rr.v)(), {
        userContext: mr,
        isUserContextUpdating: xr
      } = (0, Lr.d)(), Vr = (0, Ur.useMemo)((() => (0, ir.f)(Wr)), [Wr]);
      (0, Ur.useMemo)((() => {
        if (null === Vr) return;
        const rr = sr.userContextManager.peekCurrentUserContext();
        (null !== rr ? fr.e.getGame(rr, Vr.schematicId) : sr.userContextManager.getCurrentUserContext().then((rr => fr.e.getGame(rr, Vr.schematicId)))).catch((rr => {
          null === (0, fr.j)(rr) && console.error(`Failed to get the custom game ${Vr.schematicId}`, rr), (0, ir.e)(Wr)
        }))
      }), [Vr, Wr]);
      const [Zr, dr] = (0, Ur.useState)(null), gr = (0, yr.d)();
      (0, Ur.useEffect)((() => {
        if (null !== Vr || xr) return;
        let rr = !0;
        return fr.e.getGameByUrlId(mr, Wr).then((mr => {
          rr && (mr.takenDown ? HW(or, mr) : dr({
            urlId: Wr,
            game: mr
          }))
        })).catch((mr => {
          const xr = null !== (0, fr.j)(mr);
          xr || console.error(`Failed to find the custom game with urlId ${Wr}`, mr), rr && (xr ? HW(or, null) : (0, jr.navigateToHomePage)())
        })), () => {
          rr = !1
        }
      }), [Wr, Vr, xr, mr, or]);
      const Xr = null !== Vr && void 0 !== Vr ? Vr : (null === Zr || void 0 === Zr ? void 0 : Zr.urlId) === Wr ? Zr.game : null;
      return null === Xr ? (0, br.jsx)(kr.d, {}) : gr ? (0, br.jsx)(uW, {
        gameNameWithVariation: (0, VW.s)(Xr.schematicId),
        knownCustomGame: Xr
      }, Xr.schematicId) : null
    }

    function HW(rr, Wr) {
      (0, jr.navigateToHomePage)(), (0, cW.f)(rr, Wr)
    }

    function uW(rr) {
      var Wr, or, Zr, Er, Ar, wr, Or, kr;
      let {
        gameNameWithVariation: cr,
        knownCustomGame: Gr = null
      } = rr;
      const {
        t: tr
      } = (0, Rr.v)();
      (0, SW.j)();
      const Ir = (0, SW.o)(),
        {
          userContext: Mr,
          isUserContextUpdating: Jr
        } = (0, Lr.d)(),
        qr = (0, fW.f)(),
        Hr = (0, jr.useNavigatePreserveSearch)(),
        sr = (0, Pr.q)(),
        yr = (0, Ur.useMemo)((() => cr ? {
          gameNameWithVariation: cr
        } : sr), [cr, sr]),
        ir = (0, gW.n)(yr),
        WW = (0, Ur.useMemo)((() => {
          const rr = function(rr) {
            var Wr, or;
            const mr = vW(rr);
            if (!mr || 0 === mr.length || mr.includes(rr)) return rr;
            const xr = gr.g.getItem((0, Dr.m)(rr));
            if (xr && mr.includes(xr)) return xr;
            return null !== (Wr = null === (or = EW.c[rr]) || void 0 === or ? void 0 : or.defaultListedVariation) && void 0 !== Wr ? Wr : mr[0]
          }(ir.gameNameWithVariation);
          return rr === ir.gameNameWithVariation ? ir : {
            ...ir,
            gameNameWithVariation: rr
          }
        }), [ir]);
      (0, Ur.useEffect)((() => {
        const rr = ir.gameNameWithVariation;
        WW.gameNameWithVariation !== rr && rr !== (0, ZW.Zb)(rr) && Hr((0, vr.u)(WW.gameNameWithVariation), {
          replace: !0
        })
      }), [WW.gameNameWithVariation, ir.gameNameWithVariation, Hr]);
      const xW = (0, kW.n)({
        kind: "play",
        gameNameWithVariation: WW.gameNameWithVariation,
        lobbyName: null
      });
      var BW;
      BW = ir.gameNameWithVariation, (0, Ur.useEffect)((() => (hW.e.setViewingGame(BW), () => {
        hW.e.setViewingGame(null)
      })), [BW]);
      const [zW, DW] = (0, Ur.useState)(""), lW = Ur.useRef(null), [QW, FW] = (0, Ur.useState)(), wW = (0, VW.l)(WW.gameNameWithVariation), cW = (0, Ur.useMemo)((() => wW ? null : function(rr, Wr, or) {
        var mr, xr;
        const Zr = EW.c[rr];
        return (0, tW.E)(Zr) ? null : {
          listedVariations: vW(rr),
          backgroundImage: (0, Vr.l)(rr, (0, Vr.e)(Zr)),
          badges: (0, Xr.filterBadges)(Zr.badges),
          category: Zr.type,
          title: or(Zr.title),
          variationTitle: Zr.variationTitle ? or(Zr.variationTitle) : null,
          description: or(Zr.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== Wr ? null !== (mr = Wr[rr]) && void 0 !== mr ? mr : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Zr.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Zr.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (xr = Zr.canCreateCustomLobbies) || void 0 === xr || xr,
          countdownInformation: (0, Dr.j)(rr)
        }
      }(WW.gameNameWithVariation, Ir, tr)), [wW, WW.gameNameWithVariation, Ir, tr]), [bW, GW] = (0, Ur.useState)(!1), [JW, qW] = (0, Ur.useState)(null), [uW, YW] = (0, Ur.useState)((() => Gr ? IW(Gr, tr) : eW)), sW = null !== cW && void 0 !== cW ? cW : uW, [yW] = (0, Ur.useState)(sW === eW), iW = (0, xr.f)(sW.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: PW,
        recentlyPlayedCustomLobbies: jW
      } = (0, Ur.useMemo)((() => function(rr, Wr, or, mr) {
        var xr;
        const Vr = rr => {
            const or = (0, VW.n)(rr),
              mr = Wr.find((Wr => "custom" === Wr.type ? Wr.schematicId === or : Wr.gameNameWithVariation === rr));
            return mr ? [...mr.recentLobbies] : []
          },
          Zr = (0, Xr.getRecentGameNameWithVariationLobbiesKey)(rr),
          dr = null !== (xr = gr.g.getItem(Zr)) && void 0 !== xr ? xr : [],
          Rr = [...Vr(rr), ...dr],
          nr = [];
        for (const gr of Rr)(0, NW.w)(gr) && !nr.includes(gr) && nr.push(gr);
        let Sr = Rr;
        if (or) {
          const rr = Vr("classic_worlds"),
            Wr = Rr.filter((Wr => !rr.includes(Wr)));
          Sr = [...rr, ...Wr]
        }
        const Er = [],
          Br = !1 === mr ? [] : Sr;
        for (const gr of Br)(0, NW.w)(gr) || Er.includes(gr) || Er.push(gr);
        return {
          recentlyPlayedPublicLobbies: nr,
          recentlyPlayedCustomLobbies: Er
        }
      }(WW.gameNameWithVariation, qr, sW.showWorldsInsteadOfCustomLobbies, sW.canCreateCustomLobbies)), [WW.gameNameWithVariation, qr, sW.showWorldsInsteadOfCustomLobbies, sW.canCreateCustomLobbies]), [ro, Wo] = (0, Ur.useState)(!0), [oo, mo] = (0, Ur.useState)([]), [xo, Vo] = (0, Ur.useState)(null), [Zo, Ro] = (0, Ur.useState)("explore"), go = (0, Ur.useRef)(!1), Xo = (0, Ur.useCallback)((rr => {
        (0, zr.unstable_batchedUpdates)((() => {
          FW(rr), YW((Wr => ({
            ...IW(rr, tr),
            isFavourite: Wr.isFavourite
          })))
        }))
      }), [tr]);
      (0, Ur.useEffect)((() => {
        null === nW.d.get("gameEntrySource") && (0, nW.o)("gameInformationPageDirect")
      }), []);
      const no = (0, Ur.useRef)(null);
      (0, Ur.useEffect)((() => {
        const rr = rr => {
            no.current = rr.target instanceof Element ? rr.target.closest("a, button") : null
          },
          Wr = rr => {
            "Tab" === rr.key && (no.current = null)
          };
        return document.addEventListener("pointerdown", rr, !0), document.addEventListener("keydown", Wr, !0), () => {
          document.removeEventListener("pointerdown", rr, !0), document.removeEventListener("keydown", Wr, !0)
        }
      }), []), (0, lr.c)("Enter", (rr => {
        const Wr = rr.target instanceof Element ? rr.target : null;
        if (rr.defaultPrevented || null !== Wr && void 0 !== Wr && Wr.closest("input, textarea, select")) return;
        const or = null === Wr || void 0 === Wr ? void 0 : Wr.closest("a, button");
        or && or !== no.current || (rr.preventDefault(), Qo())
      })), (0, Qr.c)(jr.navigateToHomePage);
      const So = PW.length > 0 || jW.length > 0,
        Eo = PW[0],
        Bo = xW.asksLeader || !sW.useRejoinLastLobbyButton || 0 === PW.length,
        No = wW && null === sW.ownerSocialPreviewWithoutLocation,
        Uo = Mr.getPlayerName() === (null === QW || void 0 === QW || null === (Wr = QW.owner) || void 0 === Wr ? void 0 : Wr.name),
        zo = null !== (or = null === (Zr = sW.badges.find((rr => "event" === rr.type))) || void 0 === Zr ? void 0 : Zr.event) && void 0 !== or ? or : null,
        Do = Bo ? Sr.n : Sr.e,
        po = function(rr, Wr, or, mr) {
          const xr = void 0 === Wr || or ? null : mr("homePage:rejoinLobbyNumber", {
            number: Wr
          });
          return rr.length > 0 ? {
            target: rr,
            label: mr("general:join"),
            reserveLabel: xr
          } : {
            target: Wr,
            label: null !== xr && void 0 !== xr ? xr : mr("general:join"),
            reserveLabel: null
          }
        }(zW, Eo, !Bo, tr),
        Ko = (0, br.jsx)(nr.e, {
          tooltipInner: (0, br.jsx)("div", {
            children: tr("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, br.jsx)(Do, {
            className: "GameInformationButton",
            padDefaultFocus: Bo,
            showPress: !0,
            disabled: xW.requested,
            onClick: () => {
              Qo()
            },
            children: (0, br.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Bo && !xW.requested && (0, br.jsxs)(br.Fragment, {
                children: [(0, br.jsx)(Tr.e, {
                  name: "play"
                }), " "]
              }), (0, kW.c)(tr, xW, "homePage:quickPlay")]
            })
          })
        });
      (0, Ur.useEffect)((() => {
        if (!wW || Jr) return;
        let rr = !0;
        const Wr = (0, VW.n)(WW.gameNameWithVariation);
        return fr.e.getGame(Mr, Wr).then((Wr => {
          rr && (Wr.takenDown ? qW({
            ownGame: Wr
          }) : Xo(Wr))
        })).catch((Wr => {
          const or = null !== (0, fr.j)(Wr);
          or || console.error("Failed to get Custom Game information", Wr), rr && (or ? qW({
            ownGame: null
          }) : (0, jr.navigateToHomePage)())
        })), fr.e.getFavouriteGames(Mr).then((or => {
          rr && YW((rr => ({
            ...rr,
            isFavourite: or.includes(Wr)
          })))
        })).catch((Wr => {
          console.error("Failed to get favourite games", Wr), rr && GW(!0)
        })), () => {
          rr = !1
        }
      }), [wW, Jr, WW.gameNameWithVariation, Xo, Mr]), (0, Ur.useEffect)((() => {
        null !== JW && HW(tr, JW.ownGame)
      }), [JW, tr]);
      const Lo = !wW && null === cW;

      function Qo(rr) {
        (0, kW.l)(WW.gameNameWithVariation, null !== rr && void 0 !== rr ? rr : null, "game_page", void 0 !== rr) || function(rr) {
          (0, OW.e)();
          const Wr = void 0 === rr ? (0, XW.h)() : null;
          Hr(null !== Wr && void 0 !== Wr ? Wr : (0, pr.b)(WW.gameNameWithVariation, rr))
        }(rr)
      }(0, Ur.useEffect)((() => {
        Lo && (0, jr.navigateToHomePage)()
      }), [Lo]), (0, Ur.useEffect)((() => {
        if (!1 === sW.canCreateCustomLobbies) return;
        let rr = !0;
        return null !== sW.showWorldsInsteadOfCustomLobbies && !1 === Jr && (Wo(!0), fr.e.getFavouriteLobbies(Mr).then((rr => {
          Vo(rr)
        })), fr.e.getOpenCustomLobbies(Mr, {
          gameNameWithVariation: sW.showWorldsInsteadOfCustomLobbies ? "classic" : WW.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Zo,
          onlyFavouriteLobbies: "favourite" === Zo
        }).then((Wr => {
          rr && (0, zr.unstable_batchedUpdates)((() => {
            mo(Wr), Wo(!1)
          }))
        })).catch((Wr => {
          console.error("Failed to get open custom lobbies", Wr), rr && Wo(!1)
        }))), () => {
          rr = !1
        }
      }), [Jr, WW, Zo, sW.showWorldsInsteadOfCustomLobbies, sW.canCreateCustomLobbies, Mr]);
      const Fo = (0, Ur.useCallback)((async rr => {
          try {
            if (!xo) return;
            xo.includes(rr) ? (fr.e.unfavouriteLobby(Mr, rr), Vo(xo.filter((Wr => Wr !== rr)))) : (fr.e.favouriteLobby(Mr, rr).catch((rr => {
              console.error("Failed to favourite lobby", rr)
            })), Vo([...xo, rr]))
          } catch (Wr) {
            console.error("Failed to like lobby", Wr)
          }
        }), [Mr, xo]),
        ao = (null === QW || void 0 === QW ? void 0 : QW.schematicId) === (0, VW.n)(ir.gameNameWithVariation) ? QW : null,
        Co = ao && (0, vr.z)(ir.gameNameWithVariation, (rr => tr(rr)), ao);
      (0, rW.d)(ao && (0, vr.u)(ir.gameNameWithVariation, ao));
      const Ao = Yr.featureFlags.canUseCustomLobbies && !0 === sW.canCreateCustomLobbies;
      (0, Ur.useEffect)((() => {
        Ao && (0, mW.i)()
      }), [Ao]);
      const fo = (0, br.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, br.jsx)(ur, {
          gameNameWithVariation: WW.gameNameWithVariation
        })
      });
      return (0, br.jsx)(br.Fragment, {
        children: (0, br.jsxs)("article", {
          className: Br()("GameInformation", {
            GameInformationFadeIn: yW,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Er = sW.countdownInformation) || void 0 === Er ? void 0 : Er.type)
          }),
          children: [Co && (0, br.jsx)(Kr.d, {
            meta: Co
          }), (0, br.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, br.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, br.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, br.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, br.jsx)("div", {
                  className: Br()("GameInformationTopBackgroundImage", dr.h),
                  style: (0, dr.d)(iW),
                  children: (0, br.jsx)(dr.b, {
                    image: iW
                  })
                })]
              }), (0, br.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, br.jsx)(KW.b, {}), (0, br.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, br.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, br.jsxs)("div", {
                      className: Br()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: No
                      }),
                      children: [sW.badges.map((rr => (0, br.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${rr.type}`,
                        children: (0, br.jsx)(Cr.e, {
                          badge: rr
                        })
                      }, rr.type))), wW && (0, br.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, br.jsx)(ar.d, {
                          text: (0, mr.Y)({
                            type: "playerCrafted"
                          })
                        })
                      }), sW.category && (0, br.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, br.jsx)(ar.d, {
                          text: [{
                            str: (0, mr.Z)(sW.category).toUpperCase()
                          }]
                        })
                      }), null !== sW.ccu && (0, br.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, br.jsx)(Tr.e, {
                          name: "user"
                        }), (0, NW.D)(sW.ccu), " online"]
                      }), null !== sW.ownerSocialPreviewWithoutLocation && (0, br.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, br.jsx)("span", {
                          children: "Made by"
                        }), (0, br.jsx)(hr.e, {
                          playerSocialPreview: {
                            ...sW.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), No && (0, br.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, br.jsx)("span", {
                          children: "Made by"
                        }), (0, br.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== sW.favourites && (null !== sW.isFavourite || wW && !bW) && (0, br.jsx)(Sr.D, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== go.current && (go.current = !0, null !== sW.isFavourite)) {
                              const rr = (0, VW.n)(WW.gameNameWithVariation);
                              let Wr;
                              sW.isFavourite ? (Wr = -1, fr.e.unfavouriteGame(Mr, rr).catch((rr => {
                                console.error("Failed to get unfavourite game", rr)
                              })).finally((() => {
                                go.current = !1
                              }))) : (Wr = 1, fr.e.favouriteGame(Mr, rr).catch((rr => {
                                console.error("Failed to get favourite game", rr)
                              })).finally((() => {
                                go.current = !1
                              }))), YW((rr => ({
                                ...rr,
                                isFavourite: !rr.isFavourite
                              }))), YW((rr => ({
                                ...rr,
                                favourites: rr.favourites + Wr
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Ar = sW.isFavourite) && void 0 !== Ar && Ar,
                        disabled: null === sW.isFavourite,
                        className: Br()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === sW.isFavourite
                        })
                      }, null === sW.isFavourite ? "pending" : "known"), wW && !No && Yr.featureFlags.useSocialFeatures && !Uo && (0, br.jsx)(CW.b, {
                        targetType: "customGame",
                        targetId: (0, VW.n)(WW.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (Mr.playerHasRank("developer") || Mr.playerHasRank("admin") && Uo) && (0, br.jsxs)(Sr.n, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Hr((0, RW.p)((0, dW.f)(WW.gameNameWithVariation, !0)))
                        },
                        children: [(0, br.jsx)(Tr.e, {
                          name: "star-christmas"
                        }), " ", tr("studio:viewInStudio")]
                      }), wW && Mr.playerHasRank("developer") && (0, br.jsxs)(Sr.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, UW.c)({
                            schematicId: (0, VW.n)(WW.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, br.jsx)(Tr.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), wW && Mr.playerHasRank("developer") && (0, br.jsxs)(Sr.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          oW.NotificationProvider.showCustomPopup({
                            body: () => (0, br.jsx)(pW, {
                              schematicId: (0, VW.n)(WW.gameNameWithVariation),
                              gameName: sW.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, br.jsx)(Tr.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (wr = sW.countdownInformation) || void 0 === wr ? void 0 : wr.type) && (0, br.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, br.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, br.jsx)(Fr.b, {
                            toTime: sW.countdownInformation.countdownToTime
                          })]
                        }), (0, br.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: sW.countdownInformation.previewText
                        })]
                      })]
                    }, No ? "pending" : "shown"), (0, br.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, br.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, br.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [sW.title, " ", sW.variationTitle && (null === (Or = EW.c[WW.gameNameWithVariation]) || void 0 === Or ? void 0 : Or.variationThumbnailUseBigRatio) && (0, br.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: sW.variationTitle
                          })]
                        })
                      }), sW.listedVariations && sW.listedVariations.length > 1 && (0, br.jsx)("div", {
                        className: Br()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (kr = EW.c[WW.gameNameWithVariation]) || void 0 === kr ? void 0 : kr.variationThumbnailUseBigRatio
                        }),
                        children: sW.listedVariations.map((rr => {
                          var Wr, or;
                          return (0, br.jsxs)(TW, {
                            variation: rr,
                            isSelected: WW.gameNameWithVariation === rr,
                            children: [null !== Ir && (0, br.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, br.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, br.jsx)(Tr.e, {
                                  name: "user"
                                }), " ", (0, NW.D)(null !== (Wr = Ir[rr]) && void 0 !== Wr ? Wr : 0)]
                              })
                            }), (0, br.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: tr(null !== (or = EW.c[rr].variationTitle) && void 0 !== or ? or : EW.c[rr].title)
                            }), (0, br.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, Xr.filterBadges)(EW.c[rr].badges).map((rr => (0, br.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + rr.type,
                                children: (0, br.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, br.jsx)(Cr.e, {
                                    badge: rr
                                  })
                                })
                              }, rr.type)))
                            })]
                          }, rr)
                        }))
                      })]
                    }), sW.description && (0, br.jsx)("p", {
                      className: "GameInformationDescription",
                      children: sW.description
                    })]
                  }), (0, br.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, br.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Bo && (0, br.jsx)(nr.e, {
                        tooltipInner: (0, br.jsx)("div", {
                          children: tr("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, br.jsx)(Sr.n, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            Qo(Eo)
                          },
                          children: (0, br.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, br.jsx)(Tr.e, {
                              name: "play"
                            }), " ", tr("homePage:rejoinLobbyNumber", {
                              number: Eo
                            })]
                          })
                        })
                      }), Bo && Ko]
                    }), (0, br.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Bo && Ko, (0, br.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, br.jsx)(Tr.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, br.jsx)(Nr.e, {
                          className: "JoinLobbyInput",
                          placeholderText: tr("homePage:lobbyName"),
                          maxLength: NW.A,
                          domRef: lW,
                          onValueChange: rr => {
                            rr = (0, NW.bb)(rr), DW(rr)
                          },
                          onEnter: () => {
                            Qo(po.target)
                          }
                        }), (0, br.jsx)(Sr.e, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            Qo(po.target)
                          },
                          children: (0, br.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, br.jsx)("span", {
                              children: po.label
                            }), null !== po.reserveLabel && (0, br.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: po.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, br.jsxs)("section", {
                      className: Br()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !So
                      }),
                      children: [(0, br.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, br.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, br.jsx)(Tr.e, {
                            name: "clock-rotate-left"
                          }), So && (0, br.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: tr("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, br.jsx)(AW.e, {
                        lobbyGroups: [PW, jW],
                        onLobbyClick: rr => {
                          Qo(rr)
                        },
                        keyPrefix: WW.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== zo && (0, br.jsx)(er, {
                eventName: zo,
                children: MW && !wW && (0, br.jsx)(Ur.Suspense, {
                  fallback: null,
                  children: (0, br.jsx)(MW, {
                    gameNameWithVariation: WW.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), sW.description && (0, br.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: sW.description
              }), MW && null === zo && !wW && (0, br.jsx)(Ur.Suspense, {
                fallback: null,
                children: (0, br.jsx)(MW, {
                  gameNameWithVariation: WW.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), Ao && (0, br.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, br.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, br.jsxs)("div", {
                  className: Br()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === sW.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === sW.showWorldsInsteadOfCustomLobbies && (0, br.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, br.jsx)(Tr.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, br.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, br.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), tr("game:worlds")]
                    })]
                  }), !1 === sW.showWorldsInsteadOfCustomLobbies && (0, br.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, br.jsx)(Tr.e, {
                      name: "joystick"
                    }), (0, br.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, br.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), tr("homePage:customLobbies")]
                    })]
                  }), (0, br.jsx)(Sr.cb, {
                    onClick: () => {
                      Ro("explore")
                    },
                    active: "explore" === Zo,
                    children: tr("general:explore")
                  }), (0, br.jsx)(Sr.cb, {
                    onClick: () => {
                      Ro("favourite")
                    },
                    active: "favourite" === Zo,
                    children: tr("homePage:favouriteLobbies")
                  }), (0, br.jsx)(Sr.cb, {
                    onClick: () => {
                      Ro("owned")
                    },
                    active: "owned" === Zo,
                    children: tr("homePage:ownedLobbies")
                  })]
                }), (0, br.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, br.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, br.jsx)(LW.d, {
                      label: "Create",
                      gameNameWithVariation: WW.gameNameWithVariation,
                      onClick: () => {
                        (0, mW.g)(WW.gameNameWithVariation)
                      }
                    }), !0 === ro && (0, br.jsx)(LW.j, {}), !1 === ro && (0, br.jsx)(aW, {
                      customLobbies: oo,
                      favouriteLobbies: xo,
                      toggleLikeLobby: Fo,
                      showReport: Yr.featureFlags.useSocialFeatures && "owned" !== Zo
                    })]
                  }), fo]
                })]
              })
            })]
          }), !Ao && fo]
        })
      })
    }

    function TW(rr) {
      let {
        variation: Wr,
        isSelected: or,
        children: mr
      } = rr;
      const Rr = EW.c[Wr],
        Xr = (0, Vr.l)(Wr, (0, Vr.p)(Rr)),
        nr = (0, xr.f)(Xr),
        Sr = (0, Zr.f)([(0, Vr.h)(Wr, (0, Vr.e)(Rr))]);
      return (0, br.jsxs)(jr.LinkPreserveSearch, {
        to: (0, vr.u)(Wr),
        replace: !0,
        className: Br()("GameInformationVariation", dr.h, {
          SelectedGameInformationVariation: or
        }),
        onClick: rr => {
          if (!(0, WW.e)(rr)) return;
          const or = (0, Dr.m)(Wr);
          gr.g.setItem(or, Wr)
        },
        onMouseEnter: Sr.start,
        onMouseLeave: Sr.cancel,
        onFocus: Sr.start,
        onBlur: Sr.cancel,
        style: (0, dr.d)(nr),
        children: [(0, br.jsx)(dr.b, {
          image: nr
        }), mr]
      })
    }
  },
  8713: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Dr
    });
    var mr = or(68),
      xr = or(1733),
      Vr = or(1793),
      Zr = or(2635),
      dr = or(1267),
      Rr = or(1743),
      gr = or(1618),
      Xr = or(1644),
      nr = or(1247),
      Sr = or.n(nr),
      Er = or(8709),
      Br = or(1425);

    function Nr(rr) {
      let {
        info: Wr,
        className: or
      } = rr;
      const {
        statusText: mr,
        rowText: xr
      } = (0, Er.d)();
      return (0, Br.jsxs)("div", {
        className: Sr()("GameApprovalInfoDetails", or),
        children: [(0, Br.jsxs)("div", {
          className: Sr()("GameApprovalInfoSummary", Wr.overallPassed ? "Passed" : "Failed"),
          children: [(0, Br.jsx)(Xr.e, {
            name: Wr.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Br.jsx)("span", {
            children: mr(Wr.status)
          })]
        }), Wr.rows.length > 0 && (0, Br.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Wr.rows.map((rr => {
            const {
              label: Wr,
              value: or
            } = xr(rr);
            return (0, Br.jsxs)("div", {
              className: Sr()("GameApprovalInfoRow", rr.passed ? "Passed" : "Failed"),
              children: [(0, Br.jsx)(Xr.e, {
                name: rr.passed ? "check" : "xmark"
              }), (0, Br.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Br.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Wr
                }), null !== or && (0, Br.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: or
                })]
              })]
            }, rr.kind)
          }))
        })]
      })
    }
    var Ur = or(1329),
      zr = or(1604);

    function Dr(rr) {
      zr.NotificationProvider.showCustomPopup({
        body: () => (0, Br.jsx)(pr, {
          ...rr
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function pr(rr) {
      let {
        schematicId: Wr,
        canOverride: or,
        onApprovalChanged: nr
      } = rr;
      const {
        t: Sr
      } = (0, Ur.v)(), {
        userContext: Er
      } = (0, dr.d)(), zr = (0, Zr.d)(), [Dr, pr] = (0, mr.useState)(null), [Kr, Lr] = (0, mr.useState)(null), [lr, Qr] = (0, mr.useState)(!1), Fr = (0, mr.useCallback)((() => {
        Lr(null), Vr.e.getGameApprovalInfo(Er, Wr).then((rr => {
          zr.current && pr(rr)
        })).catch((rr => {
          console.error("Failed to get game approval info", rr), zr.current && Lr(Sr("studio:approvalLoadFailed"))
        }))
      }), [Er, Wr, zr, Sr]);
      (0, mr.useEffect)((() => {
        Fr()
      }), [Fr]);
      const ar = rr => {
        lr || (Qr(!0), Vr.e.setGameApproval(Er, Wr, rr).then((() => {
          null === nr || void 0 === nr || nr(), zr.current && Fr()
        })).catch((rr => {
          console.error("Failed to set game approval", rr)
        })).finally((() => {
          zr.current && Qr(!1)
        })))
      };
      return (0, Br.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Br.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: Sr("studio:approvalTitle")
        }), !Dr && !Kr && (0, Br.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Br.jsx)(Rr.d, {})
        }), Kr && (0, Br.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Kr
        }), Dr && (0, Br.jsxs)(Br.Fragment, {
          children: [(0, Br.jsx)(Nr, {
            info: Dr
          }), or && (0, Br.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== Dr.manualOverride && (0, Br.jsx)(gr.e, {
              tooltipInner: (0, Br.jsx)("div", {
                children: Sr("studio:approvalApproveTooltip")
              }),
              children: (0, Br.jsxs)(xr.n, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ar(!0)
                },
                disabled: lr,
                children: [(0, Br.jsx)(Xr.e, {
                  name: "check"
                }), " ", Sr("studio:approvalApprove")]
              })
            }), !1 !== Dr.manualOverride && (0, Br.jsx)(gr.e, {
              tooltipInner: (0, Br.jsx)("div", {
                children: Sr("studio:approvalDenyTooltip")
              }),
              children: (0, Br.jsxs)(xr.T, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ar(!1)
                },
                disabled: lr,
                children: [(0, Br.jsx)(Xr.e, {
                  name: "xmark"
                }), " ", Sr("studio:approvalDeny")]
              })
            }), null !== Dr.manualOverride && (0, Br.jsx)(gr.e, {
              tooltipInner: (0, Br.jsx)("div", {
                children: Sr("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Br.jsxs)(xr.e, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ar(null)
                },
                disabled: lr,
                children: [(0, Br.jsx)(Xr.e, {
                  name: "arrows-rotate"
                }), " ", Sr("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8709: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      d: () => Zr
    });
    var mr = or(423),
      xr = or(1329);
    const Vr = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Zr() {
      const {
        t: rr,
        selectedLanguage: Wr
      } = (0, xr.v)();
      return {
        statusText: Wr => rr(Vr[Wr]),
        rowText: or => {
          const Vr = (rr, or) => (0, mr.hb)((0, xr.l)(Wr.code, rr), 0, or),
            Zr = (Wr, or) => null === or ? Wr : rr("studio:approvalWithMinDays", {
              value: Wr,
              days: or
            });
          switch (or.kind) {
            case "ownerAccountAge": {
              const Wr = or.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: rr("studio:approvalAccountAgeLabel"),
                value: Zr(rr(Wr, {
                  age: Vr(Wr, or.accountAgeMs)
                }), or.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: rr("studio:approvalSinceUnbannedLabel"), value: Zr(Vr("studio:approvalSinceUnbannedLabel", or.sinceMs), or.minDays)
              };
            case "reportHold": {
              const {
                detail: Wr
              } = or;
              if (null === Wr) return {
                label: rr("studio:approvalUnderInvestigation"),
                value: null
              };
              const mr = Wr.weightedReporters.toFixed(1),
                xr = Wr.threshold.toFixed(1),
                Zr = rr("studio:approvalReportHoldLabel", {
                  hours: Wr.windowHours
                });
              if (null === Wr.heldUntil) return {
                label: Zr,
                value: rr("studio:approvalReportHoldValue", {
                  weightedReporters: mr,
                  threshold: xr
                })
              };
              const dr = "studio:approvalReportHoldValueHeld";
              return {
                label: Zr,
                value: rr(dr, {
                  weightedReporters: mr,
                  threshold: xr,
                  time: Vr(dr, Wr.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function dr(rr) {
      return null === rr.manualOverride && rr.rows.some((rr => "reportHold" === rr.kind && !rr.passed))
    }
  },
  37489: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr
    });
    var mr = or(68),
      xr = or(5761);

    function Vr() {
      const [rr, Wr] = (0, mr.useState)(!1);
      return (0, mr.useLayoutEffect)((() => {
        let rr = !0;
        return (0, xr.f)().then((() => {
          rr && Wr(!0)
        })), () => {
          rr = !1
        }
      }), []), rr
    }
  },
  11522: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur,
      f: () => zr
    });
    var mr = or(684),
      xr = or(860),
      Vr = or(707),
      Zr = or(1224),
      dr = or(400),
      Rr = or(2321),
      gr = or(2735),
      Xr = or(1793),
      nr = or(1604),
      Sr = or(1270),
      Er = or(11519),
      Br = or(1806),
      Nr = or(1839);

    function Ur(rr, Wr) {
      const or = !0 === Wr.debugResult.gameRefused,
        Vr = or || Wr.code === mr.m.REQUEST_TO_MATCHMAKING ? (0, Er.p)(Wr.message) : null;
      if (null !== Vr) return Lr(rr, rr((0, Er.v)(Vr)), rr(Er.t[Vr])), !0;
      if (or) return async function(rr) {
        const {
          gameNameWithVariation: Wr,
          lobbyName: or,
          shownLobbyName: mr
        } = Rr.gameBridge.latest("connectedGame"), xr = "classic" === Wr && (0, dr.s)(or) ? mr : await (0, gr.g)(rr, Wr, or);
        return "" !== xr ? rr("general:cantJoinGame", {
          game: xr
        }) : rr("general:cantJoinThisGame")
      }(rr).then((or => {
        Lr(rr, or, Wr.message)
      })), !0;
      const {
        joinFailure: Zr
      } = Wr.debugResult, Xr = "refused" === (null === Zr || void 0 === Zr ? void 0 : Zr.at) ? Zr.code : null;
      return Xr === xr.b.reviewLobbyEmpty.code ? (Lr(rr, rr("general:cantJoinThisGame"), xr.b.reviewLobbyEmpty.text), !0) : Xr === xr.b.schematicNotPublished.code ? (async function(rr, Wr) {
        const or = Dr(),
          mr = await Kr(or);
        if (null === mr || mr.gamePublished || !await async function(rr) {
            const Wr = await Sr.userContextManager.getCurrentUserContext();
            return !Wr.playerHasRank("developer") || Wr.getPlayerName() === rr.owner.name
          }(mr)) return void Lr(rr, rr("general:cantJoinThisGame"), Wr);
        await pr(rr, "rocket-launch", rr("studio:gameNotPublishedTitle", {
          game: mr.name
        }), rr("studio:publishInStudio"), or)
      }(rr, Wr.message), !0) : (Xr === xr.b.schematicBanned.code || Xr === xr.b.customGameTakenDown.code) && (Kr(Dr()).then((Wr => {
        zr(rr, Wr)
      })), !0)
    }

    function zr(rr, Wr) {
      !0 !== (null === Wr || void 0 === Wr ? void 0 : Wr.takenDown) ? Lr(rr, rr("general:cantJoinThisGame"), xr.b.customGameTakenDown.text) : pr(rr, "lock", rr("studio:gameTakenDownTitle", {
        game: Wr.name
      }), rr("studio:viewInStudio"), Wr.schematicId)
    }

    function Dr() {
      return (0, Vr.n)(Rr.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function pr(rr, Wr, or, mr, xr) {
      !0 === await nr.NotificationProvider.showPromptPopup({
        icon: Wr,
        title: or,
        confirmText: mr,
        cancelText: rr("general:cancel")
      }).getResult() && (0, Br.navigatePreserveSearch)((0, Nr.p)((0, Zr.d)(xr), "manage"))
    }
    async function Kr(rr) {
      try {
        return await Xr.e.getGame(await Sr.userContextManager.getCurrentUserContext(), rr, !0)
      } catch (Wr) {
        return (0, Xr.g)(Wr) || console.error(`Failed to get game ${rr}`, Wr), null
      }
    }

    function Lr(rr, Wr, or) {
      nr.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Wr,
        subtitle: or,
        confirmText: rr("general:ok"),
        cancelText: ""
      })
    }
  },
  11519: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      f: () => Rr,
      j: () => Zr,
      l: () => Xr,
      p: () => nr,
      t: () => Er,
      v: () => Sr
    });
    var mr = or(860),
      xr = or(6364);

    function Vr(rr) {
      return Zr(rr) === mr.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function Zr(rr) {
      return "object" === typeof rr && null !== rr ? rr.code : void 0
    }
    const dr = new Set([mr.b.failedConnectionArgs.code, mr.b.failedConnectionArgs2.code, mr.b.failedConnectionArgs4.code, mr.b.failedConnectionArgs5.code]);

    function Rr(rr) {
      return "refused" === (null === rr || void 0 === rr ? void 0 : rr.at) && dr.has(rr.code)
    }
    let gr = 0;

    function Xr() {
      return gr++, 1 === gr ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function nr(rr) {
      var Wr;
      return null !== (Wr = Object.keys(xr.d).find((Wr => xr.d[Wr] === rr))) && void 0 !== Wr ? Wr : null
    }

    function Sr(rr) {
      return "notWhitelisted" === rr ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Er = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39980: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      g: () => mr
    });
    const mr = "skyblockSkills",
      xr = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);