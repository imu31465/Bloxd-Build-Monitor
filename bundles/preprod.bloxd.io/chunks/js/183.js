export const id = 183;
export const ids = [183];
export const modules = {
  9846: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      f: () => kO
    });
    var TO = MO(4925),
      SO = MO(3986),
      HO = MO(5086),
      IO = MO(1386);

    function uO(OO) {
      let {
        item: DO
      } = OO;
      if ("giftVoucher" === DO.kind) {
        const OO = (0, TO.d)(DO.pack);
        return null === OO ? null : (0, IO.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: OO,
          alt: "",
          draggable: !1
        })
      }
      const MO = function(OO) {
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
      }(DO);
      return null === MO ? null : (0, IO.jsx)(HO.c, {
        reward: MO
      })
    }

    function kO(OO, DO) {
      switch (OO.kind) {
        case "giftVoucher":
          return {
            title: (0, SO.g)(OO.pack), detail: DO("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: DO("metaInventory:xpBoostTitle", {
              multiplier: OO.multiplier
            }), detail: DO("metaInventory:xpBoostDetail", {
              minutes: OO.minutes
            })
          };
        case "gameGold":
          return {
            title: DO(`metaInventory:goldTitle_${OO.currency}`, {
              amount: OO.amount
            }), detail: DO(`metaInventory:goldArrives_${OO.currency}`)
          }
      }
    }
  },
  9855: (OO, DO, MO) => {
    function TO(OO) {
      switch (OO.kind) {
        case "giftVoucher":
          return `voucher:${OO.pack}`;
        case "xpBoost":
          return `boost:${OO.multiplier}:${OO.minutes}`;
        case "gameGold":
          return `gold:${OO.currency}:${OO.amount}`
      }
    }

    function SO(OO) {
      const DO = new Map;
      for (const SO of OO) {
        var MO;
        const OO = TO(SO);
        DO.set(OO, [...null !== (MO = DO.get(OO)) && void 0 !== MO ? MO : [], SO])
      }
      return [...DO.entries()].map((OO => {
        let [DO, MO] = OO;
        return {
          key: DO,
          items: [...MO].sort(((OO, DO) => {
            var MO, TO;
            return (null !== (MO = OO.expiresAt) && void 0 !== MO ? MO : 1 / 0) - (null !== (TO = DO.expiresAt) && void 0 !== TO ? TO : 1 / 0) || OO.createdAt - DO.createdAt
          }))
        }
      }))
    }
    MO.d(DO, {
      e: () => SO
    })
  },
  38781: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => zO
    });
    var TO = MO(63),
      SO = MO(1552),
      HO = MO(1489),
      IO = MO(96),
      uO = MO(38787),
      kO = MO(1410),
      aO = MO(1940),
      QO = MO(2236),
      LO = MO(1844),
      gO = MO(1386);

    function zO(OO) {
      var DO;
      let {
        onRenamed: MO,
        passEscape: zO = !1,
        autoFocus: EO = !1
      } = OO;
      const {
        t: PO
      } = (0, HO.E)(), {
        userContext: xO
      } = (0, kO.d)(), [XO, pO] = (0, TO.useState)(null !== (DO = xO.getPlayerName()) && void 0 !== DO ? DO : ""), [wO, CO] = (0, TO.useState)(null), [ZO, KO] = (0, TO.useState)(!1), UO = (0, TO.useRef)(null), sO = (0, TO.useRef)(MO);
      sO.current = MO;
      const AO = (0, TO.useRef)(!0);

      function RO(OO) {
        OO !== XO && ((0, SO.k)(OO) ? (OO = (0, SO.m)(OO), CO(PO("homePage:nameCharacters"))) : CO(null), UO.current && (UO.current.value = OO), pO(OO))
      }
      return (0, TO.useEffect)((() => (AO.current = !0, () => {
        AO.current = !1
      })), []), (0, TO.useEffect)((() => {
        var OO;
        pO(null !== (OO = xO.getPlayerName()) && void 0 !== OO ? OO : "")
      }), [xO]), (0, TO.useEffect)((() => {
        var OO;
        EO && (null === (OO = UO.current) || void 0 === OO || OO.focus())
      }), []), (0, gO.jsxs)(gO.Fragment, {
        children: [(0, gO.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, gO.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [IO.featureFlags.canChangeName && (0, gO.jsx)(QO.b, {
              className: "EnterName",
              placeholderText: PO("homePage:enterName"),
              maxLength: SO.f,
              defaultValue: XO,
              onValueChange: OO => {
                RO(OO)
              },
              forcedText: ZO || !IO.featureFlags.canChangeName ? XO : null,
              blurOnEnter: !0,
              passEscape: zO,
              domRef: UO
            }), (0, gO.jsx)(aO.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                RO((0, SO.e)())
              },
              children: (0, gO.jsx)(LO.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !IO.featureFlags.canChangeName && (0, gO.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, SO.c)(XO, !IO.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, gO.jsx)(aO.f, {
            className: "ChooseNameButton",
            disabled: ZO || XO === xO.getPlayerName(),
            onClick: () => {
              XO.length < SO.h ? CO(PO("homePage:changeNameMinLengthError", {
                length: SO.h
              })) : XO.length > SO.f ? CO(PO("homePage:changeNameMaxLengthError", {
                length: SO.f
              })) : (KO(!0), CO(null), (0, uO.k)(xO, XO).then((OO => {
                var DO;
                "changed" === OO.outcome && (null === (DO = sO.current) || void 0 === DO || DO.call(sO, OO.name));
                AO.current && (KO(!1), "taken" === OO.outcome ? CO(PO("homePage:nameTaken")) : "refused" === OO.outcome ? CO(OO.message) : "failed" === OO.outcome && CO(PO((0, uO.g)(OO.failure))))
              })))
            },
            children: PO("general:choose")
          })]
        }), wO && (0, gO.jsx)("div", {
          className: "ChooseAccNameError",
          children: wO
        })]
      })
    }
  },
  38774: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => LO,
      d: () => QO
    });
    var TO = MO(1489),
      SO = MO(96),
      HO = MO(7224),
      IO = MO(1410),
      uO = MO(1940),
      kO = MO(1844),
      aO = MO(1386);

    function QO(OO) {
      return SO.featureFlags.useLogin && (null !== OO.loggedInInfo || OO.isLoggedIn())
    }

    function LO(OO) {
      let {
        className: DO
      } = OO;
      const {
        t: MO
      } = (0, TO.E)(), {
        userContext: SO
      } = (0, IO.d)();
      return QO(SO) ? (0, aO.jsxs)(uO.R, {
        onClick: () => {
          (0, HO.h)(SO.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: SO.type
        },
        className: DO,
        children: [(0, aO.jsx)(kO.b, {
          name: "right-from-bracket"
        }), MO("auth:signOut")]
      }) : null
    }
  },
  41674: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => MM
    });
    var TO = MO(63),
      SO = MO(2014),
      HO = MO(702),
      IO = MO(390),
      uO = MO(2116),
      kO = MO(1552),
      aO = MO(2034),
      QO = MO(1989),
      LO = MO(5415);
    const gO = {
      retries: 2,
      minTimeout: 2e3
    };
    var zO = MO(1407),
      EO = MO(2107),
      PO = MO(9839),
      xO = MO(1410),
      XO = MO(2558),
      pO = MO(1489),
      wO = MO(372),
      CO = MO(4418),
      ZO = MO(1951),
      KO = MO(6557),
      UO = MO(2005),
      sO = MO(4798),
      AO = MO(4866),
      RO = MO(9827),
      jO = MO(3994),
      eO = MO(1348),
      yO = MO.n(eO),
      iO = MO(1844),
      YO = MO(1940),
      WO = MO(1386);

    function fO(OO) {
      let {
        status: DO,
        shownName: MO,
        onRetry: TO
      } = OO;
      const {
        t: SO
      } = (0, pO.E)();
      return (0, WO.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, WO.jsx)(iO.b, {
          name: "face-dizzy"
        }), (0, WO.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === DO ? SO("socialBar:playerNotFound", {
            playerName: MO
          }) : SO("playerProfile:loadFailed")
        }), "failed" === DO && (0, WO.jsx)(YO.f, {
          onClick: TO,
          children: SO("general:tryAgain")
        })]
      })
    }
    var NO = MO(1564);

    function lO(OO) {
      let {
        icon: DO,
        label: MO,
        value: TO,
        tone: SO
      } = OO;
      return (0, WO.jsxs)(NO.b, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${SO}`,
        children: [(0, WO.jsx)(iO.b, {
          name: DO,
          className: "PlayerProfileStatIcon"
        }), (0, WO.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, WO.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: MO
          }), (0, WO.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: TO
          })]
        })]
      })
    }
    var dO = MO(5036);

    function qO(OO) {
      var DO;
      let {
        profile: MO
      } = OO;
      const {
        t: TO,
        selectedLanguage: SO
      } = (0, pO.E)();
      let HO = TO("homePage:profileUnknown");
      if (MO.lastOnline) {
        const OO = (0, pO.q)(SO.code, "homePage:profileTimeAgo");
        HO = TO("homePage:profileTimeAgo", {
          time: (0, IO.ib)(OO, MO.lastOnline, Date.now())
        })
      }
      let uO = TO("homePage:profileUnknown");
      MO.accountCreatedAt && (uO = new Date(MO.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const kO = null !== (DO = MO.matchesPlayed) && void 0 !== DO ? DO : 0;
      return (0, WO.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== MO.timePlayedHidden && (0, WO.jsx)(lO, {
          tone: "indigo",
          icon: "hourglass",
          label: TO("homePage:profileTimePlayed"),
          value: (0, dO.c)(MO.totalPlayMinutes)
        }), (0, WO.jsx)(lO, {
          tone: "teal",
          icon: "wifi",
          label: TO("homePage:profileLastOnline"),
          value: HO
        }), (0, WO.jsx)(lO, {
          tone: "pink",
          icon: "calendar",
          label: TO("homePage:profileJoined"),
          value: uO
        }), kO > 0 && (0, WO.jsx)(lO, {
          tone: "orange",
          icon: "swords",
          label: TO("homePage:profileMatchesPlayed"),
          value: kO.toLocaleString()
        })]
      })
    }
    var hO = MO(6472);

    function rO(OO) {
      let {
        releasedGames: DO
      } = OO;
      const {
        t: MO
      } = (0, pO.E)();
      return (0, WO.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, WO.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: MO("homePage:profileReleasedGames")
        }), 0 === DO.length && (0, WO.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: MO("homePage:profileNoReleasedGames")
        }), DO.length > 0 && (0, WO.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: DO.map((OO => (0, WO.jsx)(hO.h, {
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
      })
    }
    var cO = MO(38789),
      JO = MO(6911);
    var BO = MO(5173),
      mO = MO(1812),
      FO = MO(6995),
      tO = MO(7003),
      oO = MO(6986);

    function vO(OO, DO, MO) {
      const TO = [];
      for (let SO = MO - (0, JO.r)(MO); SO + JO.b > DO; SO -= JO.b) {
        const HO = [];
        for (let TO = SO; TO < SO + JO.b; TO++) HO.push(TO < DO || TO > MO ? null : {
          day: TO,
          played: OO.has(TO)
        });
        TO.push({
          start: SO,
          days: HO
        })
      }
      return TO
    }
    const VO = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function bO(OO) {
      return OO instanceof HTMLElement && void 0 !== OO.dataset.day ? {
        element: OO,
        day: Number(OO.dataset.day)
      } : null
    }
    const GO = (0, TO.memo)((function(OO) {
        var DO, MO, SO, HO;
        let {
          playDays: uO,
          hidden: kO,
          extraPlayedDay: aO,
          visibility: QO,
          onVisibilityChange: LO,
          userContext: gO,
          ownStreak: zO,
          streakSaveWaitMs: EO,
          lastInGameDays: PO,
          onStreakSaved: xO
        } = OO;
        const {
          t: XO,
          selectedLanguage: wO
        } = (0, pO.E)(), [CO, ZO] = (0, TO.useState)("last12Months"), [KO, UO] = (0, TO.useState)(null), [sO, AO] = (0, TO.useState)(null), {
          played: RO,
          lastDay: jO
        } = (0, TO.useMemo)((() => {
          const OO = new Set((0, JO.q)(uO));
          return null !== aO && OO.add(aO), {
            played: OO,
            lastDay: Math.max((0, JO.o)(), ...OO)
          }
        }), [uO, aO]), eO = (0, TO.useMemo)((() => new Set(null === zO || void 0 === zO ? void 0 : zO.savedPlayDays)), [null === zO || void 0 === zO ? void 0 : zO.savedPlayDays]), iO = (0, TO.useMemo)((() => new Set(null === zO || void 0 === zO ? void 0 : zO.frozenPlayDays)), [null === zO || void 0 === zO ? void 0 : zO.frozenPlayDays]), YO = null !== (DO = null === zO || void 0 === zO ? void 0 : zO.streakSavePrice) && void 0 !== DO ? DO : null, fO = null !== (MO = null === zO || void 0 === zO ? void 0 : zO.streakFreezePrice) && void 0 !== MO ? MO : null, lO = null !== YO, dO = (0, TO.useMemo)((() => {
          if (!lO) return null;
          const OO = function(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let TO = DO - 1; TO >= DO - MO; TO--)
              if (!OO.has(TO)) return OO.has(TO - 1) ? TO : null;
            return null
          }(new Set((0, JO.q)(uO)), jO);
          return null !== OO && null !== PO && OO >= PO.first && OO <= PO.last ? null : OO
        }), [lO, uO, jO, PO]), qO = null !== dO || null !== fO, [hO, rO] = (0, TO.useState)(0), cO = (0, TO.useMemo)((() => {
          var OO;
          const DO = null === PO ? null : null !== (OO = PO.endedAt) && void 0 !== OO ? OO : Date.now(),
            MO = Math.max(Date.now() + EO, null === DO ? 0 : DO + 3e5);
          return MO > Date.now() ? MO : null
        }), [EO, PO, uO, hO]);
        (0, TO.useEffect)((() => {
          if (null === cO || !qO) return;
          const OO = setTimeout((() => {
            xO().finally((() => {
              rO((OO => OO + 1))
            }))
          }), cO - Date.now());
          return () => {
            clearTimeout(OO)
          }
        }), [cO, qO, xO]);
        const GO = (0, TO.useCallback)(((OO, DO) => {
            AO(null === OO ? null : {
              refusal: OO,
              day: DO
            })
          }), []),
          [nO, OD] = (0, TO.useState)(null),
          DD = null === sO || null === dO || sO.day !== dO && "dayChanged" !== sO.refusal || "inGame" === sO.refusal && null === cO ? null : sO.refusal,
          MD = (0, JO.s)(jO),
          {
            weeks: TD,
            daysPlayed: SD,
            streak: HD
          } = (0, TO.useMemo)((() => {
            const {
              first: OO,
              last: DO
            } = (0, JO.m)(CO, jO);
            let MO = 0;
            for (const TO of RO) TO >= OO && TO <= DO && !iO.has(TO) && MO++;
            return {
              weeks: vO(RO, OO, DO),
              daysPlayed: MO,
              streak: (0, JO.i)(RO, jO)
            }
          }), [RO, jO, CO, iO]),
          ID = (0, TO.useMemo)((() => {
            const OO = [{
              value: "last12Months",
              label: XO("homePage:profileDaysPlayedLast12Months")
            }];
            for (let DO = MD; DO >= JO.f; DO--) OO.push({
              value: String(DO),
              label: String(DO)
            });
            return OO
          }), [MD, XO]),
          uD = (0, TO.useMemo)((() => new Intl.DateTimeFormat(wO.code, {
            month: "short",
            timeZone: "UTC"
          })), [wO.code]),
          kD = (0, TO.useMemo)((() => JO.u.map((OO => ({
            value: OO,
            label: XO(VO[OO])
          })))), [XO]),
          aD = (0, TO.useCallback)((OO => {
            if ("mouse" !== OO.pointerType) return;
            const DO = bO(OO.target),
              MO = OO.target === OO.currentTarget || OO.target instanceof HTMLElement && OO.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === DO && MO || UO(DO)
          }), []),
          QD = (0, TO.useCallback)((OO => {
            "mouse" === OO.pointerType && UO(null)
          }), []),
          LD = (0, TO.useCallback)((OO => {
            UO(bO(OO.target))
          }), []),
          gD = (0, TO.useCallback)((() => {
            UO(null)
          }), []);
        return (0, WO.jsxs)(NO.b, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [kO && (0, WO.jsxs)(WO.Fragment, {
            children: [(0, WO.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: XO("homePage:profileDaysPlayed")
            }), (0, WO.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: XO("homePage:profileDaysPlayedHidden")
            })]
          }), !kO && (0, WO.jsxs)(WO.Fragment, {
            children: [(0, WO.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, WO.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === SD ? XO("homePage:profileDaysPlayedCountOne") : XO("homePage:profileDaysPlayedCount", {
                  count: SD.toLocaleString(wO.code)
                })
              }), HD > 0 && (0, WO.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: XO("homePage:profileDaysPlayedStreak", {
                  count: HD.toLocaleString(wO.code)
                })
              }), (null !== YO || null !== fO) && (0, WO.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== dO && null !== YO && (0, WO.jsx)(tO.e, {
                  day: dO,
                  today: jO,
                  played: RO,
                  price: YO,
                  disabled: null !== cO,
                  userContext: gO,
                  onSaved: xO,
                  onError: GO
                }), null !== fO && (0, WO.jsx)(oO.c, {
                  held: null !== (SO = null === zO || void 0 === zO ? void 0 : zO.streakFreezes) && void 0 !== SO ? SO : 0,
                  price: fO,
                  disabled: null !== cO,
                  userContext: gO,
                  onBought: xO,
                  onError: OD
                })]
              }), (0, WO.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, WO.jsx)(BO.d, {
                  options: ID,
                  value: null !== (HO = ID.find((OO => OO.value === String(CO)))) && void 0 !== HO ? HO : ID[0],
                  onChange: OO => {
                    UO(null), ZO("last12Months" === OO.value ? "last12Months" : Number(OO.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== QO && (0, WO.jsx)(BO.d, {
                  options: kD,
                  value: QO,
                  label: XO("homePage:profileVisibility"),
                  onChange: OO => {
                    OO.value !== QO && LO(OO.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, WO.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: aD,
              onPointerLeave: QD,
              onClick: LD,
              children: TD.map((OO => {
                let {
                  start: DO,
                  days: MO
                } = OO;
                const TO = function(OO) {
                  for (const DO of OO)
                    if (null !== DO && 1 === new Date(DO.day * IO.l).getUTCDate()) return DO.day;
                  return null
                }(MO);
                return (0, WO.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, WO.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === TO ? null : uD.format(TO * IO.l)
                  }), MO.map(((OO, DO) => (0, WO.jsx)("div", {
                    className: yO()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === OO || void 0 === OO ? void 0 : OO.played,
                      PlayerProfilePlayGraphSaved: null !== OO && eO.has(OO.day),
                      PlayerProfilePlayGraphFrozen: null !== OO && iO.has(OO.day),
                      PlayerProfilePlayGraphOutside: null === OO,
                      PlayerProfilePlayGraphShown: null !== OO && OO.day === (null === KO || void 0 === KO ? void 0 : KO.day)
                    }),
                    "data-day": null === OO ? void 0 : OO.day
                  }, DO)))]
                }, DO)
              }))
            }), null !== KO && (0, WO.jsx)(mO.e, {
              reference: KO.element,
              placement: "top",
              className: "",
              onPressOutside: gD,
              children: iO.has(KO.day) ? XO("streakSave:frozenDay", {
                day: (0, FO.e)(wO.code, KO.day)
              }) : eO.has(KO.day) ? XO("streakSave:savedDay", {
                day: (0, FO.e)(wO.code, KO.day)
              }) : (0, FO.e)(wO.code, KO.day)
            }), null !== DD && (0, WO.jsx)(tO.g, {
              refusal: DD
            }), null === DD && null !== nO && (0, WO.jsx)(tO.g, {
              refusal: nO
            }), null === DD && null === nO && qO && null !== cO && (0, WO.jsx)(tO.j, {})]
          })]
        })
      })),
      nO = {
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
      OD = (Object.keys(nO), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function DD(OO) {
      if ("string" !== typeof OO) return null;
      const DO = OO.indexOf(":"),
        MO = OO.slice(0, DO),
        TO = OO.slice(DO + 1);
      return DO <= 0 || ! function(OO) {
        return "string" === typeof OO && Object.prototype.hasOwnProperty.call(nO, OO)
      }(MO) || ! function(OO) {
        return "string" === typeof OO && OD.test(OO)
      }(TO) ? null : {
        family: MO,
        month: TO
      }
    }

    function MD(OO) {
      return null !== DD(OO)
    }

    function TD(OO) {
      return nO[DD(OO).family]
    }

    function SD(OO) {
      const [DO, MO] = OO.split("-").map(Number);
      return Date.UTC(DO, MO - 1, 1)
    }
    var HD = MO(1804),
      ID = MO(4900);
    const uD = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function kD() {
      const {
        t: OO,
        selectedLanguage: DO
      } = (0, pO.E)(), MO = (0, TO.useMemo)((() => new Intl.DateTimeFormat(DO.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [DO.code]);
      return DO => {
        const {
          month: TO
        } = DD(DO);
        return OO(TD(DO).nameKey, {
          month: MO.format(SD(TO))
        })
      }
    }

    function aD(OO) {
      var DO;
      let {
        profileTags: MO
      } = OO;
      const {
        t: TO
      } = (0, pO.E)(), SO = kD(), HO = null !== (DO = null === MO || void 0 === MO ? void 0 : MO.tags.filter(MD)) && void 0 !== DO ? DO : [];
      return MO && 0 !== HO.length ? (0, WO.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, WO.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: TO("homePage:profileTagsTitle")
        }), (0, WO.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: HO.map((OO => {
            const DO = SO(OO);
            return (0, WO.jsx)("button", {
              type: "button",
              className: yO()("PlayerProfileTag", uD[TD(OO).rarity]),
              onClick: () => {
                var DO;
                HD.NotificationProvider.showCustomPopup({
                  body: (0, WO.jsx)(LD, {
                    tag: OO,
                    holders: MO.holders[OO],
                    detail: null === (DO = MO.details) || void 0 === DO ? void 0 : DO[OO]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: DO
            }, OO)
          }))
        })]
      }) : null
    }
    const QD = {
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

    function LD(OO) {
      let {
        tag: DO,
        holders: MO,
        detail: TO
      } = OO;
      const {
        t: SO
      } = (0, pO.E)(), HO = kD(), {
        rarity: IO,
        descriptionKey: uO
      } = TD(DO), kO = function(OO) {
        const {
          t: DO
        } = (0, pO.E)();
        if (!OO) return null;
        const MO = [];
        void 0 !== OO.place && MO.push(DO("homePage:profileTagDetailPlace", {
          place: OO.place
        }));
        const TO = void 0 !== OO.team ? QD[OO.team] : void 0;
        return TO && (MO.push(DO(TO.team)), void 0 !== OO.teamWon && MO.push(DO(OO.teamWon ? TO.won : TO.lost))), MO.length > 0 ? MO.join(" \xb7 ") : null
      }(TO);
      let aO = null;
      return 1 === MO ? aO = SO("homePage:profileTagOnlyHolder") : void 0 !== MO && (aO = SO("homePage:profileTagHolders", {
        count: MO
      })), (0, WO.jsxs)("div", {
        className: yO()("PlayerProfileTagDetail", uD[IO]),
        children: [(0, WO.jsx)(ID.d, {
          tier: IO,
          className: "PlayerProfileTagDetailRarity"
        }), (0, WO.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: HO(DO)
        }), (0, WO.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: SO(uO)
        }), null !== kO && (0, WO.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: kO
        }), null !== aO && (0, WO.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: aO
        })]
      })
    }
    var gD = MO(9951);
    const zD = ["playDays", "timePlayed", "matchesPlayed"],
      ED = JO.u;
    var PD = MO(6643),
      xD = MO(4987),
      XD = MO(1602);
    const pD = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed"
      },
      wD = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      CD = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function ZD(OO) {
      let {
        labelKey: DO,
        values: MO,
        valueLabelKeys: TO,
        value: SO,
        onChange: HO,
        className: IO
      } = OO;
      const {
        t: uO
      } = (0, pO.E)();
      return (0, WO.jsxs)("div", {
        className: void 0 === IO ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${IO}`,
        children: [(0, WO.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: uO(DO)
        }), (0, WO.jsx)(xD.c, {
          options: MO.map((OO => ({
            value: OO,
            label: uO(TO[OO])
          }))),
          value: SO,
          onChange: HO,
          ariaLabel: uO(DO)
        })]
      })
    }

    function KD(OO) {
      let {
        privacy: DO,
        setPrivacy: MO
      } = OO;
      const {
        t: TO
      } = (0, pO.E)();
      return (0, WO.jsxs)(WO.Fragment, {
        children: [(0, WO.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, WO.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: TO("friendsFeed:privacyTitle")
          }), (0, WO.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: TO("friendsFeed:privacySubtitle")
          })]
        }), (0, WO.jsx)(ZD, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: gD.g,
          valueLabelKeys: wD,
          value: DO.ffPlays,
          onChange: OO => {
            MO("ffPlays", OO)
          }
        }), (0, WO.jsx)(ZD, {
          labelKey: "friendsFeed:privacyStreaks",
          values: gD.h,
          valueLabelKeys: CD,
          value: DO.ffStreaks,
          onChange: OO => {
            MO("ffStreaks", OO)
          }
        })]
      })
    }

    function UD(OO) {
      var DO;
      let {
        privacy: MO,
        setVisibility: TO,
        setFeedPrivacy: SO
      } = OO;
      const {
        t: HO
      } = (0, pO.E)(), IO = (0, PD.i)(MO), uO = null === IO || void 0 === IO ? void 0 : IO.profile, kO = null !== (DO = null === IO || void 0 === IO ? void 0 : IO.feed) && void 0 !== DO ? DO : null;
      return (0, WO.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, WO.jsx)(XD.b, {
          children: HO("homePage:profilePrivacy")
        }), (0, WO.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [zD.map((OO => {
            var DO;
            return (0, WO.jsx)(ZD, {
              labelKey: pD[OO],
              values: ED,
              valueLabelKeys: VO,
              value: null !== (DO = null === uO || void 0 === uO ? void 0 : uO[OO]) && void 0 !== DO ? DO : null,
              onChange: DO => {
                TO(OO, DO)
              }
            }, OO)
          })), kO && (0, WO.jsx)(KD, {
            privacy: kO,
            setPrivacy: SO
          })]
        })]
      })
    }

    function sD(OO) {
      let {
        privacy: DO,
        setVisibility: MO,
        feedPrivacy: SO,
        setFeedPrivacy: HO
      } = OO;
      const {
        t: IO
      } = (0, pO.E)(), uO = (0, TO.useMemo)((() => new PD.e), []);
      (0, TO.useEffect)((() => {
        uO.set({
          profile: DO,
          feed: SO
        })
      }), [uO, DO, SO]);
      const kO = (0, TO.useRef)(MO);
      kO.current = MO;
      const aO = (0, TO.useRef)(HO);
      aO.current = HO;
      const QO = (0, TO.useRef)(null);
      return (0, TO.useEffect)((() => () => {
        var OO;
        null === (OO = QO.current) || void 0 === OO || OO.tearDownNotification()
      }), []), (0, WO.jsxs)(NO.b, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var OO;
          null === (OO = QO.current) || void 0 === OO || OO.tearDownNotification(), QO.current = HD.NotificationProvider.showCustomPopup({
            body: (0, WO.jsx)(UD, {
              privacy: uO,
              setVisibility: (OO, DO) => {
                kO.current(OO, DO)
              },
              setFeedPrivacy: (OO, DO) => {
                aO.current(OO, DO)
              }
            })
          })
        },
        children: [(0, WO.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, WO.jsx)(iO.b, {
            name: "lock"
          })
        }), (0, WO.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, WO.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: IO("homePage:profilePrivacy")
          }), (0, WO.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: IO("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, WO.jsx)(iO.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    MO(9822);
    var AD = MO(6648),
      RD = MO(9846),
      jD = MO(9855),
      eD = MO(7530),
      yD = MO(5254);
    const iD = 6;

    function YD() {
      const {
        t: OO
      } = (0, pO.E)(), {
        userContext: DO
      } = (0, xO.d)(), MO = (0, yD.A)(DO);
      if (null === MO || 0 === MO.items.length) return null;
      const TO = (0, jD.e)(MO.items),
        SO = function(OO) {
          return OO.items.filter((OO => OO.isNew)).length
        }(MO) > 0;
      return (0, WO.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, WO.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, WO.jsx)(AD.c, {}), OO("metaInventory:title")]
        }), (0, WO.jsxs)(UO.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: eD.d,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, WO.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: TO.slice(0, iD).map((OO => (0, WO.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, WO.jsx)(RD.b, {
                item: OO.items[0]
              }), OO.items.length > 1 && (0, WO.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", OO.items.length]
              })]
            }, OO.key)))
          }), (0, WO.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [SO && (0, WO.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: OO("metaInventory:new")
            }), OO("metaInventory:seeAll"), (0, WO.jsx)(iO.b, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }
    var WD = MO(9960);

    function fD(OO, DO, MO) {
      return QO.d.setProfileVisibility(OO, DO, MO)
    }
    var ND = MO(9954),
      lD = MO(6906),
      dD = MO(2650),
      qD = MO(6576),
      hD = MO(96),
      rD = MO(7008),
      cD = MO(38781);

    function JD(OO) {
      let {
        profile: DO,
        isEditing: MO,
        onEdit: TO,
        onClose: SO,
        onRenamed: HO
      } = OO;
      const {
        t: IO
      } = (0, pO.E)();
      return MO ? (0, WO.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, WO.jsx)(cD.b, {
          onRenamed: HO,
          passEscape: !0,
          autoFocus: !0
        }), (0, WO.jsx)(YO.X, {
          className: "PlayerProfileNameEditorCancel",
          onClick: SO,
          children: IO("general:cancel")
        })]
      }) : (0, WO.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: IO("playerProfile:changeName"),
        onClick: TO,
        children: [(0, WO.jsx)(XO.d, {
          text: (0, wO.s)(DO.player.ranks, DO.player.name, DO.player.nameColour)
        }), (0, WO.jsx)(iO.b, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      })
    }
    var BD = MO(1357),
      mD = MO(4101),
      FD = MO(39115);

    function tD(OO) {
      let {
        previewRef: DO,
        onClosed: MO
      } = OO;
      const {
        t: SO
      } = (0, pO.E)(), {
        userContext: HO
      } = (0, xO.d)(), IO = (0, BD.k)(), uO = (0, TO.useRef)(!1);
      return (0, TO.useEffect)((() => {
        var OO;
        !IO && uO.current && (uO.current = !1, null !== (OO = DO.current) && void 0 !== OO && OO.isReady() && DO.current.setAllCosmetics(HO.getPlayerCosmetics()), (0, FD.f)().then((OO => {
          OO && MO()
        })))
      }), [IO]), (0, WO.jsxs)(YO.f, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          uO.current = !0, (0, mD.b)("profile")
        },
        children: [(0, WO.jsx)(iO.b, {
          name: "shirt"
        }), SO("general:customize")]
      })
    }
    var oD = MO(2792),
      vD = MO(2910),
      VD = MO(38774);

    function bD(OO) {
      let {
        mode: DO
      } = OO;
      const {
        t: MO
      } = (0, pO.E)(), [SO, HO] = (0, TO.useState)(!1);
      return "prominent" === DO ? (0, WO.jsxs)(NO.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, WO.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, WO.jsx)(iO.b, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), MO("socialBar:logInToSaveProgress")]
        }), (0, WO.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: MO("savePrompt:popupBodyNoMinutes")
        }), (0, WO.jsx)(vD.d, {
          showProgressUpdateMessage: !0
        }), (0, WO.jsx)(VD.b, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, WO.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, WO.jsxs)(NO.b, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": SO,
          onClick: () => {
            HO(!SO)
          },
          children: [(0, WO.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, WO.jsx)(iO.b, {
              name: "user"
            })
          }), (0, WO.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, WO.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: MO("homePage:account")
            }), (0, WO.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: MO("quietSignOutOnly" === DO ? "auth:signOut" : hD.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, WO.jsx)(iO.b, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), SO && (0, WO.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== DO && (0, WO.jsx)(vD.d, {
            showProgressUpdateMessage: !0
          }), (0, WO.jsx)(VD.b, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var GD = MO(80);
    const nD = [RO],
      OM = (0, CO.e)() ? (0, TO.lazy)((() => Promise.all([MO.e(275), MO.e(320), MO.e(273), MO.e(324), MO.e(358), MO.e(206)]).then((() => MO(55424))))) : null,
      DM = (0, TO.lazy)(ND.b);

    function MM() {
      var OO, DO, MO, CO, RO;
      const {
        t: eO
      } = (0, pO.E)(), iO = (0, zO.z)(), {
        playerName: YO,
        playerUrlName: NO
      } = (0, SO.z)(), lO = (0, SO.s)(), dO = (0, HO.i)(lO.pathname), hO = dO && ("urlId" in dO ? `urlId:${dO.urlId}` : `name:${dO.lowerCaseName}`), JO = (0, TO.useRef)(hO);
      JO.current = hO;
      const {
        userContext: BO,
        isUserContextUpdating: mO
      } = (0, xO.d)(), FO = (0, TO.useRef)(null), tO = (0, TO.useRef)(null), vO = (0, TO.useRef)(null), VO = (0, TO.useRef)(!1), bO = (0, TO.useRef)(null), nO = (0, TO.useRef)((0, IO.kc)(nD)), [OD, DD] = (0, TO.useState)((() => {
        const OO = dO && AO.b.peek(BO, dO);
        return OO ? {
          status: "loaded",
          profile: OO,
          playerKey: hO
        } : {
          status: "loading"
        }
      })), [MD, TD] = (0, TO.useState)(0);
      (0, TO.useEffect)(sO.i, []), (0, PO.e)();
      const SD = () => {
        (0, UO.navigateBackOr)(UO.navigateToHomePage)
      };
      (0, TO.useEffect)((() => {
        var OO;
        if (mO) return;
        if (!dO) return void DD({
          status: "notFound",
          playerKey: hO
        });
        const DO = "urlId" in dO && (null === (OO = tO.current) || void 0 === OO ? void 0 : OO.urlId) === dO.urlId && vO.current === BO;
        if (DO && VO.current) return;
        const MO = DO ? null : AO.b.peek(BO, dO);
        let TO = !1;
        const SO = OO => "loaded" === OO.status && (OO.playerKey === hO || "urlId" in dO && OO.profile.urlId === dO.urlId);
        return MO ? (vO.current = BO, VO.current = !1, DD({
          status: "loaded",
          profile: MO,
          playerKey: hO
        }), AO.b.invalidate(dO)) : DD((OO => SO(OO) ? OO : {
          status: "loading"
        })), async function(OO, DO) {
          if ("lowerCaseName" in DO && DO.lowerCaseName.length > kO.f) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await QO.d.getPlayerProfile(OO, DO, gO)
            }
          } catch (MO) {
            return (0, LO.b)(MO) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", MO), {
              status: "failed"
            })
          }
        }(BO, dO).then((OO => {
          TO || ("loaded" === OO.status && (vO.current = BO, VO.current = !0), DD((DO => "failed" === OO.status && SO(DO) ? DO : {
            ...OO,
            playerKey: hO
          })))
        })), () => {
          TO = !0
        }
      }), [mO, hO, BO, MD]);
      const HD = "loading" === OD.status || OD.playerKey === hO || "loaded" === OD.status && !!dO && "urlId" in dO && OD.profile.urlId === dO.urlId ? OD : {
          status: "loading"
        },
        ID = "loaded" === HD.status ? HD.profile : null,
        uD = "loading" === HD.status ? null : function(OO) {
          if ("loaded" === OO.status) {
            const {
              profile: DO
            } = OO;
            return (0, aO.O)({
              urlId: DO.urlId,
              name: DO.player.name,
              ranks: DO.player.ranks,
              socialLinks: DO.socialLinks
            })
          }
          return "notFound" === OO.status ? (0, aO.V)() : null
        }(HD),
        kD = null !== ID && void 0 !== ID && ID.urlId ? (0, HO.l)({
          urlId: ID.urlId,
          name: ID.player.name
        }) : null;
      (0, EO.d)(kD);
      const QD = null !== ID && void 0 !== ID && ID.player.cosmetics.profileEffect ? jO.f[ID.player.cosmetics.profileEffect] : void 0,
        LD = null !== ID && !mO && BO.getPlayerName().toLowerCase() === ID.player.name.toLowerCase(),
        gD = (0, dD.e)(null === ID || void 0 === ID ? void 0 : ID.player.name),
        zD = LD && BO.playerHasRank("youtuber");
      tO.current = ID;
      const ED = (0, TO.useCallback)((() => {
          if (!dO) return Promise.resolve(!1);
          AO.b.invalidate(dO);
          const OO = AO.b.get(BO, dO).then((DO => {
            const MO = bO.current;
            return MO && MO !== OO ? MO : JO.current === hO && (VO.current = !0, DD({
              status: "loaded",
              profile: DO,
              playerKey: hO
            }), !0)
          })).catch((DO => {
            console.error("Failed to refresh user profile", DO);
            const MO = bO.current;
            return !(!MO || MO === OO) && MO
          }));
          return bO.current = OO, OO
        }), [hO, BO]),
        PD = (0, TO.useMemo)((() => function(OO) {
          return null !== OO && void 0 !== OO && OO.privacy ? OO.privacy : void 0 === (null === OO || void 0 === OO ? void 0 : OO.playDaysVisibility) ? null : {
            playDays: OO.playDaysVisibility
          }
        }(ID)), [ID]),
        xD = (0, ND.g)(BO, LD ? ND.f : gD && null !== (OO = null === ID || void 0 === ID ? void 0 : ID.urlId) && void 0 !== OO ? OO : null),
        XD = xD.refetch,
        pD = (0, TO.useCallback)((OO => ("playDays" !== OO && "timePlayed" !== OO || XD(), ED())), [ED, XD]),
        {
          privacy: wD,
          setVisibility: CD
        } = function(OO, DO, MO, SO) {
          const {
            picks: HO,
            setPick: IO
          } = (0, WD.e)(OO, DO, fD, SO, "Failed to set profile visibility");
          return {
            privacy: (0, TO.useMemo)((() => null === MO ? null : {
              ...MO,
              ...HO
            }), [MO, HO]),
            setVisibility: IO
          }
        }(BO, null !== (DO = null === ID || void 0 === ID ? void 0 : ID.player.name) && void 0 !== DO ? DO : null, PD, pD),
        ZD = (0, TO.useCallback)((OO => {
          CD("playDays", OO)
        }), [CD]),
        KD = function(OO) {
          const {
            userContext: DO,
            isUserContextUpdating: MO
          } = (0, xO.d)(), TO = (0, oD.j)({
            enabled: OO && !MO
          });
          return OO && null !== TO ? DO.isLoggedIn() ? TO.length > 0 ? "quiet" : hD.featureFlags.useLogin ? "quietSignOutOnly" : null : TO.length > 0 ? "prominent" : null : null
        }(LD),
        {
          isEditingName: UD,
          startEditingName: AD,
          stopEditingName: RD,
          onOwnNameChanged: jD
        } = function(OO, DO, MO, SO) {
          const IO = (0, UO.useNavigatePreserveSearch)(),
            [uO, kO] = (0, TO.useState)(!1),
            aO = (0, TO.useRef)(null);
          return (0, TO.useEffect)((() => {
            kO(!1)
          }), [OO]), {
            isEditingName: uO,
            startEditingName: (0, TO.useCallback)((OO => {
              aO.current = OO, kO(!0)
            }), []),
            stopEditingName: (0, TO.useCallback)((() => {
              kO(!1)
            }), []),
            onOwnNameChanged: (0, TO.useCallback)((OO => {
              var TO;
              const uO = aO.current;
              aO.current = null;
              const QO = null !== uO && (null === (TO = DO.current) || void 0 === TO ? void 0 : TO.player.name) === uO.player.name && DO.current.urlId === uO.urlId;
              (0, GD.unstable_batchedUpdates)((() => {
                kO(!1), QO && uO.urlId && MO((DO => "loaded" !== DO.status || DO.profile.urlId !== uO.urlId ? DO : {
                  ...DO,
                  profile: {
                    ...DO.profile,
                    player: {
                      ...DO.profile.player,
                      name: OO
                    }
                  }
                }))
              })), QO && (uO.urlId ? SO() : IO((0, HO.l)({
                name: OO
              }), {
                replace: !0
              }))
            }), [SO, DO, MO])
          }
        }(hO, tO, DD, ED);
      ! function(OO, DO, MO, SO, IO) {
        const uO = (0, UO.useNavigatePreserveSearch)(),
          kO = (0, TO.useRef)(null);
        (0, TO.useEffect)((() => {
          if (IO || !OO) return;
          if (DO) return void(kO.current = {
            playerKey: MO,
            userContext: SO
          });
          const TO = kO.current;
          if (kO.current = null, (null === TO || void 0 === TO ? void 0 : TO.playerKey) !== MO || TO.userContext === SO) return;
          const aO = SO.getPlayerName();
          aO ? uO((0, HO.l)({
            name: aO
          }), {
            replace: !0
          }) : (0, UO.navigateToHomePage)()
        }), [IO, OO, DO, MO, SO])
      }(ID, LD, hO, BO, mO), (0, rD.e)((() => {
        UD ? RD() : SD()
      })), (0, oO.f)(LD ? ID : null, BO, ED);
      const eD = function(OO, DO, MO) {
        const SO = (0, TO.useCallback)((() => {
          var OO;
          const TO = DO.current;
          return !(!TO || null === (OO = MO.current) || void 0 === OO || !OO.isReady()) && (MO.current.setAllCosmetics(TO.player.cosmetics), !0)
        }), [DO, MO]);
        return (0, TO.useEffect)((() => {
          if (!OO) return;
          let DO, MO = !1;
          const TO = () => {
            MO || SO() || (DO = setTimeout(TO, 100))
          };
          return TO(), () => {
            MO = !0, clearTimeout(DO)
          }
        }), [OO, SO]), SO
      }(ID, tO, FO);
      return (0, WO.jsxs)("div", {
        className: yO()("PlayerProfile", {
          PlayerProfilePortrait: iO
        }),
        children: [uD && (0, WO.jsx)(uO.c, {
          meta: uD
        }), (0, WO.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [QD && (0, WO.jsx)(QD, {}), !QD && (0, WO.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${nO.current})`
            }
          })]
        }), (0, WO.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, WO.jsx)(KO.d, {
            onClick: SD,
            children: eO("general:back")
          }), ID && !mO && !LD && hD.featureFlags.useSocialFeatures && (0, WO.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, WO.jsx)(qD.d, {
              playerName: ID.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === HD.status && (0, WO.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, WO.jsx)(ZO.c, {})
        }), ("notFound" === HD.status || "failed" === HD.status) && (0, WO.jsx)(fO, {
          status: HD.status,
          shownName: null !== NO && void 0 !== NO ? NO : YO,
          onRetry: () => {
            TD((OO => OO + 1))
          }
        }), ID && (0, WO.jsxs)("div", {
          className: yO()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== OM
          }),
          children: [(0, WO.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [LD && (0, WO.jsx)(JD, {
              profile: ID,
              isEditing: UD,
              onEdit: () => {
                AD(ID)
              },
              onClose: RD,
              onRenamed: jD
            }), !LD && (0, WO.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, WO.jsx)(XO.d, {
                text: (0, wO.s)(ID.player.ranks, ID.player.name, ID.player.nameColour),
                friendBadgeFor: gD ? ID.player.name : void 0
              })
            }), (0, WO.jsx)("div", {
              className: yO()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (MO = ID.player.cosmetics.back) && void 0 !== MO ? MO : "back_none")
              }),
              children: (0, WO.jsx)(sO.e, {
                ref: FO,
                loadingOutfit: ID.player.cosmetics,
                onReady: () => {
                  eD()
                }
              })
            }), LD && (0, WO.jsx)(tD, {
              previewRef: FO,
              onClosed: () => {
                ED()
              }
            })]
          }), (0, WO.jsxs)("div", {
            className: "PlayerProfileRight",
            children: ["prominent" === KD && (0, WO.jsx)(bD, {
              mode: "prominent"
            }), (0, WO.jsx)(qO, {
              profile: ID
            }), (0, WO.jsx)(aD, {
              profileTags: ID.profileTags
            }), LD && (0, WO.jsx)(YD, {}), void 0 !== ID.playDays && (0, WO.jsx)(GO, {
              playDays: ID.playDays,
              hidden: !0 === ID.playDaysHidden,
              extraPlayedDay: LD && void 0 !== ID.playDaysVisibility ? (0, lD.c)(ID.player.name) : null,
              visibility: null !== (CO = null === wD || void 0 === wD ? void 0 : wD.playDays) && void 0 !== CO ? CO : null,
              onVisibilityChange: ZD,
              userContext: BO,
              ownStreak: LD ? ID : null,
              streakSaveWaitMs: LD && null !== (RO = ID.streakSaveWaitMs) && void 0 !== RO ? RO : 0,
              lastInGameDays: LD ? (0, lD.b)(ID.player.name) : null,
              onStreakSaved: ED
            }, ID.player.name), OM && (0, WO.jsx)(TO.Suspense, {
              fallback: null,
              children: (0, WO.jsx)(OM, {
                player: ID.player,
                isOwnProfile: LD
              })
            }), (ID.socialLinks.length > 0 || zD) && (0, WO.jsx)(cO.d, {
              socialLinks: ID.socialLinks,
              editable: zD,
              userContext: BO,
              onLinksUpdated: ED
            }), (0, WO.jsx)(rO, {
              releasedGames: ID.releasedGames
            }), xD.feed && (0, WO.jsx)(TO.Suspense, {
              fallback: null,
              children: (0, WO.jsx)(DM, {
                feed: xD.feed
              })
            }), ("quiet" === KD || "quietSignOutOnly" === KD) && (0, WO.jsx)(bD, {
              mode: KD
            }), LD && void 0 !== ID.privacy && null !== wD && (0, WO.jsx)(sD, {
              privacy: wD,
              setVisibility: CD,
              feedPrivacy: xD.privacy,
              setFeedPrivacy: xD.setPrivacy
            })]
          })]
        })]
      })
    }
  },
  38789: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => XO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(7081),
      IO = MO(1489),
      uO = MO(1844),
      kO = MO(1940),
      aO = MO(1989),
      QO = MO(1804),
      LO = MO(4389),
      gO = MO(1564),
      zO = MO(1386);
    const EO = {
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

    function PO(OO) {
      let {
        platform: DO
      } = OO;
      const MO = "youtube" === DO;
      return (0, zO.jsxs)("span", {
        className: SO()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: MO
        }),
        children: [MO && (0, zO.jsx)(LO.d, {
          variant: "white"
        }), !MO && (0, zO.jsx)(uO.b, {
          name: EO[DO].icon,
          kit: "brands"
        })]
      })
    }

    function xO(OO) {
      let {
        platform: DO,
        link: MO,
        editable: TO,
        userContext: SO,
        onLinksUpdated: LO
      } = OO;
      const {
        t: xO
      } = (0, IO.E)(), XO = EO[DO];
      if (!MO && !TO) return null;

      function pO() {
        var OO;
        if (!SO || !LO) return;
        QO.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: XO.name
            }
          },
          prefixText: HO.v[DO],
          placeholderText: "playBloxd",
          initialValue: null !== (OO = null === MO || void 0 === MO ? void 0 : MO.handle) && void 0 !== OO ? OO : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: MO ? "general:remove" : void 0
        }).getResult().then((async OO => {
          if ("notificationTornDown" !== OO && null !== OO) try {
            "submit" === OO.type ? await aO.d.setSocialLink(SO, DO, OO.value) : await aO.d.clearSocialLink(SO, DO), LO()
          } catch (MO) {
            console.error("Failed to update social link", MO), QO.NotificationProvider.showAlertPopup({
              title: MO.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (MO) {
        const OO = `@${MO.handle}`;
        return (0, zO.jsxs)(gO.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": XO.color
          },
          href: MO.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, zO.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, zO.jsx)(PO, {
              platform: DO
            }), (0, zO.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, zO.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: OO
              })
            })]
          }), TO && (0, zO.jsx)(gO.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, kO.kb)({
              stopPropagation: !0
            }),
            onClick: OO => {
              OO.stopPropagation(), OO.preventDefault(), pO()
            },
            children: (0, zO.jsx)(uO.b, {
              name: "pen-to-square"
            })
          }), !TO && (0, zO.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, zO.jsx)(uO.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, zO.jsxs)(gO.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": XO.color
        },
        ...(0, kO.kb)(),
        onClick: () => {
          pO()
        },
        children: [(0, zO.jsx)(PO, {
          platform: DO
        }), (0, zO.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, zO.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: XO.name
          }), (0, zO.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: xO("homePage:profileSocialLinkAdd")
          })]
        }), (0, zO.jsx)(gO.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, zO.jsx)(uO.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function XO(OO) {
      let {
        socialLinks: DO,
        editable: MO = !1,
        userContext: TO,
        onLinksUpdated: SO
      } = OO;
      if (!MO && 0 === DO.length) return null;
      const IO = new Map(DO.map((OO => [OO.platform, OO]))),
        uO = MO ? HO.s : DO.map((OO => OO.platform));
      return (0, zO.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, zO.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: uO.map((OO => (0, zO.jsx)(xO, {
            platform: OO,
            link: IO.get(OO),
            editable: MO,
            userContext: TO,
            onLinksUpdated: SO
          }, OO)))
        })
      })
    }
  },
  9954: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      f: () => uO,
      g: () => aO
    });
    var TO = MO(63),
      SO = MO(1989),
      HO = MO(9960);

    function IO() {
      return MO.e(188).then((() => MO(43718)))
    }
    const uO = "own";

    function kO(OO, DO, MO) {
      return SO.d.setFriendsFeedPrivacy(OO, DO, MO)
    }

    function aO(OO, DO) {
      var MO;
      const [aO, QO] = (0, TO.useState)(null), [LO, gO] = (0, TO.useState)(null), zO = (0, TO.useRef)({
        userContext: OO,
        target: DO
      });
      zO.current = {
        userContext: OO,
        target: DO
      };
      const EO = (0, TO.useRef)(0),
        PO = (0, TO.useCallback)(((OO, DO) => {
          const MO = () => zO.current.userContext === OO && zO.current.target === DO;
          if (!MO()) return Promise.resolve(!1);
          const TO = ++EO.current;
          return gO(null), SO.d.getFriendsFeed(OO, DO === uO ? null : DO).then((SO => {
            if (TO !== EO.current || !MO()) return !1;
            const HO = null === SO.ffEntries ? null : {
              entries: SO.ffEntries,
              players: SO.ffPlayers,
              isOwn: DO === uO,
              viewerName: OO.getPlayerName(),
              fetchedAt: Date.now()
            };
            return QO({
              userContext: OO,
              target: DO,
              feed: HO,
              privacy: SO.ffPrivacy
            }), gO(null), !0
          }), (SO => (console.error("Failed to get the friends feed", SO), TO === EO.current && MO() && gO({
            userContext: OO,
            target: DO
          }), !1)))
        }), []),
        xO = (0, TO.useCallback)((() => {
          EO.current++
        }), []),
        XO = (0, TO.useCallback)((() => null === DO ? Promise.resolve(!1) : PO(OO, DO)), [OO, DO, PO]),
        {
          picks: pO,
          setPick: wO
        } = (0, HO.e)(OO, DO, kO, XO, "Failed to set friends feed privacy");
      (0, TO.useEffect)((() => {
        if (null !== DO) return IO(), PO(OO, DO), xO
      }), [OO, DO, PO, xO]);
      const CO = (null === aO || void 0 === aO ? void 0 : aO.target) === DO && aO.userContext === OO ? aO : null,
        ZO = (0, TO.useMemo)((() => null !== CO && void 0 !== CO && CO.privacy ? {
          ...CO.privacy,
          ...pO
        } : null), [CO, pO]);
      let KO = "waiting";
      return CO ? KO = "answered" : (null === LO || void 0 === LO ? void 0 : LO.target) === DO && LO.userContext === OO && (KO = "failed"), {
        feed: null !== (MO = null === CO || void 0 === CO ? void 0 : CO.feed) && void 0 !== MO ? MO : null,
        privacy: ZO,
        answer: KO,
        setPrivacy: wO,
        refetch: XO
      }
    }
  },
  9960: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(63),
      SO = MO(1804);

    function HO(OO, DO, MO) {
      const TO = {
        ...OO
      };
      return TO[DO] = MO, TO
    }

    function IO(OO, DO, MO, IO, uO) {
      const [kO, aO] = (0, TO.useState)(null), [QO, LO] = (0, TO.useState)(DO);
      QO !== DO && (LO(DO), aO(null));
      const gO = (0, TO.useRef)({}),
        zO = (0, TO.useRef)(0),
        EO = (0, TO.useRef)(null),
        PO = (0, TO.useRef)({}),
        xO = (0, TO.useRef)(!0);
      (0, TO.useEffect)((() => (xO.current = !0, () => {
        xO.current = !1
      })), []);
      const XO = (0, TO.useCallback)(((OO, DO, MO) => {
          aO((TO => {
            const SO = (null === TO || void 0 === TO ? void 0 : TO.userContext) === OO ? TO.bySection : {};
            return {
              userContext: OO,
              bySection: HO(SO, DO, MO)
            }
          }))
        }), []),
        pO = (0, TO.useCallback)(((DO, TO) => {
          var kO;
          const aO = ++zO.current;
          gO.current[DO] = aO, XO(OO, DO, TO);
          const QO = () => gO.current[DO] === aO;
          PO.current[DO] = (null !== (kO = PO.current[DO]) && void 0 !== kO ? kO : Promise.resolve()).then((() => MO(OO, DO, TO))).then((() => {
            var MO;
            const SO = (null === (MO = EO.current) || void 0 === MO ? void 0 : MO.userContext) === OO ? EO.current.bySection : {};
            EO.current = {
              userContext: OO,
              bySection: HO(SO, DO, TO)
            }, QO() && IO(DO)
          }), (MO => {
            if (console.error(uO, DO, MO), QO()) {
              if (xO.current) {
                XO(OO, DO, (() => {
                  var MO;
                  return (null === (MO = EO.current) || void 0 === MO ? void 0 : MO.userContext) === OO ? EO.current.bySection[DO] : void 0
                })());
                const TO = null === MO || void 0 === MO ? void 0 : MO.errorMessageForUser;
                SO.NotificationProvider.showAlertPopup({
                  title: null !== TO && void 0 !== TO ? TO : "general:error",
                  confirmText: "general:ok"
                })
              }
              IO(DO).then((MO => {
                MO && xO.current && QO() && XO(OO, DO, void 0)
              }))
            }
          }))
        }), [OO, MO, IO, uO, XO]);
      return {
        picks: (0, TO.useMemo)((() => {
          const DO = {},
            MO = (null === kO || void 0 === kO ? void 0 : kO.userContext) === OO ? kO.bySection : {};
          for (const OO of Object.keys(MO)) {
            const TO = MO[OO];
            void 0 !== TO && (DO[OO] = TO)
          }
          return DO
        }), [kO, OO]),
        setPick: pO
      }
    }
  },
  9839: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO
    });
    var TO = MO(63),
      SO = MO(2014),
      HO = MO(2601),
      IO = MO(1357);

    function uO() {
      const OO = (0, SO.s)();
      (0, TO.useEffect)((() => {
        HO.gameBridge.send("leaveGame", {
          reloadPath: null
        }), IO.i.close({
          gameState: "landingPage"
        })
      }), [OO.key])
    }
  },
  39115: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      f: () => IO
    });
    var TO = MO(2601),
      SO = MO(1989);
    const HO = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(OO, DO) {
        OO !== this.userContext && this.sendHeld(), this.userContext = OO;
        for (const [TO, SO] of DO) this.pending.set(TO, SO);
        if (null !== this.timer) return;
        const MO = this.lastSentAt + 1100 - Date.now();
        MO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), MO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(OO) {
        const DO = Array.from(this.pending, (OO => {
          let [DO, MO] = OO;
          return {
            lD: DO,
            dD: MO
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const MO = this.heldWaiters;
        this.heldWaiters = [];
        const TO = SO.d.updateCosmetics(OO, DO).then((() => !0), (OO => (console.error("Failed to update cosmetics", OO), !1))),
          HO = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([HO, TO]).then((OO => {
          let [DO, MO] = OO;
          return this.sendsInFlight--, DO && MO
        })), this.inFlight.then((OO => {
          for (const DO of MO) DO(OO)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((OO => {
          this.heldWaiters.push(OO)
        }))
      }
    };

    function IO() {
      return HO.whenSaved()
    }

    function uO(OO, DO) {
      for (const [MO, TO] of DO) OO.setPlayerCosmetics(MO, TO);
      if (null === TO.gameBridge.latest("connectedGame").websocketUrl) HO.save(OO, DO);
      else
        for (const [MO, SO] of DO) TO.gameBridge.send("updateMyCosmetic", {
          lD: MO,
          dD: SO
        })
    }
  },
  38787: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => pO,
      g: () => aO,
      k: () => PO,
      l: () => EO
    });
    var TO = MO(662),
      SO = MO(1552),
      HO = MO(1501),
      IO = MO(1415),
      uO = MO(2332);
    const kO = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function aO(OO) {
      return kO[OO]
    }

    function QO(OO) {
      return (0, uO.d)(OO) ? "outdated" : OO instanceof TO.b ? 429 === OO.httpCode ? "busy" : "server" : "offline"
    }

    function LO(OO, DO, MO) {
      return (0, IO.postJsonWithMetricsCookiesAndJsonResponse)(`${HO.clientSideServerUrls.indexUrl}${DO}`, MO, {
        retries: 3
      }, OO.getMetricsCookies()).catch((OO => (console.error("Bad response from the server when trying to change name:", DO, OO), {
        outcome: "failed",
        failure: QO(OO)
      })))
    }

    function gO(OO) {
      return "outcome" in OO && "failed" === OO.outcome
    }

    function zO(OO) {
      return console.error("Error when trying to get with new name from DB", OO), {
        outcome: "refused",
        message: OO
      }
    }
    async function EO(OO) {
      const DO = await LO(OO, "/index/name/random", {});
      return gO(DO) ? DO : "err" in DO ? zO(DO.err) : (OO.setPlayerName(DO.name), {
        outcome: "changed",
        name: DO.name
      })
    }
    async function PO(OO, DO) {
      const MO = await LO(OO, "/index/name/update", {
        name: DO
      });
      return gO(MO) ? MO : "err" in MO ? zO(MO.err) : MO.nameExists ? {
        outcome: "taken"
      } : (OO.setPlayerName(DO), {
        outcome: "changed",
        name: DO
      })
    }

    function xO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const TO = 1 === DO ? 1 : 10 ** (DO - 1),
        HO = String(TO + Math.floor(MO() * (10 ** DO - TO)));
      return `${OO.slice(0,SO.f-DO)}${HO}`
    }
    const XO = [1, 2, 3, 4];
    async function pO(OO, DO) {
      const MO = await PO(OO, DO);
      if ("taken" !== MO.outcome) return MO;
      for (const TO of XO) {
        const MO = xO(DO, TO),
          SO = await PO(OO, MO);
        if ("taken" !== SO.outcome) return SO
      }
      return {
        outcome: "taken"
      }
    }
  },
  9951: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      g: () => SO,
      h: () => HO
    });
    const TO = 3,
      SO = ["gameAndTime", "gameOnly", "hidden"],
      HO = ["shown", "hidden"]
  },
  9822: () => {},
  9827: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);