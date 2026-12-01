export const id = 262;
export const ids = [262];
export const modules = {
  38668: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      CreateCustomLobby: () => MF
    });
    pF(38670);
    var HF = pF(5785),
      oF = pF(51),
      vF = pF(1920),
      WF = pF(1233),
      tF = pF.n(WF),
      KF = pF(4638),
      zF = pF(1252),
      CF = pF(1324),
      qF = pF(5744),
      gF = pF(1665),
      iF = pF(38672),
      lF = pF(1314),
      sF = pF(1537),
      ZF = pF(1730),
      yF = pF(20),
      JF = pF(1668),
      RF = pF(654),
      DF = pF(6203),
      hF = pF(930),
      bF = pF(1371),
      OF = pF(1348),
      YF = pF(6209),
      XF = pF(1550),
      QF = pF(38674),
      mF = pF(38677),
      IF = pF(1429);

    function MF(FF) {
      var jF, pF, WF, MF;
      let {
        gameNameWithVariation: TF,
        close: LF,
        initialDefaultGamemode: xF
      } = FF;
      const {
        t: fF
      } = (0, lF.C)(), aF = (0, ZF.useNavigatePreserveSearch)(), [VF, EF] = (0, oF.useState)("Enter"), [dF, nF] = (0, oF.useState)(""), BF = oF.useRef(null), AF = null === (jF = hF.c[TF]) || void 0 === jF ? void 0 : jF.showWorldsInsteadOfCustomLobbies, UF = AF ? 1 : null === (pF = hF.c[TF]) || void 0 === pF ? void 0 : pF.customLobbyCustomSchematicLimit, [eF, GF] = (0, oF.useState)(!AF);
      xF || (xF = "classic_creative" === TF || "classic_creativeFlat" === TF ? "creative" : "classic" === TF ? "peaceful" : "survival");
      const SF = {
        baseOptions: {
          gameNameWithVariation: AF ? "classic" : TF,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === TF ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      AF && (SF.worldOptions = {
        defaultGamemode: xF,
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
      const [wF, cF] = (0, oF.useState)(SF), [uF, rF] = (0, oF.useState)(null);

      function kF(FF, jF) {
        cF({
          ...wF,
          baseOptions: {
            ...wF.baseOptions,
            [FF]: jF
          }
        })
      }

      function PF(FF, jF) {
        cF({
          ...wF,
          listedOptions: {
            ...wF.listedOptions,
            [FF]: jF
          }
        })
      }

      function NF(FF, jF) {
        cF({
          ...wF,
          worldOptions: {
            ...wF.worldOptions,
            [FF]: jF
          }
        })
      }

      function Fj(FF) {
        cF({
          ...wF,
          mapOptions: {
            ...wF.mapOptions,
            ...FF
          }
        })
      }(0, oF.useEffect)((() => {
        qF.c.getNewStarterName().then((FF => {
          cF((jF => "" !== jF.baseOptions.name ? jF : {
            ...jF,
            baseOptions: {
              ...jF.baseOptions,
              name: FF
            }
          }))
        })).catch((FF => {
          console.error("Error getting new starter name:", FF)
        }))
      }), []), (0, oF.useEffect)((() => {
        "customSchematic" === wF.mapOptions.mapType && null === uF && (0, zF.postJsonWithMetricsCookiesAndJsonResponse)(`${CF.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((FF => {
          rF(FF)
        }))
      }), [wF.mapOptions.mapType, uF]);
      const jj = {
          tpRequests: {
            isEnabled: () => !wF.worldOptions.disableTpRequests,
            gR: FF => {
              NF("disableTpRequests", !FF)
            }
          },
          spawnProtection: {
            isEnabled: () => wF.worldOptions.spawnProtection,
            gR: FF => {
              NF("spawnProtection", FF)
            }
          },
          spawnReset: {
            isEnabled: () => wF.worldOptions.enableSpawnReset,
            gR: FF => {
              NF("enableSpawnReset", FF)
            }
          },
          smpMarketplace: {
            isEnabled: () => wF.worldOptions.enableSmpMarketplace,
            gR: FF => {
              NF("enableSmpMarketplace", FF)
            }
          },
          survivalGuns: {
            isEnabled: () => wF.worldOptions.enableSurvivalGuns,
            gR: FF => {
              NF("enableSurvivalGuns", FF)
            }
          },
          fallDamage: {
            isEnabled: () => !wF.worldOptions.disableFallDamage,
            gR: FF => {
              NF("disableFallDamage", !FF)
            }
          },
          dayNight: {
            isEnabled: () => wF.worldOptions.enableDayNight,
            gR: FF => {
              NF("enableDayNight", FF)
            }
          }
        },
        pj = "Enter" !== VF,
        Hj = (0, IF.jsx)(DF.d, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== VF,
          children: (0, IF.jsx)(vF.e, {
            domRef: BF,
            onValueChange: (FF, jF) => {
              const pF = (0, OF.ub)(FF);
              kF("name", pF), BF.current.value = pF
            },
            maxLength: OF.N,
            defaultValue: wF.baseOptions.name
          })
        });
      return (0, IF.jsxs)("div", {
        className: tF()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === VF,
          AdvancedMode: eF
        }),
        children: ["Success" === VF && (0, IF.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, IF.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, IF.jsx)(XF.e, {
              name: "check"
            }), (0, IF.jsx)(JF.d, {})]
          }), (0, IF.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, IF.jsx)(gF.l, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, yF.n)("worldCreation"), aF((0, sF.c)(TF, wF.baseOptions.name))
              },
              children: fF("homePage:joinLobbyName", {
                lobbyName: wF.baseOptions.name
              })
            })
          })]
        }), (0, IF.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, IF.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: fF(AF ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, IF.jsx)(mF.e, {
          locked: pj,
          children: (0, IF.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!eF && Hj, eF && (0, IF.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, IF.jsx)("div", {
                className: "SectionTitle",
                children: fF("customLobby:generalOptions")
              }), (0, IF.jsxs)("div", {
                className: "SectionBody",
                children: [Hj, (0, IF.jsx)(DF.d, {
                  label: "customLobby:visibility",
                  circleInfoText: fF("customLobby:visibilityDescription"),
                  disabled: "Enter" !== VF,
                  children: (0, IF.jsx)(KF.e, {
                    options: HF.p.map((FF => ({
                      value: FF,
                      label: HF.d[FF]
                    }))),
                    value: wF.baseOptions.visibility,
                    onChange: FF => {
                      kF("visibility", FF.value)
                    }
                  })
                })]
              })]
            }), AF && (0, IF.jsx)(QF.d, {
              value: wF.worldOptions.defaultGamemode,
              onChange: FF => {
                NF("defaultGamemode", FF)
              },
              showAll: eF,
              disabled: pj
            }), (AF || !(0, RF.P)(UF) && UF > 0) && (0, IF.jsx)(QF.f, {
              mapTypes: AF ? HF.C : HF.n,
              value: wF.mapOptions.mapType,
              onChange: FF => {
                const jF = {
                  mapType: FF
                };
                "customSchematic" !== FF && (jF.schematicIdList = []), Fj(jF)
              },
              showAll: eF,
              disabled: pj,
              children: "customSchematic" === wF.mapOptions.mapType && (0, IF.jsxs)(IF.Fragment, {
                children: [(0, IF.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [AF && fF("customLobby:selectWorldSchematic"), !AF && fF("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: UF
                  })]
                }), (0, IF.jsx)("div", {
                  className: tF()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== VF
                  }),
                  children: (0, IF.jsx)(iF.d, {
                    loading: null === uF,
                    schematics: null !== uF && void 0 !== uF ? uF : [],
                    onSchematicPicked: function(FF) {
                      const jF = wF.mapOptions.schematicIdList;
                      if (jF.includes(FF.schematicId)) Fj({
                        schematicIdList: jF.filter((jF => jF !== FF.schematicId))
                      });
                      else {
                        if (UF && wF.mapOptions.schematicIdList.length >= UF) return;
                        Fj({
                          schematicIdList: [...wF.mapOptions.schematicIdList, FF.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: wF.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), eF && (0, IF.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, IF.jsx)("div", {
                className: "SectionTitle",
                children: fF("customLobby:listedOptions")
              }), (0, IF.jsxs)("div", {
                className: "SectionBody",
                children: [(0, IF.jsx)(DF.d, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== VF,
                  children: (0, IF.jsx)(vF.e, {
                    onValueChange: (FF, jF) => {
                      PF("description", FF)
                    },
                    maxLength: 100,
                    defaultValue: wF.listedOptions.description
                  })
                }), (0, IF.jsx)(DF.d, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== VF,
                  children: (0, IF.jsx)("div", {
                    className: "OtherInput",
                    children: (0, IF.jsx)("input", {
                      type: "color",
                      value: wF.listedOptions.color,
                      onChange: FF => {
                        PF("color", FF.target.value)
                      }
                    })
                  })
                }), (0, IF.jsx)(DF.d, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== VF,
                  children: (0, IF.jsx)(vF.e, {
                    onValueChange: (FF, jF) => {
                      PF("emojis", FF)
                    },
                    maxLength: 6,
                    defaultValue: wF.listedOptions.emojis
                  })
                })]
              })]
            }), eF && AF && (0, IF.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, IF.jsx)("div", {
                className: "SectionTitle",
                children: fF("customLobby:advancedOptions")
              }), (0, IF.jsxs)("div", {
                className: "SectionBody",
                children: [(0, IF.jsx)(DF.d, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== VF,
                  children: (0, IF.jsx)(vF.e, {
                    onValueChange: (FF, jF) => {
                      NF("worldGenSeed", FF)
                    },
                    maxLength: OF.N
                  })
                }), (0, IF.jsx)(DF.d, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== VF,
                  children: (0, IF.jsx)(DF.c, {
                    checked: wF.worldOptions.disableProtectors,
                    setChecked: FF => {
                      NF("disableProtectors", FF)
                    }
                  })
                }), (0, IF.jsx)(DF.d, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== VF,
                  children: (0, IF.jsx)(DF.c, {
                    checked: wF.worldOptions.disableTribeCreation,
                    setChecked: FF => {
                      NF("disableTribeCreation", FF)
                    }
                  })
                }), (0, IF.jsx)(DF.d, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== VF,
                  children: (0, IF.jsx)("input", {
                    type: "number",
                    max: bF.C,
                    value: null !== (WF = wF.worldOptions.voidDeathHeight) && void 0 !== WF ? WF : "",
                    onChange: FF => {
                      const jF = parseInt(FF.target.value);
                      NF("voidDeathHeight", isNaN(jF) ? null : jF)
                    }
                  })
                }), (0, IF.jsx)(DF.d, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== VF,
                  children: (0, IF.jsx)(DF.c, {
                    checked: wF.worldOptions.disableLobbySpawn,
                    setChecked: FF => {
                      NF("disableLobbySpawn", FF)
                    }
                  })
                }), (0, IF.jsx)(DF.d, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== VF,
                  children: (0, IF.jsx)("input", {
                    type: "number",
                    min: bF.M,
                    max: bF.F,
                    value: null !== (MF = wF.worldOptions.worldBorder) && void 0 !== MF ? MF : "",
                    onChange: FF => {
                      const jF = parseInt(FF.target.value);
                      NF("worldBorder", isNaN(jF) ? null : jF)
                    }
                  })
                }), (0, IF.jsx)(DF.d, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== VF,
                  children: (0, IF.jsx)(DF.c, {
                    checked: wF.worldOptions.disableMobs,
                    setChecked: FF => {
                      NF("disableMobs", FF)
                    }
                  })
                })]
              })]
            }), AF && (0, IF.jsx)(YF.e, {
              callbacks: jj,
              disabled: "Enter" !== VF,
              advancedMode: eF
            })]
          })
        }), (0, IF.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, IF.jsx)(gF.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== VF,
            onClick: () => {
              !async function() {
                if ("Enter" === VF) {
                  EF("Loading"), nF("");
                  try {
                    await qF.c.createCustomLobby(wF), EF("Success")
                  } catch (FF) {
                    nF(FF.message), console.error(FF.message), EF("Enter")
                  }
                }
              }()
            },
            children: fF("general:create")
          }), AF && (0, IF.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": pj || void 0,
            children: (0, IF.jsx)(DF.d, {
              label: "customLobby:showAdvancedOptions",
              disabled: pj,
              onLabelClick: () => {
                GF(!eF)
              },
              children: (0, IF.jsx)(DF.c, {
                checked: eF,
                setChecked: GF
              })
            })
          }), dF && (0, IF.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: dF
          })]
        })]
      })
    }
  },
  38677: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(51),
      WF = pF(5738),
      tF = pF(1429);

    function KF(FF) {
      let {
        locked: jF,
        children: pF
      } = FF;
      const HF = (0, vF.useRef)(null),
        KF = (0, WF.d)(HF, "y");
      return (0, tF.jsx)("div", {
        ref: HF,
        className: oF()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: KF.before,
          CreateCustomLobbyBodyMoreBelow: KF.after
        }),
        "data-pad-ignore": jF || void 0,
        children: pF
      })
    }
  },
  38672: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      f: () => gF
    });
    var HF = pF(51),
      oF = pF(1571),
      vF = pF(1314),
      WF = pF(1545),
      tF = pF(5115),
      KF = pF(6197),
      zF = pF(1429);

    function CF(FF) {
      let {
        loading: jF,
        schematics: pF,
        onSchematicPicked: HF,
        selectedSchematicIdList: oF = [],
        disableAutoExport: KF
      } = FF;
      const {
        t: CF
      } = (0, vF.C)();
      return (0, zF.jsxs)("div", {
        className: "SchematicList",
        children: [jF && (0, zF.jsx)(WF.b, {}), !jF && 0 === pF.length && (0, zF.jsx)("div", {
          className: "NoSchematicsText",
          children: CF("worldBuilder:noSavedSchematic")
        }), !jF && pF.map((FF => (0, zF.jsx)(tF.f, {
          source: {
            type: "schematic",
            schematic: FF
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            HF(FF)
          },
          isSelected: oF.includes(FF.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: FF.isAutoExported && KF,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, FF.schematicId)))]
      })
    }

    function qF(FF) {
      let {
        ownedSchematics: jF,
        currentWorldSchematicId: pF,
        onClose: oF
      } = FF;
      const {
        t: WF
      } = (0, vF.C)(), [tF, qF] = (0, HF.useState)(null);
      return (0, zF.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === tF && (0, zF.jsxs)(zF.Fragment, {
          children: [(0, zF.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: WF("worldBuilder:schematicList")
          }), (0, zF.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: WF("worldBuilder:clickSchematicForOptions")
          }), (0, zF.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, zF.jsx)(CF, {
              loading: !1,
              schematics: jF,
              onSchematicPicked: FF => {
                qF(FF)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== tF && (0, zF.jsx)(KF.f, {
          schematic: tF,
          inSourceWorld: tF.schematicId === pF,
          onSchematicUpdate: FF => {
            qF(FF)
          },
          onClose: () => {
            qF(null), oF()
          }
        })]
      })
    }

    function gF(FF) {
      let {
        ownedSchematics: jF,
        currentWorldSchematicId: pF,
        onClose: HF
      } = FF;
      oF.NotificationProvider.showCustomPopup({
        body: FF => (0, zF.jsx)(qF, {
          ownedSchematics: jF,
          currentWorldSchematicId: pF,
          onClose: FF
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: HF,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38674: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF,
      f: () => CF
    });
    pF(51);
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(5785),
      WF = pF(344),
      tF = pF(1314),
      KF = pF(1429);

    function zF(FF) {
      let {
        value: jF,
        onChange: pF,
        showAll: HF,
        disabled: zF = !1
      } = FF;
      const {
        t: CF
      } = (0, tF.C)();
      return (0, KF.jsxs)("div", {
        className: oF()("BloxdForm GamemodeForm", {
          BasicOptions: !HF
        }),
        children: [(0, KF.jsx)("div", {
          className: "SectionTitle",
          children: CF("classic:defaultGamemode")
        }), (0, KF.jsx)("div", {
          className: "SectionBody",
          children: vF.B.map((FF => HF || (0, vF.v)(FF) ? (0, KF.jsx)("button", {
            type: "button",
            className: oF()("WorldGamemode", {
              Selected: jF === FF
            }),
            disabled: zF,
            onClick: () => {
              pF(FF)
            },
            style: {
              "--background-image": `url(${WF.y[FF]})`
            },
            children: WF.w[FF]
          }, FF) : null))
        })]
      })
    }

    function CF(FF) {
      let {
        mapTypes: jF,
        value: pF,
        onChange: HF,
        showAll: zF,
        disabled: CF = !1,
        children: qF
      } = FF;
      const {
        t: gF
      } = (0, tF.C)();
      return (0, KF.jsxs)("div", {
        className: oF()("BloxdForm MapTypeForm", {
          BasicOptions: !zF
        }),
        children: [(0, KF.jsx)("div", {
          className: "SectionTitle",
          children: gF("customLobby:mapType")
        }), (0, KF.jsx)("div", {
          className: "SectionBody",
          children: jF.map((FF => zF || (0, vF.w)(FF) ? (0, KF.jsx)("button", {
            type: "button",
            className: oF()("MapType", {
              Selected: pF === FF
            }),
            disabled: CF,
            onClick: () => {
              HF(FF)
            },
            style: {
              "--background-image": `url(${WF.o[FF]})`
            },
            children: WF.l[FF]
          }, FF) : null))
        }), qF]
      })
    }
  },
  38670: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);