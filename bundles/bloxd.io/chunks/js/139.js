export const id = 139;
export const ids = [139, 729];
export const modules = {
  38497: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => JL
    });
    var pr = tr(375),
      sr = tr(5098),
      Kr = tr(5142),
      Cr = tr(5131),
      br = tr(5129),
      kr = tr(1317),
      Sr = tr(50),
      Rr = tr(1995),
      Nr = tr(1595),
      yr = tr(1678),
      qr = tr(1218),
      Br = tr.n(qr),
      ar = tr(1920),
      er = tr(72),
      Zr = tr(88),
      vr = tr(3525),
      wr = tr(1534),
      xr = tr(1835),
      jr = tr(1239),
      gr = tr(4978),
      cr = tr(5700),
      lr = tr(3890),
      fr = tr(2207),
      ur = tr(5094),
      Hr = tr(2008),
      Er = tr(1716),
      Yr = tr(3372),
      Fr = tr(1548),
      ir = tr(3947),
      nr = tr(4556),
      Dr = tr(1423);
    const Tr = 15e3,
      Jr = 2500;

    function Wr(rr) {
      var Lr;
      let {
        eventName: tr,
        children: pr
      } = rr;
      const {
        t: sr
      } = (0, kr.z)(), Kr = Hr.e[tr], [Cr, br] = (0, er.useState)((() => Date.now() >= Kr.endsAt.getTime())), [Sr, Rr] = (0, er.useState)("overall"), Nr = function(rr, Lr) {
        const {
          userContext: tr,
          isUserContextUpdating: pr
        } = (0, jr.b)(), sr = `${rr}:${Lr}`, [Kr, Cr] = (0, er.useState)({
          requestKey: sr,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, er.useEffect)((() => {
          if (pr) return;
          let Kr, br = !1;
          const kr = async () => {
            if ("visible" === document.visibilityState) try {
              const pr = await Er.c.getGameEventLeaderboard(tr, {
                event: rr,
                scope: Lr
              });
              br || Cr({
                requestKey: sr,
                leaderboard: {
                  status: "loaded",
                  leaderboard: pr
                }
              })
            } catch {
              br || Cr((rr => rr.requestKey === sr && "loaded" === rr.leaderboard.status ? rr : {
                requestKey: sr,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            br || (Kr = setTimeout(kr, Tr))
          };
          return kr(), () => {
            br = !0, clearTimeout(Kr)
          }
        }), [rr, Lr, sr, tr, pr]), Kr.requestKey === sr ? Kr.leaderboard : {
          status: "loading"
        }
      }(tr, Sr), yr = function(rr) {
        const Lr = (0, er.useRef)(null),
          tr = (0, er.useRef)(0),
          pr = (0, er.useRef)(),
          [sr, Kr] = (0, er.useState)({});
        return (0, er.useEffect)((() => {
          const sr = null === rr || void 0 === rr ? void 0 : rr.entries;
          if (!sr) return;
          const Cr = new Map(sr.map((rr => [rr.player.name, rr.value]))),
            br = Lr.current;
          if (Lr.current = Cr, null === br) return;
          const kr = {};
          for (const [rr, Lr] of Cr) {
            const pr = br.get(rr);
            void 0 !== pr && Lr > pr && (kr[rr] = {
              amount: Lr - pr,
              key: tr.current++
            })
          }
          0 !== Object.keys(kr).length && (Kr(kr), clearTimeout(pr.current), pr.current = setTimeout((() => {
            Kr({})
          }), Jr))
        }), [rr]), (0, er.useEffect)((() => () => {
          clearTimeout(pr.current)
        }), []), sr
      }("loaded" === Nr.status ? Nr.leaderboard : null), qr = function(rr) {
        const [Lr, tr] = (0, er.useState)(null), pr = "loaded" === rr.status ? rr.leaderboard.goalProgress : void 0;
        return (0, er.useEffect)((() => {
          pr && tr(pr)
        }), [pr]), Lr
      }(Nr), ar = Yr.d[`profileEffect_${Kr.prizePack}`];
      if (Cr) return null;
      const Zr = "loaded" === Nr.status ? Nr.leaderboard : null,
        vr = null !== (Lr = null === Zr || void 0 === Zr ? void 0 : Zr.entries) && void 0 !== Lr ? Lr : null,
        wr = null !== Zr && void 0 !== Zr && Zr.own && null !== vr && !vr.some((rr => rr.isOwn)) ? Zr.own : null;
      return (0, Dr.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, Dr.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, Dr.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Dr.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Dr.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Dr.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), sr("gameEvents:live")]
              }), (0, Dr.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [sr("gameEvents:endsIn"), (0, Dr.jsx)(lr.c, {
                  toTime: Kr.endsAt,
                  onReachEndOfCountdown: () => {
                    br(!0)
                  }
                })]
              })]
            }), (0, Dr.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: sr(Kr.titleKey)
            }), (0, Dr.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Dr.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [ar && (0, Dr.jsx)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: (0, Dr.jsx)(ar, {})
                }), (0, Dr.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Dr.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: sr("gameEvents:prize")
                  }), (0, Dr.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: sr(Kr.prizeNameKey)
                  })]
                })]
              }), (0, Dr.jsx)(Pr, {
                event: Kr,
                progress: qr
              })]
            })]
          }), (0, Dr.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Dr.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Dr.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: sr(Kr.leaderboard.titleKey)
              }), (0, Dr.jsx)(nr.b, {
                ariaLabel: sr("gameEvents:leaderboardScope"),
                options: Hr.b.map((rr => ({
                  value: rr,
                  label: sr(`gameEvents:${rr}Scope`)
                }))),
                value: Sr,
                onChange: Rr
              })]
            }), "loading" === Nr.status && (0, Dr.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Dr.jsx)(Fr.e, {})
            }), ("unavailable" === Nr.status || "loaded" === Nr.status && null === vr) && (0, Dr.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: sr("gameEvents:leaderboardUnavailable")
            }), null !== vr && 0 === vr.length && (0, Dr.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: sr("friends" === Sr ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== vr && vr.length > 0 && (0, Dr.jsx)("ol", {
              className: "GameEventPanelRows",
              children: vr.map((rr => {
                const Lr = yr[rr.player.name];
                return (0, Dr.jsxs)("li", {
                  className: Br()("GameEventPanelRow", {
                    GameEventPanelRowOwn: rr.isOwn,
                    GameEventPanelRowTop: rr.rank <= 3
                  }),
                  children: [(0, Dr.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", rr.rank]
                  }), (0, Dr.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Dr.jsx)(ir.i, {
                      playerSocialPreview: {
                        ...rr.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Lr && (0, Dr.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Lr.amount.toLocaleString()]
                  }, Lr.key), (0, Dr.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: rr.value.toLocaleString()
                  })]
                }, rr.player.name)
              }))
            }), wr && (0, Dr.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Dr.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", wr.rank.toLocaleString()]
              }), (0, Dr.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: sr("gameEvents:yourPlace")
              }), (0, Dr.jsx)("span", {
                className: "GameEventPanelScore",
                children: wr.value.toLocaleString()
              })]
            })]
          }), pr]
        })
      })
    }

    function Pr(rr) {
      let {
        event: Lr,
        progress: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)(), sr = null !== tr && Lr.prizeGoals.some(((rr, Lr) => tr[Lr] >= rr.target));
      return (0, Dr.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Dr.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: pr(sr ? "gameEvents:prizeEarned" : "gameEvents:goalsHeading")
        }), (0, Dr.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Lr.prizeGoals.map(((rr, Lr) => {
            const sr = null === tr ? null : Math.min(tr[Lr], rr.target);
            return (0, Dr.jsxs)(er.Fragment, {
              children: [Lr > 0 && (0, Dr.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: pr("gameEvents:goalsOr")
              }), (0, Dr.jsxs)("div", {
                className: Br()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: sr === rr.target
                }),
                children: [(0, Dr.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: pr(rr.labelKey)
                }), (0, Dr.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Dr.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== sr && void 0 !== sr ? sr : 0) / rr.target * 100 + "%"
                    }
                  }), null !== sr && (0, Dr.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [sr.toLocaleString(), " / ", rr.target.toLocaleString()]
                  })]
                })]
              })]
            }, rr.board)
          }))
        })]
      })
    }
    var or = tr(1764),
      Or = tr(1817),
      Ar = tr(1207),
      dr = tr(874),
      Ir = tr(5076);

    function Xr(rr) {
      let {
        gameNameWithVariation: Lr
      } = rr;
      const tr = (0, or.C)(Lr),
        [pr, sr] = (0, er.useState)(null);
      if ((0, er.useEffect)((() => {
          if (!tr) return;
          let rr = !0;
          return (0, Or.i)(tr).then((Lr => {
            rr && sr(Lr)
          })).catch((rr => {
            console.error(`Failed to load the page copy for ${tr.name}`, rr)
          })), () => {
            rr = !1
          }
        }), [tr]), !tr || !pr || pr.name !== tr.name) return null;
      const Kr = (0, Or.f)(pr),
        Cr = new Set((0, Ar.e)((0, dr.n)()).map((rr => (0, or.v)(rr)))),
        br = pr.similarGames.filter((rr => Cr.has((0, or.v)(rr))));
      return (0, Dr.jsx)("div", {
        className: "GamePageContent",
        children: (0, Dr.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Dr.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Dr.jsx)("h2", {
              children: Kr.whatIs
            }), pr.whatIs.map((rr => (0, Dr.jsx)("p", {
              children: rr
            }, rr)))]
          }), (0, Dr.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Dr.jsx)("h2", {
              children: Kr.howToPlay
            }), pr.howToPlay.map((rr => (0, Dr.jsx)("p", {
              children: rr
            }, rr)))]
          }), (0, Dr.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Dr.jsx)("h2", {
              children: Kr.features
            }), (0, Dr.jsx)("ul", {
              children: pr.features.map((rr => (0, Dr.jsx)("li", {
                children: rr
              }, rr)))
            })]
          }), (0, Dr.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Dr.jsx)("h2", {
              children: Kr.tips
            }), (0, Dr.jsx)("ul", {
              children: pr.tips.map((rr => (0, Dr.jsx)("li", {
                children: rr
              }, rr)))
            })]
          }), (0, Dr.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Dr.jsx)("h2", {
              children: Kr.faq
            }), pr.faq.map((rr => {
              let {
                question: Lr,
                answer: tr
              } = rr;
              return (0, Dr.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Dr.jsx)("h3", {
                  children: Lr
                }), (0, Dr.jsx)("p", {
                  children: tr
                })]
              }, Lr)
            }))]
          }), br.length > 0 && (0, Dr.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Dr.jsx)("h2", {
              children: Kr.similarGames
            }), (0, Dr.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: br.map((rr => (0, Dr.jsx)("li", {
                children: (0, Dr.jsx)(Ir.d, {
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
    var Mr = tr(1554),
      hr = tr(107),
      mr = tr(1244),
      Gr = tr(36024),
      Qr = tr(1884),
      Vr = tr(1746),
      zr = tr(1735),
      Ur = tr(1828),
      rL = tr(1690),
      LL = tr(1583),
      tL = tr(38501),
      pL = tr(1374),
      sL = tr(1190),
      KL = tr(388),
      CL = tr(1201),
      bL = tr(1762),
      kL = tr(10381),
      SL = tr(26),
      RL = tr(3803),
      NL = tr(906),
      yL = tr(1362),
      qL = tr(7764),
      BL = tr(5079);

    function aL(rr) {
      let {
        preview: Lr,
        isBroken: tr
      } = rr;
      const pr = null === Lr ? null : (0, Kr.h)(Lr, "small"),
        Cr = (0, sr.g)(null !== pr && void 0 !== pr ? pr : Kr.p);
      return null === Lr ? (0, Dr.jsx)("div", {
        className: Br()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: tr
        }),
        children: (0, Dr.jsx)(Mr.d, {
          name: tr ? "triangle-exclamation" : "star"
        })
      }) : (0, Dr.jsx)("div", {
        className: Br()("FeaturedGamesPopupSlotThumbnail", br.i),
        style: (0, br.e)(Cr),
        role: "img",
        "aria-label": Lr.name,
        children: (0, Dr.jsx)(br.d, {
          image: Cr
        })
      })
    }

    function eL(rr) {
      let {
        schematicId: Lr,
        gameName: tr
      } = rr;
      const {
        userContext: sr
      } = (0, jr.b)(), Kr = (0, BL.d)(), [Cr, br] = (0, er.useState)(null), [kr, Sr] = (0, er.useState)(null), [Rr, Nr] = (0, er.useState)(!1), qr = (0, er.useCallback)((() => {
        Sr(null), Er.c.getFeaturedGames(sr).then((rr => {
          Kr.current && br(rr.slots)
        })).catch((rr => {
          console.error("Failed to get featured games", rr), Kr.current && Sr("Failed to load featured games")
        }))
      }), [sr, Kr]);
      (0, er.useEffect)((() => {
        qr()
      }), [qr]);
      const Br = (rr, Lr) => {
        Rr || (Nr(!0), Er.c.setFeaturedGame(sr, rr, Lr).then((() => {
          Kr.current && qr()
        })).catch((rr => {
          console.error("Failed to set featured game", rr), Kr.current && Sr("Failed to update the featured slot")
        })).finally((() => {
          Kr.current && Nr(!1)
        })))
      };
      return (0, Dr.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Dr.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !Cr && !kr && (0, Dr.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Dr.jsx)(Fr.e, {})
        }), kr && (0, Dr.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: kr
        }), Cr && (0, Dr.jsxs)(Dr.Fragment, {
          children: [(0, Dr.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Cr.map((rr => {
              const tr = rr.schematicId === Lr,
                sr = null === rr.schematicId,
                {
                  categoryGroup: Kr
                } = pr.L[rr.slotId];
              return (0, Dr.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Dr.jsx)(aL, {
                  preview: rr.preview,
                  isBroken: !sr
                }), (0, Dr.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Dr.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, pr.kb)(Kr), " \xb7 position", " ", (0, pr.P)(rr.slotId, pr.Hb) + 1, " of", " ", (0, pr.Gb)(Kr, pr.Hb)]
                  }), sr && (0, Dr.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !sr && null !== rr.preview && (0, Dr.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: rr.preview.name
                  }), !sr && null === rr.preview && (0, Dr.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Dr.jsx)(Mr.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Dr.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [sr && (0, Dr.jsxs)(yr.n, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Br(rr.slotId, Lr)
                    },
                    disabled: Rr,
                    children: [(0, Dr.jsx)(Mr.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !sr && !tr && (0, Dr.jsxs)(yr.I, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Br(rr.slotId, Lr)
                    },
                    disabled: Rr,
                    children: [(0, Dr.jsx)(Mr.d, {
                      name: "star"
                    }), " Replace"]
                  }), !sr && (0, Dr.jsxs)(yr.F, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Br(rr.slotId, null)
                    },
                    disabled: Rr,
                    children: [(0, Dr.jsx)(Mr.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, rr.slotId)
            }))
          }), (0, Dr.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var ZL = tr(5918),
      vL = tr(5745),
      wL = tr(5004);
    const xL = 8,
      jL = 12;

    function gL(rr) {
      let {
        customLobbies: Lr,
        favouriteLobbies: tr,
        toggleLikeLobby: pr,
        showReport: sr
      } = rr;
      const [Kr, Cr] = (0, er.useState)(xL);
      return (0, er.useEffect)((() => {
        if (Kr >= Lr.length) return;
        let rr = !0;
        return (0, wL.e)().then((() => {
          rr && Cr(Kr + jL)
        })), () => {
          rr = !1
        }
      }), [Kr, Lr.length]), (0, Dr.jsx)(Dr.Fragment, {
        children: Lr.slice(0, Kr).map((rr => (0, Dr.jsx)(vL.f, {
          customLobby: rr,
          favouriteLobbies: tr,
          toggleLikeLobby: pr,
          showReport: sr
        }, rr.name)))
      })
    }
    var cL = tr(5750),
      lL = tr(5773),
      fL = tr(5719),
      uL = tr(5162),
      HL = tr(5850),
      EL = tr(10353);
    var YL = tr(207);
    const FL = {
      skyblock: [tr(38520).e]
    };
    var iL = tr(674);
    const nL = {
      listedVariations: null,
      backgroundImage: Kr.p,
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

    function DL(rr, Lr) {
      const tr = NL.f[rr.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Kr.h)(rr, "large"),
        badges: [],
        category: rr.gameCategory,
        title: void 0 !== (null === tr || void 0 === tr ? void 0 : tr.title) ? Lr(tr.title) : rr.name,
        variationTitle: null,
        description: void 0 !== (null === tr || void 0 === tr ? void 0 : tr.description) ? Lr(tr.description) : rr.description,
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

    function TL(rr) {
      var Lr, tr, pr;
      return null !== (Lr = null !== (tr = (0, YL.h)() ? function(rr) {
        for (const [Lr, tr] of Object.entries(FL)) {
          const pr = [Lr, ...tr.map((rr => (0, KL.ec)(Lr, rr)))];
          if (pr.includes(rr)) return pr
        }
        return null
      }(rr) : null) && void 0 !== tr ? tr : null === (pr = NL.b[rr]) || void 0 === pr ? void 0 : pr.listedVariations) && void 0 !== Lr ? Lr : null
    }

    function JL() {
      const {
        gameNameWithVariation: rr
      } = (0, Vr.x)();
      if ((0, er.useEffect)(uL.o, []), rr && (0, pL.v)(rr)) return (0, Dr.jsx)(WL, {
        urlId: rr
      }, rr);
      const Lr = rr && (0, sL.g)(rr) ? rr : "firstParty";
      return (0, Dr.jsx)(oL, {}, Lr)
    }

    function WL(rr) {
      let {
        urlId: Lr
      } = rr;
      const {
        t: tr
      } = (0, kr.z)(), {
        userContext: pr,
        isUserContextUpdating: sr
      } = (0, jr.b)(), Kr = (0, er.useMemo)((() => (0, Qr.g)(Lr)), [Lr]);
      (0, er.useMemo)((() => {
        if (null === Kr) return;
        const rr = mr.userContextManager.peekCurrentUserContext();
        (null !== rr ? Er.c.getGame(rr, Kr.schematicId) : mr.userContextManager.getCurrentUserContext().then((rr => Er.c.getGame(rr, Kr.schematicId)))).catch((rr => {
          null === (0, Er.e)(rr) && console.error(`Failed to get the custom game ${Kr.schematicId}`, rr), (0, Qr.f)(Lr)
        }))
      }), [Kr, Lr]);
      const [Cr, br] = (0, er.useState)(null), Sr = (0, Gr.d)();
      (0, er.useEffect)((() => {
        if (null !== Kr || sr) return;
        let rr = !0;
        return Er.c.getGameByUrlId(pr, Lr).then((pr => {
          rr && (pr.takenDown ? PL(tr, pr) : br({
            urlId: Lr,
            game: pr
          }))
        })).catch((pr => {
          const sr = null !== (0, Er.e)(pr);
          sr || console.error(`Failed to find the custom game with urlId ${Lr}`, pr), rr && (sr ? PL(tr, null) : (0, zr.navigateToHomePage)())
        })), () => {
          rr = !1
        }
      }), [Lr, Kr, sr, pr, tr]);
      const Rr = null !== Kr && void 0 !== Kr ? Kr : (null === Cr || void 0 === Cr ? void 0 : Cr.urlId) === Lr ? Cr.game : null;
      return null === Rr ? (0, Dr.jsx)(Fr.e, {}) : Sr ? (0, Dr.jsx)(oL, {
        gameNameWithVariation: (0, sL.s)(Rr.schematicId),
        knownCustomGame: Rr
      }, Rr.schematicId) : null
    }

    function PL(rr, Lr) {
      (0, zr.navigateToHomePage)(), (0, EL.d)(rr, Lr)
    }

    function oL(rr) {
      var Lr, tr, Cr, qr, Hr, Yr, Fr, nr;
      let {
        gameNameWithVariation: Tr,
        knownCustomGame: Jr = null
      } = rr;
      const {
        t: Pr
      } = (0, kr.z)();
      (0, RL.h)();
      const Or = (0, RL.n)(),
        {
          userContext: Ar,
          isUserContextUpdating: dr
        } = (0, jr.b)(),
        Ir = (0, fL.f)(),
        mr = (0, zr.useNavigatePreserveSearch)(),
        Gr = (0, Vr.x)(),
        Qr = (0, er.useMemo)((() => Tr ? {
          gameNameWithVariation: Tr
        } : Gr), [Tr, Gr]),
        rL = (0, kL.b)(Qr),
        pL = (0, er.useMemo)((() => {
          const rr = function(rr) {
            var Lr, tr;
            const pr = TL(rr);
            if (!pr || 0 === pr.length || pr.includes(rr)) return rr;
            const sr = Sr.h.getItem((0, vr.l)(rr));
            if (sr && pr.includes(sr)) return sr;
            return null !== (Lr = null === (tr = NL.b[rr]) || void 0 === tr ? void 0 : tr.defaultListedVariation) && void 0 !== Lr ? Lr : pr[0]
          }(rL.gameNameWithVariation);
          return rr === rL.gameNameWithVariation ? rL : {
            ...rL,
            gameNameWithVariation: rr
          }
        }), [rL]);
      (0, er.useEffect)((() => {
        const rr = rL.gameNameWithVariation;
        pL.gameNameWithVariation !== rr && rr !== (0, KL.ic)(rr) && mr((0, or.x)(pL.gameNameWithVariation), {
          replace: !0
        })
      }), [pL.gameNameWithVariation, rL.gameNameWithVariation, mr]);
      const [BL, aL] = (0, er.useState)(""), wL = er.useRef(null), [xL, jL] = (0, er.useState)(), uL = (0, sL.g)(pL.gameNameWithVariation), EL = (0, er.useMemo)((() => uL ? null : function(rr, Lr, tr) {
        var pr, sr;
        const Cr = NL.b[rr];
        return (0, iL.R)(Cr) ? null : {
          listedVariations: TL(rr),
          backgroundImage: (0, Kr.m)(rr, (0, Kr.e)(Cr)),
          badges: (0, Rr.filterBadges)(Cr.badges),
          category: Cr.type,
          title: tr(Cr.title),
          variationTitle: Cr.variationTitle ? tr(Cr.variationTitle) : null,
          description: tr(Cr.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== Lr ? null !== (pr = Lr[rr]) && void 0 !== pr ? pr : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Cr.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Cr.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (sr = Cr.canCreateCustomLobbies) || void 0 === sr || sr,
          countdownInformation: (0, vr.h)(rr)
        }
      }(pL.gameNameWithVariation, Or, Pr)), [uL, pL.gameNameWithVariation, Or, Pr]), [YL, FL] = (0, er.useState)(!1), [JL, WL] = (0, er.useState)(null), [oL, AL] = (0, er.useState)((() => Jr ? DL(Jr, Pr) : nL)), dL = null !== EL && void 0 !== EL ? EL : oL, [IL] = (0, er.useState)(dL === nL), XL = (0, sr.g)(dL.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: ML,
        recentlyPlayedCustomLobbies: hL
      } = (0, er.useMemo)((() => function(rr, Lr, tr, pr) {
        var sr;
        const Kr = rr => {
            const tr = (0, sL.m)(rr),
              pr = Lr.find((Lr => "custom" === Lr.type ? Lr.schematicId === tr : Lr.gameNameWithVariation === rr));
            return pr ? [...pr.recentLobbies] : []
          },
          Cr = (0, Rr.getRecentGameNameWithVariationLobbiesKey)(rr),
          br = null !== (sr = Sr.h.getItem(Cr)) && void 0 !== sr ? sr : [],
          kr = [...Kr(rr), ...br],
          Nr = [];
        for (const Sr of kr)(0, yL.J)(Sr) && !Nr.includes(Sr) && Nr.push(Sr);
        let yr = kr;
        if (tr) {
          const rr = Kr("classic_worlds"),
            Lr = kr.filter((Lr => !rr.includes(Lr)));
          yr = [...rr, ...Lr]
        }
        const qr = [],
          Br = !1 === pr ? [] : yr;
        for (const Sr of Br)(0, yL.J)(Sr) || qr.includes(Sr) || qr.push(Sr);
        return {
          recentlyPlayedPublicLobbies: Nr,
          recentlyPlayedCustomLobbies: qr
        }
      }(pL.gameNameWithVariation, Ir, dL.showWorldsInsteadOfCustomLobbies, dL.canCreateCustomLobbies)), [pL.gameNameWithVariation, Ir, dL.showWorldsInsteadOfCustomLobbies, dL.canCreateCustomLobbies]), [mL, GL] = (0, er.useState)(!0), [QL, VL] = (0, er.useState)([]), [zL, UL] = (0, er.useState)(null), [rt, Lt] = (0, er.useState)("explore"), tt = (0, er.useRef)(!1), pt = (0, er.useCallback)((rr => {
        (0, Zr.unstable_batchedUpdates)((() => {
          jL(rr), AL((Lr => ({
            ...DL(rr, Pr),
            isFavourite: Lr.isFavourite
          })))
        }))
      }), [Pr]);
      (0, er.useEffect)((() => {
        null === SL.d.get("gameEntrySource") && (0, SL.o)("gameInformationPageDirect")
      }), []);
      const st = (0, er.useRef)(null);
      (0, er.useEffect)((() => {
        const rr = rr => {
            st.current = rr.target instanceof Element ? rr.target.closest("a, button") : null
          },
          Lr = rr => {
            "Tab" === rr.key && (st.current = null)
          };
        return document.addEventListener("pointerdown", rr, !0), document.addEventListener("keydown", Lr, !0), () => {
          document.removeEventListener("pointerdown", rr, !0), document.removeEventListener("keydown", Lr, !0)
        }
      }), []), (0, gr.e)("Enter", (rr => {
        const Lr = rr.target instanceof Element ? rr.target : null;
        if (rr.defaultPrevented || null !== Lr && void 0 !== Lr && Lr.closest("input, textarea, select")) return;
        const tr = null === Lr || void 0 === Lr ? void 0 : Lr.closest("a, button");
        tr && tr !== st.current || (rr.preventDefault(), et())
      })), (0, cr.b)(zr.navigateToHomePage);
      const Kt = ML.length > 0 || hL.length > 0,
        Ct = ML[0],
        bt = !dL.useRejoinLastLobbyButton || 0 === ML.length,
        kt = uL && null === dL.ownerSocialPreviewWithoutLocation,
        St = Ar.getPlayerName() === (null === xL || void 0 === xL || null === (Lr = xL.owner) || void 0 === Lr ? void 0 : Lr.name),
        Rt = null !== (tr = null === (Cr = dL.badges.find((rr => "event" === rr.type))) || void 0 === Cr ? void 0 : Cr.event) && void 0 !== tr ? tr : null,
        Nt = bt ? yr.j : yr.d,
        yt = function(rr, Lr, tr, pr) {
          const sr = void 0 === Lr || tr ? null : pr("homePage:rejoinLobbyNumber", {
            number: Lr
          });
          return rr.length > 0 ? {
            target: rr,
            label: pr("general:join"),
            reserveLabel: sr
          } : {
            target: Lr,
            label: null !== sr && void 0 !== sr ? sr : pr("general:join"),
            reserveLabel: null
          }
        }(BL, Ct, !bt, Pr),
        qt = (0, Dr.jsx)(Nr.i, {
          tooltipInner: (0, Dr.jsx)("div", {
            children: Pr("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Dr.jsx)(Nt, {
            className: "GameInformationButton",
            padDefaultFocus: bt,
            showPress: !0,
            onClick: () => {
              et()
            },
            children: (0, Dr.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [bt && (0, Dr.jsxs)(Dr.Fragment, {
                children: [(0, Dr.jsx)(Mr.d, {
                  name: "play"
                }), " "]
              }), Pr("homePage:quickPlay")]
            })
          })
        });
      (0, er.useEffect)((() => {
        if (!uL || dr) return;
        let rr = !0;
        const Lr = (0, sL.m)(pL.gameNameWithVariation);
        return Er.c.getGame(Ar, Lr).then((Lr => {
          rr && (Lr.takenDown ? WL({
            ownGame: Lr
          }) : pt(Lr))
        })).catch((Lr => {
          const tr = null !== (0, Er.e)(Lr);
          tr || console.error("Failed to get Custom Game information", Lr), rr && (tr ? WL({
            ownGame: null
          }) : (0, zr.navigateToHomePage)())
        })), Er.c.getFavouriteGames(Ar).then((tr => {
          rr && AL((rr => ({
            ...rr,
            isFavourite: tr.includes(Lr)
          })))
        })).catch((Lr => {
          console.error("Failed to get favourite games", Lr), rr && FL(!0)
        })), () => {
          rr = !1
        }
      }), [uL, dr, pL.gameNameWithVariation, pt, Ar]), (0, er.useEffect)((() => {
        null !== JL && PL(Pr, JL.ownGame)
      }), [JL, Pr]);
      const Bt = !uL && null === EL;

      function et(rr) {
        (0, HL.f)(), mr((0, wr.d)(pL.gameNameWithVariation, rr))
      }(0, er.useEffect)((() => {
        Bt && (0, zr.navigateToHomePage)()
      }), [Bt]), (0, er.useEffect)((() => {
        if (!1 === dL.canCreateCustomLobbies) return;
        let rr = !0;
        return null !== dL.showWorldsInsteadOfCustomLobbies && !1 === dr && (GL(!0), Er.c.getFavouriteLobbies(Ar).then((rr => {
          UL(rr)
        })), Er.c.getOpenCustomLobbies(Ar, {
          gameNameWithVariation: dL.showWorldsInsteadOfCustomLobbies ? "classic" : pL.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === rt,
          onlyFavouriteLobbies: "favourite" === rt
        }).then((Lr => {
          rr && (0, Zr.unstable_batchedUpdates)((() => {
            VL(Lr), GL(!1)
          }))
        })).catch((Lr => {
          console.error("Failed to get open custom lobbies", Lr), rr && GL(!1)
        }))), () => {
          rr = !1
        }
      }), [dr, pL, rt, dL.showWorldsInsteadOfCustomLobbies, dL.canCreateCustomLobbies, Ar]);
      const Zt = (0, er.useCallback)((async rr => {
          try {
            if (!zL) return;
            zL.includes(rr) ? (Er.c.unfavouriteLobby(Ar, rr), UL(zL.filter((Lr => Lr !== rr)))) : (Er.c.favouriteLobby(Ar, rr).catch((rr => {
              console.error("Failed to favourite lobby", rr)
            })), UL([...zL, rr]))
          } catch (Lr) {
            console.error("Failed to like lobby", Lr)
          }
        }), [Ar, zL]),
        vt = (null === xL || void 0 === xL ? void 0 : xL.schematicId) === (0, sL.m)(rL.gameNameWithVariation) ? xL : null,
        wt = vt && (0, or.E)(rL.gameNameWithVariation, (rr => Pr(rr)), vt);
      (0, Ur.e)(vt && (0, or.x)(rL.gameNameWithVariation, vt));
      const xt = hr.featureFlags.canUseCustomLobbies && !0 === dL.canCreateCustomLobbies,
        jt = (0, Dr.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, Dr.jsx)(Xr, {
            gameNameWithVariation: pL.gameNameWithVariation
          })
        });
      return (0, Dr.jsx)(Dr.Fragment, {
        children: (0, Dr.jsxs)("article", {
          className: Br()("GameInformation", {
            GameInformationFadeIn: IL,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (qr = dL.countdownInformation) || void 0 === qr ? void 0 : qr.type)
          }),
          children: [wt && (0, Dr.jsx)(xr.c, {
            meta: wt
          }), (0, Dr.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Dr.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Dr.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Dr.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Dr.jsx)("div", {
                  className: Br()("GameInformationTopBackgroundImage", br.i),
                  style: (0, br.e)(XL),
                  children: (0, Dr.jsx)(br.d, {
                    image: XL
                  })
                })]
              }), (0, Dr.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Dr.jsx)(ZL.d, {}), (0, Dr.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Dr.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Dr.jsxs)("div", {
                      className: Br()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: kt
                      }),
                      children: [dL.badges.map((rr => (0, Dr.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${rr.type}`,
                        children: (0, Dr.jsx)(ur.b, {
                          badge: rr
                        })
                      }, rr.type))), uL && (0, Dr.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Dr.jsx)(fr.c, {
                          text: (0, pr.gb)({
                            type: "playerCrafted"
                          })
                        })
                      }), dL.category && (0, Dr.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Dr.jsx)(fr.c, {
                          text: [{
                            str: (0, pr.hb)(dL.category).toUpperCase()
                          }]
                        })
                      }), null !== dL.ccu && (0, Dr.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Dr.jsx)(Mr.d, {
                          name: "user"
                        }), (0, yL.M)(dL.ccu), " online"]
                      }), null !== dL.ownerSocialPreviewWithoutLocation && (0, Dr.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Dr.jsx)("span", {
                          children: "Made by"
                        }), (0, Dr.jsx)(ir.i, {
                          playerSocialPreview: {
                            ...dL.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), kt && (0, Dr.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Dr.jsx)("span", {
                          children: "Made by"
                        }), (0, Dr.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== dL.favourites && (null !== dL.isFavourite || uL && !YL) && (0, Dr.jsx)(yr.t, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== tt.current && (tt.current = !0, null !== dL.isFavourite)) {
                              const rr = (0, sL.m)(pL.gameNameWithVariation);
                              let Lr;
                              dL.isFavourite ? (Lr = -1, Er.c.unfavouriteGame(Ar, rr).catch((rr => {
                                console.error("Failed to get unfavourite game", rr)
                              })).finally((() => {
                                tt.current = !1
                              }))) : (Lr = 1, Er.c.favouriteGame(Ar, rr).catch((rr => {
                                console.error("Failed to get favourite game", rr)
                              })).finally((() => {
                                tt.current = !1
                              }))), AL((rr => ({
                                ...rr,
                                isFavourite: !rr.isFavourite
                              }))), AL((rr => ({
                                ...rr,
                                favourites: rr.favourites + Lr
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Hr = dL.isFavourite) && void 0 !== Hr && Hr,
                        disabled: null === dL.isFavourite,
                        className: Br()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === dL.isFavourite
                        })
                      }, null === dL.isFavourite ? "pending" : "known"), uL && !kt && hr.featureFlags.useSocialFeatures && !St && (0, Dr.jsx)(cL.e, {
                        targetType: "customGame",
                        targetId: (0, sL.m)(pL.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (Ar.playerHasRank("developer") || Ar.playerHasRank("admin") && St) && (0, Dr.jsxs)(yr.j, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          mr((0, bL.t)((0, CL.d)(pL.gameNameWithVariation, !0)))
                        },
                        children: [(0, Dr.jsx)(Mr.d, {
                          name: "star-christmas"
                        }), " ", Pr("studio:viewInStudio")]
                      }), uL && Ar.playerHasRank("developer") && (0, Dr.jsxs)(yr.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, qL.e)({
                            schematicId: (0, sL.m)(pL.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Dr.jsx)(Mr.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), uL && Ar.playerHasRank("developer") && (0, Dr.jsxs)(yr.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          LL.NotificationProvider.showCustomPopup({
                            body: () => (0, Dr.jsx)(eL, {
                              schematicId: (0, sL.m)(pL.gameNameWithVariation),
                              gameName: dL.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Dr.jsx)(Mr.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Yr = dL.countdownInformation) || void 0 === Yr ? void 0 : Yr.type) && (0, Dr.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Dr.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Dr.jsx)(lr.c, {
                            toTime: dL.countdownInformation.countdownToTime
                          })]
                        }), (0, Dr.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: dL.countdownInformation.previewText
                        })]
                      })]
                    }, kt ? "pending" : "shown"), (0, Dr.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Dr.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Dr.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [dL.title, " ", dL.variationTitle && (null === (Fr = NL.b[pL.gameNameWithVariation]) || void 0 === Fr ? void 0 : Fr.variationThumbnailUseBigRatio) && (0, Dr.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: dL.variationTitle
                          })]
                        })
                      }), dL.listedVariations && dL.listedVariations.length > 1 && (0, Dr.jsx)("div", {
                        className: Br()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (nr = NL.b[pL.gameNameWithVariation]) || void 0 === nr ? void 0 : nr.variationThumbnailUseBigRatio
                        }),
                        children: dL.listedVariations.map((rr => {
                          var Lr, tr;
                          return (0, Dr.jsxs)(OL, {
                            variation: rr,
                            isSelected: pL.gameNameWithVariation === rr,
                            children: [null !== Or && (0, Dr.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Dr.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Dr.jsx)(Mr.d, {
                                  name: "user"
                                }), " ", (0, yL.M)(null !== (Lr = Or[rr]) && void 0 !== Lr ? Lr : 0)]
                              })
                            }), (0, Dr.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Pr(null !== (tr = NL.b[rr].variationTitle) && void 0 !== tr ? tr : NL.b[rr].title)
                            }), (0, Dr.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, Rr.filterBadges)(NL.b[rr].badges).map((rr => (0, Dr.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + rr.type,
                                children: (0, Dr.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Dr.jsx)(ur.b, {
                                    badge: rr
                                  })
                                })
                              }, rr.type)))
                            })]
                          }, rr)
                        }))
                      })]
                    }), dL.description && (0, Dr.jsx)("p", {
                      className: "GameInformationDescription",
                      children: dL.description
                    })]
                  }), (0, Dr.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Dr.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!bt && (0, Dr.jsx)(Nr.i, {
                        tooltipInner: (0, Dr.jsx)("div", {
                          children: Pr("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Dr.jsx)(yr.j, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            et(Ct)
                          },
                          children: (0, Dr.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Dr.jsx)(Mr.d, {
                              name: "play"
                            }), " ", Pr("homePage:rejoinLobbyNumber", {
                              number: Ct
                            })]
                          })
                        })
                      }), bt && qt]
                    }), (0, Dr.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!bt && qt, (0, Dr.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Dr.jsx)(Mr.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Dr.jsx)(ar.b, {
                          className: "JoinLobbyInput",
                          placeholderText: Pr("homePage:lobbyName"),
                          maxLength: yL.L,
                          domRef: wL,
                          onValueChange: rr => {
                            rr = (0, yL.mb)(rr), aL(rr)
                          },
                          onEnter: () => {
                            et(yt.target)
                          }
                        }), (0, Dr.jsx)(yr.d, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            et(yt.target)
                          },
                          children: (0, Dr.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Dr.jsx)("span", {
                              children: yt.label
                            }), null !== yt.reserveLabel && (0, Dr.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: yt.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Dr.jsxs)("section", {
                      className: Br()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Kt
                      }),
                      children: [(0, Dr.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Dr.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Dr.jsx)(Mr.d, {
                            name: "clock-rotate-left"
                          }), Kt && (0, Dr.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Pr("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Dr.jsx)(lL.e, {
                        lobbyGroups: [ML, hL],
                        onLobbyClick: rr => {
                          et(rr)
                        },
                        keyPrefix: pL.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Rt && (0, Dr.jsx)(Wr, {
                eventName: Rt,
                children: !1
              }), !1]
            }), xt && (0, Dr.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Dr.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Dr.jsxs)("div", {
                  className: Br()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === dL.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === dL.showWorldsInsteadOfCustomLobbies && (0, Dr.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Dr.jsx)(Mr.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Dr.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Dr.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Pr("game:worlds")]
                    })]
                  }), !1 === dL.showWorldsInsteadOfCustomLobbies && (0, Dr.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Dr.jsx)(Mr.d, {
                      name: "joystick"
                    }), (0, Dr.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Dr.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Pr("homePage:customLobbies")]
                    })]
                  }), (0, Dr.jsx)(yr.I, {
                    onClick: () => {
                      Lt("explore")
                    },
                    active: "explore" === rt,
                    children: Pr("general:explore")
                  }), (0, Dr.jsx)(yr.I, {
                    onClick: () => {
                      Lt("favourite")
                    },
                    active: "favourite" === rt,
                    children: Pr("homePage:favouriteLobbies")
                  }), (0, Dr.jsx)(yr.I, {
                    onClick: () => {
                      Lt("owned")
                    },
                    active: "owned" === rt,
                    children: Pr("homePage:ownedLobbies")
                  })]
                }), (0, Dr.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Dr.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Dr.jsx)(vL.c, {
                      label: "Create",
                      onClick: () => {
                        LL.NotificationProvider.showCustomPopup({
                          body: rr => (0, Dr.jsx)(tL.CreateCustomLobby, {
                            gameNameWithVariation: pL.gameNameWithVariation,
                            close: rr
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === mL && (0, Dr.jsx)(vL.i, {}), !1 === mL && (0, Dr.jsx)(gL, {
                      customLobbies: QL,
                      favouriteLobbies: zL,
                      toggleLikeLobby: Zt,
                      showReport: hr.featureFlags.useSocialFeatures && "owned" !== rt
                    })]
                  }), jt]
                })]
              })
            })]
          }), !xt && jt]
        })
      })
    }

    function OL(rr) {
      let {
        variation: Lr,
        isSelected: tr,
        children: pr
      } = rr;
      const kr = NL.b[Lr],
        Rr = (0, Kr.m)(Lr, (0, Kr.o)(kr)),
        Nr = (0, sr.g)(Rr),
        yr = (0, Cr.f)([(0, Kr.k)(Lr, (0, Kr.e)(kr))]);
      return (0, Dr.jsxs)(zr.LinkPreserveSearch, {
        to: (0, or.x)(Lr),
        replace: !0,
        className: Br()("GameInformationVariation", br.i, {
          SelectedGameInformationVariation: tr
        }),
        onClick: rr => {
          if (!(0, rL.b)(rr)) return;
          const tr = (0, vr.l)(Lr);
          Sr.h.setItem(tr, Lr)
        },
        onMouseEnter: yr.start,
        onMouseLeave: yr.cancel,
        onFocus: yr.start,
        onBlur: yr.cancel,
        style: (0, br.e)(Nr),
        children: [(0, Dr.jsx)(br.d, {
          image: Nr
        }), pr]
      })
    }
  },
  7764: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => vr
    });
    var pr = tr(72),
      sr = tr(1678),
      Kr = tr(1716),
      Cr = tr(5079),
      br = tr(1239),
      kr = tr(1548),
      Sr = tr(1595),
      Rr = tr(1554),
      Nr = tr(1218),
      yr = tr.n(Nr),
      qr = tr(7758),
      Br = tr(1423);

    function ar(rr) {
      let {
        info: Lr,
        className: tr
      } = rr;
      const {
        statusText: pr,
        rowText: sr
      } = (0, qr.e)();
      return (0, Br.jsxs)("div", {
        className: yr()("GameApprovalInfoDetails", tr),
        children: [(0, Br.jsxs)("div", {
          className: yr()("GameApprovalInfoSummary", Lr.overallPassed ? "Passed" : "Failed"),
          children: [(0, Br.jsx)(Rr.d, {
            name: Lr.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Br.jsx)("span", {
            children: pr(Lr.status)
          })]
        }), Lr.rows.length > 0 && (0, Br.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Lr.rows.map((rr => {
            const {
              label: Lr,
              value: tr
            } = sr(rr);
            return (0, Br.jsxs)("div", {
              className: yr()("GameApprovalInfoRow", rr.passed ? "Passed" : "Failed"),
              children: [(0, Br.jsx)(Rr.d, {
                name: rr.passed ? "check" : "xmark"
              }), (0, Br.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Br.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Lr
                }), null !== tr && (0, Br.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: tr
                })]
              })]
            }, rr.kind)
          }))
        })]
      })
    }
    var er = tr(1317),
      Zr = tr(1583);

    function vr(rr) {
      Zr.NotificationProvider.showCustomPopup({
        body: () => (0, Br.jsx)(wr, {
          ...rr
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function wr(rr) {
      let {
        schematicId: Lr,
        canOverride: tr,
        onApprovalChanged: Nr
      } = rr;
      const {
        t: yr
      } = (0, er.z)(), {
        userContext: qr
      } = (0, br.b)(), Zr = (0, Cr.d)(), [vr, wr] = (0, pr.useState)(null), [xr, jr] = (0, pr.useState)(null), [gr, cr] = (0, pr.useState)(!1), lr = (0, pr.useCallback)((() => {
        jr(null), Kr.c.getGameApprovalInfo(qr, Lr).then((rr => {
          Zr.current && wr(rr)
        })).catch((rr => {
          console.error("Failed to get game approval info", rr), Zr.current && jr(yr("studio:approvalLoadFailed"))
        }))
      }), [qr, Lr, Zr, yr]);
      (0, pr.useEffect)((() => {
        lr()
      }), [lr]);
      const fr = rr => {
        gr || (cr(!0), Kr.c.setGameApproval(qr, Lr, rr).then((() => {
          null === Nr || void 0 === Nr || Nr(), Zr.current && lr()
        })).catch((rr => {
          console.error("Failed to set game approval", rr)
        })).finally((() => {
          Zr.current && cr(!1)
        })))
      };
      return (0, Br.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Br.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: yr("studio:approvalTitle")
        }), !vr && !xr && (0, Br.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Br.jsx)(kr.e, {})
        }), xr && (0, Br.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: xr
        }), vr && (0, Br.jsxs)(Br.Fragment, {
          children: [(0, Br.jsx)(ar, {
            info: vr
          }), tr && (0, Br.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== vr.manualOverride && (0, Br.jsx)(Sr.i, {
              tooltipInner: (0, Br.jsx)("div", {
                children: yr("studio:approvalApproveTooltip")
              }),
              children: (0, Br.jsxs)(sr.j, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  fr(!0)
                },
                disabled: gr,
                children: [(0, Br.jsx)(Rr.d, {
                  name: "check"
                }), " ", yr("studio:approvalApprove")]
              })
            }), !1 !== vr.manualOverride && (0, Br.jsx)(Sr.i, {
              tooltipInner: (0, Br.jsx)("div", {
                children: yr("studio:approvalDenyTooltip")
              }),
              children: (0, Br.jsxs)(sr.F, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  fr(!1)
                },
                disabled: gr,
                children: [(0, Br.jsx)(Rr.d, {
                  name: "xmark"
                }), " ", yr("studio:approvalDeny")]
              })
            }), null !== vr.manualOverride && (0, Br.jsx)(Sr.i, {
              tooltipInner: (0, Br.jsx)("div", {
                children: yr("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Br.jsxs)(sr.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  fr(null)
                },
                disabled: gr,
                children: [(0, Br.jsx)(Rr.d, {
                  name: "arrows-rotate"
                }), " ", yr("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  7758: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br,
      e: () => Cr
    });
    var pr = tr(388),
      sr = tr(1317);
    const Kr = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Cr() {
      const {
        t: rr,
        selectedLanguage: Lr
      } = (0, sr.z)();
      return {
        statusText: Lr => rr(Kr[Lr]),
        rowText: tr => {
          const Kr = (rr, tr) => (0, pr.mb)((0, sr.m)(Lr.code, rr), 0, tr),
            Cr = (Lr, tr) => null === tr ? Lr : rr("studio:approvalWithMinDays", {
              value: Lr,
              days: tr
            });
          switch (tr.kind) {
            case "ownerAccountAge": {
              const Lr = tr.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: rr("studio:approvalAccountAgeLabel"),
                value: Cr(rr(Lr, {
                  age: Kr(Lr, tr.accountAgeMs)
                }), tr.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: rr("studio:approvalSinceUnbannedLabel"), value: Cr(Kr("studio:approvalSinceUnbannedLabel", tr.sinceMs), tr.minDays)
              };
            case "reportHold": {
              const {
                detail: Lr
              } = tr;
              if (null === Lr) return {
                label: rr("studio:approvalUnderInvestigation"),
                value: null
              };
              const pr = Lr.weightedReporters.toFixed(1),
                sr = Lr.threshold.toFixed(1),
                Cr = rr("studio:approvalReportHoldLabel", {
                  hours: Lr.windowHours
                });
              if (null === Lr.heldUntil) return {
                label: Cr,
                value: rr("studio:approvalReportHoldValue", {
                  weightedReporters: pr,
                  threshold: sr
                })
              };
              const br = "studio:approvalReportHoldValueHeld";
              return {
                label: Cr,
                value: rr(br, {
                  weightedReporters: pr,
                  threshold: sr,
                  time: Kr(br, Lr.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function br(rr) {
      return null === rr.manualOverride && rr.rows.some((rr => "reportHold" === rr.kind && !rr.passed))
    }
  },
  36024: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(72),
      sr = tr(5004);

    function Kr() {
      const [rr, Lr] = (0, pr.useState)(!1);
      return (0, pr.useLayoutEffect)((() => {
        let rr = !0;
        return (0, sr.e)().then((() => {
          rr && Lr(!0)
        })), () => {
          rr = !1
        }
      }), []), rr
    }
  },
  10353: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => er,
      d: () => Zr
    });
    var pr = tr(160),
      sr = tr(192),
      Kr = tr(1190),
      Cr = tr(1201),
      br = tr(1362),
      kr = tr(2237),
      Sr = tr(3525),
      Rr = tr(1716),
      Nr = tr(1583),
      yr = tr(1244),
      qr = tr(10360),
      Br = tr(1735),
      ar = tr(1762);

    function er(rr, Lr) {
      const tr = !0 === Lr.debugResult.gameRefused,
        Kr = tr || Lr.code === pr.n.REQUEST_TO_MATCHMAKING ? (0, qr.h)(Lr.message) : null;
      if (null !== Kr) return jr(rr, rr((0, qr.n)(Kr)), rr(qr.k[Kr])), !0;
      if (tr) return async function(rr) {
        const {
          gameNameWithVariation: Lr,
          lobbyName: tr,
          shownLobbyName: pr
        } = kr.gameBridge.latest("connectedGame"), sr = "classic" === Lr && (0, br.E)(tr) ? pr : await (0, Sr.e)(rr, Lr, tr);
        return "" !== sr ? rr("general:cantJoinGame", {
          game: sr
        }) : rr("general:cantJoinThisGame")
      }(rr).then((tr => {
        jr(rr, tr, Lr.message)
      })), !0;
      const {
        joinFailure: Cr
      } = Lr.debugResult, Rr = "refused" === (null === Cr || void 0 === Cr ? void 0 : Cr.at) ? Cr.code : null;
      return Rr === sr.e.schematicNotPublished.code ? (async function(rr, Lr) {
        const tr = vr(),
          pr = await xr(tr);
        if (null === pr || pr.gamePublished) return void jr(rr, rr("general:cantJoinThisGame"), Lr);
        await wr(rr, "rocket-launch", rr("studio:gameNotPublishedTitle", {
          game: pr.name
        }), rr("studio:publishInStudio"), tr)
      }(rr, Lr.message), !0) : (Rr === sr.e.schematicBanned.code || Rr === sr.e.customGameTakenDown.code) && (xr(vr()).then((Lr => {
        Zr(rr, Lr)
      })), !0)
    }

    function Zr(rr, Lr) {
      !0 !== (null === Lr || void 0 === Lr ? void 0 : Lr.takenDown) ? jr(rr, rr("general:cantJoinThisGame"), sr.e.customGameTakenDown.text) : wr(rr, "lock", rr("studio:gameTakenDownTitle", {
        game: Lr.name
      }), rr("studio:viewInStudio"), Lr.schematicId)
    }

    function vr() {
      return (0, Kr.m)(kr.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function wr(rr, Lr, tr, pr, sr) {
      !0 === await Nr.NotificationProvider.showPromptPopup({
        icon: Lr,
        title: tr,
        confirmText: pr,
        cancelText: rr("general:cancel")
      }).getResult() && (0, Br.navigatePreserveSearch)((0, ar.t)((0, Cr.b)(sr), "manage"))
    }
    async function xr(rr) {
      try {
        return await Rr.c.getGame(await yr.userContextManager.getCurrentUserContext(), rr, !0)
      } catch (Lr) {
        return (0, Rr.d)(Lr) || console.error(`Failed to get game ${rr}`, Lr), null
      }
    }

    function jr(rr, Lr, tr) {
      Nr.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Lr,
        subtitle: tr,
        confirmText: rr("general:ok"),
        cancelText: ""
      })
    }
  },
  10381: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr
    });
    var pr = tr(1534),
      sr = tr(1362),
      Kr = tr(674);

    function Cr(rr) {
      return rr = function(rr, Lr) {
        var tr;
        const pr = new URLSearchParams(Lr),
          sr = pr.get("lobby"),
          Kr = pr.get("vm"),
          Cr = null !== (tr = sr) && void 0 !== tr ? tr : rr.lobbyName,
          br = null !== Kr && void 0 !== Kr ? Kr : rr.directJoinVmUrl;
        if (Cr === rr.lobbyName && br === rr.directJoinVmUrl) return rr;
        return {
          ...rr,
          lobbyName: Cr,
          directJoinVmUrl: br
        }
      }(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), rr = function(rr) {
        if ((0, Kr.R)(rr.directJoinVmUrl)) return rr;
        const Lr = (0, sr.W)(rr.directJoinVmUrl);
        null === Lr && (rr.directJoinVmUrl = void 0);
        return rr
      }(rr = function(rr) {
        if ((0, Kr.R)(rr.gameNameWithVariation)) return rr;
        return rr.gameNameWithVariation = (0, pr.i)(rr.gameNameWithVariation), rr
      }(rr))
    }
  },
  10360: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => Cr,
      h: () => br,
      k: () => Sr,
      n: () => kr
    });
    var pr = tr(192),
      sr = tr(5780);

    function Kr(rr) {
      return Cr(rr) === pr.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Cr(rr) {
      return "object" === typeof rr && null !== rr ? rr.code : void 0
    }

    function br(rr) {
      var Lr;
      return null !== (Lr = Object.keys(sr.d).find((Lr => sr.d[Lr] === rr))) && void 0 !== Lr ? Lr : null
    }

    function kr(rr) {
      return "notWhitelisted" === rr ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Sr = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38520: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      f: () => pr
    });
    const pr = "skyblockSkills",
      sr = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);