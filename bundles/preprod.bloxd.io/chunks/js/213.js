export const id = 213;
export const ids = [213, 296];
export const modules = {
  42732: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Pk,
      f: () => Kk,
      i: () => Jk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(4974),
      wk = Ck(42752),
      ik = Ck(42773),
      Gk = Ck(1510),
      Vk = Ck(42737),
      Yk = Ck(42769),
      dk = Ck(1402);

    function uk(kk) {
      let {
        achievementKey: ek,
        unlockedAt: Ck
      } = kk;
      const {
        t: Xk,
        selectedLanguage: Sk
      } = (0, Gk.D)(), ik = (0, Tk.m)(ek), uk = wk.g.getDefinition(ek);
      if (!ik || !uk) return null;
      const Kk = null === Ck ? uk.title : `${uk.title}\n${Xk("achievements:unlockedOn",{date:(0,Yk.d)(Sk.code,Ck)})}`;
      return (0, dk.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Kk,
        children: (0, dk.jsx)(Vk.c, {
          scope: ik.scope,
          id: ik.name,
          locked: !1
        })
      })
    }

    function Kk(kk) {
      var ek;
      let {
        unlock: Ck,
        onPick: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Gk.D)(), Tk = null === Ck.achKey ? null : wk.g.getDefinition(Ck.achKey);
      if (null !== Ck.achKey && !Tk) return null;
      const ik = null !== Ck.achKey ? (0, dk.jsx)(uk, {
        achievementKey: Ck.achKey,
        unlockedAt: Ck.achUnlockedAt
      }) : (0, dk.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Sk("achievements:secretTitle"),
        children: (0, dk.jsx)(Qk, {
          scope: Ck.achScope
        })
      });
      return Xk ? (0, dk.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (ek = null === Tk || void 0 === Tk ? void 0 : Tk.title) && void 0 !== ek ? ek : Sk("achievements:secretTitle"),
        onClick: Xk,
        children: ik
      }) : ik
    }

    function Qk(kk) {
      let {
        scope: ek
      } = kk;
      return (0, dk.jsx)(Vk.c, {
        scope: ek,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Jk(kk) {
      return wk.g.getKnownKeys(kk)
    }

    function Pk(kk) {
      let {
        showcase: ek,
        compact: Ck = !1,
        showsEmptySlots: Xk = !1,
        onPick: Tk
      } = kk;
      const Gk = Jk(ek);
      return (0, dk.jsx)("div", {
        className: Sk()("AchievementShowcaseBanner", {
          Compact: Ck
        }),
        children: Array.from({
          length: Xk ? ik.i : Gk.length
        }, ((kk, ek) => {
          const Xk = ek < Gk.length ? Gk[ek] : null,
            ik = null === Xk ? null : wk.g.getDefinition(Xk),
            Vk = (0, dk.jsxs)(dk.Fragment, {
              children: [null !== Xk && (0, dk.jsx)(uk, {
                achievementKey: Xk,
                unlockedAt: null
              }), !Ck && ik && (0, dk.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: ik.title
              })]
            });
          return Tk && null !== Xk && ik ? (0, dk.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": ik.title,
            onClick: () => {
              Tk(Xk)
            },
            children: Vk
          }, Xk) : (0, dk.jsx)("div", {
            className: Sk()("AchievementShowcaseSlot", {
              Empty: null === ik
            }),
            children: Vk
          }, null !== Xk && void 0 !== Xk ? Xk : `empty${ek}`)
        }))
      })
    }
  },
  45234: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      PlayerProfileAchievements: () => fk,
      default: () => nk
    });
    Ck(42730);
    var Xk = Ck(62),
      Sk = Ck(42333),
      Tk = Ck(1510),
      wk = Ck(45242),
      ik = Ck(45248),
      Gk = Ck(45253),
      Vk = Ck(1874),
      Yk = Ck(45151),
      dk = Ck(45267),
      uk = Ck(1618),
      Kk = Ck(42782),
      Qk = Ck(1402);

    function Jk(kk) {
      let {
        player: ek,
        own: Ck,
        openOnKey: Xk
      } = kk;
      const Sk = (0, Kk.usePlayerAchievements)({
        ...(0, Kk.getPlayerAchievementsRequest)(ek),
        achAll: !0
      });
      return (0, Qk.jsx)(Pk, {
        name: ek.name,
        state: Sk,
        own: Ck,
        openOnKey: Xk
      })
    }

    function Pk(kk) {
      let {
        name: ek,
        state: Ck,
        own: Xk = null,
        openOnKey: Sk = null
      } = kk;
      const {
        t: ik
      } = (0, Tk.D)(), Vk = (0, Yk.b)(), Kk = "loaded" === Ck.status ? Ck.response : null, Jk = (0, Gk.i)(Kk, Xk), {
        snapshot: Pk
      } = Jk, xk = {
        claims: Jk.claims,
        saveShowcase: Jk.saveShowcase,
        rarities: Vk,
        friends: null
      };
      return (0, Qk.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, Qk.jsx)(uk.c, {
          children: ik("achievements:playerAchievements", {
            name: ek
          })
        }), Pk && (0, Qk.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, Qk.jsx)(wk.e, {
            level: Pk.level
          })
        }), "loading" === Ck.status && (0, Qk.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Ck.status || Kk && !Pk) && (0, Qk.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: ik("achievements:loadFailed")
        }), Pk && (0, Qk.jsx)(dk.e, {
          snapshot: Pk,
          context: xk,
          openOnKey: Sk,
          tabsInMenuBar: !1
        })]
      })
    }
    var xk = Ck(45172),
      ck = Ck(42732),
      Ak = Ck(42769),
      yk = Ck(45262),
      Uk = Ck(42786),
      Rk = Ck(2007),
      lk = Ck(45280);

    function pk(kk) {
      let {
        claim: ek,
        onClaim: Ck
      } = kk;
      const {
        t: Xk,
        selectedLanguage: Sk
      } = (0, Tk.D)(), wk = Sk.code, ik = (0, lk.f)(ek.keys.join()), Gk = ek.keys.length, Vk = Gk > 0, Yk = (0, Ak.M)(Xk, wk, ek.xp);
      let dk = null;
      if (ek.inGames > 0) {
        const kk = {
          count: ek.inGames.toLocaleString(wk)
        };
        dk = null === ek.inGameScope ? Xk(Vk ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", kk) : Xk(Vk ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...kk,
          game: (0, Ak.x)(Xk, ek.inGameScope)
        })
      }
      return (0, Qk.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [Gk > 0 && (0, Qk.jsx)(Rk.i, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: ik.claiming,
          onClick: () => {
            ik.send((() => Ck(ek.keys)))
          },
          children: [1 === Gk ? Xk("achievements:profileClaimOne") : Xk("achievements:profileClaimMany", {
            count: Gk.toLocaleString(wk)
          }), ...null === Yk ? [] : [Yk]].join(" \xb7 ")
        }), ik.failed && (0, Qk.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Xk("achievements:claimFailed")
        }), null !== dk && (0, Qk.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: dk
        })]
      })
    }

    function nk(kk) {
      let {
        player: ek,
        isOwnProfile: Ck,
        onSettled: Sk
      } = kk;
      const Tk = (0, Kk.usePlayerAchievements)((0, Kk.getPlayerAchievementsRequest)(ek)),
        wk = (0, Xk.useRef)({
          name: ek.name,
          state: Tk
        }),
        Yk = wk.current,
        dk = "loaded" === Yk.state.status && Yk.name !== ek.name;
      ("loaded" === Tk.status || "failed" === Tk.status && !dk) && (wk.current = {
        name: ek.name,
        state: Tk
      });
      const uk = wk.current.state,
        Pk = "loading" !== uk.status;
      return (0, Xk.useEffect)((() => {
        Pk && Sk()
      }), [Pk, Sk]), (0, Qk.jsx)(fk, {
        state: uk,
        isOwnProfile: Ck,
        onClaim: ik.b,
        onSeeAll: kk => {
          ! function(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            Vk.NotificationProvider.showCustomPopup({
              body: (0, Qk.jsx)(Jk, {
                player: kk,
                own: ek,
                openOnKey: Ck
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(ek, Ck ? Gk.c : null, kk)
        }
      })
    }

    function fk(kk) {
      var ek;
      let {
        state: Ck,
        isOwnProfile: Xk,
        onClaim: Sk,
        onSeeAll: wk
      } = kk;
      const {
        t: ik
      } = (0, Tk.D)(), Gk = (0, yk.b)(), Vk = "loaded" === Ck.status ? Ck.response.achView : void 0;
      if (null === Vk || Vk && !(0, Uk.r)(Vk, Xk)) return null;
      const Yk = "loaded" === Ck.status && Xk ? Ck.response.achOwnClaimable : null;
      return (0, Qk.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, Qk.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: ik("achievementsTab:name")
        }), "loading" === Ck.status && (0, Qk.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Ck.status && (0, Qk.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: ik("achievements:loadFailed")
        }), Vk && ((null !== (ek = Vk.achXp) && void 0 !== ek ? ek : 0) > 0 || (0, Uk.o)(Vk) ? (0, Qk.jsx)(Zk, {
          view: Vk,
          isOwnProfile: Xk,
          claim: Yk && (0, Uk.h)(Yk, Gk),
          onClaim: Sk,
          onSeeAll: wk
        }) : (0, Qk.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: ik("achievements:noRecordYet")
        }))]
      })
    }

    function Zk(kk) {
      var ek;
      let {
        view: Ck,
        isOwnProfile: ik,
        claim: Gk,
        onClaim: Vk,
        onSeeAll: Yk
      } = kk;
      const {
        t: dk,
        selectedLanguage: uk
      } = (0, Tk.D)(), [Kk, Jk] = (0, Xk.useState)(!1), Pk = (0, ck.i)(Ck.achShowcase), yk = (0, Uk.k)(Ck), Rk = (0, Uk.i)(yk.length), lk = (0, Uk.e)(Ck);
      return (0, Qk.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Sk.e && (0, Qk.jsx)(wk.e, {
          level: (0, Sk.o)(null !== (ek = Ck.achXp) && void 0 !== ek ? ek : 0),
          totalXp: ik ? Ck.achXp : void 0
        }), Gk && (0, Qk.jsx)(pk, {
          claim: Gk,
          onClaim: Vk
        }), (Pk.length > 0 || ik) && (0, Qk.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, Qk.jsx)(ck.c, {
            showcase: Pk,
            showsEmptySlots: ik,
            onPick: Yk
          }), ik && 0 === Pk.length && (0, Qk.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: dk("achievements:showcaseHint")
          })]
        }), yk.length > 0 && (0, Qk.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Kk ? yk : yk.slice(0, Rk)).map((kk => (0, Qk.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, Qk.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, Ak.x)(dk, kk.achScope)
            }), (0, Qk.jsx)(xk.b, {
              value: kk.achUnlocked,
              target: kk.achTotal,
              compact: !0
            })]
          }, kk.achScope)))
        }), Rk < yk.length && (0, Qk.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Kk,
          onClick: () => {
            Jk(!Kk)
          },
          children: Kk ? dk("achievements:showLess") : dk("achievements:moreGames", {
            count: (yk.length - Rk).toLocaleString(uk.code)
          })
        }), lk.length > 0 && (0, Qk.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, Qk.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: dk("achievements:latest")
          }), lk.map(((kk, ek) => {
            var Ck;
            return (0, Qk.jsx)(ck.f, {
              unlock: kk,
              onPick: () => {
                Yk(kk.achKey)
              }
            }, null !== (Ck = kk.achKey) && void 0 !== Ck ? Ck : `secret${ek}`)
          }))]
        }), (0, Qk.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Yk(null)
          },
          children: dk("achievements:seeAll")
        })]
      })
    }
  },
  42786: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      h: () => Gk,
      i: () => dk,
      k: () => Vk,
      o: () => wk,
      r: () => ik
    });
    var Xk = Ck(42752),
      Sk = Ck(4981),
      Tk = Ck(4974);

    function wk(kk) {
      return kk.achRecent.length > 0 || kk.achSets.some((kk => kk.achUnlocked > 0))
    }

    function ik(kk, ek) {
      var Ck;
      return ek || (null !== (Ck = kk.achXp) && void 0 !== Ck ? Ck : 0) > 0 || wk(kk)
    }

    function Gk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xk.g;
      const wk = [],
        ik = [];
      let Gk = 0;
      for (const Xk of kk) {
        const kk = Ck.getDefinition(Xk);
        kk && Ck.givesClaimAt(Xk, ek) && (Ck.isClaimableIn(Xk, []) ? (wk.push(Xk), Gk += (0, Sk.bb)(kk)) : ik.push((0, Tk.m)(Xk).scope))
      }
      if (0 === wk.length && 0 === ik.length) return null;
      const Vk = new Set(ik);
      return {
        keys: wk,
        xp: Gk,
        inGames: ik.length,
        inGameScope: 1 === Vk.size ? [...Vk][0] : null
      }
    }

    function Vk(kk) {
      return kk.achSets.filter((kk => kk.achScope !== Sk.ib && kk.achUnlocked > 0)).sort(((kk, ek) => ek.achUnlocked - kk.achUnlocked || ek.achUnlocked / ek.achTotal - kk.achUnlocked / kk.achTotal))
    }
    const Yk = 4;

    function dk(kk) {
      return kk > Yk + 1 ? Yk : kk
    }

    function uk(kk) {
      return kk.achRecent.filter((ek => null === ek.achKey || !kk.achShowcase.includes(ek.achKey)))
    }
  },
  39885: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => xk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(83),
      ik = Ck(39894),
      Gk = Ck(39881),
      Vk = Ck(11266),
      Yk = Ck(5887),
      dk = Ck(5670),
      uk = Ck(1411),
      Kk = Ck(39896),
      Qk = Ck(1168),
      Jk = Ck(5900),
      Pk = Ck(1402);

    function xk(kk) {
      let {
        tabs: ek,
        value: Ck,
        onChange: Xk,
        ariaLabel: xk,
        reselectable: ck,
        rowRef: Ak,
        swipeable: yk = !1,
        dropdown: Uk = !1
      } = kk;
      const Rk = (0, Tk.useRef)(null),
        lk = null !== Ak && void 0 !== Ak ? Ak : Rk,
        {
          tabs: pk,
          body: nk,
          pageTabs: fk
        } = (0, Tk.useContext)(Gk.h);
      (0, Vk.f)(nk, yk && null !== pk, (kk => {
        const Sk = ek.findIndex((kk => kk.value === Ck)),
          Tk = ek[Sk + kk];
        void 0 !== Tk && Xk(Tk.value)
      }));
      const Zk = (0, Qk.m)(uk.o),
        ak = ek.length > 1 && (Zk || Uk || fk),
        qk = fk && ek.length < 2;
      if ((0, Kk.e)(lk, {
          attached: null !== pk && !qk
        }), (0, Tk.useLayoutEffect)((() => {
          const kk = lk.current,
            ek = null === kk || void 0 === kk ? void 0 : kk.querySelector(".SegmentedToggleOptionSelected");
          kk && ek && (0, Jk.e)(kk, ek, "x")
        }), [Ck, pk, lk, ak]), null === pk || qk) return null;
      const bk = ek.map((kk => ({
        value: kk.value,
        label: (0, Pk.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": kk.value,
          children: [(0, Pk.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Pk.jsx)(ik.d, {
              icon: kk.icon
            })
          }), (0, Pk.jsx)("span", {
            className: "MenuBarTabLabel",
            children: kk.label
          })]
        }),
        ariaLabel: kk.label
      })));
      return (0, wk.createPortal)((0, Pk.jsxs)("div", {
        ref: lk,
        className: Sk()({
          MenuBarTabsDropdown: ak,
          MenuBarTabs: !ak
        }),
        children: [ak && (0, Pk.jsx)(Yk.c, {
          options: bk,
          value: Ck,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: kk => {
            Xk(kk.value)
          }
        }), !ak && (0, Pk.jsx)(dk.e, {
          options: bk,
          value: Ck,
          padTabs: "2",
          ariaLabel: xk,
          reselectable: ck,
          onChange: Xk
        })]
      }), pk)
    }
  },
  39896: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(62);

    function Sk(kk) {
      let {
        attached: ek = !0,
        onWheel: Ck
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Sk = (0, Xk.useRef)(Ck);
      Sk.current = Ck, (0, Xk.useEffect)((() => {
        if (!ek) return;
        const Ck = kk.current;

        function Xk(kk) {
          var ek;
          null === (ek = Sk.current) || void 0 === ek || ek.call(Sk), Math.abs(kk.deltaY) <= Math.abs(kk.deltaX) || Ck.scrollWidth <= Ck.clientWidth || (kk.preventDefault(), Ck.scrollLeft += kk.deltaY)
        }
        return Ck.addEventListener("wheel", Xk, {
          passive: !1
        }), () => {
          Ck.removeEventListener("wheel", Xk)
        }
      }), [kk, ek])
    }
  },
  39881: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      f: () => ik,
      h: () => Tk,
      l: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(83);
    const Tk = (0, Xk.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      wk = (0, Xk.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function ik(kk) {
      let {
        children: ek
      } = kk;
      const Ck = (0, Xk.useContext)(Tk).page;
      return null === Ck ? null : (0, Sk.createPortal)(ek, Ck)
    }

    function Gk(kk) {
      const ek = (0, Xk.useContext)(wk);
      (0, Xk.useLayoutEffect)((() => {
        if (kk) return ek((kk => kk + 1)), () => {
          ek((kk => kk - 1))
        }
      }), [kk, ek])
    }
  },
  39894: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk
    });
    var Xk = Ck(1917),
      Sk = Ck(1402);

    function Tk(kk) {
      let {
        icon: ek
      } = kk;
      return "string" === typeof ek ? (0, Sk.jsx)(Xk.c, {
        name: ek
      }) : (0, Sk.jsx)(ek, {})
    }
  },
  11266: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      f: () => dk
    });
    var Xk = Ck(62);
    const Sk = "data-tab-swipe-ignore",
      Tk = {
        [Sk]: ""
      },
      wk = 60,
      ik = 2.5,
      Gk = 700,
      Vk = 24,
      Yk = `input, textarea, select, [contenteditable], [${Sk}]`;

    function dk(kk, ek, Ck) {
      const Sk = (0, Xk.useRef)(Ck);
      Sk.current = Ck, (0, Xk.useEffect)((() => {
        const Ck = kk.current;
        if (!ek || null === Ck) return;
        let Xk = null;
        const Tk = kk => {
            Xk = null;
            const ek = kk.touches[0];
            1 !== kk.touches.length || !(kk.target instanceof Element) || ek.clientX < Vk || ek.clientX > window.innerWidth - Vk || null !== kk.target.closest(Yk) || (Xk = {
              x: ek.clientX,
              y: ek.clientY,
              time: kk.timeStamp,
              target: kk.target
            })
          },
          dk = kk => {
            const ek = Xk;
            if (Xk = null, null === ek || kk.touches.length > 0 || kk.timeStamp - ek.time > Gk) return;
            const Tk = kk.changedTouches[0],
              Vk = Tk.clientX - ek.x,
              Yk = Tk.clientY - ek.y;
            Math.abs(Vk) >= wk && Math.abs(Vk) >= ik * Math.abs(Yk) && ! function(kk, ek) {
              for (let Ck = kk; null !== Ck && Ck !== ek; Ck = Ck.parentElement)
                if (Ck.scrollWidth > Ck.clientWidth + 1) {
                  const kk = getComputedStyle(Ck).overflowX;
                  if ("auto" === kk || "scroll" === kk) return !0
                } return !1
            }(ek.target, Ck) && Sk.current(Vk < 0 ? 1 : -1)
          },
          uk = () => {
            Xk = null
          };
        return Ck.addEventListener("touchstart", Tk, {
          passive: !0
        }), Ck.addEventListener("touchend", dk, {
          passive: !0
        }), Ck.addEventListener("touchcancel", uk, {
          passive: !0
        }), () => {
          Ck.removeEventListener("touchstart", Tk), Ck.removeEventListener("touchend", dk), Ck.removeEventListener("touchcancel", uk)
        }
      }), [kk, ek])
    }
  },
  13848: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      h: () => Gk
    });
    var Xk = Ck(21),
      Sk = Ck(1808),
      Tk = Ck(116);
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

    function ik() {
      return (0, Tk.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Gk = new class {
      constructor(kk) {
        this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(kk, ek) {
        var Ck;
        if (!this.deps.enabled()) return;
        const Xk = wk[kk],
          Sk = null !== ek && void 0 !== ek ? ek : Xk.pattern;
        if (null === Sk) return void console.warn("No vibration pattern for", kk);
        const Tk = this.deps.now();
        Tk - this.lastAnyAt < 40 && Xk.priority < this.playingPriority || Tk - (null !== (Ck = this.lastAt.get(kk)) && void 0 !== Ck ? Ck : -1 / 0) < Xk.minGapMs || Tk < this.playingUntil && Xk.priority < this.playingPriority || (this.lastAt.set(kk, Tk), this.lastAnyAt = Tk, this.playingUntil = Tk + Sk.reduce(((kk, ek) => kk + ek), 0), this.playingPriority = Xk.priority, this.deps.vibrate(Sk))
      }
    }({
      vibrate: kk => {
        navigator.vibrate([...kk])
      },
      now: () => performance.now(),
      enabled: () => ik() && Xk.b.get("isTouchScreen") && Xk.b.get("clientEscMenuOptions").vibration && !(0, Sk.d)()
    })
  },
  40283: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = 10
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);