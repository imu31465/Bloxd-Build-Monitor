export const id = 206;
export const ids = [206, 302];
export const modules = {
  41646: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => xO,
      g: () => zO,
      k: () => PO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(4406),
      IO = MO(38497),
      uO = MO(41661),
      kO = MO(1489),
      aO = MO(38485),
      QO = MO(41655),
      LO = MO(1386);

    function gO(OO) {
      let {
        achievementKey: DO,
        unlockedAt: MO
      } = OO;
      const {
        t: TO,
        selectedLanguage: SO
      } = (0, kO.E)(), uO = (0, HO.m)(DO), gO = IO.d.getDefinition(DO);
      if (!uO || !gO) return null;
      const zO = null === MO ? gO.title : `${gO.title}\n${TO("achievements:unlockedOn",{date:(0,QO.e)(SO.code,MO)})}`;
      return (0, LO.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: zO,
        children: (0, LO.jsx)(aO.c, {
          scope: uO.scope,
          id: uO.name,
          locked: !1
        })
      })
    }

    function zO(OO) {
      var DO;
      let {
        unlock: MO,
        onPick: TO
      } = OO;
      const {
        t: SO
      } = (0, kO.E)(), HO = null === MO.achKey ? null : IO.d.getDefinition(MO.achKey);
      if (null !== MO.achKey && !HO) return null;
      const uO = null !== MO.achKey ? (0, LO.jsx)(gO, {
        achievementKey: MO.achKey,
        unlockedAt: MO.achUnlockedAt
      }) : (0, LO.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: SO("achievements:secretTitle"),
        children: (0, LO.jsx)(EO, {
          scope: MO.achScope
        })
      });
      return TO ? (0, LO.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (DO = null === HO || void 0 === HO ? void 0 : HO.title) && void 0 !== DO ? DO : SO("achievements:secretTitle"),
        onClick: TO,
        children: uO
      }) : uO
    }

    function EO(OO) {
      let {
        scope: DO
      } = OO;
      return (0, LO.jsx)(aO.c, {
        scope: DO,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function PO(OO) {
      return IO.d.getKnownKeys(OO)
    }

    function xO(OO) {
      let {
        showcase: DO,
        compact: MO = !1,
        showsEmptySlots: TO = !1,
        onPick: HO
      } = OO;
      const kO = PO(DO);
      return (0, LO.jsx)("div", {
        className: SO()("AchievementShowcaseBanner", {
          Compact: MO
        }),
        children: Array.from({
          length: TO ? uO.d : kO.length
        }, ((OO, DO) => {
          const TO = DO < kO.length ? kO[DO] : null,
            uO = null === TO ? null : IO.d.getDefinition(TO),
            aO = (0, LO.jsxs)(LO.Fragment, {
              children: [null !== TO && (0, LO.jsx)(gO, {
                achievementKey: TO,
                unlockedAt: null
              }), !MO && uO && (0, LO.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: uO.title
              })]
            });
          return HO && null !== TO && uO ? (0, LO.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": uO.title,
            onClick: () => {
              HO(TO)
            },
            children: aO
          }, TO) : (0, LO.jsx)("div", {
            className: SO()("AchievementShowcaseSlot", {
              Empty: null === uO
            }),
            children: aO
          }, null !== TO && void 0 !== TO ? TO : `empty${DO}`)
        }))
      })
    }
  },
  55424: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      PlayerProfileAchievements: () => RO,
      default: () => AO
    });
    MO(41639);
    var TO = MO(63),
      SO = MO(41257),
      HO = MO(1489),
      IO = MO(44670),
      uO = MO(44678),
      kO = MO(44673),
      aO = MO(1804),
      QO = MO(44258),
      LO = MO(44630),
      gO = MO(1602),
      zO = MO(41666),
      EO = MO(1386);

    function PO(OO) {
      let {
        player: DO,
        own: MO,
        openOnKey: TO
      } = OO;
      const SO = (0, zO.j)({
        ...(0, zO.d)(DO),
        achAll: !0
      });
      return (0, EO.jsx)(xO, {
        name: DO.name,
        state: SO,
        own: MO,
        openOnKey: TO
      })
    }

    function xO(OO) {
      let {
        name: DO,
        state: MO,
        own: TO = null,
        openOnKey: SO = null
      } = OO;
      const {
        t: uO
      } = (0, HO.E)(), aO = (0, QO.d)(), zO = "loaded" === MO.status ? MO.response : null, PO = (0, kO.m)(zO, TO), {
        snapshot: xO
      } = PO, XO = {
        claims: PO.claims,
        saveShowcase: PO.saveShowcase,
        rarities: aO,
        friends: null
      };
      return (0, EO.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, EO.jsx)(gO.b, {
          children: uO("achievements:playerAchievements", {
            name: DO
          })
        }), xO && (0, EO.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, EO.jsx)(IO.d, {
            level: xO.level
          })
        }), "loading" === MO.status && (0, EO.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === MO.status || zO && !xO) && (0, EO.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: uO("achievements:loadFailed")
        }), xO && (0, EO.jsx)(LO.d, {
          snapshot: xO,
          context: XO,
          openOnKey: SO,
          tabsInMenuBar: !1
        })]
      })
    }
    var XO = MO(44284),
      pO = MO(41646),
      wO = MO(41655),
      CO = MO(44684),
      ZO = MO(41669),
      KO = MO(1940),
      UO = MO(44636);

    function sO(OO) {
      let {
        claim: DO,
        onClaim: MO
      } = OO;
      const {
        t: TO,
        selectedLanguage: SO
      } = (0, HO.E)(), IO = SO.code, uO = (0, UO.f)(DO.keys.join()), kO = DO.keys.length, aO = kO > 0, QO = (0, wO.W)(TO, IO, DO.xp);
      let LO = null;
      if (DO.inGames > 0) {
        const OO = {
          count: DO.inGames.toLocaleString(IO)
        };
        LO = null === DO.inGameScope ? TO(aO ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", OO) : TO(aO ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...OO,
          game: (0, wO.z)(TO, DO.inGameScope)
        })
      }
      return (0, EO.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [kO > 0 && (0, EO.jsx)(KO.m, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: uO.claiming,
          onClick: () => {
            uO.send((() => MO(DO.keys)))
          },
          children: [1 === kO ? TO("achievements:profileClaimOne") : TO("achievements:profileClaimMany", {
            count: kO.toLocaleString(IO)
          }), ...null === QO ? [] : [QO]].join(" \xb7 ")
        }), uO.failed && (0, EO.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: TO("achievements:claimFailed")
        }), null !== LO && (0, EO.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: LO
        })]
      })
    }

    function AO(OO) {
      let {
        player: DO,
        isOwnProfile: MO
      } = OO;
      const TO = (0, zO.j)((0, zO.d)(DO));
      return (0, EO.jsx)(RO, {
        state: TO,
        isOwnProfile: MO,
        onClaim: uO.c,
        onSeeAll: OO => {
          ! function(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            aO.NotificationProvider.showCustomPopup({
              body: (0, EO.jsx)(PO, {
                player: OO,
                own: DO,
                openOnKey: MO
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(DO, MO ? kO.e : null, OO)
        }
      })
    }

    function RO(OO) {
      var DO;
      let {
        state: MO,
        isOwnProfile: TO,
        onClaim: SO,
        onSeeAll: IO
      } = OO;
      const {
        t: uO
      } = (0, HO.E)(), kO = (0, CO.e)(), aO = "loaded" === MO.status ? MO.response.achView : void 0;
      if (null === aO || aO && !(0, ZO.r)(aO, TO)) return null;
      const QO = "loaded" === MO.status && TO ? MO.response.achOwnClaimable : null;
      return (0, EO.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, EO.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: uO("achievements:tab")
        }), "loading" === MO.status && (0, EO.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === MO.status && (0, EO.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: uO("achievements:loadFailed")
        }), aO && ((null !== (DO = aO.achXp) && void 0 !== DO ? DO : 0) > 0 || (0, ZO.n)(aO) ? (0, EO.jsx)(jO, {
          view: aO,
          isOwnProfile: TO,
          claim: QO && (0, ZO.f)(QO, kO),
          onClaim: SO,
          onSeeAll: IO
        }) : (0, EO.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: uO("achievements:noRecordYet")
        }))]
      })
    }

    function jO(OO) {
      var DO;
      let {
        view: MO,
        isOwnProfile: uO,
        claim: kO,
        onClaim: aO,
        onSeeAll: QO
      } = OO;
      const {
        t: LO,
        selectedLanguage: gO
      } = (0, HO.E)(), [zO, PO] = (0, TO.useState)(!1), xO = (0, pO.k)(MO.achShowcase), CO = (0, ZO.l)(MO), KO = (0, ZO.i)(CO.length), UO = (0, ZO.d)(MO);
      return (0, EO.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [SO.b && (0, EO.jsx)(IO.d, {
          level: (0, SO.k)(null !== (DO = MO.achXp) && void 0 !== DO ? DO : 0),
          totalXp: uO ? MO.achXp : void 0
        }), kO && (0, EO.jsx)(sO, {
          claim: kO,
          onClaim: aO
        }), (xO.length > 0 || uO) && (0, EO.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, EO.jsx)(pO.d, {
            showcase: xO,
            showsEmptySlots: uO,
            onPick: QO
          }), uO && 0 === xO.length && (0, EO.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: LO("achievements:showcaseHint")
          })]
        }), CO.length > 0 && (0, EO.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (zO ? CO : CO.slice(0, KO)).map((OO => (0, EO.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, EO.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, wO.z)(LO, OO.achScope)
            }), (0, EO.jsx)(XO.b, {
              value: OO.achUnlocked,
              target: OO.achTotal,
              compact: !0
            })]
          }, OO.achScope)))
        }), KO < CO.length && (0, EO.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": zO,
          onClick: () => {
            PO(!zO)
          },
          children: zO ? LO("achievements:showLess") : LO("achievements:moreGames", {
            count: (CO.length - KO).toLocaleString(gO.code)
          })
        }), UO.length > 0 && (0, EO.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, EO.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: LO("achievements:latest")
          }), UO.map(((OO, DO) => {
            var MO;
            return (0, EO.jsx)(pO.g, {
              unlock: OO,
              onPick: () => {
                QO(OO.achKey)
              }
            }, null !== (MO = OO.achKey) && void 0 !== MO ? MO : `secret${DO}`)
          }))]
        }), (0, EO.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            QO(null)
          },
          children: LO("achievements:seeAll")
        })]
      })
    }
  },
  41669: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => gO,
      f: () => kO,
      i: () => LO,
      l: () => aO,
      n: () => IO,
      r: () => uO
    });
    var TO = MO(38497),
      SO = MO(4412),
      HO = MO(4406);

    function IO(OO) {
      return OO.achRecent.length > 0 || OO.achSets.some((OO => OO.achUnlocked > 0))
    }

    function uO(OO, DO) {
      var MO;
      return DO || (null !== (MO = OO.achXp) && void 0 !== MO ? MO : 0) > 0 || IO(OO)
    }

    function kO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.d;
      const IO = [],
        uO = [];
      let kO = 0;
      for (const TO of OO) {
        const OO = MO.getDefinition(TO);
        OO && MO.givesClaimAt(TO, DO) && (MO.isClaimableIn(TO, []) ? (IO.push(TO), kO += (0, SO.Y)(OO)) : uO.push((0, HO.m)(TO).scope))
      }
      if (0 === IO.length && 0 === uO.length) return null;
      const aO = new Set(uO);
      return {
        keys: IO,
        xp: kO,
        inGames: uO.length,
        inGameScope: 1 === aO.size ? [...aO][0] : null
      }
    }

    function aO(OO) {
      return OO.achSets.filter((OO => OO.achScope !== SO.ab && OO.achUnlocked > 0)).sort(((OO, DO) => DO.achUnlocked - OO.achUnlocked || DO.achUnlocked / DO.achTotal - OO.achUnlocked / OO.achTotal))
    }
    const QO = 4;

    function LO(OO) {
      return OO > QO + 1 ? QO : OO
    }

    function gO(OO) {
      return OO.achRecent.filter((DO => null === DO.achKey || !OO.achShowcase.includes(DO.achKey)))
    }
  },
  38733: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => XO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(80),
      uO = MO(38739),
      kO = MO(38719),
      aO = MO(10151),
      QO = MO(5173),
      LO = MO(4987),
      gO = MO(1407),
      zO = MO(38746),
      EO = MO(1109),
      PO = MO(5182),
      xO = MO(1386);

    function XO(OO) {
      let {
        tabs: DO,
        value: MO,
        onChange: TO,
        ariaLabel: XO,
        reselectable: pO,
        rowRef: wO,
        swipeable: CO = !1,
        dropdown: ZO = !1
      } = OO;
      const KO = (0, HO.useRef)(null),
        UO = null !== wO && void 0 !== wO ? wO : KO,
        {
          tabs: sO,
          body: AO,
          pageTabs: RO
        } = (0, HO.useContext)(kO.f);
      (0, aO.f)(AO, CO && null !== sO, (OO => {
        const SO = DO.findIndex((OO => OO.value === MO)),
          HO = DO[SO + OO];
        void 0 !== HO && TO(HO.value)
      }));
      const jO = (0, EO.r)(gO.y) || ZO || RO,
        eO = RO && DO.length < 2;
      if ((0, zO.d)(UO, {
          attached: null !== sO && !eO
        }), (0, HO.useLayoutEffect)((() => {
          const OO = UO.current,
            DO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".SegmentedToggleOptionSelected");
          OO && DO && (0, PO.b)(OO, DO, "x")
        }), [MO, sO, UO, jO]), null === sO || eO) return null;
      const yO = DO.map((OO => ({
        value: OO.value,
        label: (0, xO.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": OO.value,
          children: [(0, xO.jsx)(uO.b, {
            icon: OO.icon
          }), (0, xO.jsx)("span", {
            className: "MenuBarTabLabel",
            children: OO.label
          })]
        }),
        ariaLabel: OO.label
      })));
      return (0, IO.createPortal)((0, xO.jsxs)("div", {
        ref: UO,
        className: SO()({
          MenuBarTabsDropdown: jO,
          MenuBarTabs: !jO
        }),
        children: [jO && (0, xO.jsx)(QO.d, {
          options: yO,
          value: MO,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: OO => {
            TO(OO.value)
          }
        }), !jO && (0, xO.jsx)(LO.c, {
          options: yO,
          value: MO,
          padTabs: "2",
          ariaLabel: XO,
          reselectable: pO,
          onChange: TO
        })]
      }), sO)
    }
  },
  38746: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO
    });
    var TO = MO(63);

    function SO(OO) {
      let {
        attached: DO = !0,
        onWheel: MO
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const SO = (0, TO.useRef)(MO);
      SO.current = MO, (0, TO.useEffect)((() => {
        if (!DO) return;
        const MO = OO.current;

        function TO(OO) {
          var DO;
          null === (DO = SO.current) || void 0 === DO || DO.call(SO), Math.abs(OO.deltaY) <= Math.abs(OO.deltaX) || MO.scrollWidth <= MO.clientWidth || (OO.preventDefault(), MO.scrollLeft += OO.deltaY)
        }
        return MO.addEventListener("wheel", TO, {
          passive: !1
        }), () => {
          MO.removeEventListener("wheel", TO)
        }
      }), [OO, DO])
    }
  },
  38719: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      e: () => uO,
      f: () => HO,
      g: () => kO
    });
    var TO = MO(63),
      SO = MO(80);
    const HO = (0, TO.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      IO = (0, TO.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function uO(OO) {
      let {
        children: DO
      } = OO;
      const MO = (0, TO.useContext)(HO).page;
      return null === MO ? null : (0, SO.createPortal)(DO, MO)
    }

    function kO(OO) {
      const DO = (0, TO.useContext)(IO);
      (0, TO.useLayoutEffect)((() => {
        if (OO) return DO((OO => OO + 1)), () => {
          DO((OO => OO - 1))
        }
      }), [OO, DO])
    }
  },
  38739: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(1844),
      SO = MO(1386);

    function HO(OO) {
      let {
        icon: DO
      } = OO;
      return "string" === typeof DO ? (0, SO.jsx)(TO.b, {
        name: DO
      }) : (0, SO.jsx)(DO, {})
    }
  },
  10151: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      f: () => LO
    });
    var TO = MO(63);
    const SO = "data-tab-swipe-ignore",
      HO = {
        [SO]: ""
      },
      IO = 60,
      uO = 2.5,
      kO = 700,
      aO = 24,
      QO = `input, textarea, select, [contenteditable], [${SO}]`;

    function LO(OO, DO, MO) {
      const SO = (0, TO.useRef)(MO);
      SO.current = MO, (0, TO.useEffect)((() => {
        const MO = OO.current;
        if (!DO || null === MO) return;
        let TO = null;
        const HO = OO => {
            TO = null;
            const DO = OO.touches[0];
            1 !== OO.touches.length || !(OO.target instanceof Element) || DO.clientX < aO || DO.clientX > window.innerWidth - aO || null !== OO.target.closest(QO) || (TO = {
              x: DO.clientX,
              y: DO.clientY,
              time: OO.timeStamp,
              target: OO.target
            })
          },
          LO = OO => {
            const DO = TO;
            if (TO = null, null === DO || OO.touches.length > 0 || OO.timeStamp - DO.time > kO) return;
            const HO = OO.changedTouches[0],
              aO = HO.clientX - DO.x,
              QO = HO.clientY - DO.y;
            Math.abs(aO) >= IO && Math.abs(aO) >= uO * Math.abs(QO) && ! function(OO, DO) {
              for (let MO = OO; null !== MO && MO !== DO; MO = MO.parentElement)
                if (MO.scrollWidth > MO.clientWidth + 1) {
                  const OO = getComputedStyle(MO).overflowX;
                  if ("auto" === OO || "scroll" === OO) return !0
                } return !1
            }(DO.target, MO) && SO.current(aO < 0 ? 1 : -1)
          },
          gO = () => {
            TO = null
          };
        return MO.addEventListener("touchstart", HO, {
          passive: !0
        }), MO.addEventListener("touchend", LO, {
          passive: !0
        }), MO.addEventListener("touchcancel", gO, {
          passive: !0
        }), () => {
          MO.removeEventListener("touchstart", HO), MO.removeEventListener("touchend", LO), MO.removeEventListener("touchcancel", gO)
        }
      }), [OO, DO])
    }
  },
  12777: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      f: () => kO
    });
    var TO = MO(13),
      SO = MO(1779),
      HO = MO(96);
    const IO = {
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

    function uO() {
      return (0, HO.isMobile)() && "function" === typeof navigator.vibrate
    }
    const kO = new class {
      constructor(OO) {
        this.deps = OO, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(OO, DO) {
        var MO;
        if (!this.deps.enabled()) return;
        const TO = IO[OO],
          SO = null !== DO && void 0 !== DO ? DO : TO.pattern;
        if (null === SO) return void console.warn("No vibration pattern for", OO);
        const HO = this.deps.now();
        HO - this.lastAnyAt < 40 && TO.priority < this.playingPriority || HO - (null !== (MO = this.lastAt.get(OO)) && void 0 !== MO ? MO : -1 / 0) < TO.minGapMs || HO < this.playingUntil && TO.priority < this.playingPriority || (this.lastAt.set(OO, HO), this.lastAnyAt = HO, this.playingUntil = HO + SO.reduce(((OO, DO) => OO + DO), 0), this.playingPriority = TO.priority, this.deps.vibrate(SO))
      }
    }({
      vibrate: OO => {
        navigator.vibrate([...OO])
      },
      now: () => performance.now(),
      enabled: () => uO() && TO.e.get("isTouchScreen") && TO.e.get("clientEscMenuOptions").vibration && !(0, SO.c)()
    })
  },
  39102: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = 10
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);