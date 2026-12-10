export const id = 132;
export const ids = [132];
export const modules = {
  7348: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => rN,
      g: () => fN,
      h: () => dN
    });
    eN(7356);
    var tN = eN(1441),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1676),
      KN = (eN(77), eN(6267)),
      HN = eN(1709),
      FN = eN(1521);

    function fN(NN) {
      let {
        children: nN,
        label: eN,
        className: ON,
        circleInfoText: KN,
        disabled: fN,
        onLabelClick: rN
      } = NN;
      const {
        t: dN
      } = (0, tN.D)(), LN = (0, FN.jsxs)("div", {
        className: VN()("Label", {
          ClickableLabel: void 0 !== rN
        }),
        onClick: rN,
        children: [dN(eN), KN && (0, FN.jsx)(HN.d, {
          name: "circle-info"
        })]
      });
      return (0, FN.jsxs)("div", {
        className: VN()("LabeledInput", {
          [ON]: ON,
          DisabledLabelInput: fN
        }),
        children: [KN && (0, FN.jsx)(uN.g, {
          tooltipInner: (0, FN.jsx)("div", {
            className: "LabeledInputTooltip",
            children: dN(KN)
          }),
          children: LN
        }), !KN && LN, nN]
      })
    }

    function rN(NN) {
      let {
        checked: nN,
        setChecked: eN,
        disabled: tN = !1
      } = NN;
      return (0, FN.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": tN || void 0,
        onClick: NN => {
          tN || eN(!nN)
        },
        children: (0, FN.jsx)(KN.e, {
          checked: nN,
          onChange: NN => {
            eN(NN.target.checked)
          },
          disabled: tN
        })
      })
    }

    function dN(NN) {
      let {
        checked: nN,
        setChecked: eN,
        disabled: tN
      } = NN;
      return (0, FN.jsx)("div", {
        className: VN()("SwitchContainer", {
          SwitchContainerDisabled: tN
        }),
        onClick: () => {
          tN || eN(!nN)
        },
        children: (0, FN.jsx)(KN.e, {
          className: "SwitchCheckbox",
          checked: nN,
          onChange: NN => {
            eN(NN.target.checked)
          },
          disabled: !!tN
        })
      })
    }
  },
  7362: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(6586),
      uN = eN(1441),
      KN = eN(1521);
    const HN = [...VN.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function FN(NN) {
      const {
        disabled: nN,
        hideWrapper: eN
      } = NN, {
        t: tN
      } = (0, uN.D)(), FN = NN.advancedMode ? HN.map((nN => [nN, NN.callbacks[nN]])) : VN.g.map((nN => [nN, NN.callbacks[nN]])), rN = (0, KN.jsx)("div", {
        className: ON()("PluginsGrid", {
          SectionBody: !eN
        }),
        children: FN.map((NN => {
          let [eN, tN] = NN;
          return (0, KN.jsx)(fN, {
            plugin: eN,
            callbacks: tN,
            disabled: nN
          }, eN)
        }))
      });
      return eN ? rN : (0, KN.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, KN.jsx)("div", {
          className: "SectionTitle",
          children: tN("worldBuilder:pluginsSection")
        }), rN]
      })
    }

    function fN(NN) {
      let {
        plugin: nN,
        callbacks: {
          isEnabled: eN,
          bJ: tN
        },
        disabled: VN
      } = NN;
      const {
        t: HN
      } = (0, uN.D)(), FN = eN();
      return (0, KN.jsxs)("div", {
        className: ON()("PluginCard", {
          PluginCardEnabled: FN,
          PluginCardDisabledForm: VN
        }),
        "data-pad-focusable": !0,
        "aria-disabled": VN || void 0,
        onClick: () => {
          VN || tN(!FN)
        },
        children: [(0, KN.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, KN.jsx)("img", {
            src: `/textures/games/classic/customGames/${nN}.png`,
            alt: nN
          })
        }), (0, KN.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, KN.jsx)("div", {
            className: "PluginCardTitle",
            children: HN(rN[nN])
          }), (0, KN.jsx)("div", {
            className: "PluginCardDescription",
            children: HN(dN[nN])
          })]
        }), (0, KN.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: HN(FN ? "general:on" : "general:off")
        })]
      })
    }
    const rN = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      dN = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7368: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1441),
      uN = eN(1709),
      KN = eN(1521);

    function HN(NN) {
      let {
        textKey: nN,
        allowed: eN
      } = NN;
      const {
        t: tN
      } = (0, VN.D)();
      return (0, KN.jsxs)("li", {
        className: ON()("PolicyListItem", eN ? "Allowed" : "NotAllowed"),
        children: [(0, KN.jsx)(uN.d, {
          name: eN ? "check" : "x"
        }), (0, KN.jsx)("span", {
          children: tN(nN)
        })]
      })
    }

    function FN(NN) {
      let {
        allowed: nN,
        notAllowed: eN
      } = NN;
      return (0, KN.jsxs)("ul", {
        className: "PolicyList",
        children: [nN.map((NN => (0, KN.jsx)(HN, {
          textKey: NN,
          allowed: !0
        }, NN))), eN.map((NN => (0, KN.jsx)(HN, {
          textKey: NN,
          allowed: !1
        }, NN)))]
      })
    }
  },
  7366: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => YN,
      f: () => gN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(99),
      KN = eN(3738),
      HN = eN(1441),
      FN = eN(7348),
      fN = eN(1709),
      rN = eN(1670),
      dN = eN(1797),
      LN = eN(6550),
      BN = eN(7368),
      jN = eN(1521);

    function TN(NN) {
      return (0, uN.createPortal)((0, jN.jsx)(rN.c, {
        ...NN
      }), document.body)
    }
    const hN = KN.G.map((NN => `worldBuilder:publishingPolicy_${NN}`)),
      RN = Object.keys(KN.J).map((NN => `worldBuilder:publishingPolicy_${NN}`));

    function XN(NN) {
      let {
        onScrolledToEnd: nN
      } = NN;
      const eN = (0, tN.useRef)(null),
        {
          after: ON
        } = (0, LN.g)(eN, "y");
      return (0, tN.useEffect)((() => {
        ON || null === nN || void 0 === nN || nN()
      }), [ON, nN]), (0, jN.jsx)("div", {
        ref: eN,
        className: VN()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: ON
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, jN.jsx)(BN.b, {
          allowed: hN,
          notAllowed: RN
        })
      })
    }

    function YN(NN) {
      let {
        onAnswer: nN
      } = NN;
      const [eN, ON] = (0, tN.useState)(!1), [VN, uN] = (0, tN.useState)(!1), KN = (0, tN.useCallback)((() => {
        uN(!0)
      }), []);
      return (0, jN.jsx)(TN, {
        close: () => {
          nN(!1)
        },
        disableExitButton: !0,
        body: (0, jN.jsxs)(rN.i, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !eN,
            onClick: () => {
              nN(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              nN(!1)
            }
          },
          children: [(0, jN.jsx)(XN, {
            onScrolledToEnd: KN
          }), (0, jN.jsx)(FN.g, {
            className: "PublishingPolicyAgree",
            label: VN ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !VN,
            onLabelClick: () => {
              ON(!eN)
            },
            children: (0, jN.jsx)(FN.e, {
              checked: eN,
              setChecked: ON,
              disabled: !VN
            })
          })]
        })
      })
    }

    function gN() {
      const {
        t: NN
      } = (0, HN.D)(), [nN, eN] = (0, tN.useState)(!1);
      return (0, jN.jsxs)(jN.Fragment, {
        children: [(0, jN.jsxs)(dN.bb, {
          className: "PublishingPolicyLink",
          onClick: () => {
            eN(!0)
          },
          children: [(0, jN.jsx)(fN.d, {
            name: "shield-halved"
          }), " ", NN("worldBuilder:publishingPolicy")]
        }), nN && (0, jN.jsx)(TN, {
          close: () => {
            eN(!1)
          },
          body: (0, jN.jsx)(rN.i, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, jN.jsx)(XN, {})
          })
        })]
      })
    }
  },
  7339: (NN, nN, eN) => {
    eN.d(nN, {
      f: () => rn,
      b: () => fn,
      c: () => Fn,
      g: () => dn
    });
    var tN = eN(77),
      ON = eN(1666),
      VN = eN(1797),
      uN = eN(2092),
      KN = eN(1441),
      HN = eN(1811),
      FN = eN(1676),
      fN = eN(1709),
      rN = eN(423),
      dN = eN(1354),
      LN = eN.n(dN),
      BN = eN(435),
      jN = eN(6586),
      TN = eN(772),
      hN = eN(7348),
      RN = eN(5573),
      XN = eN(7362),
      YN = eN(1521);

    function gN(NN) {
      let {
        icon: nN,
        title: eN,
        disabled: tN,
        children: ON
      } = NN;
      return (0, YN.jsxs)("div", {
        className: LN()("ManageCard", {
          ManageCardDisabled: tN
        }),
        children: [(0, YN.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, YN.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, YN.jsx)(fN.d, {
              name: nN
            })
          }), (0, YN.jsx)("div", {
            children: (0, YN.jsx)("h2", {
              className: "ManageCardTitle",
              children: eN
            })
          })]
        }), (0, YN.jsxs)("div", {
          className: "ManageCardBody",
          children: [ON, tN && (0, YN.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function JN(NN) {
      let {
        label: nN,
        caption: eN,
        children: tN
      } = NN;
      return (0, YN.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, YN.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: nN
        }), tN, eN && (0, YN.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: eN
        })]
      })
    }

    function iN(NN) {
      let {
        label: nN,
        caption: eN,
        disabled: tN,
        children: ON
      } = NN;
      return (0, YN.jsxs)("div", {
        className: LN()("ManageField", {
          ManageFieldDisabled: tN
        }),
        children: [(0, YN.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, YN.jsx)("div", {
            className: "ManageFieldLabel",
            children: nN
          }), (0, YN.jsx)("div", {
            className: "ManageFieldCaption",
            children: eN
          })]
        }), (0, YN.jsx)("div", {
          className: "ManageFieldControl",
          children: ON
        })]
      })
    }

    function wN(NN) {
      var nN, eN;
      let {
        schematicData: tN,
        updateSchematicData: ON,
        publishFormEnabled: VN,
        formEnabled: uN
      } = NN;
      const {
        t: HN
      } = (0, KN.D)(), FN = !VN, fN = {
        tpRequests: {
          isEnabled: () => !tN.disableTpRequests,
          bJ: NN => ON("disableTpRequests", !NN)
        },
        spawnProtection: {
          isEnabled: () => !tN.disableSpawnProtection,
          bJ: NN => ON("disableSpawnProtection", !NN)
        },
        spawnReset: {
          isEnabled: () => !!tN.enableSpawnReset,
          bJ: NN => ON("enableSpawnReset", NN)
        },
        smpMarketplace: {
          isEnabled: () => !!tN.enableSmpMarketplace,
          bJ: NN => ON("enableSmpMarketplace", NN)
        },
        survivalGuns: {
          isEnabled: () => !!tN.enableSurvivalGuns,
          bJ: NN => ON("enableSurvivalGuns", NN)
        },
        fallDamage: {
          isEnabled: () => !tN.disableFallDamage,
          bJ: NN => ON("disableFallDamage", !NN)
        },
        dayNight: {
          isEnabled: () => !!tN.enableDayNight,
          bJ: NN => ON("enableDayNight", NN)
        }
      };
      return (0, YN.jsxs)(YN.Fragment, {
        children: [!1 === tN.schematicContainsSpawnBlock && (0, YN.jsx)("div", {
          className: "ManageWarningBanner",
          children: HN("worldBuilder:mustContainSpawnBlock")
        }), (0, YN.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, YN.jsxs)(gN, {
            icon: "globe",
            title: HN("worldBuilder:worldRulesSection"),
            disabled: !uN,
            children: [(0, YN.jsx)(iN, {
              label: HN("classic:defaultGamemode"),
              caption: HN("classic:defaultGamemodeDescription"),
              disabled: FN,
              children: (0, YN.jsx)(RN.c, {
                controlClassName: "ManageDropdown",
                options: jN.w.map((NN => ({
                  value: NN,
                  label: BN.s[NN]
                }))),
                value: tN.defaultGamemode,
                onChange: NN => ON("defaultGamemode", NN.value)
              })
            }), (0, YN.jsx)(iN, {
              label: HN("classic:voidDeathHeight"),
              caption: HN("classic:voidDeathHeightDescription"),
              disabled: FN,
              children: (0, YN.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, YN.jsx)("input", {
                  type: "number",
                  max: TN.D,
                  value: null !== (nN = tN.voidDeathHeight) && void 0 !== nN ? nN : "",
                  onChange: NN => {
                    const nN = parseInt(NN.target.value);
                    ON("voidDeathHeight", nN)
                  }
                }), (0, YN.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: HN("worldBuilder:blocksUnit")
                })]
              })
            }), (0, YN.jsx)(iN, {
              label: HN("classic:worldBorder"),
              caption: HN("classic:worldBorderDescription"),
              disabled: FN,
              children: (0, YN.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, YN.jsx)("input", {
                  type: "number",
                  min: TN.H,
                  max: TN.E,
                  placeholder: HN("worldBuilder:noWorldBorderLimit"),
                  value: null !== (eN = tN.worldBorder) && void 0 !== eN ? eN : "",
                  onChange: NN => {
                    const nN = parseInt(NN.target.value);
                    ON("worldBorder", isNaN(nN) ? null : nN)
                  }
                }), (0, YN.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: HN("worldBuilder:blocksUnit")
                })]
              })
            }), (0, YN.jsx)(iN, {
              label: HN("classic:disableMobs"),
              caption: HN("classic:disableMobsDescription"),
              disabled: FN,
              children: (0, YN.jsx)(hN.h, {
                checked: tN.disableMobs,
                setChecked: NN => ON("disableMobs", NN),
                disabled: FN
              })
            })]
          }), (0, YN.jsxs)(gN, {
            icon: "user-group",
            title: HN("worldBuilder:playerAndLobbySection"),
            disabled: !uN,
            children: [(0, YN.jsx)(iN, {
              label: HN("classic:disableKeepInventory"),
              caption: HN("classic:disableKeepInventoryDescription"),
              disabled: FN,
              children: (0, YN.jsx)(hN.h, {
                checked: tN.disableKeepInventory,
                setChecked: NN => ON("disableKeepInventory", NN),
                disabled: FN
              })
            }), (0, YN.jsx)(iN, {
              label: HN("classic:persistInventory"),
              caption: HN("classic:persistInventoryDescription"),
              disabled: FN,
              children: (0, YN.jsx)(RN.c, {
                controlClassName: "ManageDropdown",
                options: jN.h.map((NN => ({
                  value: NN,
                  label: BN.g[NN]
                }))),
                value: tN.persistInventory,
                onChange: NN => ON("persistInventory", NN.value)
              })
            }), (0, YN.jsx)(iN, {
              label: HN("classic:persistWorld"),
              caption: HN("classic:persistWorldDescription"),
              disabled: FN,
              children: (0, YN.jsx)(hN.h, {
                checked: tN.persistWorld,
                setChecked: NN => ON("persistWorld", NN),
                disabled: FN
              })
            }), (0, YN.jsx)(iN, {
              label: HN("classic:disableLobbySpawn"),
              caption: HN("classic:disableLobbySpawnDescription"),
              disabled: FN,
              children: (0, YN.jsx)(hN.h, {
                checked: tN.disableLobbySpawn,
                setChecked: NN => ON("disableLobbySpawn", NN),
                disabled: FN
              })
            }), (0, YN.jsx)(iN, {
              label: HN("classic:hideLobbyCode"),
              caption: HN("classic:hideLobbyCodeDescription"),
              disabled: FN,
              children: (0, YN.jsx)(hN.h, {
                checked: tN.hideLobbyCode,
                setChecked: NN => ON("hideLobbyCode", NN),
                disabled: FN
              })
            })]
          })]
        }), (0, YN.jsx)(gN, {
          icon: "layer-group",
          title: HN("worldBuilder:pluginsSection"),
          disabled: !uN,
          children: (0, YN.jsx)(XN.e, {
            callbacks: fN,
            disabled: FN,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var ZN = eN(7364),
      bN = eN(1943),
      GN = eN(1862),
      sN = eN(2757),
      cN = eN(1373),
      oN = eN(7313),
      yN = eN(7380),
      CN = eN(1803),
      MN = eN(7375),
      DN = eN(7368);
    const pN = 50,
      vN = .3;
    async function IN(NN) {
      const nN = await
      function(NN) {
        return new Promise(((nN, eN) => {
          const tN = new FileReader;
          tN.onload = () => nN(tN.result), tN.onerror = eN, tN.readAsDataURL(NN)
        }))
      }(NN), eN = await
      function(NN) {
        return new Promise(((nN, eN) => {
          const tN = new Image;
          tN.onload = () => nN(tN), tN.onerror = () => eN(new Error("Failed to load image")), tN.src = NN
        }))
      }(nN);
      if (eN.naturalHeight > eN.naturalWidth) throw new SN;
      const tN = 1024 * pN,
        {
          dataUrl: ON,
          finalQuality: VN
        } = function(NN, nN) {
          const eN = document.createElement("canvas");
          eN.width = NN.naturalWidth, eN.height = NN.naturalHeight, eN.getContext("2d").drawImage(NN, 0, 0);
          let tN = .92,
            ON = eN.toDataURL("image/jpeg", tN);
          for (; .75 * ON.length > nN && tN > .05;) tN -= .05, ON = eN.toDataURL("image/jpeg", tN);
          return {
            dataUrl: ON,
            finalQuality: tN
          }
        }(eN, tN);
      if (Math.ceil(.75 * ON.length) > tN) throw new kN;
      return {
        base64Jpg: ON,
        heavilyCompressed: VN < vN
      }
    }
    class SN extends Error {}
    class kN extends Error {}

    function UN(NN) {
      var nN;
      let {
        schematicId: eN,
        hasReadUploadPolicy: ON,
        onPolicyValidationError: HN,
        onThumbnailReady: FN
      } = NN;
      const {
        t: dN
      } = (0, KN.D)(), [BN, jN] = (0, tN.useState)(null), [TN, hN] = (0, tN.useState)(""), [RN, XN] = (0, tN.useState)(""), [gN, JN] = (0, tN.useState)(!0), [iN, wN] = (0, tN.useState)(!1), ZN = (0, tN.useRef)(!1), [bN, GN] = (0, tN.useState)(null), [sN, cN] = (0, tN.useState)(!1), [oN, CN] = (0, tN.useState)(!1), MN = (0, tN.useRef)(0), {
        getRootProps: DN,
        getInputProps: pN,
        isDragActive: vN
      } = (0, yN.d)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async NN => {
          if (0 === NN.length) return;
          const nN = NN[0],
            eN = ++MN.current;
          GN(null), cN(!1), jN(null), hN(nN.name);
          try {
            const NN = await IN(nN);
            if (eN !== MN.current) return;
            jN(NN), cN(NN.heavilyCompressed)
          } catch (tN) {
            if (eN !== MN.current) return;
            GN(dN(tN instanceof SN ? "thumbnail:portraitImagesNotAllowed" : tN instanceof kN ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), UN = TN.length <= 30 ? TN : `${TN.slice(0,27)}...`, QN = null !== (nN = null === BN || void 0 === BN ? void 0 : BN.base64Jpg) && void 0 !== nN ? nN : null, lN = RN.trim(), xN = lN.length >= rN.k && lN.length <= rN.i, aN = oN && !BN && !bN, PN = oN && !xN;
      return (0, YN.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, YN.jsxs)("div", {
          ...DN({
            className: LN()("ThumbnailUploadDropzone", {
              ActiveDrag: vN,
              ValidationError: aN
            })
          }),
          children: [(0, YN.jsx)("input", {
            ...pN()
          }), !vN && QN ? (0, YN.jsxs)(YN.Fragment, {
            children: [(0, YN.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, YN.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, YN.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, YN.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, YN.jsx)("img", {
                    src: QN,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, YN.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, YN.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, YN.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, YN.jsx)("img", {
                    src: QN,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, YN.jsxs)("div", {
              children: [(0, YN.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: UN
              }), (0, YN.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: dN("thumbnail:preview")
              })]
            })]
          }) : (0, YN.jsxs)(YN.Fragment, {
            children: [(0, YN.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, YN.jsx)(fN.d, {
                name: "image"
              })
            }), (0, YN.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: dN("thumbnail:dragImageHere")
            })]
          })]
        }), aN && (0, YN.jsx)("div", {
          className: "ThumbnailUploadError",
          children: dN("thumbnail:imageRequired")
        }), (0, YN.jsx)(uN.d, {
          className: LN()("ThumbnailUploadNameInput", {
            ValidationError: PN
          }),
          placeholderText: dN("thumbnail:thumbnailName"),
          defaultValue: RN,
          onValueChange: NN => {
            XN(NN)
          },
          maxLength: rN.i
        }), PN && (0, YN.jsx)("div", {
          className: "ThumbnailUploadError",
          children: dN("thumbnail:nameRequired", {
            min: rN.k,
            max: rN.i
          })
        }), (0, YN.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, YN.jsx)("input", {
            type: "checkbox",
            checked: gN,
            onChange: NN => {
              JN(NN.target.checked)
            }
          }), dN("thumbnail:setAsThumbnailOnceApproved")]
        }), sN && (0, YN.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: dN("thumbnail:heavyCompressionWarning")
        }), bN && (0, YN.jsx)("div", {
          className: "ThumbnailUploadError",
          children: bN
        }), (0, YN.jsx)(VN.m, {
          disabled: iN,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (CN(!0), !ZN.current && BN && xN && ON) {
              ZN.current = !0, wN(!0), GN(null);
              try {
                await FN(BN.base64Jpg, lN, gN ? eN : null)
              } catch (NN) {
                GN(NN.errorMessageForUser ? dN(NN.errorMessageForUser, NN.errorMessageTranslationParams) : dN("thumbnail:failedToUploadImage"))
              } finally {
                ZN.current = !1, wN(!1)
              }
            } else ON || HN()
          },
          children: dN(iN ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const QN = 2e3;

    function lN(NN) {
      let {
        schematicId: nN,
        ownedThumbnailCount: eN,
        onClose: ON,
        onThumbnailReady: VN
      } = NN;
      const {
        t: uN
      } = (0, KN.D)(), {
        userContext: FN
      } = (0, cN.b)(), [dN, BN] = (0, tN.useState)(!1), [jN, TN] = (0, tN.useState)(!1), [hN, RN] = (0, tN.useState)(!1), XN = (0, tN.useRef)(), {
        loading: gN,
        eligibility: JN
      } = (0, MN.e)(), iN = (0, MN.i)();
      (0, tN.useEffect)((() => () => {
        clearTimeout(XN.current)
      }), []);
      const wN = [];
      FN.isLoggedIn() || wN.push(uN("thumbnail:mustBeLoggedInToUpload")), eN >= rN.L && wN.push(uN("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: rN.L
      }));
      const ZN = null === JN || void 0 === JN ? void 0 : JN.thumbnailUploadWait;
      if (ZN && wN.push(iN("accountAge" === ZN.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", ZN.until)), !dN && wN.length > 0) return (0, YN.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, YN.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: uN("thumbnail:cannotUploadThumbnail")
        }), wN.map((NN => (0, YN.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, YN.jsx)(fN.d, {
            name: "triangle-exclamation"
          }), (0, YN.jsx)("span", {
            children: NN
          })]
        }, NN)))]
      });
      if (gN) return (0, YN.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, YN.jsx)(HN.c, {})
      });
      return (0, YN.jsxs)("div", {
        className: LN()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: dN
        }),
        children: [dN && (0, YN.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, YN.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, YN.jsx)(fN.d, {
              name: "check"
            }), (0, YN.jsx)(CN.c, {})]
          }), (0, YN.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: uN("thumbnail:thumbnailUploaded")
          })]
        }), (0, YN.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: uN("thumbnail:uploadThumbnail")
        }), (0, YN.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, YN.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, YN.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: uN("thumbnail:chooseImage", {
                maxSizeKb: pN
              })
            }), (0, YN.jsx)(UN, {
              schematicId: nN,
              hasReadUploadPolicy: jN,
              onPolicyValidationError: () => {
                RN(!0)
              },
              onThumbnailReady: async (NN, nN, eN) => {
                await VN(NN, nN, eN), BN(!0), XN.current = setTimeout(ON, QN)
              }
            })]
          }), (0, YN.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, YN.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: uN("thumbnail:uploadPolicy")
            }), (0, YN.jsx)(DN.b, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, YN.jsxs)("label", {
              className: LN()("ThumbnailUploadCheckbox Policy", {
                ValidationError: hN && !jN
              }),
              children: [(0, YN.jsx)("input", {
                type: "checkbox",
                checked: jN,
                onChange: NN => {
                  TN(NN.target.checked)
                }
              }), uN("thumbnail:agreeToUploadPolicy")]
            }), hN && !jN && (0, YN.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: uN("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function xN(NN) {
      let {
        imageUrl: nN,
        thumbnailName: eN,
        onClose: tN
      } = NN;
      const {
        t: ON
      } = (0, KN.D)();
      return (0, YN.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, YN.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: ON("thumbnail:deleteThumbnail")
        }), (0, YN.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== nN && (0, YN.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: nN,
            alt: eN
          }), (0, YN.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: eN
          })]
        }), (0, YN.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: ON("thumbnail:deleteThumbnailConfirmation")
        }), (0, YN.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, YN.jsxs)(VN.T, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => tN(!0),
            children: [(0, YN.jsx)(fN.d, {
              name: "trash-can"
            }), " ", ON("general:delete")]
          }), (0, YN.jsx)(VN.h, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => tN(!1),
            children: ON("general:cancel")
          })]
        })]
      })
    }
    var aN = eN(145);
    const PN = ["thumbnail:policyFollowGuidelines"],
      EN = {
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
          policyRows: PN,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: PN,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: PN,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function mN(NN) {
      let {
        rejectedThumbnails: nN,
        isAcknowledging: eN,
        onAcknowledge: tN
      } = NN;
      const {
        t: ON
      } = (0, KN.D)();
      return (0, YN.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, YN.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: ON("thumbnail:rejectedByModerators")
        }), nN.map((NN => (0, YN.jsx)(WN, {
          rejected: NN
        }, NN.thumbnail.id))), (0, YN.jsx)(VN.m, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: tN,
          disabled: eN,
          children: eN ? (0, YN.jsx)(HN.c, {}) : ON("thumbnail:gotIt")
        })]
      })
    }

    function WN(NN) {
      var nN;
      let {
        rejected: {
          thumbnail: eN,
          rejection: tN
        }
      } = NN;
      const {
        t: ON
      } = (0, KN.D)(), VN = null !== (nN = (0, aN.c)(EN, tN.policyId)) && void 0 !== nN ? nN : EN["custom-game-bad-thumbnail"], uN = new Date(tN.at).toLocaleDateString();
      return (0, YN.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, YN.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== eN.preview && (0, YN.jsx)("img", {
            src: eN.preview,
            alt: eN.name
          }), null === eN.preview && (0, YN.jsx)(fN.d, {
            name: "image-slash"
          })]
        }), (0, YN.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, YN.jsx)("div", {
            className: "RejectedThumbnailName",
            children: eN.name
          }), (0, YN.jsx)("div", {
            children: null !== tN.gameName ? ON("thumbnail:rejectedGameAndDate", {
              game: tN.gameName,
              date: uN
            }) : uN
          }), null !== tN.reason && (0, YN.jsx)("div", {
            children: ON("creatorModeration:moderatorNote", {
              reason: tN.reason
            })
          }), VN.policyRows.length > 0 && (0, YN.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: VN.policyRows.map((NN => (0, YN.jsxs)("li", {
              children: [(0, YN.jsx)(fN.d, {
                name: "x"
              }), (0, YN.jsx)("span", {
                children: ON(NN)
              })]
            }, NN)))
          }), (0, YN.jsxs)("div", {
            children: [null !== VN.example && null === tN.reason && `${ON(VN.example)} `, ON(VN.fix)]
          })]
        })]
      })
    }
    var zN = eN(1448);

    function qN(NN) {
      return null !== NN.preview ? NN.preview : NN.approved ? `${zN.clientSideServerUrls.s3Url}/${(0,bN.c)(NN.id)}` : null
    }

    function AN(NN) {
      return null !== NN.pendingKey ? {
        pendingKey: NN.pendingKey
      } : {
        thumbnailId: NN.id
      }
    }

    function Nn(NN) {
      var nN, eN;
      let {
        schematicData: uN,
        updateSchematicData: FN,
        publishFormEnabled: rN,
        onClose: dN
      } = NN;
      const {
        t: BN
      } = (0, KN.D)(), {
        userContext: jN,
        isUserContextUpdating: TN
      } = (0, cN.b)(), hN = (0, sN.e)(), [RN, XN] = (0, tN.useState)([]), [gN, JN] = (0, tN.useState)([]), [iN, wN] = (0, tN.useState)(!0), [ZN, bN] = (0, tN.useState)(!1), [yN, CN] = (0, tN.useState)(null !== (nN = uN.customThumbnailId) && void 0 !== nN ? nN : null), [MN, DN] = (0, tN.useState)(null), pN = (0, tN.useRef)(null !== (eN = uN.customThumbnailId) && void 0 !== eN ? eN : null), vN = (0, tN.useRef)(0), IN = (0, tN.useRef)(null), SN = (0, tN.useRef)(null), kN = (0, tN.useRef)(null), UN = (0, tN.useRef)(!1);

      function QN(NN, nN) {
        kN.current && (clearTimeout(kN.current), kN.current = null), DN(NN), null !== NN && nN && (kN.current = setTimeout((() => {
          DN(null), kN.current = null
        }), 5e3))
      }(0, tN.useEffect)((() => () => {
        clearTimeout(SN.current), clearTimeout(kN.current)
      }), []);
      const aN = (0, tN.useCallback)((() => {
        wN(!0), GN.d.getOwnedThumbnails(jN).then((NN => {
          const nN = [],
            eN = [];
          for (const tN of NN.thumbnails) tN.rejection ? nN.push({
            thumbnail: tN,
            rejection: tN.rejection
          }) : eN.push(tN);
          nN.sort(((NN, nN) => nN.rejection.at - NN.rejection.at)), eN.sort(((NN, nN) => {
            const eN = NN.approved ? 1 : 0,
              tN = (nN.approved ? 1 : 0) - eN;
            return 0 !== tN ? tN : nN.lastUpdatedAt - NN.lastUpdatedAt
          })), JN(nN), XN(eN)
        })).catch((NN => {
          console.error("Failed to fetch thumbnails:", NN)
        })).finally((() => {
          wN(!1)
        }))
      }), [jN]);
      async function PN(NN, nN, eN) {
        return GN.d.uploadSchematicThumbnail(jN, NN, nN, eN).then((() => {
          QN({
            text: BN("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), aN()
        }))
      }

      function EN() {
        vN.current = Date.now(), SN.current = null;
        const NN = IN.current;
        IN.current = null, QN({
          text: BN("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), GN.d.setSchematicThumbnail(jN, uN.schematicId, NN).then((() => {
          hN.current && (QN({
            text: BN("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), pN.current = NN, FN("customThumbnailId", NN), FN("customThumbnailBlurhash", void 0), FN("customThumbnailVariants", void 0))
        })).catch((NN => {
          hN.current && (QN({
            text: NN.errorMessageForUser ? BN(NN.errorMessageForUser, NN.errorMessageTranslationParams) : BN("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), CN(pN.current))
        }))
      }

      function WN(NN) {
        CN(NN), IN.current = NN;
        const nN = Date.now() - vN.current;
        nN >= 1e3 ? EN() : (QN({
          text: BN("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), SN.current || (SN.current = setTimeout((() => {
          EN()
        }), 1e3 - nN)))
      }
      return (0, tN.useEffect)((() => {
        !1 === TN && aN()
      }), [TN, aN]), (0, YN.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, YN.jsxs)("div", {
          className: "SectionTitle",
          children: [BN("thumbnail:gameThumbnail"), MN && (0, YN.jsx)("span", {
            className: LN()("ThumbnailActionMsg", `ThumbnailActionMsg--${MN.type}`),
            children: MN.text
          })]
        }), (0, YN.jsxs)("div", {
          className: "SectionBody",
          children: [gN.length > 0 && (0, YN.jsx)(mN, {
            rejectedThumbnails: gN,
            isAcknowledging: ZN,
            onAcknowledge: async function() {
              bN(!0);
              const NN = await Promise.allSettled(gN.map((NN => {
                let {
                  thumbnail: nN
                } = NN;
                return GN.d.deleteSchematicThumbnail(jN, AN(nN))
              })));
              if (!hN.current) return;
              bN(!1);
              const nN = NN.filter((NN => "rejected" === NN.status));
              nN.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", nN), QN({
                text: BN("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), aN()
            }
          }), (0, YN.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, YN.jsxs)("div", {
              className: LN()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === yN
              }),
              onClick: () => WN(null),
              children: [(0, YN.jsx)(oN.e, {
                game: {
                  schematicId: uN.schematicId,
                  imageBlurhash: uN.imageBlurhash
                }
              }), (0, YN.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: BN("general:default")
              })]
            }), iN && (0, YN.jsx)(HN.c, {}), RN.map((NN => {
              var nN;
              const eN = qN(NN);
              return (0, YN.jsxs)("div", {
                className: LN()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: NN.approved && yN === NN.id,
                  ThumbnailGridItemPending: !NN.approved
                }),
                onClick: () => {
                  NN.approved && WN(NN.id)
                },
                children: [null !== eN && (0, YN.jsx)("img", {
                  src: eN,
                  alt: NN.name
                }), (0, YN.jsx)(VN.T, {
                  className: "ThumbnailDeleteButton",
                  onClick: nN => async function(NN, nN) {
                    NN.stopPropagation();
                    const eN = await ON.NotificationProvider.showCustomPopup({
                        body: NN => (0, YN.jsx)(xN, {
                          imageUrl: qN(nN),
                          thumbnailName: nN.name,
                          onClose: nN => {
                            nN && (UN.current = !0), NN()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: dN
                      }).getResult(),
                      tN = UN.current;
                    UN.current = !1, tN && !0 === eN && (hN.current && QN({
                      text: BN("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), GN.d.deleteSchematicThumbnail(jN, AN(nN)).then((() => {
                      hN.current && (QN({
                        text: BN("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== nN.id && pN.current === nN.id && WN(null), aN())
                    })).catch((NN => {
                      hN.current && QN({
                        text: NN.errorMessageForUser ? BN(NN.errorMessageForUser, NN.errorMessageTranslationParams) : BN("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(nN, NN),
                  children: (0, YN.jsx)(fN.d, {
                    name: "trash-can"
                  })
                }), NN.approved && (0, YN.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: NN.name
                }), !NN.approved && (0, YN.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, YN.jsx)(fN.d, {
                    name: "hourglass-clock"
                  })
                }), !NN.approved && (0, YN.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [NN.name, (0, YN.jsx)("br", {}), BN("thumbnail:pendingApproval")]
                })]
              }, null !== (nN = NN.id) && void 0 !== nN ? nN : NN.pendingKey)
            })), (0, YN.jsxs)("div", {
              className: LN()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !rN
              }),
              onClick: () => {
                rN && function(NN) {
                  let {
                    schematicId: nN,
                    ownedThumbnailCount: eN,
                    onThumbnailReady: tN,
                    onClose: VN
                  } = NN;
                  ON.NotificationProvider.showCustomPopup({
                    body: NN => (0, YN.jsx)(lN, {
                      schematicId: nN,
                      ownedThumbnailCount: eN,
                      onClose: NN,
                      onThumbnailReady: tN
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: VN,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: uN.schematicId,
                  ownedThumbnailCount: RN.length,
                  onThumbnailReady: PN,
                  onClose: dN
                })
              },
              children: [(0, YN.jsx)(fN.d, {
                name: "plus"
              }), (0, YN.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: BN("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var nn = eN(2788),
      en = eN(7408),
      tn = eN(7415),
      On = eN(7451);

    function Vn(NN) {
      let {
        schematicData: nN,
        setTexturePack: eN,
        initializeTexturePack: ON,
        publishFormEnabled: VN
      } = NN;
      const {
        t: uN
      } = (0, KN.D)(), [HN, FN] = (0, tN.useState)(null), [fN, rN] = (0, tN.useState)(null), [dN, BN] = (0, tN.useState)(!1), jN = (0, sN.e)(), TN = VN && !dN, hN = nN.customTexturePackKey;

      function RN(NN) {
        var nN;
        FN(NN.metaData.id), rN(null !== (nN = NN.metaData.fromFolderName) && void 0 !== nN ? nN : null), (NN.metaData.id !== nn.s.CUSTOM || NN.metaData.fromFolderName) && eN(NN)
      }
      return (0, tN.useEffect)((() => {
        hN && (BN(!0), (0, en.d)(hN).then((NN => {
          var nN;
          jN.current && (NN ? (FN(NN.metaData.id), rN(null !== (nN = NN.metaData.fromFolderName) && void 0 !== nN ? nN : null), ON(NN)) : console.error(`No texture pack at ${hN}`))
        })).catch((NN => {
          console.error("Error fetching texture pack: ", NN)
        })).finally((() => {
          BN(!1)
        })))
      }), [hN, ON, jN]), (0, YN.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, YN.jsx)("div", {
          className: "SectionTitle",
          children: uN("customTexturePack:customTexturePack")
        }), (0, YN.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, YN.jsx)("div", {
            className: LN()("TexturePack", {
              Selected: null === HN && !dN,
              Disabled: !TN
            }),
            onClick: () => {
              TN && (FN(null), eN(null), rN(null))
            },
            children: (0, YN.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(nn.s).map((NN => (0, YN.jsx)(tn.e, {
            id: NN,
            isSelected: NN === HN,
            setSelected: RN,
            disabled: !TN
          }, NN)))]
        }), HN === nn.s.CUSTOM && (0, YN.jsx)(On.b, {
          folderName: fN,
          onTexturePackUpdated: RN,
          disabled: !TN,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var un = eN(7478);

    function Kn(NN) {
      var nN;
      let {
        gameCategory: eN,
        setGameCategory: tN,
        disabled: ON
      } = NN;
      const uN = null !== (nN = (0, BN.mb)(eN)) && void 0 !== nN ? nN : "other";
      return (0, YN.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, YN.jsx)(hN.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: ON,
          children: (0, YN.jsx)(RN.c, {
            options: BN.bb.map((NN => ({
              value: NN,
              label: BN.ab[NN]
            }))),
            value: uN,
            onChange: NN => {
              NN.value !== uN && tN(BN.X[NN.value][0])
            }
          })
        }), (0, YN.jsx)(hN.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: ON,
          children: (0, YN.jsx)("div", {
            className: "GameCategoryOptions",
            children: BN.X[uN].map((NN => (0, YN.jsx)(VN.bb, {
              active: NN === eN,
              onClick: () => {
                tN(NN)
              },
              children: (0, BN.jb)(NN)
            }, NN)))
          })
        })]
      })
    }
    var Hn = eN(7366);

    function Fn(NN) {
      let {
        editor: nN,
        onClose: eN
      } = NN;
      const {
        t: tN
      } = (0, KN.D)(), {
        schematicData: ON,
        updateSchematicData: VN,
        publishFormEnabled: HN,
        formEnabled: FN
      } = nN;
      return (0, YN.jsxs)(YN.Fragment, {
        children: [(0, YN.jsxs)(gN, {
          icon: "pen-to-square",
          title: tN("worldBuilder:basicsSection"),
          disabled: !FN,
          children: [(0, YN.jsx)(JN, {
            label: tN("general:name"),
            caption: tN("worldBuilder:schematicNameTagsHint"),
            children: (0, YN.jsx)(uN.d, {
              className: "SchematicPageName",
              defaultValue: ON.name,
              onValueChange: NN => VN("name", NN),
              placeholderText: tN("worldBuilder:schematicNamePlaceholder"),
              maxLength: rN.eb
            })
          }), (0, YN.jsx)(JN, {
            label: tN("general:description"),
            children: (0, YN.jsx)(uN.d, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: ON.description,
              onValueChange: NN => VN("description", NN),
              placeholderText: tN("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: rN.cb
            })
          }), (0, YN.jsx)(Kn, {
            gameCategory: ON.gameCategory,
            setGameCategory: NN => VN("gameCategory", NN),
            disabled: !HN
          }), !0 === ON.gamePublished && (0, YN.jsx)(Nn, {
            schematicData: ON,
            updateSchematicData: VN,
            publishFormEnabled: HN,
            onClose: function() {
              null === eN || void 0 === eN || eN()
            }
          }), (0, YN.jsx)(Hn.f, {})]
        }), (0, YN.jsx)(wN, {
          schematicData: ON,
          updateSchematicData: VN,
          publishFormEnabled: HN,
          formEnabled: FN
        }), !0 === ON.gamePublished && (0, YN.jsx)(gN, {
          icon: "palette",
          title: tN("worldBuilder:texturePackSection"),
          disabled: !FN,
          children: (0, YN.jsx)(Vn, {
            schematicData: ON,
            setTexturePack: nN.setTexturePack,
            initializeTexturePack: nN.initializeTexturePack,
            publishFormEnabled: HN
          })
        })]
      })
    }

    function fn(NN) {
      let {
        editor: nN
      } = NN;
      const {
        t: eN
      } = (0, KN.D)(), {
        schematicData: tN,
        formEnabled: ON,
        hasUnsavedChanges: uN,
        publishSuspendedUntil: rN
      } = nN, dN = (0, MN.l)(), LN = !0 === tN.gamePublished ? rN : null, BN = ON && uN && null === LN;
      return (0, YN.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== LN && (0, YN.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: dN(LN)
        }), ON && uN && null === LN && (0, YN.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, YN.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), eN("worldBuilder:unsavedChanges")]
        }), (0, YN.jsx)(FN.g, {
          tooltipInner: (0, YN.jsx)("div", {
            className: "SaveButtonTooltip",
            children: eN(ON && !uN ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, YN.jsxs)(VN.f, {
            className: "SaveChangesButton",
            onClick: () => nN.saveSchematic(tN.gamePublished),
            disabled: !BN,
            children: [(0, YN.jsxs)("span", {
              className: ON ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, YN.jsx)(fN.d, {
                name: "wrench"
              }), " ", eN("worldBuilder:saveChanges")]
            }), !ON && (0, YN.jsx)(HN.c, {})]
          })
        })]
      })
    }

    function rn(NN) {
      let {
        schematic: nN,
        onSchematicUpdate: eN,
        onClose: ON,
        inSourceWorld: uN,
        presetGameCategory: HN
      } = NN;
      const {
        t: FN
      } = (0, KN.D)();

      function fN() {
        null === ON || void 0 === ON || ON()
      }
      const rN = (0, un.e)(nN, {
        onNavigateAway: fN,
        inSourceWorld: uN,
        presetGameCategory: HN
      });
      return (0, tN.useEffect)((() => {
        null === eN || void 0 === eN || eN(rN.schematicData)
      }), [rN.schematicData, eN]), (0, YN.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, YN.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, YN.jsx)(VN.d, {
            onClick: fN,
            children: FN("worldBuilder:back")
          }), (0, YN.jsx)(gN, {
            icon: "rocket-launch",
            title: FN("worldBuilder:actionsSection"),
            disabled: !rN.formEnabled,
            children: (0, YN.jsx)(ZN.b, {
              editor: rN
            })
          }), (0, YN.jsx)(Fn, {
            editor: rN,
            onClose: fN
          })]
        }), (0, YN.jsx)(fn, {
          editor: rN
        })]
      })
    }

    function dn(NN) {
      let {
        schematic: nN,
        onSchematicUpdate: eN,
        onClose: tN,
        inSourceWorld: VN,
        presetGameCategory: uN
      } = NN;
      ON.NotificationProvider.showCustomPopup({
        body: NN => (0, YN.jsx)(rn, {
          schematic: nN,
          onSchematicUpdate: eN,
          onClose: NN,
          inSourceWorld: VN,
          presetGameCategory: uN
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: tN,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7364: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => LN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1441),
      uN = eN(1709),
      KN = eN(1797),
      HN = eN(1676),
      FN = eN(1811),
      fN = eN(7366),
      rN = eN(7375),
      dN = eN(1521);

    function LN(NN) {
      let {
        editor: nN,
        className: eN,
        publishRefusal: tN = null
      } = NN;
      const {
        t: LN
      } = (0, VN.D)(), {
        schematicData: BN,
        formEnabled: jN,
        publishFormEnabled: TN,
        publishSuspendedUntil: hN
      } = nN, RN = !jN || !TN, XN = (0, rN.l)();
      return (0, dN.jsxs)("div", {
        className: ON()("PublishButtonContainer", eN),
        children: [nN.canEditSourceWorld && (0, dN.jsxs)(KN.f, {
          onClick: nN.editSourceWorld,
          disabled: !jN,
          children: [(0, dN.jsx)(uN.d, {
            name: "edit"
          }), " ", LN("worldBuilder:editSourceWorld")]
        }), !BN.gamePublished && (0, dN.jsx)(HN.g, {
          tooltipInner: (0, dN.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== tN && void 0 !== tN ? tN : LN("worldBuilder:publishAsGameDescription")
          }),
          children: (0, dN.jsxs)(KN.m, {
            onClick: () => nN.saveSchematic(!0),
            disabled: RN || null !== tN || null !== hN,
            children: [(0, dN.jsx)(uN.d, {
              name: "rocket-launch"
            }), " ", LN("worldBuilder:publishAsGame"), " ", (0, dN.jsx)(uN.d, {
              name: "info-circle"
            })]
          })
        }), !0 === BN.gamePublished && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsx)(HN.g, {
            tooltipInner: (0, dN.jsx)("div", {
              className: "PublishButtonTooltip",
              children: LN("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, dN.jsxs)(KN.T, {
              onClick: nN.unpublishSchematic,
              disabled: RN,
              children: [(0, dN.jsx)(uN.d, {
                name: "rocket-launch"
              }), " ", LN("worldBuilder:unpublishAsGame"), " ", (0, dN.jsx)(uN.d, {
                name: "info-circle"
              })]
            })
          }), (0, dN.jsxs)(KN.f, {
            onClick: nN.playGame,
            disabled: RN,
            children: [(0, dN.jsx)(uN.d, {
              name: "joystick"
            }), " ", LN("general:playGame")]
          })]
        }), !jN && (0, dN.jsx)(FN.c, {
          loaderType: "Secondary"
        }), !BN.gamePublished && null !== hN && (0, dN.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: XN(hN)
        }), nN.askingPublishingPolicy && (0, dN.jsx)(fN.c, {
          onAnswer: nN.answerPublishingPolicy
        })]
      })
    }
  },
  7408: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      e: () => VN
    });
    var tN = eN(1448),
      ON = eN(1862);
    async function VN(NN, nN) {
      try {
        return await ON.d.getGame(NN, nN, !0)
      } catch (eN) {
        if ((0, ON.h)(eN)) throw eN;
        return console.error("Failed to get game, asking again", eN), await ON.d.getGame(NN, nN, !0)
      }
    }
    async function uN(NN) {
      const nN = await fetch(`${tN.clientSideServerUrls.s3Url}/${NN}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === nN.status || 403 === nN.status) return null;
      if (!nN.ok) throw new Error(`Failed to download the texture pack (${nN.status})`);
      return await nN.json()
    }
  },
  7375: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      i: () => HN,
      l: () => FN
    });
    var tN = eN(77),
      ON = eN(1862),
      VN = eN(1441),
      uN = eN(1373);

    function KN() {
      let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: nN
      } = (0, uN.b)(), [eN, VN] = (0, tN.useState)((() => ({
        loading: NN && nN.isLoggedIn(),
        eligibility: null
      })));
      if ((0, tN.useEffect)((() => {
          if (!NN || !nN.isLoggedIn()) return void VN({
            loading: !1,
            eligibility: null
          });
          let eN = !1;
          return ON.d.getCreatorEligibility(nN).then((NN => {
            eN || VN({
              loading: !1,
              eligibility: NN
            })
          })).catch((NN => {
            console.warn("Failed to load creator eligibility", NN), eN || VN({
              loading: !1,
              eligibility: null
            })
          })), () => {
            eN = !0
          }
        }), [nN, NN]), null === eN.eligibility) return eN;
      const KN = Date.now(),
        {
          thumbnailUploadWait: HN,
          publishSuspendedUntil: FN
        } = eN.eligibility;
      return {
        loading: eN.loading,
        eligibility: {
          thumbnailUploadWait: null !== HN && HN.until > KN ? HN : null,
          publishSuspendedUntil: null !== FN && FN > KN ? FN : null
        }
      }
    }

    function HN() {
      const {
        t: NN,
        selectedLanguage: nN
      } = (0, VN.D)();
      return (eN, tN) => NN(eN, {
        date: (0, VN.c)(nN.code, eN, tN, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function FN() {
      const {
        t: NN,
        selectedLanguage: nN
      } = (0, VN.D)();
      return eN => {
        const tN = "worldBuilder:publishSuspended";
        return NN(tN, {
          date: (0, VN.c)(nN.code, tN, eN, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7478: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => XN
    });
    var tN = eN(77),
      ON = eN(138),
      VN = eN(757),
      uN = eN(730),
      KN = eN(3738),
      HN = eN(1906),
      FN = eN(21),
      fN = eN(2428),
      rN = eN(1862),
      dN = eN(2840),
      LN = eN(1666),
      BN = eN(2017),
      jN = eN(1373),
      TN = eN(1875),
      hN = eN(7375);

    function RN(NN, nN) {
      return {
        schematicId: NN.schematicId,
        name: NN.name,
        description: NN.description,
        gamePublished: nN,
        gameCategory: NN.gameCategory,
        defaultGamemode: NN.defaultGamemode,
        voidDeathHeight: NN.voidDeathHeight,
        disableKeepInventory: NN.disableKeepInventory,
        disableTpRequests: NN.disableTpRequests,
        disableLobbySpawn: NN.disableLobbySpawn,
        disableMobs: NN.disableMobs,
        disableSpawnProtection: NN.disableSpawnProtection,
        disableFallDamage: NN.disableFallDamage,
        worldBorder: NN.worldBorder,
        hideLobbyCode: NN.hideLobbyCode,
        enableSmpMarketplace: NN.enableSmpMarketplace,
        enableSurvivalGuns: NN.enableSurvivalGuns,
        enableSpawnReset: NN.enableSpawnReset,
        enableDayNight: NN.enableDayNight,
        persistWorld: NN.persistWorld,
        persistInventory: NN.persistInventory
      }
    }

    function XN(NN) {
      var nN, eN;
      let {
        onNavigateAway: XN,
        inSourceWorld: YN = !1,
        canManage: gN = !0,
        presetGameCategory: JN = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: iN
      } = (0, jN.b)(), wN = (0, TN.useNavigatePreserveSearch)(), [ZN, bN] = (0, tN.useState)({
        ...NN,
        gameCategory: null !== JN && void 0 !== JN ? JN : NN.gameCategory
      }), [GN, sN] = (0, tN.useState)("Enter"), [cN, oN] = (0, tN.useState)(void 0), [yN, CN] = (0, tN.useState)(!1), MN = (0, tN.useRef)(RN(NN, NN.gamePublished)), DN = (0, tN.useRef)(void 0), pN = "Enter" === GN, vN = null !== (nN = null === (eN = (0, hN.e)(gN).eligibility) || void 0 === eN ? void 0 : eN.publishSuspendedUntil) && void 0 !== nN ? nN : null, IN = iN.playerHasRank("developer") || iN.playerHasRank("admin") || "Enter" === GN && !1 !== ZN.schematicContainsSpawnBlock, SN = void 0 !== cN && cN !== DN.current || JSON.stringify(RN(ZN, ZN.gamePublished)) !== JSON.stringify(MN.current);

      function kN(NN, nN) {
        bN((eN => ({
          ...eN,
          [NN]: nN
        })))
      }
      const UN = (0, tN.useCallback)((NN => {
        DN.current = NN, oN(NN)
      }), []);

      function QN() {
        return (0, HN.z)((0, VN.v)(ZN.schematicId), ZN)
      }

      function lN(NN, nN) {
        sN("Loading");
        const eN = RN(ZN, NN),
          tN = cN !== DN.current ? cN : void 0;
        rN.d.updateSchematic(iN, eN, tN, nN).then((nN => {
          let {
            customTexturePackKey: tN
          } = nN;
          sN("Success"), kN("customTexturePackKey", tN), MN.current = eN, DN.current = void 0, oN(void 0), !NN || ZN.gamePublished || XN || BN.i.showGamePublished(ZN.name, QN()), setTimeout((() => {
            kN("gamePublished", NN), sN("Enter")
          }), 1e3)
        })).catch((NN => {
          if (NN instanceof uN.e && NN.errorMessageForUser === KN.L && void 0 === nN) return sN("Enter"), void CN(!0);
          var eN;
          (console.error("Failed to save schematic:", NN), sN("Error"), NN instanceof uN.e && NN.errorMessageForUser) && LN.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: NN.errorMessageForUser,
            textOpts: {
              subtitle: null !== (eN = NN.errorMessageTranslationParams) && void 0 !== eN ? eN : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            sN("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: ZN,
        updateSchematicData: kN,
        setTexturePack: oN,
        initializeTexturePack: UN,
        updateState: GN,
        formEnabled: pN,
        publishFormEnabled: IN,
        hasUnsavedChanges: SN,
        publishSuspendedUntil: vN,
        canEditSourceWorld: !YN,
        saveSchematic: lN,
        unpublishSchematic: function() {
          LN.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((NN => {
            !0 === NN && lN(!1)
          }))
        },
        askingPublishingPolicy: yN,
        answerPublishingPolicy: function(NN) {
          CN(!1), NN && lN(!0, KN.P)
        },
        editSourceWorld: function() {
          sN("Loading"), dN.d.getSourceWorld(ZN.schematicId).then((NN => {
            fN.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, FN.o)("other"), wN((0, ON.d)("classic", NN)), null === XN || void 0 === XN || XN()
          })).catch((NN => {
            console.error("Failed to get source world:", NN), sN("Error"), setTimeout((() => {
              sN("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          fN.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), wN(QN()), null === XN || void 0 === XN || XN()
        }
      }
    }
  },
  7356: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);