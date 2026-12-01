export const id = 121;
export const ids = [121];
export const modules = {
  6113: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ox,
      g: () => Dx,
      k: () => ix
    });
    Ox(6115);
    var rx = Ox(1360),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(1672),
      Jx = (Ox(64), Ox(5416)),
      tx = Ox(1641),
      Sx = Ox(1484);

    function Dx(xx) {
      let {
        children: Hx,
        label: Ox,
        className: Kx,
        circleInfoText: Jx,
        disabled: Dx,
        onLabelClick: ox
      } = xx;
      const {
        t: ix
      } = (0, rx.D)(), Xx = (0, Sx.jsxs)("div", {
        className: hx()("Label", {
          ClickableLabel: void 0 !== ox
        }),
        onClick: ox,
        children: [ix(Ox), Jx && (0, Sx.jsx)(tx.e, {
          name: "circle-info"
        })]
      });
      return (0, Sx.jsxs)("div", {
        className: hx()("LabeledInput", {
          [Kx]: Kx,
          DisabledLabelInput: Dx
        }),
        children: [Jx && (0, Sx.jsx)(cx.e, {
          tooltipInner: (0, Sx.jsx)("div", {
            className: "LabeledInputTooltip",
            children: ix(Jx)
          }),
          children: Xx
        }), !Jx && Xx, Hx]
      })
    }

    function ox(xx) {
      let {
        checked: Hx,
        setChecked: Ox,
        disabled: rx = !1
      } = xx;
      return (0, Sx.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": rx || void 0,
        onClick: xx => {
          rx || Ox(!Hx)
        },
        children: (0, Sx.jsx)(Jx.c, {
          checked: Hx,
          onChange: xx => {
            Ox(xx.target.checked)
          },
          disabled: rx
        })
      })
    }

    function ix(xx) {
      let {
        checked: Hx,
        setChecked: Ox,
        disabled: rx
      } = xx;
      return (0, Sx.jsx)("div", {
        className: hx()("SwitchContainer", {
          SwitchContainerDisabled: rx
        }),
        onClick: () => {
          rx || Ox(!Hx)
        },
        children: (0, Sx.jsx)(Jx.c, {
          className: "SwitchCheckbox",
          checked: Hx,
          onChange: xx => {
            Ox(xx.target.checked)
          },
          disabled: !!rx
        })
      })
    }
  },
  6122: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Sx
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(5712),
      cx = Ox(1360),
      Jx = Ox(1484);
    const tx = [...hx.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Sx(xx) {
      const {
        disabled: Hx,
        hideWrapper: Ox
      } = xx, {
        t: rx
      } = (0, cx.D)(), Sx = xx.advancedMode ? tx.map((Hx => [Hx, xx.callbacks[Hx]])) : hx.h.map((Hx => [Hx, xx.callbacks[Hx]])), ox = (0, Jx.jsx)("div", {
        className: Kx()("PluginsGrid", {
          SectionBody: !Ox
        }),
        children: Sx.map((xx => {
          let [Ox, rx] = xx;
          return (0, Jx.jsx)(Dx, {
            plugin: Ox,
            callbacks: rx,
            disabled: Hx
          }, Ox)
        }))
      });
      return Ox ? ox : (0, Jx.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Jx.jsx)("div", {
          className: "SectionTitle",
          children: rx("worldBuilder:pluginsSection")
        }), ox]
      })
    }

    function Dx(xx) {
      let {
        plugin: Hx,
        callbacks: {
          isEnabled: Ox,
          aY: rx
        },
        disabled: hx
      } = xx;
      const {
        t: tx
      } = (0, cx.D)(), Sx = Ox();
      return (0, Jx.jsxs)("div", {
        className: Kx()("PluginCard", {
          PluginCardEnabled: Sx,
          PluginCardDisabledForm: hx
        }),
        "data-pad-focusable": !0,
        "aria-disabled": hx || void 0,
        onClick: () => {
          hx || rx(!Sx)
        },
        children: [(0, Jx.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Jx.jsx)("img", {
            src: `/textures/games/classic/customGames/${Hx}.png`,
            alt: Hx
          })
        }), (0, Jx.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Jx.jsx)("div", {
            className: "PluginCardTitle",
            children: tx(ox[Hx])
          }), (0, Jx.jsx)("div", {
            className: "PluginCardDescription",
            children: tx(ix[Hx])
          })]
        }), (0, Jx.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: tx(Sx ? "general:on" : "general:off")
        })]
      })
    }
    const ox = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      ix = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6137: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(1360),
      cx = Ox(1641),
      Jx = Ox(1484);

    function tx(xx) {
      let {
        textKey: Hx,
        allowed: Ox
      } = xx;
      const {
        t: rx
      } = (0, hx.D)();
      return (0, Jx.jsxs)("li", {
        className: Kx()("PolicyListItem", Ox ? "Allowed" : "NotAllowed"),
        children: [(0, Jx.jsx)(cx.e, {
          name: Ox ? "check" : "x"
        }), (0, Jx.jsx)("span", {
          children: rx(Hx)
        })]
      })
    }

    function Sx(xx) {
      let {
        allowed: Hx,
        notAllowed: Ox
      } = xx;
      return (0, Jx.jsxs)("ul", {
        className: "PolicyList",
        children: [Hx.map((xx => (0, Jx.jsx)(tx, {
          textKey: xx,
          allowed: !0
        }, xx))), Ox.map((xx => (0, Jx.jsx)(tx, {
          textKey: xx,
          allowed: !1
        }, xx)))]
      })
    }
  },
  6128: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ax,
      f: () => Px
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(83),
      Jx = Ox(3246),
      tx = Ox(1360),
      Sx = Ox(6113),
      Dx = Ox(1641),
      ox = Ox(1665),
      ix = Ox(1778),
      Xx = Ox(5664),
      Ix = Ox(6137),
      jx = Ox(1484);

    function Nx(xx) {
      return (0, cx.createPortal)((0, jx.jsx)(ox.b, {
        ...xx
      }), document.body)
    }
    const Ax = Jx.I.map((xx => `worldBuilder:publishingPolicy_${xx}`)),
      fx = Object.keys(Jx.M).map((xx => `worldBuilder:publishingPolicy_${xx}`));

    function Tx(xx) {
      let {
        onScrolledToEnd: Hx
      } = xx;
      const Ox = (0, rx.useRef)(null),
        {
          after: Kx
        } = (0, Xx.d)(Ox, "y");
      return (0, rx.useEffect)((() => {
        Kx || null === Hx || void 0 === Hx || Hx()
      }), [Kx, Hx]), (0, jx.jsx)("div", {
        ref: Ox,
        className: hx()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: Kx
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, jx.jsx)(Ix.b, {
          allowed: Ax,
          notAllowed: fx
        })
      })
    }

    function ax(xx) {
      let {
        onAnswer: Hx
      } = xx;
      const [Ox, Kx] = (0, rx.useState)(!1), [hx, cx] = (0, rx.useState)(!1), Jx = (0, rx.useCallback)((() => {
        cx(!0)
      }), []);
      return (0, jx.jsx)(Nx, {
        close: () => {
          Hx(!1)
        },
        disableExitButton: !0,
        body: (0, jx.jsxs)(ox.e, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !Ox,
            onClick: () => {
              Hx(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              Hx(!1)
            }
          },
          children: [(0, jx.jsx)(Tx, {
            onScrolledToEnd: Jx
          }), (0, jx.jsx)(Sx.g, {
            className: "PublishingPolicyAgree",
            label: hx ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !hx,
            onLabelClick: () => {
              Kx(!Ox)
            },
            children: (0, jx.jsx)(Sx.c, {
              checked: Ox,
              setChecked: Kx,
              disabled: !hx
            })
          })]
        })
      })
    }

    function Px() {
      const {
        t: xx
      } = (0, tx.D)(), [Hx, Ox] = (0, rx.useState)(!1);
      return (0, jx.jsxs)(jx.Fragment, {
        children: [(0, jx.jsxs)(ix.R, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Ox(!0)
          },
          children: [(0, jx.jsx)(Dx.e, {
            name: "shield-halved"
          }), " ", xx("worldBuilder:publishingPolicy")]
        }), Hx && (0, jx.jsx)(Nx, {
          close: () => {
            Ox(!1)
          },
          body: (0, jx.jsx)(ox.e, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, jx.jsx)(Tx, {})
          })
        })]
      })
    }
  },
  6107: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      h: () => oH,
      c: () => DH,
      d: () => SH,
      j: () => iH
    });
    var rx = Ox(64),
      Kx = Ox(1662),
      hx = Ox(1778),
      cx = Ox(2027),
      Jx = Ox(1360),
      tx = Ox(1636),
      Sx = Ox(1672),
      Dx = Ox(1641),
      ox = Ox(1399),
      ix = Ox(1271),
      Xx = Ox.n(ix),
      Ix = Ox(390),
      jx = Ox(5712),
      Nx = Ox(1419),
      Ax = Ox(6113),
      fx = Ox(4623),
      Tx = Ox(6122),
      ax = Ox(1484);

    function Px(xx) {
      let {
        icon: Hx,
        title: Ox,
        disabled: rx,
        children: Kx
      } = xx;
      return (0, ax.jsxs)("div", {
        className: Xx()("ManageCard", {
          ManageCardDisabled: rx
        }),
        children: [(0, ax.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, ax.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, ax.jsx)(Dx.e, {
              name: Hx
            })
          }), (0, ax.jsx)("div", {
            children: (0, ax.jsx)("h2", {
              className: "ManageCardTitle",
              children: Ox
            })
          })]
        }), (0, ax.jsxs)("div", {
          className: "ManageCardBody",
          children: [Kx, rx && (0, ax.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function zx(xx) {
      let {
        label: Hx,
        caption: Ox,
        children: rx
      } = xx;
      return (0, ax.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, ax.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Hx
        }), rx, Ox && (0, ax.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Ox
        })]
      })
    }

    function Wx(xx) {
      let {
        label: Hx,
        caption: Ox,
        disabled: rx,
        children: Kx
      } = xx;
      return (0, ax.jsxs)("div", {
        className: Xx()("ManageField", {
          ManageFieldDisabled: rx
        }),
        children: [(0, ax.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, ax.jsx)("div", {
            className: "ManageFieldLabel",
            children: Hx
          }), (0, ax.jsx)("div", {
            className: "ManageFieldCaption",
            children: Ox
          })]
        }), (0, ax.jsx)("div", {
          className: "ManageFieldControl",
          children: Kx
        })]
      })
    }

    function Yx(xx) {
      var Hx, Ox;
      let {
        schematicData: rx,
        updateSchematicData: Kx,
        publishFormEnabled: hx,
        formEnabled: cx
      } = xx;
      const {
        t: tx
      } = (0, Jx.D)(), Sx = !hx, Dx = {
        tpRequests: {
          isEnabled: () => !rx.disableTpRequests,
          aY: xx => Kx("disableTpRequests", !xx)
        },
        spawnProtection: {
          isEnabled: () => !rx.disableSpawnProtection,
          aY: xx => Kx("disableSpawnProtection", !xx)
        },
        spawnReset: {
          isEnabled: () => !!rx.enableSpawnReset,
          aY: xx => Kx("enableSpawnReset", xx)
        },
        smpMarketplace: {
          isEnabled: () => !!rx.enableSmpMarketplace,
          aY: xx => Kx("enableSmpMarketplace", xx)
        },
        survivalGuns: {
          isEnabled: () => !!rx.enableSurvivalGuns,
          aY: xx => Kx("enableSurvivalGuns", xx)
        },
        fallDamage: {
          isEnabled: () => !rx.disableFallDamage,
          aY: xx => Kx("disableFallDamage", !xx)
        },
        dayNight: {
          isEnabled: () => !!rx.enableDayNight,
          aY: xx => Kx("enableDayNight", xx)
        }
      };
      return (0, ax.jsxs)(ax.Fragment, {
        children: [!1 === rx.schematicContainsSpawnBlock && (0, ax.jsx)("div", {
          className: "ManageWarningBanner",
          children: tx("worldBuilder:mustContainSpawnBlock")
        }), (0, ax.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, ax.jsxs)(Px, {
            icon: "globe",
            title: tx("worldBuilder:worldRulesSection"),
            disabled: !cx,
            children: [(0, ax.jsx)(Wx, {
              label: tx("classic:defaultGamemode"),
              caption: tx("classic:defaultGamemodeDescription"),
              disabled: Sx,
              children: (0, ax.jsx)(fx.e, {
                controlClassName: "ManageDropdown",
                options: jx.C.map((xx => ({
                  value: xx,
                  label: Ix.s[xx]
                }))),
                value: rx.defaultGamemode,
                onChange: xx => Kx("defaultGamemode", xx.value)
              })
            }), (0, ax.jsx)(Wx, {
              label: tx("classic:voidDeathHeight"),
              caption: tx("classic:voidDeathHeightDescription"),
              disabled: Sx,
              children: (0, ax.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ax.jsx)("input", {
                  type: "number",
                  max: Nx.K,
                  value: null !== (Hx = rx.voidDeathHeight) && void 0 !== Hx ? Hx : "",
                  onChange: xx => {
                    const Hx = parseInt(xx.target.value);
                    Kx("voidDeathHeight", Hx)
                  }
                }), (0, ax.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: tx("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ax.jsx)(Wx, {
              label: tx("classic:worldBorder"),
              caption: tx("classic:worldBorderDescription"),
              disabled: Sx,
              children: (0, ax.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ax.jsx)("input", {
                  type: "number",
                  min: Nx.U,
                  max: Nx.N,
                  placeholder: tx("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Ox = rx.worldBorder) && void 0 !== Ox ? Ox : "",
                  onChange: xx => {
                    const Hx = parseInt(xx.target.value);
                    Kx("worldBorder", isNaN(Hx) ? null : Hx)
                  }
                }), (0, ax.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: tx("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ax.jsx)(Wx, {
              label: tx("classic:disableMobs"),
              caption: tx("classic:disableMobsDescription"),
              disabled: Sx,
              children: (0, ax.jsx)(Ax.k, {
                checked: rx.disableMobs,
                setChecked: xx => Kx("disableMobs", xx),
                disabled: Sx
              })
            })]
          }), (0, ax.jsxs)(Px, {
            icon: "user-group",
            title: tx("worldBuilder:playerAndLobbySection"),
            disabled: !cx,
            children: [(0, ax.jsx)(Wx, {
              label: tx("classic:disableKeepInventory"),
              caption: tx("classic:disableKeepInventoryDescription"),
              disabled: Sx,
              children: (0, ax.jsx)(Ax.k, {
                checked: rx.disableKeepInventory,
                setChecked: xx => Kx("disableKeepInventory", xx),
                disabled: Sx
              })
            }), (0, ax.jsx)(Wx, {
              label: tx("classic:persistInventory"),
              caption: tx("classic:persistInventoryDescription"),
              disabled: Sx,
              children: (0, ax.jsx)(fx.e, {
                controlClassName: "ManageDropdown",
                options: jx.j.map((xx => ({
                  value: xx,
                  label: Ix.d[xx]
                }))),
                value: rx.persistInventory,
                onChange: xx => Kx("persistInventory", xx.value)
              })
            }), (0, ax.jsx)(Wx, {
              label: tx("classic:persistWorld"),
              caption: tx("classic:persistWorldDescription"),
              disabled: Sx,
              children: (0, ax.jsx)(Ax.k, {
                checked: rx.persistWorld,
                setChecked: xx => Kx("persistWorld", xx),
                disabled: Sx
              })
            }), (0, ax.jsx)(Wx, {
              label: tx("classic:disableLobbySpawn"),
              caption: tx("classic:disableLobbySpawnDescription"),
              disabled: Sx,
              children: (0, ax.jsx)(Ax.k, {
                checked: rx.disableLobbySpawn,
                setChecked: xx => Kx("disableLobbySpawn", xx),
                disabled: Sx
              })
            }), (0, ax.jsx)(Wx, {
              label: tx("classic:hideLobbyCode"),
              caption: tx("classic:hideLobbyCodeDescription"),
              disabled: Sx,
              children: (0, ax.jsx)(Ax.k, {
                checked: rx.hideLobbyCode,
                setChecked: xx => Kx("hideLobbyCode", xx),
                disabled: Sx
              })
            })]
          })]
        }), (0, ax.jsx)(Px, {
          icon: "layer-group",
          title: tx("worldBuilder:pluginsSection"),
          disabled: !cx,
          children: (0, ax.jsx)(Tx.e, {
            callbacks: Dx,
            disabled: Sx,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var Fx = Ox(6126),
      ux = Ox(1920),
      dx = Ox(1824),
      Gx = Ox(5068),
      bx = Ox(1289),
      Mx = Ox(6084),
      Qx = Ox(6155),
      mx = Ox(1781),
      sx = Ox(6146),
      nx = Ox(6137);
    const lx = 50,
      ex = .3;
    async function px(xx) {
      const Hx = await
      function(xx) {
        return new Promise(((Hx, Ox) => {
          const rx = new FileReader;
          rx.onload = () => Hx(rx.result), rx.onerror = Ox, rx.readAsDataURL(xx)
        }))
      }(xx), Ox = await
      function(xx) {
        return new Promise(((Hx, Ox) => {
          const rx = new Image;
          rx.onload = () => Hx(rx), rx.onerror = () => Ox(new Error("Failed to load image")), rx.src = xx
        }))
      }(Hx);
      if (Ox.naturalHeight > Ox.naturalWidth) throw new Ex;
      const rx = 1024 * lx,
        {
          dataUrl: Kx,
          finalQuality: hx
        } = function(xx, Hx) {
          const Ox = document.createElement("canvas");
          Ox.width = xx.naturalWidth, Ox.height = xx.naturalHeight, Ox.getContext("2d").drawImage(xx, 0, 0);
          let rx = .92,
            Kx = Ox.toDataURL("image/jpeg", rx);
          for (; .75 * Kx.length > Hx && rx > .05;) rx -= .05, Kx = Ox.toDataURL("image/jpeg", rx);
          return {
            dataUrl: Kx,
            finalQuality: rx
          }
        }(Ox, rx);
      if (Math.ceil(.75 * Kx.length) > rx) throw new Rx;
      return {
        base64Jpg: Kx,
        heavilyCompressed: hx < ex
      }
    }
    class Ex extends Error {}
    class Rx extends Error {}

    function Ux(xx) {
      var Hx;
      let {
        schematicId: Ox,
        hasReadUploadPolicy: Kx,
        onPolicyValidationError: tx,
        onThumbnailReady: Sx
      } = xx;
      const {
        t: ix
      } = (0, Jx.D)(), [Ix, jx] = (0, rx.useState)(null), [Nx, Ax] = (0, rx.useState)(""), [fx, Tx] = (0, rx.useState)(""), [Px, zx] = (0, rx.useState)(!0), [Wx, Yx] = (0, rx.useState)(!1), Fx = (0, rx.useRef)(!1), [ux, dx] = (0, rx.useState)(null), [Gx, bx] = (0, rx.useState)(!1), [Mx, mx] = (0, rx.useState)(!1), sx = (0, rx.useRef)(0), {
        getRootProps: nx,
        getInputProps: lx,
        isDragActive: ex
      } = (0, Qx.b)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async xx => {
          if (0 === xx.length) return;
          const Hx = xx[0],
            Ox = ++sx.current;
          dx(null), bx(!1), jx(null), Ax(Hx.name);
          try {
            const xx = await px(Hx);
            if (Ox !== sx.current) return;
            jx(xx), bx(xx.heavilyCompressed)
          } catch (rx) {
            if (Ox !== sx.current) return;
            dx(ix(rx instanceof Ex ? "thumbnail:portraitImagesNotAllowed" : rx instanceof Rx ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), Ux = Nx.length <= 30 ? Nx : `${Nx.slice(0,27)}...`, qx = null !== (Hx = null === Ix || void 0 === Ix ? void 0 : Ix.base64Jpg) && void 0 !== Hx ? Hx : null, Lx = fx.trim(), Vx = Lx.length >= ox.m && Lx.length <= ox.i, wx = Mx && !Ix && !ux, Bx = Mx && !Vx;
      return (0, ax.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, ax.jsxs)("div", {
          ...nx({
            className: Xx()("ThumbnailUploadDropzone", {
              ActiveDrag: ex,
              ValidationError: wx
            })
          }),
          children: [(0, ax.jsx)("input", {
            ...lx()
          }), !ex && qx ? (0, ax.jsxs)(ax.Fragment, {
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
                    src: qx,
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
                    src: qx,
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
                children: ix("thumbnail:preview")
              })]
            })]
          }) : (0, ax.jsxs)(ax.Fragment, {
            children: [(0, ax.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, ax.jsx)(Dx.e, {
                name: "image"
              })
            }), (0, ax.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: ix("thumbnail:dragImageHere")
            })]
          })]
        }), wx && (0, ax.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ix("thumbnail:imageRequired")
        }), (0, ax.jsx)(cx.b, {
          className: Xx()("ThumbnailUploadNameInput", {
            ValidationError: Bx
          }),
          placeholderText: ix("thumbnail:thumbnailName"),
          defaultValue: fx,
          onValueChange: xx => {
            Tx(xx)
          },
          maxLength: ox.i
        }), Bx && (0, ax.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ix("thumbnail:nameRequired", {
            min: ox.m,
            max: ox.i
          })
        }), (0, ax.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, ax.jsx)("input", {
            type: "checkbox",
            checked: Px,
            onChange: xx => {
              zx(xx.target.checked)
            }
          }), ix("thumbnail:setAsThumbnailOnceApproved")]
        }), Gx && (0, ax.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: ix("thumbnail:heavyCompressionWarning")
        }), ux && (0, ax.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ux
        }), (0, ax.jsx)(hx.l, {
          disabled: Wx,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (mx(!0), !Fx.current && Ix && Vx && Kx) {
              Fx.current = !0, Yx(!0), dx(null);
              try {
                await Sx(Ix.base64Jpg, Lx, Px ? Ox : null)
              } catch (xx) {
                dx(xx.errorMessageForUser ? ix(xx.errorMessageForUser, xx.errorMessageTranslationParams) : ix("thumbnail:failedToUploadImage"))
              } finally {
                Fx.current = !1, Yx(!1)
              }
            } else Kx || tx()
          },
          children: ix(Wx ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const qx = 2e3;

    function Lx(xx) {
      let {
        schematicId: Hx,
        ownedThumbnailCount: Ox,
        onClose: Kx,
        onThumbnailReady: hx
      } = xx;
      const {
        t: cx
      } = (0, Jx.D)(), {
        userContext: Sx
      } = (0, bx.b)(), [ix, Ix] = (0, rx.useState)(!1), [jx, Nx] = (0, rx.useState)(!1), [Ax, fx] = (0, rx.useState)(!1), Tx = (0, rx.useRef)(), {
        loading: Px,
        eligibility: zx
      } = (0, sx.e)(), Wx = (0, sx.g)();
      (0, rx.useEffect)((() => () => {
        clearTimeout(Tx.current)
      }), []);
      const Yx = [];
      Sx.isLoggedIn() || Yx.push(cx("thumbnail:mustBeLoggedInToUpload")), Ox >= ox.P && Yx.push(cx("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: ox.P
      }));
      const Fx = null === zx || void 0 === zx ? void 0 : zx.thumbnailUploadWait;
      if (Fx && Yx.push(Wx("accountAge" === Fx.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Fx.until)), !ix && Yx.length > 0) return (0, ax.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, ax.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: cx("thumbnail:cannotUploadThumbnail")
        }), Yx.map((xx => (0, ax.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, ax.jsx)(Dx.e, {
            name: "triangle-exclamation"
          }), (0, ax.jsx)("span", {
            children: xx
          })]
        }, xx)))]
      });
      if (Px) return (0, ax.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, ax.jsx)(tx.c, {})
      });
      return (0, ax.jsxs)("div", {
        className: Xx()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: ix
        }),
        children: [ix && (0, ax.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, ax.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, ax.jsx)(Dx.e, {
              name: "check"
            }), (0, ax.jsx)(mx.b, {})]
          }), (0, ax.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: cx("thumbnail:thumbnailUploaded")
          })]
        }), (0, ax.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: cx("thumbnail:uploadThumbnail")
        }), (0, ax.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, ax.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, ax.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: cx("thumbnail:chooseImage", {
                maxSizeKb: lx
              })
            }), (0, ax.jsx)(Ux, {
              schematicId: Hx,
              hasReadUploadPolicy: jx,
              onPolicyValidationError: () => {
                fx(!0)
              },
              onThumbnailReady: async (xx, Hx, Ox) => {
                await hx(xx, Hx, Ox), Ix(!0), Tx.current = setTimeout(Kx, qx)
              }
            })]
          }), (0, ax.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, ax.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: cx("thumbnail:uploadPolicy")
            }), (0, ax.jsx)(nx.b, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, ax.jsxs)("label", {
              className: Xx()("ThumbnailUploadCheckbox Policy", {
                ValidationError: Ax && !jx
              }),
              children: [(0, ax.jsx)("input", {
                type: "checkbox",
                checked: jx,
                onChange: xx => {
                  Nx(xx.target.checked)
                }
              }), cx("thumbnail:agreeToUploadPolicy")]
            }), Ax && !jx && (0, ax.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: cx("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function Vx(xx) {
      let {
        imageUrl: Hx,
        thumbnailName: Ox,
        onClose: rx
      } = xx;
      const {
        t: Kx
      } = (0, Jx.D)();
      return (0, ax.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, ax.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: Kx("thumbnail:deleteThumbnail")
        }), (0, ax.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Hx && (0, ax.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Hx,
            alt: Ox
          }), (0, ax.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Ox
          })]
        }), (0, ax.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Kx("thumbnail:deleteThumbnailConfirmation")
        }), (0, ax.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, ax.jsxs)(hx.M, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => rx(!0),
            children: [(0, ax.jsx)(Dx.e, {
              name: "trash-can"
            }), " ", Kx("general:delete")]
          }), (0, ax.jsx)(hx.h, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => rx(!1),
            children: Kx("general:cancel")
          })]
        })]
      })
    }
    var wx = Ox(224);
    const Bx = ["thumbnail:policyFollowGuidelines"],
      Zx = {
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
          policyRows: Bx,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Bx,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Bx,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function gx(xx) {
      let {
        rejectedThumbnails: Hx,
        isAcknowledging: Ox,
        onAcknowledge: rx
      } = xx;
      const {
        t: Kx
      } = (0, Jx.D)();
      return (0, ax.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, ax.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Kx("thumbnail:rejectedByModerators")
        }), Hx.map((xx => (0, ax.jsx)(Cx, {
          rejected: xx
        }, xx.thumbnail.id))), (0, ax.jsx)(hx.l, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: rx,
          disabled: Ox,
          children: Ox ? (0, ax.jsx)(tx.c, {}) : Kx("thumbnail:gotIt")
        })]
      })
    }

    function Cx(xx) {
      var Hx;
      let {
        rejected: {
          thumbnail: Ox,
          rejection: rx
        }
      } = xx;
      const {
        t: Kx
      } = (0, Jx.D)(), hx = null !== (Hx = (0, wx.b)(Zx, rx.policyId)) && void 0 !== Hx ? Hx : Zx["custom-game-bad-thumbnail"], cx = new Date(rx.at).toLocaleDateString();
      return (0, ax.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, ax.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Ox.preview && (0, ax.jsx)("img", {
            src: Ox.preview,
            alt: Ox.name
          }), null === Ox.preview && (0, ax.jsx)(Dx.e, {
            name: "image-slash"
          })]
        }), (0, ax.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, ax.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Ox.name
          }), (0, ax.jsx)("div", {
            children: null !== rx.gameName ? Kx("thumbnail:rejectedGameAndDate", {
              game: rx.gameName,
              date: cx
            }) : cx
          }), null !== rx.reason && (0, ax.jsx)("div", {
            children: Kx("creatorModeration:moderatorNote", {
              reason: rx.reason
            })
          }), hx.policyRows.length > 0 && (0, ax.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: hx.policyRows.map((xx => (0, ax.jsxs)("li", {
              children: [(0, ax.jsx)(Dx.e, {
                name: "x"
              }), (0, ax.jsx)("span", {
                children: Kx(xx)
              })]
            }, xx)))
          }), (0, ax.jsxs)("div", {
            children: [null !== hx.example && null === rx.reason && `${Kx(hx.example)} `, Kx(hx.fix)]
          })]
        })]
      })
    }
    var kx = Ox(1373);

    function yx(xx) {
      return null !== xx.preview ? xx.preview : xx.approved ? `${kx.clientSideServerUrls.s3Url}/${(0,ux.d)(xx.id)}` : null
    }

    function vx(xx) {
      return null !== xx.pendingKey ? {
        pendingKey: xx.pendingKey
      } : {
        thumbnailId: xx.id
      }
    }

    function xH(xx) {
      var Hx, Ox;
      let {
        schematicData: cx,
        updateSchematicData: Sx,
        publishFormEnabled: ox,
        onClose: ix
      } = xx;
      const {
        t: Ix
      } = (0, Jx.D)(), {
        userContext: jx,
        isUserContextUpdating: Nx
      } = (0, bx.b)(), Ax = (0, Gx.d)(), [fx, Tx] = (0, rx.useState)([]), [Px, zx] = (0, rx.useState)([]), [Wx, Yx] = (0, rx.useState)(!0), [Fx, ux] = (0, rx.useState)(!1), [Qx, mx] = (0, rx.useState)(null !== (Hx = cx.customThumbnailId) && void 0 !== Hx ? Hx : null), [sx, nx] = (0, rx.useState)(null), lx = (0, rx.useRef)(null !== (Ox = cx.customThumbnailId) && void 0 !== Ox ? Ox : null), ex = (0, rx.useRef)(0), px = (0, rx.useRef)(null), Ex = (0, rx.useRef)(null), Rx = (0, rx.useRef)(null), Ux = (0, rx.useRef)(!1);

      function qx(xx, Hx) {
        Rx.current && (clearTimeout(Rx.current), Rx.current = null), nx(xx), null !== xx && Hx && (Rx.current = setTimeout((() => {
          nx(null), Rx.current = null
        }), 5e3))
      }(0, rx.useEffect)((() => () => {
        clearTimeout(Ex.current), clearTimeout(Rx.current)
      }), []);
      const wx = (0, rx.useCallback)((() => {
        Yx(!0), dx.b.getOwnedThumbnails(jx).then((xx => {
          const Hx = [],
            Ox = [];
          for (const rx of xx.thumbnails) rx.rejection ? Hx.push({
            thumbnail: rx,
            rejection: rx.rejection
          }) : Ox.push(rx);
          Hx.sort(((xx, Hx) => Hx.rejection.at - xx.rejection.at)), Ox.sort(((xx, Hx) => {
            const Ox = xx.approved ? 1 : 0,
              rx = (Hx.approved ? 1 : 0) - Ox;
            return 0 !== rx ? rx : Hx.lastUpdatedAt - xx.lastUpdatedAt
          })), zx(Hx), Tx(Ox)
        })).catch((xx => {
          console.error("Failed to fetch thumbnails:", xx)
        })).finally((() => {
          Yx(!1)
        }))
      }), [jx]);
      async function Bx(xx, Hx, Ox) {
        return dx.b.uploadSchematicThumbnail(jx, xx, Hx, Ox).then((() => {
          qx({
            text: Ix("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), wx()
        }))
      }

      function Zx() {
        ex.current = Date.now(), Ex.current = null;
        const xx = px.current;
        px.current = null, qx({
          text: Ix("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), dx.b.setSchematicThumbnail(jx, cx.schematicId, xx).then((() => {
          Ax.current && (qx({
            text: Ix("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), lx.current = xx, Sx("customThumbnailId", xx), Sx("customThumbnailBlurhash", void 0), Sx("customThumbnailVariants", void 0))
        })).catch((xx => {
          Ax.current && (qx({
            text: xx.errorMessageForUser ? Ix(xx.errorMessageForUser, xx.errorMessageTranslationParams) : Ix("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), mx(lx.current))
        }))
      }

      function Cx(xx) {
        mx(xx), px.current = xx;
        const Hx = Date.now() - ex.current;
        Hx >= 1e3 ? Zx() : (qx({
          text: Ix("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Ex.current || (Ex.current = setTimeout((() => {
          Zx()
        }), 1e3 - Hx)))
      }
      return (0, rx.useEffect)((() => {
        !1 === Nx && wx()
      }), [Nx, wx]), (0, ax.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, ax.jsxs)("div", {
          className: "SectionTitle",
          children: [Ix("thumbnail:gameThumbnail"), sx && (0, ax.jsx)("span", {
            className: Xx()("ThumbnailActionMsg", `ThumbnailActionMsg--${sx.type}`),
            children: sx.text
          })]
        }), (0, ax.jsxs)("div", {
          className: "SectionBody",
          children: [Px.length > 0 && (0, ax.jsx)(gx, {
            rejectedThumbnails: Px,
            isAcknowledging: Fx,
            onAcknowledge: async function() {
              ux(!0);
              const xx = await Promise.allSettled(Px.map((xx => {
                let {
                  thumbnail: Hx
                } = xx;
                return dx.b.deleteSchematicThumbnail(jx, vx(Hx))
              })));
              if (!Ax.current) return;
              ux(!1);
              const Hx = xx.filter((xx => "rejected" === xx.status));
              Hx.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Hx), qx({
                text: Ix("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), wx()
            }
          }), (0, ax.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, ax.jsxs)("div", {
              className: Xx()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Qx
              }),
              onClick: () => Cx(null),
              children: [(0, ax.jsx)(Mx.d, {
                game: {
                  schematicId: cx.schematicId,
                  imageBlurhash: cx.imageBlurhash
                }
              }), (0, ax.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Ix("general:default")
              })]
            }), Wx && (0, ax.jsx)(tx.c, {}), fx.map((xx => {
              var Hx;
              const Ox = yx(xx);
              return (0, ax.jsxs)("div", {
                className: Xx()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: xx.approved && Qx === xx.id,
                  ThumbnailGridItemPending: !xx.approved
                }),
                onClick: () => {
                  xx.approved && Cx(xx.id)
                },
                children: [null !== Ox && (0, ax.jsx)("img", {
                  src: Ox,
                  alt: xx.name
                }), (0, ax.jsx)(hx.M, {
                  className: "ThumbnailDeleteButton",
                  onClick: Hx => async function(xx, Hx) {
                    xx.stopPropagation();
                    const Ox = await Kx.NotificationProvider.showCustomPopup({
                        body: xx => (0, ax.jsx)(Vx, {
                          imageUrl: yx(Hx),
                          thumbnailName: Hx.name,
                          onClose: Hx => {
                            Hx && (Ux.current = !0), xx()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: ix
                      }).getResult(),
                      rx = Ux.current;
                    Ux.current = !1, rx && !0 === Ox && (Ax.current && qx({
                      text: Ix("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), dx.b.deleteSchematicThumbnail(jx, vx(Hx)).then((() => {
                      Ax.current && (qx({
                        text: Ix("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Hx.id && lx.current === Hx.id && Cx(null), wx())
                    })).catch((xx => {
                      Ax.current && qx({
                        text: xx.errorMessageForUser ? Ix(xx.errorMessageForUser, xx.errorMessageTranslationParams) : Ix("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Hx, xx),
                  children: (0, ax.jsx)(Dx.e, {
                    name: "trash-can"
                  })
                }), xx.approved && (0, ax.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: xx.name
                }), !xx.approved && (0, ax.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, ax.jsx)(Dx.e, {
                    name: "hourglass-clock"
                  })
                }), !xx.approved && (0, ax.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [xx.name, (0, ax.jsx)("br", {}), Ix("thumbnail:pendingApproval")]
                })]
              }, null !== (Hx = xx.id) && void 0 !== Hx ? Hx : xx.pendingKey)
            })), (0, ax.jsxs)("div", {
              className: Xx()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !ox
              }),
              onClick: () => {
                ox && function(xx) {
                  let {
                    schematicId: Hx,
                    ownedThumbnailCount: Ox,
                    onThumbnailReady: rx,
                    onClose: hx
                  } = xx;
                  Kx.NotificationProvider.showCustomPopup({
                    body: xx => (0, ax.jsx)(Lx, {
                      schematicId: Hx,
                      ownedThumbnailCount: Ox,
                      onClose: xx,
                      onThumbnailReady: rx
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: hx,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: cx.schematicId,
                  ownedThumbnailCount: fx.length,
                  onThumbnailReady: Bx,
                  onClose: ix
                })
              },
              children: [(0, ax.jsx)(Dx.e, {
                name: "plus"
              }), (0, ax.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Ix("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var HH = Ox(2578),
      OH = Ox(6185),
      rH = Ox(6189),
      KH = Ox(6228);

    function hH(xx) {
      let {
        schematicData: Hx,
        setTexturePack: Ox,
        initializeTexturePack: Kx,
        publishFormEnabled: hx
      } = xx;
      const {
        t: cx
      } = (0, Jx.D)(), [tx, Sx] = (0, rx.useState)(null), [Dx, ox] = (0, rx.useState)(null), [ix, Ix] = (0, rx.useState)(!1), jx = (0, Gx.d)(), Nx = hx && !ix, Ax = Hx.customTexturePackKey;

      function fx(xx) {
        var Hx;
        Sx(xx.metaData.id), ox(null !== (Hx = xx.metaData.fromFolderName) && void 0 !== Hx ? Hx : null), (xx.metaData.id !== HH.p.CUSTOM || xx.metaData.fromFolderName) && Ox(xx)
      }
      return (0, rx.useEffect)((() => {
        Ax && (Ix(!0), (0, OH.c)(Ax).then((xx => {
          var Hx;
          jx.current && (xx ? (Sx(xx.metaData.id), ox(null !== (Hx = xx.metaData.fromFolderName) && void 0 !== Hx ? Hx : null), Kx(xx)) : console.error(`No texture pack at ${Ax}`))
        })).catch((xx => {
          console.error("Error fetching texture pack: ", xx)
        })).finally((() => {
          Ix(!1)
        })))
      }), [Ax, Kx, jx]), (0, ax.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, ax.jsx)("div", {
          className: "SectionTitle",
          children: cx("customTexturePack:customTexturePack")
        }), (0, ax.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, ax.jsx)("div", {
            className: Xx()("TexturePack", {
              Selected: null === tx && !ix,
              Disabled: !Nx
            }),
            onClick: () => {
              Nx && (Sx(null), Ox(null), ox(null))
            },
            children: (0, ax.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(HH.p).map((xx => (0, ax.jsx)(rH.h, {
            id: xx,
            isSelected: xx === tx,
            setSelected: fx,
            disabled: !Nx
          }, xx)))]
        }), tx === HH.p.CUSTOM && (0, ax.jsx)(KH.d, {
          folderName: Dx,
          onTexturePackUpdated: fx,
          disabled: !Nx,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var cH = Ox(6266);

    function JH(xx) {
      var Hx;
      let {
        gameCategory: Ox,
        setGameCategory: rx,
        disabled: Kx
      } = xx;
      const cx = null !== (Hx = (0, Ix.db)(Ox)) && void 0 !== Hx ? Hx : "other";
      return (0, ax.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, ax.jsx)(Ax.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Kx,
          children: (0, ax.jsx)(fx.e, {
            options: Ix.V.map((xx => ({
              value: xx,
              label: Ix.U[xx]
            }))),
            value: cx,
            onChange: xx => {
              xx.value !== cx && rx(Ix.R[xx.value][0])
            }
          })
        }), (0, ax.jsx)(Ax.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Kx,
          children: (0, ax.jsx)("div", {
            className: "GameCategoryOptions",
            children: Ix.R[cx].map((xx => (0, ax.jsx)(hx.R, {
              active: xx === Ox,
              onClick: () => {
                rx(xx)
              },
              children: (0, Ix.ab)(xx)
            }, xx)))
          })
        })]
      })
    }
    var tH = Ox(6128);

    function SH(xx) {
      let {
        editor: Hx,
        onClose: Ox
      } = xx;
      const {
        t: rx
      } = (0, Jx.D)(), {
        schematicData: Kx,
        updateSchematicData: hx,
        publishFormEnabled: tx,
        formEnabled: Sx
      } = Hx;
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsxs)(Px, {
          icon: "pen-to-square",
          title: rx("worldBuilder:basicsSection"),
          disabled: !Sx,
          children: [(0, ax.jsx)(zx, {
            label: rx("general:name"),
            caption: rx("worldBuilder:schematicNameTagsHint"),
            children: (0, ax.jsx)(cx.b, {
              className: "SchematicPageName",
              defaultValue: Kx.name,
              onValueChange: xx => hx("name", xx),
              placeholderText: rx("worldBuilder:schematicNamePlaceholder"),
              maxLength: ox.mb
            })
          }), (0, ax.jsx)(zx, {
            label: rx("general:description"),
            children: (0, ax.jsx)(cx.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Kx.description,
              onValueChange: xx => hx("description", xx),
              placeholderText: rx("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: ox.jb
            })
          }), (0, ax.jsx)(JH, {
            gameCategory: Kx.gameCategory,
            setGameCategory: xx => hx("gameCategory", xx),
            disabled: !tx
          }), !0 === Kx.gamePublished && (0, ax.jsx)(xH, {
            schematicData: Kx,
            updateSchematicData: hx,
            publishFormEnabled: tx,
            onClose: function() {
              null === Ox || void 0 === Ox || Ox()
            }
          }), (0, ax.jsx)(tH.f, {})]
        }), (0, ax.jsx)(Yx, {
          schematicData: Kx,
          updateSchematicData: hx,
          publishFormEnabled: tx,
          formEnabled: Sx
        }), !0 === Kx.gamePublished && (0, ax.jsx)(Px, {
          icon: "palette",
          title: rx("worldBuilder:texturePackSection"),
          disabled: !Sx,
          children: (0, ax.jsx)(hH, {
            schematicData: Kx,
            setTexturePack: Hx.setTexturePack,
            initializeTexturePack: Hx.initializeTexturePack,
            publishFormEnabled: tx
          })
        })]
      })
    }

    function DH(xx) {
      let {
        editor: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Jx.D)(), {
        schematicData: rx,
        formEnabled: Kx,
        hasUnsavedChanges: cx,
        publishSuspendedUntil: ox
      } = Hx, ix = (0, sx.k)(), Xx = !0 === rx.gamePublished ? ox : null, Ix = Kx && cx && null === Xx;
      return (0, ax.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Xx && (0, ax.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: ix(Xx)
        }), Kx && cx && null === Xx && (0, ax.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, ax.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Ox("worldBuilder:unsavedChanges")]
        }), (0, ax.jsx)(Sx.e, {
          tooltipInner: (0, ax.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Ox(Kx && !cx ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, ax.jsxs)(hx.g, {
            className: "SaveChangesButton",
            onClick: () => Hx.saveSchematic(rx.gamePublished),
            disabled: !Ix,
            children: [(0, ax.jsxs)("span", {
              className: Kx ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, ax.jsx)(Dx.e, {
                name: "wrench"
              }), " ", Ox("worldBuilder:saveChanges")]
            }), !Kx && (0, ax.jsx)(tx.c, {})]
          })
        })]
      })
    }

    function oH(xx) {
      let {
        schematic: Hx,
        onSchematicUpdate: Ox,
        onClose: Kx,
        inSourceWorld: cx
      } = xx;
      const {
        t: tx
      } = (0, Jx.D)();

      function Sx() {
        null === Kx || void 0 === Kx || Kx()
      }
      const Dx = (0, cH.d)(Hx, {
        onNavigateAway: Sx,
        inSourceWorld: cx
      });
      return (0, rx.useEffect)((() => {
        null === Ox || void 0 === Ox || Ox(Dx.schematicData)
      }), [Dx.schematicData, Ox]), (0, ax.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, ax.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, ax.jsx)(hx.e, {
            onClick: Sx,
            children: tx("worldBuilder:back")
          }), (0, ax.jsx)(Px, {
            icon: "rocket-launch",
            title: tx("worldBuilder:actionsSection"),
            disabled: !Dx.formEnabled,
            children: (0, ax.jsx)(Fx.e, {
              editor: Dx
            })
          }), (0, ax.jsx)(SH, {
            editor: Dx,
            onClose: Sx
          })]
        }), (0, ax.jsx)(DH, {
          editor: Dx
        })]
      })
    }

    function iH(xx) {
      let {
        schematic: Hx,
        onSchematicUpdate: Ox,
        onClose: rx,
        inSourceWorld: hx
      } = xx;
      Kx.NotificationProvider.showCustomPopup({
        body: xx => (0, ax.jsx)(oH, {
          schematic: Hx,
          onSchematicUpdate: Ox,
          onClose: xx,
          inSourceWorld: hx
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: rx,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6126: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Xx
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(1360),
      cx = Ox(1641),
      Jx = Ox(1778),
      tx = Ox(1672),
      Sx = Ox(1636),
      Dx = Ox(6128),
      ox = Ox(6146),
      ix = Ox(1484);

    function Xx(xx) {
      let {
        editor: Hx,
        className: Ox,
        publishRefusal: rx = null
      } = xx;
      const {
        t: Xx
      } = (0, hx.D)(), {
        schematicData: Ix,
        formEnabled: jx,
        publishFormEnabled: Nx,
        publishSuspendedUntil: Ax
      } = Hx, fx = !jx || !Nx, Tx = (0, ox.k)();
      return (0, ix.jsxs)("div", {
        className: Kx()("PublishButtonContainer", Ox),
        children: [Hx.canEditSourceWorld && (0, ix.jsxs)(Jx.g, {
          onClick: Hx.editSourceWorld,
          disabled: fx,
          children: [(0, ix.jsx)(cx.e, {
            name: "edit"
          }), " ", Xx("worldBuilder:editSourceWorld")]
        }), !Ix.gamePublished && (0, ix.jsx)(tx.e, {
          tooltipInner: (0, ix.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== rx && void 0 !== rx ? rx : Xx("worldBuilder:publishAsGameDescription")
          }),
          children: (0, ix.jsxs)(Jx.l, {
            onClick: () => Hx.saveSchematic(!0),
            disabled: fx || null !== rx || null !== Ax,
            children: [(0, ix.jsx)(cx.e, {
              name: "rocket-launch"
            }), " ", Xx("worldBuilder:publishAsGame"), " ", (0, ix.jsx)(cx.e, {
              name: "info-circle"
            })]
          })
        }), !0 === Ix.gamePublished && (0, ix.jsxs)(ix.Fragment, {
          children: [(0, ix.jsx)(tx.e, {
            tooltipInner: (0, ix.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Xx("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, ix.jsxs)(Jx.M, {
              onClick: Hx.unpublishSchematic,
              disabled: fx,
              children: [(0, ix.jsx)(cx.e, {
                name: "rocket-launch"
              }), " ", Xx("worldBuilder:unpublishAsGame"), " ", (0, ix.jsx)(cx.e, {
                name: "info-circle"
              })]
            })
          }), (0, ix.jsxs)(Jx.g, {
            onClick: Hx.playGame,
            disabled: fx,
            children: [(0, ix.jsx)(cx.e, {
              name: "joystick"
            }), " ", Xx("general:playGame")]
          })]
        }), !jx && (0, ix.jsx)(Sx.c, {
          loaderType: "Secondary"
        }), !Ix.gamePublished && null !== Ax && (0, ix.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Tx(Ax)
        }), Hx.askingPublishingPolicy && (0, ix.jsx)(Dx.c, {
          onAnswer: Hx.answerPublishingPolicy
        })]
      })
    }
  },
  6185: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(1373);
    async function Kx(xx) {
      const Hx = await fetch(`${rx.clientSideServerUrls.s3Url}/${xx}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Hx.status || 403 === Hx.status) return null;
      if (!Hx.ok) throw new Error(`Failed to download the texture pack (${Hx.status})`);
      return await Hx.json()
    }
  },
  6146: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => tx,
      k: () => Sx
    });
    var rx = Ox(64),
      Kx = Ox(1824),
      hx = Ox(1360),
      cx = Ox(1289);

    function Jx() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Hx
      } = (0, cx.b)(), [Ox, hx] = (0, rx.useState)((() => ({
        loading: xx && Hx.isLoggedIn(),
        eligibility: null
      })));
      if ((0, rx.useEffect)((() => {
          if (!xx || !Hx.isLoggedIn()) return void hx({
            loading: !1,
            eligibility: null
          });
          let Ox = !1;
          return Kx.b.getCreatorEligibility(Hx).then((xx => {
            Ox || hx({
              loading: !1,
              eligibility: xx
            })
          })).catch((xx => {
            console.warn("Failed to load creator eligibility", xx), Ox || hx({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Ox = !0
          }
        }), [Hx, xx]), null === Ox.eligibility) return Ox;
      const Jx = Date.now(),
        {
          thumbnailUploadWait: tx,
          publishSuspendedUntil: Sx
        } = Ox.eligibility;
      return {
        loading: Ox.loading,
        eligibility: {
          thumbnailUploadWait: null !== tx && tx.until > Jx ? tx : null,
          publishSuspendedUntil: null !== Sx && Sx > Jx ? Sx : null
        }
      }
    }

    function tx() {
      const {
        t: xx,
        selectedLanguage: Hx
      } = (0, hx.D)();
      return (Ox, rx) => xx(Ox, {
        date: (0, hx.f)(Hx.code, Ox, rx, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Sx() {
      const {
        t: xx,
        selectedLanguage: Hx
      } = (0, hx.D)();
      return Ox => {
        const rx = "worldBuilder:publishSuspended";
        return xx(rx, {
          date: (0, hx.f)(Hx.code, rx, Ox, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6266: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Tx
    });
    var rx = Ox(64),
      Kx = Ox(1622),
      hx = Ox(1235),
      cx = Ox(170),
      Jx = Ox(3246),
      tx = Ox(1881),
      Sx = Ox(17),
      Dx = Ox(2318),
      ox = Ox(1824),
      ix = Ox(5676),
      Xx = Ox(1662),
      Ix = Ox(2242),
      jx = Ox(1289),
      Nx = Ox(1844),
      Ax = Ox(6146);

    function fx(xx, Hx) {
      return {
        schematicId: xx.schematicId,
        name: xx.name,
        description: xx.description,
        gamePublished: Hx,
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

    function Tx(xx) {
      var Hx, Ox;
      let {
        onNavigateAway: Tx,
        inSourceWorld: ax = !1,
        canManage: Px = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: zx
      } = (0, jx.b)(), Wx = (0, Nx.useNavigatePreserveSearch)(), [Yx, Fx] = (0, rx.useState)({
        ...xx
      }), [ux, dx] = (0, rx.useState)("Enter"), [Gx, bx] = (0, rx.useState)(void 0), [Mx, Qx] = (0, rx.useState)(!1), mx = (0, rx.useRef)(fx(xx, xx.gamePublished)), sx = (0, rx.useRef)(void 0), nx = "Enter" === ux, lx = null !== (Hx = null === (Ox = (0, Ax.e)(Px).eligibility) || void 0 === Ox ? void 0 : Ox.publishSuspendedUntil) && void 0 !== Hx ? Hx : null, ex = zx.playerHasRank("developer") || zx.playerHasRank("admin") || "Enter" === ux && !1 !== Yx.schematicContainsSpawnBlock, px = void 0 !== Gx && Gx !== sx.current || JSON.stringify(fx(Yx, Yx.gamePublished)) !== JSON.stringify(mx.current);

      function Ex(xx, Hx) {
        Fx((Ox => ({
          ...Ox,
          [xx]: Hx
        })))
      }
      const Rx = (0, rx.useCallback)((xx => {
        sx.current = xx, bx(xx)
      }), []);

      function Ux() {
        return (0, tx.t)((0, hx.y)(Yx.schematicId), Yx)
      }

      function qx(xx, Hx) {
        dx("Loading");
        const Ox = fx(Yx, xx),
          rx = Gx !== sx.current ? Gx : void 0;
        ox.b.updateSchematic(zx, Ox, rx, Hx).then((Hx => {
          let {
            customTexturePackKey: rx
          } = Hx;
          dx("Success"), Ex("customTexturePackKey", rx), mx.current = Ox, sx.current = void 0, bx(void 0), !xx || Yx.gamePublished || Tx || Ix.g.showGamePublished(Yx.name, Ux()), setTimeout((() => {
            Ex("gamePublished", xx), dx("Enter")
          }), 1e3)
        })).catch((xx => {
          if (xx instanceof cx.c && xx.errorMessageForUser === Jx.O && void 0 === Hx) return dx("Enter"), void Qx(!0);
          var Ox;
          (console.error("Failed to save schematic:", xx), dx("Error"), xx instanceof cx.c && xx.errorMessageForUser) && Xx.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: xx.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Ox = xx.errorMessageTranslationParams) && void 0 !== Ox ? Ox : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            dx("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Yx,
        updateSchematicData: Ex,
        setTexturePack: bx,
        initializeTexturePack: Rx,
        updateState: ux,
        formEnabled: nx,
        publishFormEnabled: ex,
        hasUnsavedChanges: px,
        publishSuspendedUntil: lx,
        canEditSourceWorld: !ax,
        saveSchematic: qx,
        unpublishSchematic: function() {
          Xx.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((xx => {
            !0 === xx && qx(!1)
          }))
        },
        askingPublishingPolicy: Mx,
        answerPublishingPolicy: function(xx) {
          Qx(!1), xx && qx(!0, Jx.S)
        },
        editSourceWorld: function() {
          dx("Loading"), ix.d.getSourceWorld(Yx.schematicId).then((xx => {
            Dx.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Sx.j)("other"), Wx((0, Kx.d)("classic", xx)), null === Tx || void 0 === Tx || Tx()
          })).catch((xx => {
            console.error("Failed to get source world:", xx), dx("Error"), setTimeout((() => {
              dx("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Dx.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Wx(Ux()), null === Tx || void 0 === Tx || Tx()
        }
      }
    }
  },
  6115: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);