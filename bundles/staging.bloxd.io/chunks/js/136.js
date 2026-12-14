export const id = 136;
export const ids = [136];
export const modules = {
  7643: (YY, QY, bY) => {
    var lY = bY(7646);

    function HY() {}

    function vY() {}
    vY.resetWarningCache = HY, YY.exports = function() {
      function YY(YY, QY, bY, HY, vY, qY) {
        if (qY !== lY) {
          var BY = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw BY.name = "Invariant Violation", BY
        }
      }

      function QY() {
        return YY
      }
      YY.isRequired = YY;
      var bY = {
        array: YY,
        bigint: YY,
        bool: YY,
        func: YY,
        number: YY,
        object: YY,
        string: YY,
        symbol: YY,
        any: YY,
        arrayOf: QY,
        element: YY,
        elementType: YY,
        instanceOf: QY,
        node: YY,
        objectOf: QY,
        oneOf: QY,
        oneOfType: QY,
        shape: QY,
        exact: QY,
        checkPropTypes: vY,
        resetWarningCache: HY
      };
      return bY.PropTypes = bY, bY
    }
  },
  7636: (YY, QY, bY) => {
    YY.exports = bY(7643)()
  },
  7646: YY => {
    YY.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37779: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      CreateCustomLobby: () => gY
    });
    var lY = bY(1587),
      HY = (bY(37788), bY(6793)),
      vY = bY(64),
      qY = bY(2213),
      BY = bY(1391),
      VY = bY.n(BY),
      yY = bY(5223),
      pY = bY(1447),
      ZY = bY(1521),
      fY = bY(2953),
      CY = bY(1900),
      oY = bY(37793),
      FY = bY(1517),
      xY = bY(124),
      KY = bY(1968),
      eY = bY(16),
      DY = bY(1905),
      GY = bY(739),
      AY = bY(7595),
      LY = bY(131),
      mY = bY(769),
      PY = bY(425),
      rY = bY(7604),
      jY = bY(1813),
      cY = bY(37800),
      hY = bY(37802),
      wY = bY(1621),
      dY = bY(1418);

    function gY(YY) {
      var QY, bY, BY, gY;
      let {
        gameNameWithVariation: zY,
        close: iY,
        initialDefaultGamemode: uY
      } = YY;
      const {
        t: OY
      } = (0, FY.B)(), WY = (0, KY.useNavigatePreserveSearch)(), [tY, EY] = (0, vY.useState)("Enter"), [UY, NY] = (0, vY.useState)(""), IY = vY.useRef(null), sY = null === (QY = LY.d[zY]) || void 0 === QY ? void 0 : QY.showWorldsInsteadOfCustomLobbies, nY = sY ? 1 : null === (bY = LY.d[zY]) || void 0 === bY ? void 0 : bY.customLobbyCustomSchematicLimit, [MY, aY] = (0, vY.useState)(!sY);
      uY || (uY = "classic_creative" === zY || "classic_creativeFlat" === zY ? "creative" : "classic" === zY ? "peaceful" : "survival");
      const XY = {
        baseOptions: {
          gameNameWithVariation: sY ? "classic" : zY,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === zY ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      sY && (XY.worldOptions = {
        defaultGamemode: uY,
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
      const [TY, RY] = (0, vY.useState)(XY), [SY, JY] = (0, vY.useState)(null);

      function kY(YY, QY) {
        RY({
          ...TY,
          baseOptions: {
            ...TY.baseOptions,
            [YY]: QY
          }
        })
      }

      function YQ(YY, QY) {
        RY({
          ...TY,
          listedOptions: {
            ...TY.listedOptions,
            [YY]: QY
          }
        })
      }

      function QQ(YY, QY) {
        RY({
          ...TY,
          worldOptions: {
            ...TY.worldOptions,
            [YY]: QY
          }
        })
      }

      function bQ(YY) {
        RY({
          ...TY,
          mapOptions: {
            ...TY.mapOptions,
            ...YY
          }
        })
      }(0, vY.useEffect)((() => {
        fY.e.getNewStarterName().then((YY => {
          RY((QY => "" !== QY.baseOptions.name ? QY : {
            ...QY,
            baseOptions: {
              ...QY.baseOptions,
              name: YY
            }
          }))
        })).catch((YY => {
          console.error("Error getting new starter name:", YY)
        }))
      }), []), (0, vY.useEffect)((() => {
        "customSchematic" === TY.mapOptions.mapType && null === SY && (0, pY.postJsonWithMetricsCookiesAndJsonResponse)(`${ZY.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((YY => {
          JY(YY)
        }))
      }), [TY.mapOptions.mapType, SY]);
      const lQ = {
          tpRequests: {
            isEnabled: () => !TY.worldOptions.disableTpRequests,
            sG: YY => {
              QQ("disableTpRequests", !YY)
            }
          },
          spawnProtection: {
            isEnabled: () => TY.worldOptions.spawnProtection,
            sG: YY => {
              QQ("spawnProtection", YY)
            }
          },
          spawnReset: {
            isEnabled: () => TY.worldOptions.enableSpawnReset,
            sG: YY => {
              QQ("enableSpawnReset", YY)
            }
          },
          smpMarketplace: {
            isEnabled: () => TY.worldOptions.enableSmpMarketplace,
            sG: YY => {
              QQ("enableSmpMarketplace", YY)
            }
          },
          survivalGuns: {
            isEnabled: () => TY.worldOptions.enableSurvivalGuns,
            sG: YY => {
              QQ("enableSurvivalGuns", YY)
            }
          },
          fallDamage: {
            isEnabled: () => !TY.worldOptions.disableFallDamage,
            sG: YY => {
              QQ("disableFallDamage", !YY)
            }
          },
          dayNight: {
            isEnabled: () => TY.worldOptions.enableDayNight,
            sG: YY => {
              QQ("enableDayNight", YY)
            }
          }
        },
        HQ = "Enter" !== tY,
        vQ = (0, dY.jsx)(AY.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== tY,
          children: (0, dY.jsx)(qY.b, {
            domRef: IY,
            onValueChange: (YY, QY) => {
              const bY = (0, PY.jb)(YY);
              kY("name", bY), IY.current.value = bY
            },
            maxLength: PY.H,
            defaultValue: TY.baseOptions.name
          })
        });
      return (0, dY.jsxs)("div", {
        className: VY()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === tY,
          AdvancedMode: MY
        }),
        children: [(0, dY.jsx)(wY.e, {
          children: OY(sY ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === tY && (0, dY.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, dY.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, dY.jsx)(jY.e, {
              name: "check"
            }), (0, dY.jsx)(DY.c, {})]
          }), (0, dY.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, dY.jsx)(CY.n, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, eY.l)("worldCreation"), WY((0, xY.b)(zY, TY.baseOptions.name))
              },
              children: OY("homePage:joinLobbyName", {
                lobbyName: TY.baseOptions.name
              })
            })
          })]
        }), (0, dY.jsx)(hY.e, {
          locked: HQ,
          children: (0, dY.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!MY && vQ, MY && (0, dY.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, dY.jsx)("div", {
                className: "SectionTitle",
                children: OY("customLobby:generalOptions")
              }), (0, dY.jsxs)(lY.c, {
                level: 2,
                className: "SectionBody",
                children: [vQ, (0, dY.jsx)(AY.g, {
                  label: "customLobby:visibility",
                  circleInfoText: OY("customLobby:visibilityDescription"),
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)(yY.d, {
                    options: HY.r.map((YY => ({
                      value: YY,
                      label: HY.h[YY]
                    }))),
                    value: TY.baseOptions.visibility,
                    onChange: YY => {
                      kY("visibility", YY.value)
                    }
                  })
                })]
              })]
            }), sY && (0, dY.jsx)(cY.c, {
              value: TY.worldOptions.defaultGamemode,
              onChange: YY => {
                QQ("defaultGamemode", YY)
              },
              showAll: MY,
              disabled: HQ
            }), (sY || !(0, GY.E)(nY) && nY > 0) && (0, dY.jsx)(cY.e, {
              mapTypes: sY ? HY.E : HY.q,
              value: TY.mapOptions.mapType,
              onChange: YY => {
                const QY = {
                  mapType: YY
                };
                "customSchematic" !== YY && (QY.schematicIdList = []), bQ(QY)
              },
              showAll: MY,
              disabled: HQ,
              children: "customSchematic" === TY.mapOptions.mapType && (0, dY.jsxs)(dY.Fragment, {
                children: [(0, dY.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [sY && OY("customLobby:selectWorldSchematic"), !sY && OY("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: nY
                  })]
                }), (0, dY.jsx)("div", {
                  className: VY()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== tY
                  }),
                  children: (0, dY.jsx)(oY.c, {
                    loading: null === SY,
                    schematics: null !== SY && void 0 !== SY ? SY : [],
                    onSchematicPicked: function(YY) {
                      const QY = TY.mapOptions.schematicIdList;
                      if (QY.includes(YY.schematicId)) bQ({
                        schematicIdList: QY.filter((QY => QY !== YY.schematicId))
                      });
                      else {
                        if (nY && TY.mapOptions.schematicIdList.length >= nY) return;
                        bQ({
                          schematicIdList: [...TY.mapOptions.schematicIdList, YY.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: TY.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), MY && (0, dY.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, dY.jsx)("div", {
                className: "SectionTitle",
                children: OY("customLobby:listedOptions")
              }), (0, dY.jsxs)(lY.c, {
                level: 2,
                className: "SectionBody",
                children: [(0, dY.jsx)(AY.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)(qY.b, {
                    onValueChange: (YY, QY) => {
                      YQ("description", YY)
                    },
                    maxLength: 100,
                    defaultValue: TY.listedOptions.description
                  })
                }), (0, dY.jsx)(AY.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)(lY.c, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, dY.jsx)("input", {
                      type: "color",
                      value: TY.listedOptions.color,
                      onChange: YY => {
                        YQ("color", YY.target.value)
                      }
                    })
                  })
                }), (0, dY.jsx)(AY.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)(qY.b, {
                    onValueChange: (YY, QY) => {
                      YQ("emojis", YY)
                    },
                    maxLength: 6,
                    defaultValue: TY.listedOptions.emojis
                  })
                })]
              })]
            }), MY && sY && (0, dY.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, dY.jsx)("div", {
                className: "SectionTitle",
                children: OY("customLobby:advancedOptions")
              }), (0, dY.jsxs)(lY.c, {
                level: 2,
                className: "SectionBody",
                children: [(0, dY.jsx)(AY.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)(qY.b, {
                    onValueChange: (YY, QY) => {
                      QQ("worldGenSeed", YY)
                    },
                    maxLength: PY.H
                  })
                }), (0, dY.jsx)(AY.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)(AY.e, {
                    checked: TY.worldOptions.disableProtectors,
                    setChecked: YY => {
                      QQ("disableProtectors", YY)
                    }
                  })
                }), (0, dY.jsx)(AY.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)(AY.e, {
                    checked: TY.worldOptions.disableTribeCreation,
                    setChecked: YY => {
                      QQ("disableTribeCreation", YY)
                    }
                  })
                }), (0, dY.jsx)(AY.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)("input", {
                    type: "number",
                    max: mY.A,
                    value: null !== (BY = TY.worldOptions.voidDeathHeight) && void 0 !== BY ? BY : "",
                    onChange: YY => {
                      const QY = parseInt(YY.target.value);
                      QQ("voidDeathHeight", isNaN(QY) ? null : QY)
                    }
                  })
                }), (0, dY.jsx)(AY.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)(AY.e, {
                    checked: TY.worldOptions.disableLobbySpawn,
                    setChecked: YY => {
                      QQ("disableLobbySpawn", YY)
                    }
                  })
                }), (0, dY.jsx)(AY.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)("input", {
                    type: "number",
                    min: mY.H,
                    max: mY.B,
                    value: null !== (gY = TY.worldOptions.worldBorder) && void 0 !== gY ? gY : "",
                    onChange: YY => {
                      const QY = parseInt(YY.target.value);
                      QQ("worldBorder", isNaN(QY) ? null : QY)
                    }
                  })
                }), (0, dY.jsx)(AY.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)(AY.e, {
                    checked: TY.worldOptions.disableMobs,
                    setChecked: YY => {
                      QQ("disableMobs", YY)
                    }
                  })
                }), (0, dY.jsx)(AY.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== tY,
                  children: (0, dY.jsx)(AY.e, {
                    checked: !0 === TY.worldOptions.disableReplays,
                    setChecked: YY => {
                      QQ("disableReplays", YY)
                    }
                  })
                })]
              })]
            }), sY && (0, dY.jsx)(rY.c, {
              callbacks: lQ,
              disabled: "Enter" !== tY,
              advancedMode: MY
            })]
          })
        }), (0, dY.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, dY.jsx)(CY.n, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== tY,
            onClick: () => {
              !async function() {
                if ("Enter" === tY) {
                  EY("Loading"), NY("");
                  try {
                    await fY.e.createCustomLobby(TY), EY("Success")
                  } catch (YY) {
                    NY(YY.message), console.error(YY.message), EY("Enter")
                  }
                }
              }()
            },
            children: OY("general:create")
          }), sY && (0, dY.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": HQ || void 0,
            children: (0, dY.jsx)(AY.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: HQ,
              onLabelClick: () => {
                aY(!MY)
              },
              children: (0, dY.jsx)(AY.e, {
                checked: MY,
                setChecked: aY
              })
            })
          }), UY && (0, dY.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: UY
          })]
        })]
      })
    }
  },
  37802: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(6744),
      BY = bY(1418);

    function VY(YY) {
      let {
        locked: QY,
        children: bY
      } = YY;
      const lY = (0, vY.useRef)(null),
        VY = (0, qY.f)(lY, "y");
      return (0, BY.jsx)("div", {
        ref: lY,
        className: HY()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: VY.before,
          CreateCustomLobbyBodyMoreBelow: VY.after
        }),
        "data-pad-ignore": QY || void 0,
        children: bY
      })
    }
  },
  37793: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY,
      e: () => oY
    });
    var lY = bY(64),
      HY = bY(1776),
      vY = bY(1517),
      qY = bY(1914),
      BY = bY(6173),
      VY = bY(7588),
      yY = bY(1587),
      pY = bY(1621),
      ZY = bY(1418);

    function fY(YY) {
      let {
        loading: QY,
        schematics: bY,
        onSchematicPicked: lY,
        selectedSchematicIdList: HY = [],
        disableAutoExport: VY
      } = YY;
      const {
        t: yY
      } = (0, vY.B)();
      return (0, ZY.jsxs)("div", {
        className: "SchematicList",
        children: [QY && (0, ZY.jsx)(qY.d, {}), !QY && 0 === bY.length && (0, ZY.jsx)("div", {
          className: "NoSchematicsText",
          children: yY("worldBuilder:noSavedSchematic")
        }), !QY && bY.map((YY => (0, ZY.jsx)(BY.f, {
          source: {
            type: "schematic",
            schematic: YY
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            lY(YY)
          },
          isSelected: HY.includes(YY.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: YY.isAutoExported && VY,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, YY.schematicId)))]
      })
    }

    function CY(YY) {
      let {
        ownedSchematics: QY,
        currentWorldSchematicId: bY,
        onClose: HY
      } = YY;
      const {
        t: qY
      } = (0, vY.B)(), [BY, CY] = (0, lY.useState)(null);
      return (0, ZY.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === BY && (0, ZY.jsxs)(ZY.Fragment, {
          children: [(0, ZY.jsx)(pY.e, {
            role: "heading",
            "aria-level": 1,
            children: qY("worldBuilder:schematicList")
          }), (0, ZY.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, ZY.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: qY("worldBuilder:clickSchematicForOptions")
            }), (0, ZY.jsx)(yY.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, ZY.jsx)(fY, {
                loading: !1,
                schematics: QY,
                onSchematicPicked: YY => {
                  CY(YY)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== BY && (0, ZY.jsx)(VY.j, {
          schematic: BY,
          inSourceWorld: BY.schematicId === bY,
          onSchematicUpdate: YY => {
            CY(YY)
          },
          onClose: () => {
            CY(null), HY()
          }
        })]
      })
    }

    function oY(YY) {
      let {
        ownedSchematics: QY,
        currentWorldSchematicId: bY,
        onClose: lY
      } = YY;
      HY.NotificationProvider.showCustomPopup({
        body: YY => (0, ZY.jsx)(CY, {
          ownedSchematics: QY,
          currentWorldSchematicId: bY,
          onClose: YY
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: lY,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7568: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1813),
      qY = bY(1914),
      BY = bY(4969),
      VY = bY(802),
      yY = bY(4918),
      pY = bY(6216),
      ZY = bY(1418);

    function fY(YY) {
      let {
        game: QY
      } = YY;
      const bY = (0, VY.is99NightsCrazyGamesBundle)() ? "large" : "small",
        lY = (0, yY.f)(QY, bY),
        fY = (0, BY.e)(lY),
        CY = void 0 !== fY.blurhash;
      return (0, ZY.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [fY.isLoading && !CY && (0, ZY.jsx)(qY.d, {
          loaderType: "Secondary"
        }), !fY.failed && (null !== fY.src || CY) && (0, ZY.jsx)("div", {
          className: HY()("SchematicImage", pY.j, {
            SchematicImageFadeIn: fY.fadeIn && !CY
          }),
          style: (0, pY.h)(fY),
          children: (0, ZY.jsx)(pY.d, {
            image: fY
          })
        }), fY.failed && (0, ZY.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ZY.jsx)(vY.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7664: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => xY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(7630),
      BY = bY(1914),
      VY = bY(1517),
      yY = bY(5805),
      pY = bY(5929),
      ZY = bY(1813),
      fY = bY(5811),
      CY = bY(7667),
      oY = bY(7670),
      FY = bY(1418);

    function xY(YY) {
      let {
        folderName: QY,
        onTexturePackUpdated: HY,
        disabled: xY = !1,
        maxFileSizeMb: KY,
        packOwner: eY
      } = YY;
      const {
        t: DY
      } = (0, VY.B)(), [GY, AY] = (0, lY.useState)(!1), [LY, mY] = (0, lY.useState)(null), [PY, rY] = (0, lY.useState)(null), jY = (0, lY.useRef)(null);
      async function cY(YY) {
        AY(!0);
        try {
          const QY = await (0, yY.o)(YY);
          if ("customGame" === eY && (0, pY.p)(QY)) return void mY(DY(pY.e));
          if (void 0 !== KY) {
            const YY = JSON.stringify(QY).length / 1048576;
            if (YY > KY) return void mY(DY("customTexturePack:packTooBig", {
              size: YY.toFixed(1),
              max: KY
            }))
          }
          mY(null), rY(null), HY(QY), jY.current = QY,
            function(YY, QY) {
              const lY = YY.modelOverrides;
              lY && Promise.all([bY.e(287), bY.e(286)]).then((() => bY(38758))).then((bY => {
                let {
                  packDisplayName: HY,
                  refusedPackModels: vY,
                  packModelSummary: qY
                } = bY;
                const BY = HY(YY.metaData);
                QY(qY(BY, vY(BY, lY, !1)))
              })).catch((YY => {
                console.error("Checking the texture pack's models failed:", YY)
              }))
            }(QY, (YY => {
              jY.current === QY && rY(YY)
            }))
        } catch (QY) {
          if (QY instanceof fY.e) {
            const YY = "customTexturePack:invalidPack" !== QY.translationKey || (0, oY.f)() ? QY.translationKey : "customTexturePack:invalidPackZip";
            mY((0, CY.h)(DY, YY, QY.params))
          } else console.error("Couldn't read the texture pack", QY), mY(DY("customTexturePack:errorTitle"))
        } finally {
          AY(!1)
        }
      }
      const {
        getRootProps: hY,
        getInputProps: wY,
        isDragActive: dY,
        open: gY
      } = (0, qY.e)({
        onDrop: cY,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: xY
      });
      return (0, FY.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, FY.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [DY("settingsMenu:customTextureWarning"), ".", (0, FY.jsx)("br", {}), DY("settingsMenu:viewDocumentation"), ":", " ", (0, FY.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), LY && (0, FY.jsxs)("div", {
          className: "CustomTextureError",
          children: [DY("general:error"), ": ", LY]
        }), PY && (0, FY.jsx)("div", {
          className: "CustomTextureError",
          children: PY
        }), (0, FY.jsxs)("div", {
          ...hY({
            className: vY()("CustomTextureFolderUpload", {
              ActiveDrag: dY,
              Disabled: xY
            })
          }),
          children: [(0, FY.jsx)("input", {
            ...wY({
              webkitdirectory: "true"
            })
          }), GY && (0, FY.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, FY.jsx)(BY.d, {})
          }), !GY && !dY && QY && (0, FY.jsxs)(FY.Fragment, {
            children: [(0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, FY.jsx)(ZY.e, {
                name: "folder-image"
              })
            }), (0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: QY
            })]
          }), !GY && (dY || !QY) && (0, FY.jsxs)(FY.Fragment, {
            children: [(0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, FY.jsx)(ZY.e, {
                name: "up-from-bracket"
              })
            }), (0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: DY((0, oY.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !GY && (0, FY.jsx)(oY.d, {
            disabled: xY,
            openFolderPicker: gY,
            onFiles: YY => {
              cY(YY)
            }
          })]
        })]
      })
    }
  },
  7670: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => yY
    });
    var lY = bY(64),
      HY = bY(1900),
      vY = bY(1517),
      qY = bY(105),
      BY = bY(5767),
      VY = bY(1418);

    function yY() {
      return !(0, qY.isMobile)()
    }

    function pY(YY) {
      let {
        disabled: QY,
        openFolderPicker: bY,
        onFiles: qY
      } = YY;
      const {
        t: pY
      } = (0, vY.B)(), ZY = (0, lY.useRef)(null);
      return (0, VY.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, VY.jsx)("input", {
          ref: ZY,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(YY) {
            const QY = Array.from(YY.target.files);
            YY.target.value = "", qY(QY)
          }
        }), yY() && (0, VY.jsx)(HY.e, {
          disabled: QY,
          onClick: bY,
          children: pY("general:chooseFolder")
        }), (0, VY.jsx)(HY.e, {
          disabled: QY,
          onClick: () => {
            (0, BY.e)(ZY.current)
          },
          children: pY("general:chooseZip")
        })]
      })
    }
  },
  7660: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => FY,
      e: () => xY
    });
    var lY = bY(5805),
      HY = bY(2900),
      vY = bY(64),
      qY = bY(1391),
      BY = bY.n(qY),
      VY = bY(1587),
      yY = bY(1914),
      pY = bY(5796),
      ZY = bY(1776),
      fY = bY(7664),
      CY = bY(7674),
      oY = bY(1418);

    function FY() {
      var YY;
      const [, QY] = (0, vY.useReducer)((YY => YY + 1), 0);

      function bY(YY) {
        pY.e.setFromJson(YY, "player");
        const bY = pY.e.saveTexturePack(),
          lY = pY.e.toJson();
        bY.then((YY => {
          YY && (0, CY.e)(lY)
        })), QY()
      }
      async function qY(YY) {
        if (pY.e.getId() !== YY.metaData.id) {
          if (pY.e.getId() === HY.n.CUSTOM && pY.e.getFromFolderName()) {
            const YY = ZY.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await YY.getResult()) return
          }
          bY(YY)
        }
      }
      const BY = lY.c,
        VY = [BY, ...Object.values(HY.n).filter((YY => YY !== BY))];
      return (0, oY.jsx)(oY.Fragment, {
        children: (0, oY.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, oY.jsx)("div", {
            className: "TexturePackList",
            children: VY.map((YY => (0, oY.jsx)(xY, {
              id: YY,
              isSelected: YY === pY.e.getId(),
              setSelected: qY
            }, YY)))
          }), pY.e.getId() === HY.n.CUSTOM && (0, oY.jsx)(fY.b, {
            folderName: null !== (YY = pY.e.getFromFolderName()) && void 0 !== YY ? YY : null,
            onTexturePackUpdated: function(YY) {
              bY(YY)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function xY(YY) {
      let {
        id: QY,
        isSelected: bY,
        setSelected: qY,
        disabled: pY = !1
      } = YY;
      const [ZY, fY] = (0, vY.useState)(!0), [CY, FY] = (0, vY.useState)(""), [xY, KY] = (0, vY.useState)(""), [eY, DY] = (0, vY.useState)(""), GY = (0, vY.useRef)({});
      return (0, vY.useEffect)((() => {
        (0, lY.k)(QY).then((YY => {
          var QY;
          YY && (GY.current = YY, fY(!1), FY(GY.current.metaData.name), KY(GY.current.metaData.author), DY(null !== (QY = GY.current.metaData.previewImage) && void 0 !== QY ? QY : ""))
        })).catch((YY => {
          console.warn(`Failed to fetch texture pack ${QY}`, YY)
        }))
      }), [QY]), (0, oY.jsxs)(VY.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": pY || void 0,
        className: BY()("TexturePack", {
          Selected: bY,
          Custom: QY === HY.n.CUSTOM,
          Disabled: pY
        }),
        onClick: () => {
          ZY || pY || qY(GY.current)
        },
        children: [(0, oY.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: eY ? `url(${eY})` : void 0
          }
        }), ZY && (0, oY.jsx)("div", {
          className: "TexturePackName",
          children: (0, oY.jsx)(yY.d, {})
        }), !ZY && CY && (0, oY.jsx)("div", {
          className: "TexturePackName",
          children: CY
        }), !ZY && xY && (0, oY.jsx)("div", {
          className: "TexturePackAuthor",
          children: xY
        })]
      })
    }
  },
  7667: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => BY,
      e: () => qY,
      h: () => vY
    });
    var lY = bY(5517);
    const HY = [YY => YY.strict ? "strict" : "nonStrict", YY => YY.program];

    function vY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const lY = {};
      for (const HY in bY) lY[HY] = `\0${HY}\0`;
      return YY(QY, lY).replace(/\0(\w+)\0/g, ((YY, QY) => bY[QY]))
    }

    function qY(YY) {
      return null === YY.file ? null : YY.line > 0 ? `${YY.file}:${YY.line}` : YY.file
    }

    function BY(YY) {
      const QY = new Map(YY.map((YY => [VY(YY).join("."), YY])));
      if (0 === QY.size) return [];
      const bY = pY([...QY.values()]);
      return 0 === bY[0].length ? [] : bY
    }

    function VY(YY) {
      return HY.map((QY => QY(YY)))
    }
    const yY = HY.map((YY => new Set(lY.g.map(YY)).size));

    function pY(YY) {
      const QY = HY.map((QY => new Set(YY.map(QY)))),
        bY = QY.reduce(((YY, QY) => YY * QY.size), 1),
        lY = QY.every(((YY, QY) => 1 === YY.size || YY.size === yY[QY]));
      if (bY === YY.length && lY) return [HY.filter(((YY, bY) => 1 === QY[bY].size)).map((QY => QY(YY[0])))];
      let vY = null;
      for (let qY = 0; qY < HY.length; qY++) {
        if (1 === QY[qY].size) continue;
        const bY = ZY(YY, HY[qY]).flatMap(pY);
        (null === vY || bY.length < vY.length) && (vY = bY)
      }
      return vY
    }

    function ZY(YY, QY) {
      const bY = new Map;
      for (const HY of YY) {
        var lY;
        const YY = QY(HY);
        bY.set(YY, [...null !== (lY = bY.get(YY)) && void 0 !== lY ? lY : [], HY])
      }
      return [...bY.values()]
    }
  },
  37800: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY,
      e: () => ZY
    });
    var lY = bY(1587),
      HY = (bY(64), bY(1391)),
      vY = bY.n(HY),
      qY = bY(6793),
      BY = bY(438),
      VY = bY(1517),
      yY = bY(1418);

    function pY(YY) {
      let {
        value: QY,
        onChange: bY,
        showAll: HY,
        disabled: pY = !1
      } = YY;
      const {
        t: ZY
      } = (0, VY.B)();
      return (0, yY.jsxs)("div", {
        className: vY()("BloxdForm GamemodeForm", {
          BasicOptions: !HY
        }),
        children: [(0, yY.jsx)("div", {
          className: "SectionTitle",
          children: ZY("classic:defaultGamemode")
        }), (0, yY.jsx)(lY.c, {
          level: 2,
          className: "SectionBody",
          children: qY.D.map((YY => HY || (0, qY.x)(YY) ? (0, yY.jsx)("button", {
            type: "button",
            className: vY()("WorldGamemode", {
              Selected: QY === YY
            }),
            disabled: pY,
            onClick: () => {
              bY(YY)
            },
            style: {
              "--background-image": `url(${BY.s[YY]})`
            },
            children: BY.r[YY]
          }, YY) : null))
        })]
      })
    }

    function ZY(YY) {
      let {
        mapTypes: QY,
        value: bY,
        onChange: HY,
        showAll: pY,
        disabled: ZY = !1,
        children: fY
      } = YY;
      const {
        t: CY
      } = (0, VY.B)();
      return (0, yY.jsxs)("div", {
        className: vY()("BloxdForm MapTypeForm", {
          BasicOptions: !pY
        }),
        children: [(0, yY.jsx)("div", {
          className: "SectionTitle",
          children: CY("customLobby:mapType")
        }), (0, yY.jsx)(lY.c, {
          level: 2,
          className: "SectionBody",
          children: QY.map((YY => pY || (0, qY.z)(YY) ? (0, yY.jsx)("button", {
            type: "button",
            className: vY()("MapType", {
              Selected: bY === YY
            }),
            disabled: ZY,
            onClick: () => {
              HY(YY)
            },
            style: {
              "--background-image": `url(${BY.m[YY]})`
            },
            children: BY.l[YY]
          }, YY) : null))
        }), fY]
      })
    }
  },
  7679: (YY, QY, bY) => {
    function lY(YY, QY) {
      return qY(YY, QY)
    }

    function HY(YY, QY) {
      return qY(vY(YY), vY(QY))
    }

    function vY(YY) {
      var QY, bY, lY, HY, vY;
      return {
        textureOverrides: null !== (QY = YY.textureOverrides) && void 0 !== QY ? QY : {},
        modelOverrides: null !== (bY = YY.modelOverrides) && void 0 !== bY ? bY : {},
        skyBoxes: null !== (lY = YY.skyBoxes) && void 0 !== lY ? lY : {},
        customCss: null !== (HY = YY.customCss) && void 0 !== HY ? HY : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (vY = YY.animations) && void 0 !== vY ? vY : {}
      }
    }

    function qY(YY, QY) {
      if (YY === QY) return !0;
      if ("object" !== typeof YY || "object" !== typeof QY || null === YY || null === QY || Array.isArray(YY) !== Array.isArray(QY)) return !1;
      const bY = YY,
        lY = QY,
        HY = Object.keys(bY);
      return HY.length === Object.keys(lY).length && HY.every((YY => Object.prototype.hasOwnProperty.call(lY, YY) && qY(bY[YY], lY[YY])))
    }
    bY.d(QY, {
      d: () => HY,
      h: () => lY
    })
  },
  7674: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      f: () => BY
    });
    var lY = bY(2900),
      HY = bY(7679);
    let vY = null;

    function qY(YY) {
      vY = {
        pack: YY.metaData.id === lY.c ? null : YY
      }
    }

    function BY(YY) {
      return !(null === vY || !(0, HY.h)(vY.pack, YY)) && (vY = null, !0)
    }
  },
  37788: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);