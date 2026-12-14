export const id = 162;
export const ids = [162];
export const modules = {
  9174: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      d: () => ap
    });
    var Zp = gp(4861),
      Tp = gp(4031),
      zp = gp(5030),
      Op = gp(1620);

    function Dp(pp) {
      let {
        item: op
      } = pp;
      if ("giftVoucher" === op.kind) {
        const pp = (0, Zp.e)(op.pack);
        return null === pp ? null : (0, Op.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: pp,
          alt: "",
          draggable: !1
        })
      }
      const gp = function(pp) {
        switch (pp.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: pp.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: pp.currency, amount: pp.amount
            };
          default:
            return null
        }
      }(op);
      return null === gp ? null : (0, Op.jsx)(zp.c, {
        reward: gp
      })
    }

    function ap(pp, op) {
      switch (pp.kind) {
        case "giftVoucher":
          return {
            title: (0, Tp.k)(pp.pack), detail: op("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: op("metaInventory:xpBoostTitle", {
              multiplier: pp.multiplier
            }), detail: op("metaInventory:xpBoostDetail", {
              minutes: pp.minutes
            })
          };
        case "gameGold":
          return {
            title: op(`metaInventory:goldTitle_${pp.currency}`, {
              amount: pp.amount
            }), detail: op(`metaInventory:goldArrives_${pp.currency}`)
          }
      }
    }
  },
  9190: (pp, op, gp) => {
    function Zp(pp) {
      switch (pp.kind) {
        case "giftVoucher":
          return `voucher:${pp.pack}`;
        case "xpBoost":
          return `boost:${pp.multiplier}:${pp.minutes}`;
        case "gameGold":
          return `gold:${pp.currency}:${pp.amount}`
      }
    }

    function Tp(pp) {
      const op = new Map;
      for (const Tp of pp) {
        var gp;
        const pp = Zp(Tp);
        op.set(pp, [...null !== (gp = op.get(pp)) && void 0 !== gp ? gp : [], Tp])
      }
      return [...op.entries()].map((pp => {
        let [op, gp] = pp;
        return {
          key: op,
          items: [...gp].sort(((pp, op) => {
            var gp, Zp;
            return (null !== (gp = pp.expiresAt) && void 0 !== gp ? gp : 1 / 0) - (null !== (Zp = op.expiresAt) && void 0 !== Zp ? Zp : 1 / 0) || pp.createdAt - op.createdAt
          }))
        }
      }))
    }
    gp.d(op, {
      c: () => Tp
    })
  },
  41107: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Go
    });
    var Zp = gp(64),
      Tp = gp(2030),
      zp = gp(441),
      Op = gp(804),
      Dp = gp(2126),
      ap = gp(1597),
      Bp = gp(2056),
      Ip = gp(2011),
      lp = gp(5352);
    const bp = {
      retries: 2,
      minTimeout: 2e3
    };
    var jp = gp(1432),
      qp = gp(2123),
      Cp = gp(1437),
      ip = gp(2552),
      Up = gp(1521),
      rp = gp(421),
      dp = gp(4415),
      Vp = gp(6261),
      vp = gp(1962),
      Sp = gp(1954),
      Rp = gp(2023),
      Fp = gp(4764),
      Ap = gp(4796),
      yp = gp(9170),
      sp = gp(4036),
      Jp = gp(1396),
      Lp = gp.n(Jp),
      kp = gp(1875),
      Mp = gp(1607),
      np = gp(1620);

    function Xp(pp) {
      let {
        icon: op,
        label: gp,
        value: Zp,
        tone: Tp
      } = pp;
      return (0, np.jsxs)(Mp.b, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${Tp}`,
        children: [(0, np.jsx)(kp.e, {
          name: op,
          className: "PlayerProfileStatIcon"
        }), (0, np.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, np.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: gp
          }), (0, np.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Zp
          })]
        })]
      })
    }
    var mp = gp(37959),
      Wp = gp(6605);
    var cp = gp(5319),
      Gp = gp(1847),
      wp = gp(6675),
      Pp = gp(6682),
      Hp = gp(6671);

    function Yp(pp, op, gp) {
      const Zp = [];
      for (let Tp = gp - (0, Wp.s)(gp); Tp + Wp.c > op; Tp -= Wp.c) {
        const zp = [];
        for (let Zp = Tp; Zp < Tp + Wp.c; Zp++) zp.push(Zp < op || Zp > gp ? null : {
          day: Zp,
          played: pp.has(Zp)
        });
        Zp.push({
          start: Tp,
          days: zp
        })
      }
      return Zp
    }
    const xp = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Qp(pp) {
      return pp instanceof HTMLElement && void 0 !== pp.dataset.day ? {
        element: pp,
        day: Number(pp.dataset.day)
      } : null
    }
    const Ep = (0, Zp.memo)((function(pp) {
        var op, gp, Tp, Op;
        let {
          playDays: Dp,
          hidden: ap,
          extraPlayedDay: Bp,
          visibility: Ip,
          onVisibilityChange: lp,
          userContext: bp,
          ownStreak: jp,
          streakSaveWaitMs: qp,
          lastInGameDays: Cp,
          onStreakSaved: ip
        } = pp;
        const {
          t: rp,
          selectedLanguage: dp
        } = (0, Up.D)(), [Vp, vp] = (0, Zp.useState)("last12Months"), [Sp, Rp] = (0, Zp.useState)(null), [Fp, Ap] = (0, Zp.useState)(null), {
          played: yp,
          lastDay: sp
        } = (0, Zp.useMemo)((() => {
          const pp = new Set((0, Wp.p)(Dp));
          return null !== Bp && pp.add(Bp), {
            played: pp,
            lastDay: Math.max((0, Wp.o)(), ...pp)
          }
        }), [Dp, Bp]), Jp = (0, Zp.useMemo)((() => new Set(null === jp || void 0 === jp ? void 0 : jp.savedPlayDays)), [null === jp || void 0 === jp ? void 0 : jp.savedPlayDays]), kp = (0, Zp.useMemo)((() => new Set(null === jp || void 0 === jp ? void 0 : jp.frozenPlayDays)), [null === jp || void 0 === jp ? void 0 : jp.frozenPlayDays]), Xp = null !== (op = null === jp || void 0 === jp ? void 0 : jp.streakSavePrice) && void 0 !== op ? op : null, mp = null !== (gp = null === jp || void 0 === jp ? void 0 : jp.streakFreezePrice) && void 0 !== gp ? gp : null, Ep = null !== Xp, hp = (0, Zp.useMemo)((() => {
          if (!Ep) return null;
          const pp = function(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let Zp = op - 1; Zp >= op - gp; Zp--)
              if (!pp.has(Zp)) return pp.has(Zp - 1) ? Zp : null;
            return null
          }(new Set((0, Wp.p)(Dp)), sp);
          return null !== pp && null !== Cp && pp >= Cp.first && pp <= Cp.last ? null : pp
        }), [Ep, Dp, sp, Cp]), tp = null !== hp || null !== mp, [ep, fp] = (0, Zp.useState)(0), Kp = (0, Zp.useMemo)((() => {
          var pp;
          const op = null === Cp ? null : null !== (pp = Cp.endedAt) && void 0 !== pp ? pp : Date.now(),
            gp = Math.max(Date.now() + qp, null === op ? 0 : op + 3e5);
          return gp > Date.now() ? gp : null
        }), [qp, Cp, Dp, ep]);
        (0, Zp.useEffect)((() => {
          if (null === Kp || !tp) return;
          const pp = setTimeout((() => {
            ip().finally((() => {
              fp((pp => pp + 1))
            }))
          }), Kp - Date.now());
          return () => {
            clearTimeout(pp)
          }
        }), [Kp, tp, ip]);
        const Np = (0, Zp.useCallback)(((pp, op) => {
            Ap(null === pp ? null : {
              refusal: pp,
              day: op
            })
          }), []),
          [po, oo] = (0, Zp.useState)(null),
          go = null === Fp || null === hp || Fp.day !== hp && "dayChanged" !== Fp.refusal || "inGame" === Fp.refusal && null === Kp ? null : Fp.refusal,
          Zo = (0, Wp.u)(sp),
          {
            weeks: To,
            daysPlayed: zo,
            streak: Oo
          } = (0, Zp.useMemo)((() => {
            const {
              first: pp,
              last: op
            } = (0, Wp.k)(Vp, sp);
            let gp = 0;
            for (const Zp of yp) Zp >= pp && Zp <= op && !kp.has(Zp) && gp++;
            return {
              weeks: Yp(yp, pp, op),
              daysPlayed: gp,
              streak: (0, Wp.h)(yp, sp)
            }
          }), [yp, sp, Vp, kp]),
          Do = (0, Zp.useMemo)((() => {
            const pp = [{
              value: "last12Months",
              label: rp("homePage:profileDaysPlayedLast12Months")
            }];
            for (let op = Zo; op >= Wp.e; op--) pp.push({
              value: String(op),
              label: String(op)
            });
            return pp
          }), [Zo, rp]),
          ao = (0, Zp.useMemo)((() => new Intl.DateTimeFormat(dp.code, {
            month: "short",
            timeZone: "UTC"
          })), [dp.code]),
          Bo = (0, Zp.useMemo)((() => Wp.x.map((pp => ({
            value: pp,
            label: rp(xp[pp])
          })))), [rp]),
          Io = (0, Zp.useCallback)((pp => {
            if ("mouse" !== pp.pointerType) return;
            const op = Qp(pp.target),
              gp = pp.target === pp.currentTarget || pp.target instanceof HTMLElement && pp.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === op && gp || Rp(op)
          }), []),
          bo = (0, Zp.useCallback)((pp => {
            "mouse" === pp.pointerType && Rp(null)
          }), []),
          jo = (0, Zp.useCallback)((pp => {
            Rp(Qp(pp.target))
          }), []),
          qo = (0, Zp.useCallback)((() => {
            Rp(null)
          }), []);
        return (0, np.jsxs)(Mp.b, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [ap && (0, np.jsxs)(np.Fragment, {
            children: [(0, np.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: rp("homePage:profileDaysPlayed")
            }), (0, np.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: rp("homePage:profileDaysPlayedHidden")
            })]
          }), !ap && (0, np.jsxs)(np.Fragment, {
            children: [(0, np.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, np.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === zo ? rp("homePage:profileDaysPlayedCountOne") : rp("homePage:profileDaysPlayedCount", {
                  count: zo.toLocaleString(dp.code)
                })
              }), Oo > 0 && (0, np.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: rp("homePage:profileDaysPlayedStreak", {
                  count: Oo.toLocaleString(dp.code)
                })
              }), (null !== Xp || null !== mp) && (0, np.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== hp && null !== Xp && (0, np.jsx)(Pp.d, {
                  day: hp,
                  today: sp,
                  played: yp,
                  price: Xp,
                  disabled: null !== Kp,
                  userContext: bp,
                  onSaved: ip,
                  onError: Np
                }), null !== mp && (0, np.jsx)(Hp.e, {
                  held: null !== (Tp = null === jp || void 0 === jp ? void 0 : jp.streakFreezes) && void 0 !== Tp ? Tp : 0,
                  price: mp,
                  disabled: null !== Kp,
                  userContext: bp,
                  onBought: ip,
                  onError: oo
                })]
              }), (0, np.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, np.jsx)(cp.d, {
                  options: Do,
                  value: null !== (Op = Do.find((pp => pp.value === String(Vp)))) && void 0 !== Op ? Op : Do[0],
                  onChange: pp => {
                    Rp(null), vp("last12Months" === pp.value ? "last12Months" : Number(pp.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Ip && (0, np.jsx)(cp.d, {
                  options: Bo,
                  value: Ip,
                  label: rp("homePage:profileVisibility"),
                  onChange: pp => {
                    pp.value !== Ip && lp(pp.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, np.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: Io,
              onPointerLeave: bo,
              onClick: jo,
              children: To.map((pp => {
                let {
                  start: op,
                  days: gp
                } = pp;
                const Zp = function(pp) {
                  for (const op of pp)
                    if (null !== op && 1 === new Date(op.day * zp.l).getUTCDate()) return op.day;
                  return null
                }(gp);
                return (0, np.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, np.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === Zp ? null : ao.format(Zp * zp.l)
                  }), gp.map(((pp, op) => (0, np.jsx)("div", {
                    className: Lp()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === pp || void 0 === pp ? void 0 : pp.played,
                      PlayerProfilePlayGraphSaved: null !== pp && Jp.has(pp.day),
                      PlayerProfilePlayGraphFrozen: null !== pp && kp.has(pp.day),
                      PlayerProfilePlayGraphOutside: null === pp,
                      PlayerProfilePlayGraphShown: null !== pp && pp.day === (null === Sp || void 0 === Sp ? void 0 : Sp.day)
                    }),
                    "data-day": null === pp ? void 0 : pp.day
                  }, op)))]
                }, op)
              }))
            }), null !== Sp && (0, np.jsx)(Gp.g, {
              reference: Sp.element,
              placement: "top",
              className: "",
              onPressOutside: qo,
              children: kp.has(Sp.day) ? rp("streakSave:frozenDay", {
                day: (0, wp.b)(dp.code, Sp.day)
              }) : Jp.has(Sp.day) ? rp("streakSave:savedDay", {
                day: (0, wp.b)(dp.code, Sp.day)
              }) : (0, wp.b)(dp.code, Sp.day)
            }), null !== go && (0, np.jsx)(Pp.f, {
              refusal: go
            }), null === go && null !== po && (0, np.jsx)(Pp.f, {
              refusal: po
            }), null === go && null === po && tp && null !== Kp && (0, np.jsx)(Pp.g, {})]
          })]
        })
      })),
      hp = {
        teamRaceChampion: {
          nameKey: "homePage:profileTagTeamRaceChampion",
          descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
          grantedBy: "event",
          rarity: "legendary",
          maxHolders: 10
        },
        teamRaceTop10: {
          nameKey: "homePage:profileTagTeamRaceTop10",
          descriptionKey: "homePage:profileTagTeamRaceTop10Description",
          grantedBy: "event",
          rarity: "epic",
          maxHolders: 10
        },
        topGifter: {
          nameKey: "homePage:profileTagTopGifter",
          descriptionKey: "homePage:profileTagTopGifterDescription",
          grantedBy: "event",
          rarity: "legendary",
          maxHolders: 10
        },
        featuredCreator: {
          nameKey: "homePage:profileTagFeaturedCreator",
          descriptionKey: "homePage:profileTagFeaturedCreatorDescription",
          grantedBy: "staff",
          rarity: "rare"
        },
        valuableBugReport: {
          nameKey: "homePage:profileTagValuableBugReport",
          descriptionKey: "homePage:profileTagValuableBugReportDescription",
          grantedBy: "staff",
          rarity: "epic",
          onePerAccount: !0
        }
      },
      tp = (Object.keys(hp), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function ep(pp) {
      if ("string" !== typeof pp) return null;
      const op = pp.indexOf(":"),
        gp = pp.slice(0, op),
        Zp = pp.slice(op + 1);
      return op <= 0 || ! function(pp) {
        return "string" === typeof pp && Object.prototype.hasOwnProperty.call(hp, pp)
      }(gp) || ! function(pp) {
        return "string" === typeof pp && tp.test(pp)
      }(Zp) ? null : {
        family: gp,
        month: Zp
      }
    }

    function fp(pp) {
      return null !== ep(pp)
    }

    function Kp(pp) {
      return hp[ep(pp).family]
    }

    function Np(pp) {
      const [op, gp] = pp.split("-").map(Number);
      return Date.UTC(op, gp - 1, 1)
    }
    var po = gp(1840),
      oo = gp(4838);
    const go = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function Zo() {
      const {
        t: pp,
        selectedLanguage: op
      } = (0, Up.D)(), gp = (0, Zp.useMemo)((() => new Intl.DateTimeFormat(op.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [op.code]);
      return op => {
        const {
          month: Zp
        } = ep(op);
        return pp(Kp(op).nameKey, {
          month: gp.format(Np(Zp))
        })
      }
    }

    function To(pp) {
      var op;
      let {
        profileTags: gp
      } = pp;
      const {
        t: Zp
      } = (0, Up.D)(), Tp = Zo(), zp = null !== (op = null === gp || void 0 === gp ? void 0 : gp.tags.filter(fp)) && void 0 !== op ? op : [];
      return gp && 0 !== zp.length ? (0, np.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, np.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: Zp("homePage:profileTagsTitle")
        }), (0, np.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: zp.map((pp => {
            const op = Tp(pp);
            return (0, np.jsx)("button", {
              type: "button",
              className: Lp()("PlayerProfileTag", go[Kp(pp).rarity]),
              onClick: () => {
                var op;
                po.NotificationProvider.showCustomPopup({
                  body: (0, np.jsx)(Oo, {
                    tag: pp,
                    holders: gp.holders[pp],
                    detail: null === (op = gp.details) || void 0 === op ? void 0 : op[pp]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: op
            }, pp)
          }))
        })]
      }) : null
    }
    const zo = {
      sun: {
        team: "homePage:profileTagDetailTeamSun",
        won: "homePage:profileTagDetailTeamSunWon",
        lost: "homePage:profileTagDetailTeamSunLost"
      },
      moon: {
        team: "homePage:profileTagDetailTeamMoon",
        won: "homePage:profileTagDetailTeamMoonWon",
        lost: "homePage:profileTagDetailTeamMoonLost"
      }
    };

    function Oo(pp) {
      let {
        tag: op,
        holders: gp,
        detail: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Up.D)(), zp = Zo(), {
        rarity: Op,
        descriptionKey: Dp
      } = Kp(op), ap = function(pp) {
        const {
          t: op
        } = (0, Up.D)();
        if (!pp) return null;
        const gp = [];
        void 0 !== pp.place && gp.push(op("homePage:profileTagDetailPlace", {
          place: pp.place
        }));
        const Zp = void 0 !== pp.team ? zo[pp.team] : void 0;
        return Zp && (gp.push(op(Zp.team)), void 0 !== pp.teamWon && gp.push(op(pp.teamWon ? Zp.won : Zp.lost))), gp.length > 0 ? gp.join(" \xb7 ") : null
      }(Zp);
      let Bp = null;
      return 1 === gp ? Bp = Tp("homePage:profileTagOnlyHolder") : void 0 !== gp && (Bp = Tp("homePage:profileTagHolders", {
        count: gp
      })), (0, np.jsxs)("div", {
        className: Lp()("PlayerProfileTagDetail", go[Op]),
        children: [(0, np.jsx)(oo.c, {
          tier: Op,
          className: "PlayerProfileTagDetailRarity"
        }), (0, np.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: zp(op)
        }), (0, np.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: Tp(Dp)
        }), null !== ap && (0, np.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: ap
        }), null !== Bp && (0, np.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: Bp
        })]
      })
    }
    const Do = ["playDays", "timePlayed", "matchesPlayed"],
      ao = Wp.x;
    var Bo = gp(41109),
      Io = gp(4904),
      bo = gp(1655);
    const jo = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function qo(pp) {
      let {
        privacy: op,
        setVisibility: gp
      } = pp;
      const {
        t: Tp
      } = (0, Up.D)(), zp = (0, Bo.e)(op), Op = (0, Zp.useMemo)((() => ao.map((pp => ({
        value: pp,
        label: Tp(xp[pp])
      })))), [Tp]);
      return (0, np.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, np.jsx)(bo.b, {
          children: Tp("homePage:profilePrivacy")
        }), (0, np.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: Do.map((pp => {
            var op;
            return (0, np.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, np.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: Tp(jo[pp])
              }), (0, np.jsx)(Io.d, {
                options: Op,
                value: null !== (op = null === zp || void 0 === zp ? void 0 : zp[pp]) && void 0 !== op ? op : null,
                onChange: op => {
                  gp(pp, op)
                },
                ariaLabel: Tp(jo[pp])
              })]
            }, pp)
          }))
        })]
      })
    }

    function Co(pp) {
      let {
        privacy: op,
        setVisibility: gp
      } = pp;
      const {
        t: Tp
      } = (0, Up.D)(), zp = (0, Zp.useMemo)((() => new Bo.d), []);
      (0, Zp.useEffect)((() => {
        zp.set(op)
      }), [zp, op]);
      const Op = (0, Zp.useRef)(gp);
      Op.current = gp;
      const Dp = (0, Zp.useRef)(null);
      return (0, Zp.useEffect)((() => () => {
        var pp;
        null === (pp = Dp.current) || void 0 === pp || pp.tearDownNotification()
      }), []), (0, np.jsxs)(Mp.b, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var pp;
          null === (pp = Dp.current) || void 0 === pp || pp.tearDownNotification(), Dp.current = po.NotificationProvider.showCustomPopup({
            body: (0, np.jsx)(qo, {
              privacy: zp,
              setVisibility: (pp, op) => {
                Op.current(pp, op)
              }
            })
          })
        },
        children: [(0, np.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, np.jsx)(kp.e, {
            name: "lock"
          })
        }), (0, np.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, np.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: Tp("homePage:profilePrivacy")
          }), (0, np.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: Tp("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, np.jsx)(kp.e, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    gp(9166);
    var io = gp(6398),
      Uo = gp(9174),
      ro = gp(9190),
      Vo = gp(7213),
      vo = gp(5173);
    const So = 6;

    function Ro() {
      const {
        t: pp
      } = (0, Up.D)(), {
        userContext: op
      } = (0, Cp.d)(), gp = (0, vo.F)(op);
      if (null === gp || 0 === gp.items.length) return null;
      const Zp = (0, ro.c)(gp.items),
        Tp = function(pp) {
          return pp.items.filter((pp => pp.isNew)).length
        }(gp) > 0;
      return (0, np.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, np.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, np.jsx)(io.e, {}), pp("metaInventory:title")]
        }), (0, np.jsxs)(Rp.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Vo.b,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, np.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: Zp.slice(0, So).map((pp => (0, np.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, np.jsx)(Uo.c, {
                item: pp.items[0]
              }), pp.items.length > 1 && (0, np.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", pp.items.length]
              })]
            }, pp.key)))
          }), (0, np.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [Tp && (0, np.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: pp("metaInventory:new")
            }), pp("metaInventory:seeAll"), (0, np.jsx)(kp.e, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function Fo(pp, op, gp, Tp) {
      const [zp, Op] = (0, Zp.useState)(null), [Dp, ap] = (0, Zp.useState)(op);
      Dp !== op && (ap(op), Op(null));
      const Bp = (0, Zp.useRef)({}),
        lp = (0, Zp.useRef)(0),
        bp = (0, Zp.useRef)(null),
        jp = (0, Zp.useRef)({}),
        qp = (0, Zp.useRef)(!0);
      (0, Zp.useEffect)((() => (qp.current = !0, () => {
        qp.current = !1
      })), []);
      const Cp = (0, Zp.useCallback)(((pp, op, gp) => {
          Op((Zp => {
            const Tp = (null === Zp || void 0 === Zp ? void 0 : Zp.userContext) === pp ? Zp.bySection : {};
            return {
              userContext: pp,
              bySection: {
                ...Tp,
                [op]: gp
              }
            }
          }))
        }), []),
        ip = (0, Zp.useCallback)(((op, gp) => {
          var Zp;
          const zp = ++lp.current;
          Bp.current[op] = zp, Cp(pp, op, gp);
          const Op = () => Bp.current[op] === zp;
          jp.current[op] = (null !== (Zp = jp.current[op]) && void 0 !== Zp ? Zp : Promise.resolve()).then((() => Ip.d.setProfileVisibility(pp, op, gp))).then((() => {
            var Zp;
            const zp = (null === (Zp = bp.current) || void 0 === Zp ? void 0 : Zp.userContext) === pp ? bp.current.bySection : {};
            bp.current = {
              userContext: pp,
              bySection: {
                ...zp,
                [op]: gp
              }
            }, Op() && Tp()
          }), (gp => {
            if (console.error("Failed to set profile visibility", op, gp), Op()) {
              var Zp;
              if (qp.current) Cp(pp, op, (() => {
                var gp;
                return (null === (gp = bp.current) || void 0 === gp ? void 0 : gp.userContext) === pp ? bp.current.bySection[op] : void 0
              })()), po.NotificationProvider.showAlertPopup({
                title: null !== (Zp = null === gp || void 0 === gp ? void 0 : gp.errorMessageForUser) && void 0 !== Zp ? Zp : "general:error",
                confirmText: "general:ok"
              });
              Tp().then((gp => {
                gp && qp.current && Op() && Cp(pp, op, void 0)
              }))
            }
          }))
        }), [pp, Tp, Cp]);
      return {
        privacy: (0, Zp.useMemo)((() => {
          if (null === gp) return null;
          const op = {
              ...gp
            },
            Zp = (null === zp || void 0 === zp ? void 0 : zp.userContext) === pp ? zp.bySection : {};
          for (const [pp, gp] of Object.entries(Zp)) void 0 !== gp && (op[pp] = gp);
          return op
        }), [gp, zp, pp]),
        setVisibility: ip
      }
    }
    var Ao = gp(6600),
      yo = gp(1401),
      so = gp(2611),
      Jo = gp(4981),
      Lo = gp(2662),
      ko = gp(6336),
      Mo = gp(106),
      no = gp(6689),
      Xo = gp(1407);
    const mo = [yp],
      Wo = (0, dp.c)() ? (0, Zp.lazy)((() => Xo.c ? Promise.all([gp.e(303), gp.e(334), gp.e(302), gp.e(314), gp.e(337), gp.e(335), gp.e(186)]).then((() => gp(54522))) : Promise.all([gp.e(303), gp.e(334), gp.e(302), gp.e(314), gp.e(337), gp.e(345), gp.e(209)]).then((() => gp(54550))))) : null;

    function co(pp) {
      var op;
      let {
        profile: gp
      } = pp;
      const {
        t: Zp,
        selectedLanguage: Tp
      } = (0, Up.D)();
      let Op = Zp("homePage:profileUnknown");
      if (gp.lastOnline) {
        const pp = (0, Up.o)(Tp.code, "homePage:profileTimeAgo");
        Op = Zp("homePage:profileTimeAgo", {
          time: (0, zp.bb)(pp, gp.lastOnline, Date.now())
        })
      }
      let Dp = Zp("homePage:profileUnknown");
      gp.accountCreatedAt && (Dp = new Date(gp.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const ap = null !== (op = gp.matchesPlayed) && void 0 !== op ? op : 0;
      return (0, np.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== gp.timePlayedHidden && (0, np.jsx)(Xp, {
          tone: "indigo",
          icon: "hourglass",
          label: Zp("homePage:profileTimePlayed"),
          value: (0, Jo.c)(gp.totalPlayMinutes)
        }), (0, np.jsx)(Xp, {
          tone: "teal",
          icon: "wifi",
          label: Zp("homePage:profileLastOnline"),
          value: Op
        }), (0, np.jsx)(Xp, {
          tone: "pink",
          icon: "calendar",
          label: Zp("homePage:profileJoined"),
          value: Dp
        }), ap > 0 && (0, np.jsx)(Xp, {
          tone: "orange",
          icon: "swords",
          label: Zp("homePage:profileMatchesPlayed"),
          value: ap.toLocaleString()
        })]
      })
    }

    function Go() {
      var pp, op, gp, dp;
      const {
        t: yp
      } = (0, Up.D)(), Jp = (0, Rp.useNavigatePreserveSearch)(), Mp = (0, jp.i)(), {
        playerName: Xp,
        playerUrlName: Wp
      } = (0, Tp.x)(), cp = (0, Tp.r)(), Gp = (0, Op.f)(cp.pathname), wp = Gp && ("urlId" in Gp ? `urlId:${Gp.urlId}` : `name:${Gp.lowerCaseName}`), Pp = (0, Zp.useRef)(wp);
      Pp.current = wp;
      const {
        userContext: Yp,
        isUserContextUpdating: xp
      } = (0, Cp.d)(), Qp = (0, Zp.useRef)(null), hp = (0, Zp.useRef)(null), tp = (0, Zp.useRef)(null), ep = (0, Zp.useRef)(!1), fp = (0, Zp.useRef)(null), Kp = (0, Zp.useRef)((0, zp.ec)(mo)), [Np, po] = (0, Zp.useState)((() => {
        const pp = Gp && Ap.b.peek(Yp, Gp);
        return pp ? {
          status: "loaded",
          profile: pp,
          playerKey: wp
        } : {
          status: "loading"
        }
      })), [oo, go] = (0, Zp.useState)(0);
      (0, Zp.useEffect)(Fp.d, []), (0, Zp.useEffect)((() => {
        so.gameBridge.send("leaveGame", {
          reloadPath: null
        }), yo.b.close({
          gameState: "landingPage"
        })
      }), [cp.key]);
      const Zo = () => {
        const pp = (0, Rp.getPreviousLocation)();
        null === pp || pp.startsWith("/play") ? (0, Rp.navigateToHomePage)() : Jp(-1)
      };
      (0, no.e)(Zo), (0, Zp.useEffect)((() => {
        var pp;
        if (xp) return;
        if (!Gp) return void po({
          status: "notFound",
          playerKey: wp
        });
        const op = "urlId" in Gp && (null === (pp = hp.current) || void 0 === pp ? void 0 : pp.urlId) === Gp.urlId && tp.current === Yp;
        if (op && ep.current) return;
        const gp = op ? null : Ap.b.peek(Yp, Gp);
        let Zp = !1;
        const Tp = pp => "loaded" === pp.status && (pp.playerKey === wp || "urlId" in Gp && pp.profile.urlId === Gp.urlId);
        return gp ? (tp.current = Yp, ep.current = !1, po({
          status: "loaded",
          profile: gp,
          playerKey: wp
        }), Ap.b.invalidate(Gp)) : po((pp => Tp(pp) ? pp : {
          status: "loading"
        })), async function(pp, op) {
          if ("lowerCaseName" in op && op.lowerCaseName.length > ap.i) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Ip.d.getPlayerProfile(pp, op, bp)
            }
          } catch (gp) {
            return (0, lp.d)(gp) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", gp), {
              status: "failed"
            })
          }
        }(Yp, Gp).then((pp => {
          Zp || ("loaded" === pp.status && (tp.current = Yp, ep.current = !0), po((op => "failed" === pp.status && Tp(op) ? op : {
            ...pp,
            playerKey: wp
          })))
        })), () => {
          Zp = !0
        }
      }), [xp, wp, Yp, oo]);
      const zo = "loading" === Np.status || Np.playerKey === wp || "loaded" === Np.status && !!Gp && "urlId" in Gp && Np.profile.urlId === Gp.urlId ? Np : {
          status: "loading"
        },
        Oo = "loaded" === zo.status ? zo.profile : null,
        Do = "loading" === zo.status ? null : function(pp) {
          if ("loaded" === pp.status) {
            const {
              profile: op
            } = pp;
            return (0, Bp.U)({
              urlId: op.urlId,
              name: op.player.name,
              ranks: op.player.ranks,
              socialLinks: op.socialLinks
            })
          }
          return "notFound" === pp.status ? (0, Bp.db)() : null
        }(zo),
        ao = null !== Oo && void 0 !== Oo && Oo.urlId ? (0, Op.i)({
          urlId: Oo.urlId,
          name: Oo.player.name
        }) : null;
      (0, qp.f)(ao);
      const Bo = null !== Oo && void 0 !== Oo && Oo.player.cosmetics.profileEffect ? sp.d[Oo.player.cosmetics.profileEffect] : void 0,
        Io = null !== Oo && !xp && Yp.getPlayerName().toLowerCase() === Oo.player.name.toLowerCase(),
        bo = (0, Lo.c)(null === Oo || void 0 === Oo ? void 0 : Oo.player.name),
        jo = Io && Yp.playerHasRank("youtuber");
      hp.current = Oo;
      const qo = (0, Zp.useCallback)((() => {
          if (!Gp) return Promise.resolve(!1);
          Ap.b.invalidate(Gp);
          const pp = Ap.b.get(Yp, Gp).then((op => {
            const gp = fp.current;
            return gp && gp !== pp ? gp : Pp.current === wp && (ep.current = !0, po({
              status: "loaded",
              profile: op,
              playerKey: wp
            }), !0)
          })).catch((op => {
            console.error("Failed to refresh user profile", op);
            const gp = fp.current;
            return !(!gp || gp === pp) && gp
          }));
          return fp.current = pp, pp
        }), [wp, Yp]),
        io = (0, Zp.useMemo)((() => function(pp) {
          return null !== pp && void 0 !== pp && pp.privacy ? pp.privacy : void 0 === (null === pp || void 0 === pp ? void 0 : pp.playDaysVisibility) ? null : {
            playDays: pp.playDaysVisibility
          }
        }(Oo)), [Oo]),
        {
          privacy: Uo,
          setVisibility: ro
        } = Fo(Yp, null !== (pp = null === Oo || void 0 === Oo ? void 0 : Oo.player.name) && void 0 !== pp ? pp : null, io, qo),
        Vo = (0, Zp.useCallback)((pp => {
          ro("playDays", pp)
        }), [ro]);
      (0, Hp.k)(Io ? Oo : null, Yp, qo);
      const vo = (0, Zp.useCallback)((() => {
        var pp;
        const op = hp.current;
        return !(!op || null === (pp = Qp.current) || void 0 === pp || !pp.isReady()) && (Qp.current.setAllCosmetics(op.player.cosmetics), !0)
      }), []);
      return (0, Zp.useEffect)((() => {
        if (!Oo) return;
        let pp, op = !1;
        const gp = () => {
          op || vo() || (pp = setTimeout(gp, 100))
        };
        return gp(), () => {
          op = !0, clearTimeout(pp)
        }
      }), [Oo, vo]), (0, np.jsxs)("div", {
        className: Lp()("PlayerProfile", {
          PlayerProfilePortrait: Mp
        }),
        children: [Do && (0, np.jsx)(Dp.c, {
          meta: Do
        }), (0, np.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [Bo && (0, np.jsx)(Bo, {}), !Bo && (0, np.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${Kp.current})`
            }
          })]
        }), (0, np.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, np.jsx)(Sp.b, {
            onClick: Zo,
            children: yp("general:back")
          }), Oo && !xp && !Io && Mo.featureFlags.useSocialFeatures && (0, np.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, np.jsx)(ko.c, {
              playerName: Oo.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === zo.status && (0, np.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, np.jsx)(vp.d, {})
        }), ("notFound" === zo.status || "failed" === zo.status) && (0, np.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, np.jsx)(kp.e, {
            name: "face-dizzy"
          }), (0, np.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === zo.status ? yp("socialBar:playerNotFound", {
              playerName: null !== Wp && void 0 !== Wp ? Wp : Xp
            }) : yp("playerProfile:loadFailed")
          }), "failed" === zo.status && (0, np.jsx)(Sp.d, {
            onClick: () => {
              go((pp => pp + 1))
            },
            children: yp("general:tryAgain")
          })]
        }), Oo && (0, np.jsxs)("div", {
          className: Lp()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Wo
          }),
          children: [(0, np.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, np.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, np.jsx)(ip.d, {
                text: (0, rp.m)(Oo.player.ranks, Oo.player.name, Oo.player.nameColour),
                friendBadgeFor: bo ? Oo.player.name : void 0
              })
            }), (0, np.jsx)("div", {
              className: Lp()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (op = Oo.player.cosmetics.back) && void 0 !== op ? op : "back_none")
              }),
              children: (0, np.jsx)(Zp.Suspense, {
                fallback: (0, np.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, np.jsx)(vp.d, {})
                }),
                children: (0, np.jsx)(Fp.b, {
                  ref: Qp,
                  onReady: () => {
                    vo()
                  }
                })
              })
            })]
          }), (0, np.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, np.jsx)(co, {
              profile: Oo
            }), (0, np.jsx)(To, {
              profileTags: Oo.profileTags
            }), Io && (0, np.jsx)(Ro, {}), void 0 !== Oo.playDays && (0, np.jsx)(Ep, {
              playDays: Oo.playDays,
              hidden: !0 === Oo.playDaysHidden,
              extraPlayedDay: Io && void 0 !== Oo.playDaysVisibility ? (0, Ao.h)(Oo.player.name) : null,
              visibility: null !== (gp = null === Uo || void 0 === Uo ? void 0 : Uo.playDays) && void 0 !== gp ? gp : null,
              onVisibilityChange: Vo,
              userContext: Yp,
              ownStreak: Io ? Oo : null,
              streakSaveWaitMs: Io && null !== (dp = Oo.streakSaveWaitMs) && void 0 !== dp ? dp : 0,
              lastInGameDays: Io ? (0, Ao.d)(Oo.player.name) : null,
              onStreakSaved: qo
            }, Oo.player.name), Wo && (0, np.jsx)(Zp.Suspense, {
              fallback: null,
              children: (0, np.jsx)(Wo, {
                player: Oo.player,
                isOwnProfile: Io
              })
            }), (Oo.socialLinks.length > 0 || jo) && (0, np.jsx)(mp.e, {
              socialLinks: Oo.socialLinks,
              editable: jo,
              userContext: Yp,
              onLinksUpdated: qo
            }), (0, np.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, np.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: yp("homePage:profileReleasedGames")
              }), 0 === Oo.releasedGames.length && (0, np.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: yp("homePage:profileNoReleasedGames")
              }), Oo.releasedGames.length > 0 && (0, np.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: Oo.releasedGames.map((pp => (0, np.jsx)(Vp.e, {
                  source: {
                    type: "preview",
                    preview: pp
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, pp.schematicId)))
              })]
            }), Io && void 0 !== Oo.privacy && null !== Uo && (0, np.jsx)(Co, {
              privacy: Uo,
              setVisibility: ro
            })]
          })]
        })]
      })
    }
  },
  37959: (pp, op, gp) => {
    gp.d(op, {
      e: () => Up
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(6760),
      Op = gp(1521),
      Dp = gp(1875),
      ap = gp(1954),
      Bp = gp(2011),
      Ip = gp(1840),
      lp = gp(4374),
      bp = gp(1607),
      jp = gp(1620);
    const qp = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function Cp(pp) {
      let {
        platform: op
      } = pp;
      const gp = "youtube" === op;
      return (0, jp.jsxs)("span", {
        className: Tp()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: gp
        }),
        children: [gp && (0, jp.jsx)(lp.b, {
          variant: "white"
        }), !gp && (0, jp.jsx)(Dp.e, {
          name: qp[op].icon,
          kit: "brands"
        })]
      })
    }

    function ip(pp) {
      let {
        platform: op,
        link: gp,
        editable: Zp,
        userContext: Tp,
        onLinksUpdated: lp
      } = pp;
      const {
        t: ip
      } = (0, Op.D)(), Up = qp[op];
      if (!gp && !Zp) return null;

      function rp() {
        var pp;
        if (!Tp || !lp) return;
        Ip.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Up.name
            }
          },
          prefixText: zp.n[op],
          placeholderText: "playBloxd",
          initialValue: null !== (pp = null === gp || void 0 === gp ? void 0 : gp.handle) && void 0 !== pp ? pp : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: gp ? "general:remove" : void 0
        }).getResult().then((async pp => {
          if ("notificationTornDown" !== pp && null !== pp) try {
            "submit" === pp.type ? await Bp.d.setSocialLink(Tp, op, pp.value) : await Bp.d.clearSocialLink(Tp, op), lp()
          } catch (gp) {
            console.error("Failed to update social link", gp), Ip.NotificationProvider.showAlertPopup({
              title: gp.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (gp) {
        const pp = `@${gp.handle}`;
        return (0, jp.jsxs)(bp.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": Up.color
          },
          href: gp.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, jp.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, jp.jsx)(Cp, {
              platform: op
            }), (0, jp.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, jp.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: pp
              })
            })]
          }), Zp && (0, jp.jsx)(bp.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, ap.fb)({
              stopPropagation: !0
            }),
            onClick: pp => {
              pp.stopPropagation(), pp.preventDefault(), rp()
            },
            children: (0, jp.jsx)(Dp.e, {
              name: "pen-to-square"
            })
          }), !Zp && (0, jp.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, jp.jsx)(Dp.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, jp.jsxs)(bp.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": Up.color
        },
        ...(0, ap.fb)(),
        onClick: () => {
          rp()
        },
        children: [(0, jp.jsx)(Cp, {
          platform: op
        }), (0, jp.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, jp.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Up.name
          }), (0, jp.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: ip("homePage:profileSocialLinkAdd")
          })]
        }), (0, jp.jsx)(bp.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, jp.jsx)(Dp.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Up(pp) {
      let {
        socialLinks: op,
        editable: gp = !1,
        userContext: Zp,
        onLinksUpdated: Tp
      } = pp;
      if (!gp && 0 === op.length) return null;
      const Op = new Map(op.map((pp => [pp.platform, pp]))),
        Dp = gp ? zp.k : op.map((pp => pp.platform));
      return (0, jp.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, jp.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Dp.map((pp => (0, jp.jsx)(ip, {
            platform: pp,
            link: Op.get(pp),
            editable: gp,
            userContext: Zp,
            onLinksUpdated: Tp
          }, pp)))
        })
      })
    }
  },
  41109: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      e: () => zp
    });
    var Zp = gp(64);
    class Tp {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(pp) {
        if (pp !== this.value) {
          this.value = pp;
          for (const pp of this.listeners) pp()
        }
      }
      claim(pp) {
        return this.set(pp), () => {
          this.value === pp && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
    }

    function zp(pp) {
      const [op, gp] = (0, Zp.useState)((() => pp.get()));
      return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
        gp(pp.get())
      })))), [pp]), op
    }
  },
  9166: () => {},
  9170: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);