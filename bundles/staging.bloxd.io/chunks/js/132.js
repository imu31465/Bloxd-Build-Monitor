export const id = 132;
export const ids = [132];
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
  39877: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      showFirstWorldSetupV2Popup: () => lx
    });
    gx(6974), gx(39648);
    var Zx = gx(6198),
      Px = gx(74),
      Ux = gx(6167),
      bx = gx(1429),
      Fx = gx(1648),
      fx = gx(39658),
      zx = gx(6980),
      kx = gx(1770),
      sx = gx(2725),
      ax = gx(39654),
      wx = gx(6192),
      Nx = gx(1526);

    function lx(xx) {
      const px = {
        requested: !1,
        closed: !1
      };
      Fx.NotificationProvider.showCustomPopup({
        body: gx => (0, Nx.jsx)(Ix, {
          flow: px,
          close: gx,
          ...xx
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          px.closed = !0, px.requested || (0, wx.m)("none")
        }
      })
    }

    function Ix(xx) {
      let {
        flow: px,
        close: gx,
        onCreating: Fx,
        onCreated: lx,
        onFailedClosed: Ix,
        join: cx
      } = xx;
      const {
        t: vx
      } = (0, bx.D)(), [dx, Yx] = (0, Px.useState)(Zx.B), [qx, hx] = (0, Px.useState)(!1), [nx, ox] = (0, Px.useState)(""), Lx = (0, sx.c)();
      (0, Px.useEffect)((() => {
        (0, wx.t)()
      }), []);
      const Tx = xx => ({
        isEnabled: () => dx.plugins[xx],
        pT: px => {
          (0, wx.p)({
            plugin: xx,
            enabled: px
          }), Yx({
            ...dx,
            plugins: {
              ...dx.plugins,
              [xx]: px
            }
          })
        }
      });
      return (0, Nx.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Nx.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Nx.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: vx("homePage:myWorld")
          })
        }), (0, Nx.jsx)(fx.c, {
          locked: qx,
          children: (0, Nx.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Nx.jsx)(ax.b, {
              value: dx.defaultGamemode,
              onChange: xx => {
                (0, Zx.D)(xx) && xx !== dx.defaultGamemode && ((0, wx.p)({
                  defaultGamemode: xx
                }), Yx({
                  ...dx,
                  defaultGamemode: xx
                }))
              },
              showAll: !1,
              disabled: qx
            }), (0, Nx.jsx)(ax.e, {
              mapTypes: Zx.l,
              value: dx.mapType,
              onChange: xx => {
                (0, Zx.E)(xx) && xx !== dx.mapType && ((0, wx.p)({
                  mapType: xx
                }), Yx({
                  ...dx,
                  mapType: xx
                }))
              },
              showAll: !1,
              disabled: qx
            }), (0, Nx.jsx)(zx.d, {
              callbacks: {
                dayNight: Tx("dayNight"),
                fallDamage: Tx("fallDamage"),
                survivalGuns: Tx("survivalGuns")
              },
              disabled: qx,
              advancedMode: !1
            })]
          })
        }), (0, Nx.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Nx.jsx)(kx.p, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: qx,
            onClick: () => {
              px.requested = !0, hx(!0), Fx(!0), ox(""), (0, wx.q)(dx), Ux.b.createPersonalWorld(dx).then((xx => {
                Fx(!1);
                const Zx = lx(xx);
                !px.closed && Lx.current ? (gx(), cx(xx)) : Zx || (0, wx.m)("gs")
              }), (xx => {
                if (console.error("Failed to create personal world:", xx), Fx(!1), px.requested = !1, px.closed || !Lx.current) return (0, wx.m)("none"), void Ix(xx);
                ox(xx.message), hx(!1)
              }))
            },
            children: vx("general:play")
          }), nx && (0, Nx.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: nx
          })]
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