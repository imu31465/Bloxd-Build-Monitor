export const id = 128;
export const ids = [128];
export const modules = {
  6632: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => GF,
      e: () => rF,
      h: () => kF
    });
    IF(6637);
    var KF = IF(1393),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1600),
      iF = (IF(83), IF(5628)),
      bF = IF(1625),
      oF = IF(1490);

    function rF(FF) {
      let {
        children: cF,
        label: IF,
        className: sF,
        circleInfoText: iF,
        disabled: rF,
        onLabelClick: GF
      } = FF;
      const {
        t: kF
      } = (0, KF.F)(), QF = (0, oF.jsxs)("div", {
        className: AF()("Label", {
          ClickableLabel: void 0 !== GF
        }),
        onClick: GF,
        children: [kF(IF), iF && (0, oF.jsx)(bF.b, {
          name: "circle-info"
        })]
      });
      return (0, oF.jsxs)("div", {
        className: AF()("LabeledInput", {
          [sF]: sF,
          DisabledLabelInput: rF
        }),
        children: [iF && (0, oF.jsx)(uF.h, {
          tooltipInner: (0, oF.jsx)("div", {
            className: "LabeledInputTooltip",
            children: kF(iF)
          }),
          children: QF
        }), !iF && QF, cF]
      })
    }

    function GF(FF) {
      let {
        checked: cF,
        setChecked: IF,
        disabled: KF = !1
      } = FF;
      return (0, oF.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": KF || void 0,
        onClick: FF => {
          KF || IF(!cF)
        },
        children: (0, oF.jsx)(iF.c, {
          checked: cF,
          onChange: FF => {
            IF(FF.target.checked)
          },
          disabled: KF
        })
      })
    }

    function kF(FF) {
      let {
        checked: cF,
        setChecked: IF,
        disabled: KF
      } = FF;
      return (0, oF.jsx)("div", {
        className: AF()("SwitchContainer", {
          SwitchContainerDisabled: KF
        }),
        onClick: () => {
          KF || IF(!cF)
        },
        children: (0, oF.jsx)(iF.c, {
          className: "SwitchCheckbox",
          checked: cF,
          onChange: FF => {
            IF(FF.target.checked)
          },
          disabled: !!KF
        })
      })
    }
  },
  6643: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(5949),
      uF = IF(1393),
      iF = IF(1490);
    const bF = [...AF.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function oF(FF) {
      const {
        disabled: cF,
        hideWrapper: IF
      } = FF, {
        t: KF
      } = (0, uF.F)(), oF = FF.advancedMode ? bF.map((cF => [cF, FF.callbacks[cF]])) : AF.l.map((cF => [cF, FF.callbacks[cF]])), GF = (0, iF.jsx)("div", {
        className: sF()("PluginsGrid", {
          SectionBody: !IF
        }),
        children: oF.map((FF => {
          let [IF, KF] = FF;
          return (0, iF.jsx)(rF, {
            plugin: IF,
            callbacks: KF,
            disabled: cF
          }, IF)
        }))
      });
      return IF ? GF : (0, iF.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, iF.jsx)("div", {
          className: "SectionTitle",
          children: KF("worldBuilder:pluginsSection")
        }), GF]
      })
    }

    function rF(FF) {
      let {
        plugin: cF,
        callbacks: {
          isEnabled: IF,
          pR: KF
        },
        disabled: AF
      } = FF;
      const {
        t: bF
      } = (0, uF.F)(), oF = IF();
      return (0, iF.jsxs)("div", {
        className: sF()("PluginCard", {
          PluginCardEnabled: oF,
          PluginCardDisabledForm: AF
        }),
        "data-pad-focusable": !0,
        "aria-disabled": AF || void 0,
        onClick: () => {
          AF || KF(!oF)
        },
        children: [(0, iF.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, iF.jsx)("img", {
            src: `/textures/games/classic/customGames/${cF}.png`,
            alt: cF
          })
        }), (0, iF.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, iF.jsx)("div", {
            className: "PluginCardTitle",
            children: bF(GF[cF])
          }), (0, iF.jsx)("div", {
            className: "PluginCardDescription",
            children: bF(kF[cF])
          })]
        }), (0, iF.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: bF(oF ? "general:on" : "general:off")
        })]
      })
    }
    const GF = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      kF = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6663: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1393),
      uF = IF(1625),
      iF = IF(1490);

    function bF(FF) {
      let {
        textKey: cF,
        allowed: IF
      } = FF;
      const {
        t: KF
      } = (0, AF.F)();
      return (0, iF.jsxs)("li", {
        className: sF()("PolicyListItem", IF ? "Allowed" : "NotAllowed"),
        children: [(0, iF.jsx)(uF.b, {
          name: IF ? "check" : "x"
        }), (0, iF.jsx)("span", {
          children: KF(cF)
        })]
      })
    }

    function oF(FF) {
      let {
        allowed: cF,
        notAllowed: IF
      } = FF;
      return (0, iF.jsxs)("ul", {
        className: "PolicyList",
        children: [cF.map((FF => (0, iF.jsx)(bF, {
          textKey: FF,
          allowed: !0
        }, FF))), IF.map((FF => (0, iF.jsx)(bF, {
          textKey: FF,
          allowed: !1
        }, FF)))]
      })
    }
  },
  6656: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => tF,
      f: () => RF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(103),
      iF = IF(3349),
      bF = IF(1393),
      oF = IF(6632),
      rF = IF(1625),
      GF = IF(1598),
      kF = IF(1714),
      QF = IF(5901),
      YF = IF(6663),
      zF = IF(1490);

    function BF(FF) {
      return (0, uF.createPortal)((0, zF.jsx)(GF.c, {
        ...FF
      }), document.body)
    }
    const JF = iF.z.map((FF => `worldBuilder:publishingPolicy_${FF}`)),
      SF = Object.keys(iF.C).map((FF => `worldBuilder:publishingPolicy_${FF}`));

    function VF(FF) {
      let {
        onScrolledToEnd: cF
      } = FF;
      const IF = (0, KF.useRef)(null),
        {
          after: sF
        } = (0, QF.f)(IF, "y");
      return (0, KF.useEffect)((() => {
        sF || null === cF || void 0 === cF || cF()
      }), [sF, cF]), (0, zF.jsx)("div", {
        ref: IF,
        className: AF()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: sF
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, zF.jsx)(YF.c, {
          allowed: JF,
          notAllowed: SF
        })
      })
    }

    function tF(FF) {
      let {
        onAnswer: cF
      } = FF;
      const [IF, sF] = (0, KF.useState)(!1), [AF, uF] = (0, KF.useState)(!1), iF = (0, KF.useCallback)((() => {
        uF(!0)
      }), []);
      return (0, zF.jsx)(BF, {
        close: () => {
          cF(!1)
        },
        disableExitButton: !0,
        body: (0, zF.jsxs)(GF.f, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !IF,
            onClick: () => {
              cF(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              cF(!1)
            }
          },
          children: [(0, zF.jsx)(VF, {
            onScrolledToEnd: iF
          }), (0, zF.jsx)(oF.e, {
            className: "PublishingPolicyAgree",
            label: AF ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !AF,
            onLabelClick: () => {
              sF(!IF)
            },
            children: (0, zF.jsx)(oF.b, {
              checked: IF,
              setChecked: sF,
              disabled: !AF
            })
          })]
        })
      })
    }

    function RF() {
      const {
        t: FF
      } = (0, bF.F)(), [cF, IF] = (0, KF.useState)(!1);
      return (0, zF.jsxs)(zF.Fragment, {
        children: [(0, zF.jsxs)(kF.T, {
          className: "PublishingPolicyLink",
          onClick: () => {
            IF(!0)
          },
          children: [(0, zF.jsx)(rF.b, {
            name: "shield-halved"
          }), " ", FF("worldBuilder:publishingPolicy")]
        }), cF && (0, zF.jsx)(BF, {
          close: () => {
            IF(!1)
          },
          body: (0, zF.jsx)(GF.f, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, zF.jsx)(VF, {})
          })
        })]
      })
    }
  },
  6627: (FF, cF, IF) => {
    IF.d(cF, {
      h: () => Gc,
      b: () => rc,
      e: () => oc,
      j: () => kc
    });
    var KF = IF(83),
      sF = IF(1590),
      AF = IF(1714),
      uF = IF(1955),
      iF = IF(1393),
      bF = IF(1722),
      oF = IF(1600),
      rF = IF(1625),
      GF = IF(432),
      kF = IF(1294),
      QF = IF.n(kF),
      YF = IF(440),
      zF = IF(5949),
      BF = IF(771),
      JF = IF(6632),
      SF = IF(4942),
      VF = IF(6643),
      tF = IF(1490);

    function RF(FF) {
      let {
        icon: cF,
        title: IF,
        disabled: KF,
        children: sF
      } = FF;
      return (0, tF.jsxs)("div", {
        className: QF()("ManageCard", {
          ManageCardDisabled: KF
        }),
        children: [(0, tF.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, tF.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, tF.jsx)(rF.b, {
              name: cF
            })
          }), (0, tF.jsx)("div", {
            children: (0, tF.jsx)("h2", {
              className: "ManageCardTitle",
              children: IF
            })
          })]
        }), (0, tF.jsxs)("div", {
          className: "ManageCardBody",
          children: [sF, KF && (0, tF.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function pF(FF) {
      let {
        label: cF,
        caption: IF,
        children: KF
      } = FF;
      return (0, tF.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, tF.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: cF
        }), KF, IF && (0, tF.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: IF
        })]
      })
    }

    function fF(FF) {
      let {
        label: cF,
        caption: IF,
        disabled: KF,
        children: sF
      } = FF;
      return (0, tF.jsxs)("div", {
        className: QF()("ManageField", {
          ManageFieldDisabled: KF
        }),
        children: [(0, tF.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, tF.jsx)("div", {
            className: "ManageFieldLabel",
            children: cF
          }), (0, tF.jsx)("div", {
            className: "ManageFieldCaption",
            children: IF
          })]
        }), (0, tF.jsx)("div", {
          className: "ManageFieldControl",
          children: sF
        })]
      })
    }

    function MF(FF) {
      var cF, IF;
      let {
        schematicData: KF,
        updateSchematicData: sF,
        publishFormEnabled: AF,
        formEnabled: uF
      } = FF;
      const {
        t: bF
      } = (0, iF.F)(), oF = !AF, rF = {
        tpRequests: {
          isEnabled: () => !KF.disableTpRequests,
          pR: FF => sF("disableTpRequests", !FF)
        },
        spawnProtection: {
          isEnabled: () => !KF.disableSpawnProtection,
          pR: FF => sF("disableSpawnProtection", !FF)
        },
        spawnReset: {
          isEnabled: () => !!KF.enableSpawnReset,
          pR: FF => sF("enableSpawnReset", FF)
        },
        smpMarketplace: {
          isEnabled: () => !!KF.enableSmpMarketplace,
          pR: FF => sF("enableSmpMarketplace", FF)
        },
        survivalGuns: {
          isEnabled: () => !!KF.enableSurvivalGuns,
          pR: FF => sF("enableSurvivalGuns", FF)
        },
        fallDamage: {
          isEnabled: () => !KF.disableFallDamage,
          pR: FF => sF("disableFallDamage", !FF)
        },
        dayNight: {
          isEnabled: () => !!KF.enableDayNight,
          pR: FF => sF("enableDayNight", FF)
        }
      };
      return (0, tF.jsxs)(tF.Fragment, {
        children: [!1 === KF.schematicContainsSpawnBlock && (0, tF.jsx)("div", {
          className: "ManageWarningBanner",
          children: bF("worldBuilder:mustContainSpawnBlock")
        }), (0, tF.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, tF.jsxs)(RF, {
            icon: "globe",
            title: bF("worldBuilder:worldRulesSection"),
            disabled: !uF,
            children: [(0, tF.jsx)(fF, {
              label: bF("classic:defaultGamemode"),
              caption: bF("classic:defaultGamemodeDescription"),
              disabled: oF,
              children: (0, tF.jsx)(SF.e, {
                controlClassName: "ManageDropdown",
                options: zF.I.map((FF => ({
                  value: FF,
                  label: YF.w[FF]
                }))),
                value: KF.defaultGamemode,
                onChange: FF => sF("defaultGamemode", FF.value)
              })
            }), (0, tF.jsx)(fF, {
              label: bF("classic:voidDeathHeight"),
              caption: bF("classic:voidDeathHeightDescription"),
              disabled: oF,
              children: (0, tF.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, tF.jsx)("input", {
                  type: "number",
                  max: BF.D,
                  value: null !== (cF = KF.voidDeathHeight) && void 0 !== cF ? cF : "",
                  onChange: FF => {
                    const cF = parseInt(FF.target.value);
                    sF("voidDeathHeight", cF)
                  }
                }), (0, tF.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: bF("worldBuilder:blocksUnit")
                })]
              })
            }), (0, tF.jsx)(fF, {
              label: bF("classic:worldBorder"),
              caption: bF("classic:worldBorderDescription"),
              disabled: oF,
              children: (0, tF.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, tF.jsx)("input", {
                  type: "number",
                  min: BF.L,
                  max: BF.E,
                  placeholder: bF("worldBuilder:noWorldBorderLimit"),
                  value: null !== (IF = KF.worldBorder) && void 0 !== IF ? IF : "",
                  onChange: FF => {
                    const cF = parseInt(FF.target.value);
                    sF("worldBorder", isNaN(cF) ? null : cF)
                  }
                }), (0, tF.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: bF("worldBuilder:blocksUnit")
                })]
              })
            }), (0, tF.jsx)(fF, {
              label: bF("classic:disableMobs"),
              caption: bF("classic:disableMobsDescription"),
              disabled: oF,
              children: (0, tF.jsx)(JF.h, {
                checked: KF.disableMobs,
                setChecked: FF => sF("disableMobs", FF),
                disabled: oF
              })
            })]
          }), (0, tF.jsxs)(RF, {
            icon: "user-group",
            title: bF("worldBuilder:playerAndLobbySection"),
            disabled: !uF,
            children: [(0, tF.jsx)(fF, {
              label: bF("classic:disableKeepInventory"),
              caption: bF("classic:disableKeepInventoryDescription"),
              disabled: oF,
              children: (0, tF.jsx)(JF.h, {
                checked: KF.disableKeepInventory,
                setChecked: FF => sF("disableKeepInventory", FF),
                disabled: oF
              })
            }), (0, tF.jsx)(fF, {
              label: bF("classic:persistInventory"),
              caption: bF("classic:persistInventoryDescription"),
              disabled: oF,
              children: (0, tF.jsx)(SF.e, {
                controlClassName: "ManageDropdown",
                options: zF.p.map((FF => ({
                  value: FF,
                  label: YF.k[FF]
                }))),
                value: KF.persistInventory,
                onChange: FF => sF("persistInventory", FF.value)
              })
            }), (0, tF.jsx)(fF, {
              label: bF("classic:persistWorld"),
              caption: bF("classic:persistWorldDescription"),
              disabled: oF,
              children: (0, tF.jsx)(JF.h, {
                checked: KF.persistWorld,
                setChecked: FF => sF("persistWorld", FF),
                disabled: oF
              })
            }), (0, tF.jsx)(fF, {
              label: bF("classic:disableLobbySpawn"),
              caption: bF("classic:disableLobbySpawnDescription"),
              disabled: oF,
              children: (0, tF.jsx)(JF.h, {
                checked: KF.disableLobbySpawn,
                setChecked: FF => sF("disableLobbySpawn", FF),
                disabled: oF
              })
            }), (0, tF.jsx)(fF, {
              label: bF("classic:hideLobbyCode"),
              caption: bF("classic:hideLobbyCodeDescription"),
              disabled: oF,
              children: (0, tF.jsx)(JF.h, {
                checked: KF.hideLobbyCode,
                setChecked: FF => sF("hideLobbyCode", FF),
                disabled: oF
              })
            })]
          })]
        }), (0, tF.jsx)(RF, {
          icon: "layer-group",
          title: bF("worldBuilder:pluginsSection"),
          disabled: !uF,
          children: (0, tF.jsx)(VF.c, {
            callbacks: rF,
            disabled: oF,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var eF = IF(6651),
      DF = IF(1853),
      LF = IF(1756),
      CF = IF(2607),
      xF = IF(1316),
      aF = IF(6604),
      qF = IF(6672),
      PF = IF(1716),
      TF = IF(6665),
      dF = IF(6663);
    const XF = 50,
      yF = .3;
    async function lF(FF) {
      const cF = await
      function(FF) {
        return new Promise(((cF, IF) => {
          const KF = new FileReader;
          KF.onload = () => cF(KF.result), KF.onerror = IF, KF.readAsDataURL(FF)
        }))
      }(FF), IF = await
      function(FF) {
        return new Promise(((cF, IF) => {
          const KF = new Image;
          KF.onload = () => cF(KF), KF.onerror = () => IF(new Error("Failed to load image")), KF.src = FF
        }))
      }(cF);
      if (IF.naturalHeight > IF.naturalWidth) throw new HF;
      const KF = 1024 * XF,
        {
          dataUrl: sF,
          finalQuality: AF
        } = function(FF, cF) {
          const IF = document.createElement("canvas");
          IF.width = FF.naturalWidth, IF.height = FF.naturalHeight, IF.getContext("2d").drawImage(FF, 0, 0);
          let KF = .92,
            sF = IF.toDataURL("image/jpeg", KF);
          for (; .75 * sF.length > cF && KF > .05;) KF -= .05, sF = IF.toDataURL("image/jpeg", KF);
          return {
            dataUrl: sF,
            finalQuality: KF
          }
        }(IF, KF);
      if (Math.ceil(.75 * sF.length) > KF) throw new OF;
      return {
        base64Jpg: sF,
        heavilyCompressed: AF < yF
      }
    }
    class HF extends Error {}
    class OF extends Error {}

    function UF(FF) {
      var cF;
      let {
        schematicId: IF,
        hasReadUploadPolicy: sF,
        onPolicyValidationError: bF,
        onThumbnailReady: oF
      } = FF;
      const {
        t: kF
      } = (0, iF.F)(), [YF, zF] = (0, KF.useState)(null), [BF, JF] = (0, KF.useState)(""), [SF, VF] = (0, KF.useState)(""), [RF, pF] = (0, KF.useState)(!0), [fF, MF] = (0, KF.useState)(!1), eF = (0, KF.useRef)(!1), [DF, LF] = (0, KF.useState)(null), [CF, xF] = (0, KF.useState)(!1), [aF, PF] = (0, KF.useState)(!1), TF = (0, KF.useRef)(0), {
        getRootProps: dF,
        getInputProps: XF,
        isDragActive: yF
      } = (0, qF.b)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async FF => {
          if (0 === FF.length) return;
          const cF = FF[0],
            IF = ++TF.current;
          LF(null), xF(!1), zF(null), JF(cF.name);
          try {
            const FF = await lF(cF);
            if (IF !== TF.current) return;
            zF(FF), xF(FF.heavilyCompressed)
          } catch (KF) {
            if (IF !== TF.current) return;
            LF(kF(KF instanceof HF ? "thumbnail:portraitImagesNotAllowed" : KF instanceof OF ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), UF = BF.length <= 30 ? BF : `${BF.slice(0,27)}...`, hF = null !== (cF = null === YF || void 0 === YF ? void 0 : YF.base64Jpg) && void 0 !== cF ? cF : null, mF = SF.trim(), nF = mF.length >= GF.p && mF.length <= GF.o, ZF = aF && !YF && !DF, jF = aF && !nF;
      return (0, tF.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, tF.jsxs)("div", {
          ...dF({
            className: QF()("ThumbnailUploadDropzone", {
              ActiveDrag: yF,
              ValidationError: ZF
            })
          }),
          children: [(0, tF.jsx)("input", {
            ...XF()
          }), !yF && hF ? (0, tF.jsxs)(tF.Fragment, {
            children: [(0, tF.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, tF.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, tF.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, tF.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, tF.jsx)("img", {
                    src: hF,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, tF.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, tF.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, tF.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, tF.jsx)("img", {
                    src: hF,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, tF.jsxs)("div", {
              children: [(0, tF.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: UF
              }), (0, tF.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: kF("thumbnail:preview")
              })]
            })]
          }) : (0, tF.jsxs)(tF.Fragment, {
            children: [(0, tF.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, tF.jsx)(rF.b, {
                name: "image"
              })
            }), (0, tF.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: kF("thumbnail:dragImageHere")
            })]
          })]
        }), ZF && (0, tF.jsx)("div", {
          className: "ThumbnailUploadError",
          children: kF("thumbnail:imageRequired")
        }), (0, tF.jsx)(uF.b, {
          className: QF()("ThumbnailUploadNameInput", {
            ValidationError: jF
          }),
          placeholderText: kF("thumbnail:thumbnailName"),
          defaultValue: SF,
          onValueChange: FF => {
            VF(FF)
          },
          maxLength: GF.o
        }), jF && (0, tF.jsx)("div", {
          className: "ThumbnailUploadError",
          children: kF("thumbnail:nameRequired", {
            min: GF.p,
            max: GF.o
          })
        }), (0, tF.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, tF.jsx)("input", {
            type: "checkbox",
            checked: RF,
            onChange: FF => {
              pF(FF.target.checked)
            }
          }), kF("thumbnail:setAsThumbnailOnceApproved")]
        }), CF && (0, tF.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: kF("thumbnail:heavyCompressionWarning")
        }), DF && (0, tF.jsx)("div", {
          className: "ThumbnailUploadError",
          children: DF
        }), (0, tF.jsx)(AF.m, {
          disabled: fF,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (PF(!0), !eF.current && YF && nF && sF) {
              eF.current = !0, MF(!0), LF(null);
              try {
                await oF(YF.base64Jpg, mF, RF ? IF : null)
              } catch (FF) {
                LF(FF.errorMessageForUser ? kF(FF.errorMessageForUser, FF.errorMessageTranslationParams) : kF("thumbnail:failedToUploadImage"))
              } finally {
                eF.current = !1, MF(!1)
              }
            } else sF || bF()
          },
          children: kF(fF ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const hF = 2e3;

    function mF(FF) {
      let {
        schematicId: cF,
        ownedThumbnailCount: IF,
        onClose: sF,
        onThumbnailReady: AF
      } = FF;
      const {
        t: uF
      } = (0, iF.F)(), {
        userContext: oF
      } = (0, xF.e)(), [kF, YF] = (0, KF.useState)(!1), [zF, BF] = (0, KF.useState)(!1), [JF, SF] = (0, KF.useState)(!1), VF = (0, KF.useRef)(), {
        loading: RF,
        eligibility: pF
      } = (0, TF.e)(), fF = (0, TF.h)();
      (0, KF.useEffect)((() => () => {
        clearTimeout(VF.current)
      }), []);
      const MF = [];
      oF.isLoggedIn() || MF.push(uF("thumbnail:mustBeLoggedInToUpload")), IF >= GF.T && MF.push(uF("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: GF.T
      }));
      const eF = null === pF || void 0 === pF ? void 0 : pF.thumbnailUploadWait;
      if (eF && MF.push(fF("accountAge" === eF.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", eF.until)), !kF && MF.length > 0) return (0, tF.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, tF.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: uF("thumbnail:cannotUploadThumbnail")
        }), MF.map((FF => (0, tF.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, tF.jsx)(rF.b, {
            name: "triangle-exclamation"
          }), (0, tF.jsx)("span", {
            children: FF
          })]
        }, FF)))]
      });
      if (RF) return (0, tF.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, tF.jsx)(bF.b, {})
      });
      return (0, tF.jsxs)("div", {
        className: QF()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: kF
        }),
        children: [kF && (0, tF.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, tF.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, tF.jsx)(rF.b, {
              name: "check"
            }), (0, tF.jsx)(PF.d, {})]
          }), (0, tF.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: uF("thumbnail:thumbnailUploaded")
          })]
        }), (0, tF.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: uF("thumbnail:uploadThumbnail")
        }), (0, tF.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, tF.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, tF.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: uF("thumbnail:chooseImage", {
                maxSizeKb: XF
              })
            }), (0, tF.jsx)(UF, {
              schematicId: cF,
              hasReadUploadPolicy: zF,
              onPolicyValidationError: () => {
                SF(!0)
              },
              onThumbnailReady: async (FF, cF, IF) => {
                await AF(FF, cF, IF), YF(!0), VF.current = setTimeout(sF, hF)
              }
            })]
          }), (0, tF.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, tF.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: uF("thumbnail:uploadPolicy")
            }), (0, tF.jsx)(dF.c, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, tF.jsxs)("label", {
              className: QF()("ThumbnailUploadCheckbox Policy", {
                ValidationError: JF && !zF
              }),
              children: [(0, tF.jsx)("input", {
                type: "checkbox",
                checked: zF,
                onChange: FF => {
                  BF(FF.target.checked)
                }
              }), uF("thumbnail:agreeToUploadPolicy")]
            }), JF && !zF && (0, tF.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: uF("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function nF(FF) {
      let {
        imageUrl: cF,
        thumbnailName: IF,
        onClose: KF
      } = FF;
      const {
        t: sF
      } = (0, iF.F)();
      return (0, tF.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, tF.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: sF("thumbnail:deleteThumbnail")
        }), (0, tF.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== cF && (0, tF.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: cF,
            alt: IF
          }), (0, tF.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: IF
          })]
        }), (0, tF.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: sF("thumbnail:deleteThumbnailConfirmation")
        }), (0, tF.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, tF.jsxs)(AF.J, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => KF(!0),
            children: [(0, tF.jsx)(rF.b, {
              name: "trash-can"
            }), " ", sF("general:delete")]
          }), (0, tF.jsx)(AF.h, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => KF(!1),
            children: sF("general:cancel")
          })]
        })]
      })
    }
    var ZF = IF(147);
    const jF = ["thumbnail:policyFollowGuidelines"],
      NF = {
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
          policyRows: jF,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: jF,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: jF,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function wF(FF) {
      let {
        rejectedThumbnails: cF,
        isAcknowledging: IF,
        onAcknowledge: KF
      } = FF;
      const {
        t: sF
      } = (0, iF.F)();
      return (0, tF.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, tF.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: sF("thumbnail:rejectedByModerators")
        }), cF.map((FF => (0, tF.jsx)(EF, {
          rejected: FF
        }, FF.thumbnail.id))), (0, tF.jsx)(AF.m, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: KF,
          disabled: IF,
          children: IF ? (0, tF.jsx)(bF.b, {}) : sF("thumbnail:gotIt")
        })]
      })
    }

    function EF(FF) {
      var cF;
      let {
        rejected: {
          thumbnail: IF,
          rejection: KF
        }
      } = FF;
      const {
        t: sF
      } = (0, iF.F)(), AF = null !== (cF = (0, ZF.d)(NF, KF.policyId)) && void 0 !== cF ? cF : NF["custom-game-bad-thumbnail"], uF = new Date(KF.at).toLocaleDateString();
      return (0, tF.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, tF.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== IF.preview && (0, tF.jsx)("img", {
            src: IF.preview,
            alt: IF.name
          }), null === IF.preview && (0, tF.jsx)(rF.b, {
            name: "image-slash"
          })]
        }), (0, tF.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, tF.jsx)("div", {
            className: "RejectedThumbnailName",
            children: IF.name
          }), (0, tF.jsx)("div", {
            children: null !== KF.gameName ? sF("thumbnail:rejectedGameAndDate", {
              game: KF.gameName,
              date: uF
            }) : uF
          }), null !== KF.reason && (0, tF.jsx)("div", {
            children: sF("creatorModeration:moderatorNote", {
              reason: KF.reason
            })
          }), AF.policyRows.length > 0 && (0, tF.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: AF.policyRows.map((FF => (0, tF.jsxs)("li", {
              children: [(0, tF.jsx)(rF.b, {
                name: "x"
              }), (0, tF.jsx)("span", {
                children: sF(FF)
              })]
            }, FF)))
          }), (0, tF.jsxs)("div", {
            children: [null !== AF.example && null === KF.reason && `${sF(AF.example)} `, sF(AF.fix)]
          })]
        })]
      })
    }
    var gF = IF(1400);

    function WF(FF) {
      return null !== FF.preview ? FF.preview : FF.approved ? `${gF.clientSideServerUrls.s3Url}/${(0,DF.f)(FF.id)}` : null
    }

    function vF(FF) {
      return null !== FF.pendingKey ? {
        pendingKey: FF.pendingKey
      } : {
        thumbnailId: FF.id
      }
    }

    function Fc(FF) {
      var cF, IF;
      let {
        schematicData: uF,
        updateSchematicData: oF,
        publishFormEnabled: GF,
        onClose: kF
      } = FF;
      const {
        t: YF
      } = (0, iF.F)(), {
        userContext: zF,
        isUserContextUpdating: BF
      } = (0, xF.e)(), JF = (0, CF.c)(), [SF, VF] = (0, KF.useState)([]), [RF, pF] = (0, KF.useState)([]), [fF, MF] = (0, KF.useState)(!0), [eF, DF] = (0, KF.useState)(!1), [qF, PF] = (0, KF.useState)(null !== (cF = uF.customThumbnailId) && void 0 !== cF ? cF : null), [TF, dF] = (0, KF.useState)(null), XF = (0, KF.useRef)(null !== (IF = uF.customThumbnailId) && void 0 !== IF ? IF : null), yF = (0, KF.useRef)(0), lF = (0, KF.useRef)(null), HF = (0, KF.useRef)(null), OF = (0, KF.useRef)(null), UF = (0, KF.useRef)(!1);

      function hF(FF, cF) {
        OF.current && (clearTimeout(OF.current), OF.current = null), dF(FF), null !== FF && cF && (OF.current = setTimeout((() => {
          dF(null), OF.current = null
        }), 5e3))
      }(0, KF.useEffect)((() => () => {
        clearTimeout(HF.current), clearTimeout(OF.current)
      }), []);
      const ZF = (0, KF.useCallback)((() => {
        MF(!0), LF.d.getOwnedThumbnails(zF).then((FF => {
          const cF = [],
            IF = [];
          for (const KF of FF.thumbnails) KF.rejection ? cF.push({
            thumbnail: KF,
            rejection: KF.rejection
          }) : IF.push(KF);
          cF.sort(((FF, cF) => cF.rejection.at - FF.rejection.at)), IF.sort(((FF, cF) => {
            const IF = FF.approved ? 1 : 0,
              KF = (cF.approved ? 1 : 0) - IF;
            return 0 !== KF ? KF : cF.lastUpdatedAt - FF.lastUpdatedAt
          })), pF(cF), VF(IF)
        })).catch((FF => {
          console.error("Failed to fetch thumbnails:", FF)
        })).finally((() => {
          MF(!1)
        }))
      }), [zF]);
      async function jF(FF, cF, IF) {
        return LF.d.uploadSchematicThumbnail(zF, FF, cF, IF).then((() => {
          hF({
            text: YF("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), ZF()
        }))
      }

      function NF() {
        yF.current = Date.now(), HF.current = null;
        const FF = lF.current;
        lF.current = null, hF({
          text: YF("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), LF.d.setSchematicThumbnail(zF, uF.schematicId, FF).then((() => {
          JF.current && (hF({
            text: YF("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), XF.current = FF, oF("customThumbnailId", FF), oF("customThumbnailBlurhash", void 0), oF("customThumbnailVariants", void 0))
        })).catch((FF => {
          JF.current && (hF({
            text: FF.errorMessageForUser ? YF(FF.errorMessageForUser, FF.errorMessageTranslationParams) : YF("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), PF(XF.current))
        }))
      }

      function EF(FF) {
        PF(FF), lF.current = FF;
        const cF = Date.now() - yF.current;
        cF >= 1e3 ? NF() : (hF({
          text: YF("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), HF.current || (HF.current = setTimeout((() => {
          NF()
        }), 1e3 - cF)))
      }
      return (0, KF.useEffect)((() => {
        !1 === BF && ZF()
      }), [BF, ZF]), (0, tF.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, tF.jsxs)("div", {
          className: "SectionTitle",
          children: [YF("thumbnail:gameThumbnail"), TF && (0, tF.jsx)("span", {
            className: QF()("ThumbnailActionMsg", `ThumbnailActionMsg--${TF.type}`),
            children: TF.text
          })]
        }), (0, tF.jsxs)("div", {
          className: "SectionBody",
          children: [RF.length > 0 && (0, tF.jsx)(wF, {
            rejectedThumbnails: RF,
            isAcknowledging: eF,
            onAcknowledge: async function() {
              DF(!0);
              const FF = await Promise.allSettled(RF.map((FF => {
                let {
                  thumbnail: cF
                } = FF;
                return LF.d.deleteSchematicThumbnail(zF, vF(cF))
              })));
              if (!JF.current) return;
              DF(!1);
              const cF = FF.filter((FF => "rejected" === FF.status));
              cF.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", cF), hF({
                text: YF("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), ZF()
            }
          }), (0, tF.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, tF.jsxs)("div", {
              className: QF()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === qF
              }),
              onClick: () => EF(null),
              children: [(0, tF.jsx)(aF.e, {
                game: {
                  schematicId: uF.schematicId,
                  imageBlurhash: uF.imageBlurhash
                }
              }), (0, tF.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: YF("general:default")
              })]
            }), fF && (0, tF.jsx)(bF.b, {}), SF.map((FF => {
              var cF;
              const IF = WF(FF);
              return (0, tF.jsxs)("div", {
                className: QF()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: FF.approved && qF === FF.id,
                  ThumbnailGridItemPending: !FF.approved
                }),
                onClick: () => {
                  FF.approved && EF(FF.id)
                },
                children: [null !== IF && (0, tF.jsx)("img", {
                  src: IF,
                  alt: FF.name
                }), (0, tF.jsx)(AF.J, {
                  className: "ThumbnailDeleteButton",
                  onClick: cF => async function(FF, cF) {
                    FF.stopPropagation();
                    const IF = await sF.NotificationProvider.showCustomPopup({
                        body: FF => (0, tF.jsx)(nF, {
                          imageUrl: WF(cF),
                          thumbnailName: cF.name,
                          onClose: cF => {
                            cF && (UF.current = !0), FF()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: kF
                      }).getResult(),
                      KF = UF.current;
                    UF.current = !1, KF && !0 === IF && (JF.current && hF({
                      text: YF("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), LF.d.deleteSchematicThumbnail(zF, vF(cF)).then((() => {
                      JF.current && (hF({
                        text: YF("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== cF.id && XF.current === cF.id && EF(null), ZF())
                    })).catch((FF => {
                      JF.current && hF({
                        text: FF.errorMessageForUser ? YF(FF.errorMessageForUser, FF.errorMessageTranslationParams) : YF("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(cF, FF),
                  children: (0, tF.jsx)(rF.b, {
                    name: "trash-can"
                  })
                }), FF.approved && (0, tF.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: FF.name
                }), !FF.approved && (0, tF.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, tF.jsx)(rF.b, {
                    name: "hourglass-clock"
                  })
                }), !FF.approved && (0, tF.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [FF.name, (0, tF.jsx)("br", {}), YF("thumbnail:pendingApproval")]
                })]
              }, null !== (cF = FF.id) && void 0 !== cF ? cF : FF.pendingKey)
            })), (0, tF.jsxs)("div", {
              className: QF()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !GF
              }),
              onClick: () => {
                GF && function(FF) {
                  let {
                    schematicId: cF,
                    ownedThumbnailCount: IF,
                    onThumbnailReady: KF,
                    onClose: AF
                  } = FF;
                  sF.NotificationProvider.showCustomPopup({
                    body: FF => (0, tF.jsx)(mF, {
                      schematicId: cF,
                      ownedThumbnailCount: IF,
                      onClose: FF,
                      onThumbnailReady: KF
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: AF,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: uF.schematicId,
                  ownedThumbnailCount: SF.length,
                  onThumbnailReady: jF,
                  onClose: kF
                })
              },
              children: [(0, tF.jsx)(rF.b, {
                name: "plus"
              }), (0, tF.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: YF("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var cc = IF(2639),
      Ic = IF(6703),
      Kc = IF(6706),
      sc = IF(6748);

    function Ac(FF) {
      let {
        schematicData: cF,
        setTexturePack: IF,
        initializeTexturePack: sF,
        publishFormEnabled: AF
      } = FF;
      const {
        t: uF
      } = (0, iF.F)(), [bF, oF] = (0, KF.useState)(null), [rF, GF] = (0, KF.useState)(null), [kF, YF] = (0, KF.useState)(!1), zF = (0, CF.c)(), BF = AF && !kF, JF = cF.customTexturePackKey;

      function SF(FF) {
        var cF;
        oF(FF.metaData.id), GF(null !== (cF = FF.metaData.fromFolderName) && void 0 !== cF ? cF : null), (FF.metaData.id !== cc.o.CUSTOM || FF.metaData.fromFolderName) && IF(FF)
      }
      return (0, KF.useEffect)((() => {
        JF && (YF(!0), (0, Ic.d)(JF).then((FF => {
          var cF;
          zF.current && (FF ? (oF(FF.metaData.id), GF(null !== (cF = FF.metaData.fromFolderName) && void 0 !== cF ? cF : null), sF(FF)) : console.error(`No texture pack at ${JF}`))
        })).catch((FF => {
          console.error("Error fetching texture pack: ", FF)
        })).finally((() => {
          YF(!1)
        })))
      }), [JF, sF, zF]), (0, tF.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, tF.jsx)("div", {
          className: "SectionTitle",
          children: uF("customTexturePack:customTexturePack")
        }), (0, tF.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, tF.jsx)("div", {
            className: QF()("TexturePack", {
              Selected: null === bF && !kF,
              Disabled: !BF
            }),
            onClick: () => {
              BF && (oF(null), IF(null), GF(null))
            },
            children: (0, tF.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(cc.o).map((FF => (0, tF.jsx)(Kc.d, {
            id: FF,
            isSelected: FF === bF,
            setSelected: SF,
            disabled: !BF
          }, FF)))]
        }), bF === cc.o.CUSTOM && (0, tF.jsx)(sc.e, {
          folderName: rF,
          onTexturePackUpdated: SF,
          disabled: !BF,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var uc = IF(6779);

    function ic(FF) {
      var cF;
      let {
        gameCategory: IF,
        setGameCategory: KF,
        disabled: sF
      } = FF;
      const uF = null !== (cF = (0, YF.qb)(IF)) && void 0 !== cF ? cF : "other";
      return (0, tF.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, tF.jsx)(JF.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: sF,
          children: (0, tF.jsx)(SF.e, {
            options: YF.gb.map((FF => ({
              value: FF,
              label: YF.eb[FF]
            }))),
            value: uF,
            onChange: FF => {
              FF.value !== uF && KF(YF.ab[FF.value][0])
            }
          })
        }), (0, tF.jsx)(JF.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: sF,
          children: (0, tF.jsx)("div", {
            className: "GameCategoryOptions",
            children: YF.ab[uF].map((FF => (0, tF.jsx)(AF.T, {
              active: FF === IF,
              onClick: () => {
                KF(FF)
              },
              children: (0, YF.mb)(FF)
            }, FF)))
          })
        })]
      })
    }
    var bc = IF(6656);

    function oc(FF) {
      let {
        editor: cF,
        onClose: IF
      } = FF;
      const {
        t: KF
      } = (0, iF.F)(), {
        schematicData: sF,
        updateSchematicData: AF,
        publishFormEnabled: bF,
        formEnabled: oF
      } = cF;
      return (0, tF.jsxs)(tF.Fragment, {
        children: [(0, tF.jsxs)(RF, {
          icon: "pen-to-square",
          title: KF("worldBuilder:basicsSection"),
          disabled: !oF,
          children: [(0, tF.jsx)(pF, {
            label: KF("general:name"),
            caption: KF("worldBuilder:schematicNameTagsHint"),
            children: (0, tF.jsx)(uF.b, {
              className: "SchematicPageName",
              defaultValue: sF.name,
              onValueChange: FF => AF("name", FF),
              placeholderText: KF("worldBuilder:schematicNamePlaceholder"),
              maxLength: GF.ob
            })
          }), (0, tF.jsx)(pF, {
            label: KF("general:description"),
            children: (0, tF.jsx)(uF.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: sF.description,
              onValueChange: FF => AF("description", FF),
              placeholderText: KF("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: GF.mb
            })
          }), (0, tF.jsx)(ic, {
            gameCategory: sF.gameCategory,
            setGameCategory: FF => AF("gameCategory", FF),
            disabled: !bF
          }), !0 === sF.gamePublished && (0, tF.jsx)(Fc, {
            schematicData: sF,
            updateSchematicData: AF,
            publishFormEnabled: bF,
            onClose: function() {
              null === IF || void 0 === IF || IF()
            }
          }), (0, tF.jsx)(bc.f, {})]
        }), (0, tF.jsx)(MF, {
          schematicData: sF,
          updateSchematicData: AF,
          publishFormEnabled: bF,
          formEnabled: oF
        }), !0 === sF.gamePublished && (0, tF.jsx)(RF, {
          icon: "palette",
          title: KF("worldBuilder:texturePackSection"),
          disabled: !oF,
          children: (0, tF.jsx)(Ac, {
            schematicData: sF,
            setTexturePack: cF.setTexturePack,
            initializeTexturePack: cF.initializeTexturePack,
            publishFormEnabled: bF
          })
        })]
      })
    }

    function rc(FF) {
      let {
        editor: cF
      } = FF;
      const {
        t: IF
      } = (0, iF.F)(), {
        schematicData: KF,
        formEnabled: sF,
        hasUnsavedChanges: uF,
        publishSuspendedUntil: GF
      } = cF, kF = (0, TF.l)(), QF = !0 === KF.gamePublished ? GF : null, YF = sF && uF && null === QF;
      return (0, tF.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== QF && (0, tF.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: kF(QF)
        }), sF && uF && null === QF && (0, tF.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, tF.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), IF("worldBuilder:unsavedChanges")]
        }), (0, tF.jsx)(oF.h, {
          tooltipInner: (0, tF.jsx)("div", {
            className: "SaveButtonTooltip",
            children: IF(sF && !uF ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, tF.jsxs)(AF.e, {
            className: "SaveChangesButton",
            onClick: () => cF.saveSchematic(KF.gamePublished),
            disabled: !YF,
            children: [(0, tF.jsxs)("span", {
              className: sF ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, tF.jsx)(rF.b, {
                name: "wrench"
              }), " ", IF("worldBuilder:saveChanges")]
            }), !sF && (0, tF.jsx)(bF.b, {})]
          })
        })]
      })
    }

    function Gc(FF) {
      let {
        schematic: cF,
        onSchematicUpdate: IF,
        onClose: sF,
        inSourceWorld: uF,
        presetGameCategory: bF
      } = FF;
      const {
        t: oF
      } = (0, iF.F)();

      function rF() {
        null === sF || void 0 === sF || sF()
      }
      const GF = (0, uc.c)(cF, {
        onNavigateAway: rF,
        inSourceWorld: uF,
        presetGameCategory: bF
      });
      return (0, KF.useEffect)((() => {
        null === IF || void 0 === IF || IF(GF.schematicData)
      }), [GF.schematicData, IF]), (0, tF.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, tF.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, tF.jsx)(AF.d, {
            onClick: rF,
            children: oF("worldBuilder:back")
          }), (0, tF.jsx)(RF, {
            icon: "rocket-launch",
            title: oF("worldBuilder:actionsSection"),
            disabled: !GF.formEnabled,
            children: (0, tF.jsx)(eF.d, {
              editor: GF
            })
          }), (0, tF.jsx)(oc, {
            editor: GF,
            onClose: rF
          })]
        }), (0, tF.jsx)(rc, {
          editor: GF
        })]
      })
    }

    function kc(FF) {
      let {
        schematic: cF,
        onSchematicUpdate: IF,
        onClose: KF,
        inSourceWorld: AF,
        presetGameCategory: uF
      } = FF;
      sF.NotificationProvider.showCustomPopup({
        body: FF => (0, tF.jsx)(Gc, {
          schematic: cF,
          onSchematicUpdate: IF,
          onClose: FF,
          inSourceWorld: AF,
          presetGameCategory: uF
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: KF,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6651: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => QF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1393),
      uF = IF(1625),
      iF = IF(1714),
      bF = IF(1600),
      oF = IF(1722),
      rF = IF(6656),
      GF = IF(6665),
      kF = IF(1490);

    function QF(FF) {
      let {
        editor: cF,
        className: IF,
        publishRefusal: KF = null
      } = FF;
      const {
        t: QF
      } = (0, AF.F)(), {
        schematicData: YF,
        formEnabled: zF,
        publishFormEnabled: BF,
        publishSuspendedUntil: JF
      } = cF, SF = !zF || !BF, VF = (0, GF.l)();
      return (0, kF.jsxs)("div", {
        className: sF()("PublishButtonContainer", IF),
        children: [cF.canEditSourceWorld && (0, kF.jsxs)(iF.e, {
          onClick: cF.editSourceWorld,
          disabled: !zF,
          children: [(0, kF.jsx)(uF.b, {
            name: "edit"
          }), " ", QF("worldBuilder:editSourceWorld")]
        }), !YF.gamePublished && (0, kF.jsx)(bF.h, {
          tooltipInner: (0, kF.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== KF && void 0 !== KF ? KF : QF("worldBuilder:publishAsGameDescription")
          }),
          children: (0, kF.jsxs)(iF.m, {
            onClick: () => cF.saveSchematic(!0),
            disabled: SF || null !== KF || null !== JF,
            children: [(0, kF.jsx)(uF.b, {
              name: "rocket-launch"
            }), " ", QF("worldBuilder:publishAsGame"), " ", (0, kF.jsx)(uF.b, {
              name: "info-circle"
            })]
          })
        }), !0 === YF.gamePublished && (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsx)(bF.h, {
            tooltipInner: (0, kF.jsx)("div", {
              className: "PublishButtonTooltip",
              children: QF("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, kF.jsxs)(iF.J, {
              onClick: cF.unpublishSchematic,
              disabled: SF,
              children: [(0, kF.jsx)(uF.b, {
                name: "rocket-launch"
              }), " ", QF("worldBuilder:unpublishAsGame"), " ", (0, kF.jsx)(uF.b, {
                name: "info-circle"
              })]
            })
          }), (0, kF.jsxs)(iF.e, {
            onClick: cF.playGame,
            disabled: SF,
            children: [(0, kF.jsx)(uF.b, {
              name: "joystick"
            }), " ", QF("general:playGame")]
          })]
        }), !zF && (0, kF.jsx)(oF.b, {
          loaderType: "Secondary"
        }), !YF.gamePublished && null !== JF && (0, kF.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: VF(JF)
        }), cF.askingPublishingPolicy && (0, kF.jsx)(rF.d, {
          onAnswer: cF.answerPublishingPolicy
        })]
      })
    }
  },
  6703: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      f: () => AF
    });
    var KF = IF(1400),
      sF = IF(1756);
    async function AF(FF, cF) {
      try {
        return await sF.d.getGame(FF, cF, !0)
      } catch (IF) {
        if ((0, sF.g)(IF)) throw IF;
        return console.error("Failed to get game, asking again", IF), await sF.d.getGame(FF, cF, !0)
      }
    }
    async function uF(FF) {
      const cF = await fetch(`${KF.clientSideServerUrls.s3Url}/${FF}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === cF.status || 403 === cF.status) return null;
      if (!cF.ok) throw new Error(`Failed to download the texture pack (${cF.status})`);
      return await cF.json()
    }
  },
  6665: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF,
      l: () => oF
    });
    var KF = IF(83),
      sF = IF(1756),
      AF = IF(1393),
      uF = IF(1316);

    function iF() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: cF
      } = (0, uF.e)(), [IF, AF] = (0, KF.useState)((() => ({
        loading: FF && cF.isLoggedIn(),
        eligibility: null
      })));
      if ((0, KF.useEffect)((() => {
          if (!FF || !cF.isLoggedIn()) return void AF({
            loading: !1,
            eligibility: null
          });
          let IF = !1;
          return sF.d.getCreatorEligibility(cF).then((FF => {
            IF || AF({
              loading: !1,
              eligibility: FF
            })
          })).catch((FF => {
            console.warn("Failed to load creator eligibility", FF), IF || AF({
              loading: !1,
              eligibility: null
            })
          })), () => {
            IF = !0
          }
        }), [cF, FF]), null === IF.eligibility) return IF;
      const iF = Date.now(),
        {
          thumbnailUploadWait: bF,
          publishSuspendedUntil: oF
        } = IF.eligibility;
      return {
        loading: IF.loading,
        eligibility: {
          thumbnailUploadWait: null !== bF && bF.until > iF ? bF : null,
          publishSuspendedUntil: null !== oF && oF > iF ? oF : null
        }
      }
    }

    function bF() {
      const {
        t: FF,
        selectedLanguage: cF
      } = (0, AF.F)();
      return (IF, KF) => FF(IF, {
        date: (0, AF.g)(cF.code, IF, KF, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function oF() {
      const {
        t: FF,
        selectedLanguage: cF
      } = (0, AF.F)();
      return IF => {
        const KF = "worldBuilder:publishSuspended";
        return FF(KF, {
          date: (0, AF.g)(cF.code, KF, IF, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6779: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => VF
    });
    var KF = IF(83),
      sF = IF(137),
      AF = IF(759),
      uF = IF(727),
      iF = IF(3349),
      bF = IF(1807),
      oF = IF(26),
      rF = IF(2300),
      GF = IF(1756),
      kF = IF(5910),
      QF = IF(1590),
      YF = IF(2196),
      zF = IF(1316),
      BF = IF(1775),
      JF = IF(6665);

    function SF(FF, cF) {
      return {
        schematicId: FF.schematicId,
        name: FF.name,
        description: FF.description,
        gamePublished: cF,
        gameCategory: FF.gameCategory,
        defaultGamemode: FF.defaultGamemode,
        voidDeathHeight: FF.voidDeathHeight,
        disableKeepInventory: FF.disableKeepInventory,
        disableTpRequests: FF.disableTpRequests,
        disableLobbySpawn: FF.disableLobbySpawn,
        disableMobs: FF.disableMobs,
        disableSpawnProtection: FF.disableSpawnProtection,
        disableFallDamage: FF.disableFallDamage,
        worldBorder: FF.worldBorder,
        hideLobbyCode: FF.hideLobbyCode,
        enableSmpMarketplace: FF.enableSmpMarketplace,
        enableSurvivalGuns: FF.enableSurvivalGuns,
        enableSpawnReset: FF.enableSpawnReset,
        enableDayNight: FF.enableDayNight,
        persistWorld: FF.persistWorld,
        persistInventory: FF.persistInventory
      }
    }

    function VF(FF) {
      var cF, IF;
      let {
        onNavigateAway: VF,
        inSourceWorld: tF = !1,
        canManage: RF = !0,
        presetGameCategory: pF = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: fF
      } = (0, zF.e)(), MF = (0, BF.useNavigatePreserveSearch)(), [eF, DF] = (0, KF.useState)({
        ...FF,
        gameCategory: null !== pF && void 0 !== pF ? pF : FF.gameCategory
      }), [LF, CF] = (0, KF.useState)("Enter"), [xF, aF] = (0, KF.useState)(void 0), [qF, PF] = (0, KF.useState)(!1), TF = (0, KF.useRef)(SF(FF, FF.gamePublished)), dF = (0, KF.useRef)(void 0), XF = "Enter" === LF, yF = null !== (cF = null === (IF = (0, JF.e)(RF).eligibility) || void 0 === IF ? void 0 : IF.publishSuspendedUntil) && void 0 !== cF ? cF : null, lF = fF.playerHasRank("developer") || fF.playerHasRank("admin") || "Enter" === LF && !1 !== eF.schematicContainsSpawnBlock, HF = void 0 !== xF && xF !== dF.current || JSON.stringify(SF(eF, eF.gamePublished)) !== JSON.stringify(TF.current);

      function OF(FF, cF) {
        DF((IF => ({
          ...IF,
          [FF]: cF
        })))
      }
      const UF = (0, KF.useCallback)((FF => {
        dF.current = FF, aF(FF)
      }), []);

      function hF() {
        return (0, bF.D)((0, AF.x)(eF.schematicId), eF)
      }

      function mF(FF, cF) {
        CF("Loading");
        const IF = SF(eF, FF),
          KF = xF !== dF.current ? xF : void 0;
        GF.d.updateSchematic(fF, IF, KF, cF).then((cF => {
          let {
            customTexturePackKey: KF
          } = cF;
          CF("Success"), OF("customTexturePackKey", KF), TF.current = IF, dF.current = void 0, aF(void 0), !FF || eF.gamePublished || VF || YF.j.showGamePublished(eF.name, hF()), setTimeout((() => {
            OF("gamePublished", FF), CF("Enter")
          }), 1e3)
        })).catch((FF => {
          if (FF instanceof uF.d && FF.errorMessageForUser === iF.D && void 0 === cF) return CF("Enter"), void PF(!0);
          var IF;
          (console.error("Failed to save schematic:", FF), CF("Error"), FF instanceof uF.d && FF.errorMessageForUser) && QF.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: FF.errorMessageForUser,
            textOpts: {
              subtitle: null !== (IF = FF.errorMessageTranslationParams) && void 0 !== IF ? IF : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            CF("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: eF,
        updateSchematicData: OF,
        setTexturePack: aF,
        initializeTexturePack: UF,
        updateState: LF,
        formEnabled: XF,
        publishFormEnabled: lF,
        hasUnsavedChanges: HF,
        publishSuspendedUntil: yF,
        canEditSourceWorld: !tF,
        saveSchematic: mF,
        unpublishSchematic: function() {
          QF.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((FF => {
            !0 === FF && mF(!1)
          }))
        },
        askingPublishingPolicy: qF,
        answerPublishingPolicy: function(FF) {
          PF(!1), FF && mF(!0, iF.F)
        },
        editSourceWorld: function() {
          CF("Loading"), kF.e.getSourceWorld(eF.schematicId).then((FF => {
            rF.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, oF.j)("other"), MF((0, sF.d)("classic", FF)), null === VF || void 0 === VF || VF()
          })).catch((FF => {
            console.error("Failed to get source world:", FF), CF("Error"), setTimeout((() => {
              CF("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          rF.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), MF(hF()), null === VF || void 0 === VF || VF()
        }
      }
    }
  },
  6637: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);