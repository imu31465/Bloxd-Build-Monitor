export const id = 142;
export const ids = [142];
export const modules = {
  7561: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp,
      i: () => lp,
      j: () => jp
    });
    var Zp = gp(1607),
      Tp = (gp(7569), gp(1521)),
      zp = gp(1396),
      Op = gp.n(zp),
      Dp = gp(1847),
      ap = (gp(64), gp(6499)),
      Bp = gp(1875),
      Ip = gp(1620);

    function lp(pp) {
      let {
        children: op,
        label: gp,
        className: zp,
        circleInfoText: ap,
        disabled: lp,
        onLabelClick: bp
      } = pp;
      const {
        t: jp
      } = (0, Tp.D)(), qp = (0, Ip.jsxs)(Zp.b, {
        level: 2,
        surface: "panel",
        className: Op()("Label", {
          ClickableLabel: void 0 !== bp
        }),
        onClick: bp,
        children: [jp(gp), ap && (0, Ip.jsx)(Bp.e, {
          name: "circle-info"
        })]
      });
      return (0, Ip.jsxs)("div", {
        className: Op()("LabeledInput", {
          [zp]: zp,
          DisabledLabelInput: lp
        }),
        children: [ap && (0, Ip.jsx)(Dp.d, {
          tooltipInner: (0, Ip.jsx)("div", {
            className: "LabeledInputTooltip",
            children: jp(ap)
          }),
          children: qp
        }), !ap && qp, op]
      })
    }

    function bp(pp) {
      let {
        checked: op,
        setChecked: gp,
        disabled: Tp = !1
      } = pp;
      return (0, Ip.jsx)(Zp.b, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Tp || void 0,
        onClick: pp => {
          Tp || gp(!op)
        },
        children: (0, Ip.jsx)(ap.d, {
          checked: op,
          onChange: pp => {
            gp(pp.target.checked)
          },
          disabled: Tp
        })
      })
    }

    function jp(pp) {
      let {
        checked: op,
        setChecked: gp,
        disabled: Zp
      } = pp;
      return (0, Ip.jsx)("div", {
        className: Op()("SwitchContainer", {
          SwitchContainerDisabled: Zp
        }),
        onClick: () => {
          Zp || gp(!op)
        },
        children: (0, Ip.jsx)(ap.d, {
          checked: op,
          onChange: pp => {
            gp(pp.target.checked)
          },
          disabled: !!Zp
        })
      })
    }
  },
  7574: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(6752),
      Op = gp(1521),
      Dp = gp(1607),
      ap = gp(1620);
    const Bp = [...zp.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Ip(pp) {
      const {
        disabled: op,
        hideWrapper: gp
      } = pp, {
        t: Zp
      } = (0, Op.D)(), Tp = (pp.advancedMode ? Bp.map((op => [op, pp.callbacks[op]])) : zp.i.map((op => [op, pp.callbacks[op]]))).map((pp => {
        let [gp, Zp] = pp;
        return (0, ap.jsx)(lp, {
          plugin: gp,
          callbacks: Zp,
          disabled: op
        }, gp)
      }));
      return gp ? (0, ap.jsx)("div", {
        className: "PluginsGrid",
        children: Tp
      }) : (0, ap.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, ap.jsx)("div", {
          className: "SectionTitle",
          children: Zp("worldBuilder:pluginsSection")
        }), (0, ap.jsx)(Dp.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Tp
        })]
      })
    }

    function lp(pp) {
      let {
        plugin: op,
        callbacks: {
          isEnabled: gp,
          dF: Zp
        },
        disabled: zp
      } = pp;
      const {
        t: Bp
      } = (0, Op.D)(), Ip = gp();
      return (0, ap.jsxs)(Dp.b, {
        level: 2,
        className: Tp()("PluginCard", {
          PluginCardEnabled: Ip,
          PluginCardDisabledForm: zp
        }),
        "data-pad-focusable": !0,
        "aria-disabled": zp || void 0,
        onClick: () => {
          zp || Zp(!Ip)
        },
        children: [(0, ap.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, ap.jsx)("img", {
            src: `/textures/games/classic/customGames/${op}.png`,
            alt: op
          })
        }), (0, ap.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, ap.jsx)("div", {
            className: "PluginCardTitle",
            children: Bp(bp[op])
          }), (0, ap.jsx)("div", {
            className: "PluginCardDescription",
            children: Bp(jp[op])
          })]
        }), (0, ap.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Bp(Ip ? "general:on" : "general:off")
        })]
      })
    }
    const bp = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      jp = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7585: (pp, op, gp) => {
    gp.d(op, {
      d: () => Bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1521),
      Op = gp(1875),
      Dp = gp(1620);

    function ap(pp) {
      let {
        textKey: op,
        allowed: gp
      } = pp;
      const {
        t: Zp
      } = (0, zp.D)();
      return (0, Dp.jsxs)("li", {
        className: Tp()("PolicyListItem", gp ? "Allowed" : "NotAllowed"),
        children: [(0, Dp.jsx)(Op.e, {
          name: gp ? "check" : "x"
        }), (0, Dp.jsx)("span", {
          children: Zp(op)
        })]
      })
    }

    function Bp(pp) {
      let {
        allowed: op,
        notAllowed: gp
      } = pp;
      return (0, Dp.jsxs)("ul", {
        className: "PolicyList",
        children: [op.map((pp => (0, Dp.jsx)(ap, {
          textKey: pp,
          allowed: !0
        }, pp))), gp.map((pp => (0, Dp.jsx)(ap, {
          textKey: pp,
          allowed: !1
        }, pp)))]
      })
    }
  },
  7579: (pp, op, gp) => {
    gp.d(op, {
      c: () => Vp,
      f: () => vp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(79),
      Dp = gp(3957),
      ap = gp(1521),
      Bp = gp(7561),
      Ip = gp(1875),
      lp = gp(1844),
      bp = gp(1954),
      jp = gp(6706),
      qp = gp(7585),
      Cp = gp(1620);

    function ip(pp) {
      return (0, Op.createPortal)((0, Cp.jsx)(lp.c, {
        ...pp
      }), document.body)
    }
    const Up = Dp.C.map((pp => `worldBuilder:publishingPolicy_${pp}`)),
      rp = Object.keys(Dp.G).map((pp => `worldBuilder:publishingPolicy_${pp}`));

    function dp(pp) {
      let {
        onScrolledToEnd: op
      } = pp;
      const gp = (0, Zp.useRef)(null),
        {
          after: Tp
        } = (0, jp.e)(gp, "y");
      return (0, Zp.useEffect)((() => {
        Tp || null === op || void 0 === op || op()
      }), [Tp, op]), (0, Cp.jsx)("div", {
        ref: gp,
        className: zp()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: Tp
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, Cp.jsx)(qp.d, {
          allowed: Up,
          notAllowed: rp
        })
      })
    }

    function Vp(pp) {
      let {
        onAnswer: op
      } = pp;
      const [gp, Tp] = (0, Zp.useState)(!1), [zp, Op] = (0, Zp.useState)(!1), Dp = (0, Zp.useCallback)((() => {
        Op(!0)
      }), []);
      return (0, Cp.jsx)(ip, {
        close: () => {
          op(!1)
        },
        disableExitButton: !0,
        body: (0, Cp.jsxs)(lp.i, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !gp,
            onClick: () => {
              op(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              op(!1)
            }
          },
          children: [(0, Cp.jsx)(dp, {
            onScrolledToEnd: Dp
          }), (0, Cp.jsx)(Bp.i, {
            className: "PublishingPolicyAgree",
            label: zp ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !zp,
            onLabelClick: () => {
              Tp(!gp)
            },
            children: (0, Cp.jsx)(Bp.e, {
              checked: gp,
              setChecked: Tp,
              disabled: !zp
            })
          })]
        })
      })
    }

    function vp() {
      const {
        t: pp
      } = (0, ap.D)(), [op, gp] = (0, Zp.useState)(!1);
      return (0, Cp.jsxs)(Cp.Fragment, {
        children: [(0, Cp.jsxs)(bp.Y, {
          className: "PublishingPolicyLink",
          onClick: () => {
            gp(!0)
          },
          children: [(0, Cp.jsx)(Ip.e, {
            name: "shield-halved"
          }), " ", pp("worldBuilder:publishingPolicy")]
        }), op && (0, Cp.jsx)(ip, {
          close: () => {
            gp(!1)
          },
          body: (0, Cp.jsx)(lp.i, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, Cp.jsx)(dp, {})
          })
        })]
      })
    }
  },
  7556: (pp, op, gp) => {
    gp.d(op, {
      l: () => Ao,
      e: () => Fo,
      i: () => Ro,
      n: () => yo
    });
    var Zp = gp(64),
      Tp = gp(1840),
      zp = gp(1954),
      Op = gp(2279),
      Dp = gp(1521),
      ap = gp(1962),
      Bp = gp(1847),
      Ip = gp(1875),
      lp = gp(421),
      bp = gp(1396),
      jp = gp.n(bp),
      qp = gp(432),
      Cp = gp(6752),
      ip = gp(812),
      Up = gp(7561),
      rp = gp(5319),
      dp = gp(7574),
      Vp = gp(1607),
      vp = gp(1620);

    function Sp(pp) {
      let {
        icon: op,
        title: gp,
        disabled: Zp,
        children: Tp
      } = pp;
      return (0, vp.jsxs)(Vp.b, {
        level: 3,
        surface: "control",
        className: jp()("ManageCard", {
          ManageCardDisabled: Zp
        }),
        children: [(0, vp.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, vp.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, vp.jsx)(Ip.e, {
              name: op
            })
          }), (0, vp.jsx)("div", {
            children: (0, vp.jsx)("h2", {
              className: "ManageCardTitle",
              children: gp
            })
          })]
        }), (0, vp.jsxs)("div", {
          className: "ManageCardBody",
          children: [Tp, Zp && (0, vp.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Rp(pp) {
      let {
        label: op,
        caption: gp,
        children: Zp
      } = pp;
      return (0, vp.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, vp.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: op
        }), Zp, gp && (0, vp.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: gp
        })]
      })
    }

    function Fp(pp) {
      let {
        label: op,
        caption: gp,
        disabled: Zp,
        children: Tp
      } = pp;
      return (0, vp.jsxs)("div", {
        className: jp()("ManageField", {
          ManageFieldDisabled: Zp
        }),
        children: [(0, vp.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, vp.jsx)("div", {
            className: "ManageFieldLabel",
            children: op
          }), (0, vp.jsx)("div", {
            className: "ManageFieldCaption",
            children: gp
          })]
        }), (0, vp.jsx)("div", {
          className: "ManageFieldControl",
          children: Tp
        })]
      })
    }

    function Ap(pp) {
      var op, gp;
      let {
        schematicData: Zp,
        updateSchematicData: Tp,
        publishFormEnabled: zp,
        formEnabled: Op
      } = pp;
      const {
        t: ap
      } = (0, Dp.D)(), Bp = !zp, Ip = {
        tpRequests: {
          isEnabled: () => !Zp.disableTpRequests,
          dF: pp => Tp("disableTpRequests", !pp)
        },
        spawnProtection: {
          isEnabled: () => !Zp.disableSpawnProtection,
          dF: pp => Tp("disableSpawnProtection", !pp)
        },
        spawnReset: {
          isEnabled: () => !!Zp.enableSpawnReset,
          dF: pp => Tp("enableSpawnReset", pp)
        },
        smpMarketplace: {
          isEnabled: () => !!Zp.enableSmpMarketplace,
          dF: pp => Tp("enableSmpMarketplace", pp)
        },
        survivalGuns: {
          isEnabled: () => !!Zp.enableSurvivalGuns,
          dF: pp => Tp("enableSurvivalGuns", pp)
        },
        fallDamage: {
          isEnabled: () => !Zp.disableFallDamage,
          dF: pp => Tp("disableFallDamage", !pp)
        },
        dayNight: {
          isEnabled: () => !!Zp.enableDayNight,
          dF: pp => Tp("enableDayNight", pp)
        }
      };
      return (0, vp.jsxs)(vp.Fragment, {
        children: [!1 === Zp.schematicContainsSpawnBlock && (0, vp.jsx)("div", {
          className: "ManageWarningBanner",
          children: ap("worldBuilder:mustContainSpawnBlock")
        }), (0, vp.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, vp.jsxs)(Sp, {
            icon: "globe",
            title: ap("worldBuilder:worldRulesSection"),
            disabled: !Op,
            children: [(0, vp.jsx)(Fp, {
              label: ap("classic:defaultGamemode"),
              caption: ap("classic:defaultGamemodeDescription"),
              disabled: Bp,
              children: (0, vp.jsx)(rp.d, {
                controlClassName: "ManageDropdown",
                options: Cp.C.map((pp => ({
                  value: pp,
                  label: qp.y[pp]
                }))),
                value: Zp.defaultGamemode,
                onChange: pp => Tp("defaultGamemode", pp.value)
              })
            }), (0, vp.jsx)(Fp, {
              label: ap("classic:voidDeathHeight"),
              caption: ap("classic:voidDeathHeightDescription"),
              disabled: Bp,
              children: (0, vp.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, vp.jsx)("input", {
                  type: "number",
                  max: ip.B,
                  value: null !== (op = Zp.voidDeathHeight) && void 0 !== op ? op : "",
                  onChange: pp => {
                    const op = parseInt(pp.target.value);
                    Tp("voidDeathHeight", op)
                  }
                }), (0, vp.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: ap("worldBuilder:blocksUnit")
                })]
              })
            }), (0, vp.jsx)(Fp, {
              label: ap("classic:worldBorder"),
              caption: ap("classic:worldBorderDescription"),
              disabled: Bp,
              children: (0, vp.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, vp.jsx)("input", {
                  type: "number",
                  min: ip.L,
                  max: ip.F,
                  placeholder: ap("worldBuilder:noWorldBorderLimit"),
                  value: null !== (gp = Zp.worldBorder) && void 0 !== gp ? gp : "",
                  onChange: pp => {
                    const op = parseInt(pp.target.value);
                    Tp("worldBorder", isNaN(op) ? null : op)
                  }
                }), (0, vp.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: ap("worldBuilder:blocksUnit")
                })]
              })
            }), (0, vp.jsx)(Fp, {
              label: ap("classic:disableMobs"),
              caption: ap("classic:disableMobsDescription"),
              disabled: Bp,
              children: (0, vp.jsx)(Up.j, {
                checked: Zp.disableMobs,
                setChecked: pp => Tp("disableMobs", pp),
                disabled: Bp
              })
            })]
          }), (0, vp.jsxs)(Sp, {
            icon: "user-group",
            title: ap("worldBuilder:playerAndLobbySection"),
            disabled: !Op,
            children: [(0, vp.jsx)(Fp, {
              label: ap("classic:disableKeepInventory"),
              caption: ap("classic:disableKeepInventoryDescription"),
              disabled: Bp,
              children: (0, vp.jsx)(Up.j, {
                checked: Zp.disableKeepInventory,
                setChecked: pp => Tp("disableKeepInventory", pp),
                disabled: Bp
              })
            }), (0, vp.jsx)(Fp, {
              label: ap("classic:persistInventory"),
              caption: ap("classic:persistInventoryDescription"),
              disabled: Bp,
              children: (0, vp.jsx)(rp.d, {
                controlClassName: "ManageDropdown",
                options: Cp.m.map((pp => ({
                  value: pp,
                  label: qp.k[pp]
                }))),
                value: Zp.persistInventory,
                onChange: pp => Tp("persistInventory", pp.value)
              })
            }), (0, vp.jsx)(Fp, {
              label: ap("classic:persistWorld"),
              caption: ap("classic:persistWorldDescription"),
              disabled: Bp,
              children: (0, vp.jsx)(Up.j, {
                checked: Zp.persistWorld,
                setChecked: pp => Tp("persistWorld", pp),
                disabled: Bp
              })
            }), (0, vp.jsx)(Fp, {
              label: ap("classic:disableLobbySpawn"),
              caption: ap("classic:disableLobbySpawnDescription"),
              disabled: Bp,
              children: (0, vp.jsx)(Up.j, {
                checked: Zp.disableLobbySpawn,
                setChecked: pp => Tp("disableLobbySpawn", pp),
                disabled: Bp
              })
            }), (0, vp.jsx)(Fp, {
              label: ap("classic:hideLobbyCode"),
              caption: ap("classic:hideLobbyCodeDescription"),
              disabled: Bp,
              children: (0, vp.jsx)(Up.j, {
                checked: Zp.hideLobbyCode,
                setChecked: pp => Tp("hideLobbyCode", pp),
                disabled: Bp
              })
            })]
          })]
        }), (0, vp.jsx)(Sp, {
          icon: "layer-group",
          title: ap("worldBuilder:pluginsSection"),
          disabled: !Op,
          children: (0, vp.jsx)(dp.c, {
            callbacks: Ip,
            disabled: Bp,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var yp = gp(7577),
      sp = gp(2096),
      Jp = gp(2011),
      Lp = gp(2958),
      kp = gp(1437),
      Mp = gp(7537),
      np = gp(7593),
      Xp = gp(6499),
      mp = gp(1958),
      Wp = gp(7590),
      cp = gp(7585),
      Gp = gp(1655),
      wp = gp(2397),
      Pp = gp(762),
      Hp = gp(2216);
    const Yp = 2048,
      xp = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      Qp = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class Ep extends Error {}
    class hp extends Error {}
    class tp extends Error {}
    const ep = 50,
      fp = .3;

    function Kp(pp, op) {
      const gp = document.createElement("canvas"),
        {
          width: Zp,
          height: Tp
        } = function(pp, op) {
          const gp = Math.min(1, Yp / Math.max(pp, op));
          return {
            width: Math.max(1, Math.round(pp * gp)),
            height: Math.max(1, Math.round(op * gp))
          }
        }(pp.naturalWidth, pp.naturalHeight);
      gp.width = Zp, gp.height = Tp;
      const zp = gp.getContext("2d");
      if (!zp) throw new Error(`No 2d context for a ${Zp}x${Tp} canvas`);
      zp.imageSmoothingQuality = "high", zp.drawImage(pp, 0, 0, Zp, Tp);
      let Op = .92,
        Dp = gp.toDataURL("image/jpeg", Op);
      for (; .75 * Dp.length > op && Op > .05;) Op -= .05, Dp = gp.toDataURL("image/jpeg", Op);
      if (!Dp.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${Zp}x${Tp} canvas`);
      return {
        dataUrl: Dp,
        finalQuality: Op
      }
    }
    async function Np(pp) {
      const op = await
      function(pp) {
        return new Promise(((op, gp) => {
          const Zp = new FileReader;
          Zp.onload = () => op(Zp.result), Zp.onerror = () => {
            var pp;
            return gp(null !== (pp = Zp.error) && void 0 !== pp ? pp : new Error("Couldn't read the file"))
          }, Zp.readAsDataURL(pp)
        }))
      }(pp), gp = await
      function(pp) {
        return new Promise(((op, gp) => {
          const Zp = new Image;
          Zp.onload = () => op(Zp), Zp.onerror = () => gp(new tp("Failed to load image")), Zp.src = pp
        }))
      }(op);
      if (0 === gp.naturalWidth || 0 === gp.naturalHeight) throw new tp(`Image has no size (${gp.naturalWidth}x${gp.naturalHeight})`);
      if (gp.naturalHeight > gp.naturalWidth) throw new Ep;
      const Zp = 1024 * ep,
        {
          dataUrl: Tp,
          finalQuality: zp
        } = Kp(gp, Zp);
      if (Math.ceil(.75 * Tp.length) > Zp) throw new hp;
      return {
        base64Jpg: Tp,
        heavilyCompressed: zp < fp
      }
    }

    function po(pp) {
      var op;
      let {
        schematicId: gp,
        hasReadUploadPolicy: Tp,
        onPolicyValidationError: ap,
        onThumbnailReady: Bp
      } = pp;
      const {
        t: bp
      } = (0, Dp.D)(), [qp, Cp] = (0, Zp.useState)(null), [ip, Up] = (0, Zp.useState)(""), [rp, dp] = (0, Zp.useState)(""), [Vp, Sp] = (0, Zp.useState)(!0), [Rp, Fp] = (0, Zp.useState)(!1), Ap = (0, Zp.useRef)(!1), [yp, sp] = (0, Zp.useState)(null), [Jp, Lp] = (0, Zp.useState)(!1), [kp, Mp] = (0, Zp.useState)(!1), mp = (0, Zp.useRef)(0), Wp = pp => (sp(null), Lp(!1), Cp(null), Up(pp), ++mp.current), {
        getRootProps: cp,
        getInputProps: Gp,
        isDragActive: Yp
      } = (0, np.d)({
        accept: {
          "image/*": xp
        },
        multiple: !1,
        onDropRejected: pp => {
          pp.some((pp => pp.errors.some((pp => "file-invalid-type" === pp.code)))) && (Wp(""), sp(bp("feedback:fileTypeImages")))
        },
        onDrop: async pp => {
          if (0 === pp.length) return;
          const op = pp[0],
            gp = Wp(op.name);
          try {
            const pp = await Np(op);
            if (gp !== mp.current) return;
            Cp(pp), Lp(pp.heavilyCompressed)
          } catch (Zp) {
            if (gp !== mp.current) return;
            const pp = function(pp, op) {
              if (pp instanceof Ep) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (pp instanceof hp) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (pp instanceof tp) {
                const pp = op.name.toLowerCase();
                return Qp.has(op.type) || xp.some((op => pp.endsWith(op))) ? {
                  key: "thumbnail:failedToUploadImage",
                  reportCode: "thumbnail_decode"
                } : {
                  key: "feedback:fileTypeImages",
                  reportCode: "thumbnail_decode_type"
                }
              }
              return {
                key: "thumbnail:failedToUploadImage",
                reportCode: "thumbnail_process"
              }
            }(Zp, op);
            null !== pp.reportCode && (0, wp.reportClientError)("uncaught", Zp, pp.reportCode), sp(bp(pp.key, pp.params))
          }
        },
        useFsAccessApi: !1
      }), ep = ip.length <= 30 ? ip : `${ip.slice(0,27)}...`, fp = null !== (op = null === qp || void 0 === qp ? void 0 : qp.base64Jpg) && void 0 !== op ? op : null, Kp = rp.trim(), po = Kp.length >= lp.g && Kp.length <= lp.d, oo = kp && !qp && !yp, go = kp && !po;
      return (0, vp.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, vp.jsxs)("div", {
          ...cp({
            className: jp()("ThumbnailUploadDropzone", {
              ActiveDrag: Yp,
              ValidationError: oo
            })
          }),
          children: [(0, vp.jsx)("input", {
            ...Gp()
          }), !Yp && fp ? (0, vp.jsxs)(vp.Fragment, {
            children: [(0, vp.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, vp.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, vp.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, vp.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, vp.jsx)("img", {
                    src: fp,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, vp.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, vp.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, vp.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, vp.jsx)("img", {
                    src: fp,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, vp.jsxs)("div", {
              children: [(0, vp.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: ep
              }), (0, vp.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: bp("thumbnail:preview")
              })]
            })]
          }) : (0, vp.jsxs)(vp.Fragment, {
            children: [(0, vp.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, vp.jsx)(Ip.e, {
                name: "image"
              })
            }), (0, vp.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: bp("thumbnail:dragImageHere")
            })]
          })]
        }), oo && (0, vp.jsx)("div", {
          className: "ThumbnailUploadError",
          children: bp("thumbnail:imageRequired")
        }), (0, vp.jsx)(Op.b, {
          className: jp()("ThumbnailUploadNameInput", {
            ValidationError: go
          }),
          placeholderText: bp("thumbnail:thumbnailName"),
          defaultValue: rp,
          onValueChange: pp => {
            dp(pp)
          },
          maxLength: lp.d
        }), go && (0, vp.jsx)("div", {
          className: "ThumbnailUploadError",
          children: bp("thumbnail:nameRequired", {
            min: lp.g,
            max: lp.d
          })
        }), (0, vp.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, vp.jsx)(Xp.d, {
            checked: Vp,
            onChange: pp => {
              Sp(pp.target.checked)
            }
          }), bp("thumbnail:setAsThumbnailOnceApproved")]
        }), Jp && (0, vp.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: bp("thumbnail:heavyCompressionWarning")
        }), yp && (0, vp.jsx)("div", {
          className: "ThumbnailUploadError",
          children: yp
        }), (0, vp.jsx)(zp.m, {
          disabled: Rp,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (Mp(!0), !Ap.current && qp && po && Tp) {
              Ap.current = !0, Fp(!0), sp(null);
              try {
                await Bp(qp.base64Jpg, Kp, Vp ? gp : null)
              } catch (pp) {
                const op = function(pp) {
                  var op;
                  if (pp instanceof Pp.b && pp.errorMessageForUser) return {
                    key: pp.errorMessageForUser,
                    params: null !== (op = pp.errorMessageTranslationParams) && void 0 !== op ? op : void 0,
                    reportCode: null
                  };
                  const gp = `thumbnail_upload_${(0,Hp.i)(pp)}`;
                  return pp instanceof Pp.b && 429 === pp.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: gp
                  } : (0, Hp.e)(pp) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: gp
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: gp
                  }
                }(pp);
                null !== op.reportCode && (0, wp.reportClientError)("uncaught", pp, op.reportCode), sp(bp(op.key, op.params))
              } finally {
                Ap.current = !1, Fp(!1)
              }
            } else Tp || ap()
          },
          children: bp(Rp ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const oo = 2e3;

    function go(pp) {
      let {
        schematicId: op,
        ownedThumbnailCount: gp,
        onClose: Tp,
        onThumbnailReady: zp
      } = pp;
      const {
        t: Op
      } = (0, Dp.D)(), {
        userContext: Bp
      } = (0, kp.d)(), [bp, qp] = (0, Zp.useState)(!1), [Cp, ip] = (0, Zp.useState)(!1), [Up, rp] = (0, Zp.useState)(!1), dp = (0, Zp.useRef)(), {
        loading: Vp,
        eligibility: Sp
      } = (0, Wp.e)(), Rp = (0, Wp.f)();
      (0, Zp.useEffect)((() => () => {
        clearTimeout(dp.current)
      }), []);
      const Fp = [];
      Bp.isLoggedIn() || Fp.push(Op("thumbnail:mustBeLoggedInToUpload")), gp >= lp.M && Fp.push(Op("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: lp.M
      }));
      const Ap = null === Sp || void 0 === Sp ? void 0 : Sp.thumbnailUploadWait;
      if (Ap && Fp.push(Rp("accountAge" === Ap.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Ap.until)), !bp && Fp.length > 0) return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)(Gp.b, {
          role: "heading",
          "aria-level": 1,
          children: Op("thumbnail:cannotUploadThumbnail")
        }), (0, vp.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: Fp.map((pp => (0, vp.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, vp.jsx)(Ip.e, {
              name: "triangle-exclamation"
            }), (0, vp.jsx)("span", {
              children: pp
            })]
          }, pp)))
        })]
      });
      if (Vp) return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)(Gp.b, {
          role: "heading",
          "aria-level": 1,
          children: Op("thumbnail:uploadThumbnail")
        }), (0, vp.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, vp.jsx)(ap.d, {})
        })]
      });
      return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)(Gp.b, {
          role: "heading",
          "aria-level": 1,
          children: Op("thumbnail:uploadThumbnail")
        }), (0, vp.jsxs)("div", {
          className: jp()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: bp
          }),
          children: [bp && (0, vp.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, vp.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, vp.jsx)(Ip.e, {
                name: "check"
              }), (0, vp.jsx)(mp.d, {})]
            }), (0, vp.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: Op("thumbnail:thumbnailUploaded")
            })]
          }), (0, vp.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, vp.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, vp.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: Op("thumbnail:chooseImage", {
                  maxSizeKb: ep
                })
              }), (0, vp.jsx)(po, {
                schematicId: op,
                hasReadUploadPolicy: Cp,
                onPolicyValidationError: () => {
                  rp(!0)
                },
                onThumbnailReady: async (pp, op, gp) => {
                  await zp(pp, op, gp), qp(!0), dp.current = setTimeout(Tp, oo)
                }
              })]
            }), (0, vp.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, vp.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: Op("thumbnail:uploadPolicy")
              }), (0, vp.jsx)(cp.d, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, vp.jsxs)("label", {
                className: jp()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: Up && !Cp
                }),
                children: [(0, vp.jsx)(Xp.d, {
                  checked: Cp,
                  onChange: pp => {
                    ip(pp.target.checked)
                  }
                }), Op("thumbnail:agreeToUploadPolicy")]
              }), Up && !Cp && (0, vp.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: Op("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }

    function Zo(pp) {
      let {
        imageUrl: op,
        thumbnailName: gp,
        onClose: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Dp.D)();
      return (0, vp.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, vp.jsx)(Gp.b, {
          children: Tp("thumbnail:deleteThumbnail")
        }), (0, vp.jsxs)(Vp.b, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== op && (0, vp.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: op,
            alt: gp
          }), (0, vp.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: gp
          })]
        }), (0, vp.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Tp("thumbnail:deleteThumbnailConfirmation")
        }), (0, vp.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, vp.jsxs)(zp.T, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Zp(!0),
            children: [(0, vp.jsx)(Ip.e, {
              name: "trash-can"
            }), " ", Tp("general:delete")]
          }), (0, vp.jsx)(zp.f, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Zp(!1),
            children: Tp("general:cancel")
          })]
        })]
      })
    }
    var To = gp(133);
    const zo = ["thumbnail:policyFollowGuidelines"],
      Oo = {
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
          policyRows: zo,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: zo,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: zo,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Do(pp) {
      let {
        rejectedThumbnails: op,
        isAcknowledging: gp,
        onAcknowledge: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Dp.D)();
      return (0, vp.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, vp.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Tp("thumbnail:rejectedByModerators")
        }), op.map((pp => (0, vp.jsx)(ao, {
          rejected: pp
        }, pp.thumbnail.id))), (0, vp.jsx)(zp.m, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Zp,
          disabled: gp,
          children: gp ? (0, vp.jsx)(ap.d, {}) : Tp("thumbnail:gotIt")
        })]
      })
    }

    function ao(pp) {
      var op;
      let {
        rejected: {
          thumbnail: gp,
          rejection: Zp
        }
      } = pp;
      const {
        t: Tp
      } = (0, Dp.D)(), zp = null !== (op = (0, To.b)(Oo, Zp.policyId)) && void 0 !== op ? op : Oo["custom-game-bad-thumbnail"], Op = new Date(Zp.at).toLocaleDateString();
      return (0, vp.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, vp.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== gp.preview && (0, vp.jsx)("img", {
            src: gp.preview,
            alt: gp.name
          }), null === gp.preview && (0, vp.jsx)(Ip.e, {
            name: "image-slash"
          })]
        }), (0, vp.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, vp.jsx)("div", {
            className: "RejectedThumbnailName",
            children: gp.name
          }), (0, vp.jsx)("div", {
            children: null !== Zp.gameName ? Tp("thumbnail:rejectedGameAndDate", {
              game: Zp.gameName,
              date: Op
            }) : Op
          }), null !== Zp.reason && (0, vp.jsx)("div", {
            children: Tp("creatorModeration:moderatorNote", {
              reason: Zp.reason
            })
          }), zp.policyRows.length > 0 && (0, vp.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: zp.policyRows.map((pp => (0, vp.jsxs)("li", {
              children: [(0, vp.jsx)(Ip.e, {
                name: "x"
              }), (0, vp.jsx)("span", {
                children: Tp(pp)
              })]
            }, pp)))
          }), (0, vp.jsxs)("div", {
            children: [null !== zp.example && null === Zp.reason && `${Tp(zp.example)} `, Tp(zp.fix)]
          })]
        })]
      })
    }
    var Bo = gp(1531);

    function Io(pp) {
      return null !== pp.preview ? pp.preview : pp.approved ? `${Bo.clientSideServerUrls.s3Url}/${(0,sp.e)(pp.id)}` : null
    }

    function bo(pp) {
      return null !== pp.pendingKey ? {
        pendingKey: pp.pendingKey
      } : {
        thumbnailId: pp.id
      }
    }

    function jo(pp) {
      var op, gp;
      let {
        schematicData: Op,
        updateSchematicData: Bp,
        publishFormEnabled: lp,
        onClose: bp
      } = pp;
      const {
        t: qp
      } = (0, Dp.D)(), {
        userContext: Cp,
        isUserContextUpdating: ip
      } = (0, kp.d)(), Up = (0, Lp.d)(), [rp, dp] = (0, Zp.useState)([]), [Sp, Rp] = (0, Zp.useState)([]), [Fp, Ap] = (0, Zp.useState)(!0), [yp, sp] = (0, Zp.useState)(!1), [np, Xp] = (0, Zp.useState)(null !== (op = Op.customThumbnailId) && void 0 !== op ? op : null), [mp, Wp] = (0, Zp.useState)(null), cp = (0, Zp.useRef)(null !== (gp = Op.customThumbnailId) && void 0 !== gp ? gp : null), Gp = (0, Zp.useRef)(0), wp = (0, Zp.useRef)(null), Pp = (0, Zp.useRef)(null), Hp = (0, Zp.useRef)(null), Yp = (0, Zp.useRef)(!1);

      function xp(pp, op) {
        Hp.current && (clearTimeout(Hp.current), Hp.current = null), Wp(pp), null !== pp && op && (Hp.current = setTimeout((() => {
          Wp(null), Hp.current = null
        }), 5e3))
      }(0, Zp.useEffect)((() => () => {
        clearTimeout(Pp.current), clearTimeout(Hp.current)
      }), []);
      const Qp = (0, Zp.useCallback)((() => {
        Ap(!0), Jp.d.getOwnedThumbnails(Cp).then((pp => {
          const op = [],
            gp = [];
          for (const Zp of pp.thumbnails) Zp.rejection ? op.push({
            thumbnail: Zp,
            rejection: Zp.rejection
          }) : gp.push(Zp);
          op.sort(((pp, op) => op.rejection.at - pp.rejection.at)), gp.sort(((pp, op) => {
            const gp = pp.approved ? 1 : 0,
              Zp = (op.approved ? 1 : 0) - gp;
            return 0 !== Zp ? Zp : op.lastUpdatedAt - pp.lastUpdatedAt
          })), Rp(op), dp(gp)
        })).catch((pp => {
          console.error("Failed to fetch thumbnails:", pp)
        })).finally((() => {
          Ap(!1)
        }))
      }), [Cp]);
      async function Ep(pp, op, gp) {
        return Jp.d.uploadSchematicThumbnail(Cp, pp, op, gp).then((() => {
          xp({
            text: qp("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Qp()
        }))
      }

      function hp() {
        Gp.current = Date.now(), Pp.current = null;
        const pp = wp.current;
        wp.current = null, xp({
          text: qp("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Jp.d.setSchematicThumbnail(Cp, Op.schematicId, pp).then((() => {
          Up.current && (xp({
            text: qp("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), cp.current = pp, Bp("customThumbnailId", pp), Bp("customThumbnailBlurhash", void 0), Bp("customThumbnailVariants", void 0))
        })).catch((pp => {
          Up.current && (xp({
            text: pp.errorMessageForUser ? qp(pp.errorMessageForUser, pp.errorMessageTranslationParams) : qp("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Xp(cp.current))
        }))
      }

      function tp(pp) {
        Xp(pp), wp.current = pp;
        const op = Date.now() - Gp.current;
        op >= 1e3 ? hp() : (xp({
          text: qp("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Pp.current || (Pp.current = setTimeout((() => {
          hp()
        }), 1e3 - op)))
      }
      return (0, Zp.useEffect)((() => {
        !1 === ip && Qp()
      }), [ip, Qp]), (0, vp.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, vp.jsxs)("div", {
          className: "SectionTitle",
          children: [qp("thumbnail:gameThumbnail"), mp && (0, vp.jsx)("span", {
            className: jp()("ThumbnailActionMsg", `ThumbnailActionMsg--${mp.type}`),
            children: mp.text
          })]
        }), (0, vp.jsxs)(Vp.b, {
          level: 2,
          className: "SectionBody",
          children: [Sp.length > 0 && (0, vp.jsx)(Do, {
            rejectedThumbnails: Sp,
            isAcknowledging: yp,
            onAcknowledge: async function() {
              sp(!0);
              const pp = await Promise.allSettled(Sp.map((pp => {
                let {
                  thumbnail: op
                } = pp;
                return Jp.d.deleteSchematicThumbnail(Cp, bo(op))
              })));
              if (!Up.current) return;
              sp(!1);
              const op = pp.filter((pp => "rejected" === pp.status));
              op.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", op), xp({
                text: qp("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Qp()
            }
          }), (0, vp.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, vp.jsxs)(Vp.b, {
              level: 3,
              surface: "raised",
              className: jp()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === np
              }),
              onClick: () => tp(null),
              children: [(0, vp.jsx)(Mp.e, {
                game: {
                  schematicId: Op.schematicId,
                  imageBlurhash: Op.imageBlurhash
                }
              }), (0, vp.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: qp("general:default")
              })]
            }), Fp && (0, vp.jsx)(ap.d, {}), rp.map((pp => {
              var op;
              const gp = Io(pp);
              return (0, vp.jsxs)(Vp.b, {
                level: 3,
                surface: "raised",
                className: jp()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: pp.approved && np === pp.id,
                  ThumbnailGridItemPending: !pp.approved
                }),
                onClick: () => {
                  pp.approved && tp(pp.id)
                },
                children: [null !== gp && (0, vp.jsx)("img", {
                  src: gp,
                  alt: pp.name
                }), (0, vp.jsx)(zp.T, {
                  className: "ThumbnailDeleteButton",
                  onClick: op => async function(pp, op) {
                    pp.stopPropagation();
                    const gp = await Tp.NotificationProvider.showCustomPopup({
                        body: pp => (0, vp.jsx)(Zo, {
                          imageUrl: Io(op),
                          thumbnailName: op.name,
                          onClose: op => {
                            op && (Yp.current = !0), pp()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: bp
                      }).getResult(),
                      Zp = Yp.current;
                    Yp.current = !1, Zp && !0 === gp && (Up.current && xp({
                      text: qp("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Jp.d.deleteSchematicThumbnail(Cp, bo(op)).then((() => {
                      Up.current && (xp({
                        text: qp("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== op.id && cp.current === op.id && tp(null), Qp())
                    })).catch((pp => {
                      Up.current && xp({
                        text: pp.errorMessageForUser ? qp(pp.errorMessageForUser, pp.errorMessageTranslationParams) : qp("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(op, pp),
                  children: (0, vp.jsx)(Ip.e, {
                    name: "trash-can"
                  })
                }), pp.approved && (0, vp.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: pp.name
                }), !pp.approved && (0, vp.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, vp.jsx)(Ip.e, {
                    name: "hourglass-clock"
                  })
                }), !pp.approved && (0, vp.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [pp.name, (0, vp.jsx)("br", {}), qp("thumbnail:pendingApproval")]
                })]
              }, null !== (op = pp.id) && void 0 !== op ? op : pp.pendingKey)
            })), (0, vp.jsxs)("div", {
              className: jp()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !lp
              }),
              onClick: () => {
                lp && function(pp) {
                  let {
                    schematicId: op,
                    ownedThumbnailCount: gp,
                    onThumbnailReady: Zp,
                    onClose: zp
                  } = pp;
                  Tp.NotificationProvider.showCustomPopup({
                    body: pp => (0, vp.jsx)(go, {
                      schematicId: op,
                      ownedThumbnailCount: gp,
                      onClose: pp,
                      onThumbnailReady: Zp
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: zp,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Op.schematicId,
                  ownedThumbnailCount: rp.length,
                  onThumbnailReady: Ep,
                  onClose: bp
                })
              },
              children: [(0, vp.jsx)(Ip.e, {
                name: "plus"
              }), (0, vp.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: qp("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var qo = gp(2994),
      Co = gp(7621),
      io = gp(7625),
      Uo = gp(7631);

    function ro(pp) {
      let {
        schematicData: op,
        setTexturePack: gp,
        initializeTexturePack: Tp,
        publishFormEnabled: zp
      } = pp;
      const {
        t: Op
      } = (0, Dp.D)(), [ap, Bp] = (0, Zp.useState)(null), [Ip, lp] = (0, Zp.useState)(null), [bp, qp] = (0, Zp.useState)(!1), Cp = (0, Lp.d)(), ip = zp && !bp, Up = op.customTexturePackKey;

      function rp(pp) {
        var op;
        Bp(pp.metaData.id), lp(null !== (op = pp.metaData.fromFolderName) && void 0 !== op ? op : null), (pp.metaData.id !== qo.o.CUSTOM || pp.metaData.fromFolderName) && gp(pp)
      }
      return (0, Zp.useEffect)((() => {
        Up && (qp(!0), (0, Co.b)(Up).then((pp => {
          var op;
          Cp.current && (pp ? (Bp(pp.metaData.id), lp(null !== (op = pp.metaData.fromFolderName) && void 0 !== op ? op : null), Tp(pp)) : console.error(`No texture pack at ${Up}`))
        })).catch((pp => {
          console.error("Error fetching texture pack: ", pp)
        })).finally((() => {
          qp(!1)
        })))
      }), [Up, Tp, Cp]), (0, vp.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, vp.jsx)("div", {
          className: "SectionTitle",
          children: Op("customTexturePack:customTexturePack")
        }), (0, vp.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, vp.jsx)(Vp.b, {
            level: 3,
            className: jp()("TexturePack", {
              Selected: null === ap && !bp,
              Disabled: !ip
            }),
            onClick: () => {
              ip && (Bp(null), gp(null), lp(null))
            },
            children: (0, vp.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(qo.o).map((pp => (0, vp.jsx)(io.f, {
            id: pp,
            isSelected: pp === ap,
            setSelected: rp,
            disabled: !ip
          }, pp)))]
        }), ap === qo.o.CUSTOM && (0, vp.jsx)(Uo.d, {
          folderName: Ip,
          onTexturePackUpdated: rp,
          disabled: !ip,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Vo = gp(7656);

    function vo(pp) {
      var op;
      let {
        gameCategory: gp,
        setGameCategory: Zp,
        disabled: Tp
      } = pp;
      const Op = null !== (op = (0, qp.jb)(gp)) && void 0 !== op ? op : "other";
      return (0, vp.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, vp.jsx)(Up.i, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Tp,
          children: (0, vp.jsx)(rp.d, {
            options: qp.Y.map((pp => ({
              value: pp,
              label: qp.W[pp]
            }))),
            value: Op,
            onChange: pp => {
              pp.value !== Op && Zp(qp.U[pp.value][0])
            }
          })
        }), (0, vp.jsx)(Up.i, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Tp,
          children: (0, vp.jsx)(Vp.b, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: qp.U[Op].map((pp => (0, vp.jsx)(zp.Y, {
              active: pp === gp,
              onClick: () => {
                Zp(pp)
              },
              children: (0, qp.fb)(pp)
            }, pp)))
          })
        })]
      })
    }
    var So = gp(7579);

    function Ro(pp) {
      let {
        editor: op,
        onClose: gp
      } = pp;
      const {
        t: Zp
      } = (0, Dp.D)(), {
        schematicData: Tp,
        updateSchematicData: zp,
        publishFormEnabled: ap,
        formEnabled: Bp
      } = op;
      return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsxs)(Sp, {
          icon: "pen-to-square",
          title: Zp("worldBuilder:basicsSection"),
          disabled: !Bp,
          children: [(0, vp.jsx)(Rp, {
            label: Zp("general:name"),
            caption: Zp("worldBuilder:schematicNameTagsHint"),
            children: (0, vp.jsx)(Op.b, {
              className: "SchematicPageName",
              defaultValue: Tp.name,
              onValueChange: pp => zp("name", pp),
              placeholderText: Zp("worldBuilder:schematicNamePlaceholder"),
              maxLength: lp.cb
            })
          }), (0, vp.jsx)(Rp, {
            label: Zp("general:description"),
            children: (0, vp.jsx)(Op.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Tp.description,
              onValueChange: pp => zp("description", pp),
              placeholderText: Zp("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: lp.$
            })
          }), (0, vp.jsx)(vo, {
            gameCategory: Tp.gameCategory,
            setGameCategory: pp => zp("gameCategory", pp),
            disabled: !ap
          }), !0 === Tp.gamePublished && (0, vp.jsx)(jo, {
            schematicData: Tp,
            updateSchematicData: zp,
            publishFormEnabled: ap,
            onClose: function() {
              null === gp || void 0 === gp || gp()
            }
          }), (0, vp.jsx)(So.f, {})]
        }), (0, vp.jsx)(Ap, {
          schematicData: Tp,
          updateSchematicData: zp,
          publishFormEnabled: ap,
          formEnabled: Bp
        }), !0 === Tp.gamePublished && (0, vp.jsx)(Sp, {
          icon: "palette",
          title: Zp("worldBuilder:texturePackSection"),
          disabled: !Bp,
          children: (0, vp.jsx)(ro, {
            schematicData: Tp,
            setTexturePack: op.setTexturePack,
            initializeTexturePack: op.initializeTexturePack,
            publishFormEnabled: ap
          })
        })]
      })
    }

    function Fo(pp) {
      let {
        editor: op
      } = pp;
      const {
        t: gp
      } = (0, Dp.D)(), {
        schematicData: Zp,
        formEnabled: Tp,
        hasUnsavedChanges: Op,
        publishSuspendedUntil: lp
      } = op, bp = (0, Wp.g)(), jp = !0 === Zp.gamePublished ? lp : null, qp = Tp && Op && null === jp;
      return (0, vp.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== jp && (0, vp.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: bp(jp)
        }), Tp && Op && null === jp && (0, vp.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, vp.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), gp("worldBuilder:unsavedChanges")]
        }), (0, vp.jsx)(Bp.d, {
          tooltipInner: (0, vp.jsx)("div", {
            className: "SaveButtonTooltip",
            children: gp(Tp && !Op ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, vp.jsxs)(zp.d, {
            className: "SaveChangesButton",
            onClick: () => op.saveSchematic(Zp.gamePublished),
            disabled: !qp,
            children: [(0, vp.jsxs)("span", {
              className: Tp ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, vp.jsx)(Ip.e, {
                name: "wrench"
              }), " ", gp("worldBuilder:saveChanges")]
            }), !Tp && (0, vp.jsx)(ap.d, {})]
          })
        })]
      })
    }

    function Ao(pp) {
      let {
        schematic: op,
        onSchematicUpdate: gp,
        onClose: Tp,
        inSourceWorld: Op,
        presetGameCategory: ap
      } = pp;
      const {
        t: Bp
      } = (0, Dp.D)();

      function Ip() {
        null === Tp || void 0 === Tp || Tp()
      }
      const lp = (0, Vo.d)(op, {
        onNavigateAway: Ip,
        inSourceWorld: Op,
        presetGameCategory: ap
      });
      return (0, Zp.useEffect)((() => {
        null === gp || void 0 === gp || gp(lp.schematicData)
      }), [lp.schematicData, gp]), (0, vp.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, vp.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, vp.jsx)(zp.b, {
            onClick: Ip,
            children: Bp("worldBuilder:back")
          }), (0, vp.jsx)(Sp, {
            icon: "rocket-launch",
            title: Bp("worldBuilder:actionsSection"),
            disabled: !lp.formEnabled,
            children: (0, vp.jsx)(yp.e, {
              editor: lp
            })
          }), (0, vp.jsx)(Ro, {
            editor: lp,
            onClose: Ip
          })]
        }), (0, vp.jsx)(Fo, {
          editor: lp
        })]
      })
    }

    function yo(pp) {
      let {
        schematic: op,
        onSchematicUpdate: gp,
        onClose: Zp,
        inSourceWorld: zp,
        presetGameCategory: Op
      } = pp;
      Tp.NotificationProvider.showCustomPopup({
        body: pp => (0, vp.jsx)(Ao, {
          schematic: op,
          onSchematicUpdate: gp,
          onClose: pp,
          inSourceWorld: zp,
          presetGameCategory: Op
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Zp,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7577: (pp, op, gp) => {
    gp.d(op, {
      e: () => ip
    });
    var Zp = gp(64),
      Tp = gp(79),
      zp = gp(1396),
      Op = gp.n(zp),
      Dp = gp(1521),
      ap = gp(1875),
      Bp = gp(1954),
      Ip = gp(1847),
      lp = gp(1962),
      bp = gp(7579),
      jp = gp(1844),
      qp = gp(7590),
      Cp = gp(1620);

    function ip(pp) {
      let {
        editor: op,
        className: gp,
        publishRefusal: zp = null
      } = pp;
      const {
        t: ip
      } = (0, Dp.D)(), {
        schematicData: Up,
        formEnabled: rp,
        publishFormEnabled: dp,
        publishSuspendedUntil: Vp
      } = op, vp = !rp || !dp, Sp = (0, qp.g)(), [Rp, Fp] = (0, Zp.useState)(!1), Ap = () => {
        Fp(!1)
      };
      return (0, Cp.jsxs)("div", {
        className: Op()("PublishButtonContainer", gp),
        children: [op.canEditSourceWorld && (0, Cp.jsxs)(Bp.d, {
          onClick: op.editSourceWorld,
          disabled: !rp,
          children: [(0, Cp.jsx)(ap.e, {
            name: "edit"
          }), " ", ip("worldBuilder:editSourceWorld")]
        }), !Up.gamePublished && (0, Cp.jsx)(Ip.d, {
          tooltipInner: (0, Cp.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== zp && void 0 !== zp ? zp : ip("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Cp.jsxs)(Bp.m, {
            onClick: () => {
              if (!0 !== Up.isStarterAutoExport) return op.saveSchematic(!0);
              Fp(!0)
            },
            disabled: vp || null !== zp || null !== Vp,
            children: [(0, Cp.jsx)(ap.e, {
              name: "rocket-launch"
            }), " ", ip("worldBuilder:publishAsGame"), " ", (0, Cp.jsx)(ap.e, {
              name: "info-circle"
            })]
          })
        }), !0 === Up.gamePublished && (0, Cp.jsxs)(Cp.Fragment, {
          children: [(0, Cp.jsx)(Ip.d, {
            tooltipInner: (0, Cp.jsx)("div", {
              className: "PublishButtonTooltip",
              children: ip("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Cp.jsxs)(Bp.T, {
              onClick: op.unpublishSchematic,
              disabled: vp,
              children: [(0, Cp.jsx)(ap.e, {
                name: "rocket-launch"
              }), " ", ip("worldBuilder:unpublishAsGame"), " ", (0, Cp.jsx)(ap.e, {
                name: "info-circle"
              })]
            })
          }), (0, Cp.jsxs)(Bp.d, {
            onClick: op.playGame,
            disabled: vp,
            children: [(0, Cp.jsx)(ap.e, {
              name: "joystick"
            }), " ", ip("general:playGame")]
          })]
        }), !rp && (0, Cp.jsx)(lp.d, {
          loaderType: "Secondary"
        }), !Up.gamePublished && null !== Vp && (0, Cp.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Sp(Vp)
        }), op.askingPublishingPolicy && (0, Cp.jsx)(bp.c, {
          onAnswer: op.answerPublishingPolicy
        }), Rp && (0, Tp.createPortal)((0, Cp.jsx)(jp.c, {
          close: Ap,
          disableExitButton: !0,
          body: (0, Cp.jsx)(jp.i, {
            title: "worldBuilder:exportBeforePublish",
            confirm: {
              text: "general:ok",
              onClick: Ap
            }
          })
        }), document.body)]
      })
    }
  },
  7621: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      d: () => zp
    });
    var Zp = gp(1531),
      Tp = gp(2011);
    async function zp(pp, op) {
      try {
        return await Tp.d.getGame(pp, op, !0)
      } catch (gp) {
        if ((0, Tp.f)(gp)) throw gp;
        return console.error("Failed to get game, asking again", gp), await Tp.d.getGame(pp, op, !0)
      }
    }
    async function Op(pp) {
      const op = await fetch(`${Zp.clientSideServerUrls.s3Url}/${pp}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === op.status || 403 === op.status) return null;
      if (!op.ok) throw new Error(`Failed to download the texture pack (${op.status})`);
      return await op.json()
    }
  },
  7590: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      f: () => ap,
      g: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(2011),
      zp = gp(1521),
      Op = gp(1437);

    function Dp() {
      let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: op
      } = (0, Op.d)(), [gp, zp] = (0, Zp.useState)((() => ({
        loading: pp && op.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Zp.useEffect)((() => {
          if (!pp || !op.isLoggedIn()) return void zp({
            loading: !1,
            eligibility: null
          });
          let gp = !1;
          return Tp.d.getCreatorEligibility(op).then((pp => {
            gp || zp({
              loading: !1,
              eligibility: pp
            })
          })).catch((pp => {
            console.warn("Failed to load creator eligibility", pp), gp || zp({
              loading: !1,
              eligibility: null
            })
          })), () => {
            gp = !0
          }
        }), [op, pp]), null === gp.eligibility) return gp;
      const Dp = Date.now(),
        {
          thumbnailUploadWait: ap,
          publishSuspendedUntil: Bp
        } = gp.eligibility;
      return {
        loading: gp.loading,
        eligibility: {
          thumbnailUploadWait: null !== ap && ap.until > Dp ? ap : null,
          publishSuspendedUntil: null !== Bp && Bp > Dp ? Bp : null
        }
      }
    }

    function ap() {
      const {
        t: pp,
        selectedLanguage: op
      } = (0, zp.D)();
      return (gp, Zp) => pp(gp, {
        date: (0, zp.f)(op.code, gp, Zp, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Bp() {
      const {
        t: pp,
        selectedLanguage: op
      } = (0, zp.D)();
      return gp => {
        const Zp = "worldBuilder:publishSuspended";
        return pp(Zp, {
          date: (0, zp.f)(op.code, Zp, gp, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7656: (pp, op, gp) => {
    gp.d(op, {
      d: () => dp
    });
    var Zp = gp(64),
      Tp = gp(127),
      zp = gp(792),
      Op = gp(762),
      Dp = gp(3957),
      ap = gp(2056),
      Bp = gp(18),
      Ip = gp(2611),
      lp = gp(2011),
      bp = gp(3033),
      jp = gp(1840),
      qp = gp(2167),
      Cp = gp(1437),
      ip = gp(2023),
      Up = gp(7590);

    function rp(pp, op) {
      return {
        schematicId: pp.schematicId,
        name: pp.name,
        description: pp.description,
        gamePublished: op,
        gameCategory: pp.gameCategory,
        defaultGamemode: pp.defaultGamemode,
        voidDeathHeight: pp.voidDeathHeight,
        disableKeepInventory: pp.disableKeepInventory,
        disableTpRequests: pp.disableTpRequests,
        disableLobbySpawn: pp.disableLobbySpawn,
        disableMobs: pp.disableMobs,
        disableSpawnProtection: pp.disableSpawnProtection,
        disableFallDamage: pp.disableFallDamage,
        worldBorder: pp.worldBorder,
        hideLobbyCode: pp.hideLobbyCode,
        enableSmpMarketplace: pp.enableSmpMarketplace,
        enableSurvivalGuns: pp.enableSurvivalGuns,
        enableSpawnReset: pp.enableSpawnReset,
        enableDayNight: pp.enableDayNight,
        persistWorld: pp.persistWorld,
        persistInventory: pp.persistInventory
      }
    }

    function dp(pp) {
      var op, gp;
      let {
        onNavigateAway: dp,
        inSourceWorld: Vp = !1,
        canManage: vp = !0,
        presetGameCategory: Sp = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Rp
      } = (0, Cp.d)(), Fp = (0, ip.useNavigatePreserveSearch)(), [Ap, yp] = (0, Zp.useState)({
        ...pp,
        gameCategory: null !== Sp && void 0 !== Sp ? Sp : pp.gameCategory
      }), [sp, Jp] = (0, Zp.useState)("Enter"), [Lp, kp] = (0, Zp.useState)(void 0), [Mp, np] = (0, Zp.useState)(!1), Xp = (0, Zp.useRef)(rp(pp, pp.gamePublished)), mp = (0, Zp.useRef)(void 0), Wp = "Enter" === sp, cp = null !== (op = null === (gp = (0, Up.e)(vp).eligibility) || void 0 === gp ? void 0 : gp.publishSuspendedUntil) && void 0 !== op ? op : null, Gp = Rp.playerHasRank("developer") || Rp.playerHasRank("admin") || "Enter" === sp && !1 !== Ap.schematicContainsSpawnBlock, wp = void 0 !== Lp && Lp !== mp.current || JSON.stringify(rp(Ap, Ap.gamePublished)) !== JSON.stringify(Xp.current);

      function Pp(pp, op) {
        yp((gp => ({
          ...gp,
          [pp]: op
        })))
      }
      const Hp = (0, Zp.useCallback)((pp => {
        mp.current = pp, kp(pp)
      }), []);

      function Yp() {
        return (0, ap.y)((0, zp.B)(Ap.schematicId), Ap)
      }

      function xp(pp, op) {
        Jp("Loading");
        const gp = rp(Ap, pp),
          Zp = Lp !== mp.current ? Lp : void 0;
        lp.d.updateSchematic(Rp, gp, Zp, op).then((op => {
          let {
            customTexturePackKey: Zp
          } = op;
          Jp("Success"), Pp("customTexturePackKey", Zp), Xp.current = gp, mp.current = void 0, kp(void 0), !pp || Ap.gamePublished || dp || qp.i.showGamePublished(Ap.name, Yp()), setTimeout((() => {
            Pp("gamePublished", pp), Jp("Enter")
          }), 1e3)
        })).catch((pp => {
          if (pp instanceof Op.b && pp.errorMessageForUser === Dp.I && void 0 === op) return Jp("Enter"), void np(!0);
          var gp;
          (console.error("Failed to save schematic:", pp), Jp("Error"), pp instanceof Op.b && pp.errorMessageForUser) && jp.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: pp.errorMessageForUser,
            textOpts: {
              subtitle: null !== (gp = pp.errorMessageTranslationParams) && void 0 !== gp ? gp : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            Jp("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Ap,
        updateSchematicData: Pp,
        setTexturePack: kp,
        initializeTexturePack: Hp,
        updateState: sp,
        formEnabled: Wp,
        publishFormEnabled: Gp,
        hasUnsavedChanges: wp,
        publishSuspendedUntil: cp,
        canEditSourceWorld: !Vp,
        saveSchematic: xp,
        unpublishSchematic: function() {
          jp.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((pp => {
            !0 === pp && xp(!1)
          }))
        },
        askingPublishingPolicy: Mp,
        answerPublishingPolicy: function(pp) {
          np(!1), pp && xp(!0, Dp.M)
        },
        editSourceWorld: function() {
          Jp("Loading"), bp.e.getSourceWorld(Ap.schematicId).then((pp => {
            Ip.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Bp.j)("other"), Fp((0, Tp.c)("classic", pp)), null === dp || void 0 === dp || dp()
          })).catch((pp => {
            console.error("Failed to get source world:", pp), Jp("Error"), setTimeout((() => {
              Jp("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Ip.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Fp(Yp()), null === dp || void 0 === dp || dp()
        }
      }
    }
  },
  7569: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);