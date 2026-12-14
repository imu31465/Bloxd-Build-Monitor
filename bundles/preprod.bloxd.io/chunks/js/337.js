export const id = 337;
export const ids = [337];
export const modules = {
  43348: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp,
      d: () => Ip,
      h: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(1521),
      zp = gp(1954),
      Op = gp(43339),
      Dp = gp(41077),
      ap = gp(1620);

    function Bp(pp) {
      const [op, gp] = (0, Zp.useState)(null), [Tp, zp] = (0, Zp.useState)(null);
      return {
        claiming: op === pp,
        failed: Tp === pp,
        send: op => {
          gp(pp), zp(null), op().catch((op => {
            console.warn("Couldn't claim achievements", op), zp(pp)
          })).finally((() => {
            gp((op => op === pp ? null : op))
          }))
        }
      }
    }

    function Ip(pp) {
      let {
        badge: op,
        claims: gp,
        className: Zp,
        failedClassName: Ip
      } = pp;
      const {
        t: lp,
        selectedLanguage: bp
      } = (0, Tp.D)(), jp = Bp(op.key), qp = (0, Op.i)(op);
      return qp ? qp.here ? (0, ap.jsxs)(ap.Fragment, {
        children: [(0, ap.jsx)(zp.m, {
          className: Zp,
          disabled: jp.claiming,
          onClick: () => {
            jp.send((() => gp.claim(qp.keys)))
          },
          children: [lp("achievements:claim"), ...(0, Dp.F)(lp, bp.code, qp.xp, qp.rewards)].join(" \xb7 ")
        }), jp.failed && (0, ap.jsx)("span", {
          className: Ip,
          children: lp("achievements:claimFailed")
        })]
      }) : (0, ap.jsx)(zp.m, {
        className: Zp,
        disabled: !0,
        children: lp("achievements:claimIn", {
          game: (0, Dp.v)(lp, op.face.scope)
        })
      }) : null
    }

    function lp(pp) {
      let {
        snapshot: op,
        claims: gp,
        className: Zp,
        failedClassName: Op
      } = pp;
      const {
        t: Dp,
        selectedLanguage: Ip
      } = (0, Tp.D)(), lp = Bp("all"), bp = op.claimable.length;
      return 0 === bp ? null : (0, ap.jsxs)(ap.Fragment, {
        children: [(0, ap.jsx)(zp.m, {
          className: Zp,
          disabled: lp.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(bp)
          },
          onClick: () => {
            lp.send(gp.claimAll)
          },
          children: Dp("achievements:claimAll", {
            count: bp.toLocaleString(Ip.code)
          })
        }), lp.failed && (0, ap.jsx)("span", {
          className: Op,
          children: Dp("achievements:claimFailed")
        })]
      })
    }
  },
  43401: (pp, op, gp) => {
    gp.d(op, {
      b: () => Cp,
      d: () => jp
    });
    gp(43406);
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1521),
      Dp = gp(1607),
      ap = gp(41056),
      Bp = gp(43388),
      Ip = gp(41077),
      lp = gp(43411),
      bp = gp(1620);

    function jp() {
      const {
        t: pp
      } = (0, Op.D)();
      return (0, bp.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: pp("achievements:unverifiedHint"),
        children: pp("achievements:unverified")
      })
    }

    function qp(pp) {
      let {
        snapshot: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, Op.D)(), Tp = Zp.code, Dp = (0, lp.d)(op);
      return (0, bp.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, bp.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Dp.length ? gp("achievements:creatorGamesEmpty") : gp("achievements:creatorGamesNotice")
        }), Dp.map((pp => (0, bp.jsxs)("section", {
          className: zp()("AchievementCreatorGame", {
            Current: pp.current
          }),
          children: [(0, bp.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, bp.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: pp.name
            }), (0, bp.jsx)(jp, {}), (0, bp.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === pp.total ? gp("achievements:creatorUnlockedCount", {
                count: pp.unlocked.toLocaleString(Tp)
              }) : gp("achievements:unlockedCount", {
                unlocked: pp.unlocked.toLocaleString(Tp),
                total: pp.total.toLocaleString(Tp)
              })
            })]
          }), pp.achievements.map((pp => (0, bp.jsx)(ip, {
            view: pp
          }, pp.key)))]
        }, pp.scope)))]
      })
    }
    const Cp = (0, Zp.memo)((function(pp) {
      let {
        snapshot: op
      } = pp;
      const {
        t: gp
      } = (0, Op.D)();
      return 0 === (0, lp.d)(op).length ? null : (0, bp.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, bp.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: gp("achievements:creatorGames")
        }), (0, bp.jsx)(qp, {
          snapshot: op
        })]
      })
    }));

    function ip(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, Op.D)(), Tp = null === op.unlockedAt;
      return (0, bp.jsxs)(Dp.b, {
        level: 2,
        surface: Tp ? "panel" : "card",
        className: zp()("AchievementRow", {
          Locked: Tp
        }),
        children: [(0, bp.jsx)(ap.b, {
          className: "AchievementRowIcon",
          scope: op.scope,
          id: op.id,
          locked: Tp
        }), (0, bp.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, bp.jsx)("span", {
            className: "AchievementRowTitle",
            children: op.title
          }), (0, bp.jsx)("span", {
            className: "AchievementRowDescription",
            children: op.description
          }), (0, bp.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [op.progress && (0, bp.jsx)(Bp.c, {
              value: op.progress.value,
              target: op.progress.target
            }), null !== op.unlockedAt && (0, bp.jsx)("span", {
              children: gp("achievements:unlockedOn", {
                date: (0, Ip.d)(Zp.code, op.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  43363: (pp, op, gp) => {
    gp.d(op, {
      d: () => rp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(756),
      Dp = gp(1521),
      ap = gp(1875),
      Bp = gp(133);
    const Ip = 5;

    function lp(pp, op) {
      return null !== op && pp.achName.toLowerCase() === op.toLowerCase()
    }
    var bp = gp(5373),
      jp = gp(4786),
      qp = gp(1437),
      Cp = gp(2167),
      ip = gp(43372),
      Up = gp(1620);

    function rp(pp) {
      let {
        friends: op,
        achievementKey: gp,
        companion: Zp
      } = pp;
      const {
        t: Op,
        selectedLanguage: bp
      } = (0, Dp.D)(), {
        userContext: jp
      } = (0, qp.d)(), [rp, vp] = (0, zp.useState)(null), [Sp, Rp] = (0, zp.useState)(null), Fp = (0, zp.useRef)(!0);
      (0, zp.useEffect)((() => (Fp.current = !0, () => {
        Fp.current = !1
      })), []);
      const Ap = function(pp, op, gp) {
        const Zp = (0, Bp.b)(pp.achHeld, op);
        if (!Zp) return null;
        const Tp = Zp.achNamed.map((op => pp.achFriends[op]));
        null !== Zp.achWith && (Tp.push(pp.achFriends[Zp.achWith]), Tp.sort(((pp, op) => pp.achName.localeCompare(op.achName))));
        const zp = pp => lp(pp, gp),
          Op = Tp.some(zp),
          Dp = Op ? Zp.achCount - 1 : Zp.achCount;
        return 0 === Dp ? null : {
          count: Dp,
          named: Tp.filter((pp => !zp(pp))).slice(0, Ip),
          others: Op
        }
      }(op, gp, Zp);
      if (!Ap) return null;
      const yp = (null === rp || void 0 === rp ? void 0 : rp.key) === gp ? function(pp, op) {
          return pp.filter((pp => !lp(pp, op)))
        }(rp.friends, Zp) : null,
        sp = yp && yp.length > 0 ? yp : null,
        Jp = null !== sp && void 0 !== sp ? sp : Ap.named,
        Lp = sp ? 0 : Ap.count - Ap.named.length,
        kp = sp ? sp.length : Ap.count;
      return (0, Up.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, Up.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, Up.jsx)(ap.e, {
            name: "user-group"
          }), dp(Op, kp.toLocaleString(bp.code), 1 === kp, Ap.others)]
        }), Jp.length > 0 && (0, Up.jsxs)("span", {
          className: Tp()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== sp
          }),
          children: [Jp.map((pp => (0, Up.jsx)(Vp, {
            friend: pp
          }, pp.achName))), Lp > 0 && (0, Up.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Sp === gp,
            onClick: () => {
              if (Sp === gp) return;
              const pp = gp;
              Rp(pp), (0, ip.c)(jp, pp).then((op => {
                Fp.current && op && op.length > 0 && vp({
                  key: pp,
                  friends: op
                })
              })).catch((pp => {
                console.error("Failed to load an achievement's friends", pp), Fp.current && Cp.i.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Fp.current && Rp((op => op === pp ? null : op))
              }))
            },
            children: Op("achievements:friendsMore", {
              count: Lp.toLocaleString(bp.code)
            })
          })]
        })]
      })
    }

    function dp(pp, op, gp, Zp) {
      return Zp ? gp ? pp("achievements:otherFriendsHaveOne") : pp("achievements:otherFriendsHaveMany", {
        count: op
      }) : gp ? pp("achievements:friendsHaveOne") : pp("achievements:friendsHaveMany", {
        count: op
      })
    }

    function Vp(pp) {
      let {
        friend: op
      } = pp;
      const gp = (0, zp.useRef)(null);
      return (0, zp.useEffect)((() => () => {
        jp.e.release(gp)
      }), []), (0, Up.jsx)("button", {
        ref: gp,
        type: "button",
        className: "AchievementFriendName",
        [jp.h]: !0,
        onClick: () => {
          const pp = (0, bp.d)(op.achName);
          jp.e.toggle(gp, {
            playerSocialPreview: null !== pp && void 0 !== pp ? pp : vp(op),
            isFriend: !0,
            showLocation: void 0 !== pp,
            anchor: gp.current
          })
        },
        children: op.achName
      })
    }

    function vp(pp) {
      return {
        isError: !1,
        name: pp.achName,
        urlId: pp.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: Op.c,
        location: {
          status: "offline"
        }
      }
    }
  },
  43423: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(41099),
      Op = gp(1521),
      Dp = gp(1875),
      ap = gp(41077),
      Bp = gp(1620);

    function Ip(pp) {
      let {
        level: op,
        totalXp: gp,
        wide: Zp = !1
      } = pp;
      const {
        t: Ip,
        selectedLanguage: lp
      } = (0, Op.D)();
      if (!zp.c) return null;
      const bp = lp.code,
        jp = (0, ap.P)(Ip, bp, op);
      let qp;
      return Zp ? qp = jp : void 0 !== gp && (qp = Ip("achievements:xp", {
        xp: gp.toLocaleString(bp)
      })), (0, Bp.jsxs)("div", {
        className: Tp()("AchievementLevelChip", {
          Wide: Zp
        }),
        title: jp,
        children: [(0, Bp.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, zp.f)(op.level)
          },
          children: [(0, Bp.jsx)(Dp.e, {
            name: "trophy"
          }), Ip("achievements:accountLevel", {
            level: op.level.toLocaleString(bp)
          })]
        }), (Zp || void 0 !== qp) && (0, Bp.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [Zp && (0, Bp.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, Bp.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * op.xpIntoLevel / op.xpForNextLevel + "%"
              }
            })
          }), void 0 !== qp && (0, Bp.jsx)("span", {
            className: "AchievementLevelChipText",
            children: qp
          })]
        })]
      })
    }
  },
  43435: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap
    });
    const Zp = 64;
    var Tp = gp(2011),
      zp = gp(1446),
      Op = gp(5181),
      Dp = gp(41085);
    async function ap(pp) {
      const op = await zp.userContextManager.getCurrentUserContext(),
        gp = [];
      try {
        for (let zp = 0; zp < pp.length; zp += Zp) {
          const Dp = {
              achKeys: pp.slice(zp, zp + Zp)
            },
            ap = await Tp.d.makeSocialApiRequest("/social/claim-achievements", op, Dp, {
              retries: 0
            });
          if (gp.push(...ap.achClaimed), ap.achPass) {
            const {
              achPassSeasonId: pp,
              achPassXp: gp,
              achPassGainedXp: Zp
            } = ap.achPass;
            Op.b.noteClaimedXp(op, pp, gp, Zp)
          }
        }
      } finally {
        (0, Dp.e)()
      }
      return gp
    }
  },
  43381: (pp, op, gp) => {
    gp.d(op, {
      c: () => lp,
      f: () => Ip
    });
    var Zp = gp(64),
      Tp = gp(2011),
      zp = gp(1446),
      Op = gp(41085);
    let Dp = 0;
    const ap = new Set;

    function Bp(pp) {
      Dp = pp;
      for (const op of ap) op()
    }

    function Ip() {
      const [pp, op] = (0, Zp.useState)(Dp > 0);
      return (0, Zp.useEffect)((() => {
        const pp = () => {
          op(Dp > 0)
        };
        return pp(), ap.add(pp), () => {
          ap.delete(pp)
        }
      }), []), pp
    }
    async function lp(pp) {
      Bp(Dp + 1);
      try {
        const op = {
            achKeys: [...pp]
          },
          gp = await Tp.d.makeSocialApiRequest("/social/set-achievement-showcase", await zp.userContextManager.getCurrentUserContext(), op, {
            retries: 0
          });
        return (0, Op.e)(), gp.achShowcase
      } finally {
        Bp(Dp - 1)
      }
    }
  },
  43411: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => zp
    });
    var Zp = gp(4400);

    function Tp(pp, op) {
      let gp = 0;
      for (const zp in pp.unlocks) {
        var Tp;
        (null === (Tp = (0, Zp.o)(zp)) || void 0 === Tp ? void 0 : Tp.scope) === op && gp++
      }
      return gp
    }

    function zp(pp) {
      const {
        creatorSet: op
      } = pp, gp = [];
      if (op) {
        const {
          scope: zp,
          name: Op
        } = op.game, Dp = op.achievements.map((op => {
          const gp = (0, Zp.h)(zp, op.id),
            Tp = Object.hasOwn(pp.unlocks, gp) ? pp.unlocks[gp] : null,
            Op = Object.hasOwn(pp.counters, gp) ? pp.counters[gp] : 0;
          return {
            key: gp,
            scope: zp,
            id: op.id,
            title: op.title,
            description: op.description,
            unlockedAt: Tp,
            progress: null === Tp && void 0 !== op.target ? {
              value: Math.min(Op, op.target),
              target: op.target
            } : null
          }
        }));
        gp.push({
          scope: zp,
          name: Op,
          current: !0,
          unlocked: Tp(pp, zp),
          total: Dp.length,
          achievements: [...Dp.filter((pp => null !== pp.unlockedAt)), ...Dp.filter((pp => null === pp.unlockedAt))]
        })
      }
      for (const Zp of pp.creatorGames) Zp.scope !== (null === op || void 0 === op ? void 0 : op.game.scope) && gp.push({
        scope: Zp.scope,
        name: Zp.name,
        current: !1,
        unlocked: Tp(pp, Zp.scope),
        total: null,
        achievements: []
      });
      return gp
    }

    function Op(pp, op) {
      const gp = (0, Zp.o)(op);
      if (!gp || !(0, Zp.k)(gp.scope)) return null;
      const [Tp] = zp(pp), Op = null !== Tp && void 0 !== Tp && Tp.current && Tp.scope === gp.scope ? Tp.achievements.find((pp => pp.key === op)) : void 0;
      return Op ? {
        ...Op,
        gameName: Tp.name
      } : null
    }
  },
  43372: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip,
      d: () => ap
    });
    var Zp = gp(64),
      Tp = gp(2011),
      zp = gp(1437);
    const Op = 6e4;
    let Dp = null;

    function ap() {
      const {
        userContext: pp,
        isUserContextUpdating: op
      } = (0, zp.d)(), [gp, ap] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        if (op) return;
        let gp = !0;
        return ap(null),
          function(pp, op) {
            var gp;
            if ((null === (gp = Dp) || void 0 === gp ? void 0 : gp.userContext) === pp && op - Dp.requestedAtMs < Op) return Dp.response;
            const Zp = Tp.d.makeSocialApiRequest("/social/get-friends-achievements", pp, {}),
              zp = {
                userContext: pp,
                response: Zp,
                requestedAtMs: op
              };
            return Dp = zp, Zp.catch((() => {
              Dp === zp && (Dp = null)
            })), Zp
          }(pp, Date.now()).then((pp => {
            gp && null !== pp.achHeld && ap(pp)
          })).catch((pp => {
            console.error("Failed to load friends' achievements", pp)
          })), () => {
            gp = !1
          }
      }), [op, pp]), gp
    }
    let Bp = null;

    function Ip(pp, op) {
      if (Bp) return Bp(op);
      const gp = {
        achKey: op
      };
      return Tp.d.makeSocialApiRequest("/social/get-achievement-friends", pp, gp).then((pp => pp.achFriends))
    }
  },
  43430: (pp, op, gp) => {
    gp.d(op, {
      c: () => Bp,
      f: () => Ip,
      g: () => lp
    });
    var Zp = gp(64),
      Tp = gp(41060),
      zp = gp(43301),
      Op = gp(43435),
      Dp = gp(43381),
      ap = gp(43343);
    const Bp = {
        saveShowcase: Dp.c,
        claim: Op.c
      },
      Ip = {
        achAll: !0
      };

    function lp(pp, op) {
      const [gp, Op] = (0, Zp.useState)(null), Dp = (0, Zp.useRef)(pp);
      (0, Zp.useEffect)((() => {
        Dp.current = pp
      }), [pp]);
      const Bp = (0, Zp.useMemo)((() => {
        var op;
        if (null === pp || void 0 === pp || !pp.achView || !pp.achAll) return null;
        const Zp = (null === gp || void 0 === gp ? void 0 : gp.over) === pp ? gp : null,
          Op = null === (op = pp.achOwnClaimable) || void 0 === op ? void 0 : op.filter((pp => !(null !== Zp && void 0 !== Zp && Zp.claimed.includes(pp))));
        let Dp;
        if (Op && pp.achOwnAll) Dp = function(pp, op, gp) {
          var Zp;
          const Tp = {
            ...op.achClaims
          };
          for (const zp of Object.keys(op.achUnlocks)) Object.hasOwn(Tp, zp) || gp.includes(zp) || (Tp[zp] = 0);
          return (0, zp.c)({
            hasRecord: (null !== (Zp = pp.achView.achXp) && void 0 !== Zp ? Zp : 0) > 0 || Object.keys(op.achUnlocks).length > 0,
            releasedScopes: pp.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: op.achUnlocks,
            claims: Tp,
            counters: op.achCounters,
            showcase: pp.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(pp, pp.achOwnAll, Op);
        else {
          const op = (0, ap.e)(pp.achView, pp.achAll, pp.achReleasedScopes);
          Dp = Op ? function(pp, op) {
            const gp = {
              ...pp.claims
            };
            for (const Tp of op) delete gp[Tp];
            const Zp = op.filter((pp => Tp.f.isClaimableIn(pp, [])));
            return {
              ...pp,
              hasRecord: pp.xp > 0 || Object.keys(pp.unlocks).length > 0,
              claims: gp,
              unclaimed: op,
              claimable: Zp
            }
          }(op, Op) : op
        }
        return null !== Zp && void 0 !== Zp && Zp.showcase ? {
          ...Dp,
          showcase: Zp.showcase
        } : Dp
      }), [pp, gp]);
      if (!op) return {
        snapshot: Bp,
        saveShowcase: null,
        claims: null
      };
      const Ip = pp => {
          const op = Dp.current;
          op && Op((gp => pp((null === gp || void 0 === gp ? void 0 : gp.over) === op ? gp : {
            over: op,
            showcase: null,
            claimed: []
          })))
        },
        lp = async pp => {
          if (pp.length > 0) {
            const gp = await op.claim(pp);
            Ip((pp => ({
              ...pp,
              claimed: [...pp.claimed, ...gp]
            })))
          }
        };
      return {
        snapshot: Bp,
        saveShowcase: async pp => {
          const gp = await op.saveShowcase(pp);
          Ip((pp => ({
            ...pp,
            showcase: gp
          })))
        },
        claims: {
          claim: lp,
          claimAll: () => {
            var pp;
            return lp(null !== (pp = null === Bp || void 0 === Bp ? void 0 : Bp.claimable) && void 0 !== pp ? pp : [])
          }
        }
      }
    }
  },
  43420: (pp, op, gp) => {
    gp.d(op, {
      e: () => sp
    });
    var Zp = gp(64),
      Tp = gp(41080),
      zp = gp(43339);

    function Op(pp, op, gp) {
      const Zp = [...pp];
      return gp < Zp.length ? [Zp[op], Zp[gp]] = [Zp[gp], Zp[op]] : Zp.push(...Zp.splice(op, 1)), Zp
    }

    function Dp(pp, op, gp) {
      let Zp;
      if ("shelf" === op.from) {
        if (null === op.badge.face.unlockedAt || "off" === gp) return null;
        Zp = function(pp, op, gp) {
          const Zp = pp.findIndex((pp => (0, zp.b)(op, pp))),
            Tp = [...pp];
          return -1 !== Zp ? (Tp[Zp] = op.face.key, Op(Tp, Zp, gp)) : (gp < Tp.length ? Tp[gp] = op.face.key : Tp.push(op.face.key), Tp)
        }(pp, op.badge, gp)
      } else {
        if (op.index < 0 || op.index >= pp.length) return null;
        const {
          index: Tp
        } = op;
        Zp = "off" === gp ? pp.filter(((pp, op) => op !== Tp)) : Op(pp, Tp, gp)
      }
      return Zp.length === pp.length && Zp.every(((op, gp) => op === pp[gp])) || Zp.length > Tp.h ? null : Zp
    }
    const ap = 400,
      Bp = 8,
      Ip = 24,
      lp = 48,
      bp = .84,
      jp = 50,
      qp = "data-achievement-drop",
      Cp = {
        phase: "idle"
      },
      ip = {
        type: "none"
      };

    function Up(pp, op) {
      return {
        state: pp,
        effect: op
      }
    }

    function rp(pp) {
      return Up(Cp, "dragging" === pp.phase ? {
        type: "cancel"
      } : "pending" === pp.phase ? {
        type: "release"
      } : ip)
    }

    function dp(pp, op, gp) {
      return Math.hypot(op - pp.startX, gp - pp.startY) > Bp
    }

    function Vp(pp) {
      return String(pp)
    }
    var vp = gp(11882);
    const Sp = 600,
      Rp = 150;

    function Fp(pp, op) {
      var gp, Zp, Tp;
      return "off" === (Tp = null === (gp = document.elementFromPoint(pp, op)) || void 0 === gp || null === (Zp = gp.closest(`[${qp}]`)) || void 0 === Zp ? void 0 : Zp.getAttribute(qp)) || "row" === Tp ? Tp : null !== Tp && void 0 !== Tp && /^\d+$/.test(Tp) ? Number(Tp) : null
    }

    function Ap(pp) {
      const op = new AbortController;
      window.addEventListener("click", (gp => {
        gp.target instanceof Node && pp.contains(gp.target) && (gp.preventDefault(), gp.stopPropagation()), op.abort()
      }), {
        capture: !0,
        signal: op.signal
      }), setTimeout((() => {
        op.abort()
      }), Sp)
    }

    function yp(pp, op, gp, Zp, Tp, zp, Op) {
      let Dp, Bp = Cp,
        qp = 0,
        Vp = 0,
        Sp = null,
        Rp = {
          x: pp.clientX,
          y: pp.clientY
        },
        yp = !1,
        sp = !1;
      const Jp = new AbortController,
        Lp = pp.target instanceof Node && pp.target !== op ? pp.target : null;
      null === Lp || void 0 === Lp || Lp.addEventListener("touchmove", Tp, {
        passive: !1,
        signal: Jp.signal
      });
      const kp = () => {
          if (null === Sp) return null;
          const pp = (op = Rp.x, gp = Rp.y, Zp = Sp.height, {
            x: op,
            y: gp - Ip - Zp / 2
          });
          var op, gp, Zp;
          Sp.moveTo(pp.x, pp.y);
          const Tp = Fp(pp.x, pp.y);
          return sp = "number" === typeof Tp || "row" === Tp, "row" === Tp ? null : Tp
        },
        Mp = (pp, op) => {
          Rp = {
            x: pp,
            y: op
          }, zp().over(gp, kp())
        },
        np = pp => {
          const op = pp - Vp;
          if (Vp = pp, qp = requestAnimationFrame(np), null === Zp || !yp || sp) return;
          const gp = Zp.getBoundingClientRect(),
            Tp = Zp.scrollTop;
          Zp.scrollTop += function(pp, op, gp, Zp) {
            const Tp = Math.min(lp, (gp - op) / 3);
            if (Tp <= 0) return 0;
            const zp = pp < op + Tp ? -(op + Tp - pp) : pp > gp - Tp ? pp - (gp - Tp) : 0;
            if (0 === zp) return 0;
            const Op = Math.ceil(bp * Math.min(Zp, jp) * Math.min(1, Math.abs(zp) / Tp));
            return Math.sign(zp) * Op
          }(Rp.y, gp.top, gp.bottom, op), Zp.scrollTop !== Tp && Mp(Rp.x, Rp.y)
        },
        Xp = pp => {
          var gp;
          clearTimeout(Dp), cancelAnimationFrame(qp), Jp.abort(), null === (gp = Sp) || void 0 === gp || gp.remove(), Sp = null, pp && Ap(op), Op()
        },
        mp = pp => {
          switch (pp.type) {
            case "none":
              return;
            case "wait":
              return void(Dp = setTimeout((() => {
                Wp({
                  type: "hold"
                })
              }), ap));
            case "release":
              return void Xp(!1);
            case "pickUp":
              return vp.c.play("badgePickedUp"), Sp = function(pp) {
                var op, gp;
                const Zp = null !== (op = pp.querySelector(".AchievementIcon")) && void 0 !== op ? op : pp,
                  Tp = document.createElement("div");
                Tp.className = "AchievementShowcaseTouchDragBadge", Tp.style.fontSize = getComputedStyle(pp).fontSize, Tp.append(Zp.cloneNode(!0)), (null !== (gp = pp.closest(".AchievementCabinetView")) && void 0 !== gp ? gp : document.body).append(Tp);
                const zp = Tp.getBoundingClientRect();
                return {
                  height: zp.height,
                  moveTo: (pp, op) => {
                    Tp.style.transform = `translate(${pp-zp.left-zp.width/2}px, ${op-zp.top-zp.height/2}px)`
                  },
                  remove: () => {
                    Tp.remove()
                  }
                }
              }(op), zp().pickUp(gp), Mp(pp.x, pp.y), void(qp = requestAnimationFrame((pp => {
                Vp = pp, np(pp)
              })));
            case "drag":
              return yp = pp.moved, void Mp(pp.x, pp.y);
            case "drop": {
              Rp = {
                x: pp.x,
                y: pp.y
              };
              const op = kp();
              return Xp(!0), void zp().drop(gp, op)
            }
            case "cancel":
              return Xp(!0), void zp().cancel();
            case "tap":
              return Xp(!1), zp().cancel(), op.click(), void Ap(op)
          }
        },
        Wp = pp => {
          const op = function(pp, op) {
            switch (op.type) {
              case "press": {
                if ("idle" !== pp.phase) return Up(pp, ip);
                const {
                  pointerId: gp,
                  x: Zp,
                  y: Tp
                } = op;
                return Up({
                  phase: "pending",
                  pointerId: gp,
                  startX: Zp,
                  startY: Tp,
                  x: Zp,
                  y: Tp
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === pp.phase || op.pointerId === pp.pointerId ? Up(pp, ip) : rp(pp);
              case "move": {
                if ("idle" === pp.phase || op.pointerId !== pp.pointerId) return Up(pp, ip);
                const {
                  x: gp,
                  y: Zp
                } = op;
                if ("pending" === pp.phase) return dp(pp, gp, Zp) ? rp(pp) : Up({
                  ...pp,
                  x: gp,
                  y: Zp
                }, ip);
                const Tp = pp.moved || dp(pp, gp, Zp);
                return Up({
                  ...pp,
                  moved: Tp
                }, {
                  type: "drag",
                  x: gp,
                  y: Zp,
                  moved: Tp
                })
              }
              case "hold":
                return "pending" !== pp.phase ? Up(pp, ip) : Up({
                  phase: "dragging",
                  pointerId: pp.pointerId,
                  startX: pp.startX,
                  startY: pp.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: pp.x,
                  y: pp.y
                });
              case "up":
                return "idle" === pp.phase || op.pointerId !== pp.pointerId ? Up(pp, ip) : "pending" === pp.phase ? Up(Cp, {
                  type: "release"
                }) : Up(Cp, pp.moved || dp(pp, op.x, op.y) ? {
                  type: "drop",
                  x: op.x,
                  y: op.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === pp.phase || void 0 !== op.pointerId && op.pointerId !== pp.pointerId ? Up(pp, ip) : rp(pp)
            }
          }(Bp, pp);
          Bp = op.state, mp(op.effect)
        },
        {
          signal: cp
        } = Jp;
      return window.addEventListener("pointerdown", (pp => {
        Wp({
          type: "pointerDown",
          pointerId: pp.pointerId
        })
      }), {
        capture: !0,
        signal: cp
      }), window.addEventListener("pointermove", (pp => {
        Wp({
          type: "move",
          pointerId: pp.pointerId,
          x: pp.clientX,
          y: pp.clientY
        })
      }), {
        signal: cp
      }), window.addEventListener("pointerup", (pp => {
        Wp({
          type: "up",
          pointerId: pp.pointerId,
          x: pp.clientX,
          y: pp.clientY
        })
      }), {
        signal: cp
      }), window.addEventListener("pointercancel", (pp => {
        Wp({
          type: "cancel",
          pointerId: pp.pointerId
        })
      }), {
        signal: cp
      }), window.addEventListener("contextmenu", (pp => {
        pp.preventDefault()
      }), {
        capture: !0,
        signal: cp
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Wp({
          type: "cancel"
        })
      }), {
        signal: cp
      }), window.addEventListener("blur", (() => {
        Wp({
          type: "cancel"
        })
      }), {
        signal: cp
      }), Wp({
        type: "press",
        pointerId: pp.pointerId,
        x: pp.clientX,
        y: pp.clientY
      }), {
        dispatch: Wp,
        dragging: () => "dragging" === Bp.phase
      }
    }

    function sp(pp, op, gp) {
      const [Tp, zp] = (0, Zp.useState)(null), [Op, ap] = (0, Zp.useState)(null), [Bp, Ip] = (0, Zp.useState)((() => window.matchMedia("(pointer: fine)").matches)), lp = (0, Zp.useRef)(void 0), bp = (0, Zp.useCallback)((() => {
        clearTimeout(lp.current), zp(null), ap(null)
      }), []), jp = function(pp, op) {
        const gp = (0, Zp.useRef)(op);
        gp.current = op;
        const Tp = (0, Zp.useRef)(null),
          zp = (0, Zp.useCallback)((() => {
            var pp;
            null === (pp = Tp.current) || void 0 === pp || pp.dispatch({
              type: "cancel"
            })
          }), []);
        (0, Zp.useEffect)((() => zp), [zp]);
        const Op = (0, Zp.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, Zp.useEffect)((() => {
          const op = pp.current;
          if (null === op) return;
          const gp = new AbortController,
            {
              signal: Zp
            } = gp;
          return op.addEventListener("scroll", (() => {
            Op.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: Zp
          }), op.addEventListener("pointercancel", (() => {
            Op.current.swiped = !0
          }), {
            signal: Zp
          }), window.addEventListener("pointerup", (() => {
            Op.current.swiped = !1
          }), {
            signal: Zp
          }), () => {
            gp.abort()
          }
        }), [pp]);
        const Dp = (0, Zp.useCallback)((pp => {
            var op;
            null !== (op = Tp.current) && void 0 !== op && op.dragging() && pp.cancelable && pp.preventDefault()
          }), []),
          ap = (0, Zp.useCallback)((pp => {
            null === pp || void 0 === pp || pp.addEventListener("touchmove", Dp, {
              passive: !1
            })
          }), [Dp]);
        return {
          press: (0, Zp.useCallback)(((op, Zp, zp) => {
            if (!op.isPrimary || null !== Tp.current) return;
            if (Op.current.swiped && performance.now() - Op.current.lastScrollAt < Rp) return;
            const ap = yp(op, Zp, zp, pp.current, Dp, (() => gp.current), (() => {
              Tp.current === ap && (Tp.current = null)
            }));
            Tp.current = ap
          }), [pp, Dp]),
          cancel: zp,
          scrollBlocker: ap
        }
      }(gp, {
        pickUp: zp,
        over: (op, gp) => {
          ap(null !== gp && null !== Dp(pp, op, gp) ? gp : null)
        },
        drop: (gp, Zp) => {
          const Tp = null === Zp ? null : Dp(pp, gp, Zp);
          bp(), null !== Tp && (null === op || void 0 === op || op(Tp))
        },
        cancel: bp
      }), Cp = pp.join("\n"), {
        cancel: ip
      } = jp;
      (0, Zp.useEffect)((() => {
        ip(), clearTimeout(lp.current), zp(null), ap(null)
      }), [Cp, ip]);
      const Up = op => null === Tp ? null : Dp(pp, Tp, op),
        rp = pp => ({
          [qp]: Vp(pp),
          onDragOver: op => {
            op.currentTarget.contains(op.target) && (op.stopPropagation(), null !== Up(pp) ? (op.preventDefault(), op.dataTransfer.dropEffect = "move", ap(pp)) : ap(null))
          },
          onDragLeave: op => {
            (function(pp) {
              const {
                relatedTarget: op,
                currentTarget: gp,
                clientX: Zp,
                clientY: Tp
              } = pp;
              if (op instanceof Node) return !gp.contains(op);
              const zp = gp.getBoundingClientRect();
              return Zp < zp.left || Zp >= zp.right || Tp < zp.top || Tp >= zp.bottom
            })(op) && ap((op => op === pp ? null : op))
          },
          onDrop: gp => {
            gp.preventDefault(), gp.stopPropagation();
            const Zp = Up(pp);
            bp(), null !== Zp && (null === op || void 0 === op || op(Zp))
          }
        }),
        {
          press: dp,
          scrollBlocker: vp
        } = jp,
        Sp = (0, Zp.useCallback)((pp => ({
          ref: vp,
          draggable: Bp,
          onPointerDown: op => {
            Ip("mouse" === op.pointerType), "mouse" !== op.pointerType && dp(op.nativeEvent, op.currentTarget, pp)
          },
          onDragStart: op => {
            ! function(pp) {
              pp.dataTransfer.effectAllowed = "move", pp.dataTransfer.setData("text/plain", "")
            }(op), clearTimeout(lp.current), lp.current = setTimeout((() => {
              zp(pp)
            }))
          },
          onDragEnd: bp
        })), [vp, Bp, dp, bp]),
        Fp = (0, Zp.useMemo)((() => {
          const pp = new WeakMap;
          return op => {
            let gp = pp.get(op);
            return void 0 === gp && (gp = Sp({
              from: "shelf",
              badge: op
            }), pp.set(op, gp)), gp
          }
        }), [Sp]);
      return {
        shelfBadge: pp => null !== op && null !== pp.face.unlockedAt ? Fp(pp) : void 0,
        slot: (pp, gp) => ({
          props: null === op ? {} : {
            ...gp ? Sp({
              from: "showcase",
              index: pp
            }) : {},
            ...rp(pp)
          },
          dragged: "showcase" === (null === Tp || void 0 === Tp ? void 0 : Tp.from) && Tp.index === pp,
          target: null !== Up(pp),
          over: Op === pp
        }),
        row: () => null === op ? {} : {
          [qp]: Vp("row"),
          onDragOver: pp => {
            pp.stopPropagation(), ap(null)
          },
          onDrop: pp => {
            pp.stopPropagation()
          }
        },
        off: () => null === op ? {} : rp("off")
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);