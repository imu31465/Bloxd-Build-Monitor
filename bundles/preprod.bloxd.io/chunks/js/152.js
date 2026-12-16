export const id = 152;
export const ids = [152];
export const modules = {
  7995: (II, JI, iI) => {
    iI.d(JI, {
      c: () => kI,
      g: () => xI,
      i: () => eI
    });
    var pI = iI(1639),
      rI = (iI(7998), iI(1566)),
      mI = iI(1427),
      EI = iI.n(mI),
      gI = iI(1868),
      wI = (iI(66), iI(6857)),
      MI = iI(1908),
      uI = iI(1453);

    function xI(II) {
      let {
        children: JI,
        label: iI,
        className: mI,
        circleInfoText: wI,
        disabled: xI,
        onLabelClick: kI
      } = II;
      const {
        t: eI
      } = (0, rI.D)(), PI = (0, uI.jsxs)(pI.d, {
        level: 2,
        surface: "panel",
        className: EI()("Label", {
          ClickableLabel: void 0 !== kI
        }),
        onClick: kI,
        children: [eI(iI), wI && (0, uI.jsx)(MI.d, {
          name: "circle-info"
        })]
      });
      return (0, uI.jsxs)("div", {
        className: EI()("LabeledInput", {
          [mI]: mI,
          DisabledLabelInput: xI
        }),
        children: [wI && (0, uI.jsx)(gI.g, {
          tooltipInner: (0, uI.jsx)("div", {
            className: "LabeledInputTooltip",
            children: eI(wI)
          }),
          children: PI
        }), !wI && PI, JI]
      })
    }

    function kI(II) {
      let {
        checked: JI,
        setChecked: iI,
        disabled: rI = !1,
        ariaLabel: mI
      } = II;
      return (0, uI.jsx)(pI.d, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": rI || void 0,
        onClick: II => {
          rI || iI(!JI)
        },
        children: (0, uI.jsx)(wI.b, {
          checked: JI,
          onChange: II => {
            iI(II.target.checked)
          },
          disabled: rI,
          ariaLabel: mI
        })
      })
    }

    function eI(II) {
      let {
        checked: JI,
        setChecked: iI,
        disabled: pI
      } = II;
      return (0, uI.jsx)("div", {
        className: EI()("SwitchContainer", {
          SwitchContainerDisabled: pI
        }),
        onClick: () => {
          pI || iI(!JI)
        },
        children: (0, uI.jsx)(wI.b, {
          checked: JI,
          onChange: II => {
            iI(II.target.checked)
          },
          disabled: !!pI
        })
      })
    }
  },
  8e3: (II, JI, iI) => {
    iI.d(JI, {
      b: () => uI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(7172),
      EI = iI(1566),
      gI = iI(1639),
      wI = iI(1453);
    const MI = [...mI.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function uI(II) {
      const {
        disabled: JI,
        hideWrapper: iI
      } = II, {
        t: pI
      } = (0, EI.D)(), rI = (II.advancedMode ? MI.map((JI => [JI, II.callbacks[JI]])) : mI.g.map((JI => [JI, II.callbacks[JI]]))).map((II => {
        let [iI, pI] = II;
        return (0, wI.jsx)(xI, {
          plugin: iI,
          callbacks: pI,
          disabled: JI
        }, iI)
      }));
      return iI ? (0, wI.jsx)("div", {
        className: "PluginsGrid",
        children: rI
      }) : (0, wI.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, wI.jsx)("div", {
          className: "SectionTitle",
          children: pI("worldBuilder:pluginsSection")
        }), (0, wI.jsx)(gI.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: rI
        })]
      })
    }

    function xI(II) {
      let {
        plugin: JI,
        callbacks: {
          isEnabled: iI,
          Iy: pI
        },
        disabled: mI
      } = II;
      const {
        t: MI
      } = (0, EI.D)(), uI = iI();
      return (0, wI.jsxs)(gI.d, {
        level: 2,
        className: rI()("PluginCard", {
          PluginCardEnabled: uI,
          PluginCardDisabledForm: mI
        }),
        "data-pad-focusable": !0,
        "aria-disabled": mI || void 0,
        onClick: () => {
          mI || pI(!uI)
        },
        children: [(0, wI.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, wI.jsx)("img", {
            src: `/textures/games/classic/customGames/${JI}.png`,
            alt: JI
          })
        }), (0, wI.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, wI.jsx)("div", {
            className: "PluginCardTitle",
            children: MI(kI[JI])
          }), (0, wI.jsx)("div", {
            className: "PluginCardDescription",
            children: MI(eI[JI])
          })]
        }), (0, wI.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: MI(uI ? "general:on" : "general:off")
        })]
      })
    }
    const kI = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      eI = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8021: (II, JI, iI) => {
    iI.d(JI, {
      d: () => MI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1566),
      EI = iI(1908),
      gI = iI(1453);

    function wI(II) {
      let {
        textKey: JI,
        allowed: iI
      } = II;
      const {
        t: pI
      } = (0, mI.D)();
      return (0, gI.jsxs)("li", {
        className: rI()("PolicyListItem", iI ? "Allowed" : "NotAllowed"),
        children: [(0, gI.jsx)(EI.d, {
          name: iI ? "check" : "x"
        }), (0, gI.jsx)("span", {
          children: pI(JI)
        })]
      })
    }

    function MI(II) {
      let {
        allowed: JI,
        notAllowed: iI
      } = II;
      return (0, gI.jsxs)("ul", {
        className: "PolicyList",
        children: [JI.map((II => (0, gI.jsx)(wI, {
          textKey: II,
          allowed: !0
        }, II))), iI.map((II => (0, gI.jsx)(wI, {
          textKey: II,
          allowed: !1
        }, II)))]
      })
    }
  },
  8013: (II, JI, iI) => {
    iI.d(JI, {
      b: () => hI,
      e: () => ZI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(88),
      gI = iI(4046),
      wI = iI(1566),
      MI = iI(7995),
      uI = iI(1908),
      xI = iI(1866),
      kI = iI(2008),
      eI = iI(7136),
      PI = iI(8021),
      DI = iI(1453);

    function LI(II) {
      return (0, EI.createPortal)((0, DI.jsx)(xI.c, {
        ...II
      }), document.body)
    }
    const XI = gI.x.map((II => `worldBuilder:publishingPolicy_${II}`)),
      HI = Object.keys(gI.B).map((II => `worldBuilder:publishingPolicy_${II}`));

    function qI(II) {
      let {
        onScrolledToEnd: JI
      } = II;
      const iI = (0, pI.useRef)(null),
        {
          after: rI
        } = (0, eI.e)(iI, "y");
      return (0, pI.useEffect)((() => {
        rI || null === JI || void 0 === JI || JI()
      }), [rI, JI]), (0, DI.jsx)("div", {
        ref: iI,
        className: mI()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: rI
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, DI.jsx)(PI.d, {
          allowed: XI,
          notAllowed: HI
        })
      })
    }

    function hI(II) {
      let {
        onAnswer: JI
      } = II;
      const [iI, rI] = (0, pI.useState)(!1), [mI, EI] = (0, pI.useState)(!1), gI = (0, pI.useCallback)((() => {
        EI(!0)
      }), []);
      return (0, DI.jsx)(LI, {
        close: () => {
          JI(!1)
        },
        disableExitButton: !0,
        body: (0, DI.jsxs)(xI.f, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !iI,
            onClick: () => {
              JI(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              JI(!1)
            }
          },
          children: [(0, DI.jsx)(qI, {
            onScrolledToEnd: gI
          }), (0, DI.jsx)(MI.g, {
            className: "PublishingPolicyAgree",
            label: mI ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !mI,
            onLabelClick: () => {
              rI(!iI)
            },
            children: (0, DI.jsx)(MI.c, {
              checked: iI,
              setChecked: rI,
              disabled: !mI
            })
          })]
        })
      })
    }

    function ZI() {
      const {
        t: II
      } = (0, wI.D)(), [JI, iI] = (0, pI.useState)(!1);
      return (0, DI.jsxs)(DI.Fragment, {
        children: [(0, DI.jsxs)(kI.V, {
          className: "PublishingPolicyLink",
          onClick: () => {
            iI(!0)
          },
          children: [(0, DI.jsx)(uI.d, {
            name: "shield-halved"
          }), " ", II("worldBuilder:publishingPolicy")]
        }), JI && (0, DI.jsx)(LI, {
          close: () => {
            iI(!1)
          },
          body: (0, DI.jsx)(xI.f, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, DI.jsx)(qI, {})
          })
        })]
      })
    }
  },
  7989: (II, JI, iI) => {
    iI.d(JI, {
      j: () => KJ,
      e: () => ZJ,
      i: () => hJ,
      k: () => yJ
    });
    var pI = iI(66),
      rI = iI(1857),
      mI = iI(2008),
      EI = iI(2346),
      gI = iI(1566),
      wI = iI(2021),
      MI = iI(1868),
      uI = iI(1908),
      xI = iI(441),
      kI = iI(1427),
      eI = iI.n(kI),
      PI = iI(453),
      DI = iI(7172),
      LI = iI(813),
      XI = iI(7995),
      HI = iI(5349),
      qI = iI(8e3),
      hI = iI(1639),
      ZI = iI(1453);

    function KI(II) {
      let {
        icon: JI,
        title: iI,
        disabled: pI,
        children: rI
      } = II;
      return (0, ZI.jsxs)(hI.d, {
        level: 3,
        surface: "control",
        className: eI()("ManageCard", {
          ManageCardDisabled: pI
        }),
        children: [(0, ZI.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, ZI.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, ZI.jsx)(uI.d, {
              name: JI
            })
          }), (0, ZI.jsx)("div", {
            children: (0, ZI.jsx)("h2", {
              className: "ManageCardTitle",
              children: iI
            })
          })]
        }), (0, ZI.jsxs)("div", {
          className: "ManageCardBody",
          children: [rI, pI && (0, ZI.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function yI(II) {
      let {
        label: JI,
        caption: iI,
        children: pI
      } = II;
      return (0, ZI.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, ZI.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: JI
        }), pI, iI && (0, ZI.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: iI
        })]
      })
    }

    function cI(II) {
      let {
        label: JI,
        caption: iI,
        disabled: pI,
        children: rI
      } = II;
      return (0, ZI.jsxs)("div", {
        className: eI()("ManageField", {
          ManageFieldDisabled: pI
        }),
        children: [(0, ZI.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, ZI.jsx)("div", {
            className: "ManageFieldLabel",
            children: JI
          }), (0, ZI.jsx)("div", {
            className: "ManageFieldCaption",
            children: iI
          })]
        }), (0, ZI.jsx)("div", {
          className: "ManageFieldControl",
          children: rI
        })]
      })
    }

    function nI(II) {
      var JI, iI;
      let {
        schematicData: pI,
        updateSchematicData: rI,
        publishFormEnabled: mI,
        formEnabled: EI
      } = II;
      const {
        t: wI
      } = (0, gI.D)(), MI = !mI, uI = {
        tpRequests: {
          isEnabled: () => !pI.disableTpRequests,
          Iy: II => rI("disableTpRequests", !II)
        },
        spawnProtection: {
          isEnabled: () => !pI.disableSpawnProtection,
          Iy: II => rI("disableSpawnProtection", !II)
        },
        spawnReset: {
          isEnabled: () => !!pI.enableSpawnReset,
          Iy: II => rI("enableSpawnReset", II)
        },
        smpMarketplace: {
          isEnabled: () => !!pI.enableSmpMarketplace,
          Iy: II => rI("enableSmpMarketplace", II)
        },
        survivalGuns: {
          isEnabled: () => !!pI.enableSurvivalGuns,
          Iy: II => rI("enableSurvivalGuns", II)
        },
        fallDamage: {
          isEnabled: () => !pI.disableFallDamage,
          Iy: II => rI("disableFallDamage", !II)
        },
        dayNight: {
          isEnabled: () => !!pI.enableDayNight,
          Iy: II => rI("enableDayNight", II)
        }
      };
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [!1 === pI.schematicContainsSpawnBlock && (0, ZI.jsx)("div", {
          className: "ManageWarningBanner",
          children: wI("worldBuilder:mustContainSpawnBlock")
        }), (0, ZI.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, ZI.jsxs)(KI, {
            icon: "globe",
            title: wI("worldBuilder:worldRulesSection"),
            disabled: !EI,
            children: [(0, ZI.jsx)(cI, {
              label: wI("classic:defaultGamemode"),
              caption: wI("classic:defaultGamemodeDescription"),
              disabled: MI,
              children: (0, ZI.jsx)(HI.e, {
                controlClassName: "ManageDropdown",
                options: DI.E.map((II => ({
                  value: II,
                  label: PI.x[II]
                }))),
                value: pI.defaultGamemode,
                onChange: II => rI("defaultGamemode", II.value)
              })
            }), (0, ZI.jsx)(cI, {
              label: wI("classic:voidDeathHeight"),
              caption: wI("classic:voidDeathHeightDescription"),
              disabled: MI,
              children: (0, ZI.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ZI.jsx)("input", {
                  type: "number",
                  max: LI.J,
                  value: null !== (JI = pI.voidDeathHeight) && void 0 !== JI ? JI : "",
                  onChange: II => {
                    const JI = parseInt(II.target.value);
                    rI("voidDeathHeight", JI)
                  }
                }), (0, ZI.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: wI("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ZI.jsx)(cI, {
              label: wI("classic:worldBorder"),
              caption: wI("classic:worldBorderDescription"),
              disabled: MI,
              children: (0, ZI.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ZI.jsx)("input", {
                  type: "number",
                  min: LI.T,
                  max: LI.M,
                  placeholder: wI("worldBuilder:noWorldBorderLimit"),
                  value: null !== (iI = pI.worldBorder) && void 0 !== iI ? iI : "",
                  onChange: II => {
                    const JI = parseInt(II.target.value);
                    rI("worldBorder", isNaN(JI) ? null : JI)
                  }
                }), (0, ZI.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: wI("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ZI.jsx)(cI, {
              label: wI("classic:disableMobs"),
              caption: wI("classic:disableMobsDescription"),
              disabled: MI,
              children: (0, ZI.jsx)(XI.i, {
                checked: pI.disableMobs,
                setChecked: II => rI("disableMobs", II),
                disabled: MI
              })
            })]
          }), (0, ZI.jsxs)(KI, {
            icon: "user-group",
            title: wI("worldBuilder:playerAndLobbySection"),
            disabled: !EI,
            children: [(0, ZI.jsx)(cI, {
              label: wI("classic:disableKeepInventory"),
              caption: wI("classic:disableKeepInventoryDescription"),
              disabled: MI,
              children: (0, ZI.jsx)(XI.i, {
                checked: pI.disableKeepInventory,
                setChecked: II => rI("disableKeepInventory", II),
                disabled: MI
              })
            }), (0, ZI.jsx)(cI, {
              label: wI("classic:persistInventory"),
              caption: wI("classic:persistInventoryDescription"),
              disabled: MI,
              children: (0, ZI.jsx)(HI.e, {
                controlClassName: "ManageDropdown",
                options: DI.k.map((II => ({
                  value: II,
                  label: PI.l[II]
                }))),
                value: pI.persistInventory,
                onChange: II => rI("persistInventory", II.value)
              })
            }), (0, ZI.jsx)(cI, {
              label: wI("classic:persistWorld"),
              caption: wI("classic:persistWorldDescription"),
              disabled: MI,
              children: (0, ZI.jsx)(XI.i, {
                checked: pI.persistWorld,
                setChecked: II => rI("persistWorld", II),
                disabled: MI
              })
            }), (0, ZI.jsx)(cI, {
              label: wI("classic:disableLobbySpawn"),
              caption: wI("classic:disableLobbySpawnDescription"),
              disabled: MI,
              children: (0, ZI.jsx)(XI.i, {
                checked: pI.disableLobbySpawn,
                setChecked: II => rI("disableLobbySpawn", II),
                disabled: MI
              })
            }), (0, ZI.jsx)(cI, {
              label: wI("classic:hideLobbyCode"),
              caption: wI("classic:hideLobbyCodeDescription"),
              disabled: MI,
              children: (0, ZI.jsx)(XI.i, {
                checked: pI.hideLobbyCode,
                setChecked: II => rI("hideLobbyCode", II),
                disabled: MI
              })
            })]
          })]
        }), (0, ZI.jsx)(KI, {
          icon: "layer-group",
          title: wI("worldBuilder:pluginsSection"),
          disabled: !EI,
          children: (0, ZI.jsx)(qI.b, {
            callbacks: uI,
            disabled: MI,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var CI = iI(8008),
      FI = iI(2152),
      NI = iI(2066),
      AI = iI(3028),
      VI = iI(1481),
      bI = iI(7969),
      WI = iI(8028),
      GI = iI(6857),
      jI = iI(2014),
      oI = iI(8023),
      fI = iI(8021),
      sI = iI(1674),
      tI = iI(2462),
      SI = iI(765),
      TI = iI(2300);
    const dI = 2048,
      aI = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      OI = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class YI extends Error {}
    class RI extends Error {}
    class QI extends Error {}
    const UI = 50,
      lI = .3;

    function vI(II, JI) {
      const iI = document.createElement("canvas"),
        {
          width: pI,
          height: rI
        } = function(II, JI) {
          const iI = Math.min(1, dI / Math.max(II, JI));
          return {
            width: Math.max(1, Math.round(II * iI)),
            height: Math.max(1, Math.round(JI * iI))
          }
        }(II.naturalWidth, II.naturalHeight);
      iI.width = pI, iI.height = rI;
      const mI = iI.getContext("2d");
      if (!mI) throw new Error(`No 2d context for a ${pI}x${rI} canvas`);
      mI.imageSmoothingQuality = "high", mI.drawImage(II, 0, 0, pI, rI);
      let EI = .92,
        gI = iI.toDataURL("image/jpeg", EI);
      for (; .75 * gI.length > JI && EI > .05;) EI -= .05, gI = iI.toDataURL("image/jpeg", EI);
      if (!gI.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${pI}x${rI} canvas`);
      return {
        dataUrl: gI,
        finalQuality: EI
      }
    }
    async function zI(II) {
      const JI = await
      function(II) {
        return new Promise(((JI, iI) => {
          const pI = new FileReader;
          pI.onload = () => JI(pI.result), pI.onerror = () => {
            var II;
            return iI(null !== (II = pI.error) && void 0 !== II ? II : new Error("Couldn't read the file"))
          }, pI.readAsDataURL(II)
        }))
      }(II), iI = await
      function(II) {
        return new Promise(((JI, iI) => {
          const pI = new Image;
          pI.onload = () => JI(pI), pI.onerror = () => iI(new QI("Failed to load image")), pI.src = II
        }))
      }(JI);
      if (0 === iI.naturalWidth || 0 === iI.naturalHeight) throw new QI(`Image has no size (${iI.naturalWidth}x${iI.naturalHeight})`);
      if (iI.naturalHeight > iI.naturalWidth) throw new YI;
      const pI = 1024 * UI,
        {
          dataUrl: rI,
          finalQuality: mI
        } = vI(iI, pI);
      if (Math.ceil(.75 * rI.length) > pI) throw new RI;
      return {
        base64Jpg: rI,
        heavilyCompressed: mI < lI
      }
    }

    function BI(II) {
      var JI;
      let {
        schematicId: iI,
        hasReadUploadPolicy: rI,
        onPolicyValidationError: wI,
        onThumbnailReady: MI
      } = II;
      const {
        t: kI
      } = (0, gI.D)(), [PI, DI] = (0, pI.useState)(null), [LI, XI] = (0, pI.useState)(""), [HI, qI] = (0, pI.useState)(""), [hI, KI] = (0, pI.useState)(!0), [yI, cI] = (0, pI.useState)(!1), nI = (0, pI.useRef)(!1), [CI, FI] = (0, pI.useState)(null), [NI, AI] = (0, pI.useState)(!1), [VI, bI] = (0, pI.useState)(!1), jI = (0, pI.useRef)(0), oI = II => (FI(null), AI(!1), DI(null), XI(II), ++jI.current), {
        getRootProps: fI,
        getInputProps: sI,
        isDragActive: dI
      } = (0, WI.d)({
        accept: {
          "image/*": aI
        },
        multiple: !1,
        onDropRejected: II => {
          II.some((II => II.errors.some((II => "file-invalid-type" === II.code)))) && (oI(""), FI(kI("feedback:fileTypeImages")))
        },
        onDrop: async II => {
          if (0 === II.length) return;
          const JI = II[0],
            iI = oI(JI.name);
          try {
            const II = await zI(JI);
            if (iI !== jI.current) return;
            DI(II), AI(II.heavilyCompressed)
          } catch (pI) {
            if (iI !== jI.current) return;
            const II = function(II, JI) {
              if (II instanceof YI) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (II instanceof RI) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (II instanceof QI) {
                const II = JI.name.toLowerCase();
                return OI.has(JI.type) || aI.some((JI => II.endsWith(JI))) ? {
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
            }(pI, JI);
            null !== II.reportCode && (0, tI.reportClientError)("uncaught", pI, II.reportCode), FI(kI(II.key, II.params))
          }
        },
        useFsAccessApi: !1
      }), UI = LI.length <= 30 ? LI : `${LI.slice(0,27)}...`, lI = null !== (JI = null === PI || void 0 === PI ? void 0 : PI.base64Jpg) && void 0 !== JI ? JI : null, vI = HI.trim(), BI = vI.length >= xI.g && vI.length <= xI.f, IJ = VI && !PI && !CI, JJ = VI && !BI;
      return (0, ZI.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, ZI.jsxs)("div", {
          ...fI({
            className: eI()("ThumbnailUploadDropzone", {
              ActiveDrag: dI,
              ValidationError: IJ
            })
          }),
          children: [(0, ZI.jsx)("input", {
            ...sI()
          }), !dI && lI ? (0, ZI.jsxs)(ZI.Fragment, {
            children: [(0, ZI.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, ZI.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, ZI.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, ZI.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, ZI.jsx)("img", {
                    src: lI,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, ZI.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, ZI.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, ZI.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, ZI.jsx)("img", {
                    src: lI,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, ZI.jsxs)("div", {
              children: [(0, ZI.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: UI
              }), (0, ZI.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: kI("thumbnail:preview")
              })]
            })]
          }) : (0, ZI.jsxs)(ZI.Fragment, {
            children: [(0, ZI.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, ZI.jsx)(uI.d, {
                name: "image"
              })
            }), (0, ZI.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: kI("thumbnail:dragImageHere")
            })]
          })]
        }), IJ && (0, ZI.jsx)("div", {
          className: "ThumbnailUploadError",
          children: kI("thumbnail:imageRequired")
        }), (0, ZI.jsx)(EI.e, {
          className: eI()("ThumbnailUploadNameInput", {
            ValidationError: JJ
          }),
          placeholderText: kI("thumbnail:thumbnailName"),
          defaultValue: HI,
          onValueChange: II => {
            qI(II)
          },
          maxLength: xI.f
        }), JJ && (0, ZI.jsx)("div", {
          className: "ThumbnailUploadError",
          children: kI("thumbnail:nameRequired", {
            min: xI.g,
            max: xI.f
          })
        }), (0, ZI.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, ZI.jsx)(GI.b, {
            checked: hI,
            onChange: II => {
              KI(II.target.checked)
            }
          }), kI("thumbnail:setAsThumbnailOnceApproved")]
        }), NI && (0, ZI.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: kI("thumbnail:heavyCompressionWarning")
        }), CI && (0, ZI.jsx)("div", {
          className: "ThumbnailUploadError",
          children: CI
        }), (0, ZI.jsx)(mI.p, {
          disabled: yI,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (bI(!0), !nI.current && PI && BI && rI) {
              nI.current = !0, cI(!0), FI(null);
              try {
                await MI(PI.base64Jpg, vI, hI ? iI : null)
              } catch (II) {
                const JI = function(II) {
                  var JI;
                  if (II instanceof SI.b && II.errorMessageForUser) return {
                    key: II.errorMessageForUser,
                    params: null !== (JI = II.errorMessageTranslationParams) && void 0 !== JI ? JI : void 0,
                    reportCode: null
                  };
                  const iI = `thumbnail_upload_${(0,TI.j)(II)}`;
                  return II instanceof SI.b && 429 === II.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: iI
                  } : (0, TI.b)(II) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: iI
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: iI
                  }
                }(II);
                null !== JI.reportCode && (0, tI.reportClientError)("uncaught", II, JI.reportCode), FI(kI(JI.key, JI.params))
              } finally {
                nI.current = !1, cI(!1)
              }
            } else rI || wI()
          },
          children: kI(yI ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const IJ = 2e3;

    function JJ(II) {
      let {
        schematicId: JI,
        ownedThumbnailCount: iI,
        onClose: rI,
        onThumbnailReady: mI
      } = II;
      const {
        t: EI
      } = (0, gI.D)(), {
        userContext: MI
      } = (0, VI.b)(), [kI, PI] = (0, pI.useState)(!1), [DI, LI] = (0, pI.useState)(!1), [XI, HI] = (0, pI.useState)(!1), qI = (0, pI.useRef)(), {
        loading: hI,
        eligibility: KI
      } = (0, oI.c)(), yI = (0, oI.g)();
      (0, pI.useEffect)((() => () => {
        clearTimeout(qI.current)
      }), []);
      const cI = [];
      MI.isLoggedIn() || cI.push(EI("thumbnail:mustBeLoggedInToUpload")), iI >= xI.F && cI.push(EI("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: xI.F
      }));
      const nI = null === KI || void 0 === KI ? void 0 : KI.thumbnailUploadWait;
      if (nI && cI.push(yI("accountAge" === nI.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", nI.until)), !kI && cI.length > 0) return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(sI.b, {
          role: "heading",
          "aria-level": 1,
          children: EI("thumbnail:cannotUploadThumbnail")
        }), (0, ZI.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: cI.map((II => (0, ZI.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, ZI.jsx)(uI.d, {
              name: "triangle-exclamation"
            }), (0, ZI.jsx)("span", {
              children: II
            })]
          }, II)))
        })]
      });
      if (hI) return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(sI.b, {
          role: "heading",
          "aria-level": 1,
          children: EI("thumbnail:uploadThumbnail")
        }), (0, ZI.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, ZI.jsx)(wI.d, {})
        })]
      });
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(sI.b, {
          role: "heading",
          "aria-level": 1,
          children: EI("thumbnail:uploadThumbnail")
        }), (0, ZI.jsxs)("div", {
          className: eI()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: kI
          }),
          children: [kI && (0, ZI.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, ZI.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, ZI.jsx)(uI.d, {
                name: "check"
              }), (0, ZI.jsx)(jI.c, {})]
            }), (0, ZI.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: EI("thumbnail:thumbnailUploaded")
            })]
          }), (0, ZI.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, ZI.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, ZI.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: EI("thumbnail:chooseImage", {
                  maxSizeKb: UI
                })
              }), (0, ZI.jsx)(BI, {
                schematicId: JI,
                hasReadUploadPolicy: DI,
                onPolicyValidationError: () => {
                  HI(!0)
                },
                onThumbnailReady: async (II, JI, iI) => {
                  await mI(II, JI, iI), PI(!0), qI.current = setTimeout(rI, IJ)
                }
              })]
            }), (0, ZI.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, ZI.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: EI("thumbnail:uploadPolicy")
              }), (0, ZI.jsx)(fI.d, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, ZI.jsxs)("label", {
                className: eI()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: XI && !DI
                }),
                children: [(0, ZI.jsx)(GI.b, {
                  checked: DI,
                  onChange: II => {
                    LI(II.target.checked)
                  }
                }), EI("thumbnail:agreeToUploadPolicy")]
              }), XI && !DI && (0, ZI.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: EI("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }

    function iJ(II) {
      let {
        imageUrl: JI,
        thumbnailName: iI,
        onClose: pI
      } = II;
      const {
        t: rI
      } = (0, gI.D)();
      return (0, ZI.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, ZI.jsx)(sI.b, {
          children: rI("thumbnail:deleteThumbnail")
        }), (0, ZI.jsxs)(hI.d, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== JI && (0, ZI.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: JI,
            alt: iI
          }), (0, ZI.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: iI
          })]
        }), (0, ZI.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: rI("thumbnail:deleteThumbnailConfirmation")
        }), (0, ZI.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, ZI.jsxs)(mI.Q, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => pI(!0),
            children: [(0, ZI.jsx)(uI.d, {
              name: "trash-can"
            }), " ", rI("general:delete")]
          }), (0, ZI.jsx)(mI.k, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => pI(!1),
            children: rI("general:cancel")
          })]
        })]
      })
    }
    var pJ = iI(139);
    const rJ = ["thumbnail:policyFollowGuidelines"],
      mJ = {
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
          policyRows: rJ,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: rJ,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: rJ,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function EJ(II) {
      let {
        rejectedThumbnails: JI,
        isAcknowledging: iI,
        onAcknowledge: pI
      } = II;
      const {
        t: rI
      } = (0, gI.D)();
      return (0, ZI.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, ZI.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: rI("thumbnail:rejectedByModerators")
        }), JI.map((II => (0, ZI.jsx)(gJ, {
          rejected: II
        }, II.thumbnail.id))), (0, ZI.jsx)(mI.p, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: pI,
          disabled: iI,
          children: iI ? (0, ZI.jsx)(wI.d, {}) : rI("thumbnail:gotIt")
        })]
      })
    }

    function gJ(II) {
      var JI;
      let {
        rejected: {
          thumbnail: iI,
          rejection: pI
        }
      } = II;
      const {
        t: rI
      } = (0, gI.D)(), mI = null !== (JI = (0, pJ.b)(mJ, pI.policyId)) && void 0 !== JI ? JI : mJ["custom-game-bad-thumbnail"], EI = new Date(pI.at).toLocaleDateString();
      return (0, ZI.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, ZI.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== iI.preview && (0, ZI.jsx)("img", {
            src: iI.preview,
            alt: iI.name
          }), null === iI.preview && (0, ZI.jsx)(uI.d, {
            name: "image-slash"
          })]
        }), (0, ZI.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, ZI.jsx)("div", {
            className: "RejectedThumbnailName",
            children: iI.name
          }), (0, ZI.jsx)("div", {
            children: null !== pI.gameName ? rI("thumbnail:rejectedGameAndDate", {
              game: pI.gameName,
              date: EI
            }) : EI
          }), null !== pI.reason && (0, ZI.jsx)("div", {
            children: rI("creatorModeration:moderatorNote", {
              reason: pI.reason
            })
          }), mI.policyRows.length > 0 && (0, ZI.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: mI.policyRows.map((II => (0, ZI.jsxs)("li", {
              children: [(0, ZI.jsx)(uI.d, {
                name: "x"
              }), (0, ZI.jsx)("span", {
                children: rI(II)
              })]
            }, II)))
          }), (0, ZI.jsxs)("div", {
            children: [null !== mI.example && null === pI.reason && `${rI(mI.example)} `, rI(mI.fix)]
          })]
        })]
      })
    }
    var wJ = iI(1574);

    function MJ(II) {
      return null !== II.preview ? II.preview : II.approved ? `${wJ.clientSideServerUrls.s3Url}/${(0,FI.c)(II.id)}` : null
    }

    function uJ(II) {
      return null !== II.pendingKey ? {
        pendingKey: II.pendingKey
      } : {
        thumbnailId: II.id
      }
    }

    function xJ(II) {
      var JI, iI;
      let {
        schematicData: EI,
        updateSchematicData: MI,
        publishFormEnabled: xI,
        onClose: kI
      } = II;
      const {
        t: PI
      } = (0, gI.D)(), {
        userContext: DI,
        isUserContextUpdating: LI
      } = (0, VI.b)(), XI = (0, AI.b)(), [HI, qI] = (0, pI.useState)([]), [KI, yI] = (0, pI.useState)([]), [cI, nI] = (0, pI.useState)(!0), [CI, FI] = (0, pI.useState)(!1), [WI, GI] = (0, pI.useState)(null !== (JI = EI.customThumbnailId) && void 0 !== JI ? JI : null), [jI, oI] = (0, pI.useState)(null), fI = (0, pI.useRef)(null !== (iI = EI.customThumbnailId) && void 0 !== iI ? iI : null), sI = (0, pI.useRef)(0), tI = (0, pI.useRef)(null), SI = (0, pI.useRef)(null), TI = (0, pI.useRef)(null), dI = (0, pI.useRef)(!1);

      function aI(II, JI) {
        TI.current && (clearTimeout(TI.current), TI.current = null), oI(II), null !== II && JI && (TI.current = setTimeout((() => {
          oI(null), TI.current = null
        }), 5e3))
      }(0, pI.useEffect)((() => () => {
        clearTimeout(SI.current), clearTimeout(TI.current)
      }), []);
      const OI = (0, pI.useCallback)((() => {
        nI(!0), NI.e.getOwnedThumbnails(DI).then((II => {
          const JI = [],
            iI = [];
          for (const pI of II.thumbnails) pI.rejection ? JI.push({
            thumbnail: pI,
            rejection: pI.rejection
          }) : iI.push(pI);
          JI.sort(((II, JI) => JI.rejection.at - II.rejection.at)), iI.sort(((II, JI) => {
            const iI = II.approved ? 1 : 0,
              pI = (JI.approved ? 1 : 0) - iI;
            return 0 !== pI ? pI : JI.lastUpdatedAt - II.lastUpdatedAt
          })), yI(JI), qI(iI)
        })).catch((II => {
          console.error("Failed to fetch thumbnails:", II)
        })).finally((() => {
          nI(!1)
        }))
      }), [DI]);
      async function YI(II, JI, iI) {
        return NI.e.uploadSchematicThumbnail(DI, II, JI, iI).then((() => {
          aI({
            text: PI("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), OI()
        }))
      }

      function RI() {
        sI.current = Date.now(), SI.current = null;
        const II = tI.current;
        tI.current = null, aI({
          text: PI("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), NI.e.setSchematicThumbnail(DI, EI.schematicId, II).then((() => {
          XI.current && (aI({
            text: PI("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), fI.current = II, MI("customThumbnailId", II), MI("customThumbnailBlurhash", void 0), MI("customThumbnailVariants", void 0))
        })).catch((II => {
          XI.current && (aI({
            text: II.errorMessageForUser ? PI(II.errorMessageForUser, II.errorMessageTranslationParams) : PI("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), GI(fI.current))
        }))
      }

      function QI(II) {
        GI(II), tI.current = II;
        const JI = Date.now() - sI.current;
        JI >= 1e3 ? RI() : (aI({
          text: PI("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), SI.current || (SI.current = setTimeout((() => {
          RI()
        }), 1e3 - JI)))
      }
      return (0, pI.useEffect)((() => {
        !1 === LI && OI()
      }), [LI, OI]), (0, ZI.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, ZI.jsxs)("div", {
          className: "SectionTitle",
          children: [PI("thumbnail:gameThumbnail"), jI && (0, ZI.jsx)("span", {
            className: eI()("ThumbnailActionMsg", `ThumbnailActionMsg--${jI.type}`),
            children: jI.text
          })]
        }), (0, ZI.jsxs)(hI.d, {
          level: 2,
          className: "SectionBody",
          children: [KI.length > 0 && (0, ZI.jsx)(EJ, {
            rejectedThumbnails: KI,
            isAcknowledging: CI,
            onAcknowledge: async function() {
              FI(!0);
              const II = await Promise.allSettled(KI.map((II => {
                let {
                  thumbnail: JI
                } = II;
                return NI.e.deleteSchematicThumbnail(DI, uJ(JI))
              })));
              if (!XI.current) return;
              FI(!1);
              const JI = II.filter((II => "rejected" === II.status));
              JI.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", JI), aI({
                text: PI("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), OI()
            }
          }), (0, ZI.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, ZI.jsxs)(hI.d, {
              level: 3,
              surface: "raised",
              className: eI()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === WI
              }),
              onClick: () => QI(null),
              children: [(0, ZI.jsx)(bI.d, {
                game: {
                  schematicId: EI.schematicId,
                  imageBlurhash: EI.imageBlurhash
                }
              }), (0, ZI.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: PI("general:default")
              })]
            }), cI && (0, ZI.jsx)(wI.d, {}), HI.map((II => {
              var JI;
              const iI = MJ(II);
              return (0, ZI.jsxs)(hI.d, {
                level: 3,
                surface: "raised",
                className: eI()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: II.approved && WI === II.id,
                  ThumbnailGridItemPending: !II.approved
                }),
                onClick: () => {
                  II.approved && QI(II.id)
                },
                children: [null !== iI && (0, ZI.jsx)("img", {
                  src: iI,
                  alt: II.name
                }), (0, ZI.jsx)(mI.Q, {
                  className: "ThumbnailDeleteButton",
                  onClick: JI => async function(II, JI) {
                    II.stopPropagation();
                    const iI = await rI.NotificationProvider.showCustomPopup({
                        body: II => (0, ZI.jsx)(iJ, {
                          imageUrl: MJ(JI),
                          thumbnailName: JI.name,
                          onClose: JI => {
                            JI && (dI.current = !0), II()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: kI
                      }).getResult(),
                      pI = dI.current;
                    dI.current = !1, pI && !0 === iI && (XI.current && aI({
                      text: PI("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), NI.e.deleteSchematicThumbnail(DI, uJ(JI)).then((() => {
                      XI.current && (aI({
                        text: PI("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== JI.id && fI.current === JI.id && QI(null), OI())
                    })).catch((II => {
                      XI.current && aI({
                        text: II.errorMessageForUser ? PI(II.errorMessageForUser, II.errorMessageTranslationParams) : PI("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(JI, II),
                  children: (0, ZI.jsx)(uI.d, {
                    name: "trash-can"
                  })
                }), II.approved && (0, ZI.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: II.name
                }), !II.approved && (0, ZI.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, ZI.jsx)(uI.d, {
                    name: "hourglass-clock"
                  })
                }), !II.approved && (0, ZI.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [II.name, (0, ZI.jsx)("br", {}), PI("thumbnail:pendingApproval")]
                })]
              }, null !== (JI = II.id) && void 0 !== JI ? JI : II.pendingKey)
            })), (0, ZI.jsxs)("div", {
              className: eI()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !xI
              }),
              onClick: () => {
                xI && function(II) {
                  let {
                    schematicId: JI,
                    ownedThumbnailCount: iI,
                    onThumbnailReady: pI,
                    onClose: mI
                  } = II;
                  rI.NotificationProvider.showCustomPopup({
                    body: II => (0, ZI.jsx)(JJ, {
                      schematicId: JI,
                      ownedThumbnailCount: iI,
                      onClose: II,
                      onThumbnailReady: pI
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: mI,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: EI.schematicId,
                  ownedThumbnailCount: HI.length,
                  onThumbnailReady: YI,
                  onClose: kI
                })
              },
              children: [(0, ZI.jsx)(uI.d, {
                name: "plus"
              }), (0, ZI.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: PI("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var kJ = iI(3070),
      eJ = iI(8059),
      PJ = iI(8065),
      DJ = iI(8070);

    function LJ(II) {
      let {
        schematicData: JI,
        setTexturePack: iI,
        initializeTexturePack: rI,
        publishFormEnabled: mI
      } = II;
      const {
        t: EI
      } = (0, gI.D)(), [wI, MI] = (0, pI.useState)(null), [uI, xI] = (0, pI.useState)(null), [kI, PI] = (0, pI.useState)(!1), DI = (0, AI.b)(), LI = mI && !kI, XI = JI.customTexturePackKey;

      function HI(II) {
        var JI;
        MI(II.metaData.id), xI(null !== (JI = II.metaData.fromFolderName) && void 0 !== JI ? JI : null), (II.metaData.id !== kJ.o.CUSTOM || II.metaData.fromFolderName) && iI(II)
      }
      return (0, pI.useEffect)((() => {
        XI && (PI(!0), (0, eJ.d)(XI).then((II => {
          var JI;
          DI.current && (II ? (MI(II.metaData.id), xI(null !== (JI = II.metaData.fromFolderName) && void 0 !== JI ? JI : null), rI(II)) : console.error(`No texture pack at ${XI}`))
        })).catch((II => {
          console.error("Error fetching texture pack: ", II)
        })).finally((() => {
          PI(!1)
        })))
      }), [XI, rI, DI]), (0, ZI.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, ZI.jsx)("div", {
          className: "SectionTitle",
          children: EI("customTexturePack:customTexturePack")
        }), (0, ZI.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, ZI.jsx)(hI.d, {
            level: 3,
            className: eI()("TexturePack", {
              Selected: null === wI && !kI,
              Disabled: !LI
            }),
            onClick: () => {
              LI && (MI(null), iI(null), xI(null))
            },
            children: (0, ZI.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(kJ.o).map((II => (0, ZI.jsx)(PJ.h, {
            id: II,
            isSelected: II === wI,
            setSelected: HI,
            disabled: !LI
          }, II)))]
        }), wI === kJ.o.CUSTOM && (0, ZI.jsx)(DJ.c, {
          folderName: uI,
          onTexturePackUpdated: HI,
          disabled: !LI,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var XJ = iI(8104);

    function HJ(II) {
      var JI;
      let {
        gameCategory: iI,
        setGameCategory: pI,
        disabled: rI
      } = II;
      const EI = null !== (JI = (0, PI.ub)(iI)) && void 0 !== JI ? JI : "other";
      return (0, ZI.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, ZI.jsx)(XI.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: rI,
          children: (0, ZI.jsx)(HI.e, {
            options: PI.gb.map((II => ({
              value: II,
              label: PI.eb[II]
            }))),
            value: EI,
            onChange: II => {
              II.value !== EI && pI(PI.$[II.value][0])
            }
          })
        }), (0, ZI.jsx)(XI.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: rI,
          children: (0, ZI.jsx)(hI.d, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: PI.$[EI].map((II => (0, ZI.jsx)(mI.V, {
              active: II === iI,
              onClick: () => {
                pI(II)
              },
              children: (0, PI.rb)(II)
            }, II)))
          })
        })]
      })
    }
    var qJ = iI(8013);

    function hJ(II) {
      let {
        editor: JI,
        onClose: iI
      } = II;
      const {
        t: pI
      } = (0, gI.D)(), {
        schematicData: rI,
        updateSchematicData: mI,
        publishFormEnabled: wI,
        formEnabled: MI
      } = JI;
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsxs)(KI, {
          icon: "pen-to-square",
          title: pI("worldBuilder:basicsSection"),
          disabled: !MI,
          children: [(0, ZI.jsx)(yI, {
            label: pI("general:name"),
            caption: pI("worldBuilder:schematicNameTagsHint"),
            children: (0, ZI.jsx)(EI.e, {
              className: "SchematicPageName",
              defaultValue: rI.name,
              onValueChange: II => mI("name", II),
              placeholderText: pI("worldBuilder:schematicNamePlaceholder"),
              maxLength: xI.Y
            })
          }), (0, ZI.jsx)(yI, {
            label: pI("general:description"),
            children: (0, ZI.jsx)(EI.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: rI.description,
              onValueChange: II => mI("description", II),
              placeholderText: pI("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: xI.V
            })
          }), (0, ZI.jsx)(HJ, {
            gameCategory: rI.gameCategory,
            setGameCategory: II => mI("gameCategory", II),
            disabled: !wI
          }), !0 === rI.gamePublished && (0, ZI.jsx)(xJ, {
            schematicData: rI,
            updateSchematicData: mI,
            publishFormEnabled: wI,
            onClose: function() {
              null === iI || void 0 === iI || iI()
            }
          }), (0, ZI.jsx)(qJ.e, {})]
        }), (0, ZI.jsx)(nI, {
          schematicData: rI,
          updateSchematicData: mI,
          publishFormEnabled: wI,
          formEnabled: MI
        }), !0 === rI.gamePublished && (0, ZI.jsx)(KI, {
          icon: "palette",
          title: pI("worldBuilder:texturePackSection"),
          disabled: !MI,
          children: (0, ZI.jsx)(LJ, {
            schematicData: rI,
            setTexturePack: JI.setTexturePack,
            initializeTexturePack: JI.initializeTexturePack,
            publishFormEnabled: wI
          })
        })]
      })
    }

    function ZJ(II) {
      let {
        editor: JI
      } = II;
      const {
        t: iI
      } = (0, gI.D)(), {
        schematicData: pI,
        formEnabled: rI,
        hasUnsavedChanges: EI,
        publishSuspendedUntil: xI
      } = JI, kI = (0, oI.i)(), eI = !0 === pI.gamePublished ? xI : null, PI = rI && EI && null === eI;
      return (0, ZI.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== eI && (0, ZI.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: kI(eI)
        }), rI && EI && null === eI && (0, ZI.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, ZI.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), iI("worldBuilder:unsavedChanges")]
        }), (0, ZI.jsx)(MI.g, {
          tooltipInner: (0, ZI.jsx)("div", {
            className: "SaveButtonTooltip",
            children: iI(rI && !EI ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, ZI.jsxs)(mI.g, {
            className: "SaveChangesButton",
            onClick: () => JI.saveSchematic(pI.gamePublished),
            disabled: !PI,
            children: [(0, ZI.jsxs)("span", {
              className: rI ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, ZI.jsx)(uI.d, {
                name: "wrench"
              }), " ", iI("worldBuilder:saveChanges")]
            }), !rI && (0, ZI.jsx)(wI.d, {})]
          })
        })]
      })
    }

    function KJ(II) {
      let {
        schematic: JI,
        onSchematicUpdate: iI,
        onClose: rI,
        inSourceWorld: EI,
        presetGameCategory: wI
      } = II;
      const {
        t: MI
      } = (0, gI.D)();

      function uI() {
        null === rI || void 0 === rI || rI()
      }
      const xI = (0, XJ.e)(JI, {
        onNavigateAway: uI,
        inSourceWorld: EI,
        presetGameCategory: wI
      });
      return (0, pI.useEffect)((() => {
        null === iI || void 0 === iI || iI(xI.schematicData)
      }), [xI.schematicData, iI]), (0, ZI.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, ZI.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, ZI.jsx)(mI.e, {
            onClick: uI,
            children: MI("worldBuilder:back")
          }), (0, ZI.jsx)(KI, {
            icon: "rocket-launch",
            title: MI("worldBuilder:actionsSection"),
            disabled: !xI.formEnabled,
            children: (0, ZI.jsx)(CI.b, {
              editor: xI
            })
          }), (0, ZI.jsx)(hJ, {
            editor: xI,
            onClose: uI
          })]
        }), (0, ZI.jsx)(ZJ, {
          editor: xI
        })]
      })
    }

    function yJ(II) {
      let {
        schematic: JI,
        onSchematicUpdate: iI,
        onClose: pI,
        inSourceWorld: mI,
        presetGameCategory: EI
      } = II;
      rI.NotificationProvider.showCustomPopup({
        body: II => (0, ZI.jsx)(KJ, {
          schematic: JI,
          onSchematicUpdate: iI,
          onClose: II,
          inSourceWorld: mI,
          presetGameCategory: EI
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: pI,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8008: (II, JI, iI) => {
    iI.d(JI, {
      b: () => LI
    });
    var pI = iI(66),
      rI = iI(88),
      mI = iI(1427),
      EI = iI.n(mI),
      gI = iI(1566),
      wI = iI(1908),
      MI = iI(2008),
      uI = iI(1868),
      xI = iI(2021),
      kI = iI(8013),
      eI = iI(1866),
      PI = iI(8023),
      DI = iI(1453);

    function LI(II) {
      let {
        editor: JI,
        className: iI,
        publishRefusal: mI = null
      } = II;
      const {
        t: LI
      } = (0, gI.D)(), {
        schematicData: XI,
        formEnabled: HI,
        publishFormEnabled: qI,
        publishSuspendedUntil: hI
      } = JI, ZI = !HI || !qI, KI = (0, PI.i)(), [yI, cI] = (0, pI.useState)(!1), nI = () => {
        cI(!1)
      };
      return (0, DI.jsxs)("div", {
        className: EI()("PublishButtonContainer", iI),
        children: [JI.canEditSourceWorld && (0, DI.jsxs)(MI.g, {
          onClick: JI.editSourceWorld,
          disabled: !HI,
          children: [(0, DI.jsx)(wI.d, {
            name: "edit"
          }), " ", LI("worldBuilder:editSourceWorld")]
        }), !XI.gamePublished && (0, DI.jsx)(uI.g, {
          tooltipInner: (0, DI.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== mI && void 0 !== mI ? mI : LI("worldBuilder:publishAsGameDescription")
          }),
          children: (0, DI.jsxs)(MI.p, {
            onClick: () => {
              if (!0 !== XI.isStarterAutoExport) return JI.saveSchematic(!0);
              cI(!0)
            },
            disabled: ZI || null !== mI || null !== hI,
            children: [(0, DI.jsx)(wI.d, {
              name: "rocket-launch"
            }), " ", LI("worldBuilder:publishAsGame"), " ", (0, DI.jsx)(wI.d, {
              name: "info-circle"
            })]
          })
        }), !0 === XI.gamePublished && (0, DI.jsxs)(DI.Fragment, {
          children: [(0, DI.jsx)(uI.g, {
            tooltipInner: (0, DI.jsx)("div", {
              className: "PublishButtonTooltip",
              children: LI("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, DI.jsxs)(MI.Q, {
              onClick: JI.unpublishSchematic,
              disabled: ZI,
              children: [(0, DI.jsx)(wI.d, {
                name: "rocket-launch"
              }), " ", LI("worldBuilder:unpublishAsGame"), " ", (0, DI.jsx)(wI.d, {
                name: "info-circle"
              })]
            })
          }), (0, DI.jsxs)(MI.g, {
            onClick: JI.playGame,
            disabled: ZI,
            children: [(0, DI.jsx)(wI.d, {
              name: "joystick"
            }), " ", LI("general:playGame")]
          })]
        }), !HI && (0, DI.jsx)(xI.d, {
          loaderType: "Secondary"
        }), !XI.gamePublished && null !== hI && (0, DI.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: KI(hI)
        }), JI.askingPublishingPolicy && (0, DI.jsx)(kI.b, {
          onAnswer: JI.answerPublishingPolicy
        }), yI && (0, rI.createPortal)((0, DI.jsx)(eI.c, {
          close: nI,
          disableExitButton: !0,
          body: (0, DI.jsx)(eI.f, {
            title: "worldBuilder:exportBeforePublish",
            confirm: {
              text: "general:ok",
              onClick: nI
            }
          })
        }), document.body)]
      })
    }
  },
  8059: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      g: () => mI
    });
    var pI = iI(1574),
      rI = iI(2066);
    async function mI(II, JI) {
      try {
        return await rI.e.getGame(II, JI, !0)
      } catch (iI) {
        if ((0, rI.i)(iI)) throw iI;
        return console.error("Failed to get game, asking again", iI), await rI.e.getGame(II, JI, !0)
      }
    }
    async function EI(II) {
      const JI = await fetch(`${pI.clientSideServerUrls.s3Url}/${II}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === JI.status || 403 === JI.status) return null;
      if (!JI.ok) throw new Error(`Failed to download the texture pack (${JI.status})`);
      return await JI.json()
    }
  },
  8023: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      g: () => wI,
      i: () => MI
    });
    var pI = iI(66),
      rI = iI(2066),
      mI = iI(1566),
      EI = iI(1481);

    function gI() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: JI
      } = (0, EI.b)(), [iI, mI] = (0, pI.useState)((() => ({
        loading: II && JI.isLoggedIn(),
        eligibility: null
      })));
      if ((0, pI.useEffect)((() => {
          if (!II || !JI.isLoggedIn()) return void mI({
            loading: !1,
            eligibility: null
          });
          let iI = !1;
          return rI.e.getCreatorEligibility(JI).then((II => {
            iI || mI({
              loading: !1,
              eligibility: II
            })
          })).catch((II => {
            console.warn("Failed to load creator eligibility", II), iI || mI({
              loading: !1,
              eligibility: null
            })
          })), () => {
            iI = !0
          }
        }), [JI, II]), null === iI.eligibility) return iI;
      const gI = Date.now(),
        {
          thumbnailUploadWait: wI,
          publishSuspendedUntil: MI
        } = iI.eligibility;
      return {
        loading: iI.loading,
        eligibility: {
          thumbnailUploadWait: null !== wI && wI.until > gI ? wI : null,
          publishSuspendedUntil: null !== MI && MI > gI ? MI : null
        }
      }
    }

    function wI() {
      const {
        t: II,
        selectedLanguage: JI
      } = (0, mI.D)();
      return (iI, pI) => II(iI, {
        date: (0, mI.e)(JI.code, iI, pI, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function MI() {
      const {
        t: II,
        selectedLanguage: JI
      } = (0, mI.D)();
      return iI => {
        const pI = "worldBuilder:publishSuspended";
        return II(pI, {
          date: (0, mI.e)(JI.code, pI, iI, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8104: (II, JI, iI) => {
    iI.d(JI, {
      e: () => qI
    });
    var pI = iI(66),
      rI = iI(128),
      mI = iI(792),
      EI = iI(765),
      gI = iI(4046),
      wI = iI(2114),
      MI = iI(12),
      uI = iI(2679),
      xI = iI(2066),
      kI = iI(3132),
      eI = iI(1857),
      PI = iI(2253),
      DI = iI(1481),
      LI = iI(2083),
      XI = iI(8023);

    function HI(II, JI) {
      return {
        schematicId: II.schematicId,
        name: II.name,
        description: II.description,
        gamePublished: JI,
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

    function qI(II) {
      var JI, iI;
      let {
        onNavigateAway: qI,
        inSourceWorld: hI = !1,
        canManage: ZI = !0,
        presetGameCategory: KI = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: yI
      } = (0, DI.b)(), cI = (0, LI.useNavigatePreserveSearch)(), [nI, CI] = (0, pI.useState)({
        ...II,
        gameCategory: null !== KI && void 0 !== KI ? KI : II.gameCategory
      }), [FI, NI] = (0, pI.useState)("Enter"), [AI, VI] = (0, pI.useState)(void 0), [bI, WI] = (0, pI.useState)(!1), GI = (0, pI.useRef)(HI(II, II.gamePublished)), jI = (0, pI.useRef)(void 0), oI = "Enter" === FI, fI = null !== (JI = null === (iI = (0, XI.c)(ZI).eligibility) || void 0 === iI ? void 0 : iI.publishSuspendedUntil) && void 0 !== JI ? JI : null, sI = yI.playerHasRank("developer") || yI.playerHasRank("admin") || "Enter" === FI && !1 !== nI.schematicContainsSpawnBlock, tI = void 0 !== AI && AI !== jI.current || JSON.stringify(HI(nI, nI.gamePublished)) !== JSON.stringify(GI.current);

      function SI(II, JI) {
        CI((iI => ({
          ...iI,
          [II]: JI
        })))
      }
      const TI = (0, pI.useCallback)((II => {
        jI.current = II, VI(II)
      }), []);

      function dI() {
        return (0, wI.t)((0, mI.C)(nI.schematicId), nI)
      }

      function aI(II, JI) {
        NI("Loading");
        const iI = HI(nI, II),
          pI = AI !== jI.current ? AI : void 0;
        xI.e.updateSchematic(yI, iI, pI, JI).then((JI => {
          let {
            customTexturePackKey: pI
          } = JI;
          NI("Success"), SI("customTexturePackKey", pI), GI.current = iI, jI.current = void 0, VI(void 0), !II || nI.gamePublished || qI || PI.k.showGamePublished(nI.name, dI()), setTimeout((() => {
            SI("gamePublished", II), NI("Enter")
          }), 1e3)
        })).catch((II => {
          if (II instanceof EI.b && II.errorMessageForUser === gI.F && void 0 === JI) return NI("Enter"), void WI(!0);
          var iI;
          (console.error("Failed to save schematic:", II), NI("Error"), II instanceof EI.b && II.errorMessageForUser) && eI.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: II.errorMessageForUser,
            textOpts: {
              subtitle: null !== (iI = II.errorMessageTranslationParams) && void 0 !== iI ? iI : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            NI("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: nI,
        updateSchematicData: SI,
        setTexturePack: VI,
        initializeTexturePack: TI,
        updateState: FI,
        formEnabled: oI,
        publishFormEnabled: sI,
        hasUnsavedChanges: tI,
        publishSuspendedUntil: fI,
        canEditSourceWorld: !hI,
        saveSchematic: aI,
        unpublishSchematic: function() {
          eI.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((II => {
            !0 === II && aI(!1)
          }))
        },
        askingPublishingPolicy: bI,
        answerPublishingPolicy: function(II) {
          WI(!1), II && aI(!0, gI.I)
        },
        editSourceWorld: function() {
          NI("Loading"), kI.d.getSourceWorld(nI.schematicId).then((II => {
            uI.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, MI.k)("other"), cI((0, rI.d)("classic", II)), null === qI || void 0 === qI || qI()
          })).catch((II => {
            console.error("Failed to get source world:", II), NI("Error"), setTimeout((() => {
              NI("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          uI.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), cI(dI()), null === qI || void 0 === qI || qI()
        }
      }
    }
  },
  7998: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);