export const id = 162;
export const ids = [162];
export const modules = {
  9334: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      e: () => VY
    });
    var lY = bY(4801),
      HY = bY(3928),
      vY = bY(4960),
      qY = bY(1418);

    function BY(YY) {
      let {
        item: QY
      } = YY;
      if ("giftVoucher" === QY.kind) {
        const YY = (0, lY.b)(QY.pack);
        return null === YY ? null : (0, qY.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: YY,
          alt: "",
          draggable: !1
        })
      }
      const bY = function(YY) {
        switch (YY.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: YY.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: YY.currency, amount: YY.amount
            };
          default:
            return null
        }
      }(QY);
      return null === bY ? null : (0, qY.jsx)(vY.c, {
        reward: bY
      })
    }

    function VY(YY, QY) {
      switch (YY.kind) {
        case "giftVoucher":
          return {
            title: (0, HY.h)(YY.pack), detail: QY("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: QY("metaInventory:xpBoostTitle", {
              multiplier: YY.multiplier
            }), detail: QY("metaInventory:xpBoostDetail", {
              minutes: YY.minutes
            })
          };
        case "gameGold":
          return {
            title: QY(`metaInventory:goldTitle_${YY.currency}`, {
              amount: YY.amount
            }), detail: QY(`metaInventory:goldArrives_${YY.currency}`)
          }
      }
    }
  },
  9343: (YY, QY, bY) => {
    function lY(YY) {
      switch (YY.kind) {
        case "giftVoucher":
          return `voucher:${YY.pack}`;
        case "xpBoost":
          return `boost:${YY.multiplier}:${YY.minutes}`;
        case "gameGold":
          return `gold:${YY.currency}:${YY.amount}`
      }
    }

    function HY(YY) {
      const QY = new Map;
      for (const HY of YY) {
        var bY;
        const YY = lY(HY);
        QY.set(YY, [...null !== (bY = QY.get(YY)) && void 0 !== bY ? bY : [], HY])
      }
      return [...QY.entries()].map((YY => {
        let [QY, bY] = YY;
        return {
          key: QY,
          items: [...bY].sort(((YY, QY) => {
            var bY, lY;
            return (null !== (bY = YY.expiresAt) && void 0 !== bY ? bY : 1 / 0) - (null !== (lY = QY.expiresAt) && void 0 !== lY ? lY : 1 / 0) || YY.createdAt - QY.createdAt
          }))
        }
      }))
    }
    bY.d(QY, {
      b: () => HY
    })
  },
  41309: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => uQ
    });
    var lY = bY(64),
      HY = bY(1976),
      vY = bY(446),
      qY = bY(765),
      BY = bY(2057),
      VY = bY(1577),
      yY = bY(1993),
      pY = bY(1956),
      ZY = bY(5252);
    const fY = {
      retries: 2,
      minTimeout: 2e3
    };
    var CY = bY(1436),
      oY = bY(2051),
      FY = bY(1440),
      xY = bY(2503),
      KY = bY(1517),
      eY = bY(425),
      DY = bY(4347),
      GY = bY(6173),
      AY = bY(1914),
      LY = bY(1900),
      mY = bY(1968),
      PY = bY(4710),
      rY = bY(4757),
      jY = bY(9325),
      cY = bY(3937),
      hY = bY(1391),
      wY = bY.n(hY),
      dY = bY(1813),
      gY = bY(1587),
      zY = bY(1418);

    function iY(YY) {
      let {
        icon: QY,
        label: bY,
        value: lY,
        tone: HY
      } = YY;
      return (0, zY.jsxs)(gY.c, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${HY}`,
        children: [(0, zY.jsx)(dY.e, {
          name: QY,
          className: "PlayerProfileStatIcon"
        }), (0, zY.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, zY.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: bY
          }), (0, zY.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: lY
          })]
        })]
      })
    }
    var uY = bY(38123),
      OY = bY(6608);
    var WY = bY(5223),
      tY = bY(1792),
      EY = bY(6709),
      UY = bY(6717),
      NY = bY(6702);

    function IY(YY, QY, bY) {
      const lY = [];
      for (let HY = bY - (0, OY.x)(bY); HY + OY.e > QY; HY -= OY.e) {
        const vY = [];
        for (let lY = HY; lY < HY + OY.e; lY++) vY.push(lY < QY || lY > bY ? null : {
          day: lY,
          played: YY.has(lY)
        });
        lY.push({
          start: HY,
          days: vY
        })
      }
      return lY
    }
    const sY = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function nY(YY) {
      return YY instanceof HTMLElement && void 0 !== YY.dataset.day ? {
        element: YY,
        day: Number(YY.dataset.day)
      } : null
    }
    const MY = (0, lY.memo)((function(YY) {
        var QY, bY, HY, qY;
        let {
          playDays: BY,
          hidden: VY,
          extraPlayedDay: yY,
          visibility: pY,
          onVisibilityChange: ZY,
          userContext: fY,
          ownStreak: CY,
          streakSaveWaitMs: oY,
          lastInGameDays: FY,
          onStreakSaved: xY
        } = YY;
        const {
          t: eY,
          selectedLanguage: DY
        } = (0, KY.B)(), [GY, AY] = (0, lY.useState)("last12Months"), [LY, mY] = (0, lY.useState)(null), [PY, rY] = (0, lY.useState)(null), {
          played: jY,
          lastDay: cY
        } = (0, lY.useMemo)((() => {
          const YY = new Set((0, OY.t)(BY));
          return null !== yY && YY.add(yY), {
            played: YY,
            lastDay: Math.max((0, OY.p)(), ...YY)
          }
        }), [BY, yY]), hY = (0, lY.useMemo)((() => new Set(null === CY || void 0 === CY ? void 0 : CY.savedPlayDays)), [null === CY || void 0 === CY ? void 0 : CY.savedPlayDays]), dY = (0, lY.useMemo)((() => new Set(null === CY || void 0 === CY ? void 0 : CY.frozenPlayDays)), [null === CY || void 0 === CY ? void 0 : CY.frozenPlayDays]), iY = null !== (QY = null === CY || void 0 === CY ? void 0 : CY.streakSavePrice) && void 0 !== QY ? QY : null, uY = null !== (bY = null === CY || void 0 === CY ? void 0 : CY.streakFreezePrice) && void 0 !== bY ? bY : null, MY = null !== iY, aY = (0, lY.useMemo)((() => {
          if (!MY) return null;
          const YY = function(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let lY = QY - 1; lY >= QY - bY; lY--)
              if (!YY.has(lY)) return YY.has(lY - 1) ? lY : null;
            return null
          }(new Set((0, OY.t)(BY)), cY);
          return null !== YY && null !== FY && YY >= FY.first && YY <= FY.last ? null : YY
        }), [MY, BY, cY, FY]), XY = null !== aY || null !== uY, [TY, RY] = (0, lY.useState)(0), SY = (0, lY.useMemo)((() => {
          var YY;
          const QY = null === FY ? null : null !== (YY = FY.endedAt) && void 0 !== YY ? YY : Date.now(),
            bY = Math.max(Date.now() + oY, null === QY ? 0 : QY + 3e5);
          return bY > Date.now() ? bY : null
        }), [oY, FY, BY, TY]);
        (0, lY.useEffect)((() => {
          if (null === SY || !XY) return;
          const YY = setTimeout((() => {
            xY().finally((() => {
              RY((YY => YY + 1))
            }))
          }), SY - Date.now());
          return () => {
            clearTimeout(YY)
          }
        }), [SY, XY, xY]);
        const JY = (0, lY.useCallback)(((YY, QY) => {
            rY(null === YY ? null : {
              refusal: YY,
              day: QY
            })
          }), []),
          [kY, YQ] = (0, lY.useState)(null),
          QQ = null === PY || null === aY || PY.day !== aY && "dayChanged" !== PY.refusal || "inGame" === PY.refusal && null === SY ? null : PY.refusal,
          bQ = (0, OY.y)(cY),
          {
            weeks: lQ,
            daysPlayed: HQ,
            streak: vQ
          } = (0, lY.useMemo)((() => {
            const {
              first: YY,
              last: QY
            } = (0, OY.n)(GY, cY);
            let bY = 0;
            for (const lY of jY) lY >= YY && lY <= QY && !dY.has(lY) && bY++;
            return {
              weeks: IY(jY, YY, QY),
              daysPlayed: bY,
              streak: (0, OY.l)(jY, cY)
            }
          }), [jY, cY, GY, dY]),
          qQ = (0, lY.useMemo)((() => {
            const YY = [{
              value: "last12Months",
              label: eY("homePage:profileDaysPlayedLast12Months")
            }];
            for (let QY = bQ; QY >= OY.i; QY--) YY.push({
              value: String(QY),
              label: String(QY)
            });
            return YY
          }), [bQ, eY]),
          BQ = (0, lY.useMemo)((() => new Intl.DateTimeFormat(DY.code, {
            month: "short",
            timeZone: "UTC"
          })), [DY.code]),
          VQ = (0, lY.useMemo)((() => OY.z.map((YY => ({
            value: YY,
            label: eY(sY[YY])
          })))), [eY]),
          yQ = (0, lY.useCallback)((YY => {
            if ("mouse" !== YY.pointerType) return;
            const QY = nY(YY.target),
              bY = YY.target === YY.currentTarget || YY.target instanceof HTMLElement && YY.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === QY && bY || mY(QY)
          }), []),
          pQ = (0, lY.useCallback)((YY => {
            "mouse" === YY.pointerType && mY(null)
          }), []),
          ZQ = (0, lY.useCallback)((YY => {
            mY(nY(YY.target))
          }), []),
          fQ = (0, lY.useCallback)((() => {
            mY(null)
          }), []);
        return (0, zY.jsxs)(gY.c, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [VY && (0, zY.jsxs)(zY.Fragment, {
            children: [(0, zY.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: eY("homePage:profileDaysPlayed")
            }), (0, zY.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: eY("homePage:profileDaysPlayedHidden")
            })]
          }), !VY && (0, zY.jsxs)(zY.Fragment, {
            children: [(0, zY.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, zY.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === HQ ? eY("homePage:profileDaysPlayedCountOne") : eY("homePage:profileDaysPlayedCount", {
                  count: HQ.toLocaleString(DY.code)
                })
              }), vQ > 0 && (0, zY.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: eY("homePage:profileDaysPlayedStreak", {
                  count: vQ.toLocaleString(DY.code)
                })
              }), (null !== iY || null !== uY) && (0, zY.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== aY && null !== iY && (0, zY.jsx)(UY.c, {
                  day: aY,
                  today: cY,
                  played: jY,
                  price: iY,
                  disabled: null !== SY,
                  userContext: fY,
                  onSaved: xY,
                  onError: JY
                }), null !== uY && (0, zY.jsx)(NY.e, {
                  held: null !== (HY = null === CY || void 0 === CY ? void 0 : CY.streakFreezes) && void 0 !== HY ? HY : 0,
                  price: uY,
                  disabled: null !== SY,
                  userContext: fY,
                  onBought: xY,
                  onError: YQ
                })]
              }), (0, zY.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, zY.jsx)(WY.d, {
                  options: qQ,
                  value: null !== (qY = qQ.find((YY => YY.value === String(GY)))) && void 0 !== qY ? qY : qQ[0],
                  onChange: YY => {
                    mY(null), AY("last12Months" === YY.value ? "last12Months" : Number(YY.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== pY && (0, zY.jsx)(WY.d, {
                  options: VQ,
                  value: pY,
                  label: eY("homePage:profileVisibility"),
                  onChange: YY => {
                    YY.value !== pY && ZY(YY.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, zY.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: yQ,
              onPointerLeave: pQ,
              onClick: ZQ,
              children: lQ.map((YY => {
                let {
                  start: QY,
                  days: bY
                } = YY;
                const lY = function(YY) {
                  for (const QY of YY)
                    if (null !== QY && 1 === new Date(QY.day * vY.i).getUTCDate()) return QY.day;
                  return null
                }(bY);
                return (0, zY.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, zY.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === lY ? null : BQ.format(lY * vY.i)
                  }), bY.map(((YY, QY) => (0, zY.jsx)("div", {
                    className: wY()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === YY || void 0 === YY ? void 0 : YY.played,
                      PlayerProfilePlayGraphSaved: null !== YY && hY.has(YY.day),
                      PlayerProfilePlayGraphFrozen: null !== YY && dY.has(YY.day),
                      PlayerProfilePlayGraphOutside: null === YY,
                      PlayerProfilePlayGraphShown: null !== YY && YY.day === (null === LY || void 0 === LY ? void 0 : LY.day)
                    }),
                    "data-day": null === YY ? void 0 : YY.day
                  }, QY)))]
                }, QY)
              }))
            }), null !== LY && (0, zY.jsx)(tY.h, {
              reference: LY.element,
              placement: "top",
              className: "",
              onPressOutside: fQ,
              children: dY.has(LY.day) ? eY("streakSave:frozenDay", {
                day: (0, EY.e)(DY.code, LY.day)
              }) : hY.has(LY.day) ? eY("streakSave:savedDay", {
                day: (0, EY.e)(DY.code, LY.day)
              }) : (0, EY.e)(DY.code, LY.day)
            }), null !== QQ && (0, zY.jsx)(UY.d, {
              refusal: QQ
            }), null === QQ && null !== kY && (0, zY.jsx)(UY.d, {
              refusal: kY
            }), null === QQ && null === kY && XY && null !== SY && (0, zY.jsx)(UY.f, {})]
          })]
        })
      })),
      aY = {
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
      XY = (Object.keys(aY), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function TY(YY) {
      if ("string" !== typeof YY) return null;
      const QY = YY.indexOf(":"),
        bY = YY.slice(0, QY),
        lY = YY.slice(QY + 1);
      return QY <= 0 || ! function(YY) {
        return "string" === typeof YY && Object.prototype.hasOwnProperty.call(aY, YY)
      }(bY) || ! function(YY) {
        return "string" === typeof YY && XY.test(YY)
      }(lY) ? null : {
        family: bY,
        month: lY
      }
    }

    function RY(YY) {
      return null !== TY(YY)
    }

    function SY(YY) {
      return aY[TY(YY).family]
    }

    function JY(YY) {
      const [QY, bY] = YY.split("-").map(Number);
      return Date.UTC(QY, bY - 1, 1)
    }
    var kY = bY(1776),
      YQ = bY(4787);
    const QQ = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function bQ() {
      const {
        t: YY,
        selectedLanguage: QY
      } = (0, KY.B)(), bY = (0, lY.useMemo)((() => new Intl.DateTimeFormat(QY.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [QY.code]);
      return QY => {
        const {
          month: lY
        } = TY(QY);
        return YY(SY(QY).nameKey, {
          month: bY.format(JY(lY))
        })
      }
    }

    function lQ(YY) {
      var QY;
      let {
        profileTags: bY
      } = YY;
      const {
        t: lY
      } = (0, KY.B)(), HY = bQ(), vY = null !== (QY = null === bY || void 0 === bY ? void 0 : bY.tags.filter(RY)) && void 0 !== QY ? QY : [];
      return bY && 0 !== vY.length ? (0, zY.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, zY.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: lY("homePage:profileTagsTitle")
        }), (0, zY.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: vY.map((YY => {
            const QY = HY(YY);
            return (0, zY.jsx)("button", {
              type: "button",
              className: wY()("PlayerProfileTag", QQ[SY(YY).rarity]),
              onClick: () => {
                var QY;
                kY.NotificationProvider.showCustomPopup({
                  body: (0, zY.jsx)(vQ, {
                    tag: YY,
                    holders: bY.holders[YY],
                    detail: null === (QY = bY.details) || void 0 === QY ? void 0 : QY[YY]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: QY
            }, YY)
          }))
        })]
      }) : null
    }
    const HQ = {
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

    function vQ(YY) {
      let {
        tag: QY,
        holders: bY,
        detail: lY
      } = YY;
      const {
        t: HY
      } = (0, KY.B)(), vY = bQ(), {
        rarity: qY,
        descriptionKey: BY
      } = SY(QY), VY = function(YY) {
        const {
          t: QY
        } = (0, KY.B)();
        if (!YY) return null;
        const bY = [];
        void 0 !== YY.place && bY.push(QY("homePage:profileTagDetailPlace", {
          place: YY.place
        }));
        const lY = void 0 !== YY.team ? HQ[YY.team] : void 0;
        return lY && (bY.push(QY(lY.team)), void 0 !== YY.teamWon && bY.push(QY(YY.teamWon ? lY.won : lY.lost))), bY.length > 0 ? bY.join(" \xb7 ") : null
      }(lY);
      let yY = null;
      return 1 === bY ? yY = HY("homePage:profileTagOnlyHolder") : void 0 !== bY && (yY = HY("homePage:profileTagHolders", {
        count: bY
      })), (0, zY.jsxs)("div", {
        className: wY()("PlayerProfileTagDetail", QQ[qY]),
        children: [(0, zY.jsx)(YQ.b, {
          tier: qY,
          className: "PlayerProfileTagDetailRarity"
        }), (0, zY.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: vY(QY)
        }), (0, zY.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: HY(BY)
        }), null !== VY && (0, zY.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: VY
        }), null !== yY && (0, zY.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: yY
        })]
      })
    }
    const qQ = ["playDays", "timePlayed", "matchesPlayed"],
      BQ = OY.z;
    var VQ = bY(41315),
      yQ = bY(4846),
      pQ = bY(1621);
    const ZQ = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function fQ(YY) {
      let {
        privacy: QY,
        setVisibility: bY
      } = YY;
      const {
        t: HY
      } = (0, KY.B)(), vY = (0, VQ.h)(QY), qY = (0, lY.useMemo)((() => BQ.map((YY => ({
        value: YY,
        label: HY(sY[YY])
      })))), [HY]);
      return (0, zY.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, zY.jsx)(pQ.e, {
          children: HY("homePage:profilePrivacy")
        }), (0, zY.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: qQ.map((YY => {
            var QY;
            return (0, zY.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, zY.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: HY(ZQ[YY])
              }), (0, zY.jsx)(yQ.e, {
                options: qY,
                value: null !== (QY = null === vY || void 0 === vY ? void 0 : vY[YY]) && void 0 !== QY ? QY : null,
                onChange: QY => {
                  bY(YY, QY)
                },
                ariaLabel: HY(ZQ[YY])
              })]
            }, YY)
          }))
        })]
      })
    }

    function CQ(YY) {
      let {
        privacy: QY,
        setVisibility: bY
      } = YY;
      const {
        t: HY
      } = (0, KY.B)(), vY = (0, lY.useMemo)((() => new VQ.e), []);
      (0, lY.useEffect)((() => {
        vY.set(QY)
      }), [vY, QY]);
      const qY = (0, lY.useRef)(bY);
      qY.current = bY;
      const BY = (0, lY.useRef)(null);
      return (0, lY.useEffect)((() => () => {
        var YY;
        null === (YY = BY.current) || void 0 === YY || YY.tearDownNotification()
      }), []), (0, zY.jsxs)(gY.c, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var YY;
          null === (YY = BY.current) || void 0 === YY || YY.tearDownNotification(), BY.current = kY.NotificationProvider.showCustomPopup({
            body: (0, zY.jsx)(fQ, {
              privacy: vY,
              setVisibility: (YY, QY) => {
                qY.current(YY, QY)
              }
            })
          })
        },
        children: [(0, zY.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, zY.jsx)(dY.e, {
            name: "lock"
          })
        }), (0, zY.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, zY.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: HY("homePage:profilePrivacy")
          }), (0, zY.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: HY("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, zY.jsx)(dY.e, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    bY(9320);
    var oQ = bY(6342),
      FQ = bY(9334),
      xQ = bY(9343),
      KQ = bY(7258),
      eQ = bY(5083);
    const DQ = 6;

    function GQ() {
      const {
        t: YY
      } = (0, KY.B)(), {
        userContext: QY
      } = (0, FY.c)(), bY = (0, eQ.A)(QY);
      if (null === bY || 0 === bY.items.length) return null;
      const lY = (0, xQ.b)(bY.items),
        HY = function(YY) {
          return YY.items.filter((YY => YY.isNew)).length
        }(bY) > 0;
      return (0, zY.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, zY.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, zY.jsx)(oQ.d, {}), YY("metaInventory:title")]
        }), (0, zY.jsxs)(mY.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: KQ.c,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, zY.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: lY.slice(0, DQ).map((YY => (0, zY.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, zY.jsx)(FQ.c, {
                item: YY.items[0]
              }), YY.items.length > 1 && (0, zY.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", YY.items.length]
              })]
            }, YY.key)))
          }), (0, zY.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [HY && (0, zY.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: YY("metaInventory:new")
            }), YY("metaInventory:seeAll"), (0, zY.jsx)(dY.e, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function AQ(YY, QY, bY, HY) {
      const [vY, qY] = (0, lY.useState)(null), [BY, VY] = (0, lY.useState)(QY);
      BY !== QY && (VY(QY), qY(null));
      const yY = (0, lY.useRef)({}),
        ZY = (0, lY.useRef)(0),
        fY = (0, lY.useRef)(null),
        CY = (0, lY.useRef)({}),
        oY = (0, lY.useRef)(!0);
      (0, lY.useEffect)((() => (oY.current = !0, () => {
        oY.current = !1
      })), []);
      const FY = (0, lY.useCallback)(((YY, QY, bY) => {
          qY((lY => {
            const HY = (null === lY || void 0 === lY ? void 0 : lY.userContext) === YY ? lY.bySection : {};
            return {
              userContext: YY,
              bySection: {
                ...HY,
                [QY]: bY
              }
            }
          }))
        }), []),
        xY = (0, lY.useCallback)(((QY, bY) => {
          var lY;
          const vY = ++ZY.current;
          yY.current[QY] = vY, FY(YY, QY, bY);
          const qY = () => yY.current[QY] === vY;
          CY.current[QY] = (null !== (lY = CY.current[QY]) && void 0 !== lY ? lY : Promise.resolve()).then((() => pY.c.setProfileVisibility(YY, QY, bY))).then((() => {
            var lY;
            const vY = (null === (lY = fY.current) || void 0 === lY ? void 0 : lY.userContext) === YY ? fY.current.bySection : {};
            fY.current = {
              userContext: YY,
              bySection: {
                ...vY,
                [QY]: bY
              }
            }, qY() && HY()
          }), (bY => {
            if (console.error("Failed to set profile visibility", QY, bY), qY()) {
              var lY;
              if (oY.current) FY(YY, QY, (() => {
                var bY;
                return (null === (bY = fY.current) || void 0 === bY ? void 0 : bY.userContext) === YY ? fY.current.bySection[QY] : void 0
              })()), kY.NotificationProvider.showAlertPopup({
                title: null !== (lY = null === bY || void 0 === bY ? void 0 : bY.errorMessageForUser) && void 0 !== lY ? lY : "general:error",
                confirmText: "general:ok"
              });
              HY().then((bY => {
                bY && oY.current && qY() && FY(YY, QY, void 0)
              }))
            }
          }))
        }), [YY, HY, FY]);
      return {
        privacy: (0, lY.useMemo)((() => {
          if (null === bY) return null;
          const QY = {
              ...bY
            },
            lY = (null === vY || void 0 === vY ? void 0 : vY.userContext) === YY ? vY.bySection : {};
          for (const [YY, bY] of Object.entries(lY)) void 0 !== bY && (QY[YY] = bY);
          return QY
        }), [bY, vY, YY]),
        setVisibility: xY
      }
    }
    var LQ = bY(6603),
      mQ = bY(1393),
      PQ = bY(2547),
      rQ = bY(4911),
      jQ = bY(2588),
      cQ = bY(6275),
      hQ = bY(105),
      wQ = bY(6722),
      dQ = bY(1400);
    const gQ = [jY],
      zQ = (0, DY.c)() ? (0, lY.lazy)((() => dQ.b ? Promise.all([bY.e(303), bY.e(334), bY.e(302), bY.e(314), bY.e(337), bY.e(335), bY.e(186)]).then((() => bY(54702))) : Promise.all([bY.e(303), bY.e(334), bY.e(302), bY.e(314), bY.e(337), bY.e(345), bY.e(209)]).then((() => bY(54730))))) : null;

    function iQ(YY) {
      var QY;
      let {
        profile: bY
      } = YY;
      const {
        t: lY,
        selectedLanguage: HY
      } = (0, KY.B)();
      let qY = lY("homePage:profileUnknown");
      if (bY.lastOnline) {
        const YY = (0, KY.p)(HY.code, "homePage:profileTimeAgo");
        qY = lY("homePage:profileTimeAgo", {
          time: (0, vY.bb)(YY, bY.lastOnline, Date.now())
        })
      }
      let BY = lY("homePage:profileUnknown");
      bY.accountCreatedAt && (BY = new Date(bY.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const VY = null !== (QY = bY.matchesPlayed) && void 0 !== QY ? QY : 0;
      return (0, zY.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== bY.timePlayedHidden && (0, zY.jsx)(iY, {
          tone: "indigo",
          icon: "hourglass",
          label: lY("homePage:profileTimePlayed"),
          value: (0, rQ.d)(bY.totalPlayMinutes)
        }), (0, zY.jsx)(iY, {
          tone: "teal",
          icon: "wifi",
          label: lY("homePage:profileLastOnline"),
          value: qY
        }), (0, zY.jsx)(iY, {
          tone: "pink",
          icon: "calendar",
          label: lY("homePage:profileJoined"),
          value: BY
        }), VY > 0 && (0, zY.jsx)(iY, {
          tone: "orange",
          icon: "swords",
          label: lY("homePage:profileMatchesPlayed"),
          value: VY.toLocaleString()
        })]
      })
    }

    function uQ() {
      var YY, QY, bY, DY;
      const {
        t: jY
      } = (0, KY.B)(), hY = (0, mY.useNavigatePreserveSearch)(), gY = (0, CY.t)(), {
        playerName: iY,
        playerUrlName: OY
      } = (0, HY.B)(), WY = (0, HY.r)(), tY = (0, qY.f)(WY.pathname), EY = tY && ("urlId" in tY ? `urlId:${tY.urlId}` : `name:${tY.lowerCaseName}`), UY = (0, lY.useRef)(EY);
      UY.current = EY;
      const {
        userContext: IY,
        isUserContextUpdating: sY
      } = (0, FY.c)(), nY = (0, lY.useRef)(null), aY = (0, lY.useRef)(null), XY = (0, lY.useRef)(null), TY = (0, lY.useRef)(!1), RY = (0, lY.useRef)(null), SY = (0, lY.useRef)((0, vY.jc)(gQ)), [JY, kY] = (0, lY.useState)((() => {
        const YY = tY && rY.b.peek(IY, tY);
        return YY ? {
          status: "loaded",
          profile: YY,
          playerKey: EY
        } : {
          status: "loading"
        }
      })), [YQ, QQ] = (0, lY.useState)(0);
      (0, lY.useEffect)(PY.m, []), (0, lY.useEffect)((() => {
        PQ.gameBridge.send("leaveGame", {
          reloadPath: null
        }), mQ.c.close({
          gameState: "landingPage"
        })
      }), [WY.key]);
      const bQ = () => {
        const YY = (0, mY.getPreviousLocation)();
        null === YY || YY.startsWith("/play") ? (0, mY.navigateToHomePage)() : hY(-1)
      };
      (0, wQ.b)(bQ), (0, lY.useEffect)((() => {
        var YY;
        if (sY) return;
        if (!tY) return void kY({
          status: "notFound",
          playerKey: EY
        });
        const QY = "urlId" in tY && (null === (YY = aY.current) || void 0 === YY ? void 0 : YY.urlId) === tY.urlId && XY.current === IY;
        if (QY && TY.current) return;
        const bY = QY ? null : rY.b.peek(IY, tY);
        let lY = !1;
        const HY = YY => "loaded" === YY.status && (YY.playerKey === EY || "urlId" in tY && YY.profile.urlId === tY.urlId);
        return bY ? (XY.current = IY, TY.current = !1, kY({
          status: "loaded",
          profile: bY,
          playerKey: EY
        }), rY.b.invalidate(tY)) : kY((YY => HY(YY) ? YY : {
          status: "loading"
        })), async function(YY, QY) {
          if ("lowerCaseName" in QY && QY.lowerCaseName.length > VY.j) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await pY.c.getPlayerProfile(YY, QY, fY)
            }
          } catch (bY) {
            return (0, ZY.b)(bY) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", bY), {
              status: "failed"
            })
          }
        }(IY, tY).then((YY => {
          lY || ("loaded" === YY.status && (XY.current = IY, TY.current = !0), kY((QY => "failed" === YY.status && HY(QY) ? QY : {
            ...YY,
            playerKey: EY
          })))
        })), () => {
          lY = !0
        }
      }), [sY, EY, IY, YQ]);
      const HQ = "loading" === JY.status || JY.playerKey === EY || "loaded" === JY.status && !!tY && "urlId" in tY && JY.profile.urlId === tY.urlId ? JY : {
          status: "loading"
        },
        vQ = "loaded" === HQ.status ? HQ.profile : null,
        qQ = "loading" === HQ.status ? null : function(YY) {
          if ("loaded" === YY.status) {
            const {
              profile: QY
            } = YY;
            return (0, yY.N)({
              urlId: QY.urlId,
              name: QY.player.name,
              ranks: QY.player.ranks,
              socialLinks: QY.socialLinks
            })
          }
          return "notFound" === YY.status ? (0, yY.Z)() : null
        }(HQ),
        BQ = null !== vQ && void 0 !== vQ && vQ.urlId ? (0, qY.g)({
          urlId: vQ.urlId,
          name: vQ.player.name
        }) : null;
      (0, oY.d)(BQ);
      const VQ = null !== vQ && void 0 !== vQ && vQ.player.cosmetics.profileEffect ? cY.f[vQ.player.cosmetics.profileEffect] : void 0,
        yQ = null !== vQ && !sY && IY.getPlayerName().toLowerCase() === vQ.player.name.toLowerCase(),
        pQ = (0, jQ.d)(null === vQ || void 0 === vQ ? void 0 : vQ.player.name),
        ZQ = yQ && IY.playerHasRank("youtuber");
      aY.current = vQ;
      const fQ = (0, lY.useCallback)((() => {
          if (!tY) return Promise.resolve(!1);
          rY.b.invalidate(tY);
          const YY = rY.b.get(IY, tY).then((QY => {
            const bY = RY.current;
            return bY && bY !== YY ? bY : UY.current === EY && (TY.current = !0, kY({
              status: "loaded",
              profile: QY,
              playerKey: EY
            }), !0)
          })).catch((QY => {
            console.error("Failed to refresh user profile", QY);
            const bY = RY.current;
            return !(!bY || bY === YY) && bY
          }));
          return RY.current = YY, YY
        }), [EY, IY]),
        oQ = (0, lY.useMemo)((() => function(YY) {
          return null !== YY && void 0 !== YY && YY.privacy ? YY.privacy : void 0 === (null === YY || void 0 === YY ? void 0 : YY.playDaysVisibility) ? null : {
            playDays: YY.playDaysVisibility
          }
        }(vQ)), [vQ]),
        {
          privacy: FQ,
          setVisibility: xQ
        } = AQ(IY, null !== (YY = null === vQ || void 0 === vQ ? void 0 : vQ.player.name) && void 0 !== YY ? YY : null, oQ, fQ),
        KQ = (0, lY.useCallback)((YY => {
          xQ("playDays", YY)
        }), [xQ]);
      (0, NY.k)(yQ ? vQ : null, IY, fQ);
      const eQ = (0, lY.useCallback)((() => {
        var YY;
        const QY = aY.current;
        return !(!QY || null === (YY = nY.current) || void 0 === YY || !YY.isReady()) && (nY.current.setAllCosmetics(QY.player.cosmetics), !0)
      }), []);
      return (0, lY.useEffect)((() => {
        if (!vQ) return;
        let YY, QY = !1;
        const bY = () => {
          QY || eQ() || (YY = setTimeout(bY, 100))
        };
        return bY(), () => {
          QY = !0, clearTimeout(YY)
        }
      }), [vQ, eQ]), (0, zY.jsxs)("div", {
        className: wY()("PlayerProfile", {
          PlayerProfilePortrait: gY
        }),
        children: [qQ && (0, zY.jsx)(BY.e, {
          meta: qQ
        }), (0, zY.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [VQ && (0, zY.jsx)(VQ, {}), !VQ && (0, zY.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${SY.current})`
            }
          })]
        }), (0, zY.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, zY.jsx)(LY.c, {
            onClick: bQ,
            children: jY("general:back")
          }), vQ && !sY && !yQ && hQ.featureFlags.useSocialFeatures && (0, zY.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, zY.jsx)(cQ.b, {
              playerName: vQ.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === HQ.status && (0, zY.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, zY.jsx)(AY.d, {})
        }), ("notFound" === HQ.status || "failed" === HQ.status) && (0, zY.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, zY.jsx)(dY.e, {
            name: "face-dizzy"
          }), (0, zY.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === HQ.status ? jY("socialBar:playerNotFound", {
              playerName: null !== OY && void 0 !== OY ? OY : iY
            }) : jY("playerProfile:loadFailed")
          }), "failed" === HQ.status && (0, zY.jsx)(LY.e, {
            onClick: () => {
              QQ((YY => YY + 1))
            },
            children: jY("general:tryAgain")
          })]
        }), vQ && (0, zY.jsxs)("div", {
          className: wY()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== zQ
          }),
          children: [(0, zY.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, zY.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, zY.jsx)(xY.b, {
                text: (0, eY.o)(vQ.player.ranks, vQ.player.name, vQ.player.nameColour),
                friendBadgeFor: pQ ? vQ.player.name : void 0
              })
            }), (0, zY.jsx)("div", {
              className: wY()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (QY = vQ.player.cosmetics.back) && void 0 !== QY ? QY : "back_none")
              }),
              children: (0, zY.jsx)(lY.Suspense, {
                fallback: (0, zY.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, zY.jsx)(AY.d, {})
                }),
                children: (0, zY.jsx)(PY.e, {
                  ref: nY,
                  onReady: () => {
                    eQ()
                  }
                })
              })
            })]
          }), (0, zY.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, zY.jsx)(iQ, {
              profile: vQ
            }), (0, zY.jsx)(lQ, {
              profileTags: vQ.profileTags
            }), yQ && (0, zY.jsx)(GQ, {}), void 0 !== vQ.playDays && (0, zY.jsx)(MY, {
              playDays: vQ.playDays,
              hidden: !0 === vQ.playDaysHidden,
              extraPlayedDay: yQ && void 0 !== vQ.playDaysVisibility ? (0, LQ.i)(vQ.player.name) : null,
              visibility: null !== (bY = null === FQ || void 0 === FQ ? void 0 : FQ.playDays) && void 0 !== bY ? bY : null,
              onVisibilityChange: KQ,
              userContext: IY,
              ownStreak: yQ ? vQ : null,
              streakSaveWaitMs: yQ && null !== (DY = vQ.streakSaveWaitMs) && void 0 !== DY ? DY : 0,
              lastInGameDays: yQ ? (0, LQ.e)(vQ.player.name) : null,
              onStreakSaved: fQ
            }, vQ.player.name), zQ && (0, zY.jsx)(lY.Suspense, {
              fallback: null,
              children: (0, zY.jsx)(zQ, {
                player: vQ.player,
                isOwnProfile: yQ
              })
            }), (vQ.socialLinks.length > 0 || ZQ) && (0, zY.jsx)(uY.e, {
              socialLinks: vQ.socialLinks,
              editable: ZQ,
              userContext: IY,
              onLinksUpdated: fQ
            }), (0, zY.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, zY.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: jY("homePage:profileReleasedGames")
              }), 0 === vQ.releasedGames.length && (0, zY.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: jY("homePage:profileNoReleasedGames")
              }), vQ.releasedGames.length > 0 && (0, zY.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: vQ.releasedGames.map((YY => (0, zY.jsx)(GY.f, {
                  source: {
                    type: "preview",
                    preview: YY
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, YY.schematicId)))
              })]
            }), yQ && void 0 !== vQ.privacy && null !== FQ && (0, zY.jsx)(CQ, {
              privacy: FQ,
              setVisibility: xQ
            })]
          })]
        })]
      })
    }
  },
  38123: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => KY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(6799),
      qY = bY(1517),
      BY = bY(1813),
      VY = bY(1900),
      yY = bY(1956),
      pY = bY(1776),
      ZY = bY(4314),
      fY = bY(1587),
      CY = bY(1418);
    const oY = {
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

    function FY(YY) {
      let {
        platform: QY
      } = YY;
      const bY = "youtube" === QY;
      return (0, CY.jsxs)("span", {
        className: HY()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: bY
        }),
        children: [bY && (0, CY.jsx)(ZY.e, {
          variant: "white"
        }), !bY && (0, CY.jsx)(BY.e, {
          name: oY[QY].icon,
          kit: "brands"
        })]
      })
    }

    function xY(YY) {
      let {
        platform: QY,
        link: bY,
        editable: lY,
        userContext: HY,
        onLinksUpdated: ZY
      } = YY;
      const {
        t: xY
      } = (0, qY.B)(), KY = oY[QY];
      if (!bY && !lY) return null;

      function eY() {
        var YY;
        if (!HY || !ZY) return;
        pY.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: KY.name
            }
          },
          prefixText: vY.u[QY],
          placeholderText: "playBloxd",
          initialValue: null !== (YY = null === bY || void 0 === bY ? void 0 : bY.handle) && void 0 !== YY ? YY : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: bY ? "general:remove" : void 0
        }).getResult().then((async YY => {
          if ("notificationTornDown" !== YY && null !== YY) try {
            "submit" === YY.type ? await yY.c.setSocialLink(HY, QY, YY.value) : await yY.c.clearSocialLink(HY, QY), ZY()
          } catch (bY) {
            console.error("Failed to update social link", bY), pY.NotificationProvider.showAlertPopup({
              title: bY.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (bY) {
        const YY = `@${bY.handle}`;
        return (0, CY.jsxs)(fY.c, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": KY.color
          },
          href: bY.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, CY.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, CY.jsx)(FY, {
              platform: QY
            }), (0, CY.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, CY.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: YY
              })
            })]
          }), lY && (0, CY.jsx)(fY.c, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, VY.fb)({
              stopPropagation: !0
            }),
            onClick: YY => {
              YY.stopPropagation(), YY.preventDefault(), eY()
            },
            children: (0, CY.jsx)(BY.e, {
              name: "pen-to-square"
            })
          }), !lY && (0, CY.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, CY.jsx)(BY.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, CY.jsxs)(fY.c, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": KY.color
        },
        ...(0, VY.fb)(),
        onClick: () => {
          eY()
        },
        children: [(0, CY.jsx)(FY, {
          platform: QY
        }), (0, CY.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, CY.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: KY.name
          }), (0, CY.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: xY("homePage:profileSocialLinkAdd")
          })]
        }), (0, CY.jsx)(fY.c, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, CY.jsx)(BY.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function KY(YY) {
      let {
        socialLinks: QY,
        editable: bY = !1,
        userContext: lY,
        onLinksUpdated: HY
      } = YY;
      if (!bY && 0 === QY.length) return null;
      const qY = new Map(QY.map((YY => [YY.platform, YY]))),
        BY = bY ? vY.q : QY.map((YY => YY.platform));
      return (0, CY.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, CY.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: BY.map((YY => (0, CY.jsx)(xY, {
            platform: YY,
            link: qY.get(YY),
            editable: bY,
            userContext: lY,
            onLinksUpdated: HY
          }, YY)))
        })
      })
    }
  },
  41315: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      h: () => vY
    });
    var lY = bY(64);
    class HY {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(YY) {
        if (YY !== this.value) {
          this.value = YY;
          for (const YY of this.listeners) YY()
        }
      }
      claim(YY) {
        return this.set(YY), () => {
          this.value === YY && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
    }

    function vY(YY) {
      const [QY, bY] = (0, lY.useState)((() => YY.get()));
      return (0, lY.useEffect)((() => (bY(YY.get()), YY.subscribe((() => {
        bY(YY.get())
      })))), [YY]), QY
    }
  },
  9320: () => {},
  9325: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);