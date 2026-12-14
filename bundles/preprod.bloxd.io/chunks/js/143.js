export const id = 143;
export const ids = [143];
export const modules = {
  37613: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(6706),
      Dp = gp(1620);

    function ap(pp) {
      let {
        locked: op,
        children: gp
      } = pp;
      const Zp = (0, zp.useRef)(null),
        ap = (0, Op.e)(Zp, "y");
      return (0, Dp.jsx)("div", {
        ref: Zp,
        className: Tp()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: ap.before,
          CreateCustomLobbyBodyMoreBelow: ap.after
        }),
        "data-pad-ignore": op || void 0,
        children: gp
      })
    }
  },
  41164: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      showFirstWorldSetupV2Popup: () => ip
    });
    gp(7569), gp(37600);
    var Zp = gp(6752),
      Tp = gp(64),
      zp = gp(3033),
      Op = gp(1521),
      Dp = gp(1840),
      ap = gp(37613),
      Bp = gp(7574),
      Ip = gp(1954),
      lp = gp(1655),
      bp = gp(2958),
      jp = gp(37611),
      qp = gp(6746),
      Cp = gp(1620);

    function ip(pp) {
      const op = {
        requested: !1,
        closed: !1
      };
      Dp.NotificationProvider.showCustomPopup({
        body: gp => (0, Cp.jsx)(Up, {
          flow: op,
          close: gp,
          ...pp
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          op.closed = !0, op.requested || (0, qp.q)("none")
        }
      })
    }

    function Up(pp) {
      let {
        flow: op,
        close: gp,
        onCreating: Dp,
        onCreated: ip,
        onFailedClosed: Up,
        join: rp
      } = pp;
      const {
        t: dp
      } = (0, Op.D)(), [Vp, vp] = (0, Tp.useState)(Zp.w), [Sp, Rp] = (0, Tp.useState)(!1), [Fp, Ap] = (0, Tp.useState)(""), yp = (0, bp.d)();
      (0, Tp.useEffect)((() => {
        (0, qp.B)()
      }), []);
      const sp = pp => ({
        isEnabled: () => Vp.plugins[pp],
        dF: op => {
          (0, qp.u)({
            plugin: pp,
            enabled: op
          }), vp({
            ...Vp,
            plugins: {
              ...Vp.plugins,
              [pp]: op
            }
          })
        }
      });
      return (0, Cp.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Cp.jsx)(lp.b, {
          children: dp("homePage:myWorld")
        }), (0, Cp.jsx)(ap.c, {
          locked: Sp,
          children: (0, Cp.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Cp.jsx)(jp.e, {
              value: Vp.defaultGamemode,
              onChange: pp => {
                (0, Zp.y)(pp) && pp !== Vp.defaultGamemode && ((0, qp.u)({
                  defaultGamemode: pp
                }), vp({
                  ...Vp,
                  defaultGamemode: pp
                }))
              },
              showAll: !1,
              disabled: Sp
            }), (0, Cp.jsx)(jp.h, {
              mapTypes: Zp.h,
              value: Vp.mapType,
              onChange: pp => {
                (0, Zp.A)(pp) && pp !== Vp.mapType && ((0, qp.u)({
                  mapType: pp
                }), vp({
                  ...Vp,
                  mapType: pp
                }))
              },
              showAll: !1,
              disabled: Sp
            }), (0, Cp.jsx)(Bp.c, {
              callbacks: {
                dayNight: sp("dayNight"),
                fallDamage: sp("fallDamage"),
                survivalGuns: sp("survivalGuns")
              },
              disabled: Sp,
              advancedMode: !1
            })]
          })
        }), (0, Cp.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Cp.jsx)(Ip.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Sp,
            onClick: () => {
              op.requested = !0, Rp(!0), Dp(!0), Ap(""), (0, qp.y)(Vp), zp.e.createPersonalWorld(Vp).then((pp => {
                Dp(!1);
                const Zp = ip(pp);
                !op.closed && yp.current ? (gp(), rp(pp)) : Zp || (0, qp.q)("Ol")
              }), (pp => {
                if (console.error("Failed to create personal world:", pp), Dp(!1), op.requested = !1, op.closed || !yp.current) return (0, qp.q)("none"), void Up(pp);
                Ap(pp.message), Rp(!1)
              }))
            },
            children: dp("general:play")
          }), Fp && (0, Cp.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Fp
          })]
        })]
      })
    }
  },
  7574: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(6752),
      Op = gp(1521),
      Dp = gp(1607),
      ap = gp(1620);
    const Bp = [...zp.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Ip(pp) {
      const {
        disabled: op,
        hideWrapper: gp
      } = pp, {
        t: Zp
      } = (0, Op.D)(), Tp = (pp.advancedMode ? Bp.map((op => [op, pp.callbacks[op]])) : zp.i.map((op => [op, pp.callbacks[op]]))).map((pp => {
        let [gp, Zp] = pp;
        return (0, ap.jsx)(lp, {
          plugin: gp,
          callbacks: Zp,
          disabled: op
        }, gp)
      }));
      return gp ? (0, ap.jsx)("div", {
        className: "PluginsGrid",
        children: Tp
      }) : (0, ap.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, ap.jsx)("div", {
          className: "SectionTitle",
          children: Zp("worldBuilder:pluginsSection")
        }), (0, ap.jsx)(Dp.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Tp
        })]
      })
    }

    function lp(pp) {
      let {
        plugin: op,
        callbacks: {
          isEnabled: gp,
          dF: Zp
        },
        disabled: zp
      } = pp;
      const {
        t: Bp
      } = (0, Op.D)(), Ip = gp();
      return (0, ap.jsxs)(Dp.b, {
        level: 2,
        className: Tp()("PluginCard", {
          PluginCardEnabled: Ip,
          PluginCardDisabledForm: zp
        }),
        "data-pad-focusable": !0,
        "aria-disabled": zp || void 0,
        onClick: () => {
          zp || Zp(!Ip)
        },
        children: [(0, ap.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, ap.jsx)("img", {
            src: `/textures/games/classic/customGames/${op}.png`,
            alt: op
          })
        }), (0, ap.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, ap.jsx)("div", {
            className: "PluginCardTitle",
            children: Bp(bp[op])
          }), (0, ap.jsx)("div", {
            className: "PluginCardDescription",
            children: Bp(jp[op])
          })]
        }), (0, ap.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Bp(Ip ? "general:on" : "general:off")
        })]
      })
    }
    const bp = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      jp = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37611: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      h: () => lp
    });
    var Zp = gp(1607),
      Tp = (gp(64), gp(1396)),
      zp = gp.n(Tp),
      Op = gp(6752),
      Dp = gp(432),
      ap = gp(1521),
      Bp = gp(1620);

    function Ip(pp) {
      let {
        value: op,
        onChange: gp,
        showAll: Tp,
        disabled: Ip = !1
      } = pp;
      const {
        t: lp
      } = (0, ap.D)();
      return (0, Bp.jsxs)("div", {
        className: zp()("BloxdForm GamemodeForm", {
          BasicOptions: !Tp
        }),
        children: [(0, Bp.jsx)("div", {
          className: "SectionTitle",
          children: lp("classic:defaultGamemode")
        }), (0, Bp.jsx)(Zp.b, {
          level: 2,
          className: "SectionBody",
          children: Op.C.map((pp => Tp || (0, Op.y)(pp) ? (0, Bp.jsx)("button", {
            type: "button",
            className: zp()("WorldGamemode", {
              Selected: op === pp
            }),
            disabled: Ip,
            onClick: () => {
              gp(pp)
            },
            style: {
              "--background-image": `url(${Dp.C[pp]})`
            },
            children: Dp.y[pp]
          }, pp) : null))
        })]
      })
    }

    function lp(pp) {
      let {
        mapTypes: op,
        value: gp,
        onChange: Tp,
        showAll: Ip,
        disabled: lp = !1,
        children: bp
      } = pp;
      const {
        t: jp
      } = (0, ap.D)();
      return (0, Bp.jsxs)("div", {
        className: zp()("BloxdForm MapTypeForm", {
          BasicOptions: !Ip
        }),
        children: [(0, Bp.jsx)("div", {
          className: "SectionTitle",
          children: jp("customLobby:mapType")
        }), (0, Bp.jsx)(Zp.b, {
          level: 2,
          className: "SectionBody",
          children: op.map((pp => Ip || (0, Op.A)(pp) ? (0, Bp.jsx)("button", {
            type: "button",
            className: zp()("MapType", {
              Selected: gp === pp
            }),
            disabled: lp,
            onClick: () => {
              Tp(pp)
            },
            style: {
              "--background-image": `url(${Dp.s[pp]})`
            },
            children: Dp.o[pp]
          }, pp) : null))
        }), bp]
      })
    }
  },
  7569: () => {},
  37600: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);