export const id = 145;
export const ids = [145, 150];
export const modules = {
  39724: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      CreateCustomLobby: () => rk
    });
    var Xk = Ck(1579),
      Sk = (Ck(39726), Ck(8779)),
      Tk = Ck(62),
      wk = Ck(2391),
      ik = Ck(1363),
      Gk = Ck.n(ik),
      Vk = Ck(5887),
      Yk = Ck(1420),
      dk = Ck(1522),
      uk = Ck(3259),
      Kk = Ck(2007),
      Qk = Ck(39733),
      Jk = Ck(1510),
      Pk = Ck(132),
      xk = Ck(2079),
      ck = Ck(21),
      Ak = Ck(2013),
      yk = Ck(435),
      Uk = Ck(8756),
      Rk = Ck(135),
      lk = Ck(758),
      pk = Ck(745),
      nk = Ck(8773),
      fk = Ck(1917),
      Zk = Ck(39735),
      ak = Ck(39739),
      qk = Ck(1618),
      bk = Ck(1402);

    function rk(kk) {
      var ek, Ck, ik, rk;
      let {
        gameNameWithVariation: Mk,
        close: jk,
        initialDefaultGamemode: Lk
      } = kk;
      const {
        t: zk
      } = (0, Jk.D)(), hk = (0, xk.useNavigatePreserveSearch)(), [Dk, Ek] = (0, Tk.useState)("Enter"), [sk, Ik] = (0, Tk.useState)(""), tk = Tk.useRef(null), Wk = null === (ek = Rk.b[Mk]) || void 0 === ek ? void 0 : ek.showWorldsInsteadOfCustomLobbies, Hk = Wk ? 1 : null === (Ck = Rk.b[Mk]) || void 0 === Ck ? void 0 : Ck.customLobbyCustomSchematicLimit, [vk, mk] = (0, Tk.useState)(!Wk);
      Lk || (Lk = "classic_creative" === Mk || "classic_creativeFlat" === Mk ? "creative" : "classic" === Mk ? "peaceful" : "survival");
      const Ok = {
        baseOptions: {
          gameNameWithVariation: Wk ? "classic" : Mk,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Mk ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Wk && (Ok.worldOptions = {
        defaultGamemode: Lk,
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
      const [gk, Nk] = (0, Tk.useState)(Ok), [Bk, Fk] = (0, Tk.useState)(null);

      function ke(kk, ek) {
        Nk({
          ...gk,
          baseOptions: {
            ...gk.baseOptions,
            [kk]: ek
          }
        })
      }

      function ee(kk, ek) {
        Nk({
          ...gk,
          listedOptions: {
            ...gk.listedOptions,
            [kk]: ek
          }
        })
      }

      function Ce(kk, ek) {
        Nk({
          ...gk,
          worldOptions: {
            ...gk.worldOptions,
            [kk]: ek
          }
        })
      }

      function Xe(kk) {
        Nk({
          ...gk,
          mapOptions: {
            ...gk.mapOptions,
            ...kk
          }
        })
      }(0, Tk.useEffect)((() => {
        uk.d.getNewStarterName().then((kk => {
          Nk((ek => "" !== ek.baseOptions.name ? ek : {
            ...ek,
            baseOptions: {
              ...ek.baseOptions,
              name: kk
            }
          }))
        })).catch((kk => {
          console.error("Error getting new starter name:", kk)
        }))
      }), []), (0, Tk.useEffect)((() => {
        "customSchematic" === gk.mapOptions.mapType && null === Bk && (0, Yk.postJsonWithMetricsCookiesAndJsonResponse)(`${dk.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((kk => {
          Fk(kk)
        }))
      }), [gk.mapOptions.mapType, Bk]);
      const Se = {
          tpRequests: {
            isEnabled: () => !gk.worldOptions.disableTpRequests,
            HZ: kk => {
              Ce("disableTpRequests", !kk)
            }
          },
          spawnProtection: {
            isEnabled: () => gk.worldOptions.spawnProtection,
            HZ: kk => {
              Ce("spawnProtection", kk)
            }
          },
          spawnReset: {
            isEnabled: () => gk.worldOptions.enableSpawnReset,
            HZ: kk => {
              Ce("enableSpawnReset", kk)
            }
          },
          smpMarketplace: {
            isEnabled: () => gk.worldOptions.enableSmpMarketplace,
            HZ: kk => {
              Ce("enableSmpMarketplace", kk)
            }
          },
          survivalGuns: {
            isEnabled: () => gk.worldOptions.enableSurvivalGuns,
            HZ: kk => {
              Ce("enableSurvivalGuns", kk)
            }
          },
          fallDamage: {
            isEnabled: () => !gk.worldOptions.disableFallDamage,
            HZ: kk => {
              Ce("disableFallDamage", !kk)
            }
          },
          dayNight: {
            isEnabled: () => gk.worldOptions.enableDayNight,
            HZ: kk => {
              Ce("enableDayNight", kk)
            }
          }
        },
        oe = "Enter" !== Dk,
        Te = (0, bk.jsx)(Uk.c, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Dk,
          children: (0, bk.jsx)(wk.c, {
            domRef: tk,
            onValueChange: (kk, ek) => {
              const Ck = (0, pk.db)(kk);
              ke("name", Ck), tk.current.value = Ck
            },
            maxLength: pk.G,
            defaultValue: gk.baseOptions.name
          })
        });
      return (0, bk.jsxs)("div", {
        className: Gk()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Dk,
          AdvancedMode: vk
        }),
        children: [(0, bk.jsx)(qk.c, {
          children: zk(Wk ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === Dk && (0, bk.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, bk.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, bk.jsx)(fk.c, {
              name: "check"
            }), (0, bk.jsx)(Ak.d, {})]
          }), (0, bk.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, bk.jsx)(Kk.i, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, ck.n)("worldCreation"), hk((0, Pk.d)(Mk, gk.baseOptions.name))
              },
              children: zk("homePage:joinLobbyName", {
                lobbyName: gk.baseOptions.name
              })
            })
          })]
        }), (0, bk.jsx)(ak.b, {
          locked: oe,
          children: (0, bk.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!vk && Te, vk && (0, bk.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, bk.jsx)("div", {
                className: "SectionTitle",
                children: zk("customLobby:generalOptions")
              }), (0, bk.jsxs)(Xk.e, {
                level: 2,
                className: "SectionBody",
                children: [Te, (0, bk.jsx)(Uk.c, {
                  label: "customLobby:visibility",
                  circleInfoText: zk("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)(Vk.c, {
                    options: Sk.p.map((kk => ({
                      value: kk,
                      label: Sk.e[kk]
                    }))),
                    value: gk.baseOptions.visibility,
                    onChange: kk => {
                      ke("visibility", kk.value)
                    }
                  })
                })]
              })]
            }), Wk && (0, bk.jsx)(Zk.c, {
              value: gk.worldOptions.defaultGamemode,
              onChange: kk => {
                Ce("defaultGamemode", kk)
              },
              showAll: vk,
              disabled: oe
            }), (Wk || !(0, yk.L)(Hk) && Hk > 0) && (0, bk.jsx)(Zk.g, {
              mapTypes: Wk ? Sk.F : Sk.l,
              value: gk.mapOptions.mapType,
              onChange: kk => {
                const ek = {
                  mapType: kk
                };
                "customSchematic" !== kk && (ek.schematicIdList = []), Xe(ek)
              },
              showAll: vk,
              disabled: oe,
              children: "customSchematic" === gk.mapOptions.mapType && (0, bk.jsxs)(bk.Fragment, {
                children: [(0, bk.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Wk && zk("customLobby:selectWorldSchematic"), !Wk && zk("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Hk
                  })]
                }), (0, bk.jsx)("div", {
                  className: Gk()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Dk
                  }),
                  children: (0, bk.jsx)(Qk.e, {
                    loading: null === Bk,
                    schematics: null !== Bk && void 0 !== Bk ? Bk : [],
                    onSchematicPicked: function(kk) {
                      const ek = gk.mapOptions.schematicIdList;
                      if (ek.includes(kk.schematicId)) Xe({
                        schematicIdList: ek.filter((ek => ek !== kk.schematicId))
                      });
                      else {
                        if (Hk && gk.mapOptions.schematicIdList.length >= Hk) return;
                        Xe({
                          schematicIdList: [...gk.mapOptions.schematicIdList, kk.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: gk.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), vk && (0, bk.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, bk.jsx)("div", {
                className: "SectionTitle",
                children: zk("customLobby:listedOptions")
              }), (0, bk.jsxs)(Xk.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, bk.jsx)(Uk.c, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)(wk.c, {
                    onValueChange: (kk, ek) => {
                      ee("description", kk)
                    },
                    maxLength: 100,
                    defaultValue: gk.listedOptions.description
                  })
                }), (0, bk.jsx)(Uk.c, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)(Xk.e, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, bk.jsx)("input", {
                      type: "color",
                      value: gk.listedOptions.color,
                      onChange: kk => {
                        ee("color", kk.target.value)
                      }
                    })
                  })
                }), (0, bk.jsx)(Uk.c, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)(wk.c, {
                    onValueChange: (kk, ek) => {
                      ee("emojis", kk)
                    },
                    maxLength: 6,
                    defaultValue: gk.listedOptions.emojis
                  })
                })]
              })]
            }), vk && Wk && (0, bk.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, bk.jsx)("div", {
                className: "SectionTitle",
                children: zk("customLobby:advancedOptions")
              }), (0, bk.jsxs)(Xk.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, bk.jsx)(Uk.c, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)(wk.c, {
                    onValueChange: (kk, ek) => {
                      Ce("worldGenSeed", kk)
                    },
                    maxLength: pk.G
                  })
                }), (0, bk.jsx)(Uk.c, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)(Uk.b, {
                    checked: gk.worldOptions.disableProtectors,
                    setChecked: kk => {
                      Ce("disableProtectors", kk)
                    }
                  })
                }), (0, bk.jsx)(Uk.c, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)(Uk.b, {
                    checked: gk.worldOptions.disableTribeCreation,
                    setChecked: kk => {
                      Ce("disableTribeCreation", kk)
                    }
                  })
                }), (0, bk.jsx)(Uk.c, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)("input", {
                    type: "number",
                    max: lk.G,
                    value: null !== (ik = gk.worldOptions.voidDeathHeight) && void 0 !== ik ? ik : "",
                    onChange: kk => {
                      const ek = parseInt(kk.target.value);
                      Ce("voidDeathHeight", isNaN(ek) ? null : ek)
                    }
                  })
                }), (0, bk.jsx)(Uk.c, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)(Uk.b, {
                    checked: gk.worldOptions.disableLobbySpawn,
                    setChecked: kk => {
                      Ce("disableLobbySpawn", kk)
                    }
                  })
                }), (0, bk.jsx)(Uk.c, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)("input", {
                    type: "number",
                    min: lk.O,
                    max: lk.J,
                    value: null !== (rk = gk.worldOptions.worldBorder) && void 0 !== rk ? rk : "",
                    onChange: kk => {
                      const ek = parseInt(kk.target.value);
                      Ce("worldBorder", isNaN(ek) ? null : ek)
                    }
                  })
                }), (0, bk.jsx)(Uk.c, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)(Uk.b, {
                    checked: gk.worldOptions.disableMobs,
                    setChecked: kk => {
                      Ce("disableMobs", kk)
                    }
                  })
                }), (0, bk.jsx)(Uk.c, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== Dk,
                  children: (0, bk.jsx)(Uk.b, {
                    checked: !0 === gk.worldOptions.disableReplays,
                    setChecked: kk => {
                      Ce("disableReplays", kk)
                    }
                  })
                })]
              })]
            }), Wk && (0, bk.jsx)(nk.d, {
              callbacks: Se,
              disabled: "Enter" !== Dk,
              advancedMode: vk
            })]
          })
        }), (0, bk.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, bk.jsx)(Kk.i, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Dk,
            onClick: () => {
              !async function() {
                if ("Enter" === Dk) {
                  Ek("Loading"), Ik("");
                  try {
                    await uk.d.createCustomLobby(gk), Ek("Success")
                  } catch (kk) {
                    Ik(kk.message), console.error(kk.message), Ek("Enter")
                  }
                }
              }()
            },
            children: zk("general:create")
          }), Wk && (0, bk.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": oe || void 0,
            children: (0, bk.jsx)(Uk.c, {
              label: "customLobby:showAdvancedOptions",
              disabled: oe,
              onLabelClick: () => {
                mk(!vk)
              },
              children: (0, bk.jsx)(Uk.b, {
                checked: vk,
                setChecked: mk
              })
            })
          }), sk && (0, bk.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: sk
          })]
        })]
      })
    }
  },
  39739: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(2409),
      ik = Ck(1402);

    function Gk(kk) {
      let {
        locked: ek,
        children: Ck
      } = kk;
      const Xk = (0, Tk.useRef)(null),
        Gk = (0, wk.e)(Xk, "y");
      return (0, ik.jsx)("div", {
        ref: Xk,
        className: Sk()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Gk.before,
          CreateCustomLobbyBodyMoreBelow: Gk.after
        }),
        "data-pad-ignore": ek || void 0,
        children: Ck
      })
    }
  },
  39733: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      g: () => Qk
    });
    var Xk = Ck(62),
      Sk = Ck(1874),
      Tk = Ck(1510),
      wk = Ck(2019),
      ik = Ck(7146),
      Gk = Ck(8741),
      Vk = Ck(1579),
      Yk = Ck(1618),
      dk = Ck(1402);

    function uk(kk) {
      let {
        loading: ek,
        schematics: Ck,
        onSchematicPicked: Xk,
        selectedSchematicIdList: Sk = [],
        disableAutoExport: Gk
      } = kk;
      const {
        t: Vk
      } = (0, Tk.D)();
      return (0, dk.jsxs)("div", {
        className: "SchematicList",
        children: [ek && (0, dk.jsx)(wk.b, {}), !ek && 0 === Ck.length && (0, dk.jsx)("div", {
          className: "NoSchematicsText",
          children: Vk("worldBuilder:noSavedSchematic")
        }), !ek && Ck.map((kk => (0, dk.jsx)(ik.g, {
          source: {
            type: "schematic",
            schematic: kk
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Xk(kk)
          },
          isSelected: Sk.includes(kk.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: kk.isAutoExported && Gk,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, kk.schematicId)))]
      })
    }

    function Kk(kk) {
      let {
        ownedSchematics: ek,
        currentWorldSchematicId: Ck,
        onClose: Sk
      } = kk;
      const {
        t: wk
      } = (0, Tk.D)(), [ik, Kk] = (0, Xk.useState)(null);
      return (0, dk.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === ik && (0, dk.jsxs)(dk.Fragment, {
          children: [(0, dk.jsx)(Yk.c, {
            role: "heading",
            "aria-level": 1,
            children: wk("worldBuilder:schematicList")
          }), (0, dk.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, dk.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: wk("worldBuilder:clickSchematicForOptions")
            }), (0, dk.jsx)(Vk.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, dk.jsx)(uk, {
                loading: !1,
                schematics: ek,
                onSchematicPicked: kk => {
                  Kk(kk)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== ik && (0, dk.jsx)(Gk.h, {
          schematic: ik,
          inSourceWorld: ik.schematicId === Ck,
          onSchematicUpdate: kk => {
            Kk(kk)
          },
          onClose: () => {
            Kk(null), Sk()
          }
        })]
      })
    }

    function Qk(kk) {
      let {
        ownedSchematics: ek,
        currentWorldSchematicId: Ck,
        onClose: Xk
      } = kk;
      Sk.NotificationProvider.showCustomPopup({
        body: kk => (0, dk.jsx)(Kk, {
          ownedSchematics: ek,
          currentWorldSchematicId: Ck,
          onClose: kk
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Xk,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8708: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1917),
      wk = Ck(2019),
      ik = Ck(5812),
      Gk = Ck(814),
      Vk = Ck(5784),
      Yk = Ck(7178),
      dk = Ck(1402);

    function uk(kk) {
      let {
        game: ek,
        defer: Ck = !1
      } = kk;
      const Xk = (0, Gk.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uk = (0, Vk.g)(ek, Xk),
        Kk = (0, ik.e)(uk, {
          defer: Ck
        }),
        Qk = void 0 !== Kk.blurhash;
      return (0, dk.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Kk.isLoading && !Qk && (0, dk.jsx)(wk.b, {
          loaderType: "Secondary"
        }), !Kk.failed && (null !== Kk.src || Qk) && (0, dk.jsx)("div", {
          className: Sk()("SchematicImage", Yk.j, {
            SchematicImageFadeIn: Kk.fadeIn && !Qk
          }),
          style: (0, Yk.h)(Kk),
          children: (0, dk.jsx)(Yk.d, {
            image: Kk
          })
        }), Kk.failed && (0, dk.jsx)("div", {
          className: "SchematicImageError",
          children: (0, dk.jsx)(Tk.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8851: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(8803),
      ik = Ck(2019),
      Gk = Ck(1510),
      Vk = Ck(6779),
      Yk = Ck(6944),
      dk = Ck(1917),
      uk = Ck(6782),
      Kk = Ck(8853),
      Qk = Ck(8867),
      Jk = Ck(1402);

    function Pk(kk) {
      let {
        folderName: ek,
        onTexturePackUpdated: Sk,
        disabled: Pk = !1,
        maxFileSizeMb: xk,
        packOwner: ck
      } = kk;
      const {
        t: Ak
      } = (0, Gk.D)(), [yk, Uk] = (0, Xk.useState)(!1), [Rk, lk] = (0, Xk.useState)(null), [pk, nk] = (0, Xk.useState)([]), fk = (0, Xk.useRef)(null);
      async function Zk(kk) {
        Uk(!0), nk([]), fk.current = null;
        try {
          const {
            texturePackJson: ek,
            warnings: Xk
          } = await (0, Vk.h)(kk);
          if ("customGame" === ck && (0, Yk.i)(ek)) return void lk(Ak(Yk.b));
          if (void 0 !== xk) {
            const kk = JSON.stringify(ek).length / 1048576;
            if (kk > xk) return void lk(Ak("customTexturePack:packTooBig", {
              size: kk.toFixed(1),
              max: xk
            }))
          }
          lk(null);
          const Tk = Xk.map((kk => {
            let {
              translationKey: ek,
              params: Ck
            } = kk;
            return (0, Kk.i)(Ak, ek, Ck)
          }));
          nk(Tk), Sk(ek), fk.current = ek,
            function(kk, ek) {
              const Xk = kk.modelOverrides;
              Xk && Ck.e(301).then((() => Ck(40378))).then((Ck => {
                let {
                  packDisplayName: Sk,
                  refusedPackModels: Tk,
                  packModelSummary: wk
                } = Ck;
                const ik = Sk(kk.metaData),
                  Gk = wk(ik, Tk(ik, Xk, !1));
                Gk && ek(Gk)
              })).catch((kk => {
                console.error("Checking the texture pack's models failed:", kk)
              }))
            }(ek, (kk => {
              fk.current === ek && nk([...Tk, kk])
            }))
        } catch (ek) {
          if (ek instanceof uk.c) {
            const kk = "customTexturePack:invalidPack" !== ek.translationKey || (0, Qk.f)() ? ek.translationKey : "customTexturePack:invalidPackZip";
            lk((0, Kk.i)(Ak, kk, ek.params))
          } else console.error("Couldn't read the texture pack", ek), lk(Ak("customTexturePack:errorTitle"))
        } finally {
          Uk(!1)
        }
      }
      const {
        getRootProps: ak,
        getInputProps: qk,
        isDragActive: bk,
        open: rk
      } = (0, wk.c)({
        onDrop: Zk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Pk
      });
      return (0, Jk.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Jk.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Ak("settingsMenu:customTextureWarning"), ".", (0, Jk.jsx)("br", {}), Ak("settingsMenu:viewDocumentation"), ":", " ", (0, Jk.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Rk && (0, Jk.jsxs)("div", {
          className: "CustomTextureError",
          children: [Ak("general:error"), ": ", Rk]
        }), pk.length > 0 && (0, Jk.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Jk.jsx)("div", {
            children: Ak("customTexturePack:loadedWithSkips")
          }), pk.map((kk => (0, Jk.jsx)("div", {
            children: kk
          }, kk)))]
        }), (0, Jk.jsxs)("div", {
          ...ak({
            className: Tk()("CustomTextureFolderUpload", {
              ActiveDrag: bk,
              Disabled: Pk
            })
          }),
          children: [(0, Jk.jsx)("input", {
            ...qk({
              webkitdirectory: "true"
            })
          }), yk && (0, Jk.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Jk.jsx)(ik.b, {})
          }), !yk && !bk && ek && (0, Jk.jsxs)(Jk.Fragment, {
            children: [(0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Jk.jsx)(dk.c, {
                name: "folder-image"
              })
            }), (0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: ek
            })]
          }), !yk && (bk || !ek) && (0, Jk.jsxs)(Jk.Fragment, {
            children: [(0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Jk.jsx)(dk.c, {
                name: "up-from-bracket"
              })
            }), (0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Ak((0, Qk.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !yk && (0, Jk.jsx)(Qk.e, {
            disabled: Pk,
            openFolderPicker: rk,
            onFiles: kk => {
              Zk(kk)
            }
          })]
        })]
      })
    }
  },
  8867: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      f: () => Vk
    });
    var Xk = Ck(62),
      Sk = Ck(2007),
      Tk = Ck(1510),
      wk = Ck(116),
      ik = Ck(6703),
      Gk = Ck(1402);

    function Vk() {
      return !(0, wk.isMobile)()
    }

    function Yk(kk) {
      let {
        disabled: ek,
        openFolderPicker: Ck,
        onFiles: wk
      } = kk;
      const {
        t: Yk
      } = (0, Tk.D)(), dk = (0, Xk.useRef)(null);
      return (0, Gk.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Gk.jsx)("input", {
          ref: dk,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(kk) {
            const ek = Array.from(kk.target.files);
            kk.target.value = "", wk(ek)
          }
        }), Vk() && (0, Gk.jsx)(Sk.d, {
          disabled: ek,
          onClick: Ck,
          children: Yk("general:chooseFolder")
        }), (0, Gk.jsx)(Sk.d, {
          disabled: ek,
          onClick: () => {
            (0, ik.g)(dk.current)
          },
          children: Yk("general:chooseZip")
        })]
      })
    }
  },
  8844: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Jk,
      h: () => Pk
    });
    var Xk = Ck(6779),
      Sk = Ck(3209),
      Tk = Ck(62),
      wk = Ck(1363),
      ik = Ck.n(wk),
      Gk = Ck(1579),
      Vk = Ck(2019),
      Yk = Ck(6772),
      dk = Ck(1874),
      uk = Ck(8851),
      Kk = Ck(8875),
      Qk = Ck(1402);

    function Jk() {
      var kk;
      const [, ek] = (0, Tk.useReducer)((kk => kk + 1), 0);

      function Ck(kk) {
        Yk.c.setFromJson(kk, "player");
        const Ck = Yk.c.saveTexturePack(),
          Xk = Yk.c.toJson();
        Ck.then((kk => {
          kk && (0, Kk.c)(Xk)
        })), ek()
      }
      async function wk(kk) {
        if (Yk.c.getId() !== kk.metaData.id) {
          if (Yk.c.getId() === Sk.s.CUSTOM && Yk.c.getFromFolderName()) {
            const kk = dk.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await kk.getResult()) return
          }
          Ck(kk)
        }
      }
      const ik = Xk.b,
        Gk = [ik, ...Object.values(Sk.s).filter((kk => kk !== ik))];
      return (0, Qk.jsx)(Qk.Fragment, {
        children: (0, Qk.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Qk.jsx)("div", {
            className: "TexturePackList",
            children: Gk.map((kk => (0, Qk.jsx)(Pk, {
              id: kk,
              isSelected: kk === Yk.c.getId(),
              setSelected: wk
            }, kk)))
          }), Yk.c.getId() === Sk.s.CUSTOM && (0, Qk.jsx)(uk.d, {
            folderName: null !== (kk = Yk.c.getFromFolderName()) && void 0 !== kk ? kk : null,
            onTexturePackUpdated: function(kk) {
              Ck(kk)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Pk(kk) {
      let {
        id: ek,
        isSelected: Ck,
        setSelected: wk,
        disabled: Yk = !1
      } = kk;
      const [dk, uk] = (0, Tk.useState)(!0), [Kk, Jk] = (0, Tk.useState)(""), [Pk, xk] = (0, Tk.useState)(""), [ck, Ak] = (0, Tk.useState)(""), yk = (0, Tk.useRef)({});
      return (0, Tk.useEffect)((() => {
        (0, Xk.f)(ek).then((kk => {
          var ek;
          kk && (yk.current = kk, uk(!1), Jk(yk.current.metaData.name), xk(yk.current.metaData.author), Ak(null !== (ek = yk.current.metaData.previewImage) && void 0 !== ek ? ek : ""))
        })).catch((kk => {
          console.warn(`Failed to fetch texture pack ${ek}`, kk)
        }))
      }), [ek]), (0, Qk.jsxs)(Gk.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Yk || void 0,
        className: ik()("TexturePack", {
          Selected: Ck,
          Custom: ek === Sk.s.CUSTOM,
          Disabled: Yk
        }),
        onClick: () => {
          dk || Yk || wk(yk.current)
        },
        children: [(0, Qk.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: ck ? `url(${ck})` : void 0
          }
        }), dk && (0, Qk.jsx)("div", {
          className: "TexturePackName",
          children: (0, Qk.jsx)(Vk.b, {})
        }), !dk && Kk && (0, Qk.jsx)("div", {
          className: "TexturePackName",
          children: Kk
        }), !dk && Pk && (0, Qk.jsx)("div", {
          className: "TexturePackAuthor",
          children: Pk
        })]
      })
    }
  },
  8853: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      f: () => wk,
      i: () => Tk
    });
    var Xk = Ck(8856);
    const Sk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];

    function Tk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Xk = {};
      for (const Sk in Ck) Xk[Sk] = `\0${Sk}\0`;
      return kk(ek, Xk).replace(/\0(\w+)\0/g, ((kk, ek) => Ck[ek]))
    }

    function wk(kk) {
      return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
    }

    function ik(kk) {
      const ek = new Map(kk.map((kk => [Gk(kk).join("."), kk])));
      if (0 === ek.size) return [];
      const Ck = Yk([...ek.values()]);
      return 0 === Ck[0].length ? [] : Ck
    }

    function Gk(kk) {
      return Sk.map((ek => ek(kk)))
    }
    const Vk = Sk.map((kk => new Set(Xk.c.map(kk)).size));

    function Yk(kk) {
      const ek = Sk.map((ek => new Set(kk.map(ek)))),
        Ck = ek.reduce(((kk, ek) => kk * ek.size), 1),
        Xk = ek.every(((kk, ek) => 1 === kk.size || kk.size === Vk[ek]));
      if (Ck === kk.length && Xk) return [Sk.filter(((kk, Ck) => 1 === ek[Ck].size)).map((ek => ek(kk[0])))];
      let Tk = null;
      for (let wk = 0; wk < Sk.length; wk++) {
        if (1 === ek[wk].size) continue;
        const Ck = dk(kk, Sk[wk]).flatMap(Yk);
        (null === Tk || Ck.length < Tk.length) && (Tk = Ck)
      }
      return Tk
    }

    function dk(kk, ek) {
      const Ck = new Map;
      for (const Sk of kk) {
        var Xk;
        const kk = ek(Sk);
        Ck.set(kk, [...null !== (Xk = Ck.get(kk)) && void 0 !== Xk ? Xk : [], Sk])
      }
      return [...Ck.values()]
    }
  },
  39735: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      g: () => dk
    });
    var Xk = Ck(1579),
      Sk = (Ck(62), Ck(1363)),
      Tk = Ck.n(Sk),
      wk = Ck(8779),
      ik = Ck(447),
      Gk = Ck(1510),
      Vk = Ck(1402);

    function Yk(kk) {
      let {
        value: ek,
        onChange: Ck,
        showAll: Sk,
        disabled: Yk = !1
      } = kk;
      const {
        t: dk
      } = (0, Gk.D)();
      return (0, Vk.jsxs)("div", {
        className: Tk()("BloxdForm GamemodeForm", {
          BasicOptions: !Sk
        }),
        children: [(0, Vk.jsx)("div", {
          className: "SectionTitle",
          children: dk("classic:defaultGamemode")
        }), (0, Vk.jsx)(Xk.e, {
          level: 2,
          className: "SectionBody",
          children: wk.D.map((kk => Sk || (0, wk.v)(kk) ? (0, Vk.jsx)("button", {
            type: "button",
            className: Tk()("WorldGamemode", {
              Selected: ek === kk
            }),
            disabled: Yk,
            onClick: () => {
              Ck(kk)
            },
            style: {
              "--background-image": `url(${ik.F[kk]})`
            },
            children: ik.C[kk]
          }, kk) : null))
        })]
      })
    }

    function dk(kk) {
      let {
        mapTypes: ek,
        value: Ck,
        onChange: Sk,
        showAll: Yk,
        disabled: dk = !1,
        children: uk
      } = kk;
      const {
        t: Kk
      } = (0, Gk.D)();
      return (0, Vk.jsxs)("div", {
        className: Tk()("BloxdForm MapTypeForm", {
          BasicOptions: !Yk
        }),
        children: [(0, Vk.jsx)("div", {
          className: "SectionTitle",
          children: Kk("customLobby:mapType")
        }), (0, Vk.jsx)(Xk.e, {
          level: 2,
          className: "SectionBody",
          children: ek.map((kk => Yk || (0, wk.x)(kk) ? (0, Vk.jsx)("button", {
            type: "button",
            className: Tk()("MapType", {
              Selected: Ck === kk
            }),
            disabled: dk,
            onClick: () => {
              Sk(kk)
            },
            style: {
              "--background-image": `url(${ik.m[kk]})`
            },
            children: ik.l[kk]
          }, kk) : null))
        }), uk]
      })
    }
  },
  8856: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk.k,
      c: () => Sk,
      e: () => Xk.p
    });
    var Xk = Ck(8863);
    const Sk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((ek => ({
      strict: kk,
      program: ek
    })))))
  },
  8881: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return wk(kk, ek)
    }

    function Sk(kk, ek) {
      return wk(Tk(kk), Tk(ek))
    }

    function Tk(kk) {
      var ek, Ck, Xk, Sk, Tk;
      return {
        textureOverrides: null !== (ek = kk.textureOverrides) && void 0 !== ek ? ek : {},
        modelOverrides: null !== (Ck = kk.modelOverrides) && void 0 !== Ck ? Ck : {},
        skyBoxes: null !== (Xk = kk.skyBoxes) && void 0 !== Xk ? Xk : {},
        customCss: null !== (Sk = kk.customCss) && void 0 !== Sk ? Sk : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Tk = kk.animations) && void 0 !== Tk ? Tk : {}
      }
    }

    function wk(kk, ek) {
      if (kk === ek) return !0;
      if ("object" !== typeof kk || "object" !== typeof ek || null === kk || null === ek || Array.isArray(kk) !== Array.isArray(ek)) return !1;
      const Ck = kk,
        Xk = ek,
        Sk = Object.keys(Ck);
      return Sk.length === Object.keys(Xk).length && Sk.every((kk => Object.prototype.hasOwnProperty.call(Xk, kk) && wk(Ck[kk], Xk[kk])))
    }
    Ck.d(ek, {
      c: () => Sk,
      f: () => Xk
    })
  },
  8875: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      g: () => ik
    });
    var Xk = Ck(3209),
      Sk = Ck(8881);
    let Tk = null;

    function wk(kk) {
      Tk = {
        pack: kk.metaData.id === Xk.d ? null : kk
      }
    }

    function ik(kk) {
      return !(null === Tk || !(0, Sk.f)(Tk.pack, kk)) && (Tk = null, !0)
    }
  },
  8779: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Tk,
      D: () => ik,
      F: () => Vk,
      b: () => wk,
      e: () => Sk,
      f: () => dk,
      h: () => uk,
      i: () => Pk,
      l: () => Gk,
      p: () => Xk,
      t: () => Kk,
      v: () => Qk,
      x: () => Jk
    });
    const Xk = ["public", "unlisted", "private"],
      Sk = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Tk = 20,
      wk = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      ik = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Gk = ["default", "customSchematic"],
      Vk = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Yk = ["survival", "peaceful", "creative"],
      dk = ["default", "flat", "twoDimensions", "skyGrid"],
      uk = ["dayNight", "fallDamage", "survivalGuns"],
      Kk = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Qk(kk) {
      return Yk.includes(kk)
    }

    function Jk(kk) {
      return dk.includes(kk)
    }
    const Pk = ["global", "perLobby", "none"]
  },
  8813: (kk, ek, Ck) => {
    var Xk = Ck(8818);

    function Sk() {}

    function Tk() {}
    Tk.resetWarningCache = Sk, kk.exports = function() {
      function kk(kk, ek, Ck, Sk, Tk, wk) {
        if (wk !== Xk) {
          var ik = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ik.name = "Invariant Violation", ik
        }
      }

      function ek() {
        return kk
      }
      kk.isRequired = kk;
      var Ck = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: ek,
        element: kk,
        elementType: kk,
        instanceOf: ek,
        node: kk,
        objectOf: ek,
        oneOf: ek,
        oneOfType: ek,
        shape: ek,
        exact: ek,
        checkPropTypes: Tk,
        resetWarningCache: Sk
      };
      return Ck.PropTypes = Ck, Ck
    }
  },
  8807: (kk, ek, Ck) => {
    kk.exports = Ck(8813)()
  },
  8818: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  39726: () => {},
  8863: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => uk,
      d: () => ik,
      h: () => wk,
      k: () => Xk,
      m: () => Jk,
      o: () => dk,
      p: () => Sk,
      t: () => Tk,
      w: () => Vk,
      z: () => Yk
    });
    const Xk = 5;

    function Sk(kk) {
      return kk === Xk
    }

    function Tk(kk) {
      return [...kk.features]
    }
    const wk = 262144,
      ik = 256,
      Gk = 256;

    function Vk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
      const ek = [];
      for (const [Ck, Xk] of Object.entries(kk)) {
        if ("string" !== typeof Xk) return `${Ck} isn't text.`;
        ek.push({
          path: Ck,
          source: Xk
        })
      }
      return ek.sort(((kk, ek) => dk(kk.path, ek.path))),
        function(kk) {
          if (0 === kk.length) return "The pack has no .wgsl files.";
          if (kk.length > ik) return `The pack has more than ${ik} .wgsl files.`;
          const ek = new Set;
          for (const {
              path: Ck
            }
            of kk) {
            const kk = Kk(Ck);
            if (null !== kk) return kk;
            if (ek.has(Ck)) return `The pack has two files at ${Ck}.`;
            ek.add(Ck)
          }
          return uk(kk) > wk ? `The pack's .wgsl files are over ${wk/1024} KB in total.` : null
        }(ek) ?? ek
    }

    function Yk(kk) {
      const ek = {};
      for (const Ck of kk) ek[Ck.path] = Ck.source;
      return ek
    }

    function dk(kk, ek) {
      return kk < ek ? -1 : kk > ek ? 1 : 0
    }

    function uk(kk) {
      const ek = new TextEncoder;
      let Ck = 0;
      for (const {
          source: Xk
        }
        of kk) Ck += ek.encode(Xk).byteLength;
      return Ck
    }

    function Kk(kk) {
      if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
      if (kk.length > Gk) return `A file path is over ${Gk} characters.`;
      if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
      return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
    }
    const Qk = /^(.*)\[rot\[([1-4])$/;

    function Jk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Xk = new Map;
      ek.forEach(((kk, ek) => {
        let {
          numAnimStates: Ck,
          animStartIdx: Sk
        } = kk;
        for (let Tk = 1; Tk < Ck; Tk++) Xk.set(Sk + Tk - 1, ek)
      }));
      const Sk = Object.entries(kk),
        Tk = new Map;
      for (const [Jk, Pk] of Sk) {
        const kk = Qk.exec(Jk);
        "1" === kk?.[2] && Tk.set(kk[1], Pk + 1)
      }
      const wk = kk => {
          const ek = Qk.exec(kk);
          return ek && Tk.has(ek[1]) ? {
            root: ek[1],
            rotation: Number(ek[2]) - 1
          } : null
        },
        ik = new Set(Sk.map((kk => {
          let [ek] = kk;
          return wk(ek)?.root ?? ek
        }))),
        Gk = (kk, Ck) => {
          const Xk = kk.replace(/_?0$/, "");
          return (ek[Ck]?.numAnimStates ?? 0) > 1 && !ik.has(Xk) ? Xk : kk
        },
        Vk = new Map;
      for (const [Qk, Jk] of Sk) Vk.set(Jk, Gk(wk(Qk)?.root ?? Qk, Jk));
      const Yk = Sk.reduce(((kk, ek) => {
          let [, Ck] = ek;
          return Math.max(kk, Ck + 1)
        }), 0),
        dk = Array.from({
          length: Yk
        }, ((kk, ek) => ({
          id: ek + 1,
          rotation: 0
        }))),
        uk = new Map,
        Kk = new Map;
      for (const [Qk, Jk] of Sk) {
        const kk = wk(Qk),
          ek = Xk.get(Jk);
        if (void 0 !== ek) {
          const Ck = Vk.get(ek);
          Kk.set(Qk, {
            name: Qk,
            texture: Ck,
            kind: "frame"
          }), kk && !Kk.has(kk.root) && Kk.set(kk.root, {
            name: kk.root,
            texture: Ck,
            kind: "frame"
          });
          continue
        }
        const Ck = Vk.get(Jk),
          Sk = kk?.root ?? Qk;
        if (Ck !== Sk && Kk.set(Sk, {
            name: Sk,
            texture: Ck,
            kind: "frame"
          }), kk) {
          const ek = Tk.get(kk.root);
          dk[Jk] = {
            id: ek,
            rotation: kk.rotation
          }, uk.set(Ck, ek), Kk.set(Qk, {
            name: Qk,
            texture: Ck,
            kind: "rotation"
          })
        } else uk.set(Ck, Jk + 1)
      }
      for (const Qk of uk.keys()) Kk.delete(Qk);
      for (const [Qk, Jk] of Ck) {
        const kk = uk.get(Jk);
        void 0 === kk || uk.has(Qk) || (uk.set(Qk, kk), Kk.delete(Qk))
      }
      return {
        named: [...uk].sort(((kk, ek) => {
          let [Ck] = kk, [Xk] = ek;
          return Ck < Xk ? -1 : Ck > Xk ? 1 : 0
        })).map((kk => {
          let [ek, Ck] = kk;
          return {
            name: ek,
            id: Ck
          }
        })),
        aliases: [...Kk.values()],
        layers: dk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);