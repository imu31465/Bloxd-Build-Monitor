export const id = 122;
export const ids = [122];
export const modules = {
  38711: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(64),
      cx = Ox(5664),
      Jx = Ox(1484);

    function tx(xx) {
      let {
        locked: Hx,
        children: Ox
      } = xx;
      const rx = (0, hx.useRef)(null),
        tx = (0, cx.d)(rx, "y");
      return (0, Jx.jsx)("div", {
        ref: rx,
        className: Kx()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: tx.before,
          CreateCustomLobbyBodyMoreBelow: tx.after
        }),
        "data-pad-ignore": Hx || void 0,
        children: Ox
      })
    }
  },
  38890: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      showFirstWorldSetupPopup: () => jx
    });
    Ox(6115), Ox(38699);
    var rx = Ox(5712),
      Kx = Ox(64),
      hx = Ox(5676),
      cx = Ox(1360),
      Jx = Ox(1662),
      tx = Ox(38711),
      Sx = Ox(6122),
      Dx = Ox(1778),
      ox = Ox(5068),
      ix = Ox(38709),
      Xx = Ox(5706),
      Ix = Ox(1484);

    function jx(xx) {
      const Hx = {
        requested: !1,
        closed: !1
      };
      Jx.NotificationProvider.showCustomPopup({
        body: Ox => (0, Ix.jsx)(Nx, {
          flow: Hx,
          close: Ox,
          ...xx
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Hx.closed = !0, Hx.requested || (0, Xx.f)()
        }
      })
    }

    function Nx(xx) {
      let {
        flow: Hx,
        close: Ox,
        onCreating: Jx,
        onCreated: jx,
        onFailedClosed: Nx,
        join: Ax
      } = xx;
      const {
        t: fx
      } = (0, cx.D)(), [Tx, ax] = (0, Kx.useState)(rx.s), [Px, zx] = (0, Kx.useState)(!1), [Wx, Yx] = (0, Kx.useState)(""), Fx = (0, ox.d)();
      (0, Kx.useEffect)((() => {
        (0, Xx.q)()
      }), []);
      const ux = xx => ({
        isEnabled: () => Tx.plugins[xx],
        aY: Hx => {
          (0, Xx.j)({
            plugin: xx,
            enabled: Hx
          }), ax({
            ...Tx,
            plugins: {
              ...Tx.plugins,
              [xx]: Hx
            }
          })
        }
      });
      return (0, Ix.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Ix.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Ix.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: fx("homePage:myWorld")
          })
        }), (0, Ix.jsx)(tx.e, {
          locked: Px,
          children: (0, Ix.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Ix.jsx)(ix.c, {
              value: Tx.defaultGamemode,
              onChange: xx => {
                (0, rx.u)(xx) && xx !== Tx.defaultGamemode && ((0, Xx.j)({
                  defaultGamemode: xx
                }), ax({
                  ...Tx,
                  defaultGamemode: xx
                }))
              },
              showAll: !1,
              disabled: Px
            }), (0, Ix.jsx)(ix.g, {
              mapTypes: rx.g,
              value: Tx.mapType,
              onChange: xx => {
                (0, rx.y)(xx) && xx !== Tx.mapType && ((0, Xx.j)({
                  mapType: xx
                }), ax({
                  ...Tx,
                  mapType: xx
                }))
              },
              showAll: !1,
              disabled: Px
            }), (0, Ix.jsx)(Sx.e, {
              callbacks: {
                dayNight: ux("dayNight"),
                fallDamage: ux("fallDamage"),
                survivalGuns: ux("survivalGuns")
              },
              disabled: Px,
              advancedMode: !1
            })]
          })
        }), (0, Ix.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Ix.jsx)(Dx.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Px,
            onClick: () => {
              Hx.requested = !0, zx(!0), Jx(!0), Yx(""), (0, Xx.m)(Tx), hx.d.createPersonalWorld(Tx).then((xx => {
                Jx(!1);
                const rx = jx(xx);
                !Hx.closed && Fx.current ? (Ox(), Ax(xx)) : rx || (0, Xx.f)()
              }), (xx => {
                if (console.error("Failed to create personal world:", xx), Jx(!1), Hx.requested = !1, Hx.closed || !Fx.current) return (0, Xx.f)(), void Nx(xx);
                Yx(xx.message), zx(!1)
              }))
            },
            children: fx("general:play")
          }), Wx && (0, Ix.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Wx
          })]
        })]
      })
    }
  },
  6122: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Sx
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(5712),
      cx = Ox(1360),
      Jx = Ox(1484);
    const tx = [...hx.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Sx(xx) {
      const {
        disabled: Hx,
        hideWrapper: Ox
      } = xx, {
        t: rx
      } = (0, cx.D)(), Sx = xx.advancedMode ? tx.map((Hx => [Hx, xx.callbacks[Hx]])) : hx.h.map((Hx => [Hx, xx.callbacks[Hx]])), ox = (0, Jx.jsx)("div", {
        className: Kx()("PluginsGrid", {
          SectionBody: !Ox
        }),
        children: Sx.map((xx => {
          let [Ox, rx] = xx;
          return (0, Jx.jsx)(Dx, {
            plugin: Ox,
            callbacks: rx,
            disabled: Hx
          }, Ox)
        }))
      });
      return Ox ? ox : (0, Jx.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Jx.jsx)("div", {
          className: "SectionTitle",
          children: rx("worldBuilder:pluginsSection")
        }), ox]
      })
    }

    function Dx(xx) {
      let {
        plugin: Hx,
        callbacks: {
          isEnabled: Ox,
          aY: rx
        },
        disabled: hx
      } = xx;
      const {
        t: tx
      } = (0, cx.D)(), Sx = Ox();
      return (0, Jx.jsxs)("div", {
        className: Kx()("PluginCard", {
          PluginCardEnabled: Sx,
          PluginCardDisabledForm: hx
        }),
        "data-pad-focusable": !0,
        "aria-disabled": hx || void 0,
        onClick: () => {
          hx || rx(!Sx)
        },
        children: [(0, Jx.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Jx.jsx)("img", {
            src: `/textures/games/classic/customGames/${Hx}.png`,
            alt: Hx
          })
        }), (0, Jx.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Jx.jsx)("div", {
            className: "PluginCardTitle",
            children: tx(ox[Hx])
          }), (0, Jx.jsx)("div", {
            className: "PluginCardDescription",
            children: tx(ix[Hx])
          })]
        }), (0, Jx.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: tx(Sx ? "general:on" : "general:off")
        })]
      })
    }
    const ox = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      ix = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38709: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      g: () => Dx
    });
    Ox(64);
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(5712),
      cx = Ox(390),
      Jx = Ox(1360),
      tx = Ox(1484);

    function Sx(xx) {
      let {
        value: Hx,
        onChange: Ox,
        showAll: rx,
        disabled: Sx = !1
      } = xx;
      const {
        t: Dx
      } = (0, Jx.D)();
      return (0, tx.jsxs)("div", {
        className: Kx()("BloxdForm GamemodeForm", {
          BasicOptions: !rx
        }),
        children: [(0, tx.jsx)("div", {
          className: "SectionTitle",
          children: Dx("classic:defaultGamemode")
        }), (0, tx.jsx)("div", {
          className: "SectionBody",
          children: hx.C.map((xx => rx || (0, hx.u)(xx) ? (0, tx.jsx)("button", {
            type: "button",
            className: Kx()("WorldGamemode", {
              Selected: Hx === xx
            }),
            disabled: Sx,
            onClick: () => {
              Ox(xx)
            },
            style: {
              "--background-image": `url(${cx.u[xx]})`
            },
            children: cx.s[xx]
          }, xx) : null))
        })]
      })
    }

    function Dx(xx) {
      let {
        mapTypes: Hx,
        value: Ox,
        onChange: rx,
        showAll: Sx,
        disabled: Dx = !1,
        children: ox
      } = xx;
      const {
        t: ix
      } = (0, Jx.D)();
      return (0, tx.jsxs)("div", {
        className: Kx()("BloxdForm MapTypeForm", {
          BasicOptions: !Sx
        }),
        children: [(0, tx.jsx)("div", {
          className: "SectionTitle",
          children: ix("customLobby:mapType")
        }), (0, tx.jsx)("div", {
          className: "SectionBody",
          children: Hx.map((xx => Sx || (0, hx.y)(xx) ? (0, tx.jsx)("button", {
            type: "button",
            className: Kx()("MapType", {
              Selected: Ox === xx
            }),
            disabled: Dx,
            onClick: () => {
              rx(xx)
            },
            style: {
              "--background-image": `url(${cx.j[xx]})`
            },
            children: cx.g[xx]
          }, xx) : null))
        }), ox]
      })
    }
  },
  6115: () => {},
  38699: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);