export const id = 242;
export const ids = [242];
export const modules = {
  39734: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      isMoreOptionsInFooter: () => Db,
      isOnboardingShort: () => Ub,
      showOnboardingPopup: () => Zb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1477),
      rb = Qb(1554),
      fb = Qb(1694),
      mb = Qb(2665),
      Ab = Qb(1811),
      Fb = Qb(1241),
      wb = Qb(5797),
      Xb = Qb(1933),
      Gb = Qb(445),
      Tb = Qb(1927),
      kb = Qb(2891),
      ib = Qb(1403),
      ab = Qb(36936),
      lb = Qb(3772),
      Nb = Qb(2713),
      sb = Qb(1400),
      xb = Qb(1729),
      zb = Qb(1569);
    const Pb = "OnboardingMorePanel";

    function gb(bb) {
      let {
        open: Lb,
        onToggle: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Sb.F)();
      return (0, zb.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Lb,
        "aria-controls": Lb ? Pb : void 0,
        onClick: () => {
          Lb || (0, wb.i)("more"), Qb()
        },
        children: [Yb("homePage:onboardingMoreOptions"), (0, zb.jsx)(xb.b, {
          name: Lb ? "caret-up" : "caret-down"
        })]
      })
    }
    const Jb = Object.entries(Xb.d).filter((bb => {
      let [, Lb] = bb;
      return "default" === Lb.cosmeticPack
    }));

    function eb(bb) {
      return Tb.b.default.colourGroups[bb].colours.map(((bb, Lb) => {
        let {
          rbg: Qb,
          order: Yb
        } = bb;
        return {
          rbg: Qb,
          order: Yb,
          index: Lb
        }
      })).sort(((bb, Lb) => bb.order - Lb.order))
    }
    const Kb = eb("eyes"),
      pb = eb("skin");

    function Mb(bb, Lb) {
      var Qb;
      if (void 0 === Lb || "default" !== (null === (Qb = (0, kb.k)(bb, Lb)) || void 0 === Qb ? void 0 : Qb.cosmeticPack)) return null;
      const Yb = (0, kb.h)(Lb);
      return Yb && [Yb[0], Number(Yb[1])]
    }

    function ob(bb, Lb, Qb) {
      return `${bb}_${Lb}_${Qb}`
    }

    function jb(bb) {
      let {
        label: Lb,
        colours: Qb,
        picked: Yb,
        onPick: Vb
      } = bb;
      const {
        t: rb
      } = (0, Sb.F)();
      return (0, zb.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, zb.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Lb
        }), (0, zb.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Lb,
          children: Qb.map(((bb, Lb) => {
            let {
              rbg: Qb,
              index: Sb
            } = bb;
            return (0, zb.jsx)("button", {
              type: "button",
              className: Hb()("OnboardingSwatch", {
                OnboardingSwatchSelected: Sb === Yb
              }),
              style: {
                backgroundColor: `rgb(${Qb.join(",")})`
              },
              role: "radio",
              "aria-checked": Sb === Yb,
              "aria-label": rb("homePage:onboardingColour", {
                number: Lb + 1
              }),
              onClick: () => {
                Vb(Sb)
              }
            }, Sb)
          }))
        })]
      })
    }

    function Ib(bb) {
      let {
        moreOptions: Lb,
        onToggleMoreOptions: Qb,
        moreOptionsBelowPresets: Vb
      } = bb;
      const {
        t: rb
      } = (0, Sb.F)(), {
        userContext: fb,
        isUserContextUpdating: mb
      } = (0, sb.e)(), [, Ab] = (0, Yb.useReducer)((bb => bb + 1), 0), Fb = (0, Yb.useRef)({}), Xb = (0, Yb.useRef)(null), Tb = (0, Yb.useRef)({}), kb = (0, Nb.e)(), xb = {
        ...fb.getPlayerCosmetics(),
        ...Xb.current
      }, eb = (0, Yb.useRef)(null);
      (0, Yb.useEffect)((() => {
        var bb;
        Lb && (null === (bb = eb.current) || void 0 === bb || bb.scrollIntoView({
          block: "nearest"
        }))
      }), [Lb]);
      const Ib = (bb, Lb) => {
          (0, ab.e)(bb, Object.entries(Lb)), kb.current ? Ab() : bb.publishUpdateIfCurrent()
        },
        Eb = function(bb) {
          let {
            isDefault: Lb = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Qb = {
            ...!mb && fb.isLoggedIn() ? Tb.current : Xb.current,
            ...bb
          };
          if (!mb) return Xb.current = null, Tb.current = {}, void Ib(fb, Qb);
          Xb.current = Qb, Lb || (Tb.current = {
            ...Tb.current,
            ...bb
          }), Ab(), ib.userContextManager.getCurrentUserContext().then((bb => {
            if (Xb.current !== Qb) return;
            Xb.current = null;
            const Lb = Tb.current;
            Tb.current = {};
            const Yb = bb.isLoggedIn() ? Lb : Qb;
            0 !== Object.keys(Yb).length ? Ib(bb, Yb) : kb.current && Ab()
          })).catch((bb => {
            console.warn("Couldn't put on the onboarding look held for the account", bb), Xb.current === Qb && (Xb.current = null, Tb.current = {}, kb.current && Ab())
          }))
        },
        Ob = (0, Yb.useRef)(!1);
      (0, Yb.useEffect)((() => {
        Ob.current || (Ob.current = !0, !mb && fb.isLoggedIn() || Eb((0, Gb.nc)(Jb)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Yb.useEffect)((() => () => {
        fb.publishUpdateIfCurrent()
      }), [fb]);
      const Bb = Mb("eyes", xb.eyes),
        hb = Mb("skin", xb.skin);
      return (0, zb.jsxs)(zb.Fragment, {
        children: [(0, zb.jsx)("div", {
          className: "OnboardingPresets",
          children: Jb.map(((bb, Lb) => {
            let [Qb, {
              cosmetics: Yb
            }] = bb;
            const Vb = function(bb, Lb) {
              return Object.entries(Lb).every((Lb => {
                let [Qb, Yb] = Lb;
                return "skin" === Qb || ("eyes" === Qb ? (null === (Vb = Mb("eyes", bb.eyes)) || void 0 === Vb ? void 0 : Vb[0]) === (null === (Hb = Mb("eyes", Yb)) || void 0 === Hb ? void 0 : Hb[0]) : bb[Qb] === Yb);
                var Vb, Hb
              }))
            }(xb, Yb);
            return (0, zb.jsx)("button", {
              type: "button",
              className: Hb()("OnboardingPreset", {
                OnboardingPresetSelected: Vb
              }),
              "aria-label": rb("homePage:onboardingPreset", {
                number: Lb + 1
              }),
              "aria-pressed": Vb,
              onClick: () => {
                (0, wb.i)(`preset.${Qb}`);
                const {
                  eyes: bb,
                  skin: Lb
                } = Fb.current;
                Eb({
                  ...Yb,
                  ...void 0 !== bb && {
                    eyes: ob("eyes", Mb("eyes", Yb.eyes)[0], bb)
                  },
                  ...void 0 !== Lb && {
                    skin: ob("skin", "0", Lb)
                  }
                })
              },
              children: (0, zb.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Qb}_preview.png)`
                }
              })
            }, Qb)
          }))
        }), Vb && (0, zb.jsx)(gb, {
          open: Lb,
          onToggle: Qb
        }), Lb && (0, zb.jsxs)("div", {
          ref: eb,
          id: Pb,
          className: "OnboardingMore",
          children: [(0, zb.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, zb.jsx)(lb.c, {
              cosmetics: xb
            })
          }), (0, zb.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, zb.jsx)(jb, {
              label: rb("homePage:onboardingEyeColour"),
              colours: Kb,
              picked: null === Bb || void 0 === Bb ? void 0 : Bb[1],
              onPick: bb => {
                var Lb;
                (0, wb.i)("eyes"), Fb.current.eyes = bb, Eb({
                  eyes: ob("eyes", null !== (Lb = null === Bb || void 0 === Bb ? void 0 : Bb[0]) && void 0 !== Lb ? Lb : "0", bb)
                })
              }
            }), (0, zb.jsx)(jb, {
              label: rb("homePage:onboardingSkinColour"),
              colours: pb,
              picked: null === hb || void 0 === hb ? void 0 : hb[1],
              onPick: bb => {
                (0, wb.i)("skin"), Fb.current.skin = bb, Eb({
                  skin: ob("skin", "0", bb)
                })
              }
            })]
          })]
        })]
      })
    }
    var Eb = Qb(967),
      Ob = Qb(111),
      Bb = Qb(2653);

    function hb(bb) {
      let {
        disabled: Lb,
        loading: Qb,
        onPress: Yb,
        withIcon: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Sb.F)();
      return (0, zb.jsxs)(Ab.e, {
        className: "OnboardingSignInButton",
        disabled: Lb,
        loading: Qb,
        onClick: Yb,
        children: [Vb && (0, zb.jsx)(xb.b, {
          name: "user"
        }), Hb("appPrompts:signInAction")]
      })
    }

    function tb(bb) {
      const {
        t: Lb
      } = (0, Sb.F)();
      return (0, zb.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, zb.jsx)(xb.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, zb.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, zb.jsx)("span", {
            children: Lb("appPrompts:signInTitle")
          }), (0, zb.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: Lb("appPrompts:optional")
          })]
        }), (0, zb.jsx)(hb, {
          ...bb,
          withIcon: !1
        })]
      })
    }
    var Cb = Qb(1534),
      qb = Qb(23),
      ub = Qb(36657),
      cb = Qb(1821),
      yb = Qb(2100);

    function Wb(bb) {
      const {
        t: Lb
      } = (0, Sb.F)(), {
        userContext: Qb,
        isUserContextUpdating: Vb
      } = (0, sb.e)(), Hb = Vb ? null : Qb.getPlayerName(), rb = (0, Yb.useRef)(null), [fb, mb] = (0, Yb.useState)((() => null === Hb ? (0, Cb.g)() : null)), [Fb, Xb] = (0, Yb.useState)(null), [Gb, Tb] = (0, Yb.useState)(!1), [kb, ib] = (0, Yb.useState)(!1), ab = (0, Yb.useRef)("SF"), lb = (0, Nb.e)(), Pb = (0, Yb.useRef)(null !== fb), gb = (0, Yb.useRef)(!1), Jb = (0, Yb.useRef)(null), eb = null !== fb && void 0 !== fb ? fb : Hb, Kb = (0, Yb.useRef)(null), pb = bb => {
        rb.current && (rb.current.value = bb), mb(bb)
      }, Mb = (0, Yb.useRef)(!1);
      (0, Yb.useEffect)((() => {
        var bb, Lb;
        !kb && Mb.current && (Mb.current = !1, null === (bb = rb.current) || void 0 === bb || bb.focus(), null === (Lb = rb.current) || void 0 === Lb || Lb.select())
      }), [kb]);
      const ob = (0, Yb.useRef)(null);
      (0, Yb.useEffect)((() => {
        var bb;
        null !== Fb && (null === (bb = ob.current) || void 0 === bb || bb.scrollIntoView({
          block: "nearest"
        }))
      }), [Fb]);
      const jb = (bb, Lb) => {
        const Qb = document.activeElement === rb.current || Mb.current;
        ib(!0), Xb(null), bb.then((bb => {
          lb.current && (ib(!1), Mb.current = Qb, Lb(bb))
        }))
      };
      (0, Yb.useEffect)((() => {
        var bb, Lb;
        qb.c.get("isTouchScreen") || (null === (bb = rb.current) || void 0 === bb || bb.focus(), null === (Lb = rb.current) || void 0 === Lb || Lb.select())
      }), []);
      const Ib = () => {
          (0, wb.j)(ab.current), bb()
        },
        Eb = (bb, Lb) => {
          var Qb, Yb;
          if (Jb.current === bb) return ab.current = null !== (Qb = null === (Yb = Kb.current) || void 0 === Yb ? void 0 : Yb.outcome) && void 0 !== Qb ? Qb : "SF", void Ib();
          Jb.current = bb, Xb(Lb)
        },
        Ob = bb => "refused" === bb.outcome ? bb.message : Lb((0, ub.f)(bb.failure)),
        Bb = bb => !(bb.length >= Cb.l) && (Xb({
          kind: "error",
          message: Lb("homePage:changeNameMinLengthError", {
            length: Cb.l
          })
        }), !0),
        hb = bb => {
          var Yb, Vb, Sb;
          bb.toLowerCase() !== (null === (Yb = null !== (Vb = null === (Sb = Kb.current) || void 0 === Sb ? void 0 : Sb.name) && void 0 !== Vb ? Vb : Hb) || void 0 === Yb ? void 0 : Yb.toLowerCase()) ? Bb(bb) || jb((0, ub.d)(Qb, bb), (Qb => {
            "taken" !== Qb.outcome ? "refused" !== Qb.outcome && "failed" !== Qb.outcome ? Qb.name !== bb ? (ab.current = "suffixed", Kb.current = {
              name: Qb.name,
              outcome: ab.current
            }, pb(Qb.name), Xb({
              kind: "suffixed",
              taken: bb,
              name: Qb.name
            })) : Ib() : Eb(bb, {
              kind: "error",
              message: Ob(Qb)
            }) : Eb(bb, {
              kind: "error",
              message: Lb("homePage:onboardingNameAllTaken")
            })
          })) : Ib()
        };
      (0, Yb.useEffect)((() => {
        if (!kb || null !== Hb || !gb.current) return;
        const bb = setTimeout((() => {
          gb.current = !1, ib(!1), Eb(eb, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(bb)
        }
      }), [kb, Hb]), (0, Yb.useEffect)((() => {
        if (null === Hb) return;
        const bb = Pb.current && "SF" === ab.current && Qb.isLoggedIn();
        Pb.current = !1, Jb.current = null, "noAccount" === (null === Fb || void 0 === Fb ? void 0 : Fb.kind) && Xb(null), bb && pb(Hb), gb.current && (gb.current = !1, ib(!1), hb(bb ? Hb : eb))
      }), [Hb]);
      const tb = "error" === (null === Fb || void 0 === Fb ? void 0 : Fb.kind) ? Fb.message : "noAccount" === (null === Fb || void 0 === Fb ? void 0 : Fb.kind) ? Lb("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, zb.jsxs)("div", {
          className: "OnboardingNameField",
          ref: ob,
          onFocus: bb => {
            bb.target === rb.current && Tb(!0)
          },
          children: [(0, zb.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Lb("general:name")
          }), null === eb && (0, zb.jsx)(cb.c, {}), null !== eb && (0, zb.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, zb.jsx)(yb.d, {
              className: "OnboardingNameInput",
              ariaLabel: Lb("general:name"),
              maxLength: Cb.j,
              defaultValue: eb,
              domRef: rb,
              forcedText: kb ? eb : null,
              onEnter: () => {
                var bb;
                null === (bb = rb.current) || void 0 === bb || bb.blur()
              },
              onValueChange: bb => {
                const Qb = (0, Cb.q)(bb);
                Qb !== bb && rb.current && (rb.current.value = Qb), Xb(Qb !== bb ? {
                  kind: "error",
                  message: Lb("homePage:nameCharacters")
                } : null), Qb !== eb && (ab.current = "changed"), mb(Qb)
              }
            }), (0, zb.jsx)(Ab.e, {
              className: "OnboardingRandomName",
              ariaLabel: Lb("homePage:onboardingRandomName"),
              disabled: kb,
              onClick: () => {
                (() => {
                  if (Xb(null), null === Hb || Qb.isLoggedIn()) return pb((0, Cb.g)()), void(ab.current = "rolled");
                  jb((0, ub.m)(Qb), (bb => {
                    var Lb, Yb;
                    if ("refused" === bb.outcome || "failed" === bb.outcome) return pb(Qb.getPlayerName()), ab.current = null !== (Lb = null === (Yb = Kb.current) || void 0 === Yb ? void 0 : Yb.outcome) && void 0 !== Lb ? Lb : "SF", void Xb({
                      kind: "error",
                      message: Ob(bb)
                    });
                    ab.current = "rolled", Kb.current = {
                      name: bb.name,
                      outcome: "rolled"
                    }, pb(bb.name)
                  }))
                })()
              },
              children: (0, zb.jsx)(xb.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === Fb || void 0 === Fb ? void 0 : Fb.kind) && (0, zb.jsx)("div", {
            className: "OnboardingNameNote",
            children: Lb("homePage:onboardingNameSuffixed", {
              taken: Fb.taken,
              name: Fb.name
            })
          }), null !== tb && (0, zb.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: tb
          })]
        }),
        submit: () => {
          if (!kb && null !== eb) {
            if (null === Hb) {
              if (Bb(eb)) return;
              return Mb.current = document.activeElement === rb.current, gb.current = !0, ib(!0), void Xb(null)
            }
            hb(eb)
          }
        },
        busy: kb,
        ready: null !== eb,
        hadFocus: Gb
      }
    }

    function Db(bb) {
      return bb < 500
    }

    function Ub(bb) {
      return bb < 320
    }

    function Zb() {
      const bb = {
          finished: !1,
          signIn: !1
        },
        Lb = {
          press: null
        };
      return fb.NotificationProvider.showCustomPopup({
        body: Qb => (0, zb.jsx)(nb, {
          onFinish: Lb => {
            bb.finished || ((0, wb.g)(), Lb && (0, wb.q)(), bb.finished = !0, bb.signIn = Lb, Qb())
          },
          doneRef: Lb
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var bb;
          null === (bb = Lb.press) || void 0 === bb || bb.call(Lb)
        },
        onClose: () => {
          bb.finished || (0, wb.f)(), bb.signIn && (0, mb.i)()
        }
      })
    }

    function nb(bb) {
      let {
        onFinish: Lb,
        doneRef: Qb
      } = bb;
      const {
        t: Vb
      } = (0, Sb.F)(), [fb, mb] = (0, Yb.useState)(!1), Xb = (0, Yb.useRef)(!1), Gb = Wb((() => {
        Lb(Xb.current)
      })), Tb = bb => {
        Xb.current = bb, mb(bb), Gb.submit()
      };
      (0, Yb.useEffect)((() => {
        !Gb.busy && fb && mb(!1)
      }), [Gb.busy, fb]);
      const kb = Gb.busy ? fb ? "signIn" : "done" : null,
        ib = bb => ({
          loading: kb === bb,
          disabled: !Gb.ready || null !== kb && kb !== bb
        }),
        ab = Gb.ready && !Gb.busy ? () => {
          Tb(!1)
        } : null,
        lb = function() {
          const bb = "one_screen_signin" === Eb.c.onboarding_popup_v1 && (0, Ob.isMobileApp)(),
            [Lb, Qb] = (0, Yb.useState)(!1),
            Vb = (0, Nb.e)();
          (0, Yb.useEffect)((() => {
            bb && (0, Bb.e)().then((bb => {
              Vb.current && Qb(bb)
            }))
          }), [bb, Vb]);
          const {
            userContext: Hb,
            isUserContextUpdating: Sb
          } = (0, sb.e)(), [rb, fb] = (0, Yb.useState)(!Sb);
          (0, Yb.useEffect)((() => {
            Sb || fb(!0)
          }), [Sb]);
          const mb = bb && Lb && rb && !Hb.isLoggedIn(),
            Ab = (0, Yb.useRef)(!1);
          return (0, Yb.useEffect)((() => {
            mb && !Ab.current && (Ab.current = !0, (0, wb.m)())
          }), [mb]), mb
        }(),
        xb = () => {
          Tb(!0)
        };
      (0, Yb.useEffect)((() => (Qb.press = ab, () => {
        Qb.press = null
      })));
      const [Pb, Jb] = (0, Yb.useState)(!1), eb = function(bb) {
        const [Lb, Qb] = (0, Yb.useState)(!1);
        return (0, Yb.useLayoutEffect)((() => {
          if (bb) return (0, rb.d)((bb => {
            let {
              height: Lb
            } = bb;
            Qb(Ub(Lb))
          }))
        }), [bb]), bb && Lb
      }(Gb.hadFocus), Kb = (0, Yb.useRef)(null);
      (0, Yb.useLayoutEffect)((() => {
        eb && Kb.current && (Kb.current.scrollTop = 0)
      }), [eb]);
      const pb = (0, Fb.r)(((bb, Lb) => Db(Lb))) || eb,
        Mb = () => {
          Jb(!Pb)
        };
      return (0, Yb.useEffect)((() => {
        (0, wb.l)()
      }), []), (0, zb.jsxs)("div", {
        className: Hb()("Onboarding", {
          OnboardingShort: eb
        }),
        children: [(0, zb.jsx)("div", {
          className: "OnboardingTitle",
          children: Vb("homePage:onboardingTitle")
        }), (0, zb.jsxs)("div", {
          className: "OnboardingBody",
          ref: Kb,
          children: [Gb.field, (0, zb.jsx)(Ib, {
            moreOptions: Pb,
            onToggleMoreOptions: Mb,
            moreOptionsBelowPresets: !pb
          })]
        }), lb && !pb && (0, zb.jsx)(tb, {
          ...ib("signIn"),
          onPress: xb
        }), (0, zb.jsxs)("div", {
          className: "OnboardingFooter",
          children: [pb && (0, zb.jsx)(gb, {
            open: Pb,
            onToggle: Mb
          }), lb && pb && (0, zb.jsx)(hb, {
            ...ib("signIn"),
            onPress: xb,
            withIcon: !0
          }), (0, zb.jsx)(Ab.m, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...ib("done"),
            onClick: () => {
              Tb(!1)
            },
            children: Vb("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36936: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(2415),
      Vb = Qb(1868);
    const Hb = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(bb, Lb) {
        bb !== this.userContext && this.sendHeld(), this.userContext = bb;
        for (const [Yb, Vb] of Lb) this.pending.set(Yb, Vb);
        if (null !== this.timer) return;
        const Qb = this.lastSentAt + 1100 - Date.now();
        Qb <= 0 ? this.send(bb) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Qb), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(bb) {
        const Lb = Array.from(this.pending, (bb => {
          let [Lb, Qb] = bb;
          return {
            qV: Lb,
            uV: Qb
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Vb.c.updateCosmetics(bb, Lb).catch((bb => {
          console.error("Failed to update cosmetics", bb)
        }))
      }
    };

    function Sb(bb, Lb) {
      for (const [Qb, Yb] of Lb) bb.setPlayerCosmetics(Qb, Yb);
      if (null === Yb.gameBridge.latest("connectedGame").websocketUrl) Hb.save(bb, Lb);
      else
        for (const [Qb, Vb] of Lb) Yb.gameBridge.send("updateMyCosmetic", {
          qV: Qb,
          uV: Vb
        })
    }
  },
  36657: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => ab,
      f: () => mb,
      j: () => Tb,
      m: () => Gb
    });
    var Yb = Qb(725),
      Vb = Qb(1534),
      Hb = Qb(1484),
      Sb = Qb(1403),
      rb = Qb(2167);
    const fb = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function mb(bb) {
      return fb[bb]
    }

    function Ab(bb) {
      return (0, rb.d)(bb) ? "outdated" : bb instanceof Yb.c ? 429 === bb.httpCode ? "busy" : "server" : "offline"
    }

    function Fb(bb, Lb, Qb) {
      return (0, Sb.postJsonWithMetricsCookiesAndJsonResponse)(`${Hb.clientSideServerUrls.indexUrl}${Lb}`, Qb, {
        retries: 3
      }, bb.getMetricsCookies()).catch((bb => (console.error("Bad response from the server when trying to change name:", Lb, bb), {
        outcome: "failed",
        failure: Ab(bb)
      })))
    }

    function wb(bb) {
      return "outcome" in bb && "failed" === bb.outcome
    }

    function Xb(bb) {
      return console.error("Error when trying to get with new name from DB", bb), {
        outcome: "refused",
        message: bb
      }
    }
    async function Gb(bb) {
      const Lb = await Fb(bb, "/index/name/random", {});
      return wb(Lb) ? Lb : "err" in Lb ? Xb(Lb.err) : (bb.setPlayerName(Lb.name), {
        outcome: "changed",
        name: Lb.name
      })
    }
    async function Tb(bb, Lb) {
      const Qb = await Fb(bb, "/index/name/update", {
        name: Lb
      });
      return wb(Qb) ? Qb : "err" in Qb ? Xb(Qb.err) : Qb.nameExists ? {
        outcome: "taken"
      } : (bb.setPlayerName(Lb), {
        outcome: "changed",
        name: Lb
      })
    }

    function kb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Yb = 1 === Lb ? 1 : 10 ** (Lb - 1),
        Hb = String(Yb + Math.floor(Qb() * (10 ** Lb - Yb)));
      return `${bb.slice(0,Vb.j-Lb)}${Hb}`
    }
    const ib = [1, 2, 3, 4];
    async function ab(bb, Lb) {
      const Qb = await Tb(bb, Lb);
      if ("taken" !== Qb.outcome) return Qb;
      for (const Yb of ib) {
        const Qb = kb(Lb, Yb),
          Vb = await Tb(bb, Qb);
        if ("taken" !== Vb.outcome) return Vb
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);