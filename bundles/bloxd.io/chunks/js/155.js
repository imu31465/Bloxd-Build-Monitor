export const id = 155;
export const ids = [155];
export const modules = {
  8137: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => AU,
      f: () => uU,
      g: () => lU
    });
    var nU = eU(1621),
      FU = (eU(8139), eU(1527)),
      OU = eU(1406),
      pU = eU.n(OU),
      KU = eU(1863),
      TU = (eU(70), eU(6948)),
      wU = eU(1899),
      qU = eU(1435);

    function uU(UU) {
      let {
        children: jU,
        label: eU,
        className: OU,
        circleInfoText: TU,
        disabled: uU,
        onLabelClick: AU
      } = UU;
      const {
        t: lU
      } = (0, FU.P)(), JU = (0, qU.jsxs)(nU.c, {
        level: 2,
        surface: "panel",
        className: pU()("Label", {
          ClickableLabel: void 0 !== AU
        }),
        onClick: AU,
        children: [lU(eU), TU && (0, qU.jsx)(wU.c, {
          name: "circle-info"
        })]
      });
      return (0, qU.jsxs)("div", {
        className: pU()("LabeledInput", {
          [OU]: OU,
          DisabledLabelInput: uU
        }),
        children: [TU && (0, qU.jsx)(KU.f, {
          tooltipInner: (0, qU.jsx)("div", {
            className: "LabeledInputTooltip",
            children: lU(TU)
          }),
          children: JU
        }), !TU && JU, jU]
      })
    }

    function AU(UU) {
      let {
        checked: jU,
        setChecked: eU,
        disabled: FU = !1,
        ariaLabel: OU
      } = UU;
      return (0, qU.jsx)(nU.c, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": FU || void 0,
        onClick: UU => {
          FU || eU(!jU)
        },
        children: (0, qU.jsx)(TU.d, {
          checked: jU,
          onChange: UU => {
            eU(UU.target.checked)
          },
          disabled: FU,
          ariaLabel: OU
        })
      })
    }

    function lU(UU) {
      let {
        checked: jU,
        setChecked: eU,
        disabled: nU
      } = UU;
      return (0, qU.jsx)("div", {
        className: pU()("SwitchContainer", {
          SwitchContainerDisabled: nU
        }),
        onClick: () => {
          nU || eU(!jU)
        },
        children: (0, qU.jsx)(TU.d, {
          checked: jU,
          onChange: UU => {
            eU(UU.target.checked)
          },
          disabled: !!nU
        })
      })
    }
  },
  8143: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(7241),
      pU = eU(1527),
      KU = eU(1621),
      TU = eU(1435);
    const wU = [...OU.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function qU(UU) {
      const {
        disabled: jU,
        hideWrapper: eU
      } = UU, {
        t: nU
      } = (0, pU.P)(), FU = (UU.advancedMode ? wU.map((jU => [jU, UU.callbacks[jU]])) : OU.m.map((jU => [jU, UU.callbacks[jU]]))).map((UU => {
        let [eU, nU] = UU;
        return (0, TU.jsx)(uU, {
          plugin: eU,
          callbacks: nU,
          disabled: jU
        }, eU)
      }));
      return eU ? (0, TU.jsx)("div", {
        className: "PluginsGrid",
        children: FU
      }) : (0, TU.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, TU.jsx)("div", {
          className: "SectionTitle",
          children: nU("worldBuilder:pluginsSection")
        }), (0, TU.jsx)(KU.c, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: FU
        })]
      })
    }

    function uU(UU) {
      let {
        plugin: jU,
        callbacks: {
          isEnabled: eU,
          iL: nU
        },
        disabled: OU
      } = UU;
      const {
        t: wU
      } = (0, pU.P)(), qU = eU();
      return (0, TU.jsxs)(KU.c, {
        level: 2,
        className: FU()("PluginCard", {
          PluginCardEnabled: qU,
          PluginCardDisabledForm: OU
        }),
        "data-pad-focusable": !0,
        "aria-disabled": OU || void 0,
        onClick: () => {
          OU || nU(!qU)
        },
        children: [(0, TU.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, TU.jsx)("img", {
            src: `/textures/games/classic/customGames/${jU}.png`,
            alt: jU
          })
        }), (0, TU.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, TU.jsx)("div", {
            className: "PluginCardTitle",
            children: wU(AU[jU])
          }), (0, TU.jsx)("div", {
            className: "PluginCardDescription",
            children: wU(lU[jU])
          })]
        }), (0, TU.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: wU(qU ? "general:on" : "general:off")
        })]
      })
    }
    const AU = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      lU = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8165: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1527),
      pU = eU(1899),
      KU = eU(1435);

    function TU(UU) {
      let {
        textKey: jU,
        allowed: eU
      } = UU;
      const {
        t: nU
      } = (0, OU.P)();
      return (0, KU.jsxs)("li", {
        className: FU()("PolicyListItem", eU ? "Allowed" : "NotAllowed"),
        children: [(0, KU.jsx)(pU.c, {
          name: eU ? "check" : "x"
        }), (0, KU.jsx)("span", {
          children: nU(jU)
        })]
      })
    }

    function wU(UU) {
      let {
        allowed: jU,
        notAllowed: eU
      } = UU;
      return (0, KU.jsxs)("ul", {
        className: "PolicyList",
        children: [jU.map((UU => (0, KU.jsx)(TU, {
          textKey: UU,
          allowed: !0
        }, UU))), eU.map((UU => (0, KU.jsx)(TU, {
          textKey: UU,
          allowed: !1
        }, UU)))]
      })
    }
  },
  8154: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU,
      f: () => zU
    });
    var nU = eU(70),
      FU = eU(4019),
      OU = eU(1527),
      pU = eU(8137),
      KU = eU(1899),
      TU = eU(1858),
      wU = eU(1979),
      qU = eU(8157),
      uU = eU(8165),
      AU = eU(1435);
    const lU = FU.N.map((UU => `worldBuilder:publishingPolicy_${UU}`)),
      JU = Object.keys(FU.P).map((UU => `worldBuilder:publishingPolicy_${UU}`));

    function WU(UU) {
      let {
        onScrolledToEnd: jU
      } = UU;
      return (0, AU.jsx)(qU.b, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: jU,
        children: (0, AU.jsx)(uU.e, {
          allowed: lU,
          notAllowed: JU
        })
      })
    }

    function aU(UU) {
      let {
        onAnswer: jU
      } = UU;
      const [eU, FU] = (0, nU.useState)(!1), [OU, KU] = (0, nU.useState)(!1), wU = (0, nU.useCallback)((() => {
        KU(!0)
      }), []);
      return (0, AU.jsxs)(TU.j, {
        close: () => {
          jU(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !eU,
          onClick: () => {
            jU(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            jU(!1)
          }
        },
        children: [(0, AU.jsx)(WU, {
          onScrolledToEnd: wU
        }), (0, AU.jsx)(pU.f, {
          className: "PublishingPolicyAgree",
          label: OU ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !OU,
          onLabelClick: () => {
            FU(!eU)
          },
          children: (0, AU.jsx)(pU.b, {
            checked: eU,
            setChecked: FU,
            disabled: !OU
          })
        })]
      })
    }

    function zU() {
      const {
        t: UU
      } = (0, OU.P)(), [jU, eU] = (0, nU.useState)(!1);
      return (0, AU.jsxs)(AU.Fragment, {
        children: [(0, AU.jsxs)(wU.Z, {
          className: "PublishingPolicyLink",
          onClick: () => {
            eU(!0)
          },
          children: [(0, AU.jsx)(KU.c, {
            name: "shield-halved"
          }), " ", UU("worldBuilder:publishingPolicy")]
        }), jU && (0, AU.jsx)(TU.j, {
          close: () => {
            eU(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, AU.jsx)(WU, {})
        })]
      })
    }
  },
  8134: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      g: () => aU,
      i: () => fU
    });
    eU(70);
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(460),
      pU = eU(7241),
      KU = eU(811),
      TU = eU(8137),
      wU = eU(5339),
      qU = eU(1899),
      uU = eU(1527),
      AU = eU(8143),
      lU = eU(1621),
      JU = eU(1435);

    function WU(UU) {
      let {
        icon: jU,
        title: eU,
        disabled: nU,
        children: OU
      } = UU;
      return (0, JU.jsxs)(lU.c, {
        level: 3,
        surface: "control",
        className: FU()("ManageCard", {
          ManageCardDisabled: nU
        }),
        children: [(0, JU.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, JU.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, JU.jsx)(qU.c, {
              name: jU
            })
          }), (0, JU.jsx)("div", {
            children: (0, JU.jsx)("h2", {
              className: "ManageCardTitle",
              children: eU
            })
          })]
        }), (0, JU.jsxs)("div", {
          className: "ManageCardBody",
          children: [OU, nU && (0, JU.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function aU(UU) {
      let {
        label: jU,
        caption: eU,
        problem: nU,
        children: FU
      } = UU;
      return (0, JU.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== jU && (0, JU.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: jU
        }), FU, nU && (0, JU.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: nU
        }), !nU && eU && (0, JU.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: eU
        })]
      })
    }

    function zU(UU) {
      let {
        label: jU,
        caption: eU,
        disabled: nU,
        children: OU
      } = UU;
      return (0, JU.jsxs)("div", {
        className: FU()("ManageField", {
          ManageFieldDisabled: nU
        }),
        children: [(0, JU.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, JU.jsx)("div", {
            className: "ManageFieldLabel",
            children: jU
          }), (0, JU.jsx)("div", {
            className: "ManageFieldCaption",
            children: eU
          })]
        }), (0, JU.jsx)("div", {
          className: "ManageFieldControl",
          children: OU
        })]
      })
    }

    function fU(UU) {
      var jU, eU;
      let {
        schematicData: nU,
        updateSchematicData: FU,
        publishFormEnabled: qU,
        formEnabled: lU
      } = UU;
      const {
        t: aU
      } = (0, uU.P)(), fU = !qU, tU = {
        tpRequests: {
          isEnabled: () => !nU.disableTpRequests,
          iL: UU => FU("disableTpRequests", !UU)
        },
        spawnProtection: {
          isEnabled: () => !nU.disableSpawnProtection,
          iL: UU => FU("disableSpawnProtection", !UU)
        },
        spawnReset: {
          isEnabled: () => !!nU.enableSpawnReset,
          iL: UU => FU("enableSpawnReset", UU)
        },
        smpMarketplace: {
          isEnabled: () => !!nU.enableSmpMarketplace,
          iL: UU => FU("enableSmpMarketplace", UU)
        },
        survivalGuns: {
          isEnabled: () => !!nU.enableSurvivalGuns,
          iL: UU => FU("enableSurvivalGuns", UU)
        },
        fallDamage: {
          isEnabled: () => !nU.disableFallDamage,
          iL: UU => FU("disableFallDamage", !UU)
        },
        dayNight: {
          isEnabled: () => !!nU.enableDayNight,
          iL: UU => FU("enableDayNight", UU)
        }
      };
      return (0, JU.jsxs)(JU.Fragment, {
        children: [!1 === nU.schematicContainsSpawnBlock && (0, JU.jsx)("div", {
          className: "ManageWarningBanner",
          children: aU("worldBuilder:mustContainSpawnBlock")
        }), (0, JU.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, JU.jsxs)(WU, {
            icon: "globe",
            title: aU("worldBuilder:worldRulesSection"),
            disabled: !lU,
            children: [(0, JU.jsx)(zU, {
              label: aU("classic:defaultGamemode"),
              caption: aU("classic:defaultGamemodeDescription"),
              disabled: fU,
              children: (0, JU.jsx)(wU.e, {
                controlClassName: "ManageDropdown",
                options: pU.B.map((UU => ({
                  value: UU,
                  label: OU.v[UU]
                }))),
                value: nU.defaultGamemode,
                onChange: UU => FU("defaultGamemode", UU.value)
              })
            }), (0, JU.jsx)(zU, {
              label: aU("classic:voidDeathHeight"),
              caption: aU("classic:voidDeathHeightDescription"),
              disabled: fU,
              children: (0, JU.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, JU.jsx)("input", {
                  type: "number",
                  max: KU.B,
                  value: null !== (jU = nU.voidDeathHeight) && void 0 !== jU ? jU : "",
                  onChange: UU => {
                    const jU = parseInt(UU.target.value);
                    FU("voidDeathHeight", jU)
                  }
                }), (0, JU.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: aU("worldBuilder:blocksUnit")
                })]
              })
            }), (0, JU.jsx)(zU, {
              label: aU("classic:worldBorder"),
              caption: aU("classic:worldBorderDescription"),
              disabled: fU,
              children: (0, JU.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, JU.jsx)("input", {
                  type: "number",
                  min: KU.H,
                  max: KU.E,
                  placeholder: aU("worldBuilder:noWorldBorderLimit"),
                  value: null !== (eU = nU.worldBorder) && void 0 !== eU ? eU : "",
                  onChange: UU => {
                    const jU = parseInt(UU.target.value);
                    FU("worldBorder", isNaN(jU) ? null : jU)
                  }
                }), (0, JU.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: aU("worldBuilder:blocksUnit")
                })]
              })
            }), (0, JU.jsx)(zU, {
              label: aU("classic:disableMobs"),
              caption: aU("classic:disableMobsDescription"),
              disabled: fU,
              children: (0, JU.jsx)(TU.g, {
                checked: nU.disableMobs,
                setChecked: UU => FU("disableMobs", UU),
                disabled: fU
              })
            })]
          }), (0, JU.jsxs)(WU, {
            icon: "user-group",
            title: aU("worldBuilder:playerAndLobbySection"),
            disabled: !lU,
            children: [(0, JU.jsx)(zU, {
              label: aU("classic:disableKeepInventory"),
              caption: aU("classic:disableKeepInventoryDescription"),
              disabled: fU,
              children: (0, JU.jsx)(TU.g, {
                checked: nU.disableKeepInventory,
                setChecked: UU => FU("disableKeepInventory", UU),
                disabled: fU
              })
            }), (0, JU.jsx)(zU, {
              label: aU("classic:persistInventory"),
              caption: aU("classic:persistInventoryDescription"),
              disabled: fU,
              children: (0, JU.jsx)(wU.e, {
                controlClassName: "ManageDropdown",
                options: pU.n.map((UU => ({
                  value: UU,
                  label: OU.g[UU]
                }))),
                value: nU.persistInventory,
                onChange: UU => FU("persistInventory", UU.value)
              })
            }), (0, JU.jsx)(zU, {
              label: aU("classic:persistWorld"),
              caption: aU("classic:persistWorldDescription"),
              disabled: fU,
              children: (0, JU.jsx)(TU.g, {
                checked: nU.persistWorld,
                setChecked: UU => FU("persistWorld", UU),
                disabled: fU
              })
            }), (0, JU.jsx)(zU, {
              label: aU("classic:disableLobbySpawn"),
              caption: aU("classic:disableLobbySpawnDescription"),
              disabled: fU,
              children: (0, JU.jsx)(TU.g, {
                checked: nU.disableLobbySpawn,
                setChecked: UU => FU("disableLobbySpawn", UU),
                disabled: fU
              })
            }), (0, JU.jsx)(zU, {
              label: aU("classic:hideLobbyCode"),
              caption: aU("classic:hideLobbyCodeDescription"),
              disabled: fU,
              children: (0, JU.jsx)(TU.g, {
                checked: nU.hideLobbyCode,
                setChecked: UU => FU("hideLobbyCode", UU),
                disabled: fU
              })
            })]
          })]
        }), (0, JU.jsx)(WU, {
          icon: "layer-group",
          title: aU("worldBuilder:pluginsSection"),
          disabled: !lU,
          children: (0, JU.jsx)(AU.e, {
            callbacks: tU,
            disabled: fU,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8131: (UU, jU, eU) => {
    eU.d(jU, {
      j: () => aj,
      d: () => Wj,
      g: () => Jj,
      n: () => zj
    });
    var nU = eU(70),
      FU = eU(1853),
      OU = eU(1979),
      pU = eU(2351),
      KU = eU(1527),
      TU = eU(1985),
      wU = eU(1863),
      qU = eU(1899),
      uU = eU(448),
      AU = eU(8134),
      lU = eU(8148),
      JU = eU(1406),
      WU = eU.n(JU),
      aU = eU(2127),
      zU = eU(2020),
      fU = eU(3075),
      tU = eU(1468),
      HU = eU(8109),
      DU = eU(8174),
      RU = eU(6948),
      LU = eU(1982),
      SU = eU(8171),
      cU = eU(8165),
      NU = eU(1662),
      XU = eU(2471),
      oU = eU(769),
      EU = eU(2293);
    const BU = 2048,
      ZU = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      rU = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class YU extends Error {}
    class IU extends Error {}
    class GU extends Error {}
    var hU = eU(1435);
    const VU = 50,
      yU = .3;

    function iU(UU, jU) {
      const eU = document.createElement("canvas"),
        {
          width: nU,
          height: FU
        } = function(UU, jU) {
          const eU = Math.min(1, BU / Math.max(UU, jU));
          return {
            width: Math.max(1, Math.round(UU * eU)),
            height: Math.max(1, Math.round(jU * eU))
          }
        }(UU.naturalWidth, UU.naturalHeight);
      eU.width = nU, eU.height = FU;
      const OU = eU.getContext("2d");
      if (!OU) throw new Error(`No 2d context for a ${nU}x${FU} canvas`);
      OU.imageSmoothingQuality = "high", OU.drawImage(UU, 0, 0, nU, FU);
      let pU = .92,
        KU = eU.toDataURL("image/jpeg", pU);
      for (; .75 * KU.length > jU && pU > .05;) pU -= .05, KU = eU.toDataURL("image/jpeg", pU);
      if (!KU.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${nU}x${FU} canvas`);
      return {
        dataUrl: KU,
        finalQuality: pU
      }
    }
    async function gU(UU) {
      const jU = await
      function(UU) {
        return new Promise(((jU, eU) => {
          const nU = new FileReader;
          nU.onload = () => jU(nU.result), nU.onerror = () => {
            var UU;
            return eU(null !== (UU = nU.error) && void 0 !== UU ? UU : new Error("Couldn't read the file"))
          }, nU.readAsDataURL(UU)
        }))
      }(UU), eU = await
      function(UU) {
        return new Promise(((jU, eU) => {
          const nU = new Image;
          nU.onload = () => jU(nU), nU.onerror = () => eU(new GU("Failed to load image")), nU.src = UU
        }))
      }(jU);
      if (0 === eU.naturalWidth || 0 === eU.naturalHeight) throw new GU(`Image has no size (${eU.naturalWidth}x${eU.naturalHeight})`);
      if (eU.naturalHeight > eU.naturalWidth) throw new YU;
      const nU = 1024 * VU,
        {
          dataUrl: FU,
          finalQuality: OU
        } = iU(eU, nU);
      if (Math.ceil(.75 * FU.length) > nU) throw new IU;
      return {
        base64Jpg: FU,
        heavilyCompressed: OU < yU
      }
    }

    function QU(UU) {
      var jU;
      let {
        schematicId: eU,
        hasReadUploadPolicy: FU,
        onPolicyValidationError: TU,
        onThumbnailReady: wU
      } = UU;
      const {
        t: AU
      } = (0, KU.P)(), [lU, JU] = (0, nU.useState)(null), [aU, zU] = (0, nU.useState)(""), [fU, tU] = (0, nU.useState)(""), [HU, LU] = (0, nU.useState)(!0), [SU, cU] = (0, nU.useState)(!1), NU = (0, nU.useRef)(!1), [BU, VU] = (0, nU.useState)(null), [yU, iU] = (0, nU.useState)(!1), [QU, CU] = (0, nU.useState)(!1), mU = (0, nU.useRef)(0), kU = UU => (VU(null), iU(!1), JU(null), zU(UU), ++mU.current), {
        getRootProps: sU,
        getInputProps: bU,
        isDragActive: MU
      } = (0, DU.d)({
        accept: {
          "image/*": ZU
        },
        multiple: !1,
        onDropRejected: UU => {
          UU.some((UU => UU.errors.some((UU => "file-invalid-type" === UU.code)))) && (kU(""), VU(AU("feedback:fileTypeImages")))
        },
        onDrop: async UU => {
          if (0 === UU.length) return;
          const jU = UU[0],
            eU = kU(jU.name);
          try {
            const UU = await gU(jU);
            if (eU !== mU.current) return;
            JU(UU), iU(UU.heavilyCompressed)
          } catch (nU) {
            if (eU !== mU.current) return;
            const UU = function(UU, jU) {
              if (UU instanceof YU) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (UU instanceof IU) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (UU instanceof GU) {
                const UU = jU.name.toLowerCase();
                return rU.has(jU.type) || ZU.some((jU => UU.endsWith(jU))) ? {
                  key: "thumbnail:failedToUploadImage",
                  reportCode: "thumbnail_decode"
                } : {
                  key: "feedback:fileTypeImages",
                  reportCode: "thumbnail_decode_type"
                }
              }
              return {
                key: "thumbnail:failedToUploadImage",
                reportCode: "thumbnail_process"
              }
            }(nU, jU);
            null !== UU.reportCode && (0, XU.reportClientError)("uncaught", nU, UU.reportCode), VU(AU(UU.key, UU.params))
          }
        },
        useFsAccessApi: !1
      }), xU = aU.length <= 30 ? aU : `${aU.slice(0,27)}...`, vU = null !== (jU = null === lU || void 0 === lU ? void 0 : lU.base64Jpg) && void 0 !== jU ? jU : null, PU = fU.trim(), dU = PU.length >= uU.d && PU.length <= uU.c, Uj = QU && !lU && !BU, jj = QU && !dU;
      return (0, hU.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, hU.jsxs)("div", {
          ...sU({
            className: WU()("ThumbnailUploadDropzone", {
              ActiveDrag: MU,
              ValidationError: Uj
            })
          }),
          children: [(0, hU.jsx)("input", {
            ...bU()
          }), !MU && vU ? (0, hU.jsxs)(hU.Fragment, {
            children: [(0, hU.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, hU.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, hU.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, hU.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, hU.jsx)("img", {
                    src: vU,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, hU.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, hU.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, hU.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, hU.jsx)("img", {
                    src: vU,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, hU.jsxs)("div", {
              children: [(0, hU.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: xU
              }), (0, hU.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: AU("thumbnail:preview")
              })]
            })]
          }) : (0, hU.jsxs)(hU.Fragment, {
            children: [(0, hU.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, hU.jsx)(qU.c, {
                name: "image"
              })
            }), (0, hU.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: AU("thumbnail:dragImageHere")
            })]
          })]
        }), Uj && (0, hU.jsx)("div", {
          className: "ThumbnailUploadError",
          children: AU("thumbnail:imageRequired")
        }), (0, hU.jsx)(pU.c, {
          className: WU()("ThumbnailUploadNameInput", {
            ValidationError: jj
          }),
          placeholderText: AU("thumbnail:thumbnailName"),
          defaultValue: fU,
          onValueChange: UU => {
            tU(UU)
          },
          maxLength: uU.c
        }), jj && (0, hU.jsx)("div", {
          className: "ThumbnailUploadError",
          children: AU("thumbnail:nameRequired", {
            min: uU.d,
            max: uU.c
          })
        }), (0, hU.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, hU.jsx)(RU.d, {
            checked: HU,
            onChange: UU => {
              LU(UU.target.checked)
            }
          }), AU("thumbnail:setAsThumbnailOnceApproved")]
        }), yU && (0, hU.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: AU("thumbnail:heavyCompressionWarning")
        }), BU && (0, hU.jsx)("div", {
          className: "ThumbnailUploadError",
          children: BU
        }), (0, hU.jsx)(OU.o, {
          disabled: SU,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (CU(!0), !NU.current && lU && dU && FU) {
              NU.current = !0, cU(!0), VU(null);
              try {
                await wU(lU.base64Jpg, PU, HU ? eU : null)
              } catch (UU) {
                const jU = function(UU) {
                  var jU;
                  if (UU instanceof oU.e && UU.errorMessageForUser) return {
                    key: UU.errorMessageForUser,
                    params: null !== (jU = UU.errorMessageTranslationParams) && void 0 !== jU ? jU : void 0,
                    reportCode: null
                  };
                  const eU = `thumbnail_upload_${(0,EU.h)(UU)}`;
                  return UU instanceof oU.e && 429 === UU.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: eU
                  } : (0, EU.e)(UU) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: eU
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: eU
                  }
                }(UU);
                null !== jU.reportCode && (0, XU.reportClientError)("uncaught", UU, jU.reportCode), VU(AU(jU.key, jU.params))
              } finally {
                NU.current = !1, cU(!1)
              }
            } else FU || TU()
          },
          children: AU(SU ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const CU = 2e3;

    function mU(UU) {
      let {
        schematicId: jU,
        ownedThumbnailCount: eU,
        onClose: FU,
        onThumbnailReady: OU
      } = UU;
      const {
        t: pU
      } = (0, KU.P)(), {
        userContext: wU
      } = (0, tU.b)(), [AU, lU] = (0, nU.useState)(!1), [JU, aU] = (0, nU.useState)(!1), [zU, fU] = (0, nU.useState)(!1), HU = (0, nU.useRef)(), {
        loading: DU,
        eligibility: XU
      } = (0, SU.e)(), oU = (0, SU.f)();
      (0, nU.useEffect)((() => () => {
        clearTimeout(HU.current)
      }), []);
      const EU = [];
      wU.isLoggedIn() || EU.push(pU("thumbnail:mustBeLoggedInToUpload")), eU >= uU.Q && EU.push(pU("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: uU.Q
      }));
      const BU = null === XU || void 0 === XU ? void 0 : XU.thumbnailUploadWait;
      if (BU && EU.push(oU("accountAge" === BU.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", BU.until)), !AU && EU.length > 0) return (0, hU.jsxs)(hU.Fragment, {
        children: [(0, hU.jsx)(NU.c, {
          role: "heading",
          "aria-level": 1,
          children: pU("thumbnail:cannotUploadThumbnail")
        }), (0, hU.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: EU.map((UU => (0, hU.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, hU.jsx)(qU.c, {
              name: "triangle-exclamation"
            }), (0, hU.jsx)("span", {
              children: UU
            })]
          }, UU)))
        })]
      });
      if (DU) return (0, hU.jsxs)(hU.Fragment, {
        children: [(0, hU.jsx)(NU.c, {
          role: "heading",
          "aria-level": 1,
          children: pU("thumbnail:uploadThumbnail")
        }), (0, hU.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, hU.jsx)(TU.e, {})
        })]
      });
      return (0, hU.jsxs)(hU.Fragment, {
        children: [(0, hU.jsx)(NU.c, {
          role: "heading",
          "aria-level": 1,
          children: pU("thumbnail:uploadThumbnail")
        }), (0, hU.jsxs)("div", {
          className: WU()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: AU
          }),
          children: [AU && (0, hU.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, hU.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, hU.jsx)(qU.c, {
                name: "check"
              }), (0, hU.jsx)(LU.d, {})]
            }), (0, hU.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: pU("thumbnail:thumbnailUploaded")
            })]
          }), (0, hU.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, hU.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, hU.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: pU("thumbnail:chooseImage", {
                  maxSizeKb: VU
                })
              }), (0, hU.jsx)(QU, {
                schematicId: jU,
                hasReadUploadPolicy: JU,
                onPolicyValidationError: () => {
                  fU(!0)
                },
                onThumbnailReady: async (UU, jU, eU) => {
                  await OU(UU, jU, eU), lU(!0), HU.current = setTimeout(FU, CU)
                }
              })]
            }), (0, hU.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, hU.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: pU("thumbnail:uploadPolicy")
              }), (0, hU.jsx)(cU.e, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, hU.jsxs)("label", {
                className: WU()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: zU && !JU
                }),
                children: [(0, hU.jsx)(RU.d, {
                  checked: JU,
                  onChange: UU => {
                    aU(UU.target.checked)
                  }
                }), pU("thumbnail:agreeToUploadPolicy")]
              }), zU && !JU && (0, hU.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: pU("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var kU = eU(1621);

    function sU(UU) {
      let {
        imageUrl: jU,
        thumbnailName: eU,
        onClose: nU
      } = UU;
      const {
        t: FU
      } = (0, KU.P)();
      return (0, hU.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, hU.jsx)(NU.c, {
          children: FU("thumbnail:deleteThumbnail")
        }), (0, hU.jsxs)(kU.c, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== jU && (0, hU.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: jU,
            alt: eU
          }), (0, hU.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: eU
          })]
        }), (0, hU.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: FU("thumbnail:deleteThumbnailConfirmation")
        }), (0, hU.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, hU.jsxs)(OU.T, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => nU(!0),
            children: [(0, hU.jsx)(qU.c, {
              name: "trash-can"
            }), " ", FU("general:delete")]
          }), (0, hU.jsx)(OU.i, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => nU(!1),
            children: FU("general:cancel")
          })]
        })]
      })
    }
    var bU = eU(144);
    const MU = ["thumbnail:policyFollowGuidelines"],
      xU = {
        "custom-game-bad-thumbnail": {
          policyRows: ["thumbnail:rejectionBreaksUploadPolicy"],
          example: null,
          fix: "thumbnail:rejectionBadThumbnailFix"
        },
        "thumbnail-random-irrelevant-content": {
          policyRows: ["thumbnail:policyMustReflectGame"],
          example: "thumbnail:rejectionIrrelevantExample",
          fix: "thumbnail:rejectionIrrelevantFix"
        },
        "thumbnail-copyright-content": {
          policyRows: ["thumbnail:policyCopyrightContent"],
          example: "thumbnail:rejectionCopyrightExample",
          fix: "thumbnail:rejectionCopyrightFix"
        },
        "thumbnail-unauthorized-bloxd-branding": {
          policyRows: ["thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags"],
          example: "thumbnail:rejectionUnauthorisedBrandingExample",
          fix: "thumbnail:rejectionUnauthorisedBrandingFix"
        },
        "thumbnail-sexual-content": {
          policyRows: MU,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: MU,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: MU,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function vU(UU) {
      let {
        rejectedThumbnails: jU,
        isAcknowledging: eU,
        onAcknowledge: nU
      } = UU;
      const {
        t: FU
      } = (0, KU.P)();
      return (0, hU.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, hU.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: FU("thumbnail:rejectedByModerators")
        }), jU.map((UU => (0, hU.jsx)(PU, {
          rejected: UU
        }, UU.thumbnail.id))), (0, hU.jsx)(OU.o, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: nU,
          disabled: eU,
          children: eU ? (0, hU.jsx)(TU.e, {}) : FU("thumbnail:gotIt")
        })]
      })
    }

    function PU(UU) {
      var jU;
      let {
        rejected: {
          thumbnail: eU,
          rejection: nU
        }
      } = UU;
      const {
        t: FU
      } = (0, KU.P)(), OU = null !== (jU = (0, bU.c)(xU, nU.policyId)) && void 0 !== jU ? jU : xU["custom-game-bad-thumbnail"], pU = new Date(nU.at).toLocaleDateString();
      return (0, hU.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, hU.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== eU.preview && (0, hU.jsx)("img", {
            src: eU.preview,
            alt: eU.name
          }), null === eU.preview && (0, hU.jsx)(qU.c, {
            name: "image-slash"
          })]
        }), (0, hU.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, hU.jsx)("div", {
            className: "RejectedThumbnailName",
            children: eU.name
          }), (0, hU.jsx)("div", {
            children: null !== nU.gameName ? FU("thumbnail:rejectedGameAndDate", {
              game: nU.gameName,
              date: pU
            }) : pU
          }), null !== nU.reason && (0, hU.jsx)("div", {
            children: FU("creatorModeration:moderatorNote", {
              reason: nU.reason
            })
          }), OU.policyRows.length > 0 && (0, hU.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: OU.policyRows.map((UU => (0, hU.jsxs)("li", {
              children: [(0, hU.jsx)(qU.c, {
                name: "x"
              }), (0, hU.jsx)("span", {
                children: FU(UU)
              })]
            }, UU)))
          }), (0, hU.jsxs)("div", {
            children: [null !== OU.example && null === nU.reason && `${FU(OU.example)} `, FU(OU.fix)]
          })]
        })]
      })
    }
    var dU = eU(1538);

    function Uj(UU) {
      return null !== UU.preview ? UU.preview : UU.approved ? `${dU.clientSideServerUrls.s3Url}/${(0,aU.f)(UU.id)}` : null
    }

    function jj(UU) {
      return null !== UU.pendingKey ? {
        pendingKey: UU.pendingKey
      } : {
        thumbnailId: UU.id
      }
    }

    function ej(UU) {
      var jU, eU;
      let {
        schematicData: pU,
        updateSchematicData: wU,
        publishFormEnabled: uU,
        onClose: AU
      } = UU;
      const {
        t: lU
      } = (0, KU.P)(), {
        userContext: JU,
        isUserContextUpdating: aU
      } = (0, tU.b)(), DU = (0, fU.d)(), [RU, LU] = (0, nU.useState)([]), [SU, cU] = (0, nU.useState)([]), [NU, XU] = (0, nU.useState)(!0), [oU, EU] = (0, nU.useState)(!1), [BU, ZU] = (0, nU.useState)(null !== (jU = pU.customThumbnailId) && void 0 !== jU ? jU : null), [rU, YU] = (0, nU.useState)(null), IU = (0, nU.useRef)(null !== (eU = pU.customThumbnailId) && void 0 !== eU ? eU : null), GU = (0, nU.useRef)(0), VU = (0, nU.useRef)(null), yU = (0, nU.useRef)(null), iU = (0, nU.useRef)(null), gU = (0, nU.useRef)(!1);

      function QU(UU, jU) {
        iU.current && (clearTimeout(iU.current), iU.current = null), YU(UU), null !== UU && jU && (iU.current = setTimeout((() => {
          YU(null), iU.current = null
        }), 5e3))
      }(0, nU.useEffect)((() => () => {
        clearTimeout(yU.current), clearTimeout(iU.current)
      }), []);
      const CU = (0, nU.useCallback)((() => {
        XU(!0), zU.e.getOwnedThumbnails(JU).then((UU => {
          const jU = [],
            eU = [];
          for (const nU of UU.thumbnails) nU.rejection ? jU.push({
            thumbnail: nU,
            rejection: nU.rejection
          }) : eU.push(nU);
          jU.sort(((UU, jU) => jU.rejection.at - UU.rejection.at)), eU.sort(((UU, jU) => {
            const eU = UU.approved ? 1 : 0,
              nU = (jU.approved ? 1 : 0) - eU;
            return 0 !== nU ? nU : jU.lastUpdatedAt - UU.lastUpdatedAt
          })), cU(jU), LU(eU)
        })).catch((UU => {
          console.error("Failed to fetch thumbnails:", UU)
        })).finally((() => {
          XU(!1)
        }))
      }), [JU]);
      async function bU(UU, jU, eU) {
        return zU.e.uploadSchematicThumbnail(JU, UU, jU, eU).then((() => {
          QU({
            text: lU("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), CU()
        }))
      }

      function MU() {
        GU.current = Date.now(), yU.current = null;
        const UU = VU.current;
        VU.current = null, QU({
          text: lU("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), zU.e.setSchematicThumbnail(JU, pU.schematicId, UU).then((() => {
          DU.current && (QU({
            text: lU("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), IU.current = UU, wU("customThumbnailId", UU), wU("customThumbnailBlurhash", void 0), wU("customThumbnailVariants", void 0))
        })).catch((UU => {
          DU.current && (QU({
            text: UU.errorMessageForUser ? lU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : lU("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), ZU(IU.current))
        }))
      }

      function xU(UU) {
        ZU(UU), VU.current = UU;
        const jU = Date.now() - GU.current;
        jU >= 1e3 ? MU() : (QU({
          text: lU("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), yU.current || (yU.current = setTimeout((() => {
          MU()
        }), 1e3 - jU)))
      }
      return (0, nU.useEffect)((() => {
        !1 === aU && CU()
      }), [aU, CU]), (0, hU.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, hU.jsxs)("div", {
          className: "SectionTitle",
          children: [lU("thumbnail:gameThumbnail"), rU && (0, hU.jsx)("span", {
            className: WU()("ThumbnailActionMsg", `ThumbnailActionMsg--${rU.type}`),
            children: rU.text
          })]
        }), (0, hU.jsxs)(kU.c, {
          level: 2,
          className: "SectionBody",
          children: [SU.length > 0 && (0, hU.jsx)(vU, {
            rejectedThumbnails: SU,
            isAcknowledging: oU,
            onAcknowledge: async function() {
              EU(!0);
              const UU = await Promise.allSettled(SU.map((UU => {
                let {
                  thumbnail: jU
                } = UU;
                return zU.e.deleteSchematicThumbnail(JU, jj(jU))
              })));
              if (!DU.current) return;
              EU(!1);
              const jU = UU.filter((UU => "rejected" === UU.status));
              jU.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", jU), QU({
                text: lU("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), CU()
            }
          }), (0, hU.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, hU.jsxs)(kU.c, {
              level: 3,
              surface: "raised",
              className: WU()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === BU
              }),
              onClick: () => xU(null),
              children: [(0, hU.jsx)(HU.d, {
                game: {
                  schematicId: pU.schematicId,
                  imageBlurhash: pU.imageBlurhash
                }
              }), (0, hU.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: lU("general:default")
              })]
            }), NU && (0, hU.jsx)(TU.e, {}), RU.map((UU => {
              var jU;
              const eU = Uj(UU);
              return (0, hU.jsxs)(kU.c, {
                level: 3,
                surface: "raised",
                className: WU()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: UU.approved && BU === UU.id,
                  ThumbnailGridItemPending: !UU.approved
                }),
                onClick: () => {
                  UU.approved && xU(UU.id)
                },
                children: [null !== eU && (0, hU.jsx)("img", {
                  src: eU,
                  alt: UU.name
                }), (0, hU.jsx)(OU.T, {
                  className: "ThumbnailDeleteButton",
                  onClick: jU => async function(UU, jU) {
                    UU.stopPropagation();
                    const eU = await FU.NotificationProvider.showCustomPopup({
                        body: UU => (0, hU.jsx)(sU, {
                          imageUrl: Uj(jU),
                          thumbnailName: jU.name,
                          onClose: jU => {
                            jU && (gU.current = !0), UU()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: AU
                      }).getResult(),
                      nU = gU.current;
                    gU.current = !1, nU && !0 === eU && (DU.current && QU({
                      text: lU("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), zU.e.deleteSchematicThumbnail(JU, jj(jU)).then((() => {
                      DU.current && (QU({
                        text: lU("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== jU.id && IU.current === jU.id && xU(null), CU())
                    })).catch((UU => {
                      DU.current && QU({
                        text: UU.errorMessageForUser ? lU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : lU("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(jU, UU),
                  children: (0, hU.jsx)(qU.c, {
                    name: "trash-can"
                  })
                }), UU.approved && (0, hU.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: UU.name
                }), !UU.approved && (0, hU.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, hU.jsx)(qU.c, {
                    name: "hourglass-clock"
                  })
                }), !UU.approved && (0, hU.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [UU.name, (0, hU.jsx)("br", {}), lU("thumbnail:pendingApproval")]
                })]
              }, null !== (jU = UU.id) && void 0 !== jU ? jU : UU.pendingKey)
            })), (0, hU.jsxs)("div", {
              className: WU()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !uU
              }),
              onClick: () => {
                uU && function(UU) {
                  let {
                    schematicId: jU,
                    ownedThumbnailCount: eU,
                    onThumbnailReady: nU,
                    onClose: OU
                  } = UU;
                  FU.NotificationProvider.showCustomPopup({
                    body: UU => (0, hU.jsx)(mU, {
                      schematicId: jU,
                      ownedThumbnailCount: eU,
                      onClose: UU,
                      onThumbnailReady: nU
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: OU,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: pU.schematicId,
                  ownedThumbnailCount: RU.length,
                  onThumbnailReady: bU,
                  onClose: AU
                })
              },
              children: [(0, hU.jsx)(qU.c, {
                name: "plus"
              }), (0, hU.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: lU("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var nj = eU(3115),
      Fj = eU(8198),
      Oj = eU(8207),
      pj = eU(8211);

    function Kj(UU) {
      let {
        schematicData: jU,
        setTexturePack: eU,
        initializeTexturePack: FU,
        publishFormEnabled: OU
      } = UU;
      const {
        t: pU
      } = (0, KU.P)(), [TU, wU] = (0, nU.useState)(null), [qU, uU] = (0, nU.useState)(null), [AU, lU] = (0, nU.useState)(!1), JU = (0, fU.d)(), aU = OU && !AU, zU = jU.customTexturePackKey;

      function tU(UU) {
        var jU;
        wU(UU.metaData.id), uU(null !== (jU = UU.metaData.fromFolderName) && void 0 !== jU ? jU : null), (UU.metaData.id !== nj.r.CUSTOM || UU.metaData.fromFolderName) && eU(UU)
      }
      return (0, nU.useEffect)((() => {
        zU && (lU(!0), (0, Fj.b)(zU).then((UU => {
          var jU;
          JU.current && (UU ? (wU(UU.metaData.id), uU(null !== (jU = UU.metaData.fromFolderName) && void 0 !== jU ? jU : null), FU(UU)) : console.error(`No texture pack at ${zU}`))
        })).catch((UU => {
          console.error("Error fetching texture pack: ", UU)
        })).finally((() => {
          lU(!1)
        })))
      }), [zU, FU, JU]), (0, hU.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, hU.jsx)("div", {
          className: "SectionTitle",
          children: pU("customTexturePack:customTexturePack")
        }), (0, hU.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, hU.jsx)(kU.c, {
            level: 3,
            className: WU()("TexturePack", {
              Selected: null === TU && !AU,
              Disabled: !aU
            }),
            onClick: () => {
              aU && (wU(null), eU(null), uU(null))
            },
            children: (0, hU.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(nj.r).map((UU => (0, hU.jsx)(Oj.g, {
            id: UU,
            isSelected: UU === TU,
            setSelected: tU,
            disabled: !aU
          }, UU)))]
        }), TU === nj.r.CUSTOM && (0, hU.jsx)(pj.d, {
          folderName: qU,
          onTexturePackUpdated: tU,
          disabled: !aU,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Tj = eU(8249),
      wj = eU(460),
      qj = eU(8137),
      uj = eU(5339);

    function Aj(UU) {
      var jU;
      let {
        gameCategory: eU,
        setGameCategory: nU,
        disabled: FU
      } = UU;
      const pU = null !== (jU = (0, wj.ob)(eU)) && void 0 !== jU ? jU : "other";
      return (0, hU.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, hU.jsx)(qj.f, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: FU,
          children: (0, hU.jsx)(uj.e, {
            options: wj.fb.map((UU => ({
              value: UU,
              label: wj.eb[UU]
            }))),
            value: pU,
            onChange: UU => {
              UU.value !== pU && nU(wj.cb[UU.value][0])
            }
          })
        }), (0, hU.jsx)(qj.f, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: FU,
          children: (0, hU.jsx)(kU.c, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: wj.cb[pU].map((UU => (0, hU.jsx)(OU.Z, {
              active: UU === eU,
              onClick: () => {
                nU(UU)
              },
              children: (0, wj.nb)(UU)
            }, UU)))
          })
        })]
      })
    }
    var lj = eU(8154);

    function Jj(UU) {
      let {
        editor: jU,
        onClose: eU
      } = UU;
      const {
        t: nU
      } = (0, KU.P)(), {
        schematicData: FU,
        updateSchematicData: OU,
        publishFormEnabled: TU,
        formEnabled: wU
      } = jU;
      return (0, hU.jsxs)(hU.Fragment, {
        children: [(0, hU.jsxs)(AU.e, {
          icon: "pen-to-square",
          title: nU("worldBuilder:basicsSection"),
          disabled: !wU,
          children: [(0, hU.jsx)(AU.g, {
            label: nU("general:name"),
            caption: nU("worldBuilder:schematicNameTagsHint"),
            children: (0, hU.jsx)(pU.c, {
              className: "SchematicPageName",
              defaultValue: FU.name,
              onValueChange: UU => OU("name", UU),
              placeholderText: nU("worldBuilder:schematicNamePlaceholder"),
              maxLength: uU.hb
            })
          }), (0, hU.jsx)(AU.g, {
            label: nU("general:description"),
            children: (0, hU.jsx)(pU.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: FU.description,
              onValueChange: UU => OU("description", UU),
              placeholderText: nU("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: uU.fb
            })
          }), (0, hU.jsx)(Aj, {
            gameCategory: FU.gameCategory,
            setGameCategory: UU => OU("gameCategory", UU),
            disabled: !TU
          }), !0 === FU.gamePublished && (0, hU.jsx)(ej, {
            schematicData: FU,
            updateSchematicData: OU,
            publishFormEnabled: TU,
            onClose: function() {
              null === eU || void 0 === eU || eU()
            }
          }), (0, hU.jsx)(lj.f, {})]
        }), (0, hU.jsx)(AU.i, {
          schematicData: FU,
          updateSchematicData: OU,
          publishFormEnabled: TU,
          formEnabled: wU
        }), !0 === FU.gamePublished && (0, hU.jsx)(AU.e, {
          icon: "palette",
          title: nU("worldBuilder:texturePackSection"),
          disabled: !wU,
          children: (0, hU.jsx)(Kj, {
            schematicData: FU,
            setTexturePack: jU.setTexturePack,
            initializeTexturePack: jU.initializeTexturePack,
            publishFormEnabled: TU
          })
        })]
      })
    }

    function Wj(UU) {
      let {
        editor: jU
      } = UU;
      const {
        t: eU
      } = (0, KU.P)(), {
        schematicData: nU,
        formEnabled: FU,
        hasUnsavedChanges: pU,
        publishSuspendedUntil: uU
      } = jU, AU = (0, SU.i)(), lU = !0 === nU.gamePublished ? uU : null, JU = FU && pU && null === lU;
      return (0, hU.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== lU && (0, hU.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: AU(lU)
        }), FU && pU && null === lU && (0, hU.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, hU.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), eU("worldBuilder:unsavedChanges")]
        }), (0, hU.jsx)(wU.f, {
          tooltipInner: (0, hU.jsx)("div", {
            className: "SaveButtonTooltip",
            children: eU(FU && !pU ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, hU.jsxs)(OU.f, {
            className: "SaveChangesButton",
            onClick: () => jU.saveSchematic(nU.gamePublished),
            disabled: !JU,
            children: [(0, hU.jsxs)("span", {
              className: FU ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, hU.jsx)(qU.c, {
                name: "wrench"
              }), " ", eU("worldBuilder:saveChanges")]
            }), !FU && (0, hU.jsx)(TU.e, {})]
          })
        })]
      })
    }

    function aj(UU) {
      let {
        schematic: jU,
        onSchematicUpdate: eU,
        onClose: FU,
        inSourceWorld: pU,
        presetGameCategory: TU
      } = UU;
      const {
        t: wU
      } = (0, KU.P)();

      function qU() {
        null === FU || void 0 === FU || FU()
      }
      const uU = (0, Tj.e)(jU, {
        onNavigateAway: qU,
        inSourceWorld: pU,
        presetGameCategory: TU
      });
      return (0, nU.useEffect)((() => {
        null === eU || void 0 === eU || eU(uU.schematicData)
      }), [uU.schematicData, eU]), (0, hU.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, hU.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, hU.jsx)(OU.c, {
            onClick: qU,
            children: wU("worldBuilder:back")
          }), (0, hU.jsx)(AU.e, {
            icon: "rocket-launch",
            title: wU("worldBuilder:actionsSection"),
            disabled: !uU.formEnabled,
            children: (0, hU.jsx)(lU.d, {
              editor: uU
            })
          }), (0, hU.jsx)(Jj, {
            editor: uU,
            onClose: qU
          })]
        }), (0, hU.jsx)(Wj, {
          editor: uU
        })]
      })
    }

    function zj(UU) {
      let {
        schematic: jU,
        onSchematicUpdate: eU,
        onClose: nU,
        inSourceWorld: OU,
        presetGameCategory: pU
      } = UU;
      FU.NotificationProvider.showCustomPopup({
        body: UU => (0, hU.jsx)(aj, {
          schematic: jU,
          onSchematicUpdate: eU,
          onClose: UU,
          inSourceWorld: OU,
          presetGameCategory: pU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: nU,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8148: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => WU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1527),
      KU = eU(1899),
      TU = eU(1979),
      wU = eU(1863),
      qU = eU(1985),
      uU = eU(8154),
      AU = eU(1858),
      lU = eU(8171),
      JU = eU(1435);

    function WU(UU) {
      let {
        editor: jU,
        className: eU,
        publishRefusal: FU = null
      } = UU;
      const {
        t: WU
      } = (0, pU.P)(), {
        schematicData: aU,
        formEnabled: zU,
        publishFormEnabled: fU,
        publishSuspendedUntil: tU
      } = jU, HU = !zU || !fU, DU = (0, lU.i)(), [RU, LU] = (0, nU.useState)(!1), SU = () => {
        LU(!1)
      };
      return (0, JU.jsxs)("div", {
        className: OU()("PublishButtonContainer", eU),
        children: [jU.canEditSourceWorld && (0, JU.jsxs)(TU.f, {
          onClick: jU.editSourceWorld,
          disabled: !zU,
          children: [(0, JU.jsx)(KU.c, {
            name: "edit"
          }), " ", WU("worldBuilder:editSourceWorld")]
        }), !aU.gamePublished && (0, JU.jsx)(wU.f, {
          tooltipInner: (0, JU.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== FU && void 0 !== FU ? FU : WU("worldBuilder:publishAsGameDescription")
          }),
          children: (0, JU.jsxs)(TU.o, {
            onClick: () => {
              if (!0 !== aU.isStarterAutoExport) return jU.saveSchematic(!0);
              LU(!0)
            },
            disabled: HU || null !== FU || null !== tU,
            children: [(0, JU.jsx)(KU.c, {
              name: "rocket-launch"
            }), " ", WU("worldBuilder:publishAsGame"), " ", (0, JU.jsx)(KU.c, {
              name: "info-circle"
            })]
          })
        }), !0 === aU.gamePublished && (0, JU.jsxs)(JU.Fragment, {
          children: [(0, JU.jsx)(wU.f, {
            tooltipInner: (0, JU.jsx)("div", {
              className: "PublishButtonTooltip",
              children: WU("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, JU.jsxs)(TU.T, {
              onClick: jU.unpublishSchematic,
              disabled: HU,
              children: [(0, JU.jsx)(KU.c, {
                name: "rocket-launch"
              }), " ", WU("worldBuilder:unpublishAsGame"), " ", (0, JU.jsx)(KU.c, {
                name: "info-circle"
              })]
            })
          }), (0, JU.jsxs)(TU.f, {
            onClick: jU.playGame,
            disabled: HU,
            children: [(0, JU.jsx)(KU.c, {
              name: "joystick"
            }), " ", WU("general:playGame")]
          })]
        }), !zU && (0, JU.jsx)(qU.e, {
          loaderType: "Secondary"
        }), !aU.gamePublished && null !== tU && (0, JU.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: DU(tU)
        }), jU.askingPublishingPolicy && (0, JU.jsx)(uU.e, {
          onAnswer: jU.answerPublishingPolicy
        }), RU && (0, JU.jsx)(AU.j, {
          close: SU,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: SU
          }
        })]
      })
    }
  },
  8198: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      d: () => OU
    });
    var nU = eU(1538),
      FU = eU(2020);
    async function OU(UU, jU) {
      try {
        return await FU.e.getGame(UU, jU, !0)
      } catch (eU) {
        if ((0, FU.f)(eU)) throw eU;
        return console.error("Failed to get game, asking again", eU), await FU.e.getGame(UU, jU, !0)
      }
    }
    async function pU(UU) {
      const jU = await fetch(`${nU.clientSideServerUrls.s3Url}/${UU}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === jU.status || 403 === jU.status) return null;
      if (!jU.ok) throw new Error(`Failed to download the texture pack (${jU.status})`);
      return await jU.json()
    }
  },
  8171: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      f: () => TU,
      i: () => wU
    });
    var nU = eU(70),
      FU = eU(2020),
      OU = eU(1527),
      pU = eU(1468);

    function KU() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: jU
      } = (0, pU.b)(), [eU, OU] = (0, nU.useState)((() => ({
        loading: UU && jU.isLoggedIn(),
        eligibility: null
      })));
      if ((0, nU.useEffect)((() => {
          if (!UU || !jU.isLoggedIn()) return void OU({
            loading: !1,
            eligibility: null
          });
          let eU = !1;
          return FU.e.getCreatorEligibility(jU).then((UU => {
            eU || OU({
              loading: !1,
              eligibility: UU
            })
          })).catch((UU => {
            console.warn("Failed to load creator eligibility", UU), eU || OU({
              loading: !1,
              eligibility: null
            })
          })), () => {
            eU = !0
          }
        }), [jU, UU]), null === eU.eligibility) return eU;
      const KU = Date.now(),
        {
          thumbnailUploadWait: TU,
          publishSuspendedUntil: wU
        } = eU.eligibility;
      return {
        loading: eU.loading,
        eligibility: {
          thumbnailUploadWait: null !== TU && TU.until > KU ? TU : null,
          publishSuspendedUntil: null !== wU && wU > KU ? wU : null
        }
      }
    }

    function TU() {
      const {
        t: UU,
        selectedLanguage: jU
      } = (0, OU.P)();
      return (eU, nU) => UU(eU, {
        date: (0, OU.h)(jU.code, eU, nU, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function wU() {
      const {
        t: UU,
        selectedLanguage: jU
      } = (0, OU.P)();
      return eU => {
        const nU = "worldBuilder:publishSuspended";
        return UU(nU, {
          date: (0, OU.h)(jU.code, nU, eU, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8249: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => tU
    });
    var nU = eU(70),
      FU = eU(127),
      OU = eU(789),
      pU = eU(769),
      KU = eU(4019),
      TU = eU(2076),
      wU = eU(15),
      qU = eU(2690),
      uU = eU(2020),
      AU = eU(3172),
      lU = eU(1853),
      JU = eU(2246),
      WU = eU(1468),
      aU = eU(2037),
      zU = eU(8171);

    function fU(UU, jU) {
      return {
        schematicId: UU.schematicId,
        name: UU.name,
        description: UU.description,
        gamePublished: jU,
        gameCategory: UU.gameCategory,
        defaultGamemode: UU.defaultGamemode,
        voidDeathHeight: UU.voidDeathHeight,
        disableKeepInventory: UU.disableKeepInventory,
        disableTpRequests: UU.disableTpRequests,
        disableLobbySpawn: UU.disableLobbySpawn,
        disableMobs: UU.disableMobs,
        disableSpawnProtection: UU.disableSpawnProtection,
        disableFallDamage: UU.disableFallDamage,
        worldBorder: UU.worldBorder,
        hideLobbyCode: UU.hideLobbyCode,
        enableSmpMarketplace: UU.enableSmpMarketplace,
        enableSurvivalGuns: UU.enableSurvivalGuns,
        enableSpawnReset: UU.enableSpawnReset,
        enableDayNight: UU.enableDayNight,
        persistWorld: UU.persistWorld,
        persistInventory: UU.persistInventory
      }
    }

    function tU(UU) {
      var jU, eU;
      let {
        onNavigateAway: tU,
        inSourceWorld: HU = !1,
        canManage: DU = !0,
        presetGameCategory: RU = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: LU
      } = (0, WU.b)(), SU = (0, aU.useNavigatePreserveSearch)(), [cU, NU] = (0, nU.useState)({
        ...UU,
        gameCategory: null !== RU && void 0 !== RU ? RU : UU.gameCategory
      }), [XU, oU] = (0, nU.useState)("Enter"), [EU, BU] = (0, nU.useState)(void 0), [ZU, rU] = (0, nU.useState)(!1), YU = (0, nU.useRef)(fU(UU, UU.gamePublished)), IU = (0, nU.useRef)(void 0), GU = "Enter" === XU, hU = null !== (jU = null === (eU = (0, zU.e)(DU).eligibility) || void 0 === eU ? void 0 : eU.publishSuspendedUntil) && void 0 !== jU ? jU : null, VU = LU.playerHasRank("developer") || LU.playerHasRank("admin") || "Enter" === XU && !1 !== cU.schematicContainsSpawnBlock, yU = void 0 !== EU && EU !== IU.current || JSON.stringify(fU(cU, cU.gamePublished)) !== JSON.stringify(YU.current);

      function iU(UU, jU) {
        NU((eU => ({
          ...eU,
          [UU]: jU
        })))
      }
      const gU = (0, nU.useCallback)((UU => {
        IU.current = UU, BU(UU)
      }), []);

      function QU() {
        return (0, TU.y)((0, OU.B)(cU.schematicId), cU)
      }

      function CU(UU, jU) {
        oU("Loading");
        const eU = fU(cU, UU),
          nU = EU !== IU.current ? EU : void 0;
        uU.e.updateSchematic(LU, eU, nU, jU).then((jU => {
          let {
            customTexturePackKey: nU
          } = jU;
          oU("Success"), iU("customTexturePackKey", nU), YU.current = eU, IU.current = void 0, BU(void 0), !UU || cU.gamePublished || tU || JU.h.showGamePublished(cU.name, QU()), setTimeout((() => {
            iU("gamePublished", UU), oU("Enter")
          }), 1e3)
        })).catch((UU => {
          if (UU instanceof pU.e && UU.errorMessageForUser === KU.Q && void 0 === jU) return oU("Enter"), void rU(!0);
          var eU;
          (console.error("Failed to save schematic:", UU), oU("Error"), UU instanceof pU.e && UU.errorMessageForUser) && lU.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: UU.errorMessageForUser,
            textOpts: {
              subtitle: null !== (eU = UU.errorMessageTranslationParams) && void 0 !== eU ? eU : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            oU("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: cU,
        updateSchematicData: iU,
        setTexturePack: BU,
        initializeTexturePack: gU,
        updateState: XU,
        formEnabled: GU,
        publishFormEnabled: VU,
        hasUnsavedChanges: yU,
        publishSuspendedUntil: hU,
        canEditSourceWorld: !HU,
        saveSchematic: CU,
        unpublishSchematic: function() {
          lU.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((UU => {
            !0 === UU && CU(!1)
          }))
        },
        askingPublishingPolicy: ZU,
        answerPublishingPolicy: function(UU) {
          rU(!1), UU && CU(!0, KU.T)
        },
        editSourceWorld: function() {
          oU("Loading"), AU.c.getSourceWorld(cU.schematicId).then((UU => {
            qU.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, wU.m)("other"), SU((0, FU.e)("classic", UU)), null === tU || void 0 === tU || tU()
          })).catch((UU => {
            console.error("Failed to get source world:", UU), oU("Error"), setTimeout((() => {
              oU("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          qU.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), SU(QU()), null === tU || void 0 === tU || tU()
        }
      }
    }
  },
  8157: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(7195),
      KU = eU(1435);

    function TU(UU) {
      let {
        children: jU,
        className: eU,
        padDefaultFocus: FU = !1,
        onScrolledToEnd: TU
      } = UU;
      const wU = (0, nU.useRef)(null),
        {
          after: qU
        } = (0, pU.f)(wU, "y");
      return (0, nU.useEffect)((() => {
        qU || null === TU || void 0 === TU || TU()
      }), [qU, TU]), (0, KU.jsx)("div", {
        ref: wU,
        className: OU()("ScrollToEndText", eU, {
          ScrollToEndTextMoreBelow: qU
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": FU || void 0,
        children: jU
      })
    }
  },
  8139: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);