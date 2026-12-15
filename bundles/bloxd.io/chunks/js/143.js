export const id = 143;
export const ids = [143];
export const modules = {
  7736: (DD, JD, FD) => {
    var kD = FD(7739);

    function sD() {}

    function UD() {}
    UD.resetWarningCache = sD, DD.exports = function() {
      function DD(DD, JD, FD, sD, UD, xD) {
        if (xD !== kD) {
          var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dD.name = "Invariant Violation", dD
        }
      }

      function JD() {
        return DD
      }
      DD.isRequired = DD;
      var FD = {
        array: DD,
        bigint: DD,
        bool: DD,
        func: DD,
        number: DD,
        object: DD,
        string: DD,
        symbol: DD,
        any: DD,
        arrayOf: JD,
        element: DD,
        elementType: DD,
        instanceOf: JD,
        node: DD,
        objectOf: JD,
        oneOf: JD,
        oneOfType: JD,
        shape: JD,
        exact: JD,
        checkPropTypes: UD,
        resetWarningCache: sD
      };
      return FD.PropTypes = FD, FD
    }
  },
  7727: (DD, JD, FD) => {
    DD.exports = FD(7736)()
  },
  7739: DD => {
    DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37982: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      CreateCustomLobby: () => iD
    });
    var kD = FD(1530),
      sD = (FD(37986), FD(6837)),
      UD = FD(66),
      xD = FD(2204),
      dD = FD(1319),
      uD = FD.n(dD),
      pD = FD(5051),
      zD = FD(1393),
      jD = FD(1455),
      tD = FD(3095),
      eD = FD(1862),
      yD = FD(37991),
      hD = FD(1447),
      rD = FD(123),
      GD = FD(1942),
      BD = FD(18),
      LD = FD(1870),
      SD = FD(723),
      fD = FD(7679),
      nD = FD(128),
      qD = FD(757),
      ID = FD(409),
      cD = FD(7691),
      CD = FD(1788),
      ZD = FD(37998),
      VD = FD(38004),
      bD = FD(1558),
      TD = FD(1349);

    function iD(DD) {
      var JD, FD, dD, iD;
      let {
        gameNameWithVariation: mD,
        close: KD,
        initialDefaultGamemode: ED
      } = DD;
      const {
        t: YD
      } = (0, hD.I)(), MD = (0, GD.useNavigatePreserveSearch)(), [ND, aD] = (0, UD.useState)("Enter"), [RD, HD] = (0, UD.useState)(""), oD = UD.useRef(null), gD = null === (JD = nD.b[mD]) || void 0 === JD ? void 0 : JD.showWorldsInsteadOfCustomLobbies, vD = gD ? 1 : null === (FD = nD.b[mD]) || void 0 === FD ? void 0 : FD.customLobbyCustomSchematicLimit, [PD, lD] = (0, UD.useState)(!gD);
      ED || (ED = "classic_creative" === mD || "classic_creativeFlat" === mD ? "creative" : "classic" === mD ? "peaceful" : "survival");
      const OD = {
        baseOptions: {
          gameNameWithVariation: gD ? "classic" : mD,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === mD ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      gD && (OD.worldOptions = {
        defaultGamemode: ED,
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
      const [QD, XD] = (0, UD.useState)(OD), [wD, WD] = (0, UD.useState)(null);

      function AD(DD, JD) {
        XD({
          ...QD,
          baseOptions: {
            ...QD.baseOptions,
            [DD]: JD
          }
        })
      }

      function DJ(DD, JD) {
        XD({
          ...QD,
          listedOptions: {
            ...QD.listedOptions,
            [DD]: JD
          }
        })
      }

      function JJ(DD, JD) {
        XD({
          ...QD,
          worldOptions: {
            ...QD.worldOptions,
            [DD]: JD
          }
        })
      }

      function FJ(DD) {
        XD({
          ...QD,
          mapOptions: {
            ...QD.mapOptions,
            ...DD
          }
        })
      }(0, UD.useEffect)((() => {
        tD.d.getNewStarterName().then((DD => {
          XD((JD => "" !== JD.baseOptions.name ? JD : {
            ...JD,
            baseOptions: {
              ...JD.baseOptions,
              name: DD
            }
          }))
        })).catch((DD => {
          console.error("Error getting new starter name:", DD)
        }))
      }), []), (0, UD.useEffect)((() => {
        "customSchematic" === QD.mapOptions.mapType && null === wD && (0, zD.postJsonWithMetricsCookiesAndJsonResponse)(`${jD.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((DD => {
          WD(DD)
        }))
      }), [QD.mapOptions.mapType, wD]);
      const kJ = {
          tpRequests: {
            isEnabled: () => !QD.worldOptions.disableTpRequests,
            pI: DD => {
              JJ("disableTpRequests", !DD)
            }
          },
          spawnProtection: {
            isEnabled: () => QD.worldOptions.spawnProtection,
            pI: DD => {
              JJ("spawnProtection", DD)
            }
          },
          spawnReset: {
            isEnabled: () => QD.worldOptions.enableSpawnReset,
            pI: DD => {
              JJ("enableSpawnReset", DD)
            }
          },
          smpMarketplace: {
            isEnabled: () => QD.worldOptions.enableSmpMarketplace,
            pI: DD => {
              JJ("enableSmpMarketplace", DD)
            }
          },
          survivalGuns: {
            isEnabled: () => QD.worldOptions.enableSurvivalGuns,
            pI: DD => {
              JJ("enableSurvivalGuns", DD)
            }
          },
          fallDamage: {
            isEnabled: () => !QD.worldOptions.disableFallDamage,
            pI: DD => {
              JJ("disableFallDamage", !DD)
            }
          },
          dayNight: {
            isEnabled: () => QD.worldOptions.enableDayNight,
            pI: DD => {
              JJ("enableDayNight", DD)
            }
          }
        },
        sJ = "Enter" !== ND,
        UJ = (0, TD.jsx)(fD.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== ND,
          children: (0, TD.jsx)(xD.b, {
            domRef: oD,
            onValueChange: (DD, JD) => {
              const FD = (0, ID.jb)(DD);
              AD("name", FD), oD.current.value = FD
            },
            maxLength: ID.M,
            defaultValue: QD.baseOptions.name
          })
        });
      return (0, TD.jsxs)("div", {
        className: uD()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === ND,
          AdvancedMode: PD
        }),
        children: [(0, TD.jsx)(bD.c, {
          children: YD(gD ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === ND && (0, TD.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, TD.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, TD.jsx)(CD.e, {
              name: "check"
            }), (0, TD.jsx)(LD.c, {})]
          }), (0, TD.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, TD.jsx)(eD.q, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, BD.m)("worldCreation"), MD((0, rD.c)(mD, QD.baseOptions.name))
              },
              children: YD("homePage:joinLobbyName", {
                lobbyName: QD.baseOptions.name
              })
            })
          })]
        }), (0, TD.jsx)(VD.e, {
          locked: sJ,
          children: (0, TD.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!PD && UJ, PD && (0, TD.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, TD.jsx)("div", {
                className: "SectionTitle",
                children: YD("customLobby:generalOptions")
              }), (0, TD.jsxs)(kD.e, {
                level: 2,
                className: "SectionBody",
                children: [UJ, (0, TD.jsx)(fD.g, {
                  label: "customLobby:visibility",
                  circleInfoText: YD("customLobby:visibilityDescription"),
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)(pD.e, {
                    options: sD.r.map((DD => ({
                      value: DD,
                      label: sD.d[DD]
                    }))),
                    value: QD.baseOptions.visibility,
                    onChange: DD => {
                      AD("visibility", DD.value)
                    }
                  })
                })]
              })]
            }), gD && (0, TD.jsx)(ZD.b, {
              value: QD.worldOptions.defaultGamemode,
              onChange: DD => {
                JJ("defaultGamemode", DD)
              },
              showAll: PD,
              disabled: sJ
            }), (gD || !(0, SD.B)(vD) && vD > 0) && (0, TD.jsx)(ZD.f, {
              mapTypes: gD ? sD.G : sD.n,
              value: QD.mapOptions.mapType,
              onChange: DD => {
                const JD = {
                  mapType: DD
                };
                "customSchematic" !== DD && (JD.schematicIdList = []), FJ(JD)
              },
              showAll: PD,
              disabled: sJ,
              children: "customSchematic" === QD.mapOptions.mapType && (0, TD.jsxs)(TD.Fragment, {
                children: [(0, TD.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [gD && YD("customLobby:selectWorldSchematic"), !gD && YD("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: vD
                  })]
                }), (0, TD.jsx)("div", {
                  className: uD()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== ND
                  }),
                  children: (0, TD.jsx)(yD.b, {
                    loading: null === wD,
                    schematics: null !== wD && void 0 !== wD ? wD : [],
                    onSchematicPicked: function(DD) {
                      const JD = QD.mapOptions.schematicIdList;
                      if (JD.includes(DD.schematicId)) FJ({
                        schematicIdList: JD.filter((JD => JD !== DD.schematicId))
                      });
                      else {
                        if (vD && QD.mapOptions.schematicIdList.length >= vD) return;
                        FJ({
                          schematicIdList: [...QD.mapOptions.schematicIdList, DD.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: QD.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), PD && (0, TD.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, TD.jsx)("div", {
                className: "SectionTitle",
                children: YD("customLobby:listedOptions")
              }), (0, TD.jsxs)(kD.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, TD.jsx)(fD.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)(xD.b, {
                    onValueChange: (DD, JD) => {
                      DJ("description", DD)
                    },
                    maxLength: 100,
                    defaultValue: QD.listedOptions.description
                  })
                }), (0, TD.jsx)(fD.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)(kD.e, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, TD.jsx)("input", {
                      type: "color",
                      value: QD.listedOptions.color,
                      onChange: DD => {
                        DJ("color", DD.target.value)
                      }
                    })
                  })
                }), (0, TD.jsx)(fD.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)(xD.b, {
                    onValueChange: (DD, JD) => {
                      DJ("emojis", DD)
                    },
                    maxLength: 6,
                    defaultValue: QD.listedOptions.emojis
                  })
                })]
              })]
            }), PD && gD && (0, TD.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, TD.jsx)("div", {
                className: "SectionTitle",
                children: YD("customLobby:advancedOptions")
              }), (0, TD.jsxs)(kD.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, TD.jsx)(fD.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)(xD.b, {
                    onValueChange: (DD, JD) => {
                      JJ("worldGenSeed", DD)
                    },
                    maxLength: ID.M
                  })
                }), (0, TD.jsx)(fD.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)(fD.c, {
                    checked: QD.worldOptions.disableProtectors,
                    setChecked: DD => {
                      JJ("disableProtectors", DD)
                    }
                  })
                }), (0, TD.jsx)(fD.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)(fD.c, {
                    checked: QD.worldOptions.disableTribeCreation,
                    setChecked: DD => {
                      JJ("disableTribeCreation", DD)
                    }
                  })
                }), (0, TD.jsx)(fD.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)("input", {
                    type: "number",
                    max: qD.I,
                    value: null !== (dD = QD.worldOptions.voidDeathHeight) && void 0 !== dD ? dD : "",
                    onChange: DD => {
                      const JD = parseInt(DD.target.value);
                      JJ("voidDeathHeight", isNaN(JD) ? null : JD)
                    }
                  })
                }), (0, TD.jsx)(fD.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)(fD.c, {
                    checked: QD.worldOptions.disableLobbySpawn,
                    setChecked: DD => {
                      JJ("disableLobbySpawn", DD)
                    }
                  })
                }), (0, TD.jsx)(fD.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)("input", {
                    type: "number",
                    min: qD.T,
                    max: qD.L,
                    value: null !== (iD = QD.worldOptions.worldBorder) && void 0 !== iD ? iD : "",
                    onChange: DD => {
                      const JD = parseInt(DD.target.value);
                      JJ("worldBorder", isNaN(JD) ? null : JD)
                    }
                  })
                }), (0, TD.jsx)(fD.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)(fD.c, {
                    checked: QD.worldOptions.disableMobs,
                    setChecked: DD => {
                      JJ("disableMobs", DD)
                    }
                  })
                }), (0, TD.jsx)(fD.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== ND,
                  children: (0, TD.jsx)(fD.c, {
                    checked: !0 === QD.worldOptions.disableReplays,
                    setChecked: DD => {
                      JJ("disableReplays", DD)
                    }
                  })
                })]
              })]
            }), gD && (0, TD.jsx)(cD.e, {
              callbacks: kJ,
              disabled: "Enter" !== ND,
              advancedMode: PD
            })]
          })
        }), (0, TD.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, TD.jsx)(eD.q, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== ND,
            onClick: () => {
              !async function() {
                if ("Enter" === ND) {
                  aD("Loading"), HD("");
                  try {
                    await tD.d.createCustomLobby(QD), aD("Success")
                  } catch (DD) {
                    HD(DD.message), console.error(DD.message), aD("Enter")
                  }
                }
              }()
            },
            children: YD("general:create")
          }), gD && (0, TD.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": sJ || void 0,
            children: (0, TD.jsx)(fD.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: sJ,
              onLabelClick: () => {
                lD(!PD)
              },
              children: (0, TD.jsx)(fD.c, {
                checked: PD,
                setChecked: lD
              })
            })
          }), RD && (0, TD.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: RD
          })]
        })]
      })
    }
  },
  38004: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(6797),
      dD = FD(1349);

    function uD(DD) {
      let {
        locked: JD,
        children: FD
      } = DD;
      const kD = (0, UD.useRef)(null),
        uD = (0, xD.f)(kD, "y");
      return (0, dD.jsx)("div", {
        ref: kD,
        className: sD()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: uD.before,
          CreateCustomLobbyBodyMoreBelow: uD.after
        }),
        "data-pad-ignore": JD || void 0,
        children: FD
      })
    }
  },
  37991: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD,
      d: () => yD
    });
    var kD = FD(66),
      sD = FD(1748),
      UD = FD(1447),
      xD = FD(1875),
      dD = FD(6275),
      uD = FD(7673),
      pD = FD(1530),
      zD = FD(1558),
      jD = FD(1349);

    function tD(DD) {
      let {
        loading: JD,
        schematics: FD,
        onSchematicPicked: kD,
        selectedSchematicIdList: sD = [],
        disableAutoExport: uD
      } = DD;
      const {
        t: pD
      } = (0, UD.I)();
      return (0, jD.jsxs)("div", {
        className: "SchematicList",
        children: [JD && (0, jD.jsx)(xD.c, {}), !JD && 0 === FD.length && (0, jD.jsx)("div", {
          className: "NoSchematicsText",
          children: pD("worldBuilder:noSavedSchematic")
        }), !JD && FD.map((DD => (0, jD.jsx)(dD.h, {
          source: {
            type: "schematic",
            schematic: DD
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            kD(DD)
          },
          isSelected: sD.includes(DD.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: DD.isAutoExported && uD,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, DD.schematicId)))]
      })
    }

    function eD(DD) {
      let {
        ownedSchematics: JD,
        currentWorldSchematicId: FD,
        onClose: sD
      } = DD;
      const {
        t: xD
      } = (0, UD.I)(), [dD, eD] = (0, kD.useState)(null);
      return (0, jD.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === dD && (0, jD.jsxs)(jD.Fragment, {
          children: [(0, jD.jsx)(zD.c, {
            role: "heading",
            "aria-level": 1,
            children: xD("worldBuilder:schematicList")
          }), (0, jD.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, jD.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: xD("worldBuilder:clickSchematicForOptions")
            }), (0, jD.jsx)(pD.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, jD.jsx)(tD, {
                loading: !1,
                schematics: JD,
                onSchematicPicked: DD => {
                  eD(DD)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== dD && (0, jD.jsx)(uD.j, {
          schematic: dD,
          inSourceWorld: dD.schematicId === FD,
          onSchematicUpdate: DD => {
            eD(DD)
          },
          onClose: () => {
            eD(null), sD()
          }
        })]
      })
    }

    function yD(DD) {
      let {
        ownedSchematics: JD,
        currentWorldSchematicId: FD,
        onClose: kD
      } = DD;
      sD.NotificationProvider.showCustomPopup({
        body: DD => (0, jD.jsx)(eD, {
          ownedSchematics: JD,
          currentWorldSchematicId: FD,
          onClose: DD
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kD,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7660: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1788),
      xD = FD(1875),
      dD = FD(4987),
      uD = FD(791),
      pD = FD(4928),
      zD = FD(6306),
      jD = FD(1349);

    function tD(DD) {
      let {
        game: JD
      } = DD;
      const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kD = (0, pD.f)(JD, FD),
        tD = (0, dD.e)(kD),
        eD = void 0 !== tD.blurhash;
      return (0, jD.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
          loaderType: "Secondary"
        }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
          className: sD()("SchematicImage", zD.i, {
            SchematicImageFadeIn: tD.fadeIn && !eD
          }),
          style: (0, zD.h)(tD),
          children: (0, jD.jsx)(zD.e, {
            image: tD
          })
        }), tD.failed && (0, jD.jsx)("div", {
          className: "SchematicImageError",
          children: (0, jD.jsx)(UD.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7763: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => rD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(7723),
      dD = FD(1875),
      uD = FD(1447),
      pD = FD(5916),
      zD = FD(6033),
      jD = FD(1788),
      tD = FD(5924),
      eD = FD(7772),
      yD = FD(7781),
      hD = FD(1349);

    function rD(DD) {
      let {
        folderName: JD,
        onTexturePackUpdated: sD,
        disabled: rD = !1,
        maxFileSizeMb: GD,
        packOwner: BD
      } = DD;
      const {
        t: LD
      } = (0, uD.I)(), [SD, fD] = (0, kD.useState)(!1), [nD, qD] = (0, kD.useState)(null), [ID, cD] = (0, kD.useState)(null), CD = (0, kD.useRef)(null);
      async function ZD(DD) {
        fD(!0);
        try {
          const JD = await (0, pD.k)(DD);
          if ("customGame" === BD && (0, zD.k)(JD)) return void qD(LD(zD.d));
          if (void 0 !== GD) {
            const DD = JSON.stringify(JD).length / 1048576;
            if (DD > GD) return void qD(LD("customTexturePack:packTooBig", {
              size: DD.toFixed(1),
              max: GD
            }))
          }
          qD(null), cD(null), sD(JD), CD.current = JD,
            function(DD, JD) {
              const kD = DD.modelOverrides;
              kD && Promise.all([FD.e(300), FD.e(299)]).then((() => FD(39096))).then((FD => {
                let {
                  packDisplayName: sD,
                  refusedPackModels: UD,
                  packModelSummary: xD
                } = FD;
                const dD = sD(DD.metaData);
                JD(xD(dD, UD(dD, kD, !1)))
              })).catch((DD => {
                console.error("Checking the texture pack's models failed:", DD)
              }))
            }(JD, (DD => {
              CD.current === JD && cD(DD)
            }))
        } catch (JD) {
          if (JD instanceof tD.d) {
            const DD = "customTexturePack:invalidPack" !== JD.translationKey || (0, yD.f)() ? JD.translationKey : "customTexturePack:invalidPackZip";
            qD((0, eD.f)(LD, DD, JD.params))
          } else console.error("Couldn't read the texture pack", JD), qD(LD("customTexturePack:errorTitle"))
        } finally {
          fD(!1)
        }
      }
      const {
        getRootProps: VD,
        getInputProps: bD,
        isDragActive: TD,
        open: iD
      } = (0, xD.d)({
        onDrop: ZD,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: rD
      });
      return (0, hD.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, hD.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [LD("settingsMenu:customTextureWarning"), ".", (0, hD.jsx)("br", {}), LD("settingsMenu:viewDocumentation"), ":", " ", (0, hD.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), nD && (0, hD.jsxs)("div", {
          className: "CustomTextureError",
          children: [LD("general:error"), ": ", nD]
        }), ID && (0, hD.jsx)("div", {
          className: "CustomTextureError",
          children: ID
        }), (0, hD.jsxs)("div", {
          ...VD({
            className: UD()("CustomTextureFolderUpload", {
              ActiveDrag: TD,
              Disabled: rD
            })
          }),
          children: [(0, hD.jsx)("input", {
            ...bD({
              webkitdirectory: "true"
            })
          }), SD && (0, hD.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, hD.jsx)(dD.c, {})
          }), !SD && !TD && JD && (0, hD.jsxs)(hD.Fragment, {
            children: [(0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, hD.jsx)(jD.e, {
                name: "folder-image"
              })
            }), (0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: JD
            })]
          }), !SD && (TD || !JD) && (0, hD.jsxs)(hD.Fragment, {
            children: [(0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, hD.jsx)(jD.e, {
                name: "up-from-bracket"
              })
            }), (0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: LD((0, yD.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !SD && (0, hD.jsx)(yD.e, {
            disabled: rD,
            openFolderPicker: iD,
            onFiles: DD => {
              ZD(DD)
            }
          })]
        })]
      })
    }
  },
  7781: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      f: () => pD
    });
    var kD = FD(66),
      sD = FD(1862),
      UD = FD(1447),
      xD = FD(105),
      dD = FD(5864),
      uD = FD(1349);

    function pD() {
      return !(0, xD.isMobile)()
    }

    function zD(DD) {
      let {
        disabled: JD,
        openFolderPicker: FD,
        onFiles: xD
      } = DD;
      const {
        t: zD
      } = (0, UD.I)(), jD = (0, kD.useRef)(null);
      return (0, uD.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, uD.jsx)("input", {
          ref: jD,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(DD) {
            const JD = Array.from(DD.target.files);
            DD.target.value = "", xD(JD)
          }
        }), pD() && (0, uD.jsx)(sD.h, {
          disabled: JD,
          onClick: FD,
          children: zD("general:chooseFolder")
        }), (0, uD.jsx)(sD.h, {
          disabled: JD,
          onClick: () => {
            (0, dD.e)(jD.current)
          },
          children: zD("general:chooseZip")
        })]
      })
    }
  },
  7757: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      g: () => rD
    });
    var kD = FD(5916),
      sD = FD(3047),
      UD = FD(66),
      xD = FD(1319),
      dD = FD.n(xD),
      uD = FD(1530),
      pD = FD(1875),
      zD = FD(5913),
      jD = FD(1748),
      tD = FD(7763),
      eD = FD(7784),
      yD = FD(1349);

    function hD() {
      var DD;
      const [, JD] = (0, UD.useReducer)((DD => DD + 1), 0);

      function FD(DD) {
        zD.c.setFromJson(DD, "player");
        const FD = zD.c.saveTexturePack(),
          kD = zD.c.toJson();
        FD.then((DD => {
          DD && (0, eD.d)(kD)
        })), JD()
      }
      async function xD(DD) {
        if (zD.c.getId() !== DD.metaData.id) {
          if (zD.c.getId() === sD.p.CUSTOM && zD.c.getFromFolderName()) {
            const DD = jD.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await DD.getResult()) return
          }
          FD(DD)
        }
      }
      const dD = kD.c,
        uD = [dD, ...Object.values(sD.p).filter((DD => DD !== dD))];
      return (0, yD.jsx)(yD.Fragment, {
        children: (0, yD.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, yD.jsx)("div", {
            className: "TexturePackList",
            children: uD.map((DD => (0, yD.jsx)(rD, {
              id: DD,
              isSelected: DD === zD.c.getId(),
              setSelected: xD
            }, DD)))
          }), zD.c.getId() === sD.p.CUSTOM && (0, yD.jsx)(tD.d, {
            folderName: null !== (DD = zD.c.getFromFolderName()) && void 0 !== DD ? DD : null,
            onTexturePackUpdated: function(DD) {
              FD(DD)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function rD(DD) {
      let {
        id: JD,
        isSelected: FD,
        setSelected: xD,
        disabled: zD = !1
      } = DD;
      const [jD, tD] = (0, UD.useState)(!0), [eD, hD] = (0, UD.useState)(""), [rD, GD] = (0, UD.useState)(""), [BD, LD] = (0, UD.useState)(""), SD = (0, UD.useRef)({});
      return (0, UD.useEffect)((() => {
        (0, kD.j)(JD).then((DD => {
          var JD;
          DD && (SD.current = DD, tD(!1), hD(SD.current.metaData.name), GD(SD.current.metaData.author), LD(null !== (JD = SD.current.metaData.previewImage) && void 0 !== JD ? JD : ""))
        })).catch((DD => {
          console.warn(`Failed to fetch texture pack ${JD}`, DD)
        }))
      }), [JD]), (0, yD.jsxs)(uD.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": zD || void 0,
        className: dD()("TexturePack", {
          Selected: FD,
          Custom: JD === sD.p.CUSTOM,
          Disabled: zD
        }),
        onClick: () => {
          jD || zD || xD(SD.current)
        },
        children: [(0, yD.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: BD ? `url(${BD})` : void 0
          }
        }), jD && (0, yD.jsx)("div", {
          className: "TexturePackName",
          children: (0, yD.jsx)(pD.c, {})
        }), !jD && eD && (0, yD.jsx)("div", {
          className: "TexturePackName",
          children: eD
        }), !jD && rD && (0, yD.jsx)("div", {
          className: "TexturePackAuthor",
          children: rD
        })]
      })
    }
  },
  7772: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      d: () => xD,
      f: () => UD
    });
    var kD = FD(5579);
    const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];

    function UD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kD = {};
      for (const sD in FD) kD[sD] = `\0${sD}\0`;
      return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
    }

    function xD(DD) {
      return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
    }

    function dD(DD) {
      const JD = new Map(DD.map((DD => [uD(DD).join("."), DD])));
      if (0 === JD.size) return [];
      const FD = zD([...JD.values()]);
      return 0 === FD[0].length ? [] : FD
    }

    function uD(DD) {
      return sD.map((JD => JD(DD)))
    }
    const pD = sD.map((DD => new Set(kD.e.map(DD)).size));

    function zD(DD) {
      const JD = sD.map((JD => new Set(DD.map(JD)))),
        FD = JD.reduce(((DD, JD) => DD * JD.size), 1),
        kD = JD.every(((DD, JD) => 1 === DD.size || DD.size === pD[JD]));
      if (FD === DD.length && kD) return [sD.filter(((DD, FD) => 1 === JD[FD].size)).map((JD => JD(DD[0])))];
      let UD = null;
      for (let xD = 0; xD < sD.length; xD++) {
        if (1 === JD[xD].size) continue;
        const FD = jD(DD, sD[xD]).flatMap(zD);
        (null === UD || FD.length < UD.length) && (UD = FD)
      }
      return UD
    }

    function jD(DD, JD) {
      const FD = new Map;
      for (const sD of DD) {
        var kD;
        const DD = JD(sD);
        FD.set(DD, [...null !== (kD = FD.get(DD)) && void 0 !== kD ? kD : [], sD])
      }
      return [...FD.values()]
    }
  },
  37998: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      f: () => jD
    });
    var kD = FD(1530),
      sD = (FD(66), FD(1319)),
      UD = FD.n(sD),
      xD = FD(6837),
      dD = FD(414),
      uD = FD(1447),
      pD = FD(1349);

    function zD(DD) {
      let {
        value: JD,
        onChange: FD,
        showAll: sD,
        disabled: zD = !1
      } = DD;
      const {
        t: jD
      } = (0, uD.I)();
      return (0, pD.jsxs)("div", {
        className: UD()("BloxdForm GamemodeForm", {
          BasicOptions: !sD
        }),
        children: [(0, pD.jsx)("div", {
          className: "SectionTitle",
          children: jD("classic:defaultGamemode")
        }), (0, pD.jsx)(kD.e, {
          level: 2,
          className: "SectionBody",
          children: xD.D.map((DD => sD || (0, xD.z)(DD) ? (0, pD.jsx)("button", {
            type: "button",
            className: UD()("WorldGamemode", {
              Selected: JD === DD
            }),
            disabled: zD,
            onClick: () => {
              FD(DD)
            },
            style: {
              "--background-image": `url(${dD.s[DD]})`
            },
            children: dD.q[DD]
          }, DD) : null))
        })]
      })
    }

    function jD(DD) {
      let {
        mapTypes: JD,
        value: FD,
        onChange: sD,
        showAll: zD,
        disabled: jD = !1,
        children: tD
      } = DD;
      const {
        t: eD
      } = (0, uD.I)();
      return (0, pD.jsxs)("div", {
        className: UD()("BloxdForm MapTypeForm", {
          BasicOptions: !zD
        }),
        children: [(0, pD.jsx)("div", {
          className: "SectionTitle",
          children: eD("customLobby:mapType")
        }), (0, pD.jsx)(kD.e, {
          level: 2,
          className: "SectionBody",
          children: JD.map((DD => zD || (0, xD.A)(DD) ? (0, pD.jsx)("button", {
            type: "button",
            className: UD()("MapType", {
              Selected: FD === DD
            }),
            disabled: jD,
            onClick: () => {
              sD(DD)
            },
            style: {
              "--background-image": `url(${dD.l[DD]})`
            },
            children: dD.i[DD]
          }, DD) : null))
        }), tD]
      })
    }
  },
  7788: (DD, JD, FD) => {
    function kD(DD, JD) {
      return xD(DD, JD)
    }

    function sD(DD, JD) {
      return xD(UD(DD), UD(JD))
    }

    function UD(DD) {
      var JD, FD, kD, sD, UD;
      return {
        textureOverrides: null !== (JD = DD.textureOverrides) && void 0 !== JD ? JD : {},
        modelOverrides: null !== (FD = DD.modelOverrides) && void 0 !== FD ? FD : {},
        skyBoxes: null !== (kD = DD.skyBoxes) && void 0 !== kD ? kD : {},
        customCss: null !== (sD = DD.customCss) && void 0 !== sD ? sD : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (UD = DD.animations) && void 0 !== UD ? UD : {}
      }
    }

    function xD(DD, JD) {
      if (DD === JD) return !0;
      if ("object" !== typeof DD || "object" !== typeof JD || null === DD || null === JD || Array.isArray(DD) !== Array.isArray(JD)) return !1;
      const FD = DD,
        kD = JD,
        sD = Object.keys(FD);
      return sD.length === Object.keys(kD).length && sD.every((DD => Object.prototype.hasOwnProperty.call(kD, DD) && xD(FD[DD], kD[DD])))
    }
    FD.d(JD, {
      e: () => sD,
      g: () => kD
    })
  },
  7784: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      h: () => dD
    });
    var kD = FD(3047),
      sD = FD(7788);
    let UD = null;

    function xD(DD) {
      UD = {
        pack: DD.metaData.id === kD.c ? null : DD
      }
    }

    function dD(DD) {
      return !(null === UD || !(0, sD.g)(UD.pack, DD)) && (UD = null, !0)
    }
  },
  37986: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);