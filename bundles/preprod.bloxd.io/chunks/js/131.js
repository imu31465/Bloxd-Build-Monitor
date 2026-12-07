export const id = 131;
export const ids = [131];
export const modules = {
  6948: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Fb,
      d: () => Ab,
      g: () => wb
    });
    Qb(6950);
    var Yb = Qb(1477),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1710),
      rb = (Qb(73), Qb(5878)),
      fb = Qb(1729),
      mb = Qb(1569);

    function Ab(bb) {
      let {
        children: Lb,
        label: Qb,
        className: Vb,
        circleInfoText: rb,
        disabled: Ab,
        onLabelClick: Fb
      } = bb;
      const {
        t: wb
      } = (0, Yb.F)(), Xb = (0, mb.jsxs)("div", {
        className: Hb()("Label", {
          ClickableLabel: void 0 !== Fb
        }),
        onClick: Fb,
        children: [wb(Qb), rb && (0, mb.jsx)(fb.b, {
          name: "circle-info"
        })]
      });
      return (0, mb.jsxs)("div", {
        className: Hb()("LabeledInput", {
          [Vb]: Vb,
          DisabledLabelInput: Ab
        }),
        children: [rb && (0, mb.jsx)(Sb.d, {
          tooltipInner: (0, mb.jsx)("div", {
            className: "LabeledInputTooltip",
            children: wb(rb)
          }),
          children: Xb
        }), !rb && Xb, Lb]
      })
    }

    function Fb(bb) {
      let {
        checked: Lb,
        setChecked: Qb,
        disabled: Yb = !1
      } = bb;
      return (0, mb.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Yb || void 0,
        onClick: bb => {
          Yb || Qb(!Lb)
        },
        children: (0, mb.jsx)(rb.c, {
          checked: Lb,
          onChange: bb => {
            Qb(bb.target.checked)
          },
          disabled: Yb
        })
      })
    }

    function wb(bb) {
      let {
        checked: Lb,
        setChecked: Qb,
        disabled: Yb
      } = bb;
      return (0, mb.jsx)("div", {
        className: Hb()("SwitchContainer", {
          SwitchContainerDisabled: Yb
        }),
        onClick: () => {
          Yb || Qb(!Lb)
        },
        children: (0, mb.jsx)(rb.c, {
          className: "SwitchCheckbox",
          checked: Lb,
          onChange: bb => {
            Qb(bb.target.checked)
          },
          disabled: !!Yb
        })
      })
    }
  },
  6959: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(6206),
      Sb = Qb(1477),
      rb = Qb(1569);
    const fb = [...Hb.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function mb(bb) {
      const {
        disabled: Lb,
        hideWrapper: Qb
      } = bb, {
        t: Yb
      } = (0, Sb.F)(), mb = bb.advancedMode ? fb.map((Lb => [Lb, bb.callbacks[Lb]])) : Hb.g.map((Lb => [Lb, bb.callbacks[Lb]])), Fb = (0, rb.jsx)("div", {
        className: Vb()("PluginsGrid", {
          SectionBody: !Qb
        }),
        children: mb.map((bb => {
          let [Qb, Yb] = bb;
          return (0, rb.jsx)(Ab, {
            plugin: Qb,
            callbacks: Yb,
            disabled: Lb
          }, Qb)
        }))
      });
      return Qb ? Fb : (0, rb.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, rb.jsx)("div", {
          className: "SectionTitle",
          children: Yb("worldBuilder:pluginsSection")
        }), Fb]
      })
    }

    function Ab(bb) {
      let {
        plugin: Lb,
        callbacks: {
          isEnabled: Qb,
          NK: Yb
        },
        disabled: Hb
      } = bb;
      const {
        t: fb
      } = (0, Sb.F)(), mb = Qb();
      return (0, rb.jsxs)("div", {
        className: Vb()("PluginCard", {
          PluginCardEnabled: mb,
          PluginCardDisabledForm: Hb
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Hb || void 0,
        onClick: () => {
          Hb || Yb(!mb)
        },
        children: [(0, rb.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, rb.jsx)("img", {
            src: `/textures/games/classic/customGames/${Lb}.png`,
            alt: Lb
          })
        }), (0, rb.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, rb.jsx)("div", {
            className: "PluginCardTitle",
            children: fb(Fb[Lb])
          }), (0, rb.jsx)("div", {
            className: "PluginCardDescription",
            children: fb(wb[Lb])
          })]
        }), (0, rb.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: fb(mb ? "general:on" : "general:off")
        })]
      })
    }
    const Fb = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      wb = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6978: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1477),
      Sb = Qb(1729),
      rb = Qb(1569);

    function fb(bb) {
      let {
        textKey: Lb,
        allowed: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Hb.F)();
      return (0, rb.jsxs)("li", {
        className: Vb()("PolicyListItem", Qb ? "Allowed" : "NotAllowed"),
        children: [(0, rb.jsx)(Sb.b, {
          name: Qb ? "check" : "x"
        }), (0, rb.jsx)("span", {
          children: Yb(Lb)
        })]
      })
    }

    function mb(bb) {
      let {
        allowed: Lb,
        notAllowed: Qb
      } = bb;
      return (0, rb.jsxs)("ul", {
        className: "PolicyList",
        children: [Lb.map((bb => (0, rb.jsx)(fb, {
          textKey: bb,
          allowed: !0
        }, bb))), Qb.map((bb => (0, rb.jsx)(fb, {
          textKey: bb,
          allowed: !1
        }, bb)))]
      })
    }
  },
  6972: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Nb,
      d: () => sb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(90),
      rb = Qb(3541),
      fb = Qb(1477),
      mb = Qb(6948),
      Ab = Qb(1729),
      Fb = Qb(1702),
      wb = Qb(1811),
      Xb = Qb(6157),
      Gb = Qb(6978),
      Tb = Qb(1569);

    function kb(bb) {
      return (0, Sb.createPortal)((0, Tb.jsx)(Fb.c, {
        ...bb
      }), document.body)
    }
    const ib = rb.C.map((bb => `worldBuilder:publishingPolicy_${bb}`)),
      ab = Object.keys(rb.F).map((bb => `worldBuilder:publishingPolicy_${bb}`));

    function lb(bb) {
      let {
        onScrolledToEnd: Lb
      } = bb;
      const Qb = (0, Yb.useRef)(null),
        {
          after: Vb
        } = (0, Xb.i)(Qb, "y");
      return (0, Yb.useEffect)((() => {
        Vb || null === Lb || void 0 === Lb || Lb()
      }), [Vb, Lb]), (0, Tb.jsx)("div", {
        ref: Qb,
        className: Hb()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: Vb
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, Tb.jsx)(Gb.c, {
          allowed: ib,
          notAllowed: ab
        })
      })
    }

    function Nb(bb) {
      let {
        onAnswer: Lb
      } = bb;
      const [Qb, Vb] = (0, Yb.useState)(!1), [Hb, Sb] = (0, Yb.useState)(!1), rb = (0, Yb.useCallback)((() => {
        Sb(!0)
      }), []);
      return (0, Tb.jsx)(kb, {
        close: () => {
          Lb(!1)
        },
        disableExitButton: !0,
        body: (0, Tb.jsxs)(Fb.g, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !Qb,
            onClick: () => {
              Lb(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              Lb(!1)
            }
          },
          children: [(0, Tb.jsx)(lb, {
            onScrolledToEnd: rb
          }), (0, Tb.jsx)(mb.d, {
            className: "PublishingPolicyAgree",
            label: Hb ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !Hb,
            onLabelClick: () => {
              Vb(!Qb)
            },
            children: (0, Tb.jsx)(mb.b, {
              checked: Qb,
              setChecked: Vb,
              disabled: !Hb
            })
          })]
        })
      })
    }

    function sb() {
      const {
        t: bb
      } = (0, fb.F)(), [Lb, Qb] = (0, Yb.useState)(!1);
      return (0, Tb.jsxs)(Tb.Fragment, {
        children: [(0, Tb.jsxs)(wb.ab, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Qb(!0)
          },
          children: [(0, Tb.jsx)(Ab.b, {
            name: "shield-halved"
          }), " ", bb("worldBuilder:publishingPolicy")]
        }), Lb && (0, Tb.jsx)(kb, {
          close: () => {
            Qb(!1)
          },
          body: (0, Tb.jsx)(Fb.g, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, Tb.jsx)(lb, {})
          })
        })]
      })
    }
  },
  6944: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      g: () => FL,
      c: () => AL,
      d: () => mL,
      i: () => wL
    });
    var Yb = Qb(73),
      Vb = Qb(1694),
      Hb = Qb(1811),
      Sb = Qb(2100),
      rb = Qb(1477),
      fb = Qb(1821),
      mb = Qb(1710),
      Ab = Qb(1729),
      Fb = Qb(424),
      wb = Qb(1385),
      Xb = Qb.n(wb),
      Gb = Qb(430),
      Tb = Qb(6206),
      kb = Qb(773),
      ib = Qb(6948),
      ab = Qb(5169),
      lb = Qb(6959),
      Nb = Qb(1569);

    function sb(bb) {
      let {
        icon: Lb,
        title: Qb,
        disabled: Yb,
        children: Vb
      } = bb;
      return (0, Nb.jsxs)("div", {
        className: Xb()("ManageCard", {
          ManageCardDisabled: Yb
        }),
        children: [(0, Nb.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Nb.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Nb.jsx)(Ab.b, {
              name: Lb
            })
          }), (0, Nb.jsx)("div", {
            children: (0, Nb.jsx)("h2", {
              className: "ManageCardTitle",
              children: Qb
            })
          })]
        }), (0, Nb.jsxs)("div", {
          className: "ManageCardBody",
          children: [Vb, Yb && (0, Nb.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function xb(bb) {
      let {
        label: Lb,
        caption: Qb,
        children: Yb
      } = bb;
      return (0, Nb.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, Nb.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Lb
        }), Yb, Qb && (0, Nb.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Qb
        })]
      })
    }

    function zb(bb) {
      let {
        label: Lb,
        caption: Qb,
        disabled: Yb,
        children: Vb
      } = bb;
      return (0, Nb.jsxs)("div", {
        className: Xb()("ManageField", {
          ManageFieldDisabled: Yb
        }),
        children: [(0, Nb.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Nb.jsx)("div", {
            className: "ManageFieldLabel",
            children: Lb
          }), (0, Nb.jsx)("div", {
            className: "ManageFieldCaption",
            children: Qb
          })]
        }), (0, Nb.jsx)("div", {
          className: "ManageFieldControl",
          children: Vb
        })]
      })
    }

    function Pb(bb) {
      var Lb, Qb;
      let {
        schematicData: Yb,
        updateSchematicData: Vb,
        publishFormEnabled: Hb,
        formEnabled: Sb
      } = bb;
      const {
        t: fb
      } = (0, rb.F)(), mb = !Hb, Ab = {
        tpRequests: {
          isEnabled: () => !Yb.disableTpRequests,
          NK: bb => Vb("disableTpRequests", !bb)
        },
        spawnProtection: {
          isEnabled: () => !Yb.disableSpawnProtection,
          NK: bb => Vb("disableSpawnProtection", !bb)
        },
        spawnReset: {
          isEnabled: () => !!Yb.enableSpawnReset,
          NK: bb => Vb("enableSpawnReset", bb)
        },
        smpMarketplace: {
          isEnabled: () => !!Yb.enableSmpMarketplace,
          NK: bb => Vb("enableSmpMarketplace", bb)
        },
        survivalGuns: {
          isEnabled: () => !!Yb.enableSurvivalGuns,
          NK: bb => Vb("enableSurvivalGuns", bb)
        },
        fallDamage: {
          isEnabled: () => !Yb.disableFallDamage,
          NK: bb => Vb("disableFallDamage", !bb)
        },
        dayNight: {
          isEnabled: () => !!Yb.enableDayNight,
          NK: bb => Vb("enableDayNight", bb)
        }
      };
      return (0, Nb.jsxs)(Nb.Fragment, {
        children: [!1 === Yb.schematicContainsSpawnBlock && (0, Nb.jsx)("div", {
          className: "ManageWarningBanner",
          children: fb("worldBuilder:mustContainSpawnBlock")
        }), (0, Nb.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Nb.jsxs)(sb, {
            icon: "globe",
            title: fb("worldBuilder:worldRulesSection"),
            disabled: !Sb,
            children: [(0, Nb.jsx)(zb, {
              label: fb("classic:defaultGamemode"),
              caption: fb("classic:defaultGamemodeDescription"),
              disabled: mb,
              children: (0, Nb.jsx)(ab.e, {
                controlClassName: "ManageDropdown",
                options: Tb.z.map((bb => ({
                  value: bb,
                  label: Gb.t[bb]
                }))),
                value: Yb.defaultGamemode,
                onChange: bb => Vb("defaultGamemode", bb.value)
              })
            }), (0, Nb.jsx)(zb, {
              label: fb("classic:voidDeathHeight"),
              caption: fb("classic:voidDeathHeightDescription"),
              disabled: mb,
              children: (0, Nb.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Nb.jsx)("input", {
                  type: "number",
                  max: kb.J,
                  value: null !== (Lb = Yb.voidDeathHeight) && void 0 !== Lb ? Lb : "",
                  onChange: bb => {
                    const Lb = parseInt(bb.target.value);
                    Vb("voidDeathHeight", Lb)
                  }
                }), (0, Nb.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: fb("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Nb.jsx)(zb, {
              label: fb("classic:worldBorder"),
              caption: fb("classic:worldBorderDescription"),
              disabled: mb,
              children: (0, Nb.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Nb.jsx)("input", {
                  type: "number",
                  min: kb.N,
                  max: kb.K,
                  placeholder: fb("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Qb = Yb.worldBorder) && void 0 !== Qb ? Qb : "",
                  onChange: bb => {
                    const Lb = parseInt(bb.target.value);
                    Vb("worldBorder", isNaN(Lb) ? null : Lb)
                  }
                }), (0, Nb.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: fb("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Nb.jsx)(zb, {
              label: fb("classic:disableMobs"),
              caption: fb("classic:disableMobsDescription"),
              disabled: mb,
              children: (0, Nb.jsx)(ib.g, {
                checked: Yb.disableMobs,
                setChecked: bb => Vb("disableMobs", bb),
                disabled: mb
              })
            })]
          }), (0, Nb.jsxs)(sb, {
            icon: "user-group",
            title: fb("worldBuilder:playerAndLobbySection"),
            disabled: !Sb,
            children: [(0, Nb.jsx)(zb, {
              label: fb("classic:disableKeepInventory"),
              caption: fb("classic:disableKeepInventoryDescription"),
              disabled: mb,
              children: (0, Nb.jsx)(ib.g, {
                checked: Yb.disableKeepInventory,
                setChecked: bb => Vb("disableKeepInventory", bb),
                disabled: mb
              })
            }), (0, Nb.jsx)(zb, {
              label: fb("classic:persistInventory"),
              caption: fb("classic:persistInventoryDescription"),
              disabled: mb,
              children: (0, Nb.jsx)(ab.e, {
                controlClassName: "ManageDropdown",
                options: Tb.k.map((bb => ({
                  value: bb,
                  label: Gb.g[bb]
                }))),
                value: Yb.persistInventory,
                onChange: bb => Vb("persistInventory", bb.value)
              })
            }), (0, Nb.jsx)(zb, {
              label: fb("classic:persistWorld"),
              caption: fb("classic:persistWorldDescription"),
              disabled: mb,
              children: (0, Nb.jsx)(ib.g, {
                checked: Yb.persistWorld,
                setChecked: bb => Vb("persistWorld", bb),
                disabled: mb
              })
            }), (0, Nb.jsx)(zb, {
              label: fb("classic:disableLobbySpawn"),
              caption: fb("classic:disableLobbySpawnDescription"),
              disabled: mb,
              children: (0, Nb.jsx)(ib.g, {
                checked: Yb.disableLobbySpawn,
                setChecked: bb => Vb("disableLobbySpawn", bb),
                disabled: mb
              })
            }), (0, Nb.jsx)(zb, {
              label: fb("classic:hideLobbyCode"),
              caption: fb("classic:hideLobbyCodeDescription"),
              disabled: mb,
              children: (0, Nb.jsx)(ib.g, {
                checked: Yb.hideLobbyCode,
                setChecked: bb => Vb("hideLobbyCode", bb),
                disabled: mb
              })
            })]
          })]
        }), (0, Nb.jsx)(sb, {
          icon: "layer-group",
          title: fb("worldBuilder:pluginsSection"),
          disabled: !Sb,
          children: (0, Nb.jsx)(lb.c, {
            callbacks: Ab,
            disabled: mb,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var gb = Qb(6968),
      Jb = Qb(1962),
      eb = Qb(1868),
      Kb = Qb(2713),
      pb = Qb(1400),
      Mb = Qb(6921),
      ob = Qb(6988),
      jb = Qb(1816),
      Ib = Qb(6985),
      Eb = Qb(6978);
    const Ob = 50,
      Bb = .3;
    async function hb(bb) {
      const Lb = await
      function(bb) {
        return new Promise(((Lb, Qb) => {
          const Yb = new FileReader;
          Yb.onload = () => Lb(Yb.result), Yb.onerror = Qb, Yb.readAsDataURL(bb)
        }))
      }(bb), Qb = await
      function(bb) {
        return new Promise(((Lb, Qb) => {
          const Yb = new Image;
          Yb.onload = () => Lb(Yb), Yb.onerror = () => Qb(new Error("Failed to load image")), Yb.src = bb
        }))
      }(Lb);
      if (Qb.naturalHeight > Qb.naturalWidth) throw new tb;
      const Yb = 1024 * Ob,
        {
          dataUrl: Vb,
          finalQuality: Hb
        } = function(bb, Lb) {
          const Qb = document.createElement("canvas");
          Qb.width = bb.naturalWidth, Qb.height = bb.naturalHeight, Qb.getContext("2d").drawImage(bb, 0, 0);
          let Yb = .92,
            Vb = Qb.toDataURL("image/jpeg", Yb);
          for (; .75 * Vb.length > Lb && Yb > .05;) Yb -= .05, Vb = Qb.toDataURL("image/jpeg", Yb);
          return {
            dataUrl: Vb,
            finalQuality: Yb
          }
        }(Qb, Yb);
      if (Math.ceil(.75 * Vb.length) > Yb) throw new Cb;
      return {
        base64Jpg: Vb,
        heavilyCompressed: Hb < Bb
      }
    }
    class tb extends Error {}
    class Cb extends Error {}

    function qb(bb) {
      var Lb;
      let {
        schematicId: Qb,
        hasReadUploadPolicy: Vb,
        onPolicyValidationError: fb,
        onThumbnailReady: mb
      } = bb;
      const {
        t: wb
      } = (0, rb.F)(), [Gb, Tb] = (0, Yb.useState)(null), [kb, ib] = (0, Yb.useState)(""), [ab, lb] = (0, Yb.useState)(""), [sb, xb] = (0, Yb.useState)(!0), [zb, Pb] = (0, Yb.useState)(!1), gb = (0, Yb.useRef)(!1), [Jb, eb] = (0, Yb.useState)(null), [Kb, pb] = (0, Yb.useState)(!1), [Mb, jb] = (0, Yb.useState)(!1), Ib = (0, Yb.useRef)(0), {
        getRootProps: Eb,
        getInputProps: Ob,
        isDragActive: Bb
      } = (0, ob.c)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async bb => {
          if (0 === bb.length) return;
          const Lb = bb[0],
            Qb = ++Ib.current;
          eb(null), pb(!1), Tb(null), ib(Lb.name);
          try {
            const bb = await hb(Lb);
            if (Qb !== Ib.current) return;
            Tb(bb), pb(bb.heavilyCompressed)
          } catch (Yb) {
            if (Qb !== Ib.current) return;
            eb(wb(Yb instanceof tb ? "thumbnail:portraitImagesNotAllowed" : Yb instanceof Cb ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), qb = kb.length <= 30 ? kb : `${kb.slice(0,27)}...`, ub = null !== (Lb = null === Gb || void 0 === Gb ? void 0 : Gb.base64Jpg) && void 0 !== Lb ? Lb : null, cb = ab.trim(), yb = cb.length >= Fb.h && cb.length <= Fb.g, Wb = Mb && !Gb && !Jb, Db = Mb && !yb;
      return (0, Nb.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Nb.jsxs)("div", {
          ...Eb({
            className: Xb()("ThumbnailUploadDropzone", {
              ActiveDrag: Bb,
              ValidationError: Wb
            })
          }),
          children: [(0, Nb.jsx)("input", {
            ...Ob()
          }), !Bb && ub ? (0, Nb.jsxs)(Nb.Fragment, {
            children: [(0, Nb.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Nb.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Nb.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Nb.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Nb.jsx)("img", {
                    src: ub,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Nb.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Nb.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Nb.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Nb.jsx)("img", {
                    src: ub,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Nb.jsxs)("div", {
              children: [(0, Nb.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: qb
              }), (0, Nb.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: wb("thumbnail:preview")
              })]
            })]
          }) : (0, Nb.jsxs)(Nb.Fragment, {
            children: [(0, Nb.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Nb.jsx)(Ab.b, {
                name: "image"
              })
            }), (0, Nb.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: wb("thumbnail:dragImageHere")
            })]
          })]
        }), Wb && (0, Nb.jsx)("div", {
          className: "ThumbnailUploadError",
          children: wb("thumbnail:imageRequired")
        }), (0, Nb.jsx)(Sb.d, {
          className: Xb()("ThumbnailUploadNameInput", {
            ValidationError: Db
          }),
          placeholderText: wb("thumbnail:thumbnailName"),
          defaultValue: ab,
          onValueChange: bb => {
            lb(bb)
          },
          maxLength: Fb.g
        }), Db && (0, Nb.jsx)("div", {
          className: "ThumbnailUploadError",
          children: wb("thumbnail:nameRequired", {
            min: Fb.h,
            max: Fb.g
          })
        }), (0, Nb.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Nb.jsx)("input", {
            type: "checkbox",
            checked: sb,
            onChange: bb => {
              xb(bb.target.checked)
            }
          }), wb("thumbnail:setAsThumbnailOnceApproved")]
        }), Kb && (0, Nb.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: wb("thumbnail:heavyCompressionWarning")
        }), Jb && (0, Nb.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Jb
        }), (0, Nb.jsx)(Hb.m, {
          disabled: zb,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (jb(!0), !gb.current && Gb && yb && Vb) {
              gb.current = !0, Pb(!0), eb(null);
              try {
                await mb(Gb.base64Jpg, cb, sb ? Qb : null)
              } catch (bb) {
                eb(bb.errorMessageForUser ? wb(bb.errorMessageForUser, bb.errorMessageTranslationParams) : wb("thumbnail:failedToUploadImage"))
              } finally {
                gb.current = !1, Pb(!1)
              }
            } else Vb || fb()
          },
          children: wb(zb ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const ub = 2e3;

    function cb(bb) {
      let {
        schematicId: Lb,
        ownedThumbnailCount: Qb,
        onClose: Vb,
        onThumbnailReady: Hb
      } = bb;
      const {
        t: Sb
      } = (0, rb.F)(), {
        userContext: mb
      } = (0, pb.e)(), [wb, Gb] = (0, Yb.useState)(!1), [Tb, kb] = (0, Yb.useState)(!1), [ib, ab] = (0, Yb.useState)(!1), lb = (0, Yb.useRef)(), {
        loading: sb,
        eligibility: xb
      } = (0, Ib.e)(), zb = (0, Ib.h)();
      (0, Yb.useEffect)((() => () => {
        clearTimeout(lb.current)
      }), []);
      const Pb = [];
      mb.isLoggedIn() || Pb.push(Sb("thumbnail:mustBeLoggedInToUpload")), Qb >= Fb.R && Pb.push(Sb("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Fb.R
      }));
      const gb = null === xb || void 0 === xb ? void 0 : xb.thumbnailUploadWait;
      if (gb && Pb.push(zb("accountAge" === gb.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", gb.until)), !wb && Pb.length > 0) return (0, Nb.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, Nb.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Sb("thumbnail:cannotUploadThumbnail")
        }), Pb.map((bb => (0, Nb.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, Nb.jsx)(Ab.b, {
            name: "triangle-exclamation"
          }), (0, Nb.jsx)("span", {
            children: bb
          })]
        }, bb)))]
      });
      if (sb) return (0, Nb.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, Nb.jsx)(fb.c, {})
      });
      return (0, Nb.jsxs)("div", {
        className: Xb()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: wb
        }),
        children: [wb && (0, Nb.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, Nb.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, Nb.jsx)(Ab.b, {
              name: "check"
            }), (0, Nb.jsx)(jb.b, {})]
          }), (0, Nb.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: Sb("thumbnail:thumbnailUploaded")
          })]
        }), (0, Nb.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Sb("thumbnail:uploadThumbnail")
        }), (0, Nb.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, Nb.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, Nb.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: Sb("thumbnail:chooseImage", {
                maxSizeKb: Ob
              })
            }), (0, Nb.jsx)(qb, {
              schematicId: Lb,
              hasReadUploadPolicy: Tb,
              onPolicyValidationError: () => {
                ab(!0)
              },
              onThumbnailReady: async (bb, Lb, Qb) => {
                await Hb(bb, Lb, Qb), Gb(!0), lb.current = setTimeout(Vb, ub)
              }
            })]
          }), (0, Nb.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, Nb.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: Sb("thumbnail:uploadPolicy")
            }), (0, Nb.jsx)(Eb.c, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, Nb.jsxs)("label", {
              className: Xb()("ThumbnailUploadCheckbox Policy", {
                ValidationError: ib && !Tb
              }),
              children: [(0, Nb.jsx)("input", {
                type: "checkbox",
                checked: Tb,
                onChange: bb => {
                  kb(bb.target.checked)
                }
              }), Sb("thumbnail:agreeToUploadPolicy")]
            }), ib && !Tb && (0, Nb.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: Sb("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function yb(bb) {
      let {
        imageUrl: Lb,
        thumbnailName: Qb,
        onClose: Yb
      } = bb;
      const {
        t: Vb
      } = (0, rb.F)();
      return (0, Nb.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Nb.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: Vb("thumbnail:deleteThumbnail")
        }), (0, Nb.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Lb && (0, Nb.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Lb,
            alt: Qb
          }), (0, Nb.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Qb
          })]
        }), (0, Nb.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Vb("thumbnail:deleteThumbnailConfirmation")
        }), (0, Nb.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Nb.jsxs)(Hb.S, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Yb(!0),
            children: [(0, Nb.jsx)(Ab.b, {
              name: "trash-can"
            }), " ", Vb("general:delete")]
          }), (0, Nb.jsx)(Hb.f, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Yb(!1),
            children: Vb("general:cancel")
          })]
        })]
      })
    }
    var Wb = Qb(134);
    const Db = ["thumbnail:policyFollowGuidelines"],
      Ub = {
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
          policyRows: Db,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Db,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Db,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Zb(bb) {
      let {
        rejectedThumbnails: Lb,
        isAcknowledging: Qb,
        onAcknowledge: Yb
      } = bb;
      const {
        t: Vb
      } = (0, rb.F)();
      return (0, Nb.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Nb.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Vb("thumbnail:rejectedByModerators")
        }), Lb.map((bb => (0, Nb.jsx)(nb, {
          rejected: bb
        }, bb.thumbnail.id))), (0, Nb.jsx)(Hb.m, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Yb,
          disabled: Qb,
          children: Qb ? (0, Nb.jsx)(fb.c, {}) : Vb("thumbnail:gotIt")
        })]
      })
    }

    function nb(bb) {
      var Lb;
      let {
        rejected: {
          thumbnail: Qb,
          rejection: Yb
        }
      } = bb;
      const {
        t: Vb
      } = (0, rb.F)(), Hb = null !== (Lb = (0, Wb.b)(Ub, Yb.policyId)) && void 0 !== Lb ? Lb : Ub["custom-game-bad-thumbnail"], Sb = new Date(Yb.at).toLocaleDateString();
      return (0, Nb.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Nb.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Qb.preview && (0, Nb.jsx)("img", {
            src: Qb.preview,
            alt: Qb.name
          }), null === Qb.preview && (0, Nb.jsx)(Ab.b, {
            name: "image-slash"
          })]
        }), (0, Nb.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Nb.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Qb.name
          }), (0, Nb.jsx)("div", {
            children: null !== Yb.gameName ? Vb("thumbnail:rejectedGameAndDate", {
              game: Yb.gameName,
              date: Sb
            }) : Sb
          }), null !== Yb.reason && (0, Nb.jsx)("div", {
            children: Vb("creatorModeration:moderatorNote", {
              reason: Yb.reason
            })
          }), Hb.policyRows.length > 0 && (0, Nb.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Hb.policyRows.map((bb => (0, Nb.jsxs)("li", {
              children: [(0, Nb.jsx)(Ab.b, {
                name: "x"
              }), (0, Nb.jsx)("span", {
                children: Vb(bb)
              })]
            }, bb)))
          }), (0, Nb.jsxs)("div", {
            children: [null !== Hb.example && null === Yb.reason && `${Vb(Hb.example)} `, Vb(Hb.fix)]
          })]
        })]
      })
    }
    var vb = Qb(1484);

    function Rb(bb) {
      return null !== bb.preview ? bb.preview : bb.approved ? `${vb.clientSideServerUrls.s3Url}/${(0,Jb.i)(bb.id)}` : null
    }

    function db(bb) {
      return null !== bb.pendingKey ? {
        pendingKey: bb.pendingKey
      } : {
        thumbnailId: bb.id
      }
    }

    function bL(bb) {
      var Lb, Qb;
      let {
        schematicData: Sb,
        updateSchematicData: mb,
        publishFormEnabled: Fb,
        onClose: wb
      } = bb;
      const {
        t: Gb
      } = (0, rb.F)(), {
        userContext: Tb,
        isUserContextUpdating: kb
      } = (0, pb.e)(), ib = (0, Kb.e)(), [ab, lb] = (0, Yb.useState)([]), [sb, xb] = (0, Yb.useState)([]), [zb, Pb] = (0, Yb.useState)(!0), [gb, Jb] = (0, Yb.useState)(!1), [ob, jb] = (0, Yb.useState)(null !== (Lb = Sb.customThumbnailId) && void 0 !== Lb ? Lb : null), [Ib, Eb] = (0, Yb.useState)(null), Ob = (0, Yb.useRef)(null !== (Qb = Sb.customThumbnailId) && void 0 !== Qb ? Qb : null), Bb = (0, Yb.useRef)(0), hb = (0, Yb.useRef)(null), tb = (0, Yb.useRef)(null), Cb = (0, Yb.useRef)(null), qb = (0, Yb.useRef)(!1);

      function ub(bb, Lb) {
        Cb.current && (clearTimeout(Cb.current), Cb.current = null), Eb(bb), null !== bb && Lb && (Cb.current = setTimeout((() => {
          Eb(null), Cb.current = null
        }), 5e3))
      }(0, Yb.useEffect)((() => () => {
        clearTimeout(tb.current), clearTimeout(Cb.current)
      }), []);
      const Wb = (0, Yb.useCallback)((() => {
        Pb(!0), eb.c.getOwnedThumbnails(Tb).then((bb => {
          const Lb = [],
            Qb = [];
          for (const Yb of bb.thumbnails) Yb.rejection ? Lb.push({
            thumbnail: Yb,
            rejection: Yb.rejection
          }) : Qb.push(Yb);
          Lb.sort(((bb, Lb) => Lb.rejection.at - bb.rejection.at)), Qb.sort(((bb, Lb) => {
            const Qb = bb.approved ? 1 : 0,
              Yb = (Lb.approved ? 1 : 0) - Qb;
            return 0 !== Yb ? Yb : Lb.lastUpdatedAt - bb.lastUpdatedAt
          })), xb(Lb), lb(Qb)
        })).catch((bb => {
          console.error("Failed to fetch thumbnails:", bb)
        })).finally((() => {
          Pb(!1)
        }))
      }), [Tb]);
      async function Db(bb, Lb, Qb) {
        return eb.c.uploadSchematicThumbnail(Tb, bb, Lb, Qb).then((() => {
          ub({
            text: Gb("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Wb()
        }))
      }

      function Ub() {
        Bb.current = Date.now(), tb.current = null;
        const bb = hb.current;
        hb.current = null, ub({
          text: Gb("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), eb.c.setSchematicThumbnail(Tb, Sb.schematicId, bb).then((() => {
          ib.current && (ub({
            text: Gb("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Ob.current = bb, mb("customThumbnailId", bb), mb("customThumbnailBlurhash", void 0), mb("customThumbnailVariants", void 0))
        })).catch((bb => {
          ib.current && (ub({
            text: bb.errorMessageForUser ? Gb(bb.errorMessageForUser, bb.errorMessageTranslationParams) : Gb("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), jb(Ob.current))
        }))
      }

      function nb(bb) {
        jb(bb), hb.current = bb;
        const Lb = Date.now() - Bb.current;
        Lb >= 1e3 ? Ub() : (ub({
          text: Gb("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), tb.current || (tb.current = setTimeout((() => {
          Ub()
        }), 1e3 - Lb)))
      }
      return (0, Yb.useEffect)((() => {
        !1 === kb && Wb()
      }), [kb, Wb]), (0, Nb.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Nb.jsxs)("div", {
          className: "SectionTitle",
          children: [Gb("thumbnail:gameThumbnail"), Ib && (0, Nb.jsx)("span", {
            className: Xb()("ThumbnailActionMsg", `ThumbnailActionMsg--${Ib.type}`),
            children: Ib.text
          })]
        }), (0, Nb.jsxs)("div", {
          className: "SectionBody",
          children: [sb.length > 0 && (0, Nb.jsx)(Zb, {
            rejectedThumbnails: sb,
            isAcknowledging: gb,
            onAcknowledge: async function() {
              Jb(!0);
              const bb = await Promise.allSettled(sb.map((bb => {
                let {
                  thumbnail: Lb
                } = bb;
                return eb.c.deleteSchematicThumbnail(Tb, db(Lb))
              })));
              if (!ib.current) return;
              Jb(!1);
              const Lb = bb.filter((bb => "rejected" === bb.status));
              Lb.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Lb), ub({
                text: Gb("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Wb()
            }
          }), (0, Nb.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Nb.jsxs)("div", {
              className: Xb()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === ob
              }),
              onClick: () => nb(null),
              children: [(0, Nb.jsx)(Mb.d, {
                game: {
                  schematicId: Sb.schematicId,
                  imageBlurhash: Sb.imageBlurhash
                }
              }), (0, Nb.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Gb("general:default")
              })]
            }), zb && (0, Nb.jsx)(fb.c, {}), ab.map((bb => {
              var Lb;
              const Qb = Rb(bb);
              return (0, Nb.jsxs)("div", {
                className: Xb()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: bb.approved && ob === bb.id,
                  ThumbnailGridItemPending: !bb.approved
                }),
                onClick: () => {
                  bb.approved && nb(bb.id)
                },
                children: [null !== Qb && (0, Nb.jsx)("img", {
                  src: Qb,
                  alt: bb.name
                }), (0, Nb.jsx)(Hb.S, {
                  className: "ThumbnailDeleteButton",
                  onClick: Lb => async function(bb, Lb) {
                    bb.stopPropagation();
                    const Qb = await Vb.NotificationProvider.showCustomPopup({
                        body: bb => (0, Nb.jsx)(yb, {
                          imageUrl: Rb(Lb),
                          thumbnailName: Lb.name,
                          onClose: Lb => {
                            Lb && (qb.current = !0), bb()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: wb
                      }).getResult(),
                      Yb = qb.current;
                    qb.current = !1, Yb && !0 === Qb && (ib.current && ub({
                      text: Gb("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), eb.c.deleteSchematicThumbnail(Tb, db(Lb)).then((() => {
                      ib.current && (ub({
                        text: Gb("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Lb.id && Ob.current === Lb.id && nb(null), Wb())
                    })).catch((bb => {
                      ib.current && ub({
                        text: bb.errorMessageForUser ? Gb(bb.errorMessageForUser, bb.errorMessageTranslationParams) : Gb("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Lb, bb),
                  children: (0, Nb.jsx)(Ab.b, {
                    name: "trash-can"
                  })
                }), bb.approved && (0, Nb.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: bb.name
                }), !bb.approved && (0, Nb.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Nb.jsx)(Ab.b, {
                    name: "hourglass-clock"
                  })
                }), !bb.approved && (0, Nb.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [bb.name, (0, Nb.jsx)("br", {}), Gb("thumbnail:pendingApproval")]
                })]
              }, null !== (Lb = bb.id) && void 0 !== Lb ? Lb : bb.pendingKey)
            })), (0, Nb.jsxs)("div", {
              className: Xb()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Fb
              }),
              onClick: () => {
                Fb && function(bb) {
                  let {
                    schematicId: Lb,
                    ownedThumbnailCount: Qb,
                    onThumbnailReady: Yb,
                    onClose: Hb
                  } = bb;
                  Vb.NotificationProvider.showCustomPopup({
                    body: bb => (0, Nb.jsx)(cb, {
                      schematicId: Lb,
                      ownedThumbnailCount: Qb,
                      onClose: bb,
                      onThumbnailReady: Yb
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Hb,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Sb.schematicId,
                  ownedThumbnailCount: ab.length,
                  onThumbnailReady: Db,
                  onClose: wb
                })
              },
              children: [(0, Nb.jsx)(Ab.b, {
                name: "plus"
              }), (0, Nb.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Gb("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var LL = Qb(2737),
      QL = Qb(7019),
      YL = Qb(7023),
      VL = Qb(7064);

    function HL(bb) {
      let {
        schematicData: Lb,
        setTexturePack: Qb,
        initializeTexturePack: Vb,
        publishFormEnabled: Hb
      } = bb;
      const {
        t: Sb
      } = (0, rb.F)(), [fb, mb] = (0, Yb.useState)(null), [Ab, Fb] = (0, Yb.useState)(null), [wb, Gb] = (0, Yb.useState)(!1), Tb = (0, Kb.e)(), kb = Hb && !wb, ib = Lb.customTexturePackKey;

      function ab(bb) {
        var Lb;
        mb(bb.metaData.id), Fb(null !== (Lb = bb.metaData.fromFolderName) && void 0 !== Lb ? Lb : null), (bb.metaData.id !== LL.p.CUSTOM || bb.metaData.fromFolderName) && Qb(bb)
      }
      return (0, Yb.useEffect)((() => {
        ib && (Gb(!0), (0, QL.b)(ib).then((bb => {
          var Lb;
          Tb.current && (bb ? (mb(bb.metaData.id), Fb(null !== (Lb = bb.metaData.fromFolderName) && void 0 !== Lb ? Lb : null), Vb(bb)) : console.error(`No texture pack at ${ib}`))
        })).catch((bb => {
          console.error("Error fetching texture pack: ", bb)
        })).finally((() => {
          Gb(!1)
        })))
      }), [ib, Vb, Tb]), (0, Nb.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Nb.jsx)("div", {
          className: "SectionTitle",
          children: Sb("customTexturePack:customTexturePack")
        }), (0, Nb.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Nb.jsx)("div", {
            className: Xb()("TexturePack", {
              Selected: null === fb && !wb,
              Disabled: !kb
            }),
            onClick: () => {
              kb && (mb(null), Qb(null), Fb(null))
            },
            children: (0, Nb.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(LL.p).map((bb => (0, Nb.jsx)(YL.f, {
            id: bb,
            isSelected: bb === fb,
            setSelected: ab,
            disabled: !kb
          }, bb)))]
        }), fb === LL.p.CUSTOM && (0, Nb.jsx)(VL.b, {
          folderName: Ab,
          onTexturePackUpdated: ab,
          disabled: !kb,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var SL = Qb(7085);

    function rL(bb) {
      var Lb;
      let {
        gameCategory: Qb,
        setGameCategory: Yb,
        disabled: Vb
      } = bb;
      const Sb = null !== (Lb = (0, Gb.ob)(Qb)) && void 0 !== Lb ? Lb : "other";
      return (0, Nb.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Nb.jsx)(ib.d, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Vb,
          children: (0, Nb.jsx)(ab.e, {
            options: Gb.ab.map((bb => ({
              value: bb,
              label: Gb.Y[bb]
            }))),
            value: Sb,
            onChange: bb => {
              bb.value !== Sb && Yb(Gb.T[bb.value][0])
            }
          })
        }), (0, Nb.jsx)(ib.d, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Vb,
          children: (0, Nb.jsx)("div", {
            className: "GameCategoryOptions",
            children: Gb.T[Sb].map((bb => (0, Nb.jsx)(Hb.ab, {
              active: bb === Qb,
              onClick: () => {
                Yb(bb)
              },
              children: (0, Gb.kb)(bb)
            }, bb)))
          })
        })]
      })
    }
    var fL = Qb(6972);

    function mL(bb) {
      let {
        editor: Lb,
        onClose: Qb
      } = bb;
      const {
        t: Yb
      } = (0, rb.F)(), {
        schematicData: Vb,
        updateSchematicData: Hb,
        publishFormEnabled: fb,
        formEnabled: mb
      } = Lb;
      return (0, Nb.jsxs)(Nb.Fragment, {
        children: [(0, Nb.jsxs)(sb, {
          icon: "pen-to-square",
          title: Yb("worldBuilder:basicsSection"),
          disabled: !mb,
          children: [(0, Nb.jsx)(xb, {
            label: Yb("general:name"),
            caption: Yb("worldBuilder:schematicNameTagsHint"),
            children: (0, Nb.jsx)(Sb.d, {
              className: "SchematicPageName",
              defaultValue: Vb.name,
              onValueChange: bb => Hb("name", bb),
              placeholderText: Yb("worldBuilder:schematicNamePlaceholder"),
              maxLength: Fb.lb
            })
          }), (0, Nb.jsx)(xb, {
            label: Yb("general:description"),
            children: (0, Nb.jsx)(Sb.d, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Vb.description,
              onValueChange: bb => Hb("description", bb),
              placeholderText: Yb("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Fb.kb
            })
          }), (0, Nb.jsx)(rL, {
            gameCategory: Vb.gameCategory,
            setGameCategory: bb => Hb("gameCategory", bb),
            disabled: !fb
          }), !0 === Vb.gamePublished && (0, Nb.jsx)(bL, {
            schematicData: Vb,
            updateSchematicData: Hb,
            publishFormEnabled: fb,
            onClose: function() {
              null === Qb || void 0 === Qb || Qb()
            }
          }), (0, Nb.jsx)(fL.d, {})]
        }), (0, Nb.jsx)(Pb, {
          schematicData: Vb,
          updateSchematicData: Hb,
          publishFormEnabled: fb,
          formEnabled: mb
        }), !0 === Vb.gamePublished && (0, Nb.jsx)(sb, {
          icon: "palette",
          title: Yb("worldBuilder:texturePackSection"),
          disabled: !mb,
          children: (0, Nb.jsx)(HL, {
            schematicData: Vb,
            setTexturePack: Lb.setTexturePack,
            initializeTexturePack: Lb.initializeTexturePack,
            publishFormEnabled: fb
          })
        })]
      })
    }

    function AL(bb) {
      let {
        editor: Lb
      } = bb;
      const {
        t: Qb
      } = (0, rb.F)(), {
        schematicData: Yb,
        formEnabled: Vb,
        hasUnsavedChanges: Sb,
        publishSuspendedUntil: Fb
      } = Lb, wb = (0, Ib.j)(), Xb = !0 === Yb.gamePublished ? Fb : null, Gb = Vb && Sb && null === Xb;
      return (0, Nb.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Xb && (0, Nb.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: wb(Xb)
        }), Vb && Sb && null === Xb && (0, Nb.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Nb.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Qb("worldBuilder:unsavedChanges")]
        }), (0, Nb.jsx)(mb.d, {
          tooltipInner: (0, Nb.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Qb(Vb && !Sb ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Nb.jsxs)(Hb.e, {
            className: "SaveChangesButton",
            onClick: () => Lb.saveSchematic(Yb.gamePublished),
            disabled: !Gb,
            children: [(0, Nb.jsxs)("span", {
              className: Vb ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Nb.jsx)(Ab.b, {
                name: "wrench"
              }), " ", Qb("worldBuilder:saveChanges")]
            }), !Vb && (0, Nb.jsx)(fb.c, {})]
          })
        })]
      })
    }

    function FL(bb) {
      let {
        schematic: Lb,
        onSchematicUpdate: Qb,
        onClose: Vb,
        inSourceWorld: Sb,
        presetGameCategory: fb
      } = bb;
      const {
        t: mb
      } = (0, rb.F)();

      function Ab() {
        null === Vb || void 0 === Vb || Vb()
      }
      const Fb = (0, SL.b)(Lb, {
        onNavigateAway: Ab,
        inSourceWorld: Sb,
        presetGameCategory: fb
      });
      return (0, Yb.useEffect)((() => {
        null === Qb || void 0 === Qb || Qb(Fb.schematicData)
      }), [Fb.schematicData, Qb]), (0, Nb.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Nb.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Nb.jsx)(Hb.c, {
            onClick: Ab,
            children: mb("worldBuilder:back")
          }), (0, Nb.jsx)(sb, {
            icon: "rocket-launch",
            title: mb("worldBuilder:actionsSection"),
            disabled: !Fb.formEnabled,
            children: (0, Nb.jsx)(gb.c, {
              editor: Fb
            })
          }), (0, Nb.jsx)(mL, {
            editor: Fb,
            onClose: Ab
          })]
        }), (0, Nb.jsx)(AL, {
          editor: Fb
        })]
      })
    }

    function wL(bb) {
      let {
        schematic: Lb,
        onSchematicUpdate: Qb,
        onClose: Yb,
        inSourceWorld: Hb,
        presetGameCategory: Sb
      } = bb;
      Vb.NotificationProvider.showCustomPopup({
        body: bb => (0, Nb.jsx)(FL, {
          schematic: Lb,
          onSchematicUpdate: Qb,
          onClose: bb,
          inSourceWorld: Hb,
          presetGameCategory: Sb
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Yb,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6968: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Xb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1477),
      Sb = Qb(1729),
      rb = Qb(1811),
      fb = Qb(1710),
      mb = Qb(1821),
      Ab = Qb(6972),
      Fb = Qb(6985),
      wb = Qb(1569);

    function Xb(bb) {
      let {
        editor: Lb,
        className: Qb,
        publishRefusal: Yb = null
      } = bb;
      const {
        t: Xb
      } = (0, Hb.F)(), {
        schematicData: Gb,
        formEnabled: Tb,
        publishFormEnabled: kb,
        publishSuspendedUntil: ib
      } = Lb, ab = !Tb || !kb, lb = (0, Fb.j)();
      return (0, wb.jsxs)("div", {
        className: Vb()("PublishButtonContainer", Qb),
        children: [Lb.canEditSourceWorld && (0, wb.jsxs)(rb.e, {
          onClick: Lb.editSourceWorld,
          disabled: !Tb,
          children: [(0, wb.jsx)(Sb.b, {
            name: "edit"
          }), " ", Xb("worldBuilder:editSourceWorld")]
        }), !Gb.gamePublished && (0, wb.jsx)(fb.d, {
          tooltipInner: (0, wb.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Yb && void 0 !== Yb ? Yb : Xb("worldBuilder:publishAsGameDescription")
          }),
          children: (0, wb.jsxs)(rb.m, {
            onClick: () => Lb.saveSchematic(!0),
            disabled: ab || null !== Yb || null !== ib,
            children: [(0, wb.jsx)(Sb.b, {
              name: "rocket-launch"
            }), " ", Xb("worldBuilder:publishAsGame"), " ", (0, wb.jsx)(Sb.b, {
              name: "info-circle"
            })]
          })
        }), !0 === Gb.gamePublished && (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsx)(fb.d, {
            tooltipInner: (0, wb.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Xb("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, wb.jsxs)(rb.S, {
              onClick: Lb.unpublishSchematic,
              disabled: ab,
              children: [(0, wb.jsx)(Sb.b, {
                name: "rocket-launch"
              }), " ", Xb("worldBuilder:unpublishAsGame"), " ", (0, wb.jsx)(Sb.b, {
                name: "info-circle"
              })]
            })
          }), (0, wb.jsxs)(rb.e, {
            onClick: Lb.playGame,
            disabled: ab,
            children: [(0, wb.jsx)(Sb.b, {
              name: "joystick"
            }), " ", Xb("general:playGame")]
          })]
        }), !Tb && (0, wb.jsx)(mb.c, {
          loaderType: "Secondary"
        }), !Gb.gamePublished && null !== ib && (0, wb.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: lb(ib)
        }), Lb.askingPublishingPolicy && (0, wb.jsx)(Ab.c, {
          onAnswer: Lb.answerPublishingPolicy
        })]
      })
    }
  },
  7019: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      f: () => Hb
    });
    var Yb = Qb(1484),
      Vb = Qb(1868);
    async function Hb(bb, Lb) {
      try {
        return await Vb.c.getGame(bb, Lb, !0)
      } catch (Qb) {
        if ((0, Vb.f)(Qb)) throw Qb;
        return console.error("Failed to get game, asking again", Qb), await Vb.c.getGame(bb, Lb, !0)
      }
    }
    async function Sb(bb) {
      const Lb = await fetch(`${Yb.clientSideServerUrls.s3Url}/${bb}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Lb.status || 403 === Lb.status) return null;
      if (!Lb.ok) throw new Error(`Failed to download the texture pack (${Lb.status})`);
      return await Lb.json()
    }
  },
  6985: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      h: () => fb,
      j: () => mb
    });
    var Yb = Qb(73),
      Vb = Qb(1868),
      Hb = Qb(1477),
      Sb = Qb(1400);

    function rb() {
      let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Lb
      } = (0, Sb.e)(), [Qb, Hb] = (0, Yb.useState)((() => ({
        loading: bb && Lb.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Yb.useEffect)((() => {
          if (!bb || !Lb.isLoggedIn()) return void Hb({
            loading: !1,
            eligibility: null
          });
          let Qb = !1;
          return Vb.c.getCreatorEligibility(Lb).then((bb => {
            Qb || Hb({
              loading: !1,
              eligibility: bb
            })
          })).catch((bb => {
            console.warn("Failed to load creator eligibility", bb), Qb || Hb({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Qb = !0
          }
        }), [Lb, bb]), null === Qb.eligibility) return Qb;
      const rb = Date.now(),
        {
          thumbnailUploadWait: fb,
          publishSuspendedUntil: mb
        } = Qb.eligibility;
      return {
        loading: Qb.loading,
        eligibility: {
          thumbnailUploadWait: null !== fb && fb.until > rb ? fb : null,
          publishSuspendedUntil: null !== mb && mb > rb ? mb : null
        }
      }
    }

    function fb() {
      const {
        t: bb,
        selectedLanguage: Lb
      } = (0, Hb.F)();
      return (Qb, Yb) => bb(Qb, {
        date: (0, Hb.f)(Lb.code, Qb, Yb, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function mb() {
      const {
        t: bb,
        selectedLanguage: Lb
      } = (0, Hb.F)();
      return Qb => {
        const Yb = "worldBuilder:publishSuspended";
        return bb(Yb, {
          date: (0, Hb.f)(Lb.code, Yb, Qb, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7085: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => lb
    });
    var Yb = Qb(73),
      Vb = Qb(125),
      Hb = Qb(760),
      Sb = Qb(725),
      rb = Qb(3541),
      fb = Qb(1919),
      mb = Qb(23),
      Ab = Qb(2415),
      Fb = Qb(1868),
      wb = Qb(6168),
      Xb = Qb(1694),
      Gb = Qb(2033),
      Tb = Qb(1400),
      kb = Qb(1889),
      ib = Qb(6985);

    function ab(bb, Lb) {
      return {
        schematicId: bb.schematicId,
        name: bb.name,
        description: bb.description,
        gamePublished: Lb,
        gameCategory: bb.gameCategory,
        defaultGamemode: bb.defaultGamemode,
        voidDeathHeight: bb.voidDeathHeight,
        disableKeepInventory: bb.disableKeepInventory,
        disableTpRequests: bb.disableTpRequests,
        disableLobbySpawn: bb.disableLobbySpawn,
        disableMobs: bb.disableMobs,
        disableSpawnProtection: bb.disableSpawnProtection,
        disableFallDamage: bb.disableFallDamage,
        worldBorder: bb.worldBorder,
        hideLobbyCode: bb.hideLobbyCode,
        enableSmpMarketplace: bb.enableSmpMarketplace,
        enableSurvivalGuns: bb.enableSurvivalGuns,
        enableSpawnReset: bb.enableSpawnReset,
        enableDayNight: bb.enableDayNight,
        persistWorld: bb.persistWorld,
        persistInventory: bb.persistInventory
      }
    }

    function lb(bb) {
      var Lb, Qb;
      let {
        onNavigateAway: lb,
        inSourceWorld: Nb = !1,
        canManage: sb = !0,
        presetGameCategory: xb = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: zb
      } = (0, Tb.e)(), Pb = (0, kb.useNavigatePreserveSearch)(), [gb, Jb] = (0, Yb.useState)({
        ...bb,
        gameCategory: null !== xb && void 0 !== xb ? xb : bb.gameCategory
      }), [eb, Kb] = (0, Yb.useState)("Enter"), [pb, Mb] = (0, Yb.useState)(void 0), [ob, jb] = (0, Yb.useState)(!1), Ib = (0, Yb.useRef)(ab(bb, bb.gamePublished)), Eb = (0, Yb.useRef)(void 0), Ob = "Enter" === eb, Bb = null !== (Lb = null === (Qb = (0, ib.e)(sb).eligibility) || void 0 === Qb ? void 0 : Qb.publishSuspendedUntil) && void 0 !== Lb ? Lb : null, hb = zb.playerHasRank("developer") || zb.playerHasRank("admin") || "Enter" === eb && !1 !== gb.schematicContainsSpawnBlock, tb = void 0 !== pb && pb !== Eb.current || JSON.stringify(ab(gb, gb.gamePublished)) !== JSON.stringify(Ib.current);

      function Cb(bb, Lb) {
        Jb((Qb => ({
          ...Qb,
          [bb]: Lb
        })))
      }
      const qb = (0, Yb.useCallback)((bb => {
        Eb.current = bb, Mb(bb)
      }), []);

      function ub() {
        return (0, fb.x)((0, Hb.A)(gb.schematicId), gb)
      }

      function cb(bb, Lb) {
        Kb("Loading");
        const Qb = ab(gb, bb),
          Yb = pb !== Eb.current ? pb : void 0;
        Fb.c.updateSchematic(zb, Qb, Yb, Lb).then((Lb => {
          let {
            customTexturePackKey: Yb
          } = Lb;
          Kb("Success"), Cb("customTexturePackKey", Yb), Ib.current = Qb, Eb.current = void 0, Mb(void 0), !bb || gb.gamePublished || lb || Gb.h.showGamePublished(gb.name, ub()), setTimeout((() => {
            Cb("gamePublished", bb), Kb("Enter")
          }), 1e3)
        })).catch((bb => {
          if (bb instanceof Sb.c && bb.errorMessageForUser === rb.H && void 0 === Lb) return Kb("Enter"), void jb(!0);
          var Qb;
          (console.error("Failed to save schematic:", bb), Kb("Error"), bb instanceof Sb.c && bb.errorMessageForUser) && Xb.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: bb.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Qb = bb.errorMessageTranslationParams) && void 0 !== Qb ? Qb : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            Kb("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: gb,
        updateSchematicData: Cb,
        setTexturePack: Mb,
        initializeTexturePack: qb,
        updateState: eb,
        formEnabled: Ob,
        publishFormEnabled: hb,
        hasUnsavedChanges: tb,
        publishSuspendedUntil: Bb,
        canEditSourceWorld: !Nb,
        saveSchematic: cb,
        unpublishSchematic: function() {
          Xb.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((bb => {
            !0 === bb && cb(!1)
          }))
        },
        askingPublishingPolicy: ob,
        answerPublishingPolicy: function(bb) {
          jb(!1), bb && cb(!0, rb.K)
        },
        editSourceWorld: function() {
          Kb("Loading"), wb.d.getSourceWorld(gb.schematicId).then((bb => {
            Ab.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, mb.i)("other"), Pb((0, Vb.b)("classic", bb)), null === lb || void 0 === lb || lb()
          })).catch((bb => {
            console.error("Failed to get source world:", bb), Kb("Error"), setTimeout((() => {
              Kb("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Ab.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Pb(ub()), null === lb || void 0 === lb || lb()
        }
      }
    }
  },
  6950: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);