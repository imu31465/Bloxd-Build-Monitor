export const id = 291;
export const ids = [291];
export const modules = {
  41865: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      isMoreOptionsInFooter: () => mk,
      isOnboardingShort: () => hk,
      showOnboardingPopup: () => gk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1528),
      Tk = jk(1627),
      ck = jk(1828),
      yk = jk(2956),
      Uk = jk(1970),
      Ak = jk(1642),
      Ck = jk(1178),
      Ek = jk(6726),
      Gk = jk(2082),
      Lk = jk(472),
      Dk = jk(2080),
      bk = jk(3284),
      Bk = jk(1463),
      Ik = jk(39248),
      dk = jk(4260),
      lk = jk(3014),
      Sk = jk(1454),
      qk = jk(1867),
      nk = jk(1413);
    const Kk = "OnboardingMorePanel";

    function ak(kk) {
      let {
        open: Rk,
        onToggle: jk
      } = kk;
      const {
        t: rk
      } = (0, wk.D)();
      return (0, nk.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Rk,
        "aria-controls": Rk ? Kk : void 0,
        onClick: () => {
          Rk || (0, Ek.j)("more"), jk()
        },
        children: [rk("homePage:onboardingMoreOptions"), (0, nk.jsx)(qk.e, {
          name: Rk ? "caret-up" : "caret-down"
        })]
      })
    }
    const pk = Object.entries(Gk.d).filter((kk => {
      let [, Rk] = kk;
      return "default" === Rk.cosmeticPack
    }));

    function zk(kk) {
      return Dk.c.default.colourGroups[kk].colours.map(((kk, Rk) => {
        let {
          rbg: jk,
          order: rk
        } = kk;
        return {
          rbg: jk,
          order: rk,
          index: Rk
        }
      })).sort(((kk, Rk) => kk.order - Rk.order))
    }
    const Fk = zk("eyes"),
      Hk = zk("skin");

    function Zk(kk, Rk) {
      var jk;
      if (void 0 === Rk || "default" !== (null === (jk = (0, bk.l)(kk, Rk)) || void 0 === jk ? void 0 : jk.cosmeticPack)) return null;
      const rk = (0, bk.j)(Rk);
      return rk && [rk[0], Number(rk[1])]
    }

    function tk(kk, Rk, jk) {
      return `${kk}_${Rk}_${jk}`
    }

    function Xk(kk) {
      let {
        label: Rk,
        colours: jk,
        picked: rk,
        onPick: Yk
      } = kk;
      const {
        t: Tk
      } = (0, wk.D)();
      return (0, nk.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, nk.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Rk
        }), (0, nk.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Rk,
          children: jk.map(((kk, Rk) => {
            let {
              rbg: jk,
              index: wk
            } = kk;
            return (0, nk.jsx)("button", {
              type: "button",
              className: Qk()("OnboardingSwatch", {
                OnboardingSwatchSelected: wk === rk
              }),
              style: {
                backgroundColor: `rgb(${jk.join(",")})`
              },
              role: "radio",
              "aria-checked": wk === rk,
              "aria-label": Tk("homePage:onboardingColour", {
                number: Rk + 1
              }),
              onClick: () => {
                Yk(wk)
              }
            }, wk)
          }))
        })]
      })
    }

    function xk(kk) {
      let {
        moreOptions: Rk,
        onToggleMoreOptions: jk,
        moreOptionsBelowPresets: Yk
      } = kk;
      const {
        t: Tk
      } = (0, wk.D)(), {
        userContext: ck,
        isUserContextUpdating: yk
      } = (0, Sk.d)(), [, Uk] = (0, rk.useReducer)((kk => kk + 1), 0), Ak = (0, rk.useRef)({}), Ck = (0, rk.useRef)(null), Gk = (0, rk.useRef)({}), Dk = (0, lk.e)(), bk = {
        ...ck.getPlayerCosmetics(),
        ...Ck.current
      }, qk = (0, rk.useRef)(null);
      (0, rk.useEffect)((() => {
        var kk;
        Rk && (null === (kk = qk.current) || void 0 === kk || kk.scrollIntoView({
          block: "nearest"
        }))
      }), [Rk]);
      const zk = (kk, Rk) => {
          (0, Ik.c)(kk, Object.entries(Rk)), Dk.current ? Uk() : kk.publishUpdateIfCurrent()
        },
        xk = function(kk) {
          let {
            isDefault: Rk = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const jk = {
            ...!yk && ck.isLoggedIn() ? Gk.current : Ck.current,
            ...kk
          };
          if (!yk) return Ck.current = null, Gk.current = {}, void zk(ck, jk);
          Ck.current = jk, Rk || (Gk.current = {
            ...Gk.current,
            ...kk
          }), Uk(), Bk.userContextManager.getCurrentUserContext().then((kk => {
            if (Ck.current !== jk) return;
            Ck.current = null;
            const Rk = Gk.current;
            Gk.current = {};
            const rk = kk.isLoggedIn() ? Rk : jk;
            0 !== Object.keys(rk).length ? zk(kk, rk) : Dk.current && Uk()
          })).catch((kk => {
            console.warn("Couldn't put on the onboarding look held for the account", kk), Ck.current === jk && (Ck.current = null, Gk.current = {}, Dk.current && Uk())
          }))
        },
        Jk = (0, rk.useRef)(!1);
      (0, rk.useEffect)((() => {
        Jk.current || (Jk.current = !0, !yk && ck.isLoggedIn() || xk((0, Lk.kc)(pk)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, rk.useEffect)((() => () => {
        ck.publishUpdateIfCurrent()
      }), [ck]);
      const Nk = Zk("eyes", bk.eyes),
        vk = Zk("skin", bk.skin);
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)("div", {
          className: "OnboardingPresets",
          children: pk.map(((kk, Rk) => {
            let [jk, {
              cosmetics: rk
            }] = kk;
            const Yk = function(kk, Rk) {
              return Object.entries(Rk).every((Rk => {
                let [jk, rk] = Rk;
                return "skin" === jk || ("eyes" === jk ? (null === (Yk = Zk("eyes", kk.eyes)) || void 0 === Yk ? void 0 : Yk[0]) === (null === (Qk = Zk("eyes", rk)) || void 0 === Qk ? void 0 : Qk[0]) : kk[jk] === rk);
                var Yk, Qk
              }))
            }(bk, rk);
            return (0, nk.jsx)("button", {
              type: "button",
              className: Qk()("OnboardingPreset", {
                OnboardingPresetSelected: Yk
              }),
              "aria-label": Tk("homePage:onboardingPreset", {
                number: Rk + 1
              }),
              "aria-pressed": Yk,
              onClick: () => {
                (0, Ek.j)(`preset.${jk}`);
                const {
                  eyes: kk,
                  skin: Rk
                } = Ak.current;
                xk({
                  ...rk,
                  ...void 0 !== kk && {
                    eyes: tk("eyes", Zk("eyes", rk.eyes)[0], kk)
                  },
                  ...void 0 !== Rk && {
                    skin: tk("skin", "0", Rk)
                  }
                })
              },
              children: (0, nk.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${jk}_preview.png)`
                }
              })
            }, jk)
          }))
        }), Yk && (0, nk.jsx)(ak, {
          open: Rk,
          onToggle: jk
        }), Rk && (0, nk.jsxs)("div", {
          ref: qk,
          id: Kk,
          className: "OnboardingMore",
          children: [(0, nk.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, nk.jsx)(dk.d, {
              cosmetics: bk
            })
          }), (0, nk.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, nk.jsx)(Xk, {
              label: Tk("homePage:onboardingEyeColour"),
              colours: Fk,
              picked: null === Nk || void 0 === Nk ? void 0 : Nk[1],
              onPick: kk => {
                var Rk;
                (0, Ek.j)("eyes"), Ak.current.eyes = kk, xk({
                  eyes: tk("eyes", null !== (Rk = null === Nk || void 0 === Nk ? void 0 : Nk[0]) && void 0 !== Rk ? Rk : "0", kk)
                })
              }
            }), (0, nk.jsx)(Xk, {
              label: Tk("homePage:onboardingSkinColour"),
              colours: Hk,
              picked: null === vk || void 0 === vk ? void 0 : vk[1],
              onPick: kk => {
                (0, Ek.j)("skin"), Ak.current.skin = kk, xk({
                  skin: tk("skin", "0", kk)
                })
              }
            })]
          })]
        })]
      })
    }
    var Jk = jk(817),
      Nk = jk(2926);

    function vk(kk) {
      let {
        disabled: Rk,
        loading: jk,
        onPress: rk,
        held: Yk
      } = kk;
      const {
        t: Tk
      } = (0, wk.D)();
      return (0, nk.jsxs)("div", {
        className: Qk()("OnboardingSignIn", {
          OnboardingSignInHeld: Yk
        }),
        "aria-hidden": Yk || void 0,
        children: [(0, nk.jsx)(qk.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, nk.jsx)("div", {
          className: "OnboardingSignInText",
          children: Tk("appPrompts:signInTitleOptional")
        }), (0, nk.jsx)(Uk.d, {
          className: "OnboardingSignInButton",
          disabled: Rk || Yk,
          loading: jk,
          onClick: rk,
          children: Tk("appPrompts:signInAction")
        })]
      })
    }
    var fk = jk(1593),
      ik = jk(21),
      Vk = jk(38943),
      sk = jk(1982),
      uk = jk(2307);

    function Pk(kk) {
      const {
        t: Rk
      } = (0, wk.D)(), {
        userContext: jk,
        isUserContextUpdating: Yk
      } = (0, Sk.d)(), Qk = Yk ? null : jk.getPlayerName(), Tk = (0, rk.useRef)(null), [ck, yk] = (0, rk.useState)((() => null === Qk ? (0, fk.g)() : null)), [Ak, Ck] = (0, rk.useState)(null), [Gk, Lk] = (0, rk.useState)(!1), [Dk, bk] = (0, rk.useState)(!1), Bk = (0, rk.useRef)("DA"), Ik = (0, lk.e)(), dk = (0, rk.useRef)(null !== ck), Kk = (0, rk.useRef)(!1), ak = (0, rk.useRef)(null), pk = null !== ck && void 0 !== ck ? ck : Qk, zk = (0, rk.useRef)(null), Fk = kk => {
        Tk.current && (Tk.current.value = kk), yk(kk)
      }, Hk = (0, rk.useRef)(!1);
      (0, rk.useEffect)((() => {
        var kk, Rk;
        !Dk && Hk.current && (Hk.current = !1, null === (kk = Tk.current) || void 0 === kk || kk.focus(), null === (Rk = Tk.current) || void 0 === Rk || Rk.select())
      }), [Dk]);
      const Zk = (0, rk.useRef)(null);
      (0, rk.useEffect)((() => {
        var kk;
        null !== Ak && (null === (kk = Zk.current) || void 0 === kk || kk.scrollIntoView({
          block: "nearest"
        }))
      }), [Ak]);
      const tk = (kk, Rk) => {
        const jk = document.activeElement === Tk.current || Hk.current;
        bk(!0), Ck(null), kk.then((kk => {
          Ik.current && (bk(!1), Hk.current = jk, Rk(kk))
        }))
      };
      (0, rk.useEffect)((() => {
        var kk, Rk;
        ik.c.get("isTouchScreen") || (null === (kk = Tk.current) || void 0 === kk || kk.focus(), null === (Rk = Tk.current) || void 0 === Rk || Rk.select())
      }), []);
      const Xk = () => {
          (0, Ek.n)(Bk.current), kk()
        },
        xk = (kk, Rk) => {
          var jk, rk;
          if (ak.current === kk) return Bk.current = null !== (jk = null === (rk = zk.current) || void 0 === rk ? void 0 : rk.outcome) && void 0 !== jk ? jk : "DA", void Xk();
          ak.current = kk, Ck(Rk)
        },
        Jk = kk => "refused" === kk.outcome ? kk.message : Rk((0, Vk.i)(kk.failure)),
        Nk = kk => !(kk.length >= fk.j) && (Ck({
          kind: "error",
          message: Rk("homePage:changeNameMinLengthError", {
            length: fk.j
          })
        }), !0),
        vk = kk => {
          var rk, Yk, wk;
          kk.toLowerCase() !== (null === (rk = null !== (Yk = null === (wk = zk.current) || void 0 === wk ? void 0 : wk.name) && void 0 !== Yk ? Yk : Qk) || void 0 === rk ? void 0 : rk.toLowerCase()) ? Nk(kk) || tk((0, Vk.e)(jk, kk), (jk => {
            "taken" !== jk.outcome ? "refused" !== jk.outcome && "failed" !== jk.outcome ? jk.name !== kk ? (Bk.current = "suffixed", zk.current = {
              name: jk.name,
              outcome: Bk.current
            }, Fk(jk.name), Ck({
              kind: "suffixed",
              taken: kk,
              name: jk.name
            })) : Xk() : xk(kk, {
              kind: "error",
              message: Jk(jk)
            }) : xk(kk, {
              kind: "error",
              message: Rk("homePage:onboardingNameAllTaken")
            })
          })) : Xk()
        };
      (0, rk.useEffect)((() => {
        if (!Dk || null !== Qk || !Kk.current) return;
        const kk = setTimeout((() => {
          Kk.current = !1, bk(!1), xk(pk, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(kk)
        }
      }), [Dk, Qk]), (0, rk.useEffect)((() => {
        if (null === Qk) return;
        const kk = dk.current && "DA" === Bk.current && jk.isLoggedIn();
        dk.current = !1, ak.current = null, "noAccount" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && Ck(null), kk && Fk(Qk), Kk.current && (Kk.current = !1, bk(!1), vk(kk ? Qk : pk))
      }), [Qk]);
      const Pk = "error" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) ? Ak.message : "noAccount" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) ? Rk("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, nk.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Zk,
          onFocus: kk => {
            kk.target === Tk.current && Lk(!0)
          },
          children: [(0, nk.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Rk("general:name")
          }), null === pk && (0, nk.jsx)(sk.c, {}), null !== pk && (0, nk.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, nk.jsx)(uk.d, {
              className: "OnboardingNameInput",
              ariaLabel: Rk("general:name"),
              maxLength: fk.i,
              defaultValue: pk,
              domRef: Tk,
              forcedText: Dk ? pk : null,
              onEnter: () => {
                var kk;
                null === (kk = Tk.current) || void 0 === kk || kk.blur()
              },
              onValueChange: kk => {
                const jk = (0, fk.o)(kk);
                jk !== kk && Tk.current && (Tk.current.value = jk), Ck(jk !== kk ? {
                  kind: "error",
                  message: Rk("homePage:nameCharacters")
                } : null), jk !== pk && (Bk.current = "changed"), yk(jk)
              }
            }), (0, nk.jsx)(Uk.d, {
              className: "OnboardingRandomName",
              ariaLabel: Rk("homePage:onboardingRandomName"),
              disabled: Dk,
              onClick: () => {
                (() => {
                  if (Ck(null), null === Qk || jk.isLoggedIn()) return Fk((0, fk.g)()), void(Bk.current = "rolled");
                  tk((0, Vk.m)(jk), (kk => {
                    var Rk, rk;
                    if ("refused" === kk.outcome || "failed" === kk.outcome) return Fk(jk.getPlayerName()), Bk.current = null !== (Rk = null === (rk = zk.current) || void 0 === rk ? void 0 : rk.outcome) && void 0 !== Rk ? Rk : "DA", void Ck({
                      kind: "error",
                      message: Jk(kk)
                    });
                    Bk.current = "rolled", zk.current = {
                      name: kk.name,
                      outcome: "rolled"
                    }, Fk(kk.name)
                  }))
                })()
              },
              children: (0, nk.jsx)(qk.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, nk.jsx)("div", {
            className: "OnboardingNameNote",
            children: Rk("homePage:onboardingNameSuffixed", {
              taken: Ak.taken,
              name: Ak.name
            })
          }), null !== Pk && (0, nk.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Pk
          })]
        }),
        submit: () => {
          if (!Dk && null !== pk) {
            if (null === Qk) {
              if (Nk(pk)) return;
              return Hk.current = document.activeElement === Tk.current, Kk.current = !0, bk(!0), void Ck(null)
            }
            vk(pk)
          }
        },
        busy: Dk,
        ready: null !== pk,
        hadFocus: Gk
      }
    }

    function mk(kk) {
      return kk < 500
    }

    function hk(kk) {
      return kk < 320
    }

    function gk() {
      const kk = {
          finished: !1,
          signIn: !1
        },
        Rk = {
          press: null
        };
      return ck.NotificationProvider.showCustomPopup({
        body: jk => (0, nk.jsx)(ek, {
          onFinish: Rk => {
            kk.finished || ((0, Ek.h)(), Rk && (0, Ek.w)(), kk.finished = !0, kk.signIn = Rk, jk())
          },
          doneRef: Rk
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var kk;
          null === (kk = Rk.press) || void 0 === kk || kk.call(Rk)
        },
        onClose: () => {
          kk.finished || (0, Ek.d)(), kk.signIn && (0, yk.e)()
        }
      })
    }

    function ek(kk) {
      let {
        onFinish: Rk,
        doneRef: jk
      } = kk;
      const {
        t: Yk
      } = (0, wk.D)(), [ck, yk] = (0, rk.useState)(!1), Gk = (0, rk.useRef)(!1), Lk = Pk((() => {
        Rk(Gk.current)
      })), Dk = kk => {
        Gk.current = kk, yk(kk), Lk.submit()
      };
      (0, rk.useEffect)((() => {
        !Lk.busy && ck && yk(!1)
      }), [Lk.busy, ck]);
      const bk = Lk.busy ? ck ? "signIn" : "done" : null,
        Bk = kk => ({
          loading: bk === kk,
          disabled: !Lk.ready || null !== bk && bk !== kk
        }),
        Ik = Lk.ready && !Lk.busy ? () => {
          Dk(!1)
        } : null,
        dk = function() {
          const kk = "one_screen_signin" === Jk.c.onboarding_popup_v1,
            [Rk, jk] = (0, rk.useState)(null),
            Yk = (0, lk.e)();
          (0, rk.useEffect)((() => {
            kk && (0, Nk.h)().then((kk => {
              Yk.current && jk(kk)
            }))
          }), [kk, Yk]);
          const {
            userContext: Qk,
            isUserContextUpdating: wk
          } = (0, Sk.d)(), [Tk, ck] = (0, rk.useState)(!wk);
          (0, rk.useEffect)((() => {
            wk || ck(!0)
          }), [wk]);
          const yk = Tk && Qk.isLoggedIn(),
            Uk = kk && !0 === Rk && Tk && !yk,
            Ak = kk && !1 !== Rk && !yk && (null === Rk || !Tk),
            Ck = (0, rk.useRef)(!1);
          return (0, rk.useEffect)((() => {
            Uk && !Ck.current && (Ck.current = !0, (0, Ek.t)())
          }), [Uk]), Uk ? "shown" : Ak ? "held" : null
        }();
      (0, rk.useEffect)((() => (jk.press = Ik, () => {
        jk.press = null
      })));
      const [qk, Kk] = (0, rk.useState)(!1), pk = function(kk) {
        const [Rk, jk] = (0, rk.useState)(!1);
        return (0, rk.useLayoutEffect)((() => {
          if (kk) return (0, Tk.c)((kk => {
            let {
              height: Rk
            } = kk;
            jk(hk(Rk))
          }))
        }), [kk]), kk && Rk
      }(Lk.hadFocus), zk = (0, rk.useRef)(null);
      (0, rk.useLayoutEffect)((() => {
        pk && zk.current && (zk.current.scrollTop = 0)
      }), [pk]);
      const Fk = (0, Ck.o)(((kk, Rk) => mk(Rk))) || pk,
        Hk = () => {
          Kk(!qk)
        };
      return (0, rk.useEffect)((() => {
        (0, Ek.p)()
      }), []), (0, nk.jsxs)("div", {
        className: Qk()("Onboarding", {
          OnboardingShort: pk
        }),
        children: [(0, nk.jsx)(Ak.c, {
          children: Yk("homePage:onboardingTitle")
        }), (0, nk.jsxs)("div", {
          className: "OnboardingBody",
          ref: zk,
          children: [Lk.field, null !== dk && (0, nk.jsx)(vk, {
            ...Bk("signIn"),
            onPress: () => {
              Dk(!0)
            },
            held: "held" === dk
          }), (0, nk.jsx)(xk, {
            moreOptions: qk,
            onToggleMoreOptions: Hk,
            moreOptionsBelowPresets: !Fk
          })]
        }), (0, nk.jsxs)("div", {
          className: "OnboardingFooter",
          children: [Fk && (0, nk.jsx)(ak, {
            open: qk,
            onToggle: Hk
          }), (0, nk.jsx)(Uk.j, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Bk("done"),
            onClick: () => {
              Dk(!1)
            },
            children: Yk("homePage:onboardingDone")
          })]
        })]
      })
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);