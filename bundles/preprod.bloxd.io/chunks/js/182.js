export const id = 182;
export const ids = [182];
export const modules = {
  10787: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      i: () => Gk
    });
    var Xk = Ck(5607),
      Sk = Ck(4274),
      Tk = Ck(5803),
      wk = Ck(1402);

    function ik(kk) {
      let {
        item: ek
      } = kk;
      if ("giftVoucher" === ek.kind) {
        const kk = (0, Xk.d)(ek.pack);
        return null === kk ? null : (0, wk.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: kk,
          alt: "",
          draggable: !1
        })
      }
      const Ck = function(kk) {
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
      }(ek);
      return null === Ck ? null : (0, wk.jsx)(Tk.b, {
        reward: Ck
      })
    }

    function Gk(kk, ek) {
      switch (kk.kind) {
        case "giftVoucher":
          return {
            title: (0, Sk.j)(kk.pack), detail: ek("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: ek("metaInventory:xpBoostTitle", {
              multiplier: kk.multiplier
            }), detail: ek("metaInventory:xpBoostDetail", {
              minutes: kk.minutes
            })
          };
        case "gameGold":
          return {
            title: ek(`metaInventory:goldTitle_${kk.currency}`, {
              amount: kk.amount
            }), detail: ek(`metaInventory:goldArrives_${kk.currency}`)
          }
      }
    }
  },
  10795: (kk, ek, Ck) => {
    function Xk(kk) {
      switch (kk.kind) {
        case "giftVoucher":
          return `voucher:${kk.pack}`;
        case "xpBoost":
          return `boost:${kk.multiplier}:${kk.minutes}`;
        case "gameGold":
          return `gold:${kk.currency}:${kk.amount}`
      }
    }

    function Sk(kk) {
      const ek = new Map;
      for (const Sk of kk) {
        var Ck;
        const kk = Xk(Sk);
        ek.set(kk, [...null !== (Ck = ek.get(kk)) && void 0 !== Ck ? Ck : [], Sk])
      }
      return [...ek.entries()].map((kk => {
        let [ek, Ck] = kk;
        return {
          key: ek,
          items: [...Ck].sort(((kk, ek) => {
            var Ck, Xk;
            return (null !== (Ck = kk.expiresAt) && void 0 !== Ck ? Ck : 1 / 0) - (null !== (Xk = ek.expiresAt) && void 0 !== Xk ? Xk : 1 / 0) || kk.createdAt - ek.createdAt
          }))
        }
      }))
    }
    Ck.d(ek, {
      c: () => Sk
    })
  },
  39797: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Kk
    });
    var Xk = Ck(62),
      Sk = Ck(1573),
      Tk = Ck(1510),
      wk = Ck(116),
      ik = Ck(39801),
      Gk = Ck(1414),
      Vk = Ck(2007),
      Yk = Ck(2391),
      dk = Ck(1917),
      uk = Ck(1402);

    function Kk(kk) {
      var ek;
      let {
        onRenamed: Ck,
        passEscape: Kk = !1,
        autoFocus: Qk = !1
      } = kk;
      const {
        t: Jk
      } = (0, Tk.D)(), {
        userContext: Pk
      } = (0, Gk.b)(), [xk, ck] = (0, Xk.useState)(null !== (ek = Pk.getPlayerName()) && void 0 !== ek ? ek : ""), [Ak, yk] = (0, Xk.useState)(null), [Uk, Rk] = (0, Xk.useState)(!1), lk = (0, Xk.useRef)(null), pk = (0, Xk.useRef)(Ck);
      pk.current = Ck;
      const nk = (0, Xk.useRef)(!0);

      function fk(kk) {
        kk !== xk && ((0, Sk.m)(kk) ? (kk = (0, Sk.n)(kk), yk(Jk("homePage:nameCharacters"))) : yk(null), lk.current && (lk.current.value = kk), ck(kk))
      }
      return (0, Xk.useEffect)((() => (nk.current = !0, () => {
        nk.current = !1
      })), []), (0, Xk.useEffect)((() => {
        var kk;
        ck(null !== (kk = Pk.getPlayerName()) && void 0 !== kk ? kk : "")
      }), [Pk]), (0, Xk.useEffect)((() => {
        const kk = lk.current;
        Qk && kk && (kk.focus(), kk.setSelectionRange(kk.value.length, kk.value.length))
      }), []), (0, uk.jsxs)(uk.Fragment, {
        children: [(0, uk.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, uk.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [wk.featureFlags.canChangeName && (0, uk.jsx)(Yk.c, {
              className: "EnterName",
              placeholderText: Jk("homePage:enterName"),
              maxLength: Sk.g,
              defaultValue: xk,
              onValueChange: kk => {
                fk(kk)
              },
              forcedText: Uk || !wk.featureFlags.canChangeName ? xk : null,
              blurOnEnter: !0,
              passEscape: Kk,
              domRef: lk
            }), (0, uk.jsx)(Vk.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                fk((0, Sk.f)())
              },
              children: (0, uk.jsx)(dk.c, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !wk.featureFlags.canChangeName && (0, uk.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Sk.e)(xk, !wk.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, uk.jsx)(Vk.d, {
            className: "ChooseNameButton",
            disabled: Uk || xk === Pk.getPlayerName(),
            onClick: () => {
              xk.length < Sk.i ? yk(Jk("homePage:changeNameMinLengthError", {
                length: Sk.i
              })) : xk.length > Sk.g ? yk(Jk("homePage:changeNameMaxLengthError", {
                length: Sk.g
              })) : (Rk(!0), yk(null), (0, ik.g)(Pk, xk).then((kk => {
                var ek;
                "changed" === kk.outcome && (null === (ek = pk.current) || void 0 === ek || ek.call(pk, kk.name));
                nk.current && (Rk(!1), "taken" === kk.outcome ? yk(Jk("homePage:nameTaken")) : "refused" === kk.outcome ? yk(kk.message) : "failed" === kk.outcome && yk(Jk((0, ik.d)(kk.failure))))
              })))
            },
            children: Jk("general:choose")
          })]
        }), Ak && (0, uk.jsx)("div", {
          className: "ChooseAccNameError",
          children: Ak
        })]
      })
    }
  },
  39819: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      h: () => Yk
    });
    var Xk = Ck(1510),
      Sk = Ck(116),
      Tk = Ck(7918),
      wk = Ck(1414),
      ik = Ck(2007),
      Gk = Ck(1917),
      Vk = Ck(1402);

    function Yk(kk) {
      return Sk.featureFlags.useLogin && (null !== kk.loggedInInfo || kk.isLoggedIn())
    }

    function dk(kk) {
      let {
        className: ek
      } = kk;
      const {
        t: Ck
      } = (0, Xk.D)(), {
        userContext: Sk
      } = (0, wk.b)();
      return Yk(Sk) ? (0, Vk.jsxs)(ik.S, {
        onClick: () => {
          (0, Tk.c)(Sk.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Sk.type
        },
        className: ek,
        children: [(0, Vk.jsx)(Gk.c, {
          name: "right-from-bracket"
        }), Ck("auth:signOut")]
      }) : null
    }
  },
  39789: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => AC
    });
    var Xk = Ck(62),
      Sk = Ck(2092),
      Tk = Ck(753),
      wk = Ck(2204),
      ik = Ck(5053),
      Gk = Ck(5011),
      Vk = Ck(1411),
      Yk = Ck(2199),
      dk = Ck(5067),
      uk = Ck(8038),
      Kk = Ck(1414),
      Qk = Ck(2721),
      Jk = Ck(745),
      Pk = Ck(2019),
      xk = Ck(5016),
      ck = Ck(5555),
      Ak = Ck(7963),
      yk = Ck(8305),
      Uk = Ck(4277),
      Rk = Ck(1363),
      lk = Ck.n(Rk),
      pk = Ck(1510),
      nk = Ck(1917),
      fk = Ck(2007),
      Zk = Ck(1402);

    function ak(kk) {
      let {
        status: ek,
        shownName: Ck,
        onRetry: Xk
      } = kk;
      const {
        t: Sk
      } = (0, pk.D)();
      return (0, Zk.jsxs)("div", {
        className: "PlayerProfileCentredMessage PlayerProfileError",
        children: [(0, Zk.jsx)(nk.c, {
          name: "face-dizzy"
        }), (0, Zk.jsx)("div", {
          className: "PlayerProfileErrorText",
          children: "notFound" === ek ? Sk("socialBar:playerNotFound", {
            playerName: Ck
          }) : Sk("playerProfile:loadFailed")
        }), "failed" === ek && (0, Zk.jsx)(fk.d, {
          onClick: Xk,
          children: Sk("general:tryAgain")
        })]
      })
    }
    var qk = Ck(11040),
      bk = Ck(7721),
      rk = Ck(2058),
      Mk = Ck(10908);

    function jk(kk, ek, Ck) {
      return rk.c.setProfileVisibility(kk, ek, Ck)
    }
    var Lk = Ck(10905),
      zk = Ck(2808),
      hk = Ck(7212),
      Dk = Ck(116),
      Ek = Ck(7735),
      sk = Ck(39797);

    function Ik(kk) {
      let {
        player: ek,
        isEditing: Ck,
        onEdit: Xk,
        onClose: Sk,
        onRenamed: Tk
      } = kk;
      const {
        t: wk
      } = (0, pk.D)();
      if (Ck) return (0, Zk.jsxs)("div", {
        className: "PlayerProfileNameEditor",
        children: [(0, Zk.jsx)(sk.d, {
          onRenamed: Tk,
          passEscape: !0,
          autoFocus: !0
        }), (0, Zk.jsx)(fk._, {
          className: "PlayerProfileNameEditorCancel",
          onClick: Sk,
          children: wk("general:cancel")
        })]
      });
      const ik = (0, Zk.jsx)(Qk.c, {
          text: (0, Jk.r)(ek.ranks, ek.name, ek.nameColour),
          breakNamesAtGaps: !0
        }),
        Gk = (0, Zk.jsx)(nk.c, {
          name: "pen",
          className: "PlayerProfileOwnNamePen"
        });
      return Xk ? (0, Zk.jsxs)("button", {
        type: "button",
        className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
        title: wk("playerProfile:changeName"),
        onClick: Xk,
        children: [ik, Gk]
      }) : (0, Zk.jsxs)("div", {
        className: "PlayerProfileName PlayerProfileOwnName PlayerProfileOwnNameLoading FullyFancyText",
        children: [ik, Gk]
      })
    }
    var tk = Ck(1369),
      Wk = Ck(4600),
      Hk = Ck(39810),
      vk = Ck(2278);
    const mk = 3e3;

    function Ok(kk) {
      let {
        previewRef: ek,
        isProfileLoading: Ck,
        isPageReady: Sk,
        onClosed: Tk
      } = kk;
      const {
        t: wk
      } = (0, pk.D)(), {
        userContext: ik
      } = (0, Kk.b)(), Gk = (0, tk.i)(), Vk = (0, Xk.useRef)(null);
      (0, Xk.useEffect)((() => {
        var kk;
        const Ck = Vk.current;
        !Gk && Ck && (Vk.current = null, null !== (kk = ek.current) && void 0 !== kk && kk.isReady() && ek.current.setAllCosmetics(ik.getPlayerCosmetics()), Ck.whenSaved().then((kk => {
          "saved" === kk ? Tk() : "failed" === kk && vk.i.showMessage({
            translationKey: "homePage:saveOutfitFailed"
          })
        })))
      }), [Gk]);
      const Yk = () => {
          Vk.current = (0, Hk.g)(), (0, Wk.b)("profile")
        },
        dk = (0, Xk.useRef)(null);
      return (0, Xk.useEffect)((() => {
        Gk && (dk.current = null)
      }), [Gk]), (0, Xk.useEffect)((() => {
        if (!Sk || null === dk.current) return;
        const kk = setTimeout((() => {
          var kk;
          const ek = performance.now() - (null !== (kk = dk.current) && void 0 !== kk ? kk : -1 / 0);
          dk.current = null, ek <= mk && Yk()
        }), 0);
        return () => {
          clearTimeout(kk)
        }
      }), [Sk]), (0, Zk.jsxs)(fk.d, {
        className: lk()("PlayerProfileCustomise", {
          PlayerProfileCustomiseLoading: Ck
        }),
        onClick: () => {
          Sk ? Yk() : dk.current = performance.now()
        },
        children: [(0, Zk.jsx)(nk.c, {
          name: "shirt"
        }), wk("general:customize")]
      })
    }
    var gk = Ck(2984),
      Nk = Ck(3111),
      Bk = Ck(39819),
      Fk = Ck(1579);

    function ke(kk) {
      let {
        mode: ek
      } = kk;
      const {
        t: Ck
      } = (0, pk.D)(), [Sk, Tk] = (0, Xk.useState)(!1);
      return "prominent" === ek ? (0, Zk.jsxs)(Fk.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "PlayerProfileLogin PlayerProfileLoginProminent",
        children: [(0, Zk.jsxs)("div", {
          className: "PlayerProfileLoginHeadline",
          children: [(0, Zk.jsx)(nk.c, {
            name: "triangle-exclamation",
            className: "PlayerProfileLoginHeadlineIcon"
          }), Ck("socialBar:logInToSaveProgress")]
        }), (0, Zk.jsx)("div", {
          className: "PlayerProfileLoginBody SmallTextLight",
          children: Ck("savePrompt:popupBodyNoMinutes")
        }), (0, Zk.jsx)(Nk.e, {
          showProgressUpdateMessage: !0
        }), (0, Zk.jsx)(Bk.e, {
          className: "PlayerProfileLoginSignOut"
        })]
      }) : (0, Zk.jsxs)("div", {
        className: "PlayerProfileLogin PlayerProfileLoginQuiet",
        children: [(0, Zk.jsxs)(Fk.e, {
          as: "button",
          level: 3,
          surface: "control",
          type: "button",
          className: "PlayerProfileLoginRow",
          "aria-expanded": Sk,
          onClick: () => {
            Tk(!Sk)
          },
          children: [(0, Zk.jsx)("span", {
            className: "PlayerProfileLoginRowIcon",
            children: (0, Zk.jsx)(nk.c, {
              name: "user"
            })
          }), (0, Zk.jsxs)("span", {
            className: "PlayerProfileLoginRowText",
            children: [(0, Zk.jsx)("span", {
              className: "PlayerProfileLoginRowTitle SmallTextBold",
              children: Ck("homePage:account")
            }), (0, Zk.jsx)("span", {
              className: "PlayerProfileLoginRowSubtitle SmallTextLight",
              children: Ck("quietSignOutOnly" === ek ? "auth:signOut" : Dk.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
            })]
          }), (0, Zk.jsx)(nk.c, {
            name: "angle-down",
            className: "PlayerProfileLoginRowArrow"
          })]
        }), Sk && (0, Zk.jsxs)("div", {
          className: "PlayerProfileLoginOptions",
          children: ["quietSignOutOnly" !== ek && (0, Zk.jsx)(Nk.e, {
            showProgressUpdateMessage: !0
          }), (0, Zk.jsx)(Bk.e, {
            className: "PlayerProfileLoginSignOut"
          })]
        })]
      })
    }
    var ee = Ck(1179),
      Ce = Ck(2832);
    const Xe = "--profile-name-size",
      Se = "PlayerProfileNameOwnRow";

    function oe() {
      const kk = (0, Xk.useRef)(null);
      return (0, Xk.useLayoutEffect)((() => {
        const ek = kk.current;
        if (!ek) return;
        const Ck = () => {
          ! function(kk) {
            var ek;
            kk.style.removeProperty(Xe), kk.classList.remove(Se);
            const Ck = kk.querySelector(".PlayerProfileName"),
              Xk = null === Ck || void 0 === Ck ? void 0 : Ck.querySelector(".TextFromServerEntityName"),
              Sk = kk.querySelector(".PlayerProfileModel");
            if (!Ck || !Xk || !Sk || 0 === Sk.offsetWidth || !(0, ee.c)(Vk.c)) return;
            const Tk = parseFloat(getComputedStyle(Ck).fontSize),
              wk = kk.clientWidth;
            Ck.style.width = "max-content", Ck.style.maxWidth = "none";
            const ik = Math.max(0, Ck.getBoundingClientRect().width - Xk.getBoundingClientRect().width);
            Ck.style.removeProperty("width"), Ck.style.removeProperty("max-width");
            const {
              fontPx: Gk,
              ownRow: Yk
            } = (0, Ce.d)(null !== (ek = Xk.textContent) && void 0 !== ek ? ek : "", {
              besidePx: wk - Sk.offsetWidth - parseFloat(getComputedStyle(kk).columnGap),
              rowPx: wk,
              extraEm: ik / Tk,
              letterSpacingPx: parseFloat(getComputedStyle(Xk).letterSpacing) || 0,
              maxFontPx: Tk
            });
            Gk < Tk && kk.style.setProperty(Xe, `${Gk}px`), kk.classList.toggle(Se, Yk)
          }(ek)
        };
        Ck(), window.addEventListener("resize", Ck);
        const Xk = ek.querySelector(".PlayerProfileModel"),
          Sk = Xk && "undefined" !== typeof ResizeObserver ? new ResizeObserver(Ck) : null;
        return Xk && (null === Sk || void 0 === Sk || Sk.observe(Xk)), () => {
          window.removeEventListener("resize", Ck), null === Sk || void 0 === Sk || Sk.disconnect()
        }
      })), kk
    }
    var Te = Ck(413),
      we = Ck(156);
    const ie = (0, Ck(4988).d)() ? {
      Loader: (0, Xk.lazy)((() => Promise.all([Ck.e(319), Ck.e(314), Ck.e(317), Ck.e(321), Ck.e(352), Ck.e(213)]).then((() => Ck(45234))))),
      prefetch: (kk, ek) => {
        Ck.e(320).then((() => Ck(42782))).then((Ck => {
          Ck.prefetchPlayerAchievements(kk, ek)
        })).catch((kk => {
          console.warn("Failed to prefetch a profile's achievements", kk)
        }))
      }
    } : null;
    var Ge = Ck(7638);
    Ck(10784);
    var Ve = Ck(2079),
      Ye = Ck(7350),
      de = Ck(10787),
      ue = Ck(10795),
      Ke = Ck(8313),
      Qe = Ck(5155);
    const Je = 6;

    function Pe() {
      const {
        t: kk
      } = (0, pk.D)(), {
        userContext: ek
      } = (0, Kk.b)(), Ck = (0, Qe.E)(ek);
      if (null === Ck || 0 === Ck.items.length) return null;
      const Xk = (0, ue.c)(Ck.items),
        Sk = function(kk) {
          return kk.items.filter((kk => kk.isNew)).length
        }(Ck) > 0;
      return (0, Zk.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, Zk.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, Zk.jsx)(Ye.b, {}), kk("metaInventory:title")]
        }), (0, Zk.jsxs)(Ve.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: Ke.c,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, Zk.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: Xk.slice(0, Je).map((kk => (0, Zk.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, Zk.jsx)(de.e, {
                item: kk.items[0]
              }), kk.items.length > 1 && (0, Zk.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", kk.items.length]
              })]
            }, kk.key)))
          }), (0, Zk.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [Sk && (0, Zk.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: kk("metaInventory:new")
            }), kk("metaInventory:seeAll"), (0, Zk.jsx)(nk.c, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function xe(kk) {
      let {
        icon: ek,
        label: Ck,
        value: Xk,
        tone: Sk
      } = kk;
      return (0, Zk.jsxs)(Fk.e, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${Sk}`,
        children: [(0, Zk.jsx)(nk.c, {
          name: ek,
          className: "PlayerProfileStatIcon"
        }), (0, Zk.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Zk.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Ck
          }), (0, Zk.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Xk
          })]
        })]
      })
    }
    var ce = Ck(5780);

    function Ae(kk) {
      var ek;
      let {
        profile: Ck
      } = kk;
      const {
        t: Xk,
        selectedLanguage: Sk
      } = (0, pk.D)();
      let Tk = Xk("homePage:profileUnknown");
      if (Ck.lastOnline) {
        const kk = (0, pk.r)(Sk.code, "homePage:profileTimeAgo");
        Tk = Xk("homePage:profileTimeAgo", {
          time: (0, we.X)(kk, Ck.lastOnline, Date.now())
        })
      }
      let wk = Xk("homePage:profileUnknown");
      Ck.accountCreatedAt && (wk = new Date(Ck.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const ik = null !== (ek = Ck.matchesPlayed) && void 0 !== ek ? ek : 0;
      return (0, Zk.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Ck.timePlayedHidden && (0, Zk.jsx)(xe, {
          tone: "indigo",
          icon: "hourglass",
          label: Xk("homePage:profileTimePlayed"),
          value: (0, ce.e)(Ck.totalPlayMinutes)
        }), (0, Zk.jsx)(xe, {
          tone: "teal",
          icon: "wifi",
          label: Xk("homePage:profileLastOnline"),
          value: Tk
        }), (0, Zk.jsx)(xe, {
          tone: "pink",
          icon: "calendar",
          label: Xk("homePage:profileJoined"),
          value: wk
        }), ik > 0 && (0, Zk.jsx)(xe, {
          tone: "orange",
          icon: "swords",
          label: Xk("homePage:profileMatchesPlayed"),
          value: ik.toLocaleString()
        })]
      })
    }
    var ye = Ck(7146);

    function Ue(kk) {
      let {
        releasedGames: ek
      } = kk;
      const {
        t: Ck
      } = (0, pk.D)();
      return (0, Zk.jsxs)("div", {
        className: "PlayerProfileGames",
        children: [(0, Zk.jsx)("div", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Ck("homePage:profileReleasedGames")
        }), 0 === ek.length && (0, Zk.jsx)("div", {
          className: "PlayerProfileNoGames",
          children: Ck("homePage:profileNoReleasedGames")
        }), ek.length > 0 && (0, Zk.jsx)("div", {
          className: "PlayerProfileGamesGrid",
          children: ek.map((kk => (0, Zk.jsx)(ye.g, {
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
    var Re = Ck(39826),
      le = Ck(7646);
    var pe = Ck(5887),
      ne = Ck(1884),
      fe = Ck(7724),
      Ze = Ck(7730);

    function ae(kk, ek, Ck) {
      const Xk = [];
      for (let Sk = Ck - (0, le.r)(Ck); Sk + le.d > ek; Sk -= le.d) {
        const Tk = [];
        for (let Xk = Sk; Xk < Sk + le.d; Xk++) Tk.push(Xk < ek || Xk > Ck ? null : {
          day: Xk,
          played: kk.has(Xk)
        });
        Xk.push({
          start: Sk,
          days: Tk
        })
      }
      return Xk
    }
    const qe = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function be(kk) {
      return kk instanceof HTMLElement && void 0 !== kk.dataset.day ? {
        element: kk,
        day: Number(kk.dataset.day)
      } : null
    }
    const re = (0, Xk.memo)((function(kk) {
        var ek, Ck, Sk, Tk;
        let {
          playDays: wk,
          hidden: ik,
          extraPlayedDay: Gk,
          visibility: Vk,
          onVisibilityChange: Yk,
          userContext: dk,
          ownStreak: uk,
          streakSaveWaitMs: Kk,
          lastInGameDays: Qk,
          onStreakSaved: Jk
        } = kk;
        const {
          t: Pk,
          selectedLanguage: xk
        } = (0, pk.D)(), [ck, Ak] = (0, Xk.useState)("last12Months"), [yk, Uk] = (0, Xk.useState)(null), [Rk, nk] = (0, Xk.useState)(null), {
          played: fk,
          lastDay: ak
        } = (0, Xk.useMemo)((() => {
          const kk = new Set((0, le.o)(wk));
          return null !== Gk && kk.add(Gk), {
            played: kk,
            lastDay: Math.max((0, le.l)(), ...kk)
          }
        }), [wk, Gk]), qk = (0, Xk.useMemo)((() => new Set(null === uk || void 0 === uk ? void 0 : uk.savedPlayDays)), [null === uk || void 0 === uk ? void 0 : uk.savedPlayDays]), rk = (0, Xk.useMemo)((() => new Set(null === uk || void 0 === uk ? void 0 : uk.frozenPlayDays)), [null === uk || void 0 === uk ? void 0 : uk.frozenPlayDays]), Mk = null !== (ek = null === uk || void 0 === uk ? void 0 : uk.streakSavePrice) && void 0 !== ek ? ek : null, jk = null !== (Ck = null === uk || void 0 === uk ? void 0 : uk.streakFreezePrice) && void 0 !== Ck ? Ck : null, Lk = null !== Mk, zk = (0, Xk.useMemo)((() => {
          if (!Lk) return null;
          const kk = function(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let Xk = ek - 1; Xk >= ek - Ck; Xk--)
              if (!kk.has(Xk)) return kk.has(Xk - 1) ? Xk : null;
            return null
          }(new Set((0, le.o)(wk)), ak);
          return null !== kk && null !== Qk && kk >= Qk.first && kk <= Qk.last ? null : kk
        }), [Lk, wk, ak, Qk]), hk = null !== zk || null !== jk, [Dk, Ek] = (0, Xk.useState)(0), sk = (0, Xk.useMemo)((() => {
          var kk;
          const ek = null === Qk ? null : null !== (kk = Qk.endedAt) && void 0 !== kk ? kk : Date.now(),
            Ck = Math.max(Date.now() + Kk, null === ek ? 0 : ek + 3e5);
          return Ck > Date.now() ? Ck : null
        }), [Kk, Qk, wk, Dk]);
        (0, Xk.useEffect)((() => {
          if (null === sk || !hk) return;
          const kk = setTimeout((() => {
            Jk().finally((() => {
              Ek((kk => kk + 1))
            }))
          }), sk - Date.now());
          return () => {
            clearTimeout(kk)
          }
        }), [sk, hk, Jk]);
        const Ik = (0, Xk.useCallback)(((kk, ek) => {
            nk(null === kk ? null : {
              refusal: kk,
              day: ek
            })
          }), []),
          [tk, Wk] = (0, Xk.useState)(null),
          Hk = null === Rk || null === zk || Rk.day !== zk && "dayChanged" !== Rk.refusal || "inGame" === Rk.refusal && null === sk ? null : Rk.refusal,
          vk = (0, le.u)(ak),
          {
            weeks: mk,
            daysPlayed: Ok,
            streak: gk
          } = (0, Xk.useMemo)((() => {
            const {
              first: kk,
              last: ek
            } = (0, le.k)(ck, ak);
            let Ck = 0;
            for (const Xk of fk) Xk >= kk && Xk <= ek && !rk.has(Xk) && Ck++;
            return {
              weeks: ae(fk, kk, ek),
              daysPlayed: Ck,
              streak: (0, le.j)(fk, ak)
            }
          }), [fk, ak, ck, rk]),
          Nk = (0, Xk.useMemo)((() => {
            const kk = [{
              value: "last12Months",
              label: Pk("homePage:profileDaysPlayedLast12Months")
            }];
            for (let ek = vk; ek >= le.h; ek--) kk.push({
              value: String(ek),
              label: String(ek)
            });
            return kk
          }), [vk, Pk]),
          Bk = (0, Xk.useMemo)((() => new Intl.DateTimeFormat(xk.code, {
            month: "short",
            timeZone: "UTC"
          })), [xk.code]),
          ke = (0, Xk.useMemo)((() => le.v.map((kk => ({
            value: kk,
            label: Pk(qe[kk])
          })))), [Pk]),
          ee = (0, Xk.useCallback)((kk => {
            if ("mouse" !== kk.pointerType) return;
            const ek = be(kk.target),
              Ck = kk.target === kk.currentTarget || kk.target instanceof HTMLElement && kk.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === ek && Ck || Uk(ek)
          }), []),
          Ce = (0, Xk.useCallback)((kk => {
            "mouse" === kk.pointerType && Uk(null)
          }), []),
          Xe = (0, Xk.useCallback)((kk => {
            Uk(be(kk.target))
          }), []),
          Se = (0, Xk.useCallback)((() => {
            Uk(null)
          }), []);
        return (0, Zk.jsxs)(Fk.e, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [ik && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: Pk("homePage:profileDaysPlayed")
            }), (0, Zk.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: Pk("homePage:profileDaysPlayedHidden")
            })]
          }), !ik && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, Zk.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === Ok ? Pk("homePage:profileDaysPlayedCountOne") : Pk("homePage:profileDaysPlayedCount", {
                  count: Ok.toLocaleString(xk.code)
                })
              }), gk > 0 && (0, Zk.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: Pk("homePage:profileDaysPlayedStreak", {
                  count: gk.toLocaleString(xk.code)
                })
              }), (null !== Mk || null !== jk) && (0, Zk.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== zk && null !== Mk && (0, Zk.jsx)(Ze.b, {
                  day: zk,
                  today: ak,
                  played: fk,
                  price: Mk,
                  disabled: null !== sk,
                  userContext: dk,
                  onSaved: Jk,
                  onError: Ik
                }), null !== jk && (0, Zk.jsx)(bk.d, {
                  held: null !== (Sk = null === uk || void 0 === uk ? void 0 : uk.streakFreezes) && void 0 !== Sk ? Sk : 0,
                  price: jk,
                  disabled: null !== sk,
                  userContext: dk,
                  onBought: Jk,
                  onError: Wk
                })]
              }), (0, Zk.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, Zk.jsx)(pe.c, {
                  options: Nk,
                  value: null !== (Tk = Nk.find((kk => kk.value === String(ck)))) && void 0 !== Tk ? Tk : Nk[0],
                  onChange: kk => {
                    Uk(null), Ak("last12Months" === kk.value ? "last12Months" : Number(kk.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Vk && (0, Zk.jsx)(pe.c, {
                  options: ke,
                  value: Vk,
                  label: Pk("homePage:profileVisibility"),
                  onChange: kk => {
                    kk.value !== Vk && Yk(kk.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, Zk.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              "data-click-sound": "off",
              onPointerOver: ee,
              onPointerLeave: Ce,
              onClick: Xe,
              children: mk.map((kk => {
                let {
                  start: ek,
                  days: Ck
                } = kk;
                const Xk = function(kk) {
                  for (const ek of kk)
                    if (null !== ek && 1 === new Date(ek.day * we.f).getUTCDate()) return ek.day;
                  return null
                }(Ck);
                return (0, Zk.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, Zk.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === Xk ? null : Bk.format(Xk * we.f)
                  }), Ck.map(((kk, ek) => (0, Zk.jsx)("div", {
                    className: lk()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === kk || void 0 === kk ? void 0 : kk.played,
                      PlayerProfilePlayGraphSaved: null !== kk && qk.has(kk.day),
                      PlayerProfilePlayGraphFrozen: null !== kk && rk.has(kk.day),
                      PlayerProfilePlayGraphOutside: null === kk,
                      PlayerProfilePlayGraphShown: null !== kk && kk.day === (null === yk || void 0 === yk ? void 0 : yk.day)
                    }),
                    "data-day": null === kk ? void 0 : kk.day
                  }, ek)))]
                }, ek)
              }))
            }), null !== yk && (0, Zk.jsx)(ne.j, {
              reference: yk.element,
              placement: "top",
              className: "",
              onPressOutside: Se,
              children: rk.has(yk.day) ? Pk("streakSave:frozenDay", {
                day: (0, fe.b)(xk.code, yk.day)
              }) : qk.has(yk.day) ? Pk("streakSave:savedDay", {
                day: (0, fe.b)(xk.code, yk.day)
              }) : (0, fe.b)(xk.code, yk.day)
            }), null !== Hk && (0, Zk.jsx)(Ze.d, {
              refusal: Hk
            }), null === Hk && null !== tk && (0, Zk.jsx)(Ze.d, {
              refusal: tk
            }), null === Hk && null === tk && hk && null !== sk && (0, Zk.jsx)(Ze.g, {})]
          })]
        })
      })),
      Me = {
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
      je = (Object.keys(Me), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);

    function Le(kk) {
      if ("string" !== typeof kk) return null;
      const ek = kk.indexOf(":"),
        Ck = kk.slice(0, ek),
        Xk = kk.slice(ek + 1);
      return ek <= 0 || ! function(kk) {
        return "string" === typeof kk && Object.prototype.hasOwnProperty.call(Me, kk)
      }(Ck) || ! function(kk) {
        return "string" === typeof kk && je.test(kk)
      }(Xk) ? null : {
        family: Ck,
        month: Xk
      }
    }

    function ze(kk) {
      return null !== Le(kk)
    }

    function he(kk) {
      return Me[Le(kk).family]
    }

    function De(kk) {
      const [ek, Ck] = kk.split("-").map(Number);
      return Date.UTC(ek, Ck - 1, 1)
    }
    var Ee = Ck(1874),
      se = Ck(5601),
      Ie = Ck(1618);
    const te = {
      rare: "PlayerProfileTagRare",
      epic: "PlayerProfileTagEpic",
      legendary: "PlayerProfileTagLegendary"
    };

    function We() {
      const {
        t: kk,
        selectedLanguage: ek
      } = (0, pk.D)(), Ck = (0, Xk.useMemo)((() => new Intl.DateTimeFormat(ek.code, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })), [ek.code]);
      return ek => {
        const {
          month: Xk
        } = Le(ek);
        return kk(he(ek).nameKey, {
          month: Ck.format(De(Xk))
        })
      }
    }

    function He(kk) {
      var ek;
      let {
        profileTags: Ck
      } = kk;
      const {
        t: Xk
      } = (0, pk.D)(), Sk = We(), Tk = null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.tags.filter(ze)) && void 0 !== ek ? ek : [];
      return Ck && 0 !== Tk.length ? (0, Zk.jsxs)("div", {
        className: "PlayerProfileTags",
        children: [(0, Zk.jsx)("div", {
          className: "PlayerProfileTagsTitle SmallTextBold",
          children: Xk("homePage:profileTagsTitle")
        }), (0, Zk.jsx)("div", {
          className: "PlayerProfileTagsList",
          children: Tk.map((kk => {
            const ek = Sk(kk);
            return (0, Zk.jsx)("button", {
              type: "button",
              className: lk()("PlayerProfileTag", te[he(kk).rarity]),
              onClick: () => {
                var ek;
                Ee.NotificationProvider.showCustomPopup({
                  body: (0, Zk.jsx)(me, {
                    tag: kk,
                    holders: Ck.holders[kk],
                    detail: null === (ek = Ck.details) || void 0 === ek ? void 0 : ek[kk]
                  }),
                  middleScreenPopupClassName: "PlayerProfileTagPopup"
                })
              },
              children: ek
            }, kk)
          }))
        })]
      }) : null
    }
    const ve = {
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

    function me(kk) {
      let {
        tag: ek,
        holders: Ck,
        detail: Xk
      } = kk;
      const {
        t: Sk
      } = (0, pk.D)(), Tk = We(), {
        rarity: wk,
        descriptionKey: ik
      } = he(ek), Gk = function(kk) {
        const {
          t: ek
        } = (0, pk.D)();
        if (!kk) return null;
        const Ck = [];
        void 0 !== kk.place && Ck.push(ek("homePage:profileTagDetailPlace", {
          place: kk.place
        }));
        const Xk = void 0 !== kk.team ? ve[kk.team] : void 0;
        return Xk && (Ck.push(ek(Xk.team)), void 0 !== kk.teamWon && Ck.push(ek(kk.teamWon ? Xk.won : Xk.lost))), Ck.length > 0 ? Ck.join(" \xb7 ") : null
      }(Xk);
      let Vk = null;
      return 1 === Ck ? Vk = Sk("homePage:profileTagOnlyHolder") : void 0 !== Ck && (Vk = Sk("homePage:profileTagHolders", {
        count: Ck
      })), (0, Zk.jsxs)("div", {
        className: lk()("PlayerProfileTagDetail", te[wk]),
        children: [(0, Zk.jsxs)(Ie.c, {
          children: [(0, Zk.jsx)(se.b, {
            tier: wk,
            className: "PlayerProfileTagDetailRarity"
          }), (0, Zk.jsx)("div", {
            className: "PlayerProfileTagDetailName",
            children: Tk(ek)
          })]
        }), (0, Zk.jsxs)("div", {
          className: "PlayerProfileTagDetailBody",
          children: [(0, Zk.jsx)("div", {
            className: "PlayerProfileTagDetailDescription",
            children: Sk(ik)
          }), null !== Gk && (0, Zk.jsx)("div", {
            className: "PlayerProfileTagDetailHolder",
            children: Gk
          }), null !== Vk && (0, Zk.jsx)("div", {
            className: "PlayerProfileTagDetailHolders",
            children: Vk
          })]
        })]
      })
    }
    var Oe = Ck(10923),
      ge = Ck(11046);

    function Ne(kk) {
      let {
        name: ek,
        isOwnProfile: Ck,
        source: Xk,
        goTo: Sk,
        openFullList: Tk,
        openOverlay: wk = Oe.f
      } = kk;
      const {
        t: ik
      } = (0, pk.D)();
      return (0, Zk.jsx)(ge.f, {
        className: "PlayerProfileMatchHistory",
        title: ik("matchHistory:title"),
        texts: (0, Oe.b)(ik, ek, Ck),
        source: Xk,
        onOpen: kk => {
          wk({
            name: ek,
            isOwnProfile: Ck,
            source: Xk,
            start: {
              kind: "match",
              entry: kk
            },
            goTo: Sk
          })
        },
        onSeeMore: Tk,
        seeMoreAnalytics: {
          id: "profile.match_history_see_more"
        }
      })
    }
    var Be = Ck(8030),
      Fe = Ck(11060),
      kC = Ck(11072),
      eC = Ck(11033),
      CC = Ck(10900);
    const XC = ["playDays", "timePlayed", "matchesPlayed", "matchHistory"],
      SC = le.v;
    var oC = Ck(7345),
      TC = Ck(5670);
    const wC = {
        playDays: "homePage:profileDaysPlayed",
        timePlayed: "homePage:profileTimePlayed",
        matchesPlayed: "homePage:profileMatchesPlayed",
        matchHistory: "playerProfile:privacyMatchHistory"
      },
      iC = {
        matchHistory: "playerProfile:privacyMatchHistoryNote"
      },
      GC = {
        gameAndTime: "friendsFeed:playsGameAndTime",
        gameOnly: "friendsFeed:playsGameOnly",
        hidden: "friendsFeed:hidden"
      },
      VC = {
        shown: "friendsFeed:shown",
        hidden: "friendsFeed:hidden"
      };

    function YC(kk) {
      let {
        labelKey: ek,
        noteKey: Ck,
        values: Xk,
        valueLabelKeys: Sk,
        value: Tk,
        onChange: wk,
        className: ik
      } = kk;
      const {
        t: Gk
      } = (0, pk.D)();
      return (0, Zk.jsxs)("div", {
        className: void 0 === ik ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${ik}`,
        children: [(0, Zk.jsx)("div", {
          className: "PlayerProfilePrivacySectionLabel SmallTextBold",
          children: Gk(ek)
        }), void 0 !== Ck && (0, Zk.jsx)("div", {
          className: "PlayerProfilePrivacySectionNote SmallTextLight",
          children: Gk(Ck)
        }), (0, Zk.jsx)(TC.e, {
          options: Xk.map((kk => ({
            value: kk,
            label: Gk(Sk[kk])
          }))),
          value: Tk,
          onChange: wk,
          ariaLabel: Gk(ek)
        })]
      })
    }

    function dC(kk) {
      let {
        privacy: ek,
        setPrivacy: Ck
      } = kk;
      const {
        t: Xk
      } = (0, pk.D)();
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsxs)("div", {
          className: "PlayerProfilePrivacyHeading",
          children: [(0, Zk.jsx)("div", {
            className: "PlayerProfilePrivacySectionLabel SmallTextBold",
            children: Xk("friendsFeed:privacyTitle")
          }), (0, Zk.jsx)("div", {
            className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
            children: Xk("friendsFeed:privacySubtitle")
          })]
        }), (0, Zk.jsx)(YC, {
          labelKey: "friendsFeed:privacyPlays",
          className: "PlayerProfilePrivacySectionLongOptions",
          values: CC.f,
          valueLabelKeys: GC,
          value: ek.ffPlays,
          onChange: kk => {
            Ck("ffPlays", kk)
          }
        }), (0, Zk.jsx)(YC, {
          labelKey: "friendsFeed:privacyStreaks",
          values: CC.j,
          valueLabelKeys: VC,
          value: ek.ffStreaks,
          onChange: kk => {
            Ck("ffStreaks", kk)
          }
        })]
      })
    }

    function uC(kk) {
      var ek;
      let {
        privacy: Ck,
        setVisibility: Xk,
        setFeedPrivacy: Sk
      } = kk;
      const {
        t: Tk
      } = (0, pk.D)(), wk = (0, oC.f)(Ck), ik = null === wk || void 0 === wk ? void 0 : wk.profile, Gk = null !== (ek = null === wk || void 0 === wk ? void 0 : wk.feed) && void 0 !== ek ? ek : null;
      return (0, Zk.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, Zk.jsx)(Ie.c, {
          children: Tk("homePage:profilePrivacy")
        }), (0, Zk.jsxs)("div", {
          className: "PlayerProfilePrivacySections",
          children: [XC.map((kk => {
            var ek;
            return (0, Zk.jsx)(YC, {
              labelKey: wC[kk],
              noteKey: iC[kk],
              values: SC,
              valueLabelKeys: qe,
              value: null !== (ek = null === ik || void 0 === ik ? void 0 : ik[kk]) && void 0 !== ek ? ek : null,
              onChange: ek => {
                Xk(kk, ek)
              }
            }, kk)
          })), Gk && (0, Zk.jsx)(dC, {
            privacy: Gk,
            setPrivacy: Sk
          })]
        })]
      })
    }

    function KC(kk) {
      let {
        privacy: ek,
        setVisibility: Ck,
        feedPrivacy: Sk,
        setFeedPrivacy: Tk
      } = kk;
      const {
        t: wk
      } = (0, pk.D)(), ik = (0, Xk.useMemo)((() => new oC.d), []);
      (0, Xk.useEffect)((() => {
        ik.set({
          profile: ek,
          feed: Sk
        })
      }), [ik, ek, Sk]);
      const Gk = (0, Xk.useRef)(Ck);
      Gk.current = Ck;
      const Vk = (0, Xk.useRef)(Tk);
      Vk.current = Tk;
      const Yk = (0, Xk.useRef)(null);
      return (0, Xk.useEffect)((() => () => {
        var kk;
        null === (kk = Yk.current) || void 0 === kk || kk.tearDownNotification()
      }), []), (0, Zk.jsxs)(Fk.e, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var kk;
          null === (kk = Yk.current) || void 0 === kk || kk.tearDownNotification(), Yk.current = Ee.NotificationProvider.showCustomPopup({
            body: (0, Zk.jsx)(uC, {
              privacy: ik,
              setVisibility: (kk, ek) => {
                Gk.current(kk, ek)
              },
              setFeedPrivacy: (kk, ek) => {
                Vk.current(kk, ek)
              }
            })
          })
        },
        children: [(0, Zk.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, Zk.jsx)(nk.c, {
            name: "lock"
          })
        }), (0, Zk.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, Zk.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: wk("homePage:profilePrivacy")
          }), (0, Zk.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: wk("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, Zk.jsx)(nk.c, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    const QC = (0, Xk.lazy)(Lk.d),
      JC = 2e3;

    function PC(kk) {
      var ek, Ck, Sk;
      let {
        profile: Tk,
        isOwnProfile: wk,
        userContext: ik,
        loginMode: Gk,
        ownPrivacy: {
          privacy: Vk,
          setVisibility: Yk
        },
        friendsFeed: dk,
        ownAchievementsPlayer: uk,
        refetchProfile: Kk,
        matchHistorySource: Qk
      } = kk;
      const Jk = (0, Ve.useNavigatePreserveSearch)(),
        xk = (0, Xk.useCallback)((kk => {
          Yk("playDays", kk)
        }), [Yk]),
        ck = (0, Fe.e)(wk, Tk ? (0, eC.Q)(Tk) : null),
        Ak = Tk && (null !== (ek = Tk.urlId) && void 0 !== ek ? ek : Tk.player.name.toLowerCase()),
        [yk, Uk] = (0, Xk.useState)(null),
        Rk = (0, Xk.useCallback)((() => {
          Uk(Ak)
        }), [Ak]);
      if ((0, Xk.useEffect)((() => {
          if (null === Ak) return;
          const kk = setTimeout((() => {
            Uk(Ak)
          }), JC);
          return () => {
            clearTimeout(kk)
          }
        }), [Ak]), !Tk) return null !== yk && Uk(null), (0, Zk.jsx)("div", {
        className: "PlayerProfileRight",
        children: (0, Zk.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Zk.jsx)(Pk.b, {})
        })
      });
      const lk = wk && ik.playerHasRank("youtuber"),
        pk = null === ie || void 0 === ie ? void 0 : ie.Loader,
        nk = !pk || yk === Ak,
        fk = ck.clips,
        ak = (0, Be.k)({
          urlId: Tk.urlId,
          name: Tk.player.name
        });
      return (0, Zk.jsxs)("div", {
        className: "PlayerProfileRight",
        children: ["prominent" === Gk && (0, Zk.jsx)(ke, {
          mode: "prominent"
        }), (0, Zk.jsx)(Ae, {
          profile: Tk
        }), (0, Zk.jsx)(He, {
          profileTags: Tk.profileTags
        }), wk && (0, Zk.jsx)(Pe, {}), void 0 !== Tk.playDays && (0, Zk.jsx)(re, {
          playDays: Tk.playDays,
          hidden: !0 === Tk.playDaysHidden,
          extraPlayedDay: wk && void 0 !== Tk.playDaysVisibility ? (0, Ge.e)(Tk.player.name) : null,
          visibility: null !== (Ck = null === Vk || void 0 === Vk ? void 0 : Vk.playDays) && void 0 !== Ck ? Ck : null,
          onVisibilityChange: xk,
          userContext: ik,
          ownStreak: wk ? Tk : null,
          streakSaveWaitMs: wk && null !== (Sk = Tk.streakSaveWaitMs) && void 0 !== Sk ? Sk : 0,
          lastInGameDays: wk ? (0, Ge.b)(Tk.player.name) : null,
          onStreakSaved: Kk
        }, Tk.player.name), null !== Qk && (0, Zk.jsx)(Ne, {
          name: Tk.player.name,
          isOwnProfile: wk,
          source: Qk,
          goTo: Jk,
          openFullList: () => {
            const kk = (0, Be.c)({
              urlId: Tk.urlId,
              name: Tk.player.name
            });
            null === kk ? (0, Oe.f)({
              name: Tk.player.name,
              isOwnProfile: wk,
              source: Qk,
              start: {
                kind: "list"
              },
              goTo: Jk
            }) : Jk(kk)
          }
        }, `matchHistory:${Ak}`), null !== fk && (0, Zk.jsx)(kC.b, {
          clips: fk,
          saver: ck.saver,
          goTo: Jk,
          openFullList: null === ak ? null : () => {
            Jk(ak)
          }
        }, `savedMatches:${Tk.player.name}:${String(ck.sample)}`), pk && (0, Zk.jsx)(Xk.Suspense, {
          fallback: null,
          children: (0, Zk.jsx)(pk, {
            player: wk ? uk : Tk.player,
            isOwnProfile: wk,
            onSettled: Rk
          }, Ak)
        }), nk && (0, Zk.jsxs)(Zk.Fragment, {
          children: [(Tk.socialLinks.length > 0 || lk) && (0, Zk.jsx)(Re.b, {
            socialLinks: Tk.socialLinks,
            editable: lk,
            userContext: ik,
            onLinksUpdated: Kk
          }), (0, Zk.jsx)(Ue, {
            releasedGames: Tk.releasedGames
          }), dk.feed && (0, Zk.jsx)(Xk.Suspense, {
            fallback: null,
            children: (0, Zk.jsx)(QC, {
              feed: dk.feed
            })
          }), ("quiet" === Gk || "quietSignOutOnly" === Gk) && (0, Zk.jsx)(ke, {
            mode: Gk
          }), wk && void 0 !== Tk.privacy && null !== Vk && (0, Zk.jsx)(KC, {
            privacy: Vk,
            setVisibility: Yk,
            feedPrivacy: dk.privacy,
            setFeedPrivacy: dk.setPrivacy
          })]
        })]
      })
    }
    var xC = Ck(6258),
      cC = Ck(83);

    function AC() {
      var kk, ek, Ck, Rk;
      const pk = (0, Vk.s)(),
        {
          playerName: nk,
          playerUrlName: fk
        } = (0, Sk.F)(),
        rk = (0, Sk.x)(),
        sk = (0, Tk.e)(rk.pathname),
        tk = sk && ("urlId" in sk ? `urlId:${sk.urlId}` : `name:${sk.lowerCaseName}`),
        Wk = (0, Xk.useRef)(tk);
      Wk.current = tk;
      const {
        userContext: Hk,
        isUserContextUpdating: vk
      } = (0, Kk.b)(), mk = (0, Xk.useRef)(null), Nk = (0, Xk.useRef)(null), Bk = (0, Xk.useRef)(null), Fk = (0, Xk.useRef)(!1), ke = (0, Xk.useRef)(null), [ee, Ce] = (0, Xk.useState)((() => {
        const kk = sk && ck.e.peek(Hk, sk);
        return kk ? {
          status: "loaded",
          profile: kk,
          playerKey: tk
        } : {
          status: "loading"
        }
      })), [Xe, Se] = (0, Xk.useState)(0);
      (0, Xk.useEffect)(xk.l, []), (0, uk.b)();
      const Ge = (0, Ak.o)(),
        {
          isOwnPath: Ye,
          ownNamePlayer: de,
          ownAchievementsPlayer: ue
        } = function(kk, ek, Ck) {
          var Sk;
          const Tk = ek.getPlayerName(),
            wk = !Ck && null !== kk && "lowerCaseName" in kk && "" !== Tk && kk.lowerCaseName === Tk.toLowerCase(),
            ik = (0, Xk.useMemo)((() => ({
              name: Tk
            })), [Tk]);
          (0, Xk.useEffect)((() => {
            wk && (null === ie || void 0 === ie || ie.prefetch(ek, ik))
          }), [wk, ek]);
          const Gk = null !== (Sk = ek.getPlayerCosmetics().nameColour) && void 0 !== Sk ? Sk : Te.d,
            Vk = (0, Xk.useMemo)((() => {
              const kk = ek.getPlayerRanks();
              return {
                name: Tk,
                ranks: kk,
                nameColour: (0, we.Zb)(kk, Gk)
              }
            }), [ek, Tk, Gk]);
          return {
            isOwnPath: wk,
            ownNamePlayer: Vk,
            ownAchievementsPlayer: ik
          }
        }(sk, Hk, vk),
        [Ke] = (0, Xk.useState)("loading" === ee.status && !Ye);
      (0, Xk.useEffect)((() => {
        var kk, ek;
        if (vk) return;
        if (!sk) return void Ce({
          status: "notFound",
          playerKey: tk
        });
        const Ck = "urlId" in sk && (null === (kk = Nk.current) || void 0 === kk ? void 0 : kk.urlId) === sk.urlId && Bk.current === Hk;
        if (Ck && Fk.current) return;
        const Xk = Ck ? null : ck.e.peek(Hk, sk);
        let Sk = !1;
        const Tk = kk => "loaded" === kk.status && (kk.playerKey === tk || "urlId" in sk && kk.profile.urlId === sk.urlId);
        Xk ? (Bk.current = Hk, Fk.current = !1, Ce({
          status: "loaded",
          profile: Xk,
          playerKey: tk
        }), ck.e.invalidate(sk)) : Ce((kk => Tk(kk) ? kk : {
          status: "loading"
        }));
        return (null !== (ek = (0, Gk.j)(Hk, sk)) && void 0 !== ek ? ek : (0, ik.f)(Hk, sk)).then((kk => {
          Sk || ("loaded" === kk.status && (Bk.current = Hk, Fk.current = !0), Ce((ek => "failed" === kk.status && Tk(ek) ? ek : {
            ...kk,
            playerKey: tk
          })))
        })), () => {
          Sk = !0
        }
      }), [vk, tk, Hk, Xe]);
      const Qe = "loading" === ee.status || ee.playerKey === tk || "loaded" === ee.status && !!sk && "urlId" in sk && ee.profile.urlId === sk.urlId ? ee : {
          status: "loading"
        },
        Je = "loaded" === Qe.status ? Qe.profile : null,
        Pe = "loading" === Qe.status ? null : (0, ik.e)(Qe),
        xe = null !== Je && void 0 !== Je && Je.urlId ? (0, Tk.h)({
          urlId: Je.urlId,
          name: Je.player.name
        }) : null;
      (0, Yk.g)(xe);
      const ce = null !== Je && void 0 !== Je && Je.player.cosmetics.profileEffect ? Uk.g[Je.player.cosmetics.profileEffect] : void 0,
        Ae = null !== Je && !vk && Hk.getPlayerName().toLowerCase() === Je.player.name.toLowerCase(),
        ye = (0, zk.c)(null === Je || void 0 === Je ? void 0 : Je.player.name),
        Ue = Ae || Ye;
      Nk.current = Je;
      const Re = (0, Xk.useCallback)((() => {
          if (!sk) return Promise.resolve(!1);
          ck.e.invalidate(sk);
          const kk = ck.e.get(Hk, sk).then((ek => {
            const Ck = ke.current;
            return Ck && Ck !== kk ? Ck : Wk.current === tk && (Fk.current = !0, Ce({
              status: "loaded",
              profile: ek,
              playerKey: tk
            }), !0)
          })).catch((ek => {
            console.error("Failed to refresh user profile", ek);
            const Ck = ke.current;
            return !(!Ck || Ck === kk) && Ck
          }));
          return ke.current = kk, kk
        }), [tk, Hk]),
        le = (0, Xk.useMemo)((() => function(kk) {
          return null !== kk && void 0 !== kk && kk.privacy ? kk.privacy : void 0 === (null === kk || void 0 === kk ? void 0 : kk.playDaysVisibility) ? null : {
            playDays: kk.playDaysVisibility
          }
        }(Je)), [Je]),
        pe = (0, Lk.g)(Hk, Ue ? Lk.e : ye && null !== (kk = null === Je || void 0 === Je ? void 0 : Je.urlId) && void 0 !== kk ? kk : null),
        ne = pe.refetch,
        fe = (0, Xk.useCallback)((kk => ("playDays" !== kk && "timePlayed" !== kk || ne(), Re())), [Re, ne]),
        Ze = function(kk, ek, Ck, Sk) {
          const {
            picks: Tk,
            setPick: wk
          } = (0, Mk.e)(kk, ek, jk, Sk, "Failed to set profile visibility");
          return {
            privacy: (0, Xk.useMemo)((() => null === Ck ? null : {
              ...Ck,
              ...Tk
            }), [Ck, Tk]),
            setVisibility: wk
          }
        }(Hk, null !== (ek = null === Je || void 0 === Je ? void 0 : Je.player.name) && void 0 !== ek ? ek : null, le, fe),
        ae = function(kk) {
          const {
            userContext: ek,
            isUserContextUpdating: Ck
          } = (0, Kk.b)(), Xk = (0, gk.k)({
            enabled: kk && !Ck
          });
          return kk && null !== Xk ? ek.isLoggedIn() ? Xk.length > 0 ? "quiet" : Dk.featureFlags.useLogin ? "quietSignOutOnly" : null : Xk.length > 0 ? "prominent" : null : null
        }(Ue),
        {
          isEditingName: qe,
          startEditingName: be,
          stopEditingName: re,
          onOwnNameChanged: Me
        } = function(kk, ek, Ck, Sk) {
          const wk = (0, Ve.useNavigatePreserveSearch)(),
            [ik, Gk] = (0, Xk.useState)(!1),
            Vk = (0, Xk.useRef)(null);
          return (0, Xk.useEffect)((() => {
            Gk(!1)
          }), [kk]), {
            isEditingName: ik,
            startEditingName: (0, Xk.useCallback)((kk => {
              Vk.current = kk, Gk(!0)
            }), []),
            stopEditingName: (0, Xk.useCallback)((() => {
              Gk(!1)
            }), []),
            onOwnNameChanged: (0, Xk.useCallback)((kk => {
              var Xk;
              const ik = Vk.current;
              Vk.current = null;
              const Yk = null !== ik && (null === (Xk = ek.current) || void 0 === Xk ? void 0 : Xk.player.name) === ik.player.name && ek.current.urlId === ik.urlId;
              (0, cC.unstable_batchedUpdates)((() => {
                Gk(!1), Yk && ik.urlId && Ck((ek => "loaded" !== ek.status || ek.profile.urlId !== ik.urlId ? ek : {
                  ...ek,
                  profile: {
                    ...ek.profile,
                    player: {
                      ...ek.profile.player,
                      name: kk
                    }
                  }
                }))
              })), Yk && (ik.urlId ? Sk() : wk((0, Tk.h)({
                name: kk
              }), {
                replace: !0
              }))
            }), [Sk, ek, Ck])
          }
        }(tk, Nk, Ce, Re);
      ! function(kk, ek, Ck, Sk, wk) {
        const ik = (0, Ve.useNavigatePreserveSearch)(),
          Gk = (0, Xk.useRef)(null);
        (0, Xk.useEffect)((() => {
          if (wk || !kk) return;
          if (ek) return void(Gk.current = {
            playerKey: Ck,
            userContext: Sk
          });
          const Xk = Gk.current;
          if (Gk.current = null, (null === Xk || void 0 === Xk ? void 0 : Xk.playerKey) !== Ck || Xk.userContext === Sk) return;
          const Vk = Sk.getPlayerName();
          Vk ? ik((0, Tk.h)({
            name: Vk
          }), {
            replace: !0
          }) : (0, Ve.navigateToHomePage)()
        }), [wk, kk, ek, Ck, Sk])
      }(Je, Ae, tk, Hk, vk), (0, Ek.c)((() => {
        qe ? re() : (0, yk.h)()
      }));
      const je = (0, Xk.useRef)(!1);
      (0, Xk.useEffect)((() => {
        je.current = (0, dk.d)(rk.state) || je.current && (0, Yk.d)(rk.state)
      }), [rk.key]);
      const Le = !(0, Yk.c)(xe, rk.pathname);
      (0, Xk.useEffect)((() => {
        je.current && Je && Ae && Le && (je.current = !1, be(Je))
      }), [Je, Ae, Le, tk, be]), (0, bk.l)(Ae ? Je : null, Hk, Re);
      const ze = (0, qk.o)().version;
      (0, Xk.useEffect)((() => {
        ze > 0 && Ae && Re()
      }), [ze]);
      const he = "loading" === Qe.status && Ye,
        De = Hk.getPlayerCosmetics(),
        Ee = (0, Xk.useRef)(null);
      Ee.current = he ? De : null;
      const se = Je ? Je.player.cosmetics : De,
        Ie = function(kk, ek, Ck, Sk) {
          const Tk = (0, Xk.useCallback)((() => {
            var kk, Xk, Tk;
            const wk = null !== (kk = null === (Xk = ek.current) || void 0 === Xk ? void 0 : Xk.player.cosmetics) && void 0 !== kk ? kk : null === Sk || void 0 === Sk ? void 0 : Sk.current;
            return !(!wk || null === (Tk = Ck.current) || void 0 === Tk || !Tk.isReady()) && (Ck.current.setAllCosmetics(wk), !0)
          }), [ek, Ck, Sk]);
          return (0, Xk.useEffect)((() => {
            if (!kk) return;
            let ek, Ck = !1;
            const Xk = () => {
              Ck || Tk() || (ek = setTimeout(Xk, 100))
            };
            return Xk(), () => {
              Ck = !0, clearTimeout(ek)
            }
          }), [kk, Tk]), Tk
        }(Je, Nk, mk, Ee),
        te = (0, xC.f)("matchHistory"),
        We = (0, Xk.useMemo)((() => sk && !vk ? (0, Fe.d)(Hk, sk, Ae, te) : null), [tk, Hk, vk, Ae, te]),
        He = oe();
      return (0, Zk.jsxs)("div", {
        className: lk()("PlayerProfile", Ge, {
          PlayerProfilePortrait: pk,
          PlayerProfileShownAtOnce: !Ke
        }),
        children: [Pe && (0, Zk.jsx)(wk.e, {
          meta: Pe
        }), (0, Zk.jsx)(yk.b, {
          effect: ce && (0, Zk.jsx)(ce, {}),
          children: Je && !vk && !Ae && Dk.featureFlags.useSocialFeatures && (0, Zk.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Zk.jsx)(hk.e, {
              playerName: Je.player.name,
              className: "SmallTextLight"
            })
          })
        }), "loading" === Qe.status && !he && (0, Zk.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Zk.jsx)(Pk.b, {})
        }), ("notFound" === Qe.status || "failed" === Qe.status) && (0, Zk.jsx)(ak, {
          status: Qe.status,
          shownName: null !== fk && void 0 !== fk ? fk : nk,
          onRetry: () => {
            Se((kk => kk + 1))
          }
        }), (Je || he) && (0, Zk.jsxs)("div", {
          className: lk()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== ie
          }),
          children: [(0, Zk.jsxs)("div", {
            ref: He,
            className: "PlayerProfileLeft",
            children: [(Ae || !Je) && (0, Zk.jsx)(Ik, {
              player: null !== (Ck = null === Je || void 0 === Je ? void 0 : Je.player) && void 0 !== Ck ? Ck : de,
              isEditing: null !== Je && qe,
              onEdit: Je ? () => {
                be(Je)
              } : void 0,
              onClose: re,
              onRenamed: Me
            }), Je && !Ae && (0, Zk.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Zk.jsx)(Qk.c, {
                text: (0, Jk.r)(Je.player.ranks, Je.player.name, Je.player.nameColour),
                friendBadgeFor: ye ? Je.player.name : void 0,
                breakNamesAtGaps: !0
              })
            }), (0, Zk.jsx)("div", {
              className: lk()("PlayerProfileModel", {
                PlayerProfileModelWide: "back_none" !== (null !== (Rk = se.back) && void 0 !== Rk ? Rk : "back_none")
              }),
              children: (0, Zk.jsx)(xk.e, {
                ref: mk,
                loadingOutfit: se,
                onReady: () => {
                  Ie()
                }
              })
            }), (Ae || !Je) && (0, Zk.jsx)(Ok, {
              previewRef: mk,
              isProfileLoading: !Je,
              isPageReady: null !== Je && Le,
              onClosed: () => {
                Re()
              }
            })]
          }), (0, Zk.jsx)(PC, {
            profile: Je,
            isOwnProfile: Ae,
            userContext: Hk,
            loginMode: ae,
            ownPrivacy: Ze,
            friendsFeed: pe,
            ownAchievementsPlayer: ue,
            refetchProfile: Re,
            matchHistorySource: We
          })]
        })]
      })
    }
  },
  11072: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Kk,
      f: () => Jk,
      i: () => Qk
    });
    Ck(10929);
    var Xk = Ck(62),
      Sk = Ck(11054),
      Tk = Ck(1510),
      wk = Ck(1874),
      ik = Ck(2043),
      Gk = Ck(2007),
      Vk = Ck(1917),
      Yk = Ck(11040),
      dk = Ck(11033),
      uk = Ck(1402);

    function Kk(kk) {
      let {
        clips: ek,
        saver: Ck,
        goTo: wk,
        openFullList: Gk
      } = kk;
      const {
        t: Vk
      } = (0, Tk.D)(), [Yk, dk] = (0, Xk.useState)(!1), Kk = Qk(ek);
      if (0 === Kk.length) return null;
      const Pk = Kk.length > Sk.d && !Yk;
      return (0, uk.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, uk.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Vk("matchHistory:savedMatches")
        }), (0, uk.jsx)(Jk, {
          clips: Pk ? Kk.slice(0, Sk.d) : Kk,
          saver: Ck,
          goTo: wk
        }), Pk && (0, uk.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Gk ? dk(!0) : Gk()
          },
          ...(0, ik.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Vk("matchHistory:seeMore")
        })]
      })
    }

    function Qk(kk) {
      const {
        removed: ek
      } = (0, Yk.o)();
      return kk.filter((kk => !ek.has(kk.key)))
    }

    function Jk(kk) {
      let {
        clips: ek,
        saver: Ck,
        goTo: Sk
      } = kk;
      const {
        t: Kk,
        selectedLanguage: Qk
      } = (0, Tk.D)(), [Jk, Pk] = (0, Xk.useState)(new Set), [xk] = (0, Xk.useState)(Date.now), ck = (0, Tk.r)(Qk.code, "homePage:profileTimeAgo");
      return (0, uk.jsx)("div", {
        className: "MatchHistoryRows",
        children: ek.map((kk => {
          const ek = (0, dk.w)(kk.game);
          return (0, uk.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, uk.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                Sk((0, dk.D)(kk.key, kk.game))
              },
              ...(0, ik.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: kk.game
              }),
              children: [(0, uk.jsx)(Vk.c, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, uk.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, uk.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === ek ? kk.game : Kk(ek)
                }), (0, uk.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: Kk("homePage:profileTimeAgo", {
                    time: (0, dk.H)(ck, kk.at, xk)
                  })
                })]
              }), (0, uk.jsx)("span", {
                className: "VisuallyHidden",
                children: Kk("matchHistory:watch")
              })]
            }), null !== Ck && (0, uk.jsx)(Gk.S, {
              className: "SavedMatchRowRemove",
              ariaLabel: Kk("matchHistory:removeSaved"),
              title: Kk("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Jk.has(kk.clipId),
              onClick: () => {
                !async function(kk, ek) {
                  const {
                    clipId: Ck
                  } = ek;
                  if (!0 !== await wk.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  Pk((kk => new Set([...kk, Ck])));
                  const Xk = await kk.remove(Ck);
                  Pk((kk => {
                    const ek = new Set(kk);
                    return ek.delete(Ck), ek
                  })), Xk ? (0, Yk.f)(ek.key) : wk.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Ck, kk)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: kk.game
              },
              children: (0, uk.jsx)(Vk.c, {
                name: "trash-can"
              })
            })]
          }, kk.clipId)
        }))
      })
    }
  },
  39826: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => xk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(7791),
      wk = Ck(1510),
      ik = Ck(1917),
      Gk = Ck(2007),
      Vk = Ck(2058),
      Yk = Ck(1874),
      dk = Ck(4949),
      uk = Ck(1579),
      Kk = Ck(1402);
    const Qk = {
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

    function Jk(kk) {
      let {
        platform: ek
      } = kk;
      const Ck = "youtube" === ek;
      return (0, Kk.jsxs)("span", {
        className: Sk()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Ck
        }),
        children: [Ck && (0, Kk.jsx)(dk.b, {
          variant: "white"
        }), !Ck && (0, Kk.jsx)(ik.c, {
          name: Qk[ek].icon,
          kit: "brands"
        })]
      })
    }

    function Pk(kk) {
      let {
        platform: ek,
        link: Ck,
        editable: Xk,
        userContext: Sk,
        onLinksUpdated: dk
      } = kk;
      const {
        t: Pk
      } = (0, wk.D)(), xk = Qk[ek];
      if (!Ck && !Xk) return null;

      function ck() {
        var kk;
        if (!Sk || !dk) return;
        Yk.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: xk.name
            }
          },
          prefixText: Tk.x[ek],
          placeholderText: "playBloxd",
          initialValue: null !== (kk = null === Ck || void 0 === Ck ? void 0 : Ck.handle) && void 0 !== kk ? kk : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Ck ? "general:remove" : void 0
        }).getResult().then((async kk => {
          if ("notificationTornDown" !== kk && null !== kk) try {
            "submit" === kk.type ? await Vk.c.setSocialLink(Sk, ek, kk.value) : await Vk.c.clearSocialLink(Sk, ek), dk()
          } catch (Ck) {
            console.error("Failed to update social link", Ck), Yk.NotificationProvider.showAlertPopup({
              title: Ck.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Ck) {
        const kk = `@${Ck.handle}`;
        return (0, Kk.jsxs)(uk.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": xk.color
          },
          href: Ck.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Kk.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Kk.jsx)(Jk, {
              platform: ek
            }), (0, Kk.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Kk.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: kk
              })
            })]
          }), Xk && (0, Kk.jsx)(uk.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Gk.gb)({
              stopPropagation: !0
            }),
            onClick: kk => {
              kk.stopPropagation(), kk.preventDefault(), ck()
            },
            children: (0, Kk.jsx)(ik.c, {
              name: "pen-to-square"
            })
          }), !Xk && (0, Kk.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Kk.jsx)(ik.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Kk.jsxs)(uk.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": xk.color
        },
        ...(0, Gk.gb)(),
        onClick: () => {
          ck()
        },
        children: [(0, Kk.jsx)(Jk, {
          platform: ek
        }), (0, Kk.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Kk.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: xk.name
          }), (0, Kk.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Pk("homePage:profileSocialLinkAdd")
          })]
        }), (0, Kk.jsx)(uk.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Kk.jsx)(ik.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function xk(kk) {
      let {
        socialLinks: ek,
        editable: Ck = !1,
        userContext: Xk,
        onLinksUpdated: Sk
      } = kk;
      if (!Ck && 0 === ek.length) return null;
      const wk = new Map(ek.map((kk => [kk.platform, kk]))),
        ik = Ck ? Tk.t : ek.map((kk => kk.platform));
      return (0, Kk.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Kk.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: ik.map((kk => (0, Kk.jsx)(Pk, {
            platform: kk,
            link: wk.get(kk),
            editable: Ck,
            userContext: Xk,
            onLinksUpdated: Sk
          }, kk)))
        })
      })
    }
  },
  10905: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      e: () => ik,
      g: () => Vk
    });
    var Xk = Ck(62),
      Sk = Ck(2058),
      Tk = Ck(10908);

    function wk() {
      return Ck.e(187).then((() => Ck(44552)))
    }
    const ik = "own";

    function Gk(kk, ek, Ck) {
      return Sk.c.setFriendsFeedPrivacy(kk, ek, Ck)
    }

    function Vk(kk, ek) {
      var Ck;
      const [Vk, Yk] = (0, Xk.useState)(null), [dk, uk] = (0, Xk.useState)(null), Kk = (0, Xk.useRef)({
        userContext: kk,
        target: ek
      });
      Kk.current = {
        userContext: kk,
        target: ek
      };
      const Qk = (0, Xk.useRef)(0),
        Jk = (0, Xk.useCallback)(((kk, ek) => {
          const Ck = () => Kk.current.userContext === kk && Kk.current.target === ek;
          if (!Ck()) return Promise.resolve(!1);
          const Xk = ++Qk.current;
          return uk(null), Sk.c.getFriendsFeed(kk, ek === ik ? null : ek).then((Sk => {
            if (Xk !== Qk.current || !Ck()) return !1;
            const Tk = null === Sk.ffEntries ? null : {
              entries: Sk.ffEntries,
              players: Sk.ffPlayers,
              isOwn: ek === ik,
              viewerName: kk.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Yk({
              userContext: kk,
              target: ek,
              feed: Tk,
              privacy: Sk.ffPrivacy
            }), uk(null), !0
          }), (Sk => (console.error("Failed to get the friends feed", Sk), Xk === Qk.current && Ck() && uk({
            userContext: kk,
            target: ek
          }), !1)))
        }), []),
        Pk = (0, Xk.useCallback)((() => {
          Qk.current++
        }), []),
        xk = (0, Xk.useCallback)((() => null === ek ? Promise.resolve(!1) : Jk(kk, ek)), [kk, ek, Jk]),
        {
          picks: ck,
          setPick: Ak
        } = (0, Tk.e)(kk, ek, Gk, xk, "Failed to set friends feed privacy");
      (0, Xk.useEffect)((() => {
        if (null !== ek) return wk(), Jk(kk, ek), Pk
      }), [kk, ek, Jk, Pk]);
      const yk = (null === Vk || void 0 === Vk ? void 0 : Vk.target) === ek && Vk.userContext === kk ? Vk : null,
        Uk = (0, Xk.useMemo)((() => null !== yk && void 0 !== yk && yk.privacy ? {
          ...yk.privacy,
          ...ck
        } : null), [yk, ck]);
      let Rk = "waiting";
      return yk ? Rk = "answered" : (null === dk || void 0 === dk ? void 0 : dk.target) === ek && dk.userContext === kk && (Rk = "failed"), {
        feed: null !== (Ck = null === yk || void 0 === yk ? void 0 : yk.feed) && void 0 !== Ck ? Ck : null,
        privacy: Uk,
        answer: Rk,
        setPrivacy: Ak,
        refetch: xk
      }
    }
  },
  10908: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(62),
      Sk = Ck(1874);

    function Tk(kk, ek, Ck) {
      const Xk = {
        ...kk
      };
      return Xk[ek] = Ck, Xk
    }

    function wk(kk, ek, Ck, wk, ik) {
      const [Gk, Vk] = (0, Xk.useState)(null), [Yk, dk] = (0, Xk.useState)(ek);
      Yk !== ek && (dk(ek), Vk(null));
      const uk = (0, Xk.useRef)({}),
        Kk = (0, Xk.useRef)(0),
        Qk = (0, Xk.useRef)(null),
        Jk = (0, Xk.useRef)({}),
        Pk = (0, Xk.useRef)(!0);
      (0, Xk.useEffect)((() => (Pk.current = !0, () => {
        Pk.current = !1
      })), []);
      const xk = (0, Xk.useCallback)(((kk, ek, Ck) => {
          Vk((Xk => {
            const Sk = (null === Xk || void 0 === Xk ? void 0 : Xk.userContext) === kk ? Xk.bySection : {};
            return {
              userContext: kk,
              bySection: Tk(Sk, ek, Ck)
            }
          }))
        }), []),
        ck = (0, Xk.useCallback)(((ek, Xk) => {
          var Gk;
          const Vk = ++Kk.current;
          uk.current[ek] = Vk, xk(kk, ek, Xk);
          const Yk = () => uk.current[ek] === Vk;
          Jk.current[ek] = (null !== (Gk = Jk.current[ek]) && void 0 !== Gk ? Gk : Promise.resolve()).then((() => Ck(kk, ek, Xk))).then((() => {
            var Ck;
            const Sk = (null === (Ck = Qk.current) || void 0 === Ck ? void 0 : Ck.userContext) === kk ? Qk.current.bySection : {};
            Qk.current = {
              userContext: kk,
              bySection: Tk(Sk, ek, Xk)
            }, Yk() && wk(ek)
          }), (Ck => {
            if (console.error(ik, ek, Ck), Yk()) {
              if (Pk.current) {
                xk(kk, ek, (() => {
                  var Ck;
                  return (null === (Ck = Qk.current) || void 0 === Ck ? void 0 : Ck.userContext) === kk ? Qk.current.bySection[ek] : void 0
                })());
                const Xk = null === Ck || void 0 === Ck ? void 0 : Ck.errorMessageForUser;
                Sk.NotificationProvider.showAlertPopup({
                  title: null !== Xk && void 0 !== Xk ? Xk : "general:error",
                  confirmText: "general:ok"
                })
              }
              wk(ek).then((Ck => {
                Ck && Pk.current && Yk() && xk(kk, ek, void 0)
              }))
            }
          }))
        }), [kk, Ck, wk, ik, xk]);
      return {
        picks: (0, Xk.useMemo)((() => {
          const ek = {},
            Ck = (null === Gk || void 0 === Gk ? void 0 : Gk.userContext) === kk ? Gk.bySection : {};
          for (const kk of Object.keys(Ck)) {
            const Xk = Ck[kk];
            void 0 !== Xk && (ek[kk] = Xk)
          }
          return ek
        }), [Gk, kk]),
        setPick: ck
      }
    }
  },
  39810: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      g: () => wk
    });
    var Xk = Ck(2756),
      Sk = Ck(2058);
    const Tk = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(kk, ek) {
        kk !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = kk;
        for (const [Xk, Sk] of ek) this.pending.set(Xk, Sk);
        if (null !== this.timer) return;
        const Ck = this.lastSentAt + 1100 - Date.now();
        Ck <= 0 ? this.send(kk) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ck), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(kk) {
        const ek = Array.from(this.pending, (kk => {
          let [ek, Ck] = kk;
          return {
            CS: ek,
            XS: Ck
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Ck = ++this.sends;
        for (const {
            CS: Sk
          }
          of ek) this.latestSend.set(Sk, Ck);
        const Xk = kk => {
            for (const {
                CS: Xk
              }
              of ek) this.latestSend.get(Xk) === Ck && (kk ? this.unsaved.delete(Xk) : this.unsaved.set(Xk, Ck))
          },
          Tk = this.heldWaiters;
        this.heldWaiters = [];
        const wk = Sk.c.updateCosmetics(kk, ek).then((() => (Xk(!0), !0)), (kk => (console.error("Failed to update cosmetics", kk), Xk(!1), !1))),
          ik = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([ik, wk]).then((kk => {
          let [ek, Ck] = kk;
          return this.sendsInFlight--, ek && Ck
        })), this.inFlight.then((kk => {
          for (const ek of Tk) ek(kk)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(kk) {
        return [...this.unsaved.values()].some((ek => ek > kk))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((kk => {
          this.heldWaiters.push(kk)
        }))
      }
    };

    function wk() {
      const kk = Tk.sendCount;
      return {
        whenSaved: async () => {
          const ek = await Tk.whenSaved();
          return Tk.failedSince(kk) ? "failed" : ek ? "saved" : "unsaved"
        }
      }
    }

    function ik(kk, ek) {
      for (const [Ck, Xk] of ek) kk.setPlayerCosmetics(Ck, Xk);
      if (null === Xk.gameBridge.latest("connectedGame").websocketUrl) Tk.save(kk, ek);
      else
        for (const [Ck, Sk] of ek) Xk.gameBridge.send("updateMyCosmetic", {
          CS: Ck,
          XS: Sk
        })
    }
  },
  39801: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ck,
      d: () => Vk,
      g: () => Jk,
      j: () => Qk
    });
    var Xk = Ck(417),
      Sk = Ck(1573),
      Tk = Ck(1522),
      wk = Ck(1420),
      ik = Ck(2495);
    const Gk = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Vk(kk) {
      return Gk[kk]
    }

    function Yk(kk) {
      return (0, ik.d)(kk) ? "outdated" : kk instanceof Xk.b ? 429 === kk.httpCode ? "busy" : "server" : "offline"
    }

    function dk(kk, ek, Ck) {
      return (0, wk.postJsonWithMetricsCookiesAndJsonResponse)(`${Tk.clientSideServerUrls.indexUrl}${ek}`, Ck, {
        retries: 3
      }, kk.getMetricsCookies()).catch((kk => (console.error("Bad response from the server when trying to change name:", ek, kk), {
        outcome: "failed",
        failure: Yk(kk)
      })))
    }

    function uk(kk) {
      return "outcome" in kk && "failed" === kk.outcome
    }

    function Kk(kk) {
      return console.error("Error when trying to get with new name from DB", kk), {
        outcome: "refused",
        message: kk
      }
    }
    async function Qk(kk) {
      const ek = await dk(kk, "/index/name/random", {});
      return uk(ek) ? ek : "err" in ek ? Kk(ek.err) : (kk.setPlayerName(ek.name), {
        outcome: "changed",
        name: ek.name
      })
    }
    async function Jk(kk, ek) {
      const Ck = await dk(kk, "/index/name/update", {
        name: ek
      });
      return uk(Ck) ? Ck : "err" in Ck ? Kk(Ck.err) : Ck.nameExists ? {
        outcome: "taken"
      } : (kk.setPlayerName(ek), {
        outcome: "changed",
        name: ek
      })
    }

    function Pk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Xk = 1 === ek ? 1 : 10 ** (ek - 1),
        Tk = String(Xk + Math.floor(Ck() * (10 ** ek - Xk)));
      return `${kk.slice(0,Sk.g-ek)}${Tk}`
    }
    const xk = [1, 2, 3, 4];
    async function ck(kk, ek) {
      const Ck = await Jk(kk, ek);
      if ("taken" !== Ck.outcome) return Ck;
      for (const Xk of xk) {
        const Ck = Pk(ek, Xk),
          Sk = await Jk(kk, Ck);
        if ("taken" !== Sk.outcome) return Sk
      }
      return {
        outcome: "taken"
      }
    }
  },
  10900: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk,
      f: () => Sk,
      j: () => Tk
    });
    const Xk = 50,
      Sk = ["gameAndTime", "gameOnly", "hidden"],
      Tk = ["shown", "hidden"]
  },
  10784: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);