export const id = 136;
export const ids = [136];
export const modules = {
  7446: (OO, yO, EO) => {
    var kO = EO(7449);

    function LO() {}

    function zO() {}
    zO.resetWarningCache = LO, OO.exports = function() {
      function OO(OO, yO, EO, LO, zO, nO) {
        if (nO !== kO) {
          var dO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dO.name = "Invariant Violation", dO
        }
      }

      function yO() {
        return OO
      }
      OO.isRequired = OO;
      var EO = {
        array: OO,
        bigint: OO,
        bool: OO,
        func: OO,
        number: OO,
        object: OO,
        string: OO,
        symbol: OO,
        any: OO,
        arrayOf: yO,
        element: OO,
        elementType: OO,
        instanceOf: yO,
        node: OO,
        objectOf: yO,
        oneOf: yO,
        oneOfType: yO,
        shape: yO,
        exact: yO,
        checkPropTypes: zO,
        resetWarningCache: LO
      };
      return EO.PropTypes = EO, EO
    }
  },
  7444: (OO, yO, EO) => {
    OO.exports = EO(7446)()
  },
  7449: OO => {
    OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37468: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      CreateCustomLobby: () => sO
    });
    var kO = EO(1431),
      LO = (EO(37472), EO(6594)),
      zO = EO(58),
      nO = EO(2086),
      dO = EO(1230),
      BO = EO.n(dO),
      HO = EO(5107),
      QO = EO(1286),
      hO = EO(1363),
      VO = EO(2854),
      tO = EO(1768),
      gO = EO(37479),
      wO = EO(1358),
      bO = EO(109),
      DO = EO(1829),
      UO = EO(21),
      RO = EO(1770),
      KO = EO(692),
      cO = EO(7401),
      FO = EO(111),
      fO = EO(709),
      GO = EO(393),
      ZO = EO(7413),
      vO = EO(1674),
      JO = EO(37483),
      pO = EO(37490),
      mO = EO(1461),
      jO = EO(1265);

    function sO(OO) {
      var yO, EO, dO, sO;
      let {
        gameNameWithVariation: oO,
        close: iO,
        initialDefaultGamemode: lO
      } = OO;
      const {
        t: TO
      } = (0, wO.B)(), uO = (0, DO.useNavigatePreserveSearch)(), [qO, xO] = (0, zO.useState)("Enter"), [NO, IO] = (0, zO.useState)(""), YO = zO.useRef(null), XO = null === (yO = FO.b[oO]) || void 0 === yO ? void 0 : yO.showWorldsInsteadOfCustomLobbies, aO = XO ? 1 : null === (EO = FO.b[oO]) || void 0 === EO ? void 0 : EO.customLobbyCustomSchematicLimit, [CO, PO] = (0, zO.useState)(!XO);
      lO || (lO = "classic_creative" === oO || "classic_creativeFlat" === oO ? "creative" : "classic" === oO ? "peaceful" : "survival");
      const rO = {
        baseOptions: {
          gameNameWithVariation: XO ? "classic" : oO,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === oO ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      XO && (rO.worldOptions = {
        defaultGamemode: lO,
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
      const [WO, AO] = (0, zO.useState)(rO), [eO, SO] = (0, zO.useState)(null);

      function MO(OO, yO) {
        AO({
          ...WO,
          baseOptions: {
            ...WO.baseOptions,
            [OO]: yO
          }
        })
      }

      function Oy(OO, yO) {
        AO({
          ...WO,
          listedOptions: {
            ...WO.listedOptions,
            [OO]: yO
          }
        })
      }

      function yy(OO, yO) {
        AO({
          ...WO,
          worldOptions: {
            ...WO.worldOptions,
            [OO]: yO
          }
        })
      }

      function Ey(OO) {
        AO({
          ...WO,
          mapOptions: {
            ...WO.mapOptions,
            ...OO
          }
        })
      }(0, zO.useEffect)((() => {
        VO.b.getNewStarterName().then((OO => {
          AO((yO => "" !== yO.baseOptions.name ? yO : {
            ...yO,
            baseOptions: {
              ...yO.baseOptions,
              name: OO
            }
          }))
        })).catch((OO => {
          console.error("Error getting new starter name:", OO)
        }))
      }), []), (0, zO.useEffect)((() => {
        "customSchematic" === WO.mapOptions.mapType && null === eO && (0, QO.postJsonWithMetricsCookiesAndJsonResponse)(`${hO.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((OO => {
          SO(OO)
        }))
      }), [WO.mapOptions.mapType, eO]);
      const ky = {
          tpRequests: {
            isEnabled: () => !WO.worldOptions.disableTpRequests,
            JF: OO => {
              yy("disableTpRequests", !OO)
            }
          },
          spawnProtection: {
            isEnabled: () => WO.worldOptions.spawnProtection,
            JF: OO => {
              yy("spawnProtection", OO)
            }
          },
          spawnReset: {
            isEnabled: () => WO.worldOptions.enableSpawnReset,
            JF: OO => {
              yy("enableSpawnReset", OO)
            }
          },
          smpMarketplace: {
            isEnabled: () => WO.worldOptions.enableSmpMarketplace,
            JF: OO => {
              yy("enableSmpMarketplace", OO)
            }
          },
          survivalGuns: {
            isEnabled: () => WO.worldOptions.enableSurvivalGuns,
            JF: OO => {
              yy("enableSurvivalGuns", OO)
            }
          },
          fallDamage: {
            isEnabled: () => !WO.worldOptions.disableFallDamage,
            JF: OO => {
              yy("disableFallDamage", !OO)
            }
          },
          dayNight: {
            isEnabled: () => WO.worldOptions.enableDayNight,
            JF: OO => {
              yy("enableDayNight", OO)
            }
          }
        },
        Ly = "Enter" !== qO,
        zy = (0, jO.jsx)(cO.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== qO,
          children: (0, jO.jsx)(nO.d, {
            domRef: YO,
            onValueChange: (OO, yO) => {
              const EO = (0, GO.ib)(OO);
              MO("name", EO), YO.current.value = EO
            },
            maxLength: GO.J,
            defaultValue: WO.baseOptions.name
          })
        });
      return (0, jO.jsxs)("div", {
        className: BO()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === qO,
          AdvancedMode: CO
        }),
        children: [(0, jO.jsx)(mO.c, {
          children: TO(XO ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === qO && (0, jO.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, jO.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, jO.jsx)(vO.c, {
              name: "check"
            }), (0, jO.jsx)(RO.c, {})]
          }), (0, jO.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, jO.jsx)(tO.j, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, UO.n)("worldCreation"), uO((0, bO.b)(oO, WO.baseOptions.name))
              },
              children: TO("homePage:joinLobbyName", {
                lobbyName: WO.baseOptions.name
              })
            })
          })]
        }), (0, jO.jsx)(pO.b, {
          locked: Ly,
          children: (0, jO.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!CO && zy, CO && (0, jO.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, jO.jsx)("div", {
                className: "SectionTitle",
                children: TO("customLobby:generalOptions")
              }), (0, jO.jsxs)(kO.b, {
                level: 2,
                className: "SectionBody",
                children: [zy, (0, jO.jsx)(cO.e, {
                  label: "customLobby:visibility",
                  circleInfoText: TO("customLobby:visibilityDescription"),
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)(HO.c, {
                    options: LO.q.map((OO => ({
                      value: OO,
                      label: LO.f[OO]
                    }))),
                    value: WO.baseOptions.visibility,
                    onChange: OO => {
                      MO("visibility", OO.value)
                    }
                  })
                })]
              })]
            }), XO && (0, jO.jsx)(JO.d, {
              value: WO.worldOptions.defaultGamemode,
              onChange: OO => {
                yy("defaultGamemode", OO)
              },
              showAll: CO,
              disabled: Ly
            }), (XO || !(0, KO.C)(aO) && aO > 0) && (0, jO.jsx)(JO.h, {
              mapTypes: XO ? LO.G : LO.o,
              value: WO.mapOptions.mapType,
              onChange: OO => {
                const yO = {
                  mapType: OO
                };
                "customSchematic" !== OO && (yO.schematicIdList = []), Ey(yO)
              },
              showAll: CO,
              disabled: Ly,
              children: "customSchematic" === WO.mapOptions.mapType && (0, jO.jsxs)(jO.Fragment, {
                children: [(0, jO.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [XO && TO("customLobby:selectWorldSchematic"), !XO && TO("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: aO
                  })]
                }), (0, jO.jsx)("div", {
                  className: BO()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== qO
                  }),
                  children: (0, jO.jsx)(gO.c, {
                    loading: null === eO,
                    schematics: null !== eO && void 0 !== eO ? eO : [],
                    onSchematicPicked: function(OO) {
                      const yO = WO.mapOptions.schematicIdList;
                      if (yO.includes(OO.schematicId)) Ey({
                        schematicIdList: yO.filter((yO => yO !== OO.schematicId))
                      });
                      else {
                        if (aO && WO.mapOptions.schematicIdList.length >= aO) return;
                        Ey({
                          schematicIdList: [...WO.mapOptions.schematicIdList, OO.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: WO.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), CO && (0, jO.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, jO.jsx)("div", {
                className: "SectionTitle",
                children: TO("customLobby:listedOptions")
              }), (0, jO.jsxs)(kO.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, jO.jsx)(cO.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)(nO.d, {
                    onValueChange: (OO, yO) => {
                      Oy("description", OO)
                    },
                    maxLength: 100,
                    defaultValue: WO.listedOptions.description
                  })
                }), (0, jO.jsx)(cO.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)(kO.b, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, jO.jsx)("input", {
                      type: "color",
                      value: WO.listedOptions.color,
                      onChange: OO => {
                        Oy("color", OO.target.value)
                      }
                    })
                  })
                }), (0, jO.jsx)(cO.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)(nO.d, {
                    onValueChange: (OO, yO) => {
                      Oy("emojis", OO)
                    },
                    maxLength: 6,
                    defaultValue: WO.listedOptions.emojis
                  })
                })]
              })]
            }), CO && XO && (0, jO.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, jO.jsx)("div", {
                className: "SectionTitle",
                children: TO("customLobby:advancedOptions")
              }), (0, jO.jsxs)(kO.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, jO.jsx)(cO.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)(nO.d, {
                    onValueChange: (OO, yO) => {
                      yy("worldGenSeed", OO)
                    },
                    maxLength: GO.J
                  })
                }), (0, jO.jsx)(cO.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)(cO.b, {
                    checked: WO.worldOptions.disableProtectors,
                    setChecked: OO => {
                      yy("disableProtectors", OO)
                    }
                  })
                }), (0, jO.jsx)(cO.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)(cO.b, {
                    checked: WO.worldOptions.disableTribeCreation,
                    setChecked: OO => {
                      yy("disableTribeCreation", OO)
                    }
                  })
                }), (0, jO.jsx)(cO.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)("input", {
                    type: "number",
                    max: fO.F,
                    value: null !== (dO = WO.worldOptions.voidDeathHeight) && void 0 !== dO ? dO : "",
                    onChange: OO => {
                      const yO = parseInt(OO.target.value);
                      yy("voidDeathHeight", isNaN(yO) ? null : yO)
                    }
                  })
                }), (0, jO.jsx)(cO.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)(cO.b, {
                    checked: WO.worldOptions.disableLobbySpawn,
                    setChecked: OO => {
                      yy("disableLobbySpawn", OO)
                    }
                  })
                }), (0, jO.jsx)(cO.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)("input", {
                    type: "number",
                    min: fO.L,
                    max: fO.G,
                    value: null !== (sO = WO.worldOptions.worldBorder) && void 0 !== sO ? sO : "",
                    onChange: OO => {
                      const yO = parseInt(OO.target.value);
                      yy("worldBorder", isNaN(yO) ? null : yO)
                    }
                  })
                }), (0, jO.jsx)(cO.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)(cO.b, {
                    checked: WO.worldOptions.disableMobs,
                    setChecked: OO => {
                      yy("disableMobs", OO)
                    }
                  })
                }), (0, jO.jsx)(cO.e, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== qO,
                  children: (0, jO.jsx)(cO.b, {
                    checked: !0 === WO.worldOptions.disableReplays,
                    setChecked: OO => {
                      yy("disableReplays", OO)
                    }
                  })
                })]
              })]
            }), XO && (0, jO.jsx)(ZO.b, {
              callbacks: ky,
              disabled: "Enter" !== qO,
              advancedMode: CO
            })]
          })
        }), (0, jO.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, jO.jsx)(tO.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== qO,
            onClick: () => {
              !async function() {
                if ("Enter" === qO) {
                  xO("Loading"), IO("");
                  try {
                    await VO.b.createCustomLobby(WO), xO("Success")
                  } catch (OO) {
                    IO(OO.message), console.error(OO.message), xO("Enter")
                  }
                }
              }()
            },
            children: TO("general:create")
          }), XO && (0, jO.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": Ly || void 0,
            children: (0, jO.jsx)(cO.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: Ly,
              onLabelClick: () => {
                PO(!CO)
              },
              children: (0, jO.jsx)(cO.b, {
                checked: CO,
                setChecked: PO
              })
            })
          }), NO && (0, jO.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: NO
          })]
        })]
      })
    }
  },
  37490: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(6556),
      dO = EO(1265);

    function BO(OO) {
      let {
        locked: yO,
        children: EO
      } = OO;
      const kO = (0, zO.useRef)(null),
        BO = (0, nO.f)(kO, "y");
      return (0, dO.jsx)("div", {
        ref: kO,
        className: LO()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: BO.before,
          CreateCustomLobbyBodyMoreBelow: BO.after
        }),
        "data-pad-ignore": yO || void 0,
        children: EO
      })
    }
  },
  37479: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      f: () => gO
    });
    var kO = EO(58),
      LO = EO(1631),
      zO = EO(1358),
      nO = EO(1772),
      dO = EO(6040),
      BO = EO(7395),
      HO = EO(1431),
      QO = EO(1461),
      hO = EO(1265);

    function VO(OO) {
      let {
        loading: yO,
        schematics: EO,
        onSchematicPicked: kO,
        selectedSchematicIdList: LO = [],
        disableAutoExport: BO
      } = OO;
      const {
        t: HO
      } = (0, zO.B)();
      return (0, hO.jsxs)("div", {
        className: "SchematicList",
        children: [yO && (0, hO.jsx)(nO.d, {}), !yO && 0 === EO.length && (0, hO.jsx)("div", {
          className: "NoSchematicsText",
          children: HO("worldBuilder:noSavedSchematic")
        }), !yO && EO.map((OO => (0, hO.jsx)(dO.d, {
          source: {
            type: "schematic",
            schematic: OO
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            kO(OO)
          },
          isSelected: LO.includes(OO.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: OO.isAutoExported && BO,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, OO.schematicId)))]
      })
    }

    function tO(OO) {
      let {
        ownedSchematics: yO,
        currentWorldSchematicId: EO,
        onClose: LO
      } = OO;
      const {
        t: nO
      } = (0, zO.B)(), [dO, tO] = (0, kO.useState)(null);
      return (0, hO.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === dO && (0, hO.jsxs)(hO.Fragment, {
          children: [(0, hO.jsx)(QO.c, {
            role: "heading",
            "aria-level": 1,
            children: nO("worldBuilder:schematicList")
          }), (0, hO.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, hO.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: nO("worldBuilder:clickSchematicForOptions")
            }), (0, hO.jsx)(HO.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, hO.jsx)(VO, {
                loading: !1,
                schematics: yO,
                onSchematicPicked: OO => {
                  tO(OO)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== dO && (0, hO.jsx)(BO.i, {
          schematic: dO,
          inSourceWorld: dO.schematicId === EO,
          onSchematicUpdate: OO => {
            tO(OO)
          },
          onClose: () => {
            tO(null), LO()
          }
        })]
      })
    }

    function gO(OO) {
      let {
        ownedSchematics: yO,
        currentWorldSchematicId: EO,
        onClose: kO
      } = OO;
      LO.NotificationProvider.showCustomPopup({
        body: OO => (0, hO.jsx)(tO, {
          ownedSchematics: yO,
          currentWorldSchematicId: EO,
          onClose: OO
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kO,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7374: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1674),
      nO = EO(1772),
      dO = EO(4856),
      BO = EO(741),
      HO = EO(4804),
      QO = EO(6079),
      hO = EO(1265);

    function VO(OO) {
      let {
        game: yO
      } = OO;
      const EO = (0, BO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kO = (0, HO.g)(yO, EO),
        VO = (0, dO.f)(kO),
        tO = void 0 !== VO.blurhash;
      return (0, hO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [VO.isLoading && !tO && (0, hO.jsx)(nO.d, {
          loaderType: "Secondary"
        }), !VO.failed && (null !== VO.src || tO) && (0, hO.jsx)("div", {
          className: LO()("SchematicImage", QO.h, {
            SchematicImageFadeIn: VO.fadeIn && !tO
          }),
          style: (0, QO.e)(VO),
          children: (0, hO.jsx)(QO.b, {
            image: VO
          })
        }), VO.failed && (0, hO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hO.jsx)(zO.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7479: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => bO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(7438),
      dO = EO(1772),
      BO = EO(1358),
      HO = EO(5698),
      QO = EO(5813),
      hO = EO(1674),
      VO = EO(5700),
      tO = EO(7483),
      gO = EO(7491),
      wO = EO(1265);

    function bO(OO) {
      let {
        folderName: yO,
        onTexturePackUpdated: LO,
        disabled: bO = !1,
        maxFileSizeMb: DO,
        packOwner: UO
      } = OO;
      const {
        t: RO
      } = (0, BO.B)(), [KO, cO] = (0, kO.useState)(!1), [FO, fO] = (0, kO.useState)(null), [GO, ZO] = (0, kO.useState)(null), vO = (0, kO.useRef)(null);
      async function JO(OO) {
        cO(!0);
        try {
          const yO = await (0, HO.m)(OO);
          if ("customGame" === UO && (0, QO.f)(yO)) return void fO(RO(QO.b));
          if (void 0 !== DO) {
            const OO = JSON.stringify(yO).length / 1048576;
            if (OO > DO) return void fO(RO("customTexturePack:packTooBig", {
              size: OO.toFixed(1),
              max: DO
            }))
          }
          fO(null), ZO(null), LO(yO), vO.current = yO,
            function(OO, yO) {
              const kO = OO.modelOverrides;
              kO && Promise.all([EO.e(287), EO.e(286)]).then((() => EO(38447))).then((EO => {
                let {
                  packDisplayName: LO,
                  refusedPackModels: zO,
                  packModelSummary: nO
                } = EO;
                const dO = LO(OO.metaData);
                yO(nO(dO, zO(dO, kO, !1)))
              })).catch((OO => {
                console.error("Checking the texture pack's models failed:", OO)
              }))
            }(yO, (OO => {
              vO.current === yO && ZO(OO)
            }))
        } catch (yO) {
          if (yO instanceof VO.d) {
            const OO = "customTexturePack:invalidPack" !== yO.translationKey || (0, gO.c)() ? yO.translationKey : "customTexturePack:invalidPackZip";
            fO((0, tO.i)(RO, OO, yO.params))
          } else console.error("Couldn't read the texture pack", yO), fO(RO("customTexturePack:errorTitle"))
        } finally {
          cO(!1)
        }
      }
      const {
        getRootProps: pO,
        getInputProps: mO,
        isDragActive: jO,
        open: sO
      } = (0, nO.b)({
        onDrop: JO,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: bO
      });
      return (0, wO.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, wO.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [RO("settingsMenu:customTextureWarning"), ".", (0, wO.jsx)("br", {}), RO("settingsMenu:viewDocumentation"), ":", " ", (0, wO.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), FO && (0, wO.jsxs)("div", {
          className: "CustomTextureError",
          children: [RO("general:error"), ": ", FO]
        }), GO && (0, wO.jsx)("div", {
          className: "CustomTextureError",
          children: GO
        }), (0, wO.jsxs)("div", {
          ...pO({
            className: zO()("CustomTextureFolderUpload", {
              ActiveDrag: jO,
              Disabled: bO
            })
          }),
          children: [(0, wO.jsx)("input", {
            ...mO({
              webkitdirectory: "true"
            })
          }), KO && (0, wO.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, wO.jsx)(dO.d, {})
          }), !KO && !jO && yO && (0, wO.jsxs)(wO.Fragment, {
            children: [(0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, wO.jsx)(hO.c, {
                name: "folder-image"
              })
            }), (0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: yO
            })]
          }), !KO && (jO || !yO) && (0, wO.jsxs)(wO.Fragment, {
            children: [(0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, wO.jsx)(hO.c, {
                name: "up-from-bracket"
              })
            }), (0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: RO((0, gO.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !KO && (0, wO.jsx)(gO.b, {
            disabled: bO,
            openFolderPicker: sO,
            onFiles: OO => {
              JO(OO)
            }
          })]
        })]
      })
    }
  },
  7491: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      c: () => HO
    });
    var kO = EO(58),
      LO = EO(1768),
      zO = EO(1358),
      nO = EO(92),
      dO = EO(5651),
      BO = EO(1265);

    function HO() {
      return !(0, nO.isMobile)()
    }

    function QO(OO) {
      let {
        disabled: yO,
        openFolderPicker: EO,
        onFiles: nO
      } = OO;
      const {
        t: QO
      } = (0, zO.B)(), hO = (0, kO.useRef)(null);
      return (0, BO.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, BO.jsx)("input", {
          ref: hO,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(OO) {
            const yO = Array.from(OO.target.files);
            OO.target.value = "", nO(yO)
          }
        }), HO() && (0, BO.jsx)(LO.d, {
          disabled: yO,
          onClick: EO,
          children: QO("general:chooseFolder")
        }), (0, BO.jsx)(LO.d, {
          disabled: yO,
          onClick: () => {
            (0, dO.f)(hO.current)
          },
          children: QO("general:chooseZip")
        })]
      })
    }
  },
  7470: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wO,
      f: () => bO
    });
    var kO = EO(5698),
      LO = EO(2799),
      zO = EO(58),
      nO = EO(1230),
      dO = EO.n(nO),
      BO = EO(1431),
      HO = EO(1772),
      QO = EO(5689),
      hO = EO(1631),
      VO = EO(7479),
      tO = EO(7499),
      gO = EO(1265);

    function wO() {
      var OO;
      const [, yO] = (0, zO.useReducer)((OO => OO + 1), 0);

      function EO(OO) {
        QO.c.setFromJson(OO, "player");
        const EO = QO.c.saveTexturePack(),
          kO = QO.c.toJson();
        EO.then((OO => {
          OO && (0, tO.d)(kO)
        })), yO()
      }
      async function nO(OO) {
        if (QO.c.getId() !== OO.metaData.id) {
          if (QO.c.getId() === LO.n.CUSTOM && QO.c.getFromFolderName()) {
            const OO = hO.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await OO.getResult()) return
          }
          EO(OO)
        }
      }
      const dO = kO.e,
        BO = [dO, ...Object.values(LO.n).filter((OO => OO !== dO))];
      return (0, gO.jsx)(gO.Fragment, {
        children: (0, gO.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, gO.jsx)("div", {
            className: "TexturePackList",
            children: BO.map((OO => (0, gO.jsx)(bO, {
              id: OO,
              isSelected: OO === QO.c.getId(),
              setSelected: nO
            }, OO)))
          }), QO.c.getId() === LO.n.CUSTOM && (0, gO.jsx)(VO.e, {
            folderName: null !== (OO = QO.c.getFromFolderName()) && void 0 !== OO ? OO : null,
            onTexturePackUpdated: function(OO) {
              EO(OO)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function bO(OO) {
      let {
        id: yO,
        isSelected: EO,
        setSelected: nO,
        disabled: QO = !1
      } = OO;
      const [hO, VO] = (0, zO.useState)(!0), [tO, wO] = (0, zO.useState)(""), [bO, DO] = (0, zO.useState)(""), [UO, RO] = (0, zO.useState)(""), KO = (0, zO.useRef)({});
      return (0, zO.useEffect)((() => {
        (0, kO.l)(yO).then((OO => {
          var yO;
          OO && (KO.current = OO, VO(!1), wO(KO.current.metaData.name), DO(KO.current.metaData.author), RO(null !== (yO = KO.current.metaData.previewImage) && void 0 !== yO ? yO : ""))
        })).catch((OO => {
          console.warn(`Failed to fetch texture pack ${yO}`, OO)
        }))
      }), [yO]), (0, gO.jsxs)(BO.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": QO || void 0,
        className: dO()("TexturePack", {
          Selected: EO,
          Custom: yO === LO.n.CUSTOM,
          Disabled: QO
        }),
        onClick: () => {
          hO || QO || nO(KO.current)
        },
        children: [(0, gO.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: UO ? `url(${UO})` : void 0
          }
        }), hO && (0, gO.jsx)("div", {
          className: "TexturePackName",
          children: (0, gO.jsx)(HO.d, {})
        }), !hO && tO && (0, gO.jsx)("div", {
          className: "TexturePackName",
          children: tO
        }), !hO && bO && (0, gO.jsx)("div", {
          className: "TexturePackAuthor",
          children: bO
        })]
      })
    }
  },
  7483: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      f: () => nO,
      i: () => zO
    });
    var kO = EO(5394);
    const LO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];

    function zO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kO = {};
      for (const LO in EO) kO[LO] = `\0${LO}\0`;
      return OO(yO, kO).replace(/\0(\w+)\0/g, ((OO, yO) => EO[yO]))
    }

    function nO(OO) {
      return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
    }

    function dO(OO) {
      const yO = new Map(OO.map((OO => [BO(OO).join("."), OO])));
      if (0 === yO.size) return [];
      const EO = QO([...yO.values()]);
      return 0 === EO[0].length ? [] : EO
    }

    function BO(OO) {
      return LO.map((yO => yO(OO)))
    }
    const HO = LO.map((OO => new Set(kO.f.map(OO)).size));

    function QO(OO) {
      const yO = LO.map((yO => new Set(OO.map(yO)))),
        EO = yO.reduce(((OO, yO) => OO * yO.size), 1),
        kO = yO.every(((OO, yO) => 1 === OO.size || OO.size === HO[yO]));
      if (EO === OO.length && kO) return [LO.filter(((OO, EO) => 1 === yO[EO].size)).map((yO => yO(OO[0])))];
      let zO = null;
      for (let nO = 0; nO < LO.length; nO++) {
        if (1 === yO[nO].size) continue;
        const EO = hO(OO, LO[nO]).flatMap(QO);
        (null === zO || EO.length < zO.length) && (zO = EO)
      }
      return zO
    }

    function hO(OO, yO) {
      const EO = new Map;
      for (const LO of OO) {
        var kO;
        const OO = yO(LO);
        EO.set(OO, [...null !== (kO = EO.get(OO)) && void 0 !== kO ? kO : [], LO])
      }
      return [...EO.values()]
    }
  },
  37483: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO,
      h: () => hO
    });
    var kO = EO(1431),
      LO = (EO(58), EO(1230)),
      zO = EO.n(LO),
      nO = EO(6594),
      dO = EO(399),
      BO = EO(1358),
      HO = EO(1265);

    function QO(OO) {
      let {
        value: yO,
        onChange: EO,
        showAll: LO,
        disabled: QO = !1
      } = OO;
      const {
        t: hO
      } = (0, BO.B)();
      return (0, HO.jsxs)("div", {
        className: zO()("BloxdForm GamemodeForm", {
          BasicOptions: !LO
        }),
        children: [(0, HO.jsx)("div", {
          className: "SectionTitle",
          children: hO("classic:defaultGamemode")
        }), (0, HO.jsx)(kO.b, {
          level: 2,
          className: "SectionBody",
          children: nO.D.map((OO => LO || (0, nO.u)(OO) ? (0, HO.jsx)("button", {
            type: "button",
            className: zO()("WorldGamemode", {
              Selected: yO === OO
            }),
            disabled: QO,
            onClick: () => {
              EO(OO)
            },
            style: {
              "--background-image": `url(${dO.t[OO]})`
            },
            children: dO.q[OO]
          }, OO) : null))
        })]
      })
    }

    function hO(OO) {
      let {
        mapTypes: yO,
        value: EO,
        onChange: LO,
        showAll: QO,
        disabled: hO = !1,
        children: VO
      } = OO;
      const {
        t: tO
      } = (0, BO.B)();
      return (0, HO.jsxs)("div", {
        className: zO()("BloxdForm MapTypeForm", {
          BasicOptions: !QO
        }),
        children: [(0, HO.jsx)("div", {
          className: "SectionTitle",
          children: tO("customLobby:mapType")
        }), (0, HO.jsx)(kO.b, {
          level: 2,
          className: "SectionBody",
          children: yO.map((OO => QO || (0, nO.w)(OO) ? (0, HO.jsx)("button", {
            type: "button",
            className: zO()("MapType", {
              Selected: EO === OO
            }),
            disabled: hO,
            onClick: () => {
              LO(OO)
            },
            style: {
              "--background-image": `url(${dO.k[OO]})`
            },
            children: dO.i[OO]
          }, OO) : null))
        }), VO]
      })
    }
  },
  7505: (OO, yO, EO) => {
    function kO(OO, yO) {
      return nO(OO, yO)
    }

    function LO(OO, yO) {
      return nO(zO(OO), zO(yO))
    }

    function zO(OO) {
      var yO, EO, kO, LO, zO;
      return {
        textureOverrides: null !== (yO = OO.textureOverrides) && void 0 !== yO ? yO : {},
        modelOverrides: null !== (EO = OO.modelOverrides) && void 0 !== EO ? EO : {},
        skyBoxes: null !== (kO = OO.skyBoxes) && void 0 !== kO ? kO : {},
        customCss: null !== (LO = OO.customCss) && void 0 !== LO ? LO : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (zO = OO.animations) && void 0 !== zO ? zO : {}
      }
    }

    function nO(OO, yO) {
      if (OO === yO) return !0;
      if ("object" !== typeof OO || "object" !== typeof yO || null === OO || null === yO || Array.isArray(OO) !== Array.isArray(yO)) return !1;
      const EO = OO,
        kO = yO,
        LO = Object.keys(EO);
      return LO.length === Object.keys(kO).length && LO.every((OO => Object.prototype.hasOwnProperty.call(kO, OO) && nO(EO[OO], kO[OO])))
    }
    EO.d(yO, {
      d: () => LO,
      f: () => kO
    })
  },
  7499: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      g: () => dO
    });
    var kO = EO(2799),
      LO = EO(7505);
    let zO = null;

    function nO(OO) {
      zO = {
        pack: OO.metaData.id === kO.b ? null : OO
      }
    }

    function dO(OO) {
      return !(null === zO || !(0, LO.f)(zO.pack, OO)) && (zO = null, !0)
    }
  },
  37472: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);