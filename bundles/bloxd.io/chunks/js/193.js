export const id = 193;
export const ids = [193, 293];
export const modules = {
  41665: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => rD,
      i: () => eD,
      l: () => hD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(4316),
      xD = FD(12639),
      dD = FD(41676),
      uD = FD(1447),
      pD = FD(12636),
      zD = FD(41669),
      jD = FD(1349);

    function tD(DD) {
      let {
        achievementKey: JD,
        unlockedAt: FD
      } = DD;
      const {
        t: kD,
        selectedLanguage: sD
      } = (0, uD.I)(), dD = (0, UD.j)(JD), tD = xD.f.getDefinition(JD);
      if (!dD || !tD) return null;
      const eD = null === FD ? tD.title : `${tD.title}\n${kD("achievements:unlockedOn",{date:(0,zD.c)(sD.code,FD)})}`;
      return (0, jD.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: eD,
        children: (0, jD.jsx)(pD.d, {
          scope: dD.scope,
          id: dD.name,
          locked: !1
        })
      })
    }

    function eD(DD) {
      var JD;
      let {
        unlock: FD,
        onPick: kD
      } = DD;
      const {
        t: sD
      } = (0, uD.I)(), UD = null === FD.achKey ? null : xD.f.getDefinition(FD.achKey);
      if (null !== FD.achKey && !UD) return null;
      const dD = null !== FD.achKey ? (0, jD.jsx)(tD, {
        achievementKey: FD.achKey,
        unlockedAt: FD.achUnlockedAt
      }) : (0, jD.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: sD("achievements:secretTitle"),
        children: (0, jD.jsx)(yD, {
          scope: FD.achScope
        })
      });
      return kD ? (0, jD.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (JD = null === UD || void 0 === UD ? void 0 : UD.title) && void 0 !== JD ? JD : sD("achievements:secretTitle"),
        onClick: kD,
        children: dD
      }) : dD
    }

    function yD(DD) {
      let {
        scope: JD
      } = DD;
      return (0, jD.jsx)(pD.d, {
        scope: JD,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function hD(DD) {
      return xD.f.getKnownKeys(DD)
    }

    function rD(DD) {
      let {
        showcase: JD,
        compact: FD = !1,
        showsEmptySlots: kD = !1,
        onPick: UD
      } = DD;
      const uD = hD(JD);
      return (0, jD.jsx)("div", {
        className: sD()("AchievementShowcaseBanner", {
          Compact: FD
        }),
        children: Array.from({
          length: kD ? dD.h : uD.length
        }, ((DD, JD) => {
          const kD = JD < uD.length ? uD[JD] : null,
            dD = null === kD ? null : xD.f.getDefinition(kD),
            pD = (0, jD.jsxs)(jD.Fragment, {
              children: [null !== kD && (0, jD.jsx)(tD, {
                achievementKey: kD,
                unlockedAt: null
              }), !FD && dD && (0, jD.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: dD.title
              })]
            });
          return UD && null !== kD && dD ? (0, jD.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": dD.title,
            onClick: () => {
              UD(kD)
            },
            children: pD
          }, kD) : (0, jD.jsx)("div", {
            className: sD()("AchievementShowcaseSlot", {
              Empty: null === dD
            }),
            children: pD
          }, null !== kD && void 0 !== kD ? kD : `empty${JD}`)
        }))
      })
    }
  },
  55357: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      PlayerProfileAchievements: () => qD,
      default: () => nD
    });
    FD(55361), FD(41656);
    var kD = FD(66),
      sD = FD(41696),
      UD = FD(1447),
      xD = FD(44692),
      dD = FD(44710),
      uD = FD(44701),
      pD = (FD(55364), FD(1748)),
      zD = FD(44600),
      jD = FD(44607),
      tD = FD(1558),
      eD = FD(41681),
      yD = FD(1349);

    function hD(DD) {
      let {
        player: JD,
        own: FD,
        openOnKey: kD
      } = DD;
      const sD = (0, eD.i)({
        ...(0, eD.d)(JD),
        achAll: !0
      });
      return (0, yD.jsx)(rD, {
        name: JD.name,
        state: sD,
        own: FD,
        openOnKey: kD
      })
    }

    function rD(DD) {
      let {
        name: JD,
        state: FD,
        own: kD = null,
        openOnKey: sD = null
      } = DD;
      const {
        t: dD
      } = (0, UD.I)(), pD = (0, zD.b)(), eD = "loaded" === FD.status ? FD.response : null, hD = (0, uD.l)(eD, kD), {
        snapshot: rD
      } = hD, GD = {
        claims: hD.claims,
        saveShowcase: hD.saveShowcase,
        rarities: pD,
        friends: null
      };
      return (0, yD.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, yD.jsx)(tD.c, {
          children: dD("achievements:playerAchievements", {
            name: JD
          })
        }), rD && (0, yD.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, yD.jsx)(xD.e, {
            level: rD.level
          })
        }), "loading" === FD.status && (0, yD.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === FD.status || eD && !rD) && (0, yD.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: dD("achievements:loadFailed")
        }), rD && (0, yD.jsx)(jD.c, {
          snapshot: rD,
          context: GD,
          openOnKey: sD,
          tabsInMenuBar: !1
        })]
      })
    }
    var GD = FD(44657),
      BD = FD(41665),
      LD = FD(41669),
      SD = FD(41687),
      fD = FD(55369);

    function nD(DD) {
      let {
        player: JD,
        isOwnProfile: FD
      } = DD;
      const kD = (0, eD.i)((0, eD.d)(JD));
      return (0, yD.jsx)(qD, {
        state: kD,
        isOwnProfile: FD,
        onClaim: dD.c,
        onSeeAll: DD => {
          ! function(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            pD.NotificationProvider.showCustomPopup({
              body: (0, yD.jsx)(hD, {
                player: DD,
                own: JD,
                openOnKey: FD
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(JD, FD ? uD.e : null, DD)
        }
      })
    }

    function qD(DD) {
      var JD;
      let {
        state: FD,
        isOwnProfile: kD,
        onClaim: sD,
        onSeeAll: xD
      } = DD;
      const {
        t: dD
      } = (0, UD.I)(), uD = "loaded" === FD.status ? FD.response.achView : void 0;
      if (null === uD || uD && !(0, SD.n)(uD, kD)) return null;
      const pD = "loaded" === FD.status && kD ? FD.response.achOwnClaimable : null;
      return (0, yD.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, yD.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: dD("achievements:tab")
        }), "loading" === FD.status && (0, yD.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === FD.status && (0, yD.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: dD("achievements:loadFailed")
        }), uD && ((null !== (JD = uD.achXp) && void 0 !== JD ? JD : 0) > 0 || (0, SD.m)(uD) ? (0, yD.jsx)(ID, {
          view: uD,
          isOwnProfile: kD,
          claim: pD && (0, SD.e)(pD),
          onClaim: sD,
          onSeeAll: xD
        }) : (0, yD.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: dD("achievements:noRecordYet")
        }))]
      })
    }

    function ID(DD) {
      var JD;
      let {
        view: FD,
        isOwnProfile: dD,
        claim: uD,
        onClaim: pD,
        onSeeAll: zD
      } = DD;
      const {
        t: jD,
        selectedLanguage: tD
      } = (0, UD.I)(), [eD, hD] = (0, kD.useState)(!1), rD = (0, BD.l)(FD.achShowcase), nD = (0, SD.j)(FD), qD = (0, SD.g)(nD.length), ID = (0, SD.d)(FD);
      return (0, yD.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [sD.c && (0, yD.jsx)(xD.e, {
          level: (0, sD.j)(null !== (JD = FD.achXp) && void 0 !== JD ? JD : 0),
          totalXp: dD ? FD.achXp : void 0
        }), uD && (0, yD.jsx)(fD.b, {
          claim: uD,
          onClaim: pD
        }), (rD.length > 0 || dD) && (0, yD.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, yD.jsx)(BD.e, {
            showcase: rD,
            showsEmptySlots: dD,
            onPick: zD
          }), dD && 0 === rD.length && (0, yD.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: jD("achievements:showcaseHint")
          })]
        }), nD.length > 0 && (0, yD.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (eD ? nD : nD.slice(0, qD)).map((DD => (0, yD.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, yD.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, LD.u)(jD, DD.achScope)
            }), (0, yD.jsx)(GD.c, {
              value: DD.achUnlocked,
              target: DD.achTotal,
              compact: !0
            })]
          }, DD.achScope)))
        }), qD < nD.length && (0, yD.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": eD,
          onClick: () => {
            hD(!eD)
          },
          children: eD ? jD("achievements:showLess") : jD("achievements:moreGames", {
            count: (nD.length - qD).toLocaleString(tD.code)
          })
        }), ID.length > 0 && (0, yD.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, yD.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: jD("achievements:latest")
          }), ID.map(((DD, JD) => {
            var FD;
            return (0, yD.jsx)(BD.i, {
              unlock: DD,
              onPick: () => {
                zD(DD.achKey)
              }
            }, null !== (FD = DD.achKey) && void 0 !== FD ? FD : `secret${JD}`)
          }))]
        }), (0, yD.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            zD(null)
          },
          children: jD("achievements:seeAll")
        })]
      })
    }
  },
  55369: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD
    });
    var kD = FD(1447),
      sD = FD(1862),
      UD = FD(44632),
      xD = FD(41669),
      dD = FD(1349);

    function uD(DD) {
      let {
        claim: JD,
        onClaim: FD
      } = DD;
      const {
        t: uD,
        selectedLanguage: pD
      } = (0, kD.I)(), zD = pD.code, jD = (0, UD.f)(JD.keys.join()), tD = JD.keys.length, eD = tD > 0, yD = (0, xD.S)(uD, zD, JD.xp);
      let hD = null;
      if (JD.inGames > 0) {
        const DD = {
          count: JD.inGames.toLocaleString(zD)
        };
        hD = null === JD.inGameScope ? uD(eD ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", DD) : uD(eD ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...DD,
          game: (0, xD.u)(uD, JD.inGameScope)
        })
      }
      return (0, dD.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [tD > 0 && (0, dD.jsx)(sD.q, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: jD.claiming,
          onClick: () => {
            jD.send((() => FD(JD.keys)))
          },
          children: [1 === tD ? uD("achievements:profileClaimOne") : uD("achievements:profileClaimMany", {
            count: tD.toLocaleString(zD)
          }), ...null === yD ? [] : [yD]].join(" \xb7 ")
        }), jD.failed && (0, dD.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: uD("achievements:claimFailed")
        }), null !== hD && (0, dD.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: hD
        })]
      })
    }
  },
  41687: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      e: () => uD,
      g: () => jD,
      j: () => pD,
      m: () => xD,
      n: () => dD
    });
    var kD = FD(12639),
      sD = FD(4323),
      UD = FD(4316);

    function xD(DD) {
      return DD.achRecent.length > 0 || DD.achSets.some((DD => DD.achUnlocked > 0))
    }

    function dD(DD, JD) {
      var FD;
      return JD || (null !== (FD = DD.achXp) && void 0 !== FD ? FD : 0) > 0 || xD(DD)
    }

    function uD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.f;
      const FD = [],
        xD = [];
      let dD = 0;
      for (const kD of DD) {
        const DD = JD.getDefinition(kD);
        DD && (JD.isClaimableIn(kD, []) ? (FD.push(kD), dD += (0, sD.Q)(DD)) : xD.push((0, UD.j)(kD).scope))
      }
      if (0 === FD.length && 0 === xD.length) return null;
      const uD = new Set(xD);
      return {
        keys: FD,
        xp: dD,
        inGames: xD.length,
        inGameScope: 1 === uD.size ? [...uD][0] : null
      }
    }

    function pD(DD) {
      return DD.achSets.filter((DD => DD.achScope !== sD.W && DD.achUnlocked > 0)).sort(((DD, JD) => JD.achUnlocked - DD.achUnlocked || JD.achUnlocked / JD.achTotal - DD.achUnlocked / DD.achTotal))
    }
    const zD = 4;

    function jD(DD) {
      return DD > zD + 1 ? zD : DD
    }

    function tD(DD) {
      return DD.achRecent.filter((JD => null === JD.achKey || !DD.achShowcase.includes(JD.achKey)))
    }
  },
  38277: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => GD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(84),
      dD = FD(38283),
      uD = FD(38268),
      pD = FD(9577),
      zD = FD(5051),
      jD = FD(4850),
      tD = FD(1377),
      eD = FD(38292),
      yD = FD(1127),
      hD = FD(38299),
      rD = FD(1349);

    function GD(DD) {
      let {
        tabs: JD,
        value: FD,
        onChange: kD,
        ariaLabel: GD,
        reselectable: BD,
        rowRef: LD,
        swipeable: SD = !1,
        dropdown: fD = !1
      } = DD;
      const nD = (0, UD.useRef)(null),
        qD = null !== LD && void 0 !== LD ? LD : nD,
        {
          tabs: ID,
          body: cD
        } = (0, UD.useContext)(uD.i);
      (0, pD.h)(cD, SD && null !== ID, (DD => {
        const sD = JD.findIndex((DD => DD.value === FD)),
          UD = JD[sD + DD];
        void 0 !== UD && kD(UD.value)
      }));
      const CD = (0, yD.n)(tD.i) || fD;
      if ((0, eD.c)(qD, {
          attached: null !== ID
        }), (0, UD.useLayoutEffect)((() => {
          const DD = qD.current,
            JD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".SegmentedToggleOptionSelected");
          DD && JD && (0, hD.d)(DD, JD, "x")
        }), [FD, ID, qD, CD]), null === ID) return null;
      const ZD = JD.map((DD => ({
        value: DD.value,
        label: (0, rD.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": DD.value,
          children: [(0, rD.jsx)(dD.b, {
            icon: DD.icon
          }), (0, rD.jsx)("span", {
            className: "MenuBarTabLabel",
            children: DD.label
          })]
        }),
        ariaLabel: DD.label
      })));
      return (0, xD.createPortal)((0, rD.jsxs)("div", {
        ref: qD,
        className: sD()({
          MenuBarTabsDropdown: CD,
          MenuBarTabs: !CD
        }),
        children: [CD && (0, rD.jsx)(zD.e, {
          options: ZD,
          value: FD,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: DD => {
            kD(DD.value)
          }
        }), !CD && (0, rD.jsx)(jD.c, {
          options: ZD,
          value: FD,
          padTabs: "2",
          ariaLabel: GD,
          reselectable: BD,
          onChange: kD
        })]
      }), ID)
    }
  },
  38292: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    var kD = FD(66);

    function sD(DD) {
      let {
        attached: JD = !0,
        onWheel: FD
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const sD = (0, kD.useRef)(FD);
      sD.current = FD, (0, kD.useEffect)((() => {
        if (!JD) return;
        const FD = DD.current;

        function kD(DD) {
          var JD;
          null === (JD = sD.current) || void 0 === JD || JD.call(sD), Math.abs(DD.deltaY) <= Math.abs(DD.deltaX) || FD.scrollWidth <= FD.clientWidth || (DD.preventDefault(), FD.scrollLeft += DD.deltaY)
        }
        return FD.addEventListener("wheel", kD, {
          passive: !1
        }), () => {
          FD.removeEventListener("wheel", kD)
        }
      }), [DD, JD])
    }
  },
  38268: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      e: () => dD,
      i: () => UD,
      l: () => uD
    });
    var kD = FD(66),
      sD = FD(84);
    const UD = (0, kD.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        }
      }),
      xD = (0, kD.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function dD(DD) {
      let {
        children: JD
      } = DD;
      const FD = (0, kD.useContext)(UD).page;
      return null === FD ? null : (0, sD.createPortal)(JD, FD)
    }

    function uD(DD) {
      const JD = (0, kD.useContext)(xD);
      (0, kD.useLayoutEffect)((() => {
        if (DD) return JD((DD => DD + 1)), () => {
          JD((DD => DD - 1))
        }
      }), [DD, JD])
    }
  },
  38283: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD
    });
    var kD = FD(1788),
      sD = FD(1349);

    function UD(DD) {
      let {
        icon: JD
      } = DD;
      return "string" === typeof JD ? (0, sD.jsx)(kD.e, {
        name: JD
      }) : (0, sD.jsx)(JD, {})
    }
  },
  9577: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => jD
    });
    var kD = FD(66);
    const sD = "data-tab-swipe-ignore",
      UD = {
        [sD]: ""
      },
      xD = 60,
      dD = 2.5,
      uD = 700,
      pD = 24,
      zD = `input, textarea, select, [contenteditable], [${sD}]`;

    function jD(DD, JD, FD) {
      const sD = (0, kD.useRef)(FD);
      sD.current = FD, (0, kD.useEffect)((() => {
        const FD = DD.current;
        if (!JD || null === FD) return;
        let kD = null;
        const UD = DD => {
            kD = null;
            const JD = DD.touches[0];
            1 !== DD.touches.length || !(DD.target instanceof Element) || JD.clientX < pD || JD.clientX > window.innerWidth - pD || null !== DD.target.closest(zD) || (kD = {
              x: JD.clientX,
              y: JD.clientY,
              time: DD.timeStamp,
              target: DD.target
            })
          },
          jD = DD => {
            const JD = kD;
            if (kD = null, null === JD || DD.touches.length > 0 || DD.timeStamp - JD.time > uD) return;
            const UD = DD.changedTouches[0],
              pD = UD.clientX - JD.x,
              zD = UD.clientY - JD.y;
            Math.abs(pD) >= xD && Math.abs(pD) >= dD * Math.abs(zD) && ! function(DD, JD) {
              for (let FD = DD; null !== FD && FD !== JD; FD = FD.parentElement)
                if (FD.scrollWidth > FD.clientWidth + 1) {
                  const DD = getComputedStyle(FD).overflowX;
                  if ("auto" === DD || "scroll" === DD) return !0
                } return !1
            }(JD.target, FD) && sD.current(pD < 0 ? 1 : -1)
          },
          tD = () => {
            kD = null
          };
        return FD.addEventListener("touchstart", UD, {
          passive: !0
        }), FD.addEventListener("touchend", jD, {
          passive: !0
        }), FD.addEventListener("touchcancel", tD, {
          passive: !0
        }), () => {
          FD.removeEventListener("touchstart", UD), FD.removeEventListener("touchend", jD), FD.removeEventListener("touchcancel", tD)
        }
      }), [DD, JD])
    }
  },
  12164: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => uD
    });
    var kD = FD(18),
      sD = FD(1725),
      UD = FD(105);
    const xD = {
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

    function dD() {
      return (0, UD.isMobile)() && "function" === typeof navigator.vibrate
    }
    const uD = new class {
      constructor(DD) {
        this.deps = DD, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(DD, JD) {
        var FD;
        if (!this.deps.enabled()) return;
        const kD = xD[DD],
          sD = null !== JD && void 0 !== JD ? JD : kD.pattern;
        if (null === sD) return void console.warn("No vibration pattern for", DD);
        const UD = this.deps.now();
        UD - this.lastAnyAt < 40 && kD.priority < this.playingPriority || UD - (null !== (FD = this.lastAt.get(DD)) && void 0 !== FD ? FD : -1 / 0) < kD.minGapMs || UD < this.playingUntil && kD.priority < this.playingPriority || (this.lastAt.set(DD, UD), this.lastAnyAt = UD, this.playingUntil = UD + sD.reduce(((DD, JD) => DD + JD), 0), this.playingPriority = kD.priority, this.deps.vibrate(sD))
      }
    }({
      vibrate: DD => {
        navigator.vibrate([...DD])
      },
      now: () => performance.now(),
      enabled: () => dD() && kD.e.get("isTouchScreen") && kD.e.get("clientEscMenuOptions").vibration && !(0, sD.h)()
    })
  },
  38299: (DD, JD, FD) => {
    function kD(DD, JD, FD) {
      "x" === FD ? DD.scrollLeft = Math.min(JD.offsetLeft, Math.max(DD.scrollLeft, JD.offsetLeft + JD.offsetWidth - DD.clientWidth)) : DD.scrollTop = Math.min(JD.offsetTop, Math.max(DD.scrollTop, JD.offsetTop + JD.offsetHeight - DD.clientHeight))
    }
    FD.d(JD, {
      d: () => kD
    })
  },
  38950: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = 10
  },
  55364: () => {},
  55361: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);