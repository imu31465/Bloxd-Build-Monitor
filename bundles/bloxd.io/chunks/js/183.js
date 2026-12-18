export const id = 183;
export const ids = [183];
export const modules = {
  10018: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      f: () => le
    });
    var Me = Ne(4996),
      qe = Ne(4036),
      ye = Ne(5174),
      Ye = Ne(1411);

    function te(ee) {
      let {
        item: Pe
      } = ee;
      if ("giftVoucher" === Pe.kind) {
        const ee = (0, Me.c)(Pe.pack);
        return null === ee ? null : (0, Ye.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: ee,
          alt: "",
          draggable: !1
        })
      }
      const Ne = function(ee) {
        switch (ee.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: ee.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: ee.currency, amount: ee.amount
            };
          default:
            return null
        }
      }(Pe);
      return null === Ne ? null : (0, Ye.jsx)(ye.d, {
        reward: Ne
      })
    }

    function le(ee, Pe) {
      switch (ee.kind) {
        case "giftVoucher":
          return {
            title: (0, qe.j)(ee.pack), detail: Pe("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: Pe("metaInventory:xpBoostTitle", {
              multiplier: ee.multiplier
            }), detail: Pe("metaInventory:xpBoostDetail", {
              minutes: ee.minutes
            })
          };
        case "gameGold":
          return {
            title: Pe(`metaInventory:goldTitle_${ee.currency}`, {
              amount: ee.amount
            }), detail: Pe(`metaInventory:goldArrives_${ee.currency}`)
          }
      }
    }
  },
  10026: (ee, Pe, Ne) => {
    function Me(ee) {
      switch (ee.kind) {
        case "giftVoucher":
          return `voucher:${ee.pack}`;
        case "xpBoost":
          return `boost:${ee.multiplier}:${ee.minutes}`;
        case "gameGold":
          return `gold:${ee.currency}:${ee.amount}`
      }
    }

    function qe(ee) {
      const Pe = new Map;
      for (const qe of ee) {
        var Ne;
        const ee = Me(qe);
        Pe.set(ee, [...null !== (Ne = Pe.get(ee)) && void 0 !== Ne ? Ne : [], qe])
      }
      return [...Pe.entries()].map((ee => {
        let [Pe, Ne] = ee;
        return {
          key: Pe,
          items: [...Ne].sort(((ee, Pe) => {
            var Ne, Me;
            return (null !== (Ne = ee.expiresAt) && void 0 !== Ne ? Ne : 1 / 0) - (null !== (Me = Pe.expiresAt) && void 0 !== Me ? Me : 1 / 0) || ee.createdAt - Pe.createdAt
          }))
        }
      }))
    }
    Ne.d(Pe, {
      d: () => qe
    })
  },
  38733: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Le
    });
    var Me = Ne(64),
      qe = Ne(1609),
      ye = Ne(1535),
      Ye = Ne(99),
      te = Ne(38740),
      le = Ne(1458),
      se = Ne(1974),
      Qe = Ne(2327),
      xe = Ne(1874),
      Re = Ne(1411);

    function Le(ee) {
      var Pe;
      let {
        onRenamed: Ne,
        passEscape: Le = !1,
        autoFocus: me = !1
      } = ee;
      const {
        t: he
      } = (0, ye.D)(), {
        userContext: ue
      } = (0, le.d)(), [He, Xe] = (0, Me.useState)(null !== (Pe = ue.getPlayerName()) && void 0 !== Pe ? Pe : ""), [de, Ve] = (0, Me.useState)(null), [Fe, Se] = (0, Me.useState)(!1), Ze = (0, Me.useRef)(null), je = (0, Me.useRef)(Ne);
      je.current = Ne;
      const Ke = (0, Me.useRef)(!0);

      function ze(ee) {
        ee !== He && ((0, qe.m)(ee) ? (ee = (0, qe.o)(ee), Ve(he("homePage:nameCharacters"))) : Ve(null), Ze.current && (Ze.current.value = ee), Xe(ee))
      }
      return (0, Me.useEffect)((() => (Ke.current = !0, () => {
        Ke.current = !1
      })), []), (0, Me.useEffect)((() => {
        var ee;
        Xe(null !== (ee = ue.getPlayerName()) && void 0 !== ee ? ee : "")
      }), [ue]), (0, Me.useEffect)((() => {
        var ee;
        me && (null === (ee = Ze.current) || void 0 === ee || ee.focus())
      }), []), (0, Re.jsxs)(Re.Fragment, {
        children: [(0, Re.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, Re.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [Ye.featureFlags.canChangeName && (0, Re.jsx)(Qe.b, {
              className: "EnterName",
              placeholderText: he("homePage:enterName"),
              maxLength: qe.h,
              defaultValue: He,
              onValueChange: ee => {
                ze(ee)
              },
              forcedText: Fe || !Ye.featureFlags.canChangeName ? He : null,
              blurOnEnter: !0,
              passEscape: Le,
              domRef: Ze
            }), (0, Re.jsx)(se.e, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                ze((0, qe.e)())
              },
              children: (0, Re.jsx)(xe.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !Ye.featureFlags.canChangeName && (0, Re.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, qe.d)(He, !Ye.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, Re.jsx)(se.e, {
            className: "ChooseNameButton",
            disabled: Fe || He === ue.getPlayerName(),
            onClick: () => {
              He.length < qe.j ? Ve(he("homePage:changeNameMinLengthError", {
                length: qe.j
              })) : He.length > qe.h ? Ve(he("homePage:changeNameMaxLengthError", {
                length: qe.h
              })) : (Se(!0), Ve(null), (0, te.j)(ue, He).then((ee => {
                var Pe;
                "changed" === ee.outcome && (null === (Pe = je.current) || void 0 === Pe || Pe.call(je, ee.name));
                Ke.current && (Se(!1), "taken" === ee.outcome ? Ve(he("homePage:nameTaken")) : "refused" === ee.outcome ? Ve(ee.message) : "failed" === ee.outcome && Ve(he((0, te.g)(ee.failure))))
              })))
            },
            children: he("general:choose")
          })]
        }), de && (0, Re.jsx)("div", {
          className: "ChooseAccNameError",
          children: de
        })]
      })
    }
  },
  38726: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe,
      f: () => Qe
    });
    var Me = Ne(1535),
      qe = Ne(99),
      ye = Ne(7303),
      Ye = Ne(1458),
      te = Ne(1974),
      le = Ne(1874),
      se = Ne(1411);

    function Qe(ee) {
      return qe.featureFlags.useLogin && (null !== ee.loggedInInfo || ee.isLoggedIn())
    }

    function xe(ee) {
      let {
        className: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Me.D)(), {
        userContext: qe
      } = (0, Ye.d)();
      return Qe(qe) ? (0, se.jsxs)(te.R, {
        onClick: () => {
          (0, ye.f)(qe.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: qe.type
        },
        className: Pe,
        children: [(0, se.jsx)(le.b, {
          name: "right-from-bracket"
        }), Ne("auth:signOut")]
      }) : null
    }
  },
  41638: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => NN
    });
    var Me = Ne(64),
      qe = Ne(2034),
      ye = Ne(783),
      Ye = Ne(459),
      te = Ne(2162),
      le = Ne(1609),
      se = Ne(2066),
      Qe = Ne(2006),
      xe = Ne(5510);
    const Re = {
      retries: 2,
      minTimeout: 2e3
    };
    var Le = Ne(1449),
      me = Ne(2156),
      he = Ne(10010),
      ue = Ne(1458),
      He = Ne(2610),
      Xe = Ne(1535),
      de = Ne(437),
      Ve = Ne(4464),
      Fe = Ne(1982),
      Se = Ne(6617),
      Ze = Ne(2028),
      je = Ne(4875),
      Ke = Ne(4940),
      ze = Ne(9998),
      We = Ne(4045),
      ke = Ne(1373),
      De = Ne.n(ke),
      Je = Ne(1874),
      ve = Ne(1974),
      pe = Ne(1411);

    function Ae(ee) {
      let {
        status: Pe,
        shownName: Ne,
        onRetry: Me
      } = ee;
      const {
        t: qe
      } = (0, Xe.D)();
      return (0, pe.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, pe.jsx)(Je.b, {
          name: "face-dizzy"
        }), (0, pe.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === Pe ? qe("socialBar:playerNotFound", {
            playerName: Ne
          }) : qe("playerProfile:loadFailed")
        }), "failed" === Pe && (0, pe.jsx)(ve.e, {
          onClick: Me,
          children: qe("general:tryAgain")
        })]
      })
    }
    var ne = Ne(1623);

    function Ue(ee) {
      let {
        icon: Pe,
        label: Ne,
        value: Me,
        tone: qe
      } = ee;
      return (0, pe.jsxs)(ne.e, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${qe}`,
        children: [(0, pe.jsx)(Je.b, {
          name: Pe,
          className: "PlayerProfileStatIcon"
        }), (0, pe.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, pe.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Ne
          }), (0, pe.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Me
          })]
        })]
      })
    }
    var we = Ne(5113);

    function Ee(ee) {
      var Pe;
      let {
        profile: Ne
      } = ee;
      const {
        t: Me,
        selectedLanguage: qe
      } = (0, Xe.D)();
      let ye = Me("homePage:profileUnknown");
      if (Ne.lastOnline) {
        const ee = (0, Xe.s)(qe.code, "homePage:profileTimeAgo");
        ye = Me("homePage:profileTimeAgo", {
          time: (0, Ye.db)(ee, Ne.lastOnline, Date.now())
        })
      }
      let te = Me("homePage:profileUnknown");
      Ne.accountCreatedAt && (te = new Date(Ne.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const le = null !== (Pe = Ne.matchesPlayed) && void 0 !== Pe ? Pe : 0;
      return (0, pe.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Ne.timePlayedHidden && (0, pe.jsx)(Ue, {
          tone: "indigo",
          icon: "hourglass",
          label: Me("homePage:profileTimePlayed"),
          value: (0, we.d)(Ne.totalPlayMinutes)
        }), (0, pe.jsx)(Ue, {
          tone: "teal",
          icon: "wifi",
          label: Me("homePage:profileLastOnline"),
          value: ye
        }), (0, pe.jsx)(Ue, {
          tone: "pink",
          icon: "calendar",
          label: Me("homePage:profileJoined"),
          value: te
        }), le > 0 && (0, pe.jsx)(Ue, {
          tone: "orange",
          icon: "swords",
          label: Me("homePage:profileMatchesPlayed"),
          value: le.toLocaleString()
        })]
      })
    }
    var Te = Ne(6541);

    function oe(ee) {
      let {
        releasedGames: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Xe.D)();
      return (0, pe.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, pe.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Ne("homePage:profileReleasedGames")
        }), 0 === Pe.length && (0, pe.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: Ne("homePage:profileNoReleasedGames")
        }), Pe.length > 0 && (0, pe.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: Pe.map((ee => (0, pe.jsx)(Te.h, {
            source: {
              type: "preview",
              preview: ee
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, ee.schematicId)))
        })]
      })
    }
    var ge = Ne(38744),
      Ge = Ne(6959);
    var re = Ne(5255),
      Be = Ne(1847),
      Ce = Ne(7052),
      fe = Ne(7058),
      Ie = Ne(7045);

    function ie(ee, Pe, Ne) {
      const Me = [];
      for (let qe = Ne - (0, Ge.s)(Ne); qe + Ge.e > Pe; qe -= Ge.e) {
        const ye = [];
        for (let Me = qe; Me < qe + Ge.e; Me++) ye.push(Me < Pe || Me > Ne ? null : {
          day: Me,
          played: ee.has(Me)
        });
        Me.push({
          start: qe,
          days: ye
        })
      }
      return Me
    }
    const Oe = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function ce(ee) {
      return ee instanceof HTMLElement && void 0 !== ee.dataset.day ? {
        element: ee,
        day: Number(ee.dataset.day)
      } : null
    }
    const ae = (0, Me.memo)((function(ee) {
        var Pe, Ne, qe, ye;
        let {
          playDays: te,
          hidden: le,
          extraPlayedDay: se,
          visibility: Qe,
          onVisibilityChange: xe,
          userContext: Re,
          ownStreak: Le,
          streakSaveWaitMs: me,
          lastInGameDays: he,
          onStreakSaved: ue
        } = ee;
        const {
          t: He,
          selectedLanguage: de
        } = (0, Xe.D)(), [Ve, Fe] = (0, Me.useState)("last12Months"), [Se, Ze] = (0, Me.useState)(null), [je, Ke] = (0, Me.useState)(null), {
          played: ze,
          lastDay: We
        } = (0, Me.useMemo)((() => {
          const ee = new Set((0, Ge.q)(te));
          return null !== se && ee.add(se), {
            played: ee,
            lastDay: Math.max((0, Ge.m)(), ...ee)
          }
        }), [te, se]), ke = (0, Me.useMemo)((() => new Set(null === Le || void 0 === Le ? void 0 : Le.savedPlayDays)), [null === Le || void 0 === Le ? void 0 : Le.savedPlayDays]), Je = (0, Me.useMemo)((() => new Set(null === Le || void 0 === Le ? void 0 : Le.frozenPlayDays)), [null === Le || void 0 === Le ? void 0 : Le.frozenPlayDays]), ve = null !== (Pe = null === Le || void 0 === Le ? void 0 : Le.streakSavePrice) && void 0 !== Pe ? Pe : null, Ae = null !== (Ne = null === Le || void 0 === Le ? void 0 : Le.streakFreezePrice) && void 0 !== Ne ? Ne : null, Ue = null !== ve, we = (0, Me.useMemo)((() => {
          if (!Ue) return null;
          const ee = function(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let Me = Pe - 1; Me >= Pe - Ne; Me--)
              if (!ee.has(Me)) return ee.has(Me - 1) ? Me : null;
            return null
          }(new Set((0, Ge.q)(te)), We);
          return null !== ee && null !== he && ee >= he.first && ee <= he.last ? null : ee
        }), [Ue, te, We, he]), Ee = null !== we || null !== Ae, [Te, oe] = (0, Me.useState)(0), ge = (0, Me.useMemo)((() => {
          var ee;
          const Pe = null === he ? null : null !== (ee = he.endedAt) && void 0 !== ee ? ee : Date.now(),
            Ne = Math.max(Date.now() + me, null === Pe ? 0 : Pe + 3e5);
          return Ne > Date.now() ? Ne : null
        }), [me, he, te, Te]);
        (0, Me.useEffect)((() => {
          if (null === ge || !Ee) return;
          const ee = setTimeout((() => {
            ue().finally((() => {
              oe((ee => ee + 1))
            }))
          }), ge - Date.now());
          return () => {
            clearTimeout(ee)
          }
        }), [ge, Ee, ue]);
        const ae = (0, Me.useCallback)(((ee, Pe) => {
            Ke(null === ee ? null : {
              refusal: ee,
              day: Pe
            })
          }), []),
          [be, eP] = (0, Me.useState)(null),
          PP = null === je || null === we || je.day !== we && "dayChanged" !== je.refusal || "inGame" === je.refusal && null === ge ? null : je.refusal,
          NP = (0, Ge.t)(We),
          {
            weeks: MP,
            daysPlayed: qP,
            streak: yP
          } = (0, Me.useMemo)((() => {
            const {
              first: ee,
              last: Pe
            } = (0, Ge.k)(Ve, We);
            let Ne = 0;
            for (const Me of ze) Me >= ee && Me <= Pe && !Je.has(Me) && Ne++;
            return {
              weeks: ie(ze, ee, Pe),
              daysPlayed: Ne,
              streak: (0, Ge.j)(ze, We)
            }
          }), [ze, We, Ve, Je]),
          YP = (0, Me.useMemo)((() => {
            const ee = [{
              value: "last12Months",
              label: He("homePage:profileDaysPlayedLast12Months")
            }];
            for (let Pe = NP; Pe >= Ge.f; Pe--) ee.push({
              value: String(Pe),
              label: String(Pe)
            });
            return ee
          }), [NP, He]),
          tP = (0, Me.useMemo)((() => new Intl.DateTimeFormat(de.code, {
            month: "short",
            timeZone: "UTC"
          })), [de.code]),
          lP = (0, Me.useMemo)((() => Ge.w.map((ee => ({
            value: ee,
            label: He(Oe[ee])
          })))), [He]),
          sP = (0, Me.useCallback)((ee => {
            if ("mouse" !== ee.pointerType) return;
            const Pe = ce(ee.target),
              Ne = ee.target === ee.currentTarget || ee.target instanceof HTMLElement && ee.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === Pe && Ne || Ze(Pe)
          }), []),
          QP = (0, Me.useCallback)((ee => {
            "mouse" === ee.pointerType && Ze(null)
          }), []),
          xP = (0, Me.useCallback)((ee => {
            Ze(ce(ee.target))
          }), []),
          RP = (0, Me.useCallback)((() => {
            Ze(null)
          }), []);
        return (0, pe.jsxs)(ne.e, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [le && (0, pe.jsxs)(pe.Fragment, {
            children: [(0, pe.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: He("homePage:profileDaysPlayed")
            }), (0, pe.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: He("homePage:profileDaysPlayedHidden")
            })]
          }), !le && (0, pe.jsxs)(pe.Fragment, {
            children: [(0, pe.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, pe.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === qP ? He("homePage:profileDaysPlayedCountOne") : He("homePage:profileDaysPlayedCount", {
                  count: qP.toLocaleString(de.code)
                })
              }), yP > 0 && (0, pe.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: He("homePage:profileDaysPlayedStreak", {
                  count: yP.toLocaleString(de.code)
                })
              }), (null !== ve || null !== Ae) && (0, pe.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== we && null !== ve && (0, pe.jsx)(fe.c, {
                  day: we,
                  today: We,
                  played: ze,
                  price: ve,
                  disabled: null !== ge,
                  userContext: Re,
                  onSaved: ue,
                  onError: ae
                }), null !== Ae && (0, pe.jsx)(Ie.d, {
                  held: null !== (qe = null === Le || void 0 === Le ? void 0 : Le.streakFreezes) && void 0 !== qe ? qe : 0,
                  price: Ae,
                  disabled: null !== ge,
                  userContext: Re,
                  onBought: ue,
                  onError: eP
                })]
              }), (0, pe.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, pe.jsx)(re.d, {
                  options: YP,
                  value: null !== (ye = YP.find((ee => ee.value === String(Ve)))) && void 0 !== ye ? ye : YP[0],
                  onChange: ee => {
                    Ze(null), Fe("last12Months" === ee.value ? "last12Months" : Number(ee.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Qe && (0, pe.jsx)(re.d, {
                  options: lP,
                  value: Qe,
                  label: He("homePage:profileVisibility"),
                  onChange: ee => {
                    ee.value !== Qe && xe(ee.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, pe.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: sP,
              onPointerLeave: QP,
              onClick: xP,
              children: MP.map((ee => {
                let {
                  start: Pe,
                  days: Ne
                } = ee;
                const Me = function(ee) {
                  for (const Pe of ee)
                    if (null !== Pe && 1 === new Date(Pe.day * Ye.i).getUTCDate()) return Pe.day;
                  return null
                }(Ne);
                return (0, pe.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, pe.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === Me ? null : tP.format(Me * Ye.i)
                  }), Ne.map(((ee, Pe) => (0, pe.jsx)("div", {
                    className: De()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === ee || void 0 === ee ? void 0 : ee.played,
                      PlayerProfilePlayGraphSaved: null !== ee && ke.has(ee.day),
                      PlayerProfilePlayGraphFrozen: null !== ee && Je.has(ee.day),
                      PlayerProfilePlayGraphOutside: null === ee,
                      PlayerProfilePlayGraphShown: null !== ee && ee.day === (null === Se || void 0 === Se ? void 0 : Se.day)
                    }),
                    "data-day": null === ee ? void 0 : ee.day
                  }, Pe)))]
                }, Pe)
              }))
            }), null !== Se && (0, pe.jsx)(Be.j, {
              reference: Se.element,
              placement: "top",
              className: "",
              onPressOutside: RP,
              children: Je.has(Se.day) ? He("streakSave:frozenDay", {
                day: (0, Ce.d)(de.code, Se.day)
              }) : ke.has(Se.day) ? He("streakSave:savedDay", {
                day: (0, Ce.d)(de.code, Se.day)
              }) : (0, Ce.d)(de.code, Se.day)
            }), null !== PP && (0, pe.jsx)(fe.e, {
              refusal: PP
            }), null === PP && null !== be && (0, pe.jsx)(fe.e, {
              refusal: be
            }), null === PP && null === be && Ee && null !== ge && (0, pe.jsx)(fe.i, {})]
          })]
        })
      })),
      be = {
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
      eP = (Object.keys(be), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function PP(ee) {
      if ("string" !== typeof ee) return null;
      const Pe = ee.indexOf(":"),
        Ne = ee.slice(0, Pe),
        Me = ee.slice(Pe + 1);
      return Pe <= 0 || ! function(ee) {
        return "string" === typeof ee && Object.prototype.hasOwnProperty.call(be, ee)
      }(Ne) || ! function(ee) {
        return "string" === typeof ee && eP.test(ee)
      }(Me) ? null : {
        family: Ne,
        month: Me
      }
    }

    function NP(ee) {
      return null !== PP(ee)
    }

    function MP(ee) {
      return be[PP(ee).family]
    }

    function qP(ee) {
      const [Pe, Ne] = ee.split("-").map(Number);
      return Date.UTC(Pe, Ne - 1, 1)
    }
    var yP = Ne(1834),
      YP = Ne(4976);
    const tP = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function lP() {
      const {
        t: ee,
        selectedLanguage: Pe
      } = (0, Xe.D)(), Ne = (0, Me.useMemo)((() => new Intl.DateTimeFormat(Pe.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [Pe.code]);
      return Pe => {
        const {
          month: Me
        } = PP(Pe);
        return ee(MP(Pe).nameKey, {
          month: Ne.format(qP(Me))
        })
      }
    }

    function sP(ee) {
      var Pe;
      let {
        profileTags: Ne
      } = ee;
      const {
        t: Me
      } = (0, Xe.D)(), qe = lP(), ye = null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.tags.filter(NP)) && void 0 !== Pe ? Pe : [];
      return Ne && 0 !== ye.length ? (0, pe.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, pe.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: Me("homePage:profileTagsTitle")
        }), (0, pe.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: ye.map((ee => {
            const Pe = qe(ee);
            return (0, pe.jsx)("button", {
              type: "button",
              className: De()("PlayerProfileTag", tP[MP(ee).rarity]),
              onClick: () => {
                var Pe;
                yP.NotificationProvider.showCustomPopup({
                  body: (0, pe.jsx)(xP, {
                    tag: ee,
                    holders: Ne.holders[ee],
                    detail: null === (Pe = Ne.details) || void 0 === Pe ? void 0 : Pe[ee]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: Pe
            }, ee)
          }))
        })]
      }) : null
    }
    const QP = {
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

    function xP(ee) {
      let {
        tag: Pe,
        holders: Ne,
        detail: Me
      } = ee;
      const {
        t: qe
      } = (0, Xe.D)(), ye = lP(), {
        rarity: Ye,
        descriptionKey: te
      } = MP(Pe), le = function(ee) {
        const {
          t: Pe
        } = (0, Xe.D)();
        if (!ee) return null;
        const Ne = [];
        void 0 !== ee.place && Ne.push(Pe("homePage:profileTagDetailPlace", {
          place: ee.place
        }));
        const Me = void 0 !== ee.team ? QP[ee.team] : void 0;
        return Me && (Ne.push(Pe(Me.team)), void 0 !== ee.teamWon && Ne.push(Pe(ee.teamWon ? Me.won : Me.lost))), Ne.length > 0 ? Ne.join(" \xb7 ") : null
      }(Me);
      let se = null;
      return 1 === Ne ? se = qe("homePage:profileTagOnlyHolder") : void 0 !== Ne && (se = qe("homePage:profileTagHolders", {
        count: Ne
      })), (0, pe.jsxs)("div", {
        className: De()("PlayerProfileTagDetail", tP[Ye]),
        children: [(0, pe.jsx)(YP.c, {
          tier: Ye,
          className: "PlayerProfileTagDetailRarity"
        }), (0, pe.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: ye(Pe)
        }), (0, pe.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: qe(te)
        }), null !== le && (0, pe.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: le
        }), null !== se && (0, pe.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: se
        })]
      })
    }
    var RP = Ne(10120);
    const LP = ["playDays", "timePlayed", "matchesPlayed"],
      mP = Ge.w;
    var hP = Ne(6700),
      uP = Ne(5060),
      HP = Ne(1658);
    const XP = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed"
      },
      dP = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      VP = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function FP(ee) {
      let {
        labelKey: Pe,
        values: Ne,
        valueLabelKeys: Me,
        value: qe,
        onChange: ye,
        className: Ye
      } = ee;
      const {
        t: te
      } = (0, Xe.D)();
      return (0, pe.jsxs)("div", {
        className: void 0 === Ye ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${Ye}`,
        children: [(0, pe.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: te(Pe)
        }), (0, pe.jsx)(uP.d, {
          options: Ne.map((ee => ({
            value: ee,
            label: te(Me[ee])
          }))),
          value: qe,
          onChange: ye,
          ariaLabel: te(Pe)
        })]
      })
    }

    function SP(ee) {
      let {
        privacy: Pe,
        setPrivacy: Ne
      } = ee;
      const {
        t: Me
      } = (0, Xe.D)();
      return (0, pe.jsxs)(pe.Fragment, {
        children: [(0, pe.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, pe.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: Me("friendsFeed:privacyTitle")
          }), (0, pe.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: Me("friendsFeed:privacySubtitle")
          })]
        }), (0, pe.jsx)(FP, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: RP.h,
          valueLabelKeys: dP,
          value: Pe.ffPlays,
          onChange: ee => {
            Ne("ffPlays", ee)
          }
        }), (0, pe.jsx)(FP, {
          labelKey: "friendsFeed:privacyStreaks",
          values: RP.l,
          valueLabelKeys: VP,
          value: Pe.ffStreaks,
          onChange: ee => {
            Ne("ffStreaks", ee)
          }
        })]
      })
    }

    function ZP(ee) {
      var Pe;
      let {
        privacy: Ne,
        setVisibility: Me,
        setFeedPrivacy: qe
      } = ee;
      const {
        t: ye
      } = (0, Xe.D)(), Ye = (0, hP.h)(Ne), te = null === Ye || void 0 === Ye ? void 0 : Ye.profile, le = null !== (Pe = null === Ye || void 0 === Ye ? void 0 : Ye.feed) && void 0 !== Pe ? Pe : null;
      return (0, pe.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, pe.jsx)(HP.b, {
          children: ye("homePage:profilePrivacy")
        }), (0, pe.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [LP.map((ee => {
            var Pe;
            return (0, pe.jsx)(FP, {
              labelKey: XP[ee],
              values: mP,
              valueLabelKeys: Oe,
              value: null !== (Pe = null === te || void 0 === te ? void 0 : te[ee]) && void 0 !== Pe ? Pe : null,
              onChange: Pe => {
                Me(ee, Pe)
              }
            }, ee)
          })), le && (0, pe.jsx)(SP, {
            privacy: le,
            setPrivacy: qe
          })]
        })]
      })
    }

    function jP(ee) {
      let {
        privacy: Pe,
        setVisibility: Ne,
        feedPrivacy: qe,
        setFeedPrivacy: ye
      } = ee;
      const {
        t: Ye
      } = (0, Xe.D)(), te = (0, Me.useMemo)((() => new hP.e), []);
      (0, Me.useEffect)((() => {
        te.set({
          profile: Pe,
          feed: qe
        })
      }), [te, Pe, qe]);
      const le = (0, Me.useRef)(Ne);
      le.current = Ne;
      const se = (0, Me.useRef)(ye);
      se.current = ye;
      const Qe = (0, Me.useRef)(null);
      return (0, Me.useEffect)((() => () => {
        var ee;
        null === (ee = Qe.current) || void 0 === ee || ee.tearDownNotification()
      }), []), (0, pe.jsxs)(ne.e, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var ee;
          null === (ee = Qe.current) || void 0 === ee || ee.tearDownNotification(), Qe.current = yP.NotificationProvider.showCustomPopup({
            body: (0, pe.jsx)(ZP, {
              privacy: te,
              setVisibility: (ee, Pe) => {
                le.current(ee, Pe)
              },
              setFeedPrivacy: (ee, Pe) => {
                se.current(ee, Pe)
              }
            })
          })
        },
        children: [(0, pe.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, pe.jsx)(Je.b, {
            name: "lock"
          })
        }), (0, pe.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, pe.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: Ye("homePage:profilePrivacy")
          }), (0, pe.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: Ye("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, pe.jsx)(Je.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    Ne(9994);
    var KP = Ne(6709),
      zP = Ne(10018),
      WP = Ne(10026),
      kP = Ne(7617),
      DP = Ne(5334);
    const JP = 6;

    function vP() {
      const {
        t: ee
      } = (0, Xe.D)(), {
        userContext: Pe
      } = (0, ue.d)(), Ne = (0, DP.A)(Pe);
      if (null === Ne || 0 === Ne.items.length) return null;
      const Me = (0, WP.d)(Ne.items),
        qe = function(ee) {
          return ee.items.filter((ee => ee.isNew)).length
        }(Ne) > 0;
      return (0, pe.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, pe.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, pe.jsx)(KP.c, {}), ee("metaInventory:title")]
        }), (0, pe.jsxs)(Ze.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: kP.c,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, pe.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: Me.slice(0, JP).map((ee => (0, pe.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, pe.jsx)(zP.d, {
                item: ee.items[0]
              }), ee.items.length > 1 && (0, pe.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", ee.items.length]
              })]
            }, ee.key)))
          }), (0, pe.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [qe && (0, pe.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: ee("metaInventory:new")
            }), ee("metaInventory:seeAll"), (0, pe.jsx)(Je.b, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }
    var pP = Ne(10131);

    function AP(ee, Pe, Ne) {
      return Qe.c.setProfileVisibility(ee, Pe, Ne)
    }
    var nP = Ne(10129),
      UP = Ne(6952),
      wP = Ne(2699),
      EP = Ne(6631),
      TP = Ne(99),
      oP = Ne(7061),
      gP = Ne(38733);

    function GP(ee) {
      let {
        profile: Pe,
        isEditing: Ne,
        onEdit: Me,
        onClose: qe,
        onRenamed: ye
      } = ee;
      const {
        t: Ye
      } = (0, Xe.D)();
      return Ne ? (0, pe.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, pe.jsx)(gP.b, {
          onRenamed: ye,
          passEscape: !0,
          autoFocus: !0
        }), (0, pe.jsx)(ve.Z, {
          className: "PlayerProfileNameEditorCancel",
          onClick: qe,
          children: Ye("general:cancel")
        })]
      }) : (0, pe.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: Ye("playerProfile:changeName"),
        onClick: Me,
        children: [(0, pe.jsx)(He.b, {
          text: (0, de.l)(Pe.player.ranks, Pe.player.name, Pe.player.nameColour)
        }), (0, pe.jsx)(Je.b, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      })
    }
    var rP = Ne(1381),
      BP = Ne(4123),
      CP = Ne(39067);

    function fP(ee) {
      let {
        previewRef: Pe,
        onClosed: Ne
      } = ee;
      const {
        t: qe
      } = (0, Xe.D)(), {
        userContext: ye
      } = (0, ue.d)(), Ye = (0, rP.k)(), te = (0, Me.useRef)(!1);
      return (0, Me.useEffect)((() => {
        var ee;
        !Ye && te.current && (te.current = !1, null !== (ee = Pe.current) && void 0 !== ee && ee.isReady() && Pe.current.setAllCosmetics(ye.getPlayerCosmetics()), (0, CP.f)().then((ee => {
          ee && Ne()
        })))
      }), [Ye]), (0, pe.jsxs)(ve.e, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          te.current = !0, (0, BP.c)("profile")
        },
        children: [(0, pe.jsx)(Je.b, {
          name: "shirt"
        }), qe("general:customize")]
      })
    }
    var IP = Ne(2855),
      iP = Ne(3002),
      OP = Ne(38726);

    function cP(ee) {
      let {
        mode: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Xe.D)(), [qe, ye] = (0, Me.useState)(!1);
      return "prominent" === Pe ? (0, pe.jsxs)(ne.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, pe.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, pe.jsx)(Je.b, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), Ne("socialBar:logInToSaveProgress")]
        }), (0, pe.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: Ne("savePrompt:popupBodyNoMinutes")
        }), (0, pe.jsx)(iP.b, {
          showProgressUpdateMessage: !0
        }), (0, pe.jsx)(OP.c, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, pe.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, pe.jsxs)(ne.e, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": qe,
          onClick: () => {
            ye(!qe)
          },
          children: [(0, pe.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, pe.jsx)(Je.b, {
              name: "user"
            })
          }), (0, pe.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, pe.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: Ne("homePage:account")
            }), (0, pe.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: Ne("quietSignOutOnly" === Pe ? "auth:signOut" : TP.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, pe.jsx)(Je.b, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), qe && (0, pe.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== Pe && (0, pe.jsx)(iP.b, {
            showProgressUpdateMessage: !0
          }), (0, pe.jsx)(OP.c, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var aP = Ne(80);
    const bP = [ze],
      eN = (0, Ve.c)() ? (0, Me.lazy)((() => Promise.all([Ne.e(275), Ne.e(320), Ne.e(273), Ne.e(324), Ne.e(360), Ne.e(206)]).then((() => Ne(54997))))) : null,
      PN = (0, Me.lazy)(nP.b);

    function NN() {
      var ee, Pe, Ne, Ve, ze;
      const {
        t: ke
      } = (0, Xe.D)(), Je = (0, Le.q)(), {
        playerName: ve,
        playerUrlName: ne
      } = (0, qe.C)(), Ue = (0, qe.s)(), we = (0, ye.i)(Ue.pathname), Te = we && ("urlId" in we ? `urlId:${we.urlId}` : `name:${we.lowerCaseName}`), Ge = (0, Me.useRef)(Te);
      Ge.current = Te;
      const {
        userContext: re,
        isUserContextUpdating: Be
      } = (0, ue.d)(), Ce = (0, Me.useRef)(null), fe = (0, Me.useRef)(null), ie = (0, Me.useRef)(null), Oe = (0, Me.useRef)(!1), ce = (0, Me.useRef)(null), be = (0, Me.useRef)((0, Ye.ac)(bP)), [eP, PP] = (0, Me.useState)((() => {
        const ee = we && Ke.e.peek(re, we);
        return ee ? {
          status: "loaded",
          profile: ee,
          playerKey: Te
        } : {
          status: "loading"
        }
      })), [NP, MP] = (0, Me.useState)(0);
      (0, Me.useEffect)(je.k, []), (0, he.e)();
      const qP = () => {
        (0, Ze.navigateBackOr)(Ze.navigateToHomePage)
      };
      (0, Me.useEffect)((() => {
        var ee;
        if (Be) return;
        if (!we) return void PP({
          status: "notFound",
          playerKey: Te
        });
        const Pe = "urlId" in we && (null === (ee = fe.current) || void 0 === ee ? void 0 : ee.urlId) === we.urlId && ie.current === re;
        if (Pe && Oe.current) return;
        const Ne = Pe ? null : Ke.e.peek(re, we);
        let Me = !1;
        const qe = ee => "loaded" === ee.status && (ee.playerKey === Te || "urlId" in we && ee.profile.urlId === we.urlId);
        return Ne ? (ie.current = re, Oe.current = !1, PP({
          status: "loaded",
          profile: Ne,
          playerKey: Te
        }), Ke.e.invalidate(we)) : PP((ee => qe(ee) ? ee : {
          status: "loading"
        })), async function(ee, Pe) {
          if ("lowerCaseName" in Pe && Pe.lowerCaseName.length > le.h) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Qe.c.getPlayerProfile(ee, Pe, Re)
            }
          } catch (Ne) {
            return (0, xe.d)(Ne) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", Ne), {
              status: "failed"
            })
          }
        }(re, we).then((ee => {
          Me || ("loaded" === ee.status && (ie.current = re, Oe.current = !0), PP((Pe => "failed" === ee.status && qe(Pe) ? Pe : {
            ...ee,
            playerKey: Te
          })))
        })), () => {
          Me = !0
        }
      }), [Be, Te, re, NP]);
      const yP = "loading" === eP.status || eP.playerKey === Te || "loaded" === eP.status && !!we && "urlId" in we && eP.profile.urlId === we.urlId ? eP : {
          status: "loading"
        },
        YP = "loaded" === yP.status ? yP.profile : null,
        tP = "loading" === yP.status ? null : function(ee) {
          if ("loaded" === ee.status) {
            const {
              profile: Pe
            } = ee;
            return (0, se.W)({
              urlId: Pe.urlId,
              name: Pe.player.name,
              ranks: Pe.player.ranks,
              socialLinks: Pe.socialLinks
            })
          }
          return "notFound" === ee.status ? (0, se.hb)() : null
        }(yP),
        lP = null !== YP && void 0 !== YP && YP.urlId ? (0, ye.j)({
          urlId: YP.urlId,
          name: YP.player.name
        }) : null;
      (0, me.h)(lP);
      const QP = null !== YP && void 0 !== YP && YP.player.cosmetics.profileEffect ? We.e[YP.player.cosmetics.profileEffect] : void 0,
        xP = null !== YP && !Be && re.getPlayerName().toLowerCase() === YP.player.name.toLowerCase(),
        RP = (0, wP.c)(null === YP || void 0 === YP ? void 0 : YP.player.name),
        LP = xP && re.playerHasRank("youtuber");
      fe.current = YP;
      const mP = (0, Me.useCallback)((() => {
          if (!we) return Promise.resolve(!1);
          Ke.e.invalidate(we);
          const ee = Ke.e.get(re, we).then((Pe => {
            const Ne = ce.current;
            return Ne && Ne !== ee ? Ne : Ge.current === Te && (Oe.current = !0, PP({
              status: "loaded",
              profile: Pe,
              playerKey: Te
            }), !0)
          })).catch((Pe => {
            console.error("Failed to refresh user profile", Pe);
            const Ne = ce.current;
            return !(!Ne || Ne === ee) && Ne
          }));
          return ce.current = ee, ee
        }), [Te, re]),
        hP = (0, Me.useMemo)((() => function(ee) {
          return null !== ee && void 0 !== ee && ee.privacy ? ee.privacy : void 0 === (null === ee || void 0 === ee ? void 0 : ee.playDaysVisibility) ? null : {
            playDays: ee.playDaysVisibility
          }
        }(YP)), [YP]),
        uP = (0, nP.j)(re, xP ? nP.f : RP && null !== (ee = null === YP || void 0 === YP ? void 0 : YP.urlId) && void 0 !== ee ? ee : null),
        HP = uP.refetch,
        XP = (0, Me.useCallback)((ee => ("playDays" !== ee && "timePlayed" !== ee || HP(), mP())), [mP, HP]),
        {
          privacy: dP,
          setVisibility: VP
        } = function(ee, Pe, Ne, qe) {
          const {
            picks: ye,
            setPick: Ye
          } = (0, pP.e)(ee, Pe, AP, qe, "Failed to set profile visibility");
          return {
            privacy: (0, Me.useMemo)((() => null === Ne ? null : {
              ...Ne,
              ...ye
            }), [Ne, ye]),
            setVisibility: Ye
          }
        }(re, null !== (Pe = null === YP || void 0 === YP ? void 0 : YP.player.name) && void 0 !== Pe ? Pe : null, hP, XP),
        FP = (0, Me.useCallback)((ee => {
          VP("playDays", ee)
        }), [VP]),
        SP = function(ee) {
          const {
            userContext: Pe,
            isUserContextUpdating: Ne
          } = (0, ue.d)(), Me = (0, IP.i)({
            enabled: ee && !Ne
          });
          return ee && null !== Me ? Pe.isLoggedIn() ? Me.length > 0 ? "quiet" : TP.featureFlags.useLogin ? "quietSignOutOnly" : null : Me.length > 0 ? "prominent" : null : null
        }(xP),
        {
          isEditingName: ZP,
          startEditingName: KP,
          stopEditingName: zP,
          onOwnNameChanged: WP
        } = function(ee, Pe, Ne, qe) {
          const Ye = (0, Ze.useNavigatePreserveSearch)(),
            [te, le] = (0, Me.useState)(!1),
            se = (0, Me.useRef)(null);
          return (0, Me.useEffect)((() => {
            le(!1)
          }), [ee]), {
            isEditingName: te,
            startEditingName: (0, Me.useCallback)((ee => {
              se.current = ee, le(!0)
            }), []),
            stopEditingName: (0, Me.useCallback)((() => {
              le(!1)
            }), []),
            onOwnNameChanged: (0, Me.useCallback)((ee => {
              var Me;
              const te = se.current;
              se.current = null;
              const Qe = null !== te && (null === (Me = Pe.current) || void 0 === Me ? void 0 : Me.player.name) === te.player.name && Pe.current.urlId === te.urlId;
              (0, aP.unstable_batchedUpdates)((() => {
                le(!1), Qe && te.urlId && Ne((Pe => "loaded" !== Pe.status || Pe.profile.urlId !== te.urlId ? Pe : {
                  ...Pe,
                  profile: {
                    ...Pe.profile,
                    player: {
                      ...Pe.profile.player,
                      name: ee
                    }
                  }
                }))
              })), Qe && (te.urlId ? qe() : Ye((0, ye.j)({
                name: ee
              }), {
                replace: !0
              }))
            }), [qe, Pe, Ne])
          }
        }(Te, fe, PP, mP);
      ! function(ee, Pe, Ne, qe, Ye) {
        const te = (0, Ze.useNavigatePreserveSearch)(),
          le = (0, Me.useRef)(null);
        (0, Me.useEffect)((() => {
          if (Ye || !ee) return;
          if (Pe) return void(le.current = {
            playerKey: Ne,
            userContext: qe
          });
          const Me = le.current;
          if (le.current = null, (null === Me || void 0 === Me ? void 0 : Me.playerKey) !== Ne || Me.userContext === qe) return;
          const se = qe.getPlayerName();
          se ? te((0, ye.j)({
            name: se
          }), {
            replace: !0
          }) : (0, Ze.navigateToHomePage)()
        }), [Ye, ee, Pe, Ne, qe])
      }(YP, xP, Te, re, Be), (0, oP.c)((() => {
        ZP ? zP() : qP()
      })), (0, Ie.k)(xP ? YP : null, re, mP);
      const kP = function(ee, Pe, Ne) {
        const qe = (0, Me.useCallback)((() => {
          var ee;
          const Me = Pe.current;
          return !(!Me || null === (ee = Ne.current) || void 0 === ee || !ee.isReady()) && (Ne.current.setAllCosmetics(Me.player.cosmetics), !0)
        }), [Pe, Ne]);
        return (0, Me.useEffect)((() => {
          if (!ee) return;
          let Pe, Ne = !1;
          const Me = () => {
            Ne || qe() || (Pe = setTimeout(Me, 100))
          };
          return Me(), () => {
            Ne = !0, clearTimeout(Pe)
          }
        }), [ee, qe]), qe
      }(YP, fe, Ce);
      return (0, pe.jsxs)("div", {
        className: De()("PlayerProfile", {
          PlayerProfilePortrait: Je
        }),
        children: [tP && (0, pe.jsx)(te.b, {
          meta: tP
        }), (0, pe.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [QP && (0, pe.jsx)(QP, {}), !QP && (0, pe.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${be.current})`
            }
          })]
        }), (0, pe.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, pe.jsx)(Se.b, {
            onClick: qP,
            children: ke("general:back")
          }), YP && !Be && !xP && TP.featureFlags.useSocialFeatures && (0, pe.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, pe.jsx)(EP.d, {
              playerName: YP.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === yP.status && (0, pe.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, pe.jsx)(Fe.b, {})
        }), ("notFound" === yP.status || "failed" === yP.status) && (0, pe.jsx)(Ae, {
          status: yP.status,
          shownName: null !== ne && void 0 !== ne ? ne : ve,
          onRetry: () => {
            MP((ee => ee + 1))
          }
        }), YP && (0, pe.jsxs)("div", {
          className: De()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== eN
          }),
          children: [(0, pe.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [xP && (0, pe.jsx)(GP, {
              profile: YP,
              isEditing: ZP,
              onEdit: () => {
                KP(YP)
              },
              onClose: zP,
              onRenamed: WP
            }), !xP && (0, pe.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, pe.jsx)(He.b, {
                text: (0, de.l)(YP.player.ranks, YP.player.name, YP.player.nameColour),
                friendBadgeFor: RP ? YP.player.name : void 0
              })
            }), (0, pe.jsx)("div", {
              className: De()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (Ne = YP.player.cosmetics.back) && void 0 !== Ne ? Ne : "back_none")
              }),
              children: (0, pe.jsx)(je.d, {
                ref: Ce,
                loadingOutfit: YP.player.cosmetics,
                onReady: () => {
                  kP()
                }
              })
            }), xP && (0, pe.jsx)(fP, {
              previewRef: Ce,
              onClosed: () => {
                mP()
              }
            })]
          }), (0, pe.jsxs)("div", {
            className: "PlayerProfileRight",
            children: ["prominent" === SP && (0, pe.jsx)(cP, {
              mode: "prominent"
            }), (0, pe.jsx)(Ee, {
              profile: YP
            }), (0, pe.jsx)(sP, {
              profileTags: YP.profileTags
            }), xP && (0, pe.jsx)(vP, {}), void 0 !== YP.playDays && (0, pe.jsx)(ae, {
              playDays: YP.playDays,
              hidden: !0 === YP.playDaysHidden,
              extraPlayedDay: xP && void 0 !== YP.playDaysVisibility ? (0, UP.e)(YP.player.name) : null,
              visibility: null !== (Ve = null === dP || void 0 === dP ? void 0 : dP.playDays) && void 0 !== Ve ? Ve : null,
              onVisibilityChange: FP,
              userContext: re,
              ownStreak: xP ? YP : null,
              streakSaveWaitMs: xP && null !== (ze = YP.streakSaveWaitMs) && void 0 !== ze ? ze : 0,
              lastInGameDays: xP ? (0, UP.d)(YP.player.name) : null,
              onStreakSaved: mP
            }, YP.player.name), eN && (0, pe.jsx)(Me.Suspense, {
              fallback: null,
              children: (0, pe.jsx)(eN, {
                player: YP.player,
                isOwnProfile: xP
              })
            }), (YP.socialLinks.length > 0 || LP) && (0, pe.jsx)(ge.b, {
              socialLinks: YP.socialLinks,
              editable: LP,
              userContext: re,
              onLinksUpdated: mP
            }), (0, pe.jsx)(oe, {
              releasedGames: YP.releasedGames
            }), uP.feed && (0, pe.jsx)(Me.Suspense, {
              fallback: null,
              children: (0, pe.jsx)(PN, {
                feed: uP.feed
              })
            }), ("quiet" === SP || "quietSignOutOnly" === SP) && (0, pe.jsx)(cP, {
              mode: SP
            }), xP && void 0 !== YP.privacy && null !== dP && (0, pe.jsx)(jP, {
              privacy: dP,
              setVisibility: VP,
              feedPrivacy: uP.privacy,
              setFeedPrivacy: uP.setPrivacy
            })]
          })]
        })]
      })
    }
  },
  38744: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => He
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(7151),
      Ye = Ne(1535),
      te = Ne(1874),
      le = Ne(1974),
      se = Ne(2006),
      Qe = Ne(1834),
      xe = Ne(4421),
      Re = Ne(1623),
      Le = Ne(1411);
    const me = {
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

    function he(ee) {
      let {
        platform: Pe
      } = ee;
      const Ne = "youtube" === Pe;
      return (0, Le.jsxs)("span", {
        className: qe()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Ne
        }),
        children: [Ne && (0, Le.jsx)(xe.c, {
          variant: "white"
        }), !Ne && (0, Le.jsx)(te.b, {
          name: me[Pe].icon,
          kit: "brands"
        })]
      })
    }

    function ue(ee) {
      let {
        platform: Pe,
        link: Ne,
        editable: Me,
        userContext: qe,
        onLinksUpdated: xe
      } = ee;
      const {
        t: ue
      } = (0, Ye.D)(), He = me[Pe];
      if (!Ne && !Me) return null;

      function Xe() {
        var ee;
        if (!qe || !xe) return;
        Qe.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: He.name
            }
          },
          prefixText: ye.w[Pe],
          placeholderText: "playBloxd",
          initialValue: null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.handle) && void 0 !== ee ? ee : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Ne ? "general:remove" : void 0
        }).getResult().then((async ee => {
          if ("notificationTornDown" !== ee && null !== ee) try {
            "submit" === ee.type ? await se.c.setSocialLink(qe, Pe, ee.value) : await se.c.clearSocialLink(qe, Pe), xe()
          } catch (Ne) {
            console.error("Failed to update social link", Ne), Qe.NotificationProvider.showAlertPopup({
              title: Ne.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Ne) {
        const ee = `@${Ne.handle}`;
        return (0, Le.jsxs)(Re.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": He.color
          },
          href: Ne.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Le.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Le.jsx)(he, {
              platform: Pe
            }), (0, Le.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Le.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ee
              })
            })]
          }), Me && (0, Le.jsx)(Re.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, le.jb)({
              stopPropagation: !0
            }),
            onClick: ee => {
              ee.stopPropagation(), ee.preventDefault(), Xe()
            },
            children: (0, Le.jsx)(te.b, {
              name: "pen-to-square"
            })
          }), !Me && (0, Le.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Le.jsx)(te.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Le.jsxs)(Re.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": He.color
        },
        ...(0, le.jb)(),
        onClick: () => {
          Xe()
        },
        children: [(0, Le.jsx)(he, {
          platform: Pe
        }), (0, Le.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Le.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: He.name
          }), (0, Le.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: ue("homePage:profileSocialLinkAdd")
          })]
        }), (0, Le.jsx)(Re.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Le.jsx)(te.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function He(ee) {
      let {
        socialLinks: Pe,
        editable: Ne = !1,
        userContext: Me,
        onLinksUpdated: qe
      } = ee;
      if (!Ne && 0 === Pe.length) return null;
      const Ye = new Map(Pe.map((ee => [ee.platform, ee]))),
        te = Ne ? ye.s : Pe.map((ee => ee.platform));
      return (0, Le.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Le.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: te.map((ee => (0, Le.jsx)(ue, {
            platform: ee,
            link: Ye.get(ee),
            editable: Ne,
            userContext: Me,
            onLinksUpdated: qe
          }, ee)))
        })
      })
    }
  },
  10129: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      f: () => te,
      j: () => se
    });
    var Me = Ne(64),
      qe = Ne(2006),
      ye = Ne(10131);

    function Ye() {
      return Ne.e(188).then((() => Ne(43600)))
    }
    const te = "own";

    function le(ee, Pe, Ne) {
      return qe.c.setFriendsFeedPrivacy(ee, Pe, Ne)
    }

    function se(ee, Pe) {
      var Ne;
      const [se, Qe] = (0, Me.useState)(null), [xe, Re] = (0, Me.useState)(null), Le = (0, Me.useRef)({
        userContext: ee,
        target: Pe
      });
      Le.current = {
        userContext: ee,
        target: Pe
      };
      const me = (0, Me.useRef)(0),
        he = (0, Me.useCallback)(((ee, Pe) => {
          const Ne = () => Le.current.userContext === ee && Le.current.target === Pe;
          if (!Ne()) return Promise.resolve(!1);
          const Me = ++me.current;
          return Re(null), qe.c.getFriendsFeed(ee, Pe === te ? null : Pe).then((qe => {
            if (Me !== me.current || !Ne()) return !1;
            const ye = null === qe.ffEntries ? null : {
              entries: qe.ffEntries,
              players: qe.ffPlayers,
              isOwn: Pe === te,
              viewerName: ee.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Qe({
              userContext: ee,
              target: Pe,
              feed: ye,
              privacy: qe.ffPrivacy
            }), Re(null), !0
          }), (qe => (console.error("Failed to get the friends feed", qe), Me === me.current && Ne() && Re({
            userContext: ee,
            target: Pe
          }), !1)))
        }), []),
        ue = (0, Me.useCallback)((() => {
          me.current++
        }), []),
        He = (0, Me.useCallback)((() => null === Pe ? Promise.resolve(!1) : he(ee, Pe)), [ee, Pe, he]),
        {
          picks: Xe,
          setPick: de
        } = (0, ye.e)(ee, Pe, le, He, "Failed to set friends feed privacy");
      (0, Me.useEffect)((() => {
        if (null !== Pe) return Ye(), he(ee, Pe), ue
      }), [ee, Pe, he, ue]);
      const Ve = (null === se || void 0 === se ? void 0 : se.target) === Pe && se.userContext === ee ? se : null,
        Fe = (0, Me.useMemo)((() => null !== Ve && void 0 !== Ve && Ve.privacy ? {
          ...Ve.privacy,
          ...Xe
        } : null), [Ve, Xe]);
      let Se = "waiting";
      return Ve ? Se = "answered" : (null === xe || void 0 === xe ? void 0 : xe.target) === Pe && xe.userContext === ee && (Se = "failed"), {
        feed: null !== (Ne = null === Ve || void 0 === Ve ? void 0 : Ve.feed) && void 0 !== Ne ? Ne : null,
        privacy: Fe,
        answer: Se,
        setPrivacy: de,
        refetch: He
      }
    }
  },
  10131: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(64),
      qe = Ne(1834);

    function ye(ee, Pe, Ne) {
      const Me = {
        ...ee
      };
      return Me[Pe] = Ne, Me
    }

    function Ye(ee, Pe, Ne, Ye, te) {
      const [le, se] = (0, Me.useState)(null), [Qe, xe] = (0, Me.useState)(Pe);
      Qe !== Pe && (xe(Pe), se(null));
      const Re = (0, Me.useRef)({}),
        Le = (0, Me.useRef)(0),
        me = (0, Me.useRef)(null),
        he = (0, Me.useRef)({}),
        ue = (0, Me.useRef)(!0);
      (0, Me.useEffect)((() => (ue.current = !0, () => {
        ue.current = !1
      })), []);
      const He = (0, Me.useCallback)(((ee, Pe, Ne) => {
          se((Me => {
            const qe = (null === Me || void 0 === Me ? void 0 : Me.userContext) === ee ? Me.bySection : {};
            return {
              userContext: ee,
              bySection: ye(qe, Pe, Ne)
            }
          }))
        }), []),
        Xe = (0, Me.useCallback)(((Pe, Me) => {
          var le;
          const se = ++Le.current;
          Re.current[Pe] = se, He(ee, Pe, Me);
          const Qe = () => Re.current[Pe] === se;
          he.current[Pe] = (null !== (le = he.current[Pe]) && void 0 !== le ? le : Promise.resolve()).then((() => Ne(ee, Pe, Me))).then((() => {
            var Ne;
            const qe = (null === (Ne = me.current) || void 0 === Ne ? void 0 : Ne.userContext) === ee ? me.current.bySection : {};
            me.current = {
              userContext: ee,
              bySection: ye(qe, Pe, Me)
            }, Qe() && Ye(Pe)
          }), (Ne => {
            if (console.error(te, Pe, Ne), Qe()) {
              if (ue.current) {
                He(ee, Pe, (() => {
                  var Ne;
                  return (null === (Ne = me.current) || void 0 === Ne ? void 0 : Ne.userContext) === ee ? me.current.bySection[Pe] : void 0
                })());
                const Me = null === Ne || void 0 === Ne ? void 0 : Ne.errorMessageForUser;
                qe.NotificationProvider.showAlertPopup({
                  title: null !== Me && void 0 !== Me ? Me : "general:error",
                  confirmText: "general:ok"
                })
              }
              Ye(Pe).then((Ne => {
                Ne && ue.current && Qe() && He(ee, Pe, void 0)
              }))
            }
          }))
        }), [ee, Ne, Ye, te, He]);
      return {
        picks: (0, Me.useMemo)((() => {
          const Pe = {},
            Ne = (null === le || void 0 === le ? void 0 : le.userContext) === ee ? le.bySection : {};
          for (const ee of Object.keys(Ne)) {
            const Me = Ne[ee];
            void 0 !== Me && (Pe[ee] = Me)
          }
          return Pe
        }), [le, ee]),
        setPick: Xe
      }
    }
  },
  10010: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te
    });
    var Me = Ne(64),
      qe = Ne(2034),
      ye = Ne(2640),
      Ye = Ne(1381);

    function te() {
      const ee = (0, qe.s)();
      (0, Me.useEffect)((() => {
        ye.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Ye.h.close({
          gameState: "landingPage"
        })
      }), [ee.key])
    }
  },
  39067: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      f: () => Ye
    });
    var Me = Ne(2640),
      qe = Ne(2006);
    const ye = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(ee, Pe) {
        ee !== this.userContext && this.sendHeld(), this.userContext = ee;
        for (const [Me, qe] of Pe) this.pending.set(Me, qe);
        if (null !== this.timer) return;
        const Ne = this.lastSentAt + 1100 - Date.now();
        Ne <= 0 ? this.send(ee) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ne), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ee) {
        const Pe = Array.from(this.pending, (ee => {
          let [Pe, Ne] = ee;
          return {
            KN: Pe,
            zN: Ne
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Ne = this.heldWaiters;
        this.heldWaiters = [];
        const Me = qe.c.updateCosmetics(ee, Pe).then((() => !0), (ee => (console.error("Failed to update cosmetics", ee), !1))),
          ye = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([ye, Me]).then((ee => {
          let [Pe, Ne] = ee;
          return this.sendsInFlight--, Pe && Ne
        })), this.inFlight.then((ee => {
          for (const Pe of Ne) Pe(ee)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ee => {
          this.heldWaiters.push(ee)
        }))
      }
    };

    function Ye() {
      return ye.whenSaved()
    }

    function te(ee, Pe) {
      for (const [Ne, Me] of Pe) ee.setPlayerCosmetics(Ne, Me);
      if (null === Me.gameBridge.latest("connectedGame").websocketUrl) ye.save(ee, Pe);
      else
        for (const [Ne, qe] of Pe) Me.gameBridge.send("updateMyCosmetic", {
          KN: Ne,
          zN: qe
        })
    }
  },
  38740: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Xe,
      g: () => se,
      j: () => he,
      m: () => me
    });
    var Me = Ne(742),
      qe = Ne(1609),
      ye = Ne(1541),
      Ye = Ne(1464),
      te = Ne(2393);
    const le = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function se(ee) {
      return le[ee]
    }

    function Qe(ee) {
      return (0, te.d)(ee) ? "outdated" : ee instanceof Me.b ? 429 === ee.httpCode ? "busy" : "server" : "offline"
    }

    function xe(ee, Pe, Ne) {
      return (0, Ye.postJsonWithMetricsCookiesAndJsonResponse)(`${ye.clientSideServerUrls.indexUrl}${Pe}`, Ne, {
        retries: 3
      }, ee.getMetricsCookies()).catch((ee => (console.error("Bad response from the server when trying to change name:", Pe, ee), {
        outcome: "failed",
        failure: Qe(ee)
      })))
    }

    function Re(ee) {
      return "outcome" in ee && "failed" === ee.outcome
    }

    function Le(ee) {
      return console.error("Error when trying to get with new name from DB", ee), {
        outcome: "refused",
        message: ee
      }
    }
    async function me(ee) {
      const Pe = await xe(ee, "/index/name/random", {});
      return Re(Pe) ? Pe : "err" in Pe ? Le(Pe.err) : (ee.setPlayerName(Pe.name), {
        outcome: "changed",
        name: Pe.name
      })
    }
    async function he(ee, Pe) {
      const Ne = await xe(ee, "/index/name/update", {
        name: Pe
      });
      return Re(Ne) ? Ne : "err" in Ne ? Le(Ne.err) : Ne.nameExists ? {
        outcome: "taken"
      } : (ee.setPlayerName(Pe), {
        outcome: "changed",
        name: Pe
      })
    }

    function ue(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Me = 1 === Pe ? 1 : 10 ** (Pe - 1),
        ye = String(Me + Math.floor(Ne() * (10 ** Pe - Me)));
      return `${ee.slice(0,qe.h-Pe)}${ye}`
    }
    const He = [1, 2, 3, 4];
    async function Xe(ee, Pe) {
      const Ne = await he(ee, Pe);
      if ("taken" !== Ne.outcome) return Ne;
      for (const Me of He) {
        const Ne = ue(Pe, Me),
          qe = await he(ee, Ne);
        if ("taken" !== qe.outcome) return qe
      }
      return {
        outcome: "taken"
      }
    }
  },
  10120: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      h: () => qe,
      l: () => ye
    });
    const Me = 3,
      qe = ["gameAndTime", "gameOnly", "hidden"],
      ye = ["shown", "hidden"]
  },
  9994: () => {},
  9998: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);