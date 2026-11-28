export const id = 121;
export const ids = [121];
export const modules = {
  37758: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(44),
      Wt = bt(5316),
      Dt = bt(1317);

    function Qt(tt) {
      let {
        locked: jt,
        children: bt
      } = tt;
      const dt = (0, Kt.useRef)(null),
        Qt = (0, Wt.b)(dt, "y");
      return (0, Dt.jsx)("div", {
        ref: dt,
        className: qt()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Qt.before,
          CreateCustomLobbyBodyMoreBelow: Qt.after
        }),
        "data-pad-ignore": jt || void 0,
        children: bt
      })
    }
  },
  37923: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      showFirstWorldSetupPopup: () => nt
    });
    bt(5728), bt(37744);
    var dt = bt(5363),
      qt = bt(44),
      Kt = bt(5329),
      Wt = bt(1204),
      Dt = bt(1461),
      Qt = bt(37758),
      Ct = bt(5735),
      Jt = bt(1545),
      Vt = bt(4748),
      pt = bt(37750),
      It = bt(5357),
      Tt = bt(1317);

    function nt(tt) {
      const jt = {
        requested: !1,
        closed: !1
      };
      Dt.NotificationProvider.showCustomPopup({
        body: bt => (0, Tt.jsx)(ot, {
          flow: jt,
          close: bt,
          ...tt
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          jt.closed = !0, jt.requested || (0, It.f)()
        }
      })
    }

    function ot(tt) {
      let {
        flow: jt,
        close: bt,
        onCreating: Dt,
        onCreated: nt,
        onFailedClosed: ot,
        join: rt
      } = tt;
      const {
        t: it
      } = (0, Wt.J)(), [Rt, zt] = (0, qt.useState)(dt.o), [lt, Bt] = (0, qt.useState)(!1), [Yt, Nt] = (0, qt.useState)(""), vt = (0, Vt.e)();
      (0, qt.useEffect)((() => {
        (0, It.j)()
      }), []);
      const Ot = tt => ({
        isEnabled: () => Rt.plugins[tt],
        TY: jt => {
          (0, It.h)({
            plugin: tt,
            enabled: jt
          }), zt({
            ...Rt,
            plugins: {
              ...Rt.plugins,
              [tt]: jt
            }
          })
        }
      });
      return (0, Tt.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Tt.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Tt.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: it("homePage:myWorld")
          })
        }), (0, Tt.jsx)(Qt.c, {
          locked: lt,
          children: (0, Tt.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Tt.jsx)(pt.c, {
              value: Rt.defaultGamemode,
              onChange: tt => {
                (0, dt.q)(tt) && tt !== Rt.defaultGamemode && ((0, It.h)({
                  defaultGamemode: tt
                }), zt({
                  ...Rt,
                  defaultGamemode: tt
                }))
              },
              showAll: !1,
              disabled: lt
            }), (0, Tt.jsx)(pt.e, {
              mapTypes: dt.f,
              value: Rt.mapType,
              onChange: tt => {
                (0, dt.s)(tt) && tt !== Rt.mapType && ((0, It.h)({
                  mapType: tt
                }), zt({
                  ...Rt,
                  mapType: tt
                }))
              },
              showAll: !1,
              disabled: lt
            }), (0, Tt.jsx)(Ct.b, {
              callbacks: {
                dayNight: Ot("dayNight"),
                fallDamage: Ot("fallDamage"),
                survivalGuns: Ot("survivalGuns")
              },
              disabled: lt,
              advancedMode: !1
            })]
          })
        }), (0, Tt.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Tt.jsx)(Jt.q, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: lt,
            onClick: () => {
              jt.requested = !0, Bt(!0), Dt(!0), Nt(""), (0, It.i)(Rt), Kt.c.createPersonalWorld(Rt).then((tt => {
                Dt(!1);
                const dt = nt(tt);
                !jt.closed && vt.current ? (bt(), rt(tt)) : dt || (0, It.f)()
              }), (tt => {
                if (console.error("Failed to create personal world:", tt), Dt(!1), jt.requested = !1, jt.closed || !vt.current) return (0, It.f)(), void ot(tt);
                Nt(tt.message), Bt(!1)
              }))
            },
            children: it("general:play")
          }), Yt && (0, Tt.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Yt
          })]
        })]
      })
    }
  },
  5735: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ct
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(5363),
      Wt = bt(1204),
      Dt = bt(1317);
    const Qt = [...Kt.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Ct(tt) {
      const {
        disabled: jt,
        hideWrapper: bt
      } = tt, {
        t: dt
      } = (0, Wt.J)(), Ct = tt.advancedMode ? Qt.map((jt => [jt, tt.callbacks[jt]])) : Kt.i.map((jt => [jt, tt.callbacks[jt]])), Vt = (0, Dt.jsx)("div", {
        className: qt()("PluginsGrid", {
          SectionBody: !bt
        }),
        children: Ct.map((tt => {
          let [bt, dt] = tt;
          return (0, Dt.jsx)(Jt, {
            plugin: bt,
            callbacks: dt,
            disabled: jt
          }, bt)
        }))
      });
      return bt ? Vt : (0, Dt.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Dt.jsx)("div", {
          className: "SectionTitle",
          children: dt("worldBuilder:pluginsSection")
        }), Vt]
      })
    }

    function Jt(tt) {
      let {
        plugin: jt,
        callbacks: {
          isEnabled: bt,
          TY: dt
        },
        disabled: Kt
      } = tt;
      const {
        t: Qt
      } = (0, Wt.J)(), Ct = bt();
      return (0, Dt.jsxs)("div", {
        className: qt()("PluginCard", {
          PluginCardEnabled: Ct,
          PluginCardDisabledForm: Kt
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Kt || void 0,
        onClick: () => {
          Kt || dt(!Ct)
        },
        children: [(0, Dt.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Dt.jsx)("img", {
            src: `/textures/games/classic/customGames/${jt}.png`,
            alt: jt
          })
        }), (0, Dt.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Dt.jsx)("div", {
            className: "PluginCardTitle",
            children: Qt(Vt[jt])
          }), (0, Dt.jsx)("div", {
            className: "PluginCardDescription",
            children: Qt(pt[jt])
          })]
        }), (0, Dt.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Qt(Ct ? "general:on" : "general:off")
        })]
      })
    }
    const Vt = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      pt = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37750: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      e: () => Jt
    });
    bt(44);
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(5363),
      Wt = bt(331),
      Dt = bt(1204),
      Qt = bt(1317);

    function Ct(tt) {
      let {
        value: jt,
        onChange: bt,
        showAll: dt,
        disabled: Ct = !1
      } = tt;
      const {
        t: Jt
      } = (0, Dt.J)();
      return (0, Qt.jsxs)("div", {
        className: qt()("BloxdForm GamemodeForm", {
          BasicOptions: !dt
        }),
        children: [(0, Qt.jsx)("div", {
          className: "SectionTitle",
          children: Jt("classic:defaultGamemode")
        }), (0, Qt.jsx)("div", {
          className: "SectionBody",
          children: Kt.w.map((tt => dt || (0, Kt.q)(tt) ? (0, Qt.jsx)("button", {
            type: "button",
            className: qt()("WorldGamemode", {
              Selected: jt === tt
            }),
            disabled: Ct,
            onClick: () => {
              bt(tt)
            },
            style: {
              "--background-image": `url(${Wt.z[tt]})`
            },
            children: Wt.v[tt]
          }, tt) : null))
        })]
      })
    }

    function Jt(tt) {
      let {
        mapTypes: jt,
        value: bt,
        onChange: dt,
        showAll: Ct,
        disabled: Jt = !1,
        children: Vt
      } = tt;
      const {
        t: pt
      } = (0, Dt.J)();
      return (0, Qt.jsxs)("div", {
        className: qt()("BloxdForm MapTypeForm", {
          BasicOptions: !Ct
        }),
        children: [(0, Qt.jsx)("div", {
          className: "SectionTitle",
          children: pt("customLobby:mapType")
        }), (0, Qt.jsx)("div", {
          className: "SectionBody",
          children: jt.map((tt => Ct || (0, Kt.s)(tt) ? (0, Qt.jsx)("button", {
            type: "button",
            className: qt()("MapType", {
              Selected: bt === tt
            }),
            disabled: Jt,
            onClick: () => {
              dt(tt)
            },
            style: {
              "--background-image": `url(${Wt.q[tt]})`
            },
            children: Wt.m[tt]
          }, tt) : null))
        }), Vt]
      })
    }
  },
  5728: () => {},
  37744: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);