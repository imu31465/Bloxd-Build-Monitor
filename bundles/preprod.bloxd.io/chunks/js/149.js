export const id = 149;
export const ids = [149];
export const modules = {
  7911: (OO, DO, MO) => {
    var TO = MO(7919);

    function SO() {}

    function HO() {}
    HO.resetWarningCache = SO, OO.exports = function() {
      function OO(OO, DO, MO, SO, HO, IO) {
        if (IO !== TO) {
          var uO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw uO.name = "Invariant Violation", uO
        }
      }

      function DO() {
        return OO
      }
      OO.isRequired = OO;
      var MO = {
        array: OO,
        bigint: OO,
        bool: OO,
        func: OO,
        number: OO,
        object: OO,
        string: OO,
        symbol: OO,
        any: OO,
        arrayOf: DO,
        element: OO,
        elementType: OO,
        instanceOf: DO,
        node: OO,
        objectOf: DO,
        oneOf: DO,
        oneOfType: DO,
        shape: DO,
        exact: DO,
        checkPropTypes: HO,
        resetWarningCache: SO
      };
      return MO.PropTypes = MO, MO
    }
  },
  7908: (OO, DO, MO) => {
    OO.exports = MO(7911)()
  },
  7919: OO => {
    OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38394: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      CreateCustomLobby: () => YO
    });
    var TO = MO(1564),
      SO = (MO(38400), MO(7078)),
      HO = MO(63),
      IO = MO(2236),
      uO = MO(1348),
      kO = MO.n(uO),
      aO = MO(5173),
      QO = MO(1415),
      LO = MO(1501),
      gO = MO(3053),
      zO = MO(1940),
      EO = MO(38403),
      PO = MO(1489),
      xO = MO(107),
      XO = MO(2005),
      pO = MO(13),
      wO = MO(1943),
      CO = MO(675),
      ZO = MO(7863),
      KO = MO(111),
      UO = MO(706),
      sO = MO(372),
      AO = MO(7870),
      RO = MO(1844),
      jO = MO(38410),
      eO = MO(38419),
      yO = MO(1602),
      iO = MO(1386);

    function YO(OO) {
      var DO, MO, uO, YO;
      let {
        gameNameWithVariation: WO,
        close: fO,
        initialDefaultGamemode: NO
      } = OO;
      const {
        t: lO
      } = (0, PO.E)(), dO = (0, XO.useNavigatePreserveSearch)(), [qO, hO] = (0, HO.useState)("Enter"), [rO, cO] = (0, HO.useState)(""), JO = HO.useRef(null), BO = null === (DO = KO.c[WO]) || void 0 === DO ? void 0 : DO.showWorldsInsteadOfCustomLobbies, mO = BO ? 1 : null === (MO = KO.c[WO]) || void 0 === MO ? void 0 : MO.customLobbyCustomSchematicLimit, [FO, tO] = (0, HO.useState)(!BO);
      NO || (NO = "classic_creative" === WO || "classic_creativeFlat" === WO ? "creative" : "classic" === WO ? "peaceful" : "survival");
      const oO = {
        baseOptions: {
          gameNameWithVariation: BO ? "classic" : WO,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === WO ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      BO && (oO.worldOptions = {
        defaultGamemode: NO,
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
      const [vO, VO] = (0, HO.useState)(oO), [bO, GO] = (0, HO.useState)(null);

      function nO(OO, DO) {
        VO({
          ...vO,
          baseOptions: {
            ...vO.baseOptions,
            [OO]: DO
          }
        })
      }

      function OD(OO, DO) {
        VO({
          ...vO,
          listedOptions: {
            ...vO.listedOptions,
            [OO]: DO
          }
        })
      }

      function DD(OO, DO) {
        VO({
          ...vO,
          worldOptions: {
            ...vO.worldOptions,
            [OO]: DO
          }
        })
      }

      function MD(OO) {
        VO({
          ...vO,
          mapOptions: {
            ...vO.mapOptions,
            ...OO
          }
        })
      }(0, HO.useEffect)((() => {
        gO.e.getNewStarterName().then((OO => {
          VO((DO => "" !== DO.baseOptions.name ? DO : {
            ...DO,
            baseOptions: {
              ...DO.baseOptions,
              name: OO
            }
          }))
        })).catch((OO => {
          console.error("Error getting new starter name:", OO)
        }))
      }), []), (0, HO.useEffect)((() => {
        "customSchematic" === vO.mapOptions.mapType && null === bO && (0, QO.postJsonWithMetricsCookiesAndJsonResponse)(`${LO.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((OO => {
          GO(OO)
        }))
      }), [vO.mapOptions.mapType, bO]);
      const TD = {
          tpRequests: {
            isEnabled: () => !vO.worldOptions.disableTpRequests,
            eZ: OO => {
              DD("disableTpRequests", !OO)
            }
          },
          spawnProtection: {
            isEnabled: () => vO.worldOptions.spawnProtection,
            eZ: OO => {
              DD("spawnProtection", OO)
            }
          },
          spawnReset: {
            isEnabled: () => vO.worldOptions.enableSpawnReset,
            eZ: OO => {
              DD("enableSpawnReset", OO)
            }
          },
          smpMarketplace: {
            isEnabled: () => vO.worldOptions.enableSmpMarketplace,
            eZ: OO => {
              DD("enableSmpMarketplace", OO)
            }
          },
          survivalGuns: {
            isEnabled: () => vO.worldOptions.enableSurvivalGuns,
            eZ: OO => {
              DD("enableSurvivalGuns", OO)
            }
          },
          fallDamage: {
            isEnabled: () => !vO.worldOptions.disableFallDamage,
            eZ: OO => {
              DD("disableFallDamage", !OO)
            }
          },
          dayNight: {
            isEnabled: () => vO.worldOptions.enableDayNight,
            eZ: OO => {
              DD("enableDayNight", OO)
            }
          }
        },
        SD = "Enter" !== qO,
        HD = (0, iO.jsx)(ZO.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== qO,
          children: (0, iO.jsx)(IO.b, {
            domRef: JO,
            onValueChange: (OO, DO) => {
              const MO = (0, sO.nb)(OO);
              nO("name", MO), JO.current.value = MO
            },
            maxLength: sO.L,
            defaultValue: vO.baseOptions.name
          })
        });
      return (0, iO.jsxs)("div", {
        className: kO()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === qO,
          AdvancedMode: FO
        }),
        children: [(0, iO.jsx)(yO.b, {
          children: lO(BO ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === qO && (0, iO.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, iO.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, iO.jsx)(RO.b, {
              name: "check"
            }), (0, iO.jsx)(wO.b, {})]
          }), (0, iO.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, iO.jsx)(zO.m, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, pO.l)("worldCreation"), dO((0, xO.b)(WO, vO.baseOptions.name))
              },
              children: lO("homePage:joinLobbyName", {
                lobbyName: vO.baseOptions.name
              })
            })
          })]
        }), (0, iO.jsx)(eO.d, {
          locked: SD,
          children: (0, iO.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!FO && HD, FO && (0, iO.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, iO.jsx)("div", {
                className: "SectionTitle",
                children: lO("customLobby:generalOptions")
              }), (0, iO.jsxs)(TO.b, {
                level: 2,
                className: "SectionBody",
                children: [HD, (0, iO.jsx)(ZO.g, {
                  label: "customLobby:visibility",
                  circleInfoText: lO("customLobby:visibilityDescription"),
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)(aO.d, {
                    options: SO.z.map((OO => ({
                      value: OO,
                      label: SO.h[OO]
                    }))),
                    value: vO.baseOptions.visibility,
                    onChange: OO => {
                      nO("visibility", OO.value)
                    }
                  })
                })]
              })]
            }), BO && (0, iO.jsx)(jO.d, {
              value: vO.worldOptions.defaultGamemode,
              onChange: OO => {
                DD("defaultGamemode", OO)
              },
              showAll: FO,
              disabled: SD
            }), (BO || !(0, CO.B)(mO) && mO > 0) && (0, iO.jsx)(jO.g, {
              mapTypes: BO ? SO.Q : SO.v,
              value: vO.mapOptions.mapType,
              onChange: OO => {
                const DO = {
                  mapType: OO
                };
                "customSchematic" !== OO && (DO.schematicIdList = []), MD(DO)
              },
              showAll: FO,
              disabled: SD,
              children: "customSchematic" === vO.mapOptions.mapType && (0, iO.jsxs)(iO.Fragment, {
                children: [(0, iO.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [BO && lO("customLobby:selectWorldSchematic"), !BO && lO("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: mO
                  })]
                }), (0, iO.jsx)("div", {
                  className: kO()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== qO
                  }),
                  children: (0, iO.jsx)(EO.c, {
                    loading: null === bO,
                    schematics: null !== bO && void 0 !== bO ? bO : [],
                    onSchematicPicked: function(OO) {
                      const DO = vO.mapOptions.schematicIdList;
                      if (DO.includes(OO.schematicId)) MD({
                        schematicIdList: DO.filter((DO => DO !== OO.schematicId))
                      });
                      else {
                        if (mO && vO.mapOptions.schematicIdList.length >= mO) return;
                        MD({
                          schematicIdList: [...vO.mapOptions.schematicIdList, OO.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: vO.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), FO && (0, iO.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, iO.jsx)("div", {
                className: "SectionTitle",
                children: lO("customLobby:listedOptions")
              }), (0, iO.jsxs)(TO.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, iO.jsx)(ZO.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)(IO.b, {
                    onValueChange: (OO, DO) => {
                      OD("description", OO)
                    },
                    maxLength: 100,
                    defaultValue: vO.listedOptions.description
                  })
                }), (0, iO.jsx)(ZO.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)(TO.b, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, iO.jsx)("input", {
                      type: "color",
                      value: vO.listedOptions.color,
                      onChange: OO => {
                        OD("color", OO.target.value)
                      }
                    })
                  })
                }), (0, iO.jsx)(ZO.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)(IO.b, {
                    onValueChange: (OO, DO) => {
                      OD("emojis", OO)
                    },
                    maxLength: 6,
                    defaultValue: vO.listedOptions.emojis
                  })
                })]
              })]
            }), FO && BO && (0, iO.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, iO.jsx)("div", {
                className: "SectionTitle",
                children: lO("customLobby:advancedOptions")
              }), (0, iO.jsxs)(TO.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, iO.jsx)(ZO.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)(IO.b, {
                    onValueChange: (OO, DO) => {
                      DD("worldGenSeed", OO)
                    },
                    maxLength: sO.L
                  })
                }), (0, iO.jsx)(ZO.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)(ZO.e, {
                    checked: vO.worldOptions.disableProtectors,
                    setChecked: OO => {
                      DD("disableProtectors", OO)
                    }
                  })
                }), (0, iO.jsx)(ZO.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)(ZO.e, {
                    checked: vO.worldOptions.disableTribeCreation,
                    setChecked: OO => {
                      DD("disableTribeCreation", OO)
                    }
                  })
                }), (0, iO.jsx)(ZO.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)("input", {
                    type: "number",
                    max: UO.G,
                    value: null !== (uO = vO.worldOptions.voidDeathHeight) && void 0 !== uO ? uO : "",
                    onChange: OO => {
                      const DO = parseInt(OO.target.value);
                      DD("voidDeathHeight", isNaN(DO) ? null : DO)
                    }
                  })
                }), (0, iO.jsx)(ZO.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)(ZO.e, {
                    checked: vO.worldOptions.disableLobbySpawn,
                    setChecked: OO => {
                      DD("disableLobbySpawn", OO)
                    }
                  })
                }), (0, iO.jsx)(ZO.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)("input", {
                    type: "number",
                    min: UO.P,
                    max: UO.J,
                    value: null !== (YO = vO.worldOptions.worldBorder) && void 0 !== YO ? YO : "",
                    onChange: OO => {
                      const DO = parseInt(OO.target.value);
                      DD("worldBorder", isNaN(DO) ? null : DO)
                    }
                  })
                }), (0, iO.jsx)(ZO.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)(ZO.e, {
                    checked: vO.worldOptions.disableMobs,
                    setChecked: OO => {
                      DD("disableMobs", OO)
                    }
                  })
                }), (0, iO.jsx)(ZO.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== qO,
                  children: (0, iO.jsx)(ZO.e, {
                    checked: !0 === vO.worldOptions.disableReplays,
                    setChecked: OO => {
                      DD("disableReplays", OO)
                    }
                  })
                })]
              })]
            }), BO && (0, iO.jsx)(AO.d, {
              callbacks: TD,
              disabled: "Enter" !== qO,
              advancedMode: FO
            })]
          })
        }), (0, iO.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, iO.jsx)(zO.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== qO,
            onClick: () => {
              !async function() {
                if ("Enter" === qO) {
                  hO("Loading"), cO("");
                  try {
                    await gO.e.createCustomLobby(vO), hO("Success")
                  } catch (OO) {
                    cO(OO.message), console.error(OO.message), hO("Enter")
                  }
                }
              }()
            },
            children: lO("general:create")
          }), BO && (0, iO.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": SD || void 0,
            children: (0, iO.jsx)(ZO.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: SD,
              onLabelClick: () => {
                tO(!FO)
              },
              children: (0, iO.jsx)(ZO.e, {
                checked: FO,
                setChecked: tO
              })
            })
          }), rO && (0, iO.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: rO
          })]
        })]
      })
    }
  },
  38419: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(7035),
      uO = MO(1386);

    function kO(OO) {
      let {
        locked: DO,
        children: MO
      } = OO;
      const TO = (0, HO.useRef)(null),
        kO = (0, IO.e)(TO, "y");
      return (0, uO.jsx)("div", {
        ref: TO,
        className: SO()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: kO.before,
          CreateCustomLobbyBodyMoreBelow: kO.after
        }),
        "data-pad-ignore": DO || void 0,
        children: MO
      })
    }
  },
  38403: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      e: () => EO
    });
    var TO = MO(63),
      SO = MO(1804),
      HO = MO(1489),
      IO = MO(1951),
      uO = MO(6472),
      kO = MO(7858),
      aO = MO(1564),
      QO = MO(1602),
      LO = MO(1386);

    function gO(OO) {
      let {
        loading: DO,
        schematics: MO,
        onSchematicPicked: TO,
        selectedSchematicIdList: SO = [],
        disableAutoExport: kO
      } = OO;
      const {
        t: aO
      } = (0, HO.E)();
      return (0, LO.jsxs)("div", {
        className: "SchematicList",
        children: [DO && (0, LO.jsx)(IO.c, {}), !DO && 0 === MO.length && (0, LO.jsx)("div", {
          className: "NoSchematicsText",
          children: aO("worldBuilder:noSavedSchematic")
        }), !DO && MO.map((OO => (0, LO.jsx)(uO.h, {
          source: {
            type: "schematic",
            schematic: OO
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            TO(OO)
          },
          isSelected: SO.includes(OO.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: OO.isAutoExported && kO,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, OO.schematicId)))]
      })
    }

    function zO(OO) {
      let {
        ownedSchematics: DO,
        currentWorldSchematicId: MO,
        onClose: SO
      } = OO;
      const {
        t: IO
      } = (0, HO.E)(), [uO, zO] = (0, TO.useState)(null);
      return (0, LO.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === uO && (0, LO.jsxs)(LO.Fragment, {
          children: [(0, LO.jsx)(QO.b, {
            role: "heading",
            "aria-level": 1,
            children: IO("worldBuilder:schematicList")
          }), (0, LO.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, LO.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: IO("worldBuilder:clickSchematicForOptions")
            }), (0, LO.jsx)(aO.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, LO.jsx)(gO, {
                loading: !1,
                schematics: DO,
                onSchematicPicked: OO => {
                  zO(OO)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== uO && (0, LO.jsx)(kO.d, {
          schematic: uO,
          inSourceWorld: uO.schematicId === MO,
          onSchematicUpdate: OO => {
            zO(OO)
          },
          onClose: () => {
            zO(null), SO()
          }
        })]
      })
    }

    function EO(OO) {
      let {
        ownedSchematics: DO,
        currentWorldSchematicId: MO,
        onClose: TO
      } = OO;
      SO.NotificationProvider.showCustomPopup({
        body: OO => (0, LO.jsx)(zO, {
          ownedSchematics: DO,
          currentWorldSchematicId: MO,
          onClose: OO
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: TO,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7848: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1844),
      IO = MO(1951),
      uO = MO(5102),
      kO = MO(761),
      aO = MO(5038),
      QO = MO(6510),
      LO = MO(1386);

    function gO(OO) {
      let {
        game: DO
      } = OO;
      const MO = (0, kO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        TO = (0, aO.f)(DO, MO),
        gO = (0, uO.h)(TO),
        zO = void 0 !== gO.blurhash;
      return (0, LO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
          loaderType: "Secondary"
        }), !gO.failed && (null !== gO.src || zO) && (0, LO.jsx)("div", {
          className: SO()("SchematicImage", QO.i, {
            SchematicImageFadeIn: gO.fadeIn && !zO
          }),
          style: (0, QO.e)(gO),
          children: (0, LO.jsx)(QO.d, {
            image: gO
          })
        }), gO.failed && (0, LO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, LO.jsx)(HO.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7933: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => xO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(7900),
      uO = MO(1951),
      kO = MO(1489),
      aO = MO(6067),
      QO = MO(6211),
      LO = MO(1844),
      gO = MO(6073),
      zO = MO(7937),
      EO = MO(7944),
      PO = MO(1386);

    function xO(OO) {
      let {
        folderName: DO,
        onTexturePackUpdated: SO,
        disabled: xO = !1,
        maxFileSizeMb: XO,
        packOwner: pO
      } = OO;
      const {
        t: wO
      } = (0, kO.E)(), [CO, ZO] = (0, TO.useState)(!1), [KO, UO] = (0, TO.useState)(null), [sO, AO] = (0, TO.useState)(null), RO = (0, TO.useRef)(null);
      async function jO(OO) {
        ZO(!0);
        try {
          const DO = await (0, aO.t)(OO);
          if ("customGame" === pO && (0, QO.m)(DO)) return void UO(wO(QO.e));
          if (void 0 !== XO) {
            const OO = JSON.stringify(DO).length / 1048576;
            if (OO > XO) return void UO(wO("customTexturePack:packTooBig", {
              size: OO.toFixed(1),
              max: XO
            }))
          }
          UO(null), AO(null), SO(DO), RO.current = DO,
            function(OO, DO) {
              const TO = OO.modelOverrides;
              TO && MO.e(309).then((() => MO(39233))).then((MO => {
                let {
                  packDisplayName: SO,
                  refusedPackModels: HO,
                  packModelSummary: IO
                } = MO;
                const uO = SO(OO.metaData);
                DO(IO(uO, HO(uO, TO, !1)))
              })).catch((OO => {
                console.error("Checking the texture pack's models failed:", OO)
              }))
            }(DO, (OO => {
              RO.current === DO && AO(OO)
            }))
        } catch (DO) {
          if (DO instanceof gO.b) {
            const OO = "customTexturePack:invalidPack" !== DO.translationKey || (0, EO.d)() ? DO.translationKey : "customTexturePack:invalidPackZip";
            UO((0, zO.g)(wO, OO, DO.params))
          } else console.error("Couldn't read the texture pack", DO), UO(wO("customTexturePack:errorTitle"))
        } finally {
          ZO(!1)
        }
      }
      const {
        getRootProps: eO,
        getInputProps: yO,
        isDragActive: iO,
        open: YO
      } = (0, IO.c)({
        onDrop: jO,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: xO
      });
      return (0, PO.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, PO.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [wO("settingsMenu:customTextureWarning"), ".", (0, PO.jsx)("br", {}), wO("settingsMenu:viewDocumentation"), ":", " ", (0, PO.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), KO && (0, PO.jsxs)("div", {
          className: "CustomTextureError",
          children: [wO("general:error"), ": ", KO]
        }), sO && (0, PO.jsx)("div", {
          className: "CustomTextureError",
          children: sO
        }), (0, PO.jsxs)("div", {
          ...eO({
            className: HO()("CustomTextureFolderUpload", {
              ActiveDrag: iO,
              Disabled: xO
            })
          }),
          children: [(0, PO.jsx)("input", {
            ...yO({
              webkitdirectory: "true"
            })
          }), CO && (0, PO.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, PO.jsx)(uO.c, {})
          }), !CO && !iO && DO && (0, PO.jsxs)(PO.Fragment, {
            children: [(0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, PO.jsx)(LO.b, {
                name: "folder-image"
              })
            }), (0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: DO
            })]
          }), !CO && (iO || !DO) && (0, PO.jsxs)(PO.Fragment, {
            children: [(0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, PO.jsx)(LO.b, {
                name: "up-from-bracket"
              })
            }), (0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: wO((0, EO.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !CO && (0, PO.jsx)(EO.b, {
            disabled: xO,
            openFolderPicker: YO,
            onFiles: OO => {
              jO(OO)
            }
          })]
        })]
      })
    }
  },
  7944: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      d: () => aO
    });
    var TO = MO(63),
      SO = MO(1940),
      HO = MO(1489),
      IO = MO(96),
      uO = MO(6020),
      kO = MO(1386);

    function aO() {
      return !(0, IO.isMobile)()
    }

    function QO(OO) {
      let {
        disabled: DO,
        openFolderPicker: MO,
        onFiles: IO
      } = OO;
      const {
        t: QO
      } = (0, HO.E)(), LO = (0, TO.useRef)(null);
      return (0, kO.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, kO.jsx)("input", {
          ref: LO,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(OO) {
            const DO = Array.from(OO.target.files);
            OO.target.value = "", IO(DO)
          }
        }), aO() && (0, kO.jsx)(SO.f, {
          disabled: DO,
          onClick: MO,
          children: QO("general:chooseFolder")
        }), (0, kO.jsx)(SO.f, {
          disabled: DO,
          onClick: () => {
            (0, uO.e)(LO.current)
          },
          children: QO("general:chooseZip")
        })]
      })
    }
  },
  7931: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => PO,
      h: () => xO
    });
    var TO = MO(6067),
      SO = MO(2988),
      HO = MO(63),
      IO = MO(1348),
      uO = MO.n(IO),
      kO = MO(1564),
      aO = MO(1951),
      QO = MO(6065),
      LO = MO(1804),
      gO = MO(7933),
      zO = MO(7950),
      EO = MO(1386);

    function PO() {
      var OO;
      const [, DO] = (0, HO.useReducer)((OO => OO + 1), 0);

      function MO(OO) {
        QO.b.setFromJson(OO, "player");
        const MO = QO.b.saveTexturePack(),
          TO = QO.b.toJson();
        MO.then((OO => {
          OO && (0, zO.c)(TO)
        })), DO()
      }
      async function IO(OO) {
        if (QO.b.getId() !== OO.metaData.id) {
          if (QO.b.getId() === SO.n.CUSTOM && QO.b.getFromFolderName()) {
            const OO = LO.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await OO.getResult()) return
          }
          MO(OO)
        }
      }
      const uO = TO.d,
        kO = [uO, ...Object.values(SO.n).filter((OO => OO !== uO))];
      return (0, EO.jsx)(EO.Fragment, {
        children: (0, EO.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, EO.jsx)("div", {
            className: "TexturePackList",
            children: kO.map((OO => (0, EO.jsx)(xO, {
              id: OO,
              isSelected: OO === QO.b.getId(),
              setSelected: IO
            }, OO)))
          }), QO.b.getId() === SO.n.CUSTOM && (0, EO.jsx)(gO.c, {
            folderName: null !== (OO = QO.b.getFromFolderName()) && void 0 !== OO ? OO : null,
            onTexturePackUpdated: function(OO) {
              MO(OO)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function xO(OO) {
      let {
        id: DO,
        isSelected: MO,
        setSelected: IO,
        disabled: QO = !1
      } = OO;
      const [LO, gO] = (0, HO.useState)(!0), [zO, PO] = (0, HO.useState)(""), [xO, XO] = (0, HO.useState)(""), [pO, wO] = (0, HO.useState)(""), CO = (0, HO.useRef)({});
      return (0, HO.useEffect)((() => {
        (0, TO.q)(DO).then((OO => {
          var DO;
          OO && (CO.current = OO, gO(!1), PO(CO.current.metaData.name), XO(CO.current.metaData.author), wO(null !== (DO = CO.current.metaData.previewImage) && void 0 !== DO ? DO : ""))
        })).catch((OO => {
          console.warn(`Failed to fetch texture pack ${DO}`, OO)
        }))
      }), [DO]), (0, EO.jsxs)(kO.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": QO || void 0,
        className: uO()("TexturePack", {
          Selected: MO,
          Custom: DO === SO.n.CUSTOM,
          Disabled: QO
        }),
        onClick: () => {
          LO || QO || IO(CO.current)
        },
        children: [(0, EO.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: pO ? `url(${pO})` : void 0
          }
        }), LO && (0, EO.jsx)("div", {
          className: "TexturePackName",
          children: (0, EO.jsx)(aO.c, {})
        }), !LO && zO && (0, EO.jsx)("div", {
          className: "TexturePackName",
          children: zO
        }), !LO && xO && (0, EO.jsx)("div", {
          className: "TexturePackAuthor",
          children: xO
        })]
      })
    }
  },
  7937: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      d: () => IO,
      g: () => HO
    });
    var TO = MO(5672);
    const SO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];

    function HO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const TO = {};
      for (const SO in MO) TO[SO] = `\0${SO}\0`;
      return OO(DO, TO).replace(/\0(\w+)\0/g, ((OO, DO) => MO[DO]))
    }

    function IO(OO) {
      return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
    }

    function uO(OO) {
      const DO = new Map(OO.map((OO => [kO(OO).join("."), OO])));
      if (0 === DO.size) return [];
      const MO = QO([...DO.values()]);
      return 0 === MO[0].length ? [] : MO
    }

    function kO(OO) {
      return SO.map((DO => DO(OO)))
    }
    const aO = SO.map((OO => new Set(TO.g.map(OO)).size));

    function QO(OO) {
      const DO = SO.map((DO => new Set(OO.map(DO)))),
        MO = DO.reduce(((OO, DO) => OO * DO.size), 1),
        TO = DO.every(((OO, DO) => 1 === OO.size || OO.size === aO[DO]));
      if (MO === OO.length && TO) return [SO.filter(((OO, MO) => 1 === DO[MO].size)).map((DO => DO(OO[0])))];
      let HO = null;
      for (let IO = 0; IO < SO.length; IO++) {
        if (1 === DO[IO].size) continue;
        const MO = LO(OO, SO[IO]).flatMap(QO);
        (null === HO || MO.length < HO.length) && (HO = MO)
      }
      return HO
    }

    function LO(OO, DO) {
      const MO = new Map;
      for (const SO of OO) {
        var TO;
        const OO = DO(SO);
        MO.set(OO, [...null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : [], SO])
      }
      return [...MO.values()]
    }
  },
  38410: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => QO,
      g: () => LO
    });
    var TO = MO(1564),
      SO = (MO(63), MO(1348)),
      HO = MO.n(SO),
      IO = MO(7078),
      uO = MO(383),
      kO = MO(1489),
      aO = MO(1386);

    function QO(OO) {
      let {
        value: DO,
        onChange: MO,
        showAll: SO,
        disabled: QO = !1
      } = OO;
      const {
        t: LO
      } = (0, kO.E)();
      return (0, aO.jsxs)("div", {
        className: HO()("BloxdForm GamemodeForm", {
          BasicOptions: !SO
        }),
        children: [(0, aO.jsx)("div", {
          className: "SectionTitle",
          children: LO("classic:defaultGamemode")
        }), (0, aO.jsx)(TO.b, {
          level: 2,
          className: "SectionBody",
          children: IO.M.map((OO => SO || (0, IO.H)(OO) ? (0, aO.jsx)("button", {
            type: "button",
            className: HO()("WorldGamemode", {
              Selected: DO === OO
            }),
            disabled: QO,
            onClick: () => {
              MO(OO)
            },
            style: {
              "--background-image": `url(${uO.E[OO]})`
            },
            children: uO.A[OO]
          }, OO) : null))
        })]
      })
    }

    function LO(OO) {
      let {
        mapTypes: DO,
        value: MO,
        onChange: SO,
        showAll: QO,
        disabled: LO = !1,
        children: gO
      } = OO;
      const {
        t: zO
      } = (0, kO.E)();
      return (0, aO.jsxs)("div", {
        className: HO()("BloxdForm MapTypeForm", {
          BasicOptions: !QO
        }),
        children: [(0, aO.jsx)("div", {
          className: "SectionTitle",
          children: zO("customLobby:mapType")
        }), (0, aO.jsx)(TO.b, {
          level: 2,
          className: "SectionBody",
          children: DO.map((OO => QO || (0, IO.I)(OO) ? (0, aO.jsx)("button", {
            type: "button",
            className: HO()("MapType", {
              Selected: MO === OO
            }),
            disabled: LO,
            onClick: () => {
              SO(OO)
            },
            style: {
              "--background-image": `url(${uO.p[OO]})`
            },
            children: uO.n[OO]
          }, OO) : null))
        }), gO]
      })
    }
  },
  7954: (OO, DO, MO) => {
    function TO(OO, DO) {
      return IO(OO, DO)
    }

    function SO(OO, DO) {
      return IO(HO(OO), HO(DO))
    }

    function HO(OO) {
      var DO, MO, TO, SO, HO;
      return {
        textureOverrides: null !== (DO = OO.textureOverrides) && void 0 !== DO ? DO : {},
        modelOverrides: null !== (MO = OO.modelOverrides) && void 0 !== MO ? MO : {},
        skyBoxes: null !== (TO = OO.skyBoxes) && void 0 !== TO ? TO : {},
        customCss: null !== (SO = OO.customCss) && void 0 !== SO ? SO : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (HO = OO.animations) && void 0 !== HO ? HO : {}
      }
    }

    function IO(OO, DO) {
      if (OO === DO) return !0;
      if ("object" !== typeof OO || "object" !== typeof DO || null === OO || null === DO || Array.isArray(OO) !== Array.isArray(DO)) return !1;
      const MO = OO,
        TO = DO,
        SO = Object.keys(MO);
      return SO.length === Object.keys(TO).length && SO.every((OO => Object.prototype.hasOwnProperty.call(TO, OO) && IO(MO[OO], TO[OO])))
    }
    MO.d(DO, {
      e: () => SO,
      h: () => TO
    })
  },
  7950: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      f: () => uO
    });
    var TO = MO(2988),
      SO = MO(7954);
    let HO = null;

    function IO(OO) {
      HO = {
        pack: OO.metaData.id === TO.d ? null : OO
      }
    }

    function uO(OO) {
      return !(null === HO || !(0, SO.h)(HO.pack, OO)) && (HO = null, !0)
    }
  },
  38400: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);