export const id = 250;
export const ids = [250];
export const modules = {
  40069: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      isMoreOptionsInFooter: () => Tr,
      isOnboardingShort: () => Yr,
      showOnboardingPopup: () => sr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(1329),
      dr = or(1415),
      Rr = or(1604),
      gr = or(2585),
      Xr = or(1733),
      nr = or(1090),
      Sr = or(6046),
      Er = or(1856),
      Br = or(423),
      Nr = or(1854),
      Ur = or(2950),
      zr = or(1270),
      Dr = or(37520),
      pr = or(3880),
      Kr = or(2635),
      Lr = or(1267),
      lr = or(1644),
      Qr = or(1425);
    const Fr = "OnboardingMorePanel";

    function ar(rr) {
      let {
        open: Wr,
        onToggle: or
      } = rr;
      const {
        t: mr
      } = (0, Zr.v)();
      return (0, Qr.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Wr,
        "aria-controls": Wr ? Fr : void 0,
        onClick: () => {
          Wr || (0, Sr.n)("more"), or()
        },
        children: [mr("homePage:onboardingMoreOptions"), (0, Qr.jsx)(lr.e, {
          name: Wr ? "caret-up" : "caret-down"
        })]
      })
    }
    const Cr = Object.entries(Er.b).filter((rr => {
      let [, Wr] = rr;
      return "default" === Wr.cosmeticPack
    }));

    function Ar(rr) {
      return Nr.d.default.colourGroups[rr].colours.map(((rr, Wr) => {
        let {
          rbg: or,
          order: mr
        } = rr;
        return {
          rbg: or,
          order: mr,
          index: Wr
        }
      })).sort(((rr, Wr) => rr.order - Wr.order))
    }
    const fr = Ar("eyes"),
      wr = Ar("skin");

    function Or(rr, Wr) {
      var or;
      if (void 0 === Wr || "default" !== (null === (or = (0, Ur.m)(rr, Wr)) || void 0 === or ? void 0 : or.cosmeticPack)) return null;
      const mr = (0, Ur.i)(Wr);
      return mr && [mr[0], Number(mr[1])]
    }

    function kr(rr, Wr, or) {
      return `${rr}_${Wr}_${or}`
    }

    function hr(rr) {
      let {
        label: Wr,
        colours: or,
        picked: mr,
        onPick: xr
      } = rr;
      const {
        t: dr
      } = (0, Zr.v)();
      return (0, Qr.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Qr.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Wr
        }), (0, Qr.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Wr,
          children: or.map(((rr, Wr) => {
            let {
              rbg: or,
              index: Zr
            } = rr;
            return (0, Qr.jsx)("button", {
              type: "button",
              className: Vr()("OnboardingSwatch", {
                OnboardingSwatchSelected: Zr === mr
              }),
              style: {
                backgroundColor: `rgb(${or.join(",")})`
              },
              role: "radio",
              "aria-checked": Zr === mr,
              "aria-label": dr("homePage:onboardingColour", {
                number: Wr + 1
              }),
              onClick: () => {
                xr(Zr)
              }
            }, Zr)
          }))
        })]
      })
    }

    function cr(rr) {
      let {
        moreOptions: Wr,
        onToggleMoreOptions: or,
        moreOptionsBelowPresets: xr
      } = rr;
      const {
        t: dr
      } = (0, Zr.v)(), {
        userContext: Rr,
        isUserContextUpdating: gr
      } = (0, Lr.d)(), [, Xr] = (0, mr.useReducer)((rr => rr + 1), 0), nr = (0, mr.useRef)({}), Er = (0, mr.useRef)(null), Nr = (0, mr.useRef)({}), Ur = (0, Kr.d)(), lr = {
        ...Rr.getPlayerCosmetics(),
        ...Er.current
      }, Ar = (0, mr.useRef)(null);
      (0, mr.useEffect)((() => {
        var rr;
        Wr && (null === (rr = Ar.current) || void 0 === rr || rr.scrollIntoView({
          block: "nearest"
        }))
      }), [Wr]);
      const cr = (rr, Wr) => {
          (0, Dr.d)(rr, Object.entries(Wr)), Ur.current ? Xr() : rr.publishUpdateIfCurrent()
        },
        br = function(rr) {
          let {
            isDefault: Wr = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const or = {
            ...!gr && Rr.isLoggedIn() ? Nr.current : Er.current,
            ...rr
          };
          if (!gr) return Er.current = null, Nr.current = {}, void cr(Rr, or);
          Er.current = or, Wr || (Nr.current = {
            ...Nr.current,
            ...rr
          }), Xr(), zr.userContextManager.getCurrentUserContext().then((rr => {
            if (Er.current !== or) return;
            Er.current = null;
            const Wr = Nr.current;
            Nr.current = {};
            const mr = rr.isLoggedIn() ? Wr : or;
            0 !== Object.keys(mr).length ? cr(rr, mr) : Ur.current && Xr()
          })).catch((rr => {
            console.warn("Couldn't put on the onboarding look held for the account", rr), Er.current === or && (Er.current = null, Nr.current = {}, Ur.current && Xr())
          }))
        },
        Gr = (0, mr.useRef)(!1);
      (0, mr.useEffect)((() => {
        Gr.current || (Gr.current = !0, !gr && Rr.isLoggedIn() || br((0, Br.mc)(Cr)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, mr.useEffect)((() => () => {
        Rr.publishUpdateIfCurrent()
      }), [Rr]);
      const tr = Or("eyes", lr.eyes),
        er = Or("skin", lr.skin);
      return (0, Qr.jsxs)(Qr.Fragment, {
        children: [(0, Qr.jsx)("div", {
          className: "OnboardingPresets",
          children: Cr.map(((rr, Wr) => {
            let [or, {
              cosmetics: mr
            }] = rr;
            const xr = function(rr, Wr) {
              return Object.entries(Wr).every((Wr => {
                let [or, mr] = Wr;
                return "skin" === or || ("eyes" === or ? (null === (xr = Or("eyes", rr.eyes)) || void 0 === xr ? void 0 : xr[0]) === (null === (Vr = Or("eyes", mr)) || void 0 === Vr ? void 0 : Vr[0]) : rr[or] === mr);
                var xr, Vr
              }))
            }(lr, mr);
            return (0, Qr.jsx)("button", {
              type: "button",
              className: Vr()("OnboardingPreset", {
                OnboardingPresetSelected: xr
              }),
              "aria-label": dr("homePage:onboardingPreset", {
                number: Wr + 1
              }),
              "aria-pressed": xr,
              onClick: () => {
                (0, Sr.n)(`preset.${or}`);
                const {
                  eyes: rr,
                  skin: Wr
                } = nr.current;
                br({
                  ...mr,
                  ...void 0 !== rr && {
                    eyes: kr("eyes", Or("eyes", mr.eyes)[0], rr)
                  },
                  ...void 0 !== Wr && {
                    skin: kr("skin", "0", Wr)
                  }
                })
              },
              children: (0, Qr.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${or}_preview.png)`
                }
              })
            }, or)
          }))
        }), xr && (0, Qr.jsx)(ar, {
          open: Wr,
          onToggle: or
        }), Wr && (0, Qr.jsxs)("div", {
          ref: Ar,
          id: Fr,
          className: "OnboardingMore",
          children: [(0, Qr.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Qr.jsx)(pr.e, {
              cosmetics: lr
            })
          }), (0, Qr.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Qr.jsx)(hr, {
              label: dr("homePage:onboardingEyeColour"),
              colours: fr,
              picked: null === tr || void 0 === tr ? void 0 : tr[1],
              onPick: rr => {
                var Wr;
                (0, Sr.n)("eyes"), nr.current.eyes = rr, br({
                  eyes: kr("eyes", null !== (Wr = null === tr || void 0 === tr ? void 0 : tr[0]) && void 0 !== Wr ? Wr : "0", rr)
                })
              }
            }), (0, Qr.jsx)(hr, {
              label: dr("homePage:onboardingSkinColour"),
              colours: wr,
              picked: null === er || void 0 === er ? void 0 : er[1],
              onPick: rr => {
                (0, Sr.n)("skin"), nr.current.skin = rr, br({
                  skin: kr("skin", "0", rr)
                })
              }
            })]
          })]
        })]
      })
    }
    var br = or(906),
      Gr = or(103),
      tr = or(2568);

    function er(rr) {
      let {
        disabled: Wr,
        loading: or,
        onPress: mr,
        withIcon: xr
      } = rr;
      const {
        t: Vr
      } = (0, Zr.v)();
      return (0, Qr.jsxs)(Xr.e, {
        className: "OnboardingSignInButton",
        disabled: Wr,
        loading: or,
        onClick: mr,
        children: [xr && (0, Qr.jsx)(lr.e, {
          name: "user"
        }), Vr("appPrompts:signInAction")]
      })
    }

    function Ir(rr) {
      const {
        t: Wr
      } = (0, Zr.v)();
      return (0, Qr.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, Qr.jsx)(lr.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Qr.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, Qr.jsx)("span", {
            children: Wr("appPrompts:signInTitle")
          }), (0, Qr.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: Wr("appPrompts:optional")
          })]
        }), (0, Qr.jsx)(er, {
          ...rr,
          withIcon: !1
        })]
      })
    }
    var vr = or(1398),
      Mr = or(20),
      Jr = or(37225),
      qr = or(1743),
      Hr = or(2016);

    function ur(rr) {
      const {
        t: Wr
      } = (0, Zr.v)(), {
        userContext: or,
        isUserContextUpdating: xr
      } = (0, Lr.d)(), Vr = xr ? null : or.getPlayerName(), dr = (0, mr.useRef)(null), [Rr, gr] = (0, mr.useState)((() => null === Vr ? (0, vr.h)() : null)), [nr, Er] = (0, mr.useState)(null), [Br, Nr] = (0, mr.useState)(!1), [Ur, zr] = (0, mr.useState)(!1), Dr = (0, mr.useRef)("pn"), pr = (0, Kr.d)(), Fr = (0, mr.useRef)(null !== Rr), ar = (0, mr.useRef)(!1), Cr = (0, mr.useRef)(null), Ar = null !== Rr && void 0 !== Rr ? Rr : Vr, fr = (0, mr.useRef)(null), wr = rr => {
        dr.current && (dr.current.value = rr), gr(rr)
      }, Or = (0, mr.useRef)(!1);
      (0, mr.useEffect)((() => {
        var rr, Wr;
        !Ur && Or.current && (Or.current = !1, null === (rr = dr.current) || void 0 === rr || rr.focus(), null === (Wr = dr.current) || void 0 === Wr || Wr.select())
      }), [Ur]);
      const kr = (0, mr.useRef)(null);
      (0, mr.useEffect)((() => {
        var rr;
        null !== nr && (null === (rr = kr.current) || void 0 === rr || rr.scrollIntoView({
          block: "nearest"
        }))
      }), [nr]);
      const hr = (rr, Wr) => {
        const or = document.activeElement === dr.current || Or.current;
        zr(!0), Er(null), rr.then((rr => {
          pr.current && (zr(!1), Or.current = or, Wr(rr))
        }))
      };
      (0, mr.useEffect)((() => {
        var rr, Wr;
        Mr.d.get("isTouchScreen") || (null === (rr = dr.current) || void 0 === rr || rr.focus(), null === (Wr = dr.current) || void 0 === Wr || Wr.select())
      }), []);
      const cr = () => {
          (0, Sr.p)(Dr.current), rr()
        },
        br = (rr, Wr) => {
          var or, mr;
          if (Cr.current === rr) return Dr.current = null !== (or = null === (mr = fr.current) || void 0 === mr ? void 0 : mr.outcome) && void 0 !== or ? or : "pn", void cr();
          Cr.current = rr, Er(Wr)
        },
        Gr = rr => "refused" === rr.outcome ? rr.message : Wr((0, Jr.g)(rr.failure)),
        tr = rr => !(rr.length >= vr.n) && (Er({
          kind: "error",
          message: Wr("homePage:changeNameMinLengthError", {
            length: vr.n
          })
        }), !0),
        er = rr => {
          var mr, xr, Zr;
          rr.toLowerCase() !== (null === (mr = null !== (xr = null === (Zr = fr.current) || void 0 === Zr ? void 0 : Zr.name) && void 0 !== xr ? xr : Vr) || void 0 === mr ? void 0 : mr.toLowerCase()) ? tr(rr) || hr((0, Jr.c)(or, rr), (or => {
            "taken" !== or.outcome ? "refused" !== or.outcome && "failed" !== or.outcome ? or.name !== rr ? (Dr.current = "suffixed", fr.current = {
              name: or.name,
              outcome: Dr.current
            }, wr(or.name), Er({
              kind: "suffixed",
              taken: rr,
              name: or.name
            })) : cr() : br(rr, {
              kind: "error",
              message: Gr(or)
            }) : br(rr, {
              kind: "error",
              message: Wr("homePage:onboardingNameAllTaken")
            })
          })) : cr()
        };
      (0, mr.useEffect)((() => {
        if (!Ur || null !== Vr || !ar.current) return;
        const rr = setTimeout((() => {
          ar.current = !1, zr(!1), br(Ar, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(rr)
        }
      }), [Ur, Vr]), (0, mr.useEffect)((() => {
        if (null === Vr) return;
        const rr = Fr.current && "pn" === Dr.current && or.isLoggedIn();
        Fr.current = !1, Cr.current = null, "noAccount" === (null === nr || void 0 === nr ? void 0 : nr.kind) && Er(null), rr && wr(Vr), ar.current && (ar.current = !1, zr(!1), er(rr ? Vr : Ar))
      }), [Vr]);
      const Ir = "error" === (null === nr || void 0 === nr ? void 0 : nr.kind) ? nr.message : "noAccount" === (null === nr || void 0 === nr ? void 0 : nr.kind) ? Wr("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Qr.jsxs)("div", {
          className: "OnboardingNameField",
          ref: kr,
          onFocus: rr => {
            rr.target === dr.current && Nr(!0)
          },
          children: [(0, Qr.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Wr("general:name")
          }), null === Ar && (0, Qr.jsx)(qr.d, {}), null !== Ar && (0, Qr.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Qr.jsx)(Hr.e, {
              className: "OnboardingNameInput",
              ariaLabel: Wr("general:name"),
              maxLength: vr.l,
              defaultValue: Ar,
              domRef: dr,
              forcedText: Ur ? Ar : null,
              onEnter: () => {
                var rr;
                null === (rr = dr.current) || void 0 === rr || rr.blur()
              },
              onValueChange: rr => {
                const or = (0, vr.r)(rr);
                or !== rr && dr.current && (dr.current.value = or), Er(or !== rr ? {
                  kind: "error",
                  message: Wr("homePage:nameCharacters")
                } : null), or !== Ar && (Dr.current = "changed"), gr(or)
              }
            }), (0, Qr.jsx)(Xr.e, {
              className: "OnboardingRandomName",
              ariaLabel: Wr("homePage:onboardingRandomName"),
              disabled: Ur,
              onClick: () => {
                (() => {
                  if (Er(null), null === Vr || or.isLoggedIn()) return wr((0, vr.h)()), void(Dr.current = "rolled");
                  hr((0, Jr.l)(or), (rr => {
                    var Wr, mr;
                    if ("refused" === rr.outcome || "failed" === rr.outcome) return wr(or.getPlayerName()), Dr.current = null !== (Wr = null === (mr = fr.current) || void 0 === mr ? void 0 : mr.outcome) && void 0 !== Wr ? Wr : "pn", void Er({
                      kind: "error",
                      message: Gr(rr)
                    });
                    Dr.current = "rolled", fr.current = {
                      name: rr.name,
                      outcome: "rolled"
                    }, wr(rr.name)
                  }))
                })()
              },
              children: (0, Qr.jsx)(lr.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === nr || void 0 === nr ? void 0 : nr.kind) && (0, Qr.jsx)("div", {
            className: "OnboardingNameNote",
            children: Wr("homePage:onboardingNameSuffixed", {
              taken: nr.taken,
              name: nr.name
            })
          }), null !== Ir && (0, Qr.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Ir
          })]
        }),
        submit: () => {
          if (!Ur && null !== Ar) {
            if (null === Vr) {
              if (tr(Ar)) return;
              return Or.current = document.activeElement === dr.current, ar.current = !0, zr(!0), void Er(null)
            }
            er(Ar)
          }
        },
        busy: Ur,
        ready: null !== Ar,
        hadFocus: Br
      }
    }

    function Tr(rr) {
      return rr < 500
    }

    function Yr(rr) {
      return rr < 320
    }

    function sr() {
      const rr = {
          finished: !1,
          signIn: !1
        },
        Wr = {
          press: null
        };
      return Rr.NotificationProvider.showCustomPopup({
        body: or => (0, Qr.jsx)(yr, {
          onFinish: Wr => {
            rr.finished || ((0, Sr.j)(), Wr && (0, Sr.w)(), rr.finished = !0, rr.signIn = Wr, or())
          },
          doneRef: Wr
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var rr;
          null === (rr = Wr.press) || void 0 === rr || rr.call(Wr)
        },
        onClose: () => {
          rr.finished || (0, Sr.f)(), rr.signIn && (0, gr.h)()
        }
      })
    }

    function yr(rr) {
      let {
        onFinish: Wr,
        doneRef: or
      } = rr;
      const {
        t: xr
      } = (0, Zr.v)(), [Rr, gr] = (0, mr.useState)(!1), Er = (0, mr.useRef)(!1), Br = ur((() => {
        Wr(Er.current)
      })), Nr = rr => {
        Er.current = rr, gr(rr), Br.submit()
      };
      (0, mr.useEffect)((() => {
        !Br.busy && Rr && gr(!1)
      }), [Br.busy, Rr]);
      const Ur = Br.busy ? Rr ? "signIn" : "done" : null,
        zr = rr => ({
          loading: Ur === rr,
          disabled: !Br.ready || null !== Ur && Ur !== rr
        }),
        Dr = Br.ready && !Br.busy ? () => {
          Nr(!1)
        } : null,
        pr = function() {
          const rr = "one_screen_signin" === br.b.onboarding_popup_v1 && (0, Gr.isMobileApp)(),
            [Wr, or] = (0, mr.useState)(!1),
            xr = (0, Kr.d)();
          (0, mr.useEffect)((() => {
            rr && (0, tr.g)().then((rr => {
              xr.current && or(rr)
            }))
          }), [rr, xr]);
          const {
            userContext: Vr,
            isUserContextUpdating: Zr
          } = (0, Lr.d)(), [dr, Rr] = (0, mr.useState)(!Zr);
          (0, mr.useEffect)((() => {
            Zr || Rr(!0)
          }), [Zr]);
          const gr = rr && Wr && dr && !Vr.isLoggedIn(),
            Xr = (0, mr.useRef)(!1);
          return (0, mr.useEffect)((() => {
            gr && !Xr.current && (Xr.current = !0, (0, Sr.v)())
          }), [gr]), gr
        }(),
        lr = () => {
          Nr(!0)
        };
      (0, mr.useEffect)((() => (or.press = Dr, () => {
        or.press = null
      })));
      const [Fr, Cr] = (0, mr.useState)(!1), Ar = function(rr) {
        const [Wr, or] = (0, mr.useState)(!1);
        return (0, mr.useLayoutEffect)((() => {
          if (rr) return (0, dr.d)((rr => {
            let {
              height: Wr
            } = rr;
            or(Yr(Wr))
          }))
        }), [rr]), rr && Wr
      }(Br.hadFocus), fr = (0, mr.useRef)(null);
      (0, mr.useLayoutEffect)((() => {
        Ar && fr.current && (fr.current.scrollTop = 0)
      }), [Ar]);
      const wr = (0, nr.i)(((rr, Wr) => Tr(Wr))) || Ar,
        Or = () => {
          Cr(!Fr)
        };
      return (0, mr.useEffect)((() => {
        (0, Sr.s)()
      }), []), (0, Qr.jsxs)("div", {
        className: Vr()("Onboarding", {
          OnboardingShort: Ar
        }),
        children: [(0, Qr.jsx)("div", {
          className: "OnboardingTitle",
          children: xr("homePage:onboardingTitle")
        }), (0, Qr.jsxs)("div", {
          className: "OnboardingBody",
          ref: fr,
          children: [Br.field, (0, Qr.jsx)(cr, {
            moreOptions: Fr,
            onToggleMoreOptions: Or,
            moreOptionsBelowPresets: !wr
          })]
        }), pr && !wr && (0, Qr.jsx)(Ir, {
          ...zr("signIn"),
          onPress: lr
        }), (0, Qr.jsxs)("div", {
          className: "OnboardingFooter",
          children: [wr && (0, Qr.jsx)(ar, {
            open: Fr,
            onToggle: Or
          }), pr && wr && (0, Qr.jsx)(er, {
            ...zr("signIn"),
            onPress: lr,
            withIcon: !0
          }), (0, Qr.jsx)(Xr.n, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...zr("done"),
            onClick: () => {
              Nr(!1)
            },
            children: xr("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37520: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr
    });
    var mr = or(2321),
      xr = or(1793);
    const Vr = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(rr, Wr) {
        rr !== this.userContext && this.sendHeld(), this.userContext = rr;
        for (const [mr, xr] of Wr) this.pending.set(mr, xr);
        if (null !== this.timer) return;
        const or = this.lastSentAt + 1100 - Date.now();
        or <= 0 ? this.send(rr) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), or), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(rr) {
        const Wr = Array.from(this.pending, (rr => {
          let [Wr, or] = rr;
          return {
            OV: Wr,
            kV: or
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), xr.e.updateCosmetics(rr, Wr).catch((rr => {
          console.error("Failed to update cosmetics", rr)
        }))
      }
    };

    function Zr(rr, Wr) {
      for (const [or, mr] of Wr) rr.setPlayerCosmetics(or, mr);
      if (null === mr.gameBridge.latest("connectedGame").websocketUrl) Vr.save(rr, Wr);
      else
        for (const [or, xr] of Wr) mr.gameBridge.send("updateMyCosmetic", {
          OV: or,
          kV: xr
        })
    }
  },
  37225: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Dr,
      g: () => gr,
      h: () => Nr,
      l: () => Br
    });
    var mr = or(684),
      xr = or(1398),
      Vr = or(1343),
      Zr = or(1270),
      dr = or(2078);
    const Rr = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function gr(rr) {
      return Rr[rr]
    }

    function Xr(rr) {
      return (0, dr.e)(rr) ? "outdated" : rr instanceof mr.e ? 429 === rr.httpCode ? "busy" : "server" : "offline"
    }

    function nr(rr, Wr, or) {
      return (0, Zr.postJsonWithMetricsCookiesAndJsonResponse)(`${Vr.clientSideServerUrls.indexUrl}${Wr}`, or, {
        retries: 3
      }, rr.getMetricsCookies()).catch((rr => (console.error("Bad response from the server when trying to change name:", Wr, rr), {
        outcome: "failed",
        failure: Xr(rr)
      })))
    }

    function Sr(rr) {
      return "outcome" in rr && "failed" === rr.outcome
    }

    function Er(rr) {
      return console.error("Error when trying to get with new name from DB", rr), {
        outcome: "refused",
        message: rr
      }
    }
    async function Br(rr) {
      const Wr = await nr(rr, "/index/name/random", {});
      return Sr(Wr) ? Wr : "err" in Wr ? Er(Wr.err) : (rr.setPlayerName(Wr.name), {
        outcome: "changed",
        name: Wr.name
      })
    }
    async function Nr(rr, Wr) {
      const or = await nr(rr, "/index/name/update", {
        name: Wr
      });
      return Sr(or) ? or : "err" in or ? Er(or.err) : or.nameExists ? {
        outcome: "taken"
      } : (rr.setPlayerName(Wr), {
        outcome: "changed",
        name: Wr
      })
    }

    function Ur(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const mr = 1 === Wr ? 1 : 10 ** (Wr - 1),
        Vr = String(mr + Math.floor(or() * (10 ** Wr - mr)));
      return `${rr.slice(0,xr.l-Wr)}${Vr}`
    }
    const zr = [1, 2, 3, 4];
    async function Dr(rr, Wr) {
      const or = await Nr(rr, Wr);
      if ("taken" !== or.outcome) return or;
      for (const mr of zr) {
        const or = Ur(Wr, mr),
          xr = await Nr(rr, or);
        if ("taken" !== xr.outcome) return xr
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);