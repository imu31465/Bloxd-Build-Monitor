export const id = 142;
export const ids = [142];
export const modules = {
  7595: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => fY,
      g: () => ZY,
      i: () => CY
    });
    var lY = bY(1587),
      HY = (bY(7600), bY(1517)),
      vY = bY(1391),
      qY = bY.n(vY),
      BY = bY(1792),
      VY = (bY(64), bY(6488)),
      yY = bY(1813),
      pY = bY(1418);

    function ZY(YY) {
      let {
        children: QY,
        label: bY,
        className: vY,
        circleInfoText: VY,
        disabled: ZY,
        onLabelClick: fY
      } = YY;
      const {
        t: CY
      } = (0, HY.B)(), oY = (0, pY.jsxs)(lY.c, {
        level: 2,
        surface: "panel",
        className: qY()("Label", {
          ClickableLabel: void 0 !== fY
        }),
        onClick: fY,
        children: [CY(bY), VY && (0, pY.jsx)(yY.e, {
          name: "circle-info"
        })]
      });
      return (0, pY.jsxs)("div", {
        className: qY()("LabeledInput", {
          [vY]: vY,
          DisabledLabelInput: ZY
        }),
        children: [VY && (0, pY.jsx)(BY.g, {
          tooltipInner: (0, pY.jsx)("div", {
            className: "LabeledInputTooltip",
            children: CY(VY)
          }),
          children: oY
        }), !VY && oY, QY]
      })
    }

    function fY(YY) {
      let {
        checked: QY,
        setChecked: bY,
        disabled: HY = !1
      } = YY;
      return (0, pY.jsx)(lY.c, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": HY || void 0,
        onClick: YY => {
          HY || bY(!QY)
        },
        children: (0, pY.jsx)(VY.c, {
          checked: QY,
          onChange: YY => {
            bY(YY.target.checked)
          },
          disabled: HY
        })
      })
    }

    function CY(YY) {
      let {
        checked: QY,
        setChecked: bY,
        disabled: lY
      } = YY;
      return (0, pY.jsx)("div", {
        className: qY()("SwitchContainer", {
          SwitchContainerDisabled: lY
        }),
        onClick: () => {
          lY || bY(!QY)
        },
        children: (0, pY.jsx)(VY.c, {
          checked: QY,
          onChange: YY => {
            bY(YY.target.checked)
          },
          disabled: !!lY
        })
      })
    }
  },
  7604: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(6793),
      qY = bY(1517),
      BY = bY(1587),
      VY = bY(1418);
    const yY = [...vY.n, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function pY(YY) {
      const {
        disabled: QY,
        hideWrapper: bY
      } = YY, {
        t: lY
      } = (0, qY.B)(), HY = (YY.advancedMode ? yY.map((QY => [QY, YY.callbacks[QY]])) : vY.n.map((QY => [QY, YY.callbacks[QY]]))).map((YY => {
        let [bY, lY] = YY;
        return (0, VY.jsx)(ZY, {
          plugin: bY,
          callbacks: lY,
          disabled: QY
        }, bY)
      }));
      return bY ? (0, VY.jsx)("div", {
        className: "PluginsGrid",
        children: HY
      }) : (0, VY.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, VY.jsx)("div", {
          className: "SectionTitle",
          children: lY("worldBuilder:pluginsSection")
        }), (0, VY.jsx)(BY.c, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: HY
        })]
      })
    }

    function ZY(YY) {
      let {
        plugin: QY,
        callbacks: {
          isEnabled: bY,
          sG: lY
        },
        disabled: vY
      } = YY;
      const {
        t: yY
      } = (0, qY.B)(), pY = bY();
      return (0, VY.jsxs)(BY.c, {
        level: 2,
        className: HY()("PluginCard", {
          PluginCardEnabled: pY,
          PluginCardDisabledForm: vY
        }),
        "data-pad-focusable": !0,
        "aria-disabled": vY || void 0,
        onClick: () => {
          vY || lY(!pY)
        },
        children: [(0, VY.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, VY.jsx)("img", {
            src: `/textures/games/classic/customGames/${QY}.png`,
            alt: QY
          })
        }), (0, VY.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, VY.jsx)("div", {
            className: "PluginCardTitle",
            children: yY(fY[QY])
          }), (0, VY.jsx)("div", {
            className: "PluginCardDescription",
            children: yY(CY[QY])
          })]
        }), (0, VY.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: yY(pY ? "general:on" : "general:off")
        })]
      })
    }
    const fY = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      CY = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7615: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => yY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1517),
      qY = bY(1813),
      BY = bY(1418);

    function VY(YY) {
      let {
        textKey: QY,
        allowed: bY
      } = YY;
      const {
        t: lY
      } = (0, vY.B)();
      return (0, BY.jsxs)("li", {
        className: HY()("PolicyListItem", bY ? "Allowed" : "NotAllowed"),
        children: [(0, BY.jsx)(qY.e, {
          name: bY ? "check" : "x"
        }), (0, BY.jsx)("span", {
          children: lY(QY)
        })]
      })
    }

    function yY(YY) {
      let {
        allowed: QY,
        notAllowed: bY
      } = YY;
      return (0, BY.jsxs)("ul", {
        className: "PolicyList",
        children: [QY.map((YY => (0, BY.jsx)(VY, {
          textKey: YY,
          allowed: !0
        }, YY))), bY.map((YY => (0, BY.jsx)(VY, {
          textKey: YY,
          allowed: !1
        }, YY)))]
      })
    }
  },
  7611: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => GY,
      d: () => AY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(84),
      BY = bY(3857),
      VY = bY(1517),
      yY = bY(7595),
      pY = bY(1813),
      ZY = bY(1785),
      fY = bY(1900),
      CY = bY(6744),
      oY = bY(7615),
      FY = bY(1418);

    function xY(YY) {
      return (0, qY.createPortal)((0, FY.jsx)(ZY.d, {
        ...YY
      }), document.body)
    }
    const KY = BY.B.map((YY => `worldBuilder:publishingPolicy_${YY}`)),
      eY = Object.keys(BY.E).map((YY => `worldBuilder:publishingPolicy_${YY}`));

    function DY(YY) {
      let {
        onScrolledToEnd: QY
      } = YY;
      const bY = (0, lY.useRef)(null),
        {
          after: HY
        } = (0, CY.f)(bY, "y");
      return (0, lY.useEffect)((() => {
        HY || null === QY || void 0 === QY || QY()
      }), [HY, QY]), (0, FY.jsx)("div", {
        ref: bY,
        className: vY()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: HY
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, FY.jsx)(oY.b, {
          allowed: KY,
          notAllowed: eY
        })
      })
    }

    function GY(YY) {
      let {
        onAnswer: QY
      } = YY;
      const [bY, HY] = (0, lY.useState)(!1), [vY, qY] = (0, lY.useState)(!1), BY = (0, lY.useCallback)((() => {
        qY(!0)
      }), []);
      return (0, FY.jsx)(xY, {
        close: () => {
          QY(!1)
        },
        disableExitButton: !0,
        body: (0, FY.jsxs)(ZY.h, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !bY,
            onClick: () => {
              QY(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              QY(!1)
            }
          },
          children: [(0, FY.jsx)(DY, {
            onScrolledToEnd: BY
          }), (0, FY.jsx)(yY.g, {
            className: "PublishingPolicyAgree",
            label: vY ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !vY,
            onLabelClick: () => {
              HY(!bY)
            },
            children: (0, FY.jsx)(yY.e, {
              checked: bY,
              setChecked: HY,
              disabled: !vY
            })
          })]
        })
      })
    }

    function AY() {
      const {
        t: YY
      } = (0, VY.B)(), [QY, bY] = (0, lY.useState)(!1);
      return (0, FY.jsxs)(FY.Fragment, {
        children: [(0, FY.jsxs)(fY.Y, {
          className: "PublishingPolicyLink",
          onClick: () => {
            bY(!0)
          },
          children: [(0, FY.jsx)(pY.e, {
            name: "shield-halved"
          }), " ", YY("worldBuilder:publishingPolicy")]
        }), QY && (0, FY.jsx)(xY, {
          close: () => {
            bY(!1)
          },
          body: (0, FY.jsx)(ZY.h, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, FY.jsx)(DY, {})
          })
        })]
      })
    }
  },
  7588: (YY, QY, bY) => {
    bY.d(QY, {
      j: () => LQ,
      e: () => AQ,
      i: () => GQ,
      k: () => mQ
    });
    var lY = bY(64),
      HY = bY(1776),
      vY = bY(1900),
      qY = bY(2213),
      BY = bY(1517),
      VY = bY(1914),
      yY = bY(1792),
      pY = bY(1813),
      ZY = bY(425),
      fY = bY(1391),
      CY = bY.n(fY),
      oY = bY(438),
      FY = bY(6793),
      xY = bY(769),
      KY = bY(7595),
      eY = bY(5223),
      DY = bY(7604),
      GY = bY(1587),
      AY = bY(1418);

    function LY(YY) {
      let {
        icon: QY,
        title: bY,
        disabled: lY,
        children: HY
      } = YY;
      return (0, AY.jsxs)(GY.c, {
        level: 3,
        surface: "control",
        className: CY()("ManageCard", {
          ManageCardDisabled: lY
        }),
        children: [(0, AY.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, AY.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, AY.jsx)(pY.e, {
              name: QY
            })
          }), (0, AY.jsx)("div", {
            children: (0, AY.jsx)("h2", {
              className: "ManageCardTitle",
              children: bY
            })
          })]
        }), (0, AY.jsxs)("div", {
          className: "ManageCardBody",
          children: [HY, lY && (0, AY.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function mY(YY) {
      let {
        label: QY,
        caption: bY,
        children: lY
      } = YY;
      return (0, AY.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, AY.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: QY
        }), lY, bY && (0, AY.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: bY
        })]
      })
    }

    function PY(YY) {
      let {
        label: QY,
        caption: bY,
        disabled: lY,
        children: HY
      } = YY;
      return (0, AY.jsxs)("div", {
        className: CY()("ManageField", {
          ManageFieldDisabled: lY
        }),
        children: [(0, AY.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, AY.jsx)("div", {
            className: "ManageFieldLabel",
            children: QY
          }), (0, AY.jsx)("div", {
            className: "ManageFieldCaption",
            children: bY
          })]
        }), (0, AY.jsx)("div", {
          className: "ManageFieldControl",
          children: HY
        })]
      })
    }

    function rY(YY) {
      var QY, bY;
      let {
        schematicData: lY,
        updateSchematicData: HY,
        publishFormEnabled: vY,
        formEnabled: qY
      } = YY;
      const {
        t: VY
      } = (0, BY.B)(), yY = !vY, pY = {
        tpRequests: {
          isEnabled: () => !lY.disableTpRequests,
          sG: YY => HY("disableTpRequests", !YY)
        },
        spawnProtection: {
          isEnabled: () => !lY.disableSpawnProtection,
          sG: YY => HY("disableSpawnProtection", !YY)
        },
        spawnReset: {
          isEnabled: () => !!lY.enableSpawnReset,
          sG: YY => HY("enableSpawnReset", YY)
        },
        smpMarketplace: {
          isEnabled: () => !!lY.enableSmpMarketplace,
          sG: YY => HY("enableSmpMarketplace", YY)
        },
        survivalGuns: {
          isEnabled: () => !!lY.enableSurvivalGuns,
          sG: YY => HY("enableSurvivalGuns", YY)
        },
        fallDamage: {
          isEnabled: () => !lY.disableFallDamage,
          sG: YY => HY("disableFallDamage", !YY)
        },
        dayNight: {
          isEnabled: () => !!lY.enableDayNight,
          sG: YY => HY("enableDayNight", YY)
        }
      };
      return (0, AY.jsxs)(AY.Fragment, {
        children: [!1 === lY.schematicContainsSpawnBlock && (0, AY.jsx)("div", {
          className: "ManageWarningBanner",
          children: VY("worldBuilder:mustContainSpawnBlock")
        }), (0, AY.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, AY.jsxs)(LY, {
            icon: "globe",
            title: VY("worldBuilder:worldRulesSection"),
            disabled: !qY,
            children: [(0, AY.jsx)(PY, {
              label: VY("classic:defaultGamemode"),
              caption: VY("classic:defaultGamemodeDescription"),
              disabled: yY,
              children: (0, AY.jsx)(eY.d, {
                controlClassName: "ManageDropdown",
                options: FY.D.map((YY => ({
                  value: YY,
                  label: oY.r[YY]
                }))),
                value: lY.defaultGamemode,
                onChange: YY => HY("defaultGamemode", YY.value)
              })
            }), (0, AY.jsx)(PY, {
              label: VY("classic:voidDeathHeight"),
              caption: VY("classic:voidDeathHeightDescription"),
              disabled: yY,
              children: (0, AY.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, AY.jsx)("input", {
                  type: "number",
                  max: xY.A,
                  value: null !== (QY = lY.voidDeathHeight) && void 0 !== QY ? QY : "",
                  onChange: YY => {
                    const QY = parseInt(YY.target.value);
                    HY("voidDeathHeight", QY)
                  }
                }), (0, AY.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: VY("worldBuilder:blocksUnit")
                })]
              })
            }), (0, AY.jsx)(PY, {
              label: VY("classic:worldBorder"),
              caption: VY("classic:worldBorderDescription"),
              disabled: yY,
              children: (0, AY.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, AY.jsx)("input", {
                  type: "number",
                  min: xY.H,
                  max: xY.B,
                  placeholder: VY("worldBuilder:noWorldBorderLimit"),
                  value: null !== (bY = lY.worldBorder) && void 0 !== bY ? bY : "",
                  onChange: YY => {
                    const QY = parseInt(YY.target.value);
                    HY("worldBorder", isNaN(QY) ? null : QY)
                  }
                }), (0, AY.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: VY("worldBuilder:blocksUnit")
                })]
              })
            }), (0, AY.jsx)(PY, {
              label: VY("classic:disableMobs"),
              caption: VY("classic:disableMobsDescription"),
              disabled: yY,
              children: (0, AY.jsx)(KY.i, {
                checked: lY.disableMobs,
                setChecked: YY => HY("disableMobs", YY),
                disabled: yY
              })
            })]
          }), (0, AY.jsxs)(LY, {
            icon: "user-group",
            title: VY("worldBuilder:playerAndLobbySection"),
            disabled: !qY,
            children: [(0, AY.jsx)(PY, {
              label: VY("classic:disableKeepInventory"),
              caption: VY("classic:disableKeepInventoryDescription"),
              disabled: yY,
              children: (0, AY.jsx)(KY.i, {
                checked: lY.disableKeepInventory,
                setChecked: YY => HY("disableKeepInventory", YY),
                disabled: yY
              })
            }), (0, AY.jsx)(PY, {
              label: VY("classic:persistInventory"),
              caption: VY("classic:persistInventoryDescription"),
              disabled: yY,
              children: (0, AY.jsx)(eY.d, {
                controlClassName: "ManageDropdown",
                options: FY.o.map((YY => ({
                  value: YY,
                  label: oY.k[YY]
                }))),
                value: lY.persistInventory,
                onChange: YY => HY("persistInventory", YY.value)
              })
            }), (0, AY.jsx)(PY, {
              label: VY("classic:persistWorld"),
              caption: VY("classic:persistWorldDescription"),
              disabled: yY,
              children: (0, AY.jsx)(KY.i, {
                checked: lY.persistWorld,
                setChecked: YY => HY("persistWorld", YY),
                disabled: yY
              })
            }), (0, AY.jsx)(PY, {
              label: VY("classic:disableLobbySpawn"),
              caption: VY("classic:disableLobbySpawnDescription"),
              disabled: yY,
              children: (0, AY.jsx)(KY.i, {
                checked: lY.disableLobbySpawn,
                setChecked: YY => HY("disableLobbySpawn", YY),
                disabled: yY
              })
            }), (0, AY.jsx)(PY, {
              label: VY("classic:hideLobbyCode"),
              caption: VY("classic:hideLobbyCodeDescription"),
              disabled: yY,
              children: (0, AY.jsx)(KY.i, {
                checked: lY.hideLobbyCode,
                setChecked: YY => HY("hideLobbyCode", YY),
                disabled: yY
              })
            })]
          })]
        }), (0, AY.jsx)(LY, {
          icon: "layer-group",
          title: VY("worldBuilder:pluginsSection"),
          disabled: !qY,
          children: (0, AY.jsx)(DY.c, {
            callbacks: pY,
            disabled: yY,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var jY = bY(7609),
      cY = bY(2025),
      hY = bY(1956),
      wY = bY(2860),
      dY = bY(1440),
      gY = bY(7568),
      zY = bY(7630),
      iY = bY(6488),
      uY = bY(1905),
      OY = bY(7621),
      WY = bY(7615),
      tY = bY(1621),
      EY = bY(2345),
      UY = bY(720),
      NY = bY(2163);
    const IY = 2048,
      sY = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      nY = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class MY extends Error {}
    class aY extends Error {}
    class XY extends Error {}
    const TY = 50,
      RY = .3;

    function SY(YY, QY) {
      const bY = document.createElement("canvas"),
        {
          width: lY,
          height: HY
        } = function(YY, QY) {
          const bY = Math.min(1, IY / Math.max(YY, QY));
          return {
            width: Math.max(1, Math.round(YY * bY)),
            height: Math.max(1, Math.round(QY * bY))
          }
        }(YY.naturalWidth, YY.naturalHeight);
      bY.width = lY, bY.height = HY;
      const vY = bY.getContext("2d");
      if (!vY) throw new Error(`No 2d context for a ${lY}x${HY} canvas`);
      vY.imageSmoothingQuality = "high", vY.drawImage(YY, 0, 0, lY, HY);
      let qY = .92,
        BY = bY.toDataURL("image/jpeg", qY);
      for (; .75 * BY.length > QY && qY > .05;) qY -= .05, BY = bY.toDataURL("image/jpeg", qY);
      if (!BY.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${lY}x${HY} canvas`);
      return {
        dataUrl: BY,
        finalQuality: qY
      }
    }
    async function JY(YY) {
      const QY = await
      function(YY) {
        return new Promise(((QY, bY) => {
          const lY = new FileReader;
          lY.onload = () => QY(lY.result), lY.onerror = () => {
            var YY;
            return bY(null !== (YY = lY.error) && void 0 !== YY ? YY : new Error("Couldn't read the file"))
          }, lY.readAsDataURL(YY)
        }))
      }(YY), bY = await
      function(YY) {
        return new Promise(((QY, bY) => {
          const lY = new Image;
          lY.onload = () => QY(lY), lY.onerror = () => bY(new XY("Failed to load image")), lY.src = YY
        }))
      }(QY);
      if (0 === bY.naturalWidth || 0 === bY.naturalHeight) throw new XY(`Image has no size (${bY.naturalWidth}x${bY.naturalHeight})`);
      if (bY.naturalHeight > bY.naturalWidth) throw new MY;
      const lY = 1024 * TY,
        {
          dataUrl: HY,
          finalQuality: vY
        } = SY(bY, lY);
      if (Math.ceil(.75 * HY.length) > lY) throw new aY;
      return {
        base64Jpg: HY,
        heavilyCompressed: vY < RY
      }
    }

    function kY(YY) {
      var QY;
      let {
        schematicId: bY,
        hasReadUploadPolicy: HY,
        onPolicyValidationError: VY,
        onThumbnailReady: yY
      } = YY;
      const {
        t: fY
      } = (0, BY.B)(), [oY, FY] = (0, lY.useState)(null), [xY, KY] = (0, lY.useState)(""), [eY, DY] = (0, lY.useState)(""), [GY, LY] = (0, lY.useState)(!0), [mY, PY] = (0, lY.useState)(!1), rY = (0, lY.useRef)(!1), [jY, cY] = (0, lY.useState)(null), [hY, wY] = (0, lY.useState)(!1), [dY, gY] = (0, lY.useState)(!1), uY = (0, lY.useRef)(0), OY = YY => (cY(null), wY(!1), FY(null), KY(YY), ++uY.current), {
        getRootProps: WY,
        getInputProps: tY,
        isDragActive: IY
      } = (0, zY.e)({
        accept: {
          "image/*": sY
        },
        multiple: !1,
        onDropRejected: YY => {
          YY.some((YY => YY.errors.some((YY => "file-invalid-type" === YY.code)))) && (OY(""), cY(fY("feedback:fileTypeImages")))
        },
        onDrop: async YY => {
          if (0 === YY.length) return;
          const QY = YY[0],
            bY = OY(QY.name);
          try {
            const YY = await JY(QY);
            if (bY !== uY.current) return;
            FY(YY), wY(YY.heavilyCompressed)
          } catch (lY) {
            if (bY !== uY.current) return;
            const YY = function(YY, QY) {
              if (YY instanceof MY) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (YY instanceof aY) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (YY instanceof XY) {
                const YY = QY.name.toLowerCase();
                return nY.has(QY.type) || sY.some((QY => YY.endsWith(QY))) ? {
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
            }(lY, QY);
            null !== YY.reportCode && (0, EY.reportClientError)("uncaught", lY, YY.reportCode), cY(fY(YY.key, YY.params))
          }
        },
        useFsAccessApi: !1
      }), TY = xY.length <= 30 ? xY : `${xY.slice(0,27)}...`, RY = null !== (QY = null === oY || void 0 === oY ? void 0 : oY.base64Jpg) && void 0 !== QY ? QY : null, SY = eY.trim(), kY = SY.length >= ZY.k && SY.length <= ZY.g, YQ = dY && !oY && !jY, QQ = dY && !kY;
      return (0, AY.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, AY.jsxs)("div", {
          ...WY({
            className: CY()("ThumbnailUploadDropzone", {
              ActiveDrag: IY,
              ValidationError: YQ
            })
          }),
          children: [(0, AY.jsx)("input", {
            ...tY()
          }), !IY && RY ? (0, AY.jsxs)(AY.Fragment, {
            children: [(0, AY.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, AY.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, AY.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, AY.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, AY.jsx)("img", {
                    src: RY,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, AY.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, AY.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, AY.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, AY.jsx)("img", {
                    src: RY,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, AY.jsxs)("div", {
              children: [(0, AY.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: TY
              }), (0, AY.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: fY("thumbnail:preview")
              })]
            })]
          }) : (0, AY.jsxs)(AY.Fragment, {
            children: [(0, AY.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, AY.jsx)(pY.e, {
                name: "image"
              })
            }), (0, AY.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: fY("thumbnail:dragImageHere")
            })]
          })]
        }), YQ && (0, AY.jsx)("div", {
          className: "ThumbnailUploadError",
          children: fY("thumbnail:imageRequired")
        }), (0, AY.jsx)(qY.b, {
          className: CY()("ThumbnailUploadNameInput", {
            ValidationError: QQ
          }),
          placeholderText: fY("thumbnail:thumbnailName"),
          defaultValue: eY,
          onValueChange: YY => {
            DY(YY)
          },
          maxLength: ZY.g
        }), QQ && (0, AY.jsx)("div", {
          className: "ThumbnailUploadError",
          children: fY("thumbnail:nameRequired", {
            min: ZY.k,
            max: ZY.g
          })
        }), (0, AY.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, AY.jsx)(iY.c, {
            checked: GY,
            onChange: YY => {
              LY(YY.target.checked)
            }
          }), fY("thumbnail:setAsThumbnailOnceApproved")]
        }), hY && (0, AY.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: fY("thumbnail:heavyCompressionWarning")
        }), jY && (0, AY.jsx)("div", {
          className: "ThumbnailUploadError",
          children: jY
        }), (0, AY.jsx)(vY.n, {
          disabled: mY,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (gY(!0), !rY.current && oY && kY && HY) {
              rY.current = !0, PY(!0), cY(null);
              try {
                await yY(oY.base64Jpg, SY, GY ? bY : null)
              } catch (YY) {
                const QY = function(YY) {
                  var QY;
                  if (YY instanceof UY.d && YY.errorMessageForUser) return {
                    key: YY.errorMessageForUser,
                    params: null !== (QY = YY.errorMessageTranslationParams) && void 0 !== QY ? QY : void 0,
                    reportCode: null
                  };
                  const bY = `thumbnail_upload_${(0,NY.h)(YY)}`;
                  return YY instanceof UY.d && 429 === YY.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: bY
                  } : (0, NY.c)(YY) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: bY
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: bY
                  }
                }(YY);
                null !== QY.reportCode && (0, EY.reportClientError)("uncaught", YY, QY.reportCode), cY(fY(QY.key, QY.params))
              } finally {
                rY.current = !1, PY(!1)
              }
            } else HY || VY()
          },
          children: fY(mY ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const YQ = 2e3;

    function QQ(YY) {
      let {
        schematicId: QY,
        ownedThumbnailCount: bY,
        onClose: HY,
        onThumbnailReady: vY
      } = YY;
      const {
        t: qY
      } = (0, BY.B)(), {
        userContext: yY
      } = (0, dY.c)(), [fY, oY] = (0, lY.useState)(!1), [FY, xY] = (0, lY.useState)(!1), [KY, eY] = (0, lY.useState)(!1), DY = (0, lY.useRef)(), {
        loading: GY,
        eligibility: LY
      } = (0, OY.c)(), mY = (0, OY.d)();
      (0, lY.useEffect)((() => () => {
        clearTimeout(DY.current)
      }), []);
      const PY = [];
      yY.isLoggedIn() || PY.push(qY("thumbnail:mustBeLoggedInToUpload")), bY >= ZY.P && PY.push(qY("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: ZY.P
      }));
      const rY = null === LY || void 0 === LY ? void 0 : LY.thumbnailUploadWait;
      if (rY && PY.push(mY("accountAge" === rY.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", rY.until)), !fY && PY.length > 0) return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)(tY.e, {
          role: "heading",
          "aria-level": 1,
          children: qY("thumbnail:cannotUploadThumbnail")
        }), (0, AY.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: PY.map((YY => (0, AY.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, AY.jsx)(pY.e, {
              name: "triangle-exclamation"
            }), (0, AY.jsx)("span", {
              children: YY
            })]
          }, YY)))
        })]
      });
      if (GY) return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)(tY.e, {
          role: "heading",
          "aria-level": 1,
          children: qY("thumbnail:uploadThumbnail")
        }), (0, AY.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, AY.jsx)(VY.d, {})
        })]
      });
      return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)(tY.e, {
          role: "heading",
          "aria-level": 1,
          children: qY("thumbnail:uploadThumbnail")
        }), (0, AY.jsxs)("div", {
          className: CY()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: fY
          }),
          children: [fY && (0, AY.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, AY.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, AY.jsx)(pY.e, {
                name: "check"
              }), (0, AY.jsx)(uY.c, {})]
            }), (0, AY.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: qY("thumbnail:thumbnailUploaded")
            })]
          }), (0, AY.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, AY.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, AY.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: qY("thumbnail:chooseImage", {
                  maxSizeKb: TY
                })
              }), (0, AY.jsx)(kY, {
                schematicId: QY,
                hasReadUploadPolicy: FY,
                onPolicyValidationError: () => {
                  eY(!0)
                },
                onThumbnailReady: async (YY, QY, bY) => {
                  await vY(YY, QY, bY), oY(!0), DY.current = setTimeout(HY, YQ)
                }
              })]
            }), (0, AY.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, AY.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: qY("thumbnail:uploadPolicy")
              }), (0, AY.jsx)(WY.b, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, AY.jsxs)("label", {
                className: CY()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: KY && !FY
                }),
                children: [(0, AY.jsx)(iY.c, {
                  checked: FY,
                  onChange: YY => {
                    xY(YY.target.checked)
                  }
                }), qY("thumbnail:agreeToUploadPolicy")]
              }), KY && !FY && (0, AY.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: qY("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }

    function bQ(YY) {
      let {
        imageUrl: QY,
        thumbnailName: bY,
        onClose: lY
      } = YY;
      const {
        t: HY
      } = (0, BY.B)();
      return (0, AY.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, AY.jsx)(tY.e, {
          children: HY("thumbnail:deleteThumbnail")
        }), (0, AY.jsxs)(GY.c, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== QY && (0, AY.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: QY,
            alt: bY
          }), (0, AY.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: bY
          })]
        }), (0, AY.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: HY("thumbnail:deleteThumbnailConfirmation")
        }), (0, AY.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, AY.jsxs)(vY.R, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => lY(!0),
            children: [(0, AY.jsx)(pY.e, {
              name: "trash-can"
            }), " ", HY("general:delete")]
          }), (0, AY.jsx)(vY.g, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => lY(!1),
            children: HY("general:cancel")
          })]
        })]
      })
    }
    var lQ = bY(139);
    const HQ = ["thumbnail:policyFollowGuidelines"],
      vQ = {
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
          policyRows: HQ,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: HQ,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: HQ,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function qQ(YY) {
      let {
        rejectedThumbnails: QY,
        isAcknowledging: bY,
        onAcknowledge: lY
      } = YY;
      const {
        t: HY
      } = (0, BY.B)();
      return (0, AY.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, AY.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: HY("thumbnail:rejectedByModerators")
        }), QY.map((YY => (0, AY.jsx)(BQ, {
          rejected: YY
        }, YY.thumbnail.id))), (0, AY.jsx)(vY.n, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: lY,
          disabled: bY,
          children: bY ? (0, AY.jsx)(VY.d, {}) : HY("thumbnail:gotIt")
        })]
      })
    }

    function BQ(YY) {
      var QY;
      let {
        rejected: {
          thumbnail: bY,
          rejection: lY
        }
      } = YY;
      const {
        t: HY
      } = (0, BY.B)(), vY = null !== (QY = (0, lQ.e)(vQ, lY.policyId)) && void 0 !== QY ? QY : vQ["custom-game-bad-thumbnail"], qY = new Date(lY.at).toLocaleDateString();
      return (0, AY.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, AY.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== bY.preview && (0, AY.jsx)("img", {
            src: bY.preview,
            alt: bY.name
          }), null === bY.preview && (0, AY.jsx)(pY.e, {
            name: "image-slash"
          })]
        }), (0, AY.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, AY.jsx)("div", {
            className: "RejectedThumbnailName",
            children: bY.name
          }), (0, AY.jsx)("div", {
            children: null !== lY.gameName ? HY("thumbnail:rejectedGameAndDate", {
              game: lY.gameName,
              date: qY
            }) : qY
          }), null !== lY.reason && (0, AY.jsx)("div", {
            children: HY("creatorModeration:moderatorNote", {
              reason: lY.reason
            })
          }), vY.policyRows.length > 0 && (0, AY.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: vY.policyRows.map((YY => (0, AY.jsxs)("li", {
              children: [(0, AY.jsx)(pY.e, {
                name: "x"
              }), (0, AY.jsx)("span", {
                children: HY(YY)
              })]
            }, YY)))
          }), (0, AY.jsxs)("div", {
            children: [null !== vY.example && null === lY.reason && `${HY(vY.example)} `, HY(vY.fix)]
          })]
        })]
      })
    }
    var VQ = bY(1521);

    function yQ(YY) {
      return null !== YY.preview ? YY.preview : YY.approved ? `${VQ.clientSideServerUrls.s3Url}/${(0,cY.d)(YY.id)}` : null
    }

    function pQ(YY) {
      return null !== YY.pendingKey ? {
        pendingKey: YY.pendingKey
      } : {
        thumbnailId: YY.id
      }
    }

    function ZQ(YY) {
      var QY, bY;
      let {
        schematicData: qY,
        updateSchematicData: yY,
        publishFormEnabled: ZY,
        onClose: fY
      } = YY;
      const {
        t: oY
      } = (0, BY.B)(), {
        userContext: FY,
        isUserContextUpdating: xY
      } = (0, dY.c)(), KY = (0, wY.e)(), [eY, DY] = (0, lY.useState)([]), [LY, mY] = (0, lY.useState)([]), [PY, rY] = (0, lY.useState)(!0), [jY, cY] = (0, lY.useState)(!1), [zY, iY] = (0, lY.useState)(null !== (QY = qY.customThumbnailId) && void 0 !== QY ? QY : null), [uY, OY] = (0, lY.useState)(null), WY = (0, lY.useRef)(null !== (bY = qY.customThumbnailId) && void 0 !== bY ? bY : null), tY = (0, lY.useRef)(0), EY = (0, lY.useRef)(null), UY = (0, lY.useRef)(null), NY = (0, lY.useRef)(null), IY = (0, lY.useRef)(!1);

      function sY(YY, QY) {
        NY.current && (clearTimeout(NY.current), NY.current = null), OY(YY), null !== YY && QY && (NY.current = setTimeout((() => {
          OY(null), NY.current = null
        }), 5e3))
      }(0, lY.useEffect)((() => () => {
        clearTimeout(UY.current), clearTimeout(NY.current)
      }), []);
      const nY = (0, lY.useCallback)((() => {
        rY(!0), hY.c.getOwnedThumbnails(FY).then((YY => {
          const QY = [],
            bY = [];
          for (const lY of YY.thumbnails) lY.rejection ? QY.push({
            thumbnail: lY,
            rejection: lY.rejection
          }) : bY.push(lY);
          QY.sort(((YY, QY) => QY.rejection.at - YY.rejection.at)), bY.sort(((YY, QY) => {
            const bY = YY.approved ? 1 : 0,
              lY = (QY.approved ? 1 : 0) - bY;
            return 0 !== lY ? lY : QY.lastUpdatedAt - YY.lastUpdatedAt
          })), mY(QY), DY(bY)
        })).catch((YY => {
          console.error("Failed to fetch thumbnails:", YY)
        })).finally((() => {
          rY(!1)
        }))
      }), [FY]);
      async function MY(YY, QY, bY) {
        return hY.c.uploadSchematicThumbnail(FY, YY, QY, bY).then((() => {
          sY({
            text: oY("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), nY()
        }))
      }

      function aY() {
        tY.current = Date.now(), UY.current = null;
        const YY = EY.current;
        EY.current = null, sY({
          text: oY("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), hY.c.setSchematicThumbnail(FY, qY.schematicId, YY).then((() => {
          KY.current && (sY({
            text: oY("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), WY.current = YY, yY("customThumbnailId", YY), yY("customThumbnailBlurhash", void 0), yY("customThumbnailVariants", void 0))
        })).catch((YY => {
          KY.current && (sY({
            text: YY.errorMessageForUser ? oY(YY.errorMessageForUser, YY.errorMessageTranslationParams) : oY("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), iY(WY.current))
        }))
      }

      function XY(YY) {
        iY(YY), EY.current = YY;
        const QY = Date.now() - tY.current;
        QY >= 1e3 ? aY() : (sY({
          text: oY("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), UY.current || (UY.current = setTimeout((() => {
          aY()
        }), 1e3 - QY)))
      }
      return (0, lY.useEffect)((() => {
        !1 === xY && nY()
      }), [xY, nY]), (0, AY.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, AY.jsxs)("div", {
          className: "SectionTitle",
          children: [oY("thumbnail:gameThumbnail"), uY && (0, AY.jsx)("span", {
            className: CY()("ThumbnailActionMsg", `ThumbnailActionMsg--${uY.type}`),
            children: uY.text
          })]
        }), (0, AY.jsxs)(GY.c, {
          level: 2,
          className: "SectionBody",
          children: [LY.length > 0 && (0, AY.jsx)(qQ, {
            rejectedThumbnails: LY,
            isAcknowledging: jY,
            onAcknowledge: async function() {
              cY(!0);
              const YY = await Promise.allSettled(LY.map((YY => {
                let {
                  thumbnail: QY
                } = YY;
                return hY.c.deleteSchematicThumbnail(FY, pQ(QY))
              })));
              if (!KY.current) return;
              cY(!1);
              const QY = YY.filter((YY => "rejected" === YY.status));
              QY.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", QY), sY({
                text: oY("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), nY()
            }
          }), (0, AY.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, AY.jsxs)(GY.c, {
              level: 3,
              surface: "raised",
              className: CY()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === zY
              }),
              onClick: () => XY(null),
              children: [(0, AY.jsx)(gY.c, {
                game: {
                  schematicId: qY.schematicId,
                  imageBlurhash: qY.imageBlurhash
                }
              }), (0, AY.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: oY("general:default")
              })]
            }), PY && (0, AY.jsx)(VY.d, {}), eY.map((YY => {
              var QY;
              const bY = yQ(YY);
              return (0, AY.jsxs)(GY.c, {
                level: 3,
                surface: "raised",
                className: CY()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: YY.approved && zY === YY.id,
                  ThumbnailGridItemPending: !YY.approved
                }),
                onClick: () => {
                  YY.approved && XY(YY.id)
                },
                children: [null !== bY && (0, AY.jsx)("img", {
                  src: bY,
                  alt: YY.name
                }), (0, AY.jsx)(vY.R, {
                  className: "ThumbnailDeleteButton",
                  onClick: QY => async function(YY, QY) {
                    YY.stopPropagation();
                    const bY = await HY.NotificationProvider.showCustomPopup({
                        body: YY => (0, AY.jsx)(bQ, {
                          imageUrl: yQ(QY),
                          thumbnailName: QY.name,
                          onClose: QY => {
                            QY && (IY.current = !0), YY()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: fY
                      }).getResult(),
                      lY = IY.current;
                    IY.current = !1, lY && !0 === bY && (KY.current && sY({
                      text: oY("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), hY.c.deleteSchematicThumbnail(FY, pQ(QY)).then((() => {
                      KY.current && (sY({
                        text: oY("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== QY.id && WY.current === QY.id && XY(null), nY())
                    })).catch((YY => {
                      KY.current && sY({
                        text: YY.errorMessageForUser ? oY(YY.errorMessageForUser, YY.errorMessageTranslationParams) : oY("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(QY, YY),
                  children: (0, AY.jsx)(pY.e, {
                    name: "trash-can"
                  })
                }), YY.approved && (0, AY.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: YY.name
                }), !YY.approved && (0, AY.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, AY.jsx)(pY.e, {
                    name: "hourglass-clock"
                  })
                }), !YY.approved && (0, AY.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [YY.name, (0, AY.jsx)("br", {}), oY("thumbnail:pendingApproval")]
                })]
              }, null !== (QY = YY.id) && void 0 !== QY ? QY : YY.pendingKey)
            })), (0, AY.jsxs)("div", {
              className: CY()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !ZY
              }),
              onClick: () => {
                ZY && function(YY) {
                  let {
                    schematicId: QY,
                    ownedThumbnailCount: bY,
                    onThumbnailReady: lY,
                    onClose: vY
                  } = YY;
                  HY.NotificationProvider.showCustomPopup({
                    body: YY => (0, AY.jsx)(QQ, {
                      schematicId: QY,
                      ownedThumbnailCount: bY,
                      onClose: YY,
                      onThumbnailReady: lY
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: vY,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: qY.schematicId,
                  ownedThumbnailCount: eY.length,
                  onThumbnailReady: MY,
                  onClose: fY
                })
              },
              children: [(0, AY.jsx)(pY.e, {
                name: "plus"
              }), (0, AY.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: oY("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var fQ = bY(2900),
      CQ = bY(7657),
      oQ = bY(7660),
      FQ = bY(7664);

    function xQ(YY) {
      let {
        schematicData: QY,
        setTexturePack: bY,
        initializeTexturePack: HY,
        publishFormEnabled: vY
      } = YY;
      const {
        t: qY
      } = (0, BY.B)(), [VY, yY] = (0, lY.useState)(null), [pY, ZY] = (0, lY.useState)(null), [fY, oY] = (0, lY.useState)(!1), FY = (0, wY.e)(), xY = vY && !fY, KY = QY.customTexturePackKey;

      function eY(YY) {
        var QY;
        yY(YY.metaData.id), ZY(null !== (QY = YY.metaData.fromFolderName) && void 0 !== QY ? QY : null), (YY.metaData.id !== fQ.n.CUSTOM || YY.metaData.fromFolderName) && bY(YY)
      }
      return (0, lY.useEffect)((() => {
        KY && (oY(!0), (0, CQ.d)(KY).then((YY => {
          var QY;
          FY.current && (YY ? (yY(YY.metaData.id), ZY(null !== (QY = YY.metaData.fromFolderName) && void 0 !== QY ? QY : null), HY(YY)) : console.error(`No texture pack at ${KY}`))
        })).catch((YY => {
          console.error("Error fetching texture pack: ", YY)
        })).finally((() => {
          oY(!1)
        })))
      }), [KY, HY, FY]), (0, AY.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, AY.jsx)("div", {
          className: "SectionTitle",
          children: qY("customTexturePack:customTexturePack")
        }), (0, AY.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, AY.jsx)(GY.c, {
            level: 3,
            className: CY()("TexturePack", {
              Selected: null === VY && !fY,
              Disabled: !xY
            }),
            onClick: () => {
              xY && (yY(null), bY(null), ZY(null))
            },
            children: (0, AY.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(fQ.n).map((YY => (0, AY.jsx)(oQ.e, {
            id: YY,
            isSelected: YY === VY,
            setSelected: eY,
            disabled: !xY
          }, YY)))]
        }), VY === fQ.n.CUSTOM && (0, AY.jsx)(FQ.b, {
          folderName: pY,
          onTexturePackUpdated: eY,
          disabled: !xY,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var KQ = bY(7687);

    function eQ(YY) {
      var QY;
      let {
        gameCategory: bY,
        setGameCategory: lY,
        disabled: HY
      } = YY;
      const qY = null !== (QY = (0, oY.sb)(bY)) && void 0 !== QY ? QY : "other";
      return (0, AY.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, AY.jsx)(KY.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: HY,
          children: (0, AY.jsx)(eY.d, {
            options: oY.fb.map((YY => ({
              value: YY,
              label: oY.cb[YY]
            }))),
            value: qY,
            onChange: YY => {
              YY.value !== qY && lY(oY.$[YY.value][0])
            }
          })
        }), (0, AY.jsx)(KY.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: HY,
          children: (0, AY.jsx)(GY.c, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: oY.$[qY].map((YY => (0, AY.jsx)(vY.Y, {
              active: YY === bY,
              onClick: () => {
                lY(YY)
              },
              children: (0, oY.ob)(YY)
            }, YY)))
          })
        })]
      })
    }
    var DQ = bY(7611);

    function GQ(YY) {
      let {
        editor: QY,
        onClose: bY
      } = YY;
      const {
        t: lY
      } = (0, BY.B)(), {
        schematicData: HY,
        updateSchematicData: vY,
        publishFormEnabled: VY,
        formEnabled: yY
      } = QY;
      return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsxs)(LY, {
          icon: "pen-to-square",
          title: lY("worldBuilder:basicsSection"),
          disabled: !yY,
          children: [(0, AY.jsx)(mY, {
            label: lY("general:name"),
            caption: lY("worldBuilder:schematicNameTagsHint"),
            children: (0, AY.jsx)(qY.b, {
              className: "SchematicPageName",
              defaultValue: HY.name,
              onValueChange: YY => vY("name", YY),
              placeholderText: lY("worldBuilder:schematicNamePlaceholder"),
              maxLength: ZY.gb
            })
          }), (0, AY.jsx)(mY, {
            label: lY("general:description"),
            children: (0, AY.jsx)(qY.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: HY.description,
              onValueChange: YY => vY("description", YY),
              placeholderText: lY("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: ZY.fb
            })
          }), (0, AY.jsx)(eQ, {
            gameCategory: HY.gameCategory,
            setGameCategory: YY => vY("gameCategory", YY),
            disabled: !VY
          }), !0 === HY.gamePublished && (0, AY.jsx)(ZQ, {
            schematicData: HY,
            updateSchematicData: vY,
            publishFormEnabled: VY,
            onClose: function() {
              null === bY || void 0 === bY || bY()
            }
          }), (0, AY.jsx)(DQ.d, {})]
        }), (0, AY.jsx)(rY, {
          schematicData: HY,
          updateSchematicData: vY,
          publishFormEnabled: VY,
          formEnabled: yY
        }), !0 === HY.gamePublished && (0, AY.jsx)(LY, {
          icon: "palette",
          title: lY("worldBuilder:texturePackSection"),
          disabled: !yY,
          children: (0, AY.jsx)(xQ, {
            schematicData: HY,
            setTexturePack: QY.setTexturePack,
            initializeTexturePack: QY.initializeTexturePack,
            publishFormEnabled: VY
          })
        })]
      })
    }

    function AQ(YY) {
      let {
        editor: QY
      } = YY;
      const {
        t: bY
      } = (0, BY.B)(), {
        schematicData: lY,
        formEnabled: HY,
        hasUnsavedChanges: qY,
        publishSuspendedUntil: ZY
      } = QY, fY = (0, OY.f)(), CY = !0 === lY.gamePublished ? ZY : null, oY = HY && qY && null === CY;
      return (0, AY.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== CY && (0, AY.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: fY(CY)
        }), HY && qY && null === CY && (0, AY.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, AY.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), bY("worldBuilder:unsavedChanges")]
        }), (0, AY.jsx)(yY.g, {
          tooltipInner: (0, AY.jsx)("div", {
            className: "SaveButtonTooltip",
            children: bY(HY && !qY ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, AY.jsxs)(vY.e, {
            className: "SaveChangesButton",
            onClick: () => QY.saveSchematic(lY.gamePublished),
            disabled: !oY,
            children: [(0, AY.jsxs)("span", {
              className: HY ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, AY.jsx)(pY.e, {
                name: "wrench"
              }), " ", bY("worldBuilder:saveChanges")]
            }), !HY && (0, AY.jsx)(VY.d, {})]
          })
        })]
      })
    }

    function LQ(YY) {
      let {
        schematic: QY,
        onSchematicUpdate: bY,
        onClose: HY,
        inSourceWorld: qY,
        presetGameCategory: VY
      } = YY;
      const {
        t: yY
      } = (0, BY.B)();

      function pY() {
        null === HY || void 0 === HY || HY()
      }
      const ZY = (0, KQ.b)(QY, {
        onNavigateAway: pY,
        inSourceWorld: qY,
        presetGameCategory: VY
      });
      return (0, lY.useEffect)((() => {
        null === bY || void 0 === bY || bY(ZY.schematicData)
      }), [ZY.schematicData, bY]), (0, AY.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, AY.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, AY.jsx)(vY.c, {
            onClick: pY,
            children: yY("worldBuilder:back")
          }), (0, AY.jsx)(LY, {
            icon: "rocket-launch",
            title: yY("worldBuilder:actionsSection"),
            disabled: !ZY.formEnabled,
            children: (0, AY.jsx)(jY.c, {
              editor: ZY
            })
          }), (0, AY.jsx)(GQ, {
            editor: ZY,
            onClose: pY
          })]
        }), (0, AY.jsx)(AQ, {
          editor: ZY
        })]
      })
    }

    function mQ(YY) {
      let {
        schematic: QY,
        onSchematicUpdate: bY,
        onClose: lY,
        inSourceWorld: vY,
        presetGameCategory: qY
      } = YY;
      HY.NotificationProvider.showCustomPopup({
        body: YY => (0, AY.jsx)(LQ, {
          schematic: QY,
          onSchematicUpdate: bY,
          onClose: YY,
          inSourceWorld: vY,
          presetGameCategory: qY
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: lY,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7609: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => xY
    });
    var lY = bY(64),
      HY = bY(84),
      vY = bY(1391),
      qY = bY.n(vY),
      BY = bY(1517),
      VY = bY(1813),
      yY = bY(1900),
      pY = bY(1792),
      ZY = bY(1914),
      fY = bY(7611),
      CY = bY(1785),
      oY = bY(7621),
      FY = bY(1418);

    function xY(YY) {
      let {
        editor: QY,
        className: bY,
        publishRefusal: vY = null
      } = YY;
      const {
        t: xY
      } = (0, BY.B)(), {
        schematicData: KY,
        formEnabled: eY,
        publishFormEnabled: DY,
        publishSuspendedUntil: GY
      } = QY, AY = !eY || !DY, LY = (0, oY.f)(), [mY, PY] = (0, lY.useState)(!1), rY = () => {
        PY(!1)
      };
      return (0, FY.jsxs)("div", {
        className: qY()("PublishButtonContainer", bY),
        children: [QY.canEditSourceWorld && (0, FY.jsxs)(yY.e, {
          onClick: QY.editSourceWorld,
          disabled: !eY,
          children: [(0, FY.jsx)(VY.e, {
            name: "edit"
          }), " ", xY("worldBuilder:editSourceWorld")]
        }), !KY.gamePublished && (0, FY.jsx)(pY.g, {
          tooltipInner: (0, FY.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== vY && void 0 !== vY ? vY : xY("worldBuilder:publishAsGameDescription")
          }),
          children: (0, FY.jsxs)(yY.n, {
            onClick: () => {
              if (!0 !== KY.isStarterAutoExport) return QY.saveSchematic(!0);
              PY(!0)
            },
            disabled: AY || null !== vY || null !== GY,
            children: [(0, FY.jsx)(VY.e, {
              name: "rocket-launch"
            }), " ", xY("worldBuilder:publishAsGame"), " ", (0, FY.jsx)(VY.e, {
              name: "info-circle"
            })]
          })
        }), !0 === KY.gamePublished && (0, FY.jsxs)(FY.Fragment, {
          children: [(0, FY.jsx)(pY.g, {
            tooltipInner: (0, FY.jsx)("div", {
              className: "PublishButtonTooltip",
              children: xY("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, FY.jsxs)(yY.R, {
              onClick: QY.unpublishSchematic,
              disabled: AY,
              children: [(0, FY.jsx)(VY.e, {
                name: "rocket-launch"
              }), " ", xY("worldBuilder:unpublishAsGame"), " ", (0, FY.jsx)(VY.e, {
                name: "info-circle"
              })]
            })
          }), (0, FY.jsxs)(yY.e, {
            onClick: QY.playGame,
            disabled: AY,
            children: [(0, FY.jsx)(VY.e, {
              name: "joystick"
            }), " ", xY("general:playGame")]
          })]
        }), !eY && (0, FY.jsx)(ZY.d, {
          loaderType: "Secondary"
        }), !KY.gamePublished && null !== GY && (0, FY.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: LY(GY)
        }), QY.askingPublishingPolicy && (0, FY.jsx)(fY.b, {
          onAnswer: QY.answerPublishingPolicy
        }), mY && (0, HY.createPortal)((0, FY.jsx)(CY.d, {
          close: rY,
          disableExitButton: !0,
          body: (0, FY.jsx)(CY.h, {
            title: "worldBuilder:exportBeforePublish",
            confirm: {
              text: "general:ok",
              onClick: rY
            }
          })
        }), document.body)]
      })
    }
  },
  7657: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      h: () => vY
    });
    var lY = bY(1521),
      HY = bY(1956);
    async function vY(YY, QY) {
      try {
        return await HY.c.getGame(YY, QY, !0)
      } catch (bY) {
        if ((0, HY.d)(bY)) throw bY;
        return console.error("Failed to get game, asking again", bY), await HY.c.getGame(YY, QY, !0)
      }
    }
    async function qY(YY) {
      const QY = await fetch(`${lY.clientSideServerUrls.s3Url}/${YY}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === QY.status || 403 === QY.status) return null;
      if (!QY.ok) throw new Error(`Failed to download the texture pack (${QY.status})`);
      return await QY.json()
    }
  },
  7621: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => VY,
      f: () => yY
    });
    var lY = bY(64),
      HY = bY(1956),
      vY = bY(1517),
      qY = bY(1440);

    function BY() {
      let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: QY
      } = (0, qY.c)(), [bY, vY] = (0, lY.useState)((() => ({
        loading: YY && QY.isLoggedIn(),
        eligibility: null
      })));
      if ((0, lY.useEffect)((() => {
          if (!YY || !QY.isLoggedIn()) return void vY({
            loading: !1,
            eligibility: null
          });
          let bY = !1;
          return HY.c.getCreatorEligibility(QY).then((YY => {
            bY || vY({
              loading: !1,
              eligibility: YY
            })
          })).catch((YY => {
            console.warn("Failed to load creator eligibility", YY), bY || vY({
              loading: !1,
              eligibility: null
            })
          })), () => {
            bY = !0
          }
        }), [QY, YY]), null === bY.eligibility) return bY;
      const BY = Date.now(),
        {
          thumbnailUploadWait: VY,
          publishSuspendedUntil: yY
        } = bY.eligibility;
      return {
        loading: bY.loading,
        eligibility: {
          thumbnailUploadWait: null !== VY && VY.until > BY ? VY : null,
          publishSuspendedUntil: null !== yY && yY > BY ? yY : null
        }
      }
    }

    function VY() {
      const {
        t: YY,
        selectedLanguage: QY
      } = (0, vY.B)();
      return (bY, lY) => YY(bY, {
        date: (0, vY.e)(QY.code, bY, lY, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function yY() {
      const {
        t: YY,
        selectedLanguage: QY
      } = (0, vY.B)();
      return bY => {
        const lY = "worldBuilder:publishSuspended";
        return YY(lY, {
          date: (0, vY.e)(QY.code, lY, bY, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7687: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => DY
    });
    var lY = bY(64),
      HY = bY(124),
      vY = bY(753),
      qY = bY(720),
      BY = bY(3857),
      VY = bY(1993),
      yY = bY(16),
      pY = bY(2547),
      ZY = bY(1956),
      fY = bY(2953),
      CY = bY(1776),
      oY = bY(2116),
      FY = bY(1440),
      xY = bY(1968),
      KY = bY(7621);

    function eY(YY, QY) {
      return {
        schematicId: YY.schematicId,
        name: YY.name,
        description: YY.description,
        gamePublished: QY,
        gameCategory: YY.gameCategory,
        defaultGamemode: YY.defaultGamemode,
        voidDeathHeight: YY.voidDeathHeight,
        disableKeepInventory: YY.disableKeepInventory,
        disableTpRequests: YY.disableTpRequests,
        disableLobbySpawn: YY.disableLobbySpawn,
        disableMobs: YY.disableMobs,
        disableSpawnProtection: YY.disableSpawnProtection,
        disableFallDamage: YY.disableFallDamage,
        worldBorder: YY.worldBorder,
        hideLobbyCode: YY.hideLobbyCode,
        enableSmpMarketplace: YY.enableSmpMarketplace,
        enableSurvivalGuns: YY.enableSurvivalGuns,
        enableSpawnReset: YY.enableSpawnReset,
        enableDayNight: YY.enableDayNight,
        persistWorld: YY.persistWorld,
        persistInventory: YY.persistInventory
      }
    }

    function DY(YY) {
      var QY, bY;
      let {
        onNavigateAway: DY,
        inSourceWorld: GY = !1,
        canManage: AY = !0,
        presetGameCategory: LY = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: mY
      } = (0, FY.c)(), PY = (0, xY.useNavigatePreserveSearch)(), [rY, jY] = (0, lY.useState)({
        ...YY,
        gameCategory: null !== LY && void 0 !== LY ? LY : YY.gameCategory
      }), [cY, hY] = (0, lY.useState)("Enter"), [wY, dY] = (0, lY.useState)(void 0), [gY, zY] = (0, lY.useState)(!1), iY = (0, lY.useRef)(eY(YY, YY.gamePublished)), uY = (0, lY.useRef)(void 0), OY = "Enter" === cY, WY = null !== (QY = null === (bY = (0, KY.c)(AY).eligibility) || void 0 === bY ? void 0 : bY.publishSuspendedUntil) && void 0 !== QY ? QY : null, tY = mY.playerHasRank("developer") || mY.playerHasRank("admin") || "Enter" === cY && !1 !== rY.schematicContainsSpawnBlock, EY = void 0 !== wY && wY !== uY.current || JSON.stringify(eY(rY, rY.gamePublished)) !== JSON.stringify(iY.current);

      function UY(YY, QY) {
        jY((bY => ({
          ...bY,
          [YY]: QY
        })))
      }
      const NY = (0, lY.useCallback)((YY => {
        uY.current = YY, dY(YY)
      }), []);

      function IY() {
        return (0, VY.r)((0, vY.F)(rY.schematicId), rY)
      }

      function sY(YY, QY) {
        hY("Loading");
        const bY = eY(rY, YY),
          lY = wY !== uY.current ? wY : void 0;
        ZY.c.updateSchematic(mY, bY, lY, QY).then((QY => {
          let {
            customTexturePackKey: lY
          } = QY;
          hY("Success"), UY("customTexturePackKey", lY), iY.current = bY, uY.current = void 0, dY(void 0), !YY || rY.gamePublished || DY || oY.j.showGamePublished(rY.name, IY()), setTimeout((() => {
            UY("gamePublished", YY), hY("Enter")
          }), 1e3)
        })).catch((YY => {
          if (YY instanceof qY.d && YY.errorMessageForUser === BY.G && void 0 === QY) return hY("Enter"), void zY(!0);
          var bY;
          (console.error("Failed to save schematic:", YY), hY("Error"), YY instanceof qY.d && YY.errorMessageForUser) && CY.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: YY.errorMessageForUser,
            textOpts: {
              subtitle: null !== (bY = YY.errorMessageTranslationParams) && void 0 !== bY ? bY : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            hY("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: rY,
        updateSchematicData: UY,
        setTexturePack: dY,
        initializeTexturePack: NY,
        updateState: cY,
        formEnabled: OY,
        publishFormEnabled: tY,
        hasUnsavedChanges: EY,
        publishSuspendedUntil: WY,
        canEditSourceWorld: !GY,
        saveSchematic: sY,
        unpublishSchematic: function() {
          CY.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((YY => {
            !0 === YY && sY(!1)
          }))
        },
        askingPublishingPolicy: gY,
        answerPublishingPolicy: function(YY) {
          zY(!1), YY && sY(!0, BY.H)
        },
        editSourceWorld: function() {
          hY("Loading"), fY.e.getSourceWorld(rY.schematicId).then((YY => {
            pY.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, yY.l)("other"), PY((0, HY.b)("classic", YY)), null === DY || void 0 === DY || DY()
          })).catch((YY => {
            console.error("Failed to get source world:", YY), hY("Error"), setTimeout((() => {
              hY("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          pY.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), PY(IY()), null === DY || void 0 === DY || DY()
        }
      }
    }
  },
  7600: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);