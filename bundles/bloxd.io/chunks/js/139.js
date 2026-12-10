export const id = 139;
export const ids = [139];
export const modules = {
  37081: (ff, tf, If) => {
    If.d(tf, {
      e: () => af
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(77),
      nf = If(6326),
      Ef = If(1474);

    function af(ff) {
      let {
        locked: tf,
        children: If
      } = ff;
      const bf = (0, Lf.useRef)(null),
        af = (0, nf.i)(bf, "y");
      return (0, Ef.jsx)("div", {
        ref: bf,
        className: ef()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: af.before,
          CreateCustomLobbyBodyMoreBelow: af.after
        }),
        "data-pad-ignore": tf || void 0,
        children: If
      })
    }
  },
  40200: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      showFirstWorldSetupV2Popup: () => of
    });
    If(7095), If(37063);
    var bf = If(6368),
      ef = If(77),
      Lf = If(2802),
      nf = If(1379),
      Ef = If(1641),
      af = If(37081),
      df = If(7100),
      sf = If(1768),
      Df = If(2728),
      zf = If(37074),
      uf = If(6365),
      Xf = If(1474);

    function of(ff) {
      const tf = {
        requested: !1,
        closed: !1
      };
      Ef.NotificationProvider.showCustomPopup({
        body: If => (0, Xf.jsx)(Cf, {
          flow: tf,
          close: If,
          ...ff
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          tf.closed = !0, tf.requested || (0, uf.k)("none")
        }
      })
    }

    function Cf(ff) {
      let {
        flow: tf,
        close: If,
        onCreating: Ef,
        onCreated: of,
        onFailedClosed: Cf,
        join: wf
      } = ff;
      const {
        t: Uf
      } = (0, nf.B)(), [Jf, rf] = (0, ef.useState)(bf.v), [Tf, Of] = (0, ef.useState)(!1), [kf, Kf] = (0, ef.useState)(""), lf = (0, Df.b)();
      (0, ef.useEffect)((() => {
        (0, uf.s)()
      }), []);
      const Bf = ff => ({
        isEnabled: () => Jf.plugins[ff],
        XT: tf => {
          (0, uf.o)({
            plugin: ff,
            enabled: tf
          }), rf({
            ...Jf,
            plugins: {
              ...Jf.plugins,
              [ff]: tf
            }
          })
        }
      });
      return (0, Xf.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Xf.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Xf.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Uf("homePage:myWorld")
          })
        }), (0, Xf.jsx)(af.e, {
          locked: Tf,
          children: (0, Xf.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Xf.jsx)(zf.c, {
              value: Jf.defaultGamemode,
              onChange: ff => {
                (0, bf.y)(ff) && ff !== Jf.defaultGamemode && ((0, uf.o)({
                  defaultGamemode: ff
                }), rf({
                  ...Jf,
                  defaultGamemode: ff
                }))
              },
              showAll: !1,
              disabled: Tf
            }), (0, Xf.jsx)(zf.e, {
              mapTypes: bf.f,
              value: Jf.mapType,
              onChange: ff => {
                (0, bf.z)(ff) && ff !== Jf.mapType && ((0, uf.o)({
                  mapType: ff
                }), rf({
                  ...Jf,
                  mapType: ff
                }))
              },
              showAll: !1,
              disabled: Tf
            }), (0, Xf.jsx)(df.c, {
              callbacks: {
                dayNight: Bf("dayNight"),
                fallDamage: Bf("fallDamage"),
                survivalGuns: Bf("survivalGuns")
              },
              disabled: Tf,
              advancedMode: !1
            })]
          })
        }), (0, Xf.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Xf.jsx)(sf.q, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Tf,
            onClick: () => {
              tf.requested = !0, Of(!0), Ef(!0), Kf(""), (0, uf.q)(Jf), Lf.e.createPersonalWorld(Jf).then((ff => {
                Ef(!1);
                const bf = of(ff);
                !tf.closed && lf.current ? (If(), wf(ff)) : bf || (0, uf.k)("ls")
              }), (ff => {
                if (console.error("Failed to create personal world:", ff), Ef(!1), tf.requested = !1, tf.closed || !lf.current) return (0, uf.k)("none"), void Cf(ff);
                Kf(ff.message), Of(!1)
              }))
            },
            children: Uf("general:play")
          }), kf && (0, Xf.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: kf
          })]
        })]
      })
    }
  },
  7100: (ff, tf, If) => {
    If.d(tf, {
      c: () => df
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(6368),
      nf = If(1379),
      Ef = If(1474);
    const af = [...Lf.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function df(ff) {
      const {
        disabled: tf,
        hideWrapper: If
      } = ff, {
        t: bf
      } = (0, nf.B)(), df = ff.advancedMode ? af.map((tf => [tf, ff.callbacks[tf]])) : Lf.h.map((tf => [tf, ff.callbacks[tf]])), Df = (0, Ef.jsx)("div", {
        className: ef()("PluginsGrid", {
          SectionBody: !If
        }),
        children: df.map((ff => {
          let [If, bf] = ff;
          return (0, Ef.jsx)(sf, {
            plugin: If,
            callbacks: bf,
            disabled: tf
          }, If)
        }))
      });
      return If ? Df : (0, Ef.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Ef.jsx)("div", {
          className: "SectionTitle",
          children: bf("worldBuilder:pluginsSection")
        }), Df]
      })
    }

    function sf(ff) {
      let {
        plugin: tf,
        callbacks: {
          isEnabled: If,
          XT: bf
        },
        disabled: Lf
      } = ff;
      const {
        t: af
      } = (0, nf.B)(), df = If();
      return (0, Ef.jsxs)("div", {
        className: ef()("PluginCard", {
          PluginCardEnabled: df,
          PluginCardDisabledForm: Lf
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Lf || void 0,
        onClick: () => {
          Lf || bf(!df)
        },
        children: [(0, Ef.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Ef.jsx)("img", {
            src: `/textures/games/classic/customGames/${tf}.png`,
            alt: tf
          })
        }), (0, Ef.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Ef.jsx)("div", {
            className: "PluginCardTitle",
            children: af(Df[tf])
          }), (0, Ef.jsx)("div", {
            className: "PluginCardDescription",
            children: af(zf[tf])
          })]
        }), (0, Ef.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: af(df ? "general:on" : "general:off")
        })]
      })
    }
    const Df = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      zf = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37074: (ff, tf, If) => {
    If.d(tf, {
      c: () => df,
      e: () => sf
    });
    If(77);
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(6368),
      nf = If(440),
      Ef = If(1379),
      af = If(1474);

    function df(ff) {
      let {
        value: tf,
        onChange: If,
        showAll: bf,
        disabled: df = !1
      } = ff;
      const {
        t: sf
      } = (0, Ef.B)();
      return (0, af.jsxs)("div", {
        className: ef()("BloxdForm GamemodeForm", {
          BasicOptions: !bf
        }),
        children: [(0, af.jsx)("div", {
          className: "SectionTitle",
          children: sf("classic:defaultGamemode")
        }), (0, af.jsx)("div", {
          className: "SectionBody",
          children: Lf.B.map((ff => bf || (0, Lf.y)(ff) ? (0, af.jsx)("button", {
            type: "button",
            className: ef()("WorldGamemode", {
              Selected: tf === ff
            }),
            disabled: df,
            onClick: () => {
              If(ff)
            },
            style: {
              "--background-image": `url(${nf.v[ff]})`
            },
            children: nf.t[ff]
          }, ff) : null))
        })]
      })
    }

    function sf(ff) {
      let {
        mapTypes: tf,
        value: If,
        onChange: bf,
        showAll: df,
        disabled: sf = !1,
        children: Df
      } = ff;
      const {
        t: zf
      } = (0, Ef.B)();
      return (0, af.jsxs)("div", {
        className: ef()("BloxdForm MapTypeForm", {
          BasicOptions: !df
        }),
        children: [(0, af.jsx)("div", {
          className: "SectionTitle",
          children: zf("customLobby:mapType")
        }), (0, af.jsx)("div", {
          className: "SectionBody",
          children: tf.map((ff => df || (0, Lf.z)(ff) ? (0, af.jsx)("button", {
            type: "button",
            className: ef()("MapType", {
              Selected: If === ff
            }),
            disabled: sf,
            onClick: () => {
              bf(ff)
            },
            style: {
              "--background-image": `url(${nf.o[ff]})`
            },
            children: nf.n[ff]
          }, ff) : null))
        }), Df]
      })
    }
  },
  7095: () => {},
  37063: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);