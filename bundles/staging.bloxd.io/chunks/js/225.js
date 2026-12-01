export const id = 225;
export const ids = [225];
export const modules = {
  38735: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      isMoreOptionsInFooter: () => wx,
      showOnboardingPopup: () => Bx
    });
    var rx = Ox(64),
      Kx = Ox(1360),
      hx = Ox(1662),
      cx = Ox(2532),
      Jx = Ox(1778),
      tx = Ox(889),
      Sx = Ox(5355),
      Dx = Ox(1898),
      ox = Ox(409),
      ix = Ox(1892),
      Xx = Ox(3316),
      Ix = Ox(1271),
      jx = Ox.n(Ix),
      Nx = Ox(1294),
      Ax = Ox(38744),
      fx = Ox(3536),
      Tx = Ox(5068),
      ax = Ox(1289),
      Px = Ox(1641),
      zx = Ox(1484);
    const Wx = "OnboardingMorePanel";

    function Yx(xx) {
      let {
        open: Hx,
        onToggle: Ox
      } = xx;
      const {
        t: rx
      } = (0, Kx.D)();
      return (0, zx.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Hx,
        "aria-controls": Hx ? Wx : void 0,
        onClick: () => {
          Hx || (0, Sx.o)("more"), Ox()
        },
        children: [rx("homePage:onboardingMoreOptions"), (0, zx.jsx)(Px.e, {
          name: Hx ? "caret-up" : "caret-down"
        })]
      })
    }
    const Fx = Object.entries(Dx.d).filter((xx => {
      let [, Hx] = xx;
      return "default" === Hx.cosmeticPack
    }));

    function ux(xx) {
      return ix.d.default.colourGroups[xx].colours.map(((xx, Hx) => {
        let {
          rbg: Ox,
          order: rx
        } = xx;
        return {
          rbg: Ox,
          order: rx,
          index: Hx
        }
      })).sort(((xx, Hx) => xx.order - Hx.order))
    }
    const dx = ux("eyes"),
      Gx = ux("skin");

    function bx(xx, Hx) {
      var Ox;
      if (void 0 === Hx || "default" !== (null === (Ox = (0, Xx.f)(xx, Hx)) || void 0 === Ox ? void 0 : Ox.cosmeticPack)) return null;
      const rx = (0, Xx.e)(Hx);
      return rx && [rx[0], Number(rx[1])]
    }

    function Mx(xx, Hx, Ox) {
      return `${xx}_${Hx}_${Ox}`
    }

    function Qx(xx) {
      let {
        label: Hx,
        colours: Ox,
        picked: rx,
        onPick: hx
      } = xx;
      const {
        t: cx
      } = (0, Kx.D)();
      return (0, zx.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, zx.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Hx
        }), (0, zx.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Hx,
          children: Ox.map(((xx, Hx) => {
            let {
              rbg: Ox,
              index: Kx
            } = xx;
            return (0, zx.jsx)("button", {
              type: "button",
              className: jx()("OnboardingSwatch", {
                OnboardingSwatchSelected: Kx === rx
              }),
              style: {
                backgroundColor: `rgb(${Ox.join(",")})`
              },
              role: "radio",
              "aria-checked": Kx === rx,
              "aria-label": cx("homePage:onboardingColour", {
                number: Hx + 1
              }),
              onClick: () => {
                hx(Kx)
              }
            }, Kx)
          }))
        })]
      })
    }

    function mx(xx) {
      let {
        moreOptions: Hx,
        onToggleMoreOptions: Ox,
        moreOptionsBelowPresets: hx
      } = xx;
      const {
        t: cx
      } = (0, Kx.D)(), {
        userContext: Jx,
        isUserContextUpdating: tx
      } = (0, ax.b)(), [, Dx] = (0, rx.useReducer)((xx => xx + 1), 0), ix = (0, rx.useRef)({}), Xx = (0, rx.useRef)(null), Ix = (0, rx.useRef)({}), Px = (0, Tx.d)(), ux = {
        ...Jx.getPlayerCosmetics(),
        ...Xx.current
      }, mx = (0, rx.useRef)(null);
      (0, rx.useEffect)((() => {
        var xx;
        Hx && (null === (xx = mx.current) || void 0 === xx || xx.scrollIntoView({
          block: "nearest"
        }))
      }), [Hx]);
      const sx = (xx, Hx) => {
          (0, Ax.d)(xx, Object.entries(Hx)), Px.current ? Dx() : xx.publishUpdateIfCurrent()
        },
        nx = function(xx) {
          let {
            isDefault: Hx = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Ox = {
            ...!tx && Jx.isLoggedIn() ? Ix.current : Xx.current,
            ...xx
          };
          if (!tx) return Xx.current = null, Ix.current = {}, void sx(Jx, Ox);
          Xx.current = Ox, Hx || (Ix.current = {
            ...Ix.current,
            ...xx
          }), Dx(), Nx.userContextManager.getCurrentUserContext().then((xx => {
            if (Xx.current !== Ox) return;
            Xx.current = null;
            const Hx = Ix.current;
            Ix.current = {};
            const rx = xx.isLoggedIn() ? Hx : Ox;
            0 !== Object.keys(rx).length ? sx(xx, rx) : Px.current && Dx()
          })).catch((xx => {
            console.warn("Couldn't put on the onboarding look held for the account", xx), Xx.current === Ox && (Xx.current = null, Ix.current = {}, Px.current && Dx())
          }))
        },
        lx = (0, rx.useRef)(!1);
      (0, rx.useEffect)((() => {
        lx.current || (lx.current = !0, !tx && Jx.isLoggedIn() || nx((0, ox.hc)(Fx)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, rx.useEffect)((() => () => {
        Jx.publishUpdateIfCurrent()
      }), [Jx]);
      const ex = bx("eyes", ux.eyes),
        px = bx("skin", ux.skin);
      return (0, zx.jsxs)(zx.Fragment, {
        children: [(0, zx.jsx)("div", {
          className: "OnboardingPresets",
          children: Fx.map(((xx, Hx) => {
            let [Ox, {
              cosmetics: rx
            }] = xx;
            const Kx = function(xx, Hx) {
              return Object.entries(Hx).every((Hx => {
                let [Ox, rx] = Hx;
                return "skin" === Ox || ("eyes" === Ox ? (null === (Kx = bx("eyes", xx.eyes)) || void 0 === Kx ? void 0 : Kx[0]) === (null === (hx = bx("eyes", rx)) || void 0 === hx ? void 0 : hx[0]) : xx[Ox] === rx);
                var Kx, hx
              }))
            }(ux, rx);
            return (0, zx.jsx)("button", {
              type: "button",
              className: jx()("OnboardingPreset", {
                OnboardingPresetSelected: Kx
              }),
              "aria-label": cx("homePage:onboardingPreset", {
                number: Hx + 1
              }),
              "aria-pressed": Kx,
              onClick: () => {
                (0, Sx.o)(`preset.${Ox}`);
                const {
                  eyes: xx,
                  skin: Hx
                } = ix.current;
                nx({
                  ...rx,
                  ...void 0 !== xx && {
                    eyes: Mx("eyes", bx("eyes", rx.eyes)[0], xx)
                  },
                  ...void 0 !== Hx && {
                    skin: Mx("skin", "0", Hx)
                  }
                })
              },
              children: (0, zx.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Ox}_preview.png)`
                }
              })
            }, Ox)
          }))
        }), hx && (0, zx.jsx)(Yx, {
          open: Hx,
          onToggle: Ox
        }), Hx && (0, zx.jsxs)("div", {
          ref: mx,
          id: Wx,
          className: "OnboardingMore",
          children: [(0, zx.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, zx.jsx)(fx.b, {
              cosmetics: ux
            })
          }), (0, zx.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, zx.jsx)(Qx, {
              label: cx("homePage:onboardingEyeColour"),
              colours: dx,
              picked: null === ex || void 0 === ex ? void 0 : ex[1],
              onPick: xx => {
                var Hx;
                (0, Sx.o)("eyes"), ix.current.eyes = xx, nx({
                  eyes: Mx("eyes", null !== (Hx = null === ex || void 0 === ex ? void 0 : ex[0]) && void 0 !== Hx ? Hx : "0", xx)
                })
              }
            }), (0, zx.jsx)(Qx, {
              label: cx("homePage:onboardingSkinColour"),
              colours: Gx,
              picked: null === px || void 0 === px ? void 0 : px[1],
              onPick: xx => {
                (0, Sx.o)("skin"), ix.current.skin = xx, nx({
                  skin: Mx("skin", "0", xx)
                })
              }
            })]
          })]
        })]
      })
    }
    var sx = Ox(308),
      nx = Ox(99),
      lx = Ox(2515);

    function ex(xx) {
      let {
        disabled: Hx,
        loading: Ox,
        onPress: rx,
        withIcon: hx
      } = xx;
      const {
        t: cx
      } = (0, Kx.D)();
      return (0, zx.jsxs)(Jx.g, {
        className: "OnboardingSignInButton",
        disabled: Hx,
        loading: Ox,
        onClick: rx,
        children: [hx && (0, zx.jsx)(Px.e, {
          name: "user"
        }), cx("appPrompts:signInAction")]
      })
    }

    function px(xx) {
      const {
        t: Hx
      } = (0, Kx.D)();
      return (0, zx.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, zx.jsx)(Px.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, zx.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, zx.jsx)("span", {
            children: Hx("appPrompts:signInTitle")
          }), (0, zx.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: Hx("appPrompts:optional")
          })]
        }), (0, zx.jsx)(ex, {
          ...xx,
          withIcon: !1
        })]
      })
    }
    var Ex = Ox(1452),
      Rx = Ox(17),
      Ux = Ox(35846),
      qx = Ox(1636),
      Lx = Ox(2027);

    function Vx(xx) {
      const {
        t: Hx
      } = (0, Kx.D)(), {
        userContext: Ox,
        isUserContextUpdating: hx
      } = (0, ax.b)(), cx = hx ? null : Ox.getPlayerName(), tx = (0, rx.useRef)(null), [Dx, ox] = (0, rx.useState)((() => null === cx ? (0, Ex.g)() : null)), [ix, Xx] = (0, rx.useState)(null), [Ix, jx] = (0, rx.useState)(!1), Nx = (0, rx.useRef)("Wo"), Ax = (0, Tx.d)(), fx = (0, rx.useRef)(null !== Dx), Wx = (0, rx.useRef)(!1), Yx = (0, rx.useRef)(null), Fx = null !== Dx && void 0 !== Dx ? Dx : cx, ux = (0, rx.useRef)(null), dx = xx => {
        tx.current && (tx.current.value = xx), ox(xx)
      }, Gx = (0, rx.useRef)(!1);
      (0, rx.useEffect)((() => {
        var xx, Hx;
        !Ix && Gx.current && (Gx.current = !1, null === (xx = tx.current) || void 0 === xx || xx.focus(), null === (Hx = tx.current) || void 0 === Hx || Hx.select())
      }), [Ix]);
      const bx = (0, rx.useRef)(null);
      (0, rx.useEffect)((() => {
        var xx;
        null !== ix && (null === (xx = bx.current) || void 0 === xx || xx.scrollIntoView({
          block: "nearest"
        }))
      }), [ix]);
      const Mx = (xx, Hx) => {
        const Ox = document.activeElement === tx.current || Gx.current;
        jx(!0), Xx(null), xx.then((xx => {
          Ax.current && (jx(!1), Gx.current = Ox, Hx(xx))
        }))
      };
      (0, rx.useEffect)((() => {
        var xx, Hx;
        Rx.b.get("isTouchScreen") || (null === (xx = tx.current) || void 0 === xx || xx.focus(), null === (Hx = tx.current) || void 0 === Hx || Hx.select())
      }), []);
      const Qx = () => {
          (0, Sx.s)(Nx.current), xx()
        },
        mx = (xx, Hx) => {
          var Ox, rx;
          if (Yx.current === xx) return Nx.current = null !== (Ox = null === (rx = ux.current) || void 0 === rx ? void 0 : rx.outcome) && void 0 !== Ox ? Ox : "Wo", void Qx();
          Yx.current = xx, Xx(Hx)
        },
        sx = xx => "refused" === xx.outcome ? xx.message : Hx((0, Ux.e)(xx.failure)),
        nx = xx => !(xx.length >= Ex.l) && (Xx({
          kind: "error",
          message: Hx("homePage:changeNameMinLengthError", {
            length: Ex.l
          })
        }), !0),
        lx = xx => {
          var rx, Kx, hx;
          xx.toLowerCase() !== (null === (rx = null !== (Kx = null === (hx = ux.current) || void 0 === hx ? void 0 : hx.name) && void 0 !== Kx ? Kx : cx) || void 0 === rx ? void 0 : rx.toLowerCase()) ? nx(xx) || Mx((0, Ux.c)(Ox, xx), (Ox => {
            "taken" !== Ox.outcome ? "refused" !== Ox.outcome && "failed" !== Ox.outcome ? Ox.name !== xx ? (Nx.current = "suffixed", ux.current = {
              name: Ox.name,
              outcome: Nx.current
            }, dx(Ox.name), Xx({
              kind: "suffixed",
              taken: xx,
              name: Ox.name
            })) : Qx() : mx(xx, {
              kind: "error",
              message: sx(Ox)
            }) : mx(xx, {
              kind: "error",
              message: Hx("homePage:onboardingNameAllTaken")
            })
          })) : Qx()
        };
      (0, rx.useEffect)((() => {
        if (!Ix || null !== cx || !Wx.current) return;
        const xx = setTimeout((() => {
          Wx.current = !1, jx(!1), mx(Fx, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(xx)
        }
      }), [Ix, cx]), (0, rx.useEffect)((() => {
        if (null === cx) return;
        const xx = fx.current && "Wo" === Nx.current && Ox.isLoggedIn();
        fx.current = !1, Yx.current = null, "noAccount" === (null === ix || void 0 === ix ? void 0 : ix.kind) && Xx(null), xx && dx(cx), Wx.current && (Wx.current = !1, jx(!1), lx(xx ? cx : Fx))
      }), [cx]);
      const ex = "error" === (null === ix || void 0 === ix ? void 0 : ix.kind) ? ix.message : "noAccount" === (null === ix || void 0 === ix ? void 0 : ix.kind) ? Hx("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, zx.jsxs)("div", {
          className: "OnboardingNameField",
          ref: bx,
          children: [(0, zx.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Hx("general:name")
          }), null === Fx && (0, zx.jsx)(qx.c, {}), null !== Fx && (0, zx.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, zx.jsx)(Lx.b, {
              className: "OnboardingNameInput",
              ariaLabel: Hx("general:name"),
              maxLength: Ex.h,
              defaultValue: Fx,
              domRef: tx,
              forcedText: Ix ? Fx : null,
              onEnter: () => {
                var xx;
                null === (xx = tx.current) || void 0 === xx || xx.blur()
              },
              onValueChange: xx => {
                const Ox = (0, Ex.q)(xx);
                Ox !== xx && tx.current && (tx.current.value = Ox), Xx(Ox !== xx ? {
                  kind: "error",
                  message: Hx("homePage:nameCharacters")
                } : null), Ox !== Fx && (Nx.current = "changed"), ox(Ox)
              }
            }), (0, zx.jsx)(Jx.g, {
              className: "OnboardingRandomName",
              ariaLabel: Hx("homePage:onboardingRandomName"),
              disabled: Ix,
              onClick: () => {
                (() => {
                  if (Xx(null), null === cx || Ox.isLoggedIn()) return dx((0, Ex.g)()), void(Nx.current = "rolled");
                  Mx((0, Ux.k)(Ox), (xx => {
                    var Hx, rx;
                    if ("refused" === xx.outcome || "failed" === xx.outcome) return dx(Ox.getPlayerName()), Nx.current = null !== (Hx = null === (rx = ux.current) || void 0 === rx ? void 0 : rx.outcome) && void 0 !== Hx ? Hx : "Wo", void Xx({
                      kind: "error",
                      message: sx(xx)
                    });
                    Nx.current = "rolled", ux.current = {
                      name: xx.name,
                      outcome: "rolled"
                    }, dx(xx.name)
                  }))
                })()
              },
              children: (0, zx.jsx)(Px.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === ix || void 0 === ix ? void 0 : ix.kind) && (0, zx.jsx)("div", {
            className: "OnboardingNameNote",
            children: Hx("homePage:onboardingNameSuffixed", {
              taken: ix.taken,
              name: ix.name
            })
          }), null !== ex && (0, zx.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: ex
          })]
        }),
        submit: () => {
          if (!Ix && null !== Fx) {
            if (null === cx) {
              if (nx(Fx)) return;
              return Gx.current = document.activeElement === tx.current, Wx.current = !0, jx(!0), void Xx(null)
            }
            lx(Fx)
          }
        },
        busy: Ix,
        ready: null !== Fx
      }
    }

    function wx(xx) {
      return xx < 500
    }

    function Bx() {
      const xx = {
          finished: !1,
          signIn: !1
        },
        Hx = {
          press: null
        };
      return hx.NotificationProvider.showCustomPopup({
        body: Ox => (0, zx.jsx)(Zx, {
          onFinish: Hx => {
            xx.finished || ((0, Sx.l)(), Hx && (0, Sx.z)(), xx.finished = !0, xx.signIn = Hx, Ox())
          },
          doneRef: Hx
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var xx;
          null === (xx = Hx.press) || void 0 === xx || xx.call(Hx)
        },
        onClose: () => {
          xx.finished || (0, Sx.h)(), xx.signIn && (0, cx.d)()
        }
      })
    }

    function Zx(xx) {
      let {
        onFinish: Hx,
        doneRef: Ox
      } = xx;
      const {
        t: hx
      } = (0, Kx.D)(), [cx, Dx] = (0, rx.useState)(!1), ox = (0, rx.useRef)(!1), ix = Vx((() => {
        Hx(ox.current)
      })), Xx = xx => {
        ox.current = xx, Dx(xx), ix.submit()
      };
      (0, rx.useEffect)((() => {
        !ix.busy && cx && Dx(!1)
      }), [ix.busy, cx]);
      const Ix = ix.busy ? cx ? "signIn" : "done" : null,
        jx = xx => ({
          loading: Ix === xx,
          disabled: !ix.ready || null !== Ix && Ix !== xx
        }),
        Nx = ix.ready && !ix.busy ? () => {
          Xx(!1)
        } : null,
        Ax = function() {
          const xx = "one_screen_signin" === sx.e.onboarding_popup_v1 && (0, nx.isMobileApp)(),
            [Hx, Ox] = (0, rx.useState)(!1),
            Kx = (0, Tx.d)();
          (0, rx.useEffect)((() => {
            xx && (0, lx.g)().then((xx => {
              Kx.current && Ox(xx)
            }))
          }), [xx, Kx]);
          const {
            userContext: hx,
            isUserContextUpdating: cx
          } = (0, ax.b)(), [Jx, tx] = (0, rx.useState)(!cx);
          (0, rx.useEffect)((() => {
            cx || tx(!0)
          }), [cx]);
          const Dx = xx && Hx && Jx && !hx.isLoggedIn(),
            ox = (0, rx.useRef)(!1);
          return (0, rx.useEffect)((() => {
            Dx && !ox.current && (ox.current = !0, (0, Sx.y)())
          }), [Dx]), Dx
        }(),
        fx = () => {
          Xx(!0)
        };
      (0, rx.useEffect)((() => (Ox.press = Nx, () => {
        Ox.press = null
      })));
      const [Px, Wx] = (0, rx.useState)(!1), Fx = (0, tx.k)(((xx, Hx) => wx(Hx))), ux = () => {
        Wx(!Px)
      };
      return (0, rx.useEffect)((() => {
        (0, Sx.w)()
      }), []), (0, zx.jsxs)("div", {
        className: "Onboarding",
        children: [(0, zx.jsx)("div", {
          className: "OnboardingTitle",
          children: hx("homePage:onboardingTitle")
        }), (0, zx.jsxs)("div", {
          className: "OnboardingBody",
          children: [ix.field, (0, zx.jsx)(mx, {
            moreOptions: Px,
            onToggleMoreOptions: ux,
            moreOptionsBelowPresets: !Fx
          })]
        }), Ax && !Fx && (0, zx.jsx)(px, {
          ...jx("signIn"),
          onPress: fx
        }), (0, zx.jsxs)("div", {
          className: "OnboardingFooter",
          children: [Fx && (0, zx.jsx)(Yx, {
            open: Px,
            onToggle: ux
          }), Ax && Fx && (0, zx.jsx)(ex, {
            ...jx("signIn"),
            onPress: fx,
            withIcon: !0
          }), (0, zx.jsx)(Jx.l, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...jx("done"),
            onClick: () => {
              Xx(!1)
            },
            children: hx("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38744: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(2318),
      Kx = Ox(1824);
    const hx = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(xx, Hx) {
        xx !== this.userContext && this.sendHeld(), this.userContext = xx;
        for (const [rx, Kx] of Hx) this.pending.set(rx, Kx);
        if (null !== this.timer) return;
        const Ox = this.lastSentAt + 1100 - Date.now();
        Ox <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ox), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(xx) {
        const Hx = Array.from(this.pending, (xx => {
          let [Hx, Ox] = xx;
          return {
            sH: Hx,
            nH: Ox
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Kx.b.updateCosmetics(xx, Hx).catch((xx => {
          console.error("Failed to update cosmetics", xx)
        }))
      }
    };

    function cx(xx, Hx) {
      for (const [Ox, rx] of Hx) xx.setPlayerCosmetics(Ox, rx);
      if (null === rx.gameBridge.latest("connectedGame").websocketUrl) hx.save(xx, Hx);
      else
        for (const [Ox, Kx] of Hx) rx.gameBridge.send("updateMyCosmetic", {
          sH: Ox,
          nH: Kx
        })
    }
  },
  35846: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => fx,
      e: () => Sx,
      h: () => jx,
      k: () => Ix
    });
    var rx = Ox(170),
      Kx = Ox(1452),
      hx = Ox(1373),
      cx = Ox(1294),
      Jx = Ox(2073);
    const tx = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Sx(xx) {
      return tx[xx]
    }

    function Dx(xx) {
      return (0, Jx.e)(xx) ? "outdated" : xx instanceof rx.c ? 429 === xx.httpCode ? "busy" : "server" : "offline"
    }

    function ox(xx, Hx, Ox) {
      return (0, cx.postJsonWithMetricsCookiesAndJsonResponse)(`${hx.clientSideServerUrls.indexUrl}${Hx}`, Ox, {
        retries: 3
      }, xx.getMetricsCookies()).catch((xx => (console.error("Bad response from the server when trying to change name:", Hx, xx), {
        outcome: "failed",
        failure: Dx(xx)
      })))
    }

    function ix(xx) {
      return "outcome" in xx && "failed" === xx.outcome
    }

    function Xx(xx) {
      return console.error("Error when trying to get with new name from DB", xx), {
        outcome: "refused",
        message: xx
      }
    }
    async function Ix(xx) {
      const Hx = await ox(xx, "/index/name/random", {});
      return ix(Hx) ? Hx : "err" in Hx ? Xx(Hx.err) : (xx.setPlayerName(Hx.name), {
        outcome: "changed",
        name: Hx.name
      })
    }
    async function jx(xx, Hx) {
      const Ox = await ox(xx, "/index/name/update", {
        name: Hx
      });
      return ix(Ox) ? Ox : "err" in Ox ? Xx(Ox.err) : Ox.nameExists ? {
        outcome: "taken"
      } : (xx.setPlayerName(Hx), {
        outcome: "changed",
        name: Hx
      })
    }

    function Nx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const rx = 1 === Hx ? 1 : 10 ** (Hx - 1),
        hx = String(rx + Math.floor(Ox() * (10 ** Hx - rx)));
      return `${xx.slice(0,Kx.h-Hx)}${hx}`
    }
    const Ax = [1, 2, 3, 4];
    async function fx(xx, Hx) {
      const Ox = await jx(xx, Hx);
      if ("taken" !== Ox.outcome) return Ox;
      for (const rx of Ax) {
        const Ox = Nx(Hx, rx),
          Kx = await jx(xx, Ox);
        if ("taken" !== Kx.outcome) return Kx
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);