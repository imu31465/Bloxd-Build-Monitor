export const id = 146;
export const ids = [146];
export const modules = {
  7148: (ff, tf, If) => {
    var bf = If(7154);

    function ef() {}

    function Lf() {}
    Lf.resetWarningCache = ef, ff.exports = function() {
      function ff(ff, tf, If, ef, Lf, nf) {
        if (nf !== bf) {
          var Ef = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ef.name = "Invariant Violation", Ef
        }
      }

      function tf() {
        return ff
      }
      ff.isRequired = ff;
      var If = {
        array: ff,
        bigint: ff,
        bool: ff,
        func: ff,
        number: ff,
        object: ff,
        string: ff,
        symbol: ff,
        any: ff,
        arrayOf: tf,
        element: ff,
        elementType: ff,
        instanceOf: tf,
        node: ff,
        objectOf: tf,
        oneOf: tf,
        oneOfType: tf,
        shape: tf,
        exact: tf,
        checkPropTypes: Lf,
        resetWarningCache: ef
      };
      return If.PropTypes = If, If
    }
  },
  7143: (ff, tf, If) => {
    ff.exports = If(7148)()
  },
  7154: ff => {
    ff.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37059: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      CreateCustomLobby: () => Af
    });
    If(37063);
    var bf = If(6368),
      ef = If(77),
      Lf = If(2061),
      nf = If(1293),
      Ef = If.n(nf),
      af = If(5414),
      df = If(1303),
      sf = If(1387),
      Df = If(2802),
      zf = If(1768),
      uf = If(37066),
      Xf = If(1379),
      of = If(111),
      Cf = If(1845),
      wf = If(22),
      Uf = If(1773),
      Jf = If(730),
      rf = If(7092),
      Tf = If(120),
      Of = If(755),
      kf = If(429),
      Kf = If(7100),
      lf = If(1686),
      Bf = If(37074),
      Qf = If(37081),
      Yf = If(1474);

    function Af(ff) {
      var tf, If, nf, Af;
      let {
        gameNameWithVariation: Sf,
        close: Vf,
        initialDefaultGamemode: jf
      } = ff;
      const {
        t: Rf
      } = (0, Xf.B)(), Pf = (0, Cf.useNavigatePreserveSearch)(), [yf, mf] = (0, ef.useState)("Enter"), [hf, vf] = (0, ef.useState)(""), Nf = ef.useRef(null), Gf = null === (tf = Tf.e[Sf]) || void 0 === tf ? void 0 : tf.showWorldsInsteadOfCustomLobbies, Zf = Gf ? 1 : null === (If = Tf.e[Sf]) || void 0 === If ? void 0 : If.customLobbyCustomSchematicLimit, [xf, Mf] = (0, ef.useState)(!Gf);
      jf || (jf = "classic_creative" === Sf || "classic_creativeFlat" === Sf ? "creative" : "classic" === Sf ? "peaceful" : "survival");
      const Wf = {
        baseOptions: {
          gameNameWithVariation: Gf ? "classic" : Sf,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Sf ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Gf && (Wf.worldOptions = {
        defaultGamemode: jf,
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
      const [qf, gf] = (0, ef.useState)(Wf), [pf, Ff] = (0, ef.useState)(null);

      function Hf(ff, tf) {
        gf({
          ...qf,
          baseOptions: {
            ...qf.baseOptions,
            [ff]: tf
          }
        })
      }

      function ft(ff, tf) {
        gf({
          ...qf,
          listedOptions: {
            ...qf.listedOptions,
            [ff]: tf
          }
        })
      }

      function tt(ff, tf) {
        gf({
          ...qf,
          worldOptions: {
            ...qf.worldOptions,
            [ff]: tf
          }
        })
      }

      function It(ff) {
        gf({
          ...qf,
          mapOptions: {
            ...qf.mapOptions,
            ...ff
          }
        })
      }(0, ef.useEffect)((() => {
        Df.e.getNewStarterName().then((ff => {
          gf((tf => "" !== tf.baseOptions.name ? tf : {
            ...tf,
            baseOptions: {
              ...tf.baseOptions,
              name: ff
            }
          }))
        })).catch((ff => {
          console.error("Error getting new starter name:", ff)
        }))
      }), []), (0, ef.useEffect)((() => {
        "customSchematic" === qf.mapOptions.mapType && null === pf && (0, df.postJsonWithMetricsCookiesAndJsonResponse)(`${sf.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ff => {
          Ff(ff)
        }))
      }), [qf.mapOptions.mapType, pf]);
      const bt = {
          tpRequests: {
            isEnabled: () => !qf.worldOptions.disableTpRequests,
            XT: ff => {
              tt("disableTpRequests", !ff)
            }
          },
          spawnProtection: {
            isEnabled: () => qf.worldOptions.spawnProtection,
            XT: ff => {
              tt("spawnProtection", ff)
            }
          },
          spawnReset: {
            isEnabled: () => qf.worldOptions.enableSpawnReset,
            XT: ff => {
              tt("enableSpawnReset", ff)
            }
          },
          smpMarketplace: {
            isEnabled: () => qf.worldOptions.enableSmpMarketplace,
            XT: ff => {
              tt("enableSmpMarketplace", ff)
            }
          },
          survivalGuns: {
            isEnabled: () => qf.worldOptions.enableSurvivalGuns,
            XT: ff => {
              tt("enableSurvivalGuns", ff)
            }
          },
          fallDamage: {
            isEnabled: () => !qf.worldOptions.disableFallDamage,
            XT: ff => {
              tt("disableFallDamage", !ff)
            }
          },
          dayNight: {
            isEnabled: () => qf.worldOptions.enableDayNight,
            XT: ff => {
              tt("enableDayNight", ff)
            }
          }
        },
        et = "Enter" !== yf,
        Lt = (0, Yf.jsx)(rf.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== yf,
          children: (0, Yf.jsx)(Lf.d, {
            domRef: Nf,
            onValueChange: (ff, tf) => {
              const If = (0, kf.ab)(ff);
              Hf("name", If), Nf.current.value = If
            },
            maxLength: kf.B,
            defaultValue: qf.baseOptions.name
          })
        });
      return (0, Yf.jsxs)("div", {
        className: Ef()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === yf,
          AdvancedMode: xf
        }),
        children: ["Success" === yf && (0, Yf.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Yf.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Yf.jsx)(lf.b, {
              name: "check"
            }), (0, Yf.jsx)(Uf.e, {})]
          }), (0, Yf.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Yf.jsx)(zf.q, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, wf.j)("worldCreation"), Pf((0, of.b)(Sf, qf.baseOptions.name))
              },
              children: Rf("homePage:joinLobbyName", {
                lobbyName: qf.baseOptions.name
              })
            })
          })]
        }), (0, Yf.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Yf.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Rf(Gf ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, Yf.jsx)(Qf.e, {
          locked: et,
          children: (0, Yf.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!xf && Lt, xf && (0, Yf.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Yf.jsx)("div", {
                className: "SectionTitle",
                children: Rf("customLobby:generalOptions")
              }), (0, Yf.jsxs)("div", {
                className: "SectionBody",
                children: [Lt, (0, Yf.jsx)(rf.e, {
                  label: "customLobby:visibility",
                  circleInfoText: Rf("customLobby:visibilityDescription"),
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)(af.d, {
                    options: bf.t.map((ff => ({
                      value: ff,
                      label: bf.d[ff]
                    }))),
                    value: qf.baseOptions.visibility,
                    onChange: ff => {
                      Hf("visibility", ff.value)
                    }
                  })
                })]
              })]
            }), Gf && (0, Yf.jsx)(Bf.c, {
              value: qf.worldOptions.defaultGamemode,
              onChange: ff => {
                tt("defaultGamemode", ff)
              },
              showAll: xf,
              disabled: et
            }), (Gf || !(0, Jf.D)(Zf) && Zf > 0) && (0, Yf.jsx)(Bf.e, {
              mapTypes: Gf ? bf.D : bf.p,
              value: qf.mapOptions.mapType,
              onChange: ff => {
                const tf = {
                  mapType: ff
                };
                "customSchematic" !== ff && (tf.schematicIdList = []), It(tf)
              },
              showAll: xf,
              disabled: et,
              children: "customSchematic" === qf.mapOptions.mapType && (0, Yf.jsxs)(Yf.Fragment, {
                children: [(0, Yf.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Gf && Rf("customLobby:selectWorldSchematic"), !Gf && Rf("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Zf
                  })]
                }), (0, Yf.jsx)("div", {
                  className: Ef()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== yf
                  }),
                  children: (0, Yf.jsx)(uf.d, {
                    loading: null === pf,
                    schematics: null !== pf && void 0 !== pf ? pf : [],
                    onSchematicPicked: function(ff) {
                      const tf = qf.mapOptions.schematicIdList;
                      if (tf.includes(ff.schematicId)) It({
                        schematicIdList: tf.filter((tf => tf !== ff.schematicId))
                      });
                      else {
                        if (Zf && qf.mapOptions.schematicIdList.length >= Zf) return;
                        It({
                          schematicIdList: [...qf.mapOptions.schematicIdList, ff.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: qf.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), xf && (0, Yf.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Yf.jsx)("div", {
                className: "SectionTitle",
                children: Rf("customLobby:listedOptions")
              }), (0, Yf.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Yf.jsx)(rf.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)(Lf.d, {
                    onValueChange: (ff, tf) => {
                      ft("description", ff)
                    },
                    maxLength: 100,
                    defaultValue: qf.listedOptions.description
                  })
                }), (0, Yf.jsx)(rf.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)("div", {
                    className: "OtherInput",
                    children: (0, Yf.jsx)("input", {
                      type: "color",
                      value: qf.listedOptions.color,
                      onChange: ff => {
                        ft("color", ff.target.value)
                      }
                    })
                  })
                }), (0, Yf.jsx)(rf.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)(Lf.d, {
                    onValueChange: (ff, tf) => {
                      ft("emojis", ff)
                    },
                    maxLength: 6,
                    defaultValue: qf.listedOptions.emojis
                  })
                })]
              })]
            }), xf && Gf && (0, Yf.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Yf.jsx)("div", {
                className: "SectionTitle",
                children: Rf("customLobby:advancedOptions")
              }), (0, Yf.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Yf.jsx)(rf.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)(Lf.d, {
                    onValueChange: (ff, tf) => {
                      tt("worldGenSeed", ff)
                    },
                    maxLength: kf.B
                  })
                }), (0, Yf.jsx)(rf.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)(rf.c, {
                    checked: qf.worldOptions.disableProtectors,
                    setChecked: ff => {
                      tt("disableProtectors", ff)
                    }
                  })
                }), (0, Yf.jsx)(rf.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)(rf.c, {
                    checked: qf.worldOptions.disableTribeCreation,
                    setChecked: ff => {
                      tt("disableTribeCreation", ff)
                    }
                  })
                }), (0, Yf.jsx)(rf.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)("input", {
                    type: "number",
                    max: Of.C,
                    value: null !== (nf = qf.worldOptions.voidDeathHeight) && void 0 !== nf ? nf : "",
                    onChange: ff => {
                      const tf = parseInt(ff.target.value);
                      tt("voidDeathHeight", isNaN(tf) ? null : tf)
                    }
                  })
                }), (0, Yf.jsx)(rf.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)(rf.c, {
                    checked: qf.worldOptions.disableLobbySpawn,
                    setChecked: ff => {
                      tt("disableLobbySpawn", ff)
                    }
                  })
                }), (0, Yf.jsx)(rf.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)("input", {
                    type: "number",
                    min: Of.L,
                    max: Of.G,
                    value: null !== (Af = qf.worldOptions.worldBorder) && void 0 !== Af ? Af : "",
                    onChange: ff => {
                      const tf = parseInt(ff.target.value);
                      tt("worldBorder", isNaN(tf) ? null : tf)
                    }
                  })
                }), (0, Yf.jsx)(rf.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)(rf.c, {
                    checked: qf.worldOptions.disableMobs,
                    setChecked: ff => {
                      tt("disableMobs", ff)
                    }
                  })
                }), (0, Yf.jsx)(rf.e, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== yf,
                  children: (0, Yf.jsx)(rf.c, {
                    checked: !0 === qf.worldOptions.disableReplays,
                    setChecked: ff => {
                      tt("disableReplays", ff)
                    }
                  })
                })]
              })]
            }), Gf && (0, Yf.jsx)(Kf.c, {
              callbacks: bt,
              disabled: "Enter" !== yf,
              advancedMode: xf
            })]
          })
        }), (0, Yf.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Yf.jsx)(zf.q, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== yf,
            onClick: () => {
              !async function() {
                if ("Enter" === yf) {
                  mf("Loading"), vf("");
                  try {
                    await Df.e.createCustomLobby(qf), mf("Success")
                  } catch (ff) {
                    vf(ff.message), console.error(ff.message), mf("Enter")
                  }
                }
              }()
            },
            children: Rf("general:create")
          }), Gf && (0, Yf.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": et || void 0,
            children: (0, Yf.jsx)(rf.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: et,
              onLabelClick: () => {
                Mf(!xf)
              },
              children: (0, Yf.jsx)(rf.c, {
                checked: xf,
                setChecked: Mf
              })
            })
          }), hf && (0, Yf.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: hf
          })]
        })]
      })
    }
  },
  37081: (ff, tf, If) => {
    If.d(tf, {
      e: () => af
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(77),
      nf = If(6326),
      Ef = If(1474);

    function af(ff) {
      let {
        locked: tf,
        children: If
      } = ff;
      const bf = (0, Lf.useRef)(null),
        af = (0, nf.i)(bf, "y");
      return (0, Ef.jsx)("div", {
        ref: bf,
        className: ef()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: af.before,
          CreateCustomLobbyBodyMoreBelow: af.after
        }),
        "data-pad-ignore": tf || void 0,
        children: If
      })
    }
  },
  37066: (ff, tf, If) => {
    If.d(tf, {
      d: () => sf,
      e: () => zf
    });
    var bf = If(77),
      ef = If(1641),
      Lf = If(1379),
      nf = If(1776),
      Ef = If(5823),
      af = If(7090),
      df = If(1474);

    function sf(ff) {
      let {
        loading: tf,
        schematics: If,
        onSchematicPicked: bf,
        selectedSchematicIdList: ef = [],
        disableAutoExport: af
      } = ff;
      const {
        t: sf
      } = (0, Lf.B)();
      return (0, df.jsxs)("div", {
        className: "SchematicList",
        children: [tf && (0, df.jsx)(nf.d, {}), !tf && 0 === If.length && (0, df.jsx)("div", {
          className: "NoSchematicsText",
          children: sf("worldBuilder:noSavedSchematic")
        }), !tf && If.map((ff => (0, df.jsx)(Ef.e, {
          source: {
            type: "schematic",
            schematic: ff
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            bf(ff)
          },
          isSelected: ef.includes(ff.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ff.isAutoExported && af,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ff.schematicId)))]
      })
    }

    function Df(ff) {
      let {
        ownedSchematics: tf,
        currentWorldSchematicId: If,
        onClose: ef
      } = ff;
      const {
        t: nf
      } = (0, Lf.B)(), [Ef, Df] = (0, bf.useState)(null);
      return (0, df.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Ef && (0, df.jsxs)(df.Fragment, {
          children: [(0, df.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: nf("worldBuilder:schematicList")
          }), (0, df.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: nf("worldBuilder:clickSchematicForOptions")
          }), (0, df.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, df.jsx)(sf, {
              loading: !1,
              schematics: tf,
              onSchematicPicked: ff => {
                Df(ff)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Ef && (0, df.jsx)(af.j, {
          schematic: Ef,
          inSourceWorld: Ef.schematicId === If,
          onSchematicUpdate: ff => {
            Df(ff)
          },
          onClose: () => {
            Df(null), ef()
          }
        })]
      })
    }

    function zf(ff) {
      let {
        ownedSchematics: tf,
        currentWorldSchematicId: If,
        onClose: bf
      } = ff;
      ef.NotificationProvider.showCustomPopup({
        body: ff => (0, df.jsx)(Df, {
          ownedSchematics: tf,
          currentWorldSchematicId: If,
          onClose: ff
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: bf,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37074: (ff, tf, If) => {
    If.d(tf, {
      c: () => df,
      e: () => sf
    });
    If(77);
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(6368),
      nf = If(440),
      Ef = If(1379),
      af = If(1474);

    function df(ff) {
      let {
        value: tf,
        onChange: If,
        showAll: bf,
        disabled: df = !1
      } = ff;
      const {
        t: sf
      } = (0, Ef.B)();
      return (0, af.jsxs)("div", {
        className: ef()("BloxdForm GamemodeForm", {
          BasicOptions: !bf
        }),
        children: [(0, af.jsx)("div", {
          className: "SectionTitle",
          children: sf("classic:defaultGamemode")
        }), (0, af.jsx)("div", {
          className: "SectionBody",
          children: Lf.B.map((ff => bf || (0, Lf.y)(ff) ? (0, af.jsx)("button", {
            type: "button",
            className: ef()("WorldGamemode", {
              Selected: tf === ff
            }),
            disabled: df,
            onClick: () => {
              If(ff)
            },
            style: {
              "--background-image": `url(${nf.v[ff]})`
            },
            children: nf.t[ff]
          }, ff) : null))
        })]
      })
    }

    function sf(ff) {
      let {
        mapTypes: tf,
        value: If,
        onChange: bf,
        showAll: df,
        disabled: sf = !1,
        children: Df
      } = ff;
      const {
        t: zf
      } = (0, Ef.B)();
      return (0, af.jsxs)("div", {
        className: ef()("BloxdForm MapTypeForm", {
          BasicOptions: !df
        }),
        children: [(0, af.jsx)("div", {
          className: "SectionTitle",
          children: zf("customLobby:mapType")
        }), (0, af.jsx)("div", {
          className: "SectionBody",
          children: tf.map((ff => df || (0, Lf.z)(ff) ? (0, af.jsx)("button", {
            type: "button",
            className: ef()("MapType", {
              Selected: If === ff
            }),
            disabled: sf,
            onClick: () => {
              bf(ff)
            },
            style: {
              "--background-image": `url(${nf.o[ff]})`
            },
            children: nf.n[ff]
          }, ff) : null))
        }), Df]
      })
    }
  },
  37063: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);