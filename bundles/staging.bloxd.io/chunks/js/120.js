export const id = 120;
export const ids = [120];
export const modules = {
  5810: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ,
      c: () => iJ,
      g: () => SJ
    });
    cJ(5816);
    var eJ = cJ(1201),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(1440),
      PJ = (cJ(45), cJ(5128)),
      xJ = cJ(1409),
      FJ = cJ(1317);

    function iJ(JJ) {
      let {
        children: ZJ,
        label: cJ,
        className: sJ,
        circleInfoText: PJ,
        disabled: iJ,
        onLabelClick: hJ
      } = JJ;
      const {
        t: SJ
      } = (0, eJ.y)(), RJ = (0, FJ.jsxs)("div", {
        className: nJ()("Label", {
          ClickableLabel: void 0 !== hJ
        }),
        onClick: hJ,
        children: [SJ(cJ), PJ && (0, FJ.jsx)(xJ.e, {
          name: "circle-info"
        })]
      });
      return (0, FJ.jsxs)("div", {
        className: nJ()("LabeledInput", {
          [sJ]: sJ,
          DisabledLabelInput: iJ
        }),
        children: [PJ && (0, FJ.jsx)(WJ.e, {
          tooltipInner: (0, FJ.jsx)("div", {
            className: "LabeledInputTooltip",
            children: SJ(PJ)
          }),
          children: RJ
        }), !PJ && RJ, ZJ]
      })
    }

    function hJ(JJ) {
      let {
        checked: ZJ,
        setChecked: cJ,
        disabled: eJ = !1
      } = JJ;
      return (0, FJ.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": eJ || void 0,
        onClick: JJ => {
          eJ || cJ(!ZJ)
        },
        children: (0, FJ.jsx)(PJ.b, {
          checked: ZJ,
          onChange: JJ => {
            cJ(JJ.target.checked)
          },
          disabled: eJ
        })
      })
    }

    function SJ(JJ) {
      let {
        checked: ZJ,
        setChecked: cJ,
        disabled: eJ
      } = JJ;
      return (0, FJ.jsx)("div", {
        className: nJ()("SwitchContainer", {
          SwitchContainerDisabled: eJ
        }),
        onClick: () => {
          eJ || cJ(!ZJ)
        },
        children: (0, FJ.jsx)(PJ.b, {
          className: "SwitchCheckbox",
          checked: ZJ,
          onChange: JJ => {
            cJ(JJ.target.checked)
          },
          disabled: !!eJ
        })
      })
    }
  },
  5823: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => FJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(5438),
      WJ = cJ(1201),
      PJ = cJ(1317);
    const xJ = [...nJ.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function FJ(JJ) {
      const {
        disabled: ZJ,
        hideWrapper: cJ
      } = JJ, {
        t: eJ
      } = (0, WJ.y)(), FJ = JJ.advancedMode ? xJ.map((ZJ => [ZJ, JJ.callbacks[ZJ]])) : nJ.i.map((ZJ => [ZJ, JJ.callbacks[ZJ]])), hJ = (0, PJ.jsx)("div", {
        className: sJ()("PluginsGrid", {
          SectionBody: !cJ
        }),
        children: FJ.map((JJ => {
          let [cJ, eJ] = JJ;
          return (0, PJ.jsx)(iJ, {
            plugin: cJ,
            callbacks: eJ,
            disabled: ZJ
          }, cJ)
        }))
      });
      return cJ ? hJ : (0, PJ.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, PJ.jsx)("div", {
          className: "SectionTitle",
          children: eJ("worldBuilder:pluginsSection")
        }), hJ]
      })
    }

    function iJ(JJ) {
      let {
        plugin: ZJ,
        callbacks: {
          isEnabled: cJ,
          Xw: eJ
        },
        disabled: nJ
      } = JJ;
      const {
        t: xJ
      } = (0, WJ.y)(), FJ = cJ();
      return (0, PJ.jsxs)("div", {
        className: sJ()("PluginCard", {
          PluginCardEnabled: FJ,
          PluginCardDisabledForm: nJ
        }),
        "data-pad-focusable": !0,
        "aria-disabled": nJ || void 0,
        onClick: () => {
          nJ || eJ(!FJ)
        },
        children: [(0, PJ.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, PJ.jsx)("img", {
            src: `/textures/games/classic/customGames/${ZJ}.png`,
            alt: ZJ
          })
        }), (0, PJ.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, PJ.jsx)("div", {
            className: "PluginCardTitle",
            children: xJ(hJ[ZJ])
          }), (0, PJ.jsx)("div", {
            className: "PluginCardDescription",
            children: xJ(SJ[ZJ])
          })]
        }), (0, PJ.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: xJ(FJ ? "general:on" : "general:off")
        })]
      })
    }
    const hJ = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      SJ = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  5954: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => FJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(1201),
      WJ = cJ(1409),
      PJ = cJ(1317);

    function xJ(JJ) {
      let {
        textKey: ZJ,
        allowed: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, nJ.y)();
      return (0, PJ.jsxs)("li", {
        className: sJ()("PolicyListItem", cJ ? "Allowed" : "NotAllowed"),
        children: [(0, PJ.jsx)(WJ.e, {
          name: cJ ? "check" : "x"
        }), (0, PJ.jsx)("span", {
          children: eJ(ZJ)
        })]
      })
    }

    function FJ(JJ) {
      let {
        allowed: ZJ,
        notAllowed: cJ
      } = JJ;
      return (0, PJ.jsxs)("ul", {
        className: "PolicyList",
        children: [ZJ.map((JJ => (0, PJ.jsx)(xJ, {
          textKey: JJ,
          allowed: !0
        }, JJ))), cJ.map((JJ => (0, PJ.jsx)(xJ, {
          textKey: JJ,
          allowed: !1
        }, JJ)))]
      })
    }
  },
  5949: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => IJ,
      e: () => wJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(56),
      PJ = cJ(3048),
      xJ = cJ(1201),
      FJ = cJ(5810),
      iJ = cJ(1409),
      hJ = cJ(1433),
      SJ = cJ(1536),
      RJ = cJ(5387),
      CJ = cJ(5954),
      tJ = cJ(1317);

    function gJ(JJ) {
      return (0, WJ.createPortal)((0, tJ.jsx)(hJ.d, {
        ...JJ
      }), document.body)
    }
    const pJ = PJ.F.map((JJ => `worldBuilder:publishingPolicy_${JJ}`)),
      qJ = Object.keys(PJ.H).map((JJ => `worldBuilder:publishingPolicy_${JJ}`));

    function jJ(JJ) {
      let {
        onScrolledToEnd: ZJ
      } = JJ;
      const cJ = (0, eJ.useRef)(null),
        {
          after: sJ
        } = (0, RJ.b)(cJ, "y");
      return (0, eJ.useEffect)((() => {
        sJ || null === ZJ || void 0 === ZJ || ZJ()
      }), [sJ, ZJ]), (0, tJ.jsx)("div", {
        ref: cJ,
        className: nJ()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: sJ
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, tJ.jsx)(CJ.d, {
          allowed: pJ,
          notAllowed: qJ
        })
      })
    }

    function IJ(JJ) {
      let {
        onAnswer: ZJ
      } = JJ;
      const [cJ, sJ] = (0, eJ.useState)(!1), [nJ, WJ] = (0, eJ.useState)(!1), PJ = (0, eJ.useCallback)((() => {
        WJ(!0)
      }), []);
      return (0, tJ.jsx)(gJ, {
        close: () => {
          ZJ(!1)
        },
        disableExitButton: !0,
        body: (0, tJ.jsxs)(hJ.i, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !cJ,
            onClick: () => {
              ZJ(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              ZJ(!1)
            }
          },
          children: [(0, tJ.jsx)(jJ, {
            onScrolledToEnd: PJ
          }), (0, tJ.jsx)(FJ.c, {
            className: "PublishingPolicyAgree",
            label: nJ ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !nJ,
            onLabelClick: () => {
              sJ(!cJ)
            },
            children: (0, tJ.jsx)(FJ.b, {
              checked: cJ,
              setChecked: sJ,
              disabled: !nJ
            })
          })]
        })
      })
    }

    function wJ() {
      const {
        t: JJ
      } = (0, xJ.y)(), [ZJ, cJ] = (0, eJ.useState)(!1);
      return (0, tJ.jsxs)(tJ.Fragment, {
        children: [(0, tJ.jsxs)(SJ.X, {
          className: "PublishingPolicyLink",
          onClick: () => {
            cJ(!0)
          },
          children: [(0, tJ.jsx)(iJ.e, {
            name: "shield-halved"
          }), " ", JJ("worldBuilder:publishingPolicy")]
        }), ZJ && (0, tJ.jsx)(gJ, {
          close: () => {
            cJ(!1)
          },
          body: (0, tJ.jsx)(hJ.i, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, tJ.jsx)(jJ, {})
          })
        })]
      })
    }
  },
  5807: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      i: () => SZ,
      d: () => hZ,
      h: () => iZ,
      k: () => RZ
    });
    var eJ = cJ(45),
      sJ = cJ(1427),
      nJ = cJ(1536),
      WJ = cJ(1803),
      PJ = cJ(1201),
      xJ = cJ(1400),
      FJ = cJ(1440),
      iJ = cJ(1409),
      hJ = cJ(1247),
      SJ = cJ(1116),
      RJ = cJ.n(SJ),
      CJ = cJ(365),
      tJ = cJ(5438),
      gJ = cJ(5831),
      pJ = cJ(1266),
      qJ = cJ(5810),
      jJ = cJ(4426),
      IJ = cJ(5823),
      wJ = cJ(1317);

    function LJ(JJ) {
      let {
        icon: ZJ,
        title: cJ,
        disabled: eJ,
        children: sJ
      } = JJ;
      return (0, wJ.jsxs)("div", {
        className: RJ()("ManageCard", {
          ManageCardDisabled: eJ
        }),
        children: [(0, wJ.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, wJ.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, wJ.jsx)(iJ.e, {
              name: ZJ
            })
          }), (0, wJ.jsx)("div", {
            children: (0, wJ.jsx)("h2", {
              className: "ManageCardTitle",
              children: cJ
            })
          })]
        }), (0, wJ.jsxs)("div", {
          className: "ManageCardBody",
          children: [sJ, eJ && (0, wJ.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function AJ(JJ) {
      let {
        label: ZJ,
        caption: cJ,
        children: eJ
      } = JJ;
      return (0, wJ.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, wJ.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: ZJ
        }), eJ, cJ && (0, wJ.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: cJ
        })]
      })
    }

    function bJ(JJ) {
      let {
        label: ZJ,
        caption: cJ,
        disabled: eJ,
        children: sJ
      } = JJ;
      return (0, wJ.jsxs)("div", {
        className: RJ()("ManageField", {
          ManageFieldDisabled: eJ
        }),
        children: [(0, wJ.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, wJ.jsx)("div", {
            className: "ManageFieldLabel",
            children: ZJ
          }), (0, wJ.jsx)("div", {
            className: "ManageFieldCaption",
            children: cJ
          })]
        }), (0, wJ.jsx)("div", {
          className: "ManageFieldControl",
          children: sJ
        })]
      })
    }

    function EJ(JJ) {
      var ZJ, cJ;
      let {
        schematicData: eJ,
        updateSchematicData: sJ,
        publishFormEnabled: nJ,
        formEnabled: WJ
      } = JJ;
      const {
        t: xJ
      } = (0, PJ.y)(), FJ = !nJ, iJ = {
        tpRequests: {
          isEnabled: () => !eJ.disableTpRequests,
          Xw: JJ => sJ("disableTpRequests", !JJ)
        },
        spawnProtection: {
          isEnabled: () => !eJ.disableSpawnProtection,
          Xw: JJ => sJ("disableSpawnProtection", !JJ)
        },
        spawnReset: {
          isEnabled: () => !!eJ.enableSpawnReset,
          Xw: JJ => sJ("enableSpawnReset", JJ)
        },
        smpMarketplace: {
          isEnabled: () => !!eJ.enableSmpMarketplace,
          Xw: JJ => sJ("enableSmpMarketplace", JJ)
        },
        survivalGuns: {
          isEnabled: () => !!eJ.enableSurvivalGuns,
          Xw: JJ => sJ("enableSurvivalGuns", JJ)
        },
        fallDamage: {
          isEnabled: () => !eJ.disableFallDamage,
          Xw: JJ => sJ("disableFallDamage", !JJ)
        },
        dayNight: {
          isEnabled: () => !!eJ.enableDayNight,
          Xw: JJ => sJ("enableDayNight", JJ)
        }
      };
      return (0, wJ.jsxs)(wJ.Fragment, {
        children: [!1 === eJ.schematicContainsSpawnBlock && (0, wJ.jsx)("div", {
          className: "ManageWarningBanner",
          children: xJ("worldBuilder:mustContainSpawnBlock")
        }), (0, wJ.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, wJ.jsxs)(LJ, {
            icon: "globe",
            title: xJ("worldBuilder:worldRulesSection"),
            disabled: !WJ,
            children: [(0, wJ.jsx)(bJ, {
              label: xJ("classic:defaultGamemode"),
              caption: xJ("classic:defaultGamemodeDescription"),
              disabled: FJ,
              children: (0, wJ.jsx)(jJ.d, {
                controlClassName: "ManageDropdown",
                options: tJ.E.map((JJ => ({
                  value: JJ,
                  label: CJ.r[JJ]
                }))),
                value: eJ.defaultGamemode,
                onChange: JJ => sJ("defaultGamemode", JJ.value)
              })
            }), (0, wJ.jsx)(bJ, {
              label: xJ("classic:voidDeathHeight"),
              caption: xJ("classic:voidDeathHeightDescription"),
              disabled: FJ,
              children: (0, wJ.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, wJ.jsx)("input", {
                  type: "number",
                  max: pJ.A,
                  value: null !== (ZJ = eJ.voidDeathHeight) && void 0 !== ZJ ? ZJ : "",
                  onChange: JJ => {
                    const ZJ = parseInt(JJ.target.value);
                    sJ("voidDeathHeight", ZJ)
                  }
                }), (0, wJ.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: xJ("worldBuilder:blocksUnit")
                })]
              })
            }), (0, wJ.jsx)(bJ, {
              label: xJ("classic:worldBorder"),
              caption: xJ("classic:worldBorderDescription"),
              disabled: FJ,
              children: (0, wJ.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, wJ.jsx)("input", {
                  type: "number",
                  min: pJ.H,
                  max: pJ.C,
                  placeholder: xJ("worldBuilder:noWorldBorderLimit"),
                  value: null !== (cJ = eJ.worldBorder) && void 0 !== cJ ? cJ : "",
                  onChange: JJ => {
                    const ZJ = parseInt(JJ.target.value);
                    sJ("worldBorder", isNaN(ZJ) ? null : ZJ)
                  }
                }), (0, wJ.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: xJ("worldBuilder:blocksUnit")
                })]
              })
            }), (0, wJ.jsx)(bJ, {
              label: xJ("classic:disableMobs"),
              caption: xJ("classic:disableMobsDescription"),
              disabled: FJ,
              children: (0, wJ.jsx)(qJ.g, {
                checked: eJ.disableMobs,
                setChecked: JJ => sJ("disableMobs", JJ),
                disabled: FJ
              })
            })]
          }), (0, wJ.jsxs)(LJ, {
            icon: "user-group",
            title: xJ("worldBuilder:playerAndLobbySection"),
            disabled: !WJ,
            children: [(0, wJ.jsx)(bJ, {
              label: xJ("classic:disableKeepInventory"),
              caption: xJ("classic:disableKeepInventoryDescription"),
              disabled: FJ,
              children: (0, wJ.jsx)(qJ.g, {
                checked: eJ.disableKeepInventory,
                setChecked: JJ => sJ("disableKeepInventory", JJ),
                disabled: FJ
              })
            }), (0, wJ.jsx)(bJ, {
              label: xJ("classic:persistInventory"),
              caption: xJ("classic:persistInventoryDescription"),
              disabled: FJ,
              children: (0, wJ.jsx)(jJ.d, {
                controlClassName: "ManageDropdown",
                options: tJ.l.map((JJ => ({
                  value: JJ,
                  label: CJ.h[JJ]
                }))),
                value: eJ.persistInventory,
                onChange: JJ => sJ("persistInventory", JJ.value)
              })
            }), (0, wJ.jsx)(bJ, {
              label: xJ("classic:persistWorld"),
              caption: xJ("classic:persistWorldDescription"),
              disabled: FJ,
              children: (0, wJ.jsx)(qJ.g, {
                checked: eJ.persistWorld,
                setChecked: JJ => sJ("persistWorld", JJ),
                disabled: FJ
              })
            }), gJ.d && eJ.persistWorld && (0, wJ.jsx)(bJ, {
              label: xJ("classic:fluidFlow"),
              caption: xJ("classic:fluidFlowDescription"),
              disabled: FJ,
              children: (0, wJ.jsx)(qJ.g, {
                checked: eJ.enableFluidFlow,
                setChecked: JJ => sJ("enableFluidFlow", JJ),
                disabled: FJ
              })
            }), (0, wJ.jsx)(bJ, {
              label: xJ("classic:disableLobbySpawn"),
              caption: xJ("classic:disableLobbySpawnDescription"),
              disabled: FJ,
              children: (0, wJ.jsx)(qJ.g, {
                checked: eJ.disableLobbySpawn,
                setChecked: JJ => sJ("disableLobbySpawn", JJ),
                disabled: FJ
              })
            }), (0, wJ.jsx)(bJ, {
              label: xJ("classic:hideLobbyCode"),
              caption: xJ("classic:hideLobbyCodeDescription"),
              disabled: FJ,
              children: (0, wJ.jsx)(qJ.g, {
                checked: eJ.hideLobbyCode,
                setChecked: JJ => sJ("hideLobbyCode", JJ),
                disabled: FJ
              })
            })]
          })]
        }), (0, wJ.jsx)(LJ, {
          icon: "layer-group",
          title: xJ("worldBuilder:pluginsSection"),
          disabled: !WJ,
          children: (0, wJ.jsx)(IJ.d, {
            callbacks: iJ,
            disabled: FJ,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var HJ = cJ(5947),
      aJ = cJ(1679),
      vJ = cJ(1591),
      zJ = cJ(4824),
      QJ = cJ(1138),
      VJ = cJ(5787),
      GJ = cJ(5965),
      kJ = cJ(1545),
      dJ = cJ(5957),
      MJ = cJ(5954);
    const YJ = 50,
      uJ = .3;
    async function OJ(JJ) {
      const ZJ = await
      function(JJ) {
        return new Promise(((ZJ, cJ) => {
          const eJ = new FileReader;
          eJ.onload = () => ZJ(eJ.result), eJ.onerror = cJ, eJ.readAsDataURL(JJ)
        }))
      }(JJ), cJ = await
      function(JJ) {
        return new Promise(((ZJ, cJ) => {
          const eJ = new Image;
          eJ.onload = () => ZJ(eJ), eJ.onerror = () => cJ(new Error("Failed to load image")), eJ.src = JJ
        }))
      }(ZJ);
      if (cJ.naturalHeight > cJ.naturalWidth) throw new KJ;
      const eJ = 1024 * YJ,
        {
          dataUrl: sJ,
          finalQuality: nJ
        } = function(JJ, ZJ) {
          const cJ = document.createElement("canvas");
          cJ.width = JJ.naturalWidth, cJ.height = JJ.naturalHeight, cJ.getContext("2d").drawImage(JJ, 0, 0);
          let eJ = .92,
            sJ = cJ.toDataURL("image/jpeg", eJ);
          for (; .75 * sJ.length > ZJ && eJ > .05;) eJ -= .05, sJ = cJ.toDataURL("image/jpeg", eJ);
          return {
            dataUrl: sJ,
            finalQuality: eJ
          }
        }(cJ, eJ);
      if (Math.ceil(.75 * sJ.length) > eJ) throw new lJ;
      return {
        base64Jpg: sJ,
        heavilyCompressed: nJ < uJ
      }
    }
    class KJ extends Error {}
    class lJ extends Error {}

    function NJ(JJ) {
      var ZJ;
      let {
        schematicId: cJ,
        hasReadUploadPolicy: sJ,
        onPolicyValidationError: xJ,
        onThumbnailReady: FJ
      } = JJ;
      const {
        t: SJ
      } = (0, PJ.y)(), [CJ, tJ] = (0, eJ.useState)(null), [gJ, pJ] = (0, eJ.useState)(""), [qJ, jJ] = (0, eJ.useState)(""), [IJ, LJ] = (0, eJ.useState)(!0), [AJ, bJ] = (0, eJ.useState)(!1), EJ = (0, eJ.useRef)(!1), [HJ, aJ] = (0, eJ.useState)(null), [vJ, zJ] = (0, eJ.useState)(!1), [QJ, VJ] = (0, eJ.useState)(!1), kJ = (0, eJ.useRef)(0), {
        getRootProps: dJ,
        getInputProps: MJ,
        isDragActive: YJ
      } = (0, GJ.e)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async JJ => {
          if (0 === JJ.length) return;
          const ZJ = JJ[0],
            cJ = ++kJ.current;
          aJ(null), zJ(!1), tJ(null), pJ(ZJ.name);
          try {
            const JJ = await OJ(ZJ);
            if (cJ !== kJ.current) return;
            tJ(JJ), zJ(JJ.heavilyCompressed)
          } catch (eJ) {
            if (cJ !== kJ.current) return;
            aJ(SJ(eJ instanceof KJ ? "thumbnail:portraitImagesNotAllowed" : eJ instanceof lJ ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), uJ = gJ.length <= 30 ? gJ : `${gJ.slice(0,27)}...`, NJ = null !== (ZJ = null === CJ || void 0 === CJ ? void 0 : CJ.base64Jpg) && void 0 !== ZJ ? ZJ : null, yJ = qJ.trim(), DJ = yJ.length >= hJ.j && yJ.length <= hJ.h, BJ = QJ && !CJ && !HJ, rJ = QJ && !DJ;
      return (0, wJ.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, wJ.jsxs)("div", {
          ...dJ({
            className: RJ()("ThumbnailUploadDropzone", {
              ActiveDrag: YJ,
              ValidationError: BJ
            })
          }),
          children: [(0, wJ.jsx)("input", {
            ...MJ()
          }), !YJ && NJ ? (0, wJ.jsxs)(wJ.Fragment, {
            children: [(0, wJ.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, wJ.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, wJ.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, wJ.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, wJ.jsx)("img", {
                    src: NJ,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, wJ.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, wJ.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, wJ.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, wJ.jsx)("img", {
                    src: NJ,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, wJ.jsxs)("div", {
              children: [(0, wJ.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: uJ
              }), (0, wJ.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: SJ("thumbnail:preview")
              })]
            })]
          }) : (0, wJ.jsxs)(wJ.Fragment, {
            children: [(0, wJ.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, wJ.jsx)(iJ.e, {
                name: "image"
              })
            }), (0, wJ.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: SJ("thumbnail:dragImageHere")
            })]
          })]
        }), BJ && (0, wJ.jsx)("div", {
          className: "ThumbnailUploadError",
          children: SJ("thumbnail:imageRequired")
        }), (0, wJ.jsx)(WJ.d, {
          className: RJ()("ThumbnailUploadNameInput", {
            ValidationError: rJ
          }),
          placeholderText: SJ("thumbnail:thumbnailName"),
          defaultValue: qJ,
          onValueChange: JJ => {
            jJ(JJ)
          },
          maxLength: hJ.h
        }), rJ && (0, wJ.jsx)("div", {
          className: "ThumbnailUploadError",
          children: SJ("thumbnail:nameRequired", {
            min: hJ.j,
            max: hJ.h
          })
        }), (0, wJ.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, wJ.jsx)("input", {
            type: "checkbox",
            checked: IJ,
            onChange: JJ => {
              LJ(JJ.target.checked)
            }
          }), SJ("thumbnail:setAsThumbnailOnceApproved")]
        }), vJ && (0, wJ.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: SJ("thumbnail:heavyCompressionWarning")
        }), HJ && (0, wJ.jsx)("div", {
          className: "ThumbnailUploadError",
          children: HJ
        }), (0, wJ.jsx)(nJ.o, {
          disabled: AJ,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (VJ(!0), !EJ.current && CJ && DJ && sJ) {
              EJ.current = !0, bJ(!0), aJ(null);
              try {
                await FJ(CJ.base64Jpg, yJ, IJ ? cJ : null)
              } catch (JJ) {
                aJ(JJ.errorMessageForUser ? SJ(JJ.errorMessageForUser, JJ.errorMessageTranslationParams) : SJ("thumbnail:failedToUploadImage"))
              } finally {
                EJ.current = !1, bJ(!1)
              }
            } else sJ || xJ()
          },
          children: SJ(AJ ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const yJ = 2e3;

    function DJ(JJ) {
      let {
        schematicId: ZJ,
        ownedThumbnailCount: cJ,
        onClose: sJ,
        onThumbnailReady: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, PJ.y)(), {
        userContext: FJ
      } = (0, QJ.b)(), [SJ, CJ] = (0, eJ.useState)(!1), [tJ, gJ] = (0, eJ.useState)(!1), [pJ, qJ] = (0, eJ.useState)(!1), jJ = (0, eJ.useRef)(), {
        loading: IJ,
        eligibility: LJ
      } = (0, dJ.e)(), AJ = (0, dJ.i)();
      (0, eJ.useEffect)((() => () => {
        clearTimeout(jJ.current)
      }), []);
      const bJ = [];
      FJ.isLoggedIn() || bJ.push(WJ("thumbnail:mustBeLoggedInToUpload")), cJ >= hJ.P && bJ.push(WJ("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: hJ.P
      }));
      const EJ = null === LJ || void 0 === LJ ? void 0 : LJ.thumbnailUploadWait;
      if (EJ && bJ.push(AJ("accountAge" === EJ.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", EJ.until)), !SJ && bJ.length > 0) return (0, wJ.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, wJ.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: WJ("thumbnail:cannotUploadThumbnail")
        }), bJ.map((JJ => (0, wJ.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, wJ.jsx)(iJ.e, {
            name: "triangle-exclamation"
          }), (0, wJ.jsx)("span", {
            children: JJ
          })]
        }, JJ)))]
      });
      if (IJ) return (0, wJ.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, wJ.jsx)(xJ.d, {})
      });
      return (0, wJ.jsxs)("div", {
        className: RJ()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: SJ
        }),
        children: [SJ && (0, wJ.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, wJ.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, wJ.jsx)(iJ.e, {
              name: "check"
            }), (0, wJ.jsx)(kJ.e, {})]
          }), (0, wJ.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: WJ("thumbnail:thumbnailUploaded")
          })]
        }), (0, wJ.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: WJ("thumbnail:uploadThumbnail")
        }), (0, wJ.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, wJ.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, wJ.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: WJ("thumbnail:chooseImage", {
                maxSizeKb: YJ
              })
            }), (0, wJ.jsx)(NJ, {
              schematicId: ZJ,
              hasReadUploadPolicy: tJ,
              onPolicyValidationError: () => {
                qJ(!0)
              },
              onThumbnailReady: async (JJ, ZJ, cJ) => {
                await nJ(JJ, ZJ, cJ), CJ(!0), jJ.current = setTimeout(sJ, yJ)
              }
            })]
          }), (0, wJ.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, wJ.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: WJ("thumbnail:uploadPolicy")
            }), (0, wJ.jsx)(MJ.d, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, wJ.jsxs)("label", {
              className: RJ()("ThumbnailUploadCheckbox Policy", {
                ValidationError: pJ && !tJ
              }),
              children: [(0, wJ.jsx)("input", {
                type: "checkbox",
                checked: tJ,
                onChange: JJ => {
                  gJ(JJ.target.checked)
                }
              }), WJ("thumbnail:agreeToUploadPolicy")]
            }), pJ && !tJ && (0, wJ.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: WJ("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function BJ(JJ) {
      let {
        imageUrl: ZJ,
        thumbnailName: cJ,
        onClose: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, PJ.y)();
      return (0, wJ.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, wJ.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: sJ("thumbnail:deleteThumbnail")
        }), (0, wJ.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== ZJ && (0, wJ.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: ZJ,
            alt: cJ
          }), (0, wJ.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: cJ
          })]
        }), (0, wJ.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: sJ("thumbnail:deleteThumbnailConfirmation")
        }), (0, wJ.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, wJ.jsxs)(nJ.Q, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => eJ(!0),
            children: [(0, wJ.jsx)(iJ.e, {
              name: "trash-can"
            }), " ", sJ("general:delete")]
          }), (0, wJ.jsx)(nJ.i, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => eJ(!1),
            children: sJ("general:cancel")
          })]
        })]
      })
    }
    var rJ = cJ(202);
    const mJ = ["thumbnail:policyFollowGuidelines"],
      fJ = {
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
          policyRows: mJ,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: mJ,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: mJ,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function XJ(JJ) {
      let {
        rejectedThumbnails: ZJ,
        isAcknowledging: cJ,
        onAcknowledge: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, PJ.y)();
      return (0, wJ.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, wJ.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: sJ("thumbnail:rejectedByModerators")
        }), ZJ.map((JJ => (0, wJ.jsx)(UJ, {
          rejected: JJ
        }, JJ.thumbnail.id))), (0, wJ.jsx)(nJ.o, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: eJ,
          disabled: cJ,
          children: cJ ? (0, wJ.jsx)(xJ.d, {}) : sJ("thumbnail:gotIt")
        })]
      })
    }

    function UJ(JJ) {
      var ZJ;
      let {
        rejected: {
          thumbnail: cJ,
          rejection: eJ
        }
      } = JJ;
      const {
        t: sJ
      } = (0, PJ.y)(), nJ = null !== (ZJ = (0, rJ.b)(fJ, eJ.policyId)) && void 0 !== ZJ ? ZJ : fJ["custom-game-bad-thumbnail"], WJ = new Date(eJ.at).toLocaleDateString();
      return (0, wJ.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, wJ.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== cJ.preview && (0, wJ.jsx)("img", {
            src: cJ.preview,
            alt: cJ.name
          }), null === cJ.preview && (0, wJ.jsx)(iJ.e, {
            name: "image-slash"
          })]
        }), (0, wJ.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, wJ.jsx)("div", {
            className: "RejectedThumbnailName",
            children: cJ.name
          }), (0, wJ.jsx)("div", {
            children: null !== eJ.gameName ? sJ("thumbnail:rejectedGameAndDate", {
              game: eJ.gameName,
              date: WJ
            }) : WJ
          }), null !== eJ.reason && (0, wJ.jsx)("div", {
            children: sJ("creatorModeration:moderatorNote", {
              reason: eJ.reason
            })
          }), nJ.policyRows.length > 0 && (0, wJ.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: nJ.policyRows.map((JJ => (0, wJ.jsxs)("li", {
              children: [(0, wJ.jsx)(iJ.e, {
                name: "x"
              }), (0, wJ.jsx)("span", {
                children: sJ(JJ)
              })]
            }, JJ)))
          }), (0, wJ.jsxs)("div", {
            children: [null !== nJ.example && null === eJ.reason && `${sJ(nJ.example)} `, sJ(nJ.fix)]
          })]
        })]
      })
    }
    var TJ = cJ(1215);

    function oJ(JJ) {
      return null !== JJ.preview ? JJ.preview : JJ.approved ? `${TJ.clientSideServerUrls.s3Url}/${(0,aJ.h)(JJ.id)}` : null
    }

    function JZ(JJ) {
      return null !== JJ.pendingKey ? {
        pendingKey: JJ.pendingKey
      } : {
        thumbnailId: JJ.id
      }
    }

    function ZZ(JJ) {
      var ZJ, cJ;
      let {
        schematicData: WJ,
        updateSchematicData: FJ,
        publishFormEnabled: hJ,
        onClose: SJ
      } = JJ;
      const {
        t: CJ
      } = (0, PJ.y)(), {
        userContext: tJ,
        isUserContextUpdating: gJ
      } = (0, QJ.b)(), pJ = (0, zJ.b)(), [qJ, jJ] = (0, eJ.useState)([]), [IJ, LJ] = (0, eJ.useState)([]), [AJ, bJ] = (0, eJ.useState)(!0), [EJ, HJ] = (0, eJ.useState)(!1), [aJ, GJ] = (0, eJ.useState)(null !== (ZJ = WJ.customThumbnailId) && void 0 !== ZJ ? ZJ : null), [kJ, dJ] = (0, eJ.useState)(null), MJ = (0, eJ.useRef)(null !== (cJ = WJ.customThumbnailId) && void 0 !== cJ ? cJ : null), YJ = (0, eJ.useRef)(0), uJ = (0, eJ.useRef)(null), OJ = (0, eJ.useRef)(null), KJ = (0, eJ.useRef)(null), lJ = (0, eJ.useRef)(!1);

      function NJ(JJ, ZJ) {
        KJ.current && (clearTimeout(KJ.current), KJ.current = null), dJ(JJ), null !== JJ && ZJ && (KJ.current = setTimeout((() => {
          dJ(null), KJ.current = null
        }), 5e3))
      }(0, eJ.useEffect)((() => () => {
        clearTimeout(OJ.current), clearTimeout(KJ.current)
      }), []);
      const yJ = (0, eJ.useCallback)((() => {
        bJ(!0), vJ.b.getOwnedThumbnails(tJ).then((JJ => {
          const ZJ = [],
            cJ = [];
          for (const eJ of JJ.thumbnails) eJ.rejection ? ZJ.push({
            thumbnail: eJ,
            rejection: eJ.rejection
          }) : cJ.push(eJ);
          ZJ.sort(((JJ, ZJ) => ZJ.rejection.at - JJ.rejection.at)), cJ.sort(((JJ, ZJ) => {
            const cJ = JJ.approved ? 1 : 0,
              eJ = (ZJ.approved ? 1 : 0) - cJ;
            return 0 !== eJ ? eJ : ZJ.lastUpdatedAt - JJ.lastUpdatedAt
          })), LJ(ZJ), jJ(cJ)
        })).catch((JJ => {
          console.error("Failed to fetch thumbnails:", JJ)
        })).finally((() => {
          bJ(!1)
        }))
      }), [tJ]);
      async function rJ(JJ, ZJ, cJ) {
        return vJ.b.uploadSchematicThumbnail(tJ, JJ, ZJ, cJ).then((() => {
          NJ({
            text: CJ("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), yJ()
        }))
      }

      function mJ() {
        YJ.current = Date.now(), OJ.current = null;
        const JJ = uJ.current;
        uJ.current = null, NJ({
          text: CJ("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), vJ.b.setSchematicThumbnail(tJ, WJ.schematicId, JJ).then((() => {
          pJ.current && (NJ({
            text: CJ("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), MJ.current = JJ, FJ("customThumbnailId", JJ), FJ("customThumbnailBlurhash", void 0), FJ("customThumbnailVariants", void 0))
        })).catch((JJ => {
          pJ.current && (NJ({
            text: JJ.errorMessageForUser ? CJ(JJ.errorMessageForUser, JJ.errorMessageTranslationParams) : CJ("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), GJ(MJ.current))
        }))
      }

      function fJ(JJ) {
        GJ(JJ), uJ.current = JJ;
        const ZJ = Date.now() - YJ.current;
        ZJ >= 1e3 ? mJ() : (NJ({
          text: CJ("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), OJ.current || (OJ.current = setTimeout((() => {
          mJ()
        }), 1e3 - ZJ)))
      }
      return (0, eJ.useEffect)((() => {
        !1 === gJ && yJ()
      }), [gJ, yJ]), (0, wJ.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, wJ.jsxs)("div", {
          className: "SectionTitle",
          children: [CJ("thumbnail:gameThumbnail"), kJ && (0, wJ.jsx)("span", {
            className: RJ()("ThumbnailActionMsg", `ThumbnailActionMsg--${kJ.type}`),
            children: kJ.text
          })]
        }), (0, wJ.jsxs)("div", {
          className: "SectionBody",
          children: [IJ.length > 0 && (0, wJ.jsx)(XJ, {
            rejectedThumbnails: IJ,
            isAcknowledging: EJ,
            onAcknowledge: async function() {
              HJ(!0);
              const JJ = await Promise.allSettled(IJ.map((JJ => {
                let {
                  thumbnail: ZJ
                } = JJ;
                return vJ.b.deleteSchematicThumbnail(tJ, JZ(ZJ))
              })));
              if (!pJ.current) return;
              HJ(!1);
              const ZJ = JJ.filter((JJ => "rejected" === JJ.status));
              ZJ.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", ZJ), NJ({
                text: CJ("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), yJ()
            }
          }), (0, wJ.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, wJ.jsxs)("div", {
              className: RJ()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === aJ
              }),
              onClick: () => fJ(null),
              children: [(0, wJ.jsx)(VJ.d, {
                game: {
                  schematicId: WJ.schematicId,
                  imageBlurhash: WJ.imageBlurhash
                }
              }), (0, wJ.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: CJ("general:default")
              })]
            }), AJ && (0, wJ.jsx)(xJ.d, {}), qJ.map((JJ => {
              var ZJ;
              const cJ = oJ(JJ);
              return (0, wJ.jsxs)("div", {
                className: RJ()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: JJ.approved && aJ === JJ.id,
                  ThumbnailGridItemPending: !JJ.approved
                }),
                onClick: () => {
                  JJ.approved && fJ(JJ.id)
                },
                children: [null !== cJ && (0, wJ.jsx)("img", {
                  src: cJ,
                  alt: JJ.name
                }), (0, wJ.jsx)(nJ.Q, {
                  className: "ThumbnailDeleteButton",
                  onClick: ZJ => async function(JJ, ZJ) {
                    JJ.stopPropagation();
                    const cJ = await sJ.NotificationProvider.showCustomPopup({
                        body: JJ => (0, wJ.jsx)(BJ, {
                          imageUrl: oJ(ZJ),
                          thumbnailName: ZJ.name,
                          onClose: ZJ => {
                            ZJ && (lJ.current = !0), JJ()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: SJ
                      }).getResult(),
                      eJ = lJ.current;
                    lJ.current = !1, eJ && !0 === cJ && (pJ.current && NJ({
                      text: CJ("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), vJ.b.deleteSchematicThumbnail(tJ, JZ(ZJ)).then((() => {
                      pJ.current && (NJ({
                        text: CJ("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== ZJ.id && MJ.current === ZJ.id && fJ(null), yJ())
                    })).catch((JJ => {
                      pJ.current && NJ({
                        text: JJ.errorMessageForUser ? CJ(JJ.errorMessageForUser, JJ.errorMessageTranslationParams) : CJ("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(ZJ, JJ),
                  children: (0, wJ.jsx)(iJ.e, {
                    name: "trash-can"
                  })
                }), JJ.approved && (0, wJ.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: JJ.name
                }), !JJ.approved && (0, wJ.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, wJ.jsx)(iJ.e, {
                    name: "hourglass-clock"
                  })
                }), !JJ.approved && (0, wJ.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [JJ.name, (0, wJ.jsx)("br", {}), CJ("thumbnail:pendingApproval")]
                })]
              }, null !== (ZJ = JJ.id) && void 0 !== ZJ ? ZJ : JJ.pendingKey)
            })), (0, wJ.jsxs)("div", {
              className: RJ()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !hJ
              }),
              onClick: () => {
                hJ && function(JJ) {
                  let {
                    schematicId: ZJ,
                    ownedThumbnailCount: cJ,
                    onThumbnailReady: eJ,
                    onClose: nJ
                  } = JJ;
                  sJ.NotificationProvider.showCustomPopup({
                    body: JJ => (0, wJ.jsx)(DJ, {
                      schematicId: ZJ,
                      ownedThumbnailCount: cJ,
                      onClose: JJ,
                      onThumbnailReady: eJ
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: nJ,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: WJ.schematicId,
                  ownedThumbnailCount: qJ.length,
                  onThumbnailReady: rJ,
                  onClose: SJ
                })
              },
              children: [(0, wJ.jsx)(iJ.e, {
                name: "plus"
              }), (0, wJ.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: CJ("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var cZ = cJ(2333),
      eZ = cJ(5992),
      sZ = cJ(6001),
      nZ = cJ(6032);

    function WZ(JJ) {
      let {
        schematicData: ZJ,
        setTexturePack: cJ,
        initializeTexturePack: sJ,
        publishFormEnabled: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, PJ.y)(), [xJ, FJ] = (0, eJ.useState)(null), [iJ, hJ] = (0, eJ.useState)(null), [SJ, CJ] = (0, eJ.useState)(!1), tJ = (0, zJ.b)(), gJ = nJ && !SJ, pJ = ZJ.customTexturePackKey;

      function qJ(JJ) {
        var ZJ;
        FJ(JJ.metaData.id), hJ(null !== (ZJ = JJ.metaData.fromFolderName) && void 0 !== ZJ ? ZJ : null), (JJ.metaData.id !== cZ.r.CUSTOM || JJ.metaData.fromFolderName) && cJ(JJ)
      }
      return (0, eJ.useEffect)((() => {
        pJ && (CJ(!0), (0, eZ.e)(pJ).then((JJ => {
          var ZJ;
          tJ.current && (JJ ? (FJ(JJ.metaData.id), hJ(null !== (ZJ = JJ.metaData.fromFolderName) && void 0 !== ZJ ? ZJ : null), sJ(JJ)) : console.error(`No texture pack at ${pJ}`))
        })).catch((JJ => {
          console.error("Error fetching texture pack: ", JJ)
        })).finally((() => {
          CJ(!1)
        })))
      }), [pJ, sJ, tJ]), (0, wJ.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, wJ.jsx)("div", {
          className: "SectionTitle",
          children: WJ("customTexturePack:customTexturePack")
        }), (0, wJ.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, wJ.jsx)("div", {
            className: RJ()("TexturePack", {
              Selected: null === xJ && !SJ,
              Disabled: !gJ
            }),
            onClick: () => {
              gJ && (FJ(null), cJ(null), hJ(null))
            },
            children: (0, wJ.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(cZ.r).map((JJ => (0, wJ.jsx)(sZ.f, {
            id: JJ,
            isSelected: JJ === xJ,
            setSelected: qJ,
            disabled: !gJ
          }, JJ)))]
        }), xJ === cZ.r.CUSTOM && (0, wJ.jsx)(nZ.e, {
          folderName: iJ,
          onTexturePackUpdated: qJ,
          disabled: !gJ,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var PZ = cJ(6064);

    function xZ(JJ) {
      var ZJ;
      let {
        gameCategory: cJ,
        setGameCategory: eJ,
        disabled: sJ
      } = JJ;
      const WJ = null !== (ZJ = (0, CJ.jb)(cJ)) && void 0 !== ZJ ? ZJ : "other";
      return (0, wJ.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, wJ.jsx)(qJ.c, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: sJ,
          children: (0, wJ.jsx)(jJ.d, {
            options: CJ.$.map((JJ => ({
              value: JJ,
              label: CJ.Y[JJ]
            }))),
            value: WJ,
            onChange: JJ => {
              JJ.value !== WJ && eJ(CJ.R[JJ.value][0])
            }
          })
        }), (0, wJ.jsx)(qJ.c, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: sJ,
          children: (0, wJ.jsx)("div", {
            className: "GameCategoryOptions",
            children: CJ.R[WJ].map((JJ => (0, wJ.jsx)(nJ.X, {
              active: JJ === cJ,
              onClick: () => {
                eJ(JJ)
              },
              children: (0, CJ.gb)(JJ)
            }, JJ)))
          })
        })]
      })
    }
    var FZ = cJ(5949);

    function iZ(JJ) {
      let {
        editor: ZJ,
        onClose: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, PJ.y)(), {
        schematicData: sJ,
        updateSchematicData: nJ,
        publishFormEnabled: xJ,
        formEnabled: FJ
      } = ZJ;
      return (0, wJ.jsxs)(wJ.Fragment, {
        children: [(0, wJ.jsxs)(LJ, {
          icon: "pen-to-square",
          title: eJ("worldBuilder:basicsSection"),
          disabled: !FJ,
          children: [(0, wJ.jsx)(AJ, {
            label: eJ("general:name"),
            caption: eJ("worldBuilder:schematicNameTagsHint"),
            children: (0, wJ.jsx)(WJ.d, {
              className: "SchematicPageName",
              defaultValue: sJ.name,
              onValueChange: JJ => nJ("name", JJ),
              placeholderText: eJ("worldBuilder:schematicNamePlaceholder"),
              maxLength: hJ.kb
            })
          }), (0, wJ.jsx)(AJ, {
            label: eJ("general:description"),
            children: (0, wJ.jsx)(WJ.d, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: sJ.description,
              onValueChange: JJ => nJ("description", JJ),
              placeholderText: eJ("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: hJ.hb
            })
          }), (0, wJ.jsx)(xZ, {
            gameCategory: sJ.gameCategory,
            setGameCategory: JJ => nJ("gameCategory", JJ),
            disabled: !xJ
          }), !0 === sJ.gamePublished && (0, wJ.jsx)(ZZ, {
            schematicData: sJ,
            updateSchematicData: nJ,
            publishFormEnabled: xJ,
            onClose: function() {
              null === cJ || void 0 === cJ || cJ()
            }
          }), (0, wJ.jsx)(FZ.e, {})]
        }), (0, wJ.jsx)(EJ, {
          schematicData: sJ,
          updateSchematicData: nJ,
          publishFormEnabled: xJ,
          formEnabled: FJ
        }), !0 === sJ.gamePublished && (0, wJ.jsx)(LJ, {
          icon: "palette",
          title: eJ("worldBuilder:texturePackSection"),
          disabled: !FJ,
          children: (0, wJ.jsx)(WZ, {
            schematicData: sJ,
            setTexturePack: ZJ.setTexturePack,
            initializeTexturePack: ZJ.initializeTexturePack,
            publishFormEnabled: xJ
          })
        })]
      })
    }

    function hZ(JJ) {
      let {
        editor: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, PJ.y)(), {
        schematicData: eJ,
        formEnabled: sJ,
        hasUnsavedChanges: WJ,
        publishSuspendedUntil: hJ
      } = ZJ, SJ = (0, dJ.j)(), RJ = !0 === eJ.gamePublished ? hJ : null, CJ = sJ && WJ && null === RJ;
      return (0, wJ.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== RJ && (0, wJ.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: SJ(RJ)
        }), sJ && WJ && null === RJ && (0, wJ.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, wJ.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), cJ("worldBuilder:unsavedChanges")]
        }), (0, wJ.jsx)(FJ.e, {
          tooltipInner: (0, wJ.jsx)("div", {
            className: "SaveButtonTooltip",
            children: cJ(sJ && !WJ ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, wJ.jsxs)(nJ.e, {
            className: "SaveChangesButton",
            onClick: () => ZJ.saveSchematic(eJ.gamePublished),
            disabled: !CJ,
            children: [(0, wJ.jsxs)("span", {
              className: sJ ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, wJ.jsx)(iJ.e, {
                name: "wrench"
              }), " ", cJ("worldBuilder:saveChanges")]
            }), !sJ && (0, wJ.jsx)(xJ.d, {})]
          })
        })]
      })
    }

    function SZ(JJ) {
      let {
        schematic: ZJ,
        onSchematicUpdate: cJ,
        onClose: sJ,
        inSourceWorld: WJ
      } = JJ;
      const {
        t: xJ
      } = (0, PJ.y)();

      function FJ() {
        null === sJ || void 0 === sJ || sJ()
      }
      const iJ = (0, PZ.d)(ZJ, {
        onNavigateAway: FJ,
        inSourceWorld: WJ
      });
      return (0, eJ.useEffect)((() => {
        null === cJ || void 0 === cJ || cJ(iJ.schematicData)
      }), [iJ.schematicData, cJ]), (0, wJ.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, wJ.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, wJ.jsx)(nJ.c, {
            onClick: FJ,
            children: xJ("worldBuilder:back")
          }), (0, wJ.jsx)(LJ, {
            icon: "rocket-launch",
            title: xJ("worldBuilder:actionsSection"),
            disabled: !iJ.formEnabled,
            children: (0, wJ.jsx)(HJ.e, {
              editor: iJ
            })
          }), (0, wJ.jsx)(iZ, {
            editor: iJ,
            onClose: FJ
          })]
        }), (0, wJ.jsx)(hZ, {
          editor: iJ
        })]
      })
    }

    function RZ(JJ) {
      let {
        schematic: ZJ,
        onSchematicUpdate: cJ,
        onClose: eJ,
        inSourceWorld: nJ
      } = JJ;
      sJ.NotificationProvider.showCustomPopup({
        body: JJ => (0, wJ.jsx)(SZ, {
          schematic: ZJ,
          onSchematicUpdate: cJ,
          onClose: JJ,
          inSourceWorld: nJ
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: eJ,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  5947: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => RJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(1201),
      WJ = cJ(1409),
      PJ = cJ(1536),
      xJ = cJ(1440),
      FJ = cJ(1400),
      iJ = cJ(5949),
      hJ = cJ(5957),
      SJ = cJ(1317);

    function RJ(JJ) {
      let {
        editor: ZJ,
        className: cJ,
        publishRefusal: eJ = null
      } = JJ;
      const {
        t: RJ
      } = (0, nJ.y)(), {
        schematicData: CJ,
        formEnabled: tJ,
        publishFormEnabled: gJ,
        publishSuspendedUntil: pJ
      } = ZJ, qJ = !tJ || !gJ, jJ = (0, hJ.j)();
      return (0, SJ.jsxs)("div", {
        className: sJ()("PublishButtonContainer", cJ),
        children: [ZJ.canEditSourceWorld && (0, SJ.jsxs)(PJ.e, {
          onClick: ZJ.editSourceWorld,
          disabled: qJ,
          children: [(0, SJ.jsx)(WJ.e, {
            name: "edit"
          }), " ", RJ("worldBuilder:editSourceWorld")]
        }), !CJ.gamePublished && (0, SJ.jsx)(xJ.e, {
          tooltipInner: (0, SJ.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== eJ && void 0 !== eJ ? eJ : RJ("worldBuilder:publishAsGameDescription")
          }),
          children: (0, SJ.jsxs)(PJ.o, {
            onClick: () => ZJ.saveSchematic(!0),
            disabled: qJ || null !== eJ || null !== pJ,
            children: [(0, SJ.jsx)(WJ.e, {
              name: "rocket-launch"
            }), " ", RJ("worldBuilder:publishAsGame"), " ", (0, SJ.jsx)(WJ.e, {
              name: "info-circle"
            })]
          })
        }), !0 === CJ.gamePublished && (0, SJ.jsxs)(SJ.Fragment, {
          children: [(0, SJ.jsx)(xJ.e, {
            tooltipInner: (0, SJ.jsx)("div", {
              className: "PublishButtonTooltip",
              children: RJ("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, SJ.jsxs)(PJ.Q, {
              onClick: ZJ.unpublishSchematic,
              disabled: qJ,
              children: [(0, SJ.jsx)(WJ.e, {
                name: "rocket-launch"
              }), " ", RJ("worldBuilder:unpublishAsGame"), " ", (0, SJ.jsx)(WJ.e, {
                name: "info-circle"
              })]
            })
          }), (0, SJ.jsxs)(PJ.e, {
            onClick: ZJ.playGame,
            disabled: qJ,
            children: [(0, SJ.jsx)(WJ.e, {
              name: "joystick"
            }), " ", RJ("general:playGame")]
          })]
        }), !tJ && (0, SJ.jsx)(FJ.d, {
          loaderType: "Secondary"
        }), !CJ.gamePublished && null !== pJ && (0, SJ.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: jJ(pJ)
        }), ZJ.askingPublishingPolicy && (0, SJ.jsx)(iJ.b, {
          onAnswer: ZJ.answerPublishingPolicy
        })]
      })
    }
  },
  5992: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(1215);
    async function sJ(JJ) {
      const ZJ = await fetch(`${eJ.clientSideServerUrls.s3Url}/${JJ}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ZJ.status || 403 === ZJ.status) return null;
      if (!ZJ.ok) throw new Error(`Failed to download the texture pack (${ZJ.status})`);
      return await ZJ.json()
    }
  },
  5957: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      i: () => xJ,
      j: () => FJ
    });
    var eJ = cJ(45),
      sJ = cJ(1591),
      nJ = cJ(1201),
      WJ = cJ(1138);

    function PJ() {
      let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: ZJ
      } = (0, WJ.b)(), [cJ, nJ] = (0, eJ.useState)((() => ({
        loading: JJ && ZJ.isLoggedIn(),
        eligibility: null
      })));
      if ((0, eJ.useEffect)((() => {
          if (!JJ || !ZJ.isLoggedIn()) return void nJ({
            loading: !1,
            eligibility: null
          });
          let cJ = !1;
          return sJ.b.getCreatorEligibility(ZJ).then((JJ => {
            cJ || nJ({
              loading: !1,
              eligibility: JJ
            })
          })).catch((JJ => {
            console.warn("Failed to load creator eligibility", JJ), cJ || nJ({
              loading: !1,
              eligibility: null
            })
          })), () => {
            cJ = !0
          }
        }), [ZJ, JJ]), null === cJ.eligibility) return cJ;
      const PJ = Date.now(),
        {
          thumbnailUploadWait: xJ,
          publishSuspendedUntil: FJ
        } = cJ.eligibility;
      return {
        loading: cJ.loading,
        eligibility: {
          thumbnailUploadWait: null !== xJ && xJ.until > PJ ? xJ : null,
          publishSuspendedUntil: null !== FJ && FJ > PJ ? FJ : null
        }
      }
    }

    function xJ() {
      const {
        t: JJ,
        selectedLanguage: ZJ
      } = (0, nJ.y)();
      return (cJ, eJ) => JJ(cJ, {
        date: (0, nJ.c)(ZJ.code, cJ, eJ, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function FJ() {
      const {
        t: JJ,
        selectedLanguage: ZJ
      } = (0, nJ.y)();
      return cJ => {
        const eJ = "worldBuilder:publishSuspended";
        return JJ(eJ, {
          date: (0, nJ.c)(ZJ.code, eJ, cJ, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6064: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => jJ
    });
    var eJ = cJ(45),
      sJ = cJ(1389),
      nJ = cJ(1084),
      WJ = cJ(150),
      PJ = cJ(3048),
      xJ = cJ(1646),
      FJ = cJ(16),
      iJ = cJ(2085),
      hJ = cJ(1591),
      SJ = cJ(5399),
      RJ = cJ(1427),
      CJ = cJ(2013),
      tJ = cJ(1138),
      gJ = cJ(1610),
      pJ = cJ(5957);

    function qJ(JJ, ZJ) {
      return {
        schematicId: JJ.schematicId,
        name: JJ.name,
        description: JJ.description,
        gamePublished: ZJ,
        gameCategory: JJ.gameCategory,
        defaultGamemode: JJ.defaultGamemode,
        voidDeathHeight: JJ.voidDeathHeight,
        disableKeepInventory: JJ.disableKeepInventory,
        disableTpRequests: JJ.disableTpRequests,
        disableLobbySpawn: JJ.disableLobbySpawn,
        disableMobs: JJ.disableMobs,
        disableSpawnProtection: JJ.disableSpawnProtection,
        disableFallDamage: JJ.disableFallDamage,
        worldBorder: JJ.worldBorder,
        hideLobbyCode: JJ.hideLobbyCode,
        enableSmpMarketplace: JJ.enableSmpMarketplace,
        enableSurvivalGuns: JJ.enableSurvivalGuns,
        enableSpawnReset: JJ.enableSpawnReset,
        enableDayNight: JJ.enableDayNight,
        persistWorld: JJ.persistWorld,
        persistInventory: JJ.persistInventory,
        enableFluidFlow: JJ.enableFluidFlow
      }
    }

    function jJ(JJ) {
      var ZJ, cJ;
      let {
        onNavigateAway: jJ,
        inSourceWorld: IJ = !1,
        canManage: wJ = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: LJ
      } = (0, tJ.b)(), AJ = (0, gJ.useNavigatePreserveSearch)(), [bJ, EJ] = (0, eJ.useState)({
        ...JJ
      }), [HJ, aJ] = (0, eJ.useState)("Enter"), [vJ, zJ] = (0, eJ.useState)(void 0), [QJ, VJ] = (0, eJ.useState)(!1), GJ = (0, eJ.useRef)(qJ(JJ, JJ.gamePublished)), kJ = (0, eJ.useRef)(void 0), dJ = "Enter" === HJ, MJ = null !== (ZJ = null === (cJ = (0, pJ.e)(wJ).eligibility) || void 0 === cJ ? void 0 : cJ.publishSuspendedUntil) && void 0 !== ZJ ? ZJ : null, YJ = LJ.playerHasRank("developer") || LJ.playerHasRank("admin") || "Enter" === HJ && !1 !== bJ.schematicContainsSpawnBlock, uJ = void 0 !== vJ && vJ !== kJ.current || JSON.stringify(qJ(bJ, bJ.gamePublished)) !== JSON.stringify(GJ.current);

      function OJ(JJ, ZJ) {
        EJ((cJ => ({
          ...cJ,
          [JJ]: ZJ
        })))
      }
      const KJ = (0, eJ.useCallback)((JJ => {
        kJ.current = JJ, zJ(JJ)
      }), []);

      function lJ() {
        return (0, xJ.v)((0, nJ.u)(bJ.schematicId), bJ)
      }

      function NJ(JJ, ZJ) {
        aJ("Loading");
        const cJ = qJ(bJ, JJ),
          eJ = vJ !== kJ.current ? vJ : void 0;
        hJ.b.updateSchematic(LJ, cJ, eJ, ZJ).then((ZJ => {
          let {
            customTexturePackKey: eJ
          } = ZJ;
          aJ("Success"), OJ("customTexturePackKey", eJ), GJ.current = cJ, kJ.current = void 0, zJ(void 0), !JJ || bJ.gamePublished || jJ || CJ.e.showGamePublished(bJ.name, lJ()), setTimeout((() => {
            OJ("gamePublished", JJ), aJ("Enter")
          }), 1e3)
        })).catch((JJ => {
          if (JJ instanceof WJ.b && JJ.errorMessageForUser === PJ.I && void 0 === ZJ) return aJ("Enter"), void VJ(!0);
          var cJ;
          (console.error("Failed to save schematic:", JJ), aJ("Error"), JJ instanceof WJ.b && JJ.errorMessageForUser) && RJ.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: JJ.errorMessageForUser,
            textOpts: {
              subtitle: null !== (cJ = JJ.errorMessageTranslationParams) && void 0 !== cJ ? cJ : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            aJ("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: bJ,
        updateSchematicData: OJ,
        setTexturePack: zJ,
        initializeTexturePack: KJ,
        updateState: HJ,
        formEnabled: dJ,
        publishFormEnabled: YJ,
        hasUnsavedChanges: uJ,
        publishSuspendedUntil: MJ,
        canEditSourceWorld: !IJ,
        saveSchematic: NJ,
        unpublishSchematic: function() {
          RJ.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((JJ => {
            !0 === JJ && NJ(!1)
          }))
        },
        askingPublishingPolicy: QJ,
        answerPublishingPolicy: function(JJ) {
          VJ(!1), JJ && NJ(!0, PJ.K)
        },
        editSourceWorld: function() {
          aJ("Loading"), SJ.c.getSourceWorld(bJ.schematicId).then((JJ => {
            iJ.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, FJ.m)("other"), AJ((0, sJ.c)("classic", JJ)), null === jJ || void 0 === jJ || jJ()
          })).catch((JJ => {
            console.error("Failed to get source world:", JJ), aJ("Error"), setTimeout((() => {
              aJ("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          iJ.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), AJ(lJ()), null === jJ || void 0 === jJ || jJ()
        }
      }
    }
  },
  5831: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => SJ,
      l: () => xJ,
      n: () => CJ,
      o: () => FJ,
      p: () => RJ
    });
    var eJ = cJ(5833),
      sJ = cJ(5835);
    const nJ = !1,
      WJ = eJ.i.map((JJ => {
        const ZJ = [];
        for (let nJ = 1; nJ <= JJ.reach; nJ++) ZJ.push(sJ.k[(0, eJ.h)(JJ.source, nJ)].id);
        const cJ = "water" === JJ.family;
        return Object.freeze({
          name: JJ.kind,
          family: JJ.family,
          reach: JJ.reach,
          stepTicks: cJ ? 5 : 10,
          slopeDistance: cJ ? 4 : 2,
          sourceId: sJ.k[JJ.source].id,
          fallingId: sJ.k[(0, eJ.d)(JJ.source)].id,
          flowingIds: Object.freeze(ZJ),
          makesSources: cJ,
          stillId: sJ.k[JJ.still].id
        })
      })),
      PJ = new Map;
    for (const tJ of WJ) PJ.set(tJ.sourceId, Object.freeze({
      kind: tJ,
      state: "source",
      distance: 0
    })), PJ.set(tJ.fallingId, Object.freeze({
      kind: tJ,
      state: "falling",
      distance: 0
    })), tJ.flowingIds.forEach(((JJ, ZJ) => {
      PJ.set(JJ, Object.freeze({
        kind: tJ,
        state: "flowing",
        distance: ZJ + 1
      }))
    }));

    function xJ(JJ) {
      return WJ.find((ZJ => ZJ.name === JJ))
    }

    function FJ(JJ) {
      return null === JJ ? void 0 : PJ.get(JJ)
    }
    const iJ = new Uint8Array(65536);
    for (const [tJ, gJ] of PJ) iJ[tJ] = "source" === gJ.state ? 1 : 2;
    const hJ = new Map;
    for (const tJ of WJ) hJ.set(tJ.stillId, tJ.family);

    function SJ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = FJ(JJ)) || void 0 === cJ ? void 0 : cJ.kind.family) && void 0 !== ZJ ? ZJ : RJ(JJ)
    }

    function RJ(JJ) {
      var ZJ;
      return null === JJ ? null : null !== (ZJ = hJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
    }
    sJ.k.Obsidian.id, sJ.k["Messy Stone"].id;

    function CJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let JJ = 0;
        for (const ZJ of WJ) JJ = Math.max(JJ, ZJ.stillId, ZJ.sourceId, ZJ.fallingId, ...ZJ.flowingIds);
        return JJ
      }() + 1;
      const ZJ = new Uint8Array(JJ);
      for (const cJ of WJ) {
        const eJ = ("water" === cJ.family ? 1 : 2) << 4;
        for (const sJ of [cJ.stillId, cJ.sourceId, cJ.fallingId, ...cJ.flowingIds]) sJ < JJ && (ZJ[sJ] = eJ)
      }
      return ZJ
    }
  },
  5816: () => {}
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);