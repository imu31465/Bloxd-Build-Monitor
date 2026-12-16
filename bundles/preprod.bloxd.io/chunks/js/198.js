export const id = 198;
export const ids = [198, 298];
export const modules = {
  42069: (II, JI, iI) => {
    iI.d(JI, {
      e: () => LI,
      g: () => eI,
      j: () => DI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(4566),
      EI = iI(38357),
      gI = iI(42073),
      wI = iI(1566),
      MI = iI(38350),
      uI = iI(42071),
      xI = iI(1453);

    function kI(II) {
      let {
        achievementKey: JI,
        unlockedAt: iI
      } = II;
      const {
        t: pI,
        selectedLanguage: rI
      } = (0, wI.D)(), gI = (0, mI.j)(JI), kI = EI.d.getDefinition(JI);
      if (!gI || !kI) return null;
      const eI = null === iI ? kI.title : `${kI.title}\n${pI("achievements:unlockedOn",{date:(0,uI.b)(rI.code,iI)})}`;
      return (0, xI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: eI,
        children: (0, xI.jsx)(MI.b, {
          scope: gI.scope,
          id: gI.name,
          locked: !1
        })
      })
    }

    function eI(II) {
      var JI;
      let {
        unlock: iI,
        onPick: pI
      } = II;
      const {
        t: rI
      } = (0, wI.D)(), mI = null === iI.achKey ? null : EI.d.getDefinition(iI.achKey);
      if (null !== iI.achKey && !mI) return null;
      const gI = null !== iI.achKey ? (0, xI.jsx)(kI, {
        achievementKey: iI.achKey,
        unlockedAt: iI.achUnlockedAt
      }) : (0, xI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: rI("achievements:secretTitle"),
        children: (0, xI.jsx)(PI, {
          scope: iI.achScope
        })
      });
      return pI ? (0, xI.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (JI = null === mI || void 0 === mI ? void 0 : mI.title) && void 0 !== JI ? JI : rI("achievements:secretTitle"),
        onClick: pI,
        children: gI
      }) : gI
    }

    function PI(II) {
      let {
        scope: JI
      } = II;
      return (0, xI.jsx)(MI.b, {
        scope: JI,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function DI(II) {
      return EI.d.getKnownKeys(II)
    }

    function LI(II) {
      let {
        showcase: JI,
        compact: iI = !1,
        showsEmptySlots: pI = !1,
        onPick: mI
      } = II;
      const wI = DI(JI);
      return (0, xI.jsx)("div", {
        className: rI()("AchievementShowcaseBanner", {
          Compact: iI
        }),
        children: Array.from({
          length: pI ? gI.e : wI.length
        }, ((II, JI) => {
          const pI = JI < wI.length ? wI[JI] : null,
            gI = null === pI ? null : EI.d.getDefinition(pI),
            MI = (0, xI.jsxs)(xI.Fragment, {
              children: [null !== pI && (0, xI.jsx)(kI, {
                achievementKey: pI,
                unlockedAt: null
              }), !iI && gI && (0, xI.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: gI.title
              })]
            });
          return mI && null !== pI && gI ? (0, xI.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": gI.title,
            onClick: () => {
              mI(pI)
            },
            children: MI
          }, pI) : (0, xI.jsx)("div", {
            className: rI()("AchievementShowcaseSlot", {
              Empty: null === gI
            }),
            children: MI
          }, null !== pI && void 0 !== pI ? pI : `empty${JI}`)
        }))
      })
    }
  },
  56058: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      PlayerProfileAchievements: () => cI,
      default: () => yI
    });
    iI(56063), iI(42060);
    var pI = iI(66),
      rI = iI(41661),
      mI = iI(1566),
      EI = iI(45104),
      gI = iI(45119),
      wI = iI(45111),
      MI = (iI(56071), iI(1857)),
      uI = iI(45008),
      xI = iI(45012),
      kI = iI(1674),
      eI = iI(42082),
      PI = iI(1453);

    function DI(II) {
      let {
        player: JI,
        own: iI,
        openOnKey: pI
      } = II;
      const rI = (0, eI.g)({
        ...(0, eI.e)(JI),
        achAll: !0
      });
      return (0, PI.jsx)(LI, {
        name: JI.name,
        state: rI,
        own: iI,
        openOnKey: pI
      })
    }

    function LI(II) {
      let {
        name: JI,
        state: iI,
        own: pI = null,
        openOnKey: rI = null
      } = II;
      const {
        t: gI
      } = (0, mI.D)(), MI = (0, uI.b)(), eI = "loaded" === iI.status ? iI.response : null, DI = (0, wI.i)(eI, pI), {
        snapshot: LI
      } = DI, XI = {
        claims: DI.claims,
        saveShowcase: DI.saveShowcase,
        rarities: MI,
        friends: null
      };
      return (0, PI.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, PI.jsx)(kI.b, {
          children: gI("achievements:playerAchievements", {
            name: JI
          })
        }), LI && (0, PI.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, PI.jsx)(EI.d, {
            level: LI.level
          })
        }), "loading" === iI.status && (0, PI.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === iI.status || eI && !LI) && (0, PI.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: gI("achievements:loadFailed")
        }), LI && (0, PI.jsx)(xI.c, {
          snapshot: LI,
          context: XI,
          openOnKey: rI,
          tabsInMenuBar: !1
        })]
      })
    }
    var XI = iI(45066),
      HI = iI(42069),
      qI = iI(42071),
      hI = iI(45126),
      ZI = iI(42089),
      KI = iI(56073);

    function yI(II) {
      let {
        player: JI,
        isOwnProfile: iI
      } = II;
      const pI = (0, eI.g)((0, eI.e)(JI));
      return (0, PI.jsx)(cI, {
        state: pI,
        isOwnProfile: iI,
        onClaim: gI.d,
        onSeeAll: II => {
          ! function(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            MI.NotificationProvider.showCustomPopup({
              body: (0, PI.jsx)(DI, {
                player: II,
                own: JI,
                openOnKey: iI
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(JI, iI ? wI.d : null, II)
        }
      })
    }

    function cI(II) {
      var JI;
      let {
        state: iI,
        isOwnProfile: pI,
        onClaim: rI,
        onSeeAll: EI
      } = II;
      const {
        t: gI
      } = (0, mI.D)(), wI = (0, hI.b)(), MI = "loaded" === iI.status ? iI.response.achView : void 0;
      if (null === MI || MI && !(0, ZI.o)(MI, pI)) return null;
      const uI = "loaded" === iI.status && pI ? iI.response.achOwnClaimable : null;
      return (0, PI.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, PI.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: gI("achievements:tab")
        }), "loading" === iI.status && (0, PI.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === iI.status && (0, PI.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: gI("achievements:loadFailed")
        }), MI && ((null !== (JI = MI.achXp) && void 0 !== JI ? JI : 0) > 0 || (0, ZI.l)(MI) ? (0, PI.jsx)(nI, {
          view: MI,
          isOwnProfile: pI,
          claim: uI && (0, ZI.f)(uI, wI),
          onClaim: rI,
          onSeeAll: EI
        }) : (0, PI.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: gI("achievements:noRecordYet")
        }))]
      })
    }

    function nI(II) {
      var JI;
      let {
        view: iI,
        isOwnProfile: gI,
        claim: wI,
        onClaim: MI,
        onSeeAll: uI
      } = II;
      const {
        t: xI,
        selectedLanguage: kI
      } = (0, mI.D)(), [eI, DI] = (0, pI.useState)(!1), LI = (0, HI.j)(iI.achShowcase), hI = (0, ZI.k)(iI), yI = (0, ZI.i)(hI.length), cI = (0, ZI.c)(iI);
      return (0, PI.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [rI.b && (0, PI.jsx)(EI.d, {
          level: (0, rI.g)(null !== (JI = iI.achXp) && void 0 !== JI ? JI : 0),
          totalXp: gI ? iI.achXp : void 0
        }), wI && (0, PI.jsx)(KI.d, {
          claim: wI,
          onClaim: MI
        }), (LI.length > 0 || gI) && (0, PI.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, PI.jsx)(HI.e, {
            showcase: LI,
            showsEmptySlots: gI,
            onPick: uI
          }), gI && 0 === LI.length && (0, PI.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: xI("achievements:showcaseHint")
          })]
        }), hI.length > 0 && (0, PI.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (eI ? hI : hI.slice(0, yI)).map((II => (0, PI.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, PI.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, qI.A)(xI, II.achScope)
            }), (0, PI.jsx)(XI.e, {
              value: II.achUnlocked,
              target: II.achTotal,
              compact: !0
            })]
          }, II.achScope)))
        }), yI < hI.length && (0, PI.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": eI,
          onClick: () => {
            DI(!eI)
          },
          children: eI ? xI("achievements:showLess") : xI("achievements:moreGames", {
            count: (hI.length - yI).toLocaleString(kI.code)
          })
        }), cI.length > 0 && (0, PI.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, PI.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: xI("achievements:latest")
          }), cI.map(((II, JI) => {
            var iI;
            return (0, PI.jsx)(HI.g, {
              unlock: II,
              onPick: () => {
                uI(II.achKey)
              }
            }, null !== (iI = II.achKey) && void 0 !== iI ? iI : `secret${JI}`)
          }))]
        }), (0, PI.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            uI(null)
          },
          children: xI("achievements:seeAll")
        })]
      })
    }
  },
  56073: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI
    });
    var pI = iI(1566),
      rI = iI(2008),
      mI = iI(45036),
      EI = iI(42071),
      gI = iI(1453);

    function wI(II) {
      let {
        claim: JI,
        onClaim: iI
      } = II;
      const {
        t: wI,
        selectedLanguage: MI
      } = (0, pI.D)(), uI = MI.code, xI = (0, mI.h)(JI.keys.join()), kI = JI.keys.length, eI = kI > 0, PI = (0, EI.M)(wI, uI, JI.xp);
      let DI = null;
      if (JI.inGames > 0) {
        const II = {
          count: JI.inGames.toLocaleString(uI)
        };
        DI = null === JI.inGameScope ? wI(eI ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", II) : wI(eI ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...II,
          game: (0, EI.A)(wI, JI.inGameScope)
        })
      }
      return (0, gI.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [kI > 0 && (0, gI.jsx)(rI.p, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: xI.claiming,
          onClick: () => {
            xI.send((() => iI(JI.keys)))
          },
          children: [1 === kI ? wI("achievements:profileClaimOne") : wI("achievements:profileClaimMany", {
            count: kI.toLocaleString(uI)
          }), ...null === PI ? [] : [PI]].join(" \xb7 ")
        }), xI.failed && (0, gI.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: wI("achievements:claimFailed")
        }), null !== DI && (0, gI.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: DI
        })]
      })
    }
  },
  42089: (II, JI, iI) => {
    iI.d(JI, {
      c: () => kI,
      f: () => wI,
      i: () => xI,
      k: () => MI,
      l: () => EI,
      o: () => gI
    });
    var pI = iI(38357),
      rI = iI(4572),
      mI = iI(4566);

    function EI(II) {
      return II.achRecent.length > 0 || II.achSets.some((II => II.achUnlocked > 0))
    }

    function gI(II, JI) {
      var iI;
      return JI || (null !== (iI = II.achXp) && void 0 !== iI ? iI : 0) > 0 || EI(II)
    }

    function wI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.d;
      const EI = [],
        gI = [];
      let wI = 0;
      for (const pI of II) {
        const II = iI.getDefinition(pI);
        II && iI.givesClaimAt(pI, JI) && (iI.isClaimableIn(pI, []) ? (EI.push(pI), wI += (0, rI.ib)(II)) : gI.push((0, mI.j)(pI).scope))
      }
      if (0 === EI.length && 0 === gI.length) return null;
      const MI = new Set(gI);
      return {
        keys: EI,
        xp: wI,
        inGames: gI.length,
        inGameScope: 1 === MI.size ? [...MI][0] : null
      }
    }

    function MI(II) {
      return II.achSets.filter((II => II.achScope !== rI.mb && II.achUnlocked > 0)).sort(((II, JI) => JI.achUnlocked - II.achUnlocked || JI.achUnlocked / JI.achTotal - II.achUnlocked / II.achTotal))
    }
    const uI = 4;

    function xI(II) {
      return II > uI + 1 ? uI : II
    }

    function kI(II) {
      return II.achRecent.filter((JI => null === JI.achKey || !II.achShowcase.includes(JI.achKey)))
    }
  },
  38629: (II, JI, iI) => {
    iI.d(JI, {
      c: () => XI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(88),
      gI = iI(38638),
      wI = iI(38617),
      MI = iI(9951),
      uI = iI(5349),
      xI = iI(5158),
      kI = iI(1477),
      eI = iI(38647),
      PI = iI(1182),
      DI = iI(5361),
      LI = iI(1453);

    function XI(II) {
      let {
        tabs: JI,
        value: iI,
        onChange: pI,
        ariaLabel: XI,
        reselectable: HI,
        rowRef: qI,
        swipeable: hI = !1,
        dropdown: ZI = !1
      } = II;
      const KI = (0, mI.useRef)(null),
        yI = null !== qI && void 0 !== qI ? qI : KI,
        {
          tabs: cI,
          body: nI
        } = (0, mI.useContext)(wI.g);
      (0, MI.e)(nI, hI && null !== cI, (II => {
        const rI = JI.findIndex((II => II.value === iI)),
          mI = JI[rI + II];
        void 0 !== mI && pI(mI.value)
      }));
      const CI = (0, PI.n)(kI.t) || ZI;
      if ((0, eI.b)(yI, {
          attached: null !== cI
        }), (0, mI.useLayoutEffect)((() => {
          const II = yI.current,
            JI = null === II || void 0 === II ? void 0 : II.querySelector(".SegmentedToggleOptionSelected");
          II && JI && (0, DI.c)(II, JI, "x")
        }), [iI, cI, yI, CI]), null === cI) return null;
      const FI = JI.map((II => ({
        value: II.value,
        label: (0, LI.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": II.value,
          children: [(0, LI.jsx)(gI.b, {
            icon: II.icon
          }), (0, LI.jsx)("span", {
            className: "MenuBarTabLabel",
            children: II.label
          })]
        }),
        ariaLabel: II.label
      })));
      return (0, EI.createPortal)((0, LI.jsxs)("div", {
        ref: yI,
        className: rI()({
          MenuBarTabsDropdown: CI,
          MenuBarTabs: !CI
        }),
        children: [CI && (0, LI.jsx)(uI.e, {
          options: FI,
          value: iI,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: II => {
            pI(II.value)
          }
        }), !CI && (0, LI.jsx)(xI.c, {
          options: FI,
          value: iI,
          padTabs: "2",
          ariaLabel: XI,
          reselectable: HI,
          onChange: pI
        })]
      }), cI)
    }
  },
  38647: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    var pI = iI(66);

    function rI(II) {
      let {
        attached: JI = !0,
        onWheel: iI
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const rI = (0, pI.useRef)(iI);
      rI.current = iI, (0, pI.useEffect)((() => {
        if (!JI) return;
        const iI = II.current;

        function pI(II) {
          var JI;
          null === (JI = rI.current) || void 0 === JI || JI.call(rI), Math.abs(II.deltaY) <= Math.abs(II.deltaX) || iI.scrollWidth <= iI.clientWidth || (II.preventDefault(), iI.scrollLeft += II.deltaY)
        }
        return iI.addEventListener("wheel", pI, {
          passive: !1
        }), () => {
          iI.removeEventListener("wheel", pI)
        }
      }), [II, JI])
    }
  },
  38617: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      e: () => gI,
      g: () => mI,
      h: () => wI
    });
    var pI = iI(66),
      rI = iI(88);
    const mI = (0, pI.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        }
      }),
      EI = (0, pI.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function gI(II) {
      let {
        children: JI
      } = II;
      const iI = (0, pI.useContext)(mI).page;
      return null === iI ? null : (0, rI.createPortal)(JI, iI)
    }

    function wI(II) {
      const JI = (0, pI.useContext)(EI);
      (0, pI.useLayoutEffect)((() => {
        if (II) return JI((II => II + 1)), () => {
          JI((II => II - 1))
        }
      }), [II, JI])
    }
  },
  38638: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI
    });
    var pI = iI(1908),
      rI = iI(1453);

    function mI(II) {
      let {
        icon: JI
      } = II;
      return "string" === typeof JI ? (0, rI.jsx)(pI.d, {
        name: JI
      }) : (0, rI.jsx)(JI, {})
    }
  },
  9951: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      e: () => xI
    });
    var pI = iI(66);
    const rI = "data-tab-swipe-ignore",
      mI = {
        [rI]: ""
      },
      EI = 60,
      gI = 2.5,
      wI = 700,
      MI = 24,
      uI = `input, textarea, select, [contenteditable], [${rI}]`;

    function xI(II, JI, iI) {
      const rI = (0, pI.useRef)(iI);
      rI.current = iI, (0, pI.useEffect)((() => {
        const iI = II.current;
        if (!JI || null === iI) return;
        let pI = null;
        const mI = II => {
            pI = null;
            const JI = II.touches[0];
            1 !== II.touches.length || !(II.target instanceof Element) || JI.clientX < MI || JI.clientX > window.innerWidth - MI || null !== II.target.closest(uI) || (pI = {
              x: JI.clientX,
              y: JI.clientY,
              time: II.timeStamp,
              target: II.target
            })
          },
          xI = II => {
            const JI = pI;
            if (pI = null, null === JI || II.touches.length > 0 || II.timeStamp - JI.time > wI) return;
            const mI = II.changedTouches[0],
              MI = mI.clientX - JI.x,
              uI = mI.clientY - JI.y;
            Math.abs(MI) >= EI && Math.abs(MI) >= gI * Math.abs(uI) && ! function(II, JI) {
              for (let iI = II; null !== iI && iI !== JI; iI = iI.parentElement)
                if (iI.scrollWidth > iI.clientWidth + 1) {
                  const II = getComputedStyle(iI).overflowX;
                  if ("auto" === II || "scroll" === II) return !0
                } return !1
            }(JI.target, iI) && rI.current(MI < 0 ? 1 : -1)
          },
          kI = () => {
            pI = null
          };
        return iI.addEventListener("touchstart", mI, {
          passive: !0
        }), iI.addEventListener("touchend", xI, {
          passive: !0
        }), iI.addEventListener("touchcancel", kI, {
          passive: !0
        }), () => {
          iI.removeEventListener("touchstart", mI), iI.removeEventListener("touchend", xI), iI.removeEventListener("touchcancel", kI)
        }
      }), [II, JI])
    }
  },
  12527: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      e: () => wI
    });
    var pI = iI(12),
      rI = iI(1829),
      mI = iI(114);
    const EI = {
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

    function gI() {
      return (0, mI.isMobile)() && "function" === typeof navigator.vibrate
    }
    const wI = new class {
      constructor(II) {
        this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(II, JI) {
        var iI;
        if (!this.deps.enabled()) return;
        const pI = EI[II],
          rI = null !== JI && void 0 !== JI ? JI : pI.pattern;
        if (null === rI) return void console.warn("No vibration pattern for", II);
        const mI = this.deps.now();
        mI - this.lastAnyAt < 40 && pI.priority < this.playingPriority || mI - (null !== (iI = this.lastAt.get(II)) && void 0 !== iI ? iI : -1 / 0) < pI.minGapMs || mI < this.playingUntil && pI.priority < this.playingPriority || (this.lastAt.set(II, mI), this.lastAnyAt = mI, this.playingUntil = mI + rI.reduce(((II, JI) => II + JI), 0), this.playingPriority = pI.priority, this.deps.vibrate(rI))
      }
    }({
      vibrate: II => {
        navigator.vibrate([...II])
      },
      now: () => performance.now(),
      enabled: () => gI() && pI.d.get("isTouchScreen") && pI.d.get("clientEscMenuOptions").vibration && !(0, rI.f)()
    })
  },
  39331: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = 10
  },
  56071: () => {},
  56063: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);