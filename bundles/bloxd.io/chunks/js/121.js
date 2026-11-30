export const id = 121;
export const ids = [121];
export const modules = {
  6067: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Hs,
      g: () => Us,
      k: () => as
    });
    fs(6069);
    var Ts = fs(1260),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(1531),
      ls = (fs(53), fs(5372)),
      Fs = fs(1500),
      vs = fs(1357);

    function Us(ss) {
      let {
        children: Qs,
        label: fs,
        className: ws,
        circleInfoText: ls,
        disabled: Us,
        onLabelClick: Hs
      } = ss;
      const {
        t: as
      } = (0, Ts.D)(), Bs = (0, vs.jsxs)("div", {
        className: Ds()("Label", {
          ClickableLabel: void 0 !== Hs
        }),
        onClick: Hs,
        children: [as(fs), ls && (0, vs.jsx)(Fs.e, {
          name: "circle-info"
        })]
      });
      return (0, vs.jsxs)("div", {
        className: Ds()("LabeledInput", {
          [ws]: ws,
          DisabledLabelInput: Us
        }),
        children: [ls && (0, vs.jsx)(Ks.h, {
          tooltipInner: (0, vs.jsx)("div", {
            className: "LabeledInputTooltip",
            children: as(ls)
          }),
          children: Bs
        }), !ls && Bs, Qs]
      })
    }

    function Hs(ss) {
      let {
        checked: Qs,
        setChecked: fs,
        disabled: Ts = !1
      } = ss;
      return (0, vs.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Ts || void 0,
        onClick: ss => {
          Ts || fs(!Qs)
        },
        children: (0, vs.jsx)(ls.e, {
          checked: Qs,
          onChange: ss => {
            fs(ss.target.checked)
          },
          disabled: Ts
        })
      })
    }

    function as(ss) {
      let {
        checked: Qs,
        setChecked: fs,
        disabled: Ts
      } = ss;
      return (0, vs.jsx)("div", {
        className: Ds()("SwitchContainer", {
          SwitchContainerDisabled: Ts
        }),
        onClick: () => {
          Ts || fs(!Qs)
        },
        children: (0, vs.jsx)(ls.e, {
          className: "SwitchCheckbox",
          checked: Qs,
          onChange: ss => {
            fs(ss.target.checked)
          },
          disabled: !!Ts
        })
      })
    }
  },
  6074: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(5674),
      Ks = fs(1260),
      ls = fs(1357);
    const Fs = [...Ds.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function vs(ss) {
      const {
        disabled: Qs,
        hideWrapper: fs
      } = ss, {
        t: Ts
      } = (0, Ks.D)(), vs = ss.advancedMode ? Fs.map((Qs => [Qs, ss.callbacks[Qs]])) : Ds.i.map((Qs => [Qs, ss.callbacks[Qs]])), Hs = (0, ls.jsx)("div", {
        className: ws()("PluginsGrid", {
          SectionBody: !fs
        }),
        children: vs.map((ss => {
          let [fs, Ts] = ss;
          return (0, ls.jsx)(Us, {
            plugin: fs,
            callbacks: Ts,
            disabled: Qs
          }, fs)
        }))
      });
      return fs ? Hs : (0, ls.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, ls.jsx)("div", {
          className: "SectionTitle",
          children: Ts("worldBuilder:pluginsSection")
        }), Hs]
      })
    }

    function Us(ss) {
      let {
        plugin: Qs,
        callbacks: {
          isEnabled: fs,
          JG: Ts
        },
        disabled: Ds
      } = ss;
      const {
        t: Fs
      } = (0, Ks.D)(), vs = fs();
      return (0, ls.jsxs)("div", {
        className: ws()("PluginCard", {
          PluginCardEnabled: vs,
          PluginCardDisabledForm: Ds
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Ds || void 0,
        onClick: () => {
          Ds || Ts(!vs)
        },
        children: [(0, ls.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, ls.jsx)("img", {
            src: `/textures/games/classic/customGames/${Qs}.png`,
            alt: Qs
          })
        }), (0, ls.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, ls.jsx)("div", {
            className: "PluginCardTitle",
            children: Fs(Hs[Qs])
          }), (0, ls.jsx)("div", {
            className: "PluginCardDescription",
            children: Fs(as[Qs])
          })]
        }), (0, ls.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Fs(vs ? "general:on" : "general:off")
        })]
      })
    }
    const Hs = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      as = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6088: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(1260),
      Ks = fs(1500),
      ls = fs(1357);

    function Fs(ss) {
      let {
        textKey: Qs,
        allowed: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ds.D)();
      return (0, ls.jsxs)("li", {
        className: ws()("PolicyListItem", fs ? "Allowed" : "NotAllowed"),
        children: [(0, ls.jsx)(Ks.e, {
          name: fs ? "check" : "x"
        }), (0, ls.jsx)("span", {
          children: Ts(Qs)
        })]
      })
    }

    function vs(ss) {
      let {
        allowed: Qs,
        notAllowed: fs
      } = ss;
      return (0, ls.jsxs)("ul", {
        className: "PolicyList",
        children: [Qs.map((ss => (0, ls.jsx)(Fs, {
          textKey: ss,
          allowed: !0
        }, ss))), fs.map((ss => (0, ls.jsx)(Fs, {
          textKey: ss,
          allowed: !1
        }, ss)))]
      })
    }
  },
  6083: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ns,
      g: () => cs
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(73),
      ls = fs(3065),
      Fs = fs(1260),
      vs = fs(6067),
      Us = fs(1500),
      Hs = fs(1524),
      as = fs(1602),
      Bs = fs(5622),
      Os = fs(6088),
      As = fs(1357);

    function Ms(ss) {
      return (0, Ks.createPortal)((0, As.jsx)(Hs.d, {
        ...ss
      }), document.body)
    }
    const ys = ls.D.map((ss => `worldBuilder:publishingPolicy_${ss}`)),
      es = Object.keys(ls.E).map((ss => `worldBuilder:publishingPolicy_${ss}`));

    function ns(ss) {
      let {
        onScrolledToEnd: Qs
      } = ss;
      const fs = (0, Ts.useRef)(null),
        {
          after: ws
        } = (0, Bs.b)(fs, "y");
      return (0, Ts.useEffect)((() => {
        ws || null === Qs || void 0 === Qs || Qs()
      }), [ws, Qs]), (0, As.jsx)("div", {
        ref: fs,
        className: Ds()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: ws
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, As.jsx)(Os.d, {
          allowed: ys,
          notAllowed: es
        })
      })
    }

    function Ns(ss) {
      let {
        onAnswer: Qs
      } = ss;
      const [fs, ws] = (0, Ts.useState)(!1), [Ds, Ks] = (0, Ts.useState)(!1), ls = (0, Ts.useCallback)((() => {
        Ks(!0)
      }), []);
      return (0, As.jsx)(Ms, {
        close: () => {
          Qs(!1)
        },
        disableExitButton: !0,
        body: (0, As.jsxs)(Hs.h, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !fs,
            onClick: () => {
              Qs(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              Qs(!1)
            }
          },
          children: [(0, As.jsx)(ns, {
            onScrolledToEnd: ls
          }), (0, As.jsx)(vs.g, {
            className: "PublishingPolicyAgree",
            label: Ds ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !Ds,
            onLabelClick: () => {
              ws(!fs)
            },
            children: (0, As.jsx)(vs.c, {
              checked: fs,
              setChecked: ws,
              disabled: !Ds
            })
          })]
        })
      })
    }

    function cs() {
      const {
        t: ss
      } = (0, Fs.D)(), [Qs, fs] = (0, Ts.useState)(!1);
      return (0, As.jsxs)(As.Fragment, {
        children: [(0, As.jsxs)(as.P, {
          className: "PublishingPolicyLink",
          onClick: () => {
            fs(!0)
          },
          children: [(0, As.jsx)(Us.e, {
            name: "shield-halved"
          }), " ", ss("worldBuilder:publishingPolicy")]
        }), Qs && (0, As.jsx)(Ms, {
          close: () => {
            fs(!1)
          },
          body: (0, As.jsx)(Hs.h, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, As.jsx)(ns, {})
          })
        })]
      })
    }
  },
  6062: (ss, Qs, fs) => {
    fs.d(Qs, {
      h: () => BQ,
      d: () => aQ,
      f: () => HQ,
      k: () => OQ
    });
    var Ts = fs(53),
      ws = fs(1521),
      Ds = fs(1602),
      Ks = fs(1839),
      ls = fs(1260),
      Fs = fs(1491),
      vs = fs(1531),
      Us = fs(1500),
      Hs = fs(1303),
      as = fs(1165),
      Bs = fs.n(as),
      Os = fs(340),
      As = fs(5674),
      Ms = fs(1319),
      ys = fs(6067),
      es = fs(4549),
      ns = fs(6074),
      Ns = fs(1357);

    function cs(ss) {
      let {
        icon: Qs,
        title: fs,
        disabled: Ts,
        children: ws
      } = ss;
      return (0, Ns.jsxs)("div", {
        className: Bs()("ManageCard", {
          ManageCardDisabled: Ts
        }),
        children: [(0, Ns.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Ns.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Ns.jsx)(Us.e, {
              name: Qs
            })
          }), (0, Ns.jsx)("div", {
            children: (0, Ns.jsx)("h2", {
              className: "ManageCardTitle",
              children: fs
            })
          })]
        }), (0, Ns.jsxs)("div", {
          className: "ManageCardBody",
          children: [ws, Ts && (0, Ns.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Gs(ss) {
      let {
        label: Qs,
        caption: fs,
        children: Ts
      } = ss;
      return (0, Ns.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, Ns.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Qs
        }), Ts, fs && (0, Ns.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: fs
        })]
      })
    }

    function Cs(ss) {
      let {
        label: Qs,
        caption: fs,
        disabled: Ts,
        children: ws
      } = ss;
      return (0, Ns.jsxs)("div", {
        className: Bs()("ManageField", {
          ManageFieldDisabled: Ts
        }),
        children: [(0, Ns.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Ns.jsx)("div", {
            className: "ManageFieldLabel",
            children: Qs
          }), (0, Ns.jsx)("div", {
            className: "ManageFieldCaption",
            children: fs
          })]
        }), (0, Ns.jsx)("div", {
          className: "ManageFieldControl",
          children: ws
        })]
      })
    }

    function ks(ss) {
      var Qs, fs;
      let {
        schematicData: Ts,
        updateSchematicData: ws,
        publishFormEnabled: Ds,
        formEnabled: Ks
      } = ss;
      const {
        t: Fs
      } = (0, ls.D)(), vs = !Ds, Us = {
        tpRequests: {
          isEnabled: () => !Ts.disableTpRequests,
          JG: ss => ws("disableTpRequests", !ss)
        },
        spawnProtection: {
          isEnabled: () => !Ts.disableSpawnProtection,
          JG: ss => ws("disableSpawnProtection", !ss)
        },
        spawnReset: {
          isEnabled: () => !!Ts.enableSpawnReset,
          JG: ss => ws("enableSpawnReset", ss)
        },
        smpMarketplace: {
          isEnabled: () => !!Ts.enableSmpMarketplace,
          JG: ss => ws("enableSmpMarketplace", ss)
        },
        survivalGuns: {
          isEnabled: () => !!Ts.enableSurvivalGuns,
          JG: ss => ws("enableSurvivalGuns", ss)
        },
        fallDamage: {
          isEnabled: () => !Ts.disableFallDamage,
          JG: ss => ws("disableFallDamage", !ss)
        },
        dayNight: {
          isEnabled: () => !!Ts.enableDayNight,
          JG: ss => ws("enableDayNight", ss)
        }
      };
      return (0, Ns.jsxs)(Ns.Fragment, {
        children: [!1 === Ts.schematicContainsSpawnBlock && (0, Ns.jsx)("div", {
          className: "ManageWarningBanner",
          children: Fs("worldBuilder:mustContainSpawnBlock")
        }), (0, Ns.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Ns.jsxs)(cs, {
            icon: "globe",
            title: Fs("worldBuilder:worldRulesSection"),
            disabled: !Ks,
            children: [(0, Ns.jsx)(Cs, {
              label: Fs("classic:defaultGamemode"),
              caption: Fs("classic:defaultGamemodeDescription"),
              disabled: vs,
              children: (0, Ns.jsx)(es.d, {
                controlClassName: "ManageDropdown",
                options: As.C.map((ss => ({
                  value: ss,
                  label: Os.u[ss]
                }))),
                value: Ts.defaultGamemode,
                onChange: ss => ws("defaultGamemode", ss.value)
              })
            }), (0, Ns.jsx)(Cs, {
              label: Fs("classic:voidDeathHeight"),
              caption: Fs("classic:voidDeathHeightDescription"),
              disabled: vs,
              children: (0, Ns.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Ns.jsx)("input", {
                  type: "number",
                  max: Ms.D,
                  value: null !== (Qs = Ts.voidDeathHeight) && void 0 !== Qs ? Qs : "",
                  onChange: ss => {
                    const Qs = parseInt(ss.target.value);
                    ws("voidDeathHeight", Qs)
                  }
                }), (0, Ns.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Fs("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Ns.jsx)(Cs, {
              label: Fs("classic:worldBorder"),
              caption: Fs("classic:worldBorderDescription"),
              disabled: vs,
              children: (0, Ns.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Ns.jsx)("input", {
                  type: "number",
                  min: Ms.G,
                  max: Ms.E,
                  placeholder: Fs("worldBuilder:noWorldBorderLimit"),
                  value: null !== (fs = Ts.worldBorder) && void 0 !== fs ? fs : "",
                  onChange: ss => {
                    const Qs = parseInt(ss.target.value);
                    ws("worldBorder", isNaN(Qs) ? null : Qs)
                  }
                }), (0, Ns.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Fs("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Ns.jsx)(Cs, {
              label: Fs("classic:disableMobs"),
              caption: Fs("classic:disableMobsDescription"),
              disabled: vs,
              children: (0, Ns.jsx)(ys.k, {
                checked: Ts.disableMobs,
                setChecked: ss => ws("disableMobs", ss),
                disabled: vs
              })
            })]
          }), (0, Ns.jsxs)(cs, {
            icon: "user-group",
            title: Fs("worldBuilder:playerAndLobbySection"),
            disabled: !Ks,
            children: [(0, Ns.jsx)(Cs, {
              label: Fs("classic:disableKeepInventory"),
              caption: Fs("classic:disableKeepInventoryDescription"),
              disabled: vs,
              children: (0, Ns.jsx)(ys.k, {
                checked: Ts.disableKeepInventory,
                setChecked: ss => ws("disableKeepInventory", ss),
                disabled: vs
              })
            }), (0, Ns.jsx)(Cs, {
              label: Fs("classic:persistInventory"),
              caption: Fs("classic:persistInventoryDescription"),
              disabled: vs,
              children: (0, Ns.jsx)(es.d, {
                controlClassName: "ManageDropdown",
                options: As.m.map((ss => ({
                  value: ss,
                  label: Os.h[ss]
                }))),
                value: Ts.persistInventory,
                onChange: ss => ws("persistInventory", ss.value)
              })
            }), (0, Ns.jsx)(Cs, {
              label: Fs("classic:persistWorld"),
              caption: Fs("classic:persistWorldDescription"),
              disabled: vs,
              children: (0, Ns.jsx)(ys.k, {
                checked: Ts.persistWorld,
                setChecked: ss => ws("persistWorld", ss),
                disabled: vs
              })
            }), (0, Ns.jsx)(Cs, {
              label: Fs("classic:disableLobbySpawn"),
              caption: Fs("classic:disableLobbySpawnDescription"),
              disabled: vs,
              children: (0, Ns.jsx)(ys.k, {
                checked: Ts.disableLobbySpawn,
                setChecked: ss => ws("disableLobbySpawn", ss),
                disabled: vs
              })
            }), (0, Ns.jsx)(Cs, {
              label: Fs("classic:hideLobbyCode"),
              caption: Fs("classic:hideLobbyCodeDescription"),
              disabled: vs,
              children: (0, Ns.jsx)(ys.k, {
                checked: Ts.hideLobbyCode,
                setChecked: ss => ws("hideLobbyCode", ss),
                disabled: vs
              })
            })]
          })]
        }), (0, Ns.jsx)(cs, {
          icon: "layer-group",
          title: Fs("worldBuilder:pluginsSection"),
          disabled: !Ks,
          children: (0, Ns.jsx)(ns.b, {
            callbacks: Us,
            disabled: vs,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var hs = fs(6077),
      Zs = fs(1748),
      Ls = fs(1653),
      ds = fs(5023),
      ts = fs(1183),
      rs = fs(6043),
      us = fs(6099),
      Is = fs(1609),
      ps = fs(6094),
      xs = fs(6088);
    const qs = 50,
      ms = .3;
    async function is(ss) {
      const Qs = await
      function(ss) {
        return new Promise(((Qs, fs) => {
          const Ts = new FileReader;
          Ts.onload = () => Qs(Ts.result), Ts.onerror = fs, Ts.readAsDataURL(ss)
        }))
      }(ss), fs = await
      function(ss) {
        return new Promise(((Qs, fs) => {
          const Ts = new Image;
          Ts.onload = () => Qs(Ts), Ts.onerror = () => fs(new Error("Failed to load image")), Ts.src = ss
        }))
      }(Qs);
      if (fs.naturalHeight > fs.naturalWidth) throw new Vs;
      const Ts = 1024 * qs,
        {
          dataUrl: ws,
          finalQuality: Ds
        } = function(ss, Qs) {
          const fs = document.createElement("canvas");
          fs.width = ss.naturalWidth, fs.height = ss.naturalHeight, fs.getContext("2d").drawImage(ss, 0, 0);
          let Ts = .92,
            ws = fs.toDataURL("image/jpeg", Ts);
          for (; .75 * ws.length > Qs && Ts > .05;) Ts -= .05, ws = fs.toDataURL("image/jpeg", Ts);
          return {
            dataUrl: ws,
            finalQuality: Ts
          }
        }(fs, Ts);
      if (Math.ceil(.75 * ws.length) > Ts) throw new Es;
      return {
        base64Jpg: ws,
        heavilyCompressed: Ds < ms
      }
    }
    class Vs extends Error {}
    class Es extends Error {}

    function zs(ss) {
      var Qs;
      let {
        schematicId: fs,
        hasReadUploadPolicy: ws,
        onPolicyValidationError: Fs,
        onThumbnailReady: vs
      } = ss;
      const {
        t: as
      } = (0, ls.D)(), [Os, As] = (0, Ts.useState)(null), [Ms, ys] = (0, Ts.useState)(""), [es, ns] = (0, Ts.useState)(""), [cs, Gs] = (0, Ts.useState)(!0), [Cs, ks] = (0, Ts.useState)(!1), hs = (0, Ts.useRef)(!1), [Zs, Ls] = (0, Ts.useState)(null), [ds, ts] = (0, Ts.useState)(!1), [rs, Is] = (0, Ts.useState)(!1), ps = (0, Ts.useRef)(0), {
        getRootProps: xs,
        getInputProps: qs,
        isDragActive: ms
      } = (0, us.b)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async ss => {
          if (0 === ss.length) return;
          const Qs = ss[0],
            fs = ++ps.current;
          Ls(null), ts(!1), As(null), ys(Qs.name);
          try {
            const ss = await is(Qs);
            if (fs !== ps.current) return;
            As(ss), ts(ss.heavilyCompressed)
          } catch (Ts) {
            if (fs !== ps.current) return;
            Ls(as(Ts instanceof Vs ? "thumbnail:portraitImagesNotAllowed" : Ts instanceof Es ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), zs = Ms.length <= 30 ? Ms : `${Ms.slice(0,27)}...`, Ys = null !== (Qs = null === Os || void 0 === Os ? void 0 : Os.base64Jpg) && void 0 !== Qs ? Qs : null, gs = es.trim(), bs = gs.length >= Hs.p && gs.length <= Hs.n, Ws = rs && !Os && !Zs, Xs = rs && !bs;
      return (0, Ns.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Ns.jsxs)("div", {
          ...xs({
            className: Bs()("ThumbnailUploadDropzone", {
              ActiveDrag: ms,
              ValidationError: Ws
            })
          }),
          children: [(0, Ns.jsx)("input", {
            ...qs()
          }), !ms && Ys ? (0, Ns.jsxs)(Ns.Fragment, {
            children: [(0, Ns.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Ns.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Ns.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Ns.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Ns.jsx)("img", {
                    src: Ys,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Ns.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Ns.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Ns.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Ns.jsx)("img", {
                    src: Ys,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Ns.jsxs)("div", {
              children: [(0, Ns.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: zs
              }), (0, Ns.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: as("thumbnail:preview")
              })]
            })]
          }) : (0, Ns.jsxs)(Ns.Fragment, {
            children: [(0, Ns.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Ns.jsx)(Us.e, {
                name: "image"
              })
            }), (0, Ns.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: as("thumbnail:dragImageHere")
            })]
          })]
        }), Ws && (0, Ns.jsx)("div", {
          className: "ThumbnailUploadError",
          children: as("thumbnail:imageRequired")
        }), (0, Ns.jsx)(Ks.e, {
          className: Bs()("ThumbnailUploadNameInput", {
            ValidationError: Xs
          }),
          placeholderText: as("thumbnail:thumbnailName"),
          defaultValue: es,
          onValueChange: ss => {
            ns(ss)
          },
          maxLength: Hs.n
        }), Xs && (0, Ns.jsx)("div", {
          className: "ThumbnailUploadError",
          children: as("thumbnail:nameRequired", {
            min: Hs.p,
            max: Hs.n
          })
        }), (0, Ns.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Ns.jsx)("input", {
            type: "checkbox",
            checked: cs,
            onChange: ss => {
              Gs(ss.target.checked)
            }
          }), as("thumbnail:setAsThumbnailOnceApproved")]
        }), ds && (0, Ns.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: as("thumbnail:heavyCompressionWarning")
        }), Zs && (0, Ns.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Zs
        }), (0, Ns.jsx)(Ds.o, {
          disabled: Cs,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (Is(!0), !hs.current && Os && bs && ws) {
              hs.current = !0, ks(!0), Ls(null);
              try {
                await vs(Os.base64Jpg, gs, cs ? fs : null)
              } catch (ss) {
                Ls(ss.errorMessageForUser ? as(ss.errorMessageForUser, ss.errorMessageTranslationParams) : as("thumbnail:failedToUploadImage"))
              } finally {
                hs.current = !1, ks(!1)
              }
            } else ws || Fs()
          },
          children: as(Cs ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Ys = 2e3;

    function gs(ss) {
      let {
        schematicId: Qs,
        ownedThumbnailCount: fs,
        onClose: ws,
        onThumbnailReady: Ds
      } = ss;
      const {
        t: Ks
      } = (0, ls.D)(), {
        userContext: vs
      } = (0, ts.e)(), [as, Os] = (0, Ts.useState)(!1), [As, Ms] = (0, Ts.useState)(!1), [ys, es] = (0, Ts.useState)(!1), ns = (0, Ts.useRef)(), {
        loading: cs,
        eligibility: Gs
      } = (0, ps.c)(), Cs = (0, ps.f)();
      (0, Ts.useEffect)((() => () => {
        clearTimeout(ns.current)
      }), []);
      const ks = [];
      vs.isLoggedIn() || ks.push(Ks("thumbnail:mustBeLoggedInToUpload")), fs >= Hs.U && ks.push(Ks("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Hs.U
      }));
      const hs = null === Gs || void 0 === Gs ? void 0 : Gs.thumbnailUploadWait;
      if (hs && ks.push(Cs("accountAge" === hs.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", hs.until)), !as && ks.length > 0) return (0, Ns.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, Ns.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ks("thumbnail:cannotUploadThumbnail")
        }), ks.map((ss => (0, Ns.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, Ns.jsx)(Us.e, {
            name: "triangle-exclamation"
          }), (0, Ns.jsx)("span", {
            children: ss
          })]
        }, ss)))]
      });
      if (cs) return (0, Ns.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, Ns.jsx)(Fs.c, {})
      });
      return (0, Ns.jsxs)("div", {
        className: Bs()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: as
        }),
        children: [as && (0, Ns.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, Ns.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, Ns.jsx)(Us.e, {
              name: "check"
            }), (0, Ns.jsx)(Is.c, {})]
          }), (0, Ns.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: Ks("thumbnail:thumbnailUploaded")
          })]
        }), (0, Ns.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ks("thumbnail:uploadThumbnail")
        }), (0, Ns.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, Ns.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, Ns.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: Ks("thumbnail:chooseImage", {
                maxSizeKb: qs
              })
            }), (0, Ns.jsx)(zs, {
              schematicId: Qs,
              hasReadUploadPolicy: As,
              onPolicyValidationError: () => {
                es(!0)
              },
              onThumbnailReady: async (ss, Qs, fs) => {
                await Ds(ss, Qs, fs), Os(!0), ns.current = setTimeout(ws, Ys)
              }
            })]
          }), (0, Ns.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, Ns.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: Ks("thumbnail:uploadPolicy")
            }), (0, Ns.jsx)(xs.d, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, Ns.jsxs)("label", {
              className: Bs()("ThumbnailUploadCheckbox Policy", {
                ValidationError: ys && !As
              }),
              children: [(0, Ns.jsx)("input", {
                type: "checkbox",
                checked: As,
                onChange: ss => {
                  Ms(ss.target.checked)
                }
              }), Ks("thumbnail:agreeToUploadPolicy")]
            }), ys && !As && (0, Ns.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: Ks("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function bs(ss) {
      let {
        imageUrl: Qs,
        thumbnailName: fs,
        onClose: Ts
      } = ss;
      const {
        t: ws
      } = (0, ls.D)();
      return (0, Ns.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Ns.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: ws("thumbnail:deleteThumbnail")
        }), (0, Ns.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Qs && (0, Ns.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Qs,
            alt: fs
          }), (0, Ns.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: fs
          })]
        }), (0, Ns.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: ws("thumbnail:deleteThumbnailConfirmation")
        }), (0, Ns.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Ns.jsxs)(Ds.J, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Ts(!0),
            children: [(0, Ns.jsx)(Us.e, {
              name: "trash-can"
            }), " ", ws("general:delete")]
          }), (0, Ns.jsx)(Ds.k, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Ts(!1),
            children: ws("general:cancel")
          })]
        })]
      })
    }
    var Ws = fs(202);
    const Xs = ["thumbnail:policyFollowGuidelines"],
      Rs = {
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
          policyRows: Xs,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Xs,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Xs,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Ps(ss) {
      let {
        rejectedThumbnails: Qs,
        isAcknowledging: fs,
        onAcknowledge: Ts
      } = ss;
      const {
        t: ws
      } = (0, ls.D)();
      return (0, Ns.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Ns.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: ws("thumbnail:rejectedByModerators")
        }), Qs.map((ss => (0, Ns.jsx)(os, {
          rejected: ss
        }, ss.thumbnail.id))), (0, Ns.jsx)(Ds.o, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Ts,
          disabled: fs,
          children: fs ? (0, Ns.jsx)(Fs.c, {}) : ws("thumbnail:gotIt")
        })]
      })
    }

    function os(ss) {
      var Qs;
      let {
        rejected: {
          thumbnail: fs,
          rejection: Ts
        }
      } = ss;
      const {
        t: ws
      } = (0, ls.D)(), Ds = null !== (Qs = (0, Ws.b)(Rs, Ts.policyId)) && void 0 !== Qs ? Qs : Rs["custom-game-bad-thumbnail"], Ks = new Date(Ts.at).toLocaleDateString();
      return (0, Ns.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Ns.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== fs.preview && (0, Ns.jsx)("img", {
            src: fs.preview,
            alt: fs.name
          }), null === fs.preview && (0, Ns.jsx)(Us.e, {
            name: "image-slash"
          })]
        }), (0, Ns.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Ns.jsx)("div", {
            className: "RejectedThumbnailName",
            children: fs.name
          }), (0, Ns.jsx)("div", {
            children: null !== Ts.gameName ? ws("thumbnail:rejectedGameAndDate", {
              game: Ts.gameName,
              date: Ks
            }) : Ks
          }), null !== Ts.reason && (0, Ns.jsx)("div", {
            children: ws("creatorModeration:moderatorNote", {
              reason: Ts.reason
            })
          }), Ds.policyRows.length > 0 && (0, Ns.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Ds.policyRows.map((ss => (0, Ns.jsxs)("li", {
              children: [(0, Ns.jsx)(Us.e, {
                name: "x"
              }), (0, Ns.jsx)("span", {
                children: ws(ss)
              })]
            }, ss)))
          }), (0, Ns.jsxs)("div", {
            children: [null !== Ds.example && null === Ts.reason && `${ws(Ds.example)} `, ws(Ds.fix)]
          })]
        })]
      })
    }
    var Ss = fs(1272);

    function sQ(ss) {
      return null !== ss.preview ? ss.preview : ss.approved ? `${Ss.clientSideServerUrls.s3Url}/${(0,Zs.f)(ss.id)}` : null
    }

    function QQ(ss) {
      return null !== ss.pendingKey ? {
        pendingKey: ss.pendingKey
      } : {
        thumbnailId: ss.id
      }
    }

    function fQ(ss) {
      var Qs, fs;
      let {
        schematicData: Ks,
        updateSchematicData: vs,
        publishFormEnabled: Hs,
        onClose: as
      } = ss;
      const {
        t: Os
      } = (0, ls.D)(), {
        userContext: As,
        isUserContextUpdating: Ms
      } = (0, ts.e)(), ys = (0, ds.b)(), [es, ns] = (0, Ts.useState)([]), [cs, Gs] = (0, Ts.useState)([]), [Cs, ks] = (0, Ts.useState)(!0), [hs, Zs] = (0, Ts.useState)(!1), [us, Is] = (0, Ts.useState)(null !== (Qs = Ks.customThumbnailId) && void 0 !== Qs ? Qs : null), [ps, xs] = (0, Ts.useState)(null), qs = (0, Ts.useRef)(null !== (fs = Ks.customThumbnailId) && void 0 !== fs ? fs : null), ms = (0, Ts.useRef)(0), is = (0, Ts.useRef)(null), Vs = (0, Ts.useRef)(null), Es = (0, Ts.useRef)(null), zs = (0, Ts.useRef)(!1);

      function Ys(ss, Qs) {
        Es.current && (clearTimeout(Es.current), Es.current = null), xs(ss), null !== ss && Qs && (Es.current = setTimeout((() => {
          xs(null), Es.current = null
        }), 5e3))
      }(0, Ts.useEffect)((() => () => {
        clearTimeout(Vs.current), clearTimeout(Es.current)
      }), []);
      const Ws = (0, Ts.useCallback)((() => {
        ks(!0), Ls.c.getOwnedThumbnails(As).then((ss => {
          const Qs = [],
            fs = [];
          for (const Ts of ss.thumbnails) Ts.rejection ? Qs.push({
            thumbnail: Ts,
            rejection: Ts.rejection
          }) : fs.push(Ts);
          Qs.sort(((ss, Qs) => Qs.rejection.at - ss.rejection.at)), fs.sort(((ss, Qs) => {
            const fs = ss.approved ? 1 : 0,
              Ts = (Qs.approved ? 1 : 0) - fs;
            return 0 !== Ts ? Ts : Qs.lastUpdatedAt - ss.lastUpdatedAt
          })), Gs(Qs), ns(fs)
        })).catch((ss => {
          console.error("Failed to fetch thumbnails:", ss)
        })).finally((() => {
          ks(!1)
        }))
      }), [As]);
      async function Xs(ss, Qs, fs) {
        return Ls.c.uploadSchematicThumbnail(As, ss, Qs, fs).then((() => {
          Ys({
            text: Os("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Ws()
        }))
      }

      function Rs() {
        ms.current = Date.now(), Vs.current = null;
        const ss = is.current;
        is.current = null, Ys({
          text: Os("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Ls.c.setSchematicThumbnail(As, Ks.schematicId, ss).then((() => {
          ys.current && (Ys({
            text: Os("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), qs.current = ss, vs("customThumbnailId", ss), vs("customThumbnailBlurhash", void 0), vs("customThumbnailVariants", void 0))
        })).catch((ss => {
          ys.current && (Ys({
            text: ss.errorMessageForUser ? Os(ss.errorMessageForUser, ss.errorMessageTranslationParams) : Os("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Is(qs.current))
        }))
      }

      function os(ss) {
        Is(ss), is.current = ss;
        const Qs = Date.now() - ms.current;
        Qs >= 1e3 ? Rs() : (Ys({
          text: Os("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Vs.current || (Vs.current = setTimeout((() => {
          Rs()
        }), 1e3 - Qs)))
      }
      return (0, Ts.useEffect)((() => {
        !1 === Ms && Ws()
      }), [Ms, Ws]), (0, Ns.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Ns.jsxs)("div", {
          className: "SectionTitle",
          children: [Os("thumbnail:gameThumbnail"), ps && (0, Ns.jsx)("span", {
            className: Bs()("ThumbnailActionMsg", `ThumbnailActionMsg--${ps.type}`),
            children: ps.text
          })]
        }), (0, Ns.jsxs)("div", {
          className: "SectionBody",
          children: [cs.length > 0 && (0, Ns.jsx)(Ps, {
            rejectedThumbnails: cs,
            isAcknowledging: hs,
            onAcknowledge: async function() {
              Zs(!0);
              const ss = await Promise.allSettled(cs.map((ss => {
                let {
                  thumbnail: Qs
                } = ss;
                return Ls.c.deleteSchematicThumbnail(As, QQ(Qs))
              })));
              if (!ys.current) return;
              Zs(!1);
              const Qs = ss.filter((ss => "rejected" === ss.status));
              Qs.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Qs), Ys({
                text: Os("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Ws()
            }
          }), (0, Ns.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Ns.jsxs)("div", {
              className: Bs()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === us
              }),
              onClick: () => os(null),
              children: [(0, Ns.jsx)(rs.e, {
                game: {
                  schematicId: Ks.schematicId,
                  imageBlurhash: Ks.imageBlurhash
                }
              }), (0, Ns.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Os("general:default")
              })]
            }), Cs && (0, Ns.jsx)(Fs.c, {}), es.map((ss => {
              var Qs;
              const fs = sQ(ss);
              return (0, Ns.jsxs)("div", {
                className: Bs()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ss.approved && us === ss.id,
                  ThumbnailGridItemPending: !ss.approved
                }),
                onClick: () => {
                  ss.approved && os(ss.id)
                },
                children: [null !== fs && (0, Ns.jsx)("img", {
                  src: fs,
                  alt: ss.name
                }), (0, Ns.jsx)(Ds.J, {
                  className: "ThumbnailDeleteButton",
                  onClick: Qs => async function(ss, Qs) {
                    ss.stopPropagation();
                    const fs = await ws.NotificationProvider.showCustomPopup({
                        body: ss => (0, Ns.jsx)(bs, {
                          imageUrl: sQ(Qs),
                          thumbnailName: Qs.name,
                          onClose: Qs => {
                            Qs && (zs.current = !0), ss()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: as
                      }).getResult(),
                      Ts = zs.current;
                    zs.current = !1, Ts && !0 === fs && (ys.current && Ys({
                      text: Os("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Ls.c.deleteSchematicThumbnail(As, QQ(Qs)).then((() => {
                      ys.current && (Ys({
                        text: Os("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Qs.id && qs.current === Qs.id && os(null), Ws())
                    })).catch((ss => {
                      ys.current && Ys({
                        text: ss.errorMessageForUser ? Os(ss.errorMessageForUser, ss.errorMessageTranslationParams) : Os("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Qs, ss),
                  children: (0, Ns.jsx)(Us.e, {
                    name: "trash-can"
                  })
                }), ss.approved && (0, Ns.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ss.name
                }), !ss.approved && (0, Ns.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Ns.jsx)(Us.e, {
                    name: "hourglass-clock"
                  })
                }), !ss.approved && (0, Ns.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ss.name, (0, Ns.jsx)("br", {}), Os("thumbnail:pendingApproval")]
                })]
              }, null !== (Qs = ss.id) && void 0 !== Qs ? Qs : ss.pendingKey)
            })), (0, Ns.jsxs)("div", {
              className: Bs()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Hs
              }),
              onClick: () => {
                Hs && function(ss) {
                  let {
                    schematicId: Qs,
                    ownedThumbnailCount: fs,
                    onThumbnailReady: Ts,
                    onClose: Ds
                  } = ss;
                  ws.NotificationProvider.showCustomPopup({
                    body: ss => (0, Ns.jsx)(gs, {
                      schematicId: Qs,
                      ownedThumbnailCount: fs,
                      onClose: ss,
                      onThumbnailReady: Ts
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Ds,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Ks.schematicId,
                  ownedThumbnailCount: es.length,
                  onThumbnailReady: Xs,
                  onClose: as
                })
              },
              children: [(0, Ns.jsx)(Us.e, {
                name: "plus"
              }), (0, Ns.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Os("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var TQ = fs(2385),
      wQ = fs(6116),
      DQ = fs(6121),
      KQ = fs(6155);

    function lQ(ss) {
      let {
        schematicData: Qs,
        setTexturePack: fs,
        initializeTexturePack: ws,
        publishFormEnabled: Ds
      } = ss;
      const {
        t: Ks
      } = (0, ls.D)(), [Fs, vs] = (0, Ts.useState)(null), [Us, Hs] = (0, Ts.useState)(null), [as, Os] = (0, Ts.useState)(!1), As = (0, ds.b)(), Ms = Ds && !as, ys = Qs.customTexturePackKey;

      function es(ss) {
        var Qs;
        vs(ss.metaData.id), Hs(null !== (Qs = ss.metaData.fromFolderName) && void 0 !== Qs ? Qs : null), (ss.metaData.id !== TQ.p.CUSTOM || ss.metaData.fromFolderName) && fs(ss)
      }
      return (0, Ts.useEffect)((() => {
        ys && (Os(!0), (0, wQ.c)(ys).then((ss => {
          var Qs;
          As.current && (ss ? (vs(ss.metaData.id), Hs(null !== (Qs = ss.metaData.fromFolderName) && void 0 !== Qs ? Qs : null), ws(ss)) : console.error(`No texture pack at ${ys}`))
        })).catch((ss => {
          console.error("Error fetching texture pack: ", ss)
        })).finally((() => {
          Os(!1)
        })))
      }), [ys, ws, As]), (0, Ns.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Ns.jsx)("div", {
          className: "SectionTitle",
          children: Ks("customTexturePack:customTexturePack")
        }), (0, Ns.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Ns.jsx)("div", {
            className: Bs()("TexturePack", {
              Selected: null === Fs && !as,
              Disabled: !Ms
            }),
            onClick: () => {
              Ms && (vs(null), fs(null), Hs(null))
            },
            children: (0, Ns.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(TQ.p).map((ss => (0, Ns.jsx)(DQ.e, {
            id: ss,
            isSelected: ss === Fs,
            setSelected: es,
            disabled: !Ms
          }, ss)))]
        }), Fs === TQ.p.CUSTOM && (0, Ns.jsx)(KQ.c, {
          folderName: Us,
          onTexturePackUpdated: es,
          disabled: !Ms,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var FQ = fs(6184);

    function vQ(ss) {
      var Qs;
      let {
        gameCategory: fs,
        setGameCategory: Ts,
        disabled: ws
      } = ss;
      const Ks = null !== (Qs = (0, Os.Ab)(fs)) && void 0 !== Qs ? Qs : "other";
      return (0, Ns.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Ns.jsx)(ys.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: ws,
          children: (0, Ns.jsx)(es.d, {
            options: Os.rb.map((ss => ({
              value: ss,
              label: Os.nb[ss]
            }))),
            value: Ks,
            onChange: ss => {
              ss.value !== Ks && Ts(Os.gb[ss.value][0])
            }
          })
        }), (0, Ns.jsx)(ys.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: ws,
          children: (0, Ns.jsx)("div", {
            className: "GameCategoryOptions",
            children: Os.gb[Ks].map((ss => (0, Ns.jsx)(Ds.P, {
              active: ss === fs,
              onClick: () => {
                Ts(ss)
              },
              children: (0, Os.xb)(ss)
            }, ss)))
          })
        })]
      })
    }
    var UQ = fs(6083);

    function HQ(ss) {
      let {
        editor: Qs,
        onClose: fs
      } = ss;
      const {
        t: Ts
      } = (0, ls.D)(), {
        schematicData: ws,
        updateSchematicData: Ds,
        publishFormEnabled: Fs,
        formEnabled: vs
      } = Qs;
      return (0, Ns.jsxs)(Ns.Fragment, {
        children: [(0, Ns.jsxs)(cs, {
          icon: "pen-to-square",
          title: Ts("worldBuilder:basicsSection"),
          disabled: !vs,
          children: [(0, Ns.jsx)(Gs, {
            label: Ts("general:name"),
            caption: Ts("worldBuilder:schematicNameTagsHint"),
            children: (0, Ns.jsx)(Ks.e, {
              className: "SchematicPageName",
              defaultValue: ws.name,
              onValueChange: ss => Ds("name", ss),
              placeholderText: Ts("worldBuilder:schematicNamePlaceholder"),
              maxLength: Hs.ob
            })
          }), (0, Ns.jsx)(Gs, {
            label: Ts("general:description"),
            children: (0, Ns.jsx)(Ks.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: ws.description,
              onValueChange: ss => Ds("description", ss),
              placeholderText: Ts("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Hs.lb
            })
          }), (0, Ns.jsx)(vQ, {
            gameCategory: ws.gameCategory,
            setGameCategory: ss => Ds("gameCategory", ss),
            disabled: !Fs
          }), !0 === ws.gamePublished && (0, Ns.jsx)(fQ, {
            schematicData: ws,
            updateSchematicData: Ds,
            publishFormEnabled: Fs,
            onClose: function() {
              null === fs || void 0 === fs || fs()
            }
          }), (0, Ns.jsx)(UQ.g, {})]
        }), (0, Ns.jsx)(ks, {
          schematicData: ws,
          updateSchematicData: Ds,
          publishFormEnabled: Fs,
          formEnabled: vs
        }), !0 === ws.gamePublished && (0, Ns.jsx)(cs, {
          icon: "palette",
          title: Ts("worldBuilder:texturePackSection"),
          disabled: !vs,
          children: (0, Ns.jsx)(lQ, {
            schematicData: ws,
            setTexturePack: Qs.setTexturePack,
            initializeTexturePack: Qs.initializeTexturePack,
            publishFormEnabled: Fs
          })
        })]
      })
    }

    function aQ(ss) {
      let {
        editor: Qs
      } = ss;
      const {
        t: fs
      } = (0, ls.D)(), {
        schematicData: Ts,
        formEnabled: ws,
        hasUnsavedChanges: Ks,
        publishSuspendedUntil: Hs
      } = Qs, as = (0, ps.g)(), Bs = !0 === Ts.gamePublished ? Hs : null, Os = ws && Ks && null === Bs;
      return (0, Ns.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Bs && (0, Ns.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: as(Bs)
        }), ws && Ks && null === Bs && (0, Ns.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Ns.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), fs("worldBuilder:unsavedChanges")]
        }), (0, Ns.jsx)(vs.h, {
          tooltipInner: (0, Ns.jsx)("div", {
            className: "SaveButtonTooltip",
            children: fs(ws && !Ks ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Ns.jsxs)(Ds.h, {
            className: "SaveChangesButton",
            onClick: () => Qs.saveSchematic(Ts.gamePublished),
            disabled: !Os,
            children: [(0, Ns.jsxs)("span", {
              className: ws ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Ns.jsx)(Us.e, {
                name: "wrench"
              }), " ", fs("worldBuilder:saveChanges")]
            }), !ws && (0, Ns.jsx)(Fs.c, {})]
          })
        })]
      })
    }

    function BQ(ss) {
      let {
        schematic: Qs,
        onSchematicUpdate: fs,
        onClose: ws,
        inSourceWorld: Ks
      } = ss;
      const {
        t: Fs
      } = (0, ls.D)();

      function vs() {
        null === ws || void 0 === ws || ws()
      }
      const Us = (0, FQ.b)(Qs, {
        onNavigateAway: vs,
        inSourceWorld: Ks
      });
      return (0, Ts.useEffect)((() => {
        null === fs || void 0 === fs || fs(Us.schematicData)
      }), [Us.schematicData, fs]), (0, Ns.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Ns.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Ns.jsx)(Ds.e, {
            onClick: vs,
            children: Fs("worldBuilder:back")
          }), (0, Ns.jsx)(cs, {
            icon: "rocket-launch",
            title: Fs("worldBuilder:actionsSection"),
            disabled: !Us.formEnabled,
            children: (0, Ns.jsx)(hs.e, {
              editor: Us
            })
          }), (0, Ns.jsx)(HQ, {
            editor: Us,
            onClose: vs
          })]
        }), (0, Ns.jsx)(aQ, {
          editor: Us
        })]
      })
    }

    function OQ(ss) {
      let {
        schematic: Qs,
        onSchematicUpdate: fs,
        onClose: Ts,
        inSourceWorld: Ds
      } = ss;
      ws.NotificationProvider.showCustomPopup({
        body: ss => (0, Ns.jsx)(BQ, {
          schematic: Qs,
          onSchematicUpdate: fs,
          onClose: ss,
          inSourceWorld: Ds
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Ts,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6077: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Bs
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(1260),
      Ks = fs(1500),
      ls = fs(1602),
      Fs = fs(1531),
      vs = fs(1491),
      Us = fs(6083),
      Hs = fs(6094),
      as = fs(1357);

    function Bs(ss) {
      let {
        editor: Qs,
        className: fs,
        publishRefusal: Ts = null
      } = ss;
      const {
        t: Bs
      } = (0, Ds.D)(), {
        schematicData: Os,
        formEnabled: As,
        publishFormEnabled: Ms,
        publishSuspendedUntil: ys
      } = Qs, es = !As || !Ms, ns = (0, Hs.g)();
      return (0, as.jsxs)("div", {
        className: ws()("PublishButtonContainer", fs),
        children: [Qs.canEditSourceWorld && (0, as.jsxs)(ls.h, {
          onClick: Qs.editSourceWorld,
          disabled: es,
          children: [(0, as.jsx)(Ks.e, {
            name: "edit"
          }), " ", Bs("worldBuilder:editSourceWorld")]
        }), !Os.gamePublished && (0, as.jsx)(Fs.h, {
          tooltipInner: (0, as.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Ts && void 0 !== Ts ? Ts : Bs("worldBuilder:publishAsGameDescription")
          }),
          children: (0, as.jsxs)(ls.o, {
            onClick: () => Qs.saveSchematic(!0),
            disabled: es || null !== Ts || null !== ys,
            children: [(0, as.jsx)(Ks.e, {
              name: "rocket-launch"
            }), " ", Bs("worldBuilder:publishAsGame"), " ", (0, as.jsx)(Ks.e, {
              name: "info-circle"
            })]
          })
        }), !0 === Os.gamePublished && (0, as.jsxs)(as.Fragment, {
          children: [(0, as.jsx)(Fs.h, {
            tooltipInner: (0, as.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Bs("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, as.jsxs)(ls.J, {
              onClick: Qs.unpublishSchematic,
              disabled: es,
              children: [(0, as.jsx)(Ks.e, {
                name: "rocket-launch"
              }), " ", Bs("worldBuilder:unpublishAsGame"), " ", (0, as.jsx)(Ks.e, {
                name: "info-circle"
              })]
            })
          }), (0, as.jsxs)(ls.h, {
            onClick: Qs.playGame,
            disabled: es,
            children: [(0, as.jsx)(Ks.e, {
              name: "joystick"
            }), " ", Bs("general:playGame")]
          })]
        }), !As && (0, as.jsx)(vs.c, {
          loaderType: "Secondary"
        }), !Os.gamePublished && null !== ys && (0, as.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: ns(ys)
        }), Qs.askingPublishingPolicy && (0, as.jsx)(Us.e, {
          onAnswer: Qs.answerPublishingPolicy
        })]
      })
    }
  },
  6116: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(1272);
    async function ws(ss) {
      const Qs = await fetch(`${Ts.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Qs.status || 403 === Qs.status) return null;
      if (!Qs.ok) throw new Error(`Failed to download the texture pack (${Qs.status})`);
      return await Qs.json()
    }
  },
  6094: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      f: () => Fs,
      g: () => vs
    });
    var Ts = fs(53),
      ws = fs(1653),
      Ds = fs(1260),
      Ks = fs(1183);

    function ls() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Qs
      } = (0, Ks.e)(), [fs, Ds] = (0, Ts.useState)((() => ({
        loading: ss && Qs.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Ts.useEffect)((() => {
          if (!ss || !Qs.isLoggedIn()) return void Ds({
            loading: !1,
            eligibility: null
          });
          let fs = !1;
          return ws.c.getCreatorEligibility(Qs).then((ss => {
            fs || Ds({
              loading: !1,
              eligibility: ss
            })
          })).catch((ss => {
            console.warn("Failed to load creator eligibility", ss), fs || Ds({
              loading: !1,
              eligibility: null
            })
          })), () => {
            fs = !0
          }
        }), [Qs, ss]), null === fs.eligibility) return fs;
      const ls = Date.now(),
        {
          thumbnailUploadWait: Fs,
          publishSuspendedUntil: vs
        } = fs.eligibility;
      return {
        loading: fs.loading,
        eligibility: {
          thumbnailUploadWait: null !== Fs && Fs.until > ls ? Fs : null,
          publishSuspendedUntil: null !== vs && vs > ls ? vs : null
        }
      }
    }

    function Fs() {
      const {
        t: ss,
        selectedLanguage: Qs
      } = (0, Ds.D)();
      return (fs, Ts) => ss(fs, {
        date: (0, Ds.e)(Qs.code, fs, Ts, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function vs() {
      const {
        t: ss,
        selectedLanguage: Qs
      } = (0, Ds.D)();
      return fs => {
        const Ts = "worldBuilder:publishSuspended";
        return ss(Ts, {
          date: (0, Ds.e)(Qs.code, Ts, fs, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6184: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ns
    });
    var Ts = fs(53),
      ws = fs(1481),
      Ds = fs(1132),
      Ks = fs(155),
      ls = fs(3065),
      Fs = fs(1704),
      vs = fs(20),
      Us = fs(2147),
      Hs = fs(1653),
      as = fs(5632),
      Bs = fs(1521),
      Os = fs(2075),
      As = fs(1183),
      Ms = fs(1672),
      ys = fs(6094);

    function es(ss, Qs) {
      return {
        schematicId: ss.schematicId,
        name: ss.name,
        description: ss.description,
        gamePublished: Qs,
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

    function ns(ss) {
      var Qs, fs;
      let {
        onNavigateAway: ns,
        inSourceWorld: Ns = !1,
        canManage: cs = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Gs
      } = (0, As.e)(), Cs = (0, Ms.useNavigatePreserveSearch)(), [ks, hs] = (0, Ts.useState)({
        ...ss
      }), [Zs, Ls] = (0, Ts.useState)("Enter"), [ds, ts] = (0, Ts.useState)(void 0), [rs, us] = (0, Ts.useState)(!1), Is = (0, Ts.useRef)(es(ss, ss.gamePublished)), ps = (0, Ts.useRef)(void 0), xs = "Enter" === Zs, qs = null !== (Qs = null === (fs = (0, ys.c)(cs).eligibility) || void 0 === fs ? void 0 : fs.publishSuspendedUntil) && void 0 !== Qs ? Qs : null, ms = Gs.playerHasRank("developer") || Gs.playerHasRank("admin") || "Enter" === Zs && !1 !== ks.schematicContainsSpawnBlock, is = void 0 !== ds && ds !== ps.current || JSON.stringify(es(ks, ks.gamePublished)) !== JSON.stringify(Is.current);

      function Vs(ss, Qs) {
        hs((fs => ({
          ...fs,
          [ss]: Qs
        })))
      }
      const Es = (0, Ts.useCallback)((ss => {
        ps.current = ss, ts(ss)
      }), []);

      function zs() {
        return (0, Fs.A)((0, Ds.p)(ks.schematicId), ks)
      }

      function Ys(ss, Qs) {
        Ls("Loading");
        const fs = es(ks, ss),
          Ts = ds !== ps.current ? ds : void 0;
        Hs.c.updateSchematic(Gs, fs, Ts, Qs).then((Qs => {
          let {
            customTexturePackKey: Ts
          } = Qs;
          Ls("Success"), Vs("customTexturePackKey", Ts), Is.current = fs, ps.current = void 0, ts(void 0), !ss || ks.gamePublished || ns || Os.g.showGamePublished(ks.name, zs()), setTimeout((() => {
            Vs("gamePublished", ss), Ls("Enter")
          }), 1e3)
        })).catch((ss => {
          if (ss instanceof Ks.d && ss.errorMessageForUser === ls.H && void 0 === Qs) return Ls("Enter"), void us(!0);
          var fs;
          (console.error("Failed to save schematic:", ss), Ls("Error"), ss instanceof Ks.d && ss.errorMessageForUser) && Bs.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ss.errorMessageForUser,
            textOpts: {
              subtitle: null !== (fs = ss.errorMessageTranslationParams) && void 0 !== fs ? fs : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            Ls("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: ks,
        updateSchematicData: Vs,
        setTexturePack: ts,
        initializeTexturePack: Es,
        updateState: Zs,
        formEnabled: xs,
        publishFormEnabled: ms,
        hasUnsavedChanges: is,
        publishSuspendedUntil: qs,
        canEditSourceWorld: !Ns,
        saveSchematic: Ys,
        unpublishSchematic: function() {
          Bs.NotificationProvider.showPromptPopup({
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
        askingPublishingPolicy: rs,
        answerPublishingPolicy: function(ss) {
          us(!1), ss && Ys(!0, ls.J)
        },
        editSourceWorld: function() {
          Ls("Loading"), as.e.getSourceWorld(ks.schematicId).then((ss => {
            Us.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, vs.l)("other"), Cs((0, ws.e)("classic", ss)), null === ns || void 0 === ns || ns()
          })).catch((ss => {
            console.error("Failed to get source world:", ss), Ls("Error"), setTimeout((() => {
              Ls("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Us.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Cs(zs()), null === ns || void 0 === ns || ns()
        }
      }
    }
  },
  6069: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);