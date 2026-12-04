export const id = 128;
export const ids = [128];
export const modules = {
  6631: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Xs,
      h: () => zs,
      i: () => ds
    });
    qs(6634);
    var Ps = qs(1467),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1679),
      gs = (qs(60), qs(5654)),
      vs = qs(1713),
      Fs = qs(1552);

    function zs(ss) {
      let {
        children: Ms,
        label: qs,
        className: as,
        circleInfoText: gs,
        disabled: zs,
        onLabelClick: Xs
      } = ss;
      const {
        t: ds
      } = (0, Ps.H)(), os = (0, Fs.jsxs)("div", {
        className: Ys()("Label", {
          ClickableLabel: void 0 !== Xs
        }),
        onClick: Xs,
        children: [ds(qs), gs && (0, Fs.jsx)(vs.c, {
          name: "circle-info"
        })]
      });
      return (0, Fs.jsxs)("div", {
        className: Ys()("LabeledInput", {
          [as]: as,
          DisabledLabelInput: zs
        }),
        children: [gs && (0, Fs.jsx)(bs.f, {
          tooltipInner: (0, Fs.jsx)("div", {
            className: "LabeledInputTooltip",
            children: ds(gs)
          }),
          children: os
        }), !gs && os, Ms]
      })
    }

    function Xs(ss) {
      let {
        checked: Ms,
        setChecked: qs,
        disabled: Ps = !1
      } = ss;
      return (0, Fs.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Ps || void 0,
        onClick: ss => {
          Ps || qs(!Ms)
        },
        children: (0, Fs.jsx)(gs.e, {
          checked: Ms,
          onChange: ss => {
            qs(ss.target.checked)
          },
          disabled: Ps
        })
      })
    }

    function ds(ss) {
      let {
        checked: Ms,
        setChecked: qs,
        disabled: Ps
      } = ss;
      return (0, Fs.jsx)("div", {
        className: Ys()("SwitchContainer", {
          SwitchContainerDisabled: Ps
        }),
        onClick: () => {
          Ps || qs(!Ms)
        },
        children: (0, Fs.jsx)(gs.e, {
          className: "SwitchCheckbox",
          checked: Ms,
          onChange: ss => {
            qs(ss.target.checked)
          },
          disabled: !!Ps
        })
      })
    }
  },
  6639: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(5949),
      bs = qs(1467),
      gs = qs(1552);
    const vs = [...Ys.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Fs(ss) {
      const {
        disabled: Ms,
        hideWrapper: qs
      } = ss, {
        t: Ps
      } = (0, bs.H)(), Fs = ss.advancedMode ? vs.map((Ms => [Ms, ss.callbacks[Ms]])) : Ys.j.map((Ms => [Ms, ss.callbacks[Ms]])), Xs = (0, gs.jsx)("div", {
        className: as()("PluginsGrid", {
          SectionBody: !qs
        }),
        children: Fs.map((ss => {
          let [qs, Ps] = ss;
          return (0, gs.jsx)(zs, {
            plugin: qs,
            callbacks: Ps,
            disabled: Ms
          }, qs)
        }))
      });
      return qs ? Xs : (0, gs.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, gs.jsx)("div", {
          className: "SectionTitle",
          children: Ps("worldBuilder:pluginsSection")
        }), Xs]
      })
    }

    function zs(ss) {
      let {
        plugin: Ms,
        callbacks: {
          isEnabled: qs,
          WU: Ps
        },
        disabled: Ys
      } = ss;
      const {
        t: vs
      } = (0, bs.H)(), Fs = qs();
      return (0, gs.jsxs)("div", {
        className: as()("PluginCard", {
          PluginCardEnabled: Fs,
          PluginCardDisabledForm: Ys
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Ys || void 0,
        onClick: () => {
          Ys || Ps(!Fs)
        },
        children: [(0, gs.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, gs.jsx)("img", {
            src: `/textures/games/classic/customGames/${Ms}.png`,
            alt: Ms
          })
        }), (0, gs.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, gs.jsx)("div", {
            className: "PluginCardTitle",
            children: vs(Xs[Ms])
          }), (0, gs.jsx)("div", {
            className: "PluginCardDescription",
            children: vs(ds[Ms])
          })]
        }), (0, gs.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: vs(Fs ? "general:on" : "general:off")
        })]
      })
    }
    const Xs = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      ds = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6659: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1467),
      bs = qs(1713),
      gs = qs(1552);

    function vs(ss) {
      let {
        textKey: Ms,
        allowed: qs
      } = ss;
      const {
        t: Ps
      } = (0, Ys.H)();
      return (0, gs.jsxs)("li", {
        className: as()("PolicyListItem", qs ? "Allowed" : "NotAllowed"),
        children: [(0, gs.jsx)(bs.c, {
          name: qs ? "check" : "x"
        }), (0, gs.jsx)("span", {
          children: Ps(Ms)
        })]
      })
    }

    function Fs(ss) {
      let {
        allowed: Ms,
        notAllowed: qs
      } = ss;
      return (0, gs.jsxs)("ul", {
        className: "PolicyList",
        children: [Ms.map((ss => (0, gs.jsx)(vs, {
          textKey: ss,
          allowed: !0
        }, ss))), qs.map((ss => (0, gs.jsx)(vs, {
          textKey: ss,
          allowed: !1
        }, ss)))]
      })
    }
  },
  6650: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Zs,
      e: () => Us
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(74),
      gs = qs(3382),
      vs = qs(1467),
      Fs = qs(6631),
      zs = qs(1713),
      Xs = qs(1673),
      ds = qs(1785),
      os = qs(5912),
      Bs = qs(6659),
      Os = qs(1552);

    function is(ss) {
      return (0, bs.createPortal)((0, Os.jsx)(Xs.e, {
        ...ss
      }), document.body)
    }
    const Ds = gs.w.map((ss => `worldBuilder:publishingPolicy_${ss}`)),
      ts = Object.keys(gs.x).map((ss => `worldBuilder:publishingPolicy_${ss}`));

    function Gs(ss) {
      let {
        onScrolledToEnd: Ms
      } = ss;
      const qs = (0, Ps.useRef)(null),
        {
          after: as
        } = (0, os.f)(qs, "y");
      return (0, Ps.useEffect)((() => {
        as || null === Ms || void 0 === Ms || Ms()
      }), [as, Ms]), (0, Os.jsx)("div", {
        ref: qs,
        className: Ys()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: as
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, Os.jsx)(Bs.e, {
          allowed: Ds,
          notAllowed: ts
        })
      })
    }

    function Zs(ss) {
      let {
        onAnswer: Ms
      } = ss;
      const [qs, as] = (0, Ps.useState)(!1), [Ys, bs] = (0, Ps.useState)(!1), gs = (0, Ps.useCallback)((() => {
        bs(!0)
      }), []);
      return (0, Os.jsx)(is, {
        close: () => {
          Ms(!1)
        },
        disableExitButton: !0,
        body: (0, Os.jsxs)(Xs.i, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !qs,
            onClick: () => {
              Ms(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              Ms(!1)
            }
          },
          children: [(0, Os.jsx)(Gs, {
            onScrolledToEnd: gs
          }), (0, Os.jsx)(Fs.h, {
            className: "PublishingPolicyAgree",
            label: Ys ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !Ys,
            onLabelClick: () => {
              as(!qs)
            },
            children: (0, Os.jsx)(Fs.d, {
              checked: qs,
              setChecked: as,
              disabled: !Ys
            })
          })]
        })
      })
    }

    function Us() {
      const {
        t: ss
      } = (0, vs.H)(), [Ms, qs] = (0, Ps.useState)(!1);
      return (0, Os.jsxs)(Os.Fragment, {
        children: [(0, Os.jsxs)(ds.P, {
          className: "PublishingPolicyLink",
          onClick: () => {
            qs(!0)
          },
          children: [(0, Os.jsx)(zs.c, {
            name: "shield-halved"
          }), " ", ss("worldBuilder:publishingPolicy")]
        }), Ms && (0, Os.jsx)(is, {
          close: () => {
            qs(!1)
          },
          body: (0, Os.jsx)(Xs.i, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, Os.jsx)(Gs, {})
          })
        })]
      })
    }
  },
  6622: (ss, Ms, qs) => {
    qs.d(Ms, {
      h: () => oM,
      b: () => dM,
      f: () => XM,
      k: () => BM
    });
    var Ps = qs(60),
      as = qs(1666),
      Ys = qs(1785),
      bs = qs(2052),
      gs = qs(1467),
      vs = qs(1796),
      Fs = qs(1679),
      zs = qs(1713),
      Xs = qs(422),
      ds = qs(1345),
      os = qs.n(ds),
      Bs = qs(436),
      Os = qs(5949),
      is = qs(789),
      Ds = qs(6631),
      ts = qs(4947),
      Gs = qs(6639),
      Zs = qs(1552);

    function Us(ss) {
      let {
        icon: Ms,
        title: qs,
        disabled: Ps,
        children: as
      } = ss;
      return (0, Zs.jsxs)("div", {
        className: os()("ManageCard", {
          ManageCardDisabled: Ps
        }),
        children: [(0, Zs.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Zs.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Zs.jsx)(zs.c, {
              name: Ms
            })
          }), (0, Zs.jsx)("div", {
            children: (0, Zs.jsx)("h2", {
              className: "ManageCardTitle",
              children: qs
            })
          })]
        }), (0, Zs.jsxs)("div", {
          className: "ManageCardBody",
          children: [as, Ps && (0, Zs.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Qs(ss) {
      let {
        label: Ms,
        caption: qs,
        children: Ps
      } = ss;
      return (0, Zs.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, Zs.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Ms
        }), Ps, qs && (0, Zs.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: qs
        })]
      })
    }

    function Ws(ss) {
      let {
        label: Ms,
        caption: qs,
        disabled: Ps,
        children: as
      } = ss;
      return (0, Zs.jsxs)("div", {
        className: os()("ManageField", {
          ManageFieldDisabled: Ps
        }),
        children: [(0, Zs.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Zs.jsx)("div", {
            className: "ManageFieldLabel",
            children: Ms
          }), (0, Zs.jsx)("div", {
            className: "ManageFieldCaption",
            children: qs
          })]
        }), (0, Zs.jsx)("div", {
          className: "ManageFieldControl",
          children: as
        })]
      })
    }

    function Es(ss) {
      var Ms, qs;
      let {
        schematicData: Ps,
        updateSchematicData: as,
        publishFormEnabled: Ys,
        formEnabled: bs
      } = ss;
      const {
        t: vs
      } = (0, gs.H)(), Fs = !Ys, zs = {
        tpRequests: {
          isEnabled: () => !Ps.disableTpRequests,
          WU: ss => as("disableTpRequests", !ss)
        },
        spawnProtection: {
          isEnabled: () => !Ps.disableSpawnProtection,
          WU: ss => as("disableSpawnProtection", !ss)
        },
        spawnReset: {
          isEnabled: () => !!Ps.enableSpawnReset,
          WU: ss => as("enableSpawnReset", ss)
        },
        smpMarketplace: {
          isEnabled: () => !!Ps.enableSmpMarketplace,
          WU: ss => as("enableSmpMarketplace", ss)
        },
        survivalGuns: {
          isEnabled: () => !!Ps.enableSurvivalGuns,
          WU: ss => as("enableSurvivalGuns", ss)
        },
        fallDamage: {
          isEnabled: () => !Ps.disableFallDamage,
          WU: ss => as("disableFallDamage", !ss)
        },
        dayNight: {
          isEnabled: () => !!Ps.enableDayNight,
          WU: ss => as("enableDayNight", ss)
        }
      };
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [!1 === Ps.schematicContainsSpawnBlock && (0, Zs.jsx)("div", {
          className: "ManageWarningBanner",
          children: vs("worldBuilder:mustContainSpawnBlock")
        }), (0, Zs.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Zs.jsxs)(Us, {
            icon: "globe",
            title: vs("worldBuilder:worldRulesSection"),
            disabled: !bs,
            children: [(0, Zs.jsx)(Ws, {
              label: vs("classic:defaultGamemode"),
              caption: vs("classic:defaultGamemodeDescription"),
              disabled: Fs,
              children: (0, Zs.jsx)(ts.d, {
                controlClassName: "ManageDropdown",
                options: Os.C.map((ss => ({
                  value: ss,
                  label: Bs.w[ss]
                }))),
                value: Ps.defaultGamemode,
                onChange: ss => as("defaultGamemode", ss.value)
              })
            }), (0, Zs.jsx)(Ws, {
              label: vs("classic:voidDeathHeight"),
              caption: vs("classic:voidDeathHeightDescription"),
              disabled: Fs,
              children: (0, Zs.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Zs.jsx)("input", {
                  type: "number",
                  max: is.D,
                  value: null !== (Ms = Ps.voidDeathHeight) && void 0 !== Ms ? Ms : "",
                  onChange: ss => {
                    const Ms = parseInt(ss.target.value);
                    as("voidDeathHeight", Ms)
                  }
                }), (0, Zs.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: vs("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Zs.jsx)(Ws, {
              label: vs("classic:worldBorder"),
              caption: vs("classic:worldBorderDescription"),
              disabled: Fs,
              children: (0, Zs.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Zs.jsx)("input", {
                  type: "number",
                  min: is.L,
                  max: is.G,
                  placeholder: vs("worldBuilder:noWorldBorderLimit"),
                  value: null !== (qs = Ps.worldBorder) && void 0 !== qs ? qs : "",
                  onChange: ss => {
                    const Ms = parseInt(ss.target.value);
                    as("worldBorder", isNaN(Ms) ? null : Ms)
                  }
                }), (0, Zs.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: vs("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Zs.jsx)(Ws, {
              label: vs("classic:disableMobs"),
              caption: vs("classic:disableMobsDescription"),
              disabled: Fs,
              children: (0, Zs.jsx)(Ds.i, {
                checked: Ps.disableMobs,
                setChecked: ss => as("disableMobs", ss),
                disabled: Fs
              })
            })]
          }), (0, Zs.jsxs)(Us, {
            icon: "user-group",
            title: vs("worldBuilder:playerAndLobbySection"),
            disabled: !bs,
            children: [(0, Zs.jsx)(Ws, {
              label: vs("classic:disableKeepInventory"),
              caption: vs("classic:disableKeepInventoryDescription"),
              disabled: Fs,
              children: (0, Zs.jsx)(Ds.i, {
                checked: Ps.disableKeepInventory,
                setChecked: ss => as("disableKeepInventory", ss),
                disabled: Fs
              })
            }), (0, Zs.jsx)(Ws, {
              label: vs("classic:persistInventory"),
              caption: vs("classic:persistInventoryDescription"),
              disabled: Fs,
              children: (0, Zs.jsx)(ts.d, {
                controlClassName: "ManageDropdown",
                options: Os.k.map((ss => ({
                  value: ss,
                  label: Bs.k[ss]
                }))),
                value: Ps.persistInventory,
                onChange: ss => as("persistInventory", ss.value)
              })
            }), (0, Zs.jsx)(Ws, {
              label: vs("classic:persistWorld"),
              caption: vs("classic:persistWorldDescription"),
              disabled: Fs,
              children: (0, Zs.jsx)(Ds.i, {
                checked: Ps.persistWorld,
                setChecked: ss => as("persistWorld", ss),
                disabled: Fs
              })
            }), (0, Zs.jsx)(Ws, {
              label: vs("classic:disableLobbySpawn"),
              caption: vs("classic:disableLobbySpawnDescription"),
              disabled: Fs,
              children: (0, Zs.jsx)(Ds.i, {
                checked: Ps.disableLobbySpawn,
                setChecked: ss => as("disableLobbySpawn", ss),
                disabled: Fs
              })
            }), (0, Zs.jsx)(Ws, {
              label: vs("classic:hideLobbyCode"),
              caption: vs("classic:hideLobbyCodeDescription"),
              disabled: Fs,
              children: (0, Zs.jsx)(Ds.i, {
                checked: Ps.hideLobbyCode,
                setChecked: ss => as("hideLobbyCode", ss),
                disabled: Fs
              })
            })]
          })]
        }), (0, Zs.jsx)(Us, {
          icon: "layer-group",
          title: vs("worldBuilder:pluginsSection"),
          disabled: !bs,
          children: (0, Zs.jsx)(Gs.d, {
            callbacks: zs,
            disabled: Fs,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var cs = qs(6648),
      Ss = qs(1930),
      ps = qs(1831),
      Hs = qs(2673),
      Ks = qs(1368),
      ns = qs(6597),
      Is = qs(6668),
      ks = qs(1793),
      xs = qs(6661),
      Ls = qs(6659);
    const Ts = 50,
      ls = .3;
    async function As(ss) {
      const Ms = await
      function(ss) {
        return new Promise(((Ms, qs) => {
          const Ps = new FileReader;
          Ps.onload = () => Ms(Ps.result), Ps.onerror = qs, Ps.readAsDataURL(ss)
        }))
      }(ss), qs = await
      function(ss) {
        return new Promise(((Ms, qs) => {
          const Ps = new Image;
          Ps.onload = () => Ms(Ps), Ps.onerror = () => qs(new Error("Failed to load image")), Ps.src = ss
        }))
      }(Ms);
      if (qs.naturalHeight > qs.naturalWidth) throw new fs;
      const Ps = 1024 * Ts,
        {
          dataUrl: as,
          finalQuality: Ys
        } = function(ss, Ms) {
          const qs = document.createElement("canvas");
          qs.width = ss.naturalWidth, qs.height = ss.naturalHeight, qs.getContext("2d").drawImage(ss, 0, 0);
          let Ps = .92,
            as = qs.toDataURL("image/jpeg", Ps);
          for (; .75 * as.length > Ms && Ps > .05;) Ps -= .05, as = qs.toDataURL("image/jpeg", Ps);
          return {
            dataUrl: as,
            finalQuality: Ps
          }
        }(qs, Ps);
      if (Math.ceil(.75 * as.length) > Ps) throw new Rs;
      return {
        base64Jpg: as,
        heavilyCompressed: Ys < ls
      }
    }
    class fs extends Error {}
    class Rs extends Error {}

    function ys(ss) {
      var Ms;
      let {
        schematicId: qs,
        hasReadUploadPolicy: as,
        onPolicyValidationError: vs,
        onThumbnailReady: Fs
      } = ss;
      const {
        t: ds
      } = (0, gs.H)(), [Bs, Os] = (0, Ps.useState)(null), [is, Ds] = (0, Ps.useState)(""), [ts, Gs] = (0, Ps.useState)(""), [Us, Qs] = (0, Ps.useState)(!0), [Ws, Es] = (0, Ps.useState)(!1), cs = (0, Ps.useRef)(!1), [Ss, ps] = (0, Ps.useState)(null), [Hs, Ks] = (0, Ps.useState)(!1), [ns, ks] = (0, Ps.useState)(!1), xs = (0, Ps.useRef)(0), {
        getRootProps: Ls,
        getInputProps: Ts,
        isDragActive: ls
      } = (0, Is.d)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async ss => {
          if (0 === ss.length) return;
          const Ms = ss[0],
            qs = ++xs.current;
          ps(null), Ks(!1), Os(null), Ds(Ms.name);
          try {
            const ss = await As(Ms);
            if (qs !== xs.current) return;
            Os(ss), Ks(ss.heavilyCompressed)
          } catch (Ps) {
            if (qs !== xs.current) return;
            ps(ds(Ps instanceof fs ? "thumbnail:portraitImagesNotAllowed" : Ps instanceof Rs ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), ys = is.length <= 30 ? is : `${is.slice(0,27)}...`, Cs = null !== (Ms = null === Bs || void 0 === Bs ? void 0 : Bs.base64Jpg) && void 0 !== Ms ? Ms : null, es = ts.trim(), hs = es.length >= Xs.k && es.length <= Xs.h, Ns = ns && !Bs && !Ss, us = ns && !hs;
      return (0, Zs.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Zs.jsxs)("div", {
          ...Ls({
            className: os()("ThumbnailUploadDropzone", {
              ActiveDrag: ls,
              ValidationError: Ns
            })
          }),
          children: [(0, Zs.jsx)("input", {
            ...Ts()
          }), !ls && Cs ? (0, Zs.jsxs)(Zs.Fragment, {
            children: [(0, Zs.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Zs.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Zs.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Zs.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Zs.jsx)("img", {
                    src: Cs,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Zs.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Zs.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Zs.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Zs.jsx)("img", {
                    src: Cs,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Zs.jsxs)("div", {
              children: [(0, Zs.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: ys
              }), (0, Zs.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: ds("thumbnail:preview")
              })]
            })]
          }) : (0, Zs.jsxs)(Zs.Fragment, {
            children: [(0, Zs.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Zs.jsx)(zs.c, {
                name: "image"
              })
            }), (0, Zs.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: ds("thumbnail:dragImageHere")
            })]
          })]
        }), Ns && (0, Zs.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ds("thumbnail:imageRequired")
        }), (0, Zs.jsx)(bs.e, {
          className: os()("ThumbnailUploadNameInput", {
            ValidationError: us
          }),
          placeholderText: ds("thumbnail:thumbnailName"),
          defaultValue: ts,
          onValueChange: ss => {
            Gs(ss)
          },
          maxLength: Xs.h
        }), us && (0, Zs.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ds("thumbnail:nameRequired", {
            min: Xs.k,
            max: Xs.h
          })
        }), (0, Zs.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Zs.jsx)("input", {
            type: "checkbox",
            checked: Us,
            onChange: ss => {
              Qs(ss.target.checked)
            }
          }), ds("thumbnail:setAsThumbnailOnceApproved")]
        }), Hs && (0, Zs.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: ds("thumbnail:heavyCompressionWarning")
        }), Ss && (0, Zs.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ss
        }), (0, Zs.jsx)(Ys.j, {
          disabled: Ws,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (ks(!0), !cs.current && Bs && hs && as) {
              cs.current = !0, Es(!0), ps(null);
              try {
                await Fs(Bs.base64Jpg, es, Us ? qs : null)
              } catch (ss) {
                ps(ss.errorMessageForUser ? ds(ss.errorMessageForUser, ss.errorMessageTranslationParams) : ds("thumbnail:failedToUploadImage"))
              } finally {
                cs.current = !1, Es(!1)
              }
            } else as || vs()
          },
          children: ds(Ws ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Cs = 2e3;

    function es(ss) {
      let {
        schematicId: Ms,
        ownedThumbnailCount: qs,
        onClose: as,
        onThumbnailReady: Ys
      } = ss;
      const {
        t: bs
      } = (0, gs.H)(), {
        userContext: Fs
      } = (0, Ks.b)(), [ds, Bs] = (0, Ps.useState)(!1), [Os, is] = (0, Ps.useState)(!1), [Ds, ts] = (0, Ps.useState)(!1), Gs = (0, Ps.useRef)(), {
        loading: Us,
        eligibility: Qs
      } = (0, xs.d)(), Ws = (0, xs.g)();
      (0, Ps.useEffect)((() => () => {
        clearTimeout(Gs.current)
      }), []);
      const Es = [];
      Fs.isLoggedIn() || Es.push(bs("thumbnail:mustBeLoggedInToUpload")), qs >= Xs.W && Es.push(bs("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Xs.W
      }));
      const cs = null === Qs || void 0 === Qs ? void 0 : Qs.thumbnailUploadWait;
      if (cs && Es.push(Ws("accountAge" === cs.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", cs.until)), !ds && Es.length > 0) return (0, Zs.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, Zs.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: bs("thumbnail:cannotUploadThumbnail")
        }), Es.map((ss => (0, Zs.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, Zs.jsx)(zs.c, {
            name: "triangle-exclamation"
          }), (0, Zs.jsx)("span", {
            children: ss
          })]
        }, ss)))]
      });
      if (Us) return (0, Zs.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, Zs.jsx)(vs.c, {})
      });
      return (0, Zs.jsxs)("div", {
        className: os()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: ds
        }),
        children: [ds && (0, Zs.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, Zs.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, Zs.jsx)(zs.c, {
              name: "check"
            }), (0, Zs.jsx)(ks.c, {})]
          }), (0, Zs.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: bs("thumbnail:thumbnailUploaded")
          })]
        }), (0, Zs.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: bs("thumbnail:uploadThumbnail")
        }), (0, Zs.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, Zs.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, Zs.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: bs("thumbnail:chooseImage", {
                maxSizeKb: Ts
              })
            }), (0, Zs.jsx)(ys, {
              schematicId: Ms,
              hasReadUploadPolicy: Os,
              onPolicyValidationError: () => {
                ts(!0)
              },
              onThumbnailReady: async (ss, Ms, qs) => {
                await Ys(ss, Ms, qs), Bs(!0), Gs.current = setTimeout(as, Cs)
              }
            })]
          }), (0, Zs.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, Zs.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: bs("thumbnail:uploadPolicy")
            }), (0, Zs.jsx)(Ls.e, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, Zs.jsxs)("label", {
              className: os()("ThumbnailUploadCheckbox Policy", {
                ValidationError: Ds && !Os
              }),
              children: [(0, Zs.jsx)("input", {
                type: "checkbox",
                checked: Os,
                onChange: ss => {
                  is(ss.target.checked)
                }
              }), bs("thumbnail:agreeToUploadPolicy")]
            }), Ds && !Os && (0, Zs.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: bs("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function hs(ss) {
      let {
        imageUrl: Ms,
        thumbnailName: qs,
        onClose: Ps
      } = ss;
      const {
        t: as
      } = (0, gs.H)();
      return (0, Zs.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Zs.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: as("thumbnail:deleteThumbnail")
        }), (0, Zs.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Ms && (0, Zs.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Ms,
            alt: qs
          }), (0, Zs.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: qs
          })]
        }), (0, Zs.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: as("thumbnail:deleteThumbnailConfirmation")
        }), (0, Zs.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Zs.jsxs)(Ys.J, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Ps(!0),
            children: [(0, Zs.jsx)(zs.c, {
              name: "trash-can"
            }), " ", as("general:delete")]
          }), (0, Zs.jsx)(Ys.d, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Ps(!1),
            children: as("general:cancel")
          })]
        })]
      })
    }
    var Ns = qs(110);
    const us = ["thumbnail:policyFollowGuidelines"],
      Vs = {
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
          policyRows: us,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: us,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: us,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function ws(ss) {
      let {
        rejectedThumbnails: Ms,
        isAcknowledging: qs,
        onAcknowledge: Ps
      } = ss;
      const {
        t: as
      } = (0, gs.H)();
      return (0, Zs.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Zs.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: as("thumbnail:rejectedByModerators")
        }), Ms.map((ss => (0, Zs.jsx)(rs, {
          rejected: ss
        }, ss.thumbnail.id))), (0, Zs.jsx)(Ys.j, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Ps,
          disabled: qs,
          children: qs ? (0, Zs.jsx)(vs.c, {}) : as("thumbnail:gotIt")
        })]
      })
    }

    function rs(ss) {
      var Ms;
      let {
        rejected: {
          thumbnail: qs,
          rejection: Ps
        }
      } = ss;
      const {
        t: as
      } = (0, gs.H)(), Ys = null !== (Ms = (0, Ns.b)(Vs, Ps.policyId)) && void 0 !== Ms ? Ms : Vs["custom-game-bad-thumbnail"], bs = new Date(Ps.at).toLocaleDateString();
      return (0, Zs.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Zs.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== qs.preview && (0, Zs.jsx)("img", {
            src: qs.preview,
            alt: qs.name
          }), null === qs.preview && (0, Zs.jsx)(zs.c, {
            name: "image-slash"
          })]
        }), (0, Zs.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Zs.jsx)("div", {
            className: "RejectedThumbnailName",
            children: qs.name
          }), (0, Zs.jsx)("div", {
            children: null !== Ps.gameName ? as("thumbnail:rejectedGameAndDate", {
              game: Ps.gameName,
              date: bs
            }) : bs
          }), null !== Ps.reason && (0, Zs.jsx)("div", {
            children: as("creatorModeration:moderatorNote", {
              reason: Ps.reason
            })
          }), Ys.policyRows.length > 0 && (0, Zs.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Ys.policyRows.map((ss => (0, Zs.jsxs)("li", {
              children: [(0, Zs.jsx)(zs.c, {
                name: "x"
              }), (0, Zs.jsx)("span", {
                children: as(ss)
              })]
            }, ss)))
          }), (0, Zs.jsxs)("div", {
            children: [null !== Ys.example && null === Ps.reason && `${as(Ys.example)} `, as(Ys.fix)]
          })]
        })]
      })
    }
    var ms = qs(1480);

    function sM(ss) {
      return null !== ss.preview ? ss.preview : ss.approved ? `${ms.clientSideServerUrls.s3Url}/${(0,Ss.i)(ss.id)}` : null
    }

    function MM(ss) {
      return null !== ss.pendingKey ? {
        pendingKey: ss.pendingKey
      } : {
        thumbnailId: ss.id
      }
    }

    function qM(ss) {
      var Ms, qs;
      let {
        schematicData: bs,
        updateSchematicData: Fs,
        publishFormEnabled: Xs,
        onClose: ds
      } = ss;
      const {
        t: Bs
      } = (0, gs.H)(), {
        userContext: Os,
        isUserContextUpdating: is
      } = (0, Ks.b)(), Ds = (0, Hs.c)(), [ts, Gs] = (0, Ps.useState)([]), [Us, Qs] = (0, Ps.useState)([]), [Ws, Es] = (0, Ps.useState)(!0), [cs, Ss] = (0, Ps.useState)(!1), [Is, ks] = (0, Ps.useState)(null !== (Ms = bs.customThumbnailId) && void 0 !== Ms ? Ms : null), [xs, Ls] = (0, Ps.useState)(null), Ts = (0, Ps.useRef)(null !== (qs = bs.customThumbnailId) && void 0 !== qs ? qs : null), ls = (0, Ps.useRef)(0), As = (0, Ps.useRef)(null), fs = (0, Ps.useRef)(null), Rs = (0, Ps.useRef)(null), ys = (0, Ps.useRef)(!1);

      function Cs(ss, Ms) {
        Rs.current && (clearTimeout(Rs.current), Rs.current = null), Ls(ss), null !== ss && Ms && (Rs.current = setTimeout((() => {
          Ls(null), Rs.current = null
        }), 5e3))
      }(0, Ps.useEffect)((() => () => {
        clearTimeout(fs.current), clearTimeout(Rs.current)
      }), []);
      const Ns = (0, Ps.useCallback)((() => {
        Es(!0), ps.e.getOwnedThumbnails(Os).then((ss => {
          const Ms = [],
            qs = [];
          for (const Ps of ss.thumbnails) Ps.rejection ? Ms.push({
            thumbnail: Ps,
            rejection: Ps.rejection
          }) : qs.push(Ps);
          Ms.sort(((ss, Ms) => Ms.rejection.at - ss.rejection.at)), qs.sort(((ss, Ms) => {
            const qs = ss.approved ? 1 : 0,
              Ps = (Ms.approved ? 1 : 0) - qs;
            return 0 !== Ps ? Ps : Ms.lastUpdatedAt - ss.lastUpdatedAt
          })), Qs(Ms), Gs(qs)
        })).catch((ss => {
          console.error("Failed to fetch thumbnails:", ss)
        })).finally((() => {
          Es(!1)
        }))
      }), [Os]);
      async function us(ss, Ms, qs) {
        return ps.e.uploadSchematicThumbnail(Os, ss, Ms, qs).then((() => {
          Cs({
            text: Bs("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Ns()
        }))
      }

      function Vs() {
        ls.current = Date.now(), fs.current = null;
        const ss = As.current;
        As.current = null, Cs({
          text: Bs("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), ps.e.setSchematicThumbnail(Os, bs.schematicId, ss).then((() => {
          Ds.current && (Cs({
            text: Bs("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Ts.current = ss, Fs("customThumbnailId", ss), Fs("customThumbnailBlurhash", void 0), Fs("customThumbnailVariants", void 0))
        })).catch((ss => {
          Ds.current && (Cs({
            text: ss.errorMessageForUser ? Bs(ss.errorMessageForUser, ss.errorMessageTranslationParams) : Bs("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), ks(Ts.current))
        }))
      }

      function rs(ss) {
        ks(ss), As.current = ss;
        const Ms = Date.now() - ls.current;
        Ms >= 1e3 ? Vs() : (Cs({
          text: Bs("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), fs.current || (fs.current = setTimeout((() => {
          Vs()
        }), 1e3 - Ms)))
      }
      return (0, Ps.useEffect)((() => {
        !1 === is && Ns()
      }), [is, Ns]), (0, Zs.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Zs.jsxs)("div", {
          className: "SectionTitle",
          children: [Bs("thumbnail:gameThumbnail"), xs && (0, Zs.jsx)("span", {
            className: os()("ThumbnailActionMsg", `ThumbnailActionMsg--${xs.type}`),
            children: xs.text
          })]
        }), (0, Zs.jsxs)("div", {
          className: "SectionBody",
          children: [Us.length > 0 && (0, Zs.jsx)(ws, {
            rejectedThumbnails: Us,
            isAcknowledging: cs,
            onAcknowledge: async function() {
              Ss(!0);
              const ss = await Promise.allSettled(Us.map((ss => {
                let {
                  thumbnail: Ms
                } = ss;
                return ps.e.deleteSchematicThumbnail(Os, MM(Ms))
              })));
              if (!Ds.current) return;
              Ss(!1);
              const Ms = ss.filter((ss => "rejected" === ss.status));
              Ms.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Ms), Cs({
                text: Bs("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Ns()
            }
          }), (0, Zs.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Zs.jsxs)("div", {
              className: os()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Is
              }),
              onClick: () => rs(null),
              children: [(0, Zs.jsx)(ns.e, {
                game: {
                  schematicId: bs.schematicId,
                  imageBlurhash: bs.imageBlurhash
                }
              }), (0, Zs.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Bs("general:default")
              })]
            }), Ws && (0, Zs.jsx)(vs.c, {}), ts.map((ss => {
              var Ms;
              const qs = sM(ss);
              return (0, Zs.jsxs)("div", {
                className: os()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ss.approved && Is === ss.id,
                  ThumbnailGridItemPending: !ss.approved
                }),
                onClick: () => {
                  ss.approved && rs(ss.id)
                },
                children: [null !== qs && (0, Zs.jsx)("img", {
                  src: qs,
                  alt: ss.name
                }), (0, Zs.jsx)(Ys.J, {
                  className: "ThumbnailDeleteButton",
                  onClick: Ms => async function(ss, Ms) {
                    ss.stopPropagation();
                    const qs = await as.NotificationProvider.showCustomPopup({
                        body: ss => (0, Zs.jsx)(hs, {
                          imageUrl: sM(Ms),
                          thumbnailName: Ms.name,
                          onClose: Ms => {
                            Ms && (ys.current = !0), ss()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: ds
                      }).getResult(),
                      Ps = ys.current;
                    ys.current = !1, Ps && !0 === qs && (Ds.current && Cs({
                      text: Bs("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), ps.e.deleteSchematicThumbnail(Os, MM(Ms)).then((() => {
                      Ds.current && (Cs({
                        text: Bs("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Ms.id && Ts.current === Ms.id && rs(null), Ns())
                    })).catch((ss => {
                      Ds.current && Cs({
                        text: ss.errorMessageForUser ? Bs(ss.errorMessageForUser, ss.errorMessageTranslationParams) : Bs("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Ms, ss),
                  children: (0, Zs.jsx)(zs.c, {
                    name: "trash-can"
                  })
                }), ss.approved && (0, Zs.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ss.name
                }), !ss.approved && (0, Zs.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Zs.jsx)(zs.c, {
                    name: "hourglass-clock"
                  })
                }), !ss.approved && (0, Zs.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ss.name, (0, Zs.jsx)("br", {}), Bs("thumbnail:pendingApproval")]
                })]
              }, null !== (Ms = ss.id) && void 0 !== Ms ? Ms : ss.pendingKey)
            })), (0, Zs.jsxs)("div", {
              className: os()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Xs
              }),
              onClick: () => {
                Xs && function(ss) {
                  let {
                    schematicId: Ms,
                    ownedThumbnailCount: qs,
                    onThumbnailReady: Ps,
                    onClose: Ys
                  } = ss;
                  as.NotificationProvider.showCustomPopup({
                    body: ss => (0, Zs.jsx)(es, {
                      schematicId: Ms,
                      ownedThumbnailCount: qs,
                      onClose: ss,
                      onThumbnailReady: Ps
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Ys,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: bs.schematicId,
                  ownedThumbnailCount: ts.length,
                  onThumbnailReady: us,
                  onClose: ds
                })
              },
              children: [(0, Zs.jsx)(zs.c, {
                name: "plus"
              }), (0, Zs.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Bs("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var PM = qs(2713),
      aM = qs(6691),
      YM = qs(6700),
      bM = qs(6746);

    function gM(ss) {
      let {
        schematicData: Ms,
        setTexturePack: qs,
        initializeTexturePack: as,
        publishFormEnabled: Ys
      } = ss;
      const {
        t: bs
      } = (0, gs.H)(), [vs, Fs] = (0, Ps.useState)(null), [zs, Xs] = (0, Ps.useState)(null), [ds, Bs] = (0, Ps.useState)(!1), Os = (0, Hs.c)(), is = Ys && !ds, Ds = Ms.customTexturePackKey;

      function ts(ss) {
        var Ms;
        Fs(ss.metaData.id), Xs(null !== (Ms = ss.metaData.fromFolderName) && void 0 !== Ms ? Ms : null), (ss.metaData.id !== PM.l.CUSTOM || ss.metaData.fromFolderName) && qs(ss)
      }
      return (0, Ps.useEffect)((() => {
        Ds && (Bs(!0), (0, aM.b)(Ds).then((ss => {
          var Ms;
          Os.current && (ss ? (Fs(ss.metaData.id), Xs(null !== (Ms = ss.metaData.fromFolderName) && void 0 !== Ms ? Ms : null), as(ss)) : console.error(`No texture pack at ${Ds}`))
        })).catch((ss => {
          console.error("Error fetching texture pack: ", ss)
        })).finally((() => {
          Bs(!1)
        })))
      }), [Ds, as, Os]), (0, Zs.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Zs.jsx)("div", {
          className: "SectionTitle",
          children: bs("customTexturePack:customTexturePack")
        }), (0, Zs.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Zs.jsx)("div", {
            className: os()("TexturePack", {
              Selected: null === vs && !ds,
              Disabled: !is
            }),
            onClick: () => {
              is && (Fs(null), qs(null), Xs(null))
            },
            children: (0, Zs.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(PM.l).map((ss => (0, Zs.jsx)(YM.h, {
            id: ss,
            isSelected: ss === vs,
            setSelected: ts,
            disabled: !is
          }, ss)))]
        }), vs === PM.l.CUSTOM && (0, Zs.jsx)(bM.e, {
          folderName: zs,
          onTexturePackUpdated: ts,
          disabled: !is,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var vM = qs(6776);

    function FM(ss) {
      var Ms;
      let {
        gameCategory: qs,
        setGameCategory: Ps,
        disabled: as
      } = ss;
      const bs = null !== (Ms = (0, Bs.rb)(qs)) && void 0 !== Ms ? Ms : "other";
      return (0, Zs.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Zs.jsx)(Ds.h, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: as,
          children: (0, Zs.jsx)(ts.d, {
            options: Bs.kb.map((ss => ({
              value: ss,
              label: Bs.hb[ss]
            }))),
            value: bs,
            onChange: ss => {
              ss.value !== bs && Ps(Bs.bb[ss.value][0])
            }
          })
        }), (0, Zs.jsx)(Ds.h, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: as,
          children: (0, Zs.jsx)("div", {
            className: "GameCategoryOptions",
            children: Bs.bb[bs].map((ss => (0, Zs.jsx)(Ys.P, {
              active: ss === qs,
              onClick: () => {
                Ps(ss)
              },
              children: (0, Bs.qb)(ss)
            }, ss)))
          })
        })]
      })
    }
    var zM = qs(6650);

    function XM(ss) {
      let {
        editor: Ms,
        onClose: qs
      } = ss;
      const {
        t: Ps
      } = (0, gs.H)(), {
        schematicData: as,
        updateSchematicData: Ys,
        publishFormEnabled: vs,
        formEnabled: Fs
      } = Ms;
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [(0, Zs.jsxs)(Us, {
          icon: "pen-to-square",
          title: Ps("worldBuilder:basicsSection"),
          disabled: !Fs,
          children: [(0, Zs.jsx)(Qs, {
            label: Ps("general:name"),
            caption: Ps("worldBuilder:schematicNameTagsHint"),
            children: (0, Zs.jsx)(bs.e, {
              className: "SchematicPageName",
              defaultValue: as.name,
              onValueChange: ss => Ys("name", ss),
              placeholderText: Ps("worldBuilder:schematicNamePlaceholder"),
              maxLength: Xs.wb
            })
          }), (0, Zs.jsx)(Qs, {
            label: Ps("general:description"),
            children: (0, Zs.jsx)(bs.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: as.description,
              onValueChange: ss => Ys("description", ss),
              placeholderText: Ps("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Xs.vb
            })
          }), (0, Zs.jsx)(FM, {
            gameCategory: as.gameCategory,
            setGameCategory: ss => Ys("gameCategory", ss),
            disabled: !vs
          }), !0 === as.gamePublished && (0, Zs.jsx)(qM, {
            schematicData: as,
            updateSchematicData: Ys,
            publishFormEnabled: vs,
            onClose: function() {
              null === qs || void 0 === qs || qs()
            }
          }), (0, Zs.jsx)(zM.e, {})]
        }), (0, Zs.jsx)(Es, {
          schematicData: as,
          updateSchematicData: Ys,
          publishFormEnabled: vs,
          formEnabled: Fs
        }), !0 === as.gamePublished && (0, Zs.jsx)(Us, {
          icon: "palette",
          title: Ps("worldBuilder:texturePackSection"),
          disabled: !Fs,
          children: (0, Zs.jsx)(gM, {
            schematicData: as,
            setTexturePack: Ms.setTexturePack,
            initializeTexturePack: Ms.initializeTexturePack,
            publishFormEnabled: vs
          })
        })]
      })
    }

    function dM(ss) {
      let {
        editor: Ms
      } = ss;
      const {
        t: qs
      } = (0, gs.H)(), {
        schematicData: Ps,
        formEnabled: as,
        hasUnsavedChanges: bs,
        publishSuspendedUntil: Xs
      } = Ms, ds = (0, xs.k)(), os = !0 === Ps.gamePublished ? Xs : null, Bs = as && bs && null === os;
      return (0, Zs.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== os && (0, Zs.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: ds(os)
        }), as && bs && null === os && (0, Zs.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Zs.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), qs("worldBuilder:unsavedChanges")]
        }), (0, Zs.jsx)(Fs.f, {
          tooltipInner: (0, Zs.jsx)("div", {
            className: "SaveButtonTooltip",
            children: qs(as && !bs ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Zs.jsxs)(Ys.c, {
            className: "SaveChangesButton",
            onClick: () => Ms.saveSchematic(Ps.gamePublished),
            disabled: !Bs,
            children: [(0, Zs.jsxs)("span", {
              className: as ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Zs.jsx)(zs.c, {
                name: "wrench"
              }), " ", qs("worldBuilder:saveChanges")]
            }), !as && (0, Zs.jsx)(vs.c, {})]
          })
        })]
      })
    }

    function oM(ss) {
      let {
        schematic: Ms,
        onSchematicUpdate: qs,
        onClose: as,
        inSourceWorld: bs,
        presetGameCategory: vs
      } = ss;
      const {
        t: Fs
      } = (0, gs.H)();

      function zs() {
        null === as || void 0 === as || as()
      }
      const Xs = (0, vM.b)(Ms, {
        onNavigateAway: zs,
        inSourceWorld: bs,
        presetGameCategory: vs
      });
      return (0, Ps.useEffect)((() => {
        null === qs || void 0 === qs || qs(Xs.schematicData)
      }), [Xs.schematicData, qs]), (0, Zs.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Zs.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Zs.jsx)(Ys.b, {
            onClick: zs,
            children: Fs("worldBuilder:back")
          }), (0, Zs.jsx)(Us, {
            icon: "rocket-launch",
            title: Fs("worldBuilder:actionsSection"),
            disabled: !Xs.formEnabled,
            children: (0, Zs.jsx)(cs.d, {
              editor: Xs
            })
          }), (0, Zs.jsx)(XM, {
            editor: Xs,
            onClose: zs
          })]
        }), (0, Zs.jsx)(dM, {
          editor: Xs
        })]
      })
    }

    function BM(ss) {
      let {
        schematic: Ms,
        onSchematicUpdate: qs,
        onClose: Ps,
        inSourceWorld: Ys,
        presetGameCategory: bs
      } = ss;
      as.NotificationProvider.showCustomPopup({
        body: ss => (0, Zs.jsx)(oM, {
          schematic: Ms,
          onSchematicUpdate: qs,
          onClose: ss,
          inSourceWorld: Ys,
          presetGameCategory: bs
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Ps,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6648: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => os
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1467),
      bs = qs(1713),
      gs = qs(1785),
      vs = qs(1679),
      Fs = qs(1796),
      zs = qs(6650),
      Xs = qs(6661),
      ds = qs(1552);

    function os(ss) {
      let {
        editor: Ms,
        className: qs,
        publishRefusal: Ps = null
      } = ss;
      const {
        t: os
      } = (0, Ys.H)(), {
        schematicData: Bs,
        formEnabled: Os,
        publishFormEnabled: is,
        publishSuspendedUntil: Ds
      } = Ms, ts = !Os || !is, Gs = (0, Xs.k)();
      return (0, ds.jsxs)("div", {
        className: as()("PublishButtonContainer", qs),
        children: [Ms.canEditSourceWorld && (0, ds.jsxs)(gs.c, {
          onClick: Ms.editSourceWorld,
          disabled: !Os,
          children: [(0, ds.jsx)(bs.c, {
            name: "edit"
          }), " ", os("worldBuilder:editSourceWorld")]
        }), !Bs.gamePublished && (0, ds.jsx)(vs.f, {
          tooltipInner: (0, ds.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Ps && void 0 !== Ps ? Ps : os("worldBuilder:publishAsGameDescription")
          }),
          children: (0, ds.jsxs)(gs.j, {
            onClick: () => Ms.saveSchematic(!0),
            disabled: ts || null !== Ps || null !== Ds,
            children: [(0, ds.jsx)(bs.c, {
              name: "rocket-launch"
            }), " ", os("worldBuilder:publishAsGame"), " ", (0, ds.jsx)(bs.c, {
              name: "info-circle"
            })]
          })
        }), !0 === Bs.gamePublished && (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsx)(vs.f, {
            tooltipInner: (0, ds.jsx)("div", {
              className: "PublishButtonTooltip",
              children: os("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, ds.jsxs)(gs.J, {
              onClick: Ms.unpublishSchematic,
              disabled: ts,
              children: [(0, ds.jsx)(bs.c, {
                name: "rocket-launch"
              }), " ", os("worldBuilder:unpublishAsGame"), " ", (0, ds.jsx)(bs.c, {
                name: "info-circle"
              })]
            })
          }), (0, ds.jsxs)(gs.c, {
            onClick: Ms.playGame,
            disabled: ts,
            children: [(0, ds.jsx)(bs.c, {
              name: "joystick"
            }), " ", os("general:playGame")]
          })]
        }), !Os && (0, ds.jsx)(Fs.c, {
          loaderType: "Secondary"
        }), !Bs.gamePublished && null !== Ds && (0, ds.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Gs(Ds)
        }), Ms.askingPublishingPolicy && (0, ds.jsx)(zs.d, {
          onAnswer: Ms.answerPublishingPolicy
        })]
      })
    }
  },
  6691: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      d: () => Ys
    });
    var Ps = qs(1480),
      as = qs(1831);
    async function Ys(ss, Ms) {
      try {
        return await as.e.getGame(ss, Ms, !0)
      } catch (qs) {
        if ((0, as.f)(qs)) throw qs;
        return console.error("Failed to get game, asking again", qs), await as.e.getGame(ss, Ms, !0)
      }
    }
    async function bs(ss) {
      const Ms = await fetch(`${Ps.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Ms.status || 403 === Ms.status) return null;
      if (!Ms.ok) throw new Error(`Failed to download the texture pack (${Ms.status})`);
      return await Ms.json()
    }
  },
  6661: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      g: () => vs,
      k: () => Fs
    });
    var Ps = qs(60),
      as = qs(1831),
      Ys = qs(1467),
      bs = qs(1368);

    function gs() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Ms
      } = (0, bs.b)(), [qs, Ys] = (0, Ps.useState)((() => ({
        loading: ss && Ms.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Ps.useEffect)((() => {
          if (!ss || !Ms.isLoggedIn()) return void Ys({
            loading: !1,
            eligibility: null
          });
          let qs = !1;
          return as.e.getCreatorEligibility(Ms).then((ss => {
            qs || Ys({
              loading: !1,
              eligibility: ss
            })
          })).catch((ss => {
            console.warn("Failed to load creator eligibility", ss), qs || Ys({
              loading: !1,
              eligibility: null
            })
          })), () => {
            qs = !0
          }
        }), [Ms, ss]), null === qs.eligibility) return qs;
      const gs = Date.now(),
        {
          thumbnailUploadWait: vs,
          publishSuspendedUntil: Fs
        } = qs.eligibility;
      return {
        loading: qs.loading,
        eligibility: {
          thumbnailUploadWait: null !== vs && vs.until > gs ? vs : null,
          publishSuspendedUntil: null !== Fs && Fs > gs ? Fs : null
        }
      }
    }

    function vs() {
      const {
        t: ss,
        selectedLanguage: Ms
      } = (0, Ys.H)();
      return (qs, Ps) => ss(qs, {
        date: (0, Ys.e)(Ms.code, qs, Ps, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Fs() {
      const {
        t: ss,
        selectedLanguage: Ms
      } = (0, Ys.H)();
      return qs => {
        const Ps = "worldBuilder:publishSuspended";
        return ss(Ps, {
          date: (0, Ys.e)(Ms.code, Ps, qs, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6776: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Gs
    });
    var Ps = qs(60),
      as = qs(105),
      Ys = qs(782),
      bs = qs(753),
      gs = qs(3382),
      vs = qs(1888),
      Fs = qs(25),
      zs = qs(2375),
      Xs = qs(1831),
      ds = qs(5916),
      os = qs(1666),
      Bs = qs(2297),
      Os = qs(1368),
      is = qs(1855),
      Ds = qs(6661);

    function ts(ss, Ms) {
      return {
        schematicId: ss.schematicId,
        name: ss.name,
        description: ss.description,
        gamePublished: Ms,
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

    function Gs(ss) {
      var Ms, qs;
      let {
        onNavigateAway: Gs,
        inSourceWorld: Zs = !1,
        canManage: Us = !0,
        presetGameCategory: Qs = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Ws
      } = (0, Os.b)(), Es = (0, is.useNavigatePreserveSearch)(), [cs, Ss] = (0, Ps.useState)({
        ...ss,
        gameCategory: null !== Qs && void 0 !== Qs ? Qs : ss.gameCategory
      }), [ps, Hs] = (0, Ps.useState)("Enter"), [Ks, ns] = (0, Ps.useState)(void 0), [Is, ks] = (0, Ps.useState)(!1), xs = (0, Ps.useRef)(ts(ss, ss.gamePublished)), Ls = (0, Ps.useRef)(void 0), Ts = "Enter" === ps, ls = null !== (Ms = null === (qs = (0, Ds.d)(Us).eligibility) || void 0 === qs ? void 0 : qs.publishSuspendedUntil) && void 0 !== Ms ? Ms : null, As = Ws.playerHasRank("developer") || Ws.playerHasRank("admin") || "Enter" === ps && !1 !== cs.schematicContainsSpawnBlock, fs = void 0 !== Ks && Ks !== Ls.current || JSON.stringify(ts(cs, cs.gamePublished)) !== JSON.stringify(xs.current);

      function Rs(ss, Ms) {
        Ss((qs => ({
          ...qs,
          [ss]: Ms
        })))
      }
      const ys = (0, Ps.useCallback)((ss => {
        Ls.current = ss, ns(ss)
      }), []);

      function Cs() {
        return (0, vs.u)((0, Ys.z)(cs.schematicId), cs)
      }

      function es(ss, Ms) {
        Hs("Loading");
        const qs = ts(cs, ss),
          Ps = Ks !== Ls.current ? Ks : void 0;
        Xs.e.updateSchematic(Ws, qs, Ps, Ms).then((Ms => {
          let {
            customTexturePackKey: Ps
          } = Ms;
          Hs("Success"), Rs("customTexturePackKey", Ps), xs.current = qs, Ls.current = void 0, ns(void 0), !ss || cs.gamePublished || Gs || Bs.i.showGamePublished(cs.name, Cs()), setTimeout((() => {
            Rs("gamePublished", ss), Hs("Enter")
          }), 1e3)
        })).catch((ss => {
          if (ss instanceof bs.b && ss.errorMessageForUser === gs.z && void 0 === Ms) return Hs("Enter"), void ks(!0);
          var qs;
          (console.error("Failed to save schematic:", ss), Hs("Error"), ss instanceof bs.b && ss.errorMessageForUser) && os.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ss.errorMessageForUser,
            textOpts: {
              subtitle: null !== (qs = ss.errorMessageTranslationParams) && void 0 !== qs ? qs : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            Hs("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: cs,
        updateSchematicData: Rs,
        setTexturePack: ns,
        initializeTexturePack: ys,
        updateState: ps,
        formEnabled: Ts,
        publishFormEnabled: As,
        hasUnsavedChanges: fs,
        publishSuspendedUntil: ls,
        canEditSourceWorld: !Zs,
        saveSchematic: es,
        unpublishSchematic: function() {
          os.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ss => {
            !0 === ss && es(!1)
          }))
        },
        askingPublishingPolicy: Is,
        answerPublishingPolicy: function(ss) {
          ks(!1), ss && es(!0, gs.D)
        },
        editSourceWorld: function() {
          Hs("Loading"), ds.b.getSourceWorld(cs.schematicId).then((ss => {
            zs.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Fs.l)("other"), Es((0, as.e)("classic", ss)), null === Gs || void 0 === Gs || Gs()
          })).catch((ss => {
            console.error("Failed to get source world:", ss), Hs("Error"), setTimeout((() => {
              Hs("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          zs.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Es(Cs()), null === Gs || void 0 === Gs || Gs()
        }
      }
    }
  },
  6634: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);