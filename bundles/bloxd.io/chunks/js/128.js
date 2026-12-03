export const id = 128;
export const ids = [128];
export const modules = {
  6548: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => oU,
      f: () => AU,
      j: () => WU
    });
    FU(6551);
    var tU = FU(1424),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1679),
      nU = (FU(55), FU(5834)),
      NU = FU(1712),
      dU = FU(1548);

    function AU(UU) {
      let {
        children: uU,
        label: FU,
        className: aU,
        circleInfoText: nU,
        disabled: AU,
        onLabelClick: oU
      } = UU;
      const {
        t: WU
      } = (0, tU.C)(), KU = (0, dU.jsxs)("div", {
        className: gU()("Label", {
          ClickableLabel: void 0 !== oU
        }),
        onClick: oU,
        children: [WU(FU), nU && (0, dU.jsx)(NU.c, {
          name: "circle-info"
        })]
      });
      return (0, dU.jsxs)("div", {
        className: gU()("LabeledInput", {
          [aU]: aU,
          DisabledLabelInput: AU
        }),
        children: [nU && (0, dU.jsx)(pU.e, {
          tooltipInner: (0, dU.jsx)("div", {
            className: "LabeledInputTooltip",
            children: WU(nU)
          }),
          children: KU
        }), !nU && KU, uU]
      })
    }

    function oU(UU) {
      let {
        checked: uU,
        setChecked: FU,
        disabled: tU = !1
      } = UU;
      return (0, dU.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": tU || void 0,
        onClick: UU => {
          tU || FU(!uU)
        },
        children: (0, dU.jsx)(nU.d, {
          checked: uU,
          onChange: UU => {
            FU(UU.target.checked)
          },
          disabled: tU
        })
      })
    }

    function WU(UU) {
      let {
        checked: uU,
        setChecked: FU,
        disabled: tU
      } = UU;
      return (0, dU.jsx)("div", {
        className: gU()("SwitchContainer", {
          SwitchContainerDisabled: tU
        }),
        onClick: () => {
          tU || FU(!uU)
        },
        children: (0, dU.jsx)(nU.d, {
          className: "SwitchCheckbox",
          checked: uU,
          onChange: UU => {
            FU(UU.target.checked)
          },
          disabled: !!tU
        })
      })
    }
  },
  6553: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(6136),
      pU = FU(1424),
      nU = FU(1548);
    const NU = [...gU.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function dU(UU) {
      const {
        disabled: uU,
        hideWrapper: FU
      } = UU, {
        t: tU
      } = (0, pU.C)(), dU = UU.advancedMode ? NU.map((uU => [uU, UU.callbacks[uU]])) : gU.j.map((uU => [uU, UU.callbacks[uU]])), oU = (0, nU.jsx)("div", {
        className: aU()("PluginsGrid", {
          SectionBody: !FU
        }),
        children: dU.map((UU => {
          let [FU, tU] = UU;
          return (0, nU.jsx)(AU, {
            plugin: FU,
            callbacks: tU,
            disabled: uU
          }, FU)
        }))
      });
      return FU ? oU : (0, nU.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, nU.jsx)("div", {
          className: "SectionTitle",
          children: tU("worldBuilder:pluginsSection")
        }), oU]
      })
    }

    function AU(UU) {
      let {
        plugin: uU,
        callbacks: {
          isEnabled: FU,
          QG: tU
        },
        disabled: gU
      } = UU;
      const {
        t: NU
      } = (0, pU.C)(), dU = FU();
      return (0, nU.jsxs)("div", {
        className: aU()("PluginCard", {
          PluginCardEnabled: dU,
          PluginCardDisabledForm: gU
        }),
        "data-pad-focusable": !0,
        "aria-disabled": gU || void 0,
        onClick: () => {
          gU || tU(!dU)
        },
        children: [(0, nU.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, nU.jsx)("img", {
            src: `/textures/games/classic/customGames/${uU}.png`,
            alt: uU
          })
        }), (0, nU.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, nU.jsx)("div", {
            className: "PluginCardTitle",
            children: NU(oU[uU])
          }), (0, nU.jsx)("div", {
            className: "PluginCardDescription",
            children: NU(WU[uU])
          })]
        }), (0, nU.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: NU(dU ? "general:on" : "general:off")
        })]
      })
    }
    const oU = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      WU = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6572: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1424),
      pU = FU(1712),
      nU = FU(1548);

    function NU(UU) {
      let {
        textKey: uU,
        allowed: FU
      } = UU;
      const {
        t: tU
      } = (0, gU.C)();
      return (0, nU.jsxs)("li", {
        className: aU()("PolicyListItem", FU ? "Allowed" : "NotAllowed"),
        children: [(0, nU.jsx)(pU.c, {
          name: FU ? "check" : "x"
        }), (0, nU.jsx)("span", {
          children: tU(uU)
        })]
      })
    }

    function dU(UU) {
      let {
        allowed: uU,
        notAllowed: FU
      } = UU;
      return (0, nU.jsxs)("ul", {
        className: "PolicyList",
        children: [uU.map((UU => (0, nU.jsx)(NU, {
          textKey: UU,
          allowed: !0
        }, UU))), FU.map((UU => (0, nU.jsx)(NU, {
          textKey: UU,
          allowed: !1
        }, UU)))]
      })
    }
  },
  6569: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => vU,
      i: () => iU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(76),
      nU = FU(3440),
      NU = FU(1424),
      dU = FU(6548),
      AU = FU(1712),
      oU = FU(1670),
      WU = FU(1796),
      KU = FU(6094),
      xU = FU(6572),
      LU = FU(1548);

    function eU(UU) {
      return (0, pU.createPortal)((0, LU.jsx)(oU.d, {
        ...UU
      }), document.body)
    }
    const bU = nU.D.map((UU => `worldBuilder:publishingPolicy_${UU}`)),
      qU = Object.keys(nU.E).map((UU => `worldBuilder:publishingPolicy_${UU}`));

    function CU(UU) {
      let {
        onScrolledToEnd: uU
      } = UU;
      const FU = (0, tU.useRef)(null),
        {
          after: aU
        } = (0, KU.f)(FU, "y");
      return (0, tU.useEffect)((() => {
        aU || null === uU || void 0 === uU || uU()
      }), [aU, uU]), (0, LU.jsx)("div", {
        ref: FU,
        className: gU()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: aU
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, LU.jsx)(xU.d, {
          allowed: bU,
          notAllowed: qU
        })
      })
    }

    function vU(UU) {
      let {
        onAnswer: uU
      } = UU;
      const [FU, aU] = (0, tU.useState)(!1), [gU, pU] = (0, tU.useState)(!1), nU = (0, tU.useCallback)((() => {
        pU(!0)
      }), []);
      return (0, LU.jsx)(eU, {
        close: () => {
          uU(!1)
        },
        disableExitButton: !0,
        body: (0, LU.jsxs)(oU.j, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !FU,
            onClick: () => {
              uU(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              uU(!1)
            }
          },
          children: [(0, LU.jsx)(CU, {
            onScrolledToEnd: nU
          }), (0, LU.jsx)(dU.f, {
            className: "PublishingPolicyAgree",
            label: gU ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !gU,
            onLabelClick: () => {
              aU(!FU)
            },
            children: (0, LU.jsx)(dU.c, {
              checked: FU,
              setChecked: aU,
              disabled: !gU
            })
          })]
        })
      })
    }

    function iU() {
      const {
        t: UU
      } = (0, NU.C)(), [uU, FU] = (0, tU.useState)(!1);
      return (0, LU.jsxs)(LU.Fragment, {
        children: [(0, LU.jsxs)(WU.bb, {
          className: "PublishingPolicyLink",
          onClick: () => {
            FU(!0)
          },
          children: [(0, LU.jsx)(AU.c, {
            name: "shield-halved"
          }), " ", UU("worldBuilder:publishingPolicy")]
        }), uU && (0, LU.jsx)(eU, {
          close: () => {
            FU(!1)
          },
          body: (0, LU.jsx)(oU.j, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, LU.jsx)(CU, {})
          })
        })]
      })
    }
  },
  6542: (UU, uU, FU) => {
    FU.d(uU, {
      g: () => ou,
      b: () => Au,
      f: () => du,
      j: () => Wu
    });
    var tU = FU(55),
      aU = FU(1667),
      gU = FU(1796),
      pU = FU(2075),
      nU = FU(1424),
      NU = FU(1811),
      dU = FU(1679),
      AU = FU(1712),
      oU = FU(1471),
      WU = FU(1331),
      KU = FU.n(WU),
      xU = FU(371),
      LU = FU(6136),
      eU = FU(1487),
      bU = FU(6548),
      qU = FU(5100),
      CU = FU(6553),
      vU = FU(1548);

    function iU(UU) {
      let {
        icon: uU,
        title: FU,
        disabled: tU,
        children: aU
      } = UU;
      return (0, vU.jsxs)("div", {
        className: KU()("ManageCard", {
          ManageCardDisabled: tU
        }),
        children: [(0, vU.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, vU.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, vU.jsx)(AU.c, {
              name: uU
            })
          }), (0, vU.jsx)("div", {
            children: (0, vU.jsx)("h2", {
              className: "ManageCardTitle",
              children: FU
            })
          })]
        }), (0, vU.jsxs)("div", {
          className: "ManageCardBody",
          children: [aU, tU && (0, vU.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function sU(UU) {
      let {
        label: uU,
        caption: FU,
        children: tU
      } = UU;
      return (0, vU.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, vU.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: uU
        }), tU, FU && (0, vU.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: FU
        })]
      })
    }

    function GU(UU) {
      let {
        label: uU,
        caption: FU,
        disabled: tU,
        children: aU
      } = UU;
      return (0, vU.jsxs)("div", {
        className: KU()("ManageField", {
          ManageFieldDisabled: tU
        }),
        children: [(0, vU.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, vU.jsx)("div", {
            className: "ManageFieldLabel",
            children: uU
          }), (0, vU.jsx)("div", {
            className: "ManageFieldCaption",
            children: FU
          })]
        }), (0, vU.jsx)("div", {
          className: "ManageFieldControl",
          children: aU
        })]
      })
    }

    function PU(UU) {
      var uU, FU;
      let {
        schematicData: tU,
        updateSchematicData: aU,
        publishFormEnabled: gU,
        formEnabled: pU
      } = UU;
      const {
        t: NU
      } = (0, nU.C)(), dU = !gU, AU = {
        tpRequests: {
          isEnabled: () => !tU.disableTpRequests,
          QG: UU => aU("disableTpRequests", !UU)
        },
        spawnProtection: {
          isEnabled: () => !tU.disableSpawnProtection,
          QG: UU => aU("disableSpawnProtection", !UU)
        },
        spawnReset: {
          isEnabled: () => !!tU.enableSpawnReset,
          QG: UU => aU("enableSpawnReset", UU)
        },
        smpMarketplace: {
          isEnabled: () => !!tU.enableSmpMarketplace,
          QG: UU => aU("enableSmpMarketplace", UU)
        },
        survivalGuns: {
          isEnabled: () => !!tU.enableSurvivalGuns,
          QG: UU => aU("enableSurvivalGuns", UU)
        },
        fallDamage: {
          isEnabled: () => !tU.disableFallDamage,
          QG: UU => aU("disableFallDamage", !UU)
        },
        dayNight: {
          isEnabled: () => !!tU.enableDayNight,
          QG: UU => aU("enableDayNight", UU)
        }
      };
      return (0, vU.jsxs)(vU.Fragment, {
        children: [!1 === tU.schematicContainsSpawnBlock && (0, vU.jsx)("div", {
          className: "ManageWarningBanner",
          children: NU("worldBuilder:mustContainSpawnBlock")
        }), (0, vU.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, vU.jsxs)(iU, {
            icon: "globe",
            title: NU("worldBuilder:worldRulesSection"),
            disabled: !pU,
            children: [(0, vU.jsx)(GU, {
              label: NU("classic:defaultGamemode"),
              caption: NU("classic:defaultGamemodeDescription"),
              disabled: dU,
              children: (0, vU.jsx)(qU.c, {
                controlClassName: "ManageDropdown",
                options: LU.G.map((UU => ({
                  value: UU,
                  label: xU.v[UU]
                }))),
                value: tU.defaultGamemode,
                onChange: UU => aU("defaultGamemode", UU.value)
              })
            }), (0, vU.jsx)(GU, {
              label: NU("classic:voidDeathHeight"),
              caption: NU("classic:voidDeathHeightDescription"),
              disabled: dU,
              children: (0, vU.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, vU.jsx)("input", {
                  type: "number",
                  max: eU.B,
                  value: null !== (uU = tU.voidDeathHeight) && void 0 !== uU ? uU : "",
                  onChange: UU => {
                    const uU = parseInt(UU.target.value);
                    aU("voidDeathHeight", uU)
                  }
                }), (0, vU.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: NU("worldBuilder:blocksUnit")
                })]
              })
            }), (0, vU.jsx)(GU, {
              label: NU("classic:worldBorder"),
              caption: NU("classic:worldBorderDescription"),
              disabled: dU,
              children: (0, vU.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, vU.jsx)("input", {
                  type: "number",
                  min: eU.I,
                  max: eU.F,
                  placeholder: NU("worldBuilder:noWorldBorderLimit"),
                  value: null !== (FU = tU.worldBorder) && void 0 !== FU ? FU : "",
                  onChange: UU => {
                    const uU = parseInt(UU.target.value);
                    aU("worldBorder", isNaN(uU) ? null : uU)
                  }
                }), (0, vU.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: NU("worldBuilder:blocksUnit")
                })]
              })
            }), (0, vU.jsx)(GU, {
              label: NU("classic:disableMobs"),
              caption: NU("classic:disableMobsDescription"),
              disabled: dU,
              children: (0, vU.jsx)(bU.j, {
                checked: tU.disableMobs,
                setChecked: UU => aU("disableMobs", UU),
                disabled: dU
              })
            })]
          }), (0, vU.jsxs)(iU, {
            icon: "user-group",
            title: NU("worldBuilder:playerAndLobbySection"),
            disabled: !pU,
            children: [(0, vU.jsx)(GU, {
              label: NU("classic:disableKeepInventory"),
              caption: NU("classic:disableKeepInventoryDescription"),
              disabled: dU,
              children: (0, vU.jsx)(bU.j, {
                checked: tU.disableKeepInventory,
                setChecked: UU => aU("disableKeepInventory", UU),
                disabled: dU
              })
            }), (0, vU.jsx)(GU, {
              label: NU("classic:persistInventory"),
              caption: NU("classic:persistInventoryDescription"),
              disabled: dU,
              children: (0, vU.jsx)(qU.c, {
                controlClassName: "ManageDropdown",
                options: LU.m.map((UU => ({
                  value: UU,
                  label: xU.j[UU]
                }))),
                value: tU.persistInventory,
                onChange: UU => aU("persistInventory", UU.value)
              })
            }), (0, vU.jsx)(GU, {
              label: NU("classic:persistWorld"),
              caption: NU("classic:persistWorldDescription"),
              disabled: dU,
              children: (0, vU.jsx)(bU.j, {
                checked: tU.persistWorld,
                setChecked: UU => aU("persistWorld", UU),
                disabled: dU
              })
            }), (0, vU.jsx)(GU, {
              label: NU("classic:disableLobbySpawn"),
              caption: NU("classic:disableLobbySpawnDescription"),
              disabled: dU,
              children: (0, vU.jsx)(bU.j, {
                checked: tU.disableLobbySpawn,
                setChecked: UU => aU("disableLobbySpawn", UU),
                disabled: dU
              })
            }), (0, vU.jsx)(GU, {
              label: NU("classic:hideLobbyCode"),
              caption: NU("classic:hideLobbyCodeDescription"),
              disabled: dU,
              children: (0, vU.jsx)(bU.j, {
                checked: tU.hideLobbyCode,
                setChecked: UU => aU("hideLobbyCode", UU),
                disabled: dU
              })
            })]
          })]
        }), (0, vU.jsx)(iU, {
          icon: "layer-group",
          title: NU("worldBuilder:pluginsSection"),
          disabled: !pU,
          children: (0, vU.jsx)(CU.d, {
            callbacks: AU,
            disabled: dU,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var hU = FU(6560),
      EU = FU(1931),
      yU = FU(1849),
      cU = FU(2734),
      zU = FU(1342),
      JU = FU(6513),
      SU = FU(6583),
      ZU = FU(1802),
      jU = FU(6579),
      QU = FU(6572);
    const rU = 50,
      IU = .3;
    async function kU(UU) {
      const uU = await
      function(UU) {
        return new Promise(((uU, FU) => {
          const tU = new FileReader;
          tU.onload = () => uU(tU.result), tU.onerror = FU, tU.readAsDataURL(UU)
        }))
      }(UU), FU = await
      function(UU) {
        return new Promise(((uU, FU) => {
          const tU = new Image;
          tU.onload = () => uU(tU), tU.onerror = () => FU(new Error("Failed to load image")), tU.src = UU
        }))
      }(uU);
      if (FU.naturalHeight > FU.naturalWidth) throw new BU;
      const tU = 1024 * rU,
        {
          dataUrl: aU,
          finalQuality: gU
        } = function(UU, uU) {
          const FU = document.createElement("canvas");
          FU.width = UU.naturalWidth, FU.height = UU.naturalHeight, FU.getContext("2d").drawImage(UU, 0, 0);
          let tU = .92,
            aU = FU.toDataURL("image/jpeg", tU);
          for (; .75 * aU.length > uU && tU > .05;) tU -= .05, aU = FU.toDataURL("image/jpeg", tU);
          return {
            dataUrl: aU,
            finalQuality: tU
          }
        }(FU, tU);
      if (Math.ceil(.75 * aU.length) > tU) throw new MU;
      return {
        base64Jpg: aU,
        heavilyCompressed: gU < IU
      }
    }
    class BU extends Error {}
    class MU extends Error {}

    function XU(UU) {
      var uU;
      let {
        schematicId: FU,
        hasReadUploadPolicy: aU,
        onPolicyValidationError: NU,
        onThumbnailReady: dU
      } = UU;
      const {
        t: WU
      } = (0, nU.C)(), [xU, LU] = (0, tU.useState)(null), [eU, bU] = (0, tU.useState)(""), [qU, CU] = (0, tU.useState)(""), [iU, sU] = (0, tU.useState)(!0), [GU, PU] = (0, tU.useState)(!1), hU = (0, tU.useRef)(!1), [EU, yU] = (0, tU.useState)(null), [cU, zU] = (0, tU.useState)(!1), [JU, ZU] = (0, tU.useState)(!1), jU = (0, tU.useRef)(0), {
        getRootProps: QU,
        getInputProps: rU,
        isDragActive: IU
      } = (0, SU.e)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async UU => {
          if (0 === UU.length) return;
          const uU = UU[0],
            FU = ++jU.current;
          yU(null), zU(!1), LU(null), bU(uU.name);
          try {
            const UU = await kU(uU);
            if (FU !== jU.current) return;
            LU(UU), zU(UU.heavilyCompressed)
          } catch (tU) {
            if (FU !== jU.current) return;
            yU(WU(tU instanceof BU ? "thumbnail:portraitImagesNotAllowed" : tU instanceof MU ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), XU = eU.length <= 30 ? eU : `${eU.slice(0,27)}...`, RU = null !== (uU = null === xU || void 0 === xU ? void 0 : xU.base64Jpg) && void 0 !== uU ? uU : null, fU = qU.trim(), lU = fU.length >= oU.k && fU.length <= oU.j, OU = JU && !xU && !EU, TU = JU && !lU;
      return (0, vU.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, vU.jsxs)("div", {
          ...QU({
            className: KU()("ThumbnailUploadDropzone", {
              ActiveDrag: IU,
              ValidationError: OU
            })
          }),
          children: [(0, vU.jsx)("input", {
            ...rU()
          }), !IU && RU ? (0, vU.jsxs)(vU.Fragment, {
            children: [(0, vU.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, vU.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, vU.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, vU.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, vU.jsx)("img", {
                    src: RU,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, vU.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, vU.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, vU.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, vU.jsx)("img", {
                    src: RU,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, vU.jsxs)("div", {
              children: [(0, vU.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: XU
              }), (0, vU.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: WU("thumbnail:preview")
              })]
            })]
          }) : (0, vU.jsxs)(vU.Fragment, {
            children: [(0, vU.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, vU.jsx)(AU.c, {
                name: "image"
              })
            }), (0, vU.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: WU("thumbnail:dragImageHere")
            })]
          })]
        }), OU && (0, vU.jsx)("div", {
          className: "ThumbnailUploadError",
          children: WU("thumbnail:imageRequired")
        }), (0, vU.jsx)(pU.c, {
          className: KU()("ThumbnailUploadNameInput", {
            ValidationError: TU
          }),
          placeholderText: WU("thumbnail:thumbnailName"),
          defaultValue: qU,
          onValueChange: UU => {
            CU(UU)
          },
          maxLength: oU.j
        }), TU && (0, vU.jsx)("div", {
          className: "ThumbnailUploadError",
          children: WU("thumbnail:nameRequired", {
            min: oU.k,
            max: oU.j
          })
        }), (0, vU.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, vU.jsx)("input", {
            type: "checkbox",
            checked: iU,
            onChange: UU => {
              sU(UU.target.checked)
            }
          }), WU("thumbnail:setAsThumbnailOnceApproved")]
        }), cU && (0, vU.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: WU("thumbnail:heavyCompressionWarning")
        }), EU && (0, vU.jsx)("div", {
          className: "ThumbnailUploadError",
          children: EU
        }), (0, vU.jsx)(gU.r, {
          disabled: GU,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (ZU(!0), !hU.current && xU && lU && aU) {
              hU.current = !0, PU(!0), yU(null);
              try {
                await dU(xU.base64Jpg, fU, iU ? FU : null)
              } catch (UU) {
                yU(UU.errorMessageForUser ? WU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : WU("thumbnail:failedToUploadImage"))
              } finally {
                hU.current = !1, PU(!1)
              }
            } else aU || NU()
          },
          children: WU(GU ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const RU = 2e3;

    function fU(UU) {
      let {
        schematicId: uU,
        ownedThumbnailCount: FU,
        onClose: aU,
        onThumbnailReady: gU
      } = UU;
      const {
        t: pU
      } = (0, nU.C)(), {
        userContext: dU
      } = (0, zU.b)(), [WU, xU] = (0, tU.useState)(!1), [LU, eU] = (0, tU.useState)(!1), [bU, qU] = (0, tU.useState)(!1), CU = (0, tU.useRef)(), {
        loading: iU,
        eligibility: sU
      } = (0, jU.c)(), GU = (0, jU.f)();
      (0, tU.useEffect)((() => () => {
        clearTimeout(CU.current)
      }), []);
      const PU = [];
      dU.isLoggedIn() || PU.push(pU("thumbnail:mustBeLoggedInToUpload")), FU >= oU.V && PU.push(pU("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: oU.V
      }));
      const hU = null === sU || void 0 === sU ? void 0 : sU.thumbnailUploadWait;
      if (hU && PU.push(GU("accountAge" === hU.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", hU.until)), !WU && PU.length > 0) return (0, vU.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, vU.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: pU("thumbnail:cannotUploadThumbnail")
        }), PU.map((UU => (0, vU.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, vU.jsx)(AU.c, {
            name: "triangle-exclamation"
          }), (0, vU.jsx)("span", {
            children: UU
          })]
        }, UU)))]
      });
      if (iU) return (0, vU.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, vU.jsx)(NU.d, {})
      });
      return (0, vU.jsxs)("div", {
        className: KU()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: WU
        }),
        children: [WU && (0, vU.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, vU.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, vU.jsx)(AU.c, {
              name: "check"
            }), (0, vU.jsx)(ZU.e, {})]
          }), (0, vU.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: pU("thumbnail:thumbnailUploaded")
          })]
        }), (0, vU.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: pU("thumbnail:uploadThumbnail")
        }), (0, vU.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, vU.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, vU.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: pU("thumbnail:chooseImage", {
                maxSizeKb: rU
              })
            }), (0, vU.jsx)(XU, {
              schematicId: uU,
              hasReadUploadPolicy: LU,
              onPolicyValidationError: () => {
                qU(!0)
              },
              onThumbnailReady: async (UU, uU, FU) => {
                await gU(UU, uU, FU), xU(!0), CU.current = setTimeout(aU, RU)
              }
            })]
          }), (0, vU.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, vU.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: pU("thumbnail:uploadPolicy")
            }), (0, vU.jsx)(QU.d, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, vU.jsxs)("label", {
              className: KU()("ThumbnailUploadCheckbox Policy", {
                ValidationError: bU && !LU
              }),
              children: [(0, vU.jsx)("input", {
                type: "checkbox",
                checked: LU,
                onChange: UU => {
                  eU(UU.target.checked)
                }
              }), pU("thumbnail:agreeToUploadPolicy")]
            }), bU && !LU && (0, vU.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: pU("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function lU(UU) {
      let {
        imageUrl: uU,
        thumbnailName: FU,
        onClose: tU
      } = UU;
      const {
        t: aU
      } = (0, nU.C)();
      return (0, vU.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, vU.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: aU("thumbnail:deleteThumbnail")
        }), (0, vU.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== uU && (0, vU.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: uU,
            alt: FU
          }), (0, vU.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: FU
          })]
        }), (0, vU.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: aU("thumbnail:deleteThumbnailConfirmation")
        }), (0, vU.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, vU.jsxs)(gU.W, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => tU(!0),
            children: [(0, vU.jsx)(AU.c, {
              name: "trash-can"
            }), " ", aU("general:delete")]
          }), (0, vU.jsx)(gU.j, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => tU(!1),
            children: aU("general:cancel")
          })]
        })]
      })
    }
    var OU = FU(229);
    const TU = ["thumbnail:policyFollowGuidelines"],
      HU = {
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
          policyRows: TU,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: TU,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: TU,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function mU(UU) {
      let {
        rejectedThumbnails: uU,
        isAcknowledging: FU,
        onAcknowledge: tU
      } = UU;
      const {
        t: aU
      } = (0, nU.C)();
      return (0, vU.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, vU.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: aU("thumbnail:rejectedByModerators")
        }), uU.map((UU => (0, vU.jsx)(wU, {
          rejected: UU
        }, UU.thumbnail.id))), (0, vU.jsx)(gU.r, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: tU,
          disabled: FU,
          children: FU ? (0, vU.jsx)(NU.d, {}) : aU("thumbnail:gotIt")
        })]
      })
    }

    function wU(UU) {
      var uU;
      let {
        rejected: {
          thumbnail: FU,
          rejection: tU
        }
      } = UU;
      const {
        t: aU
      } = (0, nU.C)(), gU = null !== (uU = (0, OU.b)(HU, tU.policyId)) && void 0 !== uU ? uU : HU["custom-game-bad-thumbnail"], pU = new Date(tU.at).toLocaleDateString();
      return (0, vU.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, vU.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== FU.preview && (0, vU.jsx)("img", {
            src: FU.preview,
            alt: FU.name
          }), null === FU.preview && (0, vU.jsx)(AU.c, {
            name: "image-slash"
          })]
        }), (0, vU.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, vU.jsx)("div", {
            className: "RejectedThumbnailName",
            children: FU.name
          }), (0, vU.jsx)("div", {
            children: null !== tU.gameName ? aU("thumbnail:rejectedGameAndDate", {
              game: tU.gameName,
              date: pU
            }) : pU
          }), null !== tU.reason && (0, vU.jsx)("div", {
            children: aU("creatorModeration:moderatorNote", {
              reason: tU.reason
            })
          }), gU.policyRows.length > 0 && (0, vU.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: gU.policyRows.map((UU => (0, vU.jsxs)("li", {
              children: [(0, vU.jsx)(AU.c, {
                name: "x"
              }), (0, vU.jsx)("span", {
                children: aU(UU)
              })]
            }, UU)))
          }), (0, vU.jsxs)("div", {
            children: [null !== gU.example && null === tU.reason && `${aU(gU.example)} `, aU(gU.fix)]
          })]
        })]
      })
    }
    var YU = FU(1437);

    function VU(UU) {
      return null !== UU.preview ? UU.preview : UU.approved ? `${YU.clientSideServerUrls.s3Url}/${(0,EU.g)(UU.id)}` : null
    }

    function DU(UU) {
      return null !== UU.pendingKey ? {
        pendingKey: UU.pendingKey
      } : {
        thumbnailId: UU.id
      }
    }

    function Uu(UU) {
      var uU, FU;
      let {
        schematicData: pU,
        updateSchematicData: dU,
        publishFormEnabled: oU,
        onClose: WU
      } = UU;
      const {
        t: xU
      } = (0, nU.C)(), {
        userContext: LU,
        isUserContextUpdating: eU
      } = (0, zU.b)(), bU = (0, cU.c)(), [qU, CU] = (0, tU.useState)([]), [iU, sU] = (0, tU.useState)([]), [GU, PU] = (0, tU.useState)(!0), [hU, EU] = (0, tU.useState)(!1), [SU, ZU] = (0, tU.useState)(null !== (uU = pU.customThumbnailId) && void 0 !== uU ? uU : null), [jU, QU] = (0, tU.useState)(null), rU = (0, tU.useRef)(null !== (FU = pU.customThumbnailId) && void 0 !== FU ? FU : null), IU = (0, tU.useRef)(0), kU = (0, tU.useRef)(null), BU = (0, tU.useRef)(null), MU = (0, tU.useRef)(null), XU = (0, tU.useRef)(!1);

      function RU(UU, uU) {
        MU.current && (clearTimeout(MU.current), MU.current = null), QU(UU), null !== UU && uU && (MU.current = setTimeout((() => {
          QU(null), MU.current = null
        }), 5e3))
      }(0, tU.useEffect)((() => () => {
        clearTimeout(BU.current), clearTimeout(MU.current)
      }), []);
      const OU = (0, tU.useCallback)((() => {
        PU(!0), yU.e.getOwnedThumbnails(LU).then((UU => {
          const uU = [],
            FU = [];
          for (const tU of UU.thumbnails) tU.rejection ? uU.push({
            thumbnail: tU,
            rejection: tU.rejection
          }) : FU.push(tU);
          uU.sort(((UU, uU) => uU.rejection.at - UU.rejection.at)), FU.sort(((UU, uU) => {
            const FU = UU.approved ? 1 : 0,
              tU = (uU.approved ? 1 : 0) - FU;
            return 0 !== tU ? tU : uU.lastUpdatedAt - UU.lastUpdatedAt
          })), sU(uU), CU(FU)
        })).catch((UU => {
          console.error("Failed to fetch thumbnails:", UU)
        })).finally((() => {
          PU(!1)
        }))
      }), [LU]);
      async function TU(UU, uU, FU) {
        return yU.e.uploadSchematicThumbnail(LU, UU, uU, FU).then((() => {
          RU({
            text: xU("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), OU()
        }))
      }

      function HU() {
        IU.current = Date.now(), BU.current = null;
        const UU = kU.current;
        kU.current = null, RU({
          text: xU("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), yU.e.setSchematicThumbnail(LU, pU.schematicId, UU).then((() => {
          bU.current && (RU({
            text: xU("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), rU.current = UU, dU("customThumbnailId", UU), dU("customThumbnailBlurhash", void 0), dU("customThumbnailVariants", void 0))
        })).catch((UU => {
          bU.current && (RU({
            text: UU.errorMessageForUser ? xU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : xU("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), ZU(rU.current))
        }))
      }

      function wU(UU) {
        ZU(UU), kU.current = UU;
        const uU = Date.now() - IU.current;
        uU >= 1e3 ? HU() : (RU({
          text: xU("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), BU.current || (BU.current = setTimeout((() => {
          HU()
        }), 1e3 - uU)))
      }
      return (0, tU.useEffect)((() => {
        !1 === eU && OU()
      }), [eU, OU]), (0, vU.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, vU.jsxs)("div", {
          className: "SectionTitle",
          children: [xU("thumbnail:gameThumbnail"), jU && (0, vU.jsx)("span", {
            className: KU()("ThumbnailActionMsg", `ThumbnailActionMsg--${jU.type}`),
            children: jU.text
          })]
        }), (0, vU.jsxs)("div", {
          className: "SectionBody",
          children: [iU.length > 0 && (0, vU.jsx)(mU, {
            rejectedThumbnails: iU,
            isAcknowledging: hU,
            onAcknowledge: async function() {
              EU(!0);
              const UU = await Promise.allSettled(iU.map((UU => {
                let {
                  thumbnail: uU
                } = UU;
                return yU.e.deleteSchematicThumbnail(LU, DU(uU))
              })));
              if (!bU.current) return;
              EU(!1);
              const uU = UU.filter((UU => "rejected" === UU.status));
              uU.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", uU), RU({
                text: xU("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), OU()
            }
          }), (0, vU.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, vU.jsxs)("div", {
              className: KU()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === SU
              }),
              onClick: () => wU(null),
              children: [(0, vU.jsx)(JU.b, {
                game: {
                  schematicId: pU.schematicId,
                  imageBlurhash: pU.imageBlurhash
                }
              }), (0, vU.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: xU("general:default")
              })]
            }), GU && (0, vU.jsx)(NU.d, {}), qU.map((UU => {
              var uU;
              const FU = VU(UU);
              return (0, vU.jsxs)("div", {
                className: KU()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: UU.approved && SU === UU.id,
                  ThumbnailGridItemPending: !UU.approved
                }),
                onClick: () => {
                  UU.approved && wU(UU.id)
                },
                children: [null !== FU && (0, vU.jsx)("img", {
                  src: FU,
                  alt: UU.name
                }), (0, vU.jsx)(gU.W, {
                  className: "ThumbnailDeleteButton",
                  onClick: uU => async function(UU, uU) {
                    UU.stopPropagation();
                    const FU = await aU.NotificationProvider.showCustomPopup({
                        body: UU => (0, vU.jsx)(lU, {
                          imageUrl: VU(uU),
                          thumbnailName: uU.name,
                          onClose: uU => {
                            uU && (XU.current = !0), UU()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: WU
                      }).getResult(),
                      tU = XU.current;
                    XU.current = !1, tU && !0 === FU && (bU.current && RU({
                      text: xU("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), yU.e.deleteSchematicThumbnail(LU, DU(uU)).then((() => {
                      bU.current && (RU({
                        text: xU("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== uU.id && rU.current === uU.id && wU(null), OU())
                    })).catch((UU => {
                      bU.current && RU({
                        text: UU.errorMessageForUser ? xU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : xU("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(uU, UU),
                  children: (0, vU.jsx)(AU.c, {
                    name: "trash-can"
                  })
                }), UU.approved && (0, vU.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: UU.name
                }), !UU.approved && (0, vU.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, vU.jsx)(AU.c, {
                    name: "hourglass-clock"
                  })
                }), !UU.approved && (0, vU.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [UU.name, (0, vU.jsx)("br", {}), xU("thumbnail:pendingApproval")]
                })]
              }, null !== (uU = UU.id) && void 0 !== uU ? uU : UU.pendingKey)
            })), (0, vU.jsxs)("div", {
              className: KU()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !oU
              }),
              onClick: () => {
                oU && function(UU) {
                  let {
                    schematicId: uU,
                    ownedThumbnailCount: FU,
                    onThumbnailReady: tU,
                    onClose: gU
                  } = UU;
                  aU.NotificationProvider.showCustomPopup({
                    body: UU => (0, vU.jsx)(fU, {
                      schematicId: uU,
                      ownedThumbnailCount: FU,
                      onClose: UU,
                      onThumbnailReady: tU
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: gU,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: pU.schematicId,
                  ownedThumbnailCount: qU.length,
                  onThumbnailReady: TU,
                  onClose: WU
                })
              },
              children: [(0, vU.jsx)(AU.c, {
                name: "plus"
              }), (0, vU.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: xU("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var uu = FU(2769),
      Fu = FU(6609),
      tu = FU(6615),
      au = FU(6650);

    function gu(UU) {
      let {
        schematicData: uU,
        setTexturePack: FU,
        initializeTexturePack: aU,
        publishFormEnabled: gU
      } = UU;
      const {
        t: pU
      } = (0, nU.C)(), [NU, dU] = (0, tU.useState)(null), [AU, oU] = (0, tU.useState)(null), [WU, xU] = (0, tU.useState)(!1), LU = (0, cU.c)(), eU = gU && !WU, bU = uU.customTexturePackKey;

      function qU(UU) {
        var uU;
        dU(UU.metaData.id), oU(null !== (uU = UU.metaData.fromFolderName) && void 0 !== uU ? uU : null), (UU.metaData.id !== uu.o.CUSTOM || UU.metaData.fromFolderName) && FU(UU)
      }
      return (0, tU.useEffect)((() => {
        bU && (xU(!0), (0, Fu.c)(bU).then((UU => {
          var uU;
          LU.current && (UU ? (dU(UU.metaData.id), oU(null !== (uU = UU.metaData.fromFolderName) && void 0 !== uU ? uU : null), aU(UU)) : console.error(`No texture pack at ${bU}`))
        })).catch((UU => {
          console.error("Error fetching texture pack: ", UU)
        })).finally((() => {
          xU(!1)
        })))
      }), [bU, aU, LU]), (0, vU.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, vU.jsx)("div", {
          className: "SectionTitle",
          children: pU("customTexturePack:customTexturePack")
        }), (0, vU.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, vU.jsx)("div", {
            className: KU()("TexturePack", {
              Selected: null === NU && !WU,
              Disabled: !eU
            }),
            onClick: () => {
              eU && (dU(null), FU(null), oU(null))
            },
            children: (0, vU.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(uu.o).map((UU => (0, vU.jsx)(tu.g, {
            id: UU,
            isSelected: UU === NU,
            setSelected: qU,
            disabled: !eU
          }, UU)))]
        }), NU === uu.o.CUSTOM && (0, vU.jsx)(au.b, {
          folderName: AU,
          onTexturePackUpdated: qU,
          disabled: !eU,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var pu = FU(6674);

    function nu(UU) {
      var uU;
      let {
        gameCategory: FU,
        setGameCategory: tU,
        disabled: aU
      } = UU;
      const pU = null !== (uU = (0, xU.wb)(FU)) && void 0 !== uU ? uU : "other";
      return (0, vU.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, vU.jsx)(bU.f, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: aU,
          children: (0, vU.jsx)(qU.c, {
            options: xU.lb.map((UU => ({
              value: UU,
              label: xU.kb[UU]
            }))),
            value: pU,
            onChange: UU => {
              UU.value !== pU && tU(xU.db[UU.value][0])
            }
          })
        }), (0, vU.jsx)(bU.f, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: aU,
          children: (0, vU.jsx)("div", {
            className: "GameCategoryOptions",
            children: xU.db[pU].map((UU => (0, vU.jsx)(gU.bb, {
              active: UU === FU,
              onClick: () => {
                tU(UU)
              },
              children: (0, xU.ub)(UU)
            }, UU)))
          })
        })]
      })
    }
    var Nu = FU(6569);

    function du(UU) {
      let {
        editor: uU,
        onClose: FU
      } = UU;
      const {
        t: tU
      } = (0, nU.C)(), {
        schematicData: aU,
        updateSchematicData: gU,
        publishFormEnabled: NU,
        formEnabled: dU
      } = uU;
      return (0, vU.jsxs)(vU.Fragment, {
        children: [(0, vU.jsxs)(iU, {
          icon: "pen-to-square",
          title: tU("worldBuilder:basicsSection"),
          disabled: !dU,
          children: [(0, vU.jsx)(sU, {
            label: tU("general:name"),
            caption: tU("worldBuilder:schematicNameTagsHint"),
            children: (0, vU.jsx)(pU.c, {
              className: "SchematicPageName",
              defaultValue: aU.name,
              onValueChange: UU => gU("name", UU),
              placeholderText: tU("worldBuilder:schematicNamePlaceholder"),
              maxLength: oU.wb
            })
          }), (0, vU.jsx)(sU, {
            label: tU("general:description"),
            children: (0, vU.jsx)(pU.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: aU.description,
              onValueChange: UU => gU("description", UU),
              placeholderText: tU("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: oU.tb
            })
          }), (0, vU.jsx)(nu, {
            gameCategory: aU.gameCategory,
            setGameCategory: UU => gU("gameCategory", UU),
            disabled: !NU
          }), !0 === aU.gamePublished && (0, vU.jsx)(Uu, {
            schematicData: aU,
            updateSchematicData: gU,
            publishFormEnabled: NU,
            onClose: function() {
              null === FU || void 0 === FU || FU()
            }
          }), (0, vU.jsx)(Nu.i, {})]
        }), (0, vU.jsx)(PU, {
          schematicData: aU,
          updateSchematicData: gU,
          publishFormEnabled: NU,
          formEnabled: dU
        }), !0 === aU.gamePublished && (0, vU.jsx)(iU, {
          icon: "palette",
          title: tU("worldBuilder:texturePackSection"),
          disabled: !dU,
          children: (0, vU.jsx)(gu, {
            schematicData: aU,
            setTexturePack: uU.setTexturePack,
            initializeTexturePack: uU.initializeTexturePack,
            publishFormEnabled: NU
          })
        })]
      })
    }

    function Au(UU) {
      let {
        editor: uU
      } = UU;
      const {
        t: FU
      } = (0, nU.C)(), {
        schematicData: tU,
        formEnabled: aU,
        hasUnsavedChanges: pU,
        publishSuspendedUntil: oU
      } = uU, WU = (0, jU.j)(), KU = !0 === tU.gamePublished ? oU : null, xU = aU && pU && null === KU;
      return (0, vU.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== KU && (0, vU.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: WU(KU)
        }), aU && pU && null === KU && (0, vU.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, vU.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), FU("worldBuilder:unsavedChanges")]
        }), (0, vU.jsx)(dU.e, {
          tooltipInner: (0, vU.jsx)("div", {
            className: "SaveButtonTooltip",
            children: FU(aU && !pU ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, vU.jsxs)(gU.f, {
            className: "SaveChangesButton",
            onClick: () => uU.saveSchematic(tU.gamePublished),
            disabled: !xU,
            children: [(0, vU.jsxs)("span", {
              className: aU ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, vU.jsx)(AU.c, {
                name: "wrench"
              }), " ", FU("worldBuilder:saveChanges")]
            }), !aU && (0, vU.jsx)(NU.d, {})]
          })
        })]
      })
    }

    function ou(UU) {
      let {
        schematic: uU,
        onSchematicUpdate: FU,
        onClose: aU,
        inSourceWorld: pU,
        presetGameCategory: NU
      } = UU;
      const {
        t: dU
      } = (0, nU.C)();

      function AU() {
        null === aU || void 0 === aU || aU()
      }
      const oU = (0, pu.c)(uU, {
        onNavigateAway: AU,
        inSourceWorld: pU,
        presetGameCategory: NU
      });
      return (0, tU.useEffect)((() => {
        null === FU || void 0 === FU || FU(oU.schematicData)
      }), [oU.schematicData, FU]), (0, vU.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, vU.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, vU.jsx)(gU.c, {
            onClick: AU,
            children: dU("worldBuilder:back")
          }), (0, vU.jsx)(iU, {
            icon: "rocket-launch",
            title: dU("worldBuilder:actionsSection"),
            disabled: !oU.formEnabled,
            children: (0, vU.jsx)(hU.b, {
              editor: oU
            })
          }), (0, vU.jsx)(du, {
            editor: oU,
            onClose: AU
          })]
        }), (0, vU.jsx)(Au, {
          editor: oU
        })]
      })
    }

    function Wu(UU) {
      let {
        schematic: uU,
        onSchematicUpdate: FU,
        onClose: tU,
        inSourceWorld: gU,
        presetGameCategory: pU
      } = UU;
      aU.NotificationProvider.showCustomPopup({
        body: UU => (0, vU.jsx)(ou, {
          schematic: uU,
          onSchematicUpdate: FU,
          onClose: UU,
          inSourceWorld: gU,
          presetGameCategory: pU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: tU,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6560: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => KU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1424),
      pU = FU(1712),
      nU = FU(1796),
      NU = FU(1679),
      dU = FU(1811),
      AU = FU(6569),
      oU = FU(6579),
      WU = FU(1548);

    function KU(UU) {
      let {
        editor: uU,
        className: FU,
        publishRefusal: tU = null
      } = UU;
      const {
        t: KU
      } = (0, gU.C)(), {
        schematicData: xU,
        formEnabled: LU,
        publishFormEnabled: eU,
        publishSuspendedUntil: bU
      } = uU, qU = !LU || !eU, CU = (0, oU.j)();
      return (0, WU.jsxs)("div", {
        className: aU()("PublishButtonContainer", FU),
        children: [uU.canEditSourceWorld && (0, WU.jsxs)(nU.f, {
          onClick: uU.editSourceWorld,
          disabled: !LU,
          children: [(0, WU.jsx)(pU.c, {
            name: "edit"
          }), " ", KU("worldBuilder:editSourceWorld")]
        }), !xU.gamePublished && (0, WU.jsx)(NU.e, {
          tooltipInner: (0, WU.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== tU && void 0 !== tU ? tU : KU("worldBuilder:publishAsGameDescription")
          }),
          children: (0, WU.jsxs)(nU.r, {
            onClick: () => uU.saveSchematic(!0),
            disabled: qU || null !== tU || null !== bU,
            children: [(0, WU.jsx)(pU.c, {
              name: "rocket-launch"
            }), " ", KU("worldBuilder:publishAsGame"), " ", (0, WU.jsx)(pU.c, {
              name: "info-circle"
            })]
          })
        }), !0 === xU.gamePublished && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsx)(NU.e, {
            tooltipInner: (0, WU.jsx)("div", {
              className: "PublishButtonTooltip",
              children: KU("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, WU.jsxs)(nU.W, {
              onClick: uU.unpublishSchematic,
              disabled: qU,
              children: [(0, WU.jsx)(pU.c, {
                name: "rocket-launch"
              }), " ", KU("worldBuilder:unpublishAsGame"), " ", (0, WU.jsx)(pU.c, {
                name: "info-circle"
              })]
            })
          }), (0, WU.jsxs)(nU.f, {
            onClick: uU.playGame,
            disabled: qU,
            children: [(0, WU.jsx)(pU.c, {
              name: "joystick"
            }), " ", KU("general:playGame")]
          })]
        }), !LU && (0, WU.jsx)(dU.d, {
          loaderType: "Secondary"
        }), !xU.gamePublished && null !== bU && (0, WU.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: CU(bU)
        }), uU.askingPublishingPolicy && (0, WU.jsx)(AU.e, {
          onAnswer: uU.answerPublishingPolicy
        })]
      })
    }
  },
  6609: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      f: () => gU
    });
    var tU = FU(1437),
      aU = FU(1849);
    async function gU(UU, uU) {
      try {
        return await aU.e.getGame(UU, uU, !0)
      } catch (FU) {
        if ((0, aU.g)(FU)) throw FU;
        return console.error("Failed to get game, asking again", FU), await aU.e.getGame(UU, uU, !0)
      }
    }
    async function pU(UU) {
      const uU = await fetch(`${tU.clientSideServerUrls.s3Url}/${UU}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === uU.status || 403 === uU.status) return null;
      if (!uU.ok) throw new Error(`Failed to download the texture pack (${uU.status})`);
      return await uU.json()
    }
  },
  6579: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU,
      f: () => NU,
      j: () => dU
    });
    var tU = FU(55),
      aU = FU(1849),
      gU = FU(1424),
      pU = FU(1342);

    function nU() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: uU
      } = (0, pU.b)(), [FU, gU] = (0, tU.useState)((() => ({
        loading: UU && uU.isLoggedIn(),
        eligibility: null
      })));
      if ((0, tU.useEffect)((() => {
          if (!UU || !uU.isLoggedIn()) return void gU({
            loading: !1,
            eligibility: null
          });
          let FU = !1;
          return aU.e.getCreatorEligibility(uU).then((UU => {
            FU || gU({
              loading: !1,
              eligibility: UU
            })
          })).catch((UU => {
            console.warn("Failed to load creator eligibility", UU), FU || gU({
              loading: !1,
              eligibility: null
            })
          })), () => {
            FU = !0
          }
        }), [uU, UU]), null === FU.eligibility) return FU;
      const nU = Date.now(),
        {
          thumbnailUploadWait: NU,
          publishSuspendedUntil: dU
        } = FU.eligibility;
      return {
        loading: FU.loading,
        eligibility: {
          thumbnailUploadWait: null !== NU && NU.until > nU ? NU : null,
          publishSuspendedUntil: null !== dU && dU > nU ? dU : null
        }
      }
    }

    function NU() {
      const {
        t: UU,
        selectedLanguage: uU
      } = (0, gU.C)();
      return (FU, tU) => UU(FU, {
        date: (0, gU.e)(uU.code, FU, tU, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function dU() {
      const {
        t: UU,
        selectedLanguage: uU
      } = (0, gU.C)();
      return FU => {
        const tU = "worldBuilder:publishSuspended";
        return UU(tU, {
          date: (0, gU.e)(uU.code, tU, FU, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6674: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => CU
    });
    var tU = FU(55),
      aU = FU(1663),
      gU = FU(1299),
      pU = FU(177),
      nU = FU(3440),
      NU = FU(1889),
      dU = FU(22),
      AU = FU(2400),
      oU = FU(1849),
      WU = FU(6102),
      KU = FU(1667),
      xU = FU(2305),
      LU = FU(1342),
      eU = FU(1862),
      bU = FU(6579);

    function qU(UU, uU) {
      return {
        schematicId: UU.schematicId,
        name: UU.name,
        description: UU.description,
        gamePublished: uU,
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

    function CU(UU) {
      var uU, FU;
      let {
        onNavigateAway: CU,
        inSourceWorld: vU = !1,
        canManage: iU = !0,
        presetGameCategory: sU = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: GU
      } = (0, LU.b)(), PU = (0, eU.useNavigatePreserveSearch)(), [hU, EU] = (0, tU.useState)({
        ...UU,
        gameCategory: null !== sU && void 0 !== sU ? sU : UU.gameCategory
      }), [yU, cU] = (0, tU.useState)("Enter"), [zU, JU] = (0, tU.useState)(void 0), [SU, ZU] = (0, tU.useState)(!1), jU = (0, tU.useRef)(qU(UU, UU.gamePublished)), QU = (0, tU.useRef)(void 0), rU = "Enter" === yU, IU = null !== (uU = null === (FU = (0, bU.c)(iU).eligibility) || void 0 === FU ? void 0 : FU.publishSuspendedUntil) && void 0 !== uU ? uU : null, kU = GU.playerHasRank("developer") || GU.playerHasRank("admin") || "Enter" === yU && !1 !== hU.schematicContainsSpawnBlock, BU = void 0 !== zU && zU !== QU.current || JSON.stringify(qU(hU, hU.gamePublished)) !== JSON.stringify(jU.current);

      function MU(UU, uU) {
        EU((FU => ({
          ...FU,
          [UU]: uU
        })))
      }
      const XU = (0, tU.useCallback)((UU => {
        QU.current = UU, JU(UU)
      }), []);

      function RU() {
        return (0, NU.A)((0, gU.t)(hU.schematicId), hU)
      }

      function fU(UU, uU) {
        cU("Loading");
        const FU = qU(hU, UU),
          tU = zU !== QU.current ? zU : void 0;
        oU.e.updateSchematic(GU, FU, tU, uU).then((uU => {
          let {
            customTexturePackKey: tU
          } = uU;
          cU("Success"), MU("customTexturePackKey", tU), jU.current = FU, QU.current = void 0, JU(void 0), !UU || hU.gamePublished || CU || xU.i.showGamePublished(hU.name, RU()), setTimeout((() => {
            MU("gamePublished", UU), cU("Enter")
          }), 1e3)
        })).catch((UU => {
          if (UU instanceof pU.c && UU.errorMessageForUser === nU.I && void 0 === uU) return cU("Enter"), void ZU(!0);
          var FU;
          (console.error("Failed to save schematic:", UU), cU("Error"), UU instanceof pU.c && UU.errorMessageForUser) && KU.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: UU.errorMessageForUser,
            textOpts: {
              subtitle: null !== (FU = UU.errorMessageTranslationParams) && void 0 !== FU ? FU : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            cU("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: hU,
        updateSchematicData: MU,
        setTexturePack: JU,
        initializeTexturePack: XU,
        updateState: yU,
        formEnabled: rU,
        publishFormEnabled: kU,
        hasUnsavedChanges: BU,
        publishSuspendedUntil: IU,
        canEditSourceWorld: !vU,
        saveSchematic: fU,
        unpublishSchematic: function() {
          KU.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((UU => {
            !0 === UU && fU(!1)
          }))
        },
        askingPublishingPolicy: SU,
        answerPublishingPolicy: function(UU) {
          ZU(!1), UU && fU(!0, nU.J)
        },
        editSourceWorld: function() {
          cU("Loading"), WU.d.getSourceWorld(hU.schematicId).then((UU => {
            AU.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, dU.k)("other"), PU((0, aU.c)("classic", UU)), null === CU || void 0 === CU || CU()
          })).catch((UU => {
            console.error("Failed to get source world:", UU), cU("Error"), setTimeout((() => {
              cU("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          AU.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), PU(RU()), null === CU || void 0 === CU || CU()
        }
      }
    }
  },
  6551: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);