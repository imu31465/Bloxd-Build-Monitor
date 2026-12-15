export const id = 142;
export const ids = [142];
export const modules = {
  7401: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO,
      e: () => hO,
      f: () => tO
    });
    var kO = EO(1431),
      LO = (EO(7405), EO(1358)),
      zO = EO(1230),
      nO = EO.n(zO),
      dO = EO(1643),
      BO = (EO(58), EO(6302)),
      HO = EO(1674),
      QO = EO(1265);

    function hO(OO) {
      let {
        children: yO,
        label: EO,
        className: zO,
        circleInfoText: BO,
        disabled: hO,
        onLabelClick: VO
      } = OO;
      const {
        t: tO
      } = (0, LO.B)(), gO = (0, QO.jsxs)(kO.b, {
        level: 2,
        surface: "panel",
        className: nO()("Label", {
          ClickableLabel: void 0 !== VO
        }),
        onClick: VO,
        children: [tO(EO), BO && (0, QO.jsx)(HO.c, {
          name: "circle-info"
        })]
      });
      return (0, QO.jsxs)("div", {
        className: nO()("LabeledInput", {
          [zO]: zO,
          DisabledLabelInput: hO
        }),
        children: [BO && (0, QO.jsx)(dO.g, {
          tooltipInner: (0, QO.jsx)("div", {
            className: "LabeledInputTooltip",
            children: tO(BO)
          }),
          children: gO
        }), !BO && gO, yO]
      })
    }

    function VO(OO) {
      let {
        checked: yO,
        setChecked: EO,
        disabled: LO = !1
      } = OO;
      return (0, QO.jsx)(kO.b, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": LO || void 0,
        onClick: OO => {
          LO || EO(!yO)
        },
        children: (0, QO.jsx)(BO.d, {
          checked: yO,
          onChange: OO => {
            EO(OO.target.checked)
          },
          disabled: LO
        })
      })
    }

    function tO(OO) {
      let {
        checked: yO,
        setChecked: EO,
        disabled: kO
      } = OO;
      return (0, QO.jsx)("div", {
        className: nO()("SwitchContainer", {
          SwitchContainerDisabled: kO
        }),
        onClick: () => {
          kO || EO(!yO)
        },
        children: (0, QO.jsx)(BO.d, {
          checked: yO,
          onChange: OO => {
            EO(OO.target.checked)
          },
          disabled: !!kO
        })
      })
    }
  },
  7413: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(6594),
      nO = EO(1358),
      dO = EO(1431),
      BO = EO(1265);
    const HO = [...zO.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function QO(OO) {
      const {
        disabled: yO,
        hideWrapper: EO
      } = OO, {
        t: kO
      } = (0, nO.B)(), LO = (OO.advancedMode ? HO.map((yO => [yO, OO.callbacks[yO]])) : zO.k.map((yO => [yO, OO.callbacks[yO]]))).map((OO => {
        let [EO, kO] = OO;
        return (0, BO.jsx)(hO, {
          plugin: EO,
          callbacks: kO,
          disabled: yO
        }, EO)
      }));
      return EO ? (0, BO.jsx)("div", {
        className: "PluginsGrid",
        children: LO
      }) : (0, BO.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, BO.jsx)("div", {
          className: "SectionTitle",
          children: kO("worldBuilder:pluginsSection")
        }), (0, BO.jsx)(dO.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: LO
        })]
      })
    }

    function hO(OO) {
      let {
        plugin: yO,
        callbacks: {
          isEnabled: EO,
          JF: kO
        },
        disabled: zO
      } = OO;
      const {
        t: HO
      } = (0, nO.B)(), QO = EO();
      return (0, BO.jsxs)(dO.b, {
        level: 2,
        className: LO()("PluginCard", {
          PluginCardEnabled: QO,
          PluginCardDisabledForm: zO
        }),
        "data-pad-focusable": !0,
        "aria-disabled": zO || void 0,
        onClick: () => {
          zO || kO(!QO)
        },
        children: [(0, BO.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, BO.jsx)("img", {
            src: `/textures/games/classic/customGames/${yO}.png`,
            alt: yO
          })
        }), (0, BO.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, BO.jsx)("div", {
            className: "PluginCardTitle",
            children: HO(VO[yO])
          }), (0, BO.jsx)("div", {
            className: "PluginCardDescription",
            children: HO(tO[yO])
          })]
        }), (0, BO.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: HO(QO ? "general:on" : "general:off")
        })]
      })
    }
    const VO = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      tO = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7431: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => HO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1358),
      nO = EO(1674),
      dO = EO(1265);

    function BO(OO) {
      let {
        textKey: yO,
        allowed: EO
      } = OO;
      const {
        t: kO
      } = (0, zO.B)();
      return (0, dO.jsxs)("li", {
        className: LO()("PolicyListItem", EO ? "Allowed" : "NotAllowed"),
        children: [(0, dO.jsx)(nO.c, {
          name: EO ? "check" : "x"
        }), (0, dO.jsx)("span", {
          children: kO(yO)
        })]
      })
    }

    function HO(OO) {
      let {
        allowed: yO,
        notAllowed: EO
      } = OO;
      return (0, dO.jsxs)("ul", {
        className: "PolicyList",
        children: [yO.map((OO => (0, dO.jsx)(BO, {
          textKey: OO,
          allowed: !0
        }, OO))), EO.map((OO => (0, dO.jsx)(BO, {
          textKey: OO,
          allowed: !1
        }, OO)))]
      })
    }
  },
  7425: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => KO,
      e: () => cO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(74),
      dO = EO(3798),
      BO = EO(1358),
      HO = EO(7401),
      QO = EO(1674),
      hO = EO(1637),
      VO = EO(1768),
      tO = EO(6556),
      gO = EO(7431),
      wO = EO(1265);

    function bO(OO) {
      return (0, nO.createPortal)((0, wO.jsx)(hO.b, {
        ...OO
      }), document.body)
    }
    const DO = dO.H.map((OO => `worldBuilder:publishingPolicy_${OO}`)),
      UO = Object.keys(dO.L).map((OO => `worldBuilder:publishingPolicy_${OO}`));

    function RO(OO) {
      let {
        onScrolledToEnd: yO
      } = OO;
      const EO = (0, kO.useRef)(null),
        {
          after: LO
        } = (0, tO.f)(EO, "y");
      return (0, kO.useEffect)((() => {
        LO || null === yO || void 0 === yO || yO()
      }), [LO, yO]), (0, wO.jsx)("div", {
        ref: EO,
        className: zO()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: LO
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, wO.jsx)(gO.e, {
          allowed: DO,
          notAllowed: UO
        })
      })
    }

    function KO(OO) {
      let {
        onAnswer: yO
      } = OO;
      const [EO, LO] = (0, kO.useState)(!1), [zO, nO] = (0, kO.useState)(!1), dO = (0, kO.useCallback)((() => {
        nO(!0)
      }), []);
      return (0, wO.jsx)(bO, {
        close: () => {
          yO(!1)
        },
        disableExitButton: !0,
        body: (0, wO.jsxs)(hO.g, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !EO,
            onClick: () => {
              yO(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              yO(!1)
            }
          },
          children: [(0, wO.jsx)(RO, {
            onScrolledToEnd: dO
          }), (0, wO.jsx)(HO.e, {
            className: "PublishingPolicyAgree",
            label: zO ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !zO,
            onLabelClick: () => {
              LO(!EO)
            },
            children: (0, wO.jsx)(HO.b, {
              checked: EO,
              setChecked: LO,
              disabled: !zO
            })
          })]
        })
      })
    }

    function cO() {
      const {
        t: OO
      } = (0, BO.B)(), [yO, EO] = (0, kO.useState)(!1);
      return (0, wO.jsxs)(wO.Fragment, {
        children: [(0, wO.jsxs)(VO.X, {
          className: "PublishingPolicyLink",
          onClick: () => {
            EO(!0)
          },
          children: [(0, wO.jsx)(QO.c, {
            name: "shield-halved"
          }), " ", OO("worldBuilder:publishingPolicy")]
        }), yO && (0, wO.jsx)(bO, {
          close: () => {
            EO(!1)
          },
          body: (0, wO.jsx)(hO.g, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, wO.jsx)(RO, {})
          })
        })]
      })
    }
  },
  7395: (OO, yO, EO) => {
    EO.d(yO, {
      i: () => Fy,
      c: () => cy,
      e: () => Ky,
      m: () => fy
    });
    var kO = EO(58),
      LO = EO(1631),
      zO = EO(1768),
      nO = EO(2086),
      dO = EO(1358),
      BO = EO(1772),
      HO = EO(1643),
      QO = EO(1674),
      hO = EO(393),
      VO = EO(1230),
      tO = EO.n(VO),
      gO = EO(399),
      wO = EO(6594),
      bO = EO(709),
      DO = EO(7401),
      UO = EO(5107),
      RO = EO(7413),
      KO = EO(1431),
      cO = EO(1265);

    function FO(OO) {
      let {
        icon: yO,
        title: EO,
        disabled: kO,
        children: LO
      } = OO;
      return (0, cO.jsxs)(KO.b, {
        level: 3,
        surface: "control",
        className: tO()("ManageCard", {
          ManageCardDisabled: kO
        }),
        children: [(0, cO.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, cO.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, cO.jsx)(QO.c, {
              name: yO
            })
          }), (0, cO.jsx)("div", {
            children: (0, cO.jsx)("h2", {
              className: "ManageCardTitle",
              children: EO
            })
          })]
        }), (0, cO.jsxs)("div", {
          className: "ManageCardBody",
          children: [LO, kO && (0, cO.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function fO(OO) {
      let {
        label: yO,
        caption: EO,
        children: kO
      } = OO;
      return (0, cO.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, cO.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: yO
        }), kO, EO && (0, cO.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: EO
        })]
      })
    }

    function GO(OO) {
      let {
        label: yO,
        caption: EO,
        disabled: kO,
        children: LO
      } = OO;
      return (0, cO.jsxs)("div", {
        className: tO()("ManageField", {
          ManageFieldDisabled: kO
        }),
        children: [(0, cO.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, cO.jsx)("div", {
            className: "ManageFieldLabel",
            children: yO
          }), (0, cO.jsx)("div", {
            className: "ManageFieldCaption",
            children: EO
          })]
        }), (0, cO.jsx)("div", {
          className: "ManageFieldControl",
          children: LO
        })]
      })
    }

    function ZO(OO) {
      var yO, EO;
      let {
        schematicData: kO,
        updateSchematicData: LO,
        publishFormEnabled: zO,
        formEnabled: nO
      } = OO;
      const {
        t: BO
      } = (0, dO.B)(), HO = !zO, QO = {
        tpRequests: {
          isEnabled: () => !kO.disableTpRequests,
          JF: OO => LO("disableTpRequests", !OO)
        },
        spawnProtection: {
          isEnabled: () => !kO.disableSpawnProtection,
          JF: OO => LO("disableSpawnProtection", !OO)
        },
        spawnReset: {
          isEnabled: () => !!kO.enableSpawnReset,
          JF: OO => LO("enableSpawnReset", OO)
        },
        smpMarketplace: {
          isEnabled: () => !!kO.enableSmpMarketplace,
          JF: OO => LO("enableSmpMarketplace", OO)
        },
        survivalGuns: {
          isEnabled: () => !!kO.enableSurvivalGuns,
          JF: OO => LO("enableSurvivalGuns", OO)
        },
        fallDamage: {
          isEnabled: () => !kO.disableFallDamage,
          JF: OO => LO("disableFallDamage", !OO)
        },
        dayNight: {
          isEnabled: () => !!kO.enableDayNight,
          JF: OO => LO("enableDayNight", OO)
        }
      };
      return (0, cO.jsxs)(cO.Fragment, {
        children: [!1 === kO.schematicContainsSpawnBlock && (0, cO.jsx)("div", {
          className: "ManageWarningBanner",
          children: BO("worldBuilder:mustContainSpawnBlock")
        }), (0, cO.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, cO.jsxs)(FO, {
            icon: "globe",
            title: BO("worldBuilder:worldRulesSection"),
            disabled: !nO,
            children: [(0, cO.jsx)(GO, {
              label: BO("classic:defaultGamemode"),
              caption: BO("classic:defaultGamemodeDescription"),
              disabled: HO,
              children: (0, cO.jsx)(UO.c, {
                controlClassName: "ManageDropdown",
                options: wO.D.map((OO => ({
                  value: OO,
                  label: gO.q[OO]
                }))),
                value: kO.defaultGamemode,
                onChange: OO => LO("defaultGamemode", OO.value)
              })
            }), (0, cO.jsx)(GO, {
              label: BO("classic:voidDeathHeight"),
              caption: BO("classic:voidDeathHeightDescription"),
              disabled: HO,
              children: (0, cO.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, cO.jsx)("input", {
                  type: "number",
                  max: bO.F,
                  value: null !== (yO = kO.voidDeathHeight) && void 0 !== yO ? yO : "",
                  onChange: OO => {
                    const yO = parseInt(OO.target.value);
                    LO("voidDeathHeight", yO)
                  }
                }), (0, cO.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: BO("worldBuilder:blocksUnit")
                })]
              })
            }), (0, cO.jsx)(GO, {
              label: BO("classic:worldBorder"),
              caption: BO("classic:worldBorderDescription"),
              disabled: HO,
              children: (0, cO.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, cO.jsx)("input", {
                  type: "number",
                  min: bO.L,
                  max: bO.G,
                  placeholder: BO("worldBuilder:noWorldBorderLimit"),
                  value: null !== (EO = kO.worldBorder) && void 0 !== EO ? EO : "",
                  onChange: OO => {
                    const yO = parseInt(OO.target.value);
                    LO("worldBorder", isNaN(yO) ? null : yO)
                  }
                }), (0, cO.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: BO("worldBuilder:blocksUnit")
                })]
              })
            }), (0, cO.jsx)(GO, {
              label: BO("classic:disableMobs"),
              caption: BO("classic:disableMobsDescription"),
              disabled: HO,
              children: (0, cO.jsx)(DO.f, {
                checked: kO.disableMobs,
                setChecked: OO => LO("disableMobs", OO),
                disabled: HO
              })
            })]
          }), (0, cO.jsxs)(FO, {
            icon: "user-group",
            title: BO("worldBuilder:playerAndLobbySection"),
            disabled: !nO,
            children: [(0, cO.jsx)(GO, {
              label: BO("classic:disableKeepInventory"),
              caption: BO("classic:disableKeepInventoryDescription"),
              disabled: HO,
              children: (0, cO.jsx)(DO.f, {
                checked: kO.disableKeepInventory,
                setChecked: OO => LO("disableKeepInventory", OO),
                disabled: HO
              })
            }), (0, cO.jsx)(GO, {
              label: BO("classic:persistInventory"),
              caption: BO("classic:persistInventoryDescription"),
              disabled: HO,
              children: (0, cO.jsx)(UO.c, {
                controlClassName: "ManageDropdown",
                options: wO.m.map((OO => ({
                  value: OO,
                  label: gO.g[OO]
                }))),
                value: kO.persistInventory,
                onChange: OO => LO("persistInventory", OO.value)
              })
            }), (0, cO.jsx)(GO, {
              label: BO("classic:persistWorld"),
              caption: BO("classic:persistWorldDescription"),
              disabled: HO,
              children: (0, cO.jsx)(DO.f, {
                checked: kO.persistWorld,
                setChecked: OO => LO("persistWorld", OO),
                disabled: HO
              })
            }), (0, cO.jsx)(GO, {
              label: BO("classic:disableLobbySpawn"),
              caption: BO("classic:disableLobbySpawnDescription"),
              disabled: HO,
              children: (0, cO.jsx)(DO.f, {
                checked: kO.disableLobbySpawn,
                setChecked: OO => LO("disableLobbySpawn", OO),
                disabled: HO
              })
            }), (0, cO.jsx)(GO, {
              label: BO("classic:hideLobbyCode"),
              caption: BO("classic:hideLobbyCodeDescription"),
              disabled: HO,
              children: (0, cO.jsx)(DO.f, {
                checked: kO.hideLobbyCode,
                setChecked: OO => LO("hideLobbyCode", OO),
                disabled: HO
              })
            })]
          })]
        }), (0, cO.jsx)(FO, {
          icon: "layer-group",
          title: BO("worldBuilder:pluginsSection"),
          disabled: !nO,
          children: (0, cO.jsx)(RO.b, {
            callbacks: QO,
            disabled: HO,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var vO = EO(7420),
      JO = EO(1901),
      pO = EO(1812),
      mO = EO(2762),
      jO = EO(1284),
      sO = EO(7374),
      oO = EO(7438),
      iO = EO(6302),
      lO = EO(1770),
      TO = EO(7434),
      uO = EO(7431),
      qO = EO(1461),
      xO = EO(2195),
      NO = EO(685),
      IO = EO(2033);
    const YO = 2048,
      XO = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      aO = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class CO extends Error {}
    class PO extends Error {}
    class rO extends Error {}
    const WO = 50,
      AO = .3;

    function eO(OO, yO) {
      const EO = document.createElement("canvas"),
        {
          width: kO,
          height: LO
        } = function(OO, yO) {
          const EO = Math.min(1, YO / Math.max(OO, yO));
          return {
            width: Math.max(1, Math.round(OO * EO)),
            height: Math.max(1, Math.round(yO * EO))
          }
        }(OO.naturalWidth, OO.naturalHeight);
      EO.width = kO, EO.height = LO;
      const zO = EO.getContext("2d");
      if (!zO) throw new Error(`No 2d context for a ${kO}x${LO} canvas`);
      zO.imageSmoothingQuality = "high", zO.drawImage(OO, 0, 0, kO, LO);
      let nO = .92,
        dO = EO.toDataURL("image/jpeg", nO);
      for (; .75 * dO.length > yO && nO > .05;) nO -= .05, dO = EO.toDataURL("image/jpeg", nO);
      if (!dO.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${kO}x${LO} canvas`);
      return {
        dataUrl: dO,
        finalQuality: nO
      }
    }
    async function SO(OO) {
      const yO = await
      function(OO) {
        return new Promise(((yO, EO) => {
          const kO = new FileReader;
          kO.onload = () => yO(kO.result), kO.onerror = () => {
            var OO;
            return EO(null !== (OO = kO.error) && void 0 !== OO ? OO : new Error("Couldn't read the file"))
          }, kO.readAsDataURL(OO)
        }))
      }(OO), EO = await
      function(OO) {
        return new Promise(((yO, EO) => {
          const kO = new Image;
          kO.onload = () => yO(kO), kO.onerror = () => EO(new rO("Failed to load image")), kO.src = OO
        }))
      }(yO);
      if (0 === EO.naturalWidth || 0 === EO.naturalHeight) throw new rO(`Image has no size (${EO.naturalWidth}x${EO.naturalHeight})`);
      if (EO.naturalHeight > EO.naturalWidth) throw new CO;
      const kO = 1024 * WO,
        {
          dataUrl: LO,
          finalQuality: zO
        } = eO(EO, kO);
      if (Math.ceil(.75 * LO.length) > kO) throw new PO;
      return {
        base64Jpg: LO,
        heavilyCompressed: zO < AO
      }
    }

    function MO(OO) {
      var yO;
      let {
        schematicId: EO,
        hasReadUploadPolicy: LO,
        onPolicyValidationError: BO,
        onThumbnailReady: HO
      } = OO;
      const {
        t: VO
      } = (0, dO.B)(), [gO, wO] = (0, kO.useState)(null), [bO, DO] = (0, kO.useState)(""), [UO, RO] = (0, kO.useState)(""), [KO, FO] = (0, kO.useState)(!0), [fO, GO] = (0, kO.useState)(!1), ZO = (0, kO.useRef)(!1), [vO, JO] = (0, kO.useState)(null), [pO, mO] = (0, kO.useState)(!1), [jO, sO] = (0, kO.useState)(!1), lO = (0, kO.useRef)(0), TO = OO => (JO(null), mO(!1), wO(null), DO(OO), ++lO.current), {
        getRootProps: uO,
        getInputProps: qO,
        isDragActive: YO
      } = (0, oO.b)({
        accept: {
          "image/*": XO
        },
        multiple: !1,
        onDropRejected: OO => {
          OO.some((OO => OO.errors.some((OO => "file-invalid-type" === OO.code)))) && (TO(""), JO(VO("feedback:fileTypeImages")))
        },
        onDrop: async OO => {
          if (0 === OO.length) return;
          const yO = OO[0],
            EO = TO(yO.name);
          try {
            const OO = await SO(yO);
            if (EO !== lO.current) return;
            wO(OO), mO(OO.heavilyCompressed)
          } catch (kO) {
            if (EO !== lO.current) return;
            const OO = function(OO, yO) {
              if (OO instanceof CO) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (OO instanceof PO) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (OO instanceof rO) {
                const OO = yO.name.toLowerCase();
                return aO.has(yO.type) || XO.some((yO => OO.endsWith(yO))) ? {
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
            }(kO, yO);
            null !== OO.reportCode && (0, xO.reportClientError)("uncaught", kO, OO.reportCode), JO(VO(OO.key, OO.params))
          }
        },
        useFsAccessApi: !1
      }), WO = bO.length <= 30 ? bO : `${bO.slice(0,27)}...`, AO = null !== (yO = null === gO || void 0 === gO ? void 0 : gO.base64Jpg) && void 0 !== yO ? yO : null, eO = UO.trim(), MO = eO.length >= hO.i && eO.length <= hO.h, Oy = jO && !gO && !vO, yy = jO && !MO;
      return (0, cO.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, cO.jsxs)("div", {
          ...uO({
            className: tO()("ThumbnailUploadDropzone", {
              ActiveDrag: YO,
              ValidationError: Oy
            })
          }),
          children: [(0, cO.jsx)("input", {
            ...qO()
          }), !YO && AO ? (0, cO.jsxs)(cO.Fragment, {
            children: [(0, cO.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, cO.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, cO.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, cO.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, cO.jsx)("img", {
                    src: AO,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, cO.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, cO.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, cO.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, cO.jsx)("img", {
                    src: AO,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, cO.jsxs)("div", {
              children: [(0, cO.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: WO
              }), (0, cO.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: VO("thumbnail:preview")
              })]
            })]
          }) : (0, cO.jsxs)(cO.Fragment, {
            children: [(0, cO.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, cO.jsx)(QO.c, {
                name: "image"
              })
            }), (0, cO.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: VO("thumbnail:dragImageHere")
            })]
          })]
        }), Oy && (0, cO.jsx)("div", {
          className: "ThumbnailUploadError",
          children: VO("thumbnail:imageRequired")
        }), (0, cO.jsx)(nO.d, {
          className: tO()("ThumbnailUploadNameInput", {
            ValidationError: yy
          }),
          placeholderText: VO("thumbnail:thumbnailName"),
          defaultValue: UO,
          onValueChange: OO => {
            RO(OO)
          },
          maxLength: hO.h
        }), yy && (0, cO.jsx)("div", {
          className: "ThumbnailUploadError",
          children: VO("thumbnail:nameRequired", {
            min: hO.i,
            max: hO.h
          })
        }), (0, cO.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, cO.jsx)(iO.d, {
            checked: KO,
            onChange: OO => {
              FO(OO.target.checked)
            }
          }), VO("thumbnail:setAsThumbnailOnceApproved")]
        }), pO && (0, cO.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: VO("thumbnail:heavyCompressionWarning")
        }), vO && (0, cO.jsx)("div", {
          className: "ThumbnailUploadError",
          children: vO
        }), (0, cO.jsx)(zO.j, {
          disabled: fO,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (sO(!0), !ZO.current && gO && MO && LO) {
              ZO.current = !0, GO(!0), JO(null);
              try {
                await HO(gO.base64Jpg, eO, KO ? EO : null)
              } catch (OO) {
                const yO = function(OO) {
                  var yO;
                  if (OO instanceof NO.b && OO.errorMessageForUser) return {
                    key: OO.errorMessageForUser,
                    params: null !== (yO = OO.errorMessageTranslationParams) && void 0 !== yO ? yO : void 0,
                    reportCode: null
                  };
                  const EO = `thumbnail_upload_${(0,IO.d)(OO)}`;
                  return OO instanceof NO.b && 429 === OO.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: EO
                  } : (0, IO.b)(OO) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: EO
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: EO
                  }
                }(OO);
                null !== yO.reportCode && (0, xO.reportClientError)("uncaught", OO, yO.reportCode), JO(VO(yO.key, yO.params))
              } finally {
                ZO.current = !1, GO(!1)
              }
            } else LO || BO()
          },
          children: VO(fO ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Oy = 2e3;

    function yy(OO) {
      let {
        schematicId: yO,
        ownedThumbnailCount: EO,
        onClose: LO,
        onThumbnailReady: zO
      } = OO;
      const {
        t: nO
      } = (0, dO.B)(), {
        userContext: HO
      } = (0, jO.d)(), [VO, gO] = (0, kO.useState)(!1), [wO, bO] = (0, kO.useState)(!1), [DO, UO] = (0, kO.useState)(!1), RO = (0, kO.useRef)(), {
        loading: KO,
        eligibility: FO
      } = (0, TO.d)(), fO = (0, TO.g)();
      (0, kO.useEffect)((() => () => {
        clearTimeout(RO.current)
      }), []);
      const GO = [];
      HO.isLoggedIn() || GO.push(nO("thumbnail:mustBeLoggedInToUpload")), EO >= hO.O && GO.push(nO("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: hO.O
      }));
      const ZO = null === FO || void 0 === FO ? void 0 : FO.thumbnailUploadWait;
      if (ZO && GO.push(fO("accountAge" === ZO.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", ZO.until)), !VO && GO.length > 0) return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)(qO.c, {
          role: "heading",
          "aria-level": 1,
          children: nO("thumbnail:cannotUploadThumbnail")
        }), (0, cO.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: GO.map((OO => (0, cO.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, cO.jsx)(QO.c, {
              name: "triangle-exclamation"
            }), (0, cO.jsx)("span", {
              children: OO
            })]
          }, OO)))
        })]
      });
      if (KO) return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)(qO.c, {
          role: "heading",
          "aria-level": 1,
          children: nO("thumbnail:uploadThumbnail")
        }), (0, cO.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, cO.jsx)(BO.d, {})
        })]
      });
      return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)(qO.c, {
          role: "heading",
          "aria-level": 1,
          children: nO("thumbnail:uploadThumbnail")
        }), (0, cO.jsxs)("div", {
          className: tO()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: VO
          }),
          children: [VO && (0, cO.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, cO.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, cO.jsx)(QO.c, {
                name: "check"
              }), (0, cO.jsx)(lO.c, {})]
            }), (0, cO.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: nO("thumbnail:thumbnailUploaded")
            })]
          }), (0, cO.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, cO.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, cO.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: nO("thumbnail:chooseImage", {
                  maxSizeKb: WO
                })
              }), (0, cO.jsx)(MO, {
                schematicId: yO,
                hasReadUploadPolicy: wO,
                onPolicyValidationError: () => {
                  UO(!0)
                },
                onThumbnailReady: async (OO, yO, EO) => {
                  await zO(OO, yO, EO), gO(!0), RO.current = setTimeout(LO, Oy)
                }
              })]
            }), (0, cO.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, cO.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: nO("thumbnail:uploadPolicy")
              }), (0, cO.jsx)(uO.e, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, cO.jsxs)("label", {
                className: tO()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: DO && !wO
                }),
                children: [(0, cO.jsx)(iO.d, {
                  checked: wO,
                  onChange: OO => {
                    bO(OO.target.checked)
                  }
                }), nO("thumbnail:agreeToUploadPolicy")]
              }), DO && !wO && (0, cO.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: nO("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }

    function Ey(OO) {
      let {
        imageUrl: yO,
        thumbnailName: EO,
        onClose: kO
      } = OO;
      const {
        t: LO
      } = (0, dO.B)();
      return (0, cO.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, cO.jsx)(qO.c, {
          children: LO("thumbnail:deleteThumbnail")
        }), (0, cO.jsxs)(KO.b, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== yO && (0, cO.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: yO,
            alt: EO
          }), (0, cO.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: EO
          })]
        }), (0, cO.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: LO("thumbnail:deleteThumbnailConfirmation")
        }), (0, cO.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, cO.jsxs)(zO.N, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => kO(!0),
            children: [(0, cO.jsx)(QO.c, {
              name: "trash-can"
            }), " ", LO("general:delete")]
          }), (0, cO.jsx)(zO.g, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => kO(!1),
            children: LO("general:cancel")
          })]
        })]
      })
    }
    var ky = EO(118);
    const Ly = ["thumbnail:policyFollowGuidelines"],
      zy = {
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
          policyRows: Ly,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Ly,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Ly,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function ny(OO) {
      let {
        rejectedThumbnails: yO,
        isAcknowledging: EO,
        onAcknowledge: kO
      } = OO;
      const {
        t: LO
      } = (0, dO.B)();
      return (0, cO.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, cO.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: LO("thumbnail:rejectedByModerators")
        }), yO.map((OO => (0, cO.jsx)(dy, {
          rejected: OO
        }, OO.thumbnail.id))), (0, cO.jsx)(zO.j, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: kO,
          disabled: EO,
          children: EO ? (0, cO.jsx)(BO.d, {}) : LO("thumbnail:gotIt")
        })]
      })
    }

    function dy(OO) {
      var yO;
      let {
        rejected: {
          thumbnail: EO,
          rejection: kO
        }
      } = OO;
      const {
        t: LO
      } = (0, dO.B)(), zO = null !== (yO = (0, ky.e)(zy, kO.policyId)) && void 0 !== yO ? yO : zy["custom-game-bad-thumbnail"], nO = new Date(kO.at).toLocaleDateString();
      return (0, cO.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, cO.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== EO.preview && (0, cO.jsx)("img", {
            src: EO.preview,
            alt: EO.name
          }), null === EO.preview && (0, cO.jsx)(QO.c, {
            name: "image-slash"
          })]
        }), (0, cO.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, cO.jsx)("div", {
            className: "RejectedThumbnailName",
            children: EO.name
          }), (0, cO.jsx)("div", {
            children: null !== kO.gameName ? LO("thumbnail:rejectedGameAndDate", {
              game: kO.gameName,
              date: nO
            }) : nO
          }), null !== kO.reason && (0, cO.jsx)("div", {
            children: LO("creatorModeration:moderatorNote", {
              reason: kO.reason
            })
          }), zO.policyRows.length > 0 && (0, cO.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: zO.policyRows.map((OO => (0, cO.jsxs)("li", {
              children: [(0, cO.jsx)(QO.c, {
                name: "x"
              }), (0, cO.jsx)("span", {
                children: LO(OO)
              })]
            }, OO)))
          }), (0, cO.jsxs)("div", {
            children: [null !== zO.example && null === kO.reason && `${LO(zO.example)} `, LO(zO.fix)]
          })]
        })]
      })
    }
    var By = EO(1363);

    function Hy(OO) {
      return null !== OO.preview ? OO.preview : OO.approved ? `${By.clientSideServerUrls.s3Url}/${(0,JO.f)(OO.id)}` : null
    }

    function Qy(OO) {
      return null !== OO.pendingKey ? {
        pendingKey: OO.pendingKey
      } : {
        thumbnailId: OO.id
      }
    }

    function hy(OO) {
      var yO, EO;
      let {
        schematicData: nO,
        updateSchematicData: HO,
        publishFormEnabled: hO,
        onClose: VO
      } = OO;
      const {
        t: gO
      } = (0, dO.B)(), {
        userContext: wO,
        isUserContextUpdating: bO
      } = (0, jO.d)(), DO = (0, mO.e)(), [UO, RO] = (0, kO.useState)([]), [FO, fO] = (0, kO.useState)([]), [GO, ZO] = (0, kO.useState)(!0), [vO, JO] = (0, kO.useState)(!1), [oO, iO] = (0, kO.useState)(null !== (yO = nO.customThumbnailId) && void 0 !== yO ? yO : null), [lO, TO] = (0, kO.useState)(null), uO = (0, kO.useRef)(null !== (EO = nO.customThumbnailId) && void 0 !== EO ? EO : null), qO = (0, kO.useRef)(0), xO = (0, kO.useRef)(null), NO = (0, kO.useRef)(null), IO = (0, kO.useRef)(null), YO = (0, kO.useRef)(!1);

      function XO(OO, yO) {
        IO.current && (clearTimeout(IO.current), IO.current = null), TO(OO), null !== OO && yO && (IO.current = setTimeout((() => {
          TO(null), IO.current = null
        }), 5e3))
      }(0, kO.useEffect)((() => () => {
        clearTimeout(NO.current), clearTimeout(IO.current)
      }), []);
      const aO = (0, kO.useCallback)((() => {
        ZO(!0), pO.d.getOwnedThumbnails(wO).then((OO => {
          const yO = [],
            EO = [];
          for (const kO of OO.thumbnails) kO.rejection ? yO.push({
            thumbnail: kO,
            rejection: kO.rejection
          }) : EO.push(kO);
          yO.sort(((OO, yO) => yO.rejection.at - OO.rejection.at)), EO.sort(((OO, yO) => {
            const EO = OO.approved ? 1 : 0,
              kO = (yO.approved ? 1 : 0) - EO;
            return 0 !== kO ? kO : yO.lastUpdatedAt - OO.lastUpdatedAt
          })), fO(yO), RO(EO)
        })).catch((OO => {
          console.error("Failed to fetch thumbnails:", OO)
        })).finally((() => {
          ZO(!1)
        }))
      }), [wO]);
      async function CO(OO, yO, EO) {
        return pO.d.uploadSchematicThumbnail(wO, OO, yO, EO).then((() => {
          XO({
            text: gO("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), aO()
        }))
      }

      function PO() {
        qO.current = Date.now(), NO.current = null;
        const OO = xO.current;
        xO.current = null, XO({
          text: gO("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), pO.d.setSchematicThumbnail(wO, nO.schematicId, OO).then((() => {
          DO.current && (XO({
            text: gO("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), uO.current = OO, HO("customThumbnailId", OO), HO("customThumbnailBlurhash", void 0), HO("customThumbnailVariants", void 0))
        })).catch((OO => {
          DO.current && (XO({
            text: OO.errorMessageForUser ? gO(OO.errorMessageForUser, OO.errorMessageTranslationParams) : gO("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), iO(uO.current))
        }))
      }

      function rO(OO) {
        iO(OO), xO.current = OO;
        const yO = Date.now() - qO.current;
        yO >= 1e3 ? PO() : (XO({
          text: gO("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), NO.current || (NO.current = setTimeout((() => {
          PO()
        }), 1e3 - yO)))
      }
      return (0, kO.useEffect)((() => {
        !1 === bO && aO()
      }), [bO, aO]), (0, cO.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, cO.jsxs)("div", {
          className: "SectionTitle",
          children: [gO("thumbnail:gameThumbnail"), lO && (0, cO.jsx)("span", {
            className: tO()("ThumbnailActionMsg", `ThumbnailActionMsg--${lO.type}`),
            children: lO.text
          })]
        }), (0, cO.jsxs)(KO.b, {
          level: 2,
          className: "SectionBody",
          children: [FO.length > 0 && (0, cO.jsx)(ny, {
            rejectedThumbnails: FO,
            isAcknowledging: vO,
            onAcknowledge: async function() {
              JO(!0);
              const OO = await Promise.allSettled(FO.map((OO => {
                let {
                  thumbnail: yO
                } = OO;
                return pO.d.deleteSchematicThumbnail(wO, Qy(yO))
              })));
              if (!DO.current) return;
              JO(!1);
              const yO = OO.filter((OO => "rejected" === OO.status));
              yO.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", yO), XO({
                text: gO("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), aO()
            }
          }), (0, cO.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, cO.jsxs)(KO.b, {
              level: 3,
              surface: "raised",
              className: tO()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === oO
              }),
              onClick: () => rO(null),
              children: [(0, cO.jsx)(sO.b, {
                game: {
                  schematicId: nO.schematicId,
                  imageBlurhash: nO.imageBlurhash
                }
              }), (0, cO.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: gO("general:default")
              })]
            }), GO && (0, cO.jsx)(BO.d, {}), UO.map((OO => {
              var yO;
              const EO = Hy(OO);
              return (0, cO.jsxs)(KO.b, {
                level: 3,
                surface: "raised",
                className: tO()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: OO.approved && oO === OO.id,
                  ThumbnailGridItemPending: !OO.approved
                }),
                onClick: () => {
                  OO.approved && rO(OO.id)
                },
                children: [null !== EO && (0, cO.jsx)("img", {
                  src: EO,
                  alt: OO.name
                }), (0, cO.jsx)(zO.N, {
                  className: "ThumbnailDeleteButton",
                  onClick: yO => async function(OO, yO) {
                    OO.stopPropagation();
                    const EO = await LO.NotificationProvider.showCustomPopup({
                        body: OO => (0, cO.jsx)(Ey, {
                          imageUrl: Hy(yO),
                          thumbnailName: yO.name,
                          onClose: yO => {
                            yO && (YO.current = !0), OO()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: VO
                      }).getResult(),
                      kO = YO.current;
                    YO.current = !1, kO && !0 === EO && (DO.current && XO({
                      text: gO("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), pO.d.deleteSchematicThumbnail(wO, Qy(yO)).then((() => {
                      DO.current && (XO({
                        text: gO("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== yO.id && uO.current === yO.id && rO(null), aO())
                    })).catch((OO => {
                      DO.current && XO({
                        text: OO.errorMessageForUser ? gO(OO.errorMessageForUser, OO.errorMessageTranslationParams) : gO("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(yO, OO),
                  children: (0, cO.jsx)(QO.c, {
                    name: "trash-can"
                  })
                }), OO.approved && (0, cO.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: OO.name
                }), !OO.approved && (0, cO.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, cO.jsx)(QO.c, {
                    name: "hourglass-clock"
                  })
                }), !OO.approved && (0, cO.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [OO.name, (0, cO.jsx)("br", {}), gO("thumbnail:pendingApproval")]
                })]
              }, null !== (yO = OO.id) && void 0 !== yO ? yO : OO.pendingKey)
            })), (0, cO.jsxs)("div", {
              className: tO()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !hO
              }),
              onClick: () => {
                hO && function(OO) {
                  let {
                    schematicId: yO,
                    ownedThumbnailCount: EO,
                    onThumbnailReady: kO,
                    onClose: zO
                  } = OO;
                  LO.NotificationProvider.showCustomPopup({
                    body: OO => (0, cO.jsx)(yy, {
                      schematicId: yO,
                      ownedThumbnailCount: EO,
                      onClose: OO,
                      onThumbnailReady: kO
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: zO,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: nO.schematicId,
                  ownedThumbnailCount: UO.length,
                  onThumbnailReady: CO,
                  onClose: VO
                })
              },
              children: [(0, cO.jsx)(QO.c, {
                name: "plus"
              }), (0, cO.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: gO("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var Vy = EO(2799),
      ty = EO(7461),
      gy = EO(7470),
      wy = EO(7479);

    function by(OO) {
      let {
        schematicData: yO,
        setTexturePack: EO,
        initializeTexturePack: LO,
        publishFormEnabled: zO
      } = OO;
      const {
        t: nO
      } = (0, dO.B)(), [BO, HO] = (0, kO.useState)(null), [QO, hO] = (0, kO.useState)(null), [VO, gO] = (0, kO.useState)(!1), wO = (0, mO.e)(), bO = zO && !VO, DO = yO.customTexturePackKey;

      function UO(OO) {
        var yO;
        HO(OO.metaData.id), hO(null !== (yO = OO.metaData.fromFolderName) && void 0 !== yO ? yO : null), (OO.metaData.id !== Vy.n.CUSTOM || OO.metaData.fromFolderName) && EO(OO)
      }
      return (0, kO.useEffect)((() => {
        DO && (gO(!0), (0, ty.c)(DO).then((OO => {
          var yO;
          wO.current && (OO ? (HO(OO.metaData.id), hO(null !== (yO = OO.metaData.fromFolderName) && void 0 !== yO ? yO : null), LO(OO)) : console.error(`No texture pack at ${DO}`))
        })).catch((OO => {
          console.error("Error fetching texture pack: ", OO)
        })).finally((() => {
          gO(!1)
        })))
      }), [DO, LO, wO]), (0, cO.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, cO.jsx)("div", {
          className: "SectionTitle",
          children: nO("customTexturePack:customTexturePack")
        }), (0, cO.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, cO.jsx)(KO.b, {
            level: 3,
            className: tO()("TexturePack", {
              Selected: null === BO && !VO,
              Disabled: !bO
            }),
            onClick: () => {
              bO && (HO(null), EO(null), hO(null))
            },
            children: (0, cO.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(Vy.n).map((OO => (0, cO.jsx)(gy.f, {
            id: OO,
            isSelected: OO === BO,
            setSelected: UO,
            disabled: !bO
          }, OO)))]
        }), BO === Vy.n.CUSTOM && (0, cO.jsx)(wy.e, {
          folderName: QO,
          onTexturePackUpdated: UO,
          disabled: !bO,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Dy = EO(7511);

    function Uy(OO) {
      var yO;
      let {
        gameCategory: EO,
        setGameCategory: kO,
        disabled: LO
      } = OO;
      const nO = null !== (yO = (0, gO.db)(EO)) && void 0 !== yO ? yO : "other";
      return (0, cO.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, cO.jsx)(DO.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: LO,
          children: (0, cO.jsx)(UO.c, {
            options: gO.X.map((OO => ({
              value: OO,
              label: gO.W[OO]
            }))),
            value: nO,
            onChange: OO => {
              OO.value !== nO && kO(gO.R[OO.value][0])
            }
          })
        }), (0, cO.jsx)(DO.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: LO,
          children: (0, cO.jsx)(KO.b, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: gO.R[nO].map((OO => (0, cO.jsx)(zO.X, {
              active: OO === EO,
              onClick: () => {
                kO(OO)
              },
              children: (0, gO.cb)(OO)
            }, OO)))
          })
        })]
      })
    }
    var Ry = EO(7425);

    function Ky(OO) {
      let {
        editor: yO,
        onClose: EO
      } = OO;
      const {
        t: kO
      } = (0, dO.B)(), {
        schematicData: LO,
        updateSchematicData: zO,
        publishFormEnabled: BO,
        formEnabled: HO
      } = yO;
      return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsxs)(FO, {
          icon: "pen-to-square",
          title: kO("worldBuilder:basicsSection"),
          disabled: !HO,
          children: [(0, cO.jsx)(fO, {
            label: kO("general:name"),
            caption: kO("worldBuilder:schematicNameTagsHint"),
            children: (0, cO.jsx)(nO.d, {
              className: "SchematicPageName",
              defaultValue: LO.name,
              onValueChange: OO => zO("name", OO),
              placeholderText: kO("worldBuilder:schematicNamePlaceholder"),
              maxLength: hO.eb
            })
          }), (0, cO.jsx)(fO, {
            label: kO("general:description"),
            children: (0, cO.jsx)(nO.d, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: LO.description,
              onValueChange: OO => zO("description", OO),
              placeholderText: kO("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: hO.db
            })
          }), (0, cO.jsx)(Uy, {
            gameCategory: LO.gameCategory,
            setGameCategory: OO => zO("gameCategory", OO),
            disabled: !BO
          }), !0 === LO.gamePublished && (0, cO.jsx)(hy, {
            schematicData: LO,
            updateSchematicData: zO,
            publishFormEnabled: BO,
            onClose: function() {
              null === EO || void 0 === EO || EO()
            }
          }), (0, cO.jsx)(Ry.e, {})]
        }), (0, cO.jsx)(ZO, {
          schematicData: LO,
          updateSchematicData: zO,
          publishFormEnabled: BO,
          formEnabled: HO
        }), !0 === LO.gamePublished && (0, cO.jsx)(FO, {
          icon: "palette",
          title: kO("worldBuilder:texturePackSection"),
          disabled: !HO,
          children: (0, cO.jsx)(by, {
            schematicData: LO,
            setTexturePack: yO.setTexturePack,
            initializeTexturePack: yO.initializeTexturePack,
            publishFormEnabled: BO
          })
        })]
      })
    }

    function cy(OO) {
      let {
        editor: yO
      } = OO;
      const {
        t: EO
      } = (0, dO.B)(), {
        schematicData: kO,
        formEnabled: LO,
        hasUnsavedChanges: nO,
        publishSuspendedUntil: hO
      } = yO, VO = (0, TO.i)(), tO = !0 === kO.gamePublished ? hO : null, gO = LO && nO && null === tO;
      return (0, cO.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== tO && (0, cO.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: VO(tO)
        }), LO && nO && null === tO && (0, cO.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, cO.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), EO("worldBuilder:unsavedChanges")]
        }), (0, cO.jsx)(HO.g, {
          tooltipInner: (0, cO.jsx)("div", {
            className: "SaveButtonTooltip",
            children: EO(LO && !nO ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, cO.jsxs)(zO.d, {
            className: "SaveChangesButton",
            onClick: () => yO.saveSchematic(kO.gamePublished),
            disabled: !gO,
            children: [(0, cO.jsxs)("span", {
              className: LO ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, cO.jsx)(QO.c, {
                name: "wrench"
              }), " ", EO("worldBuilder:saveChanges")]
            }), !LO && (0, cO.jsx)(BO.d, {})]
          })
        })]
      })
    }

    function Fy(OO) {
      let {
        schematic: yO,
        onSchematicUpdate: EO,
        onClose: LO,
        inSourceWorld: nO,
        presetGameCategory: BO
      } = OO;
      const {
        t: HO
      } = (0, dO.B)();

      function QO() {
        null === LO || void 0 === LO || LO()
      }
      const hO = (0, Dy.b)(yO, {
        onNavigateAway: QO,
        inSourceWorld: nO,
        presetGameCategory: BO
      });
      return (0, kO.useEffect)((() => {
        null === EO || void 0 === EO || EO(hO.schematicData)
      }), [hO.schematicData, EO]), (0, cO.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, cO.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, cO.jsx)(zO.c, {
            onClick: QO,
            children: HO("worldBuilder:back")
          }), (0, cO.jsx)(FO, {
            icon: "rocket-launch",
            title: HO("worldBuilder:actionsSection"),
            disabled: !hO.formEnabled,
            children: (0, cO.jsx)(vO.b, {
              editor: hO
            })
          }), (0, cO.jsx)(Ky, {
            editor: hO,
            onClose: QO
          })]
        }), (0, cO.jsx)(cy, {
          editor: hO
        })]
      })
    }

    function fy(OO) {
      let {
        schematic: yO,
        onSchematicUpdate: EO,
        onClose: kO,
        inSourceWorld: zO,
        presetGameCategory: nO
      } = OO;
      LO.NotificationProvider.showCustomPopup({
        body: OO => (0, cO.jsx)(Fy, {
          schematic: yO,
          onSchematicUpdate: EO,
          onClose: OO,
          inSourceWorld: zO,
          presetGameCategory: nO
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kO,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7420: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => bO
    });
    var kO = EO(58),
      LO = EO(74),
      zO = EO(1230),
      nO = EO.n(zO),
      dO = EO(1358),
      BO = EO(1674),
      HO = EO(1768),
      QO = EO(1643),
      hO = EO(1772),
      VO = EO(7425),
      tO = EO(1637),
      gO = EO(7434),
      wO = EO(1265);

    function bO(OO) {
      let {
        editor: yO,
        className: EO,
        publishRefusal: zO = null
      } = OO;
      const {
        t: bO
      } = (0, dO.B)(), {
        schematicData: DO,
        formEnabled: UO,
        publishFormEnabled: RO,
        publishSuspendedUntil: KO
      } = yO, cO = !UO || !RO, FO = (0, gO.i)(), [fO, GO] = (0, kO.useState)(!1), ZO = () => {
        GO(!1)
      };
      return (0, wO.jsxs)("div", {
        className: nO()("PublishButtonContainer", EO),
        children: [yO.canEditSourceWorld && (0, wO.jsxs)(HO.d, {
          onClick: yO.editSourceWorld,
          disabled: !UO,
          children: [(0, wO.jsx)(BO.c, {
            name: "edit"
          }), " ", bO("worldBuilder:editSourceWorld")]
        }), !DO.gamePublished && (0, wO.jsx)(QO.g, {
          tooltipInner: (0, wO.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== zO && void 0 !== zO ? zO : bO("worldBuilder:publishAsGameDescription")
          }),
          children: (0, wO.jsxs)(HO.j, {
            onClick: () => {
              if (!0 !== DO.isStarterAutoExport) return yO.saveSchematic(!0);
              GO(!0)
            },
            disabled: cO || null !== zO || null !== KO,
            children: [(0, wO.jsx)(BO.c, {
              name: "rocket-launch"
            }), " ", bO("worldBuilder:publishAsGame"), " ", (0, wO.jsx)(BO.c, {
              name: "info-circle"
            })]
          })
        }), !0 === DO.gamePublished && (0, wO.jsxs)(wO.Fragment, {
          children: [(0, wO.jsx)(QO.g, {
            tooltipInner: (0, wO.jsx)("div", {
              className: "PublishButtonTooltip",
              children: bO("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, wO.jsxs)(HO.N, {
              onClick: yO.unpublishSchematic,
              disabled: cO,
              children: [(0, wO.jsx)(BO.c, {
                name: "rocket-launch"
              }), " ", bO("worldBuilder:unpublishAsGame"), " ", (0, wO.jsx)(BO.c, {
                name: "info-circle"
              })]
            })
          }), (0, wO.jsxs)(HO.d, {
            onClick: yO.playGame,
            disabled: cO,
            children: [(0, wO.jsx)(BO.c, {
              name: "joystick"
            }), " ", bO("general:playGame")]
          })]
        }), !UO && (0, wO.jsx)(hO.d, {
          loaderType: "Secondary"
        }), !DO.gamePublished && null !== KO && (0, wO.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: FO(KO)
        }), yO.askingPublishingPolicy && (0, wO.jsx)(VO.b, {
          onAnswer: yO.answerPublishingPolicy
        }), fO && (0, LO.createPortal)((0, wO.jsx)(tO.b, {
          close: ZO,
          disableExitButton: !0,
          body: (0, wO.jsx)(tO.g, {
            title: "worldBuilder:exportBeforePublish",
            confirm: {
              text: "general:ok",
              onClick: ZO
            }
          })
        }), document.body)]
      })
    }
  },
  7461: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      e: () => zO
    });
    var kO = EO(1363),
      LO = EO(1812);
    async function zO(OO, yO) {
      try {
        return await LO.d.getGame(OO, yO, !0)
      } catch (EO) {
        if ((0, LO.g)(EO)) throw EO;
        return console.error("Failed to get game, asking again", EO), await LO.d.getGame(OO, yO, !0)
      }
    }
    async function nO(OO) {
      const yO = await fetch(`${kO.clientSideServerUrls.s3Url}/${OO}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === yO.status || 403 === yO.status) return null;
      if (!yO.ok) throw new Error(`Failed to download the texture pack (${yO.status})`);
      return await yO.json()
    }
  },
  7434: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      g: () => BO,
      i: () => HO
    });
    var kO = EO(58),
      LO = EO(1812),
      zO = EO(1358),
      nO = EO(1284);

    function dO() {
      let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: yO
      } = (0, nO.d)(), [EO, zO] = (0, kO.useState)((() => ({
        loading: OO && yO.isLoggedIn(),
        eligibility: null
      })));
      if ((0, kO.useEffect)((() => {
          if (!OO || !yO.isLoggedIn()) return void zO({
            loading: !1,
            eligibility: null
          });
          let EO = !1;
          return LO.d.getCreatorEligibility(yO).then((OO => {
            EO || zO({
              loading: !1,
              eligibility: OO
            })
          })).catch((OO => {
            console.warn("Failed to load creator eligibility", OO), EO || zO({
              loading: !1,
              eligibility: null
            })
          })), () => {
            EO = !0
          }
        }), [yO, OO]), null === EO.eligibility) return EO;
      const dO = Date.now(),
        {
          thumbnailUploadWait: BO,
          publishSuspendedUntil: HO
        } = EO.eligibility;
      return {
        loading: EO.loading,
        eligibility: {
          thumbnailUploadWait: null !== BO && BO.until > dO ? BO : null,
          publishSuspendedUntil: null !== HO && HO > dO ? HO : null
        }
      }
    }

    function BO() {
      const {
        t: OO,
        selectedLanguage: yO
      } = (0, zO.B)();
      return (EO, kO) => OO(EO, {
        date: (0, zO.h)(yO.code, EO, kO, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function HO() {
      const {
        t: OO,
        selectedLanguage: yO
      } = (0, zO.B)();
      return EO => {
        const kO = "worldBuilder:publishSuspended";
        return OO(kO, {
          date: (0, zO.h)(yO.code, kO, EO, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7511: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => RO
    });
    var kO = EO(58),
      LO = EO(109),
      zO = EO(699),
      nO = EO(685),
      dO = EO(3798),
      BO = EO(1857),
      HO = EO(21),
      QO = EO(2436),
      hO = EO(1812),
      VO = EO(2854),
      tO = EO(1631),
      gO = EO(1986),
      wO = EO(1284),
      bO = EO(1829),
      DO = EO(7434);

    function UO(OO, yO) {
      return {
        schematicId: OO.schematicId,
        name: OO.name,
        description: OO.description,
        gamePublished: yO,
        gameCategory: OO.gameCategory,
        defaultGamemode: OO.defaultGamemode,
        voidDeathHeight: OO.voidDeathHeight,
        disableKeepInventory: OO.disableKeepInventory,
        disableTpRequests: OO.disableTpRequests,
        disableLobbySpawn: OO.disableLobbySpawn,
        disableMobs: OO.disableMobs,
        disableSpawnProtection: OO.disableSpawnProtection,
        disableFallDamage: OO.disableFallDamage,
        worldBorder: OO.worldBorder,
        hideLobbyCode: OO.hideLobbyCode,
        enableSmpMarketplace: OO.enableSmpMarketplace,
        enableSurvivalGuns: OO.enableSurvivalGuns,
        enableSpawnReset: OO.enableSpawnReset,
        enableDayNight: OO.enableDayNight,
        persistWorld: OO.persistWorld,
        persistInventory: OO.persistInventory
      }
    }

    function RO(OO) {
      var yO, EO;
      let {
        onNavigateAway: RO,
        inSourceWorld: KO = !1,
        canManage: cO = !0,
        presetGameCategory: FO = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: fO
      } = (0, wO.d)(), GO = (0, bO.useNavigatePreserveSearch)(), [ZO, vO] = (0, kO.useState)({
        ...OO,
        gameCategory: null !== FO && void 0 !== FO ? FO : OO.gameCategory
      }), [JO, pO] = (0, kO.useState)("Enter"), [mO, jO] = (0, kO.useState)(void 0), [sO, oO] = (0, kO.useState)(!1), iO = (0, kO.useRef)(UO(OO, OO.gamePublished)), lO = (0, kO.useRef)(void 0), TO = "Enter" === JO, uO = null !== (yO = null === (EO = (0, DO.d)(cO).eligibility) || void 0 === EO ? void 0 : EO.publishSuspendedUntil) && void 0 !== yO ? yO : null, qO = fO.playerHasRank("developer") || fO.playerHasRank("admin") || "Enter" === JO && !1 !== ZO.schematicContainsSpawnBlock, xO = void 0 !== mO && mO !== lO.current || JSON.stringify(UO(ZO, ZO.gamePublished)) !== JSON.stringify(iO.current);

      function NO(OO, yO) {
        vO((EO => ({
          ...EO,
          [OO]: yO
        })))
      }
      const IO = (0, kO.useCallback)((OO => {
        lO.current = OO, jO(OO)
      }), []);

      function YO() {
        return (0, BO.w)((0, zO.t)(ZO.schematicId), ZO)
      }

      function XO(OO, yO) {
        pO("Loading");
        const EO = UO(ZO, OO),
          kO = mO !== lO.current ? mO : void 0;
        hO.d.updateSchematic(fO, EO, kO, yO).then((yO => {
          let {
            customTexturePackKey: kO
          } = yO;
          pO("Success"), NO("customTexturePackKey", kO), iO.current = EO, lO.current = void 0, jO(void 0), !OO || ZO.gamePublished || RO || gO.k.showGamePublished(ZO.name, YO()), setTimeout((() => {
            NO("gamePublished", OO), pO("Enter")
          }), 1e3)
        })).catch((OO => {
          if (OO instanceof nO.b && OO.errorMessageForUser === dO.M && void 0 === yO) return pO("Enter"), void oO(!0);
          var EO;
          (console.error("Failed to save schematic:", OO), pO("Error"), OO instanceof nO.b && OO.errorMessageForUser) && tO.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: OO.errorMessageForUser,
            textOpts: {
              subtitle: null !== (EO = OO.errorMessageTranslationParams) && void 0 !== EO ? EO : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            pO("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: ZO,
        updateSchematicData: NO,
        setTexturePack: jO,
        initializeTexturePack: IO,
        updateState: JO,
        formEnabled: TO,
        publishFormEnabled: qO,
        hasUnsavedChanges: xO,
        publishSuspendedUntil: uO,
        canEditSourceWorld: !KO,
        saveSchematic: XO,
        unpublishSchematic: function() {
          tO.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((OO => {
            !0 === OO && XO(!1)
          }))
        },
        askingPublishingPolicy: sO,
        answerPublishingPolicy: function(OO) {
          oO(!1), OO && XO(!0, dO.P)
        },
        editSourceWorld: function() {
          pO("Loading"), VO.b.getSourceWorld(ZO.schematicId).then((OO => {
            QO.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, HO.n)("other"), GO((0, LO.b)("classic", OO)), null === RO || void 0 === RO || RO()
          })).catch((OO => {
            console.error("Failed to get source world:", OO), pO("Error"), setTimeout((() => {
              pO("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          QO.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), GO(YO()), null === RO || void 0 === RO || RO()
        }
      }
    }
  },
  7405: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);