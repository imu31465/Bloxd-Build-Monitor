export const id = 272;
export const ids = [272];
export const modules = {
  39181: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      CreateCustomLobby: () => xF
    });
    IF(39187);
    var KF = IF(5949),
      sF = IF(83),
      AF = IF(1955),
      uF = IF(1294),
      iF = IF.n(uF),
      bF = IF(4942),
      oF = IF(1322),
      rF = IF(1400),
      GF = IF(5910),
      kF = IF(1714),
      QF = IF(39191),
      YF = IF(1393),
      zF = IF(137),
      BF = IF(1775),
      JF = IF(26),
      SF = IF(1716),
      VF = IF(741),
      tF = IF(6632),
      RF = IF(144),
      pF = IF(771),
      fF = IF(432),
      MF = IF(6643),
      eF = IF(1625),
      DF = IF(39197),
      LF = IF(39202),
      CF = IF(1490);

    function xF(FF) {
      var cF, IF, uF, xF;
      let {
        gameNameWithVariation: aF,
        close: qF,
        initialDefaultGamemode: PF
      } = FF;
      const {
        t: TF
      } = (0, YF.F)(), dF = (0, BF.useNavigatePreserveSearch)(), [XF, yF] = (0, sF.useState)("Enter"), [lF, HF] = (0, sF.useState)(""), OF = sF.useRef(null), UF = null === (cF = RF.d[aF]) || void 0 === cF ? void 0 : cF.showWorldsInsteadOfCustomLobbies, hF = UF ? 1 : null === (IF = RF.d[aF]) || void 0 === IF ? void 0 : IF.customLobbyCustomSchematicLimit, [mF, nF] = (0, sF.useState)(!UF);
      PF || (PF = "classic_creative" === aF || "classic_creativeFlat" === aF ? "creative" : "classic" === aF ? "peaceful" : "survival");
      const ZF = {
        baseOptions: {
          gameNameWithVariation: UF ? "classic" : aF,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === aF ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      UF && (ZF.worldOptions = {
        defaultGamemode: PF,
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
      const [jF, NF] = (0, sF.useState)(ZF), [wF, EF] = (0, sF.useState)(null);

      function gF(FF, cF) {
        NF({
          ...jF,
          baseOptions: {
            ...jF.baseOptions,
            [FF]: cF
          }
        })
      }

      function WF(FF, cF) {
        NF({
          ...jF,
          listedOptions: {
            ...jF.listedOptions,
            [FF]: cF
          }
        })
      }

      function vF(FF, cF) {
        NF({
          ...jF,
          worldOptions: {
            ...jF.worldOptions,
            [FF]: cF
          }
        })
      }

      function Fc(FF) {
        NF({
          ...jF,
          mapOptions: {
            ...jF.mapOptions,
            ...FF
          }
        })
      }(0, sF.useEffect)((() => {
        GF.e.getNewStarterName().then((FF => {
          NF((cF => "" !== cF.baseOptions.name ? cF : {
            ...cF,
            baseOptions: {
              ...cF.baseOptions,
              name: FF
            }
          }))
        })).catch((FF => {
          console.error("Error getting new starter name:", FF)
        }))
      }), []), (0, sF.useEffect)((() => {
        "customSchematic" === jF.mapOptions.mapType && null === wF && (0, oF.postJsonWithMetricsCookiesAndJsonResponse)(`${rF.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((FF => {
          EF(FF)
        }))
      }), [jF.mapOptions.mapType, wF]);
      const cc = {
          tpRequests: {
            isEnabled: () => !jF.worldOptions.disableTpRequests,
            pR: FF => {
              vF("disableTpRequests", !FF)
            }
          },
          spawnProtection: {
            isEnabled: () => jF.worldOptions.spawnProtection,
            pR: FF => {
              vF("spawnProtection", FF)
            }
          },
          spawnReset: {
            isEnabled: () => jF.worldOptions.enableSpawnReset,
            pR: FF => {
              vF("enableSpawnReset", FF)
            }
          },
          smpMarketplace: {
            isEnabled: () => jF.worldOptions.enableSmpMarketplace,
            pR: FF => {
              vF("enableSmpMarketplace", FF)
            }
          },
          survivalGuns: {
            isEnabled: () => jF.worldOptions.enableSurvivalGuns,
            pR: FF => {
              vF("enableSurvivalGuns", FF)
            }
          },
          fallDamage: {
            isEnabled: () => !jF.worldOptions.disableFallDamage,
            pR: FF => {
              vF("disableFallDamage", !FF)
            }
          },
          dayNight: {
            isEnabled: () => jF.worldOptions.enableDayNight,
            pR: FF => {
              vF("enableDayNight", FF)
            }
          }
        },
        Ic = "Enter" !== XF,
        Kc = (0, CF.jsx)(tF.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== XF,
          children: (0, CF.jsx)(AF.b, {
            domRef: OF,
            onValueChange: (FF, cF) => {
              const IF = (0, fF.qb)(FF);
              gF("name", IF), OF.current.value = IF
            },
            maxLength: fF.M,
            defaultValue: jF.baseOptions.name
          })
        });
      return (0, CF.jsxs)("div", {
        className: iF()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === XF,
          AdvancedMode: mF
        }),
        children: ["Success" === XF && (0, CF.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, CF.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, CF.jsx)(eF.b, {
              name: "check"
            }), (0, CF.jsx)(SF.d, {})]
          }), (0, CF.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, CF.jsx)(kF.m, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, JF.j)("worldCreation"), dF((0, zF.d)(aF, jF.baseOptions.name))
              },
              children: TF("homePage:joinLobbyName", {
                lobbyName: jF.baseOptions.name
              })
            })
          })]
        }), (0, CF.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, CF.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: TF(UF ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, CF.jsx)(LF.b, {
          locked: Ic,
          children: (0, CF.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!mF && Kc, mF && (0, CF.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, CF.jsx)("div", {
                className: "SectionTitle",
                children: TF("customLobby:generalOptions")
              }), (0, CF.jsxs)("div", {
                className: "SectionBody",
                children: [Kc, (0, CF.jsx)(tF.e, {
                  label: "customLobby:visibility",
                  circleInfoText: TF("customLobby:visibilityDescription"),
                  disabled: "Enter" !== XF,
                  children: (0, CF.jsx)(bF.e, {
                    options: KF.u.map((FF => ({
                      value: FF,
                      label: KF.f[FF]
                    }))),
                    value: jF.baseOptions.visibility,
                    onChange: FF => {
                      gF("visibility", FF.value)
                    }
                  })
                })]
              })]
            }), UF && (0, CF.jsx)(DF.d, {
              value: jF.worldOptions.defaultGamemode,
              onChange: FF => {
                vF("defaultGamemode", FF)
              },
              showAll: mF,
              disabled: Ic
            }), (UF || !(0, VF.y)(hF) && hF > 0) && (0, CF.jsx)(DF.e, {
              mapTypes: UF ? KF.M : KF.s,
              value: jF.mapOptions.mapType,
              onChange: FF => {
                const cF = {
                  mapType: FF
                };
                "customSchematic" !== FF && (cF.schematicIdList = []), Fc(cF)
              },
              showAll: mF,
              disabled: Ic,
              children: "customSchematic" === jF.mapOptions.mapType && (0, CF.jsxs)(CF.Fragment, {
                children: [(0, CF.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [UF && TF("customLobby:selectWorldSchematic"), !UF && TF("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: hF
                  })]
                }), (0, CF.jsx)("div", {
                  className: iF()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== XF
                  }),
                  children: (0, CF.jsx)(QF.c, {
                    loading: null === wF,
                    schematics: null !== wF && void 0 !== wF ? wF : [],
                    onSchematicPicked: function(FF) {
                      const cF = jF.mapOptions.schematicIdList;
                      if (cF.includes(FF.schematicId)) Fc({
                        schematicIdList: cF.filter((cF => cF !== FF.schematicId))
                      });
                      else {
                        if (hF && jF.mapOptions.schematicIdList.length >= hF) return;
                        Fc({
                          schematicIdList: [...jF.mapOptions.schematicIdList, FF.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: jF.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), mF && (0, CF.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, CF.jsx)("div", {
                className: "SectionTitle",
                children: TF("customLobby:listedOptions")
              }), (0, CF.jsxs)("div", {
                className: "SectionBody",
                children: [(0, CF.jsx)(tF.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== XF,
                  children: (0, CF.jsx)(AF.b, {
                    onValueChange: (FF, cF) => {
                      WF("description", FF)
                    },
                    maxLength: 100,
                    defaultValue: jF.listedOptions.description
                  })
                }), (0, CF.jsx)(tF.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== XF,
                  children: (0, CF.jsx)("div", {
                    className: "OtherInput",
                    children: (0, CF.jsx)("input", {
                      type: "color",
                      value: jF.listedOptions.color,
                      onChange: FF => {
                        WF("color", FF.target.value)
                      }
                    })
                  })
                }), (0, CF.jsx)(tF.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== XF,
                  children: (0, CF.jsx)(AF.b, {
                    onValueChange: (FF, cF) => {
                      WF("emojis", FF)
                    },
                    maxLength: 6,
                    defaultValue: jF.listedOptions.emojis
                  })
                })]
              })]
            }), mF && UF && (0, CF.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, CF.jsx)("div", {
                className: "SectionTitle",
                children: TF("customLobby:advancedOptions")
              }), (0, CF.jsxs)("div", {
                className: "SectionBody",
                children: [(0, CF.jsx)(tF.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== XF,
                  children: (0, CF.jsx)(AF.b, {
                    onValueChange: (FF, cF) => {
                      vF("worldGenSeed", FF)
                    },
                    maxLength: fF.M
                  })
                }), (0, CF.jsx)(tF.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== XF,
                  children: (0, CF.jsx)(tF.b, {
                    checked: jF.worldOptions.disableProtectors,
                    setChecked: FF => {
                      vF("disableProtectors", FF)
                    }
                  })
                }), (0, CF.jsx)(tF.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== XF,
                  children: (0, CF.jsx)(tF.b, {
                    checked: jF.worldOptions.disableTribeCreation,
                    setChecked: FF => {
                      vF("disableTribeCreation", FF)
                    }
                  })
                }), (0, CF.jsx)(tF.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== XF,
                  children: (0, CF.jsx)("input", {
                    type: "number",
                    max: pF.D,
                    value: null !== (uF = jF.worldOptions.voidDeathHeight) && void 0 !== uF ? uF : "",
                    onChange: FF => {
                      const cF = parseInt(FF.target.value);
                      vF("voidDeathHeight", isNaN(cF) ? null : cF)
                    }
                  })
                }), (0, CF.jsx)(tF.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== XF,
                  children: (0, CF.jsx)(tF.b, {
                    checked: jF.worldOptions.disableLobbySpawn,
                    setChecked: FF => {
                      vF("disableLobbySpawn", FF)
                    }
                  })
                }), (0, CF.jsx)(tF.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== XF,
                  children: (0, CF.jsx)("input", {
                    type: "number",
                    min: pF.L,
                    max: pF.E,
                    value: null !== (xF = jF.worldOptions.worldBorder) && void 0 !== xF ? xF : "",
                    onChange: FF => {
                      const cF = parseInt(FF.target.value);
                      vF("worldBorder", isNaN(cF) ? null : cF)
                    }
                  })
                }), (0, CF.jsx)(tF.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== XF,
                  children: (0, CF.jsx)(tF.b, {
                    checked: jF.worldOptions.disableMobs,
                    setChecked: FF => {
                      vF("disableMobs", FF)
                    }
                  })
                })]
              })]
            }), UF && (0, CF.jsx)(MF.c, {
              callbacks: cc,
              disabled: "Enter" !== XF,
              advancedMode: mF
            })]
          })
        }), (0, CF.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, CF.jsx)(kF.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== XF,
            onClick: () => {
              !async function() {
                if ("Enter" === XF) {
                  yF("Loading"), HF("");
                  try {
                    await GF.e.createCustomLobby(jF), yF("Success")
                  } catch (FF) {
                    HF(FF.message), console.error(FF.message), yF("Enter")
                  }
                }
              }()
            },
            children: TF("general:create")
          }), UF && (0, CF.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": Ic || void 0,
            children: (0, CF.jsx)(tF.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: Ic,
              onLabelClick: () => {
                nF(!mF)
              },
              children: (0, CF.jsx)(tF.b, {
                checked: mF,
                setChecked: nF
              })
            })
          }), lF && (0, CF.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: lF
          })]
        })]
      })
    }
  },
  39202: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(83),
      uF = IF(5901),
      iF = IF(1490);

    function bF(FF) {
      let {
        locked: cF,
        children: IF
      } = FF;
      const KF = (0, AF.useRef)(null),
        bF = (0, uF.f)(KF, "y");
      return (0, iF.jsx)("div", {
        ref: KF,
        className: sF()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: bF.before,
          CreateCustomLobbyBodyMoreBelow: bF.after
        }),
        "data-pad-ignore": cF || void 0,
        children: IF
      })
    }
  },
  39191: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => rF,
      f: () => kF
    });
    var KF = IF(83),
      sF = IF(1590),
      AF = IF(1393),
      uF = IF(1722),
      iF = IF(5296),
      bF = IF(6627),
      oF = IF(1490);

    function rF(FF) {
      let {
        loading: cF,
        schematics: IF,
        onSchematicPicked: KF,
        selectedSchematicIdList: sF = [],
        disableAutoExport: bF
      } = FF;
      const {
        t: rF
      } = (0, AF.F)();
      return (0, oF.jsxs)("div", {
        className: "SchematicList",
        children: [cF && (0, oF.jsx)(uF.b, {}), !cF && 0 === IF.length && (0, oF.jsx)("div", {
          className: "NoSchematicsText",
          children: rF("worldBuilder:noSavedSchematic")
        }), !cF && IF.map((FF => (0, oF.jsx)(iF.f, {
          source: {
            type: "schematic",
            schematic: FF
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            KF(FF)
          },
          isSelected: sF.includes(FF.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: FF.isAutoExported && bF,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, FF.schematicId)))]
      })
    }

    function GF(FF) {
      let {
        ownedSchematics: cF,
        currentWorldSchematicId: IF,
        onClose: sF
      } = FF;
      const {
        t: uF
      } = (0, AF.F)(), [iF, GF] = (0, KF.useState)(null);
      return (0, oF.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === iF && (0, oF.jsxs)(oF.Fragment, {
          children: [(0, oF.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: uF("worldBuilder:schematicList")
          }), (0, oF.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: uF("worldBuilder:clickSchematicForOptions")
          }), (0, oF.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, oF.jsx)(rF, {
              loading: !1,
              schematics: cF,
              onSchematicPicked: FF => {
                GF(FF)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== iF && (0, oF.jsx)(bF.h, {
          schematic: iF,
          inSourceWorld: iF.schematicId === IF,
          onSchematicUpdate: FF => {
            GF(FF)
          },
          onClose: () => {
            GF(null), sF()
          }
        })]
      })
    }

    function kF(FF) {
      let {
        ownedSchematics: cF,
        currentWorldSchematicId: IF,
        onClose: KF
      } = FF;
      sF.NotificationProvider.showCustomPopup({
        body: FF => (0, oF.jsx)(GF, {
          ownedSchematics: cF,
          currentWorldSchematicId: IF,
          onClose: FF
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: KF,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39197: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF,
      e: () => rF
    });
    IF(83);
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(5949),
      uF = IF(440),
      iF = IF(1393),
      bF = IF(1490);

    function oF(FF) {
      let {
        value: cF,
        onChange: IF,
        showAll: KF,
        disabled: oF = !1
      } = FF;
      const {
        t: rF
      } = (0, iF.F)();
      return (0, bF.jsxs)("div", {
        className: sF()("BloxdForm GamemodeForm", {
          BasicOptions: !KF
        }),
        children: [(0, bF.jsx)("div", {
          className: "SectionTitle",
          children: rF("classic:defaultGamemode")
        }), (0, bF.jsx)("div", {
          className: "SectionBody",
          children: AF.I.map((FF => KF || (0, AF.A)(FF) ? (0, bF.jsx)("button", {
            type: "button",
            className: sF()("WorldGamemode", {
              Selected: cF === FF
            }),
            disabled: oF,
            onClick: () => {
              IF(FF)
            },
            style: {
              "--background-image": `url(${uF.x[FF]})`
            },
            children: uF.w[FF]
          }, FF) : null))
        })]
      })
    }

    function rF(FF) {
      let {
        mapTypes: cF,
        value: IF,
        onChange: KF,
        showAll: oF,
        disabled: rF = !1,
        children: GF
      } = FF;
      const {
        t: kF
      } = (0, iF.F)();
      return (0, bF.jsxs)("div", {
        className: sF()("BloxdForm MapTypeForm", {
          BasicOptions: !oF
        }),
        children: [(0, bF.jsx)("div", {
          className: "SectionTitle",
          children: kF("customLobby:mapType")
        }), (0, bF.jsx)("div", {
          className: "SectionBody",
          children: cF.map((FF => oF || (0, AF.E)(FF) ? (0, bF.jsx)("button", {
            type: "button",
            className: sF()("MapType", {
              Selected: IF === FF
            }),
            disabled: rF,
            onClick: () => {
              KF(FF)
            },
            style: {
              "--background-image": `url(${uF.p[FF]})`
            },
            children: uF.n[FF]
          }, FF) : null))
        }), GF]
      })
    }
  },
  39187: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);