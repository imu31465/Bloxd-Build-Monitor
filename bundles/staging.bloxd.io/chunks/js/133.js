export const id = 133;
export const ids = [133];
export const modules = {
  37125: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(64),
      bt = ht(6501),
      Ut = ht(1504);

    function Gt(tt) {
      let {
        locked: pt,
        children: ht
      } = tt;
      const Lt = (0, At.useRef)(null),
        Gt = (0, bt.e)(Lt, "y");
      return (0, Ut.jsx)("div", {
        ref: Lt,
        className: Rt()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Gt.before,
          CreateCustomLobbyBodyMoreBelow: Gt.after
        }),
        "data-pad-ignore": pt || void 0,
        children: ht
      })
    }
  },
  40412: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      showFirstWorldSetupV2Popup: () => ft
    });
    ht(7269), ht(37111);
    var Lt = ht(6550),
      Rt = ht(64),
      At = ht(2755),
      bt = ht(1418),
      Ut = ht(1631),
      Gt = ht(37125),
      et = ht(7274),
      kt = ht(1762),
      mt = ht(2680),
      Tt = ht(37123),
      Ot = ht(6545),
      rt = ht(1504);

    function ft(tt) {
      const pt = {
        requested: !1,
        closed: !1
      };
      Ut.NotificationProvider.showCustomPopup({
        body: ht => (0, rt.jsx)(Kt, {
          flow: pt,
          close: ht,
          ...tt
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          pt.closed = !0, pt.requested || (0, Ot.h)("none")
        }
      })
    }

    function Kt(tt) {
      let {
        flow: pt,
        close: ht,
        onCreating: Ut,
        onCreated: ft,
        onFailedClosed: Kt,
        join: it
      } = tt;
      const {
        t: qt
      } = (0, bt.A)(), [ot, It] = (0, Rt.useState)(Lt.t), [Qt, Yt] = (0, Rt.useState)(!1), [Bt, Dt] = (0, Rt.useState)(""), Mt = (0, mt.d)();
      (0, Rt.useEffect)((() => {
        (0, Ot.p)()
      }), []);
      const Ct = tt => ({
        isEnabled: () => ot.plugins[tt],
        RD: pt => {
          (0, Ot.l)({
            plugin: tt,
            enabled: pt
          }), It({
            ...ot,
            plugins: {
              ...ot.plugins,
              [tt]: pt
            }
          })
        }
      });
      return (0, rt.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, rt.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, rt.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: qt("homePage:myWorld")
          })
        }), (0, rt.jsx)(Gt.e, {
          locked: Qt,
          children: (0, rt.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, rt.jsx)(Tt.c, {
              value: ot.defaultGamemode,
              onChange: tt => {
                (0, Lt.x)(tt) && tt !== ot.defaultGamemode && ((0, Ot.l)({
                  defaultGamemode: tt
                }), It({
                  ...ot,
                  defaultGamemode: tt
                }))
              },
              showAll: !1,
              disabled: Qt
            }), (0, rt.jsx)(Tt.e, {
              mapTypes: Lt.h,
              value: ot.mapType,
              onChange: tt => {
                (0, Lt.y)(tt) && tt !== ot.mapType && ((0, Ot.l)({
                  mapType: tt
                }), It({
                  ...ot,
                  mapType: tt
                }))
              },
              showAll: !1,
              disabled: Qt
            }), (0, rt.jsx)(et.b, {
              callbacks: {
                dayNight: Ct("dayNight"),
                fallDamage: Ct("fallDamage"),
                survivalGuns: Ct("survivalGuns")
              },
              disabled: Qt,
              advancedMode: !1
            })]
          })
        }), (0, rt.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, rt.jsx)(kt.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Qt,
            onClick: () => {
              pt.requested = !0, Yt(!0), Ut(!0), Dt(""), (0, Ot.m)(ot), At.c.createPersonalWorld(ot).then((tt => {
                Ut(!1);
                const Lt = ft(tt);
                !pt.closed && Mt.current ? (ht(), it(tt)) : Lt || (0, Ot.h)("km")
              }), (tt => {
                if (console.error("Failed to create personal world:", tt), Ut(!1), pt.requested = !1, pt.closed || !Mt.current) return (0, Ot.h)("none"), void Kt(tt);
                Dt(tt.message), Yt(!1)
              }))
            },
            children: qt("general:play")
          }), Bt && (0, rt.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Bt
          })]
        })]
      })
    }
  },
  7274: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(6550),
      bt = ht(1418),
      Ut = ht(1504);
    const Gt = [...At.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function et(tt) {
      const {
        disabled: pt,
        hideWrapper: ht
      } = tt, {
        t: Lt
      } = (0, bt.A)(), et = tt.advancedMode ? Gt.map((pt => [pt, tt.callbacks[pt]])) : At.j.map((pt => [pt, tt.callbacks[pt]])), mt = (0, Ut.jsx)("div", {
        className: Rt()("PluginsGrid", {
          SectionBody: !ht
        }),
        children: et.map((tt => {
          let [ht, Lt] = tt;
          return (0, Ut.jsx)(kt, {
            plugin: ht,
            callbacks: Lt,
            disabled: pt
          }, ht)
        }))
      });
      return ht ? mt : (0, Ut.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Ut.jsx)("div", {
          className: "SectionTitle",
          children: Lt("worldBuilder:pluginsSection")
        }), mt]
      })
    }

    function kt(tt) {
      let {
        plugin: pt,
        callbacks: {
          isEnabled: ht,
          RD: Lt
        },
        disabled: At
      } = tt;
      const {
        t: Gt
      } = (0, bt.A)(), et = ht();
      return (0, Ut.jsxs)("div", {
        className: Rt()("PluginCard", {
          PluginCardEnabled: et,
          PluginCardDisabledForm: At
        }),
        "data-pad-focusable": !0,
        "aria-disabled": At || void 0,
        onClick: () => {
          At || Lt(!et)
        },
        children: [(0, Ut.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Ut.jsx)("img", {
            src: `/textures/games/classic/customGames/${pt}.png`,
            alt: pt
          })
        }), (0, Ut.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Ut.jsx)("div", {
            className: "PluginCardTitle",
            children: Gt(mt[pt])
          }), (0, Ut.jsx)("div", {
            className: "PluginCardDescription",
            children: Gt(Tt[pt])
          })]
        }), (0, Ut.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Gt(et ? "general:on" : "general:off")
        })]
      })
    }
    const mt = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Tt = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37123: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => et,
      e: () => kt
    });
    ht(64);
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(6550),
      bt = ht(424),
      Ut = ht(1418),
      Gt = ht(1504);

    function et(tt) {
      let {
        value: pt,
        onChange: ht,
        showAll: Lt,
        disabled: et = !1
      } = tt;
      const {
        t: kt
      } = (0, Ut.A)();
      return (0, Gt.jsxs)("div", {
        className: Rt()("BloxdForm GamemodeForm", {
          BasicOptions: !Lt
        }),
        children: [(0, Gt.jsx)("div", {
          className: "SectionTitle",
          children: kt("classic:defaultGamemode")
        }), (0, Gt.jsx)("div", {
          className: "SectionBody",
          children: At.F.map((tt => Lt || (0, At.x)(tt) ? (0, Gt.jsx)("button", {
            type: "button",
            className: Rt()("WorldGamemode", {
              Selected: pt === tt
            }),
            disabled: et,
            onClick: () => {
              ht(tt)
            },
            style: {
              "--background-image": `url(${bt.x[tt]})`
            },
            children: bt.u[tt]
          }, tt) : null))
        })]
      })
    }

    function kt(tt) {
      let {
        mapTypes: pt,
        value: ht,
        onChange: Lt,
        showAll: et,
        disabled: kt = !1,
        children: mt
      } = tt;
      const {
        t: Tt
      } = (0, Ut.A)();
      return (0, Gt.jsxs)("div", {
        className: Rt()("BloxdForm MapTypeForm", {
          BasicOptions: !et
        }),
        children: [(0, Gt.jsx)("div", {
          className: "SectionTitle",
          children: Tt("customLobby:mapType")
        }), (0, Gt.jsx)("div", {
          className: "SectionBody",
          children: pt.map((tt => et || (0, At.y)(tt) ? (0, Gt.jsx)("button", {
            type: "button",
            className: Rt()("MapType", {
              Selected: ht === tt
            }),
            disabled: kt,
            onClick: () => {
              Lt(tt)
            },
            style: {
              "--background-image": `url(${bt.n[tt]})`
            },
            children: bt.k[tt]
          }, tt) : null))
        }), mt]
      })
    }
  },
  7269: () => {},
  37111: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);