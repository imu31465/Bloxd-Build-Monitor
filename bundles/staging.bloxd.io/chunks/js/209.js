export const id = 209;
export const ids = [209, 279];
export const modules = {
  40932: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => bO,
      i: () => tO,
      m: () => wO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(4226),
      nO = EO(40942),
      dO = EO(40964),
      BO = EO(1358),
      HO = EO(40940),
      QO = EO(40957),
      hO = EO(1265);

    function VO(OO) {
      let {
        achievementKey: yO,
        unlockedAt: EO
      } = OO;
      const {
        t: kO,
        selectedLanguage: LO
      } = (0, BO.B)(), dO = (0, zO.e)(yO), VO = nO.f.getDefinition(yO);
      if (!dO || !VO) return null;
      const tO = null === EO ? VO.title : `${VO.title}\n${kO("achievements:unlockedOn",{date:(0,QO.d)(LO.code,EO)})}`;
      return (0, hO.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: tO,
        children: (0, hO.jsx)(HO.d, {
          scope: dO.scope,
          id: dO.name,
          locked: !1
        })
      })
    }

    function tO(OO) {
      var yO;
      let {
        unlock: EO,
        onPick: kO
      } = OO;
      const {
        t: LO
      } = (0, BO.B)(), zO = null === EO.achKey ? null : nO.f.getDefinition(EO.achKey);
      if (null !== EO.achKey && !zO) return null;
      const dO = null !== EO.achKey ? (0, hO.jsx)(VO, {
        achievementKey: EO.achKey,
        unlockedAt: EO.achUnlockedAt
      }) : (0, hO.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: LO("achievements:secretTitle"),
        children: (0, hO.jsx)(gO, {
          scope: EO.achScope
        })
      });
      return kO ? (0, hO.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (yO = null === zO || void 0 === zO ? void 0 : zO.title) && void 0 !== yO ? yO : LO("achievements:secretTitle"),
        onClick: kO,
        children: dO
      }) : dO
    }

    function gO(OO) {
      let {
        scope: yO
      } = OO;
      return (0, hO.jsx)(HO.d, {
        scope: yO,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function wO(OO) {
      return nO.f.getKnownKeys(OO)
    }

    function bO(OO) {
      let {
        showcase: yO,
        compact: EO = !1,
        showsEmptySlots: kO = !1,
        onPick: zO
      } = OO;
      const BO = wO(yO);
      return (0, hO.jsx)("div", {
        className: LO()("AchievementShowcaseBanner", {
          Compact: EO
        }),
        children: Array.from({
          length: kO ? dO.d : BO.length
        }, ((OO, yO) => {
          const kO = yO < BO.length ? BO[yO] : null,
            dO = null === kO ? null : nO.f.getDefinition(kO),
            HO = (0, hO.jsxs)(hO.Fragment, {
              children: [null !== kO && (0, hO.jsx)(VO, {
                achievementKey: kO,
                unlockedAt: null
              }), !EO && dO && (0, hO.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: dO.title
              })]
            });
          return zO && null !== kO && dO ? (0, hO.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": dO.title,
            onClick: () => {
              zO(kO)
            },
            children: HO
          }, kO) : (0, hO.jsx)("div", {
            className: LO()("AchievementShowcaseSlot", {
              Empty: null === dO
            }),
            children: HO
          }, null !== kO && void 0 !== kO ? kO : `empty${yO}`)
        }))
      })
    }
  },
  54355: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO
    });
    var kO = EO(1358),
      LO = EO(1768),
      zO = EO(43298),
      nO = EO(40957),
      dO = EO(1265);

    function BO(OO) {
      let {
        claim: yO,
        onClaim: EO
      } = OO;
      const {
        t: BO,
        selectedLanguage: HO
      } = (0, kO.B)(), QO = HO.code, hO = (0, zO.k)(yO.keys.join()), VO = yO.keys.length, tO = VO > 0, gO = (0, nO.V)(BO, QO, yO.xp);
      let wO = null;
      if (yO.inGames > 0) {
        const OO = {
          count: yO.inGames.toLocaleString(QO)
        };
        wO = null === yO.inGameScope ? BO(tO ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", OO) : BO(tO ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...OO,
          game: (0, nO.x)(BO, yO.inGameScope)
        })
      }
      return (0, dO.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [VO > 0 && (0, dO.jsx)(LO.j, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: hO.claiming,
          onClick: () => {
            hO.send((() => EO(yO.keys)))
          },
          children: [1 === VO ? BO("achievements:profileClaimOne") : BO("achievements:profileClaimMany", {
            count: VO.toLocaleString(QO)
          }), ...null === gO ? [] : [gO]].join(" \xb7 ")
        }), hO.failed && (0, dO.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: BO("achievements:claimFailed")
        }), null !== wO && (0, dO.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: wO
        })]
      })
    }
  },
  40973: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => VO,
      f: () => BO,
      i: () => hO,
      j: () => HO,
      l: () => nO,
      n: () => dO
    });
    var kO = EO(40942),
      LO = EO(4230),
      zO = EO(4226);

    function nO(OO) {
      return OO.achRecent.length > 0 || OO.achSets.some((OO => OO.achUnlocked > 0))
    }

    function dO(OO, yO) {
      var EO;
      return yO || (null !== (EO = OO.achXp) && void 0 !== EO ? EO : 0) > 0 || nO(OO)
    }

    function BO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO.f;
      const EO = [],
        nO = [];
      let dO = 0;
      for (const kO of OO) {
        const OO = yO.getDefinition(kO);
        OO && (yO.isClaimableIn(kO, []) ? (EO.push(kO), dO += (0, LO.eb)(OO)) : nO.push((0, zO.e)(kO).scope))
      }
      if (0 === EO.length && 0 === nO.length) return null;
      const BO = new Set(nO);
      return {
        keys: EO,
        xp: dO,
        inGames: nO.length,
        inGameScope: 1 === BO.size ? [...BO][0] : null
      }
    }

    function HO(OO) {
      return OO.achSets.filter((OO => OO.achScope !== LO.ib && OO.achUnlocked > 0)).sort(((OO, yO) => yO.achUnlocked - OO.achUnlocked || yO.achUnlocked / yO.achTotal - OO.achUnlocked / OO.achTotal))
    }
    const QO = 4;

    function hO(OO) {
      return OO > QO + 1 ? QO : OO
    }

    function VO(OO) {
      return OO.achRecent.filter((yO => null === yO.achKey || !OO.achShowcase.includes(yO.achKey)))
    }
  },
  54360: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      LegacyPlayerProfileAchievements: () => fO,
      default: () => FO
    });
    EO(54343), EO(40928);
    var kO = EO(58),
      LO = EO(40977),
      zO = EO(1358),
      nO = EO(43362),
      dO = EO(43371),
      BO = EO(43368),
      HO = (EO(54350), EO(1631)),
      QO = EO(43279),
      hO = EO(44487),
      VO = EO(1461),
      tO = EO(40967),
      gO = EO(1265);

    function wO(OO) {
      let {
        player: yO,
        own: EO,
        openOnKey: kO
      } = OO;
      const LO = (0, tO.f)({
        ...(0, tO.c)(yO),
        achAll: !0
      });
      return (0, gO.jsx)(bO, {
        name: yO.name,
        state: LO,
        own: EO,
        openOnKey: kO
      })
    }

    function bO(OO) {
      let {
        name: yO,
        state: EO,
        own: kO = null,
        openOnKey: LO = null
      } = OO;
      const {
        t: dO
      } = (0, zO.B)(), HO = (0, QO.b)(), tO = "loaded" === EO.status ? EO.response : null, wO = (0, BO.g)(tO, kO), {
        snapshot: bO
      } = wO, DO = {
        claims: wO.claims,
        saveShowcase: wO.saveShowcase,
        rarities: HO,
        friends: null
      };
      return (0, gO.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, gO.jsx)(VO.c, {
          children: dO("achievements:playerAchievements", {
            name: yO
          })
        }), bO && (0, gO.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, gO.jsx)(nO.d, {
            level: bO.level
          })
        }), "loading" === EO.status && (0, gO.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === EO.status || tO && !bO) && (0, gO.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: dO("achievements:loadFailed")
        }), bO && (0, gO.jsx)(hO.d, {
          snapshot: bO,
          context: DO,
          openOnKey: LO
        })]
      })
    }
    var DO = EO(43330),
      UO = EO(40932),
      RO = EO(40957),
      KO = EO(40973),
      cO = EO(54355);

    function FO(OO) {
      let {
        player: yO,
        isOwnProfile: EO
      } = OO;
      const kO = (0, tO.f)((0, tO.c)(yO));
      return (0, gO.jsx)(fO, {
        state: kO,
        isOwnProfile: EO,
        onClaim: dO.c,
        onSeeAll: OO => {
          ! function(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            HO.NotificationProvider.showCustomPopup({
              body: (0, gO.jsx)(wO, {
                player: OO,
                own: yO,
                openOnKey: EO
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(yO, EO ? BO.b : null, OO)
        }
      })
    }

    function fO(OO) {
      var yO;
      let {
        state: EO,
        isOwnProfile: kO,
        onClaim: LO,
        onSeeAll: nO
      } = OO;
      const {
        t: dO
      } = (0, zO.B)(), BO = "loaded" === EO.status ? EO.response.achView : void 0;
      if (null === BO || BO && !(0, KO.n)(BO, kO)) return null;
      const HO = "loaded" === EO.status && kO ? EO.response.achOwnClaimable : null;
      return (0, gO.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, gO.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: dO("achievements:tab")
        }), "loading" === EO.status && (0, gO.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === EO.status && (0, gO.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: dO("achievements:loadFailed")
        }), BO && ((null !== (yO = BO.achXp) && void 0 !== yO ? yO : 0) > 0 || (0, KO.l)(BO) ? (0, gO.jsx)(GO, {
          view: BO,
          isOwnProfile: kO,
          claim: HO && (0, KO.f)(HO),
          onClaim: LO,
          onSeeAll: nO
        }) : (0, gO.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: dO("achievements:noRecordYet")
        }))]
      })
    }

    function GO(OO) {
      var yO;
      let {
        view: EO,
        isOwnProfile: dO,
        claim: BO,
        onClaim: HO,
        onSeeAll: QO
      } = OO;
      const {
        t: hO,
        selectedLanguage: VO
      } = (0, zO.B)(), [tO, wO] = (0, kO.useState)(!1), bO = (0, UO.m)(EO.achShowcase), FO = (0, KO.j)(EO), fO = (0, KO.i)(FO.length), GO = (0, KO.e)(EO);
      return (0, gO.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [LO.b && (0, gO.jsx)(nO.d, {
          level: (0, LO.j)(null !== (yO = EO.achXp) && void 0 !== yO ? yO : 0),
          totalXp: dO ? EO.achXp : void 0
        }), BO && (0, gO.jsx)(cO.e, {
          claim: BO,
          onClaim: HO
        }), (bO.length > 0 || dO) && (0, gO.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, gO.jsx)(UO.e, {
            showcase: bO,
            showsEmptySlots: dO,
            onPick: QO
          }), dO && 0 === bO.length && (0, gO.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: hO("achievements:showcaseHint")
          })]
        }), FO.length > 0 && (0, gO.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (tO ? FO : FO.slice(0, fO)).map((OO => (0, gO.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, gO.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, RO.x)(hO, OO.achScope)
            }), (0, gO.jsx)(DO.b, {
              value: OO.achUnlocked,
              target: OO.achTotal,
              compact: !0
            })]
          }, OO.achScope)))
        }), fO < FO.length && (0, gO.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": tO,
          onClick: () => {
            wO(!tO)
          },
          children: tO ? hO("achievements:showLess") : hO("achievements:moreGames", {
            count: (FO.length - fO).toLocaleString(VO.code)
          })
        }), GO.length > 0 && (0, gO.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, gO.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: hO("achievements:latest")
          }), GO.map(((OO, yO) => {
            var EO;
            return (0, gO.jsx)(UO.i, {
              unlock: OO,
              onPick: () => {
                QO(OO.achKey)
              }
            }, null !== (EO = OO.achKey) && void 0 !== EO ? EO : `secret${yO}`)
          }))]
        }), (0, gO.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            QO(null)
          },
          children: hO("achievements:seeAll")
        })]
      })
    }
  },
  11824: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      g: () => BO
    });
    var kO = EO(21),
      LO = EO(1611),
      zO = EO(92);
    const nO = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function dO() {
      return (0, zO.isMobile)() && "function" === typeof navigator.vibrate
    }
    const BO = new class {
      constructor(OO) {
        this.deps = OO, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(OO, yO) {
        var EO;
        if (!this.deps.enabled()) return;
        const kO = nO[OO],
          LO = null !== yO && void 0 !== yO ? yO : kO.pattern;
        if (null === LO) return void console.warn("No vibration pattern for", OO);
        const zO = this.deps.now();
        zO - this.lastAnyAt < 40 && kO.priority < this.playingPriority || zO - (null !== (EO = this.lastAt.get(OO)) && void 0 !== EO ? EO : -1 / 0) < kO.minGapMs || zO < this.playingUntil && kO.priority < this.playingPriority || (this.lastAt.set(OO, zO), this.lastAnyAt = zO, this.playingUntil = zO + LO.reduce(((OO, yO) => OO + yO), 0), this.playingPriority = kO.priority, this.deps.vibrate(LO))
      }
    }({
      vibrate: OO => {
        navigator.vibrate([...OO])
      },
      now: () => performance.now(),
      enabled: () => dO() && kO.e.get("isTouchScreen") && kO.e.get("clientEscMenuOptions").vibration && !(0, LO.f)()
    })
  },
  38300: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    const kO = 10
  },
  54350: () => {},
  54343: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);