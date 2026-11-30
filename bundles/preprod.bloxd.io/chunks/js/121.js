export const id = 121;
export const ids = [121];
export const modules = {
  6083: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => cC,
      g: () => bC,
      h: () => hC
    });
    lC(6087);
    var oC = lC(1312),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(1621),
      KC = (lC(81), lC(5380)),
      LC = lC(1581),
      vC = lC(1431);

    function bC(CC) {
      let {
        children: DC,
        label: lC,
        className: aC,
        circleInfoText: KC,
        disabled: bC,
        onLabelClick: cC
      } = CC;
      const {
        t: hC
      } = (0, oC.E)(), kC = (0, vC.jsxs)("div", {
        className: PC()("Label", {
          ClickableLabel: void 0 !== cC
        }),
        onClick: cC,
        children: [hC(lC), KC && (0, vC.jsx)(LC.b, {
          name: "circle-info"
        })]
      });
      return (0, vC.jsxs)("div", {
        className: PC()("LabeledInput", {
          [aC]: aC,
          DisabledLabelInput: bC
        }),
        children: [KC && (0, vC.jsx)(AC.f, {
          tooltipInner: (0, vC.jsx)("div", {
            className: "LabeledInputTooltip",
            children: hC(KC)
          }),
          children: kC
        }), !KC && kC, DC]
      })
    }

    function cC(CC) {
      let {
        checked: DC,
        setChecked: lC,
        disabled: oC = !1
      } = CC;
      return (0, vC.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": oC || void 0,
        onClick: CC => {
          oC || lC(!DC)
        },
        children: (0, vC.jsx)(KC.c, {
          checked: DC,
          onChange: CC => {
            lC(CC.target.checked)
          },
          disabled: oC
        })
      })
    }

    function hC(CC) {
      let {
        checked: DC,
        setChecked: lC,
        disabled: oC
      } = CC;
      return (0, vC.jsx)("div", {
        className: PC()("SwitchContainer", {
          SwitchContainerDisabled: oC
        }),
        onClick: () => {
          oC || lC(!DC)
        },
        children: (0, vC.jsx)(KC.c, {
          className: "SwitchCheckbox",
          checked: DC,
          onChange: CC => {
            lC(CC.target.checked)
          },
          disabled: !!oC
        })
      })
    }
  },
  6092: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(5671),
      AC = lC(1312),
      KC = lC(1431);
    const LC = [...PC.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function vC(CC) {
      const {
        disabled: DC,
        hideWrapper: lC
      } = CC, {
        t: oC
      } = (0, AC.E)(), vC = CC.advancedMode ? LC.map((DC => [DC, CC.callbacks[DC]])) : PC.l.map((DC => [DC, CC.callbacks[DC]])), cC = (0, KC.jsx)("div", {
        className: aC()("PluginsGrid", {
          SectionBody: !lC
        }),
        children: vC.map((CC => {
          let [lC, oC] = CC;
          return (0, KC.jsx)(bC, {
            plugin: lC,
            callbacks: oC,
            disabled: DC
          }, lC)
        }))
      });
      return lC ? cC : (0, KC.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, KC.jsx)("div", {
          className: "SectionTitle",
          children: oC("worldBuilder:pluginsSection")
        }), cC]
      })
    }

    function bC(CC) {
      let {
        plugin: DC,
        callbacks: {
          isEnabled: lC,
          fn: oC
        },
        disabled: PC
      } = CC;
      const {
        t: LC
      } = (0, AC.E)(), vC = lC();
      return (0, KC.jsxs)("div", {
        className: aC()("PluginCard", {
          PluginCardEnabled: vC,
          PluginCardDisabledForm: PC
        }),
        "data-pad-focusable": !0,
        "aria-disabled": PC || void 0,
        onClick: () => {
          PC || oC(!vC)
        },
        children: [(0, KC.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, KC.jsx)("img", {
            src: `/textures/games/classic/customGames/${DC}.png`,
            alt: DC
          })
        }), (0, KC.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, KC.jsx)("div", {
            className: "PluginCardTitle",
            children: LC(cC[DC])
          }), (0, KC.jsx)("div", {
            className: "PluginCardDescription",
            children: LC(hC[DC])
          })]
        }), (0, KC.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: LC(vC ? "general:on" : "general:off")
        })]
      })
    }
    const cC = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      hC = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6114: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => vC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(1312),
      AC = lC(1581),
      KC = lC(1431);

    function LC(CC) {
      let {
        textKey: DC,
        allowed: lC
      } = CC;
      const {
        t: oC
      } = (0, PC.E)();
      return (0, KC.jsxs)("li", {
        className: aC()("PolicyListItem", lC ? "Allowed" : "NotAllowed"),
        children: [(0, KC.jsx)(AC.b, {
          name: lC ? "check" : "x"
        }), (0, KC.jsx)("span", {
          children: oC(DC)
        })]
      })
    }

    function vC(CC) {
      let {
        allowed: DC,
        notAllowed: lC
      } = CC;
      return (0, KC.jsxs)("ul", {
        className: "PolicyList",
        children: [DC.map((CC => (0, KC.jsx)(LC, {
          textKey: CC,
          allowed: !0
        }, CC))), lC.map((CC => (0, KC.jsx)(LC, {
          textKey: CC,
          allowed: !1
        }, CC)))]
      })
    }
  },
  6107: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => EC,
      d: () => xC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(100),
      KC = lC(3185),
      LC = lC(1312),
      vC = lC(6083),
      bC = lC(1581),
      cC = lC(1615),
      hC = lC(1700),
      kC = lC(5633),
      QC = lC(6114),
      rC = lC(1431);

    function yC(CC) {
      return (0, AC.createPortal)((0, rC.jsx)(cC.b, {
        ...CC
      }), document.body)
    }
    const iC = KC.D.map((CC => `worldBuilder:publishingPolicy_${CC}`)),
      XC = Object.keys(KC.E).map((CC => `worldBuilder:publishingPolicy_${CC}`));

    function RC(CC) {
      let {
        onScrolledToEnd: DC
      } = CC;
      const lC = (0, oC.useRef)(null),
        {
          after: aC
        } = (0, kC.e)(lC, "y");
      return (0, oC.useEffect)((() => {
        aC || null === DC || void 0 === DC || DC()
      }), [aC, DC]), (0, rC.jsx)("div", {
        ref: lC,
        className: PC()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: aC
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, rC.jsx)(QC.d, {
          allowed: iC,
          notAllowed: XC
        })
      })
    }

    function EC(CC) {
      let {
        onAnswer: DC
      } = CC;
      const [lC, aC] = (0, oC.useState)(!1), [PC, AC] = (0, oC.useState)(!1), KC = (0, oC.useCallback)((() => {
        AC(!0)
      }), []);
      return (0, rC.jsx)(yC, {
        close: () => {
          DC(!1)
        },
        disableExitButton: !0,
        body: (0, rC.jsxs)(cC.h, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !lC,
            onClick: () => {
              DC(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              DC(!1)
            }
          },
          children: [(0, rC.jsx)(RC, {
            onScrolledToEnd: KC
          }), (0, rC.jsx)(vC.g, {
            className: "PublishingPolicyAgree",
            label: PC ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !PC,
            onLabelClick: () => {
              aC(!lC)
            },
            children: (0, rC.jsx)(vC.c, {
              checked: lC,
              setChecked: aC,
              disabled: !PC
            })
          })]
        })
      })
    }

    function xC() {
      const {
        t: CC
      } = (0, LC.E)(), [DC, lC] = (0, oC.useState)(!1);
      return (0, rC.jsxs)(rC.Fragment, {
        children: [(0, rC.jsxs)(hC.P, {
          className: "PublishingPolicyLink",
          onClick: () => {
            lC(!0)
          },
          children: [(0, rC.jsx)(bC.b, {
            name: "shield-halved"
          }), " ", CC("worldBuilder:publishingPolicy")]
        }), DC && (0, rC.jsx)(yC, {
          close: () => {
            lC(!1)
          },
          body: (0, rC.jsx)(cC.h, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, rC.jsx)(RC, {})
          })
        })]
      })
    }
  },
  6075: (CC, DC, lC) => {
    lC.d(DC, {
      h: () => cD,
      d: () => bD,
      g: () => vD,
      k: () => hD
    });
    var oC = lC(81),
      aC = lC(1607),
      PC = lC(1700),
      AC = lC(1929),
      KC = lC(1312),
      LC = lC(1572),
      vC = lC(1621),
      bC = lC(1581),
      cC = lC(1355),
      hC = lC(1214),
      kC = lC.n(hC),
      QC = lC(368),
      rC = lC(5671),
      yC = lC(1370),
      iC = lC(6083),
      XC = lC(4563),
      RC = lC(6092),
      EC = lC(1431);

    function xC(CC) {
      let {
        icon: DC,
        title: lC,
        disabled: oC,
        children: aC
      } = CC;
      return (0, EC.jsxs)("div", {
        className: kC()("ManageCard", {
          ManageCardDisabled: oC
        }),
        children: [(0, EC.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, EC.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, EC.jsx)(bC.b, {
              name: DC
            })
          }), (0, EC.jsx)("div", {
            children: (0, EC.jsx)("h2", {
              className: "ManageCardTitle",
              children: lC
            })
          })]
        }), (0, EC.jsxs)("div", {
          className: "ManageCardBody",
          children: [aC, oC && (0, EC.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function nC(CC) {
      let {
        label: DC,
        caption: lC,
        children: oC
      } = CC;
      return (0, EC.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, EC.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: DC
        }), oC, lC && (0, EC.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: lC
        })]
      })
    }

    function wC(CC) {
      let {
        label: DC,
        caption: lC,
        disabled: oC,
        children: aC
      } = CC;
      return (0, EC.jsxs)("div", {
        className: kC()("ManageField", {
          ManageFieldDisabled: oC
        }),
        children: [(0, EC.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, EC.jsx)("div", {
            className: "ManageFieldLabel",
            children: DC
          }), (0, EC.jsx)("div", {
            className: "ManageFieldCaption",
            children: lC
          })]
        }), (0, EC.jsx)("div", {
          className: "ManageFieldControl",
          children: aC
        })]
      })
    }

    function uC(CC) {
      var DC, lC;
      let {
        schematicData: oC,
        updateSchematicData: aC,
        publishFormEnabled: PC,
        formEnabled: AC
      } = CC;
      const {
        t: LC
      } = (0, KC.E)(), vC = !PC, bC = {
        tpRequests: {
          isEnabled: () => !oC.disableTpRequests,
          fn: CC => aC("disableTpRequests", !CC)
        },
        spawnProtection: {
          isEnabled: () => !oC.disableSpawnProtection,
          fn: CC => aC("disableSpawnProtection", !CC)
        },
        spawnReset: {
          isEnabled: () => !!oC.enableSpawnReset,
          fn: CC => aC("enableSpawnReset", CC)
        },
        smpMarketplace: {
          isEnabled: () => !!oC.enableSmpMarketplace,
          fn: CC => aC("enableSmpMarketplace", CC)
        },
        survivalGuns: {
          isEnabled: () => !!oC.enableSurvivalGuns,
          fn: CC => aC("enableSurvivalGuns", CC)
        },
        fallDamage: {
          isEnabled: () => !oC.disableFallDamage,
          fn: CC => aC("disableFallDamage", !CC)
        },
        dayNight: {
          isEnabled: () => !!oC.enableDayNight,
          fn: CC => aC("enableDayNight", CC)
        }
      };
      return (0, EC.jsxs)(EC.Fragment, {
        children: [!1 === oC.schematicContainsSpawnBlock && (0, EC.jsx)("div", {
          className: "ManageWarningBanner",
          children: LC("worldBuilder:mustContainSpawnBlock")
        }), (0, EC.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, EC.jsxs)(xC, {
            icon: "globe",
            title: LC("worldBuilder:worldRulesSection"),
            disabled: !AC,
            children: [(0, EC.jsx)(wC, {
              label: LC("classic:defaultGamemode"),
              caption: LC("classic:defaultGamemodeDescription"),
              disabled: vC,
              children: (0, EC.jsx)(XC.b, {
                controlClassName: "ManageDropdown",
                options: rC.H.map((CC => ({
                  value: CC,
                  label: QC.s[CC]
                }))),
                value: oC.defaultGamemode,
                onChange: CC => aC("defaultGamemode", CC.value)
              })
            }), (0, EC.jsx)(wC, {
              label: LC("classic:voidDeathHeight"),
              caption: LC("classic:voidDeathHeightDescription"),
              disabled: vC,
              children: (0, EC.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, EC.jsx)("input", {
                  type: "number",
                  max: yC.H,
                  value: null !== (DC = oC.voidDeathHeight) && void 0 !== DC ? DC : "",
                  onChange: CC => {
                    const DC = parseInt(CC.target.value);
                    aC("voidDeathHeight", DC)
                  }
                }), (0, EC.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: LC("worldBuilder:blocksUnit")
                })]
              })
            }), (0, EC.jsx)(wC, {
              label: LC("classic:worldBorder"),
              caption: LC("classic:worldBorderDescription"),
              disabled: vC,
              children: (0, EC.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, EC.jsx)("input", {
                  type: "number",
                  min: yC.O,
                  max: yC.I,
                  placeholder: LC("worldBuilder:noWorldBorderLimit"),
                  value: null !== (lC = oC.worldBorder) && void 0 !== lC ? lC : "",
                  onChange: CC => {
                    const DC = parseInt(CC.target.value);
                    aC("worldBorder", isNaN(DC) ? null : DC)
                  }
                }), (0, EC.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: LC("worldBuilder:blocksUnit")
                })]
              })
            }), (0, EC.jsx)(wC, {
              label: LC("classic:disableMobs"),
              caption: LC("classic:disableMobsDescription"),
              disabled: vC,
              children: (0, EC.jsx)(iC.h, {
                checked: oC.disableMobs,
                setChecked: CC => aC("disableMobs", CC),
                disabled: vC
              })
            })]
          }), (0, EC.jsxs)(xC, {
            icon: "user-group",
            title: LC("worldBuilder:playerAndLobbySection"),
            disabled: !AC,
            children: [(0, EC.jsx)(wC, {
              label: LC("classic:disableKeepInventory"),
              caption: LC("classic:disableKeepInventoryDescription"),
              disabled: vC,
              children: (0, EC.jsx)(iC.h, {
                checked: oC.disableKeepInventory,
                setChecked: CC => aC("disableKeepInventory", CC),
                disabled: vC
              })
            }), (0, EC.jsx)(wC, {
              label: LC("classic:persistInventory"),
              caption: LC("classic:persistInventoryDescription"),
              disabled: vC,
              children: (0, EC.jsx)(XC.b, {
                controlClassName: "ManageDropdown",
                options: rC.m.map((CC => ({
                  value: CC,
                  label: QC.i[CC]
                }))),
                value: oC.persistInventory,
                onChange: CC => aC("persistInventory", CC.value)
              })
            }), (0, EC.jsx)(wC, {
              label: LC("classic:persistWorld"),
              caption: LC("classic:persistWorldDescription"),
              disabled: vC,
              children: (0, EC.jsx)(iC.h, {
                checked: oC.persistWorld,
                setChecked: CC => aC("persistWorld", CC),
                disabled: vC
              })
            }), (0, EC.jsx)(wC, {
              label: LC("classic:disableLobbySpawn"),
              caption: LC("classic:disableLobbySpawnDescription"),
              disabled: vC,
              children: (0, EC.jsx)(iC.h, {
                checked: oC.disableLobbySpawn,
                setChecked: CC => aC("disableLobbySpawn", CC),
                disabled: vC
              })
            }), (0, EC.jsx)(wC, {
              label: LC("classic:hideLobbyCode"),
              caption: LC("classic:hideLobbyCodeDescription"),
              disabled: vC,
              children: (0, EC.jsx)(iC.h, {
                checked: oC.hideLobbyCode,
                setChecked: CC => aC("hideLobbyCode", CC),
                disabled: vC
              })
            })]
          })]
        }), (0, EC.jsx)(xC, {
          icon: "layer-group",
          title: LC("worldBuilder:pluginsSection"),
          disabled: !AC,
          children: (0, EC.jsx)(RC.c, {
            callbacks: bC,
            disabled: vC,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var jC = lC(6101),
      SC = lC(1835),
      BC = lC(1750),
      sC = lC(5021),
      ZC = lC(1228),
      UC = lC(6051),
      TC = lC(6126),
      dC = lC(1708),
      MC = lC(6120),
      IC = lC(6114);
    const eC = 50,
      qC = .3;
    async function tC(CC) {
      const DC = await
      function(CC) {
        return new Promise(((DC, lC) => {
          const oC = new FileReader;
          oC.onload = () => DC(oC.result), oC.onerror = lC, oC.readAsDataURL(CC)
        }))
      }(CC), lC = await
      function(CC) {
        return new Promise(((DC, lC) => {
          const oC = new Image;
          oC.onload = () => DC(oC), oC.onerror = () => lC(new Error("Failed to load image")), oC.src = CC
        }))
      }(DC);
      if (lC.naturalHeight > lC.naturalWidth) throw new FC;
      const oC = 1024 * eC,
        {
          dataUrl: aC,
          finalQuality: PC
        } = function(CC, DC) {
          const lC = document.createElement("canvas");
          lC.width = CC.naturalWidth, lC.height = CC.naturalHeight, lC.getContext("2d").drawImage(CC, 0, 0);
          let oC = .92,
            aC = lC.toDataURL("image/jpeg", oC);
          for (; .75 * aC.length > DC && oC > .05;) oC -= .05, aC = lC.toDataURL("image/jpeg", oC);
          return {
            dataUrl: aC,
            finalQuality: oC
          }
        }(lC, oC);
      if (Math.ceil(.75 * aC.length) > oC) throw new JC;
      return {
        base64Jpg: aC,
        heavilyCompressed: PC < qC
      }
    }
    class FC extends Error {}
    class JC extends Error {}

    function OC(CC) {
      var DC;
      let {
        schematicId: lC,
        hasReadUploadPolicy: aC,
        onPolicyValidationError: LC,
        onThumbnailReady: vC
      } = CC;
      const {
        t: hC
      } = (0, KC.E)(), [QC, rC] = (0, oC.useState)(null), [yC, iC] = (0, oC.useState)(""), [XC, RC] = (0, oC.useState)(""), [xC, nC] = (0, oC.useState)(!0), [wC, uC] = (0, oC.useState)(!1), jC = (0, oC.useRef)(!1), [SC, BC] = (0, oC.useState)(null), [sC, ZC] = (0, oC.useState)(!1), [UC, dC] = (0, oC.useState)(!1), MC = (0, oC.useRef)(0), {
        getRootProps: IC,
        getInputProps: eC,
        isDragActive: qC
      } = (0, TC.d)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async CC => {
          if (0 === CC.length) return;
          const DC = CC[0],
            lC = ++MC.current;
          BC(null), ZC(!1), rC(null), iC(DC.name);
          try {
            const CC = await tC(DC);
            if (lC !== MC.current) return;
            rC(CC), ZC(CC.heavilyCompressed)
          } catch (oC) {
            if (lC !== MC.current) return;
            BC(hC(oC instanceof FC ? "thumbnail:portraitImagesNotAllowed" : oC instanceof JC ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), OC = yC.length <= 30 ? yC : `${yC.slice(0,27)}...`, VC = null !== (DC = null === QC || void 0 === QC ? void 0 : QC.base64Jpg) && void 0 !== DC ? DC : null, HC = XC.trim(), WC = HC.length >= cC.o && HC.length <= cC.k, mC = UC && !QC && !SC, fC = UC && !WC;
      return (0, EC.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, EC.jsxs)("div", {
          ...IC({
            className: kC()("ThumbnailUploadDropzone", {
              ActiveDrag: qC,
              ValidationError: mC
            })
          }),
          children: [(0, EC.jsx)("input", {
            ...eC()
          }), !qC && VC ? (0, EC.jsxs)(EC.Fragment, {
            children: [(0, EC.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, EC.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, EC.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, EC.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, EC.jsx)("img", {
                    src: VC,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, EC.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, EC.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, EC.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, EC.jsx)("img", {
                    src: VC,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, EC.jsxs)("div", {
              children: [(0, EC.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: OC
              }), (0, EC.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: hC("thumbnail:preview")
              })]
            })]
          }) : (0, EC.jsxs)(EC.Fragment, {
            children: [(0, EC.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, EC.jsx)(bC.b, {
                name: "image"
              })
            }), (0, EC.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: hC("thumbnail:dragImageHere")
            })]
          })]
        }), mC && (0, EC.jsx)("div", {
          className: "ThumbnailUploadError",
          children: hC("thumbnail:imageRequired")
        }), (0, EC.jsx)(AC.c, {
          className: kC()("ThumbnailUploadNameInput", {
            ValidationError: fC
          }),
          placeholderText: hC("thumbnail:thumbnailName"),
          defaultValue: XC,
          onValueChange: CC => {
            RC(CC)
          },
          maxLength: cC.k
        }), fC && (0, EC.jsx)("div", {
          className: "ThumbnailUploadError",
          children: hC("thumbnail:nameRequired", {
            min: cC.o,
            max: cC.k
          })
        }), (0, EC.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, EC.jsx)("input", {
            type: "checkbox",
            checked: xC,
            onChange: CC => {
              nC(CC.target.checked)
            }
          }), hC("thumbnail:setAsThumbnailOnceApproved")]
        }), sC && (0, EC.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: hC("thumbnail:heavyCompressionWarning")
        }), SC && (0, EC.jsx)("div", {
          className: "ThumbnailUploadError",
          children: SC
        }), (0, EC.jsx)(PC.k, {
          disabled: wC,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (dC(!0), !jC.current && QC && WC && aC) {
              jC.current = !0, uC(!0), BC(null);
              try {
                await vC(QC.base64Jpg, HC, xC ? lC : null)
              } catch (CC) {
                BC(CC.errorMessageForUser ? hC(CC.errorMessageForUser, CC.errorMessageTranslationParams) : hC("thumbnail:failedToUploadImage"))
              } finally {
                jC.current = !1, uC(!1)
              }
            } else aC || LC()
          },
          children: hC(wC ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const VC = 2e3;

    function HC(CC) {
      let {
        schematicId: DC,
        ownedThumbnailCount: lC,
        onClose: aC,
        onThumbnailReady: PC
      } = CC;
      const {
        t: AC
      } = (0, KC.E)(), {
        userContext: vC
      } = (0, ZC.b)(), [hC, QC] = (0, oC.useState)(!1), [rC, yC] = (0, oC.useState)(!1), [iC, XC] = (0, oC.useState)(!1), RC = (0, oC.useRef)(), {
        loading: xC,
        eligibility: nC
      } = (0, MC.c)(), wC = (0, MC.f)();
      (0, oC.useEffect)((() => () => {
        clearTimeout(RC.current)
      }), []);
      const uC = [];
      vC.isLoggedIn() || uC.push(AC("thumbnail:mustBeLoggedInToUpload")), lC >= cC.O && uC.push(AC("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: cC.O
      }));
      const jC = null === nC || void 0 === nC ? void 0 : nC.thumbnailUploadWait;
      if (jC && uC.push(wC("accountAge" === jC.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", jC.until)), !hC && uC.length > 0) return (0, EC.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, EC.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: AC("thumbnail:cannotUploadThumbnail")
        }), uC.map((CC => (0, EC.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, EC.jsx)(bC.b, {
            name: "triangle-exclamation"
          }), (0, EC.jsx)("span", {
            children: CC
          })]
        }, CC)))]
      });
      if (xC) return (0, EC.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, EC.jsx)(LC.e, {})
      });
      return (0, EC.jsxs)("div", {
        className: kC()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: hC
        }),
        children: [hC && (0, EC.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, EC.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, EC.jsx)(bC.b, {
              name: "check"
            }), (0, EC.jsx)(dC.b, {})]
          }), (0, EC.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: AC("thumbnail:thumbnailUploaded")
          })]
        }), (0, EC.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: AC("thumbnail:uploadThumbnail")
        }), (0, EC.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, EC.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, EC.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: AC("thumbnail:chooseImage", {
                maxSizeKb: eC
              })
            }), (0, EC.jsx)(OC, {
              schematicId: DC,
              hasReadUploadPolicy: rC,
              onPolicyValidationError: () => {
                XC(!0)
              },
              onThumbnailReady: async (CC, DC, lC) => {
                await PC(CC, DC, lC), QC(!0), RC.current = setTimeout(aC, VC)
              }
            })]
          }), (0, EC.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, EC.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: AC("thumbnail:uploadPolicy")
            }), (0, EC.jsx)(IC.d, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, EC.jsxs)("label", {
              className: kC()("ThumbnailUploadCheckbox Policy", {
                ValidationError: iC && !rC
              }),
              children: [(0, EC.jsx)("input", {
                type: "checkbox",
                checked: rC,
                onChange: CC => {
                  yC(CC.target.checked)
                }
              }), AC("thumbnail:agreeToUploadPolicy")]
            }), iC && !rC && (0, EC.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: AC("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function WC(CC) {
      let {
        imageUrl: DC,
        thumbnailName: lC,
        onClose: oC
      } = CC;
      const {
        t: aC
      } = (0, KC.E)();
      return (0, EC.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, EC.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: aC("thumbnail:deleteThumbnail")
        }), (0, EC.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== DC && (0, EC.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: DC,
            alt: lC
          }), (0, EC.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: lC
          })]
        }), (0, EC.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: aC("thumbnail:deleteThumbnailConfirmation")
        }), (0, EC.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, EC.jsxs)(PC.J, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => oC(!0),
            children: [(0, EC.jsx)(bC.b, {
              name: "trash-can"
            }), " ", aC("general:delete")]
          }), (0, EC.jsx)(PC.h, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => oC(!1),
            children: aC("general:cancel")
          })]
        })]
      })
    }
    var mC = lC(235);
    const fC = ["thumbnail:policyFollowGuidelines"],
      GC = {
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
          policyRows: fC,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: fC,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: fC,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function gC(CC) {
      let {
        rejectedThumbnails: DC,
        isAcknowledging: lC,
        onAcknowledge: oC
      } = CC;
      const {
        t: aC
      } = (0, KC.E)();
      return (0, EC.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, EC.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: aC("thumbnail:rejectedByModerators")
        }), DC.map((CC => (0, EC.jsx)(zC, {
          rejected: CC
        }, CC.thumbnail.id))), (0, EC.jsx)(PC.k, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: oC,
          disabled: lC,
          children: lC ? (0, EC.jsx)(LC.e, {}) : aC("thumbnail:gotIt")
        })]
      })
    }

    function zC(CC) {
      var DC;
      let {
        rejected: {
          thumbnail: lC,
          rejection: oC
        }
      } = CC;
      const {
        t: aC
      } = (0, KC.E)(), PC = null !== (DC = (0, mC.d)(GC, oC.policyId)) && void 0 !== DC ? DC : GC["custom-game-bad-thumbnail"], AC = new Date(oC.at).toLocaleDateString();
      return (0, EC.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, EC.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== lC.preview && (0, EC.jsx)("img", {
            src: lC.preview,
            alt: lC.name
          }), null === lC.preview && (0, EC.jsx)(bC.b, {
            name: "image-slash"
          })]
        }), (0, EC.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, EC.jsx)("div", {
            className: "RejectedThumbnailName",
            children: lC.name
          }), (0, EC.jsx)("div", {
            children: null !== oC.gameName ? aC("thumbnail:rejectedGameAndDate", {
              game: oC.gameName,
              date: AC
            }) : AC
          }), null !== oC.reason && (0, EC.jsx)("div", {
            children: aC("creatorModeration:moderatorNote", {
              reason: oC.reason
            })
          }), PC.policyRows.length > 0 && (0, EC.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: PC.policyRows.map((CC => (0, EC.jsxs)("li", {
              children: [(0, EC.jsx)(bC.b, {
                name: "x"
              }), (0, EC.jsx)("span", {
                children: aC(CC)
              })]
            }, CC)))
          }), (0, EC.jsxs)("div", {
            children: [null !== PC.example && null === oC.reason && `${aC(PC.example)} `, aC(PC.fix)]
          })]
        })]
      })
    }
    var YC = lC(1321);

    function NC(CC) {
      return null !== CC.preview ? CC.preview : CC.approved ? `${YC.clientSideServerUrls.s3Url}/${(0,SC.i)(CC.id)}` : null
    }

    function pC(CC) {
      return null !== CC.pendingKey ? {
        pendingKey: CC.pendingKey
      } : {
        thumbnailId: CC.id
      }
    }

    function CD(CC) {
      var DC, lC;
      let {
        schematicData: AC,
        updateSchematicData: vC,
        publishFormEnabled: cC,
        onClose: hC
      } = CC;
      const {
        t: QC
      } = (0, KC.E)(), {
        userContext: rC,
        isUserContextUpdating: yC
      } = (0, ZC.b)(), iC = (0, sC.c)(), [XC, RC] = (0, oC.useState)([]), [xC, nC] = (0, oC.useState)([]), [wC, uC] = (0, oC.useState)(!0), [jC, SC] = (0, oC.useState)(!1), [TC, dC] = (0, oC.useState)(null !== (DC = AC.customThumbnailId) && void 0 !== DC ? DC : null), [MC, IC] = (0, oC.useState)(null), eC = (0, oC.useRef)(null !== (lC = AC.customThumbnailId) && void 0 !== lC ? lC : null), qC = (0, oC.useRef)(0), tC = (0, oC.useRef)(null), FC = (0, oC.useRef)(null), JC = (0, oC.useRef)(null), OC = (0, oC.useRef)(!1);

      function VC(CC, DC) {
        JC.current && (clearTimeout(JC.current), JC.current = null), IC(CC), null !== CC && DC && (JC.current = setTimeout((() => {
          IC(null), JC.current = null
        }), 5e3))
      }(0, oC.useEffect)((() => () => {
        clearTimeout(FC.current), clearTimeout(JC.current)
      }), []);
      const mC = (0, oC.useCallback)((() => {
        uC(!0), BC.e.getOwnedThumbnails(rC).then((CC => {
          const DC = [],
            lC = [];
          for (const oC of CC.thumbnails) oC.rejection ? DC.push({
            thumbnail: oC,
            rejection: oC.rejection
          }) : lC.push(oC);
          DC.sort(((CC, DC) => DC.rejection.at - CC.rejection.at)), lC.sort(((CC, DC) => {
            const lC = CC.approved ? 1 : 0,
              oC = (DC.approved ? 1 : 0) - lC;
            return 0 !== oC ? oC : DC.lastUpdatedAt - CC.lastUpdatedAt
          })), nC(DC), RC(lC)
        })).catch((CC => {
          console.error("Failed to fetch thumbnails:", CC)
        })).finally((() => {
          uC(!1)
        }))
      }), [rC]);
      async function fC(CC, DC, lC) {
        return BC.e.uploadSchematicThumbnail(rC, CC, DC, lC).then((() => {
          VC({
            text: QC("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), mC()
        }))
      }

      function GC() {
        qC.current = Date.now(), FC.current = null;
        const CC = tC.current;
        tC.current = null, VC({
          text: QC("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), BC.e.setSchematicThumbnail(rC, AC.schematicId, CC).then((() => {
          iC.current && (VC({
            text: QC("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), eC.current = CC, vC("customThumbnailId", CC), vC("customThumbnailBlurhash", void 0), vC("customThumbnailVariants", void 0))
        })).catch((CC => {
          iC.current && (VC({
            text: CC.errorMessageForUser ? QC(CC.errorMessageForUser, CC.errorMessageTranslationParams) : QC("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), dC(eC.current))
        }))
      }

      function zC(CC) {
        dC(CC), tC.current = CC;
        const DC = Date.now() - qC.current;
        DC >= 1e3 ? GC() : (VC({
          text: QC("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), FC.current || (FC.current = setTimeout((() => {
          GC()
        }), 1e3 - DC)))
      }
      return (0, oC.useEffect)((() => {
        !1 === yC && mC()
      }), [yC, mC]), (0, EC.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, EC.jsxs)("div", {
          className: "SectionTitle",
          children: [QC("thumbnail:gameThumbnail"), MC && (0, EC.jsx)("span", {
            className: kC()("ThumbnailActionMsg", `ThumbnailActionMsg--${MC.type}`),
            children: MC.text
          })]
        }), (0, EC.jsxs)("div", {
          className: "SectionBody",
          children: [xC.length > 0 && (0, EC.jsx)(gC, {
            rejectedThumbnails: xC,
            isAcknowledging: jC,
            onAcknowledge: async function() {
              SC(!0);
              const CC = await Promise.allSettled(xC.map((CC => {
                let {
                  thumbnail: DC
                } = CC;
                return BC.e.deleteSchematicThumbnail(rC, pC(DC))
              })));
              if (!iC.current) return;
              SC(!1);
              const DC = CC.filter((CC => "rejected" === CC.status));
              DC.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", DC), VC({
                text: QC("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), mC()
            }
          }), (0, EC.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, EC.jsxs)("div", {
              className: kC()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === TC
              }),
              onClick: () => zC(null),
              children: [(0, EC.jsx)(UC.d, {
                game: {
                  schematicId: AC.schematicId,
                  imageBlurhash: AC.imageBlurhash
                }
              }), (0, EC.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: QC("general:default")
              })]
            }), wC && (0, EC.jsx)(LC.e, {}), XC.map((CC => {
              var DC;
              const lC = NC(CC);
              return (0, EC.jsxs)("div", {
                className: kC()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: CC.approved && TC === CC.id,
                  ThumbnailGridItemPending: !CC.approved
                }),
                onClick: () => {
                  CC.approved && zC(CC.id)
                },
                children: [null !== lC && (0, EC.jsx)("img", {
                  src: lC,
                  alt: CC.name
                }), (0, EC.jsx)(PC.J, {
                  className: "ThumbnailDeleteButton",
                  onClick: DC => async function(CC, DC) {
                    CC.stopPropagation();
                    const lC = await aC.NotificationProvider.showCustomPopup({
                        body: CC => (0, EC.jsx)(WC, {
                          imageUrl: NC(DC),
                          thumbnailName: DC.name,
                          onClose: DC => {
                            DC && (OC.current = !0), CC()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: hC
                      }).getResult(),
                      oC = OC.current;
                    OC.current = !1, oC && !0 === lC && (iC.current && VC({
                      text: QC("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), BC.e.deleteSchematicThumbnail(rC, pC(DC)).then((() => {
                      iC.current && (VC({
                        text: QC("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== DC.id && eC.current === DC.id && zC(null), mC())
                    })).catch((CC => {
                      iC.current && VC({
                        text: CC.errorMessageForUser ? QC(CC.errorMessageForUser, CC.errorMessageTranslationParams) : QC("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(DC, CC),
                  children: (0, EC.jsx)(bC.b, {
                    name: "trash-can"
                  })
                }), CC.approved && (0, EC.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: CC.name
                }), !CC.approved && (0, EC.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, EC.jsx)(bC.b, {
                    name: "hourglass-clock"
                  })
                }), !CC.approved && (0, EC.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [CC.name, (0, EC.jsx)("br", {}), QC("thumbnail:pendingApproval")]
                })]
              }, null !== (DC = CC.id) && void 0 !== DC ? DC : CC.pendingKey)
            })), (0, EC.jsxs)("div", {
              className: kC()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !cC
              }),
              onClick: () => {
                cC && function(CC) {
                  let {
                    schematicId: DC,
                    ownedThumbnailCount: lC,
                    onThumbnailReady: oC,
                    onClose: PC
                  } = CC;
                  aC.NotificationProvider.showCustomPopup({
                    body: CC => (0, EC.jsx)(HC, {
                      schematicId: DC,
                      ownedThumbnailCount: lC,
                      onClose: CC,
                      onThumbnailReady: oC
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: PC,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: AC.schematicId,
                  ownedThumbnailCount: XC.length,
                  onThumbnailReady: fC,
                  onClose: hC
                })
              },
              children: [(0, EC.jsx)(bC.b, {
                name: "plus"
              }), (0, EC.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: QC("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var DD = lC(2479),
      lD = lC(6143),
      oD = lC(6152),
      aD = lC(6183);

    function PD(CC) {
      let {
        schematicData: DC,
        setTexturePack: lC,
        initializeTexturePack: aC,
        publishFormEnabled: PC
      } = CC;
      const {
        t: AC
      } = (0, KC.E)(), [LC, vC] = (0, oC.useState)(null), [bC, cC] = (0, oC.useState)(null), [hC, QC] = (0, oC.useState)(!1), rC = (0, sC.c)(), yC = PC && !hC, iC = DC.customTexturePackKey;

      function XC(CC) {
        var DC;
        vC(CC.metaData.id), cC(null !== (DC = CC.metaData.fromFolderName) && void 0 !== DC ? DC : null), (CC.metaData.id !== DD.p.CUSTOM || CC.metaData.fromFolderName) && lC(CC)
      }
      return (0, oC.useEffect)((() => {
        iC && (QC(!0), (0, lD.b)(iC).then((CC => {
          var DC;
          rC.current && (CC ? (vC(CC.metaData.id), cC(null !== (DC = CC.metaData.fromFolderName) && void 0 !== DC ? DC : null), aC(CC)) : console.error(`No texture pack at ${iC}`))
        })).catch((CC => {
          console.error("Error fetching texture pack: ", CC)
        })).finally((() => {
          QC(!1)
        })))
      }), [iC, aC, rC]), (0, EC.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, EC.jsx)("div", {
          className: "SectionTitle",
          children: AC("customTexturePack:customTexturePack")
        }), (0, EC.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, EC.jsx)("div", {
            className: kC()("TexturePack", {
              Selected: null === LC && !hC,
              Disabled: !yC
            }),
            onClick: () => {
              yC && (vC(null), lC(null), cC(null))
            },
            children: (0, EC.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(DD.p).map((CC => (0, EC.jsx)(oD.e, {
            id: CC,
            isSelected: CC === LC,
            setSelected: XC,
            disabled: !yC
          }, CC)))]
        }), LC === DD.p.CUSTOM && (0, EC.jsx)(aD.e, {
          folderName: bC,
          onTexturePackUpdated: XC,
          disabled: !yC,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var AD = lC(6237);

    function KD(CC) {
      var DC;
      let {
        gameCategory: lC,
        setGameCategory: oC,
        disabled: aC
      } = CC;
      const AC = null !== (DC = (0, QC.lb)(lC)) && void 0 !== DC ? DC : "other";
      return (0, EC.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, EC.jsx)(iC.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: aC,
          children: (0, EC.jsx)(XC.b, {
            options: QC.$.map((CC => ({
              value: CC,
              label: QC.Z[CC]
            }))),
            value: AC,
            onChange: CC => {
              CC.value !== AC && oC(QC.V[CC.value][0])
            }
          })
        }), (0, EC.jsx)(iC.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: aC,
          children: (0, EC.jsx)("div", {
            className: "GameCategoryOptions",
            children: QC.V[AC].map((CC => (0, EC.jsx)(PC.P, {
              active: CC === lC,
              onClick: () => {
                oC(CC)
              },
              children: (0, QC.kb)(CC)
            }, CC)))
          })
        })]
      })
    }
    var LD = lC(6107);

    function vD(CC) {
      let {
        editor: DC,
        onClose: lC
      } = CC;
      const {
        t: oC
      } = (0, KC.E)(), {
        schematicData: aC,
        updateSchematicData: PC,
        publishFormEnabled: LC,
        formEnabled: vC
      } = DC;
      return (0, EC.jsxs)(EC.Fragment, {
        children: [(0, EC.jsxs)(xC, {
          icon: "pen-to-square",
          title: oC("worldBuilder:basicsSection"),
          disabled: !vC,
          children: [(0, EC.jsx)(nC, {
            label: oC("general:name"),
            caption: oC("worldBuilder:schematicNameTagsHint"),
            children: (0, EC.jsx)(AC.c, {
              className: "SchematicPageName",
              defaultValue: aC.name,
              onValueChange: CC => PC("name", CC),
              placeholderText: oC("worldBuilder:schematicNamePlaceholder"),
              maxLength: cC.kb
            })
          }), (0, EC.jsx)(nC, {
            label: oC("general:description"),
            children: (0, EC.jsx)(AC.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: aC.description,
              onValueChange: CC => PC("description", CC),
              placeholderText: oC("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: cC.jb
            })
          }), (0, EC.jsx)(KD, {
            gameCategory: aC.gameCategory,
            setGameCategory: CC => PC("gameCategory", CC),
            disabled: !LC
          }), !0 === aC.gamePublished && (0, EC.jsx)(CD, {
            schematicData: aC,
            updateSchematicData: PC,
            publishFormEnabled: LC,
            onClose: function() {
              null === lC || void 0 === lC || lC()
            }
          }), (0, EC.jsx)(LD.d, {})]
        }), (0, EC.jsx)(uC, {
          schematicData: aC,
          updateSchematicData: PC,
          publishFormEnabled: LC,
          formEnabled: vC
        }), !0 === aC.gamePublished && (0, EC.jsx)(xC, {
          icon: "palette",
          title: oC("worldBuilder:texturePackSection"),
          disabled: !vC,
          children: (0, EC.jsx)(PD, {
            schematicData: aC,
            setTexturePack: DC.setTexturePack,
            initializeTexturePack: DC.initializeTexturePack,
            publishFormEnabled: LC
          })
        })]
      })
    }

    function bD(CC) {
      let {
        editor: DC
      } = CC;
      const {
        t: lC
      } = (0, KC.E)(), {
        schematicData: oC,
        formEnabled: aC,
        hasUnsavedChanges: AC,
        publishSuspendedUntil: cC
      } = DC, hC = (0, MC.i)(), kC = !0 === oC.gamePublished ? cC : null, QC = aC && AC && null === kC;
      return (0, EC.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== kC && (0, EC.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: hC(kC)
        }), aC && AC && null === kC && (0, EC.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, EC.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), lC("worldBuilder:unsavedChanges")]
        }), (0, EC.jsx)(vC.f, {
          tooltipInner: (0, EC.jsx)("div", {
            className: "SaveButtonTooltip",
            children: lC(aC && !AC ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, EC.jsxs)(PC.f, {
            className: "SaveChangesButton",
            onClick: () => DC.saveSchematic(oC.gamePublished),
            disabled: !QC,
            children: [(0, EC.jsxs)("span", {
              className: aC ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, EC.jsx)(bC.b, {
                name: "wrench"
              }), " ", lC("worldBuilder:saveChanges")]
            }), !aC && (0, EC.jsx)(LC.e, {})]
          })
        })]
      })
    }

    function cD(CC) {
      let {
        schematic: DC,
        onSchematicUpdate: lC,
        onClose: aC,
        inSourceWorld: AC
      } = CC;
      const {
        t: LC
      } = (0, KC.E)();

      function vC() {
        null === aC || void 0 === aC || aC()
      }
      const bC = (0, AD.d)(DC, {
        onNavigateAway: vC,
        inSourceWorld: AC
      });
      return (0, oC.useEffect)((() => {
        null === lC || void 0 === lC || lC(bC.schematicData)
      }), [bC.schematicData, lC]), (0, EC.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, EC.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, EC.jsx)(PC.c, {
            onClick: vC,
            children: LC("worldBuilder:back")
          }), (0, EC.jsx)(xC, {
            icon: "rocket-launch",
            title: LC("worldBuilder:actionsSection"),
            disabled: !bC.formEnabled,
            children: (0, EC.jsx)(jC.c, {
              editor: bC
            })
          }), (0, EC.jsx)(vD, {
            editor: bC,
            onClose: vC
          })]
        }), (0, EC.jsx)(bD, {
          editor: bC
        })]
      })
    }

    function hD(CC) {
      let {
        schematic: DC,
        onSchematicUpdate: lC,
        onClose: oC,
        inSourceWorld: PC
      } = CC;
      aC.NotificationProvider.showCustomPopup({
        body: CC => (0, EC.jsx)(cD, {
          schematic: DC,
          onSchematicUpdate: lC,
          onClose: CC,
          inSourceWorld: PC
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: oC,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6101: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => kC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(1312),
      AC = lC(1581),
      KC = lC(1700),
      LC = lC(1621),
      vC = lC(1572),
      bC = lC(6107),
      cC = lC(6120),
      hC = lC(1431);

    function kC(CC) {
      let {
        editor: DC,
        className: lC,
        publishRefusal: oC = null
      } = CC;
      const {
        t: kC
      } = (0, PC.E)(), {
        schematicData: QC,
        formEnabled: rC,
        publishFormEnabled: yC,
        publishSuspendedUntil: iC
      } = DC, XC = !rC || !yC, RC = (0, cC.i)();
      return (0, hC.jsxs)("div", {
        className: aC()("PublishButtonContainer", lC),
        children: [DC.canEditSourceWorld && (0, hC.jsxs)(KC.f, {
          onClick: DC.editSourceWorld,
          disabled: XC,
          children: [(0, hC.jsx)(AC.b, {
            name: "edit"
          }), " ", kC("worldBuilder:editSourceWorld")]
        }), !QC.gamePublished && (0, hC.jsx)(LC.f, {
          tooltipInner: (0, hC.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== oC && void 0 !== oC ? oC : kC("worldBuilder:publishAsGameDescription")
          }),
          children: (0, hC.jsxs)(KC.k, {
            onClick: () => DC.saveSchematic(!0),
            disabled: XC || null !== oC || null !== iC,
            children: [(0, hC.jsx)(AC.b, {
              name: "rocket-launch"
            }), " ", kC("worldBuilder:publishAsGame"), " ", (0, hC.jsx)(AC.b, {
              name: "info-circle"
            })]
          })
        }), !0 === QC.gamePublished && (0, hC.jsxs)(hC.Fragment, {
          children: [(0, hC.jsx)(LC.f, {
            tooltipInner: (0, hC.jsx)("div", {
              className: "PublishButtonTooltip",
              children: kC("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, hC.jsxs)(KC.J, {
              onClick: DC.unpublishSchematic,
              disabled: XC,
              children: [(0, hC.jsx)(AC.b, {
                name: "rocket-launch"
              }), " ", kC("worldBuilder:unpublishAsGame"), " ", (0, hC.jsx)(AC.b, {
                name: "info-circle"
              })]
            })
          }), (0, hC.jsxs)(KC.f, {
            onClick: DC.playGame,
            disabled: XC,
            children: [(0, hC.jsx)(AC.b, {
              name: "joystick"
            }), " ", kC("general:playGame")]
          })]
        }), !rC && (0, hC.jsx)(vC.e, {
          loaderType: "Secondary"
        }), !QC.gamePublished && null !== iC && (0, hC.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: RC(iC)
        }), DC.askingPublishingPolicy && (0, hC.jsx)(bC.b, {
          onAnswer: DC.answerPublishingPolicy
        })]
      })
    }
  },
  6143: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(1321);
    async function aC(CC) {
      const DC = await fetch(`${oC.clientSideServerUrls.s3Url}/${CC}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === DC.status || 403 === DC.status) return null;
      if (!DC.ok) throw new Error(`Failed to download the texture pack (${DC.status})`);
      return await DC.json()
    }
  },
  6120: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      f: () => LC,
      i: () => vC
    });
    var oC = lC(81),
      aC = lC(1750),
      PC = lC(1312),
      AC = lC(1228);

    function KC() {
      let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: DC
      } = (0, AC.b)(), [lC, PC] = (0, oC.useState)((() => ({
        loading: CC && DC.isLoggedIn(),
        eligibility: null
      })));
      if ((0, oC.useEffect)((() => {
          if (!CC || !DC.isLoggedIn()) return void PC({
            loading: !1,
            eligibility: null
          });
          let lC = !1;
          return aC.e.getCreatorEligibility(DC).then((CC => {
            lC || PC({
              loading: !1,
              eligibility: CC
            })
          })).catch((CC => {
            console.warn("Failed to load creator eligibility", CC), lC || PC({
              loading: !1,
              eligibility: null
            })
          })), () => {
            lC = !0
          }
        }), [DC, CC]), null === lC.eligibility) return lC;
      const KC = Date.now(),
        {
          thumbnailUploadWait: LC,
          publishSuspendedUntil: vC
        } = lC.eligibility;
      return {
        loading: lC.loading,
        eligibility: {
          thumbnailUploadWait: null !== LC && LC.until > KC ? LC : null,
          publishSuspendedUntil: null !== vC && vC > KC ? vC : null
        }
      }
    }

    function LC() {
      const {
        t: CC,
        selectedLanguage: DC
      } = (0, PC.E)();
      return (lC, oC) => CC(lC, {
        date: (0, PC.f)(DC.code, lC, oC, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function vC() {
      const {
        t: CC,
        selectedLanguage: DC
      } = (0, PC.E)();
      return lC => {
        const oC = "worldBuilder:publishSuspended";
        return CC(oC, {
          date: (0, PC.f)(DC.code, oC, lC, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6237: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => RC
    });
    var oC = lC(81),
      aC = lC(1557),
      PC = lC(1180),
      AC = lC(191),
      KC = lC(3185),
      LC = lC(1795),
      vC = lC(22),
      bC = lC(2215),
      cC = lC(1750),
      hC = lC(5641),
      kC = lC(1607),
      QC = lC(2139),
      rC = lC(1228),
      yC = lC(1763),
      iC = lC(6120);

    function XC(CC, DC) {
      return {
        schematicId: CC.schematicId,
        name: CC.name,
        description: CC.description,
        gamePublished: DC,
        gameCategory: CC.gameCategory,
        defaultGamemode: CC.defaultGamemode,
        voidDeathHeight: CC.voidDeathHeight,
        disableKeepInventory: CC.disableKeepInventory,
        disableTpRequests: CC.disableTpRequests,
        disableLobbySpawn: CC.disableLobbySpawn,
        disableMobs: CC.disableMobs,
        disableSpawnProtection: CC.disableSpawnProtection,
        disableFallDamage: CC.disableFallDamage,
        worldBorder: CC.worldBorder,
        hideLobbyCode: CC.hideLobbyCode,
        enableSmpMarketplace: CC.enableSmpMarketplace,
        enableSurvivalGuns: CC.enableSurvivalGuns,
        enableSpawnReset: CC.enableSpawnReset,
        enableDayNight: CC.enableDayNight,
        persistWorld: CC.persistWorld,
        persistInventory: CC.persistInventory
      }
    }

    function RC(CC) {
      var DC, lC;
      let {
        onNavigateAway: RC,
        inSourceWorld: EC = !1,
        canManage: xC = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: nC
      } = (0, rC.b)(), wC = (0, yC.useNavigatePreserveSearch)(), [uC, jC] = (0, oC.useState)({
        ...CC
      }), [SC, BC] = (0, oC.useState)("Enter"), [sC, ZC] = (0, oC.useState)(void 0), [UC, TC] = (0, oC.useState)(!1), dC = (0, oC.useRef)(XC(CC, CC.gamePublished)), MC = (0, oC.useRef)(void 0), IC = "Enter" === SC, eC = null !== (DC = null === (lC = (0, iC.c)(xC).eligibility) || void 0 === lC ? void 0 : lC.publishSuspendedUntil) && void 0 !== DC ? DC : null, qC = nC.playerHasRank("developer") || nC.playerHasRank("admin") || "Enter" === SC && !1 !== uC.schematicContainsSpawnBlock, tC = void 0 !== sC && sC !== MC.current || JSON.stringify(XC(uC, uC.gamePublished)) !== JSON.stringify(dC.current);

      function FC(CC, DC) {
        jC((lC => ({
          ...lC,
          [CC]: DC
        })))
      }
      const JC = (0, oC.useCallback)((CC => {
        MC.current = CC, ZC(CC)
      }), []);

      function OC() {
        return (0, LC.t)((0, PC.r)(uC.schematicId), uC)
      }

      function VC(CC, DC) {
        BC("Loading");
        const lC = XC(uC, CC),
          oC = sC !== MC.current ? sC : void 0;
        cC.e.updateSchematic(nC, lC, oC, DC).then((DC => {
          let {
            customTexturePackKey: oC
          } = DC;
          BC("Success"), FC("customTexturePackKey", oC), dC.current = lC, MC.current = void 0, ZC(void 0), !CC || uC.gamePublished || RC || QC.k.showGamePublished(uC.name, OC()), setTimeout((() => {
            FC("gamePublished", CC), BC("Enter")
          }), 1e3)
        })).catch((CC => {
          if (CC instanceof AC.e && CC.errorMessageForUser === KC.I && void 0 === DC) return BC("Enter"), void TC(!0);
          var lC;
          (console.error("Failed to save schematic:", CC), BC("Error"), CC instanceof AC.e && CC.errorMessageForUser) && kC.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: CC.errorMessageForUser,
            textOpts: {
              subtitle: null !== (lC = CC.errorMessageTranslationParams) && void 0 !== lC ? lC : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            BC("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: uC,
        updateSchematicData: FC,
        setTexturePack: ZC,
        initializeTexturePack: JC,
        updateState: SC,
        formEnabled: IC,
        publishFormEnabled: qC,
        hasUnsavedChanges: tC,
        publishSuspendedUntil: eC,
        canEditSourceWorld: !EC,
        saveSchematic: VC,
        unpublishSchematic: function() {
          kC.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((CC => {
            !0 === CC && VC(!1)
          }))
        },
        askingPublishingPolicy: UC,
        answerPublishingPolicy: function(CC) {
          TC(!1), CC && VC(!0, KC.J)
        },
        editSourceWorld: function() {
          BC("Loading"), hC.b.getSourceWorld(uC.schematicId).then((CC => {
            bC.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, vC.k)("other"), wC((0, aC.e)("classic", CC)), null === RC || void 0 === RC || RC()
          })).catch((CC => {
            console.error("Failed to get source world:", CC), BC("Error"), setTimeout((() => {
              BC("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          bC.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), wC(OC()), null === RC || void 0 === RC || RC()
        }
      }
    }
  },
  6087: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);