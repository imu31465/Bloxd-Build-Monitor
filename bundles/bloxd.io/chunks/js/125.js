export const id = 125;
export const ids = [125];
export const modules = {
  37762: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      CreateCustomLobby: () => VX
    });
    CX(37766);
    var fX = CX(5316),
      aX = CX(58),
      nX = CX(1860),
      AX = CX(1189),
      oX = CX.n(AX),
      iX = CX(4354),
      LX = CX(1216),
      cX = CX(1288),
      dX = CX(5280),
      hX = CX(1590),
      PX = CX(37772),
      GX = CX(1275),
      NX = CX(1466),
      eX = CX(1665),
      bX = CX(23),
      QX = CX(1593),
      TX = CX(685),
      uX = CX(5670),
      jX = CX(879),
      SX = CX(1329),
      zX = CX(1314),
      WX = CX(5679),
      ZX = CX(1482),
      JX = CX(37780),
      pX = CX(37782),
      BX = CX(1373);

    function VX(XX) {
      var RX, CX, AX, VX;
      let {
        gameNameWithVariation: MX,
        close: UX,
        initialDefaultGamemode: FX
      } = XX;
      const {
        t: xX
      } = (0, GX.E)(), yX = (0, eX.useNavigatePreserveSearch)(), [kX, mX] = (0, aX.useState)("Enter"), [vX, KX] = (0, aX.useState)(""), qX = aX.useRef(null), lX = null === (RX = jX.c[MX]) || void 0 === RX ? void 0 : RX.showWorldsInsteadOfCustomLobbies, YX = lX ? 1 : null === (CX = jX.c[MX]) || void 0 === CX ? void 0 : CX.customLobbyCustomSchematicLimit, [DX, IX] = (0, aX.useState)(!lX);
      FX || (FX = "classic_creative" === MX || "classic_creativeFlat" === MX ? "creative" : "classic" === MX ? "peaceful" : "survival");
      const wX = {
        baseOptions: {
          gameNameWithVariation: lX ? "classic" : MX,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === MX ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      lX && (wX.worldOptions = {
        defaultGamemode: FX,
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
      const [HX, sX] = (0, aX.useState)(wX), [OX, gX] = (0, aX.useState)(null);

      function EX(XX, RX) {
        sX({
          ...HX,
          baseOptions: {
            ...HX.baseOptions,
            [XX]: RX
          }
        })
      }

      function tX(XX, RX) {
        sX({
          ...HX,
          listedOptions: {
            ...HX.listedOptions,
            [XX]: RX
          }
        })
      }

      function rX(XX, RX) {
        sX({
          ...HX,
          worldOptions: {
            ...HX.worldOptions,
            [XX]: RX
          }
        })
      }

      function XR(XX) {
        sX({
          ...HX,
          mapOptions: {
            ...HX.mapOptions,
            ...XX
          }
        })
      }(0, aX.useEffect)((() => {
        dX.d.getNewStarterName().then((XX => {
          sX((RX => "" !== RX.baseOptions.name ? RX : {
            ...RX,
            baseOptions: {
              ...RX.baseOptions,
              name: XX
            }
          }))
        })).catch((XX => {
          console.error("Error getting new starter name:", XX)
        }))
      }), []), (0, aX.useEffect)((() => {
        "customSchematic" === HX.mapOptions.mapType && null === OX && (0, LX.postJsonWithMetricsCookiesAndJsonResponse)(`${cX.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((XX => {
          gX(XX)
        }))
      }), [HX.mapOptions.mapType, OX]);
      const RR = {
          tpRequests: {
            isEnabled: () => !HX.worldOptions.disableTpRequests,
            OW: XX => {
              rX("disableTpRequests", !XX)
            }
          },
          spawnProtection: {
            isEnabled: () => HX.worldOptions.spawnProtection,
            OW: XX => {
              rX("spawnProtection", XX)
            }
          },
          spawnReset: {
            isEnabled: () => HX.worldOptions.enableSpawnReset,
            OW: XX => {
              rX("enableSpawnReset", XX)
            }
          },
          smpMarketplace: {
            isEnabled: () => HX.worldOptions.enableSmpMarketplace,
            OW: XX => {
              rX("enableSmpMarketplace", XX)
            }
          },
          survivalGuns: {
            isEnabled: () => HX.worldOptions.enableSurvivalGuns,
            OW: XX => {
              rX("enableSurvivalGuns", XX)
            }
          },
          fallDamage: {
            isEnabled: () => !HX.worldOptions.disableFallDamage,
            OW: XX => {
              rX("disableFallDamage", !XX)
            }
          },
          dayNight: {
            isEnabled: () => HX.worldOptions.enableDayNight,
            OW: XX => {
              rX("enableDayNight", XX)
            }
          }
        },
        CR = "Enter" !== kX,
        fR = (0, BX.jsx)(uX.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== kX,
          children: (0, BX.jsx)(nX.c, {
            domRef: qX,
            onValueChange: (XX, RX) => {
              const CX = (0, zX.lb)(XX);
              EX("name", CX), qX.current.value = CX
            },
            maxLength: zX.G,
            defaultValue: HX.baseOptions.name
          })
        });
      return (0, BX.jsxs)("div", {
        className: oX()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === kX,
          AdvancedMode: DX
        }),
        children: ["Success" === kX && (0, BX.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, BX.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, BX.jsx)(ZX.c, {
              name: "check"
            }), (0, BX.jsx)(QX.d, {})]
          }), (0, BX.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, BX.jsx)(hX.n, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, bX.k)("worldCreation"), yX((0, NX.b)(MX, HX.baseOptions.name))
              },
              children: xX("homePage:joinLobbyName", {
                lobbyName: HX.baseOptions.name
              })
            })
          })]
        }), (0, BX.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, BX.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: xX(lX ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, BX.jsx)(pX.d, {
          locked: CR,
          children: (0, BX.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!DX && fR, DX && (0, BX.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, BX.jsx)("div", {
                className: "SectionTitle",
                children: xX("customLobby:generalOptions")
              }), (0, BX.jsxs)("div", {
                className: "SectionBody",
                children: [fR, (0, BX.jsx)(uX.g, {
                  label: "customLobby:visibility",
                  circleInfoText: xX("customLobby:visibilityDescription"),
                  disabled: "Enter" !== kX,
                  children: (0, BX.jsx)(iX.d, {
                    options: fX.o.map((XX => ({
                      value: XX,
                      label: fX.d[XX]
                    }))),
                    value: HX.baseOptions.visibility,
                    onChange: XX => {
                      EX("visibility", XX.value)
                    }
                  })
                })]
              })]
            }), lX && (0, BX.jsx)(JX.b, {
              value: HX.worldOptions.defaultGamemode,
              onChange: XX => {
                rX("defaultGamemode", XX)
              },
              showAll: DX,
              disabled: CR
            }), (lX || !(0, TX.E)(YX) && YX > 0) && (0, BX.jsx)(JX.c, {
              mapTypes: lX ? fX.D : fX.m,
              value: HX.mapOptions.mapType,
              onChange: XX => {
                const RX = {
                  mapType: XX
                };
                "customSchematic" !== XX && (RX.schematicIdList = []), XR(RX)
              },
              showAll: DX,
              disabled: CR,
              children: "customSchematic" === HX.mapOptions.mapType && (0, BX.jsxs)(BX.Fragment, {
                children: [(0, BX.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [lX && xX("customLobby:selectWorldSchematic"), !lX && xX("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: YX
                  })]
                }), (0, BX.jsx)("div", {
                  className: oX()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== kX
                  }),
                  children: (0, BX.jsx)(PX.e, {
                    loading: null === OX,
                    schematics: null !== OX && void 0 !== OX ? OX : [],
                    onSchematicPicked: function(XX) {
                      const RX = HX.mapOptions.schematicIdList;
                      if (RX.includes(XX.schematicId)) XR({
                        schematicIdList: RX.filter((RX => RX !== XX.schematicId))
                      });
                      else {
                        if (YX && HX.mapOptions.schematicIdList.length >= YX) return;
                        XR({
                          schematicIdList: [...HX.mapOptions.schematicIdList, XX.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: HX.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), DX && (0, BX.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, BX.jsx)("div", {
                className: "SectionTitle",
                children: xX("customLobby:listedOptions")
              }), (0, BX.jsxs)("div", {
                className: "SectionBody",
                children: [(0, BX.jsx)(uX.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== kX,
                  children: (0, BX.jsx)(nX.c, {
                    onValueChange: (XX, RX) => {
                      tX("description", XX)
                    },
                    maxLength: 100,
                    defaultValue: HX.listedOptions.description
                  })
                }), (0, BX.jsx)(uX.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== kX,
                  children: (0, BX.jsx)("div", {
                    className: "OtherInput",
                    children: (0, BX.jsx)("input", {
                      type: "color",
                      value: HX.listedOptions.color,
                      onChange: XX => {
                        tX("color", XX.target.value)
                      }
                    })
                  })
                }), (0, BX.jsx)(uX.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== kX,
                  children: (0, BX.jsx)(nX.c, {
                    onValueChange: (XX, RX) => {
                      tX("emojis", XX)
                    },
                    maxLength: 6,
                    defaultValue: HX.listedOptions.emojis
                  })
                })]
              })]
            }), DX && lX && (0, BX.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, BX.jsx)("div", {
                className: "SectionTitle",
                children: xX("customLobby:advancedOptions")
              }), (0, BX.jsxs)("div", {
                className: "SectionBody",
                children: [(0, BX.jsx)(uX.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== kX,
                  children: (0, BX.jsx)(nX.c, {
                    onValueChange: (XX, RX) => {
                      rX("worldGenSeed", XX)
                    },
                    maxLength: zX.G
                  })
                }), (0, BX.jsx)(uX.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== kX,
                  children: (0, BX.jsx)(uX.d, {
                    checked: HX.worldOptions.disableProtectors,
                    setChecked: XX => {
                      rX("disableProtectors", XX)
                    }
                  })
                }), (0, BX.jsx)(uX.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== kX,
                  children: (0, BX.jsx)(uX.d, {
                    checked: HX.worldOptions.disableTribeCreation,
                    setChecked: XX => {
                      rX("disableTribeCreation", XX)
                    }
                  })
                }), (0, BX.jsx)(uX.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== kX,
                  children: (0, BX.jsx)("input", {
                    type: "number",
                    max: SX.D,
                    value: null !== (AX = HX.worldOptions.voidDeathHeight) && void 0 !== AX ? AX : "",
                    onChange: XX => {
                      const RX = parseInt(XX.target.value);
                      rX("voidDeathHeight", isNaN(RX) ? null : RX)
                    }
                  })
                }), (0, BX.jsx)(uX.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== kX,
                  children: (0, BX.jsx)(uX.d, {
                    checked: HX.worldOptions.disableLobbySpawn,
                    setChecked: XX => {
                      rX("disableLobbySpawn", XX)
                    }
                  })
                }), (0, BX.jsx)(uX.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== kX,
                  children: (0, BX.jsx)("input", {
                    type: "number",
                    min: SX.I,
                    max: SX.F,
                    value: null !== (VX = HX.worldOptions.worldBorder) && void 0 !== VX ? VX : "",
                    onChange: XX => {
                      const RX = parseInt(XX.target.value);
                      rX("worldBorder", isNaN(RX) ? null : RX)
                    }
                  })
                }), (0, BX.jsx)(uX.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== kX,
                  children: (0, BX.jsx)(uX.d, {
                    checked: HX.worldOptions.disableMobs,
                    setChecked: XX => {
                      rX("disableMobs", XX)
                    }
                  })
                })]
              })]
            }), lX && (0, BX.jsx)(WX.e, {
              callbacks: RR,
              disabled: "Enter" !== kX,
              advancedMode: DX
            })]
          })
        }), (0, BX.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, BX.jsx)(hX.n, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== kX,
            onClick: () => {
              !async function() {
                if ("Enter" === kX) {
                  mX("Loading"), KX("");
                  try {
                    await dX.d.createCustomLobby(HX), mX("Success")
                  } catch (XX) {
                    KX(XX.message), console.error(XX.message), mX("Enter")
                  }
                }
              }()
            },
            children: xX("general:create")
          }), lX && (0, BX.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": CR || void 0,
            children: (0, BX.jsx)(uX.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: CR,
              onLabelClick: () => {
                IX(!DX)
              },
              children: (0, BX.jsx)(uX.d, {
                checked: DX,
                setChecked: IX
              })
            })
          }), vX && (0, BX.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: vX
          })]
        })]
      })
    }
  },
  37782: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => iX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(58),
      AX = CX(5268),
      oX = CX(1373);

    function iX(XX) {
      let {
        locked: RX,
        children: CX
      } = XX;
      const fX = (0, nX.useRef)(null),
        iX = (0, AX.c)(fX, "y");
      return (0, oX.jsx)("div", {
        ref: fX,
        className: aX()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: iX.before,
          CreateCustomLobbyBodyMoreBelow: iX.after
        }),
        "data-pad-ignore": RX || void 0,
        children: CX
      })
    }
  },
  37772: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      g: () => hX
    });
    var fX = CX(58),
      aX = CX(1503),
      nX = CX(1275),
      AX = CX(1479),
      oX = CX(4726),
      iX = CX(5665),
      LX = CX(1373);

    function cX(XX) {
      let {
        loading: RX,
        schematics: CX,
        onSchematicPicked: fX,
        selectedSchematicIdList: aX = [],
        disableAutoExport: iX
      } = XX;
      const {
        t: cX
      } = (0, nX.E)();
      return (0, LX.jsxs)("div", {
        className: "SchematicList",
        children: [RX && (0, LX.jsx)(AX.c, {}), !RX && 0 === CX.length && (0, LX.jsx)("div", {
          className: "NoSchematicsText",
          children: cX("worldBuilder:noSavedSchematic")
        }), !RX && CX.map((XX => (0, LX.jsx)(oX.f, {
          source: {
            type: "schematic",
            schematic: XX
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            fX(XX)
          },
          isSelected: aX.includes(XX.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: XX.isAutoExported && iX,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, XX.schematicId)))]
      })
    }

    function dX(XX) {
      let {
        ownedSchematics: RX,
        currentWorldSchematicId: CX,
        onClose: aX
      } = XX;
      const {
        t: AX
      } = (0, nX.E)(), [oX, dX] = (0, fX.useState)(null);
      return (0, LX.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === oX && (0, LX.jsxs)(LX.Fragment, {
          children: [(0, LX.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: AX("worldBuilder:schematicList")
          }), (0, LX.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: AX("worldBuilder:clickSchematicForOptions")
          }), (0, LX.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, LX.jsx)(cX, {
              loading: !1,
              schematics: RX,
              onSchematicPicked: XX => {
                dX(XX)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== oX && (0, LX.jsx)(iX.l, {
          schematic: oX,
          inSourceWorld: oX.schematicId === CX,
          onSchematicUpdate: XX => {
            dX(XX)
          },
          onClose: () => {
            dX(null), aX()
          }
        })]
      })
    }

    function hX(XX) {
      let {
        ownedSchematics: RX,
        currentWorldSchematicId: CX,
        onClose: fX
      } = XX;
      aX.NotificationProvider.showCustomPopup({
        body: XX => (0, LX.jsx)(dX, {
          ownedSchematics: RX,
          currentWorldSchematicId: CX,
          onClose: XX
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: fX,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37780: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => LX,
      c: () => cX
    });
    CX(58);
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(5316),
      AX = CX(381),
      oX = CX(1275),
      iX = CX(1373);

    function LX(XX) {
      let {
        value: RX,
        onChange: CX,
        showAll: fX,
        disabled: LX = !1
      } = XX;
      const {
        t: cX
      } = (0, oX.E)();
      return (0, iX.jsxs)("div", {
        className: aX()("BloxdForm GamemodeForm", {
          BasicOptions: !fX
        }),
        children: [(0, iX.jsx)("div", {
          className: "SectionTitle",
          children: cX("classic:defaultGamemode")
        }), (0, iX.jsx)("div", {
          className: "SectionBody",
          children: nX.A.map((XX => fX || (0, nX.t)(XX) ? (0, iX.jsx)("button", {
            type: "button",
            className: aX()("WorldGamemode", {
              Selected: RX === XX
            }),
            disabled: LX,
            onClick: () => {
              CX(XX)
            },
            style: {
              "--background-image": `url(${AX.v[XX]})`
            },
            children: AX.s[XX]
          }, XX) : null))
        })]
      })
    }

    function cX(XX) {
      let {
        mapTypes: RX,
        value: CX,
        onChange: fX,
        showAll: LX,
        disabled: cX = !1,
        children: dX
      } = XX;
      const {
        t: hX
      } = (0, oX.E)();
      return (0, iX.jsxs)("div", {
        className: aX()("BloxdForm MapTypeForm", {
          BasicOptions: !LX
        }),
        children: [(0, iX.jsx)("div", {
          className: "SectionTitle",
          children: hX("customLobby:mapType")
        }), (0, iX.jsx)("div", {
          className: "SectionBody",
          children: RX.map((XX => LX || (0, nX.v)(XX) ? (0, iX.jsx)("button", {
            type: "button",
            className: aX()("MapType", {
              Selected: CX === XX
            }),
            disabled: cX,
            onClick: () => {
              fX(XX)
            },
            style: {
              "--background-image": `url(${AX.n[XX]})`
            },
            children: AX.k[XX]
          }, XX) : null))
        }), dX]
      })
    }
  },
  5786: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      e: () => nX
    });
    var fX = CX(5745);
    const aX = "Air",
      nX = Object.freeze(new fX.f(aX, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  37766: () => {}
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);