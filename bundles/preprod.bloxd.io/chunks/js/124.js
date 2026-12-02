export const id = 124;
export const ids = [124];
export const modules = {
  6366: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV,
      h: () => ZV,
      l: () => bV
    });
    PV(6368);
    var tV = PV(1338),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1646),
      SV = (PV(70), PV(5604)),
      gV = PV(1596),
      jV = PV(1452);

    function ZV(VV) {
      let {
        children: XV,
        label: PV,
        className: pV,
        circleInfoText: SV,
        disabled: ZV,
        onLabelClick: cV
      } = VV;
      const {
        t: bV
      } = (0, tV.F)(), kV = (0, jV.jsxs)("div", {
        className: fV()("Label", {
          ClickableLabel: void 0 !== cV
        }),
        onClick: cV,
        children: [bV(PV), SV && (0, jV.jsx)(gV.e, {
          name: "circle-info"
        })]
      });
      return (0, jV.jsxs)("div", {
        className: fV()("LabeledInput", {
          [pV]: pV,
          DisabledLabelInput: ZV
        }),
        children: [SV && (0, jV.jsx)(IV.h, {
          tooltipInner: (0, jV.jsx)("div", {
            className: "LabeledInputTooltip",
            children: bV(SV)
          }),
          children: kV
        }), !SV && kV, XV]
      })
    }

    function cV(VV) {
      let {
        checked: XV,
        setChecked: PV,
        disabled: tV = !1
      } = VV;
      return (0, jV.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": tV || void 0,
        onClick: VV => {
          tV || PV(!XV)
        },
        children: (0, jV.jsx)(SV.c, {
          checked: XV,
          onChange: VV => {
            PV(VV.target.checked)
          },
          disabled: tV
        })
      })
    }

    function bV(VV) {
      let {
        checked: XV,
        setChecked: PV,
        disabled: tV
      } = VV;
      return (0, jV.jsx)("div", {
        className: fV()("SwitchContainer", {
          SwitchContainerDisabled: tV
        }),
        onClick: () => {
          tV || PV(!XV)
        },
        children: (0, jV.jsx)(SV.c, {
          className: "SwitchCheckbox",
          checked: XV,
          onChange: VV => {
            PV(VV.target.checked)
          },
          disabled: !!tV
        })
      })
    }
  },
  6374: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(5944),
      IV = PV(1338),
      SV = PV(1452);
    const gV = [...fV.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function jV(VV) {
      const {
        disabled: XV,
        hideWrapper: PV
      } = VV, {
        t: tV
      } = (0, IV.F)(), jV = VV.advancedMode ? gV.map((XV => [XV, VV.callbacks[XV]])) : fV.m.map((XV => [XV, VV.callbacks[XV]])), cV = (0, SV.jsx)("div", {
        className: pV()("PluginsGrid", {
          SectionBody: !PV
        }),
        children: jV.map((VV => {
          let [PV, tV] = VV;
          return (0, SV.jsx)(ZV, {
            plugin: PV,
            callbacks: tV,
            disabled: XV
          }, PV)
        }))
      });
      return PV ? cV : (0, SV.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, SV.jsx)("div", {
          className: "SectionTitle",
          children: tV("worldBuilder:pluginsSection")
        }), cV]
      })
    }

    function ZV(VV) {
      let {
        plugin: XV,
        callbacks: {
          isEnabled: PV,
          bC: tV
        },
        disabled: fV
      } = VV;
      const {
        t: gV
      } = (0, IV.F)(), jV = PV();
      return (0, SV.jsxs)("div", {
        className: pV()("PluginCard", {
          PluginCardEnabled: jV,
          PluginCardDisabledForm: fV
        }),
        "data-pad-focusable": !0,
        "aria-disabled": fV || void 0,
        onClick: () => {
          fV || tV(!jV)
        },
        children: [(0, SV.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, SV.jsx)("img", {
            src: `/textures/games/classic/customGames/${XV}.png`,
            alt: XV
          })
        }), (0, SV.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, SV.jsx)("div", {
            className: "PluginCardTitle",
            children: gV(cV[XV])
          }), (0, SV.jsx)("div", {
            className: "PluginCardDescription",
            children: gV(bV[XV])
          })]
        }), (0, SV.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: gV(jV ? "general:on" : "general:off")
        })]
      })
    }
    const cV = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      bV = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6393: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1338),
      IV = PV(1596),
      SV = PV(1452);

    function gV(VV) {
      let {
        textKey: XV,
        allowed: PV
      } = VV;
      const {
        t: tV
      } = (0, fV.F)();
      return (0, SV.jsxs)("li", {
        className: pV()("PolicyListItem", PV ? "Allowed" : "NotAllowed"),
        children: [(0, SV.jsx)(IV.e, {
          name: PV ? "check" : "x"
        }), (0, SV.jsx)("span", {
          children: tV(XV)
        })]
      })
    }

    function jV(VV) {
      let {
        allowed: XV,
        notAllowed: PV
      } = VV;
      return (0, SV.jsxs)("ul", {
        className: "PolicyList",
        children: [XV.map((VV => (0, SV.jsx)(gV, {
          textKey: VV,
          allowed: !0
        }, VV))), PV.map((VV => (0, SV.jsx)(gV, {
          textKey: VV,
          allowed: !1
        }, VV)))]
      })
    }
  },
  6384: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => YV,
      h: () => UV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(87),
      SV = PV(3343),
      gV = PV(1338),
      jV = PV(6366),
      ZV = PV(1596),
      cV = PV(1639),
      bV = PV(1736),
      kV = PV(5895),
      LV = PV(6393),
      TV = PV(1452);

    function wV(VV) {
      return (0, IV.createPortal)((0, TV.jsx)(cV.d, {
        ...VV
      }), document.body)
    }
    const nV = SV.z.map((VV => `worldBuilder:publishingPolicy_${VV}`)),
      eV = Object.keys(SV.D).map((VV => `worldBuilder:publishingPolicy_${VV}`));

    function sV(VV) {
      let {
        onScrolledToEnd: XV
      } = VV;
      const PV = (0, tV.useRef)(null),
        {
          after: pV
        } = (0, kV.d)(PV, "y");
      return (0, tV.useEffect)((() => {
        pV || null === XV || void 0 === XV || XV()
      }), [pV, XV]), (0, TV.jsx)("div", {
        ref: PV,
        className: fV()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: pV
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, TV.jsx)(LV.d, {
          allowed: nV,
          notAllowed: eV
        })
      })
    }

    function YV(VV) {
      let {
        onAnswer: XV
      } = VV;
      const [PV, pV] = (0, tV.useState)(!1), [fV, IV] = (0, tV.useState)(!1), SV = (0, tV.useCallback)((() => {
        IV(!0)
      }), []);
      return (0, TV.jsx)(wV, {
        close: () => {
          XV(!1)
        },
        disableExitButton: !0,
        body: (0, TV.jsxs)(cV.i, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !PV,
            onClick: () => {
              XV(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              XV(!1)
            }
          },
          children: [(0, TV.jsx)(sV, {
            onScrolledToEnd: SV
          }), (0, TV.jsx)(jV.h, {
            className: "PublishingPolicyAgree",
            label: fV ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !fV,
            onLabelClick: () => {
              pV(!PV)
            },
            children: (0, TV.jsx)(jV.d, {
              checked: PV,
              setChecked: pV,
              disabled: !fV
            })
          })]
        })
      })
    }

    function UV() {
      const {
        t: VV
      } = (0, gV.F)(), [XV, PV] = (0, tV.useState)(!1);
      return (0, TV.jsxs)(TV.Fragment, {
        children: [(0, TV.jsxs)(bV.N, {
          className: "PublishingPolicyLink",
          onClick: () => {
            PV(!0)
          },
          children: [(0, TV.jsx)(ZV.e, {
            name: "shield-halved"
          }), " ", VV("worldBuilder:publishingPolicy")]
        }), XV && (0, TV.jsx)(wV, {
          close: () => {
            PV(!1)
          },
          body: (0, TV.jsx)(cV.i, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, TV.jsx)(sV, {})
          })
        })]
      })
    }
  },
  6362: (VV, XV, PV) => {
    PV.d(XV, {
      g: () => cX,
      b: () => ZX,
      c: () => jX,
      h: () => bX
    });
    var tV = PV(70),
      pV = PV(1634),
      fV = PV(1736),
      IV = PV(1982),
      SV = PV(1338),
      gV = PV(1593),
      jV = PV(1646),
      ZV = PV(1596),
      cV = PV(1379),
      bV = PV(1250),
      kV = PV.n(bV),
      LV = PV(396),
      TV = PV(5944),
      wV = PV(1400),
      nV = PV(6366),
      eV = PV(4935),
      sV = PV(6374),
      YV = PV(1452);

    function UV(VV) {
      let {
        icon: XV,
        title: PV,
        disabled: tV,
        children: pV
      } = VV;
      return (0, YV.jsxs)("div", {
        className: kV()("ManageCard", {
          ManageCardDisabled: tV
        }),
        children: [(0, YV.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, YV.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, YV.jsx)(ZV.e, {
              name: XV
            })
          }), (0, YV.jsx)("div", {
            children: (0, YV.jsx)("h2", {
              className: "ManageCardTitle",
              children: PV
            })
          })]
        }), (0, YV.jsxs)("div", {
          className: "ManageCardBody",
          children: [pV, tV && (0, YV.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function CV(VV) {
      let {
        label: XV,
        caption: PV,
        children: tV
      } = VV;
      return (0, YV.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, YV.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: XV
        }), tV, PV && (0, YV.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: PV
        })]
      })
    }

    function lV(VV) {
      let {
        label: XV,
        caption: PV,
        disabled: tV,
        children: pV
      } = VV;
      return (0, YV.jsxs)("div", {
        className: kV()("ManageField", {
          ManageFieldDisabled: tV
        }),
        children: [(0, YV.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, YV.jsx)("div", {
            className: "ManageFieldLabel",
            children: XV
          }), (0, YV.jsx)("div", {
            className: "ManageFieldCaption",
            children: PV
          })]
        }), (0, YV.jsx)("div", {
          className: "ManageFieldControl",
          children: pV
        })]
      })
    }

    function EV(VV) {
      var XV, PV;
      let {
        schematicData: tV,
        updateSchematicData: pV,
        publishFormEnabled: fV,
        formEnabled: IV
      } = VV;
      const {
        t: gV
      } = (0, SV.F)(), jV = !fV, ZV = {
        tpRequests: {
          isEnabled: () => !tV.disableTpRequests,
          bC: VV => pV("disableTpRequests", !VV)
        },
        spawnProtection: {
          isEnabled: () => !tV.disableSpawnProtection,
          bC: VV => pV("disableSpawnProtection", !VV)
        },
        spawnReset: {
          isEnabled: () => !!tV.enableSpawnReset,
          bC: VV => pV("enableSpawnReset", VV)
        },
        smpMarketplace: {
          isEnabled: () => !!tV.enableSmpMarketplace,
          bC: VV => pV("enableSmpMarketplace", VV)
        },
        survivalGuns: {
          isEnabled: () => !!tV.enableSurvivalGuns,
          bC: VV => pV("enableSurvivalGuns", VV)
        },
        fallDamage: {
          isEnabled: () => !tV.disableFallDamage,
          bC: VV => pV("disableFallDamage", !VV)
        },
        dayNight: {
          isEnabled: () => !!tV.enableDayNight,
          bC: VV => pV("enableDayNight", VV)
        }
      };
      return (0, YV.jsxs)(YV.Fragment, {
        children: [!1 === tV.schematicContainsSpawnBlock && (0, YV.jsx)("div", {
          className: "ManageWarningBanner",
          children: gV("worldBuilder:mustContainSpawnBlock")
        }), (0, YV.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, YV.jsxs)(UV, {
            icon: "globe",
            title: gV("worldBuilder:worldRulesSection"),
            disabled: !IV,
            children: [(0, YV.jsx)(lV, {
              label: gV("classic:defaultGamemode"),
              caption: gV("classic:defaultGamemodeDescription"),
              disabled: jV,
              children: (0, YV.jsx)(eV.c, {
                controlClassName: "ManageDropdown",
                options: TV.H.map((VV => ({
                  value: VV,
                  label: LV.s[VV]
                }))),
                value: tV.defaultGamemode,
                onChange: VV => pV("defaultGamemode", VV.value)
              })
            }), (0, YV.jsx)(lV, {
              label: gV("classic:voidDeathHeight"),
              caption: gV("classic:voidDeathHeightDescription"),
              disabled: jV,
              children: (0, YV.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, YV.jsx)("input", {
                  type: "number",
                  max: wV.L,
                  value: null !== (XV = tV.voidDeathHeight) && void 0 !== XV ? XV : "",
                  onChange: VV => {
                    const XV = parseInt(VV.target.value);
                    pV("voidDeathHeight", XV)
                  }
                }), (0, YV.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: gV("worldBuilder:blocksUnit")
                })]
              })
            }), (0, YV.jsx)(lV, {
              label: gV("classic:worldBorder"),
              caption: gV("classic:worldBorderDescription"),
              disabled: jV,
              children: (0, YV.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, YV.jsx)("input", {
                  type: "number",
                  min: wV.Q,
                  max: wV.M,
                  placeholder: gV("worldBuilder:noWorldBorderLimit"),
                  value: null !== (PV = tV.worldBorder) && void 0 !== PV ? PV : "",
                  onChange: VV => {
                    const XV = parseInt(VV.target.value);
                    pV("worldBorder", isNaN(XV) ? null : XV)
                  }
                }), (0, YV.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: gV("worldBuilder:blocksUnit")
                })]
              })
            }), (0, YV.jsx)(lV, {
              label: gV("classic:disableMobs"),
              caption: gV("classic:disableMobsDescription"),
              disabled: jV,
              children: (0, YV.jsx)(nV.l, {
                checked: tV.disableMobs,
                setChecked: VV => pV("disableMobs", VV),
                disabled: jV
              })
            })]
          }), (0, YV.jsxs)(UV, {
            icon: "user-group",
            title: gV("worldBuilder:playerAndLobbySection"),
            disabled: !IV,
            children: [(0, YV.jsx)(lV, {
              label: gV("classic:disableKeepInventory"),
              caption: gV("classic:disableKeepInventoryDescription"),
              disabled: jV,
              children: (0, YV.jsx)(nV.l, {
                checked: tV.disableKeepInventory,
                setChecked: VV => pV("disableKeepInventory", VV),
                disabled: jV
              })
            }), (0, YV.jsx)(lV, {
              label: gV("classic:persistInventory"),
              caption: gV("classic:persistInventoryDescription"),
              disabled: jV,
              children: (0, YV.jsx)(eV.c, {
                controlClassName: "ManageDropdown",
                options: TV.q.map((VV => ({
                  value: VV,
                  label: LV.i[VV]
                }))),
                value: tV.persistInventory,
                onChange: VV => pV("persistInventory", VV.value)
              })
            }), (0, YV.jsx)(lV, {
              label: gV("classic:persistWorld"),
              caption: gV("classic:persistWorldDescription"),
              disabled: jV,
              children: (0, YV.jsx)(nV.l, {
                checked: tV.persistWorld,
                setChecked: VV => pV("persistWorld", VV),
                disabled: jV
              })
            }), (0, YV.jsx)(lV, {
              label: gV("classic:disableLobbySpawn"),
              caption: gV("classic:disableLobbySpawnDescription"),
              disabled: jV,
              children: (0, YV.jsx)(nV.l, {
                checked: tV.disableLobbySpawn,
                setChecked: VV => pV("disableLobbySpawn", VV),
                disabled: jV
              })
            }), (0, YV.jsx)(lV, {
              label: gV("classic:hideLobbyCode"),
              caption: gV("classic:hideLobbyCodeDescription"),
              disabled: jV,
              children: (0, YV.jsx)(nV.l, {
                checked: tV.hideLobbyCode,
                setChecked: VV => pV("hideLobbyCode", VV),
                disabled: jV
              })
            })]
          })]
        }), (0, YV.jsx)(UV, {
          icon: "layer-group",
          title: gV("worldBuilder:pluginsSection"),
          disabled: !IV,
          children: (0, YV.jsx)(sV.c, {
            callbacks: ZV,
            disabled: jV,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var OV = PV(6378),
      FV = PV(1884),
      KV = PV(1786),
      rV = PV(2609),
      WV = PV(1270),
      dV = PV(6345),
      aV = PV(6401),
      iV = PV(1740),
      zV = PV(6396),
      uV = PV(6393);
    const vV = 50,
      DV = .3;
    async function BV(VV) {
      const XV = await
      function(VV) {
        return new Promise(((XV, PV) => {
          const tV = new FileReader;
          tV.onload = () => XV(tV.result), tV.onerror = PV, tV.readAsDataURL(VV)
        }))
      }(VV), PV = await
      function(VV) {
        return new Promise(((XV, PV) => {
          const tV = new Image;
          tV.onload = () => XV(tV), tV.onerror = () => PV(new Error("Failed to load image")), tV.src = VV
        }))
      }(XV);
      if (PV.naturalHeight > PV.naturalWidth) throw new QV;
      const tV = 1024 * vV,
        {
          dataUrl: pV,
          finalQuality: fV
        } = function(VV, XV) {
          const PV = document.createElement("canvas");
          PV.width = VV.naturalWidth, PV.height = VV.naturalHeight, PV.getContext("2d").drawImage(VV, 0, 0);
          let tV = .92,
            pV = PV.toDataURL("image/jpeg", tV);
          for (; .75 * pV.length > XV && tV > .05;) tV -= .05, pV = PV.toDataURL("image/jpeg", tV);
          return {
            dataUrl: pV,
            finalQuality: tV
          }
        }(PV, tV);
      if (Math.ceil(.75 * pV.length) > tV) throw new oV;
      return {
        base64Jpg: pV,
        heavilyCompressed: fV < DV
      }
    }
    class QV extends Error {}
    class oV extends Error {}

    function hV(VV) {
      var XV;
      let {
        schematicId: PV,
        hasReadUploadPolicy: pV,
        onPolicyValidationError: gV,
        onThumbnailReady: jV
      } = VV;
      const {
        t: bV
      } = (0, SV.F)(), [LV, TV] = (0, tV.useState)(null), [wV, nV] = (0, tV.useState)(""), [eV, sV] = (0, tV.useState)(""), [UV, CV] = (0, tV.useState)(!0), [lV, EV] = (0, tV.useState)(!1), OV = (0, tV.useRef)(!1), [FV, KV] = (0, tV.useState)(null), [rV, WV] = (0, tV.useState)(!1), [dV, iV] = (0, tV.useState)(!1), zV = (0, tV.useRef)(0), {
        getRootProps: uV,
        getInputProps: vV,
        isDragActive: DV
      } = (0, aV.b)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async VV => {
          if (0 === VV.length) return;
          const XV = VV[0],
            PV = ++zV.current;
          KV(null), WV(!1), TV(null), nV(XV.name);
          try {
            const VV = await BV(XV);
            if (PV !== zV.current) return;
            TV(VV), WV(VV.heavilyCompressed)
          } catch (tV) {
            if (PV !== zV.current) return;
            KV(bV(tV instanceof QV ? "thumbnail:portraitImagesNotAllowed" : tV instanceof oV ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), hV = wV.length <= 30 ? wV : `${wV.slice(0,27)}...`, qV = null !== (XV = null === LV || void 0 === LV ? void 0 : LV.base64Jpg) && void 0 !== XV ? XV : null, GV = eV.trim(), JV = GV.length >= cV.j && GV.length <= cV.h, NV = dV && !LV && !FV, RV = dV && !JV;
      return (0, YV.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, YV.jsxs)("div", {
          ...uV({
            className: kV()("ThumbnailUploadDropzone", {
              ActiveDrag: DV,
              ValidationError: NV
            })
          }),
          children: [(0, YV.jsx)("input", {
            ...vV()
          }), !DV && qV ? (0, YV.jsxs)(YV.Fragment, {
            children: [(0, YV.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, YV.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, YV.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, YV.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, YV.jsx)("img", {
                    src: qV,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, YV.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, YV.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, YV.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, YV.jsx)("img", {
                    src: qV,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, YV.jsxs)("div", {
              children: [(0, YV.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: hV
              }), (0, YV.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: bV("thumbnail:preview")
              })]
            })]
          }) : (0, YV.jsxs)(YV.Fragment, {
            children: [(0, YV.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, YV.jsx)(ZV.e, {
                name: "image"
              })
            }), (0, YV.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: bV("thumbnail:dragImageHere")
            })]
          })]
        }), NV && (0, YV.jsx)("div", {
          className: "ThumbnailUploadError",
          children: bV("thumbnail:imageRequired")
        }), (0, YV.jsx)(IV.c, {
          className: kV()("ThumbnailUploadNameInput", {
            ValidationError: RV
          }),
          placeholderText: bV("thumbnail:thumbnailName"),
          defaultValue: eV,
          onValueChange: VV => {
            sV(VV)
          },
          maxLength: cV.h
        }), RV && (0, YV.jsx)("div", {
          className: "ThumbnailUploadError",
          children: bV("thumbnail:nameRequired", {
            min: cV.j,
            max: cV.h
          })
        }), (0, YV.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, YV.jsx)("input", {
            type: "checkbox",
            checked: UV,
            onChange: VV => {
              CV(VV.target.checked)
            }
          }), bV("thumbnail:setAsThumbnailOnceApproved")]
        }), rV && (0, YV.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: bV("thumbnail:heavyCompressionWarning")
        }), FV && (0, YV.jsx)("div", {
          className: "ThumbnailUploadError",
          children: FV
        }), (0, YV.jsx)(fV.k, {
          disabled: lV,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (iV(!0), !OV.current && LV && JV && pV) {
              OV.current = !0, EV(!0), KV(null);
              try {
                await jV(LV.base64Jpg, GV, UV ? PV : null)
              } catch (VV) {
                KV(VV.errorMessageForUser ? bV(VV.errorMessageForUser, VV.errorMessageTranslationParams) : bV("thumbnail:failedToUploadImage"))
              } finally {
                OV.current = !1, EV(!1)
              }
            } else pV || gV()
          },
          children: bV(lV ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const qV = 2e3;

    function GV(VV) {
      let {
        schematicId: XV,
        ownedThumbnailCount: PV,
        onClose: pV,
        onThumbnailReady: fV
      } = VV;
      const {
        t: IV
      } = (0, SV.F)(), {
        userContext: jV
      } = (0, WV.d)(), [bV, LV] = (0, tV.useState)(!1), [TV, wV] = (0, tV.useState)(!1), [nV, eV] = (0, tV.useState)(!1), sV = (0, tV.useRef)(), {
        loading: UV,
        eligibility: CV
      } = (0, zV.d)(), lV = (0, zV.e)();
      (0, tV.useEffect)((() => () => {
        clearTimeout(sV.current)
      }), []);
      const EV = [];
      jV.isLoggedIn() || EV.push(IV("thumbnail:mustBeLoggedInToUpload")), PV >= cV.P && EV.push(IV("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: cV.P
      }));
      const OV = null === CV || void 0 === CV ? void 0 : CV.thumbnailUploadWait;
      if (OV && EV.push(lV("accountAge" === OV.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", OV.until)), !bV && EV.length > 0) return (0, YV.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, YV.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: IV("thumbnail:cannotUploadThumbnail")
        }), EV.map((VV => (0, YV.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, YV.jsx)(ZV.e, {
            name: "triangle-exclamation"
          }), (0, YV.jsx)("span", {
            children: VV
          })]
        }, VV)))]
      });
      if (UV) return (0, YV.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, YV.jsx)(gV.d, {})
      });
      return (0, YV.jsxs)("div", {
        className: kV()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: bV
        }),
        children: [bV && (0, YV.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, YV.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, YV.jsx)(ZV.e, {
              name: "check"
            }), (0, YV.jsx)(iV.b, {})]
          }), (0, YV.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: IV("thumbnail:thumbnailUploaded")
          })]
        }), (0, YV.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: IV("thumbnail:uploadThumbnail")
        }), (0, YV.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, YV.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, YV.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: IV("thumbnail:chooseImage", {
                maxSizeKb: vV
              })
            }), (0, YV.jsx)(hV, {
              schematicId: XV,
              hasReadUploadPolicy: TV,
              onPolicyValidationError: () => {
                eV(!0)
              },
              onThumbnailReady: async (VV, XV, PV) => {
                await fV(VV, XV, PV), LV(!0), sV.current = setTimeout(pV, qV)
              }
            })]
          }), (0, YV.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, YV.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: IV("thumbnail:uploadPolicy")
            }), (0, YV.jsx)(uV.d, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, YV.jsxs)("label", {
              className: kV()("ThumbnailUploadCheckbox Policy", {
                ValidationError: nV && !TV
              }),
              children: [(0, YV.jsx)("input", {
                type: "checkbox",
                checked: TV,
                onChange: VV => {
                  wV(VV.target.checked)
                }
              }), IV("thumbnail:agreeToUploadPolicy")]
            }), nV && !TV && (0, YV.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: IV("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function JV(VV) {
      let {
        imageUrl: XV,
        thumbnailName: PV,
        onClose: tV
      } = VV;
      const {
        t: pV
      } = (0, SV.F)();
      return (0, YV.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, YV.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: pV("thumbnail:deleteThumbnail")
        }), (0, YV.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== XV && (0, YV.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: XV,
            alt: PV
          }), (0, YV.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: PV
          })]
        }), (0, YV.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: pV("thumbnail:deleteThumbnailConfirmation")
        }), (0, YV.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, YV.jsxs)(fV.I, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => tV(!0),
            children: [(0, YV.jsx)(ZV.e, {
              name: "trash-can"
            }), " ", pV("general:delete")]
          }), (0, YV.jsx)(fV.e, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => tV(!1),
            children: pV("general:cancel")
          })]
        })]
      })
    }
    var NV = PV(230);
    const RV = ["thumbnail:policyFollowGuidelines"],
      MV = {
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
          policyRows: RV,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: RV,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: RV,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function AV(VV) {
      let {
        rejectedThumbnails: XV,
        isAcknowledging: PV,
        onAcknowledge: tV
      } = VV;
      const {
        t: pV
      } = (0, SV.F)();
      return (0, YV.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, YV.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: pV("thumbnail:rejectedByModerators")
        }), XV.map((VV => (0, YV.jsx)(yV, {
          rejected: VV
        }, VV.thumbnail.id))), (0, YV.jsx)(fV.k, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: tV,
          disabled: PV,
          children: PV ? (0, YV.jsx)(gV.d, {}) : pV("thumbnail:gotIt")
        })]
      })
    }

    function yV(VV) {
      var XV;
      let {
        rejected: {
          thumbnail: PV,
          rejection: tV
        }
      } = VV;
      const {
        t: pV
      } = (0, SV.F)(), fV = null !== (XV = (0, NV.b)(MV, tV.policyId)) && void 0 !== XV ? XV : MV["custom-game-bad-thumbnail"], IV = new Date(tV.at).toLocaleDateString();
      return (0, YV.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, YV.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== PV.preview && (0, YV.jsx)("img", {
            src: PV.preview,
            alt: PV.name
          }), null === PV.preview && (0, YV.jsx)(ZV.e, {
            name: "image-slash"
          })]
        }), (0, YV.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, YV.jsx)("div", {
            className: "RejectedThumbnailName",
            children: PV.name
          }), (0, YV.jsx)("div", {
            children: null !== tV.gameName ? pV("thumbnail:rejectedGameAndDate", {
              game: tV.gameName,
              date: IV
            }) : IV
          }), null !== tV.reason && (0, YV.jsx)("div", {
            children: pV("creatorModeration:moderatorNote", {
              reason: tV.reason
            })
          }), fV.policyRows.length > 0 && (0, YV.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: fV.policyRows.map((VV => (0, YV.jsxs)("li", {
              children: [(0, YV.jsx)(ZV.e, {
                name: "x"
              }), (0, YV.jsx)("span", {
                children: pV(VV)
              })]
            }, VV)))
          }), (0, YV.jsxs)("div", {
            children: [null !== fV.example && null === tV.reason && `${pV(fV.example)} `, pV(fV.fix)]
          })]
        })]
      })
    }
    var xV = PV(1351);

    function HV(VV) {
      return null !== VV.preview ? VV.preview : VV.approved ? `${xV.clientSideServerUrls.s3Url}/${(0,FV.g)(VV.id)}` : null
    }

    function mV(VV) {
      return null !== VV.pendingKey ? {
        pendingKey: VV.pendingKey
      } : {
        thumbnailId: VV.id
      }
    }

    function VX(VV) {
      var XV, PV;
      let {
        schematicData: IV,
        updateSchematicData: jV,
        publishFormEnabled: cV,
        onClose: bV
      } = VV;
      const {
        t: LV
      } = (0, SV.F)(), {
        userContext: TV,
        isUserContextUpdating: wV
      } = (0, WV.d)(), nV = (0, rV.b)(), [eV, sV] = (0, tV.useState)([]), [UV, CV] = (0, tV.useState)([]), [lV, EV] = (0, tV.useState)(!0), [OV, FV] = (0, tV.useState)(!1), [aV, iV] = (0, tV.useState)(null !== (XV = IV.customThumbnailId) && void 0 !== XV ? XV : null), [zV, uV] = (0, tV.useState)(null), vV = (0, tV.useRef)(null !== (PV = IV.customThumbnailId) && void 0 !== PV ? PV : null), DV = (0, tV.useRef)(0), BV = (0, tV.useRef)(null), QV = (0, tV.useRef)(null), oV = (0, tV.useRef)(null), hV = (0, tV.useRef)(!1);

      function qV(VV, XV) {
        oV.current && (clearTimeout(oV.current), oV.current = null), uV(VV), null !== VV && XV && (oV.current = setTimeout((() => {
          uV(null), oV.current = null
        }), 5e3))
      }(0, tV.useEffect)((() => () => {
        clearTimeout(QV.current), clearTimeout(oV.current)
      }), []);
      const NV = (0, tV.useCallback)((() => {
        EV(!0), KV.e.getOwnedThumbnails(TV).then((VV => {
          const XV = [],
            PV = [];
          for (const tV of VV.thumbnails) tV.rejection ? XV.push({
            thumbnail: tV,
            rejection: tV.rejection
          }) : PV.push(tV);
          XV.sort(((VV, XV) => XV.rejection.at - VV.rejection.at)), PV.sort(((VV, XV) => {
            const PV = VV.approved ? 1 : 0,
              tV = (XV.approved ? 1 : 0) - PV;
            return 0 !== tV ? tV : XV.lastUpdatedAt - VV.lastUpdatedAt
          })), CV(XV), sV(PV)
        })).catch((VV => {
          console.error("Failed to fetch thumbnails:", VV)
        })).finally((() => {
          EV(!1)
        }))
      }), [TV]);
      async function RV(VV, XV, PV) {
        return KV.e.uploadSchematicThumbnail(TV, VV, XV, PV).then((() => {
          qV({
            text: LV("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), NV()
        }))
      }

      function MV() {
        DV.current = Date.now(), QV.current = null;
        const VV = BV.current;
        BV.current = null, qV({
          text: LV("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), KV.e.setSchematicThumbnail(TV, IV.schematicId, VV).then((() => {
          nV.current && (qV({
            text: LV("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), vV.current = VV, jV("customThumbnailId", VV), jV("customThumbnailBlurhash", void 0), jV("customThumbnailVariants", void 0))
        })).catch((VV => {
          nV.current && (qV({
            text: VV.errorMessageForUser ? LV(VV.errorMessageForUser, VV.errorMessageTranslationParams) : LV("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), iV(vV.current))
        }))
      }

      function yV(VV) {
        iV(VV), BV.current = VV;
        const XV = Date.now() - DV.current;
        XV >= 1e3 ? MV() : (qV({
          text: LV("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), QV.current || (QV.current = setTimeout((() => {
          MV()
        }), 1e3 - XV)))
      }
      return (0, tV.useEffect)((() => {
        !1 === wV && NV()
      }), [wV, NV]), (0, YV.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, YV.jsxs)("div", {
          className: "SectionTitle",
          children: [LV("thumbnail:gameThumbnail"), zV && (0, YV.jsx)("span", {
            className: kV()("ThumbnailActionMsg", `ThumbnailActionMsg--${zV.type}`),
            children: zV.text
          })]
        }), (0, YV.jsxs)("div", {
          className: "SectionBody",
          children: [UV.length > 0 && (0, YV.jsx)(AV, {
            rejectedThumbnails: UV,
            isAcknowledging: OV,
            onAcknowledge: async function() {
              FV(!0);
              const VV = await Promise.allSettled(UV.map((VV => {
                let {
                  thumbnail: XV
                } = VV;
                return KV.e.deleteSchematicThumbnail(TV, mV(XV))
              })));
              if (!nV.current) return;
              FV(!1);
              const XV = VV.filter((VV => "rejected" === VV.status));
              XV.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", XV), qV({
                text: LV("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), NV()
            }
          }), (0, YV.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, YV.jsxs)("div", {
              className: kV()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === aV
              }),
              onClick: () => yV(null),
              children: [(0, YV.jsx)(dV.d, {
                game: {
                  schematicId: IV.schematicId,
                  imageBlurhash: IV.imageBlurhash
                }
              }), (0, YV.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: LV("general:default")
              })]
            }), lV && (0, YV.jsx)(gV.d, {}), eV.map((VV => {
              var XV;
              const PV = HV(VV);
              return (0, YV.jsxs)("div", {
                className: kV()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: VV.approved && aV === VV.id,
                  ThumbnailGridItemPending: !VV.approved
                }),
                onClick: () => {
                  VV.approved && yV(VV.id)
                },
                children: [null !== PV && (0, YV.jsx)("img", {
                  src: PV,
                  alt: VV.name
                }), (0, YV.jsx)(fV.I, {
                  className: "ThumbnailDeleteButton",
                  onClick: XV => async function(VV, XV) {
                    VV.stopPropagation();
                    const PV = await pV.NotificationProvider.showCustomPopup({
                        body: VV => (0, YV.jsx)(JV, {
                          imageUrl: HV(XV),
                          thumbnailName: XV.name,
                          onClose: XV => {
                            XV && (hV.current = !0), VV()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: bV
                      }).getResult(),
                      tV = hV.current;
                    hV.current = !1, tV && !0 === PV && (nV.current && qV({
                      text: LV("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), KV.e.deleteSchematicThumbnail(TV, mV(XV)).then((() => {
                      nV.current && (qV({
                        text: LV("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== XV.id && vV.current === XV.id && yV(null), NV())
                    })).catch((VV => {
                      nV.current && qV({
                        text: VV.errorMessageForUser ? LV(VV.errorMessageForUser, VV.errorMessageTranslationParams) : LV("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(XV, VV),
                  children: (0, YV.jsx)(ZV.e, {
                    name: "trash-can"
                  })
                }), VV.approved && (0, YV.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: VV.name
                }), !VV.approved && (0, YV.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, YV.jsx)(ZV.e, {
                    name: "hourglass-clock"
                  })
                }), !VV.approved && (0, YV.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [VV.name, (0, YV.jsx)("br", {}), LV("thumbnail:pendingApproval")]
                })]
              }, null !== (XV = VV.id) && void 0 !== XV ? XV : VV.pendingKey)
            })), (0, YV.jsxs)("div", {
              className: kV()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !cV
              }),
              onClick: () => {
                cV && function(VV) {
                  let {
                    schematicId: XV,
                    ownedThumbnailCount: PV,
                    onThumbnailReady: tV,
                    onClose: fV
                  } = VV;
                  pV.NotificationProvider.showCustomPopup({
                    body: VV => (0, YV.jsx)(GV, {
                      schematicId: XV,
                      ownedThumbnailCount: PV,
                      onClose: VV,
                      onThumbnailReady: tV
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: fV,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: IV.schematicId,
                  ownedThumbnailCount: eV.length,
                  onThumbnailReady: RV,
                  onClose: bV
                })
              },
              children: [(0, YV.jsx)(ZV.e, {
                name: "plus"
              }), (0, YV.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: LV("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var XX = PV(2637),
      PX = PV(6433),
      tX = PV(6438),
      pX = PV(6472);

    function fX(VV) {
      let {
        schematicData: XV,
        setTexturePack: PV,
        initializeTexturePack: pV,
        publishFormEnabled: fV
      } = VV;
      const {
        t: IV
      } = (0, SV.F)(), [gV, jV] = (0, tV.useState)(null), [ZV, cV] = (0, tV.useState)(null), [bV, LV] = (0, tV.useState)(!1), TV = (0, rV.b)(), wV = fV && !bV, nV = XV.customTexturePackKey;

      function eV(VV) {
        var XV;
        jV(VV.metaData.id), cV(null !== (XV = VV.metaData.fromFolderName) && void 0 !== XV ? XV : null), (VV.metaData.id !== XX.o.CUSTOM || VV.metaData.fromFolderName) && PV(VV)
      }
      return (0, tV.useEffect)((() => {
        nV && (LV(!0), (0, PX.c)(nV).then((VV => {
          var XV;
          TV.current && (VV ? (jV(VV.metaData.id), cV(null !== (XV = VV.metaData.fromFolderName) && void 0 !== XV ? XV : null), pV(VV)) : console.error(`No texture pack at ${nV}`))
        })).catch((VV => {
          console.error("Error fetching texture pack: ", VV)
        })).finally((() => {
          LV(!1)
        })))
      }), [nV, pV, TV]), (0, YV.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, YV.jsx)("div", {
          className: "SectionTitle",
          children: IV("customTexturePack:customTexturePack")
        }), (0, YV.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, YV.jsx)("div", {
            className: kV()("TexturePack", {
              Selected: null === gV && !bV,
              Disabled: !wV
            }),
            onClick: () => {
              wV && (jV(null), PV(null), cV(null))
            },
            children: (0, YV.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(XX.o).map((VV => (0, YV.jsx)(tX.f, {
            id: VV,
            isSelected: VV === gV,
            setSelected: eV,
            disabled: !wV
          }, VV)))]
        }), gV === XX.o.CUSTOM && (0, YV.jsx)(pX.b, {
          folderName: ZV,
          onTexturePackUpdated: eV,
          disabled: !wV,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var IX = PV(6495);

    function SX(VV) {
      var XV;
      let {
        gameCategory: PV,
        setGameCategory: tV,
        disabled: pV
      } = VV;
      const IV = null !== (XV = (0, LV.fb)(PV)) && void 0 !== XV ? XV : "other";
      return (0, YV.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, YV.jsx)(nV.h, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: pV,
          children: (0, YV.jsx)(eV.c, {
            options: LV.V.map((VV => ({
              value: VV,
              label: LV.T[VV]
            }))),
            value: IV,
            onChange: VV => {
              VV.value !== IV && tV(LV.O[VV.value][0])
            }
          })
        }), (0, YV.jsx)(nV.h, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: pV,
          children: (0, YV.jsx)("div", {
            className: "GameCategoryOptions",
            children: LV.O[IV].map((VV => (0, YV.jsx)(fV.N, {
              active: VV === PV,
              onClick: () => {
                tV(VV)
              },
              children: (0, LV.eb)(VV)
            }, VV)))
          })
        })]
      })
    }
    var gX = PV(6384);

    function jX(VV) {
      let {
        editor: XV,
        onClose: PV
      } = VV;
      const {
        t: tV
      } = (0, SV.F)(), {
        schematicData: pV,
        updateSchematicData: fV,
        publishFormEnabled: gV,
        formEnabled: jV
      } = XV;
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsxs)(UV, {
          icon: "pen-to-square",
          title: tV("worldBuilder:basicsSection"),
          disabled: !jV,
          children: [(0, YV.jsx)(CV, {
            label: tV("general:name"),
            caption: tV("worldBuilder:schematicNameTagsHint"),
            children: (0, YV.jsx)(IV.c, {
              className: "SchematicPageName",
              defaultValue: pV.name,
              onValueChange: VV => fV("name", VV),
              placeholderText: tV("worldBuilder:schematicNamePlaceholder"),
              maxLength: cV.jb
            })
          }), (0, YV.jsx)(CV, {
            label: tV("general:description"),
            children: (0, YV.jsx)(IV.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: pV.description,
              onValueChange: VV => fV("description", VV),
              placeholderText: tV("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: cV.hb
            })
          }), (0, YV.jsx)(SX, {
            gameCategory: pV.gameCategory,
            setGameCategory: VV => fV("gameCategory", VV),
            disabled: !gV
          }), !0 === pV.gamePublished && (0, YV.jsx)(VX, {
            schematicData: pV,
            updateSchematicData: fV,
            publishFormEnabled: gV,
            onClose: function() {
              null === PV || void 0 === PV || PV()
            }
          }), (0, YV.jsx)(gX.h, {})]
        }), (0, YV.jsx)(EV, {
          schematicData: pV,
          updateSchematicData: fV,
          publishFormEnabled: gV,
          formEnabled: jV
        }), !0 === pV.gamePublished && (0, YV.jsx)(UV, {
          icon: "palette",
          title: tV("worldBuilder:texturePackSection"),
          disabled: !jV,
          children: (0, YV.jsx)(fX, {
            schematicData: pV,
            setTexturePack: XV.setTexturePack,
            initializeTexturePack: XV.initializeTexturePack,
            publishFormEnabled: gV
          })
        })]
      })
    }

    function ZX(VV) {
      let {
        editor: XV
      } = VV;
      const {
        t: PV
      } = (0, SV.F)(), {
        schematicData: tV,
        formEnabled: pV,
        hasUnsavedChanges: IV,
        publishSuspendedUntil: cV
      } = XV, bV = (0, zV.g)(), kV = !0 === tV.gamePublished ? cV : null, LV = pV && IV && null === kV;
      return (0, YV.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== kV && (0, YV.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: bV(kV)
        }), pV && IV && null === kV && (0, YV.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, YV.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), PV("worldBuilder:unsavedChanges")]
        }), (0, YV.jsx)(jV.h, {
          tooltipInner: (0, YV.jsx)("div", {
            className: "SaveButtonTooltip",
            children: PV(pV && !IV ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, YV.jsxs)(fV.d, {
            className: "SaveChangesButton",
            onClick: () => XV.saveSchematic(tV.gamePublished),
            disabled: !LV,
            children: [(0, YV.jsxs)("span", {
              className: pV ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, YV.jsx)(ZV.e, {
                name: "wrench"
              }), " ", PV("worldBuilder:saveChanges")]
            }), !pV && (0, YV.jsx)(gV.d, {})]
          })
        })]
      })
    }

    function cX(VV) {
      let {
        schematic: XV,
        onSchematicUpdate: PV,
        onClose: pV,
        inSourceWorld: IV,
        presetGameCategory: gV
      } = VV;
      const {
        t: jV
      } = (0, SV.F)();

      function ZV() {
        null === pV || void 0 === pV || pV()
      }
      const cV = (0, IX.b)(XV, {
        onNavigateAway: ZV,
        inSourceWorld: IV,
        presetGameCategory: gV
      });
      return (0, tV.useEffect)((() => {
        null === PV || void 0 === PV || PV(cV.schematicData)
      }), [cV.schematicData, PV]), (0, YV.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, YV.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, YV.jsx)(fV.c, {
            onClick: ZV,
            children: jV("worldBuilder:back")
          }), (0, YV.jsx)(UV, {
            icon: "rocket-launch",
            title: jV("worldBuilder:actionsSection"),
            disabled: !cV.formEnabled,
            children: (0, YV.jsx)(OV.d, {
              editor: cV
            })
          }), (0, YV.jsx)(jX, {
            editor: cV,
            onClose: ZV
          })]
        }), (0, YV.jsx)(ZX, {
          editor: cV
        })]
      })
    }

    function bX(VV) {
      let {
        schematic: XV,
        onSchematicUpdate: PV,
        onClose: tV,
        inSourceWorld: fV,
        presetGameCategory: IV
      } = VV;
      pV.NotificationProvider.showCustomPopup({
        body: VV => (0, YV.jsx)(cX, {
          schematic: XV,
          onSchematicUpdate: PV,
          onClose: VV,
          inSourceWorld: fV,
          presetGameCategory: IV
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: tV,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6378: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => kV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1338),
      IV = PV(1596),
      SV = PV(1736),
      gV = PV(1646),
      jV = PV(1593),
      ZV = PV(6384),
      cV = PV(6396),
      bV = PV(1452);

    function kV(VV) {
      let {
        editor: XV,
        className: PV,
        publishRefusal: tV = null
      } = VV;
      const {
        t: kV
      } = (0, fV.F)(), {
        schematicData: LV,
        formEnabled: TV,
        publishFormEnabled: wV,
        publishSuspendedUntil: nV
      } = XV, eV = !TV || !wV, sV = (0, cV.g)();
      return (0, bV.jsxs)("div", {
        className: pV()("PublishButtonContainer", PV),
        children: [XV.canEditSourceWorld && (0, bV.jsxs)(SV.d, {
          onClick: XV.editSourceWorld,
          disabled: eV,
          children: [(0, bV.jsx)(IV.e, {
            name: "edit"
          }), " ", kV("worldBuilder:editSourceWorld")]
        }), !LV.gamePublished && (0, bV.jsx)(gV.h, {
          tooltipInner: (0, bV.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== tV && void 0 !== tV ? tV : kV("worldBuilder:publishAsGameDescription")
          }),
          children: (0, bV.jsxs)(SV.k, {
            onClick: () => XV.saveSchematic(!0),
            disabled: eV || null !== tV || null !== nV,
            children: [(0, bV.jsx)(IV.e, {
              name: "rocket-launch"
            }), " ", kV("worldBuilder:publishAsGame"), " ", (0, bV.jsx)(IV.e, {
              name: "info-circle"
            })]
          })
        }), !0 === LV.gamePublished && (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsx)(gV.h, {
            tooltipInner: (0, bV.jsx)("div", {
              className: "PublishButtonTooltip",
              children: kV("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, bV.jsxs)(SV.I, {
              onClick: XV.unpublishSchematic,
              disabled: eV,
              children: [(0, bV.jsx)(IV.e, {
                name: "rocket-launch"
              }), " ", kV("worldBuilder:unpublishAsGame"), " ", (0, bV.jsx)(IV.e, {
                name: "info-circle"
              })]
            })
          }), (0, bV.jsxs)(SV.d, {
            onClick: XV.playGame,
            disabled: eV,
            children: [(0, bV.jsx)(IV.e, {
              name: "joystick"
            }), " ", kV("general:playGame")]
          })]
        }), !TV && (0, bV.jsx)(jV.d, {
          loaderType: "Secondary"
        }), !LV.gamePublished && null !== nV && (0, bV.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: sV(nV)
        }), XV.askingPublishingPolicy && (0, bV.jsx)(ZV.e, {
          onAnswer: XV.answerPublishingPolicy
        })]
      })
    }
  },
  6433: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      d: () => fV
    });
    var tV = PV(1351),
      pV = PV(1786);
    async function fV(VV, XV) {
      try {
        return await pV.e.getGame(VV, XV, !0)
      } catch (PV) {
        if ((0, pV.g)(PV)) throw PV;
        return console.error("Failed to get game, asking again", PV), await pV.e.getGame(VV, XV, !0)
      }
    }
    async function IV(VV) {
      const XV = await fetch(`${tV.clientSideServerUrls.s3Url}/${VV}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === XV.status || 403 === XV.status) return null;
      if (!XV.ok) throw new Error(`Failed to download the texture pack (${XV.status})`);
      return await XV.json()
    }
  },
  6396: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      e: () => gV,
      g: () => jV
    });
    var tV = PV(70),
      pV = PV(1786),
      fV = PV(1338),
      IV = PV(1270);

    function SV() {
      let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: XV
      } = (0, IV.d)(), [PV, fV] = (0, tV.useState)((() => ({
        loading: VV && XV.isLoggedIn(),
        eligibility: null
      })));
      if ((0, tV.useEffect)((() => {
          if (!VV || !XV.isLoggedIn()) return void fV({
            loading: !1,
            eligibility: null
          });
          let PV = !1;
          return pV.e.getCreatorEligibility(XV).then((VV => {
            PV || fV({
              loading: !1,
              eligibility: VV
            })
          })).catch((VV => {
            console.warn("Failed to load creator eligibility", VV), PV || fV({
              loading: !1,
              eligibility: null
            })
          })), () => {
            PV = !0
          }
        }), [XV, VV]), null === PV.eligibility) return PV;
      const SV = Date.now(),
        {
          thumbnailUploadWait: gV,
          publishSuspendedUntil: jV
        } = PV.eligibility;
      return {
        loading: PV.loading,
        eligibility: {
          thumbnailUploadWait: null !== gV && gV.until > SV ? gV : null,
          publishSuspendedUntil: null !== jV && jV > SV ? jV : null
        }
      }
    }

    function gV() {
      const {
        t: VV,
        selectedLanguage: XV
      } = (0, fV.F)();
      return (PV, tV) => VV(PV, {
        date: (0, fV.f)(XV.code, PV, tV, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function jV() {
      const {
        t: VV,
        selectedLanguage: XV
      } = (0, fV.F)();
      return PV => {
        const tV = "worldBuilder:publishSuspended";
        return VV(tV, {
          date: (0, fV.f)(XV.code, tV, PV, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6495: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => sV
    });
    var tV = PV(70),
      pV = PV(1579),
      fV = PV(1232),
      IV = PV(185),
      SV = PV(3343),
      gV = PV(1829),
      jV = PV(24),
      ZV = PV(2298),
      cV = PV(1786),
      bV = PV(5901),
      kV = PV(1634),
      LV = PV(2219),
      TV = PV(1270),
      wV = PV(1799),
      nV = PV(6396);

    function eV(VV, XV) {
      return {
        schematicId: VV.schematicId,
        name: VV.name,
        description: VV.description,
        gamePublished: XV,
        gameCategory: VV.gameCategory,
        defaultGamemode: VV.defaultGamemode,
        voidDeathHeight: VV.voidDeathHeight,
        disableKeepInventory: VV.disableKeepInventory,
        disableTpRequests: VV.disableTpRequests,
        disableLobbySpawn: VV.disableLobbySpawn,
        disableMobs: VV.disableMobs,
        disableSpawnProtection: VV.disableSpawnProtection,
        disableFallDamage: VV.disableFallDamage,
        worldBorder: VV.worldBorder,
        hideLobbyCode: VV.hideLobbyCode,
        enableSmpMarketplace: VV.enableSmpMarketplace,
        enableSurvivalGuns: VV.enableSurvivalGuns,
        enableSpawnReset: VV.enableSpawnReset,
        enableDayNight: VV.enableDayNight,
        persistWorld: VV.persistWorld,
        persistInventory: VV.persistInventory
      }
    }

    function sV(VV) {
      var XV, PV;
      let {
        onNavigateAway: sV,
        inSourceWorld: YV = !1,
        canManage: UV = !0,
        presetGameCategory: CV = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: lV
      } = (0, TV.d)(), EV = (0, wV.useNavigatePreserveSearch)(), [OV, FV] = (0, tV.useState)({
        ...VV,
        gameCategory: null !== CV && void 0 !== CV ? CV : VV.gameCategory
      }), [KV, rV] = (0, tV.useState)("Enter"), [WV, dV] = (0, tV.useState)(void 0), [aV, iV] = (0, tV.useState)(!1), zV = (0, tV.useRef)(eV(VV, VV.gamePublished)), uV = (0, tV.useRef)(void 0), vV = "Enter" === KV, DV = null !== (XV = null === (PV = (0, nV.d)(UV).eligibility) || void 0 === PV ? void 0 : PV.publishSuspendedUntil) && void 0 !== XV ? XV : null, BV = lV.playerHasRank("developer") || lV.playerHasRank("admin") || "Enter" === KV && !1 !== OV.schematicContainsSpawnBlock, QV = void 0 !== WV && WV !== uV.current || JSON.stringify(eV(OV, OV.gamePublished)) !== JSON.stringify(zV.current);

      function oV(VV, XV) {
        FV((PV => ({
          ...PV,
          [VV]: XV
        })))
      }
      const hV = (0, tV.useCallback)((VV => {
        uV.current = VV, dV(VV)
      }), []);

      function qV() {
        return (0, gV.B)((0, fV.t)(OV.schematicId), OV)
      }

      function GV(VV, XV) {
        rV("Loading");
        const PV = eV(OV, VV),
          tV = WV !== uV.current ? WV : void 0;
        cV.e.updateSchematic(lV, PV, tV, XV).then((XV => {
          let {
            customTexturePackKey: tV
          } = XV;
          rV("Success"), oV("customTexturePackKey", tV), zV.current = PV, uV.current = void 0, dV(void 0), !VV || OV.gamePublished || sV || LV.i.showGamePublished(OV.name, qV()), setTimeout((() => {
            oV("gamePublished", VV), rV("Enter")
          }), 1e3)
        })).catch((VV => {
          if (VV instanceof IV.e && VV.errorMessageForUser === SV.G && void 0 === XV) return rV("Enter"), void iV(!0);
          var PV;
          (console.error("Failed to save schematic:", VV), rV("Error"), VV instanceof IV.e && VV.errorMessageForUser) && kV.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: VV.errorMessageForUser,
            textOpts: {
              subtitle: null !== (PV = VV.errorMessageTranslationParams) && void 0 !== PV ? PV : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            rV("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: OV,
        updateSchematicData: oV,
        setTexturePack: dV,
        initializeTexturePack: hV,
        updateState: KV,
        formEnabled: vV,
        publishFormEnabled: BV,
        hasUnsavedChanges: QV,
        publishSuspendedUntil: DV,
        canEditSourceWorld: !YV,
        saveSchematic: GV,
        unpublishSchematic: function() {
          kV.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((VV => {
            !0 === VV && GV(!1)
          }))
        },
        askingPublishingPolicy: aV,
        answerPublishingPolicy: function(VV) {
          iV(!1), VV && GV(!0, SV.K)
        },
        editSourceWorld: function() {
          rV("Loading"), bV.d.getSourceWorld(OV.schematicId).then((VV => {
            ZV.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, jV.j)("other"), EV((0, pV.b)("classic", VV)), null === sV || void 0 === sV || sV()
          })).catch((VV => {
            console.error("Failed to get source world:", VV), rV("Error"), setTimeout((() => {
              rV("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          ZV.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), EV(qV()), null === sV || void 0 === sV || sV()
        }
      }
    }
  },
  6368: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);