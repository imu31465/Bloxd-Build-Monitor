export const id = 133;
export const ids = [133];
export const modules = {
  39658: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(74),
      bx = gx(6160),
      Fx = gx(1526);

    function fx(xx) {
      let {
        locked: px,
        children: gx
      } = xx;
      const Zx = (0, Ux.useRef)(null),
        fx = (0, bx.f)(Zx, "y");
      return (0, Fx.jsx)("div", {
        ref: Zx,
        className: Px()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: fx.before,
          CreateCustomLobbyBodyMoreBelow: fx.after
        }),
        "data-pad-ignore": px || void 0,
        children: gx
      })
    }
  },
  39880: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      showFirstWorldSetupPopup: () => Ix
    });
    gx(6974), gx(39648);
    var Zx = gx(6198),
      Px = gx(74),
      Ux = gx(6167),
      bx = gx(1429),
      Fx = gx(1648),
      fx = gx(39658),
      zx = gx(1693),
      kx = gx(6980),
      sx = gx(1770),
      ax = gx(2725),
      wx = gx(39654),
      Nx = gx(6192),
      lx = gx(1526);

    function Ix(xx) {
      const px = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      Fx.NotificationProvider.showCustomPopup({
        body: gx => (0, lx.jsx)(cx, {
          flow: px,
          close: gx,
          ...xx
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          px.requestClose("x")
        },
        dismiss: () => {
          px.requestClose("back")
        },
        onClose: () => {
          px.closed = !0, px.requested || (0, Nx.m)("none")
        }
      })
    }

    function cx(xx) {
      let {
        flow: px,
        close: gx,
        onCreating: Fx,
        onCreated: Ix,
        onFailedClosed: cx,
        join: vx
      } = xx;
      const {
        t: dx
      } = (0, bx.D)(), [Yx, qx] = (0, Px.useState)(Zx.B), [hx, nx] = (0, Px.useState)(!1), [ox, Lx] = (0, Px.useState)(!1), [Tx, Cx] = (0, Px.useState)(""), Hx = (0, Px.useRef)(performance.now()), Bx = (0, ax.c)();
      (0, Px.useEffect)((() => {
        (0, Nx.t)()
      }), []);
      const ex = () => (performance.now() - Hx.current) / 1e3,
        Xx = xx => ({
          isEnabled: () => Yx.plugins[xx],
          pT: px => {
            (0, Nx.p)({
              plugin: xx,
              enabled: px
            }), qx({
              ...Yx,
              plugins: {
                ...Yx.plugins,
                [xx]: px
              }
            })
          }
        }),
        yx = xx => {
          (0, Nx.h)(xx, ex()), px.requested = !0, Lx(!0), Fx(!0), Cx(""), (0, Nx.q)(Yx), Ux.b.createPersonalWorld(Yx).then((xx => {
            Fx(!1);
            const Zx = Ix(xx);
            !px.closed && Bx.current ? (gx(), vx(xx)) : Zx || (0, Nx.m)("gs")
          }), (xx => {
            if (console.error("Failed to create personal world:", xx), Fx(!1), px.requested = !1, px.closed || !Bx.current) return (0, Nx.m)("none"), void cx(xx);
            Cx(xx.message), Lx(!1)
          }))
        };
      (0, Px.useLayoutEffect)((() => {
        px.requestClose = xx => {
          if (px.requested || Tx) return (0, Nx.h)(xx, ex()), void gx();
          yx(xx)
        }
      }));
      const Dx = (0, Nx.g)(Yx, dx);
      return (0, lx.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, lx.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, lx.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: dx("homePage:myWorld")
          })
        }), (0, lx.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, lx.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: Dx
          }), (0, lx.jsx)(sx.p, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: ox,
            onClick: () => {
              yx("play")
            },
            children: dx("general:play")
          }), Tx && (0, lx.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Tx
          }), (0, lx.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": hx,
            disabled: ox,
            onClick: () => {
              hx || (0, Nx.j)(), nx(!hx)
            },
            children: [dx("general:customize"), (0, lx.jsx)(zx.b, {
              name: hx ? "caret-up" : "caret-down"
            })]
          })]
        }), hx && (0, lx.jsx)(fx.c, {
          locked: ox,
          children: (0, lx.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, lx.jsx)(wx.b, {
              value: Yx.defaultGamemode,
              onChange: xx => {
                (0, Zx.D)(xx) && xx !== Yx.defaultGamemode && ((0, Nx.p)({
                  defaultGamemode: xx
                }), qx({
                  ...Yx,
                  defaultGamemode: xx
                }))
              },
              showAll: !1,
              disabled: ox
            }), (0, lx.jsx)(wx.e, {
              mapTypes: Zx.l,
              value: Yx.mapType,
              onChange: xx => {
                (0, Zx.E)(xx) && xx !== Yx.mapType && ((0, Nx.p)({
                  mapType: xx
                }), qx({
                  ...Yx,
                  mapType: xx
                }))
              },
              showAll: !1,
              disabled: ox
            }), (0, lx.jsx)(kx.d, {
              callbacks: {
                dayNight: Xx("dayNight"),
                fallDamage: Xx("fallDamage"),
                survivalGuns: Xx("survivalGuns")
              },
              disabled: ox,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  6980: (xx, px, gx) => {
    gx.d(px, {
      d: () => zx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(6198),
      bx = gx(1429),
      Fx = gx(1526);
    const fx = [...Ux.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function zx(xx) {
      const {
        disabled: px,
        hideWrapper: gx
      } = xx, {
        t: Zx
      } = (0, bx.D)(), zx = xx.advancedMode ? fx.map((px => [px, xx.callbacks[px]])) : Ux.p.map((px => [px, xx.callbacks[px]])), sx = (0, Fx.jsx)("div", {
        className: Px()("PluginsGrid", {
          SectionBody: !gx
        }),
        children: zx.map((xx => {
          let [gx, Zx] = xx;
          return (0, Fx.jsx)(kx, {
            plugin: gx,
            callbacks: Zx,
            disabled: px
          }, gx)
        }))
      });
      return gx ? sx : (0, Fx.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Fx.jsx)("div", {
          className: "SectionTitle",
          children: Zx("worldBuilder:pluginsSection")
        }), sx]
      })
    }

    function kx(xx) {
      let {
        plugin: px,
        callbacks: {
          isEnabled: gx,
          pT: Zx
        },
        disabled: Ux
      } = xx;
      const {
        t: fx
      } = (0, bx.D)(), zx = gx();
      return (0, Fx.jsxs)("div", {
        className: Px()("PluginCard", {
          PluginCardEnabled: zx,
          PluginCardDisabledForm: Ux
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Ux || void 0,
        onClick: () => {
          Ux || Zx(!zx)
        },
        children: [(0, Fx.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Fx.jsx)("img", {
            src: `/textures/games/classic/customGames/${px}.png`,
            alt: px
          })
        }), (0, Fx.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Fx.jsx)("div", {
            className: "PluginCardTitle",
            children: fx(sx[px])
          }), (0, Fx.jsx)("div", {
            className: "PluginCardDescription",
            children: fx(ax[px])
          })]
        }), (0, Fx.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: fx(zx ? "general:on" : "general:off")
        })]
      })
    }
    const sx = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      ax = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39654: (xx, px, gx) => {
    gx.d(px, {
      b: () => zx,
      e: () => kx
    });
    gx(74);
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(6198),
      bx = gx(475),
      Fx = gx(1429),
      fx = gx(1526);

    function zx(xx) {
      let {
        value: px,
        onChange: gx,
        showAll: Zx,
        disabled: zx = !1
      } = xx;
      const {
        t: kx
      } = (0, Fx.D)();
      return (0, fx.jsxs)("div", {
        className: Px()("BloxdForm GamemodeForm", {
          BasicOptions: !Zx
        }),
        children: [(0, fx.jsx)("div", {
          className: "SectionTitle",
          children: kx("classic:defaultGamemode")
        }), (0, fx.jsx)("div", {
          className: "SectionBody",
          children: Ux.J.map((xx => Zx || (0, Ux.D)(xx) ? (0, fx.jsx)("button", {
            type: "button",
            className: Px()("WorldGamemode", {
              Selected: px === xx
            }),
            disabled: zx,
            onClick: () => {
              gx(xx)
            },
            style: {
              "--background-image": `url(${bx.n[xx]})`
            },
            children: bx.m[xx]
          }, xx) : null))
        })]
      })
    }

    function kx(xx) {
      let {
        mapTypes: px,
        value: gx,
        onChange: Zx,
        showAll: zx,
        disabled: kx = !1,
        children: sx
      } = xx;
      const {
        t: ax
      } = (0, Fx.D)();
      return (0, fx.jsxs)("div", {
        className: Px()("BloxdForm MapTypeForm", {
          BasicOptions: !zx
        }),
        children: [(0, fx.jsx)("div", {
          className: "SectionTitle",
          children: ax("customLobby:mapType")
        }), (0, fx.jsx)("div", {
          className: "SectionBody",
          children: px.map((xx => zx || (0, Ux.E)(xx) ? (0, fx.jsx)("button", {
            type: "button",
            className: Px()("MapType", {
              Selected: gx === xx
            }),
            disabled: kx,
            onClick: () => {
              Zx(xx)
            },
            style: {
              "--background-image": `url(${bx.j[xx]})`
            },
            children: bx.g[xx]
          }, xx) : null))
        }), sx]
      })
    }
  },
  6974: () => {},
  39648: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);