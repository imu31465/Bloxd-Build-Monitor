export const id = 206;
export const ids = [206, 303];
export const modules = {
  41822: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Dk,
      d: () => Ek,
      f: () => Lk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(4484),
      wk = jk(38636),
      Tk = jk(41835),
      ck = jk(1528),
      yk = jk(38625),
      Uk = jk(41826),
      Ak = jk(1413);

    function Ck(kk) {
      let {
        achievementKey: Rk,
        unlockedAt: jk
      } = kk;
      const {
        t: rk,
        selectedLanguage: Yk
      } = (0, ck.D)(), Tk = (0, Qk.i)(Rk), Ck = wk.f.getDefinition(Rk);
      if (!Tk || !Ck) return null;
      const Ek = null === jk ? Ck.title : `${Ck.title}\n${rk("achievements:unlockedOn",{date:(0,Uk.e)(Yk.code,jk)})}`;
      return (0, Ak.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Ek,
        children: (0, Ak.jsx)(yk.c, {
          scope: Tk.scope,
          id: Tk.name,
          locked: !1
        })
      })
    }

    function Ek(kk) {
      var Rk;
      let {
        unlock: jk,
        onPick: rk
      } = kk;
      const {
        t: Yk
      } = (0, ck.D)(), Qk = null === jk.achKey ? null : wk.f.getDefinition(jk.achKey);
      if (null !== jk.achKey && !Qk) return null;
      const Tk = null !== jk.achKey ? (0, Ak.jsx)(Ck, {
        achievementKey: jk.achKey,
        unlockedAt: jk.achUnlockedAt
      }) : (0, Ak.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Yk("achievements:secretTitle"),
        children: (0, Ak.jsx)(Gk, {
          scope: jk.achScope
        })
      });
      return rk ? (0, Ak.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Rk = null === Qk || void 0 === Qk ? void 0 : Qk.title) && void 0 !== Rk ? Rk : Yk("achievements:secretTitle"),
        onClick: rk,
        children: Tk
      }) : Tk
    }

    function Gk(kk) {
      let {
        scope: Rk
      } = kk;
      return (0, Ak.jsx)(yk.c, {
        scope: Rk,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Lk(kk) {
      return wk.f.getKnownKeys(kk)
    }

    function Dk(kk) {
      let {
        showcase: Rk,
        compact: jk = !1,
        showsEmptySlots: rk = !1,
        onPick: Qk
      } = kk;
      const ck = Lk(Rk);
      return (0, Ak.jsx)("div", {
        className: Yk()("AchievementShowcaseBanner", {
          Compact: jk
        }),
        children: Array.from({
          length: rk ? Tk.h : ck.length
        }, ((kk, Rk) => {
          const rk = Rk < ck.length ? ck[Rk] : null,
            Tk = null === rk ? null : wk.f.getDefinition(rk),
            yk = (0, Ak.jsxs)(Ak.Fragment, {
              children: [null !== rk && (0, Ak.jsx)(Ck, {
                achievementKey: rk,
                unlockedAt: null
              }), !jk && Tk && (0, Ak.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Tk.title
              })]
            });
          return Qk && null !== rk && Tk ? (0, Ak.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Tk.title,
            onClick: () => {
              Qk(rk)
            },
            children: yk
          }, rk) : (0, Ak.jsx)("div", {
            className: Yk()("AchievementShowcaseSlot", {
              Empty: null === Tk
            }),
            children: yk
          }, null !== rk && void 0 !== rk ? rk : `empty${Rk}`)
        }))
      })
    }
  },
  55220: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      PlayerProfileAchievements: () => ak,
      default: () => Kk
    });
    jk(41814);
    var rk = jk(76),
      Yk = jk(41436),
      Qk = jk(1528),
      wk = jk(44711),
      Tk = jk(44725),
      ck = jk(44720),
      yk = jk(1828),
      Uk = jk(44342),
      Ak = jk(44676),
      Ck = jk(1642),
      Ek = jk(41837),
      Gk = jk(1413);

    function Lk(kk) {
      let {
        player: Rk,
        own: jk,
        openOnKey: rk
      } = kk;
      const Yk = (0, Ek.e)({
        ...(0, Ek.b)(Rk),
        achAll: !0
      });
      return (0, Gk.jsx)(Dk, {
        name: Rk.name,
        state: Yk,
        own: jk,
        openOnKey: rk
      })
    }

    function Dk(kk) {
      let {
        name: Rk,
        state: jk,
        own: rk = null,
        openOnKey: Yk = null
      } = kk;
      const {
        t: Tk
      } = (0, Qk.D)(), yk = (0, Uk.d)(), Ek = "loaded" === jk.status ? jk.response : null, Lk = (0, ck.f)(Ek, rk), {
        snapshot: Dk
      } = Lk, bk = {
        claims: Lk.claims,
        saveShowcase: Lk.saveShowcase,
        rarities: yk,
        friends: null
      };
      return (0, Gk.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, Gk.jsx)(Ck.c, {
          children: Tk("achievements:playerAchievements", {
            name: Rk
          })
        }), Dk && (0, Gk.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, Gk.jsx)(wk.b, {
            level: Dk.level
          })
        }), "loading" === jk.status && (0, Gk.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === jk.status || Ek && !Dk) && (0, Gk.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: Tk("achievements:loadFailed")
        }), Dk && (0, Gk.jsx)(Ak.b, {
          snapshot: Dk,
          context: bk,
          openOnKey: Yk,
          tabsInMenuBar: !1
        })]
      })
    }
    var bk = jk(44364),
      Bk = jk(41822),
      Ik = jk(41826),
      dk = jk(44730),
      lk = jk(41845),
      Sk = jk(1970),
      qk = jk(44692);

    function nk(kk) {
      let {
        claim: Rk,
        onClaim: jk
      } = kk;
      const {
        t: rk,
        selectedLanguage: Yk
      } = (0, Qk.D)(), wk = Yk.code, Tk = (0, qk.f)(Rk.keys.join()), ck = Rk.keys.length, yk = ck > 0, Uk = (0, Ik.N)(rk, wk, Rk.xp);
      let Ak = null;
      if (Rk.inGames > 0) {
        const kk = {
          count: Rk.inGames.toLocaleString(wk)
        };
        Ak = null === Rk.inGameScope ? rk(yk ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", kk) : rk(yk ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...kk,
          game: (0, Ik.v)(rk, Rk.inGameScope)
        })
      }
      return (0, Gk.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [ck > 0 && (0, Gk.jsx)(Sk.j, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: Tk.claiming,
          onClick: () => {
            Tk.send((() => jk(Rk.keys)))
          },
          children: [1 === ck ? rk("achievements:profileClaimOne") : rk("achievements:profileClaimMany", {
            count: ck.toLocaleString(wk)
          }), ...null === Uk ? [] : [Uk]].join(" \xb7 ")
        }), Tk.failed && (0, Gk.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: rk("achievements:claimFailed")
        }), null !== Ak && (0, Gk.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Ak
        })]
      })
    }

    function Kk(kk) {
      let {
        player: Rk,
        isOwnProfile: jk
      } = kk;
      const rk = (0, Ek.e)((0, Ek.b)(Rk));
      return (0, Gk.jsx)(ak, {
        state: rk,
        isOwnProfile: jk,
        onClaim: Tk.d,
        onSeeAll: kk => {
          ! function(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            yk.NotificationProvider.showCustomPopup({
              body: (0, Gk.jsx)(Lk, {
                player: kk,
                own: Rk,
                openOnKey: jk
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(Rk, jk ? ck.c : null, kk)
        }
      })
    }

    function ak(kk) {
      var Rk;
      let {
        state: jk,
        isOwnProfile: rk,
        onClaim: Yk,
        onSeeAll: wk
      } = kk;
      const {
        t: Tk
      } = (0, Qk.D)(), ck = (0, dk.d)(), yk = "loaded" === jk.status ? jk.response.achView : void 0;
      if (null === yk || yk && !(0, lk.p)(yk, rk)) return null;
      const Uk = "loaded" === jk.status && rk ? jk.response.achOwnClaimable : null;
      return (0, Gk.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, Gk.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Tk("achievements:tab")
        }), "loading" === jk.status && (0, Gk.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === jk.status && (0, Gk.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Tk("achievements:loadFailed")
        }), yk && ((null !== (Rk = yk.achXp) && void 0 !== Rk ? Rk : 0) > 0 || (0, lk.l)(yk) ? (0, Gk.jsx)(pk, {
          view: yk,
          isOwnProfile: rk,
          claim: Uk && (0, lk.d)(Uk, ck),
          onClaim: Yk,
          onSeeAll: wk
        }) : (0, Gk.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Tk("achievements:noRecordYet")
        }))]
      })
    }

    function pk(kk) {
      var Rk;
      let {
        view: jk,
        isOwnProfile: Tk,
        claim: ck,
        onClaim: yk,
        onSeeAll: Uk
      } = kk;
      const {
        t: Ak,
        selectedLanguage: Ck
      } = (0, Qk.D)(), [Ek, Lk] = (0, rk.useState)(!1), Dk = (0, Bk.f)(jk.achShowcase), dk = (0, lk.h)(jk), Sk = (0, lk.e)(dk.length), qk = (0, lk.c)(jk);
      return (0, Gk.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Yk.e && (0, Gk.jsx)(wk.b, {
          level: (0, Yk.k)(null !== (Rk = jk.achXp) && void 0 !== Rk ? Rk : 0),
          totalXp: Tk ? jk.achXp : void 0
        }), ck && (0, Gk.jsx)(nk, {
          claim: ck,
          onClaim: yk
        }), (Dk.length > 0 || Tk) && (0, Gk.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, Gk.jsx)(Bk.c, {
            showcase: Dk,
            showsEmptySlots: Tk,
            onPick: Uk
          }), Tk && 0 === Dk.length && (0, Gk.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: Ak("achievements:showcaseHint")
          })]
        }), dk.length > 0 && (0, Gk.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Ek ? dk : dk.slice(0, Sk)).map((kk => (0, Gk.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, Gk.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, Ik.v)(Ak, kk.achScope)
            }), (0, Gk.jsx)(bk.c, {
              value: kk.achUnlocked,
              target: kk.achTotal,
              compact: !0
            })]
          }, kk.achScope)))
        }), Sk < dk.length && (0, Gk.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Ek,
          onClick: () => {
            Lk(!Ek)
          },
          children: Ek ? Ak("achievements:showLess") : Ak("achievements:moreGames", {
            count: (dk.length - Sk).toLocaleString(Ck.code)
          })
        }), qk.length > 0 && (0, Gk.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, Gk.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: Ak("achievements:latest")
          }), qk.map(((kk, Rk) => {
            var jk;
            return (0, Gk.jsx)(Bk.d, {
              unlock: kk,
              onPick: () => {
                Uk(kk.achKey)
              }
            }, null !== (jk = kk.achKey) && void 0 !== jk ? jk : `secret${Rk}`)
          }))]
        }), (0, Gk.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Uk(null)
          },
          children: Ak("achievements:seeAll")
        })]
      })
    }
  },
  41845: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ck,
      d: () => ck,
      e: () => Ak,
      h: () => yk,
      l: () => wk,
      p: () => Tk
    });
    var rk = jk(38636),
      Yk = jk(4490),
      Qk = jk(4484);

    function wk(kk) {
      return kk.achRecent.length > 0 || kk.achSets.some((kk => kk.achUnlocked > 0))
    }

    function Tk(kk, Rk) {
      var jk;
      return Rk || (null !== (jk = kk.achXp) && void 0 !== jk ? jk : 0) > 0 || wk(kk)
    }

    function ck(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rk.f;
      const wk = [],
        Tk = [];
      let ck = 0;
      for (const rk of kk) {
        const kk = jk.getDefinition(rk);
        kk && jk.givesClaimAt(rk, Rk) && (jk.isClaimableIn(rk, []) ? (wk.push(rk), ck += (0, Yk.S)(kk)) : Tk.push((0, Qk.i)(rk).scope))
      }
      if (0 === wk.length && 0 === Tk.length) return null;
      const yk = new Set(Tk);
      return {
        keys: wk,
        xp: ck,
        inGames: Tk.length,
        inGameScope: 1 === yk.size ? [...yk][0] : null
      }
    }

    function yk(kk) {
      return kk.achSets.filter((kk => kk.achScope !== Yk.V && kk.achUnlocked > 0)).sort(((kk, Rk) => Rk.achUnlocked - kk.achUnlocked || Rk.achUnlocked / Rk.achTotal - kk.achUnlocked / kk.achTotal))
    }
    const Uk = 4;

    function Ak(kk) {
      return kk > Uk + 1 ? Uk : kk
    }

    function Ck(kk) {
      return kk.achRecent.filter((Rk => null === Rk.achKey || !kk.achShowcase.includes(Rk.achKey)))
    }
  },
  38898: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => bk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(94),
      Tk = jk(38907),
      ck = jk(38885),
      yk = jk(10195),
      Uk = jk(5237),
      Ak = jk(5055),
      Ck = jk(1445),
      Ek = jk(38915),
      Gk = jk(1178),
      Lk = jk(5249),
      Dk = jk(1413);

    function bk(kk) {
      let {
        tabs: Rk,
        value: jk,
        onChange: rk,
        ariaLabel: bk,
        reselectable: Bk,
        rowRef: Ik,
        swipeable: dk = !1,
        dropdown: lk = !1
      } = kk;
      const Sk = (0, Qk.useRef)(null),
        qk = null !== Ik && void 0 !== Ik ? Ik : Sk,
        {
          tabs: nk,
          body: Kk,
          pageTabs: ak
        } = (0, Qk.useContext)(ck.h);
      (0, yk.f)(Kk, dk && null !== nk, (kk => {
        const Yk = Rk.findIndex((kk => kk.value === jk)),
          Qk = Rk[Yk + kk];
        void 0 !== Qk && rk(Qk.value)
      }));
      const pk = (0, Gk.o)(Ck.q) || lk || ak,
        zk = ak && Rk.length < 2;
      if ((0, Ek.e)(qk, {
          attached: null !== nk && !zk
        }), (0, Qk.useLayoutEffect)((() => {
          const kk = qk.current,
            Rk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".SegmentedToggleOptionSelected");
          kk && Rk && (0, Lk.d)(kk, Rk, "x")
        }), [jk, nk, qk, pk]), null === nk || zk) return null;
      const Fk = Rk.map((kk => ({
        value: kk.value,
        label: (0, Dk.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": kk.value,
          children: [(0, Dk.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Dk.jsx)(Tk.e, {
              icon: kk.icon
            })
          }), (0, Dk.jsx)("span", {
            className: "MenuBarTabLabel",
            children: kk.label
          })]
        }),
        ariaLabel: kk.label
      })));
      return (0, wk.createPortal)((0, Dk.jsxs)("div", {
        ref: qk,
        className: Yk()({
          MenuBarTabsDropdown: pk,
          MenuBarTabs: !pk
        }),
        children: [pk && (0, Dk.jsx)(Uk.c, {
          options: Fk,
          value: jk,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: kk => {
            rk(kk.value)
          }
        }), !pk && (0, Dk.jsx)(Ak.c, {
          options: Fk,
          value: jk,
          padTabs: "2",
          ariaLabel: bk,
          reselectable: Bk,
          onChange: rk
        })]
      }), nk)
    }
  },
  38915: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(76);

    function Yk(kk) {
      let {
        attached: Rk = !0,
        onWheel: jk
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Yk = (0, rk.useRef)(jk);
      Yk.current = jk, (0, rk.useEffect)((() => {
        if (!Rk) return;
        const jk = kk.current;

        function rk(kk) {
          var Rk;
          null === (Rk = Yk.current) || void 0 === Rk || Rk.call(Yk), Math.abs(kk.deltaY) <= Math.abs(kk.deltaX) || jk.scrollWidth <= jk.clientWidth || (kk.preventDefault(), jk.scrollLeft += kk.deltaY)
        }
        return jk.addEventListener("wheel", rk, {
          passive: !1
        }), () => {
          jk.removeEventListener("wheel", rk)
        }
      }), [kk, Rk])
    }
  },
  38885: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      g: () => Tk,
      h: () => Qk,
      l: () => ck
    });
    var rk = jk(76),
      Yk = jk(94);
    const Qk = (0, rk.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      wk = (0, rk.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function Tk(kk) {
      let {
        children: Rk
      } = kk;
      const jk = (0, rk.useContext)(Qk).page;
      return null === jk ? null : (0, Yk.createPortal)(Rk, jk)
    }

    function ck(kk) {
      const Rk = (0, rk.useContext)(wk);
      (0, rk.useLayoutEffect)((() => {
        if (kk) return Rk((kk => kk + 1)), () => {
          Rk((kk => kk - 1))
        }
      }), [kk, Rk])
    }
  },
  38907: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk
    });
    var rk = jk(1867),
      Yk = jk(1413);

    function Qk(kk) {
      let {
        icon: Rk
      } = kk;
      return "string" === typeof Rk ? (0, Yk.jsx)(rk.e, {
        name: Rk
      }) : (0, Yk.jsx)(Rk, {})
    }
  },
  10195: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      f: () => Ak
    });
    var rk = jk(76);
    const Yk = "data-tab-swipe-ignore",
      Qk = {
        [Yk]: ""
      },
      wk = 60,
      Tk = 2.5,
      ck = 700,
      yk = 24,
      Uk = `input, textarea, select, [contenteditable], [${Yk}]`;

    function Ak(kk, Rk, jk) {
      const Yk = (0, rk.useRef)(jk);
      Yk.current = jk, (0, rk.useEffect)((() => {
        const jk = kk.current;
        if (!Rk || null === jk) return;
        let rk = null;
        const Qk = kk => {
            rk = null;
            const Rk = kk.touches[0];
            1 !== kk.touches.length || !(kk.target instanceof Element) || Rk.clientX < yk || Rk.clientX > window.innerWidth - yk || null !== kk.target.closest(Uk) || (rk = {
              x: Rk.clientX,
              y: Rk.clientY,
              time: kk.timeStamp,
              target: kk.target
            })
          },
          Ak = kk => {
            const Rk = rk;
            if (rk = null, null === Rk || kk.touches.length > 0 || kk.timeStamp - Rk.time > ck) return;
            const Qk = kk.changedTouches[0],
              yk = Qk.clientX - Rk.x,
              Uk = Qk.clientY - Rk.y;
            Math.abs(yk) >= wk && Math.abs(yk) >= Tk * Math.abs(Uk) && ! function(kk, Rk) {
              for (let jk = kk; null !== jk && jk !== Rk; jk = jk.parentElement)
                if (jk.scrollWidth > jk.clientWidth + 1) {
                  const kk = getComputedStyle(jk).overflowX;
                  if ("auto" === kk || "scroll" === kk) return !0
                } return !1
            }(Rk.target, jk) && Yk.current(yk < 0 ? 1 : -1)
          },
          Ck = () => {
            rk = null
          };
        return jk.addEventListener("touchstart", Qk, {
          passive: !0
        }), jk.addEventListener("touchend", Ak, {
          passive: !0
        }), jk.addEventListener("touchcancel", Ck, {
          passive: !0
        }), () => {
          jk.removeEventListener("touchstart", Qk), jk.removeEventListener("touchend", Ak), jk.removeEventListener("touchcancel", Ck)
        }
      }), [kk, Rk])
    }
  },
  12790: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      d: () => ck
    });
    var rk = jk(21),
      Yk = jk(1802),
      Qk = jk(117);
    const wk = {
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

    function Tk() {
      return (0, Qk.isMobile)() && "function" === typeof navigator.vibrate
    }
    const ck = new class {
      constructor(kk) {
        this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(kk, Rk) {
        var jk;
        if (!this.deps.enabled()) return;
        const rk = wk[kk],
          Yk = null !== Rk && void 0 !== Rk ? Rk : rk.pattern;
        if (null === Yk) return void console.warn("No vibration pattern for", kk);
        const Qk = this.deps.now();
        Qk - this.lastAnyAt < 40 && rk.priority < this.playingPriority || Qk - (null !== (jk = this.lastAt.get(kk)) && void 0 !== jk ? jk : -1 / 0) < rk.minGapMs || Qk < this.playingUntil && rk.priority < this.playingPriority || (this.lastAt.set(kk, Qk), this.lastAnyAt = Qk, this.playingUntil = Qk + Yk.reduce(((kk, Rk) => kk + Rk), 0), this.playingPriority = rk.priority, this.deps.vibrate(Yk))
      }
    }({
      vibrate: kk => {
        navigator.vibrate([...kk])
      },
      now: () => performance.now(),
      enabled: () => Tk() && rk.c.get("isTouchScreen") && rk.c.get("clientEscMenuOptions").vibration && !(0, Yk.i)()
    })
  },
  39237: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = 10
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);