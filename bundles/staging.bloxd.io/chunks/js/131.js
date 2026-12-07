export const id = 131;
export const ids = [131];
export const modules = {
  6967: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx,
      i: () => kx,
      l: () => ax
    });
    gx(6974);
    var Zx = gx(1429),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1662),
      Fx = (gx(74), gx(5872)),
      fx = gx(1693),
      zx = gx(1526);

    function kx(xx) {
      let {
        children: px,
        label: gx,
        className: Px,
        circleInfoText: Fx,
        disabled: kx,
        onLabelClick: sx
      } = xx;
      const {
        t: ax
      } = (0, Zx.D)(), wx = (0, zx.jsxs)("div", {
        className: Ux()("Label", {
          ClickableLabel: void 0 !== sx
        }),
        onClick: sx,
        children: [ax(gx), Fx && (0, zx.jsx)(fx.b, {
          name: "circle-info"
        })]
      });
      return (0, zx.jsxs)("div", {
        className: Ux()("LabeledInput", {
          [Px]: Px,
          DisabledLabelInput: kx
        }),
        children: [Fx && (0, zx.jsx)(bx.h, {
          tooltipInner: (0, zx.jsx)("div", {
            className: "LabeledInputTooltip",
            children: ax(Fx)
          }),
          children: wx
        }), !Fx && wx, px]
      })
    }

    function sx(xx) {
      let {
        checked: px,
        setChecked: gx,
        disabled: Zx = !1
      } = xx;
      return (0, zx.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Zx || void 0,
        onClick: xx => {
          Zx || gx(!px)
        },
        children: (0, zx.jsx)(Fx.b, {
          checked: px,
          onChange: xx => {
            gx(xx.target.checked)
          },
          disabled: Zx
        })
      })
    }

    function ax(xx) {
      let {
        checked: px,
        setChecked: gx,
        disabled: Zx
      } = xx;
      return (0, zx.jsx)("div", {
        className: Ux()("SwitchContainer", {
          SwitchContainerDisabled: Zx
        }),
        onClick: () => {
          Zx || gx(!px)
        },
        children: (0, zx.jsx)(Fx.b, {
          className: "SwitchCheckbox",
          checked: px,
          onChange: xx => {
            gx(xx.target.checked)
          },
          disabled: !!Zx
        })
      })
    }
  },
  6980: (xx, px, gx) => {
    gx.d(px, {
      d: () => zx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(6198),
      bx = gx(1429),
      Fx = gx(1526);
    const fx = [...Ux.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function zx(xx) {
      const {
        disabled: px,
        hideWrapper: gx
      } = xx, {
        t: Zx
      } = (0, bx.D)(), zx = xx.advancedMode ? fx.map((px => [px, xx.callbacks[px]])) : Ux.p.map((px => [px, xx.callbacks[px]])), sx = (0, Fx.jsx)("div", {
        className: Px()("PluginsGrid", {
          SectionBody: !gx
        }),
        children: zx.map((xx => {
          let [gx, Zx] = xx;
          return (0, Fx.jsx)(kx, {
            plugin: gx,
            callbacks: Zx,
            disabled: px
          }, gx)
        }))
      });
      return gx ? sx : (0, Fx.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Fx.jsx)("div", {
          className: "SectionTitle",
          children: Zx("worldBuilder:pluginsSection")
        }), sx]
      })
    }

    function kx(xx) {
      let {
        plugin: px,
        callbacks: {
          isEnabled: gx,
          pT: Zx
        },
        disabled: Ux
      } = xx;
      const {
        t: fx
      } = (0, bx.D)(), zx = gx();
      return (0, Fx.jsxs)("div", {
        className: Px()("PluginCard", {
          PluginCardEnabled: zx,
          PluginCardDisabledForm: Ux
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Ux || void 0,
        onClick: () => {
          Ux || Zx(!zx)
        },
        children: [(0, Fx.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Fx.jsx)("img", {
            src: `/textures/games/classic/customGames/${px}.png`,
            alt: px
          })
        }), (0, Fx.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Fx.jsx)("div", {
            className: "PluginCardTitle",
            children: fx(sx[px])
          }), (0, Fx.jsx)("div", {
            className: "PluginCardDescription",
            children: fx(ax[px])
          })]
        }), (0, Fx.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: fx(zx ? "general:on" : "general:off")
        })]
      })
    }
    const sx = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      ax = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7002: (xx, px, gx) => {
    gx.d(px, {
      b: () => zx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1429),
      bx = gx(1693),
      Fx = gx(1526);

    function fx(xx) {
      let {
        textKey: px,
        allowed: gx
      } = xx;
      const {
        t: Zx
      } = (0, Ux.D)();
      return (0, Fx.jsxs)("li", {
        className: Px()("PolicyListItem", gx ? "Allowed" : "NotAllowed"),
        children: [(0, Fx.jsx)(bx.b, {
          name: gx ? "check" : "x"
        }), (0, Fx.jsx)("span", {
          children: Zx(px)
        })]
      })
    }

    function zx(xx) {
      let {
        allowed: px,
        notAllowed: gx
      } = xx;
      return (0, Fx.jsxs)("ul", {
        className: "PolicyList",
        children: [px.map((xx => (0, Fx.jsx)(fx, {
          textKey: xx,
          allowed: !0
        }, xx))), gx.map((xx => (0, Fx.jsx)(fx, {
          textKey: xx,
          allowed: !1
        }, xx)))]
      })
    }
  },
  6994: (xx, px, gx) => {
    gx.d(px, {
      d: () => Yx,
      g: () => qx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(92),
      Fx = gx(3604),
      fx = gx(1429),
      zx = gx(6967),
      kx = gx(1693),
      sx = gx(1656),
      ax = gx(1770),
      wx = gx(6160),
      Nx = gx(7002),
      lx = gx(1526);

    function Ix(xx) {
      return (0, bx.createPortal)((0, lx.jsx)(sx.d, {
        ...xx
      }), document.body)
    }
    const cx = Fx.C.map((xx => `worldBuilder:publishingPolicy_${xx}`)),
      vx = Object.keys(Fx.F).map((xx => `worldBuilder:publishingPolicy_${xx}`));

    function dx(xx) {
      let {
        onScrolledToEnd: px
      } = xx;
      const gx = (0, Zx.useRef)(null),
        {
          after: Px
        } = (0, wx.f)(gx, "y");
      return (0, Zx.useEffect)((() => {
        Px || null === px || void 0 === px || px()
      }), [Px, px]), (0, lx.jsx)("div", {
        ref: gx,
        className: Ux()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: Px
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, lx.jsx)(Nx.b, {
          allowed: cx,
          notAllowed: vx
        })
      })
    }

    function Yx(xx) {
      let {
        onAnswer: px
      } = xx;
      const [gx, Px] = (0, Zx.useState)(!1), [Ux, bx] = (0, Zx.useState)(!1), Fx = (0, Zx.useCallback)((() => {
        bx(!0)
      }), []);
      return (0, lx.jsx)(Ix, {
        close: () => {
          px(!1)
        },
        disableExitButton: !0,
        body: (0, lx.jsxs)(sx.h, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !gx,
            onClick: () => {
              px(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              px(!1)
            }
          },
          children: [(0, lx.jsx)(dx, {
            onScrolledToEnd: Fx
          }), (0, lx.jsx)(zx.i, {
            className: "PublishingPolicyAgree",
            label: Ux ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !Ux,
            onLabelClick: () => {
              Px(!gx)
            },
            children: (0, lx.jsx)(zx.e, {
              checked: gx,
              setChecked: Px,
              disabled: !Ux
            })
          })]
        })
      })
    }

    function qx() {
      const {
        t: xx
      } = (0, fx.D)(), [px, gx] = (0, Zx.useState)(!1);
      return (0, lx.jsxs)(lx.Fragment, {
        children: [(0, lx.jsxs)(ax.S, {
          className: "PublishingPolicyLink",
          onClick: () => {
            gx(!0)
          },
          children: [(0, lx.jsx)(kx.b, {
            name: "shield-halved"
          }), " ", xx("worldBuilder:publishingPolicy")]
        }), px && (0, lx.jsx)(Ix, {
          close: () => {
            gx(!1)
          },
          body: (0, lx.jsx)(sx.h, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, lx.jsx)(dx, {})
          })
        })]
      })
    }
  },
  6961: (xx, px, gx) => {
    gx.d(px, {
      h: () => sp,
      d: () => kp,
      e: () => zp,
      l: () => ap
    });
    var Zx = gx(74),
      Px = gx(1648),
      Ux = gx(1770),
      bx = gx(2074),
      Fx = gx(1429),
      fx = gx(1780),
      zx = gx(1662),
      kx = gx(1693),
      sx = gx(462),
      ax = gx(1352),
      wx = gx.n(ax),
      Nx = gx(475),
      lx = gx(6198),
      Ix = gx(792),
      cx = gx(6967),
      vx = gx(5152),
      dx = gx(6980),
      Yx = gx(1526);

    function qx(xx) {
      let {
        icon: px,
        title: gx,
        disabled: Zx,
        children: Px
      } = xx;
      return (0, Yx.jsxs)("div", {
        className: wx()("ManageCard", {
          ManageCardDisabled: Zx
        }),
        children: [(0, Yx.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Yx.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Yx.jsx)(kx.b, {
              name: px
            })
          }), (0, Yx.jsx)("div", {
            children: (0, Yx.jsx)("h2", {
              className: "ManageCardTitle",
              children: gx
            })
          })]
        }), (0, Yx.jsxs)("div", {
          className: "ManageCardBody",
          children: [Px, Zx && (0, Yx.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function hx(xx) {
      let {
        label: px,
        caption: gx,
        children: Zx
      } = xx;
      return (0, Yx.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, Yx.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: px
        }), Zx, gx && (0, Yx.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: gx
        })]
      })
    }

    function nx(xx) {
      let {
        label: px,
        caption: gx,
        disabled: Zx,
        children: Px
      } = xx;
      return (0, Yx.jsxs)("div", {
        className: wx()("ManageField", {
          ManageFieldDisabled: Zx
        }),
        children: [(0, Yx.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Yx.jsx)("div", {
            className: "ManageFieldLabel",
            children: px
          }), (0, Yx.jsx)("div", {
            className: "ManageFieldCaption",
            children: gx
          })]
        }), (0, Yx.jsx)("div", {
          className: "ManageFieldControl",
          children: Px
        })]
      })
    }

    function ox(xx) {
      var px, gx;
      let {
        schematicData: Zx,
        updateSchematicData: Px,
        publishFormEnabled: Ux,
        formEnabled: bx
      } = xx;
      const {
        t: fx
      } = (0, Fx.D)(), zx = !Ux, kx = {
        tpRequests: {
          isEnabled: () => !Zx.disableTpRequests,
          pT: xx => Px("disableTpRequests", !xx)
        },
        spawnProtection: {
          isEnabled: () => !Zx.disableSpawnProtection,
          pT: xx => Px("disableSpawnProtection", !xx)
        },
        spawnReset: {
          isEnabled: () => !!Zx.enableSpawnReset,
          pT: xx => Px("enableSpawnReset", xx)
        },
        smpMarketplace: {
          isEnabled: () => !!Zx.enableSmpMarketplace,
          pT: xx => Px("enableSmpMarketplace", xx)
        },
        survivalGuns: {
          isEnabled: () => !!Zx.enableSurvivalGuns,
          pT: xx => Px("enableSurvivalGuns", xx)
        },
        fallDamage: {
          isEnabled: () => !Zx.disableFallDamage,
          pT: xx => Px("disableFallDamage", !xx)
        },
        dayNight: {
          isEnabled: () => !!Zx.enableDayNight,
          pT: xx => Px("enableDayNight", xx)
        }
      };
      return (0, Yx.jsxs)(Yx.Fragment, {
        children: [!1 === Zx.schematicContainsSpawnBlock && (0, Yx.jsx)("div", {
          className: "ManageWarningBanner",
          children: fx("worldBuilder:mustContainSpawnBlock")
        }), (0, Yx.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Yx.jsxs)(qx, {
            icon: "globe",
            title: fx("worldBuilder:worldRulesSection"),
            disabled: !bx,
            children: [(0, Yx.jsx)(nx, {
              label: fx("classic:defaultGamemode"),
              caption: fx("classic:defaultGamemodeDescription"),
              disabled: zx,
              children: (0, Yx.jsx)(vx.e, {
                controlClassName: "ManageDropdown",
                options: lx.J.map((xx => ({
                  value: xx,
                  label: Nx.m[xx]
                }))),
                value: Zx.defaultGamemode,
                onChange: xx => Px("defaultGamemode", xx.value)
              })
            }), (0, Yx.jsx)(nx, {
              label: fx("classic:voidDeathHeight"),
              caption: fx("classic:voidDeathHeightDescription"),
              disabled: zx,
              children: (0, Yx.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Yx.jsx)("input", {
                  type: "number",
                  max: Ix.y,
                  value: null !== (px = Zx.voidDeathHeight) && void 0 !== px ? px : "",
                  onChange: xx => {
                    const px = parseInt(xx.target.value);
                    Px("voidDeathHeight", px)
                  }
                }), (0, Yx.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: fx("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Yx.jsx)(nx, {
              label: fx("classic:worldBorder"),
              caption: fx("classic:worldBorderDescription"),
              disabled: zx,
              children: (0, Yx.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Yx.jsx)("input", {
                  type: "number",
                  min: Ix.G,
                  max: Ix.B,
                  placeholder: fx("worldBuilder:noWorldBorderLimit"),
                  value: null !== (gx = Zx.worldBorder) && void 0 !== gx ? gx : "",
                  onChange: xx => {
                    const px = parseInt(xx.target.value);
                    Px("worldBorder", isNaN(px) ? null : px)
                  }
                }), (0, Yx.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: fx("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Yx.jsx)(nx, {
              label: fx("classic:disableMobs"),
              caption: fx("classic:disableMobsDescription"),
              disabled: zx,
              children: (0, Yx.jsx)(cx.l, {
                checked: Zx.disableMobs,
                setChecked: xx => Px("disableMobs", xx),
                disabled: zx
              })
            })]
          }), (0, Yx.jsxs)(qx, {
            icon: "user-group",
            title: fx("worldBuilder:playerAndLobbySection"),
            disabled: !bx,
            children: [(0, Yx.jsx)(nx, {
              label: fx("classic:disableKeepInventory"),
              caption: fx("classic:disableKeepInventoryDescription"),
              disabled: zx,
              children: (0, Yx.jsx)(cx.l, {
                checked: Zx.disableKeepInventory,
                setChecked: xx => Px("disableKeepInventory", xx),
                disabled: zx
              })
            }), (0, Yx.jsx)(nx, {
              label: fx("classic:persistInventory"),
              caption: fx("classic:persistInventoryDescription"),
              disabled: zx,
              children: (0, Yx.jsx)(vx.e, {
                controlClassName: "ManageDropdown",
                options: lx.q.map((xx => ({
                  value: xx,
                  label: Nx.f[xx]
                }))),
                value: Zx.persistInventory,
                onChange: xx => Px("persistInventory", xx.value)
              })
            }), (0, Yx.jsx)(nx, {
              label: fx("classic:persistWorld"),
              caption: fx("classic:persistWorldDescription"),
              disabled: zx,
              children: (0, Yx.jsx)(cx.l, {
                checked: Zx.persistWorld,
                setChecked: xx => Px("persistWorld", xx),
                disabled: zx
              })
            }), (0, Yx.jsx)(nx, {
              label: fx("classic:disableLobbySpawn"),
              caption: fx("classic:disableLobbySpawnDescription"),
              disabled: zx,
              children: (0, Yx.jsx)(cx.l, {
                checked: Zx.disableLobbySpawn,
                setChecked: xx => Px("disableLobbySpawn", xx),
                disabled: zx
              })
            }), (0, Yx.jsx)(nx, {
              label: fx("classic:hideLobbyCode"),
              caption: fx("classic:hideLobbyCodeDescription"),
              disabled: zx,
              children: (0, Yx.jsx)(cx.l, {
                checked: Zx.hideLobbyCode,
                setChecked: xx => Px("hideLobbyCode", xx),
                disabled: zx
              })
            })]
          })]
        }), (0, Yx.jsx)(qx, {
          icon: "layer-group",
          title: fx("worldBuilder:pluginsSection"),
          disabled: !bx,
          children: (0, Yx.jsx)(dx.d, {
            callbacks: kx,
            disabled: zx,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var Lx = gx(6986),
      Tx = gx(1913),
      Cx = gx(1834),
      Hx = gx(2725),
      Bx = gx(1369),
      ex = gx(6936),
      Xx = gx(7013),
      yx = gx(1777),
      Dx = gx(7005),
      Jx = gx(7002);
    const Qx = 50,
      Kx = .3;
    async function Wx(xx) {
      const px = await
      function(xx) {
        return new Promise(((px, gx) => {
          const Zx = new FileReader;
          Zx.onload = () => px(Zx.result), Zx.onerror = gx, Zx.readAsDataURL(xx)
        }))
      }(xx), gx = await
      function(xx) {
        return new Promise(((px, gx) => {
          const Zx = new Image;
          Zx.onload = () => px(Zx), Zx.onerror = () => gx(new Error("Failed to load image")), Zx.src = xx
        }))
      }(px);
      if (gx.naturalHeight > gx.naturalWidth) throw new tx;
      const Zx = 1024 * Qx,
        {
          dataUrl: Px,
          finalQuality: Ux
        } = function(xx, px) {
          const gx = document.createElement("canvas");
          gx.width = xx.naturalWidth, gx.height = xx.naturalHeight, gx.getContext("2d").drawImage(xx, 0, 0);
          let Zx = .92,
            Px = gx.toDataURL("image/jpeg", Zx);
          for (; .75 * Px.length > px && Zx > .05;) Zx -= .05, Px = gx.toDataURL("image/jpeg", Zx);
          return {
            dataUrl: Px,
            finalQuality: Zx
          }
        }(gx, Zx);
      if (Math.ceil(.75 * Px.length) > Zx) throw new Ox;
      return {
        base64Jpg: Px,
        heavilyCompressed: Ux < Kx
      }
    }
    class tx extends Error {}
    class Ox extends Error {}

    function Vx(xx) {
      var px;
      let {
        schematicId: gx,
        hasReadUploadPolicy: Px,
        onPolicyValidationError: fx,
        onThumbnailReady: zx
      } = xx;
      const {
        t: ax
      } = (0, Fx.D)(), [Nx, lx] = (0, Zx.useState)(null), [Ix, cx] = (0, Zx.useState)(""), [vx, dx] = (0, Zx.useState)(""), [qx, hx] = (0, Zx.useState)(!0), [nx, ox] = (0, Zx.useState)(!1), Lx = (0, Zx.useRef)(!1), [Tx, Cx] = (0, Zx.useState)(null), [Hx, Bx] = (0, Zx.useState)(!1), [ex, yx] = (0, Zx.useState)(!1), Dx = (0, Zx.useRef)(0), {
        getRootProps: Jx,
        getInputProps: Qx,
        isDragActive: Kx
      } = (0, Xx.d)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async xx => {
          if (0 === xx.length) return;
          const px = xx[0],
            gx = ++Dx.current;
          Cx(null), Bx(!1), lx(null), cx(px.name);
          try {
            const xx = await Wx(px);
            if (gx !== Dx.current) return;
            lx(xx), Bx(xx.heavilyCompressed)
          } catch (Zx) {
            if (gx !== Dx.current) return;
            Cx(ax(Zx instanceof tx ? "thumbnail:portraitImagesNotAllowed" : Zx instanceof Ox ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), Vx = Ix.length <= 30 ? Ix : `${Ix.slice(0,27)}...`, Mx = null !== (px = null === Nx || void 0 === Nx ? void 0 : Nx.base64Jpg) && void 0 !== px ? px : null, Gx = vx.trim(), Sx = Gx.length >= sx.j && Gx.length <= sx.i, ux = ex && !Nx && !Tx, ix = ex && !Sx;
      return (0, Yx.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Yx.jsxs)("div", {
          ...Jx({
            className: wx()("ThumbnailUploadDropzone", {
              ActiveDrag: Kx,
              ValidationError: ux
            })
          }),
          children: [(0, Yx.jsx)("input", {
            ...Qx()
          }), !Kx && Mx ? (0, Yx.jsxs)(Yx.Fragment, {
            children: [(0, Yx.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Yx.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Yx.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Yx.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Yx.jsx)("img", {
                    src: Mx,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Yx.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Yx.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Yx.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Yx.jsx)("img", {
                    src: Mx,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Yx.jsxs)("div", {
              children: [(0, Yx.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Vx
              }), (0, Yx.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: ax("thumbnail:preview")
              })]
            })]
          }) : (0, Yx.jsxs)(Yx.Fragment, {
            children: [(0, Yx.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Yx.jsx)(kx.b, {
                name: "image"
              })
            }), (0, Yx.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: ax("thumbnail:dragImageHere")
            })]
          })]
        }), ux && (0, Yx.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ax("thumbnail:imageRequired")
        }), (0, Yx.jsx)(bx.d, {
          className: wx()("ThumbnailUploadNameInput", {
            ValidationError: ix
          }),
          placeholderText: ax("thumbnail:thumbnailName"),
          defaultValue: vx,
          onValueChange: xx => {
            dx(xx)
          },
          maxLength: sx.i
        }), ix && (0, Yx.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ax("thumbnail:nameRequired", {
            min: sx.j,
            max: sx.i
          })
        }), (0, Yx.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Yx.jsx)("input", {
            type: "checkbox",
            checked: qx,
            onChange: xx => {
              hx(xx.target.checked)
            }
          }), ax("thumbnail:setAsThumbnailOnceApproved")]
        }), Hx && (0, Yx.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: ax("thumbnail:heavyCompressionWarning")
        }), Tx && (0, Yx.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Tx
        }), (0, Yx.jsx)(Ux.p, {
          disabled: nx,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (yx(!0), !Lx.current && Nx && Sx && Px) {
              Lx.current = !0, ox(!0), Cx(null);
              try {
                await zx(Nx.base64Jpg, Gx, qx ? gx : null)
              } catch (xx) {
                Cx(xx.errorMessageForUser ? ax(xx.errorMessageForUser, xx.errorMessageTranslationParams) : ax("thumbnail:failedToUploadImage"))
              } finally {
                Lx.current = !1, ox(!1)
              }
            } else Px || fx()
          },
          children: ax(nx ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Mx = 2e3;

    function Gx(xx) {
      let {
        schematicId: px,
        ownedThumbnailCount: gx,
        onClose: Px,
        onThumbnailReady: Ux
      } = xx;
      const {
        t: bx
      } = (0, Fx.D)(), {
        userContext: zx
      } = (0, Bx.c)(), [ax, Nx] = (0, Zx.useState)(!1), [lx, Ix] = (0, Zx.useState)(!1), [cx, vx] = (0, Zx.useState)(!1), dx = (0, Zx.useRef)(), {
        loading: qx,
        eligibility: hx
      } = (0, Dx.b)(), nx = (0, Dx.c)();
      (0, Zx.useEffect)((() => () => {
        clearTimeout(dx.current)
      }), []);
      const ox = [];
      zx.isLoggedIn() || ox.push(bx("thumbnail:mustBeLoggedInToUpload")), gx >= sx.X && ox.push(bx("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: sx.X
      }));
      const Lx = null === hx || void 0 === hx ? void 0 : hx.thumbnailUploadWait;
      if (Lx && ox.push(nx("accountAge" === Lx.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Lx.until)), !ax && ox.length > 0) return (0, Yx.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, Yx.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: bx("thumbnail:cannotUploadThumbnail")
        }), ox.map((xx => (0, Yx.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, Yx.jsx)(kx.b, {
            name: "triangle-exclamation"
          }), (0, Yx.jsx)("span", {
            children: xx
          })]
        }, xx)))]
      });
      if (qx) return (0, Yx.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, Yx.jsx)(fx.e, {})
      });
      return (0, Yx.jsxs)("div", {
        className: wx()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: ax
        }),
        children: [ax && (0, Yx.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, Yx.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, Yx.jsx)(kx.b, {
              name: "check"
            }), (0, Yx.jsx)(yx.d, {})]
          }), (0, Yx.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: bx("thumbnail:thumbnailUploaded")
          })]
        }), (0, Yx.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: bx("thumbnail:uploadThumbnail")
        }), (0, Yx.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, Yx.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, Yx.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: bx("thumbnail:chooseImage", {
                maxSizeKb: Qx
              })
            }), (0, Yx.jsx)(Vx, {
              schematicId: px,
              hasReadUploadPolicy: lx,
              onPolicyValidationError: () => {
                vx(!0)
              },
              onThumbnailReady: async (xx, px, gx) => {
                await Ux(xx, px, gx), Nx(!0), dx.current = setTimeout(Px, Mx)
              }
            })]
          }), (0, Yx.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, Yx.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: bx("thumbnail:uploadPolicy")
            }), (0, Yx.jsx)(Jx.b, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, Yx.jsxs)("label", {
              className: wx()("ThumbnailUploadCheckbox Policy", {
                ValidationError: cx && !lx
              }),
              children: [(0, Yx.jsx)("input", {
                type: "checkbox",
                checked: lx,
                onChange: xx => {
                  Ix(xx.target.checked)
                }
              }), bx("thumbnail:agreeToUploadPolicy")]
            }), cx && !lx && (0, Yx.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: bx("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function Sx(xx) {
      let {
        imageUrl: px,
        thumbnailName: gx,
        onClose: Zx
      } = xx;
      const {
        t: Px
      } = (0, Fx.D)();
      return (0, Yx.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Yx.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: Px("thumbnail:deleteThumbnail")
        }), (0, Yx.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== px && (0, Yx.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: px,
            alt: gx
          }), (0, Yx.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: gx
          })]
        }), (0, Yx.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Px("thumbnail:deleteThumbnailConfirmation")
        }), (0, Yx.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Yx.jsxs)(Ux.L, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Zx(!0),
            children: [(0, Yx.jsx)(kx.b, {
              name: "trash-can"
            }), " ", Px("general:delete")]
          }), (0, Yx.jsx)(Ux.j, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Zx(!1),
            children: Px("general:cancel")
          })]
        })]
      })
    }
    var ux = gx(142);
    const ix = ["thumbnail:policyFollowGuidelines"],
      rx = {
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
          policyRows: ix,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: ix,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: ix,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function mx(xx) {
      let {
        rejectedThumbnails: px,
        isAcknowledging: gx,
        onAcknowledge: Zx
      } = xx;
      const {
        t: Px
      } = (0, Fx.D)();
      return (0, Yx.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Yx.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Px("thumbnail:rejectedByModerators")
        }), px.map((xx => (0, Yx.jsx)(Ex, {
          rejected: xx
        }, xx.thumbnail.id))), (0, Yx.jsx)(Ux.p, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Zx,
          disabled: gx,
          children: gx ? (0, Yx.jsx)(fx.e, {}) : Px("thumbnail:gotIt")
        })]
      })
    }

    function Ex(xx) {
      var px;
      let {
        rejected: {
          thumbnail: gx,
          rejection: Zx
        }
      } = xx;
      const {
        t: Px
      } = (0, Fx.D)(), Ux = null !== (px = (0, ux.d)(rx, Zx.policyId)) && void 0 !== px ? px : rx["custom-game-bad-thumbnail"], bx = new Date(Zx.at).toLocaleDateString();
      return (0, Yx.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Yx.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== gx.preview && (0, Yx.jsx)("img", {
            src: gx.preview,
            alt: gx.name
          }), null === gx.preview && (0, Yx.jsx)(kx.b, {
            name: "image-slash"
          })]
        }), (0, Yx.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Yx.jsx)("div", {
            className: "RejectedThumbnailName",
            children: gx.name
          }), (0, Yx.jsx)("div", {
            children: null !== Zx.gameName ? Px("thumbnail:rejectedGameAndDate", {
              game: Zx.gameName,
              date: bx
            }) : bx
          }), null !== Zx.reason && (0, Yx.jsx)("div", {
            children: Px("creatorModeration:moderatorNote", {
              reason: Zx.reason
            })
          }), Ux.policyRows.length > 0 && (0, Yx.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Ux.policyRows.map((xx => (0, Yx.jsxs)("li", {
              children: [(0, Yx.jsx)(kx.b, {
                name: "x"
              }), (0, Yx.jsx)("span", {
                children: Px(xx)
              })]
            }, xx)))
          }), (0, Yx.jsxs)("div", {
            children: [null !== Ux.example && null === Zx.reason && `${Px(Ux.example)} `, Px(Ux.fix)]
          })]
        })]
      })
    }
    var jx = gx(1444);

    function Rx(xx) {
      return null !== xx.preview ? xx.preview : xx.approved ? `${jx.clientSideServerUrls.s3Url}/${(0,Tx.h)(xx.id)}` : null
    }

    function Ax(xx) {
      return null !== xx.pendingKey ? {
        pendingKey: xx.pendingKey
      } : {
        thumbnailId: xx.id
      }
    }

    function xp(xx) {
      var px, gx;
      let {
        schematicData: bx,
        updateSchematicData: zx,
        publishFormEnabled: sx,
        onClose: ax
      } = xx;
      const {
        t: Nx
      } = (0, Fx.D)(), {
        userContext: lx,
        isUserContextUpdating: Ix
      } = (0, Bx.c)(), cx = (0, Hx.c)(), [vx, dx] = (0, Zx.useState)([]), [qx, hx] = (0, Zx.useState)([]), [nx, ox] = (0, Zx.useState)(!0), [Lx, Tx] = (0, Zx.useState)(!1), [Xx, yx] = (0, Zx.useState)(null !== (px = bx.customThumbnailId) && void 0 !== px ? px : null), [Dx, Jx] = (0, Zx.useState)(null), Qx = (0, Zx.useRef)(null !== (gx = bx.customThumbnailId) && void 0 !== gx ? gx : null), Kx = (0, Zx.useRef)(0), Wx = (0, Zx.useRef)(null), tx = (0, Zx.useRef)(null), Ox = (0, Zx.useRef)(null), Vx = (0, Zx.useRef)(!1);

      function Mx(xx, px) {
        Ox.current && (clearTimeout(Ox.current), Ox.current = null), Jx(xx), null !== xx && px && (Ox.current = setTimeout((() => {
          Jx(null), Ox.current = null
        }), 5e3))
      }(0, Zx.useEffect)((() => () => {
        clearTimeout(tx.current), clearTimeout(Ox.current)
      }), []);
      const ux = (0, Zx.useCallback)((() => {
        ox(!0), Cx.e.getOwnedThumbnails(lx).then((xx => {
          const px = [],
            gx = [];
          for (const Zx of xx.thumbnails) Zx.rejection ? px.push({
            thumbnail: Zx,
            rejection: Zx.rejection
          }) : gx.push(Zx);
          px.sort(((xx, px) => px.rejection.at - xx.rejection.at)), gx.sort(((xx, px) => {
            const gx = xx.approved ? 1 : 0,
              Zx = (px.approved ? 1 : 0) - gx;
            return 0 !== Zx ? Zx : px.lastUpdatedAt - xx.lastUpdatedAt
          })), hx(px), dx(gx)
        })).catch((xx => {
          console.error("Failed to fetch thumbnails:", xx)
        })).finally((() => {
          ox(!1)
        }))
      }), [lx]);
      async function ix(xx, px, gx) {
        return Cx.e.uploadSchematicThumbnail(lx, xx, px, gx).then((() => {
          Mx({
            text: Nx("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), ux()
        }))
      }

      function rx() {
        Kx.current = Date.now(), tx.current = null;
        const xx = Wx.current;
        Wx.current = null, Mx({
          text: Nx("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Cx.e.setSchematicThumbnail(lx, bx.schematicId, xx).then((() => {
          cx.current && (Mx({
            text: Nx("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Qx.current = xx, zx("customThumbnailId", xx), zx("customThumbnailBlurhash", void 0), zx("customThumbnailVariants", void 0))
        })).catch((xx => {
          cx.current && (Mx({
            text: xx.errorMessageForUser ? Nx(xx.errorMessageForUser, xx.errorMessageTranslationParams) : Nx("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), yx(Qx.current))
        }))
      }

      function Ex(xx) {
        yx(xx), Wx.current = xx;
        const px = Date.now() - Kx.current;
        px >= 1e3 ? rx() : (Mx({
          text: Nx("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), tx.current || (tx.current = setTimeout((() => {
          rx()
        }), 1e3 - px)))
      }
      return (0, Zx.useEffect)((() => {
        !1 === Ix && ux()
      }), [Ix, ux]), (0, Yx.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Yx.jsxs)("div", {
          className: "SectionTitle",
          children: [Nx("thumbnail:gameThumbnail"), Dx && (0, Yx.jsx)("span", {
            className: wx()("ThumbnailActionMsg", `ThumbnailActionMsg--${Dx.type}`),
            children: Dx.text
          })]
        }), (0, Yx.jsxs)("div", {
          className: "SectionBody",
          children: [qx.length > 0 && (0, Yx.jsx)(mx, {
            rejectedThumbnails: qx,
            isAcknowledging: Lx,
            onAcknowledge: async function() {
              Tx(!0);
              const xx = await Promise.allSettled(qx.map((xx => {
                let {
                  thumbnail: px
                } = xx;
                return Cx.e.deleteSchematicThumbnail(lx, Ax(px))
              })));
              if (!cx.current) return;
              Tx(!1);
              const px = xx.filter((xx => "rejected" === xx.status));
              px.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", px), Mx({
                text: Nx("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), ux()
            }
          }), (0, Yx.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Yx.jsxs)("div", {
              className: wx()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Xx
              }),
              onClick: () => Ex(null),
              children: [(0, Yx.jsx)(ex.e, {
                game: {
                  schematicId: bx.schematicId,
                  imageBlurhash: bx.imageBlurhash
                }
              }), (0, Yx.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Nx("general:default")
              })]
            }), nx && (0, Yx.jsx)(fx.e, {}), vx.map((xx => {
              var px;
              const gx = Rx(xx);
              return (0, Yx.jsxs)("div", {
                className: wx()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: xx.approved && Xx === xx.id,
                  ThumbnailGridItemPending: !xx.approved
                }),
                onClick: () => {
                  xx.approved && Ex(xx.id)
                },
                children: [null !== gx && (0, Yx.jsx)("img", {
                  src: gx,
                  alt: xx.name
                }), (0, Yx.jsx)(Ux.L, {
                  className: "ThumbnailDeleteButton",
                  onClick: px => async function(xx, px) {
                    xx.stopPropagation();
                    const gx = await Px.NotificationProvider.showCustomPopup({
                        body: xx => (0, Yx.jsx)(Sx, {
                          imageUrl: Rx(px),
                          thumbnailName: px.name,
                          onClose: px => {
                            px && (Vx.current = !0), xx()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: ax
                      }).getResult(),
                      Zx = Vx.current;
                    Vx.current = !1, Zx && !0 === gx && (cx.current && Mx({
                      text: Nx("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Cx.e.deleteSchematicThumbnail(lx, Ax(px)).then((() => {
                      cx.current && (Mx({
                        text: Nx("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== px.id && Qx.current === px.id && Ex(null), ux())
                    })).catch((xx => {
                      cx.current && Mx({
                        text: xx.errorMessageForUser ? Nx(xx.errorMessageForUser, xx.errorMessageTranslationParams) : Nx("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(px, xx),
                  children: (0, Yx.jsx)(kx.b, {
                    name: "trash-can"
                  })
                }), xx.approved && (0, Yx.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: xx.name
                }), !xx.approved && (0, Yx.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Yx.jsx)(kx.b, {
                    name: "hourglass-clock"
                  })
                }), !xx.approved && (0, Yx.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [xx.name, (0, Yx.jsx)("br", {}), Nx("thumbnail:pendingApproval")]
                })]
              }, null !== (px = xx.id) && void 0 !== px ? px : xx.pendingKey)
            })), (0, Yx.jsxs)("div", {
              className: wx()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !sx
              }),
              onClick: () => {
                sx && function(xx) {
                  let {
                    schematicId: px,
                    ownedThumbnailCount: gx,
                    onThumbnailReady: Zx,
                    onClose: Ux
                  } = xx;
                  Px.NotificationProvider.showCustomPopup({
                    body: xx => (0, Yx.jsx)(Gx, {
                      schematicId: px,
                      ownedThumbnailCount: gx,
                      onClose: xx,
                      onThumbnailReady: Zx
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Ux,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: bx.schematicId,
                  ownedThumbnailCount: vx.length,
                  onThumbnailReady: ix,
                  onClose: ax
                })
              },
              children: [(0, Yx.jsx)(kx.b, {
                name: "plus"
              }), (0, Yx.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Nx("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var pp = gx(2751),
      gp = gx(7037),
      Zp = gx(7043),
      Pp = gx(7075);

    function Up(xx) {
      let {
        schematicData: px,
        setTexturePack: gx,
        initializeTexturePack: Px,
        publishFormEnabled: Ux
      } = xx;
      const {
        t: bx
      } = (0, Fx.D)(), [fx, zx] = (0, Zx.useState)(null), [kx, sx] = (0, Zx.useState)(null), [ax, Nx] = (0, Zx.useState)(!1), lx = (0, Hx.c)(), Ix = Ux && !ax, cx = px.customTexturePackKey;

      function vx(xx) {
        var px;
        zx(xx.metaData.id), sx(null !== (px = xx.metaData.fromFolderName) && void 0 !== px ? px : null), (xx.metaData.id !== pp.o.CUSTOM || xx.metaData.fromFolderName) && gx(xx)
      }
      return (0, Zx.useEffect)((() => {
        cx && (Nx(!0), (0, gp.d)(cx).then((xx => {
          var px;
          lx.current && (xx ? (zx(xx.metaData.id), sx(null !== (px = xx.metaData.fromFolderName) && void 0 !== px ? px : null), Px(xx)) : console.error(`No texture pack at ${cx}`))
        })).catch((xx => {
          console.error("Error fetching texture pack: ", xx)
        })).finally((() => {
          Nx(!1)
        })))
      }), [cx, Px, lx]), (0, Yx.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Yx.jsx)("div", {
          className: "SectionTitle",
          children: bx("customTexturePack:customTexturePack")
        }), (0, Yx.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Yx.jsx)("div", {
            className: wx()("TexturePack", {
              Selected: null === fx && !ax,
              Disabled: !Ix
            }),
            onClick: () => {
              Ix && (zx(null), gx(null), sx(null))
            },
            children: (0, Yx.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(pp.o).map((xx => (0, Yx.jsx)(Zp.f, {
            id: xx,
            isSelected: xx === fx,
            setSelected: vx,
            disabled: !Ix
          }, xx)))]
        }), fx === pp.o.CUSTOM && (0, Yx.jsx)(Pp.b, {
          folderName: kx,
          onTexturePackUpdated: vx,
          disabled: !Ix,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var bp = gx(7109);

    function Fp(xx) {
      var px;
      let {
        gameCategory: gx,
        setGameCategory: Zx,
        disabled: Px
      } = xx;
      const bx = null !== (px = (0, Nx.bb)(gx)) && void 0 !== px ? px : "other";
      return (0, Yx.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Yx.jsx)(cx.i, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Px,
          children: (0, Yx.jsx)(vx.e, {
            options: Nx.U.map((xx => ({
              value: xx,
              label: Nx.S[xx]
            }))),
            value: bx,
            onChange: xx => {
              xx.value !== bx && Zx(Nx.M[xx.value][0])
            }
          })
        }), (0, Yx.jsx)(cx.i, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Px,
          children: (0, Yx.jsx)("div", {
            className: "GameCategoryOptions",
            children: Nx.M[bx].map((xx => (0, Yx.jsx)(Ux.S, {
              active: xx === gx,
              onClick: () => {
                Zx(xx)
              },
              children: (0, Nx._)(xx)
            }, xx)))
          })
        })]
      })
    }
    var fp = gx(6994);

    function zp(xx) {
      let {
        editor: px,
        onClose: gx
      } = xx;
      const {
        t: Zx
      } = (0, Fx.D)(), {
        schematicData: Px,
        updateSchematicData: Ux,
        publishFormEnabled: fx,
        formEnabled: zx
      } = px;
      return (0, Yx.jsxs)(Yx.Fragment, {
        children: [(0, Yx.jsxs)(qx, {
          icon: "pen-to-square",
          title: Zx("worldBuilder:basicsSection"),
          disabled: !zx,
          children: [(0, Yx.jsx)(hx, {
            label: Zx("general:name"),
            caption: Zx("worldBuilder:schematicNameTagsHint"),
            children: (0, Yx.jsx)(bx.d, {
              className: "SchematicPageName",
              defaultValue: Px.name,
              onValueChange: xx => Ux("name", xx),
              placeholderText: Zx("worldBuilder:schematicNamePlaceholder"),
              maxLength: sx.sb
            })
          }), (0, Yx.jsx)(hx, {
            label: Zx("general:description"),
            children: (0, Yx.jsx)(bx.d, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Px.description,
              onValueChange: xx => Ux("description", xx),
              placeholderText: Zx("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: sx.qb
            })
          }), (0, Yx.jsx)(Fp, {
            gameCategory: Px.gameCategory,
            setGameCategory: xx => Ux("gameCategory", xx),
            disabled: !fx
          }), !0 === Px.gamePublished && (0, Yx.jsx)(xp, {
            schematicData: Px,
            updateSchematicData: Ux,
            publishFormEnabled: fx,
            onClose: function() {
              null === gx || void 0 === gx || gx()
            }
          }), (0, Yx.jsx)(fp.g, {})]
        }), (0, Yx.jsx)(ox, {
          schematicData: Px,
          updateSchematicData: Ux,
          publishFormEnabled: fx,
          formEnabled: zx
        }), !0 === Px.gamePublished && (0, Yx.jsx)(qx, {
          icon: "palette",
          title: Zx("worldBuilder:texturePackSection"),
          disabled: !zx,
          children: (0, Yx.jsx)(Up, {
            schematicData: Px,
            setTexturePack: px.setTexturePack,
            initializeTexturePack: px.initializeTexturePack,
            publishFormEnabled: fx
          })
        })]
      })
    }

    function kp(xx) {
      let {
        editor: px
      } = xx;
      const {
        t: gx
      } = (0, Fx.D)(), {
        schematicData: Zx,
        formEnabled: Px,
        hasUnsavedChanges: bx,
        publishSuspendedUntil: sx
      } = px, ax = (0, Dx.f)(), wx = !0 === Zx.gamePublished ? sx : null, Nx = Px && bx && null === wx;
      return (0, Yx.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== wx && (0, Yx.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: ax(wx)
        }), Px && bx && null === wx && (0, Yx.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Yx.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), gx("worldBuilder:unsavedChanges")]
        }), (0, Yx.jsx)(zx.h, {
          tooltipInner: (0, Yx.jsx)("div", {
            className: "SaveButtonTooltip",
            children: gx(Px && !bx ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Yx.jsxs)(Ux.g, {
            className: "SaveChangesButton",
            onClick: () => px.saveSchematic(Zx.gamePublished),
            disabled: !Nx,
            children: [(0, Yx.jsxs)("span", {
              className: Px ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Yx.jsx)(kx.b, {
                name: "wrench"
              }), " ", gx("worldBuilder:saveChanges")]
            }), !Px && (0, Yx.jsx)(fx.e, {})]
          })
        })]
      })
    }

    function sp(xx) {
      let {
        schematic: px,
        onSchematicUpdate: gx,
        onClose: Px,
        inSourceWorld: bx,
        presetGameCategory: fx
      } = xx;
      const {
        t: zx
      } = (0, Fx.D)();

      function kx() {
        null === Px || void 0 === Px || Px()
      }
      const sx = (0, bp.d)(px, {
        onNavigateAway: kx,
        inSourceWorld: bx,
        presetGameCategory: fx
      });
      return (0, Zx.useEffect)((() => {
        null === gx || void 0 === gx || gx(sx.schematicData)
      }), [sx.schematicData, gx]), (0, Yx.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Yx.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Yx.jsx)(Ux.e, {
            onClick: kx,
            children: zx("worldBuilder:back")
          }), (0, Yx.jsx)(qx, {
            icon: "rocket-launch",
            title: zx("worldBuilder:actionsSection"),
            disabled: !sx.formEnabled,
            children: (0, Yx.jsx)(Lx.e, {
              editor: sx
            })
          }), (0, Yx.jsx)(zp, {
            editor: sx,
            onClose: kx
          })]
        }), (0, Yx.jsx)(kp, {
          editor: sx
        })]
      })
    }

    function ap(xx) {
      let {
        schematic: px,
        onSchematicUpdate: gx,
        onClose: Zx,
        inSourceWorld: Ux,
        presetGameCategory: bx
      } = xx;
      Px.NotificationProvider.showCustomPopup({
        body: xx => (0, Yx.jsx)(sp, {
          schematic: px,
          onSchematicUpdate: gx,
          onClose: xx,
          inSourceWorld: Ux,
          presetGameCategory: bx
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Zx,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6986: (xx, px, gx) => {
    gx.d(px, {
      e: () => wx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1429),
      bx = gx(1693),
      Fx = gx(1770),
      fx = gx(1662),
      zx = gx(1780),
      kx = gx(6994),
      sx = gx(7005),
      ax = gx(1526);

    function wx(xx) {
      let {
        editor: px,
        className: gx,
        publishRefusal: Zx = null
      } = xx;
      const {
        t: wx
      } = (0, Ux.D)(), {
        schematicData: Nx,
        formEnabled: lx,
        publishFormEnabled: Ix,
        publishSuspendedUntil: cx
      } = px, vx = !lx || !Ix, dx = (0, sx.f)();
      return (0, ax.jsxs)("div", {
        className: Px()("PublishButtonContainer", gx),
        children: [px.canEditSourceWorld && (0, ax.jsxs)(Fx.g, {
          onClick: px.editSourceWorld,
          disabled: !lx,
          children: [(0, ax.jsx)(bx.b, {
            name: "edit"
          }), " ", wx("worldBuilder:editSourceWorld")]
        }), !Nx.gamePublished && (0, ax.jsx)(fx.h, {
          tooltipInner: (0, ax.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Zx && void 0 !== Zx ? Zx : wx("worldBuilder:publishAsGameDescription")
          }),
          children: (0, ax.jsxs)(Fx.p, {
            onClick: () => px.saveSchematic(!0),
            disabled: vx || null !== Zx || null !== cx,
            children: [(0, ax.jsx)(bx.b, {
              name: "rocket-launch"
            }), " ", wx("worldBuilder:publishAsGame"), " ", (0, ax.jsx)(bx.b, {
              name: "info-circle"
            })]
          })
        }), !0 === Nx.gamePublished && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)(fx.h, {
            tooltipInner: (0, ax.jsx)("div", {
              className: "PublishButtonTooltip",
              children: wx("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, ax.jsxs)(Fx.L, {
              onClick: px.unpublishSchematic,
              disabled: vx,
              children: [(0, ax.jsx)(bx.b, {
                name: "rocket-launch"
              }), " ", wx("worldBuilder:unpublishAsGame"), " ", (0, ax.jsx)(bx.b, {
                name: "info-circle"
              })]
            })
          }), (0, ax.jsxs)(Fx.g, {
            onClick: px.playGame,
            disabled: vx,
            children: [(0, ax.jsx)(bx.b, {
              name: "joystick"
            }), " ", wx("general:playGame")]
          })]
        }), !lx && (0, ax.jsx)(zx.e, {
          loaderType: "Secondary"
        }), !Nx.gamePublished && null !== cx && (0, ax.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: dx(cx)
        }), px.askingPublishingPolicy && (0, ax.jsx)(kx.d, {
          onAnswer: px.answerPublishingPolicy
        })]
      })
    }
  },
  7037: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      f: () => Ux
    });
    var Zx = gx(1444),
      Px = gx(1834);
    async function Ux(xx, px) {
      try {
        return await Px.e.getGame(xx, px, !0)
      } catch (gx) {
        if ((0, Px.h)(gx)) throw gx;
        return console.error("Failed to get game, asking again", gx), await Px.e.getGame(xx, px, !0)
      }
    }
    async function bx(xx) {
      const px = await fetch(`${Zx.clientSideServerUrls.s3Url}/${xx}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === px.status || 403 === px.status) return null;
      if (!px.ok) throw new Error(`Failed to download the texture pack (${px.status})`);
      return await px.json()
    }
  },
  7005: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      c: () => fx,
      f: () => zx
    });
    var Zx = gx(74),
      Px = gx(1834),
      Ux = gx(1429),
      bx = gx(1369);

    function Fx() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: px
      } = (0, bx.c)(), [gx, Ux] = (0, Zx.useState)((() => ({
        loading: xx && px.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Zx.useEffect)((() => {
          if (!xx || !px.isLoggedIn()) return void Ux({
            loading: !1,
            eligibility: null
          });
          let gx = !1;
          return Px.e.getCreatorEligibility(px).then((xx => {
            gx || Ux({
              loading: !1,
              eligibility: xx
            })
          })).catch((xx => {
            console.warn("Failed to load creator eligibility", xx), gx || Ux({
              loading: !1,
              eligibility: null
            })
          })), () => {
            gx = !0
          }
        }), [px, xx]), null === gx.eligibility) return gx;
      const Fx = Date.now(),
        {
          thumbnailUploadWait: fx,
          publishSuspendedUntil: zx
        } = gx.eligibility;
      return {
        loading: gx.loading,
        eligibility: {
          thumbnailUploadWait: null !== fx && fx.until > Fx ? fx : null,
          publishSuspendedUntil: null !== zx && zx > Fx ? zx : null
        }
      }
    }

    function fx() {
      const {
        t: xx,
        selectedLanguage: px
      } = (0, Ux.D)();
      return (gx, Zx) => xx(gx, {
        date: (0, Ux.f)(px.code, gx, Zx, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function zx() {
      const {
        t: xx,
        selectedLanguage: px
      } = (0, Ux.D)();
      return gx => {
        const Zx = "worldBuilder:publishSuspended";
        return xx(Zx, {
          date: (0, Ux.f)(px.code, Zx, gx, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7109: (xx, px, gx) => {
    gx.d(px, {
      d: () => dx
    });
    var Zx = gx(74),
      Px = gx(133),
      Ux = gx(775),
      bx = gx(739),
      Fx = gx(3604),
      fx = gx(1870),
      zx = gx(24),
      kx = gx(2406),
      sx = gx(1834),
      ax = gx(6167),
      wx = gx(1648),
      Nx = gx(1994),
      lx = gx(1369),
      Ix = gx(1844),
      cx = gx(7005);

    function vx(xx, px) {
      return {
        schematicId: xx.schematicId,
        name: xx.name,
        description: xx.description,
        gamePublished: px,
        gameCategory: xx.gameCategory,
        defaultGamemode: xx.defaultGamemode,
        voidDeathHeight: xx.voidDeathHeight,
        disableKeepInventory: xx.disableKeepInventory,
        disableTpRequests: xx.disableTpRequests,
        disableLobbySpawn: xx.disableLobbySpawn,
        disableMobs: xx.disableMobs,
        disableSpawnProtection: xx.disableSpawnProtection,
        disableFallDamage: xx.disableFallDamage,
        worldBorder: xx.worldBorder,
        hideLobbyCode: xx.hideLobbyCode,
        enableSmpMarketplace: xx.enableSmpMarketplace,
        enableSurvivalGuns: xx.enableSurvivalGuns,
        enableSpawnReset: xx.enableSpawnReset,
        enableDayNight: xx.enableDayNight,
        persistWorld: xx.persistWorld,
        persistInventory: xx.persistInventory
      }
    }

    function dx(xx) {
      var px, gx;
      let {
        onNavigateAway: dx,
        inSourceWorld: Yx = !1,
        canManage: qx = !0,
        presetGameCategory: hx = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: nx
      } = (0, lx.c)(), ox = (0, Ix.useNavigatePreserveSearch)(), [Lx, Tx] = (0, Zx.useState)({
        ...xx,
        gameCategory: null !== hx && void 0 !== hx ? hx : xx.gameCategory
      }), [Cx, Hx] = (0, Zx.useState)("Enter"), [Bx, ex] = (0, Zx.useState)(void 0), [Xx, yx] = (0, Zx.useState)(!1), Dx = (0, Zx.useRef)(vx(xx, xx.gamePublished)), Jx = (0, Zx.useRef)(void 0), Qx = "Enter" === Cx, Kx = null !== (px = null === (gx = (0, cx.b)(qx).eligibility) || void 0 === gx ? void 0 : gx.publishSuspendedUntil) && void 0 !== px ? px : null, Wx = nx.playerHasRank("developer") || nx.playerHasRank("admin") || "Enter" === Cx && !1 !== Lx.schematicContainsSpawnBlock, tx = void 0 !== Bx && Bx !== Jx.current || JSON.stringify(vx(Lx, Lx.gamePublished)) !== JSON.stringify(Dx.current);

      function Ox(xx, px) {
        Tx((gx => ({
          ...gx,
          [xx]: px
        })))
      }
      const Vx = (0, Zx.useCallback)((xx => {
        Jx.current = xx, ex(xx)
      }), []);

      function Mx() {
        return (0, fx.z)((0, Ux.v)(Lx.schematicId), Lx)
      }

      function Gx(xx, px) {
        Hx("Loading");
        const gx = vx(Lx, xx),
          Zx = Bx !== Jx.current ? Bx : void 0;
        sx.e.updateSchematic(nx, gx, Zx, px).then((px => {
          let {
            customTexturePackKey: Zx
          } = px;
          Hx("Success"), Ox("customTexturePackKey", Zx), Dx.current = gx, Jx.current = void 0, ex(void 0), !xx || Lx.gamePublished || dx || Nx.f.showGamePublished(Lx.name, Mx()), setTimeout((() => {
            Ox("gamePublished", xx), Hx("Enter")
          }), 1e3)
        })).catch((xx => {
          if (xx instanceof bx.b && xx.errorMessageForUser === Fx.G && void 0 === px) return Hx("Enter"), void yx(!0);
          var gx;
          (console.error("Failed to save schematic:", xx), Hx("Error"), xx instanceof bx.b && xx.errorMessageForUser) && wx.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: xx.errorMessageForUser,
            textOpts: {
              subtitle: null !== (gx = xx.errorMessageTranslationParams) && void 0 !== gx ? gx : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            Hx("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Lx,
        updateSchematicData: Ox,
        setTexturePack: ex,
        initializeTexturePack: Vx,
        updateState: Cx,
        formEnabled: Qx,
        publishFormEnabled: Wx,
        hasUnsavedChanges: tx,
        publishSuspendedUntil: Kx,
        canEditSourceWorld: !Yx,
        saveSchematic: Gx,
        unpublishSchematic: function() {
          wx.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((xx => {
            !0 === xx && Gx(!1)
          }))
        },
        askingPublishingPolicy: Xx,
        answerPublishingPolicy: function(xx) {
          yx(!1), xx && Gx(!0, Fx.J)
        },
        editSourceWorld: function() {
          Hx("Loading"), ax.b.getSourceWorld(Lx.schematicId).then((xx => {
            kx.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, zx.l)("other"), ox((0, Px.b)("classic", xx)), null === dx || void 0 === dx || dx()
          })).catch((xx => {
            console.error("Failed to get source world:", xx), Hx("Error"), setTimeout((() => {
              Hx("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          kx.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), ox(Mx()), null === dx || void 0 === dx || dx()
        }
      }
    }
  },
  6974: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);