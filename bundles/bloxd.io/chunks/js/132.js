export const id = 132;
export const ids = [132];
export const modules = {
  7210: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us,
      f: () => Zs,
      j: () => Ps
    });
    Gs(7214);
    var us = Gs(1389),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1629),
      Ks = (Gs(67), Gs(6104)),
      bs = Gs(1656),
      os = Gs(1481);

    function Zs(ss) {
      let {
        children: ws,
        label: Gs,
        className: ns,
        circleInfoText: Ks,
        disabled: Zs,
        onLabelClick: Us
      } = ss;
      const {
        t: Ps
      } = (0, us.B)(), xs = (0, os.jsxs)("div", {
        className: cs()("Label", {
          ClickableLabel: void 0 !== Us
        }),
        onClick: Us,
        children: [Ps(Gs), Ks && (0, os.jsx)(bs.e, {
          name: "circle-info"
        })]
      });
      return (0, os.jsxs)("div", {
        className: cs()("LabeledInput", {
          [ns]: ns,
          DisabledLabelInput: Zs
        }),
        children: [Ks && (0, os.jsx)(Es.e, {
          tooltipInner: (0, os.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Ps(Ks)
          }),
          children: xs
        }), !Ks && xs, ws]
      })
    }

    function Us(ss) {
      let {
        checked: ws,
        setChecked: Gs,
        disabled: us = !1
      } = ss;
      return (0, os.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": us || void 0,
        onClick: ss => {
          us || Gs(!ws)
        },
        children: (0, os.jsx)(Ks.e, {
          checked: ws,
          onChange: ss => {
            Gs(ss.target.checked)
          },
          disabled: us
        })
      })
    }

    function Ps(ss) {
      let {
        checked: ws,
        setChecked: Gs,
        disabled: us
      } = ss;
      return (0, os.jsx)("div", {
        className: cs()("SwitchContainer", {
          SwitchContainerDisabled: us
        }),
        onClick: () => {
          us || Gs(!ws)
        },
        children: (0, os.jsx)(Ks.e, {
          className: "SwitchCheckbox",
          checked: ws,
          onChange: ss => {
            Gs(ss.target.checked)
          },
          disabled: !!us
        })
      })
    }
  },
  7218: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(6450),
      Es = Gs(1389),
      Ks = Gs(1481);
    const bs = [...cs.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function os(ss) {
      const {
        disabled: ws,
        hideWrapper: Gs
      } = ss, {
        t: us
      } = (0, Es.B)(), os = ss.advancedMode ? bs.map((ws => [ws, ss.callbacks[ws]])) : cs.h.map((ws => [ws, ss.callbacks[ws]])), Us = (0, Ks.jsx)("div", {
        className: ns()("PluginsGrid", {
          SectionBody: !Gs
        }),
        children: os.map((ss => {
          let [Gs, us] = ss;
          return (0, Ks.jsx)(Zs, {
            plugin: Gs,
            callbacks: us,
            disabled: ws
          }, Gs)
        }))
      });
      return Gs ? Us : (0, Ks.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Ks.jsx)("div", {
          className: "SectionTitle",
          children: us("worldBuilder:pluginsSection")
        }), Us]
      })
    }

    function Zs(ss) {
      let {
        plugin: ws,
        callbacks: {
          isEnabled: Gs,
          Rm: us
        },
        disabled: cs
      } = ss;
      const {
        t: bs
      } = (0, Es.B)(), os = Gs();
      return (0, Ks.jsxs)("div", {
        className: ns()("PluginCard", {
          PluginCardEnabled: os,
          PluginCardDisabledForm: cs
        }),
        "data-pad-focusable": !0,
        "aria-disabled": cs || void 0,
        onClick: () => {
          cs || us(!os)
        },
        children: [(0, Ks.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Ks.jsx)("img", {
            src: `/textures/games/classic/customGames/${ws}.png`,
            alt: ws
          })
        }), (0, Ks.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Ks.jsx)("div", {
            className: "PluginCardTitle",
            children: bs(Us[ws])
          }), (0, Ks.jsx)("div", {
            className: "PluginCardDescription",
            children: bs(Ps[ws])
          })]
        }), (0, Ks.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: bs(os ? "general:on" : "general:off")
        })]
      })
    }
    const Us = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Ps = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7228: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1389),
      Es = Gs(1656),
      Ks = Gs(1481);

    function bs(ss) {
      let {
        textKey: ws,
        allowed: Gs
      } = ss;
      const {
        t: us
      } = (0, cs.B)();
      return (0, Ks.jsxs)("li", {
        className: ns()("PolicyListItem", Gs ? "Allowed" : "NotAllowed"),
        children: [(0, Ks.jsx)(Es.e, {
          name: Gs ? "check" : "x"
        }), (0, Ks.jsx)("span", {
          children: us(ws)
        })]
      })
    }

    function os(ss) {
      let {
        allowed: ws,
        notAllowed: Gs
      } = ss;
      return (0, Ks.jsxs)("ul", {
        className: "PolicyList",
        children: [ws.map((ss => (0, Ks.jsx)(bs, {
          textKey: ss,
          allowed: !0
        }, ss))), Gs.map((ss => (0, Ks.jsx)(bs, {
          textKey: ss,
          allowed: !1
        }, ss)))]
      })
    }
  },
  7226: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ms,
      c: () => gs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(81),
      Ks = Gs(3618),
      bs = Gs(1389),
      os = Gs(7210),
      Zs = Gs(1656),
      Us = Gs(1622),
      Ps = Gs(1733),
      xs = Gs(6407),
      qs = Gs(7228),
      ks = Gs(1481);

    function Qs(ss) {
      return (0, Es.createPortal)((0, ks.jsx)(Us.c, {
        ...ss
      }), document.body)
    }
    const Ms = Ks.v.map((ss => `worldBuilder:publishingPolicy_${ss}`)),
      ls = Object.keys(Ks.x).map((ss => `worldBuilder:publishingPolicy_${ss}`));

    function Cs(ss) {
      let {
        onScrolledToEnd: ws
      } = ss;
      const Gs = (0, us.useRef)(null),
        {
          after: ns
        } = (0, xs.d)(Gs, "y");
      return (0, us.useEffect)((() => {
        ns || null === ws || void 0 === ws || ws()
      }), [ns, ws]), (0, ks.jsx)("div", {
        ref: Gs,
        className: cs()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: ns
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, ks.jsx)(qs.e, {
          allowed: Ms,
          notAllowed: ls
        })
      })
    }

    function ms(ss) {
      let {
        onAnswer: ws
      } = ss;
      const [Gs, ns] = (0, us.useState)(!1), [cs, Es] = (0, us.useState)(!1), Ks = (0, us.useCallback)((() => {
        Es(!0)
      }), []);
      return (0, ks.jsx)(Qs, {
        close: () => {
          ws(!1)
        },
        disableExitButton: !0,
        body: (0, ks.jsxs)(Us.g, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !Gs,
            onClick: () => {
              ws(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              ws(!1)
            }
          },
          children: [(0, ks.jsx)(Cs, {
            onScrolledToEnd: Ks
          }), (0, ks.jsx)(os.f, {
            className: "PublishingPolicyAgree",
            label: cs ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !cs,
            onLabelClick: () => {
              ns(!Gs)
            },
            children: (0, ks.jsx)(os.d, {
              checked: Gs,
              setChecked: ns,
              disabled: !cs
            })
          })]
        })
      })
    }

    function gs() {
      const {
        t: ss
      } = (0, bs.B)(), [ws, Gs] = (0, us.useState)(!1);
      return (0, ks.jsxs)(ks.Fragment, {
        children: [(0, ks.jsxs)(Ps.cb, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Gs(!0)
          },
          children: [(0, ks.jsx)(Zs.e, {
            name: "shield-halved"
          }), " ", ss("worldBuilder:publishingPolicy")]
        }), ws && (0, ks.jsx)(Qs, {
          close: () => {
            Gs(!1)
          },
          body: (0, ks.jsx)(Us.g, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, ks.jsx)(Cs, {})
          })
        })]
      })
    }
  },
  7207: (ss, ws, Gs) => {
    Gs.d(ws, {
      h: () => Pw,
      e: () => Uw,
      g: () => Zw,
      j: () => xw
    });
    var us = Gs(67),
      ns = Gs(1618),
      cs = Gs(1733),
      Es = Gs(2034),
      Ks = Gs(1389),
      bs = Gs(1749),
      os = Gs(1629),
      Zs = Gs(1656),
      Us = Gs(394),
      Ps = Gs(1294),
      xs = Gs.n(Ps),
      qs = Gs(405),
      ks = Gs(6450),
      Qs = Gs(743),
      Ms = Gs(7210),
      ls = Gs(5450),
      Cs = Gs(7218),
      ms = Gs(1481);

    function gs(ss) {
      let {
        icon: ws,
        title: Gs,
        disabled: us,
        children: ns
      } = ss;
      return (0, ms.jsxs)("div", {
        className: xs()("ManageCard", {
          ManageCardDisabled: us
        }),
        children: [(0, ms.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, ms.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, ms.jsx)(Zs.e, {
              name: ws
            })
          }), (0, ms.jsx)("div", {
            children: (0, ms.jsx)("h2", {
              className: "ManageCardTitle",
              children: Gs
            })
          })]
        }), (0, ms.jsxs)("div", {
          className: "ManageCardBody",
          children: [ns, us && (0, ms.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function rs(ss) {
      let {
        label: ws,
        caption: Gs,
        children: us
      } = ss;
      return (0, ms.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, ms.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: ws
        }), us, Gs && (0, ms.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Gs
        })]
      })
    }

    function Ds(ss) {
      let {
        label: ws,
        caption: Gs,
        disabled: us,
        children: ns
      } = ss;
      return (0, ms.jsxs)("div", {
        className: xs()("ManageField", {
          ManageFieldDisabled: us
        }),
        children: [(0, ms.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, ms.jsx)("div", {
            className: "ManageFieldLabel",
            children: ws
          }), (0, ms.jsx)("div", {
            className: "ManageFieldCaption",
            children: Gs
          })]
        }), (0, ms.jsx)("div", {
          className: "ManageFieldControl",
          children: ns
        })]
      })
    }

    function ys(ss) {
      var ws, Gs;
      let {
        schematicData: us,
        updateSchematicData: ns,
        publishFormEnabled: cs,
        formEnabled: Es
      } = ss;
      const {
        t: bs
      } = (0, Ks.B)(), os = !cs, Zs = {
        tpRequests: {
          isEnabled: () => !us.disableTpRequests,
          Rm: ss => ns("disableTpRequests", !ss)
        },
        spawnProtection: {
          isEnabled: () => !us.disableSpawnProtection,
          Rm: ss => ns("disableSpawnProtection", !ss)
        },
        spawnReset: {
          isEnabled: () => !!us.enableSpawnReset,
          Rm: ss => ns("enableSpawnReset", ss)
        },
        smpMarketplace: {
          isEnabled: () => !!us.enableSmpMarketplace,
          Rm: ss => ns("enableSmpMarketplace", ss)
        },
        survivalGuns: {
          isEnabled: () => !!us.enableSurvivalGuns,
          Rm: ss => ns("enableSurvivalGuns", ss)
        },
        fallDamage: {
          isEnabled: () => !us.disableFallDamage,
          Rm: ss => ns("disableFallDamage", !ss)
        },
        dayNight: {
          isEnabled: () => !!us.enableDayNight,
          Rm: ss => ns("enableDayNight", ss)
        }
      };
      return (0, ms.jsxs)(ms.Fragment, {
        children: [!1 === us.schematicContainsSpawnBlock && (0, ms.jsx)("div", {
          className: "ManageWarningBanner",
          children: bs("worldBuilder:mustContainSpawnBlock")
        }), (0, ms.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, ms.jsxs)(gs, {
            icon: "globe",
            title: bs("worldBuilder:worldRulesSection"),
            disabled: !Es,
            children: [(0, ms.jsx)(Ds, {
              label: bs("classic:defaultGamemode"),
              caption: bs("classic:defaultGamemodeDescription"),
              disabled: os,
              children: (0, ms.jsx)(ls.b, {
                controlClassName: "ManageDropdown",
                options: ks.B.map((ss => ({
                  value: ss,
                  label: qs.x[ss]
                }))),
                value: us.defaultGamemode,
                onChange: ss => ns("defaultGamemode", ss.value)
              })
            }), (0, ms.jsx)(Ds, {
              label: bs("classic:voidDeathHeight"),
              caption: bs("classic:voidDeathHeightDescription"),
              disabled: os,
              children: (0, ms.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ms.jsx)("input", {
                  type: "number",
                  max: Qs.C,
                  value: null !== (ws = us.voidDeathHeight) && void 0 !== ws ? ws : "",
                  onChange: ss => {
                    const ws = parseInt(ss.target.value);
                    ns("voidDeathHeight", ws)
                  }
                }), (0, ms.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: bs("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ms.jsx)(Ds, {
              label: bs("classic:worldBorder"),
              caption: bs("classic:worldBorderDescription"),
              disabled: os,
              children: (0, ms.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ms.jsx)("input", {
                  type: "number",
                  min: Qs.G,
                  max: Qs.E,
                  placeholder: bs("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Gs = us.worldBorder) && void 0 !== Gs ? Gs : "",
                  onChange: ss => {
                    const ws = parseInt(ss.target.value);
                    ns("worldBorder", isNaN(ws) ? null : ws)
                  }
                }), (0, ms.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: bs("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ms.jsx)(Ds, {
              label: bs("classic:disableMobs"),
              caption: bs("classic:disableMobsDescription"),
              disabled: os,
              children: (0, ms.jsx)(Ms.j, {
                checked: us.disableMobs,
                setChecked: ss => ns("disableMobs", ss),
                disabled: os
              })
            })]
          }), (0, ms.jsxs)(gs, {
            icon: "user-group",
            title: bs("worldBuilder:playerAndLobbySection"),
            disabled: !Es,
            children: [(0, ms.jsx)(Ds, {
              label: bs("classic:disableKeepInventory"),
              caption: bs("classic:disableKeepInventoryDescription"),
              disabled: os,
              children: (0, ms.jsx)(Ms.j, {
                checked: us.disableKeepInventory,
                setChecked: ss => ns("disableKeepInventory", ss),
                disabled: os
              })
            }), (0, ms.jsx)(Ds, {
              label: bs("classic:persistInventory"),
              caption: bs("classic:persistInventoryDescription"),
              disabled: os,
              children: (0, ms.jsx)(ls.b, {
                controlClassName: "ManageDropdown",
                options: ks.l.map((ss => ({
                  value: ss,
                  label: qs.k[ss]
                }))),
                value: us.persistInventory,
                onChange: ss => ns("persistInventory", ss.value)
              })
            }), (0, ms.jsx)(Ds, {
              label: bs("classic:persistWorld"),
              caption: bs("classic:persistWorldDescription"),
              disabled: os,
              children: (0, ms.jsx)(Ms.j, {
                checked: us.persistWorld,
                setChecked: ss => ns("persistWorld", ss),
                disabled: os
              })
            }), (0, ms.jsx)(Ds, {
              label: bs("classic:disableLobbySpawn"),
              caption: bs("classic:disableLobbySpawnDescription"),
              disabled: os,
              children: (0, ms.jsx)(Ms.j, {
                checked: us.disableLobbySpawn,
                setChecked: ss => ns("disableLobbySpawn", ss),
                disabled: os
              })
            }), (0, ms.jsx)(Ds, {
              label: bs("classic:hideLobbyCode"),
              caption: bs("classic:hideLobbyCodeDescription"),
              disabled: os,
              children: (0, ms.jsx)(Ms.j, {
                checked: us.hideLobbyCode,
                setChecked: ss => ns("hideLobbyCode", ss),
                disabled: os
              })
            })]
          })]
        }), (0, ms.jsx)(gs, {
          icon: "layer-group",
          title: bs("worldBuilder:pluginsSection"),
          disabled: !Es,
          children: (0, ms.jsx)(Cs.d, {
            callbacks: Zs,
            disabled: os,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var Fs = Gs(7221),
      zs = Gs(1875),
      Os = Gs(1798),
      Is = Gs(2643),
      es = Gs(1311),
      Bs = Gs(7185),
      Hs = Gs(7242),
      Ts = Gs(1740),
      hs = Gs(7236),
      Ss = Gs(7228);
    const ts = 50,
      Rs = .3;
    async function Ws(ss) {
      const ws = await
      function(ss) {
        return new Promise(((ws, Gs) => {
          const us = new FileReader;
          us.onload = () => ws(us.result), us.onerror = Gs, us.readAsDataURL(ss)
        }))
      }(ss), Gs = await
      function(ss) {
        return new Promise(((ws, Gs) => {
          const us = new Image;
          us.onload = () => ws(us), us.onerror = () => Gs(new Error("Failed to load image")), us.src = ss
        }))
      }(ws);
      if (Gs.naturalHeight > Gs.naturalWidth) throw new Vs;
      const us = 1024 * ts,
        {
          dataUrl: ns,
          finalQuality: cs
        } = function(ss, ws) {
          const Gs = document.createElement("canvas");
          Gs.width = ss.naturalWidth, Gs.height = ss.naturalHeight, Gs.getContext("2d").drawImage(ss, 0, 0);
          let us = .92,
            ns = Gs.toDataURL("image/jpeg", us);
          for (; .75 * ns.length > ws && us > .05;) us -= .05, ns = Gs.toDataURL("image/jpeg", us);
          return {
            dataUrl: ns,
            finalQuality: us
          }
        }(Gs, us);
      if (Math.ceil(.75 * ns.length) > us) throw new Ls;
      return {
        base64Jpg: ns,
        heavilyCompressed: cs < Rs
      }
    }
    class Vs extends Error {}
    class Ls extends Error {}

    function ps(ss) {
      var ws;
      let {
        schematicId: Gs,
        hasReadUploadPolicy: ns,
        onPolicyValidationError: bs,
        onThumbnailReady: os
      } = ss;
      const {
        t: Ps
      } = (0, Ks.B)(), [qs, ks] = (0, us.useState)(null), [Qs, Ms] = (0, us.useState)(""), [ls, Cs] = (0, us.useState)(""), [gs, rs] = (0, us.useState)(!0), [Ds, ys] = (0, us.useState)(!1), Fs = (0, us.useRef)(!1), [zs, Os] = (0, us.useState)(null), [Is, es] = (0, us.useState)(!1), [Bs, Ts] = (0, us.useState)(!1), hs = (0, us.useRef)(0), {
        getRootProps: Ss,
        getInputProps: ts,
        isDragActive: Rs
      } = (0, Hs.c)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async ss => {
          if (0 === ss.length) return;
          const ws = ss[0],
            Gs = ++hs.current;
          Os(null), es(!1), ks(null), Ms(ws.name);
          try {
            const ss = await Ws(ws);
            if (Gs !== hs.current) return;
            ks(ss), es(ss.heavilyCompressed)
          } catch (us) {
            if (Gs !== hs.current) return;
            Os(Ps(us instanceof Vs ? "thumbnail:portraitImagesNotAllowed" : us instanceof Ls ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), ps = Qs.length <= 30 ? Qs : `${Qs.slice(0,27)}...`, vs = null !== (ws = null === qs || void 0 === qs ? void 0 : qs.base64Jpg) && void 0 !== ws ? ws : null, Ys = ls.trim(), as = Ys.length >= Us.l && Ys.length <= Us.h, fs = Bs && !qs && !zs, Ns = Bs && !as;
      return (0, ms.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, ms.jsxs)("div", {
          ...Ss({
            className: xs()("ThumbnailUploadDropzone", {
              ActiveDrag: Rs,
              ValidationError: fs
            })
          }),
          children: [(0, ms.jsx)("input", {
            ...ts()
          }), !Rs && vs ? (0, ms.jsxs)(ms.Fragment, {
            children: [(0, ms.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, ms.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, ms.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, ms.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, ms.jsx)("img", {
                    src: vs,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, ms.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, ms.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, ms.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, ms.jsx)("img", {
                    src: vs,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, ms.jsxs)("div", {
              children: [(0, ms.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: ps
              }), (0, ms.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: Ps("thumbnail:preview")
              })]
            })]
          }) : (0, ms.jsxs)(ms.Fragment, {
            children: [(0, ms.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, ms.jsx)(Zs.e, {
                name: "image"
              })
            }), (0, ms.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: Ps("thumbnail:dragImageHere")
            })]
          })]
        }), fs && (0, ms.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ps("thumbnail:imageRequired")
        }), (0, ms.jsx)(Es.c, {
          className: xs()("ThumbnailUploadNameInput", {
            ValidationError: Ns
          }),
          placeholderText: Ps("thumbnail:thumbnailName"),
          defaultValue: ls,
          onValueChange: ss => {
            Cs(ss)
          },
          maxLength: Us.h
        }), Ns && (0, ms.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ps("thumbnail:nameRequired", {
            min: Us.l,
            max: Us.h
          })
        }), (0, ms.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, ms.jsx)("input", {
            type: "checkbox",
            checked: gs,
            onChange: ss => {
              rs(ss.target.checked)
            }
          }), Ps("thumbnail:setAsThumbnailOnceApproved")]
        }), Is && (0, ms.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: Ps("thumbnail:heavyCompressionWarning")
        }), zs && (0, ms.jsx)("div", {
          className: "ThumbnailUploadError",
          children: zs
        }), (0, ms.jsx)(cs.q, {
          disabled: Ds,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (Ts(!0), !Fs.current && qs && as && ns) {
              Fs.current = !0, ys(!0), Os(null);
              try {
                await os(qs.base64Jpg, Ys, gs ? Gs : null)
              } catch (ss) {
                Os(ss.errorMessageForUser ? Ps(ss.errorMessageForUser, ss.errorMessageTranslationParams) : Ps("thumbnail:failedToUploadImage"))
              } finally {
                Fs.current = !1, ys(!1)
              }
            } else ns || bs()
          },
          children: Ps(Ds ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const vs = 2e3;

    function Ys(ss) {
      let {
        schematicId: ws,
        ownedThumbnailCount: Gs,
        onClose: ns,
        onThumbnailReady: cs
      } = ss;
      const {
        t: Es
      } = (0, Ks.B)(), {
        userContext: os
      } = (0, es.d)(), [Ps, qs] = (0, us.useState)(!1), [ks, Qs] = (0, us.useState)(!1), [Ms, ls] = (0, us.useState)(!1), Cs = (0, us.useRef)(), {
        loading: gs,
        eligibility: rs
      } = (0, hs.c)(), Ds = (0, hs.d)();
      (0, us.useEffect)((() => () => {
        clearTimeout(Cs.current)
      }), []);
      const ys = [];
      os.isLoggedIn() || ys.push(Es("thumbnail:mustBeLoggedInToUpload")), Gs >= Us.Q && ys.push(Es("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Us.Q
      }));
      const Fs = null === rs || void 0 === rs ? void 0 : rs.thumbnailUploadWait;
      if (Fs && ys.push(Ds("accountAge" === Fs.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Fs.until)), !Ps && ys.length > 0) return (0, ms.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, ms.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Es("thumbnail:cannotUploadThumbnail")
        }), ys.map((ss => (0, ms.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, ms.jsx)(Zs.e, {
            name: "triangle-exclamation"
          }), (0, ms.jsx)("span", {
            children: ss
          })]
        }, ss)))]
      });
      if (gs) return (0, ms.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, ms.jsx)(bs.d, {})
      });
      return (0, ms.jsxs)("div", {
        className: xs()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: Ps
        }),
        children: [Ps && (0, ms.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, ms.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, ms.jsx)(Zs.e, {
              name: "check"
            }), (0, ms.jsx)(Ts.e, {})]
          }), (0, ms.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: Es("thumbnail:thumbnailUploaded")
          })]
        }), (0, ms.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Es("thumbnail:uploadThumbnail")
        }), (0, ms.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, ms.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, ms.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: Es("thumbnail:chooseImage", {
                maxSizeKb: ts
              })
            }), (0, ms.jsx)(ps, {
              schematicId: ws,
              hasReadUploadPolicy: ks,
              onPolicyValidationError: () => {
                ls(!0)
              },
              onThumbnailReady: async (ss, ws, Gs) => {
                await cs(ss, ws, Gs), qs(!0), Cs.current = setTimeout(ns, vs)
              }
            })]
          }), (0, ms.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, ms.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: Es("thumbnail:uploadPolicy")
            }), (0, ms.jsx)(Ss.e, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, ms.jsxs)("label", {
              className: xs()("ThumbnailUploadCheckbox Policy", {
                ValidationError: Ms && !ks
              }),
              children: [(0, ms.jsx)("input", {
                type: "checkbox",
                checked: ks,
                onChange: ss => {
                  Qs(ss.target.checked)
                }
              }), Es("thumbnail:agreeToUploadPolicy")]
            }), Ms && !ks && (0, ms.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: Es("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function as(ss) {
      let {
        imageUrl: ws,
        thumbnailName: Gs,
        onClose: us
      } = ss;
      const {
        t: ns
      } = (0, Ks.B)();
      return (0, ms.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, ms.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: ns("thumbnail:deleteThumbnail")
        }), (0, ms.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== ws && (0, ms.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: ws,
            alt: Gs
          }), (0, ms.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Gs
          })]
        }), (0, ms.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: ns("thumbnail:deleteThumbnailConfirmation")
        }), (0, ms.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, ms.jsxs)(cs.X, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => us(!0),
            children: [(0, ms.jsx)(Zs.e, {
              name: "trash-can"
            }), " ", ns("general:delete")]
          }), (0, ms.jsx)(cs.k, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => us(!1),
            children: ns("general:cancel")
          })]
        })]
      })
    }
    var fs = Gs(129);
    const Ns = ["thumbnail:policyFollowGuidelines"],
      Xs = {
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
          policyRows: Ns,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Ns,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Ns,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function As(ss) {
      let {
        rejectedThumbnails: ws,
        isAcknowledging: Gs,
        onAcknowledge: us
      } = ss;
      const {
        t: ns
      } = (0, Ks.B)();
      return (0, ms.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, ms.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: ns("thumbnail:rejectedByModerators")
        }), ws.map((ss => (0, ms.jsx)(ds, {
          rejected: ss
        }, ss.thumbnail.id))), (0, ms.jsx)(cs.q, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: us,
          disabled: Gs,
          children: Gs ? (0, ms.jsx)(bs.d, {}) : ns("thumbnail:gotIt")
        })]
      })
    }

    function ds(ss) {
      var ws;
      let {
        rejected: {
          thumbnail: Gs,
          rejection: us
        }
      } = ss;
      const {
        t: ns
      } = (0, Ks.B)(), cs = null !== (ws = (0, fs.b)(Xs, us.policyId)) && void 0 !== ws ? ws : Xs["custom-game-bad-thumbnail"], Es = new Date(us.at).toLocaleDateString();
      return (0, ms.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, ms.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Gs.preview && (0, ms.jsx)("img", {
            src: Gs.preview,
            alt: Gs.name
          }), null === Gs.preview && (0, ms.jsx)(Zs.e, {
            name: "image-slash"
          })]
        }), (0, ms.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, ms.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Gs.name
          }), (0, ms.jsx)("div", {
            children: null !== us.gameName ? ns("thumbnail:rejectedGameAndDate", {
              game: us.gameName,
              date: Es
            }) : Es
          }), null !== us.reason && (0, ms.jsx)("div", {
            children: ns("creatorModeration:moderatorNote", {
              reason: us.reason
            })
          }), cs.policyRows.length > 0 && (0, ms.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: cs.policyRows.map((ss => (0, ms.jsxs)("li", {
              children: [(0, ms.jsx)(Zs.e, {
                name: "x"
              }), (0, ms.jsx)("span", {
                children: ns(ss)
              })]
            }, ss)))
          }), (0, ms.jsxs)("div", {
            children: [null !== cs.example && null === us.reason && `${ns(cs.example)} `, ns(cs.fix)]
          })]
        })]
      })
    }
    var is = Gs(1396);

    function sw(ss) {
      return null !== ss.preview ? ss.preview : ss.approved ? `${is.clientSideServerUrls.s3Url}/${(0,zs.d)(ss.id)}` : null
    }

    function ww(ss) {
      return null !== ss.pendingKey ? {
        pendingKey: ss.pendingKey
      } : {
        thumbnailId: ss.id
      }
    }

    function Gw(ss) {
      var ws, Gs;
      let {
        schematicData: Es,
        updateSchematicData: os,
        publishFormEnabled: Us,
        onClose: Ps
      } = ss;
      const {
        t: qs
      } = (0, Ks.B)(), {
        userContext: ks,
        isUserContextUpdating: Qs
      } = (0, es.d)(), Ms = (0, Is.e)(), [ls, Cs] = (0, us.useState)([]), [gs, rs] = (0, us.useState)([]), [Ds, ys] = (0, us.useState)(!0), [Fs, zs] = (0, us.useState)(!1), [Hs, Ts] = (0, us.useState)(null !== (ws = Es.customThumbnailId) && void 0 !== ws ? ws : null), [hs, Ss] = (0, us.useState)(null), ts = (0, us.useRef)(null !== (Gs = Es.customThumbnailId) && void 0 !== Gs ? Gs : null), Rs = (0, us.useRef)(0), Ws = (0, us.useRef)(null), Vs = (0, us.useRef)(null), Ls = (0, us.useRef)(null), ps = (0, us.useRef)(!1);

      function vs(ss, ws) {
        Ls.current && (clearTimeout(Ls.current), Ls.current = null), Ss(ss), null !== ss && ws && (Ls.current = setTimeout((() => {
          Ss(null), Ls.current = null
        }), 5e3))
      }(0, us.useEffect)((() => () => {
        clearTimeout(Vs.current), clearTimeout(Ls.current)
      }), []);
      const fs = (0, us.useCallback)((() => {
        ys(!0), Os.e.getOwnedThumbnails(ks).then((ss => {
          const ws = [],
            Gs = [];
          for (const us of ss.thumbnails) us.rejection ? ws.push({
            thumbnail: us,
            rejection: us.rejection
          }) : Gs.push(us);
          ws.sort(((ss, ws) => ws.rejection.at - ss.rejection.at)), Gs.sort(((ss, ws) => {
            const Gs = ss.approved ? 1 : 0,
              us = (ws.approved ? 1 : 0) - Gs;
            return 0 !== us ? us : ws.lastUpdatedAt - ss.lastUpdatedAt
          })), rs(ws), Cs(Gs)
        })).catch((ss => {
          console.error("Failed to fetch thumbnails:", ss)
        })).finally((() => {
          ys(!1)
        }))
      }), [ks]);
      async function Ns(ss, ws, Gs) {
        return Os.e.uploadSchematicThumbnail(ks, ss, ws, Gs).then((() => {
          vs({
            text: qs("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), fs()
        }))
      }

      function Xs() {
        Rs.current = Date.now(), Vs.current = null;
        const ss = Ws.current;
        Ws.current = null, vs({
          text: qs("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Os.e.setSchematicThumbnail(ks, Es.schematicId, ss).then((() => {
          Ms.current && (vs({
            text: qs("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), ts.current = ss, os("customThumbnailId", ss), os("customThumbnailBlurhash", void 0), os("customThumbnailVariants", void 0))
        })).catch((ss => {
          Ms.current && (vs({
            text: ss.errorMessageForUser ? qs(ss.errorMessageForUser, ss.errorMessageTranslationParams) : qs("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Ts(ts.current))
        }))
      }

      function ds(ss) {
        Ts(ss), Ws.current = ss;
        const ws = Date.now() - Rs.current;
        ws >= 1e3 ? Xs() : (vs({
          text: qs("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Vs.current || (Vs.current = setTimeout((() => {
          Xs()
        }), 1e3 - ws)))
      }
      return (0, us.useEffect)((() => {
        !1 === Qs && fs()
      }), [Qs, fs]), (0, ms.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, ms.jsxs)("div", {
          className: "SectionTitle",
          children: [qs("thumbnail:gameThumbnail"), hs && (0, ms.jsx)("span", {
            className: xs()("ThumbnailActionMsg", `ThumbnailActionMsg--${hs.type}`),
            children: hs.text
          })]
        }), (0, ms.jsxs)("div", {
          className: "SectionBody",
          children: [gs.length > 0 && (0, ms.jsx)(As, {
            rejectedThumbnails: gs,
            isAcknowledging: Fs,
            onAcknowledge: async function() {
              zs(!0);
              const ss = await Promise.allSettled(gs.map((ss => {
                let {
                  thumbnail: ws
                } = ss;
                return Os.e.deleteSchematicThumbnail(ks, ww(ws))
              })));
              if (!Ms.current) return;
              zs(!1);
              const ws = ss.filter((ss => "rejected" === ss.status));
              ws.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", ws), vs({
                text: qs("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), fs()
            }
          }), (0, ms.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, ms.jsxs)("div", {
              className: xs()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Hs
              }),
              onClick: () => ds(null),
              children: [(0, ms.jsx)(Bs.c, {
                game: {
                  schematicId: Es.schematicId,
                  imageBlurhash: Es.imageBlurhash
                }
              }), (0, ms.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: qs("general:default")
              })]
            }), Ds && (0, ms.jsx)(bs.d, {}), ls.map((ss => {
              var ws;
              const Gs = sw(ss);
              return (0, ms.jsxs)("div", {
                className: xs()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ss.approved && Hs === ss.id,
                  ThumbnailGridItemPending: !ss.approved
                }),
                onClick: () => {
                  ss.approved && ds(ss.id)
                },
                children: [null !== Gs && (0, ms.jsx)("img", {
                  src: Gs,
                  alt: ss.name
                }), (0, ms.jsx)(cs.X, {
                  className: "ThumbnailDeleteButton",
                  onClick: ws => async function(ss, ws) {
                    ss.stopPropagation();
                    const Gs = await ns.NotificationProvider.showCustomPopup({
                        body: ss => (0, ms.jsx)(as, {
                          imageUrl: sw(ws),
                          thumbnailName: ws.name,
                          onClose: ws => {
                            ws && (ps.current = !0), ss()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: Ps
                      }).getResult(),
                      us = ps.current;
                    ps.current = !1, us && !0 === Gs && (Ms.current && vs({
                      text: qs("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Os.e.deleteSchematicThumbnail(ks, ww(ws)).then((() => {
                      Ms.current && (vs({
                        text: qs("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== ws.id && ts.current === ws.id && ds(null), fs())
                    })).catch((ss => {
                      Ms.current && vs({
                        text: ss.errorMessageForUser ? qs(ss.errorMessageForUser, ss.errorMessageTranslationParams) : qs("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(ws, ss),
                  children: (0, ms.jsx)(Zs.e, {
                    name: "trash-can"
                  })
                }), ss.approved && (0, ms.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ss.name
                }), !ss.approved && (0, ms.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, ms.jsx)(Zs.e, {
                    name: "hourglass-clock"
                  })
                }), !ss.approved && (0, ms.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ss.name, (0, ms.jsx)("br", {}), qs("thumbnail:pendingApproval")]
                })]
              }, null !== (ws = ss.id) && void 0 !== ws ? ws : ss.pendingKey)
            })), (0, ms.jsxs)("div", {
              className: xs()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Us
              }),
              onClick: () => {
                Us && function(ss) {
                  let {
                    schematicId: ws,
                    ownedThumbnailCount: Gs,
                    onThumbnailReady: us,
                    onClose: cs
                  } = ss;
                  ns.NotificationProvider.showCustomPopup({
                    body: ss => (0, ms.jsx)(Ys, {
                      schematicId: ws,
                      ownedThumbnailCount: Gs,
                      onClose: ss,
                      onThumbnailReady: us
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: cs,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Es.schematicId,
                  ownedThumbnailCount: ls.length,
                  onThumbnailReady: Ns,
                  onClose: Ps
                })
              },
              children: [(0, ms.jsx)(Zs.e, {
                name: "plus"
              }), (0, ms.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: qs("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var uw = Gs(2667),
      nw = Gs(7266),
      Ew = Gs(7270),
      Jw = Gs(7308);

    function Kw(ss) {
      let {
        schematicData: ws,
        setTexturePack: Gs,
        initializeTexturePack: ns,
        publishFormEnabled: cs
      } = ss;
      const {
        t: Es
      } = (0, Ks.B)(), [bs, os] = (0, us.useState)(null), [Zs, Us] = (0, us.useState)(null), [Ps, qs] = (0, us.useState)(!1), ks = (0, Is.e)(), Qs = cs && !Ps, Ms = ws.customTexturePackKey;

      function ls(ss) {
        var ws;
        os(ss.metaData.id), Us(null !== (ws = ss.metaData.fromFolderName) && void 0 !== ws ? ws : null), (ss.metaData.id !== uw.r.CUSTOM || ss.metaData.fromFolderName) && Gs(ss)
      }
      return (0, us.useEffect)((() => {
        Ms && (qs(!0), (0, nw.d)(Ms).then((ss => {
          var ws;
          ks.current && (ss ? (os(ss.metaData.id), Us(null !== (ws = ss.metaData.fromFolderName) && void 0 !== ws ? ws : null), ns(ss)) : console.error(`No texture pack at ${Ms}`))
        })).catch((ss => {
          console.error("Error fetching texture pack: ", ss)
        })).finally((() => {
          qs(!1)
        })))
      }), [Ms, ns, ks]), (0, ms.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, ms.jsx)("div", {
          className: "SectionTitle",
          children: Es("customTexturePack:customTexturePack")
        }), (0, ms.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, ms.jsx)("div", {
            className: xs()("TexturePack", {
              Selected: null === bs && !Ps,
              Disabled: !Qs
            }),
            onClick: () => {
              Qs && (os(null), Gs(null), Us(null))
            },
            children: (0, ms.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(uw.r).map((ss => (0, ms.jsx)(Ew.h, {
            id: ss,
            isSelected: ss === bs,
            setSelected: ls,
            disabled: !Qs
          }, ss)))]
        }), bs === uw.r.CUSTOM && (0, ms.jsx)(Jw.d, {
          folderName: Zs,
          onTexturePackUpdated: ls,
          disabled: !Qs,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var jw = Gs(7333);

    function bw(ss) {
      var ws;
      let {
        gameCategory: Gs,
        setGameCategory: us,
        disabled: ns
      } = ss;
      const Es = null !== (ws = (0, qs.kb)(Gs)) && void 0 !== ws ? ws : "other";
      return (0, ms.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, ms.jsx)(Ms.f, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: ns,
          children: (0, ms.jsx)(ls.b, {
            options: qs.cb.map((ss => ({
              value: ss,
              label: qs.ab[ss]
            }))),
            value: Es,
            onChange: ss => {
              ss.value !== Es && us(qs.Y[ss.value][0])
            }
          })
        }), (0, ms.jsx)(Ms.f, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: ns,
          children: (0, ms.jsx)("div", {
            className: "GameCategoryOptions",
            children: qs.Y[Es].map((ss => (0, ms.jsx)(cs.cb, {
              active: ss === Gs,
              onClick: () => {
                us(ss)
              },
              children: (0, qs.jb)(ss)
            }, ss)))
          })
        })]
      })
    }
    var ow = Gs(7226);

    function Zw(ss) {
      let {
        editor: ws,
        onClose: Gs
      } = ss;
      const {
        t: us
      } = (0, Ks.B)(), {
        schematicData: ns,
        updateSchematicData: cs,
        publishFormEnabled: bs,
        formEnabled: os
      } = ws;
      return (0, ms.jsxs)(ms.Fragment, {
        children: [(0, ms.jsxs)(gs, {
          icon: "pen-to-square",
          title: us("worldBuilder:basicsSection"),
          disabled: !os,
          children: [(0, ms.jsx)(rs, {
            label: us("general:name"),
            caption: us("worldBuilder:schematicNameTagsHint"),
            children: (0, ms.jsx)(Es.c, {
              className: "SchematicPageName",
              defaultValue: ns.name,
              onValueChange: ss => cs("name", ss),
              placeholderText: us("worldBuilder:schematicNamePlaceholder"),
              maxLength: Us.kb
            })
          }), (0, ms.jsx)(rs, {
            label: us("general:description"),
            children: (0, ms.jsx)(Es.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: ns.description,
              onValueChange: ss => cs("description", ss),
              placeholderText: us("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Us.ib
            })
          }), (0, ms.jsx)(bw, {
            gameCategory: ns.gameCategory,
            setGameCategory: ss => cs("gameCategory", ss),
            disabled: !bs
          }), !0 === ns.gamePublished && (0, ms.jsx)(Gw, {
            schematicData: ns,
            updateSchematicData: cs,
            publishFormEnabled: bs,
            onClose: function() {
              null === Gs || void 0 === Gs || Gs()
            }
          }), (0, ms.jsx)(ow.c, {})]
        }), (0, ms.jsx)(ys, {
          schematicData: ns,
          updateSchematicData: cs,
          publishFormEnabled: bs,
          formEnabled: os
        }), !0 === ns.gamePublished && (0, ms.jsx)(gs, {
          icon: "palette",
          title: us("worldBuilder:texturePackSection"),
          disabled: !os,
          children: (0, ms.jsx)(Kw, {
            schematicData: ns,
            setTexturePack: ws.setTexturePack,
            initializeTexturePack: ws.initializeTexturePack,
            publishFormEnabled: bs
          })
        })]
      })
    }

    function Uw(ss) {
      let {
        editor: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ks.B)(), {
        schematicData: us,
        formEnabled: ns,
        hasUnsavedChanges: Es,
        publishSuspendedUntil: Us
      } = ws, Ps = (0, hs.h)(), xs = !0 === us.gamePublished ? Us : null, qs = ns && Es && null === xs;
      return (0, ms.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== xs && (0, ms.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: Ps(xs)
        }), ns && Es && null === xs && (0, ms.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, ms.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Gs("worldBuilder:unsavedChanges")]
        }), (0, ms.jsx)(os.e, {
          tooltipInner: (0, ms.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Gs(ns && !Es ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, ms.jsxs)(cs.h, {
            className: "SaveChangesButton",
            onClick: () => ws.saveSchematic(us.gamePublished),
            disabled: !qs,
            children: [(0, ms.jsxs)("span", {
              className: ns ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, ms.jsx)(Zs.e, {
                name: "wrench"
              }), " ", Gs("worldBuilder:saveChanges")]
            }), !ns && (0, ms.jsx)(bs.d, {})]
          })
        })]
      })
    }

    function Pw(ss) {
      let {
        schematic: ws,
        onSchematicUpdate: Gs,
        onClose: ns,
        inSourceWorld: Es,
        presetGameCategory: bs
      } = ss;
      const {
        t: os
      } = (0, Ks.B)();

      function Zs() {
        null === ns || void 0 === ns || ns()
      }
      const Us = (0, jw.c)(ws, {
        onNavigateAway: Zs,
        inSourceWorld: Es,
        presetGameCategory: bs
      });
      return (0, us.useEffect)((() => {
        null === Gs || void 0 === Gs || Gs(Us.schematicData)
      }), [Us.schematicData, Gs]), (0, ms.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, ms.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, ms.jsx)(cs.d, {
            onClick: Zs,
            children: os("worldBuilder:back")
          }), (0, ms.jsx)(gs, {
            icon: "rocket-launch",
            title: os("worldBuilder:actionsSection"),
            disabled: !Us.formEnabled,
            children: (0, ms.jsx)(Fs.e, {
              editor: Us
            })
          }), (0, ms.jsx)(Zw, {
            editor: Us,
            onClose: Zs
          })]
        }), (0, ms.jsx)(Uw, {
          editor: Us
        })]
      })
    }

    function xw(ss) {
      let {
        schematic: ws,
        onSchematicUpdate: Gs,
        onClose: us,
        inSourceWorld: cs,
        presetGameCategory: Es
      } = ss;
      ns.NotificationProvider.showCustomPopup({
        body: ss => (0, ms.jsx)(Pw, {
          schematic: ws,
          onSchematicUpdate: Gs,
          onClose: ss,
          inSourceWorld: cs,
          presetGameCategory: Es
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: us,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7221: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => xs
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1389),
      Es = Gs(1656),
      Ks = Gs(1733),
      bs = Gs(1629),
      os = Gs(1749),
      Zs = Gs(7226),
      Us = Gs(7236),
      Ps = Gs(1481);

    function xs(ss) {
      let {
        editor: ws,
        className: Gs,
        publishRefusal: us = null
      } = ss;
      const {
        t: xs
      } = (0, cs.B)(), {
        schematicData: qs,
        formEnabled: ks,
        publishFormEnabled: Qs,
        publishSuspendedUntil: Ms
      } = ws, ls = !ks || !Qs, Cs = (0, Us.h)();
      return (0, Ps.jsxs)("div", {
        className: ns()("PublishButtonContainer", Gs),
        children: [ws.canEditSourceWorld && (0, Ps.jsxs)(Ks.h, {
          onClick: ws.editSourceWorld,
          disabled: !ks,
          children: [(0, Ps.jsx)(Es.e, {
            name: "edit"
          }), " ", xs("worldBuilder:editSourceWorld")]
        }), !qs.gamePublished && (0, Ps.jsx)(bs.e, {
          tooltipInner: (0, Ps.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== us && void 0 !== us ? us : xs("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Ps.jsxs)(Ks.q, {
            onClick: () => ws.saveSchematic(!0),
            disabled: ls || null !== us || null !== Ms,
            children: [(0, Ps.jsx)(Es.e, {
              name: "rocket-launch"
            }), " ", xs("worldBuilder:publishAsGame"), " ", (0, Ps.jsx)(Es.e, {
              name: "info-circle"
            })]
          })
        }), !0 === qs.gamePublished && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsx)(bs.e, {
            tooltipInner: (0, Ps.jsx)("div", {
              className: "PublishButtonTooltip",
              children: xs("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Ps.jsxs)(Ks.X, {
              onClick: ws.unpublishSchematic,
              disabled: ls,
              children: [(0, Ps.jsx)(Es.e, {
                name: "rocket-launch"
              }), " ", xs("worldBuilder:unpublishAsGame"), " ", (0, Ps.jsx)(Es.e, {
                name: "info-circle"
              })]
            })
          }), (0, Ps.jsxs)(Ks.h, {
            onClick: ws.playGame,
            disabled: ls,
            children: [(0, Ps.jsx)(Es.e, {
              name: "joystick"
            }), " ", xs("general:playGame")]
          })]
        }), !ks && (0, Ps.jsx)(os.d, {
          loaderType: "Secondary"
        }), !qs.gamePublished && null !== Ms && (0, Ps.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Cs(Ms)
        }), ws.askingPublishingPolicy && (0, Ps.jsx)(Zs.b, {
          onAnswer: ws.answerPublishingPolicy
        })]
      })
    }
  },
  7266: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      e: () => cs
    });
    var us = Gs(1396),
      ns = Gs(1798);
    async function cs(ss, ws) {
      try {
        return await ns.e.getGame(ss, ws, !0)
      } catch (Gs) {
        if ((0, ns.h)(Gs)) throw Gs;
        return console.error("Failed to get game, asking again", Gs), await ns.e.getGame(ss, ws, !0)
      }
    }
    async function Es(ss) {
      const ws = await fetch(`${us.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ws.status || 403 === ws.status) return null;
      if (!ws.ok) throw new Error(`Failed to download the texture pack (${ws.status})`);
      return await ws.json()
    }
  },
  7236: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      d: () => bs,
      h: () => os
    });
    var us = Gs(67),
      ns = Gs(1798),
      cs = Gs(1389),
      Es = Gs(1311);

    function Ks() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: ws
      } = (0, Es.d)(), [Gs, cs] = (0, us.useState)((() => ({
        loading: ss && ws.isLoggedIn(),
        eligibility: null
      })));
      if ((0, us.useEffect)((() => {
          if (!ss || !ws.isLoggedIn()) return void cs({
            loading: !1,
            eligibility: null
          });
          let Gs = !1;
          return ns.e.getCreatorEligibility(ws).then((ss => {
            Gs || cs({
              loading: !1,
              eligibility: ss
            })
          })).catch((ss => {
            console.warn("Failed to load creator eligibility", ss), Gs || cs({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Gs = !0
          }
        }), [ws, ss]), null === Gs.eligibility) return Gs;
      const Ks = Date.now(),
        {
          thumbnailUploadWait: bs,
          publishSuspendedUntil: os
        } = Gs.eligibility;
      return {
        loading: Gs.loading,
        eligibility: {
          thumbnailUploadWait: null !== bs && bs.until > Ks ? bs : null,
          publishSuspendedUntil: null !== os && os > Ks ? os : null
        }
      }
    }

    function bs() {
      const {
        t: ss,
        selectedLanguage: ws
      } = (0, cs.B)();
      return (Gs, us) => ss(Gs, {
        date: (0, cs.h)(ws.code, Gs, us, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function os() {
      const {
        t: ss,
        selectedLanguage: ws
      } = (0, cs.B)();
      return Gs => {
        const us = "worldBuilder:publishSuspended";
        return ss(us, {
          date: (0, cs.h)(ws.code, us, Gs, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7333: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Cs
    });
    var us = Gs(67),
      ns = Gs(119),
      cs = Gs(716),
      Es = Gs(676),
      Ks = Gs(3618),
      bs = Gs(1842),
      os = Gs(22),
      Zs = Gs(2309),
      Us = Gs(1798),
      Ps = Gs(2710),
      xs = Gs(1618),
      qs = Gs(1945),
      ks = Gs(1311),
      Qs = Gs(1817),
      Ms = Gs(7236);

    function ls(ss, ws) {
      return {
        schematicId: ss.schematicId,
        name: ss.name,
        description: ss.description,
        gamePublished: ws,
        gameCategory: ss.gameCategory,
        defaultGamemode: ss.defaultGamemode,
        voidDeathHeight: ss.voidDeathHeight,
        disableKeepInventory: ss.disableKeepInventory,
        disableTpRequests: ss.disableTpRequests,
        disableLobbySpawn: ss.disableLobbySpawn,
        disableMobs: ss.disableMobs,
        disableSpawnProtection: ss.disableSpawnProtection,
        disableFallDamage: ss.disableFallDamage,
        worldBorder: ss.worldBorder,
        hideLobbyCode: ss.hideLobbyCode,
        enableSmpMarketplace: ss.enableSmpMarketplace,
        enableSurvivalGuns: ss.enableSurvivalGuns,
        enableSpawnReset: ss.enableSpawnReset,
        enableDayNight: ss.enableDayNight,
        persistWorld: ss.persistWorld,
        persistInventory: ss.persistInventory
      }
    }

    function Cs(ss) {
      var ws, Gs;
      let {
        onNavigateAway: Cs,
        inSourceWorld: ms = !1,
        canManage: gs = !0,
        presetGameCategory: rs = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Ds
      } = (0, ks.d)(), ys = (0, Qs.useNavigatePreserveSearch)(), [Fs, zs] = (0, us.useState)({
        ...ss,
        gameCategory: null !== rs && void 0 !== rs ? rs : ss.gameCategory
      }), [Os, Is] = (0, us.useState)("Enter"), [es, Bs] = (0, us.useState)(void 0), [Hs, Ts] = (0, us.useState)(!1), hs = (0, us.useRef)(ls(ss, ss.gamePublished)), Ss = (0, us.useRef)(void 0), ts = "Enter" === Os, Rs = null !== (ws = null === (Gs = (0, Ms.c)(gs).eligibility) || void 0 === Gs ? void 0 : Gs.publishSuspendedUntil) && void 0 !== ws ? ws : null, Ws = Ds.playerHasRank("developer") || Ds.playerHasRank("admin") || "Enter" === Os && !1 !== Fs.schematicContainsSpawnBlock, Vs = void 0 !== es && es !== Ss.current || JSON.stringify(ls(Fs, Fs.gamePublished)) !== JSON.stringify(hs.current);

      function Ls(ss, ws) {
        zs((Gs => ({
          ...Gs,
          [ss]: ws
        })))
      }
      const ps = (0, us.useCallback)((ss => {
        Ss.current = ss, Bs(ss)
      }), []);

      function vs() {
        return (0, bs.v)((0, cs.v)(Fs.schematicId), Fs)
      }

      function Ys(ss, ws) {
        Is("Loading");
        const Gs = ls(Fs, ss),
          us = es !== Ss.current ? es : void 0;
        Us.e.updateSchematic(Ds, Gs, us, ws).then((ws => {
          let {
            customTexturePackKey: us
          } = ws;
          Is("Success"), Ls("customTexturePackKey", us), hs.current = Gs, Ss.current = void 0, Bs(void 0), !ss || Fs.gamePublished || Cs || qs.g.showGamePublished(Fs.name, vs()), setTimeout((() => {
            Ls("gamePublished", ss), Is("Enter")
          }), 1e3)
        })).catch((ss => {
          if (ss instanceof Es.c && ss.errorMessageForUser === Ks.B && void 0 === ws) return Is("Enter"), void Ts(!0);
          var Gs;
          (console.error("Failed to save schematic:", ss), Is("Error"), ss instanceof Es.c && ss.errorMessageForUser) && xs.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ss.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Gs = ss.errorMessageTranslationParams) && void 0 !== Gs ? Gs : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            Is("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Fs,
        updateSchematicData: Ls,
        setTexturePack: Bs,
        initializeTexturePack: ps,
        updateState: Os,
        formEnabled: ts,
        publishFormEnabled: Ws,
        hasUnsavedChanges: Vs,
        publishSuspendedUntil: Rs,
        canEditSourceWorld: !ms,
        saveSchematic: Ys,
        unpublishSchematic: function() {
          xs.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ss => {
            !0 === ss && Ys(!1)
          }))
        },
        askingPublishingPolicy: Hs,
        answerPublishingPolicy: function(ss) {
          Ts(!1), ss && Ys(!0, Ks.E)
        },
        editSourceWorld: function() {
          Is("Loading"), Ps.b.getSourceWorld(Fs.schematicId).then((ss => {
            Zs.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, os.p)("other"), ys((0, ns.b)("classic", ss)), null === Cs || void 0 === Cs || Cs()
          })).catch((ss => {
            console.error("Failed to get source world:", ss), Is("Error"), setTimeout((() => {
              Is("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Zs.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), ys(vs()), null === Cs || void 0 === Cs || Cs()
        }
      }
    }
  },
  7214: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);