export const id = 152;
export const ids = [152];
export const modules = {
  7931: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      g: () => tw,
      i: () => Qw
    });
    var Fw = Uw(1597),
      Dw = (Uw(7935), Uw(1527)),
      uw = Uw(1390),
      jw = Uw.n(uw),
      pw = Uw(1825),
      ow = (Uw(76), Uw(6783)),
      Lw = Uw(1853),
      Kw = Uw(1428);

    function tw(ww) {
      let {
        children: Pw,
        label: Uw,
        className: uw,
        circleInfoText: ow,
        disabled: tw,
        onLabelClick: ew
      } = ww;
      const {
        t: Qw
      } = (0, Dw.F)(), hw = (0, Kw.jsxs)(Fw.d, {
        level: 2,
        surface: "panel",
        className: jw()("Label", {
          ClickableLabel: void 0 !== ew
        }),
        onClick: ew,
        children: [Qw(Uw), ow && (0, Kw.jsx)(Lw.b, {
          name: "circle-info"
        })]
      });
      return (0, Kw.jsxs)("div", {
        className: jw()("LabeledInput", {
          [uw]: uw,
          DisabledLabelInput: tw
        }),
        children: [ow && (0, Kw.jsx)(pw.f, {
          tooltipInner: (0, Kw.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Qw(ow)
          }),
          children: hw
        }), !ow && hw, Pw]
      })
    }

    function ew(ww) {
      let {
        checked: Pw,
        setChecked: Uw,
        disabled: Dw = !1,
        ariaLabel: uw
      } = ww;
      return (0, Kw.jsx)(Fw.d, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Dw || void 0,
        onClick: ww => {
          Dw || Uw(!Pw)
        },
        children: (0, Kw.jsx)(ow.b, {
          checked: Pw,
          onChange: ww => {
            Uw(ww.target.checked)
          },
          disabled: Dw,
          ariaLabel: uw
        })
      })
    }

    function Qw(ww) {
      let {
        checked: Pw,
        setChecked: Uw,
        disabled: Fw
      } = ww;
      return (0, Kw.jsx)("div", {
        className: jw()("SwitchContainer", {
          SwitchContainerDisabled: Fw
        }),
        onClick: () => {
          Fw || Uw(!Pw)
        },
        children: (0, Kw.jsx)(ow.b, {
          checked: Pw,
          onChange: ww => {
            Uw(ww.target.checked)
          },
          disabled: !!Fw
        })
      })
    }
  },
  7939: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(7080),
      jw = Uw(1527),
      pw = Uw(1597),
      ow = Uw(1428);
    const Lw = [...uw.n, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Kw(ww) {
      const {
        disabled: Pw,
        hideWrapper: Uw
      } = ww, {
        t: Fw
      } = (0, jw.F)(), Dw = (ww.advancedMode ? Lw.map((Pw => [Pw, ww.callbacks[Pw]])) : uw.n.map((Pw => [Pw, ww.callbacks[Pw]]))).map((ww => {
        let [Uw, Fw] = ww;
        return (0, ow.jsx)(tw, {
          plugin: Uw,
          callbacks: Fw,
          disabled: Pw
        }, Uw)
      }));
      return Uw ? (0, ow.jsx)("div", {
        className: "PluginsGrid",
        children: Dw
      }) : (0, ow.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, ow.jsx)("div", {
          className: "SectionTitle",
          children: Fw("worldBuilder:pluginsSection")
        }), (0, ow.jsx)(pw.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Dw
        })]
      })
    }

    function tw(ww) {
      let {
        plugin: Pw,
        callbacks: {
          isEnabled: Uw,
          XM: Fw
        },
        disabled: uw
      } = ww;
      const {
        t: Lw
      } = (0, jw.F)(), Kw = Uw();
      return (0, ow.jsxs)(pw.d, {
        level: 2,
        className: Dw()("PluginCard", {
          PluginCardEnabled: Kw,
          PluginCardDisabledForm: uw
        }),
        "data-pad-focusable": !0,
        "aria-disabled": uw || void 0,
        onClick: () => {
          uw || Fw(!Kw)
        },
        children: [(0, ow.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, ow.jsx)("img", {
            src: `/textures/games/classic/customGames/${Pw}.png`,
            alt: Pw
          })
        }), (0, ow.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, ow.jsx)("div", {
            className: "PluginCardTitle",
            children: Lw(ew[Pw])
          }), (0, ow.jsx)("div", {
            className: "PluginCardDescription",
            children: Lw(Qw[Pw])
          })]
        }), (0, ow.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Lw(Kw ? "general:on" : "general:off")
        })]
      })
    }
    const ew = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Qw = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7949: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Lw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1527),
      jw = Uw(1853),
      pw = Uw(1428);

    function ow(ww) {
      let {
        textKey: Pw,
        allowed: Uw
      } = ww;
      const {
        t: Fw
      } = (0, uw.F)();
      return (0, pw.jsxs)("li", {
        className: Dw()("PolicyListItem", Uw ? "Allowed" : "NotAllowed"),
        children: [(0, pw.jsx)(jw.b, {
          name: Uw ? "check" : "x"
        }), (0, pw.jsx)("span", {
          children: Fw(Pw)
        })]
      })
    }

    function Lw(ww) {
      let {
        allowed: Pw,
        notAllowed: Uw
      } = ww;
      return (0, pw.jsxs)("ul", {
        className: "PolicyList",
        children: [Pw.map((ww => (0, pw.jsx)(ow, {
          textKey: ww,
          allowed: !0
        }, ww))), Uw.map((ww => (0, pw.jsx)(ow, {
          textKey: ww,
          allowed: !1
        }, ww)))]
      })
    }
  },
  7946: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => sw,
      d: () => aw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(97),
      pw = Uw(4032),
      ow = Uw(1527),
      Lw = Uw(7931),
      Kw = Uw(1853),
      tw = Uw(1817),
      ew = Uw(1943),
      Qw = Uw(7036),
      hw = Uw(7949),
      Ew = Uw(1428);

    function Zw(ww) {
      return (0, jw.createPortal)((0, Ew.jsx)(tw.c, {
        ...ww
      }), document.body)
    }
    const gw = pw.D.map((ww => `worldBuilder:publishingPolicy_${ww}`)),
      Ww = Object.keys(pw.E).map((ww => `worldBuilder:publishingPolicy_${ww}`));

    function nw(ww) {
      let {
        onScrolledToEnd: Pw
      } = ww;
      const Uw = (0, Fw.useRef)(null),
        {
          after: Dw
        } = (0, Qw.g)(Uw, "y");
      return (0, Fw.useEffect)((() => {
        Dw || null === Pw || void 0 === Pw || Pw()
      }), [Dw, Pw]), (0, Ew.jsx)("div", {
        ref: Uw,
        className: uw()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: Dw
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, Ew.jsx)(hw.e, {
          allowed: gw,
          notAllowed: Ww
        })
      })
    }

    function sw(ww) {
      let {
        onAnswer: Pw
      } = ww;
      const [Uw, Dw] = (0, Fw.useState)(!1), [uw, jw] = (0, Fw.useState)(!1), pw = (0, Fw.useCallback)((() => {
        jw(!0)
      }), []);
      return (0, Ew.jsx)(Zw, {
        close: () => {
          Pw(!1)
        },
        disableExitButton: !0,
        body: (0, Ew.jsxs)(tw.g, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !Uw,
            onClick: () => {
              Pw(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              Pw(!1)
            }
          },
          children: [(0, Ew.jsx)(nw, {
            onScrolledToEnd: pw
          }), (0, Ew.jsx)(Lw.g, {
            className: "PublishingPolicyAgree",
            label: uw ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !uw,
            onLabelClick: () => {
              Dw(!Uw)
            },
            children: (0, Ew.jsx)(Lw.e, {
              checked: Uw,
              setChecked: Dw,
              disabled: !uw
            })
          })]
        })
      })
    }

    function aw() {
      const {
        t: ww
      } = (0, ow.F)(), [Pw, Uw] = (0, Fw.useState)(!1);
      return (0, Ew.jsxs)(Ew.Fragment, {
        children: [(0, Ew.jsxs)(ew.W, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Uw(!0)
          },
          children: [(0, Ew.jsx)(Kw.b, {
            name: "shield-halved"
          }), " ", ww("worldBuilder:publishingPolicy")]
        }), Pw && (0, Ew.jsx)(Zw, {
          close: () => {
            Uw(!1)
          },
          body: (0, Ew.jsx)(tw.g, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, Ew.jsx)(nw, {})
          })
        })]
      })
    }
  },
  7923: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      k: () => lP,
      e: () => AP,
      g: () => aP,
      l: () => dP
    });
    var Fw = Uw(76),
      Dw = Uw(1813),
      uw = Uw(1943),
      jw = Uw(2289),
      pw = Uw(1527),
      ow = Uw(1951),
      Lw = Uw(1825),
      Kw = Uw(1853),
      tw = Uw(448),
      ew = Uw(1390),
      Qw = Uw.n(ew),
      hw = Uw(459),
      Ew = Uw(7080),
      Zw = Uw(824),
      gw = Uw(7931),
      Ww = Uw(5241),
      nw = Uw(7939),
      sw = Uw(1597),
      aw = Uw(1428);

    function Aw(ww) {
      let {
        icon: Pw,
        title: Uw,
        disabled: Fw,
        children: Dw
      } = ww;
      return (0, aw.jsxs)(sw.d, {
        level: 3,
        surface: "control",
        className: Qw()("ManageCard", {
          ManageCardDisabled: Fw
        }),
        children: [(0, aw.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, aw.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, aw.jsx)(Kw.b, {
              name: Pw
            })
          }), (0, aw.jsx)("div", {
            children: (0, aw.jsx)("h2", {
              className: "ManageCardTitle",
              children: Uw
            })
          })]
        }), (0, aw.jsxs)("div", {
          className: "ManageCardBody",
          children: [Dw, Fw && (0, aw.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function lw(ww) {
      let {
        label: Pw,
        caption: Uw,
        children: Fw
      } = ww;
      return (0, aw.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, aw.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Pw
        }), Fw, Uw && (0, aw.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Uw
        })]
      })
    }

    function dw(ww) {
      let {
        label: Pw,
        caption: Uw,
        disabled: Fw,
        children: Dw
      } = ww;
      return (0, aw.jsxs)("div", {
        className: Qw()("ManageField", {
          ManageFieldDisabled: Fw
        }),
        children: [(0, aw.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, aw.jsx)("div", {
            className: "ManageFieldLabel",
            children: Pw
          }), (0, aw.jsx)("div", {
            className: "ManageFieldCaption",
            children: Uw
          })]
        }), (0, aw.jsx)("div", {
          className: "ManageFieldControl",
          children: Dw
        })]
      })
    }

    function Hw(ww) {
      var Pw, Uw;
      let {
        schematicData: Fw,
        updateSchematicData: Dw,
        publishFormEnabled: uw,
        formEnabled: jw
      } = ww;
      const {
        t: ow
      } = (0, pw.F)(), Lw = !uw, Kw = {
        tpRequests: {
          isEnabled: () => !Fw.disableTpRequests,
          XM: ww => Dw("disableTpRequests", !ww)
        },
        spawnProtection: {
          isEnabled: () => !Fw.disableSpawnProtection,
          XM: ww => Dw("disableSpawnProtection", !ww)
        },
        spawnReset: {
          isEnabled: () => !!Fw.enableSpawnReset,
          XM: ww => Dw("enableSpawnReset", ww)
        },
        smpMarketplace: {
          isEnabled: () => !!Fw.enableSmpMarketplace,
          XM: ww => Dw("enableSmpMarketplace", ww)
        },
        survivalGuns: {
          isEnabled: () => !!Fw.enableSurvivalGuns,
          XM: ww => Dw("enableSurvivalGuns", ww)
        },
        fallDamage: {
          isEnabled: () => !Fw.disableFallDamage,
          XM: ww => Dw("disableFallDamage", !ww)
        },
        dayNight: {
          isEnabled: () => !!Fw.enableDayNight,
          XM: ww => Dw("enableDayNight", ww)
        }
      };
      return (0, aw.jsxs)(aw.Fragment, {
        children: [!1 === Fw.schematicContainsSpawnBlock && (0, aw.jsx)("div", {
          className: "ManageWarningBanner",
          children: ow("worldBuilder:mustContainSpawnBlock")
        }), (0, aw.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, aw.jsxs)(Aw, {
            icon: "globe",
            title: ow("worldBuilder:worldRulesSection"),
            disabled: !jw,
            children: [(0, aw.jsx)(dw, {
              label: ow("classic:defaultGamemode"),
              caption: ow("classic:defaultGamemodeDescription"),
              disabled: Lw,
              children: (0, aw.jsx)(Ww.b, {
                controlClassName: "ManageDropdown",
                options: Ew.C.map((ww => ({
                  value: ww,
                  label: hw.v[ww]
                }))),
                value: Fw.defaultGamemode,
                onChange: ww => Dw("defaultGamemode", ww.value)
              })
            }), (0, aw.jsx)(dw, {
              label: ow("classic:voidDeathHeight"),
              caption: ow("classic:voidDeathHeightDescription"),
              disabled: Lw,
              children: (0, aw.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, aw.jsx)("input", {
                  type: "number",
                  max: Zw.A,
                  value: null !== (Pw = Fw.voidDeathHeight) && void 0 !== Pw ? Pw : "",
                  onChange: ww => {
                    const Pw = parseInt(ww.target.value);
                    Dw("voidDeathHeight", Pw)
                  }
                }), (0, aw.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: ow("worldBuilder:blocksUnit")
                })]
              })
            }), (0, aw.jsx)(dw, {
              label: ow("classic:worldBorder"),
              caption: ow("classic:worldBorderDescription"),
              disabled: Lw,
              children: (0, aw.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, aw.jsx)("input", {
                  type: "number",
                  min: Zw.H,
                  max: Zw.C,
                  placeholder: ow("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Uw = Fw.worldBorder) && void 0 !== Uw ? Uw : "",
                  onChange: ww => {
                    const Pw = parseInt(ww.target.value);
                    Dw("worldBorder", isNaN(Pw) ? null : Pw)
                  }
                }), (0, aw.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: ow("worldBuilder:blocksUnit")
                })]
              })
            }), (0, aw.jsx)(dw, {
              label: ow("classic:disableMobs"),
              caption: ow("classic:disableMobsDescription"),
              disabled: Lw,
              children: (0, aw.jsx)(gw.i, {
                checked: Fw.disableMobs,
                setChecked: ww => Dw("disableMobs", ww),
                disabled: Lw
              })
            })]
          }), (0, aw.jsxs)(Aw, {
            icon: "user-group",
            title: ow("worldBuilder:playerAndLobbySection"),
            disabled: !jw,
            children: [(0, aw.jsx)(dw, {
              label: ow("classic:disableKeepInventory"),
              caption: ow("classic:disableKeepInventoryDescription"),
              disabled: Lw,
              children: (0, aw.jsx)(gw.i, {
                checked: Fw.disableKeepInventory,
                setChecked: ww => Dw("disableKeepInventory", ww),
                disabled: Lw
              })
            }), (0, aw.jsx)(dw, {
              label: ow("classic:persistInventory"),
              caption: ow("classic:persistInventoryDescription"),
              disabled: Lw,
              children: (0, aw.jsx)(Ww.b, {
                controlClassName: "ManageDropdown",
                options: Ew.q.map((ww => ({
                  value: ww,
                  label: hw.h[ww]
                }))),
                value: Fw.persistInventory,
                onChange: ww => Dw("persistInventory", ww.value)
              })
            }), (0, aw.jsx)(dw, {
              label: ow("classic:persistWorld"),
              caption: ow("classic:persistWorldDescription"),
              disabled: Lw,
              children: (0, aw.jsx)(gw.i, {
                checked: Fw.persistWorld,
                setChecked: ww => Dw("persistWorld", ww),
                disabled: Lw
              })
            }), (0, aw.jsx)(dw, {
              label: ow("classic:disableLobbySpawn"),
              caption: ow("classic:disableLobbySpawnDescription"),
              disabled: Lw,
              children: (0, aw.jsx)(gw.i, {
                checked: Fw.disableLobbySpawn,
                setChecked: ww => Dw("disableLobbySpawn", ww),
                disabled: Lw
              })
            }), (0, aw.jsx)(dw, {
              label: ow("classic:hideLobbyCode"),
              caption: ow("classic:hideLobbyCodeDescription"),
              disabled: Lw,
              children: (0, aw.jsx)(gw.i, {
                checked: Fw.hideLobbyCode,
                setChecked: ww => Dw("hideLobbyCode", ww),
                disabled: Lw
              })
            })]
          })]
        }), (0, aw.jsx)(Aw, {
          icon: "layer-group",
          title: ow("worldBuilder:pluginsSection"),
          disabled: !jw,
          children: (0, aw.jsx)(nw.d, {
            callbacks: Kw,
            disabled: Lw,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var qw = Uw(7943),
      Mw = Uw(2088),
      mw = Uw(1998),
      fw = Uw(3002),
      Bw = Uw(1455),
      zw = Uw(7903),
      Yw = Uw(7963),
      Sw = Uw(6783),
      iw = Uw(1947),
      kw = Uw(7954),
      xw = Uw(7949),
      Gw = Uw(1629),
      vw = Uw(2414),
      Cw = Uw(776),
      yw = Uw(2238);
    const Rw = 2048,
      Ow = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      Tw = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class Jw extends Error {}
    class Vw extends Error {}
    class rw extends Error {}
    const Iw = 50,
      Xw = .3;

    function Nw(ww, Pw) {
      const Uw = document.createElement("canvas"),
        {
          width: Fw,
          height: Dw
        } = function(ww, Pw) {
          const Uw = Math.min(1, Rw / Math.max(ww, Pw));
          return {
            width: Math.max(1, Math.round(ww * Uw)),
            height: Math.max(1, Math.round(Pw * Uw))
          }
        }(ww.naturalWidth, ww.naturalHeight);
      Uw.width = Fw, Uw.height = Dw;
      const uw = Uw.getContext("2d");
      if (!uw) throw new Error(`No 2d context for a ${Fw}x${Dw} canvas`);
      uw.imageSmoothingQuality = "high", uw.drawImage(ww, 0, 0, Fw, Dw);
      let jw = .92,
        pw = Uw.toDataURL("image/jpeg", jw);
      for (; .75 * pw.length > Pw && jw > .05;) jw -= .05, pw = Uw.toDataURL("image/jpeg", jw);
      if (!pw.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${Fw}x${Dw} canvas`);
      return {
        dataUrl: pw,
        finalQuality: jw
      }
    }
    async function bw(ww) {
      const Pw = await
      function(ww) {
        return new Promise(((Pw, Uw) => {
          const Fw = new FileReader;
          Fw.onload = () => Pw(Fw.result), Fw.onerror = () => {
            var ww;
            return Uw(null !== (ww = Fw.error) && void 0 !== ww ? ww : new Error("Couldn't read the file"))
          }, Fw.readAsDataURL(ww)
        }))
      }(ww), Uw = await
      function(ww) {
        return new Promise(((Pw, Uw) => {
          const Fw = new Image;
          Fw.onload = () => Pw(Fw), Fw.onerror = () => Uw(new rw("Failed to load image")), Fw.src = ww
        }))
      }(Pw);
      if (0 === Uw.naturalWidth || 0 === Uw.naturalHeight) throw new rw(`Image has no size (${Uw.naturalWidth}x${Uw.naturalHeight})`);
      if (Uw.naturalHeight > Uw.naturalWidth) throw new Jw;
      const Fw = 1024 * Iw,
        {
          dataUrl: Dw,
          finalQuality: uw
        } = Nw(Uw, Fw);
      if (Math.ceil(.75 * Dw.length) > Fw) throw new Vw;
      return {
        base64Jpg: Dw,
        heavilyCompressed: uw < Xw
      }
    }

    function wP(ww) {
      var Pw;
      let {
        schematicId: Uw,
        hasReadUploadPolicy: Dw,
        onPolicyValidationError: ow,
        onThumbnailReady: Lw
      } = ww;
      const {
        t: ew
      } = (0, pw.F)(), [hw, Ew] = (0, Fw.useState)(null), [Zw, gw] = (0, Fw.useState)(""), [Ww, nw] = (0, Fw.useState)(""), [sw, Aw] = (0, Fw.useState)(!0), [lw, dw] = (0, Fw.useState)(!1), Hw = (0, Fw.useRef)(!1), [qw, Mw] = (0, Fw.useState)(null), [mw, fw] = (0, Fw.useState)(!1), [Bw, zw] = (0, Fw.useState)(!1), iw = (0, Fw.useRef)(0), kw = ww => (Mw(null), fw(!1), Ew(null), gw(ww), ++iw.current), {
        getRootProps: xw,
        getInputProps: Gw,
        isDragActive: Rw
      } = (0, Yw.b)({
        accept: {
          "image/*": Ow
        },
        multiple: !1,
        onDropRejected: ww => {
          ww.some((ww => ww.errors.some((ww => "file-invalid-type" === ww.code)))) && (kw(""), Mw(ew("feedback:fileTypeImages")))
        },
        onDrop: async ww => {
          if (0 === ww.length) return;
          const Pw = ww[0],
            Uw = kw(Pw.name);
          try {
            const ww = await bw(Pw);
            if (Uw !== iw.current) return;
            Ew(ww), fw(ww.heavilyCompressed)
          } catch (Fw) {
            if (Uw !== iw.current) return;
            const ww = function(ww, Pw) {
              if (ww instanceof Jw) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (ww instanceof Vw) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (ww instanceof rw) {
                const ww = Pw.name.toLowerCase();
                return Tw.has(Pw.type) || Ow.some((Pw => ww.endsWith(Pw))) ? {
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
            }(Fw, Pw);
            null !== ww.reportCode && (0, vw.reportClientError)("uncaught", Fw, ww.reportCode), Mw(ew(ww.key, ww.params))
          }
        },
        useFsAccessApi: !1
      }), Iw = Zw.length <= 30 ? Zw : `${Zw.slice(0,27)}...`, Xw = null !== (Pw = null === hw || void 0 === hw ? void 0 : hw.base64Jpg) && void 0 !== Pw ? Pw : null, Nw = Ww.trim(), wP = Nw.length >= tw.l && Nw.length <= tw.h, PP = Bw && !hw && !qw, UP = Bw && !wP;
      return (0, aw.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, aw.jsxs)("div", {
          ...xw({
            className: Qw()("ThumbnailUploadDropzone", {
              ActiveDrag: Rw,
              ValidationError: PP
            })
          }),
          children: [(0, aw.jsx)("input", {
            ...Gw()
          }), !Rw && Xw ? (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, aw.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, aw.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, aw.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, aw.jsx)("img", {
                    src: Xw,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, aw.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, aw.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, aw.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, aw.jsx)("img", {
                    src: Xw,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, aw.jsxs)("div", {
              children: [(0, aw.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Iw
              }), (0, aw.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: ew("thumbnail:preview")
              })]
            })]
          }) : (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, aw.jsx)(Kw.b, {
                name: "image"
              })
            }), (0, aw.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: ew("thumbnail:dragImageHere")
            })]
          })]
        }), PP && (0, aw.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ew("thumbnail:imageRequired")
        }), (0, aw.jsx)(jw.e, {
          className: Qw()("ThumbnailUploadNameInput", {
            ValidationError: UP
          }),
          placeholderText: ew("thumbnail:thumbnailName"),
          defaultValue: Ww,
          onValueChange: ww => {
            nw(ww)
          },
          maxLength: tw.h
        }), UP && (0, aw.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ew("thumbnail:nameRequired", {
            min: tw.l,
            max: tw.h
          })
        }), (0, aw.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, aw.jsx)(Sw.b, {
            checked: sw,
            onChange: ww => {
              Aw(ww.target.checked)
            }
          }), ew("thumbnail:setAsThumbnailOnceApproved")]
        }), mw && (0, aw.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: ew("thumbnail:heavyCompressionWarning")
        }), qw && (0, aw.jsx)("div", {
          className: "ThumbnailUploadError",
          children: qw
        }), (0, aw.jsx)(uw.n, {
          disabled: lw,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (zw(!0), !Hw.current && hw && wP && Dw) {
              Hw.current = !0, dw(!0), Mw(null);
              try {
                await Lw(hw.base64Jpg, Nw, sw ? Uw : null)
              } catch (ww) {
                const Pw = function(ww) {
                  var Pw;
                  if (ww instanceof Cw.d && ww.errorMessageForUser) return {
                    key: ww.errorMessageForUser,
                    params: null !== (Pw = ww.errorMessageTranslationParams) && void 0 !== Pw ? Pw : void 0,
                    reportCode: null
                  };
                  const Uw = `thumbnail_upload_${(0,yw.h)(ww)}`;
                  return ww instanceof Cw.d && 429 === ww.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: Uw
                  } : (0, yw.d)(ww) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: Uw
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: Uw
                  }
                }(ww);
                null !== Pw.reportCode && (0, vw.reportClientError)("uncaught", ww, Pw.reportCode), Mw(ew(Pw.key, Pw.params))
              } finally {
                Hw.current = !1, dw(!1)
              }
            } else Dw || ow()
          },
          children: ew(lw ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const PP = 2e3;

    function UP(ww) {
      let {
        schematicId: Pw,
        ownedThumbnailCount: Uw,
        onClose: Dw,
        onThumbnailReady: uw
      } = ww;
      const {
        t: jw
      } = (0, pw.F)(), {
        userContext: Lw
      } = (0, Bw.b)(), [ew, hw] = (0, Fw.useState)(!1), [Ew, Zw] = (0, Fw.useState)(!1), [gw, Ww] = (0, Fw.useState)(!1), nw = (0, Fw.useRef)(), {
        loading: sw,
        eligibility: Aw
      } = (0, kw.c)(), lw = (0, kw.f)();
      (0, Fw.useEffect)((() => () => {
        clearTimeout(nw.current)
      }), []);
      const dw = [];
      Lw.isLoggedIn() || dw.push(jw("thumbnail:mustBeLoggedInToUpload")), Uw >= tw.S && dw.push(jw("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: tw.S
      }));
      const Hw = null === Aw || void 0 === Aw ? void 0 : Aw.thumbnailUploadWait;
      if (Hw && dw.push(lw("accountAge" === Hw.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Hw.until)), !ew && dw.length > 0) return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(Gw.c, {
          role: "heading",
          "aria-level": 1,
          children: jw("thumbnail:cannotUploadThumbnail")
        }), (0, aw.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: dw.map((ww => (0, aw.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, aw.jsx)(Kw.b, {
              name: "triangle-exclamation"
            }), (0, aw.jsx)("span", {
              children: ww
            })]
          }, ww)))
        })]
      });
      if (sw) return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(Gw.c, {
          role: "heading",
          "aria-level": 1,
          children: jw("thumbnail:uploadThumbnail")
        }), (0, aw.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, aw.jsx)(ow.d, {})
        })]
      });
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(Gw.c, {
          role: "heading",
          "aria-level": 1,
          children: jw("thumbnail:uploadThumbnail")
        }), (0, aw.jsxs)("div", {
          className: Qw()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: ew
          }),
          children: [ew && (0, aw.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, aw.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, aw.jsx)(Kw.b, {
                name: "check"
              }), (0, aw.jsx)(iw.b, {})]
            }), (0, aw.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: jw("thumbnail:thumbnailUploaded")
            })]
          }), (0, aw.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, aw.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, aw.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: jw("thumbnail:chooseImage", {
                  maxSizeKb: Iw
                })
              }), (0, aw.jsx)(wP, {
                schematicId: Pw,
                hasReadUploadPolicy: Ew,
                onPolicyValidationError: () => {
                  Ww(!0)
                },
                onThumbnailReady: async (ww, Pw, Uw) => {
                  await uw(ww, Pw, Uw), hw(!0), nw.current = setTimeout(Dw, PP)
                }
              })]
            }), (0, aw.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, aw.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: jw("thumbnail:uploadPolicy")
              }), (0, aw.jsx)(xw.e, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, aw.jsxs)("label", {
                className: Qw()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: gw && !Ew
                }),
                children: [(0, aw.jsx)(Sw.b, {
                  checked: Ew,
                  onChange: ww => {
                    Zw(ww.target.checked)
                  }
                }), jw("thumbnail:agreeToUploadPolicy")]
              }), gw && !Ew && (0, aw.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: jw("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }

    function FP(ww) {
      let {
        imageUrl: Pw,
        thumbnailName: Uw,
        onClose: Fw
      } = ww;
      const {
        t: Dw
      } = (0, pw.F)();
      return (0, aw.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, aw.jsx)(Gw.c, {
          children: Dw("thumbnail:deleteThumbnail")
        }), (0, aw.jsxs)(sw.d, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Pw && (0, aw.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Pw,
            alt: Uw
          }), (0, aw.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Uw
          })]
        }), (0, aw.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Dw("thumbnail:deleteThumbnailConfirmation")
        }), (0, aw.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, aw.jsxs)(uw.P, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Fw(!0),
            children: [(0, aw.jsx)(Kw.b, {
              name: "trash-can"
            }), " ", Dw("general:delete")]
          }), (0, aw.jsx)(uw.k, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Fw(!1),
            children: Dw("general:cancel")
          })]
        })]
      })
    }
    var DP = Uw(166);
    const uP = ["thumbnail:policyFollowGuidelines"],
      jP = {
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
          policyRows: uP,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: uP,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: uP,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function pP(ww) {
      let {
        rejectedThumbnails: Pw,
        isAcknowledging: Uw,
        onAcknowledge: Fw
      } = ww;
      const {
        t: Dw
      } = (0, pw.F)();
      return (0, aw.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, aw.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Dw("thumbnail:rejectedByModerators")
        }), Pw.map((ww => (0, aw.jsx)(oP, {
          rejected: ww
        }, ww.thumbnail.id))), (0, aw.jsx)(uw.n, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Fw,
          disabled: Uw,
          children: Uw ? (0, aw.jsx)(ow.d, {}) : Dw("thumbnail:gotIt")
        })]
      })
    }

    function oP(ww) {
      var Pw;
      let {
        rejected: {
          thumbnail: Uw,
          rejection: Fw
        }
      } = ww;
      const {
        t: Dw
      } = (0, pw.F)(), uw = null !== (Pw = (0, DP.e)(jP, Fw.policyId)) && void 0 !== Pw ? Pw : jP["custom-game-bad-thumbnail"], jw = new Date(Fw.at).toLocaleDateString();
      return (0, aw.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, aw.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Uw.preview && (0, aw.jsx)("img", {
            src: Uw.preview,
            alt: Uw.name
          }), null === Uw.preview && (0, aw.jsx)(Kw.b, {
            name: "image-slash"
          })]
        }), (0, aw.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, aw.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Uw.name
          }), (0, aw.jsx)("div", {
            children: null !== Fw.gameName ? Dw("thumbnail:rejectedGameAndDate", {
              game: Fw.gameName,
              date: jw
            }) : jw
          }), null !== Fw.reason && (0, aw.jsx)("div", {
            children: Dw("creatorModeration:moderatorNote", {
              reason: Fw.reason
            })
          }), uw.policyRows.length > 0 && (0, aw.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: uw.policyRows.map((ww => (0, aw.jsxs)("li", {
              children: [(0, aw.jsx)(Kw.b, {
                name: "x"
              }), (0, aw.jsx)("span", {
                children: Dw(ww)
              })]
            }, ww)))
          }), (0, aw.jsxs)("div", {
            children: [null !== uw.example && null === Fw.reason && `${Dw(uw.example)} `, Dw(uw.fix)]
          })]
        })]
      })
    }
    var LP = Uw(1538);

    function KP(ww) {
      return null !== ww.preview ? ww.preview : ww.approved ? `${LP.clientSideServerUrls.s3Url}/${(0,Mw.g)(ww.id)}` : null
    }

    function tP(ww) {
      return null !== ww.pendingKey ? {
        pendingKey: ww.pendingKey
      } : {
        thumbnailId: ww.id
      }
    }

    function eP(ww) {
      var Pw, Uw;
      let {
        schematicData: jw,
        updateSchematicData: Lw,
        publishFormEnabled: tw,
        onClose: ew
      } = ww;
      const {
        t: hw
      } = (0, pw.F)(), {
        userContext: Ew,
        isUserContextUpdating: Zw
      } = (0, Bw.b)(), gw = (0, fw.b)(), [Ww, nw] = (0, Fw.useState)([]), [Aw, lw] = (0, Fw.useState)([]), [dw, Hw] = (0, Fw.useState)(!0), [qw, Mw] = (0, Fw.useState)(!1), [Yw, Sw] = (0, Fw.useState)(null !== (Pw = jw.customThumbnailId) && void 0 !== Pw ? Pw : null), [iw, kw] = (0, Fw.useState)(null), xw = (0, Fw.useRef)(null !== (Uw = jw.customThumbnailId) && void 0 !== Uw ? Uw : null), Gw = (0, Fw.useRef)(0), vw = (0, Fw.useRef)(null), Cw = (0, Fw.useRef)(null), yw = (0, Fw.useRef)(null), Rw = (0, Fw.useRef)(!1);

      function Ow(ww, Pw) {
        yw.current && (clearTimeout(yw.current), yw.current = null), kw(ww), null !== ww && Pw && (yw.current = setTimeout((() => {
          kw(null), yw.current = null
        }), 5e3))
      }(0, Fw.useEffect)((() => () => {
        clearTimeout(Cw.current), clearTimeout(yw.current)
      }), []);
      const Tw = (0, Fw.useCallback)((() => {
        Hw(!0), mw.e.getOwnedThumbnails(Ew).then((ww => {
          const Pw = [],
            Uw = [];
          for (const Fw of ww.thumbnails) Fw.rejection ? Pw.push({
            thumbnail: Fw,
            rejection: Fw.rejection
          }) : Uw.push(Fw);
          Pw.sort(((ww, Pw) => Pw.rejection.at - ww.rejection.at)), Uw.sort(((ww, Pw) => {
            const Uw = ww.approved ? 1 : 0,
              Fw = (Pw.approved ? 1 : 0) - Uw;
            return 0 !== Fw ? Fw : Pw.lastUpdatedAt - ww.lastUpdatedAt
          })), lw(Pw), nw(Uw)
        })).catch((ww => {
          console.error("Failed to fetch thumbnails:", ww)
        })).finally((() => {
          Hw(!1)
        }))
      }), [Ew]);
      async function Jw(ww, Pw, Uw) {
        return mw.e.uploadSchematicThumbnail(Ew, ww, Pw, Uw).then((() => {
          Ow({
            text: hw("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Tw()
        }))
      }

      function Vw() {
        Gw.current = Date.now(), Cw.current = null;
        const ww = vw.current;
        vw.current = null, Ow({
          text: hw("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), mw.e.setSchematicThumbnail(Ew, jw.schematicId, ww).then((() => {
          gw.current && (Ow({
            text: hw("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), xw.current = ww, Lw("customThumbnailId", ww), Lw("customThumbnailBlurhash", void 0), Lw("customThumbnailVariants", void 0))
        })).catch((ww => {
          gw.current && (Ow({
            text: ww.errorMessageForUser ? hw(ww.errorMessageForUser, ww.errorMessageTranslationParams) : hw("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Sw(xw.current))
        }))
      }

      function rw(ww) {
        Sw(ww), vw.current = ww;
        const Pw = Date.now() - Gw.current;
        Pw >= 1e3 ? Vw() : (Ow({
          text: hw("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Cw.current || (Cw.current = setTimeout((() => {
          Vw()
        }), 1e3 - Pw)))
      }
      return (0, Fw.useEffect)((() => {
        !1 === Zw && Tw()
      }), [Zw, Tw]), (0, aw.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, aw.jsxs)("div", {
          className: "SectionTitle",
          children: [hw("thumbnail:gameThumbnail"), iw && (0, aw.jsx)("span", {
            className: Qw()("ThumbnailActionMsg", `ThumbnailActionMsg--${iw.type}`),
            children: iw.text
          })]
        }), (0, aw.jsxs)(sw.d, {
          level: 2,
          className: "SectionBody",
          children: [Aw.length > 0 && (0, aw.jsx)(pP, {
            rejectedThumbnails: Aw,
            isAcknowledging: qw,
            onAcknowledge: async function() {
              Mw(!0);
              const ww = await Promise.allSettled(Aw.map((ww => {
                let {
                  thumbnail: Pw
                } = ww;
                return mw.e.deleteSchematicThumbnail(Ew, tP(Pw))
              })));
              if (!gw.current) return;
              Mw(!1);
              const Pw = ww.filter((ww => "rejected" === ww.status));
              Pw.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Pw), Ow({
                text: hw("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Tw()
            }
          }), (0, aw.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, aw.jsxs)(sw.d, {
              level: 3,
              surface: "raised",
              className: Qw()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Yw
              }),
              onClick: () => rw(null),
              children: [(0, aw.jsx)(zw.e, {
                game: {
                  schematicId: jw.schematicId,
                  imageBlurhash: jw.imageBlurhash
                }
              }), (0, aw.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: hw("general:default")
              })]
            }), dw && (0, aw.jsx)(ow.d, {}), Ww.map((ww => {
              var Pw;
              const Uw = KP(ww);
              return (0, aw.jsxs)(sw.d, {
                level: 3,
                surface: "raised",
                className: Qw()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ww.approved && Yw === ww.id,
                  ThumbnailGridItemPending: !ww.approved
                }),
                onClick: () => {
                  ww.approved && rw(ww.id)
                },
                children: [null !== Uw && (0, aw.jsx)("img", {
                  src: Uw,
                  alt: ww.name
                }), (0, aw.jsx)(uw.P, {
                  className: "ThumbnailDeleteButton",
                  onClick: Pw => async function(ww, Pw) {
                    ww.stopPropagation();
                    const Uw = await Dw.NotificationProvider.showCustomPopup({
                        body: ww => (0, aw.jsx)(FP, {
                          imageUrl: KP(Pw),
                          thumbnailName: Pw.name,
                          onClose: Pw => {
                            Pw && (Rw.current = !0), ww()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: ew
                      }).getResult(),
                      Fw = Rw.current;
                    Rw.current = !1, Fw && !0 === Uw && (gw.current && Ow({
                      text: hw("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), mw.e.deleteSchematicThumbnail(Ew, tP(Pw)).then((() => {
                      gw.current && (Ow({
                        text: hw("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Pw.id && xw.current === Pw.id && rw(null), Tw())
                    })).catch((ww => {
                      gw.current && Ow({
                        text: ww.errorMessageForUser ? hw(ww.errorMessageForUser, ww.errorMessageTranslationParams) : hw("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Pw, ww),
                  children: (0, aw.jsx)(Kw.b, {
                    name: "trash-can"
                  })
                }), ww.approved && (0, aw.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ww.name
                }), !ww.approved && (0, aw.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, aw.jsx)(Kw.b, {
                    name: "hourglass-clock"
                  })
                }), !ww.approved && (0, aw.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ww.name, (0, aw.jsx)("br", {}), hw("thumbnail:pendingApproval")]
                })]
              }, null !== (Pw = ww.id) && void 0 !== Pw ? Pw : ww.pendingKey)
            })), (0, aw.jsxs)("div", {
              className: Qw()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !tw
              }),
              onClick: () => {
                tw && function(ww) {
                  let {
                    schematicId: Pw,
                    ownedThumbnailCount: Uw,
                    onThumbnailReady: Fw,
                    onClose: uw
                  } = ww;
                  Dw.NotificationProvider.showCustomPopup({
                    body: ww => (0, aw.jsx)(UP, {
                      schematicId: Pw,
                      ownedThumbnailCount: Uw,
                      onClose: ww,
                      onThumbnailReady: Fw
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: uw,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: jw.schematicId,
                  ownedThumbnailCount: Ww.length,
                  onThumbnailReady: Jw,
                  onClose: ew
                })
              },
              children: [(0, aw.jsx)(Kw.b, {
                name: "plus"
              }), (0, aw.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: hw("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var QP = Uw(3040),
      hP = Uw(7989),
      EP = Uw(7994),
      ZP = Uw(8003);

    function gP(ww) {
      let {
        schematicData: Pw,
        setTexturePack: Uw,
        initializeTexturePack: Dw,
        publishFormEnabled: uw
      } = ww;
      const {
        t: jw
      } = (0, pw.F)(), [ow, Lw] = (0, Fw.useState)(null), [Kw, tw] = (0, Fw.useState)(null), [ew, hw] = (0, Fw.useState)(!1), Ew = (0, fw.b)(), Zw = uw && !ew, gw = Pw.customTexturePackKey;

      function Ww(ww) {
        var Pw;
        Lw(ww.metaData.id), tw(null !== (Pw = ww.metaData.fromFolderName) && void 0 !== Pw ? Pw : null), (ww.metaData.id !== QP.o.CUSTOM || ww.metaData.fromFolderName) && Uw(ww)
      }
      return (0, Fw.useEffect)((() => {
        gw && (hw(!0), (0, hP.c)(gw).then((ww => {
          var Pw;
          Ew.current && (ww ? (Lw(ww.metaData.id), tw(null !== (Pw = ww.metaData.fromFolderName) && void 0 !== Pw ? Pw : null), Dw(ww)) : console.error(`No texture pack at ${gw}`))
        })).catch((ww => {
          console.error("Error fetching texture pack: ", ww)
        })).finally((() => {
          hw(!1)
        })))
      }), [gw, Dw, Ew]), (0, aw.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, aw.jsx)("div", {
          className: "SectionTitle",
          children: jw("customTexturePack:customTexturePack")
        }), (0, aw.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, aw.jsx)(sw.d, {
            level: 3,
            className: Qw()("TexturePack", {
              Selected: null === ow && !ew,
              Disabled: !Zw
            }),
            onClick: () => {
              Zw && (Lw(null), Uw(null), tw(null))
            },
            children: (0, aw.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(QP.o).map((ww => (0, aw.jsx)(EP.d, {
            id: ww,
            isSelected: ww === ow,
            setSelected: Ww,
            disabled: !Zw
          }, ww)))]
        }), ow === QP.o.CUSTOM && (0, aw.jsx)(ZP.d, {
          folderName: Kw,
          onTexturePackUpdated: Ww,
          disabled: !Zw,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var WP = Uw(8020);

    function nP(ww) {
      var Pw;
      let {
        gameCategory: Uw,
        setGameCategory: Fw,
        disabled: Dw
      } = ww;
      const jw = null !== (Pw = (0, hw.tb)(Uw)) && void 0 !== Pw ? Pw : "other";
      return (0, aw.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, aw.jsx)(gw.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Dw,
          children: (0, aw.jsx)(Ww.b, {
            options: hw.hb.map((ww => ({
              value: ww,
              label: hw.db[ww]
            }))),
            value: jw,
            onChange: ww => {
              ww.value !== jw && Fw(hw.Z[ww.value][0])
            }
          })
        }), (0, aw.jsx)(gw.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Dw,
          children: (0, aw.jsx)(sw.d, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: hw.Z[jw].map((ww => (0, aw.jsx)(uw.W, {
              active: ww === Uw,
              onClick: () => {
                Fw(ww)
              },
              children: (0, hw.pb)(ww)
            }, ww)))
          })
        })]
      })
    }
    var sP = Uw(7946);

    function aP(ww) {
      let {
        editor: Pw,
        onClose: Uw
      } = ww;
      const {
        t: Fw
      } = (0, pw.F)(), {
        schematicData: Dw,
        updateSchematicData: uw,
        publishFormEnabled: ow,
        formEnabled: Lw
      } = Pw;
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsxs)(Aw, {
          icon: "pen-to-square",
          title: Fw("worldBuilder:basicsSection"),
          disabled: !Lw,
          children: [(0, aw.jsx)(lw, {
            label: Fw("general:name"),
            caption: Fw("worldBuilder:schematicNameTagsHint"),
            children: (0, aw.jsx)(jw.e, {
              className: "SchematicPageName",
              defaultValue: Dw.name,
              onValueChange: ww => uw("name", ww),
              placeholderText: Fw("worldBuilder:schematicNamePlaceholder"),
              maxLength: tw.sb
            })
          }), (0, aw.jsx)(lw, {
            label: Fw("general:description"),
            children: (0, aw.jsx)(jw.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Dw.description,
              onValueChange: ww => uw("description", ww),
              placeholderText: Fw("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: tw.ob
            })
          }), (0, aw.jsx)(nP, {
            gameCategory: Dw.gameCategory,
            setGameCategory: ww => uw("gameCategory", ww),
            disabled: !ow
          }), !0 === Dw.gamePublished && (0, aw.jsx)(eP, {
            schematicData: Dw,
            updateSchematicData: uw,
            publishFormEnabled: ow,
            onClose: function() {
              null === Uw || void 0 === Uw || Uw()
            }
          }), (0, aw.jsx)(sP.d, {})]
        }), (0, aw.jsx)(Hw, {
          schematicData: Dw,
          updateSchematicData: uw,
          publishFormEnabled: ow,
          formEnabled: Lw
        }), !0 === Dw.gamePublished && (0, aw.jsx)(Aw, {
          icon: "palette",
          title: Fw("worldBuilder:texturePackSection"),
          disabled: !Lw,
          children: (0, aw.jsx)(gP, {
            schematicData: Dw,
            setTexturePack: Pw.setTexturePack,
            initializeTexturePack: Pw.initializeTexturePack,
            publishFormEnabled: ow
          })
        })]
      })
    }

    function AP(ww) {
      let {
        editor: Pw
      } = ww;
      const {
        t: Uw
      } = (0, pw.F)(), {
        schematicData: Fw,
        formEnabled: Dw,
        hasUnsavedChanges: jw,
        publishSuspendedUntil: tw
      } = Pw, ew = (0, kw.h)(), Qw = !0 === Fw.gamePublished ? tw : null, hw = Dw && jw && null === Qw;
      return (0, aw.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Qw && (0, aw.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: ew(Qw)
        }), Dw && jw && null === Qw && (0, aw.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, aw.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Uw("worldBuilder:unsavedChanges")]
        }), (0, aw.jsx)(Lw.f, {
          tooltipInner: (0, aw.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Uw(Dw && !jw ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, aw.jsxs)(uw.g, {
            className: "SaveChangesButton",
            onClick: () => Pw.saveSchematic(Fw.gamePublished),
            disabled: !hw,
            children: [(0, aw.jsxs)("span", {
              className: Dw ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, aw.jsx)(Kw.b, {
                name: "wrench"
              }), " ", Uw("worldBuilder:saveChanges")]
            }), !Dw && (0, aw.jsx)(ow.d, {})]
          })
        })]
      })
    }

    function lP(ww) {
      let {
        schematic: Pw,
        onSchematicUpdate: Uw,
        onClose: Dw,
        inSourceWorld: jw,
        presetGameCategory: ow
      } = ww;
      const {
        t: Lw
      } = (0, pw.F)();

      function Kw() {
        null === Dw || void 0 === Dw || Dw()
      }
      const tw = (0, WP.e)(Pw, {
        onNavigateAway: Kw,
        inSourceWorld: jw,
        presetGameCategory: ow
      });
      return (0, Fw.useEffect)((() => {
        null === Uw || void 0 === Uw || Uw(tw.schematicData)
      }), [tw.schematicData, Uw]), (0, aw.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, aw.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, aw.jsx)(uw.e, {
            onClick: Kw,
            children: Lw("worldBuilder:back")
          }), (0, aw.jsx)(Aw, {
            icon: "rocket-launch",
            title: Lw("worldBuilder:actionsSection"),
            disabled: !tw.formEnabled,
            children: (0, aw.jsx)(qw.d, {
              editor: tw
            })
          }), (0, aw.jsx)(aP, {
            editor: tw,
            onClose: Kw
          })]
        }), (0, aw.jsx)(AP, {
          editor: tw
        })]
      })
    }

    function dP(ww) {
      let {
        schematic: Pw,
        onSchematicUpdate: Uw,
        onClose: Fw,
        inSourceWorld: uw,
        presetGameCategory: jw
      } = ww;
      Dw.NotificationProvider.showCustomPopup({
        body: ww => (0, aw.jsx)(lP, {
          schematic: Pw,
          onSchematicUpdate: Uw,
          onClose: ww,
          inSourceWorld: uw,
          presetGameCategory: jw
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Fw,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7943: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(97),
      uw = Uw(1390),
      jw = Uw.n(uw),
      pw = Uw(1527),
      ow = Uw(1853),
      Lw = Uw(1943),
      Kw = Uw(1825),
      tw = Uw(1951),
      ew = Uw(7946),
      Qw = Uw(1817),
      hw = Uw(7954),
      Ew = Uw(1428);

    function Zw(ww) {
      let {
        editor: Pw,
        className: Uw,
        publishRefusal: uw = null
      } = ww;
      const {
        t: Zw
      } = (0, pw.F)(), {
        schematicData: gw,
        formEnabled: Ww,
        publishFormEnabled: nw,
        publishSuspendedUntil: sw
      } = Pw, aw = !Ww || !nw, Aw = (0, hw.h)(), [lw, dw] = (0, Fw.useState)(!1), Hw = () => {
        dw(!1)
      };
      return (0, Ew.jsxs)("div", {
        className: jw()("PublishButtonContainer", Uw),
        children: [Pw.canEditSourceWorld && (0, Ew.jsxs)(Lw.g, {
          onClick: Pw.editSourceWorld,
          disabled: !Ww,
          children: [(0, Ew.jsx)(ow.b, {
            name: "edit"
          }), " ", Zw("worldBuilder:editSourceWorld")]
        }), !gw.gamePublished && (0, Ew.jsx)(Kw.f, {
          tooltipInner: (0, Ew.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== uw && void 0 !== uw ? uw : Zw("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Ew.jsxs)(Lw.n, {
            onClick: () => {
              if (!0 !== gw.isStarterAutoExport) return Pw.saveSchematic(!0);
              dw(!0)
            },
            disabled: aw || null !== uw || null !== sw,
            children: [(0, Ew.jsx)(ow.b, {
              name: "rocket-launch"
            }), " ", Zw("worldBuilder:publishAsGame"), " ", (0, Ew.jsx)(ow.b, {
              name: "info-circle"
            })]
          })
        }), !0 === gw.gamePublished && (0, Ew.jsxs)(Ew.Fragment, {
          children: [(0, Ew.jsx)(Kw.f, {
            tooltipInner: (0, Ew.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Zw("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Ew.jsxs)(Lw.P, {
              onClick: Pw.unpublishSchematic,
              disabled: aw,
              children: [(0, Ew.jsx)(ow.b, {
                name: "rocket-launch"
              }), " ", Zw("worldBuilder:unpublishAsGame"), " ", (0, Ew.jsx)(ow.b, {
                name: "info-circle"
              })]
            })
          }), (0, Ew.jsxs)(Lw.g, {
            onClick: Pw.playGame,
            disabled: aw,
            children: [(0, Ew.jsx)(ow.b, {
              name: "joystick"
            }), " ", Zw("general:playGame")]
          })]
        }), !Ww && (0, Ew.jsx)(tw.d, {
          loaderType: "Secondary"
        }), !gw.gamePublished && null !== sw && (0, Ew.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Aw(sw)
        }), Pw.askingPublishingPolicy && (0, Ew.jsx)(ew.b, {
          onAnswer: Pw.answerPublishingPolicy
        }), lw && (0, Dw.createPortal)((0, Ew.jsx)(Qw.c, {
          close: Hw,
          disableExitButton: !0,
          body: (0, Ew.jsx)(Qw.g, {
            title: "worldBuilder:exportBeforePublish",
            confirm: {
              text: "general:ok",
              onClick: Hw
            }
          })
        }), document.body)]
      })
    }
  },
  7989: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      e: () => uw
    });
    var Fw = Uw(1538),
      Dw = Uw(1998);
    async function uw(ww, Pw) {
      try {
        return await Dw.e.getGame(ww, Pw, !0)
      } catch (Uw) {
        if ((0, Dw.i)(Uw)) throw Uw;
        return console.error("Failed to get game, asking again", Uw), await Dw.e.getGame(ww, Pw, !0)
      }
    }
    async function jw(ww) {
      const Pw = await fetch(`${Fw.clientSideServerUrls.s3Url}/${ww}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Pw.status || 403 === Pw.status) return null;
      if (!Pw.ok) throw new Error(`Failed to download the texture pack (${Pw.status})`);
      return await Pw.json()
    }
  },
  7954: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      f: () => ow,
      h: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(1998),
      uw = Uw(1527),
      jw = Uw(1455);

    function pw() {
      let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Pw
      } = (0, jw.b)(), [Uw, uw] = (0, Fw.useState)((() => ({
        loading: ww && Pw.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Fw.useEffect)((() => {
          if (!ww || !Pw.isLoggedIn()) return void uw({
            loading: !1,
            eligibility: null
          });
          let Uw = !1;
          return Dw.e.getCreatorEligibility(Pw).then((ww => {
            Uw || uw({
              loading: !1,
              eligibility: ww
            })
          })).catch((ww => {
            console.warn("Failed to load creator eligibility", ww), Uw || uw({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Uw = !0
          }
        }), [Pw, ww]), null === Uw.eligibility) return Uw;
      const pw = Date.now(),
        {
          thumbnailUploadWait: ow,
          publishSuspendedUntil: Lw
        } = Uw.eligibility;
      return {
        loading: Uw.loading,
        eligibility: {
          thumbnailUploadWait: null !== ow && ow.until > pw ? ow : null,
          publishSuspendedUntil: null !== Lw && Lw > pw ? Lw : null
        }
      }
    }

    function ow() {
      const {
        t: ww,
        selectedLanguage: Pw
      } = (0, uw.F)();
      return (Uw, Fw) => ww(Uw, {
        date: (0, uw.g)(Pw.code, Uw, Fw, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Lw() {
      const {
        t: ww,
        selectedLanguage: Pw
      } = (0, uw.F)();
      return Uw => {
        const Fw = "worldBuilder:publishSuspended";
        return ww(Fw, {
          date: (0, uw.g)(Pw.code, Fw, Uw, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8020: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => nw
    });
    var Fw = Uw(76),
      Dw = Uw(148),
      uw = Uw(810),
      jw = Uw(776),
      pw = Uw(4032),
      ow = Uw(2050),
      Lw = Uw(18),
      Kw = Uw(2629),
      tw = Uw(1998),
      ew = Uw(3096),
      Qw = Uw(1813),
      hw = Uw(2191),
      Ew = Uw(1455),
      Zw = Uw(2014),
      gw = Uw(7954);

    function Ww(ww, Pw) {
      return {
        schematicId: ww.schematicId,
        name: ww.name,
        description: ww.description,
        gamePublished: Pw,
        gameCategory: ww.gameCategory,
        defaultGamemode: ww.defaultGamemode,
        voidDeathHeight: ww.voidDeathHeight,
        disableKeepInventory: ww.disableKeepInventory,
        disableTpRequests: ww.disableTpRequests,
        disableLobbySpawn: ww.disableLobbySpawn,
        disableMobs: ww.disableMobs,
        disableSpawnProtection: ww.disableSpawnProtection,
        disableFallDamage: ww.disableFallDamage,
        worldBorder: ww.worldBorder,
        hideLobbyCode: ww.hideLobbyCode,
        enableSmpMarketplace: ww.enableSmpMarketplace,
        enableSurvivalGuns: ww.enableSurvivalGuns,
        enableSpawnReset: ww.enableSpawnReset,
        enableDayNight: ww.enableDayNight,
        persistWorld: ww.persistWorld,
        persistInventory: ww.persistInventory
      }
    }

    function nw(ww) {
      var Pw, Uw;
      let {
        onNavigateAway: nw,
        inSourceWorld: sw = !1,
        canManage: aw = !0,
        presetGameCategory: Aw = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: lw
      } = (0, Ew.b)(), dw = (0, Zw.useNavigatePreserveSearch)(), [Hw, qw] = (0, Fw.useState)({
        ...ww,
        gameCategory: null !== Aw && void 0 !== Aw ? Aw : ww.gameCategory
      }), [Mw, mw] = (0, Fw.useState)("Enter"), [fw, Bw] = (0, Fw.useState)(void 0), [zw, Yw] = (0, Fw.useState)(!1), Sw = (0, Fw.useRef)(Ww(ww, ww.gamePublished)), iw = (0, Fw.useRef)(void 0), kw = "Enter" === Mw, xw = null !== (Pw = null === (Uw = (0, gw.c)(aw).eligibility) || void 0 === Uw ? void 0 : Uw.publishSuspendedUntil) && void 0 !== Pw ? Pw : null, Gw = lw.playerHasRank("developer") || lw.playerHasRank("admin") || "Enter" === Mw && !1 !== Hw.schematicContainsSpawnBlock, vw = void 0 !== fw && fw !== iw.current || JSON.stringify(Ww(Hw, Hw.gamePublished)) !== JSON.stringify(Sw.current);

      function Cw(ww, Pw) {
        qw((Uw => ({
          ...Uw,
          [ww]: Pw
        })))
      }
      const yw = (0, Fw.useCallback)((ww => {
        iw.current = ww, Bw(ww)
      }), []);

      function Rw() {
        return (0, ow.t)((0, uw.y)(Hw.schematicId), Hw)
      }

      function Ow(ww, Pw) {
        mw("Loading");
        const Uw = Ww(Hw, ww),
          Fw = fw !== iw.current ? fw : void 0;
        tw.e.updateSchematic(lw, Uw, Fw, Pw).then((Pw => {
          let {
            customTexturePackKey: Fw
          } = Pw;
          mw("Success"), Cw("customTexturePackKey", Fw), Sw.current = Uw, iw.current = void 0, Bw(void 0), !ww || Hw.gamePublished || nw || hw.d.showGamePublished(Hw.name, Rw()), setTimeout((() => {
            Cw("gamePublished", ww), mw("Enter")
          }), 1e3)
        })).catch((ww => {
          if (ww instanceof jw.d && ww.errorMessageForUser === pw.F && void 0 === Pw) return mw("Enter"), void Yw(!0);
          var Uw;
          (console.error("Failed to save schematic:", ww), mw("Error"), ww instanceof jw.d && ww.errorMessageForUser) && Qw.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ww.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Uw = ww.errorMessageTranslationParams) && void 0 !== Uw ? Uw : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            mw("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Hw,
        updateSchematicData: Cw,
        setTexturePack: Bw,
        initializeTexturePack: yw,
        updateState: Mw,
        formEnabled: kw,
        publishFormEnabled: Gw,
        hasUnsavedChanges: vw,
        publishSuspendedUntil: xw,
        canEditSourceWorld: !sw,
        saveSchematic: Ow,
        unpublishSchematic: function() {
          Qw.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ww => {
            !0 === ww && Ow(!1)
          }))
        },
        askingPublishingPolicy: zw,
        answerPublishingPolicy: function(ww) {
          Yw(!1), ww && Ow(!0, pw.H)
        },
        editSourceWorld: function() {
          mw("Loading"), ew.d.getSourceWorld(Hw.schematicId).then((ww => {
            Kw.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Lw.m)("other"), dw((0, Dw.b)("classic", ww)), null === nw || void 0 === nw || nw()
          })).catch((ww => {
            console.error("Failed to get source world:", ww), mw("Error"), setTimeout((() => {
              mw("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Kw.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), dw(Rw()), null === nw || void 0 === nw || nw()
        }
      }
    }
  },
  7935: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);