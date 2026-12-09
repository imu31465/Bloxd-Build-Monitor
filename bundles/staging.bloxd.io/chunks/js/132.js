export const id = 132;
export const ids = [132];
export const modules = {
  6969: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ke,
      e: () => oe,
      i: () => ie
    });
    je(6976);
    var le = je(1412),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1652),
      ne = (je(69), je(5906)),
      Ye = je(1676),
      re = je(1515);

    function oe(ee) {
      let {
        children: Qe,
        label: je,
        className: Me,
        circleInfoText: ne,
        disabled: oe,
        onLabelClick: Ke
      } = ee;
      const {
        t: ie
      } = (0, le.F)(), Ae = (0, re.jsxs)("div", {
        className: ae()("Label", {
          ClickableLabel: void 0 !== Ke
        }),
        onClick: Ke,
        children: [ie(je), ne && (0, re.jsx)(Ye.e, {
          name: "circle-info"
        })]
      });
      return (0, re.jsxs)("div", {
        className: ae()("LabeledInput", {
          [Me]: Me,
          DisabledLabelInput: oe
        }),
        children: [ne && (0, re.jsx)(Re.g, {
          tooltipInner: (0, re.jsx)("div", {
            className: "LabeledInputTooltip",
            children: ie(ne)
          }),
          children: Ae
        }), !ne && Ae, Qe]
      })
    }

    function Ke(ee) {
      let {
        checked: Qe,
        setChecked: je,
        disabled: le = !1
      } = ee;
      return (0, re.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": le || void 0,
        onClick: ee => {
          le || je(!Qe)
        },
        children: (0, re.jsx)(ne.b, {
          checked: Qe,
          onChange: ee => {
            je(ee.target.checked)
          },
          disabled: le
        })
      })
    }

    function ie(ee) {
      let {
        checked: Qe,
        setChecked: je,
        disabled: le
      } = ee;
      return (0, re.jsx)("div", {
        className: ae()("SwitchContainer", {
          SwitchContainerDisabled: le
        }),
        onClick: () => {
          le || je(!Qe)
        },
        children: (0, re.jsx)(ne.b, {
          className: "SwitchCheckbox",
          checked: Qe,
          onChange: ee => {
            je(ee.target.checked)
          },
          disabled: !!le
        })
      })
    }
  },
  6985: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(6265),
      Re = je(1412),
      ne = je(1515);
    const Ye = [...ae.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function re(ee) {
      const {
        disabled: Qe,
        hideWrapper: je
      } = ee, {
        t: le
      } = (0, Re.F)(), re = ee.advancedMode ? Ye.map((Qe => [Qe, ee.callbacks[Qe]])) : ae.h.map((Qe => [Qe, ee.callbacks[Qe]])), Ke = (0, ne.jsx)("div", {
        className: Me()("PluginsGrid", {
          SectionBody: !je
        }),
        children: re.map((ee => {
          let [je, le] = ee;
          return (0, ne.jsx)(oe, {
            plugin: je,
            callbacks: le,
            disabled: Qe
          }, je)
        }))
      });
      return je ? Ke : (0, ne.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, ne.jsx)("div", {
          className: "SectionTitle",
          children: le("worldBuilder:pluginsSection")
        }), Ke]
      })
    }

    function oe(ee) {
      let {
        plugin: Qe,
        callbacks: {
          isEnabled: je,
          sG: le
        },
        disabled: ae
      } = ee;
      const {
        t: Ye
      } = (0, Re.F)(), re = je();
      return (0, ne.jsxs)("div", {
        className: Me()("PluginCard", {
          PluginCardEnabled: re,
          PluginCardDisabledForm: ae
        }),
        "data-pad-focusable": !0,
        "aria-disabled": ae || void 0,
        onClick: () => {
          ae || le(!re)
        },
        children: [(0, ne.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, ne.jsx)("img", {
            src: `/textures/games/classic/customGames/${Qe}.png`,
            alt: Qe
          })
        }), (0, ne.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, ne.jsx)("div", {
            className: "PluginCardTitle",
            children: Ye(Ke[Qe])
          }), (0, ne.jsx)("div", {
            className: "PluginCardDescription",
            children: Ye(ie[Qe])
          })]
        }), (0, ne.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Ye(re ? "general:on" : "general:off")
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
      ie = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7004: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1412),
      Re = je(1676),
      ne = je(1515);

    function Ye(ee) {
      let {
        textKey: Qe,
        allowed: je
      } = ee;
      const {
        t: le
      } = (0, ae.F)();
      return (0, ne.jsxs)("li", {
        className: Me()("PolicyListItem", je ? "Allowed" : "NotAllowed"),
        children: [(0, ne.jsx)(Re.e, {
          name: je ? "check" : "x"
        }), (0, ne.jsx)("span", {
          children: le(Qe)
        })]
      })
    }

    function re(ee) {
      let {
        allowed: Qe,
        notAllowed: je
      } = ee;
      return (0, ne.jsxs)("ul", {
        className: "PolicyList",
        children: [Qe.map((ee => (0, ne.jsx)(Ye, {
          textKey: ee,
          allowed: !0
        }, ee))), je.map((ee => (0, ne.jsx)(Ye, {
          textKey: ee,
          allowed: !1
        }, ee)))]
      })
    }
  },
  6996: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ce,
      h: () => ve
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(89),
      ne = je(3610),
      Ye = je(1412),
      re = je(6969),
      oe = je(1676),
      Ke = je(1645),
      ie = je(1768),
      Ae = je(6210),
      we = je(7004),
      fe = je(1515);

    function Ne(ee) {
      return (0, Re.createPortal)((0, fe.jsx)(Ke.d, {
        ...ee
      }), document.body)
    }
    const Pe = ne.F.map((ee => `worldBuilder:publishingPolicy_${ee}`)),
      me = Object.keys(ne.J).map((ee => `worldBuilder:publishingPolicy_${ee}`));

    function pe(ee) {
      let {
        onScrolledToEnd: Qe
      } = ee;
      const je = (0, le.useRef)(null),
        {
          after: Me
        } = (0, Ae.e)(je, "y");
      return (0, le.useEffect)((() => {
        Me || null === Qe || void 0 === Qe || Qe()
      }), [Me, Qe]), (0, fe.jsx)("div", {
        ref: je,
        className: ae()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: Me
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, fe.jsx)(we.e, {
          allowed: Pe,
          notAllowed: me
        })
      })
    }

    function ce(ee) {
      let {
        onAnswer: Qe
      } = ee;
      const [je, Me] = (0, le.useState)(!1), [ae, Re] = (0, le.useState)(!1), ne = (0, le.useCallback)((() => {
        Re(!0)
      }), []);
      return (0, fe.jsx)(Ne, {
        close: () => {
          Qe(!1)
        },
        disableExitButton: !0,
        body: (0, fe.jsxs)(Ke.i, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !je,
            onClick: () => {
              Qe(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              Qe(!1)
            }
          },
          children: [(0, fe.jsx)(pe, {
            onScrolledToEnd: ne
          }), (0, fe.jsx)(re.e, {
            className: "PublishingPolicyAgree",
            label: ae ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !ae,
            onLabelClick: () => {
              Me(!je)
            },
            children: (0, fe.jsx)(re.c, {
              checked: je,
              setChecked: Me,
              disabled: !ae
            })
          })]
        })
      })
    }

    function ve() {
      const {
        t: ee
      } = (0, Ye.F)(), [Qe, je] = (0, le.useState)(!1);
      return (0, fe.jsxs)(fe.Fragment, {
        children: [(0, fe.jsxs)(ie.$, {
          className: "PublishingPolicyLink",
          onClick: () => {
            je(!0)
          },
          children: [(0, fe.jsx)(oe.e, {
            name: "shield-halved"
          }), " ", ee("worldBuilder:publishingPolicy")]
        }), Qe && (0, fe.jsx)(Ne, {
          close: () => {
            je(!1)
          },
          body: (0, fe.jsx)(Ke.i, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, fe.jsx)(pe, {})
          })
        })]
      })
    }
  },
  6961: (ee, Qe, je) => {
    je.d(Qe, {
      m: () => KQ,
      e: () => oQ,
      i: () => rQ,
      o: () => iQ
    });
    var le = je(69),
      Me = je(1638),
      ae = je(1768),
      Re = je(2052),
      ne = je(1412),
      Ye = je(1782),
      re = je(1652),
      oe = je(1676),
      Ke = je(430),
      ie = je(1315),
      Ae = je.n(ie),
      we = je(439),
      fe = je(6265),
      Ne = je(767),
      Pe = je(6969),
      me = je(5263),
      pe = je(6985),
      ce = je(1515);

    function ve(ee) {
      let {
        icon: Qe,
        title: je,
        disabled: le,
        children: Me
      } = ee;
      return (0, ce.jsxs)("div", {
        className: Ae()("ManageCard", {
          ManageCardDisabled: le
        }),
        children: [(0, ce.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, ce.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, ce.jsx)(oe.e, {
              name: Qe
            })
          }), (0, ce.jsx)("div", {
            children: (0, ce.jsx)("h2", {
              className: "ManageCardTitle",
              children: je
            })
          })]
        }), (0, ce.jsxs)("div", {
          className: "ManageCardBody",
          children: [Me, le && (0, ce.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Se(ee) {
      let {
        label: Qe,
        caption: je,
        children: le
      } = ee;
      return (0, ce.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, ce.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Qe
        }), le, je && (0, ce.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: je
        })]
      })
    }

    function he(ee) {
      let {
        label: Qe,
        caption: je,
        disabled: le,
        children: Me
      } = ee;
      return (0, ce.jsxs)("div", {
        className: Ae()("ManageField", {
          ManageFieldDisabled: le
        }),
        children: [(0, ce.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, ce.jsx)("div", {
            className: "ManageFieldLabel",
            children: Qe
          }), (0, ce.jsx)("div", {
            className: "ManageFieldCaption",
            children: je
          })]
        }), (0, ce.jsx)("div", {
          className: "ManageFieldControl",
          children: Me
        })]
      })
    }

    function Ge(ee) {
      var Qe, je;
      let {
        schematicData: le,
        updateSchematicData: Me,
        publishFormEnabled: ae,
        formEnabled: Re
      } = ee;
      const {
        t: Ye
      } = (0, ne.F)(), re = !ae, oe = {
        tpRequests: {
          isEnabled: () => !le.disableTpRequests,
          sG: ee => Me("disableTpRequests", !ee)
        },
        spawnProtection: {
          isEnabled: () => !le.disableSpawnProtection,
          sG: ee => Me("disableSpawnProtection", !ee)
        },
        spawnReset: {
          isEnabled: () => !!le.enableSpawnReset,
          sG: ee => Me("enableSpawnReset", ee)
        },
        smpMarketplace: {
          isEnabled: () => !!le.enableSmpMarketplace,
          sG: ee => Me("enableSmpMarketplace", ee)
        },
        survivalGuns: {
          isEnabled: () => !!le.enableSurvivalGuns,
          sG: ee => Me("enableSurvivalGuns", ee)
        },
        fallDamage: {
          isEnabled: () => !le.disableFallDamage,
          sG: ee => Me("disableFallDamage", !ee)
        },
        dayNight: {
          isEnabled: () => !!le.enableDayNight,
          sG: ee => Me("enableDayNight", ee)
        }
      };
      return (0, ce.jsxs)(ce.Fragment, {
        children: [!1 === le.schematicContainsSpawnBlock && (0, ce.jsx)("div", {
          className: "ManageWarningBanner",
          children: Ye("worldBuilder:mustContainSpawnBlock")
        }), (0, ce.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, ce.jsxs)(ve, {
            icon: "globe",
            title: Ye("worldBuilder:worldRulesSection"),
            disabled: !Re,
            children: [(0, ce.jsx)(he, {
              label: Ye("classic:defaultGamemode"),
              caption: Ye("classic:defaultGamemodeDescription"),
              disabled: re,
              children: (0, ce.jsx)(me.c, {
                controlClassName: "ManageDropdown",
                options: fe.E.map((ee => ({
                  value: ee,
                  label: we.t[ee]
                }))),
                value: le.defaultGamemode,
                onChange: ee => Me("defaultGamemode", ee.value)
              })
            }), (0, ce.jsx)(he, {
              label: Ye("classic:voidDeathHeight"),
              caption: Ye("classic:voidDeathHeightDescription"),
              disabled: re,
              children: (0, ce.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ce.jsx)("input", {
                  type: "number",
                  max: Ne.J,
                  value: null !== (Qe = le.voidDeathHeight) && void 0 !== Qe ? Qe : "",
                  onChange: ee => {
                    const Qe = parseInt(ee.target.value);
                    Me("voidDeathHeight", Qe)
                  }
                }), (0, ce.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Ye("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ce.jsx)(he, {
              label: Ye("classic:worldBorder"),
              caption: Ye("classic:worldBorderDescription"),
              disabled: re,
              children: (0, ce.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ce.jsx)("input", {
                  type: "number",
                  min: Ne.Q,
                  max: Ne.M,
                  placeholder: Ye("worldBuilder:noWorldBorderLimit"),
                  value: null !== (je = le.worldBorder) && void 0 !== je ? je : "",
                  onChange: ee => {
                    const Qe = parseInt(ee.target.value);
                    Me("worldBorder", isNaN(Qe) ? null : Qe)
                  }
                }), (0, ce.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Ye("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ce.jsx)(he, {
              label: Ye("classic:disableMobs"),
              caption: Ye("classic:disableMobsDescription"),
              disabled: re,
              children: (0, ce.jsx)(Pe.i, {
                checked: le.disableMobs,
                setChecked: ee => Me("disableMobs", ee),
                disabled: re
              })
            })]
          }), (0, ce.jsxs)(ve, {
            icon: "user-group",
            title: Ye("worldBuilder:playerAndLobbySection"),
            disabled: !Re,
            children: [(0, ce.jsx)(he, {
              label: Ye("classic:disableKeepInventory"),
              caption: Ye("classic:disableKeepInventoryDescription"),
              disabled: re,
              children: (0, ce.jsx)(Pe.i, {
                checked: le.disableKeepInventory,
                setChecked: ee => Me("disableKeepInventory", ee),
                disabled: re
              })
            }), (0, ce.jsx)(he, {
              label: Ye("classic:persistInventory"),
              caption: Ye("classic:persistInventoryDescription"),
              disabled: re,
              children: (0, ce.jsx)(me.c, {
                controlClassName: "ManageDropdown",
                options: fe.l.map((ee => ({
                  value: ee,
                  label: we.i[ee]
                }))),
                value: le.persistInventory,
                onChange: ee => Me("persistInventory", ee.value)
              })
            }), (0, ce.jsx)(he, {
              label: Ye("classic:persistWorld"),
              caption: Ye("classic:persistWorldDescription"),
              disabled: re,
              children: (0, ce.jsx)(Pe.i, {
                checked: le.persistWorld,
                setChecked: ee => Me("persistWorld", ee),
                disabled: re
              })
            }), (0, ce.jsx)(he, {
              label: Ye("classic:disableLobbySpawn"),
              caption: Ye("classic:disableLobbySpawnDescription"),
              disabled: re,
              children: (0, ce.jsx)(Pe.i, {
                checked: le.disableLobbySpawn,
                setChecked: ee => Me("disableLobbySpawn", ee),
                disabled: re
              })
            }), (0, ce.jsx)(he, {
              label: Ye("classic:hideLobbyCode"),
              caption: Ye("classic:hideLobbyCodeDescription"),
              disabled: re,
              children: (0, ce.jsx)(Pe.i, {
                checked: le.hideLobbyCode,
                setChecked: ee => Me("hideLobbyCode", ee),
                disabled: re
              })
            })]
          })]
        }), (0, ce.jsx)(ve, {
          icon: "layer-group",
          title: Ye("worldBuilder:pluginsSection"),
          disabled: !Re,
          children: (0, ce.jsx)(pe.c, {
            callbacks: oe,
            disabled: re,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var Fe = je(6994),
      ge = je(1923),
      te = je(1837),
      Be = je(2703),
      ze = je(1333),
      Le = je(6941),
      Te = je(7017),
      Ue = je(1777),
      qe = je(7009),
      Je = je(7004);
    const We = 50,
      Ce = .3;
    async function ye(ee) {
      const Qe = await
      function(ee) {
        return new Promise(((Qe, je) => {
          const le = new FileReader;
          le.onload = () => Qe(le.result), le.onerror = je, le.readAsDataURL(ee)
        }))
      }(ee), je = await
      function(ee) {
        return new Promise(((Qe, je) => {
          const le = new Image;
          le.onload = () => Qe(le), le.onerror = () => je(new Error("Failed to load image")), le.src = ee
        }))
      }(Qe);
      if (je.naturalHeight > je.naturalWidth) throw new Ie;
      const le = 1024 * We,
        {
          dataUrl: Me,
          finalQuality: ae
        } = function(ee, Qe) {
          const je = document.createElement("canvas");
          je.width = ee.naturalWidth, je.height = ee.naturalHeight, je.getContext("2d").drawImage(ee, 0, 0);
          let le = .92,
            Me = je.toDataURL("image/jpeg", le);
          for (; .75 * Me.length > Qe && le > .05;) le -= .05, Me = je.toDataURL("image/jpeg", le);
          return {
            dataUrl: Me,
            finalQuality: le
          }
        }(je, le);
      if (Math.ceil(.75 * Me.length) > le) throw new He;
      return {
        base64Jpg: Me,
        heavilyCompressed: ae < Ce
      }
    }
    class Ie extends Error {}
    class He extends Error {}

    function se(ee) {
      var Qe;
      let {
        schematicId: je,
        hasReadUploadPolicy: Me,
        onPolicyValidationError: Ye,
        onThumbnailReady: re
      } = ee;
      const {
        t: ie
      } = (0, ne.F)(), [we, fe] = (0, le.useState)(null), [Ne, Pe] = (0, le.useState)(""), [me, pe] = (0, le.useState)(""), [ve, Se] = (0, le.useState)(!0), [he, Ge] = (0, le.useState)(!1), Fe = (0, le.useRef)(!1), [ge, te] = (0, le.useState)(null), [Be, ze] = (0, le.useState)(!1), [Le, Ue] = (0, le.useState)(!1), qe = (0, le.useRef)(0), {
        getRootProps: Je,
        getInputProps: We,
        isDragActive: Ce
      } = (0, Te.b)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async ee => {
          if (0 === ee.length) return;
          const Qe = ee[0],
            je = ++qe.current;
          te(null), ze(!1), fe(null), Pe(Qe.name);
          try {
            const ee = await ye(Qe);
            if (je !== qe.current) return;
            fe(ee), ze(ee.heavilyCompressed)
          } catch (le) {
            if (je !== qe.current) return;
            te(ie(le instanceof Ie ? "thumbnail:portraitImagesNotAllowed" : le instanceof He ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), se = Ne.length <= 30 ? Ne : `${Ne.slice(0,27)}...`, be = null !== (Qe = null === we || void 0 === we ? void 0 : we.base64Jpg) && void 0 !== Qe ? Qe : null, de = me.trim(), ke = de.length >= Ke.p && de.length <= Ke.l, Oe = Le && !we && !ge, Xe = Le && !ke;
      return (0, ce.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, ce.jsxs)("div", {
          ...Je({
            className: Ae()("ThumbnailUploadDropzone", {
              ActiveDrag: Ce,
              ValidationError: Oe
            })
          }),
          children: [(0, ce.jsx)("input", {
            ...We()
          }), !Ce && be ? (0, ce.jsxs)(ce.Fragment, {
            children: [(0, ce.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, ce.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, ce.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, ce.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, ce.jsx)("img", {
                    src: be,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, ce.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, ce.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, ce.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, ce.jsx)("img", {
                    src: be,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, ce.jsxs)("div", {
              children: [(0, ce.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: se
              }), (0, ce.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: ie("thumbnail:preview")
              })]
            })]
          }) : (0, ce.jsxs)(ce.Fragment, {
            children: [(0, ce.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, ce.jsx)(oe.e, {
                name: "image"
              })
            }), (0, ce.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: ie("thumbnail:dragImageHere")
            })]
          })]
        }), Oe && (0, ce.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ie("thumbnail:imageRequired")
        }), (0, ce.jsx)(Re.b, {
          className: Ae()("ThumbnailUploadNameInput", {
            ValidationError: Xe
          }),
          placeholderText: ie("thumbnail:thumbnailName"),
          defaultValue: me,
          onValueChange: ee => {
            pe(ee)
          },
          maxLength: Ke.l
        }), Xe && (0, ce.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ie("thumbnail:nameRequired", {
            min: Ke.p,
            max: Ke.l
          })
        }), (0, ce.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, ce.jsx)("input", {
            type: "checkbox",
            checked: ve,
            onChange: ee => {
              Se(ee.target.checked)
            }
          }), ie("thumbnail:setAsThumbnailOnceApproved")]
        }), Be && (0, ce.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: ie("thumbnail:heavyCompressionWarning")
        }), ge && (0, ce.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ge
        }), (0, ce.jsx)(ae.t, {
          disabled: he,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (Ue(!0), !Fe.current && we && ke && Me) {
              Fe.current = !0, Ge(!0), te(null);
              try {
                await re(we.base64Jpg, de, ve ? je : null)
              } catch (ee) {
                te(ee.errorMessageForUser ? ie(ee.errorMessageForUser, ee.errorMessageTranslationParams) : ie("thumbnail:failedToUploadImage"))
              } finally {
                Fe.current = !1, Ge(!1)
              }
            } else Me || Ye()
          },
          children: ie(he ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const be = 2e3;

    function de(ee) {
      let {
        schematicId: Qe,
        ownedThumbnailCount: je,
        onClose: Me,
        onThumbnailReady: ae
      } = ee;
      const {
        t: Re
      } = (0, ne.F)(), {
        userContext: re
      } = (0, ze.c)(), [ie, we] = (0, le.useState)(!1), [fe, Ne] = (0, le.useState)(!1), [Pe, me] = (0, le.useState)(!1), pe = (0, le.useRef)(), {
        loading: ve,
        eligibility: Se
      } = (0, qe.d)(), he = (0, qe.g)();
      (0, le.useEffect)((() => () => {
        clearTimeout(pe.current)
      }), []);
      const Ge = [];
      re.isLoggedIn() || Ge.push(Re("thumbnail:mustBeLoggedInToUpload")), je >= Ke.X && Ge.push(Re("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Ke.X
      }));
      const Fe = null === Se || void 0 === Se ? void 0 : Se.thumbnailUploadWait;
      if (Fe && Ge.push(he("accountAge" === Fe.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Fe.until)), !ie && Ge.length > 0) return (0, ce.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, ce.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Re("thumbnail:cannotUploadThumbnail")
        }), Ge.map((ee => (0, ce.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, ce.jsx)(oe.e, {
            name: "triangle-exclamation"
          }), (0, ce.jsx)("span", {
            children: ee
          })]
        }, ee)))]
      });
      if (ve) return (0, ce.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, ce.jsx)(Ye.d, {})
      });
      return (0, ce.jsxs)("div", {
        className: Ae()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: ie
        }),
        children: [ie && (0, ce.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, ce.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, ce.jsx)(oe.e, {
              name: "check"
            }), (0, ce.jsx)(Ue.c, {})]
          }), (0, ce.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: Re("thumbnail:thumbnailUploaded")
          })]
        }), (0, ce.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Re("thumbnail:uploadThumbnail")
        }), (0, ce.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, ce.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, ce.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: Re("thumbnail:chooseImage", {
                maxSizeKb: We
              })
            }), (0, ce.jsx)(se, {
              schematicId: Qe,
              hasReadUploadPolicy: fe,
              onPolicyValidationError: () => {
                me(!0)
              },
              onThumbnailReady: async (ee, Qe, je) => {
                await ae(ee, Qe, je), we(!0), pe.current = setTimeout(Me, be)
              }
            })]
          }), (0, ce.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, ce.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: Re("thumbnail:uploadPolicy")
            }), (0, ce.jsx)(Je.e, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, ce.jsxs)("label", {
              className: Ae()("ThumbnailUploadCheckbox Policy", {
                ValidationError: Pe && !fe
              }),
              children: [(0, ce.jsx)("input", {
                type: "checkbox",
                checked: fe,
                onChange: ee => {
                  Ne(ee.target.checked)
                }
              }), Re("thumbnail:agreeToUploadPolicy")]
            }), Pe && !fe && (0, ce.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: Re("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function ke(ee) {
      let {
        imageUrl: Qe,
        thumbnailName: je,
        onClose: le
      } = ee;
      const {
        t: Me
      } = (0, ne.F)();
      return (0, ce.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, ce.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: Me("thumbnail:deleteThumbnail")
        }), (0, ce.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Qe && (0, ce.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Qe,
            alt: je
          }), (0, ce.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: je
          })]
        }), (0, ce.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Me("thumbnail:deleteThumbnailConfirmation")
        }), (0, ce.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, ce.jsxs)(ae.T, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => le(!0),
            children: [(0, ce.jsx)(oe.e, {
              name: "trash-can"
            }), " ", Me("general:delete")]
          }), (0, ce.jsx)(ae.m, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => le(!1),
            children: Me("general:cancel")
          })]
        })]
      })
    }
    var Oe = je(151);
    const Xe = ["thumbnail:policyFollowGuidelines"],
      xe = {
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
          policyRows: Xe,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Xe,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Xe,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Ee(ee) {
      let {
        rejectedThumbnails: Qe,
        isAcknowledging: je,
        onAcknowledge: le
      } = ee;
      const {
        t: Me
      } = (0, ne.F)();
      return (0, ce.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, ce.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Me("thumbnail:rejectedByModerators")
        }), Qe.map((ee => (0, ce.jsx)(Ve, {
          rejected: ee
        }, ee.thumbnail.id))), (0, ce.jsx)(ae.t, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: le,
          disabled: je,
          children: je ? (0, ce.jsx)(Ye.d, {}) : Me("thumbnail:gotIt")
        })]
      })
    }

    function Ve(ee) {
      var Qe;
      let {
        rejected: {
          thumbnail: je,
          rejection: le
        }
      } = ee;
      const {
        t: Me
      } = (0, ne.F)(), ae = null !== (Qe = (0, Oe.c)(xe, le.policyId)) && void 0 !== Qe ? Qe : xe["custom-game-bad-thumbnail"], Re = new Date(le.at).toLocaleDateString();
      return (0, ce.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, ce.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== je.preview && (0, ce.jsx)("img", {
            src: je.preview,
            alt: je.name
          }), null === je.preview && (0, ce.jsx)(oe.e, {
            name: "image-slash"
          })]
        }), (0, ce.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, ce.jsx)("div", {
            className: "RejectedThumbnailName",
            children: je.name
          }), (0, ce.jsx)("div", {
            children: null !== le.gameName ? Me("thumbnail:rejectedGameAndDate", {
              game: le.gameName,
              date: Re
            }) : Re
          }), null !== le.reason && (0, ce.jsx)("div", {
            children: Me("creatorModeration:moderatorNote", {
              reason: le.reason
            })
          }), ae.policyRows.length > 0 && (0, ce.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: ae.policyRows.map((ee => (0, ce.jsxs)("li", {
              children: [(0, ce.jsx)(oe.e, {
                name: "x"
              }), (0, ce.jsx)("span", {
                children: Me(ee)
              })]
            }, ee)))
          }), (0, ce.jsxs)("div", {
            children: [null !== ae.example && null === le.reason && `${Me(ae.example)} `, Me(ae.fix)]
          })]
        })]
      })
    }
    var ue = je(1426);

    function Ze(ee) {
      return null !== ee.preview ? ee.preview : ee.approved ? `${ue.clientSideServerUrls.s3Url}/${(0,ge.f)(ee.id)}` : null
    }

    function De(ee) {
      return null !== ee.pendingKey ? {
        pendingKey: ee.pendingKey
      } : {
        thumbnailId: ee.id
      }
    }

    function eQ(ee) {
      var Qe, je;
      let {
        schematicData: Re,
        updateSchematicData: re,
        publishFormEnabled: Ke,
        onClose: ie
      } = ee;
      const {
        t: we
      } = (0, ne.F)(), {
        userContext: fe,
        isUserContextUpdating: Ne
      } = (0, ze.c)(), Pe = (0, Be.b)(), [me, pe] = (0, le.useState)([]), [ve, Se] = (0, le.useState)([]), [he, Ge] = (0, le.useState)(!0), [Fe, ge] = (0, le.useState)(!1), [Te, Ue] = (0, le.useState)(null !== (Qe = Re.customThumbnailId) && void 0 !== Qe ? Qe : null), [qe, Je] = (0, le.useState)(null), We = (0, le.useRef)(null !== (je = Re.customThumbnailId) && void 0 !== je ? je : null), Ce = (0, le.useRef)(0), ye = (0, le.useRef)(null), Ie = (0, le.useRef)(null), He = (0, le.useRef)(null), se = (0, le.useRef)(!1);

      function be(ee, Qe) {
        He.current && (clearTimeout(He.current), He.current = null), Je(ee), null !== ee && Qe && (He.current = setTimeout((() => {
          Je(null), He.current = null
        }), 5e3))
      }(0, le.useEffect)((() => () => {
        clearTimeout(Ie.current), clearTimeout(He.current)
      }), []);
      const Oe = (0, le.useCallback)((() => {
        Ge(!0), te.b.getOwnedThumbnails(fe).then((ee => {
          const Qe = [],
            je = [];
          for (const le of ee.thumbnails) le.rejection ? Qe.push({
            thumbnail: le,
            rejection: le.rejection
          }) : je.push(le);
          Qe.sort(((ee, Qe) => Qe.rejection.at - ee.rejection.at)), je.sort(((ee, Qe) => {
            const je = ee.approved ? 1 : 0,
              le = (Qe.approved ? 1 : 0) - je;
            return 0 !== le ? le : Qe.lastUpdatedAt - ee.lastUpdatedAt
          })), Se(Qe), pe(je)
        })).catch((ee => {
          console.error("Failed to fetch thumbnails:", ee)
        })).finally((() => {
          Ge(!1)
        }))
      }), [fe]);
      async function Xe(ee, Qe, je) {
        return te.b.uploadSchematicThumbnail(fe, ee, Qe, je).then((() => {
          be({
            text: we("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Oe()
        }))
      }

      function xe() {
        Ce.current = Date.now(), Ie.current = null;
        const ee = ye.current;
        ye.current = null, be({
          text: we("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), te.b.setSchematicThumbnail(fe, Re.schematicId, ee).then((() => {
          Pe.current && (be({
            text: we("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), We.current = ee, re("customThumbnailId", ee), re("customThumbnailBlurhash", void 0), re("customThumbnailVariants", void 0))
        })).catch((ee => {
          Pe.current && (be({
            text: ee.errorMessageForUser ? we(ee.errorMessageForUser, ee.errorMessageTranslationParams) : we("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Ue(We.current))
        }))
      }

      function Ve(ee) {
        Ue(ee), ye.current = ee;
        const Qe = Date.now() - Ce.current;
        Qe >= 1e3 ? xe() : (be({
          text: we("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Ie.current || (Ie.current = setTimeout((() => {
          xe()
        }), 1e3 - Qe)))
      }
      return (0, le.useEffect)((() => {
        !1 === Ne && Oe()
      }), [Ne, Oe]), (0, ce.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, ce.jsxs)("div", {
          className: "SectionTitle",
          children: [we("thumbnail:gameThumbnail"), qe && (0, ce.jsx)("span", {
            className: Ae()("ThumbnailActionMsg", `ThumbnailActionMsg--${qe.type}`),
            children: qe.text
          })]
        }), (0, ce.jsxs)("div", {
          className: "SectionBody",
          children: [ve.length > 0 && (0, ce.jsx)(Ee, {
            rejectedThumbnails: ve,
            isAcknowledging: Fe,
            onAcknowledge: async function() {
              ge(!0);
              const ee = await Promise.allSettled(ve.map((ee => {
                let {
                  thumbnail: Qe
                } = ee;
                return te.b.deleteSchematicThumbnail(fe, De(Qe))
              })));
              if (!Pe.current) return;
              ge(!1);
              const Qe = ee.filter((ee => "rejected" === ee.status));
              Qe.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Qe), be({
                text: we("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Oe()
            }
          }), (0, ce.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, ce.jsxs)("div", {
              className: Ae()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Te
              }),
              onClick: () => Ve(null),
              children: [(0, ce.jsx)(Le.b, {
                game: {
                  schematicId: Re.schematicId,
                  imageBlurhash: Re.imageBlurhash
                }
              }), (0, ce.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: we("general:default")
              })]
            }), he && (0, ce.jsx)(Ye.d, {}), me.map((ee => {
              var Qe;
              const je = Ze(ee);
              return (0, ce.jsxs)("div", {
                className: Ae()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ee.approved && Te === ee.id,
                  ThumbnailGridItemPending: !ee.approved
                }),
                onClick: () => {
                  ee.approved && Ve(ee.id)
                },
                children: [null !== je && (0, ce.jsx)("img", {
                  src: je,
                  alt: ee.name
                }), (0, ce.jsx)(ae.T, {
                  className: "ThumbnailDeleteButton",
                  onClick: Qe => async function(ee, Qe) {
                    ee.stopPropagation();
                    const je = await Me.NotificationProvider.showCustomPopup({
                        body: ee => (0, ce.jsx)(ke, {
                          imageUrl: Ze(Qe),
                          thumbnailName: Qe.name,
                          onClose: Qe => {
                            Qe && (se.current = !0), ee()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: ie
                      }).getResult(),
                      le = se.current;
                    se.current = !1, le && !0 === je && (Pe.current && be({
                      text: we("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), te.b.deleteSchematicThumbnail(fe, De(Qe)).then((() => {
                      Pe.current && (be({
                        text: we("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Qe.id && We.current === Qe.id && Ve(null), Oe())
                    })).catch((ee => {
                      Pe.current && be({
                        text: ee.errorMessageForUser ? we(ee.errorMessageForUser, ee.errorMessageTranslationParams) : we("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Qe, ee),
                  children: (0, ce.jsx)(oe.e, {
                    name: "trash-can"
                  })
                }), ee.approved && (0, ce.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ee.name
                }), !ee.approved && (0, ce.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, ce.jsx)(oe.e, {
                    name: "hourglass-clock"
                  })
                }), !ee.approved && (0, ce.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ee.name, (0, ce.jsx)("br", {}), we("thumbnail:pendingApproval")]
                })]
              }, null !== (Qe = ee.id) && void 0 !== Qe ? Qe : ee.pendingKey)
            })), (0, ce.jsxs)("div", {
              className: Ae()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Ke
              }),
              onClick: () => {
                Ke && function(ee) {
                  let {
                    schematicId: Qe,
                    ownedThumbnailCount: je,
                    onThumbnailReady: le,
                    onClose: ae
                  } = ee;
                  Me.NotificationProvider.showCustomPopup({
                    body: ee => (0, ce.jsx)(de, {
                      schematicId: Qe,
                      ownedThumbnailCount: je,
                      onClose: ee,
                      onThumbnailReady: le
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: ae,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Re.schematicId,
                  ownedThumbnailCount: me.length,
                  onThumbnailReady: Xe,
                  onClose: ie
                })
              },
              children: [(0, ce.jsx)(oe.e, {
                name: "plus"
              }), (0, ce.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: we("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var QQ = je(2740),
      jQ = je(7041),
      lQ = je(7044),
      MQ = je(7084);

    function aQ(ee) {
      let {
        schematicData: Qe,
        setTexturePack: je,
        initializeTexturePack: Me,
        publishFormEnabled: ae
      } = ee;
      const {
        t: Re
      } = (0, ne.F)(), [Ye, re] = (0, le.useState)(null), [oe, Ke] = (0, le.useState)(null), [ie, we] = (0, le.useState)(!1), fe = (0, Be.b)(), Ne = ae && !ie, Pe = Qe.customTexturePackKey;

      function me(ee) {
        var Qe;
        re(ee.metaData.id), Ke(null !== (Qe = ee.metaData.fromFolderName) && void 0 !== Qe ? Qe : null), (ee.metaData.id !== QQ.o.CUSTOM || ee.metaData.fromFolderName) && je(ee)
      }
      return (0, le.useEffect)((() => {
        Pe && (we(!0), (0, jQ.e)(Pe).then((ee => {
          var Qe;
          fe.current && (ee ? (re(ee.metaData.id), Ke(null !== (Qe = ee.metaData.fromFolderName) && void 0 !== Qe ? Qe : null), Me(ee)) : console.error(`No texture pack at ${Pe}`))
        })).catch((ee => {
          console.error("Error fetching texture pack: ", ee)
        })).finally((() => {
          we(!1)
        })))
      }), [Pe, Me, fe]), (0, ce.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, ce.jsx)("div", {
          className: "SectionTitle",
          children: Re("customTexturePack:customTexturePack")
        }), (0, ce.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, ce.jsx)("div", {
            className: Ae()("TexturePack", {
              Selected: null === Ye && !ie,
              Disabled: !Ne
            }),
            onClick: () => {
              Ne && (re(null), je(null), Ke(null))
            },
            children: (0, ce.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(QQ.o).map((ee => (0, ce.jsx)(lQ.g, {
            id: ee,
            isSelected: ee === Ye,
            setSelected: me,
            disabled: !Ne
          }, ee)))]
        }), Ye === QQ.o.CUSTOM && (0, ce.jsx)(MQ.c, {
          folderName: oe,
          onTexturePackUpdated: me,
          disabled: !Ne,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var RQ = je(7110);

    function nQ(ee) {
      var Qe;
      let {
        gameCategory: je,
        setGameCategory: le,
        disabled: Me
      } = ee;
      const Re = null !== (Qe = (0, we.tb)(je)) && void 0 !== Qe ? Qe : "other";
      return (0, ce.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, ce.jsx)(Pe.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Me,
          children: (0, ce.jsx)(me.c, {
            options: we.ib.map((ee => ({
              value: ee,
              label: we.fb[ee]
            }))),
            value: Re,
            onChange: ee => {
              ee.value !== Re && le(we.$[ee.value][0])
            }
          })
        }), (0, ce.jsx)(Pe.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Me,
          children: (0, ce.jsx)("div", {
            className: "GameCategoryOptions",
            children: we.$[Re].map((ee => (0, ce.jsx)(ae.$, {
              active: ee === je,
              onClick: () => {
                le(ee)
              },
              children: (0, we.qb)(ee)
            }, ee)))
          })
        })]
      })
    }
    var YQ = je(6996);

    function rQ(ee) {
      let {
        editor: Qe,
        onClose: je
      } = ee;
      const {
        t: le
      } = (0, ne.F)(), {
        schematicData: Me,
        updateSchematicData: ae,
        publishFormEnabled: Ye,
        formEnabled: re
      } = Qe;
      return (0, ce.jsxs)(ce.Fragment, {
        children: [(0, ce.jsxs)(ve, {
          icon: "pen-to-square",
          title: le("worldBuilder:basicsSection"),
          disabled: !re,
          children: [(0, ce.jsx)(Se, {
            label: le("general:name"),
            caption: le("worldBuilder:schematicNameTagsHint"),
            children: (0, ce.jsx)(Re.b, {
              className: "SchematicPageName",
              defaultValue: Me.name,
              onValueChange: ee => ae("name", ee),
              placeholderText: le("worldBuilder:schematicNamePlaceholder"),
              maxLength: Ke.qb
            })
          }), (0, ce.jsx)(Se, {
            label: le("general:description"),
            children: (0, ce.jsx)(Re.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Me.description,
              onValueChange: ee => ae("description", ee),
              placeholderText: le("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Ke.ob
            })
          }), (0, ce.jsx)(nQ, {
            gameCategory: Me.gameCategory,
            setGameCategory: ee => ae("gameCategory", ee),
            disabled: !Ye
          }), !0 === Me.gamePublished && (0, ce.jsx)(eQ, {
            schematicData: Me,
            updateSchematicData: ae,
            publishFormEnabled: Ye,
            onClose: function() {
              null === je || void 0 === je || je()
            }
          }), (0, ce.jsx)(YQ.h, {})]
        }), (0, ce.jsx)(Ge, {
          schematicData: Me,
          updateSchematicData: ae,
          publishFormEnabled: Ye,
          formEnabled: re
        }), !0 === Me.gamePublished && (0, ce.jsx)(ve, {
          icon: "palette",
          title: le("worldBuilder:texturePackSection"),
          disabled: !re,
          children: (0, ce.jsx)(aQ, {
            schematicData: Me,
            setTexturePack: Qe.setTexturePack,
            initializeTexturePack: Qe.initializeTexturePack,
            publishFormEnabled: Ye
          })
        })]
      })
    }

    function oQ(ee) {
      let {
        editor: Qe
      } = ee;
      const {
        t: je
      } = (0, ne.F)(), {
        schematicData: le,
        formEnabled: Me,
        hasUnsavedChanges: Re,
        publishSuspendedUntil: Ke
      } = Qe, ie = (0, qe.i)(), Ae = !0 === le.gamePublished ? Ke : null, we = Me && Re && null === Ae;
      return (0, ce.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Ae && (0, ce.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: ie(Ae)
        }), Me && Re && null === Ae && (0, ce.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, ce.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), je("worldBuilder:unsavedChanges")]
        }), (0, ce.jsx)(re.g, {
          tooltipInner: (0, ce.jsx)("div", {
            className: "SaveButtonTooltip",
            children: je(Me && !Re ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, ce.jsxs)(ae.i, {
            className: "SaveChangesButton",
            onClick: () => Qe.saveSchematic(le.gamePublished),
            disabled: !we,
            children: [(0, ce.jsxs)("span", {
              className: Me ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, ce.jsx)(oe.e, {
                name: "wrench"
              }), " ", je("worldBuilder:saveChanges")]
            }), !Me && (0, ce.jsx)(Ye.d, {})]
          })
        })]
      })
    }

    function KQ(ee) {
      let {
        schematic: Qe,
        onSchematicUpdate: je,
        onClose: Me,
        inSourceWorld: Re,
        presetGameCategory: Ye
      } = ee;
      const {
        t: re
      } = (0, ne.F)();

      function oe() {
        null === Me || void 0 === Me || Me()
      }
      const Ke = (0, RQ.c)(Qe, {
        onNavigateAway: oe,
        inSourceWorld: Re,
        presetGameCategory: Ye
      });
      return (0, le.useEffect)((() => {
        null === je || void 0 === je || je(Ke.schematicData)
      }), [Ke.schematicData, je]), (0, ce.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, ce.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, ce.jsx)(ae.e, {
            onClick: oe,
            children: re("worldBuilder:back")
          }), (0, ce.jsx)(ve, {
            icon: "rocket-launch",
            title: re("worldBuilder:actionsSection"),
            disabled: !Ke.formEnabled,
            children: (0, ce.jsx)(Fe.d, {
              editor: Ke
            })
          }), (0, ce.jsx)(rQ, {
            editor: Ke,
            onClose: oe
          })]
        }), (0, ce.jsx)(oQ, {
          editor: Ke
        })]
      })
    }

    function iQ(ee) {
      let {
        schematic: Qe,
        onSchematicUpdate: je,
        onClose: le,
        inSourceWorld: ae,
        presetGameCategory: Re
      } = ee;
      Me.NotificationProvider.showCustomPopup({
        body: ee => (0, ce.jsx)(KQ, {
          schematic: Qe,
          onSchematicUpdate: je,
          onClose: ee,
          inSourceWorld: ae,
          presetGameCategory: Re
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: le,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6994: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ae
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1412),
      Re = je(1676),
      ne = je(1768),
      Ye = je(1652),
      re = je(1782),
      oe = je(6996),
      Ke = je(7009),
      ie = je(1515);

    function Ae(ee) {
      let {
        editor: Qe,
        className: je,
        publishRefusal: le = null
      } = ee;
      const {
        t: Ae
      } = (0, ae.F)(), {
        schematicData: we,
        formEnabled: fe,
        publishFormEnabled: Ne,
        publishSuspendedUntil: Pe
      } = Qe, me = !fe || !Ne, pe = (0, Ke.i)();
      return (0, ie.jsxs)("div", {
        className: Me()("PublishButtonContainer", je),
        children: [Qe.canEditSourceWorld && (0, ie.jsxs)(ne.i, {
          onClick: Qe.editSourceWorld,
          disabled: !fe,
          children: [(0, ie.jsx)(Re.e, {
            name: "edit"
          }), " ", Ae("worldBuilder:editSourceWorld")]
        }), !we.gamePublished && (0, ie.jsx)(Ye.g, {
          tooltipInner: (0, ie.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== le && void 0 !== le ? le : Ae("worldBuilder:publishAsGameDescription")
          }),
          children: (0, ie.jsxs)(ne.t, {
            onClick: () => Qe.saveSchematic(!0),
            disabled: me || null !== le || null !== Pe,
            children: [(0, ie.jsx)(Re.e, {
              name: "rocket-launch"
            }), " ", Ae("worldBuilder:publishAsGame"), " ", (0, ie.jsx)(Re.e, {
              name: "info-circle"
            })]
          })
        }), !0 === we.gamePublished && (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsx)(Ye.g, {
            tooltipInner: (0, ie.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Ae("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, ie.jsxs)(ne.T, {
              onClick: Qe.unpublishSchematic,
              disabled: me,
              children: [(0, ie.jsx)(Re.e, {
                name: "rocket-launch"
              }), " ", Ae("worldBuilder:unpublishAsGame"), " ", (0, ie.jsx)(Re.e, {
                name: "info-circle"
              })]
            })
          }), (0, ie.jsxs)(ne.i, {
            onClick: Qe.playGame,
            disabled: me,
            children: [(0, ie.jsx)(Re.e, {
              name: "joystick"
            }), " ", Ae("general:playGame")]
          })]
        }), !fe && (0, ie.jsx)(re.d, {
          loaderType: "Secondary"
        }), !we.gamePublished && null !== Pe && (0, ie.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: pe(Pe)
        }), Qe.askingPublishingPolicy && (0, ie.jsx)(oe.e, {
          onAnswer: Qe.answerPublishingPolicy
        })]
      })
    }
  },
  7041: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      i: () => ae
    });
    var le = je(1426),
      Me = je(1837);
    async function ae(ee, Qe) {
      try {
        return await Me.b.getGame(ee, Qe, !0)
      } catch (je) {
        if ((0, Me.d)(je)) throw je;
        return console.error("Failed to get game, asking again", je), await Me.b.getGame(ee, Qe, !0)
      }
    }
    async function Re(ee) {
      const Qe = await fetch(`${le.clientSideServerUrls.s3Url}/${ee}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Qe.status || 403 === Qe.status) return null;
      if (!Qe.ok) throw new Error(`Failed to download the texture pack (${Qe.status})`);
      return await Qe.json()
    }
  },
  7009: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => Ye,
      i: () => re
    });
    var le = je(69),
      Me = je(1837),
      ae = je(1412),
      Re = je(1333);

    function ne() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Qe
      } = (0, Re.c)(), [je, ae] = (0, le.useState)((() => ({
        loading: ee && Qe.isLoggedIn(),
        eligibility: null
      })));
      if ((0, le.useEffect)((() => {
          if (!ee || !Qe.isLoggedIn()) return void ae({
            loading: !1,
            eligibility: null
          });
          let je = !1;
          return Me.b.getCreatorEligibility(Qe).then((ee => {
            je || ae({
              loading: !1,
              eligibility: ee
            })
          })).catch((ee => {
            console.warn("Failed to load creator eligibility", ee), je || ae({
              loading: !1,
              eligibility: null
            })
          })), () => {
            je = !0
          }
        }), [Qe, ee]), null === je.eligibility) return je;
      const ne = Date.now(),
        {
          thumbnailUploadWait: Ye,
          publishSuspendedUntil: re
        } = je.eligibility;
      return {
        loading: je.loading,
        eligibility: {
          thumbnailUploadWait: null !== Ye && Ye.until > ne ? Ye : null,
          publishSuspendedUntil: null !== re && re > ne ? re : null
        }
      }
    }

    function Ye() {
      const {
        t: ee,
        selectedLanguage: Qe
      } = (0, ae.F)();
      return (je, le) => ee(je, {
        date: (0, ae.e)(Qe.code, je, le, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function re() {
      const {
        t: ee,
        selectedLanguage: Qe
      } = (0, ae.F)();
      return je => {
        const le = "worldBuilder:publishSuspended";
        return ee(le, {
          date: (0, ae.e)(Qe.code, le, je, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7110: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => pe
    });
    var le = je(69),
      Me = je(136),
      ae = je(746),
      Re = je(713),
      ne = je(3610),
      Ye = je(1884),
      re = je(20),
      oe = je(2379),
      Ke = je(1837),
      ie = je(6225),
      Ae = je(1638),
      we = je(1987),
      fe = je(1333),
      Ne = je(1850),
      Pe = je(7009);

    function me(ee, Qe) {
      return {
        schematicId: ee.schematicId,
        name: ee.name,
        description: ee.description,
        gamePublished: Qe,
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

    function pe(ee) {
      var Qe, je;
      let {
        onNavigateAway: pe,
        inSourceWorld: ce = !1,
        canManage: ve = !0,
        presetGameCategory: Se = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: he
      } = (0, fe.c)(), Ge = (0, Ne.useNavigatePreserveSearch)(), [Fe, ge] = (0, le.useState)({
        ...ee,
        gameCategory: null !== Se && void 0 !== Se ? Se : ee.gameCategory
      }), [te, Be] = (0, le.useState)("Enter"), [ze, Le] = (0, le.useState)(void 0), [Te, Ue] = (0, le.useState)(!1), qe = (0, le.useRef)(me(ee, ee.gamePublished)), Je = (0, le.useRef)(void 0), We = "Enter" === te, Ce = null !== (Qe = null === (je = (0, Pe.d)(ve).eligibility) || void 0 === je ? void 0 : je.publishSuspendedUntil) && void 0 !== Qe ? Qe : null, ye = he.playerHasRank("developer") || he.playerHasRank("admin") || "Enter" === te && !1 !== Fe.schematicContainsSpawnBlock, Ie = void 0 !== ze && ze !== Je.current || JSON.stringify(me(Fe, Fe.gamePublished)) !== JSON.stringify(qe.current);

      function He(ee, Qe) {
        ge((je => ({
          ...je,
          [ee]: Qe
        })))
      }
      const se = (0, le.useCallback)((ee => {
        Je.current = ee, Le(ee)
      }), []);

      function be() {
        return (0, Ye.u)((0, ae.v)(Fe.schematicId), Fe)
      }

      function de(ee, Qe) {
        Be("Loading");
        const je = me(Fe, ee),
          le = ze !== Je.current ? ze : void 0;
        Ke.b.updateSchematic(he, je, le, Qe).then((Qe => {
          let {
            customTexturePackKey: le
          } = Qe;
          Be("Success"), He("customTexturePackKey", le), qe.current = je, Je.current = void 0, Le(void 0), !ee || Fe.gamePublished || pe || we.h.showGamePublished(Fe.name, be()), setTimeout((() => {
            He("gamePublished", ee), Be("Enter")
          }), 1e3)
        })).catch((ee => {
          if (ee instanceof Re.c && ee.errorMessageForUser === ne.N && void 0 === Qe) return Be("Enter"), void Ue(!0);
          var je;
          (console.error("Failed to save schematic:", ee), Be("Error"), ee instanceof Re.c && ee.errorMessageForUser) && Ae.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ee.errorMessageForUser,
            textOpts: {
              subtitle: null !== (je = ee.errorMessageTranslationParams) && void 0 !== je ? je : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            Be("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Fe,
        updateSchematicData: He,
        setTexturePack: Le,
        initializeTexturePack: se,
        updateState: te,
        formEnabled: We,
        publishFormEnabled: ye,
        hasUnsavedChanges: Ie,
        publishSuspendedUntil: Ce,
        canEditSourceWorld: !ce,
        saveSchematic: de,
        unpublishSchematic: function() {
          Ae.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ee => {
            !0 === ee && de(!1)
          }))
        },
        askingPublishingPolicy: Te,
        answerPublishingPolicy: function(ee) {
          Ue(!1), ee && de(!0, ne.R)
        },
        editSourceWorld: function() {
          Be("Loading"), ie.c.getSourceWorld(Fe.schematicId).then((ee => {
            oe.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, re.k)("other"), Ge((0, Me.b)("classic", ee)), null === pe || void 0 === pe || pe()
          })).catch((ee => {
            console.error("Failed to get source world:", ee), Be("Error"), setTimeout((() => {
              Be("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          oe.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Ge(be()), null === pe || void 0 === pe || pe()
        }
      }
    }
  },
  6976: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);