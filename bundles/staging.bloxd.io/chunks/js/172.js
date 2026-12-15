export const id = 172;
export const ids = [172];
export const modules = {
  9375: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      e: () => uD
    });
    var kD = FD(4801),
      sD = FD(3940),
      UD = FD(4975),
      xD = FD(1349);

    function dD(DD) {
      let {
        item: JD
      } = DD;
      if ("giftVoucher" === JD.kind) {
        const DD = (0, kD.e)(JD.pack);
        return null === DD ? null : (0, xD.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: DD,
          alt: "",
          draggable: !1
        })
      }
      const FD = function(DD) {
        switch (DD.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: DD.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: DD.currency, amount: DD.amount
            };
          default:
            return null
        }
      }(JD);
      return null === FD ? null : (0, xD.jsx)(UD.d, {
        reward: FD
      })
    }

    function uD(DD, JD) {
      switch (DD.kind) {
        case "giftVoucher":
          return {
            title: (0, sD.j)(DD.pack), detail: JD("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: JD("metaInventory:xpBoostTitle", {
              multiplier: DD.multiplier
            }), detail: JD("metaInventory:xpBoostDetail", {
              minutes: DD.minutes
            })
          };
        case "gameGold":
          return {
            title: JD(`metaInventory:goldTitle_${DD.currency}`, {
              amount: DD.amount
            }), detail: JD(`metaInventory:goldArrives_${DD.currency}`)
          }
      }
    }
  },
  9387: (DD, JD, FD) => {
    function kD(DD) {
      switch (DD.kind) {
        case "giftVoucher":
          return `voucher:${DD.pack}`;
        case "xpBoost":
          return `boost:${DD.multiplier}:${DD.minutes}`;
        case "gameGold":
          return `gold:${DD.currency}:${DD.amount}`
      }
    }

    function sD(DD) {
      const JD = new Map;
      for (const sD of DD) {
        var FD;
        const DD = kD(sD);
        JD.set(DD, [...null !== (FD = JD.get(DD)) && void 0 !== FD ? FD : [], sD])
      }
      return [...JD.entries()].map((DD => {
        let [JD, FD] = DD;
        return {
          key: JD,
          items: [...FD].sort(((DD, JD) => {
            var FD, kD;
            return (null !== (FD = DD.expiresAt) && void 0 !== FD ? FD : 1 / 0) - (null !== (kD = JD.expiresAt) && void 0 !== kD ? kD : 1 / 0) || DD.createdAt - JD.createdAt
          }))
        }
      }))
    }
    FD.d(JD, {
      c: () => sD
    })
  },
  38338: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => eD
    });
    var kD = FD(66),
      sD = FD(1517),
      UD = FD(1447),
      xD = FD(105),
      dD = FD(38343),
      uD = FD(1385),
      pD = FD(1862),
      zD = FD(2204),
      jD = FD(1788),
      tD = FD(1349);

    function eD(DD) {
      var JD;
      let {
        onRenamed: FD,
        passEscape: eD = !1,
        autoFocus: yD = !1
      } = DD;
      const {
        t: hD
      } = (0, UD.I)(), {
        userContext: rD
      } = (0, uD.b)(), [GD, BD] = (0, kD.useState)(null !== (JD = rD.getPlayerName()) && void 0 !== JD ? JD : ""), [LD, SD] = (0, kD.useState)(null), [fD, nD] = (0, kD.useState)(!1), qD = (0, kD.useRef)(null), ID = (0, kD.useRef)(FD);
      ID.current = FD;
      const cD = (0, kD.useRef)(!0);

      function CD(DD) {
        DD !== GD && ((0, sD.t)(DD) ? (DD = (0, sD.w)(DD), SD(hD("homePage:nameCharacters"))) : SD(null), qD.current && (qD.current.value = DD), BD(DD))
      }
      return (0, kD.useEffect)((() => (cD.current = !0, () => {
        cD.current = !1
      })), []), (0, kD.useEffect)((() => {
        var DD;
        BD(null !== (DD = rD.getPlayerName()) && void 0 !== DD ? DD : "")
      }), [rD]), (0, kD.useEffect)((() => {
        var DD;
        yD && (null === (DD = qD.current) || void 0 === DD || DD.focus())
      }), []), (0, tD.jsxs)(tD.Fragment, {
        children: [(0, tD.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, tD.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [xD.featureFlags.canChangeName && (0, tD.jsx)(zD.b, {
              className: "EnterName",
              placeholderText: hD("homePage:enterName"),
              maxLength: sD.l,
              defaultValue: GD,
              onValueChange: DD => {
                CD(DD)
              },
              forcedText: fD || !xD.featureFlags.canChangeName ? GD : null,
              blurOnEnter: !0,
              passEscape: eD,
              domRef: qD
            }), (0, tD.jsx)(pD.h, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                CD((0, sD.h)())
              },
              children: (0, tD.jsx)(jD.e, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !xD.featureFlags.canChangeName && (0, tD.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, sD.d)(GD, !xD.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, tD.jsx)(pD.h, {
            className: "ChooseNameButton",
            disabled: fD || GD === rD.getPlayerName(),
            onClick: () => {
              GD.length < sD.p ? SD(hD("homePage:changeNameMinLengthError", {
                length: sD.p
              })) : GD.length > sD.l ? SD(hD("homePage:changeNameMaxLengthError", {
                length: sD.l
              })) : (nD(!0), SD(null), (0, dD.h)(rD, GD).then((DD => {
                var JD;
                "changed" === DD.outcome && (null === (JD = ID.current) || void 0 === JD || JD.call(ID, DD.name));
                cD.current && (nD(!1), "taken" === DD.outcome ? SD(hD("homePage:nameTaken")) : "refused" === DD.outcome ? SD(DD.message) : "failed" === DD.outcome && SD(hD((0, dD.f)(DD.failure))))
              })))
            },
            children: hD("general:choose")
          })]
        }), LD && (0, tD.jsx)("div", {
          className: "ChooseAccNameError",
          children: LD
        })]
      })
    }
  },
  38335: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD,
      f: () => zD
    });
    var kD = FD(1447),
      sD = FD(105),
      UD = FD(6962),
      xD = FD(1385),
      dD = FD(1862),
      uD = FD(1788),
      pD = FD(1349);

    function zD(DD) {
      return sD.featureFlags.useLogin && (null !== DD.loggedInInfo || DD.isLoggedIn())
    }

    function jD(DD) {
      let {
        className: JD
      } = DD;
      const {
        t: FD
      } = (0, kD.I)(), {
        userContext: sD
      } = (0, xD.b)();
      return zD(sD) ? (0, pD.jsxs)(dD.S, {
        onClick: () => {
          (0, UD.h)(sD.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: sD.type
        },
        className: JD,
        children: [(0, pD.jsx)(uD.e, {
          name: "right-from-bracket"
        }), FD("auth:signOut")]
      }) : null
    }
  },
  41702: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => XJ
    });
    var kD = FD(66),
      sD = FD(1952),
      UD = FD(748),
      xD = FD(424),
      dD = FD(2071),
      uD = FD(1517),
      pD = FD(1972),
      zD = FD(1927),
      jD = FD(5329);
    const tD = {
      retries: 2,
      minTimeout: 2e3
    };
    var eD = FD(1377),
      yD = FD(2068),
      hD = FD(1385),
      rD = FD(2677),
      GD = FD(1447),
      BD = FD(409),
      LD = FD(4325),
      SD = FD(1875),
      fD = FD(6352),
      nD = FD(1942),
      qD = FD(4682),
      ID = FD(4701),
      cD = FD(4746),
      CD = FD(9368),
      ZD = FD(3945),
      VD = FD(1319),
      bD = FD.n(VD),
      TD = FD(1788),
      iD = FD(1862),
      mD = FD(1349);

    function KD(DD) {
      let {
        status: JD,
        shownName: FD,
        onRetry: kD
      } = DD;
      const {
        t: sD
      } = (0, GD.I)();
      return (0, mD.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, mD.jsx)(TD.e, {
          name: "face-dizzy"
        }), (0, mD.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === JD ? sD("socialBar:playerNotFound", {
            playerName: FD
          }) : sD("playerProfile:loadFailed")
        }), "failed" === JD && (0, mD.jsx)(iD.h, {
          onClick: kD,
          children: sD("general:tryAgain")
        })]
      })
    }
    var ED = FD(1530);

    function YD(DD) {
      let {
        icon: JD,
        label: FD,
        value: kD,
        tone: sD
      } = DD;
      return (0, mD.jsxs)(ED.e, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${sD}`,
        children: [(0, mD.jsx)(TD.e, {
          name: JD,
          className: "PlayerProfileStatIcon"
        }), (0, mD.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, mD.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: FD
          }), (0, mD.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: kD
          })]
        })]
      })
    }
    var MD = FD(4923);

    function ND(DD) {
      var JD;
      let {
        profile: FD
      } = DD;
      const {
        t: kD,
        selectedLanguage: sD
      } = (0, GD.I)();
      let UD = kD("homePage:profileUnknown");
      if (FD.lastOnline) {
        const DD = (0, GD.s)(sD.code, "homePage:profileTimeAgo");
        UD = kD("homePage:profileTimeAgo", {
          time: (0, xD.hb)(DD, FD.lastOnline, Date.now())
        })
      }
      let dD = kD("homePage:profileUnknown");
      FD.accountCreatedAt && (dD = new Date(FD.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const uD = null !== (JD = FD.matchesPlayed) && void 0 !== JD ? JD : 0;
      return (0, mD.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== FD.timePlayedHidden && (0, mD.jsx)(YD, {
          tone: "indigo",
          icon: "hourglass",
          label: kD("homePage:profileTimePlayed"),
          value: (0, MD.c)(FD.totalPlayMinutes)
        }), (0, mD.jsx)(YD, {
          tone: "teal",
          icon: "wifi",
          label: kD("homePage:profileLastOnline"),
          value: UD
        }), (0, mD.jsx)(YD, {
          tone: "pink",
          icon: "calendar",
          label: kD("homePage:profileJoined"),
          value: dD
        }), uD > 0 && (0, mD.jsx)(YD, {
          tone: "orange",
          icon: "swords",
          label: kD("homePage:profileMatchesPlayed"),
          value: uD.toLocaleString()
        })]
      })
    }
    var aD = FD(6275);

    function RD(DD) {
      let {
        releasedGames: JD
      } = DD;
      const {
        t: FD
      } = (0, GD.I)();
      return (0, mD.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, mD.jsx)("div", {
          className: "PlayerProfileGamesTitle SmallTextBold",
          children: FD("homePage:profileReleasedGames")
        }), 0 === JD.length && (0, mD.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: FD("homePage:profileNoReleasedGames")
        }), JD.length > 0 && (0, mD.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: JD.map((DD => (0, mD.jsx)(aD.h, {
            source: {
              type: "preview",
              preview: DD
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, DD.schematicId)))
        })]
      })
    }
    var HD = FD(38400),
      oD = FD(6688);
    var gD = FD(5051),
      vD = FD(1761),
      PD = FD(6760),
      lD = FD(6762),
      OD = FD(6752);

    function QD(DD, JD, FD) {
      const kD = [];
      for (let sD = FD - (0, oD.u)(FD); sD + oD.d > JD; sD -= oD.d) {
        const UD = [];
        for (let kD = sD; kD < sD + oD.d; kD++) UD.push(kD < JD || kD > FD ? null : {
          day: kD,
          played: DD.has(kD)
        });
        kD.push({
          start: sD,
          days: UD
        })
      }
      return kD
    }
    const XD = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function wD(DD) {
      return DD instanceof HTMLElement && void 0 !== DD.dataset.day ? {
        element: DD,
        day: Number(DD.dataset.day)
      } : null
    }
    const WD = (0, kD.memo)((function(DD) {
        var JD, FD, sD, UD;
        let {
          playDays: dD,
          hidden: uD,
          extraPlayedDay: pD,
          visibility: zD,
          onVisibilityChange: jD,
          userContext: tD,
          ownStreak: eD,
          streakSaveWaitMs: yD,
          lastInGameDays: hD,
          onStreakSaved: rD
        } = DD;
        const {
          t: BD,
          selectedLanguage: LD
        } = (0, GD.I)(), [SD, fD] = (0, kD.useState)("last12Months"), [nD, qD] = (0, kD.useState)(null), [ID, cD] = (0, kD.useState)(null), {
          played: CD,
          lastDay: ZD
        } = (0, kD.useMemo)((() => {
          const DD = new Set((0, oD.q)(dD));
          return null !== pD && DD.add(pD), {
            played: DD,
            lastDay: Math.max((0, oD.n)(), ...DD)
          }
        }), [dD, pD]), VD = (0, kD.useMemo)((() => new Set(null === eD || void 0 === eD ? void 0 : eD.savedPlayDays)), [null === eD || void 0 === eD ? void 0 : eD.savedPlayDays]), TD = (0, kD.useMemo)((() => new Set(null === eD || void 0 === eD ? void 0 : eD.frozenPlayDays)), [null === eD || void 0 === eD ? void 0 : eD.frozenPlayDays]), iD = null !== (JD = null === eD || void 0 === eD ? void 0 : eD.streakSavePrice) && void 0 !== JD ? JD : null, KD = null !== (FD = null === eD || void 0 === eD ? void 0 : eD.streakFreezePrice) && void 0 !== FD ? FD : null, YD = null !== iD, MD = (0, kD.useMemo)((() => {
          if (!YD) return null;
          const DD = function(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let kD = JD - 1; kD >= JD - FD; kD--)
              if (!DD.has(kD)) return DD.has(kD - 1) ? kD : null;
            return null
          }(new Set((0, oD.q)(dD)), ZD);
          return null !== DD && null !== hD && DD >= hD.first && DD <= hD.last ? null : DD
        }), [YD, dD, ZD, hD]), ND = null !== MD || null !== KD, [aD, RD] = (0, kD.useState)(0), HD = (0, kD.useMemo)((() => {
          var DD;
          const JD = null === hD ? null : null !== (DD = hD.endedAt) && void 0 !== DD ? DD : Date.now(),
            FD = Math.max(Date.now() + yD, null === JD ? 0 : JD + 3e5);
          return FD > Date.now() ? FD : null
        }), [yD, hD, dD, aD]);
        (0, kD.useEffect)((() => {
          if (null === HD || !ND) return;
          const DD = setTimeout((() => {
            rD().finally((() => {
              RD((DD => DD + 1))
            }))
          }), HD - Date.now());
          return () => {
            clearTimeout(DD)
          }
        }), [HD, ND, rD]);
        const WD = (0, kD.useCallback)(((DD, JD) => {
            cD(null === DD ? null : {
              refusal: DD,
              day: JD
            })
          }), []),
          [AD, DJ] = (0, kD.useState)(null),
          JJ = null === ID || null === MD || ID.day !== MD && "dayChanged" !== ID.refusal || "inGame" === ID.refusal && null === HD ? null : ID.refusal,
          FJ = (0, oD.w)(ZD),
          {
            weeks: kJ,
            daysPlayed: sJ,
            streak: UJ
          } = (0, kD.useMemo)((() => {
            const {
              first: DD,
              last: JD
            } = (0, oD.j)(SD, ZD);
            let FD = 0;
            for (const kD of CD) kD >= DD && kD <= JD && !TD.has(kD) && FD++;
            return {
              weeks: QD(CD, DD, JD),
              daysPlayed: FD,
              streak: (0, oD.i)(CD, ZD)
            }
          }), [CD, ZD, SD, TD]),
          xJ = (0, kD.useMemo)((() => {
            const DD = [{
              value: "last12Months",
              label: BD("homePage:profileDaysPlayedLast12Months")
            }];
            for (let JD = FJ; JD >= oD.f; JD--) DD.push({
              value: String(JD),
              label: String(JD)
            });
            return DD
          }), [FJ, BD]),
          dJ = (0, kD.useMemo)((() => new Intl.DateTimeFormat(LD.code, {
            month: "short",
            timeZone: "UTC"
          })), [LD.code]),
          uJ = (0, kD.useMemo)((() => oD.x.map((DD => ({
            value: DD,
            label: BD(XD[DD])
          })))), [BD]),
          pJ = (0, kD.useCallback)((DD => {
            if ("mouse" !== DD.pointerType) return;
            const JD = wD(DD.target),
              FD = DD.target === DD.currentTarget || DD.target instanceof HTMLElement && DD.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === JD && FD || qD(JD)
          }), []),
          zJ = (0, kD.useCallback)((DD => {
            "mouse" === DD.pointerType && qD(null)
          }), []),
          jJ = (0, kD.useCallback)((DD => {
            qD(wD(DD.target))
          }), []),
          tJ = (0, kD.useCallback)((() => {
            qD(null)
          }), []);
        return (0, mD.jsxs)(ED.e, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [uD && (0, mD.jsxs)(mD.Fragment, {
            children: [(0, mD.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: BD("homePage:profileDaysPlayed")
            }), (0, mD.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: BD("homePage:profileDaysPlayedHidden")
            })]
          }), !uD && (0, mD.jsxs)(mD.Fragment, {
            children: [(0, mD.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, mD.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === sJ ? BD("homePage:profileDaysPlayedCountOne") : BD("homePage:profileDaysPlayedCount", {
                  count: sJ.toLocaleString(LD.code)
                })
              }), UJ > 0 && (0, mD.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: BD("homePage:profileDaysPlayedStreak", {
                  count: UJ.toLocaleString(LD.code)
                })
              }), (null !== iD || null !== KD) && (0, mD.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== MD && null !== iD && (0, mD.jsx)(lD.e, {
                  day: MD,
                  today: ZD,
                  played: CD,
                  price: iD,
                  disabled: null !== HD,
                  userContext: tD,
                  onSaved: rD,
                  onError: WD
                }), null !== KD && (0, mD.jsx)(OD.c, {
                  held: null !== (sD = null === eD || void 0 === eD ? void 0 : eD.streakFreezes) && void 0 !== sD ? sD : 0,
                  price: KD,
                  disabled: null !== HD,
                  userContext: tD,
                  onBought: rD,
                  onError: DJ
                })]
              }), (0, mD.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, mD.jsx)(gD.e, {
                  options: xJ,
                  value: null !== (UD = xJ.find((DD => DD.value === String(SD)))) && void 0 !== UD ? UD : xJ[0],
                  onChange: DD => {
                    qD(null), fD("last12Months" === DD.value ? "last12Months" : Number(DD.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== zD && (0, mD.jsx)(gD.e, {
                  options: uJ,
                  value: zD,
                  label: BD("homePage:profileVisibility"),
                  onChange: DD => {
                    DD.value !== zD && jD(DD.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, mD.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: pJ,
              onPointerLeave: zJ,
              onClick: jJ,
              children: kJ.map((DD => {
                let {
                  start: JD,
                  days: FD
                } = DD;
                const kD = function(DD) {
                  for (const JD of DD)
                    if (null !== JD && 1 === new Date(JD.day * xD.l).getUTCDate()) return JD.day;
                  return null
                }(FD);
                return (0, mD.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, mD.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === kD ? null : dJ.format(kD * xD.l)
                  }), FD.map(((DD, JD) => (0, mD.jsx)("div", {
                    className: bD()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === DD || void 0 === DD ? void 0 : DD.played,
                      PlayerProfilePlayGraphSaved: null !== DD && VD.has(DD.day),
                      PlayerProfilePlayGraphFrozen: null !== DD && TD.has(DD.day),
                      PlayerProfilePlayGraphOutside: null === DD,
                      PlayerProfilePlayGraphShown: null !== DD && DD.day === (null === nD || void 0 === nD ? void 0 : nD.day)
                    }),
                    "data-day": null === DD ? void 0 : DD.day
                  }, JD)))]
                }, JD)
              }))
            }), null !== nD && (0, mD.jsx)(vD.i, {
              reference: nD.element,
              placement: "top",
              className: "",
              onPressOutside: tJ,
              children: TD.has(nD.day) ? BD("streakSave:frozenDay", {
                day: (0, PD.b)(LD.code, nD.day)
              }) : VD.has(nD.day) ? BD("streakSave:savedDay", {
                day: (0, PD.b)(LD.code, nD.day)
              }) : (0, PD.b)(LD.code, nD.day)
            }), null !== JJ && (0, mD.jsx)(lD.g, {
              refusal: JJ
            }), null === JJ && null !== AD && (0, mD.jsx)(lD.g, {
              refusal: AD
            }), null === JJ && null === AD && ND && null !== HD && (0, mD.jsx)(lD.j, {})]
          })]
        })
      })),
      AD = {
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
      DJ = (Object.keys(AD), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function JJ(DD) {
      if ("string" !== typeof DD) return null;
      const JD = DD.indexOf(":"),
        FD = DD.slice(0, JD),
        kD = DD.slice(JD + 1);
      return JD <= 0 || ! function(DD) {
        return "string" === typeof DD && Object.prototype.hasOwnProperty.call(AD, DD)
      }(FD) || ! function(DD) {
        return "string" === typeof DD && DJ.test(DD)
      }(kD) ? null : {
        family: FD,
        month: kD
      }
    }

    function FJ(DD) {
      return null !== JJ(DD)
    }

    function kJ(DD) {
      return AD[JJ(DD).family]
    }

    function sJ(DD) {
      const [JD, FD] = DD.split("-").map(Number);
      return Date.UTC(JD, FD - 1, 1)
    }
    var UJ = FD(1748),
      xJ = FD(4780);
    const dJ = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function uJ() {
      const {
        t: DD,
        selectedLanguage: JD
      } = (0, GD.I)(), FD = (0, kD.useMemo)((() => new Intl.DateTimeFormat(JD.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [JD.code]);
      return JD => {
        const {
          month: kD
        } = JJ(JD);
        return DD(kJ(JD).nameKey, {
          month: FD.format(sJ(kD))
        })
      }
    }

    function pJ(DD) {
      var JD;
      let {
        profileTags: FD
      } = DD;
      const {
        t: kD
      } = (0, GD.I)(), sD = uJ(), UD = null !== (JD = null === FD || void 0 === FD ? void 0 : FD.tags.filter(FJ)) && void 0 !== JD ? JD : [];
      return FD && 0 !== UD.length ? (0, mD.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, mD.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: kD("homePage:profileTagsTitle")
        }), (0, mD.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: UD.map((DD => {
            const JD = sD(DD);
            return (0, mD.jsx)("button", {
              type: "button",
              className: bD()("PlayerProfileTag", dJ[kJ(DD).rarity]),
              onClick: () => {
                var JD;
                UJ.NotificationProvider.showCustomPopup({
                  body: (0, mD.jsx)(jJ, {
                    tag: DD,
                    holders: FD.holders[DD],
                    detail: null === (JD = FD.details) || void 0 === JD ? void 0 : JD[DD]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: JD
            }, DD)
          }))
        })]
      }) : null
    }
    const zJ = {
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

    function jJ(DD) {
      let {
        tag: JD,
        holders: FD,
        detail: kD
      } = DD;
      const {
        t: sD
      } = (0, GD.I)(), UD = uJ(), {
        rarity: xD,
        descriptionKey: dD
      } = kJ(JD), uD = function(DD) {
        const {
          t: JD
        } = (0, GD.I)();
        if (!DD) return null;
        const FD = [];
        void 0 !== DD.place && FD.push(JD("homePage:profileTagDetailPlace", {
          place: DD.place
        }));
        const kD = void 0 !== DD.team ? zJ[DD.team] : void 0;
        return kD && (FD.push(JD(kD.team)), void 0 !== DD.teamWon && FD.push(JD(DD.teamWon ? kD.won : kD.lost))), FD.length > 0 ? FD.join(" \xb7 ") : null
      }(kD);
      let pD = null;
      return 1 === FD ? pD = sD("homePage:profileTagOnlyHolder") : void 0 !== FD && (pD = sD("homePage:profileTagHolders", {
        count: FD
      })), (0, mD.jsxs)("div", {
        className: bD()("PlayerProfileTagDetail", dJ[xD]),
        children: [(0, mD.jsx)(xJ.e, {
          tier: xD,
          className: "PlayerProfileTagDetailRarity"
        }), (0, mD.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: UD(JD)
        }), (0, mD.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: sD(dD)
        }), null !== uD && (0, mD.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: uD
        }), null !== pD && (0, mD.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: pD
        })]
      })
    }
    const tJ = ["playDays", "timePlayed", "matchesPlayed"],
      eJ = oD.x;
    var yJ = FD(41707),
      hJ = FD(4850),
      rJ = FD(1558);
    const GJ = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function BJ(DD) {
      let {
        privacy: JD,
        setVisibility: FD
      } = DD;
      const {
        t: sD
      } = (0, GD.I)(), UD = (0, yJ.e)(JD), xD = (0, kD.useMemo)((() => eJ.map((DD => ({
        value: DD,
        label: sD(XD[DD])
      })))), [sD]);
      return (0, mD.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, mD.jsx)(rJ.c, {
          children: sD("homePage:profilePrivacy")
        }), (0, mD.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: tJ.map((DD => {
            var JD;
            return (0, mD.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, mD.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: sD(GJ[DD])
              }), (0, mD.jsx)(hJ.c, {
                options: xD,
                value: null !== (JD = null === UD || void 0 === UD ? void 0 : UD[DD]) && void 0 !== JD ? JD : null,
                onChange: JD => {
                  FD(DD, JD)
                },
                ariaLabel: sD(GJ[DD])
              })]
            }, DD)
          }))
        })]
      })
    }

    function LJ(DD) {
      let {
        privacy: JD,
        setVisibility: FD
      } = DD;
      const {
        t: sD
      } = (0, GD.I)(), UD = (0, kD.useMemo)((() => new yJ.c), []);
      (0, kD.useEffect)((() => {
        UD.set(JD)
      }), [UD, JD]);
      const xD = (0, kD.useRef)(FD);
      xD.current = FD;
      const dD = (0, kD.useRef)(null);
      return (0, kD.useEffect)((() => () => {
        var DD;
        null === (DD = dD.current) || void 0 === DD || DD.tearDownNotification()
      }), []), (0, mD.jsxs)(ED.e, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var DD;
          null === (DD = dD.current) || void 0 === DD || DD.tearDownNotification(), dD.current = UJ.NotificationProvider.showCustomPopup({
            body: (0, mD.jsx)(BJ, {
              privacy: UD,
              setVisibility: (DD, JD) => {
                xD.current(DD, JD)
              }
            })
          })
        },
        children: [(0, mD.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, mD.jsx)(TD.e, {
            name: "lock"
          })
        }), (0, mD.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, mD.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: sD("homePage:profilePrivacy")
          }), (0, mD.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: sD("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, mD.jsx)(TD.e, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    FD(9366);
    var SJ = FD(6440),
      fJ = FD(9375),
      nJ = FD(9387),
      qJ = FD(7320),
      IJ = FD(5141);
    const cJ = 6;

    function CJ() {
      const {
        t: DD
      } = (0, GD.I)(), {
        userContext: JD
      } = (0, hD.b)(), FD = (0, IJ.z)(JD);
      if (null === FD || 0 === FD.items.length) return null;
      const kD = (0, nJ.c)(FD.items),
        sD = function(DD) {
          return DD.items.filter((DD => DD.isNew)).length
        }(FD) > 0;
      return (0, mD.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, mD.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, mD.jsx)(SJ.b, {}), DD("metaInventory:title")]
        }), (0, mD.jsxs)(nD.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: qJ.d,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, mD.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: kD.slice(0, cJ).map((DD => (0, mD.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, mD.jsx)(fJ.d, {
                item: DD.items[0]
              }), DD.items.length > 1 && (0, mD.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", DD.items.length]
              })]
            }, DD.key)))
          }), (0, mD.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [sD && (0, mD.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: DD("metaInventory:new")
            }), DD("metaInventory:seeAll"), (0, mD.jsx)(TD.e, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function ZJ(DD, JD, FD, sD) {
      const [UD, xD] = (0, kD.useState)(null), [dD, uD] = (0, kD.useState)(JD);
      dD !== JD && (uD(JD), xD(null));
      const pD = (0, kD.useRef)({}),
        jD = (0, kD.useRef)(0),
        tD = (0, kD.useRef)(null),
        eD = (0, kD.useRef)({}),
        yD = (0, kD.useRef)(!0);
      (0, kD.useEffect)((() => (yD.current = !0, () => {
        yD.current = !1
      })), []);
      const hD = (0, kD.useCallback)(((DD, JD, FD) => {
          xD((kD => {
            const sD = (null === kD || void 0 === kD ? void 0 : kD.userContext) === DD ? kD.bySection : {};
            return {
              userContext: DD,
              bySection: {
                ...sD,
                [JD]: FD
              }
            }
          }))
        }), []),
        rD = (0, kD.useCallback)(((JD, FD) => {
          var kD;
          const UD = ++jD.current;
          pD.current[JD] = UD, hD(DD, JD, FD);
          const xD = () => pD.current[JD] === UD;
          eD.current[JD] = (null !== (kD = eD.current[JD]) && void 0 !== kD ? kD : Promise.resolve()).then((() => zD.b.setProfileVisibility(DD, JD, FD))).then((() => {
            var kD;
            const UD = (null === (kD = tD.current) || void 0 === kD ? void 0 : kD.userContext) === DD ? tD.current.bySection : {};
            tD.current = {
              userContext: DD,
              bySection: {
                ...UD,
                [JD]: FD
              }
            }, xD() && sD()
          }), (FD => {
            if (console.error("Failed to set profile visibility", JD, FD), xD()) {
              var kD;
              if (yD.current) hD(DD, JD, (() => {
                var FD;
                return (null === (FD = tD.current) || void 0 === FD ? void 0 : FD.userContext) === DD ? tD.current.bySection[JD] : void 0
              })()), UJ.NotificationProvider.showAlertPopup({
                title: null !== (kD = null === FD || void 0 === FD ? void 0 : FD.errorMessageForUser) && void 0 !== kD ? kD : "general:error",
                confirmText: "general:ok"
              });
              sD().then((FD => {
                FD && yD.current && xD() && hD(DD, JD, void 0)
              }))
            }
          }))
        }), [DD, sD, hD]);
      return {
        privacy: (0, kD.useMemo)((() => {
          if (null === FD) return null;
          const JD = {
              ...FD
            },
            kD = (null === UD || void 0 === UD ? void 0 : UD.userContext) === DD ? UD.bySection : {};
          for (const [DD, FD] of Object.entries(kD)) void 0 !== FD && (JD[DD] = FD);
          return JD
        }), [FD, UD, DD]),
        setVisibility: rD
      }
    }
    var VJ = FD(6682),
      bJ = FD(1324),
      TJ = FD(2711),
      iJ = FD(2767),
      mJ = FD(6358),
      KJ = FD(105),
      EJ = FD(6770),
      YJ = FD(1331),
      MJ = FD(38338);

    function NJ(DD) {
      let {
        profile: JD,
        isEditing: FD,
        onEdit: kD,
        onClose: sD,
        onRenamed: UD
      } = DD;
      const {
        t: xD
      } = (0, GD.I)();
      return FD ? (0, mD.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, mD.jsx)(MJ.d, {
          onRenamed: UD,
          passEscape: !0,
          autoFocus: !0
        }), (0, mD.jsx)(iD.X, {
          className: "PlayerProfileNameEditorCancel",
          onClick: sD,
          children: xD("general:cancel")
        })]
      }) : (0, mD.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: xD("playerProfile:changeName"),
        onClick: kD,
        children: [(0, mD.jsx)(rD.d, {
          text: (0, BD.s)(JD.player.ranks, JD.player.name, JD.player.nameColour)
        }), (0, mD.jsx)(TD.e, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      })
    }
    var aJ = FD(4054),
      RJ = FD(38963);

    function HJ(DD) {
      let {
        previewRef: JD,
        onClosed: FD
      } = DD;
      const {
        t: sD
      } = (0, GD.I)(), {
        userContext: UD
      } = (0, hD.b)(), xD = (0, bJ.g)(), dD = (0, kD.useRef)(!1);
      return (0, kD.useEffect)((() => {
        var DD;
        !xD && dD.current && (dD.current = !1, null !== (DD = JD.current) && void 0 !== DD && DD.isReady() && JD.current.setAllCosmetics(UD.getPlayerCosmetics()), (0, RJ.e)().then((DD => {
          DD && FD()
        })))
      }), [xD]), (0, mD.jsxs)(iD.h, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          dD.current = !0, (0, aJ.b)("profile")
        },
        children: [(0, mD.jsx)(TD.e, {
          name: "shirt"
        }), sD("general:customize")]
      })
    }
    var oJ = FD(2856),
      gJ = FD(2980),
      vJ = FD(38335);

    function PJ(DD) {
      let {
        mode: JD
      } = DD;
      const {
        t: FD
      } = (0, GD.I)(), [sD, UD] = (0, kD.useState)(!1);
      return "prominent" === JD ? (0, mD.jsxs)(ED.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, mD.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, mD.jsx)(TD.e, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), FD("socialBar:logInToSaveProgress")]
        }), (0, mD.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: FD("savePrompt:popupBodyNoMinutes")
        }), (0, mD.jsx)(gJ.c, {
          showProgressUpdateMessage: !0
        }), (0, mD.jsx)(vJ.d, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, mD.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, mD.jsxs)(ED.e, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": sD,
          onClick: () => {
            UD(!sD)
          },
          children: [(0, mD.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, mD.jsx)(TD.e, {
              name: "user"
            })
          }), (0, mD.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, mD.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: FD("homePage:account")
            }), (0, mD.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: FD("quietSignOutOnly" === JD ? "auth:signOut" : KJ.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, mD.jsx)(TD.e, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), sD && (0, mD.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== JD && (0, mD.jsx)(gJ.c, {
            showProgressUpdateMessage: !0
          }), (0, mD.jsx)(vJ.d, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var lJ = FD(84);
    const OJ = [CD],
      QJ = (0, LD.c)() ? (0, kD.lazy)((() => YJ.b ? Promise.all([FD.e(250), FD.e(315), FD.e(249), FD.e(326), FD.e(352), FD.e(350), FD.e(193)]).then((() => FD(55357))) : Promise.all([FD.e(250), FD.e(315), FD.e(249), FD.e(326), FD.e(352), FD.e(360), FD.e(215)]).then((() => FD(55371))))) : null;

    function XJ() {
      var DD, JD, FD, LD;
      const {
        t: CD
      } = (0, GD.I)(), VD = (0, nD.useNavigatePreserveSearch)(), TD = (0, eD.m)(), {
        playerName: iD,
        playerUrlName: ED
      } = (0, sD.u)(), YD = (0, sD.p)(), MD = (0, UD.g)(YD.pathname), aD = MD && ("urlId" in MD ? `urlId:${MD.urlId}` : `name:${MD.lowerCaseName}`), oD = (0, kD.useRef)(aD);
      oD.current = aD;
      const {
        userContext: gD,
        isUserContextUpdating: vD
      } = (0, hD.b)(), PD = (0, kD.useRef)(null), lD = (0, kD.useRef)(null), QD = (0, kD.useRef)(null), XD = (0, kD.useRef)(!1), wD = (0, kD.useRef)(null), AD = (0, kD.useRef)((0, xD.sc)(OJ)), [DJ, JJ] = (0, kD.useState)((() => {
        const DD = MD && cD.e.peek(gD, MD);
        return DD ? {
          status: "loaded",
          profile: DD,
          playerKey: aD
        } : {
          status: "loading"
        }
      })), [FJ, kJ] = (0, kD.useState)(0);
      (0, kD.useEffect)(qD.h, []), (0, kD.useEffect)((() => {
        TJ.gameBridge.send("leaveGame", {
          reloadPath: null
        }), bJ.d.close({
          gameState: "landingPage"
        })
      }), [YD.key]);
      const sJ = () => {
        const DD = (0, nD.getPreviousLocation)();
        null === DD || DD.startsWith("/play") ? (0, nD.navigateToHomePage)() : VD(-1)
      };
      (0, kD.useEffect)((() => {
        var DD;
        if (vD) return;
        if (!MD) return void JJ({
          status: "notFound",
          playerKey: aD
        });
        const JD = "urlId" in MD && (null === (DD = lD.current) || void 0 === DD ? void 0 : DD.urlId) === MD.urlId && QD.current === gD;
        if (JD && XD.current) return;
        const FD = JD ? null : cD.e.peek(gD, MD);
        let kD = !1;
        const sD = DD => "loaded" === DD.status && (DD.playerKey === aD || "urlId" in MD && DD.profile.urlId === MD.urlId);
        return FD ? (QD.current = gD, XD.current = !1, JJ({
          status: "loaded",
          profile: FD,
          playerKey: aD
        }), cD.e.invalidate(MD)) : JJ((DD => sD(DD) ? DD : {
          status: "loading"
        })), async function(DD, JD) {
          if ("lowerCaseName" in JD && JD.lowerCaseName.length > uD.l) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await zD.b.getPlayerProfile(DD, JD, tD)
            }
          } catch (FD) {
            return (0, jD.d)(FD) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", FD), {
              status: "failed"
            })
          }
        }(gD, MD).then((DD => {
          kD || ("loaded" === DD.status && (QD.current = gD, XD.current = !0), JJ((JD => "failed" === DD.status && sD(JD) ? JD : {
            ...DD,
            playerKey: aD
          })))
        })), () => {
          kD = !0
        }
      }), [vD, aD, gD, FJ]);
      const UJ = "loading" === DJ.status || DJ.playerKey === aD || "loaded" === DJ.status && !!MD && "urlId" in MD && DJ.profile.urlId === MD.urlId ? DJ : {
          status: "loading"
        },
        xJ = "loaded" === UJ.status ? UJ.profile : null,
        dJ = "loading" === UJ.status ? null : function(DD) {
          if ("loaded" === DD.status) {
            const {
              profile: JD
            } = DD;
            return (0, pD.P)({
              urlId: JD.urlId,
              name: JD.player.name,
              ranks: JD.player.ranks,
              socialLinks: JD.socialLinks
            })
          }
          return "notFound" === DD.status ? (0, pD.Y)() : null
        }(UJ),
        uJ = null !== xJ && void 0 !== xJ && xJ.urlId ? (0, UD.k)({
          urlId: xJ.urlId,
          name: xJ.player.name
        }) : null;
      (0, yD.h)(uJ);
      const zJ = null !== xJ && void 0 !== xJ && xJ.player.cosmetics.profileEffect ? ZD.h[xJ.player.cosmetics.profileEffect] : void 0,
        jJ = null !== xJ && !vD && gD.getPlayerName().toLowerCase() === xJ.player.name.toLowerCase(),
        tJ = (0, iJ.d)(null === xJ || void 0 === xJ ? void 0 : xJ.player.name),
        eJ = jJ && gD.playerHasRank("youtuber");
      lD.current = xJ;
      const yJ = (0, kD.useCallback)((() => {
          if (!MD) return Promise.resolve(!1);
          cD.e.invalidate(MD);
          const DD = cD.e.get(gD, MD).then((JD => {
            const FD = wD.current;
            return FD && FD !== DD ? FD : oD.current === aD && (XD.current = !0, JJ({
              status: "loaded",
              profile: JD,
              playerKey: aD
            }), !0)
          })).catch((JD => {
            console.error("Failed to refresh user profile", JD);
            const FD = wD.current;
            return !(!FD || FD === DD) && FD
          }));
          return wD.current = DD, DD
        }), [aD, gD]),
        hJ = (0, kD.useMemo)((() => function(DD) {
          return null !== DD && void 0 !== DD && DD.privacy ? DD.privacy : void 0 === (null === DD || void 0 === DD ? void 0 : DD.playDaysVisibility) ? null : {
            playDays: DD.playDaysVisibility
          }
        }(xJ)), [xJ]),
        {
          privacy: rJ,
          setVisibility: GJ
        } = ZJ(gD, null !== (DD = null === xJ || void 0 === xJ ? void 0 : xJ.player.name) && void 0 !== DD ? DD : null, hJ, yJ),
        BJ = (0, kD.useCallback)((DD => {
          GJ("playDays", DD)
        }), [GJ]),
        SJ = function(DD) {
          const {
            userContext: JD,
            isUserContextUpdating: FD
          } = (0, hD.b)(), kD = (0, oJ.e)({
            enabled: DD && !FD
          });
          return DD && null !== kD ? JD.isLoggedIn() ? kD.length > 0 ? "quiet" : KJ.featureFlags.useLogin ? "quietSignOutOnly" : null : kD.length > 0 ? "prominent" : null : null
        }(jJ),
        {
          isEditingName: fJ,
          startEditingName: nJ,
          stopEditingName: qJ,
          onOwnNameChanged: IJ
        } = function(DD, JD, FD, sD) {
          const xD = (0, nD.useNavigatePreserveSearch)(),
            [dD, uD] = (0, kD.useState)(!1),
            pD = (0, kD.useRef)(null);
          return (0, kD.useEffect)((() => {
            uD(!1)
          }), [DD]), {
            isEditingName: dD,
            startEditingName: (0, kD.useCallback)((DD => {
              pD.current = DD, uD(!0)
            }), []),
            stopEditingName: (0, kD.useCallback)((() => {
              uD(!1)
            }), []),
            onOwnNameChanged: (0, kD.useCallback)((DD => {
              var kD;
              const dD = pD.current;
              pD.current = null;
              const zD = null !== dD && (null === (kD = JD.current) || void 0 === kD ? void 0 : kD.player.name) === dD.player.name && JD.current.urlId === dD.urlId;
              (0, lJ.unstable_batchedUpdates)((() => {
                uD(!1), zD && dD.urlId && FD((JD => "loaded" !== JD.status || JD.profile.urlId !== dD.urlId ? JD : {
                  ...JD,
                  profile: {
                    ...JD.profile,
                    player: {
                      ...JD.profile.player,
                      name: DD
                    }
                  }
                }))
              })), zD && (dD.urlId ? sD() : xD((0, UD.k)({
                name: DD
              }), {
                replace: !0
              }))
            }), [sD, JD, FD])
          }
        }(aD, lD, JJ, yJ);
      ! function(DD, JD, FD, sD, xD) {
        const dD = (0, nD.useNavigatePreserveSearch)(),
          uD = (0, kD.useRef)(null);
        (0, kD.useEffect)((() => {
          if (xD || !DD) return;
          if (JD) return void(uD.current = {
            playerKey: FD,
            userContext: sD
          });
          const kD = uD.current;
          if (uD.current = null, (null === kD || void 0 === kD ? void 0 : kD.playerKey) !== FD || kD.userContext === sD) return;
          const pD = sD.getPlayerName();
          pD ? dD((0, UD.k)({
            name: pD
          }), {
            replace: !0
          }) : (0, nD.navigateToHomePage)()
        }), [xD, DD, JD, FD, sD])
      }(xJ, jJ, aD, gD, vD), (0, EJ.c)((() => {
        fJ ? qJ() : sJ()
      })), (0, OD.g)(jJ ? xJ : null, gD, yJ);
      const cJ = function(DD, JD, FD) {
        const sD = (0, kD.useCallback)((() => {
          var DD;
          const kD = JD.current;
          return !(!kD || null === (DD = FD.current) || void 0 === DD || !DD.isReady()) && (FD.current.setAllCosmetics(kD.player.cosmetics), !0)
        }), [JD, FD]);
        return (0, kD.useEffect)((() => {
          if (!DD) return;
          let JD, FD = !1;
          const kD = () => {
            FD || sD() || (JD = setTimeout(kD, 100))
          };
          return kD(), () => {
            FD = !0, clearTimeout(JD)
          }
        }), [DD, sD]), sD
      }(xJ, lD, PD);
      return (0, mD.jsxs)("div", {
        className: bD()("PlayerProfile", {
          PlayerProfilePortrait: TD
        }),
        children: [dJ && (0, mD.jsx)(dD.b, {
          meta: dJ
        }), (0, mD.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [zJ && (0, mD.jsx)(zJ, {}), !zJ && (0, mD.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${AD.current})`
            }
          })]
        }), (0, mD.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, mD.jsx)(fD.d, {
            onClick: sJ,
            children: CD("general:back")
          }), xJ && !vD && !jJ && KJ.featureFlags.useSocialFeatures && (0, mD.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, mD.jsx)(mJ.d, {
              playerName: xJ.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === UJ.status && (0, mD.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, mD.jsx)(SD.c, {})
        }), ("notFound" === UJ.status || "failed" === UJ.status) && (0, mD.jsx)(KD, {
          status: UJ.status,
          shownName: null !== ED && void 0 !== ED ? ED : iD,
          onRetry: () => {
            kJ((DD => DD + 1))
          }
        }), xJ && (0, mD.jsxs)("div", {
          className: bD()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== QJ
          }),
          children: [(0, mD.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [jJ && (0, mD.jsx)(NJ, {
              profile: xJ,
              isEditing: fJ,
              onEdit: () => {
                nJ(xJ)
              },
              onClose: qJ,
              onRenamed: IJ
            }), !jJ && (0, mD.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, mD.jsx)(rD.d, {
                text: (0, BD.s)(xJ.player.ranks, xJ.player.name, xJ.player.nameColour),
                friendBadgeFor: tJ ? xJ.player.name : void 0
              })
            }), (0, mD.jsx)("div", {
              className: bD()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (JD = xJ.player.cosmetics.back) && void 0 !== JD ? JD : "back_none")
              }),
              children: (0, mD.jsx)(kD.Suspense, {
                fallback: (0, mD.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, mD.jsx)(ID.g, {
                    outfit: xJ.player.cosmetics
                  })
                }),
                children: (0, mD.jsx)(qD.b, {
                  ref: PD,
                  onReady: () => {
                    cJ()
                  }
                })
              })
            }), jJ && (0, mD.jsx)(HJ, {
              previewRef: PD,
              onClosed: () => {
                yJ()
              }
            })]
          }), (0, mD.jsxs)("div", {
            className: "PlayerProfileRight",
            children: ["prominent" === SJ && (0, mD.jsx)(PJ, {
              mode: "prominent"
            }), (0, mD.jsx)(ND, {
              profile: xJ
            }), (0, mD.jsx)(pJ, {
              profileTags: xJ.profileTags
            }), jJ && (0, mD.jsx)(CJ, {}), void 0 !== xJ.playDays && (0, mD.jsx)(WD, {
              playDays: xJ.playDays,
              hidden: !0 === xJ.playDaysHidden,
              extraPlayedDay: jJ && void 0 !== xJ.playDaysVisibility ? (0, VJ.e)(xJ.player.name) : null,
              visibility: null !== (FD = null === rJ || void 0 === rJ ? void 0 : rJ.playDays) && void 0 !== FD ? FD : null,
              onVisibilityChange: BJ,
              userContext: gD,
              ownStreak: jJ ? xJ : null,
              streakSaveWaitMs: jJ && null !== (LD = xJ.streakSaveWaitMs) && void 0 !== LD ? LD : 0,
              lastInGameDays: jJ ? (0, VJ.d)(xJ.player.name) : null,
              onStreakSaved: yJ
            }, xJ.player.name), QJ && (0, mD.jsx)(kD.Suspense, {
              fallback: null,
              children: (0, mD.jsx)(QJ, {
                player: xJ.player,
                isOwnProfile: jJ
              })
            }), (xJ.socialLinks.length > 0 || eJ) && (0, mD.jsx)(HD.c, {
              socialLinks: xJ.socialLinks,
              editable: eJ,
              userContext: gD,
              onLinksUpdated: yJ
            }), (0, mD.jsx)(RD, {
              releasedGames: xJ.releasedGames
            }), ("quiet" === SJ || "quietSignOutOnly" === SJ) && (0, mD.jsx)(PJ, {
              mode: SJ
            }), jJ && void 0 !== xJ.privacy && null !== rJ && (0, mD.jsx)(LJ, {
              privacy: rJ,
              setVisibility: GJ
            })]
          })]
        })]
      })
    }
  },
  38400: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => GD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(6841),
      xD = FD(1447),
      dD = FD(1788),
      uD = FD(1862),
      pD = FD(1927),
      zD = FD(1748),
      jD = FD(4292),
      tD = FD(1530),
      eD = FD(1349);
    const yD = {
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

    function hD(DD) {
      let {
        platform: JD
      } = DD;
      const FD = "youtube" === JD;
      return (0, eD.jsxs)("span", {
        className: sD()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: FD
        }),
        children: [FD && (0, eD.jsx)(jD.c, {
          variant: "white"
        }), !FD && (0, eD.jsx)(dD.e, {
          name: yD[JD].icon,
          kit: "brands"
        })]
      })
    }

    function rD(DD) {
      let {
        platform: JD,
        link: FD,
        editable: kD,
        userContext: sD,
        onLinksUpdated: jD
      } = DD;
      const {
        t: rD
      } = (0, xD.I)(), GD = yD[JD];
      if (!FD && !kD) return null;

      function BD() {
        var DD;
        if (!sD || !jD) return;
        zD.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: GD.name
            }
          },
          prefixText: UD.w[JD],
          placeholderText: "playBloxd",
          initialValue: null !== (DD = null === FD || void 0 === FD ? void 0 : FD.handle) && void 0 !== DD ? DD : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: FD ? "general:remove" : void 0
        }).getResult().then((async DD => {
          if ("notificationTornDown" !== DD && null !== DD) try {
            "submit" === DD.type ? await pD.b.setSocialLink(sD, JD, DD.value) : await pD.b.clearSocialLink(sD, JD), jD()
          } catch (FD) {
            console.error("Failed to update social link", FD), zD.NotificationProvider.showAlertPopup({
              title: FD.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (FD) {
        const DD = `@${FD.handle}`;
        return (0, eD.jsxs)(tD.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": GD.color
          },
          href: FD.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, eD.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, eD.jsx)(hD, {
              platform: JD
            }), (0, eD.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, eD.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: DD
              })
            })]
          }), kD && (0, eD.jsx)(tD.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, uD.gb)({
              stopPropagation: !0
            }),
            onClick: DD => {
              DD.stopPropagation(), DD.preventDefault(), BD()
            },
            children: (0, eD.jsx)(dD.e, {
              name: "pen-to-square"
            })
          }), !kD && (0, eD.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, eD.jsx)(dD.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, eD.jsxs)(tD.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": GD.color
        },
        ...(0, uD.gb)(),
        onClick: () => {
          BD()
        },
        children: [(0, eD.jsx)(hD, {
          platform: JD
        }), (0, eD.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, eD.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: GD.name
          }), (0, eD.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: rD("homePage:profileSocialLinkAdd")
          })]
        }), (0, eD.jsx)(tD.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, eD.jsx)(dD.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function GD(DD) {
      let {
        socialLinks: JD,
        editable: FD = !1,
        userContext: kD,
        onLinksUpdated: sD
      } = DD;
      if (!FD && 0 === JD.length) return null;
      const xD = new Map(JD.map((DD => [DD.platform, DD]))),
        dD = FD ? UD.s : JD.map((DD => DD.platform));
      return (0, eD.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, eD.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: dD.map((DD => (0, eD.jsx)(rD, {
            platform: DD,
            link: xD.get(DD),
            editable: FD,
            userContext: kD,
            onLinksUpdated: sD
          }, DD)))
        })
      })
    }
  },
  38963: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      e: () => xD
    });
    var kD = FD(2711),
      sD = FD(1927);
    const UD = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(DD, JD) {
        DD !== this.userContext && this.sendHeld(), this.userContext = DD;
        for (const [kD, sD] of JD) this.pending.set(kD, sD);
        if (null !== this.timer) return;
        const FD = this.lastSentAt + 1100 - Date.now();
        FD <= 0 ? this.send(DD) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), FD), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(DD) {
        const JD = Array.from(this.pending, (DD => {
          let [JD, FD] = DD;
          return {
            BD: JD,
            LD: FD
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const FD = this.heldWaiters;
        this.heldWaiters = [];
        const kD = sD.b.updateCosmetics(DD, JD).then((() => !0), (DD => (console.error("Failed to update cosmetics", DD), !1))),
          UD = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([UD, kD]).then((DD => {
          let [JD, FD] = DD;
          return this.sendsInFlight--, JD && FD
        })), this.inFlight.then((DD => {
          for (const JD of FD) JD(DD)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((DD => {
          this.heldWaiters.push(DD)
        }))
      }
    };

    function xD() {
      return UD.whenSaved()
    }

    function dD(DD, JD) {
      for (const [FD, kD] of JD) DD.setPlayerCosmetics(FD, kD);
      if (null === kD.gameBridge.latest("connectedGame").websocketUrl) UD.save(DD, JD);
      else
        for (const [FD, sD] of JD) kD.gameBridge.send("updateMyCosmetic", {
          BD: FD,
          LD: sD
        })
    }
  },
  41707: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      e: () => UD
    });
    var kD = FD(66);
    class sD {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(DD) {
        if (DD !== this.value) {
          this.value = DD;
          for (const DD of this.listeners) DD()
        }
      }
      claim(DD) {
        return this.set(DD), () => {
          this.value === DD && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function UD(DD) {
      const [JD, FD] = (0, kD.useState)((() => DD.get()));
      return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
        FD(DD.get())
      })))), [DD]), JD
    }
  },
  38343: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => BD,
      f: () => pD,
      h: () => hD,
      k: () => yD
    });
    var kD = FD(708),
      sD = FD(1517),
      UD = FD(1455),
      xD = FD(1393),
      dD = FD(2475);
    const uD = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function pD(DD) {
      return uD[DD]
    }

    function zD(DD) {
      return (0, dD.b)(DD) ? "outdated" : DD instanceof kD.c ? 429 === DD.httpCode ? "busy" : "server" : "offline"
    }

    function jD(DD, JD, FD) {
      return (0, xD.postJsonWithMetricsCookiesAndJsonResponse)(`${UD.clientSideServerUrls.indexUrl}${JD}`, FD, {
        retries: 3
      }, DD.getMetricsCookies()).catch((DD => (console.error("Bad response from the server when trying to change name:", JD, DD), {
        outcome: "failed",
        failure: zD(DD)
      })))
    }

    function tD(DD) {
      return "outcome" in DD && "failed" === DD.outcome
    }

    function eD(DD) {
      return console.error("Error when trying to get with new name from DB", DD), {
        outcome: "refused",
        message: DD
      }
    }
    async function yD(DD) {
      const JD = await jD(DD, "/index/name/random", {});
      return tD(JD) ? JD : "err" in JD ? eD(JD.err) : (DD.setPlayerName(JD.name), {
        outcome: "changed",
        name: JD.name
      })
    }
    async function hD(DD, JD) {
      const FD = await jD(DD, "/index/name/update", {
        name: JD
      });
      return tD(FD) ? FD : "err" in FD ? eD(FD.err) : FD.nameExists ? {
        outcome: "taken"
      } : (DD.setPlayerName(JD), {
        outcome: "changed",
        name: JD
      })
    }

    function rD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const kD = 1 === JD ? 1 : 10 ** (JD - 1),
        UD = String(kD + Math.floor(FD() * (10 ** JD - kD)));
      return `${DD.slice(0,sD.l-JD)}${UD}`
    }
    const GD = [1, 2, 3, 4];
    async function BD(DD, JD) {
      const FD = await hD(DD, JD);
      if ("taken" !== FD.outcome) return FD;
      for (const kD of GD) {
        const FD = rD(JD, kD),
          sD = await hD(DD, FD);
        if ("taken" !== sD.outcome) return sD
      }
      return {
        outcome: "taken"
      }
    }
  },
  9366: () => {},
  9368: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);