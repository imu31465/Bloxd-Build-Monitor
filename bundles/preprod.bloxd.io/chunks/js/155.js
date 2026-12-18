export const id = 155;
export const ids = [155];
export const modules = {
  8013: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re,
      e: () => xe,
      g: () => Le
    });
    var Me = Ne(1623),
      qe = (Ne(8019), Ne(1535)),
      ye = Ne(1373),
      Ye = Ne.n(ye),
      te = Ne(1847),
      le = (Ne(64), Ne(6840)),
      se = Ne(1874),
      Qe = Ne(1411);

    function xe(ee) {
      let {
        children: Pe,
        label: Ne,
        className: ye,
        circleInfoText: le,
        disabled: xe,
        onLabelClick: Re
      } = ee;
      const {
        t: Le
      } = (0, qe.D)(), me = (0, Qe.jsxs)(Me.e, {
        level: 2,
        surface: "panel",
        className: Ye()("Label", {
          ClickableLabel: void 0 !== Re
        }),
        onClick: Re,
        children: [Le(Ne), le && (0, Qe.jsx)(se.b, {
          name: "circle-info"
        })]
      });
      return (0, Qe.jsxs)("div", {
        className: Ye()("LabeledInput", {
          [ye]: ye,
          DisabledLabelInput: xe
        }),
        children: [le && (0, Qe.jsx)(te.i, {
          tooltipInner: (0, Qe.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Le(le)
          }),
          children: me
        }), !le && me, Pe]
      })
    }

    function Re(ee) {
      let {
        checked: Pe,
        setChecked: Ne,
        disabled: qe = !1,
        ariaLabel: ye
      } = ee;
      return (0, Qe.jsx)(Me.e, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": qe || void 0,
        onClick: ee => {
          qe || Ne(!Pe)
        },
        children: (0, Qe.jsx)(le.e, {
          checked: Pe,
          onChange: ee => {
            Ne(ee.target.checked)
          },
          disabled: qe,
          ariaLabel: ye
        })
      })
    }

    function Le(ee) {
      let {
        checked: Pe,
        setChecked: Ne,
        disabled: Me
      } = ee;
      return (0, Qe.jsx)("div", {
        className: Ye()("SwitchContainer", {
          SwitchContainerDisabled: Me
        }),
        onClick: () => {
          Me || Ne(!Pe)
        },
        children: (0, Qe.jsx)(le.e, {
          checked: Pe,
          onChange: ee => {
            Ne(ee.target.checked)
          },
          disabled: !!Me
        })
      })
    }
  },
  8028: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(7145),
      Ye = Ne(1535),
      te = Ne(1623),
      le = Ne(1411);
    const se = [...ye.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Qe(ee) {
      const {
        disabled: Pe,
        hideWrapper: Ne
      } = ee, {
        t: Me
      } = (0, Ye.D)(), qe = (ee.advancedMode ? se.map((Pe => [Pe, ee.callbacks[Pe]])) : ye.j.map((Pe => [Pe, ee.callbacks[Pe]]))).map((ee => {
        let [Ne, Me] = ee;
        return (0, le.jsx)(xe, {
          plugin: Ne,
          callbacks: Me,
          disabled: Pe
        }, Ne)
      }));
      return Ne ? (0, le.jsx)("div", {
        className: "PluginsGrid",
        children: qe
      }) : (0, le.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, le.jsx)("div", {
          className: "SectionTitle",
          children: Me("worldBuilder:pluginsSection")
        }), (0, le.jsx)(te.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: qe
        })]
      })
    }

    function xe(ee) {
      let {
        plugin: Pe,
        callbacks: {
          isEnabled: Ne,
          bZ: Me
        },
        disabled: ye
      } = ee;
      const {
        t: se
      } = (0, Ye.D)(), Qe = Ne();
      return (0, le.jsxs)(te.e, {
        level: 2,
        className: qe()("PluginCard", {
          PluginCardEnabled: Qe,
          PluginCardDisabledForm: ye
        }),
        "data-pad-focusable": !0,
        "aria-disabled": ye || void 0,
        onClick: () => {
          ye || Me(!Qe)
        },
        children: [(0, le.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, le.jsx)("img", {
            src: `/textures/games/classic/customGames/${Pe}.png`,
            alt: Pe
          })
        }), (0, le.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, le.jsx)("div", {
            className: "PluginCardTitle",
            children: se(Re[Pe])
          }), (0, le.jsx)("div", {
            className: "PluginCardDescription",
            children: se(Le[Pe])
          })]
        }), (0, le.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: se(Qe ? "general:on" : "general:off")
        })]
      })
    }
    const Re = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Le = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8052: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1535),
      Ye = Ne(1874),
      te = Ne(1411);

    function le(ee) {
      let {
        textKey: Pe,
        allowed: Ne
      } = ee;
      const {
        t: Me
      } = (0, ye.D)();
      return (0, te.jsxs)("li", {
        className: qe()("PolicyListItem", Ne ? "Allowed" : "NotAllowed"),
        children: [(0, te.jsx)(Ye.b, {
          name: Ne ? "check" : "x"
        }), (0, te.jsx)("span", {
          children: Me(Pe)
        })]
      })
    }

    function se(ee) {
      let {
        allowed: Pe,
        notAllowed: Ne
      } = ee;
      return (0, te.jsxs)("ul", {
        className: "PolicyList",
        children: [Pe.map((ee => (0, te.jsx)(le, {
          textKey: ee,
          allowed: !0
        }, ee))), Ne.map((ee => (0, te.jsx)(le, {
          textKey: ee,
          allowed: !1
        }, ee)))]
      })
    }
  },
  8041: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ue,
      g: () => He
    });
    var Me = Ne(64),
      qe = Ne(3971),
      ye = Ne(1535),
      Ye = Ne(8013),
      te = Ne(1874),
      le = Ne(1838),
      se = Ne(1974),
      Qe = Ne(8050),
      xe = Ne(8052),
      Re = Ne(1411);
    const Le = qe.N.map((ee => `worldBuilder:publishingPolicy_${ee}`)),
      me = Object.keys(qe.O).map((ee => `worldBuilder:publishingPolicy_${ee}`));

    function he(ee) {
      let {
        onScrolledToEnd: Pe
      } = ee;
      return (0, Re.jsx)(Qe.d, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: Pe,
        children: (0, Re.jsx)(xe.b, {
          allowed: Le,
          notAllowed: me
        })
      })
    }

    function ue(ee) {
      let {
        onAnswer: Pe
      } = ee;
      const [Ne, qe] = (0, Me.useState)(!1), [ye, te] = (0, Me.useState)(!1), se = (0, Me.useCallback)((() => {
        te(!0)
      }), []);
      return (0, Re.jsxs)(le.j, {
        close: () => {
          Pe(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !Ne,
          onClick: () => {
            Pe(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            Pe(!1)
          }
        },
        children: [(0, Re.jsx)(he, {
          onScrolledToEnd: se
        }), (0, Re.jsx)(Ye.e, {
          className: "PublishingPolicyAgree",
          label: ye ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !ye,
          onLabelClick: () => {
            qe(!Ne)
          },
          children: (0, Re.jsx)(Ye.c, {
            checked: Ne,
            setChecked: qe,
            disabled: !ye
          })
        })]
      })
    }

    function He() {
      const {
        t: ee
      } = (0, ye.D)(), [Pe, Ne] = (0, Me.useState)(!1);
      return (0, Re.jsxs)(Re.Fragment, {
        children: [(0, Re.jsxs)(se.Z, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Ne(!0)
          },
          children: [(0, Re.jsx)(te.b, {
            name: "shield-halved"
          }), " ", ee("worldBuilder:publishingPolicy")]
        }), Pe && (0, Re.jsx)(le.j, {
          close: () => {
            Ne(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, Re.jsx)(he, {})
        })]
      })
    }
  },
  8004: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => he,
      f: () => ue,
      j: () => Xe
    });
    Ne(64);
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(449),
      Ye = Ne(7145),
      te = Ne(792),
      le = Ne(8013),
      se = Ne(5255),
      Qe = Ne(1874),
      xe = Ne(1535),
      Re = Ne(8028),
      Le = Ne(1623),
      me = Ne(1411);

    function he(ee) {
      let {
        icon: Pe,
        title: Ne,
        disabled: Me,
        children: ye
      } = ee;
      return (0, me.jsxs)(Le.e, {
        level: 3,
        surface: "control",
        className: qe()("ManageCard", {
          ManageCardDisabled: Me
        }),
        children: [(0, me.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, me.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, me.jsx)(Qe.b, {
              name: Pe
            })
          }), (0, me.jsx)("div", {
            children: (0, me.jsx)("h2", {
              className: "ManageCardTitle",
              children: Ne
            })
          })]
        }), (0, me.jsxs)("div", {
          className: "ManageCardBody",
          children: [ye, Me && (0, me.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function ue(ee) {
      let {
        label: Pe,
        caption: Ne,
        problem: Me,
        children: qe
      } = ee;
      return (0, me.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== Pe && (0, me.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Pe
        }), qe, Me && (0, me.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: Me
        }), !Me && Ne && (0, me.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Ne
        })]
      })
    }

    function He(ee) {
      let {
        label: Pe,
        caption: Ne,
        disabled: Me,
        children: ye
      } = ee;
      return (0, me.jsxs)("div", {
        className: qe()("ManageField", {
          ManageFieldDisabled: Me
        }),
        children: [(0, me.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, me.jsx)("div", {
            className: "ManageFieldLabel",
            children: Pe
          }), (0, me.jsx)("div", {
            className: "ManageFieldCaption",
            children: Ne
          })]
        }), (0, me.jsx)("div", {
          className: "ManageFieldControl",
          children: ye
        })]
      })
    }

    function Xe(ee) {
      var Pe, Ne;
      let {
        schematicData: Me,
        updateSchematicData: qe,
        publishFormEnabled: Qe,
        formEnabled: Le
      } = ee;
      const {
        t: ue
      } = (0, xe.D)(), Xe = !Qe, de = {
        tpRequests: {
          isEnabled: () => !Me.disableTpRequests,
          bZ: ee => qe("disableTpRequests", !ee)
        },
        spawnProtection: {
          isEnabled: () => !Me.disableSpawnProtection,
          bZ: ee => qe("disableSpawnProtection", !ee)
        },
        spawnReset: {
          isEnabled: () => !!Me.enableSpawnReset,
          bZ: ee => qe("enableSpawnReset", ee)
        },
        smpMarketplace: {
          isEnabled: () => !!Me.enableSmpMarketplace,
          bZ: ee => qe("enableSmpMarketplace", ee)
        },
        survivalGuns: {
          isEnabled: () => !!Me.enableSurvivalGuns,
          bZ: ee => qe("enableSurvivalGuns", ee)
        },
        fallDamage: {
          isEnabled: () => !Me.disableFallDamage,
          bZ: ee => qe("disableFallDamage", !ee)
        },
        dayNight: {
          isEnabled: () => !!Me.enableDayNight,
          bZ: ee => qe("enableDayNight", ee)
        }
      };
      return (0, me.jsxs)(me.Fragment, {
        children: [!1 === Me.schematicContainsSpawnBlock && (0, me.jsx)("div", {
          className: "ManageWarningBanner",
          children: ue("worldBuilder:mustContainSpawnBlock")
        }), (0, me.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, me.jsxs)(he, {
            icon: "globe",
            title: ue("worldBuilder:worldRulesSection"),
            disabled: !Le,
            children: [(0, me.jsx)(He, {
              label: ue("classic:defaultGamemode"),
              caption: ue("classic:defaultGamemodeDescription"),
              disabled: Xe,
              children: (0, me.jsx)(se.d, {
                controlClassName: "ManageDropdown",
                options: Ye.z.map((ee => ({
                  value: ee,
                  label: ye.s[ee]
                }))),
                value: Me.defaultGamemode,
                onChange: ee => qe("defaultGamemode", ee.value)
              })
            }), (0, me.jsx)(He, {
              label: ue("classic:voidDeathHeight"),
              caption: ue("classic:voidDeathHeightDescription"),
              disabled: Xe,
              children: (0, me.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, me.jsx)("input", {
                  type: "number",
                  max: te.A,
                  value: null !== (Pe = Me.voidDeathHeight) && void 0 !== Pe ? Pe : "",
                  onChange: ee => {
                    const Pe = parseInt(ee.target.value);
                    qe("voidDeathHeight", Pe)
                  }
                }), (0, me.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: ue("worldBuilder:blocksUnit")
                })]
              })
            }), (0, me.jsx)(He, {
              label: ue("classic:worldBorder"),
              caption: ue("classic:worldBorderDescription"),
              disabled: Xe,
              children: (0, me.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, me.jsx)("input", {
                  type: "number",
                  min: te.H,
                  max: te.D,
                  placeholder: ue("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Ne = Me.worldBorder) && void 0 !== Ne ? Ne : "",
                  onChange: ee => {
                    const Pe = parseInt(ee.target.value);
                    qe("worldBorder", isNaN(Pe) ? null : Pe)
                  }
                }), (0, me.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: ue("worldBuilder:blocksUnit")
                })]
              })
            }), (0, me.jsx)(He, {
              label: ue("classic:disableMobs"),
              caption: ue("classic:disableMobsDescription"),
              disabled: Xe,
              children: (0, me.jsx)(le.g, {
                checked: Me.disableMobs,
                setChecked: ee => qe("disableMobs", ee),
                disabled: Xe
              })
            })]
          }), (0, me.jsxs)(he, {
            icon: "user-group",
            title: ue("worldBuilder:playerAndLobbySection"),
            disabled: !Le,
            children: [(0, me.jsx)(He, {
              label: ue("classic:disableKeepInventory"),
              caption: ue("classic:disableKeepInventoryDescription"),
              disabled: Xe,
              children: (0, me.jsx)(le.g, {
                checked: Me.disableKeepInventory,
                setChecked: ee => qe("disableKeepInventory", ee),
                disabled: Xe
              })
            }), (0, me.jsx)(He, {
              label: ue("classic:persistInventory"),
              caption: ue("classic:persistInventoryDescription"),
              disabled: Xe,
              children: (0, me.jsx)(se.d, {
                controlClassName: "ManageDropdown",
                options: Ye.l.map((ee => ({
                  value: ee,
                  label: ye.g[ee]
                }))),
                value: Me.persistInventory,
                onChange: ee => qe("persistInventory", ee.value)
              })
            }), (0, me.jsx)(He, {
              label: ue("classic:persistWorld"),
              caption: ue("classic:persistWorldDescription"),
              disabled: Xe,
              children: (0, me.jsx)(le.g, {
                checked: Me.persistWorld,
                setChecked: ee => qe("persistWorld", ee),
                disabled: Xe
              })
            }), (0, me.jsx)(He, {
              label: ue("classic:disableLobbySpawn"),
              caption: ue("classic:disableLobbySpawnDescription"),
              disabled: Xe,
              children: (0, me.jsx)(le.g, {
                checked: Me.disableLobbySpawn,
                setChecked: ee => qe("disableLobbySpawn", ee),
                disabled: Xe
              })
            }), (0, me.jsx)(He, {
              label: ue("classic:hideLobbyCode"),
              caption: ue("classic:hideLobbyCodeDescription"),
              disabled: Xe,
              children: (0, me.jsx)(le.g, {
                checked: Me.hideLobbyCode,
                setChecked: ee => qe("hideLobbyCode", ee),
                disabled: Xe
              })
            })]
          })]
        }), (0, me.jsx)(he, {
          icon: "layer-group",
          title: ue("worldBuilder:pluginsSection"),
          disabled: !Le,
          children: (0, me.jsx)(Re.c, {
            callbacks: de,
            disabled: Xe,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8002: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      j: () => uP,
      e: () => hP,
      f: () => mP,
      m: () => HP
    });
    var Me = Ne(64),
      qe = Ne(1834),
      ye = Ne(1974),
      Ye = Ne(2327),
      te = Ne(1535),
      le = Ne(1982),
      se = Ne(1847),
      Qe = Ne(1874),
      xe = Ne(437),
      Re = Ne(8004),
      Le = Ne(8033),
      me = Ne(1373),
      he = Ne.n(me),
      ue = Ne(2107),
      He = Ne(2006),
      Xe = Ne(3036),
      de = Ne(1458),
      Ve = Ne(7976),
      Fe = Ne(8062),
      Se = Ne(6840),
      Ze = Ne(1979),
      je = Ne(8057),
      Ke = Ne(8052),
      ze = Ne(1658),
      We = Ne(2429),
      ke = Ne(742),
      De = Ne(2275);
    const Je = 2048,
      ve = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      pe = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class Ae extends Error {}
    class ne extends Error {}
    class Ue extends Error {}
    var we = Ne(1411);
    const Ee = 50,
      Te = .3;

    function oe(ee, Pe) {
      const Ne = document.createElement("canvas"),
        {
          width: Me,
          height: qe
        } = function(ee, Pe) {
          const Ne = Math.min(1, Je / Math.max(ee, Pe));
          return {
            width: Math.max(1, Math.round(ee * Ne)),
            height: Math.max(1, Math.round(Pe * Ne))
          }
        }(ee.naturalWidth, ee.naturalHeight);
      Ne.width = Me, Ne.height = qe;
      const ye = Ne.getContext("2d");
      if (!ye) throw new Error(`No 2d context for a ${Me}x${qe} canvas`);
      ye.imageSmoothingQuality = "high", ye.drawImage(ee, 0, 0, Me, qe);
      let Ye = .92,
        te = Ne.toDataURL("image/jpeg", Ye);
      for (; .75 * te.length > Pe && Ye > .05;) Ye -= .05, te = Ne.toDataURL("image/jpeg", Ye);
      if (!te.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${Me}x${qe} canvas`);
      return {
        dataUrl: te,
        finalQuality: Ye
      }
    }
    async function ge(ee) {
      const Pe = await
      function(ee) {
        return new Promise(((Pe, Ne) => {
          const Me = new FileReader;
          Me.onload = () => Pe(Me.result), Me.onerror = () => {
            var ee;
            return Ne(null !== (ee = Me.error) && void 0 !== ee ? ee : new Error("Couldn't read the file"))
          }, Me.readAsDataURL(ee)
        }))
      }(ee), Ne = await
      function(ee) {
        return new Promise(((Pe, Ne) => {
          const Me = new Image;
          Me.onload = () => Pe(Me), Me.onerror = () => Ne(new Ue("Failed to load image")), Me.src = ee
        }))
      }(Pe);
      if (0 === Ne.naturalWidth || 0 === Ne.naturalHeight) throw new Ue(`Image has no size (${Ne.naturalWidth}x${Ne.naturalHeight})`);
      if (Ne.naturalHeight > Ne.naturalWidth) throw new Ae;
      const Me = 1024 * Ee,
        {
          dataUrl: qe,
          finalQuality: ye
        } = oe(Ne, Me);
      if (Math.ceil(.75 * qe.length) > Me) throw new ne;
      return {
        base64Jpg: qe,
        heavilyCompressed: ye < Te
      }
    }

    function Ge(ee) {
      var Pe;
      let {
        schematicId: Ne,
        hasReadUploadPolicy: qe,
        onPolicyValidationError: le,
        onThumbnailReady: se
      } = ee;
      const {
        t: Re
      } = (0, te.D)(), [Le, me] = (0, Me.useState)(null), [ue, He] = (0, Me.useState)(""), [Xe, de] = (0, Me.useState)(""), [Ve, Ze] = (0, Me.useState)(!0), [je, Ke] = (0, Me.useState)(!1), ze = (0, Me.useRef)(!1), [Je, Ee] = (0, Me.useState)(null), [Te, oe] = (0, Me.useState)(!1), [Ge, re] = (0, Me.useState)(!1), Be = (0, Me.useRef)(0), Ce = ee => (Ee(null), oe(!1), me(null), He(ee), ++Be.current), {
        getRootProps: fe,
        getInputProps: Ie,
        isDragActive: ie
      } = (0, Fe.e)({
        accept: {
          "image/*": ve
        },
        multiple: !1,
        onDropRejected: ee => {
          ee.some((ee => ee.errors.some((ee => "file-invalid-type" === ee.code)))) && (Ce(""), Ee(Re("feedback:fileTypeImages")))
        },
        onDrop: async ee => {
          if (0 === ee.length) return;
          const Pe = ee[0],
            Ne = Ce(Pe.name);
          try {
            const ee = await ge(Pe);
            if (Ne !== Be.current) return;
            me(ee), oe(ee.heavilyCompressed)
          } catch (Me) {
            if (Ne !== Be.current) return;
            const ee = function(ee, Pe) {
              if (ee instanceof Ae) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (ee instanceof ne) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (ee instanceof Ue) {
                const ee = Pe.name.toLowerCase();
                return pe.has(Pe.type) || ve.some((Pe => ee.endsWith(Pe))) ? {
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
            }(Me, Pe);
            null !== ee.reportCode && (0, We.reportClientError)("uncaught", Me, ee.reportCode), Ee(Re(ee.key, ee.params))
          }
        },
        useFsAccessApi: !1
      }), Oe = ue.length <= 30 ? ue : `${ue.slice(0,27)}...`, ce = null !== (Pe = null === Le || void 0 === Le ? void 0 : Le.base64Jpg) && void 0 !== Pe ? Pe : null, ae = Xe.trim(), be = ae.length >= xe.g && ae.length <= xe.e, eP = Ge && !Le && !Je, PP = Ge && !be;
      return (0, we.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, we.jsxs)("div", {
          ...fe({
            className: he()("ThumbnailUploadDropzone", {
              ActiveDrag: ie,
              ValidationError: eP
            })
          }),
          children: [(0, we.jsx)("input", {
            ...Ie()
          }), !ie && ce ? (0, we.jsxs)(we.Fragment, {
            children: [(0, we.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, we.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, we.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, we.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, we.jsx)("img", {
                    src: ce,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, we.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, we.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, we.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, we.jsx)("img", {
                    src: ce,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, we.jsxs)("div", {
              children: [(0, we.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Oe
              }), (0, we.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: Re("thumbnail:preview")
              })]
            })]
          }) : (0, we.jsxs)(we.Fragment, {
            children: [(0, we.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, we.jsx)(Qe.b, {
                name: "image"
              })
            }), (0, we.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: Re("thumbnail:dragImageHere")
            })]
          })]
        }), eP && (0, we.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Re("thumbnail:imageRequired")
        }), (0, we.jsx)(Ye.b, {
          className: he()("ThumbnailUploadNameInput", {
            ValidationError: PP
          }),
          placeholderText: Re("thumbnail:thumbnailName"),
          defaultValue: Xe,
          onValueChange: ee => {
            de(ee)
          },
          maxLength: xe.e
        }), PP && (0, we.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Re("thumbnail:nameRequired", {
            min: xe.g,
            max: xe.e
          })
        }), (0, we.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, we.jsx)(Se.e, {
            checked: Ve,
            onChange: ee => {
              Ze(ee.target.checked)
            }
          }), Re("thumbnail:setAsThumbnailOnceApproved")]
        }), Te && (0, we.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: Re("thumbnail:heavyCompressionWarning")
        }), Je && (0, we.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Je
        }), (0, we.jsx)(ye.m, {
          disabled: je,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (re(!0), !ze.current && Le && be && qe) {
              ze.current = !0, Ke(!0), Ee(null);
              try {
                await se(Le.base64Jpg, ae, Ve ? Ne : null)
              } catch (ee) {
                const Pe = function(ee) {
                  var Pe;
                  if (ee instanceof ke.b && ee.errorMessageForUser) return {
                    key: ee.errorMessageForUser,
                    params: null !== (Pe = ee.errorMessageTranslationParams) && void 0 !== Pe ? Pe : void 0,
                    reportCode: null
                  };
                  const Ne = `thumbnail_upload_${(0,De.h)(ee)}`;
                  return ee instanceof ke.b && 429 === ee.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: Ne
                  } : (0, De.c)(ee) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: Ne
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: Ne
                  }
                }(ee);
                null !== Pe.reportCode && (0, We.reportClientError)("uncaught", ee, Pe.reportCode), Ee(Re(Pe.key, Pe.params))
              } finally {
                ze.current = !1, Ke(!1)
              }
            } else qe || le()
          },
          children: Re(je ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const re = 2e3;

    function Be(ee) {
      let {
        schematicId: Pe,
        ownedThumbnailCount: Ne,
        onClose: qe,
        onThumbnailReady: ye
      } = ee;
      const {
        t: Ye
      } = (0, te.D)(), {
        userContext: se
      } = (0, de.d)(), [Re, Le] = (0, Me.useState)(!1), [me, ue] = (0, Me.useState)(!1), [He, Xe] = (0, Me.useState)(!1), Ve = (0, Me.useRef)(), {
        loading: Fe,
        eligibility: We
      } = (0, je.b)(), ke = (0, je.e)();
      (0, Me.useEffect)((() => () => {
        clearTimeout(Ve.current)
      }), []);
      const De = [];
      se.isLoggedIn() || De.push(Ye("thumbnail:mustBeLoggedInToUpload")), Ne >= xe.R && De.push(Ye("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: xe.R
      }));
      const Je = null === We || void 0 === We ? void 0 : We.thumbnailUploadWait;
      if (Je && De.push(ke("accountAge" === Je.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Je.until)), !Re && De.length > 0) return (0, we.jsxs)(we.Fragment, {
        children: [(0, we.jsx)(ze.b, {
          role: "heading",
          "aria-level": 1,
          children: Ye("thumbnail:cannotUploadThumbnail")
        }), (0, we.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: De.map((ee => (0, we.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, we.jsx)(Qe.b, {
              name: "triangle-exclamation"
            }), (0, we.jsx)("span", {
              children: ee
            })]
          }, ee)))
        })]
      });
      if (Fe) return (0, we.jsxs)(we.Fragment, {
        children: [(0, we.jsx)(ze.b, {
          role: "heading",
          "aria-level": 1,
          children: Ye("thumbnail:uploadThumbnail")
        }), (0, we.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, we.jsx)(le.b, {})
        })]
      });
      return (0, we.jsxs)(we.Fragment, {
        children: [(0, we.jsx)(ze.b, {
          role: "heading",
          "aria-level": 1,
          children: Ye("thumbnail:uploadThumbnail")
        }), (0, we.jsxs)("div", {
          className: he()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: Re
          }),
          children: [Re && (0, we.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, we.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, we.jsx)(Qe.b, {
                name: "check"
              }), (0, we.jsx)(Ze.c, {})]
            }), (0, we.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: Ye("thumbnail:thumbnailUploaded")
            })]
          }), (0, we.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, we.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, we.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: Ye("thumbnail:chooseImage", {
                  maxSizeKb: Ee
                })
              }), (0, we.jsx)(Ge, {
                schematicId: Pe,
                hasReadUploadPolicy: me,
                onPolicyValidationError: () => {
                  Xe(!0)
                },
                onThumbnailReady: async (ee, Pe, Ne) => {
                  await ye(ee, Pe, Ne), Le(!0), Ve.current = setTimeout(qe, re)
                }
              })]
            }), (0, we.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, we.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: Ye("thumbnail:uploadPolicy")
              }), (0, we.jsx)(Ke.b, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, we.jsxs)("label", {
                className: he()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: He && !me
                }),
                children: [(0, we.jsx)(Se.e, {
                  checked: me,
                  onChange: ee => {
                    ue(ee.target.checked)
                  }
                }), Ye("thumbnail:agreeToUploadPolicy")]
              }), He && !me && (0, we.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: Ye("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var Ce = Ne(1623);

    function fe(ee) {
      let {
        imageUrl: Pe,
        thumbnailName: Ne,
        onClose: Me
      } = ee;
      const {
        t: qe
      } = (0, te.D)();
      return (0, we.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, we.jsx)(ze.b, {
          children: qe("thumbnail:deleteThumbnail")
        }), (0, we.jsxs)(Ce.e, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Pe && (0, we.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Pe,
            alt: Ne
          }), (0, we.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Ne
          })]
        }), (0, we.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: qe("thumbnail:deleteThumbnailConfirmation")
        }), (0, we.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, we.jsxs)(ye.R, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Me(!0),
            children: [(0, we.jsx)(Qe.b, {
              name: "trash-can"
            }), " ", qe("general:delete")]
          }), (0, we.jsx)(ye.i, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Me(!1),
            children: qe("general:cancel")
          })]
        })]
      })
    }
    var Ie = Ne(141);
    const ie = ["thumbnail:policyFollowGuidelines"],
      Oe = {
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
          policyRows: ie,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: ie,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: ie,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function ce(ee) {
      let {
        rejectedThumbnails: Pe,
        isAcknowledging: Ne,
        onAcknowledge: Me
      } = ee;
      const {
        t: qe
      } = (0, te.D)();
      return (0, we.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, we.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: qe("thumbnail:rejectedByModerators")
        }), Pe.map((ee => (0, we.jsx)(ae, {
          rejected: ee
        }, ee.thumbnail.id))), (0, we.jsx)(ye.m, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Me,
          disabled: Ne,
          children: Ne ? (0, we.jsx)(le.b, {}) : qe("thumbnail:gotIt")
        })]
      })
    }

    function ae(ee) {
      var Pe;
      let {
        rejected: {
          thumbnail: Ne,
          rejection: Me
        }
      } = ee;
      const {
        t: qe
      } = (0, te.D)(), ye = null !== (Pe = (0, Ie.e)(Oe, Me.policyId)) && void 0 !== Pe ? Pe : Oe["custom-game-bad-thumbnail"], Ye = new Date(Me.at).toLocaleDateString();
      return (0, we.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, we.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Ne.preview && (0, we.jsx)("img", {
            src: Ne.preview,
            alt: Ne.name
          }), null === Ne.preview && (0, we.jsx)(Qe.b, {
            name: "image-slash"
          })]
        }), (0, we.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, we.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Ne.name
          }), (0, we.jsx)("div", {
            children: null !== Me.gameName ? qe("thumbnail:rejectedGameAndDate", {
              game: Me.gameName,
              date: Ye
            }) : Ye
          }), null !== Me.reason && (0, we.jsx)("div", {
            children: qe("creatorModeration:moderatorNote", {
              reason: Me.reason
            })
          }), ye.policyRows.length > 0 && (0, we.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: ye.policyRows.map((ee => (0, we.jsxs)("li", {
              children: [(0, we.jsx)(Qe.b, {
                name: "x"
              }), (0, we.jsx)("span", {
                children: qe(ee)
              })]
            }, ee)))
          }), (0, we.jsxs)("div", {
            children: [null !== ye.example && null === Me.reason && `${qe(ye.example)} `, qe(ye.fix)]
          })]
        })]
      })
    }
    var be = Ne(1541);

    function eP(ee) {
      return null !== ee.preview ? ee.preview : ee.approved ? `${be.clientSideServerUrls.s3Url}/${(0,ue.d)(ee.id)}` : null
    }

    function PP(ee) {
      return null !== ee.pendingKey ? {
        pendingKey: ee.pendingKey
      } : {
        thumbnailId: ee.id
      }
    }

    function NP(ee) {
      var Pe, Ne;
      let {
        schematicData: Ye,
        updateSchematicData: se,
        publishFormEnabled: xe,
        onClose: Re
      } = ee;
      const {
        t: Le
      } = (0, te.D)(), {
        userContext: me,
        isUserContextUpdating: ue
      } = (0, de.d)(), Fe = (0, Xe.d)(), [Se, Ze] = (0, Me.useState)([]), [je, Ke] = (0, Me.useState)([]), [ze, We] = (0, Me.useState)(!0), [ke, De] = (0, Me.useState)(!1), [Je, ve] = (0, Me.useState)(null !== (Pe = Ye.customThumbnailId) && void 0 !== Pe ? Pe : null), [pe, Ae] = (0, Me.useState)(null), ne = (0, Me.useRef)(null !== (Ne = Ye.customThumbnailId) && void 0 !== Ne ? Ne : null), Ue = (0, Me.useRef)(0), Ee = (0, Me.useRef)(null), Te = (0, Me.useRef)(null), oe = (0, Me.useRef)(null), ge = (0, Me.useRef)(!1);

      function Ge(ee, Pe) {
        oe.current && (clearTimeout(oe.current), oe.current = null), Ae(ee), null !== ee && Pe && (oe.current = setTimeout((() => {
          Ae(null), oe.current = null
        }), 5e3))
      }(0, Me.useEffect)((() => () => {
        clearTimeout(Te.current), clearTimeout(oe.current)
      }), []);
      const re = (0, Me.useCallback)((() => {
        We(!0), He.c.getOwnedThumbnails(me).then((ee => {
          const Pe = [],
            Ne = [];
          for (const Me of ee.thumbnails) Me.rejection ? Pe.push({
            thumbnail: Me,
            rejection: Me.rejection
          }) : Ne.push(Me);
          Pe.sort(((ee, Pe) => Pe.rejection.at - ee.rejection.at)), Ne.sort(((ee, Pe) => {
            const Ne = ee.approved ? 1 : 0,
              Me = (Pe.approved ? 1 : 0) - Ne;
            return 0 !== Me ? Me : Pe.lastUpdatedAt - ee.lastUpdatedAt
          })), Ke(Pe), Ze(Ne)
        })).catch((ee => {
          console.error("Failed to fetch thumbnails:", ee)
        })).finally((() => {
          We(!1)
        }))
      }), [me]);
      async function Ie(ee, Pe, Ne) {
        return He.c.uploadSchematicThumbnail(me, ee, Pe, Ne).then((() => {
          Ge({
            text: Le("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), re()
        }))
      }

      function ie() {
        Ue.current = Date.now(), Te.current = null;
        const ee = Ee.current;
        Ee.current = null, Ge({
          text: Le("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), He.c.setSchematicThumbnail(me, Ye.schematicId, ee).then((() => {
          Fe.current && (Ge({
            text: Le("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), ne.current = ee, se("customThumbnailId", ee), se("customThumbnailBlurhash", void 0), se("customThumbnailVariants", void 0))
        })).catch((ee => {
          Fe.current && (Ge({
            text: ee.errorMessageForUser ? Le(ee.errorMessageForUser, ee.errorMessageTranslationParams) : Le("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), ve(ne.current))
        }))
      }

      function Oe(ee) {
        ve(ee), Ee.current = ee;
        const Pe = Date.now() - Ue.current;
        Pe >= 1e3 ? ie() : (Ge({
          text: Le("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Te.current || (Te.current = setTimeout((() => {
          ie()
        }), 1e3 - Pe)))
      }
      return (0, Me.useEffect)((() => {
        !1 === ue && re()
      }), [ue, re]), (0, we.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, we.jsxs)("div", {
          className: "SectionTitle",
          children: [Le("thumbnail:gameThumbnail"), pe && (0, we.jsx)("span", {
            className: he()("ThumbnailActionMsg", `ThumbnailActionMsg--${pe.type}`),
            children: pe.text
          })]
        }), (0, we.jsxs)(Ce.e, {
          level: 2,
          className: "SectionBody",
          children: [je.length > 0 && (0, we.jsx)(ce, {
            rejectedThumbnails: je,
            isAcknowledging: ke,
            onAcknowledge: async function() {
              De(!0);
              const ee = await Promise.allSettled(je.map((ee => {
                let {
                  thumbnail: Pe
                } = ee;
                return He.c.deleteSchematicThumbnail(me, PP(Pe))
              })));
              if (!Fe.current) return;
              De(!1);
              const Pe = ee.filter((ee => "rejected" === ee.status));
              Pe.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Pe), Ge({
                text: Le("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), re()
            }
          }), (0, we.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, we.jsxs)(Ce.e, {
              level: 3,
              surface: "raised",
              className: he()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Je
              }),
              onClick: () => Oe(null),
              children: [(0, we.jsx)(Ve.d, {
                game: {
                  schematicId: Ye.schematicId,
                  imageBlurhash: Ye.imageBlurhash
                }
              }), (0, we.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Le("general:default")
              })]
            }), ze && (0, we.jsx)(le.b, {}), Se.map((ee => {
              var Pe;
              const Ne = eP(ee);
              return (0, we.jsxs)(Ce.e, {
                level: 3,
                surface: "raised",
                className: he()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ee.approved && Je === ee.id,
                  ThumbnailGridItemPending: !ee.approved
                }),
                onClick: () => {
                  ee.approved && Oe(ee.id)
                },
                children: [null !== Ne && (0, we.jsx)("img", {
                  src: Ne,
                  alt: ee.name
                }), (0, we.jsx)(ye.R, {
                  className: "ThumbnailDeleteButton",
                  onClick: Pe => async function(ee, Pe) {
                    ee.stopPropagation();
                    const Ne = await qe.NotificationProvider.showCustomPopup({
                        body: ee => (0, we.jsx)(fe, {
                          imageUrl: eP(Pe),
                          thumbnailName: Pe.name,
                          onClose: Pe => {
                            Pe && (ge.current = !0), ee()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: Re
                      }).getResult(),
                      Me = ge.current;
                    ge.current = !1, Me && !0 === Ne && (Fe.current && Ge({
                      text: Le("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), He.c.deleteSchematicThumbnail(me, PP(Pe)).then((() => {
                      Fe.current && (Ge({
                        text: Le("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Pe.id && ne.current === Pe.id && Oe(null), re())
                    })).catch((ee => {
                      Fe.current && Ge({
                        text: ee.errorMessageForUser ? Le(ee.errorMessageForUser, ee.errorMessageTranslationParams) : Le("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Pe, ee),
                  children: (0, we.jsx)(Qe.b, {
                    name: "trash-can"
                  })
                }), ee.approved && (0, we.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ee.name
                }), !ee.approved && (0, we.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, we.jsx)(Qe.b, {
                    name: "hourglass-clock"
                  })
                }), !ee.approved && (0, we.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ee.name, (0, we.jsx)("br", {}), Le("thumbnail:pendingApproval")]
                })]
              }, null !== (Pe = ee.id) && void 0 !== Pe ? Pe : ee.pendingKey)
            })), (0, we.jsxs)("div", {
              className: he()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !xe
              }),
              onClick: () => {
                xe && function(ee) {
                  let {
                    schematicId: Pe,
                    ownedThumbnailCount: Ne,
                    onThumbnailReady: Me,
                    onClose: ye
                  } = ee;
                  qe.NotificationProvider.showCustomPopup({
                    body: ee => (0, we.jsx)(Be, {
                      schematicId: Pe,
                      ownedThumbnailCount: Ne,
                      onClose: ee,
                      onThumbnailReady: Me
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: ye,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Ye.schematicId,
                  ownedThumbnailCount: Se.length,
                  onThumbnailReady: Ie,
                  onClose: Re
                })
              },
              children: [(0, we.jsx)(Qe.b, {
                name: "plus"
              }), (0, we.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Le("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var MP = Ne(3070),
      qP = Ne(8096),
      yP = Ne(8105),
      YP = Ne(8110);

    function tP(ee) {
      let {
        schematicData: Pe,
        setTexturePack: Ne,
        initializeTexturePack: qe,
        publishFormEnabled: ye
      } = ee;
      const {
        t: Ye
      } = (0, te.D)(), [le, se] = (0, Me.useState)(null), [Qe, xe] = (0, Me.useState)(null), [Re, Le] = (0, Me.useState)(!1), me = (0, Xe.d)(), ue = ye && !Re, He = Pe.customTexturePackKey;

      function de(ee) {
        var Pe;
        se(ee.metaData.id), xe(null !== (Pe = ee.metaData.fromFolderName) && void 0 !== Pe ? Pe : null), (ee.metaData.id !== MP.p.CUSTOM || ee.metaData.fromFolderName) && Ne(ee)
      }
      return (0, Me.useEffect)((() => {
        He && (Le(!0), (0, qP.c)(He).then((ee => {
          var Pe;
          me.current && (ee ? (se(ee.metaData.id), xe(null !== (Pe = ee.metaData.fromFolderName) && void 0 !== Pe ? Pe : null), qe(ee)) : console.error(`No texture pack at ${He}`))
        })).catch((ee => {
          console.error("Error fetching texture pack: ", ee)
        })).finally((() => {
          Le(!1)
        })))
      }), [He, qe, me]), (0, we.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, we.jsx)("div", {
          className: "SectionTitle",
          children: Ye("customTexturePack:customTexturePack")
        }), (0, we.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, we.jsx)(Ce.e, {
            level: 3,
            className: he()("TexturePack", {
              Selected: null === le && !Re,
              Disabled: !ue
            }),
            onClick: () => {
              ue && (se(null), Ne(null), xe(null))
            },
            children: (0, we.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(MP.p).map((ee => (0, we.jsx)(yP.f, {
            id: ee,
            isSelected: ee === le,
            setSelected: de,
            disabled: !ue
          }, ee)))]
        }), le === MP.p.CUSTOM && (0, we.jsx)(YP.d, {
          folderName: Qe,
          onTexturePackUpdated: de,
          disabled: !ue,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var lP = Ne(8130),
      sP = Ne(449),
      QP = Ne(8013),
      xP = Ne(5255);

    function RP(ee) {
      var Pe;
      let {
        gameCategory: Ne,
        setGameCategory: Me,
        disabled: qe
      } = ee;
      const Ye = null !== (Pe = (0, sP.kb)(Ne)) && void 0 !== Pe ? Pe : "other";
      return (0, we.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, we.jsx)(QP.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: qe,
          children: (0, we.jsx)(xP.d, {
            options: sP.V.map((ee => ({
              value: ee,
              label: sP.U[ee]
            }))),
            value: Ye,
            onChange: ee => {
              ee.value !== Ye && Me(sP.Q[ee.value][0])
            }
          })
        }), (0, we.jsx)(QP.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: qe,
          children: (0, we.jsx)(Ce.e, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: sP.Q[Ye].map((ee => (0, we.jsx)(ye.Z, {
              active: ee === Ne,
              onClick: () => {
                Me(ee)
              },
              children: (0, sP.gb)(ee)
            }, ee)))
          })
        })]
      })
    }
    var LP = Ne(8041);

    function mP(ee) {
      let {
        editor: Pe,
        onClose: Ne
      } = ee;
      const {
        t: Me
      } = (0, te.D)(), {
        schematicData: qe,
        updateSchematicData: ye,
        publishFormEnabled: le,
        formEnabled: se
      } = Pe;
      return (0, we.jsxs)(we.Fragment, {
        children: [(0, we.jsxs)(Re.d, {
          icon: "pen-to-square",
          title: Me("worldBuilder:basicsSection"),
          disabled: !se,
          children: [(0, we.jsx)(Re.f, {
            label: Me("general:name"),
            caption: Me("worldBuilder:schematicNameTagsHint"),
            children: (0, we.jsx)(Ye.b, {
              className: "SchematicPageName",
              defaultValue: qe.name,
              onValueChange: ee => ye("name", ee),
              placeholderText: Me("worldBuilder:schematicNamePlaceholder"),
              maxLength: xe.db
            })
          }), (0, we.jsx)(Re.f, {
            label: Me("general:description"),
            children: (0, we.jsx)(Ye.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: qe.description,
              onValueChange: ee => ye("description", ee),
              placeholderText: Me("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: xe.cb
            })
          }), (0, we.jsx)(RP, {
            gameCategory: qe.gameCategory,
            setGameCategory: ee => ye("gameCategory", ee),
            disabled: !le
          }), !0 === qe.gamePublished && (0, we.jsx)(NP, {
            schematicData: qe,
            updateSchematicData: ye,
            publishFormEnabled: le,
            onClose: function() {
              null === Ne || void 0 === Ne || Ne()
            }
          }), (0, we.jsx)(LP.g, {})]
        }), (0, we.jsx)(Re.j, {
          schematicData: qe,
          updateSchematicData: ye,
          publishFormEnabled: le,
          formEnabled: se
        }), !0 === qe.gamePublished && (0, we.jsx)(Re.d, {
          icon: "palette",
          title: Me("worldBuilder:texturePackSection"),
          disabled: !se,
          children: (0, we.jsx)(tP, {
            schematicData: qe,
            setTexturePack: Pe.setTexturePack,
            initializeTexturePack: Pe.initializeTexturePack,
            publishFormEnabled: le
          })
        })]
      })
    }

    function hP(ee) {
      let {
        editor: Pe
      } = ee;
      const {
        t: Ne
      } = (0, te.D)(), {
        schematicData: Me,
        formEnabled: qe,
        hasUnsavedChanges: Ye,
        publishSuspendedUntil: xe
      } = Pe, Re = (0, je.g)(), Le = !0 === Me.gamePublished ? xe : null, me = qe && Ye && null === Le;
      return (0, we.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Le && (0, we.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: Re(Le)
        }), qe && Ye && null === Le && (0, we.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, we.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Ne("worldBuilder:unsavedChanges")]
        }), (0, we.jsx)(se.i, {
          tooltipInner: (0, we.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Ne(qe && !Ye ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, we.jsxs)(ye.e, {
            className: "SaveChangesButton",
            onClick: () => Pe.saveSchematic(Me.gamePublished),
            disabled: !me,
            children: [(0, we.jsxs)("span", {
              className: qe ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, we.jsx)(Qe.b, {
                name: "wrench"
              }), " ", Ne("worldBuilder:saveChanges")]
            }), !qe && (0, we.jsx)(le.b, {})]
          })
        })]
      })
    }

    function uP(ee) {
      let {
        schematic: Pe,
        onSchematicUpdate: Ne,
        onClose: qe,
        inSourceWorld: Ye,
        presetGameCategory: le
      } = ee;
      const {
        t: se
      } = (0, te.D)();

      function Qe() {
        null === qe || void 0 === qe || qe()
      }
      const xe = (0, lP.b)(Pe, {
        onNavigateAway: Qe,
        inSourceWorld: Ye,
        presetGameCategory: le
      });
      return (0, Me.useEffect)((() => {
        null === Ne || void 0 === Ne || Ne(xe.schematicData)
      }), [xe.schematicData, Ne]), (0, we.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, we.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, we.jsx)(ye.d, {
            onClick: Qe,
            children: se("worldBuilder:back")
          }), (0, we.jsx)(Re.d, {
            icon: "rocket-launch",
            title: se("worldBuilder:actionsSection"),
            disabled: !xe.formEnabled,
            children: (0, we.jsx)(Le.b, {
              editor: xe
            })
          }), (0, we.jsx)(mP, {
            editor: xe,
            onClose: Qe
          })]
        }), (0, we.jsx)(hP, {
          editor: xe
        })]
      })
    }

    function HP(ee) {
      let {
        schematic: Pe,
        onSchematicUpdate: Ne,
        onClose: Me,
        inSourceWorld: ye,
        presetGameCategory: Ye
      } = ee;
      qe.NotificationProvider.showCustomPopup({
        body: ee => (0, we.jsx)(uP, {
          schematic: Pe,
          onSchematicUpdate: Ne,
          onClose: ee,
          inSourceWorld: ye,
          presetGameCategory: Ye
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Me,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8033: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => he
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1535),
      te = Ne(1874),
      le = Ne(1974),
      se = Ne(1847),
      Qe = Ne(1982),
      xe = Ne(8041),
      Re = Ne(1838),
      Le = Ne(8057),
      me = Ne(1411);

    function he(ee) {
      let {
        editor: Pe,
        className: Ne,
        publishRefusal: qe = null
      } = ee;
      const {
        t: he
      } = (0, Ye.D)(), {
        schematicData: ue,
        formEnabled: He,
        publishFormEnabled: Xe,
        publishSuspendedUntil: de
      } = Pe, Ve = !He || !Xe, Fe = (0, Le.g)(), [Se, Ze] = (0, Me.useState)(!1), je = () => {
        Ze(!1)
      };
      return (0, me.jsxs)("div", {
        className: ye()("PublishButtonContainer", Ne),
        children: [Pe.canEditSourceWorld && (0, me.jsxs)(le.e, {
          onClick: Pe.editSourceWorld,
          disabled: !He,
          children: [(0, me.jsx)(te.b, {
            name: "edit"
          }), " ", he("worldBuilder:editSourceWorld")]
        }), !ue.gamePublished && (0, me.jsx)(se.i, {
          tooltipInner: (0, me.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== qe && void 0 !== qe ? qe : he("worldBuilder:publishAsGameDescription")
          }),
          children: (0, me.jsxs)(le.m, {
            onClick: () => {
              if (!0 !== ue.isStarterAutoExport) return Pe.saveSchematic(!0);
              Ze(!0)
            },
            disabled: Ve || null !== qe || null !== de,
            children: [(0, me.jsx)(te.b, {
              name: "rocket-launch"
            }), " ", he("worldBuilder:publishAsGame"), " ", (0, me.jsx)(te.b, {
              name: "info-circle"
            })]
          })
        }), !0 === ue.gamePublished && (0, me.jsxs)(me.Fragment, {
          children: [(0, me.jsx)(se.i, {
            tooltipInner: (0, me.jsx)("div", {
              className: "PublishButtonTooltip",
              children: he("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, me.jsxs)(le.R, {
              onClick: Pe.unpublishSchematic,
              disabled: Ve,
              children: [(0, me.jsx)(te.b, {
                name: "rocket-launch"
              }), " ", he("worldBuilder:unpublishAsGame"), " ", (0, me.jsx)(te.b, {
                name: "info-circle"
              })]
            })
          }), (0, me.jsxs)(le.e, {
            onClick: Pe.playGame,
            disabled: Ve,
            children: [(0, me.jsx)(te.b, {
              name: "joystick"
            }), " ", he("general:playGame")]
          })]
        }), !He && (0, me.jsx)(Qe.b, {
          loaderType: "Secondary"
        }), !ue.gamePublished && null !== de && (0, me.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Fe(de)
        }), Pe.askingPublishingPolicy && (0, me.jsx)(xe.e, {
          onAnswer: Pe.answerPublishingPolicy
        }), Se && (0, me.jsx)(Re.j, {
          close: je,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: je
          }
        })]
      })
    }
  },
  8096: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      g: () => ye
    });
    var Me = Ne(1541),
      qe = Ne(2006);
    async function ye(ee, Pe) {
      try {
        return await qe.c.getGame(ee, Pe, !0)
      } catch (Ne) {
        if ((0, qe.e)(Ne)) throw Ne;
        return console.error("Failed to get game, asking again", Ne), await qe.c.getGame(ee, Pe, !0)
      }
    }
    async function Ye(ee) {
      const Pe = await fetch(`${Me.clientSideServerUrls.s3Url}/${ee}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Pe.status || 403 === Pe.status) return null;
      if (!Pe.ok) throw new Error(`Failed to download the texture pack (${Pe.status})`);
      return await Pe.json()
    }
  },
  8057: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      e: () => le,
      g: () => se
    });
    var Me = Ne(64),
      qe = Ne(2006),
      ye = Ne(1535),
      Ye = Ne(1458);

    function te() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Pe
      } = (0, Ye.d)(), [Ne, ye] = (0, Me.useState)((() => ({
        loading: ee && Pe.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Me.useEffect)((() => {
          if (!ee || !Pe.isLoggedIn()) return void ye({
            loading: !1,
            eligibility: null
          });
          let Ne = !1;
          return qe.c.getCreatorEligibility(Pe).then((ee => {
            Ne || ye({
              loading: !1,
              eligibility: ee
            })
          })).catch((ee => {
            console.warn("Failed to load creator eligibility", ee), Ne || ye({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Ne = !0
          }
        }), [Pe, ee]), null === Ne.eligibility) return Ne;
      const te = Date.now(),
        {
          thumbnailUploadWait: le,
          publishSuspendedUntil: se
        } = Ne.eligibility;
      return {
        loading: Ne.loading,
        eligibility: {
          thumbnailUploadWait: null !== le && le.until > te ? le : null,
          publishSuspendedUntil: null !== se && se > te ? se : null
        }
      }
    }

    function le() {
      const {
        t: ee,
        selectedLanguage: Pe
      } = (0, ye.D)();
      return (Ne, Me) => ee(Ne, {
        date: (0, ye.g)(Pe.code, Ne, Me, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function se() {
      const {
        t: ee,
        selectedLanguage: Pe
      } = (0, ye.D)();
      return Ne => {
        const Me = "worldBuilder:publishSuspended";
        return ee(Me, {
          date: (0, ye.g)(Pe.code, Me, Ne, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8130: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => de
    });
    var Me = Ne(64),
      qe = Ne(120),
      ye = Ne(767),
      Ye = Ne(742),
      te = Ne(3971),
      le = Ne(2066),
      se = Ne(23),
      Qe = Ne(2640),
      xe = Ne(2006),
      Re = Ne(3112),
      Le = Ne(1834),
      me = Ne(2225),
      he = Ne(1458),
      ue = Ne(2028),
      He = Ne(8057);

    function Xe(ee, Pe) {
      return {
        schematicId: ee.schematicId,
        name: ee.name,
        description: ee.description,
        gamePublished: Pe,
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

    function de(ee) {
      var Pe, Ne;
      let {
        onNavigateAway: de,
        inSourceWorld: Ve = !1,
        canManage: Fe = !0,
        presetGameCategory: Se = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Ze
      } = (0, he.d)(), je = (0, ue.useNavigatePreserveSearch)(), [Ke, ze] = (0, Me.useState)({
        ...ee,
        gameCategory: null !== Se && void 0 !== Se ? Se : ee.gameCategory
      }), [We, ke] = (0, Me.useState)("Enter"), [De, Je] = (0, Me.useState)(void 0), [ve, pe] = (0, Me.useState)(!1), Ae = (0, Me.useRef)(Xe(ee, ee.gamePublished)), ne = (0, Me.useRef)(void 0), Ue = "Enter" === We, we = null !== (Pe = null === (Ne = (0, He.b)(Fe).eligibility) || void 0 === Ne ? void 0 : Ne.publishSuspendedUntil) && void 0 !== Pe ? Pe : null, Ee = Ze.playerHasRank("developer") || Ze.playerHasRank("admin") || "Enter" === We && !1 !== Ke.schematicContainsSpawnBlock, Te = void 0 !== De && De !== ne.current || JSON.stringify(Xe(Ke, Ke.gamePublished)) !== JSON.stringify(Ae.current);

      function oe(ee, Pe) {
        ze((Ne => ({
          ...Ne,
          [ee]: Pe
        })))
      }
      const ge = (0, Me.useCallback)((ee => {
        ne.current = ee, Je(ee)
      }), []);

      function Ge() {
        return (0, le.y)((0, ye.y)(Ke.schematicId), Ke)
      }

      function re(ee, Pe) {
        ke("Loading");
        const Ne = Xe(Ke, ee),
          Me = De !== ne.current ? De : void 0;
        xe.c.updateSchematic(Ze, Ne, Me, Pe).then((Pe => {
          let {
            customTexturePackKey: Me
          } = Pe;
          ke("Success"), oe("customTexturePackKey", Me), Ae.current = Ne, ne.current = void 0, Je(void 0), !ee || Ke.gamePublished || de || me.g.showGamePublished(Ke.name, Ge()), setTimeout((() => {
            oe("gamePublished", ee), ke("Enter")
          }), 1e3)
        })).catch((ee => {
          if (ee instanceof Ye.b && ee.errorMessageForUser === te.S && void 0 === Pe) return ke("Enter"), void pe(!0);
          var Ne;
          (console.error("Failed to save schematic:", ee), ke("Error"), ee instanceof Ye.b && ee.errorMessageForUser) && Le.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ee.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Ne = ee.errorMessageTranslationParams) && void 0 !== Ne ? Ne : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            ke("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Ke,
        updateSchematicData: oe,
        setTexturePack: Je,
        initializeTexturePack: ge,
        updateState: We,
        formEnabled: Ue,
        publishFormEnabled: Ee,
        hasUnsavedChanges: Te,
        publishSuspendedUntil: we,
        canEditSourceWorld: !Ve,
        saveSchematic: re,
        unpublishSchematic: function() {
          Le.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ee => {
            !0 === ee && re(!1)
          }))
        },
        askingPublishingPolicy: ve,
        answerPublishingPolicy: function(ee) {
          pe(!1), ee && re(!0, te.U)
        },
        editSourceWorld: function() {
          ke("Loading"), Re.c.getSourceWorld(Ke.schematicId).then((ee => {
            Qe.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, se.l)("other"), je((0, qe.c)("classic", ee)), null === de || void 0 === de || de()
          })).catch((ee => {
            console.error("Failed to get source world:", ee), ke("Error"), setTimeout((() => {
              ke("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Qe.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), je(Ge()), null === de || void 0 === de || de()
        }
      }
    }
  },
  8050: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(7086),
      te = Ne(1411);

    function le(ee) {
      let {
        children: Pe,
        className: Ne,
        padDefaultFocus: qe = !1,
        onScrolledToEnd: le
      } = ee;
      const se = (0, Me.useRef)(null),
        {
          after: Qe
        } = (0, Ye.e)(se, "y");
      return (0, Me.useEffect)((() => {
        Qe || null === le || void 0 === le || le()
      }), [Qe, le]), (0, te.jsx)("div", {
        ref: se,
        className: ye()("ScrollToEndText", Ne, {
          ScrollToEndTextMoreBelow: Qe
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": qe || void 0,
        children: Pe
      })
    }
  },
  8019: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);