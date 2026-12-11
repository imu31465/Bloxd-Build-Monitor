export const id = 137;
export const ids = [137];
export const modules = {
  7306: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => hx,
      f: () => px,
      h: () => Px
    });
    var Kx = Hx(1475),
      rx = (Hx(7314), Hx(1391)),
      vx = Hx(1311),
      Bx = Hx.n(vx),
      ox = Hx(1670),
      fx = (Hx(76), Hx(6256)),
      cx = Hx(1700),
      Tx = Hx(1482);

    function px(xx) {
      let {
        children: Ex,
        label: Hx,
        className: vx,
        circleInfoText: fx,
        disabled: px,
        onLabelClick: hx
      } = xx;
      const {
        t: Px
      } = (0, rx.J)(), Zx = (0, Tx.jsxs)(Kx.b, {
        level: 2,
        surface: "panel",
        className: Bx()("Label", {
          ClickableLabel: void 0 !== hx
        }),
        onClick: hx,
        children: [Px(Hx), fx && (0, Tx.jsx)(cx.c, {
          name: "circle-info"
        })]
      });
      return (0, Tx.jsxs)("div", {
        className: Bx()("LabeledInput", {
          [vx]: vx,
          DisabledLabelInput: px
        }),
        children: [fx && (0, Tx.jsx)(ox.g, {
          tooltipInner: (0, Tx.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Px(fx)
          }),
          children: Zx
        }), !fx && Zx, Ex]
      })
    }

    function hx(xx) {
      let {
        checked: Ex,
        setChecked: Hx,
        disabled: rx = !1
      } = xx;
      return (0, Tx.jsx)(Kx.b, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": rx || void 0,
        onClick: xx => {
          rx || Hx(!Ex)
        },
        children: (0, Tx.jsx)(fx.d, {
          checked: Ex,
          onChange: xx => {
            Hx(xx.target.checked)
          },
          disabled: rx
        })
      })
    }

    function Px(xx) {
      let {
        checked: Ex,
        setChecked: Hx,
        disabled: Kx
      } = xx;
      return (0, Tx.jsx)("div", {
        className: Bx()("SwitchContainer", {
          SwitchContainerDisabled: Kx
        }),
        onClick: () => {
          Kx || Hx(!Ex)
        },
        children: (0, Tx.jsx)(fx.d, {
          checked: Ex,
          onChange: xx => {
            Hx(xx.target.checked)
          },
          disabled: !!Kx
        })
      })
    }
  },
  7323: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(6524),
      Bx = Hx(1391),
      ox = Hx(1475),
      fx = Hx(1482);
    const cx = [...vx.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Tx(xx) {
      const {
        disabled: Ex,
        hideWrapper: Hx
      } = xx, {
        t: Kx
      } = (0, Bx.J)(), rx = (xx.advancedMode ? cx.map((Ex => [Ex, xx.callbacks[Ex]])) : vx.l.map((Ex => [Ex, xx.callbacks[Ex]]))).map((xx => {
        let [Hx, Kx] = xx;
        return (0, fx.jsx)(px, {
          plugin: Hx,
          callbacks: Kx,
          disabled: Ex
        }, Hx)
      }));
      return Hx ? (0, fx.jsx)("div", {
        className: "PluginsGrid",
        children: rx
      }) : (0, fx.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, fx.jsx)("div", {
          className: "SectionTitle",
          children: Kx("worldBuilder:pluginsSection")
        }), (0, fx.jsx)(ox.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: rx
        })]
      })
    }

    function px(xx) {
      let {
        plugin: Ex,
        callbacks: {
          isEnabled: Hx,
          JQ: Kx
        },
        disabled: vx
      } = xx;
      const {
        t: cx
      } = (0, Bx.J)(), Tx = Hx();
      return (0, fx.jsxs)(ox.b, {
        level: 2,
        className: rx()("PluginCard", {
          PluginCardEnabled: Tx,
          PluginCardDisabledForm: vx
        }),
        "data-pad-focusable": !0,
        "aria-disabled": vx || void 0,
        onClick: () => {
          vx || Kx(!Tx)
        },
        children: [(0, fx.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, fx.jsx)("img", {
            src: `/textures/games/classic/customGames/${Ex}.png`,
            alt: Ex
          })
        }), (0, fx.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, fx.jsx)("div", {
            className: "PluginCardTitle",
            children: cx(hx[Ex])
          }), (0, fx.jsx)("div", {
            className: "PluginCardDescription",
            children: cx(Px[Ex])
          })]
        }), (0, fx.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: cx(Tx ? "general:on" : "general:off")
        })]
      })
    }
    const hx = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Px = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7344: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => cx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1391),
      Bx = Hx(1700),
      ox = Hx(1482);

    function fx(xx) {
      let {
        textKey: Ex,
        allowed: Hx
      } = xx;
      const {
        t: Kx
      } = (0, vx.J)();
      return (0, ox.jsxs)("li", {
        className: rx()("PolicyListItem", Hx ? "Allowed" : "NotAllowed"),
        children: [(0, ox.jsx)(Bx.c, {
          name: Hx ? "check" : "x"
        }), (0, ox.jsx)("span", {
          children: Kx(Ex)
        })]
      })
    }

    function cx(xx) {
      let {
        allowed: Ex,
        notAllowed: Hx
      } = xx;
      return (0, ox.jsxs)("ul", {
        className: "PolicyList",
        children: [Ex.map((xx => (0, ox.jsx)(fx, {
          textKey: xx,
          allowed: !0
        }, xx))), Hx.map((xx => (0, ox.jsx)(fx, {
          textKey: xx,
          allowed: !1
        }, xx)))]
      })
    }
  },
  7335: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ux,
      g: () => ax
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(89),
      ox = Hx(3728),
      fx = Hx(1391),
      cx = Hx(7306),
      Tx = Hx(1700),
      px = Hx(1667),
      hx = Hx(1772),
      Px = Hx(6476),
      Zx = Hx(7344),
      jx = Hx(1482);

    function Yx(xx) {
      return (0, Bx.createPortal)((0, jx.jsx)(px.e, {
        ...xx
      }), document.body)
    }
    const Sx = ox.E.map((xx => `worldBuilder:publishingPolicy_${xx}`)),
      dx = Object.keys(ox.F).map((xx => `worldBuilder:publishingPolicy_${xx}`));

    function Gx(xx) {
      let {
        onScrolledToEnd: Ex
      } = xx;
      const Hx = (0, Kx.useRef)(null),
        {
          after: rx
        } = (0, Px.h)(Hx, "y");
      return (0, Kx.useEffect)((() => {
        rx || null === Ex || void 0 === Ex || Ex()
      }), [rx, Ex]), (0, jx.jsx)("div", {
        ref: Hx,
        className: vx()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: rx
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, jx.jsx)(Zx.c, {
          allowed: Sx,
          notAllowed: dx
        })
      })
    }

    function ux(xx) {
      let {
        onAnswer: Ex
      } = xx;
      const [Hx, rx] = (0, Kx.useState)(!1), [vx, Bx] = (0, Kx.useState)(!1), ox = (0, Kx.useCallback)((() => {
        Bx(!0)
      }), []);
      return (0, jx.jsx)(Yx, {
        close: () => {
          Ex(!1)
        },
        disableExitButton: !0,
        body: (0, jx.jsxs)(px.l, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !Hx,
            onClick: () => {
              Ex(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              Ex(!1)
            }
          },
          children: [(0, jx.jsx)(Gx, {
            onScrolledToEnd: ox
          }), (0, jx.jsx)(cx.f, {
            className: "PublishingPolicyAgree",
            label: vx ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !vx,
            onLabelClick: () => {
              rx(!Hx)
            },
            children: (0, jx.jsx)(cx.b, {
              checked: Hx,
              setChecked: rx,
              disabled: !vx
            })
          })]
        })
      })
    }

    function ax() {
      const {
        t: xx
      } = (0, fx.J)(), [Ex, Hx] = (0, Kx.useState)(!1);
      return (0, jx.jsxs)(jx.Fragment, {
        children: [(0, jx.jsxs)(hx.ab, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Hx(!0)
          },
          children: [(0, jx.jsx)(Tx.c, {
            name: "shield-halved"
          }), " ", xx("worldBuilder:publishingPolicy")]
        }), Ex && (0, jx.jsx)(Yx, {
          close: () => {
            Hx(!1)
          },
          body: (0, jx.jsx)(px.l, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, jx.jsx)(Gx, {})
          })
        })]
      })
    }
  },
  7298: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      g: () => ZE,
      b: () => PE,
      c: () => hE,
      j: () => jE
    });
    var Kx = Hx(76),
      rx = Hx(1662),
      vx = Hx(1772),
      Bx = Hx(2105),
      ox = Hx(1391),
      fx = Hx(1781),
      cx = Hx(1670),
      Tx = Hx(1700),
      px = Hx(444),
      hx = Hx(1311),
      Px = Hx.n(hx),
      Zx = Hx(452),
      jx = Hx(6524),
      Yx = Hx(759),
      Sx = Hx(7306),
      dx = Hx(5038),
      Gx = Hx(7323),
      ux = Hx(1475),
      ax = Hx(1482);

    function Rx(xx) {
      let {
        icon: Ex,
        title: Hx,
        disabled: Kx,
        children: rx
      } = xx;
      return (0, ax.jsxs)(ux.b, {
        level: 3,
        surface: "control",
        className: Px()("ManageCard", {
          ManageCardDisabled: Kx
        }),
        children: [(0, ax.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, ax.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, ax.jsx)(Tx.c, {
              name: Ex
            })
          }), (0, ax.jsx)("div", {
            children: (0, ax.jsx)("h2", {
              className: "ManageCardTitle",
              children: Hx
            })
          })]
        }), (0, ax.jsxs)("div", {
          className: "ManageCardBody",
          children: [rx, Kx && (0, ax.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function tx(xx) {
      let {
        label: Ex,
        caption: Hx,
        children: Kx
      } = xx;
      return (0, ax.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, ax.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Ex
        }), Kx, Hx && (0, ax.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Hx
        })]
      })
    }

    function Ax(xx) {
      let {
        label: Ex,
        caption: Hx,
        disabled: Kx,
        children: rx
      } = xx;
      return (0, ax.jsxs)("div", {
        className: Px()("ManageField", {
          ManageFieldDisabled: Kx
        }),
        children: [(0, ax.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, ax.jsx)("div", {
            className: "ManageFieldLabel",
            children: Ex
          }), (0, ax.jsx)("div", {
            className: "ManageFieldCaption",
            children: Hx
          })]
        }), (0, ax.jsx)("div", {
          className: "ManageFieldControl",
          children: rx
        })]
      })
    }

    function bx(xx) {
      var Ex, Hx;
      let {
        schematicData: Kx,
        updateSchematicData: rx,
        publishFormEnabled: vx,
        formEnabled: Bx
      } = xx;
      const {
        t: fx
      } = (0, ox.J)(), cx = !vx, Tx = {
        tpRequests: {
          isEnabled: () => !Kx.disableTpRequests,
          JQ: xx => rx("disableTpRequests", !xx)
        },
        spawnProtection: {
          isEnabled: () => !Kx.disableSpawnProtection,
          JQ: xx => rx("disableSpawnProtection", !xx)
        },
        spawnReset: {
          isEnabled: () => !!Kx.enableSpawnReset,
          JQ: xx => rx("enableSpawnReset", xx)
        },
        smpMarketplace: {
          isEnabled: () => !!Kx.enableSmpMarketplace,
          JQ: xx => rx("enableSmpMarketplace", xx)
        },
        survivalGuns: {
          isEnabled: () => !!Kx.enableSurvivalGuns,
          JQ: xx => rx("enableSurvivalGuns", xx)
        },
        fallDamage: {
          isEnabled: () => !Kx.disableFallDamage,
          JQ: xx => rx("disableFallDamage", !xx)
        },
        dayNight: {
          isEnabled: () => !!Kx.enableDayNight,
          JQ: xx => rx("enableDayNight", xx)
        }
      };
      return (0, ax.jsxs)(ax.Fragment, {
        children: [!1 === Kx.schematicContainsSpawnBlock && (0, ax.jsx)("div", {
          className: "ManageWarningBanner",
          children: fx("worldBuilder:mustContainSpawnBlock")
        }), (0, ax.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, ax.jsxs)(Rx, {
            icon: "globe",
            title: fx("worldBuilder:worldRulesSection"),
            disabled: !Bx,
            children: [(0, ax.jsx)(Ax, {
              label: fx("classic:defaultGamemode"),
              caption: fx("classic:defaultGamemodeDescription"),
              disabled: cx,
              children: (0, ax.jsx)(dx.d, {
                controlClassName: "ManageDropdown",
                options: jx.H.map((xx => ({
                  value: xx,
                  label: Zx.p[xx]
                }))),
                value: Kx.defaultGamemode,
                onChange: xx => rx("defaultGamemode", xx.value)
              })
            }), (0, ax.jsx)(Ax, {
              label: fx("classic:voidDeathHeight"),
              caption: fx("classic:voidDeathHeightDescription"),
              disabled: cx,
              children: (0, ax.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ax.jsx)("input", {
                  type: "number",
                  max: Yx.C,
                  value: null !== (Ex = Kx.voidDeathHeight) && void 0 !== Ex ? Ex : "",
                  onChange: xx => {
                    const Ex = parseInt(xx.target.value);
                    rx("voidDeathHeight", Ex)
                  }
                }), (0, ax.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: fx("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ax.jsx)(Ax, {
              label: fx("classic:worldBorder"),
              caption: fx("classic:worldBorderDescription"),
              disabled: cx,
              children: (0, ax.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ax.jsx)("input", {
                  type: "number",
                  min: Yx.I,
                  max: Yx.E,
                  placeholder: fx("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Hx = Kx.worldBorder) && void 0 !== Hx ? Hx : "",
                  onChange: xx => {
                    const Ex = parseInt(xx.target.value);
                    rx("worldBorder", isNaN(Ex) ? null : Ex)
                  }
                }), (0, ax.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: fx("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ax.jsx)(Ax, {
              label: fx("classic:disableMobs"),
              caption: fx("classic:disableMobsDescription"),
              disabled: cx,
              children: (0, ax.jsx)(Sx.h, {
                checked: Kx.disableMobs,
                setChecked: xx => rx("disableMobs", xx),
                disabled: cx
              })
            })]
          }), (0, ax.jsxs)(Rx, {
            icon: "user-group",
            title: fx("worldBuilder:playerAndLobbySection"),
            disabled: !Bx,
            children: [(0, ax.jsx)(Ax, {
              label: fx("classic:disableKeepInventory"),
              caption: fx("classic:disableKeepInventoryDescription"),
              disabled: cx,
              children: (0, ax.jsx)(Sx.h, {
                checked: Kx.disableKeepInventory,
                setChecked: xx => rx("disableKeepInventory", xx),
                disabled: cx
              })
            }), (0, ax.jsx)(Ax, {
              label: fx("classic:persistInventory"),
              caption: fx("classic:persistInventoryDescription"),
              disabled: cx,
              children: (0, ax.jsx)(dx.d, {
                controlClassName: "ManageDropdown",
                options: jx.p.map((xx => ({
                  value: xx,
                  label: Zx.f[xx]
                }))),
                value: Kx.persistInventory,
                onChange: xx => rx("persistInventory", xx.value)
              })
            }), (0, ax.jsx)(Ax, {
              label: fx("classic:persistWorld"),
              caption: fx("classic:persistWorldDescription"),
              disabled: cx,
              children: (0, ax.jsx)(Sx.h, {
                checked: Kx.persistWorld,
                setChecked: xx => rx("persistWorld", xx),
                disabled: cx
              })
            }), (0, ax.jsx)(Ax, {
              label: fx("classic:disableLobbySpawn"),
              caption: fx("classic:disableLobbySpawnDescription"),
              disabled: cx,
              children: (0, ax.jsx)(Sx.h, {
                checked: Kx.disableLobbySpawn,
                setChecked: xx => rx("disableLobbySpawn", xx),
                disabled: cx
              })
            }), (0, ax.jsx)(Ax, {
              label: fx("classic:hideLobbyCode"),
              caption: fx("classic:hideLobbyCodeDescription"),
              disabled: cx,
              children: (0, ax.jsx)(Sx.h, {
                checked: Kx.hideLobbyCode,
                setChecked: xx => rx("hideLobbyCode", xx),
                disabled: cx
              })
            })]
          })]
        }), (0, ax.jsx)(Rx, {
          icon: "layer-group",
          title: fx("worldBuilder:pluginsSection"),
          disabled: !Bx,
          children: (0, ax.jsx)(Gx.b, {
            callbacks: Tx,
            disabled: cx,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var Qx = Hx(7330),
      nx = Hx(1913),
      wx = Hx(1834),
      Dx = Hx(2764),
      Fx = Hx(1326),
      Xx = Hx(7273),
      qx = Hx(7351),
      gx = Hx(6256),
      Vx = Hx(1774),
      Ix = Hx(7347),
      lx = Hx(7344),
      yx = Hx(1505);
    const Ux = 50,
      kx = .3;
    async function Mx(xx) {
      const Ex = await
      function(xx) {
        return new Promise(((Ex, Hx) => {
          const Kx = new FileReader;
          Kx.onload = () => Ex(Kx.result), Kx.onerror = Hx, Kx.readAsDataURL(xx)
        }))
      }(xx), Hx = await
      function(xx) {
        return new Promise(((Ex, Hx) => {
          const Kx = new Image;
          Kx.onload = () => Ex(Kx), Kx.onerror = () => Hx(new Error("Failed to load image")), Kx.src = xx
        }))
      }(Ex);
      if (Hx.naturalHeight > Hx.naturalWidth) throw new Jx;
      const Kx = 1024 * Ux,
        {
          dataUrl: rx,
          finalQuality: vx
        } = function(xx, Ex) {
          const Hx = document.createElement("canvas");
          Hx.width = xx.naturalWidth, Hx.height = xx.naturalHeight, Hx.getContext("2d").drawImage(xx, 0, 0);
          let Kx = .92,
            rx = Hx.toDataURL("image/jpeg", Kx);
          for (; .75 * rx.length > Ex && Kx > .05;) Kx -= .05, rx = Hx.toDataURL("image/jpeg", Kx);
          return {
            dataUrl: rx,
            finalQuality: Kx
          }
        }(Hx, Kx);
      if (Math.ceil(.75 * rx.length) > Kx) throw new ex;
      return {
        base64Jpg: rx,
        heavilyCompressed: vx < kx
      }
    }
    class Jx extends Error {}
    class ex extends Error {}

    function mx(xx) {
      var Ex;
      let {
        schematicId: Hx,
        hasReadUploadPolicy: rx,
        onPolicyValidationError: fx,
        onThumbnailReady: cx
      } = xx;
      const {
        t: hx
      } = (0, ox.J)(), [Zx, jx] = (0, Kx.useState)(null), [Yx, Sx] = (0, Kx.useState)(""), [dx, Gx] = (0, Kx.useState)(""), [ux, Rx] = (0, Kx.useState)(!0), [tx, Ax] = (0, Kx.useState)(!1), bx = (0, Kx.useRef)(!1), [Qx, nx] = (0, Kx.useState)(null), [wx, Dx] = (0, Kx.useState)(!1), [Fx, Xx] = (0, Kx.useState)(!1), Vx = (0, Kx.useRef)(0), {
        getRootProps: Ix,
        getInputProps: lx,
        isDragActive: yx
      } = (0, qx.d)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async xx => {
          if (0 === xx.length) return;
          const Ex = xx[0],
            Hx = ++Vx.current;
          nx(null), Dx(!1), jx(null), Sx(Ex.name);
          try {
            const xx = await Mx(Ex);
            if (Hx !== Vx.current) return;
            jx(xx), Dx(xx.heavilyCompressed)
          } catch (Kx) {
            if (Hx !== Vx.current) return;
            nx(hx(Kx instanceof Jx ? "thumbnail:portraitImagesNotAllowed" : Kx instanceof ex ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), Ux = Yx.length <= 30 ? Yx : `${Yx.slice(0,27)}...`, kx = null !== (Ex = null === Zx || void 0 === Zx ? void 0 : Zx.base64Jpg) && void 0 !== Ex ? Ex : null, mx = dx.trim(), Lx = mx.length >= px.i && mx.length <= px.f, Ox = Fx && !Zx && !Qx, Wx = Fx && !Lx;
      return (0, ax.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, ax.jsxs)("div", {
          ...Ix({
            className: Px()("ThumbnailUploadDropzone", {
              ActiveDrag: yx,
              ValidationError: Ox
            })
          }),
          children: [(0, ax.jsx)("input", {
            ...lx()
          }), !yx && kx ? (0, ax.jsxs)(ax.Fragment, {
            children: [(0, ax.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, ax.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, ax.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, ax.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, ax.jsx)("img", {
                    src: kx,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, ax.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, ax.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, ax.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, ax.jsx)("img", {
                    src: kx,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, ax.jsxs)("div", {
              children: [(0, ax.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Ux
              }), (0, ax.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: hx("thumbnail:preview")
              })]
            })]
          }) : (0, ax.jsxs)(ax.Fragment, {
            children: [(0, ax.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, ax.jsx)(Tx.c, {
                name: "image"
              })
            }), (0, ax.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: hx("thumbnail:dragImageHere")
            })]
          })]
        }), Ox && (0, ax.jsx)("div", {
          className: "ThumbnailUploadError",
          children: hx("thumbnail:imageRequired")
        }), (0, ax.jsx)(Bx.b, {
          className: Px()("ThumbnailUploadNameInput", {
            ValidationError: Wx
          }),
          placeholderText: hx("thumbnail:thumbnailName"),
          defaultValue: dx,
          onValueChange: xx => {
            Gx(xx)
          },
          maxLength: px.f
        }), Wx && (0, ax.jsx)("div", {
          className: "ThumbnailUploadError",
          children: hx("thumbnail:nameRequired", {
            min: px.i,
            max: px.f
          })
        }), (0, ax.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, ax.jsx)(gx.d, {
            checked: ux,
            onChange: xx => {
              Rx(xx.target.checked)
            }
          }), hx("thumbnail:setAsThumbnailOnceApproved")]
        }), wx && (0, ax.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: hx("thumbnail:heavyCompressionWarning")
        }), Qx && (0, ax.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Qx
        }), (0, ax.jsx)(vx.m, {
          disabled: tx,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (Xx(!0), !bx.current && Zx && Lx && rx) {
              bx.current = !0, Ax(!0), nx(null);
              try {
                await cx(Zx.base64Jpg, mx, ux ? Hx : null)
              } catch (xx) {
                nx(xx.errorMessageForUser ? hx(xx.errorMessageForUser, xx.errorMessageTranslationParams) : hx("thumbnail:failedToUploadImage"))
              } finally {
                bx.current = !1, Ax(!1)
              }
            } else rx || fx()
          },
          children: hx(tx ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Lx = 2e3;

    function Ox(xx) {
      let {
        schematicId: Ex,
        ownedThumbnailCount: Hx,
        onClose: rx,
        onThumbnailReady: vx
      } = xx;
      const {
        t: Bx
      } = (0, ox.J)(), {
        userContext: cx
      } = (0, Fx.c)(), [hx, Zx] = (0, Kx.useState)(!1), [jx, Yx] = (0, Kx.useState)(!1), [Sx, dx] = (0, Kx.useState)(!1), Gx = (0, Kx.useRef)(), {
        loading: ux,
        eligibility: Rx
      } = (0, Ix.c)(), tx = (0, Ix.e)();
      (0, Kx.useEffect)((() => () => {
        clearTimeout(Gx.current)
      }), []);
      const Ax = [];
      cx.isLoggedIn() || Ax.push(Bx("thumbnail:mustBeLoggedInToUpload")), Hx >= px.N && Ax.push(Bx("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: px.N
      }));
      const bx = null === Rx || void 0 === Rx ? void 0 : Rx.thumbnailUploadWait;
      if (bx && Ax.push(tx("accountAge" === bx.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", bx.until)), !hx && Ax.length > 0) return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(yx.e, {
          role: "heading",
          "aria-level": 1,
          children: Bx("thumbnail:cannotUploadThumbnail")
        }), (0, ax.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: Ax.map((xx => (0, ax.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, ax.jsx)(Tx.c, {
              name: "triangle-exclamation"
            }), (0, ax.jsx)("span", {
              children: xx
            })]
          }, xx)))
        })]
      });
      if (ux) return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(yx.e, {
          role: "heading",
          "aria-level": 1,
          children: Bx("thumbnail:uploadThumbnail")
        }), (0, ax.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, ax.jsx)(fx.d, {})
        })]
      });
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(yx.e, {
          role: "heading",
          "aria-level": 1,
          children: Bx("thumbnail:uploadThumbnail")
        }), (0, ax.jsxs)("div", {
          className: Px()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: hx
          }),
          children: [hx && (0, ax.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, ax.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, ax.jsx)(Tx.c, {
                name: "check"
              }), (0, ax.jsx)(Vx.e, {})]
            }), (0, ax.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: Bx("thumbnail:thumbnailUploaded")
            })]
          }), (0, ax.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, ax.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, ax.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: Bx("thumbnail:chooseImage", {
                  maxSizeKb: Ux
                })
              }), (0, ax.jsx)(mx, {
                schematicId: Ex,
                hasReadUploadPolicy: jx,
                onPolicyValidationError: () => {
                  dx(!0)
                },
                onThumbnailReady: async (xx, Ex, Hx) => {
                  await vx(xx, Ex, Hx), Zx(!0), Gx.current = setTimeout(rx, Lx)
                }
              })]
            }), (0, ax.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, ax.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: Bx("thumbnail:uploadPolicy")
              }), (0, ax.jsx)(lx.c, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, ax.jsxs)("label", {
                className: Px()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: Sx && !jx
                }),
                children: [(0, ax.jsx)(gx.d, {
                  checked: jx,
                  onChange: xx => {
                    Yx(xx.target.checked)
                  }
                }), Bx("thumbnail:agreeToUploadPolicy")]
              }), Sx && !jx && (0, ax.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: Bx("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }

    function Wx(xx) {
      let {
        imageUrl: Ex,
        thumbnailName: Hx,
        onClose: Kx
      } = xx;
      const {
        t: rx
      } = (0, ox.J)();
      return (0, ax.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, ax.jsx)(yx.e, {
          children: rx("thumbnail:deleteThumbnail")
        }), (0, ax.jsxs)(ux.b, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Ex && (0, ax.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Ex,
            alt: Hx
          }), (0, ax.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Hx
          })]
        }), (0, ax.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: rx("thumbnail:deleteThumbnailConfirmation")
        }), (0, ax.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, ax.jsxs)(vx.W, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Kx(!0),
            children: [(0, ax.jsx)(Tx.c, {
              name: "trash-can"
            }), " ", rx("general:delete")]
          }), (0, ax.jsx)(vx.i, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Kx(!1),
            children: rx("general:cancel")
          })]
        })]
      })
    }
    var ix = Hx(142);
    const zx = ["thumbnail:policyFollowGuidelines"],
      Nx = {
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
          policyRows: zx,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: zx,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: zx,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Cx(xx) {
      let {
        rejectedThumbnails: Ex,
        isAcknowledging: Hx,
        onAcknowledge: Kx
      } = xx;
      const {
        t: rx
      } = (0, ox.J)();
      return (0, ax.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, ax.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: rx("thumbnail:rejectedByModerators")
        }), Ex.map((xx => (0, ax.jsx)(sx, {
          rejected: xx
        }, xx.thumbnail.id))), (0, ax.jsx)(vx.m, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Kx,
          disabled: Hx,
          children: Hx ? (0, ax.jsx)(fx.d, {}) : rx("thumbnail:gotIt")
        })]
      })
    }

    function sx(xx) {
      var Ex;
      let {
        rejected: {
          thumbnail: Hx,
          rejection: Kx
        }
      } = xx;
      const {
        t: rx
      } = (0, ox.J)(), vx = null !== (Ex = (0, ix.b)(Nx, Kx.policyId)) && void 0 !== Ex ? Ex : Nx["custom-game-bad-thumbnail"], Bx = new Date(Kx.at).toLocaleDateString();
      return (0, ax.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, ax.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Hx.preview && (0, ax.jsx)("img", {
            src: Hx.preview,
            alt: Hx.name
          }), null === Hx.preview && (0, ax.jsx)(Tx.c, {
            name: "image-slash"
          })]
        }), (0, ax.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, ax.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Hx.name
          }), (0, ax.jsx)("div", {
            children: null !== Kx.gameName ? rx("thumbnail:rejectedGameAndDate", {
              game: Kx.gameName,
              date: Bx
            }) : Bx
          }), null !== Kx.reason && (0, ax.jsx)("div", {
            children: rx("creatorModeration:moderatorNote", {
              reason: Kx.reason
            })
          }), vx.policyRows.length > 0 && (0, ax.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: vx.policyRows.map((xx => (0, ax.jsxs)("li", {
              children: [(0, ax.jsx)(Tx.c, {
                name: "x"
              }), (0, ax.jsx)("span", {
                children: rx(xx)
              })]
            }, xx)))
          }), (0, ax.jsxs)("div", {
            children: [null !== vx.example && null === Kx.reason && `${rx(vx.example)} `, rx(vx.fix)]
          })]
        })]
      })
    }
    var xE = Hx(1404);

    function EE(xx) {
      return null !== xx.preview ? xx.preview : xx.approved ? `${xE.clientSideServerUrls.s3Url}/${(0,nx.i)(xx.id)}` : null
    }

    function HE(xx) {
      return null !== xx.pendingKey ? {
        pendingKey: xx.pendingKey
      } : {
        thumbnailId: xx.id
      }
    }

    function KE(xx) {
      var Ex, Hx;
      let {
        schematicData: Bx,
        updateSchematicData: cx,
        publishFormEnabled: px,
        onClose: hx
      } = xx;
      const {
        t: Zx
      } = (0, ox.J)(), {
        userContext: jx,
        isUserContextUpdating: Yx
      } = (0, Fx.c)(), Sx = (0, Dx.b)(), [dx, Gx] = (0, Kx.useState)([]), [Rx, tx] = (0, Kx.useState)([]), [Ax, bx] = (0, Kx.useState)(!0), [Qx, nx] = (0, Kx.useState)(!1), [qx, gx] = (0, Kx.useState)(null !== (Ex = Bx.customThumbnailId) && void 0 !== Ex ? Ex : null), [Vx, Ix] = (0, Kx.useState)(null), lx = (0, Kx.useRef)(null !== (Hx = Bx.customThumbnailId) && void 0 !== Hx ? Hx : null), yx = (0, Kx.useRef)(0), Ux = (0, Kx.useRef)(null), kx = (0, Kx.useRef)(null), Mx = (0, Kx.useRef)(null), Jx = (0, Kx.useRef)(!1);

      function ex(xx, Ex) {
        Mx.current && (clearTimeout(Mx.current), Mx.current = null), Ix(xx), null !== xx && Ex && (Mx.current = setTimeout((() => {
          Ix(null), Mx.current = null
        }), 5e3))
      }(0, Kx.useEffect)((() => () => {
        clearTimeout(kx.current), clearTimeout(Mx.current)
      }), []);
      const mx = (0, Kx.useCallback)((() => {
        bx(!0), wx.d.getOwnedThumbnails(jx).then((xx => {
          const Ex = [],
            Hx = [];
          for (const Kx of xx.thumbnails) Kx.rejection ? Ex.push({
            thumbnail: Kx,
            rejection: Kx.rejection
          }) : Hx.push(Kx);
          Ex.sort(((xx, Ex) => Ex.rejection.at - xx.rejection.at)), Hx.sort(((xx, Ex) => {
            const Hx = xx.approved ? 1 : 0,
              Kx = (Ex.approved ? 1 : 0) - Hx;
            return 0 !== Kx ? Kx : Ex.lastUpdatedAt - xx.lastUpdatedAt
          })), tx(Ex), Gx(Hx)
        })).catch((xx => {
          console.error("Failed to fetch thumbnails:", xx)
        })).finally((() => {
          bx(!1)
        }))
      }), [jx]);
      async function Lx(xx, Ex, Hx) {
        return wx.d.uploadSchematicThumbnail(jx, xx, Ex, Hx).then((() => {
          ex({
            text: Zx("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), mx()
        }))
      }

      function ix() {
        yx.current = Date.now(), kx.current = null;
        const xx = Ux.current;
        Ux.current = null, ex({
          text: Zx("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), wx.d.setSchematicThumbnail(jx, Bx.schematicId, xx).then((() => {
          Sx.current && (ex({
            text: Zx("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), lx.current = xx, cx("customThumbnailId", xx), cx("customThumbnailBlurhash", void 0), cx("customThumbnailVariants", void 0))
        })).catch((xx => {
          Sx.current && (ex({
            text: xx.errorMessageForUser ? Zx(xx.errorMessageForUser, xx.errorMessageTranslationParams) : Zx("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), gx(lx.current))
        }))
      }

      function zx(xx) {
        gx(xx), Ux.current = xx;
        const Ex = Date.now() - yx.current;
        Ex >= 1e3 ? ix() : (ex({
          text: Zx("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), kx.current || (kx.current = setTimeout((() => {
          ix()
        }), 1e3 - Ex)))
      }
      return (0, Kx.useEffect)((() => {
        !1 === Yx && mx()
      }), [Yx, mx]), (0, ax.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, ax.jsxs)("div", {
          className: "SectionTitle",
          children: [Zx("thumbnail:gameThumbnail"), Vx && (0, ax.jsx)("span", {
            className: Px()("ThumbnailActionMsg", `ThumbnailActionMsg--${Vx.type}`),
            children: Vx.text
          })]
        }), (0, ax.jsxs)(ux.b, {
          level: 2,
          className: "SectionBody",
          children: [Rx.length > 0 && (0, ax.jsx)(Cx, {
            rejectedThumbnails: Rx,
            isAcknowledging: Qx,
            onAcknowledge: async function() {
              nx(!0);
              const xx = await Promise.allSettled(Rx.map((xx => {
                let {
                  thumbnail: Ex
                } = xx;
                return wx.d.deleteSchematicThumbnail(jx, HE(Ex))
              })));
              if (!Sx.current) return;
              nx(!1);
              const Ex = xx.filter((xx => "rejected" === xx.status));
              Ex.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Ex), ex({
                text: Zx("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), mx()
            }
          }), (0, ax.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, ax.jsxs)(ux.b, {
              level: 3,
              surface: "raised",
              className: Px()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === qx
              }),
              onClick: () => zx(null),
              children: [(0, ax.jsx)(Xx.c, {
                game: {
                  schematicId: Bx.schematicId,
                  imageBlurhash: Bx.imageBlurhash
                }
              }), (0, ax.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Zx("general:default")
              })]
            }), Ax && (0, ax.jsx)(fx.d, {}), dx.map((xx => {
              var Ex;
              const Hx = EE(xx);
              return (0, ax.jsxs)(ux.b, {
                level: 3,
                surface: "raised",
                className: Px()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: xx.approved && qx === xx.id,
                  ThumbnailGridItemPending: !xx.approved
                }),
                onClick: () => {
                  xx.approved && zx(xx.id)
                },
                children: [null !== Hx && (0, ax.jsx)("img", {
                  src: Hx,
                  alt: xx.name
                }), (0, ax.jsx)(vx.W, {
                  className: "ThumbnailDeleteButton",
                  onClick: Ex => async function(xx, Ex) {
                    xx.stopPropagation();
                    const Hx = await rx.NotificationProvider.showCustomPopup({
                        body: xx => (0, ax.jsx)(Wx, {
                          imageUrl: EE(Ex),
                          thumbnailName: Ex.name,
                          onClose: Ex => {
                            Ex && (Jx.current = !0), xx()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: hx
                      }).getResult(),
                      Kx = Jx.current;
                    Jx.current = !1, Kx && !0 === Hx && (Sx.current && ex({
                      text: Zx("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), wx.d.deleteSchematicThumbnail(jx, HE(Ex)).then((() => {
                      Sx.current && (ex({
                        text: Zx("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Ex.id && lx.current === Ex.id && zx(null), mx())
                    })).catch((xx => {
                      Sx.current && ex({
                        text: xx.errorMessageForUser ? Zx(xx.errorMessageForUser, xx.errorMessageTranslationParams) : Zx("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Ex, xx),
                  children: (0, ax.jsx)(Tx.c, {
                    name: "trash-can"
                  })
                }), xx.approved && (0, ax.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: xx.name
                }), !xx.approved && (0, ax.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, ax.jsx)(Tx.c, {
                    name: "hourglass-clock"
                  })
                }), !xx.approved && (0, ax.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [xx.name, (0, ax.jsx)("br", {}), Zx("thumbnail:pendingApproval")]
                })]
              }, null !== (Ex = xx.id) && void 0 !== Ex ? Ex : xx.pendingKey)
            })), (0, ax.jsxs)("div", {
              className: Px()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !px
              }),
              onClick: () => {
                px && function(xx) {
                  let {
                    schematicId: Ex,
                    ownedThumbnailCount: Hx,
                    onThumbnailReady: Kx,
                    onClose: vx
                  } = xx;
                  rx.NotificationProvider.showCustomPopup({
                    body: xx => (0, ax.jsx)(Ox, {
                      schematicId: Ex,
                      ownedThumbnailCount: Hx,
                      onClose: xx,
                      onThumbnailReady: Kx
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: vx,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Bx.schematicId,
                  ownedThumbnailCount: dx.length,
                  onThumbnailReady: Lx,
                  onClose: hx
                })
              },
              children: [(0, ax.jsx)(Tx.c, {
                name: "plus"
              }), (0, ax.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Zx("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var rE = Hx(2801),
      vE = Hx(7379),
      BE = Hx(7387),
      oE = Hx(7393);

    function fE(xx) {
      let {
        schematicData: Ex,
        setTexturePack: Hx,
        initializeTexturePack: rx,
        publishFormEnabled: vx
      } = xx;
      const {
        t: Bx
      } = (0, ox.J)(), [fx, cx] = (0, Kx.useState)(null), [Tx, px] = (0, Kx.useState)(null), [hx, Zx] = (0, Kx.useState)(!1), jx = (0, Dx.b)(), Yx = vx && !hx, Sx = Ex.customTexturePackKey;

      function dx(xx) {
        var Ex;
        cx(xx.metaData.id), px(null !== (Ex = xx.metaData.fromFolderName) && void 0 !== Ex ? Ex : null), (xx.metaData.id !== rE.l.CUSTOM || xx.metaData.fromFolderName) && Hx(xx)
      }
      return (0, Kx.useEffect)((() => {
        Sx && (Zx(!0), (0, vE.d)(Sx).then((xx => {
          var Ex;
          jx.current && (xx ? (cx(xx.metaData.id), px(null !== (Ex = xx.metaData.fromFolderName) && void 0 !== Ex ? Ex : null), rx(xx)) : console.error(`No texture pack at ${Sx}`))
        })).catch((xx => {
          console.error("Error fetching texture pack: ", xx)
        })).finally((() => {
          Zx(!1)
        })))
      }), [Sx, rx, jx]), (0, ax.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, ax.jsx)("div", {
          className: "SectionTitle",
          children: Bx("customTexturePack:customTexturePack")
        }), (0, ax.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, ax.jsx)(ux.b, {
            level: 3,
            className: Px()("TexturePack", {
              Selected: null === fx && !hx,
              Disabled: !Yx
            }),
            onClick: () => {
              Yx && (cx(null), Hx(null), px(null))
            },
            children: (0, ax.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(rE.l).map((xx => (0, ax.jsx)(BE.g, {
            id: xx,
            isSelected: xx === fx,
            setSelected: dx,
            disabled: !Yx
          }, xx)))]
        }), fx === rE.l.CUSTOM && (0, ax.jsx)(oE.b, {
          folderName: Tx,
          onTexturePackUpdated: dx,
          disabled: !Yx,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var cE = Hx(7420);

    function TE(xx) {
      var Ex;
      let {
        gameCategory: Hx,
        setGameCategory: Kx,
        disabled: rx
      } = xx;
      const Bx = null !== (Ex = (0, Zx.ib)(Hx)) && void 0 !== Ex ? Ex : "other";
      return (0, ax.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, ax.jsx)(Sx.f, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: rx,
          children: (0, ax.jsx)(dx.d, {
            options: Zx._.map((xx => ({
              value: xx,
              label: Zx.Z[xx]
            }))),
            value: Bx,
            onChange: xx => {
              xx.value !== Bx && Kx(Zx.U[xx.value][0])
            }
          })
        }), (0, ax.jsx)(Sx.f, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: rx,
          children: (0, ax.jsx)(ux.b, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: Zx.U[Bx].map((xx => (0, ax.jsx)(vx.ab, {
              active: xx === Hx,
              onClick: () => {
                Kx(xx)
              },
              children: (0, Zx.gb)(xx)
            }, xx)))
          })
        })]
      })
    }
    var pE = Hx(7335);

    function hE(xx) {
      let {
        editor: Ex,
        onClose: Hx
      } = xx;
      const {
        t: Kx
      } = (0, ox.J)(), {
        schematicData: rx,
        updateSchematicData: vx,
        publishFormEnabled: fx,
        formEnabled: cx
      } = Ex;
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsxs)(Rx, {
          icon: "pen-to-square",
          title: Kx("worldBuilder:basicsSection"),
          disabled: !cx,
          children: [(0, ax.jsx)(tx, {
            label: Kx("general:name"),
            caption: Kx("worldBuilder:schematicNameTagsHint"),
            children: (0, ax.jsx)(Bx.b, {
              className: "SchematicPageName",
              defaultValue: rx.name,
              onValueChange: xx => vx("name", xx),
              placeholderText: Kx("worldBuilder:schematicNamePlaceholder"),
              maxLength: px.gb
            })
          }), (0, ax.jsx)(tx, {
            label: Kx("general:description"),
            children: (0, ax.jsx)(Bx.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: rx.description,
              onValueChange: xx => vx("description", xx),
              placeholderText: Kx("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: px.fb
            })
          }), (0, ax.jsx)(TE, {
            gameCategory: rx.gameCategory,
            setGameCategory: xx => vx("gameCategory", xx),
            disabled: !fx
          }), !0 === rx.gamePublished && (0, ax.jsx)(KE, {
            schematicData: rx,
            updateSchematicData: vx,
            publishFormEnabled: fx,
            onClose: function() {
              null === Hx || void 0 === Hx || Hx()
            }
          }), (0, ax.jsx)(pE.g, {})]
        }), (0, ax.jsx)(bx, {
          schematicData: rx,
          updateSchematicData: vx,
          publishFormEnabled: fx,
          formEnabled: cx
        }), !0 === rx.gamePublished && (0, ax.jsx)(Rx, {
          icon: "palette",
          title: Kx("worldBuilder:texturePackSection"),
          disabled: !cx,
          children: (0, ax.jsx)(fE, {
            schematicData: rx,
            setTexturePack: Ex.setTexturePack,
            initializeTexturePack: Ex.initializeTexturePack,
            publishFormEnabled: fx
          })
        })]
      })
    }

    function PE(xx) {
      let {
        editor: Ex
      } = xx;
      const {
        t: Hx
      } = (0, ox.J)(), {
        schematicData: Kx,
        formEnabled: rx,
        hasUnsavedChanges: Bx,
        publishSuspendedUntil: px
      } = Ex, hx = (0, Ix.h)(), Px = !0 === Kx.gamePublished ? px : null, Zx = rx && Bx && null === Px;
      return (0, ax.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Px && (0, ax.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: hx(Px)
        }), rx && Bx && null === Px && (0, ax.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, ax.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Hx("worldBuilder:unsavedChanges")]
        }), (0, ax.jsx)(cx.g, {
          tooltipInner: (0, ax.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Hx(rx && !Bx ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, ax.jsxs)(vx.f, {
            className: "SaveChangesButton",
            onClick: () => Ex.saveSchematic(Kx.gamePublished),
            disabled: !Zx,
            children: [(0, ax.jsxs)("span", {
              className: rx ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, ax.jsx)(Tx.c, {
                name: "wrench"
              }), " ", Hx("worldBuilder:saveChanges")]
            }), !rx && (0, ax.jsx)(fx.d, {})]
          })
        })]
      })
    }

    function ZE(xx) {
      let {
        schematic: Ex,
        onSchematicUpdate: Hx,
        onClose: rx,
        inSourceWorld: Bx,
        presetGameCategory: fx
      } = xx;
      const {
        t: cx
      } = (0, ox.J)();

      function Tx() {
        null === rx || void 0 === rx || rx()
      }
      const px = (0, cE.e)(Ex, {
        onNavigateAway: Tx,
        inSourceWorld: Bx,
        presetGameCategory: fx
      });
      return (0, Kx.useEffect)((() => {
        null === Hx || void 0 === Hx || Hx(px.schematicData)
      }), [px.schematicData, Hx]), (0, ax.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, ax.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, ax.jsx)(vx.c, {
            onClick: Tx,
            children: cx("worldBuilder:back")
          }), (0, ax.jsx)(Rx, {
            icon: "rocket-launch",
            title: cx("worldBuilder:actionsSection"),
            disabled: !px.formEnabled,
            children: (0, ax.jsx)(Qx.e, {
              editor: px
            })
          }), (0, ax.jsx)(hE, {
            editor: px,
            onClose: Tx
          })]
        }), (0, ax.jsx)(PE, {
          editor: px
        })]
      })
    }

    function jE(xx) {
      let {
        schematic: Ex,
        onSchematicUpdate: Hx,
        onClose: Kx,
        inSourceWorld: vx,
        presetGameCategory: Bx
      } = xx;
      rx.NotificationProvider.showCustomPopup({
        body: xx => (0, ax.jsx)(ZE, {
          schematic: Ex,
          onSchematicUpdate: Hx,
          onClose: xx,
          inSourceWorld: vx,
          presetGameCategory: Bx
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Kx,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7330: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Px
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1391),
      Bx = Hx(1700),
      ox = Hx(1772),
      fx = Hx(1670),
      cx = Hx(1781),
      Tx = Hx(7335),
      px = Hx(7347),
      hx = Hx(1482);

    function Px(xx) {
      let {
        editor: Ex,
        className: Hx,
        publishRefusal: Kx = null
      } = xx;
      const {
        t: Px
      } = (0, vx.J)(), {
        schematicData: Zx,
        formEnabled: jx,
        publishFormEnabled: Yx,
        publishSuspendedUntil: Sx
      } = Ex, dx = !jx || !Yx, Gx = (0, px.h)();
      return (0, hx.jsxs)("div", {
        className: rx()("PublishButtonContainer", Hx),
        children: [Ex.canEditSourceWorld && (0, hx.jsxs)(ox.f, {
          onClick: Ex.editSourceWorld,
          disabled: !jx,
          children: [(0, hx.jsx)(Bx.c, {
            name: "edit"
          }), " ", Px("worldBuilder:editSourceWorld")]
        }), !Zx.gamePublished && (0, hx.jsx)(fx.g, {
          tooltipInner: (0, hx.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Kx && void 0 !== Kx ? Kx : Px("worldBuilder:publishAsGameDescription")
          }),
          children: (0, hx.jsxs)(ox.m, {
            onClick: () => Ex.saveSchematic(!0),
            disabled: dx || null !== Kx || null !== Sx,
            children: [(0, hx.jsx)(Bx.c, {
              name: "rocket-launch"
            }), " ", Px("worldBuilder:publishAsGame"), " ", (0, hx.jsx)(Bx.c, {
              name: "info-circle"
            })]
          })
        }), !0 === Zx.gamePublished && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)(fx.g, {
            tooltipInner: (0, hx.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Px("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, hx.jsxs)(ox.W, {
              onClick: Ex.unpublishSchematic,
              disabled: dx,
              children: [(0, hx.jsx)(Bx.c, {
                name: "rocket-launch"
              }), " ", Px("worldBuilder:unpublishAsGame"), " ", (0, hx.jsx)(Bx.c, {
                name: "info-circle"
              })]
            })
          }), (0, hx.jsxs)(ox.f, {
            onClick: Ex.playGame,
            disabled: dx,
            children: [(0, hx.jsx)(Bx.c, {
              name: "joystick"
            }), " ", Px("general:playGame")]
          })]
        }), !jx && (0, hx.jsx)(cx.d, {
          loaderType: "Secondary"
        }), !Zx.gamePublished && null !== Sx && (0, hx.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Gx(Sx)
        }), Ex.askingPublishingPolicy && (0, hx.jsx)(Tx.c, {
          onAnswer: Ex.answerPublishingPolicy
        })]
      })
    }
  },
  7273: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1700),
      Bx = Hx(1781),
      ox = Hx(4761),
      fx = Hx(799),
      cx = Hx(4718),
      Tx = Hx(6012),
      px = Hx(1482);

    function hx(xx) {
      let {
        game: Ex
      } = xx;
      const Hx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Kx = (0, cx.g)(Ex, Hx),
        hx = (0, ox.g)(Kx),
        Px = void 0 !== hx.blurhash;
      return (0, px.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hx.isLoading && !Px && (0, px.jsx)(Bx.d, {
          loaderType: "Secondary"
        }), !hx.failed && (null !== hx.src || Px) && (0, px.jsx)("div", {
          className: rx()("SchematicImage", Tx.f, {
            SchematicImageFadeIn: hx.fadeIn && !Px
          }),
          style: (0, Tx.d)(hx),
          children: (0, px.jsx)(Tx.b, {
            image: hx
          })
        }), hx.failed && (0, px.jsx)("div", {
          className: "SchematicImageError",
          children: (0, px.jsx)(vx.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7379: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      e: () => vx
    });
    var Kx = Hx(1404),
      rx = Hx(1834);
    async function vx(xx, Ex) {
      try {
        return await rx.d.getGame(xx, Ex, !0)
      } catch (Hx) {
        if ((0, rx.h)(Hx)) throw Hx;
        return console.error("Failed to get game, asking again", Hx), await rx.d.getGame(xx, Ex, !0)
      }
    }
    async function Bx(xx) {
      const Ex = await fetch(`${Kx.clientSideServerUrls.s3Url}/${xx}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Ex.status || 403 === Ex.status) return null;
      if (!Ex.ok) throw new Error(`Failed to download the texture pack (${Ex.status})`);
      return await Ex.json()
    }
  },
  7347: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      e: () => fx,
      h: () => cx
    });
    var Kx = Hx(76),
      rx = Hx(1834),
      vx = Hx(1391),
      Bx = Hx(1326);

    function ox() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Ex
      } = (0, Bx.c)(), [Hx, vx] = (0, Kx.useState)((() => ({
        loading: xx && Ex.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Kx.useEffect)((() => {
          if (!xx || !Ex.isLoggedIn()) return void vx({
            loading: !1,
            eligibility: null
          });
          let Hx = !1;
          return rx.d.getCreatorEligibility(Ex).then((xx => {
            Hx || vx({
              loading: !1,
              eligibility: xx
            })
          })).catch((xx => {
            console.warn("Failed to load creator eligibility", xx), Hx || vx({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Hx = !0
          }
        }), [Ex, xx]), null === Hx.eligibility) return Hx;
      const ox = Date.now(),
        {
          thumbnailUploadWait: fx,
          publishSuspendedUntil: cx
        } = Hx.eligibility;
      return {
        loading: Hx.loading,
        eligibility: {
          thumbnailUploadWait: null !== fx && fx.until > ox ? fx : null,
          publishSuspendedUntil: null !== cx && cx > ox ? cx : null
        }
      }
    }

    function fx() {
      const {
        t: xx,
        selectedLanguage: Ex
      } = (0, vx.J)();
      return (Hx, Kx) => xx(Hx, {
        date: (0, vx.g)(Ex.code, Hx, Kx, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function cx() {
      const {
        t: xx,
        selectedLanguage: Ex
      } = (0, vx.J)();
      return Hx => {
        const Kx = "worldBuilder:publishSuspended";
        return xx(Kx, {
          date: (0, vx.g)(Ex.code, Kx, Hx, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7420: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Gx
    });
    var Kx = Hx(76),
      rx = Hx(136),
      vx = Hx(742),
      Bx = Hx(727),
      ox = Hx(3728),
      fx = Hx(1873),
      cx = Hx(25),
      Tx = Hx(2437),
      px = Hx(1834),
      hx = Hx(2837),
      Px = Hx(1662),
      Zx = Hx(2011),
      jx = Hx(1326),
      Yx = Hx(1845),
      Sx = Hx(7347);

    function dx(xx, Ex) {
      return {
        schematicId: xx.schematicId,
        name: xx.name,
        description: xx.description,
        gamePublished: Ex,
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

    function Gx(xx) {
      var Ex, Hx;
      let {
        onNavigateAway: Gx,
        inSourceWorld: ux = !1,
        canManage: ax = !0,
        presetGameCategory: Rx = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: tx
      } = (0, jx.c)(), Ax = (0, Yx.useNavigatePreserveSearch)(), [bx, Qx] = (0, Kx.useState)({
        ...xx,
        gameCategory: null !== Rx && void 0 !== Rx ? Rx : xx.gameCategory
      }), [nx, wx] = (0, Kx.useState)("Enter"), [Dx, Fx] = (0, Kx.useState)(void 0), [Xx, qx] = (0, Kx.useState)(!1), gx = (0, Kx.useRef)(dx(xx, xx.gamePublished)), Vx = (0, Kx.useRef)(void 0), Ix = "Enter" === nx, lx = null !== (Ex = null === (Hx = (0, Sx.c)(ax).eligibility) || void 0 === Hx ? void 0 : Hx.publishSuspendedUntil) && void 0 !== Ex ? Ex : null, yx = tx.playerHasRank("developer") || tx.playerHasRank("admin") || "Enter" === nx && !1 !== bx.schematicContainsSpawnBlock, Ux = void 0 !== Dx && Dx !== Vx.current || JSON.stringify(dx(bx, bx.gamePublished)) !== JSON.stringify(gx.current);

      function kx(xx, Ex) {
        Qx((Hx => ({
          ...Hx,
          [xx]: Ex
        })))
      }
      const Mx = (0, Kx.useCallback)((xx => {
        Vx.current = xx, Fx(xx)
      }), []);

      function Jx() {
        return (0, fx.r)((0, vx.t)(bx.schematicId), bx)
      }

      function ex(xx, Ex) {
        wx("Loading");
        const Hx = dx(bx, xx),
          Kx = Dx !== Vx.current ? Dx : void 0;
        px.d.updateSchematic(tx, Hx, Kx, Ex).then((Ex => {
          let {
            customTexturePackKey: Kx
          } = Ex;
          wx("Success"), kx("customTexturePackKey", Kx), gx.current = Hx, Vx.current = void 0, Fx(void 0), !xx || bx.gamePublished || Gx || Zx.l.showGamePublished(bx.name, Jx()), setTimeout((() => {
            kx("gamePublished", xx), wx("Enter")
          }), 1e3)
        })).catch((xx => {
          if (xx instanceof Bx.c && xx.errorMessageForUser === ox.J && void 0 === Ex) return wx("Enter"), void qx(!0);
          var Hx;
          (console.error("Failed to save schematic:", xx), wx("Error"), xx instanceof Bx.c && xx.errorMessageForUser) && Px.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: xx.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Hx = xx.errorMessageTranslationParams) && void 0 !== Hx ? Hx : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            wx("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: bx,
        updateSchematicData: kx,
        setTexturePack: Fx,
        initializeTexturePack: Mx,
        updateState: nx,
        formEnabled: Ix,
        publishFormEnabled: yx,
        hasUnsavedChanges: Ux,
        publishSuspendedUntil: lx,
        canEditSourceWorld: !ux,
        saveSchematic: ex,
        unpublishSchematic: function() {
          Px.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((xx => {
            !0 === xx && ex(!1)
          }))
        },
        askingPublishingPolicy: Xx,
        answerPublishingPolicy: function(xx) {
          qx(!1), xx && ex(!0, ox.N)
        },
        editSourceWorld: function() {
          wx("Loading"), hx.c.getSourceWorld(bx.schematicId).then((xx => {
            Tx.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, cx.i)("other"), Ax((0, rx.b)("classic", xx)), null === Gx || void 0 === Gx || Gx()
          })).catch((xx => {
            console.error("Failed to get source world:", xx), wx("Error"), setTimeout((() => {
              wx("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Tx.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Ax(Jx()), null === Gx || void 0 === Gx || Gx()
        }
      }
    }
  },
  7393: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Yx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(7351),
      ox = Hx(1781),
      fx = Hx(1391),
      cx = Hx(5616),
      Tx = Hx(5740),
      px = Hx(1700),
      hx = Hx(5625),
      Px = Hx(7398),
      Zx = Hx(7402),
      jx = Hx(1482);

    function Yx(xx) {
      let {
        folderName: Ex,
        onTexturePackUpdated: rx,
        disabled: Yx = !1,
        maxFileSizeMb: Sx,
        packOwner: dx
      } = xx;
      const {
        t: Gx
      } = (0, fx.J)(), [ux, ax] = (0, Kx.useState)(!1), [Rx, tx] = (0, Kx.useState)(null), [Ax, bx] = (0, Kx.useState)(null), Qx = (0, Kx.useRef)(null);
      async function nx(xx) {
        ax(!0);
        try {
          const Ex = await (0, cx.o)(xx);
          if ("customGame" === dx && (0, Tx.i)(Ex)) return void tx(Gx(Tx.e));
          if (void 0 !== Sx) {
            const xx = JSON.stringify(Ex).length / 1048576;
            if (xx > Sx) return void tx(Gx("customTexturePack:packTooBig", {
              size: xx.toFixed(1),
              max: Sx
            }))
          }
          tx(null), bx(null), rx(Ex), Qx.current = Ex,
            function(xx, Ex) {
              const Kx = xx.modelOverrides;
              Kx && Promise.all([Hx.e(274), Hx.e(273)]).then((() => Hx(37702))).then((Hx => {
                let {
                  packDisplayName: rx,
                  refusedPackModels: vx,
                  packModelSummary: Bx
                } = Hx;
                const ox = rx(xx.metaData);
                Ex(Bx(ox, vx(ox, Kx, !1)))
              })).catch((xx => {
                console.error("Checking the texture pack's models failed:", xx)
              }))
            }(Ex, (xx => {
              Qx.current === Ex && bx(xx)
            }))
        } catch (Ex) {
          if (Ex instanceof hx.c) {
            const xx = "customTexturePack:invalidPack" !== Ex.translationKey || (0, Zx.i)() ? Ex.translationKey : "customTexturePack:invalidPackZip";
            tx((0, Px.h)(Gx, xx, Ex.params))
          } else console.error("Couldn't read the texture pack", Ex), tx(Gx("customTexturePack:errorTitle"))
        } finally {
          ax(!1)
        }
      }
      const {
        getRootProps: wx,
        getInputProps: Dx,
        isDragActive: Fx,
        open: Xx
      } = (0, Bx.d)({
        onDrop: nx,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Yx
      });
      return (0, jx.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, jx.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Gx("settingsMenu:customTextureWarning"), ".", (0, jx.jsx)("br", {}), Gx("settingsMenu:viewDocumentation"), ":", " ", (0, jx.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Rx && (0, jx.jsxs)("div", {
          className: "CustomTextureError",
          children: [Gx("general:error"), ": ", Rx]
        }), Ax && (0, jx.jsx)("div", {
          className: "CustomTextureError",
          children: Ax
        }), (0, jx.jsxs)("div", {
          ...wx({
            className: vx()("CustomTextureFolderUpload", {
              ActiveDrag: Fx,
              Disabled: Yx
            })
          }),
          children: [(0, jx.jsx)("input", {
            ...Dx({
              webkitdirectory: "true"
            })
          }), ux && (0, jx.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, jx.jsx)(ox.d, {})
          }), !ux && !Fx && Ex && (0, jx.jsxs)(jx.Fragment, {
            children: [(0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, jx.jsx)(px.c, {
                name: "folder-image"
              })
            }), (0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Ex
            })]
          }), !ux && (Fx || !Ex) && (0, jx.jsxs)(jx.Fragment, {
            children: [(0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, jx.jsx)(px.c, {
                name: "up-from-bracket"
              })
            }), (0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Gx((0, Zx.i)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !ux && (0, jx.jsx)(Zx.e, {
            disabled: Yx,
            openFolderPicker: Xx,
            onFiles: xx => {
              nx(xx)
            }
          })]
        })]
      })
    }
  },
  7402: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Tx,
      i: () => cx
    });
    var Kx = Hx(76),
      rx = Hx(1772),
      vx = Hx(1391),
      Bx = Hx(113),
      ox = Hx(5569),
      fx = Hx(1482);

    function cx() {
      return !(0, Bx.isMobile)()
    }

    function Tx(xx) {
      let {
        disabled: Ex,
        openFolderPicker: Hx,
        onFiles: Bx
      } = xx;
      const {
        t: Tx
      } = (0, vx.J)(), px = (0, Kx.useRef)(null);
      return (0, fx.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, fx.jsx)("input", {
          ref: px,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(xx) {
            const Ex = Array.from(xx.target.files);
            xx.target.value = "", Bx(Ex)
          }
        }), cx() && (0, fx.jsx)(rx.f, {
          disabled: Ex,
          onClick: Hx,
          children: Tx("general:chooseFolder")
        }), (0, fx.jsx)(rx.f, {
          disabled: Ex,
          onClick: () => {
            (0, ox.e)(px.current)
          },
          children: Tx("general:chooseZip")
        })]
      })
    }
  },
  7387: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => jx,
      g: () => Yx
    });
    var Kx = Hx(5616),
      rx = Hx(2801),
      vx = Hx(76),
      Bx = Hx(1311),
      ox = Hx.n(Bx),
      fx = Hx(1475),
      cx = Hx(1781),
      Tx = Hx(5607),
      px = Hx(1662),
      hx = Hx(7393),
      Px = Hx(7407),
      Zx = Hx(1482);

    function jx() {
      var xx;
      const [, Ex] = (0, vx.useReducer)((xx => xx + 1), 0);

      function Hx(xx) {
        Tx.d.setFromJson(xx, "player");
        const Hx = Tx.d.saveTexturePack(),
          Kx = Tx.d.toJson();
        Hx.then((xx => {
          xx && (0, Px.c)(Kx)
        })), Ex()
      }
      async function Bx(xx) {
        if (Tx.d.getId() !== xx.metaData.id) {
          if (Tx.d.getId() === rx.l.CUSTOM && Tx.d.getFromFolderName()) {
            const xx = px.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await xx.getResult()) return
          }
          Hx(xx)
        }
      }
      const ox = Kx.c,
        fx = [ox, ...Object.values(rx.l).filter((xx => xx !== ox))];
      return (0, Zx.jsx)(Zx.Fragment, {
        children: (0, Zx.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Zx.jsx)("div", {
            className: "TexturePackList",
            children: fx.map((xx => (0, Zx.jsx)(Yx, {
              id: xx,
              isSelected: xx === Tx.d.getId(),
              setSelected: Bx
            }, xx)))
          }), Tx.d.getId() === rx.l.CUSTOM && (0, Zx.jsx)(hx.b, {
            folderName: null !== (xx = Tx.d.getFromFolderName()) && void 0 !== xx ? xx : null,
            onTexturePackUpdated: function(xx) {
              Hx(xx)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Yx(xx) {
      let {
        id: Ex,
        isSelected: Hx,
        setSelected: Bx,
        disabled: Tx = !1
      } = xx;
      const [px, hx] = (0, vx.useState)(!0), [Px, jx] = (0, vx.useState)(""), [Yx, Sx] = (0, vx.useState)(""), [dx, Gx] = (0, vx.useState)(""), ux = (0, vx.useRef)({});
      return (0, vx.useEffect)((() => {
        (0, Kx.m)(Ex).then((xx => {
          var Ex;
          xx && (ux.current = xx, hx(!1), jx(ux.current.metaData.name), Sx(ux.current.metaData.author), Gx(null !== (Ex = ux.current.metaData.previewImage) && void 0 !== Ex ? Ex : ""))
        })).catch((xx => {
          console.warn(`Failed to fetch texture pack ${Ex}`, xx)
        }))
      }), [Ex]), (0, Zx.jsxs)(fx.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Tx || void 0,
        className: ox()("TexturePack", {
          Selected: Hx,
          Custom: Ex === rx.l.CUSTOM,
          Disabled: Tx
        }),
        onClick: () => {
          px || Tx || Bx(ux.current)
        },
        children: [(0, Zx.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: dx ? `url(${dx})` : void 0
          }
        }), px && (0, Zx.jsx)("div", {
          className: "TexturePackName",
          children: (0, Zx.jsx)(cx.d, {})
        }), !px && Px && (0, Zx.jsx)("div", {
          className: "TexturePackName",
          children: Px
        }), !px && Yx && (0, Zx.jsx)("div", {
          className: "TexturePackAuthor",
          children: Yx
        })]
      })
    }
  },
  7398: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      d: () => Bx,
      h: () => vx
    });
    var Kx = Hx(5312);
    const rx = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];

    function vx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Kx = {};
      for (const rx in Hx) Kx[rx] = `\0${rx}\0`;
      return xx(Ex, Kx).replace(/\0(\w+)\0/g, ((xx, Ex) => Hx[Ex]))
    }

    function Bx(xx) {
      return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
    }

    function ox(xx) {
      const Ex = new Map(xx.map((xx => [fx(xx).join("."), xx])));
      if (0 === Ex.size) return [];
      const Hx = Tx([...Ex.values()]);
      return 0 === Hx[0].length ? [] : Hx
    }

    function fx(xx) {
      return rx.map((Ex => Ex(xx)))
    }
    const cx = rx.map((xx => new Set(Kx.d.map(xx)).size));

    function Tx(xx) {
      const Ex = rx.map((Ex => new Set(xx.map(Ex)))),
        Hx = Ex.reduce(((xx, Ex) => xx * Ex.size), 1),
        Kx = Ex.every(((xx, Ex) => 1 === xx.size || xx.size === cx[Ex]));
      if (Hx === xx.length && Kx) return [rx.filter(((xx, Hx) => 1 === Ex[Hx].size)).map((Ex => Ex(xx[0])))];
      let vx = null;
      for (let Bx = 0; Bx < rx.length; Bx++) {
        if (1 === Ex[Bx].size) continue;
        const Hx = px(xx, rx[Bx]).flatMap(Tx);
        (null === vx || Hx.length < vx.length) && (vx = Hx)
      }
      return vx
    }

    function px(xx, Ex) {
      const Hx = new Map;
      for (const rx of xx) {
        var Kx;
        const xx = Ex(rx);
        Hx.set(xx, [...null !== (Kx = Hx.get(xx)) && void 0 !== Kx ? Kx : [], rx])
      }
      return [...Hx.values()]
    }
  },
  7411: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return Bx(xx, Ex)
    }

    function rx(xx, Ex) {
      return Bx(vx(xx), vx(Ex))
    }

    function vx(xx) {
      var Ex, Hx, Kx, rx, vx;
      return {
        textureOverrides: null !== (Ex = xx.textureOverrides) && void 0 !== Ex ? Ex : {},
        modelOverrides: null !== (Hx = xx.modelOverrides) && void 0 !== Hx ? Hx : {},
        skyBoxes: null !== (Kx = xx.skyBoxes) && void 0 !== Kx ? Kx : {},
        customCss: null !== (rx = xx.customCss) && void 0 !== rx ? rx : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (vx = xx.animations) && void 0 !== vx ? vx : {}
      }
    }

    function Bx(xx, Ex) {
      if (xx === Ex) return !0;
      if ("object" !== typeof xx || "object" !== typeof Ex || null === xx || null === Ex || Array.isArray(xx) !== Array.isArray(Ex)) return !1;
      const Hx = xx,
        Kx = Ex,
        rx = Object.keys(Hx);
      return rx.length === Object.keys(Kx).length && rx.every((xx => Object.prototype.hasOwnProperty.call(Kx, xx) && Bx(Hx[xx], Kx[xx])))
    }
    Hx.d(Ex, {
      e: () => rx,
      g: () => Kx
    })
  },
  7407: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      g: () => ox
    });
    var Kx = Hx(2801),
      rx = Hx(7411);
    let vx = null;

    function Bx(xx) {
      vx = {
        pack: xx.metaData.id === Kx.b ? null : xx
      }
    }

    function ox(xx) {
      return !(null === vx || !(0, rx.g)(vx.pack, xx)) && (vx = null, !0)
    }
  },
  7314: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);