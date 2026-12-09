export const id = 134;
export const ids = [134];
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
  40419: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      showFirstWorldSetupPopup: () => Kt
    });
    ht(7269), ht(37111);
    var Lt = ht(6550),
      Rt = ht(64),
      At = ht(2755),
      bt = ht(1418),
      Ut = ht(1631),
      Gt = ht(37125),
      et = ht(1679),
      kt = ht(7274),
      mt = ht(1762),
      Tt = ht(2680),
      Ot = ht(37123),
      rt = ht(6545),
      ft = ht(1504);

    function Kt(tt) {
      const pt = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      Ut.NotificationProvider.showCustomPopup({
        body: ht => (0, ft.jsx)(it, {
          flow: pt,
          close: ht,
          ...tt
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          pt.requestClose("x")
        },
        dismiss: () => {
          pt.requestClose("back")
        },
        onClose: () => {
          pt.closed = !0, pt.requested || (0, rt.h)("none")
        }
      })
    }

    function it(tt) {
      let {
        flow: pt,
        close: ht,
        onCreating: Ut,
        onCreated: Kt,
        onFailedClosed: it,
        join: qt
      } = tt;
      const {
        t: ot
      } = (0, bt.A)(), [It, Qt] = (0, Rt.useState)(Lt.t), [Yt, Bt] = (0, Rt.useState)(!1), [Dt, Mt] = (0, Rt.useState)(!1), [Ct, jt] = (0, Rt.useState)(""), lt = (0, Rt.useRef)(performance.now()), Xt = (0, Tt.d)();
      (0, Rt.useEffect)((() => {
        (0, rt.p)()
      }), []);
      const st = () => (performance.now() - lt.current) / 1e3,
        dt = tt => ({
          isEnabled: () => It.plugins[tt],
          RD: pt => {
            (0, rt.l)({
              plugin: tt,
              enabled: pt
            }), Qt({
              ...It,
              plugins: {
                ...It.plugins,
                [tt]: pt
              }
            })
          }
        }),
        Wt = tt => {
          (0, rt.f)(tt, st()), pt.requested = !0, Mt(!0), Ut(!0), jt(""), (0, rt.m)(It), At.c.createPersonalWorld(It).then((tt => {
            Ut(!1);
            const Lt = Kt(tt);
            !pt.closed && Xt.current ? (ht(), qt(tt)) : Lt || (0, rt.h)("km")
          }), (tt => {
            if (console.error("Failed to create personal world:", tt), Ut(!1), pt.requested = !1, pt.closed || !Xt.current) return (0, rt.h)("none"), void it(tt);
            jt(tt.message), Mt(!1)
          }))
        };
      (0, Rt.useLayoutEffect)((() => {
        pt.requestClose = tt => {
          if (pt.requested || Ct) return (0, rt.f)(tt, st()), void ht();
          Wt(tt)
        }
      }));
      const ut = (0, rt.e)(It, ot);
      return (0, ft.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, ft.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, ft.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: ot("homePage:myWorld")
          })
        }), (0, ft.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, ft.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: ut
          }), (0, ft.jsx)(mt.m, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: Dt,
            onClick: () => {
              Wt("play")
            },
            children: ot("general:play")
          }), Ct && (0, ft.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Ct
          }), (0, ft.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": Yt,
            disabled: Dt,
            onClick: () => {
              Yt || (0, rt.g)(), Bt(!Yt)
            },
            children: [ot("general:customize"), (0, ft.jsx)(et.e, {
              name: Yt ? "caret-up" : "caret-down"
            })]
          })]
        }), Yt && (0, ft.jsx)(Gt.e, {
          locked: Dt,
          children: (0, ft.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, ft.jsx)(Ot.c, {
              value: It.defaultGamemode,
              onChange: tt => {
                (0, Lt.x)(tt) && tt !== It.defaultGamemode && ((0, rt.l)({
                  defaultGamemode: tt
                }), Qt({
                  ...It,
                  defaultGamemode: tt
                }))
              },
              showAll: !1,
              disabled: Dt
            }), (0, ft.jsx)(Ot.e, {
              mapTypes: Lt.h,
              value: It.mapType,
              onChange: tt => {
                (0, Lt.y)(tt) && tt !== It.mapType && ((0, rt.l)({
                  mapType: tt
                }), Qt({
                  ...It,
                  mapType: tt
                }))
              },
              showAll: !1,
              disabled: Dt
            }), (0, ft.jsx)(kt.b, {
              callbacks: {
                dayNight: dt("dayNight"),
                fallDamage: dt("fallDamage"),
                survivalGuns: dt("survivalGuns")
              },
              disabled: Dt,
              advancedMode: !1
            })]
          })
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