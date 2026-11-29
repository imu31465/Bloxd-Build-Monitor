export const id = 120;
export const ids = [120];
export const modules = {
  5670: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => dX,
      g: () => cX,
      h: () => hX
    });
    CX(5676);
    var fX = CX(1275),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(1517),
      oX = (CX(58), CX(5026)),
      iX = CX(1482),
      LX = CX(1373);

    function cX(XX) {
      let {
        children: RX,
        label: CX,
        className: aX,
        circleInfoText: oX,
        disabled: cX,
        onLabelClick: dX
      } = XX;
      const {
        t: hX
      } = (0, fX.E)(), PX = (0, LX.jsxs)("div", {
        className: nX()("Label", {
          ClickableLabel: void 0 !== dX
        }),
        onClick: dX,
        children: [hX(CX), oX && (0, LX.jsx)(iX.c, {
          name: "circle-info"
        })]
      });
      return (0, LX.jsxs)("div", {
        className: nX()("LabeledInput", {
          [aX]: aX,
          DisabledLabelInput: cX
        }),
        children: [oX && (0, LX.jsx)(AX.e, {
          tooltipInner: (0, LX.jsx)("div", {
            className: "LabeledInputTooltip",
            children: hX(oX)
          }),
          children: PX
        }), !oX && PX, RX]
      })
    }

    function dX(XX) {
      let {
        checked: RX,
        setChecked: CX,
        disabled: fX = !1
      } = XX;
      return (0, LX.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": fX || void 0,
        onClick: XX => {
          fX || CX(!RX)
        },
        children: (0, LX.jsx)(oX.c, {
          checked: RX,
          onChange: XX => {
            CX(XX.target.checked)
          },
          disabled: fX
        })
      })
    }

    function hX(XX) {
      let {
        checked: RX,
        setChecked: CX,
        disabled: fX
      } = XX;
      return (0, LX.jsx)("div", {
        className: nX()("SwitchContainer", {
          SwitchContainerDisabled: fX
        }),
        onClick: () => {
          fX || CX(!RX)
        },
        children: (0, LX.jsx)(oX.c, {
          className: "SwitchCheckbox",
          checked: RX,
          onChange: XX => {
            CX(XX.target.checked)
          },
          disabled: !!fX
        })
      })
    }
  },
  5679: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => LX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(5316),
      AX = CX(1275),
      oX = CX(1373);
    const iX = [...nX.f, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function LX(XX) {
      const {
        disabled: RX,
        hideWrapper: CX
      } = XX, {
        t: fX
      } = (0, AX.E)(), LX = XX.advancedMode ? iX.map((RX => [RX, XX.callbacks[RX]])) : nX.f.map((RX => [RX, XX.callbacks[RX]])), dX = (0, oX.jsx)("div", {
        className: aX()("PluginsGrid", {
          SectionBody: !CX
        }),
        children: LX.map((XX => {
          let [CX, fX] = XX;
          return (0, oX.jsx)(cX, {
            plugin: CX,
            callbacks: fX,
            disabled: RX
          }, CX)
        }))
      });
      return CX ? dX : (0, oX.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, oX.jsx)("div", {
          className: "SectionTitle",
          children: fX("worldBuilder:pluginsSection")
        }), dX]
      })
    }

    function cX(XX) {
      let {
        plugin: RX,
        callbacks: {
          isEnabled: CX,
          OW: fX
        },
        disabled: nX
      } = XX;
      const {
        t: iX
      } = (0, AX.E)(), LX = CX();
      return (0, oX.jsxs)("div", {
        className: aX()("PluginCard", {
          PluginCardEnabled: LX,
          PluginCardDisabledForm: nX
        }),
        "data-pad-focusable": !0,
        "aria-disabled": nX || void 0,
        onClick: () => {
          nX || fX(!LX)
        },
        children: [(0, oX.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, oX.jsx)("img", {
            src: `/textures/games/classic/customGames/${RX}.png`,
            alt: RX
          })
        }), (0, oX.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, oX.jsx)("div", {
            className: "PluginCardTitle",
            children: iX(dX[RX])
          }), (0, oX.jsx)("div", {
            className: "PluginCardDescription",
            children: iX(hX[RX])
          })]
        }), (0, oX.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: iX(LX ? "general:on" : "general:off")
        })]
      })
    }
    const dX = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      hX = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  5807: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => LX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(1275),
      AX = CX(1482),
      oX = CX(1373);

    function iX(XX) {
      let {
        textKey: RX,
        allowed: CX
      } = XX;
      const {
        t: fX
      } = (0, nX.E)();
      return (0, oX.jsxs)("li", {
        className: aX()("PolicyListItem", CX ? "Allowed" : "NotAllowed"),
        children: [(0, oX.jsx)(AX.c, {
          name: CX ? "check" : "x"
        }), (0, oX.jsx)("span", {
          children: fX(RX)
        })]
      })
    }

    function LX(XX) {
      let {
        allowed: RX,
        notAllowed: CX
      } = XX;
      return (0, oX.jsxs)("ul", {
        className: "PolicyList",
        children: [RX.map((XX => (0, oX.jsx)(iX, {
          textKey: XX,
          allowed: !0
        }, XX))), CX.map((XX => (0, oX.jsx)(iX, {
          textKey: XX,
          allowed: !1
        }, XX)))]
      })
    }
  },
  5804: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => uX,
      g: () => jX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(82),
      oX = CX(3052),
      iX = CX(1275),
      LX = CX(5670),
      cX = CX(1482),
      dX = CX(1512),
      hX = CX(1590),
      PX = CX(5268),
      GX = CX(5807),
      NX = CX(1373);

    function eX(XX) {
      return (0, AX.createPortal)((0, NX.jsx)(dX.b, {
        ...XX
      }), document.body)
    }
    const bX = oX.z.map((XX => `worldBuilder:publishingPolicy_${XX}`)),
      QX = Object.keys(oX.D).map((XX => `worldBuilder:publishingPolicy_${XX}`));

    function TX(XX) {
      let {
        onScrolledToEnd: RX
      } = XX;
      const CX = (0, fX.useRef)(null),
        {
          after: aX
        } = (0, PX.c)(CX, "y");
      return (0, fX.useEffect)((() => {
        aX || null === RX || void 0 === RX || RX()
      }), [aX, RX]), (0, NX.jsx)("div", {
        ref: CX,
        className: nX()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: aX
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, NX.jsx)(GX.c, {
          allowed: bX,
          notAllowed: QX
        })
      })
    }

    function uX(XX) {
      let {
        onAnswer: RX
      } = XX;
      const [CX, aX] = (0, fX.useState)(!1), [nX, AX] = (0, fX.useState)(!1), oX = (0, fX.useCallback)((() => {
        AX(!0)
      }), []);
      return (0, NX.jsx)(eX, {
        close: () => {
          RX(!1)
        },
        disableExitButton: !0,
        body: (0, NX.jsxs)(dX.g, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !CX,
            onClick: () => {
              RX(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              RX(!1)
            }
          },
          children: [(0, NX.jsx)(TX, {
            onScrolledToEnd: oX
          }), (0, NX.jsx)(LX.g, {
            className: "PublishingPolicyAgree",
            label: nX ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !nX,
            onLabelClick: () => {
              aX(!CX)
            },
            children: (0, NX.jsx)(LX.d, {
              checked: CX,
              setChecked: aX,
              disabled: !nX
            })
          })]
        })
      })
    }

    function jX() {
      const {
        t: XX
      } = (0, iX.E)(), [RX, CX] = (0, fX.useState)(!1);
      return (0, NX.jsxs)(NX.Fragment, {
        children: [(0, NX.jsxs)(hX.R, {
          className: "PublishingPolicyLink",
          onClick: () => {
            CX(!0)
          },
          children: [(0, NX.jsx)(cX.c, {
            name: "shield-halved"
          }), " ", XX("worldBuilder:publishingPolicy")]
        }), RX && (0, NX.jsx)(eX, {
          close: () => {
            CX(!1)
          },
          body: (0, NX.jsx)(dX.g, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, NX.jsx)(TX, {})
          })
        })]
      })
    }
  },
  5665: (XX, RX, CX) => {
    CX.d(RX, {
      l: () => hR,
      e: () => dR,
      h: () => cR,
      n: () => PR
    });
    var fX = CX(58),
      aX = CX(1503),
      nX = CX(1590),
      AX = CX(1860),
      oX = CX(1275),
      iX = CX(1479),
      LX = CX(1517),
      cX = CX(1482),
      dX = CX(1314),
      hX = CX(1189),
      PX = CX.n(hX),
      GX = CX(381),
      NX = CX(5316),
      eX = CX(5681),
      bX = CX(1329),
      QX = CX(5670),
      TX = CX(4354),
      uX = CX(5679),
      jX = CX(1373);

    function SX(XX) {
      let {
        icon: RX,
        title: CX,
        disabled: fX,
        children: aX
      } = XX;
      return (0, jX.jsxs)("div", {
        className: PX()("ManageCard", {
          ManageCardDisabled: fX
        }),
        children: [(0, jX.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, jX.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, jX.jsx)(cX.c, {
              name: RX
            })
          }), (0, jX.jsx)("div", {
            children: (0, jX.jsx)("h2", {
              className: "ManageCardTitle",
              children: CX
            })
          })]
        }), (0, jX.jsxs)("div", {
          className: "ManageCardBody",
          children: [aX, fX && (0, jX.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function zX(XX) {
      let {
        label: RX,
        caption: CX,
        children: fX
      } = XX;
      return (0, jX.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, jX.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: RX
        }), fX, CX && (0, jX.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: CX
        })]
      })
    }

    function WX(XX) {
      let {
        label: RX,
        caption: CX,
        disabled: fX,
        children: aX
      } = XX;
      return (0, jX.jsxs)("div", {
        className: PX()("ManageField", {
          ManageFieldDisabled: fX
        }),
        children: [(0, jX.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, jX.jsx)("div", {
            className: "ManageFieldLabel",
            children: RX
          }), (0, jX.jsx)("div", {
            className: "ManageFieldCaption",
            children: CX
          })]
        }), (0, jX.jsx)("div", {
          className: "ManageFieldControl",
          children: aX
        })]
      })
    }

    function ZX(XX) {
      var RX, CX;
      let {
        schematicData: fX,
        updateSchematicData: aX,
        publishFormEnabled: nX,
        formEnabled: AX
      } = XX;
      const {
        t: iX
      } = (0, oX.E)(), LX = !nX, cX = {
        tpRequests: {
          isEnabled: () => !fX.disableTpRequests,
          OW: XX => aX("disableTpRequests", !XX)
        },
        spawnProtection: {
          isEnabled: () => !fX.disableSpawnProtection,
          OW: XX => aX("disableSpawnProtection", !XX)
        },
        spawnReset: {
          isEnabled: () => !!fX.enableSpawnReset,
          OW: XX => aX("enableSpawnReset", XX)
        },
        smpMarketplace: {
          isEnabled: () => !!fX.enableSmpMarketplace,
          OW: XX => aX("enableSmpMarketplace", XX)
        },
        survivalGuns: {
          isEnabled: () => !!fX.enableSurvivalGuns,
          OW: XX => aX("enableSurvivalGuns", XX)
        },
        fallDamage: {
          isEnabled: () => !fX.disableFallDamage,
          OW: XX => aX("disableFallDamage", !XX)
        },
        dayNight: {
          isEnabled: () => !!fX.enableDayNight,
          OW: XX => aX("enableDayNight", XX)
        }
      };
      return (0, jX.jsxs)(jX.Fragment, {
        children: [!1 === fX.schematicContainsSpawnBlock && (0, jX.jsx)("div", {
          className: "ManageWarningBanner",
          children: iX("worldBuilder:mustContainSpawnBlock")
        }), (0, jX.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, jX.jsxs)(SX, {
            icon: "globe",
            title: iX("worldBuilder:worldRulesSection"),
            disabled: !AX,
            children: [(0, jX.jsx)(WX, {
              label: iX("classic:defaultGamemode"),
              caption: iX("classic:defaultGamemodeDescription"),
              disabled: LX,
              children: (0, jX.jsx)(TX.d, {
                controlClassName: "ManageDropdown",
                options: NX.A.map((XX => ({
                  value: XX,
                  label: GX.s[XX]
                }))),
                value: fX.defaultGamemode,
                onChange: XX => aX("defaultGamemode", XX.value)
              })
            }), (0, jX.jsx)(WX, {
              label: iX("classic:voidDeathHeight"),
              caption: iX("classic:voidDeathHeightDescription"),
              disabled: LX,
              children: (0, jX.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, jX.jsx)("input", {
                  type: "number",
                  max: bX.D,
                  value: null !== (RX = fX.voidDeathHeight) && void 0 !== RX ? RX : "",
                  onChange: XX => {
                    const RX = parseInt(XX.target.value);
                    aX("voidDeathHeight", RX)
                  }
                }), (0, jX.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: iX("worldBuilder:blocksUnit")
                })]
              })
            }), (0, jX.jsx)(WX, {
              label: iX("classic:worldBorder"),
              caption: iX("classic:worldBorderDescription"),
              disabled: LX,
              children: (0, jX.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, jX.jsx)("input", {
                  type: "number",
                  min: bX.I,
                  max: bX.F,
                  placeholder: iX("worldBuilder:noWorldBorderLimit"),
                  value: null !== (CX = fX.worldBorder) && void 0 !== CX ? CX : "",
                  onChange: XX => {
                    const RX = parseInt(XX.target.value);
                    aX("worldBorder", isNaN(RX) ? null : RX)
                  }
                }), (0, jX.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: iX("worldBuilder:blocksUnit")
                })]
              })
            }), (0, jX.jsx)(WX, {
              label: iX("classic:disableMobs"),
              caption: iX("classic:disableMobsDescription"),
              disabled: LX,
              children: (0, jX.jsx)(QX.h, {
                checked: fX.disableMobs,
                setChecked: XX => aX("disableMobs", XX),
                disabled: LX
              })
            })]
          }), (0, jX.jsxs)(SX, {
            icon: "user-group",
            title: iX("worldBuilder:playerAndLobbySection"),
            disabled: !AX,
            children: [(0, jX.jsx)(WX, {
              label: iX("classic:disableKeepInventory"),
              caption: iX("classic:disableKeepInventoryDescription"),
              disabled: LX,
              children: (0, jX.jsx)(QX.h, {
                checked: fX.disableKeepInventory,
                setChecked: XX => aX("disableKeepInventory", XX),
                disabled: LX
              })
            }), (0, jX.jsx)(WX, {
              label: iX("classic:persistInventory"),
              caption: iX("classic:persistInventoryDescription"),
              disabled: LX,
              children: (0, jX.jsx)(TX.d, {
                controlClassName: "ManageDropdown",
                options: NX.i.map((XX => ({
                  value: XX,
                  label: GX.i[XX]
                }))),
                value: fX.persistInventory,
                onChange: XX => aX("persistInventory", XX.value)
              })
            }), (0, jX.jsx)(WX, {
              label: iX("classic:persistWorld"),
              caption: iX("classic:persistWorldDescription"),
              disabled: LX,
              children: (0, jX.jsx)(QX.h, {
                checked: fX.persistWorld,
                setChecked: XX => aX("persistWorld", XX),
                disabled: LX
              })
            }), eX.b && fX.persistWorld && (0, jX.jsx)(WX, {
              label: iX("classic:fluidFlow"),
              caption: iX("classic:fluidFlowDescription"),
              disabled: LX,
              children: (0, jX.jsx)(QX.h, {
                checked: fX.enableFluidFlow,
                setChecked: XX => aX("enableFluidFlow", XX),
                disabled: LX
              })
            }), (0, jX.jsx)(WX, {
              label: iX("classic:disableLobbySpawn"),
              caption: iX("classic:disableLobbySpawnDescription"),
              disabled: LX,
              children: (0, jX.jsx)(QX.h, {
                checked: fX.disableLobbySpawn,
                setChecked: XX => aX("disableLobbySpawn", XX),
                disabled: LX
              })
            }), (0, jX.jsx)(WX, {
              label: iX("classic:hideLobbyCode"),
              caption: iX("classic:hideLobbyCodeDescription"),
              disabled: LX,
              children: (0, jX.jsx)(QX.h, {
                checked: fX.hideLobbyCode,
                setChecked: XX => aX("hideLobbyCode", XX),
                disabled: LX
              })
            })]
          })]
        }), (0, jX.jsx)(SX, {
          icon: "layer-group",
          title: iX("worldBuilder:pluginsSection"),
          disabled: !AX,
          children: (0, jX.jsx)(uX.e, {
            callbacks: cX,
            disabled: LX,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var JX = CX(5801),
      pX = CX(1738),
      BX = CX(1649),
      VX = CX(4731),
      MX = CX(1213),
      UX = CX(5640),
      FX = CX(5821),
      xX = CX(1593),
      yX = CX(5816),
      kX = CX(5807);
    const mX = 50,
      vX = .3;
    async function KX(XX) {
      const RX = await
      function(XX) {
        return new Promise(((RX, CX) => {
          const fX = new FileReader;
          fX.onload = () => RX(fX.result), fX.onerror = CX, fX.readAsDataURL(XX)
        }))
      }(XX), CX = await
      function(XX) {
        return new Promise(((RX, CX) => {
          const fX = new Image;
          fX.onload = () => RX(fX), fX.onerror = () => CX(new Error("Failed to load image")), fX.src = XX
        }))
      }(RX);
      if (CX.naturalHeight > CX.naturalWidth) throw new qX;
      const fX = 1024 * mX,
        {
          dataUrl: aX,
          finalQuality: nX
        } = function(XX, RX) {
          const CX = document.createElement("canvas");
          CX.width = XX.naturalWidth, CX.height = XX.naturalHeight, CX.getContext("2d").drawImage(XX, 0, 0);
          let fX = .92,
            aX = CX.toDataURL("image/jpeg", fX);
          for (; .75 * aX.length > RX && fX > .05;) fX -= .05, aX = CX.toDataURL("image/jpeg", fX);
          return {
            dataUrl: aX,
            finalQuality: fX
          }
        }(CX, fX);
      if (Math.ceil(.75 * aX.length) > fX) throw new lX;
      return {
        base64Jpg: aX,
        heavilyCompressed: nX < vX
      }
    }
    class qX extends Error {}
    class lX extends Error {}

    function YX(XX) {
      var RX;
      let {
        schematicId: CX,
        hasReadUploadPolicy: aX,
        onPolicyValidationError: iX,
        onThumbnailReady: LX
      } = XX;
      const {
        t: hX
      } = (0, oX.E)(), [GX, NX] = (0, fX.useState)(null), [eX, bX] = (0, fX.useState)(""), [QX, TX] = (0, fX.useState)(""), [uX, SX] = (0, fX.useState)(!0), [zX, WX] = (0, fX.useState)(!1), ZX = (0, fX.useRef)(!1), [JX, pX] = (0, fX.useState)(null), [BX, VX] = (0, fX.useState)(!1), [MX, UX] = (0, fX.useState)(!1), xX = (0, fX.useRef)(0), {
        getRootProps: yX,
        getInputProps: kX,
        isDragActive: mX
      } = (0, FX.b)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async XX => {
          if (0 === XX.length) return;
          const RX = XX[0],
            CX = ++xX.current;
          pX(null), VX(!1), NX(null), bX(RX.name);
          try {
            const XX = await KX(RX);
            if (CX !== xX.current) return;
            NX(XX), VX(XX.heavilyCompressed)
          } catch (fX) {
            if (CX !== xX.current) return;
            pX(hX(fX instanceof qX ? "thumbnail:portraitImagesNotAllowed" : fX instanceof lX ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), vX = eX.length <= 30 ? eX : `${eX.slice(0,27)}...`, YX = null !== (RX = null === GX || void 0 === GX ? void 0 : GX.base64Jpg) && void 0 !== RX ? RX : null, DX = QX.trim(), IX = DX.length >= dX.l && DX.length <= dX.h, wX = MX && !GX && !JX, HX = MX && !IX;
      return (0, jX.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, jX.jsxs)("div", {
          ...yX({
            className: PX()("ThumbnailUploadDropzone", {
              ActiveDrag: mX,
              ValidationError: wX
            })
          }),
          children: [(0, jX.jsx)("input", {
            ...kX()
          }), !mX && YX ? (0, jX.jsxs)(jX.Fragment, {
            children: [(0, jX.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, jX.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, jX.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, jX.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, jX.jsx)("img", {
                    src: YX,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, jX.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, jX.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, jX.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, jX.jsx)("img", {
                    src: YX,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, jX.jsxs)("div", {
              children: [(0, jX.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: vX
              }), (0, jX.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: hX("thumbnail:preview")
              })]
            })]
          }) : (0, jX.jsxs)(jX.Fragment, {
            children: [(0, jX.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, jX.jsx)(cX.c, {
                name: "image"
              })
            }), (0, jX.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: hX("thumbnail:dragImageHere")
            })]
          })]
        }), wX && (0, jX.jsx)("div", {
          className: "ThumbnailUploadError",
          children: hX("thumbnail:imageRequired")
        }), (0, jX.jsx)(AX.c, {
          className: PX()("ThumbnailUploadNameInput", {
            ValidationError: HX
          }),
          placeholderText: hX("thumbnail:thumbnailName"),
          defaultValue: QX,
          onValueChange: XX => {
            TX(XX)
          },
          maxLength: dX.h
        }), HX && (0, jX.jsx)("div", {
          className: "ThumbnailUploadError",
          children: hX("thumbnail:nameRequired", {
            min: dX.l,
            max: dX.h
          })
        }), (0, jX.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, jX.jsx)("input", {
            type: "checkbox",
            checked: uX,
            onChange: XX => {
              SX(XX.target.checked)
            }
          }), hX("thumbnail:setAsThumbnailOnceApproved")]
        }), BX && (0, jX.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: hX("thumbnail:heavyCompressionWarning")
        }), JX && (0, jX.jsx)("div", {
          className: "ThumbnailUploadError",
          children: JX
        }), (0, jX.jsx)(nX.n, {
          disabled: zX,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (UX(!0), !ZX.current && GX && IX && aX) {
              ZX.current = !0, WX(!0), pX(null);
              try {
                await LX(GX.base64Jpg, DX, uX ? CX : null)
              } catch (XX) {
                pX(XX.errorMessageForUser ? hX(XX.errorMessageForUser, XX.errorMessageTranslationParams) : hX("thumbnail:failedToUploadImage"))
              } finally {
                ZX.current = !1, WX(!1)
              }
            } else aX || iX()
          },
          children: hX(zX ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const DX = 2e3;

    function IX(XX) {
      let {
        schematicId: RX,
        ownedThumbnailCount: CX,
        onClose: aX,
        onThumbnailReady: nX
      } = XX;
      const {
        t: AX
      } = (0, oX.E)(), {
        userContext: LX
      } = (0, MX.e)(), [hX, GX] = (0, fX.useState)(!1), [NX, eX] = (0, fX.useState)(!1), [bX, QX] = (0, fX.useState)(!1), TX = (0, fX.useRef)(), {
        loading: uX,
        eligibility: SX
      } = (0, yX.b)(), zX = (0, yX.d)();
      (0, fX.useEffect)((() => () => {
        clearTimeout(TX.current)
      }), []);
      const WX = [];
      LX.isLoggedIn() || WX.push(AX("thumbnail:mustBeLoggedInToUpload")), CX >= dX.O && WX.push(AX("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: dX.O
      }));
      const ZX = null === SX || void 0 === SX ? void 0 : SX.thumbnailUploadWait;
      if (ZX && WX.push(zX("accountAge" === ZX.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", ZX.until)), !hX && WX.length > 0) return (0, jX.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, jX.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: AX("thumbnail:cannotUploadThumbnail")
        }), WX.map((XX => (0, jX.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, jX.jsx)(cX.c, {
            name: "triangle-exclamation"
          }), (0, jX.jsx)("span", {
            children: XX
          })]
        }, XX)))]
      });
      if (uX) return (0, jX.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, jX.jsx)(iX.c, {})
      });
      return (0, jX.jsxs)("div", {
        className: PX()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: hX
        }),
        children: [hX && (0, jX.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, jX.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, jX.jsx)(cX.c, {
              name: "check"
            }), (0, jX.jsx)(xX.d, {})]
          }), (0, jX.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: AX("thumbnail:thumbnailUploaded")
          })]
        }), (0, jX.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: AX("thumbnail:uploadThumbnail")
        }), (0, jX.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, jX.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, jX.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: AX("thumbnail:chooseImage", {
                maxSizeKb: mX
              })
            }), (0, jX.jsx)(YX, {
              schematicId: RX,
              hasReadUploadPolicy: NX,
              onPolicyValidationError: () => {
                QX(!0)
              },
              onThumbnailReady: async (XX, RX, CX) => {
                await nX(XX, RX, CX), GX(!0), TX.current = setTimeout(aX, DX)
              }
            })]
          }), (0, jX.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, jX.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: AX("thumbnail:uploadPolicy")
            }), (0, jX.jsx)(kX.c, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, jX.jsxs)("label", {
              className: PX()("ThumbnailUploadCheckbox Policy", {
                ValidationError: bX && !NX
              }),
              children: [(0, jX.jsx)("input", {
                type: "checkbox",
                checked: NX,
                onChange: XX => {
                  eX(XX.target.checked)
                }
              }), AX("thumbnail:agreeToUploadPolicy")]
            }), bX && !NX && (0, jX.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: AX("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function wX(XX) {
      let {
        imageUrl: RX,
        thumbnailName: CX,
        onClose: fX
      } = XX;
      const {
        t: aX
      } = (0, oX.E)();
      return (0, jX.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, jX.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: aX("thumbnail:deleteThumbnail")
        }), (0, jX.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== RX && (0, jX.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: RX,
            alt: CX
          }), (0, jX.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: CX
          })]
        }), (0, jX.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: aX("thumbnail:deleteThumbnailConfirmation")
        }), (0, jX.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, jX.jsxs)(nX.I, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => fX(!0),
            children: [(0, jX.jsx)(cX.c, {
              name: "trash-can"
            }), " ", aX("general:delete")]
          }), (0, jX.jsx)(nX.h, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => fX(!1),
            children: aX("general:cancel")
          })]
        })]
      })
    }
    var HX = CX(219);
    const sX = ["thumbnail:policyFollowGuidelines"],
      OX = {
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
          policyRows: sX,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: sX,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: sX,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function gX(XX) {
      let {
        rejectedThumbnails: RX,
        isAcknowledging: CX,
        onAcknowledge: fX
      } = XX;
      const {
        t: aX
      } = (0, oX.E)();
      return (0, jX.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, jX.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: aX("thumbnail:rejectedByModerators")
        }), RX.map((XX => (0, jX.jsx)(EX, {
          rejected: XX
        }, XX.thumbnail.id))), (0, jX.jsx)(nX.n, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: fX,
          disabled: CX,
          children: CX ? (0, jX.jsx)(iX.c, {}) : aX("thumbnail:gotIt")
        })]
      })
    }

    function EX(XX) {
      var RX;
      let {
        rejected: {
          thumbnail: CX,
          rejection: fX
        }
      } = XX;
      const {
        t: aX
      } = (0, oX.E)(), nX = null !== (RX = (0, HX.d)(OX, fX.policyId)) && void 0 !== RX ? RX : OX["custom-game-bad-thumbnail"], AX = new Date(fX.at).toLocaleDateString();
      return (0, jX.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, jX.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== CX.preview && (0, jX.jsx)("img", {
            src: CX.preview,
            alt: CX.name
          }), null === CX.preview && (0, jX.jsx)(cX.c, {
            name: "image-slash"
          })]
        }), (0, jX.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, jX.jsx)("div", {
            className: "RejectedThumbnailName",
            children: CX.name
          }), (0, jX.jsx)("div", {
            children: null !== fX.gameName ? aX("thumbnail:rejectedGameAndDate", {
              game: fX.gameName,
              date: AX
            }) : AX
          }), null !== fX.reason && (0, jX.jsx)("div", {
            children: aX("creatorModeration:moderatorNote", {
              reason: fX.reason
            })
          }), nX.policyRows.length > 0 && (0, jX.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: nX.policyRows.map((XX => (0, jX.jsxs)("li", {
              children: [(0, jX.jsx)(cX.c, {
                name: "x"
              }), (0, jX.jsx)("span", {
                children: aX(XX)
              })]
            }, XX)))
          }), (0, jX.jsxs)("div", {
            children: [null !== nX.example && null === fX.reason && `${aX(nX.example)} `, aX(nX.fix)]
          })]
        })]
      })
    }
    var tX = CX(1288);

    function rX(XX) {
      return null !== XX.preview ? XX.preview : XX.approved ? `${tX.clientSideServerUrls.s3Url}/${(0,pX.d)(XX.id)}` : null
    }

    function XR(XX) {
      return null !== XX.pendingKey ? {
        pendingKey: XX.pendingKey
      } : {
        thumbnailId: XX.id
      }
    }

    function RR(XX) {
      var RX, CX;
      let {
        schematicData: AX,
        updateSchematicData: LX,
        publishFormEnabled: dX,
        onClose: hX
      } = XX;
      const {
        t: GX
      } = (0, oX.E)(), {
        userContext: NX,
        isUserContextUpdating: eX
      } = (0, MX.e)(), bX = (0, VX.b)(), [QX, TX] = (0, fX.useState)([]), [uX, SX] = (0, fX.useState)([]), [zX, WX] = (0, fX.useState)(!0), [ZX, JX] = (0, fX.useState)(!1), [pX, FX] = (0, fX.useState)(null !== (RX = AX.customThumbnailId) && void 0 !== RX ? RX : null), [xX, yX] = (0, fX.useState)(null), kX = (0, fX.useRef)(null !== (CX = AX.customThumbnailId) && void 0 !== CX ? CX : null), mX = (0, fX.useRef)(0), vX = (0, fX.useRef)(null), KX = (0, fX.useRef)(null), qX = (0, fX.useRef)(null), lX = (0, fX.useRef)(!1);

      function YX(XX, RX) {
        qX.current && (clearTimeout(qX.current), qX.current = null), yX(XX), null !== XX && RX && (qX.current = setTimeout((() => {
          yX(null), qX.current = null
        }), 5e3))
      }(0, fX.useEffect)((() => () => {
        clearTimeout(KX.current), clearTimeout(qX.current)
      }), []);
      const DX = (0, fX.useCallback)((() => {
        WX(!0), BX.b.getOwnedThumbnails(NX).then((XX => {
          const RX = [],
            CX = [];
          for (const fX of XX.thumbnails) fX.rejection ? RX.push({
            thumbnail: fX,
            rejection: fX.rejection
          }) : CX.push(fX);
          RX.sort(((XX, RX) => RX.rejection.at - XX.rejection.at)), CX.sort(((XX, RX) => {
            const CX = XX.approved ? 1 : 0,
              fX = (RX.approved ? 1 : 0) - CX;
            return 0 !== fX ? fX : RX.lastUpdatedAt - XX.lastUpdatedAt
          })), SX(RX), TX(CX)
        })).catch((XX => {
          console.error("Failed to fetch thumbnails:", XX)
        })).finally((() => {
          WX(!1)
        }))
      }), [NX]);
      async function HX(XX, RX, CX) {
        return BX.b.uploadSchematicThumbnail(NX, XX, RX, CX).then((() => {
          YX({
            text: GX("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), DX()
        }))
      }

      function sX() {
        mX.current = Date.now(), KX.current = null;
        const XX = vX.current;
        vX.current = null, YX({
          text: GX("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), BX.b.setSchematicThumbnail(NX, AX.schematicId, XX).then((() => {
          bX.current && (YX({
            text: GX("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), kX.current = XX, LX("customThumbnailId", XX), LX("customThumbnailBlurhash", void 0), LX("customThumbnailVariants", void 0))
        })).catch((XX => {
          bX.current && (YX({
            text: XX.errorMessageForUser ? GX(XX.errorMessageForUser, XX.errorMessageTranslationParams) : GX("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), FX(kX.current))
        }))
      }

      function OX(XX) {
        FX(XX), vX.current = XX;
        const RX = Date.now() - mX.current;
        RX >= 1e3 ? sX() : (YX({
          text: GX("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), KX.current || (KX.current = setTimeout((() => {
          sX()
        }), 1e3 - RX)))
      }
      return (0, fX.useEffect)((() => {
        !1 === eX && DX()
      }), [eX, DX]), (0, jX.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, jX.jsxs)("div", {
          className: "SectionTitle",
          children: [GX("thumbnail:gameThumbnail"), xX && (0, jX.jsx)("span", {
            className: PX()("ThumbnailActionMsg", `ThumbnailActionMsg--${xX.type}`),
            children: xX.text
          })]
        }), (0, jX.jsxs)("div", {
          className: "SectionBody",
          children: [uX.length > 0 && (0, jX.jsx)(gX, {
            rejectedThumbnails: uX,
            isAcknowledging: ZX,
            onAcknowledge: async function() {
              JX(!0);
              const XX = await Promise.allSettled(uX.map((XX => {
                let {
                  thumbnail: RX
                } = XX;
                return BX.b.deleteSchematicThumbnail(NX, XR(RX))
              })));
              if (!bX.current) return;
              JX(!1);
              const RX = XX.filter((XX => "rejected" === XX.status));
              RX.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", RX), YX({
                text: GX("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), DX()
            }
          }), (0, jX.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, jX.jsxs)("div", {
              className: PX()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === pX
              }),
              onClick: () => OX(null),
              children: [(0, jX.jsx)(UX.e, {
                game: {
                  schematicId: AX.schematicId,
                  imageBlurhash: AX.imageBlurhash
                }
              }), (0, jX.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: GX("general:default")
              })]
            }), zX && (0, jX.jsx)(iX.c, {}), QX.map((XX => {
              var RX;
              const CX = rX(XX);
              return (0, jX.jsxs)("div", {
                className: PX()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: XX.approved && pX === XX.id,
                  ThumbnailGridItemPending: !XX.approved
                }),
                onClick: () => {
                  XX.approved && OX(XX.id)
                },
                children: [null !== CX && (0, jX.jsx)("img", {
                  src: CX,
                  alt: XX.name
                }), (0, jX.jsx)(nX.I, {
                  className: "ThumbnailDeleteButton",
                  onClick: RX => async function(XX, RX) {
                    XX.stopPropagation();
                    const CX = await aX.NotificationProvider.showCustomPopup({
                        body: XX => (0, jX.jsx)(wX, {
                          imageUrl: rX(RX),
                          thumbnailName: RX.name,
                          onClose: RX => {
                            RX && (lX.current = !0), XX()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: hX
                      }).getResult(),
                      fX = lX.current;
                    lX.current = !1, fX && !0 === CX && (bX.current && YX({
                      text: GX("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), BX.b.deleteSchematicThumbnail(NX, XR(RX)).then((() => {
                      bX.current && (YX({
                        text: GX("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== RX.id && kX.current === RX.id && OX(null), DX())
                    })).catch((XX => {
                      bX.current && YX({
                        text: XX.errorMessageForUser ? GX(XX.errorMessageForUser, XX.errorMessageTranslationParams) : GX("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(RX, XX),
                  children: (0, jX.jsx)(cX.c, {
                    name: "trash-can"
                  })
                }), XX.approved && (0, jX.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: XX.name
                }), !XX.approved && (0, jX.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, jX.jsx)(cX.c, {
                    name: "hourglass-clock"
                  })
                }), !XX.approved && (0, jX.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [XX.name, (0, jX.jsx)("br", {}), GX("thumbnail:pendingApproval")]
                })]
              }, null !== (RX = XX.id) && void 0 !== RX ? RX : XX.pendingKey)
            })), (0, jX.jsxs)("div", {
              className: PX()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !dX
              }),
              onClick: () => {
                dX && function(XX) {
                  let {
                    schematicId: RX,
                    ownedThumbnailCount: CX,
                    onThumbnailReady: fX,
                    onClose: nX
                  } = XX;
                  aX.NotificationProvider.showCustomPopup({
                    body: XX => (0, jX.jsx)(IX, {
                      schematicId: RX,
                      ownedThumbnailCount: CX,
                      onClose: XX,
                      onThumbnailReady: fX
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: nX,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: AX.schematicId,
                  ownedThumbnailCount: QX.length,
                  onThumbnailReady: HX,
                  onClose: hX
                })
              },
              children: [(0, jX.jsx)(cX.c, {
                name: "plus"
              }), (0, jX.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: GX("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var CR = CX(2385),
      fR = CX(5858),
      aR = CX(5867),
      nR = CX(5912);

    function AR(XX) {
      let {
        schematicData: RX,
        setTexturePack: CX,
        initializeTexturePack: aX,
        publishFormEnabled: nX
      } = XX;
      const {
        t: AX
      } = (0, oX.E)(), [iX, LX] = (0, fX.useState)(null), [cX, dX] = (0, fX.useState)(null), [hX, GX] = (0, fX.useState)(!1), NX = (0, VX.b)(), eX = nX && !hX, bX = RX.customTexturePackKey;

      function QX(XX) {
        var RX;
        LX(XX.metaData.id), dX(null !== (RX = XX.metaData.fromFolderName) && void 0 !== RX ? RX : null), (XX.metaData.id !== CR.m.CUSTOM || XX.metaData.fromFolderName) && CX(XX)
      }
      return (0, fX.useEffect)((() => {
        bX && (GX(!0), (0, fR.e)(bX).then((XX => {
          var RX;
          NX.current && (XX ? (LX(XX.metaData.id), dX(null !== (RX = XX.metaData.fromFolderName) && void 0 !== RX ? RX : null), aX(XX)) : console.error(`No texture pack at ${bX}`))
        })).catch((XX => {
          console.error("Error fetching texture pack: ", XX)
        })).finally((() => {
          GX(!1)
        })))
      }), [bX, aX, NX]), (0, jX.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, jX.jsx)("div", {
          className: "SectionTitle",
          children: AX("customTexturePack:customTexturePack")
        }), (0, jX.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, jX.jsx)("div", {
            className: PX()("TexturePack", {
              Selected: null === iX && !hX,
              Disabled: !eX
            }),
            onClick: () => {
              eX && (LX(null), CX(null), dX(null))
            },
            children: (0, jX.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(CR.m).map((XX => (0, jX.jsx)(aR.d, {
            id: XX,
            isSelected: XX === iX,
            setSelected: QX,
            disabled: !eX
          }, XX)))]
        }), iX === CR.m.CUSTOM && (0, jX.jsx)(nR.b, {
          folderName: cX,
          onTexturePackUpdated: QX,
          disabled: !eX,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var oR = CX(5952);

    function iR(XX) {
      var RX;
      let {
        gameCategory: CX,
        setGameCategory: fX,
        disabled: aX
      } = XX;
      const AX = null !== (RX = (0, GX.mb)(CX)) && void 0 !== RX ? RX : "other";
      return (0, jX.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, jX.jsx)(QX.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: aX,
          children: (0, jX.jsx)(TX.d, {
            options: GX.$.map((XX => ({
              value: XX,
              label: GX._[XX]
            }))),
            value: AX,
            onChange: XX => {
              XX.value !== AX && fX(GX.U[XX.value][0])
            }
          })
        }), (0, jX.jsx)(QX.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: aX,
          children: (0, jX.jsx)("div", {
            className: "GameCategoryOptions",
            children: GX.U[AX].map((XX => (0, jX.jsx)(nX.R, {
              active: XX === CX,
              onClick: () => {
                fX(XX)
              },
              children: (0, GX.ib)(XX)
            }, XX)))
          })
        })]
      })
    }
    var LR = CX(5804);

    function cR(XX) {
      let {
        editor: RX,
        onClose: CX
      } = XX;
      const {
        t: fX
      } = (0, oX.E)(), {
        schematicData: aX,
        updateSchematicData: nX,
        publishFormEnabled: iX,
        formEnabled: LX
      } = RX;
      return (0, jX.jsxs)(jX.Fragment, {
        children: [(0, jX.jsxs)(SX, {
          icon: "pen-to-square",
          title: fX("worldBuilder:basicsSection"),
          disabled: !LX,
          children: [(0, jX.jsx)(zX, {
            label: fX("general:name"),
            caption: fX("worldBuilder:schematicNameTagsHint"),
            children: (0, jX.jsx)(AX.c, {
              className: "SchematicPageName",
              defaultValue: aX.name,
              onValueChange: XX => nX("name", XX),
              placeholderText: fX("worldBuilder:schematicNamePlaceholder"),
              maxLength: dX.jb
            })
          }), (0, jX.jsx)(zX, {
            label: fX("general:description"),
            children: (0, jX.jsx)(AX.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: aX.description,
              onValueChange: XX => nX("description", XX),
              placeholderText: fX("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: dX.gb
            })
          }), (0, jX.jsx)(iR, {
            gameCategory: aX.gameCategory,
            setGameCategory: XX => nX("gameCategory", XX),
            disabled: !iX
          }), !0 === aX.gamePublished && (0, jX.jsx)(RR, {
            schematicData: aX,
            updateSchematicData: nX,
            publishFormEnabled: iX,
            onClose: function() {
              null === CX || void 0 === CX || CX()
            }
          }), (0, jX.jsx)(LR.g, {})]
        }), (0, jX.jsx)(ZX, {
          schematicData: aX,
          updateSchematicData: nX,
          publishFormEnabled: iX,
          formEnabled: LX
        }), !0 === aX.gamePublished && (0, jX.jsx)(SX, {
          icon: "palette",
          title: fX("worldBuilder:texturePackSection"),
          disabled: !LX,
          children: (0, jX.jsx)(AR, {
            schematicData: aX,
            setTexturePack: RX.setTexturePack,
            initializeTexturePack: RX.initializeTexturePack,
            publishFormEnabled: iX
          })
        })]
      })
    }

    function dR(XX) {
      let {
        editor: RX
      } = XX;
      const {
        t: CX
      } = (0, oX.E)(), {
        schematicData: fX,
        formEnabled: aX,
        hasUnsavedChanges: AX,
        publishSuspendedUntil: dX
      } = RX, hX = (0, yX.g)(), PX = !0 === fX.gamePublished ? dX : null, GX = aX && AX && null === PX;
      return (0, jX.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== PX && (0, jX.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: hX(PX)
        }), aX && AX && null === PX && (0, jX.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, jX.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), CX("worldBuilder:unsavedChanges")]
        }), (0, jX.jsx)(LX.e, {
          tooltipInner: (0, jX.jsx)("div", {
            className: "SaveButtonTooltip",
            children: CX(aX && !AX ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, jX.jsxs)(nX.d, {
            className: "SaveChangesButton",
            onClick: () => RX.saveSchematic(fX.gamePublished),
            disabled: !GX,
            children: [(0, jX.jsxs)("span", {
              className: aX ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, jX.jsx)(cX.c, {
                name: "wrench"
              }), " ", CX("worldBuilder:saveChanges")]
            }), !aX && (0, jX.jsx)(iX.c, {})]
          })
        })]
      })
    }

    function hR(XX) {
      let {
        schematic: RX,
        onSchematicUpdate: CX,
        onClose: aX,
        inSourceWorld: AX
      } = XX;
      const {
        t: iX
      } = (0, oX.E)();

      function LX() {
        null === aX || void 0 === aX || aX()
      }
      const cX = (0, oR.c)(RX, {
        onNavigateAway: LX,
        inSourceWorld: AX
      });
      return (0, fX.useEffect)((() => {
        null === CX || void 0 === CX || CX(cX.schematicData)
      }), [cX.schematicData, CX]), (0, jX.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, jX.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, jX.jsx)(nX.b, {
            onClick: LX,
            children: iX("worldBuilder:back")
          }), (0, jX.jsx)(SX, {
            icon: "rocket-launch",
            title: iX("worldBuilder:actionsSection"),
            disabled: !cX.formEnabled,
            children: (0, jX.jsx)(JX.e, {
              editor: cX
            })
          }), (0, jX.jsx)(cR, {
            editor: cX,
            onClose: LX
          })]
        }), (0, jX.jsx)(dR, {
          editor: cX
        })]
      })
    }

    function PR(XX) {
      let {
        schematic: RX,
        onSchematicUpdate: CX,
        onClose: fX,
        inSourceWorld: nX
      } = XX;
      aX.NotificationProvider.showCustomPopup({
        body: XX => (0, jX.jsx)(hR, {
          schematic: RX,
          onSchematicUpdate: CX,
          onClose: XX,
          inSourceWorld: nX
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: fX,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  5801: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => PX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(1275),
      AX = CX(1482),
      oX = CX(1590),
      iX = CX(1517),
      LX = CX(1479),
      cX = CX(5804),
      dX = CX(5816),
      hX = CX(1373);

    function PX(XX) {
      let {
        editor: RX,
        className: CX,
        publishRefusal: fX = null
      } = XX;
      const {
        t: PX
      } = (0, nX.E)(), {
        schematicData: GX,
        formEnabled: NX,
        publishFormEnabled: eX,
        publishSuspendedUntil: bX
      } = RX, QX = !NX || !eX, TX = (0, dX.g)();
      return (0, hX.jsxs)("div", {
        className: aX()("PublishButtonContainer", CX),
        children: [RX.canEditSourceWorld && (0, hX.jsxs)(oX.d, {
          onClick: RX.editSourceWorld,
          disabled: QX,
          children: [(0, hX.jsx)(AX.c, {
            name: "edit"
          }), " ", PX("worldBuilder:editSourceWorld")]
        }), !GX.gamePublished && (0, hX.jsx)(iX.e, {
          tooltipInner: (0, hX.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== fX && void 0 !== fX ? fX : PX("worldBuilder:publishAsGameDescription")
          }),
          children: (0, hX.jsxs)(oX.n, {
            onClick: () => RX.saveSchematic(!0),
            disabled: QX || null !== fX || null !== bX,
            children: [(0, hX.jsx)(AX.c, {
              name: "rocket-launch"
            }), " ", PX("worldBuilder:publishAsGame"), " ", (0, hX.jsx)(AX.c, {
              name: "info-circle"
            })]
          })
        }), !0 === GX.gamePublished && (0, hX.jsxs)(hX.Fragment, {
          children: [(0, hX.jsx)(iX.e, {
            tooltipInner: (0, hX.jsx)("div", {
              className: "PublishButtonTooltip",
              children: PX("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, hX.jsxs)(oX.I, {
              onClick: RX.unpublishSchematic,
              disabled: QX,
              children: [(0, hX.jsx)(AX.c, {
                name: "rocket-launch"
              }), " ", PX("worldBuilder:unpublishAsGame"), " ", (0, hX.jsx)(AX.c, {
                name: "info-circle"
              })]
            })
          }), (0, hX.jsxs)(oX.d, {
            onClick: RX.playGame,
            disabled: QX,
            children: [(0, hX.jsx)(AX.c, {
              name: "joystick"
            }), " ", PX("general:playGame")]
          })]
        }), !NX && (0, hX.jsx)(LX.c, {
          loaderType: "Secondary"
        }), !GX.gamePublished && null !== bX && (0, hX.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: TX(bX)
        }), RX.askingPublishingPolicy && (0, hX.jsx)(cX.d, {
          onAnswer: RX.answerPublishingPolicy
        })]
      })
    }
  },
  5858: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    var fX = CX(1288);
    async function aX(XX) {
      const RX = await fetch(`${fX.clientSideServerUrls.s3Url}/${XX}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === RX.status || 403 === RX.status) return null;
      if (!RX.ok) throw new Error(`Failed to download the texture pack (${RX.status})`);
      return await RX.json()
    }
  },
  5816: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      d: () => iX,
      g: () => LX
    });
    var fX = CX(58),
      aX = CX(1649),
      nX = CX(1275),
      AX = CX(1213);

    function oX() {
      let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: RX
      } = (0, AX.e)(), [CX, nX] = (0, fX.useState)((() => ({
        loading: XX && RX.isLoggedIn(),
        eligibility: null
      })));
      if ((0, fX.useEffect)((() => {
          if (!XX || !RX.isLoggedIn()) return void nX({
            loading: !1,
            eligibility: null
          });
          let CX = !1;
          return aX.b.getCreatorEligibility(RX).then((XX => {
            CX || nX({
              loading: !1,
              eligibility: XX
            })
          })).catch((XX => {
            console.warn("Failed to load creator eligibility", XX), CX || nX({
              loading: !1,
              eligibility: null
            })
          })), () => {
            CX = !0
          }
        }), [RX, XX]), null === CX.eligibility) return CX;
      const oX = Date.now(),
        {
          thumbnailUploadWait: iX,
          publishSuspendedUntil: LX
        } = CX.eligibility;
      return {
        loading: CX.loading,
        eligibility: {
          thumbnailUploadWait: null !== iX && iX.until > oX ? iX : null,
          publishSuspendedUntil: null !== LX && LX > oX ? LX : null
        }
      }
    }

    function iX() {
      const {
        t: XX,
        selectedLanguage: RX
      } = (0, nX.E)();
      return (CX, fX) => XX(CX, {
        date: (0, nX.f)(RX.code, CX, fX, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function LX() {
      const {
        t: XX,
        selectedLanguage: RX
      } = (0, nX.E)();
      return CX => {
        const fX = "worldBuilder:publishSuspended";
        return XX(fX, {
          date: (0, nX.f)(RX.code, fX, CX, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  5952: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => TX
    });
    var fX = CX(58),
      aX = CX(1466),
      nX = CX(1157),
      AX = CX(177),
      oX = CX(3052),
      iX = CX(1699),
      LX = CX(23),
      cX = CX(2140),
      dX = CX(1649),
      hX = CX(5280),
      PX = CX(1503),
      GX = CX(2070),
      NX = CX(1213),
      eX = CX(1665),
      bX = CX(5816);

    function QX(XX, RX) {
      return {
        schematicId: XX.schematicId,
        name: XX.name,
        description: XX.description,
        gamePublished: RX,
        gameCategory: XX.gameCategory,
        defaultGamemode: XX.defaultGamemode,
        voidDeathHeight: XX.voidDeathHeight,
        disableKeepInventory: XX.disableKeepInventory,
        disableTpRequests: XX.disableTpRequests,
        disableLobbySpawn: XX.disableLobbySpawn,
        disableMobs: XX.disableMobs,
        disableSpawnProtection: XX.disableSpawnProtection,
        disableFallDamage: XX.disableFallDamage,
        worldBorder: XX.worldBorder,
        hideLobbyCode: XX.hideLobbyCode,
        enableSmpMarketplace: XX.enableSmpMarketplace,
        enableSurvivalGuns: XX.enableSurvivalGuns,
        enableSpawnReset: XX.enableSpawnReset,
        enableDayNight: XX.enableDayNight,
        persistWorld: XX.persistWorld,
        persistInventory: XX.persistInventory,
        enableFluidFlow: XX.enableFluidFlow
      }
    }

    function TX(XX) {
      var RX, CX;
      let {
        onNavigateAway: TX,
        inSourceWorld: uX = !1,
        canManage: jX = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: SX
      } = (0, NX.e)(), zX = (0, eX.useNavigatePreserveSearch)(), [WX, ZX] = (0, fX.useState)({
        ...XX
      }), [JX, pX] = (0, fX.useState)("Enter"), [BX, VX] = (0, fX.useState)(void 0), [MX, UX] = (0, fX.useState)(!1), FX = (0, fX.useRef)(QX(XX, XX.gamePublished)), xX = (0, fX.useRef)(void 0), yX = "Enter" === JX, kX = null !== (RX = null === (CX = (0, bX.b)(jX).eligibility) || void 0 === CX ? void 0 : CX.publishSuspendedUntil) && void 0 !== RX ? RX : null, mX = SX.playerHasRank("developer") || SX.playerHasRank("admin") || "Enter" === JX && !1 !== WX.schematicContainsSpawnBlock, vX = void 0 !== BX && BX !== xX.current || JSON.stringify(QX(WX, WX.gamePublished)) !== JSON.stringify(FX.current);

      function KX(XX, RX) {
        ZX((CX => ({
          ...CX,
          [XX]: RX
        })))
      }
      const qX = (0, fX.useCallback)((XX => {
        xX.current = XX, VX(XX)
      }), []);

      function lX() {
        return (0, iX.B)((0, nX.u)(WX.schematicId), WX)
      }

      function YX(XX, RX) {
        pX("Loading");
        const CX = QX(WX, XX),
          fX = BX !== xX.current ? BX : void 0;
        dX.b.updateSchematic(SX, CX, fX, RX).then((RX => {
          let {
            customTexturePackKey: fX
          } = RX;
          pX("Success"), KX("customTexturePackKey", fX), FX.current = CX, xX.current = void 0, VX(void 0), !XX || WX.gamePublished || TX || GX.j.showGamePublished(WX.name, lX()), setTimeout((() => {
            KX("gamePublished", XX), pX("Enter")
          }), 1e3)
        })).catch((XX => {
          if (XX instanceof AX.e && XX.errorMessageForUser === oX.E && void 0 === RX) return pX("Enter"), void UX(!0);
          var CX;
          (console.error("Failed to save schematic:", XX), pX("Error"), XX instanceof AX.e && XX.errorMessageForUser) && PX.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: XX.errorMessageForUser,
            textOpts: {
              subtitle: null !== (CX = XX.errorMessageTranslationParams) && void 0 !== CX ? CX : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            pX("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: WX,
        updateSchematicData: KX,
        setTexturePack: VX,
        initializeTexturePack: qX,
        updateState: JX,
        formEnabled: yX,
        publishFormEnabled: mX,
        hasUnsavedChanges: vX,
        publishSuspendedUntil: kX,
        canEditSourceWorld: !uX,
        saveSchematic: YX,
        unpublishSchematic: function() {
          PX.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((XX => {
            !0 === XX && YX(!1)
          }))
        },
        askingPublishingPolicy: MX,
        answerPublishingPolicy: function(XX) {
          UX(!1), XX && YX(!0, oX.H)
        },
        editSourceWorld: function() {
          pX("Loading"), hX.d.getSourceWorld(WX.schematicId).then((XX => {
            cX.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, LX.k)("other"), zX((0, aX.b)("classic", XX)), null === TX || void 0 === TX || TX()
          })).catch((XX => {
            console.error("Failed to get source world:", XX), pX("Error"), setTimeout((() => {
              pX("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          cX.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), zX(lX()), null === TX || void 0 === TX || TX()
        }
      }
    }
  },
  5681: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      c: () => hX,
      f: () => iX,
      j: () => GX,
      n: () => LX,
      o: () => PX
    });
    var fX = CX(5686),
      aX = CX(5691);
    const nX = !1,
      AX = fX.k.map((XX => {
        const RX = [];
        for (let nX = 1; nX <= XX.reach; nX++) RX.push(aX.k[(0, fX.g)(XX.source, nX)].id);
        const CX = "water" === XX.family;
        return Object.freeze({
          name: XX.kind,
          family: XX.family,
          reach: XX.reach,
          stepTicks: CX ? 5 : 10,
          slopeDistance: CX ? 4 : 2,
          sourceId: aX.k[XX.source].id,
          fallingId: aX.k[(0, fX.d)(XX.source)].id,
          flowingIds: Object.freeze(RX),
          makesSources: CX,
          stillId: aX.k[XX.still].id
        })
      })),
      oX = new Map;
    for (const NX of AX) oX.set(NX.sourceId, Object.freeze({
      kind: NX,
      state: "source",
      distance: 0
    })), oX.set(NX.fallingId, Object.freeze({
      kind: NX,
      state: "falling",
      distance: 0
    })), NX.flowingIds.forEach(((XX, RX) => {
      oX.set(XX, Object.freeze({
        kind: NX,
        state: "flowing",
        distance: RX + 1
      }))
    }));

    function iX(XX) {
      return AX.find((RX => RX.name === XX))
    }

    function LX(XX) {
      return null === XX ? void 0 : oX.get(XX)
    }
    const cX = new Uint8Array(65536);
    for (const [NX, eX] of oX) cX[NX] = "source" === eX.state ? 1 : 2;
    const dX = new Map;
    for (const NX of AX) dX.set(NX.stillId, NX.family);

    function hX(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = LX(XX)) || void 0 === CX ? void 0 : CX.kind.family) && void 0 !== RX ? RX : PX(XX)
    }

    function PX(XX) {
      var RX;
      return null === XX ? null : null !== (RX = dX.get(XX)) && void 0 !== RX ? RX : null
    }
    aX.k.Obsidian.id, aX.k["Messy Stone"].id;

    function GX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let XX = 0;
        for (const RX of AX) XX = Math.max(XX, RX.stillId, RX.sourceId, RX.fallingId, ...RX.flowingIds);
        return XX
      }() + 1;
      const RX = new Uint8Array(XX);
      for (const CX of AX) {
        const fX = ("water" === CX.family ? 1 : 2) << 4;
        for (const aX of [CX.stillId, CX.sourceId, CX.fallingId, ...CX.flowingIds]) aX < XX && (RX[aX] = fX)
      }
      return RX
    }
  },
  5676: () => {}
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);