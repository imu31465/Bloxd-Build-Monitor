export const id = 278;
export const ids = [278];
export const modules = {
  42803: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      isMoreOptionsInFooter: () => vk,
      isOnboardingShort: () => mk,
      showOnboardingPopup: () => Ok
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(1603),
      Gk = Ck(1874),
      Vk = Ck(3101),
      Yk = Ck(2007),
      dk = Ck(1618),
      uk = Ck(1168),
      Kk = Ck(7418),
      Qk = Ck(2116),
      Jk = Ck(156),
      Pk = Ck(2114),
      xk = Ck(3502),
      ck = Ck(1420),
      Ak = Ck(39810),
      yk = Ck(4689),
      Uk = Ck(3168),
      Rk = Ck(1414),
      lk = Ck(1917),
      pk = Ck(1402);
    const nk = "OnboardingMorePanel";

    function fk(kk) {
      let {
        open: ek,
        onToggle: Ck
      } = kk;
      const {
        t: Xk
      } = (0, wk.D)();
      return (0, pk.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": ek,
        "aria-controls": ek ? nk : void 0,
        onClick: () => {
          ek || (0, Kk.l)("more"), Ck()
        },
        children: [Xk("homePage:onboardingMoreOptions"), (0, pk.jsx)(lk.c, {
          name: ek ? "caret-up" : "caret-down"
        })]
      })
    }
    const Zk = Object.entries(Qk.b).filter((kk => {
      let [, ek] = kk;
      return "default" === ek.cosmeticPack
    }));

    function ak(kk) {
      return Pk.c.default.colourGroups[kk].colours.map(((kk, ek) => {
        let {
          rbg: Ck,
          order: Xk
        } = kk;
        return {
          rbg: Ck,
          order: Xk,
          index: ek
        }
      })).sort(((kk, ek) => kk.order - ek.order))
    }
    const qk = ak("eyes"),
      bk = ak("skin");

    function rk(kk, ek) {
      var Ck;
      if (void 0 === ek || "default" !== (null === (Ck = (0, xk.g)(kk, ek)) || void 0 === Ck ? void 0 : Ck.cosmeticPack)) return null;
      const Xk = (0, xk.f)(ek);
      return Xk && [Xk[0], Number(Xk[1])]
    }

    function Mk(kk, ek, Ck) {
      return `${kk}_${ek}_${Ck}`
    }

    function jk(kk) {
      let {
        label: ek,
        colours: Ck,
        picked: Xk,
        onPick: Sk
      } = kk;
      const {
        t: ik
      } = (0, wk.D)();
      return (0, pk.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, pk.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: ek
        }), (0, pk.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": ek,
          children: Ck.map(((kk, ek) => {
            let {
              rbg: Ck,
              index: wk
            } = kk;
            return (0, pk.jsx)("button", {
              type: "button",
              className: Tk()("OnboardingSwatch", {
                OnboardingSwatchSelected: wk === Xk
              }),
              style: {
                backgroundColor: `rgb(${Ck.join(",")})`
              },
              role: "radio",
              "aria-checked": wk === Xk,
              "aria-label": ik("homePage:onboardingColour", {
                number: ek + 1
              }),
              onClick: () => {
                Sk(wk)
              }
            }, wk)
          }))
        })]
      })
    }

    function Lk(kk) {
      let {
        moreOptions: ek,
        onToggleMoreOptions: Ck,
        moreOptionsBelowPresets: Sk
      } = kk;
      const {
        t: ik
      } = (0, wk.D)(), {
        userContext: Gk,
        isUserContextUpdating: Vk
      } = (0, Rk.b)(), [, Yk] = (0, Xk.useReducer)((kk => kk + 1), 0), dk = (0, Xk.useRef)({}), uk = (0, Xk.useRef)(null), Qk = (0, Xk.useRef)({}), Pk = (0, Uk.b)(), xk = {
        ...Gk.getPlayerCosmetics(),
        ...uk.current
      }, lk = (0, Xk.useRef)(null);
      (0, Xk.useEffect)((() => {
        var kk;
        ek && (null === (kk = lk.current) || void 0 === kk || kk.scrollIntoView({
          block: "nearest"
        }))
      }), [ek]);
      const ak = (kk, ek) => {
          (0, Ak.c)(kk, Object.entries(ek)), Pk.current ? Yk() : kk.publishUpdateIfCurrent()
        },
        Lk = function(kk) {
          let {
            isDefault: ek = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Ck = {
            ...!Vk && Gk.isLoggedIn() ? Qk.current : uk.current,
            ...kk
          };
          if (!Vk) return uk.current = null, Qk.current = {}, void ak(Gk, Ck);
          uk.current = Ck, ek || (Qk.current = {
            ...Qk.current,
            ...kk
          }), Yk(), ck.userContextManager.getCurrentUserContext().then((kk => {
            if (uk.current !== Ck) return;
            uk.current = null;
            const ek = Qk.current;
            Qk.current = {};
            const Xk = kk.isLoggedIn() ? ek : Ck;
            0 !== Object.keys(Xk).length ? ak(kk, Xk) : Pk.current && Yk()
          })).catch((kk => {
            console.warn("Couldn't put on the onboarding look held for the account", kk), uk.current === Ck && (uk.current = null, Qk.current = {}, Pk.current && Yk())
          }))
        },
        zk = (0, Xk.useRef)(!1);
      (0, Xk.useEffect)((() => {
        zk.current || (zk.current = !0, !Vk && Gk.isLoggedIn() || Lk((0, Jk.Ub)(Zk)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Xk.useEffect)((() => () => {
        Gk.publishUpdateIfCurrent()
      }), [Gk]);
      const hk = rk("eyes", xk.eyes),
        Dk = rk("skin", xk.skin);
      return (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsx)("div", {
          className: "OnboardingPresets",
          children: Zk.map(((kk, ek) => {
            let [Ck, {
              cosmetics: Xk
            }] = kk;
            const Sk = function(kk, ek) {
              return Object.entries(ek).every((ek => {
                let [Ck, Xk] = ek;
                return "skin" === Ck || ("eyes" === Ck ? (null === (Sk = rk("eyes", kk.eyes)) || void 0 === Sk ? void 0 : Sk[0]) === (null === (Tk = rk("eyes", Xk)) || void 0 === Tk ? void 0 : Tk[0]) : kk[Ck] === Xk);
                var Sk, Tk
              }))
            }(xk, Xk);
            return (0, pk.jsx)("button", {
              type: "button",
              className: Tk()("OnboardingPreset", {
                OnboardingPresetSelected: Sk
              }),
              "aria-label": ik("homePage:onboardingPreset", {
                number: ek + 1
              }),
              "aria-pressed": Sk,
              onClick: () => {
                (0, Kk.l)(`preset.${Ck}`);
                const {
                  eyes: kk,
                  skin: ek
                } = dk.current;
                Lk({
                  ...Xk,
                  ...void 0 !== kk && {
                    eyes: Mk("eyes", rk("eyes", Xk.eyes)[0], kk)
                  },
                  ...void 0 !== ek && {
                    skin: Mk("skin", "0", ek)
                  }
                })
              },
              children: (0, pk.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Ck}_preview.png)`
                }
              })
            }, Ck)
          }))
        }), Sk && (0, pk.jsx)(fk, {
          open: ek,
          onToggle: Ck
        }), ek && (0, pk.jsxs)("div", {
          ref: lk,
          id: nk,
          className: "OnboardingMore",
          children: [(0, pk.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, pk.jsx)(yk.e, {
              cosmetics: xk
            })
          }), (0, pk.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, pk.jsx)(jk, {
              label: ik("homePage:onboardingEyeColour"),
              colours: qk,
              picked: null === hk || void 0 === hk ? void 0 : hk[1],
              onPick: kk => {
                var ek;
                (0, Kk.l)("eyes"), dk.current.eyes = kk, Lk({
                  eyes: Mk("eyes", null !== (ek = null === hk || void 0 === hk ? void 0 : hk[0]) && void 0 !== ek ? ek : "0", kk)
                })
              }
            }), (0, pk.jsx)(jk, {
              label: ik("homePage:onboardingSkinColour"),
              colours: bk,
              picked: null === Dk || void 0 === Dk ? void 0 : Dk[1],
              onPick: kk => {
                (0, Kk.l)("skin"), dk.current.skin = kk, Lk({
                  skin: Mk("skin", "0", kk)
                })
              }
            })]
          })]
        })]
      })
    }
    var zk = Ck(795),
      hk = Ck(3090);

    function Dk(kk) {
      let {
        disabled: ek,
        loading: Ck,
        onPress: Xk,
        held: Sk
      } = kk;
      const {
        t: ik
      } = (0, wk.D)();
      return (0, pk.jsxs)("div", {
        className: Tk()("OnboardingSignIn", {
          OnboardingSignInHeld: Sk
        }),
        "aria-hidden": Sk || void 0,
        children: [(0, pk.jsx)(lk.c, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, pk.jsx)("div", {
          className: "OnboardingSignInText",
          children: ik("appPrompts:signInTitleOptional")
        }), (0, pk.jsx)(Yk.d, {
          className: "OnboardingSignInButton",
          disabled: ek || Sk,
          loading: Ck,
          onClick: Xk,
          children: ik("appPrompts:signInAction")
        })]
      })
    }
    var Ek = Ck(1573),
      sk = Ck(21),
      Ik = Ck(39801),
      tk = Ck(2019),
      Wk = Ck(2391);

    function Hk(kk) {
      const {
        t: ek
      } = (0, wk.D)(), {
        userContext: Ck,
        isUserContextUpdating: Sk
      } = (0, Rk.b)(), Tk = Sk ? null : Ck.getPlayerName(), ik = (0, Xk.useRef)(null), [Gk, Vk] = (0, Xk.useState)((() => null === Tk ? (0, Ek.f)() : null)), [dk, uk] = (0, Xk.useState)(null), [Qk, Jk] = (0, Xk.useState)(!1), [Pk, xk] = (0, Xk.useState)(!1), ck = (0, Xk.useRef)("od"), Ak = (0, Uk.b)(), yk = (0, Xk.useRef)(null !== Gk), nk = (0, Xk.useRef)(!1), fk = (0, Xk.useRef)(null), Zk = null !== Gk && void 0 !== Gk ? Gk : Tk, ak = (0, Xk.useRef)(null), qk = kk => {
        ik.current && (ik.current.value = kk), Vk(kk)
      }, bk = (0, Xk.useRef)(!1);
      (0, Xk.useEffect)((() => {
        var kk, ek;
        !Pk && bk.current && (bk.current = !1, null === (kk = ik.current) || void 0 === kk || kk.focus(), null === (ek = ik.current) || void 0 === ek || ek.select())
      }), [Pk]);
      const rk = (0, Xk.useRef)(null);
      (0, Xk.useEffect)((() => {
        var kk;
        null !== dk && (null === (kk = rk.current) || void 0 === kk || kk.scrollIntoView({
          block: "nearest"
        }))
      }), [dk]);
      const Mk = (kk, ek) => {
        const Ck = document.activeElement === ik.current || bk.current;
        xk(!0), uk(null), kk.then((kk => {
          Ak.current && (xk(!1), bk.current = Ck, ek(kk))
        }))
      };
      (0, Xk.useEffect)((() => {
        var kk, ek;
        sk.b.get("isTouchScreen") || (null === (kk = ik.current) || void 0 === kk || kk.focus(), null === (ek = ik.current) || void 0 === ek || ek.select())
      }), []);
      const jk = () => {
          (0, Kk.p)(ck.current), kk()
        },
        Lk = (kk, ek) => {
          var Ck, Xk;
          if (fk.current === kk) return ck.current = null !== (Ck = null === (Xk = ak.current) || void 0 === Xk ? void 0 : Xk.outcome) && void 0 !== Ck ? Ck : "od", void jk();
          fk.current = kk, uk(ek)
        },
        zk = kk => "refused" === kk.outcome ? kk.message : ek((0, Ik.d)(kk.failure)),
        hk = kk => !(kk.length >= Ek.i) && (uk({
          kind: "error",
          message: ek("homePage:changeNameMinLengthError", {
            length: Ek.i
          })
        }), !0),
        Dk = kk => {
          var Xk, Sk, wk;
          kk.toLowerCase() !== (null === (Xk = null !== (Sk = null === (wk = ak.current) || void 0 === wk ? void 0 : wk.name) && void 0 !== Sk ? Sk : Tk) || void 0 === Xk ? void 0 : Xk.toLowerCase()) ? hk(kk) || Mk((0, Ik.b)(Ck, kk), (Ck => {
            "taken" !== Ck.outcome ? "refused" !== Ck.outcome && "failed" !== Ck.outcome ? Ck.name !== kk ? (ck.current = "suffixed", ak.current = {
              name: Ck.name,
              outcome: ck.current
            }, qk(Ck.name), uk({
              kind: "suffixed",
              taken: kk,
              name: Ck.name
            })) : jk() : Lk(kk, {
              kind: "error",
              message: zk(Ck)
            }) : Lk(kk, {
              kind: "error",
              message: ek("homePage:onboardingNameAllTaken")
            })
          })) : jk()
        };
      (0, Xk.useEffect)((() => {
        if (!Pk || null !== Tk || !nk.current) return;
        const kk = setTimeout((() => {
          nk.current = !1, xk(!1), Lk(Zk, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(kk)
        }
      }), [Pk, Tk]), (0, Xk.useEffect)((() => {
        if (null === Tk) return;
        const kk = yk.current && "od" === ck.current && Ck.isLoggedIn();
        yk.current = !1, fk.current = null, "noAccount" === (null === dk || void 0 === dk ? void 0 : dk.kind) && uk(null), kk && qk(Tk), nk.current && (nk.current = !1, xk(!1), Dk(kk ? Tk : Zk))
      }), [Tk]);
      const Hk = "error" === (null === dk || void 0 === dk ? void 0 : dk.kind) ? dk.message : "noAccount" === (null === dk || void 0 === dk ? void 0 : dk.kind) ? ek("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, pk.jsxs)("div", {
          className: "OnboardingNameField",
          ref: rk,
          onFocus: kk => {
            kk.target === ik.current && Jk(!0)
          },
          children: [(0, pk.jsx)("div", {
            className: "OnboardingSubtitle",
            children: ek("general:name")
          }), null === Zk && (0, pk.jsx)(tk.b, {}), null !== Zk && (0, pk.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, pk.jsx)(Wk.c, {
              className: "OnboardingNameInput",
              ariaLabel: ek("general:name"),
              maxLength: Ek.g,
              defaultValue: Zk,
              domRef: ik,
              forcedText: Pk ? Zk : null,
              onEnter: () => {
                var kk;
                null === (kk = ik.current) || void 0 === kk || kk.blur()
              },
              onValueChange: kk => {
                const Ck = (0, Ek.n)(kk);
                Ck !== kk && ik.current && (ik.current.value = Ck), uk(Ck !== kk ? {
                  kind: "error",
                  message: ek("homePage:nameCharacters")
                } : null), Ck !== Zk && (ck.current = "changed"), Vk(Ck)
              }
            }), (0, pk.jsx)(Yk.d, {
              className: "OnboardingRandomName",
              ariaLabel: ek("homePage:onboardingRandomName"),
              disabled: Pk,
              onClick: () => {
                (() => {
                  if (uk(null), null === Tk || Ck.isLoggedIn()) return qk((0, Ek.f)()), void(ck.current = "rolled");
                  Mk((0, Ik.j)(Ck), (kk => {
                    var ek, Xk;
                    if ("refused" === kk.outcome || "failed" === kk.outcome) return qk(Ck.getPlayerName()), ck.current = null !== (ek = null === (Xk = ak.current) || void 0 === Xk ? void 0 : Xk.outcome) && void 0 !== ek ? ek : "od", void uk({
                      kind: "error",
                      message: zk(kk)
                    });
                    ck.current = "rolled", ak.current = {
                      name: kk.name,
                      outcome: "rolled"
                    }, qk(kk.name)
                  }))
                })()
              },
              children: (0, pk.jsx)(lk.c, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === dk || void 0 === dk ? void 0 : dk.kind) && (0, pk.jsx)("div", {
            className: "OnboardingNameNote",
            children: ek("homePage:onboardingNameSuffixed", {
              taken: dk.taken,
              name: dk.name
            })
          }), null !== Hk && (0, pk.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Hk
          })]
        }),
        submit: () => {
          if (!Pk && null !== Zk) {
            if (null === Tk) {
              if (hk(Zk)) return;
              return bk.current = document.activeElement === ik.current, nk.current = !0, xk(!0), void uk(null)
            }
            Dk(Zk)
          }
        },
        busy: Pk,
        ready: null !== Zk,
        hadFocus: Qk
      }
    }

    function vk(kk) {
      return kk < 500
    }

    function mk(kk) {
      return kk < 320
    }

    function Ok() {
      const kk = {
          finished: !1,
          signIn: !1
        },
        ek = {
          press: null
        };
      return Gk.NotificationProvider.showCustomPopup({
        body: Ck => (0, pk.jsx)(gk, {
          onFinish: ek => {
            kk.finished || ((0, Kk.i)(), ek && (0, Kk.y)(), kk.finished = !0, kk.signIn = ek, Ck())
          },
          doneRef: ek
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var kk;
          null === (kk = ek.press) || void 0 === kk || kk.call(ek)
        },
        onClose: () => {
          kk.finished || (0, Kk.g)(), kk.signIn && (0, Vk.f)()
        }
      })
    }

    function gk(kk) {
      let {
        onFinish: ek,
        doneRef: Ck
      } = kk;
      const {
        t: Sk
      } = (0, wk.D)(), [Gk, Vk] = (0, Xk.useState)(!1), Qk = (0, Xk.useRef)(!1), Jk = Hk((() => {
        ek(Qk.current)
      })), Pk = kk => {
        Qk.current = kk, Vk(kk), Jk.submit()
      };
      (0, Xk.useEffect)((() => {
        !Jk.busy && Gk && Vk(!1)
      }), [Jk.busy, Gk]);
      const xk = Jk.busy ? Gk ? "signIn" : "done" : null,
        ck = kk => ({
          loading: xk === kk,
          disabled: !Jk.ready || null !== xk && xk !== kk
        }),
        Ak = Jk.ready && !Jk.busy ? () => {
          Pk(!1)
        } : null,
        yk = function() {
          const kk = "one_screen_signin" === zk.c.onboarding_popup_v1,
            [ek, Ck] = (0, Xk.useState)(null),
            Sk = (0, Uk.b)();
          (0, Xk.useEffect)((() => {
            kk && (0, hk.d)().then((kk => {
              Sk.current && Ck(kk)
            }))
          }), [kk, Sk]);
          const {
            userContext: Tk,
            isUserContextUpdating: wk
          } = (0, Rk.b)(), [ik, Gk] = (0, Xk.useState)(!wk);
          (0, Xk.useEffect)((() => {
            wk || Gk(!0)
          }), [wk]);
          const Vk = ik && Tk.isLoggedIn(),
            Yk = kk && !0 === ek && ik && !Vk,
            dk = kk && !1 !== ek && !Vk && (null === ek || !ik),
            uk = (0, Xk.useRef)(!1);
          return (0, Xk.useEffect)((() => {
            Yk && !uk.current && (uk.current = !0, (0, Kk.u)())
          }), [Yk]), Yk ? "shown" : dk ? "held" : null
        }();
      (0, Xk.useEffect)((() => (Ck.press = Ak, () => {
        Ck.press = null
      })));
      const [lk, nk] = (0, Xk.useState)(!1), Zk = function(kk) {
        const [ek, Ck] = (0, Xk.useState)(!1);
        return (0, Xk.useLayoutEffect)((() => {
          if (kk) return (0, ik.e)((kk => {
            let {
              height: ek
            } = kk;
            Ck(mk(ek))
          }))
        }), [kk]), kk && ek
      }(Jk.hadFocus), ak = (0, Xk.useRef)(null);
      (0, Xk.useLayoutEffect)((() => {
        Zk && ak.current && (ak.current.scrollTop = 0)
      }), [Zk]);
      const qk = (0, uk.m)(((kk, ek) => vk(ek))) || Zk,
        bk = () => {
          nk(!lk)
        };
      return (0, Xk.useEffect)((() => {
        (0, Kk.q)()
      }), []), (0, pk.jsxs)("div", {
        className: Tk()("Onboarding", {
          OnboardingShort: Zk
        }),
        children: [(0, pk.jsx)(dk.c, {
          children: Sk("homePage:onboardingTitle")
        }), (0, pk.jsxs)("div", {
          className: "OnboardingBody",
          ref: ak,
          children: [Jk.field, null !== yk && (0, pk.jsx)(Dk, {
            ...ck("signIn"),
            onPress: () => {
              Pk(!0)
            },
            held: "held" === yk
          }), (0, pk.jsx)(Lk, {
            moreOptions: lk,
            onToggleMoreOptions: bk,
            moreOptionsBelowPresets: !qk
          })]
        }), (0, pk.jsxs)("div", {
          className: "OnboardingFooter",
          children: [qk && (0, pk.jsx)(fk, {
            open: lk,
            onToggle: bk
          }), (0, pk.jsx)(Yk.i, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...ck("done"),
            onClick: () => {
              Pk(!1)
            },
            children: Sk("homePage:onboardingDone")
          })]
        })]
      })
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);