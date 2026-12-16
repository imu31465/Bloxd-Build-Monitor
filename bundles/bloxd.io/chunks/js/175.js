export const id = 175;
export const ids = [175];
export const modules = {
  9504: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      h: () => ow
    });
    var Fw = Uw(5028),
      Dw = Uw(4109),
      uw = Uw(5183),
      jw = Uw(1428);

    function pw(ww) {
      let {
        item: Pw
      } = ww;
      if ("giftVoucher" === Pw.kind) {
        const ww = (0, Fw.b)(Pw.pack);
        return null === ww ? null : (0, jw.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: ww,
          alt: "",
          draggable: !1
        })
      }
      const Uw = function(ww) {
        switch (ww.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: ww.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: ww.currency, amount: ww.amount
            };
          default:
            return null
        }
      }(Pw);
      return null === Uw ? null : (0, jw.jsx)(uw.e, {
        reward: Uw
      })
    }

    function ow(ww, Pw) {
      switch (ww.kind) {
        case "giftVoucher":
          return {
            title: (0, Dw.l)(ww.pack), detail: Pw("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: Pw("metaInventory:xpBoostTitle", {
              multiplier: ww.multiplier
            }), detail: Pw("metaInventory:xpBoostDetail", {
              minutes: ww.minutes
            })
          };
        case "gameGold":
          return {
            title: Pw(`metaInventory:goldTitle_${ww.currency}`, {
              amount: ww.amount
            }), detail: Pw(`metaInventory:goldArrives_${ww.currency}`)
          }
      }
    }
  },
  9514: (ww, Pw, Uw) => {
    function Fw(ww) {
      switch (ww.kind) {
        case "giftVoucher":
          return `voucher:${ww.pack}`;
        case "xpBoost":
          return `boost:${ww.multiplier}:${ww.minutes}`;
        case "gameGold":
          return `gold:${ww.currency}:${ww.amount}`
      }
    }

    function Dw(ww) {
      const Pw = new Map;
      for (const Dw of ww) {
        var Uw;
        const ww = Fw(Dw);
        Pw.set(ww, [...null !== (Uw = Pw.get(ww)) && void 0 !== Uw ? Uw : [], Dw])
      }
      return [...Pw.entries()].map((ww => {
        let [Pw, Uw] = ww;
        return {
          key: Pw,
          items: [...Uw].sort(((ww, Pw) => {
            var Uw, Fw;
            return (null !== (Uw = ww.expiresAt) && void 0 !== Uw ? Uw : 1 / 0) - (null !== (Fw = Pw.expiresAt) && void 0 !== Fw ? Fw : 1 / 0) || ww.createdAt - Pw.createdAt
          }))
        }
      }))
    }
    Uw.d(Pw, {
      b: () => Dw
    })
  },
  38331: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(1591),
      uw = Uw(1527),
      jw = Uw(127),
      pw = Uw(38339),
      ow = Uw(1455),
      Lw = Uw(1943),
      Kw = Uw(2289),
      tw = Uw(1853),
      ew = Uw(1428);

    function Qw(ww) {
      var Pw;
      let {
        onRenamed: Uw,
        passEscape: Qw = !1,
        autoFocus: hw = !1
      } = ww;
      const {
        t: Ew
      } = (0, uw.F)(), {
        userContext: Zw
      } = (0, ow.b)(), [gw, Ww] = (0, Fw.useState)(null !== (Pw = Zw.getPlayerName()) && void 0 !== Pw ? Pw : ""), [nw, sw] = (0, Fw.useState)(null), [aw, Aw] = (0, Fw.useState)(!1), lw = (0, Fw.useRef)(null), dw = (0, Fw.useRef)(Uw);
      dw.current = Uw;
      const Hw = (0, Fw.useRef)(!0);

      function qw(ww) {
        ww !== gw && ((0, Dw.l)(ww) ? (ww = (0, Dw.p)(ww), sw(Ew("homePage:nameCharacters"))) : sw(null), lw.current && (lw.current.value = ww), Ww(ww))
      }
      return (0, Fw.useEffect)((() => (Hw.current = !0, () => {
        Hw.current = !1
      })), []), (0, Fw.useEffect)((() => {
        var ww;
        Ww(null !== (ww = Zw.getPlayerName()) && void 0 !== ww ? ww : "")
      }), [Zw]), (0, Fw.useEffect)((() => {
        var ww;
        hw && (null === (ww = lw.current) || void 0 === ww || ww.focus())
      }), []), (0, ew.jsxs)(ew.Fragment, {
        children: [(0, ew.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, ew.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [jw.featureFlags.canChangeName && (0, ew.jsx)(Kw.e, {
              className: "EnterName",
              placeholderText: Ew("homePage:enterName"),
              maxLength: Dw.h,
              defaultValue: gw,
              onValueChange: ww => {
                qw(ww)
              },
              forcedText: aw || !jw.featureFlags.canChangeName ? gw : null,
              blurOnEnter: !0,
              passEscape: Qw,
              domRef: lw
            }), (0, ew.jsx)(Lw.g, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                qw((0, Dw.e)())
              },
              children: (0, ew.jsx)(tw.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !jw.featureFlags.canChangeName && (0, ew.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Dw.d)(gw, !jw.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, ew.jsx)(Lw.g, {
            className: "ChooseNameButton",
            disabled: aw || gw === Zw.getPlayerName(),
            onClick: () => {
              gw.length < Dw.i ? sw(Ew("homePage:changeNameMinLengthError", {
                length: Dw.i
              })) : gw.length > Dw.h ? sw(Ew("homePage:changeNameMaxLengthError", {
                length: Dw.h
              })) : (Aw(!0), sw(null), (0, pw.m)(Zw, gw).then((ww => {
                var Pw;
                "changed" === ww.outcome && (null === (Pw = dw.current) || void 0 === Pw || Pw.call(dw, ww.name));
                Hw.current && (Aw(!1), "taken" === ww.outcome ? sw(Ew("homePage:nameTaken")) : "refused" === ww.outcome ? sw(ww.message) : "failed" === ww.outcome && sw(Ew((0, pw.i)(ww.failure))))
              })))
            },
            children: Ew("general:choose")
          })]
        }), nw && (0, ew.jsx)("div", {
          className: "ChooseAccNameError",
          children: nw
        })]
      })
    }
  },
  38325: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => tw,
      f: () => Kw
    });
    var Fw = Uw(1527),
      Dw = Uw(127),
      uw = Uw(7225),
      jw = Uw(1455),
      pw = Uw(1943),
      ow = Uw(1853),
      Lw = Uw(1428);

    function Kw(ww) {
      return Dw.featureFlags.useLogin && (null !== ww.loggedInInfo || ww.isLoggedIn())
    }

    function tw(ww) {
      let {
        className: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Fw.F)(), {
        userContext: Dw
      } = (0, jw.b)();
      return Kw(Dw) ? (0, Lw.jsxs)(pw.P, {
        onClick: () => {
          (0, uw.d)(Dw.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Dw.type
        },
        className: Pw,
        children: [(0, Lw.jsx)(ow.b, {
          name: "right-from-bracket"
        }), Uw("auth:signOut")]
      }) : null
    }
  },
  41627: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => DU
    });
    var Fw = Uw(76),
      Dw = Uw(2030),
      uw = Uw(821),
      jw = Uw(472),
      pw = Uw(2140),
      ow = Uw(1591),
      Lw = Uw(2050),
      Kw = Uw(1998),
      tw = Uw(5465);
    const ew = {
      retries: 2,
      minTimeout: 2e3
    };
    var Qw = Uw(1448),
      hw = Uw(2138),
      Ew = Uw(1455),
      Zw = Uw(2581),
      gw = Uw(1527),
      Ww = Uw(448),
      nw = Uw(4508),
      sw = Uw(1951),
      aw = Uw(6524),
      Aw = Uw(2014),
      lw = Uw(4891),
      dw = Uw(4971),
      Hw = Uw(9498),
      qw = Uw(4118),
      Mw = Uw(1390),
      mw = Uw.n(Mw),
      fw = Uw(1853),
      Bw = Uw(1943),
      zw = Uw(1428);

    function Yw(ww) {
      let {
        status: Pw,
        shownName: Uw,
        onRetry: Fw
      } = ww;
      const {
        t: Dw
      } = (0, gw.F)();
      return (0, zw.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, zw.jsx)(fw.b, {
          name: "face-dizzy"
        }), (0, zw.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === Pw ? Dw("socialBar:playerNotFound", {
            playerName: Uw
          }) : Dw("playerProfile:loadFailed")
        }), "failed" === Pw && (0, zw.jsx)(Bw.g, {
          onClick: Fw,
          children: Dw("general:tryAgain")
        })]
      })
    }
    var Sw = Uw(1597);

    function iw(ww) {
      let {
        icon: Pw,
        label: Uw,
        value: Fw,
        tone: Dw
      } = ww;
      return (0, zw.jsxs)(Sw.d, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${Dw}`,
        children: [(0, zw.jsx)(fw.b, {
          name: Pw,
          className: "PlayerProfileStatIcon"
        }), (0, zw.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, zw.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Uw
          }), (0, zw.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Fw
          })]
        })]
      })
    }
    var kw = Uw(5127);

    function xw(ww) {
      var Pw;
      let {
        profile: Uw
      } = ww;
      const {
        t: Fw,
        selectedLanguage: Dw
      } = (0, gw.F)();
      let uw = Fw("homePage:profileUnknown");
      if (Uw.lastOnline) {
        const ww = (0, gw.r)(Dw.code, "homePage:profileTimeAgo");
        uw = Fw("homePage:profileTimeAgo", {
          time: (0, jw.fb)(ww, Uw.lastOnline, Date.now())
        })
      }
      let pw = Fw("homePage:profileUnknown");
      Uw.accountCreatedAt && (pw = new Date(Uw.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const ow = null !== (Pw = Uw.matchesPlayed) && void 0 !== Pw ? Pw : 0;
      return (0, zw.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Uw.timePlayedHidden && (0, zw.jsx)(iw, {
          tone: "indigo",
          icon: "hourglass",
          label: Fw("homePage:profileTimePlayed"),
          value: (0, kw.b)(Uw.totalPlayMinutes)
        }), (0, zw.jsx)(iw, {
          tone: "teal",
          icon: "wifi",
          label: Fw("homePage:profileLastOnline"),
          value: uw
        }), (0, zw.jsx)(iw, {
          tone: "pink",
          icon: "calendar",
          label: Fw("homePage:profileJoined"),
          value: pw
        }), ow > 0 && (0, zw.jsx)(iw, {
          tone: "orange",
          icon: "swords",
          label: Fw("homePage:profileMatchesPlayed"),
          value: ow.toLocaleString()
        })]
      })
    }
    var Gw = Uw(6436);

    function vw(ww) {
      let {
        releasedGames: Pw
      } = ww;
      const {
        t: Uw
      } = (0, gw.F)();
      return (0, zw.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, zw.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Uw("homePage:profileReleasedGames")
        }), 0 === Pw.length && (0, zw.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: Uw("homePage:profileNoReleasedGames")
        }), Pw.length > 0 && (0, zw.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: Pw.map((ww => (0, zw.jsx)(Gw.h, {
            source: {
              type: "preview",
              preview: ww
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, ww.schematicId)))
        })]
      })
    }
    var Cw = Uw(38372),
      yw = Uw(6904);
    var Rw = Uw(5241),
      Ow = Uw(1825),
      Tw = Uw(7004),
      Jw = Uw(7012),
      Vw = Uw(6998);

    function rw(ww, Pw, Uw) {
      const Fw = [];
      for (let Dw = Uw - (0, yw.q)(Uw); Dw + yw.d > Pw; Dw -= yw.d) {
        const uw = [];
        for (let Fw = Dw; Fw < Dw + yw.d; Fw++) uw.push(Fw < Pw || Fw > Uw ? null : {
          day: Fw,
          played: ww.has(Fw)
        });
        Fw.push({
          start: Dw,
          days: uw
        })
      }
      return Fw
    }
    const Iw = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Xw(ww) {
      return ww instanceof HTMLElement && void 0 !== ww.dataset.day ? {
        element: ww,
        day: Number(ww.dataset.day)
      } : null
    }
    const Nw = (0, Fw.memo)((function(ww) {
        var Pw, Uw, Dw, uw;
        let {
          playDays: pw,
          hidden: ow,
          extraPlayedDay: Lw,
          visibility: Kw,
          onVisibilityChange: tw,
          userContext: ew,
          ownStreak: Qw,
          streakSaveWaitMs: hw,
          lastInGameDays: Ew,
          onStreakSaved: Zw
        } = ww;
        const {
          t: Ww,
          selectedLanguage: nw
        } = (0, gw.F)(), [sw, aw] = (0, Fw.useState)("last12Months"), [Aw, lw] = (0, Fw.useState)(null), [dw, Hw] = (0, Fw.useState)(null), {
          played: qw,
          lastDay: Mw
        } = (0, Fw.useMemo)((() => {
          const ww = new Set((0, yw.n)(pw));
          return null !== Lw && ww.add(Lw), {
            played: ww,
            lastDay: Math.max((0, yw.m)(), ...ww)
          }
        }), [pw, Lw]), fw = (0, Fw.useMemo)((() => new Set(null === Qw || void 0 === Qw ? void 0 : Qw.savedPlayDays)), [null === Qw || void 0 === Qw ? void 0 : Qw.savedPlayDays]), Bw = (0, Fw.useMemo)((() => new Set(null === Qw || void 0 === Qw ? void 0 : Qw.frozenPlayDays)), [null === Qw || void 0 === Qw ? void 0 : Qw.frozenPlayDays]), Yw = null !== (Pw = null === Qw || void 0 === Qw ? void 0 : Qw.streakSavePrice) && void 0 !== Pw ? Pw : null, iw = null !== (Uw = null === Qw || void 0 === Qw ? void 0 : Qw.streakFreezePrice) && void 0 !== Uw ? Uw : null, kw = null !== Yw, xw = (0, Fw.useMemo)((() => {
          if (!kw) return null;
          const ww = function(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let Fw = Pw - 1; Fw >= Pw - Uw; Fw--)
              if (!ww.has(Fw)) return ww.has(Fw - 1) ? Fw : null;
            return null
          }(new Set((0, yw.n)(pw)), Mw);
          return null !== ww && null !== Ew && ww >= Ew.first && ww <= Ew.last ? null : ww
        }), [kw, pw, Mw, Ew]), Gw = null !== xw || null !== iw, [vw, Cw] = (0, Fw.useState)(0), Nw = (0, Fw.useMemo)((() => {
          var ww;
          const Pw = null === Ew ? null : null !== (ww = Ew.endedAt) && void 0 !== ww ? ww : Date.now(),
            Uw = Math.max(Date.now() + hw, null === Pw ? 0 : Pw + 3e5);
          return Uw > Date.now() ? Uw : null
        }), [hw, Ew, pw, vw]);
        (0, Fw.useEffect)((() => {
          if (null === Nw || !Gw) return;
          const ww = setTimeout((() => {
            Zw().finally((() => {
              Cw((ww => ww + 1))
            }))
          }), Nw - Date.now());
          return () => {
            clearTimeout(ww)
          }
        }), [Nw, Gw, Zw]);
        const bw = (0, Fw.useCallback)(((ww, Pw) => {
            Hw(null === ww ? null : {
              refusal: ww,
              day: Pw
            })
          }), []),
          [wP, PP] = (0, Fw.useState)(null),
          UP = null === dw || null === xw || dw.day !== xw && "dayChanged" !== dw.refusal || "inGame" === dw.refusal && null === Nw ? null : dw.refusal,
          FP = (0, yw.r)(Mw),
          {
            weeks: DP,
            daysPlayed: uP,
            streak: jP
          } = (0, Fw.useMemo)((() => {
            const {
              first: ww,
              last: Pw
            } = (0, yw.l)(sw, Mw);
            let Uw = 0;
            for (const Fw of qw) Fw >= ww && Fw <= Pw && !Bw.has(Fw) && Uw++;
            return {
              weeks: rw(qw, ww, Pw),
              daysPlayed: Uw,
              streak: (0, yw.h)(qw, Mw)
            }
          }), [qw, Mw, sw, Bw]),
          pP = (0, Fw.useMemo)((() => {
            const ww = [{
              value: "last12Months",
              label: Ww("homePage:profileDaysPlayedLast12Months")
            }];
            for (let Pw = FP; Pw >= yw.e; Pw--) ww.push({
              value: String(Pw),
              label: String(Pw)
            });
            return ww
          }), [FP, Ww]),
          oP = (0, Fw.useMemo)((() => new Intl.DateTimeFormat(nw.code, {
            month: "short",
            timeZone: "UTC"
          })), [nw.code]),
          LP = (0, Fw.useMemo)((() => yw.u.map((ww => ({
            value: ww,
            label: Ww(Iw[ww])
          })))), [Ww]),
          KP = (0, Fw.useCallback)((ww => {
            if ("mouse" !== ww.pointerType) return;
            const Pw = Xw(ww.target),
              Uw = ww.target === ww.currentTarget || ww.target instanceof HTMLElement && ww.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === Pw && Uw || lw(Pw)
          }), []),
          tP = (0, Fw.useCallback)((ww => {
            "mouse" === ww.pointerType && lw(null)
          }), []),
          eP = (0, Fw.useCallback)((ww => {
            lw(Xw(ww.target))
          }), []),
          QP = (0, Fw.useCallback)((() => {
            lw(null)
          }), []);
        return (0, zw.jsxs)(Sw.d, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [ow && (0, zw.jsxs)(zw.Fragment, {
            children: [(0, zw.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: Ww("homePage:profileDaysPlayed")
            }), (0, zw.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: Ww("homePage:profileDaysPlayedHidden")
            })]
          }), !ow && (0, zw.jsxs)(zw.Fragment, {
            children: [(0, zw.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, zw.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === uP ? Ww("homePage:profileDaysPlayedCountOne") : Ww("homePage:profileDaysPlayedCount", {
                  count: uP.toLocaleString(nw.code)
                })
              }), jP > 0 && (0, zw.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: Ww("homePage:profileDaysPlayedStreak", {
                  count: jP.toLocaleString(nw.code)
                })
              }), (null !== Yw || null !== iw) && (0, zw.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== xw && null !== Yw && (0, zw.jsx)(Jw.e, {
                  day: xw,
                  today: Mw,
                  played: qw,
                  price: Yw,
                  disabled: null !== Nw,
                  userContext: ew,
                  onSaved: Zw,
                  onError: bw
                }), null !== iw && (0, zw.jsx)(Vw.c, {
                  held: null !== (Dw = null === Qw || void 0 === Qw ? void 0 : Qw.streakFreezes) && void 0 !== Dw ? Dw : 0,
                  price: iw,
                  disabled: null !== Nw,
                  userContext: ew,
                  onBought: Zw,
                  onError: PP
                })]
              }), (0, zw.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, zw.jsx)(Rw.b, {
                  options: pP,
                  value: null !== (uw = pP.find((ww => ww.value === String(sw)))) && void 0 !== uw ? uw : pP[0],
                  onChange: ww => {
                    lw(null), aw("last12Months" === ww.value ? "last12Months" : Number(ww.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Kw && (0, zw.jsx)(Rw.b, {
                  options: LP,
                  value: Kw,
                  label: Ww("homePage:profileVisibility"),
                  onChange: ww => {
                    ww.value !== Kw && tw(ww.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, zw.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: KP,
              onPointerLeave: tP,
              onClick: eP,
              children: DP.map((ww => {
                let {
                  start: Pw,
                  days: Uw
                } = ww;
                const Fw = function(ww) {
                  for (const Pw of ww)
                    if (null !== Pw && 1 === new Date(Pw.day * jw.f).getUTCDate()) return Pw.day;
                  return null
                }(Uw);
                return (0, zw.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, zw.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === Fw ? null : oP.format(Fw * jw.f)
                  }), Uw.map(((ww, Pw) => (0, zw.jsx)("div", {
                    className: mw()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === ww || void 0 === ww ? void 0 : ww.played,
                      PlayerProfilePlayGraphSaved: null !== ww && fw.has(ww.day),
                      PlayerProfilePlayGraphFrozen: null !== ww && Bw.has(ww.day),
                      PlayerProfilePlayGraphOutside: null === ww,
                      PlayerProfilePlayGraphShown: null !== ww && ww.day === (null === Aw || void 0 === Aw ? void 0 : Aw.day)
                    }),
                    "data-day": null === ww ? void 0 : ww.day
                  }, Pw)))]
                }, Pw)
              }))
            }), null !== Aw && (0, zw.jsx)(Ow.j, {
              reference: Aw.element,
              placement: "top",
              className: "",
              onPressOutside: QP,
              children: Bw.has(Aw.day) ? Ww("streakSave:frozenDay", {
                day: (0, Tw.c)(nw.code, Aw.day)
              }) : fw.has(Aw.day) ? Ww("streakSave:savedDay", {
                day: (0, Tw.c)(nw.code, Aw.day)
              }) : (0, Tw.c)(nw.code, Aw.day)
            }), null !== UP && (0, zw.jsx)(Jw.h, {
              refusal: UP
            }), null === UP && null !== wP && (0, zw.jsx)(Jw.h, {
              refusal: wP
            }), null === UP && null === wP && Gw && null !== Nw && (0, zw.jsx)(Jw.l, {})]
          })]
        })
      })),
      bw = {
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
      wP = (Object.keys(bw), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function PP(ww) {
      if ("string" !== typeof ww) return null;
      const Pw = ww.indexOf(":"),
        Uw = ww.slice(0, Pw),
        Fw = ww.slice(Pw + 1);
      return Pw <= 0 || ! function(ww) {
        return "string" === typeof ww && Object.prototype.hasOwnProperty.call(bw, ww)
      }(Uw) || ! function(ww) {
        return "string" === typeof ww && wP.test(ww)
      }(Fw) ? null : {
        family: Uw,
        month: Fw
      }
    }

    function UP(ww) {
      return null !== PP(ww)
    }

    function FP(ww) {
      return bw[PP(ww).family]
    }

    function DP(ww) {
      const [Pw, Uw] = ww.split("-").map(Number);
      return Date.UTC(Pw, Uw - 1, 1)
    }
    var uP = Uw(1813),
      jP = Uw(5007);
    const pP = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function oP() {
      const {
        t: ww,
        selectedLanguage: Pw
      } = (0, gw.F)(), Uw = (0, Fw.useMemo)((() => new Intl.DateTimeFormat(Pw.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [Pw.code]);
      return Pw => {
        const {
          month: Fw
        } = PP(Pw);
        return ww(FP(Pw).nameKey, {
          month: Uw.format(DP(Fw))
        })
      }
    }

    function LP(ww) {
      var Pw;
      let {
        profileTags: Uw
      } = ww;
      const {
        t: Fw
      } = (0, gw.F)(), Dw = oP(), uw = null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.tags.filter(UP)) && void 0 !== Pw ? Pw : [];
      return Uw && 0 !== uw.length ? (0, zw.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, zw.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: Fw("homePage:profileTagsTitle")
        }), (0, zw.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: uw.map((ww => {
            const Pw = Dw(ww);
            return (0, zw.jsx)("button", {
              type: "button",
              className: mw()("PlayerProfileTag", pP[FP(ww).rarity]),
              onClick: () => {
                var Pw;
                uP.NotificationProvider.showCustomPopup({
                  body: (0, zw.jsx)(tP, {
                    tag: ww,
                    holders: Uw.holders[ww],
                    detail: null === (Pw = Uw.details) || void 0 === Pw ? void 0 : Pw[ww]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: Pw
            }, ww)
          }))
        })]
      }) : null
    }
    const KP = {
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

    function tP(ww) {
      let {
        tag: Pw,
        holders: Uw,
        detail: Fw
      } = ww;
      const {
        t: Dw
      } = (0, gw.F)(), uw = oP(), {
        rarity: jw,
        descriptionKey: pw
      } = FP(Pw), ow = function(ww) {
        const {
          t: Pw
        } = (0, gw.F)();
        if (!ww) return null;
        const Uw = [];
        void 0 !== ww.place && Uw.push(Pw("homePage:profileTagDetailPlace", {
          place: ww.place
        }));
        const Fw = void 0 !== ww.team ? KP[ww.team] : void 0;
        return Fw && (Uw.push(Pw(Fw.team)), void 0 !== ww.teamWon && Uw.push(Pw(ww.teamWon ? Fw.won : Fw.lost))), Uw.length > 0 ? Uw.join(" \xb7 ") : null
      }(Fw);
      let Lw = null;
      return 1 === Uw ? Lw = Dw("homePage:profileTagOnlyHolder") : void 0 !== Uw && (Lw = Dw("homePage:profileTagHolders", {
        count: Uw
      })), (0, zw.jsxs)("div", {
        className: mw()("PlayerProfileTagDetail", pP[jw]),
        children: [(0, zw.jsx)(jP.b, {
          tier: jw,
          className: "PlayerProfileTagDetailRarity"
        }), (0, zw.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: uw(Pw)
        }), (0, zw.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: Dw(pw)
        }), null !== ow && (0, zw.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: ow
        }), null !== Lw && (0, zw.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: Lw
        })]
      })
    }
    var eP = Uw(9530);
    const QP = ["playDays", "timePlayed", "matchesPlayed"],
      hP = yw.u;
    var EP = Uw(6620),
      ZP = Uw(5074),
      gP = Uw(1629);
    const WP = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed"
      },
      nP = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      sP = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function aP(ww) {
      let {
        labelKey: Pw,
        values: Uw,
        valueLabelKeys: Fw,
        value: Dw,
        onChange: uw,
        className: jw
      } = ww;
      const {
        t: pw
      } = (0, gw.F)();
      return (0, zw.jsxs)("div", {
        className: void 0 === jw ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${jw}`,
        children: [(0, zw.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: pw(Pw)
        }), (0, zw.jsx)(ZP.c, {
          options: Uw.map((ww => ({
            value: ww,
            label: pw(Fw[ww])
          }))),
          value: Dw,
          onChange: uw,
          ariaLabel: pw(Pw)
        })]
      })
    }

    function AP(ww) {
      let {
        privacy: Pw,
        setPrivacy: Uw
      } = ww;
      const {
        t: Fw
      } = (0, gw.F)();
      return (0, zw.jsxs)(zw.Fragment, {
        children: [(0, zw.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, zw.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: Fw("friendsFeed:privacyTitle")
          }), (0, zw.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: Fw("friendsFeed:privacySubtitle")
          })]
        }), (0, zw.jsx)(aP, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: eP.h,
          valueLabelKeys: nP,
          value: Pw.ffPlays,
          onChange: ww => {
            Uw("ffPlays", ww)
          }
        }), (0, zw.jsx)(aP, {
          labelKey: "friendsFeed:privacyStreaks",
          values: eP.k,
          valueLabelKeys: sP,
          value: Pw.ffStreaks,
          onChange: ww => {
            Uw("ffStreaks", ww)
          }
        })]
      })
    }

    function lP(ww) {
      var Pw;
      let {
        privacy: Uw,
        setVisibility: Fw,
        setFeedPrivacy: Dw
      } = ww;
      const {
        t: uw
      } = (0, gw.F)(), jw = (0, EP.e)(Uw), pw = null === jw || void 0 === jw ? void 0 : jw.profile, ow = null !== (Pw = null === jw || void 0 === jw ? void 0 : jw.feed) && void 0 !== Pw ? Pw : null;
      return (0, zw.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, zw.jsx)(gP.c, {
          children: uw("homePage:profilePrivacy")
        }), (0, zw.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [QP.map((ww => {
            var Pw;
            return (0, zw.jsx)(aP, {
              labelKey: WP[ww],
              values: hP,
              valueLabelKeys: Iw,
              value: null !== (Pw = null === pw || void 0 === pw ? void 0 : pw[ww]) && void 0 !== Pw ? Pw : null,
              onChange: Pw => {
                Fw(ww, Pw)
              }
            }, ww)
          })), ow && (0, zw.jsx)(AP, {
            privacy: ow,
            setPrivacy: Dw
          })]
        })]
      })
    }

    function dP(ww) {
      let {
        privacy: Pw,
        setVisibility: Uw,
        feedPrivacy: Dw,
        setFeedPrivacy: uw
      } = ww;
      const {
        t: jw
      } = (0, gw.F)(), pw = (0, Fw.useMemo)((() => new EP.c), []);
      (0, Fw.useEffect)((() => {
        pw.set({
          profile: Pw,
          feed: Dw
        })
      }), [pw, Pw, Dw]);
      const ow = (0, Fw.useRef)(Uw);
      ow.current = Uw;
      const Lw = (0, Fw.useRef)(uw);
      Lw.current = uw;
      const Kw = (0, Fw.useRef)(null);
      return (0, Fw.useEffect)((() => () => {
        var ww;
        null === (ww = Kw.current) || void 0 === ww || ww.tearDownNotification()
      }), []), (0, zw.jsxs)(Sw.d, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var ww;
          null === (ww = Kw.current) || void 0 === ww || ww.tearDownNotification(), Kw.current = uP.NotificationProvider.showCustomPopup({
            body: (0, zw.jsx)(lP, {
              privacy: pw,
              setVisibility: (ww, Pw) => {
                ow.current(ww, Pw)
              },
              setFeedPrivacy: (ww, Pw) => {
                Lw.current(ww, Pw)
              }
            })
          })
        },
        children: [(0, zw.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, zw.jsx)(fw.b, {
            name: "lock"
          })
        }), (0, zw.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, zw.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: jw("homePage:profilePrivacy")
          }), (0, zw.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: jw("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, zw.jsx)(fw.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    Uw(9491);
    var HP = Uw(6628),
      qP = Uw(9504),
      MP = Uw(9514),
      mP = Uw(7560),
      fP = Uw(5315);
    const BP = 6;

    function zP() {
      const {
        t: ww
      } = (0, gw.F)(), {
        userContext: Pw
      } = (0, Ew.b)(), Uw = (0, fP.B)(Pw);
      if (null === Uw || 0 === Uw.items.length) return null;
      const Fw = (0, MP.b)(Uw.items),
        Dw = function(ww) {
          return ww.items.filter((ww => ww.isNew)).length
        }(Uw) > 0;
      return (0, zw.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, zw.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, zw.jsx)(HP.d, {}), ww("metaInventory:title")]
        }), (0, zw.jsxs)(Aw.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: mP.e,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, zw.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: Fw.slice(0, BP).map((ww => (0, zw.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, zw.jsx)(qP.d, {
                item: ww.items[0]
              }), ww.items.length > 1 && (0, zw.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", ww.items.length]
              })]
            }, ww.key)))
          }), (0, zw.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [Dw && (0, zw.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: ww("metaInventory:new")
            }), ww("metaInventory:seeAll"), (0, zw.jsx)(fw.b, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }
    var YP = Uw(9545);

    function SP(ww, Pw, Uw) {
      return Kw.e.setProfileVisibility(ww, Pw, Uw)
    }
    var iP = Uw(9538),
      kP = Uw(6898),
      xP = Uw(1392),
      GP = Uw(2629),
      vP = Uw(2675),
      CP = Uw(6539),
      yP = Uw(127),
      RP = Uw(7016),
      OP = Uw(1401),
      cP = Uw(38331);

    function TP(ww) {
      let {
        profile: Pw,
        isEditing: Uw,
        onEdit: Fw,
        onClose: Dw,
        onRenamed: uw
      } = ww;
      const {
        t: jw
      } = (0, gw.F)();
      return Uw ? (0, zw.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, zw.jsx)(cP.b, {
          onRenamed: uw,
          passEscape: !0,
          autoFocus: !0
        }), (0, zw.jsx)(Bw.W, {
          className: "PlayerProfileNameEditorCancel",
          onClick: Dw,
          children: jw("general:cancel")
        })]
      }) : (0, zw.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: jw("playerProfile:changeName"),
        onClick: Fw,
        children: [(0, zw.jsx)(Zw.d, {
          text: (0, Ww.v)(Pw.player.ranks, Pw.player.name, Pw.player.nameColour)
        }), (0, zw.jsx)(fw.b, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      })
    }
    var JP = Uw(4214),
      VP = Uw(38956);

    function rP(ww) {
      let {
        previewRef: Pw,
        onClosed: Uw
      } = ww;
      const {
        t: Dw
      } = (0, gw.F)(), {
        userContext: uw
      } = (0, Ew.b)(), jw = (0, xP.f)(), pw = (0, Fw.useRef)(!1);
      return (0, Fw.useEffect)((() => {
        var ww;
        !jw && pw.current && (pw.current = !1, null !== (ww = Pw.current) && void 0 !== ww && ww.isReady() && Pw.current.setAllCosmetics(uw.getPlayerCosmetics()), (0, VP.f)().then((ww => {
          ww && Uw()
        })))
      }), [jw]), (0, zw.jsxs)(Bw.g, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          pw.current = !0, (0, JP.e)("profile")
        },
        children: [(0, zw.jsx)(fw.b, {
          name: "shirt"
        }), Dw("general:customize")]
      })
    }
    var IP = Uw(2834),
      XP = Uw(2958),
      NP = Uw(38325);

    function bP(ww) {
      let {
        mode: Pw
      } = ww;
      const {
        t: Uw
      } = (0, gw.F)(), [Dw, uw] = (0, Fw.useState)(!1);
      return "prominent" === Pw ? (0, zw.jsxs)(Sw.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, zw.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, zw.jsx)(fw.b, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), Uw("socialBar:logInToSaveProgress")]
        }), (0, zw.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: Uw("savePrompt:popupBodyNoMinutes")
        }), (0, zw.jsx)(XP.d, {
          showProgressUpdateMessage: !0
        }), (0, zw.jsx)(NP.e, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, zw.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, zw.jsxs)(Sw.d, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": Dw,
          onClick: () => {
            uw(!Dw)
          },
          children: [(0, zw.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, zw.jsx)(fw.b, {
              name: "user"
            })
          }), (0, zw.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, zw.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: Uw("homePage:account")
            }), (0, zw.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: Uw("quietSignOutOnly" === Pw ? "auth:signOut" : yP.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, zw.jsx)(fw.b, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), Dw && (0, zw.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== Pw && (0, zw.jsx)(XP.d, {
            showProgressUpdateMessage: !0
          }), (0, zw.jsx)(NP.e, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var wU = Uw(97);
    const PU = [Hw],
      UU = (0, nw.b)() ? (0, Fw.lazy)((() => OP.b ? Promise.all([Uw.e(271), Uw.e(315), Uw.e(269), Uw.e(321), Uw.e(358), Uw.e(356), Uw.e(198)]).then((() => Uw(55306))) : Promise.all([Uw.e(271), Uw.e(315), Uw.e(269), Uw.e(321), Uw.e(358), Uw.e(366), Uw.e(221)]).then((() => Uw(55330))))) : null,
      FU = (0, Fw.lazy)(iP.d);

    function DU() {
      var ww, Pw, Uw, nw, Hw;
      const {
        t: Mw
      } = (0, gw.F)(), fw = (0, Qw.w)(), {
        playerName: Bw,
        playerUrlName: Sw
      } = (0, Dw.A)(), iw = (0, Dw.t)(), kw = (0, uw.g)(iw.pathname), Gw = kw && ("urlId" in kw ? `urlId:${kw.urlId}` : `name:${kw.lowerCaseName}`), yw = (0, Fw.useRef)(Gw);
      yw.current = Gw;
      const {
        userContext: Rw,
        isUserContextUpdating: Ow
      } = (0, Ew.b)(), Tw = (0, Fw.useRef)(null), Jw = (0, Fw.useRef)(null), rw = (0, Fw.useRef)(null), Iw = (0, Fw.useRef)(!1), Xw = (0, Fw.useRef)(null), bw = (0, Fw.useRef)((0, jw.kc)(PU)), [wP, PP] = (0, Fw.useState)((() => {
        const ww = kw && dw.c.peek(Rw, kw);
        return ww ? {
          status: "loaded",
          profile: ww,
          playerKey: Gw
        } : {
          status: "loading"
        }
      })), [UP, FP] = (0, Fw.useState)(0);
      (0, Fw.useEffect)(lw.i, []), (0, Fw.useEffect)((() => {
        GP.gameBridge.send("leaveGame", {
          reloadPath: null
        }), xP.b.close({
          gameState: "landingPage"
        })
      }), [iw.key]);
      const DP = () => {
        (0, Aw.navigateBackOr)(Aw.navigateToHomePage)
      };
      (0, Fw.useEffect)((() => {
        var ww;
        if (Ow) return;
        if (!kw) return void PP({
          status: "notFound",
          playerKey: Gw
        });
        const Pw = "urlId" in kw && (null === (ww = Jw.current) || void 0 === ww ? void 0 : ww.urlId) === kw.urlId && rw.current === Rw;
        if (Pw && Iw.current) return;
        const Uw = Pw ? null : dw.c.peek(Rw, kw);
        let Fw = !1;
        const Dw = ww => "loaded" === ww.status && (ww.playerKey === Gw || "urlId" in kw && ww.profile.urlId === kw.urlId);
        return Uw ? (rw.current = Rw, Iw.current = !1, PP({
          status: "loaded",
          profile: Uw,
          playerKey: Gw
        }), dw.c.invalidate(kw)) : PP((ww => Dw(ww) ? ww : {
          status: "loading"
        })), async function(ww, Pw) {
          if ("lowerCaseName" in Pw && Pw.lowerCaseName.length > ow.h) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Kw.e.getPlayerProfile(ww, Pw, ew)
            }
          } catch (Uw) {
            return (0, tw.e)(Uw) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", Uw), {
              status: "failed"
            })
          }
        }(Rw, kw).then((ww => {
          Fw || ("loaded" === ww.status && (rw.current = Rw, Iw.current = !0), PP((Pw => "failed" === ww.status && Dw(Pw) ? Pw : {
            ...ww,
            playerKey: Gw
          })))
        })), () => {
          Fw = !0
        }
      }), [Ow, Gw, Rw, UP]);
      const uP = "loading" === wP.status || wP.playerKey === Gw || "loaded" === wP.status && !!kw && "urlId" in kw && wP.profile.urlId === kw.urlId ? wP : {
          status: "loading"
        },
        jP = "loaded" === uP.status ? uP.profile : null,
        pP = "loading" === uP.status ? null : function(ww) {
          if ("loaded" === ww.status) {
            const {
              profile: Pw
            } = ww;
            return (0, Lw.P)({
              urlId: Pw.urlId,
              name: Pw.player.name,
              ranks: Pw.player.ranks,
              socialLinks: Pw.socialLinks
            })
          }
          return "notFound" === ww.status ? (0, Lw.X)() : null
        }(uP),
        oP = null !== jP && void 0 !== jP && jP.urlId ? (0, uw.j)({
          urlId: jP.urlId,
          name: jP.player.name
        }) : null;
      (0, hw.f)(oP);
      const KP = null !== jP && void 0 !== jP && jP.player.cosmetics.profileEffect ? qw.i[jP.player.cosmetics.profileEffect] : void 0,
        tP = null !== jP && !Ow && Rw.getPlayerName().toLowerCase() === jP.player.name.toLowerCase(),
        eP = (0, vP.d)(null === jP || void 0 === jP ? void 0 : jP.player.name),
        QP = tP && Rw.playerHasRank("youtuber");
      Jw.current = jP;
      const hP = (0, Fw.useCallback)((() => {
          if (!kw) return Promise.resolve(!1);
          dw.c.invalidate(kw);
          const ww = dw.c.get(Rw, kw).then((Pw => {
            const Uw = Xw.current;
            return Uw && Uw !== ww ? Uw : yw.current === Gw && (Iw.current = !0, PP({
              status: "loaded",
              profile: Pw,
              playerKey: Gw
            }), !0)
          })).catch((Pw => {
            console.error("Failed to refresh user profile", Pw);
            const Uw = Xw.current;
            return !(!Uw || Uw === ww) && Uw
          }));
          return Xw.current = ww, ww
        }), [Gw, Rw]),
        EP = (0, Fw.useMemo)((() => function(ww) {
          return null !== ww && void 0 !== ww && ww.privacy ? ww.privacy : void 0 === (null === ww || void 0 === ww ? void 0 : ww.playDaysVisibility) ? null : {
            playDays: ww.playDaysVisibility
          }
        }(jP)), [jP]),
        ZP = (0, iP.g)(Rw, tP ? iP.f : eP && null !== (ww = null === jP || void 0 === jP ? void 0 : jP.urlId) && void 0 !== ww ? ww : null),
        gP = ZP.refetch,
        WP = (0, Fw.useCallback)((ww => ("playDays" !== ww && "timePlayed" !== ww || gP(), hP())), [hP, gP]),
        {
          privacy: nP,
          setVisibility: sP
        } = function(ww, Pw, Uw, Dw) {
          const {
            picks: uw,
            setPick: jw
          } = (0, YP.e)(ww, Pw, SP, Dw, "Failed to set profile visibility");
          return {
            privacy: (0, Fw.useMemo)((() => null === Uw ? null : {
              ...Uw,
              ...uw
            }), [Uw, uw]),
            setVisibility: jw
          }
        }(Rw, null !== (Pw = null === jP || void 0 === jP ? void 0 : jP.player.name) && void 0 !== Pw ? Pw : null, EP, WP),
        aP = (0, Fw.useCallback)((ww => {
          sP("playDays", ww)
        }), [sP]),
        AP = function(ww) {
          const {
            userContext: Pw,
            isUserContextUpdating: Uw
          } = (0, Ew.b)(), Fw = (0, IP.j)({
            enabled: ww && !Uw
          });
          return ww && null !== Fw ? Pw.isLoggedIn() ? Fw.length > 0 ? "quiet" : yP.featureFlags.useLogin ? "quietSignOutOnly" : null : Fw.length > 0 ? "prominent" : null : null
        }(tP),
        {
          isEditingName: lP,
          startEditingName: HP,
          stopEditingName: qP,
          onOwnNameChanged: MP
        } = function(ww, Pw, Uw, Dw) {
          const jw = (0, Aw.useNavigatePreserveSearch)(),
            [pw, ow] = (0, Fw.useState)(!1),
            Lw = (0, Fw.useRef)(null);
          return (0, Fw.useEffect)((() => {
            ow(!1)
          }), [ww]), {
            isEditingName: pw,
            startEditingName: (0, Fw.useCallback)((ww => {
              Lw.current = ww, ow(!0)
            }), []),
            stopEditingName: (0, Fw.useCallback)((() => {
              ow(!1)
            }), []),
            onOwnNameChanged: (0, Fw.useCallback)((ww => {
              var Fw;
              const pw = Lw.current;
              Lw.current = null;
              const Kw = null !== pw && (null === (Fw = Pw.current) || void 0 === Fw ? void 0 : Fw.player.name) === pw.player.name && Pw.current.urlId === pw.urlId;
              (0, wU.unstable_batchedUpdates)((() => {
                ow(!1), Kw && pw.urlId && Uw((Pw => "loaded" !== Pw.status || Pw.profile.urlId !== pw.urlId ? Pw : {
                  ...Pw,
                  profile: {
                    ...Pw.profile,
                    player: {
                      ...Pw.profile.player,
                      name: ww
                    }
                  }
                }))
              })), Kw && (pw.urlId ? Dw() : jw((0, uw.j)({
                name: ww
              }), {
                replace: !0
              }))
            }), [Dw, Pw, Uw])
          }
        }(Gw, Jw, PP, hP);
      ! function(ww, Pw, Uw, Dw, jw) {
        const pw = (0, Aw.useNavigatePreserveSearch)(),
          ow = (0, Fw.useRef)(null);
        (0, Fw.useEffect)((() => {
          if (jw || !ww) return;
          if (Pw) return void(ow.current = {
            playerKey: Uw,
            userContext: Dw
          });
          const Fw = ow.current;
          if (ow.current = null, (null === Fw || void 0 === Fw ? void 0 : Fw.playerKey) !== Uw || Fw.userContext === Dw) return;
          const Lw = Dw.getPlayerName();
          Lw ? pw((0, uw.j)({
            name: Lw
          }), {
            replace: !0
          }) : (0, Aw.navigateToHomePage)()
        }), [jw, ww, Pw, Uw, Dw])
      }(jP, tP, Gw, Rw, Ow), (0, RP.e)((() => {
        lP ? qP() : DP()
      })), (0, Vw.j)(tP ? jP : null, Rw, hP);
      const mP = function(ww, Pw, Uw) {
        const Dw = (0, Fw.useCallback)((() => {
          var ww;
          const Fw = Pw.current;
          return !(!Fw || null === (ww = Uw.current) || void 0 === ww || !ww.isReady()) && (Uw.current.setAllCosmetics(Fw.player.cosmetics), !0)
        }), [Pw, Uw]);
        return (0, Fw.useEffect)((() => {
          if (!ww) return;
          let Pw, Uw = !1;
          const Fw = () => {
            Uw || Dw() || (Pw = setTimeout(Fw, 100))
          };
          return Fw(), () => {
            Uw = !0, clearTimeout(Pw)
          }
        }), [ww, Dw]), Dw
      }(jP, Jw, Tw);
      return (0, zw.jsxs)("div", {
        className: mw()("PlayerProfile", {
          PlayerProfilePortrait: fw
        }),
        children: [pP && (0, zw.jsx)(pw.b, {
          meta: pP
        }), (0, zw.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [KP && (0, zw.jsx)(KP, {}), !KP && (0, zw.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${bw.current})`
            }
          })]
        }), (0, zw.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, zw.jsx)(aw.b, {
            onClick: DP,
            children: Mw("general:back")
          }), jP && !Ow && !tP && yP.featureFlags.useSocialFeatures && (0, zw.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, zw.jsx)(CP.e, {
              playerName: jP.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === uP.status && (0, zw.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, zw.jsx)(sw.d, {})
        }), ("notFound" === uP.status || "failed" === uP.status) && (0, zw.jsx)(Yw, {
          status: uP.status,
          shownName: null !== Sw && void 0 !== Sw ? Sw : Bw,
          onRetry: () => {
            FP((ww => ww + 1))
          }
        }), jP && (0, zw.jsxs)("div", {
          className: mw()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== UU
          }),
          children: [(0, zw.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [tP && (0, zw.jsx)(TP, {
              profile: jP,
              isEditing: lP,
              onEdit: () => {
                HP(jP)
              },
              onClose: qP,
              onRenamed: MP
            }), !tP && (0, zw.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, zw.jsx)(Zw.d, {
                text: (0, Ww.v)(jP.player.ranks, jP.player.name, jP.player.nameColour),
                friendBadgeFor: eP ? jP.player.name : void 0
              })
            }), (0, zw.jsx)("div", {
              className: mw()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (Uw = jP.player.cosmetics.back) && void 0 !== Uw ? Uw : "back_none")
              }),
              children: (0, zw.jsx)(lw.c, {
                ref: Tw,
                loadingOutfit: jP.player.cosmetics,
                onReady: () => {
                  mP()
                }
              })
            }), tP && (0, zw.jsx)(rP, {
              previewRef: Tw,
              onClosed: () => {
                hP()
              }
            })]
          }), (0, zw.jsxs)("div", {
            className: "PlayerProfileRight",
            children: ["prominent" === AP && (0, zw.jsx)(bP, {
              mode: "prominent"
            }), (0, zw.jsx)(xw, {
              profile: jP
            }), (0, zw.jsx)(LP, {
              profileTags: jP.profileTags
            }), tP && (0, zw.jsx)(zP, {}), void 0 !== jP.playDays && (0, zw.jsx)(Nw, {
              playDays: jP.playDays,
              hidden: !0 === jP.playDaysHidden,
              extraPlayedDay: tP && void 0 !== jP.playDaysVisibility ? (0, kP.e)(jP.player.name) : null,
              visibility: null !== (nw = null === nP || void 0 === nP ? void 0 : nP.playDays) && void 0 !== nw ? nw : null,
              onVisibilityChange: aP,
              userContext: Rw,
              ownStreak: tP ? jP : null,
              streakSaveWaitMs: tP && null !== (Hw = jP.streakSaveWaitMs) && void 0 !== Hw ? Hw : 0,
              lastInGameDays: tP ? (0, kP.c)(jP.player.name) : null,
              onStreakSaved: hP
            }, jP.player.name), UU && (0, zw.jsx)(Fw.Suspense, {
              fallback: null,
              children: (0, zw.jsx)(UU, {
                player: jP.player,
                isOwnProfile: tP
              })
            }), (jP.socialLinks.length > 0 || QP) && (0, zw.jsx)(Cw.d, {
              socialLinks: jP.socialLinks,
              editable: QP,
              userContext: Rw,
              onLinksUpdated: hP
            }), (0, zw.jsx)(vw, {
              releasedGames: jP.releasedGames
            }), ZP.feed && (0, zw.jsx)(Fw.Suspense, {
              fallback: null,
              children: (0, zw.jsx)(FU, {
                feed: ZP.feed
              })
            }), ("quiet" === AP || "quietSignOutOnly" === AP) && (0, zw.jsx)(bP, {
              mode: AP
            }), tP && void 0 !== jP.privacy && null !== nP && (0, zw.jsx)(dP, {
              privacy: nP,
              setVisibility: sP,
              feedPrivacy: ZP.privacy,
              setFeedPrivacy: ZP.setPrivacy
            })]
          })]
        })]
      })
    }
  },
  38372: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => gw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(7082),
      jw = Uw(1527),
      pw = Uw(1853),
      ow = Uw(1943),
      Lw = Uw(1998),
      Kw = Uw(1813),
      tw = Uw(4470),
      ew = Uw(1597),
      Qw = Uw(1428);
    const hw = {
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

    function Ew(ww) {
      let {
        platform: Pw
      } = ww;
      const Uw = "youtube" === Pw;
      return (0, Qw.jsxs)("span", {
        className: Dw()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Uw
        }),
        children: [Uw && (0, Qw.jsx)(tw.b, {
          variant: "white"
        }), !Uw && (0, Qw.jsx)(pw.b, {
          name: hw[Pw].icon,
          kit: "brands"
        })]
      })
    }

    function Zw(ww) {
      let {
        platform: Pw,
        link: Uw,
        editable: Fw,
        userContext: Dw,
        onLinksUpdated: tw
      } = ww;
      const {
        t: Zw
      } = (0, jw.F)(), gw = hw[Pw];
      if (!Uw && !Fw) return null;

      function Ww() {
        var ww;
        if (!Dw || !tw) return;
        Kw.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: gw.name
            }
          },
          prefixText: uw.q[Pw],
          placeholderText: "playBloxd",
          initialValue: null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.handle) && void 0 !== ww ? ww : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Uw ? "general:remove" : void 0
        }).getResult().then((async ww => {
          if ("notificationTornDown" !== ww && null !== ww) try {
            "submit" === ww.type ? await Lw.e.setSocialLink(Dw, Pw, ww.value) : await Lw.e.clearSocialLink(Dw, Pw), tw()
          } catch (Uw) {
            console.error("Failed to update social link", Uw), Kw.NotificationProvider.showAlertPopup({
              title: Uw.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Uw) {
        const ww = `@${Uw.handle}`;
        return (0, Qw.jsxs)(ew.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": gw.color
          },
          href: Uw.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Qw.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Qw.jsx)(Ew, {
              platform: Pw
            }), (0, Qw.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Qw.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ww
              })
            })]
          }), Fw && (0, Qw.jsx)(ew.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, ow.ib)({
              stopPropagation: !0
            }),
            onClick: ww => {
              ww.stopPropagation(), ww.preventDefault(), Ww()
            },
            children: (0, Qw.jsx)(pw.b, {
              name: "pen-to-square"
            })
          }), !Fw && (0, Qw.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Qw.jsx)(pw.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Qw.jsxs)(ew.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": gw.color
        },
        ...(0, ow.ib)(),
        onClick: () => {
          Ww()
        },
        children: [(0, Qw.jsx)(Ew, {
          platform: Pw
        }), (0, Qw.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Qw.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: gw.name
          }), (0, Qw.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Zw("homePage:profileSocialLinkAdd")
          })]
        }), (0, Qw.jsx)(ew.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Qw.jsx)(pw.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function gw(ww) {
      let {
        socialLinks: Pw,
        editable: Uw = !1,
        userContext: Fw,
        onLinksUpdated: Dw
      } = ww;
      if (!Uw && 0 === Pw.length) return null;
      const jw = new Map(Pw.map((ww => [ww.platform, ww]))),
        pw = Uw ? uw.p : Pw.map((ww => ww.platform));
      return (0, Qw.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Qw.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: pw.map((ww => (0, Qw.jsx)(Zw, {
            platform: ww,
            link: jw.get(ww),
            editable: Uw,
            userContext: Fw,
            onLinksUpdated: Dw
          }, ww)))
        })
      })
    }
  },
  9538: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      f: () => pw,
      g: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(1998),
      uw = Uw(9545);

    function jw() {
      return Uw.e(178).then((() => Uw(43605)))
    }
    const pw = "own";

    function ow(ww, Pw, Uw) {
      return Dw.e.setFriendsFeedPrivacy(ww, Pw, Uw)
    }

    function Lw(ww, Pw) {
      var Uw;
      const [Lw, Kw] = (0, Fw.useState)(null), [tw, ew] = (0, Fw.useState)(null), Qw = (0, Fw.useRef)({
        userContext: ww,
        target: Pw
      });
      Qw.current = {
        userContext: ww,
        target: Pw
      };
      const hw = (0, Fw.useRef)(0),
        Ew = (0, Fw.useCallback)(((ww, Pw) => {
          const Uw = () => Qw.current.userContext === ww && Qw.current.target === Pw;
          if (!Uw()) return Promise.resolve(!1);
          const Fw = ++hw.current;
          return ew(null), Dw.e.getFriendsFeed(ww, Pw === pw ? null : Pw).then((Dw => {
            if (Fw !== hw.current || !Uw()) return !1;
            const uw = null === Dw.ffEntries ? null : {
              entries: Dw.ffEntries,
              players: Dw.ffPlayers,
              isOwn: Pw === pw,
              viewerName: ww.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Kw({
              userContext: ww,
              target: Pw,
              feed: uw,
              privacy: Dw.ffPrivacy
            }), ew(null), !0
          }), (Dw => (console.error("Failed to get the friends feed", Dw), Fw === hw.current && Uw() && ew({
            userContext: ww,
            target: Pw
          }), !1)))
        }), []),
        Zw = (0, Fw.useCallback)((() => {
          hw.current++
        }), []),
        gw = (0, Fw.useCallback)((() => null === Pw ? Promise.resolve(!1) : Ew(ww, Pw)), [ww, Pw, Ew]),
        {
          picks: Ww,
          setPick: nw
        } = (0, uw.e)(ww, Pw, ow, gw, "Failed to set friends feed privacy");
      (0, Fw.useEffect)((() => {
        if (null !== Pw) return jw(), Ew(ww, Pw), Zw
      }), [ww, Pw, Ew, Zw]);
      const sw = (null === Lw || void 0 === Lw ? void 0 : Lw.target) === Pw && Lw.userContext === ww ? Lw : null,
        aw = (0, Fw.useMemo)((() => null !== sw && void 0 !== sw && sw.privacy ? {
          ...sw.privacy,
          ...Ww
        } : null), [sw, Ww]);
      let Aw = "waiting";
      return sw ? Aw = "answered" : (null === tw || void 0 === tw ? void 0 : tw.target) === Pw && tw.userContext === ww && (Aw = "failed"), {
        feed: null !== (Uw = null === sw || void 0 === sw ? void 0 : sw.feed) && void 0 !== Uw ? Uw : null,
        privacy: aw,
        answer: Aw,
        setPrivacy: nw,
        refetch: gw
      }
    }
  },
  9545: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(76),
      Dw = Uw(1813);

    function uw(ww, Pw, Uw) {
      const Fw = {
        ...ww
      };
      return Fw[Pw] = Uw, Fw
    }

    function jw(ww, Pw, Uw, jw, pw) {
      const [ow, Lw] = (0, Fw.useState)(null), [Kw, tw] = (0, Fw.useState)(Pw);
      Kw !== Pw && (tw(Pw), Lw(null));
      const ew = (0, Fw.useRef)({}),
        Qw = (0, Fw.useRef)(0),
        hw = (0, Fw.useRef)(null),
        Ew = (0, Fw.useRef)({}),
        Zw = (0, Fw.useRef)(!0);
      (0, Fw.useEffect)((() => (Zw.current = !0, () => {
        Zw.current = !1
      })), []);
      const gw = (0, Fw.useCallback)(((ww, Pw, Uw) => {
          Lw((Fw => {
            const Dw = (null === Fw || void 0 === Fw ? void 0 : Fw.userContext) === ww ? Fw.bySection : {};
            return {
              userContext: ww,
              bySection: uw(Dw, Pw, Uw)
            }
          }))
        }), []),
        Ww = (0, Fw.useCallback)(((Pw, Fw) => {
          var ow;
          const Lw = ++Qw.current;
          ew.current[Pw] = Lw, gw(ww, Pw, Fw);
          const Kw = () => ew.current[Pw] === Lw;
          Ew.current[Pw] = (null !== (ow = Ew.current[Pw]) && void 0 !== ow ? ow : Promise.resolve()).then((() => Uw(ww, Pw, Fw))).then((() => {
            var Uw;
            const Dw = (null === (Uw = hw.current) || void 0 === Uw ? void 0 : Uw.userContext) === ww ? hw.current.bySection : {};
            hw.current = {
              userContext: ww,
              bySection: uw(Dw, Pw, Fw)
            }, Kw() && jw(Pw)
          }), (Uw => {
            if (console.error(pw, Pw, Uw), Kw()) {
              if (Zw.current) {
                gw(ww, Pw, (() => {
                  var Uw;
                  return (null === (Uw = hw.current) || void 0 === Uw ? void 0 : Uw.userContext) === ww ? hw.current.bySection[Pw] : void 0
                })());
                const Fw = null === Uw || void 0 === Uw ? void 0 : Uw.errorMessageForUser;
                Dw.NotificationProvider.showAlertPopup({
                  title: null !== Fw && void 0 !== Fw ? Fw : "general:error",
                  confirmText: "general:ok"
                })
              }
              jw(Pw).then((Uw => {
                Uw && Zw.current && Kw() && gw(ww, Pw, void 0)
              }))
            }
          }))
        }), [ww, Uw, jw, pw, gw]);
      return {
        picks: (0, Fw.useMemo)((() => {
          const Pw = {},
            Uw = (null === ow || void 0 === ow ? void 0 : ow.userContext) === ww ? ow.bySection : {};
          for (const ww of Object.keys(Uw)) {
            const Fw = Uw[ww];
            void 0 !== Fw && (Pw[ww] = Fw)
          }
          return Pw
        }), [ow, ww]),
        setPick: Ww
      }
    }
  },
  38956: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      f: () => jw
    });
    var Fw = Uw(2629),
      Dw = Uw(1998);
    const uw = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(ww, Pw) {
        ww !== this.userContext && this.sendHeld(), this.userContext = ww;
        for (const [Fw, Dw] of Pw) this.pending.set(Fw, Dw);
        if (null !== this.timer) return;
        const Uw = this.lastSentAt + 1100 - Date.now();
        Uw <= 0 ? this.send(ww) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Uw), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ww) {
        const Pw = Array.from(this.pending, (ww => {
          let [Pw, Uw] = ww;
          return {
            jw: Pw,
            pw: Uw
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Uw = this.heldWaiters;
        this.heldWaiters = [];
        const Fw = Dw.e.updateCosmetics(ww, Pw).then((() => !0), (ww => (console.error("Failed to update cosmetics", ww), !1))),
          uw = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([uw, Fw]).then((ww => {
          let [Pw, Uw] = ww;
          return this.sendsInFlight--, Pw && Uw
        })), this.inFlight.then((ww => {
          for (const Pw of Uw) Pw(ww)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ww => {
          this.heldWaiters.push(ww)
        }))
      }
    };

    function jw() {
      return uw.whenSaved()
    }

    function pw(ww, Pw) {
      for (const [Uw, Fw] of Pw) ww.setPlayerCosmetics(Uw, Fw);
      if (null === Fw.gameBridge.latest("connectedGame").websocketUrl) uw.save(ww, Pw);
      else
        for (const [Uw, Dw] of Pw) Fw.gameBridge.send("updateMyCosmetic", {
          jw: Uw,
          pw: Dw
        })
    }
  },
  38339: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ww,
      i: () => Lw,
      m: () => Ew,
      p: () => hw
    });
    var Fw = Uw(776),
      Dw = Uw(1591),
      uw = Uw(1538),
      jw = Uw(1462),
      pw = Uw(2355);
    const ow = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Lw(ww) {
      return ow[ww]
    }

    function Kw(ww) {
      return (0, pw.d)(ww) ? "outdated" : ww instanceof Fw.d ? 429 === ww.httpCode ? "busy" : "server" : "offline"
    }

    function tw(ww, Pw, Uw) {
      return (0, jw.postJsonWithMetricsCookiesAndJsonResponse)(`${uw.clientSideServerUrls.indexUrl}${Pw}`, Uw, {
        retries: 3
      }, ww.getMetricsCookies()).catch((ww => (console.error("Bad response from the server when trying to change name:", Pw, ww), {
        outcome: "failed",
        failure: Kw(ww)
      })))
    }

    function ew(ww) {
      return "outcome" in ww && "failed" === ww.outcome
    }

    function Qw(ww) {
      return console.error("Error when trying to get with new name from DB", ww), {
        outcome: "refused",
        message: ww
      }
    }
    async function hw(ww) {
      const Pw = await tw(ww, "/index/name/random", {});
      return ew(Pw) ? Pw : "err" in Pw ? Qw(Pw.err) : (ww.setPlayerName(Pw.name), {
        outcome: "changed",
        name: Pw.name
      })
    }
    async function Ew(ww, Pw) {
      const Uw = await tw(ww, "/index/name/update", {
        name: Pw
      });
      return ew(Uw) ? Uw : "err" in Uw ? Qw(Uw.err) : Uw.nameExists ? {
        outcome: "taken"
      } : (ww.setPlayerName(Pw), {
        outcome: "changed",
        name: Pw
      })
    }

    function Zw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Fw = 1 === Pw ? 1 : 10 ** (Pw - 1),
        uw = String(Fw + Math.floor(Uw() * (10 ** Pw - Fw)));
      return `${ww.slice(0,Dw.h-Pw)}${uw}`
    }
    const gw = [1, 2, 3, 4];
    async function Ww(ww, Pw) {
      const Uw = await Ew(ww, Pw);
      if ("taken" !== Uw.outcome) return Uw;
      for (const Fw of gw) {
        const Uw = Zw(Pw, Fw),
          Dw = await Ew(ww, Uw);
        if ("taken" !== Dw.outcome) return Dw
      }
      return {
        outcome: "taken"
      }
    }
  },
  9530: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      h: () => Dw,
      k: () => uw
    });
    const Fw = 3,
      Dw = ["gameAndTime", "gameOnly", "hidden"],
      uw = ["shown", "hidden"]
  },
  9491: () => {},
  9498: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);