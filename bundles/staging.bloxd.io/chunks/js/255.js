export const id = 255;
export const ids = [255];
export const modules = {
  38388: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      CreateCustomLobby: () => ZC
    });
    lC(38397);
    var oC = lC(5671),
      aC = lC(81),
      PC = lC(1929),
      AC = lC(1214),
      KC = lC.n(AC),
      LC = lC(4563),
      vC = lC(1237),
      bC = lC(1321),
      cC = lC(5641),
      hC = lC(1700),
      kC = lC(38404),
      QC = lC(1312),
      rC = lC(1557),
      yC = lC(1763),
      iC = lC(22),
      XC = lC(1708),
      RC = lC(702),
      EC = lC(6083),
      xC = lC(907),
      nC = lC(1370),
      wC = lC(1355),
      uC = lC(6092),
      jC = lC(1581),
      SC = lC(38412),
      BC = lC(38420),
      sC = lC(1431);

    function ZC(CC) {
      var DC, lC, AC, ZC;
      let {
        gameNameWithVariation: UC,
        close: TC,
        initialDefaultGamemode: dC
      } = CC;
      const {
        t: MC
      } = (0, QC.E)(), IC = (0, yC.useNavigatePreserveSearch)(), [eC, qC] = (0, aC.useState)("Enter"), [tC, FC] = (0, aC.useState)(""), JC = aC.useRef(null), OC = null === (DC = xC.d[UC]) || void 0 === DC ? void 0 : DC.showWorldsInsteadOfCustomLobbies, VC = OC ? 1 : null === (lC = xC.d[UC]) || void 0 === lC ? void 0 : lC.customLobbyCustomSchematicLimit, [HC, WC] = (0, aC.useState)(!OC);
      dC || (dC = "classic_creative" === UC || "classic_creativeFlat" === UC ? "creative" : "classic" === UC ? "peaceful" : "survival");
      const mC = {
        baseOptions: {
          gameNameWithVariation: OC ? "classic" : UC,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === UC ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      OC && (mC.worldOptions = {
        defaultGamemode: dC,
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
      const [fC, GC] = (0, aC.useState)(mC), [gC, zC] = (0, aC.useState)(null);

      function YC(CC, DC) {
        GC({
          ...fC,
          baseOptions: {
            ...fC.baseOptions,
            [CC]: DC
          }
        })
      }

      function NC(CC, DC) {
        GC({
          ...fC,
          listedOptions: {
            ...fC.listedOptions,
            [CC]: DC
          }
        })
      }

      function pC(CC, DC) {
        GC({
          ...fC,
          worldOptions: {
            ...fC.worldOptions,
            [CC]: DC
          }
        })
      }

      function CD(CC) {
        GC({
          ...fC,
          mapOptions: {
            ...fC.mapOptions,
            ...CC
          }
        })
      }(0, aC.useEffect)((() => {
        cC.b.getNewStarterName().then((CC => {
          GC((DC => "" !== DC.baseOptions.name ? DC : {
            ...DC,
            baseOptions: {
              ...DC.baseOptions,
              name: CC
            }
          }))
        })).catch((CC => {
          console.error("Error getting new starter name:", CC)
        }))
      }), []), (0, aC.useEffect)((() => {
        "customSchematic" === fC.mapOptions.mapType && null === gC && (0, vC.postJsonWithMetricsCookiesAndJsonResponse)(`${bC.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((CC => {
          zC(CC)
        }))
      }), [fC.mapOptions.mapType, gC]);
      const DD = {
          tpRequests: {
            isEnabled: () => !fC.worldOptions.disableTpRequests,
            fn: CC => {
              pC("disableTpRequests", !CC)
            }
          },
          spawnProtection: {
            isEnabled: () => fC.worldOptions.spawnProtection,
            fn: CC => {
              pC("spawnProtection", CC)
            }
          },
          spawnReset: {
            isEnabled: () => fC.worldOptions.enableSpawnReset,
            fn: CC => {
              pC("enableSpawnReset", CC)
            }
          },
          smpMarketplace: {
            isEnabled: () => fC.worldOptions.enableSmpMarketplace,
            fn: CC => {
              pC("enableSmpMarketplace", CC)
            }
          },
          survivalGuns: {
            isEnabled: () => fC.worldOptions.enableSurvivalGuns,
            fn: CC => {
              pC("enableSurvivalGuns", CC)
            }
          },
          fallDamage: {
            isEnabled: () => !fC.worldOptions.disableFallDamage,
            fn: CC => {
              pC("disableFallDamage", !CC)
            }
          },
          dayNight: {
            isEnabled: () => fC.worldOptions.enableDayNight,
            fn: CC => {
              pC("enableDayNight", CC)
            }
          }
        },
        lD = "Enter" !== eC,
        oD = (0, sC.jsx)(EC.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== eC,
          children: (0, sC.jsx)(PC.c, {
            domRef: JC,
            onValueChange: (CC, DC) => {
              const lC = (0, wC.lb)(CC);
              YC("name", lC), JC.current.value = lC
            },
            maxLength: wC.F,
            defaultValue: fC.baseOptions.name
          })
        });
      return (0, sC.jsxs)("div", {
        className: KC()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === eC,
          AdvancedMode: HC
        }),
        children: ["Success" === eC && (0, sC.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, sC.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, sC.jsx)(jC.b, {
              name: "check"
            }), (0, sC.jsx)(XC.b, {})]
          }), (0, sC.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, sC.jsx)(hC.k, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, iC.k)("worldCreation"), IC((0, rC.e)(UC, fC.baseOptions.name))
              },
              children: MC("homePage:joinLobbyName", {
                lobbyName: fC.baseOptions.name
              })
            })
          })]
        }), (0, sC.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, sC.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: MC(OC ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, sC.jsx)(BC.e, {
          locked: lD,
          children: (0, sC.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!HC && oD, HC && (0, sC.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, sC.jsx)("div", {
                className: "SectionTitle",
                children: MC("customLobby:generalOptions")
              }), (0, sC.jsxs)("div", {
                className: "SectionBody",
                children: [oD, (0, sC.jsx)(EC.g, {
                  label: "customLobby:visibility",
                  circleInfoText: MC("customLobby:visibilityDescription"),
                  disabled: "Enter" !== eC,
                  children: (0, sC.jsx)(LC.b, {
                    options: oC.u.map((CC => ({
                      value: CC,
                      label: oC.e[CC]
                    }))),
                    value: fC.baseOptions.visibility,
                    onChange: CC => {
                      YC("visibility", CC.value)
                    }
                  })
                })]
              })]
            }), OC && (0, sC.jsx)(SC.e, {
              value: fC.worldOptions.defaultGamemode,
              onChange: CC => {
                pC("defaultGamemode", CC)
              },
              showAll: HC,
              disabled: lD
            }), (OC || !(0, RC.O)(VC) && VC > 0) && (0, sC.jsx)(SC.g, {
              mapTypes: OC ? oC.I : oC.q,
              value: fC.mapOptions.mapType,
              onChange: CC => {
                const DC = {
                  mapType: CC
                };
                "customSchematic" !== CC && (DC.schematicIdList = []), CD(DC)
              },
              showAll: HC,
              disabled: lD,
              children: "customSchematic" === fC.mapOptions.mapType && (0, sC.jsxs)(sC.Fragment, {
                children: [(0, sC.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [OC && MC("customLobby:selectWorldSchematic"), !OC && MC("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: VC
                  })]
                }), (0, sC.jsx)("div", {
                  className: KC()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== eC
                  }),
                  children: (0, sC.jsx)(kC.d, {
                    loading: null === gC,
                    schematics: null !== gC && void 0 !== gC ? gC : [],
                    onSchematicPicked: function(CC) {
                      const DC = fC.mapOptions.schematicIdList;
                      if (DC.includes(CC.schematicId)) CD({
                        schematicIdList: DC.filter((DC => DC !== CC.schematicId))
                      });
                      else {
                        if (VC && fC.mapOptions.schematicIdList.length >= VC) return;
                        CD({
                          schematicIdList: [...fC.mapOptions.schematicIdList, CC.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: fC.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), HC && (0, sC.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, sC.jsx)("div", {
                className: "SectionTitle",
                children: MC("customLobby:listedOptions")
              }), (0, sC.jsxs)("div", {
                className: "SectionBody",
                children: [(0, sC.jsx)(EC.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== eC,
                  children: (0, sC.jsx)(PC.c, {
                    onValueChange: (CC, DC) => {
                      NC("description", CC)
                    },
                    maxLength: 100,
                    defaultValue: fC.listedOptions.description
                  })
                }), (0, sC.jsx)(EC.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== eC,
                  children: (0, sC.jsx)("div", {
                    className: "OtherInput",
                    children: (0, sC.jsx)("input", {
                      type: "color",
                      value: fC.listedOptions.color,
                      onChange: CC => {
                        NC("color", CC.target.value)
                      }
                    })
                  })
                }), (0, sC.jsx)(EC.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== eC,
                  children: (0, sC.jsx)(PC.c, {
                    onValueChange: (CC, DC) => {
                      NC("emojis", CC)
                    },
                    maxLength: 6,
                    defaultValue: fC.listedOptions.emojis
                  })
                })]
              })]
            }), HC && OC && (0, sC.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, sC.jsx)("div", {
                className: "SectionTitle",
                children: MC("customLobby:advancedOptions")
              }), (0, sC.jsxs)("div", {
                className: "SectionBody",
                children: [(0, sC.jsx)(EC.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== eC,
                  children: (0, sC.jsx)(PC.c, {
                    onValueChange: (CC, DC) => {
                      pC("worldGenSeed", CC)
                    },
                    maxLength: wC.F
                  })
                }), (0, sC.jsx)(EC.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== eC,
                  children: (0, sC.jsx)(EC.c, {
                    checked: fC.worldOptions.disableProtectors,
                    setChecked: CC => {
                      pC("disableProtectors", CC)
                    }
                  })
                }), (0, sC.jsx)(EC.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== eC,
                  children: (0, sC.jsx)(EC.c, {
                    checked: fC.worldOptions.disableTribeCreation,
                    setChecked: CC => {
                      pC("disableTribeCreation", CC)
                    }
                  })
                }), (0, sC.jsx)(EC.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== eC,
                  children: (0, sC.jsx)("input", {
                    type: "number",
                    max: nC.H,
                    value: null !== (AC = fC.worldOptions.voidDeathHeight) && void 0 !== AC ? AC : "",
                    onChange: CC => {
                      const DC = parseInt(CC.target.value);
                      pC("voidDeathHeight", isNaN(DC) ? null : DC)
                    }
                  })
                }), (0, sC.jsx)(EC.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== eC,
                  children: (0, sC.jsx)(EC.c, {
                    checked: fC.worldOptions.disableLobbySpawn,
                    setChecked: CC => {
                      pC("disableLobbySpawn", CC)
                    }
                  })
                }), (0, sC.jsx)(EC.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== eC,
                  children: (0, sC.jsx)("input", {
                    type: "number",
                    min: nC.O,
                    max: nC.I,
                    value: null !== (ZC = fC.worldOptions.worldBorder) && void 0 !== ZC ? ZC : "",
                    onChange: CC => {
                      const DC = parseInt(CC.target.value);
                      pC("worldBorder", isNaN(DC) ? null : DC)
                    }
                  })
                }), (0, sC.jsx)(EC.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== eC,
                  children: (0, sC.jsx)(EC.c, {
                    checked: fC.worldOptions.disableMobs,
                    setChecked: CC => {
                      pC("disableMobs", CC)
                    }
                  })
                })]
              })]
            }), OC && (0, sC.jsx)(uC.c, {
              callbacks: DD,
              disabled: "Enter" !== eC,
              advancedMode: HC
            })]
          })
        }), (0, sC.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, sC.jsx)(hC.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== eC,
            onClick: () => {
              !async function() {
                if ("Enter" === eC) {
                  qC("Loading"), FC("");
                  try {
                    await cC.b.createCustomLobby(fC), qC("Success")
                  } catch (CC) {
                    FC(CC.message), console.error(CC.message), qC("Enter")
                  }
                }
              }()
            },
            children: MC("general:create")
          }), OC && (0, sC.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": lD || void 0,
            children: (0, sC.jsx)(EC.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: lD,
              onLabelClick: () => {
                WC(!HC)
              },
              children: (0, sC.jsx)(EC.c, {
                checked: HC,
                setChecked: WC
              })
            })
          }), tC && (0, sC.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: tC
          })]
        })]
      })
    }
  },
  38420: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(81),
      AC = lC(5633),
      KC = lC(1431);

    function LC(CC) {
      let {
        locked: DC,
        children: lC
      } = CC;
      const oC = (0, PC.useRef)(null),
        LC = (0, AC.e)(oC, "y");
      return (0, KC.jsx)("div", {
        ref: oC,
        className: aC()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: LC.before,
          CreateCustomLobbyBodyMoreBelow: LC.after
        }),
        "data-pad-ignore": DC || void 0,
        children: lC
      })
    }
  },
  38404: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC,
      g: () => hC
    });
    var oC = lC(81),
      aC = lC(1607),
      PC = lC(1312),
      AC = lC(1572),
      KC = lC(5018),
      LC = lC(6075),
      vC = lC(1431);

    function bC(CC) {
      let {
        loading: DC,
        schematics: lC,
        onSchematicPicked: oC,
        selectedSchematicIdList: aC = [],
        disableAutoExport: LC
      } = CC;
      const {
        t: bC
      } = (0, PC.E)();
      return (0, vC.jsxs)("div", {
        className: "SchematicList",
        children: [DC && (0, vC.jsx)(AC.e, {}), !DC && 0 === lC.length && (0, vC.jsx)("div", {
          className: "NoSchematicsText",
          children: bC("worldBuilder:noSavedSchematic")
        }), !DC && lC.map((CC => (0, vC.jsx)(KC.i, {
          source: {
            type: "schematic",
            schematic: CC
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            oC(CC)
          },
          isSelected: aC.includes(CC.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: CC.isAutoExported && LC,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, CC.schematicId)))]
      })
    }

    function cC(CC) {
      let {
        ownedSchematics: DC,
        currentWorldSchematicId: lC,
        onClose: aC
      } = CC;
      const {
        t: AC
      } = (0, PC.E)(), [KC, cC] = (0, oC.useState)(null);
      return (0, vC.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === KC && (0, vC.jsxs)(vC.Fragment, {
          children: [(0, vC.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: AC("worldBuilder:schematicList")
          }), (0, vC.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: AC("worldBuilder:clickSchematicForOptions")
          }), (0, vC.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, vC.jsx)(bC, {
              loading: !1,
              schematics: DC,
              onSchematicPicked: CC => {
                cC(CC)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== KC && (0, vC.jsx)(LC.h, {
          schematic: KC,
          inSourceWorld: KC.schematicId === lC,
          onSchematicUpdate: CC => {
            cC(CC)
          },
          onClose: () => {
            cC(null), aC()
          }
        })]
      })
    }

    function hC(CC) {
      let {
        ownedSchematics: DC,
        currentWorldSchematicId: lC,
        onClose: oC
      } = CC;
      aC.NotificationProvider.showCustomPopup({
        body: CC => (0, vC.jsx)(cC, {
          ownedSchematics: DC,
          currentWorldSchematicId: lC,
          onClose: CC
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: oC,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38412: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => vC,
      g: () => bC
    });
    lC(81);
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(5671),
      AC = lC(368),
      KC = lC(1312),
      LC = lC(1431);

    function vC(CC) {
      let {
        value: DC,
        onChange: lC,
        showAll: oC,
        disabled: vC = !1
      } = CC;
      const {
        t: bC
      } = (0, KC.E)();
      return (0, LC.jsxs)("div", {
        className: aC()("BloxdForm GamemodeForm", {
          BasicOptions: !oC
        }),
        children: [(0, LC.jsx)("div", {
          className: "SectionTitle",
          children: bC("classic:defaultGamemode")
        }), (0, LC.jsx)("div", {
          className: "SectionBody",
          children: PC.H.map((CC => oC || (0, PC.A)(CC) ? (0, LC.jsx)("button", {
            type: "button",
            className: aC()("WorldGamemode", {
              Selected: DC === CC
            }),
            disabled: vC,
            onClick: () => {
              lC(CC)
            },
            style: {
              "--background-image": `url(${AC.v[CC]})`
            },
            children: AC.s[CC]
          }, CC) : null))
        })]
      })
    }

    function bC(CC) {
      let {
        mapTypes: DC,
        value: lC,
        onChange: oC,
        showAll: vC,
        disabled: bC = !1,
        children: cC
      } = CC;
      const {
        t: hC
      } = (0, KC.E)();
      return (0, LC.jsxs)("div", {
        className: aC()("BloxdForm MapTypeForm", {
          BasicOptions: !vC
        }),
        children: [(0, LC.jsx)("div", {
          className: "SectionTitle",
          children: hC("customLobby:mapType")
        }), (0, LC.jsx)("div", {
          className: "SectionBody",
          children: DC.map((CC => vC || (0, PC.D)(CC) ? (0, LC.jsx)("button", {
            type: "button",
            className: aC()("MapType", {
              Selected: lC === CC
            }),
            disabled: bC,
            onClick: () => {
              oC(CC)
            },
            style: {
              "--background-image": `url(${AC.m[CC]})`
            },
            children: AC.k[CC]
          }, CC) : null))
        }), cC]
      })
    }
  },
  38397: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);