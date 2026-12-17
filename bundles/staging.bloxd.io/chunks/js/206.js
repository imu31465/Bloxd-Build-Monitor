export const id = 206;
export const ids = [206, 302];
export const modules = {
  42039: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => aU,
      h: () => lU,
      k: () => WU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(4534),
      pU = eU(38894),
      KU = eU(42054),
      TU = eU(1527),
      wU = eU(38888),
      qU = eU(42045),
      uU = eU(1435);

    function AU(UU) {
      let {
        achievementKey: jU,
        unlockedAt: eU
      } = UU;
      const {
        t: nU,
        selectedLanguage: FU
      } = (0, TU.P)(), KU = (0, OU.h)(jU), AU = pU.h.getDefinition(jU);
      if (!KU || !AU) return null;
      const lU = null === eU ? AU.title : `${AU.title}\n${nU("achievements:unlockedOn",{date:(0,qU.b)(FU.code,eU)})}`;
      return (0, uU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: lU,
        children: (0, uU.jsx)(wU.c, {
          scope: KU.scope,
          id: KU.name,
          locked: !1
        })
      })
    }

    function lU(UU) {
      var jU;
      let {
        unlock: eU,
        onPick: nU
      } = UU;
      const {
        t: FU
      } = (0, TU.P)(), OU = null === eU.achKey ? null : pU.h.getDefinition(eU.achKey);
      if (null !== eU.achKey && !OU) return null;
      const KU = null !== eU.achKey ? (0, uU.jsx)(AU, {
        achievementKey: eU.achKey,
        unlockedAt: eU.achUnlockedAt
      }) : (0, uU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: FU("achievements:secretTitle"),
        children: (0, uU.jsx)(JU, {
          scope: eU.achScope
        })
      });
      return nU ? (0, uU.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (jU = null === OU || void 0 === OU ? void 0 : OU.title) && void 0 !== jU ? jU : FU("achievements:secretTitle"),
        onClick: nU,
        children: KU
      }) : KU
    }

    function JU(UU) {
      let {
        scope: jU
      } = UU;
      return (0, uU.jsx)(wU.c, {
        scope: jU,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function WU(UU) {
      return pU.h.getKnownKeys(UU)
    }

    function aU(UU) {
      let {
        showcase: jU,
        compact: eU = !1,
        showsEmptySlots: nU = !1,
        onPick: OU
      } = UU;
      const TU = WU(jU);
      return (0, uU.jsx)("div", {
        className: FU()("AchievementShowcaseBanner", {
          Compact: eU
        }),
        children: Array.from({
          length: nU ? KU.f : TU.length
        }, ((UU, jU) => {
          const nU = jU < TU.length ? TU[jU] : null,
            KU = null === nU ? null : pU.h.getDefinition(nU),
            wU = (0, uU.jsxs)(uU.Fragment, {
              children: [null !== nU && (0, uU.jsx)(AU, {
                achievementKey: nU,
                unlockedAt: null
              }), !eU && KU && (0, uU.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: KU.title
              })]
            });
          return OU && null !== nU && KU ? (0, uU.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": KU.title,
            onClick: () => {
              OU(nU)
            },
            children: wU
          }, nU) : (0, uU.jsx)("div", {
            className: FU()("AchievementShowcaseSlot", {
              Empty: null === KU
            }),
            children: wU
          }, null !== nU && void 0 !== nU ? nU : `empty${jU}`)
        }))
      })
    }
  },
  55679: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      PlayerProfileAchievements: () => NU,
      default: () => cU
    });
    eU(42035);
    var nU = eU(70),
      FU = eU(41697),
      OU = eU(1527),
      pU = eU(45008),
      KU = eU(45024),
      TU = eU(45015),
      wU = eU(1853),
      qU = eU(44558),
      uU = eU(44963),
      AU = eU(1662),
      lU = eU(42059),
      JU = eU(1435);

    function WU(UU) {
      let {
        player: jU,
        own: eU,
        openOnKey: nU
      } = UU;
      const FU = (0, lU.g)({
        ...(0, lU.c)(jU),
        achAll: !0
      });
      return (0, JU.jsx)(aU, {
        name: jU.name,
        state: FU,
        own: eU,
        openOnKey: nU
      })
    }

    function aU(UU) {
      let {
        name: jU,
        state: eU,
        own: nU = null,
        openOnKey: FU = null
      } = UU;
      const {
        t: KU
      } = (0, OU.P)(), wU = (0, qU.d)(), lU = "loaded" === eU.status ? eU.response : null, WU = (0, TU.k)(lU, nU), {
        snapshot: aU
      } = WU, zU = {
        claims: WU.claims,
        saveShowcase: WU.saveShowcase,
        rarities: wU,
        friends: null
      };
      return (0, JU.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, JU.jsx)(AU.c, {
          children: KU("achievements:playerAchievements", {
            name: jU
          })
        }), aU && (0, JU.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, JU.jsx)(pU.b, {
            level: aU.level
          })
        }), "loading" === eU.status && (0, JU.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === eU.status || lU && !aU) && (0, JU.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: KU("achievements:loadFailed")
        }), aU && (0, JU.jsx)(uU.d, {
          snapshot: aU,
          context: zU,
          openOnKey: FU,
          tabsInMenuBar: !1
        })]
      })
    }
    var zU = eU(44582),
      fU = eU(42039),
      tU = eU(42045),
      HU = eU(45030),
      DU = eU(42063),
      RU = eU(1979),
      LU = eU(44973);

    function SU(UU) {
      let {
        claim: jU,
        onClaim: eU
      } = UU;
      const {
        t: nU,
        selectedLanguage: FU
      } = (0, OU.P)(), pU = FU.code, KU = (0, LU.l)(jU.keys.join()), TU = jU.keys.length, wU = TU > 0, qU = (0, tU.O)(nU, pU, jU.xp);
      let uU = null;
      if (jU.inGames > 0) {
        const UU = {
          count: jU.inGames.toLocaleString(pU)
        };
        uU = null === jU.inGameScope ? nU(wU ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", UU) : nU(wU ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...UU,
          game: (0, tU.t)(nU, jU.inGameScope)
        })
      }
      return (0, JU.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [TU > 0 && (0, JU.jsx)(RU.o, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: KU.claiming,
          onClick: () => {
            KU.send((() => eU(jU.keys)))
          },
          children: [1 === TU ? nU("achievements:profileClaimOne") : nU("achievements:profileClaimMany", {
            count: TU.toLocaleString(pU)
          }), ...null === qU ? [] : [qU]].join(" \xb7 ")
        }), KU.failed && (0, JU.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: nU("achievements:claimFailed")
        }), null !== uU && (0, JU.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: uU
        })]
      })
    }

    function cU(UU) {
      let {
        player: jU,
        isOwnProfile: eU
      } = UU;
      const nU = (0, lU.g)((0, lU.c)(jU));
      return (0, JU.jsx)(NU, {
        state: nU,
        isOwnProfile: eU,
        onClaim: KU.e,
        onSeeAll: UU => {
          ! function(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            wU.NotificationProvider.showCustomPopup({
              body: (0, JU.jsx)(WU, {
                player: UU,
                own: jU,
                openOnKey: eU
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(jU, eU ? TU.d : null, UU)
        }
      })
    }

    function NU(UU) {
      var jU;
      let {
        state: eU,
        isOwnProfile: nU,
        onClaim: FU,
        onSeeAll: pU
      } = UU;
      const {
        t: KU
      } = (0, OU.P)(), TU = (0, HU.b)(), wU = "loaded" === eU.status ? eU.response.achView : void 0;
      if (null === wU || wU && !(0, DU.r)(wU, nU)) return null;
      const qU = "loaded" === eU.status && nU ? eU.response.achOwnClaimable : null;
      return (0, JU.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, JU.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: KU("achievements:tab")
        }), "loading" === eU.status && (0, JU.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === eU.status && (0, JU.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: KU("achievements:loadFailed")
        }), wU && ((null !== (jU = wU.achXp) && void 0 !== jU ? jU : 0) > 0 || (0, DU.o)(wU) ? (0, JU.jsx)(XU, {
          view: wU,
          isOwnProfile: nU,
          claim: qU && (0, DU.f)(qU, TU),
          onClaim: FU,
          onSeeAll: pU
        }) : (0, JU.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: KU("achievements:noRecordYet")
        }))]
      })
    }

    function XU(UU) {
      var jU;
      let {
        view: eU,
        isOwnProfile: KU,
        claim: TU,
        onClaim: wU,
        onSeeAll: qU
      } = UU;
      const {
        t: uU,
        selectedLanguage: AU
      } = (0, OU.P)(), [lU, WU] = (0, nU.useState)(!1), aU = (0, fU.k)(eU.achShowcase), HU = (0, DU.k)(eU), RU = (0, DU.j)(HU.length), LU = (0, DU.c)(eU);
      return (0, JU.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [FU.c && (0, JU.jsx)(pU.b, {
          level: (0, FU.j)(null !== (jU = eU.achXp) && void 0 !== jU ? jU : 0),
          totalXp: KU ? eU.achXp : void 0
        }), TU && (0, JU.jsx)(SU, {
          claim: TU,
          onClaim: wU
        }), (aU.length > 0 || KU) && (0, JU.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, JU.jsx)(fU.d, {
            showcase: aU,
            showsEmptySlots: KU,
            onPick: qU
          }), KU && 0 === aU.length && (0, JU.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: uU("achievements:showcaseHint")
          })]
        }), HU.length > 0 && (0, JU.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (lU ? HU : HU.slice(0, RU)).map((UU => (0, JU.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, JU.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, tU.t)(uU, UU.achScope)
            }), (0, JU.jsx)(zU.e, {
              value: UU.achUnlocked,
              target: UU.achTotal,
              compact: !0
            })]
          }, UU.achScope)))
        }), RU < HU.length && (0, JU.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": lU,
          onClick: () => {
            WU(!lU)
          },
          children: lU ? uU("achievements:showLess") : uU("achievements:moreGames", {
            count: (HU.length - RU).toLocaleString(AU.code)
          })
        }), LU.length > 0 && (0, JU.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, JU.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: uU("achievements:latest")
          }), LU.map(((UU, jU) => {
            var eU;
            return (0, JU.jsx)(fU.h, {
              unlock: UU,
              onPick: () => {
                qU(UU.achKey)
              }
            }, null !== (eU = UU.achKey) && void 0 !== eU ? eU : `secret${jU}`)
          }))]
        }), (0, JU.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            qU(null)
          },
          children: uU("achievements:seeAll")
        })]
      })
    }
  },
  42063: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU,
      f: () => TU,
      j: () => uU,
      k: () => wU,
      o: () => pU,
      r: () => KU
    });
    var nU = eU(38894),
      FU = eU(4538),
      OU = eU(4534);

    function pU(UU) {
      return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
    }

    function KU(UU, jU) {
      var eU;
      return jU || (null !== (eU = UU.achXp) && void 0 !== eU ? eU : 0) > 0 || pU(UU)
    }

    function TU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU.h;
      const pU = [],
        KU = [];
      let TU = 0;
      for (const nU of UU) {
        const UU = eU.getDefinition(nU);
        UU && eU.givesClaimAt(nU, jU) && (eU.isClaimableIn(nU, []) ? (pU.push(nU), TU += (0, FU.gb)(UU)) : KU.push((0, OU.h)(nU).scope))
      }
      if (0 === pU.length && 0 === KU.length) return null;
      const wU = new Set(KU);
      return {
        keys: pU,
        xp: TU,
        inGames: KU.length,
        inGameScope: 1 === wU.size ? [...wU][0] : null
      }
    }

    function wU(UU) {
      return UU.achSets.filter((UU => UU.achScope !== FU.nb && UU.achUnlocked > 0)).sort(((UU, jU) => jU.achUnlocked - UU.achUnlocked || jU.achUnlocked / jU.achTotal - UU.achUnlocked / UU.achTotal))
    }
    const qU = 4;

    function uU(UU) {
      return UU > qU + 1 ? qU : UU
    }

    function AU(UU) {
      return UU.achRecent.filter((jU => null === jU.achKey || !UU.achShowcase.includes(jU.achKey)))
    }
  },
  39164: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => zU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(91),
      KU = eU(39166),
      TU = eU(39153),
      wU = eU(10477),
      qU = eU(5339),
      uU = eU(5158),
      AU = eU(1466),
      lU = eU(39168),
      JU = eU(1173),
      WU = eU(5351),
      aU = eU(1435);

    function zU(UU) {
      let {
        tabs: jU,
        value: eU,
        onChange: nU,
        ariaLabel: zU,
        reselectable: fU,
        rowRef: tU,
        swipeable: HU = !1,
        dropdown: DU = !1
      } = UU;
      const RU = (0, OU.useRef)(null),
        LU = null !== tU && void 0 !== tU ? tU : RU,
        {
          tabs: SU,
          body: cU,
          pageTabs: NU
        } = (0, OU.useContext)(TU.f);
      (0, wU.d)(cU, HU && null !== SU, (UU => {
        const FU = jU.findIndex((UU => UU.value === eU)),
          OU = jU[FU + UU];
        void 0 !== OU && nU(OU.value)
      }));
      const XU = (0, JU.o)(AU.s) || DU || NU,
        oU = NU && jU.length < 2;
      if ((0, lU.c)(LU, {
          attached: null !== SU && !oU
        }), (0, OU.useLayoutEffect)((() => {
          const UU = LU.current,
            jU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SegmentedToggleOptionSelected");
          UU && jU && (0, WU.c)(UU, jU, "x")
        }), [eU, SU, LU, XU]), null === SU || oU) return null;
      const EU = jU.map((UU => ({
        value: UU.value,
        label: (0, aU.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": UU.value,
          children: [(0, aU.jsx)(KU.d, {
            icon: UU.icon
          }), (0, aU.jsx)("span", {
            className: "MenuBarTabLabel",
            children: UU.label
          })]
        }),
        ariaLabel: UU.label
      })));
      return (0, pU.createPortal)((0, aU.jsxs)("div", {
        ref: LU,
        className: FU()({
          MenuBarTabsDropdown: XU,
          MenuBarTabs: !XU
        }),
        children: [XU && (0, aU.jsx)(qU.e, {
          options: EU,
          value: eU,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: UU => {
            nU(UU.value)
          }
        }), !XU && (0, aU.jsx)(uU.b, {
          options: EU,
          value: eU,
          padTabs: "2",
          ariaLabel: zU,
          reselectable: fU,
          onChange: nU
        })]
      }), SU)
    }
  },
  39168: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU
    });
    var nU = eU(70);

    function FU(UU) {
      let {
        attached: jU = !0,
        onWheel: eU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FU = (0, nU.useRef)(eU);
      FU.current = eU, (0, nU.useEffect)((() => {
        if (!jU) return;
        const eU = UU.current;

        function nU(UU) {
          var jU;
          null === (jU = FU.current) || void 0 === jU || jU.call(FU), Math.abs(UU.deltaY) <= Math.abs(UU.deltaX) || eU.scrollWidth <= eU.clientWidth || (UU.preventDefault(), eU.scrollLeft += UU.deltaY)
        }
        return eU.addEventListener("wheel", nU, {
          passive: !1
        }), () => {
          eU.removeEventListener("wheel", nU)
        }
      }), [UU, jU])
    }
  },
  39153: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => KU,
      f: () => OU,
      i: () => TU
    });
    var nU = eU(70),
      FU = eU(91);
    const OU = (0, nU.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      pU = (0, nU.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function KU(UU) {
      let {
        children: jU
      } = UU;
      const eU = (0, nU.useContext)(OU).page;
      return null === eU ? null : (0, FU.createPortal)(jU, eU)
    }

    function TU(UU) {
      const jU = (0, nU.useContext)(pU);
      (0, nU.useLayoutEffect)((() => {
        if (UU) return jU((UU => UU + 1)), () => {
          jU((UU => UU - 1))
        }
      }), [UU, jU])
    }
  },
  39166: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU
    });
    var nU = eU(1899),
      FU = eU(1435);

    function OU(UU) {
      let {
        icon: jU
      } = UU;
      return "string" === typeof jU ? (0, FU.jsx)(nU.c, {
        name: jU
      }) : (0, FU.jsx)(jU, {})
    }
  },
  10477: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      d: () => uU
    });
    var nU = eU(70);
    const FU = "data-tab-swipe-ignore",
      OU = {
        [FU]: ""
      },
      pU = 60,
      KU = 2.5,
      TU = 700,
      wU = 24,
      qU = `input, textarea, select, [contenteditable], [${FU}]`;

    function uU(UU, jU, eU) {
      const FU = (0, nU.useRef)(eU);
      FU.current = eU, (0, nU.useEffect)((() => {
        const eU = UU.current;
        if (!jU || null === eU) return;
        let nU = null;
        const OU = UU => {
            nU = null;
            const jU = UU.touches[0];
            1 !== UU.touches.length || !(UU.target instanceof Element) || jU.clientX < wU || jU.clientX > window.innerWidth - wU || null !== UU.target.closest(qU) || (nU = {
              x: jU.clientX,
              y: jU.clientY,
              time: UU.timeStamp,
              target: UU.target
            })
          },
          uU = UU => {
            const jU = nU;
            if (nU = null, null === jU || UU.touches.length > 0 || UU.timeStamp - jU.time > TU) return;
            const OU = UU.changedTouches[0],
              wU = OU.clientX - jU.x,
              qU = OU.clientY - jU.y;
            Math.abs(wU) >= pU && Math.abs(wU) >= KU * Math.abs(qU) && ! function(UU, jU) {
              for (let eU = UU; null !== eU && eU !== jU; eU = eU.parentElement)
                if (eU.scrollWidth > eU.clientWidth + 1) {
                  const UU = getComputedStyle(eU).overflowX;
                  if ("auto" === UU || "scroll" === UU) return !0
                } return !1
            }(jU.target, eU) && FU.current(wU < 0 ? 1 : -1)
          },
          AU = () => {
            nU = null
          };
        return eU.addEventListener("touchstart", OU, {
          passive: !0
        }), eU.addEventListener("touchend", uU, {
          passive: !0
        }), eU.addEventListener("touchcancel", AU, {
          passive: !0
        }), () => {
          eU.removeEventListener("touchstart", OU), eU.removeEventListener("touchend", uU), eU.removeEventListener("touchcancel", AU)
        }
      }), [UU, jU])
    }
  },
  13099: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      h: () => TU
    });
    var nU = eU(15),
      FU = eU(1827),
      OU = eU(113);
    const pU = {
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

    function KU() {
      return (0, OU.isMobile)() && "function" === typeof navigator.vibrate
    }
    const TU = new class {
      constructor(UU) {
        this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(UU, jU) {
        var eU;
        if (!this.deps.enabled()) return;
        const nU = pU[UU],
          FU = null !== jU && void 0 !== jU ? jU : nU.pattern;
        if (null === FU) return void console.warn("No vibration pattern for", UU);
        const OU = this.deps.now();
        OU - this.lastAnyAt < 40 && nU.priority < this.playingPriority || OU - (null !== (eU = this.lastAt.get(UU)) && void 0 !== eU ? eU : -1 / 0) < nU.minGapMs || OU < this.playingUntil && nU.priority < this.playingPriority || (this.lastAt.set(UU, OU), this.lastAnyAt = OU, this.playingUntil = OU + FU.reduce(((UU, jU) => UU + jU), 0), this.playingPriority = nU.priority, this.deps.vibrate(FU))
      }
    }({
      vibrate: UU => {
        navigator.vibrate([...UU])
      },
      now: () => performance.now(),
      enabled: () => KU() && nU.e.get("isTouchScreen") && nU.e.get("clientEscMenuOptions").vibration && !(0, FU.f)()
    })
  },
  39538: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU
    });
    const nU = 10
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);