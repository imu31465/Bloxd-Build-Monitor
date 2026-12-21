export const id = 304;
export const ids = [303, 304];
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
  41810: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      ProfileCardAchievements: () => Ck,
      default: () => Ak
    });
    jk(41814);
    var rk = jk(41436),
      Yk = jk(1528),
      Qk = jk(1867),
      wk = jk(41822),
      Tk = jk(41826),
      ck = jk(41837),
      yk = jk(41845),
      Uk = jk(1413);

    function Ak(kk) {
      let {
        player: Rk
      } = kk;
      const jk = (0, ck.e)((0, ck.b)(Rk));
      return "loaded" === jk.status && null !== jk.response.achView && (0, yk.p)(jk.response.achView, !1) ? (0, Uk.jsx)(Ck, {
        view: jk.response.achView
      }) : null
    }

    function Ck(kk) {
      var Rk;
      let {
        view: jk
      } = kk;
      const {
        t: ck,
        selectedLanguage: yk
      } = (0, Yk.D)();
      if (!rk.e && 0 === jk.achShowcase.length) return null;
      const Ak = (0, rk.k)(null !== (Rk = jk.achXp) && void 0 !== Rk ? Rk : 0);
      return (0, Uk.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [rk.e && (0, Uk.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Tk.R)(ck, yk.code, Ak),
          style: {
            color: (0, rk.j)(Ak.level)
          },
          children: [(0, Uk.jsx)(Qk.e, {
            name: "trophy"
          }), ck("achievements:accountLevel", {
            level: Ak.level.toLocaleString(yk.code)
          })]
        }), (0, Uk.jsx)(wk.c, {
          showcase: jk.achShowcase,
          compact: !0
        })]
      })
    }
  },
  41837: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => lk,
      c: () => Lk,
      e: () => Sk
    });
    var rk = jk(76),
      Yk = jk(2241),
      Qk = jk.n(Yk),
      wk = jk(761),
      Tk = jk(776),
      ck = jk(2421),
      yk = jk(2015),
      Uk = jk(2260),
      Ak = jk(2253),
      Ck = jk(1454);
    const Ek = new(Qk())({
        ttl: 6e4,
        max: 100
      }),
      Gk = new Set;

    function Lk() {
      Ek.clear();
      for (const kk of Gk) kk()
    }

    function Dk(kk) {
      var Rk, jk, rk;
      return `${null!==(Rk=kk.playerUrlId)&&void 0!==Rk?Rk:""}|${null!==(jk=kk.playerLowerCaseName)&&void 0!==jk?jk:""}|${null!==(rk=kk.achScope)&&void 0!==rk?rk:""}|${!0===kk.achAll}`
    }
    const bk = new Set([420, 435]),
      Bk = new WeakSet;
    const Ik = 1500;

    function dk(kk, Rk) {
      const jk = Dk(Rk),
        rk = Ek.get(jk);
      if ((null === rk || void 0 === rk ? void 0 : rk.userContext) === kk) return rk.response;
      const Yk = async function(kk, Rk) {
        try {
          return await kk()
        } catch (rk) {
          var jk;
          if (!(rk instanceof wk.d) || 429 !== rk.httpCode) throw rk;
          if (await (0, Tk.F)((0, Uk.j)(Math.max(Ik, null !== (jk = rk.retryAfterMs) && void 0 !== jk ? jk : 0))), !Rk()) throw Bk.add(rk), rk;
          return kk()
        }
      }((() => yk.d.makeSocialApiRequest("/social/get-player-achievements", kk, Rk)), (() => {
        var kk;
        return (null === (kk = Ek.get(jk)) || void 0 === kk ? void 0 : kk.response) === Yk
      })).then((kk => function(kk) {
        var Rk, jk;
        return null === kk.achView ? kk : {
          ...kk,
          achReleasedScopes: null !== (Rk = kk.achReleasedScopes) && void 0 !== Rk ? Rk : [],
          achOwnAll: null !== (jk = kk.achOwnAll) && void 0 !== jk ? jk : null
        }
      }(kk)));
      return Ek.set(jk, {
        userContext: kk,
        response: Yk
      }), Yk.catch((kk => {
        var Rk;
        ! function(kk) {
          kk instanceof wk.d && bk.has(kk.httpCode) || kk instanceof Error && Bk.has(kk) || (0, ck.reportClientError)("uncaught", kk, `achievements_${(0,Ak.l)(kk)}`)
        }(kk), (null === (Rk = Ek.get(jk)) || void 0 === Rk ? void 0 : Rk.response) === Yk && Ek.delete(jk)
      })), Yk
    }

    function lk(kk) {
      return kk.urlId ? {
        playerUrlId: kk.urlId
      } : {
        playerLowerCaseName: kk.name.toLowerCase()
      }
    }

    function Sk(kk) {
      const {
        userContext: Rk,
        isUserContextUpdating: jk
      } = (0, Ck.d)(), Yk = null === kk || void 0 === kk ? void 0 : kk.playerUrlId, Qk = null === kk || void 0 === kk ? void 0 : kk.playerLowerCaseName, wk = null === kk || void 0 === kk ? void 0 : kk.achScope, Tk = null === kk || void 0 === kk ? void 0 : kk.achAll, ck = kk && Dk(kk), [yk, Uk] = (0, rk.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Ak, Ek] = (0, rk.useState)(0);
      return (0, rk.useEffect)((() => {
        const kk = () => {
          Ek((kk => kk + 1))
        };
        return Gk.add(kk), () => {
          Gk.delete(kk)
        }
      }), []), (0, rk.useEffect)((() => {
        if (null === ck || jk) return;
        let kk = !0;
        return Uk((kk => kk.key === ck && kk.userContext === Rk && "loaded" === kk.state.status ? kk : {
          key: ck,
          userContext: Rk,
          state: {
            status: "loading"
          }
        })), dk(Rk, {
          playerUrlId: Yk,
          playerLowerCaseName: Qk,
          achScope: wk,
          achAll: Tk
        }).then((jk => {
          kk && Uk({
            key: ck,
            userContext: Rk,
            state: {
              status: "loaded",
              response: jk
            }
          })
        })).catch((jk => {
          console.error("Failed to load player achievements", jk), kk && Uk({
            key: ck,
            userContext: Rk,
            state: {
              status: "failed"
            }
          })
        })), () => {
          kk = !1
        }
      }), [ck, jk, Rk, Ak]), yk.key === ck ? yk.state : {
        status: "loading"
      }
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
  41436: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      f: () => Lk,
      j: () => Gk,
      k: () => Ak
    });
    var rk = jk(39237);
    const Yk = !1,
      Qk = 12e3,
      wk = 101,
      Tk = rk.e,
      ck = (() => {
        const kk = (Qk / 1e3) ** (1 / (wk - 2)),
          Rk = 1e3 / Tk,
          jk = [0, 0];
        for (let rk = 2; rk <= wk; rk++) jk.push(jk[rk - 1] + Math.round(Rk * kk ** (rk - 2)) * Tk);
        return jk
      })();

    function yk(kk) {
      return kk < wk ? ck[kk + 1] - ck[kk] : Qk
    }

    function Uk(kk) {
      return kk <= wk ? ck[Math.max(kk, 1)] : ck[wk] + (kk - wk) * Qk
    }

    function Ak(kk) {
      let Rk;
      if (kk >= ck[wk]) Rk = wk + Math.floor((kk - ck[wk]) / Qk);
      else
        for (Rk = 1; ck[Rk + 1] <= kk;) Rk++;
      return {
        level: Rk,
        xpIntoLevel: kk - Uk(Rk),
        xpForNextLevel: yk(Rk)
      }
    }
    const Ck = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Ek = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Gk(kk) {
      return Ek[function(kk) {
        var Rk;
        return (null !== (Rk = Ck.findLast((Rk => {
          let [, jk] = Rk;
          return kk >= jk
        }))) && void 0 !== Rk ? Rk : Ck[0])[0]
      }(kk)]
    }
    const Lk = "trophy"
  },
  41835: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck,
      h: () => Tk,
      l: () => Ck,
      n: () => yk,
      q: () => Ek
    });
    var rk = jk(163),
      Yk = jk(4484),
      Qk = jk(4490),
      wk = jk(4476);
    const Tk = 3,
      ck = 64,
      yk = 20,
      Uk = 64,
      Ak = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Ck() {
      return {
        unlocks: (0, rk.h)(),
        claims: (0, rk.h)(),
        counters: (0, rk.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, rk.h)(),
        companions: (0, rk.h)(),
        announcedOutOfGame: [],
        schema: Ak,
        unknownFields: (0, rk.h)()
      }
    }

    function Ek(kk) {
      const Rk = new Set(kk.filter((kk => {
          var Rk;
          return "string" === typeof kk && (null === (Rk = (0, Yk.i)(kk)) || void 0 === Rk ? void 0 : Rk.scope) === Qk.V
        }))),
        jk = wk.c.filter((kk => Rk.has(kk)));
      return [...new Set([...jk, ...Rk])].slice(0, Uk)
    }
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