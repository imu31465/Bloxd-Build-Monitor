export const id = 140;
export const ids = [140];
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
  40204: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      showFirstWorldSetupPopup: () => Cf
    });
    If(7095), If(37063);
    var bf = If(6368),
      ef = If(77),
      Lf = If(2802),
      nf = If(1379),
      Ef = If(1641),
      af = If(37081),
      df = If(1686),
      sf = If(7100),
      Df = If(1768),
      zf = If(2728),
      uf = If(37074),
      Xf = If(6365),
      of = If(1474);

    function Cf(ff) {
      const tf = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      Ef.NotificationProvider.showCustomPopup({
        body: If => (0, of.jsx)(wf, {
          flow: tf,
          close: If,
          ...ff
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          tf.requestClose("x")
        },
        dismiss: () => {
          tf.requestClose("back")
        },
        onClose: () => {
          tf.closed = !0, tf.requested || (0, Xf.k)("none")
        }
      })
    }

    function wf(ff) {
      let {
        flow: tf,
        close: If,
        onCreating: Ef,
        onCreated: Cf,
        onFailedClosed: wf,
        join: Uf
      } = ff;
      const {
        t: Jf
      } = (0, nf.B)(), [rf, Tf] = (0, ef.useState)(bf.v), [Of, kf] = (0, ef.useState)(!1), [Kf, lf] = (0, ef.useState)(!1), [Bf, Qf] = (0, ef.useState)(""), Yf = (0, ef.useRef)(performance.now()), Af = (0, zf.b)();
      (0, ef.useEffect)((() => {
        (0, Xf.s)()
      }), []);
      const Sf = () => (performance.now() - Yf.current) / 1e3,
        Vf = ff => ({
          isEnabled: () => rf.plugins[ff],
          XT: tf => {
            (0, Xf.o)({
              plugin: ff,
              enabled: tf
            }), Tf({
              ...rf,
              plugins: {
                ...rf.plugins,
                [ff]: tf
              }
            })
          }
        }),
        jf = ff => {
          (0, Xf.d)(ff, Sf()), tf.requested = !0, lf(!0), Ef(!0), Qf(""), (0, Xf.q)(rf), Lf.e.createPersonalWorld(rf).then((ff => {
            Ef(!1);
            const bf = Cf(ff);
            !tf.closed && Af.current ? (If(), Uf(ff)) : bf || (0, Xf.k)("ls")
          }), (ff => {
            if (console.error("Failed to create personal world:", ff), Ef(!1), tf.requested = !1, tf.closed || !Af.current) return (0, Xf.k)("none"), void wf(ff);
            Qf(ff.message), lf(!1)
          }))
        };
      (0, ef.useLayoutEffect)((() => {
        tf.requestClose = ff => {
          if (tf.requested || Bf) return (0, Xf.d)(ff, Sf()), void If();
          jf(ff)
        }
      }));
      const Rf = (0, Xf.c)(rf, Jf);
      return (0, of.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, of.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, of.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Jf("homePage:myWorld")
          })
        }), (0, of.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, of.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: Rf
          }), (0, of.jsx)(Df.q, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: Kf,
            onClick: () => {
              jf("play")
            },
            children: Jf("general:play")
          }), Bf && (0, of.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Bf
          }), (0, of.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": Of,
            disabled: Kf,
            onClick: () => {
              Of || (0, Xf.g)(), kf(!Of)
            },
            children: [Jf("general:customize"), (0, of.jsx)(df.b, {
              name: Of ? "caret-up" : "caret-down"
            })]
          })]
        }), Of && (0, of.jsx)(af.e, {
          locked: Kf,
          children: (0, of.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, of.jsx)(uf.c, {
              value: rf.defaultGamemode,
              onChange: ff => {
                (0, bf.y)(ff) && ff !== rf.defaultGamemode && ((0, Xf.o)({
                  defaultGamemode: ff
                }), Tf({
                  ...rf,
                  defaultGamemode: ff
                }))
              },
              showAll: !1,
              disabled: Kf
            }), (0, of.jsx)(uf.e, {
              mapTypes: bf.f,
              value: rf.mapType,
              onChange: ff => {
                (0, bf.z)(ff) && ff !== rf.mapType && ((0, Xf.o)({
                  mapType: ff
                }), Tf({
                  ...rf,
                  mapType: ff
                }))
              },
              showAll: !1,
              disabled: Kf
            }), (0, of.jsx)(sf.c, {
              callbacks: {
                dayNight: Vf("dayNight"),
                fallDamage: Vf("fallDamage"),
                survivalGuns: Vf("survivalGuns")
              },
              disabled: Kf,
              advancedMode: !1
            })]
          })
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