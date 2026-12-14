export const id = 161;
export const ids = [161];
export const modules = {
  8925: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      c: () => GT
    });
    var dT = NT(4709),
      yT = NT(3867),
      rT = NT(4861),
      xT = NT(1513);

    function YT(TT) {
      let {
        item: wT
      } = TT;
      if ("giftVoucher" === wT.kind) {
        const TT = (0, dT.d)(wT.pack);
        return null === TT ? null : (0, xT.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: TT,
          alt: "",
          draggable: !1
        })
      }
      const NT = function(TT) {
        switch (TT.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: TT.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: TT.currency, amount: TT.amount
            };
          default:
            return null
        }
      }(wT);
      return null === NT ? null : (0, xT.jsx)(rT.d, {
        reward: NT
      })
    }

    function GT(TT, wT) {
      switch (TT.kind) {
        case "giftVoucher":
          return {
            title: (0, yT.e)(TT.pack), detail: wT("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: wT("metaInventory:xpBoostTitle", {
              multiplier: TT.multiplier
            }), detail: wT("metaInventory:xpBoostDetail", {
              minutes: TT.minutes
            })
          };
        case "gameGold":
          return {
            title: wT(`metaInventory:goldTitle_${TT.currency}`, {
              amount: TT.amount
            }), detail: wT(`metaInventory:goldArrives_${TT.currency}`)
          }
      }
    }
  },
  8936: (TT, wT, NT) => {
    function dT(TT) {
      switch (TT.kind) {
        case "giftVoucher":
          return `voucher:${TT.pack}`;
        case "xpBoost":
          return `boost:${TT.multiplier}:${TT.minutes}`;
        case "gameGold":
          return `gold:${TT.currency}:${TT.amount}`
      }
    }

    function yT(TT) {
      const wT = new Map;
      for (const yT of TT) {
        var NT;
        const TT = dT(yT);
        wT.set(TT, [...null !== (NT = wT.get(TT)) && void 0 !== NT ? NT : [], yT])
      }
      return [...wT.entries()].map((TT => {
        let [wT, NT] = TT;
        return {
          key: wT,
          items: [...NT].sort(((TT, wT) => {
            var NT, dT;
            return (null !== (NT = TT.expiresAt) && void 0 !== NT ? NT : 1 / 0) - (null !== (dT = wT.expiresAt) && void 0 !== dT ? dT : 1 / 0) || TT.createdAt - wT.createdAt
          }))
        }
      }))
    }
    NT.d(wT, {
      e: () => yT
    })
  },
  40084: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => Kw
    });
    var dT = NT(78),
      yT = NT(1901),
      rT = NT(433),
      xT = NT(753),
      YT = NT(2003),
      GT = NT(1492),
      oT = NT(1926),
      VT = NT(1876),
      hT = NT(5150);
    const mT = {
      retries: 2,
      minTimeout: 2e3
    };
    var WT = NT(1332),
      BT = NT(1995),
      FT = NT(1337),
      RT = NT(2445),
      ST = NT(1414),
      AT = NT(414),
      DT = NT(4262),
      MT = NT(6038),
      uT = NT(1842),
      fT = NT(1828),
      kT = NT(1891),
      XT = NT(4619),
      UT = NT(4665),
      lT = NT(8918),
      bT = NT(3873),
      gT = NT(1318),
      eT = NT.n(gT),
      LT = NT(1763),
      ET = NT(1501),
      iT = NT(1513);

    function cT(TT) {
      let {
        icon: wT,
        label: NT,
        value: dT,
        tone: yT
      } = TT;
      return (0, iT.jsxs)(ET.d, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${yT}`,
        children: [(0, iT.jsx)(LT.d, {
          name: wT,
          className: "PlayerProfileStatIcon"
        }), (0, iT.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, iT.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: NT
          }), (0, iT.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: dT
          })]
        })]
      })
    }
    var KT = NT(37209),
      jT = NT(6442);
    var PT = NT(5122),
      qT = NT(1734),
      zT = NT(6516),
      sT = NT(6519),
      aT = NT(6509);

    function pT(TT, wT, NT) {
      const dT = [];
      for (let yT = NT - (0, jT.q)(NT); yT + jT.b > wT; yT -= jT.b) {
        const rT = [];
        for (let dT = yT; dT < yT + jT.b; dT++) rT.push(dT < wT || dT > NT ? null : {
          day: dT,
          played: TT.has(dT)
        });
        dT.push({
          start: yT,
          days: rT
        })
      }
      return dT
    }
    const nT = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function vT(TT) {
      return TT instanceof HTMLElement && void 0 !== TT.dataset.day ? {
        element: TT,
        day: Number(TT.dataset.day)
      } : null
    }
    const JT = (0, dT.memo)((function(TT) {
        var wT, NT, yT, xT;
        let {
          playDays: YT,
          hidden: GT,
          extraPlayedDay: oT,
          visibility: VT,
          onVisibilityChange: hT,
          userContext: mT,
          ownStreak: WT,
          streakSaveWaitMs: BT,
          lastInGameDays: FT,
          onStreakSaved: RT
        } = TT;
        const {
          t: AT,
          selectedLanguage: DT
        } = (0, ST.G)(), [MT, uT] = (0, dT.useState)("last12Months"), [fT, kT] = (0, dT.useState)(null), [XT, UT] = (0, dT.useState)(null), {
          played: lT,
          lastDay: bT
        } = (0, dT.useMemo)((() => {
          const TT = new Set((0, jT.m)(YT));
          return null !== oT && TT.add(oT), {
            played: TT,
            lastDay: Math.max((0, jT.l)(), ...TT)
          }
        }), [YT, oT]), gT = (0, dT.useMemo)((() => new Set(null === WT || void 0 === WT ? void 0 : WT.savedPlayDays)), [null === WT || void 0 === WT ? void 0 : WT.savedPlayDays]), LT = (0, dT.useMemo)((() => new Set(null === WT || void 0 === WT ? void 0 : WT.frozenPlayDays)), [null === WT || void 0 === WT ? void 0 : WT.frozenPlayDays]), cT = null !== (wT = null === WT || void 0 === WT ? void 0 : WT.streakSavePrice) && void 0 !== wT ? wT : null, KT = null !== (NT = null === WT || void 0 === WT ? void 0 : WT.streakFreezePrice) && void 0 !== NT ? NT : null, JT = null !== cT, OT = (0, dT.useMemo)((() => {
          if (!JT) return null;
          const TT = function(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let dT = wT - 1; dT >= wT - NT; dT--)
              if (!TT.has(dT)) return TT.has(dT - 1) ? dT : null;
            return null
          }(new Set((0, jT.m)(YT)), bT);
          return null !== TT && null !== FT && TT >= FT.first && TT <= FT.last ? null : TT
        }), [JT, YT, bT, FT]), CT = null !== OT || null !== KT, [ZT, IT] = (0, dT.useState)(0), tT = (0, dT.useMemo)((() => {
          var TT;
          const wT = null === FT ? null : null !== (TT = FT.endedAt) && void 0 !== TT ? TT : Date.now(),
            NT = Math.max(Date.now() + BT, null === wT ? 0 : wT + 3e5);
          return NT > Date.now() ? NT : null
        }), [BT, FT, YT, ZT]);
        (0, dT.useEffect)((() => {
          if (null === tT || !CT) return;
          const TT = setTimeout((() => {
            RT().finally((() => {
              IT((TT => TT + 1))
            }))
          }), tT - Date.now());
          return () => {
            clearTimeout(TT)
          }
        }), [tT, CT, RT]);
        const QT = (0, dT.useCallback)(((TT, wT) => {
            UT(null === TT ? null : {
              refusal: TT,
              day: wT
            })
          }), []),
          [HT, Tw] = (0, dT.useState)(null),
          ww = null === XT || null === OT || XT.day !== OT && "dayChanged" !== XT.refusal || "inGame" === XT.refusal && null === tT ? null : XT.refusal,
          Nw = (0, jT.t)(bT),
          {
            weeks: dw,
            daysPlayed: yw,
            streak: rw
          } = (0, dT.useMemo)((() => {
            const {
              first: TT,
              last: wT
            } = (0, jT.i)(MT, bT);
            let NT = 0;
            for (const dT of lT) dT >= TT && dT <= wT && !LT.has(dT) && NT++;
            return {
              weeks: pT(lT, TT, wT),
              daysPlayed: NT,
              streak: (0, jT.g)(lT, bT)
            }
          }), [lT, bT, MT, LT]),
          xw = (0, dT.useMemo)((() => {
            const TT = [{
              value: "last12Months",
              label: AT("homePage:profileDaysPlayedLast12Months")
            }];
            for (let wT = Nw; wT >= jT.c; wT--) TT.push({
              value: String(wT),
              label: String(wT)
            });
            return TT
          }), [Nw, AT]),
          Yw = (0, dT.useMemo)((() => new Intl.DateTimeFormat(DT.code, {
            month: "short",
            timeZone: "UTC"
          })), [DT.code]),
          Gw = (0, dT.useMemo)((() => jT.w.map((TT => ({
            value: TT,
            label: AT(nT[TT])
          })))), [AT]),
          ow = (0, dT.useCallback)((TT => {
            if ("mouse" !== TT.pointerType) return;
            const wT = vT(TT.target),
              NT = TT.target === TT.currentTarget || TT.target instanceof HTMLElement && TT.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === wT && NT || kT(wT)
          }), []),
          Vw = (0, dT.useCallback)((TT => {
            "mouse" === TT.pointerType && kT(null)
          }), []),
          hw = (0, dT.useCallback)((TT => {
            kT(vT(TT.target))
          }), []),
          mw = (0, dT.useCallback)((() => {
            kT(null)
          }), []);
        return (0, iT.jsxs)(ET.d, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [GT && (0, iT.jsxs)(iT.Fragment, {
            children: [(0, iT.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: AT("homePage:profileDaysPlayed")
            }), (0, iT.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: AT("homePage:profileDaysPlayedHidden")
            })]
          }), !GT && (0, iT.jsxs)(iT.Fragment, {
            children: [(0, iT.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, iT.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === yw ? AT("homePage:profileDaysPlayedCountOne") : AT("homePage:profileDaysPlayedCount", {
                  count: yw.toLocaleString(DT.code)
                })
              }), rw > 0 && (0, iT.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: AT("homePage:profileDaysPlayedStreak", {
                  count: rw.toLocaleString(DT.code)
                })
              }), (null !== cT || null !== KT) && (0, iT.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== OT && null !== cT && (0, iT.jsx)(sT.d, {
                  day: OT,
                  today: bT,
                  played: lT,
                  price: cT,
                  disabled: null !== tT,
                  userContext: mT,
                  onSaved: RT,
                  onError: QT
                }), null !== KT && (0, iT.jsx)(aT.c, {
                  held: null !== (yT = null === WT || void 0 === WT ? void 0 : WT.streakFreezes) && void 0 !== yT ? yT : 0,
                  price: KT,
                  disabled: null !== tT,
                  userContext: mT,
                  onBought: RT,
                  onError: Tw
                })]
              }), (0, iT.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, iT.jsx)(PT.c, {
                  options: xw,
                  value: null !== (xT = xw.find((TT => TT.value === String(MT)))) && void 0 !== xT ? xT : xw[0],
                  onChange: TT => {
                    kT(null), uT("last12Months" === TT.value ? "last12Months" : Number(TT.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== VT && (0, iT.jsx)(PT.c, {
                  options: Gw,
                  value: VT,
                  label: AT("homePage:profileVisibility"),
                  onChange: TT => {
                    TT.value !== VT && hT(TT.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, iT.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: ow,
              onPointerLeave: Vw,
              onClick: hw,
              children: dw.map((TT => {
                let {
                  start: wT,
                  days: NT
                } = TT;
                const dT = function(TT) {
                  for (const wT of TT)
                    if (null !== wT && 1 === new Date(wT.day * rT.h).getUTCDate()) return wT.day;
                  return null
                }(NT);
                return (0, iT.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, iT.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === dT ? null : Yw.format(dT * rT.h)
                  }), NT.map(((TT, wT) => (0, iT.jsx)("div", {
                    className: eT()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === TT || void 0 === TT ? void 0 : TT.played,
                      PlayerProfilePlayGraphSaved: null !== TT && gT.has(TT.day),
                      PlayerProfilePlayGraphFrozen: null !== TT && LT.has(TT.day),
                      PlayerProfilePlayGraphOutside: null === TT,
                      PlayerProfilePlayGraphShown: null !== TT && TT.day === (null === fT || void 0 === fT ? void 0 : fT.day)
                    }),
                    "data-day": null === TT ? void 0 : TT.day
                  }, wT)))]
                }, wT)
              }))
            }), null !== fT && (0, iT.jsx)(qT.f, {
              reference: fT.element,
              placement: "top",
              className: "",
              onPressOutside: mw,
              children: LT.has(fT.day) ? AT("streakSave:frozenDay", {
                day: (0, zT.e)(DT.code, fT.day)
              }) : gT.has(fT.day) ? AT("streakSave:savedDay", {
                day: (0, zT.e)(DT.code, fT.day)
              }) : (0, zT.e)(DT.code, fT.day)
            }), null !== ww && (0, iT.jsx)(sT.f, {
              refusal: ww
            }), null === ww && null !== HT && (0, iT.jsx)(sT.f, {
              refusal: HT
            }), null === ww && null === HT && CT && null !== tT && (0, iT.jsx)(sT.h, {})]
          })]
        })
      })),
      OT = {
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
      CT = (Object.keys(OT), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function ZT(TT) {
      if ("string" !== typeof TT) return null;
      const wT = TT.indexOf(":"),
        NT = TT.slice(0, wT),
        dT = TT.slice(wT + 1);
      return wT <= 0 || ! function(TT) {
        return "string" === typeof TT && Object.prototype.hasOwnProperty.call(OT, TT)
      }(NT) || ! function(TT) {
        return "string" === typeof TT && CT.test(TT)
      }(dT) ? null : {
        family: NT,
        month: dT
      }
    }

    function IT(TT) {
      return null !== ZT(TT)
    }

    function tT(TT) {
      return OT[ZT(TT).family]
    }

    function QT(TT) {
      const [wT, NT] = TT.split("-").map(Number);
      return Date.UTC(wT, NT - 1, 1)
    }
    var HT = NT(1720),
      Tw = NT(4696);
    const ww = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function Nw() {
      const {
        t: TT,
        selectedLanguage: wT
      } = (0, ST.G)(), NT = (0, dT.useMemo)((() => new Intl.DateTimeFormat(wT.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [wT.code]);
      return wT => {
        const {
          month: dT
        } = ZT(wT);
        return TT(tT(wT).nameKey, {
          month: NT.format(QT(dT))
        })
      }
    }

    function dw(TT) {
      var wT;
      let {
        profileTags: NT
      } = TT;
      const {
        t: dT
      } = (0, ST.G)(), yT = Nw(), rT = null !== (wT = null === NT || void 0 === NT ? void 0 : NT.tags.filter(IT)) && void 0 !== wT ? wT : [];
      return NT && 0 !== rT.length ? (0, iT.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, iT.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: dT("homePage:profileTagsTitle")
        }), (0, iT.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: rT.map((TT => {
            const wT = yT(TT);
            return (0, iT.jsx)("button", {
              type: "button",
              className: eT()("PlayerProfileTag", ww[tT(TT).rarity]),
              onClick: () => {
                var wT;
                HT.NotificationProvider.showCustomPopup({
                  body: (0, iT.jsx)(rw, {
                    tag: TT,
                    holders: NT.holders[TT],
                    detail: null === (wT = NT.details) || void 0 === wT ? void 0 : wT[TT]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: wT
            }, TT)
          }))
        })]
      }) : null
    }
    const yw = {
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

    function rw(TT) {
      let {
        tag: wT,
        holders: NT,
        detail: dT
      } = TT;
      const {
        t: yT
      } = (0, ST.G)(), rT = Nw(), {
        rarity: xT,
        descriptionKey: YT
      } = tT(wT), GT = function(TT) {
        const {
          t: wT
        } = (0, ST.G)();
        if (!TT) return null;
        const NT = [];
        void 0 !== TT.place && NT.push(wT("homePage:profileTagDetailPlace", {
          place: TT.place
        }));
        const dT = void 0 !== TT.team ? yw[TT.team] : void 0;
        return dT && (NT.push(wT(dT.team)), void 0 !== TT.teamWon && NT.push(wT(TT.teamWon ? dT.won : dT.lost))), NT.length > 0 ? NT.join(" \xb7 ") : null
      }(dT);
      let oT = null;
      return 1 === NT ? oT = yT("homePage:profileTagOnlyHolder") : void 0 !== NT && (oT = yT("homePage:profileTagHolders", {
        count: NT
      })), (0, iT.jsxs)("div", {
        className: eT()("PlayerProfileTagDetail", ww[xT]),
        children: [(0, iT.jsx)(Tw.d, {
          tier: xT,
          className: "PlayerProfileTagDetailRarity"
        }), (0, iT.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: rT(wT)
        }), (0, iT.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: yT(YT)
        }), null !== GT && (0, iT.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: GT
        }), null !== oT && (0, iT.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: oT
        })]
      })
    }
    const xw = ["playDays", "timePlayed", "matchesPlayed"],
      Yw = jT.w;
    var Gw = NT(40089),
      ow = NT(4767),
      Vw = NT(1535);
    const hw = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function mw(TT) {
      let {
        privacy: wT,
        setVisibility: NT
      } = TT;
      const {
        t: yT
      } = (0, ST.G)(), rT = (0, Gw.h)(wT), xT = (0, dT.useMemo)((() => Yw.map((TT => ({
        value: TT,
        label: yT(nT[TT])
      })))), [yT]);
      return (0, iT.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, iT.jsx)(Vw.b, {
          children: yT("homePage:profilePrivacy")
        }), (0, iT.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: xw.map((TT => {
            var wT;
            return (0, iT.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, iT.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: yT(hw[TT])
              }), (0, iT.jsx)(ow.e, {
                options: xT,
                value: null !== (wT = null === rT || void 0 === rT ? void 0 : rT[TT]) && void 0 !== wT ? wT : null,
                onChange: wT => {
                  NT(TT, wT)
                },
                ariaLabel: yT(hw[TT])
              })]
            }, TT)
          }))
        })]
      })
    }

    function Ww(TT) {
      let {
        privacy: wT,
        setVisibility: NT
      } = TT;
      const {
        t: yT
      } = (0, ST.G)(), rT = (0, dT.useMemo)((() => new Gw.e), []);
      (0, dT.useEffect)((() => {
        rT.set(wT)
      }), [rT, wT]);
      const xT = (0, dT.useRef)(NT);
      xT.current = NT;
      const YT = (0, dT.useRef)(null);
      return (0, dT.useEffect)((() => () => {
        var TT;
        null === (TT = YT.current) || void 0 === TT || TT.tearDownNotification()
      }), []), (0, iT.jsxs)(ET.d, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var TT;
          null === (TT = YT.current) || void 0 === TT || TT.tearDownNotification(), YT.current = HT.NotificationProvider.showCustomPopup({
            body: (0, iT.jsx)(mw, {
              privacy: rT,
              setVisibility: (TT, wT) => {
                xT.current(TT, wT)
              }
            })
          })
        },
        children: [(0, iT.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, iT.jsx)(LT.d, {
            name: "lock"
          })
        }), (0, iT.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, iT.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: yT("homePage:profilePrivacy")
          }), (0, iT.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: yT("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, iT.jsx)(LT.d, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    NT(8915);
    var Bw = NT(6188),
      Fw = NT(8925),
      Rw = NT(8936),
      Sw = NT(7056),
      Aw = NT(4991);
    const Dw = 6;

    function Mw() {
      const {
        t: TT
      } = (0, ST.G)(), {
        userContext: wT
      } = (0, FT.b)(), NT = (0, Aw.x)(wT);
      if (null === NT || 0 === NT.items.length) return null;
      const dT = (0, Rw.e)(NT.items),
        yT = function(TT) {
          return TT.items.filter((TT => TT.isNew)).length
        }(NT) > 0;
      return (0, iT.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, iT.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, iT.jsx)(Bw.c, {}), TT("metaInventory:title")]
        }), (0, iT.jsxs)(kT.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Sw.d,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, iT.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: dT.slice(0, Dw).map((TT => (0, iT.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, iT.jsx)(Fw.b, {
                item: TT.items[0]
              }), TT.items.length > 1 && (0, iT.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", TT.items.length]
              })]
            }, TT.key)))
          }), (0, iT.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [yT && (0, iT.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: TT("metaInventory:new")
            }), TT("metaInventory:seeAll"), (0, iT.jsx)(LT.d, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function uw(TT, wT, NT, yT) {
      const [rT, xT] = (0, dT.useState)(null), [YT, GT] = (0, dT.useState)(wT);
      YT !== wT && (GT(wT), xT(null));
      const oT = (0, dT.useRef)({}),
        hT = (0, dT.useRef)(0),
        mT = (0, dT.useRef)(null),
        WT = (0, dT.useRef)({}),
        BT = (0, dT.useRef)(!0);
      (0, dT.useEffect)((() => (BT.current = !0, () => {
        BT.current = !1
      })), []);
      const FT = (0, dT.useCallback)(((TT, wT, NT) => {
          xT((dT => {
            const yT = (null === dT || void 0 === dT ? void 0 : dT.userContext) === TT ? dT.bySection : {};
            return {
              userContext: TT,
              bySection: {
                ...yT,
                [wT]: NT
              }
            }
          }))
        }), []),
        RT = (0, dT.useCallback)(((wT, NT) => {
          var dT;
          const rT = ++hT.current;
          oT.current[wT] = rT, FT(TT, wT, NT);
          const xT = () => oT.current[wT] === rT;
          WT.current[wT] = (null !== (dT = WT.current[wT]) && void 0 !== dT ? dT : Promise.resolve()).then((() => VT.e.setProfileVisibility(TT, wT, NT))).then((() => {
            var dT;
            const rT = (null === (dT = mT.current) || void 0 === dT ? void 0 : dT.userContext) === TT ? mT.current.bySection : {};
            mT.current = {
              userContext: TT,
              bySection: {
                ...rT,
                [wT]: NT
              }
            }, xT() && yT()
          }), (NT => {
            if (console.error("Failed to set profile visibility", wT, NT), xT()) {
              var dT;
              if (BT.current) FT(TT, wT, (() => {
                var NT;
                return (null === (NT = mT.current) || void 0 === NT ? void 0 : NT.userContext) === TT ? mT.current.bySection[wT] : void 0
              })()), HT.NotificationProvider.showAlertPopup({
                title: null !== (dT = null === NT || void 0 === NT ? void 0 : NT.errorMessageForUser) && void 0 !== dT ? dT : "general:error",
                confirmText: "general:ok"
              });
              yT().then((NT => {
                NT && BT.current && xT() && FT(TT, wT, void 0)
              }))
            }
          }))
        }), [TT, yT, FT]);
      return {
        privacy: (0, dT.useMemo)((() => {
          if (null === NT) return null;
          const wT = {
              ...NT
            },
            dT = (null === rT || void 0 === rT ? void 0 : rT.userContext) === TT ? rT.bySection : {};
          for (const [TT, NT] of Object.entries(dT)) void 0 !== NT && (wT[TT] = NT);
          return wT
        }), [NT, rT, TT]),
        setVisibility: RT
      }
    }
    var fw = NT(6437),
      kw = NT(26),
      Xw = NT(2496),
      Uw = NT(4820),
      lw = NT(2539),
      bw = NT(6111),
      gw = NT(120),
      ew = NT(6524);
    const Lw = [lT],
      Ew = (0, DT.c)() ? (0, dT.lazy)((() => Promise.all([NT.e(296), NT.e(327), NT.e(295), NT.e(307), NT.e(328), NT.e(206)]).then((() => NT(53304))))) : null;

    function iw(TT) {
      var wT;
      let {
        profile: NT
      } = TT;
      const {
        t: dT,
        selectedLanguage: yT
      } = (0, ST.G)();
      let xT = dT("homePage:profileUnknown");
      if (NT.lastOnline) {
        const TT = (0, ST.o)(yT.code, "homePage:profileTimeAgo");
        xT = dT("homePage:profileTimeAgo", {
          time: (0, rT.hb)(TT, NT.lastOnline, Date.now())
        })
      }
      let YT = dT("homePage:profileUnknown");
      NT.accountCreatedAt && (YT = new Date(NT.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const GT = null !== (wT = NT.matchesPlayed) && void 0 !== wT ? wT : 0;
      return (0, iT.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== NT.timePlayedHidden && (0, iT.jsx)(cT, {
          tone: "indigo",
          icon: "hourglass",
          label: dT("homePage:profileTimePlayed"),
          value: (0, Uw.b)(NT.totalPlayMinutes)
        }), (0, iT.jsx)(cT, {
          tone: "teal",
          icon: "wifi",
          label: dT("homePage:profileLastOnline"),
          value: xT
        }), (0, iT.jsx)(cT, {
          tone: "pink",
          icon: "calendar",
          label: dT("homePage:profileJoined"),
          value: YT
        }), GT > 0 && (0, iT.jsx)(cT, {
          tone: "orange",
          icon: "swords",
          label: dT("homePage:profileMatchesPlayed"),
          value: GT.toLocaleString()
        })]
      })
    }

    function Kw() {
      var TT, wT, NT, DT;
      const {
        t: lT
      } = (0, ST.G)(), gT = (0, kT.useNavigatePreserveSearch)(), ET = (0, WT.l)(), {
        playerName: cT,
        playerUrlName: jT
      } = (0, yT.F)(), PT = (0, yT.z)(), qT = (0, xT.f)(PT.pathname), zT = qT && ("urlId" in qT ? `urlId:${qT.urlId}` : `name:${qT.lowerCaseName}`), sT = (0, dT.useRef)(zT);
      sT.current = zT;
      const {
        userContext: pT,
        isUserContextUpdating: nT
      } = (0, FT.b)(), vT = (0, dT.useRef)(null), OT = (0, dT.useRef)(null), CT = (0, dT.useRef)(null), ZT = (0, dT.useRef)(!1), IT = (0, dT.useRef)(null), tT = (0, dT.useRef)((0, rT.lc)(Lw)), [QT, HT] = (0, dT.useState)((() => {
        const TT = qT && UT.e.peek(pT, qT);
        return TT ? {
          status: "loaded",
          profile: TT,
          playerKey: zT
        } : {
          status: "loading"
        }
      })), [Tw, ww] = (0, dT.useState)(0);
      (0, dT.useEffect)(XT.i, []), (0, dT.useEffect)((() => {
        Xw.gameBridge.send("leaveGame", {
          reloadPath: null
        }), kw.b.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [PT.key]);
      const Nw = () => {
        const TT = (0, kT.getPreviousLocation)();
        null === TT || TT.startsWith("/play") ? (0, kT.navigateToHomePage)() : gT(-1)
      };
      (0, ew.e)(Nw), (0, dT.useEffect)((() => {
        var TT;
        if (nT) return;
        if (!qT) return void HT({
          status: "notFound",
          playerKey: zT
        });
        const wT = "urlId" in qT && (null === (TT = OT.current) || void 0 === TT ? void 0 : TT.urlId) === qT.urlId && CT.current === pT;
        if (wT && ZT.current) return;
        const NT = wT ? null : UT.e.peek(pT, qT);
        let dT = !1;
        const yT = TT => "loaded" === TT.status && (TT.playerKey === zT || "urlId" in qT && TT.profile.urlId === qT.urlId);
        return NT ? (CT.current = pT, ZT.current = !1, HT({
          status: "loaded",
          profile: NT,
          playerKey: zT
        }), UT.e.invalidate(qT)) : HT((TT => yT(TT) ? TT : {
          status: "loading"
        })), async function(TT, wT) {
          if ("lowerCaseName" in wT && wT.lowerCaseName.length > GT.i) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await VT.e.getPlayerProfile(TT, wT, mT)
            }
          } catch (NT) {
            return (0, hT.c)(NT) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", NT), {
              status: "failed"
            })
          }
        }(pT, qT).then((TT => {
          dT || ("loaded" === TT.status && (CT.current = pT, ZT.current = !0), HT((wT => "failed" === TT.status && yT(wT) ? wT : {
            ...TT,
            playerKey: zT
          })))
        })), () => {
          dT = !0
        }
      }), [nT, zT, pT, Tw]);
      const yw = "loading" === QT.status || QT.playerKey === zT || "loaded" === QT.status && !!qT && "urlId" in qT && QT.profile.urlId === qT.urlId ? QT : {
          status: "loading"
        },
        rw = "loaded" === yw.status ? yw.profile : null,
        xw = "loading" === yw.status ? null : function(TT) {
          if ("loaded" === TT.status) {
            const {
              profile: wT
            } = TT;
            return (0, oT.R)({
              urlId: wT.urlId,
              name: wT.player.name,
              ranks: wT.player.ranks,
              socialLinks: wT.socialLinks
            })
          }
          return "notFound" === TT.status ? (0, oT.X)() : null
        }(yw),
        Yw = null !== rw && void 0 !== rw && rw.urlId ? (0, xT.h)({
          urlId: rw.urlId,
          name: rw.player.name
        }) : null;
      (0, BT.f)(Yw);
      const Gw = null !== rw && void 0 !== rw && rw.player.cosmetics.profileEffect ? bT.e[rw.player.cosmetics.profileEffect] : void 0,
        ow = null !== rw && !nT && pT.getPlayerName().toLowerCase() === rw.player.name.toLowerCase(),
        Vw = (0, lw.d)(null === rw || void 0 === rw ? void 0 : rw.player.name),
        hw = ow && pT.playerHasRank("youtuber");
      OT.current = rw;
      const mw = (0, dT.useCallback)((() => {
          if (!qT) return Promise.resolve(!1);
          UT.e.invalidate(qT);
          const TT = UT.e.get(pT, qT).then((wT => {
            const NT = IT.current;
            return NT && NT !== TT ? NT : sT.current === zT && (ZT.current = !0, HT({
              status: "loaded",
              profile: wT,
              playerKey: zT
            }), !0)
          })).catch((wT => {
            console.error("Failed to refresh user profile", wT);
            const NT = IT.current;
            return !(!NT || NT === TT) && NT
          }));
          return IT.current = TT, TT
        }), [zT, pT]),
        Bw = (0, dT.useMemo)((() => function(TT) {
          return null !== TT && void 0 !== TT && TT.privacy ? TT.privacy : void 0 === (null === TT || void 0 === TT ? void 0 : TT.playDaysVisibility) ? null : {
            playDays: TT.playDaysVisibility
          }
        }(rw)), [rw]),
        {
          privacy: Fw,
          setVisibility: Rw
        } = uw(pT, null !== (TT = null === rw || void 0 === rw ? void 0 : rw.player.name) && void 0 !== TT ? TT : null, Bw, mw),
        Sw = (0, dT.useCallback)((TT => {
          Rw("playDays", TT)
        }), [Rw]);
      (0, aT.g)(ow ? rw : null, pT, mw);
      const Aw = (0, dT.useCallback)((() => {
        var TT;
        const wT = OT.current;
        return !(!wT || null === (TT = vT.current) || void 0 === TT || !TT.isReady()) && (vT.current.setAllCosmetics(wT.player.cosmetics), !0)
      }), []);
      return (0, dT.useEffect)((() => {
        if (!rw) return;
        let TT, wT = !1;
        const NT = () => {
          wT || Aw() || (TT = setTimeout(NT, 100))
        };
        return NT(), () => {
          wT = !0, clearTimeout(TT)
        }
      }), [rw, Aw]), (0, iT.jsxs)("div", {
        className: eT()("PlayerProfile", {
          PlayerProfilePortrait: ET
        }),
        children: [xw && (0, iT.jsx)(YT.d, {
          meta: xw
        }), (0, iT.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [Gw && (0, iT.jsx)(Gw, {}), !Gw && (0, iT.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${tT.current})`
            }
          })]
        }), (0, iT.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, iT.jsx)(fT.e, {
            onClick: Nw,
            children: lT("general:back")
          }), rw && !nT && !ow && gw.featureFlags.useSocialFeatures && (0, iT.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, iT.jsx)(bw.c, {
              playerName: rw.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === yw.status && (0, iT.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, iT.jsx)(uT.b, {})
        }), ("notFound" === yw.status || "failed" === yw.status) && (0, iT.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, iT.jsx)(LT.d, {
            name: "face-dizzy"
          }), (0, iT.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === yw.status ? lT("socialBar:playerNotFound", {
              playerName: null !== jT && void 0 !== jT ? jT : cT
            }) : lT("playerProfile:loadFailed")
          }), "failed" === yw.status && (0, iT.jsx)(fT.f, {
            onClick: () => {
              ww((TT => TT + 1))
            },
            children: lT("general:tryAgain")
          })]
        }), rw && (0, iT.jsxs)("div", {
          className: eT()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Ew
          }),
          children: [(0, iT.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, iT.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, iT.jsx)(RT.d, {
                text: (0, AT.p)(rw.player.ranks, rw.player.name, rw.player.nameColour),
                friendBadgeFor: Vw ? rw.player.name : void 0
              })
            }), (0, iT.jsx)("div", {
              className: eT()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (wT = rw.player.cosmetics.back) && void 0 !== wT ? wT : "back_none")
              }),
              children: (0, iT.jsx)(dT.Suspense, {
                fallback: (0, iT.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, iT.jsx)(uT.b, {})
                }),
                children: (0, iT.jsx)(XT.d, {
                  ref: vT,
                  onReady: () => {
                    Aw()
                  }
                })
              })
            })]
          }), (0, iT.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, iT.jsx)(iw, {
              profile: rw
            }), (0, iT.jsx)(dw, {
              profileTags: rw.profileTags
            }), ow && (0, iT.jsx)(Mw, {}), void 0 !== rw.playDays && (0, iT.jsx)(JT, {
              playDays: rw.playDays,
              hidden: !0 === rw.playDaysHidden,
              extraPlayedDay: ow && void 0 !== rw.playDaysVisibility ? (0, fw.g)(rw.player.name) : null,
              visibility: null !== (NT = null === Fw || void 0 === Fw ? void 0 : Fw.playDays) && void 0 !== NT ? NT : null,
              onVisibilityChange: Sw,
              userContext: pT,
              ownStreak: ow ? rw : null,
              streakSaveWaitMs: ow && null !== (DT = rw.streakSaveWaitMs) && void 0 !== DT ? DT : 0,
              lastInGameDays: ow ? (0, fw.c)(rw.player.name) : null,
              onStreakSaved: mw
            }, rw.player.name), Ew && (0, iT.jsx)(dT.Suspense, {
              fallback: null,
              children: (0, iT.jsx)(Ew, {
                player: rw.player,
                isOwnProfile: ow
              })
            }), (rw.socialLinks.length > 0 || hw) && (0, iT.jsx)(KT.d, {
              socialLinks: rw.socialLinks,
              editable: hw,
              userContext: pT,
              onLinksUpdated: mw
            }), (0, iT.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, iT.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: lT("homePage:profileReleasedGames")
              }), 0 === rw.releasedGames.length && (0, iT.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: lT("homePage:profileNoReleasedGames")
              }), rw.releasedGames.length > 0 && (0, iT.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: rw.releasedGames.map((TT => (0, iT.jsx)(MT.g, {
                  source: {
                    type: "preview",
                    preview: TT
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, TT.schematicId)))
              })]
            }), ow && void 0 !== rw.privacy && null !== Fw && (0, iT.jsx)(Ww, {
              privacy: Fw,
              setVisibility: Rw
            })]
          })]
        })]
      })
    }
  },
  37209: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => ST
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(6593),
      xT = NT(1414),
      YT = NT(1763),
      GT = NT(1828),
      oT = NT(1876),
      VT = NT(1720),
      hT = NT(4228),
      mT = NT(1501),
      WT = NT(1513);
    const BT = {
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

    function FT(TT) {
      let {
        platform: wT
      } = TT;
      const NT = "youtube" === wT;
      return (0, WT.jsxs)("span", {
        className: yT()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: NT
        }),
        children: [NT && (0, WT.jsx)(hT.e, {
          variant: "white"
        }), !NT && (0, WT.jsx)(YT.d, {
          name: BT[wT].icon,
          kit: "brands"
        })]
      })
    }

    function RT(TT) {
      let {
        platform: wT,
        link: NT,
        editable: dT,
        userContext: yT,
        onLinksUpdated: hT
      } = TT;
      const {
        t: RT
      } = (0, xT.G)(), ST = BT[wT];
      if (!NT && !dT) return null;

      function AT() {
        var TT;
        if (!yT || !hT) return;
        VT.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: ST.name
            }
          },
          prefixText: rT.w[wT],
          placeholderText: "playBloxd",
          initialValue: null !== (TT = null === NT || void 0 === NT ? void 0 : NT.handle) && void 0 !== TT ? TT : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: NT ? "general:remove" : void 0
        }).getResult().then((async TT => {
          if ("notificationTornDown" !== TT && null !== TT) try {
            "submit" === TT.type ? await oT.e.setSocialLink(yT, wT, TT.value) : await oT.e.clearSocialLink(yT, wT), hT()
          } catch (NT) {
            console.error("Failed to update social link", NT), VT.NotificationProvider.showAlertPopup({
              title: NT.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (NT) {
        const TT = `@${NT.handle}`;
        return (0, WT.jsxs)(mT.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": ST.color
          },
          href: NT.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, WT.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, WT.jsx)(FT, {
              platform: wT
            }), (0, WT.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, WT.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: TT
              })
            })]
          }), dT && (0, WT.jsx)(mT.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, GT.ab)({
              stopPropagation: !0
            }),
            onClick: TT => {
              TT.stopPropagation(), TT.preventDefault(), AT()
            },
            children: (0, WT.jsx)(YT.d, {
              name: "pen-to-square"
            })
          }), !dT && (0, WT.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, WT.jsx)(YT.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, WT.jsxs)(mT.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": ST.color
        },
        ...(0, GT.ab)(),
        onClick: () => {
          AT()
        },
        children: [(0, WT.jsx)(FT, {
          platform: wT
        }), (0, WT.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, WT.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: ST.name
          }), (0, WT.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: RT("homePage:profileSocialLinkAdd")
          })]
        }), (0, WT.jsx)(mT.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, WT.jsx)(YT.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function ST(TT) {
      let {
        socialLinks: wT,
        editable: NT = !1,
        userContext: dT,
        onLinksUpdated: yT
      } = TT;
      if (!NT && 0 === wT.length) return null;
      const xT = new Map(wT.map((TT => [TT.platform, TT]))),
        YT = NT ? rT.s : wT.map((TT => TT.platform));
      return (0, WT.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, WT.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: YT.map((TT => (0, WT.jsx)(RT, {
            platform: TT,
            link: xT.get(TT),
            editable: NT,
            userContext: dT,
            onLinksUpdated: yT
          }, TT)))
        })
      })
    }
  },
  40089: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      h: () => rT
    });
    var dT = NT(78);
    class yT {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(TT) {
        if (TT !== this.value) {
          this.value = TT;
          for (const TT of this.listeners) TT()
        }
      }
      claim(TT) {
        return this.set(TT), () => {
          this.value === TT && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
    }

    function rT(TT) {
      const [wT, NT] = (0, dT.useState)((() => TT.get()));
      return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
        NT(TT.get())
      })))), [TT]), wT
    }
  },
  8915: () => {},
  8918: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);