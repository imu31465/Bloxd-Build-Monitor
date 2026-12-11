export const id = 257;
export const ids = [257];
export const modules = {
  40274: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      isMoreOptionsInFooter: () => Wx,
      isOnboardingShort: () => ix,
      showOnboardingPopup: () => zx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1391),
      ox = Hx(1499),
      fx = Hx(1662),
      cx = Hx(2706),
      Tx = Hx(1772),
      px = Hx(1505),
      hx = Hx(1124),
      Px = Hx(6189),
      Zx = Hx(1891),
      jx = Hx(468),
      Yx = Hx(1884),
      Sx = Hx(3058),
      dx = Hx(1331),
      Gx = Hx(37602),
      ux = Hx(3978),
      ax = Hx(2764),
      Rx = Hx(1326),
      tx = Hx(1700),
      Ax = Hx(1482);
    const bx = "OnboardingMorePanel";

    function Qx(xx) {
      let {
        open: Ex,
        onToggle: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Bx.J)();
      return (0, Ax.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Ex,
        "aria-controls": Ex ? bx : void 0,
        onClick: () => {
          Ex || (0, Px.m)("more"), Hx()
        },
        children: [Kx("homePage:onboardingMoreOptions"), (0, Ax.jsx)(tx.c, {
          name: Ex ? "caret-up" : "caret-down"
        })]
      })
    }
    const nx = Object.entries(Zx.b).filter((xx => {
      let [, Ex] = xx;
      return "default" === Ex.cosmeticPack
    }));

    function wx(xx) {
      return Yx.c.default.colourGroups[xx].colours.map(((xx, Ex) => {
        let {
          rbg: Hx,
          order: Kx
        } = xx;
        return {
          rbg: Hx,
          order: Kx,
          index: Ex
        }
      })).sort(((xx, Ex) => xx.order - Ex.order))
    }
    const Dx = wx("eyes"),
      Fx = wx("skin");

    function Xx(xx, Ex) {
      var Hx;
      if (void 0 === Ex || "default" !== (null === (Hx = (0, Sx.m)(xx, Ex)) || void 0 === Hx ? void 0 : Hx.cosmeticPack)) return null;
      const Kx = (0, Sx.i)(Ex);
      return Kx && [Kx[0], Number(Kx[1])]
    }

    function qx(xx, Ex, Hx) {
      return `${xx}_${Ex}_${Hx}`
    }

    function gx(xx) {
      let {
        label: Ex,
        colours: Hx,
        picked: Kx,
        onPick: rx
      } = xx;
      const {
        t: ox
      } = (0, Bx.J)();
      return (0, Ax.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Ax.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Ex
        }), (0, Ax.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Ex,
          children: Hx.map(((xx, Ex) => {
            let {
              rbg: Hx,
              index: Bx
            } = xx;
            return (0, Ax.jsx)("button", {
              type: "button",
              className: vx()("OnboardingSwatch", {
                OnboardingSwatchSelected: Bx === Kx
              }),
              style: {
                backgroundColor: `rgb(${Hx.join(",")})`
              },
              role: "radio",
              "aria-checked": Bx === Kx,
              "aria-label": ox("homePage:onboardingColour", {
                number: Ex + 1
              }),
              onClick: () => {
                rx(Bx)
              }
            }, Bx)
          }))
        })]
      })
    }

    function Vx(xx) {
      let {
        moreOptions: Ex,
        onToggleMoreOptions: Hx,
        moreOptionsBelowPresets: rx
      } = xx;
      const {
        t: ox
      } = (0, Bx.J)(), {
        userContext: fx,
        isUserContextUpdating: cx
      } = (0, Rx.c)(), [, Tx] = (0, Kx.useReducer)((xx => xx + 1), 0), px = (0, Kx.useRef)({}), hx = (0, Kx.useRef)(null), Zx = (0, Kx.useRef)({}), Yx = (0, ax.b)(), Sx = {
        ...fx.getPlayerCosmetics(),
        ...hx.current
      }, tx = (0, Kx.useRef)(null);
      (0, Kx.useEffect)((() => {
        var xx;
        Ex && (null === (xx = tx.current) || void 0 === xx || xx.scrollIntoView({
          block: "nearest"
        }))
      }), [Ex]);
      const wx = (xx, Ex) => {
          (0, Gx.d)(xx, Object.entries(Ex)), Yx.current ? Tx() : xx.publishUpdateIfCurrent()
        },
        Vx = function(xx) {
          let {
            isDefault: Ex = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Hx = {
            ...!cx && fx.isLoggedIn() ? Zx.current : hx.current,
            ...xx
          };
          if (!cx) return hx.current = null, Zx.current = {}, void wx(fx, Hx);
          hx.current = Hx, Ex || (Zx.current = {
            ...Zx.current,
            ...xx
          }), Tx(), dx.userContextManager.getCurrentUserContext().then((xx => {
            if (hx.current !== Hx) return;
            hx.current = null;
            const Ex = Zx.current;
            Zx.current = {};
            const Kx = xx.isLoggedIn() ? Ex : Hx;
            0 !== Object.keys(Kx).length ? wx(xx, Kx) : Yx.current && Tx()
          })).catch((xx => {
            console.warn("Couldn't put on the onboarding look held for the account", xx), hx.current === Hx && (hx.current = null, Zx.current = {}, Yx.current && Tx())
          }))
        },
        Ix = (0, Kx.useRef)(!1);
      (0, Kx.useEffect)((() => {
        Ix.current || (Ix.current = !0, !cx && fx.isLoggedIn() || Vx((0, jx.lc)(nx)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Kx.useEffect)((() => () => {
        fx.publishUpdateIfCurrent()
      }), [fx]);
      const lx = Xx("eyes", Sx.eyes),
        yx = Xx("skin", Sx.skin);
      return (0, Ax.jsxs)(Ax.Fragment, {
        children: [(0, Ax.jsx)("div", {
          className: "OnboardingPresets",
          children: nx.map(((xx, Ex) => {
            let [Hx, {
              cosmetics: Kx
            }] = xx;
            const rx = function(xx, Ex) {
              return Object.entries(Ex).every((Ex => {
                let [Hx, Kx] = Ex;
                return "skin" === Hx || ("eyes" === Hx ? (null === (rx = Xx("eyes", xx.eyes)) || void 0 === rx ? void 0 : rx[0]) === (null === (vx = Xx("eyes", Kx)) || void 0 === vx ? void 0 : vx[0]) : xx[Hx] === Kx);
                var rx, vx
              }))
            }(Sx, Kx);
            return (0, Ax.jsx)("button", {
              type: "button",
              className: vx()("OnboardingPreset", {
                OnboardingPresetSelected: rx
              }),
              "aria-label": ox("homePage:onboardingPreset", {
                number: Ex + 1
              }),
              "aria-pressed": rx,
              onClick: () => {
                (0, Px.m)(`preset.${Hx}`);
                const {
                  eyes: xx,
                  skin: Ex
                } = px.current;
                Vx({
                  ...Kx,
                  ...void 0 !== xx && {
                    eyes: qx("eyes", Xx("eyes", Kx.eyes)[0], xx)
                  },
                  ...void 0 !== Ex && {
                    skin: qx("skin", "0", Ex)
                  }
                })
              },
              children: (0, Ax.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Hx}_preview.png)`
                }
              })
            }, Hx)
          }))
        }), rx && (0, Ax.jsx)(Qx, {
          open: Ex,
          onToggle: Hx
        }), Ex && (0, Ax.jsxs)("div", {
          ref: tx,
          id: bx,
          className: "OnboardingMore",
          children: [(0, Ax.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Ax.jsx)(ux.b, {
              cosmetics: Sx
            })
          }), (0, Ax.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Ax.jsx)(gx, {
              label: ox("homePage:onboardingEyeColour"),
              colours: Dx,
              picked: null === lx || void 0 === lx ? void 0 : lx[1],
              onPick: xx => {
                var Ex;
                (0, Px.m)("eyes"), px.current.eyes = xx, Vx({
                  eyes: qx("eyes", null !== (Ex = null === lx || void 0 === lx ? void 0 : lx[0]) && void 0 !== Ex ? Ex : "0", xx)
                })
              }
            }), (0, Ax.jsx)(gx, {
              label: ox("homePage:onboardingSkinColour"),
              colours: Fx,
              picked: null === yx || void 0 === yx ? void 0 : yx[1],
              onPick: xx => {
                (0, Px.m)("skin"), px.current.skin = xx, Vx({
                  skin: qx("skin", "0", xx)
                })
              }
            })]
          })]
        })]
      })
    }
    var Ix = Hx(917),
      lx = Hx(113),
      yx = Hx(2693);

    function Ux(xx) {
      let {
        disabled: Ex,
        loading: Hx,
        onPress: Kx,
        withIcon: rx
      } = xx;
      const {
        t: vx
      } = (0, Bx.J)();
      return (0, Ax.jsxs)(Tx.f, {
        className: "OnboardingSignInButton",
        disabled: Ex,
        loading: Hx,
        onClick: Kx,
        children: [rx && (0, Ax.jsx)(tx.c, {
          name: "user"
        }), vx("appPrompts:signInAction")]
      })
    }

    function kx(xx) {
      const {
        t: Ex
      } = (0, Bx.J)();
      return (0, Ax.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, Ax.jsx)(tx.c, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Ax.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, Ax.jsx)("span", {
            children: Ex("appPrompts:signInTitle")
          }), (0, Ax.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: Ex("appPrompts:optional")
          })]
        }), (0, Ax.jsx)(Ux, {
          ...xx,
          withIcon: !1
        })]
      })
    }
    var Mx = Hx(1460),
      Jx = Hx(25),
      ex = Hx(37337),
      mx = Hx(1781),
      Lx = Hx(2105);

    function Ox(xx) {
      const {
        t: Ex
      } = (0, Bx.J)(), {
        userContext: Hx,
        isUserContextUpdating: rx
      } = (0, Rx.c)(), vx = rx ? null : Hx.getPlayerName(), ox = (0, Kx.useRef)(null), [fx, cx] = (0, Kx.useState)((() => null === vx ? (0, Mx.f)() : null)), [px, hx] = (0, Kx.useState)(null), [Zx, jx] = (0, Kx.useState)(!1), [Yx, Sx] = (0, Kx.useState)(!1), dx = (0, Kx.useRef)("Ap"), Gx = (0, ax.b)(), ux = (0, Kx.useRef)(null !== fx), bx = (0, Kx.useRef)(!1), Qx = (0, Kx.useRef)(null), nx = null !== fx && void 0 !== fx ? fx : vx, wx = (0, Kx.useRef)(null), Dx = xx => {
        ox.current && (ox.current.value = xx), cx(xx)
      }, Fx = (0, Kx.useRef)(!1);
      (0, Kx.useEffect)((() => {
        var xx, Ex;
        !Yx && Fx.current && (Fx.current = !1, null === (xx = ox.current) || void 0 === xx || xx.focus(), null === (Ex = ox.current) || void 0 === Ex || Ex.select())
      }), [Yx]);
      const Xx = (0, Kx.useRef)(null);
      (0, Kx.useEffect)((() => {
        var xx;
        null !== px && (null === (xx = Xx.current) || void 0 === xx || xx.scrollIntoView({
          block: "nearest"
        }))
      }), [px]);
      const qx = (xx, Ex) => {
        const Hx = document.activeElement === ox.current || Fx.current;
        Sx(!0), hx(null), xx.then((xx => {
          Gx.current && (Sx(!1), Fx.current = Hx, Ex(xx))
        }))
      };
      (0, Kx.useEffect)((() => {
        var xx, Ex;
        Jx.d.get("isTouchScreen") || (null === (xx = ox.current) || void 0 === xx || xx.focus(), null === (Ex = ox.current) || void 0 === Ex || Ex.select())
      }), []);
      const gx = () => {
          (0, Px.p)(dx.current), xx()
        },
        Vx = (xx, Ex) => {
          var Hx, Kx;
          if (Qx.current === xx) return dx.current = null !== (Hx = null === (Kx = wx.current) || void 0 === Kx ? void 0 : Kx.outcome) && void 0 !== Hx ? Hx : "Ap", void gx();
          Qx.current = xx, hx(Ex)
        },
        Ix = xx => "refused" === xx.outcome ? xx.message : Ex((0, ex.i)(xx.failure)),
        lx = xx => !(xx.length >= Mx.j) && (hx({
          kind: "error",
          message: Ex("homePage:changeNameMinLengthError", {
            length: Mx.j
          })
        }), !0),
        yx = xx => {
          var Kx, rx, Bx;
          xx.toLowerCase() !== (null === (Kx = null !== (rx = null === (Bx = wx.current) || void 0 === Bx ? void 0 : Bx.name) && void 0 !== rx ? rx : vx) || void 0 === Kx ? void 0 : Kx.toLowerCase()) ? lx(xx) || qx((0, ex.e)(Hx, xx), (Hx => {
            "taken" !== Hx.outcome ? "refused" !== Hx.outcome && "failed" !== Hx.outcome ? Hx.name !== xx ? (dx.current = "suffixed", wx.current = {
              name: Hx.name,
              outcome: dx.current
            }, Dx(Hx.name), hx({
              kind: "suffixed",
              taken: xx,
              name: Hx.name
            })) : gx() : Vx(xx, {
              kind: "error",
              message: Ix(Hx)
            }) : Vx(xx, {
              kind: "error",
              message: Ex("homePage:onboardingNameAllTaken")
            })
          })) : gx()
        };
      (0, Kx.useEffect)((() => {
        if (!Yx || null !== vx || !bx.current) return;
        const xx = setTimeout((() => {
          bx.current = !1, Sx(!1), Vx(nx, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(xx)
        }
      }), [Yx, vx]), (0, Kx.useEffect)((() => {
        if (null === vx) return;
        const xx = ux.current && "Ap" === dx.current && Hx.isLoggedIn();
        ux.current = !1, Qx.current = null, "noAccount" === (null === px || void 0 === px ? void 0 : px.kind) && hx(null), xx && Dx(vx), bx.current && (bx.current = !1, Sx(!1), yx(xx ? vx : nx))
      }), [vx]);
      const Ux = "error" === (null === px || void 0 === px ? void 0 : px.kind) ? px.message : "noAccount" === (null === px || void 0 === px ? void 0 : px.kind) ? Ex("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Ax.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Xx,
          onFocus: xx => {
            xx.target === ox.current && jx(!0)
          },
          children: [(0, Ax.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Ex("general:name")
          }), null === nx && (0, Ax.jsx)(mx.d, {}), null !== nx && (0, Ax.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Ax.jsx)(Lx.b, {
              className: "OnboardingNameInput",
              ariaLabel: Ex("general:name"),
              maxLength: Mx.g,
              defaultValue: nx,
              domRef: ox,
              forcedText: Yx ? nx : null,
              onEnter: () => {
                var xx;
                null === (xx = ox.current) || void 0 === xx || xx.blur()
              },
              onValueChange: xx => {
                const Hx = (0, Mx.l)(xx);
                Hx !== xx && ox.current && (ox.current.value = Hx), hx(Hx !== xx ? {
                  kind: "error",
                  message: Ex("homePage:nameCharacters")
                } : null), Hx !== nx && (dx.current = "changed"), cx(Hx)
              }
            }), (0, Ax.jsx)(Tx.f, {
              className: "OnboardingRandomName",
              ariaLabel: Ex("homePage:onboardingRandomName"),
              disabled: Yx,
              onClick: () => {
                (() => {
                  if (hx(null), null === vx || Hx.isLoggedIn()) return Dx((0, Mx.f)()), void(dx.current = "rolled");
                  qx((0, ex.m)(Hx), (xx => {
                    var Ex, Kx;
                    if ("refused" === xx.outcome || "failed" === xx.outcome) return Dx(Hx.getPlayerName()), dx.current = null !== (Ex = null === (Kx = wx.current) || void 0 === Kx ? void 0 : Kx.outcome) && void 0 !== Ex ? Ex : "Ap", void hx({
                      kind: "error",
                      message: Ix(xx)
                    });
                    dx.current = "rolled", wx.current = {
                      name: xx.name,
                      outcome: "rolled"
                    }, Dx(xx.name)
                  }))
                })()
              },
              children: (0, Ax.jsx)(tx.c, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === px || void 0 === px ? void 0 : px.kind) && (0, Ax.jsx)("div", {
            className: "OnboardingNameNote",
            children: Ex("homePage:onboardingNameSuffixed", {
              taken: px.taken,
              name: px.name
            })
          }), null !== Ux && (0, Ax.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Ux
          })]
        }),
        submit: () => {
          if (!Yx && null !== nx) {
            if (null === vx) {
              if (lx(nx)) return;
              return Fx.current = document.activeElement === ox.current, bx.current = !0, Sx(!0), void hx(null)
            }
            yx(nx)
          }
        },
        busy: Yx,
        ready: null !== nx,
        hadFocus: Zx
      }
    }

    function Wx(xx) {
      return xx < 500
    }

    function ix(xx) {
      return xx < 320
    }

    function zx() {
      const xx = {
          finished: !1,
          signIn: !1
        },
        Ex = {
          press: null
        };
      return fx.NotificationProvider.showCustomPopup({
        body: Hx => (0, Ax.jsx)(Nx, {
          onFinish: Ex => {
            xx.finished || ((0, Px.i)(), Ex && (0, Px.x)(), xx.finished = !0, xx.signIn = Ex, Hx())
          },
          doneRef: Ex
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var xx;
          null === (xx = Ex.press) || void 0 === xx || xx.call(Ex)
        },
        onClose: () => {
          xx.finished || (0, Px.f)(), xx.signIn && (0, cx.g)()
        }
      })
    }

    function Nx(xx) {
      let {
        onFinish: Ex,
        doneRef: Hx
      } = xx;
      const {
        t: rx
      } = (0, Bx.J)(), [fx, cx] = (0, Kx.useState)(!1), Zx = (0, Kx.useRef)(!1), jx = Ox((() => {
        Ex(Zx.current)
      })), Yx = xx => {
        Zx.current = xx, cx(xx), jx.submit()
      };
      (0, Kx.useEffect)((() => {
        !jx.busy && fx && cx(!1)
      }), [jx.busy, fx]);
      const Sx = jx.busy ? fx ? "signIn" : "done" : null,
        dx = xx => ({
          loading: Sx === xx,
          disabled: !jx.ready || null !== Sx && Sx !== xx
        }),
        Gx = jx.ready && !jx.busy ? () => {
          Yx(!1)
        } : null,
        ux = function() {
          const xx = "one_screen_signin" === Ix.d.onboarding_popup_v1 && (0, lx.isMobileApp)(),
            [Ex, Hx] = (0, Kx.useState)(!1),
            rx = (0, ax.b)();
          (0, Kx.useEffect)((() => {
            xx && (0, yx.h)().then((xx => {
              rx.current && Hx(xx)
            }))
          }), [xx, rx]);
          const {
            userContext: vx,
            isUserContextUpdating: Bx
          } = (0, Rx.c)(), [ox, fx] = (0, Kx.useState)(!Bx);
          (0, Kx.useEffect)((() => {
            Bx || fx(!0)
          }), [Bx]);
          const cx = xx && Ex && ox && !vx.isLoggedIn(),
            Tx = (0, Kx.useRef)(!1);
          return (0, Kx.useEffect)((() => {
            cx && !Tx.current && (Tx.current = !0, (0, Px.v)())
          }), [cx]), cx
        }(),
        tx = () => {
          Yx(!0)
        };
      (0, Kx.useEffect)((() => (Hx.press = Gx, () => {
        Hx.press = null
      })));
      const [bx, nx] = (0, Kx.useState)(!1), wx = function(xx) {
        const [Ex, Hx] = (0, Kx.useState)(!1);
        return (0, Kx.useLayoutEffect)((() => {
          if (xx) return (0, ox.c)((xx => {
            let {
              height: Ex
            } = xx;
            Hx(ix(Ex))
          }))
        }), [xx]), xx && Ex
      }(jx.hadFocus), Dx = (0, Kx.useRef)(null);
      (0, Kx.useLayoutEffect)((() => {
        wx && Dx.current && (Dx.current.scrollTop = 0)
      }), [wx]);
      const Fx = (0, hx.o)(((xx, Ex) => Wx(Ex))) || wx,
        Xx = () => {
          nx(!bx)
        };
      return (0, Kx.useEffect)((() => {
        (0, Px.t)()
      }), []), (0, Ax.jsxs)("div", {
        className: vx()("Onboarding", {
          OnboardingShort: wx
        }),
        children: [(0, Ax.jsx)(px.e, {
          children: rx("homePage:onboardingTitle")
        }), (0, Ax.jsxs)("div", {
          className: "OnboardingBody",
          ref: Dx,
          children: [jx.field, (0, Ax.jsx)(Vx, {
            moreOptions: bx,
            onToggleMoreOptions: Xx,
            moreOptionsBelowPresets: !Fx
          })]
        }), ux && !Fx && (0, Ax.jsx)(kx, {
          ...dx("signIn"),
          onPress: tx
        }), (0, Ax.jsxs)("div", {
          className: "OnboardingFooter",
          children: [Fx && (0, Ax.jsx)(Qx, {
            open: bx,
            onToggle: Xx
          }), ux && Fx && (0, Ax.jsx)(Ux, {
            ...dx("signIn"),
            onPress: tx,
            withIcon: !0
          }), (0, Ax.jsx)(Tx.m, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...dx("done"),
            onClick: () => {
              Yx(!1)
            },
            children: rx("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37602: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(2437),
      rx = Hx(1834);
    const vx = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(xx, Ex) {
        xx !== this.userContext && this.sendHeld(), this.userContext = xx;
        for (const [Kx, rx] of Ex) this.pending.set(Kx, rx);
        if (null !== this.timer) return;
        const Hx = this.lastSentAt + 1100 - Date.now();
        Hx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Hx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(xx) {
        const Ex = Array.from(this.pending, (xx => {
          let [Ex, Hx] = xx;
          return {
            nH: Ex,
            wH: Hx
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), rx.d.updateCosmetics(xx, Ex).catch((xx => {
          console.error("Failed to update cosmetics", xx)
        }))
      }
    };

    function Bx(xx, Ex) {
      for (const [Hx, Kx] of Ex) xx.setPlayerCosmetics(Hx, Kx);
      if (null === Kx.gameBridge.latest("connectedGame").websocketUrl) vx.save(xx, Ex);
      else
        for (const [Hx, rx] of Ex) Kx.gameBridge.send("updateMyCosmetic", {
          nH: Hx,
          wH: rx
        })
    }
  },
  37337: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => dx,
      i: () => cx,
      l: () => jx,
      m: () => Zx
    });
    var Kx = Hx(727),
      rx = Hx(1460),
      vx = Hx(1404),
      Bx = Hx(1331),
      ox = Hx(2177);
    const fx = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function cx(xx) {
      return fx[xx]
    }

    function Tx(xx) {
      return (0, ox.c)(xx) ? "outdated" : xx instanceof Kx.c ? 429 === xx.httpCode ? "busy" : "server" : "offline"
    }

    function px(xx, Ex, Hx) {
      return (0, Bx.postJsonWithMetricsCookiesAndJsonResponse)(`${vx.clientSideServerUrls.indexUrl}${Ex}`, Hx, {
        retries: 3
      }, xx.getMetricsCookies()).catch((xx => (console.error("Bad response from the server when trying to change name:", Ex, xx), {
        outcome: "failed",
        failure: Tx(xx)
      })))
    }

    function hx(xx) {
      return "outcome" in xx && "failed" === xx.outcome
    }

    function Px(xx) {
      return console.error("Error when trying to get with new name from DB", xx), {
        outcome: "refused",
        message: xx
      }
    }
    async function Zx(xx) {
      const Ex = await px(xx, "/index/name/random", {});
      return hx(Ex) ? Ex : "err" in Ex ? Px(Ex.err) : (xx.setPlayerName(Ex.name), {
        outcome: "changed",
        name: Ex.name
      })
    }
    async function jx(xx, Ex) {
      const Hx = await px(xx, "/index/name/update", {
        name: Ex
      });
      return hx(Hx) ? Hx : "err" in Hx ? Px(Hx.err) : Hx.nameExists ? {
        outcome: "taken"
      } : (xx.setPlayerName(Ex), {
        outcome: "changed",
        name: Ex
      })
    }

    function Yx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Kx = 1 === Ex ? 1 : 10 ** (Ex - 1),
        vx = String(Kx + Math.floor(Hx() * (10 ** Ex - Kx)));
      return `${xx.slice(0,rx.g-Ex)}${vx}`
    }
    const Sx = [1, 2, 3, 4];
    async function dx(xx, Ex) {
      const Hx = await jx(xx, Ex);
      if ("taken" !== Hx.outcome) return Hx;
      for (const Kx of Sx) {
        const Hx = Yx(Ex, Kx),
          rx = await jx(xx, Hx);
        if ("taken" !== rx.outcome) return rx
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);