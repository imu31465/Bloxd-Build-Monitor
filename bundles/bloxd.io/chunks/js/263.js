export const id = 263;
export const ids = [263];
export const modules = {
  38501: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      CreateCustomLobby: () => Yr
    });
    tr(38504);
    var pr = tr(5780),
      sr = tr(72),
      Kr = tr(1920),
      Cr = tr(1218),
      br = tr.n(Cr),
      kr = tr(4672),
      Sr = tr(1244),
      Rr = tr(1330),
      Nr = tr(5741),
      yr = tr(1678),
      qr = tr(38510),
      Br = tr(1317),
      ar = tr(1534),
      er = tr(1735),
      Zr = tr(26),
      vr = tr(1681),
      wr = tr(674),
      xr = tr(6189),
      jr = tr(906),
      gr = tr(1378),
      cr = tr(1362),
      lr = tr(6200),
      fr = tr(1554),
      ur = tr(38513),
      Hr = tr(38515),
      Er = tr(1423);

    function Yr(rr) {
      var Lr, tr, Cr, Yr;
      let {
        gameNameWithVariation: Fr,
        close: ir,
        initialDefaultGamemode: nr
      } = rr;
      const {
        t: Dr
      } = (0, Br.z)(), Tr = (0, er.useNavigatePreserveSearch)(), [Jr, Wr] = (0, sr.useState)("Enter"), [Pr, or] = (0, sr.useState)(""), Or = sr.useRef(null), Ar = null === (Lr = jr.b[Fr]) || void 0 === Lr ? void 0 : Lr.showWorldsInsteadOfCustomLobbies, dr = Ar ? 1 : null === (tr = jr.b[Fr]) || void 0 === tr ? void 0 : tr.customLobbyCustomSchematicLimit, [Ir, Xr] = (0, sr.useState)(!Ar);
      nr || (nr = "classic_creative" === Fr || "classic_creativeFlat" === Fr ? "creative" : "classic" === Fr ? "peaceful" : "survival");
      const Mr = {
        baseOptions: {
          gameNameWithVariation: Ar ? "classic" : Fr,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Fr ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Ar && (Mr.worldOptions = {
        defaultGamemode: nr,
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
      const [hr, mr] = (0, sr.useState)(Mr), [Gr, Qr] = (0, sr.useState)(null);

      function Vr(rr, Lr) {
        mr({
          ...hr,
          baseOptions: {
            ...hr.baseOptions,
            [rr]: Lr
          }
        })
      }

      function zr(rr, Lr) {
        mr({
          ...hr,
          listedOptions: {
            ...hr.listedOptions,
            [rr]: Lr
          }
        })
      }

      function Ur(rr, Lr) {
        mr({
          ...hr,
          worldOptions: {
            ...hr.worldOptions,
            [rr]: Lr
          }
        })
      }

      function rL(rr) {
        mr({
          ...hr,
          mapOptions: {
            ...hr.mapOptions,
            ...rr
          }
        })
      }(0, sr.useEffect)((() => {
        Nr.c.getNewStarterName().then((rr => {
          mr((Lr => "" !== Lr.baseOptions.name ? Lr : {
            ...Lr,
            baseOptions: {
              ...Lr.baseOptions,
              name: rr
            }
          }))
        })).catch((rr => {
          console.error("Error getting new starter name:", rr)
        }))
      }), []), (0, sr.useEffect)((() => {
        "customSchematic" === hr.mapOptions.mapType && null === Gr && (0, Sr.postJsonWithMetricsCookiesAndJsonResponse)(`${Rr.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((rr => {
          Qr(rr)
        }))
      }), [hr.mapOptions.mapType, Gr]);
      const LL = {
          tpRequests: {
            isEnabled: () => !hr.worldOptions.disableTpRequests,
            UH: rr => {
              Ur("disableTpRequests", !rr)
            }
          },
          spawnProtection: {
            isEnabled: () => hr.worldOptions.spawnProtection,
            UH: rr => {
              Ur("spawnProtection", rr)
            }
          },
          spawnReset: {
            isEnabled: () => hr.worldOptions.enableSpawnReset,
            UH: rr => {
              Ur("enableSpawnReset", rr)
            }
          },
          smpMarketplace: {
            isEnabled: () => hr.worldOptions.enableSmpMarketplace,
            UH: rr => {
              Ur("enableSmpMarketplace", rr)
            }
          },
          survivalGuns: {
            isEnabled: () => hr.worldOptions.enableSurvivalGuns,
            UH: rr => {
              Ur("enableSurvivalGuns", rr)
            }
          },
          fallDamage: {
            isEnabled: () => !hr.worldOptions.disableFallDamage,
            UH: rr => {
              Ur("disableFallDamage", !rr)
            }
          },
          dayNight: {
            isEnabled: () => hr.worldOptions.enableDayNight,
            UH: rr => {
              Ur("enableDayNight", rr)
            }
          }
        },
        tL = "Enter" !== Jr,
        pL = (0, Er.jsx)(xr.f, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Jr,
          children: (0, Er.jsx)(Kr.b, {
            domRef: Or,
            onValueChange: (rr, Lr) => {
              const tr = (0, cr.mb)(rr);
              Vr("name", tr), Or.current.value = tr
            },
            maxLength: cr.L,
            defaultValue: hr.baseOptions.name
          })
        });
      return (0, Er.jsxs)("div", {
        className: br()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Jr,
          AdvancedMode: Ir
        }),
        children: ["Success" === Jr && (0, Er.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Er.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Er.jsx)(fr.d, {
              name: "check"
            }), (0, Er.jsx)(vr.d, {})]
          }), (0, Er.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Er.jsx)(yr.j, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Zr.o)("worldCreation"), Tr((0, ar.d)(Fr, hr.baseOptions.name))
              },
              children: Dr("homePage:joinLobbyName", {
                lobbyName: hr.baseOptions.name
              })
            })
          })]
        }), (0, Er.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Er.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Dr(Ar ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, Er.jsx)(Hr.d, {
          locked: tL,
          children: (0, Er.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Ir && pL, Ir && (0, Er.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Er.jsx)("div", {
                className: "SectionTitle",
                children: Dr("customLobby:generalOptions")
              }), (0, Er.jsxs)("div", {
                className: "SectionBody",
                children: [pL, (0, Er.jsx)(xr.f, {
                  label: "customLobby:visibility",
                  circleInfoText: Dr("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Jr,
                  children: (0, Er.jsx)(kr.b, {
                    options: pr.u.map((rr => ({
                      value: rr,
                      label: pr.h[rr]
                    }))),
                    value: hr.baseOptions.visibility,
                    onChange: rr => {
                      Vr("visibility", rr.value)
                    }
                  })
                })]
              })]
            }), Ar && (0, Er.jsx)(ur.e, {
              value: hr.worldOptions.defaultGamemode,
              onChange: rr => {
                Ur("defaultGamemode", rr)
              },
              showAll: Ir,
              disabled: tL
            }), (Ar || !(0, wr.R)(dr) && dr > 0) && (0, Er.jsx)(ur.i, {
              mapTypes: Ar ? pr.J : pr.r,
              value: hr.mapOptions.mapType,
              onChange: rr => {
                const Lr = {
                  mapType: rr
                };
                "customSchematic" !== rr && (Lr.schematicIdList = []), rL(Lr)
              },
              showAll: Ir,
              disabled: tL,
              children: "customSchematic" === hr.mapOptions.mapType && (0, Er.jsxs)(Er.Fragment, {
                children: [(0, Er.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Ar && Dr("customLobby:selectWorldSchematic"), !Ar && Dr("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: dr
                  })]
                }), (0, Er.jsx)("div", {
                  className: br()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Jr
                  }),
                  children: (0, Er.jsx)(qr.c, {
                    loading: null === Gr,
                    schematics: null !== Gr && void 0 !== Gr ? Gr : [],
                    onSchematicPicked: function(rr) {
                      const Lr = hr.mapOptions.schematicIdList;
                      if (Lr.includes(rr.schematicId)) rL({
                        schematicIdList: Lr.filter((Lr => Lr !== rr.schematicId))
                      });
                      else {
                        if (dr && hr.mapOptions.schematicIdList.length >= dr) return;
                        rL({
                          schematicIdList: [...hr.mapOptions.schematicIdList, rr.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: hr.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Ir && (0, Er.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Er.jsx)("div", {
                className: "SectionTitle",
                children: Dr("customLobby:listedOptions")
              }), (0, Er.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Er.jsx)(xr.f, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Jr,
                  children: (0, Er.jsx)(Kr.b, {
                    onValueChange: (rr, Lr) => {
                      zr("description", rr)
                    },
                    maxLength: 100,
                    defaultValue: hr.listedOptions.description
                  })
                }), (0, Er.jsx)(xr.f, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Jr,
                  children: (0, Er.jsx)("div", {
                    className: "OtherInput",
                    children: (0, Er.jsx)("input", {
                      type: "color",
                      value: hr.listedOptions.color,
                      onChange: rr => {
                        zr("color", rr.target.value)
                      }
                    })
                  })
                }), (0, Er.jsx)(xr.f, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Jr,
                  children: (0, Er.jsx)(Kr.b, {
                    onValueChange: (rr, Lr) => {
                      zr("emojis", rr)
                    },
                    maxLength: 6,
                    defaultValue: hr.listedOptions.emojis
                  })
                })]
              })]
            }), Ir && Ar && (0, Er.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Er.jsx)("div", {
                className: "SectionTitle",
                children: Dr("customLobby:advancedOptions")
              }), (0, Er.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Er.jsx)(xr.f, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Jr,
                  children: (0, Er.jsx)(Kr.b, {
                    onValueChange: (rr, Lr) => {
                      Ur("worldGenSeed", rr)
                    },
                    maxLength: cr.L
                  })
                }), (0, Er.jsx)(xr.f, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Jr,
                  children: (0, Er.jsx)(xr.b, {
                    checked: hr.worldOptions.disableProtectors,
                    setChecked: rr => {
                      Ur("disableProtectors", rr)
                    }
                  })
                }), (0, Er.jsx)(xr.f, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Jr,
                  children: (0, Er.jsx)(xr.b, {
                    checked: hr.worldOptions.disableTribeCreation,
                    setChecked: rr => {
                      Ur("disableTribeCreation", rr)
                    }
                  })
                }), (0, Er.jsx)(xr.f, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Jr,
                  children: (0, Er.jsx)("input", {
                    type: "number",
                    max: gr.F,
                    value: null !== (Cr = hr.worldOptions.voidDeathHeight) && void 0 !== Cr ? Cr : "",
                    onChange: rr => {
                      const Lr = parseInt(rr.target.value);
                      Ur("voidDeathHeight", isNaN(Lr) ? null : Lr)
                    }
                  })
                }), (0, Er.jsx)(xr.f, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Jr,
                  children: (0, Er.jsx)(xr.b, {
                    checked: hr.worldOptions.disableLobbySpawn,
                    setChecked: rr => {
                      Ur("disableLobbySpawn", rr)
                    }
                  })
                }), (0, Er.jsx)(xr.f, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Jr,
                  children: (0, Er.jsx)("input", {
                    type: "number",
                    min: gr.L,
                    max: gr.H,
                    value: null !== (Yr = hr.worldOptions.worldBorder) && void 0 !== Yr ? Yr : "",
                    onChange: rr => {
                      const Lr = parseInt(rr.target.value);
                      Ur("worldBorder", isNaN(Lr) ? null : Lr)
                    }
                  })
                }), (0, Er.jsx)(xr.f, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Jr,
                  children: (0, Er.jsx)(xr.b, {
                    checked: hr.worldOptions.disableMobs,
                    setChecked: rr => {
                      Ur("disableMobs", rr)
                    }
                  })
                })]
              })]
            }), Ar && (0, Er.jsx)(lr.d, {
              callbacks: LL,
              disabled: "Enter" !== Jr,
              advancedMode: Ir
            })]
          })
        }), (0, Er.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Er.jsx)(yr.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Jr,
            onClick: () => {
              !async function() {
                if ("Enter" === Jr) {
                  Wr("Loading"), or("");
                  try {
                    await Nr.c.createCustomLobby(hr), Wr("Success")
                  } catch (rr) {
                    or(rr.message), console.error(rr.message), Wr("Enter")
                  }
                }
              }()
            },
            children: Dr("general:create")
          }), Ar && (0, Er.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": tL || void 0,
            children: (0, Er.jsx)(xr.f, {
              label: "customLobby:showAdvancedOptions",
              disabled: tL,
              onLabelClick: () => {
                Xr(!Ir)
              },
              children: (0, Er.jsx)(xr.b, {
                checked: Ir,
                setChecked: Xr
              })
            })
          }), Pr && (0, Er.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Pr
          })]
        })]
      })
    }
  },
  38515: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(72),
      Cr = tr(5728),
      br = tr(1423);

    function kr(rr) {
      let {
        locked: Lr,
        children: tr
      } = rr;
      const pr = (0, Kr.useRef)(null),
        kr = (0, Cr.b)(pr, "y");
      return (0, br.jsx)("div", {
        ref: pr,
        className: sr()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: kr.before,
          CreateCustomLobbyBodyMoreBelow: kr.after
        }),
        "data-pad-ignore": Lr || void 0,
        children: tr
      })
    }
  },
  38510: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr,
      g: () => yr
    });
    var pr = tr(72),
      sr = tr(1583),
      Kr = tr(1317),
      Cr = tr(1548),
      br = tr(5076),
      kr = tr(6185),
      Sr = tr(1423);

    function Rr(rr) {
      let {
        loading: Lr,
        schematics: tr,
        onSchematicPicked: pr,
        selectedSchematicIdList: sr = [],
        disableAutoExport: kr
      } = rr;
      const {
        t: Rr
      } = (0, Kr.z)();
      return (0, Sr.jsxs)("div", {
        className: "SchematicList",
        children: [Lr && (0, Sr.jsx)(Cr.e, {}), !Lr && 0 === tr.length && (0, Sr.jsx)("div", {
          className: "NoSchematicsText",
          children: Rr("worldBuilder:noSavedSchematic")
        }), !Lr && tr.map((rr => (0, Sr.jsx)(br.d, {
          source: {
            type: "schematic",
            schematic: rr
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            pr(rr)
          },
          isSelected: sr.includes(rr.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: rr.isAutoExported && kr,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, rr.schematicId)))]
      })
    }

    function Nr(rr) {
      let {
        ownedSchematics: Lr,
        currentWorldSchematicId: tr,
        onClose: sr
      } = rr;
      const {
        t: Cr
      } = (0, Kr.z)(), [br, Nr] = (0, pr.useState)(null);
      return (0, Sr.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === br && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Cr("worldBuilder:schematicList")
          }), (0, Sr.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Cr("worldBuilder:clickSchematicForOptions")
          }), (0, Sr.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Sr.jsx)(Rr, {
              loading: !1,
              schematics: Lr,
              onSchematicPicked: rr => {
                Nr(rr)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== br && (0, Sr.jsx)(kr.h, {
          schematic: br,
          inSourceWorld: br.schematicId === tr,
          onSchematicUpdate: rr => {
            Nr(rr)
          },
          onClose: () => {
            Nr(null), sr()
          }
        })]
      })
    }

    function yr(rr) {
      let {
        ownedSchematics: Lr,
        currentWorldSchematicId: tr,
        onClose: pr
      } = rr;
      sr.NotificationProvider.showCustomPopup({
        body: rr => (0, Sr.jsx)(Nr, {
          ownedSchematics: Lr,
          currentWorldSchematicId: tr,
          onClose: rr
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: pr,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38513: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Sr,
      i: () => Rr
    });
    tr(72);
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(5780),
      Cr = tr(375),
      br = tr(1317),
      kr = tr(1423);

    function Sr(rr) {
      let {
        value: Lr,
        onChange: tr,
        showAll: pr,
        disabled: Sr = !1
      } = rr;
      const {
        t: Rr
      } = (0, br.z)();
      return (0, kr.jsxs)("div", {
        className: sr()("BloxdForm GamemodeForm", {
          BasicOptions: !pr
        }),
        children: [(0, kr.jsx)("div", {
          className: "SectionTitle",
          children: Rr("classic:defaultGamemode")
        }), (0, kr.jsx)("div", {
          className: "SectionBody",
          children: Kr.I.map((rr => pr || (0, Kr.z)(rr) ? (0, kr.jsx)("button", {
            type: "button",
            className: sr()("WorldGamemode", {
              Selected: Lr === rr
            }),
            disabled: Sr,
            onClick: () => {
              tr(rr)
            },
            style: {
              "--background-image": `url(${Cr.r[rr]})`
            },
            children: Cr.q[rr]
          }, rr) : null))
        })]
      })
    }

    function Rr(rr) {
      let {
        mapTypes: Lr,
        value: tr,
        onChange: pr,
        showAll: Sr,
        disabled: Rr = !1,
        children: Nr
      } = rr;
      const {
        t: yr
      } = (0, br.z)();
      return (0, kr.jsxs)("div", {
        className: sr()("BloxdForm MapTypeForm", {
          BasicOptions: !Sr
        }),
        children: [(0, kr.jsx)("div", {
          className: "SectionTitle",
          children: yr("customLobby:mapType")
        }), (0, kr.jsx)("div", {
          className: "SectionBody",
          children: Lr.map((rr => Sr || (0, Kr.D)(rr) ? (0, kr.jsx)("button", {
            type: "button",
            className: sr()("MapType", {
              Selected: tr === rr
            }),
            disabled: Rr,
            onClick: () => {
              pr(rr)
            },
            style: {
              "--background-image": `url(${Cr.m[rr]})`
            },
            children: Cr.k[rr]
          }, rr) : null))
        }), Nr]
      })
    }
  },
  38504: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);