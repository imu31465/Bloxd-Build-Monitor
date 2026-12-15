export const id = 149;
export const ids = [149];
export const modules = {
  7679: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => tD,
      g: () => jD,
      j: () => eD
    });
    var kD = FD(1530),
      sD = (FD(7683), FD(1447)),
      UD = FD(1319),
      xD = FD.n(UD),
      dD = FD(1761),
      uD = (FD(66), FD(6565)),
      pD = FD(1788),
      zD = FD(1349);

    function jD(DD) {
      let {
        children: JD,
        label: FD,
        className: UD,
        circleInfoText: uD,
        disabled: jD,
        onLabelClick: tD
      } = DD;
      const {
        t: eD
      } = (0, sD.I)(), yD = (0, zD.jsxs)(kD.e, {
        level: 2,
        surface: "panel",
        className: xD()("Label", {
          ClickableLabel: void 0 !== tD
        }),
        onClick: tD,
        children: [eD(FD), uD && (0, zD.jsx)(pD.e, {
          name: "circle-info"
        })]
      });
      return (0, zD.jsxs)("div", {
        className: xD()("LabeledInput", {
          [UD]: UD,
          DisabledLabelInput: jD
        }),
        children: [uD && (0, zD.jsx)(dD.f, {
          tooltipInner: (0, zD.jsx)("div", {
            className: "LabeledInputTooltip",
            children: eD(uD)
          }),
          children: yD
        }), !uD && yD, JD]
      })
    }

    function tD(DD) {
      let {
        checked: JD,
        setChecked: FD,
        disabled: sD = !1,
        ariaLabel: UD
      } = DD;
      return (0, zD.jsx)(kD.e, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": sD || void 0,
        onClick: DD => {
          sD || FD(!JD)
        },
        children: (0, zD.jsx)(uD.d, {
          checked: JD,
          onChange: DD => {
            FD(DD.target.checked)
          },
          disabled: sD,
          ariaLabel: UD
        })
      })
    }

    function eD(DD) {
      let {
        checked: JD,
        setChecked: FD,
        disabled: kD
      } = DD;
      return (0, zD.jsx)("div", {
        className: xD()("SwitchContainer", {
          SwitchContainerDisabled: kD
        }),
        onClick: () => {
          kD || FD(!JD)
        },
        children: (0, zD.jsx)(uD.d, {
          checked: JD,
          onChange: DD => {
            FD(DD.target.checked)
          },
          disabled: !!kD
        })
      })
    }
  },
  7691: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(6837),
      xD = FD(1447),
      dD = FD(1530),
      uD = FD(1349);
    const pD = [...UD.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function zD(DD) {
      const {
        disabled: JD,
        hideWrapper: FD
      } = DD, {
        t: kD
      } = (0, xD.I)(), sD = (DD.advancedMode ? pD.map((JD => [JD, DD.callbacks[JD]])) : UD.i.map((JD => [JD, DD.callbacks[JD]]))).map((DD => {
        let [FD, kD] = DD;
        return (0, uD.jsx)(jD, {
          plugin: FD,
          callbacks: kD,
          disabled: JD
        }, FD)
      }));
      return FD ? (0, uD.jsx)("div", {
        className: "PluginsGrid",
        children: sD
      }) : (0, uD.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, uD.jsx)("div", {
          className: "SectionTitle",
          children: kD("worldBuilder:pluginsSection")
        }), (0, uD.jsx)(dD.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: sD
        })]
      })
    }

    function jD(DD) {
      let {
        plugin: JD,
        callbacks: {
          isEnabled: FD,
          pI: kD
        },
        disabled: UD
      } = DD;
      const {
        t: pD
      } = (0, xD.I)(), zD = FD();
      return (0, uD.jsxs)(dD.e, {
        level: 2,
        className: sD()("PluginCard", {
          PluginCardEnabled: zD,
          PluginCardDisabledForm: UD
        }),
        "data-pad-focusable": !0,
        "aria-disabled": UD || void 0,
        onClick: () => {
          UD || kD(!zD)
        },
        children: [(0, uD.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, uD.jsx)("img", {
            src: `/textures/games/classic/customGames/${JD}.png`,
            alt: JD
          })
        }), (0, uD.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, uD.jsx)("div", {
            className: "PluginCardTitle",
            children: pD(tD[JD])
          }), (0, uD.jsx)("div", {
            className: "PluginCardDescription",
            children: pD(eD[JD])
          })]
        }), (0, uD.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: pD(zD ? "general:on" : "general:off")
        })]
      })
    }
    const tD = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      eD = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7708: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => pD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1447),
      xD = FD(1788),
      dD = FD(1349);

    function uD(DD) {
      let {
        textKey: JD,
        allowed: FD
      } = DD;
      const {
        t: kD
      } = (0, UD.I)();
      return (0, dD.jsxs)("li", {
        className: sD()("PolicyListItem", FD ? "Allowed" : "NotAllowed"),
        children: [(0, dD.jsx)(xD.e, {
          name: FD ? "check" : "x"
        }), (0, dD.jsx)("span", {
          children: kD(JD)
        })]
      })
    }

    function pD(DD) {
      let {
        allowed: JD,
        notAllowed: FD
      } = DD;
      return (0, dD.jsxs)("ul", {
        className: "PolicyList",
        children: [JD.map((DD => (0, dD.jsx)(uD, {
          textKey: DD,
          allowed: !0
        }, DD))), FD.map((DD => (0, dD.jsx)(uD, {
          textKey: DD,
          allowed: !1
        }, DD)))]
      })
    }
  },
  7699: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => SD,
      c: () => fD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(84),
      dD = FD(3864),
      uD = FD(1447),
      pD = FD(7679),
      zD = FD(1788),
      jD = FD(1755),
      tD = FD(1862),
      eD = FD(6797),
      yD = FD(7708),
      hD = FD(1349);

    function rD(DD) {
      return (0, xD.createPortal)((0, hD.jsx)(jD.b, {
        ...DD
      }), document.body)
    }
    const GD = dD.N.map((DD => `worldBuilder:publishingPolicy_${DD}`)),
      BD = Object.keys(dD.R).map((DD => `worldBuilder:publishingPolicy_${DD}`));

    function LD(DD) {
      let {
        onScrolledToEnd: JD
      } = DD;
      const FD = (0, kD.useRef)(null),
        {
          after: sD
        } = (0, eD.f)(FD, "y");
      return (0, kD.useEffect)((() => {
        sD || null === JD || void 0 === JD || JD()
      }), [sD, JD]), (0, hD.jsx)("div", {
        ref: FD,
        className: UD()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: sD
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, hD.jsx)(yD.b, {
          allowed: GD,
          notAllowed: BD
        })
      })
    }

    function SD(DD) {
      let {
        onAnswer: JD
      } = DD;
      const [FD, sD] = (0, kD.useState)(!1), [UD, xD] = (0, kD.useState)(!1), dD = (0, kD.useCallback)((() => {
        xD(!0)
      }), []);
      return (0, hD.jsx)(rD, {
        close: () => {
          JD(!1)
        },
        disableExitButton: !0,
        body: (0, hD.jsxs)(jD.g, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !FD,
            onClick: () => {
              JD(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              JD(!1)
            }
          },
          children: [(0, hD.jsx)(LD, {
            onScrolledToEnd: dD
          }), (0, hD.jsx)(pD.g, {
            className: "PublishingPolicyAgree",
            label: UD ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !UD,
            onLabelClick: () => {
              sD(!FD)
            },
            children: (0, hD.jsx)(pD.c, {
              checked: FD,
              setChecked: sD,
              disabled: !UD
            })
          })]
        })
      })
    }

    function fD() {
      const {
        t: DD
      } = (0, uD.I)(), [JD, FD] = (0, kD.useState)(!1);
      return (0, hD.jsxs)(hD.Fragment, {
        children: [(0, hD.jsxs)(tD.X, {
          className: "PublishingPolicyLink",
          onClick: () => {
            FD(!0)
          },
          children: [(0, hD.jsx)(zD.e, {
            name: "shield-halved"
          }), " ", DD("worldBuilder:publishingPolicy")]
        }), JD && (0, hD.jsx)(rD, {
          close: () => {
            FD(!1)
          },
          body: (0, hD.jsx)(jD.g, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, hD.jsx)(LD, {})
          })
        })]
      })
    }
  },
  7673: (DD, JD, FD) => {
    FD.d(JD, {
      j: () => nJ,
      e: () => fJ,
      h: () => SJ,
      l: () => qJ
    });
    var kD = FD(66),
      sD = FD(1748),
      UD = FD(1862),
      xD = FD(2204),
      dD = FD(1447),
      uD = FD(1875),
      pD = FD(1761),
      zD = FD(1788),
      jD = FD(409),
      tD = FD(1319),
      eD = FD.n(tD),
      yD = FD(414),
      hD = FD(6837),
      rD = FD(757),
      GD = FD(7679),
      BD = FD(5051),
      LD = FD(7691),
      SD = FD(1530),
      fD = FD(1349);

    function nD(DD) {
      let {
        icon: JD,
        title: FD,
        disabled: kD,
        children: sD
      } = DD;
      return (0, fD.jsxs)(SD.e, {
        level: 3,
        surface: "control",
        className: eD()("ManageCard", {
          ManageCardDisabled: kD
        }),
        children: [(0, fD.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, fD.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, fD.jsx)(zD.e, {
              name: JD
            })
          }), (0, fD.jsx)("div", {
            children: (0, fD.jsx)("h2", {
              className: "ManageCardTitle",
              children: FD
            })
          })]
        }), (0, fD.jsxs)("div", {
          className: "ManageCardBody",
          children: [sD, kD && (0, fD.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function qD(DD) {
      let {
        label: JD,
        caption: FD,
        children: kD
      } = DD;
      return (0, fD.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, fD.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: JD
        }), kD, FD && (0, fD.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: FD
        })]
      })
    }

    function ID(DD) {
      let {
        label: JD,
        caption: FD,
        disabled: kD,
        children: sD
      } = DD;
      return (0, fD.jsxs)("div", {
        className: eD()("ManageField", {
          ManageFieldDisabled: kD
        }),
        children: [(0, fD.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, fD.jsx)("div", {
            className: "ManageFieldLabel",
            children: JD
          }), (0, fD.jsx)("div", {
            className: "ManageFieldCaption",
            children: FD
          })]
        }), (0, fD.jsx)("div", {
          className: "ManageFieldControl",
          children: sD
        })]
      })
    }

    function cD(DD) {
      var JD, FD;
      let {
        schematicData: kD,
        updateSchematicData: sD,
        publishFormEnabled: UD,
        formEnabled: xD
      } = DD;
      const {
        t: uD
      } = (0, dD.I)(), pD = !UD, zD = {
        tpRequests: {
          isEnabled: () => !kD.disableTpRequests,
          pI: DD => sD("disableTpRequests", !DD)
        },
        spawnProtection: {
          isEnabled: () => !kD.disableSpawnProtection,
          pI: DD => sD("disableSpawnProtection", !DD)
        },
        spawnReset: {
          isEnabled: () => !!kD.enableSpawnReset,
          pI: DD => sD("enableSpawnReset", DD)
        },
        smpMarketplace: {
          isEnabled: () => !!kD.enableSmpMarketplace,
          pI: DD => sD("enableSmpMarketplace", DD)
        },
        survivalGuns: {
          isEnabled: () => !!kD.enableSurvivalGuns,
          pI: DD => sD("enableSurvivalGuns", DD)
        },
        fallDamage: {
          isEnabled: () => !kD.disableFallDamage,
          pI: DD => sD("disableFallDamage", !DD)
        },
        dayNight: {
          isEnabled: () => !!kD.enableDayNight,
          pI: DD => sD("enableDayNight", DD)
        }
      };
      return (0, fD.jsxs)(fD.Fragment, {
        children: [!1 === kD.schematicContainsSpawnBlock && (0, fD.jsx)("div", {
          className: "ManageWarningBanner",
          children: uD("worldBuilder:mustContainSpawnBlock")
        }), (0, fD.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, fD.jsxs)(nD, {
            icon: "globe",
            title: uD("worldBuilder:worldRulesSection"),
            disabled: !xD,
            children: [(0, fD.jsx)(ID, {
              label: uD("classic:defaultGamemode"),
              caption: uD("classic:defaultGamemodeDescription"),
              disabled: pD,
              children: (0, fD.jsx)(BD.e, {
                controlClassName: "ManageDropdown",
                options: hD.D.map((DD => ({
                  value: DD,
                  label: yD.q[DD]
                }))),
                value: kD.defaultGamemode,
                onChange: DD => sD("defaultGamemode", DD.value)
              })
            }), (0, fD.jsx)(ID, {
              label: uD("classic:voidDeathHeight"),
              caption: uD("classic:voidDeathHeightDescription"),
              disabled: pD,
              children: (0, fD.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, fD.jsx)("input", {
                  type: "number",
                  max: rD.I,
                  value: null !== (JD = kD.voidDeathHeight) && void 0 !== JD ? JD : "",
                  onChange: DD => {
                    const JD = parseInt(DD.target.value);
                    sD("voidDeathHeight", JD)
                  }
                }), (0, fD.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: uD("worldBuilder:blocksUnit")
                })]
              })
            }), (0, fD.jsx)(ID, {
              label: uD("classic:worldBorder"),
              caption: uD("classic:worldBorderDescription"),
              disabled: pD,
              children: (0, fD.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, fD.jsx)("input", {
                  type: "number",
                  min: rD.T,
                  max: rD.L,
                  placeholder: uD("worldBuilder:noWorldBorderLimit"),
                  value: null !== (FD = kD.worldBorder) && void 0 !== FD ? FD : "",
                  onChange: DD => {
                    const JD = parseInt(DD.target.value);
                    sD("worldBorder", isNaN(JD) ? null : JD)
                  }
                }), (0, fD.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: uD("worldBuilder:blocksUnit")
                })]
              })
            }), (0, fD.jsx)(ID, {
              label: uD("classic:disableMobs"),
              caption: uD("classic:disableMobsDescription"),
              disabled: pD,
              children: (0, fD.jsx)(GD.j, {
                checked: kD.disableMobs,
                setChecked: DD => sD("disableMobs", DD),
                disabled: pD
              })
            })]
          }), (0, fD.jsxs)(nD, {
            icon: "user-group",
            title: uD("worldBuilder:playerAndLobbySection"),
            disabled: !xD,
            children: [(0, fD.jsx)(ID, {
              label: uD("classic:disableKeepInventory"),
              caption: uD("classic:disableKeepInventoryDescription"),
              disabled: pD,
              children: (0, fD.jsx)(GD.j, {
                checked: kD.disableKeepInventory,
                setChecked: DD => sD("disableKeepInventory", DD),
                disabled: pD
              })
            }), (0, fD.jsx)(ID, {
              label: uD("classic:persistInventory"),
              caption: uD("classic:persistInventoryDescription"),
              disabled: pD,
              children: (0, fD.jsx)(BD.e, {
                controlClassName: "ManageDropdown",
                options: hD.m.map((DD => ({
                  value: DD,
                  label: yD.g[DD]
                }))),
                value: kD.persistInventory,
                onChange: DD => sD("persistInventory", DD.value)
              })
            }), (0, fD.jsx)(ID, {
              label: uD("classic:persistWorld"),
              caption: uD("classic:persistWorldDescription"),
              disabled: pD,
              children: (0, fD.jsx)(GD.j, {
                checked: kD.persistWorld,
                setChecked: DD => sD("persistWorld", DD),
                disabled: pD
              })
            }), (0, fD.jsx)(ID, {
              label: uD("classic:disableLobbySpawn"),
              caption: uD("classic:disableLobbySpawnDescription"),
              disabled: pD,
              children: (0, fD.jsx)(GD.j, {
                checked: kD.disableLobbySpawn,
                setChecked: DD => sD("disableLobbySpawn", DD),
                disabled: pD
              })
            }), (0, fD.jsx)(ID, {
              label: uD("classic:hideLobbyCode"),
              caption: uD("classic:hideLobbyCodeDescription"),
              disabled: pD,
              children: (0, fD.jsx)(GD.j, {
                checked: kD.hideLobbyCode,
                setChecked: DD => sD("hideLobbyCode", DD),
                disabled: pD
              })
            })]
          })]
        }), (0, fD.jsx)(nD, {
          icon: "layer-group",
          title: uD("worldBuilder:pluginsSection"),
          disabled: !xD,
          children: (0, fD.jsx)(LD.e, {
            callbacks: zD,
            disabled: pD,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var CD = FD(7697),
      ZD = FD(2007),
      VD = FD(1927),
      bD = FD(3016),
      TD = FD(1385),
      iD = FD(7660),
      mD = FD(7723),
      KD = FD(6565),
      ED = FD(1870),
      YD = FD(7714),
      MD = FD(7708),
      ND = FD(1558),
      aD = FD(2522),
      RD = FD(708),
      HD = FD(2160);
    const oD = 2048,
      gD = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      vD = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class PD extends Error {}
    class lD extends Error {}
    class OD extends Error {}
    const QD = 50,
      XD = .3;

    function wD(DD, JD) {
      const FD = document.createElement("canvas"),
        {
          width: kD,
          height: sD
        } = function(DD, JD) {
          const FD = Math.min(1, oD / Math.max(DD, JD));
          return {
            width: Math.max(1, Math.round(DD * FD)),
            height: Math.max(1, Math.round(JD * FD))
          }
        }(DD.naturalWidth, DD.naturalHeight);
      FD.width = kD, FD.height = sD;
      const UD = FD.getContext("2d");
      if (!UD) throw new Error(`No 2d context for a ${kD}x${sD} canvas`);
      UD.imageSmoothingQuality = "high", UD.drawImage(DD, 0, 0, kD, sD);
      let xD = .92,
        dD = FD.toDataURL("image/jpeg", xD);
      for (; .75 * dD.length > JD && xD > .05;) xD -= .05, dD = FD.toDataURL("image/jpeg", xD);
      if (!dD.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${kD}x${sD} canvas`);
      return {
        dataUrl: dD,
        finalQuality: xD
      }
    }
    async function WD(DD) {
      const JD = await
      function(DD) {
        return new Promise(((JD, FD) => {
          const kD = new FileReader;
          kD.onload = () => JD(kD.result), kD.onerror = () => {
            var DD;
            return FD(null !== (DD = kD.error) && void 0 !== DD ? DD : new Error("Couldn't read the file"))
          }, kD.readAsDataURL(DD)
        }))
      }(DD), FD = await
      function(DD) {
        return new Promise(((JD, FD) => {
          const kD = new Image;
          kD.onload = () => JD(kD), kD.onerror = () => FD(new OD("Failed to load image")), kD.src = DD
        }))
      }(JD);
      if (0 === FD.naturalWidth || 0 === FD.naturalHeight) throw new OD(`Image has no size (${FD.naturalWidth}x${FD.naturalHeight})`);
      if (FD.naturalHeight > FD.naturalWidth) throw new PD;
      const kD = 1024 * QD,
        {
          dataUrl: sD,
          finalQuality: UD
        } = wD(FD, kD);
      if (Math.ceil(.75 * sD.length) > kD) throw new lD;
      return {
        base64Jpg: sD,
        heavilyCompressed: UD < XD
      }
    }

    function AD(DD) {
      var JD;
      let {
        schematicId: FD,
        hasReadUploadPolicy: sD,
        onPolicyValidationError: uD,
        onThumbnailReady: pD
      } = DD;
      const {
        t: tD
      } = (0, dD.I)(), [yD, hD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(""), [BD, LD] = (0, kD.useState)(""), [SD, nD] = (0, kD.useState)(!0), [qD, ID] = (0, kD.useState)(!1), cD = (0, kD.useRef)(!1), [CD, ZD] = (0, kD.useState)(null), [VD, bD] = (0, kD.useState)(!1), [TD, iD] = (0, kD.useState)(!1), ED = (0, kD.useRef)(0), YD = DD => (ZD(null), bD(!1), hD(null), GD(DD), ++ED.current), {
        getRootProps: MD,
        getInputProps: ND,
        isDragActive: oD
      } = (0, mD.d)({
        accept: {
          "image/*": gD
        },
        multiple: !1,
        onDropRejected: DD => {
          DD.some((DD => DD.errors.some((DD => "file-invalid-type" === DD.code)))) && (YD(""), ZD(tD("feedback:fileTypeImages")))
        },
        onDrop: async DD => {
          if (0 === DD.length) return;
          const JD = DD[0],
            FD = YD(JD.name);
          try {
            const DD = await WD(JD);
            if (FD !== ED.current) return;
            hD(DD), bD(DD.heavilyCompressed)
          } catch (kD) {
            if (FD !== ED.current) return;
            const DD = function(DD, JD) {
              if (DD instanceof PD) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (DD instanceof lD) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (DD instanceof OD) {
                const DD = JD.name.toLowerCase();
                return vD.has(JD.type) || gD.some((JD => DD.endsWith(JD))) ? {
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
            }(kD, JD);
            null !== DD.reportCode && (0, aD.reportClientError)("uncaught", kD, DD.reportCode), ZD(tD(DD.key, DD.params))
          }
        },
        useFsAccessApi: !1
      }), QD = rD.length <= 30 ? rD : `${rD.slice(0,27)}...`, XD = null !== (JD = null === yD || void 0 === yD ? void 0 : yD.base64Jpg) && void 0 !== JD ? JD : null, wD = BD.trim(), AD = wD.length >= jD.i && wD.length <= jD.g, DJ = TD && !yD && !CD, JJ = TD && !AD;
      return (0, fD.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, fD.jsxs)("div", {
          ...MD({
            className: eD()("ThumbnailUploadDropzone", {
              ActiveDrag: oD,
              ValidationError: DJ
            })
          }),
          children: [(0, fD.jsx)("input", {
            ...ND()
          }), !oD && XD ? (0, fD.jsxs)(fD.Fragment, {
            children: [(0, fD.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, fD.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, fD.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, fD.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, fD.jsx)("img", {
                    src: XD,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, fD.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, fD.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, fD.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, fD.jsx)("img", {
                    src: XD,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, fD.jsxs)("div", {
              children: [(0, fD.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: QD
              }), (0, fD.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: tD("thumbnail:preview")
              })]
            })]
          }) : (0, fD.jsxs)(fD.Fragment, {
            children: [(0, fD.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, fD.jsx)(zD.e, {
                name: "image"
              })
            }), (0, fD.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: tD("thumbnail:dragImageHere")
            })]
          })]
        }), DJ && (0, fD.jsx)("div", {
          className: "ThumbnailUploadError",
          children: tD("thumbnail:imageRequired")
        }), (0, fD.jsx)(xD.b, {
          className: eD()("ThumbnailUploadNameInput", {
            ValidationError: JJ
          }),
          placeholderText: tD("thumbnail:thumbnailName"),
          defaultValue: BD,
          onValueChange: DD => {
            LD(DD)
          },
          maxLength: jD.g
        }), JJ && (0, fD.jsx)("div", {
          className: "ThumbnailUploadError",
          children: tD("thumbnail:nameRequired", {
            min: jD.i,
            max: jD.g
          })
        }), (0, fD.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, fD.jsx)(KD.d, {
            checked: SD,
            onChange: DD => {
              nD(DD.target.checked)
            }
          }), tD("thumbnail:setAsThumbnailOnceApproved")]
        }), VD && (0, fD.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: tD("thumbnail:heavyCompressionWarning")
        }), CD && (0, fD.jsx)("div", {
          className: "ThumbnailUploadError",
          children: CD
        }), (0, fD.jsx)(UD.q, {
          disabled: qD,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (iD(!0), !cD.current && yD && AD && sD) {
              cD.current = !0, ID(!0), ZD(null);
              try {
                await pD(yD.base64Jpg, wD, SD ? FD : null)
              } catch (DD) {
                const JD = function(DD) {
                  var JD;
                  if (DD instanceof RD.c && DD.errorMessageForUser) return {
                    key: DD.errorMessageForUser,
                    params: null !== (JD = DD.errorMessageTranslationParams) && void 0 !== JD ? JD : void 0,
                    reportCode: null
                  };
                  const FD = `thumbnail_upload_${(0,HD.j)(DD)}`;
                  return DD instanceof RD.c && 429 === DD.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: FD
                  } : (0, HD.e)(DD) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: FD
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: FD
                  }
                }(DD);
                null !== JD.reportCode && (0, aD.reportClientError)("uncaught", DD, JD.reportCode), ZD(tD(JD.key, JD.params))
              } finally {
                cD.current = !1, ID(!1)
              }
            } else sD || uD()
          },
          children: tD(qD ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const DJ = 2e3;

    function JJ(DD) {
      let {
        schematicId: JD,
        ownedThumbnailCount: FD,
        onClose: sD,
        onThumbnailReady: UD
      } = DD;
      const {
        t: xD
      } = (0, dD.I)(), {
        userContext: pD
      } = (0, TD.b)(), [tD, yD] = (0, kD.useState)(!1), [hD, rD] = (0, kD.useState)(!1), [GD, BD] = (0, kD.useState)(!1), LD = (0, kD.useRef)(), {
        loading: SD,
        eligibility: nD
      } = (0, YD.c)(), qD = (0, YD.f)();
      (0, kD.useEffect)((() => () => {
        clearTimeout(LD.current)
      }), []);
      const ID = [];
      pD.isLoggedIn() || ID.push(xD("thumbnail:mustBeLoggedInToUpload")), FD >= jD.U && ID.push(xD("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: jD.U
      }));
      const cD = null === nD || void 0 === nD ? void 0 : nD.thumbnailUploadWait;
      if (cD && ID.push(qD("accountAge" === cD.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", cD.until)), !tD && ID.length > 0) return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)(ND.c, {
          role: "heading",
          "aria-level": 1,
          children: xD("thumbnail:cannotUploadThumbnail")
        }), (0, fD.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: ID.map((DD => (0, fD.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, fD.jsx)(zD.e, {
              name: "triangle-exclamation"
            }), (0, fD.jsx)("span", {
              children: DD
            })]
          }, DD)))
        })]
      });
      if (SD) return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)(ND.c, {
          role: "heading",
          "aria-level": 1,
          children: xD("thumbnail:uploadThumbnail")
        }), (0, fD.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, fD.jsx)(uD.c, {})
        })]
      });
      return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)(ND.c, {
          role: "heading",
          "aria-level": 1,
          children: xD("thumbnail:uploadThumbnail")
        }), (0, fD.jsxs)("div", {
          className: eD()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: tD
          }),
          children: [tD && (0, fD.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, fD.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, fD.jsx)(zD.e, {
                name: "check"
              }), (0, fD.jsx)(ED.c, {})]
            }), (0, fD.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: xD("thumbnail:thumbnailUploaded")
            })]
          }), (0, fD.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, fD.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, fD.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: xD("thumbnail:chooseImage", {
                  maxSizeKb: QD
                })
              }), (0, fD.jsx)(AD, {
                schematicId: JD,
                hasReadUploadPolicy: hD,
                onPolicyValidationError: () => {
                  BD(!0)
                },
                onThumbnailReady: async (DD, JD, FD) => {
                  await UD(DD, JD, FD), yD(!0), LD.current = setTimeout(sD, DJ)
                }
              })]
            }), (0, fD.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, fD.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: xD("thumbnail:uploadPolicy")
              }), (0, fD.jsx)(MD.b, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, fD.jsxs)("label", {
                className: eD()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: GD && !hD
                }),
                children: [(0, fD.jsx)(KD.d, {
                  checked: hD,
                  onChange: DD => {
                    rD(DD.target.checked)
                  }
                }), xD("thumbnail:agreeToUploadPolicy")]
              }), GD && !hD && (0, fD.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: xD("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }

    function FJ(DD) {
      let {
        imageUrl: JD,
        thumbnailName: FD,
        onClose: kD
      } = DD;
      const {
        t: sD
      } = (0, dD.I)();
      return (0, fD.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, fD.jsx)(ND.c, {
          children: sD("thumbnail:deleteThumbnail")
        }), (0, fD.jsxs)(SD.e, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== JD && (0, fD.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: JD,
            alt: FD
          }), (0, fD.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: FD
          })]
        }), (0, fD.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: sD("thumbnail:deleteThumbnailConfirmation")
        }), (0, fD.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, fD.jsxs)(UD.S, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => kD(!0),
            children: [(0, fD.jsx)(zD.e, {
              name: "trash-can"
            }), " ", sD("general:delete")]
          }), (0, fD.jsx)(UD.l, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => kD(!1),
            children: sD("general:cancel")
          })]
        })]
      })
    }
    var kJ = FD(132);
    const sJ = ["thumbnail:policyFollowGuidelines"],
      UJ = {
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
          policyRows: sJ,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: sJ,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: sJ,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function xJ(DD) {
      let {
        rejectedThumbnails: JD,
        isAcknowledging: FD,
        onAcknowledge: kD
      } = DD;
      const {
        t: sD
      } = (0, dD.I)();
      return (0, fD.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, fD.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: sD("thumbnail:rejectedByModerators")
        }), JD.map((DD => (0, fD.jsx)(dJ, {
          rejected: DD
        }, DD.thumbnail.id))), (0, fD.jsx)(UD.q, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: kD,
          disabled: FD,
          children: FD ? (0, fD.jsx)(uD.c, {}) : sD("thumbnail:gotIt")
        })]
      })
    }

    function dJ(DD) {
      var JD;
      let {
        rejected: {
          thumbnail: FD,
          rejection: kD
        }
      } = DD;
      const {
        t: sD
      } = (0, dD.I)(), UD = null !== (JD = (0, kJ.b)(UJ, kD.policyId)) && void 0 !== JD ? JD : UJ["custom-game-bad-thumbnail"], xD = new Date(kD.at).toLocaleDateString();
      return (0, fD.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, fD.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== FD.preview && (0, fD.jsx)("img", {
            src: FD.preview,
            alt: FD.name
          }), null === FD.preview && (0, fD.jsx)(zD.e, {
            name: "image-slash"
          })]
        }), (0, fD.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, fD.jsx)("div", {
            className: "RejectedThumbnailName",
            children: FD.name
          }), (0, fD.jsx)("div", {
            children: null !== kD.gameName ? sD("thumbnail:rejectedGameAndDate", {
              game: kD.gameName,
              date: xD
            }) : xD
          }), null !== kD.reason && (0, fD.jsx)("div", {
            children: sD("creatorModeration:moderatorNote", {
              reason: kD.reason
            })
          }), UD.policyRows.length > 0 && (0, fD.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: UD.policyRows.map((DD => (0, fD.jsxs)("li", {
              children: [(0, fD.jsx)(zD.e, {
                name: "x"
              }), (0, fD.jsx)("span", {
                children: sD(DD)
              })]
            }, DD)))
          }), (0, fD.jsxs)("div", {
            children: [null !== UD.example && null === kD.reason && `${sD(UD.example)} `, sD(UD.fix)]
          })]
        })]
      })
    }
    var uJ = FD(1455);

    function pJ(DD) {
      return null !== DD.preview ? DD.preview : DD.approved ? `${uJ.clientSideServerUrls.s3Url}/${(0,ZD.c)(DD.id)}` : null
    }

    function zJ(DD) {
      return null !== DD.pendingKey ? {
        pendingKey: DD.pendingKey
      } : {
        thumbnailId: DD.id
      }
    }

    function jJ(DD) {
      var JD, FD;
      let {
        schematicData: xD,
        updateSchematicData: pD,
        publishFormEnabled: jD,
        onClose: tD
      } = DD;
      const {
        t: yD
      } = (0, dD.I)(), {
        userContext: hD,
        isUserContextUpdating: rD
      } = (0, TD.b)(), GD = (0, bD.b)(), [BD, LD] = (0, kD.useState)([]), [nD, qD] = (0, kD.useState)([]), [ID, cD] = (0, kD.useState)(!0), [CD, ZD] = (0, kD.useState)(!1), [mD, KD] = (0, kD.useState)(null !== (JD = xD.customThumbnailId) && void 0 !== JD ? JD : null), [ED, YD] = (0, kD.useState)(null), MD = (0, kD.useRef)(null !== (FD = xD.customThumbnailId) && void 0 !== FD ? FD : null), ND = (0, kD.useRef)(0), aD = (0, kD.useRef)(null), RD = (0, kD.useRef)(null), HD = (0, kD.useRef)(null), oD = (0, kD.useRef)(!1);

      function gD(DD, JD) {
        HD.current && (clearTimeout(HD.current), HD.current = null), YD(DD), null !== DD && JD && (HD.current = setTimeout((() => {
          YD(null), HD.current = null
        }), 5e3))
      }(0, kD.useEffect)((() => () => {
        clearTimeout(RD.current), clearTimeout(HD.current)
      }), []);
      const vD = (0, kD.useCallback)((() => {
        cD(!0), VD.b.getOwnedThumbnails(hD).then((DD => {
          const JD = [],
            FD = [];
          for (const kD of DD.thumbnails) kD.rejection ? JD.push({
            thumbnail: kD,
            rejection: kD.rejection
          }) : FD.push(kD);
          JD.sort(((DD, JD) => JD.rejection.at - DD.rejection.at)), FD.sort(((DD, JD) => {
            const FD = DD.approved ? 1 : 0,
              kD = (JD.approved ? 1 : 0) - FD;
            return 0 !== kD ? kD : JD.lastUpdatedAt - DD.lastUpdatedAt
          })), qD(JD), LD(FD)
        })).catch((DD => {
          console.error("Failed to fetch thumbnails:", DD)
        })).finally((() => {
          cD(!1)
        }))
      }), [hD]);
      async function PD(DD, JD, FD) {
        return VD.b.uploadSchematicThumbnail(hD, DD, JD, FD).then((() => {
          gD({
            text: yD("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), vD()
        }))
      }

      function lD() {
        ND.current = Date.now(), RD.current = null;
        const DD = aD.current;
        aD.current = null, gD({
          text: yD("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), VD.b.setSchematicThumbnail(hD, xD.schematicId, DD).then((() => {
          GD.current && (gD({
            text: yD("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), MD.current = DD, pD("customThumbnailId", DD), pD("customThumbnailBlurhash", void 0), pD("customThumbnailVariants", void 0))
        })).catch((DD => {
          GD.current && (gD({
            text: DD.errorMessageForUser ? yD(DD.errorMessageForUser, DD.errorMessageTranslationParams) : yD("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), KD(MD.current))
        }))
      }

      function OD(DD) {
        KD(DD), aD.current = DD;
        const JD = Date.now() - ND.current;
        JD >= 1e3 ? lD() : (gD({
          text: yD("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), RD.current || (RD.current = setTimeout((() => {
          lD()
        }), 1e3 - JD)))
      }
      return (0, kD.useEffect)((() => {
        !1 === rD && vD()
      }), [rD, vD]), (0, fD.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, fD.jsxs)("div", {
          className: "SectionTitle",
          children: [yD("thumbnail:gameThumbnail"), ED && (0, fD.jsx)("span", {
            className: eD()("ThumbnailActionMsg", `ThumbnailActionMsg--${ED.type}`),
            children: ED.text
          })]
        }), (0, fD.jsxs)(SD.e, {
          level: 2,
          className: "SectionBody",
          children: [nD.length > 0 && (0, fD.jsx)(xJ, {
            rejectedThumbnails: nD,
            isAcknowledging: CD,
            onAcknowledge: async function() {
              ZD(!0);
              const DD = await Promise.allSettled(nD.map((DD => {
                let {
                  thumbnail: JD
                } = DD;
                return VD.b.deleteSchematicThumbnail(hD, zJ(JD))
              })));
              if (!GD.current) return;
              ZD(!1);
              const JD = DD.filter((DD => "rejected" === DD.status));
              JD.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", JD), gD({
                text: yD("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), vD()
            }
          }), (0, fD.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, fD.jsxs)(SD.e, {
              level: 3,
              surface: "raised",
              className: eD()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === mD
              }),
              onClick: () => OD(null),
              children: [(0, fD.jsx)(iD.b, {
                game: {
                  schematicId: xD.schematicId,
                  imageBlurhash: xD.imageBlurhash
                }
              }), (0, fD.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: yD("general:default")
              })]
            }), ID && (0, fD.jsx)(uD.c, {}), BD.map((DD => {
              var JD;
              const FD = pJ(DD);
              return (0, fD.jsxs)(SD.e, {
                level: 3,
                surface: "raised",
                className: eD()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: DD.approved && mD === DD.id,
                  ThumbnailGridItemPending: !DD.approved
                }),
                onClick: () => {
                  DD.approved && OD(DD.id)
                },
                children: [null !== FD && (0, fD.jsx)("img", {
                  src: FD,
                  alt: DD.name
                }), (0, fD.jsx)(UD.S, {
                  className: "ThumbnailDeleteButton",
                  onClick: JD => async function(DD, JD) {
                    DD.stopPropagation();
                    const FD = await sD.NotificationProvider.showCustomPopup({
                        body: DD => (0, fD.jsx)(FJ, {
                          imageUrl: pJ(JD),
                          thumbnailName: JD.name,
                          onClose: JD => {
                            JD && (oD.current = !0), DD()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: tD
                      }).getResult(),
                      kD = oD.current;
                    oD.current = !1, kD && !0 === FD && (GD.current && gD({
                      text: yD("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), VD.b.deleteSchematicThumbnail(hD, zJ(JD)).then((() => {
                      GD.current && (gD({
                        text: yD("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== JD.id && MD.current === JD.id && OD(null), vD())
                    })).catch((DD => {
                      GD.current && gD({
                        text: DD.errorMessageForUser ? yD(DD.errorMessageForUser, DD.errorMessageTranslationParams) : yD("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(JD, DD),
                  children: (0, fD.jsx)(zD.e, {
                    name: "trash-can"
                  })
                }), DD.approved && (0, fD.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: DD.name
                }), !DD.approved && (0, fD.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, fD.jsx)(zD.e, {
                    name: "hourglass-clock"
                  })
                }), !DD.approved && (0, fD.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [DD.name, (0, fD.jsx)("br", {}), yD("thumbnail:pendingApproval")]
                })]
              }, null !== (JD = DD.id) && void 0 !== JD ? JD : DD.pendingKey)
            })), (0, fD.jsxs)("div", {
              className: eD()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !jD
              }),
              onClick: () => {
                jD && function(DD) {
                  let {
                    schematicId: JD,
                    ownedThumbnailCount: FD,
                    onThumbnailReady: kD,
                    onClose: UD
                  } = DD;
                  sD.NotificationProvider.showCustomPopup({
                    body: DD => (0, fD.jsx)(JJ, {
                      schematicId: JD,
                      ownedThumbnailCount: FD,
                      onClose: DD,
                      onThumbnailReady: kD
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: UD,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: xD.schematicId,
                  ownedThumbnailCount: BD.length,
                  onThumbnailReady: PD,
                  onClose: tD
                })
              },
              children: [(0, fD.jsx)(zD.e, {
                name: "plus"
              }), (0, fD.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: yD("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var tJ = FD(3047),
      eJ = FD(7748),
      yJ = FD(7757),
      hJ = FD(7763);

    function rJ(DD) {
      let {
        schematicData: JD,
        setTexturePack: FD,
        initializeTexturePack: sD,
        publishFormEnabled: UD
      } = DD;
      const {
        t: xD
      } = (0, dD.I)(), [uD, pD] = (0, kD.useState)(null), [zD, jD] = (0, kD.useState)(null), [tD, yD] = (0, kD.useState)(!1), hD = (0, bD.b)(), rD = UD && !tD, GD = JD.customTexturePackKey;

      function BD(DD) {
        var JD;
        pD(DD.metaData.id), jD(null !== (JD = DD.metaData.fromFolderName) && void 0 !== JD ? JD : null), (DD.metaData.id !== tJ.p.CUSTOM || DD.metaData.fromFolderName) && FD(DD)
      }
      return (0, kD.useEffect)((() => {
        GD && (yD(!0), (0, eJ.b)(GD).then((DD => {
          var JD;
          hD.current && (DD ? (pD(DD.metaData.id), jD(null !== (JD = DD.metaData.fromFolderName) && void 0 !== JD ? JD : null), sD(DD)) : console.error(`No texture pack at ${GD}`))
        })).catch((DD => {
          console.error("Error fetching texture pack: ", DD)
        })).finally((() => {
          yD(!1)
        })))
      }), [GD, sD, hD]), (0, fD.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, fD.jsx)("div", {
          className: "SectionTitle",
          children: xD("customTexturePack:customTexturePack")
        }), (0, fD.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, fD.jsx)(SD.e, {
            level: 3,
            className: eD()("TexturePack", {
              Selected: null === uD && !tD,
              Disabled: !rD
            }),
            onClick: () => {
              rD && (pD(null), FD(null), jD(null))
            },
            children: (0, fD.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(tJ.p).map((DD => (0, fD.jsx)(yJ.g, {
            id: DD,
            isSelected: DD === uD,
            setSelected: BD,
            disabled: !rD
          }, DD)))]
        }), uD === tJ.p.CUSTOM && (0, fD.jsx)(hJ.d, {
          folderName: zD,
          onTexturePackUpdated: BD,
          disabled: !rD,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var GJ = FD(7795);

    function BJ(DD) {
      var JD;
      let {
        gameCategory: FD,
        setGameCategory: kD,
        disabled: sD
      } = DD;
      const xD = null !== (JD = (0, yD.jb)(FD)) && void 0 !== JD ? JD : "other";
      return (0, fD.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, fD.jsx)(GD.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: sD,
          children: (0, fD.jsx)(BD.e, {
            options: yD.Y.map((DD => ({
              value: DD,
              label: yD.W[DD]
            }))),
            value: xD,
            onChange: DD => {
              DD.value !== xD && kD(yD.U[DD.value][0])
            }
          })
        }), (0, fD.jsx)(GD.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: sD,
          children: (0, fD.jsx)(SD.e, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: yD.U[xD].map((DD => (0, fD.jsx)(UD.X, {
              active: DD === FD,
              onClick: () => {
                kD(DD)
              },
              children: (0, yD.fb)(DD)
            }, DD)))
          })
        })]
      })
    }
    var LJ = FD(7699);

    function SJ(DD) {
      let {
        editor: JD,
        onClose: FD
      } = DD;
      const {
        t: kD
      } = (0, dD.I)(), {
        schematicData: sD,
        updateSchematicData: UD,
        publishFormEnabled: uD,
        formEnabled: pD
      } = JD;
      return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsxs)(nD, {
          icon: "pen-to-square",
          title: kD("worldBuilder:basicsSection"),
          disabled: !pD,
          children: [(0, fD.jsx)(qD, {
            label: kD("general:name"),
            caption: kD("worldBuilder:schematicNameTagsHint"),
            children: (0, fD.jsx)(xD.b, {
              className: "SchematicPageName",
              defaultValue: sD.name,
              onValueChange: DD => UD("name", DD),
              placeholderText: kD("worldBuilder:schematicNamePlaceholder"),
              maxLength: jD.hb
            })
          }), (0, fD.jsx)(qD, {
            label: kD("general:description"),
            children: (0, fD.jsx)(xD.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: sD.description,
              onValueChange: DD => UD("description", DD),
              placeholderText: kD("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: jD.gb
            })
          }), (0, fD.jsx)(BJ, {
            gameCategory: sD.gameCategory,
            setGameCategory: DD => UD("gameCategory", DD),
            disabled: !uD
          }), !0 === sD.gamePublished && (0, fD.jsx)(jJ, {
            schematicData: sD,
            updateSchematicData: UD,
            publishFormEnabled: uD,
            onClose: function() {
              null === FD || void 0 === FD || FD()
            }
          }), (0, fD.jsx)(LJ.c, {})]
        }), (0, fD.jsx)(cD, {
          schematicData: sD,
          updateSchematicData: UD,
          publishFormEnabled: uD,
          formEnabled: pD
        }), !0 === sD.gamePublished && (0, fD.jsx)(nD, {
          icon: "palette",
          title: kD("worldBuilder:texturePackSection"),
          disabled: !pD,
          children: (0, fD.jsx)(rJ, {
            schematicData: sD,
            setTexturePack: JD.setTexturePack,
            initializeTexturePack: JD.initializeTexturePack,
            publishFormEnabled: uD
          })
        })]
      })
    }

    function fJ(DD) {
      let {
        editor: JD
      } = DD;
      const {
        t: FD
      } = (0, dD.I)(), {
        schematicData: kD,
        formEnabled: sD,
        hasUnsavedChanges: xD,
        publishSuspendedUntil: jD
      } = JD, tD = (0, YD.i)(), eD = !0 === kD.gamePublished ? jD : null, yD = sD && xD && null === eD;
      return (0, fD.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== eD && (0, fD.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: tD(eD)
        }), sD && xD && null === eD && (0, fD.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, fD.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), FD("worldBuilder:unsavedChanges")]
        }), (0, fD.jsx)(pD.f, {
          tooltipInner: (0, fD.jsx)("div", {
            className: "SaveButtonTooltip",
            children: FD(sD && !xD ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, fD.jsxs)(UD.h, {
            className: "SaveChangesButton",
            onClick: () => JD.saveSchematic(kD.gamePublished),
            disabled: !yD,
            children: [(0, fD.jsxs)("span", {
              className: sD ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, fD.jsx)(zD.e, {
                name: "wrench"
              }), " ", FD("worldBuilder:saveChanges")]
            }), !sD && (0, fD.jsx)(uD.c, {})]
          })
        })]
      })
    }

    function nJ(DD) {
      let {
        schematic: JD,
        onSchematicUpdate: FD,
        onClose: sD,
        inSourceWorld: xD,
        presetGameCategory: uD
      } = DD;
      const {
        t: pD
      } = (0, dD.I)();

      function zD() {
        null === sD || void 0 === sD || sD()
      }
      const jD = (0, GJ.b)(JD, {
        onNavigateAway: zD,
        inSourceWorld: xD,
        presetGameCategory: uD
      });
      return (0, kD.useEffect)((() => {
        null === FD || void 0 === FD || FD(jD.schematicData)
      }), [jD.schematicData, FD]), (0, fD.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, fD.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, fD.jsx)(UD.e, {
            onClick: zD,
            children: pD("worldBuilder:back")
          }), (0, fD.jsx)(nD, {
            icon: "rocket-launch",
            title: pD("worldBuilder:actionsSection"),
            disabled: !jD.formEnabled,
            children: (0, fD.jsx)(CD.c, {
              editor: jD
            })
          }), (0, fD.jsx)(SJ, {
            editor: jD,
            onClose: zD
          })]
        }), (0, fD.jsx)(fJ, {
          editor: jD
        })]
      })
    }

    function qJ(DD) {
      let {
        schematic: JD,
        onSchematicUpdate: FD,
        onClose: kD,
        inSourceWorld: UD,
        presetGameCategory: xD
      } = DD;
      sD.NotificationProvider.showCustomPopup({
        body: DD => (0, fD.jsx)(nJ, {
          schematic: JD,
          onSchematicUpdate: FD,
          onClose: DD,
          inSourceWorld: UD,
          presetGameCategory: xD
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kD,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7697: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => rD
    });
    var kD = FD(66),
      sD = FD(84),
      UD = FD(1319),
      xD = FD.n(UD),
      dD = FD(1447),
      uD = FD(1788),
      pD = FD(1862),
      zD = FD(1761),
      jD = FD(1875),
      tD = FD(7699),
      eD = FD(1755),
      yD = FD(7714),
      hD = FD(1349);

    function rD(DD) {
      let {
        editor: JD,
        className: FD,
        publishRefusal: UD = null
      } = DD;
      const {
        t: rD
      } = (0, dD.I)(), {
        schematicData: GD,
        formEnabled: BD,
        publishFormEnabled: LD,
        publishSuspendedUntil: SD
      } = JD, fD = !BD || !LD, nD = (0, yD.i)(), [qD, ID] = (0, kD.useState)(!1), cD = () => {
        ID(!1)
      };
      return (0, hD.jsxs)("div", {
        className: xD()("PublishButtonContainer", FD),
        children: [JD.canEditSourceWorld && (0, hD.jsxs)(pD.h, {
          onClick: JD.editSourceWorld,
          disabled: !BD,
          children: [(0, hD.jsx)(uD.e, {
            name: "edit"
          }), " ", rD("worldBuilder:editSourceWorld")]
        }), !GD.gamePublished && (0, hD.jsx)(zD.f, {
          tooltipInner: (0, hD.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== UD && void 0 !== UD ? UD : rD("worldBuilder:publishAsGameDescription")
          }),
          children: (0, hD.jsxs)(pD.q, {
            onClick: () => {
              if (!0 !== GD.isStarterAutoExport) return JD.saveSchematic(!0);
              ID(!0)
            },
            disabled: fD || null !== UD || null !== SD,
            children: [(0, hD.jsx)(uD.e, {
              name: "rocket-launch"
            }), " ", rD("worldBuilder:publishAsGame"), " ", (0, hD.jsx)(uD.e, {
              name: "info-circle"
            })]
          })
        }), !0 === GD.gamePublished && (0, hD.jsxs)(hD.Fragment, {
          children: [(0, hD.jsx)(zD.f, {
            tooltipInner: (0, hD.jsx)("div", {
              className: "PublishButtonTooltip",
              children: rD("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, hD.jsxs)(pD.S, {
              onClick: JD.unpublishSchematic,
              disabled: fD,
              children: [(0, hD.jsx)(uD.e, {
                name: "rocket-launch"
              }), " ", rD("worldBuilder:unpublishAsGame"), " ", (0, hD.jsx)(uD.e, {
                name: "info-circle"
              })]
            })
          }), (0, hD.jsxs)(pD.h, {
            onClick: JD.playGame,
            disabled: fD,
            children: [(0, hD.jsx)(uD.e, {
              name: "joystick"
            }), " ", rD("general:playGame")]
          })]
        }), !BD && (0, hD.jsx)(jD.c, {
          loaderType: "Secondary"
        }), !GD.gamePublished && null !== SD && (0, hD.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: nD(SD)
        }), JD.askingPublishingPolicy && (0, hD.jsx)(tD.b, {
          onAnswer: JD.answerPublishingPolicy
        }), qD && (0, sD.createPortal)((0, hD.jsx)(eD.b, {
          close: cD,
          disableExitButton: !0,
          body: (0, hD.jsx)(eD.g, {
            title: "worldBuilder:exportBeforePublish",
            confirm: {
              text: "general:ok",
              onClick: cD
            }
          })
        }), document.body)]
      })
    }
  },
  7748: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      d: () => UD
    });
    var kD = FD(1455),
      sD = FD(1927);
    async function UD(DD, JD) {
      try {
        return await sD.b.getGame(DD, JD, !0)
      } catch (FD) {
        if ((0, sD.e)(FD)) throw FD;
        return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
      }
    }
    async function xD(DD) {
      const JD = await fetch(`${kD.clientSideServerUrls.s3Url}/${DD}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === JD.status || 403 === JD.status) return null;
      if (!JD.ok) throw new Error(`Failed to download the texture pack (${JD.status})`);
      return await JD.json()
    }
  },
  7714: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      f: () => uD,
      i: () => pD
    });
    var kD = FD(66),
      sD = FD(1927),
      UD = FD(1447),
      xD = FD(1385);

    function dD() {
      let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: JD
      } = (0, xD.b)(), [FD, UD] = (0, kD.useState)((() => ({
        loading: DD && JD.isLoggedIn(),
        eligibility: null
      })));
      if ((0, kD.useEffect)((() => {
          if (!DD || !JD.isLoggedIn()) return void UD({
            loading: !1,
            eligibility: null
          });
          let FD = !1;
          return sD.b.getCreatorEligibility(JD).then((DD => {
            FD || UD({
              loading: !1,
              eligibility: DD
            })
          })).catch((DD => {
            console.warn("Failed to load creator eligibility", DD), FD || UD({
              loading: !1,
              eligibility: null
            })
          })), () => {
            FD = !0
          }
        }), [JD, DD]), null === FD.eligibility) return FD;
      const dD = Date.now(),
        {
          thumbnailUploadWait: uD,
          publishSuspendedUntil: pD
        } = FD.eligibility;
      return {
        loading: FD.loading,
        eligibility: {
          thumbnailUploadWait: null !== uD && uD.until > dD ? uD : null,
          publishSuspendedUntil: null !== pD && pD > dD ? pD : null
        }
      }
    }

    function uD() {
      const {
        t: DD,
        selectedLanguage: JD
      } = (0, UD.I)();
      return (FD, kD) => DD(FD, {
        date: (0, UD.i)(JD.code, FD, kD, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function pD() {
      const {
        t: DD,
        selectedLanguage: JD
      } = (0, UD.I)();
      return FD => {
        const kD = "worldBuilder:publishSuspended";
        return DD(kD, {
          date: (0, UD.i)(JD.code, kD, FD, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7795: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => LD
    });
    var kD = FD(66),
      sD = FD(123),
      UD = FD(734),
      xD = FD(708),
      dD = FD(3864),
      uD = FD(1972),
      pD = FD(18),
      zD = FD(2711),
      jD = FD(1927),
      tD = FD(3095),
      eD = FD(1748),
      yD = FD(2114),
      hD = FD(1385),
      rD = FD(1942),
      GD = FD(7714);

    function BD(DD, JD) {
      return {
        schematicId: DD.schematicId,
        name: DD.name,
        description: DD.description,
        gamePublished: JD,
        gameCategory: DD.gameCategory,
        defaultGamemode: DD.defaultGamemode,
        voidDeathHeight: DD.voidDeathHeight,
        disableKeepInventory: DD.disableKeepInventory,
        disableTpRequests: DD.disableTpRequests,
        disableLobbySpawn: DD.disableLobbySpawn,
        disableMobs: DD.disableMobs,
        disableSpawnProtection: DD.disableSpawnProtection,
        disableFallDamage: DD.disableFallDamage,
        worldBorder: DD.worldBorder,
        hideLobbyCode: DD.hideLobbyCode,
        enableSmpMarketplace: DD.enableSmpMarketplace,
        enableSurvivalGuns: DD.enableSurvivalGuns,
        enableSpawnReset: DD.enableSpawnReset,
        enableDayNight: DD.enableDayNight,
        persistWorld: DD.persistWorld,
        persistInventory: DD.persistInventory
      }
    }

    function LD(DD) {
      var JD, FD;
      let {
        onNavigateAway: LD,
        inSourceWorld: SD = !1,
        canManage: fD = !0,
        presetGameCategory: nD = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: qD
      } = (0, hD.b)(), ID = (0, rD.useNavigatePreserveSearch)(), [cD, CD] = (0, kD.useState)({
        ...DD,
        gameCategory: null !== nD && void 0 !== nD ? nD : DD.gameCategory
      }), [ZD, VD] = (0, kD.useState)("Enter"), [bD, TD] = (0, kD.useState)(void 0), [iD, mD] = (0, kD.useState)(!1), KD = (0, kD.useRef)(BD(DD, DD.gamePublished)), ED = (0, kD.useRef)(void 0), YD = "Enter" === ZD, MD = null !== (JD = null === (FD = (0, GD.c)(fD).eligibility) || void 0 === FD ? void 0 : FD.publishSuspendedUntil) && void 0 !== JD ? JD : null, ND = qD.playerHasRank("developer") || qD.playerHasRank("admin") || "Enter" === ZD && !1 !== cD.schematicContainsSpawnBlock, aD = void 0 !== bD && bD !== ED.current || JSON.stringify(BD(cD, cD.gamePublished)) !== JSON.stringify(KD.current);

      function RD(DD, JD) {
        CD((FD => ({
          ...FD,
          [DD]: JD
        })))
      }
      const HD = (0, kD.useCallback)((DD => {
        ED.current = DD, TD(DD)
      }), []);

      function oD() {
        return (0, uD.t)((0, UD.D)(cD.schematicId), cD)
      }

      function gD(DD, JD) {
        VD("Loading");
        const FD = BD(cD, DD),
          kD = bD !== ED.current ? bD : void 0;
        jD.b.updateSchematic(qD, FD, kD, JD).then((JD => {
          let {
            customTexturePackKey: kD
          } = JD;
          VD("Success"), RD("customTexturePackKey", kD), KD.current = FD, ED.current = void 0, TD(void 0), !DD || cD.gamePublished || LD || yD.h.showGamePublished(cD.name, oD()), setTimeout((() => {
            RD("gamePublished", DD), VD("Enter")
          }), 1e3)
        })).catch((DD => {
          if (DD instanceof xD.c && DD.errorMessageForUser === dD.T && void 0 === JD) return VD("Enter"), void mD(!0);
          var FD;
          (console.error("Failed to save schematic:", DD), VD("Error"), DD instanceof xD.c && DD.errorMessageForUser) && eD.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: DD.errorMessageForUser,
            textOpts: {
              subtitle: null !== (FD = DD.errorMessageTranslationParams) && void 0 !== FD ? FD : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            VD("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: cD,
        updateSchematicData: RD,
        setTexturePack: TD,
        initializeTexturePack: HD,
        updateState: ZD,
        formEnabled: YD,
        publishFormEnabled: ND,
        hasUnsavedChanges: aD,
        publishSuspendedUntil: MD,
        canEditSourceWorld: !SD,
        saveSchematic: gD,
        unpublishSchematic: function() {
          eD.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((DD => {
            !0 === DD && gD(!1)
          }))
        },
        askingPublishingPolicy: iD,
        answerPublishingPolicy: function(DD) {
          mD(!1), DD && gD(!0, dD.V)
        },
        editSourceWorld: function() {
          VD("Loading"), tD.d.getSourceWorld(cD.schematicId).then((DD => {
            zD.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, pD.m)("other"), ID((0, sD.c)("classic", DD)), null === LD || void 0 === LD || LD()
          })).catch((DD => {
            console.error("Failed to get source world:", DD), VD("Error"), setTimeout((() => {
              VD("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          zD.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), ID(oD()), null === LD || void 0 === LD || LD()
        }
      }
    }
  },
  7683: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);