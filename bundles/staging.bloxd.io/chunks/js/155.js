export const id = 155;
export const ids = [155];
export const modules = {
  7863: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO,
      g: () => LO,
      i: () => zO
    });
    var TO = MO(1564),
      SO = (MO(7866), MO(1489)),
      HO = MO(1348),
      IO = MO.n(HO),
      uO = MO(1812),
      kO = (MO(63), MO(6797)),
      aO = MO(1844),
      QO = MO(1386);

    function LO(OO) {
      let {
        children: DO,
        label: MO,
        className: HO,
        circleInfoText: kO,
        disabled: LO,
        onLabelClick: gO
      } = OO;
      const {
        t: zO
      } = (0, SO.E)(), EO = (0, QO.jsxs)(TO.b, {
        level: 2,
        surface: "panel",
        className: IO()("Label", {
          ClickableLabel: void 0 !== gO
        }),
        onClick: gO,
        children: [zO(MO), kO && (0, QO.jsx)(aO.b, {
          name: "circle-info"
        })]
      });
      return (0, QO.jsxs)("div", {
        className: IO()("LabeledInput", {
          [HO]: HO,
          DisabledLabelInput: LO
        }),
        children: [kO && (0, QO.jsx)(uO.d, {
          tooltipInner: (0, QO.jsx)("div", {
            className: "LabeledInputTooltip",
            children: zO(kO)
          }),
          children: EO
        }), !kO && EO, DO]
      })
    }

    function gO(OO) {
      let {
        checked: DO,
        setChecked: MO,
        disabled: SO = !1,
        ariaLabel: HO
      } = OO;
      return (0, QO.jsx)(TO.b, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": SO || void 0,
        onClick: OO => {
          SO || MO(!DO)
        },
        children: (0, QO.jsx)(kO.c, {
          checked: DO,
          onChange: OO => {
            MO(OO.target.checked)
          },
          disabled: SO,
          ariaLabel: HO
        })
      })
    }

    function zO(OO) {
      let {
        checked: DO,
        setChecked: MO,
        disabled: TO
      } = OO;
      return (0, QO.jsx)("div", {
        className: IO()("SwitchContainer", {
          SwitchContainerDisabled: TO
        }),
        onClick: () => {
          TO || MO(!DO)
        },
        children: (0, QO.jsx)(kO.c, {
          checked: DO,
          onChange: OO => {
            MO(OO.target.checked)
          },
          disabled: !!TO
        })
      })
    }
  },
  7870: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => QO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(7078),
      IO = MO(1489),
      uO = MO(1564),
      kO = MO(1386);
    const aO = [...HO.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function QO(OO) {
      const {
        disabled: DO,
        hideWrapper: MO
      } = OO, {
        t: TO
      } = (0, IO.E)(), SO = (OO.advancedMode ? aO.map((DO => [DO, OO.callbacks[DO]])) : HO.p.map((DO => [DO, OO.callbacks[DO]]))).map((OO => {
        let [MO, TO] = OO;
        return (0, kO.jsx)(LO, {
          plugin: MO,
          callbacks: TO,
          disabled: DO
        }, MO)
      }));
      return MO ? (0, kO.jsx)("div", {
        className: "PluginsGrid",
        children: SO
      }) : (0, kO.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, kO.jsx)("div", {
          className: "SectionTitle",
          children: TO("worldBuilder:pluginsSection")
        }), (0, kO.jsx)(uO.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: SO
        })]
      })
    }

    function LO(OO) {
      let {
        plugin: DO,
        callbacks: {
          isEnabled: MO,
          eZ: TO
        },
        disabled: HO
      } = OO;
      const {
        t: aO
      } = (0, IO.E)(), QO = MO();
      return (0, kO.jsxs)(uO.b, {
        level: 2,
        className: SO()("PluginCard", {
          PluginCardEnabled: QO,
          PluginCardDisabledForm: HO
        }),
        "data-pad-focusable": !0,
        "aria-disabled": HO || void 0,
        onClick: () => {
          HO || TO(!QO)
        },
        children: [(0, kO.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, kO.jsx)("img", {
            src: `/textures/games/classic/customGames/${DO}.png`,
            alt: DO
          })
        }), (0, kO.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, kO.jsx)("div", {
            className: "PluginCardTitle",
            children: aO(gO[DO])
          }), (0, kO.jsx)("div", {
            className: "PluginCardDescription",
            children: aO(zO[DO])
          })]
        }), (0, kO.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: aO(QO ? "general:on" : "general:off")
        })]
      })
    }
    const gO = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      zO = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7888: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => aO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1489),
      IO = MO(1844),
      uO = MO(1386);

    function kO(OO) {
      let {
        textKey: DO,
        allowed: MO
      } = OO;
      const {
        t: TO
      } = (0, HO.E)();
      return (0, uO.jsxs)("li", {
        className: SO()("PolicyListItem", MO ? "Allowed" : "NotAllowed"),
        children: [(0, uO.jsx)(IO.b, {
          name: MO ? "check" : "x"
        }), (0, uO.jsx)("span", {
          children: TO(DO)
        })]
      })
    }

    function aO(OO) {
      let {
        allowed: DO,
        notAllowed: MO
      } = OO;
      return (0, uO.jsxs)("ul", {
        className: "PolicyList",
        children: [DO.map((OO => (0, uO.jsx)(kO, {
          textKey: OO,
          allowed: !0
        }, OO))), MO.map((OO => (0, uO.jsx)(kO, {
          textKey: OO,
          allowed: !1
        }, OO)))]
      })
    }
  },
  7881: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => xO,
      g: () => XO
    });
    var TO = MO(63),
      SO = MO(3919),
      HO = MO(1489),
      IO = MO(7863),
      uO = MO(1844),
      kO = MO(1809),
      aO = MO(1940),
      QO = MO(7884),
      LO = MO(7888),
      gO = MO(1386);
    const zO = SO.H.map((OO => `worldBuilder:publishingPolicy_${OO}`)),
      EO = Object.keys(SO.I).map((OO => `worldBuilder:publishingPolicy_${OO}`));

    function PO(OO) {
      let {
        onScrolledToEnd: DO
      } = OO;
      return (0, gO.jsx)(QO.d, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: DO,
        children: (0, gO.jsx)(LO.e, {
          allowed: zO,
          notAllowed: EO
        })
      })
    }

    function xO(OO) {
      let {
        onAnswer: DO
      } = OO;
      const [MO, SO] = (0, TO.useState)(!1), [HO, uO] = (0, TO.useState)(!1), aO = (0, TO.useCallback)((() => {
        uO(!0)
      }), []);
      return (0, gO.jsxs)(kO.g, {
        close: () => {
          DO(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !MO,
          onClick: () => {
            DO(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            DO(!1)
          }
        },
        children: [(0, gO.jsx)(PO, {
          onScrolledToEnd: aO
        }), (0, gO.jsx)(IO.g, {
          className: "PublishingPolicyAgree",
          label: HO ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !HO,
          onLabelClick: () => {
            SO(!MO)
          },
          children: (0, gO.jsx)(IO.e, {
            checked: MO,
            setChecked: SO,
            disabled: !HO
          })
        })]
      })
    }

    function XO() {
      const {
        t: OO
      } = (0, HO.E)(), [DO, MO] = (0, TO.useState)(!1);
      return (0, gO.jsxs)(gO.Fragment, {
        children: [(0, gO.jsxs)(aO.X, {
          className: "PublishingPolicyLink",
          onClick: () => {
            MO(!0)
          },
          children: [(0, gO.jsx)(uO.b, {
            name: "shield-halved"
          }), " ", OO("worldBuilder:publishingPolicy")]
        }), DO && (0, gO.jsx)(kO.g, {
          close: () => {
            MO(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, gO.jsx)(PO, {})
        })]
      })
    }
  },
  7861: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => PO,
      f: () => xO,
      g: () => pO
    });
    MO(63);
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(383),
      IO = MO(7078),
      uO = MO(706),
      kO = MO(7863),
      aO = MO(5173),
      QO = MO(1844),
      LO = MO(1489),
      gO = MO(7870),
      zO = MO(1564),
      EO = MO(1386);

    function PO(OO) {
      let {
        icon: DO,
        title: MO,
        disabled: TO,
        children: HO
      } = OO;
      return (0, EO.jsxs)(zO.b, {
        level: 3,
        surface: "control",
        className: SO()("ManageCard", {
          ManageCardDisabled: TO
        }),
        children: [(0, EO.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, EO.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, EO.jsx)(QO.b, {
              name: DO
            })
          }), (0, EO.jsx)("div", {
            children: (0, EO.jsx)("h2", {
              className: "ManageCardTitle",
              children: MO
            })
          })]
        }), (0, EO.jsxs)("div", {
          className: "ManageCardBody",
          children: [HO, TO && (0, EO.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function xO(OO) {
      let {
        label: DO,
        caption: MO,
        problem: TO,
        children: SO
      } = OO;
      return (0, EO.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== DO && (0, EO.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: DO
        }), SO, TO && (0, EO.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: TO
        }), !TO && MO && (0, EO.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: MO
        })]
      })
    }

    function XO(OO) {
      let {
        label: DO,
        caption: MO,
        disabled: TO,
        children: HO
      } = OO;
      return (0, EO.jsxs)("div", {
        className: SO()("ManageField", {
          ManageFieldDisabled: TO
        }),
        children: [(0, EO.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, EO.jsx)("div", {
            className: "ManageFieldLabel",
            children: DO
          }), (0, EO.jsx)("div", {
            className: "ManageFieldCaption",
            children: MO
          })]
        }), (0, EO.jsx)("div", {
          className: "ManageFieldControl",
          children: HO
        })]
      })
    }

    function pO(OO) {
      var DO, MO;
      let {
        schematicData: TO,
        updateSchematicData: SO,
        publishFormEnabled: QO,
        formEnabled: zO
      } = OO;
      const {
        t: xO
      } = (0, LO.E)(), pO = !QO, wO = {
        tpRequests: {
          isEnabled: () => !TO.disableTpRequests,
          eZ: OO => SO("disableTpRequests", !OO)
        },
        spawnProtection: {
          isEnabled: () => !TO.disableSpawnProtection,
          eZ: OO => SO("disableSpawnProtection", !OO)
        },
        spawnReset: {
          isEnabled: () => !!TO.enableSpawnReset,
          eZ: OO => SO("enableSpawnReset", OO)
        },
        smpMarketplace: {
          isEnabled: () => !!TO.enableSmpMarketplace,
          eZ: OO => SO("enableSmpMarketplace", OO)
        },
        survivalGuns: {
          isEnabled: () => !!TO.enableSurvivalGuns,
          eZ: OO => SO("enableSurvivalGuns", OO)
        },
        fallDamage: {
          isEnabled: () => !TO.disableFallDamage,
          eZ: OO => SO("disableFallDamage", !OO)
        },
        dayNight: {
          isEnabled: () => !!TO.enableDayNight,
          eZ: OO => SO("enableDayNight", OO)
        }
      };
      return (0, EO.jsxs)(EO.Fragment, {
        children: [!1 === TO.schematicContainsSpawnBlock && (0, EO.jsx)("div", {
          className: "ManageWarningBanner",
          children: xO("worldBuilder:mustContainSpawnBlock")
        }), (0, EO.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, EO.jsxs)(PO, {
            icon: "globe",
            title: xO("worldBuilder:worldRulesSection"),
            disabled: !zO,
            children: [(0, EO.jsx)(XO, {
              label: xO("classic:defaultGamemode"),
              caption: xO("classic:defaultGamemodeDescription"),
              disabled: pO,
              children: (0, EO.jsx)(aO.d, {
                controlClassName: "ManageDropdown",
                options: IO.M.map((OO => ({
                  value: OO,
                  label: HO.A[OO]
                }))),
                value: TO.defaultGamemode,
                onChange: OO => SO("defaultGamemode", OO.value)
              })
            }), (0, EO.jsx)(XO, {
              label: xO("classic:voidDeathHeight"),
              caption: xO("classic:voidDeathHeightDescription"),
              disabled: pO,
              children: (0, EO.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, EO.jsx)("input", {
                  type: "number",
                  max: uO.G,
                  value: null !== (DO = TO.voidDeathHeight) && void 0 !== DO ? DO : "",
                  onChange: OO => {
                    const DO = parseInt(OO.target.value);
                    SO("voidDeathHeight", DO)
                  }
                }), (0, EO.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: xO("worldBuilder:blocksUnit")
                })]
              })
            }), (0, EO.jsx)(XO, {
              label: xO("classic:worldBorder"),
              caption: xO("classic:worldBorderDescription"),
              disabled: pO,
              children: (0, EO.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, EO.jsx)("input", {
                  type: "number",
                  min: uO.P,
                  max: uO.J,
                  placeholder: xO("worldBuilder:noWorldBorderLimit"),
                  value: null !== (MO = TO.worldBorder) && void 0 !== MO ? MO : "",
                  onChange: OO => {
                    const DO = parseInt(OO.target.value);
                    SO("worldBorder", isNaN(DO) ? null : DO)
                  }
                }), (0, EO.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: xO("worldBuilder:blocksUnit")
                })]
              })
            }), (0, EO.jsx)(XO, {
              label: xO("classic:disableMobs"),
              caption: xO("classic:disableMobsDescription"),
              disabled: pO,
              children: (0, EO.jsx)(kO.i, {
                checked: TO.disableMobs,
                setChecked: OO => SO("disableMobs", OO),
                disabled: pO
              })
            })]
          }), (0, EO.jsxs)(PO, {
            icon: "user-group",
            title: xO("worldBuilder:playerAndLobbySection"),
            disabled: !zO,
            children: [(0, EO.jsx)(XO, {
              label: xO("classic:disableKeepInventory"),
              caption: xO("classic:disableKeepInventoryDescription"),
              disabled: pO,
              children: (0, EO.jsx)(kO.i, {
                checked: TO.disableKeepInventory,
                setChecked: OO => SO("disableKeepInventory", OO),
                disabled: pO
              })
            }), (0, EO.jsx)(XO, {
              label: xO("classic:persistInventory"),
              caption: xO("classic:persistInventoryDescription"),
              disabled: pO,
              children: (0, EO.jsx)(aO.d, {
                controlClassName: "ManageDropdown",
                options: IO.r.map((OO => ({
                  value: OO,
                  label: HO.l[OO]
                }))),
                value: TO.persistInventory,
                onChange: OO => SO("persistInventory", OO.value)
              })
            }), (0, EO.jsx)(XO, {
              label: xO("classic:persistWorld"),
              caption: xO("classic:persistWorldDescription"),
              disabled: pO,
              children: (0, EO.jsx)(kO.i, {
                checked: TO.persistWorld,
                setChecked: OO => SO("persistWorld", OO),
                disabled: pO
              })
            }), (0, EO.jsx)(XO, {
              label: xO("classic:disableLobbySpawn"),
              caption: xO("classic:disableLobbySpawnDescription"),
              disabled: pO,
              children: (0, EO.jsx)(kO.i, {
                checked: TO.disableLobbySpawn,
                setChecked: OO => SO("disableLobbySpawn", OO),
                disabled: pO
              })
            }), (0, EO.jsx)(XO, {
              label: xO("classic:hideLobbyCode"),
              caption: xO("classic:hideLobbyCodeDescription"),
              disabled: pO,
              children: (0, EO.jsx)(kO.i, {
                checked: TO.hideLobbyCode,
                setChecked: OO => SO("hideLobbyCode", OO),
                disabled: pO
              })
            })]
          })]
        }), (0, EO.jsx)(PO, {
          icon: "layer-group",
          title: xO("worldBuilder:pluginsSection"),
          disabled: !zO,
          children: (0, EO.jsx)(gO.d, {
            callbacks: wO,
            disabled: pO,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  7858: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => xD,
      b: () => PD,
      c: () => ED,
      f: () => XD
    });
    var TO = MO(63),
      SO = MO(1804),
      HO = MO(1940),
      IO = MO(2236),
      uO = MO(1489),
      kO = MO(1951),
      aO = MO(1812),
      QO = MO(1844),
      LO = MO(372),
      gO = MO(7861),
      zO = MO(7873),
      EO = MO(1348),
      PO = MO.n(EO),
      xO = MO(2071),
      XO = MO(1989),
      pO = MO(2951),
      wO = MO(1410),
      CO = MO(7848),
      ZO = MO(7900),
      KO = MO(6797),
      UO = MO(1943),
      sO = MO(7891),
      AO = MO(7888),
      RO = MO(1602),
      jO = MO(2386),
      eO = MO(662),
      yO = MO(2186);
    const iO = 2048,
      YO = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      WO = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class fO extends Error {}
    class NO extends Error {}
    class lO extends Error {}
    var dO = MO(1386);
    const qO = 50,
      hO = .3;

    function rO(OO, DO) {
      const MO = document.createElement("canvas"),
        {
          width: TO,
          height: SO
        } = function(OO, DO) {
          const MO = Math.min(1, iO / Math.max(OO, DO));
          return {
            width: Math.max(1, Math.round(OO * MO)),
            height: Math.max(1, Math.round(DO * MO))
          }
        }(OO.naturalWidth, OO.naturalHeight);
      MO.width = TO, MO.height = SO;
      const HO = MO.getContext("2d");
      if (!HO) throw new Error(`No 2d context for a ${TO}x${SO} canvas`);
      HO.imageSmoothingQuality = "high", HO.drawImage(OO, 0, 0, TO, SO);
      let IO = .92,
        uO = MO.toDataURL("image/jpeg", IO);
      for (; .75 * uO.length > DO && IO > .05;) IO -= .05, uO = MO.toDataURL("image/jpeg", IO);
      if (!uO.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${TO}x${SO} canvas`);
      return {
        dataUrl: uO,
        finalQuality: IO
      }
    }
    async function cO(OO) {
      const DO = await
      function(OO) {
        return new Promise(((DO, MO) => {
          const TO = new FileReader;
          TO.onload = () => DO(TO.result), TO.onerror = () => {
            var OO;
            return MO(null !== (OO = TO.error) && void 0 !== OO ? OO : new Error("Couldn't read the file"))
          }, TO.readAsDataURL(OO)
        }))
      }(OO), MO = await
      function(OO) {
        return new Promise(((DO, MO) => {
          const TO = new Image;
          TO.onload = () => DO(TO), TO.onerror = () => MO(new lO("Failed to load image")), TO.src = OO
        }))
      }(DO);
      if (0 === MO.naturalWidth || 0 === MO.naturalHeight) throw new lO(`Image has no size (${MO.naturalWidth}x${MO.naturalHeight})`);
      if (MO.naturalHeight > MO.naturalWidth) throw new fO;
      const TO = 1024 * qO,
        {
          dataUrl: SO,
          finalQuality: HO
        } = rO(MO, TO);
      if (Math.ceil(.75 * SO.length) > TO) throw new NO;
      return {
        base64Jpg: SO,
        heavilyCompressed: HO < hO
      }
    }

    function JO(OO) {
      var DO;
      let {
        schematicId: MO,
        hasReadUploadPolicy: SO,
        onPolicyValidationError: kO,
        onThumbnailReady: aO
      } = OO;
      const {
        t: gO
      } = (0, uO.E)(), [zO, EO] = (0, TO.useState)(null), [xO, XO] = (0, TO.useState)(""), [pO, wO] = (0, TO.useState)(""), [CO, UO] = (0, TO.useState)(!0), [sO, AO] = (0, TO.useState)(!1), RO = (0, TO.useRef)(!1), [iO, qO] = (0, TO.useState)(null), [hO, rO] = (0, TO.useState)(!1), [JO, BO] = (0, TO.useState)(!1), mO = (0, TO.useRef)(0), FO = OO => (qO(null), rO(!1), EO(null), XO(OO), ++mO.current), {
        getRootProps: tO,
        getInputProps: oO,
        isDragActive: vO
      } = (0, ZO.c)({
        accept: {
          "image/*": YO
        },
        multiple: !1,
        onDropRejected: OO => {
          OO.some((OO => OO.errors.some((OO => "file-invalid-type" === OO.code)))) && (FO(""), qO(gO("feedback:fileTypeImages")))
        },
        onDrop: async OO => {
          if (0 === OO.length) return;
          const DO = OO[0],
            MO = FO(DO.name);
          try {
            const OO = await cO(DO);
            if (MO !== mO.current) return;
            EO(OO), rO(OO.heavilyCompressed)
          } catch (TO) {
            if (MO !== mO.current) return;
            const OO = function(OO, DO) {
              if (OO instanceof fO) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (OO instanceof NO) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (OO instanceof lO) {
                const OO = DO.name.toLowerCase();
                return WO.has(DO.type) || YO.some((DO => OO.endsWith(DO))) ? {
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
            }(TO, DO);
            null !== OO.reportCode && (0, jO.reportClientError)("uncaught", TO, OO.reportCode), qO(gO(OO.key, OO.params))
          }
        },
        useFsAccessApi: !1
      }), VO = xO.length <= 30 ? xO : `${xO.slice(0,27)}...`, bO = null !== (DO = null === zO || void 0 === zO ? void 0 : zO.base64Jpg) && void 0 !== DO ? DO : null, GO = pO.trim(), nO = GO.length >= LO.k && GO.length <= LO.g, OD = JO && !zO && !iO, DD = JO && !nO;
      return (0, dO.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, dO.jsxs)("div", {
          ...tO({
            className: PO()("ThumbnailUploadDropzone", {
              ActiveDrag: vO,
              ValidationError: OD
            })
          }),
          children: [(0, dO.jsx)("input", {
            ...oO()
          }), !vO && bO ? (0, dO.jsxs)(dO.Fragment, {
            children: [(0, dO.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, dO.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, dO.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, dO.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, dO.jsx)("img", {
                    src: bO,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, dO.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, dO.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, dO.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, dO.jsx)("img", {
                    src: bO,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, dO.jsxs)("div", {
              children: [(0, dO.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: VO
              }), (0, dO.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: gO("thumbnail:preview")
              })]
            })]
          }) : (0, dO.jsxs)(dO.Fragment, {
            children: [(0, dO.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, dO.jsx)(QO.b, {
                name: "image"
              })
            }), (0, dO.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: gO("thumbnail:dragImageHere")
            })]
          })]
        }), OD && (0, dO.jsx)("div", {
          className: "ThumbnailUploadError",
          children: gO("thumbnail:imageRequired")
        }), (0, dO.jsx)(IO.b, {
          className: PO()("ThumbnailUploadNameInput", {
            ValidationError: DD
          }),
          placeholderText: gO("thumbnail:thumbnailName"),
          defaultValue: pO,
          onValueChange: OO => {
            wO(OO)
          },
          maxLength: LO.g
        }), DD && (0, dO.jsx)("div", {
          className: "ThumbnailUploadError",
          children: gO("thumbnail:nameRequired", {
            min: LO.k,
            max: LO.g
          })
        }), (0, dO.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, dO.jsx)(KO.c, {
            checked: CO,
            onChange: OO => {
              UO(OO.target.checked)
            }
          }), gO("thumbnail:setAsThumbnailOnceApproved")]
        }), hO && (0, dO.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: gO("thumbnail:heavyCompressionWarning")
        }), iO && (0, dO.jsx)("div", {
          className: "ThumbnailUploadError",
          children: iO
        }), (0, dO.jsx)(HO.m, {
          disabled: sO,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (BO(!0), !RO.current && zO && nO && SO) {
              RO.current = !0, AO(!0), qO(null);
              try {
                await aO(zO.base64Jpg, GO, CO ? MO : null)
              } catch (OO) {
                const DO = function(OO) {
                  var DO;
                  if (OO instanceof eO.b && OO.errorMessageForUser) return {
                    key: OO.errorMessageForUser,
                    params: null !== (DO = OO.errorMessageTranslationParams) && void 0 !== DO ? DO : void 0,
                    reportCode: null
                  };
                  const MO = `thumbnail_upload_${(0,yO.g)(OO)}`;
                  return OO instanceof eO.b && 429 === OO.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: MO
                  } : (0, yO.b)(OO) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: MO
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: MO
                  }
                }(OO);
                null !== DO.reportCode && (0, jO.reportClientError)("uncaught", OO, DO.reportCode), qO(gO(DO.key, DO.params))
              } finally {
                RO.current = !1, AO(!1)
              }
            } else SO || kO()
          },
          children: gO(sO ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const BO = 2e3;

    function mO(OO) {
      let {
        schematicId: DO,
        ownedThumbnailCount: MO,
        onClose: SO,
        onThumbnailReady: HO
      } = OO;
      const {
        t: IO
      } = (0, uO.E)(), {
        userContext: aO
      } = (0, wO.d)(), [gO, zO] = (0, TO.useState)(!1), [EO, xO] = (0, TO.useState)(!1), [XO, pO] = (0, TO.useState)(!1), CO = (0, TO.useRef)(), {
        loading: ZO,
        eligibility: jO
      } = (0, sO.c)(), eO = (0, sO.f)();
      (0, TO.useEffect)((() => () => {
        clearTimeout(CO.current)
      }), []);
      const yO = [];
      aO.isLoggedIn() || yO.push(IO("thumbnail:mustBeLoggedInToUpload")), MO >= LO.X && yO.push(IO("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: LO.X
      }));
      const iO = null === jO || void 0 === jO ? void 0 : jO.thumbnailUploadWait;
      if (iO && yO.push(eO("accountAge" === iO.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", iO.until)), !gO && yO.length > 0) return (0, dO.jsxs)(dO.Fragment, {
        children: [(0, dO.jsx)(RO.b, {
          role: "heading",
          "aria-level": 1,
          children: IO("thumbnail:cannotUploadThumbnail")
        }), (0, dO.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: yO.map((OO => (0, dO.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, dO.jsx)(QO.b, {
              name: "triangle-exclamation"
            }), (0, dO.jsx)("span", {
              children: OO
            })]
          }, OO)))
        })]
      });
      if (ZO) return (0, dO.jsxs)(dO.Fragment, {
        children: [(0, dO.jsx)(RO.b, {
          role: "heading",
          "aria-level": 1,
          children: IO("thumbnail:uploadThumbnail")
        }), (0, dO.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, dO.jsx)(kO.c, {})
        })]
      });
      return (0, dO.jsxs)(dO.Fragment, {
        children: [(0, dO.jsx)(RO.b, {
          role: "heading",
          "aria-level": 1,
          children: IO("thumbnail:uploadThumbnail")
        }), (0, dO.jsxs)("div", {
          className: PO()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: gO
          }),
          children: [gO && (0, dO.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, dO.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, dO.jsx)(QO.b, {
                name: "check"
              }), (0, dO.jsx)(UO.b, {})]
            }), (0, dO.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: IO("thumbnail:thumbnailUploaded")
            })]
          }), (0, dO.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, dO.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, dO.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: IO("thumbnail:chooseImage", {
                  maxSizeKb: qO
                })
              }), (0, dO.jsx)(JO, {
                schematicId: DO,
                hasReadUploadPolicy: EO,
                onPolicyValidationError: () => {
                  pO(!0)
                },
                onThumbnailReady: async (OO, DO, MO) => {
                  await HO(OO, DO, MO), zO(!0), CO.current = setTimeout(SO, BO)
                }
              })]
            }), (0, dO.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, dO.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: IO("thumbnail:uploadPolicy")
              }), (0, dO.jsx)(AO.e, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, dO.jsxs)("label", {
                className: PO()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: XO && !EO
                }),
                children: [(0, dO.jsx)(KO.c, {
                  checked: EO,
                  onChange: OO => {
                    xO(OO.target.checked)
                  }
                }), IO("thumbnail:agreeToUploadPolicy")]
              }), XO && !EO && (0, dO.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: IO("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var FO = MO(1564);

    function tO(OO) {
      let {
        imageUrl: DO,
        thumbnailName: MO,
        onClose: TO
      } = OO;
      const {
        t: SO
      } = (0, uO.E)();
      return (0, dO.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, dO.jsx)(RO.b, {
          children: SO("thumbnail:deleteThumbnail")
        }), (0, dO.jsxs)(FO.b, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== DO && (0, dO.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: DO,
            alt: MO
          }), (0, dO.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: MO
          })]
        }), (0, dO.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: SO("thumbnail:deleteThumbnailConfirmation")
        }), (0, dO.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, dO.jsxs)(HO.R, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => TO(!0),
            children: [(0, dO.jsx)(QO.b, {
              name: "trash-can"
            }), " ", SO("general:delete")]
          }), (0, dO.jsx)(HO.i, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => TO(!1),
            children: SO("general:cancel")
          })]
        })]
      })
    }
    var oO = MO(115);
    const vO = ["thumbnail:policyFollowGuidelines"],
      VO = {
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
          policyRows: vO,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: vO,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: vO,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function bO(OO) {
      let {
        rejectedThumbnails: DO,
        isAcknowledging: MO,
        onAcknowledge: TO
      } = OO;
      const {
        t: SO
      } = (0, uO.E)();
      return (0, dO.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, dO.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: SO("thumbnail:rejectedByModerators")
        }), DO.map((OO => (0, dO.jsx)(GO, {
          rejected: OO
        }, OO.thumbnail.id))), (0, dO.jsx)(HO.m, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: TO,
          disabled: MO,
          children: MO ? (0, dO.jsx)(kO.c, {}) : SO("thumbnail:gotIt")
        })]
      })
    }

    function GO(OO) {
      var DO;
      let {
        rejected: {
          thumbnail: MO,
          rejection: TO
        }
      } = OO;
      const {
        t: SO
      } = (0, uO.E)(), HO = null !== (DO = (0, oO.e)(VO, TO.policyId)) && void 0 !== DO ? DO : VO["custom-game-bad-thumbnail"], IO = new Date(TO.at).toLocaleDateString();
      return (0, dO.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, dO.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== MO.preview && (0, dO.jsx)("img", {
            src: MO.preview,
            alt: MO.name
          }), null === MO.preview && (0, dO.jsx)(QO.b, {
            name: "image-slash"
          })]
        }), (0, dO.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, dO.jsx)("div", {
            className: "RejectedThumbnailName",
            children: MO.name
          }), (0, dO.jsx)("div", {
            children: null !== TO.gameName ? SO("thumbnail:rejectedGameAndDate", {
              game: TO.gameName,
              date: IO
            }) : IO
          }), null !== TO.reason && (0, dO.jsx)("div", {
            children: SO("creatorModeration:moderatorNote", {
              reason: TO.reason
            })
          }), HO.policyRows.length > 0 && (0, dO.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: HO.policyRows.map((OO => (0, dO.jsxs)("li", {
              children: [(0, dO.jsx)(QO.b, {
                name: "x"
              }), (0, dO.jsx)("span", {
                children: SO(OO)
              })]
            }, OO)))
          }), (0, dO.jsxs)("div", {
            children: [null !== HO.example && null === TO.reason && `${SO(HO.example)} `, SO(HO.fix)]
          })]
        })]
      })
    }
    var nO = MO(1501);

    function OD(OO) {
      return null !== OO.preview ? OO.preview : OO.approved ? `${nO.clientSideServerUrls.s3Url}/${(0,xO.g)(OO.id)}` : null
    }

    function DD(OO) {
      return null !== OO.pendingKey ? {
        pendingKey: OO.pendingKey
      } : {
        thumbnailId: OO.id
      }
    }

    function MD(OO) {
      var DO, MO;
      let {
        schematicData: IO,
        updateSchematicData: aO,
        publishFormEnabled: LO,
        onClose: gO
      } = OO;
      const {
        t: zO
      } = (0, uO.E)(), {
        userContext: EO,
        isUserContextUpdating: xO
      } = (0, wO.d)(), ZO = (0, pO.b)(), [KO, UO] = (0, TO.useState)([]), [sO, AO] = (0, TO.useState)([]), [RO, jO] = (0, TO.useState)(!0), [eO, yO] = (0, TO.useState)(!1), [iO, YO] = (0, TO.useState)(null !== (DO = IO.customThumbnailId) && void 0 !== DO ? DO : null), [WO, fO] = (0, TO.useState)(null), NO = (0, TO.useRef)(null !== (MO = IO.customThumbnailId) && void 0 !== MO ? MO : null), lO = (0, TO.useRef)(0), qO = (0, TO.useRef)(null), hO = (0, TO.useRef)(null), rO = (0, TO.useRef)(null), cO = (0, TO.useRef)(!1);

      function JO(OO, DO) {
        rO.current && (clearTimeout(rO.current), rO.current = null), fO(OO), null !== OO && DO && (rO.current = setTimeout((() => {
          fO(null), rO.current = null
        }), 5e3))
      }(0, TO.useEffect)((() => () => {
        clearTimeout(hO.current), clearTimeout(rO.current)
      }), []);
      const BO = (0, TO.useCallback)((() => {
        jO(!0), XO.d.getOwnedThumbnails(EO).then((OO => {
          const DO = [],
            MO = [];
          for (const TO of OO.thumbnails) TO.rejection ? DO.push({
            thumbnail: TO,
            rejection: TO.rejection
          }) : MO.push(TO);
          DO.sort(((OO, DO) => DO.rejection.at - OO.rejection.at)), MO.sort(((OO, DO) => {
            const MO = OO.approved ? 1 : 0,
              TO = (DO.approved ? 1 : 0) - MO;
            return 0 !== TO ? TO : DO.lastUpdatedAt - OO.lastUpdatedAt
          })), AO(DO), UO(MO)
        })).catch((OO => {
          console.error("Failed to fetch thumbnails:", OO)
        })).finally((() => {
          jO(!1)
        }))
      }), [EO]);
      async function oO(OO, DO, MO) {
        return XO.d.uploadSchematicThumbnail(EO, OO, DO, MO).then((() => {
          JO({
            text: zO("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), BO()
        }))
      }

      function vO() {
        lO.current = Date.now(), hO.current = null;
        const OO = qO.current;
        qO.current = null, JO({
          text: zO("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), XO.d.setSchematicThumbnail(EO, IO.schematicId, OO).then((() => {
          ZO.current && (JO({
            text: zO("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), NO.current = OO, aO("customThumbnailId", OO), aO("customThumbnailBlurhash", void 0), aO("customThumbnailVariants", void 0))
        })).catch((OO => {
          ZO.current && (JO({
            text: OO.errorMessageForUser ? zO(OO.errorMessageForUser, OO.errorMessageTranslationParams) : zO("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), YO(NO.current))
        }))
      }

      function VO(OO) {
        YO(OO), qO.current = OO;
        const DO = Date.now() - lO.current;
        DO >= 1e3 ? vO() : (JO({
          text: zO("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), hO.current || (hO.current = setTimeout((() => {
          vO()
        }), 1e3 - DO)))
      }
      return (0, TO.useEffect)((() => {
        !1 === xO && BO()
      }), [xO, BO]), (0, dO.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, dO.jsxs)("div", {
          className: "SectionTitle",
          children: [zO("thumbnail:gameThumbnail"), WO && (0, dO.jsx)("span", {
            className: PO()("ThumbnailActionMsg", `ThumbnailActionMsg--${WO.type}`),
            children: WO.text
          })]
        }), (0, dO.jsxs)(FO.b, {
          level: 2,
          className: "SectionBody",
          children: [sO.length > 0 && (0, dO.jsx)(bO, {
            rejectedThumbnails: sO,
            isAcknowledging: eO,
            onAcknowledge: async function() {
              yO(!0);
              const OO = await Promise.allSettled(sO.map((OO => {
                let {
                  thumbnail: DO
                } = OO;
                return XO.d.deleteSchematicThumbnail(EO, DD(DO))
              })));
              if (!ZO.current) return;
              yO(!1);
              const DO = OO.filter((OO => "rejected" === OO.status));
              DO.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", DO), JO({
                text: zO("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), BO()
            }
          }), (0, dO.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, dO.jsxs)(FO.b, {
              level: 3,
              surface: "raised",
              className: PO()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === iO
              }),
              onClick: () => VO(null),
              children: [(0, dO.jsx)(CO.e, {
                game: {
                  schematicId: IO.schematicId,
                  imageBlurhash: IO.imageBlurhash
                }
              }), (0, dO.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: zO("general:default")
              })]
            }), RO && (0, dO.jsx)(kO.c, {}), KO.map((OO => {
              var DO;
              const MO = OD(OO);
              return (0, dO.jsxs)(FO.b, {
                level: 3,
                surface: "raised",
                className: PO()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: OO.approved && iO === OO.id,
                  ThumbnailGridItemPending: !OO.approved
                }),
                onClick: () => {
                  OO.approved && VO(OO.id)
                },
                children: [null !== MO && (0, dO.jsx)("img", {
                  src: MO,
                  alt: OO.name
                }), (0, dO.jsx)(HO.R, {
                  className: "ThumbnailDeleteButton",
                  onClick: DO => async function(OO, DO) {
                    OO.stopPropagation();
                    const MO = await SO.NotificationProvider.showCustomPopup({
                        body: OO => (0, dO.jsx)(tO, {
                          imageUrl: OD(DO),
                          thumbnailName: DO.name,
                          onClose: DO => {
                            DO && (cO.current = !0), OO()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: gO
                      }).getResult(),
                      TO = cO.current;
                    cO.current = !1, TO && !0 === MO && (ZO.current && JO({
                      text: zO("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), XO.d.deleteSchematicThumbnail(EO, DD(DO)).then((() => {
                      ZO.current && (JO({
                        text: zO("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== DO.id && NO.current === DO.id && VO(null), BO())
                    })).catch((OO => {
                      ZO.current && JO({
                        text: OO.errorMessageForUser ? zO(OO.errorMessageForUser, OO.errorMessageTranslationParams) : zO("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(DO, OO),
                  children: (0, dO.jsx)(QO.b, {
                    name: "trash-can"
                  })
                }), OO.approved && (0, dO.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: OO.name
                }), !OO.approved && (0, dO.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, dO.jsx)(QO.b, {
                    name: "hourglass-clock"
                  })
                }), !OO.approved && (0, dO.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [OO.name, (0, dO.jsx)("br", {}), zO("thumbnail:pendingApproval")]
                })]
              }, null !== (DO = OO.id) && void 0 !== DO ? DO : OO.pendingKey)
            })), (0, dO.jsxs)("div", {
              className: PO()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !LO
              }),
              onClick: () => {
                LO && function(OO) {
                  let {
                    schematicId: DO,
                    ownedThumbnailCount: MO,
                    onThumbnailReady: TO,
                    onClose: HO
                  } = OO;
                  SO.NotificationProvider.showCustomPopup({
                    body: OO => (0, dO.jsx)(mO, {
                      schematicId: DO,
                      ownedThumbnailCount: MO,
                      onClose: OO,
                      onThumbnailReady: TO
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: HO,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: IO.schematicId,
                  ownedThumbnailCount: KO.length,
                  onThumbnailReady: oO,
                  onClose: gO
                })
              },
              children: [(0, dO.jsx)(QO.b, {
                name: "plus"
              }), (0, dO.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: zO("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var TD = MO(2988),
      SD = MO(7928),
      HD = MO(7931),
      ID = MO(7933);

    function uD(OO) {
      let {
        schematicData: DO,
        setTexturePack: MO,
        initializeTexturePack: SO,
        publishFormEnabled: HO
      } = OO;
      const {
        t: IO
      } = (0, uO.E)(), [kO, aO] = (0, TO.useState)(null), [QO, LO] = (0, TO.useState)(null), [gO, zO] = (0, TO.useState)(!1), EO = (0, pO.b)(), xO = HO && !gO, XO = DO.customTexturePackKey;

      function wO(OO) {
        var DO;
        aO(OO.metaData.id), LO(null !== (DO = OO.metaData.fromFolderName) && void 0 !== DO ? DO : null), (OO.metaData.id !== TD.n.CUSTOM || OO.metaData.fromFolderName) && MO(OO)
      }
      return (0, TO.useEffect)((() => {
        XO && (zO(!0), (0, SD.e)(XO).then((OO => {
          var DO;
          EO.current && (OO ? (aO(OO.metaData.id), LO(null !== (DO = OO.metaData.fromFolderName) && void 0 !== DO ? DO : null), SO(OO)) : console.error(`No texture pack at ${XO}`))
        })).catch((OO => {
          console.error("Error fetching texture pack: ", OO)
        })).finally((() => {
          zO(!1)
        })))
      }), [XO, SO, EO]), (0, dO.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, dO.jsx)("div", {
          className: "SectionTitle",
          children: IO("customTexturePack:customTexturePack")
        }), (0, dO.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, dO.jsx)(FO.b, {
            level: 3,
            className: PO()("TexturePack", {
              Selected: null === kO && !gO,
              Disabled: !xO
            }),
            onClick: () => {
              xO && (aO(null), MO(null), LO(null))
            },
            children: (0, dO.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(TD.n).map((OO => (0, dO.jsx)(HD.h, {
            id: OO,
            isSelected: OO === kO,
            setSelected: wO,
            disabled: !xO
          }, OO)))]
        }), kO === TD.n.CUSTOM && (0, dO.jsx)(ID.c, {
          folderName: QO,
          onTexturePackUpdated: wO,
          disabled: !xO,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var kD = MO(7959),
      aD = MO(383),
      QD = MO(7863),
      LD = MO(5173);

    function gD(OO) {
      var DO;
      let {
        gameCategory: MO,
        setGameCategory: TO,
        disabled: SO
      } = OO;
      const IO = null !== (DO = (0, aD.Cb)(MO)) && void 0 !== DO ? DO : "other";
      return (0, dO.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, dO.jsx)(QD.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: SO,
          children: (0, dO.jsx)(LD.d, {
            options: aD.rb.map((OO => ({
              value: OO,
              label: aD.nb[OO]
            }))),
            value: IO,
            onChange: OO => {
              OO.value !== IO && TO(aD.gb[OO.value][0])
            }
          })
        }), (0, dO.jsx)(QD.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: SO,
          children: (0, dO.jsx)(FO.b, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: aD.gb[IO].map((OO => (0, dO.jsx)(HO.X, {
              active: OO === MO,
              onClick: () => {
                TO(OO)
              },
              children: (0, aD.zb)(OO)
            }, OO)))
          })
        })]
      })
    }
    var zD = MO(7881);

    function ED(OO) {
      let {
        editor: DO,
        onClose: MO
      } = OO;
      const {
        t: TO
      } = (0, uO.E)(), {
        schematicData: SO,
        updateSchematicData: HO,
        publishFormEnabled: kO,
        formEnabled: aO
      } = DO;
      return (0, dO.jsxs)(dO.Fragment, {
        children: [(0, dO.jsxs)(gO.b, {
          icon: "pen-to-square",
          title: TO("worldBuilder:basicsSection"),
          disabled: !aO,
          children: [(0, dO.jsx)(gO.f, {
            label: TO("general:name"),
            caption: TO("worldBuilder:schematicNameTagsHint"),
            children: (0, dO.jsx)(IO.b, {
              className: "SchematicPageName",
              defaultValue: SO.name,
              onValueChange: OO => HO("name", OO),
              placeholderText: TO("worldBuilder:schematicNamePlaceholder"),
              maxLength: LO.mb
            })
          }), (0, dO.jsx)(gO.f, {
            label: TO("general:description"),
            children: (0, dO.jsx)(IO.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: SO.description,
              onValueChange: OO => HO("description", OO),
              placeholderText: TO("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: LO.lb
            })
          }), (0, dO.jsx)(gD, {
            gameCategory: SO.gameCategory,
            setGameCategory: OO => HO("gameCategory", OO),
            disabled: !kO
          }), !0 === SO.gamePublished && (0, dO.jsx)(MD, {
            schematicData: SO,
            updateSchematicData: HO,
            publishFormEnabled: kO,
            onClose: function() {
              null === MO || void 0 === MO || MO()
            }
          }), (0, dO.jsx)(zD.g, {})]
        }), (0, dO.jsx)(gO.g, {
          schematicData: SO,
          updateSchematicData: HO,
          publishFormEnabled: kO,
          formEnabled: aO
        }), !0 === SO.gamePublished && (0, dO.jsx)(gO.b, {
          icon: "palette",
          title: TO("worldBuilder:texturePackSection"),
          disabled: !aO,
          children: (0, dO.jsx)(uD, {
            schematicData: SO,
            setTexturePack: DO.setTexturePack,
            initializeTexturePack: DO.initializeTexturePack,
            publishFormEnabled: kO
          })
        })]
      })
    }

    function PD(OO) {
      let {
        editor: DO
      } = OO;
      const {
        t: MO
      } = (0, uO.E)(), {
        schematicData: TO,
        formEnabled: SO,
        hasUnsavedChanges: IO,
        publishSuspendedUntil: LO
      } = DO, gO = (0, sO.i)(), zO = !0 === TO.gamePublished ? LO : null, EO = SO && IO && null === zO;
      return (0, dO.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== zO && (0, dO.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: gO(zO)
        }), SO && IO && null === zO && (0, dO.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, dO.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), MO("worldBuilder:unsavedChanges")]
        }), (0, dO.jsx)(aO.d, {
          tooltipInner: (0, dO.jsx)("div", {
            className: "SaveButtonTooltip",
            children: MO(SO && !IO ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, dO.jsxs)(HO.f, {
            className: "SaveChangesButton",
            onClick: () => DO.saveSchematic(TO.gamePublished),
            disabled: !EO,
            children: [(0, dO.jsxs)("span", {
              className: SO ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, dO.jsx)(QO.b, {
                name: "wrench"
              }), " ", MO("worldBuilder:saveChanges")]
            }), !SO && (0, dO.jsx)(kO.c, {})]
          })
        })]
      })
    }

    function xD(OO) {
      let {
        schematic: DO,
        onSchematicUpdate: MO,
        onClose: SO,
        inSourceWorld: IO,
        presetGameCategory: kO
      } = OO;
      const {
        t: aO
      } = (0, uO.E)();

      function QO() {
        null === SO || void 0 === SO || SO()
      }
      const LO = (0, kD.b)(DO, {
        onNavigateAway: QO,
        inSourceWorld: IO,
        presetGameCategory: kO
      });
      return (0, TO.useEffect)((() => {
        null === MO || void 0 === MO || MO(LO.schematicData)
      }), [LO.schematicData, MO]), (0, dO.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, dO.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, dO.jsx)(HO.b, {
            onClick: QO,
            children: aO("worldBuilder:back")
          }), (0, dO.jsx)(gO.b, {
            icon: "rocket-launch",
            title: aO("worldBuilder:actionsSection"),
            disabled: !LO.formEnabled,
            children: (0, dO.jsx)(zO.d, {
              editor: LO
            })
          }), (0, dO.jsx)(ED, {
            editor: LO,
            onClose: QO
          })]
        }), (0, dO.jsx)(PD, {
          editor: LO
        })]
      })
    }

    function XD(OO) {
      let {
        schematic: DO,
        onSchematicUpdate: MO,
        onClose: TO,
        inSourceWorld: HO,
        presetGameCategory: IO
      } = OO;
      SO.NotificationProvider.showCustomPopup({
        body: OO => (0, dO.jsx)(xD, {
          schematic: DO,
          onSchematicUpdate: MO,
          onClose: OO,
          inSourceWorld: HO,
          presetGameCategory: IO
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: TO,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7873: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => PO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1489),
      uO = MO(1844),
      kO = MO(1940),
      aO = MO(1812),
      QO = MO(1951),
      LO = MO(7881),
      gO = MO(1809),
      zO = MO(7891),
      EO = MO(1386);

    function PO(OO) {
      let {
        editor: DO,
        className: MO,
        publishRefusal: SO = null
      } = OO;
      const {
        t: PO
      } = (0, IO.E)(), {
        schematicData: xO,
        formEnabled: XO,
        publishFormEnabled: pO,
        publishSuspendedUntil: wO
      } = DO, CO = !XO || !pO, ZO = (0, zO.i)(), [KO, UO] = (0, TO.useState)(!1), sO = () => {
        UO(!1)
      };
      return (0, EO.jsxs)("div", {
        className: HO()("PublishButtonContainer", MO),
        children: [DO.canEditSourceWorld && (0, EO.jsxs)(kO.f, {
          onClick: DO.editSourceWorld,
          disabled: !XO,
          children: [(0, EO.jsx)(uO.b, {
            name: "edit"
          }), " ", PO("worldBuilder:editSourceWorld")]
        }), !xO.gamePublished && (0, EO.jsx)(aO.d, {
          tooltipInner: (0, EO.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== SO && void 0 !== SO ? SO : PO("worldBuilder:publishAsGameDescription")
          }),
          children: (0, EO.jsxs)(kO.m, {
            onClick: () => {
              if (!0 !== xO.isStarterAutoExport) return DO.saveSchematic(!0);
              UO(!0)
            },
            disabled: CO || null !== SO || null !== wO,
            children: [(0, EO.jsx)(uO.b, {
              name: "rocket-launch"
            }), " ", PO("worldBuilder:publishAsGame"), " ", (0, EO.jsx)(uO.b, {
              name: "info-circle"
            })]
          })
        }), !0 === xO.gamePublished && (0, EO.jsxs)(EO.Fragment, {
          children: [(0, EO.jsx)(aO.d, {
            tooltipInner: (0, EO.jsx)("div", {
              className: "PublishButtonTooltip",
              children: PO("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, EO.jsxs)(kO.R, {
              onClick: DO.unpublishSchematic,
              disabled: CO,
              children: [(0, EO.jsx)(uO.b, {
                name: "rocket-launch"
              }), " ", PO("worldBuilder:unpublishAsGame"), " ", (0, EO.jsx)(uO.b, {
                name: "info-circle"
              })]
            })
          }), (0, EO.jsxs)(kO.f, {
            onClick: DO.playGame,
            disabled: CO,
            children: [(0, EO.jsx)(uO.b, {
              name: "joystick"
            }), " ", PO("general:playGame")]
          })]
        }), !XO && (0, EO.jsx)(QO.c, {
          loaderType: "Secondary"
        }), !xO.gamePublished && null !== wO && (0, EO.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: ZO(wO)
        }), DO.askingPublishingPolicy && (0, EO.jsx)(LO.c, {
          onAnswer: DO.answerPublishingPolicy
        }), KO && (0, EO.jsx)(gO.g, {
          close: sO,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: sO
          }
        })]
      })
    }
  },
  7928: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      i: () => HO
    });
    var TO = MO(1501),
      SO = MO(1989);
    async function HO(OO, DO) {
      try {
        return await SO.d.getGame(OO, DO, !0)
      } catch (MO) {
        if ((0, SO.f)(MO)) throw MO;
        return console.error("Failed to get game, asking again", MO), await SO.d.getGame(OO, DO, !0)
      }
    }
    async function IO(OO) {
      const DO = await fetch(`${TO.clientSideServerUrls.s3Url}/${OO}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === DO.status || 403 === DO.status) return null;
      if (!DO.ok) throw new Error(`Failed to download the texture pack (${DO.status})`);
      return await DO.json()
    }
  },
  7891: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      f: () => kO,
      i: () => aO
    });
    var TO = MO(63),
      SO = MO(1989),
      HO = MO(1489),
      IO = MO(1410);

    function uO() {
      let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: DO
      } = (0, IO.d)(), [MO, HO] = (0, TO.useState)((() => ({
        loading: OO && DO.isLoggedIn(),
        eligibility: null
      })));
      if ((0, TO.useEffect)((() => {
          if (!OO || !DO.isLoggedIn()) return void HO({
            loading: !1,
            eligibility: null
          });
          let MO = !1;
          return SO.d.getCreatorEligibility(DO).then((OO => {
            MO || HO({
              loading: !1,
              eligibility: OO
            })
          })).catch((OO => {
            console.warn("Failed to load creator eligibility", OO), MO || HO({
              loading: !1,
              eligibility: null
            })
          })), () => {
            MO = !0
          }
        }), [DO, OO]), null === MO.eligibility) return MO;
      const uO = Date.now(),
        {
          thumbnailUploadWait: kO,
          publishSuspendedUntil: aO
        } = MO.eligibility;
      return {
        loading: MO.loading,
        eligibility: {
          thumbnailUploadWait: null !== kO && kO.until > uO ? kO : null,
          publishSuspendedUntil: null !== aO && aO > uO ? aO : null
        }
      }
    }

    function kO() {
      const {
        t: OO,
        selectedLanguage: DO
      } = (0, HO.E)();
      return (MO, TO) => OO(MO, {
        date: (0, HO.g)(DO.code, MO, TO, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function aO() {
      const {
        t: OO,
        selectedLanguage: DO
      } = (0, HO.E)();
      return MO => {
        const TO = "worldBuilder:publishSuspended";
        return OO(TO, {
          date: (0, HO.g)(DO.code, TO, MO, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7959: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => wO
    });
    var TO = MO(63),
      SO = MO(107),
      HO = MO(685),
      IO = MO(662),
      uO = MO(3919),
      kO = MO(2034),
      aO = MO(13),
      QO = MO(2601),
      LO = MO(1989),
      gO = MO(3053),
      zO = MO(1804),
      EO = MO(2160),
      PO = MO(1410),
      xO = MO(2005),
      XO = MO(7891);

    function pO(OO, DO) {
      return {
        schematicId: OO.schematicId,
        name: OO.name,
        description: OO.description,
        gamePublished: DO,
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

    function wO(OO) {
      var DO, MO;
      let {
        onNavigateAway: wO,
        inSourceWorld: CO = !1,
        canManage: ZO = !0,
        presetGameCategory: KO = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: UO
      } = (0, PO.d)(), sO = (0, xO.useNavigatePreserveSearch)(), [AO, RO] = (0, TO.useState)({
        ...OO,
        gameCategory: null !== KO && void 0 !== KO ? KO : OO.gameCategory
      }), [jO, eO] = (0, TO.useState)("Enter"), [yO, iO] = (0, TO.useState)(void 0), [YO, WO] = (0, TO.useState)(!1), fO = (0, TO.useRef)(pO(OO, OO.gamePublished)), NO = (0, TO.useRef)(void 0), lO = "Enter" === jO, dO = null !== (DO = null === (MO = (0, XO.c)(ZO).eligibility) || void 0 === MO ? void 0 : MO.publishSuspendedUntil) && void 0 !== DO ? DO : null, qO = UO.playerHasRank("developer") || UO.playerHasRank("admin") || "Enter" === jO && !1 !== AO.schematicContainsSpawnBlock, hO = void 0 !== yO && yO !== NO.current || JSON.stringify(pO(AO, AO.gamePublished)) !== JSON.stringify(fO.current);

      function rO(OO, DO) {
        RO((MO => ({
          ...MO,
          [OO]: DO
        })))
      }
      const cO = (0, TO.useCallback)((OO => {
        NO.current = OO, iO(OO)
      }), []);

      function JO() {
        return (0, kO.A)((0, HO.A)(AO.schematicId), AO)
      }

      function BO(OO, DO) {
        eO("Loading");
        const MO = pO(AO, OO),
          TO = yO !== NO.current ? yO : void 0;
        LO.d.updateSchematic(UO, MO, TO, DO).then((DO => {
          let {
            customTexturePackKey: TO
          } = DO;
          eO("Success"), rO("customTexturePackKey", TO), fO.current = MO, NO.current = void 0, iO(void 0), !OO || AO.gamePublished || wO || EO.g.showGamePublished(AO.name, JO()), setTimeout((() => {
            rO("gamePublished", OO), eO("Enter")
          }), 1e3)
        })).catch((OO => {
          if (OO instanceof IO.b && OO.errorMessageForUser === uO.K && void 0 === DO) return eO("Enter"), void WO(!0);
          var MO;
          (console.error("Failed to save schematic:", OO), eO("Error"), OO instanceof IO.b && OO.errorMessageForUser) && zO.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: OO.errorMessageForUser,
            textOpts: {
              subtitle: null !== (MO = OO.errorMessageTranslationParams) && void 0 !== MO ? MO : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            eO("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: AO,
        updateSchematicData: rO,
        setTexturePack: iO,
        initializeTexturePack: cO,
        updateState: jO,
        formEnabled: lO,
        publishFormEnabled: qO,
        hasUnsavedChanges: hO,
        publishSuspendedUntil: dO,
        canEditSourceWorld: !CO,
        saveSchematic: BO,
        unpublishSchematic: function() {
          zO.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((OO => {
            !0 === OO && BO(!1)
          }))
        },
        askingPublishingPolicy: YO,
        answerPublishingPolicy: function(OO) {
          WO(!1), OO && BO(!0, uO.N)
        },
        editSourceWorld: function() {
          eO("Loading"), gO.e.getSourceWorld(AO.schematicId).then((OO => {
            QO.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, aO.l)("other"), sO((0, SO.b)("classic", OO)), null === wO || void 0 === wO || wO()
          })).catch((OO => {
            console.error("Failed to get source world:", OO), eO("Error"), setTimeout((() => {
              eO("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          QO.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), sO(JO()), null === wO || void 0 === wO || wO()
        }
      }
    }
  },
  7884: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(7035),
      uO = MO(1386);

    function kO(OO) {
      let {
        children: DO,
        className: MO,
        padDefaultFocus: SO = !1,
        onScrolledToEnd: kO
      } = OO;
      const aO = (0, TO.useRef)(null),
        {
          after: QO
        } = (0, IO.e)(aO, "y");
      return (0, TO.useEffect)((() => {
        QO || null === kO || void 0 === kO || kO()
      }), [QO, kO]), (0, uO.jsx)("div", {
        ref: aO,
        className: HO()("ScrollToEndText", MO, {
          ScrollToEndTextMoreBelow: QO
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": SO || void 0,
        children: DO
      })
    }
  },
  7866: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);