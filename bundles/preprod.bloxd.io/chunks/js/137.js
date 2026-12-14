export const id = 137;
export const ids = [137];
export const modules = {
  7374: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT,
      f: () => hT,
      j: () => WT
    });
    var dT = NT(1501),
      yT = (NT(7383), NT(1414)),
      rT = NT(1318),
      xT = NT.n(rT),
      YT = NT(1734),
      GT = (NT(78), NT(6327)),
      oT = NT(1763),
      VT = NT(1513);

    function hT(TT) {
      let {
        children: wT,
        label: NT,
        className: rT,
        circleInfoText: GT,
        disabled: hT,
        onLabelClick: mT
      } = TT;
      const {
        t: WT
      } = (0, yT.G)(), BT = (0, VT.jsxs)(dT.d, {
        level: 2,
        surface: "panel",
        className: xT()("Label", {
          ClickableLabel: void 0 !== mT
        }),
        onClick: mT,
        children: [WT(NT), GT && (0, VT.jsx)(oT.d, {
          name: "circle-info"
        })]
      });
      return (0, VT.jsxs)("div", {
        className: xT()("LabeledInput", {
          [rT]: rT,
          DisabledLabelInput: hT
        }),
        children: [GT && (0, VT.jsx)(YT.e, {
          tooltipInner: (0, VT.jsx)("div", {
            className: "LabeledInputTooltip",
            children: WT(GT)
          }),
          children: BT
        }), !GT && BT, wT]
      })
    }

    function mT(TT) {
      let {
        checked: wT,
        setChecked: NT,
        disabled: yT = !1
      } = TT;
      return (0, VT.jsx)(dT.d, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": yT || void 0,
        onClick: TT => {
          yT || NT(!wT)
        },
        children: (0, VT.jsx)(GT.e, {
          checked: wT,
          onChange: TT => {
            NT(TT.target.checked)
          },
          disabled: yT
        })
      })
    }

    function WT(TT) {
      let {
        checked: wT,
        setChecked: NT,
        disabled: dT
      } = TT;
      return (0, VT.jsx)("div", {
        className: xT()("SwitchContainer", {
          SwitchContainerDisabled: dT
        }),
        onClick: () => {
          dT || NT(!wT)
        },
        children: (0, VT.jsx)(GT.e, {
          checked: wT,
          onChange: TT => {
            NT(TT.target.checked)
          },
          disabled: !!dT
        })
      })
    }
  },
  7387: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(6587),
      xT = NT(1414),
      YT = NT(1501),
      GT = NT(1513);
    const oT = [...rT.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function VT(TT) {
      const {
        disabled: wT,
        hideWrapper: NT
      } = TT, {
        t: dT
      } = (0, xT.G)(), yT = (TT.advancedMode ? oT.map((wT => [wT, TT.callbacks[wT]])) : rT.l.map((wT => [wT, TT.callbacks[wT]]))).map((TT => {
        let [NT, dT] = TT;
        return (0, GT.jsx)(hT, {
          plugin: NT,
          callbacks: dT,
          disabled: wT
        }, NT)
      }));
      return NT ? (0, GT.jsx)("div", {
        className: "PluginsGrid",
        children: yT
      }) : (0, GT.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, GT.jsx)("div", {
          className: "SectionTitle",
          children: dT("worldBuilder:pluginsSection")
        }), (0, GT.jsx)(YT.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: yT
        })]
      })
    }

    function hT(TT) {
      let {
        plugin: wT,
        callbacks: {
          isEnabled: NT,
          PU: dT
        },
        disabled: rT
      } = TT;
      const {
        t: oT
      } = (0, xT.G)(), VT = NT();
      return (0, GT.jsxs)(YT.d, {
        level: 2,
        className: yT()("PluginCard", {
          PluginCardEnabled: VT,
          PluginCardDisabledForm: rT
        }),
        "data-pad-focusable": !0,
        "aria-disabled": rT || void 0,
        onClick: () => {
          rT || dT(!VT)
        },
        children: [(0, GT.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, GT.jsx)("img", {
            src: `/textures/games/classic/customGames/${wT}.png`,
            alt: wT
          })
        }), (0, GT.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, GT.jsx)("div", {
            className: "PluginCardTitle",
            children: oT(mT[wT])
          }), (0, GT.jsx)("div", {
            className: "PluginCardDescription",
            children: oT(WT[wT])
          })]
        }), (0, GT.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: oT(VT ? "general:on" : "general:off")
        })]
      })
    }
    const mT = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      WT = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7405: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => oT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1414),
      xT = NT(1763),
      YT = NT(1513);

    function GT(TT) {
      let {
        textKey: wT,
        allowed: NT
      } = TT;
      const {
        t: dT
      } = (0, rT.G)();
      return (0, YT.jsxs)("li", {
        className: yT()("PolicyListItem", NT ? "Allowed" : "NotAllowed"),
        children: [(0, YT.jsx)(xT.d, {
          name: NT ? "check" : "x"
        }), (0, YT.jsx)("span", {
          children: dT(wT)
        })]
      })
    }

    function oT(TT) {
      let {
        allowed: wT,
        notAllowed: NT
      } = TT;
      return (0, YT.jsxs)("ul", {
        className: "PolicyList",
        children: [wT.map((TT => (0, YT.jsx)(GT, {
          textKey: TT,
          allowed: !0
        }, TT))), NT.map((TT => (0, YT.jsx)(GT, {
          textKey: TT,
          allowed: !1
        }, TT)))]
      })
    }
  },
  7399: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => MT,
      g: () => uT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(93),
      YT = NT(3786),
      GT = NT(1414),
      oT = NT(7374),
      VT = NT(1763),
      hT = NT(1725),
      mT = NT(1828),
      WT = NT(6542),
      BT = NT(7405),
      FT = NT(1513);

    function RT(TT) {
      return (0, xT.createPortal)((0, FT.jsx)(hT.b, {
        ...TT
      }), document.body)
    }
    const ST = YT.y.map((TT => `worldBuilder:publishingPolicy_${TT}`)),
      AT = Object.keys(YT.z).map((TT => `worldBuilder:publishingPolicy_${TT}`));

    function DT(TT) {
      let {
        onScrolledToEnd: wT
      } = TT;
      const NT = (0, dT.useRef)(null),
        {
          after: yT
        } = (0, WT.f)(NT, "y");
      return (0, dT.useEffect)((() => {
        yT || null === wT || void 0 === wT || wT()
      }), [yT, wT]), (0, FT.jsx)("div", {
        ref: NT,
        className: rT()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: yT
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, FT.jsx)(BT.c, {
          allowed: ST,
          notAllowed: AT
        })
      })
    }

    function MT(TT) {
      let {
        onAnswer: wT
      } = TT;
      const [NT, yT] = (0, dT.useState)(!1), [rT, xT] = (0, dT.useState)(!1), YT = (0, dT.useCallback)((() => {
        xT(!0)
      }), []);
      return (0, FT.jsx)(RT, {
        close: () => {
          wT(!1)
        },
        disableExitButton: !0,
        body: (0, FT.jsxs)(hT.g, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !NT,
            onClick: () => {
              wT(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              wT(!1)
            }
          },
          children: [(0, FT.jsx)(DT, {
            onScrolledToEnd: YT
          }), (0, FT.jsx)(oT.f, {
            className: "PublishingPolicyAgree",
            label: rT ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !rT,
            onLabelClick: () => {
              yT(!NT)
            },
            children: (0, FT.jsx)(oT.c, {
              checked: NT,
              setChecked: yT,
              disabled: !rT
            })
          })]
        })
      })
    }

    function uT() {
      const {
        t: TT
      } = (0, GT.G)(), [wT, NT] = (0, dT.useState)(!1);
      return (0, FT.jsxs)(FT.Fragment, {
        children: [(0, FT.jsxs)(mT.W, {
          className: "PublishingPolicyLink",
          onClick: () => {
            NT(!0)
          },
          children: [(0, FT.jsx)(VT.d, {
            name: "shield-halved"
          }), " ", TT("worldBuilder:publishingPolicy")]
        }), wT && (0, FT.jsx)(RT, {
          close: () => {
            NT(!1)
          },
          body: (0, FT.jsx)(hT.g, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, FT.jsx)(DT, {})
          })
        })]
      })
    }
  },
  7372: (TT, wT, NT) => {
    NT.d(wT, {
      l: () => fw,
      d: () => uw,
      h: () => Mw,
      p: () => kw
    });
    var dT = NT(78),
      yT = NT(1720),
      rT = NT(1828),
      xT = NT(2139),
      YT = NT(1414),
      GT = NT(1842),
      oT = NT(1734),
      VT = NT(1763),
      hT = NT(414),
      mT = NT(1318),
      WT = NT.n(mT),
      BT = NT(425),
      FT = NT(6587),
      RT = NT(757),
      ST = NT(7374),
      AT = NT(5122),
      DT = NT(7387),
      MT = NT(1501),
      uT = NT(1513);

    function fT(TT) {
      let {
        icon: wT,
        title: NT,
        disabled: dT,
        children: yT
      } = TT;
      return (0, uT.jsxs)(MT.d, {
        level: 3,
        surface: "control",
        className: WT()("ManageCard", {
          ManageCardDisabled: dT
        }),
        children: [(0, uT.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, uT.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, uT.jsx)(VT.d, {
              name: wT
            })
          }), (0, uT.jsx)("div", {
            children: (0, uT.jsx)("h2", {
              className: "ManageCardTitle",
              children: NT
            })
          })]
        }), (0, uT.jsxs)("div", {
          className: "ManageCardBody",
          children: [yT, dT && (0, uT.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function kT(TT) {
      let {
        label: wT,
        caption: NT,
        children: dT
      } = TT;
      return (0, uT.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, uT.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: wT
        }), dT, NT && (0, uT.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: NT
        })]
      })
    }

    function XT(TT) {
      let {
        label: wT,
        caption: NT,
        disabled: dT,
        children: yT
      } = TT;
      return (0, uT.jsxs)("div", {
        className: WT()("ManageField", {
          ManageFieldDisabled: dT
        }),
        children: [(0, uT.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, uT.jsx)("div", {
            className: "ManageFieldLabel",
            children: wT
          }), (0, uT.jsx)("div", {
            className: "ManageFieldCaption",
            children: NT
          })]
        }), (0, uT.jsx)("div", {
          className: "ManageFieldControl",
          children: yT
        })]
      })
    }

    function UT(TT) {
      var wT, NT;
      let {
        schematicData: dT,
        updateSchematicData: yT,
        publishFormEnabled: rT,
        formEnabled: xT
      } = TT;
      const {
        t: GT
      } = (0, YT.G)(), oT = !rT, VT = {
        tpRequests: {
          isEnabled: () => !dT.disableTpRequests,
          PU: TT => yT("disableTpRequests", !TT)
        },
        spawnProtection: {
          isEnabled: () => !dT.disableSpawnProtection,
          PU: TT => yT("disableSpawnProtection", !TT)
        },
        spawnReset: {
          isEnabled: () => !!dT.enableSpawnReset,
          PU: TT => yT("enableSpawnReset", TT)
        },
        smpMarketplace: {
          isEnabled: () => !!dT.enableSmpMarketplace,
          PU: TT => yT("enableSmpMarketplace", TT)
        },
        survivalGuns: {
          isEnabled: () => !!dT.enableSurvivalGuns,
          PU: TT => yT("enableSurvivalGuns", TT)
        },
        fallDamage: {
          isEnabled: () => !dT.disableFallDamage,
          PU: TT => yT("disableFallDamage", !TT)
        },
        dayNight: {
          isEnabled: () => !!dT.enableDayNight,
          PU: TT => yT("enableDayNight", TT)
        }
      };
      return (0, uT.jsxs)(uT.Fragment, {
        children: [!1 === dT.schematicContainsSpawnBlock && (0, uT.jsx)("div", {
          className: "ManageWarningBanner",
          children: GT("worldBuilder:mustContainSpawnBlock")
        }), (0, uT.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, uT.jsxs)(fT, {
            icon: "globe",
            title: GT("worldBuilder:worldRulesSection"),
            disabled: !xT,
            children: [(0, uT.jsx)(XT, {
              label: GT("classic:defaultGamemode"),
              caption: GT("classic:defaultGamemodeDescription"),
              disabled: oT,
              children: (0, uT.jsx)(AT.c, {
                controlClassName: "ManageDropdown",
                options: FT.F.map((TT => ({
                  value: TT,
                  label: BT.l[TT]
                }))),
                value: dT.defaultGamemode,
                onChange: TT => yT("defaultGamemode", TT.value)
              })
            }), (0, uT.jsx)(XT, {
              label: GT("classic:voidDeathHeight"),
              caption: GT("classic:voidDeathHeightDescription"),
              disabled: oT,
              children: (0, uT.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, uT.jsx)("input", {
                  type: "number",
                  max: RT.J,
                  value: null !== (wT = dT.voidDeathHeight) && void 0 !== wT ? wT : "",
                  onChange: TT => {
                    const wT = parseInt(TT.target.value);
                    yT("voidDeathHeight", wT)
                  }
                }), (0, uT.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: GT("worldBuilder:blocksUnit")
                })]
              })
            }), (0, uT.jsx)(XT, {
              label: GT("classic:worldBorder"),
              caption: GT("classic:worldBorderDescription"),
              disabled: oT,
              children: (0, uT.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, uT.jsx)("input", {
                  type: "number",
                  min: RT.P,
                  max: RT.L,
                  placeholder: GT("worldBuilder:noWorldBorderLimit"),
                  value: null !== (NT = dT.worldBorder) && void 0 !== NT ? NT : "",
                  onChange: TT => {
                    const wT = parseInt(TT.target.value);
                    yT("worldBorder", isNaN(wT) ? null : wT)
                  }
                }), (0, uT.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: GT("worldBuilder:blocksUnit")
                })]
              })
            }), (0, uT.jsx)(XT, {
              label: GT("classic:disableMobs"),
              caption: GT("classic:disableMobsDescription"),
              disabled: oT,
              children: (0, uT.jsx)(ST.j, {
                checked: dT.disableMobs,
                setChecked: TT => yT("disableMobs", TT),
                disabled: oT
              })
            })]
          }), (0, uT.jsxs)(fT, {
            icon: "user-group",
            title: GT("worldBuilder:playerAndLobbySection"),
            disabled: !xT,
            children: [(0, uT.jsx)(XT, {
              label: GT("classic:disableKeepInventory"),
              caption: GT("classic:disableKeepInventoryDescription"),
              disabled: oT,
              children: (0, uT.jsx)(ST.j, {
                checked: dT.disableKeepInventory,
                setChecked: TT => yT("disableKeepInventory", TT),
                disabled: oT
              })
            }), (0, uT.jsx)(XT, {
              label: GT("classic:persistInventory"),
              caption: GT("classic:persistInventoryDescription"),
              disabled: oT,
              children: (0, uT.jsx)(AT.c, {
                controlClassName: "ManageDropdown",
                options: FT.p.map((TT => ({
                  value: TT,
                  label: BT.e[TT]
                }))),
                value: dT.persistInventory,
                onChange: TT => yT("persistInventory", TT.value)
              })
            }), (0, uT.jsx)(XT, {
              label: GT("classic:persistWorld"),
              caption: GT("classic:persistWorldDescription"),
              disabled: oT,
              children: (0, uT.jsx)(ST.j, {
                checked: dT.persistWorld,
                setChecked: TT => yT("persistWorld", TT),
                disabled: oT
              })
            }), (0, uT.jsx)(XT, {
              label: GT("classic:disableLobbySpawn"),
              caption: GT("classic:disableLobbySpawnDescription"),
              disabled: oT,
              children: (0, uT.jsx)(ST.j, {
                checked: dT.disableLobbySpawn,
                setChecked: TT => yT("disableLobbySpawn", TT),
                disabled: oT
              })
            }), (0, uT.jsx)(XT, {
              label: GT("classic:hideLobbyCode"),
              caption: GT("classic:hideLobbyCodeDescription"),
              disabled: oT,
              children: (0, uT.jsx)(ST.j, {
                checked: dT.hideLobbyCode,
                setChecked: TT => yT("hideLobbyCode", TT),
                disabled: oT
              })
            })]
          })]
        }), (0, uT.jsx)(fT, {
          icon: "layer-group",
          title: GT("worldBuilder:pluginsSection"),
          disabled: !xT,
          children: (0, uT.jsx)(DT.e, {
            callbacks: VT,
            disabled: oT,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var lT = NT(7390),
      bT = NT(1963),
      gT = NT(1876),
      eT = NT(2820),
      LT = NT(1337),
      ET = NT(7349),
      iT = NT(7414),
      cT = NT(6327),
      KT = NT(1834),
      jT = NT(7410),
      PT = NT(7405),
      qT = NT(1535),
      zT = NT(2279),
      sT = NT(714),
      aT = NT(2086);
    const pT = 2048,
      nT = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      vT = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class JT extends Error {}
    class OT extends Error {}
    class CT extends Error {}
    const ZT = 50,
      IT = .3;

    function tT(TT, wT) {
      const NT = document.createElement("canvas"),
        {
          width: dT,
          height: yT
        } = function(TT, wT) {
          const NT = Math.min(1, pT / Math.max(TT, wT));
          return {
            width: Math.max(1, Math.round(TT * NT)),
            height: Math.max(1, Math.round(wT * NT))
          }
        }(TT.naturalWidth, TT.naturalHeight);
      NT.width = dT, NT.height = yT;
      const rT = NT.getContext("2d");
      if (!rT) throw new Error(`No 2d context for a ${dT}x${yT} canvas`);
      rT.imageSmoothingQuality = "high", rT.drawImage(TT, 0, 0, dT, yT);
      let xT = .92,
        YT = NT.toDataURL("image/jpeg", xT);
      for (; .75 * YT.length > wT && xT > .05;) xT -= .05, YT = NT.toDataURL("image/jpeg", xT);
      if (!YT.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${dT}x${yT} canvas`);
      return {
        dataUrl: YT,
        finalQuality: xT
      }
    }
    async function QT(TT) {
      const wT = await
      function(TT) {
        return new Promise(((wT, NT) => {
          const dT = new FileReader;
          dT.onload = () => wT(dT.result), dT.onerror = () => {
            var TT;
            return NT(null !== (TT = dT.error) && void 0 !== TT ? TT : new Error("Couldn't read the file"))
          }, dT.readAsDataURL(TT)
        }))
      }(TT), NT = await
      function(TT) {
        return new Promise(((wT, NT) => {
          const dT = new Image;
          dT.onload = () => wT(dT), dT.onerror = () => NT(new CT("Failed to load image")), dT.src = TT
        }))
      }(wT);
      if (0 === NT.naturalWidth || 0 === NT.naturalHeight) throw new CT(`Image has no size (${NT.naturalWidth}x${NT.naturalHeight})`);
      if (NT.naturalHeight > NT.naturalWidth) throw new JT;
      const dT = 1024 * ZT,
        {
          dataUrl: yT,
          finalQuality: rT
        } = tT(NT, dT);
      if (Math.ceil(.75 * yT.length) > dT) throw new OT;
      return {
        base64Jpg: yT,
        heavilyCompressed: rT < IT
      }
    }

    function HT(TT) {
      var wT;
      let {
        schematicId: NT,
        hasReadUploadPolicy: yT,
        onPolicyValidationError: GT,
        onThumbnailReady: oT
      } = TT;
      const {
        t: mT
      } = (0, YT.G)(), [BT, FT] = (0, dT.useState)(null), [RT, ST] = (0, dT.useState)(""), [AT, DT] = (0, dT.useState)(""), [MT, fT] = (0, dT.useState)(!0), [kT, XT] = (0, dT.useState)(!1), UT = (0, dT.useRef)(!1), [lT, bT] = (0, dT.useState)(null), [gT, eT] = (0, dT.useState)(!1), [LT, ET] = (0, dT.useState)(!1), KT = (0, dT.useRef)(0), jT = TT => (bT(null), eT(!1), FT(null), ST(TT), ++KT.current), {
        getRootProps: PT,
        getInputProps: qT,
        isDragActive: pT
      } = (0, iT.b)({
        accept: {
          "image/*": nT
        },
        multiple: !1,
        onDropRejected: TT => {
          TT.some((TT => TT.errors.some((TT => "file-invalid-type" === TT.code)))) && (jT(""), bT(mT("feedback:fileTypeImages")))
        },
        onDrop: async TT => {
          if (0 === TT.length) return;
          const wT = TT[0],
            NT = jT(wT.name);
          try {
            const TT = await QT(wT);
            if (NT !== KT.current) return;
            FT(TT), eT(TT.heavilyCompressed)
          } catch (dT) {
            if (NT !== KT.current) return;
            const TT = function(TT, wT) {
              if (TT instanceof JT) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (TT instanceof OT) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (TT instanceof CT) {
                const TT = wT.name.toLowerCase();
                return vT.has(wT.type) || nT.some((wT => TT.endsWith(wT))) ? {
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
            }(dT, wT);
            null !== TT.reportCode && (0, zT.reportClientError)("uncaught", dT, TT.reportCode), bT(mT(TT.key, TT.params))
          }
        },
        useFsAccessApi: !1
      }), ZT = RT.length <= 30 ? RT : `${RT.slice(0,27)}...`, IT = null !== (wT = null === BT || void 0 === BT ? void 0 : BT.base64Jpg) && void 0 !== wT ? wT : null, tT = AT.trim(), HT = tT.length >= hT.j && tT.length <= hT.h, Tw = LT && !BT && !lT, ww = LT && !HT;
      return (0, uT.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, uT.jsxs)("div", {
          ...PT({
            className: WT()("ThumbnailUploadDropzone", {
              ActiveDrag: pT,
              ValidationError: Tw
            })
          }),
          children: [(0, uT.jsx)("input", {
            ...qT()
          }), !pT && IT ? (0, uT.jsxs)(uT.Fragment, {
            children: [(0, uT.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, uT.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, uT.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, uT.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, uT.jsx)("img", {
                    src: IT,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, uT.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, uT.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, uT.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, uT.jsx)("img", {
                    src: IT,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, uT.jsxs)("div", {
              children: [(0, uT.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: ZT
              }), (0, uT.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: mT("thumbnail:preview")
              })]
            })]
          }) : (0, uT.jsxs)(uT.Fragment, {
            children: [(0, uT.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, uT.jsx)(VT.d, {
                name: "image"
              })
            }), (0, uT.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: mT("thumbnail:dragImageHere")
            })]
          })]
        }), Tw && (0, uT.jsx)("div", {
          className: "ThumbnailUploadError",
          children: mT("thumbnail:imageRequired")
        }), (0, uT.jsx)(xT.b, {
          className: WT()("ThumbnailUploadNameInput", {
            ValidationError: ww
          }),
          placeholderText: mT("thumbnail:thumbnailName"),
          defaultValue: AT,
          onValueChange: TT => {
            DT(TT)
          },
          maxLength: hT.h
        }), ww && (0, uT.jsx)("div", {
          className: "ThumbnailUploadError",
          children: mT("thumbnail:nameRequired", {
            min: hT.j,
            max: hT.h
          })
        }), (0, uT.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, uT.jsx)(cT.e, {
            checked: MT,
            onChange: TT => {
              fT(TT.target.checked)
            }
          }), mT("thumbnail:setAsThumbnailOnceApproved")]
        }), gT && (0, uT.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: mT("thumbnail:heavyCompressionWarning")
        }), lT && (0, uT.jsx)("div", {
          className: "ThumbnailUploadError",
          children: lT
        }), (0, uT.jsx)(rT.m, {
          disabled: kT,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (ET(!0), !UT.current && BT && HT && yT) {
              UT.current = !0, XT(!0), bT(null);
              try {
                await oT(BT.base64Jpg, tT, MT ? NT : null)
              } catch (TT) {
                const wT = function(TT) {
                  var wT;
                  if (TT instanceof sT.e && TT.errorMessageForUser) return {
                    key: TT.errorMessageForUser,
                    params: null !== (wT = TT.errorMessageTranslationParams) && void 0 !== wT ? wT : void 0,
                    reportCode: null
                  };
                  const NT = `thumbnail_upload_${(0,aT.j)(TT)}`;
                  return TT instanceof sT.e && 429 === TT.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: NT
                  } : (0, aT.d)(TT) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: NT
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: NT
                  }
                }(TT);
                null !== wT.reportCode && (0, zT.reportClientError)("uncaught", TT, wT.reportCode), bT(mT(wT.key, wT.params))
              } finally {
                UT.current = !1, XT(!1)
              }
            } else yT || GT()
          },
          children: mT(kT ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Tw = 2e3;

    function ww(TT) {
      let {
        schematicId: wT,
        ownedThumbnailCount: NT,
        onClose: yT,
        onThumbnailReady: rT
      } = TT;
      const {
        t: xT
      } = (0, YT.G)(), {
        userContext: oT
      } = (0, LT.b)(), [mT, BT] = (0, dT.useState)(!1), [FT, RT] = (0, dT.useState)(!1), [ST, AT] = (0, dT.useState)(!1), DT = (0, dT.useRef)(), {
        loading: MT,
        eligibility: fT
      } = (0, jT.c)(), kT = (0, jT.g)();
      (0, dT.useEffect)((() => () => {
        clearTimeout(DT.current)
      }), []);
      const XT = [];
      oT.isLoggedIn() || XT.push(xT("thumbnail:mustBeLoggedInToUpload")), NT >= hT.M && XT.push(xT("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: hT.M
      }));
      const UT = null === fT || void 0 === fT ? void 0 : fT.thumbnailUploadWait;
      if (UT && XT.push(kT("accountAge" === UT.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", UT.until)), !mT && XT.length > 0) return (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsx)(qT.b, {
          role: "heading",
          "aria-level": 1,
          children: xT("thumbnail:cannotUploadThumbnail")
        }), (0, uT.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: XT.map((TT => (0, uT.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, uT.jsx)(VT.d, {
              name: "triangle-exclamation"
            }), (0, uT.jsx)("span", {
              children: TT
            })]
          }, TT)))
        })]
      });
      if (MT) return (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsx)(qT.b, {
          role: "heading",
          "aria-level": 1,
          children: xT("thumbnail:uploadThumbnail")
        }), (0, uT.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, uT.jsx)(GT.b, {})
        })]
      });
      return (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsx)(qT.b, {
          role: "heading",
          "aria-level": 1,
          children: xT("thumbnail:uploadThumbnail")
        }), (0, uT.jsxs)("div", {
          className: WT()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: mT
          }),
          children: [mT && (0, uT.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, uT.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, uT.jsx)(VT.d, {
                name: "check"
              }), (0, uT.jsx)(KT.e, {})]
            }), (0, uT.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: xT("thumbnail:thumbnailUploaded")
            })]
          }), (0, uT.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, uT.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, uT.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: xT("thumbnail:chooseImage", {
                  maxSizeKb: ZT
                })
              }), (0, uT.jsx)(HT, {
                schematicId: wT,
                hasReadUploadPolicy: FT,
                onPolicyValidationError: () => {
                  AT(!0)
                },
                onThumbnailReady: async (TT, wT, NT) => {
                  await rT(TT, wT, NT), BT(!0), DT.current = setTimeout(yT, Tw)
                }
              })]
            }), (0, uT.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, uT.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: xT("thumbnail:uploadPolicy")
              }), (0, uT.jsx)(PT.c, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, uT.jsxs)("label", {
                className: WT()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: ST && !FT
                }),
                children: [(0, uT.jsx)(cT.e, {
                  checked: FT,
                  onChange: TT => {
                    RT(TT.target.checked)
                  }
                }), xT("thumbnail:agreeToUploadPolicy")]
              }), ST && !FT && (0, uT.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: xT("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }

    function Nw(TT) {
      let {
        imageUrl: wT,
        thumbnailName: NT,
        onClose: dT
      } = TT;
      const {
        t: yT
      } = (0, YT.G)();
      return (0, uT.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, uT.jsx)(qT.b, {
          children: yT("thumbnail:deleteThumbnail")
        }), (0, uT.jsxs)(MT.d, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== wT && (0, uT.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: wT,
            alt: NT
          }), (0, uT.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: NT
          })]
        }), (0, uT.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: yT("thumbnail:deleteThumbnailConfirmation")
        }), (0, uT.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, uT.jsxs)(rT.Q, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => dT(!0),
            children: [(0, uT.jsx)(VT.d, {
              name: "trash-can"
            }), " ", yT("general:delete")]
          }), (0, uT.jsx)(rT.j, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => dT(!1),
            children: yT("general:cancel")
          })]
        })]
      })
    }
    var dw = NT(147);
    const yw = ["thumbnail:policyFollowGuidelines"],
      rw = {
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
          policyRows: yw,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: yw,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: yw,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function xw(TT) {
      let {
        rejectedThumbnails: wT,
        isAcknowledging: NT,
        onAcknowledge: dT
      } = TT;
      const {
        t: yT
      } = (0, YT.G)();
      return (0, uT.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, uT.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: yT("thumbnail:rejectedByModerators")
        }), wT.map((TT => (0, uT.jsx)(Yw, {
          rejected: TT
        }, TT.thumbnail.id))), (0, uT.jsx)(rT.m, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: dT,
          disabled: NT,
          children: NT ? (0, uT.jsx)(GT.b, {}) : yT("thumbnail:gotIt")
        })]
      })
    }

    function Yw(TT) {
      var wT;
      let {
        rejected: {
          thumbnail: NT,
          rejection: dT
        }
      } = TT;
      const {
        t: yT
      } = (0, YT.G)(), rT = null !== (wT = (0, dw.b)(rw, dT.policyId)) && void 0 !== wT ? wT : rw["custom-game-bad-thumbnail"], xT = new Date(dT.at).toLocaleDateString();
      return (0, uT.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, uT.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== NT.preview && (0, uT.jsx)("img", {
            src: NT.preview,
            alt: NT.name
          }), null === NT.preview && (0, uT.jsx)(VT.d, {
            name: "image-slash"
          })]
        }), (0, uT.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, uT.jsx)("div", {
            className: "RejectedThumbnailName",
            children: NT.name
          }), (0, uT.jsx)("div", {
            children: null !== dT.gameName ? yT("thumbnail:rejectedGameAndDate", {
              game: dT.gameName,
              date: xT
            }) : xT
          }), null !== dT.reason && (0, uT.jsx)("div", {
            children: yT("creatorModeration:moderatorNote", {
              reason: dT.reason
            })
          }), rT.policyRows.length > 0 && (0, uT.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: rT.policyRows.map((TT => (0, uT.jsxs)("li", {
              children: [(0, uT.jsx)(VT.d, {
                name: "x"
              }), (0, uT.jsx)("span", {
                children: yT(TT)
              })]
            }, TT)))
          }), (0, uT.jsxs)("div", {
            children: [null !== rT.example && null === dT.reason && `${yT(rT.example)} `, yT(rT.fix)]
          })]
        })]
      })
    }
    var Gw = NT(1424);

    function ow(TT) {
      return null !== TT.preview ? TT.preview : TT.approved ? `${Gw.clientSideServerUrls.s3Url}/${(0,bT.f)(TT.id)}` : null
    }

    function Vw(TT) {
      return null !== TT.pendingKey ? {
        pendingKey: TT.pendingKey
      } : {
        thumbnailId: TT.id
      }
    }

    function hw(TT) {
      var wT, NT;
      let {
        schematicData: xT,
        updateSchematicData: oT,
        publishFormEnabled: hT,
        onClose: mT
      } = TT;
      const {
        t: BT
      } = (0, YT.G)(), {
        userContext: FT,
        isUserContextUpdating: RT
      } = (0, LT.b)(), ST = (0, eT.c)(), [AT, DT] = (0, dT.useState)([]), [fT, kT] = (0, dT.useState)([]), [XT, UT] = (0, dT.useState)(!0), [lT, bT] = (0, dT.useState)(!1), [iT, cT] = (0, dT.useState)(null !== (wT = xT.customThumbnailId) && void 0 !== wT ? wT : null), [KT, jT] = (0, dT.useState)(null), PT = (0, dT.useRef)(null !== (NT = xT.customThumbnailId) && void 0 !== NT ? NT : null), qT = (0, dT.useRef)(0), zT = (0, dT.useRef)(null), sT = (0, dT.useRef)(null), aT = (0, dT.useRef)(null), pT = (0, dT.useRef)(!1);

      function nT(TT, wT) {
        aT.current && (clearTimeout(aT.current), aT.current = null), jT(TT), null !== TT && wT && (aT.current = setTimeout((() => {
          jT(null), aT.current = null
        }), 5e3))
      }(0, dT.useEffect)((() => () => {
        clearTimeout(sT.current), clearTimeout(aT.current)
      }), []);
      const vT = (0, dT.useCallback)((() => {
        UT(!0), gT.e.getOwnedThumbnails(FT).then((TT => {
          const wT = [],
            NT = [];
          for (const dT of TT.thumbnails) dT.rejection ? wT.push({
            thumbnail: dT,
            rejection: dT.rejection
          }) : NT.push(dT);
          wT.sort(((TT, wT) => wT.rejection.at - TT.rejection.at)), NT.sort(((TT, wT) => {
            const NT = TT.approved ? 1 : 0,
              dT = (wT.approved ? 1 : 0) - NT;
            return 0 !== dT ? dT : wT.lastUpdatedAt - TT.lastUpdatedAt
          })), kT(wT), DT(NT)
        })).catch((TT => {
          console.error("Failed to fetch thumbnails:", TT)
        })).finally((() => {
          UT(!1)
        }))
      }), [FT]);
      async function JT(TT, wT, NT) {
        return gT.e.uploadSchematicThumbnail(FT, TT, wT, NT).then((() => {
          nT({
            text: BT("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), vT()
        }))
      }

      function OT() {
        qT.current = Date.now(), sT.current = null;
        const TT = zT.current;
        zT.current = null, nT({
          text: BT("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), gT.e.setSchematicThumbnail(FT, xT.schematicId, TT).then((() => {
          ST.current && (nT({
            text: BT("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), PT.current = TT, oT("customThumbnailId", TT), oT("customThumbnailBlurhash", void 0), oT("customThumbnailVariants", void 0))
        })).catch((TT => {
          ST.current && (nT({
            text: TT.errorMessageForUser ? BT(TT.errorMessageForUser, TT.errorMessageTranslationParams) : BT("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), cT(PT.current))
        }))
      }

      function CT(TT) {
        cT(TT), zT.current = TT;
        const wT = Date.now() - qT.current;
        wT >= 1e3 ? OT() : (nT({
          text: BT("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), sT.current || (sT.current = setTimeout((() => {
          OT()
        }), 1e3 - wT)))
      }
      return (0, dT.useEffect)((() => {
        !1 === RT && vT()
      }), [RT, vT]), (0, uT.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, uT.jsxs)("div", {
          className: "SectionTitle",
          children: [BT("thumbnail:gameThumbnail"), KT && (0, uT.jsx)("span", {
            className: WT()("ThumbnailActionMsg", `ThumbnailActionMsg--${KT.type}`),
            children: KT.text
          })]
        }), (0, uT.jsxs)(MT.d, {
          level: 2,
          className: "SectionBody",
          children: [fT.length > 0 && (0, uT.jsx)(xw, {
            rejectedThumbnails: fT,
            isAcknowledging: lT,
            onAcknowledge: async function() {
              bT(!0);
              const TT = await Promise.allSettled(fT.map((TT => {
                let {
                  thumbnail: wT
                } = TT;
                return gT.e.deleteSchematicThumbnail(FT, Vw(wT))
              })));
              if (!ST.current) return;
              bT(!1);
              const wT = TT.filter((TT => "rejected" === TT.status));
              wT.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", wT), nT({
                text: BT("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), vT()
            }
          }), (0, uT.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, uT.jsxs)(MT.d, {
              level: 3,
              surface: "raised",
              className: WT()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === iT
              }),
              onClick: () => CT(null),
              children: [(0, uT.jsx)(ET.e, {
                game: {
                  schematicId: xT.schematicId,
                  imageBlurhash: xT.imageBlurhash
                }
              }), (0, uT.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: BT("general:default")
              })]
            }), XT && (0, uT.jsx)(GT.b, {}), AT.map((TT => {
              var wT;
              const NT = ow(TT);
              return (0, uT.jsxs)(MT.d, {
                level: 3,
                surface: "raised",
                className: WT()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: TT.approved && iT === TT.id,
                  ThumbnailGridItemPending: !TT.approved
                }),
                onClick: () => {
                  TT.approved && CT(TT.id)
                },
                children: [null !== NT && (0, uT.jsx)("img", {
                  src: NT,
                  alt: TT.name
                }), (0, uT.jsx)(rT.Q, {
                  className: "ThumbnailDeleteButton",
                  onClick: wT => async function(TT, wT) {
                    TT.stopPropagation();
                    const NT = await yT.NotificationProvider.showCustomPopup({
                        body: TT => (0, uT.jsx)(Nw, {
                          imageUrl: ow(wT),
                          thumbnailName: wT.name,
                          onClose: wT => {
                            wT && (pT.current = !0), TT()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: mT
                      }).getResult(),
                      dT = pT.current;
                    pT.current = !1, dT && !0 === NT && (ST.current && nT({
                      text: BT("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), gT.e.deleteSchematicThumbnail(FT, Vw(wT)).then((() => {
                      ST.current && (nT({
                        text: BT("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== wT.id && PT.current === wT.id && CT(null), vT())
                    })).catch((TT => {
                      ST.current && nT({
                        text: TT.errorMessageForUser ? BT(TT.errorMessageForUser, TT.errorMessageTranslationParams) : BT("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(wT, TT),
                  children: (0, uT.jsx)(VT.d, {
                    name: "trash-can"
                  })
                }), TT.approved && (0, uT.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: TT.name
                }), !TT.approved && (0, uT.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, uT.jsx)(VT.d, {
                    name: "hourglass-clock"
                  })
                }), !TT.approved && (0, uT.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [TT.name, (0, uT.jsx)("br", {}), BT("thumbnail:pendingApproval")]
                })]
              }, null !== (wT = TT.id) && void 0 !== wT ? wT : TT.pendingKey)
            })), (0, uT.jsxs)("div", {
              className: WT()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !hT
              }),
              onClick: () => {
                hT && function(TT) {
                  let {
                    schematicId: wT,
                    ownedThumbnailCount: NT,
                    onThumbnailReady: dT,
                    onClose: rT
                  } = TT;
                  yT.NotificationProvider.showCustomPopup({
                    body: TT => (0, uT.jsx)(ww, {
                      schematicId: wT,
                      ownedThumbnailCount: NT,
                      onClose: TT,
                      onThumbnailReady: dT
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: rT,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: xT.schematicId,
                  ownedThumbnailCount: AT.length,
                  onThumbnailReady: JT,
                  onClose: mT
                })
              },
              children: [(0, uT.jsx)(VT.d, {
                name: "plus"
              }), (0, uT.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: BT("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var mw = NT(2859),
      Ww = NT(7447),
      Bw = NT(7451),
      Fw = NT(7459);

    function Rw(TT) {
      let {
        schematicData: wT,
        setTexturePack: NT,
        initializeTexturePack: yT,
        publishFormEnabled: rT
      } = TT;
      const {
        t: xT
      } = (0, YT.G)(), [GT, oT] = (0, dT.useState)(null), [VT, hT] = (0, dT.useState)(null), [mT, BT] = (0, dT.useState)(!1), FT = (0, eT.c)(), RT = rT && !mT, ST = wT.customTexturePackKey;

      function AT(TT) {
        var wT;
        oT(TT.metaData.id), hT(null !== (wT = TT.metaData.fromFolderName) && void 0 !== wT ? wT : null), (TT.metaData.id !== mw.m.CUSTOM || TT.metaData.fromFolderName) && NT(TT)
      }
      return (0, dT.useEffect)((() => {
        ST && (BT(!0), (0, Ww.d)(ST).then((TT => {
          var wT;
          FT.current && (TT ? (oT(TT.metaData.id), hT(null !== (wT = TT.metaData.fromFolderName) && void 0 !== wT ? wT : null), yT(TT)) : console.error(`No texture pack at ${ST}`))
        })).catch((TT => {
          console.error("Error fetching texture pack: ", TT)
        })).finally((() => {
          BT(!1)
        })))
      }), [ST, yT, FT]), (0, uT.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, uT.jsx)("div", {
          className: "SectionTitle",
          children: xT("customTexturePack:customTexturePack")
        }), (0, uT.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, uT.jsx)(MT.d, {
            level: 3,
            className: WT()("TexturePack", {
              Selected: null === GT && !mT,
              Disabled: !RT
            }),
            onClick: () => {
              RT && (oT(null), NT(null), hT(null))
            },
            children: (0, uT.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(mw.m).map((TT => (0, uT.jsx)(Bw.f, {
            id: TT,
            isSelected: TT === GT,
            setSelected: AT,
            disabled: !RT
          }, TT)))]
        }), GT === mw.m.CUSTOM && (0, uT.jsx)(Fw.c, {
          folderName: VT,
          onTexturePackUpdated: AT,
          disabled: !RT,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Sw = NT(7475);

    function Aw(TT) {
      var wT;
      let {
        gameCategory: NT,
        setGameCategory: dT,
        disabled: yT
      } = TT;
      const xT = null !== (wT = (0, BT.$)(NT)) && void 0 !== wT ? wT : "other";
      return (0, uT.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, uT.jsx)(ST.f, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: yT,
          children: (0, uT.jsx)(AT.c, {
            options: BT.Q.map((TT => ({
              value: TT,
              label: BT.P[TT]
            }))),
            value: xT,
            onChange: TT => {
              TT.value !== xT && dT(BT.M[TT.value][0])
            }
          })
        }), (0, uT.jsx)(ST.f, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: yT,
          children: (0, uT.jsx)(MT.d, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: BT.M[xT].map((TT => (0, uT.jsx)(rT.W, {
              active: TT === NT,
              onClick: () => {
                dT(TT)
              },
              children: (0, BT._)(TT)
            }, TT)))
          })
        })]
      })
    }
    var Dw = NT(7399);

    function Mw(TT) {
      let {
        editor: wT,
        onClose: NT
      } = TT;
      const {
        t: dT
      } = (0, YT.G)(), {
        schematicData: yT,
        updateSchematicData: rT,
        publishFormEnabled: GT,
        formEnabled: oT
      } = wT;
      return (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsxs)(fT, {
          icon: "pen-to-square",
          title: dT("worldBuilder:basicsSection"),
          disabled: !oT,
          children: [(0, uT.jsx)(kT, {
            label: dT("general:name"),
            caption: dT("worldBuilder:schematicNameTagsHint"),
            children: (0, uT.jsx)(xT.b, {
              className: "SchematicPageName",
              defaultValue: yT.name,
              onValueChange: TT => rT("name", TT),
              placeholderText: dT("worldBuilder:schematicNamePlaceholder"),
              maxLength: hT.eb
            })
          }), (0, uT.jsx)(kT, {
            label: dT("general:description"),
            children: (0, uT.jsx)(xT.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: yT.description,
              onValueChange: TT => rT("description", TT),
              placeholderText: dT("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: hT.db
            })
          }), (0, uT.jsx)(Aw, {
            gameCategory: yT.gameCategory,
            setGameCategory: TT => rT("gameCategory", TT),
            disabled: !GT
          }), !0 === yT.gamePublished && (0, uT.jsx)(hw, {
            schematicData: yT,
            updateSchematicData: rT,
            publishFormEnabled: GT,
            onClose: function() {
              null === NT || void 0 === NT || NT()
            }
          }), (0, uT.jsx)(Dw.g, {})]
        }), (0, uT.jsx)(UT, {
          schematicData: yT,
          updateSchematicData: rT,
          publishFormEnabled: GT,
          formEnabled: oT
        }), !0 === yT.gamePublished && (0, uT.jsx)(fT, {
          icon: "palette",
          title: dT("worldBuilder:texturePackSection"),
          disabled: !oT,
          children: (0, uT.jsx)(Rw, {
            schematicData: yT,
            setTexturePack: wT.setTexturePack,
            initializeTexturePack: wT.initializeTexturePack,
            publishFormEnabled: GT
          })
        })]
      })
    }

    function uw(TT) {
      let {
        editor: wT
      } = TT;
      const {
        t: NT
      } = (0, YT.G)(), {
        schematicData: dT,
        formEnabled: yT,
        hasUnsavedChanges: xT,
        publishSuspendedUntil: hT
      } = wT, mT = (0, jT.h)(), WT = !0 === dT.gamePublished ? hT : null, BT = yT && xT && null === WT;
      return (0, uT.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== WT && (0, uT.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: mT(WT)
        }), yT && xT && null === WT && (0, uT.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, uT.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), NT("worldBuilder:unsavedChanges")]
        }), (0, uT.jsx)(oT.e, {
          tooltipInner: (0, uT.jsx)("div", {
            className: "SaveButtonTooltip",
            children: NT(yT && !xT ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, uT.jsxs)(rT.f, {
            className: "SaveChangesButton",
            onClick: () => wT.saveSchematic(dT.gamePublished),
            disabled: !BT,
            children: [(0, uT.jsxs)("span", {
              className: yT ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, uT.jsx)(VT.d, {
                name: "wrench"
              }), " ", NT("worldBuilder:saveChanges")]
            }), !yT && (0, uT.jsx)(GT.b, {})]
          })
        })]
      })
    }

    function fw(TT) {
      let {
        schematic: wT,
        onSchematicUpdate: NT,
        onClose: yT,
        inSourceWorld: xT,
        presetGameCategory: GT
      } = TT;
      const {
        t: oT
      } = (0, YT.G)();

      function VT() {
        null === yT || void 0 === yT || yT()
      }
      const hT = (0, Sw.c)(wT, {
        onNavigateAway: VT,
        inSourceWorld: xT,
        presetGameCategory: GT
      });
      return (0, dT.useEffect)((() => {
        null === NT || void 0 === NT || NT(hT.schematicData)
      }), [hT.schematicData, NT]), (0, uT.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, uT.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, uT.jsx)(rT.e, {
            onClick: VT,
            children: oT("worldBuilder:back")
          }), (0, uT.jsx)(fT, {
            icon: "rocket-launch",
            title: oT("worldBuilder:actionsSection"),
            disabled: !hT.formEnabled,
            children: (0, uT.jsx)(lT.c, {
              editor: hT
            })
          }), (0, uT.jsx)(Mw, {
            editor: hT,
            onClose: VT
          })]
        }), (0, uT.jsx)(uw, {
          editor: hT
        })]
      })
    }

    function kw(TT) {
      let {
        schematic: wT,
        onSchematicUpdate: NT,
        onClose: dT,
        inSourceWorld: rT,
        presetGameCategory: xT
      } = TT;
      yT.NotificationProvider.showCustomPopup({
        body: TT => (0, uT.jsx)(fw, {
          schematic: wT,
          onSchematicUpdate: NT,
          onClose: TT,
          inSourceWorld: rT,
          presetGameCategory: xT
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: dT,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7390: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => RT
    });
    var dT = NT(78),
      yT = NT(93),
      rT = NT(1318),
      xT = NT.n(rT),
      YT = NT(1414),
      GT = NT(1763),
      oT = NT(1828),
      VT = NT(1734),
      hT = NT(1842),
      mT = NT(7399),
      WT = NT(1725),
      BT = NT(7410),
      FT = NT(1513);

    function RT(TT) {
      let {
        editor: wT,
        className: NT,
        publishRefusal: rT = null
      } = TT;
      const {
        t: RT
      } = (0, YT.G)(), {
        schematicData: ST,
        formEnabled: AT,
        publishFormEnabled: DT,
        publishSuspendedUntil: MT
      } = wT, uT = !AT || !DT, fT = (0, BT.h)(), [kT, XT] = (0, dT.useState)(!1), UT = () => {
        XT(!1)
      };
      return (0, FT.jsxs)("div", {
        className: xT()("PublishButtonContainer", NT),
        children: [wT.canEditSourceWorld && (0, FT.jsxs)(oT.f, {
          onClick: wT.editSourceWorld,
          disabled: !AT,
          children: [(0, FT.jsx)(GT.d, {
            name: "edit"
          }), " ", RT("worldBuilder:editSourceWorld")]
        }), !ST.gamePublished && (0, FT.jsx)(VT.e, {
          tooltipInner: (0, FT.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== rT && void 0 !== rT ? rT : RT("worldBuilder:publishAsGameDescription")
          }),
          children: (0, FT.jsxs)(oT.m, {
            onClick: () => {
              if (!0 !== ST.isStarterAutoExport) return wT.saveSchematic(!0);
              XT(!0)
            },
            disabled: uT || null !== rT || null !== MT,
            children: [(0, FT.jsx)(GT.d, {
              name: "rocket-launch"
            }), " ", RT("worldBuilder:publishAsGame"), " ", (0, FT.jsx)(GT.d, {
              name: "info-circle"
            })]
          })
        }), !0 === ST.gamePublished && (0, FT.jsxs)(FT.Fragment, {
          children: [(0, FT.jsx)(VT.e, {
            tooltipInner: (0, FT.jsx)("div", {
              className: "PublishButtonTooltip",
              children: RT("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, FT.jsxs)(oT.Q, {
              onClick: wT.unpublishSchematic,
              disabled: uT,
              children: [(0, FT.jsx)(GT.d, {
                name: "rocket-launch"
              }), " ", RT("worldBuilder:unpublishAsGame"), " ", (0, FT.jsx)(GT.d, {
                name: "info-circle"
              })]
            })
          }), (0, FT.jsxs)(oT.f, {
            onClick: wT.playGame,
            disabled: uT,
            children: [(0, FT.jsx)(GT.d, {
              name: "joystick"
            }), " ", RT("general:playGame")]
          })]
        }), !AT && (0, FT.jsx)(hT.b, {
          loaderType: "Secondary"
        }), !ST.gamePublished && null !== MT && (0, FT.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: fT(MT)
        }), wT.askingPublishingPolicy && (0, FT.jsx)(mT.d, {
          onAnswer: wT.answerPublishingPolicy
        }), kT && (0, yT.createPortal)((0, FT.jsx)(WT.b, {
          close: UT,
          disableExitButton: !0,
          body: (0, FT.jsx)(WT.g, {
            title: "worldBuilder:exportBeforePublish",
            confirm: {
              text: "general:ok",
              onClick: UT
            }
          })
        }), document.body)]
      })
    }
  },
  7349: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => mT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1763),
      xT = NT(1842),
      YT = NT(4863),
      GT = NT(792),
      oT = NT(4825),
      VT = NT(6070),
      hT = NT(1513);

    function mT(TT) {
      let {
        game: wT
      } = TT;
      const NT = (0, GT.is99NightsCrazyGamesBundle)() ? "large" : "small",
        dT = (0, oT.e)(wT, NT),
        mT = (0, YT.f)(dT),
        WT = void 0 !== mT.blurhash;
      return (0, hT.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mT.isLoading && !WT && (0, hT.jsx)(xT.b, {
          loaderType: "Secondary"
        }), !mT.failed && (null !== mT.src || WT) && (0, hT.jsx)("div", {
          className: yT()("SchematicImage", VT.h, {
            SchematicImageFadeIn: mT.fadeIn && !WT
          }),
          style: (0, VT.e)(mT),
          children: (0, hT.jsx)(VT.c, {
            image: mT
          })
        }), mT.failed && (0, hT.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hT.jsx)(rT.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7447: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      g: () => rT
    });
    var dT = NT(1424),
      yT = NT(1876);
    async function rT(TT, wT) {
      try {
        return await yT.e.getGame(TT, wT, !0)
      } catch (NT) {
        if ((0, yT.h)(NT)) throw NT;
        return console.error("Failed to get game, asking again", NT), await yT.e.getGame(TT, wT, !0)
      }
    }
    async function xT(TT) {
      const wT = await fetch(`${dT.clientSideServerUrls.s3Url}/${TT}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === wT.status || 403 === wT.status) return null;
      if (!wT.ok) throw new Error(`Failed to download the texture pack (${wT.status})`);
      return await wT.json()
    }
  },
  7410: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT,
      g: () => GT,
      h: () => oT
    });
    var dT = NT(78),
      yT = NT(1876),
      rT = NT(1414),
      xT = NT(1337);

    function YT() {
      let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: wT
      } = (0, xT.b)(), [NT, rT] = (0, dT.useState)((() => ({
        loading: TT && wT.isLoggedIn(),
        eligibility: null
      })));
      if ((0, dT.useEffect)((() => {
          if (!TT || !wT.isLoggedIn()) return void rT({
            loading: !1,
            eligibility: null
          });
          let NT = !1;
          return yT.e.getCreatorEligibility(wT).then((TT => {
            NT || rT({
              loading: !1,
              eligibility: TT
            })
          })).catch((TT => {
            console.warn("Failed to load creator eligibility", TT), NT || rT({
              loading: !1,
              eligibility: null
            })
          })), () => {
            NT = !0
          }
        }), [wT, TT]), null === NT.eligibility) return NT;
      const YT = Date.now(),
        {
          thumbnailUploadWait: GT,
          publishSuspendedUntil: oT
        } = NT.eligibility;
      return {
        loading: NT.loading,
        eligibility: {
          thumbnailUploadWait: null !== GT && GT.until > YT ? GT : null,
          publishSuspendedUntil: null !== oT && oT > YT ? oT : null
        }
      }
    }

    function GT() {
      const {
        t: TT,
        selectedLanguage: wT
      } = (0, rT.G)();
      return (NT, dT) => TT(NT, {
        date: (0, rT.f)(wT.code, NT, dT, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function oT() {
      const {
        t: TT,
        selectedLanguage: wT
      } = (0, rT.G)();
      return NT => {
        const dT = "worldBuilder:publishSuspended";
        return TT(dT, {
          date: (0, rT.f)(wT.code, dT, NT, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7475: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => DT
    });
    var dT = NT(78),
      yT = NT(136),
      rT = NT(741),
      xT = NT(714),
      YT = NT(3786),
      GT = NT(1926),
      oT = NT(26),
      VT = NT(2496),
      hT = NT(1876),
      mT = NT(2918),
      WT = NT(1720),
      BT = NT(2051),
      FT = NT(1337),
      RT = NT(1891),
      ST = NT(7410);

    function AT(TT, wT) {
      return {
        schematicId: TT.schematicId,
        name: TT.name,
        description: TT.description,
        gamePublished: wT,
        gameCategory: TT.gameCategory,
        defaultGamemode: TT.defaultGamemode,
        voidDeathHeight: TT.voidDeathHeight,
        disableKeepInventory: TT.disableKeepInventory,
        disableTpRequests: TT.disableTpRequests,
        disableLobbySpawn: TT.disableLobbySpawn,
        disableMobs: TT.disableMobs,
        disableSpawnProtection: TT.disableSpawnProtection,
        disableFallDamage: TT.disableFallDamage,
        worldBorder: TT.worldBorder,
        hideLobbyCode: TT.hideLobbyCode,
        enableSmpMarketplace: TT.enableSmpMarketplace,
        enableSurvivalGuns: TT.enableSurvivalGuns,
        enableSpawnReset: TT.enableSpawnReset,
        enableDayNight: TT.enableDayNight,
        persistWorld: TT.persistWorld,
        persistInventory: TT.persistInventory
      }
    }

    function DT(TT) {
      var wT, NT;
      let {
        onNavigateAway: DT,
        inSourceWorld: MT = !1,
        canManage: uT = !0,
        presetGameCategory: fT = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: kT
      } = (0, FT.b)(), XT = (0, RT.useNavigatePreserveSearch)(), [UT, lT] = (0, dT.useState)({
        ...TT,
        gameCategory: null !== fT && void 0 !== fT ? fT : TT.gameCategory
      }), [bT, gT] = (0, dT.useState)("Enter"), [eT, LT] = (0, dT.useState)(void 0), [ET, iT] = (0, dT.useState)(!1), cT = (0, dT.useRef)(AT(TT, TT.gamePublished)), KT = (0, dT.useRef)(void 0), jT = "Enter" === bT, PT = null !== (wT = null === (NT = (0, ST.c)(uT).eligibility) || void 0 === NT ? void 0 : NT.publishSuspendedUntil) && void 0 !== wT ? wT : null, qT = kT.playerHasRank("developer") || kT.playerHasRank("admin") || "Enter" === bT && !1 !== UT.schematicContainsSpawnBlock, zT = void 0 !== eT && eT !== KT.current || JSON.stringify(AT(UT, UT.gamePublished)) !== JSON.stringify(cT.current);

      function sT(TT, wT) {
        lT((NT => ({
          ...NT,
          [TT]: wT
        })))
      }
      const aT = (0, dT.useCallback)((TT => {
        KT.current = TT, LT(TT)
      }), []);

      function pT() {
        return (0, GT.t)((0, rT.y)(UT.schematicId), UT)
      }

      function nT(TT, wT) {
        gT("Loading");
        const NT = AT(UT, TT),
          dT = eT !== KT.current ? eT : void 0;
        hT.e.updateSchematic(kT, NT, dT, wT).then((wT => {
          let {
            customTexturePackKey: dT
          } = wT;
          gT("Success"), sT("customTexturePackKey", dT), cT.current = NT, KT.current = void 0, LT(void 0), !TT || UT.gamePublished || DT || BT.f.showGamePublished(UT.name, pT()), setTimeout((() => {
            sT("gamePublished", TT), gT("Enter")
          }), 1e3)
        })).catch((TT => {
          if (TT instanceof xT.e && TT.errorMessageForUser === YT.A && void 0 === wT) return gT("Enter"), void iT(!0);
          var NT;
          (console.error("Failed to save schematic:", TT), gT("Error"), TT instanceof xT.e && TT.errorMessageForUser) && WT.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: TT.errorMessageForUser,
            textOpts: {
              subtitle: null !== (NT = TT.errorMessageTranslationParams) && void 0 !== NT ? NT : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            gT("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: UT,
        updateSchematicData: sT,
        setTexturePack: LT,
        initializeTexturePack: aT,
        updateState: bT,
        formEnabled: jT,
        publishFormEnabled: qT,
        hasUnsavedChanges: zT,
        publishSuspendedUntil: PT,
        canEditSourceWorld: !MT,
        saveSchematic: nT,
        unpublishSchematic: function() {
          WT.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((TT => {
            !0 === TT && nT(!1)
          }))
        },
        askingPublishingPolicy: ET,
        answerPublishingPolicy: function(TT) {
          iT(!1), TT && nT(!0, YT.D)
        },
        editSourceWorld: function() {
          gT("Loading"), mT.d.getSourceWorld(UT.schematicId).then((TT => {
            VT.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, oT.f)("other"), XT((0, yT.c)("classic", TT)), null === DT || void 0 === DT || DT()
          })).catch((TT => {
            console.error("Failed to get source world:", TT), gT("Error"), setTimeout((() => {
              gT("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          VT.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), XT(pT()), null === DT || void 0 === DT || DT()
        }
      }
    }
  },
  7459: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => RT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(7414),
      YT = NT(1842),
      GT = NT(1414),
      oT = NT(5705),
      VT = NT(5839),
      hT = NT(1763),
      mT = NT(5707),
      WT = NT(7462),
      BT = NT(7465),
      FT = NT(1513);

    function RT(TT) {
      let {
        folderName: wT,
        onTexturePackUpdated: yT,
        disabled: RT = !1,
        maxFileSizeMb: ST,
        packOwner: AT
      } = TT;
      const {
        t: DT
      } = (0, GT.G)(), [MT, uT] = (0, dT.useState)(!1), [fT, kT] = (0, dT.useState)(null), [XT, UT] = (0, dT.useState)(null), lT = (0, dT.useRef)(null);
      async function bT(TT) {
        uT(!0);
        try {
          const wT = await (0, oT.p)(TT);
          if ("customGame" === AT && (0, VT.m)(wT)) return void kT(DT(VT.d));
          if (void 0 !== ST) {
            const TT = JSON.stringify(wT).length / 1048576;
            if (TT > ST) return void kT(DT("customTexturePack:packTooBig", {
              size: TT.toFixed(1),
              max: ST
            }))
          }
          kT(null), UT(null), yT(wT), lT.current = wT,
            function(TT, wT) {
              const dT = TT.modelOverrides;
              dT && Promise.all([NT.e(280), NT.e(279)]).then((() => NT(37620))).then((NT => {
                let {
                  packDisplayName: yT,
                  refusedPackModels: rT,
                  packModelSummary: xT
                } = NT;
                const YT = yT(TT.metaData);
                wT(xT(YT, rT(YT, dT, !1)))
              })).catch((TT => {
                console.error("Checking the texture pack's models failed:", TT)
              }))
            }(wT, (TT => {
              lT.current === wT && UT(TT)
            }))
        } catch (wT) {
          if (wT instanceof mT.e) {
            const TT = "customTexturePack:invalidPack" !== wT.translationKey || (0, BT.e)() ? wT.translationKey : "customTexturePack:invalidPackZip";
            kT((0, WT.l)(DT, TT, wT.params))
          } else console.error("Couldn't read the texture pack", wT), kT(DT("customTexturePack:errorTitle"))
        } finally {
          uT(!1)
        }
      }
      const {
        getRootProps: gT,
        getInputProps: eT,
        isDragActive: LT,
        open: ET
      } = (0, xT.b)({
        onDrop: bT,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: RT
      });
      return (0, FT.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, FT.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [DT("settingsMenu:customTextureWarning"), ".", (0, FT.jsx)("br", {}), DT("settingsMenu:viewDocumentation"), ":", " ", (0, FT.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), fT && (0, FT.jsxs)("div", {
          className: "CustomTextureError",
          children: [DT("general:error"), ": ", fT]
        }), XT && (0, FT.jsx)("div", {
          className: "CustomTextureError",
          children: XT
        }), (0, FT.jsxs)("div", {
          ...gT({
            className: rT()("CustomTextureFolderUpload", {
              ActiveDrag: LT,
              Disabled: RT
            })
          }),
          children: [(0, FT.jsx)("input", {
            ...eT({
              webkitdirectory: "true"
            })
          }), MT && (0, FT.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, FT.jsx)(YT.b, {})
          }), !MT && !LT && wT && (0, FT.jsxs)(FT.Fragment, {
            children: [(0, FT.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, FT.jsx)(hT.d, {
                name: "folder-image"
              })
            }), (0, FT.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: wT
            })]
          }), !MT && (LT || !wT) && (0, FT.jsxs)(FT.Fragment, {
            children: [(0, FT.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, FT.jsx)(hT.d, {
                name: "up-from-bracket"
              })
            }), (0, FT.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: DT((0, BT.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !MT && (0, FT.jsx)(BT.b, {
            disabled: RT,
            openFolderPicker: ET,
            onFiles: TT => {
              bT(TT)
            }
          })]
        })]
      })
    }
  },
  7465: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => VT,
      e: () => oT
    });
    var dT = NT(78),
      yT = NT(1828),
      rT = NT(1414),
      xT = NT(120),
      YT = NT(5658),
      GT = NT(1513);

    function oT() {
      return !(0, xT.isMobile)()
    }

    function VT(TT) {
      let {
        disabled: wT,
        openFolderPicker: NT,
        onFiles: xT
      } = TT;
      const {
        t: VT
      } = (0, rT.G)(), hT = (0, dT.useRef)(null);
      return (0, GT.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, GT.jsx)("input", {
          ref: hT,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(TT) {
            const wT = Array.from(TT.target.files);
            TT.target.value = "", xT(wT)
          }
        }), oT() && (0, GT.jsx)(yT.f, {
          disabled: wT,
          onClick: NT,
          children: VT("general:chooseFolder")
        }), (0, GT.jsx)(yT.f, {
          disabled: wT,
          onClick: () => {
            (0, YT.f)(hT.current)
          },
          children: VT("general:chooseZip")
        })]
      })
    }
  },
  7451: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT,
      f: () => RT
    });
    var dT = NT(5705),
      yT = NT(2859),
      rT = NT(78),
      xT = NT(1318),
      YT = NT.n(xT),
      GT = NT(1501),
      oT = NT(1842),
      VT = NT(5698),
      hT = NT(1720),
      mT = NT(7459),
      WT = NT(7471),
      BT = NT(1513);

    function FT() {
      var TT;
      const [, wT] = (0, rT.useReducer)((TT => TT + 1), 0);

      function NT(TT) {
        VT.d.setFromJson(TT, "player");
        const NT = VT.d.saveTexturePack(),
          dT = VT.d.toJson();
        NT.then((TT => {
          TT && (0, WT.b)(dT)
        })), wT()
      }
      async function xT(TT) {
        if (VT.d.getId() !== TT.metaData.id) {
          if (VT.d.getId() === yT.m.CUSTOM && VT.d.getFromFolderName()) {
            const TT = hT.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await TT.getResult()) return
          }
          NT(TT)
        }
      }
      const YT = dT.e,
        GT = [YT, ...Object.values(yT.m).filter((TT => TT !== YT))];
      return (0, BT.jsx)(BT.Fragment, {
        children: (0, BT.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, BT.jsx)("div", {
            className: "TexturePackList",
            children: GT.map((TT => (0, BT.jsx)(RT, {
              id: TT,
              isSelected: TT === VT.d.getId(),
              setSelected: xT
            }, TT)))
          }), VT.d.getId() === yT.m.CUSTOM && (0, BT.jsx)(mT.c, {
            folderName: null !== (TT = VT.d.getFromFolderName()) && void 0 !== TT ? TT : null,
            onTexturePackUpdated: function(TT) {
              NT(TT)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function RT(TT) {
      let {
        id: wT,
        isSelected: NT,
        setSelected: xT,
        disabled: VT = !1
      } = TT;
      const [hT, mT] = (0, rT.useState)(!0), [WT, FT] = (0, rT.useState)(""), [RT, ST] = (0, rT.useState)(""), [AT, DT] = (0, rT.useState)(""), MT = (0, rT.useRef)({});
      return (0, rT.useEffect)((() => {
        (0, dT.o)(wT).then((TT => {
          var wT;
          TT && (MT.current = TT, mT(!1), FT(MT.current.metaData.name), ST(MT.current.metaData.author), DT(null !== (wT = MT.current.metaData.previewImage) && void 0 !== wT ? wT : ""))
        })).catch((TT => {
          console.warn(`Failed to fetch texture pack ${wT}`, TT)
        }))
      }), [wT]), (0, BT.jsxs)(GT.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": VT || void 0,
        className: YT()("TexturePack", {
          Selected: NT,
          Custom: wT === yT.m.CUSTOM,
          Disabled: VT
        }),
        onClick: () => {
          hT || VT || xT(MT.current)
        },
        children: [(0, BT.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: AT ? `url(${AT})` : void 0
          }
        }), hT && (0, BT.jsx)("div", {
          className: "TexturePackName",
          children: (0, BT.jsx)(oT.b, {})
        }), !hT && WT && (0, BT.jsx)("div", {
          className: "TexturePackName",
          children: WT
        }), !hT && RT && (0, BT.jsx)("div", {
          className: "TexturePackAuthor",
          children: RT
        })]
      })
    }
  },
  7462: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      i: () => xT,
      l: () => rT
    });
    var dT = NT(5405);
    const yT = [TT => TT.strict ? "strict" : "nonStrict", TT => TT.program];

    function rT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dT = {};
      for (const yT in NT) dT[yT] = `\0${yT}\0`;
      return TT(wT, dT).replace(/\0(\w+)\0/g, ((TT, wT) => NT[wT]))
    }

    function xT(TT) {
      return null === TT.file ? null : TT.line > 0 ? `${TT.file}:${TT.line}` : TT.file
    }

    function YT(TT) {
      const wT = new Map(TT.map((TT => [GT(TT).join("."), TT])));
      if (0 === wT.size) return [];
      const NT = VT([...wT.values()]);
      return 0 === NT[0].length ? [] : NT
    }

    function GT(TT) {
      return yT.map((wT => wT(TT)))
    }
    const oT = yT.map((TT => new Set(dT.f.map(TT)).size));

    function VT(TT) {
      const wT = yT.map((wT => new Set(TT.map(wT)))),
        NT = wT.reduce(((TT, wT) => TT * wT.size), 1),
        dT = wT.every(((TT, wT) => 1 === TT.size || TT.size === oT[wT]));
      if (NT === TT.length && dT) return [yT.filter(((TT, NT) => 1 === wT[NT].size)).map((wT => wT(TT[0])))];
      let rT = null;
      for (let xT = 0; xT < yT.length; xT++) {
        if (1 === wT[xT].size) continue;
        const NT = hT(TT, yT[xT]).flatMap(VT);
        (null === rT || NT.length < rT.length) && (rT = NT)
      }
      return rT
    }

    function hT(TT, wT) {
      const NT = new Map;
      for (const yT of TT) {
        var dT;
        const TT = wT(yT);
        NT.set(TT, [...null !== (dT = NT.get(TT)) && void 0 !== dT ? dT : [], yT])
      }
      return [...NT.values()]
    }
  },
  7473: (TT, wT, NT) => {
    function dT(TT, wT) {
      return xT(TT, wT)
    }

    function yT(TT, wT) {
      return xT(rT(TT), rT(wT))
    }

    function rT(TT) {
      var wT, NT, dT, yT, rT;
      return {
        textureOverrides: null !== (wT = TT.textureOverrides) && void 0 !== wT ? wT : {},
        modelOverrides: null !== (NT = TT.modelOverrides) && void 0 !== NT ? NT : {},
        skyBoxes: null !== (dT = TT.skyBoxes) && void 0 !== dT ? dT : {},
        customCss: null !== (yT = TT.customCss) && void 0 !== yT ? yT : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (rT = TT.animations) && void 0 !== rT ? rT : {}
      }
    }

    function xT(TT, wT) {
      if (TT === wT) return !0;
      if ("object" !== typeof TT || "object" !== typeof wT || null === TT || null === wT || Array.isArray(TT) !== Array.isArray(wT)) return !1;
      const NT = TT,
        dT = wT,
        yT = Object.keys(NT);
      return yT.length === Object.keys(dT).length && yT.every((TT => Object.prototype.hasOwnProperty.call(dT, TT) && xT(NT[TT], dT[TT])))
    }
    NT.d(wT, {
      d: () => yT,
      g: () => dT
    })
  },
  7471: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      e: () => YT
    });
    var dT = NT(2859),
      yT = NT(7473);
    let rT = null;

    function xT(TT) {
      rT = {
        pack: TT.metaData.id === dT.d ? null : TT
      }
    }

    function YT(TT) {
      return !(null === rT || !(0, yT.g)(rT.pack, TT)) && (rT = null, !0)
    }
  },
  7383: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);