export const id = 128;
export const ids = [128];
export const modules = {
  6792: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => xs,
      g: () => ps,
      k: () => Ds
    });
    ts(6796);
    var ks = ts(1428),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1649),
      Os = (ts(49), ts(5747)),
      zs = ts(1679),
      hs = ts(1516);

    function ps(ss) {
      let {
        children: Cs,
        label: ts,
        className: os,
        circleInfoText: Os,
        disabled: ps,
        onLabelClick: xs
      } = ss;
      const {
        t: Ds
      } = (0, ks.F)(), qs = (0, hs.jsxs)("div", {
        className: Es()("Label", {
          ClickableLabel: void 0 !== xs
        }),
        onClick: xs,
        children: [Ds(ts), Os && (0, hs.jsx)(zs.c, {
          name: "circle-info"
        })]
      });
      return (0, hs.jsxs)("div", {
        className: Es()("LabeledInput", {
          [os]: os,
          DisabledLabelInput: ps
        }),
        children: [Os && (0, hs.jsx)(Ps.g, {
          tooltipInner: (0, hs.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Ds(Os)
          }),
          children: qs
        }), !Os && qs, Cs]
      })
    }

    function xs(ss) {
      let {
        checked: Cs,
        setChecked: ts,
        disabled: ks = !1
      } = ss;
      return (0, hs.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": ks || void 0,
        onClick: ss => {
          ks || ts(!Cs)
        },
        children: (0, hs.jsx)(Os.d, {
          checked: Cs,
          onChange: ss => {
            ts(ss.target.checked)
          },
          disabled: ks
        })
      })
    }

    function Ds(ss) {
      let {
        checked: Cs,
        setChecked: ts,
        disabled: ks
      } = ss;
      return (0, hs.jsx)("div", {
        className: Es()("SwitchContainer", {
          SwitchContainerDisabled: ks
        }),
        onClick: () => {
          ks || ts(!Cs)
        },
        children: (0, hs.jsx)(Os.d, {
          className: "SwitchCheckbox",
          checked: Cs,
          onChange: ss => {
            ts(ss.target.checked)
          },
          disabled: !!ks
        })
      })
    }
  },
  6803: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(6071),
      Ps = ts(1428),
      Os = ts(1516);
    const zs = [...Es.o, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function hs(ss) {
      const {
        disabled: Cs,
        hideWrapper: ts
      } = ss, {
        t: ks
      } = (0, Ps.F)(), hs = ss.advancedMode ? zs.map((Cs => [Cs, ss.callbacks[Cs]])) : Es.o.map((Cs => [Cs, ss.callbacks[Cs]])), xs = (0, Os.jsx)("div", {
        className: os()("PluginsGrid", {
          SectionBody: !ts
        }),
        children: hs.map((ss => {
          let [ts, ks] = ss;
          return (0, Os.jsx)(ps, {
            plugin: ts,
            callbacks: ks,
            disabled: Cs
          }, ts)
        }))
      });
      return ts ? xs : (0, Os.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Os.jsx)("div", {
          className: "SectionTitle",
          children: ks("worldBuilder:pluginsSection")
        }), xs]
      })
    }

    function ps(ss) {
      let {
        plugin: Cs,
        callbacks: {
          isEnabled: ts,
          wG: ks
        },
        disabled: Es
      } = ss;
      const {
        t: zs
      } = (0, Ps.F)(), hs = ts();
      return (0, Os.jsxs)("div", {
        className: os()("PluginCard", {
          PluginCardEnabled: hs,
          PluginCardDisabledForm: Es
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Es || void 0,
        onClick: () => {
          Es || ks(!hs)
        },
        children: [(0, Os.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Os.jsx)("img", {
            src: `/textures/games/classic/customGames/${Cs}.png`,
            alt: Cs
          })
        }), (0, Os.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Os.jsx)("div", {
            className: "PluginCardTitle",
            children: zs(xs[Cs])
          }), (0, Os.jsx)("div", {
            className: "PluginCardDescription",
            children: zs(Ds[Cs])
          })]
        }), (0, Os.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: zs(hs ? "general:on" : "general:off")
        })]
      })
    }
    const xs = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Ds = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6813: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => hs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1428),
      Ps = ts(1679),
      Os = ts(1516);

    function zs(ss) {
      let {
        textKey: Cs,
        allowed: ts
      } = ss;
      const {
        t: ks
      } = (0, Es.F)();
      return (0, Os.jsxs)("li", {
        className: os()("PolicyListItem", ts ? "Allowed" : "NotAllowed"),
        children: [(0, Os.jsx)(Ps.c, {
          name: ts ? "check" : "x"
        }), (0, Os.jsx)("span", {
          children: ks(Cs)
        })]
      })
    }

    function hs(ss) {
      let {
        allowed: Cs,
        notAllowed: ts
      } = ss;
      return (0, Os.jsxs)("ul", {
        className: "PolicyList",
        children: [Cs.map((ss => (0, Os.jsx)(zs, {
          textKey: ss,
          allowed: !0
        }, ss))), ts.map((ss => (0, Os.jsx)(zs, {
          textKey: ss,
          allowed: !1
        }, ss)))]
      })
    }
  },
  6809: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => As,
      f: () => Ss
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(66),
      Os = ts(3411),
      zs = ts(1428),
      hs = ts(6792),
      ps = ts(1679),
      xs = ts(1645),
      Ds = ts(1766),
      qs = ts(6018),
      fs = ts(6813),
      Hs = ts(1516);

    function Ts(ss) {
      return (0, Ps.createPortal)((0, Hs.jsx)(xs.b, {
        ...ss
      }), document.body)
    }
    const Ms = Os.x.map((ss => `worldBuilder:publishingPolicy_${ss}`)),
      ws = Object.keys(Os.z).map((ss => `worldBuilder:publishingPolicy_${ss}`));

    function Xs(ss) {
      let {
        onScrolledToEnd: Cs
      } = ss;
      const ts = (0, ks.useRef)(null),
        {
          after: os
        } = (0, qs.e)(ts, "y");
      return (0, ks.useEffect)((() => {
        os || null === Cs || void 0 === Cs || Cs()
      }), [os, Cs]), (0, Hs.jsx)("div", {
        ref: ts,
        className: Es()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: os
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, Hs.jsx)(fs.b, {
          allowed: Ms,
          notAllowed: ws
        })
      })
    }

    function As(ss) {
      let {
        onAnswer: Cs
      } = ss;
      const [ts, os] = (0, ks.useState)(!1), [Es, Ps] = (0, ks.useState)(!1), Os = (0, ks.useCallback)((() => {
        Ps(!0)
      }), []);
      return (0, Hs.jsx)(Ts, {
        close: () => {
          Cs(!1)
        },
        disableExitButton: !0,
        body: (0, Hs.jsxs)(xs.g, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !ts,
            onClick: () => {
              Cs(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              Cs(!1)
            }
          },
          children: [(0, Hs.jsx)(Xs, {
            onScrolledToEnd: Os
          }), (0, Hs.jsx)(hs.g, {
            className: "PublishingPolicyAgree",
            label: Es ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !Es,
            onLabelClick: () => {
              os(!ts)
            },
            children: (0, Hs.jsx)(hs.c, {
              checked: ts,
              setChecked: os,
              disabled: !Es
            })
          })]
        })
      })
    }

    function Ss() {
      const {
        t: ss
      } = (0, zs.F)(), [Cs, ts] = (0, ks.useState)(!1);
      return (0, Hs.jsxs)(Hs.Fragment, {
        children: [(0, Hs.jsxs)(Ds.P, {
          className: "PublishingPolicyLink",
          onClick: () => {
            ts(!0)
          },
          children: [(0, Hs.jsx)(ps.c, {
            name: "shield-halved"
          }), " ", ss("worldBuilder:publishingPolicy")]
        }), Cs && (0, Hs.jsx)(Ts, {
          close: () => {
            ts(!1)
          },
          body: (0, Hs.jsx)(xs.g, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, Hs.jsx)(Xs, {})
          })
        })]
      })
    }
  },
  6787: (ss, Cs, ts) => {
    ts.d(Cs, {
      i: () => qC,
      c: () => DC,
      f: () => xC,
      j: () => fC
    });
    var ks = ts(49),
      os = ts(1636),
      Es = ts(1766),
      Ps = ts(2025),
      Os = ts(1428),
      zs = ts(1778),
      hs = ts(1649),
      ps = ts(1679),
      xs = ts(380),
      Ds = ts(1325),
      qs = ts.n(Ds),
      fs = ts(392),
      Hs = ts(6071),
      Ts = ts(727),
      Ms = ts(6792),
      ws = ts(5070),
      Xs = ts(6803),
      As = ts(1516);

    function Ss(ss) {
      let {
        icon: Cs,
        title: ts,
        disabled: ks,
        children: os
      } = ss;
      return (0, As.jsxs)("div", {
        className: qs()("ManageCard", {
          ManageCardDisabled: ks
        }),
        children: [(0, As.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, As.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, As.jsx)(ps.c, {
              name: Cs
            })
          }), (0, As.jsx)("div", {
            children: (0, As.jsx)("h2", {
              className: "ManageCardTitle",
              children: ts
            })
          })]
        }), (0, As.jsxs)("div", {
          className: "ManageCardBody",
          children: [os, ks && (0, As.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function us(ss) {
      let {
        label: Cs,
        caption: ts,
        children: ks
      } = ss;
      return (0, As.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, As.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Cs
        }), ks, ts && (0, As.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: ts
        })]
      })
    }

    function ns(ss) {
      let {
        label: Cs,
        caption: ts,
        disabled: ks,
        children: os
      } = ss;
      return (0, As.jsxs)("div", {
        className: qs()("ManageField", {
          ManageFieldDisabled: ks
        }),
        children: [(0, As.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, As.jsx)("div", {
            className: "ManageFieldLabel",
            children: Cs
          }), (0, As.jsx)("div", {
            className: "ManageFieldCaption",
            children: ts
          })]
        }), (0, As.jsx)("div", {
          className: "ManageFieldControl",
          children: os
        })]
      })
    }

    function vs(ss) {
      var Cs, ts;
      let {
        schematicData: ks,
        updateSchematicData: os,
        publishFormEnabled: Es,
        formEnabled: Ps
      } = ss;
      const {
        t: zs
      } = (0, Os.F)(), hs = !Es, ps = {
        tpRequests: {
          isEnabled: () => !ks.disableTpRequests,
          wG: ss => os("disableTpRequests", !ss)
        },
        spawnProtection: {
          isEnabled: () => !ks.disableSpawnProtection,
          wG: ss => os("disableSpawnProtection", !ss)
        },
        spawnReset: {
          isEnabled: () => !!ks.enableSpawnReset,
          wG: ss => os("enableSpawnReset", ss)
        },
        smpMarketplace: {
          isEnabled: () => !!ks.enableSmpMarketplace,
          wG: ss => os("enableSmpMarketplace", ss)
        },
        survivalGuns: {
          isEnabled: () => !!ks.enableSurvivalGuns,
          wG: ss => os("enableSurvivalGuns", ss)
        },
        fallDamage: {
          isEnabled: () => !ks.disableFallDamage,
          wG: ss => os("disableFallDamage", !ss)
        },
        dayNight: {
          isEnabled: () => !!ks.enableDayNight,
          wG: ss => os("enableDayNight", ss)
        }
      };
      return (0, As.jsxs)(As.Fragment, {
        children: [!1 === ks.schematicContainsSpawnBlock && (0, As.jsx)("div", {
          className: "ManageWarningBanner",
          children: zs("worldBuilder:mustContainSpawnBlock")
        }), (0, As.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, As.jsxs)(Ss, {
            icon: "globe",
            title: zs("worldBuilder:worldRulesSection"),
            disabled: !Ps,
            children: [(0, As.jsx)(ns, {
              label: zs("classic:defaultGamemode"),
              caption: zs("classic:defaultGamemodeDescription"),
              disabled: hs,
              children: (0, As.jsx)(ws.b, {
                controlClassName: "ManageDropdown",
                options: Hs.K.map((ss => ({
                  value: ss,
                  label: fs.p[ss]
                }))),
                value: ks.defaultGamemode,
                onChange: ss => os("defaultGamemode", ss.value)
              })
            }), (0, As.jsx)(ns, {
              label: zs("classic:voidDeathHeight"),
              caption: zs("classic:voidDeathHeightDescription"),
              disabled: hs,
              children: (0, As.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, As.jsx)("input", {
                  type: "number",
                  max: Ts.L,
                  value: null !== (Cs = ks.voidDeathHeight) && void 0 !== Cs ? Cs : "",
                  onChange: ss => {
                    const Cs = parseInt(ss.target.value);
                    os("voidDeathHeight", Cs)
                  }
                }), (0, As.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: zs("worldBuilder:blocksUnit")
                })]
              })
            }), (0, As.jsx)(ns, {
              label: zs("classic:worldBorder"),
              caption: zs("classic:worldBorderDescription"),
              disabled: hs,
              children: (0, As.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, As.jsx)("input", {
                  type: "number",
                  min: Ts.O,
                  max: Ts.M,
                  placeholder: zs("worldBuilder:noWorldBorderLimit"),
                  value: null !== (ts = ks.worldBorder) && void 0 !== ts ? ts : "",
                  onChange: ss => {
                    const Cs = parseInt(ss.target.value);
                    os("worldBorder", isNaN(Cs) ? null : Cs)
                  }
                }), (0, As.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: zs("worldBuilder:blocksUnit")
                })]
              })
            }), (0, As.jsx)(ns, {
              label: zs("classic:disableMobs"),
              caption: zs("classic:disableMobsDescription"),
              disabled: hs,
              children: (0, As.jsx)(Ms.k, {
                checked: ks.disableMobs,
                setChecked: ss => os("disableMobs", ss),
                disabled: hs
              })
            })]
          }), (0, As.jsxs)(Ss, {
            icon: "user-group",
            title: zs("worldBuilder:playerAndLobbySection"),
            disabled: !Ps,
            children: [(0, As.jsx)(ns, {
              label: zs("classic:disableKeepInventory"),
              caption: zs("classic:disableKeepInventoryDescription"),
              disabled: hs,
              children: (0, As.jsx)(Ms.k, {
                checked: ks.disableKeepInventory,
                setChecked: ss => os("disableKeepInventory", ss),
                disabled: hs
              })
            }), (0, As.jsx)(ns, {
              label: zs("classic:persistInventory"),
              caption: zs("classic:persistInventoryDescription"),
              disabled: hs,
              children: (0, As.jsx)(ws.b, {
                controlClassName: "ManageDropdown",
                options: Hs.r.map((ss => ({
                  value: ss,
                  label: fs.g[ss]
                }))),
                value: ks.persistInventory,
                onChange: ss => os("persistInventory", ss.value)
              })
            }), (0, As.jsx)(ns, {
              label: zs("classic:persistWorld"),
              caption: zs("classic:persistWorldDescription"),
              disabled: hs,
              children: (0, As.jsx)(Ms.k, {
                checked: ks.persistWorld,
                setChecked: ss => os("persistWorld", ss),
                disabled: hs
              })
            }), (0, As.jsx)(ns, {
              label: zs("classic:disableLobbySpawn"),
              caption: zs("classic:disableLobbySpawnDescription"),
              disabled: hs,
              children: (0, As.jsx)(Ms.k, {
                checked: ks.disableLobbySpawn,
                setChecked: ss => os("disableLobbySpawn", ss),
                disabled: hs
              })
            }), (0, As.jsx)(ns, {
              label: zs("classic:hideLobbyCode"),
              caption: zs("classic:hideLobbyCodeDescription"),
              disabled: hs,
              children: (0, As.jsx)(Ms.k, {
                checked: ks.hideLobbyCode,
                setChecked: ss => os("hideLobbyCode", ss),
                disabled: hs
              })
            })]
          })]
        }), (0, As.jsx)(Ss, {
          icon: "layer-group",
          title: zs("worldBuilder:pluginsSection"),
          disabled: !Ps,
          children: (0, As.jsx)(Xs.d, {
            callbacks: ps,
            disabled: hs,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var ls = ts(6807),
      Vs = ts(1927),
      Gs = ts(1824),
      as = ts(2693),
      Fs = ts(1343),
      Bs = ts(6763),
      bs = ts(6828),
      cs = ts(1775),
      Ks = ts(6820),
      Rs = ts(6813);
    const Ls = 50,
      gs = .3;
    async function Us(ss) {
      const Cs = await
      function(ss) {
        return new Promise(((Cs, ts) => {
          const ks = new FileReader;
          ks.onload = () => Cs(ks.result), ks.onerror = ts, ks.readAsDataURL(ss)
        }))
      }(ss), ts = await
      function(ss) {
        return new Promise(((Cs, ts) => {
          const ks = new Image;
          ks.onload = () => Cs(ks), ks.onerror = () => ts(new Error("Failed to load image")), ks.src = ss
        }))
      }(Cs);
      if (ts.naturalHeight > ts.naturalWidth) throw new ys;
      const ks = 1024 * Ls,
        {
          dataUrl: os,
          finalQuality: Es
        } = function(ss, Cs) {
          const ts = document.createElement("canvas");
          ts.width = ss.naturalWidth, ts.height = ss.naturalHeight, ts.getContext("2d").drawImage(ss, 0, 0);
          let ks = .92,
            os = ts.toDataURL("image/jpeg", ks);
          for (; .75 * os.length > Cs && ks > .05;) ks -= .05, os = ts.toDataURL("image/jpeg", ks);
          return {
            dataUrl: os,
            finalQuality: ks
          }
        }(ts, ks);
      if (Math.ceil(.75 * os.length) > ks) throw new Ws;
      return {
        base64Jpg: os,
        heavilyCompressed: Es < gs
      }
    }
    class ys extends Error {}
    class Ws extends Error {}

    function is(ss) {
      var Cs;
      let {
        schematicId: ts,
        hasReadUploadPolicy: os,
        onPolicyValidationError: zs,
        onThumbnailReady: hs
      } = ss;
      const {
        t: Ds
      } = (0, Os.F)(), [fs, Hs] = (0, ks.useState)(null), [Ts, Ms] = (0, ks.useState)(""), [ws, Xs] = (0, ks.useState)(""), [Ss, us] = (0, ks.useState)(!0), [ns, vs] = (0, ks.useState)(!1), ls = (0, ks.useRef)(!1), [Vs, Gs] = (0, ks.useState)(null), [as, Fs] = (0, ks.useState)(!1), [Bs, cs] = (0, ks.useState)(!1), Ks = (0, ks.useRef)(0), {
        getRootProps: Rs,
        getInputProps: Ls,
        isDragActive: gs
      } = (0, bs.b)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async ss => {
          if (0 === ss.length) return;
          const Cs = ss[0],
            ts = ++Ks.current;
          Gs(null), Fs(!1), Hs(null), Ms(Cs.name);
          try {
            const ss = await Us(Cs);
            if (ts !== Ks.current) return;
            Hs(ss), Fs(ss.heavilyCompressed)
          } catch (ks) {
            if (ts !== Ks.current) return;
            Gs(Ds(ks instanceof ys ? "thumbnail:portraitImagesNotAllowed" : ks instanceof Ws ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), is = Ts.length <= 30 ? Ts : `${Ts.slice(0,27)}...`, rs = null !== (Cs = null === fs || void 0 === fs ? void 0 : fs.base64Jpg) && void 0 !== Cs ? Cs : null, Zs = ws.trim(), Qs = Zs.length >= xs.l && Zs.length <= xs.k, Is = Bs && !fs && !Vs, Ys = Bs && !Qs;
      return (0, As.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, As.jsxs)("div", {
          ...Rs({
            className: qs()("ThumbnailUploadDropzone", {
              ActiveDrag: gs,
              ValidationError: Is
            })
          }),
          children: [(0, As.jsx)("input", {
            ...Ls()
          }), !gs && rs ? (0, As.jsxs)(As.Fragment, {
            children: [(0, As.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, As.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, As.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, As.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, As.jsx)("img", {
                    src: rs,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, As.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, As.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, As.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, As.jsx)("img", {
                    src: rs,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, As.jsxs)("div", {
              children: [(0, As.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: is
              }), (0, As.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: Ds("thumbnail:preview")
              })]
            })]
          }) : (0, As.jsxs)(As.Fragment, {
            children: [(0, As.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, As.jsx)(ps.c, {
                name: "image"
              })
            }), (0, As.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: Ds("thumbnail:dragImageHere")
            })]
          })]
        }), Is && (0, As.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ds("thumbnail:imageRequired")
        }), (0, As.jsx)(Ps.c, {
          className: qs()("ThumbnailUploadNameInput", {
            ValidationError: Ys
          }),
          placeholderText: Ds("thumbnail:thumbnailName"),
          defaultValue: ws,
          onValueChange: ss => {
            Xs(ss)
          },
          maxLength: xs.k
        }), Ys && (0, As.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ds("thumbnail:nameRequired", {
            min: xs.l,
            max: xs.k
          })
        }), (0, As.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, As.jsx)("input", {
            type: "checkbox",
            checked: Ss,
            onChange: ss => {
              us(ss.target.checked)
            }
          }), Ds("thumbnail:setAsThumbnailOnceApproved")]
        }), as && (0, As.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: Ds("thumbnail:heavyCompressionWarning")
        }), Vs && (0, As.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Vs
        }), (0, As.jsx)(Es.h, {
          disabled: ns,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (cs(!0), !ls.current && fs && Qs && os) {
              ls.current = !0, vs(!0), Gs(null);
              try {
                await hs(fs.base64Jpg, Zs, Ss ? ts : null)
              } catch (ss) {
                Gs(ss.errorMessageForUser ? Ds(ss.errorMessageForUser, ss.errorMessageTranslationParams) : Ds("thumbnail:failedToUploadImage"))
              } finally {
                ls.current = !1, vs(!1)
              }
            } else os || zs()
          },
          children: Ds(ns ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const rs = 2e3;

    function Zs(ss) {
      let {
        schematicId: Cs,
        ownedThumbnailCount: ts,
        onClose: os,
        onThumbnailReady: Es
      } = ss;
      const {
        t: Ps
      } = (0, Os.F)(), {
        userContext: hs
      } = (0, Fs.b)(), [Ds, fs] = (0, ks.useState)(!1), [Hs, Ts] = (0, ks.useState)(!1), [Ms, ws] = (0, ks.useState)(!1), Xs = (0, ks.useRef)(), {
        loading: Ss,
        eligibility: us
      } = (0, Ks.c)(), ns = (0, Ks.g)();
      (0, ks.useEffect)((() => () => {
        clearTimeout(Xs.current)
      }), []);
      const vs = [];
      hs.isLoggedIn() || vs.push(Ps("thumbnail:mustBeLoggedInToUpload")), ts >= xs.P && vs.push(Ps("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: xs.P
      }));
      const ls = null === us || void 0 === us ? void 0 : us.thumbnailUploadWait;
      if (ls && vs.push(ns("accountAge" === ls.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", ls.until)), !Ds && vs.length > 0) return (0, As.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, As.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ps("thumbnail:cannotUploadThumbnail")
        }), vs.map((ss => (0, As.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, As.jsx)(ps.c, {
            name: "triangle-exclamation"
          }), (0, As.jsx)("span", {
            children: ss
          })]
        }, ss)))]
      });
      if (Ss) return (0, As.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, As.jsx)(zs.b, {})
      });
      return (0, As.jsxs)("div", {
        className: qs()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: Ds
        }),
        children: [Ds && (0, As.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, As.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, As.jsx)(ps.c, {
              name: "check"
            }), (0, As.jsx)(cs.e, {})]
          }), (0, As.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: Ps("thumbnail:thumbnailUploaded")
          })]
        }), (0, As.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ps("thumbnail:uploadThumbnail")
        }), (0, As.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, As.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, As.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: Ps("thumbnail:chooseImage", {
                maxSizeKb: Ls
              })
            }), (0, As.jsx)(is, {
              schematicId: Cs,
              hasReadUploadPolicy: Hs,
              onPolicyValidationError: () => {
                ws(!0)
              },
              onThumbnailReady: async (ss, Cs, ts) => {
                await Es(ss, Cs, ts), fs(!0), Xs.current = setTimeout(os, rs)
              }
            })]
          }), (0, As.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, As.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: Ps("thumbnail:uploadPolicy")
            }), (0, As.jsx)(Rs.b, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, As.jsxs)("label", {
              className: qs()("ThumbnailUploadCheckbox Policy", {
                ValidationError: Ms && !Hs
              }),
              children: [(0, As.jsx)("input", {
                type: "checkbox",
                checked: Hs,
                onChange: ss => {
                  Ts(ss.target.checked)
                }
              }), Ps("thumbnail:agreeToUploadPolicy")]
            }), Ms && !Hs && (0, As.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: Ps("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function Qs(ss) {
      let {
        imageUrl: Cs,
        thumbnailName: ts,
        onClose: ks
      } = ss;
      const {
        t: os
      } = (0, Os.F)();
      return (0, As.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, As.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: os("thumbnail:deleteThumbnail")
        }), (0, As.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Cs && (0, As.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Cs,
            alt: ts
          }), (0, As.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: ts
          })]
        }), (0, As.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: os("thumbnail:deleteThumbnailConfirmation")
        }), (0, As.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, As.jsxs)(Es.H, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => ks(!0),
            children: [(0, As.jsx)(ps.c, {
              name: "trash-can"
            }), " ", os("general:delete")]
          }), (0, As.jsx)(Es.d, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => ks(!1),
            children: os("general:cancel")
          })]
        })]
      })
    }
    var Is = ts(110);
    const Ys = ["thumbnail:policyFollowGuidelines"],
      ds = {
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
          policyRows: Ys,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Ys,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Ys,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function es(ss) {
      let {
        rejectedThumbnails: Cs,
        isAcknowledging: ts,
        onAcknowledge: ks
      } = ss;
      const {
        t: os
      } = (0, Os.F)();
      return (0, As.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, As.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: os("thumbnail:rejectedByModerators")
        }), Cs.map((ss => (0, As.jsx)(Ns, {
          rejected: ss
        }, ss.thumbnail.id))), (0, As.jsx)(Es.h, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: ks,
          disabled: ts,
          children: ts ? (0, As.jsx)(zs.b, {}) : os("thumbnail:gotIt")
        })]
      })
    }

    function Ns(ss) {
      var Cs;
      let {
        rejected: {
          thumbnail: ts,
          rejection: ks
        }
      } = ss;
      const {
        t: os
      } = (0, Os.F)(), Es = null !== (Cs = (0, Is.b)(ds, ks.policyId)) && void 0 !== Cs ? Cs : ds["custom-game-bad-thumbnail"], Ps = new Date(ks.at).toLocaleDateString();
      return (0, As.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, As.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== ts.preview && (0, As.jsx)("img", {
            src: ts.preview,
            alt: ts.name
          }), null === ts.preview && (0, As.jsx)(ps.c, {
            name: "image-slash"
          })]
        }), (0, As.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, As.jsx)("div", {
            className: "RejectedThumbnailName",
            children: ts.name
          }), (0, As.jsx)("div", {
            children: null !== ks.gameName ? os("thumbnail:rejectedGameAndDate", {
              game: ks.gameName,
              date: Ps
            }) : Ps
          }), null !== ks.reason && (0, As.jsx)("div", {
            children: os("creatorModeration:moderatorNote", {
              reason: ks.reason
            })
          }), Es.policyRows.length > 0 && (0, As.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Es.policyRows.map((ss => (0, As.jsxs)("li", {
              children: [(0, As.jsx)(ps.c, {
                name: "x"
              }), (0, As.jsx)("span", {
                children: os(ss)
              })]
            }, ss)))
          }), (0, As.jsxs)("div", {
            children: [null !== Es.example && null === ks.reason && `${os(Es.example)} `, os(Es.fix)]
          })]
        })]
      })
    }
    var ms = ts(1438);

    function sC(ss) {
      return null !== ss.preview ? ss.preview : ss.approved ? `${ms.clientSideServerUrls.s3Url}/${(0,Vs.e)(ss.id)}` : null
    }

    function CC(ss) {
      return null !== ss.pendingKey ? {
        pendingKey: ss.pendingKey
      } : {
        thumbnailId: ss.id
      }
    }

    function tC(ss) {
      var Cs, ts;
      let {
        schematicData: Ps,
        updateSchematicData: hs,
        publishFormEnabled: xs,
        onClose: Ds
      } = ss;
      const {
        t: fs
      } = (0, Os.F)(), {
        userContext: Hs,
        isUserContextUpdating: Ts
      } = (0, Fs.b)(), Ms = (0, as.e)(), [ws, Xs] = (0, ks.useState)([]), [Ss, us] = (0, ks.useState)([]), [ns, vs] = (0, ks.useState)(!0), [ls, Vs] = (0, ks.useState)(!1), [bs, cs] = (0, ks.useState)(null !== (Cs = Ps.customThumbnailId) && void 0 !== Cs ? Cs : null), [Ks, Rs] = (0, ks.useState)(null), Ls = (0, ks.useRef)(null !== (ts = Ps.customThumbnailId) && void 0 !== ts ? ts : null), gs = (0, ks.useRef)(0), Us = (0, ks.useRef)(null), ys = (0, ks.useRef)(null), Ws = (0, ks.useRef)(null), is = (0, ks.useRef)(!1);

      function rs(ss, Cs) {
        Ws.current && (clearTimeout(Ws.current), Ws.current = null), Rs(ss), null !== ss && Cs && (Ws.current = setTimeout((() => {
          Rs(null), Ws.current = null
        }), 5e3))
      }(0, ks.useEffect)((() => () => {
        clearTimeout(ys.current), clearTimeout(Ws.current)
      }), []);
      const Is = (0, ks.useCallback)((() => {
        vs(!0), Gs.e.getOwnedThumbnails(Hs).then((ss => {
          const Cs = [],
            ts = [];
          for (const ks of ss.thumbnails) ks.rejection ? Cs.push({
            thumbnail: ks,
            rejection: ks.rejection
          }) : ts.push(ks);
          Cs.sort(((ss, Cs) => Cs.rejection.at - ss.rejection.at)), ts.sort(((ss, Cs) => {
            const ts = ss.approved ? 1 : 0,
              ks = (Cs.approved ? 1 : 0) - ts;
            return 0 !== ks ? ks : Cs.lastUpdatedAt - ss.lastUpdatedAt
          })), us(Cs), Xs(ts)
        })).catch((ss => {
          console.error("Failed to fetch thumbnails:", ss)
        })).finally((() => {
          vs(!1)
        }))
      }), [Hs]);
      async function Ys(ss, Cs, ts) {
        return Gs.e.uploadSchematicThumbnail(Hs, ss, Cs, ts).then((() => {
          rs({
            text: fs("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Is()
        }))
      }

      function ds() {
        gs.current = Date.now(), ys.current = null;
        const ss = Us.current;
        Us.current = null, rs({
          text: fs("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Gs.e.setSchematicThumbnail(Hs, Ps.schematicId, ss).then((() => {
          Ms.current && (rs({
            text: fs("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Ls.current = ss, hs("customThumbnailId", ss), hs("customThumbnailBlurhash", void 0), hs("customThumbnailVariants", void 0))
        })).catch((ss => {
          Ms.current && (rs({
            text: ss.errorMessageForUser ? fs(ss.errorMessageForUser, ss.errorMessageTranslationParams) : fs("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), cs(Ls.current))
        }))
      }

      function Ns(ss) {
        cs(ss), Us.current = ss;
        const Cs = Date.now() - gs.current;
        Cs >= 1e3 ? ds() : (rs({
          text: fs("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), ys.current || (ys.current = setTimeout((() => {
          ds()
        }), 1e3 - Cs)))
      }
      return (0, ks.useEffect)((() => {
        !1 === Ts && Is()
      }), [Ts, Is]), (0, As.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, As.jsxs)("div", {
          className: "SectionTitle",
          children: [fs("thumbnail:gameThumbnail"), Ks && (0, As.jsx)("span", {
            className: qs()("ThumbnailActionMsg", `ThumbnailActionMsg--${Ks.type}`),
            children: Ks.text
          })]
        }), (0, As.jsxs)("div", {
          className: "SectionBody",
          children: [Ss.length > 0 && (0, As.jsx)(es, {
            rejectedThumbnails: Ss,
            isAcknowledging: ls,
            onAcknowledge: async function() {
              Vs(!0);
              const ss = await Promise.allSettled(Ss.map((ss => {
                let {
                  thumbnail: Cs
                } = ss;
                return Gs.e.deleteSchematicThumbnail(Hs, CC(Cs))
              })));
              if (!Ms.current) return;
              Vs(!1);
              const Cs = ss.filter((ss => "rejected" === ss.status));
              Cs.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Cs), rs({
                text: fs("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Is()
            }
          }), (0, As.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, As.jsxs)("div", {
              className: qs()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === bs
              }),
              onClick: () => Ns(null),
              children: [(0, As.jsx)(Bs.c, {
                game: {
                  schematicId: Ps.schematicId,
                  imageBlurhash: Ps.imageBlurhash
                }
              }), (0, As.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: fs("general:default")
              })]
            }), ns && (0, As.jsx)(zs.b, {}), ws.map((ss => {
              var Cs;
              const ts = sC(ss);
              return (0, As.jsxs)("div", {
                className: qs()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ss.approved && bs === ss.id,
                  ThumbnailGridItemPending: !ss.approved
                }),
                onClick: () => {
                  ss.approved && Ns(ss.id)
                },
                children: [null !== ts && (0, As.jsx)("img", {
                  src: ts,
                  alt: ss.name
                }), (0, As.jsx)(Es.H, {
                  className: "ThumbnailDeleteButton",
                  onClick: Cs => async function(ss, Cs) {
                    ss.stopPropagation();
                    const ts = await os.NotificationProvider.showCustomPopup({
                        body: ss => (0, As.jsx)(Qs, {
                          imageUrl: sC(Cs),
                          thumbnailName: Cs.name,
                          onClose: Cs => {
                            Cs && (is.current = !0), ss()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: Ds
                      }).getResult(),
                      ks = is.current;
                    is.current = !1, ks && !0 === ts && (Ms.current && rs({
                      text: fs("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Gs.e.deleteSchematicThumbnail(Hs, CC(Cs)).then((() => {
                      Ms.current && (rs({
                        text: fs("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Cs.id && Ls.current === Cs.id && Ns(null), Is())
                    })).catch((ss => {
                      Ms.current && rs({
                        text: ss.errorMessageForUser ? fs(ss.errorMessageForUser, ss.errorMessageTranslationParams) : fs("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Cs, ss),
                  children: (0, As.jsx)(ps.c, {
                    name: "trash-can"
                  })
                }), ss.approved && (0, As.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ss.name
                }), !ss.approved && (0, As.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, As.jsx)(ps.c, {
                    name: "hourglass-clock"
                  })
                }), !ss.approved && (0, As.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ss.name, (0, As.jsx)("br", {}), fs("thumbnail:pendingApproval")]
                })]
              }, null !== (Cs = ss.id) && void 0 !== Cs ? Cs : ss.pendingKey)
            })), (0, As.jsxs)("div", {
              className: qs()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !xs
              }),
              onClick: () => {
                xs && function(ss) {
                  let {
                    schematicId: Cs,
                    ownedThumbnailCount: ts,
                    onThumbnailReady: ks,
                    onClose: Es
                  } = ss;
                  os.NotificationProvider.showCustomPopup({
                    body: ss => (0, As.jsx)(Zs, {
                      schematicId: Cs,
                      ownedThumbnailCount: ts,
                      onClose: ss,
                      onThumbnailReady: ks
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Es,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Ps.schematicId,
                  ownedThumbnailCount: ws.length,
                  onThumbnailReady: Ys,
                  onClose: Ds
                })
              },
              children: [(0, As.jsx)(ps.c, {
                name: "plus"
              }), (0, As.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: fs("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var kC = ts(2730),
      oC = ts(6861),
      EC = ts(6867),
      PC = ts(6910);

    function OC(ss) {
      let {
        schematicData: Cs,
        setTexturePack: ts,
        initializeTexturePack: os,
        publishFormEnabled: Es
      } = ss;
      const {
        t: Ps
      } = (0, Os.F)(), [zs, hs] = (0, ks.useState)(null), [ps, xs] = (0, ks.useState)(null), [Ds, fs] = (0, ks.useState)(!1), Hs = (0, as.e)(), Ts = Es && !Ds, Ms = Cs.customTexturePackKey;

      function ws(ss) {
        var Cs;
        hs(ss.metaData.id), xs(null !== (Cs = ss.metaData.fromFolderName) && void 0 !== Cs ? Cs : null), (ss.metaData.id !== kC.q.CUSTOM || ss.metaData.fromFolderName) && ts(ss)
      }
      return (0, ks.useEffect)((() => {
        Ms && (fs(!0), (0, oC.b)(Ms).then((ss => {
          var Cs;
          Hs.current && (ss ? (hs(ss.metaData.id), xs(null !== (Cs = ss.metaData.fromFolderName) && void 0 !== Cs ? Cs : null), os(ss)) : console.error(`No texture pack at ${Ms}`))
        })).catch((ss => {
          console.error("Error fetching texture pack: ", ss)
        })).finally((() => {
          fs(!1)
        })))
      }), [Ms, os, Hs]), (0, As.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, As.jsx)("div", {
          className: "SectionTitle",
          children: Ps("customTexturePack:customTexturePack")
        }), (0, As.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, As.jsx)("div", {
            className: qs()("TexturePack", {
              Selected: null === zs && !Ds,
              Disabled: !Ts
            }),
            onClick: () => {
              Ts && (hs(null), ts(null), xs(null))
            },
            children: (0, As.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(kC.q).map((ss => (0, As.jsx)(EC.h, {
            id: ss,
            isSelected: ss === zs,
            setSelected: ws,
            disabled: !Ts
          }, ss)))]
        }), zs === kC.q.CUSTOM && (0, As.jsx)(PC.b, {
          folderName: ps,
          onTexturePackUpdated: ws,
          disabled: !Ts,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var zC = ts(6935);

    function hC(ss) {
      var Cs;
      let {
        gameCategory: ts,
        setGameCategory: ks,
        disabled: os
      } = ss;
      const Ps = null !== (Cs = (0, fs.mb)(ts)) && void 0 !== Cs ? Cs : "other";
      return (0, As.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, As.jsx)(Ms.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: os,
          children: (0, As.jsx)(ws.b, {
            options: fs.Z.map((ss => ({
              value: ss,
              label: fs.V[ss]
            }))),
            value: Ps,
            onChange: ss => {
              ss.value !== Ps && ks(fs.S[ss.value][0])
            }
          })
        }), (0, As.jsx)(Ms.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: os,
          children: (0, As.jsx)("div", {
            className: "GameCategoryOptions",
            children: fs.S[Ps].map((ss => (0, As.jsx)(Es.P, {
              active: ss === ts,
              onClick: () => {
                ks(ss)
              },
              children: (0, fs.jb)(ss)
            }, ss)))
          })
        })]
      })
    }
    var pC = ts(6809);

    function xC(ss) {
      let {
        editor: Cs,
        onClose: ts
      } = ss;
      const {
        t: ks
      } = (0, Os.F)(), {
        schematicData: os,
        updateSchematicData: Es,
        publishFormEnabled: zs,
        formEnabled: hs
      } = Cs;
      return (0, As.jsxs)(As.Fragment, {
        children: [(0, As.jsxs)(Ss, {
          icon: "pen-to-square",
          title: ks("worldBuilder:basicsSection"),
          disabled: !hs,
          children: [(0, As.jsx)(us, {
            label: ks("general:name"),
            caption: ks("worldBuilder:schematicNameTagsHint"),
            children: (0, As.jsx)(Ps.c, {
              className: "SchematicPageName",
              defaultValue: os.name,
              onValueChange: ss => Es("name", ss),
              placeholderText: ks("worldBuilder:schematicNamePlaceholder"),
              maxLength: xs.gb
            })
          }), (0, As.jsx)(us, {
            label: ks("general:description"),
            children: (0, As.jsx)(Ps.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: os.description,
              onValueChange: ss => Es("description", ss),
              placeholderText: ks("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: xs.db
            })
          }), (0, As.jsx)(hC, {
            gameCategory: os.gameCategory,
            setGameCategory: ss => Es("gameCategory", ss),
            disabled: !zs
          }), !0 === os.gamePublished && (0, As.jsx)(tC, {
            schematicData: os,
            updateSchematicData: Es,
            publishFormEnabled: zs,
            onClose: function() {
              null === ts || void 0 === ts || ts()
            }
          }), (0, As.jsx)(pC.f, {})]
        }), (0, As.jsx)(vs, {
          schematicData: os,
          updateSchematicData: Es,
          publishFormEnabled: zs,
          formEnabled: hs
        }), !0 === os.gamePublished && (0, As.jsx)(Ss, {
          icon: "palette",
          title: ks("worldBuilder:texturePackSection"),
          disabled: !hs,
          children: (0, As.jsx)(OC, {
            schematicData: os,
            setTexturePack: Cs.setTexturePack,
            initializeTexturePack: Cs.initializeTexturePack,
            publishFormEnabled: zs
          })
        })]
      })
    }

    function DC(ss) {
      let {
        editor: Cs
      } = ss;
      const {
        t: ts
      } = (0, Os.F)(), {
        schematicData: ks,
        formEnabled: os,
        hasUnsavedChanges: Ps,
        publishSuspendedUntil: xs
      } = Cs, Ds = (0, Ks.i)(), qs = !0 === ks.gamePublished ? xs : null, fs = os && Ps && null === qs;
      return (0, As.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== qs && (0, As.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: Ds(qs)
        }), os && Ps && null === qs && (0, As.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, As.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), ts("worldBuilder:unsavedChanges")]
        }), (0, As.jsx)(hs.g, {
          tooltipInner: (0, As.jsx)("div", {
            className: "SaveButtonTooltip",
            children: ts(os && !Ps ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, As.jsxs)(Es.c, {
            className: "SaveChangesButton",
            onClick: () => Cs.saveSchematic(ks.gamePublished),
            disabled: !fs,
            children: [(0, As.jsxs)("span", {
              className: os ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, As.jsx)(ps.c, {
                name: "wrench"
              }), " ", ts("worldBuilder:saveChanges")]
            }), !os && (0, As.jsx)(zs.b, {})]
          })
        })]
      })
    }

    function qC(ss) {
      let {
        schematic: Cs,
        onSchematicUpdate: ts,
        onClose: os,
        inSourceWorld: Ps,
        presetGameCategory: zs
      } = ss;
      const {
        t: hs
      } = (0, Os.F)();

      function ps() {
        null === os || void 0 === os || os()
      }
      const xs = (0, zC.e)(Cs, {
        onNavigateAway: ps,
        inSourceWorld: Ps,
        presetGameCategory: zs
      });
      return (0, ks.useEffect)((() => {
        null === ts || void 0 === ts || ts(xs.schematicData)
      }), [xs.schematicData, ts]), (0, As.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, As.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, As.jsx)(Es.b, {
            onClick: ps,
            children: hs("worldBuilder:back")
          }), (0, As.jsx)(Ss, {
            icon: "rocket-launch",
            title: hs("worldBuilder:actionsSection"),
            disabled: !xs.formEnabled,
            children: (0, As.jsx)(ls.d, {
              editor: xs
            })
          }), (0, As.jsx)(xC, {
            editor: xs,
            onClose: ps
          })]
        }), (0, As.jsx)(DC, {
          editor: xs
        })]
      })
    }

    function fC(ss) {
      let {
        schematic: Cs,
        onSchematicUpdate: ts,
        onClose: ks,
        inSourceWorld: Es,
        presetGameCategory: Ps
      } = ss;
      os.NotificationProvider.showCustomPopup({
        body: ss => (0, As.jsx)(qC, {
          schematic: Cs,
          onSchematicUpdate: ts,
          onClose: ss,
          inSourceWorld: Es,
          presetGameCategory: Ps
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: ks,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6807: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => qs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1428),
      Ps = ts(1679),
      Os = ts(1766),
      zs = ts(1649),
      hs = ts(1778),
      ps = ts(6809),
      xs = ts(6820),
      Ds = ts(1516);

    function qs(ss) {
      let {
        editor: Cs,
        className: ts,
        publishRefusal: ks = null
      } = ss;
      const {
        t: qs
      } = (0, Es.F)(), {
        schematicData: fs,
        formEnabled: Hs,
        publishFormEnabled: Ts,
        publishSuspendedUntil: Ms
      } = Cs, ws = !Hs || !Ts, Xs = (0, xs.i)();
      return (0, Ds.jsxs)("div", {
        className: os()("PublishButtonContainer", ts),
        children: [Cs.canEditSourceWorld && (0, Ds.jsxs)(Os.c, {
          onClick: Cs.editSourceWorld,
          disabled: !Hs,
          children: [(0, Ds.jsx)(Ps.c, {
            name: "edit"
          }), " ", qs("worldBuilder:editSourceWorld")]
        }), !fs.gamePublished && (0, Ds.jsx)(zs.g, {
          tooltipInner: (0, Ds.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== ks && void 0 !== ks ? ks : qs("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Ds.jsxs)(Os.h, {
            onClick: () => Cs.saveSchematic(!0),
            disabled: ws || null !== ks || null !== Ms,
            children: [(0, Ds.jsx)(Ps.c, {
              name: "rocket-launch"
            }), " ", qs("worldBuilder:publishAsGame"), " ", (0, Ds.jsx)(Ps.c, {
              name: "info-circle"
            })]
          })
        }), !0 === fs.gamePublished && (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsx)(zs.g, {
            tooltipInner: (0, Ds.jsx)("div", {
              className: "PublishButtonTooltip",
              children: qs("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Ds.jsxs)(Os.H, {
              onClick: Cs.unpublishSchematic,
              disabled: ws,
              children: [(0, Ds.jsx)(Ps.c, {
                name: "rocket-launch"
              }), " ", qs("worldBuilder:unpublishAsGame"), " ", (0, Ds.jsx)(Ps.c, {
                name: "info-circle"
              })]
            })
          }), (0, Ds.jsxs)(Os.c, {
            onClick: Cs.playGame,
            disabled: ws,
            children: [(0, Ds.jsx)(Ps.c, {
              name: "joystick"
            }), " ", qs("general:playGame")]
          })]
        }), !Hs && (0, Ds.jsx)(hs.b, {
          loaderType: "Secondary"
        }), !fs.gamePublished && null !== Ms && (0, Ds.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Xs(Ms)
        }), Cs.askingPublishingPolicy && (0, Ds.jsx)(ps.b, {
          onAnswer: Cs.answerPublishingPolicy
        })]
      })
    }
  },
  6861: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      e: () => Es
    });
    var ks = ts(1438),
      os = ts(1824);
    async function Es(ss, Cs) {
      try {
        return await os.e.getGame(ss, Cs, !0)
      } catch (ts) {
        if ((0, os.g)(ts)) throw ts;
        return console.error("Failed to get game, asking again", ts), await os.e.getGame(ss, Cs, !0)
      }
    }
    async function Ps(ss) {
      const Cs = await fetch(`${ks.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Cs.status || 403 === Cs.status) return null;
      if (!Cs.ok) throw new Error(`Failed to download the texture pack (${Cs.status})`);
      return await Cs.json()
    }
  },
  6820: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      g: () => zs,
      i: () => hs
    });
    var ks = ts(49),
      os = ts(1824),
      Es = ts(1428),
      Ps = ts(1343);

    function Os() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Cs
      } = (0, Ps.b)(), [ts, Es] = (0, ks.useState)((() => ({
        loading: ss && Cs.isLoggedIn(),
        eligibility: null
      })));
      if ((0, ks.useEffect)((() => {
          if (!ss || !Cs.isLoggedIn()) return void Es({
            loading: !1,
            eligibility: null
          });
          let ts = !1;
          return os.e.getCreatorEligibility(Cs).then((ss => {
            ts || Es({
              loading: !1,
              eligibility: ss
            })
          })).catch((ss => {
            console.warn("Failed to load creator eligibility", ss), ts || Es({
              loading: !1,
              eligibility: null
            })
          })), () => {
            ts = !0
          }
        }), [Cs, ss]), null === ts.eligibility) return ts;
      const Os = Date.now(),
        {
          thumbnailUploadWait: zs,
          publishSuspendedUntil: hs
        } = ts.eligibility;
      return {
        loading: ts.loading,
        eligibility: {
          thumbnailUploadWait: null !== zs && zs.until > Os ? zs : null,
          publishSuspendedUntil: null !== hs && hs > Os ? hs : null
        }
      }
    }

    function zs() {
      const {
        t: ss,
        selectedLanguage: Cs
      } = (0, Es.F)();
      return (ts, ks) => ss(ts, {
        date: (0, Es.d)(Cs.code, ts, ks, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function hs() {
      const {
        t: ss,
        selectedLanguage: Cs
      } = (0, Es.F)();
      return ts => {
        const ks = "worldBuilder:publishSuspended";
        return ss(ks, {
          date: (0, Es.d)(Cs.code, ks, ts, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6935: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Xs
    });
    var ks = ts(49),
      os = ts(103),
      Es = ts(717),
      Ps = ts(692),
      Os = ts(3411),
      zs = ts(1879),
      hs = ts(12),
      ps = ts(2347),
      xs = ts(1824),
      Ds = ts(6027),
      qs = ts(1636),
      fs = ts(2249),
      Hs = ts(1343),
      Ts = ts(1839),
      Ms = ts(6820);

    function ws(ss, Cs) {
      return {
        schematicId: ss.schematicId,
        name: ss.name,
        description: ss.description,
        gamePublished: Cs,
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

    function Xs(ss) {
      var Cs, ts;
      let {
        onNavigateAway: Xs,
        inSourceWorld: As = !1,
        canManage: Ss = !0,
        presetGameCategory: us = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: ns
      } = (0, Hs.b)(), vs = (0, Ts.useNavigatePreserveSearch)(), [ls, Vs] = (0, ks.useState)({
        ...ss,
        gameCategory: null !== us && void 0 !== us ? us : ss.gameCategory
      }), [Gs, as] = (0, ks.useState)("Enter"), [Fs, Bs] = (0, ks.useState)(void 0), [bs, cs] = (0, ks.useState)(!1), Ks = (0, ks.useRef)(ws(ss, ss.gamePublished)), Rs = (0, ks.useRef)(void 0), Ls = "Enter" === Gs, gs = null !== (Cs = null === (ts = (0, Ms.c)(Ss).eligibility) || void 0 === ts ? void 0 : ts.publishSuspendedUntil) && void 0 !== Cs ? Cs : null, Us = ns.playerHasRank("developer") || ns.playerHasRank("admin") || "Enter" === Gs && !1 !== ls.schematicContainsSpawnBlock, ys = void 0 !== Fs && Fs !== Rs.current || JSON.stringify(ws(ls, ls.gamePublished)) !== JSON.stringify(Ks.current);

      function Ws(ss, Cs) {
        Vs((ts => ({
          ...ts,
          [ss]: Cs
        })))
      }
      const is = (0, ks.useCallback)((ss => {
        Rs.current = ss, Bs(ss)
      }), []);

      function rs() {
        return (0, zs.x)((0, Es.w)(ls.schematicId), ls)
      }

      function Zs(ss, Cs) {
        as("Loading");
        const ts = ws(ls, ss),
          ks = Fs !== Rs.current ? Fs : void 0;
        xs.e.updateSchematic(ns, ts, ks, Cs).then((Cs => {
          let {
            customTexturePackKey: ks
          } = Cs;
          as("Success"), Ws("customTexturePackKey", ks), Ks.current = ts, Rs.current = void 0, Bs(void 0), !ss || ls.gamePublished || Xs || fs.j.showGamePublished(ls.name, rs()), setTimeout((() => {
            Ws("gamePublished", ss), as("Enter")
          }), 1e3)
        })).catch((ss => {
          if (ss instanceof Ps.b && ss.errorMessageForUser === Os.A && void 0 === Cs) return as("Enter"), void cs(!0);
          var ts;
          (console.error("Failed to save schematic:", ss), as("Error"), ss instanceof Ps.b && ss.errorMessageForUser) && qs.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ss.errorMessageForUser,
            textOpts: {
              subtitle: null !== (ts = ss.errorMessageTranslationParams) && void 0 !== ts ? ts : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            as("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: ls,
        updateSchematicData: Ws,
        setTexturePack: Bs,
        initializeTexturePack: is,
        updateState: Gs,
        formEnabled: Ls,
        publishFormEnabled: Us,
        hasUnsavedChanges: ys,
        publishSuspendedUntil: gs,
        canEditSourceWorld: !As,
        saveSchematic: Zs,
        unpublishSchematic: function() {
          qs.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ss => {
            !0 === ss && Zs(!1)
          }))
        },
        askingPublishingPolicy: bs,
        answerPublishingPolicy: function(ss) {
          cs(!1), ss && Zs(!0, Os.D)
        },
        editSourceWorld: function() {
          as("Loading"), Ds.d.getSourceWorld(ls.schematicId).then((ss => {
            ps.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, hs.g)("other"), vs((0, os.b)("classic", ss)), null === Xs || void 0 === Xs || Xs()
          })).catch((ss => {
            console.error("Failed to get source world:", ss), as("Error"), setTimeout((() => {
              as("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          ps.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), vs(rs()), null === Xs || void 0 === Xs || Xs()
        }
      }
    }
  },
  6796: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);