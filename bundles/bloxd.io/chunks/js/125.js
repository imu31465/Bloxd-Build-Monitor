export const id = 125;
export const ids = [125];
export const modules = {
  37807: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      CreateCustomLobby: () => zJ
    });
    cJ(37815);
    var eJ = cJ(5438),
      sJ = cJ(45),
      nJ = cJ(1803),
      WJ = cJ(1116),
      PJ = cJ.n(WJ),
      xJ = cJ(4426),
      FJ = cJ(1140),
      iJ = cJ(1215),
      hJ = cJ(5399),
      SJ = cJ(1536),
      RJ = cJ(37820),
      CJ = cJ(1201),
      tJ = cJ(1389),
      gJ = cJ(1610),
      pJ = cJ(16),
      qJ = cJ(1545),
      jJ = cJ(640),
      IJ = cJ(5810),
      wJ = cJ(829),
      LJ = cJ(1266),
      AJ = cJ(1247),
      bJ = cJ(5823),
      EJ = cJ(1409),
      HJ = cJ(37829),
      aJ = cJ(37832),
      vJ = cJ(1317);

    function zJ(JJ) {
      var ZJ, cJ, WJ, zJ;
      let {
        gameNameWithVariation: QJ,
        close: VJ,
        initialDefaultGamemode: GJ
      } = JJ;
      const {
        t: kJ
      } = (0, CJ.y)(), dJ = (0, gJ.useNavigatePreserveSearch)(), [MJ, YJ] = (0, sJ.useState)("Enter"), [uJ, OJ] = (0, sJ.useState)(""), KJ = sJ.useRef(null), lJ = null === (ZJ = wJ.d[QJ]) || void 0 === ZJ ? void 0 : ZJ.showWorldsInsteadOfCustomLobbies, NJ = lJ ? 1 : null === (cJ = wJ.d[QJ]) || void 0 === cJ ? void 0 : cJ.customLobbyCustomSchematicLimit, [yJ, DJ] = (0, sJ.useState)(!lJ);
      GJ || (GJ = "classic_creative" === QJ || "classic_creativeFlat" === QJ ? "creative" : "classic" === QJ ? "peaceful" : "survival");
      const BJ = {
        baseOptions: {
          gameNameWithVariation: lJ ? "classic" : QJ,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === QJ ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      lJ && (BJ.worldOptions = {
        defaultGamemode: GJ,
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
      const [rJ, mJ] = (0, sJ.useState)(BJ), [fJ, XJ] = (0, sJ.useState)(null);

      function UJ(JJ, ZJ) {
        mJ({
          ...rJ,
          baseOptions: {
            ...rJ.baseOptions,
            [JJ]: ZJ
          }
        })
      }

      function TJ(JJ, ZJ) {
        mJ({
          ...rJ,
          listedOptions: {
            ...rJ.listedOptions,
            [JJ]: ZJ
          }
        })
      }

      function oJ(JJ, ZJ) {
        mJ({
          ...rJ,
          worldOptions: {
            ...rJ.worldOptions,
            [JJ]: ZJ
          }
        })
      }

      function JZ(JJ) {
        mJ({
          ...rJ,
          mapOptions: {
            ...rJ.mapOptions,
            ...JJ
          }
        })
      }(0, sJ.useEffect)((() => {
        hJ.c.getNewStarterName().then((JJ => {
          mJ((ZJ => "" !== ZJ.baseOptions.name ? ZJ : {
            ...ZJ,
            baseOptions: {
              ...ZJ.baseOptions,
              name: JJ
            }
          }))
        })).catch((JJ => {
          console.error("Error getting new starter name:", JJ)
        }))
      }), []), (0, sJ.useEffect)((() => {
        "customSchematic" === rJ.mapOptions.mapType && null === fJ && (0, FJ.postJsonWithMetricsCookiesAndJsonResponse)(`${iJ.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((JJ => {
          XJ(JJ)
        }))
      }), [rJ.mapOptions.mapType, fJ]);
      const ZZ = {
          tpRequests: {
            isEnabled: () => !rJ.worldOptions.disableTpRequests,
            Xw: JJ => {
              oJ("disableTpRequests", !JJ)
            }
          },
          spawnProtection: {
            isEnabled: () => rJ.worldOptions.spawnProtection,
            Xw: JJ => {
              oJ("spawnProtection", JJ)
            }
          },
          spawnReset: {
            isEnabled: () => rJ.worldOptions.enableSpawnReset,
            Xw: JJ => {
              oJ("enableSpawnReset", JJ)
            }
          },
          smpMarketplace: {
            isEnabled: () => rJ.worldOptions.enableSmpMarketplace,
            Xw: JJ => {
              oJ("enableSmpMarketplace", JJ)
            }
          },
          survivalGuns: {
            isEnabled: () => rJ.worldOptions.enableSurvivalGuns,
            Xw: JJ => {
              oJ("enableSurvivalGuns", JJ)
            }
          },
          fallDamage: {
            isEnabled: () => !rJ.worldOptions.disableFallDamage,
            Xw: JJ => {
              oJ("disableFallDamage", !JJ)
            }
          },
          dayNight: {
            isEnabled: () => rJ.worldOptions.enableDayNight,
            Xw: JJ => {
              oJ("enableDayNight", JJ)
            }
          }
        },
        cZ = "Enter" !== MJ,
        eZ = (0, vJ.jsx)(IJ.c, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== MJ,
          children: (0, vJ.jsx)(nJ.d, {
            domRef: KJ,
            onValueChange: (JJ, ZJ) => {
              const cJ = (0, AJ.mb)(JJ);
              UJ("name", cJ), KJ.current.value = cJ
            },
            maxLength: AJ.K,
            defaultValue: rJ.baseOptions.name
          })
        });
      return (0, vJ.jsxs)("div", {
        className: PJ()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === MJ,
          AdvancedMode: yJ
        }),
        children: ["Success" === MJ && (0, vJ.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, vJ.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, vJ.jsx)(EJ.e, {
              name: "check"
            }), (0, vJ.jsx)(qJ.e, {})]
          }), (0, vJ.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, vJ.jsx)(SJ.o, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, pJ.m)("worldCreation"), dJ((0, tJ.c)(QJ, rJ.baseOptions.name))
              },
              children: kJ("homePage:joinLobbyName", {
                lobbyName: rJ.baseOptions.name
              })
            })
          })]
        }), (0, vJ.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, vJ.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: kJ(lJ ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, vJ.jsx)(aJ.b, {
          locked: cZ,
          children: (0, vJ.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!yJ && eZ, yJ && (0, vJ.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, vJ.jsx)("div", {
                className: "SectionTitle",
                children: kJ("customLobby:generalOptions")
              }), (0, vJ.jsxs)("div", {
                className: "SectionBody",
                children: [eZ, (0, vJ.jsx)(IJ.c, {
                  label: "customLobby:visibility",
                  circleInfoText: kJ("customLobby:visibilityDescription"),
                  disabled: "Enter" !== MJ,
                  children: (0, vJ.jsx)(xJ.d, {
                    options: eJ.s.map((JJ => ({
                      value: JJ,
                      label: eJ.f[JJ]
                    }))),
                    value: rJ.baseOptions.visibility,
                    onChange: JJ => {
                      UJ("visibility", JJ.value)
                    }
                  })
                })]
              })]
            }), lJ && (0, vJ.jsx)(HJ.c, {
              value: rJ.worldOptions.defaultGamemode,
              onChange: JJ => {
                oJ("defaultGamemode", JJ)
              },
              showAll: yJ,
              disabled: cZ
            }), (lJ || !(0, jJ.G)(NJ) && NJ > 0) && (0, vJ.jsx)(HJ.d, {
              mapTypes: lJ ? eJ.G : eJ.o,
              value: rJ.mapOptions.mapType,
              onChange: JJ => {
                const ZJ = {
                  mapType: JJ
                };
                "customSchematic" !== JJ && (ZJ.schematicIdList = []), JZ(ZJ)
              },
              showAll: yJ,
              disabled: cZ,
              children: "customSchematic" === rJ.mapOptions.mapType && (0, vJ.jsxs)(vJ.Fragment, {
                children: [(0, vJ.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [lJ && kJ("customLobby:selectWorldSchematic"), !lJ && kJ("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: NJ
                  })]
                }), (0, vJ.jsx)("div", {
                  className: PJ()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== MJ
                  }),
                  children: (0, vJ.jsx)(RJ.c, {
                    loading: null === fJ,
                    schematics: null !== fJ && void 0 !== fJ ? fJ : [],
                    onSchematicPicked: function(JJ) {
                      const ZJ = rJ.mapOptions.schematicIdList;
                      if (ZJ.includes(JJ.schematicId)) JZ({
                        schematicIdList: ZJ.filter((ZJ => ZJ !== JJ.schematicId))
                      });
                      else {
                        if (NJ && rJ.mapOptions.schematicIdList.length >= NJ) return;
                        JZ({
                          schematicIdList: [...rJ.mapOptions.schematicIdList, JJ.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: rJ.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), yJ && (0, vJ.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, vJ.jsx)("div", {
                className: "SectionTitle",
                children: kJ("customLobby:listedOptions")
              }), (0, vJ.jsxs)("div", {
                className: "SectionBody",
                children: [(0, vJ.jsx)(IJ.c, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== MJ,
                  children: (0, vJ.jsx)(nJ.d, {
                    onValueChange: (JJ, ZJ) => {
                      TJ("description", JJ)
                    },
                    maxLength: 100,
                    defaultValue: rJ.listedOptions.description
                  })
                }), (0, vJ.jsx)(IJ.c, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== MJ,
                  children: (0, vJ.jsx)("div", {
                    className: "OtherInput",
                    children: (0, vJ.jsx)("input", {
                      type: "color",
                      value: rJ.listedOptions.color,
                      onChange: JJ => {
                        TJ("color", JJ.target.value)
                      }
                    })
                  })
                }), (0, vJ.jsx)(IJ.c, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== MJ,
                  children: (0, vJ.jsx)(nJ.d, {
                    onValueChange: (JJ, ZJ) => {
                      TJ("emojis", JJ)
                    },
                    maxLength: 6,
                    defaultValue: rJ.listedOptions.emojis
                  })
                })]
              })]
            }), yJ && lJ && (0, vJ.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, vJ.jsx)("div", {
                className: "SectionTitle",
                children: kJ("customLobby:advancedOptions")
              }), (0, vJ.jsxs)("div", {
                className: "SectionBody",
                children: [(0, vJ.jsx)(IJ.c, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== MJ,
                  children: (0, vJ.jsx)(nJ.d, {
                    onValueChange: (JJ, ZJ) => {
                      oJ("worldGenSeed", JJ)
                    },
                    maxLength: AJ.K
                  })
                }), (0, vJ.jsx)(IJ.c, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== MJ,
                  children: (0, vJ.jsx)(IJ.b, {
                    checked: rJ.worldOptions.disableProtectors,
                    setChecked: JJ => {
                      oJ("disableProtectors", JJ)
                    }
                  })
                }), (0, vJ.jsx)(IJ.c, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== MJ,
                  children: (0, vJ.jsx)(IJ.b, {
                    checked: rJ.worldOptions.disableTribeCreation,
                    setChecked: JJ => {
                      oJ("disableTribeCreation", JJ)
                    }
                  })
                }), (0, vJ.jsx)(IJ.c, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== MJ,
                  children: (0, vJ.jsx)("input", {
                    type: "number",
                    max: LJ.A,
                    value: null !== (WJ = rJ.worldOptions.voidDeathHeight) && void 0 !== WJ ? WJ : "",
                    onChange: JJ => {
                      const ZJ = parseInt(JJ.target.value);
                      oJ("voidDeathHeight", isNaN(ZJ) ? null : ZJ)
                    }
                  })
                }), (0, vJ.jsx)(IJ.c, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== MJ,
                  children: (0, vJ.jsx)(IJ.b, {
                    checked: rJ.worldOptions.disableLobbySpawn,
                    setChecked: JJ => {
                      oJ("disableLobbySpawn", JJ)
                    }
                  })
                }), (0, vJ.jsx)(IJ.c, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== MJ,
                  children: (0, vJ.jsx)("input", {
                    type: "number",
                    min: LJ.H,
                    max: LJ.C,
                    value: null !== (zJ = rJ.worldOptions.worldBorder) && void 0 !== zJ ? zJ : "",
                    onChange: JJ => {
                      const ZJ = parseInt(JJ.target.value);
                      oJ("worldBorder", isNaN(ZJ) ? null : ZJ)
                    }
                  })
                }), (0, vJ.jsx)(IJ.c, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== MJ,
                  children: (0, vJ.jsx)(IJ.b, {
                    checked: rJ.worldOptions.disableMobs,
                    setChecked: JJ => {
                      oJ("disableMobs", JJ)
                    }
                  })
                })]
              })]
            }), lJ && (0, vJ.jsx)(bJ.d, {
              callbacks: ZZ,
              disabled: "Enter" !== MJ,
              advancedMode: yJ
            })]
          })
        }), (0, vJ.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, vJ.jsx)(SJ.o, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== MJ,
            onClick: () => {
              !async function() {
                if ("Enter" === MJ) {
                  YJ("Loading"), OJ("");
                  try {
                    await hJ.c.createCustomLobby(rJ), YJ("Success")
                  } catch (JJ) {
                    OJ(JJ.message), console.error(JJ.message), YJ("Enter")
                  }
                }
              }()
            },
            children: kJ("general:create")
          }), lJ && (0, vJ.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": cZ || void 0,
            children: (0, vJ.jsx)(IJ.c, {
              label: "customLobby:showAdvancedOptions",
              disabled: cZ,
              onLabelClick: () => {
                DJ(!yJ)
              },
              children: (0, vJ.jsx)(IJ.b, {
                checked: yJ,
                setChecked: DJ
              })
            })
          }), uJ && (0, vJ.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: uJ
          })]
        })]
      })
    }
  },
  37832: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => xJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(45),
      WJ = cJ(5387),
      PJ = cJ(1317);

    function xJ(JJ) {
      let {
        locked: ZJ,
        children: cJ
      } = JJ;
      const eJ = (0, nJ.useRef)(null),
        xJ = (0, WJ.b)(eJ, "y");
      return (0, PJ.jsx)("div", {
        ref: eJ,
        className: sJ()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: xJ.before,
          CreateCustomLobbyBodyMoreBelow: xJ.after
        }),
        "data-pad-ignore": ZJ || void 0,
        children: cJ
      })
    }
  },
  37820: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => iJ,
      g: () => SJ
    });
    var eJ = cJ(45),
      sJ = cJ(1427),
      nJ = cJ(1201),
      WJ = cJ(1400),
      PJ = cJ(4820),
      xJ = cJ(5807),
      FJ = cJ(1317);

    function iJ(JJ) {
      let {
        loading: ZJ,
        schematics: cJ,
        onSchematicPicked: eJ,
        selectedSchematicIdList: sJ = [],
        disableAutoExport: xJ
      } = JJ;
      const {
        t: iJ
      } = (0, nJ.y)();
      return (0, FJ.jsxs)("div", {
        className: "SchematicList",
        children: [ZJ && (0, FJ.jsx)(WJ.d, {}), !ZJ && 0 === cJ.length && (0, FJ.jsx)("div", {
          className: "NoSchematicsText",
          children: iJ("worldBuilder:noSavedSchematic")
        }), !ZJ && cJ.map((JJ => (0, FJ.jsx)(PJ.h, {
          source: {
            type: "schematic",
            schematic: JJ
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            eJ(JJ)
          },
          isSelected: sJ.includes(JJ.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: JJ.isAutoExported && xJ,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, JJ.schematicId)))]
      })
    }

    function hJ(JJ) {
      let {
        ownedSchematics: ZJ,
        currentWorldSchematicId: cJ,
        onClose: sJ
      } = JJ;
      const {
        t: WJ
      } = (0, nJ.y)(), [PJ, hJ] = (0, eJ.useState)(null);
      return (0, FJ.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === PJ && (0, FJ.jsxs)(FJ.Fragment, {
          children: [(0, FJ.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: WJ("worldBuilder:schematicList")
          }), (0, FJ.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: WJ("worldBuilder:clickSchematicForOptions")
          }), (0, FJ.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, FJ.jsx)(iJ, {
              loading: !1,
              schematics: ZJ,
              onSchematicPicked: JJ => {
                hJ(JJ)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== PJ && (0, FJ.jsx)(xJ.i, {
          schematic: PJ,
          inSourceWorld: PJ.schematicId === cJ,
          onSchematicUpdate: JJ => {
            hJ(JJ)
          },
          onClose: () => {
            hJ(null), sJ()
          }
        })]
      })
    }

    function SJ(JJ) {
      let {
        ownedSchematics: ZJ,
        currentWorldSchematicId: cJ,
        onClose: eJ
      } = JJ;
      sJ.NotificationProvider.showCustomPopup({
        body: JJ => (0, FJ.jsx)(hJ, {
          ownedSchematics: ZJ,
          currentWorldSchematicId: cJ,
          onClose: JJ
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: eJ,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37829: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ,
      d: () => iJ
    });
    cJ(45);
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(5438),
      WJ = cJ(365),
      PJ = cJ(1201),
      xJ = cJ(1317);

    function FJ(JJ) {
      let {
        value: ZJ,
        onChange: cJ,
        showAll: eJ,
        disabled: FJ = !1
      } = JJ;
      const {
        t: iJ
      } = (0, PJ.y)();
      return (0, xJ.jsxs)("div", {
        className: sJ()("BloxdForm GamemodeForm", {
          BasicOptions: !eJ
        }),
        children: [(0, xJ.jsx)("div", {
          className: "SectionTitle",
          children: iJ("classic:defaultGamemode")
        }), (0, xJ.jsx)("div", {
          className: "SectionBody",
          children: nJ.E.map((JJ => eJ || (0, nJ.x)(JJ) ? (0, xJ.jsx)("button", {
            type: "button",
            className: sJ()("WorldGamemode", {
              Selected: ZJ === JJ
            }),
            disabled: FJ,
            onClick: () => {
              cJ(JJ)
            },
            style: {
              "--background-image": `url(${WJ.v[JJ]})`
            },
            children: WJ.r[JJ]
          }, JJ) : null))
        })]
      })
    }

    function iJ(JJ) {
      let {
        mapTypes: ZJ,
        value: cJ,
        onChange: eJ,
        showAll: FJ,
        disabled: iJ = !1,
        children: hJ
      } = JJ;
      const {
        t: SJ
      } = (0, PJ.y)();
      return (0, xJ.jsxs)("div", {
        className: sJ()("BloxdForm MapTypeForm", {
          BasicOptions: !FJ
        }),
        children: [(0, xJ.jsx)("div", {
          className: "SectionTitle",
          children: SJ("customLobby:mapType")
        }), (0, xJ.jsx)("div", {
          className: "SectionBody",
          children: ZJ.map((JJ => FJ || (0, nJ.y)(JJ) ? (0, xJ.jsx)("button", {
            type: "button",
            className: sJ()("MapType", {
              Selected: cJ === JJ
            }),
            disabled: iJ,
            onClick: () => {
              eJ(JJ)
            },
            style: {
              "--background-image": `url(${WJ.m[JJ]})`
            },
            children: WJ.i[JJ]
          }, JJ) : null))
        }), hJ]
      })
    }
  },
  5932: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      h: () => nJ
    });
    var eJ = cJ(5875);
    const sJ = "Air",
      nJ = Object.freeze(new eJ.f(sJ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  37815: () => {}
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);