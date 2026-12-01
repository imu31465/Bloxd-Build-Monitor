export const id = 124;
export const ids = [124];
export const modules = {
  6094: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ke,
      e: () => Ue,
      g: () => ke
    });
    Pe(6098);
    var Be = Pe(1355),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1617),
      Qe = (Pe(59), Pe(5298)),
      Fe = Pe(1585),
      ge = Pe(1456);

    function Ue(ee) {
      let {
        children: Me,
        label: Pe,
        className: fe,
        circleInfoText: Qe,
        disabled: Ue,
        onLabelClick: Ke
      } = ee;
      const {
        t: ke
      } = (0, Be.A)(), ie = (0, ge.jsxs)("div", {
        className: Ee()("Label", {
          ClickableLabel: void 0 !== Ke
        }),
        onClick: Ke,
        children: [ke(Pe), Qe && (0, ge.jsx)(Fe.c, {
          name: "circle-info"
        })]
      });
      return (0, ge.jsxs)("div", {
        className: Ee()("LabeledInput", {
          [fe]: fe,
          DisabledLabelInput: Ue
        }),
        children: [Qe && (0, ge.jsx)(Ne.g, {
          tooltipInner: (0, ge.jsx)("div", {
            className: "LabeledInputTooltip",
            children: ke(Qe)
          }),
          children: ie
        }), !Qe && ie, Me]
      })
    }

    function Ke(ee) {
      let {
        checked: Me,
        setChecked: Pe,
        disabled: Be = !1
      } = ee;
      return (0, ge.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Be || void 0,
        onClick: ee => {
          Be || Pe(!Me)
        },
        children: (0, ge.jsx)(Qe.b, {
          checked: Me,
          onChange: ee => {
            Pe(ee.target.checked)
          },
          disabled: Be
        })
      })
    }

    function ke(ee) {
      let {
        checked: Me,
        setChecked: Pe,
        disabled: Be
      } = ee;
      return (0, ge.jsx)("div", {
        className: Ee()("SwitchContainer", {
          SwitchContainerDisabled: Be
        }),
        onClick: () => {
          Be || Pe(!Me)
        },
        children: (0, ge.jsx)(Qe.b, {
          className: "SwitchCheckbox",
          checked: Me,
          onChange: ee => {
            Pe(ee.target.checked)
          },
          disabled: !!Be
        })
      })
    }
  },
  6104: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(5607),
      Ne = Pe(1355),
      Qe = Pe(1456);
    const Fe = [...Ee.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function ge(ee) {
      const {
        disabled: Me,
        hideWrapper: Pe
      } = ee, {
        t: Be
      } = (0, Ne.A)(), ge = ee.advancedMode ? Fe.map((Me => [Me, ee.callbacks[Me]])) : Ee.l.map((Me => [Me, ee.callbacks[Me]])), Ke = (0, Qe.jsx)("div", {
        className: fe()("PluginsGrid", {
          SectionBody: !Pe
        }),
        children: ge.map((ee => {
          let [Pe, Be] = ee;
          return (0, Qe.jsx)(Ue, {
            plugin: Pe,
            callbacks: Be,
            disabled: Me
          }, Pe)
        }))
      });
      return Pe ? Ke : (0, Qe.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Qe.jsx)("div", {
          className: "SectionTitle",
          children: Be("worldBuilder:pluginsSection")
        }), Ke]
      })
    }

    function Ue(ee) {
      let {
        plugin: Me,
        callbacks: {
          isEnabled: Pe,
          qD: Be
        },
        disabled: Ee
      } = ee;
      const {
        t: Fe
      } = (0, Ne.A)(), ge = Pe();
      return (0, Qe.jsxs)("div", {
        className: fe()("PluginCard", {
          PluginCardEnabled: ge,
          PluginCardDisabledForm: Ee
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Ee || void 0,
        onClick: () => {
          Ee || Be(!ge)
        },
        children: [(0, Qe.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Qe.jsx)("img", {
            src: `/textures/games/classic/customGames/${Me}.png`,
            alt: Me
          })
        }), (0, Qe.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Qe.jsx)("div", {
            className: "PluginCardTitle",
            children: Fe(Ke[Me])
          }), (0, Qe.jsx)("div", {
            className: "PluginCardDescription",
            children: Fe(ke[Me])
          })]
        }), (0, Qe.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Fe(ge ? "general:on" : "general:off")
        })]
      })
    }
    const Ke = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      ke = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6113: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1355),
      Ne = Pe(1585),
      Qe = Pe(1456);

    function Fe(ee) {
      let {
        textKey: Me,
        allowed: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ee.A)();
      return (0, Qe.jsxs)("li", {
        className: fe()("PolicyListItem", Pe ? "Allowed" : "NotAllowed"),
        children: [(0, Qe.jsx)(Ne.c, {
          name: Pe ? "check" : "x"
        }), (0, Qe.jsx)("span", {
          children: Be(Me)
        })]
      })
    }

    function ge(ee) {
      let {
        allowed: Me,
        notAllowed: Pe
      } = ee;
      return (0, Qe.jsxs)("ul", {
        className: "PolicyList",
        children: [Me.map((ee => (0, Qe.jsx)(Fe, {
          textKey: ee,
          allowed: !0
        }, ee))), Pe.map((ee => (0, Qe.jsx)(Fe, {
          textKey: ee,
          allowed: !1
        }, ee)))]
      })
    }
  },
  6110: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Se,
      h: () => re
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(80),
      Qe = Pe(3146),
      Fe = Pe(1355),
      ge = Pe(6094),
      Ue = Pe(1585),
      Ke = Pe(1612),
      ke = Pe(1702),
      ie = Pe(5555),
      de = Pe(6113),
      me = Pe(1456);

    function Oe(ee) {
      return (0, Ne.createPortal)((0, me.jsx)(Ke.e, {
        ...ee
      }), document.body)
    }
    const Re = Qe.z.map((ee => `worldBuilder:publishingPolicy_${ee}`)),
      ue = Object.keys(Qe.D).map((ee => `worldBuilder:publishingPolicy_${ee}`));

    function Ze(ee) {
      let {
        onScrolledToEnd: Me
      } = ee;
      const Pe = (0, Be.useRef)(null),
        {
          after: fe
        } = (0, ie.b)(Pe, "y");
      return (0, Be.useEffect)((() => {
        fe || null === Me || void 0 === Me || Me()
      }), [fe, Me]), (0, me.jsx)("div", {
        ref: Pe,
        className: Ee()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: fe
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, me.jsx)(de.e, {
          allowed: Re,
          notAllowed: ue
        })
      })
    }

    function Se(ee) {
      let {
        onAnswer: Me
      } = ee;
      const [Pe, fe] = (0, Be.useState)(!1), [Ee, Ne] = (0, Be.useState)(!1), Qe = (0, Be.useCallback)((() => {
        Ne(!0)
      }), []);
      return (0, me.jsx)(Oe, {
        close: () => {
          Me(!1)
        },
        disableExitButton: !0,
        body: (0, me.jsxs)(Ke.j, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !Pe,
            onClick: () => {
              Me(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              Me(!1)
            }
          },
          children: [(0, me.jsx)(Ze, {
            onScrolledToEnd: Qe
          }), (0, me.jsx)(ge.e, {
            className: "PublishingPolicyAgree",
            label: Ee ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !Ee,
            onLabelClick: () => {
              fe(!Pe)
            },
            children: (0, me.jsx)(ge.c, {
              checked: Pe,
              setChecked: fe,
              disabled: !Ee
            })
          })]
        })
      })
    }

    function re() {
      const {
        t: ee
      } = (0, Fe.A)(), [Me, Pe] = (0, Be.useState)(!1);
      return (0, me.jsxs)(me.Fragment, {
        children: [(0, me.jsxs)(ke.S, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Pe(!0)
          },
          children: [(0, me.jsx)(Ue.c, {
            name: "shield-halved"
          }), " ", ee("worldBuilder:publishingPolicy")]
        }), Me && (0, me.jsx)(Oe, {
          close: () => {
            Pe(!1)
          },
          body: (0, me.jsx)(Ke.j, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, me.jsx)(Ze, {})
          })
        })]
      })
    }
  },
  6085: (ee, Me, Pe) => {
    Pe.d(Me, {
      j: () => KM,
      e: () => UM,
      i: () => gM,
      m: () => kM
    });
    var Be = Pe(59),
      fe = Pe(1605),
      Ee = Pe(1702),
      Ne = Pe(1951),
      Qe = Pe(1355),
      Fe = Pe(1576),
      ge = Pe(1617),
      Ue = Pe(1585),
      Ke = Pe(1394),
      ke = Pe(1251),
      ie = Pe.n(ke),
      de = Pe(340),
      me = Pe(5607),
      Oe = Pe(1408),
      Re = Pe(6094),
      ue = Pe(4564),
      Ze = Pe(6104),
      Se = Pe(1456);

    function re(ee) {
      let {
        icon: Me,
        title: Pe,
        disabled: Be,
        children: fe
      } = ee;
      return (0, Se.jsxs)("div", {
        className: ie()("ManageCard", {
          ManageCardDisabled: Be
        }),
        children: [(0, Se.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Se.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Se.jsx)(Ue.c, {
              name: Me
            })
          }), (0, Se.jsx)("div", {
            children: (0, Se.jsx)("h2", {
              className: "ManageCardTitle",
              children: Pe
            })
          })]
        }), (0, Se.jsxs)("div", {
          className: "ManageCardBody",
          children: [fe, Be && (0, Se.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Ie(ee) {
      let {
        label: Me,
        caption: Pe,
        children: Be
      } = ee;
      return (0, Se.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, Se.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Me
        }), Be, Pe && (0, Se.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Pe
        })]
      })
    }

    function De(ee) {
      let {
        label: Me,
        caption: Pe,
        disabled: Be,
        children: fe
      } = ee;
      return (0, Se.jsxs)("div", {
        className: ie()("ManageField", {
          ManageFieldDisabled: Be
        }),
        children: [(0, Se.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Se.jsx)("div", {
            className: "ManageFieldLabel",
            children: Me
          }), (0, Se.jsx)("div", {
            className: "ManageFieldCaption",
            children: Pe
          })]
        }), (0, Se.jsx)("div", {
          className: "ManageFieldControl",
          children: fe
        })]
      })
    }

    function be(ee) {
      var Me, Pe;
      let {
        schematicData: Be,
        updateSchematicData: fe,
        publishFormEnabled: Ee,
        formEnabled: Ne
      } = ee;
      const {
        t: Fe
      } = (0, Qe.A)(), ge = !Ee, Ue = {
        tpRequests: {
          isEnabled: () => !Be.disableTpRequests,
          qD: ee => fe("disableTpRequests", !ee)
        },
        spawnProtection: {
          isEnabled: () => !Be.disableSpawnProtection,
          qD: ee => fe("disableSpawnProtection", !ee)
        },
        spawnReset: {
          isEnabled: () => !!Be.enableSpawnReset,
          qD: ee => fe("enableSpawnReset", ee)
        },
        smpMarketplace: {
          isEnabled: () => !!Be.enableSmpMarketplace,
          qD: ee => fe("enableSmpMarketplace", ee)
        },
        survivalGuns: {
          isEnabled: () => !!Be.enableSurvivalGuns,
          qD: ee => fe("enableSurvivalGuns", ee)
        },
        fallDamage: {
          isEnabled: () => !Be.disableFallDamage,
          qD: ee => fe("disableFallDamage", !ee)
        },
        dayNight: {
          isEnabled: () => !!Be.enableDayNight,
          qD: ee => fe("enableDayNight", ee)
        }
      };
      return (0, Se.jsxs)(Se.Fragment, {
        children: [!1 === Be.schematicContainsSpawnBlock && (0, Se.jsx)("div", {
          className: "ManageWarningBanner",
          children: Fe("worldBuilder:mustContainSpawnBlock")
        }), (0, Se.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Se.jsxs)(re, {
            icon: "globe",
            title: Fe("worldBuilder:worldRulesSection"),
            disabled: !Ne,
            children: [(0, Se.jsx)(De, {
              label: Fe("classic:defaultGamemode"),
              caption: Fe("classic:defaultGamemodeDescription"),
              disabled: ge,
              children: (0, Se.jsx)(ue.c, {
                controlClassName: "ManageDropdown",
                options: me.G.map((ee => ({
                  value: ee,
                  label: de.w[ee]
                }))),
                value: Be.defaultGamemode,
                onChange: ee => fe("defaultGamemode", ee.value)
              })
            }), (0, Se.jsx)(De, {
              label: Fe("classic:voidDeathHeight"),
              caption: Fe("classic:voidDeathHeightDescription"),
              disabled: ge,
              children: (0, Se.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Se.jsx)("input", {
                  type: "number",
                  max: Oe.C,
                  value: null !== (Me = Be.voidDeathHeight) && void 0 !== Me ? Me : "",
                  onChange: ee => {
                    const Me = parseInt(ee.target.value);
                    fe("voidDeathHeight", Me)
                  }
                }), (0, Se.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Fe("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Se.jsx)(De, {
              label: Fe("classic:worldBorder"),
              caption: Fe("classic:worldBorderDescription"),
              disabled: ge,
              children: (0, Se.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Se.jsx)("input", {
                  type: "number",
                  min: Oe.K,
                  max: Oe.D,
                  placeholder: Fe("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Pe = Be.worldBorder) && void 0 !== Pe ? Pe : "",
                  onChange: ee => {
                    const Me = parseInt(ee.target.value);
                    fe("worldBorder", isNaN(Me) ? null : Me)
                  }
                }), (0, Se.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Fe("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Se.jsx)(De, {
              label: Fe("classic:disableMobs"),
              caption: Fe("classic:disableMobsDescription"),
              disabled: ge,
              children: (0, Se.jsx)(Re.g, {
                checked: Be.disableMobs,
                setChecked: ee => fe("disableMobs", ee),
                disabled: ge
              })
            })]
          }), (0, Se.jsxs)(re, {
            icon: "user-group",
            title: Fe("worldBuilder:playerAndLobbySection"),
            disabled: !Ne,
            children: [(0, Se.jsx)(De, {
              label: Fe("classic:disableKeepInventory"),
              caption: Fe("classic:disableKeepInventoryDescription"),
              disabled: ge,
              children: (0, Se.jsx)(Re.g, {
                checked: Be.disableKeepInventory,
                setChecked: ee => fe("disableKeepInventory", ee),
                disabled: ge
              })
            }), (0, Se.jsx)(De, {
              label: Fe("classic:persistInventory"),
              caption: Fe("classic:persistInventoryDescription"),
              disabled: ge,
              children: (0, Se.jsx)(ue.c, {
                controlClassName: "ManageDropdown",
                options: me.p.map((ee => ({
                  value: ee,
                  label: de.i[ee]
                }))),
                value: Be.persistInventory,
                onChange: ee => fe("persistInventory", ee.value)
              })
            }), (0, Se.jsx)(De, {
              label: Fe("classic:persistWorld"),
              caption: Fe("classic:persistWorldDescription"),
              disabled: ge,
              children: (0, Se.jsx)(Re.g, {
                checked: Be.persistWorld,
                setChecked: ee => fe("persistWorld", ee),
                disabled: ge
              })
            }), (0, Se.jsx)(De, {
              label: Fe("classic:disableLobbySpawn"),
              caption: Fe("classic:disableLobbySpawnDescription"),
              disabled: ge,
              children: (0, Se.jsx)(Re.g, {
                checked: Be.disableLobbySpawn,
                setChecked: ee => fe("disableLobbySpawn", ee),
                disabled: ge
              })
            }), (0, Se.jsx)(De, {
              label: Fe("classic:hideLobbyCode"),
              caption: Fe("classic:hideLobbyCodeDescription"),
              disabled: ge,
              children: (0, Se.jsx)(Re.g, {
                checked: Be.hideLobbyCode,
                setChecked: ee => fe("hideLobbyCode", ee),
                disabled: ge
              })
            })]
          })]
        }), (0, Se.jsx)(re, {
          icon: "layer-group",
          title: Fe("worldBuilder:pluginsSection"),
          disabled: !Ne,
          children: (0, Se.jsx)(Ze.e, {
            callbacks: Ue,
            disabled: ge,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var ve = Pe(6106),
      ne = Pe(1836),
      Ae = Pe(1754),
      ae = Pe(4956),
      oe = Pe(1272),
      we = Pe(6053),
      Je = Pe(6122),
      Xe = Pe(1709),
      le = Pe(6118),
      Ge = Pe(6113);
    const Ve = 50,
      ye = .3;
    async function Le(ee) {
      const Me = await
      function(ee) {
        return new Promise(((Me, Pe) => {
          const Be = new FileReader;
          Be.onload = () => Me(Be.result), Be.onerror = Pe, Be.readAsDataURL(ee)
        }))
      }(ee), Pe = await
      function(ee) {
        return new Promise(((Me, Pe) => {
          const Be = new Image;
          Be.onload = () => Me(Be), Be.onerror = () => Pe(new Error("Failed to load image")), Be.src = ee
        }))
      }(Me);
      if (Pe.naturalHeight > Pe.naturalWidth) throw new Ce;
      const Be = 1024 * Ve,
        {
          dataUrl: fe,
          finalQuality: Ee
        } = function(ee, Me) {
          const Pe = document.createElement("canvas");
          Pe.width = ee.naturalWidth, Pe.height = ee.naturalHeight, Pe.getContext("2d").drawImage(ee, 0, 0);
          let Be = .92,
            fe = Pe.toDataURL("image/jpeg", Be);
          for (; .75 * fe.length > Me && Be > .05;) Be -= .05, fe = Pe.toDataURL("image/jpeg", Be);
          return {
            dataUrl: fe,
            finalQuality: Be
          }
        }(Pe, Be);
      if (Math.ceil(.75 * fe.length) > Be) throw new We;
      return {
        base64Jpg: fe,
        heavilyCompressed: Ee < ye
      }
    }
    class Ce extends Error {}
    class We extends Error {}

    function Ye(ee) {
      var Me;
      let {
        schematicId: Pe,
        hasReadUploadPolicy: fe,
        onPolicyValidationError: Fe,
        onThumbnailReady: ge
      } = ee;
      const {
        t: ke
      } = (0, Qe.A)(), [de, me] = (0, Be.useState)(null), [Oe, Re] = (0, Be.useState)(""), [ue, Ze] = (0, Be.useState)(""), [re, Ie] = (0, Be.useState)(!0), [De, be] = (0, Be.useState)(!1), ve = (0, Be.useRef)(!1), [ne, Ae] = (0, Be.useState)(null), [ae, oe] = (0, Be.useState)(!1), [we, Xe] = (0, Be.useState)(!1), le = (0, Be.useRef)(0), {
        getRootProps: Ge,
        getInputProps: Ve,
        isDragActive: ye
      } = (0, Je.e)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async ee => {
          if (0 === ee.length) return;
          const Me = ee[0],
            Pe = ++le.current;
          Ae(null), oe(!1), me(null), Re(Me.name);
          try {
            const ee = await Le(Me);
            if (Pe !== le.current) return;
            me(ee), oe(ee.heavilyCompressed)
          } catch (Be) {
            if (Pe !== le.current) return;
            Ae(ke(Be instanceof Ce ? "thumbnail:portraitImagesNotAllowed" : Be instanceof We ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), Ye = Oe.length <= 30 ? Oe : `${Oe.slice(0,27)}...`, Te = null !== (Me = null === de || void 0 === de ? void 0 : de.base64Jpg) && void 0 !== Me ? Me : null, xe = ue.trim(), He = xe.length >= Ke.m && xe.length <= Ke.i, qe = we && !de && !ne, ze = we && !He;
      return (0, Se.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Se.jsxs)("div", {
          ...Ge({
            className: ie()("ThumbnailUploadDropzone", {
              ActiveDrag: ye,
              ValidationError: qe
            })
          }),
          children: [(0, Se.jsx)("input", {
            ...Ve()
          }), !ye && Te ? (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Se.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Se.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Se.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Se.jsx)("img", {
                    src: Te,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Se.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Se.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Se.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Se.jsx)("img", {
                    src: Te,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Se.jsxs)("div", {
              children: [(0, Se.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Ye
              }), (0, Se.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: ke("thumbnail:preview")
              })]
            })]
          }) : (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Se.jsx)(Ue.c, {
                name: "image"
              })
            }), (0, Se.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: ke("thumbnail:dragImageHere")
            })]
          })]
        }), qe && (0, Se.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ke("thumbnail:imageRequired")
        }), (0, Se.jsx)(Ne.d, {
          className: ie()("ThumbnailUploadNameInput", {
            ValidationError: ze
          }),
          placeholderText: ke("thumbnail:thumbnailName"),
          defaultValue: ue,
          onValueChange: ee => {
            Ze(ee)
          },
          maxLength: Ke.i
        }), ze && (0, Se.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ke("thumbnail:nameRequired", {
            min: Ke.m,
            max: Ke.i
          })
        }), (0, Se.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Se.jsx)("input", {
            type: "checkbox",
            checked: re,
            onChange: ee => {
              Ie(ee.target.checked)
            }
          }), ke("thumbnail:setAsThumbnailOnceApproved")]
        }), ae && (0, Se.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: ke("thumbnail:heavyCompressionWarning")
        }), ne && (0, Se.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ne
        }), (0, Se.jsx)(Ee.o, {
          disabled: De,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (Xe(!0), !ve.current && de && He && fe) {
              ve.current = !0, be(!0), Ae(null);
              try {
                await ge(de.base64Jpg, xe, re ? Pe : null)
              } catch (ee) {
                Ae(ee.errorMessageForUser ? ke(ee.errorMessageForUser, ee.errorMessageTranslationParams) : ke("thumbnail:failedToUploadImage"))
              } finally {
                ve.current = !1, be(!1)
              }
            } else fe || Fe()
          },
          children: ke(De ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Te = 2e3;

    function xe(ee) {
      let {
        schematicId: Me,
        ownedThumbnailCount: Pe,
        onClose: fe,
        onThumbnailReady: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Qe.A)(), {
        userContext: ge
      } = (0, oe.c)(), [ke, de] = (0, Be.useState)(!1), [me, Oe] = (0, Be.useState)(!1), [Re, ue] = (0, Be.useState)(!1), Ze = (0, Be.useRef)(), {
        loading: re,
        eligibility: Ie
      } = (0, le.d)(), De = (0, le.e)();
      (0, Be.useEffect)((() => () => {
        clearTimeout(Ze.current)
      }), []);
      const be = [];
      ge.isLoggedIn() || be.push(Ne("thumbnail:mustBeLoggedInToUpload")), Pe >= Ke.L && be.push(Ne("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Ke.L
      }));
      const ve = null === Ie || void 0 === Ie ? void 0 : Ie.thumbnailUploadWait;
      if (ve && be.push(De("accountAge" === ve.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", ve.until)), !ke && be.length > 0) return (0, Se.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, Se.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ne("thumbnail:cannotUploadThumbnail")
        }), be.map((ee => (0, Se.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, Se.jsx)(Ue.c, {
            name: "triangle-exclamation"
          }), (0, Se.jsx)("span", {
            children: ee
          })]
        }, ee)))]
      });
      if (re) return (0, Se.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, Se.jsx)(Fe.d, {})
      });
      return (0, Se.jsxs)("div", {
        className: ie()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: ke
        }),
        children: [ke && (0, Se.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, Se.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, Se.jsx)(Ue.c, {
              name: "check"
            }), (0, Se.jsx)(Xe.e, {})]
          }), (0, Se.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: Ne("thumbnail:thumbnailUploaded")
          })]
        }), (0, Se.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ne("thumbnail:uploadThumbnail")
        }), (0, Se.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, Se.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, Se.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: Ne("thumbnail:chooseImage", {
                maxSizeKb: Ve
              })
            }), (0, Se.jsx)(Ye, {
              schematicId: Me,
              hasReadUploadPolicy: me,
              onPolicyValidationError: () => {
                ue(!0)
              },
              onThumbnailReady: async (ee, Me, Pe) => {
                await Ee(ee, Me, Pe), de(!0), Ze.current = setTimeout(fe, Te)
              }
            })]
          }), (0, Se.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, Se.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: Ne("thumbnail:uploadPolicy")
            }), (0, Se.jsx)(Ge.e, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, Se.jsxs)("label", {
              className: ie()("ThumbnailUploadCheckbox Policy", {
                ValidationError: Re && !me
              }),
              children: [(0, Se.jsx)("input", {
                type: "checkbox",
                checked: me,
                onChange: ee => {
                  Oe(ee.target.checked)
                }
              }), Ne("thumbnail:agreeToUploadPolicy")]
            }), Re && !me && (0, Se.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: Ne("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function He(ee) {
      let {
        imageUrl: Me,
        thumbnailName: Pe,
        onClose: Be
      } = ee;
      const {
        t: fe
      } = (0, Qe.A)();
      return (0, Se.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Se.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: fe("thumbnail:deleteThumbnail")
        }), (0, Se.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Me && (0, Se.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Me,
            alt: Pe
          }), (0, Se.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Pe
          })]
        }), (0, Se.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: fe("thumbnail:deleteThumbnailConfirmation")
        }), (0, Se.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Se.jsxs)(Ee.K, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Be(!0),
            children: [(0, Se.jsx)(Ue.c, {
              name: "trash-can"
            }), " ", fe("general:delete")]
          }), (0, Se.jsx)(Ee.k, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Be(!1),
            children: fe("general:cancel")
          })]
        })]
      })
    }
    var qe = Pe(228);
    const ze = ["thumbnail:policyFollowGuidelines"],
      pe = {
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
          policyRows: ze,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: ze,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: ze,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function ce(ee) {
      let {
        rejectedThumbnails: Me,
        isAcknowledging: Pe,
        onAcknowledge: Be
      } = ee;
      const {
        t: fe
      } = (0, Qe.A)();
      return (0, Se.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Se.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: fe("thumbnail:rejectedByModerators")
        }), Me.map((ee => (0, Se.jsx)(je, {
          rejected: ee
        }, ee.thumbnail.id))), (0, Se.jsx)(Ee.o, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Be,
          disabled: Pe,
          children: Pe ? (0, Se.jsx)(Fe.d, {}) : fe("thumbnail:gotIt")
        })]
      })
    }

    function je(ee) {
      var Me;
      let {
        rejected: {
          thumbnail: Pe,
          rejection: Be
        }
      } = ee;
      const {
        t: fe
      } = (0, Qe.A)(), Ee = null !== (Me = (0, qe.c)(pe, Be.policyId)) && void 0 !== Me ? Me : pe["custom-game-bad-thumbnail"], Ne = new Date(Be.at).toLocaleDateString();
      return (0, Se.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Se.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Pe.preview && (0, Se.jsx)("img", {
            src: Pe.preview,
            alt: Pe.name
          }), null === Pe.preview && (0, Se.jsx)(Ue.c, {
            name: "image-slash"
          })]
        }), (0, Se.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Se.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Pe.name
          }), (0, Se.jsx)("div", {
            children: null !== Be.gameName ? fe("thumbnail:rejectedGameAndDate", {
              game: Be.gameName,
              date: Ne
            }) : Ne
          }), null !== Be.reason && (0, Se.jsx)("div", {
            children: fe("creatorModeration:moderatorNote", {
              reason: Be.reason
            })
          }), Ee.policyRows.length > 0 && (0, Se.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Ee.policyRows.map((ee => (0, Se.jsxs)("li", {
              children: [(0, Se.jsx)(Ue.c, {
                name: "x"
              }), (0, Se.jsx)("span", {
                children: fe(ee)
              })]
            }, ee)))
          }), (0, Se.jsxs)("div", {
            children: [null !== Ee.example && null === Be.reason && `${fe(Ee.example)} `, fe(Ee.fix)]
          })]
        })]
      })
    }
    var se = Pe(1363);

    function he(ee) {
      return null !== ee.preview ? ee.preview : ee.approved ? `${se.clientSideServerUrls.s3Url}/${(0,ne.f)(ee.id)}` : null
    }

    function te(ee) {
      return null !== ee.pendingKey ? {
        pendingKey: ee.pendingKey
      } : {
        thumbnailId: ee.id
      }
    }

    function eM(ee) {
      var Me, Pe;
      let {
        schematicData: Ne,
        updateSchematicData: ge,
        publishFormEnabled: Ke,
        onClose: ke
      } = ee;
      const {
        t: de
      } = (0, Qe.A)(), {
        userContext: me,
        isUserContextUpdating: Oe
      } = (0, oe.c)(), Re = (0, ae.b)(), [ue, Ze] = (0, Be.useState)([]), [re, Ie] = (0, Be.useState)([]), [De, be] = (0, Be.useState)(!0), [ve, ne] = (0, Be.useState)(!1), [Je, Xe] = (0, Be.useState)(null !== (Me = Ne.customThumbnailId) && void 0 !== Me ? Me : null), [le, Ge] = (0, Be.useState)(null), Ve = (0, Be.useRef)(null !== (Pe = Ne.customThumbnailId) && void 0 !== Pe ? Pe : null), ye = (0, Be.useRef)(0), Le = (0, Be.useRef)(null), Ce = (0, Be.useRef)(null), We = (0, Be.useRef)(null), Ye = (0, Be.useRef)(!1);

      function Te(ee, Me) {
        We.current && (clearTimeout(We.current), We.current = null), Ge(ee), null !== ee && Me && (We.current = setTimeout((() => {
          Ge(null), We.current = null
        }), 5e3))
      }(0, Be.useEffect)((() => () => {
        clearTimeout(Ce.current), clearTimeout(We.current)
      }), []);
      const qe = (0, Be.useCallback)((() => {
        be(!0), Ae.e.getOwnedThumbnails(me).then((ee => {
          const Me = [],
            Pe = [];
          for (const Be of ee.thumbnails) Be.rejection ? Me.push({
            thumbnail: Be,
            rejection: Be.rejection
          }) : Pe.push(Be);
          Me.sort(((ee, Me) => Me.rejection.at - ee.rejection.at)), Pe.sort(((ee, Me) => {
            const Pe = ee.approved ? 1 : 0,
              Be = (Me.approved ? 1 : 0) - Pe;
            return 0 !== Be ? Be : Me.lastUpdatedAt - ee.lastUpdatedAt
          })), Ie(Me), Ze(Pe)
        })).catch((ee => {
          console.error("Failed to fetch thumbnails:", ee)
        })).finally((() => {
          be(!1)
        }))
      }), [me]);
      async function ze(ee, Me, Pe) {
        return Ae.e.uploadSchematicThumbnail(me, ee, Me, Pe).then((() => {
          Te({
            text: de("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), qe()
        }))
      }

      function pe() {
        ye.current = Date.now(), Ce.current = null;
        const ee = Le.current;
        Le.current = null, Te({
          text: de("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Ae.e.setSchematicThumbnail(me, Ne.schematicId, ee).then((() => {
          Re.current && (Te({
            text: de("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Ve.current = ee, ge("customThumbnailId", ee), ge("customThumbnailBlurhash", void 0), ge("customThumbnailVariants", void 0))
        })).catch((ee => {
          Re.current && (Te({
            text: ee.errorMessageForUser ? de(ee.errorMessageForUser, ee.errorMessageTranslationParams) : de("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Xe(Ve.current))
        }))
      }

      function je(ee) {
        Xe(ee), Le.current = ee;
        const Me = Date.now() - ye.current;
        Me >= 1e3 ? pe() : (Te({
          text: de("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Ce.current || (Ce.current = setTimeout((() => {
          pe()
        }), 1e3 - Me)))
      }
      return (0, Be.useEffect)((() => {
        !1 === Oe && qe()
      }), [Oe, qe]), (0, Se.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Se.jsxs)("div", {
          className: "SectionTitle",
          children: [de("thumbnail:gameThumbnail"), le && (0, Se.jsx)("span", {
            className: ie()("ThumbnailActionMsg", `ThumbnailActionMsg--${le.type}`),
            children: le.text
          })]
        }), (0, Se.jsxs)("div", {
          className: "SectionBody",
          children: [re.length > 0 && (0, Se.jsx)(ce, {
            rejectedThumbnails: re,
            isAcknowledging: ve,
            onAcknowledge: async function() {
              ne(!0);
              const ee = await Promise.allSettled(re.map((ee => {
                let {
                  thumbnail: Me
                } = ee;
                return Ae.e.deleteSchematicThumbnail(me, te(Me))
              })));
              if (!Re.current) return;
              ne(!1);
              const Me = ee.filter((ee => "rejected" === ee.status));
              Me.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Me), Te({
                text: de("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), qe()
            }
          }), (0, Se.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Se.jsxs)("div", {
              className: ie()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Je
              }),
              onClick: () => je(null),
              children: [(0, Se.jsx)(we.b, {
                game: {
                  schematicId: Ne.schematicId,
                  imageBlurhash: Ne.imageBlurhash
                }
              }), (0, Se.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: de("general:default")
              })]
            }), De && (0, Se.jsx)(Fe.d, {}), ue.map((ee => {
              var Me;
              const Pe = he(ee);
              return (0, Se.jsxs)("div", {
                className: ie()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ee.approved && Je === ee.id,
                  ThumbnailGridItemPending: !ee.approved
                }),
                onClick: () => {
                  ee.approved && je(ee.id)
                },
                children: [null !== Pe && (0, Se.jsx)("img", {
                  src: Pe,
                  alt: ee.name
                }), (0, Se.jsx)(Ee.K, {
                  className: "ThumbnailDeleteButton",
                  onClick: Me => async function(ee, Me) {
                    ee.stopPropagation();
                    const Pe = await fe.NotificationProvider.showCustomPopup({
                        body: ee => (0, Se.jsx)(He, {
                          imageUrl: he(Me),
                          thumbnailName: Me.name,
                          onClose: Me => {
                            Me && (Ye.current = !0), ee()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: ke
                      }).getResult(),
                      Be = Ye.current;
                    Ye.current = !1, Be && !0 === Pe && (Re.current && Te({
                      text: de("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Ae.e.deleteSchematicThumbnail(me, te(Me)).then((() => {
                      Re.current && (Te({
                        text: de("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Me.id && Ve.current === Me.id && je(null), qe())
                    })).catch((ee => {
                      Re.current && Te({
                        text: ee.errorMessageForUser ? de(ee.errorMessageForUser, ee.errorMessageTranslationParams) : de("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Me, ee),
                  children: (0, Se.jsx)(Ue.c, {
                    name: "trash-can"
                  })
                }), ee.approved && (0, Se.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ee.name
                }), !ee.approved && (0, Se.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Se.jsx)(Ue.c, {
                    name: "hourglass-clock"
                  })
                }), !ee.approved && (0, Se.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ee.name, (0, Se.jsx)("br", {}), de("thumbnail:pendingApproval")]
                })]
              }, null !== (Me = ee.id) && void 0 !== Me ? Me : ee.pendingKey)
            })), (0, Se.jsxs)("div", {
              className: ie()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Ke
              }),
              onClick: () => {
                Ke && function(ee) {
                  let {
                    schematicId: Me,
                    ownedThumbnailCount: Pe,
                    onThumbnailReady: Be,
                    onClose: Ee
                  } = ee;
                  fe.NotificationProvider.showCustomPopup({
                    body: ee => (0, Se.jsx)(xe, {
                      schematicId: Me,
                      ownedThumbnailCount: Pe,
                      onClose: ee,
                      onThumbnailReady: Be
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Ee,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Ne.schematicId,
                  ownedThumbnailCount: ue.length,
                  onThumbnailReady: ze,
                  onClose: ke
                })
              },
              children: [(0, Se.jsx)(Ue.c, {
                name: "plus"
              }), (0, Se.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: de("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var MM = Pe(2535),
      PM = Pe(6149),
      BM = Pe(6157),
      fM = Pe(6195);

    function EM(ee) {
      let {
        schematicData: Me,
        setTexturePack: Pe,
        initializeTexturePack: fe,
        publishFormEnabled: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Qe.A)(), [Fe, ge] = (0, Be.useState)(null), [Ue, Ke] = (0, Be.useState)(null), [ke, de] = (0, Be.useState)(!1), me = (0, ae.b)(), Oe = Ee && !ke, Re = Me.customTexturePackKey;

      function ue(ee) {
        var Me;
        ge(ee.metaData.id), Ke(null !== (Me = ee.metaData.fromFolderName) && void 0 !== Me ? Me : null), (ee.metaData.id !== MM.o.CUSTOM || ee.metaData.fromFolderName) && Pe(ee)
      }
      return (0, Be.useEffect)((() => {
        Re && (de(!0), (0, PM.d)(Re).then((ee => {
          var Me;
          me.current && (ee ? (ge(ee.metaData.id), Ke(null !== (Me = ee.metaData.fromFolderName) && void 0 !== Me ? Me : null), fe(ee)) : console.error(`No texture pack at ${Re}`))
        })).catch((ee => {
          console.error("Error fetching texture pack: ", ee)
        })).finally((() => {
          de(!1)
        })))
      }), [Re, fe, me]), (0, Se.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Se.jsx)("div", {
          className: "SectionTitle",
          children: Ne("customTexturePack:customTexturePack")
        }), (0, Se.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Se.jsx)("div", {
            className: ie()("TexturePack", {
              Selected: null === Fe && !ke,
              Disabled: !Oe
            }),
            onClick: () => {
              Oe && (ge(null), Pe(null), Ke(null))
            },
            children: (0, Se.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(MM.o).map((ee => (0, Se.jsx)(BM.g, {
            id: ee,
            isSelected: ee === Fe,
            setSelected: ue,
            disabled: !Oe
          }, ee)))]
        }), Fe === MM.o.CUSTOM && (0, Se.jsx)(fM.b, {
          folderName: Ue,
          onTexturePackUpdated: ue,
          disabled: !Oe,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var NM = Pe(6225);

    function QM(ee) {
      var Me;
      let {
        gameCategory: Pe,
        setGameCategory: Be,
        disabled: fe
      } = ee;
      const Ne = null !== (Me = (0, de.xb)(Pe)) && void 0 !== Me ? Me : "other";
      return (0, Se.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Se.jsx)(Re.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: fe,
          children: (0, Se.jsx)(ue.c, {
            options: de.jb.map((ee => ({
              value: ee,
              label: de.fb[ee]
            }))),
            value: Ne,
            onChange: ee => {
              ee.value !== Ne && Be(de.$[ee.value][0])
            }
          })
        }), (0, Se.jsx)(Re.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: fe,
          children: (0, Se.jsx)("div", {
            className: "GameCategoryOptions",
            children: de.$[Ne].map((ee => (0, Se.jsx)(Ee.S, {
              active: ee === Pe,
              onClick: () => {
                Be(ee)
              },
              children: (0, de.ub)(ee)
            }, ee)))
          })
        })]
      })
    }
    var FM = Pe(6110);

    function gM(ee) {
      let {
        editor: Me,
        onClose: Pe
      } = ee;
      const {
        t: Be
      } = (0, Qe.A)(), {
        schematicData: fe,
        updateSchematicData: Ee,
        publishFormEnabled: Fe,
        formEnabled: ge
      } = Me;
      return (0, Se.jsxs)(Se.Fragment, {
        children: [(0, Se.jsxs)(re, {
          icon: "pen-to-square",
          title: Be("worldBuilder:basicsSection"),
          disabled: !ge,
          children: [(0, Se.jsx)(Ie, {
            label: Be("general:name"),
            caption: Be("worldBuilder:schematicNameTagsHint"),
            children: (0, Se.jsx)(Ne.d, {
              className: "SchematicPageName",
              defaultValue: fe.name,
              onValueChange: ee => Ee("name", ee),
              placeholderText: Be("worldBuilder:schematicNamePlaceholder"),
              maxLength: Ke.kb
            })
          }), (0, Se.jsx)(Ie, {
            label: Be("general:description"),
            children: (0, Se.jsx)(Ne.d, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: fe.description,
              onValueChange: ee => Ee("description", ee),
              placeholderText: Be("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Ke.ib
            })
          }), (0, Se.jsx)(QM, {
            gameCategory: fe.gameCategory,
            setGameCategory: ee => Ee("gameCategory", ee),
            disabled: !Fe
          }), !0 === fe.gamePublished && (0, Se.jsx)(eM, {
            schematicData: fe,
            updateSchematicData: Ee,
            publishFormEnabled: Fe,
            onClose: function() {
              null === Pe || void 0 === Pe || Pe()
            }
          }), (0, Se.jsx)(FM.h, {})]
        }), (0, Se.jsx)(be, {
          schematicData: fe,
          updateSchematicData: Ee,
          publishFormEnabled: Fe,
          formEnabled: ge
        }), !0 === fe.gamePublished && (0, Se.jsx)(re, {
          icon: "palette",
          title: Be("worldBuilder:texturePackSection"),
          disabled: !ge,
          children: (0, Se.jsx)(EM, {
            schematicData: fe,
            setTexturePack: Me.setTexturePack,
            initializeTexturePack: Me.initializeTexturePack,
            publishFormEnabled: Fe
          })
        })]
      })
    }

    function UM(ee) {
      let {
        editor: Me
      } = ee;
      const {
        t: Pe
      } = (0, Qe.A)(), {
        schematicData: Be,
        formEnabled: fe,
        hasUnsavedChanges: Ne,
        publishSuspendedUntil: Ke
      } = Me, ke = (0, le.f)(), ie = !0 === Be.gamePublished ? Ke : null, de = fe && Ne && null === ie;
      return (0, Se.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== ie && (0, Se.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: ke(ie)
        }), fe && Ne && null === ie && (0, Se.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Se.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Pe("worldBuilder:unsavedChanges")]
        }), (0, Se.jsx)(ge.g, {
          tooltipInner: (0, Se.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Pe(fe && !Ne ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Se.jsxs)(Ee.h, {
            className: "SaveChangesButton",
            onClick: () => Me.saveSchematic(Be.gamePublished),
            disabled: !de,
            children: [(0, Se.jsxs)("span", {
              className: fe ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Se.jsx)(Ue.c, {
                name: "wrench"
              }), " ", Pe("worldBuilder:saveChanges")]
            }), !fe && (0, Se.jsx)(Fe.d, {})]
          })
        })]
      })
    }

    function KM(ee) {
      let {
        schematic: Me,
        onSchematicUpdate: Pe,
        onClose: fe,
        inSourceWorld: Ne,
        presetGameCategory: Fe
      } = ee;
      const {
        t: ge
      } = (0, Qe.A)();

      function Ue() {
        null === fe || void 0 === fe || fe()
      }
      const Ke = (0, NM.b)(Me, {
        onNavigateAway: Ue,
        inSourceWorld: Ne,
        presetGameCategory: Fe
      });
      return (0, Be.useEffect)((() => {
        null === Pe || void 0 === Pe || Pe(Ke.schematicData)
      }), [Ke.schematicData, Pe]), (0, Se.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Se.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Se.jsx)(Ee.e, {
            onClick: Ue,
            children: ge("worldBuilder:back")
          }), (0, Se.jsx)(re, {
            icon: "rocket-launch",
            title: ge("worldBuilder:actionsSection"),
            disabled: !Ke.formEnabled,
            children: (0, Se.jsx)(ve.d, {
              editor: Ke
            })
          }), (0, Se.jsx)(gM, {
            editor: Ke,
            onClose: Ue
          })]
        }), (0, Se.jsx)(UM, {
          editor: Ke
        })]
      })
    }

    function kM(ee) {
      let {
        schematic: Me,
        onSchematicUpdate: Pe,
        onClose: Be,
        inSourceWorld: Ee,
        presetGameCategory: Ne
      } = ee;
      fe.NotificationProvider.showCustomPopup({
        body: ee => (0, Se.jsx)(KM, {
          schematic: Me,
          onSchematicUpdate: Pe,
          onClose: ee,
          inSourceWorld: Ee,
          presetGameCategory: Ne
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Be,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6106: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ie
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1355),
      Ne = Pe(1585),
      Qe = Pe(1702),
      Fe = Pe(1617),
      ge = Pe(1576),
      Ue = Pe(6110),
      Ke = Pe(6118),
      ke = Pe(1456);

    function ie(ee) {
      let {
        editor: Me,
        className: Pe,
        publishRefusal: Be = null
      } = ee;
      const {
        t: ie
      } = (0, Ee.A)(), {
        schematicData: de,
        formEnabled: me,
        publishFormEnabled: Oe,
        publishSuspendedUntil: Re
      } = Me, ue = !me || !Oe, Ze = (0, Ke.f)();
      return (0, ke.jsxs)("div", {
        className: fe()("PublishButtonContainer", Pe),
        children: [Me.canEditSourceWorld && (0, ke.jsxs)(Qe.h, {
          onClick: Me.editSourceWorld,
          disabled: ue,
          children: [(0, ke.jsx)(Ne.c, {
            name: "edit"
          }), " ", ie("worldBuilder:editSourceWorld")]
        }), !de.gamePublished && (0, ke.jsx)(Fe.g, {
          tooltipInner: (0, ke.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Be && void 0 !== Be ? Be : ie("worldBuilder:publishAsGameDescription")
          }),
          children: (0, ke.jsxs)(Qe.o, {
            onClick: () => Me.saveSchematic(!0),
            disabled: ue || null !== Be || null !== Re,
            children: [(0, ke.jsx)(Ne.c, {
              name: "rocket-launch"
            }), " ", ie("worldBuilder:publishAsGame"), " ", (0, ke.jsx)(Ne.c, {
              name: "info-circle"
            })]
          })
        }), !0 === de.gamePublished && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)(Fe.g, {
            tooltipInner: (0, ke.jsx)("div", {
              className: "PublishButtonTooltip",
              children: ie("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, ke.jsxs)(Qe.K, {
              onClick: Me.unpublishSchematic,
              disabled: ue,
              children: [(0, ke.jsx)(Ne.c, {
                name: "rocket-launch"
              }), " ", ie("worldBuilder:unpublishAsGame"), " ", (0, ke.jsx)(Ne.c, {
                name: "info-circle"
              })]
            })
          }), (0, ke.jsxs)(Qe.h, {
            onClick: Me.playGame,
            disabled: ue,
            children: [(0, ke.jsx)(Ne.c, {
              name: "joystick"
            }), " ", ie("general:playGame")]
          })]
        }), !me && (0, ke.jsx)(ge.d, {
          loaderType: "Secondary"
        }), !de.gamePublished && null !== Re && (0, ke.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Ze(Re)
        }), Me.askingPublishingPolicy && (0, ke.jsx)(Ue.e, {
          onAnswer: Me.answerPublishingPolicy
        })]
      })
    }
  },
  6149: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      h: () => Ee
    });
    var Be = Pe(1363),
      fe = Pe(1754);
    async function Ee(ee, Me) {
      try {
        return await fe.e.getGame(ee, Me, !0)
      } catch (Pe) {
        if ((0, fe.g)(Pe)) throw Pe;
        return console.error("Failed to get game, asking again", Pe), await fe.e.getGame(ee, Me, !0)
      }
    }
    async function Ne(ee) {
      const Me = await fetch(`${Be.clientSideServerUrls.s3Url}/${ee}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Me.status || 403 === Me.status) return null;
      if (!Me.ok) throw new Error(`Failed to download the texture pack (${Me.status})`);
      return await Me.json()
    }
  },
  6118: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      e: () => Fe,
      f: () => ge
    });
    var Be = Pe(59),
      fe = Pe(1754),
      Ee = Pe(1355),
      Ne = Pe(1272);

    function Qe() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Me
      } = (0, Ne.c)(), [Pe, Ee] = (0, Be.useState)((() => ({
        loading: ee && Me.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Be.useEffect)((() => {
          if (!ee || !Me.isLoggedIn()) return void Ee({
            loading: !1,
            eligibility: null
          });
          let Pe = !1;
          return fe.e.getCreatorEligibility(Me).then((ee => {
            Pe || Ee({
              loading: !1,
              eligibility: ee
            })
          })).catch((ee => {
            console.warn("Failed to load creator eligibility", ee), Pe || Ee({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Pe = !0
          }
        }), [Me, ee]), null === Pe.eligibility) return Pe;
      const Qe = Date.now(),
        {
          thumbnailUploadWait: Fe,
          publishSuspendedUntil: ge
        } = Pe.eligibility;
      return {
        loading: Pe.loading,
        eligibility: {
          thumbnailUploadWait: null !== Fe && Fe.until > Qe ? Fe : null,
          publishSuspendedUntil: null !== ge && ge > Qe ? ge : null
        }
      }
    }

    function Fe() {
      const {
        t: ee,
        selectedLanguage: Me
      } = (0, Ee.A)();
      return (Pe, Be) => ee(Pe, {
        date: (0, Ee.e)(Me.code, Pe, Be, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function ge() {
      const {
        t: ee,
        selectedLanguage: Me
      } = (0, Ee.A)();
      return Pe => {
        const Be = "worldBuilder:publishSuspended";
        return ee(Be, {
          date: (0, Ee.e)(Me.code, Be, Pe, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6225: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ze
    });
    var Be = Pe(59),
      fe = Pe(1564),
      Ee = Pe(1211),
      Ne = Pe(177),
      Qe = Pe(3146),
      Fe = Pe(1802),
      ge = Pe(24),
      Ue = Pe(2269),
      Ke = Pe(1754),
      ke = Pe(5564),
      ie = Pe(1605),
      de = Pe(2193),
      me = Pe(1272),
      Oe = Pe(1769),
      Re = Pe(6118);

    function ue(ee, Me) {
      return {
        schematicId: ee.schematicId,
        name: ee.name,
        description: ee.description,
        gamePublished: Me,
        gameCategory: ee.gameCategory,
        defaultGamemode: ee.defaultGamemode,
        voidDeathHeight: ee.voidDeathHeight,
        disableKeepInventory: ee.disableKeepInventory,
        disableTpRequests: ee.disableTpRequests,
        disableLobbySpawn: ee.disableLobbySpawn,
        disableMobs: ee.disableMobs,
        disableSpawnProtection: ee.disableSpawnProtection,
        disableFallDamage: ee.disableFallDamage,
        worldBorder: ee.worldBorder,
        hideLobbyCode: ee.hideLobbyCode,
        enableSmpMarketplace: ee.enableSmpMarketplace,
        enableSurvivalGuns: ee.enableSurvivalGuns,
        enableSpawnReset: ee.enableSpawnReset,
        enableDayNight: ee.enableDayNight,
        persistWorld: ee.persistWorld,
        persistInventory: ee.persistInventory
      }
    }

    function Ze(ee) {
      var Me, Pe;
      let {
        onNavigateAway: Ze,
        inSourceWorld: Se = !1,
        canManage: re = !0,
        presetGameCategory: Ie = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: De
      } = (0, me.c)(), be = (0, Oe.useNavigatePreserveSearch)(), [ve, ne] = (0, Be.useState)({
        ...ee,
        gameCategory: null !== Ie && void 0 !== Ie ? Ie : ee.gameCategory
      }), [Ae, ae] = (0, Be.useState)("Enter"), [oe, we] = (0, Be.useState)(void 0), [Je, Xe] = (0, Be.useState)(!1), le = (0, Be.useRef)(ue(ee, ee.gamePublished)), Ge = (0, Be.useRef)(void 0), Ve = "Enter" === Ae, ye = null !== (Me = null === (Pe = (0, Re.d)(re).eligibility) || void 0 === Pe ? void 0 : Pe.publishSuspendedUntil) && void 0 !== Me ? Me : null, Le = De.playerHasRank("developer") || De.playerHasRank("admin") || "Enter" === Ae && !1 !== ve.schematicContainsSpawnBlock, Ce = void 0 !== oe && oe !== Ge.current || JSON.stringify(ue(ve, ve.gamePublished)) !== JSON.stringify(le.current);

      function We(ee, Me) {
        ne((Pe => ({
          ...Pe,
          [ee]: Me
        })))
      }
      const Ye = (0, Be.useCallback)((ee => {
        Ge.current = ee, we(ee)
      }), []);

      function Te() {
        return (0, Fe.x)((0, Ee.x)(ve.schematicId), ve)
      }

      function xe(ee, Me) {
        ae("Loading");
        const Pe = ue(ve, ee),
          Be = oe !== Ge.current ? oe : void 0;
        Ke.e.updateSchematic(De, Pe, Be, Me).then((Me => {
          let {
            customTexturePackKey: Be
          } = Me;
          ae("Success"), We("customTexturePackKey", Be), le.current = Pe, Ge.current = void 0, we(void 0), !ee || ve.gamePublished || Ze || de.h.showGamePublished(ve.name, Te()), setTimeout((() => {
            We("gamePublished", ee), ae("Enter")
          }), 1e3)
        })).catch((ee => {
          if (ee instanceof Ne.e && ee.errorMessageForUser === Qe.F && void 0 === Me) return ae("Enter"), void Xe(!0);
          var Pe;
          (console.error("Failed to save schematic:", ee), ae("Error"), ee instanceof Ne.e && ee.errorMessageForUser) && ie.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ee.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Pe = ee.errorMessageTranslationParams) && void 0 !== Pe ? Pe : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            ae("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: ve,
        updateSchematicData: We,
        setTexturePack: we,
        initializeTexturePack: Ye,
        updateState: Ae,
        formEnabled: Ve,
        publishFormEnabled: Le,
        hasUnsavedChanges: Ce,
        publishSuspendedUntil: ye,
        canEditSourceWorld: !Se,
        saveSchematic: xe,
        unpublishSchematic: function() {
          ie.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ee => {
            !0 === ee && xe(!1)
          }))
        },
        askingPublishingPolicy: Je,
        answerPublishingPolicy: function(ee) {
          Xe(!1), ee && xe(!0, Qe.G)
        },
        editSourceWorld: function() {
          ae("Loading"), ke.c.getSourceWorld(ve.schematicId).then((ee => {
            Ue.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, ge.k)("other"), be((0, fe.e)("classic", ee)), null === Ze || void 0 === Ze || Ze()
          })).catch((ee => {
            console.error("Failed to get source world:", ee), ae("Error"), setTimeout((() => {
              ae("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Ue.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), be(Te()), null === Ze || void 0 === Ze || Ze()
        }
      }
    }
  },
  6098: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);