export const id = 146;
export const ids = [146];
export const modules = {
  7176: (rr, Wr, or) => {
    var mr = or(7179);

    function xr() {}

    function Vr() {}
    Vr.resetWarningCache = xr, rr.exports = function() {
      function rr(rr, Wr, or, xr, Vr, Zr) {
        if (Zr !== mr) {
          var dr = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dr.name = "Invariant Violation", dr
        }
      }

      function Wr() {
        return rr
      }
      rr.isRequired = rr;
      var or = {
        array: rr,
        bigint: rr,
        bool: rr,
        func: rr,
        number: rr,
        object: rr,
        string: rr,
        symbol: rr,
        any: rr,
        arrayOf: Wr,
        element: rr,
        elementType: rr,
        instanceOf: Wr,
        node: rr,
        objectOf: Wr,
        oneOf: Wr,
        oneOfType: Wr,
        shape: Wr,
        exact: Wr,
        checkPropTypes: Vr,
        resetWarningCache: xr
      };
      return or.PropTypes = or, or
    }
  },
  7174: (rr, Wr, or) => {
    rr.exports = or(7176)()
  },
  7179: rr => {
    rr.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37069: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      CreateCustomLobby: () => wr
    });
    or(37071);
    var mr = or(6364),
      xr = or(68),
      Vr = or(2016),
      Zr = or(1247),
      dr = or.n(Zr),
      Rr = or(5452),
      gr = or(1270),
      Xr = or(1343),
      nr = or(2713),
      Sr = or(1733),
      Er = or(37077),
      Br = or(1329),
      Nr = or(119),
      Ur = or(1806),
      zr = or(20),
      Dr = or(1737),
      pr = or(699),
      Kr = or(7131),
      Lr = or(125),
      lr = or(727),
      Qr = or(400),
      Fr = or(7139),
      ar = or(1644),
      Cr = or(37081),
      Ar = or(37084),
      fr = or(1425);

    function wr(rr) {
      var Wr, or, Zr, wr;
      let {
        gameNameWithVariation: Or,
        close: kr,
        initialDefaultGamemode: hr
      } = rr;
      const {
        t: cr
      } = (0, Br.v)(), br = (0, Ur.useNavigatePreserveSearch)(), [Gr, tr] = (0, xr.useState)("Enter"), [er, Ir] = (0, xr.useState)(""), vr = xr.useRef(null), Mr = null === (Wr = Lr.c[Or]) || void 0 === Wr ? void 0 : Wr.showWorldsInsteadOfCustomLobbies, Jr = Mr ? 1 : null === (or = Lr.c[Or]) || void 0 === or ? void 0 : or.customLobbyCustomSchematicLimit, [qr, Hr] = (0, xr.useState)(!Mr);
      hr || (hr = "classic_creative" === Or || "classic_creativeFlat" === Or ? "creative" : "classic" === Or ? "peaceful" : "survival");
      const ur = {
        baseOptions: {
          gameNameWithVariation: Mr ? "classic" : Or,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Or ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Mr && (ur.worldOptions = {
        defaultGamemode: hr,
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
      const [Tr, Yr] = (0, xr.useState)(ur), [sr, yr] = (0, xr.useState)(null);

      function ir(rr, Wr) {
        Yr({
          ...Tr,
          baseOptions: {
            ...Tr.baseOptions,
            [rr]: Wr
          }
        })
      }

      function Pr(rr, Wr) {
        Yr({
          ...Tr,
          listedOptions: {
            ...Tr.listedOptions,
            [rr]: Wr
          }
        })
      }

      function jr(rr, Wr) {
        Yr({
          ...Tr,
          worldOptions: {
            ...Tr.worldOptions,
            [rr]: Wr
          }
        })
      }

      function rW(rr) {
        Yr({
          ...Tr,
          mapOptions: {
            ...Tr.mapOptions,
            ...rr
          }
        })
      }(0, xr.useEffect)((() => {
        nr.d.getNewStarterName().then((rr => {
          Yr((Wr => "" !== Wr.baseOptions.name ? Wr : {
            ...Wr,
            baseOptions: {
              ...Wr.baseOptions,
              name: rr
            }
          }))
        })).catch((rr => {
          console.error("Error getting new starter name:", rr)
        }))
      }), []), (0, xr.useEffect)((() => {
        "customSchematic" === Tr.mapOptions.mapType && null === sr && (0, gr.postJsonWithMetricsCookiesAndJsonResponse)(`${Xr.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((rr => {
          yr(rr)
        }))
      }), [Tr.mapOptions.mapType, sr]);
      const WW = {
          tpRequests: {
            isEnabled: () => !Tr.worldOptions.disableTpRequests,
            YF: rr => {
              jr("disableTpRequests", !rr)
            }
          },
          spawnProtection: {
            isEnabled: () => Tr.worldOptions.spawnProtection,
            YF: rr => {
              jr("spawnProtection", rr)
            }
          },
          spawnReset: {
            isEnabled: () => Tr.worldOptions.enableSpawnReset,
            YF: rr => {
              jr("enableSpawnReset", rr)
            }
          },
          smpMarketplace: {
            isEnabled: () => Tr.worldOptions.enableSmpMarketplace,
            YF: rr => {
              jr("enableSmpMarketplace", rr)
            }
          },
          survivalGuns: {
            isEnabled: () => Tr.worldOptions.enableSurvivalGuns,
            YF: rr => {
              jr("enableSurvivalGuns", rr)
            }
          },
          fallDamage: {
            isEnabled: () => !Tr.worldOptions.disableFallDamage,
            YF: rr => {
              jr("disableFallDamage", !rr)
            }
          },
          dayNight: {
            isEnabled: () => Tr.worldOptions.enableDayNight,
            YF: rr => {
              jr("enableDayNight", rr)
            }
          }
        },
        oW = "Enter" !== Gr,
        mW = (0, fr.jsx)(Kr.h, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Gr,
          children: (0, fr.jsx)(Vr.e, {
            domRef: vr,
            onValueChange: (rr, Wr) => {
              const or = (0, Qr.bb)(rr);
              ir("name", or), vr.current.value = or
            },
            maxLength: Qr.A,
            defaultValue: Tr.baseOptions.name
          })
        });
      return (0, fr.jsxs)("div", {
        className: dr()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Gr,
          AdvancedMode: qr
        }),
        children: ["Success" === Gr && (0, fr.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, fr.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, fr.jsx)(ar.e, {
              name: "check"
            }), (0, fr.jsx)(Dr.d, {})]
          }), (0, fr.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, fr.jsx)(Sr.n, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, zr.o)("worldCreation"), br((0, Nr.b)(Or, Tr.baseOptions.name))
              },
              children: cr("homePage:joinLobbyName", {
                lobbyName: Tr.baseOptions.name
              })
            })
          })]
        }), (0, fr.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, fr.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: cr(Mr ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, fr.jsx)(Ar.c, {
          locked: oW,
          children: (0, fr.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!qr && mW, qr && (0, fr.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, fr.jsx)("div", {
                className: "SectionTitle",
                children: cr("customLobby:generalOptions")
              }), (0, fr.jsxs)("div", {
                className: "SectionBody",
                children: [mW, (0, fr.jsx)(Kr.h, {
                  label: "customLobby:visibility",
                  circleInfoText: cr("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)(Rr.e, {
                    options: mr.r.map((rr => ({
                      value: rr,
                      label: mr.g[rr]
                    }))),
                    value: Tr.baseOptions.visibility,
                    onChange: rr => {
                      ir("visibility", rr.value)
                    }
                  })
                })]
              })]
            }), Mr && (0, fr.jsx)(Cr.d, {
              value: Tr.worldOptions.defaultGamemode,
              onChange: rr => {
                jr("defaultGamemode", rr)
              },
              showAll: qr,
              disabled: oW
            }), (Mr || !(0, pr.E)(Jr) && Jr > 0) && (0, fr.jsx)(Cr.g, {
              mapTypes: Mr ? mr.I : mr.q,
              value: Tr.mapOptions.mapType,
              onChange: rr => {
                const Wr = {
                  mapType: rr
                };
                "customSchematic" !== rr && (Wr.schematicIdList = []), rW(Wr)
              },
              showAll: qr,
              disabled: oW,
              children: "customSchematic" === Tr.mapOptions.mapType && (0, fr.jsxs)(fr.Fragment, {
                children: [(0, fr.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Mr && cr("customLobby:selectWorldSchematic"), !Mr && cr("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Jr
                  })]
                }), (0, fr.jsx)("div", {
                  className: dr()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Gr
                  }),
                  children: (0, fr.jsx)(Er.c, {
                    loading: null === sr,
                    schematics: null !== sr && void 0 !== sr ? sr : [],
                    onSchematicPicked: function(rr) {
                      const Wr = Tr.mapOptions.schematicIdList;
                      if (Wr.includes(rr.schematicId)) rW({
                        schematicIdList: Wr.filter((Wr => Wr !== rr.schematicId))
                      });
                      else {
                        if (Jr && Tr.mapOptions.schematicIdList.length >= Jr) return;
                        rW({
                          schematicIdList: [...Tr.mapOptions.schematicIdList, rr.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Tr.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), qr && (0, fr.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, fr.jsx)("div", {
                className: "SectionTitle",
                children: cr("customLobby:listedOptions")
              }), (0, fr.jsxs)("div", {
                className: "SectionBody",
                children: [(0, fr.jsx)(Kr.h, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)(Vr.e, {
                    onValueChange: (rr, Wr) => {
                      Pr("description", rr)
                    },
                    maxLength: 100,
                    defaultValue: Tr.listedOptions.description
                  })
                }), (0, fr.jsx)(Kr.h, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)("div", {
                    className: "OtherInput",
                    children: (0, fr.jsx)("input", {
                      type: "color",
                      value: Tr.listedOptions.color,
                      onChange: rr => {
                        Pr("color", rr.target.value)
                      }
                    })
                  })
                }), (0, fr.jsx)(Kr.h, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)(Vr.e, {
                    onValueChange: (rr, Wr) => {
                      Pr("emojis", rr)
                    },
                    maxLength: 6,
                    defaultValue: Tr.listedOptions.emojis
                  })
                })]
              })]
            }), qr && Mr && (0, fr.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, fr.jsx)("div", {
                className: "SectionTitle",
                children: cr("customLobby:advancedOptions")
              }), (0, fr.jsxs)("div", {
                className: "SectionBody",
                children: [(0, fr.jsx)(Kr.h, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)(Vr.e, {
                    onValueChange: (rr, Wr) => {
                      jr("worldGenSeed", rr)
                    },
                    maxLength: Qr.A
                  })
                }), (0, fr.jsx)(Kr.h, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)(Kr.e, {
                    checked: Tr.worldOptions.disableProtectors,
                    setChecked: rr => {
                      jr("disableProtectors", rr)
                    }
                  })
                }), (0, fr.jsx)(Kr.h, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)(Kr.e, {
                    checked: Tr.worldOptions.disableTribeCreation,
                    setChecked: rr => {
                      jr("disableTribeCreation", rr)
                    }
                  })
                }), (0, fr.jsx)(Kr.h, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)("input", {
                    type: "number",
                    max: lr.B,
                    value: null !== (Zr = Tr.worldOptions.voidDeathHeight) && void 0 !== Zr ? Zr : "",
                    onChange: rr => {
                      const Wr = parseInt(rr.target.value);
                      jr("voidDeathHeight", isNaN(Wr) ? null : Wr)
                    }
                  })
                }), (0, fr.jsx)(Kr.h, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)(Kr.e, {
                    checked: Tr.worldOptions.disableLobbySpawn,
                    setChecked: rr => {
                      jr("disableLobbySpawn", rr)
                    }
                  })
                }), (0, fr.jsx)(Kr.h, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)("input", {
                    type: "number",
                    min: lr.K,
                    max: lr.D,
                    value: null !== (wr = Tr.worldOptions.worldBorder) && void 0 !== wr ? wr : "",
                    onChange: rr => {
                      const Wr = parseInt(rr.target.value);
                      jr("worldBorder", isNaN(Wr) ? null : Wr)
                    }
                  })
                }), (0, fr.jsx)(Kr.h, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)(Kr.e, {
                    checked: Tr.worldOptions.disableMobs,
                    setChecked: rr => {
                      jr("disableMobs", rr)
                    }
                  })
                }), (0, fr.jsx)(Kr.h, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== Gr,
                  children: (0, fr.jsx)(Kr.e, {
                    checked: !0 === Tr.worldOptions.disableReplays,
                    setChecked: rr => {
                      jr("disableReplays", rr)
                    }
                  })
                })]
              })]
            }), Mr && (0, fr.jsx)(Fr.c, {
              callbacks: WW,
              disabled: "Enter" !== Gr,
              advancedMode: qr
            })]
          })
        }), (0, fr.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, fr.jsx)(Sr.n, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Gr,
            onClick: () => {
              !async function() {
                if ("Enter" === Gr) {
                  tr("Loading"), Ir("");
                  try {
                    await nr.d.createCustomLobby(Tr), tr("Success")
                  } catch (rr) {
                    Ir(rr.message), console.error(rr.message), tr("Enter")
                  }
                }
              }()
            },
            children: cr("general:create")
          }), Mr && (0, fr.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": oW || void 0,
            children: (0, fr.jsx)(Kr.h, {
              label: "customLobby:showAdvancedOptions",
              disabled: oW,
              onLabelClick: () => {
                Hr(!qr)
              },
              children: (0, fr.jsx)(Kr.e, {
                checked: qr,
                setChecked: Hr
              })
            })
          }), er && (0, fr.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: er
          })]
        })]
      })
    }
  },
  37084: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Rr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(68),
      Zr = or(6318),
      dr = or(1425);

    function Rr(rr) {
      let {
        locked: Wr,
        children: or
      } = rr;
      const mr = (0, Vr.useRef)(null),
        Rr = (0, Zr.g)(mr, "y");
      return (0, dr.jsx)("div", {
        ref: mr,
        className: xr()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Rr.before,
          CreateCustomLobbyBodyMoreBelow: Rr.after
        }),
        "data-pad-ignore": Wr || void 0,
        children: or
      })
    }
  },
  37077: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr,
      g: () => Sr
    });
    var mr = or(68),
      xr = or(1604),
      Vr = or(1329),
      Zr = or(1743),
      dr = or(5832),
      Rr = or(7127),
      gr = or(1425);

    function Xr(rr) {
      let {
        loading: Wr,
        schematics: or,
        onSchematicPicked: mr,
        selectedSchematicIdList: xr = [],
        disableAutoExport: Rr
      } = rr;
      const {
        t: Xr
      } = (0, Vr.v)();
      return (0, gr.jsxs)("div", {
        className: "SchematicList",
        children: [Wr && (0, gr.jsx)(Zr.d, {}), !Wr && 0 === or.length && (0, gr.jsx)("div", {
          className: "NoSchematicsText",
          children: Xr("worldBuilder:noSavedSchematic")
        }), !Wr && or.map((rr => (0, gr.jsx)(dr.e, {
          source: {
            type: "schematic",
            schematic: rr
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            mr(rr)
          },
          isSelected: xr.includes(rr.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: rr.isAutoExported && Rr,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, rr.schematicId)))]
      })
    }

    function nr(rr) {
      let {
        ownedSchematics: Wr,
        currentWorldSchematicId: or,
        onClose: xr
      } = rr;
      const {
        t: Zr
      } = (0, Vr.v)(), [dr, nr] = (0, mr.useState)(null);
      return (0, gr.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === dr && (0, gr.jsxs)(gr.Fragment, {
          children: [(0, gr.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Zr("worldBuilder:schematicList")
          }), (0, gr.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Zr("worldBuilder:clickSchematicForOptions")
          }), (0, gr.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, gr.jsx)(Xr, {
              loading: !1,
              schematics: Wr,
              onSchematicPicked: rr => {
                nr(rr)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== dr && (0, gr.jsx)(Rr.h, {
          schematic: dr,
          inSourceWorld: dr.schematicId === or,
          onSchematicUpdate: rr => {
            nr(rr)
          },
          onClose: () => {
            nr(null), xr()
          }
        })]
      })
    }

    function Sr(rr) {
      let {
        ownedSchematics: Wr,
        currentWorldSchematicId: or,
        onClose: mr
      } = rr;
      xr.NotificationProvider.showCustomPopup({
        body: rr => (0, gr.jsx)(nr, {
          ownedSchematics: Wr,
          currentWorldSchematicId: or,
          onClose: rr
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: mr,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37081: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => gr,
      g: () => Xr
    });
    or(68);
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(6364),
      Zr = or(412),
      dr = or(1329),
      Rr = or(1425);

    function gr(rr) {
      let {
        value: Wr,
        onChange: or,
        showAll: mr,
        disabled: gr = !1
      } = rr;
      const {
        t: Xr
      } = (0, dr.v)();
      return (0, Rr.jsxs)("div", {
        className: xr()("BloxdForm GamemodeForm", {
          BasicOptions: !mr
        }),
        children: [(0, Rr.jsx)("div", {
          className: "SectionTitle",
          children: Xr("classic:defaultGamemode")
        }), (0, Rr.jsx)("div", {
          className: "SectionBody",
          children: Vr.E.map((rr => mr || (0, Vr.w)(rr) ? (0, Rr.jsx)("button", {
            type: "button",
            className: xr()("WorldGamemode", {
              Selected: Wr === rr
            }),
            disabled: gr,
            onClick: () => {
              or(rr)
            },
            style: {
              "--background-image": `url(${Zr.v[rr]})`
            },
            children: Zr.s[rr]
          }, rr) : null))
        })]
      })
    }

    function Xr(rr) {
      let {
        mapTypes: Wr,
        value: or,
        onChange: mr,
        showAll: gr,
        disabled: Xr = !1,
        children: nr
      } = rr;
      const {
        t: Sr
      } = (0, dr.v)();
      return (0, Rr.jsxs)("div", {
        className: xr()("BloxdForm MapTypeForm", {
          BasicOptions: !gr
        }),
        children: [(0, Rr.jsx)("div", {
          className: "SectionTitle",
          children: Sr("customLobby:mapType")
        }), (0, Rr.jsx)("div", {
          className: "SectionBody",
          children: Wr.map((rr => gr || (0, Vr.z)(rr) ? (0, Rr.jsx)("button", {
            type: "button",
            className: xr()("MapType", {
              Selected: or === rr
            }),
            disabled: Xr,
            onClick: () => {
              mr(rr)
            },
            style: {
              "--background-image": `url(${Zr.l[rr]})`
            },
            children: Zr.i[rr]
          }, rr) : null))
        }), nr]
      })
    }
  },
  37071: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);