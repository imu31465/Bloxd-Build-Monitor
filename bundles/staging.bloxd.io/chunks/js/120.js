export const id = 120;
export const ids = [120];
export const modules = {
  5723: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Vt,
      d: () => Jt,
      h: () => pt
    });
    bt(5728);
    var dt = bt(1204),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(1473),
      Dt = (bt(44), bt(5088)),
      Qt = bt(1434),
      Ct = bt(1317);

    function Jt(tt) {
      let {
        children: jt,
        label: bt,
        className: qt,
        circleInfoText: Dt,
        disabled: Jt,
        onLabelClick: Vt
      } = tt;
      const {
        t: pt
      } = (0, dt.J)(), It = (0, Ct.jsxs)("div", {
        className: Kt()("Label", {
          ClickableLabel: void 0 !== Vt
        }),
        onClick: Vt,
        children: [pt(bt), Dt && (0, Ct.jsx)(Qt.d, {
          name: "circle-info"
        })]
      });
      return (0, Ct.jsxs)("div", {
        className: Kt()("LabeledInput", {
          [qt]: qt,
          DisabledLabelInput: Jt
        }),
        children: [Dt && (0, Ct.jsx)(Wt.f, {
          tooltipInner: (0, Ct.jsx)("div", {
            className: "LabeledInputTooltip",
            children: pt(Dt)
          }),
          children: It
        }), !Dt && It, jt]
      })
    }

    function Vt(tt) {
      let {
        checked: jt,
        setChecked: bt,
        disabled: dt = !1
      } = tt;
      return (0, Ct.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": dt || void 0,
        onClick: tt => {
          dt || bt(!jt)
        },
        children: (0, Ct.jsx)(Dt.e, {
          checked: jt,
          onChange: tt => {
            bt(tt.target.checked)
          },
          disabled: dt
        })
      })
    }

    function pt(tt) {
      let {
        checked: jt,
        setChecked: bt,
        disabled: dt
      } = tt;
      return (0, Ct.jsx)("div", {
        className: Kt()("SwitchContainer", {
          SwitchContainerDisabled: dt
        }),
        onClick: () => {
          dt || bt(!jt)
        },
        children: (0, Ct.jsx)(Dt.e, {
          className: "SwitchCheckbox",
          checked: jt,
          onChange: tt => {
            bt(tt.target.checked)
          },
          disabled: !!dt
        })
      })
    }
  },
  5735: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ct
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(5363),
      Wt = bt(1204),
      Dt = bt(1317);
    const Qt = [...Kt.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Ct(tt) {
      const {
        disabled: jt,
        hideWrapper: bt
      } = tt, {
        t: dt
      } = (0, Wt.J)(), Ct = tt.advancedMode ? Qt.map((jt => [jt, tt.callbacks[jt]])) : Kt.i.map((jt => [jt, tt.callbacks[jt]])), Vt = (0, Dt.jsx)("div", {
        className: qt()("PluginsGrid", {
          SectionBody: !bt
        }),
        children: Ct.map((tt => {
          let [bt, dt] = tt;
          return (0, Dt.jsx)(Jt, {
            plugin: bt,
            callbacks: dt,
            disabled: jt
          }, bt)
        }))
      });
      return bt ? Vt : (0, Dt.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Dt.jsx)("div", {
          className: "SectionTitle",
          children: dt("worldBuilder:pluginsSection")
        }), Vt]
      })
    }

    function Jt(tt) {
      let {
        plugin: jt,
        callbacks: {
          isEnabled: bt,
          TY: dt
        },
        disabled: Kt
      } = tt;
      const {
        t: Qt
      } = (0, Wt.J)(), Ct = bt();
      return (0, Dt.jsxs)("div", {
        className: qt()("PluginCard", {
          PluginCardEnabled: Ct,
          PluginCardDisabledForm: Kt
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Kt || void 0,
        onClick: () => {
          Kt || dt(!Ct)
        },
        children: [(0, Dt.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Dt.jsx)("img", {
            src: `/textures/games/classic/customGames/${jt}.png`,
            alt: jt
          })
        }), (0, Dt.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Dt.jsx)("div", {
            className: "PluginCardTitle",
            children: Qt(Vt[jt])
          }), (0, Dt.jsx)("div", {
            className: "PluginCardDescription",
            children: Qt(pt[jt])
          })]
        }), (0, Dt.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Qt(Ct ? "general:on" : "general:off")
        })]
      })
    }
    const Vt = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      pt = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  5874: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Ct
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(1204),
      Wt = bt(1434),
      Dt = bt(1317);

    function Qt(tt) {
      let {
        textKey: jt,
        allowed: bt
      } = tt;
      const {
        t: dt
      } = (0, Kt.J)();
      return (0, Dt.jsxs)("li", {
        className: qt()("PolicyListItem", bt ? "Allowed" : "NotAllowed"),
        children: [(0, Dt.jsx)(Wt.d, {
          name: bt ? "check" : "x"
        }), (0, Dt.jsx)("span", {
          children: dt(jt)
        })]
      })
    }

    function Ct(tt) {
      let {
        allowed: jt,
        notAllowed: bt
      } = tt;
      return (0, Dt.jsxs)("ul", {
        className: "PolicyList",
        children: [jt.map((tt => (0, Dt.jsx)(Qt, {
          textKey: tt,
          allowed: !0
        }, tt))), bt.map((tt => (0, Dt.jsx)(Qt, {
          textKey: tt,
          allowed: !1
        }, tt)))]
      })
    }
  },
  5869: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => zt,
      d: () => lt
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(64),
      Dt = bt(2961),
      Qt = bt(1204),
      Ct = bt(5723),
      Jt = bt(1434),
      Vt = bt(1466),
      pt = bt(1545),
      It = bt(5316),
      Tt = bt(5874),
      nt = bt(1317);

    function ot(tt) {
      return (0, Wt.createPortal)((0, nt.jsx)(Vt.e, {
        ...tt
      }), document.body)
    }
    const rt = Dt.w.map((tt => `worldBuilder:publishingPolicy_${tt}`)),
      it = Object.keys(Dt.z).map((tt => `worldBuilder:publishingPolicy_${tt}`));

    function Rt(tt) {
      let {
        onScrolledToEnd: jt
      } = tt;
      const bt = (0, dt.useRef)(null),
        {
          after: qt
        } = (0, It.b)(bt, "y");
      return (0, dt.useEffect)((() => {
        qt || null === jt || void 0 === jt || jt()
      }), [qt, jt]), (0, nt.jsx)("div", {
        ref: bt,
        className: Kt()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: qt
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, nt.jsx)(Tt.e, {
          allowed: rt,
          notAllowed: it
        })
      })
    }

    function zt(tt) {
      let {
        onAnswer: jt
      } = tt;
      const [bt, qt] = (0, dt.useState)(!1), [Kt, Wt] = (0, dt.useState)(!1), Dt = (0, dt.useCallback)((() => {
        Wt(!0)
      }), []);
      return (0, nt.jsx)(ot, {
        close: () => {
          jt(!1)
        },
        disableExitButton: !0,
        body: (0, nt.jsxs)(Vt.j, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !bt,
            onClick: () => {
              jt(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              jt(!1)
            }
          },
          children: [(0, nt.jsx)(Rt, {
            onScrolledToEnd: Dt
          }), (0, nt.jsx)(Ct.d, {
            className: "PublishingPolicyAgree",
            label: Kt ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !Kt,
            onLabelClick: () => {
              qt(!bt)
            },
            children: (0, nt.jsx)(Ct.c, {
              checked: bt,
              setChecked: qt,
              disabled: !Kt
            })
          })]
        })
      })
    }

    function lt() {
      const {
        t: tt
      } = (0, Qt.J)(), [jt, bt] = (0, dt.useState)(!1);
      return (0, nt.jsxs)(nt.Fragment, {
        children: [(0, nt.jsxs)(pt.P, {
          className: "PublishingPolicyLink",
          onClick: () => {
            bt(!0)
          },
          children: [(0, nt.jsx)(Jt.d, {
            name: "shield-halved"
          }), " ", tt("worldBuilder:publishingPolicy")]
        }), jt && (0, nt.jsx)(ot, {
          close: () => {
            bt(!1)
          },
          body: (0, nt.jsx)(Vt.j, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, nt.jsx)(Rt, {})
          })
        })]
      })
    }
  },
  5714: (tt, jt, bt) => {
    bt.d(jt, {
      j: () => pj,
      d: () => Vj,
      f: () => Jj,
      m: () => Ij
    });
    var dt = bt(44),
      qt = bt(1461),
      Kt = bt(1545),
      Wt = bt(1814),
      Dt = bt(1204),
      Qt = bt(1427),
      Ct = bt(1473),
      Jt = bt(1434),
      Vt = bt(1246),
      pt = bt(1116),
      It = bt.n(pt),
      Tt = bt(331),
      nt = bt(5363),
      ot = bt(5739),
      rt = bt(1261),
      it = bt(5723),
      Rt = bt(4357),
      zt = bt(5735),
      lt = bt(1317);

    function Bt(tt) {
      let {
        icon: jt,
        title: bt,
        disabled: dt,
        children: qt
      } = tt;
      return (0, lt.jsxs)("div", {
        className: It()("ManageCard", {
          ManageCardDisabled: dt
        }),
        children: [(0, lt.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, lt.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, lt.jsx)(Jt.d, {
              name: jt
            })
          }), (0, lt.jsx)("div", {
            children: (0, lt.jsx)("h2", {
              className: "ManageCardTitle",
              children: bt
            })
          })]
        }), (0, lt.jsxs)("div", {
          className: "ManageCardBody",
          children: [qt, dt && (0, lt.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Yt(tt) {
      let {
        label: jt,
        caption: bt,
        children: dt
      } = tt;
      return (0, lt.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, lt.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: jt
        }), dt, bt && (0, lt.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: bt
        })]
      })
    }

    function Nt(tt) {
      let {
        label: jt,
        caption: bt,
        disabled: dt,
        children: qt
      } = tt;
      return (0, lt.jsxs)("div", {
        className: It()("ManageField", {
          ManageFieldDisabled: dt
        }),
        children: [(0, lt.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, lt.jsx)("div", {
            className: "ManageFieldLabel",
            children: jt
          }), (0, lt.jsx)("div", {
            className: "ManageFieldCaption",
            children: bt
          })]
        }), (0, lt.jsx)("div", {
          className: "ManageFieldControl",
          children: qt
        })]
      })
    }

    function vt(tt) {
      var jt, bt;
      let {
        schematicData: dt,
        updateSchematicData: qt,
        publishFormEnabled: Kt,
        formEnabled: Wt
      } = tt;
      const {
        t: Qt
      } = (0, Dt.J)(), Ct = !Kt, Jt = {
        tpRequests: {
          isEnabled: () => !dt.disableTpRequests,
          TY: tt => qt("disableTpRequests", !tt)
        },
        spawnProtection: {
          isEnabled: () => !dt.disableSpawnProtection,
          TY: tt => qt("disableSpawnProtection", !tt)
        },
        spawnReset: {
          isEnabled: () => !!dt.enableSpawnReset,
          TY: tt => qt("enableSpawnReset", tt)
        },
        smpMarketplace: {
          isEnabled: () => !!dt.enableSmpMarketplace,
          TY: tt => qt("enableSmpMarketplace", tt)
        },
        survivalGuns: {
          isEnabled: () => !!dt.enableSurvivalGuns,
          TY: tt => qt("enableSurvivalGuns", tt)
        },
        fallDamage: {
          isEnabled: () => !dt.disableFallDamage,
          TY: tt => qt("disableFallDamage", !tt)
        },
        dayNight: {
          isEnabled: () => !!dt.enableDayNight,
          TY: tt => qt("enableDayNight", tt)
        }
      };
      return (0, lt.jsxs)(lt.Fragment, {
        children: [!1 === dt.schematicContainsSpawnBlock && (0, lt.jsx)("div", {
          className: "ManageWarningBanner",
          children: Qt("worldBuilder:mustContainSpawnBlock")
        }), (0, lt.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, lt.jsxs)(Bt, {
            icon: "globe",
            title: Qt("worldBuilder:worldRulesSection"),
            disabled: !Wt,
            children: [(0, lt.jsx)(Nt, {
              label: Qt("classic:defaultGamemode"),
              caption: Qt("classic:defaultGamemodeDescription"),
              disabled: Ct,
              children: (0, lt.jsx)(Rt.e, {
                controlClassName: "ManageDropdown",
                options: nt.w.map((tt => ({
                  value: tt,
                  label: Tt.v[tt]
                }))),
                value: dt.defaultGamemode,
                onChange: tt => qt("defaultGamemode", tt.value)
              })
            }), (0, lt.jsx)(Nt, {
              label: Qt("classic:voidDeathHeight"),
              caption: Qt("classic:voidDeathHeightDescription"),
              disabled: Ct,
              children: (0, lt.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, lt.jsx)("input", {
                  type: "number",
                  max: rt.D,
                  value: null !== (jt = dt.voidDeathHeight) && void 0 !== jt ? jt : "",
                  onChange: tt => {
                    const jt = parseInt(tt.target.value);
                    qt("voidDeathHeight", jt)
                  }
                }), (0, lt.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Qt("worldBuilder:blocksUnit")
                })]
              })
            }), (0, lt.jsx)(Nt, {
              label: Qt("classic:worldBorder"),
              caption: Qt("classic:worldBorderDescription"),
              disabled: Ct,
              children: (0, lt.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, lt.jsx)("input", {
                  type: "number",
                  min: rt.J,
                  max: rt.E,
                  placeholder: Qt("worldBuilder:noWorldBorderLimit"),
                  value: null !== (bt = dt.worldBorder) && void 0 !== bt ? bt : "",
                  onChange: tt => {
                    const jt = parseInt(tt.target.value);
                    qt("worldBorder", isNaN(jt) ? null : jt)
                  }
                }), (0, lt.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Qt("worldBuilder:blocksUnit")
                })]
              })
            }), (0, lt.jsx)(Nt, {
              label: Qt("classic:disableMobs"),
              caption: Qt("classic:disableMobsDescription"),
              disabled: Ct,
              children: (0, lt.jsx)(it.h, {
                checked: dt.disableMobs,
                setChecked: tt => qt("disableMobs", tt),
                disabled: Ct
              })
            })]
          }), (0, lt.jsxs)(Bt, {
            icon: "user-group",
            title: Qt("worldBuilder:playerAndLobbySection"),
            disabled: !Wt,
            children: [(0, lt.jsx)(Nt, {
              label: Qt("classic:disableKeepInventory"),
              caption: Qt("classic:disableKeepInventoryDescription"),
              disabled: Ct,
              children: (0, lt.jsx)(it.h, {
                checked: dt.disableKeepInventory,
                setChecked: tt => qt("disableKeepInventory", tt),
                disabled: Ct
              })
            }), (0, lt.jsx)(Nt, {
              label: Qt("classic:persistInventory"),
              caption: Qt("classic:persistInventoryDescription"),
              disabled: Ct,
              children: (0, lt.jsx)(Rt.e, {
                controlClassName: "ManageDropdown",
                options: nt.j.map((tt => ({
                  value: tt,
                  label: Tt.k[tt]
                }))),
                value: dt.persistInventory,
                onChange: tt => qt("persistInventory", tt.value)
              })
            }), (0, lt.jsx)(Nt, {
              label: Qt("classic:persistWorld"),
              caption: Qt("classic:persistWorldDescription"),
              disabled: Ct,
              children: (0, lt.jsx)(it.h, {
                checked: dt.persistWorld,
                setChecked: tt => qt("persistWorld", tt),
                disabled: Ct
              })
            }), ot.c && dt.persistWorld && (0, lt.jsx)(Nt, {
              label: Qt("classic:fluidFlow"),
              caption: Qt("classic:fluidFlowDescription"),
              disabled: Ct,
              children: (0, lt.jsx)(it.h, {
                checked: dt.enableFluidFlow,
                setChecked: tt => qt("enableFluidFlow", tt),
                disabled: Ct
              })
            }), (0, lt.jsx)(Nt, {
              label: Qt("classic:disableLobbySpawn"),
              caption: Qt("classic:disableLobbySpawnDescription"),
              disabled: Ct,
              children: (0, lt.jsx)(it.h, {
                checked: dt.disableLobbySpawn,
                setChecked: tt => qt("disableLobbySpawn", tt),
                disabled: Ct
              })
            }), (0, lt.jsx)(Nt, {
              label: Qt("classic:hideLobbyCode"),
              caption: Qt("classic:hideLobbyCodeDescription"),
              disabled: Ct,
              children: (0, lt.jsx)(it.h, {
                checked: dt.hideLobbyCode,
                setChecked: tt => qt("hideLobbyCode", tt),
                disabled: Ct
              })
            })]
          })]
        }), (0, lt.jsx)(Bt, {
          icon: "layer-group",
          title: Qt("worldBuilder:pluginsSection"),
          disabled: !Wt,
          children: (0, lt.jsx)(zt.b, {
            callbacks: Jt,
            disabled: Ct,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var Ot = bt(5866),
      St = bt(1670),
      Mt = bt(1590),
      Ht = bt(4748),
      ct = bt(1136),
      st = bt(5697),
      mt = bt(5888),
      et = bt(1548),
      Ut = bt(5880),
      Gt = bt(5874);
    const xt = 50,
      ht = .3;
    async function Zt(tt) {
      const jt = await
      function(tt) {
        return new Promise(((jt, bt) => {
          const dt = new FileReader;
          dt.onload = () => jt(dt.result), dt.onerror = bt, dt.readAsDataURL(tt)
        }))
      }(tt), bt = await
      function(tt) {
        return new Promise(((jt, bt) => {
          const dt = new Image;
          dt.onload = () => jt(dt), dt.onerror = () => bt(new Error("Failed to load image")), dt.src = tt
        }))
      }(jt);
      if (bt.naturalHeight > bt.naturalWidth) throw new Pt;
      const dt = 1024 * xt,
        {
          dataUrl: qt,
          finalQuality: Kt
        } = function(tt, jt) {
          const bt = document.createElement("canvas");
          bt.width = tt.naturalWidth, bt.height = tt.naturalHeight, bt.getContext("2d").drawImage(tt, 0, 0);
          let dt = .92,
            qt = bt.toDataURL("image/jpeg", dt);
          for (; .75 * qt.length > jt && dt > .05;) dt -= .05, qt = bt.toDataURL("image/jpeg", dt);
          return {
            dataUrl: qt,
            finalQuality: dt
          }
        }(bt, dt);
      if (Math.ceil(.75 * qt.length) > dt) throw new ut;
      return {
        base64Jpg: qt,
        heavilyCompressed: Kt < ht
      }
    }
    class Pt extends Error {}
    class ut extends Error {}

    function gt(tt) {
      var jt;
      let {
        schematicId: bt,
        hasReadUploadPolicy: qt,
        onPolicyValidationError: Qt,
        onThumbnailReady: Ct
      } = tt;
      const {
        t: pt
      } = (0, Dt.J)(), [Tt, nt] = (0, dt.useState)(null), [ot, rt] = (0, dt.useState)(""), [it, Rt] = (0, dt.useState)(""), [zt, Bt] = (0, dt.useState)(!0), [Yt, Nt] = (0, dt.useState)(!1), vt = (0, dt.useRef)(!1), [Ot, St] = (0, dt.useState)(null), [Mt, Ht] = (0, dt.useState)(!1), [ct, st] = (0, dt.useState)(!1), et = (0, dt.useRef)(0), {
        getRootProps: Ut,
        getInputProps: Gt,
        isDragActive: xt
      } = (0, mt.b)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async tt => {
          if (0 === tt.length) return;
          const jt = tt[0],
            bt = ++et.current;
          St(null), Ht(!1), nt(null), rt(jt.name);
          try {
            const tt = await Zt(jt);
            if (bt !== et.current) return;
            nt(tt), Ht(tt.heavilyCompressed)
          } catch (dt) {
            if (bt !== et.current) return;
            St(pt(dt instanceof Pt ? "thumbnail:portraitImagesNotAllowed" : dt instanceof ut ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), ht = ot.length <= 30 ? ot : `${ot.slice(0,27)}...`, gt = null !== (jt = null === Tt || void 0 === Tt ? void 0 : Tt.base64Jpg) && void 0 !== jt ? jt : null, Xt = it.trim(), Et = Xt.length >= Vt.k && Xt.length <= Vt.i, Ft = ct && !Tt && !Ot, yt = ct && !Et;
      return (0, lt.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, lt.jsxs)("div", {
          ...Ut({
            className: It()("ThumbnailUploadDropzone", {
              ActiveDrag: xt,
              ValidationError: Ft
            })
          }),
          children: [(0, lt.jsx)("input", {
            ...Gt()
          }), !xt && gt ? (0, lt.jsxs)(lt.Fragment, {
            children: [(0, lt.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, lt.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, lt.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, lt.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, lt.jsx)("img", {
                    src: gt,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, lt.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, lt.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, lt.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, lt.jsx)("img", {
                    src: gt,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, lt.jsxs)("div", {
              children: [(0, lt.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: ht
              }), (0, lt.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: pt("thumbnail:preview")
              })]
            })]
          }) : (0, lt.jsxs)(lt.Fragment, {
            children: [(0, lt.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, lt.jsx)(Jt.d, {
                name: "image"
              })
            }), (0, lt.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: pt("thumbnail:dragImageHere")
            })]
          })]
        }), Ft && (0, lt.jsx)("div", {
          className: "ThumbnailUploadError",
          children: pt("thumbnail:imageRequired")
        }), (0, lt.jsx)(Wt.c, {
          className: It()("ThumbnailUploadNameInput", {
            ValidationError: yt
          }),
          placeholderText: pt("thumbnail:thumbnailName"),
          defaultValue: it,
          onValueChange: tt => {
            Rt(tt)
          },
          maxLength: Vt.i
        }), yt && (0, lt.jsx)("div", {
          className: "ThumbnailUploadError",
          children: pt("thumbnail:nameRequired", {
            min: Vt.k,
            max: Vt.i
          })
        }), (0, lt.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, lt.jsx)("input", {
            type: "checkbox",
            checked: zt,
            onChange: tt => {
              Bt(tt.target.checked)
            }
          }), pt("thumbnail:setAsThumbnailOnceApproved")]
        }), Mt && (0, lt.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: pt("thumbnail:heavyCompressionWarning")
        }), Ot && (0, lt.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ot
        }), (0, lt.jsx)(Kt.q, {
          disabled: Yt,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (st(!0), !vt.current && Tt && Et && qt) {
              vt.current = !0, Nt(!0), St(null);
              try {
                await Ct(Tt.base64Jpg, Xt, zt ? bt : null)
              } catch (tt) {
                St(tt.errorMessageForUser ? pt(tt.errorMessageForUser, tt.errorMessageTranslationParams) : pt("thumbnail:failedToUploadImage"))
              } finally {
                vt.current = !1, Nt(!1)
              }
            } else qt || Qt()
          },
          children: pt(Yt ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Xt = 2e3;

    function Et(tt) {
      let {
        schematicId: jt,
        ownedThumbnailCount: bt,
        onClose: qt,
        onThumbnailReady: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Dt.J)(), {
        userContext: Ct
      } = (0, ct.d)(), [pt, Tt] = (0, dt.useState)(!1), [nt, ot] = (0, dt.useState)(!1), [rt, it] = (0, dt.useState)(!1), Rt = (0, dt.useRef)(), {
        loading: zt,
        eligibility: Bt
      } = (0, Ut.d)(), Yt = (0, Ut.f)();
      (0, dt.useEffect)((() => () => {
        clearTimeout(Rt.current)
      }), []);
      const Nt = [];
      Ct.isLoggedIn() || Nt.push(Wt("thumbnail:mustBeLoggedInToUpload")), bt >= Vt.Q && Nt.push(Wt("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Vt.Q
      }));
      const vt = null === Bt || void 0 === Bt ? void 0 : Bt.thumbnailUploadWait;
      if (vt && Nt.push(Yt("accountAge" === vt.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", vt.until)), !pt && Nt.length > 0) return (0, lt.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, lt.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Wt("thumbnail:cannotUploadThumbnail")
        }), Nt.map((tt => (0, lt.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, lt.jsx)(Jt.d, {
            name: "triangle-exclamation"
          }), (0, lt.jsx)("span", {
            children: tt
          })]
        }, tt)))]
      });
      if (zt) return (0, lt.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, lt.jsx)(Qt.b, {})
      });
      return (0, lt.jsxs)("div", {
        className: It()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: pt
        }),
        children: [pt && (0, lt.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, lt.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, lt.jsx)(Jt.d, {
              name: "check"
            }), (0, lt.jsx)(et.c, {})]
          }), (0, lt.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: Wt("thumbnail:thumbnailUploaded")
          })]
        }), (0, lt.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Wt("thumbnail:uploadThumbnail")
        }), (0, lt.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, lt.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, lt.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: Wt("thumbnail:chooseImage", {
                maxSizeKb: xt
              })
            }), (0, lt.jsx)(gt, {
              schematicId: jt,
              hasReadUploadPolicy: nt,
              onPolicyValidationError: () => {
                it(!0)
              },
              onThumbnailReady: async (tt, jt, bt) => {
                await Kt(tt, jt, bt), Tt(!0), Rt.current = setTimeout(qt, Xt)
              }
            })]
          }), (0, lt.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, lt.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: Wt("thumbnail:uploadPolicy")
            }), (0, lt.jsx)(Gt.e, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, lt.jsxs)("label", {
              className: It()("ThumbnailUploadCheckbox Policy", {
                ValidationError: rt && !nt
              }),
              children: [(0, lt.jsx)("input", {
                type: "checkbox",
                checked: nt,
                onChange: tt => {
                  ot(tt.target.checked)
                }
              }), Wt("thumbnail:agreeToUploadPolicy")]
            }), rt && !nt && (0, lt.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: Wt("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function Ft(tt) {
      let {
        imageUrl: jt,
        thumbnailName: bt,
        onClose: dt
      } = tt;
      const {
        t: qt
      } = (0, Dt.J)();
      return (0, lt.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, lt.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: qt("thumbnail:deleteThumbnail")
        }), (0, lt.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== jt && (0, lt.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: jt,
            alt: bt
          }), (0, lt.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: bt
          })]
        }), (0, lt.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: qt("thumbnail:deleteThumbnailConfirmation")
        }), (0, lt.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, lt.jsxs)(Kt.H, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => dt(!0),
            children: [(0, lt.jsx)(Jt.d, {
              name: "trash-can"
            }), " ", qt("general:delete")]
          }), (0, lt.jsx)(Kt.j, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => dt(!1),
            children: qt("general:cancel")
          })]
        })]
      })
    }
    var yt = bt(193);
    const Lt = ["thumbnail:policyFollowGuidelines"],
      kt = {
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
          policyRows: Lt,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Lt,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Lt,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function ft(tt) {
      let {
        rejectedThumbnails: jt,
        isAcknowledging: bt,
        onAcknowledge: dt
      } = tt;
      const {
        t: qt
      } = (0, Dt.J)();
      return (0, lt.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, lt.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: qt("thumbnail:rejectedByModerators")
        }), jt.map((tt => (0, lt.jsx)(wt, {
          rejected: tt
        }, tt.thumbnail.id))), (0, lt.jsx)(Kt.q, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: dt,
          disabled: bt,
          children: bt ? (0, lt.jsx)(Qt.b, {}) : qt("thumbnail:gotIt")
        })]
      })
    }

    function wt(tt) {
      var jt;
      let {
        rejected: {
          thumbnail: bt,
          rejection: dt
        }
      } = tt;
      const {
        t: qt
      } = (0, Dt.J)(), Kt = null !== (jt = (0, yt.d)(kt, dt.policyId)) && void 0 !== jt ? jt : kt["custom-game-bad-thumbnail"], Wt = new Date(dt.at).toLocaleDateString();
      return (0, lt.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, lt.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== bt.preview && (0, lt.jsx)("img", {
            src: bt.preview,
            alt: bt.name
          }), null === bt.preview && (0, lt.jsx)(Jt.d, {
            name: "image-slash"
          })]
        }), (0, lt.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, lt.jsx)("div", {
            className: "RejectedThumbnailName",
            children: bt.name
          }), (0, lt.jsx)("div", {
            children: null !== dt.gameName ? qt("thumbnail:rejectedGameAndDate", {
              game: dt.gameName,
              date: Wt
            }) : Wt
          }), null !== dt.reason && (0, lt.jsx)("div", {
            children: qt("creatorModeration:moderatorNote", {
              reason: dt.reason
            })
          }), Kt.policyRows.length > 0 && (0, lt.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Kt.policyRows.map((tt => (0, lt.jsxs)("li", {
              children: [(0, lt.jsx)(Jt.d, {
                name: "x"
              }), (0, lt.jsx)("span", {
                children: qt(tt)
              })]
            }, tt)))
          }), (0, lt.jsxs)("div", {
            children: [null !== Kt.example && null === dt.reason && `${qt(Kt.example)} `, qt(Kt.fix)]
          })]
        })]
      })
    }
    var At = bt(1215);

    function tj(tt) {
      return null !== tt.preview ? tt.preview : tt.approved ? `${At.clientSideServerUrls.s3Url}/${(0,St.f)(tt.id)}` : null
    }

    function jj(tt) {
      return null !== tt.pendingKey ? {
        pendingKey: tt.pendingKey
      } : {
        thumbnailId: tt.id
      }
    }

    function bj(tt) {
      var jt, bt;
      let {
        schematicData: Wt,
        updateSchematicData: Ct,
        publishFormEnabled: Vt,
        onClose: pt
      } = tt;
      const {
        t: Tt
      } = (0, Dt.J)(), {
        userContext: nt,
        isUserContextUpdating: ot
      } = (0, ct.d)(), rt = (0, Ht.e)(), [it, Rt] = (0, dt.useState)([]), [zt, Bt] = (0, dt.useState)([]), [Yt, Nt] = (0, dt.useState)(!0), [vt, Ot] = (0, dt.useState)(!1), [St, mt] = (0, dt.useState)(null !== (jt = Wt.customThumbnailId) && void 0 !== jt ? jt : null), [et, Ut] = (0, dt.useState)(null), Gt = (0, dt.useRef)(null !== (bt = Wt.customThumbnailId) && void 0 !== bt ? bt : null), xt = (0, dt.useRef)(0), ht = (0, dt.useRef)(null), Zt = (0, dt.useRef)(null), Pt = (0, dt.useRef)(null), ut = (0, dt.useRef)(!1);

      function gt(tt, jt) {
        Pt.current && (clearTimeout(Pt.current), Pt.current = null), Ut(tt), null !== tt && jt && (Pt.current = setTimeout((() => {
          Ut(null), Pt.current = null
        }), 5e3))
      }(0, dt.useEffect)((() => () => {
        clearTimeout(Zt.current), clearTimeout(Pt.current)
      }), []);
      const Xt = (0, dt.useCallback)((() => {
        Nt(!0), Mt.c.getOwnedThumbnails(nt).then((tt => {
          const jt = [],
            bt = [];
          for (const dt of tt.thumbnails) dt.rejection ? jt.push({
            thumbnail: dt,
            rejection: dt.rejection
          }) : bt.push(dt);
          jt.sort(((tt, jt) => jt.rejection.at - tt.rejection.at)), bt.sort(((tt, jt) => {
            const bt = tt.approved ? 1 : 0,
              dt = (jt.approved ? 1 : 0) - bt;
            return 0 !== dt ? dt : jt.lastUpdatedAt - tt.lastUpdatedAt
          })), Bt(jt), Rt(bt)
        })).catch((tt => {
          console.error("Failed to fetch thumbnails:", tt)
        })).finally((() => {
          Nt(!1)
        }))
      }), [nt]);
      async function yt(tt, jt, bt) {
        return Mt.c.uploadSchematicThumbnail(nt, tt, jt, bt).then((() => {
          gt({
            text: Tt("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Xt()
        }))
      }

      function Lt() {
        xt.current = Date.now(), Zt.current = null;
        const tt = ht.current;
        ht.current = null, gt({
          text: Tt("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Mt.c.setSchematicThumbnail(nt, Wt.schematicId, tt).then((() => {
          rt.current && (gt({
            text: Tt("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Gt.current = tt, Ct("customThumbnailId", tt), Ct("customThumbnailBlurhash", void 0), Ct("customThumbnailVariants", void 0))
        })).catch((tt => {
          rt.current && (gt({
            text: tt.errorMessageForUser ? Tt(tt.errorMessageForUser, tt.errorMessageTranslationParams) : Tt("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), mt(Gt.current))
        }))
      }

      function kt(tt) {
        mt(tt), ht.current = tt;
        const jt = Date.now() - xt.current;
        jt >= 1e3 ? Lt() : (gt({
          text: Tt("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Zt.current || (Zt.current = setTimeout((() => {
          Lt()
        }), 1e3 - jt)))
      }
      return (0, dt.useEffect)((() => {
        !1 === ot && Xt()
      }), [ot, Xt]), (0, lt.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, lt.jsxs)("div", {
          className: "SectionTitle",
          children: [Tt("thumbnail:gameThumbnail"), et && (0, lt.jsx)("span", {
            className: It()("ThumbnailActionMsg", `ThumbnailActionMsg--${et.type}`),
            children: et.text
          })]
        }), (0, lt.jsxs)("div", {
          className: "SectionBody",
          children: [zt.length > 0 && (0, lt.jsx)(ft, {
            rejectedThumbnails: zt,
            isAcknowledging: vt,
            onAcknowledge: async function() {
              Ot(!0);
              const tt = await Promise.allSettled(zt.map((tt => {
                let {
                  thumbnail: jt
                } = tt;
                return Mt.c.deleteSchematicThumbnail(nt, jj(jt))
              })));
              if (!rt.current) return;
              Ot(!1);
              const jt = tt.filter((tt => "rejected" === tt.status));
              jt.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", jt), gt({
                text: Tt("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Xt()
            }
          }), (0, lt.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, lt.jsxs)("div", {
              className: It()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === St
              }),
              onClick: () => kt(null),
              children: [(0, lt.jsx)(st.d, {
                game: {
                  schematicId: Wt.schematicId,
                  imageBlurhash: Wt.imageBlurhash
                }
              }), (0, lt.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Tt("general:default")
              })]
            }), Yt && (0, lt.jsx)(Qt.b, {}), it.map((tt => {
              var jt;
              const bt = tj(tt);
              return (0, lt.jsxs)("div", {
                className: It()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: tt.approved && St === tt.id,
                  ThumbnailGridItemPending: !tt.approved
                }),
                onClick: () => {
                  tt.approved && kt(tt.id)
                },
                children: [null !== bt && (0, lt.jsx)("img", {
                  src: bt,
                  alt: tt.name
                }), (0, lt.jsx)(Kt.H, {
                  className: "ThumbnailDeleteButton",
                  onClick: jt => async function(tt, jt) {
                    tt.stopPropagation();
                    const bt = await qt.NotificationProvider.showCustomPopup({
                        body: tt => (0, lt.jsx)(Ft, {
                          imageUrl: tj(jt),
                          thumbnailName: jt.name,
                          onClose: jt => {
                            jt && (ut.current = !0), tt()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: pt
                      }).getResult(),
                      dt = ut.current;
                    ut.current = !1, dt && !0 === bt && (rt.current && gt({
                      text: Tt("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Mt.c.deleteSchematicThumbnail(nt, jj(jt)).then((() => {
                      rt.current && (gt({
                        text: Tt("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== jt.id && Gt.current === jt.id && kt(null), Xt())
                    })).catch((tt => {
                      rt.current && gt({
                        text: tt.errorMessageForUser ? Tt(tt.errorMessageForUser, tt.errorMessageTranslationParams) : Tt("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(jt, tt),
                  children: (0, lt.jsx)(Jt.d, {
                    name: "trash-can"
                  })
                }), tt.approved && (0, lt.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: tt.name
                }), !tt.approved && (0, lt.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, lt.jsx)(Jt.d, {
                    name: "hourglass-clock"
                  })
                }), !tt.approved && (0, lt.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [tt.name, (0, lt.jsx)("br", {}), Tt("thumbnail:pendingApproval")]
                })]
              }, null !== (jt = tt.id) && void 0 !== jt ? jt : tt.pendingKey)
            })), (0, lt.jsxs)("div", {
              className: It()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Vt
              }),
              onClick: () => {
                Vt && function(tt) {
                  let {
                    schematicId: jt,
                    ownedThumbnailCount: bt,
                    onThumbnailReady: dt,
                    onClose: Kt
                  } = tt;
                  qt.NotificationProvider.showCustomPopup({
                    body: tt => (0, lt.jsx)(Et, {
                      schematicId: jt,
                      ownedThumbnailCount: bt,
                      onClose: tt,
                      onThumbnailReady: dt
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Kt,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Wt.schematicId,
                  ownedThumbnailCount: it.length,
                  onThumbnailReady: yt,
                  onClose: pt
                })
              },
              children: [(0, lt.jsx)(Jt.d, {
                name: "plus"
              }), (0, lt.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Tt("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var dj = bt(2316),
      qj = bt(5917),
      Kj = bt(5919),
      Wj = bt(5956);

    function Dj(tt) {
      let {
        schematicData: jt,
        setTexturePack: bt,
        initializeTexturePack: qt,
        publishFormEnabled: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Dt.J)(), [Qt, Ct] = (0, dt.useState)(null), [Jt, Vt] = (0, dt.useState)(null), [pt, Tt] = (0, dt.useState)(!1), nt = (0, Ht.e)(), ot = Kt && !pt, rt = jt.customTexturePackKey;

      function it(tt) {
        var jt;
        Ct(tt.metaData.id), Vt(null !== (jt = tt.metaData.fromFolderName) && void 0 !== jt ? jt : null), (tt.metaData.id !== dj.v.CUSTOM || tt.metaData.fromFolderName) && bt(tt)
      }
      return (0, dt.useEffect)((() => {
        rt && (Tt(!0), (0, qj.e)(rt).then((tt => {
          var jt;
          nt.current && (tt ? (Ct(tt.metaData.id), Vt(null !== (jt = tt.metaData.fromFolderName) && void 0 !== jt ? jt : null), qt(tt)) : console.error(`No texture pack at ${rt}`))
        })).catch((tt => {
          console.error("Error fetching texture pack: ", tt)
        })).finally((() => {
          Tt(!1)
        })))
      }), [rt, qt, nt]), (0, lt.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, lt.jsx)("div", {
          className: "SectionTitle",
          children: Wt("customTexturePack:customTexturePack")
        }), (0, lt.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, lt.jsx)("div", {
            className: It()("TexturePack", {
              Selected: null === Qt && !pt,
              Disabled: !ot
            }),
            onClick: () => {
              ot && (Ct(null), bt(null), Vt(null))
            },
            children: (0, lt.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(dj.v).map((tt => (0, lt.jsx)(Kj.d, {
            id: tt,
            isSelected: tt === Qt,
            setSelected: it,
            disabled: !ot
          }, tt)))]
        }), Qt === dj.v.CUSTOM && (0, lt.jsx)(Wj.e, {
          folderName: Jt,
          onTexturePackUpdated: it,
          disabled: !ot,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var aj = bt(5992);

    function Qj(tt) {
      var jt;
      let {
        gameCategory: bt,
        setGameCategory: dt,
        disabled: qt
      } = tt;
      const Wt = null !== (jt = (0, Tt.lb)(bt)) && void 0 !== jt ? jt : "other";
      return (0, lt.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, lt.jsx)(it.d, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: qt,
          children: (0, lt.jsx)(Rt.e, {
            options: Tt._.map((tt => ({
              value: tt,
              label: Tt.Y[tt]
            }))),
            value: Wt,
            onChange: tt => {
              tt.value !== Wt && dt(Tt.T[tt.value][0])
            }
          })
        }), (0, lt.jsx)(it.d, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: qt,
          children: (0, lt.jsx)("div", {
            className: "GameCategoryOptions",
            children: Tt.T[Wt].map((tt => (0, lt.jsx)(Kt.P, {
              active: tt === bt,
              onClick: () => {
                dt(tt)
              },
              children: (0, Tt.hb)(tt)
            }, tt)))
          })
        })]
      })
    }
    var Cj = bt(5869);

    function Jj(tt) {
      let {
        editor: jt,
        onClose: bt
      } = tt;
      const {
        t: dt
      } = (0, Dt.J)(), {
        schematicData: qt,
        updateSchematicData: Kt,
        publishFormEnabled: Qt,
        formEnabled: Ct
      } = jt;
      return (0, lt.jsxs)(lt.Fragment, {
        children: [(0, lt.jsxs)(Bt, {
          icon: "pen-to-square",
          title: dt("worldBuilder:basicsSection"),
          disabled: !Ct,
          children: [(0, lt.jsx)(Yt, {
            label: dt("general:name"),
            caption: dt("worldBuilder:schematicNameTagsHint"),
            children: (0, lt.jsx)(Wt.c, {
              className: "SchematicPageName",
              defaultValue: qt.name,
              onValueChange: tt => Kt("name", tt),
              placeholderText: dt("worldBuilder:schematicNamePlaceholder"),
              maxLength: Vt.kb
            })
          }), (0, lt.jsx)(Yt, {
            label: dt("general:description"),
            children: (0, lt.jsx)(Wt.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: qt.description,
              onValueChange: tt => Kt("description", tt),
              placeholderText: dt("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Vt.ib
            })
          }), (0, lt.jsx)(Qj, {
            gameCategory: qt.gameCategory,
            setGameCategory: tt => Kt("gameCategory", tt),
            disabled: !Qt
          }), !0 === qt.gamePublished && (0, lt.jsx)(bj, {
            schematicData: qt,
            updateSchematicData: Kt,
            publishFormEnabled: Qt,
            onClose: function() {
              null === bt || void 0 === bt || bt()
            }
          }), (0, lt.jsx)(Cj.d, {})]
        }), (0, lt.jsx)(vt, {
          schematicData: qt,
          updateSchematicData: Kt,
          publishFormEnabled: Qt,
          formEnabled: Ct
        }), !0 === qt.gamePublished && (0, lt.jsx)(Bt, {
          icon: "palette",
          title: dt("worldBuilder:texturePackSection"),
          disabled: !Ct,
          children: (0, lt.jsx)(Dj, {
            schematicData: qt,
            setTexturePack: jt.setTexturePack,
            initializeTexturePack: jt.initializeTexturePack,
            publishFormEnabled: Qt
          })
        })]
      })
    }

    function Vj(tt) {
      let {
        editor: jt
      } = tt;
      const {
        t: bt
      } = (0, Dt.J)(), {
        schematicData: dt,
        formEnabled: qt,
        hasUnsavedChanges: Wt,
        publishSuspendedUntil: Vt
      } = jt, pt = (0, Ut.g)(), It = !0 === dt.gamePublished ? Vt : null, Tt = qt && Wt && null === It;
      return (0, lt.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== It && (0, lt.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: pt(It)
        }), qt && Wt && null === It && (0, lt.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, lt.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), bt("worldBuilder:unsavedChanges")]
        }), (0, lt.jsx)(Ct.f, {
          tooltipInner: (0, lt.jsx)("div", {
            className: "SaveButtonTooltip",
            children: bt(qt && !Wt ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, lt.jsxs)(Kt.f, {
            className: "SaveChangesButton",
            onClick: () => jt.saveSchematic(dt.gamePublished),
            disabled: !Tt,
            children: [(0, lt.jsxs)("span", {
              className: qt ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, lt.jsx)(Jt.d, {
                name: "wrench"
              }), " ", bt("worldBuilder:saveChanges")]
            }), !qt && (0, lt.jsx)(Qt.b, {})]
          })
        })]
      })
    }

    function pj(tt) {
      let {
        schematic: jt,
        onSchematicUpdate: bt,
        onClose: qt,
        inSourceWorld: Wt
      } = tt;
      const {
        t: Qt
      } = (0, Dt.J)();

      function Ct() {
        null === qt || void 0 === qt || qt()
      }
      const Jt = (0, aj.d)(jt, {
        onNavigateAway: Ct,
        inSourceWorld: Wt
      });
      return (0, dt.useEffect)((() => {
        null === bt || void 0 === bt || bt(Jt.schematicData)
      }), [Jt.schematicData, bt]), (0, lt.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, lt.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, lt.jsx)(Kt.d, {
            onClick: Ct,
            children: Qt("worldBuilder:back")
          }), (0, lt.jsx)(Bt, {
            icon: "rocket-launch",
            title: Qt("worldBuilder:actionsSection"),
            disabled: !Jt.formEnabled,
            children: (0, lt.jsx)(Ot.e, {
              editor: Jt
            })
          }), (0, lt.jsx)(Jj, {
            editor: Jt,
            onClose: Ct
          })]
        }), (0, lt.jsx)(Vj, {
          editor: Jt
        })]
      })
    }

    function Ij(tt) {
      let {
        schematic: jt,
        onSchematicUpdate: bt,
        onClose: dt,
        inSourceWorld: Kt
      } = tt;
      qt.NotificationProvider.showCustomPopup({
        body: tt => (0, lt.jsx)(pj, {
          schematic: jt,
          onSchematicUpdate: bt,
          onClose: tt,
          inSourceWorld: Kt
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: dt,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  5866: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => It
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(1204),
      Wt = bt(1434),
      Dt = bt(1545),
      Qt = bt(1473),
      Ct = bt(1427),
      Jt = bt(5869),
      Vt = bt(5880),
      pt = bt(1317);

    function It(tt) {
      let {
        editor: jt,
        className: bt,
        publishRefusal: dt = null
      } = tt;
      const {
        t: It
      } = (0, Kt.J)(), {
        schematicData: Tt,
        formEnabled: nt,
        publishFormEnabled: ot,
        publishSuspendedUntil: rt
      } = jt, it = !nt || !ot, Rt = (0, Vt.g)();
      return (0, pt.jsxs)("div", {
        className: qt()("PublishButtonContainer", bt),
        children: [jt.canEditSourceWorld && (0, pt.jsxs)(Dt.f, {
          onClick: jt.editSourceWorld,
          disabled: it,
          children: [(0, pt.jsx)(Wt.d, {
            name: "edit"
          }), " ", It("worldBuilder:editSourceWorld")]
        }), !Tt.gamePublished && (0, pt.jsx)(Qt.f, {
          tooltipInner: (0, pt.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== dt && void 0 !== dt ? dt : It("worldBuilder:publishAsGameDescription")
          }),
          children: (0, pt.jsxs)(Dt.q, {
            onClick: () => jt.saveSchematic(!0),
            disabled: it || null !== dt || null !== rt,
            children: [(0, pt.jsx)(Wt.d, {
              name: "rocket-launch"
            }), " ", It("worldBuilder:publishAsGame"), " ", (0, pt.jsx)(Wt.d, {
              name: "info-circle"
            })]
          })
        }), !0 === Tt.gamePublished && (0, pt.jsxs)(pt.Fragment, {
          children: [(0, pt.jsx)(Qt.f, {
            tooltipInner: (0, pt.jsx)("div", {
              className: "PublishButtonTooltip",
              children: It("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, pt.jsxs)(Dt.H, {
              onClick: jt.unpublishSchematic,
              disabled: it,
              children: [(0, pt.jsx)(Wt.d, {
                name: "rocket-launch"
              }), " ", It("worldBuilder:unpublishAsGame"), " ", (0, pt.jsx)(Wt.d, {
                name: "info-circle"
              })]
            })
          }), (0, pt.jsxs)(Dt.f, {
            onClick: jt.playGame,
            disabled: it,
            children: [(0, pt.jsx)(Wt.d, {
              name: "joystick"
            }), " ", It("general:playGame")]
          })]
        }), !nt && (0, pt.jsx)(Ct.b, {
          loaderType: "Secondary"
        }), !Tt.gamePublished && null !== rt && (0, pt.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Rt(rt)
        }), jt.askingPublishingPolicy && (0, pt.jsx)(Jt.c, {
          onAnswer: jt.answerPublishingPolicy
        })]
      })
    }
  },
  5917: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    var dt = bt(1215);
    async function qt(tt) {
      const jt = await fetch(`${dt.clientSideServerUrls.s3Url}/${tt}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === jt.status || 403 === jt.status) return null;
      if (!jt.ok) throw new Error(`Failed to download the texture pack (${jt.status})`);
      return await jt.json()
    }
  },
  5880: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      f: () => Qt,
      g: () => Ct
    });
    var dt = bt(44),
      qt = bt(1590),
      Kt = bt(1204),
      Wt = bt(1136);

    function Dt() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: jt
      } = (0, Wt.d)(), [bt, Kt] = (0, dt.useState)((() => ({
        loading: tt && jt.isLoggedIn(),
        eligibility: null
      })));
      if ((0, dt.useEffect)((() => {
          if (!tt || !jt.isLoggedIn()) return void Kt({
            loading: !1,
            eligibility: null
          });
          let bt = !1;
          return qt.c.getCreatorEligibility(jt).then((tt => {
            bt || Kt({
              loading: !1,
              eligibility: tt
            })
          })).catch((tt => {
            console.warn("Failed to load creator eligibility", tt), bt || Kt({
              loading: !1,
              eligibility: null
            })
          })), () => {
            bt = !0
          }
        }), [jt, tt]), null === bt.eligibility) return bt;
      const Dt = Date.now(),
        {
          thumbnailUploadWait: Qt,
          publishSuspendedUntil: Ct
        } = bt.eligibility;
      return {
        loading: bt.loading,
        eligibility: {
          thumbnailUploadWait: null !== Qt && Qt.until > Dt ? Qt : null,
          publishSuspendedUntil: null !== Ct && Ct > Dt ? Ct : null
        }
      }
    }

    function Qt() {
      const {
        t: tt,
        selectedLanguage: jt
      } = (0, Kt.J)();
      return (bt, dt) => tt(bt, {
        date: (0, Kt.h)(jt.code, bt, dt, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Ct() {
      const {
        t: tt,
        selectedLanguage: jt
      } = (0, Kt.J)();
      return bt => {
        const dt = "worldBuilder:publishSuspended";
        return tt(dt, {
          date: (0, Kt.h)(jt.code, dt, bt, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  5992: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Rt
    });
    var dt = bt(44),
      qt = bt(1412),
      Kt = bt(1076),
      Wt = bt(142),
      Dt = bt(2961),
      Qt = bt(1639),
      Ct = bt(16),
      Jt = bt(2063),
      Vt = bt(1590),
      pt = bt(5329),
      It = bt(1461),
      Tt = bt(2001),
      nt = bt(1136),
      ot = bt(1600),
      rt = bt(5880);

    function it(tt, jt) {
      return {
        schematicId: tt.schematicId,
        name: tt.name,
        description: tt.description,
        gamePublished: jt,
        gameCategory: tt.gameCategory,
        defaultGamemode: tt.defaultGamemode,
        voidDeathHeight: tt.voidDeathHeight,
        disableKeepInventory: tt.disableKeepInventory,
        disableTpRequests: tt.disableTpRequests,
        disableLobbySpawn: tt.disableLobbySpawn,
        disableMobs: tt.disableMobs,
        disableSpawnProtection: tt.disableSpawnProtection,
        disableFallDamage: tt.disableFallDamage,
        worldBorder: tt.worldBorder,
        hideLobbyCode: tt.hideLobbyCode,
        enableSmpMarketplace: tt.enableSmpMarketplace,
        enableSurvivalGuns: tt.enableSurvivalGuns,
        enableSpawnReset: tt.enableSpawnReset,
        enableDayNight: tt.enableDayNight,
        persistWorld: tt.persistWorld,
        persistInventory: tt.persistInventory,
        enableFluidFlow: tt.enableFluidFlow
      }
    }

    function Rt(tt) {
      var jt, bt;
      let {
        onNavigateAway: Rt,
        inSourceWorld: zt = !1,
        canManage: lt = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Bt
      } = (0, nt.d)(), Yt = (0, ot.useNavigatePreserveSearch)(), [Nt, vt] = (0, dt.useState)({
        ...tt
      }), [Ot, St] = (0, dt.useState)("Enter"), [Mt, Ht] = (0, dt.useState)(void 0), [ct, st] = (0, dt.useState)(!1), mt = (0, dt.useRef)(it(tt, tt.gamePublished)), et = (0, dt.useRef)(void 0), Ut = "Enter" === Ot, Gt = null !== (jt = null === (bt = (0, rt.d)(lt).eligibility) || void 0 === bt ? void 0 : bt.publishSuspendedUntil) && void 0 !== jt ? jt : null, xt = Bt.playerHasRank("developer") || Bt.playerHasRank("admin") || "Enter" === Ot && !1 !== Nt.schematicContainsSpawnBlock, ht = void 0 !== Mt && Mt !== et.current || JSON.stringify(it(Nt, Nt.gamePublished)) !== JSON.stringify(mt.current);

      function Zt(tt, jt) {
        vt((bt => ({
          ...bt,
          [tt]: jt
        })))
      }
      const Pt = (0, dt.useCallback)((tt => {
        et.current = tt, Ht(tt)
      }), []);

      function ut() {
        return (0, Qt.r)((0, Kt.v)(Nt.schematicId), Nt)
      }

      function gt(tt, jt) {
        St("Loading");
        const bt = it(Nt, tt),
          dt = Mt !== et.current ? Mt : void 0;
        Vt.c.updateSchematic(Bt, bt, dt, jt).then((jt => {
          let {
            customTexturePackKey: dt
          } = jt;
          St("Success"), Zt("customTexturePackKey", dt), mt.current = bt, et.current = void 0, Ht(void 0), !tt || Nt.gamePublished || Rt || Tt.l.showGamePublished(Nt.name, ut()), setTimeout((() => {
            Zt("gamePublished", tt), St("Enter")
          }), 1e3)
        })).catch((tt => {
          if (tt instanceof Wt.e && tt.errorMessageForUser === Dt.B && void 0 === jt) return St("Enter"), void st(!0);
          var bt;
          (console.error("Failed to save schematic:", tt), St("Error"), tt instanceof Wt.e && tt.errorMessageForUser) && It.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: tt.errorMessageForUser,
            textOpts: {
              subtitle: null !== (bt = tt.errorMessageTranslationParams) && void 0 !== bt ? bt : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            St("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Nt,
        updateSchematicData: Zt,
        setTexturePack: Ht,
        initializeTexturePack: Pt,
        updateState: Ot,
        formEnabled: Ut,
        publishFormEnabled: xt,
        hasUnsavedChanges: ht,
        publishSuspendedUntil: Gt,
        canEditSourceWorld: !zt,
        saveSchematic: gt,
        unpublishSchematic: function() {
          It.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((tt => {
            !0 === tt && gt(!1)
          }))
        },
        askingPublishingPolicy: ct,
        answerPublishingPolicy: function(tt) {
          st(!1), tt && gt(!0, Dt.C)
        },
        editSourceWorld: function() {
          St("Loading"), pt.c.getSourceWorld(Nt.schematicId).then((tt => {
            Jt.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Ct.j)("other"), Yt((0, qt.e)("classic", tt)), null === Rt || void 0 === Rt || Rt()
          })).catch((tt => {
            console.error("Failed to get source world:", tt), St("Error"), setTimeout((() => {
              St("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Jt.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Yt(ut()), null === Rt || void 0 === Rt || Rt()
        }
      }
    }
  },
  5739: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      f: () => pt,
      i: () => Qt,
      j: () => Tt,
      m: () => Ct,
      o: () => It
    });
    var dt = bt(5747),
      qt = bt(5751);
    const Kt = !1,
      Wt = dt.g.map((tt => {
        const jt = [];
        for (let Kt = 1; Kt <= tt.reach; Kt++) jt.push(qt.h[(0, dt.f)(tt.source, Kt)].id);
        const bt = "water" === tt.family;
        return Object.freeze({
          name: tt.kind,
          family: tt.family,
          reach: tt.reach,
          stepTicks: bt ? 5 : 10,
          slopeDistance: bt ? 4 : 2,
          sourceId: qt.h[tt.source].id,
          fallingId: qt.h[(0, dt.d)(tt.source)].id,
          flowingIds: Object.freeze(jt),
          makesSources: bt,
          stillId: qt.h[tt.still].id
        })
      })),
      Dt = new Map;
    for (const nt of Wt) Dt.set(nt.sourceId, Object.freeze({
      kind: nt,
      state: "source",
      distance: 0
    })), Dt.set(nt.fallingId, Object.freeze({
      kind: nt,
      state: "falling",
      distance: 0
    })), nt.flowingIds.forEach(((tt, jt) => {
      Dt.set(tt, Object.freeze({
        kind: nt,
        state: "flowing",
        distance: jt + 1
      }))
    }));

    function Qt(tt) {
      return Wt.find((jt => jt.name === tt))
    }

    function Ct(tt) {
      return null === tt ? void 0 : Dt.get(tt)
    }
    const Jt = new Uint8Array(65536);
    for (const [nt, ot] of Dt) Jt[nt] = "source" === ot.state ? 1 : 2;
    const Vt = new Map;
    for (const nt of Wt) Vt.set(nt.stillId, nt.family);

    function pt(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = Ct(tt)) || void 0 === bt ? void 0 : bt.kind.family) && void 0 !== jt ? jt : It(tt)
    }

    function It(tt) {
      var jt;
      return null === tt ? null : null !== (jt = Vt.get(tt)) && void 0 !== jt ? jt : null
    }
    qt.h.Obsidian.id, qt.h["Messy Stone"].id;

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let tt = 0;
        for (const jt of Wt) tt = Math.max(tt, jt.stillId, jt.sourceId, jt.fallingId, ...jt.flowingIds);
        return tt
      }() + 1;
      const jt = new Uint8Array(tt);
      for (const bt of Wt) {
        const dt = ("water" === bt.family ? 1 : 2) << 4;
        for (const qt of [bt.stillId, bt.sourceId, bt.fallingId, ...bt.flowingIds]) qt < tt && (jt[qt] = dt)
      }
      return jt
    }
  },
  5728: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);