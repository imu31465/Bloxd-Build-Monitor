export const id = 149;
export const ids = [149];
export const modules = {
  8181: (UU, jU, eU) => {
    var nU = eU(8187);

    function FU() {}

    function OU() {}
    OU.resetWarningCache = FU, UU.exports = function() {
      function UU(UU, jU, eU, FU, OU, pU) {
        if (pU !== nU) {
          var KU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KU.name = "Invariant Violation", KU
        }
      }

      function jU() {
        return UU
      }
      UU.isRequired = UU;
      var eU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: jU,
        element: UU,
        elementType: UU,
        instanceOf: jU,
        node: UU,
        objectOf: jU,
        oneOf: jU,
        oneOfType: jU,
        shape: jU,
        exact: jU,
        checkPropTypes: OU,
        resetWarningCache: FU
      };
      return eU.PropTypes = eU, eU
    }
  },
  8179: (UU, jU, eU) => {
    UU.exports = eU(8181)()
  },
  8187: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38808: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      CreateCustomLobby: () => ZU
    });
    var nU = eU(1621),
      FU = (eU(38810), eU(7241)),
      OU = eU(70),
      pU = eU(2351),
      KU = eU(1406),
      TU = eU.n(KU),
      wU = eU(5339),
      qU = eU(1475),
      uU = eU(1538),
      AU = eU(3172),
      lU = eU(1979),
      JU = eU(38819),
      WU = eU(1527),
      aU = eU(127),
      zU = eU(2037),
      fU = eU(15),
      tU = eU(1982),
      HU = eU(783),
      DU = eU(8137),
      RU = eU(136),
      LU = eU(811),
      SU = eU(448),
      cU = eU(8143),
      NU = eU(1899),
      XU = eU(38826),
      oU = eU(38835),
      EU = eU(1662),
      BU = eU(1435);

    function ZU(UU) {
      var jU, eU, KU, ZU;
      let {
        gameNameWithVariation: rU,
        close: YU,
        initialDefaultGamemode: IU
      } = UU;
      const {
        t: GU
      } = (0, WU.P)(), hU = (0, zU.useNavigatePreserveSearch)(), [VU, yU] = (0, OU.useState)("Enter"), [iU, gU] = (0, OU.useState)(""), QU = OU.useRef(null), CU = null === (jU = RU.b[rU]) || void 0 === jU ? void 0 : jU.showWorldsInsteadOfCustomLobbies, mU = CU ? 1 : null === (eU = RU.b[rU]) || void 0 === eU ? void 0 : eU.customLobbyCustomSchematicLimit, [kU, sU] = (0, OU.useState)(!CU);
      IU || (IU = "classic_creative" === rU || "classic_creativeFlat" === rU ? "creative" : "classic" === rU ? "peaceful" : "survival");
      const bU = {
        baseOptions: {
          gameNameWithVariation: CU ? "classic" : rU,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === rU ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      CU && (bU.worldOptions = {
        defaultGamemode: IU,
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
      const [MU, xU] = (0, OU.useState)(bU), [vU, PU] = (0, OU.useState)(null);

      function dU(UU, jU) {
        xU({
          ...MU,
          baseOptions: {
            ...MU.baseOptions,
            [UU]: jU
          }
        })
      }

      function Uj(UU, jU) {
        xU({
          ...MU,
          listedOptions: {
            ...MU.listedOptions,
            [UU]: jU
          }
        })
      }

      function jj(UU, jU) {
        xU({
          ...MU,
          worldOptions: {
            ...MU.worldOptions,
            [UU]: jU
          }
        })
      }

      function ej(UU) {
        xU({
          ...MU,
          mapOptions: {
            ...MU.mapOptions,
            ...UU
          }
        })
      }(0, OU.useEffect)((() => {
        AU.c.getNewStarterName().then((UU => {
          xU((jU => "" !== jU.baseOptions.name ? jU : {
            ...jU,
            baseOptions: {
              ...jU.baseOptions,
              name: UU
            }
          }))
        })).catch((UU => {
          console.error("Error getting new starter name:", UU)
        }))
      }), []), (0, OU.useEffect)((() => {
        "customSchematic" === MU.mapOptions.mapType && null === vU && (0, qU.postJsonWithMetricsCookiesAndJsonResponse)(`${uU.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((UU => {
          PU(UU)
        }))
      }), [MU.mapOptions.mapType, vU]);
      const nj = {
          tpRequests: {
            isEnabled: () => !MU.worldOptions.disableTpRequests,
            iL: UU => {
              jj("disableTpRequests", !UU)
            }
          },
          spawnProtection: {
            isEnabled: () => MU.worldOptions.spawnProtection,
            iL: UU => {
              jj("spawnProtection", UU)
            }
          },
          spawnReset: {
            isEnabled: () => MU.worldOptions.enableSpawnReset,
            iL: UU => {
              jj("enableSpawnReset", UU)
            }
          },
          smpMarketplace: {
            isEnabled: () => MU.worldOptions.enableSmpMarketplace,
            iL: UU => {
              jj("enableSmpMarketplace", UU)
            }
          },
          survivalGuns: {
            isEnabled: () => MU.worldOptions.enableSurvivalGuns,
            iL: UU => {
              jj("enableSurvivalGuns", UU)
            }
          },
          fallDamage: {
            isEnabled: () => !MU.worldOptions.disableFallDamage,
            iL: UU => {
              jj("disableFallDamage", !UU)
            }
          },
          dayNight: {
            isEnabled: () => MU.worldOptions.enableDayNight,
            iL: UU => {
              jj("enableDayNight", UU)
            }
          }
        },
        Fj = "Enter" !== VU,
        Oj = (0, BU.jsx)(DU.f, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== VU,
          children: (0, BU.jsx)(pU.c, {
            domRef: QU,
            onValueChange: (UU, jU) => {
              const eU = (0, SU.lb)(UU);
              dU("name", eU), QU.current.value = eU
            },
            maxLength: SU.E,
            defaultValue: MU.baseOptions.name
          })
        });
      return (0, BU.jsxs)("div", {
        className: TU()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === VU,
          AdvancedMode: kU
        }),
        children: [(0, BU.jsx)(EU.c, {
          children: GU(CU ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === VU && (0, BU.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, BU.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, BU.jsx)(NU.c, {
              name: "check"
            }), (0, BU.jsx)(tU.d, {})]
          }), (0, BU.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, BU.jsx)(lU.o, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, fU.m)("worldCreation"), hU((0, aU.e)(rU, MU.baseOptions.name))
              },
              children: GU("homePage:joinLobbyName", {
                lobbyName: MU.baseOptions.name
              })
            })
          })]
        }), (0, BU.jsx)(oU.e, {
          locked: Fj,
          children: (0, BU.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!kU && Oj, kU && (0, BU.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, BU.jsx)("div", {
                className: "SectionTitle",
                children: GU("customLobby:generalOptions")
              }), (0, BU.jsxs)(nU.c, {
                level: 2,
                className: "SectionBody",
                children: [Oj, (0, BU.jsx)(DU.f, {
                  label: "customLobby:visibility",
                  circleInfoText: GU("customLobby:visibilityDescription"),
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)(wU.e, {
                    options: FU.s.map((UU => ({
                      value: UU,
                      label: FU.g[UU]
                    }))),
                    value: MU.baseOptions.visibility,
                    onChange: UU => {
                      dU("visibility", UU.value)
                    }
                  })
                })]
              })]
            }), CU && (0, BU.jsx)(XU.d, {
              value: MU.worldOptions.defaultGamemode,
              onChange: UU => {
                jj("defaultGamemode", UU)
              },
              showAll: kU,
              disabled: Fj
            }), (CU || !(0, HU.I)(mU) && mU > 0) && (0, BU.jsx)(XU.e, {
              mapTypes: CU ? FU.F : FU.r,
              value: MU.mapOptions.mapType,
              onChange: UU => {
                const jU = {
                  mapType: UU
                };
                "customSchematic" !== UU && (jU.schematicIdList = []), ej(jU)
              },
              showAll: kU,
              disabled: Fj,
              children: "customSchematic" === MU.mapOptions.mapType && (0, BU.jsxs)(BU.Fragment, {
                children: [(0, BU.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [CU && GU("customLobby:selectWorldSchematic"), !CU && GU("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: mU
                  })]
                }), (0, BU.jsx)("div", {
                  className: TU()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== VU
                  }),
                  children: (0, BU.jsx)(JU.c, {
                    loading: null === vU,
                    schematics: null !== vU && void 0 !== vU ? vU : [],
                    onSchematicPicked: function(UU) {
                      const jU = MU.mapOptions.schematicIdList;
                      if (jU.includes(UU.schematicId)) ej({
                        schematicIdList: jU.filter((jU => jU !== UU.schematicId))
                      });
                      else {
                        if (mU && MU.mapOptions.schematicIdList.length >= mU) return;
                        ej({
                          schematicIdList: [...MU.mapOptions.schematicIdList, UU.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: MU.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), kU && (0, BU.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, BU.jsx)("div", {
                className: "SectionTitle",
                children: GU("customLobby:listedOptions")
              }), (0, BU.jsxs)(nU.c, {
                level: 2,
                className: "SectionBody",
                children: [(0, BU.jsx)(DU.f, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)(pU.c, {
                    onValueChange: (UU, jU) => {
                      Uj("description", UU)
                    },
                    maxLength: 100,
                    defaultValue: MU.listedOptions.description
                  })
                }), (0, BU.jsx)(DU.f, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)(nU.c, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, BU.jsx)("input", {
                      type: "color",
                      value: MU.listedOptions.color,
                      onChange: UU => {
                        Uj("color", UU.target.value)
                      }
                    })
                  })
                }), (0, BU.jsx)(DU.f, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)(pU.c, {
                    onValueChange: (UU, jU) => {
                      Uj("emojis", UU)
                    },
                    maxLength: 6,
                    defaultValue: MU.listedOptions.emojis
                  })
                })]
              })]
            }), kU && CU && (0, BU.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, BU.jsx)("div", {
                className: "SectionTitle",
                children: GU("customLobby:advancedOptions")
              }), (0, BU.jsxs)(nU.c, {
                level: 2,
                className: "SectionBody",
                children: [(0, BU.jsx)(DU.f, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)(pU.c, {
                    onValueChange: (UU, jU) => {
                      jj("worldGenSeed", UU)
                    },
                    maxLength: SU.E
                  })
                }), (0, BU.jsx)(DU.f, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)(DU.b, {
                    checked: MU.worldOptions.disableProtectors,
                    setChecked: UU => {
                      jj("disableProtectors", UU)
                    }
                  })
                }), (0, BU.jsx)(DU.f, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)(DU.b, {
                    checked: MU.worldOptions.disableTribeCreation,
                    setChecked: UU => {
                      jj("disableTribeCreation", UU)
                    }
                  })
                }), (0, BU.jsx)(DU.f, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)("input", {
                    type: "number",
                    max: LU.B,
                    value: null !== (KU = MU.worldOptions.voidDeathHeight) && void 0 !== KU ? KU : "",
                    onChange: UU => {
                      const jU = parseInt(UU.target.value);
                      jj("voidDeathHeight", isNaN(jU) ? null : jU)
                    }
                  })
                }), (0, BU.jsx)(DU.f, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)(DU.b, {
                    checked: MU.worldOptions.disableLobbySpawn,
                    setChecked: UU => {
                      jj("disableLobbySpawn", UU)
                    }
                  })
                }), (0, BU.jsx)(DU.f, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)("input", {
                    type: "number",
                    min: LU.H,
                    max: LU.E,
                    value: null !== (ZU = MU.worldOptions.worldBorder) && void 0 !== ZU ? ZU : "",
                    onChange: UU => {
                      const jU = parseInt(UU.target.value);
                      jj("worldBorder", isNaN(jU) ? null : jU)
                    }
                  })
                }), (0, BU.jsx)(DU.f, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)(DU.b, {
                    checked: MU.worldOptions.disableMobs,
                    setChecked: UU => {
                      jj("disableMobs", UU)
                    }
                  })
                }), (0, BU.jsx)(DU.f, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== VU,
                  children: (0, BU.jsx)(DU.b, {
                    checked: !0 === MU.worldOptions.disableReplays,
                    setChecked: UU => {
                      jj("disableReplays", UU)
                    }
                  })
                })]
              })]
            }), CU && (0, BU.jsx)(cU.e, {
              callbacks: nj,
              disabled: "Enter" !== VU,
              advancedMode: kU
            })]
          })
        }), (0, BU.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, BU.jsx)(lU.o, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== VU,
            onClick: () => {
              !async function() {
                if ("Enter" === VU) {
                  yU("Loading"), gU("");
                  try {
                    await AU.c.createCustomLobby(MU), yU("Success")
                  } catch (UU) {
                    gU(UU.message), console.error(UU.message), yU("Enter")
                  }
                }
              }()
            },
            children: GU("general:create")
          }), CU && (0, BU.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": Fj || void 0,
            children: (0, BU.jsx)(DU.f, {
              label: "customLobby:showAdvancedOptions",
              disabled: Fj,
              onLabelClick: () => {
                sU(!kU)
              },
              children: (0, BU.jsx)(DU.b, {
                checked: kU,
                setChecked: sU
              })
            })
          }), iU && (0, BU.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: iU
          })]
        })]
      })
    }
  },
  38835: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(7195),
      KU = eU(1435);

    function TU(UU) {
      let {
        locked: jU,
        children: eU
      } = UU;
      const nU = (0, OU.useRef)(null),
        TU = (0, pU.f)(nU, "y");
      return (0, KU.jsx)("div", {
        ref: nU,
        className: FU()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: TU.before,
          CreateCustomLobbyBodyMoreBelow: TU.after
        }),
        "data-pad-ignore": jU || void 0,
        children: eU
      })
    }
  },
  38819: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU,
      f: () => JU
    });
    var nU = eU(70),
      FU = eU(1853),
      OU = eU(1527),
      pU = eU(1985),
      KU = eU(6668),
      TU = eU(8131),
      wU = eU(1621),
      qU = eU(1662),
      uU = eU(1435);

    function AU(UU) {
      let {
        loading: jU,
        schematics: eU,
        onSchematicPicked: nU,
        selectedSchematicIdList: FU = [],
        disableAutoExport: TU
      } = UU;
      const {
        t: wU
      } = (0, OU.P)();
      return (0, uU.jsxs)("div", {
        className: "SchematicList",
        children: [jU && (0, uU.jsx)(pU.e, {}), !jU && 0 === eU.length && (0, uU.jsx)("div", {
          className: "NoSchematicsText",
          children: wU("worldBuilder:noSavedSchematic")
        }), !jU && eU.map((UU => (0, uU.jsx)(KU.e, {
          source: {
            type: "schematic",
            schematic: UU
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            nU(UU)
          },
          isSelected: FU.includes(UU.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: UU.isAutoExported && TU,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, UU.schematicId)))]
      })
    }

    function lU(UU) {
      let {
        ownedSchematics: jU,
        currentWorldSchematicId: eU,
        onClose: FU
      } = UU;
      const {
        t: pU
      } = (0, OU.P)(), [KU, lU] = (0, nU.useState)(null);
      return (0, uU.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === KU && (0, uU.jsxs)(uU.Fragment, {
          children: [(0, uU.jsx)(qU.c, {
            role: "heading",
            "aria-level": 1,
            children: pU("worldBuilder:schematicList")
          }), (0, uU.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, uU.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: pU("worldBuilder:clickSchematicForOptions")
            }), (0, uU.jsx)(wU.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, uU.jsx)(AU, {
                loading: !1,
                schematics: jU,
                onSchematicPicked: UU => {
                  lU(UU)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== KU && (0, uU.jsx)(TU.j, {
          schematic: KU,
          inSourceWorld: KU.schematicId === eU,
          onSchematicUpdate: UU => {
            lU(UU)
          },
          onClose: () => {
            lU(null), FU()
          }
        })]
      })
    }

    function JU(UU) {
      let {
        ownedSchematics: jU,
        currentWorldSchematicId: eU,
        onClose: nU
      } = UU;
      FU.NotificationProvider.showCustomPopup({
        body: UU => (0, uU.jsx)(lU, {
          ownedSchematics: jU,
          currentWorldSchematicId: eU,
          onClose: UU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: nU,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8109: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1899),
      pU = eU(1985),
      KU = eU(5281),
      TU = eU(858),
      wU = eU(5236),
      qU = eU(6697),
      uU = eU(1435);

    function AU(UU) {
      let {
        game: jU
      } = UU;
      const eU = (0, TU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nU = (0, wU.e)(jU, eU),
        AU = (0, KU.i)(nU),
        lU = void 0 !== AU.blurhash;
      return (0, uU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AU.isLoading && !lU && (0, uU.jsx)(pU.e, {
          loaderType: "Secondary"
        }), !AU.failed && (null !== AU.src || lU) && (0, uU.jsx)("div", {
          className: FU()("SchematicImage", qU.i, {
            SchematicImageFadeIn: AU.fadeIn && !lU
          }),
          style: (0, qU.f)(AU),
          children: (0, uU.jsx)(qU.c, {
            image: AU
          })
        }), AU.failed && (0, uU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uU.jsx)(OU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8211: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => aU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(8174),
      KU = eU(1985),
      TU = eU(1527),
      wU = eU(6260),
      qU = eU(6443),
      uU = eU(1899),
      AU = eU(6262),
      lU = eU(8219),
      JU = eU(8228),
      WU = eU(1435);

    function aU(UU) {
      let {
        folderName: jU,
        onTexturePackUpdated: FU,
        disabled: aU = !1,
        maxFileSizeMb: zU,
        packOwner: fU
      } = UU;
      const {
        t: tU
      } = (0, TU.P)(), [HU, DU] = (0, nU.useState)(!1), [RU, LU] = (0, nU.useState)(null), [SU, cU] = (0, nU.useState)(null), NU = (0, nU.useRef)(null);
      async function XU(UU) {
        DU(!0);
        try {
          const jU = await (0, wU.p)(UU);
          if ("customGame" === fU && (0, qU.g)(jU)) return void LU(tU(qU.b));
          if (void 0 !== zU) {
            const UU = JSON.stringify(jU).length / 1048576;
            if (UU > zU) return void LU(tU("customTexturePack:packTooBig", {
              size: UU.toFixed(1),
              max: zU
            }))
          }
          LU(null), cU(null), FU(jU), NU.current = jU,
            function(UU, jU) {
              const nU = UU.modelOverrides;
              nU && eU.e(309).then((() => eU(39667))).then((eU => {
                let {
                  packDisplayName: FU,
                  refusedPackModels: OU,
                  packModelSummary: pU
                } = eU;
                const KU = FU(UU.metaData);
                jU(pU(KU, OU(KU, nU, !1)))
              })).catch((UU => {
                console.error("Checking the texture pack's models failed:", UU)
              }))
            }(jU, (UU => {
              NU.current === jU && cU(UU)
            }))
        } catch (jU) {
          if (jU instanceof AU.b) {
            const UU = "customTexturePack:invalidPack" !== jU.translationKey || (0, JU.f)() ? jU.translationKey : "customTexturePack:invalidPackZip";
            LU((0, lU.f)(tU, UU, jU.params))
          } else console.error("Couldn't read the texture pack", jU), LU(tU("customTexturePack:errorTitle"))
        } finally {
          DU(!1)
        }
      }
      const {
        getRootProps: oU,
        getInputProps: EU,
        isDragActive: BU,
        open: ZU
      } = (0, pU.d)({
        onDrop: XU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: aU
      });
      return (0, WU.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, WU.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [tU("settingsMenu:customTextureWarning"), ".", (0, WU.jsx)("br", {}), tU("settingsMenu:viewDocumentation"), ":", " ", (0, WU.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), RU && (0, WU.jsxs)("div", {
          className: "CustomTextureError",
          children: [tU("general:error"), ": ", RU]
        }), SU && (0, WU.jsx)("div", {
          className: "CustomTextureError",
          children: SU
        }), (0, WU.jsxs)("div", {
          ...oU({
            className: OU()("CustomTextureFolderUpload", {
              ActiveDrag: BU,
              Disabled: aU
            })
          }),
          children: [(0, WU.jsx)("input", {
            ...EU({
              webkitdirectory: "true"
            })
          }), HU && (0, WU.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, WU.jsx)(KU.e, {})
          }), !HU && !BU && jU && (0, WU.jsxs)(WU.Fragment, {
            children: [(0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, WU.jsx)(uU.c, {
                name: "folder-image"
              })
            }), (0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: jU
            })]
          }), !HU && (BU || !jU) && (0, WU.jsxs)(WU.Fragment, {
            children: [(0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, WU.jsx)(uU.c, {
                name: "up-from-bracket"
              })
            }), (0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: tU((0, JU.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !HU && (0, WU.jsx)(JU.b, {
            disabled: aU,
            openFolderPicker: ZU,
            onFiles: UU => {
              XU(UU)
            }
          })]
        })]
      })
    }
  },
  8228: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      f: () => wU
    });
    var nU = eU(70),
      FU = eU(1979),
      OU = eU(1527),
      pU = eU(113),
      KU = eU(6202),
      TU = eU(1435);

    function wU() {
      return !(0, pU.isMobile)()
    }

    function qU(UU) {
      let {
        disabled: jU,
        openFolderPicker: eU,
        onFiles: pU
      } = UU;
      const {
        t: qU
      } = (0, OU.P)(), uU = (0, nU.useRef)(null);
      return (0, TU.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, TU.jsx)("input", {
          ref: uU,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(UU) {
            const jU = Array.from(UU.target.files);
            UU.target.value = "", pU(jU)
          }
        }), wU() && (0, TU.jsx)(FU.f, {
          disabled: jU,
          onClick: eU,
          children: qU("general:chooseFolder")
        }), (0, TU.jsx)(FU.f, {
          disabled: jU,
          onClick: () => {
            (0, KU.e)(uU.current)
          },
          children: qU("general:chooseZip")
        })]
      })
    }
  },
  8207: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      g: () => aU
    });
    var nU = eU(6260),
      FU = eU(3115),
      OU = eU(70),
      pU = eU(1406),
      KU = eU.n(pU),
      TU = eU(1621),
      wU = eU(1985),
      qU = eU(6252),
      uU = eU(1853),
      AU = eU(8211),
      lU = eU(8236),
      JU = eU(1435);

    function WU() {
      var UU;
      const [, jU] = (0, OU.useReducer)((UU => UU + 1), 0);

      function eU(UU) {
        qU.e.setFromJson(UU, "player");
        const eU = qU.e.saveTexturePack(),
          nU = qU.e.toJson();
        eU.then((UU => {
          UU && (0, lU.e)(nU)
        })), jU()
      }
      async function pU(UU) {
        if (qU.e.getId() !== UU.metaData.id) {
          if (qU.e.getId() === FU.r.CUSTOM && qU.e.getFromFolderName()) {
            const UU = uU.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await UU.getResult()) return
          }
          eU(UU)
        }
      }
      const KU = nU.c,
        TU = [KU, ...Object.values(FU.r).filter((UU => UU !== KU))];
      return (0, JU.jsx)(JU.Fragment, {
        children: (0, JU.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, JU.jsx)("div", {
            className: "TexturePackList",
            children: TU.map((UU => (0, JU.jsx)(aU, {
              id: UU,
              isSelected: UU === qU.e.getId(),
              setSelected: pU
            }, UU)))
          }), qU.e.getId() === FU.r.CUSTOM && (0, JU.jsx)(AU.d, {
            folderName: null !== (UU = qU.e.getFromFolderName()) && void 0 !== UU ? UU : null,
            onTexturePackUpdated: function(UU) {
              eU(UU)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function aU(UU) {
      let {
        id: jU,
        isSelected: eU,
        setSelected: pU,
        disabled: qU = !1
      } = UU;
      const [uU, AU] = (0, OU.useState)(!0), [lU, WU] = (0, OU.useState)(""), [aU, zU] = (0, OU.useState)(""), [fU, tU] = (0, OU.useState)(""), HU = (0, OU.useRef)({});
      return (0, OU.useEffect)((() => {
        (0, nU.m)(jU).then((UU => {
          var jU;
          UU && (HU.current = UU, AU(!1), WU(HU.current.metaData.name), zU(HU.current.metaData.author), tU(null !== (jU = HU.current.metaData.previewImage) && void 0 !== jU ? jU : ""))
        })).catch((UU => {
          console.warn(`Failed to fetch texture pack ${jU}`, UU)
        }))
      }), [jU]), (0, JU.jsxs)(TU.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": qU || void 0,
        className: KU()("TexturePack", {
          Selected: eU,
          Custom: jU === FU.r.CUSTOM,
          Disabled: qU
        }),
        onClick: () => {
          uU || qU || pU(HU.current)
        },
        children: [(0, JU.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: fU ? `url(${fU})` : void 0
          }
        }), uU && (0, JU.jsx)("div", {
          className: "TexturePackName",
          children: (0, JU.jsx)(wU.e, {})
        }), !uU && lU && (0, JU.jsx)("div", {
          className: "TexturePackName",
          children: lU
        }), !uU && aU && (0, JU.jsx)("div", {
          className: "TexturePackAuthor",
          children: aU
        })]
      })
    }
  },
  8219: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      c: () => pU,
      f: () => OU
    });
    var nU = eU(5860);
    const FU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];

    function OU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const nU = {};
      for (const FU in eU) nU[FU] = `\0${FU}\0`;
      return UU(jU, nU).replace(/\0(\w+)\0/g, ((UU, jU) => eU[jU]))
    }

    function pU(UU) {
      return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
    }

    function KU(UU) {
      const jU = new Map(UU.map((UU => [TU(UU).join("."), UU])));
      if (0 === jU.size) return [];
      const eU = qU([...jU.values()]);
      return 0 === eU[0].length ? [] : eU
    }

    function TU(UU) {
      return FU.map((jU => jU(UU)))
    }
    const wU = FU.map((UU => new Set(nU.g.map(UU)).size));

    function qU(UU) {
      const jU = FU.map((jU => new Set(UU.map(jU)))),
        eU = jU.reduce(((UU, jU) => UU * jU.size), 1),
        nU = jU.every(((UU, jU) => 1 === UU.size || UU.size === wU[jU]));
      if (eU === UU.length && nU) return [FU.filter(((UU, eU) => 1 === jU[eU].size)).map((jU => jU(UU[0])))];
      let OU = null;
      for (let pU = 0; pU < FU.length; pU++) {
        if (1 === jU[pU].size) continue;
        const eU = uU(UU, FU[pU]).flatMap(qU);
        (null === OU || eU.length < OU.length) && (OU = eU)
      }
      return OU
    }

    function uU(UU, jU) {
      const eU = new Map;
      for (const FU of UU) {
        var nU;
        const UU = jU(FU);
        eU.set(UU, [...null !== (nU = eU.get(UU)) && void 0 !== nU ? nU : [], FU])
      }
      return [...eU.values()]
    }
  },
  38826: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => qU,
      e: () => uU
    });
    var nU = eU(1621),
      FU = (eU(70), eU(1406)),
      OU = eU.n(FU),
      pU = eU(7241),
      KU = eU(460),
      TU = eU(1527),
      wU = eU(1435);

    function qU(UU) {
      let {
        value: jU,
        onChange: eU,
        showAll: FU,
        disabled: qU = !1
      } = UU;
      const {
        t: uU
      } = (0, TU.P)();
      return (0, wU.jsxs)("div", {
        className: OU()("BloxdForm GamemodeForm", {
          BasicOptions: !FU
        }),
        children: [(0, wU.jsx)("div", {
          className: "SectionTitle",
          children: uU("classic:defaultGamemode")
        }), (0, wU.jsx)(nU.c, {
          level: 2,
          className: "SectionBody",
          children: pU.B.map((UU => FU || (0, pU.u)(UU) ? (0, wU.jsx)("button", {
            type: "button",
            className: OU()("WorldGamemode", {
              Selected: jU === UU
            }),
            disabled: qU,
            onClick: () => {
              eU(UU)
            },
            style: {
              "--background-image": `url(${KU.y[UU]})`
            },
            children: KU.v[UU]
          }, UU) : null))
        })]
      })
    }

    function uU(UU) {
      let {
        mapTypes: jU,
        value: eU,
        onChange: FU,
        showAll: qU,
        disabled: uU = !1,
        children: AU
      } = UU;
      const {
        t: lU
      } = (0, TU.P)();
      return (0, wU.jsxs)("div", {
        className: OU()("BloxdForm MapTypeForm", {
          BasicOptions: !qU
        }),
        children: [(0, wU.jsx)("div", {
          className: "SectionTitle",
          children: lU("customLobby:mapType")
        }), (0, wU.jsx)(nU.c, {
          level: 2,
          className: "SectionBody",
          children: jU.map((UU => qU || (0, pU.v)(UU) ? (0, wU.jsx)("button", {
            type: "button",
            className: OU()("MapType", {
              Selected: eU === UU
            }),
            disabled: uU,
            onClick: () => {
              FU(UU)
            },
            style: {
              "--background-image": `url(${KU.n[UU]})`
            },
            children: KU.k[UU]
          }, UU) : null))
        }), AU]
      })
    }
  },
  8245: (UU, jU, eU) => {
    function nU(UU, jU) {
      return pU(UU, jU)
    }

    function FU(UU, jU) {
      return pU(OU(UU), OU(jU))
    }

    function OU(UU) {
      var jU, eU, nU, FU, OU;
      return {
        textureOverrides: null !== (jU = UU.textureOverrides) && void 0 !== jU ? jU : {},
        modelOverrides: null !== (eU = UU.modelOverrides) && void 0 !== eU ? eU : {},
        skyBoxes: null !== (nU = UU.skyBoxes) && void 0 !== nU ? nU : {},
        customCss: null !== (FU = UU.customCss) && void 0 !== FU ? FU : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (OU = UU.animations) && void 0 !== OU ? OU : {}
      }
    }

    function pU(UU, jU) {
      if (UU === jU) return !0;
      if ("object" !== typeof UU || "object" !== typeof jU || null === UU || null === jU || Array.isArray(UU) !== Array.isArray(jU)) return !1;
      const eU = UU,
        nU = jU,
        FU = Object.keys(eU);
      return FU.length === Object.keys(nU).length && FU.every((UU => Object.prototype.hasOwnProperty.call(nU, UU) && pU(eU[UU], nU[UU])))
    }
    eU.d(jU, {
      e: () => FU,
      f: () => nU
    })
  },
  8236: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      f: () => KU
    });
    var nU = eU(3115),
      FU = eU(8245);
    let OU = null;

    function pU(UU) {
      OU = {
        pack: UU.metaData.id === nU.e ? null : UU
      }
    }

    function KU(UU) {
      return !(null === OU || !(0, FU.f)(OU.pack, UU)) && (OU = null, !0)
    }
  },
  38810: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);