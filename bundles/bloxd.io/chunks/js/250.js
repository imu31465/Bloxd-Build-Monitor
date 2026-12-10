export const id = 250;
export const ids = [250];
export const modules = {
  40090: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      isMoreOptionsInFooter: () => qf,
      isOnboardingShort: () => gf,
      showOnboardingPopup: () => pf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(1379),
      Ef = If(1464),
      af = If(1641),
      df = If(2674),
      sf = If(1768),
      Df = If(1153),
      zf = If(6039),
      uf = If(1903),
      Xf = If(452),
      of = If(1894),
      Cf = If(3019),
      wf = If(1303),
      Uf = If(37501),
      Jf = If(3914),
      rf = If(2728),
      Tf = If(1299),
      Of = If(1686),
      kf = If(1474);
    const Kf = "OnboardingMorePanel";

    function lf(ff) {
      let {
        open: tf,
        onToggle: If
      } = ff;
      const {
        t: bf
      } = (0, nf.B)();
      return (0, kf.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": tf,
        "aria-controls": tf ? Kf : void 0,
        onClick: () => {
          tf || (0, zf.i)("more"), If()
        },
        children: [bf("homePage:onboardingMoreOptions"), (0, kf.jsx)(Of.b, {
          name: tf ? "caret-up" : "caret-down"
        })]
      })
    }
    const Bf = Object.entries(uf.b).filter((ff => {
      let [, tf] = ff;
      return "default" === tf.cosmeticPack
    }));

    function Qf(ff) {
      return of.c.default.colourGroups[ff].colours.map(((ff, tf) => {
        let {
          rbg: If,
          order: bf
        } = ff;
        return {
          rbg: If,
          order: bf,
          index: tf
        }
      })).sort(((ff, tf) => ff.order - tf.order))
    }
    const Yf = Qf("eyes"),
      Af = Qf("skin");

    function Sf(ff, tf) {
      var If;
      if (void 0 === tf || "default" !== (null === (If = (0, Cf.i)(ff, tf)) || void 0 === If ? void 0 : If.cosmeticPack)) return null;
      const bf = (0, Cf.h)(tf);
      return bf && [bf[0], Number(bf[1])]
    }

    function Vf(ff, tf, If) {
      return `${ff}_${tf}_${If}`
    }

    function jf(ff) {
      let {
        label: tf,
        colours: If,
        picked: bf,
        onPick: ef
      } = ff;
      const {
        t: Ef
      } = (0, nf.B)();
      return (0, kf.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, kf.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: tf
        }), (0, kf.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": tf,
          children: If.map(((ff, tf) => {
            let {
              rbg: If,
              index: nf
            } = ff;
            return (0, kf.jsx)("button", {
              type: "button",
              className: Lf()("OnboardingSwatch", {
                OnboardingSwatchSelected: nf === bf
              }),
              style: {
                backgroundColor: `rgb(${If.join(",")})`
              },
              role: "radio",
              "aria-checked": nf === bf,
              "aria-label": Ef("homePage:onboardingColour", {
                number: tf + 1
              }),
              onClick: () => {
                ef(nf)
              }
            }, nf)
          }))
        })]
      })
    }

    function Rf(ff) {
      let {
        moreOptions: tf,
        onToggleMoreOptions: If,
        moreOptionsBelowPresets: ef
      } = ff;
      const {
        t: Ef
      } = (0, nf.B)(), {
        userContext: af,
        isUserContextUpdating: df
      } = (0, Tf.c)(), [, sf] = (0, bf.useReducer)((ff => ff + 1), 0), Df = (0, bf.useRef)({}), uf = (0, bf.useRef)(null), of = (0, bf.useRef)({}), Cf = (0, rf.b)(), Of = {
        ...af.getPlayerCosmetics(),
        ...uf.current
      }, Qf = (0, bf.useRef)(null);
      (0, bf.useEffect)((() => {
        var ff;
        tf && (null === (ff = Qf.current) || void 0 === ff || ff.scrollIntoView({
          block: "nearest"
        }))
      }), [tf]);
      const Rf = (ff, tf) => {
          (0, Uf.d)(ff, Object.entries(tf)), Cf.current ? sf() : ff.publishUpdateIfCurrent()
        },
        Pf = function(ff) {
          let {
            isDefault: tf = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const If = {
            ...!df && af.isLoggedIn() ? of.current : uf.current,
            ...ff
          };
          if (!df) return uf.current = null, of.current = {}, void Rf(af, If);
          uf.current = If, tf || (of.current = {
            ...of.current,
            ...ff
          }), sf(), wf.userContextManager.getCurrentUserContext().then((ff => {
            if (uf.current !== If) return;
            uf.current = null;
            const tf = of.current;
            of.current = {};
            const bf = ff.isLoggedIn() ? tf : If;
            0 !== Object.keys(bf).length ? Rf(ff, bf) : Cf.current && sf()
          })).catch((ff => {
            console.warn("Couldn't put on the onboarding look held for the account", ff), uf.current === If && (uf.current = null, of.current = {}, Cf.current && sf())
          }))
        },
        yf = (0, bf.useRef)(!1);
      (0, bf.useEffect)((() => {
        yf.current || (yf.current = !0, !df && af.isLoggedIn() || Pf((0, Xf.gc)(Bf)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, bf.useEffect)((() => () => {
        af.publishUpdateIfCurrent()
      }), [af]);
      const mf = Sf("eyes", Of.eyes),
        hf = Sf("skin", Of.skin);
      return (0, kf.jsxs)(kf.Fragment, {
        children: [(0, kf.jsx)("div", {
          className: "OnboardingPresets",
          children: Bf.map(((ff, tf) => {
            let [If, {
              cosmetics: bf
            }] = ff;
            const ef = function(ff, tf) {
              return Object.entries(tf).every((tf => {
                let [If, bf] = tf;
                return "skin" === If || ("eyes" === If ? (null === (ef = Sf("eyes", ff.eyes)) || void 0 === ef ? void 0 : ef[0]) === (null === (Lf = Sf("eyes", bf)) || void 0 === Lf ? void 0 : Lf[0]) : ff[If] === bf);
                var ef, Lf
              }))
            }(Of, bf);
            return (0, kf.jsx)("button", {
              type: "button",
              className: Lf()("OnboardingPreset", {
                OnboardingPresetSelected: ef
              }),
              "aria-label": Ef("homePage:onboardingPreset", {
                number: tf + 1
              }),
              "aria-pressed": ef,
              onClick: () => {
                (0, zf.i)(`preset.${If}`);
                const {
                  eyes: ff,
                  skin: tf
                } = Df.current;
                Pf({
                  ...bf,
                  ...void 0 !== ff && {
                    eyes: Vf("eyes", Sf("eyes", bf.eyes)[0], ff)
                  },
                  ...void 0 !== tf && {
                    skin: Vf("skin", "0", tf)
                  }
                })
              },
              children: (0, kf.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${If}_preview.png)`
                }
              })
            }, If)
          }))
        }), ef && (0, kf.jsx)(lf, {
          open: tf,
          onToggle: If
        }), tf && (0, kf.jsxs)("div", {
          ref: Qf,
          id: Kf,
          className: "OnboardingMore",
          children: [(0, kf.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, kf.jsx)(Jf.b, {
              cosmetics: Of
            })
          }), (0, kf.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, kf.jsx)(jf, {
              label: Ef("homePage:onboardingEyeColour"),
              colours: Yf,
              picked: null === mf || void 0 === mf ? void 0 : mf[1],
              onPick: ff => {
                var tf;
                (0, zf.i)("eyes"), Df.current.eyes = ff, Pf({
                  eyes: Vf("eyes", null !== (tf = null === mf || void 0 === mf ? void 0 : mf[0]) && void 0 !== tf ? tf : "0", ff)
                })
              }
            }), (0, kf.jsx)(jf, {
              label: Ef("homePage:onboardingSkinColour"),
              colours: Af,
              picked: null === hf || void 0 === hf ? void 0 : hf[1],
              onPick: ff => {
                (0, zf.i)("skin"), Df.current.skin = ff, Pf({
                  skin: Vf("skin", "0", ff)
                })
              }
            })]
          })]
        })]
      })
    }
    var Pf = If(944),
      yf = If(99),
      mf = If(2661);

    function hf(ff) {
      let {
        disabled: tf,
        loading: If,
        onPress: bf,
        withIcon: ef
      } = ff;
      const {
        t: Lf
      } = (0, nf.B)();
      return (0, kf.jsxs)(sf.i, {
        className: "OnboardingSignInButton",
        disabled: tf,
        loading: If,
        onClick: bf,
        children: [ef && (0, kf.jsx)(Of.b, {
          name: "user"
        }), Lf("appPrompts:signInAction")]
      })
    }

    function vf(ff) {
      const {
        t: tf
      } = (0, nf.B)();
      return (0, kf.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, kf.jsx)(Of.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, kf.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, kf.jsx)("span", {
            children: tf("appPrompts:signInTitle")
          }), (0, kf.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: tf("appPrompts:optional")
          })]
        }), (0, kf.jsx)(hf, {
          ...ff,
          withIcon: !1
        })]
      })
    }
    var Nf = If(1447),
      Gf = If(22),
      Zf = If(37229),
      xf = If(1776),
      Mf = If(2061);

    function Wf(ff) {
      const {
        t: tf
      } = (0, nf.B)(), {
        userContext: If,
        isUserContextUpdating: ef
      } = (0, Tf.c)(), Lf = ef ? null : If.getPlayerName(), Ef = (0, bf.useRef)(null), [af, df] = (0, bf.useState)((() => null === Lf ? (0, Nf.d)() : null)), [Df, uf] = (0, bf.useState)(null), [Xf, of] = (0, bf.useState)(!1), [Cf, wf] = (0, bf.useState)(!1), Uf = (0, bf.useRef)("ls"), Jf = (0, rf.b)(), Kf = (0, bf.useRef)(null !== af), lf = (0, bf.useRef)(!1), Bf = (0, bf.useRef)(null), Qf = null !== af && void 0 !== af ? af : Lf, Yf = (0, bf.useRef)(null), Af = ff => {
        Ef.current && (Ef.current.value = ff), df(ff)
      }, Sf = (0, bf.useRef)(!1);
      (0, bf.useEffect)((() => {
        var ff, tf;
        !Cf && Sf.current && (Sf.current = !1, null === (ff = Ef.current) || void 0 === ff || ff.focus(), null === (tf = Ef.current) || void 0 === tf || tf.select())
      }), [Cf]);
      const Vf = (0, bf.useRef)(null);
      (0, bf.useEffect)((() => {
        var ff;
        null !== Df && (null === (ff = Vf.current) || void 0 === ff || ff.scrollIntoView({
          block: "nearest"
        }))
      }), [Df]);
      const jf = (ff, tf) => {
        const If = document.activeElement === Ef.current || Sf.current;
        wf(!0), uf(null), ff.then((ff => {
          Jf.current && (wf(!1), Sf.current = If, tf(ff))
        }))
      };
      (0, bf.useEffect)((() => {
        var ff, tf;
        Gf.c.get("isTouchScreen") || (null === (ff = Ef.current) || void 0 === ff || ff.focus(), null === (tf = Ef.current) || void 0 === tf || tf.select())
      }), []);
      const Rf = () => {
          (0, zf.m)(Uf.current), ff()
        },
        Pf = (ff, tf) => {
          var If, bf;
          if (Bf.current === ff) return Uf.current = null !== (If = null === (bf = Yf.current) || void 0 === bf ? void 0 : bf.outcome) && void 0 !== If ? If : "ls", void Rf();
          Bf.current = ff, uf(tf)
        },
        yf = ff => "refused" === ff.outcome ? ff.message : tf((0, Zf.f)(ff.failure)),
        mf = ff => !(ff.length >= Nf.j) && (uf({
          kind: "error",
          message: tf("homePage:changeNameMinLengthError", {
            length: Nf.j
          })
        }), !0),
        hf = ff => {
          var bf, ef, nf;
          ff.toLowerCase() !== (null === (bf = null !== (ef = null === (nf = Yf.current) || void 0 === nf ? void 0 : nf.name) && void 0 !== ef ? ef : Lf) || void 0 === bf ? void 0 : bf.toLowerCase()) ? mf(ff) || jf((0, Zf.c)(If, ff), (If => {
            "taken" !== If.outcome ? "refused" !== If.outcome && "failed" !== If.outcome ? If.name !== ff ? (Uf.current = "suffixed", Yf.current = {
              name: If.name,
              outcome: Uf.current
            }, Af(If.name), uf({
              kind: "suffixed",
              taken: ff,
              name: If.name
            })) : Rf() : Pf(ff, {
              kind: "error",
              message: yf(If)
            }) : Pf(ff, {
              kind: "error",
              message: tf("homePage:onboardingNameAllTaken")
            })
          })) : Rf()
        };
      (0, bf.useEffect)((() => {
        if (!Cf || null !== Lf || !lf.current) return;
        const ff = setTimeout((() => {
          lf.current = !1, wf(!1), Pf(Qf, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ff)
        }
      }), [Cf, Lf]), (0, bf.useEffect)((() => {
        if (null === Lf) return;
        const ff = Kf.current && "ls" === Uf.current && If.isLoggedIn();
        Kf.current = !1, Bf.current = null, "noAccount" === (null === Df || void 0 === Df ? void 0 : Df.kind) && uf(null), ff && Af(Lf), lf.current && (lf.current = !1, wf(!1), hf(ff ? Lf : Qf))
      }), [Lf]);
      const vf = "error" === (null === Df || void 0 === Df ? void 0 : Df.kind) ? Df.message : "noAccount" === (null === Df || void 0 === Df ? void 0 : Df.kind) ? tf("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, kf.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Vf,
          onFocus: ff => {
            ff.target === Ef.current && of(!0)
          },
          children: [(0, kf.jsx)("div", {
            className: "OnboardingSubtitle",
            children: tf("general:name")
          }), null === Qf && (0, kf.jsx)(xf.d, {}), null !== Qf && (0, kf.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, kf.jsx)(Mf.d, {
              className: "OnboardingNameInput",
              ariaLabel: tf("general:name"),
              maxLength: Nf.h,
              defaultValue: Qf,
              domRef: Ef,
              forcedText: Cf ? Qf : null,
              onEnter: () => {
                var ff;
                null === (ff = Ef.current) || void 0 === ff || ff.blur()
              },
              onValueChange: ff => {
                const If = (0, Nf.o)(ff);
                If !== ff && Ef.current && (Ef.current.value = If), uf(If !== ff ? {
                  kind: "error",
                  message: tf("homePage:nameCharacters")
                } : null), If !== Qf && (Uf.current = "changed"), df(If)
              }
            }), (0, kf.jsx)(sf.i, {
              className: "OnboardingRandomName",
              ariaLabel: tf("homePage:onboardingRandomName"),
              disabled: Cf,
              onClick: () => {
                (() => {
                  if (uf(null), null === Lf || If.isLoggedIn()) return Af((0, Nf.d)()), void(Uf.current = "rolled");
                  jf((0, Zf.j)(If), (ff => {
                    var tf, bf;
                    if ("refused" === ff.outcome || "failed" === ff.outcome) return Af(If.getPlayerName()), Uf.current = null !== (tf = null === (bf = Yf.current) || void 0 === bf ? void 0 : bf.outcome) && void 0 !== tf ? tf : "ls", void uf({
                      kind: "error",
                      message: yf(ff)
                    });
                    Uf.current = "rolled", Yf.current = {
                      name: ff.name,
                      outcome: "rolled"
                    }, Af(ff.name)
                  }))
                })()
              },
              children: (0, kf.jsx)(Of.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === Df || void 0 === Df ? void 0 : Df.kind) && (0, kf.jsx)("div", {
            className: "OnboardingNameNote",
            children: tf("homePage:onboardingNameSuffixed", {
              taken: Df.taken,
              name: Df.name
            })
          }), null !== vf && (0, kf.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: vf
          })]
        }),
        submit: () => {
          if (!Cf && null !== Qf) {
            if (null === Lf) {
              if (mf(Qf)) return;
              return Sf.current = document.activeElement === Ef.current, lf.current = !0, wf(!0), void uf(null)
            }
            hf(Qf)
          }
        },
        busy: Cf,
        ready: null !== Qf,
        hadFocus: Xf
      }
    }

    function qf(ff) {
      return ff < 500
    }

    function gf(ff) {
      return ff < 320
    }

    function pf() {
      const ff = {
          finished: !1,
          signIn: !1
        },
        tf = {
          press: null
        };
      return af.NotificationProvider.showCustomPopup({
        body: If => (0, kf.jsx)(Ff, {
          onFinish: tf => {
            ff.finished || ((0, zf.f)(), tf && (0, zf.s)(), ff.finished = !0, ff.signIn = tf, If())
          },
          doneRef: tf
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var ff;
          null === (ff = tf.press) || void 0 === ff || ff.call(tf)
        },
        onClose: () => {
          ff.finished || (0, zf.c)(), ff.signIn && (0, df.i)()
        }
      })
    }

    function Ff(ff) {
      let {
        onFinish: tf,
        doneRef: If
      } = ff;
      const {
        t: ef
      } = (0, nf.B)(), [af, df] = (0, bf.useState)(!1), uf = (0, bf.useRef)(!1), Xf = Wf((() => {
        tf(uf.current)
      })), of = ff => {
        uf.current = ff, df(ff), Xf.submit()
      };
      (0, bf.useEffect)((() => {
        !Xf.busy && af && df(!1)
      }), [Xf.busy, af]);
      const Cf = Xf.busy ? af ? "signIn" : "done" : null,
        wf = ff => ({
          loading: Cf === ff,
          disabled: !Xf.ready || null !== Cf && Cf !== ff
        }),
        Uf = Xf.ready && !Xf.busy ? () => {
          of(!1)
        } : null,
        Jf = function() {
          const ff = "one_screen_signin" === Pf.d.onboarding_popup_v1 && (0, yf.isMobileApp)(),
            [tf, If] = (0, bf.useState)(!1),
            ef = (0, rf.b)();
          (0, bf.useEffect)((() => {
            ff && (0, mf.d)().then((ff => {
              ef.current && If(ff)
            }))
          }), [ff, ef]);
          const {
            userContext: Lf,
            isUserContextUpdating: nf
          } = (0, Tf.c)(), [Ef, af] = (0, bf.useState)(!nf);
          (0, bf.useEffect)((() => {
            nf || af(!0)
          }), [nf]);
          const df = ff && tf && Ef && !Lf.isLoggedIn(),
            sf = (0, bf.useRef)(!1);
          return (0, bf.useEffect)((() => {
            df && !sf.current && (sf.current = !0, (0, zf.p)())
          }), [df]), df
        }(),
        Of = () => {
          of(!0)
        };
      (0, bf.useEffect)((() => (If.press = Uf, () => {
        If.press = null
      })));
      const [Kf, Bf] = (0, bf.useState)(!1), Qf = function(ff) {
        const [tf, If] = (0, bf.useState)(!1);
        return (0, bf.useLayoutEffect)((() => {
          if (ff) return (0, Ef.d)((ff => {
            let {
              height: tf
            } = ff;
            If(gf(tf))
          }))
        }), [ff]), ff && tf
      }(Xf.hadFocus), Yf = (0, bf.useRef)(null);
      (0, bf.useLayoutEffect)((() => {
        Qf && Yf.current && (Yf.current.scrollTop = 0)
      }), [Qf]);
      const Af = (0, Df.k)(((ff, tf) => qf(tf))) || Qf,
        Sf = () => {
          Bf(!Kf)
        };
      return (0, bf.useEffect)((() => {
        (0, zf.n)()
      }), []), (0, kf.jsxs)("div", {
        className: Lf()("Onboarding", {
          OnboardingShort: Qf
        }),
        children: [(0, kf.jsx)("div", {
          className: "OnboardingTitle",
          children: ef("homePage:onboardingTitle")
        }), (0, kf.jsxs)("div", {
          className: "OnboardingBody",
          ref: Yf,
          children: [Xf.field, (0, kf.jsx)(Rf, {
            moreOptions: Kf,
            onToggleMoreOptions: Sf,
            moreOptionsBelowPresets: !Af
          })]
        }), Jf && !Af && (0, kf.jsx)(vf, {
          ...wf("signIn"),
          onPress: Of
        }), (0, kf.jsxs)("div", {
          className: "OnboardingFooter",
          children: [Af && (0, kf.jsx)(lf, {
            open: Kf,
            onToggle: Sf
          }), Jf && Af && (0, kf.jsx)(hf, {
            ...wf("signIn"),
            onPress: Of,
            withIcon: !0
          }), (0, kf.jsx)(sf.q, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...wf("done"),
            onClick: () => {
              of(!1)
            },
            children: ef("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37501: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf
    });
    var bf = If(2412),
      ef = If(1827);
    const Lf = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ff, tf) {
        ff !== this.userContext && this.sendHeld(), this.userContext = ff;
        for (const [bf, ef] of tf) this.pending.set(bf, ef);
        if (null !== this.timer) return;
        const If = this.lastSentAt + 1100 - Date.now();
        If <= 0 ? this.send(ff) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), If), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ff) {
        const tf = Array.from(this.pending, (ff => {
          let [tf, If] = ff;
          return {
            JL: tf,
            rL: If
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), ef.d.updateCosmetics(ff, tf).catch((ff => {
          console.error("Failed to update cosmetics", ff)
        }))
      }
    };

    function nf(ff, tf) {
      for (const [If, bf] of tf) ff.setPlayerCosmetics(If, bf);
      if (null === bf.gameBridge.latest("connectedGame").websocketUrl) Lf.save(ff, tf);
      else
        for (const [If, ef] of tf) bf.gameBridge.send("updateMyCosmetic", {
          JL: If,
          rL: ef
        })
    }
  },
  37229: (ff, tf, If) => {
    If.d(tf, {
      c: () => Uf,
      f: () => df,
      h: () => of,
      j: () => Xf
    });
    var bf = If(723),
      ef = If(1447),
      Lf = If(1387),
      nf = If(1303),
      Ef = If(2134);
    const af = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function df(ff) {
      return af[ff]
    }

    function sf(ff) {
      return (0, Ef.b)(ff) ? "outdated" : ff instanceof bf.d ? 429 === ff.httpCode ? "busy" : "server" : "offline"
    }

    function Df(ff, tf, If) {
      return (0, nf.postJsonWithMetricsCookiesAndJsonResponse)(`${Lf.clientSideServerUrls.indexUrl}${tf}`, If, {
        retries: 3
      }, ff.getMetricsCookies()).catch((ff => (console.error("Bad response from the server when trying to change name:", tf, ff), {
        outcome: "failed",
        failure: sf(ff)
      })))
    }

    function zf(ff) {
      return "outcome" in ff && "failed" === ff.outcome
    }

    function uf(ff) {
      return console.error("Error when trying to get with new name from DB", ff), {
        outcome: "refused",
        message: ff
      }
    }
    async function Xf(ff) {
      const tf = await Df(ff, "/index/name/random", {});
      return zf(tf) ? tf : "err" in tf ? uf(tf.err) : (ff.setPlayerName(tf.name), {
        outcome: "changed",
        name: tf.name
      })
    }
    async function of(ff, tf) {
      const If = await Df(ff, "/index/name/update", {
        name: tf
      });
      return zf(If) ? If : "err" in If ? uf(If.err) : If.nameExists ? {
        outcome: "taken"
      } : (ff.setPlayerName(tf), {
        outcome: "changed",
        name: tf
      })
    }

    function Cf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const bf = 1 === tf ? 1 : 10 ** (tf - 1),
        Lf = String(bf + Math.floor(If() * (10 ** tf - bf)));
      return `${ff.slice(0,ef.h-tf)}${Lf}`
    }
    const wf = [1, 2, 3, 4];
    async function Uf(ff, tf) {
      const If = await of(ff, tf);
      if ("taken" !== If.outcome) return If;
      for (const bf of wf) {
        const If = Cf(tf, bf),
          ef = await of(ff, If);
        if ("taken" !== ef.outcome) return ef
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);