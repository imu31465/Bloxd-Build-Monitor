export const id = 140;
export const ids = [140];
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
  40376: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      showFirstWorldSetupV2Popup: () => Yx
    });
    Hx(7314), Hx(37169);
    var Kx = Hx(6524),
      rx = Hx(76),
      vx = Hx(2837),
      Bx = Hx(1391),
      ox = Hx(1662),
      fx = Hx(37189),
      cx = Hx(7323),
      Tx = Hx(1772),
      px = Hx(1505),
      hx = Hx(2764),
      Px = Hx(37183),
      Zx = Hx(6521),
      jx = Hx(1482);

    function Yx(xx) {
      const Ex = {
        requested: !1,
        closed: !1
      };
      ox.NotificationProvider.showCustomPopup({
        body: Hx => (0, jx.jsx)(Sx, {
          flow: Ex,
          close: Hx,
          ...xx
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Ex.closed = !0, Ex.requested || (0, Zx.l)("none")
        }
      })
    }

    function Sx(xx) {
      let {
        flow: Ex,
        close: Hx,
        onCreating: ox,
        onCreated: Yx,
        onFailedClosed: Sx,
        join: dx
      } = xx;
      const {
        t: Gx
      } = (0, Bx.J)(), [ux, ax] = (0, rx.useState)(Kx.A), [Rx, tx] = (0, rx.useState)(!1), [Ax, bx] = (0, rx.useState)(""), Qx = (0, hx.b)();
      (0, rx.useEffect)((() => {
        (0, Zx.q)()
      }), []);
      const nx = xx => ({
        isEnabled: () => ux.plugins[xx],
        JQ: Ex => {
          (0, Zx.m)({
            plugin: xx,
            enabled: Ex
          }), ax({
            ...ux,
            plugins: {
              ...ux.plugins,
              [xx]: Ex
            }
          })
        }
      });
      return (0, jx.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, jx.jsx)(px.e, {
          children: Gx("homePage:myWorld")
        }), (0, jx.jsx)(fx.e, {
          locked: Rx,
          children: (0, jx.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, jx.jsx)(Px.d, {
              value: ux.defaultGamemode,
              onChange: xx => {
                (0, Kx.B)(xx) && xx !== ux.defaultGamemode && ((0, Zx.m)({
                  defaultGamemode: xx
                }), ax({
                  ...ux,
                  defaultGamemode: xx
                }))
              },
              showAll: !1,
              disabled: Rx
            }), (0, jx.jsx)(Px.g, {
              mapTypes: Kx.j,
              value: ux.mapType,
              onChange: xx => {
                (0, Kx.C)(xx) && xx !== ux.mapType && ((0, Zx.m)({
                  mapType: xx
                }), ax({
                  ...ux,
                  mapType: xx
                }))
              },
              showAll: !1,
              disabled: Rx
            }), (0, jx.jsx)(cx.b, {
              callbacks: {
                dayNight: nx("dayNight"),
                fallDamage: nx("fallDamage"),
                survivalGuns: nx("survivalGuns")
              },
              disabled: Rx,
              advancedMode: !1
            })]
          })
        }), (0, jx.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, jx.jsx)(Tx.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Rx,
            onClick: () => {
              Ex.requested = !0, tx(!0), ox(!0), bx(""), (0, Zx.o)(ux), vx.c.createPersonalWorld(ux).then((xx => {
                ox(!1);
                const Kx = Yx(xx);
                !Ex.closed && Qx.current ? (Hx(), dx(xx)) : Kx || (0, Zx.l)("Ap")
              }), (xx => {
                if (console.error("Failed to create personal world:", xx), ox(!1), Ex.requested = !1, Ex.closed || !Qx.current) return (0, Zx.l)("none"), void Sx(xx);
                bx(xx.message), tx(!1)
              }))
            },
            children: Gx("general:play")
          }), Ax && (0, jx.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Ax
          })]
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