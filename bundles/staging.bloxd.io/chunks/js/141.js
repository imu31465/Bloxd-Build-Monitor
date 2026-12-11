export const id = 141;
export const ids = [141];
export const modules = {
  37189: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(76),
      Bx = Hx(6476),
      ox = Hx(1482);

    function fx(xx) {
      let {
        locked: Ex,
        children: Hx
      } = xx;
      const Kx = (0, vx.useRef)(null),
        fx = (0, Bx.h)(Kx, "y");
      return (0, ox.jsx)("div", {
        ref: Kx,
        className: rx()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: fx.before,
          CreateCustomLobbyBodyMoreBelow: fx.after
        }),
        "data-pad-ignore": Ex || void 0,
        children: Hx
      })
    }
  },
  40380: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      showFirstWorldSetupPopup: () => Sx
    });
    Hx(7314), Hx(37169);
    var Kx = Hx(6524),
      rx = Hx(76),
      vx = Hx(2837),
      Bx = Hx(1391),
      ox = Hx(1662),
      fx = Hx(37189),
      cx = Hx(1700),
      Tx = Hx(7323),
      px = Hx(1772),
      hx = Hx(1505),
      Px = Hx(2764),
      Zx = Hx(37183),
      jx = Hx(6521),
      Yx = Hx(1482);

    function Sx(xx) {
      const Ex = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      ox.NotificationProvider.showCustomPopup({
        body: Hx => (0, Yx.jsx)(dx, {
          flow: Ex,
          close: Hx,
          ...xx
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          Ex.requestClose("x")
        },
        dismiss: () => {
          Ex.requestClose("back")
        },
        onClose: () => {
          Ex.closed = !0, Ex.requested || (0, jx.l)("none")
        }
      })
    }

    function dx(xx) {
      let {
        flow: Ex,
        close: Hx,
        onCreating: ox,
        onCreated: Sx,
        onFailedClosed: dx,
        join: Gx
      } = xx;
      const {
        t: ux
      } = (0, Bx.J)(), [ax, Rx] = (0, rx.useState)(Kx.A), [tx, Ax] = (0, rx.useState)(!1), [bx, Qx] = (0, rx.useState)(!1), [nx, wx] = (0, rx.useState)(""), Dx = (0, rx.useRef)(performance.now()), Fx = (0, Px.b)();
      (0, rx.useEffect)((() => {
        (0, jx.q)()
      }), []);
      const Xx = () => (performance.now() - Dx.current) / 1e3,
        qx = xx => ({
          isEnabled: () => ax.plugins[xx],
          JQ: Ex => {
            (0, jx.m)({
              plugin: xx,
              enabled: Ex
            }), Rx({
              ...ax,
              plugins: {
                ...ax.plugins,
                [xx]: Ex
              }
            })
          }
        }),
        gx = xx => {
          (0, jx.i)(xx, Xx()), Ex.requested = !0, Qx(!0), ox(!0), wx(""), (0, jx.o)(ax), vx.c.createPersonalWorld(ax).then((xx => {
            ox(!1);
            const Kx = Sx(xx);
            !Ex.closed && Fx.current ? (Hx(), Gx(xx)) : Kx || (0, jx.l)("Ap")
          }), (xx => {
            if (console.error("Failed to create personal world:", xx), ox(!1), Ex.requested = !1, Ex.closed || !Fx.current) return (0, jx.l)("none"), void dx(xx);
            wx(xx.message), Qx(!1)
          }))
        };
      (0, rx.useLayoutEffect)((() => {
        Ex.requestClose = xx => {
          if (Ex.requested || nx) return (0, jx.i)(xx, Xx()), void Hx();
          gx(xx)
        }
      }));
      const Vx = (0, jx.g)(ax, ux);
      return (0, Yx.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, Yx.jsx)(hx.e, {
          children: ux("homePage:myWorld")
        }), (0, Yx.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, Yx.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: Vx
          }), (0, Yx.jsx)(px.m, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: bx,
            onClick: () => {
              gx("play")
            },
            children: ux("general:play")
          }), nx && (0, Yx.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: nx
          }), (0, Yx.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": tx,
            disabled: bx,
            onClick: () => {
              tx || (0, jx.k)(), Ax(!tx)
            },
            children: [ux("general:customize"), (0, Yx.jsx)(cx.c, {
              name: tx ? "caret-up" : "caret-down"
            })]
          })]
        }), tx && (0, Yx.jsx)(fx.e, {
          locked: bx,
          children: (0, Yx.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Yx.jsx)(Zx.d, {
              value: ax.defaultGamemode,
              onChange: xx => {
                (0, Kx.B)(xx) && xx !== ax.defaultGamemode && ((0, jx.m)({
                  defaultGamemode: xx
                }), Rx({
                  ...ax,
                  defaultGamemode: xx
                }))
              },
              showAll: !1,
              disabled: bx
            }), (0, Yx.jsx)(Zx.g, {
              mapTypes: Kx.j,
              value: ax.mapType,
              onChange: xx => {
                (0, Kx.C)(xx) && xx !== ax.mapType && ((0, jx.m)({
                  mapType: xx
                }), Rx({
                  ...ax,
                  mapType: xx
                }))
              },
              showAll: !1,
              disabled: bx
            }), (0, Yx.jsx)(Tx.b, {
              callbacks: {
                dayNight: qx("dayNight"),
                fallDamage: qx("fallDamage"),
                survivalGuns: qx("survivalGuns")
              },
              disabled: bx,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  7323: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(6524),
      Bx = Hx(1391),
      ox = Hx(1475),
      fx = Hx(1482);
    const cx = [...vx.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Tx(xx) {
      const {
        disabled: Ex,
        hideWrapper: Hx
      } = xx, {
        t: Kx
      } = (0, Bx.J)(), rx = (xx.advancedMode ? cx.map((Ex => [Ex, xx.callbacks[Ex]])) : vx.l.map((Ex => [Ex, xx.callbacks[Ex]]))).map((xx => {
        let [Hx, Kx] = xx;
        return (0, fx.jsx)(px, {
          plugin: Hx,
          callbacks: Kx,
          disabled: Ex
        }, Hx)
      }));
      return Hx ? (0, fx.jsx)("div", {
        className: "PluginsGrid",
        children: rx
      }) : (0, fx.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, fx.jsx)("div", {
          className: "SectionTitle",
          children: Kx("worldBuilder:pluginsSection")
        }), (0, fx.jsx)(ox.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: rx
        })]
      })
    }

    function px(xx) {
      let {
        plugin: Ex,
        callbacks: {
          isEnabled: Hx,
          JQ: Kx
        },
        disabled: vx
      } = xx;
      const {
        t: cx
      } = (0, Bx.J)(), Tx = Hx();
      return (0, fx.jsxs)(ox.b, {
        level: 2,
        className: rx()("PluginCard", {
          PluginCardEnabled: Tx,
          PluginCardDisabledForm: vx
        }),
        "data-pad-focusable": !0,
        "aria-disabled": vx || void 0,
        onClick: () => {
          vx || Kx(!Tx)
        },
        children: [(0, fx.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, fx.jsx)("img", {
            src: `/textures/games/classic/customGames/${Ex}.png`,
            alt: Ex
          })
        }), (0, fx.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, fx.jsx)("div", {
            className: "PluginCardTitle",
            children: cx(hx[Ex])
          }), (0, fx.jsx)("div", {
            className: "PluginCardDescription",
            children: cx(Px[Ex])
          })]
        }), (0, fx.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: cx(Tx ? "general:on" : "general:off")
        })]
      })
    }
    const hx = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Px = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37183: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx,
      g: () => px
    });
    var Kx = Hx(1475),
      rx = (Hx(76), Hx(1311)),
      vx = Hx.n(rx),
      Bx = Hx(6524),
      ox = Hx(452),
      fx = Hx(1391),
      cx = Hx(1482);

    function Tx(xx) {
      let {
        value: Ex,
        onChange: Hx,
        showAll: rx,
        disabled: Tx = !1
      } = xx;
      const {
        t: px
      } = (0, fx.J)();
      return (0, cx.jsxs)("div", {
        className: vx()("BloxdForm GamemodeForm", {
          BasicOptions: !rx
        }),
        children: [(0, cx.jsx)("div", {
          className: "SectionTitle",
          children: px("classic:defaultGamemode")
        }), (0, cx.jsx)(Kx.b, {
          level: 2,
          className: "SectionBody",
          children: Bx.H.map((xx => rx || (0, Bx.B)(xx) ? (0, cx.jsx)("button", {
            type: "button",
            className: vx()("WorldGamemode", {
              Selected: Ex === xx
            }),
            disabled: Tx,
            onClick: () => {
              Hx(xx)
            },
            style: {
              "--background-image": `url(${ox.q[xx]})`
            },
            children: ox.p[xx]
          }, xx) : null))
        })]
      })
    }

    function px(xx) {
      let {
        mapTypes: Ex,
        value: Hx,
        onChange: rx,
        showAll: Tx,
        disabled: px = !1,
        children: hx
      } = xx;
      const {
        t: Px
      } = (0, fx.J)();
      return (0, cx.jsxs)("div", {
        className: vx()("BloxdForm MapTypeForm", {
          BasicOptions: !Tx
        }),
        children: [(0, cx.jsx)("div", {
          className: "SectionTitle",
          children: Px("customLobby:mapType")
        }), (0, cx.jsx)(Kx.b, {
          level: 2,
          className: "SectionBody",
          children: Ex.map((xx => Tx || (0, Bx.C)(xx) ? (0, cx.jsx)("button", {
            type: "button",
            className: vx()("MapType", {
              Selected: Hx === xx
            }),
            disabled: px,
            onClick: () => {
              rx(xx)
            },
            style: {
              "--background-image": `url(${ox.h[xx]})`
            },
            children: ox.g[xx]
          }, xx) : null))
        }), hx]
      })
    }
  },
  7314: () => {},
  37169: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);