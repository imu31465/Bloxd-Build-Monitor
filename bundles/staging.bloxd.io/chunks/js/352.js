export const id = 352;
export const ids = [352];
export const modules = {
  44632: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD,
      e: () => zD,
      f: () => pD
    });
    var kD = FD(66),
      sD = FD(1447),
      UD = FD(1862),
      xD = FD(44616),
      dD = FD(41669),
      uD = FD(1349);

    function pD(DD) {
      const [JD, FD] = (0, kD.useState)(null), [sD, UD] = (0, kD.useState)(null);
      return {
        claiming: JD === DD,
        failed: sD === DD,
        send: JD => {
          FD(DD), UD(null), JD().catch((JD => {
            console.warn("Couldn't claim achievements", JD), UD(DD)
          })).finally((() => {
            FD((JD => JD === DD ? null : JD))
          }))
        }
      }
    }

    function zD(DD) {
      let {
        badge: JD,
        claims: FD,
        className: kD,
        failedClassName: zD
      } = DD;
      const {
        t: jD,
        selectedLanguage: tD
      } = (0, sD.I)(), eD = pD(JD.key), yD = (0, xD.l)(JD);
      return yD ? yD.here ? (0, uD.jsxs)(uD.Fragment, {
        children: [(0, uD.jsx)(UD.q, {
          className: kD,
          disabled: eD.claiming,
          onClick: () => {
            eD.send((() => FD.claim(yD.keys)))
          },
          children: [jD("achievements:claim"), ...(0, dD.M)(jD, tD.code, yD.xp, yD.rewards)].join(" \xb7 ")
        }), eD.failed && (0, uD.jsx)("span", {
          className: zD,
          children: jD("achievements:claimFailed")
        })]
      }) : (0, uD.jsx)(UD.q, {
        className: kD,
        disabled: !0,
        children: jD("achievements:claimIn", {
          game: (0, dD.u)(jD, JD.face.scope)
        })
      }) : null
    }

    function jD(DD) {
      let {
        snapshot: JD,
        claims: FD,
        className: kD,
        failedClassName: xD
      } = DD;
      const {
        t: dD,
        selectedLanguage: zD
      } = (0, sD.I)(), jD = pD("all"), tD = JD.claimable.length;
      return 0 === tD ? null : (0, uD.jsxs)(uD.Fragment, {
        children: [(0, uD.jsx)(UD.q, {
          className: kD,
          disabled: jD.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(tD)
          },
          onClick: () => {
            jD.send(FD.claimAll)
          },
          children: dD("achievements:claimAll", {
            count: tD.toLocaleString(zD.code)
          })
        }), jD.failed && (0, uD.jsx)("span", {
          className: xD,
          children: dD("achievements:claimFailed")
        })]
      })
    }
  },
  44670: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      f: () => eD
    });
    FD(44679);
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1447),
      dD = FD(1530),
      uD = FD(12636),
      pD = FD(44657),
      zD = FD(41669),
      jD = FD(44685),
      tD = FD(1349);

    function eD() {
      const {
        t: DD
      } = (0, xD.I)();
      return (0, tD.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: DD("achievements:unverifiedHint"),
        children: DD("achievements:unverified")
      })
    }

    function yD(DD) {
      let {
        snapshot: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, xD.I)(), sD = kD.code, dD = (0, jD.e)(JD);
      return (0, tD.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, tD.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === dD.length ? FD("achievements:creatorGamesEmpty") : FD("achievements:creatorGamesNotice")
        }), dD.map((DD => (0, tD.jsxs)("section", {
          className: UD()("AchievementCreatorGame", {
            Current: DD.current
          }),
          children: [(0, tD.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, tD.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: DD.name
            }), (0, tD.jsx)(eD, {}), (0, tD.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === DD.total ? FD("achievements:creatorUnlockedCount", {
                count: DD.unlocked.toLocaleString(sD)
              }) : FD("achievements:unlockedCount", {
                unlocked: DD.unlocked.toLocaleString(sD),
                total: DD.total.toLocaleString(sD)
              })
            })]
          }), DD.achievements.map((DD => (0, tD.jsx)(rD, {
            view: DD
          }, DD.key)))]
        }, DD.scope)))]
      })
    }
    const hD = (0, kD.memo)((function(DD) {
      let {
        snapshot: JD
      } = DD;
      const {
        t: FD
      } = (0, xD.I)();
      return 0 === (0, jD.e)(JD).length ? null : (0, tD.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, tD.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: FD("achievements:creatorGames")
        }), (0, tD.jsx)(yD, {
          snapshot: JD
        })]
      })
    }));

    function rD(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, xD.I)(), sD = null === JD.unlockedAt;
      return (0, tD.jsxs)(dD.e, {
        level: 2,
        surface: sD ? "panel" : "card",
        className: UD()("AchievementRow", {
          Locked: sD
        }),
        children: [(0, tD.jsx)(uD.d, {
          className: "AchievementRowIcon",
          scope: JD.scope,
          id: JD.id,
          locked: sD
        }), (0, tD.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, tD.jsx)("span", {
            className: "AchievementRowTitle",
            children: JD.title
          }), (0, tD.jsx)("span", {
            className: "AchievementRowDescription",
            children: JD.description
          }), (0, tD.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [JD.progress && (0, tD.jsx)(pD.c, {
              value: JD.progress.value,
              target: JD.progress.target
            }), null !== JD.unlockedAt && (0, tD.jsx)("span", {
              children: FD("achievements:unlockedOn", {
                date: (0, zD.c)(kD.code, JD.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44637: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => BD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(702),
      dD = FD(1447),
      uD = FD(1788),
      pD = FD(132);
    const zD = 5;

    function jD(DD, JD) {
      return null !== JD && DD.achName.toLowerCase() === JD.toLowerCase()
    }
    var tD = FD(5348),
      eD = FD(4731),
      yD = FD(1385),
      hD = FD(2114),
      rD = FD(44640),
      GD = FD(1349);

    function BD(DD) {
      let {
        friends: JD,
        achievementKey: FD,
        companion: kD
      } = DD;
      const {
        t: xD,
        selectedLanguage: tD
      } = (0, dD.I)(), {
        userContext: eD
      } = (0, yD.b)(), [BD, fD] = (0, UD.useState)(null), [nD, qD] = (0, UD.useState)(null), ID = (0, UD.useRef)(!0);
      (0, UD.useEffect)((() => (ID.current = !0, () => {
        ID.current = !1
      })), []);
      const cD = function(DD, JD, FD) {
        const kD = (0, pD.b)(DD.achHeld, JD);
        if (!kD) return null;
        const sD = kD.achNamed.map((JD => DD.achFriends[JD]));
        null !== kD.achWith && (sD.push(DD.achFriends[kD.achWith]), sD.sort(((DD, JD) => DD.achName.localeCompare(JD.achName))));
        const UD = DD => jD(DD, FD),
          xD = sD.some(UD),
          dD = xD ? kD.achCount - 1 : kD.achCount;
        return 0 === dD ? null : {
          count: dD,
          named: sD.filter((DD => !UD(DD))).slice(0, zD),
          others: xD
        }
      }(JD, FD, kD);
      if (!cD) return null;
      const CD = (null === BD || void 0 === BD ? void 0 : BD.key) === FD ? function(DD, JD) {
          return DD.filter((DD => !jD(DD, JD)))
        }(BD.friends, kD) : null,
        ZD = CD && CD.length > 0 ? CD : null,
        VD = null !== ZD && void 0 !== ZD ? ZD : cD.named,
        bD = ZD ? 0 : cD.count - cD.named.length,
        TD = ZD ? ZD.length : cD.count;
      return (0, GD.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, GD.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, GD.jsx)(uD.e, {
            name: "user-group"
          }), LD(xD, TD.toLocaleString(tD.code), 1 === TD, cD.others)]
        }), VD.length > 0 && (0, GD.jsxs)("span", {
          className: sD()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== ZD
          }),
          children: [VD.map((DD => (0, GD.jsx)(SD, {
            friend: DD
          }, DD.achName))), bD > 0 && (0, GD.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: nD === FD,
            onClick: () => {
              if (nD === FD) return;
              const DD = FD;
              qD(DD), (0, rD.d)(eD, DD).then((JD => {
                ID.current && JD && JD.length > 0 && fD({
                  key: DD,
                  friends: JD
                })
              })).catch((DD => {
                console.error("Failed to load an achievement's friends", DD), ID.current && hD.h.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                ID.current && qD((JD => JD === DD ? null : JD))
              }))
            },
            children: xD("achievements:friendsMore", {
              count: bD.toLocaleString(tD.code)
            })
          })]
        })]
      })
    }

    function LD(DD, JD, FD, kD) {
      return kD ? FD ? DD("achievements:otherFriendsHaveOne") : DD("achievements:otherFriendsHaveMany", {
        count: JD
      }) : FD ? DD("achievements:friendsHaveOne") : DD("achievements:friendsHaveMany", {
        count: JD
      })
    }

    function SD(DD) {
      let {
        friend: JD
      } = DD;
      const FD = (0, UD.useRef)(null);
      return (0, UD.useEffect)((() => () => {
        eD.c.release(FD)
      }), []), (0, GD.jsx)("button", {
        ref: FD,
        type: "button",
        className: "AchievementFriendName",
        [eD.f]: !0,
        onClick: () => {
          const DD = (0, tD.c)(JD.achName);
          eD.c.toggle(FD, {
            playerSocialPreview: null !== DD && void 0 !== DD ? DD : fD(JD),
            isFriend: !0,
            showLocation: void 0 !== DD,
            anchor: FD.current
          })
        },
        children: JD.achName
      })
    }

    function fD(DD) {
      return {
        isError: !1,
        name: DD.achName,
        urlId: DD.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: xD.e,
        location: {
          status: "offline"
        }
      }
    }
  },
  44692: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(41696),
      xD = FD(1447),
      dD = FD(1788),
      uD = FD(41669),
      pD = FD(1349);

    function zD(DD) {
      let {
        level: JD,
        totalXp: FD,
        wide: kD = !1
      } = DD;
      const {
        t: zD,
        selectedLanguage: jD
      } = (0, xD.I)();
      if (!UD.c) return null;
      const tD = jD.code,
        eD = (0, uD.W)(zD, tD, JD);
      let yD;
      return kD ? yD = eD : void 0 !== FD && (yD = zD("achievements:xp", {
        xp: FD.toLocaleString(tD)
      })), (0, pD.jsxs)("div", {
        className: sD()("AchievementLevelChip", {
          Wide: kD
        }),
        title: eD,
        children: [(0, pD.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, UD.f)(JD.level)
          },
          children: [(0, pD.jsx)(dD.e, {
            name: "trophy"
          }), zD("achievements:accountLevel", {
            level: JD.level.toLocaleString(tD)
          })]
        }), (kD || void 0 !== yD) && (0, pD.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [kD && (0, pD.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, pD.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * JD.xpIntoLevel / JD.xpForNextLevel + "%"
              }
            })
          }), void 0 !== yD && (0, pD.jsx)("span", {
            className: "AchievementLevelChipText",
            children: yD
          })]
        })]
      })
    }
  },
  44710: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD
    });
    const kD = 64;
    var sD = FD(1927),
      UD = FD(1393),
      xD = FD(5147),
      dD = FD(41681);
    async function uD(DD) {
      const JD = await UD.userContextManager.getCurrentUserContext(),
        FD = [];
      try {
        for (let UD = 0; UD < DD.length; UD += kD) {
          const dD = {
              achKeys: DD.slice(UD, UD + kD)
            },
            uD = await sD.b.makeSocialApiRequest("/social/claim-achievements", JD, dD, {
              retries: 0
            });
          if (FD.push(...uD.achClaimed), uD.achPass) {
            const {
              achPassSeasonId: DD,
              achPassXp: FD,
              achPassGainedXp: kD
            } = uD.achPass;
            xD.b.noteClaimedXp(JD, DD, FD, kD)
          }
        }
      } finally {
        (0, dD.h)()
      }
      return FD
    }
  },
  44652: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => jD,
      f: () => zD
    });
    var kD = FD(66),
      sD = FD(1927),
      UD = FD(1393),
      xD = FD(41681);
    let dD = 0;
    const uD = new Set;

    function pD(DD) {
      dD = DD;
      for (const JD of uD) JD()
    }

    function zD() {
      const [DD, JD] = (0, kD.useState)(dD > 0);
      return (0, kD.useEffect)((() => {
        const DD = () => {
          JD(dD > 0)
        };
        return DD(), uD.add(DD), () => {
          uD.delete(DD)
        }
      }), []), DD
    }
    async function jD(DD) {
      pD(dD + 1);
      try {
        const JD = {
            achKeys: [...DD]
          },
          FD = await sD.b.makeSocialApiRequest("/social/set-achievement-showcase", await UD.userContextManager.getCurrentUserContext(), JD, {
            retries: 0
          });
        return (0, xD.h)(), FD.achShowcase
      } finally {
        pD(dD - 1)
      }
    }
  },
  44685: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      e: () => UD
    });
    var kD = FD(4316);

    function sD(DD, JD) {
      let FD = 0;
      for (const UD in DD.unlocks) {
        var sD;
        (null === (sD = (0, kD.j)(UD)) || void 0 === sD ? void 0 : sD.scope) === JD && FD++
      }
      return FD
    }

    function UD(DD) {
      const {
        creatorSet: JD
      } = DD, FD = [];
      if (JD) {
        const {
          scope: UD,
          name: xD
        } = JD.game, dD = JD.achievements.map((JD => {
          const FD = (0, kD.f)(UD, JD.id),
            sD = Object.hasOwn(DD.unlocks, FD) ? DD.unlocks[FD] : null,
            xD = Object.hasOwn(DD.counters, FD) ? DD.counters[FD] : 0;
          return {
            key: FD,
            scope: UD,
            id: JD.id,
            title: JD.title,
            description: JD.description,
            unlockedAt: sD,
            progress: null === sD && void 0 !== JD.target ? {
              value: Math.min(xD, JD.target),
              target: JD.target
            } : null
          }
        }));
        FD.push({
          scope: UD,
          name: xD,
          current: !0,
          unlocked: sD(DD, UD),
          total: dD.length,
          achievements: [...dD.filter((DD => null !== DD.unlockedAt)), ...dD.filter((DD => null === DD.unlockedAt))]
        })
      }
      for (const kD of DD.creatorGames) kD.scope !== (null === JD || void 0 === JD ? void 0 : JD.game.scope) && FD.push({
        scope: kD.scope,
        name: kD.name,
        current: !1,
        unlocked: sD(DD, kD.scope),
        total: null,
        achievements: []
      });
      return FD
    }

    function xD(DD, JD) {
      const FD = (0, kD.j)(JD);
      if (!FD || !(0, kD.g)(FD.scope)) return null;
      const [sD] = UD(DD), xD = null !== sD && void 0 !== sD && sD.current && sD.scope === FD.scope ? sD.achievements.find((DD => DD.key === JD)) : void 0;
      return xD ? {
        ...xD,
        gameName: sD.name
      } : null
    }
  },
  44640: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      h: () => uD
    });
    var kD = FD(66),
      sD = FD(1927),
      UD = FD(1385);
    const xD = 6e4;
    let dD = null;

    function uD() {
      const {
        userContext: DD,
        isUserContextUpdating: JD
      } = (0, UD.b)(), [FD, uD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        if (JD) return;
        let FD = !0;
        return uD(null),
          function(DD, JD) {
            var FD;
            if ((null === (FD = dD) || void 0 === FD ? void 0 : FD.userContext) === DD && JD - dD.requestedAtMs < xD) return dD.response;
            const kD = sD.b.makeSocialApiRequest("/social/get-friends-achievements", DD, {}),
              UD = {
                userContext: DD,
                response: kD,
                requestedAtMs: JD
              };
            return dD = UD, kD.catch((() => {
              dD === UD && (dD = null)
            })), kD
          }(DD, Date.now()).then((DD => {
            FD && null !== DD.achHeld && uD(DD)
          })).catch((DD => {
            console.error("Failed to load friends' achievements", DD)
          })), () => {
            FD = !1
          }
      }), [JD, DD]), FD
    }
    let pD = null;

    function zD(DD, JD) {
      if (pD) return pD(JD);
      const FD = {
        achKey: JD
      };
      return sD.b.makeSocialApiRequest("/social/get-achievement-friends", DD, FD).then((DD => DD.achFriends))
    }
  },
  44701: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => pD,
      i: () => zD,
      l: () => jD
    });
    var kD = FD(66),
      sD = FD(12639),
      UD = FD(44573),
      xD = FD(44710),
      dD = FD(44652),
      uD = FD(44625);
    const pD = {
        saveShowcase: dD.e,
        claim: xD.c
      },
      zD = {
        achAll: !0
      };

    function jD(DD, JD) {
      const [FD, xD] = (0, kD.useState)(null), dD = (0, kD.useRef)(DD);
      (0, kD.useEffect)((() => {
        dD.current = DD
      }), [DD]);
      const pD = (0, kD.useMemo)((() => {
        var JD;
        if (null === DD || void 0 === DD || !DD.achView || !DD.achAll) return null;
        const kD = (null === FD || void 0 === FD ? void 0 : FD.over) === DD ? FD : null,
          xD = null === (JD = DD.achOwnClaimable) || void 0 === JD ? void 0 : JD.filter((DD => !(null !== kD && void 0 !== kD && kD.claimed.includes(DD))));
        let dD;
        if (xD && DD.achOwnAll) dD = function(DD, JD, FD) {
          var kD;
          const sD = {
            ...JD.achClaims
          };
          for (const UD of Object.keys(JD.achUnlocks)) Object.hasOwn(sD, UD) || FD.includes(UD) || (sD[UD] = 0);
          return (0, UD.c)({
            hasRecord: (null !== (kD = DD.achView.achXp) && void 0 !== kD ? kD : 0) > 0 || Object.keys(JD.achUnlocks).length > 0,
            releasedScopes: DD.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: JD.achUnlocks,
            claims: sD,
            counters: JD.achCounters,
            showcase: DD.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(DD, DD.achOwnAll, xD);
        else {
          const JD = (0, uD.d)(DD.achView, DD.achAll, DD.achReleasedScopes);
          dD = xD ? function(DD, JD) {
            const FD = {
              ...DD.claims
            };
            for (const sD of JD) delete FD[sD];
            const kD = JD.filter((DD => sD.f.isClaimableIn(DD, [])));
            return {
              ...DD,
              hasRecord: DD.xp > 0 || Object.keys(DD.unlocks).length > 0,
              claims: FD,
              unclaimed: JD,
              claimable: kD
            }
          }(JD, xD) : JD
        }
        return null !== kD && void 0 !== kD && kD.showcase ? {
          ...dD,
          showcase: kD.showcase
        } : dD
      }), [DD, FD]);
      if (!JD) return {
        snapshot: pD,
        saveShowcase: null,
        claims: null
      };
      const zD = DD => {
          const JD = dD.current;
          JD && xD((FD => DD((null === FD || void 0 === FD ? void 0 : FD.over) === JD ? FD : {
            over: JD,
            showcase: null,
            claimed: []
          })))
        },
        jD = async DD => {
          if (DD.length > 0) {
            const FD = await JD.claim(DD);
            zD((DD => ({
              ...DD,
              claimed: [...DD.claimed, ...FD]
            })))
          }
        };
      return {
        snapshot: pD,
        saveShowcase: async DD => {
          const FD = await JD.saveShowcase(DD);
          zD((DD => ({
            ...DD,
            showcase: FD
          })))
        },
        claims: {
          claim: jD,
          claimAll: () => {
            var DD;
            return jD(null !== (DD = null === pD || void 0 === pD ? void 0 : pD.claimable) && void 0 !== DD ? DD : [])
          }
        }
      }
    }
  },
  44688: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => ZD
    });
    var kD = FD(66),
      sD = FD(41676),
      UD = FD(44616);

    function xD(DD, JD, FD) {
      const kD = [...DD];
      return FD < kD.length ? [kD[JD], kD[FD]] = [kD[FD], kD[JD]] : kD.push(...kD.splice(JD, 1)), kD
    }

    function dD(DD, JD, FD) {
      let kD;
      if ("shelf" === JD.from) {
        if (null === JD.badge.face.unlockedAt || "off" === FD) return null;
        kD = function(DD, JD, FD) {
          const kD = DD.findIndex((DD => (0, UD.c)(JD, DD))),
            sD = [...DD];
          return -1 !== kD ? (sD[kD] = JD.face.key, xD(sD, kD, FD)) : (FD < sD.length ? sD[FD] = JD.face.key : sD.push(JD.face.key), sD)
        }(DD, JD.badge, FD)
      } else {
        if (JD.index < 0 || JD.index >= DD.length) return null;
        const {
          index: sD
        } = JD;
        kD = "off" === FD ? DD.filter(((DD, JD) => JD !== sD)) : xD(DD, sD, FD)
      }
      return kD.length === DD.length && kD.every(((JD, FD) => JD === DD[FD])) || kD.length > sD.h ? null : kD
    }
    const uD = 400,
      pD = 8,
      zD = 24,
      jD = 48,
      tD = .84,
      eD = 50,
      yD = "data-achievement-drop",
      hD = {
        phase: "idle"
      },
      rD = {
        type: "none"
      };

    function GD(DD, JD) {
      return {
        state: DD,
        effect: JD
      }
    }

    function BD(DD) {
      return GD(hD, "dragging" === DD.phase ? {
        type: "cancel"
      } : "pending" === DD.phase ? {
        type: "release"
      } : rD)
    }

    function LD(DD, JD, FD) {
      return Math.hypot(JD - DD.startX, FD - DD.startY) > pD
    }

    function SD(DD) {
      return String(DD)
    }
    var fD = FD(12164);
    const nD = 600,
      qD = 150;

    function ID(DD, JD) {
      var FD, kD, sD;
      return "off" === (sD = null === (FD = document.elementFromPoint(DD, JD)) || void 0 === FD || null === (kD = FD.closest(`[${yD}]`)) || void 0 === kD ? void 0 : kD.getAttribute(yD)) || "row" === sD ? sD : null !== sD && void 0 !== sD && /^\d+$/.test(sD) ? Number(sD) : null
    }

    function cD(DD) {
      const JD = new AbortController;
      window.addEventListener("click", (FD => {
        FD.target instanceof Node && DD.contains(FD.target) && (FD.preventDefault(), FD.stopPropagation()), JD.abort()
      }), {
        capture: !0,
        signal: JD.signal
      }), setTimeout((() => {
        JD.abort()
      }), nD)
    }

    function CD(DD, JD, FD, kD, sD, UD, xD) {
      let dD, pD = hD,
        yD = 0,
        SD = 0,
        nD = null,
        qD = {
          x: DD.clientX,
          y: DD.clientY
        },
        CD = !1,
        ZD = !1;
      const VD = new AbortController,
        bD = DD.target instanceof Node && DD.target !== JD ? DD.target : null;
      null === bD || void 0 === bD || bD.addEventListener("touchmove", sD, {
        passive: !1,
        signal: VD.signal
      });
      const TD = () => {
          if (null === nD) return null;
          const DD = (JD = qD.x, FD = qD.y, kD = nD.height, {
            x: JD,
            y: FD - zD - kD / 2
          });
          var JD, FD, kD;
          nD.moveTo(DD.x, DD.y);
          const sD = ID(DD.x, DD.y);
          return ZD = "number" === typeof sD || "row" === sD, "row" === sD ? null : sD
        },
        iD = (DD, JD) => {
          qD = {
            x: DD,
            y: JD
          }, UD().over(FD, TD())
        },
        mD = DD => {
          const JD = DD - SD;
          if (SD = DD, yD = requestAnimationFrame(mD), null === kD || !CD || ZD) return;
          const FD = kD.getBoundingClientRect(),
            sD = kD.scrollTop;
          kD.scrollTop += function(DD, JD, FD, kD) {
            const sD = Math.min(jD, (FD - JD) / 3);
            if (sD <= 0) return 0;
            const UD = DD < JD + sD ? -(JD + sD - DD) : DD > FD - sD ? DD - (FD - sD) : 0;
            if (0 === UD) return 0;
            const xD = Math.ceil(tD * Math.min(kD, eD) * Math.min(1, Math.abs(UD) / sD));
            return Math.sign(UD) * xD
          }(qD.y, FD.top, FD.bottom, JD), kD.scrollTop !== sD && iD(qD.x, qD.y)
        },
        KD = DD => {
          var FD;
          clearTimeout(dD), cancelAnimationFrame(yD), VD.abort(), null === (FD = nD) || void 0 === FD || FD.remove(), nD = null, DD && cD(JD), xD()
        },
        ED = DD => {
          switch (DD.type) {
            case "none":
              return;
            case "wait":
              return void(dD = setTimeout((() => {
                YD({
                  type: "hold"
                })
              }), uD));
            case "release":
              return void KD(!1);
            case "pickUp":
              return fD.f.play("badgePickedUp"), nD = function(DD) {
                var JD, FD;
                const kD = null !== (JD = DD.querySelector(".AchievementIcon")) && void 0 !== JD ? JD : DD,
                  sD = document.createElement("div");
                sD.className = "AchievementShowcaseTouchDragBadge", sD.style.fontSize = getComputedStyle(DD).fontSize, sD.append(kD.cloneNode(!0)), (null !== (FD = DD.closest(".AchievementCabinetView")) && void 0 !== FD ? FD : document.body).append(sD);
                const UD = sD.getBoundingClientRect();
                return {
                  height: UD.height,
                  moveTo: (DD, JD) => {
                    sD.style.transform = `translate(${DD-UD.left-UD.width/2}px, ${JD-UD.top-UD.height/2}px)`
                  },
                  remove: () => {
                    sD.remove()
                  }
                }
              }(JD), UD().pickUp(FD), iD(DD.x, DD.y), void(yD = requestAnimationFrame((DD => {
                SD = DD, mD(DD)
              })));
            case "drag":
              return CD = DD.moved, void iD(DD.x, DD.y);
            case "drop": {
              qD = {
                x: DD.x,
                y: DD.y
              };
              const JD = TD();
              return KD(!0), void UD().drop(FD, JD)
            }
            case "cancel":
              return KD(!0), void UD().cancel();
            case "tap":
              return KD(!1), UD().cancel(), JD.click(), void cD(JD)
          }
        },
        YD = DD => {
          const JD = function(DD, JD) {
            switch (JD.type) {
              case "press": {
                if ("idle" !== DD.phase) return GD(DD, rD);
                const {
                  pointerId: FD,
                  x: kD,
                  y: sD
                } = JD;
                return GD({
                  phase: "pending",
                  pointerId: FD,
                  startX: kD,
                  startY: sD,
                  x: kD,
                  y: sD
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === DD.phase || JD.pointerId === DD.pointerId ? GD(DD, rD) : BD(DD);
              case "move": {
                if ("idle" === DD.phase || JD.pointerId !== DD.pointerId) return GD(DD, rD);
                const {
                  x: FD,
                  y: kD
                } = JD;
                if ("pending" === DD.phase) return LD(DD, FD, kD) ? BD(DD) : GD({
                  ...DD,
                  x: FD,
                  y: kD
                }, rD);
                const sD = DD.moved || LD(DD, FD, kD);
                return GD({
                  ...DD,
                  moved: sD
                }, {
                  type: "drag",
                  x: FD,
                  y: kD,
                  moved: sD
                })
              }
              case "hold":
                return "pending" !== DD.phase ? GD(DD, rD) : GD({
                  phase: "dragging",
                  pointerId: DD.pointerId,
                  startX: DD.startX,
                  startY: DD.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: DD.x,
                  y: DD.y
                });
              case "up":
                return "idle" === DD.phase || JD.pointerId !== DD.pointerId ? GD(DD, rD) : "pending" === DD.phase ? GD(hD, {
                  type: "release"
                }) : GD(hD, DD.moved || LD(DD, JD.x, JD.y) ? {
                  type: "drop",
                  x: JD.x,
                  y: JD.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === DD.phase || void 0 !== JD.pointerId && JD.pointerId !== DD.pointerId ? GD(DD, rD) : BD(DD)
            }
          }(pD, DD);
          pD = JD.state, ED(JD.effect)
        },
        {
          signal: MD
        } = VD;
      return window.addEventListener("pointerdown", (DD => {
        YD({
          type: "pointerDown",
          pointerId: DD.pointerId
        })
      }), {
        capture: !0,
        signal: MD
      }), window.addEventListener("pointermove", (DD => {
        YD({
          type: "move",
          pointerId: DD.pointerId,
          x: DD.clientX,
          y: DD.clientY
        })
      }), {
        signal: MD
      }), window.addEventListener("pointerup", (DD => {
        YD({
          type: "up",
          pointerId: DD.pointerId,
          x: DD.clientX,
          y: DD.clientY
        })
      }), {
        signal: MD
      }), window.addEventListener("pointercancel", (DD => {
        YD({
          type: "cancel",
          pointerId: DD.pointerId
        })
      }), {
        signal: MD
      }), window.addEventListener("contextmenu", (DD => {
        DD.preventDefault()
      }), {
        capture: !0,
        signal: MD
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && YD({
          type: "cancel"
        })
      }), {
        signal: MD
      }), window.addEventListener("blur", (() => {
        YD({
          type: "cancel"
        })
      }), {
        signal: MD
      }), YD({
        type: "press",
        pointerId: DD.pointerId,
        x: DD.clientX,
        y: DD.clientY
      }), {
        dispatch: YD,
        dragging: () => "dragging" === pD.phase
      }
    }

    function ZD(DD, JD, FD) {
      const [sD, UD] = (0, kD.useState)(null), [xD, uD] = (0, kD.useState)(null), [pD, zD] = (0, kD.useState)((() => window.matchMedia("(pointer: fine)").matches)), jD = (0, kD.useRef)(void 0), tD = (0, kD.useCallback)((() => {
        clearTimeout(jD.current), UD(null), uD(null)
      }), []), eD = function(DD, JD) {
        const FD = (0, kD.useRef)(JD);
        FD.current = JD;
        const sD = (0, kD.useRef)(null),
          UD = (0, kD.useCallback)((() => {
            var DD;
            null === (DD = sD.current) || void 0 === DD || DD.dispatch({
              type: "cancel"
            })
          }), []);
        (0, kD.useEffect)((() => UD), [UD]);
        const xD = (0, kD.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, kD.useEffect)((() => {
          const JD = DD.current;
          if (null === JD) return;
          const FD = new AbortController,
            {
              signal: kD
            } = FD;
          return JD.addEventListener("scroll", (() => {
            xD.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: kD
          }), JD.addEventListener("pointercancel", (() => {
            xD.current.swiped = !0
          }), {
            signal: kD
          }), window.addEventListener("pointerup", (() => {
            xD.current.swiped = !1
          }), {
            signal: kD
          }), () => {
            FD.abort()
          }
        }), [DD]);
        const dD = (0, kD.useCallback)((DD => {
            var JD;
            null !== (JD = sD.current) && void 0 !== JD && JD.dragging() && DD.cancelable && DD.preventDefault()
          }), []),
          uD = (0, kD.useCallback)((DD => {
            null === DD || void 0 === DD || DD.addEventListener("touchmove", dD, {
              passive: !1
            })
          }), [dD]);
        return {
          press: (0, kD.useCallback)(((JD, kD, UD) => {
            if (!JD.isPrimary || null !== sD.current) return;
            if (xD.current.swiped && performance.now() - xD.current.lastScrollAt < qD) return;
            const uD = CD(JD, kD, UD, DD.current, dD, (() => FD.current), (() => {
              sD.current === uD && (sD.current = null)
            }));
            sD.current = uD
          }), [DD, dD]),
          cancel: UD,
          scrollBlocker: uD
        }
      }(FD, {
        pickUp: UD,
        over: (JD, FD) => {
          uD(null !== FD && null !== dD(DD, JD, FD) ? FD : null)
        },
        drop: (FD, kD) => {
          const sD = null === kD ? null : dD(DD, FD, kD);
          tD(), null !== sD && (null === JD || void 0 === JD || JD(sD))
        },
        cancel: tD
      }), hD = DD.join("\n"), {
        cancel: rD
      } = eD;
      (0, kD.useEffect)((() => {
        rD(), clearTimeout(jD.current), UD(null), uD(null)
      }), [hD, rD]);
      const GD = JD => null === sD ? null : dD(DD, sD, JD),
        BD = DD => ({
          [yD]: SD(DD),
          onDragOver: JD => {
            JD.currentTarget.contains(JD.target) && (JD.stopPropagation(), null !== GD(DD) ? (JD.preventDefault(), JD.dataTransfer.dropEffect = "move", uD(DD)) : uD(null))
          },
          onDragLeave: JD => {
            (function(DD) {
              const {
                relatedTarget: JD,
                currentTarget: FD,
                clientX: kD,
                clientY: sD
              } = DD;
              if (JD instanceof Node) return !FD.contains(JD);
              const UD = FD.getBoundingClientRect();
              return kD < UD.left || kD >= UD.right || sD < UD.top || sD >= UD.bottom
            })(JD) && uD((JD => JD === DD ? null : JD))
          },
          onDrop: FD => {
            FD.preventDefault(), FD.stopPropagation();
            const kD = GD(DD);
            tD(), null !== kD && (null === JD || void 0 === JD || JD(kD))
          }
        }),
        {
          press: LD,
          scrollBlocker: fD
        } = eD,
        nD = (0, kD.useCallback)((DD => ({
          ref: fD,
          draggable: pD,
          onPointerDown: JD => {
            zD("mouse" === JD.pointerType), "mouse" !== JD.pointerType && LD(JD.nativeEvent, JD.currentTarget, DD)
          },
          onDragStart: JD => {
            ! function(DD) {
              DD.dataTransfer.effectAllowed = "move", DD.dataTransfer.setData("text/plain", "")
            }(JD), clearTimeout(jD.current), jD.current = setTimeout((() => {
              UD(DD)
            }))
          },
          onDragEnd: tD
        })), [fD, pD, LD, tD]),
        ID = (0, kD.useMemo)((() => {
          const DD = new WeakMap;
          return JD => {
            let FD = DD.get(JD);
            return void 0 === FD && (FD = nD({
              from: "shelf",
              badge: JD
            }), DD.set(JD, FD)), FD
          }
        }), [nD]);
      return {
        shelfBadge: DD => null !== JD && null !== DD.face.unlockedAt ? ID(DD) : void 0,
        slot: (DD, FD) => ({
          props: null === JD ? {} : {
            ...FD ? nD({
              from: "showcase",
              index: DD
            }) : {},
            ...BD(DD)
          },
          dragged: "showcase" === (null === sD || void 0 === sD ? void 0 : sD.from) && sD.index === DD,
          target: null !== GD(DD),
          over: xD === DD
        }),
        row: () => null === JD ? {} : {
          [yD]: SD("row"),
          onDragOver: DD => {
            DD.stopPropagation(), uD(null)
          },
          onDrop: DD => {
            DD.stopPropagation()
          }
        },
        off: () => null === JD ? {} : BD("off")
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);