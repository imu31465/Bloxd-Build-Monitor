export const id = 133;
export const ids = [133];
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
  39889: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      showFirstWorldSetupPopup: () => kb
    });
    Qb(6950), Qb(39596);
    var Yb = Qb(6206),
      Vb = Qb(73),
      Hb = Qb(6168),
      Sb = Qb(1477),
      rb = Qb(1694),
      fb = Qb(39615),
      mb = Qb(1729),
      Ab = Qb(6959),
      Fb = Qb(1811),
      wb = Qb(2713),
      Xb = Qb(39607),
      Gb = Qb(6198),
      Tb = Qb(1569);

    function kb(bb) {
      const Lb = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      rb.NotificationProvider.showCustomPopup({
        body: Qb => (0, Tb.jsx)(ib, {
          flow: Lb,
          close: Qb,
          ...bb
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          Lb.requestClose("x")
        },
        dismiss: () => {
          Lb.requestClose("back")
        },
        onClose: () => {
          Lb.closed = !0, Lb.requested || (0, Gb.o)("none")
        }
      })
    }

    function ib(bb) {
      let {
        flow: Lb,
        close: Qb,
        onCreating: rb,
        onCreated: kb,
        onFailedClosed: ib,
        join: ab
      } = bb;
      const {
        t: lb
      } = (0, Sb.F)(), [Nb, sb] = (0, Vb.useState)(Yb.s), [xb, zb] = (0, Vb.useState)(!1), [Pb, gb] = (0, Vb.useState)(!1), [Jb, eb] = (0, Vb.useState)(""), Kb = (0, Vb.useRef)(performance.now()), pb = (0, wb.e)();
      (0, Vb.useEffect)((() => {
        (0, Gb.w)()
      }), []);
      const Mb = () => (performance.now() - Kb.current) / 1e3,
        ob = bb => ({
          isEnabled: () => Nb.plugins[bb],
          NK: Lb => {
            (0, Gb.s)({
              plugin: bb,
              enabled: Lb
            }), sb({
              ...Nb,
              plugins: {
                ...Nb.plugins,
                [bb]: Lb
              }
            })
          }
        }),
        jb = bb => {
          (0, Gb.h)(bb, Mb()), Lb.requested = !0, gb(!0), rb(!0), eb(""), (0, Gb.v)(Nb), Hb.d.createPersonalWorld(Nb).then((bb => {
            rb(!1);
            const Yb = kb(bb);
            !Lb.closed && pb.current ? (Qb(), ab(bb)) : Yb || (0, Gb.o)("SF")
          }), (bb => {
            if (console.error("Failed to create personal world:", bb), rb(!1), Lb.requested = !1, Lb.closed || !pb.current) return (0, Gb.o)("none"), void ib(bb);
            eb(bb.message), gb(!1)
          }))
        };
      (0, Vb.useLayoutEffect)((() => {
        Lb.requestClose = bb => {
          if (Lb.requested || Jb) return (0, Gb.h)(bb, Mb()), void Qb();
          jb(bb)
        }
      }));
      const Ib = (0, Gb.g)(Nb, lb);
      return (0, Tb.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, Tb.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Tb.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: lb("homePage:myWorld")
          })
        }), (0, Tb.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, Tb.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: Ib
          }), (0, Tb.jsx)(Fb.m, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: Pb,
            onClick: () => {
              jb("play")
            },
            children: lb("general:play")
          }), Jb && (0, Tb.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Jb
          }), (0, Tb.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": xb,
            disabled: Pb,
            onClick: () => {
              xb || (0, Gb.l)(), zb(!xb)
            },
            children: [lb("general:customize"), (0, Tb.jsx)(mb.b, {
              name: xb ? "caret-up" : "caret-down"
            })]
          })]
        }), xb && (0, Tb.jsx)(fb.c, {
          locked: Pb,
          children: (0, Tb.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Tb.jsx)(Xb.e, {
              value: Nb.defaultGamemode,
              onChange: bb => {
                (0, Yb.u)(bb) && bb !== Nb.defaultGamemode && ((0, Gb.s)({
                  defaultGamemode: bb
                }), sb({
                  ...Nb,
                  defaultGamemode: bb
                }))
              },
              showAll: !1,
              disabled: Pb
            }), (0, Tb.jsx)(Xb.f, {
              mapTypes: Yb.f,
              value: Nb.mapType,
              onChange: bb => {
                (0, Yb.w)(bb) && bb !== Nb.mapType && ((0, Gb.s)({
                  mapType: bb
                }), sb({
                  ...Nb,
                  mapType: bb
                }))
              },
              showAll: !1,
              disabled: Pb
            }), (0, Tb.jsx)(Ab.c, {
              callbacks: {
                dayNight: ob("dayNight"),
                fallDamage: ob("fallDamage"),
                survivalGuns: ob("survivalGuns")
              },
              disabled: Pb,
              advancedMode: !1
            })]
          })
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