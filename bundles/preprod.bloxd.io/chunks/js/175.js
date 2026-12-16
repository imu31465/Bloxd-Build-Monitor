export const id = 175;
export const ids = [175];
export const modules = {
  9729: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      e: () => wI
    });
    var pI = iI(5093),
      rI = iI(4115),
      mI = iI(5273),
      EI = iI(1453);

    function gI(II) {
      let {
        item: JI
      } = II;
      if ("giftVoucher" === JI.kind) {
        const II = (0, pI.e)(JI.pack);
        return null === II ? null : (0, EI.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: II,
          alt: "",
          draggable: !1
        })
      }
      const iI = function(II) {
        switch (II.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: II.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: II.currency, amount: II.amount
            };
          default:
            return null
        }
      }(JI);
      return null === iI ? null : (0, EI.jsx)(mI.b, {
        reward: iI
      })
    }

    function wI(II, JI) {
      switch (II.kind) {
        case "giftVoucher":
          return {
            title: (0, rI.h)(II.pack), detail: JI("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: JI("metaInventory:xpBoostTitle", {
              multiplier: II.multiplier
            }), detail: JI("metaInventory:xpBoostDetail", {
              minutes: II.minutes
            })
          };
        case "gameGold":
          return {
            title: JI(`metaInventory:goldTitle_${II.currency}`, {
              amount: II.amount
            }), detail: JI(`metaInventory:goldArrives_${II.currency}`)
          }
      }
    }
  },
  9743: (II, JI, iI) => {
    function pI(II) {
      switch (II.kind) {
        case "giftVoucher":
          return `voucher:${II.pack}`;
        case "xpBoost":
          return `boost:${II.multiplier}:${II.minutes}`;
        case "gameGold":
          return `gold:${II.currency}:${II.amount}`
      }
    }

    function rI(II) {
      const JI = new Map;
      for (const rI of II) {
        var iI;
        const II = pI(rI);
        JI.set(II, [...null !== (iI = JI.get(II)) && void 0 !== iI ? iI : [], rI])
      }
      return [...JI.entries()].map((II => {
        let [JI, iI] = II;
        return {
          key: JI,
          items: [...iI].sort(((II, JI) => {
            var iI, pI;
            return (null !== (iI = II.expiresAt) && void 0 !== iI ? iI : 1 / 0) - (null !== (pI = JI.expiresAt) && void 0 !== pI ? pI : 1 / 0) || II.createdAt - JI.createdAt
          }))
        }
      }))
    }
    iI.d(JI, {
      b: () => rI
    })
  },
  38690: (II, JI, iI) => {
    iI.d(JI, {
      d: () => eI
    });
    var pI = iI(66),
      rI = iI(1630),
      mI = iI(1566),
      EI = iI(114),
      gI = iI(38698),
      wI = iI(1481),
      MI = iI(2008),
      uI = iI(2346),
      xI = iI(1908),
      kI = iI(1453);

    function eI(II) {
      var JI;
      let {
        onRenamed: iI,
        passEscape: eI = !1,
        autoFocus: PI = !1
      } = II;
      const {
        t: DI
      } = (0, mI.D)(), {
        userContext: LI
      } = (0, wI.b)(), [XI, HI] = (0, pI.useState)(null !== (JI = LI.getPlayerName()) && void 0 !== JI ? JI : ""), [qI, hI] = (0, pI.useState)(null), [ZI, KI] = (0, pI.useState)(!1), yI = (0, pI.useRef)(null), cI = (0, pI.useRef)(iI);
      cI.current = iI;
      const nI = (0, pI.useRef)(!0);

      function CI(II) {
        II !== XI && ((0, rI.n)(II) ? (II = (0, rI.o)(II), hI(DI("homePage:nameCharacters"))) : hI(null), yI.current && (yI.current.value = II), HI(II))
      }
      return (0, pI.useEffect)((() => (nI.current = !0, () => {
        nI.current = !1
      })), []), (0, pI.useEffect)((() => {
        var II;
        HI(null !== (II = LI.getPlayerName()) && void 0 !== II ? II : "")
      }), [LI]), (0, pI.useEffect)((() => {
        var II;
        PI && (null === (II = yI.current) || void 0 === II || II.focus())
      }), []), (0, kI.jsxs)(kI.Fragment, {
        children: [(0, kI.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, kI.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [EI.featureFlags.canChangeName && (0, kI.jsx)(uI.e, {
              className: "EnterName",
              placeholderText: DI("homePage:enterName"),
              maxLength: rI.j,
              defaultValue: XI,
              onValueChange: II => {
                CI(II)
              },
              forcedText: ZI || !EI.featureFlags.canChangeName ? XI : null,
              blurOnEnter: !0,
              passEscape: eI,
              domRef: yI
            }), (0, kI.jsx)(MI.g, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                CI((0, rI.h)())
              },
              children: (0, kI.jsx)(xI.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !EI.featureFlags.canChangeName && (0, kI.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, rI.e)(XI, !EI.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, kI.jsx)(MI.g, {
            className: "ChooseNameButton",
            disabled: ZI || XI === LI.getPlayerName(),
            onClick: () => {
              XI.length < rI.l ? hI(DI("homePage:changeNameMinLengthError", {
                length: rI.l
              })) : XI.length > rI.j ? hI(DI("homePage:changeNameMaxLengthError", {
                length: rI.j
              })) : (KI(!0), hI(null), (0, gI.j)(LI, XI).then((II => {
                var JI;
                "changed" === II.outcome && (null === (JI = cI.current) || void 0 === JI || JI.call(cI, II.name));
                nI.current && (KI(!1), "taken" === II.outcome ? hI(DI("homePage:nameTaken")) : "refused" === II.outcome ? hI(II.message) : "failed" === II.outcome && hI(DI((0, gI.f)(II.failure))))
              })))
            },
            children: DI("general:choose")
          })]
        }), qI && (0, kI.jsx)("div", {
          className: "ChooseAccNameError",
          children: qI
        })]
      })
    }
  },
  38687: (II, JI, iI) => {
    iI.d(JI, {
      b: () => xI,
      f: () => uI
    });
    var pI = iI(1566),
      rI = iI(114),
      mI = iI(7304),
      EI = iI(1481),
      gI = iI(2008),
      wI = iI(1908),
      MI = iI(1453);

    function uI(II) {
      return rI.featureFlags.useLogin && (null !== II.loggedInInfo || II.isLoggedIn())
    }

    function xI(II) {
      let {
        className: JI
      } = II;
      const {
        t: iI
      } = (0, pI.D)(), {
        userContext: rI
      } = (0, EI.b)();
      return uI(rI) ? (0, MI.jsxs)(gI.Q, {
        onClick: () => {
          (0, mI.g)(rI.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: rI.type
        },
        className: JI,
        children: [(0, MI.jsx)(wI.d, {
          name: "right-from-bracket"
        }), iI("auth:signOut")]
      }) : null
    }
  },
  42092: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => ri
    });
    var pI = iI(66),
      rI = iI(2089),
      mI = iI(805),
      EI = iI(468),
      gI = iI(2207),
      wI = iI(1630),
      MI = iI(2114),
      uI = iI(2066),
      xI = iI(5596);
    const kI = {
      retries: 2,
      minTimeout: 2e3
    };
    var eI = iI(1477),
      PI = iI(2200),
      DI = iI(1481),
      LI = iI(2640),
      XI = iI(1566),
      HI = iI(441),
      qI = iI(4581),
      hI = iI(2021),
      ZI = iI(6638),
      KI = iI(2083),
      yI = iI(4975),
      cI = iI(5054),
      nI = iI(9727),
      CI = iI(4122),
      FI = iI(1427),
      NI = iI.n(FI),
      AI = iI(1908),
      VI = iI(2008),
      bI = iI(1453);

    function WI(II) {
      let {
        status: JI,
        shownName: iI,
        onRetry: pI
      } = II;
      const {
        t: rI
      } = (0, XI.D)();
      return (0, bI.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, bI.jsx)(AI.d, {
          name: "face-dizzy"
        }), (0, bI.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === JI ? rI("socialBar:playerNotFound", {
            playerName: iI
          }) : rI("playerProfile:loadFailed")
        }), "failed" === JI && (0, bI.jsx)(VI.g, {
          onClick: pI,
          children: rI("general:tryAgain")
        })]
      })
    }
    var GI = iI(1639);

    function jI(II) {
      let {
        icon: JI,
        label: iI,
        value: pI,
        tone: rI
      } = II;
      return (0, bI.jsxs)(GI.d, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${rI}`,
        children: [(0, bI.jsx)(AI.d, {
          name: JI,
          className: "PlayerProfileStatIcon"
        }), (0, bI.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, bI.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: iI
          }), (0, bI.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: pI
          })]
        })]
      })
    }
    var oI = iI(5220);

    function fI(II) {
      var JI;
      let {
        profile: iI
      } = II;
      const {
        t: pI,
        selectedLanguage: rI
      } = (0, XI.D)();
      let mI = pI("homePage:profileUnknown");
      if (iI.lastOnline) {
        const II = (0, XI.m)(rI.code, "homePage:profileTimeAgo");
        mI = pI("homePage:profileTimeAgo", {
          time: (0, EI.hb)(II, iI.lastOnline, Date.now())
        })
      }
      let gI = pI("homePage:profileUnknown");
      iI.accountCreatedAt && (gI = new Date(iI.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const wI = null !== (JI = iI.matchesPlayed) && void 0 !== JI ? JI : 0;
      return (0, bI.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== iI.timePlayedHidden && (0, bI.jsx)(jI, {
          tone: "indigo",
          icon: "hourglass",
          label: pI("homePage:profileTimePlayed"),
          value: (0, oI.d)(iI.totalPlayMinutes)
        }), (0, bI.jsx)(jI, {
          tone: "teal",
          icon: "wifi",
          label: pI("homePage:profileLastOnline"),
          value: mI
        }), (0, bI.jsx)(jI, {
          tone: "pink",
          icon: "calendar",
          label: pI("homePage:profileJoined"),
          value: gI
        }), wI > 0 && (0, bI.jsx)(jI, {
          tone: "orange",
          icon: "swords",
          label: pI("homePage:profileMatchesPlayed"),
          value: wI.toLocaleString()
        })]
      })
    }
    var sI = iI(6557);

    function tI(II) {
      let {
        releasedGames: JI
      } = II;
      const {
        t: iI
      } = (0, XI.D)();
      return (0, bI.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, bI.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: iI("homePage:profileReleasedGames")
        }), 0 === JI.length && (0, bI.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: iI("homePage:profileNoReleasedGames")
        }), JI.length > 0 && (0, bI.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: JI.map((II => (0, bI.jsx)(sI.f, {
            source: {
              type: "preview",
              preview: II
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, II.schematicId)))
        })]
      })
    }
    var SI = iI(38743),
      TI = iI(6977);
    var dI = iI(5349),
      aI = iI(1868),
      OI = iI(7100),
      YI = iI(7106),
      RI = iI(7096);

    function QI(II, JI, iI) {
      const pI = [];
      for (let rI = iI - (0, TI.r)(iI); rI + TI.c > JI; rI -= TI.c) {
        const mI = [];
        for (let pI = rI; pI < rI + TI.c; pI++) mI.push(pI < JI || pI > iI ? null : {
          day: pI,
          played: II.has(pI)
        });
        pI.push({
          start: rI,
          days: mI
        })
      }
      return pI
    }
    const UI = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function lI(II) {
      return II instanceof HTMLElement && void 0 !== II.dataset.day ? {
        element: II,
        day: Number(II.dataset.day)
      } : null
    }
    const vI = (0, pI.memo)((function(II) {
        var JI, iI, rI, mI;
        let {
          playDays: gI,
          hidden: wI,
          extraPlayedDay: MI,
          visibility: uI,
          onVisibilityChange: xI,
          userContext: kI,
          ownStreak: eI,
          streakSaveWaitMs: PI,
          lastInGameDays: DI,
          onStreakSaved: LI
        } = II;
        const {
          t: HI,
          selectedLanguage: qI
        } = (0, XI.D)(), [hI, ZI] = (0, pI.useState)("last12Months"), [KI, yI] = (0, pI.useState)(null), [cI, nI] = (0, pI.useState)(null), {
          played: CI,
          lastDay: FI
        } = (0, pI.useMemo)((() => {
          const II = new Set((0, TI.o)(gI));
          return null !== MI && II.add(MI), {
            played: II,
            lastDay: Math.max((0, TI.n)(), ...II)
          }
        }), [gI, MI]), AI = (0, pI.useMemo)((() => new Set(null === eI || void 0 === eI ? void 0 : eI.savedPlayDays)), [null === eI || void 0 === eI ? void 0 : eI.savedPlayDays]), VI = (0, pI.useMemo)((() => new Set(null === eI || void 0 === eI ? void 0 : eI.frozenPlayDays)), [null === eI || void 0 === eI ? void 0 : eI.frozenPlayDays]), WI = null !== (JI = null === eI || void 0 === eI ? void 0 : eI.streakSavePrice) && void 0 !== JI ? JI : null, jI = null !== (iI = null === eI || void 0 === eI ? void 0 : eI.streakFreezePrice) && void 0 !== iI ? iI : null, oI = null !== WI, fI = (0, pI.useMemo)((() => {
          if (!oI) return null;
          const II = function(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let pI = JI - 1; pI >= JI - iI; pI--)
              if (!II.has(pI)) return II.has(pI - 1) ? pI : null;
            return null
          }(new Set((0, TI.o)(gI)), FI);
          return null !== II && null !== DI && II >= DI.first && II <= DI.last ? null : II
        }), [oI, gI, FI, DI]), sI = null !== fI || null !== jI, [tI, SI] = (0, pI.useState)(0), vI = (0, pI.useMemo)((() => {
          var II;
          const JI = null === DI ? null : null !== (II = DI.endedAt) && void 0 !== II ? II : Date.now(),
            iI = Math.max(Date.now() + PI, null === JI ? 0 : JI + 3e5);
          return iI > Date.now() ? iI : null
        }), [PI, DI, gI, tI]);
        (0, pI.useEffect)((() => {
          if (null === vI || !sI) return;
          const II = setTimeout((() => {
            LI().finally((() => {
              SI((II => II + 1))
            }))
          }), vI - Date.now());
          return () => {
            clearTimeout(II)
          }
        }), [vI, sI, LI]);
        const zI = (0, pI.useCallback)(((II, JI) => {
            nI(null === II ? null : {
              refusal: II,
              day: JI
            })
          }), []),
          [BI, IJ] = (0, pI.useState)(null),
          JJ = null === cI || null === fI || cI.day !== fI && "dayChanged" !== cI.refusal || "inGame" === cI.refusal && null === vI ? null : cI.refusal,
          iJ = (0, TI.s)(FI),
          {
            weeks: pJ,
            daysPlayed: rJ,
            streak: mJ
          } = (0, pI.useMemo)((() => {
            const {
              first: II,
              last: JI
            } = (0, TI.m)(hI, FI);
            let iI = 0;
            for (const pI of CI) pI >= II && pI <= JI && !VI.has(pI) && iI++;
            return {
              weeks: QI(CI, II, JI),
              daysPlayed: iI,
              streak: (0, TI.j)(CI, FI)
            }
          }), [CI, FI, hI, VI]),
          EJ = (0, pI.useMemo)((() => {
            const II = [{
              value: "last12Months",
              label: HI("homePage:profileDaysPlayedLast12Months")
            }];
            for (let JI = iJ; JI >= TI.f; JI--) II.push({
              value: String(JI),
              label: String(JI)
            });
            return II
          }), [iJ, HI]),
          gJ = (0, pI.useMemo)((() => new Intl.DateTimeFormat(qI.code, {
            month: "short",
            timeZone: "UTC"
          })), [qI.code]),
          wJ = (0, pI.useMemo)((() => TI.w.map((II => ({
            value: II,
            label: HI(UI[II])
          })))), [HI]),
          MJ = (0, pI.useCallback)((II => {
            if ("mouse" !== II.pointerType) return;
            const JI = lI(II.target),
              iI = II.target === II.currentTarget || II.target instanceof HTMLElement && II.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === JI && iI || yI(JI)
          }), []),
          uJ = (0, pI.useCallback)((II => {
            "mouse" === II.pointerType && yI(null)
          }), []),
          xJ = (0, pI.useCallback)((II => {
            yI(lI(II.target))
          }), []),
          kJ = (0, pI.useCallback)((() => {
            yI(null)
          }), []);
        return (0, bI.jsxs)(GI.d, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [wI && (0, bI.jsxs)(bI.Fragment, {
            children: [(0, bI.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: HI("homePage:profileDaysPlayed")
            }), (0, bI.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: HI("homePage:profileDaysPlayedHidden")
            })]
          }), !wI && (0, bI.jsxs)(bI.Fragment, {
            children: [(0, bI.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, bI.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === rJ ? HI("homePage:profileDaysPlayedCountOne") : HI("homePage:profileDaysPlayedCount", {
                  count: rJ.toLocaleString(qI.code)
                })
              }), mJ > 0 && (0, bI.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: HI("homePage:profileDaysPlayedStreak", {
                  count: mJ.toLocaleString(qI.code)
                })
              }), (null !== WI || null !== jI) && (0, bI.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== fI && null !== WI && (0, bI.jsx)(YI.d, {
                  day: fI,
                  today: FI,
                  played: CI,
                  price: WI,
                  disabled: null !== vI,
                  userContext: kI,
                  onSaved: LI,
                  onError: zI
                }), null !== jI && (0, bI.jsx)(RI.c, {
                  held: null !== (rI = null === eI || void 0 === eI ? void 0 : eI.streakFreezes) && void 0 !== rI ? rI : 0,
                  price: jI,
                  disabled: null !== vI,
                  userContext: kI,
                  onBought: LI,
                  onError: IJ
                })]
              }), (0, bI.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, bI.jsx)(dI.e, {
                  options: EJ,
                  value: null !== (mI = EJ.find((II => II.value === String(hI)))) && void 0 !== mI ? mI : EJ[0],
                  onChange: II => {
                    yI(null), ZI("last12Months" === II.value ? "last12Months" : Number(II.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== uI && (0, bI.jsx)(dI.e, {
                  options: wJ,
                  value: uI,
                  label: HI("homePage:profileVisibility"),
                  onChange: II => {
                    II.value !== uI && xI(II.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, bI.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: MJ,
              onPointerLeave: uJ,
              onClick: xJ,
              children: pJ.map((II => {
                let {
                  start: JI,
                  days: iI
                } = II;
                const pI = function(II) {
                  for (const JI of II)
                    if (null !== JI && 1 === new Date(JI.day * EI.i).getUTCDate()) return JI.day;
                  return null
                }(iI);
                return (0, bI.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, bI.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === pI ? null : gJ.format(pI * EI.i)
                  }), iI.map(((II, JI) => (0, bI.jsx)("div", {
                    className: NI()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === II || void 0 === II ? void 0 : II.played,
                      PlayerProfilePlayGraphSaved: null !== II && AI.has(II.day),
                      PlayerProfilePlayGraphFrozen: null !== II && VI.has(II.day),
                      PlayerProfilePlayGraphOutside: null === II,
                      PlayerProfilePlayGraphShown: null !== II && II.day === (null === KI || void 0 === KI ? void 0 : KI.day)
                    }),
                    "data-day": null === II ? void 0 : II.day
                  }, JI)))]
                }, JI)
              }))
            }), null !== KI && (0, bI.jsx)(aI.j, {
              reference: KI.element,
              placement: "top",
              className: "",
              onPressOutside: kJ,
              children: VI.has(KI.day) ? HI("streakSave:frozenDay", {
                day: (0, OI.c)(qI.code, KI.day)
              }) : AI.has(KI.day) ? HI("streakSave:savedDay", {
                day: (0, OI.c)(qI.code, KI.day)
              }) : (0, OI.c)(qI.code, KI.day)
            }), null !== JJ && (0, bI.jsx)(YI.h, {
              refusal: JJ
            }), null === JJ && null !== BI && (0, bI.jsx)(YI.h, {
              refusal: BI
            }), null === JJ && null === BI && sI && null !== vI && (0, bI.jsx)(YI.l, {})]
          })]
        })
      })),
      zI = {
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
      BI = (Object.keys(zI), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function IJ(II) {
      if ("string" !== typeof II) return null;
      const JI = II.indexOf(":"),
        iI = II.slice(0, JI),
        pI = II.slice(JI + 1);
      return JI <= 0 || ! function(II) {
        return "string" === typeof II && Object.prototype.hasOwnProperty.call(zI, II)
      }(iI) || ! function(II) {
        return "string" === typeof II && BI.test(II)
      }(pI) ? null : {
        family: iI,
        month: pI
      }
    }

    function JJ(II) {
      return null !== IJ(II)
    }

    function iJ(II) {
      return zI[IJ(II).family]
    }

    function pJ(II) {
      const [JI, iI] = II.split("-").map(Number);
      return Date.UTC(JI, iI - 1, 1)
    }
    var rJ = iI(1857),
      mJ = iI(5081);
    const EJ = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function gJ() {
      const {
        t: II,
        selectedLanguage: JI
      } = (0, XI.D)(), iI = (0, pI.useMemo)((() => new Intl.DateTimeFormat(JI.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [JI.code]);
      return JI => {
        const {
          month: pI
        } = IJ(JI);
        return II(iJ(JI).nameKey, {
          month: iI.format(pJ(pI))
        })
      }
    }

    function wJ(II) {
      var JI;
      let {
        profileTags: iI
      } = II;
      const {
        t: pI
      } = (0, XI.D)(), rI = gJ(), mI = null !== (JI = null === iI || void 0 === iI ? void 0 : iI.tags.filter(JJ)) && void 0 !== JI ? JI : [];
      return iI && 0 !== mI.length ? (0, bI.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, bI.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: pI("homePage:profileTagsTitle")
        }), (0, bI.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: mI.map((II => {
            const JI = rI(II);
            return (0, bI.jsx)("button", {
              type: "button",
              className: NI()("PlayerProfileTag", EJ[iJ(II).rarity]),
              onClick: () => {
                var JI;
                rJ.NotificationProvider.showCustomPopup({
                  body: (0, bI.jsx)(uJ, {
                    tag: II,
                    holders: iI.holders[II],
                    detail: null === (JI = iI.details) || void 0 === JI ? void 0 : JI[II]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: JI
            }, II)
          }))
        })]
      }) : null
    }
    const MJ = {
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

    function uJ(II) {
      let {
        tag: JI,
        holders: iI,
        detail: pI
      } = II;
      const {
        t: rI
      } = (0, XI.D)(), mI = gJ(), {
        rarity: EI,
        descriptionKey: gI
      } = iJ(JI), wI = function(II) {
        const {
          t: JI
        } = (0, XI.D)();
        if (!II) return null;
        const iI = [];
        void 0 !== II.place && iI.push(JI("homePage:profileTagDetailPlace", {
          place: II.place
        }));
        const pI = void 0 !== II.team ? MJ[II.team] : void 0;
        return pI && (iI.push(JI(pI.team)), void 0 !== II.teamWon && iI.push(JI(II.teamWon ? pI.won : pI.lost))), iI.length > 0 ? iI.join(" \xb7 ") : null
      }(pI);
      let MI = null;
      return 1 === iI ? MI = rI("homePage:profileTagOnlyHolder") : void 0 !== iI && (MI = rI("homePage:profileTagHolders", {
        count: iI
      })), (0, bI.jsxs)("div", {
        className: NI()("PlayerProfileTagDetail", EJ[EI]),
        children: [(0, bI.jsx)(mJ.e, {
          tier: EI,
          className: "PlayerProfileTagDetailRarity"
        }), (0, bI.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: mI(JI)
        }), (0, bI.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: rI(gI)
        }), null !== wI && (0, bI.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: wI
        }), null !== MI && (0, bI.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: MI
        })]
      })
    }
    var xJ = iI(9758);
    const kJ = ["playDays", "timePlayed", "matchesPlayed"],
      eJ = TI.w;
    var PJ = iI(6727),
      DJ = iI(5158),
      LJ = iI(1674);
    const XJ = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed"
      },
      HJ = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      qJ = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function hJ(II) {
      let {
        labelKey: JI,
        values: iI,
        valueLabelKeys: pI,
        value: rI,
        onChange: mI,
        className: EI
      } = II;
      const {
        t: gI
      } = (0, XI.D)();
      return (0, bI.jsxs)("div", {
        className: void 0 === EI ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${EI}`,
        children: [(0, bI.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: gI(JI)
        }), (0, bI.jsx)(DJ.c, {
          options: iI.map((II => ({
            value: II,
            label: gI(pI[II])
          }))),
          value: rI,
          onChange: mI,
          ariaLabel: gI(JI)
        })]
      })
    }

    function ZJ(II) {
      let {
        privacy: JI,
        setPrivacy: iI
      } = II;
      const {
        t: pI
      } = (0, XI.D)();
      return (0, bI.jsxs)(bI.Fragment, {
        children: [(0, bI.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, bI.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: pI("friendsFeed:privacyTitle")
          }), (0, bI.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: pI("friendsFeed:privacySubtitle")
          })]
        }), (0, bI.jsx)(hJ, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: xJ.h,
          valueLabelKeys: HJ,
          value: JI.ffPlays,
          onChange: II => {
            iI("ffPlays", II)
          }
        }), (0, bI.jsx)(hJ, {
          labelKey: "friendsFeed:privacyStreaks",
          values: xJ.j,
          valueLabelKeys: qJ,
          value: JI.ffStreaks,
          onChange: II => {
            iI("ffStreaks", II)
          }
        })]
      })
    }

    function KJ(II) {
      var JI;
      let {
        privacy: iI,
        setVisibility: pI,
        setFeedPrivacy: rI
      } = II;
      const {
        t: mI
      } = (0, XI.D)(), EI = (0, PJ.g)(iI), gI = null === EI || void 0 === EI ? void 0 : EI.profile, wI = null !== (JI = null === EI || void 0 === EI ? void 0 : EI.feed) && void 0 !== JI ? JI : null;
      return (0, bI.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, bI.jsx)(LJ.b, {
          children: mI("homePage:profilePrivacy")
        }), (0, bI.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [kJ.map((II => {
            var JI;
            return (0, bI.jsx)(hJ, {
              labelKey: XJ[II],
              values: eJ,
              valueLabelKeys: UI,
              value: null !== (JI = null === gI || void 0 === gI ? void 0 : gI[II]) && void 0 !== JI ? JI : null,
              onChange: JI => {
                pI(II, JI)
              }
            }, II)
          })), wI && (0, bI.jsx)(ZJ, {
            privacy: wI,
            setPrivacy: rI
          })]
        })]
      })
    }

    function yJ(II) {
      let {
        privacy: JI,
        setVisibility: iI,
        feedPrivacy: rI,
        setFeedPrivacy: mI
      } = II;
      const {
        t: EI
      } = (0, XI.D)(), gI = (0, pI.useMemo)((() => new PJ.d), []);
      (0, pI.useEffect)((() => {
        gI.set({
          profile: JI,
          feed: rI
        })
      }), [gI, JI, rI]);
      const wI = (0, pI.useRef)(iI);
      wI.current = iI;
      const MI = (0, pI.useRef)(mI);
      MI.current = mI;
      const uI = (0, pI.useRef)(null);
      return (0, pI.useEffect)((() => () => {
        var II;
        null === (II = uI.current) || void 0 === II || II.tearDownNotification()
      }), []), (0, bI.jsxs)(GI.d, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var II;
          null === (II = uI.current) || void 0 === II || II.tearDownNotification(), uI.current = rJ.NotificationProvider.showCustomPopup({
            body: (0, bI.jsx)(KJ, {
              privacy: gI,
              setVisibility: (II, JI) => {
                wI.current(II, JI)
              },
              setFeedPrivacy: (II, JI) => {
                MI.current(II, JI)
              }
            })
          })
        },
        children: [(0, bI.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, bI.jsx)(AI.d, {
            name: "lock"
          })
        }), (0, bI.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, bI.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: EI("homePage:profilePrivacy")
          }), (0, bI.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: EI("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, bI.jsx)(AI.d, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    iI(9720);
    var cJ = iI(6729),
      nJ = iI(9729),
      CJ = iI(9743),
      FJ = iI(7639),
      NJ = iI(5422);
    const AJ = 6;

    function VJ() {
      const {
        t: II
      } = (0, XI.D)(), {
        userContext: JI
      } = (0, DI.b)(), iI = (0, NJ.z)(JI);
      if (null === iI || 0 === iI.items.length) return null;
      const pI = (0, CJ.b)(iI.items),
        rI = function(II) {
          return II.items.filter((II => II.isNew)).length
        }(iI) > 0;
      return (0, bI.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, bI.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, bI.jsx)(cJ.c, {}), II("metaInventory:title")]
        }), (0, bI.jsxs)(KI.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: FJ.d,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, bI.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: pI.slice(0, AJ).map((II => (0, bI.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, bI.jsx)(nJ.d, {
                item: II.items[0]
              }), II.items.length > 1 && (0, bI.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", II.items.length]
              })]
            }, II.key)))
          }), (0, bI.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [rI && (0, bI.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: II("metaInventory:new")
            }), II("metaInventory:seeAll"), (0, bI.jsx)(AI.d, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }
    var bJ = iI(9769);

    function WJ(II, JI, iI) {
      return uI.e.setProfileVisibility(II, JI, iI)
    }
    var GJ = iI(9765),
      jJ = iI(6968),
      oJ = iI(1429),
      fJ = iI(2679),
      sJ = iI(2730),
      tJ = iI(6655),
      SJ = iI(114),
      TJ = iI(7113),
      dJ = iI(1432),
      aJ = iI(38690);

    function OJ(II) {
      let {
        profile: JI,
        isEditing: iI,
        onEdit: pI,
        onClose: rI,
        onRenamed: mI
      } = II;
      const {
        t: EI
      } = (0, XI.D)();
      return iI ? (0, bI.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, bI.jsx)(aJ.d, {
          onRenamed: mI,
          passEscape: !0,
          autoFocus: !0
        }), (0, bI.jsx)(VI.V, {
          className: "PlayerProfileNameEditorCancel",
          onClick: rI,
          children: EI("general:cancel")
        })]
      }) : (0, bI.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: EI("playerProfile:changeName"),
        onClick: pI,
        children: [(0, bI.jsx)(LI.c, {
          text: (0, HI.n)(JI.player.ranks, JI.player.name, JI.player.nameColour)
        }), (0, bI.jsx)(AI.d, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      })
    }
    var YJ = iI(4232),
      RJ = iI(39341);

    function QJ(II) {
      let {
        previewRef: JI,
        onClosed: iI
      } = II;
      const {
        t: rI
      } = (0, XI.D)(), {
        userContext: mI
      } = (0, DI.b)(), EI = (0, oJ.e)(), gI = (0, pI.useRef)(!1);
      return (0, pI.useEffect)((() => {
        var II;
        !EI && gI.current && (gI.current = !1, null !== (II = JI.current) && void 0 !== II && II.isReady() && JI.current.setAllCosmetics(mI.getPlayerCosmetics()), (0, RJ.h)().then((II => {
          II && iI()
        })))
      }), [EI]), (0, bI.jsxs)(VI.g, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          gI.current = !0, (0, YJ.b)("profile")
        },
        children: [(0, bI.jsx)(AI.d, {
          name: "shirt"
        }), rI("general:customize")]
      })
    }
    var UJ = iI(2862),
      lJ = iI(2985),
      vJ = iI(38687);

    function zJ(II) {
      let {
        mode: JI
      } = II;
      const {
        t: iI
      } = (0, XI.D)(), [rI, mI] = (0, pI.useState)(!1);
      return "prominent" === JI ? (0, bI.jsxs)(GI.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, bI.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, bI.jsx)(AI.d, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), iI("socialBar:logInToSaveProgress")]
        }), (0, bI.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: iI("savePrompt:popupBodyNoMinutes")
        }), (0, bI.jsx)(lJ.b, {
          showProgressUpdateMessage: !0
        }), (0, bI.jsx)(vJ.b, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, bI.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, bI.jsxs)(GI.d, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": rI,
          onClick: () => {
            mI(!rI)
          },
          children: [(0, bI.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, bI.jsx)(AI.d, {
              name: "user"
            })
          }), (0, bI.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, bI.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: iI("homePage:account")
            }), (0, bI.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: iI("quietSignOutOnly" === JI ? "auth:signOut" : SJ.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, bI.jsx)(AI.d, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), rI && (0, bI.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== JI && (0, bI.jsx)(lJ.b, {
            showProgressUpdateMessage: !0
          }), (0, bI.jsx)(vJ.b, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var BJ = iI(88);
    const Ii = [nI],
      Ji = (0, qI.c)() ? (0, pI.lazy)((() => dJ.b ? Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(321), iI.e(358), iI.e(356), iI.e(198)]).then((() => iI(56058))) : Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(321), iI.e(358), iI.e(366), iI.e(221)]).then((() => iI(56082))))) : null,
      ii = (0, pI.lazy)(GJ.e);

    function ri() {
      var II, JI, iI, qI, nI;
      const {
        t: FI
      } = (0, XI.D)(), AI = (0, eI.w)(), {
        playerName: VI,
        playerUrlName: GI
      } = (0, rI.A)(), jI = (0, rI.r)(), oI = (0, mI.e)(jI.pathname), sI = oI && ("urlId" in oI ? `urlId:${oI.urlId}` : `name:${oI.lowerCaseName}`), TI = (0, pI.useRef)(sI);
      TI.current = sI;
      const {
        userContext: dI,
        isUserContextUpdating: aI
      } = (0, DI.b)(), OI = (0, pI.useRef)(null), YI = (0, pI.useRef)(null), QI = (0, pI.useRef)(null), UI = (0, pI.useRef)(!1), lI = (0, pI.useRef)(null), zI = (0, pI.useRef)((0, EI.nc)(Ii)), [BI, IJ] = (0, pI.useState)((() => {
        const II = oI && cI.b.peek(dI, oI);
        return II ? {
          status: "loaded",
          profile: II,
          playerKey: sI
        } : {
          status: "loading"
        }
      })), [JJ, iJ] = (0, pI.useState)(0);
      (0, pI.useEffect)(yI.j, []), (0, pI.useEffect)((() => {
        fJ.gameBridge.send("leaveGame", {
          reloadPath: null
        }), oJ.b.close({
          gameState: "landingPage"
        })
      }), [jI.key]);
      const pJ = () => {
        (0, KI.navigateBackOr)(KI.navigateToHomePage)
      };
      (0, pI.useEffect)((() => {
        var II;
        if (aI) return;
        if (!oI) return void IJ({
          status: "notFound",
          playerKey: sI
        });
        const JI = "urlId" in oI && (null === (II = YI.current) || void 0 === II ? void 0 : II.urlId) === oI.urlId && QI.current === dI;
        if (JI && UI.current) return;
        const iI = JI ? null : cI.b.peek(dI, oI);
        let pI = !1;
        const rI = II => "loaded" === II.status && (II.playerKey === sI || "urlId" in oI && II.profile.urlId === oI.urlId);
        return iI ? (QI.current = dI, UI.current = !1, IJ({
          status: "loaded",
          profile: iI,
          playerKey: sI
        }), cI.b.invalidate(oI)) : IJ((II => rI(II) ? II : {
          status: "loading"
        })), async function(II, JI) {
          if ("lowerCaseName" in JI && JI.lowerCaseName.length > wI.j) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await uI.e.getPlayerProfile(II, JI, kI)
            }
          } catch (iI) {
            return (0, xI.c)(iI) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", iI), {
              status: "failed"
            })
          }
        }(dI, oI).then((II => {
          pI || ("loaded" === II.status && (QI.current = dI, UI.current = !0), IJ((JI => "failed" === II.status && rI(JI) ? JI : {
            ...II,
            playerKey: sI
          })))
        })), () => {
          pI = !0
        }
      }), [aI, sI, dI, JJ]);
      const rJ = "loading" === BI.status || BI.playerKey === sI || "loaded" === BI.status && !!oI && "urlId" in oI && BI.profile.urlId === oI.urlId ? BI : {
          status: "loading"
        },
        mJ = "loaded" === rJ.status ? rJ.profile : null,
        EJ = "loading" === rJ.status ? null : function(II) {
          if ("loaded" === II.status) {
            const {
              profile: JI
            } = II;
            return (0, MI.I)({
              urlId: JI.urlId,
              name: JI.player.name,
              ranks: JI.player.ranks,
              socialLinks: JI.socialLinks
            })
          }
          return "notFound" === II.status ? (0, MI.O)() : null
        }(rJ),
        gJ = null !== mJ && void 0 !== mJ && mJ.urlId ? (0, mI.i)({
          urlId: mJ.urlId,
          name: mJ.player.name
        }) : null;
      (0, PI.g)(gJ);
      const MJ = null !== mJ && void 0 !== mJ && mJ.player.cosmetics.profileEffect ? CI.g[mJ.player.cosmetics.profileEffect] : void 0,
        uJ = null !== mJ && !aI && dI.getPlayerName().toLowerCase() === mJ.player.name.toLowerCase(),
        xJ = (0, sJ.e)(null === mJ || void 0 === mJ ? void 0 : mJ.player.name),
        kJ = uJ && dI.playerHasRank("youtuber");
      YI.current = mJ;
      const eJ = (0, pI.useCallback)((() => {
          if (!oI) return Promise.resolve(!1);
          cI.b.invalidate(oI);
          const II = cI.b.get(dI, oI).then((JI => {
            const iI = lI.current;
            return iI && iI !== II ? iI : TI.current === sI && (UI.current = !0, IJ({
              status: "loaded",
              profile: JI,
              playerKey: sI
            }), !0)
          })).catch((JI => {
            console.error("Failed to refresh user profile", JI);
            const iI = lI.current;
            return !(!iI || iI === II) && iI
          }));
          return lI.current = II, II
        }), [sI, dI]),
        PJ = (0, pI.useMemo)((() => function(II) {
          return null !== II && void 0 !== II && II.privacy ? II.privacy : void 0 === (null === II || void 0 === II ? void 0 : II.playDaysVisibility) ? null : {
            playDays: II.playDaysVisibility
          }
        }(mJ)), [mJ]),
        DJ = (0, GJ.l)(dI, uJ ? GJ.i : xJ && null !== (II = null === mJ || void 0 === mJ ? void 0 : mJ.urlId) && void 0 !== II ? II : null),
        LJ = DJ.refetch,
        XJ = (0, pI.useCallback)((II => ("playDays" !== II && "timePlayed" !== II || LJ(), eJ())), [eJ, LJ]),
        {
          privacy: HJ,
          setVisibility: qJ
        } = function(II, JI, iI, rI) {
          const {
            picks: mI,
            setPick: EI
          } = (0, bJ.b)(II, JI, WJ, rI, "Failed to set profile visibility");
          return {
            privacy: (0, pI.useMemo)((() => null === iI ? null : {
              ...iI,
              ...mI
            }), [iI, mI]),
            setVisibility: EI
          }
        }(dI, null !== (JI = null === mJ || void 0 === mJ ? void 0 : mJ.player.name) && void 0 !== JI ? JI : null, PJ, XJ),
        hJ = (0, pI.useCallback)((II => {
          qJ("playDays", II)
        }), [qJ]),
        ZJ = function(II) {
          const {
            userContext: JI,
            isUserContextUpdating: iI
          } = (0, DI.b)(), pI = (0, UJ.j)({
            enabled: II && !iI
          });
          return II && null !== pI ? JI.isLoggedIn() ? pI.length > 0 ? "quiet" : SJ.featureFlags.useLogin ? "quietSignOutOnly" : null : pI.length > 0 ? "prominent" : null : null
        }(uJ),
        {
          isEditingName: KJ,
          startEditingName: cJ,
          stopEditingName: nJ,
          onOwnNameChanged: CJ
        } = function(II, JI, iI, rI) {
          const EI = (0, KI.useNavigatePreserveSearch)(),
            [gI, wI] = (0, pI.useState)(!1),
            MI = (0, pI.useRef)(null);
          return (0, pI.useEffect)((() => {
            wI(!1)
          }), [II]), {
            isEditingName: gI,
            startEditingName: (0, pI.useCallback)((II => {
              MI.current = II, wI(!0)
            }), []),
            stopEditingName: (0, pI.useCallback)((() => {
              wI(!1)
            }), []),
            onOwnNameChanged: (0, pI.useCallback)((II => {
              var pI;
              const gI = MI.current;
              MI.current = null;
              const uI = null !== gI && (null === (pI = JI.current) || void 0 === pI ? void 0 : pI.player.name) === gI.player.name && JI.current.urlId === gI.urlId;
              (0, BJ.unstable_batchedUpdates)((() => {
                wI(!1), uI && gI.urlId && iI((JI => "loaded" !== JI.status || JI.profile.urlId !== gI.urlId ? JI : {
                  ...JI,
                  profile: {
                    ...JI.profile,
                    player: {
                      ...JI.profile.player,
                      name: II
                    }
                  }
                }))
              })), uI && (gI.urlId ? rI() : EI((0, mI.i)({
                name: II
              }), {
                replace: !0
              }))
            }), [rI, JI, iI])
          }
        }(sI, YI, IJ, eJ);
      ! function(II, JI, iI, rI, EI) {
        const gI = (0, KI.useNavigatePreserveSearch)(),
          wI = (0, pI.useRef)(null);
        (0, pI.useEffect)((() => {
          if (EI || !II) return;
          if (JI) return void(wI.current = {
            playerKey: iI,
            userContext: rI
          });
          const pI = wI.current;
          if (wI.current = null, (null === pI || void 0 === pI ? void 0 : pI.playerKey) !== iI || pI.userContext === rI) return;
          const MI = rI.getPlayerName();
          MI ? gI((0, mI.i)({
            name: MI
          }), {
            replace: !0
          }) : (0, KI.navigateToHomePage)()
        }), [EI, II, JI, iI, rI])
      }(mJ, uJ, sI, dI, aI), (0, TJ.b)((() => {
        KJ ? nJ() : pJ()
      })), (0, RI.g)(uJ ? mJ : null, dI, eJ);
      const FJ = function(II, JI, iI) {
        const rI = (0, pI.useCallback)((() => {
          var II;
          const pI = JI.current;
          return !(!pI || null === (II = iI.current) || void 0 === II || !II.isReady()) && (iI.current.setAllCosmetics(pI.player.cosmetics), !0)
        }), [JI, iI]);
        return (0, pI.useEffect)((() => {
          if (!II) return;
          let JI, iI = !1;
          const pI = () => {
            iI || rI() || (JI = setTimeout(pI, 100))
          };
          return pI(), () => {
            iI = !0, clearTimeout(JI)
          }
        }), [II, rI]), rI
      }(mJ, YI, OI);
      return (0, bI.jsxs)("div", {
        className: NI()("PlayerProfile", {
          PlayerProfilePortrait: AI
        }),
        children: [EJ && (0, bI.jsx)(gI.d, {
          meta: EJ
        }), (0, bI.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [MJ && (0, bI.jsx)(MJ, {}), !MJ && (0, bI.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${zI.current})`
            }
          })]
        }), (0, bI.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, bI.jsx)(ZI.d, {
            onClick: pJ,
            children: FI("general:back")
          }), mJ && !aI && !uJ && SJ.featureFlags.useSocialFeatures && (0, bI.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, bI.jsx)(tJ.e, {
              playerName: mJ.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === rJ.status && (0, bI.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, bI.jsx)(hI.d, {})
        }), ("notFound" === rJ.status || "failed" === rJ.status) && (0, bI.jsx)(WI, {
          status: rJ.status,
          shownName: null !== GI && void 0 !== GI ? GI : VI,
          onRetry: () => {
            iJ((II => II + 1))
          }
        }), mJ && (0, bI.jsxs)("div", {
          className: NI()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Ji
          }),
          children: [(0, bI.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [uJ && (0, bI.jsx)(OJ, {
              profile: mJ,
              isEditing: KJ,
              onEdit: () => {
                cJ(mJ)
              },
              onClose: nJ,
              onRenamed: CJ
            }), !uJ && (0, bI.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, bI.jsx)(LI.c, {
                text: (0, HI.n)(mJ.player.ranks, mJ.player.name, mJ.player.nameColour),
                friendBadgeFor: xJ ? mJ.player.name : void 0
              })
            }), (0, bI.jsx)("div", {
              className: NI()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (iI = mJ.player.cosmetics.back) && void 0 !== iI ? iI : "back_none")
              }),
              children: (0, bI.jsx)(yI.d, {
                ref: OI,
                loadingOutfit: mJ.player.cosmetics,
                onReady: () => {
                  FJ()
                }
              })
            }), uJ && (0, bI.jsx)(QJ, {
              previewRef: OI,
              onClosed: () => {
                eJ()
              }
            })]
          }), (0, bI.jsxs)("div", {
            className: "PlayerProfileRight",
            children: ["prominent" === ZJ && (0, bI.jsx)(zJ, {
              mode: "prominent"
            }), (0, bI.jsx)(fI, {
              profile: mJ
            }), (0, bI.jsx)(wJ, {
              profileTags: mJ.profileTags
            }), uJ && (0, bI.jsx)(VJ, {}), void 0 !== mJ.playDays && (0, bI.jsx)(vI, {
              playDays: mJ.playDays,
              hidden: !0 === mJ.playDaysHidden,
              extraPlayedDay: uJ && void 0 !== mJ.playDaysVisibility ? (0, jJ.e)(mJ.player.name) : null,
              visibility: null !== (qI = null === HJ || void 0 === HJ ? void 0 : HJ.playDays) && void 0 !== qI ? qI : null,
              onVisibilityChange: hJ,
              userContext: dI,
              ownStreak: uJ ? mJ : null,
              streakSaveWaitMs: uJ && null !== (nI = mJ.streakSaveWaitMs) && void 0 !== nI ? nI : 0,
              lastInGameDays: uJ ? (0, jJ.c)(mJ.player.name) : null,
              onStreakSaved: eJ
            }, mJ.player.name), Ji && (0, bI.jsx)(pI.Suspense, {
              fallback: null,
              children: (0, bI.jsx)(Ji, {
                player: mJ.player,
                isOwnProfile: uJ
              })
            }), (mJ.socialLinks.length > 0 || kJ) && (0, bI.jsx)(SI.c, {
              socialLinks: mJ.socialLinks,
              editable: kJ,
              userContext: dI,
              onLinksUpdated: eJ
            }), (0, bI.jsx)(tI, {
              releasedGames: mJ.releasedGames
            }), DJ.feed && (0, bI.jsx)(pI.Suspense, {
              fallback: null,
              children: (0, bI.jsx)(ii, {
                feed: DJ.feed
              })
            }), ("quiet" === ZJ || "quietSignOutOnly" === ZJ) && (0, bI.jsx)(zJ, {
              mode: ZJ
            }), uJ && void 0 !== mJ.privacy && null !== HJ && (0, bI.jsx)(yJ, {
              privacy: HJ,
              setVisibility: qJ,
              feedPrivacy: DJ.privacy,
              setFeedPrivacy: DJ.setPrivacy
            })]
          })]
        })]
      })
    }
  },
  38743: (II, JI, iI) => {
    iI.d(JI, {
      c: () => XI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(7177),
      EI = iI(1566),
      gI = iI(1908),
      wI = iI(2008),
      MI = iI(2066),
      uI = iI(1857),
      xI = iI(4541),
      kI = iI(1639),
      eI = iI(1453);
    const PI = {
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

    function DI(II) {
      let {
        platform: JI
      } = II;
      const iI = "youtube" === JI;
      return (0, eI.jsxs)("span", {
        className: rI()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: iI
        }),
        children: [iI && (0, eI.jsx)(xI.d, {
          variant: "white"
        }), !iI && (0, eI.jsx)(gI.d, {
          name: PI[JI].icon,
          kit: "brands"
        })]
      })
    }

    function LI(II) {
      let {
        platform: JI,
        link: iI,
        editable: pI,
        userContext: rI,
        onLinksUpdated: xI
      } = II;
      const {
        t: LI
      } = (0, EI.D)(), XI = PI[JI];
      if (!iI && !pI) return null;

      function HI() {
        var II;
        if (!rI || !xI) return;
        uI.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: XI.name
            }
          },
          prefixText: mI.v[JI],
          placeholderText: "playBloxd",
          initialValue: null !== (II = null === iI || void 0 === iI ? void 0 : iI.handle) && void 0 !== II ? II : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: iI ? "general:remove" : void 0
        }).getResult().then((async II => {
          if ("notificationTornDown" !== II && null !== II) try {
            "submit" === II.type ? await MI.e.setSocialLink(rI, JI, II.value) : await MI.e.clearSocialLink(rI, JI), xI()
          } catch (iI) {
            console.error("Failed to update social link", iI), uI.NotificationProvider.showAlertPopup({
              title: iI.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (iI) {
        const II = `@${iI.handle}`;
        return (0, eI.jsxs)(kI.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": XI.color
          },
          href: iI.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, eI.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, eI.jsx)(DI, {
              platform: JI
            }), (0, eI.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, eI.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: II
              })
            })]
          }), pI && (0, eI.jsx)(kI.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, wI.fb)({
              stopPropagation: !0
            }),
            onClick: II => {
              II.stopPropagation(), II.preventDefault(), HI()
            },
            children: (0, eI.jsx)(gI.d, {
              name: "pen-to-square"
            })
          }), !pI && (0, eI.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, eI.jsx)(gI.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, eI.jsxs)(kI.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": XI.color
        },
        ...(0, wI.fb)(),
        onClick: () => {
          HI()
        },
        children: [(0, eI.jsx)(DI, {
          platform: JI
        }), (0, eI.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, eI.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: XI.name
          }), (0, eI.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: LI("homePage:profileSocialLinkAdd")
          })]
        }), (0, eI.jsx)(kI.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, eI.jsx)(gI.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function XI(II) {
      let {
        socialLinks: JI,
        editable: iI = !1,
        userContext: pI,
        onLinksUpdated: rI
      } = II;
      if (!iI && 0 === JI.length) return null;
      const EI = new Map(JI.map((II => [II.platform, II]))),
        gI = iI ? mI.u : JI.map((II => II.platform));
      return (0, eI.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, eI.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: gI.map((II => (0, eI.jsx)(LI, {
            platform: II,
            link: EI.get(II),
            editable: iI,
            userContext: pI,
            onLinksUpdated: rI
          }, II)))
        })
      })
    }
  },
  9765: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      i: () => gI,
      l: () => MI
    });
    var pI = iI(66),
      rI = iI(2066),
      mI = iI(9769);

    function EI() {
      return iI.e(178).then((() => iI(44112)))
    }
    const gI = "own";

    function wI(II, JI, iI) {
      return rI.e.setFriendsFeedPrivacy(II, JI, iI)
    }

    function MI(II, JI) {
      var iI;
      const [MI, uI] = (0, pI.useState)(null), [xI, kI] = (0, pI.useState)(null), eI = (0, pI.useRef)({
        userContext: II,
        target: JI
      });
      eI.current = {
        userContext: II,
        target: JI
      };
      const PI = (0, pI.useRef)(0),
        DI = (0, pI.useCallback)(((II, JI) => {
          const iI = () => eI.current.userContext === II && eI.current.target === JI;
          if (!iI()) return Promise.resolve(!1);
          const pI = ++PI.current;
          return kI(null), rI.e.getFriendsFeed(II, JI === gI ? null : JI).then((rI => {
            if (pI !== PI.current || !iI()) return !1;
            const mI = null === rI.ffEntries ? null : {
              entries: rI.ffEntries,
              players: rI.ffPlayers,
              isOwn: JI === gI,
              viewerName: II.getPlayerName(),
              fetchedAt: Date.now()
            };
            return uI({
              userContext: II,
              target: JI,
              feed: mI,
              privacy: rI.ffPrivacy
            }), kI(null), !0
          }), (rI => (console.error("Failed to get the friends feed", rI), pI === PI.current && iI() && kI({
            userContext: II,
            target: JI
          }), !1)))
        }), []),
        LI = (0, pI.useCallback)((() => {
          PI.current++
        }), []),
        XI = (0, pI.useCallback)((() => null === JI ? Promise.resolve(!1) : DI(II, JI)), [II, JI, DI]),
        {
          picks: HI,
          setPick: qI
        } = (0, mI.b)(II, JI, wI, XI, "Failed to set friends feed privacy");
      (0, pI.useEffect)((() => {
        if (null !== JI) return EI(), DI(II, JI), LI
      }), [II, JI, DI, LI]);
      const hI = (null === MI || void 0 === MI ? void 0 : MI.target) === JI && MI.userContext === II ? MI : null,
        ZI = (0, pI.useMemo)((() => null !== hI && void 0 !== hI && hI.privacy ? {
          ...hI.privacy,
          ...HI
        } : null), [hI, HI]);
      let KI = "waiting";
      return hI ? KI = "answered" : (null === xI || void 0 === xI ? void 0 : xI.target) === JI && xI.userContext === II && (KI = "failed"), {
        feed: null !== (iI = null === hI || void 0 === hI ? void 0 : hI.feed) && void 0 !== iI ? iI : null,
        privacy: ZI,
        answer: KI,
        setPrivacy: qI,
        refetch: XI
      }
    }
  },
  9769: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(66),
      rI = iI(1857);

    function mI(II, JI, iI) {
      const pI = {
        ...II
      };
      return pI[JI] = iI, pI
    }

    function EI(II, JI, iI, EI, gI) {
      const [wI, MI] = (0, pI.useState)(null), [uI, xI] = (0, pI.useState)(JI);
      uI !== JI && (xI(JI), MI(null));
      const kI = (0, pI.useRef)({}),
        eI = (0, pI.useRef)(0),
        PI = (0, pI.useRef)(null),
        DI = (0, pI.useRef)({}),
        LI = (0, pI.useRef)(!0);
      (0, pI.useEffect)((() => (LI.current = !0, () => {
        LI.current = !1
      })), []);
      const XI = (0, pI.useCallback)(((II, JI, iI) => {
          MI((pI => {
            const rI = (null === pI || void 0 === pI ? void 0 : pI.userContext) === II ? pI.bySection : {};
            return {
              userContext: II,
              bySection: mI(rI, JI, iI)
            }
          }))
        }), []),
        HI = (0, pI.useCallback)(((JI, pI) => {
          var wI;
          const MI = ++eI.current;
          kI.current[JI] = MI, XI(II, JI, pI);
          const uI = () => kI.current[JI] === MI;
          DI.current[JI] = (null !== (wI = DI.current[JI]) && void 0 !== wI ? wI : Promise.resolve()).then((() => iI(II, JI, pI))).then((() => {
            var iI;
            const rI = (null === (iI = PI.current) || void 0 === iI ? void 0 : iI.userContext) === II ? PI.current.bySection : {};
            PI.current = {
              userContext: II,
              bySection: mI(rI, JI, pI)
            }, uI() && EI(JI)
          }), (iI => {
            if (console.error(gI, JI, iI), uI()) {
              if (LI.current) {
                XI(II, JI, (() => {
                  var iI;
                  return (null === (iI = PI.current) || void 0 === iI ? void 0 : iI.userContext) === II ? PI.current.bySection[JI] : void 0
                })());
                const pI = null === iI || void 0 === iI ? void 0 : iI.errorMessageForUser;
                rI.NotificationProvider.showAlertPopup({
                  title: null !== pI && void 0 !== pI ? pI : "general:error",
                  confirmText: "general:ok"
                })
              }
              EI(JI).then((iI => {
                iI && LI.current && uI() && XI(II, JI, void 0)
              }))
            }
          }))
        }), [II, iI, EI, gI, XI]);
      return {
        picks: (0, pI.useMemo)((() => {
          const JI = {},
            iI = (null === wI || void 0 === wI ? void 0 : wI.userContext) === II ? wI.bySection : {};
          for (const II of Object.keys(iI)) {
            const pI = iI[II];
            void 0 !== pI && (JI[II] = pI)
          }
          return JI
        }), [wI, II]),
        setPick: HI
      }
    }
  },
  39341: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      h: () => EI
    });
    var pI = iI(2679),
      rI = iI(2066);
    const mI = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(II, JI) {
        II !== this.userContext && this.sendHeld(), this.userContext = II;
        for (const [pI, rI] of JI) this.pending.set(pI, rI);
        if (null !== this.timer) return;
        const iI = this.lastSentAt + 1100 - Date.now();
        iI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), iI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(II) {
        const JI = Array.from(this.pending, (II => {
          let [JI, iI] = II;
          return {
            EI: JI,
            gI: iI
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const iI = this.heldWaiters;
        this.heldWaiters = [];
        const pI = rI.e.updateCosmetics(II, JI).then((() => !0), (II => (console.error("Failed to update cosmetics", II), !1))),
          mI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([mI, pI]).then((II => {
          let [JI, iI] = II;
          return this.sendsInFlight--, JI && iI
        })), this.inFlight.then((II => {
          for (const JI of iI) JI(II)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((II => {
          this.heldWaiters.push(II)
        }))
      }
    };

    function EI() {
      return mI.whenSaved()
    }

    function gI(II, JI) {
      for (const [iI, pI] of JI) II.setPlayerCosmetics(iI, pI);
      if (null === pI.gameBridge.latest("connectedGame").websocketUrl) mI.save(II, JI);
      else
        for (const [iI, rI] of JI) pI.gameBridge.send("updateMyCosmetic", {
          EI: iI,
          gI: rI
        })
    }
  },
  38698: (II, JI, iI) => {
    iI.d(JI, {
      b: () => HI,
      f: () => MI,
      j: () => DI,
      m: () => PI
    });
    var pI = iI(765),
      rI = iI(1630),
      mI = iI(1574),
      EI = iI(1488),
      gI = iI(2412);
    const wI = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function MI(II) {
      return wI[II]
    }

    function uI(II) {
      return (0, gI.c)(II) ? "outdated" : II instanceof pI.b ? 429 === II.httpCode ? "busy" : "server" : "offline"
    }

    function xI(II, JI, iI) {
      return (0, EI.postJsonWithMetricsCookiesAndJsonResponse)(`${mI.clientSideServerUrls.indexUrl}${JI}`, iI, {
        retries: 3
      }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", JI, II), {
        outcome: "failed",
        failure: uI(II)
      })))
    }

    function kI(II) {
      return "outcome" in II && "failed" === II.outcome
    }

    function eI(II) {
      return console.error("Error when trying to get with new name from DB", II), {
        outcome: "refused",
        message: II
      }
    }
    async function PI(II) {
      const JI = await xI(II, "/index/name/random", {});
      return kI(JI) ? JI : "err" in JI ? eI(JI.err) : (II.setPlayerName(JI.name), {
        outcome: "changed",
        name: JI.name
      })
    }
    async function DI(II, JI) {
      const iI = await xI(II, "/index/name/update", {
        name: JI
      });
      return kI(iI) ? iI : "err" in iI ? eI(iI.err) : iI.nameExists ? {
        outcome: "taken"
      } : (II.setPlayerName(JI), {
        outcome: "changed",
        name: JI
      })
    }

    function LI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const pI = 1 === JI ? 1 : 10 ** (JI - 1),
        mI = String(pI + Math.floor(iI() * (10 ** JI - pI)));
      return `${II.slice(0,rI.j-JI)}${mI}`
    }
    const XI = [1, 2, 3, 4];
    async function HI(II, JI) {
      const iI = await DI(II, JI);
      if ("taken" !== iI.outcome) return iI;
      for (const pI of XI) {
        const iI = LI(JI, pI),
          rI = await DI(II, iI);
        if ("taken" !== rI.outcome) return rI
      }
      return {
        outcome: "taken"
      }
    }
  },
  9758: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      h: () => rI,
      j: () => mI
    });
    const pI = 3,
      rI = ["gameAndTime", "gameOnly", "hidden"],
      mI = ["shown", "hidden"]
  },
  9720: () => {},
  9727: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);