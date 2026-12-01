export const id = 125;
export const ids = [125];
export const modules = {
  38515: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(72),
      Cr = tr(5728),
      br = tr(1423);

    function kr(rr) {
      let {
        locked: Lr,
        children: tr
      } = rr;
      const pr = (0, Kr.useRef)(null),
        kr = (0, Cr.b)(pr, "y");
      return (0, br.jsx)("div", {
        ref: pr,
        className: sr()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: kr.before,
          CreateCustomLobbyBodyMoreBelow: kr.after
        }),
        "data-pad-ignore": Lr || void 0,
        children: tr
      })
    }
  },
  38673: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      showFirstWorldSetupPopup: () => ar
    });
    tr(6197), tr(38504);
    var pr = tr(5780),
      sr = tr(72),
      Kr = tr(5741),
      Cr = tr(1317),
      br = tr(1583),
      kr = tr(38515),
      Sr = tr(6200),
      Rr = tr(1678),
      Nr = tr(5079),
      yr = tr(38513),
      qr = tr(5778),
      Br = tr(1423);

    function ar(rr) {
      const Lr = {
        requested: !1,
        closed: !1
      };
      br.NotificationProvider.showCustomPopup({
        body: tr => (0, Br.jsx)(er, {
          flow: Lr,
          close: tr,
          ...rr
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Lr.closed = !0, Lr.requested || (0, qr.g)()
        }
      })
    }

    function er(rr) {
      let {
        flow: Lr,
        close: tr,
        onCreating: br,
        onCreated: ar,
        onFailedClosed: er,
        join: Zr
      } = rr;
      const {
        t: vr
      } = (0, Cr.z)(), [wr, xr] = (0, sr.useState)(pr.w), [jr, gr] = (0, sr.useState)(!1), [cr, lr] = (0, sr.useState)(""), fr = (0, Nr.d)();
      (0, sr.useEffect)((() => {
        (0, qr.n)()
      }), []);
      const ur = rr => ({
        isEnabled: () => wr.plugins[rr],
        UH: Lr => {
          (0, qr.i)({
            plugin: rr,
            enabled: Lr
          }), xr({
            ...wr,
            plugins: {
              ...wr.plugins,
              [rr]: Lr
            }
          })
        }
      });
      return (0, Br.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Br.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Br.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: vr("homePage:myWorld")
          })
        }), (0, Br.jsx)(kr.d, {
          locked: jr,
          children: (0, Br.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Br.jsx)(yr.e, {
              value: wr.defaultGamemode,
              onChange: rr => {
                (0, pr.z)(rr) && rr !== wr.defaultGamemode && ((0, qr.i)({
                  defaultGamemode: rr
                }), xr({
                  ...wr,
                  defaultGamemode: rr
                }))
              },
              showAll: !1,
              disabled: jr
            }), (0, Br.jsx)(yr.i, {
              mapTypes: pr.i,
              value: wr.mapType,
              onChange: rr => {
                (0, pr.D)(rr) && rr !== wr.mapType && ((0, qr.i)({
                  mapType: rr
                }), xr({
                  ...wr,
                  mapType: rr
                }))
              },
              showAll: !1,
              disabled: jr
            }), (0, Br.jsx)(Sr.d, {
              callbacks: {
                dayNight: ur("dayNight"),
                fallDamage: ur("fallDamage"),
                survivalGuns: ur("survivalGuns")
              },
              disabled: jr,
              advancedMode: !1
            })]
          })
        }), (0, Br.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Br.jsx)(Rr.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: jr,
            onClick: () => {
              Lr.requested = !0, gr(!0), br(!0), lr(""), (0, qr.k)(wr), Kr.c.createPersonalWorld(wr).then((rr => {
                br(!1);
                const pr = ar(rr);
                !Lr.closed && fr.current ? (tr(), Zr(rr)) : pr || (0, qr.g)()
              }), (rr => {
                if (console.error("Failed to create personal world:", rr), br(!1), Lr.requested = !1, Lr.closed || !fr.current) return (0, qr.g)(), void er(rr);
                lr(rr.message), gr(!1)
              }))
            },
            children: vr("general:play")
          }), cr && (0, Br.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: cr
          })]
        })]
      })
    }
  },
  6200: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(5780),
      Cr = tr(1317),
      br = tr(1423);
    const kr = [...Kr.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Sr(rr) {
      const {
        disabled: Lr,
        hideWrapper: tr
      } = rr, {
        t: pr
      } = (0, Cr.z)(), Sr = rr.advancedMode ? kr.map((Lr => [Lr, rr.callbacks[Lr]])) : Kr.l.map((Lr => [Lr, rr.callbacks[Lr]])), Nr = (0, br.jsx)("div", {
        className: sr()("PluginsGrid", {
          SectionBody: !tr
        }),
        children: Sr.map((rr => {
          let [tr, pr] = rr;
          return (0, br.jsx)(Rr, {
            plugin: tr,
            callbacks: pr,
            disabled: Lr
          }, tr)
        }))
      });
      return tr ? Nr : (0, br.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, br.jsx)("div", {
          className: "SectionTitle",
          children: pr("worldBuilder:pluginsSection")
        }), Nr]
      })
    }

    function Rr(rr) {
      let {
        plugin: Lr,
        callbacks: {
          isEnabled: tr,
          UH: pr
        },
        disabled: Kr
      } = rr;
      const {
        t: kr
      } = (0, Cr.z)(), Sr = tr();
      return (0, br.jsxs)("div", {
        className: sr()("PluginCard", {
          PluginCardEnabled: Sr,
          PluginCardDisabledForm: Kr
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Kr || void 0,
        onClick: () => {
          Kr || pr(!Sr)
        },
        children: [(0, br.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, br.jsx)("img", {
            src: `/textures/games/classic/customGames/${Lr}.png`,
            alt: Lr
          })
        }), (0, br.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, br.jsx)("div", {
            className: "PluginCardTitle",
            children: kr(Nr[Lr])
          }), (0, br.jsx)("div", {
            className: "PluginCardDescription",
            children: kr(yr[Lr])
          })]
        }), (0, br.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: kr(Sr ? "general:on" : "general:off")
        })]
      })
    }
    const Nr = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      yr = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38513: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Sr,
      i: () => Rr
    });
    tr(72);
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(5780),
      Cr = tr(375),
      br = tr(1317),
      kr = tr(1423);

    function Sr(rr) {
      let {
        value: Lr,
        onChange: tr,
        showAll: pr,
        disabled: Sr = !1
      } = rr;
      const {
        t: Rr
      } = (0, br.z)();
      return (0, kr.jsxs)("div", {
        className: sr()("BloxdForm GamemodeForm", {
          BasicOptions: !pr
        }),
        children: [(0, kr.jsx)("div", {
          className: "SectionTitle",
          children: Rr("classic:defaultGamemode")
        }), (0, kr.jsx)("div", {
          className: "SectionBody",
          children: Kr.I.map((rr => pr || (0, Kr.z)(rr) ? (0, kr.jsx)("button", {
            type: "button",
            className: sr()("WorldGamemode", {
              Selected: Lr === rr
            }),
            disabled: Sr,
            onClick: () => {
              tr(rr)
            },
            style: {
              "--background-image": `url(${Cr.r[rr]})`
            },
            children: Cr.q[rr]
          }, rr) : null))
        })]
      })
    }

    function Rr(rr) {
      let {
        mapTypes: Lr,
        value: tr,
        onChange: pr,
        showAll: Sr,
        disabled: Rr = !1,
        children: Nr
      } = rr;
      const {
        t: yr
      } = (0, br.z)();
      return (0, kr.jsxs)("div", {
        className: sr()("BloxdForm MapTypeForm", {
          BasicOptions: !Sr
        }),
        children: [(0, kr.jsx)("div", {
          className: "SectionTitle",
          children: yr("customLobby:mapType")
        }), (0, kr.jsx)("div", {
          className: "SectionBody",
          children: Lr.map((rr => Sr || (0, Kr.D)(rr) ? (0, kr.jsx)("button", {
            type: "button",
            className: sr()("MapType", {
              Selected: tr === rr
            }),
            disabled: Rr,
            onClick: () => {
              pr(rr)
            },
            style: {
              "--background-image": `url(${Cr.m[rr]})`
            },
            children: Cr.k[rr]
          }, rr) : null))
        }), Nr]
      })
    }
  },
  6197: () => {},
  38504: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);