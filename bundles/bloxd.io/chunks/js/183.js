export const id = 183;
export const ids = [183];
export const modules = {
  10213: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      f: () => TU
    });
    var nU = eU(5088),
      FU = eU(4090),
      OU = eU(5275),
      pU = eU(1435);

    function KU(UU) {
      let {
        item: jU
      } = UU;
      if ("giftVoucher" === jU.kind) {
        const UU = (0, nU.d)(jU.pack);
        return null === UU ? null : (0, pU.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: UU,
          alt: "",
          draggable: !1
        })
      }
      const eU = function(UU) {
        switch (UU.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: UU.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: UU.currency, amount: UU.amount
            };
          default:
            return null
        }
      }(jU);
      return null === eU ? null : (0, pU.jsx)(OU.d, {
        reward: eU
      })
    }

    function TU(UU, jU) {
      switch (UU.kind) {
        case "giftVoucher":
          return {
            title: (0, FU.i)(UU.pack), detail: jU("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: jU("metaInventory:xpBoostTitle", {
              multiplier: UU.multiplier
            }), detail: jU("metaInventory:xpBoostDetail", {
              minutes: UU.minutes
            })
          };
        case "gameGold":
          return {
            title: jU(`metaInventory:goldTitle_${UU.currency}`, {
              amount: UU.amount
            }), detail: jU(`metaInventory:goldArrives_${UU.currency}`)
          }
      }
    }
  },
  10219: (UU, jU, eU) => {
    function nU(UU) {
      switch (UU.kind) {
        case "giftVoucher":
          return `voucher:${UU.pack}`;
        case "xpBoost":
          return `boost:${UU.multiplier}:${UU.minutes}`;
        case "gameGold":
          return `gold:${UU.currency}:${UU.amount}`
      }
    }

    function FU(UU) {
      const jU = new Map;
      for (const FU of UU) {
        var eU;
        const UU = nU(FU);
        jU.set(UU, [...null !== (eU = jU.get(UU)) && void 0 !== eU ? eU : [], FU])
      }
      return [...jU.entries()].map((UU => {
        let [jU, eU] = UU;
        return {
          key: jU,
          items: [...eU].sort(((UU, jU) => {
            var eU, nU;
            return (null !== (eU = UU.expiresAt) && void 0 !== eU ? eU : 1 / 0) - (null !== (nU = jU.expiresAt) && void 0 !== nU ? nU : 1 / 0) || UU.createdAt - jU.createdAt
          }))
        }
      }))
    }
    eU.d(jU, {
      c: () => FU
    })
  },
  39207: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => lU
    });
    var nU = eU(70),
      FU = eU(1609),
      OU = eU(1527),
      pU = eU(113),
      KU = eU(39211),
      TU = eU(1468),
      wU = eU(1979),
      qU = eU(2351),
      uU = eU(1899),
      AU = eU(1435);

    function lU(UU) {
      var jU;
      let {
        onRenamed: eU,
        passEscape: lU = !1,
        autoFocus: JU = !1
      } = UU;
      const {
        t: WU
      } = (0, OU.P)(), {
        userContext: aU
      } = (0, TU.b)(), [zU, fU] = (0, nU.useState)(null !== (jU = aU.getPlayerName()) && void 0 !== jU ? jU : ""), [tU, HU] = (0, nU.useState)(null), [DU, RU] = (0, nU.useState)(!1), LU = (0, nU.useRef)(null), SU = (0, nU.useRef)(eU);
      SU.current = eU;
      const cU = (0, nU.useRef)(!0);

      function NU(UU) {
        UU !== zU && ((0, FU.o)(UU) ? (UU = (0, FU.r)(UU), HU(WU("homePage:nameCharacters"))) : HU(null), LU.current && (LU.current.value = UU), fU(UU))
      }
      return (0, nU.useEffect)((() => (cU.current = !0, () => {
        cU.current = !1
      })), []), (0, nU.useEffect)((() => {
        var UU;
        fU(null !== (UU = aU.getPlayerName()) && void 0 !== UU ? UU : "")
      }), [aU]), (0, nU.useEffect)((() => {
        var UU;
        JU && (null === (UU = LU.current) || void 0 === UU || UU.focus())
      }), []), (0, AU.jsxs)(AU.Fragment, {
        children: [(0, AU.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, AU.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [pU.featureFlags.canChangeName && (0, AU.jsx)(qU.c, {
              className: "EnterName",
              placeholderText: WU("homePage:enterName"),
              maxLength: FU.i,
              defaultValue: zU,
              onValueChange: UU => {
                NU(UU)
              },
              forcedText: DU || !pU.featureFlags.canChangeName ? zU : null,
              blurOnEnter: !0,
              passEscape: lU,
              domRef: LU
            }), (0, AU.jsx)(wU.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                NU((0, FU.h)())
              },
              children: (0, AU.jsx)(uU.c, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !pU.featureFlags.canChangeName && (0, AU.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, FU.d)(zU, !pU.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, AU.jsx)(wU.f, {
            className: "ChooseNameButton",
            disabled: DU || zU === aU.getPlayerName(),
            onClick: () => {
              zU.length < FU.l ? HU(WU("homePage:changeNameMinLengthError", {
                length: FU.l
              })) : zU.length > FU.i ? HU(WU("homePage:changeNameMaxLengthError", {
                length: FU.i
              })) : (RU(!0), HU(null), (0, KU.k)(aU, zU).then((UU => {
                var jU;
                "changed" === UU.outcome && (null === (jU = SU.current) || void 0 === jU || jU.call(SU, UU.name));
                cU.current && (RU(!1), "taken" === UU.outcome ? HU(WU("homePage:nameTaken")) : "refused" === UU.outcome ? HU(UU.message) : "failed" === UU.outcome && HU(WU((0, KU.h)(UU.failure))))
              })))
            },
            children: WU("general:choose")
          })]
        }), tU && (0, AU.jsx)("div", {
          className: "ChooseAccNameError",
          children: tU
        })]
      })
    }
  },
  39202: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => uU,
      d: () => qU
    });
    var nU = eU(1527),
      FU = eU(113),
      OU = eU(7394),
      pU = eU(1468),
      KU = eU(1979),
      TU = eU(1899),
      wU = eU(1435);

    function qU(UU) {
      return FU.featureFlags.useLogin && (null !== UU.loggedInInfo || UU.isLoggedIn())
    }

    function uU(UU) {
      let {
        className: jU
      } = UU;
      const {
        t: eU
      } = (0, nU.P)(), {
        userContext: FU
      } = (0, pU.b)();
      return qU(FU) ? (0, wU.jsxs)(KU.T, {
        onClick: () => {
          (0, OU.f)(FU.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: FU.type
        },
        className: jU,
        children: [(0, wU.jsx)(TU.c, {
          name: "right-from-bracket"
        }), eU("auth:signOut")]
      }) : null
    }
  },
  42070: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => ee
    });
    var nU = eU(70),
      FU = eU(2051),
      OU = eU(803),
      pU = eU(474),
      KU = eU(2183),
      TU = eU(1609),
      wU = eU(2076),
      qU = eU(2020),
      uU = eU(5591);
    const AU = {
      retries: 2,
      minTimeout: 2e3
    };
    var lU = eU(1466),
      JU = eU(2177),
      WU = eU(10208),
      aU = eU(1468),
      zU = eU(2648),
      fU = eU(1527),
      tU = eU(448),
      HU = eU(4542),
      DU = eU(1985),
      RU = eU(6735),
      LU = eU(2037),
      SU = eU(4954),
      cU = eU(5028),
      NU = eU(10197),
      XU = eU(4093),
      oU = eU(1406),
      EU = eU.n(oU),
      BU = eU(1899),
      ZU = eU(1979),
      rU = eU(1435);

    function YU(UU) {
      let {
        status: jU,
        shownName: eU,
        onRetry: nU
      } = UU;
      const {
        t: FU
      } = (0, fU.P)();
      return (0, rU.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, rU.jsx)(BU.c, {
          name: "face-dizzy"
        }), (0, rU.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === jU ? FU("socialBar:playerNotFound", {
            playerName: eU
          }) : FU("playerProfile:loadFailed")
        }), "failed" === jU && (0, rU.jsx)(ZU.f, {
          onClick: nU,
          children: FU("general:tryAgain")
        })]
      })
    }
    var IU = eU(1621);

    function GU(UU) {
      let {
        icon: jU,
        label: eU,
        value: nU,
        tone: FU
      } = UU;
      return (0, rU.jsxs)(IU.c, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${FU}`,
        children: [(0, rU.jsx)(BU.c, {
          name: jU,
          className: "PlayerProfileStatIcon"
        }), (0, rU.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, rU.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: eU
          }), (0, rU.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: nU
          })]
        })]
      })
    }
    var hU = eU(5232);

    function VU(UU) {
      var jU;
      let {
        profile: eU
      } = UU;
      const {
        t: nU,
        selectedLanguage: FU
      } = (0, fU.P)();
      let OU = nU("homePage:profileUnknown");
      if (eU.lastOnline) {
        const UU = (0, fU.t)(FU.code, "homePage:profileTimeAgo");
        OU = nU("homePage:profileTimeAgo", {
          time: (0, pU.$)(UU, eU.lastOnline, Date.now())
        })
      }
      let KU = nU("homePage:profileUnknown");
      eU.accountCreatedAt && (KU = new Date(eU.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const TU = null !== (jU = eU.matchesPlayed) && void 0 !== jU ? jU : 0;
      return (0, rU.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== eU.timePlayedHidden && (0, rU.jsx)(GU, {
          tone: "indigo",
          icon: "hourglass",
          label: nU("homePage:profileTimePlayed"),
          value: (0, hU.c)(eU.totalPlayMinutes)
        }), (0, rU.jsx)(GU, {
          tone: "teal",
          icon: "wifi",
          label: nU("homePage:profileLastOnline"),
          value: OU
        }), (0, rU.jsx)(GU, {
          tone: "pink",
          icon: "calendar",
          label: nU("homePage:profileJoined"),
          value: KU
        }), TU > 0 && (0, rU.jsx)(GU, {
          tone: "orange",
          icon: "swords",
          label: nU("homePage:profileMatchesPlayed"),
          value: TU.toLocaleString()
        })]
      })
    }
    var yU = eU(6668);

    function iU(UU) {
      let {
        releasedGames: jU
      } = UU;
      const {
        t: eU
      } = (0, fU.P)();
      return (0, rU.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, rU.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: eU("homePage:profileReleasedGames")
        }), 0 === jU.length && (0, rU.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: eU("homePage:profileNoReleasedGames")
        }), jU.length > 0 && (0, rU.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: jU.map((UU => (0, rU.jsx)(yU.e, {
            source: {
              type: "preview",
              preview: UU
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, UU.schematicId)))
        })]
      })
    }
    var gU = eU(39217),
      QU = eU(7082);
    var CU = eU(5339),
      mU = eU(1863),
      kU = eU(7166),
      sU = eU(7168),
      bU = eU(7158);

    function MU(UU, jU, eU) {
      const nU = [];
      for (let FU = eU - (0, QU.l)(eU); FU + QU.b > jU; FU -= QU.b) {
        const OU = [];
        for (let nU = FU; nU < FU + QU.b; nU++) OU.push(nU < jU || nU > eU ? null : {
          day: nU,
          played: UU.has(nU)
        });
        nU.push({
          start: FU,
          days: OU
        })
      }
      return nU
    }
    const xU = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function vU(UU) {
      return UU instanceof HTMLElement && void 0 !== UU.dataset.day ? {
        element: UU,
        day: Number(UU.dataset.day)
      } : null
    }
    const PU = (0, nU.memo)((function(UU) {
        var jU, eU, FU, OU;
        let {
          playDays: KU,
          hidden: TU,
          extraPlayedDay: wU,
          visibility: qU,
          onVisibilityChange: uU,
          userContext: AU,
          ownStreak: lU,
          streakSaveWaitMs: JU,
          lastInGameDays: WU,
          onStreakSaved: aU
        } = UU;
        const {
          t: zU,
          selectedLanguage: tU
        } = (0, fU.P)(), [HU, DU] = (0, nU.useState)("last12Months"), [RU, LU] = (0, nU.useState)(null), [SU, cU] = (0, nU.useState)(null), {
          played: NU,
          lastDay: XU
        } = (0, nU.useMemo)((() => {
          const UU = new Set((0, QU.i)(KU));
          return null !== wU && UU.add(wU), {
            played: UU,
            lastDay: Math.max((0, QU.h)(), ...UU)
          }
        }), [KU, wU]), oU = (0, nU.useMemo)((() => new Set(null === lU || void 0 === lU ? void 0 : lU.savedPlayDays)), [null === lU || void 0 === lU ? void 0 : lU.savedPlayDays]), BU = (0, nU.useMemo)((() => new Set(null === lU || void 0 === lU ? void 0 : lU.frozenPlayDays)), [null === lU || void 0 === lU ? void 0 : lU.frozenPlayDays]), ZU = null !== (jU = null === lU || void 0 === lU ? void 0 : lU.streakSavePrice) && void 0 !== jU ? jU : null, YU = null !== (eU = null === lU || void 0 === lU ? void 0 : lU.streakFreezePrice) && void 0 !== eU ? eU : null, GU = null !== ZU, hU = (0, nU.useMemo)((() => {
          if (!GU) return null;
          const UU = function(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let nU = jU - 1; nU >= jU - eU; nU--)
              if (!UU.has(nU)) return UU.has(nU - 1) ? nU : null;
            return null
          }(new Set((0, QU.i)(KU)), XU);
          return null !== UU && null !== WU && UU >= WU.first && UU <= WU.last ? null : UU
        }), [GU, KU, XU, WU]), VU = null !== hU || null !== YU, [yU, iU] = (0, nU.useState)(0), gU = (0, nU.useMemo)((() => {
          var UU;
          const jU = null === WU ? null : null !== (UU = WU.endedAt) && void 0 !== UU ? UU : Date.now(),
            eU = Math.max(Date.now() + JU, null === jU ? 0 : jU + 3e5);
          return eU > Date.now() ? eU : null
        }), [JU, WU, KU, yU]);
        (0, nU.useEffect)((() => {
          if (null === gU || !VU) return;
          const UU = setTimeout((() => {
            aU().finally((() => {
              iU((UU => UU + 1))
            }))
          }), gU - Date.now());
          return () => {
            clearTimeout(UU)
          }
        }), [gU, VU, aU]);
        const PU = (0, nU.useCallback)(((UU, jU) => {
            cU(null === UU ? null : {
              refusal: UU,
              day: jU
            })
          }), []),
          [dU, Uj] = (0, nU.useState)(null),
          jj = null === SU || null === hU || SU.day !== hU && "dayChanged" !== SU.refusal || "inGame" === SU.refusal && null === gU ? null : SU.refusal,
          ej = (0, QU.o)(XU),
          {
            weeks: nj,
            daysPlayed: Fj,
            streak: Oj
          } = (0, nU.useMemo)((() => {
            const {
              first: UU,
              last: jU
            } = (0, QU.g)(HU, XU);
            let eU = 0;
            for (const nU of NU) nU >= UU && nU <= jU && !BU.has(nU) && eU++;
            return {
              weeks: MU(NU, UU, jU),
              daysPlayed: eU,
              streak: (0, QU.f)(NU, XU)
            }
          }), [NU, XU, HU, BU]),
          pj = (0, nU.useMemo)((() => {
            const UU = [{
              value: "last12Months",
              label: zU("homePage:profileDaysPlayedLast12Months")
            }];
            for (let jU = ej; jU >= QU.c; jU--) UU.push({
              value: String(jU),
              label: String(jU)
            });
            return UU
          }), [ej, zU]),
          Kj = (0, nU.useMemo)((() => new Intl.DateTimeFormat(tU.code, {
            month: "short",
            timeZone: "UTC"
          })), [tU.code]),
          Tj = (0, nU.useMemo)((() => QU.q.map((UU => ({
            value: UU,
            label: zU(xU[UU])
          })))), [zU]),
          wj = (0, nU.useCallback)((UU => {
            if ("mouse" !== UU.pointerType) return;
            const jU = vU(UU.target),
              eU = UU.target === UU.currentTarget || UU.target instanceof HTMLElement && UU.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === jU && eU || LU(jU)
          }), []),
          qj = (0, nU.useCallback)((UU => {
            "mouse" === UU.pointerType && LU(null)
          }), []),
          uj = (0, nU.useCallback)((UU => {
            LU(vU(UU.target))
          }), []),
          Aj = (0, nU.useCallback)((() => {
            LU(null)
          }), []);
        return (0, rU.jsxs)(IU.c, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [TU && (0, rU.jsxs)(rU.Fragment, {
            children: [(0, rU.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: zU("homePage:profileDaysPlayed")
            }), (0, rU.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: zU("homePage:profileDaysPlayedHidden")
            })]
          }), !TU && (0, rU.jsxs)(rU.Fragment, {
            children: [(0, rU.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, rU.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === Fj ? zU("homePage:profileDaysPlayedCountOne") : zU("homePage:profileDaysPlayedCount", {
                  count: Fj.toLocaleString(tU.code)
                })
              }), Oj > 0 && (0, rU.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: zU("homePage:profileDaysPlayedStreak", {
                  count: Oj.toLocaleString(tU.code)
                })
              }), (null !== ZU || null !== YU) && (0, rU.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== hU && null !== ZU && (0, rU.jsx)(sU.d, {
                  day: hU,
                  today: XU,
                  played: NU,
                  price: ZU,
                  disabled: null !== gU,
                  userContext: AU,
                  onSaved: aU,
                  onError: PU
                }), null !== YU && (0, rU.jsx)(bU.c, {
                  held: null !== (FU = null === lU || void 0 === lU ? void 0 : lU.streakFreezes) && void 0 !== FU ? FU : 0,
                  price: YU,
                  disabled: null !== gU,
                  userContext: AU,
                  onBought: aU,
                  onError: Uj
                })]
              }), (0, rU.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, rU.jsx)(CU.e, {
                  options: pj,
                  value: null !== (OU = pj.find((UU => UU.value === String(HU)))) && void 0 !== OU ? OU : pj[0],
                  onChange: UU => {
                    LU(null), DU("last12Months" === UU.value ? "last12Months" : Number(UU.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== qU && (0, rU.jsx)(CU.e, {
                  options: Tj,
                  value: qU,
                  label: zU("homePage:profileVisibility"),
                  onChange: UU => {
                    UU.value !== qU && uU(UU.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, rU.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: wj,
              onPointerLeave: qj,
              onClick: uj,
              children: nj.map((UU => {
                let {
                  start: jU,
                  days: eU
                } = UU;
                const nU = function(UU) {
                  for (const jU of UU)
                    if (null !== jU && 1 === new Date(jU.day * pU.i).getUTCDate()) return jU.day;
                  return null
                }(eU);
                return (0, rU.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, rU.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === nU ? null : Kj.format(nU * pU.i)
                  }), eU.map(((UU, jU) => (0, rU.jsx)("div", {
                    className: EU()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === UU || void 0 === UU ? void 0 : UU.played,
                      PlayerProfilePlayGraphSaved: null !== UU && oU.has(UU.day),
                      PlayerProfilePlayGraphFrozen: null !== UU && BU.has(UU.day),
                      PlayerProfilePlayGraphOutside: null === UU,
                      PlayerProfilePlayGraphShown: null !== UU && UU.day === (null === RU || void 0 === RU ? void 0 : RU.day)
                    }),
                    "data-day": null === UU ? void 0 : UU.day
                  }, jU)))]
                }, jU)
              }))
            }), null !== RU && (0, rU.jsx)(mU.h, {
              reference: RU.element,
              placement: "top",
              className: "",
              onPressOutside: Aj,
              children: BU.has(RU.day) ? zU("streakSave:frozenDay", {
                day: (0, kU.b)(tU.code, RU.day)
              }) : oU.has(RU.day) ? zU("streakSave:savedDay", {
                day: (0, kU.b)(tU.code, RU.day)
              }) : (0, kU.b)(tU.code, RU.day)
            }), null !== jj && (0, rU.jsx)(sU.g, {
              refusal: jj
            }), null === jj && null !== dU && (0, rU.jsx)(sU.g, {
              refusal: dU
            }), null === jj && null === dU && VU && null !== gU && (0, rU.jsx)(sU.i, {})]
          })]
        })
      })),
      dU = {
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
      Uj = (Object.keys(dU), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function jj(UU) {
      if ("string" !== typeof UU) return null;
      const jU = UU.indexOf(":"),
        eU = UU.slice(0, jU),
        nU = UU.slice(jU + 1);
      return jU <= 0 || ! function(UU) {
        return "string" === typeof UU && Object.prototype.hasOwnProperty.call(dU, UU)
      }(eU) || ! function(UU) {
        return "string" === typeof UU && Uj.test(UU)
      }(nU) ? null : {
        family: eU,
        month: nU
      }
    }

    function ej(UU) {
      return null !== jj(UU)
    }

    function nj(UU) {
      return dU[jj(UU).family]
    }

    function Fj(UU) {
      const [jU, eU] = UU.split("-").map(Number);
      return Date.UTC(jU, eU - 1, 1)
    }
    var Oj = eU(1853),
      pj = eU(5063);
    const Kj = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function Tj() {
      const {
        t: UU,
        selectedLanguage: jU
      } = (0, fU.P)(), eU = (0, nU.useMemo)((() => new Intl.DateTimeFormat(jU.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [jU.code]);
      return jU => {
        const {
          month: nU
        } = jj(jU);
        return UU(nj(jU).nameKey, {
          month: eU.format(Fj(nU))
        })
      }
    }

    function wj(UU) {
      var jU;
      let {
        profileTags: eU
      } = UU;
      const {
        t: nU
      } = (0, fU.P)(), FU = Tj(), OU = null !== (jU = null === eU || void 0 === eU ? void 0 : eU.tags.filter(ej)) && void 0 !== jU ? jU : [];
      return eU && 0 !== OU.length ? (0, rU.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, rU.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: nU("homePage:profileTagsTitle")
        }), (0, rU.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: OU.map((UU => {
            const jU = FU(UU);
            return (0, rU.jsx)("button", {
              type: "button",
              className: EU()("PlayerProfileTag", Kj[nj(UU).rarity]),
              onClick: () => {
                var jU;
                Oj.NotificationProvider.showCustomPopup({
                  body: (0, rU.jsx)(uj, {
                    tag: UU,
                    holders: eU.holders[UU],
                    detail: null === (jU = eU.details) || void 0 === jU ? void 0 : jU[UU]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: jU
            }, UU)
          }))
        })]
      }) : null
    }
    const qj = {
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

    function uj(UU) {
      let {
        tag: jU,
        holders: eU,
        detail: nU
      } = UU;
      const {
        t: FU
      } = (0, fU.P)(), OU = Tj(), {
        rarity: pU,
        descriptionKey: KU
      } = nj(jU), TU = function(UU) {
        const {
          t: jU
        } = (0, fU.P)();
        if (!UU) return null;
        const eU = [];
        void 0 !== UU.place && eU.push(jU("homePage:profileTagDetailPlace", {
          place: UU.place
        }));
        const nU = void 0 !== UU.team ? qj[UU.team] : void 0;
        return nU && (eU.push(jU(nU.team)), void 0 !== UU.teamWon && eU.push(jU(UU.teamWon ? nU.won : nU.lost))), eU.length > 0 ? eU.join(" \xb7 ") : null
      }(nU);
      let wU = null;
      return 1 === eU ? wU = FU("homePage:profileTagOnlyHolder") : void 0 !== eU && (wU = FU("homePage:profileTagHolders", {
        count: eU
      })), (0, rU.jsxs)("div", {
        className: EU()("PlayerProfileTagDetail", Kj[pU]),
        children: [(0, rU.jsx)(pj.c, {
          tier: pU,
          className: "PlayerProfileTagDetailRarity"
        }), (0, rU.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: OU(jU)
        }), (0, rU.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: FU(KU)
        }), null !== TU && (0, rU.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: TU
        }), null !== wU && (0, rU.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: wU
        })]
      })
    }
    var Aj = eU(10308);
    const lj = ["playDays", "timePlayed", "matchesPlayed"],
      Jj = QU.q;
    var Wj = eU(6818),
      aj = eU(5158),
      zj = eU(1662);
    const fj = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed"
      },
      tj = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      Hj = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function Dj(UU) {
      let {
        labelKey: jU,
        values: eU,
        valueLabelKeys: nU,
        value: FU,
        onChange: OU,
        className: pU
      } = UU;
      const {
        t: KU
      } = (0, fU.P)();
      return (0, rU.jsxs)("div", {
        className: void 0 === pU ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${pU}`,
        children: [(0, rU.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: KU(jU)
        }), (0, rU.jsx)(aj.b, {
          options: eU.map((UU => ({
            value: UU,
            label: KU(nU[UU])
          }))),
          value: FU,
          onChange: OU,
          ariaLabel: KU(jU)
        })]
      })
    }

    function Rj(UU) {
      let {
        privacy: jU,
        setPrivacy: eU
      } = UU;
      const {
        t: nU
      } = (0, fU.P)();
      return (0, rU.jsxs)(rU.Fragment, {
        children: [(0, rU.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, rU.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: nU("friendsFeed:privacyTitle")
          }), (0, rU.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: nU("friendsFeed:privacySubtitle")
          })]
        }), (0, rU.jsx)(Dj, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: Aj.e,
          valueLabelKeys: tj,
          value: jU.ffPlays,
          onChange: UU => {
            eU("ffPlays", UU)
          }
        }), (0, rU.jsx)(Dj, {
          labelKey: "friendsFeed:privacyStreaks",
          values: Aj.h,
          valueLabelKeys: Hj,
          value: jU.ffStreaks,
          onChange: UU => {
            eU("ffStreaks", UU)
          }
        })]
      })
    }

    function Lj(UU) {
      var jU;
      let {
        privacy: eU,
        setVisibility: nU,
        setFeedPrivacy: FU
      } = UU;
      const {
        t: OU
      } = (0, fU.P)(), pU = (0, Wj.f)(eU), KU = null === pU || void 0 === pU ? void 0 : pU.profile, TU = null !== (jU = null === pU || void 0 === pU ? void 0 : pU.feed) && void 0 !== jU ? jU : null;
      return (0, rU.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, rU.jsx)(zj.c, {
          children: OU("homePage:profilePrivacy")
        }), (0, rU.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [lj.map((UU => {
            var jU;
            return (0, rU.jsx)(Dj, {
              labelKey: fj[UU],
              values: Jj,
              valueLabelKeys: xU,
              value: null !== (jU = null === KU || void 0 === KU ? void 0 : KU[UU]) && void 0 !== jU ? jU : null,
              onChange: jU => {
                nU(UU, jU)
              }
            }, UU)
          })), TU && (0, rU.jsx)(Rj, {
            privacy: TU,
            setPrivacy: FU
          })]
        })]
      })
    }

    function Sj(UU) {
      let {
        privacy: jU,
        setVisibility: eU,
        feedPrivacy: FU,
        setFeedPrivacy: OU
      } = UU;
      const {
        t: pU
      } = (0, fU.P)(), KU = (0, nU.useMemo)((() => new Wj.d), []);
      (0, nU.useEffect)((() => {
        KU.set({
          profile: jU,
          feed: FU
        })
      }), [KU, jU, FU]);
      const TU = (0, nU.useRef)(eU);
      TU.current = eU;
      const wU = (0, nU.useRef)(OU);
      wU.current = OU;
      const qU = (0, nU.useRef)(null);
      return (0, nU.useEffect)((() => () => {
        var UU;
        null === (UU = qU.current) || void 0 === UU || UU.tearDownNotification()
      }), []), (0, rU.jsxs)(IU.c, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var UU;
          null === (UU = qU.current) || void 0 === UU || UU.tearDownNotification(), qU.current = Oj.NotificationProvider.showCustomPopup({
            body: (0, rU.jsx)(Lj, {
              privacy: KU,
              setVisibility: (UU, jU) => {
                TU.current(UU, jU)
              },
              setFeedPrivacy: (UU, jU) => {
                wU.current(UU, jU)
              }
            })
          })
        },
        children: [(0, rU.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, rU.jsx)(BU.c, {
            name: "lock"
          })
        }), (0, rU.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, rU.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: pU("homePage:profilePrivacy")
          }), (0, rU.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: pU("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, rU.jsx)(BU.c, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    eU(10188);
    var cj = eU(6826),
      Nj = eU(10213),
      Xj = eU(10219),
      oj = eU(7738),
      Ej = eU(5417);
    const Bj = 6;

    function Zj() {
      const {
        t: UU
      } = (0, fU.P)(), {
        userContext: jU
      } = (0, aU.b)(), eU = (0, Ej.B)(jU);
      if (null === eU || 0 === eU.items.length) return null;
      const nU = (0, Xj.c)(eU.items),
        FU = function(UU) {
          return UU.items.filter((UU => UU.isNew)).length
        }(eU) > 0;
      return (0, rU.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, rU.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, rU.jsx)(cj.b, {}), UU("metaInventory:title")]
        }), (0, rU.jsxs)(LU.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: oj.b,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, rU.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: nU.slice(0, Bj).map((UU => (0, rU.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, rU.jsx)(Nj.d, {
                item: UU.items[0]
              }), UU.items.length > 1 && (0, rU.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", UU.items.length]
              })]
            }, UU.key)))
          }), (0, rU.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [FU && (0, rU.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: UU("metaInventory:new")
            }), UU("metaInventory:seeAll"), (0, rU.jsx)(BU.c, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }
    var rj = eU(10318);

    function Yj(UU, jU, eU) {
      return qU.e.setProfileVisibility(UU, jU, eU)
    }
    var Ij = eU(10311),
      Gj = eU(7078),
      hj = eU(2736),
      Vj = eU(6756),
      yj = eU(113),
      ij = eU(7170),
      gj = eU(39207);

    function Qj(UU) {
      let {
        profile: jU,
        isEditing: eU,
        onEdit: nU,
        onClose: FU,
        onRenamed: OU
      } = UU;
      const {
        t: pU
      } = (0, fU.P)();
      return eU ? (0, rU.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, rU.jsx)(gj.d, {
          onRenamed: OU,
          passEscape: !0,
          autoFocus: !0
        }), (0, rU.jsx)(ZU.Z, {
          className: "PlayerProfileNameEditorCancel",
          onClick: FU,
          children: pU("general:cancel")
        })]
      }) : (0, rU.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: pU("playerProfile:changeName"),
        onClick: nU,
        children: [(0, rU.jsx)(zU.c, {
          text: (0, tU.m)(jU.player.ranks, jU.player.name, jU.player.nameColour)
        }), (0, rU.jsx)(BU.c, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      })
    }
    var Cj = eU(1414),
      mj = eU(4193),
      kj = eU(39551);

    function sj(UU) {
      let {
        previewRef: jU,
        onClosed: eU
      } = UU;
      const {
        t: FU
      } = (0, fU.P)(), {
        userContext: OU
      } = (0, aU.b)(), pU = (0, Cj.h)(), KU = (0, nU.useRef)(!1);
      return (0, nU.useEffect)((() => {
        var UU;
        !pU && KU.current && (KU.current = !1, null !== (UU = jU.current) && void 0 !== UU && UU.isReady() && jU.current.setAllCosmetics(OU.getPlayerCosmetics()), (0, kj.g)().then((UU => {
          UU && eU()
        })))
      }), [pU]), (0, rU.jsxs)(ZU.f, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          KU.current = !0, (0, mj.c)("profile")
        },
        children: [(0, rU.jsx)(BU.c, {
          name: "shirt"
        }), FU("general:customize")]
      })
    }
    var bj = eU(2895),
      Mj = eU(3037),
      xj = eU(39202);

    function vj(UU) {
      let {
        mode: jU
      } = UU;
      const {
        t: eU
      } = (0, fU.P)(), [FU, OU] = (0, nU.useState)(!1);
      return "prominent" === jU ? (0, rU.jsxs)(IU.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, rU.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, rU.jsx)(BU.c, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), eU("socialBar:logInToSaveProgress")]
        }), (0, rU.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: eU("savePrompt:popupBodyNoMinutes")
        }), (0, rU.jsx)(Mj.d, {
          showProgressUpdateMessage: !0
        }), (0, rU.jsx)(xj.b, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, rU.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, rU.jsxs)(IU.c, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": FU,
          onClick: () => {
            OU(!FU)
          },
          children: [(0, rU.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, rU.jsx)(BU.c, {
              name: "user"
            })
          }), (0, rU.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, rU.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: eU("homePage:account")
            }), (0, rU.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: eU("quietSignOutOnly" === jU ? "auth:signOut" : yj.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, rU.jsx)(BU.c, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), FU && (0, rU.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== jU && (0, rU.jsx)(Mj.d, {
            showProgressUpdateMessage: !0
          }), (0, rU.jsx)(xj.b, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var Pj = eU(91);
    const dj = [NU],
      Ue = (0, HU.d)() ? (0, nU.lazy)((() => Promise.all([eU.e(275), eU.e(320), eU.e(273), eU.e(324), eU.e(358), eU.e(206)]).then((() => eU(55679))))) : null,
      je = (0, nU.lazy)(Ij.c);

    function ee() {
      var UU, jU, eU, HU, NU;
      const {
        t: oU
      } = (0, fU.P)(), BU = (0, lU.t)(), {
        playerName: ZU,
        playerUrlName: IU
      } = (0, FU.A)(), GU = (0, FU.u)(), hU = (0, OU.c)(GU.pathname), yU = hU && ("urlId" in hU ? `urlId:${hU.urlId}` : `name:${hU.lowerCaseName}`), QU = (0, nU.useRef)(yU);
      QU.current = yU;
      const {
        userContext: CU,
        isUserContextUpdating: mU
      } = (0, aU.b)(), kU = (0, nU.useRef)(null), sU = (0, nU.useRef)(null), MU = (0, nU.useRef)(null), xU = (0, nU.useRef)(!1), vU = (0, nU.useRef)(null), dU = (0, nU.useRef)((0, pU.$b)(dj)), [Uj, jj] = (0, nU.useState)((() => {
        const UU = hU && cU.b.peek(CU, hU);
        return UU ? {
          status: "loaded",
          profile: UU,
          playerKey: yU
        } : {
          status: "loading"
        }
      })), [ej, nj] = (0, nU.useState)(0);
      (0, nU.useEffect)(SU.i, []), (0, WU.b)();
      const Fj = () => {
        (0, LU.navigateBackOr)(LU.navigateToHomePage)
      };
      (0, nU.useEffect)((() => {
        var UU;
        if (mU) return;
        if (!hU) return void jj({
          status: "notFound",
          playerKey: yU
        });
        const jU = "urlId" in hU && (null === (UU = sU.current) || void 0 === UU ? void 0 : UU.urlId) === hU.urlId && MU.current === CU;
        if (jU && xU.current) return;
        const eU = jU ? null : cU.b.peek(CU, hU);
        let nU = !1;
        const FU = UU => "loaded" === UU.status && (UU.playerKey === yU || "urlId" in hU && UU.profile.urlId === hU.urlId);
        return eU ? (MU.current = CU, xU.current = !1, jj({
          status: "loaded",
          profile: eU,
          playerKey: yU
        }), cU.b.invalidate(hU)) : jj((UU => FU(UU) ? UU : {
          status: "loading"
        })), async function(UU, jU) {
          if ("lowerCaseName" in jU && jU.lowerCaseName.length > TU.i) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await qU.e.getPlayerProfile(UU, jU, AU)
            }
          } catch (eU) {
            return (0, uU.c)(eU) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", eU), {
              status: "failed"
            })
          }
        }(CU, hU).then((UU => {
          nU || ("loaded" === UU.status && (MU.current = CU, xU.current = !0), jj((jU => "failed" === UU.status && FU(jU) ? jU : {
            ...UU,
            playerKey: yU
          })))
        })), () => {
          nU = !0
        }
      }), [mU, yU, CU, ej]);
      const Oj = "loading" === Uj.status || Uj.playerKey === yU || "loaded" === Uj.status && !!hU && "urlId" in hU && Uj.profile.urlId === hU.urlId ? Uj : {
          status: "loading"
        },
        pj = "loaded" === Oj.status ? Oj.profile : null,
        Kj = "loading" === Oj.status ? null : function(UU) {
          if ("loaded" === UU.status) {
            const {
              profile: jU
            } = UU;
            return (0, wU.V)({
              urlId: jU.urlId,
              name: jU.player.name,
              ranks: jU.player.ranks,
              socialLinks: jU.socialLinks
            })
          }
          return "notFound" === UU.status ? (0, wU.gb)() : null
        }(Oj),
        Tj = null !== pj && void 0 !== pj && pj.urlId ? (0, OU.d)({
          urlId: pj.urlId,
          name: pj.player.name
        }) : null;
      (0, JU.f)(Tj);
      const qj = null !== pj && void 0 !== pj && pj.player.cosmetics.profileEffect ? XU.f[pj.player.cosmetics.profileEffect] : void 0,
        uj = null !== pj && !mU && CU.getPlayerName().toLowerCase() === pj.player.name.toLowerCase(),
        Aj = (0, hj.d)(null === pj || void 0 === pj ? void 0 : pj.player.name),
        lj = uj && CU.playerHasRank("youtuber");
      sU.current = pj;
      const Jj = (0, nU.useCallback)((() => {
          if (!hU) return Promise.resolve(!1);
          cU.b.invalidate(hU);
          const UU = cU.b.get(CU, hU).then((jU => {
            const eU = vU.current;
            return eU && eU !== UU ? eU : QU.current === yU && (xU.current = !0, jj({
              status: "loaded",
              profile: jU,
              playerKey: yU
            }), !0)
          })).catch((jU => {
            console.error("Failed to refresh user profile", jU);
            const eU = vU.current;
            return !(!eU || eU === UU) && eU
          }));
          return vU.current = UU, UU
        }), [yU, CU]),
        Wj = (0, nU.useMemo)((() => function(UU) {
          return null !== UU && void 0 !== UU && UU.privacy ? UU.privacy : void 0 === (null === UU || void 0 === UU ? void 0 : UU.playDaysVisibility) ? null : {
            playDays: UU.playDaysVisibility
          }
        }(pj)), [pj]),
        aj = (0, Ij.i)(CU, uj ? Ij.f : Aj && null !== (UU = null === pj || void 0 === pj ? void 0 : pj.urlId) && void 0 !== UU ? UU : null),
        zj = aj.refetch,
        fj = (0, nU.useCallback)((UU => ("playDays" !== UU && "timePlayed" !== UU || zj(), Jj())), [Jj, zj]),
        {
          privacy: tj,
          setVisibility: Hj
        } = function(UU, jU, eU, FU) {
          const {
            picks: OU,
            setPick: pU
          } = (0, rj.d)(UU, jU, Yj, FU, "Failed to set profile visibility");
          return {
            privacy: (0, nU.useMemo)((() => null === eU ? null : {
              ...eU,
              ...OU
            }), [eU, OU]),
            setVisibility: pU
          }
        }(CU, null !== (jU = null === pj || void 0 === pj ? void 0 : pj.player.name) && void 0 !== jU ? jU : null, Wj, fj),
        Dj = (0, nU.useCallback)((UU => {
          Hj("playDays", UU)
        }), [Hj]),
        Rj = function(UU) {
          const {
            userContext: jU,
            isUserContextUpdating: eU
          } = (0, aU.b)(), nU = (0, bj.f)({
            enabled: UU && !eU
          });
          return UU && null !== nU ? jU.isLoggedIn() ? nU.length > 0 ? "quiet" : yj.featureFlags.useLogin ? "quietSignOutOnly" : null : nU.length > 0 ? "prominent" : null : null
        }(uj),
        {
          isEditingName: Lj,
          startEditingName: cj,
          stopEditingName: Nj,
          onOwnNameChanged: Xj
        } = function(UU, jU, eU, FU) {
          const pU = (0, LU.useNavigatePreserveSearch)(),
            [KU, TU] = (0, nU.useState)(!1),
            wU = (0, nU.useRef)(null);
          return (0, nU.useEffect)((() => {
            TU(!1)
          }), [UU]), {
            isEditingName: KU,
            startEditingName: (0, nU.useCallback)((UU => {
              wU.current = UU, TU(!0)
            }), []),
            stopEditingName: (0, nU.useCallback)((() => {
              TU(!1)
            }), []),
            onOwnNameChanged: (0, nU.useCallback)((UU => {
              var nU;
              const KU = wU.current;
              wU.current = null;
              const qU = null !== KU && (null === (nU = jU.current) || void 0 === nU ? void 0 : nU.player.name) === KU.player.name && jU.current.urlId === KU.urlId;
              (0, Pj.unstable_batchedUpdates)((() => {
                TU(!1), qU && KU.urlId && eU((jU => "loaded" !== jU.status || jU.profile.urlId !== KU.urlId ? jU : {
                  ...jU,
                  profile: {
                    ...jU.profile,
                    player: {
                      ...jU.profile.player,
                      name: UU
                    }
                  }
                }))
              })), qU && (KU.urlId ? FU() : pU((0, OU.d)({
                name: UU
              }), {
                replace: !0
              }))
            }), [FU, jU, eU])
          }
        }(yU, sU, jj, Jj);
      ! function(UU, jU, eU, FU, pU) {
        const KU = (0, LU.useNavigatePreserveSearch)(),
          TU = (0, nU.useRef)(null);
        (0, nU.useEffect)((() => {
          if (pU || !UU) return;
          if (jU) return void(TU.current = {
            playerKey: eU,
            userContext: FU
          });
          const nU = TU.current;
          if (TU.current = null, (null === nU || void 0 === nU ? void 0 : nU.playerKey) !== eU || nU.userContext === FU) return;
          const wU = FU.getPlayerName();
          wU ? KU((0, OU.d)({
            name: wU
          }), {
            replace: !0
          }) : (0, LU.navigateToHomePage)()
        }), [pU, UU, jU, eU, FU])
      }(pj, uj, yU, CU, mU), (0, ij.c)((() => {
        Lj ? Nj() : Fj()
      })), (0, bU.i)(uj ? pj : null, CU, Jj);
      const oj = function(UU, jU, eU) {
        const FU = (0, nU.useCallback)((() => {
          var UU;
          const nU = jU.current;
          return !(!nU || null === (UU = eU.current) || void 0 === UU || !UU.isReady()) && (eU.current.setAllCosmetics(nU.player.cosmetics), !0)
        }), [jU, eU]);
        return (0, nU.useEffect)((() => {
          if (!UU) return;
          let jU, eU = !1;
          const nU = () => {
            eU || FU() || (jU = setTimeout(nU, 100))
          };
          return nU(), () => {
            eU = !0, clearTimeout(jU)
          }
        }), [UU, FU]), FU
      }(pj, sU, kU);
      return (0, rU.jsxs)("div", {
        className: EU()("PlayerProfile", {
          PlayerProfilePortrait: BU
        }),
        children: [Kj && (0, rU.jsx)(KU.d, {
          meta: Kj
        }), (0, rU.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [qj && (0, rU.jsx)(qj, {}), !qj && (0, rU.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${dU.current})`
            }
          })]
        }), (0, rU.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, rU.jsx)(RU.d, {
            onClick: Fj,
            children: oU("general:back")
          }), pj && !mU && !uj && yj.featureFlags.useSocialFeatures && (0, rU.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, rU.jsx)(Vj.d, {
              playerName: pj.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === Oj.status && (0, rU.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, rU.jsx)(DU.e, {})
        }), ("notFound" === Oj.status || "failed" === Oj.status) && (0, rU.jsx)(YU, {
          status: Oj.status,
          shownName: null !== IU && void 0 !== IU ? IU : ZU,
          onRetry: () => {
            nj((UU => UU + 1))
          }
        }), pj && (0, rU.jsxs)("div", {
          className: EU()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Ue
          }),
          children: [(0, rU.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [uj && (0, rU.jsx)(Qj, {
              profile: pj,
              isEditing: Lj,
              onEdit: () => {
                cj(pj)
              },
              onClose: Nj,
              onRenamed: Xj
            }), !uj && (0, rU.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, rU.jsx)(zU.c, {
                text: (0, tU.m)(pj.player.ranks, pj.player.name, pj.player.nameColour),
                friendBadgeFor: Aj ? pj.player.name : void 0
              })
            }), (0, rU.jsx)("div", {
              className: EU()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (eU = pj.player.cosmetics.back) && void 0 !== eU ? eU : "back_none")
              }),
              children: (0, rU.jsx)(SU.b, {
                ref: kU,
                loadingOutfit: pj.player.cosmetics,
                onReady: () => {
                  oj()
                }
              })
            }), uj && (0, rU.jsx)(sj, {
              previewRef: kU,
              onClosed: () => {
                Jj()
              }
            })]
          }), (0, rU.jsxs)("div", {
            className: "PlayerProfileRight",
            children: ["prominent" === Rj && (0, rU.jsx)(vj, {
              mode: "prominent"
            }), (0, rU.jsx)(VU, {
              profile: pj
            }), (0, rU.jsx)(wj, {
              profileTags: pj.profileTags
            }), uj && (0, rU.jsx)(Zj, {}), void 0 !== pj.playDays && (0, rU.jsx)(PU, {
              playDays: pj.playDays,
              hidden: !0 === pj.playDaysHidden,
              extraPlayedDay: uj && void 0 !== pj.playDaysVisibility ? (0, Gj.g)(pj.player.name) : null,
              visibility: null !== (HU = null === tj || void 0 === tj ? void 0 : tj.playDays) && void 0 !== HU ? HU : null,
              onVisibilityChange: Dj,
              userContext: CU,
              ownStreak: uj ? pj : null,
              streakSaveWaitMs: uj && null !== (NU = pj.streakSaveWaitMs) && void 0 !== NU ? NU : 0,
              lastInGameDays: uj ? (0, Gj.e)(pj.player.name) : null,
              onStreakSaved: Jj
            }, pj.player.name), Ue && (0, rU.jsx)(nU.Suspense, {
              fallback: null,
              children: (0, rU.jsx)(Ue, {
                player: pj.player,
                isOwnProfile: uj
              })
            }), (pj.socialLinks.length > 0 || lj) && (0, rU.jsx)(gU.b, {
              socialLinks: pj.socialLinks,
              editable: lj,
              userContext: CU,
              onLinksUpdated: Jj
            }), (0, rU.jsx)(iU, {
              releasedGames: pj.releasedGames
            }), aj.feed && (0, rU.jsx)(nU.Suspense, {
              fallback: null,
              children: (0, rU.jsx)(je, {
                feed: aj.feed
              })
            }), ("quiet" === Rj || "quietSignOutOnly" === Rj) && (0, rU.jsx)(vj, {
              mode: Rj
            }), uj && void 0 !== pj.privacy && null !== tj && (0, rU.jsx)(Sj, {
              privacy: tj,
              setVisibility: Hj,
              feedPrivacy: aj.privacy,
              setFeedPrivacy: aj.setPrivacy
            })]
          })]
        })]
      })
    }
  },
  39217: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => zU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(7249),
      pU = eU(1527),
      KU = eU(1899),
      TU = eU(1979),
      wU = eU(2020),
      qU = eU(1853),
      uU = eU(4505),
      AU = eU(1621),
      lU = eU(1435);
    const JU = {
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

    function WU(UU) {
      let {
        platform: jU
      } = UU;
      const eU = "youtube" === jU;
      return (0, lU.jsxs)("span", {
        className: FU()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: eU
        }),
        children: [eU && (0, lU.jsx)(uU.b, {
          variant: "white"
        }), !eU && (0, lU.jsx)(KU.c, {
          name: JU[jU].icon,
          kit: "brands"
        })]
      })
    }

    function aU(UU) {
      let {
        platform: jU,
        link: eU,
        editable: nU,
        userContext: FU,
        onLinksUpdated: uU
      } = UU;
      const {
        t: aU
      } = (0, pU.P)(), zU = JU[jU];
      if (!eU && !nU) return null;

      function fU() {
        var UU;
        if (!FU || !uU) return;
        qU.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: zU.name
            }
          },
          prefixText: OU.u[jU],
          placeholderText: "playBloxd",
          initialValue: null !== (UU = null === eU || void 0 === eU ? void 0 : eU.handle) && void 0 !== UU ? UU : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: eU ? "general:remove" : void 0
        }).getResult().then((async UU => {
          if ("notificationTornDown" !== UU && null !== UU) try {
            "submit" === UU.type ? await wU.e.setSocialLink(FU, jU, UU.value) : await wU.e.clearSocialLink(FU, jU), uU()
          } catch (eU) {
            console.error("Failed to update social link", eU), qU.NotificationProvider.showAlertPopup({
              title: eU.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (eU) {
        const UU = `@${eU.handle}`;
        return (0, lU.jsxs)(AU.c, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": zU.color
          },
          href: eU.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, lU.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, lU.jsx)(WU, {
              platform: jU
            }), (0, lU.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, lU.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: UU
              })
            })]
          }), nU && (0, lU.jsx)(AU.c, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, TU.jb)({
              stopPropagation: !0
            }),
            onClick: UU => {
              UU.stopPropagation(), UU.preventDefault(), fU()
            },
            children: (0, lU.jsx)(KU.c, {
              name: "pen-to-square"
            })
          }), !nU && (0, lU.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, lU.jsx)(KU.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, lU.jsxs)(AU.c, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": zU.color
        },
        ...(0, TU.jb)(),
        onClick: () => {
          fU()
        },
        children: [(0, lU.jsx)(WU, {
          platform: jU
        }), (0, lU.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, lU.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: zU.name
          }), (0, lU.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: aU("homePage:profileSocialLinkAdd")
          })]
        }), (0, lU.jsx)(AU.c, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, lU.jsx)(KU.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function zU(UU) {
      let {
        socialLinks: jU,
        editable: eU = !1,
        userContext: nU,
        onLinksUpdated: FU
      } = UU;
      if (!eU && 0 === jU.length) return null;
      const pU = new Map(jU.map((UU => [UU.platform, UU]))),
        KU = eU ? OU.r : jU.map((UU => UU.platform));
      return (0, lU.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, lU.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: KU.map((UU => (0, lU.jsx)(aU, {
            platform: UU,
            link: pU.get(UU),
            editable: eU,
            userContext: nU,
            onLinksUpdated: FU
          }, UU)))
        })
      })
    }
  },
  10311: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      f: () => KU,
      i: () => wU
    });
    var nU = eU(70),
      FU = eU(2020),
      OU = eU(10318);

    function pU() {
      return eU.e(188).then((() => eU(44073)))
    }
    const KU = "own";

    function TU(UU, jU, eU) {
      return FU.e.setFriendsFeedPrivacy(UU, jU, eU)
    }

    function wU(UU, jU) {
      var eU;
      const [wU, qU] = (0, nU.useState)(null), [uU, AU] = (0, nU.useState)(null), lU = (0, nU.useRef)({
        userContext: UU,
        target: jU
      });
      lU.current = {
        userContext: UU,
        target: jU
      };
      const JU = (0, nU.useRef)(0),
        WU = (0, nU.useCallback)(((UU, jU) => {
          const eU = () => lU.current.userContext === UU && lU.current.target === jU;
          if (!eU()) return Promise.resolve(!1);
          const nU = ++JU.current;
          return AU(null), FU.e.getFriendsFeed(UU, jU === KU ? null : jU).then((FU => {
            if (nU !== JU.current || !eU()) return !1;
            const OU = null === FU.ffEntries ? null : {
              entries: FU.ffEntries,
              players: FU.ffPlayers,
              isOwn: jU === KU,
              viewerName: UU.getPlayerName(),
              fetchedAt: Date.now()
            };
            return qU({
              userContext: UU,
              target: jU,
              feed: OU,
              privacy: FU.ffPrivacy
            }), AU(null), !0
          }), (FU => (console.error("Failed to get the friends feed", FU), nU === JU.current && eU() && AU({
            userContext: UU,
            target: jU
          }), !1)))
        }), []),
        aU = (0, nU.useCallback)((() => {
          JU.current++
        }), []),
        zU = (0, nU.useCallback)((() => null === jU ? Promise.resolve(!1) : WU(UU, jU)), [UU, jU, WU]),
        {
          picks: fU,
          setPick: tU
        } = (0, OU.d)(UU, jU, TU, zU, "Failed to set friends feed privacy");
      (0, nU.useEffect)((() => {
        if (null !== jU) return pU(), WU(UU, jU), aU
      }), [UU, jU, WU, aU]);
      const HU = (null === wU || void 0 === wU ? void 0 : wU.target) === jU && wU.userContext === UU ? wU : null,
        DU = (0, nU.useMemo)((() => null !== HU && void 0 !== HU && HU.privacy ? {
          ...HU.privacy,
          ...fU
        } : null), [HU, fU]);
      let RU = "waiting";
      return HU ? RU = "answered" : (null === uU || void 0 === uU ? void 0 : uU.target) === jU && uU.userContext === UU && (RU = "failed"), {
        feed: null !== (eU = null === HU || void 0 === HU ? void 0 : HU.feed) && void 0 !== eU ? eU : null,
        privacy: DU,
        answer: RU,
        setPrivacy: tU,
        refetch: zU
      }
    }
  },
  10318: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(70),
      FU = eU(1853);

    function OU(UU, jU, eU) {
      const nU = {
        ...UU
      };
      return nU[jU] = eU, nU
    }

    function pU(UU, jU, eU, pU, KU) {
      const [TU, wU] = (0, nU.useState)(null), [qU, uU] = (0, nU.useState)(jU);
      qU !== jU && (uU(jU), wU(null));
      const AU = (0, nU.useRef)({}),
        lU = (0, nU.useRef)(0),
        JU = (0, nU.useRef)(null),
        WU = (0, nU.useRef)({}),
        aU = (0, nU.useRef)(!0);
      (0, nU.useEffect)((() => (aU.current = !0, () => {
        aU.current = !1
      })), []);
      const zU = (0, nU.useCallback)(((UU, jU, eU) => {
          wU((nU => {
            const FU = (null === nU || void 0 === nU ? void 0 : nU.userContext) === UU ? nU.bySection : {};
            return {
              userContext: UU,
              bySection: OU(FU, jU, eU)
            }
          }))
        }), []),
        fU = (0, nU.useCallback)(((jU, nU) => {
          var TU;
          const wU = ++lU.current;
          AU.current[jU] = wU, zU(UU, jU, nU);
          const qU = () => AU.current[jU] === wU;
          WU.current[jU] = (null !== (TU = WU.current[jU]) && void 0 !== TU ? TU : Promise.resolve()).then((() => eU(UU, jU, nU))).then((() => {
            var eU;
            const FU = (null === (eU = JU.current) || void 0 === eU ? void 0 : eU.userContext) === UU ? JU.current.bySection : {};
            JU.current = {
              userContext: UU,
              bySection: OU(FU, jU, nU)
            }, qU() && pU(jU)
          }), (eU => {
            if (console.error(KU, jU, eU), qU()) {
              if (aU.current) {
                zU(UU, jU, (() => {
                  var eU;
                  return (null === (eU = JU.current) || void 0 === eU ? void 0 : eU.userContext) === UU ? JU.current.bySection[jU] : void 0
                })());
                const nU = null === eU || void 0 === eU ? void 0 : eU.errorMessageForUser;
                FU.NotificationProvider.showAlertPopup({
                  title: null !== nU && void 0 !== nU ? nU : "general:error",
                  confirmText: "general:ok"
                })
              }
              pU(jU).then((eU => {
                eU && aU.current && qU() && zU(UU, jU, void 0)
              }))
            }
          }))
        }), [UU, eU, pU, KU, zU]);
      return {
        picks: (0, nU.useMemo)((() => {
          const jU = {},
            eU = (null === TU || void 0 === TU ? void 0 : TU.userContext) === UU ? TU.bySection : {};
          for (const UU of Object.keys(eU)) {
            const nU = eU[UU];
            void 0 !== nU && (jU[UU] = nU)
          }
          return jU
        }), [TU, UU]),
        setPick: fU
      }
    }
  },
  10208: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU
    });
    var nU = eU(70),
      FU = eU(2051),
      OU = eU(2690),
      pU = eU(1414);

    function KU() {
      const UU = (0, FU.u)();
      (0, nU.useEffect)((() => {
        OU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), pU.d.close({
          gameState: "landingPage"
        })
      }), [UU.key])
    }
  },
  39551: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      g: () => pU
    });
    var nU = eU(2690),
      FU = eU(2020);
    const OU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(UU, jU) {
        UU !== this.userContext && this.sendHeld(), this.userContext = UU;
        for (const [nU, FU] of jU) this.pending.set(nU, FU);
        if (null !== this.timer) return;
        const eU = this.lastSentAt + 1100 - Date.now();
        eU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), eU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const jU = Array.from(this.pending, (UU => {
          let [jU, eU] = UU;
          return {
            Zj: jU,
            rj: eU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const eU = this.heldWaiters;
        this.heldWaiters = [];
        const nU = FU.e.updateCosmetics(UU, jU).then((() => !0), (UU => (console.error("Failed to update cosmetics", UU), !1))),
          OU = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([OU, nU]).then((UU => {
          let [jU, eU] = UU;
          return this.sendsInFlight--, jU && eU
        })), this.inFlight.then((UU => {
          for (const jU of eU) jU(UU)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((UU => {
          this.heldWaiters.push(UU)
        }))
      }
    };

    function pU() {
      return OU.whenSaved()
    }

    function KU(UU, jU) {
      for (const [eU, nU] of jU) UU.setPlayerCosmetics(eU, nU);
      if (null === nU.gameBridge.latest("connectedGame").websocketUrl) OU.save(UU, jU);
      else
        for (const [eU, FU] of jU) nU.gameBridge.send("updateMyCosmetic", {
          Zj: eU,
          rj: FU
        })
    }
  },
  39211: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => fU,
      h: () => wU,
      k: () => WU,
      m: () => JU
    });
    var nU = eU(769),
      FU = eU(1609),
      OU = eU(1538),
      pU = eU(1475),
      KU = eU(2418);
    const TU = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function wU(UU) {
      return TU[UU]
    }

    function qU(UU) {
      return (0, KU.c)(UU) ? "outdated" : UU instanceof nU.e ? 429 === UU.httpCode ? "busy" : "server" : "offline"
    }

    function uU(UU, jU, eU) {
      return (0, pU.postJsonWithMetricsCookiesAndJsonResponse)(`${OU.clientSideServerUrls.indexUrl}${jU}`, eU, {
        retries: 3
      }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", jU, UU), {
        outcome: "failed",
        failure: qU(UU)
      })))
    }

    function AU(UU) {
      return "outcome" in UU && "failed" === UU.outcome
    }

    function lU(UU) {
      return console.error("Error when trying to get with new name from DB", UU), {
        outcome: "refused",
        message: UU
      }
    }
    async function JU(UU) {
      const jU = await uU(UU, "/index/name/random", {});
      return AU(jU) ? jU : "err" in jU ? lU(jU.err) : (UU.setPlayerName(jU.name), {
        outcome: "changed",
        name: jU.name
      })
    }
    async function WU(UU, jU) {
      const eU = await uU(UU, "/index/name/update", {
        name: jU
      });
      return AU(eU) ? eU : "err" in eU ? lU(eU.err) : eU.nameExists ? {
        outcome: "taken"
      } : (UU.setPlayerName(jU), {
        outcome: "changed",
        name: jU
      })
    }

    function aU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const nU = 1 === jU ? 1 : 10 ** (jU - 1),
        OU = String(nU + Math.floor(eU() * (10 ** jU - nU)));
      return `${UU.slice(0,FU.i-jU)}${OU}`
    }
    const zU = [1, 2, 3, 4];
    async function fU(UU, jU) {
      const eU = await WU(UU, jU);
      if ("taken" !== eU.outcome) return eU;
      for (const nU of zU) {
        const eU = aU(jU, nU),
          FU = await WU(UU, eU);
        if ("taken" !== FU.outcome) return FU
      }
      return {
        outcome: "taken"
      }
    }
  },
  10308: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      e: () => FU,
      h: () => OU
    });
    const nU = 3,
      FU = ["gameAndTime", "gameOnly", "hidden"],
      OU = ["shown", "hidden"]
  },
  10188: () => {},
  10197: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);