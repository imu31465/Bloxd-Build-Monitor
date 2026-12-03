export const id = 272;
export const ids = [272];
export const modules = {
  39460: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      CreateCustomLobby: () => zU
    });
    FU(39465);
    var tU = FU(6136),
      aU = FU(55),
      gU = FU(2075),
      pU = FU(1331),
      nU = FU.n(pU),
      NU = FU(5100),
      dU = FU(1345),
      AU = FU(1437),
      oU = FU(6102),
      WU = FU(1796),
      KU = FU(39473),
      xU = FU(1424),
      LU = FU(1663),
      eU = FU(1862),
      bU = FU(22),
      qU = FU(1802),
      CU = FU(721),
      vU = FU(6548),
      iU = FU(990),
      sU = FU(1487),
      GU = FU(1471),
      PU = FU(6553),
      hU = FU(1712),
      EU = FU(39480),
      yU = FU(39487),
      cU = FU(1548);

    function zU(UU) {
      var uU, FU, pU, zU;
      let {
        gameNameWithVariation: JU,
        close: SU,
        initialDefaultGamemode: ZU
      } = UU;
      const {
        t: jU
      } = (0, xU.C)(), QU = (0, eU.useNavigatePreserveSearch)(), [rU, IU] = (0, aU.useState)("Enter"), [kU, BU] = (0, aU.useState)(""), MU = aU.useRef(null), XU = null === (uU = iU.c[JU]) || void 0 === uU ? void 0 : uU.showWorldsInsteadOfCustomLobbies, RU = XU ? 1 : null === (FU = iU.c[JU]) || void 0 === FU ? void 0 : FU.customLobbyCustomSchematicLimit, [fU, lU] = (0, aU.useState)(!XU);
      ZU || (ZU = "classic_creative" === JU || "classic_creativeFlat" === JU ? "creative" : "classic" === JU ? "peaceful" : "survival");
      const OU = {
        baseOptions: {
          gameNameWithVariation: XU ? "classic" : JU,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === JU ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      XU && (OU.worldOptions = {
        defaultGamemode: ZU,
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
      const [TU, HU] = (0, aU.useState)(OU), [mU, wU] = (0, aU.useState)(null);

      function YU(UU, uU) {
        HU({
          ...TU,
          baseOptions: {
            ...TU.baseOptions,
            [UU]: uU
          }
        })
      }

      function VU(UU, uU) {
        HU({
          ...TU,
          listedOptions: {
            ...TU.listedOptions,
            [UU]: uU
          }
        })
      }

      function DU(UU, uU) {
        HU({
          ...TU,
          worldOptions: {
            ...TU.worldOptions,
            [UU]: uU
          }
        })
      }

      function Uu(UU) {
        HU({
          ...TU,
          mapOptions: {
            ...TU.mapOptions,
            ...UU
          }
        })
      }(0, aU.useEffect)((() => {
        oU.d.getNewStarterName().then((UU => {
          HU((uU => "" !== uU.baseOptions.name ? uU : {
            ...uU,
            baseOptions: {
              ...uU.baseOptions,
              name: UU
            }
          }))
        })).catch((UU => {
          console.error("Error getting new starter name:", UU)
        }))
      }), []), (0, aU.useEffect)((() => {
        "customSchematic" === TU.mapOptions.mapType && null === mU && (0, dU.postJsonWithMetricsCookiesAndJsonResponse)(`${AU.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((UU => {
          wU(UU)
        }))
      }), [TU.mapOptions.mapType, mU]);
      const uu = {
          tpRequests: {
            isEnabled: () => !TU.worldOptions.disableTpRequests,
            QG: UU => {
              DU("disableTpRequests", !UU)
            }
          },
          spawnProtection: {
            isEnabled: () => TU.worldOptions.spawnProtection,
            QG: UU => {
              DU("spawnProtection", UU)
            }
          },
          spawnReset: {
            isEnabled: () => TU.worldOptions.enableSpawnReset,
            QG: UU => {
              DU("enableSpawnReset", UU)
            }
          },
          smpMarketplace: {
            isEnabled: () => TU.worldOptions.enableSmpMarketplace,
            QG: UU => {
              DU("enableSmpMarketplace", UU)
            }
          },
          survivalGuns: {
            isEnabled: () => TU.worldOptions.enableSurvivalGuns,
            QG: UU => {
              DU("enableSurvivalGuns", UU)
            }
          },
          fallDamage: {
            isEnabled: () => !TU.worldOptions.disableFallDamage,
            QG: UU => {
              DU("disableFallDamage", !UU)
            }
          },
          dayNight: {
            isEnabled: () => TU.worldOptions.enableDayNight,
            QG: UU => {
              DU("enableDayNight", UU)
            }
          }
        },
        Fu = "Enter" !== rU,
        tu = (0, cU.jsx)(vU.f, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== rU,
          children: (0, cU.jsx)(gU.c, {
            domRef: MU,
            onValueChange: (UU, uU) => {
              const FU = (0, GU.xb)(UU);
              YU("name", FU), MU.current.value = FU
            },
            maxLength: GU.M,
            defaultValue: TU.baseOptions.name
          })
        });
      return (0, cU.jsxs)("div", {
        className: nU()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === rU,
          AdvancedMode: fU
        }),
        children: ["Success" === rU && (0, cU.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, cU.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, cU.jsx)(hU.c, {
              name: "check"
            }), (0, cU.jsx)(qU.e, {})]
          }), (0, cU.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, cU.jsx)(WU.r, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, bU.k)("worldCreation"), QU((0, LU.c)(JU, TU.baseOptions.name))
              },
              children: jU("homePage:joinLobbyName", {
                lobbyName: TU.baseOptions.name
              })
            })
          })]
        }), (0, cU.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, cU.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: jU(XU ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, cU.jsx)(yU.d, {
          locked: Fu,
          children: (0, cU.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!fU && tu, fU && (0, cU.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, cU.jsx)("div", {
                className: "SectionTitle",
                children: jU("customLobby:generalOptions")
              }), (0, cU.jsxs)("div", {
                className: "SectionBody",
                children: [tu, (0, cU.jsx)(vU.f, {
                  label: "customLobby:visibility",
                  circleInfoText: jU("customLobby:visibilityDescription"),
                  disabled: "Enter" !== rU,
                  children: (0, cU.jsx)(NU.c, {
                    options: tU.t.map((UU => ({
                      value: UU,
                      label: tU.g[UU]
                    }))),
                    value: TU.baseOptions.visibility,
                    onChange: UU => {
                      YU("visibility", UU.value)
                    }
                  })
                })]
              })]
            }), XU && (0, cU.jsx)(EU.d, {
              value: TU.worldOptions.defaultGamemode,
              onChange: UU => {
                DU("defaultGamemode", UU)
              },
              showAll: fU,
              disabled: Fu
            }), (XU || !(0, CU.Q)(RU) && RU > 0) && (0, cU.jsx)(EU.e, {
              mapTypes: XU ? tU.I : tU.p,
              value: TU.mapOptions.mapType,
              onChange: UU => {
                const uU = {
                  mapType: UU
                };
                "customSchematic" !== UU && (uU.schematicIdList = []), Uu(uU)
              },
              showAll: fU,
              disabled: Fu,
              children: "customSchematic" === TU.mapOptions.mapType && (0, cU.jsxs)(cU.Fragment, {
                children: [(0, cU.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [XU && jU("customLobby:selectWorldSchematic"), !XU && jU("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: RU
                  })]
                }), (0, cU.jsx)("div", {
                  className: nU()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== rU
                  }),
                  children: (0, cU.jsx)(KU.c, {
                    loading: null === mU,
                    schematics: null !== mU && void 0 !== mU ? mU : [],
                    onSchematicPicked: function(UU) {
                      const uU = TU.mapOptions.schematicIdList;
                      if (uU.includes(UU.schematicId)) Uu({
                        schematicIdList: uU.filter((uU => uU !== UU.schematicId))
                      });
                      else {
                        if (RU && TU.mapOptions.schematicIdList.length >= RU) return;
                        Uu({
                          schematicIdList: [...TU.mapOptions.schematicIdList, UU.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: TU.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), fU && (0, cU.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, cU.jsx)("div", {
                className: "SectionTitle",
                children: jU("customLobby:listedOptions")
              }), (0, cU.jsxs)("div", {
                className: "SectionBody",
                children: [(0, cU.jsx)(vU.f, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== rU,
                  children: (0, cU.jsx)(gU.c, {
                    onValueChange: (UU, uU) => {
                      VU("description", UU)
                    },
                    maxLength: 100,
                    defaultValue: TU.listedOptions.description
                  })
                }), (0, cU.jsx)(vU.f, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== rU,
                  children: (0, cU.jsx)("div", {
                    className: "OtherInput",
                    children: (0, cU.jsx)("input", {
                      type: "color",
                      value: TU.listedOptions.color,
                      onChange: UU => {
                        VU("color", UU.target.value)
                      }
                    })
                  })
                }), (0, cU.jsx)(vU.f, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== rU,
                  children: (0, cU.jsx)(gU.c, {
                    onValueChange: (UU, uU) => {
                      VU("emojis", UU)
                    },
                    maxLength: 6,
                    defaultValue: TU.listedOptions.emojis
                  })
                })]
              })]
            }), fU && XU && (0, cU.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, cU.jsx)("div", {
                className: "SectionTitle",
                children: jU("customLobby:advancedOptions")
              }), (0, cU.jsxs)("div", {
                className: "SectionBody",
                children: [(0, cU.jsx)(vU.f, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== rU,
                  children: (0, cU.jsx)(gU.c, {
                    onValueChange: (UU, uU) => {
                      DU("worldGenSeed", UU)
                    },
                    maxLength: GU.M
                  })
                }), (0, cU.jsx)(vU.f, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== rU,
                  children: (0, cU.jsx)(vU.c, {
                    checked: TU.worldOptions.disableProtectors,
                    setChecked: UU => {
                      DU("disableProtectors", UU)
                    }
                  })
                }), (0, cU.jsx)(vU.f, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== rU,
                  children: (0, cU.jsx)(vU.c, {
                    checked: TU.worldOptions.disableTribeCreation,
                    setChecked: UU => {
                      DU("disableTribeCreation", UU)
                    }
                  })
                }), (0, cU.jsx)(vU.f, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== rU,
                  children: (0, cU.jsx)("input", {
                    type: "number",
                    max: sU.B,
                    value: null !== (pU = TU.worldOptions.voidDeathHeight) && void 0 !== pU ? pU : "",
                    onChange: UU => {
                      const uU = parseInt(UU.target.value);
                      DU("voidDeathHeight", isNaN(uU) ? null : uU)
                    }
                  })
                }), (0, cU.jsx)(vU.f, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== rU,
                  children: (0, cU.jsx)(vU.c, {
                    checked: TU.worldOptions.disableLobbySpawn,
                    setChecked: UU => {
                      DU("disableLobbySpawn", UU)
                    }
                  })
                }), (0, cU.jsx)(vU.f, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== rU,
                  children: (0, cU.jsx)("input", {
                    type: "number",
                    min: sU.I,
                    max: sU.F,
                    value: null !== (zU = TU.worldOptions.worldBorder) && void 0 !== zU ? zU : "",
                    onChange: UU => {
                      const uU = parseInt(UU.target.value);
                      DU("worldBorder", isNaN(uU) ? null : uU)
                    }
                  })
                }), (0, cU.jsx)(vU.f, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== rU,
                  children: (0, cU.jsx)(vU.c, {
                    checked: TU.worldOptions.disableMobs,
                    setChecked: UU => {
                      DU("disableMobs", UU)
                    }
                  })
                })]
              })]
            }), XU && (0, cU.jsx)(PU.d, {
              callbacks: uu,
              disabled: "Enter" !== rU,
              advancedMode: fU
            })]
          })
        }), (0, cU.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, cU.jsx)(WU.r, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== rU,
            onClick: () => {
              !async function() {
                if ("Enter" === rU) {
                  IU("Loading"), BU("");
                  try {
                    await oU.d.createCustomLobby(TU), IU("Success")
                  } catch (UU) {
                    BU(UU.message), console.error(UU.message), IU("Enter")
                  }
                }
              }()
            },
            children: jU("general:create")
          }), XU && (0, cU.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": Fu || void 0,
            children: (0, cU.jsx)(vU.f, {
              label: "customLobby:showAdvancedOptions",
              disabled: Fu,
              onLabelClick: () => {
                lU(!fU)
              },
              children: (0, cU.jsx)(vU.c, {
                checked: fU,
                setChecked: lU
              })
            })
          }), kU && (0, cU.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: kU
          })]
        })]
      })
    }
  },
  39487: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(55),
      pU = FU(6094),
      nU = FU(1548);

    function NU(UU) {
      let {
        locked: uU,
        children: FU
      } = UU;
      const tU = (0, gU.useRef)(null),
        NU = (0, pU.f)(tU, "y");
      return (0, nU.jsx)("div", {
        ref: tU,
        className: aU()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: NU.before,
          CreateCustomLobbyBodyMoreBelow: NU.after
        }),
        "data-pad-ignore": uU || void 0,
        children: FU
      })
    }
  },
  39473: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      g: () => WU
    });
    var tU = FU(55),
      aU = FU(1667),
      gU = FU(1424),
      pU = FU(1811),
      nU = FU(5537),
      NU = FU(6542),
      dU = FU(1548);

    function AU(UU) {
      let {
        loading: uU,
        schematics: FU,
        onSchematicPicked: tU,
        selectedSchematicIdList: aU = [],
        disableAutoExport: NU
      } = UU;
      const {
        t: AU
      } = (0, gU.C)();
      return (0, dU.jsxs)("div", {
        className: "SchematicList",
        children: [uU && (0, dU.jsx)(pU.d, {}), !uU && 0 === FU.length && (0, dU.jsx)("div", {
          className: "NoSchematicsText",
          children: AU("worldBuilder:noSavedSchematic")
        }), !uU && FU.map((UU => (0, dU.jsx)(nU.f, {
          source: {
            type: "schematic",
            schematic: UU
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            tU(UU)
          },
          isSelected: aU.includes(UU.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: UU.isAutoExported && NU,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, UU.schematicId)))]
      })
    }

    function oU(UU) {
      let {
        ownedSchematics: uU,
        currentWorldSchematicId: FU,
        onClose: aU
      } = UU;
      const {
        t: pU
      } = (0, gU.C)(), [nU, oU] = (0, tU.useState)(null);
      return (0, dU.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === nU && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: pU("worldBuilder:schematicList")
          }), (0, dU.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: pU("worldBuilder:clickSchematicForOptions")
          }), (0, dU.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, dU.jsx)(AU, {
              loading: !1,
              schematics: uU,
              onSchematicPicked: UU => {
                oU(UU)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== nU && (0, dU.jsx)(NU.g, {
          schematic: nU,
          inSourceWorld: nU.schematicId === FU,
          onSchematicUpdate: UU => {
            oU(UU)
          },
          onClose: () => {
            oU(null), aU()
          }
        })]
      })
    }

    function WU(UU) {
      let {
        ownedSchematics: uU,
        currentWorldSchematicId: FU,
        onClose: tU
      } = UU;
      aU.NotificationProvider.showCustomPopup({
        body: UU => (0, dU.jsx)(oU, {
          ownedSchematics: uU,
          currentWorldSchematicId: FU,
          onClose: UU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: tU,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39480: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU,
      e: () => AU
    });
    FU(55);
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(6136),
      pU = FU(371),
      nU = FU(1424),
      NU = FU(1548);

    function dU(UU) {
      let {
        value: uU,
        onChange: FU,
        showAll: tU,
        disabled: dU = !1
      } = UU;
      const {
        t: AU
      } = (0, nU.C)();
      return (0, NU.jsxs)("div", {
        className: aU()("BloxdForm GamemodeForm", {
          BasicOptions: !tU
        }),
        children: [(0, NU.jsx)("div", {
          className: "SectionTitle",
          children: AU("classic:defaultGamemode")
        }), (0, NU.jsx)("div", {
          className: "SectionBody",
          children: gU.G.map((UU => tU || (0, gU.A)(UU) ? (0, NU.jsx)("button", {
            type: "button",
            className: aU()("WorldGamemode", {
              Selected: uU === UU
            }),
            disabled: dU,
            onClick: () => {
              FU(UU)
            },
            style: {
              "--background-image": `url(${pU.y[UU]})`
            },
            children: pU.v[UU]
          }, UU) : null))
        })]
      })
    }

    function AU(UU) {
      let {
        mapTypes: uU,
        value: FU,
        onChange: tU,
        showAll: dU,
        disabled: AU = !1,
        children: oU
      } = UU;
      const {
        t: WU
      } = (0, nU.C)();
      return (0, NU.jsxs)("div", {
        className: aU()("BloxdForm MapTypeForm", {
          BasicOptions: !dU
        }),
        children: [(0, NU.jsx)("div", {
          className: "SectionTitle",
          children: WU("customLobby:mapType")
        }), (0, NU.jsx)("div", {
          className: "SectionBody",
          children: uU.map((UU => dU || (0, gU.D)(UU) ? (0, NU.jsx)("button", {
            type: "button",
            className: aU()("MapType", {
              Selected: FU === UU
            }),
            disabled: AU,
            onClick: () => {
              tU(UU)
            },
            style: {
              "--background-image": `url(${pU.n[UU]})`
            },
            children: pU.l[UU]
          }, UU) : null))
        }), oU]
      })
    }
  },
  39465: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);