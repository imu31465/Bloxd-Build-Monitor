export const id = 337;
export const ids = [337];
export const modules = {
  43595: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY,
      g: () => pY,
      k: () => yY
    });
    var lY = bY(64),
      HY = bY(1517),
      vY = bY(1900),
      qY = bY(43582),
      BY = bY(41278),
      VY = bY(1418);

    function yY(YY) {
      const [QY, bY] = (0, lY.useState)(null), [HY, vY] = (0, lY.useState)(null);
      return {
        claiming: QY === YY,
        failed: HY === YY,
        send: QY => {
          bY(YY), vY(null), QY().catch((QY => {
            console.warn("Couldn't claim achievements", QY), vY(YY)
          })).finally((() => {
            bY((QY => QY === YY ? null : QY))
          }))
        }
      }
    }

    function pY(YY) {
      let {
        badge: QY,
        claims: bY,
        className: lY,
        failedClassName: pY
      } = YY;
      const {
        t: ZY,
        selectedLanguage: fY
      } = (0, HY.B)(), CY = yY(QY.key), oY = (0, qY.l)(QY);
      return oY ? oY.here ? (0, VY.jsxs)(VY.Fragment, {
        children: [(0, VY.jsx)(vY.n, {
          className: lY,
          disabled: CY.claiming,
          onClick: () => {
            CY.send((() => bY.claim(oY.keys)))
          },
          children: [ZY("achievements:claim"), ...(0, BY.N)(ZY, fY.code, oY.xp, oY.rewards)].join(" \xb7 ")
        }), CY.failed && (0, VY.jsx)("span", {
          className: pY,
          children: ZY("achievements:claimFailed")
        })]
      }) : (0, VY.jsx)(vY.n, {
        className: lY,
        disabled: !0,
        children: ZY("achievements:claimIn", {
          game: (0, BY.B)(ZY, QY.face.scope)
        })
      }) : null
    }

    function ZY(YY) {
      let {
        snapshot: QY,
        claims: bY,
        className: lY,
        failedClassName: qY
      } = YY;
      const {
        t: BY,
        selectedLanguage: pY
      } = (0, HY.B)(), ZY = yY("all"), fY = QY.claimable.length;
      return 0 === fY ? null : (0, VY.jsxs)(VY.Fragment, {
        children: [(0, VY.jsx)(vY.n, {
          className: lY,
          disabled: ZY.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(fY)
          },
          onClick: () => {
            ZY.send(bY.claimAll)
          },
          children: BY("achievements:claimAll", {
            count: fY.toLocaleString(pY.code)
          })
        }), ZY.failed && (0, VY.jsx)("span", {
          className: qY,
          children: BY("achievements:claimFailed")
        })]
      })
    }
  },
  43638: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => FY,
      i: () => CY
    });
    bY(43645);
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1517),
      BY = bY(1587),
      VY = bY(41260),
      yY = bY(43628),
      pY = bY(41278),
      ZY = bY(43654),
      fY = bY(1418);

    function CY() {
      const {
        t: YY
      } = (0, qY.B)();
      return (0, fY.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: YY("achievements:unverifiedHint"),
        children: YY("achievements:unverified")
      })
    }

    function oY(YY) {
      let {
        snapshot: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, qY.B)(), HY = lY.code, BY = (0, ZY.f)(QY);
      return (0, fY.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, fY.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === BY.length ? bY("achievements:creatorGamesEmpty") : bY("achievements:creatorGamesNotice")
        }), BY.map((YY => (0, fY.jsxs)("section", {
          className: vY()("AchievementCreatorGame", {
            Current: YY.current
          }),
          children: [(0, fY.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, fY.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: YY.name
            }), (0, fY.jsx)(CY, {}), (0, fY.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === YY.total ? bY("achievements:creatorUnlockedCount", {
                count: YY.unlocked.toLocaleString(HY)
              }) : bY("achievements:unlockedCount", {
                unlocked: YY.unlocked.toLocaleString(HY),
                total: YY.total.toLocaleString(HY)
              })
            })]
          }), YY.achievements.map((YY => (0, fY.jsx)(xY, {
            view: YY
          }, YY.key)))]
        }, YY.scope)))]
      })
    }
    const FY = (0, lY.memo)((function(YY) {
      let {
        snapshot: QY
      } = YY;
      const {
        t: bY
      } = (0, qY.B)();
      return 0 === (0, ZY.f)(QY).length ? null : (0, fY.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, fY.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: bY("achievements:creatorGames")
        }), (0, fY.jsx)(oY, {
          snapshot: QY
        })]
      })
    }));

    function xY(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, qY.B)(), HY = null === QY.unlockedAt;
      return (0, fY.jsxs)(BY.c, {
        level: 2,
        surface: HY ? "panel" : "card",
        className: vY()("AchievementRow", {
          Locked: HY
        }),
        children: [(0, fY.jsx)(VY.b, {
          className: "AchievementRowIcon",
          scope: QY.scope,
          id: QY.id,
          locked: HY
        }), (0, fY.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, fY.jsx)("span", {
            className: "AchievementRowTitle",
            children: QY.title
          }), (0, fY.jsx)("span", {
            className: "AchievementRowDescription",
            children: QY.description
          }), (0, fY.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [QY.progress && (0, fY.jsx)(yY.c, {
              value: QY.progress.value,
              target: QY.progress.target
            }), null !== QY.unlockedAt && (0, fY.jsx)("span", {
              children: bY("achievements:unlockedOn", {
                date: (0, pY.d)(lY.code, QY.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  43604: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => eY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(717),
      BY = bY(1517),
      VY = bY(1813),
      yY = bY(139);
    const pY = 5;

    function ZY(YY, QY) {
      return null !== QY && YY.achName.toLowerCase() === QY.toLowerCase()
    }
    var fY = bY(5279),
      CY = bY(4742),
      oY = bY(1440),
      FY = bY(2116),
      xY = bY(43607),
      KY = bY(1418);

    function eY(YY) {
      let {
        friends: QY,
        achievementKey: bY,
        companion: lY
      } = YY;
      const {
        t: qY,
        selectedLanguage: fY
      } = (0, BY.B)(), {
        userContext: CY
      } = (0, oY.c)(), [eY, AY] = (0, vY.useState)(null), [LY, mY] = (0, vY.useState)(null), PY = (0, vY.useRef)(!0);
      (0, vY.useEffect)((() => (PY.current = !0, () => {
        PY.current = !1
      })), []);
      const rY = function(YY, QY, bY) {
        const lY = (0, yY.e)(YY.achHeld, QY);
        if (!lY) return null;
        const HY = lY.achNamed.map((QY => YY.achFriends[QY]));
        null !== lY.achWith && (HY.push(YY.achFriends[lY.achWith]), HY.sort(((YY, QY) => YY.achName.localeCompare(QY.achName))));
        const vY = YY => ZY(YY, bY),
          qY = HY.some(vY),
          BY = qY ? lY.achCount - 1 : lY.achCount;
        return 0 === BY ? null : {
          count: BY,
          named: HY.filter((YY => !vY(YY))).slice(0, pY),
          others: qY
        }
      }(QY, bY, lY);
      if (!rY) return null;
      const jY = (null === eY || void 0 === eY ? void 0 : eY.key) === bY ? function(YY, QY) {
          return YY.filter((YY => !ZY(YY, QY)))
        }(eY.friends, lY) : null,
        cY = jY && jY.length > 0 ? jY : null,
        hY = null !== cY && void 0 !== cY ? cY : rY.named,
        wY = cY ? 0 : rY.count - rY.named.length,
        dY = cY ? cY.length : rY.count;
      return (0, KY.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, KY.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, KY.jsx)(VY.e, {
            name: "user-group"
          }), DY(qY, dY.toLocaleString(fY.code), 1 === dY, rY.others)]
        }), hY.length > 0 && (0, KY.jsxs)("span", {
          className: HY()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== cY
          }),
          children: [hY.map((YY => (0, KY.jsx)(GY, {
            friend: YY
          }, YY.achName))), wY > 0 && (0, KY.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: LY === bY,
            onClick: () => {
              if (LY === bY) return;
              const YY = bY;
              mY(YY), (0, xY.d)(CY, YY).then((QY => {
                PY.current && QY && QY.length > 0 && AY({
                  key: YY,
                  friends: QY
                })
              })).catch((YY => {
                console.error("Failed to load an achievement's friends", YY), PY.current && FY.j.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                PY.current && mY((QY => QY === YY ? null : QY))
              }))
            },
            children: qY("achievements:friendsMore", {
              count: wY.toLocaleString(fY.code)
            })
          })]
        })]
      })
    }

    function DY(YY, QY, bY, lY) {
      return lY ? bY ? YY("achievements:otherFriendsHaveOne") : YY("achievements:otherFriendsHaveMany", {
        count: QY
      }) : bY ? YY("achievements:friendsHaveOne") : YY("achievements:friendsHaveMany", {
        count: QY
      })
    }

    function GY(YY) {
      let {
        friend: QY
      } = YY;
      const bY = (0, vY.useRef)(null);
      return (0, vY.useEffect)((() => () => {
        CY.e.release(bY)
      }), []), (0, KY.jsx)("button", {
        ref: bY,
        type: "button",
        className: "AchievementFriendName",
        [CY.h]: !0,
        onClick: () => {
          const YY = (0, fY.b)(QY.achName);
          CY.e.toggle(bY, {
            playerSocialPreview: null !== YY && void 0 !== YY ? YY : AY(QY),
            isFriend: !0,
            showLocation: void 0 !== YY,
            anchor: bY.current
          })
        },
        children: QY.achName
      })
    }

    function AY(YY) {
      return {
        isError: !1,
        name: YY.achName,
        urlId: YY.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: qY.e,
        location: {
          status: "offline"
        }
      }
    }
  },
  43671: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(41301),
      qY = bY(1517),
      BY = bY(1813),
      VY = bY(41278),
      yY = bY(1418);

    function pY(YY) {
      let {
        level: QY,
        totalXp: bY,
        wide: lY = !1
      } = YY;
      const {
        t: pY,
        selectedLanguage: ZY
      } = (0, qY.B)();
      if (!vY.c) return null;
      const fY = ZY.code,
        CY = (0, VY.V)(pY, fY, QY);
      let oY;
      return lY ? oY = CY : void 0 !== bY && (oY = pY("achievements:xp", {
        xp: bY.toLocaleString(fY)
      })), (0, yY.jsxs)("div", {
        className: HY()("AchievementLevelChip", {
          Wide: lY
        }),
        title: CY,
        children: [(0, yY.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, vY.e)(QY.level)
          },
          children: [(0, yY.jsx)(BY.e, {
            name: "trophy"
          }), pY("achievements:accountLevel", {
            level: QY.level.toLocaleString(fY)
          })]
        }), (lY || void 0 !== oY) && (0, yY.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [lY && (0, yY.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, yY.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * QY.xpIntoLevel / QY.xpForNextLevel + "%"
              }
            })
          }), void 0 !== oY && (0, yY.jsx)("span", {
            className: "AchievementLevelChipText",
            children: oY
          })]
        })]
      })
    }
  },
  43683: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY
    });
    const lY = 64;
    var HY = bY(1956),
      vY = bY(1447),
      qY = bY(5085),
      BY = bY(41292);
    async function VY(YY) {
      const QY = await vY.userContextManager.getCurrentUserContext(),
        bY = [];
      try {
        for (let vY = 0; vY < YY.length; vY += lY) {
          const BY = {
              achKeys: YY.slice(vY, vY + lY)
            },
            VY = await HY.c.makeSocialApiRequest("/social/claim-achievements", QY, BY, {
              retries: 0
            });
          if (bY.push(...VY.achClaimed), VY.achPass) {
            const {
              achPassSeasonId: YY,
              achPassXp: bY,
              achPassGainedXp: lY
            } = VY.achPass;
            qY.d.noteClaimedXp(QY, YY, bY, lY)
          }
        }
      } finally {
        (0, BY.g)()
      }
      return bY
    }
  },
  43619: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY,
      i: () => pY
    });
    var lY = bY(64),
      HY = bY(1956),
      vY = bY(1447),
      qY = bY(41292);
    let BY = 0;
    const VY = new Set;

    function yY(YY) {
      BY = YY;
      for (const QY of VY) QY()
    }

    function pY() {
      const [YY, QY] = (0, lY.useState)(BY > 0);
      return (0, lY.useEffect)((() => {
        const YY = () => {
          QY(BY > 0)
        };
        return YY(), VY.add(YY), () => {
          VY.delete(YY)
        }
      }), []), YY
    }
    async function ZY(YY) {
      yY(BY + 1);
      try {
        const QY = {
            achKeys: [...YY]
          },
          bY = await HY.c.makeSocialApiRequest("/social/set-achievement-showcase", await vY.userContextManager.getCurrentUserContext(), QY, {
            retries: 0
          });
        return (0, qY.g)(), bY.achShowcase
      } finally {
        yY(BY - 1)
      }
    }
  },
  43654: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      f: () => vY
    });
    var lY = bY(4334);

    function HY(YY, QY) {
      let bY = 0;
      for (const vY in YY.unlocks) {
        var HY;
        (null === (HY = (0, lY.l)(vY)) || void 0 === HY ? void 0 : HY.scope) === QY && bY++
      }
      return bY
    }

    function vY(YY) {
      const {
        creatorSet: QY
      } = YY, bY = [];
      if (QY) {
        const {
          scope: vY,
          name: qY
        } = QY.game, BY = QY.achievements.map((QY => {
          const bY = (0, lY.f)(vY, QY.id),
            HY = Object.hasOwn(YY.unlocks, bY) ? YY.unlocks[bY] : null,
            qY = Object.hasOwn(YY.counters, bY) ? YY.counters[bY] : 0;
          return {
            key: bY,
            scope: vY,
            id: QY.id,
            title: QY.title,
            description: QY.description,
            unlockedAt: HY,
            progress: null === HY && void 0 !== QY.target ? {
              value: Math.min(qY, QY.target),
              target: QY.target
            } : null
          }
        }));
        bY.push({
          scope: vY,
          name: qY,
          current: !0,
          unlocked: HY(YY, vY),
          total: BY.length,
          achievements: [...BY.filter((YY => null !== YY.unlockedAt)), ...BY.filter((YY => null === YY.unlockedAt))]
        })
      }
      for (const lY of YY.creatorGames) lY.scope !== (null === QY || void 0 === QY ? void 0 : QY.game.scope) && bY.push({
        scope: lY.scope,
        name: lY.name,
        current: !1,
        unlocked: HY(YY, lY.scope),
        total: null,
        achievements: []
      });
      return bY
    }

    function qY(YY, QY) {
      const bY = (0, lY.l)(QY);
      if (!bY || !(0, lY.i)(bY.scope)) return null;
      const [HY] = vY(YY), qY = null !== HY && void 0 !== HY && HY.current && HY.scope === bY.scope ? HY.achievements.find((YY => YY.key === QY)) : void 0;
      return qY ? {
        ...qY,
        gameName: HY.name
      } : null
    }
  },
  43607: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      h: () => VY
    });
    var lY = bY(64),
      HY = bY(1956),
      vY = bY(1440);
    const qY = 6e4;
    let BY = null;

    function VY() {
      const {
        userContext: YY,
        isUserContextUpdating: QY
      } = (0, vY.c)(), [bY, VY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        if (QY) return;
        let bY = !0;
        return VY(null),
          function(YY, QY) {
            var bY;
            if ((null === (bY = BY) || void 0 === bY ? void 0 : bY.userContext) === YY && QY - BY.requestedAtMs < qY) return BY.response;
            const lY = HY.c.makeSocialApiRequest("/social/get-friends-achievements", YY, {}),
              vY = {
                userContext: YY,
                response: lY,
                requestedAtMs: QY
              };
            return BY = vY, lY.catch((() => {
              BY === vY && (BY = null)
            })), lY
          }(YY, Date.now()).then((YY => {
            bY && null !== YY.achHeld && VY(YY)
          })).catch((YY => {
            console.error("Failed to load friends' achievements", YY)
          })), () => {
            bY = !1
          }
      }), [QY, YY]), bY
    }
    let yY = null;

    function pY(YY, QY) {
      if (yY) return yY(QY);
      const bY = {
        achKey: QY
      };
      return HY.c.makeSocialApiRequest("/social/get-achievement-friends", YY, bY).then((YY => YY.achFriends))
    }
  },
  43680: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => yY,
      c: () => pY,
      f: () => ZY
    });
    var lY = bY(64),
      HY = bY(41265),
      vY = bY(43546),
      qY = bY(43683),
      BY = bY(43619),
      VY = bY(43587);
    const yY = {
        saveShowcase: BY.e,
        claim: qY.c
      },
      pY = {
        achAll: !0
      };

    function ZY(YY, QY) {
      const [bY, qY] = (0, lY.useState)(null), BY = (0, lY.useRef)(YY);
      (0, lY.useEffect)((() => {
        BY.current = YY
      }), [YY]);
      const yY = (0, lY.useMemo)((() => {
        var QY;
        if (null === YY || void 0 === YY || !YY.achView || !YY.achAll) return null;
        const lY = (null === bY || void 0 === bY ? void 0 : bY.over) === YY ? bY : null,
          qY = null === (QY = YY.achOwnClaimable) || void 0 === QY ? void 0 : QY.filter((YY => !(null !== lY && void 0 !== lY && lY.claimed.includes(YY))));
        let BY;
        if (qY && YY.achOwnAll) BY = function(YY, QY, bY) {
          var lY;
          const HY = {
            ...QY.achClaims
          };
          for (const vY of Object.keys(QY.achUnlocks)) Object.hasOwn(HY, vY) || bY.includes(vY) || (HY[vY] = 0);
          return (0, vY.d)({
            hasRecord: (null !== (lY = YY.achView.achXp) && void 0 !== lY ? lY : 0) > 0 || Object.keys(QY.achUnlocks).length > 0,
            releasedScopes: YY.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: QY.achUnlocks,
            claims: HY,
            counters: QY.achCounters,
            showcase: YY.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(YY, YY.achOwnAll, qY);
        else {
          const QY = (0, VY.b)(YY.achView, YY.achAll, YY.achReleasedScopes);
          BY = qY ? function(YY, QY) {
            const bY = {
              ...YY.claims
            };
            for (const HY of QY) delete bY[HY];
            const lY = QY.filter((YY => HY.f.isClaimableIn(YY, [])));
            return {
              ...YY,
              hasRecord: YY.xp > 0 || Object.keys(YY.unlocks).length > 0,
              claims: bY,
              unclaimed: QY,
              claimable: lY
            }
          }(QY, qY) : QY
        }
        return null !== lY && void 0 !== lY && lY.showcase ? {
          ...BY,
          showcase: lY.showcase
        } : BY
      }), [YY, bY]);
      if (!QY) return {
        snapshot: yY,
        saveShowcase: null,
        claims: null
      };
      const pY = YY => {
          const QY = BY.current;
          QY && qY((bY => YY((null === bY || void 0 === bY ? void 0 : bY.over) === QY ? bY : {
            over: QY,
            showcase: null,
            claimed: []
          })))
        },
        ZY = async YY => {
          if (YY.length > 0) {
            const bY = await QY.claim(YY);
            pY((YY => ({
              ...YY,
              claimed: [...YY.claimed, ...bY]
            })))
          }
        };
      return {
        snapshot: yY,
        saveShowcase: async YY => {
          const bY = await QY.saveShowcase(YY);
          pY((YY => ({
            ...YY,
            showcase: bY
          })))
        },
        claims: {
          claim: ZY,
          claimAll: () => {
            var YY;
            return ZY(null !== (YY = null === yY || void 0 === yY ? void 0 : yY.claimable) && void 0 !== YY ? YY : [])
          }
        }
      }
    }
  },
  43662: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => cY
    });
    var lY = bY(64),
      HY = bY(41285),
      vY = bY(43582);

    function qY(YY, QY, bY) {
      const lY = [...YY];
      return bY < lY.length ? [lY[QY], lY[bY]] = [lY[bY], lY[QY]] : lY.push(...lY.splice(QY, 1)), lY
    }

    function BY(YY, QY, bY) {
      let lY;
      if ("shelf" === QY.from) {
        if (null === QY.badge.face.unlockedAt || "off" === bY) return null;
        lY = function(YY, QY, bY) {
          const lY = YY.findIndex((YY => (0, vY.d)(QY, YY))),
            HY = [...YY];
          return -1 !== lY ? (HY[lY] = QY.face.key, qY(HY, lY, bY)) : (bY < HY.length ? HY[bY] = QY.face.key : HY.push(QY.face.key), HY)
        }(YY, QY.badge, bY)
      } else {
        if (QY.index < 0 || QY.index >= YY.length) return null;
        const {
          index: HY
        } = QY;
        lY = "off" === bY ? YY.filter(((YY, QY) => QY !== HY)) : qY(YY, HY, bY)
      }
      return lY.length === YY.length && lY.every(((QY, bY) => QY === YY[bY])) || lY.length > HY.f ? null : lY
    }
    const VY = 400,
      yY = 8,
      pY = 24,
      ZY = 48,
      fY = .84,
      CY = 50,
      oY = "data-achievement-drop",
      FY = {
        phase: "idle"
      },
      xY = {
        type: "none"
      };

    function KY(YY, QY) {
      return {
        state: YY,
        effect: QY
      }
    }

    function eY(YY) {
      return KY(FY, "dragging" === YY.phase ? {
        type: "cancel"
      } : "pending" === YY.phase ? {
        type: "release"
      } : xY)
    }

    function DY(YY, QY, bY) {
      return Math.hypot(QY - YY.startX, bY - YY.startY) > yY
    }

    function GY(YY) {
      return String(YY)
    }
    var AY = bY(12062);
    const LY = 600,
      mY = 150;

    function PY(YY, QY) {
      var bY, lY, HY;
      return "off" === (HY = null === (bY = document.elementFromPoint(YY, QY)) || void 0 === bY || null === (lY = bY.closest(`[${oY}]`)) || void 0 === lY ? void 0 : lY.getAttribute(oY)) || "row" === HY ? HY : null !== HY && void 0 !== HY && /^\d+$/.test(HY) ? Number(HY) : null
    }

    function rY(YY) {
      const QY = new AbortController;
      window.addEventListener("click", (bY => {
        bY.target instanceof Node && YY.contains(bY.target) && (bY.preventDefault(), bY.stopPropagation()), QY.abort()
      }), {
        capture: !0,
        signal: QY.signal
      }), setTimeout((() => {
        QY.abort()
      }), LY)
    }

    function jY(YY, QY, bY, lY, HY, vY, qY) {
      let BY, yY = FY,
        oY = 0,
        GY = 0,
        LY = null,
        mY = {
          x: YY.clientX,
          y: YY.clientY
        },
        jY = !1,
        cY = !1;
      const hY = new AbortController,
        wY = YY.target instanceof Node && YY.target !== QY ? YY.target : null;
      null === wY || void 0 === wY || wY.addEventListener("touchmove", HY, {
        passive: !1,
        signal: hY.signal
      });
      const dY = () => {
          if (null === LY) return null;
          const YY = (QY = mY.x, bY = mY.y, lY = LY.height, {
            x: QY,
            y: bY - pY - lY / 2
          });
          var QY, bY, lY;
          LY.moveTo(YY.x, YY.y);
          const HY = PY(YY.x, YY.y);
          return cY = "number" === typeof HY || "row" === HY, "row" === HY ? null : HY
        },
        gY = (YY, QY) => {
          mY = {
            x: YY,
            y: QY
          }, vY().over(bY, dY())
        },
        zY = YY => {
          const QY = YY - GY;
          if (GY = YY, oY = requestAnimationFrame(zY), null === lY || !jY || cY) return;
          const bY = lY.getBoundingClientRect(),
            HY = lY.scrollTop;
          lY.scrollTop += function(YY, QY, bY, lY) {
            const HY = Math.min(ZY, (bY - QY) / 3);
            if (HY <= 0) return 0;
            const vY = YY < QY + HY ? -(QY + HY - YY) : YY > bY - HY ? YY - (bY - HY) : 0;
            if (0 === vY) return 0;
            const qY = Math.ceil(fY * Math.min(lY, CY) * Math.min(1, Math.abs(vY) / HY));
            return Math.sign(vY) * qY
          }(mY.y, bY.top, bY.bottom, QY), lY.scrollTop !== HY && gY(mY.x, mY.y)
        },
        iY = YY => {
          var bY;
          clearTimeout(BY), cancelAnimationFrame(oY), hY.abort(), null === (bY = LY) || void 0 === bY || bY.remove(), LY = null, YY && rY(QY), qY()
        },
        uY = YY => {
          switch (YY.type) {
            case "none":
              return;
            case "wait":
              return void(BY = setTimeout((() => {
                OY({
                  type: "hold"
                })
              }), VY));
            case "release":
              return void iY(!1);
            case "pickUp":
              return AY.h.play("badgePickedUp"), LY = function(YY) {
                var QY, bY;
                const lY = null !== (QY = YY.querySelector(".AchievementIcon")) && void 0 !== QY ? QY : YY,
                  HY = document.createElement("div");
                HY.className = "AchievementShowcaseTouchDragBadge", HY.style.fontSize = getComputedStyle(YY).fontSize, HY.append(lY.cloneNode(!0)), (null !== (bY = YY.closest(".AchievementCabinetView")) && void 0 !== bY ? bY : document.body).append(HY);
                const vY = HY.getBoundingClientRect();
                return {
                  height: vY.height,
                  moveTo: (YY, QY) => {
                    HY.style.transform = `translate(${YY-vY.left-vY.width/2}px, ${QY-vY.top-vY.height/2}px)`
                  },
                  remove: () => {
                    HY.remove()
                  }
                }
              }(QY), vY().pickUp(bY), gY(YY.x, YY.y), void(oY = requestAnimationFrame((YY => {
                GY = YY, zY(YY)
              })));
            case "drag":
              return jY = YY.moved, void gY(YY.x, YY.y);
            case "drop": {
              mY = {
                x: YY.x,
                y: YY.y
              };
              const QY = dY();
              return iY(!0), void vY().drop(bY, QY)
            }
            case "cancel":
              return iY(!0), void vY().cancel();
            case "tap":
              return iY(!1), vY().cancel(), QY.click(), void rY(QY)
          }
        },
        OY = YY => {
          const QY = function(YY, QY) {
            switch (QY.type) {
              case "press": {
                if ("idle" !== YY.phase) return KY(YY, xY);
                const {
                  pointerId: bY,
                  x: lY,
                  y: HY
                } = QY;
                return KY({
                  phase: "pending",
                  pointerId: bY,
                  startX: lY,
                  startY: HY,
                  x: lY,
                  y: HY
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === YY.phase || QY.pointerId === YY.pointerId ? KY(YY, xY) : eY(YY);
              case "move": {
                if ("idle" === YY.phase || QY.pointerId !== YY.pointerId) return KY(YY, xY);
                const {
                  x: bY,
                  y: lY
                } = QY;
                if ("pending" === YY.phase) return DY(YY, bY, lY) ? eY(YY) : KY({
                  ...YY,
                  x: bY,
                  y: lY
                }, xY);
                const HY = YY.moved || DY(YY, bY, lY);
                return KY({
                  ...YY,
                  moved: HY
                }, {
                  type: "drag",
                  x: bY,
                  y: lY,
                  moved: HY
                })
              }
              case "hold":
                return "pending" !== YY.phase ? KY(YY, xY) : KY({
                  phase: "dragging",
                  pointerId: YY.pointerId,
                  startX: YY.startX,
                  startY: YY.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: YY.x,
                  y: YY.y
                });
              case "up":
                return "idle" === YY.phase || QY.pointerId !== YY.pointerId ? KY(YY, xY) : "pending" === YY.phase ? KY(FY, {
                  type: "release"
                }) : KY(FY, YY.moved || DY(YY, QY.x, QY.y) ? {
                  type: "drop",
                  x: QY.x,
                  y: QY.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === YY.phase || void 0 !== QY.pointerId && QY.pointerId !== YY.pointerId ? KY(YY, xY) : eY(YY)
            }
          }(yY, YY);
          yY = QY.state, uY(QY.effect)
        },
        {
          signal: WY
        } = hY;
      return window.addEventListener("pointerdown", (YY => {
        OY({
          type: "pointerDown",
          pointerId: YY.pointerId
        })
      }), {
        capture: !0,
        signal: WY
      }), window.addEventListener("pointermove", (YY => {
        OY({
          type: "move",
          pointerId: YY.pointerId,
          x: YY.clientX,
          y: YY.clientY
        })
      }), {
        signal: WY
      }), window.addEventListener("pointerup", (YY => {
        OY({
          type: "up",
          pointerId: YY.pointerId,
          x: YY.clientX,
          y: YY.clientY
        })
      }), {
        signal: WY
      }), window.addEventListener("pointercancel", (YY => {
        OY({
          type: "cancel",
          pointerId: YY.pointerId
        })
      }), {
        signal: WY
      }), window.addEventListener("contextmenu", (YY => {
        YY.preventDefault()
      }), {
        capture: !0,
        signal: WY
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && OY({
          type: "cancel"
        })
      }), {
        signal: WY
      }), window.addEventListener("blur", (() => {
        OY({
          type: "cancel"
        })
      }), {
        signal: WY
      }), OY({
        type: "press",
        pointerId: YY.pointerId,
        x: YY.clientX,
        y: YY.clientY
      }), {
        dispatch: OY,
        dragging: () => "dragging" === yY.phase
      }
    }

    function cY(YY, QY, bY) {
      const [HY, vY] = (0, lY.useState)(null), [qY, VY] = (0, lY.useState)(null), [yY, pY] = (0, lY.useState)((() => window.matchMedia("(pointer: fine)").matches)), ZY = (0, lY.useRef)(void 0), fY = (0, lY.useCallback)((() => {
        clearTimeout(ZY.current), vY(null), VY(null)
      }), []), CY = function(YY, QY) {
        const bY = (0, lY.useRef)(QY);
        bY.current = QY;
        const HY = (0, lY.useRef)(null),
          vY = (0, lY.useCallback)((() => {
            var YY;
            null === (YY = HY.current) || void 0 === YY || YY.dispatch({
              type: "cancel"
            })
          }), []);
        (0, lY.useEffect)((() => vY), [vY]);
        const qY = (0, lY.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, lY.useEffect)((() => {
          const QY = YY.current;
          if (null === QY) return;
          const bY = new AbortController,
            {
              signal: lY
            } = bY;
          return QY.addEventListener("scroll", (() => {
            qY.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: lY
          }), QY.addEventListener("pointercancel", (() => {
            qY.current.swiped = !0
          }), {
            signal: lY
          }), window.addEventListener("pointerup", (() => {
            qY.current.swiped = !1
          }), {
            signal: lY
          }), () => {
            bY.abort()
          }
        }), [YY]);
        const BY = (0, lY.useCallback)((YY => {
            var QY;
            null !== (QY = HY.current) && void 0 !== QY && QY.dragging() && YY.cancelable && YY.preventDefault()
          }), []),
          VY = (0, lY.useCallback)((YY => {
            null === YY || void 0 === YY || YY.addEventListener("touchmove", BY, {
              passive: !1
            })
          }), [BY]);
        return {
          press: (0, lY.useCallback)(((QY, lY, vY) => {
            if (!QY.isPrimary || null !== HY.current) return;
            if (qY.current.swiped && performance.now() - qY.current.lastScrollAt < mY) return;
            const VY = jY(QY, lY, vY, YY.current, BY, (() => bY.current), (() => {
              HY.current === VY && (HY.current = null)
            }));
            HY.current = VY
          }), [YY, BY]),
          cancel: vY,
          scrollBlocker: VY
        }
      }(bY, {
        pickUp: vY,
        over: (QY, bY) => {
          VY(null !== bY && null !== BY(YY, QY, bY) ? bY : null)
        },
        drop: (bY, lY) => {
          const HY = null === lY ? null : BY(YY, bY, lY);
          fY(), null !== HY && (null === QY || void 0 === QY || QY(HY))
        },
        cancel: fY
      }), FY = YY.join("\n"), {
        cancel: xY
      } = CY;
      (0, lY.useEffect)((() => {
        xY(), clearTimeout(ZY.current), vY(null), VY(null)
      }), [FY, xY]);
      const KY = QY => null === HY ? null : BY(YY, HY, QY),
        eY = YY => ({
          [oY]: GY(YY),
          onDragOver: QY => {
            QY.currentTarget.contains(QY.target) && (QY.stopPropagation(), null !== KY(YY) ? (QY.preventDefault(), QY.dataTransfer.dropEffect = "move", VY(YY)) : VY(null))
          },
          onDragLeave: QY => {
            (function(YY) {
              const {
                relatedTarget: QY,
                currentTarget: bY,
                clientX: lY,
                clientY: HY
              } = YY;
              if (QY instanceof Node) return !bY.contains(QY);
              const vY = bY.getBoundingClientRect();
              return lY < vY.left || lY >= vY.right || HY < vY.top || HY >= vY.bottom
            })(QY) && VY((QY => QY === YY ? null : QY))
          },
          onDrop: bY => {
            bY.preventDefault(), bY.stopPropagation();
            const lY = KY(YY);
            fY(), null !== lY && (null === QY || void 0 === QY || QY(lY))
          }
        }),
        {
          press: DY,
          scrollBlocker: AY
        } = CY,
        LY = (0, lY.useCallback)((YY => ({
          ref: AY,
          draggable: yY,
          onPointerDown: QY => {
            pY("mouse" === QY.pointerType), "mouse" !== QY.pointerType && DY(QY.nativeEvent, QY.currentTarget, YY)
          },
          onDragStart: QY => {
            ! function(YY) {
              YY.dataTransfer.effectAllowed = "move", YY.dataTransfer.setData("text/plain", "")
            }(QY), clearTimeout(ZY.current), ZY.current = setTimeout((() => {
              vY(YY)
            }))
          },
          onDragEnd: fY
        })), [AY, yY, DY, fY]),
        PY = (0, lY.useMemo)((() => {
          const YY = new WeakMap;
          return QY => {
            let bY = YY.get(QY);
            return void 0 === bY && (bY = LY({
              from: "shelf",
              badge: QY
            }), YY.set(QY, bY)), bY
          }
        }), [LY]);
      return {
        shelfBadge: YY => null !== QY && null !== YY.face.unlockedAt ? PY(YY) : void 0,
        slot: (YY, bY) => ({
          props: null === QY ? {} : {
            ...bY ? LY({
              from: "showcase",
              index: YY
            }) : {},
            ...eY(YY)
          },
          dragged: "showcase" === (null === HY || void 0 === HY ? void 0 : HY.from) && HY.index === YY,
          target: null !== KY(YY),
          over: qY === YY
        }),
        row: () => null === QY ? {} : {
          [oY]: GY("row"),
          onDragOver: YY => {
            YY.stopPropagation(), VY(null)
          },
          onDrop: YY => {
            YY.stopPropagation()
          }
        },
        off: () => null === QY ? {} : eY("off")
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);