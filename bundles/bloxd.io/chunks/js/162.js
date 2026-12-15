export const id = 162;
export const ids = [162];
export const modules = {
  9055: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      h: () => BO
    });
    var kO = EO(4684),
      LO = EO(3871),
      zO = EO(4849),
      nO = EO(1265);

    function dO(OO) {
      let {
        item: yO
      } = OO;
      if ("giftVoucher" === yO.kind) {
        const OO = (0, kO.c)(yO.pack);
        return null === OO ? null : (0, nO.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: OO,
          alt: "",
          draggable: !1
        })
      }
      const EO = function(OO) {
        switch (OO.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: OO.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: OO.currency, amount: OO.amount
            };
          default:
            return null
        }
      }(yO);
      return null === EO ? null : (0, nO.jsx)(zO.b, {
        reward: EO
      })
    }

    function BO(OO, yO) {
      switch (OO.kind) {
        case "giftVoucher":
          return {
            title: (0, LO.f)(OO.pack), detail: yO("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: yO("metaInventory:xpBoostTitle", {
              multiplier: OO.multiplier
            }), detail: yO("metaInventory:xpBoostDetail", {
              minutes: OO.minutes
            })
          };
        case "gameGold":
          return {
            title: yO(`metaInventory:goldTitle_${OO.currency}`, {
              amount: OO.amount
            }), detail: yO(`metaInventory:goldArrives_${OO.currency}`)
          }
      }
    }
  },
  9069: (OO, yO, EO) => {
    function kO(OO) {
      switch (OO.kind) {
        case "giftVoucher":
          return `voucher:${OO.pack}`;
        case "xpBoost":
          return `boost:${OO.multiplier}:${OO.minutes}`;
        case "gameGold":
          return `gold:${OO.currency}:${OO.amount}`
      }
    }

    function LO(OO) {
      const yO = new Map;
      for (const LO of OO) {
        var EO;
        const OO = kO(LO);
        yO.set(OO, [...null !== (EO = yO.get(OO)) && void 0 !== EO ? EO : [], LO])
      }
      return [...yO.entries()].map((OO => {
        let [yO, EO] = OO;
        return {
          key: yO,
          items: [...EO].sort(((OO, yO) => {
            var EO, kO;
            return (null !== (EO = OO.expiresAt) && void 0 !== EO ? EO : 1 / 0) - (null !== (kO = yO.expiresAt) && void 0 !== kO ? kO : 1 / 0) || OO.createdAt - yO.createdAt
          }))
        }
      }))
    }
    EO.d(yO, {
      b: () => LO
    })
  },
  40983: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => ly
    });
    var kO = EO(58),
      LO = EO(1836),
      zO = EO(404),
      nO = EO(704),
      dO = EO(1940),
      BO = EO(1418),
      HO = EO(1857),
      QO = EO(1812),
      hO = EO(5144);
    const VO = {
      retries: 2,
      minTimeout: 2e3
    };
    var tO = EO(1280),
      gO = EO(1937),
      wO = EO(1284),
      bO = EO(2391),
      DO = EO(1358),
      UO = EO(393),
      RO = EO(4234),
      KO = EO(6040),
      cO = EO(1772),
      FO = EO(1768),
      fO = EO(1829),
      GO = EO(4606),
      ZO = EO(4641),
      vO = EO(9052),
      JO = EO(3875),
      pO = EO(1230),
      mO = EO.n(pO),
      jO = EO(1674),
      sO = EO(1431),
      oO = EO(1265);

    function iO(OO) {
      let {
        icon: yO,
        label: EO,
        value: kO,
        tone: LO
      } = OO;
      return (0, oO.jsxs)(sO.b, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${LO}`,
        children: [(0, oO.jsx)(jO.c, {
          name: yO,
          className: "PlayerProfileStatIcon"
        }), (0, oO.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, oO.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: EO
          }), (0, oO.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: kO
          })]
        })]
      })
    }
    var lO = EO(37804),
      TO = EO(6426);
    var uO = EO(5107),
      qO = EO(1643),
      xO = EO(6523),
      NO = EO(6528),
      IO = EO(6517);

    function YO(OO, yO, EO) {
      const kO = [];
      for (let LO = EO - (0, TO.q)(EO); LO + TO.d > yO; LO -= TO.d) {
        const zO = [];
        for (let kO = LO; kO < LO + TO.d; kO++) zO.push(kO < yO || kO > EO ? null : {
          day: kO,
          played: OO.has(kO)
        });
        kO.push({
          start: LO,
          days: zO
        })
      }
      return kO
    }
    const XO = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function aO(OO) {
      return OO instanceof HTMLElement && void 0 !== OO.dataset.day ? {
        element: OO,
        day: Number(OO.dataset.day)
      } : null
    }
    const CO = (0, kO.memo)((function(OO) {
        var yO, EO, LO, nO;
        let {
          playDays: dO,
          hidden: BO,
          extraPlayedDay: HO,
          visibility: QO,
          onVisibilityChange: hO,
          userContext: VO,
          ownStreak: tO,
          streakSaveWaitMs: gO,
          lastInGameDays: wO,
          onStreakSaved: bO
        } = OO;
        const {
          t: UO,
          selectedLanguage: RO
        } = (0, DO.B)(), [KO, cO] = (0, kO.useState)("last12Months"), [FO, fO] = (0, kO.useState)(null), [GO, ZO] = (0, kO.useState)(null), {
          played: vO,
          lastDay: JO
        } = (0, kO.useMemo)((() => {
          const OO = new Set((0, TO.m)(dO));
          return null !== HO && OO.add(HO), {
            played: OO,
            lastDay: Math.max((0, TO.i)(), ...OO)
          }
        }), [dO, HO]), pO = (0, kO.useMemo)((() => new Set(null === tO || void 0 === tO ? void 0 : tO.savedPlayDays)), [null === tO || void 0 === tO ? void 0 : tO.savedPlayDays]), jO = (0, kO.useMemo)((() => new Set(null === tO || void 0 === tO ? void 0 : tO.frozenPlayDays)), [null === tO || void 0 === tO ? void 0 : tO.frozenPlayDays]), iO = null !== (yO = null === tO || void 0 === tO ? void 0 : tO.streakSavePrice) && void 0 !== yO ? yO : null, lO = null !== (EO = null === tO || void 0 === tO ? void 0 : tO.streakFreezePrice) && void 0 !== EO ? EO : null, CO = null !== iO, PO = (0, kO.useMemo)((() => {
          if (!CO) return null;
          const OO = function(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let kO = yO - 1; kO >= yO - EO; kO--)
              if (!OO.has(kO)) return OO.has(kO - 1) ? kO : null;
            return null
          }(new Set((0, TO.m)(dO)), JO);
          return null !== OO && null !== wO && OO >= wO.first && OO <= wO.last ? null : OO
        }), [CO, dO, JO, wO]), rO = null !== PO || null !== lO, [WO, AO] = (0, kO.useState)(0), eO = (0, kO.useMemo)((() => {
          var OO;
          const yO = null === wO ? null : null !== (OO = wO.endedAt) && void 0 !== OO ? OO : Date.now(),
            EO = Math.max(Date.now() + gO, null === yO ? 0 : yO + 3e5);
          return EO > Date.now() ? EO : null
        }), [gO, wO, dO, WO]);
        (0, kO.useEffect)((() => {
          if (null === eO || !rO) return;
          const OO = setTimeout((() => {
            bO().finally((() => {
              AO((OO => OO + 1))
            }))
          }), eO - Date.now());
          return () => {
            clearTimeout(OO)
          }
        }), [eO, rO, bO]);
        const SO = (0, kO.useCallback)(((OO, yO) => {
            ZO(null === OO ? null : {
              refusal: OO,
              day: yO
            })
          }), []),
          [MO, Oy] = (0, kO.useState)(null),
          yy = null === GO || null === PO || GO.day !== PO && "dayChanged" !== GO.refusal || "inGame" === GO.refusal && null === eO ? null : GO.refusal,
          Ey = (0, TO.t)(JO),
          {
            weeks: ky,
            daysPlayed: Ly,
            streak: zy
          } = (0, kO.useMemo)((() => {
            const {
              first: OO,
              last: yO
            } = (0, TO.h)(KO, JO);
            let EO = 0;
            for (const kO of vO) kO >= OO && kO <= yO && !jO.has(kO) && EO++;
            return {
              weeks: YO(vO, OO, yO),
              daysPlayed: EO,
              streak: (0, TO.g)(vO, JO)
            }
          }), [vO, JO, KO, jO]),
          ny = (0, kO.useMemo)((() => {
            const OO = [{
              value: "last12Months",
              label: UO("homePage:profileDaysPlayedLast12Months")
            }];
            for (let yO = Ey; yO >= TO.f; yO--) OO.push({
              value: String(yO),
              label: String(yO)
            });
            return OO
          }), [Ey, UO]),
          dy = (0, kO.useMemo)((() => new Intl.DateTimeFormat(RO.code, {
            month: "short",
            timeZone: "UTC"
          })), [RO.code]),
          By = (0, kO.useMemo)((() => TO.w.map((OO => ({
            value: OO,
            label: UO(XO[OO])
          })))), [UO]),
          Hy = (0, kO.useCallback)((OO => {
            if ("mouse" !== OO.pointerType) return;
            const yO = aO(OO.target),
              EO = OO.target === OO.currentTarget || OO.target instanceof HTMLElement && OO.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === yO && EO || fO(yO)
          }), []),
          Qy = (0, kO.useCallback)((OO => {
            "mouse" === OO.pointerType && fO(null)
          }), []),
          hy = (0, kO.useCallback)((OO => {
            fO(aO(OO.target))
          }), []),
          Vy = (0, kO.useCallback)((() => {
            fO(null)
          }), []);
        return (0, oO.jsxs)(sO.b, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [BO && (0, oO.jsxs)(oO.Fragment, {
            children: [(0, oO.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: UO("homePage:profileDaysPlayed")
            }), (0, oO.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: UO("homePage:profileDaysPlayedHidden")
            })]
          }), !BO && (0, oO.jsxs)(oO.Fragment, {
            children: [(0, oO.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, oO.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === Ly ? UO("homePage:profileDaysPlayedCountOne") : UO("homePage:profileDaysPlayedCount", {
                  count: Ly.toLocaleString(RO.code)
                })
              }), zy > 0 && (0, oO.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: UO("homePage:profileDaysPlayedStreak", {
                  count: zy.toLocaleString(RO.code)
                })
              }), (null !== iO || null !== lO) && (0, oO.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== PO && null !== iO && (0, oO.jsx)(NO.b, {
                  day: PO,
                  today: JO,
                  played: vO,
                  price: iO,
                  disabled: null !== eO,
                  userContext: VO,
                  onSaved: bO,
                  onError: SO
                }), null !== lO && (0, oO.jsx)(IO.e, {
                  held: null !== (LO = null === tO || void 0 === tO ? void 0 : tO.streakFreezes) && void 0 !== LO ? LO : 0,
                  price: lO,
                  disabled: null !== eO,
                  userContext: VO,
                  onBought: bO,
                  onError: Oy
                })]
              }), (0, oO.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, oO.jsx)(uO.c, {
                  options: ny,
                  value: null !== (nO = ny.find((OO => OO.value === String(KO)))) && void 0 !== nO ? nO : ny[0],
                  onChange: OO => {
                    fO(null), cO("last12Months" === OO.value ? "last12Months" : Number(OO.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== QO && (0, oO.jsx)(uO.c, {
                  options: By,
                  value: QO,
                  label: UO("homePage:profileVisibility"),
                  onChange: OO => {
                    OO.value !== QO && hO(OO.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, oO.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: Hy,
              onPointerLeave: Qy,
              onClick: hy,
              children: ky.map((OO => {
                let {
                  start: yO,
                  days: EO
                } = OO;
                const kO = function(OO) {
                  for (const yO of OO)
                    if (null !== yO && 1 === new Date(yO.day * zO.f).getUTCDate()) return yO.day;
                  return null
                }(EO);
                return (0, oO.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, oO.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === kO ? null : dy.format(kO * zO.f)
                  }), EO.map(((OO, yO) => (0, oO.jsx)("div", {
                    className: mO()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === OO || void 0 === OO ? void 0 : OO.played,
                      PlayerProfilePlayGraphSaved: null !== OO && pO.has(OO.day),
                      PlayerProfilePlayGraphFrozen: null !== OO && jO.has(OO.day),
                      PlayerProfilePlayGraphOutside: null === OO,
                      PlayerProfilePlayGraphShown: null !== OO && OO.day === (null === FO || void 0 === FO ? void 0 : FO.day)
                    }),
                    "data-day": null === OO ? void 0 : OO.day
                  }, yO)))]
                }, yO)
              }))
            }), null !== FO && (0, oO.jsx)(qO.k, {
              reference: FO.element,
              placement: "top",
              className: "",
              onPressOutside: Vy,
              children: jO.has(FO.day) ? UO("streakSave:frozenDay", {
                day: (0, xO.b)(RO.code, FO.day)
              }) : pO.has(FO.day) ? UO("streakSave:savedDay", {
                day: (0, xO.b)(RO.code, FO.day)
              }) : (0, xO.b)(RO.code, FO.day)
            }), null !== yy && (0, oO.jsx)(NO.e, {
              refusal: yy
            }), null === yy && null !== MO && (0, oO.jsx)(NO.e, {
              refusal: MO
            }), null === yy && null === MO && rO && null !== eO && (0, oO.jsx)(NO.i, {})]
          })]
        })
      })),
      PO = {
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
      rO = (Object.keys(PO), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function WO(OO) {
      if ("string" !== typeof OO) return null;
      const yO = OO.indexOf(":"),
        EO = OO.slice(0, yO),
        kO = OO.slice(yO + 1);
      return yO <= 0 || ! function(OO) {
        return "string" === typeof OO && Object.prototype.hasOwnProperty.call(PO, OO)
      }(EO) || ! function(OO) {
        return "string" === typeof OO && rO.test(OO)
      }(kO) ? null : {
        family: EO,
        month: kO
      }
    }

    function AO(OO) {
      return null !== WO(OO)
    }

    function eO(OO) {
      return PO[WO(OO).family]
    }

    function SO(OO) {
      const [yO, EO] = OO.split("-").map(Number);
      return Date.UTC(yO, EO - 1, 1)
    }
    var MO = EO(1631),
      Oy = EO(4668);
    const yy = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function Ey() {
      const {
        t: OO,
        selectedLanguage: yO
      } = (0, DO.B)(), EO = (0, kO.useMemo)((() => new Intl.DateTimeFormat(yO.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [yO.code]);
      return yO => {
        const {
          month: kO
        } = WO(yO);
        return OO(eO(yO).nameKey, {
          month: EO.format(SO(kO))
        })
      }
    }

    function ky(OO) {
      var yO;
      let {
        profileTags: EO
      } = OO;
      const {
        t: kO
      } = (0, DO.B)(), LO = Ey(), zO = null !== (yO = null === EO || void 0 === EO ? void 0 : EO.tags.filter(AO)) && void 0 !== yO ? yO : [];
      return EO && 0 !== zO.length ? (0, oO.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, oO.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: kO("homePage:profileTagsTitle")
        }), (0, oO.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: zO.map((OO => {
            const yO = LO(OO);
            return (0, oO.jsx)("button", {
              type: "button",
              className: mO()("PlayerProfileTag", yy[eO(OO).rarity]),
              onClick: () => {
                var yO;
                MO.NotificationProvider.showCustomPopup({
                  body: (0, oO.jsx)(zy, {
                    tag: OO,
                    holders: EO.holders[OO],
                    detail: null === (yO = EO.details) || void 0 === yO ? void 0 : yO[OO]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: yO
            }, OO)
          }))
        })]
      }) : null
    }
    const Ly = {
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

    function zy(OO) {
      let {
        tag: yO,
        holders: EO,
        detail: kO
      } = OO;
      const {
        t: LO
      } = (0, DO.B)(), zO = Ey(), {
        rarity: nO,
        descriptionKey: dO
      } = eO(yO), BO = function(OO) {
        const {
          t: yO
        } = (0, DO.B)();
        if (!OO) return null;
        const EO = [];
        void 0 !== OO.place && EO.push(yO("homePage:profileTagDetailPlace", {
          place: OO.place
        }));
        const kO = void 0 !== OO.team ? Ly[OO.team] : void 0;
        return kO && (EO.push(yO(kO.team)), void 0 !== OO.teamWon && EO.push(yO(OO.teamWon ? kO.won : kO.lost))), EO.length > 0 ? EO.join(" \xb7 ") : null
      }(kO);
      let HO = null;
      return 1 === EO ? HO = LO("homePage:profileTagOnlyHolder") : void 0 !== EO && (HO = LO("homePage:profileTagHolders", {
        count: EO
      })), (0, oO.jsxs)("div", {
        className: mO()("PlayerProfileTagDetail", yy[nO]),
        children: [(0, oO.jsx)(Oy.d, {
          tier: nO,
          className: "PlayerProfileTagDetailRarity"
        }), (0, oO.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: zO(yO)
        }), (0, oO.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: LO(dO)
        }), null !== BO && (0, oO.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: BO
        }), null !== HO && (0, oO.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: HO
        })]
      })
    }
    const ny = ["playDays", "timePlayed", "matchesPlayed"],
      dy = TO.w;
    var By = EO(40989),
      Hy = EO(4740),
      Qy = EO(1461);
    const hy = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function Vy(OO) {
      let {
        privacy: yO,
        setVisibility: EO
      } = OO;
      const {
        t: LO
      } = (0, DO.B)(), zO = (0, By.f)(yO), nO = (0, kO.useMemo)((() => dy.map((OO => ({
        value: OO,
        label: LO(XO[OO])
      })))), [LO]);
      return (0, oO.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, oO.jsx)(Qy.c, {
          children: LO("homePage:profilePrivacy")
        }), (0, oO.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: ny.map((OO => {
            var yO;
            return (0, oO.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, oO.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: LO(hy[OO])
              }), (0, oO.jsx)(Hy.c, {
                options: nO,
                value: null !== (yO = null === zO || void 0 === zO ? void 0 : zO[OO]) && void 0 !== yO ? yO : null,
                onChange: yO => {
                  EO(OO, yO)
                },
                ariaLabel: LO(hy[OO])
              })]
            }, OO)
          }))
        })]
      })
    }

    function ty(OO) {
      let {
        privacy: yO,
        setVisibility: EO
      } = OO;
      const {
        t: LO
      } = (0, DO.B)(), zO = (0, kO.useMemo)((() => new By.c), []);
      (0, kO.useEffect)((() => {
        zO.set(yO)
      }), [zO, yO]);
      const nO = (0, kO.useRef)(EO);
      nO.current = EO;
      const dO = (0, kO.useRef)(null);
      return (0, kO.useEffect)((() => () => {
        var OO;
        null === (OO = dO.current) || void 0 === OO || OO.tearDownNotification()
      }), []), (0, oO.jsxs)(sO.b, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var OO;
          null === (OO = dO.current) || void 0 === OO || OO.tearDownNotification(), dO.current = MO.NotificationProvider.showCustomPopup({
            body: (0, oO.jsx)(Vy, {
              privacy: zO,
              setVisibility: (OO, yO) => {
                nO.current(OO, yO)
              }
            })
          })
        },
        children: [(0, oO.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, oO.jsx)(jO.c, {
            name: "lock"
          })
        }), (0, oO.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, oO.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: LO("homePage:profilePrivacy")
          }), (0, oO.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: LO("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, oO.jsx)(jO.c, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    EO(9043);
    var gy = EO(6180),
      wy = EO(9055),
      by = EO(9069),
      Dy = EO(7055),
      Uy = EO(4976);
    const Ry = 6;

    function Ky() {
      const {
        t: OO
      } = (0, DO.B)(), {
        userContext: yO
      } = (0, wO.d)(), EO = (0, Uy.E)(yO);
      if (null === EO || 0 === EO.items.length) return null;
      const kO = (0, by.b)(EO.items),
        LO = function(OO) {
          return OO.items.filter((OO => OO.isNew)).length
        }(EO) > 0;
      return (0, oO.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, oO.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, oO.jsx)(gy.d, {}), OO("metaInventory:title")]
        }), (0, oO.jsxs)(fO.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Dy.b,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, oO.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: kO.slice(0, Ry).map((OO => (0, oO.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, oO.jsx)(wy.e, {
                item: OO.items[0]
              }), OO.items.length > 1 && (0, oO.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", OO.items.length]
              })]
            }, OO.key)))
          }), (0, oO.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [LO && (0, oO.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: OO("metaInventory:new")
            }), OO("metaInventory:seeAll"), (0, oO.jsx)(jO.c, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function cy(OO, yO, EO, LO) {
      const [zO, nO] = (0, kO.useState)(null), [dO, BO] = (0, kO.useState)(yO);
      dO !== yO && (BO(yO), nO(null));
      const HO = (0, kO.useRef)({}),
        hO = (0, kO.useRef)(0),
        VO = (0, kO.useRef)(null),
        tO = (0, kO.useRef)({}),
        gO = (0, kO.useRef)(!0);
      (0, kO.useEffect)((() => (gO.current = !0, () => {
        gO.current = !1
      })), []);
      const wO = (0, kO.useCallback)(((OO, yO, EO) => {
          nO((kO => {
            const LO = (null === kO || void 0 === kO ? void 0 : kO.userContext) === OO ? kO.bySection : {};
            return {
              userContext: OO,
              bySection: {
                ...LO,
                [yO]: EO
              }
            }
          }))
        }), []),
        bO = (0, kO.useCallback)(((yO, EO) => {
          var kO;
          const zO = ++hO.current;
          HO.current[yO] = zO, wO(OO, yO, EO);
          const nO = () => HO.current[yO] === zO;
          tO.current[yO] = (null !== (kO = tO.current[yO]) && void 0 !== kO ? kO : Promise.resolve()).then((() => QO.d.setProfileVisibility(OO, yO, EO))).then((() => {
            var kO;
            const zO = (null === (kO = VO.current) || void 0 === kO ? void 0 : kO.userContext) === OO ? VO.current.bySection : {};
            VO.current = {
              userContext: OO,
              bySection: {
                ...zO,
                [yO]: EO
              }
            }, nO() && LO()
          }), (EO => {
            if (console.error("Failed to set profile visibility", yO, EO), nO()) {
              var kO;
              if (gO.current) wO(OO, yO, (() => {
                var EO;
                return (null === (EO = VO.current) || void 0 === EO ? void 0 : EO.userContext) === OO ? VO.current.bySection[yO] : void 0
              })()), MO.NotificationProvider.showAlertPopup({
                title: null !== (kO = null === EO || void 0 === EO ? void 0 : EO.errorMessageForUser) && void 0 !== kO ? kO : "general:error",
                confirmText: "general:ok"
              });
              LO().then((EO => {
                EO && gO.current && nO() && wO(OO, yO, void 0)
              }))
            }
          }))
        }), [OO, LO, wO]);
      return {
        privacy: (0, kO.useMemo)((() => {
          if (null === EO) return null;
          const yO = {
              ...EO
            },
            kO = (null === zO || void 0 === zO ? void 0 : zO.userContext) === OO ? zO.bySection : {};
          for (const [OO, EO] of Object.entries(kO)) void 0 !== EO && (yO[OO] = EO);
          return yO
        }), [EO, zO, OO]),
        setVisibility: bO
      }
    }
    var Fy = EO(6423),
      fy = EO(1235),
      Gy = EO(2436),
      Zy = EO(4802),
      vy = EO(2492),
      Jy = EO(6127),
      py = EO(92),
      my = EO(6534),
      jy = EO(1238);
    const sy = [vO],
      oy = (0, RO.b)() ? (0, kO.lazy)((() => jy.b ? Promise.all([EO.e(303), EO.e(334), EO.e(302), EO.e(314), EO.e(337), EO.e(335), EO.e(186)]).then((() => EO(54340))) : Promise.all([EO.e(303), EO.e(334), EO.e(302), EO.e(314), EO.e(337), EO.e(345), EO.e(209)]).then((() => EO(54360))))) : null;

    function iy(OO) {
      var yO;
      let {
        profile: EO
      } = OO;
      const {
        t: kO,
        selectedLanguage: LO
      } = (0, DO.B)();
      let nO = kO("homePage:profileUnknown");
      if (EO.lastOnline) {
        const OO = (0, DO.q)(LO.code, "homePage:profileTimeAgo");
        nO = kO("homePage:profileTimeAgo", {
          time: (0, zO.W)(OO, EO.lastOnline, Date.now())
        })
      }
      let dO = kO("homePage:profileUnknown");
      EO.accountCreatedAt && (dO = new Date(EO.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const BO = null !== (yO = EO.matchesPlayed) && void 0 !== yO ? yO : 0;
      return (0, oO.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== EO.timePlayedHidden && (0, oO.jsx)(iO, {
          tone: "indigo",
          icon: "hourglass",
          label: kO("homePage:profileTimePlayed"),
          value: (0, Zy.c)(EO.totalPlayMinutes)
        }), (0, oO.jsx)(iO, {
          tone: "teal",
          icon: "wifi",
          label: kO("homePage:profileLastOnline"),
          value: nO
        }), (0, oO.jsx)(iO, {
          tone: "pink",
          icon: "calendar",
          label: kO("homePage:profileJoined"),
          value: dO
        }), BO > 0 && (0, oO.jsx)(iO, {
          tone: "orange",
          icon: "swords",
          label: kO("homePage:profileMatchesPlayed"),
          value: BO.toLocaleString()
        })]
      })
    }

    function ly() {
      var OO, yO, EO, RO;
      const {
        t: vO
      } = (0, DO.B)(), pO = (0, fO.useNavigatePreserveSearch)(), sO = (0, tO.m)(), {
        playerName: iO,
        playerUrlName: TO
      } = (0, LO.z)(), uO = (0, LO.s)(), qO = (0, nO.e)(uO.pathname), xO = qO && ("urlId" in qO ? `urlId:${qO.urlId}` : `name:${qO.lowerCaseName}`), NO = (0, kO.useRef)(xO);
      NO.current = xO;
      const {
        userContext: YO,
        isUserContextUpdating: XO
      } = (0, wO.d)(), aO = (0, kO.useRef)(null), PO = (0, kO.useRef)(null), rO = (0, kO.useRef)(null), WO = (0, kO.useRef)(!1), AO = (0, kO.useRef)(null), eO = (0, kO.useRef)((0, zO.Pb)(sy)), [SO, MO] = (0, kO.useState)((() => {
        const OO = qO && ZO.b.peek(YO, qO);
        return OO ? {
          status: "loaded",
          profile: OO,
          playerKey: xO
        } : {
          status: "loading"
        }
      })), [Oy, yy] = (0, kO.useState)(0);
      (0, kO.useEffect)(GO.g, []), (0, kO.useEffect)((() => {
        Gy.gameBridge.send("leaveGame", {
          reloadPath: null
        }), fy.c.close({
          gameState: "landingPage"
        })
      }), [uO.key]);
      const Ey = () => {
        const OO = (0, fO.getPreviousLocation)();
        null === OO || OO.startsWith("/play") ? (0, fO.navigateToHomePage)() : pO(-1)
      };
      (0, my.b)(Ey), (0, kO.useEffect)((() => {
        var OO;
        if (XO) return;
        if (!qO) return void MO({
          status: "notFound",
          playerKey: xO
        });
        const yO = "urlId" in qO && (null === (OO = PO.current) || void 0 === OO ? void 0 : OO.urlId) === qO.urlId && rO.current === YO;
        if (yO && WO.current) return;
        const EO = yO ? null : ZO.b.peek(YO, qO);
        let kO = !1;
        const LO = OO => "loaded" === OO.status && (OO.playerKey === xO || "urlId" in qO && OO.profile.urlId === qO.urlId);
        return EO ? (rO.current = YO, WO.current = !1, MO({
          status: "loaded",
          profile: EO,
          playerKey: xO
        }), ZO.b.invalidate(qO)) : MO((OO => LO(OO) ? OO : {
          status: "loading"
        })), async function(OO, yO) {
          if ("lowerCaseName" in yO && yO.lowerCaseName.length > BO.i) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await QO.d.getPlayerProfile(OO, yO, VO)
            }
          } catch (EO) {
            return (0, hO.c)(EO) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", EO), {
              status: "failed"
            })
          }
        }(YO, qO).then((OO => {
          kO || ("loaded" === OO.status && (rO.current = YO, WO.current = !0), MO((yO => "failed" === OO.status && LO(yO) ? yO : {
            ...OO,
            playerKey: xO
          })))
        })), () => {
          kO = !0
        }
      }), [XO, xO, YO, Oy]);
      const Ly = "loading" === SO.status || SO.playerKey === xO || "loaded" === SO.status && !!qO && "urlId" in qO && SO.profile.urlId === qO.urlId ? SO : {
          status: "loading"
        },
        zy = "loaded" === Ly.status ? Ly.profile : null,
        ny = "loading" === Ly.status ? null : function(OO) {
          if ("loaded" === OO.status) {
            const {
              profile: yO
            } = OO;
            return (0, HO.U)({
              urlId: yO.urlId,
              name: yO.player.name,
              ranks: yO.player.ranks,
              socialLinks: yO.socialLinks
            })
          }
          return "notFound" === OO.status ? (0, HO.$)() : null
        }(Ly),
        dy = null !== zy && void 0 !== zy && zy.urlId ? (0, nO.i)({
          urlId: zy.urlId,
          name: zy.player.name
        }) : null;
      (0, gO.e)(dy);
      const By = null !== zy && void 0 !== zy && zy.player.cosmetics.profileEffect ? JO.c[zy.player.cosmetics.profileEffect] : void 0,
        Hy = null !== zy && !XO && YO.getPlayerName().toLowerCase() === zy.player.name.toLowerCase(),
        Qy = (0, vy.e)(null === zy || void 0 === zy ? void 0 : zy.player.name),
        hy = Hy && YO.playerHasRank("youtuber");
      PO.current = zy;
      const Vy = (0, kO.useCallback)((() => {
          if (!qO) return Promise.resolve(!1);
          ZO.b.invalidate(qO);
          const OO = ZO.b.get(YO, qO).then((yO => {
            const EO = AO.current;
            return EO && EO !== OO ? EO : NO.current === xO && (WO.current = !0, MO({
              status: "loaded",
              profile: yO,
              playerKey: xO
            }), !0)
          })).catch((yO => {
            console.error("Failed to refresh user profile", yO);
            const EO = AO.current;
            return !(!EO || EO === OO) && EO
          }));
          return AO.current = OO, OO
        }), [xO, YO]),
        gy = (0, kO.useMemo)((() => function(OO) {
          return null !== OO && void 0 !== OO && OO.privacy ? OO.privacy : void 0 === (null === OO || void 0 === OO ? void 0 : OO.playDaysVisibility) ? null : {
            playDays: OO.playDaysVisibility
          }
        }(zy)), [zy]),
        {
          privacy: wy,
          setVisibility: by
        } = cy(YO, null !== (OO = null === zy || void 0 === zy ? void 0 : zy.player.name) && void 0 !== OO ? OO : null, gy, Vy),
        Dy = (0, kO.useCallback)((OO => {
          by("playDays", OO)
        }), [by]);
      (0, IO.j)(Hy ? zy : null, YO, Vy);
      const Uy = (0, kO.useCallback)((() => {
        var OO;
        const yO = PO.current;
        return !(!yO || null === (OO = aO.current) || void 0 === OO || !OO.isReady()) && (aO.current.setAllCosmetics(yO.player.cosmetics), !0)
      }), []);
      return (0, kO.useEffect)((() => {
        if (!zy) return;
        let OO, yO = !1;
        const EO = () => {
          yO || Uy() || (OO = setTimeout(EO, 100))
        };
        return EO(), () => {
          yO = !0, clearTimeout(OO)
        }
      }), [zy, Uy]), (0, oO.jsxs)("div", {
        className: mO()("PlayerProfile", {
          PlayerProfilePortrait: sO
        }),
        children: [ny && (0, oO.jsx)(dO.d, {
          meta: ny
        }), (0, oO.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [By && (0, oO.jsx)(By, {}), !By && (0, oO.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${eO.current})`
            }
          })]
        }), (0, oO.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, oO.jsx)(FO.c, {
            onClick: Ey,
            children: vO("general:back")
          }), zy && !XO && !Hy && py.featureFlags.useSocialFeatures && (0, oO.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, oO.jsx)(Jy.c, {
              playerName: zy.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === Ly.status && (0, oO.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, oO.jsx)(cO.d, {})
        }), ("notFound" === Ly.status || "failed" === Ly.status) && (0, oO.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, oO.jsx)(jO.c, {
            name: "face-dizzy"
          }), (0, oO.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === Ly.status ? vO("socialBar:playerNotFound", {
              playerName: null !== TO && void 0 !== TO ? TO : iO
            }) : vO("playerProfile:loadFailed")
          }), "failed" === Ly.status && (0, oO.jsx)(FO.d, {
            onClick: () => {
              yy((OO => OO + 1))
            },
            children: vO("general:tryAgain")
          })]
        }), zy && (0, oO.jsxs)("div", {
          className: mO()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== oy
          }),
          children: [(0, oO.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, oO.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, oO.jsx)(bO.b, {
                text: (0, UO.r)(zy.player.ranks, zy.player.name, zy.player.nameColour),
                friendBadgeFor: Qy ? zy.player.name : void 0
              })
            }), (0, oO.jsx)("div", {
              className: mO()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (yO = zy.player.cosmetics.back) && void 0 !== yO ? yO : "back_none")
              }),
              children: (0, oO.jsx)(kO.Suspense, {
                fallback: (0, oO.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, oO.jsx)(cO.d, {})
                }),
                children: (0, oO.jsx)(GO.b, {
                  ref: aO,
                  onReady: () => {
                    Uy()
                  }
                })
              })
            })]
          }), (0, oO.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, oO.jsx)(iy, {
              profile: zy
            }), (0, oO.jsx)(ky, {
              profileTags: zy.profileTags
            }), Hy && (0, oO.jsx)(Ky, {}), void 0 !== zy.playDays && (0, oO.jsx)(CO, {
              playDays: zy.playDays,
              hidden: !0 === zy.playDaysHidden,
              extraPlayedDay: Hy && void 0 !== zy.playDaysVisibility ? (0, Fy.e)(zy.player.name) : null,
              visibility: null !== (EO = null === wy || void 0 === wy ? void 0 : wy.playDays) && void 0 !== EO ? EO : null,
              onVisibilityChange: Dy,
              userContext: YO,
              ownStreak: Hy ? zy : null,
              streakSaveWaitMs: Hy && null !== (RO = zy.streakSaveWaitMs) && void 0 !== RO ? RO : 0,
              lastInGameDays: Hy ? (0, Fy.d)(zy.player.name) : null,
              onStreakSaved: Vy
            }, zy.player.name), oy && (0, oO.jsx)(kO.Suspense, {
              fallback: null,
              children: (0, oO.jsx)(oy, {
                player: zy.player,
                isOwnProfile: Hy
              })
            }), (zy.socialLinks.length > 0 || hy) && (0, oO.jsx)(lO.d, {
              socialLinks: zy.socialLinks,
              editable: hy,
              userContext: YO,
              onLinksUpdated: Vy
            }), (0, oO.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, oO.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: vO("homePage:profileReleasedGames")
              }), 0 === zy.releasedGames.length && (0, oO.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: vO("homePage:profileNoReleasedGames")
              }), zy.releasedGames.length > 0 && (0, oO.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: zy.releasedGames.map((OO => (0, oO.jsx)(KO.d, {
                  source: {
                    type: "preview",
                    preview: OO
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, OO.schematicId)))
              })]
            }), Hy && void 0 !== zy.privacy && null !== wy && (0, oO.jsx)(ty, {
              privacy: wy,
              setVisibility: by
            })]
          })]
        })]
      })
    }
  },
  37804: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => DO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(6601),
      nO = EO(1358),
      dO = EO(1674),
      BO = EO(1768),
      HO = EO(1812),
      QO = EO(1631),
      hO = EO(4206),
      VO = EO(1431),
      tO = EO(1265);
    const gO = {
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

    function wO(OO) {
      let {
        platform: yO
      } = OO;
      const EO = "youtube" === yO;
      return (0, tO.jsxs)("span", {
        className: LO()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: EO
        }),
        children: [EO && (0, tO.jsx)(hO.d, {
          variant: "white"
        }), !EO && (0, tO.jsx)(dO.c, {
          name: gO[yO].icon,
          kit: "brands"
        })]
      })
    }

    function bO(OO) {
      let {
        platform: yO,
        link: EO,
        editable: kO,
        userContext: LO,
        onLinksUpdated: hO
      } = OO;
      const {
        t: bO
      } = (0, nO.B)(), DO = gO[yO];
      if (!EO && !kO) return null;

      function UO() {
        var OO;
        if (!LO || !hO) return;
        QO.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: DO.name
            }
          },
          prefixText: zO.s[yO],
          placeholderText: "playBloxd",
          initialValue: null !== (OO = null === EO || void 0 === EO ? void 0 : EO.handle) && void 0 !== OO ? OO : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: EO ? "general:remove" : void 0
        }).getResult().then((async OO => {
          if ("notificationTornDown" !== OO && null !== OO) try {
            "submit" === OO.type ? await HO.d.setSocialLink(LO, yO, OO.value) : await HO.d.clearSocialLink(LO, yO), hO()
          } catch (EO) {
            console.error("Failed to update social link", EO), QO.NotificationProvider.showAlertPopup({
              title: EO.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (EO) {
        const OO = `@${EO.handle}`;
        return (0, tO.jsxs)(VO.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": DO.color
          },
          href: EO.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, tO.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, tO.jsx)(wO, {
              platform: yO
            }), (0, tO.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, tO.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: OO
              })
            })]
          }), kO && (0, tO.jsx)(VO.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, BO.gb)({
              stopPropagation: !0
            }),
            onClick: OO => {
              OO.stopPropagation(), OO.preventDefault(), UO()
            },
            children: (0, tO.jsx)(dO.c, {
              name: "pen-to-square"
            })
          }), !kO && (0, tO.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, tO.jsx)(dO.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, tO.jsxs)(VO.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": DO.color
        },
        ...(0, BO.gb)(),
        onClick: () => {
          UO()
        },
        children: [(0, tO.jsx)(wO, {
          platform: yO
        }), (0, tO.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, tO.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: DO.name
          }), (0, tO.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: bO("homePage:profileSocialLinkAdd")
          })]
        }), (0, tO.jsx)(VO.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, tO.jsx)(dO.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function DO(OO) {
      let {
        socialLinks: yO,
        editable: EO = !1,
        userContext: kO,
        onLinksUpdated: LO
      } = OO;
      if (!EO && 0 === yO.length) return null;
      const nO = new Map(yO.map((OO => [OO.platform, OO]))),
        dO = EO ? zO.q : yO.map((OO => OO.platform));
      return (0, tO.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, tO.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: dO.map((OO => (0, tO.jsx)(bO, {
            platform: OO,
            link: nO.get(OO),
            editable: EO,
            userContext: kO,
            onLinksUpdated: LO
          }, OO)))
        })
      })
    }
  },
  40989: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      f: () => zO
    });
    var kO = EO(58);
    class LO {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(OO) {
        if (OO !== this.value) {
          this.value = OO;
          for (const OO of this.listeners) OO()
        }
      }
      claim(OO) {
        return this.set(OO), () => {
          this.value === OO && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function zO(OO) {
      const [yO, EO] = (0, kO.useState)((() => OO.get()));
      return (0, kO.useEffect)((() => (EO(OO.get()), OO.subscribe((() => {
        EO(OO.get())
      })))), [OO]), yO
    }
  },
  9043: () => {},
  9052: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);