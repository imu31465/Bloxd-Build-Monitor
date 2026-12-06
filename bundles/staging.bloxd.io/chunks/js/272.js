export const id = 272;
export const ids = [272];
export const modules = {
  39243: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      CreateCustomLobby: () => Fs
    });
    ts(39245);
    var ks = ts(6071),
      os = ts(49),
      Es = ts(2025),
      Ps = ts(1325),
      Os = ts.n(Ps),
      zs = ts(5070),
      hs = ts(1350),
      ps = ts(1438),
      xs = ts(6027),
      Ds = ts(1766),
      qs = ts(39253),
      fs = ts(1428),
      Hs = ts(103),
      Ts = ts(1839),
      Ms = ts(12),
      ws = ts(1775),
      Xs = ts(707),
      As = ts(6792),
      Ss = ts(108),
      us = ts(727),
      ns = ts(380),
      vs = ts(6803),
      ls = ts(1679),
      Vs = ts(39257),
      Gs = ts(39266),
      as = ts(1516);

    function Fs(ss) {
      var Cs, ts, Ps, Fs;
      let {
        gameNameWithVariation: Bs,
        close: bs,
        initialDefaultGamemode: cs
      } = ss;
      const {
        t: Ks
      } = (0, fs.F)(), Rs = (0, Ts.useNavigatePreserveSearch)(), [Ls, gs] = (0, os.useState)("Enter"), [Us, ys] = (0, os.useState)(""), Ws = os.useRef(null), is = null === (Cs = Ss.d[Bs]) || void 0 === Cs ? void 0 : Cs.showWorldsInsteadOfCustomLobbies, rs = is ? 1 : null === (ts = Ss.d[Bs]) || void 0 === ts ? void 0 : ts.customLobbyCustomSchematicLimit, [Zs, Qs] = (0, os.useState)(!is);
      cs || (cs = "classic_creative" === Bs || "classic_creativeFlat" === Bs ? "creative" : "classic" === Bs ? "peaceful" : "survival");
      const Is = {
        baseOptions: {
          gameNameWithVariation: is ? "classic" : Bs,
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
      is && (Is.worldOptions = {
        defaultGamemode: cs,
        disableProtectors: !1,
        spawnProtection: !0,
        disableTpRequests: !1,
        disableTribeCreation: !1,
        disableLobbySpawn: !1,
        voidDeathHeight: -1e4,
        worldBorder: null,
        disableFallDamage: !0,
        disableMobs: !1,
        worldGenSeed: "",
        enableSmpMarketplace: !1,
        enableSurvivalGuns: !1,
        enableSpawnReset: !1,
        enableDayNight: !0
      });
      const [Ys, ds] = (0, os.useState)(Is), [es, Ns] = (0, os.useState)(null);

      function ms(ss, Cs) {
        ds({
          ...Ys,
          baseOptions: {
            ...Ys.baseOptions,
            [ss]: Cs
          }
        })
      }

      function sC(ss, Cs) {
        ds({
          ...Ys,
          listedOptions: {
            ...Ys.listedOptions,
            [ss]: Cs
          }
        })
      }

      function CC(ss, Cs) {
        ds({
          ...Ys,
          worldOptions: {
            ...Ys.worldOptions,
            [ss]: Cs
          }
        })
      }

      function tC(ss) {
        ds({
          ...Ys,
          mapOptions: {
            ...Ys.mapOptions,
            ...ss
          }
        })
      }(0, os.useEffect)((() => {
        xs.d.getNewStarterName().then((ss => {
          ds((Cs => "" !== Cs.baseOptions.name ? Cs : {
            ...Cs,
            baseOptions: {
              ...Cs.baseOptions,
              name: ss
            }
          }))
        })).catch((ss => {
          console.error("Error getting new starter name:", ss)
        }))
      }), []), (0, os.useEffect)((() => {
        "customSchematic" === Ys.mapOptions.mapType && null === es && (0, hs.postJsonWithMetricsCookiesAndJsonResponse)(`${ps.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ss => {
          Ns(ss)
        }))
      }), [Ys.mapOptions.mapType, es]);
      const kC = {
          tpRequests: {
            isEnabled: () => !Ys.worldOptions.disableTpRequests,
            wG: ss => {
              CC("disableTpRequests", !ss)
            }
          },
          spawnProtection: {
            isEnabled: () => Ys.worldOptions.spawnProtection,
            wG: ss => {
              CC("spawnProtection", ss)
            }
          },
          spawnReset: {
            isEnabled: () => Ys.worldOptions.enableSpawnReset,
            wG: ss => {
              CC("enableSpawnReset", ss)
            }
          },
          smpMarketplace: {
            isEnabled: () => Ys.worldOptions.enableSmpMarketplace,
            wG: ss => {
              CC("enableSmpMarketplace", ss)
            }
          },
          survivalGuns: {
            isEnabled: () => Ys.worldOptions.enableSurvivalGuns,
            wG: ss => {
              CC("enableSurvivalGuns", ss)
            }
          },
          fallDamage: {
            isEnabled: () => !Ys.worldOptions.disableFallDamage,
            wG: ss => {
              CC("disableFallDamage", !ss)
            }
          },
          dayNight: {
            isEnabled: () => Ys.worldOptions.enableDayNight,
            wG: ss => {
              CC("enableDayNight", ss)
            }
          }
        },
        oC = "Enter" !== Ls,
        EC = (0, as.jsx)(As.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Ls,
          children: (0, as.jsx)(Es.c, {
            domRef: Ws,
            onValueChange: (ss, Cs) => {
              const ts = (0, ns.jb)(ss);
              ms("name", ts), Ws.current.value = ts
            },
            maxLength: ns.F,
            defaultValue: Ys.baseOptions.name
          })
        });
      return (0, as.jsxs)("div", {
        className: Os()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Ls,
          AdvancedMode: Zs
        }),
        children: ["Success" === Ls && (0, as.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, as.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, as.jsx)(ls.c, {
              name: "check"
            }), (0, as.jsx)(ws.e, {})]
          }), (0, as.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, as.jsx)(Ds.h, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Ms.g)("worldCreation"), Rs((0, Hs.b)(Bs, Ys.baseOptions.name))
              },
              children: Ks("homePage:joinLobbyName", {
                lobbyName: Ys.baseOptions.name
              })
            })
          })]
        }), (0, as.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, as.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Ks(is ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, as.jsx)(Gs.c, {
          locked: oC,
          children: (0, as.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Zs && EC, Zs && (0, as.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, as.jsx)("div", {
                className: "SectionTitle",
                children: Ks("customLobby:generalOptions")
              }), (0, as.jsxs)("div", {
                className: "SectionBody",
                children: [EC, (0, as.jsx)(As.g, {
                  label: "customLobby:visibility",
                  circleInfoText: Ks("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Ls,
                  children: (0, as.jsx)(zs.b, {
                    options: ks.y.map((ss => ({
                      value: ss,
                      label: ks.h[ss]
                    }))),
                    value: Ys.baseOptions.visibility,
                    onChange: ss => {
                      ms("visibility", ss.value)
                    }
                  })
                })]
              })]
            }), is && (0, as.jsx)(Vs.c, {
              value: Ys.worldOptions.defaultGamemode,
              onChange: ss => {
                CC("defaultGamemode", ss)
              },
              showAll: Zs,
              disabled: oC
            }), (is || !(0, Xs.N)(rs) && rs > 0) && (0, as.jsx)(Vs.g, {
              mapTypes: is ? ks.N : ks.v,
              value: Ys.mapOptions.mapType,
              onChange: ss => {
                const Cs = {
                  mapType: ss
                };
                "customSchematic" !== ss && (Cs.schematicIdList = []), tC(Cs)
              },
              showAll: Zs,
              disabled: oC,
              children: "customSchematic" === Ys.mapOptions.mapType && (0, as.jsxs)(as.Fragment, {
                children: [(0, as.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [is && Ks("customLobby:selectWorldSchematic"), !is && Ks("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: rs
                  })]
                }), (0, as.jsx)("div", {
                  className: Os()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Ls
                  }),
                  children: (0, as.jsx)(qs.e, {
                    loading: null === es,
                    schematics: null !== es && void 0 !== es ? es : [],
                    onSchematicPicked: function(ss) {
                      const Cs = Ys.mapOptions.schematicIdList;
                      if (Cs.includes(ss.schematicId)) tC({
                        schematicIdList: Cs.filter((Cs => Cs !== ss.schematicId))
                      });
                      else {
                        if (rs && Ys.mapOptions.schematicIdList.length >= rs) return;
                        tC({
                          schematicIdList: [...Ys.mapOptions.schematicIdList, ss.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Ys.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Zs && (0, as.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, as.jsx)("div", {
                className: "SectionTitle",
                children: Ks("customLobby:listedOptions")
              }), (0, as.jsxs)("div", {
                className: "SectionBody",
                children: [(0, as.jsx)(As.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Ls,
                  children: (0, as.jsx)(Es.c, {
                    onValueChange: (ss, Cs) => {
                      sC("description", ss)
                    },
                    maxLength: 100,
                    defaultValue: Ys.listedOptions.description
                  })
                }), (0, as.jsx)(As.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Ls,
                  children: (0, as.jsx)("div", {
                    className: "OtherInput",
                    children: (0, as.jsx)("input", {
                      type: "color",
                      value: Ys.listedOptions.color,
                      onChange: ss => {
                        sC("color", ss.target.value)
                      }
                    })
                  })
                }), (0, as.jsx)(As.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Ls,
                  children: (0, as.jsx)(Es.c, {
                    onValueChange: (ss, Cs) => {
                      sC("emojis", ss)
                    },
                    maxLength: 6,
                    defaultValue: Ys.listedOptions.emojis
                  })
                })]
              })]
            }), Zs && is && (0, as.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, as.jsx)("div", {
                className: "SectionTitle",
                children: Ks("customLobby:advancedOptions")
              }), (0, as.jsxs)("div", {
                className: "SectionBody",
                children: [(0, as.jsx)(As.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Ls,
                  children: (0, as.jsx)(Es.c, {
                    onValueChange: (ss, Cs) => {
                      CC("worldGenSeed", ss)
                    },
                    maxLength: ns.F
                  })
                }), (0, as.jsx)(As.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Ls,
                  children: (0, as.jsx)(As.c, {
                    checked: Ys.worldOptions.disableProtectors,
                    setChecked: ss => {
                      CC("disableProtectors", ss)
                    }
                  })
                }), (0, as.jsx)(As.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Ls,
                  children: (0, as.jsx)(As.c, {
                    checked: Ys.worldOptions.disableTribeCreation,
                    setChecked: ss => {
                      CC("disableTribeCreation", ss)
                    }
                  })
                }), (0, as.jsx)(As.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Ls,
                  children: (0, as.jsx)("input", {
                    type: "number",
                    max: us.L,
                    value: null !== (Ps = Ys.worldOptions.voidDeathHeight) && void 0 !== Ps ? Ps : "",
                    onChange: ss => {
                      const Cs = parseInt(ss.target.value);
                      CC("voidDeathHeight", isNaN(Cs) ? null : Cs)
                    }
                  })
                }), (0, as.jsx)(As.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Ls,
                  children: (0, as.jsx)(As.c, {
                    checked: Ys.worldOptions.disableLobbySpawn,
                    setChecked: ss => {
                      CC("disableLobbySpawn", ss)
                    }
                  })
                }), (0, as.jsx)(As.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Ls,
                  children: (0, as.jsx)("input", {
                    type: "number",
                    min: us.O,
                    max: us.M,
                    value: null !== (Fs = Ys.worldOptions.worldBorder) && void 0 !== Fs ? Fs : "",
                    onChange: ss => {
                      const Cs = parseInt(ss.target.value);
                      CC("worldBorder", isNaN(Cs) ? null : Cs)
                    }
                  })
                }), (0, as.jsx)(As.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Ls,
                  children: (0, as.jsx)(As.c, {
                    checked: Ys.worldOptions.disableMobs,
                    setChecked: ss => {
                      CC("disableMobs", ss)
                    }
                  })
                })]
              })]
            }), is && (0, as.jsx)(vs.d, {
              callbacks: kC,
              disabled: "Enter" !== Ls,
              advancedMode: Zs
            })]
          })
        }), (0, as.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, as.jsx)(Ds.h, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Ls,
            onClick: () => {
              !async function() {
                if ("Enter" === Ls) {
                  gs("Loading"), ys("");
                  try {
                    await xs.d.createCustomLobby(Ys), gs("Success")
                  } catch (ss) {
                    ys(ss.message), console.error(ss.message), gs("Enter")
                  }
                }
              }()
            },
            children: Ks("general:create")
          }), is && (0, as.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": oC || void 0,
            children: (0, as.jsx)(As.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: oC,
              onLabelClick: () => {
                Qs(!Zs)
              },
              children: (0, as.jsx)(As.c, {
                checked: Zs,
                setChecked: Qs
              })
            })
          }), Us && (0, as.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Us
          })]
        })]
      })
    }
  },
  39266: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(49),
      Ps = ts(6018),
      Os = ts(1516);

    function zs(ss) {
      let {
        locked: Cs,
        children: ts
      } = ss;
      const ks = (0, Es.useRef)(null),
        zs = (0, Ps.e)(ks, "y");
      return (0, Os.jsx)("div", {
        ref: ks,
        className: os()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: zs.before,
          CreateCustomLobbyBodyMoreBelow: zs.after
        }),
        "data-pad-ignore": Cs || void 0,
        children: ts
      })
    }
  },
  39253: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      g: () => Ds
    });
    var ks = ts(49),
      os = ts(1636),
      Es = ts(1428),
      Ps = ts(1778),
      Os = ts(5434),
      zs = ts(6787),
      hs = ts(1516);

    function ps(ss) {
      let {
        loading: Cs,
        schematics: ts,
        onSchematicPicked: ks,
        selectedSchematicIdList: os = [],
        disableAutoExport: zs
      } = ss;
      const {
        t: ps
      } = (0, Es.F)();
      return (0, hs.jsxs)("div", {
        className: "SchematicList",
        children: [Cs && (0, hs.jsx)(Ps.b, {}), !Cs && 0 === ts.length && (0, hs.jsx)("div", {
          className: "NoSchematicsText",
          children: ps("worldBuilder:noSavedSchematic")
        }), !Cs && ts.map((ss => (0, hs.jsx)(Os.h, {
          source: {
            type: "schematic",
            schematic: ss
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            ks(ss)
          },
          isSelected: os.includes(ss.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ss.isAutoExported && zs,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ss.schematicId)))]
      })
    }

    function xs(ss) {
      let {
        ownedSchematics: Cs,
        currentWorldSchematicId: ts,
        onClose: os
      } = ss;
      const {
        t: Ps
      } = (0, Es.F)(), [Os, xs] = (0, ks.useState)(null);
      return (0, hs.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Os && (0, hs.jsxs)(hs.Fragment, {
          children: [(0, hs.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Ps("worldBuilder:schematicList")
          }), (0, hs.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Ps("worldBuilder:clickSchematicForOptions")
          }), (0, hs.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, hs.jsx)(ps, {
              loading: !1,
              schematics: Cs,
              onSchematicPicked: ss => {
                xs(ss)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Os && (0, hs.jsx)(zs.i, {
          schematic: Os,
          inSourceWorld: Os.schematicId === ts,
          onSchematicUpdate: ss => {
            xs(ss)
          },
          onClose: () => {
            xs(null), os()
          }
        })]
      })
    }

    function Ds(ss) {
      let {
        ownedSchematics: Cs,
        currentWorldSchematicId: ts,
        onClose: ks
      } = ss;
      os.NotificationProvider.showCustomPopup({
        body: ss => (0, hs.jsx)(xs, {
          ownedSchematics: Cs,
          currentWorldSchematicId: ts,
          onClose: ss
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: ks,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39257: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs,
      g: () => ps
    });
    ts(49);
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(6071),
      Ps = ts(392),
      Os = ts(1428),
      zs = ts(1516);

    function hs(ss) {
      let {
        value: Cs,
        onChange: ts,
        showAll: ks,
        disabled: hs = !1
      } = ss;
      const {
        t: ps
      } = (0, Os.F)();
      return (0, zs.jsxs)("div", {
        className: os()("BloxdForm GamemodeForm", {
          BasicOptions: !ks
        }),
        children: [(0, zs.jsx)("div", {
          className: "SectionTitle",
          children: ps("classic:defaultGamemode")
        }), (0, zs.jsx)("div", {
          className: "SectionBody",
          children: Es.K.map((ss => ks || (0, Es.E)(ss) ? (0, zs.jsx)("button", {
            type: "button",
            className: os()("WorldGamemode", {
              Selected: Cs === ss
            }),
            disabled: hs,
            onClick: () => {
              ts(ss)
            },
            style: {
              "--background-image": `url(${Ps.r[ss]})`
            },
            children: Ps.p[ss]
          }, ss) : null))
        })]
      })
    }

    function ps(ss) {
      let {
        mapTypes: Cs,
        value: ts,
        onChange: ks,
        showAll: hs,
        disabled: ps = !1,
        children: xs
      } = ss;
      const {
        t: Ds
      } = (0, Os.F)();
      return (0, zs.jsxs)("div", {
        className: os()("BloxdForm MapTypeForm", {
          BasicOptions: !hs
        }),
        children: [(0, zs.jsx)("div", {
          className: "SectionTitle",
          children: Ds("customLobby:mapType")
        }), (0, zs.jsx)("div", {
          className: "SectionBody",
          children: Cs.map((ss => hs || (0, Es.G)(ss) ? (0, zs.jsx)("button", {
            type: "button",
            className: os()("MapType", {
              Selected: ts === ss
            }),
            disabled: ps,
            onClick: () => {
              ks(ss)
            },
            style: {
              "--background-image": `url(${Ps.k[ss]})`
            },
            children: Ps.h[ss]
          }, ss) : null))
        }), xs]
      })
    }
  },
  39245: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);