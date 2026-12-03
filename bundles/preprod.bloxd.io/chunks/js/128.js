export const id = 128;
export const ids = [128];
export const modules = {
  6576: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI,
      f: () => lI,
      g: () => cI
    });
    sI(6581);
    var WI = sI(1468),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1714),
      gI = (sI(73), sI(5778)),
      MI = sI(1747),
      OI = sI(1575);

    function lI(II) {
      let {
        children: RI,
        label: sI,
        className: QI,
        circleInfoText: gI,
        disabled: lI,
        onLabelClick: AI
      } = II;
      const {
        t: cI
      } = (0, WI.H)(), zI = (0, OI.jsxs)("div", {
        className: TI()("Label", {
          ClickableLabel: void 0 !== AI
        }),
        onClick: AI,
        children: [cI(sI), gI && (0, OI.jsx)(MI.b, {
          name: "circle-info"
        })]
      });
      return (0, OI.jsxs)("div", {
        className: TI()("LabeledInput", {
          [QI]: QI,
          DisabledLabelInput: lI
        }),
        children: [gI && (0, OI.jsx)(eI.g, {
          tooltipInner: (0, OI.jsx)("div", {
            className: "LabeledInputTooltip",
            children: cI(gI)
          }),
          children: zI
        }), !gI && zI, RI]
      })
    }

    function AI(II) {
      let {
        checked: RI,
        setChecked: sI,
        disabled: WI = !1
      } = II;
      return (0, OI.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": WI || void 0,
        onClick: II => {
          WI || sI(!RI)
        },
        children: (0, OI.jsx)(gI.b, {
          checked: RI,
          onChange: II => {
            sI(II.target.checked)
          },
          disabled: WI
        })
      })
    }

    function cI(II) {
      let {
        checked: RI,
        setChecked: sI,
        disabled: WI
      } = II;
      return (0, OI.jsx)("div", {
        className: TI()("SwitchContainer", {
          SwitchContainerDisabled: WI
        }),
        onClick: () => {
          WI || sI(!RI)
        },
        children: (0, OI.jsx)(gI.b, {
          className: "SwitchCheckbox",
          checked: RI,
          onChange: II => {
            sI(II.target.checked)
          },
          disabled: !!WI
        })
      })
    }
  },
  6588: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(6128),
      eI = sI(1468),
      gI = sI(1575);
    const MI = [...TI.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function OI(II) {
      const {
        disabled: RI,
        hideWrapper: sI
      } = II, {
        t: WI
      } = (0, eI.H)(), OI = II.advancedMode ? MI.map((RI => [RI, II.callbacks[RI]])) : TI.j.map((RI => [RI, II.callbacks[RI]])), AI = (0, gI.jsx)("div", {
        className: QI()("PluginsGrid", {
          SectionBody: !sI
        }),
        children: OI.map((II => {
          let [sI, WI] = II;
          return (0, gI.jsx)(lI, {
            plugin: sI,
            callbacks: WI,
            disabled: RI
          }, sI)
        }))
      });
      return sI ? AI : (0, gI.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, gI.jsx)("div", {
          className: "SectionTitle",
          children: WI("worldBuilder:pluginsSection")
        }), AI]
      })
    }

    function lI(II) {
      let {
        plugin: RI,
        callbacks: {
          isEnabled: sI,
          lH: WI
        },
        disabled: TI
      } = II;
      const {
        t: MI
      } = (0, eI.H)(), OI = sI();
      return (0, gI.jsxs)("div", {
        className: QI()("PluginCard", {
          PluginCardEnabled: OI,
          PluginCardDisabledForm: TI
        }),
        "data-pad-focusable": !0,
        "aria-disabled": TI || void 0,
        onClick: () => {
          TI || WI(!OI)
        },
        children: [(0, gI.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, gI.jsx)("img", {
            src: `/textures/games/classic/customGames/${RI}.png`,
            alt: RI
          })
        }), (0, gI.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, gI.jsx)("div", {
            className: "PluginCardTitle",
            children: MI(AI[RI])
          }), (0, gI.jsx)("div", {
            className: "PluginCardDescription",
            children: MI(cI[RI])
          })]
        }), (0, gI.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: MI(OI ? "general:on" : "general:off")
        })]
      })
    }
    const AI = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      cI = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6602: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1468),
      eI = sI(1747),
      gI = sI(1575);

    function MI(II) {
      let {
        textKey: RI,
        allowed: sI
      } = II;
      const {
        t: WI
      } = (0, TI.H)();
      return (0, gI.jsxs)("li", {
        className: QI()("PolicyListItem", sI ? "Allowed" : "NotAllowed"),
        children: [(0, gI.jsx)(eI.b, {
          name: sI ? "check" : "x"
        }), (0, gI.jsx)("span", {
          children: WI(RI)
        })]
      })
    }

    function OI(II) {
      let {
        allowed: RI,
        notAllowed: sI
      } = II;
      return (0, gI.jsxs)("ul", {
        className: "PolicyList",
        children: [RI.map((II => (0, gI.jsx)(MI, {
          textKey: II,
          allowed: !0
        }, II))), sI.map((II => (0, gI.jsx)(MI, {
          textKey: II,
          allowed: !1
        }, II)))]
      })
    }
  },
  6598: (II, RI, sI) => {
    sI.d(RI, {
      b: () => bI,
      f: () => xI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(95),
      gI = sI(3448),
      MI = sI(1468),
      OI = sI(6576),
      lI = sI(1747),
      AI = sI(1710),
      cI = sI(1829),
      zI = sI(6069),
      JI = sI(6602),
      qI = sI(1575);

    function XI(II) {
      return (0, eI.createPortal)((0, qI.jsx)(AI.e, {
        ...II
      }), document.body)
    }
    const wI = gI.y.map((II => `worldBuilder:publishingPolicy_${II}`)),
      EI = Object.keys(gI.B).map((II => `worldBuilder:publishingPolicy_${II}`));

    function kI(II) {
      let {
        onScrolledToEnd: RI
      } = II;
      const sI = (0, WI.useRef)(null),
        {
          after: QI
        } = (0, zI.f)(sI, "y");
      return (0, WI.useEffect)((() => {
        QI || null === RI || void 0 === RI || RI()
      }), [QI, RI]), (0, qI.jsx)("div", {
        ref: sI,
        className: TI()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: QI
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, qI.jsx)(JI.b, {
          allowed: wI,
          notAllowed: EI
        })
      })
    }

    function bI(II) {
      let {
        onAnswer: RI
      } = II;
      const [sI, QI] = (0, WI.useState)(!1), [TI, eI] = (0, WI.useState)(!1), gI = (0, WI.useCallback)((() => {
        eI(!0)
      }), []);
      return (0, qI.jsx)(XI, {
        close: () => {
          RI(!1)
        },
        disableExitButton: !0,
        body: (0, qI.jsxs)(AI.k, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !sI,
            onClick: () => {
              RI(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              RI(!1)
            }
          },
          children: [(0, qI.jsx)(kI, {
            onScrolledToEnd: gI
          }), (0, qI.jsx)(OI.f, {
            className: "PublishingPolicyAgree",
            label: TI ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !TI,
            onLabelClick: () => {
              QI(!sI)
            },
            children: (0, qI.jsx)(OI.c, {
              checked: sI,
              setChecked: QI,
              disabled: !TI
            })
          })]
        })
      })
    }

    function xI() {
      const {
        t: II
      } = (0, MI.H)(), [RI, sI] = (0, WI.useState)(!1);
      return (0, qI.jsxs)(qI.Fragment, {
        children: [(0, qI.jsxs)(cI.V, {
          className: "PublishingPolicyLink",
          onClick: () => {
            sI(!0)
          },
          children: [(0, qI.jsx)(lI.b, {
            name: "shield-halved"
          }), " ", II("worldBuilder:publishingPolicy")]
        }), RI && (0, qI.jsx)(XI, {
          close: () => {
            sI(!1)
          },
          body: (0, qI.jsx)(AI.k, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, qI.jsx)(kI, {})
          })
        })]
      })
    }
  },
  6571: (II, RI, sI) => {
    sI.d(RI, {
      j: () => AR,
      e: () => lR,
      h: () => OR,
      n: () => cR
    });
    var WI = sI(73),
      QI = sI(1703),
      TI = sI(1829),
      eI = sI(2129),
      gI = sI(1468),
      MI = sI(1845),
      OI = sI(1714),
      lI = sI(1747),
      AI = sI(1498),
      cI = sI(1368),
      zI = sI.n(cI),
      JI = sI(406),
      qI = sI(6128),
      XI = sI(1511),
      wI = sI(6576),
      EI = sI(5064),
      kI = sI(6588),
      bI = sI(1575);

    function xI(II) {
      let {
        icon: RI,
        title: sI,
        disabled: WI,
        children: QI
      } = II;
      return (0, bI.jsxs)("div", {
        className: zI()("ManageCard", {
          ManageCardDisabled: WI
        }),
        children: [(0, bI.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, bI.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, bI.jsx)(lI.b, {
              name: RI
            })
          }), (0, bI.jsx)("div", {
            children: (0, bI.jsx)("h2", {
              className: "ManageCardTitle",
              children: sI
            })
          })]
        }), (0, bI.jsxs)("div", {
          className: "ManageCardBody",
          children: [QI, WI && (0, bI.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function SI(II) {
      let {
        label: RI,
        caption: sI,
        children: WI
      } = II;
      return (0, bI.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, bI.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: RI
        }), WI, sI && (0, bI.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: sI
        })]
      })
    }

    function HI(II) {
      let {
        label: RI,
        caption: sI,
        disabled: WI,
        children: QI
      } = II;
      return (0, bI.jsxs)("div", {
        className: zI()("ManageField", {
          ManageFieldDisabled: WI
        }),
        children: [(0, bI.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, bI.jsx)("div", {
            className: "ManageFieldLabel",
            children: RI
          }), (0, bI.jsx)("div", {
            className: "ManageFieldCaption",
            children: sI
          })]
        }), (0, bI.jsx)("div", {
          className: "ManageFieldControl",
          children: QI
        })]
      })
    }

    function pI(II) {
      var RI, sI;
      let {
        schematicData: WI,
        updateSchematicData: QI,
        publishFormEnabled: TI,
        formEnabled: eI
      } = II;
      const {
        t: MI
      } = (0, gI.H)(), OI = !TI, lI = {
        tpRequests: {
          isEnabled: () => !WI.disableTpRequests,
          lH: II => QI("disableTpRequests", !II)
        },
        spawnProtection: {
          isEnabled: () => !WI.disableSpawnProtection,
          lH: II => QI("disableSpawnProtection", !II)
        },
        spawnReset: {
          isEnabled: () => !!WI.enableSpawnReset,
          lH: II => QI("enableSpawnReset", II)
        },
        smpMarketplace: {
          isEnabled: () => !!WI.enableSmpMarketplace,
          lH: II => QI("enableSmpMarketplace", II)
        },
        survivalGuns: {
          isEnabled: () => !!WI.enableSurvivalGuns,
          lH: II => QI("enableSurvivalGuns", II)
        },
        fallDamage: {
          isEnabled: () => !WI.disableFallDamage,
          lH: II => QI("disableFallDamage", !II)
        },
        dayNight: {
          isEnabled: () => !!WI.enableDayNight,
          lH: II => QI("enableDayNight", II)
        }
      };
      return (0, bI.jsxs)(bI.Fragment, {
        children: [!1 === WI.schematicContainsSpawnBlock && (0, bI.jsx)("div", {
          className: "ManageWarningBanner",
          children: MI("worldBuilder:mustContainSpawnBlock")
        }), (0, bI.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, bI.jsxs)(xI, {
            icon: "globe",
            title: MI("worldBuilder:worldRulesSection"),
            disabled: !eI,
            children: [(0, bI.jsx)(HI, {
              label: MI("classic:defaultGamemode"),
              caption: MI("classic:defaultGamemodeDescription"),
              disabled: OI,
              children: (0, bI.jsx)(EI.b, {
                controlClassName: "ManageDropdown",
                options: qI.G.map((II => ({
                  value: II,
                  label: JI.u[II]
                }))),
                value: WI.defaultGamemode,
                onChange: II => QI("defaultGamemode", II.value)
              })
            }), (0, bI.jsx)(HI, {
              label: MI("classic:voidDeathHeight"),
              caption: MI("classic:voidDeathHeightDescription"),
              disabled: OI,
              children: (0, bI.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, bI.jsx)("input", {
                  type: "number",
                  max: XI.z,
                  value: null !== (RI = WI.voidDeathHeight) && void 0 !== RI ? RI : "",
                  onChange: II => {
                    const RI = parseInt(II.target.value);
                    QI("voidDeathHeight", RI)
                  }
                }), (0, bI.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: MI("worldBuilder:blocksUnit")
                })]
              })
            }), (0, bI.jsx)(HI, {
              label: MI("classic:worldBorder"),
              caption: MI("classic:worldBorderDescription"),
              disabled: OI,
              children: (0, bI.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, bI.jsx)("input", {
                  type: "number",
                  min: XI.H,
                  max: XI.A,
                  placeholder: MI("worldBuilder:noWorldBorderLimit"),
                  value: null !== (sI = WI.worldBorder) && void 0 !== sI ? sI : "",
                  onChange: II => {
                    const RI = parseInt(II.target.value);
                    QI("worldBorder", isNaN(RI) ? null : RI)
                  }
                }), (0, bI.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: MI("worldBuilder:blocksUnit")
                })]
              })
            }), (0, bI.jsx)(HI, {
              label: MI("classic:disableMobs"),
              caption: MI("classic:disableMobsDescription"),
              disabled: OI,
              children: (0, bI.jsx)(wI.g, {
                checked: WI.disableMobs,
                setChecked: II => QI("disableMobs", II),
                disabled: OI
              })
            })]
          }), (0, bI.jsxs)(xI, {
            icon: "user-group",
            title: MI("worldBuilder:playerAndLobbySection"),
            disabled: !eI,
            children: [(0, bI.jsx)(HI, {
              label: MI("classic:disableKeepInventory"),
              caption: MI("classic:disableKeepInventoryDescription"),
              disabled: OI,
              children: (0, bI.jsx)(wI.g, {
                checked: WI.disableKeepInventory,
                setChecked: II => QI("disableKeepInventory", II),
                disabled: OI
              })
            }), (0, bI.jsx)(HI, {
              label: MI("classic:persistInventory"),
              caption: MI("classic:persistInventoryDescription"),
              disabled: OI,
              children: (0, bI.jsx)(EI.b, {
                controlClassName: "ManageDropdown",
                options: qI.m.map((II => ({
                  value: II,
                  label: JI.g[II]
                }))),
                value: WI.persistInventory,
                onChange: II => QI("persistInventory", II.value)
              })
            }), (0, bI.jsx)(HI, {
              label: MI("classic:persistWorld"),
              caption: MI("classic:persistWorldDescription"),
              disabled: OI,
              children: (0, bI.jsx)(wI.g, {
                checked: WI.persistWorld,
                setChecked: II => QI("persistWorld", II),
                disabled: OI
              })
            }), (0, bI.jsx)(HI, {
              label: MI("classic:disableLobbySpawn"),
              caption: MI("classic:disableLobbySpawnDescription"),
              disabled: OI,
              children: (0, bI.jsx)(wI.g, {
                checked: WI.disableLobbySpawn,
                setChecked: II => QI("disableLobbySpawn", II),
                disabled: OI
              })
            }), (0, bI.jsx)(HI, {
              label: MI("classic:hideLobbyCode"),
              caption: MI("classic:hideLobbyCodeDescription"),
              disabled: OI,
              children: (0, bI.jsx)(wI.g, {
                checked: WI.hideLobbyCode,
                setChecked: II => QI("hideLobbyCode", II),
                disabled: OI
              })
            })]
          })]
        }), (0, bI.jsx)(xI, {
          icon: "layer-group",
          title: MI("worldBuilder:pluginsSection"),
          disabled: !eI,
          children: (0, bI.jsx)(kI.b, {
            callbacks: lI,
            disabled: OI,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var vI = sI(6593),
      KI = sI(2001),
      rI = sI(1895),
      dI = sI(2763),
      jI = sI(1388),
      nI = sI(6546),
      ZI = sI(6615),
      LI = sI(1838),
      CI = sI(6611),
      FI = sI(6602);
    const iI = 50,
      mI = .3;
    async function VI(II) {
      const RI = await
      function(II) {
        return new Promise(((RI, sI) => {
          const WI = new FileReader;
          WI.onload = () => RI(WI.result), WI.onerror = sI, WI.readAsDataURL(II)
        }))
      }(II), sI = await
      function(II) {
        return new Promise(((RI, sI) => {
          const WI = new Image;
          WI.onload = () => RI(WI), WI.onerror = () => sI(new Error("Failed to load image")), WI.src = II
        }))
      }(RI);
      if (sI.naturalHeight > sI.naturalWidth) throw new DI;
      const WI = 1024 * iI,
        {
          dataUrl: QI,
          finalQuality: TI
        } = function(II, RI) {
          const sI = document.createElement("canvas");
          sI.width = II.naturalWidth, sI.height = II.naturalHeight, sI.getContext("2d").drawImage(II, 0, 0);
          let WI = .92,
            QI = sI.toDataURL("image/jpeg", WI);
          for (; .75 * QI.length > RI && WI > .05;) WI -= .05, QI = sI.toDataURL("image/jpeg", WI);
          return {
            dataUrl: QI,
            finalQuality: WI
          }
        }(sI, WI);
      if (Math.ceil(.75 * QI.length) > WI) throw new BI;
      return {
        base64Jpg: QI,
        heavilyCompressed: TI < mI
      }
    }
    class DI extends Error {}
    class BI extends Error {}

    function tI(II) {
      var RI;
      let {
        schematicId: sI,
        hasReadUploadPolicy: QI,
        onPolicyValidationError: MI,
        onThumbnailReady: OI
      } = II;
      const {
        t: cI
      } = (0, gI.H)(), [JI, qI] = (0, WI.useState)(null), [XI, wI] = (0, WI.useState)(""), [EI, kI] = (0, WI.useState)(""), [xI, SI] = (0, WI.useState)(!0), [HI, pI] = (0, WI.useState)(!1), vI = (0, WI.useRef)(!1), [KI, rI] = (0, WI.useState)(null), [dI, jI] = (0, WI.useState)(!1), [nI, LI] = (0, WI.useState)(!1), CI = (0, WI.useRef)(0), {
        getRootProps: FI,
        getInputProps: iI,
        isDragActive: mI
      } = (0, ZI.d)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async II => {
          if (0 === II.length) return;
          const RI = II[0],
            sI = ++CI.current;
          rI(null), jI(!1), qI(null), wI(RI.name);
          try {
            const II = await VI(RI);
            if (sI !== CI.current) return;
            qI(II), jI(II.heavilyCompressed)
          } catch (WI) {
            if (sI !== CI.current) return;
            rI(cI(WI instanceof DI ? "thumbnail:portraitImagesNotAllowed" : WI instanceof BI ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), tI = XI.length <= 30 ? XI : `${XI.slice(0,27)}...`, fI = null !== (RI = null === JI || void 0 === JI ? void 0 : JI.base64Jpg) && void 0 !== RI ? RI : null, YI = EI.trim(), UI = YI.length >= AI.j && YI.length <= AI.f, GI = nI && !JI && !KI, uI = nI && !UI;
      return (0, bI.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, bI.jsxs)("div", {
          ...FI({
            className: zI()("ThumbnailUploadDropzone", {
              ActiveDrag: mI,
              ValidationError: GI
            })
          }),
          children: [(0, bI.jsx)("input", {
            ...iI()
          }), !mI && fI ? (0, bI.jsxs)(bI.Fragment, {
            children: [(0, bI.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, bI.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, bI.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, bI.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, bI.jsx)("img", {
                    src: fI,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, bI.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, bI.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, bI.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, bI.jsx)("img", {
                    src: fI,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, bI.jsxs)("div", {
              children: [(0, bI.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: tI
              }), (0, bI.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: cI("thumbnail:preview")
              })]
            })]
          }) : (0, bI.jsxs)(bI.Fragment, {
            children: [(0, bI.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, bI.jsx)(lI.b, {
                name: "image"
              })
            }), (0, bI.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: cI("thumbnail:dragImageHere")
            })]
          })]
        }), GI && (0, bI.jsx)("div", {
          className: "ThumbnailUploadError",
          children: cI("thumbnail:imageRequired")
        }), (0, bI.jsx)(eI.d, {
          className: zI()("ThumbnailUploadNameInput", {
            ValidationError: uI
          }),
          placeholderText: cI("thumbnail:thumbnailName"),
          defaultValue: EI,
          onValueChange: II => {
            kI(II)
          },
          maxLength: AI.f
        }), uI && (0, bI.jsx)("div", {
          className: "ThumbnailUploadError",
          children: cI("thumbnail:nameRequired", {
            min: AI.j,
            max: AI.f
          })
        }), (0, bI.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, bI.jsx)("input", {
            type: "checkbox",
            checked: xI,
            onChange: II => {
              SI(II.target.checked)
            }
          }), cI("thumbnail:setAsThumbnailOnceApproved")]
        }), dI && (0, bI.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: cI("thumbnail:heavyCompressionWarning")
        }), KI && (0, bI.jsx)("div", {
          className: "ThumbnailUploadError",
          children: KI
        }), (0, bI.jsx)(TI.s, {
          disabled: HI,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (LI(!0), !vI.current && JI && UI && QI) {
              vI.current = !0, pI(!0), rI(null);
              try {
                await OI(JI.base64Jpg, YI, xI ? sI : null)
              } catch (II) {
                rI(II.errorMessageForUser ? cI(II.errorMessageForUser, II.errorMessageTranslationParams) : cI("thumbnail:failedToUploadImage"))
              } finally {
                vI.current = !1, pI(!1)
              }
            } else QI || MI()
          },
          children: cI(HI ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const fI = 2e3;

    function YI(II) {
      let {
        schematicId: RI,
        ownedThumbnailCount: sI,
        onClose: QI,
        onThumbnailReady: TI
      } = II;
      const {
        t: eI
      } = (0, gI.H)(), {
        userContext: OI
      } = (0, jI.b)(), [cI, JI] = (0, WI.useState)(!1), [qI, XI] = (0, WI.useState)(!1), [wI, EI] = (0, WI.useState)(!1), kI = (0, WI.useRef)(), {
        loading: xI,
        eligibility: SI
      } = (0, CI.c)(), HI = (0, CI.g)();
      (0, WI.useEffect)((() => () => {
        clearTimeout(kI.current)
      }), []);
      const pI = [];
      OI.isLoggedIn() || pI.push(eI("thumbnail:mustBeLoggedInToUpload")), sI >= AI.W && pI.push(eI("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: AI.W
      }));
      const vI = null === SI || void 0 === SI ? void 0 : SI.thumbnailUploadWait;
      if (vI && pI.push(HI("accountAge" === vI.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", vI.until)), !cI && pI.length > 0) return (0, bI.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, bI.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: eI("thumbnail:cannotUploadThumbnail")
        }), pI.map((II => (0, bI.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, bI.jsx)(lI.b, {
            name: "triangle-exclamation"
          }), (0, bI.jsx)("span", {
            children: II
          })]
        }, II)))]
      });
      if (xI) return (0, bI.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, bI.jsx)(MI.b, {})
      });
      return (0, bI.jsxs)("div", {
        className: zI()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: cI
        }),
        children: [cI && (0, bI.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, bI.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, bI.jsx)(lI.b, {
              name: "check"
            }), (0, bI.jsx)(LI.b, {})]
          }), (0, bI.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: eI("thumbnail:thumbnailUploaded")
          })]
        }), (0, bI.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: eI("thumbnail:uploadThumbnail")
        }), (0, bI.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, bI.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, bI.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: eI("thumbnail:chooseImage", {
                maxSizeKb: iI
              })
            }), (0, bI.jsx)(tI, {
              schematicId: RI,
              hasReadUploadPolicy: qI,
              onPolicyValidationError: () => {
                EI(!0)
              },
              onThumbnailReady: async (II, RI, sI) => {
                await TI(II, RI, sI), JI(!0), kI.current = setTimeout(QI, fI)
              }
            })]
          }), (0, bI.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, bI.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: eI("thumbnail:uploadPolicy")
            }), (0, bI.jsx)(FI.b, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, bI.jsxs)("label", {
              className: zI()("ThumbnailUploadCheckbox Policy", {
                ValidationError: wI && !qI
              }),
              children: [(0, bI.jsx)("input", {
                type: "checkbox",
                checked: qI,
                onChange: II => {
                  XI(II.target.checked)
                }
              }), eI("thumbnail:agreeToUploadPolicy")]
            }), wI && !qI && (0, bI.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: eI("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function UI(II) {
      let {
        imageUrl: RI,
        thumbnailName: sI,
        onClose: WI
      } = II;
      const {
        t: QI
      } = (0, gI.H)();
      return (0, bI.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, bI.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: QI("thumbnail:deleteThumbnail")
        }), (0, bI.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== RI && (0, bI.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: RI,
            alt: sI
          }), (0, bI.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: sI
          })]
        }), (0, bI.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: QI("thumbnail:deleteThumbnailConfirmation")
        }), (0, bI.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, bI.jsxs)(TI.R, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => WI(!0),
            children: [(0, bI.jsx)(lI.b, {
              name: "trash-can"
            }), " ", QI("general:delete")]
          }), (0, bI.jsx)(TI.k, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => WI(!1),
            children: QI("general:cancel")
          })]
        })]
      })
    }
    var GI = sI(252);
    const uI = ["thumbnail:policyFollowGuidelines"],
      NI = {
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
          policyRows: uI,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: uI,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: uI,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function aI(II) {
      let {
        rejectedThumbnails: RI,
        isAcknowledging: sI,
        onAcknowledge: WI
      } = II;
      const {
        t: QI
      } = (0, gI.H)();
      return (0, bI.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, bI.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: QI("thumbnail:rejectedByModerators")
        }), RI.map((II => (0, bI.jsx)(oI, {
          rejected: II
        }, II.thumbnail.id))), (0, bI.jsx)(TI.s, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: WI,
          disabled: sI,
          children: sI ? (0, bI.jsx)(MI.b, {}) : QI("thumbnail:gotIt")
        })]
      })
    }

    function oI(II) {
      var RI;
      let {
        rejected: {
          thumbnail: sI,
          rejection: WI
        }
      } = II;
      const {
        t: QI
      } = (0, gI.H)(), TI = null !== (RI = (0, GI.c)(NI, WI.policyId)) && void 0 !== RI ? RI : NI["custom-game-bad-thumbnail"], eI = new Date(WI.at).toLocaleDateString();
      return (0, bI.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, bI.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== sI.preview && (0, bI.jsx)("img", {
            src: sI.preview,
            alt: sI.name
          }), null === sI.preview && (0, bI.jsx)(lI.b, {
            name: "image-slash"
          })]
        }), (0, bI.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, bI.jsx)("div", {
            className: "RejectedThumbnailName",
            children: sI.name
          }), (0, bI.jsx)("div", {
            children: null !== WI.gameName ? QI("thumbnail:rejectedGameAndDate", {
              game: WI.gameName,
              date: eI
            }) : eI
          }), null !== WI.reason && (0, bI.jsx)("div", {
            children: QI("creatorModeration:moderatorNote", {
              reason: WI.reason
            })
          }), TI.policyRows.length > 0 && (0, bI.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: TI.policyRows.map((II => (0, bI.jsxs)("li", {
              children: [(0, bI.jsx)(lI.b, {
                name: "x"
              }), (0, bI.jsx)("span", {
                children: QI(II)
              })]
            }, II)))
          }), (0, bI.jsxs)("div", {
            children: [null !== TI.example && null === WI.reason && `${QI(TI.example)} `, QI(TI.fix)]
          })]
        })]
      })
    }
    var PI = sI(1475);

    function yI(II) {
      return null !== II.preview ? II.preview : II.approved ? `${PI.clientSideServerUrls.s3Url}/${(0,KI.g)(II.id)}` : null
    }

    function hI(II) {
      return null !== II.pendingKey ? {
        pendingKey: II.pendingKey
      } : {
        thumbnailId: II.id
      }
    }

    function IR(II) {
      var RI, sI;
      let {
        schematicData: eI,
        updateSchematicData: OI,
        publishFormEnabled: AI,
        onClose: cI
      } = II;
      const {
        t: JI
      } = (0, gI.H)(), {
        userContext: qI,
        isUserContextUpdating: XI
      } = (0, jI.b)(), wI = (0, dI.b)(), [EI, kI] = (0, WI.useState)([]), [xI, SI] = (0, WI.useState)([]), [HI, pI] = (0, WI.useState)(!0), [vI, KI] = (0, WI.useState)(!1), [ZI, LI] = (0, WI.useState)(null !== (RI = eI.customThumbnailId) && void 0 !== RI ? RI : null), [CI, FI] = (0, WI.useState)(null), iI = (0, WI.useRef)(null !== (sI = eI.customThumbnailId) && void 0 !== sI ? sI : null), mI = (0, WI.useRef)(0), VI = (0, WI.useRef)(null), DI = (0, WI.useRef)(null), BI = (0, WI.useRef)(null), tI = (0, WI.useRef)(!1);

      function fI(II, RI) {
        BI.current && (clearTimeout(BI.current), BI.current = null), FI(II), null !== II && RI && (BI.current = setTimeout((() => {
          FI(null), BI.current = null
        }), 5e3))
      }(0, WI.useEffect)((() => () => {
        clearTimeout(DI.current), clearTimeout(BI.current)
      }), []);
      const GI = (0, WI.useCallback)((() => {
        pI(!0), rI.c.getOwnedThumbnails(qI).then((II => {
          const RI = [],
            sI = [];
          for (const WI of II.thumbnails) WI.rejection ? RI.push({
            thumbnail: WI,
            rejection: WI.rejection
          }) : sI.push(WI);
          RI.sort(((II, RI) => RI.rejection.at - II.rejection.at)), sI.sort(((II, RI) => {
            const sI = II.approved ? 1 : 0,
              WI = (RI.approved ? 1 : 0) - sI;
            return 0 !== WI ? WI : RI.lastUpdatedAt - II.lastUpdatedAt
          })), SI(RI), kI(sI)
        })).catch((II => {
          console.error("Failed to fetch thumbnails:", II)
        })).finally((() => {
          pI(!1)
        }))
      }), [qI]);
      async function uI(II, RI, sI) {
        return rI.c.uploadSchematicThumbnail(qI, II, RI, sI).then((() => {
          fI({
            text: JI("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), GI()
        }))
      }

      function NI() {
        mI.current = Date.now(), DI.current = null;
        const II = VI.current;
        VI.current = null, fI({
          text: JI("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), rI.c.setSchematicThumbnail(qI, eI.schematicId, II).then((() => {
          wI.current && (fI({
            text: JI("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), iI.current = II, OI("customThumbnailId", II), OI("customThumbnailBlurhash", void 0), OI("customThumbnailVariants", void 0))
        })).catch((II => {
          wI.current && (fI({
            text: II.errorMessageForUser ? JI(II.errorMessageForUser, II.errorMessageTranslationParams) : JI("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), LI(iI.current))
        }))
      }

      function oI(II) {
        LI(II), VI.current = II;
        const RI = Date.now() - mI.current;
        RI >= 1e3 ? NI() : (fI({
          text: JI("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), DI.current || (DI.current = setTimeout((() => {
          NI()
        }), 1e3 - RI)))
      }
      return (0, WI.useEffect)((() => {
        !1 === XI && GI()
      }), [XI, GI]), (0, bI.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, bI.jsxs)("div", {
          className: "SectionTitle",
          children: [JI("thumbnail:gameThumbnail"), CI && (0, bI.jsx)("span", {
            className: zI()("ThumbnailActionMsg", `ThumbnailActionMsg--${CI.type}`),
            children: CI.text
          })]
        }), (0, bI.jsxs)("div", {
          className: "SectionBody",
          children: [xI.length > 0 && (0, bI.jsx)(aI, {
            rejectedThumbnails: xI,
            isAcknowledging: vI,
            onAcknowledge: async function() {
              KI(!0);
              const II = await Promise.allSettled(xI.map((II => {
                let {
                  thumbnail: RI
                } = II;
                return rI.c.deleteSchematicThumbnail(qI, hI(RI))
              })));
              if (!wI.current) return;
              KI(!1);
              const RI = II.filter((II => "rejected" === II.status));
              RI.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", RI), fI({
                text: JI("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), GI()
            }
          }), (0, bI.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, bI.jsxs)("div", {
              className: zI()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === ZI
              }),
              onClick: () => oI(null),
              children: [(0, bI.jsx)(nI.e, {
                game: {
                  schematicId: eI.schematicId,
                  imageBlurhash: eI.imageBlurhash
                }
              }), (0, bI.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: JI("general:default")
              })]
            }), HI && (0, bI.jsx)(MI.b, {}), EI.map((II => {
              var RI;
              const sI = yI(II);
              return (0, bI.jsxs)("div", {
                className: zI()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: II.approved && ZI === II.id,
                  ThumbnailGridItemPending: !II.approved
                }),
                onClick: () => {
                  II.approved && oI(II.id)
                },
                children: [null !== sI && (0, bI.jsx)("img", {
                  src: sI,
                  alt: II.name
                }), (0, bI.jsx)(TI.R, {
                  className: "ThumbnailDeleteButton",
                  onClick: RI => async function(II, RI) {
                    II.stopPropagation();
                    const sI = await QI.NotificationProvider.showCustomPopup({
                        body: II => (0, bI.jsx)(UI, {
                          imageUrl: yI(RI),
                          thumbnailName: RI.name,
                          onClose: RI => {
                            RI && (tI.current = !0), II()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: cI
                      }).getResult(),
                      WI = tI.current;
                    tI.current = !1, WI && !0 === sI && (wI.current && fI({
                      text: JI("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), rI.c.deleteSchematicThumbnail(qI, hI(RI)).then((() => {
                      wI.current && (fI({
                        text: JI("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== RI.id && iI.current === RI.id && oI(null), GI())
                    })).catch((II => {
                      wI.current && fI({
                        text: II.errorMessageForUser ? JI(II.errorMessageForUser, II.errorMessageTranslationParams) : JI("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(RI, II),
                  children: (0, bI.jsx)(lI.b, {
                    name: "trash-can"
                  })
                }), II.approved && (0, bI.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: II.name
                }), !II.approved && (0, bI.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, bI.jsx)(lI.b, {
                    name: "hourglass-clock"
                  })
                }), !II.approved && (0, bI.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [II.name, (0, bI.jsx)("br", {}), JI("thumbnail:pendingApproval")]
                })]
              }, null !== (RI = II.id) && void 0 !== RI ? RI : II.pendingKey)
            })), (0, bI.jsxs)("div", {
              className: zI()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !AI
              }),
              onClick: () => {
                AI && function(II) {
                  let {
                    schematicId: RI,
                    ownedThumbnailCount: sI,
                    onThumbnailReady: WI,
                    onClose: TI
                  } = II;
                  QI.NotificationProvider.showCustomPopup({
                    body: II => (0, bI.jsx)(YI, {
                      schematicId: RI,
                      ownedThumbnailCount: sI,
                      onClose: II,
                      onThumbnailReady: WI
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: TI,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: eI.schematicId,
                  ownedThumbnailCount: EI.length,
                  onThumbnailReady: uI,
                  onClose: cI
                })
              },
              children: [(0, bI.jsx)(lI.b, {
                name: "plus"
              }), (0, bI.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: JI("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var RR = sI(2784),
      sR = sI(6645),
      WR = sI(6649),
      QR = sI(6687);

    function TR(II) {
      let {
        schematicData: RI,
        setTexturePack: sI,
        initializeTexturePack: QI,
        publishFormEnabled: TI
      } = II;
      const {
        t: eI
      } = (0, gI.H)(), [MI, OI] = (0, WI.useState)(null), [lI, AI] = (0, WI.useState)(null), [cI, JI] = (0, WI.useState)(!1), qI = (0, dI.b)(), XI = TI && !cI, wI = RI.customTexturePackKey;

      function EI(II) {
        var RI;
        OI(II.metaData.id), AI(null !== (RI = II.metaData.fromFolderName) && void 0 !== RI ? RI : null), (II.metaData.id !== RR.n.CUSTOM || II.metaData.fromFolderName) && sI(II)
      }
      return (0, WI.useEffect)((() => {
        wI && (JI(!0), (0, sR.d)(wI).then((II => {
          var RI;
          qI.current && (II ? (OI(II.metaData.id), AI(null !== (RI = II.metaData.fromFolderName) && void 0 !== RI ? RI : null), QI(II)) : console.error(`No texture pack at ${wI}`))
        })).catch((II => {
          console.error("Error fetching texture pack: ", II)
        })).finally((() => {
          JI(!1)
        })))
      }), [wI, QI, qI]), (0, bI.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, bI.jsx)("div", {
          className: "SectionTitle",
          children: eI("customTexturePack:customTexturePack")
        }), (0, bI.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, bI.jsx)("div", {
            className: zI()("TexturePack", {
              Selected: null === MI && !cI,
              Disabled: !XI
            }),
            onClick: () => {
              XI && (OI(null), sI(null), AI(null))
            },
            children: (0, bI.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(RR.n).map((II => (0, bI.jsx)(WR.g, {
            id: II,
            isSelected: II === MI,
            setSelected: EI,
            disabled: !XI
          }, II)))]
        }), MI === RR.n.CUSTOM && (0, bI.jsx)(QR.e, {
          folderName: lI,
          onTexturePackUpdated: EI,
          disabled: !XI,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var eR = sI(6720);

    function gR(II) {
      var RI;
      let {
        gameCategory: sI,
        setGameCategory: WI,
        disabled: QI
      } = II;
      const eI = null !== (RI = (0, JI.vb)(sI)) && void 0 !== RI ? RI : "other";
      return (0, bI.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, bI.jsx)(wI.f, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: QI,
          children: (0, bI.jsx)(EI.b, {
            options: JI.nb.map((II => ({
              value: II,
              label: JI.mb[II]
            }))),
            value: eI,
            onChange: II => {
              II.value !== eI && WI(JI.fb[II.value][0])
            }
          })
        }), (0, bI.jsx)(wI.f, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: QI,
          children: (0, bI.jsx)("div", {
            className: "GameCategoryOptions",
            children: JI.fb[eI].map((II => (0, bI.jsx)(TI.V, {
              active: II === sI,
              onClick: () => {
                WI(II)
              },
              children: (0, JI.tb)(II)
            }, II)))
          })
        })]
      })
    }
    var MR = sI(6598);

    function OR(II) {
      let {
        editor: RI,
        onClose: sI
      } = II;
      const {
        t: WI
      } = (0, gI.H)(), {
        schematicData: QI,
        updateSchematicData: TI,
        publishFormEnabled: MI,
        formEnabled: OI
      } = RI;
      return (0, bI.jsxs)(bI.Fragment, {
        children: [(0, bI.jsxs)(xI, {
          icon: "pen-to-square",
          title: WI("worldBuilder:basicsSection"),
          disabled: !OI,
          children: [(0, bI.jsx)(SI, {
            label: WI("general:name"),
            caption: WI("worldBuilder:schematicNameTagsHint"),
            children: (0, bI.jsx)(eI.d, {
              className: "SchematicPageName",
              defaultValue: QI.name,
              onValueChange: II => TI("name", II),
              placeholderText: WI("worldBuilder:schematicNamePlaceholder"),
              maxLength: AI.pb
            })
          }), (0, bI.jsx)(SI, {
            label: WI("general:description"),
            children: (0, bI.jsx)(eI.d, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: QI.description,
              onValueChange: II => TI("description", II),
              placeholderText: WI("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: AI.mb
            })
          }), (0, bI.jsx)(gR, {
            gameCategory: QI.gameCategory,
            setGameCategory: II => TI("gameCategory", II),
            disabled: !MI
          }), !0 === QI.gamePublished && (0, bI.jsx)(IR, {
            schematicData: QI,
            updateSchematicData: TI,
            publishFormEnabled: MI,
            onClose: function() {
              null === sI || void 0 === sI || sI()
            }
          }), (0, bI.jsx)(MR.f, {})]
        }), (0, bI.jsx)(pI, {
          schematicData: QI,
          updateSchematicData: TI,
          publishFormEnabled: MI,
          formEnabled: OI
        }), !0 === QI.gamePublished && (0, bI.jsx)(xI, {
          icon: "palette",
          title: WI("worldBuilder:texturePackSection"),
          disabled: !OI,
          children: (0, bI.jsx)(TR, {
            schematicData: QI,
            setTexturePack: RI.setTexturePack,
            initializeTexturePack: RI.initializeTexturePack,
            publishFormEnabled: MI
          })
        })]
      })
    }

    function lR(II) {
      let {
        editor: RI
      } = II;
      const {
        t: sI
      } = (0, gI.H)(), {
        schematicData: WI,
        formEnabled: QI,
        hasUnsavedChanges: eI,
        publishSuspendedUntil: AI
      } = RI, cI = (0, CI.i)(), zI = !0 === WI.gamePublished ? AI : null, JI = QI && eI && null === zI;
      return (0, bI.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== zI && (0, bI.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: cI(zI)
        }), QI && eI && null === zI && (0, bI.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, bI.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), sI("worldBuilder:unsavedChanges")]
        }), (0, bI.jsx)(OI.g, {
          tooltipInner: (0, bI.jsx)("div", {
            className: "SaveButtonTooltip",
            children: sI(QI && !eI ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, bI.jsxs)(TI.g, {
            className: "SaveChangesButton",
            onClick: () => RI.saveSchematic(WI.gamePublished),
            disabled: !JI,
            children: [(0, bI.jsxs)("span", {
              className: QI ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, bI.jsx)(lI.b, {
                name: "wrench"
              }), " ", sI("worldBuilder:saveChanges")]
            }), !QI && (0, bI.jsx)(MI.b, {})]
          })
        })]
      })
    }

    function AR(II) {
      let {
        schematic: RI,
        onSchematicUpdate: sI,
        onClose: QI,
        inSourceWorld: eI,
        presetGameCategory: MI
      } = II;
      const {
        t: OI
      } = (0, gI.H)();

      function lI() {
        null === QI || void 0 === QI || QI()
      }
      const AI = (0, eR.b)(RI, {
        onNavigateAway: lI,
        inSourceWorld: eI,
        presetGameCategory: MI
      });
      return (0, WI.useEffect)((() => {
        null === sI || void 0 === sI || sI(AI.schematicData)
      }), [AI.schematicData, sI]), (0, bI.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, bI.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, bI.jsx)(TI.c, {
            onClick: lI,
            children: OI("worldBuilder:back")
          }), (0, bI.jsx)(xI, {
            icon: "rocket-launch",
            title: OI("worldBuilder:actionsSection"),
            disabled: !AI.formEnabled,
            children: (0, bI.jsx)(vI.c, {
              editor: AI
            })
          }), (0, bI.jsx)(OR, {
            editor: AI,
            onClose: lI
          })]
        }), (0, bI.jsx)(lR, {
          editor: AI
        })]
      })
    }

    function cR(II) {
      let {
        schematic: RI,
        onSchematicUpdate: sI,
        onClose: WI,
        inSourceWorld: TI,
        presetGameCategory: eI
      } = II;
      QI.NotificationProvider.showCustomPopup({
        body: II => (0, bI.jsx)(AR, {
          schematic: RI,
          onSchematicUpdate: sI,
          onClose: II,
          inSourceWorld: TI,
          presetGameCategory: eI
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: WI,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6593: (II, RI, sI) => {
    sI.d(RI, {
      c: () => zI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1468),
      eI = sI(1747),
      gI = sI(1829),
      MI = sI(1714),
      OI = sI(1845),
      lI = sI(6598),
      AI = sI(6611),
      cI = sI(1575);

    function zI(II) {
      let {
        editor: RI,
        className: sI,
        publishRefusal: WI = null
      } = II;
      const {
        t: zI
      } = (0, TI.H)(), {
        schematicData: JI,
        formEnabled: qI,
        publishFormEnabled: XI,
        publishSuspendedUntil: wI
      } = RI, EI = !qI || !XI, kI = (0, AI.i)();
      return (0, cI.jsxs)("div", {
        className: QI()("PublishButtonContainer", sI),
        children: [RI.canEditSourceWorld && (0, cI.jsxs)(gI.g, {
          onClick: RI.editSourceWorld,
          disabled: !qI,
          children: [(0, cI.jsx)(eI.b, {
            name: "edit"
          }), " ", zI("worldBuilder:editSourceWorld")]
        }), !JI.gamePublished && (0, cI.jsx)(MI.g, {
          tooltipInner: (0, cI.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== WI && void 0 !== WI ? WI : zI("worldBuilder:publishAsGameDescription")
          }),
          children: (0, cI.jsxs)(gI.s, {
            onClick: () => RI.saveSchematic(!0),
            disabled: EI || null !== WI || null !== wI,
            children: [(0, cI.jsx)(eI.b, {
              name: "rocket-launch"
            }), " ", zI("worldBuilder:publishAsGame"), " ", (0, cI.jsx)(eI.b, {
              name: "info-circle"
            })]
          })
        }), !0 === JI.gamePublished && (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsx)(MI.g, {
            tooltipInner: (0, cI.jsx)("div", {
              className: "PublishButtonTooltip",
              children: zI("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, cI.jsxs)(gI.R, {
              onClick: RI.unpublishSchematic,
              disabled: EI,
              children: [(0, cI.jsx)(eI.b, {
                name: "rocket-launch"
              }), " ", zI("worldBuilder:unpublishAsGame"), " ", (0, cI.jsx)(eI.b, {
                name: "info-circle"
              })]
            })
          }), (0, cI.jsxs)(gI.g, {
            onClick: RI.playGame,
            disabled: EI,
            children: [(0, cI.jsx)(eI.b, {
              name: "joystick"
            }), " ", zI("general:playGame")]
          })]
        }), !qI && (0, cI.jsx)(OI.b, {
          loaderType: "Secondary"
        }), !JI.gamePublished && null !== wI && (0, cI.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: kI(wI)
        }), RI.askingPublishingPolicy && (0, cI.jsx)(lI.b, {
          onAnswer: RI.answerPublishingPolicy
        })]
      })
    }
  },
  6645: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => TI
    });
    var WI = sI(1475),
      QI = sI(1895);
    async function TI(II, RI) {
      try {
        return await QI.c.getGame(II, RI, !0)
      } catch (sI) {
        if ((0, QI.d)(sI)) throw sI;
        return console.error("Failed to get game, asking again", sI), await QI.c.getGame(II, RI, !0)
      }
    }
    async function eI(II) {
      const RI = await fetch(`${WI.clientSideServerUrls.s3Url}/${II}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === RI.status || 403 === RI.status) return null;
      if (!RI.ok) throw new Error(`Failed to download the texture pack (${RI.status})`);
      return await RI.json()
    }
  },
  6611: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      g: () => MI,
      i: () => OI
    });
    var WI = sI(73),
      QI = sI(1895),
      TI = sI(1468),
      eI = sI(1388);

    function gI() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: RI
      } = (0, eI.b)(), [sI, TI] = (0, WI.useState)((() => ({
        loading: II && RI.isLoggedIn(),
        eligibility: null
      })));
      if ((0, WI.useEffect)((() => {
          if (!II || !RI.isLoggedIn()) return void TI({
            loading: !1,
            eligibility: null
          });
          let sI = !1;
          return QI.c.getCreatorEligibility(RI).then((II => {
            sI || TI({
              loading: !1,
              eligibility: II
            })
          })).catch((II => {
            console.warn("Failed to load creator eligibility", II), sI || TI({
              loading: !1,
              eligibility: null
            })
          })), () => {
            sI = !0
          }
        }), [RI, II]), null === sI.eligibility) return sI;
      const gI = Date.now(),
        {
          thumbnailUploadWait: MI,
          publishSuspendedUntil: OI
        } = sI.eligibility;
      return {
        loading: sI.loading,
        eligibility: {
          thumbnailUploadWait: null !== MI && MI.until > gI ? MI : null,
          publishSuspendedUntil: null !== OI && OI > gI ? OI : null
        }
      }
    }

    function MI() {
      const {
        t: II,
        selectedLanguage: RI
      } = (0, TI.H)();
      return (sI, WI) => II(sI, {
        date: (0, TI.f)(RI.code, sI, WI, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function OI() {
      const {
        t: II,
        selectedLanguage: RI
      } = (0, TI.H)();
      return sI => {
        const WI = "worldBuilder:publishSuspended";
        return II(WI, {
          date: (0, TI.f)(RI.code, WI, sI, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6720: (II, RI, sI) => {
    sI.d(RI, {
      b: () => kI
    });
    var WI = sI(73),
      QI = sI(1697),
      TI = sI(1326),
      eI = sI(197),
      gI = sI(3448),
      MI = sI(1956),
      OI = sI(30),
      lI = sI(2452),
      AI = sI(1895),
      cI = sI(6078),
      zI = sI(1703),
      JI = sI(2362),
      qI = sI(1388),
      XI = sI(1918),
      wI = sI(6611);

    function EI(II, RI) {
      return {
        schematicId: II.schematicId,
        name: II.name,
        description: II.description,
        gamePublished: RI,
        gameCategory: II.gameCategory,
        defaultGamemode: II.defaultGamemode,
        voidDeathHeight: II.voidDeathHeight,
        disableKeepInventory: II.disableKeepInventory,
        disableTpRequests: II.disableTpRequests,
        disableLobbySpawn: II.disableLobbySpawn,
        disableMobs: II.disableMobs,
        disableSpawnProtection: II.disableSpawnProtection,
        disableFallDamage: II.disableFallDamage,
        worldBorder: II.worldBorder,
        hideLobbyCode: II.hideLobbyCode,
        enableSmpMarketplace: II.enableSmpMarketplace,
        enableSurvivalGuns: II.enableSurvivalGuns,
        enableSpawnReset: II.enableSpawnReset,
        enableDayNight: II.enableDayNight,
        persistWorld: II.persistWorld,
        persistInventory: II.persistInventory
      }
    }

    function kI(II) {
      var RI, sI;
      let {
        onNavigateAway: kI,
        inSourceWorld: bI = !1,
        canManage: xI = !0,
        presetGameCategory: SI = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: HI
      } = (0, qI.b)(), pI = (0, XI.useNavigatePreserveSearch)(), [vI, KI] = (0, WI.useState)({
        ...II,
        gameCategory: null !== SI && void 0 !== SI ? SI : II.gameCategory
      }), [rI, dI] = (0, WI.useState)("Enter"), [jI, nI] = (0, WI.useState)(void 0), [ZI, LI] = (0, WI.useState)(!1), CI = (0, WI.useRef)(EI(II, II.gamePublished)), FI = (0, WI.useRef)(void 0), iI = "Enter" === rI, mI = null !== (RI = null === (sI = (0, wI.c)(xI).eligibility) || void 0 === sI ? void 0 : sI.publishSuspendedUntil) && void 0 !== RI ? RI : null, VI = HI.playerHasRank("developer") || HI.playerHasRank("admin") || "Enter" === rI && !1 !== vI.schematicContainsSpawnBlock, DI = void 0 !== jI && jI !== FI.current || JSON.stringify(EI(vI, vI.gamePublished)) !== JSON.stringify(CI.current);

      function BI(II, RI) {
        KI((sI => ({
          ...sI,
          [II]: RI
        })))
      }
      const tI = (0, WI.useCallback)((II => {
        FI.current = II, nI(II)
      }), []);

      function fI() {
        return (0, MI.w)((0, TI.w)(vI.schematicId), vI)
      }

      function YI(II, RI) {
        dI("Loading");
        const sI = EI(vI, II),
          WI = jI !== FI.current ? jI : void 0;
        AI.c.updateSchematic(HI, sI, WI, RI).then((RI => {
          let {
            customTexturePackKey: WI
          } = RI;
          dI("Success"), BI("customTexturePackKey", WI), CI.current = sI, FI.current = void 0, nI(void 0), !II || vI.gamePublished || kI || JI.d.showGamePublished(vI.name, fI()), setTimeout((() => {
            BI("gamePublished", II), dI("Enter")
          }), 1e3)
        })).catch((II => {
          if (II instanceof eI.c && II.errorMessageForUser === gI.E && void 0 === RI) return dI("Enter"), void LI(!0);
          var sI;
          (console.error("Failed to save schematic:", II), dI("Error"), II instanceof eI.c && II.errorMessageForUser) && zI.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: II.errorMessageForUser,
            textOpts: {
              subtitle: null !== (sI = II.errorMessageTranslationParams) && void 0 !== sI ? sI : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            dI("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: vI,
        updateSchematicData: BI,
        setTexturePack: nI,
        initializeTexturePack: tI,
        updateState: rI,
        formEnabled: iI,
        publishFormEnabled: VI,
        hasUnsavedChanges: DI,
        publishSuspendedUntil: mI,
        canEditSourceWorld: !bI,
        saveSchematic: YI,
        unpublishSchematic: function() {
          zI.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((II => {
            !0 === II && YI(!1)
          }))
        },
        askingPublishingPolicy: ZI,
        answerPublishingPolicy: function(II) {
          LI(!1), II && YI(!0, gI.F)
        },
        editSourceWorld: function() {
          dI("Loading"), cI.c.getSourceWorld(vI.schematicId).then((II => {
            lI.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, OI.j)("other"), pI((0, QI.c)("classic", II)), null === kI || void 0 === kI || kI()
          })).catch((II => {
            console.error("Failed to get source world:", II), dI("Error"), setTimeout((() => {
              dI("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          lI.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), pI(fI()), null === kI || void 0 === kI || kI()
        }
      }
    }
  },
  6581: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);