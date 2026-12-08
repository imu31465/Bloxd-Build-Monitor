export const id = 132;
export const ids = [132];
export const modules = {
  6990: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => gP,
      f: () => IP,
      j: () => jP
    });
    RP(6995);
    var AP = RP(1442),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1673),
      GP = (RP(71), RP(5937)),
      lP = RP(1706),
      wP = RP(1536);

    function IP(PP) {
      let {
        children: JP,
        label: RP,
        className: fP,
        circleInfoText: GP,
        disabled: IP,
        onLabelClick: gP
      } = PP;
      const {
        t: jP
      } = (0, AP.A)(), vP = (0, wP.jsxs)("div", {
        className: sP()("Label", {
          ClickableLabel: void 0 !== gP
        }),
        onClick: gP,
        children: [jP(RP), GP && (0, wP.jsx)(lP.b, {
          name: "circle-info"
        })]
      });
      return (0, wP.jsxs)("div", {
        className: sP()("LabeledInput", {
          [fP]: fP,
          DisabledLabelInput: IP
        }),
        children: [GP && (0, wP.jsx)(SP.g, {
          tooltipInner: (0, wP.jsx)("div", {
            className: "LabeledInputTooltip",
            children: jP(GP)
          }),
          children: vP
        }), !GP && vP, JP]
      })
    }

    function gP(PP) {
      let {
        checked: JP,
        setChecked: RP,
        disabled: AP = !1
      } = PP;
      return (0, wP.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": AP || void 0,
        onClick: PP => {
          AP || RP(!JP)
        },
        children: (0, wP.jsx)(GP.b, {
          checked: JP,
          onChange: PP => {
            RP(PP.target.checked)
          },
          disabled: AP
        })
      })
    }

    function jP(PP) {
      let {
        checked: JP,
        setChecked: RP,
        disabled: AP
      } = PP;
      return (0, wP.jsx)("div", {
        className: sP()("SwitchContainer", {
          SwitchContainerDisabled: AP
        }),
        onClick: () => {
          AP || RP(!JP)
        },
        children: (0, wP.jsx)(GP.b, {
          className: "SwitchCheckbox",
          checked: JP,
          onChange: PP => {
            RP(PP.target.checked)
          },
          disabled: !!AP
        })
      })
    }
  },
  7003: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(6269),
      SP = RP(1442),
      GP = RP(1536);
    const lP = [...sP.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function wP(PP) {
      const {
        disabled: JP,
        hideWrapper: RP
      } = PP, {
        t: AP
      } = (0, SP.A)(), wP = PP.advancedMode ? lP.map((JP => [JP, PP.callbacks[JP]])) : sP.k.map((JP => [JP, PP.callbacks[JP]])), gP = (0, GP.jsx)("div", {
        className: fP()("PluginsGrid", {
          SectionBody: !RP
        }),
        children: wP.map((PP => {
          let [RP, AP] = PP;
          return (0, GP.jsx)(IP, {
            plugin: RP,
            callbacks: AP,
            disabled: JP
          }, RP)
        }))
      });
      return RP ? gP : (0, GP.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, GP.jsx)("div", {
          className: "SectionTitle",
          children: AP("worldBuilder:pluginsSection")
        }), gP]
      })
    }

    function IP(PP) {
      let {
        plugin: JP,
        callbacks: {
          isEnabled: RP,
          lD: AP
        },
        disabled: sP
      } = PP;
      const {
        t: lP
      } = (0, SP.A)(), wP = RP();
      return (0, GP.jsxs)("div", {
        className: fP()("PluginCard", {
          PluginCardEnabled: wP,
          PluginCardDisabledForm: sP
        }),
        "data-pad-focusable": !0,
        "aria-disabled": sP || void 0,
        onClick: () => {
          sP || AP(!wP)
        },
        children: [(0, GP.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, GP.jsx)("img", {
            src: `/textures/games/classic/customGames/${JP}.png`,
            alt: JP
          })
        }), (0, GP.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, GP.jsx)("div", {
            className: "PluginCardTitle",
            children: lP(gP[JP])
          }), (0, GP.jsx)("div", {
            className: "PluginCardDescription",
            children: lP(jP[JP])
          })]
        }), (0, GP.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: lP(wP ? "general:on" : "general:off")
        })]
      })
    }
    const gP = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      jP = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7024: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => wP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1442),
      SP = RP(1706),
      GP = RP(1536);

    function lP(PP) {
      let {
        textKey: JP,
        allowed: RP
      } = PP;
      const {
        t: AP
      } = (0, sP.A)();
      return (0, GP.jsxs)("li", {
        className: fP()("PolicyListItem", RP ? "Allowed" : "NotAllowed"),
        children: [(0, GP.jsx)(SP.b, {
          name: RP ? "check" : "x"
        }), (0, GP.jsx)("span", {
          children: AP(JP)
        })]
      })
    }

    function wP(PP) {
      let {
        allowed: JP,
        notAllowed: RP
      } = PP;
      return (0, GP.jsxs)("ul", {
        className: "PolicyList",
        children: [JP.map((PP => (0, GP.jsx)(lP, {
          textKey: PP,
          allowed: !0
        }, PP))), RP.map((PP => (0, GP.jsx)(lP, {
          textKey: PP,
          allowed: !1
        }, PP)))]
      })
    }
  },
  7019: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => ZP,
      f: () => nP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(93),
      GP = RP(3596),
      lP = RP(1442),
      wP = RP(6990),
      IP = RP(1706),
      gP = RP(1664),
      jP = RP(1784),
      vP = RP(6228),
      yP = RP(7024),
      zP = RP(1536);

    function pP(PP) {
      return (0, SP.createPortal)((0, zP.jsx)(gP.c, {
        ...PP
      }), document.body)
    }
    const xP = GP.H.map((PP => `worldBuilder:publishingPolicy_${PP}`)),
      LP = Object.keys(GP.J).map((PP => `worldBuilder:publishingPolicy_${PP}`));

    function HP(PP) {
      let {
        onScrolledToEnd: JP
      } = PP;
      const RP = (0, AP.useRef)(null),
        {
          after: fP
        } = (0, vP.g)(RP, "y");
      return (0, AP.useEffect)((() => {
        fP || null === JP || void 0 === JP || JP()
      }), [fP, JP]), (0, zP.jsx)("div", {
        ref: RP,
        className: sP()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: fP
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, zP.jsx)(yP.b, {
          allowed: xP,
          notAllowed: LP
        })
      })
    }

    function ZP(PP) {
      let {
        onAnswer: JP
      } = PP;
      const [RP, fP] = (0, AP.useState)(!1), [sP, SP] = (0, AP.useState)(!1), GP = (0, AP.useCallback)((() => {
        SP(!0)
      }), []);
      return (0, zP.jsx)(pP, {
        close: () => {
          JP(!1)
        },
        disableExitButton: !0,
        body: (0, zP.jsxs)(gP.j, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !RP,
            onClick: () => {
              JP(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              JP(!1)
            }
          },
          children: [(0, zP.jsx)(HP, {
            onScrolledToEnd: GP
          }), (0, zP.jsx)(wP.f, {
            className: "PublishingPolicyAgree",
            label: sP ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !sP,
            onLabelClick: () => {
              fP(!RP)
            },
            children: (0, zP.jsx)(wP.d, {
              checked: RP,
              setChecked: fP,
              disabled: !sP
            })
          })]
        })
      })
    }

    function nP() {
      const {
        t: PP
      } = (0, lP.A)(), [JP, RP] = (0, AP.useState)(!1);
      return (0, zP.jsxs)(zP.Fragment, {
        children: [(0, zP.jsxs)(jP.O, {
          className: "PublishingPolicyLink",
          onClick: () => {
            RP(!0)
          },
          children: [(0, zP.jsx)(IP.b, {
            name: "shield-halved"
          }), " ", PP("worldBuilder:publishingPolicy")]
        }), JP && (0, zP.jsx)(pP, {
          close: () => {
            RP(!1)
          },
          body: (0, zP.jsx)(gP.j, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, zP.jsx)(HP, {})
          })
        })]
      })
    }
  },
  6981: (PP, JP, RP) => {
    RP.d(JP, {
      h: () => gJ,
      b: () => IJ,
      f: () => wJ,
      l: () => jJ
    });
    var AP = RP(71),
      fP = RP(1658),
      sP = RP(1784),
      SP = RP(2078),
      GP = RP(1442),
      lP = RP(1797),
      wP = RP(1673),
      IP = RP(1706),
      gP = RP(433),
      jP = RP(1337),
      vP = RP.n(jP),
      yP = RP(445),
      zP = RP(6269),
      pP = RP(795),
      xP = RP(6990),
      LP = RP(5275),
      HP = RP(7003),
      ZP = RP(1536);

    function nP(PP) {
      let {
        icon: JP,
        title: RP,
        disabled: AP,
        children: fP
      } = PP;
      return (0, ZP.jsxs)("div", {
        className: vP()("ManageCard", {
          ManageCardDisabled: AP
        }),
        children: [(0, ZP.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, ZP.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, ZP.jsx)(IP.b, {
              name: JP
            })
          }), (0, ZP.jsx)("div", {
            children: (0, ZP.jsx)("h2", {
              className: "ManageCardTitle",
              children: RP
            })
          })]
        }), (0, ZP.jsxs)("div", {
          className: "ManageCardBody",
          children: [fP, AP && (0, ZP.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function DP(PP) {
      let {
        label: JP,
        caption: RP,
        children: AP
      } = PP;
      return (0, ZP.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, ZP.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: JP
        }), AP, RP && (0, ZP.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: RP
        })]
      })
    }

    function TP(PP) {
      let {
        label: JP,
        caption: RP,
        disabled: AP,
        children: fP
      } = PP;
      return (0, ZP.jsxs)("div", {
        className: vP()("ManageField", {
          ManageFieldDisabled: AP
        }),
        children: [(0, ZP.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, ZP.jsx)("div", {
            className: "ManageFieldLabel",
            children: JP
          }), (0, ZP.jsx)("div", {
            className: "ManageFieldCaption",
            children: RP
          })]
        }), (0, ZP.jsx)("div", {
          className: "ManageFieldControl",
          children: fP
        })]
      })
    }

    function hP(PP) {
      var JP, RP;
      let {
        schematicData: AP,
        updateSchematicData: fP,
        publishFormEnabled: sP,
        formEnabled: SP
      } = PP;
      const {
        t: lP
      } = (0, GP.A)(), wP = !sP, IP = {
        tpRequests: {
          isEnabled: () => !AP.disableTpRequests,
          lD: PP => fP("disableTpRequests", !PP)
        },
        spawnProtection: {
          isEnabled: () => !AP.disableSpawnProtection,
          lD: PP => fP("disableSpawnProtection", !PP)
        },
        spawnReset: {
          isEnabled: () => !!AP.enableSpawnReset,
          lD: PP => fP("enableSpawnReset", PP)
        },
        smpMarketplace: {
          isEnabled: () => !!AP.enableSmpMarketplace,
          lD: PP => fP("enableSmpMarketplace", PP)
        },
        survivalGuns: {
          isEnabled: () => !!AP.enableSurvivalGuns,
          lD: PP => fP("enableSurvivalGuns", PP)
        },
        fallDamage: {
          isEnabled: () => !AP.disableFallDamage,
          lD: PP => fP("disableFallDamage", !PP)
        },
        dayNight: {
          isEnabled: () => !!AP.enableDayNight,
          lD: PP => fP("enableDayNight", PP)
        }
      };
      return (0, ZP.jsxs)(ZP.Fragment, {
        children: [!1 === AP.schematicContainsSpawnBlock && (0, ZP.jsx)("div", {
          className: "ManageWarningBanner",
          children: lP("worldBuilder:mustContainSpawnBlock")
        }), (0, ZP.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, ZP.jsxs)(nP, {
            icon: "globe",
            title: lP("worldBuilder:worldRulesSection"),
            disabled: !SP,
            children: [(0, ZP.jsx)(TP, {
              label: lP("classic:defaultGamemode"),
              caption: lP("classic:defaultGamemodeDescription"),
              disabled: wP,
              children: (0, ZP.jsx)(LP.c, {
                controlClassName: "ManageDropdown",
                options: zP.E.map((PP => ({
                  value: PP,
                  label: yP.w[PP]
                }))),
                value: AP.defaultGamemode,
                onChange: PP => fP("defaultGamemode", PP.value)
              })
            }), (0, ZP.jsx)(TP, {
              label: lP("classic:voidDeathHeight"),
              caption: lP("classic:voidDeathHeightDescription"),
              disabled: wP,
              children: (0, ZP.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ZP.jsx)("input", {
                  type: "number",
                  max: pP.D,
                  value: null !== (JP = AP.voidDeathHeight) && void 0 !== JP ? JP : "",
                  onChange: PP => {
                    const JP = parseInt(PP.target.value);
                    fP("voidDeathHeight", JP)
                  }
                }), (0, ZP.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: lP("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ZP.jsx)(TP, {
              label: lP("classic:worldBorder"),
              caption: lP("classic:worldBorderDescription"),
              disabled: wP,
              children: (0, ZP.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ZP.jsx)("input", {
                  type: "number",
                  min: pP.L,
                  max: pP.H,
                  placeholder: lP("worldBuilder:noWorldBorderLimit"),
                  value: null !== (RP = AP.worldBorder) && void 0 !== RP ? RP : "",
                  onChange: PP => {
                    const JP = parseInt(PP.target.value);
                    fP("worldBorder", isNaN(JP) ? null : JP)
                  }
                }), (0, ZP.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: lP("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ZP.jsx)(TP, {
              label: lP("classic:disableMobs"),
              caption: lP("classic:disableMobsDescription"),
              disabled: wP,
              children: (0, ZP.jsx)(xP.j, {
                checked: AP.disableMobs,
                setChecked: PP => fP("disableMobs", PP),
                disabled: wP
              })
            })]
          }), (0, ZP.jsxs)(nP, {
            icon: "user-group",
            title: lP("worldBuilder:playerAndLobbySection"),
            disabled: !SP,
            children: [(0, ZP.jsx)(TP, {
              label: lP("classic:disableKeepInventory"),
              caption: lP("classic:disableKeepInventoryDescription"),
              disabled: wP,
              children: (0, ZP.jsx)(xP.j, {
                checked: AP.disableKeepInventory,
                setChecked: PP => fP("disableKeepInventory", PP),
                disabled: wP
              })
            }), (0, ZP.jsx)(TP, {
              label: lP("classic:persistInventory"),
              caption: lP("classic:persistInventoryDescription"),
              disabled: wP,
              children: (0, ZP.jsx)(LP.c, {
                controlClassName: "ManageDropdown",
                options: zP.o.map((PP => ({
                  value: PP,
                  label: yP.i[PP]
                }))),
                value: AP.persistInventory,
                onChange: PP => fP("persistInventory", PP.value)
              })
            }), (0, ZP.jsx)(TP, {
              label: lP("classic:persistWorld"),
              caption: lP("classic:persistWorldDescription"),
              disabled: wP,
              children: (0, ZP.jsx)(xP.j, {
                checked: AP.persistWorld,
                setChecked: PP => fP("persistWorld", PP),
                disabled: wP
              })
            }), (0, ZP.jsx)(TP, {
              label: lP("classic:disableLobbySpawn"),
              caption: lP("classic:disableLobbySpawnDescription"),
              disabled: wP,
              children: (0, ZP.jsx)(xP.j, {
                checked: AP.disableLobbySpawn,
                setChecked: PP => fP("disableLobbySpawn", PP),
                disabled: wP
              })
            }), (0, ZP.jsx)(TP, {
              label: lP("classic:hideLobbyCode"),
              caption: lP("classic:hideLobbyCodeDescription"),
              disabled: wP,
              children: (0, ZP.jsx)(xP.j, {
                checked: AP.hideLobbyCode,
                setChecked: PP => fP("hideLobbyCode", PP),
                disabled: wP
              })
            })]
          })]
        }), (0, ZP.jsx)(nP, {
          icon: "layer-group",
          title: lP("worldBuilder:pluginsSection"),
          disabled: !SP,
          children: (0, ZP.jsx)(HP.d, {
            callbacks: IP,
            disabled: wP,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var aP = RP(7012),
      YP = RP(1936),
      iP = RP(1843),
      WP = RP(2753),
      mP = RP(1357),
      OP = RP(6957),
      rP = RP(7038),
      XP = RP(1792),
      oP = RP(7032),
      NP = RP(7024);
    const cP = 50,
      FP = .3;
    async function kP(PP) {
      const JP = await
      function(PP) {
        return new Promise(((JP, RP) => {
          const AP = new FileReader;
          AP.onload = () => JP(AP.result), AP.onerror = RP, AP.readAsDataURL(PP)
        }))
      }(PP), RP = await
      function(PP) {
        return new Promise(((JP, RP) => {
          const AP = new Image;
          AP.onload = () => JP(AP), AP.onerror = () => RP(new Error("Failed to load image")), AP.src = PP
        }))
      }(JP);
      if (RP.naturalHeight > RP.naturalWidth) throw new qP;
      const AP = 1024 * cP,
        {
          dataUrl: fP,
          finalQuality: sP
        } = function(PP, JP) {
          const RP = document.createElement("canvas");
          RP.width = PP.naturalWidth, RP.height = PP.naturalHeight, RP.getContext("2d").drawImage(PP, 0, 0);
          let AP = .92,
            fP = RP.toDataURL("image/jpeg", AP);
          for (; .75 * fP.length > JP && AP > .05;) AP -= .05, fP = RP.toDataURL("image/jpeg", AP);
          return {
            dataUrl: fP,
            finalQuality: AP
          }
        }(RP, AP);
      if (Math.ceil(.75 * fP.length) > AP) throw new eP;
      return {
        base64Jpg: fP,
        heavilyCompressed: sP < FP
      }
    }
    class qP extends Error {}
    class eP extends Error {}

    function dP(PP) {
      var JP;
      let {
        schematicId: RP,
        hasReadUploadPolicy: fP,
        onPolicyValidationError: lP,
        onThumbnailReady: wP
      } = PP;
      const {
        t: jP
      } = (0, GP.A)(), [yP, zP] = (0, AP.useState)(null), [pP, xP] = (0, AP.useState)(""), [LP, HP] = (0, AP.useState)(""), [nP, DP] = (0, AP.useState)(!0), [TP, hP] = (0, AP.useState)(!1), aP = (0, AP.useRef)(!1), [YP, iP] = (0, AP.useState)(null), [WP, mP] = (0, AP.useState)(!1), [OP, XP] = (0, AP.useState)(!1), oP = (0, AP.useRef)(0), {
        getRootProps: NP,
        getInputProps: cP,
        isDragActive: FP
      } = (0, rP.b)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async PP => {
          if (0 === PP.length) return;
          const JP = PP[0],
            RP = ++oP.current;
          iP(null), mP(!1), zP(null), xP(JP.name);
          try {
            const PP = await kP(JP);
            if (RP !== oP.current) return;
            zP(PP), mP(PP.heavilyCompressed)
          } catch (AP) {
            if (RP !== oP.current) return;
            iP(jP(AP instanceof qP ? "thumbnail:portraitImagesNotAllowed" : AP instanceof eP ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), dP = pP.length <= 30 ? pP : `${pP.slice(0,27)}...`, KP = null !== (JP = null === yP || void 0 === yP ? void 0 : yP.base64Jpg) && void 0 !== JP ? JP : null, BP = LP.trim(), QP = BP.length >= gP.s && BP.length <= gP.o, CP = OP && !yP && !YP, MP = OP && !QP;
      return (0, ZP.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, ZP.jsxs)("div", {
          ...NP({
            className: vP()("ThumbnailUploadDropzone", {
              ActiveDrag: FP,
              ValidationError: CP
            })
          }),
          children: [(0, ZP.jsx)("input", {
            ...cP()
          }), !FP && KP ? (0, ZP.jsxs)(ZP.Fragment, {
            children: [(0, ZP.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, ZP.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, ZP.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, ZP.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, ZP.jsx)("img", {
                    src: KP,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, ZP.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, ZP.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, ZP.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, ZP.jsx)("img", {
                    src: KP,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, ZP.jsxs)("div", {
              children: [(0, ZP.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: dP
              }), (0, ZP.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: jP("thumbnail:preview")
              })]
            })]
          }) : (0, ZP.jsxs)(ZP.Fragment, {
            children: [(0, ZP.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, ZP.jsx)(IP.b, {
                name: "image"
              })
            }), (0, ZP.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: jP("thumbnail:dragImageHere")
            })]
          })]
        }), CP && (0, ZP.jsx)("div", {
          className: "ThumbnailUploadError",
          children: jP("thumbnail:imageRequired")
        }), (0, ZP.jsx)(SP.b, {
          className: vP()("ThumbnailUploadNameInput", {
            ValidationError: MP
          }),
          placeholderText: jP("thumbnail:thumbnailName"),
          defaultValue: LP,
          onValueChange: PP => {
            HP(PP)
          },
          maxLength: gP.o
        }), MP && (0, ZP.jsx)("div", {
          className: "ThumbnailUploadError",
          children: jP("thumbnail:nameRequired", {
            min: gP.s,
            max: gP.o
          })
        }), (0, ZP.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, ZP.jsx)("input", {
            type: "checkbox",
            checked: nP,
            onChange: PP => {
              DP(PP.target.checked)
            }
          }), jP("thumbnail:setAsThumbnailOnceApproved")]
        }), WP && (0, ZP.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: jP("thumbnail:heavyCompressionWarning")
        }), YP && (0, ZP.jsx)("div", {
          className: "ThumbnailUploadError",
          children: YP
        }), (0, ZP.jsx)(sP.j, {
          disabled: TP,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (XP(!0), !aP.current && yP && QP && fP) {
              aP.current = !0, hP(!0), iP(null);
              try {
                await wP(yP.base64Jpg, BP, nP ? RP : null)
              } catch (PP) {
                iP(PP.errorMessageForUser ? jP(PP.errorMessageForUser, PP.errorMessageTranslationParams) : jP("thumbnail:failedToUploadImage"))
              } finally {
                aP.current = !1, hP(!1)
              }
            } else fP || lP()
          },
          children: jP(TP ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const KP = 2e3;

    function BP(PP) {
      let {
        schematicId: JP,
        ownedThumbnailCount: RP,
        onClose: fP,
        onThumbnailReady: sP
      } = PP;
      const {
        t: SP
      } = (0, GP.A)(), {
        userContext: wP
      } = (0, mP.e)(), [jP, yP] = (0, AP.useState)(!1), [zP, pP] = (0, AP.useState)(!1), [xP, LP] = (0, AP.useState)(!1), HP = (0, AP.useRef)(), {
        loading: nP,
        eligibility: DP
      } = (0, oP.c)(), TP = (0, oP.f)();
      (0, AP.useEffect)((() => () => {
        clearTimeout(HP.current)
      }), []);
      const hP = [];
      wP.isLoggedIn() || hP.push(SP("thumbnail:mustBeLoggedInToUpload")), RP >= gP.bb && hP.push(SP("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: gP.bb
      }));
      const aP = null === DP || void 0 === DP ? void 0 : DP.thumbnailUploadWait;
      if (aP && hP.push(TP("accountAge" === aP.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", aP.until)), !jP && hP.length > 0) return (0, ZP.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, ZP.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: SP("thumbnail:cannotUploadThumbnail")
        }), hP.map((PP => (0, ZP.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, ZP.jsx)(IP.b, {
            name: "triangle-exclamation"
          }), (0, ZP.jsx)("span", {
            children: PP
          })]
        }, PP)))]
      });
      if (nP) return (0, ZP.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, ZP.jsx)(lP.b, {})
      });
      return (0, ZP.jsxs)("div", {
        className: vP()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: jP
        }),
        children: [jP && (0, ZP.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, ZP.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, ZP.jsx)(IP.b, {
              name: "check"
            }), (0, ZP.jsx)(XP.d, {})]
          }), (0, ZP.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: SP("thumbnail:thumbnailUploaded")
          })]
        }), (0, ZP.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: SP("thumbnail:uploadThumbnail")
        }), (0, ZP.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, ZP.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, ZP.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: SP("thumbnail:chooseImage", {
                maxSizeKb: cP
              })
            }), (0, ZP.jsx)(dP, {
              schematicId: JP,
              hasReadUploadPolicy: zP,
              onPolicyValidationError: () => {
                LP(!0)
              },
              onThumbnailReady: async (PP, JP, RP) => {
                await sP(PP, JP, RP), yP(!0), HP.current = setTimeout(fP, KP)
              }
            })]
          }), (0, ZP.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, ZP.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: SP("thumbnail:uploadPolicy")
            }), (0, ZP.jsx)(NP.b, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, ZP.jsxs)("label", {
              className: vP()("ThumbnailUploadCheckbox Policy", {
                ValidationError: xP && !zP
              }),
              children: [(0, ZP.jsx)("input", {
                type: "checkbox",
                checked: zP,
                onChange: PP => {
                  pP(PP.target.checked)
                }
              }), SP("thumbnail:agreeToUploadPolicy")]
            }), xP && !zP && (0, ZP.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: SP("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function QP(PP) {
      let {
        imageUrl: JP,
        thumbnailName: RP,
        onClose: AP
      } = PP;
      const {
        t: fP
      } = (0, GP.A)();
      return (0, ZP.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, ZP.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: fP("thumbnail:deleteThumbnail")
        }), (0, ZP.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== JP && (0, ZP.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: JP,
            alt: RP
          }), (0, ZP.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: RP
          })]
        }), (0, ZP.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: fP("thumbnail:deleteThumbnailConfirmation")
        }), (0, ZP.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, ZP.jsxs)(sP.J, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => AP(!0),
            children: [(0, ZP.jsx)(IP.b, {
              name: "trash-can"
            }), " ", fP("general:delete")]
          }), (0, ZP.jsx)(sP.f, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => AP(!1),
            children: fP("general:cancel")
          })]
        })]
      })
    }
    var CP = RP(151);
    const MP = ["thumbnail:policyFollowGuidelines"],
      UP = {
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
          policyRows: MP,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: MP,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: MP,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function tP(PP) {
      let {
        rejectedThumbnails: JP,
        isAcknowledging: RP,
        onAcknowledge: AP
      } = PP;
      const {
        t: fP
      } = (0, GP.A)();
      return (0, ZP.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, ZP.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: fP("thumbnail:rejectedByModerators")
        }), JP.map((PP => (0, ZP.jsx)(bP, {
          rejected: PP
        }, PP.thumbnail.id))), (0, ZP.jsx)(sP.j, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: AP,
          disabled: RP,
          children: RP ? (0, ZP.jsx)(lP.b, {}) : fP("thumbnail:gotIt")
        })]
      })
    }

    function bP(PP) {
      var JP;
      let {
        rejected: {
          thumbnail: RP,
          rejection: AP
        }
      } = PP;
      const {
        t: fP
      } = (0, GP.A)(), sP = null !== (JP = (0, CP.b)(UP, AP.policyId)) && void 0 !== JP ? JP : UP["custom-game-bad-thumbnail"], SP = new Date(AP.at).toLocaleDateString();
      return (0, ZP.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, ZP.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== RP.preview && (0, ZP.jsx)("img", {
            src: RP.preview,
            alt: RP.name
          }), null === RP.preview && (0, ZP.jsx)(IP.b, {
            name: "image-slash"
          })]
        }), (0, ZP.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, ZP.jsx)("div", {
            className: "RejectedThumbnailName",
            children: RP.name
          }), (0, ZP.jsx)("div", {
            children: null !== AP.gameName ? fP("thumbnail:rejectedGameAndDate", {
              game: AP.gameName,
              date: SP
            }) : SP
          }), null !== AP.reason && (0, ZP.jsx)("div", {
            children: fP("creatorModeration:moderatorNote", {
              reason: AP.reason
            })
          }), sP.policyRows.length > 0 && (0, ZP.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: sP.policyRows.map((PP => (0, ZP.jsxs)("li", {
              children: [(0, ZP.jsx)(IP.b, {
                name: "x"
              }), (0, ZP.jsx)("span", {
                children: fP(PP)
              })]
            }, PP)))
          }), (0, ZP.jsxs)("div", {
            children: [null !== sP.example && null === AP.reason && `${fP(sP.example)} `, fP(sP.fix)]
          })]
        })]
      })
    }
    var VP = RP(1453);

    function EP(PP) {
      return null !== PP.preview ? PP.preview : PP.approved ? `${VP.clientSideServerUrls.s3Url}/${(0,YP.d)(PP.id)}` : null
    }

    function uP(PP) {
      return null !== PP.pendingKey ? {
        pendingKey: PP.pendingKey
      } : {
        thumbnailId: PP.id
      }
    }

    function PJ(PP) {
      var JP, RP;
      let {
        schematicData: SP,
        updateSchematicData: wP,
        publishFormEnabled: gP,
        onClose: jP
      } = PP;
      const {
        t: yP
      } = (0, GP.A)(), {
        userContext: zP,
        isUserContextUpdating: pP
      } = (0, mP.e)(), xP = (0, WP.d)(), [LP, HP] = (0, AP.useState)([]), [nP, DP] = (0, AP.useState)([]), [TP, hP] = (0, AP.useState)(!0), [aP, YP] = (0, AP.useState)(!1), [rP, XP] = (0, AP.useState)(null !== (JP = SP.customThumbnailId) && void 0 !== JP ? JP : null), [oP, NP] = (0, AP.useState)(null), cP = (0, AP.useRef)(null !== (RP = SP.customThumbnailId) && void 0 !== RP ? RP : null), FP = (0, AP.useRef)(0), kP = (0, AP.useRef)(null), qP = (0, AP.useRef)(null), eP = (0, AP.useRef)(null), dP = (0, AP.useRef)(!1);

      function KP(PP, JP) {
        eP.current && (clearTimeout(eP.current), eP.current = null), NP(PP), null !== PP && JP && (eP.current = setTimeout((() => {
          NP(null), eP.current = null
        }), 5e3))
      }(0, AP.useEffect)((() => () => {
        clearTimeout(qP.current), clearTimeout(eP.current)
      }), []);
      const CP = (0, AP.useCallback)((() => {
        hP(!0), iP.e.getOwnedThumbnails(zP).then((PP => {
          const JP = [],
            RP = [];
          for (const AP of PP.thumbnails) AP.rejection ? JP.push({
            thumbnail: AP,
            rejection: AP.rejection
          }) : RP.push(AP);
          JP.sort(((PP, JP) => JP.rejection.at - PP.rejection.at)), RP.sort(((PP, JP) => {
            const RP = PP.approved ? 1 : 0,
              AP = (JP.approved ? 1 : 0) - RP;
            return 0 !== AP ? AP : JP.lastUpdatedAt - PP.lastUpdatedAt
          })), DP(JP), HP(RP)
        })).catch((PP => {
          console.error("Failed to fetch thumbnails:", PP)
        })).finally((() => {
          hP(!1)
        }))
      }), [zP]);
      async function MP(PP, JP, RP) {
        return iP.e.uploadSchematicThumbnail(zP, PP, JP, RP).then((() => {
          KP({
            text: yP("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), CP()
        }))
      }

      function UP() {
        FP.current = Date.now(), qP.current = null;
        const PP = kP.current;
        kP.current = null, KP({
          text: yP("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), iP.e.setSchematicThumbnail(zP, SP.schematicId, PP).then((() => {
          xP.current && (KP({
            text: yP("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), cP.current = PP, wP("customThumbnailId", PP), wP("customThumbnailBlurhash", void 0), wP("customThumbnailVariants", void 0))
        })).catch((PP => {
          xP.current && (KP({
            text: PP.errorMessageForUser ? yP(PP.errorMessageForUser, PP.errorMessageTranslationParams) : yP("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), XP(cP.current))
        }))
      }

      function bP(PP) {
        XP(PP), kP.current = PP;
        const JP = Date.now() - FP.current;
        JP >= 1e3 ? UP() : (KP({
          text: yP("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), qP.current || (qP.current = setTimeout((() => {
          UP()
        }), 1e3 - JP)))
      }
      return (0, AP.useEffect)((() => {
        !1 === pP && CP()
      }), [pP, CP]), (0, ZP.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, ZP.jsxs)("div", {
          className: "SectionTitle",
          children: [yP("thumbnail:gameThumbnail"), oP && (0, ZP.jsx)("span", {
            className: vP()("ThumbnailActionMsg", `ThumbnailActionMsg--${oP.type}`),
            children: oP.text
          })]
        }), (0, ZP.jsxs)("div", {
          className: "SectionBody",
          children: [nP.length > 0 && (0, ZP.jsx)(tP, {
            rejectedThumbnails: nP,
            isAcknowledging: aP,
            onAcknowledge: async function() {
              YP(!0);
              const PP = await Promise.allSettled(nP.map((PP => {
                let {
                  thumbnail: JP
                } = PP;
                return iP.e.deleteSchematicThumbnail(zP, uP(JP))
              })));
              if (!xP.current) return;
              YP(!1);
              const JP = PP.filter((PP => "rejected" === PP.status));
              JP.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", JP), KP({
                text: yP("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), CP()
            }
          }), (0, ZP.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, ZP.jsxs)("div", {
              className: vP()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === rP
              }),
              onClick: () => bP(null),
              children: [(0, ZP.jsx)(OP.e, {
                game: {
                  schematicId: SP.schematicId,
                  imageBlurhash: SP.imageBlurhash
                }
              }), (0, ZP.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: yP("general:default")
              })]
            }), TP && (0, ZP.jsx)(lP.b, {}), LP.map((PP => {
              var JP;
              const RP = EP(PP);
              return (0, ZP.jsxs)("div", {
                className: vP()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: PP.approved && rP === PP.id,
                  ThumbnailGridItemPending: !PP.approved
                }),
                onClick: () => {
                  PP.approved && bP(PP.id)
                },
                children: [null !== RP && (0, ZP.jsx)("img", {
                  src: RP,
                  alt: PP.name
                }), (0, ZP.jsx)(sP.J, {
                  className: "ThumbnailDeleteButton",
                  onClick: JP => async function(PP, JP) {
                    PP.stopPropagation();
                    const RP = await fP.NotificationProvider.showCustomPopup({
                        body: PP => (0, ZP.jsx)(QP, {
                          imageUrl: EP(JP),
                          thumbnailName: JP.name,
                          onClose: JP => {
                            JP && (dP.current = !0), PP()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: jP
                      }).getResult(),
                      AP = dP.current;
                    dP.current = !1, AP && !0 === RP && (xP.current && KP({
                      text: yP("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), iP.e.deleteSchematicThumbnail(zP, uP(JP)).then((() => {
                      xP.current && (KP({
                        text: yP("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== JP.id && cP.current === JP.id && bP(null), CP())
                    })).catch((PP => {
                      xP.current && KP({
                        text: PP.errorMessageForUser ? yP(PP.errorMessageForUser, PP.errorMessageTranslationParams) : yP("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(JP, PP),
                  children: (0, ZP.jsx)(IP.b, {
                    name: "trash-can"
                  })
                }), PP.approved && (0, ZP.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: PP.name
                }), !PP.approved && (0, ZP.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, ZP.jsx)(IP.b, {
                    name: "hourglass-clock"
                  })
                }), !PP.approved && (0, ZP.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [PP.name, (0, ZP.jsx)("br", {}), yP("thumbnail:pendingApproval")]
                })]
              }, null !== (JP = PP.id) && void 0 !== JP ? JP : PP.pendingKey)
            })), (0, ZP.jsxs)("div", {
              className: vP()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !gP
              }),
              onClick: () => {
                gP && function(PP) {
                  let {
                    schematicId: JP,
                    ownedThumbnailCount: RP,
                    onThumbnailReady: AP,
                    onClose: sP
                  } = PP;
                  fP.NotificationProvider.showCustomPopup({
                    body: PP => (0, ZP.jsx)(BP, {
                      schematicId: JP,
                      ownedThumbnailCount: RP,
                      onClose: PP,
                      onThumbnailReady: AP
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: sP,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: SP.schematicId,
                  ownedThumbnailCount: LP.length,
                  onThumbnailReady: MP,
                  onClose: jP
                })
              },
              children: [(0, ZP.jsx)(IP.b, {
                name: "plus"
              }), (0, ZP.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: yP("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var JJ = RP(2780),
      RJ = RP(7066),
      AJ = RP(7072),
      fJ = RP(7111);

    function sJ(PP) {
      let {
        schematicData: JP,
        setTexturePack: RP,
        initializeTexturePack: fP,
        publishFormEnabled: sP
      } = PP;
      const {
        t: SP
      } = (0, GP.A)(), [lP, wP] = (0, AP.useState)(null), [IP, gP] = (0, AP.useState)(null), [jP, yP] = (0, AP.useState)(!1), zP = (0, WP.d)(), pP = sP && !jP, xP = JP.customTexturePackKey;

      function LP(PP) {
        var JP;
        wP(PP.metaData.id), gP(null !== (JP = PP.metaData.fromFolderName) && void 0 !== JP ? JP : null), (PP.metaData.id !== JJ.o.CUSTOM || PP.metaData.fromFolderName) && RP(PP)
      }
      return (0, AP.useEffect)((() => {
        xP && (yP(!0), (0, RJ.c)(xP).then((PP => {
          var JP;
          zP.current && (PP ? (wP(PP.metaData.id), gP(null !== (JP = PP.metaData.fromFolderName) && void 0 !== JP ? JP : null), fP(PP)) : console.error(`No texture pack at ${xP}`))
        })).catch((PP => {
          console.error("Error fetching texture pack: ", PP)
        })).finally((() => {
          yP(!1)
        })))
      }), [xP, fP, zP]), (0, ZP.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, ZP.jsx)("div", {
          className: "SectionTitle",
          children: SP("customTexturePack:customTexturePack")
        }), (0, ZP.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, ZP.jsx)("div", {
            className: vP()("TexturePack", {
              Selected: null === lP && !jP,
              Disabled: !pP
            }),
            onClick: () => {
              pP && (wP(null), RP(null), gP(null))
            },
            children: (0, ZP.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(JJ.o).map((PP => (0, ZP.jsx)(AJ.g, {
            id: PP,
            isSelected: PP === lP,
            setSelected: LP,
            disabled: !pP
          }, PP)))]
        }), lP === JJ.o.CUSTOM && (0, ZP.jsx)(fJ.d, {
          folderName: IP,
          onTexturePackUpdated: LP,
          disabled: !pP,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var SJ = RP(7135);

    function GJ(PP) {
      var JP;
      let {
        gameCategory: RP,
        setGameCategory: AP,
        disabled: fP
      } = PP;
      const SP = null !== (JP = (0, yP.ub)(RP)) && void 0 !== JP ? JP : "other";
      return (0, ZP.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, ZP.jsx)(xP.f, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: fP,
          children: (0, ZP.jsx)(LP.c, {
            options: yP.hb.map((PP => ({
              value: PP,
              label: yP.eb[PP]
            }))),
            value: SP,
            onChange: PP => {
              PP.value !== SP && AP(yP._[PP.value][0])
            }
          })
        }), (0, ZP.jsx)(xP.f, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: fP,
          children: (0, ZP.jsx)("div", {
            className: "GameCategoryOptions",
            children: yP._[SP].map((PP => (0, ZP.jsx)(sP.O, {
              active: PP === RP,
              onClick: () => {
                AP(PP)
              },
              children: (0, yP.qb)(PP)
            }, PP)))
          })
        })]
      })
    }
    var lJ = RP(7019);

    function wJ(PP) {
      let {
        editor: JP,
        onClose: RP
      } = PP;
      const {
        t: AP
      } = (0, GP.A)(), {
        schematicData: fP,
        updateSchematicData: sP,
        publishFormEnabled: lP,
        formEnabled: wP
      } = JP;
      return (0, ZP.jsxs)(ZP.Fragment, {
        children: [(0, ZP.jsxs)(nP, {
          icon: "pen-to-square",
          title: AP("worldBuilder:basicsSection"),
          disabled: !wP,
          children: [(0, ZP.jsx)(DP, {
            label: AP("general:name"),
            caption: AP("worldBuilder:schematicNameTagsHint"),
            children: (0, ZP.jsx)(SP.b, {
              className: "SchematicPageName",
              defaultValue: fP.name,
              onValueChange: PP => sP("name", PP),
              placeholderText: AP("worldBuilder:schematicNamePlaceholder"),
              maxLength: gP.yb
            })
          }), (0, ZP.jsx)(DP, {
            label: AP("general:description"),
            children: (0, ZP.jsx)(SP.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: fP.description,
              onValueChange: PP => sP("description", PP),
              placeholderText: AP("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: gP.xb
            })
          }), (0, ZP.jsx)(GJ, {
            gameCategory: fP.gameCategory,
            setGameCategory: PP => sP("gameCategory", PP),
            disabled: !lP
          }), !0 === fP.gamePublished && (0, ZP.jsx)(PJ, {
            schematicData: fP,
            updateSchematicData: sP,
            publishFormEnabled: lP,
            onClose: function() {
              null === RP || void 0 === RP || RP()
            }
          }), (0, ZP.jsx)(lJ.f, {})]
        }), (0, ZP.jsx)(hP, {
          schematicData: fP,
          updateSchematicData: sP,
          publishFormEnabled: lP,
          formEnabled: wP
        }), !0 === fP.gamePublished && (0, ZP.jsx)(nP, {
          icon: "palette",
          title: AP("worldBuilder:texturePackSection"),
          disabled: !wP,
          children: (0, ZP.jsx)(sJ, {
            schematicData: fP,
            setTexturePack: JP.setTexturePack,
            initializeTexturePack: JP.initializeTexturePack,
            publishFormEnabled: lP
          })
        })]
      })
    }

    function IJ(PP) {
      let {
        editor: JP
      } = PP;
      const {
        t: RP
      } = (0, GP.A)(), {
        schematicData: AP,
        formEnabled: fP,
        hasUnsavedChanges: SP,
        publishSuspendedUntil: gP
      } = JP, jP = (0, oP.g)(), vP = !0 === AP.gamePublished ? gP : null, yP = fP && SP && null === vP;
      return (0, ZP.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== vP && (0, ZP.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: jP(vP)
        }), fP && SP && null === vP && (0, ZP.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, ZP.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), RP("worldBuilder:unsavedChanges")]
        }), (0, ZP.jsx)(wP.g, {
          tooltipInner: (0, ZP.jsx)("div", {
            className: "SaveButtonTooltip",
            children: RP(fP && !SP ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, ZP.jsxs)(sP.c, {
            className: "SaveChangesButton",
            onClick: () => JP.saveSchematic(AP.gamePublished),
            disabled: !yP,
            children: [(0, ZP.jsxs)("span", {
              className: fP ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, ZP.jsx)(IP.b, {
                name: "wrench"
              }), " ", RP("worldBuilder:saveChanges")]
            }), !fP && (0, ZP.jsx)(lP.b, {})]
          })
        })]
      })
    }

    function gJ(PP) {
      let {
        schematic: JP,
        onSchematicUpdate: RP,
        onClose: fP,
        inSourceWorld: SP,
        presetGameCategory: lP
      } = PP;
      const {
        t: wP
      } = (0, GP.A)();

      function IP() {
        null === fP || void 0 === fP || fP()
      }
      const gP = (0, SJ.c)(JP, {
        onNavigateAway: IP,
        inSourceWorld: SP,
        presetGameCategory: lP
      });
      return (0, AP.useEffect)((() => {
        null === RP || void 0 === RP || RP(gP.schematicData)
      }), [gP.schematicData, RP]), (0, ZP.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, ZP.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, ZP.jsx)(sP.b, {
            onClick: IP,
            children: wP("worldBuilder:back")
          }), (0, ZP.jsx)(nP, {
            icon: "rocket-launch",
            title: wP("worldBuilder:actionsSection"),
            disabled: !gP.formEnabled,
            children: (0, ZP.jsx)(aP.e, {
              editor: gP
            })
          }), (0, ZP.jsx)(wJ, {
            editor: gP,
            onClose: IP
          })]
        }), (0, ZP.jsx)(IJ, {
          editor: gP
        })]
      })
    }

    function jJ(PP) {
      let {
        schematic: JP,
        onSchematicUpdate: RP,
        onClose: AP,
        inSourceWorld: sP,
        presetGameCategory: SP
      } = PP;
      fP.NotificationProvider.showCustomPopup({
        body: PP => (0, ZP.jsx)(gJ, {
          schematic: JP,
          onSchematicUpdate: RP,
          onClose: PP,
          inSourceWorld: sP,
          presetGameCategory: SP
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: AP,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7012: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => vP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1442),
      SP = RP(1706),
      GP = RP(1784),
      lP = RP(1673),
      wP = RP(1797),
      IP = RP(7019),
      gP = RP(7032),
      jP = RP(1536);

    function vP(PP) {
      let {
        editor: JP,
        className: RP,
        publishRefusal: AP = null
      } = PP;
      const {
        t: vP
      } = (0, sP.A)(), {
        schematicData: yP,
        formEnabled: zP,
        publishFormEnabled: pP,
        publishSuspendedUntil: xP
      } = JP, LP = !zP || !pP, HP = (0, gP.g)();
      return (0, jP.jsxs)("div", {
        className: fP()("PublishButtonContainer", RP),
        children: [JP.canEditSourceWorld && (0, jP.jsxs)(GP.c, {
          onClick: JP.editSourceWorld,
          disabled: !zP,
          children: [(0, jP.jsx)(SP.b, {
            name: "edit"
          }), " ", vP("worldBuilder:editSourceWorld")]
        }), !yP.gamePublished && (0, jP.jsx)(lP.g, {
          tooltipInner: (0, jP.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== AP && void 0 !== AP ? AP : vP("worldBuilder:publishAsGameDescription")
          }),
          children: (0, jP.jsxs)(GP.j, {
            onClick: () => JP.saveSchematic(!0),
            disabled: LP || null !== AP || null !== xP,
            children: [(0, jP.jsx)(SP.b, {
              name: "rocket-launch"
            }), " ", vP("worldBuilder:publishAsGame"), " ", (0, jP.jsx)(SP.b, {
              name: "info-circle"
            })]
          })
        }), !0 === yP.gamePublished && (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsx)(lP.g, {
            tooltipInner: (0, jP.jsx)("div", {
              className: "PublishButtonTooltip",
              children: vP("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, jP.jsxs)(GP.J, {
              onClick: JP.unpublishSchematic,
              disabled: LP,
              children: [(0, jP.jsx)(SP.b, {
                name: "rocket-launch"
              }), " ", vP("worldBuilder:unpublishAsGame"), " ", (0, jP.jsx)(SP.b, {
                name: "info-circle"
              })]
            })
          }), (0, jP.jsxs)(GP.c, {
            onClick: JP.playGame,
            disabled: LP,
            children: [(0, jP.jsx)(SP.b, {
              name: "joystick"
            }), " ", vP("general:playGame")]
          })]
        }), !zP && (0, jP.jsx)(wP.b, {
          loaderType: "Secondary"
        }), !yP.gamePublished && null !== xP && (0, jP.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: HP(xP)
        }), JP.askingPublishingPolicy && (0, jP.jsx)(IP.e, {
          onAnswer: JP.answerPublishingPolicy
        })]
      })
    }
  },
  7066: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      g: () => sP
    });
    var AP = RP(1453),
      fP = RP(1843);
    async function sP(PP, JP) {
      try {
        return await fP.e.getGame(PP, JP, !0)
      } catch (RP) {
        if ((0, fP.f)(RP)) throw RP;
        return console.error("Failed to get game, asking again", RP), await fP.e.getGame(PP, JP, !0)
      }
    }
    async function SP(PP) {
      const JP = await fetch(`${AP.clientSideServerUrls.s3Url}/${PP}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === JP.status || 403 === JP.status) return null;
      if (!JP.ok) throw new Error(`Failed to download the texture pack (${JP.status})`);
      return await JP.json()
    }
  },
  7032: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      f: () => lP,
      g: () => wP
    });
    var AP = RP(71),
      fP = RP(1843),
      sP = RP(1442),
      SP = RP(1357);

    function GP() {
      let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: JP
      } = (0, SP.e)(), [RP, sP] = (0, AP.useState)((() => ({
        loading: PP && JP.isLoggedIn(),
        eligibility: null
      })));
      if ((0, AP.useEffect)((() => {
          if (!PP || !JP.isLoggedIn()) return void sP({
            loading: !1,
            eligibility: null
          });
          let RP = !1;
          return fP.e.getCreatorEligibility(JP).then((PP => {
            RP || sP({
              loading: !1,
              eligibility: PP
            })
          })).catch((PP => {
            console.warn("Failed to load creator eligibility", PP), RP || sP({
              loading: !1,
              eligibility: null
            })
          })), () => {
            RP = !0
          }
        }), [JP, PP]), null === RP.eligibility) return RP;
      const GP = Date.now(),
        {
          thumbnailUploadWait: lP,
          publishSuspendedUntil: wP
        } = RP.eligibility;
      return {
        loading: RP.loading,
        eligibility: {
          thumbnailUploadWait: null !== lP && lP.until > GP ? lP : null,
          publishSuspendedUntil: null !== wP && wP > GP ? wP : null
        }
      }
    }

    function lP() {
      const {
        t: PP,
        selectedLanguage: JP
      } = (0, sP.A)();
      return (RP, AP) => PP(RP, {
        date: (0, sP.d)(JP.code, RP, AP, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function wP() {
      const {
        t: PP,
        selectedLanguage: JP
      } = (0, sP.A)();
      return RP => {
        const AP = "worldBuilder:publishSuspended";
        return PP(AP, {
          date: (0, sP.d)(JP.code, AP, RP, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7135: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => HP
    });
    var AP = RP(71),
      fP = RP(134),
      sP = RP(779),
      SP = RP(756),
      GP = RP(3596),
      lP = RP(1895),
      wP = RP(16),
      IP = RP(2404),
      gP = RP(1843),
      jP = RP(6233),
      vP = RP(1658),
      yP = RP(2e3),
      zP = RP(1357),
      pP = RP(1857),
      xP = RP(7032);

    function LP(PP, JP) {
      return {
        schematicId: PP.schematicId,
        name: PP.name,
        description: PP.description,
        gamePublished: JP,
        gameCategory: PP.gameCategory,
        defaultGamemode: PP.defaultGamemode,
        voidDeathHeight: PP.voidDeathHeight,
        disableKeepInventory: PP.disableKeepInventory,
        disableTpRequests: PP.disableTpRequests,
        disableLobbySpawn: PP.disableLobbySpawn,
        disableMobs: PP.disableMobs,
        disableSpawnProtection: PP.disableSpawnProtection,
        disableFallDamage: PP.disableFallDamage,
        worldBorder: PP.worldBorder,
        hideLobbyCode: PP.hideLobbyCode,
        enableSmpMarketplace: PP.enableSmpMarketplace,
        enableSurvivalGuns: PP.enableSurvivalGuns,
        enableSpawnReset: PP.enableSpawnReset,
        enableDayNight: PP.enableDayNight,
        persistWorld: PP.persistWorld,
        persistInventory: PP.persistInventory
      }
    }

    function HP(PP) {
      var JP, RP;
      let {
        onNavigateAway: HP,
        inSourceWorld: ZP = !1,
        canManage: nP = !0,
        presetGameCategory: DP = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: TP
      } = (0, zP.e)(), hP = (0, pP.useNavigatePreserveSearch)(), [aP, YP] = (0, AP.useState)({
        ...PP,
        gameCategory: null !== DP && void 0 !== DP ? DP : PP.gameCategory
      }), [iP, WP] = (0, AP.useState)("Enter"), [mP, OP] = (0, AP.useState)(void 0), [rP, XP] = (0, AP.useState)(!1), oP = (0, AP.useRef)(LP(PP, PP.gamePublished)), NP = (0, AP.useRef)(void 0), cP = "Enter" === iP, FP = null !== (JP = null === (RP = (0, xP.c)(nP).eligibility) || void 0 === RP ? void 0 : RP.publishSuspendedUntil) && void 0 !== JP ? JP : null, kP = TP.playerHasRank("developer") || TP.playerHasRank("admin") || "Enter" === iP && !1 !== aP.schematicContainsSpawnBlock, qP = void 0 !== mP && mP !== NP.current || JSON.stringify(LP(aP, aP.gamePublished)) !== JSON.stringify(oP.current);

      function eP(PP, JP) {
        YP((RP => ({
          ...RP,
          [PP]: JP
        })))
      }
      const dP = (0, AP.useCallback)((PP => {
        NP.current = PP, OP(PP)
      }), []);

      function KP() {
        return (0, lP.B)((0, sP.z)(aP.schematicId), aP)
      }

      function BP(PP, JP) {
        WP("Loading");
        const RP = LP(aP, PP),
          AP = mP !== NP.current ? mP : void 0;
        gP.e.updateSchematic(TP, RP, AP, JP).then((JP => {
          let {
            customTexturePackKey: AP
          } = JP;
          WP("Success"), eP("customTexturePackKey", AP), oP.current = RP, NP.current = void 0, OP(void 0), !PP || aP.gamePublished || HP || yP.i.showGamePublished(aP.name, KP()), setTimeout((() => {
            eP("gamePublished", PP), WP("Enter")
          }), 1e3)
        })).catch((PP => {
          if (PP instanceof SP.d && PP.errorMessageForUser === GP.M && void 0 === JP) return WP("Enter"), void XP(!0);
          var RP;
          (console.error("Failed to save schematic:", PP), WP("Error"), PP instanceof SP.d && PP.errorMessageForUser) && vP.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: PP.errorMessageForUser,
            textOpts: {
              subtitle: null !== (RP = PP.errorMessageTranslationParams) && void 0 !== RP ? RP : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            WP("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: aP,
        updateSchematicData: eP,
        setTexturePack: OP,
        initializeTexturePack: dP,
        updateState: iP,
        formEnabled: cP,
        publishFormEnabled: kP,
        hasUnsavedChanges: qP,
        publishSuspendedUntil: FP,
        canEditSourceWorld: !ZP,
        saveSchematic: BP,
        unpublishSchematic: function() {
          vP.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((PP => {
            !0 === PP && BP(!1)
          }))
        },
        askingPublishingPolicy: rP,
        answerPublishingPolicy: function(PP) {
          XP(!1), PP && BP(!0, GP.O)
        },
        editSourceWorld: function() {
          WP("Loading"), jP.e.getSourceWorld(aP.schematicId).then((PP => {
            IP.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, wP.m)("other"), hP((0, fP.d)("classic", PP)), null === HP || void 0 === HP || HP()
          })).catch((PP => {
            console.error("Failed to get source world:", PP), WP("Error"), setTimeout((() => {
              WP("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          IP.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), hP(KP()), null === HP || void 0 === HP || HP()
        }
      }
    }
  },
  6995: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);