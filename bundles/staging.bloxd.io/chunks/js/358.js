export const id = 358;
export const ids = [358];
export const modules = {
  44963: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => rj
    });
    var nU = eU(70),
      FU = eU(91),
      OU = eU(1406),
      pU = eU.n(OU),
      KU = eU(4538),
      TU = eU(42054),
      wU = eU(1527),
      qU = eU(4599),
      uU = eU(39164),
      AU = eU(7195),
      lU = eU(44969),
      JU = eU(44603),
      WU = eU(1979),
      aU = eU(1863),
      zU = eU(1899),
      fU = eU(44973),
      tU = eU(44594),
      HU = eU(763),
      DU = eU(144);
    const RU = 5;

    function LU(UU, jU) {
      return null !== jU && UU.achName.toLowerCase() === jU.toLowerCase()
    }
    var SU = eU(5618),
      cU = eU(5010),
      NU = eU(1468),
      XU = eU(2246),
      oU = eU(44982),
      EU = eU(1435);

    function BU(UU) {
      let {
        friends: jU,
        achievementKey: eU,
        companion: FU
      } = UU;
      const {
        t: OU,
        selectedLanguage: KU
      } = (0, wU.P)(), {
        userContext: TU
      } = (0, NU.b)(), [qU, uU] = (0, nU.useState)(null), [AU, lU] = (0, nU.useState)(null), JU = (0, nU.useRef)(!0);
      (0, nU.useEffect)((() => (JU.current = !0, () => {
        JU.current = !1
      })), []);
      const WU = function(UU, jU, eU) {
        const nU = (0, DU.c)(UU.achHeld, jU);
        if (!nU) return null;
        const FU = nU.achNamed.map((jU => UU.achFriends[jU]));
        null !== nU.achWith && (FU.push(UU.achFriends[nU.achWith]), FU.sort(((UU, jU) => UU.achName.localeCompare(jU.achName))));
        const OU = UU => LU(UU, eU),
          pU = FU.some(OU),
          KU = pU ? nU.achCount - 1 : nU.achCount;
        return 0 === KU ? null : {
          count: KU,
          named: FU.filter((UU => !OU(UU))).slice(0, RU),
          others: pU
        }
      }(jU, eU, FU);
      if (!WU) return null;
      const aU = (null === qU || void 0 === qU ? void 0 : qU.key) === eU ? function(UU, jU) {
          return UU.filter((UU => !LU(UU, jU)))
        }(qU.friends, FU) : null,
        fU = aU && aU.length > 0 ? aU : null,
        tU = null !== fU && void 0 !== fU ? fU : WU.named,
        HU = fU ? 0 : WU.count - WU.named.length,
        SU = fU ? fU.length : WU.count;
      return (0, EU.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, EU.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, EU.jsx)(zU.c, {
            name: "user-group"
          }), ZU(OU, SU.toLocaleString(KU.code), 1 === SU, WU.others)]
        }), tU.length > 0 && (0, EU.jsxs)("span", {
          className: pU()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== fU
          }),
          children: [tU.map((UU => (0, EU.jsx)(rU, {
            friend: UU
          }, UU.achName))), HU > 0 && (0, EU.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: AU === eU,
            onClick: () => {
              if (AU === eU) return;
              const UU = eU;
              lU(UU), (0, oU.e)(TU, UU).then((jU => {
                JU.current && jU && jU.length > 0 && uU({
                  key: UU,
                  friends: jU
                })
              })).catch((UU => {
                console.error("Failed to load an achievement's friends", UU), JU.current && XU.h.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                JU.current && lU((jU => jU === UU ? null : jU))
              }))
            },
            children: OU("achievements:friendsMore", {
              count: HU.toLocaleString(KU.code)
            })
          })]
        })]
      })
    }

    function ZU(UU, jU, eU, nU) {
      return nU ? eU ? UU("achievements:otherFriendsHaveOne") : UU("achievements:otherFriendsHaveMany", {
        count: jU
      }) : eU ? UU("achievements:friendsHaveOne") : UU("achievements:friendsHaveMany", {
        count: jU
      })
    }

    function rU(UU) {
      let {
        friend: jU
      } = UU;
      const eU = (0, nU.useRef)(null);
      return (0, nU.useEffect)((() => () => {
        cU.c.release(eU)
      }), []), (0, EU.jsx)("button", {
        ref: eU,
        type: "button",
        className: "AchievementFriendName",
        [cU.e]: !0,
        onClick: () => {
          const UU = (0, SU.e)(jU.achName);
          cU.c.toggle(eU, {
            playerSocialPreview: null !== UU && void 0 !== UU ? UU : YU(jU),
            isFriend: !0,
            showLocation: void 0 !== UU,
            anchor: eU.current
          })
        },
        children: jU.achName
      })
    }

    function YU(UU) {
      return {
        isError: !1,
        name: UU.achName,
        urlId: UU.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: HU.e,
        location: {
          status: "offline"
        }
      }
    }
    var IU = eU(38888),
      GU = eU(44596),
      hU = eU(44990),
      VU = eU(44582),
      yU = eU(44614),
      iU = eU(42045),
      gU = eU(1621);

    function QU(UU) {
      let {
        badge: jU,
        snapshot: eU,
        context: FU,
        shownKey: OU,
        onShowTier: KU,
        onClose: TU,
        nowMs: qU
      } = UU;
      const {
        t: uU,
        selectedLanguage: lU
      } = (0, wU.P)(), aU = (0, JU.z)(jU, OU), HU = (0, JU.u)(jU, aU), DU = null === aU.unlockedAt, RU = (0, iU.h)(uU, aU), LU = DU ? aU : jU.next, SU = null === LU || null === LU.countsIn || LU.hidden ? null : (0, iU.e)(uU, LU.countsIn, LU.scope, LU.countsInMaxPerMinute), cU = FU.rarities.get(aU.key), NU = DU || aU.toClaim ? (0, iU.O)(uU, lU.code, aU.xp) : null, XU = (0, GU.k)(uU, lU.code, aU, qU), oU = (0, nU.useRef)(null), ZU = (0, nU.useRef)(null), {
        after: rU
      } = (0, AU.f)(oU, "y", aU.key), YU = (0, nU.useRef)(!0);
      return (0, nU.useEffect)((() => {
        var UU;
        null === OU || YU.current || (null === (UU = ZU.current) || void 0 === UU || UU.focus());
        YU.current = !1
      }), [OU]), (0, EU.jsxs)(gU.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: oU,
        className: pU()("AchievementCabinetDetail", (0, tU.d)(aU.difficulty), {
          MoreBelow: rU
        }),
        children: [(0, EU.jsx)(WU.T, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: uU("notifications:close"),
          onClick: TU,
          children: (0, EU.jsx)(zU.c, {
            name: "xmark"
          })
        }), (0, EU.jsxs)("div", {
          ref: ZU,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, EU.jsx)(IU.c, {
            className: "AchievementCabinetDetailIcon",
            scope: aU.scope,
            id: aU.id,
            locked: DU,
            hidden: aU.hidden
          }), (0, EU.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, EU.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, iU.B)(uU, aU)
            }), (0, EU.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, EU.jsx)("span", {
                children: (0, iU.t)(uU, aU.scope)
              }), aU.tier && (0, EU.jsx)("span", {
                children: (0, iU.w)(uU, aU.tier)
              }), (0, EU.jsx)(tU.b, {
                difficulty: aU.difficulty
              }), null !== NU && (0, EU.jsx)("span", {
                children: NU
              }), aU.toClaim && (0, EU.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: uU("achievements:toClaimTag")
              }), null !== XU && (0, EU.jsx)("span", {
                children: XU
              })]
            })]
          })]
        }), (RU || null !== SU) && (0, EU.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [RU, null !== SU && (0, EU.jsx)(kU, {
            text: SU
          })]
        }), (0, EU.jsx)(CU, {
          view: aU
        }), cU && (0, EU.jsx)(yU.e, {
          rarity: cU
        }), null !== aU.companion && (0, EU.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, EU.jsx)(zU.c, {
            name: "user-group"
          }), uU("achievements:earnedWith", {
            name: aU.companion
          })]
        }), FU.friends && (0, EU.jsx)(BU, {
          friends: FU.friends,
          achievementKey: aU.key,
          companion: aU.companion
        }), (FU.claims || FU.saveShowcase) && (0, EU.jsxs)("div", {
          className: pU()("AchievementCabinetDetailActions", {
            Hidden: DU
          }),
          children: [FU.claims && (0, EU.jsx)(fU.h, {
            badge: jU,
            claims: FU.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== jU.face.unlockedAt && FU.saveShowcase && (0, EU.jsx)(sU, {
            badge: jU,
            snapshot: eU,
            save: FU.saveShowcase
          })]
        }), HU.length > 0 && (0, EU.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: HU.map((UU => (0, EU.jsx)("li", {
            children: (0, EU.jsx)(mU, {
              view: UU,
              next: UU === jU.next,
              onPick: () => {
                KU(UU.key)
              }
            })
          }, UU.key)))
        })]
      })
    }

    function CU(UU) {
      let {
        view: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: nU
      } = (0, wU.P)();
      return null !== jU.unlockedAt ? (0, EU.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: jU.undated ? eU("achievements:earned") : eU("achievements:unlockedOn", {
          date: (0, iU.b)(nU.code, jU.unlockedAt)
        })
      }) : jU.hidden ? (0, EU.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: eU("achievements:secretProgress")
      }) : jU.progress && (0, EU.jsx)(VU.e, {
        value: jU.progress.value,
        target: jU.progress.target
      })
    }

    function mU(UU) {
      let {
        view: jU,
        next: eU,
        onPick: nU
      } = UU;
      const {
        t: FU,
        selectedLanguage: OU
      } = (0, wU.P)(), KU = null === jU.unlockedAt, TU = KU ? (0, iU.O)(FU, OU.code, jU.xp) : jU.undated ? FU("achievements:earned") : (0, iU.b)(OU.code, jU.unlockedAt);
      return (0, EU.jsxs)("button", {
        type: "button",
        className: pU()("AchievementCabinetTier", (0, tU.d)(jU.difficulty), {
          Locked: KU,
          Next: eU
        }),
        onClick: nU,
        children: [(0, EU.jsx)(IU.c, {
          scope: jU.scope,
          id: jU.id,
          locked: KU,
          hidden: jU.hidden,
          lockBadge: !1
        }), (0, EU.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, EU.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, EU.jsx)("span", {
              children: (0, iU.B)(FU, jU)
            }), (0, EU.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, EU.jsx)(tU.b, {
                difficulty: jU.difficulty
              }), null !== TU && (0, EU.jsxs)("span", {
                children: [TU, jU.toClaim && (0, EU.jsxs)(EU.Fragment, {
                  children: [" \xb7 ", (0, EU.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: FU("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, EU.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, iU.h)(FU, jU)
          }), eU && (0, EU.jsx)(CU, {
            view: jU
          })]
        })]
      })
    }

    function kU(UU) {
      let {
        text: jU
      } = UU;
      return (0, EU.jsx)(aU.f, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, EU.jsx)("div", {
          className: "CircleInfoTooltip",
          children: jU
        }),
        children: (0, EU.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": jU,
          children: (0, EU.jsx)(zU.c, {
            name: "circle-question"
          })
        })
      })
    }

    function sU(UU) {
      let {
        badge: jU,
        snapshot: eU,
        save: FU
      } = UU;
      const {
        t: OU
      } = (0, wU.P)(), [pU, KU] = (0, nU.useState)(!1), qU = (0, hU.g)(), [uU, AU] = (0, nU.useState)(null), lU = UU => (0, JU.e)(jU, UU), fU = eU.showcase.some(lU), tU = !fU && eU.showcase.length >= TU.f;
      return (0, EU.jsxs)(EU.Fragment, {
        children: [(0, EU.jsx)(aU.f, {
          tooltipInner: OU("achievements:showcaseFull"),
          hideTooltip: !tU,
          children: (0, EU.jsxs)(WU.Z, {
            className: "AchievementCabinetDetailAction",
            active: fU,
            disabled: tU || pU || qU,
            onClick: () => {
              const UU = jU.face.key;
              KU(!0), AU(null), FU(fU ? eU.showcase.filter((UU => !lU(UU))) : [...eU.showcase, UU]).catch((jU => {
                console.warn("Couldn't save the achievement showcase", jU), AU(UU)
              })).finally((() => {
                KU(!1)
              }))
            },
            children: [(0, EU.jsx)(zU.c, {
              name: "star"
            }), OU(fU ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), uU === jU.face.key && (0, EU.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: OU("achievements:showcaseFailed")
        })]
      })
    }
    var bU = eU(474);
    const MU = (0, nU.memo)((function(UU) {
      let {
        badge: jU,
        rarities: eU,
        picked: nU,
        onPick: FU,
        dragProps: OU,
        endsIn: KU = null,
        caption: TU = null
      } = UU;
      const {
        t: qU,
        selectedLanguage: uU
      } = (0, wU.P)(), {
        face: AU
      } = jU, lU = jU.tiers.length > 1, WU = eU.get(AU.key), aU = (0, JU.n)(jU), zU = null !== aU, fU = [(0, iU.B)(qU, AU), ...WU ? [(0, iU.q)(qU, uU.code, WU)] : [], ...zU ? [qU("achievements:toClaimTag")] : [], ...KU ? [(0, iU.m)(qU, uU.code, KU)] : [], ...null !== TU ? [TU] : []].join(" \xb7 ");
      return (0, EU.jsxs)("button", {
        ...OU,
        type: "button",
        className: pU()("AchievementCabinetBadge", {
          Picked: nU,
          ToClaim: zU
        }),
        "aria-pressed": nU,
        title: fU,
        onClick: UU => {
          FU(jU.key, UU.currentTarget)
        },
        children: [(0, EU.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, EU.jsx)(IU.c, {
            scope: AU.scope,
            id: AU.id,
            locked: null === AU.unlockedAt,
            hidden: AU.hidden,
            lockBadge: !1
          }), aU && (0, EU.jsx)("span", {
            className: pU()("AchievementCabinetBadgeClaim", {
              Here: aU.here
            })
          }), KU && (0, EU.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, iU.z)(qU, uU.code, KU)
          }), lU && (0, EU.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: jU.tiers.map((UU => (0, EU.jsx)("span", {
              className: pU()("AchievementCabinetBadgeTier", {
                Earned: null !== UU.unlockedAt,
                ToClaim: UU.toClaim
              })
            }, UU.key)))
          })]
        }), null !== TU && (0, EU.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: TU
        })]
      })
    }), xU);

    function xU(UU, jU) {
      let {
        endsIn: eU = null,
        ...nU
      } = UU, {
        endsIn: FU = null,
        ...OU
      } = jU;
      return (0, bU.od)(nU, OU) && (0, bU.od)(eU, FU)
    }
    var vU = eU(44606);

    function PU(UU) {
      let {
        snapshot: jU,
        set: eU,
        badges: nU,
        summary: FU,
        retiresAtMs: OU,
        nowMs: KU,
        rarities: TU,
        picked: qU,
        onPick: uU,
        dragProps: AU,
        sectionRef: lU
      } = UU;
      const {
        t: JU,
        selectedLanguage: WU
      } = (0, wU.P)(), aU = WU.code, fU = (0, vU.o)(jU, eU.scope), tU = null === OU || FU.mastered ? null : (0, GU.c)(OU, KU), HU = JU("achievements:toClaim", {
        count: FU.toClaim.toLocaleString(aU)
      });
      return (0, EU.jsxs)("section", {
        ref: lU,
        className: "AchievementCabinetShelf",
        children: [(0, EU.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [FU.mastered && (0, EU.jsx)(zU.c, {
            name: "crown"
          }), (0, EU.jsx)("span", {
            children: (0, iU.t)(JU, eU.scope)
          }), fU > 0 && (0, EU.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === fU ? JU("achievements:secretsEarnedOne") : JU("achievements:secretsEarnedMany", {
              count: fU.toLocaleString(aU)
            })
          }), tU && (0, EU.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, iU.m)(JU, aU, tU)
          }), (0, EU.jsx)("span", {
            className: pU()("AchievementCabinetShelfCount", {
              Mastered: FU.mastered
            }),
            children: JU("achievements:unlockedCount", {
              unlocked: FU.unlocked,
              total: FU.total
            })
          }), FU.toClaim > 0 && (0, EU.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: HU,
            "aria-label": HU,
            children: FU.toClaim.toLocaleString(aU)
          })]
        }), (0, EU.jsx)(gU.c, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: nU.map((UU => {
            const jU = (0, GU.f)(UU, KU);
            return (0, EU.jsx)(MU, {
              badge: UU,
              rarities: TU,
              picked: UU === qU,
              onPick: uU,
              dragProps: AU(UU),
              endsIn: null === jU || jU === OU ? null : (0, GU.c)(jU, KU)
            }, UU.key)
          }))
        })]
      })
    }

    function dU(UU) {
      let {
        groups: jU,
        rarities: eU,
        picked: nU,
        onPick: FU,
        dragProps: OU
      } = UU;
      const {
        t: pU,
        selectedLanguage: KU
      } = (0, wU.P)();
      return (0, EU.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, EU.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, EU.jsx)("span", {
            children: pU("achievements:limitedTime")
          })
        }), jU.map((UU => {
          var jU;
          let {
            set: TU,
            badges: wU
          } = UU;
          return (0, EU.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [TU && (0, EU.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, iU.t)(pU, TU.scope)
            }), (0, EU.jsx)(gU.c, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: wU.map((UU => {
                const jU = (0, GU.o)(UU.face.definition);
                return (0, EU.jsx)(MU, {
                  badge: UU,
                  rarities: eU,
                  picked: UU === nU,
                  onPick: FU,
                  dragProps: OU(UU),
                  caption: null === jU ? null : (0, iU.c)(KU.code, jU)
                }, UU.key)
              }))
            })]
          }, null !== (jU = null === TU || void 0 === TU ? void 0 : TU.scope) && void 0 !== jU ? jU : "")
        }))]
      })
    }
    var Uj = eU(44994),
      jj = eU(39166);

    function ej(UU) {
      let {
        tabs: jU,
        onPick: eU
      } = UU;
      const FU = (0, nU.useRef)(null),
        OU = jU.map((UU => UU.value)).join(),
        {
          before: KU,
          after: TU
        } = (0, AU.f)(FU, "x", OU),
        wU = (UU, jU) => {
          const eU = FU.current,
            nU = UU * eU.clientWidth * .75,
            OU = (0, AU.b)(eU, "x", eU.scrollLeft + nU),
            pU = UU < 0 ? eU.firstElementChild : eU.lastElementChild;
          (UU < 0 ? !OU.before : !OU.after) && pU instanceof HTMLElement && document.activeElement === jU && jU.matches(":focus-visible") && pU.focus({
            preventScroll: !0
          }), eU.scrollBy({
            left: nU,
            behavior: "smooth"
          })
        };
      return (0, EU.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [KU && (0, EU.jsx)(nj, {
          direction: -1,
          onClick: wU
        }), (0, EU.jsx)("div", {
          ref: FU,
          className: pU()("AchievementSetPicker", {
            FadeBefore: KU,
            FadeAfter: TU
          }),
          children: jU.map((UU => (0, EU.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: WU.fb,
            onClick: () => {
              eU(UU.value)
            },
            children: [(0, EU.jsx)(jj.d, {
              icon: UU.icon
            }), UU.label]
          }, UU.value)))
        }), TU && (0, EU.jsx)(nj, {
          direction: 1,
          onClick: wU
        })]
      })
    }

    function nj(UU) {
      let {
        direction: jU,
        onClick: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return (0, EU.jsx)("button", {
        type: "button",
        className: pU()("AchievementSetPickerArrow", jU < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": nU(jU < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: UU => {
          eU(jU, UU.currentTarget)
        },
        children: (0, EU.jsx)(zU.c, {
          name: jU < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var Fj = eU(45e3);

    function Oj(UU, jU, eU) {
      const nU = [...UU];
      return eU < nU.length ? [nU[jU], nU[eU]] = [nU[eU], nU[jU]] : nU.push(...nU.splice(jU, 1)), nU
    }

    function pj(UU, jU, eU) {
      let nU;
      if ("shelf" === jU.from) {
        if (null === jU.badge.face.unlockedAt || "off" === eU) return null;
        nU = function(UU, jU, eU) {
          const nU = UU.findIndex((UU => (0, JU.e)(jU, UU))),
            FU = [...UU];
          return -1 !== nU ? (FU[nU] = jU.face.key, Oj(FU, nU, eU)) : (eU < FU.length ? FU[eU] = jU.face.key : FU.push(jU.face.key), FU)
        }(UU, jU.badge, eU)
      } else {
        if (jU.index < 0 || jU.index >= UU.length) return null;
        const {
          index: FU
        } = jU;
        nU = "off" === eU ? UU.filter(((UU, jU) => jU !== FU)) : Oj(UU, FU, eU)
      }
      return nU.length === UU.length && nU.every(((jU, eU) => jU === UU[eU])) || nU.length > TU.f ? null : nU
    }
    const Kj = 400,
      Tj = 8,
      wj = 24,
      qj = 48,
      uj = .84,
      Aj = 50,
      lj = "data-achievement-drop",
      Jj = {
        phase: "idle"
      },
      Wj = {
        type: "none"
      };

    function aj(UU, jU) {
      return {
        state: UU,
        effect: jU
      }
    }

    function zj(UU) {
      return aj(Jj, "dragging" === UU.phase ? {
        type: "cancel"
      } : "pending" === UU.phase ? {
        type: "release"
      } : Wj)
    }

    function fj(UU, jU, eU) {
      return Math.hypot(jU - UU.startX, eU - UU.startY) > Tj
    }

    function tj(UU) {
      return String(UU)
    }
    var Hj = eU(13099);
    const Dj = 600,
      Rj = 150;

    function Lj(UU, jU) {
      var eU, nU, FU;
      return "off" === (FU = null === (eU = document.elementFromPoint(UU, jU)) || void 0 === eU || null === (nU = eU.closest(`[${lj}]`)) || void 0 === nU ? void 0 : nU.getAttribute(lj)) || "row" === FU ? FU : null !== FU && void 0 !== FU && /^\d+$/.test(FU) ? Number(FU) : null
    }

    function Sj(UU) {
      const jU = new AbortController;
      window.addEventListener("click", (eU => {
        eU.target instanceof Node && UU.contains(eU.target) && (eU.preventDefault(), eU.stopPropagation()), jU.abort()
      }), {
        capture: !0,
        signal: jU.signal
      }), setTimeout((() => {
        jU.abort()
      }), Dj)
    }

    function cj(UU, jU, eU, nU, FU, OU, pU) {
      let KU, TU = Jj,
        wU = 0,
        qU = 0,
        uU = null,
        AU = {
          x: UU.clientX,
          y: UU.clientY
        },
        lU = !1,
        JU = !1;
      const WU = new AbortController,
        aU = UU.target instanceof Node && UU.target !== jU ? UU.target : null;
      null === aU || void 0 === aU || aU.addEventListener("touchmove", FU, {
        passive: !1,
        signal: WU.signal
      });
      const zU = () => {
          if (null === uU) return null;
          const UU = (jU = AU.x, eU = AU.y, nU = uU.height, {
            x: jU,
            y: eU - wj - nU / 2
          });
          var jU, eU, nU;
          uU.moveTo(UU.x, UU.y);
          const FU = Lj(UU.x, UU.y);
          return JU = "number" === typeof FU || "row" === FU, "row" === FU ? null : FU
        },
        fU = (UU, jU) => {
          AU = {
            x: UU,
            y: jU
          }, OU().over(eU, zU())
        },
        tU = UU => {
          const jU = UU - qU;
          if (qU = UU, wU = requestAnimationFrame(tU), null === nU || !lU || JU) return;
          const eU = nU.getBoundingClientRect(),
            FU = nU.scrollTop;
          nU.scrollTop += function(UU, jU, eU, nU) {
            const FU = Math.min(qj, (eU - jU) / 3);
            if (FU <= 0) return 0;
            const OU = UU < jU + FU ? -(jU + FU - UU) : UU > eU - FU ? UU - (eU - FU) : 0;
            if (0 === OU) return 0;
            const pU = Math.ceil(uj * Math.min(nU, Aj) * Math.min(1, Math.abs(OU) / FU));
            return Math.sign(OU) * pU
          }(AU.y, eU.top, eU.bottom, jU), nU.scrollTop !== FU && fU(AU.x, AU.y)
        },
        HU = UU => {
          var eU;
          clearTimeout(KU), cancelAnimationFrame(wU), WU.abort(), null === (eU = uU) || void 0 === eU || eU.remove(), uU = null, UU && Sj(jU), pU()
        },
        DU = UU => {
          switch (UU.type) {
            case "none":
              return;
            case "wait":
              return void(KU = setTimeout((() => {
                RU({
                  type: "hold"
                })
              }), Kj));
            case "release":
              return void HU(!1);
            case "pickUp":
              return Hj.h.play("badgePickedUp"), uU = function(UU) {
                var jU, eU;
                const nU = null !== (jU = UU.querySelector(".AchievementIcon")) && void 0 !== jU ? jU : UU,
                  FU = document.createElement("div");
                FU.className = "AchievementShowcaseTouchDragBadge", FU.style.fontSize = getComputedStyle(UU).fontSize, FU.append(nU.cloneNode(!0)), (null !== (eU = UU.closest(".AchievementCabinetView")) && void 0 !== eU ? eU : document.body).append(FU);
                const OU = FU.getBoundingClientRect();
                return {
                  height: OU.height,
                  moveTo: (UU, jU) => {
                    FU.style.transform = `translate(${UU-OU.left-OU.width/2}px, ${jU-OU.top-OU.height/2}px)`
                  },
                  remove: () => {
                    FU.remove()
                  }
                }
              }(jU), OU().pickUp(eU), fU(UU.x, UU.y), void(wU = requestAnimationFrame((UU => {
                qU = UU, tU(UU)
              })));
            case "drag":
              return lU = UU.moved, void fU(UU.x, UU.y);
            case "drop": {
              AU = {
                x: UU.x,
                y: UU.y
              };
              const jU = zU();
              return HU(!0), void OU().drop(eU, jU)
            }
            case "cancel":
              return HU(!0), void OU().cancel();
            case "tap":
              return HU(!1), OU().cancel(), jU.click(), void Sj(jU)
          }
        },
        RU = UU => {
          const jU = function(UU, jU) {
            switch (jU.type) {
              case "press": {
                if ("idle" !== UU.phase) return aj(UU, Wj);
                const {
                  pointerId: eU,
                  x: nU,
                  y: FU
                } = jU;
                return aj({
                  phase: "pending",
                  pointerId: eU,
                  startX: nU,
                  startY: FU,
                  x: nU,
                  y: FU
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === UU.phase || jU.pointerId === UU.pointerId ? aj(UU, Wj) : zj(UU);
              case "move": {
                if ("idle" === UU.phase || jU.pointerId !== UU.pointerId) return aj(UU, Wj);
                const {
                  x: eU,
                  y: nU
                } = jU;
                if ("pending" === UU.phase) return fj(UU, eU, nU) ? zj(UU) : aj({
                  ...UU,
                  x: eU,
                  y: nU
                }, Wj);
                const FU = UU.moved || fj(UU, eU, nU);
                return aj({
                  ...UU,
                  moved: FU
                }, {
                  type: "drag",
                  x: eU,
                  y: nU,
                  moved: FU
                })
              }
              case "hold":
                return "pending" !== UU.phase ? aj(UU, Wj) : aj({
                  phase: "dragging",
                  pointerId: UU.pointerId,
                  startX: UU.startX,
                  startY: UU.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: UU.x,
                  y: UU.y
                });
              case "up":
                return "idle" === UU.phase || jU.pointerId !== UU.pointerId ? aj(UU, Wj) : "pending" === UU.phase ? aj(Jj, {
                  type: "release"
                }) : aj(Jj, UU.moved || fj(UU, jU.x, jU.y) ? {
                  type: "drop",
                  x: jU.x,
                  y: jU.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === UU.phase || void 0 !== jU.pointerId && jU.pointerId !== UU.pointerId ? aj(UU, Wj) : zj(UU)
            }
          }(TU, UU);
          TU = jU.state, DU(jU.effect)
        },
        {
          signal: LU
        } = WU;
      return window.addEventListener("pointerdown", (UU => {
        RU({
          type: "pointerDown",
          pointerId: UU.pointerId
        })
      }), {
        capture: !0,
        signal: LU
      }), window.addEventListener("pointermove", (UU => {
        RU({
          type: "move",
          pointerId: UU.pointerId,
          x: UU.clientX,
          y: UU.clientY
        })
      }), {
        signal: LU
      }), window.addEventListener("pointerup", (UU => {
        RU({
          type: "up",
          pointerId: UU.pointerId,
          x: UU.clientX,
          y: UU.clientY
        })
      }), {
        signal: LU
      }), window.addEventListener("pointercancel", (UU => {
        RU({
          type: "cancel",
          pointerId: UU.pointerId
        })
      }), {
        signal: LU
      }), window.addEventListener("contextmenu", (UU => {
        UU.preventDefault()
      }), {
        capture: !0,
        signal: LU
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && RU({
          type: "cancel"
        })
      }), {
        signal: LU
      }), window.addEventListener("blur", (() => {
        RU({
          type: "cancel"
        })
      }), {
        signal: LU
      }), RU({
        type: "press",
        pointerId: UU.pointerId,
        x: UU.clientX,
        y: UU.clientY
      }), {
        dispatch: RU,
        dragging: () => "dragging" === TU.phase
      }
    }

    function Nj(UU, jU, eU) {
      const [FU, OU] = (0, nU.useState)(null), [pU, KU] = (0, nU.useState)(null), [TU, wU] = (0, nU.useState)((() => window.matchMedia("(pointer: fine)").matches)), qU = (0, nU.useRef)(void 0), uU = (0, nU.useCallback)((() => {
        clearTimeout(qU.current), OU(null), KU(null)
      }), []), AU = function(UU, jU) {
        const eU = (0, nU.useRef)(jU);
        eU.current = jU;
        const FU = (0, nU.useRef)(null),
          OU = (0, nU.useCallback)((() => {
            var UU;
            null === (UU = FU.current) || void 0 === UU || UU.dispatch({
              type: "cancel"
            })
          }), []);
        (0, nU.useEffect)((() => OU), [OU]);
        const pU = (0, nU.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, nU.useEffect)((() => {
          const jU = UU.current;
          if (null === jU) return;
          const eU = new AbortController,
            {
              signal: nU
            } = eU;
          return jU.addEventListener("scroll", (() => {
            pU.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: nU
          }), jU.addEventListener("pointercancel", (() => {
            pU.current.swiped = !0
          }), {
            signal: nU
          }), window.addEventListener("pointerup", (() => {
            pU.current.swiped = !1
          }), {
            signal: nU
          }), () => {
            eU.abort()
          }
        }), [UU]);
        const KU = (0, nU.useCallback)((UU => {
            var jU;
            null !== (jU = FU.current) && void 0 !== jU && jU.dragging() && UU.cancelable && UU.preventDefault()
          }), []),
          TU = (0, nU.useCallback)((UU => {
            null === UU || void 0 === UU || UU.addEventListener("touchmove", KU, {
              passive: !1
            })
          }), [KU]);
        return {
          press: (0, nU.useCallback)(((jU, nU, OU) => {
            if (!jU.isPrimary || null !== FU.current) return;
            if (pU.current.swiped && performance.now() - pU.current.lastScrollAt < Rj) return;
            const TU = cj(jU, nU, OU, UU.current, KU, (() => eU.current), (() => {
              FU.current === TU && (FU.current = null)
            }));
            FU.current = TU
          }), [UU, KU]),
          cancel: OU,
          scrollBlocker: TU
        }
      }(eU, {
        pickUp: OU,
        over: (jU, eU) => {
          KU(null !== eU && null !== pj(UU, jU, eU) ? eU : null)
        },
        drop: (eU, nU) => {
          const FU = null === nU ? null : pj(UU, eU, nU);
          uU(), null !== FU && (null === jU || void 0 === jU || jU(FU))
        },
        cancel: uU
      }), lU = UU.join("\n"), {
        cancel: JU
      } = AU;
      (0, nU.useEffect)((() => {
        JU(), clearTimeout(qU.current), OU(null), KU(null)
      }), [lU, JU]);
      const WU = jU => null === FU ? null : pj(UU, FU, jU),
        aU = UU => ({
          [lj]: tj(UU),
          onDragOver: jU => {
            jU.currentTarget.contains(jU.target) && (jU.stopPropagation(), null !== WU(UU) ? (jU.preventDefault(), jU.dataTransfer.dropEffect = "move", KU(UU)) : KU(null))
          },
          onDragLeave: jU => {
            (function(UU) {
              const {
                relatedTarget: jU,
                currentTarget: eU,
                clientX: nU,
                clientY: FU
              } = UU;
              if (jU instanceof Node) return !eU.contains(jU);
              const OU = eU.getBoundingClientRect();
              return nU < OU.left || nU >= OU.right || FU < OU.top || FU >= OU.bottom
            })(jU) && KU((jU => jU === UU ? null : jU))
          },
          onDrop: eU => {
            eU.preventDefault(), eU.stopPropagation();
            const nU = WU(UU);
            uU(), null !== nU && (null === jU || void 0 === jU || jU(nU))
          }
        }),
        {
          press: zU,
          scrollBlocker: fU
        } = AU,
        tU = (0, nU.useCallback)((UU => ({
          ref: fU,
          draggable: TU,
          onPointerDown: jU => {
            wU("mouse" === jU.pointerType), "mouse" !== jU.pointerType && zU(jU.nativeEvent, jU.currentTarget, UU)
          },
          onDragStart: jU => {
            ! function(UU) {
              UU.dataTransfer.effectAllowed = "move", UU.dataTransfer.setData("text/plain", "")
            }(jU), clearTimeout(qU.current), qU.current = setTimeout((() => {
              OU(UU)
            }))
          },
          onDragEnd: uU
        })), [fU, TU, zU, uU]),
        HU = (0, nU.useMemo)((() => {
          const UU = new WeakMap;
          return jU => {
            let eU = UU.get(jU);
            return void 0 === eU && (eU = tU({
              from: "shelf",
              badge: jU
            }), UU.set(jU, eU)), eU
          }
        }), [tU]);
      return {
        shelfBadge: UU => null !== jU && null !== UU.face.unlockedAt ? HU(UU) : void 0,
        slot: (UU, eU) => ({
          props: null === jU ? {} : {
            ...eU ? tU({
              from: "showcase",
              index: UU
            }) : {},
            ...aU(UU)
          },
          dragged: "showcase" === (null === FU || void 0 === FU ? void 0 : FU.from) && FU.index === UU,
          target: null !== WU(UU),
          over: pU === UU
        }),
        row: () => null === jU ? {} : {
          [lj]: tj("row"),
          onDragOver: UU => {
            UU.stopPropagation(), KU(null)
          },
          onDrop: UU => {
            UU.stopPropagation()
          }
        },
        off: () => null === jU ? {} : aU("off")
      }
    }
    const Xj = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      oj = .6,
      Ej = 120,
      Bj = "creatorGames";

    function Zj(UU, jU) {
      return jU.offsetHeight + (parseFloat(getComputedStyle(UU).rowGap) || 0)
    }

    function rj(UU) {
      let {
        snapshot: jU,
        context: eU,
        openOnKey: OU = null,
        tabsInMenuBar: WU
      } = UU;
      const {
        t: aU
      } = (0, wU.P)(), [zU, fU] = (0, nU.useState)(null), tU = (0, nU.useRef)(null), HU = (0, nU.useRef)(null), DU = (0, nU.useRef)(null), RU = (0, nU.useRef)(null), LU = (0, nU.useRef)(null), SU = (0, nU.useRef)(null), cU = (0, GU.u)(jU.shown.sets), NU = (0, nU.useMemo)((() => (0, JU.p)(jU, cU)), [jU, cU]), XU = NU.map((UU => UU.scope)).join(), oU = void 0 === jU.otherPlayer || null !== eU.saveShowcase, BU = function(UU, jU) {
        const [eU, FU] = (0, nU.useState)(null), OU = jU && !1 !== eU, {
          cabinet: pU,
          column: KU,
          showcase: TU,
          shelves: wU
        } = UU;
        (0, nU.useLayoutEffect)((() => {
          const UU = pU.current,
            jU = KU.current,
            eU = TU.current;
          if (null === UU || null === jU || null === eU) return;
          const nU = () => {
            const nU = window.matchMedia(Xj).matches ? UU.clientHeight * oj : 0;
            FU(jU.clientHeight - nU - Zj(jU, eU) >= Ej)
          };
          nU();
          const OU = new ResizeObserver(nU);
          return OU.observe(jU), OU.observe(eU), () => {
            OU.disconnect()
          }
        }), [pU, KU, TU, OU]);
        const qU = (0, nU.useRef)(null);
        return (0, nU.useLayoutEffect)((() => {
          if (null === eU) return;
          const UU = qU.current;
          if (qU.current = OU, !1 !== UU || !OU) return;
          const jU = KU.current,
            nU = TU.current,
            FU = wU.current,
            pU = null === FU || void 0 === FU ? void 0 : FU.querySelector(".AchievementCabinetBadge.Picked");
          if (jU && nU && FU && pU) {
            const UU = pU.getBoundingClientRect(),
              eU = FU.getBoundingClientRect().top - UU.top;
            eU > 0 && eU < Zj(jU, nU) + UU.height && (FU.scrollTop -= eU)
          }
        }), [KU, TU, wU, OU, eU]), OU
      }({
        cabinet: LU,
        column: DU,
        showcase: RU,
        shelves: tU
      }, oU && jU.showcase.length > 0), ZU = (0, nU.useMemo)((() => (0, GU.g)(jU, cU)), [jU, cU]), {
        after: rU
      } = (0, AU.f)(tU, "y", `${XU}|${BU}|${ZU.length>0}`), {
        saveShowcase: YU
      } = eU, VU = (0, hU.g)(), yU = Nj(jU.showcase, YU && !VU ? UU => {
        YU(UU).catch((UU => {
          console.warn("Couldn't save the achievement showcase", UU)
        }))
      } : null, tU), gU = (0, nU.useMemo)((() => NU.map((UU => ({
        set: UU,
        badges: (0, JU.w)(jU, UU, cU),
        summary: (0, vU.t)(jU, UU, cU),
        retiresAtMs: (0, GU.s)(UU)
      })))), [jU, NU, cU]), CU = (0, nU.useMemo)((() => [...gU, ...ZU].flatMap((UU => UU.badges))), [gU, ZU]), [mU] = (0, nU.useState)((() => null !== OU && (0, JU.l)(CU, OU) ? OU : null)), [kU, sU] = (0, nU.useState)((() => {
        const UU = null === mU ? null : (0, JU.l)(CU, mU);
        return null === mU || null === UU || UU.face.key === mU ? null : {
          badgeKey: UU.key,
          tierKey: mU
        }
      })), [bU, MU] = (0, nU.useState)(null !== mU), [xU, jj] = (0, nU.useState)((() => ({
        withRecord: jU.hasRecord,
        key: null !== mU && void 0 !== mU ? mU : (0, JU.t)(jU, gU[0].badges)
      })));
      !xU.withRecord && jU.hasRecord && jj({
        withRecord: !0,
        key: null !== mU && void 0 !== mU ? mU : (0, JU.t)(jU, gU[0].badges)
      }), (0, nU.useEffect)((() => {
        if (null === mU) return;
        const UU = requestAnimationFrame((() => {
          var UU;
          const jU = null === (UU = tU.current) || void 0 === UU ? void 0 : UU.querySelector(".AchievementCabinetBadge.Picked");
          null === jU || void 0 === jU || jU.scrollIntoView({
            block: window.matchMedia(Xj).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(UU)
        }
      }), []);
      const nj = null !== zU && void 0 !== zU ? zU : xU.key,
        Oj = null === nj ? null : (0, JU.l)(CU, nj),
        pj = (0, nU.useCallback)(((UU, jU) => {
          fU(UU), sU(null), MU(!0), null !== jU && window.matchMedia(Xj).matches && requestAnimationFrame((() => {
            var UU;
            !0 === (null === (UU = (0, qU.n)()) || void 0 === UU ? void 0 : UU.badgePickScrollsOnlyUnderSheet) ? function(UU, jU) {
              const eU = null === jU || void 0 === jU ? void 0 : jU.querySelector(".AchievementCabinetDetail");
              if (!jU || !eU) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
              const nU = jU.getBoundingClientRect().bottom - eU.offsetHeight,
                FU = UU.getBoundingClientRect().bottom + 8 - nU;
              var OU;
              FU > 0 && (null === (OU = UU.closest(".AchievementCabinetShelves")) || void 0 === OU || OU.scrollBy({
                top: FU,
                behavior: "smooth"
              }))
            }(jU, LU.current) : jU.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        Kj = gU.map((UU => {
          let {
            set: jU,
            summary: eU
          } = UU;
          return {
            value: jU.scope,
            icon: eU.mastered ? "crown" : jU.scope === KU.nb ? "user" : "gamepad",
            label: (0, iU.t)(aU, jU.scope)
          }
        }));
      (0, Fj.g)(jU).length > 0 && Kj.push({
        value: Bj,
        icon: "hammer",
        label: aU("achievements:creatorGames")
      });
      const Tj = (0, lU.d)({
          pages: Kj.map((UU => UU.value)),
          bodyRef: tU,
          innerRef: HU,
          tabsRef: SU,
          mountedCount: Kj.length,
          lastMounted: null
        }),
        wj = UU => {
          if (UU !== Bj) {
            var jU, eU;
            const nU = gU.find((jU => jU.set.scope === UU)).badges,
              FU = null !== (jU = (0, JU.s)(nU)) && void 0 !== jU ? jU : null === (eU = nU[0]) || void 0 === eU ? void 0 : eU.key;
            FU && (fU(FU), sU(null))
          }(0, FU.flushSync)((() => {
            MU(!1)
          })), Tj.jumpTo(UU)
        },
        qj = oU && (0, EU.jsxs)("div", {
          ...yU.row(),
          ref: RU,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: TU.f
          }, ((UU, eU) => {
            const nU = eU < jU.showcase.length ? (0, vU.j)(jU, jU.showcase[eU]) : null,
              FU = yU.slot(eU, null !== nU),
              OU = {
                ...FU.props,
                className: pU()("AchievementCabinetShowcaseSlot", {
                  Dragged: FU.dragged,
                  DropTarget: FU.target,
                  DropOver: FU.over
                })
              };
            return nU ? (0, EU.jsx)("button", {
              ...OU,
              type: "button",
              onClick: UU => {
                pj(nU.key, BU ? null : UU.currentTarget)
              },
              children: (0, EU.jsx)(IU.c, {
                scope: nU.scope,
                id: nU.id,
                locked: !1
              })
            }, eU) : (0, EU.jsx)("span", {
              ...OU
            }, eU)
          })), (0, EU.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: aU("achievements:showcaseLabel")
          })]
        });
      return (0, EU.jsxs)("div", {
        ref: LU,
        className: pU()("AchievementCabinetView", {
          SheetOpen: bU && null !== Oj
        }),
        children: [!WU && (0, EU.jsx)(ej, {
          tabs: Kj,
          onPick: wj
        }), (0, EU.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, EU.jsxs)("div", {
            ...yU.off(),
            ref: DU,
            className: "AchievementCabinetShelvesColumn",
            children: [BU && qj, (0, EU.jsx)("div", {
              ...Tj.scrollerProps,
              ref: tU,
              className: pU()("AchievementCabinetShelves", {
                MoreBelow: rU
              }),
              children: (0, EU.jsxs)("div", {
                ref: HU,
                className: "AchievementCabinetShelvesInner",
                children: [WU && (0, EU.jsx)(uU.d, {
                  tabs: Kj,
                  value: Tj.lit,
                  ariaLabel: aU("achievements:tab"),
                  reselectable: !0,
                  onChange: wj,
                  rowRef: SU
                }), !BU && qj, gU.map((UU => {
                  let {
                    set: nU,
                    badges: FU,
                    summary: OU,
                    retiresAtMs: pU
                  } = UU;
                  return (0, EU.jsx)(PU, {
                    snapshot: jU,
                    set: nU,
                    badges: FU,
                    summary: OU,
                    retiresAtMs: pU,
                    nowMs: cU,
                    rarities: eU.rarities,
                    picked: Oj,
                    onPick: pj,
                    dragProps: yU.shelfBadge,
                    sectionRef: Tj.sectionRef(nU.scope)
                  }, nU.scope)
                })), ZU.length > 0 && (0, EU.jsx)(dU, {
                  groups: ZU,
                  rarities: eU.rarities,
                  picked: Oj,
                  onPick: pj,
                  dragProps: yU.shelfBadge
                }), (0, EU.jsx)("div", {
                  ref: Tj.sectionRef(Bj),
                  children: (0, EU.jsx)(Uj.e, {
                    snapshot: jU
                  })
                }), (0, EU.jsx)("div", {
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), Oj && (0, EU.jsx)(QU, {
            badge: Oj,
            snapshot: jU,
            context: eU,
            shownKey: (null === kU || void 0 === kU ? void 0 : kU.badgeKey) === Oj.key ? kU.tierKey : null,
            onShowTier: UU => {
              sU({
                badgeKey: Oj.key,
                tierKey: UU
              })
            },
            onClose: () => {
              MU(!1)
            },
            nowMs: cU
          }, Oj.key)]
        })]
      })
    }
  },
  44973: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => uU,
      h: () => qU,
      l: () => wU
    });
    var nU = eU(70),
      FU = eU(1527),
      OU = eU(1979),
      pU = eU(44603),
      KU = eU(42045),
      TU = eU(1435);

    function wU(UU) {
      const [jU, eU] = (0, nU.useState)(null), [FU, OU] = (0, nU.useState)(null);
      return {
        claiming: jU === UU,
        failed: FU === UU,
        send: jU => {
          eU(UU), OU(null), jU().catch((jU => {
            console.warn("Couldn't claim achievements", jU), OU(UU)
          })).finally((() => {
            eU((jU => jU === UU ? null : jU))
          }))
        }
      }
    }

    function qU(UU) {
      let {
        badge: jU,
        claims: eU,
        className: nU,
        failedClassName: qU
      } = UU;
      const {
        t: uU,
        selectedLanguage: AU
      } = (0, FU.P)(), lU = wU(jU.key), JU = (0, pU.n)(jU);
      return JU ? JU.here ? (0, TU.jsxs)(TU.Fragment, {
        children: [(0, TU.jsx)(OU.o, {
          className: nU,
          disabled: lU.claiming,
          onClick: () => {
            lU.send((() => eU.claim(JU.keys)))
          },
          children: [uU("achievements:claim"), ...(0, KU.I)(uU, AU.code, JU.xp, JU.rewards)].join(" \xb7 ")
        }), lU.failed && (0, TU.jsx)("span", {
          className: qU,
          children: uU("achievements:claimFailed")
        })]
      }) : (0, TU.jsx)(OU.o, {
        className: nU,
        disabled: !0,
        children: uU("achievements:claimIn", {
          game: (0, KU.t)(uU, jU.face.scope)
        })
      }) : null
    }

    function uU(UU) {
      let {
        snapshot: jU,
        claims: eU,
        className: nU,
        failedClassName: pU
      } = UU;
      const {
        t: KU,
        selectedLanguage: qU
      } = (0, FU.P)(), uU = wU("all"), AU = jU.claimable.length;
      return 0 === AU ? null : (0, TU.jsxs)(TU.Fragment, {
        children: [(0, TU.jsx)(OU.o, {
          className: nU,
          disabled: uU.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(AU)
          },
          onClick: () => {
            uU.send(eU.claimAll)
          },
          children: KU("achievements:claimAll", {
            count: AU.toLocaleString(qU.code)
          })
        }), uU.failed && (0, TU.jsx)("span", {
          className: pU,
          children: KU("achievements:claimFailed")
        })]
      })
    }
  },
  44994: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      h: () => lU
    });
    eU(44589);
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1527),
      KU = eU(1621),
      TU = eU(38888),
      wU = eU(44582),
      qU = eU(42045),
      uU = eU(45e3),
      AU = eU(1435);

    function lU() {
      const {
        t: UU
      } = (0, pU.P)();
      return (0, AU.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: UU("achievements:unverifiedHint"),
        children: UU("achievements:unverified")
      })
    }

    function JU(UU) {
      let {
        snapshot: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: nU
      } = (0, pU.P)(), FU = nU.code, KU = (0, uU.g)(jU);
      return (0, AU.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, AU.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === KU.length ? eU("achievements:creatorGamesEmpty") : eU((0, qU.S)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), KU.map((UU => (0, AU.jsxs)("section", {
          className: OU()("AchievementCreatorGame", {
            Current: UU.current
          }),
          children: [(0, AU.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, AU.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: UU.name
            }), (0, AU.jsx)(lU, {}), (0, AU.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === UU.total ? eU("achievements:creatorUnlockedCount", {
                count: UU.unlocked.toLocaleString(FU)
              }) : eU("achievements:unlockedCount", {
                unlocked: UU.unlocked.toLocaleString(FU),
                total: UU.total.toLocaleString(FU)
              })
            })]
          }), UU.achievements.map((UU => (0, AU.jsx)(aU, {
            view: UU
          }, UU.key)))]
        }, UU.scope)))]
      })
    }
    const WU = (0, nU.memo)((function(UU) {
      let {
        snapshot: jU
      } = UU;
      const {
        t: eU
      } = (0, pU.P)();
      return 0 === (0, uU.g)(jU).length ? null : (0, AU.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, AU.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: eU("achievements:creatorGames")
        }), (0, AU.jsx)(JU, {
          snapshot: jU
        })]
      })
    }));

    function aU(UU) {
      let {
        view: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: nU
      } = (0, pU.P)(), FU = null === jU.unlockedAt;
      return (0, AU.jsxs)(KU.c, {
        level: 2,
        surface: FU ? "panel" : "card",
        className: OU()("AchievementRow", {
          Locked: FU
        }),
        children: [(0, AU.jsx)(TU.c, {
          className: "AchievementRowIcon",
          scope: jU.scope,
          id: jU.id,
          locked: FU
        }), (0, AU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, AU.jsx)("span", {
            className: "AchievementRowTitle",
            children: jU.title
          }), (0, AU.jsx)("span", {
            className: "AchievementRowDescription",
            children: jU.description
          }), (0, AU.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [jU.progress && (0, AU.jsx)(wU.e, {
              value: jU.progress.value,
              target: jU.progress.target
            }), null !== jU.unlockedAt && (0, AU.jsx)("span", {
              children: eU("achievements:unlockedOn", {
                date: (0, qU.b)(nU.code, jU.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45008: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(41697),
      pU = eU(1527),
      KU = eU(1899),
      TU = eU(42045),
      wU = eU(1435);

    function qU(UU) {
      let {
        level: jU,
        totalXp: eU,
        wide: nU = !1
      } = UU;
      const {
        t: qU,
        selectedLanguage: uU
      } = (0, pU.P)();
      if (!OU.c) return null;
      const AU = uU.code,
        lU = (0, TU.Q)(qU, AU, jU);
      let JU;
      return nU ? JU = lU : void 0 !== eU && (JU = qU("achievements:xp", {
        xp: eU.toLocaleString(AU)
      })), (0, wU.jsxs)("div", {
        className: FU()("AchievementLevelChip", {
          Wide: nU
        }),
        title: lU,
        children: [(0, wU.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, OU.i)(jU.level)
          },
          children: [(0, wU.jsx)(KU.c, {
            name: "trophy"
          }), qU("achievements:accountLevel", {
            level: jU.level.toLocaleString(AU)
          })]
        }), (nU || void 0 !== JU) && (0, wU.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [nU && (0, wU.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, wU.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * jU.xpIntoLevel / jU.xpForNextLevel + "%"
              }
            })
          }), void 0 !== JU && (0, wU.jsx)("span", {
            className: "AchievementLevelChipText",
            children: JU
          })]
        })]
      })
    }
  },
  45024: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU
    });
    const nU = 64;
    var FU = eU(2020),
      OU = eU(1475),
      pU = eU(5421),
      KU = eU(42059);
    async function TU(UU) {
      const jU = await OU.userContextManager.getCurrentUserContext(),
        eU = [];
      try {
        for (let OU = 0; OU < UU.length; OU += nU) {
          const KU = {
              achKeys: UU.slice(OU, OU + nU)
            },
            TU = await FU.e.makeSocialApiRequest("/social/claim-achievements", jU, KU, {
              retries: 0
            });
          if (eU.push(...TU.achClaimed), TU.achPass) {
            const {
              achPassSeasonId: UU,
              achPassXp: eU,
              achPassGainedXp: nU
            } = TU.achPass;
            pU.e.noteClaimedXp(jU, UU, eU, nU)
          }
        }
      } finally {
        (0, KU.e)()
      }
      return eU
    }
  },
  44990: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => uU,
      g: () => qU
    });
    var nU = eU(70),
      FU = eU(2020),
      OU = eU(1475),
      pU = eU(42059);
    let KU = 0;
    const TU = new Set;

    function wU(UU) {
      KU = UU;
      for (const jU of TU) jU()
    }

    function qU() {
      const [UU, jU] = (0, nU.useState)(KU > 0);
      return (0, nU.useEffect)((() => {
        const UU = () => {
          jU(KU > 0)
        };
        return UU(), TU.add(UU), () => {
          TU.delete(UU)
        }
      }), []), UU
    }
    async function uU(UU) {
      wU(KU + 1);
      try {
        const jU = {
            achKeys: [...UU]
          },
          eU = await FU.e.makeSocialApiRequest("/social/set-achievement-showcase", await OU.userContextManager.getCurrentUserContext(), jU, {
            retries: 0
          });
        return (0, pU.e)(), eU.achShowcase
      } finally {
        wU(KU - 1)
      }
    }
  },
  45e3: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      g: () => OU
    });
    var nU = eU(4534);

    function FU(UU, jU) {
      let eU = 0;
      for (const OU in UU.unlocks) {
        var FU;
        (null === (FU = (0, nU.h)(OU)) || void 0 === FU ? void 0 : FU.scope) === jU && eU++
      }
      return eU
    }

    function OU(UU) {
      const {
        creatorSet: jU
      } = UU, eU = [];
      if (jU) {
        const {
          scope: OU,
          name: pU
        } = jU.game, KU = jU.achievements.map((jU => {
          const eU = (0, nU.f)(OU, jU.id),
            FU = Object.hasOwn(UU.unlocks, eU) ? UU.unlocks[eU] : null,
            pU = Object.hasOwn(UU.counters, eU) ? UU.counters[eU] : 0;
          return {
            key: eU,
            scope: OU,
            id: jU.id,
            title: jU.title,
            description: jU.description,
            unlockedAt: FU,
            progress: null === FU && void 0 !== jU.target ? {
              value: Math.min(pU, jU.target),
              target: jU.target
            } : null
          }
        }));
        eU.push({
          scope: OU,
          name: pU,
          current: !0,
          unlocked: FU(UU, OU),
          total: KU.length,
          achievements: [...KU.filter((UU => null !== UU.unlockedAt)), ...KU.filter((UU => null === UU.unlockedAt))]
        })
      }
      for (const nU of UU.creatorGames) nU.scope !== (null === jU || void 0 === jU ? void 0 : jU.game.scope) && eU.push({
        scope: nU.scope,
        name: nU.name,
        current: !1,
        unlocked: FU(UU, nU.scope),
        total: null,
        achievements: []
      });
      return eU
    }

    function pU(UU, jU) {
      const eU = (0, nU.h)(jU);
      if (!eU || !(0, nU.g)(eU.scope)) return null;
      const [FU] = OU(UU), pU = null !== FU && void 0 !== FU && FU.current && FU.scope === eU.scope ? FU.achievements.find((UU => UU.key === jU)) : void 0;
      return pU ? {
        ...pU,
        gameName: FU.name
      } : null
    }
  },
  44982: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU,
      h: () => TU
    });
    var nU = eU(70),
      FU = eU(2020),
      OU = eU(1468);
    const pU = 6e4;
    let KU = null;

    function TU() {
      const {
        userContext: UU,
        isUserContextUpdating: jU
      } = (0, OU.b)(), [eU, TU] = (0, nU.useState)(null);
      return (0, nU.useEffect)((() => {
        if (jU) return;
        let eU = !0;
        return TU(null),
          function(UU, jU) {
            var eU;
            if ((null === (eU = KU) || void 0 === eU ? void 0 : eU.userContext) === UU && jU - KU.requestedAtMs < pU) return KU.response;
            const nU = FU.e.makeSocialApiRequest("/social/get-friends-achievements", UU, {}),
              OU = {
                userContext: UU,
                response: nU,
                requestedAtMs: jU
              };
            return KU = OU, nU.catch((() => {
              KU === OU && (KU = null)
            })), nU
          }(UU, Date.now()).then((UU => {
            eU && null !== UU.achHeld && TU(UU)
          })).catch((UU => {
            console.error("Failed to load friends' achievements", UU)
          })), () => {
            eU = !1
          }
      }), [jU, UU]), eU
    }
    let wU = null;

    function qU(UU, jU) {
      if (wU) return wU(jU);
      const eU = {
        achKey: jU
      };
      return FU.e.makeSocialApiRequest("/social/get-achievement-friends", UU, eU).then((UU => UU.achFriends))
    }
  },
  45015: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => qU,
      h: () => uU,
      k: () => AU
    });
    var nU = eU(70),
      FU = eU(38894),
      OU = eU(44533),
      pU = eU(45024),
      KU = eU(44990),
      TU = eU(44606),
      wU = eU(45030);
    const qU = {
        saveShowcase: KU.c,
        claim: pU.e
      },
      uU = {
        achAll: !0
      };

    function AU(UU, jU) {
      const [eU, pU] = (0, nU.useState)(null), KU = (0, nU.useRef)(UU);
      (0, nU.useEffect)((() => {
        KU.current = UU
      }), [UU]);
      const qU = (0, wU.b)(),
        uU = (0, nU.useMemo)((() => {
          var jU;
          if (null === UU || void 0 === UU || !UU.achView || !UU.achAll) return null;
          const nU = (null === eU || void 0 === eU ? void 0 : eU.over) === UU ? eU : null,
            pU = null === (jU = UU.achOwnClaimable) || void 0 === jU ? void 0 : jU.filter((UU => !(null !== nU && void 0 !== nU && nU.claimed.includes(UU))));
          let KU;
          if (pU && UU.achOwnAll) KU = function(UU, jU, eU, nU) {
            var pU;
            const KU = {
              ...jU.achClaims
            };
            for (const FU of Object.keys(jU.achUnlocks)) Object.hasOwn(KU, FU) || eU.includes(FU) || (KU[FU] = 0);
            return (0, OU.e)({
              hasRecord: (null !== (pU = UU.achView.achXp) && void 0 !== pU ? pU : 0) > 0 || Object.keys(jU.achUnlocks).length > 0,
              releasedScopes: UU.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: jU.achUnlocks,
              claims: KU,
              counters: jU.achCounters,
              showcase: UU.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, FU.h, nU)
          }(UU, UU.achOwnAll, pU, qU);
          else {
            const jU = (0, TU.c)(UU.achView, UU.achAll, UU.achReleasedScopes);
            KU = pU ? function(UU, jU, eU) {
              const nU = {
                ...UU.claims
              };
              for (const FU of jU) delete nU[FU];
              const OU = jU.filter((UU => FU.h.givesClaimAt(UU, eU))),
                pU = OU.filter((UU => FU.h.isClaimableIn(UU, [])));
              return {
                ...UU,
                hasRecord: UU.xp > 0 || Object.keys(UU.unlocks).length > 0,
                claims: nU,
                unclaimed: OU,
                claimable: pU
              }
            }(jU, pU, qU) : jU
          }
          return null !== nU && void 0 !== nU && nU.showcase ? {
            ...KU,
            showcase: nU.showcase
          } : KU
        }), [UU, eU, qU]);
      if (!jU) return {
        snapshot: uU,
        saveShowcase: null,
        claims: null
      };
      const AU = UU => {
          const jU = KU.current;
          jU && pU((eU => UU((null === eU || void 0 === eU ? void 0 : eU.over) === jU ? eU : {
            over: jU,
            showcase: null,
            claimed: []
          })))
        },
        lU = async UU => {
          if (UU.length > 0) {
            const eU = await jU.claim(UU);
            AU((UU => ({
              ...UU,
              claimed: [...UU.claimed, ...eU]
            })))
          }
        };
      return {
        snapshot: uU,
        saveShowcase: async UU => {
          const eU = await jU.saveShowcase(UU);
          AU((UU => ({
            ...UU,
            showcase: eU
          })))
        },
        claims: {
          claim: lU,
          claimAll: () => {
            var UU;
            return lU(null !== (UU = null === uU || void 0 === uU ? void 0 : uU.claimable) && void 0 !== UU ? UU : [])
          }
        }
      }
    }
  },
  45030: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(70),
      FU = eU(44578),
      OU = eU(5249);

    function pU() {
      const [UU, jU] = (0, nU.useState)(OU.A);
      return (0, nU.useEffect)((() => (0, FU.d)((() => {
        jU((0, OU.A)())
      }))), []), UU
    }
  },
  44969: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU
    });
    var nU = eU(70);

    function FU(UU) {
      let {
        pages: jU,
        bodyRef: eU,
        innerRef: FU,
        tabsRef: OU,
        mountedCount: pU,
        lastMounted: KU,
        placeFocused: TU
      } = UU;
      const wU = (0, nU.useRef)(new Map),
        [qU, uU] = (0, nU.useState)(null),
        AU = (0, nU.useRef)(qU),
        lU = (0, nU.useRef)(0),
        [JU, WU] = (0, nU.useState)(jU[0]),
        aU = null !== qU && void 0 !== qU ? qU : jU.includes(JU) ? JU : jU[0],
        zU = (0, nU.useRef)(TU);
      zU.current = TU;
      const fU = UU => {
          AU.current = UU, uU(UU)
        },
        tU = UU => {
          var jU;
          const nU = eU.current,
            FU = wU.current.get(UU);
          void 0 !== FU && (!0 !== (null === (jU = zU.current) || void 0 === jU ? void 0 : jU.call(zU, FU)) && (null === FU.previousElementSibling ? nU.scrollTop = 0 : FU.scrollIntoView({
            block: "start"
          })), lU.current = nU.scrollTop)
        },
        HU = () => {
          null !== AU.current && tU(AU.current)
        },
        DU = () => {
          const UU = eU.current,
            nU = UU.getBoundingClientRect().top,
            FU = jU.map((UU => {
              var jU, eU;
              return (null !== (jU = null === (eU = wU.current.get(UU)) || void 0 === eU ? void 0 : eU.getBoundingClientRect().top) && void 0 !== jU ? jU : 1 / 0) - nU
            })),
            OU = null === KU && UU.scrollTop + UU.clientHeight >= UU.scrollHeight - 1;
          WU(jU[function(UU, jU) {
            if (jU) return UU.length - 1;
            const eU = UU.findLastIndex((UU => UU <= 1));
            return Math.max(0, eU)
          }(FU, OU)])
        },
        RU = () => {
          null !== AU.current && (fU(null), DU())
        };
      (0, nU.useLayoutEffect)((() => {
        null === AU.current || jU.includes(AU.current) || RU()
      })), (0, nU.useLayoutEffect)((() => {
        const UU = AU.current;
        null !== UU && (null === KU || jU.indexOf(KU) < jU.indexOf(UU)) && tU(UU)
      }), [pU]), (0, nU.useEffect)((() => {
        const UU = new ResizeObserver(HU);
        return UU.observe(eU.current), UU.observe(FU.current), () => {
          UU.disconnect()
        }
      }), []);
      const LU = (0, nU.useRef)(new Map);
      return {
        lit: aU,
        held: qU,
        jumpTo: UU => {
          fU(UU), tU(UU)
        },
        placeHeld: HU,
        sectionRef: UU => {
          let jU = LU.current.get(UU);
          return void 0 === jU && (jU = jU => {
            jU ? wU.current.set(UU, jU) : wU.current.delete(UU)
          }, LU.current.set(UU, jU)), jU
        },
        scrollerProps: {
          onScroll: () => {
            null === AU.current ? DU() : Math.abs(eU.current.scrollTop - lU.current) > 1 && RU()
          },
          onClick: UU => {
            var jU;
            null !== (jU = OU.current) && void 0 !== jU && jU.contains(UU.target) || RU()
          },
          onFocus: UU => {
            var jU;
            const eU = null === AU.current ? null : wU.current.get(AU.current);
            !eU || eU.contains(UU.target) || null !== (jU = OU.current) && void 0 !== jU && jU.contains(UU.target) || RU()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);