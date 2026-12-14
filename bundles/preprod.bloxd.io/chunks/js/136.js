export const id = 136;
export const ids = [136];
export const modules = {
  7603: (pp, op, gp) => {
    var Zp = gp(7610);

    function Tp() {}

    function zp() {}
    zp.resetWarningCache = Tp, pp.exports = function() {
      function pp(pp, op, gp, Tp, zp, Op) {
        if (Op !== Zp) {
          var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Dp.name = "Invariant Violation", Dp
        }
      }

      function op() {
        return pp
      }
      pp.isRequired = pp;
      var gp = {
        array: pp,
        bigint: pp,
        bool: pp,
        func: pp,
        number: pp,
        object: pp,
        string: pp,
        symbol: pp,
        any: pp,
        arrayOf: op,
        element: pp,
        elementType: pp,
        instanceOf: op,
        node: pp,
        objectOf: op,
        oneOf: op,
        oneOfType: op,
        shape: op,
        exact: op,
        checkPropTypes: zp,
        resetWarningCache: Tp
      };
      return gp.PropTypes = gp, gp
    }
  },
  7600: (pp, op, gp) => {
    pp.exports = gp(7603)()
  },
  7610: pp => {
    pp.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37598: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      CreateCustomLobby: () => Mp
    });
    var Zp = gp(1607),
      Tp = (gp(37600), gp(6752)),
      zp = gp(64),
      Op = gp(2279),
      Dp = gp(1396),
      ap = gp.n(Dp),
      Bp = gp(5319),
      Ip = gp(1446),
      lp = gp(1531),
      bp = gp(3033),
      jp = gp(1954),
      qp = gp(37602),
      Cp = gp(1521),
      ip = gp(127),
      Up = gp(2023),
      rp = gp(18),
      dp = gp(1958),
      Vp = gp(776),
      vp = gp(7561),
      Sp = gp(129),
      Rp = gp(812),
      Fp = gp(421),
      Ap = gp(7574),
      yp = gp(1875),
      sp = gp(37611),
      Jp = gp(37613),
      Lp = gp(1655),
      kp = gp(1620);

    function Mp(pp) {
      var op, gp, Dp, Mp;
      let {
        gameNameWithVariation: np,
        close: Xp,
        initialDefaultGamemode: mp
      } = pp;
      const {
        t: Wp
      } = (0, Cp.D)(), cp = (0, Up.useNavigatePreserveSearch)(), [Gp, wp] = (0, zp.useState)("Enter"), [Pp, Hp] = (0, zp.useState)(""), Yp = zp.useRef(null), xp = null === (op = Sp.e[np]) || void 0 === op ? void 0 : op.showWorldsInsteadOfCustomLobbies, Qp = xp ? 1 : null === (gp = Sp.e[np]) || void 0 === gp ? void 0 : gp.customLobbyCustomSchematicLimit, [Ep, hp] = (0, zp.useState)(!xp);
      mp || (mp = "classic_creative" === np || "classic_creativeFlat" === np ? "creative" : "classic" === np ? "peaceful" : "survival");
      const tp = {
        baseOptions: {
          gameNameWithVariation: xp ? "classic" : np,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === np ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      xp && (tp.worldOptions = {
        defaultGamemode: mp,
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
      const [ep, fp] = (0, zp.useState)(tp), [Kp, Np] = (0, zp.useState)(null);

      function po(pp, op) {
        fp({
          ...ep,
          baseOptions: {
            ...ep.baseOptions,
            [pp]: op
          }
        })
      }

      function oo(pp, op) {
        fp({
          ...ep,
          listedOptions: {
            ...ep.listedOptions,
            [pp]: op
          }
        })
      }

      function go(pp, op) {
        fp({
          ...ep,
          worldOptions: {
            ...ep.worldOptions,
            [pp]: op
          }
        })
      }

      function Zo(pp) {
        fp({
          ...ep,
          mapOptions: {
            ...ep.mapOptions,
            ...pp
          }
        })
      }(0, zp.useEffect)((() => {
        bp.e.getNewStarterName().then((pp => {
          fp((op => "" !== op.baseOptions.name ? op : {
            ...op,
            baseOptions: {
              ...op.baseOptions,
              name: pp
            }
          }))
        })).catch((pp => {
          console.error("Error getting new starter name:", pp)
        }))
      }), []), (0, zp.useEffect)((() => {
        "customSchematic" === ep.mapOptions.mapType && null === Kp && (0, Ip.postJsonWithMetricsCookiesAndJsonResponse)(`${lp.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((pp => {
          Np(pp)
        }))
      }), [ep.mapOptions.mapType, Kp]);
      const To = {
          tpRequests: {
            isEnabled: () => !ep.worldOptions.disableTpRequests,
            dF: pp => {
              go("disableTpRequests", !pp)
            }
          },
          spawnProtection: {
            isEnabled: () => ep.worldOptions.spawnProtection,
            dF: pp => {
              go("spawnProtection", pp)
            }
          },
          spawnReset: {
            isEnabled: () => ep.worldOptions.enableSpawnReset,
            dF: pp => {
              go("enableSpawnReset", pp)
            }
          },
          smpMarketplace: {
            isEnabled: () => ep.worldOptions.enableSmpMarketplace,
            dF: pp => {
              go("enableSmpMarketplace", pp)
            }
          },
          survivalGuns: {
            isEnabled: () => ep.worldOptions.enableSurvivalGuns,
            dF: pp => {
              go("enableSurvivalGuns", pp)
            }
          },
          fallDamage: {
            isEnabled: () => !ep.worldOptions.disableFallDamage,
            dF: pp => {
              go("disableFallDamage", !pp)
            }
          },
          dayNight: {
            isEnabled: () => ep.worldOptions.enableDayNight,
            dF: pp => {
              go("enableDayNight", pp)
            }
          }
        },
        zo = "Enter" !== Gp,
        Oo = (0, kp.jsx)(vp.i, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Gp,
          children: (0, kp.jsx)(Op.b, {
            domRef: Yp,
            onValueChange: (pp, op) => {
              const gp = (0, Fp.db)(pp);
              po("name", gp), Yp.current.value = gp
            },
            maxLength: Fp.E,
            defaultValue: ep.baseOptions.name
          })
        });
      return (0, kp.jsxs)("div", {
        className: ap()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Gp,
          AdvancedMode: Ep
        }),
        children: [(0, kp.jsx)(Lp.b, {
          children: Wp(xp ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === Gp && (0, kp.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, kp.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, kp.jsx)(yp.e, {
              name: "check"
            }), (0, kp.jsx)(dp.d, {})]
          }), (0, kp.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, kp.jsx)(jp.m, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, rp.j)("worldCreation"), cp((0, ip.c)(np, ep.baseOptions.name))
              },
              children: Wp("homePage:joinLobbyName", {
                lobbyName: ep.baseOptions.name
              })
            })
          })]
        }), (0, kp.jsx)(Jp.c, {
          locked: zo,
          children: (0, kp.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Ep && Oo, Ep && (0, kp.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, kp.jsx)("div", {
                className: "SectionTitle",
                children: Wp("customLobby:generalOptions")
              }), (0, kp.jsxs)(Zp.b, {
                level: 2,
                className: "SectionBody",
                children: [Oo, (0, kp.jsx)(vp.i, {
                  label: "customLobby:visibility",
                  circleInfoText: Wp("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)(Bp.d, {
                    options: Tp.u.map((pp => ({
                      value: pp,
                      label: Tp.f[pp]
                    }))),
                    value: ep.baseOptions.visibility,
                    onChange: pp => {
                      po("visibility", pp.value)
                    }
                  })
                })]
              })]
            }), xp && (0, kp.jsx)(sp.e, {
              value: ep.worldOptions.defaultGamemode,
              onChange: pp => {
                go("defaultGamemode", pp)
              },
              showAll: Ep,
              disabled: zo
            }), (xp || !(0, Vp.G)(Qp) && Qp > 0) && (0, kp.jsx)(sp.h, {
              mapTypes: xp ? Tp.D : Tp.q,
              value: ep.mapOptions.mapType,
              onChange: pp => {
                const op = {
                  mapType: pp
                };
                "customSchematic" !== pp && (op.schematicIdList = []), Zo(op)
              },
              showAll: Ep,
              disabled: zo,
              children: "customSchematic" === ep.mapOptions.mapType && (0, kp.jsxs)(kp.Fragment, {
                children: [(0, kp.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [xp && Wp("customLobby:selectWorldSchematic"), !xp && Wp("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Qp
                  })]
                }), (0, kp.jsx)("div", {
                  className: ap()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Gp
                  }),
                  children: (0, kp.jsx)(qp.b, {
                    loading: null === Kp,
                    schematics: null !== Kp && void 0 !== Kp ? Kp : [],
                    onSchematicPicked: function(pp) {
                      const op = ep.mapOptions.schematicIdList;
                      if (op.includes(pp.schematicId)) Zo({
                        schematicIdList: op.filter((op => op !== pp.schematicId))
                      });
                      else {
                        if (Qp && ep.mapOptions.schematicIdList.length >= Qp) return;
                        Zo({
                          schematicIdList: [...ep.mapOptions.schematicIdList, pp.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: ep.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Ep && (0, kp.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, kp.jsx)("div", {
                className: "SectionTitle",
                children: Wp("customLobby:listedOptions")
              }), (0, kp.jsxs)(Zp.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, kp.jsx)(vp.i, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)(Op.b, {
                    onValueChange: (pp, op) => {
                      oo("description", pp)
                    },
                    maxLength: 100,
                    defaultValue: ep.listedOptions.description
                  })
                }), (0, kp.jsx)(vp.i, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)(Zp.b, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, kp.jsx)("input", {
                      type: "color",
                      value: ep.listedOptions.color,
                      onChange: pp => {
                        oo("color", pp.target.value)
                      }
                    })
                  })
                }), (0, kp.jsx)(vp.i, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)(Op.b, {
                    onValueChange: (pp, op) => {
                      oo("emojis", pp)
                    },
                    maxLength: 6,
                    defaultValue: ep.listedOptions.emojis
                  })
                })]
              })]
            }), Ep && xp && (0, kp.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, kp.jsx)("div", {
                className: "SectionTitle",
                children: Wp("customLobby:advancedOptions")
              }), (0, kp.jsxs)(Zp.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, kp.jsx)(vp.i, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)(Op.b, {
                    onValueChange: (pp, op) => {
                      go("worldGenSeed", pp)
                    },
                    maxLength: Fp.E
                  })
                }), (0, kp.jsx)(vp.i, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)(vp.e, {
                    checked: ep.worldOptions.disableProtectors,
                    setChecked: pp => {
                      go("disableProtectors", pp)
                    }
                  })
                }), (0, kp.jsx)(vp.i, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)(vp.e, {
                    checked: ep.worldOptions.disableTribeCreation,
                    setChecked: pp => {
                      go("disableTribeCreation", pp)
                    }
                  })
                }), (0, kp.jsx)(vp.i, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)("input", {
                    type: "number",
                    max: Rp.B,
                    value: null !== (Dp = ep.worldOptions.voidDeathHeight) && void 0 !== Dp ? Dp : "",
                    onChange: pp => {
                      const op = parseInt(pp.target.value);
                      go("voidDeathHeight", isNaN(op) ? null : op)
                    }
                  })
                }), (0, kp.jsx)(vp.i, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)(vp.e, {
                    checked: ep.worldOptions.disableLobbySpawn,
                    setChecked: pp => {
                      go("disableLobbySpawn", pp)
                    }
                  })
                }), (0, kp.jsx)(vp.i, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)("input", {
                    type: "number",
                    min: Rp.L,
                    max: Rp.F,
                    value: null !== (Mp = ep.worldOptions.worldBorder) && void 0 !== Mp ? Mp : "",
                    onChange: pp => {
                      const op = parseInt(pp.target.value);
                      go("worldBorder", isNaN(op) ? null : op)
                    }
                  })
                }), (0, kp.jsx)(vp.i, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)(vp.e, {
                    checked: ep.worldOptions.disableMobs,
                    setChecked: pp => {
                      go("disableMobs", pp)
                    }
                  })
                }), (0, kp.jsx)(vp.i, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== Gp,
                  children: (0, kp.jsx)(vp.e, {
                    checked: !0 === ep.worldOptions.disableReplays,
                    setChecked: pp => {
                      go("disableReplays", pp)
                    }
                  })
                })]
              })]
            }), xp && (0, kp.jsx)(Ap.c, {
              callbacks: To,
              disabled: "Enter" !== Gp,
              advancedMode: Ep
            })]
          })
        }), (0, kp.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, kp.jsx)(jp.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Gp,
            onClick: () => {
              !async function() {
                if ("Enter" === Gp) {
                  wp("Loading"), Hp("");
                  try {
                    await bp.e.createCustomLobby(ep), wp("Success")
                  } catch (pp) {
                    Hp(pp.message), console.error(pp.message), wp("Enter")
                  }
                }
              }()
            },
            children: Wp("general:create")
          }), xp && (0, kp.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": zo || void 0,
            children: (0, kp.jsx)(vp.i, {
              label: "customLobby:showAdvancedOptions",
              disabled: zo,
              onLabelClick: () => {
                hp(!Ep)
              },
              children: (0, kp.jsx)(vp.e, {
                checked: Ep,
                setChecked: hp
              })
            })
          }), Pp && (0, kp.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Pp
          })]
        })]
      })
    }
  },
  37613: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(6706),
      Dp = gp(1620);

    function ap(pp) {
      let {
        locked: op,
        children: gp
      } = pp;
      const Zp = (0, zp.useRef)(null),
        ap = (0, Op.e)(Zp, "y");
      return (0, Dp.jsx)("div", {
        ref: Zp,
        className: Tp()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: ap.before,
          CreateCustomLobbyBodyMoreBelow: ap.after
        }),
        "data-pad-ignore": op || void 0,
        children: gp
      })
    }
  },
  37602: (pp, op, gp) => {
    gp.d(op, {
      b: () => bp,
      d: () => qp
    });
    var Zp = gp(64),
      Tp = gp(1840),
      zp = gp(1521),
      Op = gp(1962),
      Dp = gp(6261),
      ap = gp(7556),
      Bp = gp(1607),
      Ip = gp(1655),
      lp = gp(1620);

    function bp(pp) {
      let {
        loading: op,
        schematics: gp,
        onSchematicPicked: Zp,
        selectedSchematicIdList: Tp = [],
        disableAutoExport: ap
      } = pp;
      const {
        t: Bp
      } = (0, zp.D)();
      return (0, lp.jsxs)("div", {
        className: "SchematicList",
        children: [op && (0, lp.jsx)(Op.d, {}), !op && 0 === gp.length && (0, lp.jsx)("div", {
          className: "NoSchematicsText",
          children: Bp("worldBuilder:noSavedSchematic")
        }), !op && gp.map((pp => (0, lp.jsx)(Dp.e, {
          source: {
            type: "schematic",
            schematic: pp
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Zp(pp)
          },
          isSelected: Tp.includes(pp.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: pp.isAutoExported && ap,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, pp.schematicId)))]
      })
    }

    function jp(pp) {
      let {
        ownedSchematics: op,
        currentWorldSchematicId: gp,
        onClose: Tp
      } = pp;
      const {
        t: Op
      } = (0, zp.D)(), [Dp, jp] = (0, Zp.useState)(null);
      return (0, lp.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Dp && (0, lp.jsxs)(lp.Fragment, {
          children: [(0, lp.jsx)(Ip.b, {
            role: "heading",
            "aria-level": 1,
            children: Op("worldBuilder:schematicList")
          }), (0, lp.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, lp.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Op("worldBuilder:clickSchematicForOptions")
            }), (0, lp.jsx)(Bp.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, lp.jsx)(bp, {
                loading: !1,
                schematics: op,
                onSchematicPicked: pp => {
                  jp(pp)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Dp && (0, lp.jsx)(ap.l, {
          schematic: Dp,
          inSourceWorld: Dp.schematicId === gp,
          onSchematicUpdate: pp => {
            jp(pp)
          },
          onClose: () => {
            jp(null), Tp()
          }
        })]
      })
    }

    function qp(pp) {
      let {
        ownedSchematics: op,
        currentWorldSchematicId: gp,
        onClose: Zp
      } = pp;
      Tp.NotificationProvider.showCustomPopup({
        body: pp => (0, lp.jsx)(jp, {
          ownedSchematics: op,
          currentWorldSchematicId: gp,
          onClose: pp
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Zp,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7537: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1875),
      Op = gp(1962),
      Dp = gp(5043),
      ap = gp(848),
      Bp = gp(4986),
      Ip = gp(6288),
      lp = gp(1620);

    function bp(pp) {
      let {
        game: op
      } = pp;
      const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Zp = (0, Bp.f)(op, gp),
        bp = (0, Dp.c)(Zp),
        jp = void 0 !== bp.blurhash;
      return (0, lp.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
          loaderType: "Secondary"
        }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
          className: Tp()("SchematicImage", Ip.j, {
            SchematicImageFadeIn: bp.fadeIn && !jp
          }),
          style: (0, Ip.f)(bp),
          children: (0, lp.jsx)(Ip.c, {
            image: bp
          })
        }), bp.failed && (0, lp.jsx)("div", {
          className: "SchematicImageError",
          children: (0, lp.jsx)(zp.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7631: (pp, op, gp) => {
    gp.d(op, {
      d: () => ip
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(7593),
      Dp = gp(1962),
      ap = gp(1521),
      Bp = gp(5936),
      Ip = gp(6059),
      lp = gp(1875),
      bp = gp(5942),
      jp = gp(7634),
      qp = gp(7642),
      Cp = gp(1620);

    function ip(pp) {
      let {
        folderName: op,
        onTexturePackUpdated: Tp,
        disabled: ip = !1,
        maxFileSizeMb: Up,
        packOwner: rp
      } = pp;
      const {
        t: dp
      } = (0, ap.D)(), [Vp, vp] = (0, Zp.useState)(!1), [Sp, Rp] = (0, Zp.useState)(null), [Fp, Ap] = (0, Zp.useState)(null), yp = (0, Zp.useRef)(null);
      async function sp(pp) {
        vp(!0);
        try {
          const op = await (0, Bp.o)(pp);
          if ("customGame" === rp && (0, Ip.h)(op)) return void Rp(dp(Ip.c));
          if (void 0 !== Up) {
            const pp = JSON.stringify(op).length / 1048576;
            if (pp > Up) return void Rp(dp("customTexturePack:packTooBig", {
              size: pp.toFixed(1),
              max: Up
            }))
          }
          Rp(null), Ap(null), Tp(op), yp.current = op,
            function(pp, op) {
              const Zp = pp.modelOverrides;
              Zp && Promise.all([gp.e(287), gp.e(286)]).then((() => gp(38626))).then((gp => {
                let {
                  packDisplayName: Tp,
                  refusedPackModels: zp,
                  packModelSummary: Op
                } = gp;
                const Dp = Tp(pp.metaData);
                op(Op(Dp, zp(Dp, Zp, !1)))
              })).catch((pp => {
                console.error("Checking the texture pack's models failed:", pp)
              }))
            }(op, (pp => {
              yp.current === op && Ap(pp)
            }))
        } catch (op) {
          if (op instanceof bp.d) {
            const pp = "customTexturePack:invalidPack" !== op.translationKey || (0, qp.d)() ? op.translationKey : "customTexturePack:invalidPackZip";
            Rp((0, jp.m)(dp, pp, op.params))
          } else console.error("Couldn't read the texture pack", op), Rp(dp("customTexturePack:errorTitle"))
        } finally {
          vp(!1)
        }
      }
      const {
        getRootProps: Jp,
        getInputProps: Lp,
        isDragActive: kp,
        open: Mp
      } = (0, Op.d)({
        onDrop: sp,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ip
      });
      return (0, Cp.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Cp.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [dp("settingsMenu:customTextureWarning"), ".", (0, Cp.jsx)("br", {}), dp("settingsMenu:viewDocumentation"), ":", " ", (0, Cp.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Sp && (0, Cp.jsxs)("div", {
          className: "CustomTextureError",
          children: [dp("general:error"), ": ", Sp]
        }), Fp && (0, Cp.jsx)("div", {
          className: "CustomTextureError",
          children: Fp
        }), (0, Cp.jsxs)("div", {
          ...Jp({
            className: zp()("CustomTextureFolderUpload", {
              ActiveDrag: kp,
              Disabled: ip
            })
          }),
          children: [(0, Cp.jsx)("input", {
            ...Lp({
              webkitdirectory: "true"
            })
          }), Vp && (0, Cp.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Cp.jsx)(Dp.d, {})
          }), !Vp && !kp && op && (0, Cp.jsxs)(Cp.Fragment, {
            children: [(0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Cp.jsx)(lp.e, {
                name: "folder-image"
              })
            }), (0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: op
            })]
          }), !Vp && (kp || !op) && (0, Cp.jsxs)(Cp.Fragment, {
            children: [(0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Cp.jsx)(lp.e, {
                name: "up-from-bracket"
              })
            }), (0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: dp((0, qp.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Vp && (0, Cp.jsx)(qp.b, {
            disabled: ip,
            openFolderPicker: Mp,
            onFiles: pp => {
              sp(pp)
            }
          })]
        })]
      })
    }
  },
  7642: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ip,
      d: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(1954),
      zp = gp(1521),
      Op = gp(106),
      Dp = gp(5889),
      ap = gp(1620);

    function Bp() {
      return !(0, Op.isMobile)()
    }

    function Ip(pp) {
      let {
        disabled: op,
        openFolderPicker: gp,
        onFiles: Op
      } = pp;
      const {
        t: Ip
      } = (0, zp.D)(), lp = (0, Zp.useRef)(null);
      return (0, ap.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ap.jsx)("input", {
          ref: lp,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(pp) {
            const op = Array.from(pp.target.files);
            pp.target.value = "", Op(op)
          }
        }), Bp() && (0, ap.jsx)(Tp.d, {
          disabled: op,
          onClick: gp,
          children: Ip("general:chooseFolder")
        }), (0, ap.jsx)(Tp.d, {
          disabled: op,
          onClick: () => {
            (0, Dp.f)(lp.current)
          },
          children: Ip("general:chooseZip")
        })]
      })
    }
  },
  7625: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp,
      f: () => ip
    });
    var Zp = gp(5936),
      Tp = gp(2994),
      zp = gp(64),
      Op = gp(1396),
      Dp = gp.n(Op),
      ap = gp(1607),
      Bp = gp(1962),
      Ip = gp(5932),
      lp = gp(1840),
      bp = gp(7631),
      jp = gp(7646),
      qp = gp(1620);

    function Cp() {
      var pp;
      const [, op] = (0, zp.useReducer)((pp => pp + 1), 0);

      function gp(pp) {
        Ip.c.setFromJson(pp, "player");
        const gp = Ip.c.saveTexturePack(),
          Zp = Ip.c.toJson();
        gp.then((pp => {
          pp && (0, jp.b)(Zp)
        })), op()
      }
      async function Op(pp) {
        if (Ip.c.getId() !== pp.metaData.id) {
          if (Ip.c.getId() === Tp.o.CUSTOM && Ip.c.getFromFolderName()) {
            const pp = lp.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await pp.getResult()) return
          }
          gp(pp)
        }
      }
      const Dp = Zp.b,
        ap = [Dp, ...Object.values(Tp.o).filter((pp => pp !== Dp))];
      return (0, qp.jsx)(qp.Fragment, {
        children: (0, qp.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, qp.jsx)("div", {
            className: "TexturePackList",
            children: ap.map((pp => (0, qp.jsx)(ip, {
              id: pp,
              isSelected: pp === Ip.c.getId(),
              setSelected: Op
            }, pp)))
          }), Ip.c.getId() === Tp.o.CUSTOM && (0, qp.jsx)(bp.d, {
            folderName: null !== (pp = Ip.c.getFromFolderName()) && void 0 !== pp ? pp : null,
            onTexturePackUpdated: function(pp) {
              gp(pp)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function ip(pp) {
      let {
        id: op,
        isSelected: gp,
        setSelected: Op,
        disabled: Ip = !1
      } = pp;
      const [lp, bp] = (0, zp.useState)(!0), [jp, Cp] = (0, zp.useState)(""), [ip, Up] = (0, zp.useState)(""), [rp, dp] = (0, zp.useState)(""), Vp = (0, zp.useRef)({});
      return (0, zp.useEffect)((() => {
        (0, Zp.l)(op).then((pp => {
          var op;
          pp && (Vp.current = pp, bp(!1), Cp(Vp.current.metaData.name), Up(Vp.current.metaData.author), dp(null !== (op = Vp.current.metaData.previewImage) && void 0 !== op ? op : ""))
        })).catch((pp => {
          console.warn(`Failed to fetch texture pack ${op}`, pp)
        }))
      }), [op]), (0, qp.jsxs)(ap.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Ip || void 0,
        className: Dp()("TexturePack", {
          Selected: gp,
          Custom: op === Tp.o.CUSTOM,
          Disabled: Ip
        }),
        onClick: () => {
          lp || Ip || Op(Vp.current)
        },
        children: [(0, qp.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: rp ? `url(${rp})` : void 0
          }
        }), lp && (0, qp.jsx)("div", {
          className: "TexturePackName",
          children: (0, qp.jsx)(Bp.d, {})
        }), !lp && jp && (0, qp.jsx)("div", {
          className: "TexturePackName",
          children: jp
        }), !lp && ip && (0, qp.jsx)("div", {
          className: "TexturePackAuthor",
          children: ip
        })]
      })
    }
  },
  7634: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      i: () => Op,
      m: () => zp
    });
    var Zp = gp(5607);
    const Tp = [pp => pp.strict ? "strict" : "nonStrict", pp => pp.program];

    function zp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zp = {};
      for (const Tp in gp) Zp[Tp] = `\0${Tp}\0`;
      return pp(op, Zp).replace(/\0(\w+)\0/g, ((pp, op) => gp[op]))
    }

    function Op(pp) {
      return null === pp.file ? null : pp.line > 0 ? `${pp.file}:${pp.line}` : pp.file
    }

    function Dp(pp) {
      const op = new Map(pp.map((pp => [ap(pp).join("."), pp])));
      if (0 === op.size) return [];
      const gp = Ip([...op.values()]);
      return 0 === gp[0].length ? [] : gp
    }

    function ap(pp) {
      return Tp.map((op => op(pp)))
    }
    const Bp = Tp.map((pp => new Set(Zp.d.map(pp)).size));

    function Ip(pp) {
      const op = Tp.map((op => new Set(pp.map(op)))),
        gp = op.reduce(((pp, op) => pp * op.size), 1),
        Zp = op.every(((pp, op) => 1 === pp.size || pp.size === Bp[op]));
      if (gp === pp.length && Zp) return [Tp.filter(((pp, gp) => 1 === op[gp].size)).map((op => op(pp[0])))];
      let zp = null;
      for (let Op = 0; Op < Tp.length; Op++) {
        if (1 === op[Op].size) continue;
        const gp = lp(pp, Tp[Op]).flatMap(Ip);
        (null === zp || gp.length < zp.length) && (zp = gp)
      }
      return zp
    }

    function lp(pp, op) {
      const gp = new Map;
      for (const Tp of pp) {
        var Zp;
        const pp = op(Tp);
        gp.set(pp, [...null !== (Zp = gp.get(pp)) && void 0 !== Zp ? Zp : [], Tp])
      }
      return [...gp.values()]
    }
  },
  37611: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      h: () => lp
    });
    var Zp = gp(1607),
      Tp = (gp(64), gp(1396)),
      zp = gp.n(Tp),
      Op = gp(6752),
      Dp = gp(432),
      ap = gp(1521),
      Bp = gp(1620);

    function Ip(pp) {
      let {
        value: op,
        onChange: gp,
        showAll: Tp,
        disabled: Ip = !1
      } = pp;
      const {
        t: lp
      } = (0, ap.D)();
      return (0, Bp.jsxs)("div", {
        className: zp()("BloxdForm GamemodeForm", {
          BasicOptions: !Tp
        }),
        children: [(0, Bp.jsx)("div", {
          className: "SectionTitle",
          children: lp("classic:defaultGamemode")
        }), (0, Bp.jsx)(Zp.b, {
          level: 2,
          className: "SectionBody",
          children: Op.C.map((pp => Tp || (0, Op.y)(pp) ? (0, Bp.jsx)("button", {
            type: "button",
            className: zp()("WorldGamemode", {
              Selected: op === pp
            }),
            disabled: Ip,
            onClick: () => {
              gp(pp)
            },
            style: {
              "--background-image": `url(${Dp.C[pp]})`
            },
            children: Dp.y[pp]
          }, pp) : null))
        })]
      })
    }

    function lp(pp) {
      let {
        mapTypes: op,
        value: gp,
        onChange: Tp,
        showAll: Ip,
        disabled: lp = !1,
        children: bp
      } = pp;
      const {
        t: jp
      } = (0, ap.D)();
      return (0, Bp.jsxs)("div", {
        className: zp()("BloxdForm MapTypeForm", {
          BasicOptions: !Ip
        }),
        children: [(0, Bp.jsx)("div", {
          className: "SectionTitle",
          children: jp("customLobby:mapType")
        }), (0, Bp.jsx)(Zp.b, {
          level: 2,
          className: "SectionBody",
          children: op.map((pp => Ip || (0, Op.A)(pp) ? (0, Bp.jsx)("button", {
            type: "button",
            className: zp()("MapType", {
              Selected: gp === pp
            }),
            disabled: lp,
            onClick: () => {
              Tp(pp)
            },
            style: {
              "--background-image": `url(${Dp.s[pp]})`
            },
            children: Dp.o[pp]
          }, pp) : null))
        }), bp]
      })
    }
  },
  7649: (pp, op, gp) => {
    function Zp(pp, op) {
      return Op(pp, op)
    }

    function Tp(pp, op) {
      return Op(zp(pp), zp(op))
    }

    function zp(pp) {
      var op, gp, Zp, Tp, zp;
      return {
        textureOverrides: null !== (op = pp.textureOverrides) && void 0 !== op ? op : {},
        modelOverrides: null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {},
        skyBoxes: null !== (Zp = pp.skyBoxes) && void 0 !== Zp ? Zp : {},
        customCss: null !== (Tp = pp.customCss) && void 0 !== Tp ? Tp : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (zp = pp.animations) && void 0 !== zp ? zp : {}
      }
    }

    function Op(pp, op) {
      if (pp === op) return !0;
      if ("object" !== typeof pp || "object" !== typeof op || null === pp || null === op || Array.isArray(pp) !== Array.isArray(op)) return !1;
      const gp = pp,
        Zp = op,
        Tp = Object.keys(gp);
      return Tp.length === Object.keys(Zp).length && Tp.every((pp => Object.prototype.hasOwnProperty.call(Zp, pp) && Op(gp[pp], Zp[pp])))
    }
    gp.d(op, {
      b: () => Tp,
      c: () => Zp
    })
  },
  7646: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      e: () => Dp
    });
    var Zp = gp(2994),
      Tp = gp(7649);
    let zp = null;

    function Op(pp) {
      zp = {
        pack: pp.metaData.id === Zp.e ? null : pp
      }
    }

    function Dp(pp) {
      return !(null === zp || !(0, Tp.c)(zp.pack, pp)) && (zp = null, !0)
    }
  },
  37600: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);