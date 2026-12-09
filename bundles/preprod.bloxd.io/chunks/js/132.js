export const id = 132;
export const ids = [132];
export const modules = {
  7264: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => mt,
      g: () => kt,
      k: () => Tt
    });
    ht(7269);
    var Lt = ht(1418),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1646),
      Ut = (ht(64), ht(6176)),
      Gt = ht(1679),
      et = ht(1504);

    function kt(tt) {
      let {
        children: pt,
        label: ht,
        className: Rt,
        circleInfoText: Ut,
        disabled: kt,
        onLabelClick: mt
      } = tt;
      const {
        t: Tt
      } = (0, Lt.A)(), Ot = (0, et.jsxs)("div", {
        className: At()("Label", {
          ClickableLabel: void 0 !== mt
        }),
        onClick: mt,
        children: [Tt(ht), Ut && (0, et.jsx)(Gt.e, {
          name: "circle-info"
        })]
      });
      return (0, et.jsxs)("div", {
        className: At()("LabeledInput", {
          [Rt]: Rt,
          DisabledLabelInput: kt
        }),
        children: [Ut && (0, et.jsx)(bt.d, {
          tooltipInner: (0, et.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Tt(Ut)
          }),
          children: Ot
        }), !Ut && Ot, pt]
      })
    }

    function mt(tt) {
      let {
        checked: pt,
        setChecked: ht,
        disabled: Lt = !1
      } = tt;
      return (0, et.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Lt || void 0,
        onClick: tt => {
          Lt || ht(!pt)
        },
        children: (0, et.jsx)(Ut.d, {
          checked: pt,
          onChange: tt => {
            ht(tt.target.checked)
          },
          disabled: Lt
        })
      })
    }

    function Tt(tt) {
      let {
        checked: pt,
        setChecked: ht,
        disabled: Lt
      } = tt;
      return (0, et.jsx)("div", {
        className: At()("SwitchContainer", {
          SwitchContainerDisabled: Lt
        }),
        onClick: () => {
          Lt || ht(!pt)
        },
        children: (0, et.jsx)(Ut.d, {
          className: "SwitchCheckbox",
          checked: pt,
          onChange: tt => {
            ht(tt.target.checked)
          },
          disabled: !!Lt
        })
      })
    }
  },
  7274: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(6550),
      bt = ht(1418),
      Ut = ht(1504);
    const Gt = [...At.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function et(tt) {
      const {
        disabled: pt,
        hideWrapper: ht
      } = tt, {
        t: Lt
      } = (0, bt.A)(), et = tt.advancedMode ? Gt.map((pt => [pt, tt.callbacks[pt]])) : At.j.map((pt => [pt, tt.callbacks[pt]])), mt = (0, Ut.jsx)("div", {
        className: Rt()("PluginsGrid", {
          SectionBody: !ht
        }),
        children: et.map((tt => {
          let [ht, Lt] = tt;
          return (0, Ut.jsx)(kt, {
            plugin: ht,
            callbacks: Lt,
            disabled: pt
          }, ht)
        }))
      });
      return ht ? mt : (0, Ut.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Ut.jsx)("div", {
          className: "SectionTitle",
          children: Lt("worldBuilder:pluginsSection")
        }), mt]
      })
    }

    function kt(tt) {
      let {
        plugin: pt,
        callbacks: {
          isEnabled: ht,
          RD: Lt
        },
        disabled: At
      } = tt;
      const {
        t: Gt
      } = (0, bt.A)(), et = ht();
      return (0, Ut.jsxs)("div", {
        className: Rt()("PluginCard", {
          PluginCardEnabled: et,
          PluginCardDisabledForm: At
        }),
        "data-pad-focusable": !0,
        "aria-disabled": At || void 0,
        onClick: () => {
          At || Lt(!et)
        },
        children: [(0, Ut.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Ut.jsx)("img", {
            src: `/textures/games/classic/customGames/${pt}.png`,
            alt: pt
          })
        }), (0, Ut.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Ut.jsx)("div", {
            className: "PluginCardTitle",
            children: Gt(mt[pt])
          }), (0, Ut.jsx)("div", {
            className: "PluginCardDescription",
            children: Gt(Tt[pt])
          })]
        }), (0, Ut.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Gt(et ? "general:on" : "general:off")
        })]
      })
    }
    const mt = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Tt = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7288: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1418),
      bt = ht(1679),
      Ut = ht(1504);

    function Gt(tt) {
      let {
        textKey: pt,
        allowed: ht
      } = tt;
      const {
        t: Lt
      } = (0, At.A)();
      return (0, Ut.jsxs)("li", {
        className: Rt()("PolicyListItem", ht ? "Allowed" : "NotAllowed"),
        children: [(0, Ut.jsx)(bt.e, {
          name: ht ? "check" : "x"
        }), (0, Ut.jsx)("span", {
          children: Lt(pt)
        })]
      })
    }

    function et(tt) {
      let {
        allowed: pt,
        notAllowed: ht
      } = tt;
      return (0, Ut.jsxs)("ul", {
        className: "PolicyList",
        children: [pt.map((tt => (0, Ut.jsx)(Gt, {
          textKey: tt,
          allowed: !0
        }, tt))), ht.map((tt => (0, Ut.jsx)(Gt, {
          textKey: tt,
          allowed: !1
        }, tt)))]
      })
    }
  },
  7285: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => It,
      f: () => Qt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(77),
      Ut = ht(3672),
      Gt = ht(1418),
      et = ht(7264),
      kt = ht(1679),
      mt = ht(1640),
      Tt = ht(1762),
      Ot = ht(6501),
      rt = ht(7288),
      ft = ht(1504);

    function Kt(tt) {
      return (0, bt.createPortal)((0, ft.jsx)(mt.e, {
        ...tt
      }), document.body)
    }
    const it = Ut.G.map((tt => `worldBuilder:publishingPolicy_${tt}`)),
      qt = Object.keys(Ut.I).map((tt => `worldBuilder:publishingPolicy_${tt}`));

    function ot(tt) {
      let {
        onScrolledToEnd: pt
      } = tt;
      const ht = (0, Lt.useRef)(null),
        {
          after: Rt
        } = (0, Ot.e)(ht, "y");
      return (0, Lt.useEffect)((() => {
        Rt || null === pt || void 0 === pt || pt()
      }), [Rt, pt]), (0, ft.jsx)("div", {
        ref: ht,
        className: At()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: Rt
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, ft.jsx)(rt.e, {
          allowed: it,
          notAllowed: qt
        })
      })
    }

    function It(tt) {
      let {
        onAnswer: pt
      } = tt;
      const [ht, Rt] = (0, Lt.useState)(!1), [At, bt] = (0, Lt.useState)(!1), Ut = (0, Lt.useCallback)((() => {
        bt(!0)
      }), []);
      return (0, ft.jsx)(Kt, {
        close: () => {
          pt(!1)
        },
        disableExitButton: !0,
        body: (0, ft.jsxs)(mt.k, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !ht,
            onClick: () => {
              pt(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              pt(!1)
            }
          },
          children: [(0, ft.jsx)(ot, {
            onScrolledToEnd: Ut
          }), (0, ft.jsx)(et.g, {
            className: "PublishingPolicyAgree",
            label: At ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !At,
            onLabelClick: () => {
              Rt(!ht)
            },
            children: (0, ft.jsx)(et.c, {
              checked: ht,
              setChecked: Rt,
              disabled: !At
            })
          })]
        })
      })
    }

    function Qt() {
      const {
        t: tt
      } = (0, Gt.A)(), [pt, ht] = (0, Lt.useState)(!1);
      return (0, ft.jsxs)(ft.Fragment, {
        children: [(0, ft.jsxs)(Tt.S, {
          className: "PublishingPolicyLink",
          onClick: () => {
            ht(!0)
          },
          children: [(0, ft.jsx)(kt.e, {
            name: "shield-halved"
          }), " ", tt("worldBuilder:publishingPolicy")]
        }), pt && (0, ft.jsx)(Kt, {
          close: () => {
            ht(!1)
          },
          body: (0, ft.jsx)(mt.k, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, ft.jsx)(ot, {})
          })
        })]
      })
    }
  },
  7258: (tt, pt, ht) => {
    ht.d(pt, {
      h: () => Tp,
      c: () => mp,
      e: () => kp,
      j: () => Op
    });
    var Lt = ht(64),
      Rt = ht(1631),
      At = ht(1762),
      bt = ht(2084),
      Ut = ht(1418),
      Gt = ht(1771),
      et = ht(1646),
      kt = ht(1679),
      mt = ht(417),
      Tt = ht(1330),
      Ot = ht.n(Tt),
      rt = ht(424),
      ft = ht(6550),
      Kt = ht(752),
      it = ht(7264),
      qt = ht(5494),
      ot = ht(7274),
      It = ht(1504);

    function Qt(tt) {
      let {
        icon: pt,
        title: ht,
        disabled: Lt,
        children: Rt
      } = tt;
      return (0, It.jsxs)("div", {
        className: Ot()("ManageCard", {
          ManageCardDisabled: Lt
        }),
        children: [(0, It.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, It.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, It.jsx)(kt.e, {
              name: pt
            })
          }), (0, It.jsx)("div", {
            children: (0, It.jsx)("h2", {
              className: "ManageCardTitle",
              children: ht
            })
          })]
        }), (0, It.jsxs)("div", {
          className: "ManageCardBody",
          children: [Rt, Lt && (0, It.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Yt(tt) {
      let {
        label: pt,
        caption: ht,
        children: Lt
      } = tt;
      return (0, It.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, It.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: pt
        }), Lt, ht && (0, It.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: ht
        })]
      })
    }

    function Bt(tt) {
      let {
        label: pt,
        caption: ht,
        disabled: Lt,
        children: Rt
      } = tt;
      return (0, It.jsxs)("div", {
        className: Ot()("ManageField", {
          ManageFieldDisabled: Lt
        }),
        children: [(0, It.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, It.jsx)("div", {
            className: "ManageFieldLabel",
            children: pt
          }), (0, It.jsx)("div", {
            className: "ManageFieldCaption",
            children: ht
          })]
        }), (0, It.jsx)("div", {
          className: "ManageFieldControl",
          children: Rt
        })]
      })
    }

    function Dt(tt) {
      var pt, ht;
      let {
        schematicData: Lt,
        updateSchematicData: Rt,
        publishFormEnabled: At,
        formEnabled: bt
      } = tt;
      const {
        t: Gt
      } = (0, Ut.A)(), et = !At, kt = {
        tpRequests: {
          isEnabled: () => !Lt.disableTpRequests,
          RD: tt => Rt("disableTpRequests", !tt)
        },
        spawnProtection: {
          isEnabled: () => !Lt.disableSpawnProtection,
          RD: tt => Rt("disableSpawnProtection", !tt)
        },
        spawnReset: {
          isEnabled: () => !!Lt.enableSpawnReset,
          RD: tt => Rt("enableSpawnReset", tt)
        },
        smpMarketplace: {
          isEnabled: () => !!Lt.enableSmpMarketplace,
          RD: tt => Rt("enableSmpMarketplace", tt)
        },
        survivalGuns: {
          isEnabled: () => !!Lt.enableSurvivalGuns,
          RD: tt => Rt("enableSurvivalGuns", tt)
        },
        fallDamage: {
          isEnabled: () => !Lt.disableFallDamage,
          RD: tt => Rt("disableFallDamage", !tt)
        },
        dayNight: {
          isEnabled: () => !!Lt.enableDayNight,
          RD: tt => Rt("enableDayNight", tt)
        }
      };
      return (0, It.jsxs)(It.Fragment, {
        children: [!1 === Lt.schematicContainsSpawnBlock && (0, It.jsx)("div", {
          className: "ManageWarningBanner",
          children: Gt("worldBuilder:mustContainSpawnBlock")
        }), (0, It.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, It.jsxs)(Qt, {
            icon: "globe",
            title: Gt("worldBuilder:worldRulesSection"),
            disabled: !bt,
            children: [(0, It.jsx)(Bt, {
              label: Gt("classic:defaultGamemode"),
              caption: Gt("classic:defaultGamemodeDescription"),
              disabled: et,
              children: (0, It.jsx)(qt.c, {
                controlClassName: "ManageDropdown",
                options: ft.F.map((tt => ({
                  value: tt,
                  label: rt.u[tt]
                }))),
                value: Lt.defaultGamemode,
                onChange: tt => Rt("defaultGamemode", tt.value)
              })
            }), (0, It.jsx)(Bt, {
              label: Gt("classic:voidDeathHeight"),
              caption: Gt("classic:voidDeathHeightDescription"),
              disabled: et,
              children: (0, It.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, It.jsx)("input", {
                  type: "number",
                  max: Kt.H,
                  value: null !== (pt = Lt.voidDeathHeight) && void 0 !== pt ? pt : "",
                  onChange: tt => {
                    const pt = parseInt(tt.target.value);
                    Rt("voidDeathHeight", pt)
                  }
                }), (0, It.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Gt("worldBuilder:blocksUnit")
                })]
              })
            }), (0, It.jsx)(Bt, {
              label: Gt("classic:worldBorder"),
              caption: Gt("classic:worldBorderDescription"),
              disabled: et,
              children: (0, It.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, It.jsx)("input", {
                  type: "number",
                  min: Kt.O,
                  max: Kt.I,
                  placeholder: Gt("worldBuilder:noWorldBorderLimit"),
                  value: null !== (ht = Lt.worldBorder) && void 0 !== ht ? ht : "",
                  onChange: tt => {
                    const pt = parseInt(tt.target.value);
                    Rt("worldBorder", isNaN(pt) ? null : pt)
                  }
                }), (0, It.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Gt("worldBuilder:blocksUnit")
                })]
              })
            }), (0, It.jsx)(Bt, {
              label: Gt("classic:disableMobs"),
              caption: Gt("classic:disableMobsDescription"),
              disabled: et,
              children: (0, It.jsx)(it.k, {
                checked: Lt.disableMobs,
                setChecked: tt => Rt("disableMobs", tt),
                disabled: et
              })
            })]
          }), (0, It.jsxs)(Qt, {
            icon: "user-group",
            title: Gt("worldBuilder:playerAndLobbySection"),
            disabled: !bt,
            children: [(0, It.jsx)(Bt, {
              label: Gt("classic:disableKeepInventory"),
              caption: Gt("classic:disableKeepInventoryDescription"),
              disabled: et,
              children: (0, It.jsx)(it.k, {
                checked: Lt.disableKeepInventory,
                setChecked: tt => Rt("disableKeepInventory", tt),
                disabled: et
              })
            }), (0, It.jsx)(Bt, {
              label: Gt("classic:persistInventory"),
              caption: Gt("classic:persistInventoryDescription"),
              disabled: et,
              children: (0, It.jsx)(qt.c, {
                controlClassName: "ManageDropdown",
                options: ft.l.map((tt => ({
                  value: tt,
                  label: rt.i[tt]
                }))),
                value: Lt.persistInventory,
                onChange: tt => Rt("persistInventory", tt.value)
              })
            }), (0, It.jsx)(Bt, {
              label: Gt("classic:persistWorld"),
              caption: Gt("classic:persistWorldDescription"),
              disabled: et,
              children: (0, It.jsx)(it.k, {
                checked: Lt.persistWorld,
                setChecked: tt => Rt("persistWorld", tt),
                disabled: et
              })
            }), (0, It.jsx)(Bt, {
              label: Gt("classic:disableLobbySpawn"),
              caption: Gt("classic:disableLobbySpawnDescription"),
              disabled: et,
              children: (0, It.jsx)(it.k, {
                checked: Lt.disableLobbySpawn,
                setChecked: tt => Rt("disableLobbySpawn", tt),
                disabled: et
              })
            }), (0, It.jsx)(Bt, {
              label: Gt("classic:hideLobbyCode"),
              caption: Gt("classic:hideLobbyCodeDescription"),
              disabled: et,
              children: (0, It.jsx)(it.k, {
                checked: Lt.hideLobbyCode,
                setChecked: tt => Rt("hideLobbyCode", tt),
                disabled: et
              })
            })]
          })]
        }), (0, It.jsx)(Qt, {
          icon: "layer-group",
          title: Gt("worldBuilder:pluginsSection"),
          disabled: !bt,
          children: (0, It.jsx)(ot.b, {
            callbacks: kt,
            disabled: et,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var Mt = ht(7279),
      Ct = ht(1928),
      jt = ht(1823),
      lt = ht(2680),
      Xt = ht(1345),
      st = ht(7235),
      dt = ht(7298),
      Wt = ht(1766),
      ut = ht(7294),
      Pt = ht(7288);
    const gt = 50,
      Ft = .3;
    async function nt(tt) {
      const pt = await
      function(tt) {
        return new Promise(((pt, ht) => {
          const Lt = new FileReader;
          Lt.onload = () => pt(Lt.result), Lt.onerror = ht, Lt.readAsDataURL(tt)
        }))
      }(tt), ht = await
      function(tt) {
        return new Promise(((pt, ht) => {
          const Lt = new Image;
          Lt.onload = () => pt(Lt), Lt.onerror = () => ht(new Error("Failed to load image")), Lt.src = tt
        }))
      }(pt);
      if (ht.naturalHeight > ht.naturalWidth) throw new vt;
      const Lt = 1024 * gt,
        {
          dataUrl: Rt,
          finalQuality: At
        } = function(tt, pt) {
          const ht = document.createElement("canvas");
          ht.width = tt.naturalWidth, ht.height = tt.naturalHeight, ht.getContext("2d").drawImage(tt, 0, 0);
          let Lt = .92,
            Rt = ht.toDataURL("image/jpeg", Lt);
          for (; .75 * Rt.length > pt && Lt > .05;) Lt -= .05, Rt = ht.toDataURL("image/jpeg", Lt);
          return {
            dataUrl: Rt,
            finalQuality: Lt
          }
        }(ht, Lt);
      if (Math.ceil(.75 * Rt.length) > Lt) throw new Zt;
      return {
        base64Jpg: Rt,
        heavilyCompressed: At < Ft
      }
    }
    class vt extends Error {}
    class Zt extends Error {}

    function yt(tt) {
      var pt;
      let {
        schematicId: ht,
        hasReadUploadPolicy: Rt,
        onPolicyValidationError: Gt,
        onThumbnailReady: et
      } = tt;
      const {
        t: Tt
      } = (0, Ut.A)(), [rt, ft] = (0, Lt.useState)(null), [Kt, it] = (0, Lt.useState)(""), [qt, ot] = (0, Lt.useState)(""), [Qt, Yt] = (0, Lt.useState)(!0), [Bt, Dt] = (0, Lt.useState)(!1), Mt = (0, Lt.useRef)(!1), [Ct, jt] = (0, Lt.useState)(null), [lt, Xt] = (0, Lt.useState)(!1), [st, Wt] = (0, Lt.useState)(!1), ut = (0, Lt.useRef)(0), {
        getRootProps: Pt,
        getInputProps: gt,
        isDragActive: Ft
      } = (0, dt.d)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async tt => {
          if (0 === tt.length) return;
          const pt = tt[0],
            ht = ++ut.current;
          jt(null), Xt(!1), ft(null), it(pt.name);
          try {
            const tt = await nt(pt);
            if (ht !== ut.current) return;
            ft(tt), Xt(tt.heavilyCompressed)
          } catch (Lt) {
            if (ht !== ut.current) return;
            jt(Tt(Lt instanceof vt ? "thumbnail:portraitImagesNotAllowed" : Lt instanceof Zt ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), yt = Kt.length <= 30 ? Kt : `${Kt.slice(0,27)}...`, Nt = null !== (pt = null === rt || void 0 === rt ? void 0 : rt.base64Jpg) && void 0 !== pt ? pt : null, wt = qt.trim(), xt = wt.length >= mt.m && wt.length <= mt.l, Ht = st && !rt && !Ct, Vt = st && !xt;
      return (0, It.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, It.jsxs)("div", {
          ...Pt({
            className: Ot()("ThumbnailUploadDropzone", {
              ActiveDrag: Ft,
              ValidationError: Ht
            })
          }),
          children: [(0, It.jsx)("input", {
            ...gt()
          }), !Ft && Nt ? (0, It.jsxs)(It.Fragment, {
            children: [(0, It.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, It.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, It.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, It.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, It.jsx)("img", {
                    src: Nt,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, It.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, It.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, It.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, It.jsx)("img", {
                    src: Nt,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, It.jsxs)("div", {
              children: [(0, It.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: yt
              }), (0, It.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: Tt("thumbnail:preview")
              })]
            })]
          }) : (0, It.jsxs)(It.Fragment, {
            children: [(0, It.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, It.jsx)(kt.e, {
                name: "image"
              })
            }), (0, It.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: Tt("thumbnail:dragImageHere")
            })]
          })]
        }), Ht && (0, It.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Tt("thumbnail:imageRequired")
        }), (0, It.jsx)(bt.b, {
          className: Ot()("ThumbnailUploadNameInput", {
            ValidationError: Vt
          }),
          placeholderText: Tt("thumbnail:thumbnailName"),
          defaultValue: qt,
          onValueChange: tt => {
            ot(tt)
          },
          maxLength: mt.l
        }), Vt && (0, It.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Tt("thumbnail:nameRequired", {
            min: mt.m,
            max: mt.l
          })
        }), (0, It.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, It.jsx)("input", {
            type: "checkbox",
            checked: Qt,
            onChange: tt => {
              Yt(tt.target.checked)
            }
          }), Tt("thumbnail:setAsThumbnailOnceApproved")]
        }), lt && (0, It.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: Tt("thumbnail:heavyCompressionWarning")
        }), Ct && (0, It.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ct
        }), (0, It.jsx)(At.m, {
          disabled: Bt,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (Wt(!0), !Mt.current && rt && xt && Rt) {
              Mt.current = !0, Dt(!0), jt(null);
              try {
                await et(rt.base64Jpg, wt, Qt ? ht : null)
              } catch (tt) {
                jt(tt.errorMessageForUser ? Tt(tt.errorMessageForUser, tt.errorMessageTranslationParams) : Tt("thumbnail:failedToUploadImage"))
              } finally {
                Mt.current = !1, Dt(!1)
              }
            } else Rt || Gt()
          },
          children: Tt(Bt ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Nt = 2e3;

    function wt(tt) {
      let {
        schematicId: pt,
        ownedThumbnailCount: ht,
        onClose: Rt,
        onThumbnailReady: At
      } = tt;
      const {
        t: bt
      } = (0, Ut.A)(), {
        userContext: et
      } = (0, Xt.d)(), [Tt, rt] = (0, Lt.useState)(!1), [ft, Kt] = (0, Lt.useState)(!1), [it, qt] = (0, Lt.useState)(!1), ot = (0, Lt.useRef)(), {
        loading: Qt,
        eligibility: Yt
      } = (0, ut.b)(), Bt = (0, ut.c)();
      (0, Lt.useEffect)((() => () => {
        clearTimeout(ot.current)
      }), []);
      const Dt = [];
      et.isLoggedIn() || Dt.push(bt("thumbnail:mustBeLoggedInToUpload")), ht >= mt.T && Dt.push(bt("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: mt.T
      }));
      const Mt = null === Yt || void 0 === Yt ? void 0 : Yt.thumbnailUploadWait;
      if (Mt && Dt.push(Bt("accountAge" === Mt.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Mt.until)), !Tt && Dt.length > 0) return (0, It.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, It.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: bt("thumbnail:cannotUploadThumbnail")
        }), Dt.map((tt => (0, It.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, It.jsx)(kt.e, {
            name: "triangle-exclamation"
          }), (0, It.jsx)("span", {
            children: tt
          })]
        }, tt)))]
      });
      if (Qt) return (0, It.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, It.jsx)(Gt.b, {})
      });
      return (0, It.jsxs)("div", {
        className: Ot()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: Tt
        }),
        children: [Tt && (0, It.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, It.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, It.jsx)(kt.e, {
              name: "check"
            }), (0, It.jsx)(Wt.e, {})]
          }), (0, It.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: bt("thumbnail:thumbnailUploaded")
          })]
        }), (0, It.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: bt("thumbnail:uploadThumbnail")
        }), (0, It.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, It.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, It.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: bt("thumbnail:chooseImage", {
                maxSizeKb: gt
              })
            }), (0, It.jsx)(yt, {
              schematicId: pt,
              hasReadUploadPolicy: ft,
              onPolicyValidationError: () => {
                qt(!0)
              },
              onThumbnailReady: async (tt, pt, ht) => {
                await At(tt, pt, ht), rt(!0), ot.current = setTimeout(Rt, Nt)
              }
            })]
          }), (0, It.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, It.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: bt("thumbnail:uploadPolicy")
            }), (0, It.jsx)(Pt.e, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, It.jsxs)("label", {
              className: Ot()("ThumbnailUploadCheckbox Policy", {
                ValidationError: it && !ft
              }),
              children: [(0, It.jsx)("input", {
                type: "checkbox",
                checked: ft,
                onChange: tt => {
                  Kt(tt.target.checked)
                }
              }), bt("thumbnail:agreeToUploadPolicy")]
            }), it && !ft && (0, It.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: bt("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function xt(tt) {
      let {
        imageUrl: pt,
        thumbnailName: ht,
        onClose: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Ut.A)();
      return (0, It.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, It.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: Rt("thumbnail:deleteThumbnail")
        }), (0, It.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== pt && (0, It.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: pt,
            alt: ht
          }), (0, It.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: ht
          })]
        }), (0, It.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Rt("thumbnail:deleteThumbnailConfirmation")
        }), (0, It.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, It.jsxs)(At.J, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Lt(!0),
            children: [(0, It.jsx)(kt.e, {
              name: "trash-can"
            }), " ", Rt("general:delete")]
          }), (0, It.jsx)(At.h, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Lt(!1),
            children: Rt("general:cancel")
          })]
        })]
      })
    }
    var Ht = ht(131);
    const Vt = ["thumbnail:policyFollowGuidelines"],
      ct = {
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
          policyRows: Vt,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Vt,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Vt,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function zt(tt) {
      let {
        rejectedThumbnails: pt,
        isAcknowledging: ht,
        onAcknowledge: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Ut.A)();
      return (0, It.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, It.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Rt("thumbnail:rejectedByModerators")
        }), pt.map((tt => (0, It.jsx)(Et, {
          rejected: tt
        }, tt.thumbnail.id))), (0, It.jsx)(At.m, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Lt,
          disabled: ht,
          children: ht ? (0, It.jsx)(Gt.b, {}) : Rt("thumbnail:gotIt")
        })]
      })
    }

    function Et(tt) {
      var pt;
      let {
        rejected: {
          thumbnail: ht,
          rejection: Lt
        }
      } = tt;
      const {
        t: Rt
      } = (0, Ut.A)(), At = null !== (pt = (0, Ht.b)(ct, Lt.policyId)) && void 0 !== pt ? pt : ct["custom-game-bad-thumbnail"], bt = new Date(Lt.at).toLocaleDateString();
      return (0, It.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, It.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== ht.preview && (0, It.jsx)("img", {
            src: ht.preview,
            alt: ht.name
          }), null === ht.preview && (0, It.jsx)(kt.e, {
            name: "image-slash"
          })]
        }), (0, It.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, It.jsx)("div", {
            className: "RejectedThumbnailName",
            children: ht.name
          }), (0, It.jsx)("div", {
            children: null !== Lt.gameName ? Rt("thumbnail:rejectedGameAndDate", {
              game: Lt.gameName,
              date: bt
            }) : bt
          }), null !== Lt.reason && (0, It.jsx)("div", {
            children: Rt("creatorModeration:moderatorNote", {
              reason: Lt.reason
            })
          }), At.policyRows.length > 0 && (0, It.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: At.policyRows.map((tt => (0, It.jsxs)("li", {
              children: [(0, It.jsx)(kt.e, {
                name: "x"
              }), (0, It.jsx)("span", {
                children: Rt(tt)
              })]
            }, tt)))
          }), (0, It.jsxs)("div", {
            children: [null !== At.example && null === Lt.reason && `${Rt(At.example)} `, Rt(At.fix)]
          })]
        })]
      })
    }
    var St = ht(1429);

    function Jt(tt) {
      return null !== tt.preview ? tt.preview : tt.approved ? `${St.clientSideServerUrls.s3Url}/${(0,Ct.f)(tt.id)}` : null
    }

    function tp(tt) {
      return null !== tt.pendingKey ? {
        pendingKey: tt.pendingKey
      } : {
        thumbnailId: tt.id
      }
    }

    function pp(tt) {
      var pt, ht;
      let {
        schematicData: bt,
        updateSchematicData: et,
        publishFormEnabled: mt,
        onClose: Tt
      } = tt;
      const {
        t: rt
      } = (0, Ut.A)(), {
        userContext: ft,
        isUserContextUpdating: Kt
      } = (0, Xt.d)(), it = (0, lt.d)(), [qt, ot] = (0, Lt.useState)([]), [Qt, Yt] = (0, Lt.useState)([]), [Bt, Dt] = (0, Lt.useState)(!0), [Mt, Ct] = (0, Lt.useState)(!1), [dt, Wt] = (0, Lt.useState)(null !== (pt = bt.customThumbnailId) && void 0 !== pt ? pt : null), [ut, Pt] = (0, Lt.useState)(null), gt = (0, Lt.useRef)(null !== (ht = bt.customThumbnailId) && void 0 !== ht ? ht : null), Ft = (0, Lt.useRef)(0), nt = (0, Lt.useRef)(null), vt = (0, Lt.useRef)(null), Zt = (0, Lt.useRef)(null), yt = (0, Lt.useRef)(!1);

      function Nt(tt, pt) {
        Zt.current && (clearTimeout(Zt.current), Zt.current = null), Pt(tt), null !== tt && pt && (Zt.current = setTimeout((() => {
          Pt(null), Zt.current = null
        }), 5e3))
      }(0, Lt.useEffect)((() => () => {
        clearTimeout(vt.current), clearTimeout(Zt.current)
      }), []);
      const Ht = (0, Lt.useCallback)((() => {
        Dt(!0), jt.d.getOwnedThumbnails(ft).then((tt => {
          const pt = [],
            ht = [];
          for (const Lt of tt.thumbnails) Lt.rejection ? pt.push({
            thumbnail: Lt,
            rejection: Lt.rejection
          }) : ht.push(Lt);
          pt.sort(((tt, pt) => pt.rejection.at - tt.rejection.at)), ht.sort(((tt, pt) => {
            const ht = tt.approved ? 1 : 0,
              Lt = (pt.approved ? 1 : 0) - ht;
            return 0 !== Lt ? Lt : pt.lastUpdatedAt - tt.lastUpdatedAt
          })), Yt(pt), ot(ht)
        })).catch((tt => {
          console.error("Failed to fetch thumbnails:", tt)
        })).finally((() => {
          Dt(!1)
        }))
      }), [ft]);
      async function Vt(tt, pt, ht) {
        return jt.d.uploadSchematicThumbnail(ft, tt, pt, ht).then((() => {
          Nt({
            text: rt("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Ht()
        }))
      }

      function ct() {
        Ft.current = Date.now(), vt.current = null;
        const tt = nt.current;
        nt.current = null, Nt({
          text: rt("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), jt.d.setSchematicThumbnail(ft, bt.schematicId, tt).then((() => {
          it.current && (Nt({
            text: rt("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), gt.current = tt, et("customThumbnailId", tt), et("customThumbnailBlurhash", void 0), et("customThumbnailVariants", void 0))
        })).catch((tt => {
          it.current && (Nt({
            text: tt.errorMessageForUser ? rt(tt.errorMessageForUser, tt.errorMessageTranslationParams) : rt("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Wt(gt.current))
        }))
      }

      function Et(tt) {
        Wt(tt), nt.current = tt;
        const pt = Date.now() - Ft.current;
        pt >= 1e3 ? ct() : (Nt({
          text: rt("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), vt.current || (vt.current = setTimeout((() => {
          ct()
        }), 1e3 - pt)))
      }
      return (0, Lt.useEffect)((() => {
        !1 === Kt && Ht()
      }), [Kt, Ht]), (0, It.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, It.jsxs)("div", {
          className: "SectionTitle",
          children: [rt("thumbnail:gameThumbnail"), ut && (0, It.jsx)("span", {
            className: Ot()("ThumbnailActionMsg", `ThumbnailActionMsg--${ut.type}`),
            children: ut.text
          })]
        }), (0, It.jsxs)("div", {
          className: "SectionBody",
          children: [Qt.length > 0 && (0, It.jsx)(zt, {
            rejectedThumbnails: Qt,
            isAcknowledging: Mt,
            onAcknowledge: async function() {
              Ct(!0);
              const tt = await Promise.allSettled(Qt.map((tt => {
                let {
                  thumbnail: pt
                } = tt;
                return jt.d.deleteSchematicThumbnail(ft, tp(pt))
              })));
              if (!it.current) return;
              Ct(!1);
              const pt = tt.filter((tt => "rejected" === tt.status));
              pt.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", pt), Nt({
                text: rt("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Ht()
            }
          }), (0, It.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, It.jsxs)("div", {
              className: Ot()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === dt
              }),
              onClick: () => Et(null),
              children: [(0, It.jsx)(st.b, {
                game: {
                  schematicId: bt.schematicId,
                  imageBlurhash: bt.imageBlurhash
                }
              }), (0, It.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: rt("general:default")
              })]
            }), Bt && (0, It.jsx)(Gt.b, {}), qt.map((tt => {
              var pt;
              const ht = Jt(tt);
              return (0, It.jsxs)("div", {
                className: Ot()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: tt.approved && dt === tt.id,
                  ThumbnailGridItemPending: !tt.approved
                }),
                onClick: () => {
                  tt.approved && Et(tt.id)
                },
                children: [null !== ht && (0, It.jsx)("img", {
                  src: ht,
                  alt: tt.name
                }), (0, It.jsx)(At.J, {
                  className: "ThumbnailDeleteButton",
                  onClick: pt => async function(tt, pt) {
                    tt.stopPropagation();
                    const ht = await Rt.NotificationProvider.showCustomPopup({
                        body: tt => (0, It.jsx)(xt, {
                          imageUrl: Jt(pt),
                          thumbnailName: pt.name,
                          onClose: pt => {
                            pt && (yt.current = !0), tt()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: Tt
                      }).getResult(),
                      Lt = yt.current;
                    yt.current = !1, Lt && !0 === ht && (it.current && Nt({
                      text: rt("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), jt.d.deleteSchematicThumbnail(ft, tp(pt)).then((() => {
                      it.current && (Nt({
                        text: rt("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== pt.id && gt.current === pt.id && Et(null), Ht())
                    })).catch((tt => {
                      it.current && Nt({
                        text: tt.errorMessageForUser ? rt(tt.errorMessageForUser, tt.errorMessageTranslationParams) : rt("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(pt, tt),
                  children: (0, It.jsx)(kt.e, {
                    name: "trash-can"
                  })
                }), tt.approved && (0, It.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: tt.name
                }), !tt.approved && (0, It.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, It.jsx)(kt.e, {
                    name: "hourglass-clock"
                  })
                }), !tt.approved && (0, It.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [tt.name, (0, It.jsx)("br", {}), rt("thumbnail:pendingApproval")]
                })]
              }, null !== (pt = tt.id) && void 0 !== pt ? pt : tt.pendingKey)
            })), (0, It.jsxs)("div", {
              className: Ot()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !mt
              }),
              onClick: () => {
                mt && function(tt) {
                  let {
                    schematicId: pt,
                    ownedThumbnailCount: ht,
                    onThumbnailReady: Lt,
                    onClose: At
                  } = tt;
                  Rt.NotificationProvider.showCustomPopup({
                    body: tt => (0, It.jsx)(wt, {
                      schematicId: pt,
                      ownedThumbnailCount: ht,
                      onClose: tt,
                      onThumbnailReady: Lt
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: At,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: bt.schematicId,
                  ownedThumbnailCount: qt.length,
                  onThumbnailReady: Vt,
                  onClose: Tt
                })
              },
              children: [(0, It.jsx)(kt.e, {
                name: "plus"
              }), (0, It.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: rt("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var hp = ht(2707),
      Lp = ht(7316),
      Rp = ht(7325),
      Ap = ht(7356);

    function bp(tt) {
      let {
        schematicData: pt,
        setTexturePack: ht,
        initializeTexturePack: Rt,
        publishFormEnabled: At
      } = tt;
      const {
        t: bt
      } = (0, Ut.A)(), [Gt, et] = (0, Lt.useState)(null), [kt, mt] = (0, Lt.useState)(null), [Tt, rt] = (0, Lt.useState)(!1), ft = (0, lt.d)(), Kt = At && !Tt, it = pt.customTexturePackKey;

      function qt(tt) {
        var pt;
        et(tt.metaData.id), mt(null !== (pt = tt.metaData.fromFolderName) && void 0 !== pt ? pt : null), (tt.metaData.id !== hp.s.CUSTOM || tt.metaData.fromFolderName) && ht(tt)
      }
      return (0, Lt.useEffect)((() => {
        it && (rt(!0), (0, Lp.e)(it).then((tt => {
          var pt;
          ft.current && (tt ? (et(tt.metaData.id), mt(null !== (pt = tt.metaData.fromFolderName) && void 0 !== pt ? pt : null), Rt(tt)) : console.error(`No texture pack at ${it}`))
        })).catch((tt => {
          console.error("Error fetching texture pack: ", tt)
        })).finally((() => {
          rt(!1)
        })))
      }), [it, Rt, ft]), (0, It.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, It.jsx)("div", {
          className: "SectionTitle",
          children: bt("customTexturePack:customTexturePack")
        }), (0, It.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, It.jsx)("div", {
            className: Ot()("TexturePack", {
              Selected: null === Gt && !Tt,
              Disabled: !Kt
            }),
            onClick: () => {
              Kt && (et(null), ht(null), mt(null))
            },
            children: (0, It.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(hp.s).map((tt => (0, It.jsx)(Rp.g, {
            id: tt,
            isSelected: tt === Gt,
            setSelected: qt,
            disabled: !Kt
          }, tt)))]
        }), Gt === hp.s.CUSTOM && (0, It.jsx)(Ap.c, {
          folderName: kt,
          onTexturePackUpdated: qt,
          disabled: !Kt,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Up = ht(7376);

    function Gp(tt) {
      var pt;
      let {
        gameCategory: ht,
        setGameCategory: Lt,
        disabled: Rt
      } = tt;
      const bt = null !== (pt = (0, rt.rb)(ht)) && void 0 !== pt ? pt : "other";
      return (0, It.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, It.jsx)(it.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Rt,
          children: (0, It.jsx)(qt.c, {
            options: rt.hb.map((tt => ({
              value: tt,
              label: rt.eb[tt]
            }))),
            value: bt,
            onChange: tt => {
              tt.value !== bt && Lt(rt.ab[tt.value][0])
            }
          })
        }), (0, It.jsx)(it.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Rt,
          children: (0, It.jsx)("div", {
            className: "GameCategoryOptions",
            children: rt.ab[bt].map((tt => (0, It.jsx)(At.S, {
              active: tt === ht,
              onClick: () => {
                Lt(tt)
              },
              children: (0, rt.nb)(tt)
            }, tt)))
          })
        })]
      })
    }
    var ep = ht(7285);

    function kp(tt) {
      let {
        editor: pt,
        onClose: ht
      } = tt;
      const {
        t: Lt
      } = (0, Ut.A)(), {
        schematicData: Rt,
        updateSchematicData: At,
        publishFormEnabled: Gt,
        formEnabled: et
      } = pt;
      return (0, It.jsxs)(It.Fragment, {
        children: [(0, It.jsxs)(Qt, {
          icon: "pen-to-square",
          title: Lt("worldBuilder:basicsSection"),
          disabled: !et,
          children: [(0, It.jsx)(Yt, {
            label: Lt("general:name"),
            caption: Lt("worldBuilder:schematicNameTagsHint"),
            children: (0, It.jsx)(bt.b, {
              className: "SchematicPageName",
              defaultValue: Rt.name,
              onValueChange: tt => At("name", tt),
              placeholderText: Lt("worldBuilder:schematicNamePlaceholder"),
              maxLength: mt.ib
            })
          }), (0, It.jsx)(Yt, {
            label: Lt("general:description"),
            children: (0, It.jsx)(bt.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Rt.description,
              onValueChange: tt => At("description", tt),
              placeholderText: Lt("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: mt.fb
            })
          }), (0, It.jsx)(Gp, {
            gameCategory: Rt.gameCategory,
            setGameCategory: tt => At("gameCategory", tt),
            disabled: !Gt
          }), !0 === Rt.gamePublished && (0, It.jsx)(pp, {
            schematicData: Rt,
            updateSchematicData: At,
            publishFormEnabled: Gt,
            onClose: function() {
              null === ht || void 0 === ht || ht()
            }
          }), (0, It.jsx)(ep.f, {})]
        }), (0, It.jsx)(Dt, {
          schematicData: Rt,
          updateSchematicData: At,
          publishFormEnabled: Gt,
          formEnabled: et
        }), !0 === Rt.gamePublished && (0, It.jsx)(Qt, {
          icon: "palette",
          title: Lt("worldBuilder:texturePackSection"),
          disabled: !et,
          children: (0, It.jsx)(bp, {
            schematicData: Rt,
            setTexturePack: pt.setTexturePack,
            initializeTexturePack: pt.initializeTexturePack,
            publishFormEnabled: Gt
          })
        })]
      })
    }

    function mp(tt) {
      let {
        editor: pt
      } = tt;
      const {
        t: ht
      } = (0, Ut.A)(), {
        schematicData: Lt,
        formEnabled: Rt,
        hasUnsavedChanges: bt,
        publishSuspendedUntil: mt
      } = pt, Tt = (0, ut.d)(), Ot = !0 === Lt.gamePublished ? mt : null, rt = Rt && bt && null === Ot;
      return (0, It.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Ot && (0, It.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: Tt(Ot)
        }), Rt && bt && null === Ot && (0, It.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, It.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), ht("worldBuilder:unsavedChanges")]
        }), (0, It.jsx)(et.d, {
          tooltipInner: (0, It.jsx)("div", {
            className: "SaveButtonTooltip",
            children: ht(Rt && !bt ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, It.jsxs)(At.e, {
            className: "SaveChangesButton",
            onClick: () => pt.saveSchematic(Lt.gamePublished),
            disabled: !rt,
            children: [(0, It.jsxs)("span", {
              className: Rt ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, It.jsx)(kt.e, {
                name: "wrench"
              }), " ", ht("worldBuilder:saveChanges")]
            }), !Rt && (0, It.jsx)(Gt.b, {})]
          })
        })]
      })
    }

    function Tp(tt) {
      let {
        schematic: pt,
        onSchematicUpdate: ht,
        onClose: Rt,
        inSourceWorld: bt,
        presetGameCategory: Gt
      } = tt;
      const {
        t: et
      } = (0, Ut.A)();

      function kt() {
        null === Rt || void 0 === Rt || Rt()
      }
      const mt = (0, Up.c)(pt, {
        onNavigateAway: kt,
        inSourceWorld: bt,
        presetGameCategory: Gt
      });
      return (0, Lt.useEffect)((() => {
        null === ht || void 0 === ht || ht(mt.schematicData)
      }), [mt.schematicData, ht]), (0, It.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, It.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, It.jsx)(At.c, {
            onClick: kt,
            children: et("worldBuilder:back")
          }), (0, It.jsx)(Qt, {
            icon: "rocket-launch",
            title: et("worldBuilder:actionsSection"),
            disabled: !mt.formEnabled,
            children: (0, It.jsx)(Mt.b, {
              editor: mt
            })
          }), (0, It.jsx)(kp, {
            editor: mt,
            onClose: kt
          })]
        }), (0, It.jsx)(mp, {
          editor: mt
        })]
      })
    }

    function Op(tt) {
      let {
        schematic: pt,
        onSchematicUpdate: ht,
        onClose: Lt,
        inSourceWorld: At,
        presetGameCategory: bt
      } = tt;
      Rt.NotificationProvider.showCustomPopup({
        body: tt => (0, It.jsx)(Tp, {
          schematic: pt,
          onSchematicUpdate: ht,
          onClose: tt,
          inSourceWorld: At,
          presetGameCategory: bt
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Lt,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7279: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ot
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1418),
      bt = ht(1679),
      Ut = ht(1762),
      Gt = ht(1646),
      et = ht(1771),
      kt = ht(7285),
      mt = ht(7294),
      Tt = ht(1504);

    function Ot(tt) {
      let {
        editor: pt,
        className: ht,
        publishRefusal: Lt = null
      } = tt;
      const {
        t: Ot
      } = (0, At.A)(), {
        schematicData: rt,
        formEnabled: ft,
        publishFormEnabled: Kt,
        publishSuspendedUntil: it
      } = pt, qt = !ft || !Kt, ot = (0, mt.d)();
      return (0, Tt.jsxs)("div", {
        className: Rt()("PublishButtonContainer", ht),
        children: [pt.canEditSourceWorld && (0, Tt.jsxs)(Ut.e, {
          onClick: pt.editSourceWorld,
          disabled: !ft,
          children: [(0, Tt.jsx)(bt.e, {
            name: "edit"
          }), " ", Ot("worldBuilder:editSourceWorld")]
        }), !rt.gamePublished && (0, Tt.jsx)(Gt.d, {
          tooltipInner: (0, Tt.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Lt && void 0 !== Lt ? Lt : Ot("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Tt.jsxs)(Ut.m, {
            onClick: () => pt.saveSchematic(!0),
            disabled: qt || null !== Lt || null !== it,
            children: [(0, Tt.jsx)(bt.e, {
              name: "rocket-launch"
            }), " ", Ot("worldBuilder:publishAsGame"), " ", (0, Tt.jsx)(bt.e, {
              name: "info-circle"
            })]
          })
        }), !0 === rt.gamePublished && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsx)(Gt.d, {
            tooltipInner: (0, Tt.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Ot("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Tt.jsxs)(Ut.J, {
              onClick: pt.unpublishSchematic,
              disabled: qt,
              children: [(0, Tt.jsx)(bt.e, {
                name: "rocket-launch"
              }), " ", Ot("worldBuilder:unpublishAsGame"), " ", (0, Tt.jsx)(bt.e, {
                name: "info-circle"
              })]
            })
          }), (0, Tt.jsxs)(Ut.e, {
            onClick: pt.playGame,
            disabled: qt,
            children: [(0, Tt.jsx)(bt.e, {
              name: "joystick"
            }), " ", Ot("general:playGame")]
          })]
        }), !ft && (0, Tt.jsx)(et.b, {
          loaderType: "Secondary"
        }), !rt.gamePublished && null !== it && (0, Tt.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: ot(it)
        }), pt.askingPublishingPolicy && (0, Tt.jsx)(kt.b, {
          onAnswer: pt.answerPublishingPolicy
        })]
      })
    }
  },
  7316: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      f: () => At
    });
    var Lt = ht(1429),
      Rt = ht(1823);
    async function At(tt, pt) {
      try {
        return await Rt.d.getGame(tt, pt, !0)
      } catch (ht) {
        if ((0, Rt.g)(ht)) throw ht;
        return console.error("Failed to get game, asking again", ht), await Rt.d.getGame(tt, pt, !0)
      }
    }
    async function bt(tt) {
      const pt = await fetch(`${Lt.clientSideServerUrls.s3Url}/${tt}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === pt.status || 403 === pt.status) return null;
      if (!pt.ok) throw new Error(`Failed to download the texture pack (${pt.status})`);
      return await pt.json()
    }
  },
  7294: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      c: () => Gt,
      d: () => et
    });
    var Lt = ht(64),
      Rt = ht(1823),
      At = ht(1418),
      bt = ht(1345);

    function Ut() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: pt
      } = (0, bt.d)(), [ht, At] = (0, Lt.useState)((() => ({
        loading: tt && pt.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Lt.useEffect)((() => {
          if (!tt || !pt.isLoggedIn()) return void At({
            loading: !1,
            eligibility: null
          });
          let ht = !1;
          return Rt.d.getCreatorEligibility(pt).then((tt => {
            ht || At({
              loading: !1,
              eligibility: tt
            })
          })).catch((tt => {
            console.warn("Failed to load creator eligibility", tt), ht || At({
              loading: !1,
              eligibility: null
            })
          })), () => {
            ht = !0
          }
        }), [pt, tt]), null === ht.eligibility) return ht;
      const Ut = Date.now(),
        {
          thumbnailUploadWait: Gt,
          publishSuspendedUntil: et
        } = ht.eligibility;
      return {
        loading: ht.loading,
        eligibility: {
          thumbnailUploadWait: null !== Gt && Gt.until > Ut ? Gt : null,
          publishSuspendedUntil: null !== et && et > Ut ? et : null
        }
      }
    }

    function Gt() {
      const {
        t: tt,
        selectedLanguage: pt
      } = (0, At.A)();
      return (ht, Lt) => tt(ht, {
        date: (0, At.i)(pt.code, ht, Lt, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function et() {
      const {
        t: tt,
        selectedLanguage: pt
      } = (0, At.A)();
      return ht => {
        const Lt = "worldBuilder:publishSuspended";
        return tt(Lt, {
          date: (0, At.i)(pt.code, Lt, ht, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7376: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => ot
    });
    var Lt = ht(64),
      Rt = ht(118),
      At = ht(741),
      bt = ht(707),
      Ut = ht(3672),
      Gt = ht(1880),
      et = ht(22),
      kt = ht(2391),
      mt = ht(1823),
      Tt = ht(2755),
      Ot = ht(1631),
      rt = ht(2002),
      ft = ht(1345),
      Kt = ht(1847),
      it = ht(7294);

    function qt(tt, pt) {
      return {
        schematicId: tt.schematicId,
        name: tt.name,
        description: tt.description,
        gamePublished: pt,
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
        persistInventory: tt.persistInventory
      }
    }

    function ot(tt) {
      var pt, ht;
      let {
        onNavigateAway: ot,
        inSourceWorld: It = !1,
        canManage: Qt = !0,
        presetGameCategory: Yt = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Bt
      } = (0, ft.d)(), Dt = (0, Kt.useNavigatePreserveSearch)(), [Mt, Ct] = (0, Lt.useState)({
        ...tt,
        gameCategory: null !== Yt && void 0 !== Yt ? Yt : tt.gameCategory
      }), [jt, lt] = (0, Lt.useState)("Enter"), [Xt, st] = (0, Lt.useState)(void 0), [dt, Wt] = (0, Lt.useState)(!1), ut = (0, Lt.useRef)(qt(tt, tt.gamePublished)), Pt = (0, Lt.useRef)(void 0), gt = "Enter" === jt, Ft = null !== (pt = null === (ht = (0, it.b)(Qt).eligibility) || void 0 === ht ? void 0 : ht.publishSuspendedUntil) && void 0 !== pt ? pt : null, nt = Bt.playerHasRank("developer") || Bt.playerHasRank("admin") || "Enter" === jt && !1 !== Mt.schematicContainsSpawnBlock, vt = void 0 !== Xt && Xt !== Pt.current || JSON.stringify(qt(Mt, Mt.gamePublished)) !== JSON.stringify(ut.current);

      function Zt(tt, pt) {
        Ct((ht => ({
          ...ht,
          [tt]: pt
        })))
      }
      const yt = (0, Lt.useCallback)((tt => {
        Pt.current = tt, st(tt)
      }), []);

      function Nt() {
        return (0, Gt.v)((0, At.t)(Mt.schematicId), Mt)
      }

      function wt(tt, pt) {
        lt("Loading");
        const ht = qt(Mt, tt),
          Lt = Xt !== Pt.current ? Xt : void 0;
        mt.d.updateSchematic(Bt, ht, Lt, pt).then((pt => {
          let {
            customTexturePackKey: Lt
          } = pt;
          lt("Success"), Zt("customTexturePackKey", Lt), ut.current = ht, Pt.current = void 0, st(void 0), !tt || Mt.gamePublished || ot || rt.i.showGamePublished(Mt.name, Nt()), setTimeout((() => {
            Zt("gamePublished", tt), lt("Enter")
          }), 1e3)
        })).catch((tt => {
          if (tt instanceof bt.b && tt.errorMessageForUser === Ut.M && void 0 === pt) return lt("Enter"), void Wt(!0);
          var ht;
          (console.error("Failed to save schematic:", tt), lt("Error"), tt instanceof bt.b && tt.errorMessageForUser) && Ot.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: tt.errorMessageForUser,
            textOpts: {
              subtitle: null !== (ht = tt.errorMessageTranslationParams) && void 0 !== ht ? ht : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            lt("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Mt,
        updateSchematicData: Zt,
        setTexturePack: st,
        initializeTexturePack: yt,
        updateState: jt,
        formEnabled: gt,
        publishFormEnabled: nt,
        hasUnsavedChanges: vt,
        publishSuspendedUntil: Ft,
        canEditSourceWorld: !It,
        saveSchematic: wt,
        unpublishSchematic: function() {
          Ot.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((tt => {
            !0 === tt && wt(!1)
          }))
        },
        askingPublishingPolicy: dt,
        answerPublishingPolicy: function(tt) {
          Wt(!1), tt && wt(!0, Ut.P)
        },
        editSourceWorld: function() {
          lt("Loading"), Tt.c.getSourceWorld(Mt.schematicId).then((tt => {
            kt.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, et.k)("other"), Dt((0, Rt.e)("classic", tt)), null === ot || void 0 === ot || ot()
          })).catch((tt => {
            console.error("Failed to get source world:", tt), lt("Error"), setTimeout((() => {
              lt("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          kt.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Dt(Nt()), null === ot || void 0 === ot || ot()
        }
      }
    }
  },
  7269: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);