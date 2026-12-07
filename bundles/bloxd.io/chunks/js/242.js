export const id = 242;
export const ids = [242];
export const modules = {
  39764: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      isMoreOptionsInFooter: () => ix,
      isOnboardingShort: () => rx,
      showOnboardingPopup: () => mx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1429),
      Fx = gx(1513),
      fx = gx(1648),
      zx = gx(2663),
      kx = gx(1770),
      sx = gx(1243),
      ax = gx(5814),
      wx = gx(1887),
      Nx = gx(488),
      lx = gx(1883),
      Ix = gx(2935),
      cx = gx(1376),
      vx = gx(37055),
      dx = gx(3831),
      Yx = gx(2725),
      qx = gx(1369),
      hx = gx(1693),
      nx = gx(1526);
    const ox = "OnboardingMorePanel";

    function Lx(xx) {
      let {
        open: px,
        onToggle: gx
      } = xx;
      const {
        t: Zx
      } = (0, bx.D)();
      return (0, nx.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": px,
        "aria-controls": px ? ox : void 0,
        onClick: () => {
          px || (0, ax.j)("more"), gx()
        },
        children: [Zx("homePage:onboardingMoreOptions"), (0, nx.jsx)(hx.b, {
          name: px ? "caret-up" : "caret-down"
        })]
      })
    }
    const Tx = Object.entries(wx.d).filter((xx => {
      let [, px] = xx;
      return "default" === px.cosmeticPack
    }));

    function Cx(xx) {
      return lx.c.default.colourGroups[xx].colours.map(((xx, px) => {
        let {
          rbg: gx,
          order: Zx
        } = xx;
        return {
          rbg: gx,
          order: Zx,
          index: px
        }
      })).sort(((xx, px) => xx.order - px.order))
    }
    const Hx = Cx("eyes"),
      Bx = Cx("skin");

    function ex(xx, px) {
      var gx;
      if (void 0 === px || "default" !== (null === (gx = (0, Ix.l)(xx, px)) || void 0 === gx ? void 0 : gx.cosmeticPack)) return null;
      const Zx = (0, Ix.k)(px);
      return Zx && [Zx[0], Number(Zx[1])]
    }

    function Xx(xx, px, gx) {
      return `${xx}_${px}_${gx}`
    }

    function yx(xx) {
      let {
        label: px,
        colours: gx,
        picked: Zx,
        onPick: Px
      } = xx;
      const {
        t: Fx
      } = (0, bx.D)();
      return (0, nx.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, nx.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: px
        }), (0, nx.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": px,
          children: gx.map(((xx, px) => {
            let {
              rbg: gx,
              index: bx
            } = xx;
            return (0, nx.jsx)("button", {
              type: "button",
              className: Ux()("OnboardingSwatch", {
                OnboardingSwatchSelected: bx === Zx
              }),
              style: {
                backgroundColor: `rgb(${gx.join(",")})`
              },
              role: "radio",
              "aria-checked": bx === Zx,
              "aria-label": Fx("homePage:onboardingColour", {
                number: px + 1
              }),
              onClick: () => {
                Px(bx)
              }
            }, bx)
          }))
        })]
      })
    }

    function Dx(xx) {
      let {
        moreOptions: px,
        onToggleMoreOptions: gx,
        moreOptionsBelowPresets: Px
      } = xx;
      const {
        t: Fx
      } = (0, bx.D)(), {
        userContext: fx,
        isUserContextUpdating: zx
      } = (0, qx.c)(), [, kx] = (0, Zx.useReducer)((xx => xx + 1), 0), sx = (0, Zx.useRef)({}), wx = (0, Zx.useRef)(null), lx = (0, Zx.useRef)({}), Ix = (0, Yx.c)(), hx = {
        ...fx.getPlayerCosmetics(),
        ...wx.current
      }, Cx = (0, Zx.useRef)(null);
      (0, Zx.useEffect)((() => {
        var xx;
        px && (null === (xx = Cx.current) || void 0 === xx || xx.scrollIntoView({
          block: "nearest"
        }))
      }), [px]);
      const Dx = (xx, px) => {
          (0, vx.c)(xx, Object.entries(px)), Ix.current ? kx() : xx.publishUpdateIfCurrent()
        },
        Jx = function(xx) {
          let {
            isDefault: px = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const gx = {
            ...!zx && fx.isLoggedIn() ? lx.current : wx.current,
            ...xx
          };
          if (!zx) return wx.current = null, lx.current = {}, void Dx(fx, gx);
          wx.current = gx, px || (lx.current = {
            ...lx.current,
            ...xx
          }), kx(), cx.userContextManager.getCurrentUserContext().then((xx => {
            if (wx.current !== gx) return;
            wx.current = null;
            const px = lx.current;
            lx.current = {};
            const Zx = xx.isLoggedIn() ? px : gx;
            0 !== Object.keys(Zx).length ? Dx(xx, Zx) : Ix.current && kx()
          })).catch((xx => {
            console.warn("Couldn't put on the onboarding look held for the account", xx), wx.current === gx && (wx.current = null, lx.current = {}, Ix.current && kx())
          }))
        },
        Qx = (0, Zx.useRef)(!1);
      (0, Zx.useEffect)((() => {
        Qx.current || (Qx.current = !0, !zx && fx.isLoggedIn() || Jx((0, Nx.sc)(Tx)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Zx.useEffect)((() => () => {
        fx.publishUpdateIfCurrent()
      }), [fx]);
      const Kx = ex("eyes", hx.eyes),
        Wx = ex("skin", hx.skin);
      return (0, nx.jsxs)(nx.Fragment, {
        children: [(0, nx.jsx)("div", {
          className: "OnboardingPresets",
          children: Tx.map(((xx, px) => {
            let [gx, {
              cosmetics: Zx
            }] = xx;
            const Px = function(xx, px) {
              return Object.entries(px).every((px => {
                let [gx, Zx] = px;
                return "skin" === gx || ("eyes" === gx ? (null === (Px = ex("eyes", xx.eyes)) || void 0 === Px ? void 0 : Px[0]) === (null === (Ux = ex("eyes", Zx)) || void 0 === Ux ? void 0 : Ux[0]) : xx[gx] === Zx);
                var Px, Ux
              }))
            }(hx, Zx);
            return (0, nx.jsx)("button", {
              type: "button",
              className: Ux()("OnboardingPreset", {
                OnboardingPresetSelected: Px
              }),
              "aria-label": Fx("homePage:onboardingPreset", {
                number: px + 1
              }),
              "aria-pressed": Px,
              onClick: () => {
                (0, ax.j)(`preset.${gx}`);
                const {
                  eyes: xx,
                  skin: px
                } = sx.current;
                Jx({
                  ...Zx,
                  ...void 0 !== xx && {
                    eyes: Xx("eyes", ex("eyes", Zx.eyes)[0], xx)
                  },
                  ...void 0 !== px && {
                    skin: Xx("skin", "0", px)
                  }
                })
              },
              children: (0, nx.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${gx}_preview.png)`
                }
              })
            }, gx)
          }))
        }), Px && (0, nx.jsx)(Lx, {
          open: px,
          onToggle: gx
        }), px && (0, nx.jsxs)("div", {
          ref: Cx,
          id: ox,
          className: "OnboardingMore",
          children: [(0, nx.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, nx.jsx)(dx.c, {
              cosmetics: hx
            })
          }), (0, nx.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, nx.jsx)(yx, {
              label: Fx("homePage:onboardingEyeColour"),
              colours: Hx,
              picked: null === Kx || void 0 === Kx ? void 0 : Kx[1],
              onPick: xx => {
                var px;
                (0, ax.j)("eyes"), sx.current.eyes = xx, Jx({
                  eyes: Xx("eyes", null !== (px = null === Kx || void 0 === Kx ? void 0 : Kx[0]) && void 0 !== px ? px : "0", xx)
                })
              }
            }), (0, nx.jsx)(yx, {
              label: Fx("homePage:onboardingSkinColour"),
              colours: Bx,
              picked: null === Wx || void 0 === Wx ? void 0 : Wx[1],
              onPick: xx => {
                (0, ax.j)("skin"), sx.current.skin = xx, Jx({
                  skin: Xx("skin", "0", xx)
                })
              }
            })]
          })]
        })]
      })
    }
    var Jx = gx(967),
      Qx = gx(110),
      Kx = gx(2654);

    function Wx(xx) {
      let {
        disabled: px,
        loading: gx,
        onPress: Zx,
        withIcon: Px
      } = xx;
      const {
        t: Ux
      } = (0, bx.D)();
      return (0, nx.jsxs)(kx.g, {
        className: "OnboardingSignInButton",
        disabled: px,
        loading: gx,
        onClick: Zx,
        children: [Px && (0, nx.jsx)(hx.b, {
          name: "user"
        }), Ux("appPrompts:signInAction")]
      })
    }

    function tx(xx) {
      const {
        t: px
      } = (0, bx.D)();
      return (0, nx.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, nx.jsx)(hx.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, nx.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, nx.jsx)("span", {
            children: px("appPrompts:signInTitle")
          }), (0, nx.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: px("appPrompts:optional")
          })]
        }), (0, nx.jsx)(Wx, {
          ...xx,
          withIcon: !1
        })]
      })
    }
    var Ox = gx(1498),
      Vx = gx(24),
      Mx = gx(36812),
      Gx = gx(1780),
      Sx = gx(2074);

    function ux(xx) {
      const {
        t: px
      } = (0, bx.D)(), {
        userContext: gx,
        isUserContextUpdating: Px
      } = (0, qx.c)(), Ux = Px ? null : gx.getPlayerName(), Fx = (0, Zx.useRef)(null), [fx, zx] = (0, Zx.useState)((() => null === Ux ? (0, Ox.e)() : null)), [sx, wx] = (0, Zx.useState)(null), [Nx, lx] = (0, Zx.useState)(!1), [Ix, cx] = (0, Zx.useState)(!1), vx = (0, Zx.useRef)("gs"), dx = (0, Yx.c)(), ox = (0, Zx.useRef)(null !== fx), Lx = (0, Zx.useRef)(!1), Tx = (0, Zx.useRef)(null), Cx = null !== fx && void 0 !== fx ? fx : Ux, Hx = (0, Zx.useRef)(null), Bx = xx => {
        Fx.current && (Fx.current.value = xx), zx(xx)
      }, ex = (0, Zx.useRef)(!1);
      (0, Zx.useEffect)((() => {
        var xx, px;
        !Ix && ex.current && (ex.current = !1, null === (xx = Fx.current) || void 0 === xx || xx.focus(), null === (px = Fx.current) || void 0 === px || px.select())
      }), [Ix]);
      const Xx = (0, Zx.useRef)(null);
      (0, Zx.useEffect)((() => {
        var xx;
        null !== sx && (null === (xx = Xx.current) || void 0 === xx || xx.scrollIntoView({
          block: "nearest"
        }))
      }), [sx]);
      const yx = (xx, px) => {
        const gx = document.activeElement === Fx.current || ex.current;
        cx(!0), wx(null), xx.then((xx => {
          dx.current && (cx(!1), ex.current = gx, px(xx))
        }))
      };
      (0, Zx.useEffect)((() => {
        var xx, px;
        Vx.e.get("isTouchScreen") || (null === (xx = Fx.current) || void 0 === xx || xx.focus(), null === (px = Fx.current) || void 0 === px || px.select())
      }), []);
      const Dx = () => {
          (0, ax.n)(vx.current), xx()
        },
        Jx = (xx, px) => {
          var gx, Zx;
          if (Tx.current === xx) return vx.current = null !== (gx = null === (Zx = Hx.current) || void 0 === Zx ? void 0 : Zx.outcome) && void 0 !== gx ? gx : "gs", void Dx();
          Tx.current = xx, wx(px)
        },
        Qx = xx => "refused" === xx.outcome ? xx.message : px((0, Mx.h)(xx.failure)),
        Kx = xx => !(xx.length >= Ox.l) && (wx({
          kind: "error",
          message: px("homePage:changeNameMinLengthError", {
            length: Ox.l
          })
        }), !0),
        Wx = xx => {
          var Zx, Px, bx;
          xx.toLowerCase() !== (null === (Zx = null !== (Px = null === (bx = Hx.current) || void 0 === bx ? void 0 : bx.name) && void 0 !== Px ? Px : Ux) || void 0 === Zx ? void 0 : Zx.toLowerCase()) ? Kx(xx) || yx((0, Mx.d)(gx, xx), (gx => {
            "taken" !== gx.outcome ? "refused" !== gx.outcome && "failed" !== gx.outcome ? gx.name !== xx ? (vx.current = "suffixed", Hx.current = {
              name: gx.name,
              outcome: vx.current
            }, Bx(gx.name), wx({
              kind: "suffixed",
              taken: xx,
              name: gx.name
            })) : Dx() : Jx(xx, {
              kind: "error",
              message: Qx(gx)
            }) : Jx(xx, {
              kind: "error",
              message: px("homePage:onboardingNameAllTaken")
            })
          })) : Dx()
        };
      (0, Zx.useEffect)((() => {
        if (!Ix || null !== Ux || !Lx.current) return;
        const xx = setTimeout((() => {
          Lx.current = !1, cx(!1), Jx(Cx, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(xx)
        }
      }), [Ix, Ux]), (0, Zx.useEffect)((() => {
        if (null === Ux) return;
        const xx = ox.current && "gs" === vx.current && gx.isLoggedIn();
        ox.current = !1, Tx.current = null, "noAccount" === (null === sx || void 0 === sx ? void 0 : sx.kind) && wx(null), xx && Bx(Ux), Lx.current && (Lx.current = !1, cx(!1), Wx(xx ? Ux : Cx))
      }), [Ux]);
      const tx = "error" === (null === sx || void 0 === sx ? void 0 : sx.kind) ? sx.message : "noAccount" === (null === sx || void 0 === sx ? void 0 : sx.kind) ? px("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, nx.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Xx,
          onFocus: xx => {
            xx.target === Fx.current && lx(!0)
          },
          children: [(0, nx.jsx)("div", {
            className: "OnboardingSubtitle",
            children: px("general:name")
          }), null === Cx && (0, nx.jsx)(Gx.e, {}), null !== Cx && (0, nx.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, nx.jsx)(Sx.d, {
              className: "OnboardingNameInput",
              ariaLabel: px("general:name"),
              maxLength: Ox.h,
              defaultValue: Cx,
              domRef: Fx,
              forcedText: Ix ? Cx : null,
              onEnter: () => {
                var xx;
                null === (xx = Fx.current) || void 0 === xx || xx.blur()
              },
              onValueChange: xx => {
                const gx = (0, Ox.p)(xx);
                gx !== xx && Fx.current && (Fx.current.value = gx), wx(gx !== xx ? {
                  kind: "error",
                  message: px("homePage:nameCharacters")
                } : null), gx !== Cx && (vx.current = "changed"), zx(gx)
              }
            }), (0, nx.jsx)(kx.g, {
              className: "OnboardingRandomName",
              ariaLabel: px("homePage:onboardingRandomName"),
              disabled: Ix,
              onClick: () => {
                (() => {
                  if (wx(null), null === Ux || gx.isLoggedIn()) return Bx((0, Ox.e)()), void(vx.current = "rolled");
                  yx((0, Mx.m)(gx), (xx => {
                    var px, Zx;
                    if ("refused" === xx.outcome || "failed" === xx.outcome) return Bx(gx.getPlayerName()), vx.current = null !== (px = null === (Zx = Hx.current) || void 0 === Zx ? void 0 : Zx.outcome) && void 0 !== px ? px : "gs", void wx({
                      kind: "error",
                      message: Qx(xx)
                    });
                    vx.current = "rolled", Hx.current = {
                      name: xx.name,
                      outcome: "rolled"
                    }, Bx(xx.name)
                  }))
                })()
              },
              children: (0, nx.jsx)(hx.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === sx || void 0 === sx ? void 0 : sx.kind) && (0, nx.jsx)("div", {
            className: "OnboardingNameNote",
            children: px("homePage:onboardingNameSuffixed", {
              taken: sx.taken,
              name: sx.name
            })
          }), null !== tx && (0, nx.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: tx
          })]
        }),
        submit: () => {
          if (!Ix && null !== Cx) {
            if (null === Ux) {
              if (Kx(Cx)) return;
              return ex.current = document.activeElement === Fx.current, Lx.current = !0, cx(!0), void wx(null)
            }
            Wx(Cx)
          }
        },
        busy: Ix,
        ready: null !== Cx,
        hadFocus: Nx
      }
    }

    function ix(xx) {
      return xx < 500
    }

    function rx(xx) {
      return xx < 320
    }

    function mx() {
      const xx = {
          finished: !1,
          signIn: !1
        },
        px = {
          press: null
        };
      return fx.NotificationProvider.showCustomPopup({
        body: gx => (0, nx.jsx)(Ex, {
          onFinish: px => {
            xx.finished || ((0, ax.f)(), px && (0, ax.s)(), xx.finished = !0, xx.signIn = px, gx())
          },
          doneRef: px
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var xx;
          null === (xx = px.press) || void 0 === xx || xx.call(px)
        },
        onClose: () => {
          xx.finished || (0, ax.e)(), xx.signIn && (0, zx.c)()
        }
      })
    }

    function Ex(xx) {
      let {
        onFinish: px,
        doneRef: gx
      } = xx;
      const {
        t: Px
      } = (0, bx.D)(), [fx, zx] = (0, Zx.useState)(!1), wx = (0, Zx.useRef)(!1), Nx = ux((() => {
        px(wx.current)
      })), lx = xx => {
        wx.current = xx, zx(xx), Nx.submit()
      };
      (0, Zx.useEffect)((() => {
        !Nx.busy && fx && zx(!1)
      }), [Nx.busy, fx]);
      const Ix = Nx.busy ? fx ? "signIn" : "done" : null,
        cx = xx => ({
          loading: Ix === xx,
          disabled: !Nx.ready || null !== Ix && Ix !== xx
        }),
        vx = Nx.ready && !Nx.busy ? () => {
          lx(!1)
        } : null,
        dx = function() {
          const xx = "one_screen_signin" === Jx.e.onboarding_popup_v1 && (0, Qx.isMobileApp)(),
            [px, gx] = (0, Zx.useState)(!1),
            Px = (0, Yx.c)();
          (0, Zx.useEffect)((() => {
            xx && (0, Kx.d)().then((xx => {
              Px.current && gx(xx)
            }))
          }), [xx, Px]);
          const {
            userContext: Ux,
            isUserContextUpdating: bx
          } = (0, qx.c)(), [Fx, fx] = (0, Zx.useState)(!bx);
          (0, Zx.useEffect)((() => {
            bx || fx(!0)
          }), [bx]);
          const zx = xx && px && Fx && !Ux.isLoggedIn(),
            kx = (0, Zx.useRef)(!1);
          return (0, Zx.useEffect)((() => {
            zx && !kx.current && (kx.current = !0, (0, ax.p)())
          }), [zx]), zx
        }(),
        hx = () => {
          lx(!0)
        };
      (0, Zx.useEffect)((() => (gx.press = vx, () => {
        gx.press = null
      })));
      const [ox, Tx] = (0, Zx.useState)(!1), Cx = function(xx) {
        const [px, gx] = (0, Zx.useState)(!1);
        return (0, Zx.useLayoutEffect)((() => {
          if (xx) return (0, Fx.e)((xx => {
            let {
              height: px
            } = xx;
            gx(rx(px))
          }))
        }), [xx]), xx && px
      }(Nx.hadFocus), Hx = (0, Zx.useRef)(null);
      (0, Zx.useLayoutEffect)((() => {
        Cx && Hx.current && (Hx.current.scrollTop = 0)
      }), [Cx]);
      const Bx = (0, sx.o)(((xx, px) => ix(px))) || Cx,
        ex = () => {
          Tx(!ox)
        };
      return (0, Zx.useEffect)((() => {
        (0, ax.o)()
      }), []), (0, nx.jsxs)("div", {
        className: Ux()("Onboarding", {
          OnboardingShort: Cx
        }),
        children: [(0, nx.jsx)("div", {
          className: "OnboardingTitle",
          children: Px("homePage:onboardingTitle")
        }), (0, nx.jsxs)("div", {
          className: "OnboardingBody",
          ref: Hx,
          children: [Nx.field, (0, nx.jsx)(Dx, {
            moreOptions: ox,
            onToggleMoreOptions: ex,
            moreOptionsBelowPresets: !Bx
          })]
        }), dx && !Bx && (0, nx.jsx)(tx, {
          ...cx("signIn"),
          onPress: hx
        }), (0, nx.jsxs)("div", {
          className: "OnboardingFooter",
          children: [Bx && (0, nx.jsx)(Lx, {
            open: ox,
            onToggle: ex
          }), dx && Bx && (0, nx.jsx)(Wx, {
            ...cx("signIn"),
            onPress: hx,
            withIcon: !0
          }), (0, nx.jsx)(kx.p, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...cx("done"),
            onClick: () => {
              lx(!1)
            },
            children: Px("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37055: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(2406),
      Px = gx(1834);
    const Ux = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(xx, px) {
        xx !== this.userContext && this.sendHeld(), this.userContext = xx;
        for (const [Zx, Px] of px) this.pending.set(Zx, Px);
        if (null !== this.timer) return;
        const gx = this.lastSentAt + 1100 - Date.now();
        gx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), gx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(xx) {
        const px = Array.from(this.pending, (xx => {
          let [px, gx] = xx;
          return {
            RP: px,
            AP: gx
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Px.e.updateCosmetics(xx, px).catch((xx => {
          console.error("Failed to update cosmetics", xx)
        }))
      }
    };

    function bx(xx, px) {
      for (const [gx, Zx] of px) xx.setPlayerCosmetics(gx, Zx);
      if (null === Zx.gameBridge.latest("connectedGame").websocketUrl) Ux.save(xx, px);
      else
        for (const [gx, Px] of px) Zx.gameBridge.send("updateMyCosmetic", {
          RP: gx,
          AP: Px
        })
    }
  },
  36812: (xx, px, gx) => {
    gx.d(px, {
      d: () => vx,
      h: () => zx,
      i: () => lx,
      m: () => Nx
    });
    var Zx = gx(739),
      Px = gx(1498),
      Ux = gx(1444),
      bx = gx(1376),
      Fx = gx(2149);
    const fx = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function zx(xx) {
      return fx[xx]
    }

    function kx(xx) {
      return (0, Fx.c)(xx) ? "outdated" : xx instanceof Zx.b ? 429 === xx.httpCode ? "busy" : "server" : "offline"
    }

    function sx(xx, px, gx) {
      return (0, bx.postJsonWithMetricsCookiesAndJsonResponse)(`${Ux.clientSideServerUrls.indexUrl}${px}`, gx, {
        retries: 3
      }, xx.getMetricsCookies()).catch((xx => (console.error("Bad response from the server when trying to change name:", px, xx), {
        outcome: "failed",
        failure: kx(xx)
      })))
    }

    function ax(xx) {
      return "outcome" in xx && "failed" === xx.outcome
    }

    function wx(xx) {
      return console.error("Error when trying to get with new name from DB", xx), {
        outcome: "refused",
        message: xx
      }
    }
    async function Nx(xx) {
      const px = await sx(xx, "/index/name/random", {});
      return ax(px) ? px : "err" in px ? wx(px.err) : (xx.setPlayerName(px.name), {
        outcome: "changed",
        name: px.name
      })
    }
    async function lx(xx, px) {
      const gx = await sx(xx, "/index/name/update", {
        name: px
      });
      return ax(gx) ? gx : "err" in gx ? wx(gx.err) : gx.nameExists ? {
        outcome: "taken"
      } : (xx.setPlayerName(px), {
        outcome: "changed",
        name: px
      })
    }

    function Ix(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Zx = 1 === px ? 1 : 10 ** (px - 1),
        Ux = String(Zx + Math.floor(gx() * (10 ** px - Zx)));
      return `${xx.slice(0,Px.h-px)}${Ux}`
    }
    const cx = [1, 2, 3, 4];
    async function vx(xx, px) {
      const gx = await lx(xx, px);
      if ("taken" !== gx.outcome) return gx;
      for (const Zx of cx) {
        const gx = Ix(px, Zx),
          Px = await lx(xx, gx);
        if ("taken" !== Px.outcome) return Px
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);