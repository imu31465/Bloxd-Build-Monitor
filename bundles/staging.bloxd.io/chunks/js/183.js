export const id = 183;
export const ids = [183];
export const modules = {
  9919: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      f: () => ck
    });
    var rk = jk(5e3),
      Yk = jk(4070),
      Qk = jk(5147),
      wk = jk(1413);

    function Tk(kk) {
      let {
        item: Rk
      } = kk;
      if ("giftVoucher" === Rk.kind) {
        const kk = (0, rk.c)(Rk.pack);
        return null === kk ? null : (0, wk.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: kk,
          alt: "",
          draggable: !1
        })
      }
      const jk = function(kk) {
        switch (kk.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: kk.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: kk.currency, amount: kk.amount
            };
          default:
            return null
        }
      }(Rk);
      return null === jk ? null : (0, wk.jsx)(Qk.b, {
        reward: jk
      })
    }

    function ck(kk, Rk) {
      switch (kk.kind) {
        case "giftVoucher":
          return {
            title: (0, Yk.e)(kk.pack), detail: Rk("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: Rk("metaInventory:xpBoostTitle", {
              multiplier: kk.multiplier
            }), detail: Rk("metaInventory:xpBoostDetail", {
              minutes: kk.minutes
            })
          };
        case "gameGold":
          return {
            title: Rk(`metaInventory:goldTitle_${kk.currency}`, {
              amount: kk.amount
            }), detail: Rk(`metaInventory:goldArrives_${kk.currency}`)
          }
      }
    }
  },
  9923: (kk, Rk, jk) => {
    function rk(kk) {
      switch (kk.kind) {
        case "giftVoucher":
          return `voucher:${kk.pack}`;
        case "xpBoost":
          return `boost:${kk.multiplier}:${kk.minutes}`;
        case "gameGold":
          return `gold:${kk.currency}:${kk.amount}`
      }
    }

    function Yk(kk) {
      const Rk = new Map;
      for (const Yk of kk) {
        var jk;
        const kk = rk(Yk);
        Rk.set(kk, [...null !== (jk = Rk.get(kk)) && void 0 !== jk ? jk : [], Yk])
      }
      return [...Rk.entries()].map((kk => {
        let [Rk, jk] = kk;
        return {
          key: Rk,
          items: [...jk].sort(((kk, Rk) => {
            var jk, rk;
            return (null !== (jk = kk.expiresAt) && void 0 !== jk ? jk : 1 / 0) - (null !== (rk = Rk.expiresAt) && void 0 !== rk ? rk : 1 / 0) || kk.createdAt - Rk.createdAt
          }))
        }
      }))
    }
    jk.d(Rk, {
      b: () => Yk
    })
  },
  38939: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ek
    });
    var rk = jk(76),
      Yk = jk(1593),
      Qk = jk(1528),
      wk = jk(117),
      Tk = jk(38943),
      ck = jk(1454),
      yk = jk(1970),
      Uk = jk(2307),
      Ak = jk(1867),
      Ck = jk(1413);

    function Ek(kk) {
      var Rk;
      let {
        onRenamed: jk,
        passEscape: Ek = !1,
        autoFocus: Gk = !1
      } = kk;
      const {
        t: Lk
      } = (0, Qk.D)(), {
        userContext: Dk
      } = (0, ck.d)(), [bk, Bk] = (0, rk.useState)(null !== (Rk = Dk.getPlayerName()) && void 0 !== Rk ? Rk : ""), [Ik, dk] = (0, rk.useState)(null), [lk, Sk] = (0, rk.useState)(!1), qk = (0, rk.useRef)(null), nk = (0, rk.useRef)(jk);
      nk.current = jk;
      const Kk = (0, rk.useRef)(!0);

      function ak(kk) {
        kk !== bk && ((0, Yk.m)(kk) ? (kk = (0, Yk.o)(kk), dk(Lk("homePage:nameCharacters"))) : dk(null), qk.current && (qk.current.value = kk), Bk(kk))
      }
      return (0, rk.useEffect)((() => (Kk.current = !0, () => {
        Kk.current = !1
      })), []), (0, rk.useEffect)((() => {
        var kk;
        Bk(null !== (kk = Dk.getPlayerName()) && void 0 !== kk ? kk : "")
      }), [Dk]), (0, rk.useEffect)((() => {
        var kk;
        Gk && (null === (kk = qk.current) || void 0 === kk || kk.focus())
      }), []), (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, Ck.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [wk.featureFlags.canChangeName && (0, Ck.jsx)(Uk.d, {
              className: "EnterName",
              placeholderText: Lk("homePage:enterName"),
              maxLength: Yk.i,
              defaultValue: bk,
              onValueChange: kk => {
                ak(kk)
              },
              forcedText: lk || !wk.featureFlags.canChangeName ? bk : null,
              blurOnEnter: !0,
              passEscape: Ek,
              domRef: qk
            }), (0, Ck.jsx)(yk.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                ak((0, Yk.g)())
              },
              children: (0, Ck.jsx)(Ak.e, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !wk.featureFlags.canChangeName && (0, Ck.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Yk.d)(bk, !wk.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, Ck.jsx)(yk.d, {
            className: "ChooseNameButton",
            disabled: lk || bk === Dk.getPlayerName(),
            onClick: () => {
              bk.length < Yk.j ? dk(Lk("homePage:changeNameMinLengthError", {
                length: Yk.j
              })) : bk.length > Yk.i ? dk(Lk("homePage:changeNameMaxLengthError", {
                length: Yk.i
              })) : (Sk(!0), dk(null), (0, Tk.l)(Dk, bk).then((kk => {
                var Rk;
                "changed" === kk.outcome && (null === (Rk = nk.current) || void 0 === Rk || Rk.call(nk, kk.name));
                Kk.current && (Sk(!1), "taken" === kk.outcome ? dk(Lk("homePage:nameTaken")) : "refused" === kk.outcome ? dk(kk.message) : "failed" === kk.outcome && dk(Lk((0, Tk.i)(kk.failure))))
              })))
            },
            children: Lk("general:choose")
          })]
        }), Ik && (0, Ck.jsx)("div", {
          className: "ChooseAccNameError",
          children: Ik
        })]
      })
    }
  },
  38932: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      e: () => Uk
    });
    var rk = jk(1528),
      Yk = jk(117),
      Qk = jk(7279),
      wk = jk(1454),
      Tk = jk(1970),
      ck = jk(1867),
      yk = jk(1413);

    function Uk(kk) {
      return Yk.featureFlags.useLogin && (null !== kk.loggedInInfo || kk.isLoggedIn())
    }

    function Ak(kk) {
      let {
        className: Rk
      } = kk;
      const {
        t: jk
      } = (0, rk.D)(), {
        userContext: Yk
      } = (0, wk.d)();
      return Uk(Yk) ? (0, yk.jsxs)(Tk.T, {
        onClick: () => {
          (0, Qk.f)(Yk.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Yk.type
        },
        className: Rk,
        children: [(0, yk.jsx)(ck.e, {
          name: "right-from-bracket"
        }), jk("auth:signOut")]
      }) : null
    }
  },
  41847: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => rj
    });
    var rk = jk(76),
      Yk = jk(2044),
      Qk = jk(787),
      wk = jk(472),
      Tk = jk(2152),
      ck = jk(1593),
      yk = jk(2069),
      Uk = jk(2015),
      Ak = jk(5487);
    const Ck = {
      retries: 2,
      minTimeout: 2e3
    };
    var Ek = jk(1445),
      Gk = jk(2149),
      Lk = jk(9916),
      Dk = jk(1454),
      bk = jk(2571),
      Bk = jk(1528),
      Ik = jk(446),
      dk = jk(4494),
      lk = jk(1982),
      Sk = jk(6591),
      qk = jk(2034),
      nk = jk(4895),
      Kk = jk(4955),
      ak = jk(9901),
      pk = jk(4076),
      zk = jk(1383),
      Fk = jk.n(zk),
      Hk = jk(1867),
      Zk = jk(1970),
      tk = jk(1413);

    function Xk(kk) {
      let {
        status: Rk,
        shownName: jk,
        onRetry: rk
      } = kk;
      const {
        t: Yk
      } = (0, Bk.D)();
      return (0, tk.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, tk.jsx)(Hk.e, {
          name: "face-dizzy"
        }), (0, tk.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === Rk ? Yk("socialBar:playerNotFound", {
            playerName: jk
          }) : Yk("playerProfile:loadFailed")
        }), "failed" === Rk && (0, tk.jsx)(Zk.d, {
          onClick: rk,
          children: Yk("general:tryAgain")
        })]
      })
    }
    var xk = jk(1606);

    function Jk(kk) {
      let {
        icon: Rk,
        label: jk,
        value: rk,
        tone: Yk
      } = kk;
      return (0, tk.jsxs)(xk.b, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${Yk}`,
        children: [(0, tk.jsx)(Hk.e, {
          name: Rk,
          className: "PlayerProfileStatIcon"
        }), (0, tk.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, tk.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: jk
          }), (0, tk.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: rk
          })]
        })]
      })
    }
    var Nk = jk(5110);

    function vk(kk) {
      var Rk;
      let {
        profile: jk
      } = kk;
      const {
        t: rk,
        selectedLanguage: Yk
      } = (0, Bk.D)();
      let Qk = rk("homePage:profileUnknown");
      if (jk.lastOnline) {
        const kk = (0, Bk.n)(Yk.code, "homePage:profileTimeAgo");
        Qk = rk("homePage:profileTimeAgo", {
          time: (0, wk.ab)(kk, jk.lastOnline, Date.now())
        })
      }
      let Tk = rk("homePage:profileUnknown");
      jk.accountCreatedAt && (Tk = new Date(jk.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const ck = null !== (Rk = jk.matchesPlayed) && void 0 !== Rk ? Rk : 0;
      return (0, tk.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== jk.timePlayedHidden && (0, tk.jsx)(Jk, {
          tone: "indigo",
          icon: "hourglass",
          label: rk("homePage:profileTimePlayed"),
          value: (0, Nk.b)(jk.totalPlayMinutes)
        }), (0, tk.jsx)(Jk, {
          tone: "teal",
          icon: "wifi",
          label: rk("homePage:profileLastOnline"),
          value: Qk
        }), (0, tk.jsx)(Jk, {
          tone: "pink",
          icon: "calendar",
          label: rk("homePage:profileJoined"),
          value: Tk
        }), ck > 0 && (0, tk.jsx)(Jk, {
          tone: "orange",
          icon: "swords",
          label: rk("homePage:profileMatchesPlayed"),
          value: ck.toLocaleString()
        })]
      })
    }
    var fk = jk(6534);

    function ik(kk) {
      let {
        releasedGames: Rk
      } = kk;
      const {
        t: jk
      } = (0, Bk.D)();
      return (0, tk.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, tk.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: jk("homePage:profileReleasedGames")
        }), 0 === Rk.length && (0, tk.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: jk("homePage:profileNoReleasedGames")
        }), Rk.length > 0 && (0, tk.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: Rk.map((kk => (0, tk.jsx)(fk.e, {
            source: {
              type: "preview",
              preview: kk
            },
            gameWidth: "100%",
            useLongRatio: !0,
            hideFavourites: !0,
            entrySource: "other"
          }, kk.schematicId)))
        })]
      })
    }
    var Vk = jk(38951),
      sk = jk(6924);
    var uk = jk(5237),
      Pk = jk(1842),
      mk = jk(7007),
      hk = jk(7015),
      gk = jk(7003);

    function ek(kk, Rk, jk) {
      const rk = [];
      for (let Yk = jk - (0, sk.q)(jk); Yk + sk.b > Rk; Yk -= sk.b) {
        const Qk = [];
        for (let rk = Yk; rk < Yk + sk.b; rk++) Qk.push(rk < Rk || rk > jk ? null : {
          day: rk,
          played: kk.has(rk)
        });
        rk.push({
          start: Yk,
          days: Qk
        })
      }
      return rk
    }
    const Wk = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Ok(kk) {
      return kk instanceof HTMLElement && void 0 !== kk.dataset.day ? {
        element: kk,
        day: Number(kk.dataset.day)
      } : null
    }
    const Mk = (0, rk.memo)((function(kk) {
        var Rk, jk, Yk, Qk;
        let {
          playDays: Tk,
          hidden: ck,
          extraPlayedDay: yk,
          visibility: Uk,
          onVisibilityChange: Ak,
          userContext: Ck,
          ownStreak: Ek,
          streakSaveWaitMs: Gk,
          lastInGameDays: Lk,
          onStreakSaved: Dk
        } = kk;
        const {
          t: bk,
          selectedLanguage: Ik
        } = (0, Bk.D)(), [dk, lk] = (0, rk.useState)("last12Months"), [Sk, qk] = (0, rk.useState)(null), [nk, Kk] = (0, rk.useState)(null), {
          played: ak,
          lastDay: pk
        } = (0, rk.useMemo)((() => {
          const kk = new Set((0, sk.o)(Tk));
          return null !== yk && kk.add(yk), {
            played: kk,
            lastDay: Math.max((0, sk.l)(), ...kk)
          }
        }), [Tk, yk]), zk = (0, rk.useMemo)((() => new Set(null === Ek || void 0 === Ek ? void 0 : Ek.savedPlayDays)), [null === Ek || void 0 === Ek ? void 0 : Ek.savedPlayDays]), Hk = (0, rk.useMemo)((() => new Set(null === Ek || void 0 === Ek ? void 0 : Ek.frozenPlayDays)), [null === Ek || void 0 === Ek ? void 0 : Ek.frozenPlayDays]), Zk = null !== (Rk = null === Ek || void 0 === Ek ? void 0 : Ek.streakSavePrice) && void 0 !== Rk ? Rk : null, Xk = null !== (jk = null === Ek || void 0 === Ek ? void 0 : Ek.streakFreezePrice) && void 0 !== jk ? jk : null, Jk = null !== Zk, Nk = (0, rk.useMemo)((() => {
          if (!Jk) return null;
          const kk = function(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let rk = Rk - 1; rk >= Rk - jk; rk--)
              if (!kk.has(rk)) return kk.has(rk - 1) ? rk : null;
            return null
          }(new Set((0, sk.o)(Tk)), pk);
          return null !== kk && null !== Lk && kk >= Lk.first && kk <= Lk.last ? null : kk
        }), [Jk, Tk, pk, Lk]), vk = null !== Nk || null !== Xk, [fk, ik] = (0, rk.useState)(0), Vk = (0, rk.useMemo)((() => {
          var kk;
          const Rk = null === Lk ? null : null !== (kk = Lk.endedAt) && void 0 !== kk ? kk : Date.now(),
            jk = Math.max(Date.now() + Gk, null === Rk ? 0 : Rk + 3e5);
          return jk > Date.now() ? jk : null
        }), [Gk, Lk, Tk, fk]);
        (0, rk.useEffect)((() => {
          if (null === Vk || !vk) return;
          const kk = setTimeout((() => {
            Dk().finally((() => {
              ik((kk => kk + 1))
            }))
          }), Vk - Date.now());
          return () => {
            clearTimeout(kk)
          }
        }), [Vk, vk, Dk]);
        const Mk = (0, rk.useCallback)(((kk, Rk) => {
            Kk(null === kk ? null : {
              refusal: kk,
              day: Rk
            })
          }), []),
          [kR, RR] = (0, rk.useState)(null),
          jR = null === nk || null === Nk || nk.day !== Nk && "dayChanged" !== nk.refusal || "inGame" === nk.refusal && null === Vk ? null : nk.refusal,
          rR = (0, sk.t)(pk),
          {
            weeks: YR,
            daysPlayed: QR,
            streak: wR
          } = (0, rk.useMemo)((() => {
            const {
              first: kk,
              last: Rk
            } = (0, sk.k)(dk, pk);
            let jk = 0;
            for (const rk of ak) rk >= kk && rk <= Rk && !Hk.has(rk) && jk++;
            return {
              weeks: ek(ak, kk, Rk),
              daysPlayed: jk,
              streak: (0, sk.h)(ak, pk)
            }
          }), [ak, pk, dk, Hk]),
          TR = (0, rk.useMemo)((() => {
            const kk = [{
              value: "last12Months",
              label: bk("homePage:profileDaysPlayedLast12Months")
            }];
            for (let Rk = rR; Rk >= sk.e; Rk--) kk.push({
              value: String(Rk),
              label: String(Rk)
            });
            return kk
          }), [rR, bk]),
          cR = (0, rk.useMemo)((() => new Intl.DateTimeFormat(Ik.code, {
            month: "short",
            timeZone: "UTC"
          })), [Ik.code]),
          yR = (0, rk.useMemo)((() => sk.v.map((kk => ({
            value: kk,
            label: bk(Wk[kk])
          })))), [bk]),
          UR = (0, rk.useCallback)((kk => {
            if ("mouse" !== kk.pointerType) return;
            const Rk = Ok(kk.target),
              jk = kk.target === kk.currentTarget || kk.target instanceof HTMLElement && kk.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === Rk && jk || qk(Rk)
          }), []),
          AR = (0, rk.useCallback)((kk => {
            "mouse" === kk.pointerType && qk(null)
          }), []),
          CR = (0, rk.useCallback)((kk => {
            qk(Ok(kk.target))
          }), []),
          ER = (0, rk.useCallback)((() => {
            qk(null)
          }), []);
        return (0, tk.jsxs)(xk.b, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [ck && (0, tk.jsxs)(tk.Fragment, {
            children: [(0, tk.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: bk("homePage:profileDaysPlayed")
            }), (0, tk.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: bk("homePage:profileDaysPlayedHidden")
            })]
          }), !ck && (0, tk.jsxs)(tk.Fragment, {
            children: [(0, tk.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, tk.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === QR ? bk("homePage:profileDaysPlayedCountOne") : bk("homePage:profileDaysPlayedCount", {
                  count: QR.toLocaleString(Ik.code)
                })
              }), wR > 0 && (0, tk.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: bk("homePage:profileDaysPlayedStreak", {
                  count: wR.toLocaleString(Ik.code)
                })
              }), (null !== Zk || null !== Xk) && (0, tk.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== Nk && null !== Zk && (0, tk.jsx)(hk.e, {
                  day: Nk,
                  today: pk,
                  played: ak,
                  price: Zk,
                  disabled: null !== Vk,
                  userContext: Ck,
                  onSaved: Dk,
                  onError: Mk
                }), null !== Xk && (0, tk.jsx)(gk.d, {
                  held: null !== (Yk = null === Ek || void 0 === Ek ? void 0 : Ek.streakFreezes) && void 0 !== Yk ? Yk : 0,
                  price: Xk,
                  disabled: null !== Vk,
                  userContext: Ck,
                  onBought: Dk,
                  onError: RR
                })]
              }), (0, tk.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, tk.jsx)(uk.c, {
                  options: TR,
                  value: null !== (Qk = TR.find((kk => kk.value === String(dk)))) && void 0 !== Qk ? Qk : TR[0],
                  onChange: kk => {
                    qk(null), lk("last12Months" === kk.value ? "last12Months" : Number(kk.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Uk && (0, tk.jsx)(uk.c, {
                  options: yR,
                  value: Uk,
                  label: bk("homePage:profileVisibility"),
                  onChange: kk => {
                    kk.value !== Uk && Ak(kk.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, tk.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: UR,
              onPointerLeave: AR,
              onClick: CR,
              children: YR.map((kk => {
                let {
                  start: Rk,
                  days: jk
                } = kk;
                const rk = function(kk) {
                  for (const Rk of kk)
                    if (null !== Rk && 1 === new Date(Rk.day * wk.m).getUTCDate()) return Rk.day;
                  return null
                }(jk);
                return (0, tk.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, tk.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === rk ? null : cR.format(rk * wk.m)
                  }), jk.map(((kk, Rk) => (0, tk.jsx)("div", {
                    className: Fk()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === kk || void 0 === kk ? void 0 : kk.played,
                      PlayerProfilePlayGraphSaved: null !== kk && zk.has(kk.day),
                      PlayerProfilePlayGraphFrozen: null !== kk && Hk.has(kk.day),
                      PlayerProfilePlayGraphOutside: null === kk,
                      PlayerProfilePlayGraphShown: null !== kk && kk.day === (null === Sk || void 0 === Sk ? void 0 : Sk.day)
                    }),
                    "data-day": null === kk ? void 0 : kk.day
                  }, Rk)))]
                }, Rk)
              }))
            }), null !== Sk && (0, tk.jsx)(Pk.f, {
              reference: Sk.element,
              placement: "top",
              className: "",
              onPressOutside: ER,
              children: Hk.has(Sk.day) ? bk("streakSave:frozenDay", {
                day: (0, mk.e)(Ik.code, Sk.day)
              }) : zk.has(Sk.day) ? bk("streakSave:savedDay", {
                day: (0, mk.e)(Ik.code, Sk.day)
              }) : (0, mk.e)(Ik.code, Sk.day)
            }), null !== jR && (0, tk.jsx)(hk.h, {
              refusal: jR
            }), null === jR && null !== kR && (0, tk.jsx)(hk.h, {
              refusal: kR
            }), null === jR && null === kR && vk && null !== Vk && (0, tk.jsx)(hk.j, {})]
          })]
        })
      })),
      kR = {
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
      RR = (Object.keys(kR), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function jR(kk) {
      if ("string" !== typeof kk) return null;
      const Rk = kk.indexOf(":"),
        jk = kk.slice(0, Rk),
        rk = kk.slice(Rk + 1);
      return Rk <= 0 || ! function(kk) {
        return "string" === typeof kk && Object.prototype.hasOwnProperty.call(kR, kk)
      }(jk) || ! function(kk) {
        return "string" === typeof kk && RR.test(kk)
      }(rk) ? null : {
        family: jk,
        month: rk
      }
    }

    function rR(kk) {
      return null !== jR(kk)
    }

    function YR(kk) {
      return kR[jR(kk).family]
    }

    function QR(kk) {
      const [Rk, jk] = kk.split("-").map(Number);
      return Date.UTC(Rk, jk - 1, 1)
    }
    var wR = jk(1828),
      TR = jk(4985);
    const cR = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function yR() {
      const {
        t: kk,
        selectedLanguage: Rk
      } = (0, Bk.D)(), jk = (0, rk.useMemo)((() => new Intl.DateTimeFormat(Rk.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [Rk.code]);
      return Rk => {
        const {
          month: rk
        } = jR(Rk);
        return kk(YR(Rk).nameKey, {
          month: jk.format(QR(rk))
        })
      }
    }

    function UR(kk) {
      var Rk;
      let {
        profileTags: jk
      } = kk;
      const {
        t: rk
      } = (0, Bk.D)(), Yk = yR(), Qk = null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.tags.filter(rR)) && void 0 !== Rk ? Rk : [];
      return jk && 0 !== Qk.length ? (0, tk.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, tk.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: rk("homePage:profileTagsTitle")
        }), (0, tk.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: Qk.map((kk => {
            const Rk = Yk(kk);
            return (0, tk.jsx)("button", {
              type: "button",
              className: Fk()("PlayerProfileTag", cR[YR(kk).rarity]),
              onClick: () => {
                var Rk;
                wR.NotificationProvider.showCustomPopup({
                  body: (0, tk.jsx)(CR, {
                    tag: kk,
                    holders: jk.holders[kk],
                    detail: null === (Rk = jk.details) || void 0 === Rk ? void 0 : Rk[kk]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: Rk
            }, kk)
          }))
        })]
      }) : null
    }
    const AR = {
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

    function CR(kk) {
      let {
        tag: Rk,
        holders: jk,
        detail: rk
      } = kk;
      const {
        t: Yk
      } = (0, Bk.D)(), Qk = yR(), {
        rarity: wk,
        descriptionKey: Tk
      } = YR(Rk), ck = function(kk) {
        const {
          t: Rk
        } = (0, Bk.D)();
        if (!kk) return null;
        const jk = [];
        void 0 !== kk.place && jk.push(Rk("homePage:profileTagDetailPlace", {
          place: kk.place
        }));
        const rk = void 0 !== kk.team ? AR[kk.team] : void 0;
        return rk && (jk.push(Rk(rk.team)), void 0 !== kk.teamWon && jk.push(Rk(kk.teamWon ? rk.won : rk.lost))), jk.length > 0 ? jk.join(" \xb7 ") : null
      }(rk);
      let yk = null;
      return 1 === jk ? yk = Yk("homePage:profileTagOnlyHolder") : void 0 !== jk && (yk = Yk("homePage:profileTagHolders", {
        count: jk
      })), (0, tk.jsxs)("div", {
        className: Fk()("PlayerProfileTagDetail", cR[wk]),
        children: [(0, tk.jsx)(TR.d, {
          tier: wk,
          className: "PlayerProfileTagDetailRarity"
        }), (0, tk.jsx)("div", {
          className: "PlayerProfileTagDetailName",
          children: Qk(Rk)
        }), (0, tk.jsx)("div", {
          className: "PlayerProfileTagDetailDescription",
          children: Yk(Tk)
        }), null !== ck && (0, tk.jsx)("div", {
          className: "PlayerProfileTagDetailHolder",
          children: ck
        }), null !== yk && (0, tk.jsx)("div", {
          className: "PlayerProfileTagDetailHolders",
          children: yk
        })]
      })
    }
    var ER = jk(10013);
    const GR = ["playDays", "timePlayed", "matchesPlayed"],
      LR = sk.v;
    var DR = jk(6672),
      bR = jk(5055),
      BR = jk(1642);
    const IR = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed"
      },
      dR = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      lR = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function SR(kk) {
      let {
        labelKey: Rk,
        values: jk,
        valueLabelKeys: rk,
        value: Yk,
        onChange: Qk,
        className: wk
      } = kk;
      const {
        t: Tk
      } = (0, Bk.D)();
      return (0, tk.jsxs)("div", {
        className: void 0 === wk ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${wk}`,
        children: [(0, tk.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: Tk(Rk)
        }), (0, tk.jsx)(bR.c, {
          options: jk.map((kk => ({
            value: kk,
            label: Tk(rk[kk])
          }))),
          value: Yk,
          onChange: Qk,
          ariaLabel: Tk(Rk)
        })]
      })
    }

    function qR(kk) {
      let {
        privacy: Rk,
        setPrivacy: jk
      } = kk;
      const {
        t: rk
      } = (0, Bk.D)();
      return (0, tk.jsxs)(tk.Fragment, {
        children: [(0, tk.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, tk.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: rk("friendsFeed:privacyTitle")
          }), (0, tk.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: rk("friendsFeed:privacySubtitle")
          })]
        }), (0, tk.jsx)(SR, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: ER.f,
          valueLabelKeys: dR,
          value: Rk.ffPlays,
          onChange: kk => {
            jk("ffPlays", kk)
          }
        }), (0, tk.jsx)(SR, {
          labelKey: "friendsFeed:privacyStreaks",
          values: ER.h,
          valueLabelKeys: lR,
          value: Rk.ffStreaks,
          onChange: kk => {
            jk("ffStreaks", kk)
          }
        })]
      })
    }

    function nR(kk) {
      var Rk;
      let {
        privacy: jk,
        setVisibility: rk,
        setFeedPrivacy: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Bk.D)(), wk = (0, DR.g)(jk), Tk = null === wk || void 0 === wk ? void 0 : wk.profile, ck = null !== (Rk = null === wk || void 0 === wk ? void 0 : wk.feed) && void 0 !== Rk ? Rk : null;
      return (0, tk.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, tk.jsx)(BR.c, {
          children: Qk("homePage:profilePrivacy")
        }), (0, tk.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [GR.map((kk => {
            var Rk;
            return (0, tk.jsx)(SR, {
              labelKey: IR[kk],
              values: LR,
              valueLabelKeys: Wk,
              value: null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk[kk]) && void 0 !== Rk ? Rk : null,
              onChange: Rk => {
                rk(kk, Rk)
              }
            }, kk)
          })), ck && (0, tk.jsx)(qR, {
            privacy: ck,
            setPrivacy: Yk
          })]
        })]
      })
    }

    function KR(kk) {
      let {
        privacy: Rk,
        setVisibility: jk,
        feedPrivacy: Yk,
        setFeedPrivacy: Qk
      } = kk;
      const {
        t: wk
      } = (0, Bk.D)(), Tk = (0, rk.useMemo)((() => new DR.e), []);
      (0, rk.useEffect)((() => {
        Tk.set({
          profile: Rk,
          feed: Yk
        })
      }), [Tk, Rk, Yk]);
      const ck = (0, rk.useRef)(jk);
      ck.current = jk;
      const yk = (0, rk.useRef)(Qk);
      yk.current = Qk;
      const Uk = (0, rk.useRef)(null);
      return (0, rk.useEffect)((() => () => {
        var kk;
        null === (kk = Uk.current) || void 0 === kk || kk.tearDownNotification()
      }), []), (0, tk.jsxs)(xk.b, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var kk;
          null === (kk = Uk.current) || void 0 === kk || kk.tearDownNotification(), Uk.current = wR.NotificationProvider.showCustomPopup({
            body: (0, tk.jsx)(nR, {
              privacy: Tk,
              setVisibility: (kk, Rk) => {
                ck.current(kk, Rk)
              },
              setFeedPrivacy: (kk, Rk) => {
                yk.current(kk, Rk)
              }
            })
          })
        },
        children: [(0, tk.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, tk.jsx)(Hk.e, {
            name: "lock"
          })
        }), (0, tk.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, tk.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: wk("homePage:profilePrivacy")
          }), (0, tk.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: wk("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, tk.jsx)(Hk.e, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    jk(9898);
    var aR = jk(6674),
      pR = jk(9919),
      zR = jk(9923),
      FR = jk(7593),
      HR = jk(5320);
    const ZR = 6;

    function oR() {
      const {
        t: kk
      } = (0, Bk.D)(), {
        userContext: Rk
      } = (0, Dk.d)(), jk = (0, HR.A)(Rk);
      if (null === jk || 0 === jk.items.length) return null;
      const rk = (0, zR.b)(jk.items),
        Yk = function(kk) {
          return kk.items.filter((kk => kk.isNew)).length
        }(jk) > 0;
      return (0, tk.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, tk.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, tk.jsx)(aR.c, {}), kk("metaInventory:title")]
        }), (0, tk.jsxs)(qk.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: FR.d,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, tk.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: rk.slice(0, ZR).map((kk => (0, tk.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, tk.jsx)(pR.d, {
                item: kk.items[0]
              }), kk.items.length > 1 && (0, tk.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", kk.items.length]
              })]
            }, kk.key)))
          }), (0, tk.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [Yk && (0, tk.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: kk("metaInventory:new")
            }), kk("metaInventory:seeAll"), (0, tk.jsx)(Hk.e, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }
    var tR = jk(10023);

    function XR(kk, Rk, jk) {
      return Uk.d.setProfileVisibility(kk, Rk, jk)
    }
    var xR = jk(10017),
      JR = jk(6920),
      NR = jk(2656),
      vR = jk(6605),
      fR = jk(117),
      iR = jk(7022),
      VR = jk(38939);

    function sR(kk) {
      let {
        profile: Rk,
        isEditing: jk,
        onEdit: rk,
        onClose: Yk,
        onRenamed: Qk
      } = kk;
      const {
        t: wk
      } = (0, Bk.D)();
      return jk ? (0, tk.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, tk.jsx)(VR.d, {
          onRenamed: Qk,
          passEscape: !0,
          autoFocus: !0
        }), (0, tk.jsx)(Zk._, {
          className: "PlayerProfileNameEditorCancel",
          onClick: Yk,
          children: wk("general:cancel")
        })]
      }) : (0, tk.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: wk("playerProfile:changeName"),
        onClick: rk,
        children: [(0, tk.jsx)(bk.e, {
          text: (0, Ik.q)(Rk.player.ranks, Rk.player.name, Rk.player.nameColour)
        }), (0, tk.jsx)(Hk.e, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        })]
      })
    }
    var uR = jk(1386),
      PR = jk(4178),
      mR = jk(39248);

    function hR(kk) {
      let {
        previewRef: Rk,
        onClosed: jk
      } = kk;
      const {
        t: Yk
      } = (0, Bk.D)(), {
        userContext: Qk
      } = (0, Dk.d)(), wk = (0, uR.k)(), Tk = (0, rk.useRef)(!1);
      return (0, rk.useEffect)((() => {
        var kk;
        !wk && Tk.current && (Tk.current = !1, null !== (kk = Rk.current) && void 0 !== kk && kk.isReady() && Rk.current.setAllCosmetics(Qk.getPlayerCosmetics()), (0, mR.f)().then((kk => {
          kk && jk()
        })))
      }), [wk]), (0, tk.jsxs)(Zk.d, {
        className: "PlayerProfileCustomise",
        onClick: () => {
          Tk.current = !0, (0, PR.d)("profile")
        },
        children: [(0, tk.jsx)(Hk.e, {
          name: "shirt"
        }), Yk("general:customize")]
      })
    }
    var gR = jk(2814),
      eR = jk(2973),
      WR = jk(38932);

    function OR(kk) {
      let {
        mode: Rk
      } = kk;
      const {
        t: jk
      } = (0, Bk.D)(), [Yk, Qk] = (0, rk.useState)(!1);
      return "prominent" === Rk ? (0, tk.jsxs)(xk.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, tk.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, tk.jsx)(Hk.e, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), jk("socialBar:logInToSaveProgress")]
        }), (0, tk.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: jk("savePrompt:popupBodyNoMinutes")
        }), (0, tk.jsx)(eR.b, {
          showProgressUpdateMessage: !0
        }), (0, tk.jsx)(WR.c, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, tk.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, tk.jsxs)(xk.b, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": Yk,
          onClick: () => {
            Qk(!Yk)
          },
          children: [(0, tk.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, tk.jsx)(Hk.e, {
              name: "user"
            })
          }), (0, tk.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, tk.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: jk("homePage:account")
            }), (0, tk.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: jk("quietSignOutOnly" === Rk ? "auth:signOut" : fR.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, tk.jsx)(Hk.e, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), Yk && (0, tk.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== Rk && (0, tk.jsx)(eR.b, {
            showProgressUpdateMessage: !0
          }), (0, tk.jsx)(WR.c, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var MR = jk(94);
    const kj = [ak],
      Rj = (0, dk.b)() ? (0, rk.lazy)((() => Promise.all([jk.e(275), jk.e(320), jk.e(273), jk.e(324), jk.e(360), jk.e(206)]).then((() => jk(55220))))) : null,
      jj = (0, rk.lazy)(xR.c);

    function rj() {
      var kk, Rk, jk, dk, ak;
      const {
        t: zk
      } = (0, Bk.D)(), Hk = (0, Ek.u)(), {
        playerName: Zk,
        playerUrlName: xk
      } = (0, Yk.E)(), Jk = (0, Yk.v)(), Nk = (0, Qk.i)(Jk.pathname), fk = Nk && ("urlId" in Nk ? `urlId:${Nk.urlId}` : `name:${Nk.lowerCaseName}`), sk = (0, rk.useRef)(fk);
      sk.current = fk;
      const {
        userContext: uk,
        isUserContextUpdating: Pk
      } = (0, Dk.d)(), mk = (0, rk.useRef)(null), hk = (0, rk.useRef)(null), ek = (0, rk.useRef)(null), Wk = (0, rk.useRef)(!1), Ok = (0, rk.useRef)(null), kR = (0, rk.useRef)((0, wk.kc)(kj)), [RR, jR] = (0, rk.useState)((() => {
        const kk = Nk && Kk.d.peek(uk, Nk);
        return kk ? {
          status: "loaded",
          profile: kk,
          playerKey: fk
        } : {
          status: "loading"
        }
      })), [rR, YR] = (0, rk.useState)(0);
      (0, rk.useEffect)(nk.g, []), (0, Lk.e)();
      const QR = () => {
        (0, qk.navigateBackOr)(qk.navigateToHomePage)
      };
      (0, rk.useEffect)((() => {
        var kk;
        if (Pk) return;
        if (!Nk) return void jR({
          status: "notFound",
          playerKey: fk
        });
        const Rk = "urlId" in Nk && (null === (kk = hk.current) || void 0 === kk ? void 0 : kk.urlId) === Nk.urlId && ek.current === uk;
        if (Rk && Wk.current) return;
        const jk = Rk ? null : Kk.d.peek(uk, Nk);
        let rk = !1;
        const Yk = kk => "loaded" === kk.status && (kk.playerKey === fk || "urlId" in Nk && kk.profile.urlId === Nk.urlId);
        return jk ? (ek.current = uk, Wk.current = !1, jR({
          status: "loaded",
          profile: jk,
          playerKey: fk
        }), Kk.d.invalidate(Nk)) : jR((kk => Yk(kk) ? kk : {
          status: "loading"
        })), async function(kk, Rk) {
          if ("lowerCaseName" in Rk && Rk.lowerCaseName.length > ck.i) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Uk.d.getPlayerProfile(kk, Rk, Ck)
            }
          } catch (jk) {
            return (0, Ak.d)(jk) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", jk), {
              status: "failed"
            })
          }
        }(uk, Nk).then((kk => {
          rk || ("loaded" === kk.status && (ek.current = uk, Wk.current = !0), jR((Rk => "failed" === kk.status && Yk(Rk) ? Rk : {
            ...kk,
            playerKey: fk
          })))
        })), () => {
          rk = !0
        }
      }), [Pk, fk, uk, rR]);
      const wR = "loading" === RR.status || RR.playerKey === fk || "loaded" === RR.status && !!Nk && "urlId" in Nk && RR.profile.urlId === Nk.urlId ? RR : {
          status: "loading"
        },
        TR = "loaded" === wR.status ? wR.profile : null,
        cR = "loading" === wR.status ? null : function(kk) {
          if ("loaded" === kk.status) {
            const {
              profile: Rk
            } = kk;
            return (0, yk.S)({
              urlId: Rk.urlId,
              name: Rk.player.name,
              ranks: Rk.player.ranks,
              socialLinks: Rk.socialLinks
            })
          }
          return "notFound" === kk.status ? (0, yk.db)() : null
        }(wR),
        yR = null !== TR && void 0 !== TR && TR.urlId ? (0, Qk.m)({
          urlId: TR.urlId,
          name: TR.player.name
        }) : null;
      (0, Gk.h)(yR);
      const AR = null !== TR && void 0 !== TR && TR.player.cosmetics.profileEffect ? pk.g[TR.player.cosmetics.profileEffect] : void 0,
        CR = null !== TR && !Pk && uk.getPlayerName().toLowerCase() === TR.player.name.toLowerCase(),
        ER = (0, NR.b)(null === TR || void 0 === TR ? void 0 : TR.player.name),
        GR = CR && uk.playerHasRank("youtuber");
      hk.current = TR;
      const LR = (0, rk.useCallback)((() => {
          if (!Nk) return Promise.resolve(!1);
          Kk.d.invalidate(Nk);
          const kk = Kk.d.get(uk, Nk).then((Rk => {
            const jk = Ok.current;
            return jk && jk !== kk ? jk : sk.current === fk && (Wk.current = !0, jR({
              status: "loaded",
              profile: Rk,
              playerKey: fk
            }), !0)
          })).catch((Rk => {
            console.error("Failed to refresh user profile", Rk);
            const jk = Ok.current;
            return !(!jk || jk === kk) && jk
          }));
          return Ok.current = kk, kk
        }), [fk, uk]),
        DR = (0, rk.useMemo)((() => function(kk) {
          return null !== kk && void 0 !== kk && kk.privacy ? kk.privacy : void 0 === (null === kk || void 0 === kk ? void 0 : kk.playDaysVisibility) ? null : {
            playDays: kk.playDaysVisibility
          }
        }(TR)), [TR]),
        bR = (0, xR.j)(uk, CR ? xR.f : ER && null !== (kk = null === TR || void 0 === TR ? void 0 : TR.urlId) && void 0 !== kk ? kk : null),
        BR = bR.refetch,
        IR = (0, rk.useCallback)((kk => ("playDays" !== kk && "timePlayed" !== kk || BR(), LR())), [LR, BR]),
        {
          privacy: dR,
          setVisibility: lR
        } = function(kk, Rk, jk, Yk) {
          const {
            picks: Qk,
            setPick: wk
          } = (0, tR.b)(kk, Rk, XR, Yk, "Failed to set profile visibility");
          return {
            privacy: (0, rk.useMemo)((() => null === jk ? null : {
              ...jk,
              ...Qk
            }), [jk, Qk]),
            setVisibility: wk
          }
        }(uk, null !== (Rk = null === TR || void 0 === TR ? void 0 : TR.player.name) && void 0 !== Rk ? Rk : null, DR, IR),
        SR = (0, rk.useCallback)((kk => {
          lR("playDays", kk)
        }), [lR]),
        qR = function(kk) {
          const {
            userContext: Rk,
            isUserContextUpdating: jk
          } = (0, Dk.d)(), rk = (0, gR.k)({
            enabled: kk && !jk
          });
          return kk && null !== rk ? Rk.isLoggedIn() ? rk.length > 0 ? "quiet" : fR.featureFlags.useLogin ? "quietSignOutOnly" : null : rk.length > 0 ? "prominent" : null : null
        }(CR),
        {
          isEditingName: nR,
          startEditingName: aR,
          stopEditingName: pR,
          onOwnNameChanged: zR
        } = function(kk, Rk, jk, Yk) {
          const wk = (0, qk.useNavigatePreserveSearch)(),
            [Tk, ck] = (0, rk.useState)(!1),
            yk = (0, rk.useRef)(null);
          return (0, rk.useEffect)((() => {
            ck(!1)
          }), [kk]), {
            isEditingName: Tk,
            startEditingName: (0, rk.useCallback)((kk => {
              yk.current = kk, ck(!0)
            }), []),
            stopEditingName: (0, rk.useCallback)((() => {
              ck(!1)
            }), []),
            onOwnNameChanged: (0, rk.useCallback)((kk => {
              var rk;
              const Tk = yk.current;
              yk.current = null;
              const Uk = null !== Tk && (null === (rk = Rk.current) || void 0 === rk ? void 0 : rk.player.name) === Tk.player.name && Rk.current.urlId === Tk.urlId;
              (0, MR.unstable_batchedUpdates)((() => {
                ck(!1), Uk && Tk.urlId && jk((Rk => "loaded" !== Rk.status || Rk.profile.urlId !== Tk.urlId ? Rk : {
                  ...Rk,
                  profile: {
                    ...Rk.profile,
                    player: {
                      ...Rk.profile.player,
                      name: kk
                    }
                  }
                }))
              })), Uk && (Tk.urlId ? Yk() : wk((0, Qk.m)({
                name: kk
              }), {
                replace: !0
              }))
            }), [Yk, Rk, jk])
          }
        }(fk, hk, jR, LR);
      ! function(kk, Rk, jk, Yk, wk) {
        const Tk = (0, qk.useNavigatePreserveSearch)(),
          ck = (0, rk.useRef)(null);
        (0, rk.useEffect)((() => {
          if (wk || !kk) return;
          if (Rk) return void(ck.current = {
            playerKey: jk,
            userContext: Yk
          });
          const rk = ck.current;
          if (ck.current = null, (null === rk || void 0 === rk ? void 0 : rk.playerKey) !== jk || rk.userContext === Yk) return;
          const yk = Yk.getPlayerName();
          yk ? Tk((0, Qk.m)({
            name: yk
          }), {
            replace: !0
          }) : (0, qk.navigateToHomePage)()
        }), [wk, kk, Rk, jk, Yk])
      }(TR, CR, fk, uk, Pk), (0, iR.e)((() => {
        nR ? pR() : QR()
      })), (0, gk.g)(CR ? TR : null, uk, LR);
      const FR = function(kk, Rk, jk) {
        const Yk = (0, rk.useCallback)((() => {
          var kk;
          const rk = Rk.current;
          return !(!rk || null === (kk = jk.current) || void 0 === kk || !kk.isReady()) && (jk.current.setAllCosmetics(rk.player.cosmetics), !0)
        }), [Rk, jk]);
        return (0, rk.useEffect)((() => {
          if (!kk) return;
          let Rk, jk = !1;
          const rk = () => {
            jk || Yk() || (Rk = setTimeout(rk, 100))
          };
          return rk(), () => {
            jk = !0, clearTimeout(Rk)
          }
        }), [kk, Yk]), Yk
      }(TR, hk, mk);
      return (0, tk.jsxs)("div", {
        className: Fk()("PlayerProfile", {
          PlayerProfilePortrait: Hk
        }),
        children: [cR && (0, tk.jsx)(Tk.c, {
          meta: cR
        }), (0, tk.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [AR && (0, tk.jsx)(AR, {}), !AR && (0, tk.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${kR.current})`
            }
          })]
        }), (0, tk.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, tk.jsx)(Sk.b, {
            onClick: QR,
            children: zk("general:back")
          }), TR && !Pk && !CR && fR.featureFlags.useSocialFeatures && (0, tk.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, tk.jsx)(vR.d, {
              playerName: TR.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === wR.status && (0, tk.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, tk.jsx)(lk.c, {})
        }), ("notFound" === wR.status || "failed" === wR.status) && (0, tk.jsx)(Xk, {
          status: wR.status,
          shownName: null !== xk && void 0 !== xk ? xk : Zk,
          onRetry: () => {
            YR((kk => kk + 1))
          }
        }), TR && (0, tk.jsxs)("div", {
          className: Fk()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Rj
          }),
          children: [(0, tk.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [CR && (0, tk.jsx)(sR, {
              profile: TR,
              isEditing: nR,
              onEdit: () => {
                aR(TR)
              },
              onClose: pR,
              onRenamed: zR
            }), !CR && (0, tk.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, tk.jsx)(bk.e, {
                text: (0, Ik.q)(TR.player.ranks, TR.player.name, TR.player.nameColour),
                friendBadgeFor: ER ? TR.player.name : void 0
              })
            }), (0, tk.jsx)("div", {
              className: Fk()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (jk = TR.player.cosmetics.back) && void 0 !== jk ? jk : "back_none")
              }),
              children: (0, tk.jsx)(nk.d, {
                ref: mk,
                loadingOutfit: TR.player.cosmetics,
                onReady: () => {
                  FR()
                }
              })
            }), CR && (0, tk.jsx)(hR, {
              previewRef: mk,
              onClosed: () => {
                LR()
              }
            })]
          }), (0, tk.jsxs)("div", {
            className: "PlayerProfileRight",
            children: ["prominent" === qR && (0, tk.jsx)(OR, {
              mode: "prominent"
            }), (0, tk.jsx)(vk, {
              profile: TR
            }), (0, tk.jsx)(UR, {
              profileTags: TR.profileTags
            }), CR && (0, tk.jsx)(oR, {}), void 0 !== TR.playDays && (0, tk.jsx)(Mk, {
              playDays: TR.playDays,
              hidden: !0 === TR.playDaysHidden,
              extraPlayedDay: CR && void 0 !== TR.playDaysVisibility ? (0, JR.h)(TR.player.name) : null,
              visibility: null !== (dk = null === dR || void 0 === dR ? void 0 : dR.playDays) && void 0 !== dk ? dk : null,
              onVisibilityChange: SR,
              userContext: uk,
              ownStreak: CR ? TR : null,
              streakSaveWaitMs: CR && null !== (ak = TR.streakSaveWaitMs) && void 0 !== ak ? ak : 0,
              lastInGameDays: CR ? (0, JR.d)(TR.player.name) : null,
              onStreakSaved: LR
            }, TR.player.name), Rj && (0, tk.jsx)(rk.Suspense, {
              fallback: null,
              children: (0, tk.jsx)(Rj, {
                player: TR.player,
                isOwnProfile: CR
              })
            }), (TR.socialLinks.length > 0 || GR) && (0, tk.jsx)(Vk.d, {
              socialLinks: TR.socialLinks,
              editable: GR,
              userContext: uk,
              onLinksUpdated: LR
            }), (0, tk.jsx)(ik, {
              releasedGames: TR.releasedGames
            }), bR.feed && (0, tk.jsx)(rk.Suspense, {
              fallback: null,
              children: (0, tk.jsx)(jj, {
                feed: bR.feed
              })
            }), ("quiet" === qR || "quietSignOutOnly" === qR) && (0, tk.jsx)(OR, {
              mode: qR
            }), CR && void 0 !== TR.privacy && null !== dR && (0, tk.jsx)(KR, {
              privacy: dR,
              setVisibility: lR,
              feedPrivacy: bR.privacy,
              setFeedPrivacy: bR.setPrivacy
            })]
          })]
        })]
      })
    }
  },
  38951: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => bk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(7102),
      wk = jk(1528),
      Tk = jk(1867),
      ck = jk(1970),
      yk = jk(2015),
      Uk = jk(1828),
      Ak = jk(4461),
      Ck = jk(1606),
      Ek = jk(1413);
    const Gk = {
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

    function Lk(kk) {
      let {
        platform: Rk
      } = kk;
      const jk = "youtube" === Rk;
      return (0, Ek.jsxs)("span", {
        className: Yk()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: jk
        }),
        children: [jk && (0, Ek.jsx)(Ak.b, {
          variant: "white"
        }), !jk && (0, Ek.jsx)(Tk.e, {
          name: Gk[Rk].icon,
          kit: "brands"
        })]
      })
    }

    function Dk(kk) {
      let {
        platform: Rk,
        link: jk,
        editable: rk,
        userContext: Yk,
        onLinksUpdated: Ak
      } = kk;
      const {
        t: Dk
      } = (0, wk.D)(), bk = Gk[Rk];
      if (!jk && !rk) return null;

      function Bk() {
        var kk;
        if (!Yk || !Ak) return;
        Uk.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: bk.name
            }
          },
          prefixText: Qk.s[Rk],
          placeholderText: "playBloxd",
          initialValue: null !== (kk = null === jk || void 0 === jk ? void 0 : jk.handle) && void 0 !== kk ? kk : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: jk ? "general:remove" : void 0
        }).getResult().then((async kk => {
          if ("notificationTornDown" !== kk && null !== kk) try {
            "submit" === kk.type ? await yk.d.setSocialLink(Yk, Rk, kk.value) : await yk.d.clearSocialLink(Yk, Rk), Ak()
          } catch (jk) {
            console.error("Failed to update social link", jk), Uk.NotificationProvider.showAlertPopup({
              title: jk.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (jk) {
        const kk = `@${jk.handle}`;
        return (0, Ek.jsxs)(Ck.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": bk.color
          },
          href: jk.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Ek.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Ek.jsx)(Lk, {
              platform: Rk
            }), (0, Ek.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Ek.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: kk
              })
            })]
          }), rk && (0, Ek.jsx)(Ck.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, ck.hb)({
              stopPropagation: !0
            }),
            onClick: kk => {
              kk.stopPropagation(), kk.preventDefault(), Bk()
            },
            children: (0, Ek.jsx)(Tk.e, {
              name: "pen-to-square"
            })
          }), !rk && (0, Ek.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Ek.jsx)(Tk.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Ek.jsxs)(Ck.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": bk.color
        },
        ...(0, ck.hb)(),
        onClick: () => {
          Bk()
        },
        children: [(0, Ek.jsx)(Lk, {
          platform: Rk
        }), (0, Ek.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Ek.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: bk.name
          }), (0, Ek.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Dk("homePage:profileSocialLinkAdd")
          })]
        }), (0, Ek.jsx)(Ck.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Ek.jsx)(Tk.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function bk(kk) {
      let {
        socialLinks: Rk,
        editable: jk = !1,
        userContext: rk,
        onLinksUpdated: Yk
      } = kk;
      if (!jk && 0 === Rk.length) return null;
      const wk = new Map(Rk.map((kk => [kk.platform, kk]))),
        Tk = jk ? Qk.p : Rk.map((kk => kk.platform));
      return (0, Ek.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Ek.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Tk.map((kk => (0, Ek.jsx)(Dk, {
            platform: kk,
            link: wk.get(kk),
            editable: jk,
            userContext: rk,
            onLinksUpdated: Yk
          }, kk)))
        })
      })
    }
  },
  10017: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Tk,
      j: () => yk
    });
    var rk = jk(76),
      Yk = jk(2015),
      Qk = jk(10023);

    function wk() {
      return jk.e(188).then((() => jk(43796)))
    }
    const Tk = "own";

    function ck(kk, Rk, jk) {
      return Yk.d.setFriendsFeedPrivacy(kk, Rk, jk)
    }

    function yk(kk, Rk) {
      var jk;
      const [yk, Uk] = (0, rk.useState)(null), [Ak, Ck] = (0, rk.useState)(null), Ek = (0, rk.useRef)({
        userContext: kk,
        target: Rk
      });
      Ek.current = {
        userContext: kk,
        target: Rk
      };
      const Gk = (0, rk.useRef)(0),
        Lk = (0, rk.useCallback)(((kk, Rk) => {
          const jk = () => Ek.current.userContext === kk && Ek.current.target === Rk;
          if (!jk()) return Promise.resolve(!1);
          const rk = ++Gk.current;
          return Ck(null), Yk.d.getFriendsFeed(kk, Rk === Tk ? null : Rk).then((Yk => {
            if (rk !== Gk.current || !jk()) return !1;
            const Qk = null === Yk.ffEntries ? null : {
              entries: Yk.ffEntries,
              players: Yk.ffPlayers,
              isOwn: Rk === Tk,
              viewerName: kk.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Uk({
              userContext: kk,
              target: Rk,
              feed: Qk,
              privacy: Yk.ffPrivacy
            }), Ck(null), !0
          }), (Yk => (console.error("Failed to get the friends feed", Yk), rk === Gk.current && jk() && Ck({
            userContext: kk,
            target: Rk
          }), !1)))
        }), []),
        Dk = (0, rk.useCallback)((() => {
          Gk.current++
        }), []),
        bk = (0, rk.useCallback)((() => null === Rk ? Promise.resolve(!1) : Lk(kk, Rk)), [kk, Rk, Lk]),
        {
          picks: Bk,
          setPick: Ik
        } = (0, Qk.b)(kk, Rk, ck, bk, "Failed to set friends feed privacy");
      (0, rk.useEffect)((() => {
        if (null !== Rk) return wk(), Lk(kk, Rk), Dk
      }), [kk, Rk, Lk, Dk]);
      const dk = (null === yk || void 0 === yk ? void 0 : yk.target) === Rk && yk.userContext === kk ? yk : null,
        lk = (0, rk.useMemo)((() => null !== dk && void 0 !== dk && dk.privacy ? {
          ...dk.privacy,
          ...Bk
        } : null), [dk, Bk]);
      let Sk = "waiting";
      return dk ? Sk = "answered" : (null === Ak || void 0 === Ak ? void 0 : Ak.target) === Rk && Ak.userContext === kk && (Sk = "failed"), {
        feed: null !== (jk = null === dk || void 0 === dk ? void 0 : dk.feed) && void 0 !== jk ? jk : null,
        privacy: lk,
        answer: Sk,
        setPrivacy: Ik,
        refetch: bk
      }
    }
  },
  10023: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(76),
      Yk = jk(1828);

    function Qk(kk, Rk, jk) {
      const rk = {
        ...kk
      };
      return rk[Rk] = jk, rk
    }

    function wk(kk, Rk, jk, wk, Tk) {
      const [ck, yk] = (0, rk.useState)(null), [Uk, Ak] = (0, rk.useState)(Rk);
      Uk !== Rk && (Ak(Rk), yk(null));
      const Ck = (0, rk.useRef)({}),
        Ek = (0, rk.useRef)(0),
        Gk = (0, rk.useRef)(null),
        Lk = (0, rk.useRef)({}),
        Dk = (0, rk.useRef)(!0);
      (0, rk.useEffect)((() => (Dk.current = !0, () => {
        Dk.current = !1
      })), []);
      const bk = (0, rk.useCallback)(((kk, Rk, jk) => {
          yk((rk => {
            const Yk = (null === rk || void 0 === rk ? void 0 : rk.userContext) === kk ? rk.bySection : {};
            return {
              userContext: kk,
              bySection: Qk(Yk, Rk, jk)
            }
          }))
        }), []),
        Bk = (0, rk.useCallback)(((Rk, rk) => {
          var ck;
          const yk = ++Ek.current;
          Ck.current[Rk] = yk, bk(kk, Rk, rk);
          const Uk = () => Ck.current[Rk] === yk;
          Lk.current[Rk] = (null !== (ck = Lk.current[Rk]) && void 0 !== ck ? ck : Promise.resolve()).then((() => jk(kk, Rk, rk))).then((() => {
            var jk;
            const Yk = (null === (jk = Gk.current) || void 0 === jk ? void 0 : jk.userContext) === kk ? Gk.current.bySection : {};
            Gk.current = {
              userContext: kk,
              bySection: Qk(Yk, Rk, rk)
            }, Uk() && wk(Rk)
          }), (jk => {
            if (console.error(Tk, Rk, jk), Uk()) {
              if (Dk.current) {
                bk(kk, Rk, (() => {
                  var jk;
                  return (null === (jk = Gk.current) || void 0 === jk ? void 0 : jk.userContext) === kk ? Gk.current.bySection[Rk] : void 0
                })());
                const rk = null === jk || void 0 === jk ? void 0 : jk.errorMessageForUser;
                Yk.NotificationProvider.showAlertPopup({
                  title: null !== rk && void 0 !== rk ? rk : "general:error",
                  confirmText: "general:ok"
                })
              }
              wk(Rk).then((jk => {
                jk && Dk.current && Uk() && bk(kk, Rk, void 0)
              }))
            }
          }))
        }), [kk, jk, wk, Tk, bk]);
      return {
        picks: (0, rk.useMemo)((() => {
          const Rk = {},
            jk = (null === ck || void 0 === ck ? void 0 : ck.userContext) === kk ? ck.bySection : {};
          for (const kk of Object.keys(jk)) {
            const rk = jk[kk];
            void 0 !== rk && (Rk[kk] = rk)
          }
          return Rk
        }), [ck, kk]),
        setPick: Bk
      }
    }
  },
  9916: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk
    });
    var rk = jk(76),
      Yk = jk(2044),
      Qk = jk(2604),
      wk = jk(1386);

    function Tk() {
      const kk = (0, Yk.v)();
      (0, rk.useEffect)((() => {
        Qk.gameBridge.send("leaveGame", {
          reloadPath: null
        }), wk.g.close({
          gameState: "landingPage"
        })
      }), [kk.key])
    }
  },
  39248: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      f: () => wk
    });
    var rk = jk(2604),
      Yk = jk(2015);
    const Qk = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(kk, Rk) {
        kk !== this.userContext && this.sendHeld(), this.userContext = kk;
        for (const [rk, Yk] of Rk) this.pending.set(rk, Yk);
        if (null !== this.timer) return;
        const jk = this.lastSentAt + 1100 - Date.now();
        jk <= 0 ? this.send(kk) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), jk), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(kk) {
        const Rk = Array.from(this.pending, (kk => {
          let [Rk, jk] = kk;
          return {
            lj: Rk,
            Sj: jk
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const jk = this.heldWaiters;
        this.heldWaiters = [];
        const rk = Yk.d.updateCosmetics(kk, Rk).then((() => !0), (kk => (console.error("Failed to update cosmetics", kk), !1))),
          Qk = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Qk, rk]).then((kk => {
          let [Rk, jk] = kk;
          return this.sendsInFlight--, Rk && jk
        })), this.inFlight.then((kk => {
          for (const Rk of jk) Rk(kk)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((kk => {
          this.heldWaiters.push(kk)
        }))
      }
    };

    function wk() {
      return Qk.whenSaved()
    }

    function Tk(kk, Rk) {
      for (const [jk, rk] of Rk) kk.setPlayerCosmetics(jk, rk);
      if (null === rk.gameBridge.latest("connectedGame").websocketUrl) Qk.save(kk, Rk);
      else
        for (const [jk, Yk] of Rk) rk.gameBridge.send("updateMyCosmetic", {
          lj: jk,
          Sj: Yk
        })
    }
  },
  38943: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Bk,
      i: () => yk,
      l: () => Lk,
      m: () => Gk
    });
    var rk = jk(761),
      Yk = jk(1593),
      Qk = jk(1543),
      wk = jk(1463),
      Tk = jk(2368);
    const ck = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function yk(kk) {
      return ck[kk]
    }

    function Uk(kk) {
      return (0, Tk.d)(kk) ? "outdated" : kk instanceof rk.d ? 429 === kk.httpCode ? "busy" : "server" : "offline"
    }

    function Ak(kk, Rk, jk) {
      return (0, wk.postJsonWithMetricsCookiesAndJsonResponse)(`${Qk.clientSideServerUrls.indexUrl}${Rk}`, jk, {
        retries: 3
      }, kk.getMetricsCookies()).catch((kk => (console.error("Bad response from the server when trying to change name:", Rk, kk), {
        outcome: "failed",
        failure: Uk(kk)
      })))
    }

    function Ck(kk) {
      return "outcome" in kk && "failed" === kk.outcome
    }

    function Ek(kk) {
      return console.error("Error when trying to get with new name from DB", kk), {
        outcome: "refused",
        message: kk
      }
    }
    async function Gk(kk) {
      const Rk = await Ak(kk, "/index/name/random", {});
      return Ck(Rk) ? Rk : "err" in Rk ? Ek(Rk.err) : (kk.setPlayerName(Rk.name), {
        outcome: "changed",
        name: Rk.name
      })
    }
    async function Lk(kk, Rk) {
      const jk = await Ak(kk, "/index/name/update", {
        name: Rk
      });
      return Ck(jk) ? jk : "err" in jk ? Ek(jk.err) : jk.nameExists ? {
        outcome: "taken"
      } : (kk.setPlayerName(Rk), {
        outcome: "changed",
        name: Rk
      })
    }

    function Dk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const rk = 1 === Rk ? 1 : 10 ** (Rk - 1),
        Qk = String(rk + Math.floor(jk() * (10 ** Rk - rk)));
      return `${kk.slice(0,Yk.i-Rk)}${Qk}`
    }
    const bk = [1, 2, 3, 4];
    async function Bk(kk, Rk) {
      const jk = await Lk(kk, Rk);
      if ("taken" !== jk.outcome) return jk;
      for (const rk of bk) {
        const jk = Dk(Rk, rk),
          Yk = await Lk(kk, jk);
        if ("taken" !== Yk.outcome) return Yk
      }
      return {
        outcome: "taken"
      }
    }
  },
  10013: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk,
      f: () => Yk,
      h: () => Qk
    });
    const rk = 3,
      Yk = ["gameAndTime", "gameOnly", "hidden"],
      Qk = ["shown", "hidden"]
  },
  9898: () => {},
  9901: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);