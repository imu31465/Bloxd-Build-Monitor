export const id = 269;
export const ids = [269];
export const modules = {
  41120: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      isMoreOptionsInFooter: () => tp,
      isOnboardingShort: () => ep,
      showOnboardingPopup: () => fp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1521),
      Dp = gp(1639),
      ap = gp(1840),
      Bp = gp(2893),
      Ip = gp(1954),
      lp = gp(1655),
      bp = gp(1205),
      jp = gp(6435),
      qp = gp(2073),
      Cp = gp(441),
      ip = gp(2067),
      Up = gp(3257),
      rp = gp(1446),
      dp = gp(38470),
      Vp = gp(4191),
      vp = gp(2958),
      Sp = gp(1437),
      Rp = gp(1875),
      Fp = gp(1620);
    const Ap = "OnboardingMorePanel";

    function yp(pp) {
      let {
        open: op,
        onToggle: gp
      } = pp;
      const {
        t: Zp
      } = (0, Op.D)();
      return (0, Fp.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": op,
        "aria-controls": op ? Ap : void 0,
        onClick: () => {
          op || (0, jp.k)("more"), gp()
        },
        children: [Zp("homePage:onboardingMoreOptions"), (0, Fp.jsx)(Rp.e, {
          name: op ? "caret-up" : "caret-down"
        })]
      })
    }
    const sp = Object.entries(qp.d).filter((pp => {
      let [, op] = pp;
      return "default" === op.cosmeticPack
    }));

    function Jp(pp) {
      return ip.d.default.colourGroups[pp].colours.map(((pp, op) => {
        let {
          rbg: gp,
          order: Zp
        } = pp;
        return {
          rbg: gp,
          order: Zp,
          index: op
        }
      })).sort(((pp, op) => pp.order - op.order))
    }
    const Lp = Jp("eyes"),
      kp = Jp("skin");

    function Mp(pp, op) {
      var gp;
      if (void 0 === op || "default" !== (null === (gp = (0, Up.j)(pp, op)) || void 0 === gp ? void 0 : gp.cosmeticPack)) return null;
      const Zp = (0, Up.g)(op);
      return Zp && [Zp[0], Number(Zp[1])]
    }

    function np(pp, op, gp) {
      return `${pp}_${op}_${gp}`
    }

    function Xp(pp) {
      let {
        label: op,
        colours: gp,
        picked: Zp,
        onPick: Tp
      } = pp;
      const {
        t: Dp
      } = (0, Op.D)();
      return (0, Fp.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Fp.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: op
        }), (0, Fp.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": op,
          children: gp.map(((pp, op) => {
            let {
              rbg: gp,
              index: Op
            } = pp;
            return (0, Fp.jsx)("button", {
              type: "button",
              className: zp()("OnboardingSwatch", {
                OnboardingSwatchSelected: Op === Zp
              }),
              style: {
                backgroundColor: `rgb(${gp.join(",")})`
              },
              role: "radio",
              "aria-checked": Op === Zp,
              "aria-label": Dp("homePage:onboardingColour", {
                number: op + 1
              }),
              onClick: () => {
                Tp(Op)
              }
            }, Op)
          }))
        })]
      })
    }

    function mp(pp) {
      let {
        moreOptions: op,
        onToggleMoreOptions: gp,
        moreOptionsBelowPresets: Tp
      } = pp;
      const {
        t: Dp
      } = (0, Op.D)(), {
        userContext: ap,
        isUserContextUpdating: Bp
      } = (0, Sp.d)(), [, Ip] = (0, Zp.useReducer)((pp => pp + 1), 0), lp = (0, Zp.useRef)({}), bp = (0, Zp.useRef)(null), qp = (0, Zp.useRef)({}), ip = (0, vp.d)(), Up = {
        ...ap.getPlayerCosmetics(),
        ...bp.current
      }, Rp = (0, Zp.useRef)(null);
      (0, Zp.useEffect)((() => {
        var pp;
        op && (null === (pp = Rp.current) || void 0 === pp || pp.scrollIntoView({
          block: "nearest"
        }))
      }), [op]);
      const Jp = (pp, op) => {
          (0, dp.c)(pp, Object.entries(op)), ip.current ? Ip() : pp.publishUpdateIfCurrent()
        },
        mp = function(pp) {
          let {
            isDefault: op = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const gp = {
            ...!Bp && ap.isLoggedIn() ? qp.current : bp.current,
            ...pp
          };
          if (!Bp) return bp.current = null, qp.current = {}, void Jp(ap, gp);
          bp.current = gp, op || (qp.current = {
            ...qp.current,
            ...pp
          }), Ip(), rp.userContextManager.getCurrentUserContext().then((pp => {
            if (bp.current !== gp) return;
            bp.current = null;
            const op = qp.current;
            qp.current = {};
            const Zp = pp.isLoggedIn() ? op : gp;
            0 !== Object.keys(Zp).length ? Jp(pp, Zp) : ip.current && Ip()
          })).catch((pp => {
            console.warn("Couldn't put on the onboarding look held for the account", pp), bp.current === gp && (bp.current = null, qp.current = {}, ip.current && Ip())
          }))
        },
        Wp = (0, Zp.useRef)(!1);
      (0, Zp.useEffect)((() => {
        Wp.current || (Wp.current = !0, !Bp && ap.isLoggedIn() || mp((0, Cp.ec)(sp)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Zp.useEffect)((() => () => {
        ap.publishUpdateIfCurrent()
      }), [ap]);
      const cp = Mp("eyes", Up.eyes),
        Gp = Mp("skin", Up.skin);
      return (0, Fp.jsxs)(Fp.Fragment, {
        children: [(0, Fp.jsx)("div", {
          className: "OnboardingPresets",
          children: sp.map(((pp, op) => {
            let [gp, {
              cosmetics: Zp
            }] = pp;
            const Tp = function(pp, op) {
              return Object.entries(op).every((op => {
                let [gp, Zp] = op;
                return "skin" === gp || ("eyes" === gp ? (null === (Tp = Mp("eyes", pp.eyes)) || void 0 === Tp ? void 0 : Tp[0]) === (null === (zp = Mp("eyes", Zp)) || void 0 === zp ? void 0 : zp[0]) : pp[gp] === Zp);
                var Tp, zp
              }))
            }(Up, Zp);
            return (0, Fp.jsx)("button", {
              type: "button",
              className: zp()("OnboardingPreset", {
                OnboardingPresetSelected: Tp
              }),
              "aria-label": Dp("homePage:onboardingPreset", {
                number: op + 1
              }),
              "aria-pressed": Tp,
              onClick: () => {
                (0, jp.k)(`preset.${gp}`);
                const {
                  eyes: pp,
                  skin: op
                } = lp.current;
                mp({
                  ...Zp,
                  ...void 0 !== pp && {
                    eyes: np("eyes", Mp("eyes", Zp.eyes)[0], pp)
                  },
                  ...void 0 !== op && {
                    skin: np("skin", "0", op)
                  }
                })
              },
              children: (0, Fp.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${gp}_preview.png)`
                }
              })
            }, gp)
          }))
        }), Tp && (0, Fp.jsx)(yp, {
          open: op,
          onToggle: gp
        }), op && (0, Fp.jsxs)("div", {
          ref: Rp,
          id: Ap,
          className: "OnboardingMore",
          children: [(0, Fp.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Fp.jsx)(Vp.d, {
              cosmetics: Up
            })
          }), (0, Fp.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Fp.jsx)(Xp, {
              label: Dp("homePage:onboardingEyeColour"),
              colours: Lp,
              picked: null === cp || void 0 === cp ? void 0 : cp[1],
              onPick: pp => {
                var op;
                (0, jp.k)("eyes"), lp.current.eyes = pp, mp({
                  eyes: np("eyes", null !== (op = null === cp || void 0 === cp ? void 0 : cp[0]) && void 0 !== op ? op : "0", pp)
                })
              }
            }), (0, Fp.jsx)(Xp, {
              label: Dp("homePage:onboardingSkinColour"),
              colours: kp,
              picked: null === Gp || void 0 === Gp ? void 0 : Gp[1],
              onPick: pp => {
                (0, jp.k)("skin"), lp.current.skin = pp, mp({
                  skin: np("skin", "0", pp)
                })
              }
            })]
          })]
        })]
      })
    }
    var Wp = gp(988),
      cp = gp(106),
      Gp = gp(2879);

    function wp(pp) {
      let {
        disabled: op,
        loading: gp,
        onPress: Zp,
        withIcon: Tp
      } = pp;
      const {
        t: zp
      } = (0, Op.D)();
      return (0, Fp.jsxs)(Ip.d, {
        className: "OnboardingSignInButton",
        disabled: op,
        loading: gp,
        onClick: Zp,
        children: [Tp && (0, Fp.jsx)(Rp.e, {
          name: "user"
        }), zp("appPrompts:signInAction")]
      })
    }

    function Pp(pp) {
      const {
        t: op
      } = (0, Op.D)();
      return (0, Fp.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, Fp.jsx)(Rp.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Fp.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, Fp.jsx)("span", {
            children: op("appPrompts:signInTitle")
          }), (0, Fp.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: op("appPrompts:optional")
          })]
        }), (0, Fp.jsx)(wp, {
          ...pp,
          withIcon: !1
        })]
      })
    }
    var Hp = gp(1597),
      Yp = gp(18),
      xp = gp(37906),
      Qp = gp(1962),
      Ep = gp(2279);

    function hp(pp) {
      const {
        t: op
      } = (0, Op.D)(), {
        userContext: gp,
        isUserContextUpdating: Tp
      } = (0, Sp.d)(), zp = Tp ? null : gp.getPlayerName(), Dp = (0, Zp.useRef)(null), [ap, Bp] = (0, Zp.useState)((() => null === zp ? (0, Hp.h)() : null)), [lp, bp] = (0, Zp.useState)(null), [qp, Cp] = (0, Zp.useState)(!1), [ip, Up] = (0, Zp.useState)(!1), rp = (0, Zp.useRef)("Ol"), dp = (0, vp.d)(), Vp = (0, Zp.useRef)(null !== ap), Ap = (0, Zp.useRef)(!1), yp = (0, Zp.useRef)(null), sp = null !== ap && void 0 !== ap ? ap : zp, Jp = (0, Zp.useRef)(null), Lp = pp => {
        Dp.current && (Dp.current.value = pp), Bp(pp)
      }, kp = (0, Zp.useRef)(!1);
      (0, Zp.useEffect)((() => {
        var pp, op;
        !ip && kp.current && (kp.current = !1, null === (pp = Dp.current) || void 0 === pp || pp.focus(), null === (op = Dp.current) || void 0 === op || op.select())
      }), [ip]);
      const Mp = (0, Zp.useRef)(null);
      (0, Zp.useEffect)((() => {
        var pp;
        null !== lp && (null === (pp = Mp.current) || void 0 === pp || pp.scrollIntoView({
          block: "nearest"
        }))
      }), [lp]);
      const np = (pp, op) => {
        const gp = document.activeElement === Dp.current || kp.current;
        Up(!0), bp(null), pp.then((pp => {
          dp.current && (Up(!1), kp.current = gp, op(pp))
        }))
      };
      (0, Zp.useEffect)((() => {
        var pp, op;
        Yp.b.get("isTouchScreen") || (null === (pp = Dp.current) || void 0 === pp || pp.focus(), null === (op = Dp.current) || void 0 === op || op.select())
      }), []);
      const Xp = () => {
          (0, jp.m)(rp.current), pp()
        },
        mp = (pp, op) => {
          var gp, Zp;
          if (yp.current === pp) return rp.current = null !== (gp = null === (Zp = Jp.current) || void 0 === Zp ? void 0 : Zp.outcome) && void 0 !== gp ? gp : "Ol", void Xp();
          yp.current = pp, bp(op)
        },
        Wp = pp => "refused" === pp.outcome ? pp.message : op((0, xp.g)(pp.failure)),
        cp = pp => !(pp.length >= Hp.k) && (bp({
          kind: "error",
          message: op("homePage:changeNameMinLengthError", {
            length: Hp.k
          })
        }), !0),
        Gp = pp => {
          var Zp, Tp, Op;
          pp.toLowerCase() !== (null === (Zp = null !== (Tp = null === (Op = Jp.current) || void 0 === Op ? void 0 : Op.name) && void 0 !== Tp ? Tp : zp) || void 0 === Zp ? void 0 : Zp.toLowerCase()) ? cp(pp) || np((0, xp.d)(gp, pp), (gp => {
            "taken" !== gp.outcome ? "refused" !== gp.outcome && "failed" !== gp.outcome ? gp.name !== pp ? (rp.current = "suffixed", Jp.current = {
              name: gp.name,
              outcome: rp.current
            }, Lp(gp.name), bp({
              kind: "suffixed",
              taken: pp,
              name: gp.name
            })) : Xp() : mp(pp, {
              kind: "error",
              message: Wp(gp)
            }) : mp(pp, {
              kind: "error",
              message: op("homePage:onboardingNameAllTaken")
            })
          })) : Xp()
        };
      (0, Zp.useEffect)((() => {
        if (!ip || null !== zp || !Ap.current) return;
        const pp = setTimeout((() => {
          Ap.current = !1, Up(!1), mp(sp, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(pp)
        }
      }), [ip, zp]), (0, Zp.useEffect)((() => {
        if (null === zp) return;
        const pp = Vp.current && "Ol" === rp.current && gp.isLoggedIn();
        Vp.current = !1, yp.current = null, "noAccount" === (null === lp || void 0 === lp ? void 0 : lp.kind) && bp(null), pp && Lp(zp), Ap.current && (Ap.current = !1, Up(!1), Gp(pp ? zp : sp))
      }), [zp]);
      const wp = "error" === (null === lp || void 0 === lp ? void 0 : lp.kind) ? lp.message : "noAccount" === (null === lp || void 0 === lp ? void 0 : lp.kind) ? op("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Fp.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Mp,
          onFocus: pp => {
            pp.target === Dp.current && Cp(!0)
          },
          children: [(0, Fp.jsx)("div", {
            className: "OnboardingSubtitle",
            children: op("general:name")
          }), null === sp && (0, Fp.jsx)(Qp.d, {}), null !== sp && (0, Fp.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Fp.jsx)(Ep.b, {
              className: "OnboardingNameInput",
              ariaLabel: op("general:name"),
              maxLength: Hp.i,
              defaultValue: sp,
              domRef: Dp,
              forcedText: ip ? sp : null,
              onEnter: () => {
                var pp;
                null === (pp = Dp.current) || void 0 === pp || pp.blur()
              },
              onValueChange: pp => {
                const gp = (0, Hp.m)(pp);
                gp !== pp && Dp.current && (Dp.current.value = gp), bp(gp !== pp ? {
                  kind: "error",
                  message: op("homePage:nameCharacters")
                } : null), gp !== sp && (rp.current = "changed"), Bp(gp)
              }
            }), (0, Fp.jsx)(Ip.d, {
              className: "OnboardingRandomName",
              ariaLabel: op("homePage:onboardingRandomName"),
              disabled: ip,
              onClick: () => {
                (() => {
                  if (bp(null), null === zp || gp.isLoggedIn()) return Lp((0, Hp.h)()), void(rp.current = "rolled");
                  np((0, xp.k)(gp), (pp => {
                    var op, Zp;
                    if ("refused" === pp.outcome || "failed" === pp.outcome) return Lp(gp.getPlayerName()), rp.current = null !== (op = null === (Zp = Jp.current) || void 0 === Zp ? void 0 : Zp.outcome) && void 0 !== op ? op : "Ol", void bp({
                      kind: "error",
                      message: Wp(pp)
                    });
                    rp.current = "rolled", Jp.current = {
                      name: pp.name,
                      outcome: "rolled"
                    }, Lp(pp.name)
                  }))
                })()
              },
              children: (0, Fp.jsx)(Rp.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === lp || void 0 === lp ? void 0 : lp.kind) && (0, Fp.jsx)("div", {
            className: "OnboardingNameNote",
            children: op("homePage:onboardingNameSuffixed", {
              taken: lp.taken,
              name: lp.name
            })
          }), null !== wp && (0, Fp.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: wp
          })]
        }),
        submit: () => {
          if (!ip && null !== sp) {
            if (null === zp) {
              if (cp(sp)) return;
              return kp.current = document.activeElement === Dp.current, Ap.current = !0, Up(!0), void bp(null)
            }
            Gp(sp)
          }
        },
        busy: ip,
        ready: null !== sp,
        hadFocus: qp
      }
    }

    function tp(pp) {
      return pp < 500
    }

    function ep(pp) {
      return pp < 320
    }

    function fp() {
      const pp = {
          finished: !1,
          signIn: !1
        },
        op = {
          press: null
        };
      return ap.NotificationProvider.showCustomPopup({
        body: gp => (0, Fp.jsx)(Kp, {
          onFinish: op => {
            pp.finished || ((0, jp.h)(), op && (0, jp.s)(), pp.finished = !0, pp.signIn = op, gp())
          },
          doneRef: op
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var pp;
          null === (pp = op.press) || void 0 === pp || pp.call(op)
        },
        onClose: () => {
          pp.finished || (0, jp.e)(), pp.signIn && (0, Bp.f)()
        }
      })
    }

    function Kp(pp) {
      let {
        onFinish: op,
        doneRef: gp
      } = pp;
      const {
        t: Tp
      } = (0, Op.D)(), [ap, Bp] = (0, Zp.useState)(!1), qp = (0, Zp.useRef)(!1), Cp = hp((() => {
        op(qp.current)
      })), ip = pp => {
        qp.current = pp, Bp(pp), Cp.submit()
      };
      (0, Zp.useEffect)((() => {
        !Cp.busy && ap && Bp(!1)
      }), [Cp.busy, ap]);
      const Up = Cp.busy ? ap ? "signIn" : "done" : null,
        rp = pp => ({
          loading: Up === pp,
          disabled: !Cp.ready || null !== Up && Up !== pp
        }),
        dp = Cp.ready && !Cp.busy ? () => {
          ip(!1)
        } : null,
        Vp = function() {
          const pp = "one_screen_signin" === Wp.c.onboarding_popup_v1 && (0, cp.isMobileApp)(),
            [op, gp] = (0, Zp.useState)(!1),
            Tp = (0, vp.d)();
          (0, Zp.useEffect)((() => {
            pp && (0, Gp.g)().then((pp => {
              Tp.current && gp(pp)
            }))
          }), [pp, Tp]);
          const {
            userContext: zp,
            isUserContextUpdating: Op
          } = (0, Sp.d)(), [Dp, ap] = (0, Zp.useState)(!Op);
          (0, Zp.useEffect)((() => {
            Op || ap(!0)
          }), [Op]);
          const Bp = pp && op && Dp && !zp.isLoggedIn(),
            Ip = (0, Zp.useRef)(!1);
          return (0, Zp.useEffect)((() => {
            Bp && !Ip.current && (Ip.current = !0, (0, jp.r)())
          }), [Bp]), Bp
        }(),
        Rp = () => {
          ip(!0)
        };
      (0, Zp.useEffect)((() => (gp.press = dp, () => {
        gp.press = null
      })));
      const [Ap, sp] = (0, Zp.useState)(!1), Jp = function(pp) {
        const [op, gp] = (0, Zp.useState)(!1);
        return (0, Zp.useLayoutEffect)((() => {
          if (pp) return (0, Dp.b)((pp => {
            let {
              height: op
            } = pp;
            gp(ep(op))
          }))
        }), [pp]), pp && op
      }(Cp.hadFocus), Lp = (0, Zp.useRef)(null);
      (0, Zp.useLayoutEffect)((() => {
        Jp && Lp.current && (Lp.current.scrollTop = 0)
      }), [Jp]);
      const kp = (0, bp.p)(((pp, op) => tp(op))) || Jp,
        Mp = () => {
          sp(!Ap)
        };
      return (0, Zp.useEffect)((() => {
        (0, jp.n)()
      }), []), (0, Fp.jsxs)("div", {
        className: zp()("Onboarding", {
          OnboardingShort: Jp
        }),
        children: [(0, Fp.jsx)(lp.b, {
          children: Tp("homePage:onboardingTitle")
        }), (0, Fp.jsxs)("div", {
          className: "OnboardingBody",
          ref: Lp,
          children: [Cp.field, (0, Fp.jsx)(mp, {
            moreOptions: Ap,
            onToggleMoreOptions: Mp,
            moreOptionsBelowPresets: !kp
          })]
        }), Vp && !kp && (0, Fp.jsx)(Pp, {
          ...rp("signIn"),
          onPress: Rp
        }), (0, Fp.jsxs)("div", {
          className: "OnboardingFooter",
          children: [kp && (0, Fp.jsx)(yp, {
            open: Ap,
            onToggle: Mp
          }), Vp && kp && (0, Fp.jsx)(wp, {
            ...rp("signIn"),
            onPress: Rp,
            withIcon: !0
          }), (0, Fp.jsx)(Ip.m, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...rp("done"),
            onClick: () => {
              ip(!1)
            },
            children: Tp("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38470: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(2611),
      Tp = gp(2011);
    const zp = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(pp, op) {
        pp !== this.userContext && this.sendHeld(), this.userContext = pp;
        for (const [Zp, Tp] of op) this.pending.set(Zp, Tp);
        if (null !== this.timer) return;
        const gp = this.lastSentAt + 1100 - Date.now();
        gp <= 0 ? this.send(pp) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), gp), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(pp) {
        const op = Array.from(this.pending, (pp => {
          let [op, gp] = pp;
          return {
            bZ: op,
            jZ: gp
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Tp.d.updateCosmetics(pp, op).catch((pp => {
          console.error("Failed to update cosmetics", pp)
        }))
      }
    };

    function Op(pp, op) {
      for (const [gp, Zp] of op) pp.setPlayerCosmetics(gp, Zp);
      if (null === Zp.gameBridge.latest("connectedGame").websocketUrl) zp.save(pp, op);
      else
        for (const [gp, Tp] of op) Zp.gameBridge.send("updateMyCosmetic", {
          bZ: gp,
          jZ: Tp
        })
    }
  },
  37906: (pp, op, gp) => {
    gp.d(op, {
      d: () => rp,
      g: () => Bp,
      h: () => Cp,
      k: () => qp
    });
    var Zp = gp(762),
      Tp = gp(1597),
      zp = gp(1531),
      Op = gp(1446),
      Dp = gp(2339);
    const ap = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Bp(pp) {
      return ap[pp]
    }

    function Ip(pp) {
      return (0, Dp.d)(pp) ? "outdated" : pp instanceof Zp.b ? 429 === pp.httpCode ? "busy" : "server" : "offline"
    }

    function lp(pp, op, gp) {
      return (0, Op.postJsonWithMetricsCookiesAndJsonResponse)(`${zp.clientSideServerUrls.indexUrl}${op}`, gp, {
        retries: 3
      }, pp.getMetricsCookies()).catch((pp => (console.error("Bad response from the server when trying to change name:", op, pp), {
        outcome: "failed",
        failure: Ip(pp)
      })))
    }

    function bp(pp) {
      return "outcome" in pp && "failed" === pp.outcome
    }

    function jp(pp) {
      return console.error("Error when trying to get with new name from DB", pp), {
        outcome: "refused",
        message: pp
      }
    }
    async function qp(pp) {
      const op = await lp(pp, "/index/name/random", {});
      return bp(op) ? op : "err" in op ? jp(op.err) : (pp.setPlayerName(op.name), {
        outcome: "changed",
        name: op.name
      })
    }
    async function Cp(pp, op) {
      const gp = await lp(pp, "/index/name/update", {
        name: op
      });
      return bp(gp) ? gp : "err" in gp ? jp(gp.err) : gp.nameExists ? {
        outcome: "taken"
      } : (pp.setPlayerName(op), {
        outcome: "changed",
        name: op
      })
    }

    function ip(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Zp = 1 === op ? 1 : 10 ** (op - 1),
        zp = String(Zp + Math.floor(gp() * (10 ** op - Zp)));
      return `${pp.slice(0,Tp.i-op)}${zp}`
    }
    const Up = [1, 2, 3, 4];
    async function rp(pp, op) {
      const gp = await Cp(pp, op);
      if ("taken" !== gp.outcome) return gp;
      for (const Zp of Up) {
        const gp = ip(op, Zp),
          Tp = await Cp(pp, gp);
        if ("taken" !== Tp.outcome) return Tp
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);