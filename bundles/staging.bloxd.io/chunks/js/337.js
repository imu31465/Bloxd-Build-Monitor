export const id = 337;
export const ids = [337];
export const modules = {
  43298: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => hO,
      h: () => QO,
      k: () => HO
    });
    var kO = EO(58),
      LO = EO(1358),
      zO = EO(1768),
      nO = EO(43289),
      dO = EO(40957),
      BO = EO(1265);

    function HO(OO) {
      const [yO, EO] = (0, kO.useState)(null), [LO, zO] = (0, kO.useState)(null);
      return {
        claiming: yO === OO,
        failed: LO === OO,
        send: yO => {
          EO(OO), zO(null), yO().catch((yO => {
            console.warn("Couldn't claim achievements", yO), zO(OO)
          })).finally((() => {
            EO((yO => yO === OO ? null : yO))
          }))
        }
      }
    }

    function QO(OO) {
      let {
        badge: yO,
        claims: EO,
        className: kO,
        failedClassName: QO
      } = OO;
      const {
        t: hO,
        selectedLanguage: VO
      } = (0, LO.B)(), tO = HO(yO.key), gO = (0, nO.h)(yO);
      return gO ? gO.here ? (0, BO.jsxs)(BO.Fragment, {
        children: [(0, BO.jsx)(zO.j, {
          className: kO,
          disabled: tO.claiming,
          onClick: () => {
            tO.send((() => EO.claim(gO.keys)))
          },
          children: [hO("achievements:claim"), ...(0, dO.O)(hO, VO.code, gO.xp, gO.rewards)].join(" \xb7 ")
        }), tO.failed && (0, BO.jsx)("span", {
          className: QO,
          children: hO("achievements:claimFailed")
        })]
      }) : (0, BO.jsx)(zO.j, {
        className: kO,
        disabled: !0,
        children: hO("achievements:claimIn", {
          game: (0, dO.x)(hO, yO.face.scope)
        })
      }) : null
    }

    function hO(OO) {
      let {
        snapshot: yO,
        claims: EO,
        className: kO,
        failedClassName: nO
      } = OO;
      const {
        t: dO,
        selectedLanguage: QO
      } = (0, LO.B)(), hO = HO("all"), VO = yO.claimable.length;
      return 0 === VO ? null : (0, BO.jsxs)(BO.Fragment, {
        children: [(0, BO.jsx)(zO.j, {
          className: kO,
          disabled: hO.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(VO)
          },
          onClick: () => {
            hO.send(EO.claimAll)
          },
          children: dO("achievements:claimAll", {
            count: VO.toLocaleString(QO.code)
          })
        }), hO.failed && (0, BO.jsx)("span", {
          className: nO,
          children: dO("achievements:claimFailed")
        })]
      })
    }
  },
  43341: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => wO,
      f: () => tO
    });
    EO(43346);
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1358),
      dO = EO(1431),
      BO = EO(40940),
      HO = EO(43330),
      QO = EO(40957),
      hO = EO(43355),
      VO = EO(1265);

    function tO() {
      const {
        t: OO
      } = (0, nO.B)();
      return (0, VO.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: OO("achievements:unverifiedHint"),
        children: OO("achievements:unverified")
      })
    }

    function gO(OO) {
      let {
        snapshot: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, nO.B)(), LO = kO.code, dO = (0, hO.f)(yO);
      return (0, VO.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, VO.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === dO.length ? EO("achievements:creatorGamesEmpty") : EO("achievements:creatorGamesNotice")
        }), dO.map((OO => (0, VO.jsxs)("section", {
          className: zO()("AchievementCreatorGame", {
            Current: OO.current
          }),
          children: [(0, VO.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, VO.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: OO.name
            }), (0, VO.jsx)(tO, {}), (0, VO.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === OO.total ? EO("achievements:creatorUnlockedCount", {
                count: OO.unlocked.toLocaleString(LO)
              }) : EO("achievements:unlockedCount", {
                unlocked: OO.unlocked.toLocaleString(LO),
                total: OO.total.toLocaleString(LO)
              })
            })]
          }), OO.achievements.map((OO => (0, VO.jsx)(bO, {
            view: OO
          }, OO.key)))]
        }, OO.scope)))]
      })
    }
    const wO = (0, kO.memo)((function(OO) {
      let {
        snapshot: yO
      } = OO;
      const {
        t: EO
      } = (0, nO.B)();
      return 0 === (0, hO.f)(yO).length ? null : (0, VO.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, VO.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: EO("achievements:creatorGames")
        }), (0, VO.jsx)(gO, {
          snapshot: yO
        })]
      })
    }));

    function bO(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, nO.B)(), LO = null === yO.unlockedAt;
      return (0, VO.jsxs)(dO.b, {
        level: 2,
        surface: LO ? "panel" : "card",
        className: zO()("AchievementRow", {
          Locked: LO
        }),
        children: [(0, VO.jsx)(BO.d, {
          className: "AchievementRowIcon",
          scope: yO.scope,
          id: yO.id,
          locked: LO
        }), (0, VO.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, VO.jsx)("span", {
            className: "AchievementRowTitle",
            children: yO.title
          }), (0, VO.jsx)("span", {
            className: "AchievementRowDescription",
            children: yO.description
          }), (0, VO.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [yO.progress && (0, VO.jsx)(HO.b, {
              value: yO.progress.value,
              target: yO.progress.target
            }), null !== yO.unlockedAt && (0, VO.jsx)("span", {
              children: EO("achievements:unlockedOn", {
                date: (0, QO.d)(kO.code, yO.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  43303: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => UO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(681),
      dO = EO(1358),
      BO = EO(1674),
      HO = EO(118);
    const QO = 5;

    function hO(OO, yO) {
      return null !== yO && OO.achName.toLowerCase() === yO.toLowerCase()
    }
    var VO = EO(5167),
      tO = EO(4631),
      gO = EO(1284),
      wO = EO(1986),
      bO = EO(43312),
      DO = EO(1265);

    function UO(OO) {
      let {
        friends: yO,
        achievementKey: EO,
        companion: kO
      } = OO;
      const {
        t: nO,
        selectedLanguage: VO
      } = (0, dO.B)(), {
        userContext: tO
      } = (0, gO.d)(), [UO, cO] = (0, zO.useState)(null), [FO, fO] = (0, zO.useState)(null), GO = (0, zO.useRef)(!0);
      (0, zO.useEffect)((() => (GO.current = !0, () => {
        GO.current = !1
      })), []);
      const ZO = function(OO, yO, EO) {
        const kO = (0, HO.e)(OO.achHeld, yO);
        if (!kO) return null;
        const LO = kO.achNamed.map((yO => OO.achFriends[yO]));
        null !== kO.achWith && (LO.push(OO.achFriends[kO.achWith]), LO.sort(((OO, yO) => OO.achName.localeCompare(yO.achName))));
        const zO = OO => hO(OO, EO),
          nO = LO.some(zO),
          dO = nO ? kO.achCount - 1 : kO.achCount;
        return 0 === dO ? null : {
          count: dO,
          named: LO.filter((OO => !zO(OO))).slice(0, QO),
          others: nO
        }
      }(yO, EO, kO);
      if (!ZO) return null;
      const vO = (null === UO || void 0 === UO ? void 0 : UO.key) === EO ? function(OO, yO) {
          return OO.filter((OO => !hO(OO, yO)))
        }(UO.friends, kO) : null,
        JO = vO && vO.length > 0 ? vO : null,
        pO = null !== JO && void 0 !== JO ? JO : ZO.named,
        mO = JO ? 0 : ZO.count - ZO.named.length,
        jO = JO ? JO.length : ZO.count;
      return (0, DO.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, DO.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, DO.jsx)(BO.c, {
            name: "user-group"
          }), RO(nO, jO.toLocaleString(VO.code), 1 === jO, ZO.others)]
        }), pO.length > 0 && (0, DO.jsxs)("span", {
          className: LO()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== JO
          }),
          children: [pO.map((OO => (0, DO.jsx)(KO, {
            friend: OO
          }, OO.achName))), mO > 0 && (0, DO.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: FO === EO,
            onClick: () => {
              if (FO === EO) return;
              const OO = EO;
              fO(OO), (0, bO.d)(tO, OO).then((yO => {
                GO.current && yO && yO.length > 0 && cO({
                  key: OO,
                  friends: yO
                })
              })).catch((OO => {
                console.error("Failed to load an achievement's friends", OO), GO.current && wO.k.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                GO.current && fO((yO => yO === OO ? null : yO))
              }))
            },
            children: nO("achievements:friendsMore", {
              count: mO.toLocaleString(VO.code)
            })
          })]
        })]
      })
    }

    function RO(OO, yO, EO, kO) {
      return kO ? EO ? OO("achievements:otherFriendsHaveOne") : OO("achievements:otherFriendsHaveMany", {
        count: yO
      }) : EO ? OO("achievements:friendsHaveOne") : OO("achievements:friendsHaveMany", {
        count: yO
      })
    }

    function KO(OO) {
      let {
        friend: yO
      } = OO;
      const EO = (0, zO.useRef)(null);
      return (0, zO.useEffect)((() => () => {
        tO.b.release(EO)
      }), []), (0, DO.jsx)("button", {
        ref: EO,
        type: "button",
        className: "AchievementFriendName",
        [tO.d]: !0,
        onClick: () => {
          const OO = (0, VO.c)(yO.achName);
          tO.b.toggle(EO, {
            playerSocialPreview: null !== OO && void 0 !== OO ? OO : cO(yO),
            isFriend: !0,
            showLocation: void 0 !== OO,
            anchor: EO.current
          })
        },
        children: yO.achName
      })
    }

    function cO(OO) {
      return {
        isError: !1,
        name: OO.achName,
        urlId: OO.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: nO.e,
        location: {
          status: "offline"
        }
      }
    }
  },
  43362: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(40977),
      nO = EO(1358),
      dO = EO(1674),
      BO = EO(40957),
      HO = EO(1265);

    function QO(OO) {
      let {
        level: yO,
        totalXp: EO,
        wide: kO = !1
      } = OO;
      const {
        t: QO,
        selectedLanguage: hO
      } = (0, nO.B)();
      if (!zO.b) return null;
      const VO = hO.code,
        tO = (0, BO.W)(QO, VO, yO);
      let gO;
      return kO ? gO = tO : void 0 !== EO && (gO = QO("achievements:xp", {
        xp: EO.toLocaleString(VO)
      })), (0, HO.jsxs)("div", {
        className: LO()("AchievementLevelChip", {
          Wide: kO
        }),
        title: tO,
        children: [(0, HO.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, zO.f)(yO.level)
          },
          children: [(0, HO.jsx)(dO.c, {
            name: "trophy"
          }), QO("achievements:accountLevel", {
            level: yO.level.toLocaleString(VO)
          })]
        }), (kO || void 0 !== gO) && (0, HO.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [kO && (0, HO.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, HO.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * yO.xpIntoLevel / yO.xpForNextLevel + "%"
              }
            })
          }), void 0 !== gO && (0, HO.jsx)("span", {
            className: "AchievementLevelChipText",
            children: gO
          })]
        })]
      })
    }
  },
  43371: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO
    });
    const kO = 64;
    var LO = EO(1812),
      zO = EO(1286),
      nO = EO(4978),
      dO = EO(40967);
    async function BO(OO) {
      const yO = await zO.userContextManager.getCurrentUserContext(),
        EO = [];
      try {
        for (let zO = 0; zO < OO.length; zO += kO) {
          const dO = {
              achKeys: OO.slice(zO, zO + kO)
            },
            BO = await LO.d.makeSocialApiRequest("/social/claim-achievements", yO, dO, {
              retries: 0
            });
          if (EO.push(...BO.achClaimed), BO.achPass) {
            const {
              achPassSeasonId: OO,
              achPassXp: EO,
              achPassGainedXp: kO
            } = BO.achPass;
            nO.e.noteClaimedXp(yO, OO, EO, kO)
          }
        }
      } finally {
        (0, dO.d)()
      }
      return EO
    }
  },
  43328: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => hO,
      f: () => QO
    });
    var kO = EO(58),
      LO = EO(1812),
      zO = EO(1286),
      nO = EO(40967);
    let dO = 0;
    const BO = new Set;

    function HO(OO) {
      dO = OO;
      for (const yO of BO) yO()
    }

    function QO() {
      const [OO, yO] = (0, kO.useState)(dO > 0);
      return (0, kO.useEffect)((() => {
        const OO = () => {
          yO(dO > 0)
        };
        return OO(), BO.add(OO), () => {
          BO.delete(OO)
        }
      }), []), OO
    }
    async function hO(OO) {
      HO(dO + 1);
      try {
        const yO = {
            achKeys: [...OO]
          },
          EO = await LO.d.makeSocialApiRequest("/social/set-achievement-showcase", await zO.userContextManager.getCurrentUserContext(), yO, {
            retries: 0
          });
        return (0, nO.d)(), EO.achShowcase
      } finally {
        HO(dO - 1)
      }
    }
  },
  43355: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      f: () => zO
    });
    var kO = EO(4226);

    function LO(OO, yO) {
      let EO = 0;
      for (const zO in OO.unlocks) {
        var LO;
        (null === (LO = (0, kO.e)(zO)) || void 0 === LO ? void 0 : LO.scope) === yO && EO++
      }
      return EO
    }

    function zO(OO) {
      const {
        creatorSet: yO
      } = OO, EO = [];
      if (yO) {
        const {
          scope: zO,
          name: nO
        } = yO.game, dO = yO.achievements.map((yO => {
          const EO = (0, kO.c)(zO, yO.id),
            LO = Object.hasOwn(OO.unlocks, EO) ? OO.unlocks[EO] : null,
            nO = Object.hasOwn(OO.counters, EO) ? OO.counters[EO] : 0;
          return {
            key: EO,
            scope: zO,
            id: yO.id,
            title: yO.title,
            description: yO.description,
            unlockedAt: LO,
            progress: null === LO && void 0 !== yO.target ? {
              value: Math.min(nO, yO.target),
              target: yO.target
            } : null
          }
        }));
        EO.push({
          scope: zO,
          name: nO,
          current: !0,
          unlocked: LO(OO, zO),
          total: dO.length,
          achievements: [...dO.filter((OO => null !== OO.unlockedAt)), ...dO.filter((OO => null === OO.unlockedAt))]
        })
      }
      for (const kO of OO.creatorGames) kO.scope !== (null === yO || void 0 === yO ? void 0 : yO.game.scope) && EO.push({
        scope: kO.scope,
        name: kO.name,
        current: !1,
        unlocked: LO(OO, kO.scope),
        total: null,
        achievements: []
      });
      return EO
    }

    function nO(OO, yO) {
      const EO = (0, kO.e)(yO);
      if (!EO || !(0, kO.d)(EO.scope)) return null;
      const [LO] = zO(OO), nO = null !== LO && void 0 !== LO && LO.current && LO.scope === EO.scope ? LO.achievements.find((OO => OO.key === yO)) : void 0;
      return nO ? {
        ...nO,
        gameName: LO.name
      } : null
    }
  },
  43312: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO,
      f: () => BO
    });
    var kO = EO(58),
      LO = EO(1812),
      zO = EO(1284);
    const nO = 6e4;
    let dO = null;

    function BO() {
      const {
        userContext: OO,
        isUserContextUpdating: yO
      } = (0, zO.d)(), [EO, BO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        if (yO) return;
        let EO = !0;
        return BO(null),
          function(OO, yO) {
            var EO;
            if ((null === (EO = dO) || void 0 === EO ? void 0 : EO.userContext) === OO && yO - dO.requestedAtMs < nO) return dO.response;
            const kO = LO.d.makeSocialApiRequest("/social/get-friends-achievements", OO, {}),
              zO = {
                userContext: OO,
                response: kO,
                requestedAtMs: yO
              };
            return dO = zO, kO.catch((() => {
              dO === zO && (dO = null)
            })), kO
          }(OO, Date.now()).then((OO => {
            EO && null !== OO.achHeld && BO(OO)
          })).catch((OO => {
            console.error("Failed to load friends' achievements", OO)
          })), () => {
            EO = !1
          }
      }), [yO, OO]), EO
    }
    let HO = null;

    function QO(OO, yO) {
      if (HO) return HO(yO);
      const EO = {
        achKey: yO
      };
      return LO.d.makeSocialApiRequest("/social/get-achievement-friends", OO, EO).then((OO => OO.achFriends))
    }
  },
  43368: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => HO,
      d: () => QO,
      g: () => hO
    });
    var kO = EO(58),
      LO = EO(40942),
      zO = EO(43247),
      nO = EO(43371),
      dO = EO(43328),
      BO = EO(43291);
    const HO = {
        saveShowcase: dO.e,
        claim: nO.c
      },
      QO = {
        achAll: !0
      };

    function hO(OO, yO) {
      const [EO, nO] = (0, kO.useState)(null), dO = (0, kO.useRef)(OO);
      (0, kO.useEffect)((() => {
        dO.current = OO
      }), [OO]);
      const HO = (0, kO.useMemo)((() => {
        var yO;
        if (null === OO || void 0 === OO || !OO.achView || !OO.achAll) return null;
        const kO = (null === EO || void 0 === EO ? void 0 : EO.over) === OO ? EO : null,
          nO = null === (yO = OO.achOwnClaimable) || void 0 === yO ? void 0 : yO.filter((OO => !(null !== kO && void 0 !== kO && kO.claimed.includes(OO))));
        let dO;
        if (nO && OO.achOwnAll) dO = function(OO, yO, EO) {
          var kO;
          const LO = {
            ...yO.achClaims
          };
          for (const zO of Object.keys(yO.achUnlocks)) Object.hasOwn(LO, zO) || EO.includes(zO) || (LO[zO] = 0);
          return (0, zO.e)({
            hasRecord: (null !== (kO = OO.achView.achXp) && void 0 !== kO ? kO : 0) > 0 || Object.keys(yO.achUnlocks).length > 0,
            releasedScopes: OO.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: yO.achUnlocks,
            claims: LO,
            counters: yO.achCounters,
            showcase: OO.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(OO, OO.achOwnAll, nO);
        else {
          const yO = (0, BO.b)(OO.achView, OO.achAll, OO.achReleasedScopes);
          dO = nO ? function(OO, yO) {
            const EO = {
              ...OO.claims
            };
            for (const LO of yO) delete EO[LO];
            const kO = yO.filter((OO => LO.f.isClaimableIn(OO, [])));
            return {
              ...OO,
              hasRecord: OO.xp > 0 || Object.keys(OO.unlocks).length > 0,
              claims: EO,
              unclaimed: yO,
              claimable: kO
            }
          }(yO, nO) : yO
        }
        return null !== kO && void 0 !== kO && kO.showcase ? {
          ...dO,
          showcase: kO.showcase
        } : dO
      }), [OO, EO]);
      if (!yO) return {
        snapshot: HO,
        saveShowcase: null,
        claims: null
      };
      const QO = OO => {
          const yO = dO.current;
          yO && nO((EO => OO((null === EO || void 0 === EO ? void 0 : EO.over) === yO ? EO : {
            over: yO,
            showcase: null,
            claimed: []
          })))
        },
        hO = async OO => {
          if (OO.length > 0) {
            const EO = await yO.claim(OO);
            QO((OO => ({
              ...OO,
              claimed: [...OO.claimed, ...EO]
            })))
          }
        };
      return {
        snapshot: HO,
        saveShowcase: async OO => {
          const EO = await yO.saveShowcase(OO);
          QO((OO => ({
            ...OO,
            showcase: EO
          })))
        },
        claims: {
          claim: hO,
          claimAll: () => {
            var OO;
            return hO(null !== (OO = null === HO || void 0 === HO ? void 0 : HO.claimable) && void 0 !== OO ? OO : [])
          }
        }
      }
    }
  },
  43359: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => JO
    });
    var kO = EO(58),
      LO = EO(40964),
      zO = EO(43289);

    function nO(OO, yO, EO) {
      const kO = [...OO];
      return EO < kO.length ? [kO[yO], kO[EO]] = [kO[EO], kO[yO]] : kO.push(...kO.splice(yO, 1)), kO
    }

    function dO(OO, yO, EO) {
      let kO;
      if ("shelf" === yO.from) {
        if (null === yO.badge.face.unlockedAt || "off" === EO) return null;
        kO = function(OO, yO, EO) {
          const kO = OO.findIndex((OO => (0, zO.e)(yO, OO))),
            LO = [...OO];
          return -1 !== kO ? (LO[kO] = yO.face.key, nO(LO, kO, EO)) : (EO < LO.length ? LO[EO] = yO.face.key : LO.push(yO.face.key), LO)
        }(OO, yO.badge, EO)
      } else {
        if (yO.index < 0 || yO.index >= OO.length) return null;
        const {
          index: LO
        } = yO;
        kO = "off" === EO ? OO.filter(((OO, yO) => yO !== LO)) : nO(OO, LO, EO)
      }
      return kO.length === OO.length && kO.every(((yO, EO) => yO === OO[EO])) || kO.length > LO.d ? null : kO
    }
    const BO = 400,
      HO = 8,
      QO = 24,
      hO = 48,
      VO = .84,
      tO = 50,
      gO = "data-achievement-drop",
      wO = {
        phase: "idle"
      },
      bO = {
        type: "none"
      };

    function DO(OO, yO) {
      return {
        state: OO,
        effect: yO
      }
    }

    function UO(OO) {
      return DO(wO, "dragging" === OO.phase ? {
        type: "cancel"
      } : "pending" === OO.phase ? {
        type: "release"
      } : bO)
    }

    function RO(OO, yO, EO) {
      return Math.hypot(yO - OO.startX, EO - OO.startY) > HO
    }

    function KO(OO) {
      return String(OO)
    }
    var cO = EO(11824);
    const FO = 600,
      fO = 150;

    function GO(OO, yO) {
      var EO, kO, LO;
      return "off" === (LO = null === (EO = document.elementFromPoint(OO, yO)) || void 0 === EO || null === (kO = EO.closest(`[${gO}]`)) || void 0 === kO ? void 0 : kO.getAttribute(gO)) || "row" === LO ? LO : null !== LO && void 0 !== LO && /^\d+$/.test(LO) ? Number(LO) : null
    }

    function ZO(OO) {
      const yO = new AbortController;
      window.addEventListener("click", (EO => {
        EO.target instanceof Node && OO.contains(EO.target) && (EO.preventDefault(), EO.stopPropagation()), yO.abort()
      }), {
        capture: !0,
        signal: yO.signal
      }), setTimeout((() => {
        yO.abort()
      }), FO)
    }

    function vO(OO, yO, EO, kO, LO, zO, nO) {
      let dO, HO = wO,
        gO = 0,
        KO = 0,
        FO = null,
        fO = {
          x: OO.clientX,
          y: OO.clientY
        },
        vO = !1,
        JO = !1;
      const pO = new AbortController,
        mO = OO.target instanceof Node && OO.target !== yO ? OO.target : null;
      null === mO || void 0 === mO || mO.addEventListener("touchmove", LO, {
        passive: !1,
        signal: pO.signal
      });
      const jO = () => {
          if (null === FO) return null;
          const OO = (yO = fO.x, EO = fO.y, kO = FO.height, {
            x: yO,
            y: EO - QO - kO / 2
          });
          var yO, EO, kO;
          FO.moveTo(OO.x, OO.y);
          const LO = GO(OO.x, OO.y);
          return JO = "number" === typeof LO || "row" === LO, "row" === LO ? null : LO
        },
        sO = (OO, yO) => {
          fO = {
            x: OO,
            y: yO
          }, zO().over(EO, jO())
        },
        oO = OO => {
          const yO = OO - KO;
          if (KO = OO, gO = requestAnimationFrame(oO), null === kO || !vO || JO) return;
          const EO = kO.getBoundingClientRect(),
            LO = kO.scrollTop;
          kO.scrollTop += function(OO, yO, EO, kO) {
            const LO = Math.min(hO, (EO - yO) / 3);
            if (LO <= 0) return 0;
            const zO = OO < yO + LO ? -(yO + LO - OO) : OO > EO - LO ? OO - (EO - LO) : 0;
            if (0 === zO) return 0;
            const nO = Math.ceil(VO * Math.min(kO, tO) * Math.min(1, Math.abs(zO) / LO));
            return Math.sign(zO) * nO
          }(fO.y, EO.top, EO.bottom, yO), kO.scrollTop !== LO && sO(fO.x, fO.y)
        },
        iO = OO => {
          var EO;
          clearTimeout(dO), cancelAnimationFrame(gO), pO.abort(), null === (EO = FO) || void 0 === EO || EO.remove(), FO = null, OO && ZO(yO), nO()
        },
        lO = OO => {
          switch (OO.type) {
            case "none":
              return;
            case "wait":
              return void(dO = setTimeout((() => {
                TO({
                  type: "hold"
                })
              }), BO));
            case "release":
              return void iO(!1);
            case "pickUp":
              return cO.g.play("badgePickedUp"), FO = function(OO) {
                var yO, EO;
                const kO = null !== (yO = OO.querySelector(".AchievementIcon")) && void 0 !== yO ? yO : OO,
                  LO = document.createElement("div");
                LO.className = "AchievementShowcaseTouchDragBadge", LO.style.fontSize = getComputedStyle(OO).fontSize, LO.append(kO.cloneNode(!0)), (null !== (EO = OO.closest(".AchievementCabinetView")) && void 0 !== EO ? EO : document.body).append(LO);
                const zO = LO.getBoundingClientRect();
                return {
                  height: zO.height,
                  moveTo: (OO, yO) => {
                    LO.style.transform = `translate(${OO-zO.left-zO.width/2}px, ${yO-zO.top-zO.height/2}px)`
                  },
                  remove: () => {
                    LO.remove()
                  }
                }
              }(yO), zO().pickUp(EO), sO(OO.x, OO.y), void(gO = requestAnimationFrame((OO => {
                KO = OO, oO(OO)
              })));
            case "drag":
              return vO = OO.moved, void sO(OO.x, OO.y);
            case "drop": {
              fO = {
                x: OO.x,
                y: OO.y
              };
              const yO = jO();
              return iO(!0), void zO().drop(EO, yO)
            }
            case "cancel":
              return iO(!0), void zO().cancel();
            case "tap":
              return iO(!1), zO().cancel(), yO.click(), void ZO(yO)
          }
        },
        TO = OO => {
          const yO = function(OO, yO) {
            switch (yO.type) {
              case "press": {
                if ("idle" !== OO.phase) return DO(OO, bO);
                const {
                  pointerId: EO,
                  x: kO,
                  y: LO
                } = yO;
                return DO({
                  phase: "pending",
                  pointerId: EO,
                  startX: kO,
                  startY: LO,
                  x: kO,
                  y: LO
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === OO.phase || yO.pointerId === OO.pointerId ? DO(OO, bO) : UO(OO);
              case "move": {
                if ("idle" === OO.phase || yO.pointerId !== OO.pointerId) return DO(OO, bO);
                const {
                  x: EO,
                  y: kO
                } = yO;
                if ("pending" === OO.phase) return RO(OO, EO, kO) ? UO(OO) : DO({
                  ...OO,
                  x: EO,
                  y: kO
                }, bO);
                const LO = OO.moved || RO(OO, EO, kO);
                return DO({
                  ...OO,
                  moved: LO
                }, {
                  type: "drag",
                  x: EO,
                  y: kO,
                  moved: LO
                })
              }
              case "hold":
                return "pending" !== OO.phase ? DO(OO, bO) : DO({
                  phase: "dragging",
                  pointerId: OO.pointerId,
                  startX: OO.startX,
                  startY: OO.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: OO.x,
                  y: OO.y
                });
              case "up":
                return "idle" === OO.phase || yO.pointerId !== OO.pointerId ? DO(OO, bO) : "pending" === OO.phase ? DO(wO, {
                  type: "release"
                }) : DO(wO, OO.moved || RO(OO, yO.x, yO.y) ? {
                  type: "drop",
                  x: yO.x,
                  y: yO.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === OO.phase || void 0 !== yO.pointerId && yO.pointerId !== OO.pointerId ? DO(OO, bO) : UO(OO)
            }
          }(HO, OO);
          HO = yO.state, lO(yO.effect)
        },
        {
          signal: uO
        } = pO;
      return window.addEventListener("pointerdown", (OO => {
        TO({
          type: "pointerDown",
          pointerId: OO.pointerId
        })
      }), {
        capture: !0,
        signal: uO
      }), window.addEventListener("pointermove", (OO => {
        TO({
          type: "move",
          pointerId: OO.pointerId,
          x: OO.clientX,
          y: OO.clientY
        })
      }), {
        signal: uO
      }), window.addEventListener("pointerup", (OO => {
        TO({
          type: "up",
          pointerId: OO.pointerId,
          x: OO.clientX,
          y: OO.clientY
        })
      }), {
        signal: uO
      }), window.addEventListener("pointercancel", (OO => {
        TO({
          type: "cancel",
          pointerId: OO.pointerId
        })
      }), {
        signal: uO
      }), window.addEventListener("contextmenu", (OO => {
        OO.preventDefault()
      }), {
        capture: !0,
        signal: uO
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && TO({
          type: "cancel"
        })
      }), {
        signal: uO
      }), window.addEventListener("blur", (() => {
        TO({
          type: "cancel"
        })
      }), {
        signal: uO
      }), TO({
        type: "press",
        pointerId: OO.pointerId,
        x: OO.clientX,
        y: OO.clientY
      }), {
        dispatch: TO,
        dragging: () => "dragging" === HO.phase
      }
    }

    function JO(OO, yO, EO) {
      const [LO, zO] = (0, kO.useState)(null), [nO, BO] = (0, kO.useState)(null), [HO, QO] = (0, kO.useState)((() => window.matchMedia("(pointer: fine)").matches)), hO = (0, kO.useRef)(void 0), VO = (0, kO.useCallback)((() => {
        clearTimeout(hO.current), zO(null), BO(null)
      }), []), tO = function(OO, yO) {
        const EO = (0, kO.useRef)(yO);
        EO.current = yO;
        const LO = (0, kO.useRef)(null),
          zO = (0, kO.useCallback)((() => {
            var OO;
            null === (OO = LO.current) || void 0 === OO || OO.dispatch({
              type: "cancel"
            })
          }), []);
        (0, kO.useEffect)((() => zO), [zO]);
        const nO = (0, kO.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, kO.useEffect)((() => {
          const yO = OO.current;
          if (null === yO) return;
          const EO = new AbortController,
            {
              signal: kO
            } = EO;
          return yO.addEventListener("scroll", (() => {
            nO.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: kO
          }), yO.addEventListener("pointercancel", (() => {
            nO.current.swiped = !0
          }), {
            signal: kO
          }), window.addEventListener("pointerup", (() => {
            nO.current.swiped = !1
          }), {
            signal: kO
          }), () => {
            EO.abort()
          }
        }), [OO]);
        const dO = (0, kO.useCallback)((OO => {
            var yO;
            null !== (yO = LO.current) && void 0 !== yO && yO.dragging() && OO.cancelable && OO.preventDefault()
          }), []),
          BO = (0, kO.useCallback)((OO => {
            null === OO || void 0 === OO || OO.addEventListener("touchmove", dO, {
              passive: !1
            })
          }), [dO]);
        return {
          press: (0, kO.useCallback)(((yO, kO, zO) => {
            if (!yO.isPrimary || null !== LO.current) return;
            if (nO.current.swiped && performance.now() - nO.current.lastScrollAt < fO) return;
            const BO = vO(yO, kO, zO, OO.current, dO, (() => EO.current), (() => {
              LO.current === BO && (LO.current = null)
            }));
            LO.current = BO
          }), [OO, dO]),
          cancel: zO,
          scrollBlocker: BO
        }
      }(EO, {
        pickUp: zO,
        over: (yO, EO) => {
          BO(null !== EO && null !== dO(OO, yO, EO) ? EO : null)
        },
        drop: (EO, kO) => {
          const LO = null === kO ? null : dO(OO, EO, kO);
          VO(), null !== LO && (null === yO || void 0 === yO || yO(LO))
        },
        cancel: VO
      }), wO = OO.join("\n"), {
        cancel: bO
      } = tO;
      (0, kO.useEffect)((() => {
        bO(), clearTimeout(hO.current), zO(null), BO(null)
      }), [wO, bO]);
      const DO = yO => null === LO ? null : dO(OO, LO, yO),
        UO = OO => ({
          [gO]: KO(OO),
          onDragOver: yO => {
            yO.currentTarget.contains(yO.target) && (yO.stopPropagation(), null !== DO(OO) ? (yO.preventDefault(), yO.dataTransfer.dropEffect = "move", BO(OO)) : BO(null))
          },
          onDragLeave: yO => {
            (function(OO) {
              const {
                relatedTarget: yO,
                currentTarget: EO,
                clientX: kO,
                clientY: LO
              } = OO;
              if (yO instanceof Node) return !EO.contains(yO);
              const zO = EO.getBoundingClientRect();
              return kO < zO.left || kO >= zO.right || LO < zO.top || LO >= zO.bottom
            })(yO) && BO((yO => yO === OO ? null : yO))
          },
          onDrop: EO => {
            EO.preventDefault(), EO.stopPropagation();
            const kO = DO(OO);
            VO(), null !== kO && (null === yO || void 0 === yO || yO(kO))
          }
        }),
        {
          press: RO,
          scrollBlocker: cO
        } = tO,
        FO = (0, kO.useCallback)((OO => ({
          ref: cO,
          draggable: HO,
          onPointerDown: yO => {
            QO("mouse" === yO.pointerType), "mouse" !== yO.pointerType && RO(yO.nativeEvent, yO.currentTarget, OO)
          },
          onDragStart: yO => {
            ! function(OO) {
              OO.dataTransfer.effectAllowed = "move", OO.dataTransfer.setData("text/plain", "")
            }(yO), clearTimeout(hO.current), hO.current = setTimeout((() => {
              zO(OO)
            }))
          },
          onDragEnd: VO
        })), [cO, HO, RO, VO]),
        GO = (0, kO.useMemo)((() => {
          const OO = new WeakMap;
          return yO => {
            let EO = OO.get(yO);
            return void 0 === EO && (EO = FO({
              from: "shelf",
              badge: yO
            }), OO.set(yO, EO)), EO
          }
        }), [FO]);
      return {
        shelfBadge: OO => null !== yO && null !== OO.face.unlockedAt ? GO(OO) : void 0,
        slot: (OO, EO) => ({
          props: null === yO ? {} : {
            ...EO ? FO({
              from: "showcase",
              index: OO
            }) : {},
            ...UO(OO)
          },
          dragged: "showcase" === (null === LO || void 0 === LO ? void 0 : LO.from) && LO.index === OO,
          target: null !== DO(OO),
          over: nO === OO
        }),
        row: () => null === yO ? {} : {
          [gO]: KO("row"),
          onDragOver: OO => {
            OO.stopPropagation(), BO(null)
          },
          onDrop: OO => {
            OO.stopPropagation()
          }
        },
        off: () => null === yO ? {} : UO("off")
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);