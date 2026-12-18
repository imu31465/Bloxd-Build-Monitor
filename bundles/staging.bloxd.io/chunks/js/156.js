export const id = 156;
export const ids = [156];
export const modules = {
  38364: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(7086),
      te = Ne(1411);

    function le(ee) {
      let {
        locked: Pe,
        children: Ne
      } = ee;
      const Me = (0, ye.useRef)(null),
        le = (0, Ye.e)(Me, "y");
      return (0, te.jsx)("div", {
        ref: Me,
        className: qe()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: le.before,
          CreateCustomLobbyBodyMoreBelow: le.after
        }),
        "data-pad-ignore": Pe || void 0,
        children: Ne
      })
    }
  },
  41682: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      showFirstWorldSetupV2Popup: () => ue
    });
    Ne(8019), Ne(38350);
    var Me = Ne(7145),
      qe = Ne(64),
      ye = Ne(3112),
      Ye = Ne(1535),
      te = Ne(1834),
      le = Ne(38364),
      se = Ne(8028),
      Qe = Ne(1974),
      xe = Ne(1658),
      Re = Ne(3036),
      Le = Ne(38359),
      me = Ne(7138),
      he = Ne(1411);

    function ue(ee) {
      const Pe = {
        requested: !1,
        closed: !1
      };
      te.NotificationProvider.showCustomPopup({
        body: Ne => (0, he.jsx)(He, {
          flow: Pe,
          close: Ne,
          ...ee
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Pe.closed = !0, Pe.requested || (0, me.p)("none")
        }
      })
    }

    function He(ee) {
      let {
        flow: Pe,
        close: Ne,
        onCreating: te,
        onCreated: ue,
        onFailedClosed: He,
        join: Xe
      } = ee;
      const {
        t: de
      } = (0, Ye.D)(), [Ve, Fe] = (0, qe.useState)(Me.s), [Se, Ze] = (0, qe.useState)(!1), [je, Ke] = (0, qe.useState)(""), ze = (0, Re.d)();
      (0, qe.useEffect)((() => {
        (0, me.z)()
      }), []);
      const We = ee => ({
        isEnabled: () => Ve.plugins[ee],
        bZ: Pe => {
          (0, me.s)({
            plugin: ee,
            enabled: Pe
          }), Fe({
            ...Ve,
            plugins: {
              ...Ve.plugins,
              [ee]: Pe
            }
          })
        }
      });
      return (0, he.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, he.jsx)(xe.b, {
          children: de("homePage:myWorld")
        }), (0, he.jsx)(le.b, {
          locked: Se,
          children: (0, he.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, he.jsx)(Le.b, {
              value: Ve.defaultGamemode,
              onChange: ee => {
                (0, Me.t)(ee) && ee !== Ve.defaultGamemode && ((0, me.s)({
                  defaultGamemode: ee
                }), Fe({
                  ...Ve,
                  defaultGamemode: ee
                }))
              },
              showAll: !1,
              disabled: Se
            }), (0, he.jsx)(Le.f, {
              mapTypes: Me.i,
              value: Ve.mapType,
              onChange: ee => {
                (0, Me.u)(ee) && ee !== Ve.mapType && ((0, me.s)({
                  mapType: ee
                }), Fe({
                  ...Ve,
                  mapType: ee
                }))
              },
              showAll: !1,
              disabled: Se
            }), (0, he.jsx)(se.c, {
              callbacks: {
                dayNight: We("dayNight"),
                fallDamage: We("fallDamage"),
                survivalGuns: We("survivalGuns")
              },
              disabled: Se,
              advancedMode: !1
            })]
          })
        }), (0, he.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, he.jsx)(Qe.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Se,
            onClick: () => {
              Pe.requested = !0, Ze(!0), te(!0), Ke(""), (0, me.w)(Ve), ye.c.createPersonalWorld(Ve).then((ee => {
                te(!1);
                const Me = ue(ee);
                !Pe.closed && ze.current ? (Ne(), Xe(ee)) : Me || (0, me.p)("Ax")
              }), (ee => {
                if (console.error("Failed to create personal world:", ee), te(!1), Pe.requested = !1, Pe.closed || !ze.current) return (0, me.p)("none"), void He(ee);
                Ke(ee.message), Ze(!1)
              }))
            },
            children: de("general:play")
          }), je && (0, he.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: je
          })]
        })]
      })
    }
  },
  8028: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(7145),
      Ye = Ne(1535),
      te = Ne(1623),
      le = Ne(1411);
    const se = [...ye.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Qe(ee) {
      const {
        disabled: Pe,
        hideWrapper: Ne
      } = ee, {
        t: Me
      } = (0, Ye.D)(), qe = (ee.advancedMode ? se.map((Pe => [Pe, ee.callbacks[Pe]])) : ye.j.map((Pe => [Pe, ee.callbacks[Pe]]))).map((ee => {
        let [Ne, Me] = ee;
        return (0, le.jsx)(xe, {
          plugin: Ne,
          callbacks: Me,
          disabled: Pe
        }, Ne)
      }));
      return Ne ? (0, le.jsx)("div", {
        className: "PluginsGrid",
        children: qe
      }) : (0, le.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, le.jsx)("div", {
          className: "SectionTitle",
          children: Me("worldBuilder:pluginsSection")
        }), (0, le.jsx)(te.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: qe
        })]
      })
    }

    function xe(ee) {
      let {
        plugin: Pe,
        callbacks: {
          isEnabled: Ne,
          bZ: Me
        },
        disabled: ye
      } = ee;
      const {
        t: se
      } = (0, Ye.D)(), Qe = Ne();
      return (0, le.jsxs)(te.e, {
        level: 2,
        className: qe()("PluginCard", {
          PluginCardEnabled: Qe,
          PluginCardDisabledForm: ye
        }),
        "data-pad-focusable": !0,
        "aria-disabled": ye || void 0,
        onClick: () => {
          ye || Me(!Qe)
        },
        children: [(0, le.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, le.jsx)("img", {
            src: `/textures/games/classic/customGames/${Pe}.png`,
            alt: Pe
          })
        }), (0, le.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, le.jsx)("div", {
            className: "PluginCardTitle",
            children: se(Re[Pe])
          }), (0, le.jsx)("div", {
            className: "PluginCardDescription",
            children: se(Le[Pe])
          })]
        }), (0, le.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: se(Qe ? "general:on" : "general:off")
        })]
      })
    }
    const Re = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Le = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38359: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Qe,
      f: () => xe
    });
    var Me = Ne(1623),
      qe = (Ne(64), Ne(1373)),
      ye = Ne.n(qe),
      Ye = Ne(7145),
      te = Ne(449),
      le = Ne(1535),
      se = Ne(1411);

    function Qe(ee) {
      let {
        value: Pe,
        onChange: Ne,
        showAll: qe,
        disabled: Qe = !1
      } = ee;
      const {
        t: xe
      } = (0, le.D)();
      return (0, se.jsxs)("div", {
        className: ye()("BloxdForm GamemodeForm", {
          BasicOptions: !qe
        }),
        children: [(0, se.jsx)("div", {
          className: "SectionTitle",
          children: xe("classic:defaultGamemode")
        }), (0, se.jsx)(Me.e, {
          level: 2,
          className: "SectionBody",
          children: Ye.z.map((ee => qe || (0, Ye.t)(ee) ? (0, se.jsx)("button", {
            type: "button",
            className: ye()("WorldGamemode", {
              Selected: Pe === ee
            }),
            disabled: Qe,
            onClick: () => {
              Ne(ee)
            },
            style: {
              "--background-image": `url(${te.v[ee]})`
            },
            children: te.s[ee]
          }, ee) : null))
        })]
      })
    }

    function xe(ee) {
      let {
        mapTypes: Pe,
        value: Ne,
        onChange: qe,
        showAll: Qe,
        disabled: xe = !1,
        children: Re
      } = ee;
      const {
        t: Le
      } = (0, le.D)();
      return (0, se.jsxs)("div", {
        className: ye()("BloxdForm MapTypeForm", {
          BasicOptions: !Qe
        }),
        children: [(0, se.jsx)("div", {
          className: "SectionTitle",
          children: Le("customLobby:mapType")
        }), (0, se.jsx)(Me.e, {
          level: 2,
          className: "SectionBody",
          children: Pe.map((ee => Qe || (0, Ye.u)(ee) ? (0, se.jsx)("button", {
            type: "button",
            className: ye()("MapType", {
              Selected: Ne === ee
            }),
            disabled: xe,
            onClick: () => {
              qe(ee)
            },
            style: {
              "--background-image": `url(${te.j[ee]})`
            },
            children: te.h[ee]
          }, ee) : null))
        }), Re]
      })
    }
  },
  8019: () => {},
  38350: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);