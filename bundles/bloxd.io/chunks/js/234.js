export const id = 234;
export const ids = [234];
export const modules = {
  37003: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      CreateCustomLobby: () => es
    });
    Gs(37007);
    var us = Gs(6450),
      ns = Gs(67),
      cs = Gs(2034),
      Es = Gs(1294),
      Ks = Gs.n(Es),
      bs = Gs(5450),
      os = Gs(1315),
      Zs = Gs(1396),
      Us = Gs(2710),
      Ps = Gs(1733),
      xs = Gs(37011),
      qs = Gs(1389),
      ks = Gs(119),
      Qs = Gs(1817),
      Ms = Gs(22),
      ls = Gs(1740),
      Cs = Gs(701),
      ms = Gs(7210),
      gs = Gs(123),
      rs = Gs(743),
      Ds = Gs(394),
      ys = Gs(7218),
      Fs = Gs(1656),
      zs = Gs(37020),
      Os = Gs(37029),
      Is = Gs(1481);

    function es(ss) {
      var ws, Gs, Es, es;
      let {
        gameNameWithVariation: Bs,
        close: Hs,
        initialDefaultGamemode: Ts
      } = ss;
      const {
        t: hs
      } = (0, qs.B)(), Ss = (0, Qs.useNavigatePreserveSearch)(), [ts, Rs] = (0, ns.useState)("Enter"), [Ws, Vs] = (0, ns.useState)(""), Ls = ns.useRef(null), ps = null === (ws = gs.d[Bs]) || void 0 === ws ? void 0 : ws.showWorldsInsteadOfCustomLobbies, vs = ps ? 1 : null === (Gs = gs.d[Bs]) || void 0 === Gs ? void 0 : Gs.customLobbyCustomSchematicLimit, [Ys, as] = (0, ns.useState)(!ps);
      Ts || (Ts = "classic_creative" === Bs || "classic_creativeFlat" === Bs ? "creative" : "classic" === Bs ? "peaceful" : "survival");
      const fs = {
        baseOptions: {
          gameNameWithVariation: ps ? "classic" : Bs,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Bs ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      ps && (fs.worldOptions = {
        defaultGamemode: Ts,
        disableProtectors: !1,
        spawnProtection: !0,
        disableTpRequests: !1,
        disableTribeCreation: !1,
        disableLobbySpawn: !1,
        voidDeathHeight: -1e4,
        worldBorder: null,
        disableFallDamage: !0,
        disableMobs: !1,
        disableReplays: !1,
        worldGenSeed: "",
        enableSmpMarketplace: !1,
        enableSurvivalGuns: !1,
        enableSpawnReset: !1,
        enableDayNight: !0
      });
      const [Ns, Xs] = (0, ns.useState)(fs), [As, ds] = (0, ns.useState)(null);

      function is(ss, ws) {
        Xs({
          ...Ns,
          baseOptions: {
            ...Ns.baseOptions,
            [ss]: ws
          }
        })
      }

      function sw(ss, ws) {
        Xs({
          ...Ns,
          listedOptions: {
            ...Ns.listedOptions,
            [ss]: ws
          }
        })
      }

      function ww(ss, ws) {
        Xs({
          ...Ns,
          worldOptions: {
            ...Ns.worldOptions,
            [ss]: ws
          }
        })
      }

      function Gw(ss) {
        Xs({
          ...Ns,
          mapOptions: {
            ...Ns.mapOptions,
            ...ss
          }
        })
      }(0, ns.useEffect)((() => {
        Us.b.getNewStarterName().then((ss => {
          Xs((ws => "" !== ws.baseOptions.name ? ws : {
            ...ws,
            baseOptions: {
              ...ws.baseOptions,
              name: ss
            }
          }))
        })).catch((ss => {
          console.error("Error getting new starter name:", ss)
        }))
      }), []), (0, ns.useEffect)((() => {
        "customSchematic" === Ns.mapOptions.mapType && null === As && (0, os.postJsonWithMetricsCookiesAndJsonResponse)(`${Zs.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ss => {
          ds(ss)
        }))
      }), [Ns.mapOptions.mapType, As]);
      const uw = {
          tpRequests: {
            isEnabled: () => !Ns.worldOptions.disableTpRequests,
            Rm: ss => {
              ww("disableTpRequests", !ss)
            }
          },
          spawnProtection: {
            isEnabled: () => Ns.worldOptions.spawnProtection,
            Rm: ss => {
              ww("spawnProtection", ss)
            }
          },
          spawnReset: {
            isEnabled: () => Ns.worldOptions.enableSpawnReset,
            Rm: ss => {
              ww("enableSpawnReset", ss)
            }
          },
          smpMarketplace: {
            isEnabled: () => Ns.worldOptions.enableSmpMarketplace,
            Rm: ss => {
              ww("enableSmpMarketplace", ss)
            }
          },
          survivalGuns: {
            isEnabled: () => Ns.worldOptions.enableSurvivalGuns,
            Rm: ss => {
              ww("enableSurvivalGuns", ss)
            }
          },
          fallDamage: {
            isEnabled: () => !Ns.worldOptions.disableFallDamage,
            Rm: ss => {
              ww("disableFallDamage", !ss)
            }
          },
          dayNight: {
            isEnabled: () => Ns.worldOptions.enableDayNight,
            Rm: ss => {
              ww("enableDayNight", ss)
            }
          }
        },
        nw = "Enter" !== ts,
        Ew = (0, Is.jsx)(ms.f, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== ts,
          children: (0, Is.jsx)(cs.c, {
            domRef: Ls,
            onValueChange: (ss, ws) => {
              const Gs = (0, Ds.mb)(ss);
              is("name", Gs), Ls.current.value = Gs
            },
            maxLength: Ds.H,
            defaultValue: Ns.baseOptions.name
          })
        });
      return (0, Is.jsxs)("div", {
        className: Ks()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === ts,
          AdvancedMode: Ys
        }),
        children: ["Success" === ts && (0, Is.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Is.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Is.jsx)(Fs.e, {
              name: "check"
            }), (0, Is.jsx)(ls.e, {})]
          }), (0, Is.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Is.jsx)(Ps.q, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Ms.p)("worldCreation"), Ss((0, ks.b)(Bs, Ns.baseOptions.name))
              },
              children: hs("homePage:joinLobbyName", {
                lobbyName: Ns.baseOptions.name
              })
            })
          })]
        }), (0, Is.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Is.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: hs(ps ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, Is.jsx)(Os.e, {
          locked: nw,
          children: (0, Is.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Ys && Ew, Ys && (0, Is.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Is.jsx)("div", {
                className: "SectionTitle",
                children: hs("customLobby:generalOptions")
              }), (0, Is.jsxs)("div", {
                className: "SectionBody",
                children: [Ew, (0, Is.jsx)(ms.f, {
                  label: "customLobby:visibility",
                  circleInfoText: hs("customLobby:visibilityDescription"),
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)(bs.b, {
                    options: us.s.map((ss => ({
                      value: ss,
                      label: us.f[ss]
                    }))),
                    value: Ns.baseOptions.visibility,
                    onChange: ss => {
                      is("visibility", ss.value)
                    }
                  })
                })]
              })]
            }), ps && (0, Is.jsx)(zs.e, {
              value: Ns.worldOptions.defaultGamemode,
              onChange: ss => {
                ww("defaultGamemode", ss)
              },
              showAll: Ys,
              disabled: nw
            }), (ps || !(0, Cs.H)(vs) && vs > 0) && (0, Is.jsx)(zs.i, {
              mapTypes: ps ? us.C : us.p,
              value: Ns.mapOptions.mapType,
              onChange: ss => {
                const ws = {
                  mapType: ss
                };
                "customSchematic" !== ss && (ws.schematicIdList = []), Gw(ws)
              },
              showAll: Ys,
              disabled: nw,
              children: "customSchematic" === Ns.mapOptions.mapType && (0, Is.jsxs)(Is.Fragment, {
                children: [(0, Is.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [ps && hs("customLobby:selectWorldSchematic"), !ps && hs("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: vs
                  })]
                }), (0, Is.jsx)("div", {
                  className: Ks()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== ts
                  }),
                  children: (0, Is.jsx)(xs.c, {
                    loading: null === As,
                    schematics: null !== As && void 0 !== As ? As : [],
                    onSchematicPicked: function(ss) {
                      const ws = Ns.mapOptions.schematicIdList;
                      if (ws.includes(ss.schematicId)) Gw({
                        schematicIdList: ws.filter((ws => ws !== ss.schematicId))
                      });
                      else {
                        if (vs && Ns.mapOptions.schematicIdList.length >= vs) return;
                        Gw({
                          schematicIdList: [...Ns.mapOptions.schematicIdList, ss.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Ns.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Ys && (0, Is.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Is.jsx)("div", {
                className: "SectionTitle",
                children: hs("customLobby:listedOptions")
              }), (0, Is.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Is.jsx)(ms.f, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)(cs.c, {
                    onValueChange: (ss, ws) => {
                      sw("description", ss)
                    },
                    maxLength: 100,
                    defaultValue: Ns.listedOptions.description
                  })
                }), (0, Is.jsx)(ms.f, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)("div", {
                    className: "OtherInput",
                    children: (0, Is.jsx)("input", {
                      type: "color",
                      value: Ns.listedOptions.color,
                      onChange: ss => {
                        sw("color", ss.target.value)
                      }
                    })
                  })
                }), (0, Is.jsx)(ms.f, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)(cs.c, {
                    onValueChange: (ss, ws) => {
                      sw("emojis", ss)
                    },
                    maxLength: 6,
                    defaultValue: Ns.listedOptions.emojis
                  })
                })]
              })]
            }), Ys && ps && (0, Is.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Is.jsx)("div", {
                className: "SectionTitle",
                children: hs("customLobby:advancedOptions")
              }), (0, Is.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Is.jsx)(ms.f, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)(cs.c, {
                    onValueChange: (ss, ws) => {
                      ww("worldGenSeed", ss)
                    },
                    maxLength: Ds.H
                  })
                }), (0, Is.jsx)(ms.f, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)(ms.d, {
                    checked: Ns.worldOptions.disableProtectors,
                    setChecked: ss => {
                      ww("disableProtectors", ss)
                    }
                  })
                }), (0, Is.jsx)(ms.f, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)(ms.d, {
                    checked: Ns.worldOptions.disableTribeCreation,
                    setChecked: ss => {
                      ww("disableTribeCreation", ss)
                    }
                  })
                }), (0, Is.jsx)(ms.f, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)("input", {
                    type: "number",
                    max: rs.C,
                    value: null !== (Es = Ns.worldOptions.voidDeathHeight) && void 0 !== Es ? Es : "",
                    onChange: ss => {
                      const ws = parseInt(ss.target.value);
                      ww("voidDeathHeight", isNaN(ws) ? null : ws)
                    }
                  })
                }), (0, Is.jsx)(ms.f, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)(ms.d, {
                    checked: Ns.worldOptions.disableLobbySpawn,
                    setChecked: ss => {
                      ww("disableLobbySpawn", ss)
                    }
                  })
                }), (0, Is.jsx)(ms.f, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)("input", {
                    type: "number",
                    min: rs.G,
                    max: rs.E,
                    value: null !== (es = Ns.worldOptions.worldBorder) && void 0 !== es ? es : "",
                    onChange: ss => {
                      const ws = parseInt(ss.target.value);
                      ww("worldBorder", isNaN(ws) ? null : ws)
                    }
                  })
                }), (0, Is.jsx)(ms.f, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)(ms.d, {
                    checked: Ns.worldOptions.disableMobs,
                    setChecked: ss => {
                      ww("disableMobs", ss)
                    }
                  })
                }), (0, Is.jsx)(ms.f, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== ts,
                  children: (0, Is.jsx)(ms.d, {
                    checked: !0 === Ns.worldOptions.disableReplays,
                    setChecked: ss => {
                      ww("disableReplays", ss)
                    }
                  })
                })]
              })]
            }), ps && (0, Is.jsx)(ys.d, {
              callbacks: uw,
              disabled: "Enter" !== ts,
              advancedMode: Ys
            })]
          })
        }), (0, Is.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Is.jsx)(Ps.q, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== ts,
            onClick: () => {
              !async function() {
                if ("Enter" === ts) {
                  Rs("Loading"), Vs("");
                  try {
                    await Us.b.createCustomLobby(Ns), Rs("Success")
                  } catch (ss) {
                    Vs(ss.message), console.error(ss.message), Rs("Enter")
                  }
                }
              }()
            },
            children: hs("general:create")
          }), ps && (0, Is.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": nw || void 0,
            children: (0, Is.jsx)(ms.f, {
              label: "customLobby:showAdvancedOptions",
              disabled: nw,
              onLabelClick: () => {
                as(!Ys)
              },
              children: (0, Is.jsx)(ms.d, {
                checked: Ys,
                setChecked: as
              })
            })
          }), Ws && (0, Is.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Ws
          })]
        })]
      })
    }
  },
  37029: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(67),
      Es = Gs(6407),
      Ks = Gs(1481);

    function bs(ss) {
      let {
        locked: ws,
        children: Gs
      } = ss;
      const us = (0, cs.useRef)(null),
        bs = (0, Es.d)(us, "y");
      return (0, Ks.jsx)("div", {
        ref: us,
        className: ns()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: bs.before,
          CreateCustomLobbyBodyMoreBelow: bs.after
        }),
        "data-pad-ignore": ws || void 0,
        children: Gs
      })
    }
  },
  37011: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      f: () => Ps
    });
    var us = Gs(67),
      ns = Gs(1618),
      cs = Gs(1389),
      Es = Gs(1749),
      Ks = Gs(5850),
      bs = Gs(7207),
      os = Gs(1481);

    function Zs(ss) {
      let {
        loading: ws,
        schematics: Gs,
        onSchematicPicked: us,
        selectedSchematicIdList: ns = [],
        disableAutoExport: bs
      } = ss;
      const {
        t: Zs
      } = (0, cs.B)();
      return (0, os.jsxs)("div", {
        className: "SchematicList",
        children: [ws && (0, os.jsx)(Es.d, {}), !ws && 0 === Gs.length && (0, os.jsx)("div", {
          className: "NoSchematicsText",
          children: Zs("worldBuilder:noSavedSchematic")
        }), !ws && Gs.map((ss => (0, os.jsx)(Ks.h, {
          source: {
            type: "schematic",
            schematic: ss
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            us(ss)
          },
          isSelected: ns.includes(ss.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ss.isAutoExported && bs,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ss.schematicId)))]
      })
    }

    function Us(ss) {
      let {
        ownedSchematics: ws,
        currentWorldSchematicId: Gs,
        onClose: ns
      } = ss;
      const {
        t: Es
      } = (0, cs.B)(), [Ks, Us] = (0, us.useState)(null);
      return (0, os.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Ks && (0, os.jsxs)(os.Fragment, {
          children: [(0, os.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Es("worldBuilder:schematicList")
          }), (0, os.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Es("worldBuilder:clickSchematicForOptions")
          }), (0, os.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, os.jsx)(Zs, {
              loading: !1,
              schematics: ws,
              onSchematicPicked: ss => {
                Us(ss)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Ks && (0, os.jsx)(bs.h, {
          schematic: Ks,
          inSourceWorld: Ks.schematicId === Gs,
          onSchematicUpdate: ss => {
            Us(ss)
          },
          onClose: () => {
            Us(null), ns()
          }
        })]
      })
    }

    function Ps(ss) {
      let {
        ownedSchematics: ws,
        currentWorldSchematicId: Gs,
        onClose: us
      } = ss;
      ns.NotificationProvider.showCustomPopup({
        body: ss => (0, os.jsx)(Us, {
          ownedSchematics: ws,
          currentWorldSchematicId: Gs,
          onClose: ss
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: us,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37020: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      i: () => Zs
    });
    Gs(67);
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(6450),
      Es = Gs(405),
      Ks = Gs(1389),
      bs = Gs(1481);

    function os(ss) {
      let {
        value: ws,
        onChange: Gs,
        showAll: us,
        disabled: os = !1
      } = ss;
      const {
        t: Zs
      } = (0, Ks.B)();
      return (0, bs.jsxs)("div", {
        className: ns()("BloxdForm GamemodeForm", {
          BasicOptions: !us
        }),
        children: [(0, bs.jsx)("div", {
          className: "SectionTitle",
          children: Zs("classic:defaultGamemode")
        }), (0, bs.jsx)("div", {
          className: "SectionBody",
          children: cs.B.map((ss => us || (0, cs.v)(ss) ? (0, bs.jsx)("button", {
            type: "button",
            className: ns()("WorldGamemode", {
              Selected: ws === ss
            }),
            disabled: os,
            onClick: () => {
              Gs(ss)
            },
            style: {
              "--background-image": `url(${Es.B[ss]})`
            },
            children: Es.x[ss]
          }, ss) : null))
        })]
      })
    }

    function Zs(ss) {
      let {
        mapTypes: ws,
        value: Gs,
        onChange: us,
        showAll: os,
        disabled: Zs = !1,
        children: Us
      } = ss;
      const {
        t: Ps
      } = (0, Ks.B)();
      return (0, bs.jsxs)("div", {
        className: ns()("BloxdForm MapTypeForm", {
          BasicOptions: !os
        }),
        children: [(0, bs.jsx)("div", {
          className: "SectionTitle",
          children: Ps("customLobby:mapType")
        }), (0, bs.jsx)("div", {
          className: "SectionBody",
          children: ws.map((ss => os || (0, cs.x)(ss) ? (0, bs.jsx)("button", {
            type: "button",
            className: ns()("MapType", {
              Selected: Gs === ss
            }),
            disabled: Zs,
            onClick: () => {
              us(ss)
            },
            style: {
              "--background-image": `url(${Es.r[ss]})`
            },
            children: Es.n[ss]
          }, ss) : null))
        }), Us]
      })
    }
  },
  37007: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);