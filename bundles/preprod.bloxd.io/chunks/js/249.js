export const id = 249;
export const ids = [247, 249];
export const modules = {
  39100: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => CU,
      e: () => PU,
      g: () => mU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(39140),
      VU = yU(39131),
      kU = yU(39156),
      MU = yU(1440),
      ZU = yU(39105),
      nU = yU(39149),
      TU = yU(1548);

    function hU(UU) {
      let {
        achievementKey: oU,
        unlockedAt: yU
      } = UU;
      const {
        t: qU,
        selectedLanguage: RU
      } = (0, MU.J)(), kU = (0, DU.k)(oU), hU = VU.g.getDefinition(oU);
      if (!kU || !hU) return null;
      const PU = null === yU ? hU.title : `${hU.title}\n${qU("achievements:unlockedOn",{date:(0,nU.d)(RU.code,yU)})}`;
      return (0, TU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: PU,
        children: (0, TU.jsx)(ZU.b, {
          scope: kU.scope,
          id: kU.name,
          locked: !1
        })
      })
    }

    function PU(UU) {
      let {
        unlock: oU
      } = UU;
      const {
        t: yU
      } = (0, MU.J)();
      return null !== oU.achKey ? (0, TU.jsx)(hU, {
        achievementKey: oU.achKey,
        unlockedAt: oU.achUnlockedAt
      }) : (0, TU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: yU("achievements:secretTitle"),
        children: (0, TU.jsx)(pU, {
          scope: oU.achScope
        })
      })
    }

    function pU(UU) {
      let {
        scope: oU
      } = UU;
      return (0, TU.jsx)(ZU.b, {
        scope: oU,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function mU(UU) {
      return VU.g.getKnownKeys(UU)
    }

    function CU(UU) {
      let {
        showcase: oU,
        compact: yU = !1,
        showsEmptySlots: qU = !1
      } = UU;
      const DU = mU(oU);
      return (0, TU.jsx)("div", {
        className: RU()("AchievementShowcaseBanner", {
          Compact: yU
        }),
        children: Array.from({
          length: qU ? kU.e : DU.length
        }, ((UU, oU) => {
          const qU = oU < DU.length ? DU[oU] : null,
            kU = null === qU ? null : VU.g.getDefinition(qU);
          return (0, TU.jsxs)("div", {
            className: RU()("AchievementShowcaseSlot", {
              Empty: null === kU
            }),
            children: [null !== qU && (0, TU.jsx)(hU, {
              achievementKey: qU,
              unlockedAt: null
            }), !yU && kU && (0, TU.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: kU.title
            })]
          }, null !== qU && void 0 !== qU ? qU : `empty${oU}`)
        }))
      })
    }
  },
  54064: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      PlayerProfileAchievements: () => rU,
      default: () => sU
    });
    yU(39094);
    var qU = yU(68),
      RU = yU(39184),
      DU = yU(1440),
      VU = yU(44394);
    const kU = 64;
    var MU = yU(1860),
      ZU = yU(1377),
      nU = yU(5495),
      TU = yU(39166);
    async function hU(UU) {
      const oU = await ZU.userContextManager.getCurrentUserContext(),
        yU = [];
      try {
        for (let qU = 0; qU < UU.length; qU += kU) {
          const RU = {
              achKeys: UU.slice(qU, qU + kU)
            },
            DU = await MU.b.makeSocialApiRequest("/social/claim-achievements", oU, RU, {
              retries: 0
            });
          if (yU.push(...DU.achClaimed), DU.achPass) {
            const {
              achPassSeasonId: UU,
              achPassXp: yU,
              achPassGainedXp: qU
            } = DU.achPass;
            nU.d.noteClaimedXp(oU, UU, yU, qU)
          }
        }
      } finally {
        (0, TU.f)()
      }
      return yU
    }
    var PU = yU(44357),
      pU = yU(44400),
      mU = yU(44363),
      CU = yU(39100),
      wU = yU(39149),
      KU = yU(39175),
      FU = yU(1799),
      eU = yU(1548);

    function lU(UU) {
      let {
        claim: oU,
        onClaim: yU
      } = UU;
      const {
        t: RU,
        selectedLanguage: VU
      } = (0, DU.J)(), kU = VU.code, [MU, ZU] = (0, qU.useState)(null), [nU, TU] = (0, qU.useState)(!1), hU = oU.keys.join(), PU = oU.keys.length, pU = PU > 0, mU = (0, wU.G)(RU, kU, oU.xp);
      let CU = null;
      if (oU.inGames > 0) {
        const UU = {
          count: oU.inGames.toLocaleString(kU)
        };
        CU = null === oU.inGameScope ? RU(pU ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", UU) : RU(pU ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...UU,
          game: (0, wU.q)(RU, oU.inGameScope)
        })
      }
      return (0, eU.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [PU > 0 && (0, eU.jsx)(FU.l, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: MU === hU,
          onClick: () => {
            ZU(hU), TU(!1), yU(oU.keys).catch((UU => {
              console.warn("Couldn't claim achievements", UU), TU(!0)
            })).finally((() => {
              ZU(null)
            }))
          },
          children: [1 === PU ? RU("achievements:profileClaimOne") : RU("achievements:profileClaimMany", {
            count: PU.toLocaleString(kU)
          }), ...null === mU ? [] : [mU]].join(" \xb7 ")
        }), nU && (0, eU.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: RU("achievements:claimFailed")
        }), null !== CU && (0, eU.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: CU
        })]
      })
    }

    function sU(UU) {
      let {
        player: oU,
        isOwnProfile: yU
      } = UU;
      const qU = (0, TU.g)((0, TU.c)(oU));
      return (0, eU.jsx)(rU, {
        state: qU,
        isOwnProfile: yU,
        onClaim: hU,
        onSeeAll: () => {
          (0, pU.c)(oU, yU ? PU.e : null)
        }
      })
    }

    function rU(UU) {
      var oU;
      let {
        state: yU,
        isOwnProfile: qU,
        onClaim: RU,
        onSeeAll: VU
      } = UU;
      const {
        t: kU
      } = (0, DU.J)(), MU = "loaded" === yU.status ? yU.response.achView : void 0;
      if (null === MU || MU && !(0, KU.q)(MU, qU)) return null;
      const ZU = "loaded" === yU.status && qU ? yU.response.achOwnClaimable : null;
      return (0, eU.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, eU.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: kU("achievements:tab")
        }), "loading" === yU.status && (0, eU.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === yU.status && (0, eU.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: kU("achievements:loadFailed")
        }), MU && ((null !== (oU = MU.achXp) && void 0 !== oU ? oU : 0) > 0 || (0, KU.n)(MU) ? (0, eU.jsx)(aU, {
          view: MU,
          isOwnProfile: qU,
          claim: ZU && (0, KU.h)(ZU),
          onClaim: RU,
          onSeeAll: VU
        }) : (0, eU.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: kU("achievements:noRecordYet")
        }))]
      })
    }

    function aU(UU) {
      var oU;
      let {
        view: yU,
        isOwnProfile: kU,
        claim: MU,
        onClaim: ZU,
        onSeeAll: nU
      } = UU;
      const {
        t: TU,
        selectedLanguage: hU
      } = (0, DU.J)(), [PU, pU] = (0, qU.useState)(!1), FU = (0, CU.g)(yU.achShowcase), sU = (0, KU.m)(yU), rU = (0, KU.l)(sU.length), aU = (0, KU.d)(yU);
      return (0, eU.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [RU.e && (0, eU.jsx)(VU.b, {
          level: (0, RU.i)(null !== (oU = yU.achXp) && void 0 !== oU ? oU : 0),
          totalXp: kU ? yU.achXp : void 0
        }), MU && (0, eU.jsx)(lU, {
          claim: MU,
          onClaim: ZU
        }), (FU.length > 0 || kU) && (0, eU.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, eU.jsx)(CU.c, {
            showcase: FU,
            showsEmptySlots: kU
          }), kU && 0 === FU.length && (0, eU.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: TU("achievements:showcaseHint")
          })]
        }), sU.length > 0 && (0, eU.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (PU ? sU : sU.slice(0, rU)).map((UU => (0, eU.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, eU.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, wU.q)(TU, UU.achScope)
            }), (0, eU.jsx)(mU.e, {
              value: UU.achUnlocked,
              target: UU.achTotal,
              compact: !0
            })]
          }, UU.achScope)))
        }), rU < sU.length && (0, eU.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": PU,
          onClick: () => {
            pU(!PU)
          },
          children: PU ? TU("achievements:showLess") : TU("achievements:moreGames", {
            count: (sU.length - rU).toLocaleString(hU.code)
          })
        }), aU.length > 0 && (0, eU.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, eU.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: TU("achievements:latest")
          }), aU.map(((UU, oU) => {
            var yU;
            return (0, eU.jsx)(CU.e, {
              unlock: UU
            }, null !== (yU = UU.achKey) && void 0 !== yU ? yU : `secret${oU}`)
          }))]
        }), (0, eU.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: nU,
          children: TU("achievements:seeAll")
        })]
      })
    }
  },
  39175: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => hU,
      h: () => MU,
      l: () => TU,
      m: () => ZU,
      n: () => VU,
      q: () => kU
    });
    var qU = yU(39131),
      RU = yU(39110),
      DU = yU(39140);

    function VU(UU) {
      return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
    }

    function kU(UU, oU) {
      var yU;
      return oU || (null !== (yU = UU.achXp) && void 0 !== yU ? yU : 0) > 0 || VU(UU)
    }

    function MU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qU.g;
      const yU = [],
        VU = [];
      let kU = 0;
      for (const qU of UU) {
        const UU = oU.getDefinition(qU);
        UU && (oU.isClaimableIn(qU, []) ? (yU.push(qU), kU += (0, RU.Z)(UU)) : VU.push((0, DU.k)(qU).scope))
      }
      if (0 === yU.length && 0 === VU.length) return null;
      const MU = new Set(VU);
      return {
        keys: yU,
        xp: kU,
        inGames: VU.length,
        inGameScope: 1 === MU.size ? [...MU][0] : null
      }
    }

    function ZU(UU) {
      return UU.achSets.filter((UU => UU.achScope !== RU.cb && UU.achUnlocked > 0)).sort(((UU, oU) => oU.achUnlocked - UU.achUnlocked || oU.achUnlocked / oU.achTotal - UU.achUnlocked / UU.achTotal))
    }
    const nU = 4;

    function TU(UU) {
      return UU > nU + 1 ? nU : UU
    }

    function hU(UU) {
      return UU.achRecent.filter((oU => null === oU.achKey || !UU.achShowcase.includes(oU.achKey)))
    }
  },
  36526: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => qU
    });
    const qU = 10
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);