export const id = 198;
export const ids = [198, 298];
export const modules = {
  41603: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Zw,
      d: () => Qw,
      f: () => Ew
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(4498),
      jw = Uw(38034),
      pw = Uw(41611),
      ow = Uw(1527),
      Lw = Uw(38027),
      Kw = Uw(41606),
      tw = Uw(1428);

    function ew(ww) {
      let {
        achievementKey: Pw,
        unlockedAt: Uw
      } = ww;
      const {
        t: Fw,
        selectedLanguage: Dw
      } = (0, ow.F)(), pw = (0, uw.l)(Pw), ew = jw.f.getDefinition(Pw);
      if (!pw || !ew) return null;
      const Qw = null === Uw ? ew.title : `${ew.title}\n${Fw("achievements:unlockedOn",{date:(0,Kw.e)(Dw.code,Uw)})}`;
      return (0, tw.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Qw,
        children: (0, tw.jsx)(Lw.d, {
          scope: pw.scope,
          id: pw.name,
          locked: !1
        })
      })
    }

    function Qw(ww) {
      var Pw;
      let {
        unlock: Uw,
        onPick: Fw
      } = ww;
      const {
        t: Dw
      } = (0, ow.F)(), uw = null === Uw.achKey ? null : jw.f.getDefinition(Uw.achKey);
      if (null !== Uw.achKey && !uw) return null;
      const pw = null !== Uw.achKey ? (0, tw.jsx)(ew, {
        achievementKey: Uw.achKey,
        unlockedAt: Uw.achUnlockedAt
      }) : (0, tw.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Dw("achievements:secretTitle"),
        children: (0, tw.jsx)(hw, {
          scope: Uw.achScope
        })
      });
      return Fw ? (0, tw.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Pw = null === uw || void 0 === uw ? void 0 : uw.title) && void 0 !== Pw ? Pw : Dw("achievements:secretTitle"),
        onClick: Fw,
        children: pw
      }) : pw
    }

    function hw(ww) {
      let {
        scope: Pw
      } = ww;
      return (0, tw.jsx)(Lw.d, {
        scope: Pw,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Ew(ww) {
      return jw.f.getKnownKeys(ww)
    }

    function Zw(ww) {
      let {
        showcase: Pw,
        compact: Uw = !1,
        showsEmptySlots: Fw = !1,
        onPick: uw
      } = ww;
      const ow = Ew(Pw);
      return (0, tw.jsx)("div", {
        className: Dw()("AchievementShowcaseBanner", {
          Compact: Uw
        }),
        children: Array.from({
          length: Fw ? pw.d : ow.length
        }, ((ww, Pw) => {
          const Fw = Pw < ow.length ? ow[Pw] : null,
            pw = null === Fw ? null : jw.f.getDefinition(Fw),
            Lw = (0, tw.jsxs)(tw.Fragment, {
              children: [null !== Fw && (0, tw.jsx)(ew, {
                achievementKey: Fw,
                unlockedAt: null
              }), !Uw && pw && (0, tw.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: pw.title
              })]
            });
          return uw && null !== Fw && pw ? (0, tw.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": pw.title,
            onClick: () => {
              uw(Fw)
            },
            children: Lw
          }, Fw) : (0, tw.jsx)("div", {
            className: Dw()("AchievementShowcaseSlot", {
              Empty: null === pw
            }),
            children: Lw
          }, null !== Fw && void 0 !== Fw ? Fw : `empty${Pw}`)
        }))
      })
    }
  },
  55306: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      PlayerProfileAchievements: () => dw,
      default: () => lw
    });
    Uw(55310), Uw(41600);
    var Fw = Uw(76),
      Dw = Uw(41190),
      uw = Uw(1527),
      jw = Uw(44550),
      pw = Uw(44561),
      ow = Uw(44555),
      Lw = (Uw(55317), Uw(1813)),
      Kw = Uw(44468),
      tw = Uw(44475),
      ew = Uw(1629),
      Qw = Uw(41613),
      hw = Uw(1428);

    function Ew(ww) {
      let {
        player: Pw,
        own: Uw,
        openOnKey: Fw
      } = ww;
      const Dw = (0, Qw.e)({
        ...(0, Qw.b)(Pw),
        achAll: !0
      });
      return (0, hw.jsx)(Zw, {
        name: Pw.name,
        state: Dw,
        own: Uw,
        openOnKey: Fw
      })
    }

    function Zw(ww) {
      let {
        name: Pw,
        state: Uw,
        own: Fw = null,
        openOnKey: Dw = null
      } = ww;
      const {
        t: pw
      } = (0, uw.F)(), Lw = (0, Kw.c)(), Qw = "loaded" === Uw.status ? Uw.response : null, Ew = (0, ow.i)(Qw, Fw), {
        snapshot: Zw
      } = Ew, gw = {
        claims: Ew.claims,
        saveShowcase: Ew.saveShowcase,
        rarities: Lw,
        friends: null
      };
      return (0, hw.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, hw.jsx)(ew.c, {
          children: pw("achievements:playerAchievements", {
            name: Pw
          })
        }), Zw && (0, hw.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, hw.jsx)(jw.e, {
            level: Zw.level
          })
        }), "loading" === Uw.status && (0, hw.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Uw.status || Qw && !Zw) && (0, hw.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: pw("achievements:loadFailed")
        }), Zw && (0, hw.jsx)(tw.e, {
          snapshot: Zw,
          context: gw,
          openOnKey: Dw,
          tabsInMenuBar: !1
        })]
      })
    }
    var gw = Uw(44524),
      Ww = Uw(41603),
      nw = Uw(41606),
      sw = Uw(44565),
      aw = Uw(41618),
      Aw = Uw(55322);

    function lw(ww) {
      let {
        player: Pw,
        isOwnProfile: Uw
      } = ww;
      const Fw = (0, Qw.e)((0, Qw.b)(Pw));
      return (0, hw.jsx)(dw, {
        state: Fw,
        isOwnProfile: Uw,
        onClaim: pw.b,
        onSeeAll: ww => {
          ! function(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            Lw.NotificationProvider.showCustomPopup({
              body: (0, hw.jsx)(Ew, {
                player: ww,
                own: Pw,
                openOnKey: Uw
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(Pw, Uw ? ow.b : null, ww)
        }
      })
    }

    function dw(ww) {
      var Pw;
      let {
        state: Uw,
        isOwnProfile: Fw,
        onClaim: Dw,
        onSeeAll: jw
      } = ww;
      const {
        t: pw
      } = (0, uw.F)(), ow = (0, sw.c)(), Lw = "loaded" === Uw.status ? Uw.response.achView : void 0;
      if (null === Lw || Lw && !(0, aw.p)(Lw, Fw)) return null;
      const Kw = "loaded" === Uw.status && Fw ? Uw.response.achOwnClaimable : null;
      return (0, hw.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, hw.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: pw("achievements:tab")
        }), "loading" === Uw.status && (0, hw.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Uw.status && (0, hw.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: pw("achievements:loadFailed")
        }), Lw && ((null !== (Pw = Lw.achXp) && void 0 !== Pw ? Pw : 0) > 0 || (0, aw.l)(Lw) ? (0, hw.jsx)(Hw, {
          view: Lw,
          isOwnProfile: Fw,
          claim: Kw && (0, aw.e)(Kw, ow),
          onClaim: Dw,
          onSeeAll: jw
        }) : (0, hw.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: pw("achievements:noRecordYet")
        }))]
      })
    }

    function Hw(ww) {
      var Pw;
      let {
        view: Uw,
        isOwnProfile: pw,
        claim: ow,
        onClaim: Lw,
        onSeeAll: Kw
      } = ww;
      const {
        t: tw,
        selectedLanguage: ew
      } = (0, uw.F)(), [Qw, Ew] = (0, Fw.useState)(!1), Zw = (0, Ww.f)(Uw.achShowcase), sw = (0, aw.j)(Uw), lw = (0, aw.f)(sw.length), dw = (0, aw.d)(Uw);
      return (0, hw.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Dw.d && (0, hw.jsx)(jw.e, {
          level: (0, Dw.h)(null !== (Pw = Uw.achXp) && void 0 !== Pw ? Pw : 0),
          totalXp: pw ? Uw.achXp : void 0
        }), ow && (0, hw.jsx)(Aw.d, {
          claim: ow,
          onClaim: Lw
        }), (Zw.length > 0 || pw) && (0, hw.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, hw.jsx)(Ww.c, {
            showcase: Zw,
            showsEmptySlots: pw,
            onPick: Kw
          }), pw && 0 === Zw.length && (0, hw.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: tw("achievements:showcaseHint")
          })]
        }), sw.length > 0 && (0, hw.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Qw ? sw : sw.slice(0, lw)).map((ww => (0, hw.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, hw.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, nw.y)(tw, ww.achScope)
            }), (0, hw.jsx)(gw.d, {
              value: ww.achUnlocked,
              target: ww.achTotal,
              compact: !0
            })]
          }, ww.achScope)))
        }), lw < sw.length && (0, hw.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Qw,
          onClick: () => {
            Ew(!Qw)
          },
          children: Qw ? tw("achievements:showLess") : tw("achievements:moreGames", {
            count: (sw.length - lw).toLocaleString(ew.code)
          })
        }), dw.length > 0 && (0, hw.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, hw.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: tw("achievements:latest")
          }), dw.map(((ww, Pw) => {
            var Uw;
            return (0, hw.jsx)(Ww.d, {
              unlock: ww,
              onPick: () => {
                Kw(ww.achKey)
              }
            }, null !== (Uw = ww.achKey) && void 0 !== Uw ? Uw : `secret${Pw}`)
          }))]
        }), (0, hw.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Kw(null)
          },
          children: tw("achievements:seeAll")
        })]
      })
    }
  },
  55322: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow
    });
    var Fw = Uw(1527),
      Dw = Uw(1943),
      uw = Uw(44485),
      jw = Uw(41606),
      pw = Uw(1428);

    function ow(ww) {
      let {
        claim: Pw,
        onClaim: Uw
      } = ww;
      const {
        t: ow,
        selectedLanguage: Lw
      } = (0, Fw.F)(), Kw = Lw.code, tw = (0, uw.i)(Pw.keys.join()), ew = Pw.keys.length, Qw = ew > 0, hw = (0, jw.U)(ow, Kw, Pw.xp);
      let Ew = null;
      if (Pw.inGames > 0) {
        const ww = {
          count: Pw.inGames.toLocaleString(Kw)
        };
        Ew = null === Pw.inGameScope ? ow(Qw ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ww) : ow(Qw ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...ww,
          game: (0, jw.y)(ow, Pw.inGameScope)
        })
      }
      return (0, pw.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [ew > 0 && (0, pw.jsx)(Dw.n, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: tw.claiming,
          onClick: () => {
            tw.send((() => Uw(Pw.keys)))
          },
          children: [1 === ew ? ow("achievements:profileClaimOne") : ow("achievements:profileClaimMany", {
            count: ew.toLocaleString(Kw)
          }), ...null === hw ? [] : [hw]].join(" \xb7 ")
        }), tw.failed && (0, pw.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: ow("achievements:claimFailed")
        }), null !== Ew && (0, pw.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Ew
        })]
      })
    }
  },
  41618: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew,
      e: () => ow,
      f: () => tw,
      j: () => Lw,
      l: () => jw,
      p: () => pw
    });
    var Fw = Uw(38034),
      Dw = Uw(4506),
      uw = Uw(4498);

    function jw(ww) {
      return ww.achRecent.length > 0 || ww.achSets.some((ww => ww.achUnlocked > 0))
    }

    function pw(ww, Pw) {
      var Uw;
      return Pw || (null !== (Uw = ww.achXp) && void 0 !== Uw ? Uw : 0) > 0 || jw(ww)
    }

    function ow(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw.f;
      const jw = [],
        pw = [];
      let ow = 0;
      for (const Fw of ww) {
        const ww = Uw.getDefinition(Fw);
        ww && Uw.givesClaimAt(Fw, Pw) && (Uw.isClaimableIn(Fw, []) ? (jw.push(Fw), ow += (0, Dw.$)(ww)) : pw.push((0, uw.l)(Fw).scope))
      }
      if (0 === jw.length && 0 === pw.length) return null;
      const Lw = new Set(pw);
      return {
        keys: jw,
        xp: ow,
        inGames: pw.length,
        inGameScope: 1 === Lw.size ? [...Lw][0] : null
      }
    }

    function Lw(ww) {
      return ww.achSets.filter((ww => ww.achScope !== Dw.cb && ww.achUnlocked > 0)).sort(((ww, Pw) => Pw.achUnlocked - ww.achUnlocked || Pw.achUnlocked / Pw.achTotal - ww.achUnlocked / ww.achTotal))
    }
    const Kw = 4;

    function tw(ww) {
      return ww > Kw + 1 ? Kw : ww
    }

    function ew(ww) {
      return ww.achRecent.filter((Pw => null === Pw.achKey || !ww.achShowcase.includes(Pw.achKey)))
    }
  },
  38293: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => gw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(97),
      pw = Uw(38300),
      ow = Uw(38281),
      Lw = Uw(9719),
      Kw = Uw(5241),
      tw = Uw(5074),
      ew = Uw(1448),
      Qw = Uw(38305),
      hw = Uw(1182),
      Ew = Uw(5247),
      Zw = Uw(1428);

    function gw(ww) {
      let {
        tabs: Pw,
        value: Uw,
        onChange: Fw,
        ariaLabel: gw,
        reselectable: Ww,
        rowRef: nw,
        swipeable: sw = !1,
        dropdown: aw = !1
      } = ww;
      const Aw = (0, uw.useRef)(null),
        lw = null !== nw && void 0 !== nw ? nw : Aw,
        {
          tabs: dw,
          body: Hw
        } = (0, uw.useContext)(ow.k);
      (0, Lw.g)(Hw, sw && null !== dw, (ww => {
        const Dw = Pw.findIndex((ww => ww.value === Uw)),
          uw = Pw[Dw + ww];
        void 0 !== uw && Fw(uw.value)
      }));
      const qw = (0, hw.k)(ew.s) || aw;
      if ((0, Qw.d)(lw, {
          attached: null !== dw
        }), (0, uw.useLayoutEffect)((() => {
          const ww = lw.current,
            Pw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".SegmentedToggleOptionSelected");
          ww && Pw && (0, Ew.d)(ww, Pw, "x")
        }), [Uw, dw, lw, qw]), null === dw) return null;
      const Mw = Pw.map((ww => ({
        value: ww.value,
        label: (0, Zw.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": ww.value,
          children: [(0, Zw.jsx)(pw.c, {
            icon: ww.icon
          }), (0, Zw.jsx)("span", {
            className: "MenuBarTabLabel",
            children: ww.label
          })]
        }),
        ariaLabel: ww.label
      })));
      return (0, jw.createPortal)((0, Zw.jsxs)("div", {
        ref: lw,
        className: Dw()({
          MenuBarTabsDropdown: qw,
          MenuBarTabs: !qw
        }),
        children: [qw && (0, Zw.jsx)(Kw.b, {
          options: Mw,
          value: Uw,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: ww => {
            Fw(ww.value)
          }
        }), !qw && (0, Zw.jsx)(tw.c, {
          options: Mw,
          value: Uw,
          padTabs: "2",
          ariaLabel: gw,
          reselectable: Ww,
          onChange: Fw
        })]
      }), dw)
    }
  },
  38305: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(76);

    function Dw(ww) {
      let {
        attached: Pw = !0,
        onWheel: Uw
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Dw = (0, Fw.useRef)(Uw);
      Dw.current = Uw, (0, Fw.useEffect)((() => {
        if (!Pw) return;
        const Uw = ww.current;

        function Fw(ww) {
          var Pw;
          null === (Pw = Dw.current) || void 0 === Pw || Pw.call(Dw), Math.abs(ww.deltaY) <= Math.abs(ww.deltaX) || Uw.scrollWidth <= Uw.clientWidth || (ww.preventDefault(), Uw.scrollLeft += ww.deltaY)
        }
        return Uw.addEventListener("wheel", Fw, {
          passive: !1
        }), () => {
          Uw.removeEventListener("wheel", Fw)
        }
      }), [ww, Pw])
    }
  },
  38281: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      g: () => pw,
      k: () => uw,
      o: () => ow
    });
    var Fw = Uw(76),
      Dw = Uw(97);
    const uw = (0, Fw.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        }
      }),
      jw = (0, Fw.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function pw(ww) {
      let {
        children: Pw
      } = ww;
      const Uw = (0, Fw.useContext)(uw).page;
      return null === Uw ? null : (0, Dw.createPortal)(Pw, Uw)
    }

    function ow(ww) {
      const Pw = (0, Fw.useContext)(jw);
      (0, Fw.useLayoutEffect)((() => {
        if (ww) return Pw((ww => ww + 1)), () => {
          Pw((ww => ww - 1))
        }
      }), [ww, Pw])
    }
  },
  38300: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(1853),
      Dw = Uw(1428);

    function uw(ww) {
      let {
        icon: Pw
      } = ww;
      return "string" === typeof Pw ? (0, Dw.jsx)(Fw.b, {
        name: Pw
      }) : (0, Dw.jsx)(Pw, {})
    }
  },
  9719: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      g: () => tw
    });
    var Fw = Uw(76);
    const Dw = "data-tab-swipe-ignore",
      uw = {
        [Dw]: ""
      },
      jw = 60,
      pw = 2.5,
      ow = 700,
      Lw = 24,
      Kw = `input, textarea, select, [contenteditable], [${Dw}]`;

    function tw(ww, Pw, Uw) {
      const Dw = (0, Fw.useRef)(Uw);
      Dw.current = Uw, (0, Fw.useEffect)((() => {
        const Uw = ww.current;
        if (!Pw || null === Uw) return;
        let Fw = null;
        const uw = ww => {
            Fw = null;
            const Pw = ww.touches[0];
            1 !== ww.touches.length || !(ww.target instanceof Element) || Pw.clientX < Lw || Pw.clientX > window.innerWidth - Lw || null !== ww.target.closest(Kw) || (Fw = {
              x: Pw.clientX,
              y: Pw.clientY,
              time: ww.timeStamp,
              target: ww.target
            })
          },
          tw = ww => {
            const Pw = Fw;
            if (Fw = null, null === Pw || ww.touches.length > 0 || ww.timeStamp - Pw.time > ow) return;
            const uw = ww.changedTouches[0],
              Lw = uw.clientX - Pw.x,
              Kw = uw.clientY - Pw.y;
            Math.abs(Lw) >= jw && Math.abs(Lw) >= pw * Math.abs(Kw) && ! function(ww, Pw) {
              for (let Uw = ww; null !== Uw && Uw !== Pw; Uw = Uw.parentElement)
                if (Uw.scrollWidth > Uw.clientWidth + 1) {
                  const ww = getComputedStyle(Uw).overflowX;
                  if ("auto" === ww || "scroll" === ww) return !0
                } return !1
            }(Pw.target, Uw) && Dw.current(Lw < 0 ? 1 : -1)
          },
          ew = () => {
            Fw = null
          };
        return Uw.addEventListener("touchstart", uw, {
          passive: !0
        }), Uw.addEventListener("touchend", tw, {
          passive: !0
        }), Uw.addEventListener("touchcancel", ew, {
          passive: !0
        }), () => {
          Uw.removeEventListener("touchstart", uw), Uw.removeEventListener("touchend", tw), Uw.removeEventListener("touchcancel", ew)
        }
      }), [ww, Pw])
    }
  },
  12322: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      h: () => ow
    });
    var Fw = Uw(18),
      Dw = Uw(1784),
      uw = Uw(127);
    const jw = {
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

    function pw() {
      return (0, uw.isMobile)() && "function" === typeof navigator.vibrate
    }
    const ow = new class {
      constructor(ww) {
        this.deps = ww, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ww, Pw) {
        var Uw;
        if (!this.deps.enabled()) return;
        const Fw = jw[ww],
          Dw = null !== Pw && void 0 !== Pw ? Pw : Fw.pattern;
        if (null === Dw) return void console.warn("No vibration pattern for", ww);
        const uw = this.deps.now();
        uw - this.lastAnyAt < 40 && Fw.priority < this.playingPriority || uw - (null !== (Uw = this.lastAt.get(ww)) && void 0 !== Uw ? Uw : -1 / 0) < Fw.minGapMs || uw < this.playingUntil && Fw.priority < this.playingPriority || (this.lastAt.set(ww, uw), this.lastAnyAt = uw, this.playingUntil = uw + Dw.reduce(((ww, Pw) => ww + Pw), 0), this.playingPriority = Fw.priority, this.deps.vibrate(Dw))
      }
    }({
      vibrate: ww => {
        navigator.vibrate([...ww])
      },
      now: () => performance.now(),
      enabled: () => pw() && Fw.d.get("isTouchScreen") && Fw.d.get("clientEscMenuOptions").vibration && !(0, Dw.g)()
    })
  },
  38945: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = 10
  },
  55317: () => {},
  55310: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);