export const id = 128;
export const ids = [128];
export const modules = {
  6721: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ns,
      e: () => qs,
      f: () => Ks
    });
    xs(6727);
    var fs = xs(1418),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1646),
      Xs = (xs(66), xs(5695)),
      rs = xs(1676),
      Es = xs(1518);

    function qs(ss) {
      let {
        children: ds,
        label: xs,
        className: Bs,
        circleInfoText: Xs,
        disabled: qs,
        onLabelClick: Ns
      } = ss;
      const {
        t: Ks
      } = (0, fs.I)(), ws = (0, Es.jsxs)("div", {
        className: Gs()("Label", {
          ClickableLabel: void 0 !== Ns
        }),
        onClick: Ns,
        children: [Ks(xs), Xs && (0, Es.jsx)(rs.e, {
          name: "circle-info"
        })]
      });
      return (0, Es.jsxs)("div", {
        className: Gs()("LabeledInput", {
          [Bs]: Bs,
          DisabledLabelInput: qs
        }),
        children: [Xs && (0, Es.jsx)(Ys.e, {
          tooltipInner: (0, Es.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Ks(Xs)
          }),
          children: ws
        }), !Xs && ws, ds]
      })
    }

    function Ns(ss) {
      let {
        checked: ds,
        setChecked: xs,
        disabled: fs = !1
      } = ss;
      return (0, Es.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": fs || void 0,
        onClick: ss => {
          fs || xs(!ds)
        },
        children: (0, Es.jsx)(Xs.e, {
          checked: ds,
          onChange: ss => {
            xs(ss.target.checked)
          },
          disabled: fs
        })
      })
    }

    function Ks(ss) {
      let {
        checked: ds,
        setChecked: xs,
        disabled: fs
      } = ss;
      return (0, Es.jsx)("div", {
        className: Gs()("SwitchContainer", {
          SwitchContainerDisabled: fs
        }),
        onClick: () => {
          fs || xs(!ds)
        },
        children: (0, Es.jsx)(Xs.e, {
          className: "SwitchCheckbox",
          checked: ds,
          onChange: ss => {
            xs(ss.target.checked)
          },
          disabled: !!fs
        })
      })
    }
  },
  6734: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(6034),
      Ys = xs(1418),
      Xs = xs(1518);
    const rs = [...Gs.f, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Es(ss) {
      const {
        disabled: ds,
        hideWrapper: xs
      } = ss, {
        t: fs
      } = (0, Ys.I)(), Es = ss.advancedMode ? rs.map((ds => [ds, ss.callbacks[ds]])) : Gs.f.map((ds => [ds, ss.callbacks[ds]])), Ns = (0, Xs.jsx)("div", {
        className: Bs()("PluginsGrid", {
          SectionBody: !xs
        }),
        children: Es.map((ss => {
          let [xs, fs] = ss;
          return (0, Xs.jsx)(qs, {
            plugin: xs,
            callbacks: fs,
            disabled: ds
          }, xs)
        }))
      });
      return xs ? Ns : (0, Xs.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Xs.jsx)("div", {
          className: "SectionTitle",
          children: fs("worldBuilder:pluginsSection")
        }), Ns]
      })
    }

    function qs(ss) {
      let {
        plugin: ds,
        callbacks: {
          isEnabled: xs,
          dW: fs
        },
        disabled: Gs
      } = ss;
      const {
        t: rs
      } = (0, Ys.I)(), Es = xs();
      return (0, Xs.jsxs)("div", {
        className: Bs()("PluginCard", {
          PluginCardEnabled: Es,
          PluginCardDisabledForm: Gs
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Gs || void 0,
        onClick: () => {
          Gs || fs(!Es)
        },
        children: [(0, Xs.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Xs.jsx)("img", {
            src: `/textures/games/classic/customGames/${ds}.png`,
            alt: ds
          })
        }), (0, Xs.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Xs.jsx)("div", {
            className: "PluginCardTitle",
            children: rs(Ns[ds])
          }), (0, Xs.jsx)("div", {
            className: "PluginCardDescription",
            children: rs(Ks[ds])
          })]
        }), (0, Xs.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: rs(Es ? "general:on" : "general:off")
        })]
      })
    }
    const Ns = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Ks = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6754: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1418),
      Ys = xs(1676),
      Xs = xs(1518);

    function rs(ss) {
      let {
        textKey: ds,
        allowed: xs
      } = ss;
      const {
        t: fs
      } = (0, Gs.I)();
      return (0, Xs.jsxs)("li", {
        className: Bs()("PolicyListItem", xs ? "Allowed" : "NotAllowed"),
        children: [(0, Xs.jsx)(Ys.e, {
          name: xs ? "check" : "x"
        }), (0, Xs.jsx)("span", {
          children: fs(ds)
        })]
      })
    }

    function Es(ss) {
      let {
        allowed: ds,
        notAllowed: xs
      } = ss;
      return (0, Xs.jsxs)("ul", {
        className: "PolicyList",
        children: [ds.map((ss => (0, Xs.jsx)(rs, {
          textKey: ss,
          allowed: !0
        }, ss))), xs.map((ss => (0, Xs.jsx)(rs, {
          textKey: ss,
          allowed: !1
        }, ss)))]
      })
    }
  },
  6750: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => us,
      e: () => gs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(88),
      Xs = xs(3420),
      rs = xs(1418),
      Es = xs(6721),
      qs = xs(1676),
      Ns = xs(1644),
      Ks = xs(1774),
      ws = xs(5980),
      Ls = xs(6754),
      Vs = xs(1518);

    function Fs(ss) {
      return (0, Ys.createPortal)((0, Vs.jsx)(Ns.d, {
        ...ss
      }), document.body)
    }
    const is = Xs.B.map((ss => `worldBuilder:publishingPolicy_${ss}`)),
      Os = Object.keys(Xs.E).map((ss => `worldBuilder:publishingPolicy_${ss}`));

    function ps(ss) {
      let {
        onScrolledToEnd: ds
      } = ss;
      const xs = (0, fs.useRef)(null),
        {
          after: Bs
        } = (0, ws.f)(xs, "y");
      return (0, fs.useEffect)((() => {
        Bs || null === ds || void 0 === ds || ds()
      }), [Bs, ds]), (0, Vs.jsx)("div", {
        ref: xs,
        className: Gs()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: Bs
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, Vs.jsx)(Ls.c, {
          allowed: is,
          notAllowed: Os
        })
      })
    }

    function us(ss) {
      let {
        onAnswer: ds
      } = ss;
      const [xs, Bs] = (0, fs.useState)(!1), [Gs, Ys] = (0, fs.useState)(!1), Xs = (0, fs.useCallback)((() => {
        Ys(!0)
      }), []);
      return (0, Vs.jsx)(Fs, {
        close: () => {
          ds(!1)
        },
        disableExitButton: !0,
        body: (0, Vs.jsxs)(Ns.h, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !xs,
            onClick: () => {
              ds(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              ds(!1)
            }
          },
          children: [(0, Vs.jsx)(ps, {
            onScrolledToEnd: Xs
          }), (0, Vs.jsx)(Es.e, {
            className: "PublishingPolicyAgree",
            label: Gs ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !Gs,
            onLabelClick: () => {
              Bs(!xs)
            },
            children: (0, Vs.jsx)(Es.c, {
              checked: xs,
              setChecked: Bs,
              disabled: !Gs
            })
          })]
        })
      })
    }

    function gs() {
      const {
        t: ss
      } = (0, rs.I)(), [ds, xs] = (0, fs.useState)(!1);
      return (0, Vs.jsxs)(Vs.Fragment, {
        children: [(0, Vs.jsxs)(Ks.Z, {
          className: "PublishingPolicyLink",
          onClick: () => {
            xs(!0)
          },
          children: [(0, Vs.jsx)(qs.e, {
            name: "shield-halved"
          }), " ", ss("worldBuilder:publishingPolicy")]
        }), ds && (0, Vs.jsx)(Fs, {
          close: () => {
            xs(!1)
          },
          body: (0, Vs.jsx)(Ns.h, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, Vs.jsx)(ps, {})
          })
        })]
      })
    }
  },
  6719: (ss, ds, xs) => {
    xs.d(ds, {
      k: () => Nj,
      d: () => qj,
      h: () => Ej,
      n: () => Kj
    });
    var fs = xs(66),
      Bs = xs(1636),
      Gs = xs(1774),
      Ys = xs(2030),
      Xs = xs(1418),
      rs = xs(1787),
      Es = xs(1646),
      qs = xs(1676),
      Ns = xs(439),
      Ks = xs(1311),
      ws = xs.n(Ks),
      Ls = xs(447),
      Vs = xs(6034),
      Fs = xs(776),
      is = xs(6721),
      Os = xs(5012),
      ps = xs(6734),
      us = xs(1518);

    function gs(ss) {
      let {
        icon: ds,
        title: xs,
        disabled: fs,
        children: Bs
      } = ss;
      return (0, us.jsxs)("div", {
        className: ws()("ManageCard", {
          ManageCardDisabled: fs
        }),
        children: [(0, us.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, us.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, us.jsx)(qs.e, {
              name: ds
            })
          }), (0, us.jsx)("div", {
            children: (0, us.jsx)("h2", {
              className: "ManageCardTitle",
              children: xs
            })
          })]
        }), (0, us.jsxs)("div", {
          className: "ManageCardBody",
          children: [Bs, fs && (0, us.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function es(ss) {
      let {
        label: ds,
        caption: xs,
        children: fs
      } = ss;
      return (0, us.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, us.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: ds
        }), fs, xs && (0, us.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: xs
        })]
      })
    }

    function Rs(ss) {
      let {
        label: ds,
        caption: xs,
        disabled: fs,
        children: Bs
      } = ss;
      return (0, us.jsxs)("div", {
        className: ws()("ManageField", {
          ManageFieldDisabled: fs
        }),
        children: [(0, us.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, us.jsx)("div", {
            className: "ManageFieldLabel",
            children: ds
          }), (0, us.jsx)("div", {
            className: "ManageFieldCaption",
            children: xs
          })]
        }), (0, us.jsx)("div", {
          className: "ManageFieldControl",
          children: Bs
        })]
      })
    }

    function Ss(ss) {
      var ds, xs;
      let {
        schematicData: fs,
        updateSchematicData: Bs,
        publishFormEnabled: Gs,
        formEnabled: Ys
      } = ss;
      const {
        t: rs
      } = (0, Xs.I)(), Es = !Gs, qs = {
        tpRequests: {
          isEnabled: () => !fs.disableTpRequests,
          dW: ss => Bs("disableTpRequests", !ss)
        },
        spawnProtection: {
          isEnabled: () => !fs.disableSpawnProtection,
          dW: ss => Bs("disableSpawnProtection", !ss)
        },
        spawnReset: {
          isEnabled: () => !!fs.enableSpawnReset,
          dW: ss => Bs("enableSpawnReset", ss)
        },
        smpMarketplace: {
          isEnabled: () => !!fs.enableSmpMarketplace,
          dW: ss => Bs("enableSmpMarketplace", ss)
        },
        survivalGuns: {
          isEnabled: () => !!fs.enableSurvivalGuns,
          dW: ss => Bs("enableSurvivalGuns", ss)
        },
        fallDamage: {
          isEnabled: () => !fs.disableFallDamage,
          dW: ss => Bs("disableFallDamage", !ss)
        },
        dayNight: {
          isEnabled: () => !!fs.enableDayNight,
          dW: ss => Bs("enableDayNight", ss)
        }
      };
      return (0, us.jsxs)(us.Fragment, {
        children: [!1 === fs.schematicContainsSpawnBlock && (0, us.jsx)("div", {
          className: "ManageWarningBanner",
          children: rs("worldBuilder:mustContainSpawnBlock")
        }), (0, us.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, us.jsxs)(gs, {
            icon: "globe",
            title: rs("worldBuilder:worldRulesSection"),
            disabled: !Ys,
            children: [(0, us.jsx)(Rs, {
              label: rs("classic:defaultGamemode"),
              caption: rs("classic:defaultGamemodeDescription"),
              disabled: Es,
              children: (0, us.jsx)(Os.d, {
                controlClassName: "ManageDropdown",
                options: Vs.F.map((ss => ({
                  value: ss,
                  label: Ls.A[ss]
                }))),
                value: fs.defaultGamemode,
                onChange: ss => Bs("defaultGamemode", ss.value)
              })
            }), (0, us.jsx)(Rs, {
              label: rs("classic:voidDeathHeight"),
              caption: rs("classic:voidDeathHeightDescription"),
              disabled: Es,
              children: (0, us.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, us.jsx)("input", {
                  type: "number",
                  max: Fs.F,
                  value: null !== (ds = fs.voidDeathHeight) && void 0 !== ds ? ds : "",
                  onChange: ss => {
                    const ds = parseInt(ss.target.value);
                    Bs("voidDeathHeight", ds)
                  }
                }), (0, us.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: rs("worldBuilder:blocksUnit")
                })]
              })
            }), (0, us.jsx)(Rs, {
              label: rs("classic:worldBorder"),
              caption: rs("classic:worldBorderDescription"),
              disabled: Es,
              children: (0, us.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, us.jsx)("input", {
                  type: "number",
                  min: Fs.O,
                  max: Fs.H,
                  placeholder: rs("worldBuilder:noWorldBorderLimit"),
                  value: null !== (xs = fs.worldBorder) && void 0 !== xs ? xs : "",
                  onChange: ss => {
                    const ds = parseInt(ss.target.value);
                    Bs("worldBorder", isNaN(ds) ? null : ds)
                  }
                }), (0, us.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: rs("worldBuilder:blocksUnit")
                })]
              })
            }), (0, us.jsx)(Rs, {
              label: rs("classic:disableMobs"),
              caption: rs("classic:disableMobsDescription"),
              disabled: Es,
              children: (0, us.jsx)(is.f, {
                checked: fs.disableMobs,
                setChecked: ss => Bs("disableMobs", ss),
                disabled: Es
              })
            })]
          }), (0, us.jsxs)(gs, {
            icon: "user-group",
            title: rs("worldBuilder:playerAndLobbySection"),
            disabled: !Ys,
            children: [(0, us.jsx)(Rs, {
              label: rs("classic:disableKeepInventory"),
              caption: rs("classic:disableKeepInventoryDescription"),
              disabled: Es,
              children: (0, us.jsx)(is.f, {
                checked: fs.disableKeepInventory,
                setChecked: ss => Bs("disableKeepInventory", ss),
                disabled: Es
              })
            }), (0, us.jsx)(Rs, {
              label: rs("classic:persistInventory"),
              caption: rs("classic:persistInventoryDescription"),
              disabled: Es,
              children: (0, us.jsx)(Os.d, {
                controlClassName: "ManageDropdown",
                options: Vs.i.map((ss => ({
                  value: ss,
                  label: Ls.l[ss]
                }))),
                value: fs.persistInventory,
                onChange: ss => Bs("persistInventory", ss.value)
              })
            }), (0, us.jsx)(Rs, {
              label: rs("classic:persistWorld"),
              caption: rs("classic:persistWorldDescription"),
              disabled: Es,
              children: (0, us.jsx)(is.f, {
                checked: fs.persistWorld,
                setChecked: ss => Bs("persistWorld", ss),
                disabled: Es
              })
            }), (0, us.jsx)(Rs, {
              label: rs("classic:disableLobbySpawn"),
              caption: rs("classic:disableLobbySpawnDescription"),
              disabled: Es,
              children: (0, us.jsx)(is.f, {
                checked: fs.disableLobbySpawn,
                setChecked: ss => Bs("disableLobbySpawn", ss),
                disabled: Es
              })
            }), (0, us.jsx)(Rs, {
              label: rs("classic:hideLobbyCode"),
              caption: rs("classic:hideLobbyCodeDescription"),
              disabled: Es,
              children: (0, us.jsx)(is.f, {
                checked: fs.hideLobbyCode,
                setChecked: ss => Bs("hideLobbyCode", ss),
                disabled: Es
              })
            })]
          })]
        }), (0, us.jsx)(gs, {
          icon: "layer-group",
          title: rs("worldBuilder:pluginsSection"),
          disabled: !Ys,
          children: (0, us.jsx)(ps.d, {
            callbacks: qs,
            disabled: Es,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var bs = xs(6743),
      Ws = xs(1909),
      cs = xs(1831),
      Hs = xs(2699),
      vs = xs(1331),
      Us = xs(6705),
      Ts = xs(6764),
      ys = xs(1780),
      Zs = xs(6757),
      Cs = xs(6754);
    const As = 50,
      zs = .3;
    async function as(ss) {
      const ds = await
      function(ss) {
        return new Promise(((ds, xs) => {
          const fs = new FileReader;
          fs.onload = () => ds(fs.result), fs.onerror = xs, fs.readAsDataURL(ss)
        }))
      }(ss), xs = await
      function(ss) {
        return new Promise(((ds, xs) => {
          const fs = new Image;
          fs.onload = () => ds(fs), fs.onerror = () => xs(new Error("Failed to load image")), fs.src = ss
        }))
      }(ds);
      if (xs.naturalHeight > xs.naturalWidth) throw new ls;
      const fs = 1024 * As,
        {
          dataUrl: Bs,
          finalQuality: Gs
        } = function(ss, ds) {
          const xs = document.createElement("canvas");
          xs.width = ss.naturalWidth, xs.height = ss.naturalHeight, xs.getContext("2d").drawImage(ss, 0, 0);
          let fs = .92,
            Bs = xs.toDataURL("image/jpeg", fs);
          for (; .75 * Bs.length > ds && fs > .05;) fs -= .05, Bs = xs.toDataURL("image/jpeg", fs);
          return {
            dataUrl: Bs,
            finalQuality: fs
          }
        }(xs, fs);
      if (Math.ceil(.75 * Bs.length) > fs) throw new os;
      return {
        base64Jpg: Bs,
        heavilyCompressed: Gs < zs
      }
    }
    class ls extends Error {}
    class os extends Error {}

    function ms(ss) {
      var ds;
      let {
        schematicId: xs,
        hasReadUploadPolicy: Bs,
        onPolicyValidationError: rs,
        onThumbnailReady: Es
      } = ss;
      const {
        t: Ks
      } = (0, Xs.I)(), [Ls, Vs] = (0, fs.useState)(null), [Fs, is] = (0, fs.useState)(""), [Os, ps] = (0, fs.useState)(""), [gs, es] = (0, fs.useState)(!0), [Rs, Ss] = (0, fs.useState)(!1), bs = (0, fs.useRef)(!1), [Ws, cs] = (0, fs.useState)(null), [Hs, vs] = (0, fs.useState)(!1), [Us, ys] = (0, fs.useState)(!1), Zs = (0, fs.useRef)(0), {
        getRootProps: Cs,
        getInputProps: As,
        isDragActive: zs
      } = (0, Ts.d)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async ss => {
          if (0 === ss.length) return;
          const ds = ss[0],
            xs = ++Zs.current;
          cs(null), vs(!1), Vs(null), is(ds.name);
          try {
            const ss = await as(ds);
            if (xs !== Zs.current) return;
            Vs(ss), vs(ss.heavilyCompressed)
          } catch (fs) {
            if (xs !== Zs.current) return;
            cs(Ks(fs instanceof ls ? "thumbnail:portraitImagesNotAllowed" : fs instanceof os ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), ms = Fs.length <= 30 ? Fs : `${Fs.slice(0,27)}...`, Is = null !== (ds = null === Ls || void 0 === Ls ? void 0 : Ls.base64Jpg) && void 0 !== ds ? ds : null, Qs = Os.trim(), ks = Qs.length >= Ns.j && Qs.length <= Ns.i, Ps = Us && !Ls && !Ws, ns = Us && !ks;
      return (0, us.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, us.jsxs)("div", {
          ...Cs({
            className: ws()("ThumbnailUploadDropzone", {
              ActiveDrag: zs,
              ValidationError: Ps
            })
          }),
          children: [(0, us.jsx)("input", {
            ...As()
          }), !zs && Is ? (0, us.jsxs)(us.Fragment, {
            children: [(0, us.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, us.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, us.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, us.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, us.jsx)("img", {
                    src: Is,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, us.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, us.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, us.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, us.jsx)("img", {
                    src: Is,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, us.jsxs)("div", {
              children: [(0, us.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: ms
              }), (0, us.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: Ks("thumbnail:preview")
              })]
            })]
          }) : (0, us.jsxs)(us.Fragment, {
            children: [(0, us.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, us.jsx)(qs.e, {
                name: "image"
              })
            }), (0, us.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: Ks("thumbnail:dragImageHere")
            })]
          })]
        }), Ps && (0, us.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ks("thumbnail:imageRequired")
        }), (0, us.jsx)(Ys.e, {
          className: ws()("ThumbnailUploadNameInput", {
            ValidationError: ns
          }),
          placeholderText: Ks("thumbnail:thumbnailName"),
          defaultValue: Os,
          onValueChange: ss => {
            ps(ss)
          },
          maxLength: Ns.i
        }), ns && (0, us.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ks("thumbnail:nameRequired", {
            min: Ns.j,
            max: Ns.i
          })
        }), (0, us.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, us.jsx)("input", {
            type: "checkbox",
            checked: gs,
            onChange: ss => {
              es(ss.target.checked)
            }
          }), Ks("thumbnail:setAsThumbnailOnceApproved")]
        }), Hs && (0, us.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: Ks("thumbnail:heavyCompressionWarning")
        }), Ws && (0, us.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ws
        }), (0, us.jsx)(Gs.l, {
          disabled: Rs,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (ys(!0), !bs.current && Ls && ks && Bs) {
              bs.current = !0, Ss(!0), cs(null);
              try {
                await Es(Ls.base64Jpg, Qs, gs ? xs : null)
              } catch (ss) {
                cs(ss.errorMessageForUser ? Ks(ss.errorMessageForUser, ss.errorMessageTranslationParams) : Ks("thumbnail:failedToUploadImage"))
              } finally {
                bs.current = !1, Ss(!1)
              }
            } else Bs || rs()
          },
          children: Ks(Rs ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Is = 2e3;

    function Qs(ss) {
      let {
        schematicId: ds,
        ownedThumbnailCount: xs,
        onClose: Bs,
        onThumbnailReady: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Xs.I)(), {
        userContext: Es
      } = (0, vs.d)(), [Ks, Ls] = (0, fs.useState)(!1), [Vs, Fs] = (0, fs.useState)(!1), [is, Os] = (0, fs.useState)(!1), ps = (0, fs.useRef)(), {
        loading: gs,
        eligibility: es
      } = (0, Zs.d)(), Rs = (0, Zs.f)();
      (0, fs.useEffect)((() => () => {
        clearTimeout(ps.current)
      }), []);
      const Ss = [];
      Es.isLoggedIn() || Ss.push(Ys("thumbnail:mustBeLoggedInToUpload")), xs >= Ns.R && Ss.push(Ys("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Ns.R
      }));
      const bs = null === es || void 0 === es ? void 0 : es.thumbnailUploadWait;
      if (bs && Ss.push(Rs("accountAge" === bs.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", bs.until)), !Ks && Ss.length > 0) return (0, us.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, us.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ys("thumbnail:cannotUploadThumbnail")
        }), Ss.map((ss => (0, us.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, us.jsx)(qs.e, {
            name: "triangle-exclamation"
          }), (0, us.jsx)("span", {
            children: ss
          })]
        }, ss)))]
      });
      if (gs) return (0, us.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, us.jsx)(rs.d, {})
      });
      return (0, us.jsxs)("div", {
        className: ws()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: Ks
        }),
        children: [Ks && (0, us.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, us.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, us.jsx)(qs.e, {
              name: "check"
            }), (0, us.jsx)(ys.b, {})]
          }), (0, us.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: Ys("thumbnail:thumbnailUploaded")
          })]
        }), (0, us.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ys("thumbnail:uploadThumbnail")
        }), (0, us.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, us.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, us.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: Ys("thumbnail:chooseImage", {
                maxSizeKb: As
              })
            }), (0, us.jsx)(ms, {
              schematicId: ds,
              hasReadUploadPolicy: Vs,
              onPolicyValidationError: () => {
                Os(!0)
              },
              onThumbnailReady: async (ss, ds, xs) => {
                await Gs(ss, ds, xs), Ls(!0), ps.current = setTimeout(Bs, Is)
              }
            })]
          }), (0, us.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, us.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: Ys("thumbnail:uploadPolicy")
            }), (0, us.jsx)(Cs.c, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, us.jsxs)("label", {
              className: ws()("ThumbnailUploadCheckbox Policy", {
                ValidationError: is && !Vs
              }),
              children: [(0, us.jsx)("input", {
                type: "checkbox",
                checked: Vs,
                onChange: ss => {
                  Fs(ss.target.checked)
                }
              }), Ys("thumbnail:agreeToUploadPolicy")]
            }), is && !Vs && (0, us.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: Ys("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function ks(ss) {
      let {
        imageUrl: ds,
        thumbnailName: xs,
        onClose: fs
      } = ss;
      const {
        t: Bs
      } = (0, Xs.I)();
      return (0, us.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, us.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: Bs("thumbnail:deleteThumbnail")
        }), (0, us.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== ds && (0, us.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: ds,
            alt: xs
          }), (0, us.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: xs
          })]
        }), (0, us.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Bs("thumbnail:deleteThumbnailConfirmation")
        }), (0, us.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, us.jsxs)(Gs.Q, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => fs(!0),
            children: [(0, us.jsx)(qs.e, {
              name: "trash-can"
            }), " ", Bs("general:delete")]
          }), (0, us.jsx)(Gs.g, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => fs(!1),
            children: Bs("general:cancel")
          })]
        })]
      })
    }
    var Ps = xs(139);
    const ns = ["thumbnail:policyFollowGuidelines"],
      Ms = {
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
          policyRows: ns,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: ns,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: ns,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function ts(ss) {
      let {
        rejectedThumbnails: ds,
        isAcknowledging: xs,
        onAcknowledge: fs
      } = ss;
      const {
        t: Bs
      } = (0, Xs.I)();
      return (0, us.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, us.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Bs("thumbnail:rejectedByModerators")
        }), ds.map((ss => (0, us.jsx)(hs, {
          rejected: ss
        }, ss.thumbnail.id))), (0, us.jsx)(Gs.l, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: fs,
          disabled: xs,
          children: xs ? (0, us.jsx)(rs.d, {}) : Bs("thumbnail:gotIt")
        })]
      })
    }

    function hs(ss) {
      var ds;
      let {
        rejected: {
          thumbnail: xs,
          rejection: fs
        }
      } = ss;
      const {
        t: Bs
      } = (0, Xs.I)(), Gs = null !== (ds = (0, Ps.b)(Ms, fs.policyId)) && void 0 !== ds ? ds : Ms["custom-game-bad-thumbnail"], Ys = new Date(fs.at).toLocaleDateString();
      return (0, us.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, us.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== xs.preview && (0, us.jsx)("img", {
            src: xs.preview,
            alt: xs.name
          }), null === xs.preview && (0, us.jsx)(qs.e, {
            name: "image-slash"
          })]
        }), (0, us.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, us.jsx)("div", {
            className: "RejectedThumbnailName",
            children: xs.name
          }), (0, us.jsx)("div", {
            children: null !== fs.gameName ? Bs("thumbnail:rejectedGameAndDate", {
              game: fs.gameName,
              date: Ys
            }) : Ys
          }), null !== fs.reason && (0, us.jsx)("div", {
            children: Bs("creatorModeration:moderatorNote", {
              reason: fs.reason
            })
          }), Gs.policyRows.length > 0 && (0, us.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Gs.policyRows.map((ss => (0, us.jsxs)("li", {
              children: [(0, us.jsx)(qs.e, {
                name: "x"
              }), (0, us.jsx)("span", {
                children: Bs(ss)
              })]
            }, ss)))
          }), (0, us.jsxs)("div", {
            children: [null !== Gs.example && null === fs.reason && `${Bs(Gs.example)} `, Bs(Gs.fix)]
          })]
        })]
      })
    }
    var Ds = xs(1429);

    function sj(ss) {
      return null !== ss.preview ? ss.preview : ss.approved ? `${Ds.clientSideServerUrls.s3Url}/${(0,Ws.f)(ss.id)}` : null
    }

    function jj(ss) {
      return null !== ss.pendingKey ? {
        pendingKey: ss.pendingKey
      } : {
        thumbnailId: ss.id
      }
    }

    function dj(ss) {
      var ds, xs;
      let {
        schematicData: Ys,
        updateSchematicData: Es,
        publishFormEnabled: Ns,
        onClose: Ks
      } = ss;
      const {
        t: Ls
      } = (0, Xs.I)(), {
        userContext: Vs,
        isUserContextUpdating: Fs
      } = (0, vs.d)(), is = (0, Hs.c)(), [Os, ps] = (0, fs.useState)([]), [gs, es] = (0, fs.useState)([]), [Rs, Ss] = (0, fs.useState)(!0), [bs, Ws] = (0, fs.useState)(!1), [Ts, ys] = (0, fs.useState)(null !== (ds = Ys.customThumbnailId) && void 0 !== ds ? ds : null), [Zs, Cs] = (0, fs.useState)(null), As = (0, fs.useRef)(null !== (xs = Ys.customThumbnailId) && void 0 !== xs ? xs : null), zs = (0, fs.useRef)(0), as = (0, fs.useRef)(null), ls = (0, fs.useRef)(null), os = (0, fs.useRef)(null), ms = (0, fs.useRef)(!1);

      function Is(ss, ds) {
        os.current && (clearTimeout(os.current), os.current = null), Cs(ss), null !== ss && ds && (os.current = setTimeout((() => {
          Cs(null), os.current = null
        }), 5e3))
      }(0, fs.useEffect)((() => () => {
        clearTimeout(ls.current), clearTimeout(os.current)
      }), []);
      const Ps = (0, fs.useCallback)((() => {
        Ss(!0), cs.b.getOwnedThumbnails(Vs).then((ss => {
          const ds = [],
            xs = [];
          for (const fs of ss.thumbnails) fs.rejection ? ds.push({
            thumbnail: fs,
            rejection: fs.rejection
          }) : xs.push(fs);
          ds.sort(((ss, ds) => ds.rejection.at - ss.rejection.at)), xs.sort(((ss, ds) => {
            const xs = ss.approved ? 1 : 0,
              fs = (ds.approved ? 1 : 0) - xs;
            return 0 !== fs ? fs : ds.lastUpdatedAt - ss.lastUpdatedAt
          })), es(ds), ps(xs)
        })).catch((ss => {
          console.error("Failed to fetch thumbnails:", ss)
        })).finally((() => {
          Ss(!1)
        }))
      }), [Vs]);
      async function ns(ss, ds, xs) {
        return cs.b.uploadSchematicThumbnail(Vs, ss, ds, xs).then((() => {
          Is({
            text: Ls("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Ps()
        }))
      }

      function Ms() {
        zs.current = Date.now(), ls.current = null;
        const ss = as.current;
        as.current = null, Is({
          text: Ls("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), cs.b.setSchematicThumbnail(Vs, Ys.schematicId, ss).then((() => {
          is.current && (Is({
            text: Ls("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), As.current = ss, Es("customThumbnailId", ss), Es("customThumbnailBlurhash", void 0), Es("customThumbnailVariants", void 0))
        })).catch((ss => {
          is.current && (Is({
            text: ss.errorMessageForUser ? Ls(ss.errorMessageForUser, ss.errorMessageTranslationParams) : Ls("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), ys(As.current))
        }))
      }

      function hs(ss) {
        ys(ss), as.current = ss;
        const ds = Date.now() - zs.current;
        ds >= 1e3 ? Ms() : (Is({
          text: Ls("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), ls.current || (ls.current = setTimeout((() => {
          Ms()
        }), 1e3 - ds)))
      }
      return (0, fs.useEffect)((() => {
        !1 === Fs && Ps()
      }), [Fs, Ps]), (0, us.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, us.jsxs)("div", {
          className: "SectionTitle",
          children: [Ls("thumbnail:gameThumbnail"), Zs && (0, us.jsx)("span", {
            className: ws()("ThumbnailActionMsg", `ThumbnailActionMsg--${Zs.type}`),
            children: Zs.text
          })]
        }), (0, us.jsxs)("div", {
          className: "SectionBody",
          children: [gs.length > 0 && (0, us.jsx)(ts, {
            rejectedThumbnails: gs,
            isAcknowledging: bs,
            onAcknowledge: async function() {
              Ws(!0);
              const ss = await Promise.allSettled(gs.map((ss => {
                let {
                  thumbnail: ds
                } = ss;
                return cs.b.deleteSchematicThumbnail(Vs, jj(ds))
              })));
              if (!is.current) return;
              Ws(!1);
              const ds = ss.filter((ss => "rejected" === ss.status));
              ds.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", ds), Is({
                text: Ls("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Ps()
            }
          }), (0, us.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, us.jsxs)("div", {
              className: ws()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Ts
              }),
              onClick: () => hs(null),
              children: [(0, us.jsx)(Us.b, {
                game: {
                  schematicId: Ys.schematicId,
                  imageBlurhash: Ys.imageBlurhash
                }
              }), (0, us.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Ls("general:default")
              })]
            }), Rs && (0, us.jsx)(rs.d, {}), Os.map((ss => {
              var ds;
              const xs = sj(ss);
              return (0, us.jsxs)("div", {
                className: ws()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ss.approved && Ts === ss.id,
                  ThumbnailGridItemPending: !ss.approved
                }),
                onClick: () => {
                  ss.approved && hs(ss.id)
                },
                children: [null !== xs && (0, us.jsx)("img", {
                  src: xs,
                  alt: ss.name
                }), (0, us.jsx)(Gs.Q, {
                  className: "ThumbnailDeleteButton",
                  onClick: ds => async function(ss, ds) {
                    ss.stopPropagation();
                    const xs = await Bs.NotificationProvider.showCustomPopup({
                        body: ss => (0, us.jsx)(ks, {
                          imageUrl: sj(ds),
                          thumbnailName: ds.name,
                          onClose: ds => {
                            ds && (ms.current = !0), ss()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: Ks
                      }).getResult(),
                      fs = ms.current;
                    ms.current = !1, fs && !0 === xs && (is.current && Is({
                      text: Ls("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), cs.b.deleteSchematicThumbnail(Vs, jj(ds)).then((() => {
                      is.current && (Is({
                        text: Ls("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== ds.id && As.current === ds.id && hs(null), Ps())
                    })).catch((ss => {
                      is.current && Is({
                        text: ss.errorMessageForUser ? Ls(ss.errorMessageForUser, ss.errorMessageTranslationParams) : Ls("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(ds, ss),
                  children: (0, us.jsx)(qs.e, {
                    name: "trash-can"
                  })
                }), ss.approved && (0, us.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ss.name
                }), !ss.approved && (0, us.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, us.jsx)(qs.e, {
                    name: "hourglass-clock"
                  })
                }), !ss.approved && (0, us.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ss.name, (0, us.jsx)("br", {}), Ls("thumbnail:pendingApproval")]
                })]
              }, null !== (ds = ss.id) && void 0 !== ds ? ds : ss.pendingKey)
            })), (0, us.jsxs)("div", {
              className: ws()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Ns
              }),
              onClick: () => {
                Ns && function(ss) {
                  let {
                    schematicId: ds,
                    ownedThumbnailCount: xs,
                    onThumbnailReady: fs,
                    onClose: Gs
                  } = ss;
                  Bs.NotificationProvider.showCustomPopup({
                    body: ss => (0, us.jsx)(Qs, {
                      schematicId: ds,
                      ownedThumbnailCount: xs,
                      onClose: ss,
                      onThumbnailReady: fs
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Gs,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Ys.schematicId,
                  ownedThumbnailCount: Os.length,
                  onThumbnailReady: ns,
                  onClose: Ks
                })
              },
              children: [(0, us.jsx)(qs.e, {
                name: "plus"
              }), (0, us.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Ls("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var xj = xs(2732),
      fj = xs(6785),
      Jj = xs(6790),
      Bj = xs(6833);

    function Gj(ss) {
      let {
        schematicData: ds,
        setTexturePack: xs,
        initializeTexturePack: Bs,
        publishFormEnabled: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Xs.I)(), [rs, Es] = (0, fs.useState)(null), [qs, Ns] = (0, fs.useState)(null), [Ks, Ls] = (0, fs.useState)(!1), Vs = (0, Hs.c)(), Fs = Gs && !Ks, is = ds.customTexturePackKey;

      function Os(ss) {
        var ds;
        Es(ss.metaData.id), Ns(null !== (ds = ss.metaData.fromFolderName) && void 0 !== ds ? ds : null), (ss.metaData.id !== xj.m.CUSTOM || ss.metaData.fromFolderName) && xs(ss)
      }
      return (0, fs.useEffect)((() => {
        is && (Ls(!0), (0, fj.b)(is).then((ss => {
          var ds;
          Vs.current && (ss ? (Es(ss.metaData.id), Ns(null !== (ds = ss.metaData.fromFolderName) && void 0 !== ds ? ds : null), Bs(ss)) : console.error(`No texture pack at ${is}`))
        })).catch((ss => {
          console.error("Error fetching texture pack: ", ss)
        })).finally((() => {
          Ls(!1)
        })))
      }), [is, Bs, Vs]), (0, us.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, us.jsx)("div", {
          className: "SectionTitle",
          children: Ys("customTexturePack:customTexturePack")
        }), (0, us.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, us.jsx)("div", {
            className: ws()("TexturePack", {
              Selected: null === rs && !Ks,
              Disabled: !Fs
            }),
            onClick: () => {
              Fs && (Es(null), xs(null), Ns(null))
            },
            children: (0, us.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(xj.m).map((ss => (0, us.jsx)(Jj.g, {
            id: ss,
            isSelected: ss === rs,
            setSelected: Os,
            disabled: !Fs
          }, ss)))]
        }), rs === xj.m.CUSTOM && (0, us.jsx)(Bj.c, {
          folderName: qs,
          onTexturePackUpdated: Os,
          disabled: !Fs,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Yj = xs(6862);

    function Xj(ss) {
      var ds;
      let {
        gameCategory: xs,
        setGameCategory: fs,
        disabled: Bs
      } = ss;
      const Ys = null !== (ds = (0, Ls.zb)(xs)) && void 0 !== ds ? ds : "other";
      return (0, us.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, us.jsx)(is.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Bs,
          children: (0, us.jsx)(Os.d, {
            options: Ls.nb.map((ss => ({
              value: ss,
              label: Ls.lb[ss]
            }))),
            value: Ys,
            onChange: ss => {
              ss.value !== Ys && fs(Ls.eb[ss.value][0])
            }
          })
        }), (0, us.jsx)(is.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Bs,
          children: (0, us.jsx)("div", {
            className: "GameCategoryOptions",
            children: Ls.eb[Ys].map((ss => (0, us.jsx)(Gs.Z, {
              active: ss === xs,
              onClick: () => {
                fs(ss)
              },
              children: (0, Ls.wb)(ss)
            }, ss)))
          })
        })]
      })
    }
    var rj = xs(6750);

    function Ej(ss) {
      let {
        editor: ds,
        onClose: xs
      } = ss;
      const {
        t: fs
      } = (0, Xs.I)(), {
        schematicData: Bs,
        updateSchematicData: Gs,
        publishFormEnabled: rs,
        formEnabled: Es
      } = ds;
      return (0, us.jsxs)(us.Fragment, {
        children: [(0, us.jsxs)(gs, {
          icon: "pen-to-square",
          title: fs("worldBuilder:basicsSection"),
          disabled: !Es,
          children: [(0, us.jsx)(es, {
            label: fs("general:name"),
            caption: fs("worldBuilder:schematicNameTagsHint"),
            children: (0, us.jsx)(Ys.e, {
              className: "SchematicPageName",
              defaultValue: Bs.name,
              onValueChange: ss => Gs("name", ss),
              placeholderText: fs("worldBuilder:schematicNamePlaceholder"),
              maxLength: Ns.kb
            })
          }), (0, us.jsx)(es, {
            label: fs("general:description"),
            children: (0, us.jsx)(Ys.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Bs.description,
              onValueChange: ss => Gs("description", ss),
              placeholderText: fs("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Ns.jb
            })
          }), (0, us.jsx)(Xj, {
            gameCategory: Bs.gameCategory,
            setGameCategory: ss => Gs("gameCategory", ss),
            disabled: !rs
          }), !0 === Bs.gamePublished && (0, us.jsx)(dj, {
            schematicData: Bs,
            updateSchematicData: Gs,
            publishFormEnabled: rs,
            onClose: function() {
              null === xs || void 0 === xs || xs()
            }
          }), (0, us.jsx)(rj.e, {})]
        }), (0, us.jsx)(Ss, {
          schematicData: Bs,
          updateSchematicData: Gs,
          publishFormEnabled: rs,
          formEnabled: Es
        }), !0 === Bs.gamePublished && (0, us.jsx)(gs, {
          icon: "palette",
          title: fs("worldBuilder:texturePackSection"),
          disabled: !Es,
          children: (0, us.jsx)(Gj, {
            schematicData: Bs,
            setTexturePack: ds.setTexturePack,
            initializeTexturePack: ds.initializeTexturePack,
            publishFormEnabled: rs
          })
        })]
      })
    }

    function qj(ss) {
      let {
        editor: ds
      } = ss;
      const {
        t: xs
      } = (0, Xs.I)(), {
        schematicData: fs,
        formEnabled: Bs,
        hasUnsavedChanges: Ys,
        publishSuspendedUntil: Ns
      } = ds, Ks = (0, Zs.h)(), ws = !0 === fs.gamePublished ? Ns : null, Ls = Bs && Ys && null === ws;
      return (0, us.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== ws && (0, us.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: Ks(ws)
        }), Bs && Ys && null === ws && (0, us.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, us.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), xs("worldBuilder:unsavedChanges")]
        }), (0, us.jsx)(Es.e, {
          tooltipInner: (0, us.jsx)("div", {
            className: "SaveButtonTooltip",
            children: xs(Bs && !Ys ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, us.jsxs)(Gs.e, {
            className: "SaveChangesButton",
            onClick: () => ds.saveSchematic(fs.gamePublished),
            disabled: !Ls,
            children: [(0, us.jsxs)("span", {
              className: Bs ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, us.jsx)(qs.e, {
                name: "wrench"
              }), " ", xs("worldBuilder:saveChanges")]
            }), !Bs && (0, us.jsx)(rs.d, {})]
          })
        })]
      })
    }

    function Nj(ss) {
      let {
        schematic: ds,
        onSchematicUpdate: xs,
        onClose: Bs,
        inSourceWorld: Ys,
        presetGameCategory: rs
      } = ss;
      const {
        t: Es
      } = (0, Xs.I)();

      function qs() {
        null === Bs || void 0 === Bs || Bs()
      }
      const Ns = (0, Yj.e)(ds, {
        onNavigateAway: qs,
        inSourceWorld: Ys,
        presetGameCategory: rs
      });
      return (0, fs.useEffect)((() => {
        null === xs || void 0 === xs || xs(Ns.schematicData)
      }), [Ns.schematicData, xs]), (0, us.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, us.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, us.jsx)(Gs.d, {
            onClick: qs,
            children: Es("worldBuilder:back")
          }), (0, us.jsx)(gs, {
            icon: "rocket-launch",
            title: Es("worldBuilder:actionsSection"),
            disabled: !Ns.formEnabled,
            children: (0, us.jsx)(bs.e, {
              editor: Ns
            })
          }), (0, us.jsx)(Ej, {
            editor: Ns,
            onClose: qs
          })]
        }), (0, us.jsx)(qj, {
          editor: Ns
        })]
      })
    }

    function Kj(ss) {
      let {
        schematic: ds,
        onSchematicUpdate: xs,
        onClose: fs,
        inSourceWorld: Gs,
        presetGameCategory: Ys
      } = ss;
      Bs.NotificationProvider.showCustomPopup({
        body: ss => (0, us.jsx)(Nj, {
          schematic: ds,
          onSchematicUpdate: xs,
          onClose: ss,
          inSourceWorld: Gs,
          presetGameCategory: Ys
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: fs,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6743: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => ws
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1418),
      Ys = xs(1676),
      Xs = xs(1774),
      rs = xs(1646),
      Es = xs(1787),
      qs = xs(6750),
      Ns = xs(6757),
      Ks = xs(1518);

    function ws(ss) {
      let {
        editor: ds,
        className: xs,
        publishRefusal: fs = null
      } = ss;
      const {
        t: ws
      } = (0, Gs.I)(), {
        schematicData: Ls,
        formEnabled: Vs,
        publishFormEnabled: Fs,
        publishSuspendedUntil: is
      } = ds, Os = !Vs || !Fs, ps = (0, Ns.h)();
      return (0, Ks.jsxs)("div", {
        className: Bs()("PublishButtonContainer", xs),
        children: [ds.canEditSourceWorld && (0, Ks.jsxs)(Xs.e, {
          onClick: ds.editSourceWorld,
          disabled: !Vs,
          children: [(0, Ks.jsx)(Ys.e, {
            name: "edit"
          }), " ", ws("worldBuilder:editSourceWorld")]
        }), !Ls.gamePublished && (0, Ks.jsx)(rs.e, {
          tooltipInner: (0, Ks.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== fs && void 0 !== fs ? fs : ws("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Ks.jsxs)(Xs.l, {
            onClick: () => ds.saveSchematic(!0),
            disabled: Os || null !== fs || null !== is,
            children: [(0, Ks.jsx)(Ys.e, {
              name: "rocket-launch"
            }), " ", ws("worldBuilder:publishAsGame"), " ", (0, Ks.jsx)(Ys.e, {
              name: "info-circle"
            })]
          })
        }), !0 === Ls.gamePublished && (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsx)(rs.e, {
            tooltipInner: (0, Ks.jsx)("div", {
              className: "PublishButtonTooltip",
              children: ws("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Ks.jsxs)(Xs.Q, {
              onClick: ds.unpublishSchematic,
              disabled: Os,
              children: [(0, Ks.jsx)(Ys.e, {
                name: "rocket-launch"
              }), " ", ws("worldBuilder:unpublishAsGame"), " ", (0, Ks.jsx)(Ys.e, {
                name: "info-circle"
              })]
            })
          }), (0, Ks.jsxs)(Xs.e, {
            onClick: ds.playGame,
            disabled: Os,
            children: [(0, Ks.jsx)(Ys.e, {
              name: "joystick"
            }), " ", ws("general:playGame")]
          })]
        }), !Vs && (0, Ks.jsx)(Es.d, {
          loaderType: "Secondary"
        }), !Ls.gamePublished && null !== is && (0, Ks.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: ps(is)
        }), ds.askingPublishingPolicy && (0, Ks.jsx)(qs.c, {
          onAnswer: ds.answerPublishingPolicy
        })]
      })
    }
  },
  6785: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      f: () => Gs
    });
    var fs = xs(1429),
      Bs = xs(1831);
    async function Gs(ss, ds) {
      try {
        return await Bs.b.getGame(ss, ds, !0)
      } catch (xs) {
        if ((0, Bs.f)(xs)) throw xs;
        return console.error("Failed to get game, asking again", xs), await Bs.b.getGame(ss, ds, !0)
      }
    }
    async function Ys(ss) {
      const ds = await fetch(`${fs.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ds.status || 403 === ds.status) return null;
      if (!ds.ok) throw new Error(`Failed to download the texture pack (${ds.status})`);
      return await ds.json()
    }
  },
  6757: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      f: () => rs,
      h: () => Es
    });
    var fs = xs(66),
      Bs = xs(1831),
      Gs = xs(1418),
      Ys = xs(1331);

    function Xs() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: ds
      } = (0, Ys.d)(), [xs, Gs] = (0, fs.useState)((() => ({
        loading: ss && ds.isLoggedIn(),
        eligibility: null
      })));
      if ((0, fs.useEffect)((() => {
          if (!ss || !ds.isLoggedIn()) return void Gs({
            loading: !1,
            eligibility: null
          });
          let xs = !1;
          return Bs.b.getCreatorEligibility(ds).then((ss => {
            xs || Gs({
              loading: !1,
              eligibility: ss
            })
          })).catch((ss => {
            console.warn("Failed to load creator eligibility", ss), xs || Gs({
              loading: !1,
              eligibility: null
            })
          })), () => {
            xs = !0
          }
        }), [ds, ss]), null === xs.eligibility) return xs;
      const Xs = Date.now(),
        {
          thumbnailUploadWait: rs,
          publishSuspendedUntil: Es
        } = xs.eligibility;
      return {
        loading: xs.loading,
        eligibility: {
          thumbnailUploadWait: null !== rs && rs.until > Xs ? rs : null,
          publishSuspendedUntil: null !== Es && Es > Xs ? Es : null
        }
      }
    }

    function rs() {
      const {
        t: ss,
        selectedLanguage: ds
      } = (0, Gs.I)();
      return (xs, fs) => ss(xs, {
        date: (0, Gs.e)(ds.code, xs, fs, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Es() {
      const {
        t: ss,
        selectedLanguage: ds
      } = (0, Gs.I)();
      return xs => {
        const fs = "worldBuilder:publishSuspended";
        return ss(fs, {
          date: (0, Gs.e)(ds.code, fs, xs, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6862: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => ps
    });
    var fs = xs(66),
      Bs = xs(133),
      Gs = xs(755),
      Ys = xs(724),
      Xs = xs(3420),
      rs = xs(1879),
      Es = xs(16),
      qs = xs(2367),
      Ns = xs(1831),
      Ks = xs(5995),
      ws = xs(1636),
      Ls = xs(2268),
      Vs = xs(1331),
      Fs = xs(1852),
      is = xs(6757);

    function Os(ss, ds) {
      return {
        schematicId: ss.schematicId,
        name: ss.name,
        description: ss.description,
        gamePublished: ds,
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

    function ps(ss) {
      var ds, xs;
      let {
        onNavigateAway: ps,
        inSourceWorld: us = !1,
        canManage: gs = !0,
        presetGameCategory: es = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Rs
      } = (0, Vs.d)(), Ss = (0, Fs.useNavigatePreserveSearch)(), [bs, Ws] = (0, fs.useState)({
        ...ss,
        gameCategory: null !== es && void 0 !== es ? es : ss.gameCategory
      }), [cs, Hs] = (0, fs.useState)("Enter"), [vs, Us] = (0, fs.useState)(void 0), [Ts, ys] = (0, fs.useState)(!1), Zs = (0, fs.useRef)(Os(ss, ss.gamePublished)), Cs = (0, fs.useRef)(void 0), As = "Enter" === cs, zs = null !== (ds = null === (xs = (0, is.d)(gs).eligibility) || void 0 === xs ? void 0 : xs.publishSuspendedUntil) && void 0 !== ds ? ds : null, as = Rs.playerHasRank("developer") || Rs.playerHasRank("admin") || "Enter" === cs && !1 !== bs.schematicContainsSpawnBlock, ls = void 0 !== vs && vs !== Cs.current || JSON.stringify(Os(bs, bs.gamePublished)) !== JSON.stringify(Zs.current);

      function os(ss, ds) {
        Ws((xs => ({
          ...xs,
          [ss]: ds
        })))
      }
      const ms = (0, fs.useCallback)((ss => {
        Cs.current = ss, Us(ss)
      }), []);

      function Is() {
        return (0, rs.z)((0, Gs.r)(bs.schematicId), bs)
      }

      function Qs(ss, ds) {
        Hs("Loading");
        const xs = Os(bs, ss),
          fs = vs !== Cs.current ? vs : void 0;
        Ns.b.updateSchematic(Rs, xs, fs, ds).then((ds => {
          let {
            customTexturePackKey: fs
          } = ds;
          Hs("Success"), os("customTexturePackKey", fs), Zs.current = xs, Cs.current = void 0, Us(void 0), !ss || bs.gamePublished || ps || Ls.g.showGamePublished(bs.name, Is()), setTimeout((() => {
            os("gamePublished", ss), Hs("Enter")
          }), 1e3)
        })).catch((ss => {
          if (ss instanceof Ys.e && ss.errorMessageForUser === Xs.G && void 0 === ds) return Hs("Enter"), void ys(!0);
          var xs;
          (console.error("Failed to save schematic:", ss), Hs("Error"), ss instanceof Ys.e && ss.errorMessageForUser) && ws.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ss.errorMessageForUser,
            textOpts: {
              subtitle: null !== (xs = ss.errorMessageTranslationParams) && void 0 !== xs ? xs : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            Hs("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: bs,
        updateSchematicData: os,
        setTexturePack: Us,
        initializeTexturePack: ms,
        updateState: cs,
        formEnabled: As,
        publishFormEnabled: as,
        hasUnsavedChanges: ls,
        publishSuspendedUntil: zs,
        canEditSourceWorld: !us,
        saveSchematic: Qs,
        unpublishSchematic: function() {
          ws.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ss => {
            !0 === ss && Qs(!1)
          }))
        },
        askingPublishingPolicy: Ts,
        answerPublishingPolicy: function(ss) {
          ys(!1), ss && Qs(!0, Xs.K)
        },
        editSourceWorld: function() {
          Hs("Loading"), Ks.b.getSourceWorld(bs.schematicId).then((ss => {
            qs.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Es.l)("other"), Ss((0, Bs.c)("classic", ss)), null === ps || void 0 === ps || ps()
          })).catch((ss => {
            console.error("Failed to get source world:", ss), Hs("Error"), setTimeout((() => {
              Hs("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          qs.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Ss(Is()), null === ps || void 0 === ps || ps()
        }
      }
    }
  },
  6727: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);