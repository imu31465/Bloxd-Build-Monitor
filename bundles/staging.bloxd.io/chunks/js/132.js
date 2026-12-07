export const id = 132;
export const ids = [132];
export const modules = {
  39615: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(73),
      Sb = Qb(6157),
      rb = Qb(1569);

    function fb(bb) {
      let {
        locked: Lb,
        children: Qb
      } = bb;
      const Yb = (0, Hb.useRef)(null),
        fb = (0, Sb.i)(Yb, "y");
      return (0, rb.jsx)("div", {
        ref: Yb,
        className: Vb()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: fb.before,
          CreateCustomLobbyBodyMoreBelow: fb.after
        }),
        "data-pad-ignore": Lb || void 0,
        children: Qb
      })
    }
  },
  39881: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      showFirstWorldSetupV2Popup: () => Tb
    });
    Qb(6950), Qb(39596);
    var Yb = Qb(6206),
      Vb = Qb(73),
      Hb = Qb(6168),
      Sb = Qb(1477),
      rb = Qb(1694),
      fb = Qb(39615),
      mb = Qb(6959),
      Ab = Qb(1811),
      Fb = Qb(2713),
      wb = Qb(39607),
      Xb = Qb(6198),
      Gb = Qb(1569);

    function Tb(bb) {
      const Lb = {
        requested: !1,
        closed: !1
      };
      rb.NotificationProvider.showCustomPopup({
        body: Qb => (0, Gb.jsx)(kb, {
          flow: Lb,
          close: Qb,
          ...bb
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Lb.closed = !0, Lb.requested || (0, Xb.o)("none")
        }
      })
    }

    function kb(bb) {
      let {
        flow: Lb,
        close: Qb,
        onCreating: rb,
        onCreated: Tb,
        onFailedClosed: kb,
        join: ib
      } = bb;
      const {
        t: ab
      } = (0, Sb.F)(), [lb, Nb] = (0, Vb.useState)(Yb.s), [sb, xb] = (0, Vb.useState)(!1), [zb, Pb] = (0, Vb.useState)(""), gb = (0, Fb.e)();
      (0, Vb.useEffect)((() => {
        (0, Xb.w)()
      }), []);
      const Jb = bb => ({
        isEnabled: () => lb.plugins[bb],
        NK: Lb => {
          (0, Xb.s)({
            plugin: bb,
            enabled: Lb
          }), Nb({
            ...lb,
            plugins: {
              ...lb.plugins,
              [bb]: Lb
            }
          })
        }
      });
      return (0, Gb.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Gb.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Gb.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: ab("homePage:myWorld")
          })
        }), (0, Gb.jsx)(fb.c, {
          locked: sb,
          children: (0, Gb.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Gb.jsx)(wb.e, {
              value: lb.defaultGamemode,
              onChange: bb => {
                (0, Yb.u)(bb) && bb !== lb.defaultGamemode && ((0, Xb.s)({
                  defaultGamemode: bb
                }), Nb({
                  ...lb,
                  defaultGamemode: bb
                }))
              },
              showAll: !1,
              disabled: sb
            }), (0, Gb.jsx)(wb.f, {
              mapTypes: Yb.f,
              value: lb.mapType,
              onChange: bb => {
                (0, Yb.w)(bb) && bb !== lb.mapType && ((0, Xb.s)({
                  mapType: bb
                }), Nb({
                  ...lb,
                  mapType: bb
                }))
              },
              showAll: !1,
              disabled: sb
            }), (0, Gb.jsx)(mb.c, {
              callbacks: {
                dayNight: Jb("dayNight"),
                fallDamage: Jb("fallDamage"),
                survivalGuns: Jb("survivalGuns")
              },
              disabled: sb,
              advancedMode: !1
            })]
          })
        }), (0, Gb.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Gb.jsx)(Ab.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: sb,
            onClick: () => {
              Lb.requested = !0, xb(!0), rb(!0), Pb(""), (0, Xb.v)(lb), Hb.d.createPersonalWorld(lb).then((bb => {
                rb(!1);
                const Yb = Tb(bb);
                !Lb.closed && gb.current ? (Qb(), ib(bb)) : Yb || (0, Xb.o)("SF")
              }), (bb => {
                if (console.error("Failed to create personal world:", bb), rb(!1), Lb.requested = !1, Lb.closed || !gb.current) return (0, Xb.o)("none"), void kb(bb);
                Pb(bb.message), xb(!1)
              }))
            },
            children: ab("general:play")
          }), zb && (0, Gb.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: zb
          })]
        })]
      })
    }
  },
  6959: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(6206),
      Sb = Qb(1477),
      rb = Qb(1569);
    const fb = [...Hb.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function mb(bb) {
      const {
        disabled: Lb,
        hideWrapper: Qb
      } = bb, {
        t: Yb
      } = (0, Sb.F)(), mb = bb.advancedMode ? fb.map((Lb => [Lb, bb.callbacks[Lb]])) : Hb.g.map((Lb => [Lb, bb.callbacks[Lb]])), Fb = (0, rb.jsx)("div", {
        className: Vb()("PluginsGrid", {
          SectionBody: !Qb
        }),
        children: mb.map((bb => {
          let [Qb, Yb] = bb;
          return (0, rb.jsx)(Ab, {
            plugin: Qb,
            callbacks: Yb,
            disabled: Lb
          }, Qb)
        }))
      });
      return Qb ? Fb : (0, rb.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, rb.jsx)("div", {
          className: "SectionTitle",
          children: Yb("worldBuilder:pluginsSection")
        }), Fb]
      })
    }

    function Ab(bb) {
      let {
        plugin: Lb,
        callbacks: {
          isEnabled: Qb,
          NK: Yb
        },
        disabled: Hb
      } = bb;
      const {
        t: fb
      } = (0, Sb.F)(), mb = Qb();
      return (0, rb.jsxs)("div", {
        className: Vb()("PluginCard", {
          PluginCardEnabled: mb,
          PluginCardDisabledForm: Hb
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Hb || void 0,
        onClick: () => {
          Hb || Yb(!mb)
        },
        children: [(0, rb.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, rb.jsx)("img", {
            src: `/textures/games/classic/customGames/${Lb}.png`,
            alt: Lb
          })
        }), (0, rb.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, rb.jsx)("div", {
            className: "PluginCardTitle",
            children: fb(Fb[Lb])
          }), (0, rb.jsx)("div", {
            className: "PluginCardDescription",
            children: fb(wb[Lb])
          })]
        }), (0, rb.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: fb(mb ? "general:on" : "general:off")
        })]
      })
    }
    const Fb = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      wb = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39607: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb,
      f: () => Ab
    });
    Qb(73);
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(6206),
      Sb = Qb(430),
      rb = Qb(1477),
      fb = Qb(1569);

    function mb(bb) {
      let {
        value: Lb,
        onChange: Qb,
        showAll: Yb,
        disabled: mb = !1
      } = bb;
      const {
        t: Ab
      } = (0, rb.F)();
      return (0, fb.jsxs)("div", {
        className: Vb()("BloxdForm GamemodeForm", {
          BasicOptions: !Yb
        }),
        children: [(0, fb.jsx)("div", {
          className: "SectionTitle",
          children: Ab("classic:defaultGamemode")
        }), (0, fb.jsx)("div", {
          className: "SectionBody",
          children: Hb.z.map((bb => Yb || (0, Hb.u)(bb) ? (0, fb.jsx)("button", {
            type: "button",
            className: Vb()("WorldGamemode", {
              Selected: Lb === bb
            }),
            disabled: mb,
            onClick: () => {
              Qb(bb)
            },
            style: {
              "--background-image": `url(${Sb.w[bb]})`
            },
            children: Sb.t[bb]
          }, bb) : null))
        })]
      })
    }

    function Ab(bb) {
      let {
        mapTypes: Lb,
        value: Qb,
        onChange: Yb,
        showAll: mb,
        disabled: Ab = !1,
        children: Fb
      } = bb;
      const {
        t: wb
      } = (0, rb.F)();
      return (0, fb.jsxs)("div", {
        className: Vb()("BloxdForm MapTypeForm", {
          BasicOptions: !mb
        }),
        children: [(0, fb.jsx)("div", {
          className: "SectionTitle",
          children: wb("customLobby:mapType")
        }), (0, fb.jsx)("div", {
          className: "SectionBody",
          children: Lb.map((bb => mb || (0, Hb.w)(bb) ? (0, fb.jsx)("button", {
            type: "button",
            className: Vb()("MapType", {
              Selected: Qb === bb
            }),
            disabled: Ab,
            onClick: () => {
              Yb(bb)
            },
            style: {
              "--background-image": `url(${Sb.m[bb]})`
            },
            children: Sb.k[bb]
          }, bb) : null))
        }), Fb]
      })
    }
  },
  6950: () => {},
  39596: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);