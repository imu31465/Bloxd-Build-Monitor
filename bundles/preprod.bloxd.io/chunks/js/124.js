export const id = 124;
export const ids = [124];
export const modules = {
  6203: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => qF,
      d: () => CF,
      f: () => gF
    });
    pF(6207);
    var HF = pF(1314),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1587),
      tF = (pF(51), pF(5463)),
      KF = pF(1550),
      zF = pF(1429);

    function CF(FF) {
      let {
        children: jF,
        label: pF,
        className: oF,
        circleInfoText: tF,
        disabled: CF,
        onLabelClick: qF
      } = FF;
      const {
        t: gF
      } = (0, HF.C)(), iF = (0, zF.jsxs)("div", {
        className: vF()("Label", {
          ClickableLabel: void 0 !== qF
        }),
        onClick: qF,
        children: [gF(pF), tF && (0, zF.jsx)(KF.e, {
          name: "circle-info"
        })]
      });
      return (0, zF.jsxs)("div", {
        className: vF()("LabeledInput", {
          [oF]: oF,
          DisabledLabelInput: CF
        }),
        children: [tF && (0, zF.jsx)(WF.f, {
          tooltipInner: (0, zF.jsx)("div", {
            className: "LabeledInputTooltip",
            children: gF(tF)
          }),
          children: iF
        }), !tF && iF, jF]
      })
    }

    function qF(FF) {
      let {
        checked: jF,
        setChecked: pF,
        disabled: HF = !1
      } = FF;
      return (0, zF.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": HF || void 0,
        onClick: FF => {
          HF || pF(!jF)
        },
        children: (0, zF.jsx)(tF.e, {
          checked: jF,
          onChange: FF => {
            pF(FF.target.checked)
          },
          disabled: HF
        })
      })
    }

    function gF(FF) {
      let {
        checked: jF,
        setChecked: pF,
        disabled: HF
      } = FF;
      return (0, zF.jsx)("div", {
        className: vF()("SwitchContainer", {
          SwitchContainerDisabled: HF
        }),
        onClick: () => {
          HF || pF(!jF)
        },
        children: (0, zF.jsx)(tF.e, {
          className: "SwitchCheckbox",
          checked: jF,
          onChange: FF => {
            pF(FF.target.checked)
          },
          disabled: !!HF
        })
      })
    }
  },
  6209: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => zF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(5785),
      WF = pF(1314),
      tF = pF(1429);
    const KF = [...vF.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function zF(FF) {
      const {
        disabled: jF,
        hideWrapper: pF
      } = FF, {
        t: HF
      } = (0, WF.C)(), zF = FF.advancedMode ? KF.map((jF => [jF, FF.callbacks[jF]])) : vF.i.map((jF => [jF, FF.callbacks[jF]])), qF = (0, tF.jsx)("div", {
        className: oF()("PluginsGrid", {
          SectionBody: !pF
        }),
        children: zF.map((FF => {
          let [pF, HF] = FF;
          return (0, tF.jsx)(CF, {
            plugin: pF,
            callbacks: HF,
            disabled: jF
          }, pF)
        }))
      });
      return pF ? qF : (0, tF.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, tF.jsx)("div", {
          className: "SectionTitle",
          children: HF("worldBuilder:pluginsSection")
        }), qF]
      })
    }

    function CF(FF) {
      let {
        plugin: jF,
        callbacks: {
          isEnabled: pF,
          gR: HF
        },
        disabled: vF
      } = FF;
      const {
        t: KF
      } = (0, WF.C)(), zF = pF();
      return (0, tF.jsxs)("div", {
        className: oF()("PluginCard", {
          PluginCardEnabled: zF,
          PluginCardDisabledForm: vF
        }),
        "data-pad-focusable": !0,
        "aria-disabled": vF || void 0,
        onClick: () => {
          vF || HF(!zF)
        },
        children: [(0, tF.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, tF.jsx)("img", {
            src: `/textures/games/classic/customGames/${jF}.png`,
            alt: jF
          })
        }), (0, tF.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, tF.jsx)("div", {
            className: "PluginCardTitle",
            children: KF(qF[jF])
          }), (0, tF.jsx)("div", {
            className: "PluginCardDescription",
            children: KF(gF[jF])
          })]
        }), (0, tF.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: KF(zF ? "general:on" : "general:off")
        })]
      })
    }
    const qF = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      gF = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6229: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1314),
      WF = pF(1550),
      tF = pF(1429);

    function KF(FF) {
      let {
        textKey: jF,
        allowed: pF
      } = FF;
      const {
        t: HF
      } = (0, vF.C)();
      return (0, tF.jsxs)("li", {
        className: oF()("PolicyListItem", pF ? "Allowed" : "NotAllowed"),
        children: [(0, tF.jsx)(WF.e, {
          name: pF ? "check" : "x"
        }), (0, tF.jsx)("span", {
          children: HF(jF)
        })]
      })
    }

    function zF(FF) {
      let {
        allowed: jF,
        notAllowed: pF
      } = FF;
      return (0, tF.jsxs)("ul", {
        className: "PolicyList",
        children: [jF.map((FF => (0, tF.jsx)(KF, {
          textKey: FF,
          allowed: !0
        }, FF))), pF.map((FF => (0, tF.jsx)(KF, {
          textKey: FF,
          allowed: !1
        }, FF)))]
      })
    }
  },
  6221: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => DF,
      g: () => hF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(68),
      tF = pF(3128),
      KF = pF(1314),
      zF = pF(6203),
      CF = pF(1550),
      qF = pF(1579),
      gF = pF(1665),
      iF = pF(5738),
      lF = pF(6229),
      sF = pF(1429);

    function ZF(FF) {
      return (0, WF.createPortal)((0, sF.jsx)(qF.b, {
        ...FF
      }), document.body)
    }
    const yF = tF.B.map((FF => `worldBuilder:publishingPolicy_${FF}`)),
      JF = Object.keys(tF.C).map((FF => `worldBuilder:publishingPolicy_${FF}`));

    function RF(FF) {
      let {
        onScrolledToEnd: jF
      } = FF;
      const pF = (0, HF.useRef)(null),
        {
          after: oF
        } = (0, iF.d)(pF, "y");
      return (0, HF.useEffect)((() => {
        oF || null === jF || void 0 === jF || jF()
      }), [oF, jF]), (0, sF.jsx)("div", {
        ref: pF,
        className: vF()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: oF
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, sF.jsx)(lF.d, {
          allowed: yF,
          notAllowed: JF
        })
      })
    }

    function DF(FF) {
      let {
        onAnswer: jF
      } = FF;
      const [pF, oF] = (0, HF.useState)(!1), [vF, WF] = (0, HF.useState)(!1), tF = (0, HF.useCallback)((() => {
        WF(!0)
      }), []);
      return (0, sF.jsx)(ZF, {
        close: () => {
          jF(!1)
        },
        disableExitButton: !0,
        body: (0, sF.jsxs)(qF.f, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !pF,
            onClick: () => {
              jF(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              jF(!1)
            }
          },
          children: [(0, sF.jsx)(RF, {
            onScrolledToEnd: tF
          }), (0, sF.jsx)(zF.d, {
            className: "PublishingPolicyAgree",
            label: vF ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !vF,
            onLabelClick: () => {
              oF(!pF)
            },
            children: (0, sF.jsx)(zF.c, {
              checked: pF,
              setChecked: oF,
              disabled: !vF
            })
          })]
        })
      })
    }

    function hF() {
      const {
        t: FF
      } = (0, KF.C)(), [jF, pF] = (0, HF.useState)(!1);
      return (0, sF.jsxs)(sF.Fragment, {
        children: [(0, sF.jsxs)(gF.O, {
          className: "PublishingPolicyLink",
          onClick: () => {
            pF(!0)
          },
          children: [(0, sF.jsx)(CF.e, {
            name: "shield-halved"
          }), " ", FF("worldBuilder:publishingPolicy")]
        }), jF && (0, sF.jsx)(ZF, {
          close: () => {
            pF(!1)
          },
          body: (0, sF.jsx)(qF.f, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, sF.jsx)(RF, {})
          })
        })]
      })
    }
  },
  6197: (FF, jF, pF) => {
    pF.d(jF, {
      f: () => qj,
      b: () => Cj,
      d: () => zj,
      h: () => gj
    });
    var HF = pF(51),
      oF = pF(1571),
      vF = pF(1665),
      WF = pF(1920),
      tF = pF(1314),
      KF = pF(1545),
      zF = pF(1587),
      CF = pF(1550),
      qF = pF(1348),
      gF = pF(1233),
      iF = pF.n(gF),
      lF = pF(344),
      sF = pF(5785),
      ZF = pF(1371),
      yF = pF(6203),
      JF = pF(4638),
      RF = pF(6209),
      DF = pF(1429);

    function hF(FF) {
      let {
        icon: jF,
        title: pF,
        disabled: HF,
        children: oF
      } = FF;
      return (0, DF.jsxs)("div", {
        className: iF()("ManageCard", {
          ManageCardDisabled: HF
        }),
        children: [(0, DF.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, DF.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, DF.jsx)(CF.e, {
              name: jF
            })
          }), (0, DF.jsx)("div", {
            children: (0, DF.jsx)("h2", {
              className: "ManageCardTitle",
              children: pF
            })
          })]
        }), (0, DF.jsxs)("div", {
          className: "ManageCardBody",
          children: [oF, HF && (0, DF.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function bF(FF) {
      let {
        label: jF,
        caption: pF,
        children: HF
      } = FF;
      return (0, DF.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, DF.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: jF
        }), HF, pF && (0, DF.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: pF
        })]
      })
    }

    function OF(FF) {
      let {
        label: jF,
        caption: pF,
        disabled: HF,
        children: oF
      } = FF;
      return (0, DF.jsxs)("div", {
        className: iF()("ManageField", {
          ManageFieldDisabled: HF
        }),
        children: [(0, DF.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, DF.jsx)("div", {
            className: "ManageFieldLabel",
            children: jF
          }), (0, DF.jsx)("div", {
            className: "ManageFieldCaption",
            children: pF
          })]
        }), (0, DF.jsx)("div", {
          className: "ManageFieldControl",
          children: oF
        })]
      })
    }

    function YF(FF) {
      var jF, pF;
      let {
        schematicData: HF,
        updateSchematicData: oF,
        publishFormEnabled: vF,
        formEnabled: WF
      } = FF;
      const {
        t: KF
      } = (0, tF.C)(), zF = !vF, CF = {
        tpRequests: {
          isEnabled: () => !HF.disableTpRequests,
          gR: FF => oF("disableTpRequests", !FF)
        },
        spawnProtection: {
          isEnabled: () => !HF.disableSpawnProtection,
          gR: FF => oF("disableSpawnProtection", !FF)
        },
        spawnReset: {
          isEnabled: () => !!HF.enableSpawnReset,
          gR: FF => oF("enableSpawnReset", FF)
        },
        smpMarketplace: {
          isEnabled: () => !!HF.enableSmpMarketplace,
          gR: FF => oF("enableSmpMarketplace", FF)
        },
        survivalGuns: {
          isEnabled: () => !!HF.enableSurvivalGuns,
          gR: FF => oF("enableSurvivalGuns", FF)
        },
        fallDamage: {
          isEnabled: () => !HF.disableFallDamage,
          gR: FF => oF("disableFallDamage", !FF)
        },
        dayNight: {
          isEnabled: () => !!HF.enableDayNight,
          gR: FF => oF("enableDayNight", FF)
        }
      };
      return (0, DF.jsxs)(DF.Fragment, {
        children: [!1 === HF.schematicContainsSpawnBlock && (0, DF.jsx)("div", {
          className: "ManageWarningBanner",
          children: KF("worldBuilder:mustContainSpawnBlock")
        }), (0, DF.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, DF.jsxs)(hF, {
            icon: "globe",
            title: KF("worldBuilder:worldRulesSection"),
            disabled: !WF,
            children: [(0, DF.jsx)(OF, {
              label: KF("classic:defaultGamemode"),
              caption: KF("classic:defaultGamemodeDescription"),
              disabled: zF,
              children: (0, DF.jsx)(JF.e, {
                controlClassName: "ManageDropdown",
                options: sF.B.map((FF => ({
                  value: FF,
                  label: lF.w[FF]
                }))),
                value: HF.defaultGamemode,
                onChange: FF => oF("defaultGamemode", FF.value)
              })
            }), (0, DF.jsx)(OF, {
              label: KF("classic:voidDeathHeight"),
              caption: KF("classic:voidDeathHeightDescription"),
              disabled: zF,
              children: (0, DF.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, DF.jsx)("input", {
                  type: "number",
                  max: ZF.C,
                  value: null !== (jF = HF.voidDeathHeight) && void 0 !== jF ? jF : "",
                  onChange: FF => {
                    const jF = parseInt(FF.target.value);
                    oF("voidDeathHeight", jF)
                  }
                }), (0, DF.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: KF("worldBuilder:blocksUnit")
                })]
              })
            }), (0, DF.jsx)(OF, {
              label: KF("classic:worldBorder"),
              caption: KF("classic:worldBorderDescription"),
              disabled: zF,
              children: (0, DF.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, DF.jsx)("input", {
                  type: "number",
                  min: ZF.M,
                  max: ZF.F,
                  placeholder: KF("worldBuilder:noWorldBorderLimit"),
                  value: null !== (pF = HF.worldBorder) && void 0 !== pF ? pF : "",
                  onChange: FF => {
                    const jF = parseInt(FF.target.value);
                    oF("worldBorder", isNaN(jF) ? null : jF)
                  }
                }), (0, DF.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: KF("worldBuilder:blocksUnit")
                })]
              })
            }), (0, DF.jsx)(OF, {
              label: KF("classic:disableMobs"),
              caption: KF("classic:disableMobsDescription"),
              disabled: zF,
              children: (0, DF.jsx)(yF.f, {
                checked: HF.disableMobs,
                setChecked: FF => oF("disableMobs", FF),
                disabled: zF
              })
            })]
          }), (0, DF.jsxs)(hF, {
            icon: "user-group",
            title: KF("worldBuilder:playerAndLobbySection"),
            disabled: !WF,
            children: [(0, DF.jsx)(OF, {
              label: KF("classic:disableKeepInventory"),
              caption: KF("classic:disableKeepInventoryDescription"),
              disabled: zF,
              children: (0, DF.jsx)(yF.f, {
                checked: HF.disableKeepInventory,
                setChecked: FF => oF("disableKeepInventory", FF),
                disabled: zF
              })
            }), (0, DF.jsx)(OF, {
              label: KF("classic:persistInventory"),
              caption: KF("classic:persistInventoryDescription"),
              disabled: zF,
              children: (0, DF.jsx)(JF.e, {
                controlClassName: "ManageDropdown",
                options: sF.l.map((FF => ({
                  value: FF,
                  label: lF.h[FF]
                }))),
                value: HF.persistInventory,
                onChange: FF => oF("persistInventory", FF.value)
              })
            }), (0, DF.jsx)(OF, {
              label: KF("classic:persistWorld"),
              caption: KF("classic:persistWorldDescription"),
              disabled: zF,
              children: (0, DF.jsx)(yF.f, {
                checked: HF.persistWorld,
                setChecked: FF => oF("persistWorld", FF),
                disabled: zF
              })
            }), (0, DF.jsx)(OF, {
              label: KF("classic:disableLobbySpawn"),
              caption: KF("classic:disableLobbySpawnDescription"),
              disabled: zF,
              children: (0, DF.jsx)(yF.f, {
                checked: HF.disableLobbySpawn,
                setChecked: FF => oF("disableLobbySpawn", FF),
                disabled: zF
              })
            }), (0, DF.jsx)(OF, {
              label: KF("classic:hideLobbyCode"),
              caption: KF("classic:hideLobbyCodeDescription"),
              disabled: zF,
              children: (0, DF.jsx)(yF.f, {
                checked: HF.hideLobbyCode,
                setChecked: FF => oF("hideLobbyCode", FF),
                disabled: zF
              })
            })]
          })]
        }), (0, DF.jsx)(hF, {
          icon: "layer-group",
          title: KF("worldBuilder:pluginsSection"),
          disabled: !WF,
          children: (0, DF.jsx)(RF.e, {
            callbacks: CF,
            disabled: zF,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var XF = pF(6216),
      QF = pF(1796),
      mF = pF(1712),
      IF = pF(5120),
      MF = pF(1247),
      TF = pF(6171),
      LF = pF(6240),
      xF = pF(1668),
      fF = pF(6231),
      aF = pF(6229);
    const VF = 50,
      EF = .3;
    async function dF(FF) {
      const jF = await
      function(FF) {
        return new Promise(((jF, pF) => {
          const HF = new FileReader;
          HF.onload = () => jF(HF.result), HF.onerror = pF, HF.readAsDataURL(FF)
        }))
      }(FF), pF = await
      function(FF) {
        return new Promise(((jF, pF) => {
          const HF = new Image;
          HF.onload = () => jF(HF), HF.onerror = () => pF(new Error("Failed to load image")), HF.src = FF
        }))
      }(jF);
      if (pF.naturalHeight > pF.naturalWidth) throw new nF;
      const HF = 1024 * VF,
        {
          dataUrl: oF,
          finalQuality: vF
        } = function(FF, jF) {
          const pF = document.createElement("canvas");
          pF.width = FF.naturalWidth, pF.height = FF.naturalHeight, pF.getContext("2d").drawImage(FF, 0, 0);
          let HF = .92,
            oF = pF.toDataURL("image/jpeg", HF);
          for (; .75 * oF.length > jF && HF > .05;) HF -= .05, oF = pF.toDataURL("image/jpeg", HF);
          return {
            dataUrl: oF,
            finalQuality: HF
          }
        }(pF, HF);
      if (Math.ceil(.75 * oF.length) > HF) throw new BF;
      return {
        base64Jpg: oF,
        heavilyCompressed: vF < EF
      }
    }
    class nF extends Error {}
    class BF extends Error {}

    function AF(FF) {
      var jF;
      let {
        schematicId: pF,
        hasReadUploadPolicy: oF,
        onPolicyValidationError: KF,
        onThumbnailReady: zF
      } = FF;
      const {
        t: gF
      } = (0, tF.C)(), [lF, sF] = (0, HF.useState)(null), [ZF, yF] = (0, HF.useState)(""), [JF, RF] = (0, HF.useState)(""), [hF, bF] = (0, HF.useState)(!0), [OF, YF] = (0, HF.useState)(!1), XF = (0, HF.useRef)(!1), [QF, mF] = (0, HF.useState)(null), [IF, MF] = (0, HF.useState)(!1), [TF, xF] = (0, HF.useState)(!1), fF = (0, HF.useRef)(0), {
        getRootProps: aF,
        getInputProps: VF,
        isDragActive: EF
      } = (0, LF.d)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async FF => {
          if (0 === FF.length) return;
          const jF = FF[0],
            pF = ++fF.current;
          mF(null), MF(!1), sF(null), yF(jF.name);
          try {
            const FF = await dF(jF);
            if (pF !== fF.current) return;
            sF(FF), MF(FF.heavilyCompressed)
          } catch (HF) {
            if (pF !== fF.current) return;
            mF(gF(HF instanceof nF ? "thumbnail:portraitImagesNotAllowed" : HF instanceof BF ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), AF = ZF.length <= 30 ? ZF : `${ZF.slice(0,27)}...`, UF = null !== (jF = null === lF || void 0 === lF ? void 0 : lF.base64Jpg) && void 0 !== jF ? jF : null, eF = JF.trim(), GF = eF.length >= qF.l && eF.length <= qF.j, SF = TF && !lF && !QF, wF = TF && !GF;
      return (0, DF.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, DF.jsxs)("div", {
          ...aF({
            className: iF()("ThumbnailUploadDropzone", {
              ActiveDrag: EF,
              ValidationError: SF
            })
          }),
          children: [(0, DF.jsx)("input", {
            ...VF()
          }), !EF && UF ? (0, DF.jsxs)(DF.Fragment, {
            children: [(0, DF.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, DF.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, DF.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, DF.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, DF.jsx)("img", {
                    src: UF,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, DF.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, DF.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, DF.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, DF.jsx)("img", {
                    src: UF,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, DF.jsxs)("div", {
              children: [(0, DF.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: AF
              }), (0, DF.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: gF("thumbnail:preview")
              })]
            })]
          }) : (0, DF.jsxs)(DF.Fragment, {
            children: [(0, DF.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, DF.jsx)(CF.e, {
                name: "image"
              })
            }), (0, DF.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: gF("thumbnail:dragImageHere")
            })]
          })]
        }), SF && (0, DF.jsx)("div", {
          className: "ThumbnailUploadError",
          children: gF("thumbnail:imageRequired")
        }), (0, DF.jsx)(WF.e, {
          className: iF()("ThumbnailUploadNameInput", {
            ValidationError: wF
          }),
          placeholderText: gF("thumbnail:thumbnailName"),
          defaultValue: JF,
          onValueChange: FF => {
            RF(FF)
          },
          maxLength: qF.j
        }), wF && (0, DF.jsx)("div", {
          className: "ThumbnailUploadError",
          children: gF("thumbnail:nameRequired", {
            min: qF.l,
            max: qF.j
          })
        }), (0, DF.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, DF.jsx)("input", {
            type: "checkbox",
            checked: hF,
            onChange: FF => {
              bF(FF.target.checked)
            }
          }), gF("thumbnail:setAsThumbnailOnceApproved")]
        }), IF && (0, DF.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: gF("thumbnail:heavyCompressionWarning")
        }), QF && (0, DF.jsx)("div", {
          className: "ThumbnailUploadError",
          children: QF
        }), (0, DF.jsx)(vF.l, {
          disabled: OF,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (xF(!0), !XF.current && lF && GF && oF) {
              XF.current = !0, YF(!0), mF(null);
              try {
                await zF(lF.base64Jpg, eF, hF ? pF : null)
              } catch (FF) {
                mF(FF.errorMessageForUser ? gF(FF.errorMessageForUser, FF.errorMessageTranslationParams) : gF("thumbnail:failedToUploadImage"))
              } finally {
                XF.current = !1, YF(!1)
              }
            } else oF || KF()
          },
          children: gF(OF ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const UF = 2e3;

    function eF(FF) {
      let {
        schematicId: jF,
        ownedThumbnailCount: pF,
        onClose: oF,
        onThumbnailReady: vF
      } = FF;
      const {
        t: WF
      } = (0, tF.C)(), {
        userContext: zF
      } = (0, MF.c)(), [gF, lF] = (0, HF.useState)(!1), [sF, ZF] = (0, HF.useState)(!1), [yF, JF] = (0, HF.useState)(!1), RF = (0, HF.useRef)(), {
        loading: hF,
        eligibility: bF
      } = (0, fF.d)(), OF = (0, fF.g)();
      (0, HF.useEffect)((() => () => {
        clearTimeout(RF.current)
      }), []);
      const YF = [];
      zF.isLoggedIn() || YF.push(WF("thumbnail:mustBeLoggedInToUpload")), pF >= qF.Y && YF.push(WF("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: qF.Y
      }));
      const XF = null === bF || void 0 === bF ? void 0 : bF.thumbnailUploadWait;
      if (XF && YF.push(OF("accountAge" === XF.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", XF.until)), !gF && YF.length > 0) return (0, DF.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, DF.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: WF("thumbnail:cannotUploadThumbnail")
        }), YF.map((FF => (0, DF.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, DF.jsx)(CF.e, {
            name: "triangle-exclamation"
          }), (0, DF.jsx)("span", {
            children: FF
          })]
        }, FF)))]
      });
      if (hF) return (0, DF.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, DF.jsx)(KF.b, {})
      });
      return (0, DF.jsxs)("div", {
        className: iF()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: gF
        }),
        children: [gF && (0, DF.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, DF.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, DF.jsx)(CF.e, {
              name: "check"
            }), (0, DF.jsx)(xF.d, {})]
          }), (0, DF.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: WF("thumbnail:thumbnailUploaded")
          })]
        }), (0, DF.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: WF("thumbnail:uploadThumbnail")
        }), (0, DF.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, DF.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, DF.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: WF("thumbnail:chooseImage", {
                maxSizeKb: VF
              })
            }), (0, DF.jsx)(AF, {
              schematicId: jF,
              hasReadUploadPolicy: sF,
              onPolicyValidationError: () => {
                JF(!0)
              },
              onThumbnailReady: async (FF, jF, pF) => {
                await vF(FF, jF, pF), lF(!0), RF.current = setTimeout(oF, UF)
              }
            })]
          }), (0, DF.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, DF.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: WF("thumbnail:uploadPolicy")
            }), (0, DF.jsx)(aF.d, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, DF.jsxs)("label", {
              className: iF()("ThumbnailUploadCheckbox Policy", {
                ValidationError: yF && !sF
              }),
              children: [(0, DF.jsx)("input", {
                type: "checkbox",
                checked: sF,
                onChange: FF => {
                  ZF(FF.target.checked)
                }
              }), WF("thumbnail:agreeToUploadPolicy")]
            }), yF && !sF && (0, DF.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: WF("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function GF(FF) {
      let {
        imageUrl: jF,
        thumbnailName: pF,
        onClose: HF
      } = FF;
      const {
        t: oF
      } = (0, tF.C)();
      return (0, DF.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, DF.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: oF("thumbnail:deleteThumbnail")
        }), (0, DF.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== jF && (0, DF.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: jF,
            alt: pF
          }), (0, DF.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: pF
          })]
        }), (0, DF.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: oF("thumbnail:deleteThumbnailConfirmation")
        }), (0, DF.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, DF.jsxs)(vF.H, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => HF(!0),
            children: [(0, DF.jsx)(CF.e, {
              name: "trash-can"
            }), " ", oF("general:delete")]
          }), (0, DF.jsx)(vF.g, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => HF(!1),
            children: oF("general:cancel")
          })]
        })]
      })
    }
    var SF = pF(192);
    const wF = ["thumbnail:policyFollowGuidelines"],
      cF = {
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
          policyRows: wF,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: wF,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: wF,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function uF(FF) {
      let {
        rejectedThumbnails: jF,
        isAcknowledging: pF,
        onAcknowledge: HF
      } = FF;
      const {
        t: oF
      } = (0, tF.C)();
      return (0, DF.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, DF.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: oF("thumbnail:rejectedByModerators")
        }), jF.map((FF => (0, DF.jsx)(rF, {
          rejected: FF
        }, FF.thumbnail.id))), (0, DF.jsx)(vF.l, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: HF,
          disabled: pF,
          children: pF ? (0, DF.jsx)(KF.b, {}) : oF("thumbnail:gotIt")
        })]
      })
    }

    function rF(FF) {
      var jF;
      let {
        rejected: {
          thumbnail: pF,
          rejection: HF
        }
      } = FF;
      const {
        t: oF
      } = (0, tF.C)(), vF = null !== (jF = (0, SF.b)(cF, HF.policyId)) && void 0 !== jF ? jF : cF["custom-game-bad-thumbnail"], WF = new Date(HF.at).toLocaleDateString();
      return (0, DF.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, DF.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== pF.preview && (0, DF.jsx)("img", {
            src: pF.preview,
            alt: pF.name
          }), null === pF.preview && (0, DF.jsx)(CF.e, {
            name: "image-slash"
          })]
        }), (0, DF.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, DF.jsx)("div", {
            className: "RejectedThumbnailName",
            children: pF.name
          }), (0, DF.jsx)("div", {
            children: null !== HF.gameName ? oF("thumbnail:rejectedGameAndDate", {
              game: HF.gameName,
              date: WF
            }) : WF
          }), null !== HF.reason && (0, DF.jsx)("div", {
            children: oF("creatorModeration:moderatorNote", {
              reason: HF.reason
            })
          }), vF.policyRows.length > 0 && (0, DF.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: vF.policyRows.map((FF => (0, DF.jsxs)("li", {
              children: [(0, DF.jsx)(CF.e, {
                name: "x"
              }), (0, DF.jsx)("span", {
                children: oF(FF)
              })]
            }, FF)))
          }), (0, DF.jsxs)("div", {
            children: [null !== vF.example && null === HF.reason && `${oF(vF.example)} `, oF(vF.fix)]
          })]
        })]
      })
    }
    var kF = pF(1324);

    function PF(FF) {
      return null !== FF.preview ? FF.preview : FF.approved ? `${kF.clientSideServerUrls.s3Url}/${(0,QF.f)(FF.id)}` : null
    }

    function NF(FF) {
      return null !== FF.pendingKey ? {
        pendingKey: FF.pendingKey
      } : {
        thumbnailId: FF.id
      }
    }

    function Fj(FF) {
      var jF, pF;
      let {
        schematicData: WF,
        updateSchematicData: zF,
        publishFormEnabled: qF,
        onClose: gF
      } = FF;
      const {
        t: lF
      } = (0, tF.C)(), {
        userContext: sF,
        isUserContextUpdating: ZF
      } = (0, MF.c)(), yF = (0, IF.b)(), [JF, RF] = (0, HF.useState)([]), [hF, bF] = (0, HF.useState)([]), [OF, YF] = (0, HF.useState)(!0), [XF, QF] = (0, HF.useState)(!1), [LF, xF] = (0, HF.useState)(null !== (jF = WF.customThumbnailId) && void 0 !== jF ? jF : null), [fF, aF] = (0, HF.useState)(null), VF = (0, HF.useRef)(null !== (pF = WF.customThumbnailId) && void 0 !== pF ? pF : null), EF = (0, HF.useRef)(0), dF = (0, HF.useRef)(null), nF = (0, HF.useRef)(null), BF = (0, HF.useRef)(null), AF = (0, HF.useRef)(!1);

      function UF(FF, jF) {
        BF.current && (clearTimeout(BF.current), BF.current = null), aF(FF), null !== FF && jF && (BF.current = setTimeout((() => {
          aF(null), BF.current = null
        }), 5e3))
      }(0, HF.useEffect)((() => () => {
        clearTimeout(nF.current), clearTimeout(BF.current)
      }), []);
      const SF = (0, HF.useCallback)((() => {
        YF(!0), mF.e.getOwnedThumbnails(sF).then((FF => {
          const jF = [],
            pF = [];
          for (const HF of FF.thumbnails) HF.rejection ? jF.push({
            thumbnail: HF,
            rejection: HF.rejection
          }) : pF.push(HF);
          jF.sort(((FF, jF) => jF.rejection.at - FF.rejection.at)), pF.sort(((FF, jF) => {
            const pF = FF.approved ? 1 : 0,
              HF = (jF.approved ? 1 : 0) - pF;
            return 0 !== HF ? HF : jF.lastUpdatedAt - FF.lastUpdatedAt
          })), bF(jF), RF(pF)
        })).catch((FF => {
          console.error("Failed to fetch thumbnails:", FF)
        })).finally((() => {
          YF(!1)
        }))
      }), [sF]);
      async function wF(FF, jF, pF) {
        return mF.e.uploadSchematicThumbnail(sF, FF, jF, pF).then((() => {
          UF({
            text: lF("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), SF()
        }))
      }

      function cF() {
        EF.current = Date.now(), nF.current = null;
        const FF = dF.current;
        dF.current = null, UF({
          text: lF("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), mF.e.setSchematicThumbnail(sF, WF.schematicId, FF).then((() => {
          yF.current && (UF({
            text: lF("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), VF.current = FF, zF("customThumbnailId", FF), zF("customThumbnailBlurhash", void 0), zF("customThumbnailVariants", void 0))
        })).catch((FF => {
          yF.current && (UF({
            text: FF.errorMessageForUser ? lF(FF.errorMessageForUser, FF.errorMessageTranslationParams) : lF("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), xF(VF.current))
        }))
      }

      function rF(FF) {
        xF(FF), dF.current = FF;
        const jF = Date.now() - EF.current;
        jF >= 1e3 ? cF() : (UF({
          text: lF("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), nF.current || (nF.current = setTimeout((() => {
          cF()
        }), 1e3 - jF)))
      }
      return (0, HF.useEffect)((() => {
        !1 === ZF && SF()
      }), [ZF, SF]), (0, DF.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, DF.jsxs)("div", {
          className: "SectionTitle",
          children: [lF("thumbnail:gameThumbnail"), fF && (0, DF.jsx)("span", {
            className: iF()("ThumbnailActionMsg", `ThumbnailActionMsg--${fF.type}`),
            children: fF.text
          })]
        }), (0, DF.jsxs)("div", {
          className: "SectionBody",
          children: [hF.length > 0 && (0, DF.jsx)(uF, {
            rejectedThumbnails: hF,
            isAcknowledging: XF,
            onAcknowledge: async function() {
              QF(!0);
              const FF = await Promise.allSettled(hF.map((FF => {
                let {
                  thumbnail: jF
                } = FF;
                return mF.e.deleteSchematicThumbnail(sF, NF(jF))
              })));
              if (!yF.current) return;
              QF(!1);
              const jF = FF.filter((FF => "rejected" === FF.status));
              jF.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", jF), UF({
                text: lF("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), SF()
            }
          }), (0, DF.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, DF.jsxs)("div", {
              className: iF()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === LF
              }),
              onClick: () => rF(null),
              children: [(0, DF.jsx)(TF.c, {
                game: {
                  schematicId: WF.schematicId,
                  imageBlurhash: WF.imageBlurhash
                }
              }), (0, DF.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: lF("general:default")
              })]
            }), OF && (0, DF.jsx)(KF.b, {}), JF.map((FF => {
              var jF;
              const pF = PF(FF);
              return (0, DF.jsxs)("div", {
                className: iF()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: FF.approved && LF === FF.id,
                  ThumbnailGridItemPending: !FF.approved
                }),
                onClick: () => {
                  FF.approved && rF(FF.id)
                },
                children: [null !== pF && (0, DF.jsx)("img", {
                  src: pF,
                  alt: FF.name
                }), (0, DF.jsx)(vF.H, {
                  className: "ThumbnailDeleteButton",
                  onClick: jF => async function(FF, jF) {
                    FF.stopPropagation();
                    const pF = await oF.NotificationProvider.showCustomPopup({
                        body: FF => (0, DF.jsx)(GF, {
                          imageUrl: PF(jF),
                          thumbnailName: jF.name,
                          onClose: jF => {
                            jF && (AF.current = !0), FF()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: gF
                      }).getResult(),
                      HF = AF.current;
                    AF.current = !1, HF && !0 === pF && (yF.current && UF({
                      text: lF("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), mF.e.deleteSchematicThumbnail(sF, NF(jF)).then((() => {
                      yF.current && (UF({
                        text: lF("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== jF.id && VF.current === jF.id && rF(null), SF())
                    })).catch((FF => {
                      yF.current && UF({
                        text: FF.errorMessageForUser ? lF(FF.errorMessageForUser, FF.errorMessageTranslationParams) : lF("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(jF, FF),
                  children: (0, DF.jsx)(CF.e, {
                    name: "trash-can"
                  })
                }), FF.approved && (0, DF.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: FF.name
                }), !FF.approved && (0, DF.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, DF.jsx)(CF.e, {
                    name: "hourglass-clock"
                  })
                }), !FF.approved && (0, DF.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [FF.name, (0, DF.jsx)("br", {}), lF("thumbnail:pendingApproval")]
                })]
              }, null !== (jF = FF.id) && void 0 !== jF ? jF : FF.pendingKey)
            })), (0, DF.jsxs)("div", {
              className: iF()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !qF
              }),
              onClick: () => {
                qF && function(FF) {
                  let {
                    schematicId: jF,
                    ownedThumbnailCount: pF,
                    onThumbnailReady: HF,
                    onClose: vF
                  } = FF;
                  oF.NotificationProvider.showCustomPopup({
                    body: FF => (0, DF.jsx)(eF, {
                      schematicId: jF,
                      ownedThumbnailCount: pF,
                      onClose: FF,
                      onThumbnailReady: HF
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: vF,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: WF.schematicId,
                  ownedThumbnailCount: JF.length,
                  onThumbnailReady: wF,
                  onClose: gF
                })
              },
              children: [(0, DF.jsx)(CF.e, {
                name: "plus"
              }), (0, DF.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: lF("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var jj = pF(2443),
      pj = pF(6262),
      Hj = pF(6270),
      oj = pF(6306);

    function vj(FF) {
      let {
        schematicData: jF,
        setTexturePack: pF,
        initializeTexturePack: oF,
        publishFormEnabled: vF
      } = FF;
      const {
        t: WF
      } = (0, tF.C)(), [KF, zF] = (0, HF.useState)(null), [CF, qF] = (0, HF.useState)(null), [gF, lF] = (0, HF.useState)(!1), sF = (0, IF.b)(), ZF = vF && !gF, yF = jF.customTexturePackKey;

      function JF(FF) {
        var jF;
        zF(FF.metaData.id), qF(null !== (jF = FF.metaData.fromFolderName) && void 0 !== jF ? jF : null), (FF.metaData.id !== jj.r.CUSTOM || FF.metaData.fromFolderName) && pF(FF)
      }
      return (0, HF.useEffect)((() => {
        yF && (lF(!0), (0, pj.e)(yF).then((FF => {
          var jF;
          sF.current && (FF ? (zF(FF.metaData.id), qF(null !== (jF = FF.metaData.fromFolderName) && void 0 !== jF ? jF : null), oF(FF)) : console.error(`No texture pack at ${yF}`))
        })).catch((FF => {
          console.error("Error fetching texture pack: ", FF)
        })).finally((() => {
          lF(!1)
        })))
      }), [yF, oF, sF]), (0, DF.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, DF.jsx)("div", {
          className: "SectionTitle",
          children: WF("customTexturePack:customTexturePack")
        }), (0, DF.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, DF.jsx)("div", {
            className: iF()("TexturePack", {
              Selected: null === KF && !gF,
              Disabled: !ZF
            }),
            onClick: () => {
              ZF && (zF(null), pF(null), qF(null))
            },
            children: (0, DF.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(jj.r).map((FF => (0, DF.jsx)(Hj.h, {
            id: FF,
            isSelected: FF === KF,
            setSelected: JF,
            disabled: !ZF
          }, FF)))]
        }), KF === jj.r.CUSTOM && (0, DF.jsx)(oj.c, {
          folderName: CF,
          onTexturePackUpdated: JF,
          disabled: !ZF,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Wj = pF(6333);

    function tj(FF) {
      var jF;
      let {
        gameCategory: pF,
        setGameCategory: HF,
        disabled: oF
      } = FF;
      const WF = null !== (jF = (0, lF.hb)(pF)) && void 0 !== jF ? jF : "other";
      return (0, DF.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, DF.jsx)(yF.d, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: oF,
          children: (0, DF.jsx)(JF.e, {
            options: lF.ab.map((FF => ({
              value: FF,
              label: lF._[FF]
            }))),
            value: WF,
            onChange: FF => {
              FF.value !== WF && HF(lF.W[FF.value][0])
            }
          })
        }), (0, DF.jsx)(yF.d, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: oF,
          children: (0, DF.jsx)("div", {
            className: "GameCategoryOptions",
            children: lF.W[WF].map((FF => (0, DF.jsx)(vF.O, {
              active: FF === pF,
              onClick: () => {
                HF(FF)
              },
              children: (0, lF.fb)(FF)
            }, FF)))
          })
        })]
      })
    }
    var Kj = pF(6221);

    function zj(FF) {
      let {
        editor: jF,
        onClose: pF
      } = FF;
      const {
        t: HF
      } = (0, tF.C)(), {
        schematicData: oF,
        updateSchematicData: vF,
        publishFormEnabled: KF,
        formEnabled: zF
      } = jF;
      return (0, DF.jsxs)(DF.Fragment, {
        children: [(0, DF.jsxs)(hF, {
          icon: "pen-to-square",
          title: HF("worldBuilder:basicsSection"),
          disabled: !zF,
          children: [(0, DF.jsx)(bF, {
            label: HF("general:name"),
            caption: HF("worldBuilder:schematicNameTagsHint"),
            children: (0, DF.jsx)(WF.e, {
              className: "SchematicPageName",
              defaultValue: oF.name,
              onValueChange: FF => vF("name", FF),
              placeholderText: HF("worldBuilder:schematicNamePlaceholder"),
              maxLength: qF.tb
            })
          }), (0, DF.jsx)(bF, {
            label: HF("general:description"),
            children: (0, DF.jsx)(WF.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: oF.description,
              onValueChange: FF => vF("description", FF),
              placeholderText: HF("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: qF.sb
            })
          }), (0, DF.jsx)(tj, {
            gameCategory: oF.gameCategory,
            setGameCategory: FF => vF("gameCategory", FF),
            disabled: !KF
          }), !0 === oF.gamePublished && (0, DF.jsx)(Fj, {
            schematicData: oF,
            updateSchematicData: vF,
            publishFormEnabled: KF,
            onClose: function() {
              null === pF || void 0 === pF || pF()
            }
          }), (0, DF.jsx)(Kj.g, {})]
        }), (0, DF.jsx)(YF, {
          schematicData: oF,
          updateSchematicData: vF,
          publishFormEnabled: KF,
          formEnabled: zF
        }), !0 === oF.gamePublished && (0, DF.jsx)(hF, {
          icon: "palette",
          title: HF("worldBuilder:texturePackSection"),
          disabled: !zF,
          children: (0, DF.jsx)(vj, {
            schematicData: oF,
            setTexturePack: jF.setTexturePack,
            initializeTexturePack: jF.initializeTexturePack,
            publishFormEnabled: KF
          })
        })]
      })
    }

    function Cj(FF) {
      let {
        editor: jF
      } = FF;
      const {
        t: pF
      } = (0, tF.C)(), {
        schematicData: HF,
        formEnabled: oF,
        hasUnsavedChanges: WF,
        publishSuspendedUntil: qF
      } = jF, gF = (0, fF.k)(), iF = !0 === HF.gamePublished ? qF : null, lF = oF && WF && null === iF;
      return (0, DF.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== iF && (0, DF.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: gF(iF)
        }), oF && WF && null === iF && (0, DF.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, DF.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), pF("worldBuilder:unsavedChanges")]
        }), (0, DF.jsx)(zF.f, {
          tooltipInner: (0, DF.jsx)("div", {
            className: "SaveButtonTooltip",
            children: pF(oF && !WF ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, DF.jsxs)(vF.f, {
            className: "SaveChangesButton",
            onClick: () => jF.saveSchematic(HF.gamePublished),
            disabled: !lF,
            children: [(0, DF.jsxs)("span", {
              className: oF ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, DF.jsx)(CF.e, {
                name: "wrench"
              }), " ", pF("worldBuilder:saveChanges")]
            }), !oF && (0, DF.jsx)(KF.b, {})]
          })
        })]
      })
    }

    function qj(FF) {
      let {
        schematic: jF,
        onSchematicUpdate: pF,
        onClose: oF,
        inSourceWorld: WF,
        presetGameCategory: KF
      } = FF;
      const {
        t: zF
      } = (0, tF.C)();

      function CF() {
        null === oF || void 0 === oF || oF()
      }
      const qF = (0, Wj.d)(jF, {
        onNavigateAway: CF,
        inSourceWorld: WF,
        presetGameCategory: KF
      });
      return (0, HF.useEffect)((() => {
        null === pF || void 0 === pF || pF(qF.schematicData)
      }), [qF.schematicData, pF]), (0, DF.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, DF.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, DF.jsx)(vF.c, {
            onClick: CF,
            children: zF("worldBuilder:back")
          }), (0, DF.jsx)(hF, {
            icon: "rocket-launch",
            title: zF("worldBuilder:actionsSection"),
            disabled: !qF.formEnabled,
            children: (0, DF.jsx)(XF.b, {
              editor: qF
            })
          }), (0, DF.jsx)(zj, {
            editor: qF,
            onClose: CF
          })]
        }), (0, DF.jsx)(Cj, {
          editor: qF
        })]
      })
    }

    function gj(FF) {
      let {
        schematic: jF,
        onSchematicUpdate: pF,
        onClose: HF,
        inSourceWorld: vF,
        presetGameCategory: WF
      } = FF;
      oF.NotificationProvider.showCustomPopup({
        body: FF => (0, DF.jsx)(qj, {
          schematic: jF,
          onSchematicUpdate: pF,
          onClose: FF,
          inSourceWorld: vF,
          presetGameCategory: WF
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: HF,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6216: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => iF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1314),
      WF = pF(1550),
      tF = pF(1665),
      KF = pF(1587),
      zF = pF(1545),
      CF = pF(6221),
      qF = pF(6231),
      gF = pF(1429);

    function iF(FF) {
      let {
        editor: jF,
        className: pF,
        publishRefusal: HF = null
      } = FF;
      const {
        t: iF
      } = (0, vF.C)(), {
        schematicData: lF,
        formEnabled: sF,
        publishFormEnabled: ZF,
        publishSuspendedUntil: yF
      } = jF, JF = !sF || !ZF, RF = (0, qF.k)();
      return (0, gF.jsxs)("div", {
        className: oF()("PublishButtonContainer", pF),
        children: [jF.canEditSourceWorld && (0, gF.jsxs)(tF.f, {
          onClick: jF.editSourceWorld,
          disabled: JF,
          children: [(0, gF.jsx)(WF.e, {
            name: "edit"
          }), " ", iF("worldBuilder:editSourceWorld")]
        }), !lF.gamePublished && (0, gF.jsx)(KF.f, {
          tooltipInner: (0, gF.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== HF && void 0 !== HF ? HF : iF("worldBuilder:publishAsGameDescription")
          }),
          children: (0, gF.jsxs)(tF.l, {
            onClick: () => jF.saveSchematic(!0),
            disabled: JF || null !== HF || null !== yF,
            children: [(0, gF.jsx)(WF.e, {
              name: "rocket-launch"
            }), " ", iF("worldBuilder:publishAsGame"), " ", (0, gF.jsx)(WF.e, {
              name: "info-circle"
            })]
          })
        }), !0 === lF.gamePublished && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)(KF.f, {
            tooltipInner: (0, gF.jsx)("div", {
              className: "PublishButtonTooltip",
              children: iF("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, gF.jsxs)(tF.H, {
              onClick: jF.unpublishSchematic,
              disabled: JF,
              children: [(0, gF.jsx)(WF.e, {
                name: "rocket-launch"
              }), " ", iF("worldBuilder:unpublishAsGame"), " ", (0, gF.jsx)(WF.e, {
                name: "info-circle"
              })]
            })
          }), (0, gF.jsxs)(tF.f, {
            onClick: jF.playGame,
            disabled: JF,
            children: [(0, gF.jsx)(WF.e, {
              name: "joystick"
            }), " ", iF("general:playGame")]
          })]
        }), !sF && (0, gF.jsx)(zF.b, {
          loaderType: "Secondary"
        }), !lF.gamePublished && null !== yF && (0, gF.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: RF(yF)
        }), jF.askingPublishingPolicy && (0, gF.jsx)(CF.e, {
          onAnswer: jF.answerPublishingPolicy
        })]
      })
    }
  },
  6262: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      i: () => vF
    });
    var HF = pF(1324),
      oF = pF(1712);
    async function vF(FF, jF) {
      try {
        return await oF.e.getGame(FF, jF, !0)
      } catch (pF) {
        if ((0, oF.g)(pF)) throw pF;
        return console.error("Failed to get game, asking again", pF), await oF.e.getGame(FF, jF, !0)
      }
    }
    async function WF(FF) {
      const jF = await fetch(`${HF.clientSideServerUrls.s3Url}/${FF}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === jF.status || 403 === jF.status) return null;
      if (!jF.ok) throw new Error(`Failed to download the texture pack (${jF.status})`);
      return await jF.json()
    }
  },
  6231: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      g: () => KF,
      k: () => zF
    });
    var HF = pF(51),
      oF = pF(1712),
      vF = pF(1314),
      WF = pF(1247);

    function tF() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: jF
      } = (0, WF.c)(), [pF, vF] = (0, HF.useState)((() => ({
        loading: FF && jF.isLoggedIn(),
        eligibility: null
      })));
      if ((0, HF.useEffect)((() => {
          if (!FF || !jF.isLoggedIn()) return void vF({
            loading: !1,
            eligibility: null
          });
          let pF = !1;
          return oF.e.getCreatorEligibility(jF).then((FF => {
            pF || vF({
              loading: !1,
              eligibility: FF
            })
          })).catch((FF => {
            console.warn("Failed to load creator eligibility", FF), pF || vF({
              loading: !1,
              eligibility: null
            })
          })), () => {
            pF = !0
          }
        }), [jF, FF]), null === pF.eligibility) return pF;
      const tF = Date.now(),
        {
          thumbnailUploadWait: KF,
          publishSuspendedUntil: zF
        } = pF.eligibility;
      return {
        loading: pF.loading,
        eligibility: {
          thumbnailUploadWait: null !== KF && KF.until > tF ? KF : null,
          publishSuspendedUntil: null !== zF && zF > tF ? zF : null
        }
      }
    }

    function KF() {
      const {
        t: FF,
        selectedLanguage: jF
      } = (0, vF.C)();
      return (pF, HF) => FF(pF, {
        date: (0, vF.g)(jF.code, pF, HF, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function zF() {
      const {
        t: FF,
        selectedLanguage: jF
      } = (0, vF.C)();
      return pF => {
        const HF = "worldBuilder:publishSuspended";
        return FF(HF, {
          date: (0, vF.g)(jF.code, HF, pF, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6333: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => RF
    });
    var HF = pF(51),
      oF = pF(1537),
      vF = pF(1200),
      WF = pF(147),
      tF = pF(3128),
      KF = pF(1764),
      zF = pF(20),
      CF = pF(2223),
      qF = pF(1712),
      gF = pF(5744),
      iF = pF(1571),
      lF = pF(2150),
      sF = pF(1247),
      ZF = pF(1730),
      yF = pF(6231);

    function JF(FF, jF) {
      return {
        schematicId: FF.schematicId,
        name: FF.name,
        description: FF.description,
        gamePublished: jF,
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

    function RF(FF) {
      var jF, pF;
      let {
        onNavigateAway: RF,
        inSourceWorld: DF = !1,
        canManage: hF = !0,
        presetGameCategory: bF = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: OF
      } = (0, sF.c)(), YF = (0, ZF.useNavigatePreserveSearch)(), [XF, QF] = (0, HF.useState)({
        ...FF,
        gameCategory: null !== bF && void 0 !== bF ? bF : FF.gameCategory
      }), [mF, IF] = (0, HF.useState)("Enter"), [MF, TF] = (0, HF.useState)(void 0), [LF, xF] = (0, HF.useState)(!1), fF = (0, HF.useRef)(JF(FF, FF.gamePublished)), aF = (0, HF.useRef)(void 0), VF = "Enter" === mF, EF = null !== (jF = null === (pF = (0, yF.d)(hF).eligibility) || void 0 === pF ? void 0 : pF.publishSuspendedUntil) && void 0 !== jF ? jF : null, dF = OF.playerHasRank("developer") || OF.playerHasRank("admin") || "Enter" === mF && !1 !== XF.schematicContainsSpawnBlock, nF = void 0 !== MF && MF !== aF.current || JSON.stringify(JF(XF, XF.gamePublished)) !== JSON.stringify(fF.current);

      function BF(FF, jF) {
        QF((pF => ({
          ...pF,
          [FF]: jF
        })))
      }
      const AF = (0, HF.useCallback)((FF => {
        aF.current = FF, TF(FF)
      }), []);

      function UF() {
        return (0, KF.z)((0, vF.t)(XF.schematicId), XF)
      }

      function eF(FF, jF) {
        IF("Loading");
        const pF = JF(XF, FF),
          HF = MF !== aF.current ? MF : void 0;
        qF.e.updateSchematic(OF, pF, HF, jF).then((jF => {
          let {
            customTexturePackKey: HF
          } = jF;
          IF("Success"), BF("customTexturePackKey", HF), fF.current = pF, aF.current = void 0, TF(void 0), !FF || XF.gamePublished || RF || lF.k.showGamePublished(XF.name, UF()), setTimeout((() => {
            BF("gamePublished", FF), IF("Enter")
          }), 1e3)
        })).catch((FF => {
          if (FF instanceof WF.e && FF.errorMessageForUser === tF.E && void 0 === jF) return IF("Enter"), void xF(!0);
          var pF;
          (console.error("Failed to save schematic:", FF), IF("Error"), FF instanceof WF.e && FF.errorMessageForUser) && iF.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: FF.errorMessageForUser,
            textOpts: {
              subtitle: null !== (pF = FF.errorMessageTranslationParams) && void 0 !== pF ? pF : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            IF("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: XF,
        updateSchematicData: BF,
        setTexturePack: TF,
        initializeTexturePack: AF,
        updateState: mF,
        formEnabled: VF,
        publishFormEnabled: dF,
        hasUnsavedChanges: nF,
        publishSuspendedUntil: EF,
        canEditSourceWorld: !DF,
        saveSchematic: eF,
        unpublishSchematic: function() {
          iF.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((FF => {
            !0 === FF && eF(!1)
          }))
        },
        askingPublishingPolicy: LF,
        answerPublishingPolicy: function(FF) {
          xF(!1), FF && eF(!0, tF.H)
        },
        editSourceWorld: function() {
          IF("Loading"), gF.c.getSourceWorld(XF.schematicId).then((FF => {
            CF.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, zF.n)("other"), YF((0, oF.c)("classic", FF)), null === RF || void 0 === RF || RF()
          })).catch((FF => {
            console.error("Failed to get source world:", FF), IF("Error"), setTimeout((() => {
              IF("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          CF.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), YF(UF()), null === RF || void 0 === RF || RF()
        }
      }
    }
  },
  6207: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);