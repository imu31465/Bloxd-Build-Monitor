export const id = 297;
export const ids = [296, 297, 320];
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
  42724: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      ProfileCardAchievements: () => uk,
      default: () => dk
    });
    Ck(42730);
    var Xk = Ck(42333),
      Sk = Ck(1510),
      Tk = Ck(1917),
      wk = Ck(42732),
      ik = Ck(42769),
      Gk = Ck(42782),
      Vk = Ck(42786),
      Yk = Ck(1402);

    function dk(kk) {
      let {
        player: ek
      } = kk;
      const Ck = (0, Gk.usePlayerAchievements)((0, Gk.getPlayerAchievementsRequest)(ek));
      return "loaded" === Ck.status && null !== Ck.response.achView && (0, Vk.r)(Ck.response.achView, !1) ? (0, Yk.jsx)(uk, {
        view: Ck.response.achView
      }) : null
    }

    function uk(kk) {
      var ek;
      let {
        view: Ck
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Vk
      } = (0, Sk.D)();
      if (!Xk.e && 0 === Ck.achShowcase.length) return null;
      const dk = (0, Xk.o)(null !== (ek = Ck.achXp) && void 0 !== ek ? ek : 0);
      return (0, Yk.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [Xk.e && (0, Yk.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, ik.R)(Gk, Vk.code, dk),
          style: {
            color: (0, Xk.k)(dk.level)
          },
          children: [(0, Yk.jsx)(Tk.c, {
            name: "trophy"
          }), Gk("achievements:accountLevel", {
            level: dk.level.toLocaleString(Vk.code)
          })]
        }), (0, Yk.jsx)(wk.c, {
          showcase: Ck.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42782: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      getPlayerAchievementsRequest: () => Uk,
      invalidatePlayerAchievements: () => Jk,
      prefetchPlayerAchievements: () => Rk,
      usePlayerAchievements: () => lk
    });
    var Xk = Ck(62),
      Sk = Ck(2317),
      Tk = Ck.n(Sk),
      wk = Ck(417),
      ik = Ck(435),
      Gk = Ck(2534),
      Vk = Ck(2058),
      Yk = Ck(2341),
      dk = Ck(2334),
      uk = Ck(1414);
    const Kk = new(Tk())({
        ttl: 6e4,
        max: 100
      }),
      Qk = new Set;

    function Jk() {
      Kk.clear();
      for (const kk of Qk) kk()
    }

    function Pk(kk) {
      var ek, Ck, Xk;
      return `${null!==(ek=kk.playerUrlId)&&void 0!==ek?ek:""}|${null!==(Ck=kk.playerLowerCaseName)&&void 0!==Ck?Ck:""}|${null!==(Xk=kk.achScope)&&void 0!==Xk?Xk:""}|${!0===kk.achAll}`
    }
    const xk = new Set([420, 435]),
      ck = new WeakSet;
    const Ak = 1500;

    function yk(kk, ek) {
      const Ck = Pk(ek),
        Xk = Kk.get(Ck);
      if ((null === Xk || void 0 === Xk ? void 0 : Xk.userContext) === kk) return Xk.response;
      const Sk = async function(kk, ek) {
        try {
          return await kk()
        } catch (Xk) {
          var Ck;
          if (!(Xk instanceof wk.b) || 429 !== Xk.httpCode) throw Xk;
          if (await (0, ik.P)((0, Yk.h)(Math.max(Ak, null !== (Ck = Xk.retryAfterMs) && void 0 !== Ck ? Ck : 0))), !ek()) throw ck.add(Xk), Xk;
          return kk()
        }
      }((() => Vk.c.makeSocialApiRequest("/social/get-player-achievements", kk, ek)), (() => {
        var kk;
        return (null === (kk = Kk.get(Ck)) || void 0 === kk ? void 0 : kk.response) === Sk
      })).then((kk => function(kk) {
        var ek, Ck;
        return null === kk.achView ? kk : {
          ...kk,
          achReleasedScopes: null !== (ek = kk.achReleasedScopes) && void 0 !== ek ? ek : [],
          achOwnAll: null !== (Ck = kk.achOwnAll) && void 0 !== Ck ? Ck : null
        }
      }(kk)));
      return Kk.set(Ck, {
        userContext: kk,
        response: Sk
      }), Sk.catch((kk => {
        var ek;
        ! function(kk) {
          kk instanceof wk.b && xk.has(kk.httpCode) || kk instanceof Error && ck.has(kk) || (0, Gk.reportClientError)("uncaught", kk, `achievements_${(0,dk.g)(kk)}`)
        }(kk), (null === (ek = Kk.get(Ck)) || void 0 === ek ? void 0 : ek.response) === Sk && Kk.delete(Ck)
      })), Sk
    }

    function Uk(kk) {
      return kk.urlId ? {
        playerUrlId: kk.urlId
      } : {
        playerLowerCaseName: kk.name.toLowerCase()
      }
    }

    function Rk(kk, ek) {
      yk(kk, Uk(ek))
    }

    function lk(kk) {
      const {
        userContext: ek,
        isUserContextUpdating: Ck
      } = (0, uk.b)(), Sk = null === kk || void 0 === kk ? void 0 : kk.playerUrlId, Tk = null === kk || void 0 === kk ? void 0 : kk.playerLowerCaseName, wk = null === kk || void 0 === kk ? void 0 : kk.achScope, ik = null === kk || void 0 === kk ? void 0 : kk.achAll, Gk = kk && Pk(kk), [Vk, Yk] = (0, Xk.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [dk, Kk] = (0, Xk.useState)(0);
      return (0, Xk.useEffect)((() => {
        const kk = () => {
          Kk((kk => kk + 1))
        };
        return Qk.add(kk), () => {
          Qk.delete(kk)
        }
      }), []), (0, Xk.useEffect)((() => {
        if (null === Gk || Ck) return;
        let kk = !0;
        return Yk((kk => kk.key === Gk && kk.userContext === ek && "loaded" === kk.state.status ? kk : {
          key: Gk,
          userContext: ek,
          state: {
            status: "loading"
          }
        })), yk(ek, {
          playerUrlId: Sk,
          playerLowerCaseName: Tk,
          achScope: wk,
          achAll: ik
        }).then((Ck => {
          kk && Yk({
            key: Gk,
            userContext: ek,
            state: {
              status: "loaded",
              response: Ck
            }
          })
        })).catch((Ck => {
          console.error("Failed to load player achievements", Ck), kk && Yk({
            key: Gk,
            userContext: ek,
            state: {
              status: "failed"
            }
          })
        })), () => {
          kk = !1
        }
      }), [Gk, Ck, ek, dk]), Vk.key === Gk ? Vk.state : {
        status: "loading"
      }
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
  42333: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Jk,
      k: () => Qk,
      o: () => dk
    });
    var Xk = Ck(40283);
    const Sk = !1,
      Tk = 12e3,
      wk = 101,
      ik = Xk.c,
      Gk = (() => {
        const kk = (Tk / 1e3) ** (1 / (wk - 2)),
          ek = 1e3 / ik,
          Ck = [0, 0];
        for (let Xk = 2; Xk <= wk; Xk++) Ck.push(Ck[Xk - 1] + Math.round(ek * kk ** (Xk - 2)) * ik);
        return Ck
      })();

    function Vk(kk) {
      return kk < wk ? Gk[kk + 1] - Gk[kk] : Tk
    }

    function Yk(kk) {
      return kk <= wk ? Gk[Math.max(kk, 1)] : Gk[wk] + (kk - wk) * Tk
    }

    function dk(kk) {
      let ek;
      if (kk >= Gk[wk]) ek = wk + Math.floor((kk - Gk[wk]) / Tk);
      else
        for (ek = 1; Gk[ek + 1] <= kk;) ek++;
      return {
        level: ek,
        xpIntoLevel: kk - Yk(ek),
        xpForNextLevel: Vk(ek)
      }
    }
    const uk = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Kk = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Qk(kk) {
      return Kk[function(kk) {
        var ek;
        return (null !== (ek = uk.findLast((ek => {
          let [, Ck] = ek;
          return kk >= Ck
        }))) && void 0 !== ek ? ek : uk[0])[0]
      }(kk)]
    }
    const Jk = "trophy"
  },
  42773: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      i: () => ik,
      m: () => uk,
      n: () => Vk,
      r: () => Kk
    });
    var Xk = Ck(145),
      Sk = Ck(4974),
      Tk = Ck(4981),
      wk = Ck(4971);
    const ik = 3,
      Gk = 64,
      Vk = 20,
      Yk = 64,
      dk = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function uk() {
      return {
        unlocks: (0, Xk.j)(),
        claims: (0, Xk.j)(),
        counters: (0, Xk.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Xk.j)(),
        companions: (0, Xk.j)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, Xk.j)(),
        schema: dk,
        unknownFields: (0, Xk.j)()
      }
    }

    function Kk(kk) {
      const ek = new Set(kk.filter((kk => {
          var ek;
          return "string" === typeof kk && (null === (ek = (0, Sk.m)(kk)) || void 0 === ek ? void 0 : ek.scope) === Tk.ib
        }))),
        Ck = wk.g.filter((kk => ek.has(kk)));
      return [...new Set([...Ck, ...ek])].slice(0, Yk)
    }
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