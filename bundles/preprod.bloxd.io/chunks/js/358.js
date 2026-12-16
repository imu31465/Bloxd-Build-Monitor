export const id = 358;
export const ids = [358];
export const modules = {
  45036: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      d: () => uI,
      h: () => MI
    });
    var pI = iI(66),
      rI = iI(1566),
      mI = iI(2008),
      EI = iI(45023),
      gI = iI(42071),
      wI = iI(1453);

    function MI(II) {
      const [JI, iI] = (0, pI.useState)(null), [rI, mI] = (0, pI.useState)(null);
      return {
        claiming: JI === II,
        failed: rI === II,
        send: JI => {
          iI(II), mI(null), JI().catch((JI => {
            console.warn("Couldn't claim achievements", JI), mI(II)
          })).finally((() => {
            iI((JI => JI === II ? null : JI))
          }))
        }
      }
    }

    function uI(II) {
      let {
        badge: JI,
        claims: iI,
        className: pI,
        failedClassName: uI
      } = II;
      const {
        t: xI,
        selectedLanguage: kI
      } = (0, rI.D)(), eI = MI(JI.key), PI = (0, EI.i)(JI);
      return PI ? PI.here ? (0, wI.jsxs)(wI.Fragment, {
        children: [(0, wI.jsx)(mI.p, {
          className: pI,
          disabled: eI.claiming,
          onClick: () => {
            eI.send((() => iI.claim(PI.keys)))
          },
          children: [xI("achievements:claim"), ...(0, gI.J)(xI, kI.code, PI.xp, PI.rewards)].join(" \xb7 ")
        }), eI.failed && (0, wI.jsx)("span", {
          className: uI,
          children: xI("achievements:claimFailed")
        })]
      }) : (0, wI.jsx)(mI.p, {
        className: pI,
        disabled: !0,
        children: xI("achievements:claimIn", {
          game: (0, gI.A)(xI, JI.face.scope)
        })
      }) : null
    }

    function xI(II) {
      let {
        snapshot: JI,
        claims: iI,
        className: pI,
        failedClassName: EI
      } = II;
      const {
        t: gI,
        selectedLanguage: uI
      } = (0, rI.D)(), xI = MI("all"), kI = JI.claimable.length;
      return 0 === kI ? null : (0, wI.jsxs)(wI.Fragment, {
        children: [(0, wI.jsx)(mI.p, {
          className: pI,
          disabled: xI.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(kI)
          },
          onClick: () => {
            xI.send(iI.claimAll)
          },
          children: gI("achievements:claimAll", {
            count: kI.toLocaleString(uI.code)
          })
        }), xI.failed && (0, wI.jsx)("span", {
          className: EI,
          children: gI("achievements:claimFailed")
        })]
      })
    }
  },
  45082: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      h: () => eI
    });
    iI(45089);
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1566),
      gI = iI(1639),
      wI = iI(38350),
      MI = iI(45066),
      uI = iI(42071),
      xI = iI(45091),
      kI = iI(1453);

    function eI() {
      const {
        t: II
      } = (0, EI.D)();
      return (0, kI.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: II("achievements:unverifiedHint"),
        children: II("achievements:unverified")
      })
    }

    function PI(II) {
      let {
        snapshot: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, EI.D)(), rI = pI.code, gI = (0, xI.c)(JI);
      return (0, kI.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, kI.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === gI.length ? iI("achievements:creatorGamesEmpty") : iI((0, uI.S)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), gI.map((II => (0, kI.jsxs)("section", {
          className: mI()("AchievementCreatorGame", {
            Current: II.current
          }),
          children: [(0, kI.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, kI.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: II.name
            }), (0, kI.jsx)(eI, {}), (0, kI.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === II.total ? iI("achievements:creatorUnlockedCount", {
                count: II.unlocked.toLocaleString(rI)
              }) : iI("achievements:unlockedCount", {
                unlocked: II.unlocked.toLocaleString(rI),
                total: II.total.toLocaleString(rI)
              })
            })]
          }), II.achievements.map((II => (0, kI.jsx)(LI, {
            view: II
          }, II.key)))]
        }, II.scope)))]
      })
    }
    const DI = (0, pI.memo)((function(II) {
      let {
        snapshot: JI
      } = II;
      const {
        t: iI
      } = (0, EI.D)();
      return 0 === (0, xI.c)(JI).length ? null : (0, kI.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, kI.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: iI("achievements:creatorGames")
        }), (0, kI.jsx)(PI, {
          snapshot: JI
        })]
      })
    }));

    function LI(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, EI.D)(), rI = null === JI.unlockedAt;
      return (0, kI.jsxs)(gI.d, {
        level: 2,
        surface: rI ? "panel" : "card",
        className: mI()("AchievementRow", {
          Locked: rI
        }),
        children: [(0, kI.jsx)(wI.b, {
          className: "AchievementRowIcon",
          scope: JI.scope,
          id: JI.id,
          locked: rI
        }), (0, kI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, kI.jsx)("span", {
            className: "AchievementRowTitle",
            children: JI.title
          }), (0, kI.jsx)("span", {
            className: "AchievementRowDescription",
            children: JI.description
          }), (0, kI.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [JI.progress && (0, kI.jsx)(MI.e, {
              value: JI.progress.value,
              target: JI.progress.target
            }), null !== JI.unlockedAt && (0, kI.jsx)("span", {
              children: iI("achievements:unlockedOn", {
                date: (0, uI.b)(pI.code, JI.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45049: (II, JI, iI) => {
    iI.d(JI, {
      b: () => HI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(756),
      gI = iI(1566),
      wI = iI(1908),
      MI = iI(139);
    const uI = 5;

    function xI(II, JI) {
      return null !== JI && II.achName.toLowerCase() === JI.toLowerCase()
    }
    var kI = iI(5608),
      eI = iI(5038),
      PI = iI(1481),
      DI = iI(2253),
      LI = iI(45051),
      XI = iI(1453);

    function HI(II) {
      let {
        friends: JI,
        achievementKey: iI,
        companion: pI
      } = II;
      const {
        t: EI,
        selectedLanguage: kI
      } = (0, gI.D)(), {
        userContext: eI
      } = (0, PI.b)(), [HI, ZI] = (0, mI.useState)(null), [KI, yI] = (0, mI.useState)(null), cI = (0, mI.useRef)(!0);
      (0, mI.useEffect)((() => (cI.current = !0, () => {
        cI.current = !1
      })), []);
      const nI = function(II, JI, iI) {
        const pI = (0, MI.b)(II.achHeld, JI);
        if (!pI) return null;
        const rI = pI.achNamed.map((JI => II.achFriends[JI]));
        null !== pI.achWith && (rI.push(II.achFriends[pI.achWith]), rI.sort(((II, JI) => II.achName.localeCompare(JI.achName))));
        const mI = II => xI(II, iI),
          EI = rI.some(mI),
          gI = EI ? pI.achCount - 1 : pI.achCount;
        return 0 === gI ? null : {
          count: gI,
          named: rI.filter((II => !mI(II))).slice(0, uI),
          others: EI
        }
      }(JI, iI, pI);
      if (!nI) return null;
      const CI = (null === HI || void 0 === HI ? void 0 : HI.key) === iI ? function(II, JI) {
          return II.filter((II => !xI(II, JI)))
        }(HI.friends, pI) : null,
        FI = CI && CI.length > 0 ? CI : null,
        NI = null !== FI && void 0 !== FI ? FI : nI.named,
        AI = FI ? 0 : nI.count - nI.named.length,
        VI = FI ? FI.length : nI.count;
      return (0, XI.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, XI.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, XI.jsx)(wI.d, {
            name: "user-group"
          }), qI(EI, VI.toLocaleString(kI.code), 1 === VI, nI.others)]
        }), NI.length > 0 && (0, XI.jsxs)("span", {
          className: rI()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== FI
          }),
          children: [NI.map((II => (0, XI.jsx)(hI, {
            friend: II
          }, II.achName))), AI > 0 && (0, XI.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: KI === iI,
            onClick: () => {
              if (KI === iI) return;
              const II = iI;
              yI(II), (0, LI.e)(eI, II).then((JI => {
                cI.current && JI && JI.length > 0 && ZI({
                  key: II,
                  friends: JI
                })
              })).catch((II => {
                console.error("Failed to load an achievement's friends", II), cI.current && DI.k.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                cI.current && yI((JI => JI === II ? null : JI))
              }))
            },
            children: EI("achievements:friendsMore", {
              count: AI.toLocaleString(kI.code)
            })
          })]
        })]
      })
    }

    function qI(II, JI, iI, pI) {
      return pI ? iI ? II("achievements:otherFriendsHaveOne") : II("achievements:otherFriendsHaveMany", {
        count: JI
      }) : iI ? II("achievements:friendsHaveOne") : II("achievements:friendsHaveMany", {
        count: JI
      })
    }

    function hI(II) {
      let {
        friend: JI
      } = II;
      const iI = (0, mI.useRef)(null);
      return (0, mI.useEffect)((() => () => {
        eI.b.release(iI)
      }), []), (0, XI.jsx)("button", {
        ref: iI,
        type: "button",
        className: "AchievementFriendName",
        [eI.f]: !0,
        onClick: () => {
          const II = (0, kI.e)(JI.achName);
          eI.b.toggle(iI, {
            playerSocialPreview: null !== II && void 0 !== II ? II : ZI(JI),
            isFriend: !0,
            showLocation: void 0 !== II,
            anchor: iI.current
          })
        },
        children: JI.achName
      })
    }

    function ZI(II) {
      return {
        isError: !1,
        name: II.achName,
        urlId: II.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: EI.e,
        location: {
          status: "offline"
        }
      }
    }
  },
  45104: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(41661),
      EI = iI(1566),
      gI = iI(1908),
      wI = iI(42071),
      MI = iI(1453);

    function uI(II) {
      let {
        level: JI,
        totalXp: iI,
        wide: pI = !1
      } = II;
      const {
        t: uI,
        selectedLanguage: xI
      } = (0, EI.D)();
      if (!mI.b) return null;
      const kI = xI.code,
        eI = (0, wI.R)(uI, kI, JI);
      let PI;
      return pI ? PI = eI : void 0 !== iI && (PI = uI("achievements:xp", {
        xp: iI.toLocaleString(kI)
      })), (0, MI.jsxs)("div", {
        className: rI()("AchievementLevelChip", {
          Wide: pI
        }),
        title: eI,
        children: [(0, MI.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, mI.d)(JI.level)
          },
          children: [(0, MI.jsx)(gI.d, {
            name: "trophy"
          }), uI("achievements:accountLevel", {
            level: JI.level.toLocaleString(kI)
          })]
        }), (pI || void 0 !== PI) && (0, MI.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [pI && (0, MI.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, MI.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * JI.xpIntoLevel / JI.xpForNextLevel + "%"
              }
            })
          }), void 0 !== PI && (0, MI.jsx)("span", {
            className: "AchievementLevelChipText",
            children: PI
          })]
        })]
      })
    }
  },
  45119: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI
    });
    const pI = 64;
    var rI = iI(2066),
      mI = iI(1488),
      EI = iI(5426),
      gI = iI(42082);
    async function wI(II) {
      const JI = await mI.userContextManager.getCurrentUserContext(),
        iI = [];
      try {
        for (let mI = 0; mI < II.length; mI += pI) {
          const gI = {
              achKeys: II.slice(mI, mI + pI)
            },
            wI = await rI.e.makeSocialApiRequest("/social/claim-achievements", JI, gI, {
              retries: 0
            });
          if (iI.push(...wI.achClaimed), wI.achPass) {
            const {
              achPassSeasonId: II,
              achPassXp: iI,
              achPassGainedXp: pI
            } = wI.achPass;
            EI.c.noteClaimedXp(JI, II, iI, pI)
          }
        }
      } finally {
        (0, gI.f)()
      }
      return iI
    }
  },
  45063: (II, JI, iI) => {
    iI.d(JI, {
      e: () => xI,
      g: () => uI
    });
    var pI = iI(66),
      rI = iI(2066),
      mI = iI(1488),
      EI = iI(42082);
    let gI = 0;
    const wI = new Set;

    function MI(II) {
      gI = II;
      for (const JI of wI) JI()
    }

    function uI() {
      const [II, JI] = (0, pI.useState)(gI > 0);
      return (0, pI.useEffect)((() => {
        const II = () => {
          JI(gI > 0)
        };
        return II(), wI.add(II), () => {
          wI.delete(II)
        }
      }), []), II
    }
    async function xI(II) {
      MI(gI + 1);
      try {
        const JI = {
            achKeys: [...II]
          },
          iI = await rI.e.makeSocialApiRequest("/social/set-achievement-showcase", await mI.userContextManager.getCurrentUserContext(), JI, {
            retries: 0
          });
        return (0, EI.f)(), iI.achShowcase
      } finally {
        MI(gI - 1)
      }
    }
  },
  45091: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      c: () => mI
    });
    var pI = iI(4566);

    function rI(II, JI) {
      let iI = 0;
      for (const mI in II.unlocks) {
        var rI;
        (null === (rI = (0, pI.j)(mI)) || void 0 === rI ? void 0 : rI.scope) === JI && iI++
      }
      return iI
    }

    function mI(II) {
      const {
        creatorSet: JI
      } = II, iI = [];
      if (JI) {
        const {
          scope: mI,
          name: EI
        } = JI.game, gI = JI.achievements.map((JI => {
          const iI = (0, pI.e)(mI, JI.id),
            rI = Object.hasOwn(II.unlocks, iI) ? II.unlocks[iI] : null,
            EI = Object.hasOwn(II.counters, iI) ? II.counters[iI] : 0;
          return {
            key: iI,
            scope: mI,
            id: JI.id,
            title: JI.title,
            description: JI.description,
            unlockedAt: rI,
            progress: null === rI && void 0 !== JI.target ? {
              value: Math.min(EI, JI.target),
              target: JI.target
            } : null
          }
        }));
        iI.push({
          scope: mI,
          name: EI,
          current: !0,
          unlocked: rI(II, mI),
          total: gI.length,
          achievements: [...gI.filter((II => null !== II.unlockedAt)), ...gI.filter((II => null === II.unlockedAt))]
        })
      }
      for (const pI of II.creatorGames) pI.scope !== (null === JI || void 0 === JI ? void 0 : JI.game.scope) && iI.push({
        scope: pI.scope,
        name: pI.name,
        current: !1,
        unlocked: rI(II, pI.scope),
        total: null,
        achievements: []
      });
      return iI
    }

    function EI(II, JI) {
      const iI = (0, pI.j)(JI);
      if (!iI || !(0, pI.i)(iI.scope)) return null;
      const [rI] = mI(II), EI = null !== rI && void 0 !== rI && rI.current && rI.scope === iI.scope ? rI.achievements.find((II => II.key === JI)) : void 0;
      return EI ? {
        ...EI,
        gameName: rI.name
      } : null
    }
  },
  45051: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      i: () => wI
    });
    var pI = iI(66),
      rI = iI(2066),
      mI = iI(1481);
    const EI = 6e4;
    let gI = null;

    function wI() {
      const {
        userContext: II,
        isUserContextUpdating: JI
      } = (0, mI.b)(), [iI, wI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        if (JI) return;
        let iI = !0;
        return wI(null),
          function(II, JI) {
            var iI;
            if ((null === (iI = gI) || void 0 === iI ? void 0 : iI.userContext) === II && JI - gI.requestedAtMs < EI) return gI.response;
            const pI = rI.e.makeSocialApiRequest("/social/get-friends-achievements", II, {}),
              mI = {
                userContext: II,
                response: pI,
                requestedAtMs: JI
              };
            return gI = mI, pI.catch((() => {
              gI === mI && (gI = null)
            })), pI
          }(II, Date.now()).then((II => {
            iI && null !== II.achHeld && wI(II)
          })).catch((II => {
            console.error("Failed to load friends' achievements", II)
          })), () => {
            iI = !1
          }
      }), [JI, II]), iI
    }
    let MI = null;

    function uI(II, JI) {
      if (MI) return MI(JI);
      const iI = {
        achKey: JI
      };
      return rI.e.makeSocialApiRequest("/social/get-achievement-friends", II, iI).then((II => II.achFriends))
    }
  },
  45111: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      e: () => xI,
      i: () => kI
    });
    var pI = iI(66),
      rI = iI(38357),
      mI = iI(44983),
      EI = iI(45119),
      gI = iI(45063),
      wI = iI(45028),
      MI = iI(45126);
    const uI = {
        saveShowcase: gI.e,
        claim: EI.d
      },
      xI = {
        achAll: !0
      };

    function kI(II, JI) {
      const [iI, EI] = (0, pI.useState)(null), gI = (0, pI.useRef)(II);
      (0, pI.useEffect)((() => {
        gI.current = II
      }), [II]);
      const uI = (0, MI.b)(),
        xI = (0, pI.useMemo)((() => {
          var JI;
          if (null === II || void 0 === II || !II.achView || !II.achAll) return null;
          const pI = (null === iI || void 0 === iI ? void 0 : iI.over) === II ? iI : null,
            EI = null === (JI = II.achOwnClaimable) || void 0 === JI ? void 0 : JI.filter((II => !(null !== pI && void 0 !== pI && pI.claimed.includes(II))));
          let gI;
          if (EI && II.achOwnAll) gI = function(II, JI, iI, pI) {
            var EI;
            const gI = {
              ...JI.achClaims
            };
            for (const rI of Object.keys(JI.achUnlocks)) Object.hasOwn(gI, rI) || iI.includes(rI) || (gI[rI] = 0);
            return (0, mI.b)({
              hasRecord: (null !== (EI = II.achView.achXp) && void 0 !== EI ? EI : 0) > 0 || Object.keys(JI.achUnlocks).length > 0,
              releasedScopes: II.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: JI.achUnlocks,
              claims: gI,
              counters: JI.achCounters,
              showcase: II.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, rI.d, pI)
          }(II, II.achOwnAll, EI, uI);
          else {
            const JI = (0, wI.d)(II.achView, II.achAll, II.achReleasedScopes);
            gI = EI ? function(II, JI, iI) {
              const pI = {
                ...II.claims
              };
              for (const rI of JI) delete pI[rI];
              const mI = JI.filter((II => rI.d.givesClaimAt(II, iI))),
                EI = mI.filter((II => rI.d.isClaimableIn(II, [])));
              return {
                ...II,
                hasRecord: II.xp > 0 || Object.keys(II.unlocks).length > 0,
                claims: pI,
                unclaimed: mI,
                claimable: EI
              }
            }(JI, EI, uI) : JI
          }
          return null !== pI && void 0 !== pI && pI.showcase ? {
            ...gI,
            showcase: pI.showcase
          } : gI
        }), [II, iI, uI]);
      if (!JI) return {
        snapshot: xI,
        saveShowcase: null,
        claims: null
      };
      const kI = II => {
          const JI = gI.current;
          JI && EI((iI => II((null === iI || void 0 === iI ? void 0 : iI.over) === JI ? iI : {
            over: JI,
            showcase: null,
            claimed: []
          })))
        },
        eI = async II => {
          if (II.length > 0) {
            const iI = await JI.claim(II);
            kI((II => ({
              ...II,
              claimed: [...II.claimed, ...iI]
            })))
          }
        };
      return {
        snapshot: xI,
        saveShowcase: async II => {
          const iI = await JI.saveShowcase(II);
          kI((II => ({
            ...II,
            showcase: iI
          })))
        },
        claims: {
          claim: eI,
          claimAll: () => {
            var II;
            return eI(null !== (II = null === xI || void 0 === xI ? void 0 : xI.claimable) && void 0 !== II ? II : [])
          }
        }
      }
    }
  },
  45126: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(66),
      rI = iI(44976),
      mI = iI(5231);

    function EI() {
      const [II, JI] = (0, pI.useState)(mI.r);
      return (0, pI.useEffect)((() => (0, rI.b)((() => {
        JI((0, mI.r)())
      }))), []), II
    }
  },
  45099: (II, JI, iI) => {
    iI.d(JI, {
      e: () => FI
    });
    var pI = iI(66),
      rI = iI(42073),
      mI = iI(45023);

    function EI(II, JI, iI) {
      const pI = [...II];
      return iI < pI.length ? [pI[JI], pI[iI]] = [pI[iI], pI[JI]] : pI.push(...pI.splice(JI, 1)), pI
    }

    function gI(II, JI, iI) {
      let pI;
      if ("shelf" === JI.from) {
        if (null === JI.badge.face.unlockedAt || "off" === iI) return null;
        pI = function(II, JI, iI) {
          const pI = II.findIndex((II => (0, mI.b)(JI, II))),
            rI = [...II];
          return -1 !== pI ? (rI[pI] = JI.face.key, EI(rI, pI, iI)) : (iI < rI.length ? rI[iI] = JI.face.key : rI.push(JI.face.key), rI)
        }(II, JI.badge, iI)
      } else {
        if (JI.index < 0 || JI.index >= II.length) return null;
        const {
          index: rI
        } = JI;
        pI = "off" === iI ? II.filter(((II, JI) => JI !== rI)) : EI(II, rI, iI)
      }
      return pI.length === II.length && pI.every(((JI, iI) => JI === II[iI])) || pI.length > rI.e ? null : pI
    }
    const wI = 400,
      MI = 8,
      uI = 24,
      xI = 48,
      kI = .84,
      eI = 50,
      PI = "data-achievement-drop",
      DI = {
        phase: "idle"
      },
      LI = {
        type: "none"
      };

    function XI(II, JI) {
      return {
        state: II,
        effect: JI
      }
    }

    function HI(II) {
      return XI(DI, "dragging" === II.phase ? {
        type: "cancel"
      } : "pending" === II.phase ? {
        type: "release"
      } : LI)
    }

    function qI(II, JI, iI) {
      return Math.hypot(JI - II.startX, iI - II.startY) > MI
    }

    function hI(II) {
      return String(II)
    }
    var ZI = iI(12527);
    const KI = 600,
      yI = 150;

    function cI(II, JI) {
      var iI, pI, rI;
      return "off" === (rI = null === (iI = document.elementFromPoint(II, JI)) || void 0 === iI || null === (pI = iI.closest(`[${PI}]`)) || void 0 === pI ? void 0 : pI.getAttribute(PI)) || "row" === rI ? rI : null !== rI && void 0 !== rI && /^\d+$/.test(rI) ? Number(rI) : null
    }

    function nI(II) {
      const JI = new AbortController;
      window.addEventListener("click", (iI => {
        iI.target instanceof Node && II.contains(iI.target) && (iI.preventDefault(), iI.stopPropagation()), JI.abort()
      }), {
        capture: !0,
        signal: JI.signal
      }), setTimeout((() => {
        JI.abort()
      }), KI)
    }

    function CI(II, JI, iI, pI, rI, mI, EI) {
      let gI, MI = DI,
        PI = 0,
        hI = 0,
        KI = null,
        yI = {
          x: II.clientX,
          y: II.clientY
        },
        CI = !1,
        FI = !1;
      const NI = new AbortController,
        AI = II.target instanceof Node && II.target !== JI ? II.target : null;
      null === AI || void 0 === AI || AI.addEventListener("touchmove", rI, {
        passive: !1,
        signal: NI.signal
      });
      const VI = () => {
          if (null === KI) return null;
          const II = (JI = yI.x, iI = yI.y, pI = KI.height, {
            x: JI,
            y: iI - uI - pI / 2
          });
          var JI, iI, pI;
          KI.moveTo(II.x, II.y);
          const rI = cI(II.x, II.y);
          return FI = "number" === typeof rI || "row" === rI, "row" === rI ? null : rI
        },
        bI = (II, JI) => {
          yI = {
            x: II,
            y: JI
          }, mI().over(iI, VI())
        },
        WI = II => {
          const JI = II - hI;
          if (hI = II, PI = requestAnimationFrame(WI), null === pI || !CI || FI) return;
          const iI = pI.getBoundingClientRect(),
            rI = pI.scrollTop;
          pI.scrollTop += function(II, JI, iI, pI) {
            const rI = Math.min(xI, (iI - JI) / 3);
            if (rI <= 0) return 0;
            const mI = II < JI + rI ? -(JI + rI - II) : II > iI - rI ? II - (iI - rI) : 0;
            if (0 === mI) return 0;
            const EI = Math.ceil(kI * Math.min(pI, eI) * Math.min(1, Math.abs(mI) / rI));
            return Math.sign(mI) * EI
          }(yI.y, iI.top, iI.bottom, JI), pI.scrollTop !== rI && bI(yI.x, yI.y)
        },
        GI = II => {
          var iI;
          clearTimeout(gI), cancelAnimationFrame(PI), NI.abort(), null === (iI = KI) || void 0 === iI || iI.remove(), KI = null, II && nI(JI), EI()
        },
        jI = II => {
          switch (II.type) {
            case "none":
              return;
            case "wait":
              return void(gI = setTimeout((() => {
                oI({
                  type: "hold"
                })
              }), wI));
            case "release":
              return void GI(!1);
            case "pickUp":
              return ZI.e.play("badgePickedUp"), KI = function(II) {
                var JI, iI;
                const pI = null !== (JI = II.querySelector(".AchievementIcon")) && void 0 !== JI ? JI : II,
                  rI = document.createElement("div");
                rI.className = "AchievementShowcaseTouchDragBadge", rI.style.fontSize = getComputedStyle(II).fontSize, rI.append(pI.cloneNode(!0)), (null !== (iI = II.closest(".AchievementCabinetView")) && void 0 !== iI ? iI : document.body).append(rI);
                const mI = rI.getBoundingClientRect();
                return {
                  height: mI.height,
                  moveTo: (II, JI) => {
                    rI.style.transform = `translate(${II-mI.left-mI.width/2}px, ${JI-mI.top-mI.height/2}px)`
                  },
                  remove: () => {
                    rI.remove()
                  }
                }
              }(JI), mI().pickUp(iI), bI(II.x, II.y), void(PI = requestAnimationFrame((II => {
                hI = II, WI(II)
              })));
            case "drag":
              return CI = II.moved, void bI(II.x, II.y);
            case "drop": {
              yI = {
                x: II.x,
                y: II.y
              };
              const JI = VI();
              return GI(!0), void mI().drop(iI, JI)
            }
            case "cancel":
              return GI(!0), void mI().cancel();
            case "tap":
              return GI(!1), mI().cancel(), JI.click(), void nI(JI)
          }
        },
        oI = II => {
          const JI = function(II, JI) {
            switch (JI.type) {
              case "press": {
                if ("idle" !== II.phase) return XI(II, LI);
                const {
                  pointerId: iI,
                  x: pI,
                  y: rI
                } = JI;
                return XI({
                  phase: "pending",
                  pointerId: iI,
                  startX: pI,
                  startY: rI,
                  x: pI,
                  y: rI
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === II.phase || JI.pointerId === II.pointerId ? XI(II, LI) : HI(II);
              case "move": {
                if ("idle" === II.phase || JI.pointerId !== II.pointerId) return XI(II, LI);
                const {
                  x: iI,
                  y: pI
                } = JI;
                if ("pending" === II.phase) return qI(II, iI, pI) ? HI(II) : XI({
                  ...II,
                  x: iI,
                  y: pI
                }, LI);
                const rI = II.moved || qI(II, iI, pI);
                return XI({
                  ...II,
                  moved: rI
                }, {
                  type: "drag",
                  x: iI,
                  y: pI,
                  moved: rI
                })
              }
              case "hold":
                return "pending" !== II.phase ? XI(II, LI) : XI({
                  phase: "dragging",
                  pointerId: II.pointerId,
                  startX: II.startX,
                  startY: II.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: II.x,
                  y: II.y
                });
              case "up":
                return "idle" === II.phase || JI.pointerId !== II.pointerId ? XI(II, LI) : "pending" === II.phase ? XI(DI, {
                  type: "release"
                }) : XI(DI, II.moved || qI(II, JI.x, JI.y) ? {
                  type: "drop",
                  x: JI.x,
                  y: JI.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === II.phase || void 0 !== JI.pointerId && JI.pointerId !== II.pointerId ? XI(II, LI) : HI(II)
            }
          }(MI, II);
          MI = JI.state, jI(JI.effect)
        },
        {
          signal: fI
        } = NI;
      return window.addEventListener("pointerdown", (II => {
        oI({
          type: "pointerDown",
          pointerId: II.pointerId
        })
      }), {
        capture: !0,
        signal: fI
      }), window.addEventListener("pointermove", (II => {
        oI({
          type: "move",
          pointerId: II.pointerId,
          x: II.clientX,
          y: II.clientY
        })
      }), {
        signal: fI
      }), window.addEventListener("pointerup", (II => {
        oI({
          type: "up",
          pointerId: II.pointerId,
          x: II.clientX,
          y: II.clientY
        })
      }), {
        signal: fI
      }), window.addEventListener("pointercancel", (II => {
        oI({
          type: "cancel",
          pointerId: II.pointerId
        })
      }), {
        signal: fI
      }), window.addEventListener("contextmenu", (II => {
        II.preventDefault()
      }), {
        capture: !0,
        signal: fI
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && oI({
          type: "cancel"
        })
      }), {
        signal: fI
      }), window.addEventListener("blur", (() => {
        oI({
          type: "cancel"
        })
      }), {
        signal: fI
      }), oI({
        type: "press",
        pointerId: II.pointerId,
        x: II.clientX,
        y: II.clientY
      }), {
        dispatch: oI,
        dragging: () => "dragging" === MI.phase
      }
    }

    function FI(II, JI, iI) {
      const [rI, mI] = (0, pI.useState)(null), [EI, wI] = (0, pI.useState)(null), [MI, uI] = (0, pI.useState)((() => window.matchMedia("(pointer: fine)").matches)), xI = (0, pI.useRef)(void 0), kI = (0, pI.useCallback)((() => {
        clearTimeout(xI.current), mI(null), wI(null)
      }), []), eI = function(II, JI) {
        const iI = (0, pI.useRef)(JI);
        iI.current = JI;
        const rI = (0, pI.useRef)(null),
          mI = (0, pI.useCallback)((() => {
            var II;
            null === (II = rI.current) || void 0 === II || II.dispatch({
              type: "cancel"
            })
          }), []);
        (0, pI.useEffect)((() => mI), [mI]);
        const EI = (0, pI.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, pI.useEffect)((() => {
          const JI = II.current;
          if (null === JI) return;
          const iI = new AbortController,
            {
              signal: pI
            } = iI;
          return JI.addEventListener("scroll", (() => {
            EI.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: pI
          }), JI.addEventListener("pointercancel", (() => {
            EI.current.swiped = !0
          }), {
            signal: pI
          }), window.addEventListener("pointerup", (() => {
            EI.current.swiped = !1
          }), {
            signal: pI
          }), () => {
            iI.abort()
          }
        }), [II]);
        const gI = (0, pI.useCallback)((II => {
            var JI;
            null !== (JI = rI.current) && void 0 !== JI && JI.dragging() && II.cancelable && II.preventDefault()
          }), []),
          wI = (0, pI.useCallback)((II => {
            null === II || void 0 === II || II.addEventListener("touchmove", gI, {
              passive: !1
            })
          }), [gI]);
        return {
          press: (0, pI.useCallback)(((JI, pI, mI) => {
            if (!JI.isPrimary || null !== rI.current) return;
            if (EI.current.swiped && performance.now() - EI.current.lastScrollAt < yI) return;
            const wI = CI(JI, pI, mI, II.current, gI, (() => iI.current), (() => {
              rI.current === wI && (rI.current = null)
            }));
            rI.current = wI
          }), [II, gI]),
          cancel: mI,
          scrollBlocker: wI
        }
      }(iI, {
        pickUp: mI,
        over: (JI, iI) => {
          wI(null !== iI && null !== gI(II, JI, iI) ? iI : null)
        },
        drop: (iI, pI) => {
          const rI = null === pI ? null : gI(II, iI, pI);
          kI(), null !== rI && (null === JI || void 0 === JI || JI(rI))
        },
        cancel: kI
      }), DI = II.join("\n"), {
        cancel: LI
      } = eI;
      (0, pI.useEffect)((() => {
        LI(), clearTimeout(xI.current), mI(null), wI(null)
      }), [DI, LI]);
      const XI = JI => null === rI ? null : gI(II, rI, JI),
        HI = II => ({
          [PI]: hI(II),
          onDragOver: JI => {
            JI.currentTarget.contains(JI.target) && (JI.stopPropagation(), null !== XI(II) ? (JI.preventDefault(), JI.dataTransfer.dropEffect = "move", wI(II)) : wI(null))
          },
          onDragLeave: JI => {
            (function(II) {
              const {
                relatedTarget: JI,
                currentTarget: iI,
                clientX: pI,
                clientY: rI
              } = II;
              if (JI instanceof Node) return !iI.contains(JI);
              const mI = iI.getBoundingClientRect();
              return pI < mI.left || pI >= mI.right || rI < mI.top || rI >= mI.bottom
            })(JI) && wI((JI => JI === II ? null : JI))
          },
          onDrop: iI => {
            iI.preventDefault(), iI.stopPropagation();
            const pI = XI(II);
            kI(), null !== pI && (null === JI || void 0 === JI || JI(pI))
          }
        }),
        {
          press: qI,
          scrollBlocker: ZI
        } = eI,
        KI = (0, pI.useCallback)((II => ({
          ref: ZI,
          draggable: MI,
          onPointerDown: JI => {
            uI("mouse" === JI.pointerType), "mouse" !== JI.pointerType && qI(JI.nativeEvent, JI.currentTarget, II)
          },
          onDragStart: JI => {
            ! function(II) {
              II.dataTransfer.effectAllowed = "move", II.dataTransfer.setData("text/plain", "")
            }(JI), clearTimeout(xI.current), xI.current = setTimeout((() => {
              mI(II)
            }))
          },
          onDragEnd: kI
        })), [ZI, MI, qI, kI]),
        cI = (0, pI.useMemo)((() => {
          const II = new WeakMap;
          return JI => {
            let iI = II.get(JI);
            return void 0 === iI && (iI = KI({
              from: "shelf",
              badge: JI
            }), II.set(JI, iI)), iI
          }
        }), [KI]);
      return {
        shelfBadge: II => null !== JI && null !== II.face.unlockedAt ? cI(II) : void 0,
        slot: (II, iI) => ({
          props: null === JI ? {} : {
            ...iI ? KI({
              from: "showcase",
              index: II
            }) : {},
            ...HI(II)
          },
          dragged: "showcase" === (null === rI || void 0 === rI ? void 0 : rI.from) && rI.index === II,
          target: null !== XI(II),
          over: EI === II
        }),
        row: () => null === JI ? {} : {
          [PI]: hI("row"),
          onDragOver: II => {
            II.stopPropagation(), wI(null)
          },
          onDrop: II => {
            II.stopPropagation()
          }
        },
        off: () => null === JI ? {} : HI("off")
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);