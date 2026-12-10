export const id = 136;
export const ids = [136];
export const modules = {
  7092: (ff, tf, If) => {
    If.d(tf, {
      c: () => Df,
      e: () => sf,
      h: () => zf
    });
    If(7095);
    var bf = If(1379),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(1651),
      Ef = (If(77), If(6115)),
      af = If(1686),
      df = If(1474);

    function sf(ff) {
      let {
        children: tf,
        label: If,
        className: ef,
        circleInfoText: Ef,
        disabled: sf,
        onLabelClick: Df
      } = ff;
      const {
        t: zf
      } = (0, bf.B)(), uf = (0, df.jsxs)("div", {
        className: Lf()("Label", {
          ClickableLabel: void 0 !== Df
        }),
        onClick: Df,
        children: [zf(If), Ef && (0, df.jsx)(af.b, {
          name: "circle-info"
        })]
      });
      return (0, df.jsxs)("div", {
        className: Lf()("LabeledInput", {
          [ef]: ef,
          DisabledLabelInput: sf
        }),
        children: [Ef && (0, df.jsx)(nf.c, {
          tooltipInner: (0, df.jsx)("div", {
            className: "LabeledInputTooltip",
            children: zf(Ef)
          }),
          children: uf
        }), !Ef && uf, tf]
      })
    }

    function Df(ff) {
      let {
        checked: tf,
        setChecked: If,
        disabled: bf = !1
      } = ff;
      return (0, df.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": bf || void 0,
        onClick: ff => {
          bf || If(!tf)
        },
        children: (0, df.jsx)(Ef.c, {
          checked: tf,
          onChange: ff => {
            If(ff.target.checked)
          },
          disabled: bf
        })
      })
    }

    function zf(ff) {
      let {
        checked: tf,
        setChecked: If,
        disabled: bf
      } = ff;
      return (0, df.jsx)("div", {
        className: Lf()("SwitchContainer", {
          SwitchContainerDisabled: bf
        }),
        onClick: () => {
          bf || If(!tf)
        },
        children: (0, df.jsx)(Ef.c, {
          className: "SwitchCheckbox",
          checked: tf,
          onChange: ff => {
            If(ff.target.checked)
          },
          disabled: !!bf
        })
      })
    }
  },
  7100: (ff, tf, If) => {
    If.d(tf, {
      c: () => df
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(6368),
      nf = If(1379),
      Ef = If(1474);
    const af = [...Lf.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function df(ff) {
      const {
        disabled: tf,
        hideWrapper: If
      } = ff, {
        t: bf
      } = (0, nf.B)(), df = ff.advancedMode ? af.map((tf => [tf, ff.callbacks[tf]])) : Lf.h.map((tf => [tf, ff.callbacks[tf]])), Df = (0, Ef.jsx)("div", {
        className: ef()("PluginsGrid", {
          SectionBody: !If
        }),
        children: df.map((ff => {
          let [If, bf] = ff;
          return (0, Ef.jsx)(sf, {
            plugin: If,
            callbacks: bf,
            disabled: tf
          }, If)
        }))
      });
      return If ? Df : (0, Ef.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Ef.jsx)("div", {
          className: "SectionTitle",
          children: bf("worldBuilder:pluginsSection")
        }), Df]
      })
    }

    function sf(ff) {
      let {
        plugin: tf,
        callbacks: {
          isEnabled: If,
          XT: bf
        },
        disabled: Lf
      } = ff;
      const {
        t: af
      } = (0, nf.B)(), df = If();
      return (0, Ef.jsxs)("div", {
        className: ef()("PluginCard", {
          PluginCardEnabled: df,
          PluginCardDisabledForm: Lf
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Lf || void 0,
        onClick: () => {
          Lf || bf(!df)
        },
        children: [(0, Ef.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Ef.jsx)("img", {
            src: `/textures/games/classic/customGames/${tf}.png`,
            alt: tf
          })
        }), (0, Ef.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Ef.jsx)("div", {
            className: "PluginCardTitle",
            children: af(Df[tf])
          }), (0, Ef.jsx)("div", {
            className: "PluginCardDescription",
            children: af(zf[tf])
          })]
        }), (0, Ef.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: af(df ? "general:on" : "general:off")
        })]
      })
    }
    const Df = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      zf = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7116: (ff, tf, If) => {
    If.d(tf, {
      e: () => df
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1379),
      nf = If(1686),
      Ef = If(1474);

    function af(ff) {
      let {
        textKey: tf,
        allowed: If
      } = ff;
      const {
        t: bf
      } = (0, Lf.B)();
      return (0, Ef.jsxs)("li", {
        className: ef()("PolicyListItem", If ? "Allowed" : "NotAllowed"),
        children: [(0, Ef.jsx)(nf.b, {
          name: If ? "check" : "x"
        }), (0, Ef.jsx)("span", {
          children: bf(tf)
        })]
      })
    }

    function df(ff) {
      let {
        allowed: tf,
        notAllowed: If
      } = ff;
      return (0, Ef.jsxs)("ul", {
        className: "PolicyList",
        children: [tf.map((ff => (0, Ef.jsx)(af, {
          textKey: ff,
          allowed: !0
        }, ff))), If.map((ff => (0, Ef.jsx)(af, {
          textKey: ff,
          allowed: !1
        }, ff)))]
      })
    }
  },
  7111: (ff, tf, If) => {
    If.d(tf, {
      b: () => rf,
      e: () => Tf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(88),
      Ef = If(3673),
      af = If(1379),
      df = If(7092),
      sf = If(1686),
      Df = If(1645),
      zf = If(1768),
      uf = If(6326),
      Xf = If(7116),
      of = If(1474);

    function Cf(ff) {
      return (0, nf.createPortal)((0, of.jsx)(Df.d, {
        ...ff
      }), document.body)
    }
    const wf = Ef.G.map((ff => `worldBuilder:publishingPolicy_${ff}`)),
      Uf = Object.keys(Ef.H).map((ff => `worldBuilder:publishingPolicy_${ff}`));

    function Jf(ff) {
      let {
        onScrolledToEnd: tf
      } = ff;
      const If = (0, bf.useRef)(null),
        {
          after: ef
        } = (0, uf.i)(If, "y");
      return (0, bf.useEffect)((() => {
        ef || null === tf || void 0 === tf || tf()
      }), [ef, tf]), (0, of.jsx)("div", {
        ref: If,
        className: Lf()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: ef
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, of.jsx)(Xf.e, {
          allowed: wf,
          notAllowed: Uf
        })
      })
    }

    function rf(ff) {
      let {
        onAnswer: tf
      } = ff;
      const [If, ef] = (0, bf.useState)(!1), [Lf, nf] = (0, bf.useState)(!1), Ef = (0, bf.useCallback)((() => {
        nf(!0)
      }), []);
      return (0, of.jsx)(Cf, {
        close: () => {
          tf(!1)
        },
        disableExitButton: !0,
        body: (0, of.jsxs)(Df.j, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !If,
            onClick: () => {
              tf(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              tf(!1)
            }
          },
          children: [(0, of.jsx)(Jf, {
            onScrolledToEnd: Ef
          }), (0, of.jsx)(df.e, {
            className: "PublishingPolicyAgree",
            label: Lf ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !Lf,
            onLabelClick: () => {
              ef(!If)
            },
            children: (0, of.jsx)(df.c, {
              checked: If,
              setChecked: ef,
              disabled: !Lf
            })
          })]
        })
      })
    }

    function Tf() {
      const {
        t: ff
      } = (0, af.B)(), [tf, If] = (0, bf.useState)(!1);
      return (0, of.jsxs)(of.Fragment, {
        children: [(0, of.jsxs)(zf.db, {
          className: "PublishingPolicyLink",
          onClick: () => {
            If(!0)
          },
          children: [(0, of.jsx)(sf.b, {
            name: "shield-halved"
          }), " ", ff("worldBuilder:publishingPolicy")]
        }), tf && (0, of.jsx)(Cf, {
          close: () => {
            If(!1)
          },
          body: (0, of.jsx)(Df.j, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, of.jsx)(Jf, {})
          })
        })]
      })
    }
  },
  7090: (ff, tf, If) => {
    If.d(tf, {
      j: () => ut,
      d: () => zt,
      f: () => Dt,
      n: () => Xt
    });
    var bf = If(77),
      ef = If(1641),
      Lf = If(1768),
      nf = If(2061),
      Ef = If(1379),
      af = If(1776),
      df = If(1651),
      sf = If(1686),
      Df = If(429),
      zf = If(1293),
      uf = If.n(zf),
      Xf = If(440),
      of = If(6368),
      Cf = If(755),
      wf = If(7092),
      Uf = If(5414),
      Jf = If(7100),
      rf = If(1474);

    function Tf(ff) {
      let {
        icon: tf,
        title: If,
        disabled: bf,
        children: ef
      } = ff;
      return (0, rf.jsxs)("div", {
        className: uf()("ManageCard", {
          ManageCardDisabled: bf
        }),
        children: [(0, rf.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, rf.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, rf.jsx)(sf.b, {
              name: tf
            })
          }), (0, rf.jsx)("div", {
            children: (0, rf.jsx)("h2", {
              className: "ManageCardTitle",
              children: If
            })
          })]
        }), (0, rf.jsxs)("div", {
          className: "ManageCardBody",
          children: [ef, bf && (0, rf.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Of(ff) {
      let {
        label: tf,
        caption: If,
        children: bf
      } = ff;
      return (0, rf.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, rf.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: tf
        }), bf, If && (0, rf.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: If
        })]
      })
    }

    function kf(ff) {
      let {
        label: tf,
        caption: If,
        disabled: bf,
        children: ef
      } = ff;
      return (0, rf.jsxs)("div", {
        className: uf()("ManageField", {
          ManageFieldDisabled: bf
        }),
        children: [(0, rf.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, rf.jsx)("div", {
            className: "ManageFieldLabel",
            children: tf
          }), (0, rf.jsx)("div", {
            className: "ManageFieldCaption",
            children: If
          })]
        }), (0, rf.jsx)("div", {
          className: "ManageFieldControl",
          children: ef
        })]
      })
    }

    function Kf(ff) {
      var tf, If;
      let {
        schematicData: bf,
        updateSchematicData: ef,
        publishFormEnabled: Lf,
        formEnabled: nf
      } = ff;
      const {
        t: af
      } = (0, Ef.B)(), df = !Lf, sf = {
        tpRequests: {
          isEnabled: () => !bf.disableTpRequests,
          XT: ff => ef("disableTpRequests", !ff)
        },
        spawnProtection: {
          isEnabled: () => !bf.disableSpawnProtection,
          XT: ff => ef("disableSpawnProtection", !ff)
        },
        spawnReset: {
          isEnabled: () => !!bf.enableSpawnReset,
          XT: ff => ef("enableSpawnReset", ff)
        },
        smpMarketplace: {
          isEnabled: () => !!bf.enableSmpMarketplace,
          XT: ff => ef("enableSmpMarketplace", ff)
        },
        survivalGuns: {
          isEnabled: () => !!bf.enableSurvivalGuns,
          XT: ff => ef("enableSurvivalGuns", ff)
        },
        fallDamage: {
          isEnabled: () => !bf.disableFallDamage,
          XT: ff => ef("disableFallDamage", !ff)
        },
        dayNight: {
          isEnabled: () => !!bf.enableDayNight,
          XT: ff => ef("enableDayNight", ff)
        }
      };
      return (0, rf.jsxs)(rf.Fragment, {
        children: [!1 === bf.schematicContainsSpawnBlock && (0, rf.jsx)("div", {
          className: "ManageWarningBanner",
          children: af("worldBuilder:mustContainSpawnBlock")
        }), (0, rf.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, rf.jsxs)(Tf, {
            icon: "globe",
            title: af("worldBuilder:worldRulesSection"),
            disabled: !nf,
            children: [(0, rf.jsx)(kf, {
              label: af("classic:defaultGamemode"),
              caption: af("classic:defaultGamemodeDescription"),
              disabled: df,
              children: (0, rf.jsx)(Uf.d, {
                controlClassName: "ManageDropdown",
                options: of.B.map((ff => ({
                  value: ff,
                  label: Xf.t[ff]
                }))),
                value: bf.defaultGamemode,
                onChange: ff => ef("defaultGamemode", ff.value)
              })
            }), (0, rf.jsx)(kf, {
              label: af("classic:voidDeathHeight"),
              caption: af("classic:voidDeathHeightDescription"),
              disabled: df,
              children: (0, rf.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, rf.jsx)("input", {
                  type: "number",
                  max: Cf.C,
                  value: null !== (tf = bf.voidDeathHeight) && void 0 !== tf ? tf : "",
                  onChange: ff => {
                    const tf = parseInt(ff.target.value);
                    ef("voidDeathHeight", tf)
                  }
                }), (0, rf.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: af("worldBuilder:blocksUnit")
                })]
              })
            }), (0, rf.jsx)(kf, {
              label: af("classic:worldBorder"),
              caption: af("classic:worldBorderDescription"),
              disabled: df,
              children: (0, rf.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, rf.jsx)("input", {
                  type: "number",
                  min: Cf.L,
                  max: Cf.G,
                  placeholder: af("worldBuilder:noWorldBorderLimit"),
                  value: null !== (If = bf.worldBorder) && void 0 !== If ? If : "",
                  onChange: ff => {
                    const tf = parseInt(ff.target.value);
                    ef("worldBorder", isNaN(tf) ? null : tf)
                  }
                }), (0, rf.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: af("worldBuilder:blocksUnit")
                })]
              })
            }), (0, rf.jsx)(kf, {
              label: af("classic:disableMobs"),
              caption: af("classic:disableMobsDescription"),
              disabled: df,
              children: (0, rf.jsx)(wf.h, {
                checked: bf.disableMobs,
                setChecked: ff => ef("disableMobs", ff),
                disabled: df
              })
            })]
          }), (0, rf.jsxs)(Tf, {
            icon: "user-group",
            title: af("worldBuilder:playerAndLobbySection"),
            disabled: !nf,
            children: [(0, rf.jsx)(kf, {
              label: af("classic:disableKeepInventory"),
              caption: af("classic:disableKeepInventoryDescription"),
              disabled: df,
              children: (0, rf.jsx)(wf.h, {
                checked: bf.disableKeepInventory,
                setChecked: ff => ef("disableKeepInventory", ff),
                disabled: df
              })
            }), (0, rf.jsx)(kf, {
              label: af("classic:persistInventory"),
              caption: af("classic:persistInventoryDescription"),
              disabled: df,
              children: (0, rf.jsx)(Uf.d, {
                controlClassName: "ManageDropdown",
                options: of.l.map((ff => ({
                  value: ff,
                  label: Xf.j[ff]
                }))),
                value: bf.persistInventory,
                onChange: ff => ef("persistInventory", ff.value)
              })
            }), (0, rf.jsx)(kf, {
              label: af("classic:persistWorld"),
              caption: af("classic:persistWorldDescription"),
              disabled: df,
              children: (0, rf.jsx)(wf.h, {
                checked: bf.persistWorld,
                setChecked: ff => ef("persistWorld", ff),
                disabled: df
              })
            }), (0, rf.jsx)(kf, {
              label: af("classic:disableLobbySpawn"),
              caption: af("classic:disableLobbySpawnDescription"),
              disabled: df,
              children: (0, rf.jsx)(wf.h, {
                checked: bf.disableLobbySpawn,
                setChecked: ff => ef("disableLobbySpawn", ff),
                disabled: df
              })
            }), (0, rf.jsx)(kf, {
              label: af("classic:hideLobbyCode"),
              caption: af("classic:hideLobbyCodeDescription"),
              disabled: df,
              children: (0, rf.jsx)(wf.h, {
                checked: bf.hideLobbyCode,
                setChecked: ff => ef("hideLobbyCode", ff),
                disabled: df
              })
            })]
          })]
        }), (0, rf.jsx)(Tf, {
          icon: "layer-group",
          title: af("worldBuilder:pluginsSection"),
          disabled: !nf,
          children: (0, rf.jsx)(Jf.c, {
            callbacks: sf,
            disabled: df,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var lf = If(7106),
      Bf = If(1928),
      Qf = If(1827),
      Yf = If(2728),
      Af = If(1299),
      Sf = If(7069),
      Vf = If(7134),
      jf = If(1773),
      Rf = If(7125),
      Pf = If(7116);
    const yf = 50,
      mf = .3;
    async function hf(ff) {
      const tf = await
      function(ff) {
        return new Promise(((tf, If) => {
          const bf = new FileReader;
          bf.onload = () => tf(bf.result), bf.onerror = If, bf.readAsDataURL(ff)
        }))
      }(ff), If = await
      function(ff) {
        return new Promise(((tf, If) => {
          const bf = new Image;
          bf.onload = () => tf(bf), bf.onerror = () => If(new Error("Failed to load image")), bf.src = ff
        }))
      }(tf);
      if (If.naturalHeight > If.naturalWidth) throw new vf;
      const bf = 1024 * yf,
        {
          dataUrl: ef,
          finalQuality: Lf
        } = function(ff, tf) {
          const If = document.createElement("canvas");
          If.width = ff.naturalWidth, If.height = ff.naturalHeight, If.getContext("2d").drawImage(ff, 0, 0);
          let bf = .92,
            ef = If.toDataURL("image/jpeg", bf);
          for (; .75 * ef.length > tf && bf > .05;) bf -= .05, ef = If.toDataURL("image/jpeg", bf);
          return {
            dataUrl: ef,
            finalQuality: bf
          }
        }(If, bf);
      if (Math.ceil(.75 * ef.length) > bf) throw new Nf;
      return {
        base64Jpg: ef,
        heavilyCompressed: Lf < mf
      }
    }
    class vf extends Error {}
    class Nf extends Error {}

    function Gf(ff) {
      var tf;
      let {
        schematicId: If,
        hasReadUploadPolicy: ef,
        onPolicyValidationError: af,
        onThumbnailReady: df
      } = ff;
      const {
        t: zf
      } = (0, Ef.B)(), [Xf, of] = (0, bf.useState)(null), [Cf, wf] = (0, bf.useState)(""), [Uf, Jf] = (0, bf.useState)(""), [Tf, Of] = (0, bf.useState)(!0), [kf, Kf] = (0, bf.useState)(!1), lf = (0, bf.useRef)(!1), [Bf, Qf] = (0, bf.useState)(null), [Yf, Af] = (0, bf.useState)(!1), [Sf, jf] = (0, bf.useState)(!1), Rf = (0, bf.useRef)(0), {
        getRootProps: Pf,
        getInputProps: yf,
        isDragActive: mf
      } = (0, Vf.b)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async ff => {
          if (0 === ff.length) return;
          const tf = ff[0],
            If = ++Rf.current;
          Qf(null), Af(!1), of(null), wf(tf.name);
          try {
            const ff = await hf(tf);
            if (If !== Rf.current) return;
            of(ff), Af(ff.heavilyCompressed)
          } catch (bf) {
            if (If !== Rf.current) return;
            Qf(zf(bf instanceof vf ? "thumbnail:portraitImagesNotAllowed" : bf instanceof Nf ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), Gf = Cf.length <= 30 ? Cf : `${Cf.slice(0,27)}...`, Zf = null !== (tf = null === Xf || void 0 === Xf ? void 0 : Xf.base64Jpg) && void 0 !== tf ? tf : null, xf = Uf.trim(), Mf = xf.length >= Df.i && xf.length <= Df.e, Wf = Sf && !Xf && !Bf, qf = Sf && !Mf;
      return (0, rf.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, rf.jsxs)("div", {
          ...Pf({
            className: uf()("ThumbnailUploadDropzone", {
              ActiveDrag: mf,
              ValidationError: Wf
            })
          }),
          children: [(0, rf.jsx)("input", {
            ...yf()
          }), !mf && Zf ? (0, rf.jsxs)(rf.Fragment, {
            children: [(0, rf.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, rf.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, rf.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, rf.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, rf.jsx)("img", {
                    src: Zf,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, rf.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, rf.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, rf.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, rf.jsx)("img", {
                    src: Zf,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, rf.jsxs)("div", {
              children: [(0, rf.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Gf
              }), (0, rf.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: zf("thumbnail:preview")
              })]
            })]
          }) : (0, rf.jsxs)(rf.Fragment, {
            children: [(0, rf.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, rf.jsx)(sf.b, {
                name: "image"
              })
            }), (0, rf.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: zf("thumbnail:dragImageHere")
            })]
          })]
        }), Wf && (0, rf.jsx)("div", {
          className: "ThumbnailUploadError",
          children: zf("thumbnail:imageRequired")
        }), (0, rf.jsx)(nf.d, {
          className: uf()("ThumbnailUploadNameInput", {
            ValidationError: qf
          }),
          placeholderText: zf("thumbnail:thumbnailName"),
          defaultValue: Uf,
          onValueChange: ff => {
            Jf(ff)
          },
          maxLength: Df.e
        }), qf && (0, rf.jsx)("div", {
          className: "ThumbnailUploadError",
          children: zf("thumbnail:nameRequired", {
            min: Df.i,
            max: Df.e
          })
        }), (0, rf.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, rf.jsx)("input", {
            type: "checkbox",
            checked: Tf,
            onChange: ff => {
              Of(ff.target.checked)
            }
          }), zf("thumbnail:setAsThumbnailOnceApproved")]
        }), Yf && (0, rf.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: zf("thumbnail:heavyCompressionWarning")
        }), Bf && (0, rf.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Bf
        }), (0, rf.jsx)(Lf.q, {
          disabled: kf,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (jf(!0), !lf.current && Xf && Mf && ef) {
              lf.current = !0, Kf(!0), Qf(null);
              try {
                await df(Xf.base64Jpg, xf, Tf ? If : null)
              } catch (ff) {
                Qf(ff.errorMessageForUser ? zf(ff.errorMessageForUser, ff.errorMessageTranslationParams) : zf("thumbnail:failedToUploadImage"))
              } finally {
                lf.current = !1, Kf(!1)
              }
            } else ef || af()
          },
          children: zf(kf ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Zf = 2e3;

    function xf(ff) {
      let {
        schematicId: tf,
        ownedThumbnailCount: If,
        onClose: ef,
        onThumbnailReady: Lf
      } = ff;
      const {
        t: nf
      } = (0, Ef.B)(), {
        userContext: df
      } = (0, Af.c)(), [zf, Xf] = (0, bf.useState)(!1), [of, Cf] = (0, bf.useState)(!1), [wf, Uf] = (0, bf.useState)(!1), Jf = (0, bf.useRef)(), {
        loading: Tf,
        eligibility: Of
      } = (0, Rf.b)(), kf = (0, Rf.c)();
      (0, bf.useEffect)((() => () => {
        clearTimeout(Jf.current)
      }), []);
      const Kf = [];
      df.isLoggedIn() || Kf.push(nf("thumbnail:mustBeLoggedInToUpload")), If >= Df.I && Kf.push(nf("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Df.I
      }));
      const lf = null === Of || void 0 === Of ? void 0 : Of.thumbnailUploadWait;
      if (lf && Kf.push(kf("accountAge" === lf.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", lf.until)), !zf && Kf.length > 0) return (0, rf.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, rf.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: nf("thumbnail:cannotUploadThumbnail")
        }), Kf.map((ff => (0, rf.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, rf.jsx)(sf.b, {
            name: "triangle-exclamation"
          }), (0, rf.jsx)("span", {
            children: ff
          })]
        }, ff)))]
      });
      if (Tf) return (0, rf.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, rf.jsx)(af.d, {})
      });
      return (0, rf.jsxs)("div", {
        className: uf()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: zf
        }),
        children: [zf && (0, rf.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, rf.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, rf.jsx)(sf.b, {
              name: "check"
            }), (0, rf.jsx)(jf.e, {})]
          }), (0, rf.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: nf("thumbnail:thumbnailUploaded")
          })]
        }), (0, rf.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: nf("thumbnail:uploadThumbnail")
        }), (0, rf.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, rf.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, rf.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: nf("thumbnail:chooseImage", {
                maxSizeKb: yf
              })
            }), (0, rf.jsx)(Gf, {
              schematicId: tf,
              hasReadUploadPolicy: of,
              onPolicyValidationError: () => {
                Uf(!0)
              },
              onThumbnailReady: async (ff, tf, If) => {
                await Lf(ff, tf, If), Xf(!0), Jf.current = setTimeout(ef, Zf)
              }
            })]
          }), (0, rf.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, rf.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: nf("thumbnail:uploadPolicy")
            }), (0, rf.jsx)(Pf.e, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, rf.jsxs)("label", {
              className: uf()("ThumbnailUploadCheckbox Policy", {
                ValidationError: wf && !of
              }),
              children: [(0, rf.jsx)("input", {
                type: "checkbox",
                checked: of,
                onChange: ff => {
                  Cf(ff.target.checked)
                }
              }), nf("thumbnail:agreeToUploadPolicy")]
            }), wf && !of && (0, rf.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: nf("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function Mf(ff) {
      let {
        imageUrl: tf,
        thumbnailName: If,
        onClose: bf
      } = ff;
      const {
        t: ef
      } = (0, Ef.B)();
      return (0, rf.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, rf.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: ef("thumbnail:deleteThumbnail")
        }), (0, rf.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== tf && (0, rf.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: tf,
            alt: If
          }), (0, rf.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: If
          })]
        }), (0, rf.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: ef("thumbnail:deleteThumbnailConfirmation")
        }), (0, rf.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, rf.jsxs)(Lf.V, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => bf(!0),
            children: [(0, rf.jsx)(sf.b, {
              name: "trash-can"
            }), " ", ef("general:delete")]
          }), (0, rf.jsx)(Lf.k, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => bf(!1),
            children: ef("general:cancel")
          })]
        })]
      })
    }
    var Wf = If(125);
    const qf = ["thumbnail:policyFollowGuidelines"],
      gf = {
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
          policyRows: qf,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: qf,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: qf,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function pf(ff) {
      let {
        rejectedThumbnails: tf,
        isAcknowledging: If,
        onAcknowledge: bf
      } = ff;
      const {
        t: ef
      } = (0, Ef.B)();
      return (0, rf.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, rf.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: ef("thumbnail:rejectedByModerators")
        }), tf.map((ff => (0, rf.jsx)(Ff, {
          rejected: ff
        }, ff.thumbnail.id))), (0, rf.jsx)(Lf.q, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: bf,
          disabled: If,
          children: If ? (0, rf.jsx)(af.d, {}) : ef("thumbnail:gotIt")
        })]
      })
    }

    function Ff(ff) {
      var tf;
      let {
        rejected: {
          thumbnail: If,
          rejection: bf
        }
      } = ff;
      const {
        t: ef
      } = (0, Ef.B)(), Lf = null !== (tf = (0, Wf.c)(gf, bf.policyId)) && void 0 !== tf ? tf : gf["custom-game-bad-thumbnail"], nf = new Date(bf.at).toLocaleDateString();
      return (0, rf.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, rf.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== If.preview && (0, rf.jsx)("img", {
            src: If.preview,
            alt: If.name
          }), null === If.preview && (0, rf.jsx)(sf.b, {
            name: "image-slash"
          })]
        }), (0, rf.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, rf.jsx)("div", {
            className: "RejectedThumbnailName",
            children: If.name
          }), (0, rf.jsx)("div", {
            children: null !== bf.gameName ? ef("thumbnail:rejectedGameAndDate", {
              game: bf.gameName,
              date: nf
            }) : nf
          }), null !== bf.reason && (0, rf.jsx)("div", {
            children: ef("creatorModeration:moderatorNote", {
              reason: bf.reason
            })
          }), Lf.policyRows.length > 0 && (0, rf.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Lf.policyRows.map((ff => (0, rf.jsxs)("li", {
              children: [(0, rf.jsx)(sf.b, {
                name: "x"
              }), (0, rf.jsx)("span", {
                children: ef(ff)
              })]
            }, ff)))
          }), (0, rf.jsxs)("div", {
            children: [null !== Lf.example && null === bf.reason && `${ef(Lf.example)} `, ef(Lf.fix)]
          })]
        })]
      })
    }
    var Hf = If(1387);

    function ft(ff) {
      return null !== ff.preview ? ff.preview : ff.approved ? `${Hf.clientSideServerUrls.s3Url}/${(0,Bf.g)(ff.id)}` : null
    }

    function tt(ff) {
      return null !== ff.pendingKey ? {
        pendingKey: ff.pendingKey
      } : {
        thumbnailId: ff.id
      }
    }

    function It(ff) {
      var tf, If;
      let {
        schematicData: nf,
        updateSchematicData: df,
        publishFormEnabled: Df,
        onClose: zf
      } = ff;
      const {
        t: Xf
      } = (0, Ef.B)(), {
        userContext: of,
        isUserContextUpdating: Cf
      } = (0, Af.c)(), wf = (0, Yf.b)(), [Uf, Jf] = (0, bf.useState)([]), [Tf, Of] = (0, bf.useState)([]), [kf, Kf] = (0, bf.useState)(!0), [lf, Bf] = (0, bf.useState)(!1), [Vf, jf] = (0, bf.useState)(null !== (tf = nf.customThumbnailId) && void 0 !== tf ? tf : null), [Rf, Pf] = (0, bf.useState)(null), yf = (0, bf.useRef)(null !== (If = nf.customThumbnailId) && void 0 !== If ? If : null), mf = (0, bf.useRef)(0), hf = (0, bf.useRef)(null), vf = (0, bf.useRef)(null), Nf = (0, bf.useRef)(null), Gf = (0, bf.useRef)(!1);

      function Zf(ff, tf) {
        Nf.current && (clearTimeout(Nf.current), Nf.current = null), Pf(ff), null !== ff && tf && (Nf.current = setTimeout((() => {
          Pf(null), Nf.current = null
        }), 5e3))
      }(0, bf.useEffect)((() => () => {
        clearTimeout(vf.current), clearTimeout(Nf.current)
      }), []);
      const Wf = (0, bf.useCallback)((() => {
        Kf(!0), Qf.d.getOwnedThumbnails(of).then((ff => {
          const tf = [],
            If = [];
          for (const bf of ff.thumbnails) bf.rejection ? tf.push({
            thumbnail: bf,
            rejection: bf.rejection
          }) : If.push(bf);
          tf.sort(((ff, tf) => tf.rejection.at - ff.rejection.at)), If.sort(((ff, tf) => {
            const If = ff.approved ? 1 : 0,
              bf = (tf.approved ? 1 : 0) - If;
            return 0 !== bf ? bf : tf.lastUpdatedAt - ff.lastUpdatedAt
          })), Of(tf), Jf(If)
        })).catch((ff => {
          console.error("Failed to fetch thumbnails:", ff)
        })).finally((() => {
          Kf(!1)
        }))
      }), [of]);
      async function qf(ff, tf, If) {
        return Qf.d.uploadSchematicThumbnail(of, ff, tf, If).then((() => {
          Zf({
            text: Xf("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Wf()
        }))
      }

      function gf() {
        mf.current = Date.now(), vf.current = null;
        const ff = hf.current;
        hf.current = null, Zf({
          text: Xf("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Qf.d.setSchematicThumbnail(of, nf.schematicId, ff).then((() => {
          wf.current && (Zf({
            text: Xf("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), yf.current = ff, df("customThumbnailId", ff), df("customThumbnailBlurhash", void 0), df("customThumbnailVariants", void 0))
        })).catch((ff => {
          wf.current && (Zf({
            text: ff.errorMessageForUser ? Xf(ff.errorMessageForUser, ff.errorMessageTranslationParams) : Xf("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), jf(yf.current))
        }))
      }

      function Ff(ff) {
        jf(ff), hf.current = ff;
        const tf = Date.now() - mf.current;
        tf >= 1e3 ? gf() : (Zf({
          text: Xf("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), vf.current || (vf.current = setTimeout((() => {
          gf()
        }), 1e3 - tf)))
      }
      return (0, bf.useEffect)((() => {
        !1 === Cf && Wf()
      }), [Cf, Wf]), (0, rf.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, rf.jsxs)("div", {
          className: "SectionTitle",
          children: [Xf("thumbnail:gameThumbnail"), Rf && (0, rf.jsx)("span", {
            className: uf()("ThumbnailActionMsg", `ThumbnailActionMsg--${Rf.type}`),
            children: Rf.text
          })]
        }), (0, rf.jsxs)("div", {
          className: "SectionBody",
          children: [Tf.length > 0 && (0, rf.jsx)(pf, {
            rejectedThumbnails: Tf,
            isAcknowledging: lf,
            onAcknowledge: async function() {
              Bf(!0);
              const ff = await Promise.allSettled(Tf.map((ff => {
                let {
                  thumbnail: tf
                } = ff;
                return Qf.d.deleteSchematicThumbnail(of, tt(tf))
              })));
              if (!wf.current) return;
              Bf(!1);
              const tf = ff.filter((ff => "rejected" === ff.status));
              tf.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", tf), Zf({
                text: Xf("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Wf()
            }
          }), (0, rf.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, rf.jsxs)("div", {
              className: uf()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Vf
              }),
              onClick: () => Ff(null),
              children: [(0, rf.jsx)(Sf.e, {
                game: {
                  schematicId: nf.schematicId,
                  imageBlurhash: nf.imageBlurhash
                }
              }), (0, rf.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Xf("general:default")
              })]
            }), kf && (0, rf.jsx)(af.d, {}), Uf.map((ff => {
              var tf;
              const If = ft(ff);
              return (0, rf.jsxs)("div", {
                className: uf()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ff.approved && Vf === ff.id,
                  ThumbnailGridItemPending: !ff.approved
                }),
                onClick: () => {
                  ff.approved && Ff(ff.id)
                },
                children: [null !== If && (0, rf.jsx)("img", {
                  src: If,
                  alt: ff.name
                }), (0, rf.jsx)(Lf.V, {
                  className: "ThumbnailDeleteButton",
                  onClick: tf => async function(ff, tf) {
                    ff.stopPropagation();
                    const If = await ef.NotificationProvider.showCustomPopup({
                        body: ff => (0, rf.jsx)(Mf, {
                          imageUrl: ft(tf),
                          thumbnailName: tf.name,
                          onClose: tf => {
                            tf && (Gf.current = !0), ff()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: zf
                      }).getResult(),
                      bf = Gf.current;
                    Gf.current = !1, bf && !0 === If && (wf.current && Zf({
                      text: Xf("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Qf.d.deleteSchematicThumbnail(of, tt(tf)).then((() => {
                      wf.current && (Zf({
                        text: Xf("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== tf.id && yf.current === tf.id && Ff(null), Wf())
                    })).catch((ff => {
                      wf.current && Zf({
                        text: ff.errorMessageForUser ? Xf(ff.errorMessageForUser, ff.errorMessageTranslationParams) : Xf("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(tf, ff),
                  children: (0, rf.jsx)(sf.b, {
                    name: "trash-can"
                  })
                }), ff.approved && (0, rf.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ff.name
                }), !ff.approved && (0, rf.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, rf.jsx)(sf.b, {
                    name: "hourglass-clock"
                  })
                }), !ff.approved && (0, rf.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ff.name, (0, rf.jsx)("br", {}), Xf("thumbnail:pendingApproval")]
                })]
              }, null !== (tf = ff.id) && void 0 !== tf ? tf : ff.pendingKey)
            })), (0, rf.jsxs)("div", {
              className: uf()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Df
              }),
              onClick: () => {
                Df && function(ff) {
                  let {
                    schematicId: tf,
                    ownedThumbnailCount: If,
                    onThumbnailReady: bf,
                    onClose: Lf
                  } = ff;
                  ef.NotificationProvider.showCustomPopup({
                    body: ff => (0, rf.jsx)(xf, {
                      schematicId: tf,
                      ownedThumbnailCount: If,
                      onClose: ff,
                      onThumbnailReady: bf
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Lf,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: nf.schematicId,
                  ownedThumbnailCount: Uf.length,
                  onThumbnailReady: qf,
                  onClose: zf
                })
              },
              children: [(0, rf.jsx)(sf.b, {
                name: "plus"
              }), (0, rf.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Xf("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var bt = If(2759),
      et = If(7162),
      Lt = If(7167),
      nt = If(7175);

    function Et(ff) {
      let {
        schematicData: tf,
        setTexturePack: If,
        initializeTexturePack: ef,
        publishFormEnabled: Lf
      } = ff;
      const {
        t: nf
      } = (0, Ef.B)(), [af, df] = (0, bf.useState)(null), [sf, Df] = (0, bf.useState)(null), [zf, Xf] = (0, bf.useState)(!1), of = (0, Yf.b)(), Cf = Lf && !zf, wf = tf.customTexturePackKey;

      function Uf(ff) {
        var tf;
        df(ff.metaData.id), Df(null !== (tf = ff.metaData.fromFolderName) && void 0 !== tf ? tf : null), (ff.metaData.id !== bt.m.CUSTOM || ff.metaData.fromFolderName) && If(ff)
      }
      return (0, bf.useEffect)((() => {
        wf && (Xf(!0), (0, et.d)(wf).then((ff => {
          var tf;
          of.current && (ff ? (df(ff.metaData.id), Df(null !== (tf = ff.metaData.fromFolderName) && void 0 !== tf ? tf : null), ef(ff)) : console.error(`No texture pack at ${wf}`))
        })).catch((ff => {
          console.error("Error fetching texture pack: ", ff)
        })).finally((() => {
          Xf(!1)
        })))
      }), [wf, ef, of]), (0, rf.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, rf.jsx)("div", {
          className: "SectionTitle",
          children: nf("customTexturePack:customTexturePack")
        }), (0, rf.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, rf.jsx)("div", {
            className: uf()("TexturePack", {
              Selected: null === af && !zf,
              Disabled: !Cf
            }),
            onClick: () => {
              Cf && (df(null), If(null), Df(null))
            },
            children: (0, rf.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(bt.m).map((ff => (0, rf.jsx)(Lt.f, {
            id: ff,
            isSelected: ff === af,
            setSelected: Uf,
            disabled: !Cf
          }, ff)))]
        }), af === bt.m.CUSTOM && (0, rf.jsx)(nt.b, {
          folderName: sf,
          onTexturePackUpdated: Uf,
          disabled: !Cf,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var dt = If(7197);

    function ct(ff) {
      var tf;
      let {
        gameCategory: If,
        setGameCategory: bf,
        disabled: ef
      } = ff;
      const nf = null !== (tf = (0, Xf.rb)(If)) && void 0 !== tf ? tf : "other";
      return (0, rf.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, rf.jsx)(wf.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: ef,
          children: (0, rf.jsx)(Uf.d, {
            options: Xf.jb.map((ff => ({
              value: ff,
              label: Xf.gb[ff]
            }))),
            value: nf,
            onChange: ff => {
              ff.value !== nf && bf(Xf.cb[ff.value][0])
            }
          })
        }), (0, rf.jsx)(wf.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: ef,
          children: (0, rf.jsx)("div", {
            className: "GameCategoryOptions",
            children: Xf.cb[nf].map((ff => (0, rf.jsx)(Lf.db, {
              active: ff === If,
              onClick: () => {
                bf(ff)
              },
              children: (0, Xf.pb)(ff)
            }, ff)))
          })
        })]
      })
    }
    var st = If(7111);

    function Dt(ff) {
      let {
        editor: tf,
        onClose: If
      } = ff;
      const {
        t: bf
      } = (0, Ef.B)(), {
        schematicData: ef,
        updateSchematicData: Lf,
        publishFormEnabled: af,
        formEnabled: df
      } = tf;
      return (0, rf.jsxs)(rf.Fragment, {
        children: [(0, rf.jsxs)(Tf, {
          icon: "pen-to-square",
          title: bf("worldBuilder:basicsSection"),
          disabled: !df,
          children: [(0, rf.jsx)(Of, {
            label: bf("general:name"),
            caption: bf("worldBuilder:schematicNameTagsHint"),
            children: (0, rf.jsx)(nf.d, {
              className: "SchematicPageName",
              defaultValue: ef.name,
              onValueChange: ff => Lf("name", ff),
              placeholderText: bf("worldBuilder:schematicNamePlaceholder"),
              maxLength: Df.$
            })
          }), (0, rf.jsx)(Of, {
            label: bf("general:description"),
            children: (0, rf.jsx)(nf.d, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: ef.description,
              onValueChange: ff => Lf("description", ff),
              placeholderText: bf("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Df.Z
            })
          }), (0, rf.jsx)(ct, {
            gameCategory: ef.gameCategory,
            setGameCategory: ff => Lf("gameCategory", ff),
            disabled: !af
          }), !0 === ef.gamePublished && (0, rf.jsx)(It, {
            schematicData: ef,
            updateSchematicData: Lf,
            publishFormEnabled: af,
            onClose: function() {
              null === If || void 0 === If || If()
            }
          }), (0, rf.jsx)(st.e, {})]
        }), (0, rf.jsx)(Kf, {
          schematicData: ef,
          updateSchematicData: Lf,
          publishFormEnabled: af,
          formEnabled: df
        }), !0 === ef.gamePublished && (0, rf.jsx)(Tf, {
          icon: "palette",
          title: bf("worldBuilder:texturePackSection"),
          disabled: !df,
          children: (0, rf.jsx)(Et, {
            schematicData: ef,
            setTexturePack: tf.setTexturePack,
            initializeTexturePack: tf.initializeTexturePack,
            publishFormEnabled: af
          })
        })]
      })
    }

    function zt(ff) {
      let {
        editor: tf
      } = ff;
      const {
        t: If
      } = (0, Ef.B)(), {
        schematicData: bf,
        formEnabled: ef,
        hasUnsavedChanges: nf,
        publishSuspendedUntil: Df
      } = tf, zf = (0, Rf.d)(), uf = !0 === bf.gamePublished ? Df : null, Xf = ef && nf && null === uf;
      return (0, rf.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== uf && (0, rf.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: zf(uf)
        }), ef && nf && null === uf && (0, rf.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, rf.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), If("worldBuilder:unsavedChanges")]
        }), (0, rf.jsx)(df.c, {
          tooltipInner: (0, rf.jsx)("div", {
            className: "SaveButtonTooltip",
            children: If(ef && !nf ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, rf.jsxs)(Lf.i, {
            className: "SaveChangesButton",
            onClick: () => tf.saveSchematic(bf.gamePublished),
            disabled: !Xf,
            children: [(0, rf.jsxs)("span", {
              className: ef ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, rf.jsx)(sf.b, {
                name: "wrench"
              }), " ", If("worldBuilder:saveChanges")]
            }), !ef && (0, rf.jsx)(af.d, {})]
          })
        })]
      })
    }

    function ut(ff) {
      let {
        schematic: tf,
        onSchematicUpdate: If,
        onClose: ef,
        inSourceWorld: nf,
        presetGameCategory: af
      } = ff;
      const {
        t: df
      } = (0, Ef.B)();

      function sf() {
        null === ef || void 0 === ef || ef()
      }
      const Df = (0, dt.c)(tf, {
        onNavigateAway: sf,
        inSourceWorld: nf,
        presetGameCategory: af
      });
      return (0, bf.useEffect)((() => {
        null === If || void 0 === If || If(Df.schematicData)
      }), [Df.schematicData, If]), (0, rf.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, rf.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, rf.jsx)(Lf.e, {
            onClick: sf,
            children: df("worldBuilder:back")
          }), (0, rf.jsx)(Tf, {
            icon: "rocket-launch",
            title: df("worldBuilder:actionsSection"),
            disabled: !Df.formEnabled,
            children: (0, rf.jsx)(lf.c, {
              editor: Df
            })
          }), (0, rf.jsx)(Dt, {
            editor: Df,
            onClose: sf
          })]
        }), (0, rf.jsx)(zt, {
          editor: Df
        })]
      })
    }

    function Xt(ff) {
      let {
        schematic: tf,
        onSchematicUpdate: If,
        onClose: bf,
        inSourceWorld: Lf,
        presetGameCategory: nf
      } = ff;
      ef.NotificationProvider.showCustomPopup({
        body: ff => (0, rf.jsx)(ut, {
          schematic: tf,
          onSchematicUpdate: If,
          onClose: ff,
          inSourceWorld: Lf,
          presetGameCategory: nf
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: bf,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7106: (ff, tf, If) => {
    If.d(tf, {
      c: () => uf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1379),
      nf = If(1686),
      Ef = If(1768),
      af = If(1651),
      df = If(1776),
      sf = If(7111),
      Df = If(7125),
      zf = If(1474);

    function uf(ff) {
      let {
        editor: tf,
        className: If,
        publishRefusal: bf = null
      } = ff;
      const {
        t: uf
      } = (0, Lf.B)(), {
        schematicData: Xf,
        formEnabled: of,
        publishFormEnabled: Cf,
        publishSuspendedUntil: wf
      } = tf, Uf = !of || !Cf, Jf = (0, Df.d)();
      return (0, zf.jsxs)("div", {
        className: ef()("PublishButtonContainer", If),
        children: [tf.canEditSourceWorld && (0, zf.jsxs)(Ef.i, {
          onClick: tf.editSourceWorld,
          disabled: !of,
          children: [(0, zf.jsx)(nf.b, {
            name: "edit"
          }), " ", uf("worldBuilder:editSourceWorld")]
        }), !Xf.gamePublished && (0, zf.jsx)(af.c, {
          tooltipInner: (0, zf.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== bf && void 0 !== bf ? bf : uf("worldBuilder:publishAsGameDescription")
          }),
          children: (0, zf.jsxs)(Ef.q, {
            onClick: () => tf.saveSchematic(!0),
            disabled: Uf || null !== bf || null !== wf,
            children: [(0, zf.jsx)(nf.b, {
              name: "rocket-launch"
            }), " ", uf("worldBuilder:publishAsGame"), " ", (0, zf.jsx)(nf.b, {
              name: "info-circle"
            })]
          })
        }), !0 === Xf.gamePublished && (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsx)(af.c, {
            tooltipInner: (0, zf.jsx)("div", {
              className: "PublishButtonTooltip",
              children: uf("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, zf.jsxs)(Ef.V, {
              onClick: tf.unpublishSchematic,
              disabled: Uf,
              children: [(0, zf.jsx)(nf.b, {
                name: "rocket-launch"
              }), " ", uf("worldBuilder:unpublishAsGame"), " ", (0, zf.jsx)(nf.b, {
                name: "info-circle"
              })]
            })
          }), (0, zf.jsxs)(Ef.i, {
            onClick: tf.playGame,
            disabled: Uf,
            children: [(0, zf.jsx)(nf.b, {
              name: "joystick"
            }), " ", uf("general:playGame")]
          })]
        }), !of && (0, zf.jsx)(df.d, {
          loaderType: "Secondary"
        }), !Xf.gamePublished && null !== wf && (0, zf.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Jf(wf)
        }), tf.askingPublishingPolicy && (0, zf.jsx)(sf.b, {
          onAnswer: tf.answerPublishingPolicy
        })]
      })
    }
  },
  7069: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1686),
      nf = If(1776),
      Ef = If(4680),
      af = If(799),
      df = If(4649),
      sf = If(5861),
      Df = If(1474);

    function zf(ff) {
      let {
        game: tf
      } = ff;
      const If = (0, af.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bf = (0, df.f)(tf, If),
        zf = (0, Ef.f)(bf),
        uf = void 0 !== zf.blurhash;
      return (0, Df.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [zf.isLoading && !uf && (0, Df.jsx)(nf.d, {
          loaderType: "Secondary"
        }), !zf.failed && (null !== zf.src || uf) && (0, Df.jsx)("div", {
          className: ef()("SchematicImage", sf.g, {
            SchematicImageFadeIn: zf.fadeIn && !uf
          }),
          style: (0, sf.e)(zf),
          children: (0, Df.jsx)(sf.b, {
            image: zf
          })
        }), zf.failed && (0, Df.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Df.jsx)(Lf.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7162: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      g: () => Lf
    });
    var bf = If(1387),
      ef = If(1827);
    async function Lf(ff, tf) {
      try {
        return await ef.d.getGame(ff, tf, !0)
      } catch (If) {
        if ((0, ef.f)(If)) throw If;
        return console.error("Failed to get game, asking again", If), await ef.d.getGame(ff, tf, !0)
      }
    }
    async function nf(ff) {
      const tf = await fetch(`${bf.clientSideServerUrls.s3Url}/${ff}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === tf.status || 403 === tf.status) return null;
      if (!tf.ok) throw new Error(`Failed to download the texture pack (${tf.status})`);
      return await tf.json()
    }
  },
  7125: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef,
      c: () => af,
      d: () => df
    });
    var bf = If(77),
      ef = If(1827),
      Lf = If(1379),
      nf = If(1299);

    function Ef() {
      let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: tf
      } = (0, nf.c)(), [If, Lf] = (0, bf.useState)((() => ({
        loading: ff && tf.isLoggedIn(),
        eligibility: null
      })));
      if ((0, bf.useEffect)((() => {
          if (!ff || !tf.isLoggedIn()) return void Lf({
            loading: !1,
            eligibility: null
          });
          let If = !1;
          return ef.d.getCreatorEligibility(tf).then((ff => {
            If || Lf({
              loading: !1,
              eligibility: ff
            })
          })).catch((ff => {
            console.warn("Failed to load creator eligibility", ff), If || Lf({
              loading: !1,
              eligibility: null
            })
          })), () => {
            If = !0
          }
        }), [tf, ff]), null === If.eligibility) return If;
      const Ef = Date.now(),
        {
          thumbnailUploadWait: af,
          publishSuspendedUntil: df
        } = If.eligibility;
      return {
        loading: If.loading,
        eligibility: {
          thumbnailUploadWait: null !== af && af.until > Ef ? af : null,
          publishSuspendedUntil: null !== df && df > Ef ? df : null
        }
      }
    }

    function af() {
      const {
        t: ff,
        selectedLanguage: tf
      } = (0, Lf.B)();
      return (If, bf) => ff(If, {
        date: (0, Lf.e)(tf.code, If, bf, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function df() {
      const {
        t: ff,
        selectedLanguage: tf
      } = (0, Lf.B)();
      return If => {
        const bf = "worldBuilder:publishSuspended";
        return ff(bf, {
          date: (0, Lf.e)(tf.code, bf, If, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7197: (ff, tf, If) => {
    If.d(tf, {
      c: () => Jf
    });
    var bf = If(77),
      ef = If(111),
      Lf = If(743),
      nf = If(723),
      Ef = If(3673),
      af = If(1879),
      df = If(22),
      sf = If(2412),
      Df = If(1827),
      zf = If(2802),
      uf = If(1641),
      Xf = If(1990),
      of = If(1299),
      Cf = If(1845),
      wf = If(7125);

    function Uf(ff, tf) {
      return {
        schematicId: ff.schematicId,
        name: ff.name,
        description: ff.description,
        gamePublished: tf,
        gameCategory: ff.gameCategory,
        defaultGamemode: ff.defaultGamemode,
        voidDeathHeight: ff.voidDeathHeight,
        disableKeepInventory: ff.disableKeepInventory,
        disableTpRequests: ff.disableTpRequests,
        disableLobbySpawn: ff.disableLobbySpawn,
        disableMobs: ff.disableMobs,
        disableSpawnProtection: ff.disableSpawnProtection,
        disableFallDamage: ff.disableFallDamage,
        worldBorder: ff.worldBorder,
        hideLobbyCode: ff.hideLobbyCode,
        enableSmpMarketplace: ff.enableSmpMarketplace,
        enableSurvivalGuns: ff.enableSurvivalGuns,
        enableSpawnReset: ff.enableSpawnReset,
        enableDayNight: ff.enableDayNight,
        persistWorld: ff.persistWorld,
        persistInventory: ff.persistInventory
      }
    }

    function Jf(ff) {
      var tf, If;
      let {
        onNavigateAway: Jf,
        inSourceWorld: rf = !1,
        canManage: Tf = !0,
        presetGameCategory: Of = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: kf
      } = (0, of.c)(), Kf = (0, Cf.useNavigatePreserveSearch)(), [lf, Bf] = (0, bf.useState)({
        ...ff,
        gameCategory: null !== Of && void 0 !== Of ? Of : ff.gameCategory
      }), [Qf, Yf] = (0, bf.useState)("Enter"), [Af, Sf] = (0, bf.useState)(void 0), [Vf, jf] = (0, bf.useState)(!1), Rf = (0, bf.useRef)(Uf(ff, ff.gamePublished)), Pf = (0, bf.useRef)(void 0), yf = "Enter" === Qf, mf = null !== (tf = null === (If = (0, wf.b)(Tf).eligibility) || void 0 === If ? void 0 : If.publishSuspendedUntil) && void 0 !== tf ? tf : null, hf = kf.playerHasRank("developer") || kf.playerHasRank("admin") || "Enter" === Qf && !1 !== lf.schematicContainsSpawnBlock, vf = void 0 !== Af && Af !== Pf.current || JSON.stringify(Uf(lf, lf.gamePublished)) !== JSON.stringify(Rf.current);

      function Nf(ff, tf) {
        Bf((If => ({
          ...If,
          [ff]: tf
        })))
      }
      const Gf = (0, bf.useCallback)((ff => {
        Pf.current = ff, Sf(ff)
      }), []);

      function Zf() {
        return (0, af.B)((0, Lf.z)(lf.schematicId), lf)
      }

      function xf(ff, tf) {
        Yf("Loading");
        const If = Uf(lf, ff),
          bf = Af !== Pf.current ? Af : void 0;
        Df.d.updateSchematic(kf, If, bf, tf).then((tf => {
          let {
            customTexturePackKey: bf
          } = tf;
          Yf("Success"), Nf("customTexturePackKey", bf), Rf.current = If, Pf.current = void 0, Sf(void 0), !ff || lf.gamePublished || Jf || Xf.j.showGamePublished(lf.name, Zf()), setTimeout((() => {
            Nf("gamePublished", ff), Yf("Enter")
          }), 1e3)
        })).catch((ff => {
          if (ff instanceof nf.d && ff.errorMessageForUser === Ef.L && void 0 === tf) return Yf("Enter"), void jf(!0);
          var If;
          (console.error("Failed to save schematic:", ff), Yf("Error"), ff instanceof nf.d && ff.errorMessageForUser) && uf.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ff.errorMessageForUser,
            textOpts: {
              subtitle: null !== (If = ff.errorMessageTranslationParams) && void 0 !== If ? If : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            Yf("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: lf,
        updateSchematicData: Nf,
        setTexturePack: Sf,
        initializeTexturePack: Gf,
        updateState: Qf,
        formEnabled: yf,
        publishFormEnabled: hf,
        hasUnsavedChanges: vf,
        publishSuspendedUntil: mf,
        canEditSourceWorld: !rf,
        saveSchematic: xf,
        unpublishSchematic: function() {
          uf.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ff => {
            !0 === ff && xf(!1)
          }))
        },
        askingPublishingPolicy: Vf,
        answerPublishingPolicy: function(ff) {
          jf(!1), ff && xf(!0, Ef.N)
        },
        editSourceWorld: function() {
          Yf("Loading"), zf.e.getSourceWorld(lf.schematicId).then((ff => {
            sf.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, df.j)("other"), Kf((0, ef.b)("classic", ff)), null === Jf || void 0 === Jf || Jf()
          })).catch((ff => {
            console.error("Failed to get source world:", ff), Yf("Error"), setTimeout((() => {
              Yf("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          sf.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Kf(Zf()), null === Jf || void 0 === Jf || Jf()
        }
      }
    }
  },
  7175: (ff, tf, If) => {
    If.d(tf, {
      b: () => Cf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(7134),
      Ef = If(1776),
      af = If(1379),
      df = If(5470),
      sf = If(5580),
      Df = If(1686),
      zf = If(5474),
      uf = If(7177),
      Xf = If(7181),
      of = If(1474);

    function Cf(ff) {
      let {
        folderName: tf,
        onTexturePackUpdated: ef,
        disabled: Cf = !1,
        maxFileSizeMb: wf,
        packOwner: Uf
      } = ff;
      const {
        t: Jf
      } = (0, af.B)(), [rf, Tf] = (0, bf.useState)(!1), [Of, kf] = (0, bf.useState)(null), [Kf, lf] = (0, bf.useState)(null), Bf = (0, bf.useRef)(null);
      async function Qf(ff) {
        Tf(!0);
        try {
          const tf = await (0, df.n)(ff);
          if ("customGame" === Uf && (0, sf.g)(tf)) return void kf(Jf(sf.b));
          if (void 0 !== wf) {
            const ff = JSON.stringify(tf).length / 1048576;
            if (ff > wf) return void kf(Jf("customTexturePack:packTooBig", {
              size: ff.toFixed(1),
              max: wf
            }))
          }
          kf(null), lf(null), ef(tf), Bf.current = tf,
            function(ff, tf) {
              const bf = ff.modelOverrides;
              bf && Promise.all([If.e(267), If.e(266)]).then((() => If(37601))).then((If => {
                let {
                  packDisplayName: ef,
                  refusedPackModels: Lf,
                  packModelSummary: nf
                } = If;
                const Ef = ef(ff.metaData);
                tf(nf(Ef, Lf(Ef, bf, !1)))
              })).catch((ff => {
                console.error("Checking the texture pack's models failed:", ff)
              }))
            }(tf, (ff => {
              Bf.current === tf && lf(ff)
            }))
        } catch (tf) {
          if (tf instanceof zf.b) {
            const ff = "customTexturePack:invalidPack" !== tf.translationKey || (0, Xf.f)() ? tf.translationKey : "customTexturePack:invalidPackZip";
            kf((0, uf.j)(Jf, ff, tf.params))
          } else console.error("Couldn't read the texture pack", tf), kf(Jf("customTexturePack:errorTitle"))
        } finally {
          Tf(!1)
        }
      }
      const {
        getRootProps: Yf,
        getInputProps: Af,
        isDragActive: Sf,
        open: Vf
      } = (0, nf.b)({
        onDrop: Qf,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Cf
      });
      return (0, of.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, of.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Jf("settingsMenu:customTextureWarning"), ".", (0, of.jsx)("br", {}), Jf("settingsMenu:viewDocumentation"), ":", " ", (0, of.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Of && (0, of.jsxs)("div", {
          className: "CustomTextureError",
          children: [Jf("general:error"), ": ", Of]
        }), Kf && (0, of.jsx)("div", {
          className: "CustomTextureError",
          children: Kf
        }), (0, of.jsxs)("div", {
          ...Yf({
            className: Lf()("CustomTextureFolderUpload", {
              ActiveDrag: Sf,
              Disabled: Cf
            })
          }),
          children: [(0, of.jsx)("input", {
            ...Af({
              webkitdirectory: "true"
            })
          }), rf && (0, of.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, of.jsx)(Ef.d, {})
          }), !rf && !Sf && tf && (0, of.jsxs)(of.Fragment, {
            children: [(0, of.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, of.jsx)(Df.b, {
                name: "folder-image"
              })
            }), (0, of.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: tf
            })]
          }), !rf && (Sf || !tf) && (0, of.jsxs)(of.Fragment, {
            children: [(0, of.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, of.jsx)(Df.b, {
                name: "up-from-bracket"
              })
            }), (0, of.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Jf((0, Xf.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !rf && (0, of.jsx)(Xf.e, {
            disabled: Cf,
            openFolderPicker: Vf,
            onFiles: ff => {
              Qf(ff)
            }
          })]
        })]
      })
    }
  },
  7181: (ff, tf, If) => {
    If.d(tf, {
      e: () => sf,
      f: () => df
    });
    var bf = If(77),
      ef = If(1768),
      Lf = If(1379),
      nf = If(99),
      Ef = If(5427),
      af = If(1474);

    function df() {
      return !(0, nf.isMobile)()
    }

    function sf(ff) {
      let {
        disabled: tf,
        openFolderPicker: If,
        onFiles: nf
      } = ff;
      const {
        t: sf
      } = (0, Lf.B)(), Df = (0, bf.useRef)(null);
      return (0, af.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, af.jsx)("input", {
          ref: Df,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ff) {
            const tf = Array.from(ff.target.files);
            ff.target.value = "", nf(tf)
          }
        }), df() && (0, af.jsx)(ef.i, {
          disabled: tf,
          onClick: If,
          children: sf("general:chooseFolder")
        }), (0, af.jsx)(ef.i, {
          disabled: tf,
          onClick: () => {
            (0, Ef.e)(Df.current)
          },
          children: sf("general:chooseZip")
        })]
      })
    }
  },
  7167: (ff, tf, If) => {
    If.d(tf, {
      d: () => Xf,
      f: () => of
    });
    var bf = If(5470),
      ef = If(2759),
      Lf = If(77),
      nf = If(1293),
      Ef = If.n(nf),
      af = If(1776),
      df = If(5463),
      sf = If(1641),
      Df = If(7175),
      zf = If(7190),
      uf = If(1474);

    function Xf() {
      var ff;
      const [, tf] = (0, Lf.useReducer)((ff => ff + 1), 0);

      function If(ff) {
        df.d.setFromJson(ff, "player");
        const If = df.d.saveTexturePack(),
          bf = df.d.toJson();
        If.then((ff => {
          ff && (0, zf.b)(bf)
        })), tf()
      }
      async function nf(ff) {
        if (df.d.getId() !== ff.metaData.id) {
          if (df.d.getId() === ef.m.CUSTOM && df.d.getFromFolderName()) {
            const ff = sf.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ff.getResult()) return
          }
          If(ff)
        }
      }
      const Ef = bf.d,
        af = [Ef, ...Object.values(ef.m).filter((ff => ff !== Ef))];
      return (0, uf.jsx)(uf.Fragment, {
        children: (0, uf.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, uf.jsx)("div", {
            className: "TexturePackList",
            children: af.map((ff => (0, uf.jsx)(of, {
              id: ff,
              isSelected: ff === df.d.getId(),
              setSelected: nf
            }, ff)))
          }), df.d.getId() === ef.m.CUSTOM && (0, uf.jsx)(Df.b, {
            folderName: null !== (ff = df.d.getFromFolderName()) && void 0 !== ff ? ff : null,
            onTexturePackUpdated: function(ff) {
              If(ff)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function of(ff) {
      let {
        id: tf,
        isSelected: If,
        setSelected: nf,
        disabled: df = !1
      } = ff;
      const [sf, Df] = (0, Lf.useState)(!0), [zf, Xf] = (0, Lf.useState)(""), [of, Cf] = (0, Lf.useState)(""), [wf, Uf] = (0, Lf.useState)(""), Jf = (0, Lf.useRef)({});
      return (0, Lf.useEffect)((() => {
        (0, bf.m)(tf).then((ff => {
          var tf;
          ff && (Jf.current = ff, Df(!1), Xf(Jf.current.metaData.name), Cf(Jf.current.metaData.author), Uf(null !== (tf = Jf.current.metaData.previewImage) && void 0 !== tf ? tf : ""))
        })).catch((ff => {
          console.warn(`Failed to fetch texture pack ${tf}`, ff)
        }))
      }), [tf]), (0, uf.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": df || void 0,
        className: Ef()("TexturePack", {
          Selected: If,
          Custom: tf === ef.m.CUSTOM,
          Disabled: df
        }),
        onClick: () => {
          sf || df || nf(Jf.current)
        },
        children: [(0, uf.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: wf ? `url(${wf})` : void 0
          }
        }), sf && (0, uf.jsx)("div", {
          className: "TexturePackName",
          children: (0, uf.jsx)(af.d, {})
        }), !sf && zf && (0, uf.jsx)("div", {
          className: "TexturePackName",
          children: zf
        }), !sf && of && (0, uf.jsx)("div", {
          className: "TexturePackAuthor",
          children: of
        })]
      })
    }
  },
  7177: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => nf,
      j: () => Lf
    });
    var bf = If(5179);
    const ef = [ff => ff.strict ? "strict" : "nonStrict", ff => ff.program];

    function Lf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const bf = {};
      for (const ef in If) bf[ef] = `\0${ef}\0`;
      return ff(tf, bf).replace(/\0(\w+)\0/g, ((ff, tf) => If[tf]))
    }

    function nf(ff) {
      return null === ff.file ? null : ff.line > 0 ? `${ff.file}:${ff.line}` : ff.file
    }

    function Ef(ff) {
      const tf = new Map(ff.map((ff => [af(ff).join("."), ff])));
      if (0 === tf.size) return [];
      const If = sf([...tf.values()]);
      return 0 === If[0].length ? [] : If
    }

    function af(ff) {
      return ef.map((tf => tf(ff)))
    }
    const df = ef.map((ff => new Set(bf.f.map(ff)).size));

    function sf(ff) {
      const tf = ef.map((tf => new Set(ff.map(tf)))),
        If = tf.reduce(((ff, tf) => ff * tf.size), 1),
        bf = tf.every(((ff, tf) => 1 === ff.size || ff.size === df[tf]));
      if (If === ff.length && bf) return [ef.filter(((ff, If) => 1 === tf[If].size)).map((tf => tf(ff[0])))];
      let Lf = null;
      for (let nf = 0; nf < ef.length; nf++) {
        if (1 === tf[nf].size) continue;
        const If = Df(ff, ef[nf]).flatMap(sf);
        (null === Lf || If.length < Lf.length) && (Lf = If)
      }
      return Lf
    }

    function Df(ff, tf) {
      const If = new Map;
      for (const ef of ff) {
        var bf;
        const ff = tf(ef);
        If.set(ff, [...null !== (bf = If.get(ff)) && void 0 !== bf ? bf : [], ef])
      }
      return [...If.values()]
    }
  },
  7192: (ff, tf, If) => {
    function bf(ff, tf) {
      return nf(ff, tf)
    }

    function ef(ff, tf) {
      return nf(Lf(ff), Lf(tf))
    }

    function Lf(ff) {
      var tf, If, bf, ef, Lf;
      return {
        textureOverrides: null !== (tf = ff.textureOverrides) && void 0 !== tf ? tf : {},
        modelOverrides: null !== (If = ff.modelOverrides) && void 0 !== If ? If : {},
        skyBoxes: null !== (bf = ff.skyBoxes) && void 0 !== bf ? bf : {},
        customCss: null !== (ef = ff.customCss) && void 0 !== ef ? ef : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Lf = ff.animations) && void 0 !== Lf ? Lf : {}
      }
    }

    function nf(ff, tf) {
      if (ff === tf) return !0;
      if ("object" !== typeof ff || "object" !== typeof tf || null === ff || null === tf || Array.isArray(ff) !== Array.isArray(tf)) return !1;
      const If = ff,
        bf = tf,
        ef = Object.keys(If);
      return ef.length === Object.keys(bf).length && ef.every((ff => Object.prototype.hasOwnProperty.call(bf, ff) && nf(If[ff], bf[ff])))
    }
    If.d(tf, {
      e: () => ef,
      i: () => bf
    })
  },
  7190: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      d: () => Ef
    });
    var bf = If(2759),
      ef = If(7192);
    let Lf = null;

    function nf(ff) {
      Lf = {
        pack: ff.metaData.id === bf.b ? null : ff
      }
    }

    function Ef(ff) {
      return !(null === Lf || !(0, ef.i)(Lf.pack, ff)) && (Lf = null, !0)
    }
  },
  7095: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);