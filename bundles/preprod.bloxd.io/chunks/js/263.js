export const id = 263;
export const ids = [263];
export const modules = {
  39133: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      CreateCustomLobby: () => WV
    });
    PV(39139);
    var tV = PV(5944),
      pV = PV(70),
      fV = PV(1982),
      IV = PV(1250),
      SV = PV.n(IV),
      gV = PV(4935),
      jV = PV(1272),
      ZV = PV(1351),
      cV = PV(5901),
      bV = PV(1736),
      kV = PV(39146),
      LV = PV(1338),
      TV = PV(1579),
      wV = PV(1799),
      nV = PV(24),
      eV = PV(1740),
      sV = PV(674),
      YV = PV(6366),
      UV = PV(961),
      CV = PV(1400),
      lV = PV(1379),
      EV = PV(6374),
      OV = PV(1596),
      FV = PV(39154),
      KV = PV(39159),
      rV = PV(1452);

    function WV(VV) {
      var XV, PV, IV, WV;
      let {
        gameNameWithVariation: dV,
        close: aV,
        initialDefaultGamemode: iV
      } = VV;
      const {
        t: zV
      } = (0, LV.F)(), uV = (0, wV.useNavigatePreserveSearch)(), [vV, DV] = (0, pV.useState)("Enter"), [BV, QV] = (0, pV.useState)(""), oV = pV.useRef(null), hV = null === (XV = UV.d[dV]) || void 0 === XV ? void 0 : XV.showWorldsInsteadOfCustomLobbies, qV = hV ? 1 : null === (PV = UV.d[dV]) || void 0 === PV ? void 0 : PV.customLobbyCustomSchematicLimit, [GV, JV] = (0, pV.useState)(!hV);
      iV || (iV = "classic_creative" === dV || "classic_creativeFlat" === dV ? "creative" : "classic" === dV ? "peaceful" : "survival");
      const NV = {
        baseOptions: {
          gameNameWithVariation: hV ? "classic" : dV,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === dV ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      hV && (NV.worldOptions = {
        defaultGamemode: iV,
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
      const [RV, MV] = (0, pV.useState)(NV), [AV, yV] = (0, pV.useState)(null);

      function xV(VV, XV) {
        MV({
          ...RV,
          baseOptions: {
            ...RV.baseOptions,
            [VV]: XV
          }
        })
      }

      function HV(VV, XV) {
        MV({
          ...RV,
          listedOptions: {
            ...RV.listedOptions,
            [VV]: XV
          }
        })
      }

      function mV(VV, XV) {
        MV({
          ...RV,
          worldOptions: {
            ...RV.worldOptions,
            [VV]: XV
          }
        })
      }

      function VX(VV) {
        MV({
          ...RV,
          mapOptions: {
            ...RV.mapOptions,
            ...VV
          }
        })
      }(0, pV.useEffect)((() => {
        cV.d.getNewStarterName().then((VV => {
          MV((XV => "" !== XV.baseOptions.name ? XV : {
            ...XV,
            baseOptions: {
              ...XV.baseOptions,
              name: VV
            }
          }))
        })).catch((VV => {
          console.error("Error getting new starter name:", VV)
        }))
      }), []), (0, pV.useEffect)((() => {
        "customSchematic" === RV.mapOptions.mapType && null === AV && (0, jV.postJsonWithMetricsCookiesAndJsonResponse)(`${ZV.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((VV => {
          yV(VV)
        }))
      }), [RV.mapOptions.mapType, AV]);
      const XX = {
          tpRequests: {
            isEnabled: () => !RV.worldOptions.disableTpRequests,
            bC: VV => {
              mV("disableTpRequests", !VV)
            }
          },
          spawnProtection: {
            isEnabled: () => RV.worldOptions.spawnProtection,
            bC: VV => {
              mV("spawnProtection", VV)
            }
          },
          spawnReset: {
            isEnabled: () => RV.worldOptions.enableSpawnReset,
            bC: VV => {
              mV("enableSpawnReset", VV)
            }
          },
          smpMarketplace: {
            isEnabled: () => RV.worldOptions.enableSmpMarketplace,
            bC: VV => {
              mV("enableSmpMarketplace", VV)
            }
          },
          survivalGuns: {
            isEnabled: () => RV.worldOptions.enableSurvivalGuns,
            bC: VV => {
              mV("enableSurvivalGuns", VV)
            }
          },
          fallDamage: {
            isEnabled: () => !RV.worldOptions.disableFallDamage,
            bC: VV => {
              mV("disableFallDamage", !VV)
            }
          },
          dayNight: {
            isEnabled: () => RV.worldOptions.enableDayNight,
            bC: VV => {
              mV("enableDayNight", VV)
            }
          }
        },
        PX = "Enter" !== vV,
        tX = (0, rV.jsx)(YV.h, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== vV,
          children: (0, rV.jsx)(fV.c, {
            domRef: oV,
            onValueChange: (VV, XV) => {
              const PV = (0, lV.lb)(VV);
              xV("name", PV), oV.current.value = PV
            },
            maxLength: lV.J,
            defaultValue: RV.baseOptions.name
          })
        });
      return (0, rV.jsxs)("div", {
        className: SV()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === vV,
          AdvancedMode: GV
        }),
        children: ["Success" === vV && (0, rV.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, rV.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, rV.jsx)(OV.e, {
              name: "check"
            }), (0, rV.jsx)(eV.b, {})]
          }), (0, rV.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, rV.jsx)(bV.k, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, nV.j)("worldCreation"), uV((0, TV.b)(dV, RV.baseOptions.name))
              },
              children: zV("homePage:joinLobbyName", {
                lobbyName: RV.baseOptions.name
              })
            })
          })]
        }), (0, rV.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, rV.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: zV(hV ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, rV.jsx)(KV.e, {
          locked: PX,
          children: (0, rV.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!GV && tX, GV && (0, rV.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, rV.jsx)("div", {
                className: "SectionTitle",
                children: zV("customLobby:generalOptions")
              }), (0, rV.jsxs)("div", {
                className: "SectionBody",
                children: [tX, (0, rV.jsx)(YV.h, {
                  label: "customLobby:visibility",
                  circleInfoText: zV("customLobby:visibilityDescription"),
                  disabled: "Enter" !== vV,
                  children: (0, rV.jsx)(gV.c, {
                    options: tV.t.map((VV => ({
                      value: VV,
                      label: tV.e[VV]
                    }))),
                    value: RV.baseOptions.visibility,
                    onChange: VV => {
                      xV("visibility", VV.value)
                    }
                  })
                })]
              })]
            }), hV && (0, rV.jsx)(FV.c, {
              value: RV.worldOptions.defaultGamemode,
              onChange: VV => {
                mV("defaultGamemode", VV)
              },
              showAll: GV,
              disabled: PX
            }), (hV || !(0, sV.K)(qV) && qV > 0) && (0, rV.jsx)(FV.f, {
              mapTypes: hV ? tV.K : tV.r,
              value: RV.mapOptions.mapType,
              onChange: VV => {
                const XV = {
                  mapType: VV
                };
                "customSchematic" !== VV && (XV.schematicIdList = []), VX(XV)
              },
              showAll: GV,
              disabled: PX,
              children: "customSchematic" === RV.mapOptions.mapType && (0, rV.jsxs)(rV.Fragment, {
                children: [(0, rV.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [hV && zV("customLobby:selectWorldSchematic"), !hV && zV("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: qV
                  })]
                }), (0, rV.jsx)("div", {
                  className: SV()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== vV
                  }),
                  children: (0, rV.jsx)(kV.b, {
                    loading: null === AV,
                    schematics: null !== AV && void 0 !== AV ? AV : [],
                    onSchematicPicked: function(VV) {
                      const XV = RV.mapOptions.schematicIdList;
                      if (XV.includes(VV.schematicId)) VX({
                        schematicIdList: XV.filter((XV => XV !== VV.schematicId))
                      });
                      else {
                        if (qV && RV.mapOptions.schematicIdList.length >= qV) return;
                        VX({
                          schematicIdList: [...RV.mapOptions.schematicIdList, VV.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: RV.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), GV && (0, rV.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, rV.jsx)("div", {
                className: "SectionTitle",
                children: zV("customLobby:listedOptions")
              }), (0, rV.jsxs)("div", {
                className: "SectionBody",
                children: [(0, rV.jsx)(YV.h, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== vV,
                  children: (0, rV.jsx)(fV.c, {
                    onValueChange: (VV, XV) => {
                      HV("description", VV)
                    },
                    maxLength: 100,
                    defaultValue: RV.listedOptions.description
                  })
                }), (0, rV.jsx)(YV.h, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== vV,
                  children: (0, rV.jsx)("div", {
                    className: "OtherInput",
                    children: (0, rV.jsx)("input", {
                      type: "color",
                      value: RV.listedOptions.color,
                      onChange: VV => {
                        HV("color", VV.target.value)
                      }
                    })
                  })
                }), (0, rV.jsx)(YV.h, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== vV,
                  children: (0, rV.jsx)(fV.c, {
                    onValueChange: (VV, XV) => {
                      HV("emojis", VV)
                    },
                    maxLength: 6,
                    defaultValue: RV.listedOptions.emojis
                  })
                })]
              })]
            }), GV && hV && (0, rV.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, rV.jsx)("div", {
                className: "SectionTitle",
                children: zV("customLobby:advancedOptions")
              }), (0, rV.jsxs)("div", {
                className: "SectionBody",
                children: [(0, rV.jsx)(YV.h, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== vV,
                  children: (0, rV.jsx)(fV.c, {
                    onValueChange: (VV, XV) => {
                      mV("worldGenSeed", VV)
                    },
                    maxLength: lV.J
                  })
                }), (0, rV.jsx)(YV.h, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== vV,
                  children: (0, rV.jsx)(YV.d, {
                    checked: RV.worldOptions.disableProtectors,
                    setChecked: VV => {
                      mV("disableProtectors", VV)
                    }
                  })
                }), (0, rV.jsx)(YV.h, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== vV,
                  children: (0, rV.jsx)(YV.d, {
                    checked: RV.worldOptions.disableTribeCreation,
                    setChecked: VV => {
                      mV("disableTribeCreation", VV)
                    }
                  })
                }), (0, rV.jsx)(YV.h, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== vV,
                  children: (0, rV.jsx)("input", {
                    type: "number",
                    max: CV.L,
                    value: null !== (IV = RV.worldOptions.voidDeathHeight) && void 0 !== IV ? IV : "",
                    onChange: VV => {
                      const XV = parseInt(VV.target.value);
                      mV("voidDeathHeight", isNaN(XV) ? null : XV)
                    }
                  })
                }), (0, rV.jsx)(YV.h, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== vV,
                  children: (0, rV.jsx)(YV.d, {
                    checked: RV.worldOptions.disableLobbySpawn,
                    setChecked: VV => {
                      mV("disableLobbySpawn", VV)
                    }
                  })
                }), (0, rV.jsx)(YV.h, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== vV,
                  children: (0, rV.jsx)("input", {
                    type: "number",
                    min: CV.Q,
                    max: CV.M,
                    value: null !== (WV = RV.worldOptions.worldBorder) && void 0 !== WV ? WV : "",
                    onChange: VV => {
                      const XV = parseInt(VV.target.value);
                      mV("worldBorder", isNaN(XV) ? null : XV)
                    }
                  })
                }), (0, rV.jsx)(YV.h, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== vV,
                  children: (0, rV.jsx)(YV.d, {
                    checked: RV.worldOptions.disableMobs,
                    setChecked: VV => {
                      mV("disableMobs", VV)
                    }
                  })
                })]
              })]
            }), hV && (0, rV.jsx)(EV.c, {
              callbacks: XX,
              disabled: "Enter" !== vV,
              advancedMode: GV
            })]
          })
        }), (0, rV.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, rV.jsx)(bV.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== vV,
            onClick: () => {
              !async function() {
                if ("Enter" === vV) {
                  DV("Loading"), QV("");
                  try {
                    await cV.d.createCustomLobby(RV), DV("Success")
                  } catch (VV) {
                    QV(VV.message), console.error(VV.message), DV("Enter")
                  }
                }
              }()
            },
            children: zV("general:create")
          }), hV && (0, rV.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": PX || void 0,
            children: (0, rV.jsx)(YV.h, {
              label: "customLobby:showAdvancedOptions",
              disabled: PX,
              onLabelClick: () => {
                JV(!GV)
              },
              children: (0, rV.jsx)(YV.d, {
                checked: GV,
                setChecked: JV
              })
            })
          }), BV && (0, rV.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: BV
          })]
        })]
      })
    }
  },
  39159: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(70),
      IV = PV(5895),
      SV = PV(1452);

    function gV(VV) {
      let {
        locked: XV,
        children: PV
      } = VV;
      const tV = (0, fV.useRef)(null),
        gV = (0, IV.d)(tV, "y");
      return (0, SV.jsx)("div", {
        ref: tV,
        className: pV()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: gV.before,
          CreateCustomLobbyBodyMoreBelow: gV.after
        }),
        "data-pad-ignore": XV || void 0,
        children: PV
      })
    }
  },
  39146: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      c: () => bV
    });
    var tV = PV(70),
      pV = PV(1634),
      fV = PV(1338),
      IV = PV(1593),
      SV = PV(5320),
      gV = PV(6362),
      jV = PV(1452);

    function ZV(VV) {
      let {
        loading: XV,
        schematics: PV,
        onSchematicPicked: tV,
        selectedSchematicIdList: pV = [],
        disableAutoExport: gV
      } = VV;
      const {
        t: ZV
      } = (0, fV.F)();
      return (0, jV.jsxs)("div", {
        className: "SchematicList",
        children: [XV && (0, jV.jsx)(IV.d, {}), !XV && 0 === PV.length && (0, jV.jsx)("div", {
          className: "NoSchematicsText",
          children: ZV("worldBuilder:noSavedSchematic")
        }), !XV && PV.map((VV => (0, jV.jsx)(SV.e, {
          source: {
            type: "schematic",
            schematic: VV
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            tV(VV)
          },
          isSelected: pV.includes(VV.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: VV.isAutoExported && gV,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, VV.schematicId)))]
      })
    }

    function cV(VV) {
      let {
        ownedSchematics: XV,
        currentWorldSchematicId: PV,
        onClose: pV
      } = VV;
      const {
        t: IV
      } = (0, fV.F)(), [SV, cV] = (0, tV.useState)(null);
      return (0, jV.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === SV && (0, jV.jsxs)(jV.Fragment, {
          children: [(0, jV.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: IV("worldBuilder:schematicList")
          }), (0, jV.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: IV("worldBuilder:clickSchematicForOptions")
          }), (0, jV.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, jV.jsx)(ZV, {
              loading: !1,
              schematics: XV,
              onSchematicPicked: VV => {
                cV(VV)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== SV && (0, jV.jsx)(gV.g, {
          schematic: SV,
          inSourceWorld: SV.schematicId === PV,
          onSchematicUpdate: VV => {
            cV(VV)
          },
          onClose: () => {
            cV(null), pV()
          }
        })]
      })
    }

    function bV(VV) {
      let {
        ownedSchematics: XV,
        currentWorldSchematicId: PV,
        onClose: tV
      } = VV;
      pV.NotificationProvider.showCustomPopup({
        body: VV => (0, jV.jsx)(cV, {
          ownedSchematics: XV,
          currentWorldSchematicId: PV,
          onClose: VV
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: tV,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39154: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV,
      f: () => ZV
    });
    PV(70);
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(5944),
      IV = PV(396),
      SV = PV(1338),
      gV = PV(1452);

    function jV(VV) {
      let {
        value: XV,
        onChange: PV,
        showAll: tV,
        disabled: jV = !1
      } = VV;
      const {
        t: ZV
      } = (0, SV.F)();
      return (0, gV.jsxs)("div", {
        className: pV()("BloxdForm GamemodeForm", {
          BasicOptions: !tV
        }),
        children: [(0, gV.jsx)("div", {
          className: "SectionTitle",
          children: ZV("classic:defaultGamemode")
        }), (0, gV.jsx)("div", {
          className: "SectionBody",
          children: fV.H.map((VV => tV || (0, fV.y)(VV) ? (0, gV.jsx)("button", {
            type: "button",
            className: pV()("WorldGamemode", {
              Selected: XV === VV
            }),
            disabled: jV,
            onClick: () => {
              PV(VV)
            },
            style: {
              "--background-image": `url(${IV.t[VV]})`
            },
            children: IV.s[VV]
          }, VV) : null))
        })]
      })
    }

    function ZV(VV) {
      let {
        mapTypes: XV,
        value: PV,
        onChange: tV,
        showAll: jV,
        disabled: ZV = !1,
        children: cV
      } = VV;
      const {
        t: bV
      } = (0, SV.F)();
      return (0, gV.jsxs)("div", {
        className: pV()("BloxdForm MapTypeForm", {
          BasicOptions: !jV
        }),
        children: [(0, gV.jsx)("div", {
          className: "SectionTitle",
          children: bV("customLobby:mapType")
        }), (0, gV.jsx)("div", {
          className: "SectionBody",
          children: XV.map((VV => jV || (0, fV.B)(VV) ? (0, gV.jsx)("button", {
            type: "button",
            className: pV()("MapType", {
              Selected: PV === VV
            }),
            disabled: ZV,
            onClick: () => {
              tV(VV)
            },
            style: {
              "--background-image": `url(${IV.k[VV]})`
            },
            children: IV.j[VV]
          }, VV) : null))
        }), cV]
      })
    }
  },
  39139: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);