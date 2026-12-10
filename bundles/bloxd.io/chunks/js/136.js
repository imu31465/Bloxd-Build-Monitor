export const id = 136;
export const ids = [136];
export const modules = {
  7131: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => nr,
      h: () => Xr,
      k: () => Sr
    });
    or(7133);
    var mr = or(1329),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(1618),
      dr = (or(68), or(6137)),
      Rr = or(1644),
      gr = or(1425);

    function Xr(rr) {
      let {
        children: Wr,
        label: or,
        className: xr,
        circleInfoText: dr,
        disabled: Xr,
        onLabelClick: nr
      } = rr;
      const {
        t: Sr
      } = (0, mr.v)(), Er = (0, gr.jsxs)("div", {
        className: Vr()("Label", {
          ClickableLabel: void 0 !== nr
        }),
        onClick: nr,
        children: [Sr(or), dr && (0, gr.jsx)(Rr.e, {
          name: "circle-info"
        })]
      });
      return (0, gr.jsxs)("div", {
        className: Vr()("LabeledInput", {
          [xr]: xr,
          DisabledLabelInput: Xr
        }),
        children: [dr && (0, gr.jsx)(Zr.e, {
          tooltipInner: (0, gr.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Sr(dr)
          }),
          children: Er
        }), !dr && Er, Wr]
      })
    }

    function nr(rr) {
      let {
        checked: Wr,
        setChecked: or,
        disabled: mr = !1
      } = rr;
      return (0, gr.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": mr || void 0,
        onClick: rr => {
          mr || or(!Wr)
        },
        children: (0, gr.jsx)(dr.e, {
          checked: Wr,
          onChange: rr => {
            or(rr.target.checked)
          },
          disabled: mr
        })
      })
    }

    function Sr(rr) {
      let {
        checked: Wr,
        setChecked: or,
        disabled: mr
      } = rr;
      return (0, gr.jsx)("div", {
        className: Vr()("SwitchContainer", {
          SwitchContainerDisabled: mr
        }),
        onClick: () => {
          mr || or(!Wr)
        },
        children: (0, gr.jsx)(dr.e, {
          className: "SwitchCheckbox",
          checked: Wr,
          onChange: rr => {
            or(rr.target.checked)
          },
          disabled: !!mr
        })
      })
    }
  },
  7139: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => gr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(6364),
      Zr = or(1329),
      dr = or(1425);
    const Rr = [...Vr.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function gr(rr) {
      const {
        disabled: Wr,
        hideWrapper: or
      } = rr, {
        t: mr
      } = (0, Zr.v)(), gr = rr.advancedMode ? Rr.map((Wr => [Wr, rr.callbacks[Wr]])) : Vr.m.map((Wr => [Wr, rr.callbacks[Wr]])), nr = (0, dr.jsx)("div", {
        className: xr()("PluginsGrid", {
          SectionBody: !or
        }),
        children: gr.map((rr => {
          let [or, mr] = rr;
          return (0, dr.jsx)(Xr, {
            plugin: or,
            callbacks: mr,
            disabled: Wr
          }, or)
        }))
      });
      return or ? nr : (0, dr.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, dr.jsx)("div", {
          className: "SectionTitle",
          children: mr("worldBuilder:pluginsSection")
        }), nr]
      })
    }

    function Xr(rr) {
      let {
        plugin: Wr,
        callbacks: {
          isEnabled: or,
          YF: mr
        },
        disabled: Vr
      } = rr;
      const {
        t: Rr
      } = (0, Zr.v)(), gr = or();
      return (0, dr.jsxs)("div", {
        className: xr()("PluginCard", {
          PluginCardEnabled: gr,
          PluginCardDisabledForm: Vr
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Vr || void 0,
        onClick: () => {
          Vr || mr(!gr)
        },
        children: [(0, dr.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, dr.jsx)("img", {
            src: `/textures/games/classic/customGames/${Wr}.png`,
            alt: Wr
          })
        }), (0, dr.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, dr.jsx)("div", {
            className: "PluginCardTitle",
            children: Rr(nr[Wr])
          }), (0, dr.jsx)("div", {
            className: "PluginCardDescription",
            children: Rr(Sr[Wr])
          })]
        }), (0, dr.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Rr(gr ? "general:on" : "general:off")
        })]
      })
    }
    const nr = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Sr = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7164: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => gr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1329),
      Zr = or(1644),
      dr = or(1425);

    function Rr(rr) {
      let {
        textKey: Wr,
        allowed: or
      } = rr;
      const {
        t: mr
      } = (0, Vr.v)();
      return (0, dr.jsxs)("li", {
        className: xr()("PolicyListItem", or ? "Allowed" : "NotAllowed"),
        children: [(0, dr.jsx)(Zr.e, {
          name: or ? "check" : "x"
        }), (0, dr.jsx)("span", {
          children: mr(Wr)
        })]
      })
    }

    function gr(rr) {
      let {
        allowed: Wr,
        notAllowed: or
      } = rr;
      return (0, dr.jsxs)("ul", {
        className: "PolicyList",
        children: [Wr.map((rr => (0, dr.jsx)(Rr, {
          textKey: rr,
          allowed: !0
        }, rr))), or.map((rr => (0, dr.jsx)(Rr, {
          textKey: rr,
          allowed: !1
        }, rr)))]
      })
    }
  },
  7155: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Kr,
      d: () => Lr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(79),
      dr = or(3684),
      Rr = or(1329),
      gr = or(7131),
      Xr = or(1644),
      nr = or(1613),
      Sr = or(1733),
      Er = or(6318),
      Br = or(7164),
      Nr = or(1425);

    function Ur(rr) {
      return (0, Zr.createPortal)((0, Nr.jsx)(nr.c, {
        ...rr
      }), document.body)
    }
    const zr = dr.D.map((rr => `worldBuilder:publishingPolicy_${rr}`)),
      Dr = Object.keys(dr.E).map((rr => `worldBuilder:publishingPolicy_${rr}`));

    function pr(rr) {
      let {
        onScrolledToEnd: Wr
      } = rr;
      const or = (0, mr.useRef)(null),
        {
          after: xr
        } = (0, Er.g)(or, "y");
      return (0, mr.useEffect)((() => {
        xr || null === Wr || void 0 === Wr || Wr()
      }), [xr, Wr]), (0, Nr.jsx)("div", {
        ref: or,
        className: Vr()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: xr
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, Nr.jsx)(Br.b, {
          allowed: zr,
          notAllowed: Dr
        })
      })
    }

    function Kr(rr) {
      let {
        onAnswer: Wr
      } = rr;
      const [or, xr] = (0, mr.useState)(!1), [Vr, Zr] = (0, mr.useState)(!1), dr = (0, mr.useCallback)((() => {
        Zr(!0)
      }), []);
      return (0, Nr.jsx)(Ur, {
        close: () => {
          Wr(!1)
        },
        disableExitButton: !0,
        body: (0, Nr.jsxs)(nr.j, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !or,
            onClick: () => {
              Wr(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              Wr(!1)
            }
          },
          children: [(0, Nr.jsx)(pr, {
            onScrolledToEnd: dr
          }), (0, Nr.jsx)(gr.h, {
            className: "PublishingPolicyAgree",
            label: Vr ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !Vr,
            onLabelClick: () => {
              xr(!or)
            },
            children: (0, Nr.jsx)(gr.e, {
              checked: or,
              setChecked: xr,
              disabled: !Vr
            })
          })]
        })
      })
    }

    function Lr() {
      const {
        t: rr
      } = (0, Rr.v)(), [Wr, or] = (0, mr.useState)(!1);
      return (0, Nr.jsxs)(Nr.Fragment, {
        children: [(0, Nr.jsxs)(Sr.cb, {
          className: "PublishingPolicyLink",
          onClick: () => {
            or(!0)
          },
          children: [(0, Nr.jsx)(Xr.e, {
            name: "shield-halved"
          }), " ", rr("worldBuilder:publishingPolicy")]
        }), Wr && (0, Nr.jsx)(Ur, {
          close: () => {
            or(!1)
          },
          body: (0, Nr.jsx)(nr.j, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, Nr.jsx)(pr, {})
          })
        })]
      })
    }
  },
  7127: (rr, Wr, or) => {
    or.d(Wr, {
      h: () => nW,
      c: () => XW,
      f: () => gW,
      j: () => SW
    });
    var mr = or(68),
      xr = or(1604),
      Vr = or(1733),
      Zr = or(2016),
      dr = or(1329),
      Rr = or(1743),
      gr = or(1618),
      Xr = or(1644),
      nr = or(400),
      Sr = or(1247),
      Er = or.n(Sr),
      Br = or(412),
      Nr = or(6364),
      Ur = or(727),
      zr = or(7131),
      Dr = or(5452),
      pr = or(7139),
      Kr = or(1425);

    function Lr(rr) {
      let {
        icon: Wr,
        title: or,
        disabled: mr,
        children: xr
      } = rr;
      return (0, Kr.jsxs)("div", {
        className: Er()("ManageCard", {
          ManageCardDisabled: mr
        }),
        children: [(0, Kr.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Kr.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Kr.jsx)(Xr.e, {
              name: Wr
            })
          }), (0, Kr.jsx)("div", {
            children: (0, Kr.jsx)("h2", {
              className: "ManageCardTitle",
              children: or
            })
          })]
        }), (0, Kr.jsxs)("div", {
          className: "ManageCardBody",
          children: [xr, mr && (0, Kr.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function lr(rr) {
      let {
        label: Wr,
        caption: or,
        children: mr
      } = rr;
      return (0, Kr.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, Kr.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Wr
        }), mr, or && (0, Kr.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: or
        })]
      })
    }

    function Qr(rr) {
      let {
        label: Wr,
        caption: or,
        disabled: mr,
        children: xr
      } = rr;
      return (0, Kr.jsxs)("div", {
        className: Er()("ManageField", {
          ManageFieldDisabled: mr
        }),
        children: [(0, Kr.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Kr.jsx)("div", {
            className: "ManageFieldLabel",
            children: Wr
          }), (0, Kr.jsx)("div", {
            className: "ManageFieldCaption",
            children: or
          })]
        }), (0, Kr.jsx)("div", {
          className: "ManageFieldControl",
          children: xr
        })]
      })
    }

    function Fr(rr) {
      var Wr, or;
      let {
        schematicData: mr,
        updateSchematicData: xr,
        publishFormEnabled: Vr,
        formEnabled: Zr
      } = rr;
      const {
        t: Rr
      } = (0, dr.v)(), gr = !Vr, Xr = {
        tpRequests: {
          isEnabled: () => !mr.disableTpRequests,
          YF: rr => xr("disableTpRequests", !rr)
        },
        spawnProtection: {
          isEnabled: () => !mr.disableSpawnProtection,
          YF: rr => xr("disableSpawnProtection", !rr)
        },
        spawnReset: {
          isEnabled: () => !!mr.enableSpawnReset,
          YF: rr => xr("enableSpawnReset", rr)
        },
        smpMarketplace: {
          isEnabled: () => !!mr.enableSmpMarketplace,
          YF: rr => xr("enableSmpMarketplace", rr)
        },
        survivalGuns: {
          isEnabled: () => !!mr.enableSurvivalGuns,
          YF: rr => xr("enableSurvivalGuns", rr)
        },
        fallDamage: {
          isEnabled: () => !mr.disableFallDamage,
          YF: rr => xr("disableFallDamage", !rr)
        },
        dayNight: {
          isEnabled: () => !!mr.enableDayNight,
          YF: rr => xr("enableDayNight", rr)
        }
      };
      return (0, Kr.jsxs)(Kr.Fragment, {
        children: [!1 === mr.schematicContainsSpawnBlock && (0, Kr.jsx)("div", {
          className: "ManageWarningBanner",
          children: Rr("worldBuilder:mustContainSpawnBlock")
        }), (0, Kr.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Kr.jsxs)(Lr, {
            icon: "globe",
            title: Rr("worldBuilder:worldRulesSection"),
            disabled: !Zr,
            children: [(0, Kr.jsx)(Qr, {
              label: Rr("classic:defaultGamemode"),
              caption: Rr("classic:defaultGamemodeDescription"),
              disabled: gr,
              children: (0, Kr.jsx)(Dr.e, {
                controlClassName: "ManageDropdown",
                options: Nr.E.map((rr => ({
                  value: rr,
                  label: Br.s[rr]
                }))),
                value: mr.defaultGamemode,
                onChange: rr => xr("defaultGamemode", rr.value)
              })
            }), (0, Kr.jsx)(Qr, {
              label: Rr("classic:voidDeathHeight"),
              caption: Rr("classic:voidDeathHeightDescription"),
              disabled: gr,
              children: (0, Kr.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Kr.jsx)("input", {
                  type: "number",
                  max: Ur.B,
                  value: null !== (Wr = mr.voidDeathHeight) && void 0 !== Wr ? Wr : "",
                  onChange: rr => {
                    const Wr = parseInt(rr.target.value);
                    xr("voidDeathHeight", Wr)
                  }
                }), (0, Kr.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Rr("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Kr.jsx)(Qr, {
              label: Rr("classic:worldBorder"),
              caption: Rr("classic:worldBorderDescription"),
              disabled: gr,
              children: (0, Kr.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Kr.jsx)("input", {
                  type: "number",
                  min: Ur.K,
                  max: Ur.D,
                  placeholder: Rr("worldBuilder:noWorldBorderLimit"),
                  value: null !== (or = mr.worldBorder) && void 0 !== or ? or : "",
                  onChange: rr => {
                    const Wr = parseInt(rr.target.value);
                    xr("worldBorder", isNaN(Wr) ? null : Wr)
                  }
                }), (0, Kr.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Rr("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Kr.jsx)(Qr, {
              label: Rr("classic:disableMobs"),
              caption: Rr("classic:disableMobsDescription"),
              disabled: gr,
              children: (0, Kr.jsx)(zr.k, {
                checked: mr.disableMobs,
                setChecked: rr => xr("disableMobs", rr),
                disabled: gr
              })
            })]
          }), (0, Kr.jsxs)(Lr, {
            icon: "user-group",
            title: Rr("worldBuilder:playerAndLobbySection"),
            disabled: !Zr,
            children: [(0, Kr.jsx)(Qr, {
              label: Rr("classic:disableKeepInventory"),
              caption: Rr("classic:disableKeepInventoryDescription"),
              disabled: gr,
              children: (0, Kr.jsx)(zr.k, {
                checked: mr.disableKeepInventory,
                setChecked: rr => xr("disableKeepInventory", rr),
                disabled: gr
              })
            }), (0, Kr.jsx)(Qr, {
              label: Rr("classic:persistInventory"),
              caption: Rr("classic:persistInventoryDescription"),
              disabled: gr,
              children: (0, Kr.jsx)(Dr.e, {
                controlClassName: "ManageDropdown",
                options: Nr.n.map((rr => ({
                  value: rr,
                  label: Br.h[rr]
                }))),
                value: mr.persistInventory,
                onChange: rr => xr("persistInventory", rr.value)
              })
            }), (0, Kr.jsx)(Qr, {
              label: Rr("classic:persistWorld"),
              caption: Rr("classic:persistWorldDescription"),
              disabled: gr,
              children: (0, Kr.jsx)(zr.k, {
                checked: mr.persistWorld,
                setChecked: rr => xr("persistWorld", rr),
                disabled: gr
              })
            }), (0, Kr.jsx)(Qr, {
              label: Rr("classic:disableLobbySpawn"),
              caption: Rr("classic:disableLobbySpawnDescription"),
              disabled: gr,
              children: (0, Kr.jsx)(zr.k, {
                checked: mr.disableLobbySpawn,
                setChecked: rr => xr("disableLobbySpawn", rr),
                disabled: gr
              })
            }), (0, Kr.jsx)(Qr, {
              label: Rr("classic:hideLobbyCode"),
              caption: Rr("classic:hideLobbyCodeDescription"),
              disabled: gr,
              children: (0, Kr.jsx)(zr.k, {
                checked: mr.hideLobbyCode,
                setChecked: rr => xr("hideLobbyCode", rr),
                disabled: gr
              })
            })]
          })]
        }), (0, Kr.jsx)(Lr, {
          icon: "layer-group",
          title: Rr("worldBuilder:pluginsSection"),
          disabled: !Zr,
          children: (0, Kr.jsx)(pr.c, {
            callbacks: Xr,
            disabled: gr,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var ar = or(7147),
      Cr = or(1878),
      Ar = or(1793),
      fr = or(2635),
      wr = or(1267),
      Or = or(7106),
      kr = or(7172),
      hr = or(1737),
      cr = or(7167),
      br = or(7164);
    const Gr = 50,
      tr = .3;
    async function er(rr) {
      const Wr = await
      function(rr) {
        return new Promise(((Wr, or) => {
          const mr = new FileReader;
          mr.onload = () => Wr(mr.result), mr.onerror = or, mr.readAsDataURL(rr)
        }))
      }(rr), or = await
      function(rr) {
        return new Promise(((Wr, or) => {
          const mr = new Image;
          mr.onload = () => Wr(mr), mr.onerror = () => or(new Error("Failed to load image")), mr.src = rr
        }))
      }(Wr);
      if (or.naturalHeight > or.naturalWidth) throw new Ir;
      const mr = 1024 * Gr,
        {
          dataUrl: xr,
          finalQuality: Vr
        } = function(rr, Wr) {
          const or = document.createElement("canvas");
          or.width = rr.naturalWidth, or.height = rr.naturalHeight, or.getContext("2d").drawImage(rr, 0, 0);
          let mr = .92,
            xr = or.toDataURL("image/jpeg", mr);
          for (; .75 * xr.length > Wr && mr > .05;) mr -= .05, xr = or.toDataURL("image/jpeg", mr);
          return {
            dataUrl: xr,
            finalQuality: mr
          }
        }(or, mr);
      if (Math.ceil(.75 * xr.length) > mr) throw new vr;
      return {
        base64Jpg: xr,
        heavilyCompressed: Vr < tr
      }
    }
    class Ir extends Error {}
    class vr extends Error {}

    function Mr(rr) {
      var Wr;
      let {
        schematicId: or,
        hasReadUploadPolicy: xr,
        onPolicyValidationError: Rr,
        onThumbnailReady: gr
      } = rr;
      const {
        t: Sr
      } = (0, dr.v)(), [Br, Nr] = (0, mr.useState)(null), [Ur, zr] = (0, mr.useState)(""), [Dr, pr] = (0, mr.useState)(""), [Lr, lr] = (0, mr.useState)(!0), [Qr, Fr] = (0, mr.useState)(!1), ar = (0, mr.useRef)(!1), [Cr, Ar] = (0, mr.useState)(null), [fr, wr] = (0, mr.useState)(!1), [Or, hr] = (0, mr.useState)(!1), cr = (0, mr.useRef)(0), {
        getRootProps: br,
        getInputProps: Gr,
        isDragActive: tr
      } = (0, kr.e)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async rr => {
          if (0 === rr.length) return;
          const Wr = rr[0],
            or = ++cr.current;
          Ar(null), wr(!1), Nr(null), zr(Wr.name);
          try {
            const rr = await er(Wr);
            if (or !== cr.current) return;
            Nr(rr), wr(rr.heavilyCompressed)
          } catch (mr) {
            if (or !== cr.current) return;
            Ar(Sr(mr instanceof Ir ? "thumbnail:portraitImagesNotAllowed" : mr instanceof vr ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), Mr = Ur.length <= 30 ? Ur : `${Ur.slice(0,27)}...`, Jr = null !== (Wr = null === Br || void 0 === Br ? void 0 : Br.base64Jpg) && void 0 !== Wr ? Wr : null, qr = Dr.trim(), Hr = qr.length >= nr.i && qr.length <= nr.e, ur = Or && !Br && !Cr, Tr = Or && !Hr;
      return (0, Kr.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Kr.jsxs)("div", {
          ...br({
            className: Er()("ThumbnailUploadDropzone", {
              ActiveDrag: tr,
              ValidationError: ur
            })
          }),
          children: [(0, Kr.jsx)("input", {
            ...Gr()
          }), !tr && Jr ? (0, Kr.jsxs)(Kr.Fragment, {
            children: [(0, Kr.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Kr.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Kr.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Kr.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Kr.jsx)("img", {
                    src: Jr,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Kr.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Kr.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Kr.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Kr.jsx)("img", {
                    src: Jr,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Kr.jsxs)("div", {
              children: [(0, Kr.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Mr
              }), (0, Kr.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: Sr("thumbnail:preview")
              })]
            })]
          }) : (0, Kr.jsxs)(Kr.Fragment, {
            children: [(0, Kr.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Kr.jsx)(Xr.e, {
                name: "image"
              })
            }), (0, Kr.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: Sr("thumbnail:dragImageHere")
            })]
          })]
        }), ur && (0, Kr.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Sr("thumbnail:imageRequired")
        }), (0, Kr.jsx)(Zr.e, {
          className: Er()("ThumbnailUploadNameInput", {
            ValidationError: Tr
          }),
          placeholderText: Sr("thumbnail:thumbnailName"),
          defaultValue: Dr,
          onValueChange: rr => {
            pr(rr)
          },
          maxLength: nr.e
        }), Tr && (0, Kr.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Sr("thumbnail:nameRequired", {
            min: nr.i,
            max: nr.e
          })
        }), (0, Kr.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Kr.jsx)("input", {
            type: "checkbox",
            checked: Lr,
            onChange: rr => {
              lr(rr.target.checked)
            }
          }), Sr("thumbnail:setAsThumbnailOnceApproved")]
        }), fr && (0, Kr.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: Sr("thumbnail:heavyCompressionWarning")
        }), Cr && (0, Kr.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Cr
        }), (0, Kr.jsx)(Vr.n, {
          disabled: Qr,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (hr(!0), !ar.current && Br && Hr && xr) {
              ar.current = !0, Fr(!0), Ar(null);
              try {
                await gr(Br.base64Jpg, qr, Lr ? or : null)
              } catch (rr) {
                Ar(rr.errorMessageForUser ? Sr(rr.errorMessageForUser, rr.errorMessageTranslationParams) : Sr("thumbnail:failedToUploadImage"))
              } finally {
                ar.current = !1, Fr(!1)
              }
            } else xr || Rr()
          },
          children: Sr(Qr ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Jr = 2e3;

    function qr(rr) {
      let {
        schematicId: Wr,
        ownedThumbnailCount: or,
        onClose: xr,
        onThumbnailReady: Vr
      } = rr;
      const {
        t: Zr
      } = (0, dr.v)(), {
        userContext: gr
      } = (0, wr.d)(), [Sr, Br] = (0, mr.useState)(!1), [Nr, Ur] = (0, mr.useState)(!1), [zr, Dr] = (0, mr.useState)(!1), pr = (0, mr.useRef)(), {
        loading: Lr,
        eligibility: lr
      } = (0, cr.d)(), Qr = (0, cr.h)();
      (0, mr.useEffect)((() => () => {
        clearTimeout(pr.current)
      }), []);
      const Fr = [];
      gr.isLoggedIn() || Fr.push(Zr("thumbnail:mustBeLoggedInToUpload")), or >= nr.I && Fr.push(Zr("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: nr.I
      }));
      const ar = null === lr || void 0 === lr ? void 0 : lr.thumbnailUploadWait;
      if (ar && Fr.push(Qr("accountAge" === ar.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", ar.until)), !Sr && Fr.length > 0) return (0, Kr.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, Kr.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Zr("thumbnail:cannotUploadThumbnail")
        }), Fr.map((rr => (0, Kr.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, Kr.jsx)(Xr.e, {
            name: "triangle-exclamation"
          }), (0, Kr.jsx)("span", {
            children: rr
          })]
        }, rr)))]
      });
      if (Lr) return (0, Kr.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, Kr.jsx)(Rr.d, {})
      });
      return (0, Kr.jsxs)("div", {
        className: Er()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: Sr
        }),
        children: [Sr && (0, Kr.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, Kr.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, Kr.jsx)(Xr.e, {
              name: "check"
            }), (0, Kr.jsx)(hr.d, {})]
          }), (0, Kr.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: Zr("thumbnail:thumbnailUploaded")
          })]
        }), (0, Kr.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Zr("thumbnail:uploadThumbnail")
        }), (0, Kr.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, Kr.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, Kr.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: Zr("thumbnail:chooseImage", {
                maxSizeKb: Gr
              })
            }), (0, Kr.jsx)(Mr, {
              schematicId: Wr,
              hasReadUploadPolicy: Nr,
              onPolicyValidationError: () => {
                Dr(!0)
              },
              onThumbnailReady: async (rr, Wr, or) => {
                await Vr(rr, Wr, or), Br(!0), pr.current = setTimeout(xr, Jr)
              }
            })]
          }), (0, Kr.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, Kr.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: Zr("thumbnail:uploadPolicy")
            }), (0, Kr.jsx)(br.b, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, Kr.jsxs)("label", {
              className: Er()("ThumbnailUploadCheckbox Policy", {
                ValidationError: zr && !Nr
              }),
              children: [(0, Kr.jsx)("input", {
                type: "checkbox",
                checked: Nr,
                onChange: rr => {
                  Ur(rr.target.checked)
                }
              }), Zr("thumbnail:agreeToUploadPolicy")]
            }), zr && !Nr && (0, Kr.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: Zr("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function Hr(rr) {
      let {
        imageUrl: Wr,
        thumbnailName: or,
        onClose: mr
      } = rr;
      const {
        t: xr
      } = (0, dr.v)();
      return (0, Kr.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Kr.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: xr("thumbnail:deleteThumbnail")
        }), (0, Kr.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Wr && (0, Kr.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Wr,
            alt: or
          }), (0, Kr.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: or
          })]
        }), (0, Kr.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: xr("thumbnail:deleteThumbnailConfirmation")
        }), (0, Kr.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Kr.jsxs)(Vr.T, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => mr(!0),
            children: [(0, Kr.jsx)(Xr.e, {
              name: "trash-can"
            }), " ", xr("general:delete")]
          }), (0, Kr.jsx)(Vr.g, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => mr(!1),
            children: xr("general:cancel")
          })]
        })]
      })
    }
    var ur = or(128);
    const Tr = ["thumbnail:policyFollowGuidelines"],
      Yr = {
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
          policyRows: Tr,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Tr,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Tr,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function sr(rr) {
      let {
        rejectedThumbnails: Wr,
        isAcknowledging: or,
        onAcknowledge: mr
      } = rr;
      const {
        t: xr
      } = (0, dr.v)();
      return (0, Kr.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Kr.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: xr("thumbnail:rejectedByModerators")
        }), Wr.map((rr => (0, Kr.jsx)(yr, {
          rejected: rr
        }, rr.thumbnail.id))), (0, Kr.jsx)(Vr.n, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: mr,
          disabled: or,
          children: or ? (0, Kr.jsx)(Rr.d, {}) : xr("thumbnail:gotIt")
        })]
      })
    }

    function yr(rr) {
      var Wr;
      let {
        rejected: {
          thumbnail: or,
          rejection: mr
        }
      } = rr;
      const {
        t: xr
      } = (0, dr.v)(), Vr = null !== (Wr = (0, ur.d)(Yr, mr.policyId)) && void 0 !== Wr ? Wr : Yr["custom-game-bad-thumbnail"], Zr = new Date(mr.at).toLocaleDateString();
      return (0, Kr.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Kr.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== or.preview && (0, Kr.jsx)("img", {
            src: or.preview,
            alt: or.name
          }), null === or.preview && (0, Kr.jsx)(Xr.e, {
            name: "image-slash"
          })]
        }), (0, Kr.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Kr.jsx)("div", {
            className: "RejectedThumbnailName",
            children: or.name
          }), (0, Kr.jsx)("div", {
            children: null !== mr.gameName ? xr("thumbnail:rejectedGameAndDate", {
              game: mr.gameName,
              date: Zr
            }) : Zr
          }), null !== mr.reason && (0, Kr.jsx)("div", {
            children: xr("creatorModeration:moderatorNote", {
              reason: mr.reason
            })
          }), Vr.policyRows.length > 0 && (0, Kr.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Vr.policyRows.map((rr => (0, Kr.jsxs)("li", {
              children: [(0, Kr.jsx)(Xr.e, {
                name: "x"
              }), (0, Kr.jsx)("span", {
                children: xr(rr)
              })]
            }, rr)))
          }), (0, Kr.jsxs)("div", {
            children: [null !== Vr.example && null === mr.reason && `${xr(Vr.example)} `, xr(Vr.fix)]
          })]
        })]
      })
    }
    var ir = or(1343);

    function Pr(rr) {
      return null !== rr.preview ? rr.preview : rr.approved ? `${ir.clientSideServerUrls.s3Url}/${(0,Cr.g)(rr.id)}` : null
    }

    function jr(rr) {
      return null !== rr.pendingKey ? {
        pendingKey: rr.pendingKey
      } : {
        thumbnailId: rr.id
      }
    }

    function rW(rr) {
      var Wr, or;
      let {
        schematicData: Zr,
        updateSchematicData: gr,
        publishFormEnabled: nr,
        onClose: Sr
      } = rr;
      const {
        t: Br
      } = (0, dr.v)(), {
        userContext: Nr,
        isUserContextUpdating: Ur
      } = (0, wr.d)(), zr = (0, fr.d)(), [Dr, pr] = (0, mr.useState)([]), [Lr, lr] = (0, mr.useState)([]), [Qr, Fr] = (0, mr.useState)(!0), [ar, Cr] = (0, mr.useState)(!1), [kr, hr] = (0, mr.useState)(null !== (Wr = Zr.customThumbnailId) && void 0 !== Wr ? Wr : null), [cr, br] = (0, mr.useState)(null), Gr = (0, mr.useRef)(null !== (or = Zr.customThumbnailId) && void 0 !== or ? or : null), tr = (0, mr.useRef)(0), er = (0, mr.useRef)(null), Ir = (0, mr.useRef)(null), vr = (0, mr.useRef)(null), Mr = (0, mr.useRef)(!1);

      function Jr(rr, Wr) {
        vr.current && (clearTimeout(vr.current), vr.current = null), br(rr), null !== rr && Wr && (vr.current = setTimeout((() => {
          br(null), vr.current = null
        }), 5e3))
      }(0, mr.useEffect)((() => () => {
        clearTimeout(Ir.current), clearTimeout(vr.current)
      }), []);
      const ur = (0, mr.useCallback)((() => {
        Fr(!0), Ar.e.getOwnedThumbnails(Nr).then((rr => {
          const Wr = [],
            or = [];
          for (const mr of rr.thumbnails) mr.rejection ? Wr.push({
            thumbnail: mr,
            rejection: mr.rejection
          }) : or.push(mr);
          Wr.sort(((rr, Wr) => Wr.rejection.at - rr.rejection.at)), or.sort(((rr, Wr) => {
            const or = rr.approved ? 1 : 0,
              mr = (Wr.approved ? 1 : 0) - or;
            return 0 !== mr ? mr : Wr.lastUpdatedAt - rr.lastUpdatedAt
          })), lr(Wr), pr(or)
        })).catch((rr => {
          console.error("Failed to fetch thumbnails:", rr)
        })).finally((() => {
          Fr(!1)
        }))
      }), [Nr]);
      async function Tr(rr, Wr, or) {
        return Ar.e.uploadSchematicThumbnail(Nr, rr, Wr, or).then((() => {
          Jr({
            text: Br("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), ur()
        }))
      }

      function Yr() {
        tr.current = Date.now(), Ir.current = null;
        const rr = er.current;
        er.current = null, Jr({
          text: Br("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Ar.e.setSchematicThumbnail(Nr, Zr.schematicId, rr).then((() => {
          zr.current && (Jr({
            text: Br("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Gr.current = rr, gr("customThumbnailId", rr), gr("customThumbnailBlurhash", void 0), gr("customThumbnailVariants", void 0))
        })).catch((rr => {
          zr.current && (Jr({
            text: rr.errorMessageForUser ? Br(rr.errorMessageForUser, rr.errorMessageTranslationParams) : Br("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), hr(Gr.current))
        }))
      }

      function yr(rr) {
        hr(rr), er.current = rr;
        const Wr = Date.now() - tr.current;
        Wr >= 1e3 ? Yr() : (Jr({
          text: Br("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Ir.current || (Ir.current = setTimeout((() => {
          Yr()
        }), 1e3 - Wr)))
      }
      return (0, mr.useEffect)((() => {
        !1 === Ur && ur()
      }), [Ur, ur]), (0, Kr.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Kr.jsxs)("div", {
          className: "SectionTitle",
          children: [Br("thumbnail:gameThumbnail"), cr && (0, Kr.jsx)("span", {
            className: Er()("ThumbnailActionMsg", `ThumbnailActionMsg--${cr.type}`),
            children: cr.text
          })]
        }), (0, Kr.jsxs)("div", {
          className: "SectionBody",
          children: [Lr.length > 0 && (0, Kr.jsx)(sr, {
            rejectedThumbnails: Lr,
            isAcknowledging: ar,
            onAcknowledge: async function() {
              Cr(!0);
              const rr = await Promise.allSettled(Lr.map((rr => {
                let {
                  thumbnail: Wr
                } = rr;
                return Ar.e.deleteSchematicThumbnail(Nr, jr(Wr))
              })));
              if (!zr.current) return;
              Cr(!1);
              const Wr = rr.filter((rr => "rejected" === rr.status));
              Wr.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Wr), Jr({
                text: Br("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), ur()
            }
          }), (0, Kr.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Kr.jsxs)("div", {
              className: Er()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === kr
              }),
              onClick: () => yr(null),
              children: [(0, Kr.jsx)(Or.e, {
                game: {
                  schematicId: Zr.schematicId,
                  imageBlurhash: Zr.imageBlurhash
                }
              }), (0, Kr.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Br("general:default")
              })]
            }), Qr && (0, Kr.jsx)(Rr.d, {}), Dr.map((rr => {
              var Wr;
              const or = Pr(rr);
              return (0, Kr.jsxs)("div", {
                className: Er()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: rr.approved && kr === rr.id,
                  ThumbnailGridItemPending: !rr.approved
                }),
                onClick: () => {
                  rr.approved && yr(rr.id)
                },
                children: [null !== or && (0, Kr.jsx)("img", {
                  src: or,
                  alt: rr.name
                }), (0, Kr.jsx)(Vr.T, {
                  className: "ThumbnailDeleteButton",
                  onClick: Wr => async function(rr, Wr) {
                    rr.stopPropagation();
                    const or = await xr.NotificationProvider.showCustomPopup({
                        body: rr => (0, Kr.jsx)(Hr, {
                          imageUrl: Pr(Wr),
                          thumbnailName: Wr.name,
                          onClose: Wr => {
                            Wr && (Mr.current = !0), rr()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: Sr
                      }).getResult(),
                      mr = Mr.current;
                    Mr.current = !1, mr && !0 === or && (zr.current && Jr({
                      text: Br("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Ar.e.deleteSchematicThumbnail(Nr, jr(Wr)).then((() => {
                      zr.current && (Jr({
                        text: Br("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Wr.id && Gr.current === Wr.id && yr(null), ur())
                    })).catch((rr => {
                      zr.current && Jr({
                        text: rr.errorMessageForUser ? Br(rr.errorMessageForUser, rr.errorMessageTranslationParams) : Br("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Wr, rr),
                  children: (0, Kr.jsx)(Xr.e, {
                    name: "trash-can"
                  })
                }), rr.approved && (0, Kr.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: rr.name
                }), !rr.approved && (0, Kr.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Kr.jsx)(Xr.e, {
                    name: "hourglass-clock"
                  })
                }), !rr.approved && (0, Kr.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [rr.name, (0, Kr.jsx)("br", {}), Br("thumbnail:pendingApproval")]
                })]
              }, null !== (Wr = rr.id) && void 0 !== Wr ? Wr : rr.pendingKey)
            })), (0, Kr.jsxs)("div", {
              className: Er()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !nr
              }),
              onClick: () => {
                nr && function(rr) {
                  let {
                    schematicId: Wr,
                    ownedThumbnailCount: or,
                    onThumbnailReady: mr,
                    onClose: Vr
                  } = rr;
                  xr.NotificationProvider.showCustomPopup({
                    body: rr => (0, Kr.jsx)(qr, {
                      schematicId: Wr,
                      ownedThumbnailCount: or,
                      onClose: rr,
                      onThumbnailReady: mr
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Vr,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Zr.schematicId,
                  ownedThumbnailCount: Dr.length,
                  onThumbnailReady: Tr,
                  onClose: Sr
                })
              },
              children: [(0, Kr.jsx)(Xr.e, {
                name: "plus"
              }), (0, Kr.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Br("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var WW = or(2670),
      oW = or(7195),
      mW = or(7198),
      xW = or(7204);

    function VW(rr) {
      let {
        schematicData: Wr,
        setTexturePack: or,
        initializeTexturePack: xr,
        publishFormEnabled: Vr
      } = rr;
      const {
        t: Zr
      } = (0, dr.v)(), [Rr, gr] = (0, mr.useState)(null), [Xr, nr] = (0, mr.useState)(null), [Sr, Br] = (0, mr.useState)(!1), Nr = (0, fr.d)(), Ur = Vr && !Sr, zr = Wr.customTexturePackKey;

      function Dr(rr) {
        var Wr;
        gr(rr.metaData.id), nr(null !== (Wr = rr.metaData.fromFolderName) && void 0 !== Wr ? Wr : null), (rr.metaData.id !== WW.p.CUSTOM || rr.metaData.fromFolderName) && or(rr)
      }
      return (0, mr.useEffect)((() => {
        zr && (Br(!0), (0, oW.c)(zr).then((rr => {
          var Wr;
          Nr.current && (rr ? (gr(rr.metaData.id), nr(null !== (Wr = rr.metaData.fromFolderName) && void 0 !== Wr ? Wr : null), xr(rr)) : console.error(`No texture pack at ${zr}`))
        })).catch((rr => {
          console.error("Error fetching texture pack: ", rr)
        })).finally((() => {
          Br(!1)
        })))
      }), [zr, xr, Nr]), (0, Kr.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Kr.jsx)("div", {
          className: "SectionTitle",
          children: Zr("customTexturePack:customTexturePack")
        }), (0, Kr.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Kr.jsx)("div", {
            className: Er()("TexturePack", {
              Selected: null === Rr && !Sr,
              Disabled: !Ur
            }),
            onClick: () => {
              Ur && (gr(null), or(null), nr(null))
            },
            children: (0, Kr.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(WW.p).map((rr => (0, Kr.jsx)(mW.d, {
            id: rr,
            isSelected: rr === Rr,
            setSelected: Dr,
            disabled: !Ur
          }, rr)))]
        }), Rr === WW.p.CUSTOM && (0, Kr.jsx)(xW.b, {
          folderName: Xr,
          onTexturePackUpdated: Dr,
          disabled: !Ur,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var ZW = or(7237);

    function dW(rr) {
      var Wr;
      let {
        gameCategory: or,
        setGameCategory: mr,
        disabled: xr
      } = rr;
      const Zr = null !== (Wr = (0, Br.$)(or)) && void 0 !== Wr ? Wr : "other";
      return (0, Kr.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Kr.jsx)(zr.h, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: xr,
          children: (0, Kr.jsx)(Dr.e, {
            options: Br.T.map((rr => ({
              value: rr,
              label: Br.S[rr]
            }))),
            value: Zr,
            onChange: rr => {
              rr.value !== Zr && mr(Br.N[rr.value][0])
            }
          })
        }), (0, Kr.jsx)(zr.h, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: xr,
          children: (0, Kr.jsx)("div", {
            className: "GameCategoryOptions",
            children: Br.N[Zr].map((rr => (0, Kr.jsx)(Vr.cb, {
              active: rr === or,
              onClick: () => {
                mr(rr)
              },
              children: (0, Br.Z)(rr)
            }, rr)))
          })
        })]
      })
    }
    var RW = or(7155);

    function gW(rr) {
      let {
        editor: Wr,
        onClose: or
      } = rr;
      const {
        t: mr
      } = (0, dr.v)(), {
        schematicData: xr,
        updateSchematicData: Vr,
        publishFormEnabled: Rr,
        formEnabled: gr
      } = Wr;
      return (0, Kr.jsxs)(Kr.Fragment, {
        children: [(0, Kr.jsxs)(Lr, {
          icon: "pen-to-square",
          title: mr("worldBuilder:basicsSection"),
          disabled: !gr,
          children: [(0, Kr.jsx)(lr, {
            label: mr("general:name"),
            caption: mr("worldBuilder:schematicNameTagsHint"),
            children: (0, Kr.jsx)(Zr.e, {
              className: "SchematicPageName",
              defaultValue: xr.name,
              onValueChange: rr => Vr("name", rr),
              placeholderText: mr("worldBuilder:schematicNamePlaceholder"),
              maxLength: nr.ab
            })
          }), (0, Kr.jsx)(lr, {
            label: mr("general:description"),
            children: (0, Kr.jsx)(Zr.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: xr.description,
              onValueChange: rr => Vr("description", rr),
              placeholderText: mr("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: nr.Z
            })
          }), (0, Kr.jsx)(dW, {
            gameCategory: xr.gameCategory,
            setGameCategory: rr => Vr("gameCategory", rr),
            disabled: !Rr
          }), !0 === xr.gamePublished && (0, Kr.jsx)(rW, {
            schematicData: xr,
            updateSchematicData: Vr,
            publishFormEnabled: Rr,
            onClose: function() {
              null === or || void 0 === or || or()
            }
          }), (0, Kr.jsx)(RW.d, {})]
        }), (0, Kr.jsx)(Fr, {
          schematicData: xr,
          updateSchematicData: Vr,
          publishFormEnabled: Rr,
          formEnabled: gr
        }), !0 === xr.gamePublished && (0, Kr.jsx)(Lr, {
          icon: "palette",
          title: mr("worldBuilder:texturePackSection"),
          disabled: !gr,
          children: (0, Kr.jsx)(VW, {
            schematicData: xr,
            setTexturePack: Wr.setTexturePack,
            initializeTexturePack: Wr.initializeTexturePack,
            publishFormEnabled: Rr
          })
        })]
      })
    }

    function XW(rr) {
      let {
        editor: Wr
      } = rr;
      const {
        t: or
      } = (0, dr.v)(), {
        schematicData: mr,
        formEnabled: xr,
        hasUnsavedChanges: Zr,
        publishSuspendedUntil: nr
      } = Wr, Sr = (0, cr.l)(), Er = !0 === mr.gamePublished ? nr : null, Br = xr && Zr && null === Er;
      return (0, Kr.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Er && (0, Kr.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: Sr(Er)
        }), xr && Zr && null === Er && (0, Kr.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Kr.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), or("worldBuilder:unsavedChanges")]
        }), (0, Kr.jsx)(gr.e, {
          tooltipInner: (0, Kr.jsx)("div", {
            className: "SaveButtonTooltip",
            children: or(xr && !Zr ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Kr.jsxs)(Vr.e, {
            className: "SaveChangesButton",
            onClick: () => Wr.saveSchematic(mr.gamePublished),
            disabled: !Br,
            children: [(0, Kr.jsxs)("span", {
              className: xr ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Kr.jsx)(Xr.e, {
                name: "wrench"
              }), " ", or("worldBuilder:saveChanges")]
            }), !xr && (0, Kr.jsx)(Rr.d, {})]
          })
        })]
      })
    }

    function nW(rr) {
      let {
        schematic: Wr,
        onSchematicUpdate: or,
        onClose: xr,
        inSourceWorld: Zr,
        presetGameCategory: Rr
      } = rr;
      const {
        t: gr
      } = (0, dr.v)();

      function Xr() {
        null === xr || void 0 === xr || xr()
      }
      const nr = (0, ZW.b)(Wr, {
        onNavigateAway: Xr,
        inSourceWorld: Zr,
        presetGameCategory: Rr
      });
      return (0, mr.useEffect)((() => {
        null === or || void 0 === or || or(nr.schematicData)
      }), [nr.schematicData, or]), (0, Kr.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Kr.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Kr.jsx)(Vr.b, {
            onClick: Xr,
            children: gr("worldBuilder:back")
          }), (0, Kr.jsx)(Lr, {
            icon: "rocket-launch",
            title: gr("worldBuilder:actionsSection"),
            disabled: !nr.formEnabled,
            children: (0, Kr.jsx)(ar.c, {
              editor: nr
            })
          }), (0, Kr.jsx)(gW, {
            editor: nr,
            onClose: Xr
          })]
        }), (0, Kr.jsx)(XW, {
          editor: nr
        })]
      })
    }

    function SW(rr) {
      let {
        schematic: Wr,
        onSchematicUpdate: or,
        onClose: mr,
        inSourceWorld: Vr,
        presetGameCategory: Zr
      } = rr;
      xr.NotificationProvider.showCustomPopup({
        body: rr => (0, Kr.jsx)(nW, {
          schematic: Wr,
          onSchematicUpdate: or,
          onClose: rr,
          inSourceWorld: Vr,
          presetGameCategory: Zr
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: mr,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7147: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Er
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1329),
      Zr = or(1644),
      dr = or(1733),
      Rr = or(1618),
      gr = or(1743),
      Xr = or(7155),
      nr = or(7167),
      Sr = or(1425);

    function Er(rr) {
      let {
        editor: Wr,
        className: or,
        publishRefusal: mr = null
      } = rr;
      const {
        t: Er
      } = (0, Vr.v)(), {
        schematicData: Br,
        formEnabled: Nr,
        publishFormEnabled: Ur,
        publishSuspendedUntil: zr
      } = Wr, Dr = !Nr || !Ur, pr = (0, nr.l)();
      return (0, Sr.jsxs)("div", {
        className: xr()("PublishButtonContainer", or),
        children: [Wr.canEditSourceWorld && (0, Sr.jsxs)(dr.e, {
          onClick: Wr.editSourceWorld,
          disabled: !Nr,
          children: [(0, Sr.jsx)(Zr.e, {
            name: "edit"
          }), " ", Er("worldBuilder:editSourceWorld")]
        }), !Br.gamePublished && (0, Sr.jsx)(Rr.e, {
          tooltipInner: (0, Sr.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== mr && void 0 !== mr ? mr : Er("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Sr.jsxs)(dr.n, {
            onClick: () => Wr.saveSchematic(!0),
            disabled: Dr || null !== mr || null !== zr,
            children: [(0, Sr.jsx)(Zr.e, {
              name: "rocket-launch"
            }), " ", Er("worldBuilder:publishAsGame"), " ", (0, Sr.jsx)(Zr.e, {
              name: "info-circle"
            })]
          })
        }), !0 === Br.gamePublished && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsx)(Rr.e, {
            tooltipInner: (0, Sr.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Er("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Sr.jsxs)(dr.T, {
              onClick: Wr.unpublishSchematic,
              disabled: Dr,
              children: [(0, Sr.jsx)(Zr.e, {
                name: "rocket-launch"
              }), " ", Er("worldBuilder:unpublishAsGame"), " ", (0, Sr.jsx)(Zr.e, {
                name: "info-circle"
              })]
            })
          }), (0, Sr.jsxs)(dr.e, {
            onClick: Wr.playGame,
            disabled: Dr,
            children: [(0, Sr.jsx)(Zr.e, {
              name: "joystick"
            }), " ", Er("general:playGame")]
          })]
        }), !Nr && (0, Sr.jsx)(gr.d, {
          loaderType: "Secondary"
        }), !Br.gamePublished && null !== zr && (0, Sr.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: pr(zr)
        }), Wr.askingPublishingPolicy && (0, Sr.jsx)(Xr.c, {
          onAnswer: Wr.answerPublishingPolicy
        })]
      })
    }
  },
  7106: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1644),
      Zr = or(1743),
      dr = or(4717),
      Rr = or(773),
      gr = or(4683),
      Xr = or(5864),
      nr = or(1425);

    function Sr(rr) {
      let {
        game: Wr
      } = rr;
      const or = (0, Rr.is99NightsCrazyGamesBundle)() ? "large" : "small",
        mr = (0, gr.g)(Wr, or),
        Sr = (0, dr.f)(mr),
        Er = void 0 !== Sr.blurhash;
      return (0, nr.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Sr.isLoading && !Er && (0, nr.jsx)(Zr.d, {
          loaderType: "Secondary"
        }), !Sr.failed && (null !== Sr.src || Er) && (0, nr.jsx)("div", {
          className: xr()("SchematicImage", Xr.h, {
            SchematicImageFadeIn: Sr.fadeIn && !Er
          }),
          style: (0, Xr.d)(Sr),
          children: (0, nr.jsx)(Xr.b, {
            image: Sr
          })
        }), Sr.failed && (0, nr.jsx)("div", {
          className: "SchematicImageError",
          children: (0, nr.jsx)(Vr.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7195: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      d: () => Vr
    });
    var mr = or(1343),
      xr = or(1793);
    async function Vr(rr, Wr) {
      try {
        return await xr.e.getGame(rr, Wr, !0)
      } catch (or) {
        if ((0, xr.g)(or)) throw or;
        return console.error("Failed to get game, asking again", or), await xr.e.getGame(rr, Wr, !0)
      }
    }
    async function Zr(rr) {
      const Wr = await fetch(`${mr.clientSideServerUrls.s3Url}/${rr}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Wr.status || 403 === Wr.status) return null;
      if (!Wr.ok) throw new Error(`Failed to download the texture pack (${Wr.status})`);
      return await Wr.json()
    }
  },
  7167: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      h: () => Rr,
      l: () => gr
    });
    var mr = or(68),
      xr = or(1793),
      Vr = or(1329),
      Zr = or(1267);

    function dr() {
      let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Wr
      } = (0, Zr.d)(), [or, Vr] = (0, mr.useState)((() => ({
        loading: rr && Wr.isLoggedIn(),
        eligibility: null
      })));
      if ((0, mr.useEffect)((() => {
          if (!rr || !Wr.isLoggedIn()) return void Vr({
            loading: !1,
            eligibility: null
          });
          let or = !1;
          return xr.e.getCreatorEligibility(Wr).then((rr => {
            or || Vr({
              loading: !1,
              eligibility: rr
            })
          })).catch((rr => {
            console.warn("Failed to load creator eligibility", rr), or || Vr({
              loading: !1,
              eligibility: null
            })
          })), () => {
            or = !0
          }
        }), [Wr, rr]), null === or.eligibility) return or;
      const dr = Date.now(),
        {
          thumbnailUploadWait: Rr,
          publishSuspendedUntil: gr
        } = or.eligibility;
      return {
        loading: or.loading,
        eligibility: {
          thumbnailUploadWait: null !== Rr && Rr.until > dr ? Rr : null,
          publishSuspendedUntil: null !== gr && gr > dr ? gr : null
        }
      }
    }

    function Rr() {
      const {
        t: rr,
        selectedLanguage: Wr
      } = (0, Vr.v)();
      return (or, mr) => rr(or, {
        date: (0, Vr.d)(Wr.code, or, mr, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function gr() {
      const {
        t: rr,
        selectedLanguage: Wr
      } = (0, Vr.v)();
      return or => {
        const mr = "worldBuilder:publishSuspended";
        return rr(mr, {
          date: (0, Vr.d)(Wr.code, mr, or, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7237: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => pr
    });
    var mr = or(68),
      xr = or(119),
      Vr = or(707),
      Zr = or(684),
      dr = or(3684),
      Rr = or(1842),
      gr = or(20),
      Xr = or(2321),
      nr = or(1793),
      Sr = or(2713),
      Er = or(1604),
      Br = or(1933),
      Nr = or(1267),
      Ur = or(1806),
      zr = or(7167);

    function Dr(rr, Wr) {
      return {
        schematicId: rr.schematicId,
        name: rr.name,
        description: rr.description,
        gamePublished: Wr,
        gameCategory: rr.gameCategory,
        defaultGamemode: rr.defaultGamemode,
        voidDeathHeight: rr.voidDeathHeight,
        disableKeepInventory: rr.disableKeepInventory,
        disableTpRequests: rr.disableTpRequests,
        disableLobbySpawn: rr.disableLobbySpawn,
        disableMobs: rr.disableMobs,
        disableSpawnProtection: rr.disableSpawnProtection,
        disableFallDamage: rr.disableFallDamage,
        worldBorder: rr.worldBorder,
        hideLobbyCode: rr.hideLobbyCode,
        enableSmpMarketplace: rr.enableSmpMarketplace,
        enableSurvivalGuns: rr.enableSurvivalGuns,
        enableSpawnReset: rr.enableSpawnReset,
        enableDayNight: rr.enableDayNight,
        persistWorld: rr.persistWorld,
        persistInventory: rr.persistInventory
      }
    }

    function pr(rr) {
      var Wr, or;
      let {
        onNavigateAway: pr,
        inSourceWorld: Kr = !1,
        canManage: Lr = !0,
        presetGameCategory: lr = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Qr
      } = (0, Nr.d)(), Fr = (0, Ur.useNavigatePreserveSearch)(), [ar, Cr] = (0, mr.useState)({
        ...rr,
        gameCategory: null !== lr && void 0 !== lr ? lr : rr.gameCategory
      }), [Ar, fr] = (0, mr.useState)("Enter"), [wr, Or] = (0, mr.useState)(void 0), [kr, hr] = (0, mr.useState)(!1), cr = (0, mr.useRef)(Dr(rr, rr.gamePublished)), br = (0, mr.useRef)(void 0), Gr = "Enter" === Ar, tr = null !== (Wr = null === (or = (0, zr.d)(Lr).eligibility) || void 0 === or ? void 0 : or.publishSuspendedUntil) && void 0 !== Wr ? Wr : null, er = Qr.playerHasRank("developer") || Qr.playerHasRank("admin") || "Enter" === Ar && !1 !== ar.schematicContainsSpawnBlock, Ir = void 0 !== wr && wr !== br.current || JSON.stringify(Dr(ar, ar.gamePublished)) !== JSON.stringify(cr.current);

      function vr(rr, Wr) {
        Cr((or => ({
          ...or,
          [rr]: Wr
        })))
      }
      const Mr = (0, mr.useCallback)((rr => {
        br.current = rr, Or(rr)
      }), []);

      function Jr() {
        return (0, Rr.u)((0, Vr.s)(ar.schematicId), ar)
      }

      function qr(rr, Wr) {
        fr("Loading");
        const or = Dr(ar, rr),
          mr = wr !== br.current ? wr : void 0;
        nr.e.updateSchematic(Qr, or, mr, Wr).then((Wr => {
          let {
            customTexturePackKey: mr
          } = Wr;
          fr("Success"), vr("customTexturePackKey", mr), cr.current = or, br.current = void 0, Or(void 0), !rr || ar.gamePublished || pr || Br.i.showGamePublished(ar.name, Jr()), setTimeout((() => {
            vr("gamePublished", rr), fr("Enter")
          }), 1e3)
        })).catch((rr => {
          if (rr instanceof Zr.e && rr.errorMessageForUser === dr.G && void 0 === Wr) return fr("Enter"), void hr(!0);
          var or;
          (console.error("Failed to save schematic:", rr), fr("Error"), rr instanceof Zr.e && rr.errorMessageForUser) && Er.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: rr.errorMessageForUser,
            textOpts: {
              subtitle: null !== (or = rr.errorMessageTranslationParams) && void 0 !== or ? or : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            fr("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: ar,
        updateSchematicData: vr,
        setTexturePack: Or,
        initializeTexturePack: Mr,
        updateState: Ar,
        formEnabled: Gr,
        publishFormEnabled: er,
        hasUnsavedChanges: Ir,
        publishSuspendedUntil: tr,
        canEditSourceWorld: !Kr,
        saveSchematic: qr,
        unpublishSchematic: function() {
          Er.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((rr => {
            !0 === rr && qr(!1)
          }))
        },
        askingPublishingPolicy: kr,
        answerPublishingPolicy: function(rr) {
          hr(!1), rr && qr(!0, dr.I)
        },
        editSourceWorld: function() {
          fr("Loading"), Sr.d.getSourceWorld(ar.schematicId).then((rr => {
            Xr.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, gr.o)("other"), Fr((0, xr.b)("classic", rr)), null === pr || void 0 === pr || pr()
          })).catch((rr => {
            console.error("Failed to get source world:", rr), fr("Error"), setTimeout((() => {
              fr("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Xr.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Fr(Jr()), null === pr || void 0 === pr || pr()
        }
      }
    }
  },
  7204: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Ur
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(7172),
      dr = or(1743),
      Rr = or(1329),
      gr = or(5513),
      Xr = or(5642),
      nr = or(1644),
      Sr = or(5515),
      Er = or(7210),
      Br = or(7218),
      Nr = or(1425);

    function Ur(rr) {
      let {
        folderName: Wr,
        onTexturePackUpdated: xr,
        disabled: Ur = !1,
        maxFileSizeMb: zr,
        packOwner: Dr
      } = rr;
      const {
        t: pr
      } = (0, Rr.v)(), [Kr, Lr] = (0, mr.useState)(!1), [lr, Qr] = (0, mr.useState)(null), [Fr, ar] = (0, mr.useState)(null), Cr = (0, mr.useRef)(null);
      async function Ar(rr) {
        Lr(!0);
        try {
          const Wr = await (0, gr.p)(rr);
          if ("customGame" === Dr && (0, Xr.j)(Wr)) return void Qr(pr(Xr.b));
          if (void 0 !== zr) {
            const rr = JSON.stringify(Wr).length / 1048576;
            if (rr > zr) return void Qr(pr("customTexturePack:packTooBig", {
              size: rr.toFixed(1),
              max: zr
            }))
          }
          Qr(null), ar(null), xr(Wr), Cr.current = Wr,
            function(rr, Wr) {
              const mr = rr.modelOverrides;
              mr && Promise.all([or.e(267), or.e(266)]).then((() => or(37617))).then((or => {
                let {
                  packDisplayName: xr,
                  refusedPackModels: Vr,
                  packModelSummary: Zr
                } = or;
                const dr = xr(rr.metaData);
                Wr(Zr(dr, Vr(dr, mr, !1)))
              })).catch((rr => {
                console.error("Checking the texture pack's models failed:", rr)
              }))
            }(Wr, (rr => {
              Cr.current === Wr && ar(rr)
            }))
        } catch (Wr) {
          if (Wr instanceof Sr.b) {
            const rr = "customTexturePack:invalidPack" !== Wr.translationKey || (0, Br.d)() ? Wr.translationKey : "customTexturePack:invalidPackZip";
            Qr((0, Er.i)(pr, rr, Wr.params))
          } else console.error("Couldn't read the texture pack", Wr), Qr(pr("customTexturePack:errorTitle"))
        } finally {
          Lr(!1)
        }
      }
      const {
        getRootProps: fr,
        getInputProps: wr,
        isDragActive: Or,
        open: kr
      } = (0, Zr.e)({
        onDrop: Ar,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ur
      });
      return (0, Nr.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Nr.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [pr("settingsMenu:customTextureWarning"), ".", (0, Nr.jsx)("br", {}), pr("settingsMenu:viewDocumentation"), ":", " ", (0, Nr.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), lr && (0, Nr.jsxs)("div", {
          className: "CustomTextureError",
          children: [pr("general:error"), ": ", lr]
        }), Fr && (0, Nr.jsx)("div", {
          className: "CustomTextureError",
          children: Fr
        }), (0, Nr.jsxs)("div", {
          ...fr({
            className: Vr()("CustomTextureFolderUpload", {
              ActiveDrag: Or,
              Disabled: Ur
            })
          }),
          children: [(0, Nr.jsx)("input", {
            ...wr({
              webkitdirectory: "true"
            })
          }), Kr && (0, Nr.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Nr.jsx)(dr.d, {})
          }), !Kr && !Or && Wr && (0, Nr.jsxs)(Nr.Fragment, {
            children: [(0, Nr.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Nr.jsx)(nr.e, {
                name: "folder-image"
              })
            }), (0, Nr.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Wr
            })]
          }), !Kr && (Or || !Wr) && (0, Nr.jsxs)(Nr.Fragment, {
            children: [(0, Nr.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Nr.jsx)(nr.e, {
                name: "up-from-bracket"
              })
            }), (0, Nr.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: pr((0, Br.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Kr && (0, Nr.jsx)(Br.c, {
            disabled: Ur,
            openFolderPicker: kr,
            onFiles: rr => {
              Ar(rr)
            }
          })]
        })]
      })
    }
  },
  7218: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr,
      d: () => gr
    });
    var mr = or(68),
      xr = or(1733),
      Vr = or(1329),
      Zr = or(103),
      dr = or(5465),
      Rr = or(1425);

    function gr() {
      return !(0, Zr.isMobile)()
    }

    function Xr(rr) {
      let {
        disabled: Wr,
        openFolderPicker: or,
        onFiles: Zr
      } = rr;
      const {
        t: Xr
      } = (0, Vr.v)(), nr = (0, mr.useRef)(null);
      return (0, Rr.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Rr.jsx)("input", {
          ref: nr,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(rr) {
            const Wr = Array.from(rr.target.files);
            rr.target.value = "", Zr(Wr)
          }
        }), gr() && (0, Rr.jsx)(xr.e, {
          disabled: Wr,
          onClick: or,
          children: Xr("general:chooseFolder")
        }), (0, Rr.jsx)(xr.e, {
          disabled: Wr,
          onClick: () => {
            (0, dr.g)(nr.current)
          },
          children: Xr("general:chooseZip")
        })]
      })
    }
  },
  7198: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Br,
      d: () => Nr
    });
    var mr = or(5513),
      xr = or(2670),
      Vr = or(68),
      Zr = or(1247),
      dr = or.n(Zr),
      Rr = or(1743),
      gr = or(5505),
      Xr = or(1604),
      nr = or(7204),
      Sr = or(7224),
      Er = or(1425);

    function Br() {
      var rr;
      const [, Wr] = (0, Vr.useReducer)((rr => rr + 1), 0);

      function or(rr) {
        gr.c.setFromJson(rr, "player");
        const or = gr.c.saveTexturePack(),
          mr = gr.c.toJson();
        or.then((rr => {
          rr && (0, Sr.b)(mr)
        })), Wr()
      }
      async function Zr(rr) {
        if (gr.c.getId() !== rr.metaData.id) {
          if (gr.c.getId() === xr.p.CUSTOM && gr.c.getFromFolderName()) {
            const rr = Xr.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await rr.getResult()) return
          }
          or(rr)
        }
      }
      const dr = mr.b,
        Rr = [dr, ...Object.values(xr.p).filter((rr => rr !== dr))];
      return (0, Er.jsx)(Er.Fragment, {
        children: (0, Er.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Er.jsx)("div", {
            className: "TexturePackList",
            children: Rr.map((rr => (0, Er.jsx)(Nr, {
              id: rr,
              isSelected: rr === gr.c.getId(),
              setSelected: Zr
            }, rr)))
          }), gr.c.getId() === xr.p.CUSTOM && (0, Er.jsx)(nr.b, {
            folderName: null !== (rr = gr.c.getFromFolderName()) && void 0 !== rr ? rr : null,
            onTexturePackUpdated: function(rr) {
              or(rr)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Nr(rr) {
      let {
        id: Wr,
        isSelected: or,
        setSelected: Zr,
        disabled: gr = !1
      } = rr;
      const [Xr, nr] = (0, Vr.useState)(!0), [Sr, Br] = (0, Vr.useState)(""), [Nr, Ur] = (0, Vr.useState)(""), [zr, Dr] = (0, Vr.useState)(""), pr = (0, Vr.useRef)({});
      return (0, Vr.useEffect)((() => {
        (0, mr.m)(Wr).then((rr => {
          var Wr;
          rr && (pr.current = rr, nr(!1), Br(pr.current.metaData.name), Ur(pr.current.metaData.author), Dr(null !== (Wr = pr.current.metaData.previewImage) && void 0 !== Wr ? Wr : ""))
        })).catch((rr => {
          console.warn(`Failed to fetch texture pack ${Wr}`, rr)
        }))
      }), [Wr]), (0, Er.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": gr || void 0,
        className: dr()("TexturePack", {
          Selected: or,
          Custom: Wr === xr.p.CUSTOM,
          Disabled: gr
        }),
        onClick: () => {
          Xr || gr || Zr(pr.current)
        },
        children: [(0, Er.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: zr ? `url(${zr})` : void 0
          }
        }), Xr && (0, Er.jsx)("div", {
          className: "TexturePackName",
          children: (0, Er.jsx)(Rr.d, {})
        }), !Xr && Sr && (0, Er.jsx)("div", {
          className: "TexturePackName",
          children: Sr
        }), !Xr && Nr && (0, Er.jsx)("div", {
          className: "TexturePackAuthor",
          children: Nr
        })]
      })
    }
  },
  7210: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      g: () => Zr,
      i: () => Vr
    });
    var mr = or(5205);
    const xr = [rr => rr.strict ? "strict" : "nonStrict", rr => rr.program];

    function Vr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const mr = {};
      for (const xr in or) mr[xr] = `\0${xr}\0`;
      return rr(Wr, mr).replace(/\0(\w+)\0/g, ((rr, Wr) => or[Wr]))
    }

    function Zr(rr) {
      return null === rr.file ? null : rr.line > 0 ? `${rr.file}:${rr.line}` : rr.file
    }

    function dr(rr) {
      const Wr = new Map(rr.map((rr => [Rr(rr).join("."), rr])));
      if (0 === Wr.size) return [];
      const or = Xr([...Wr.values()]);
      return 0 === or[0].length ? [] : or
    }

    function Rr(rr) {
      return xr.map((Wr => Wr(rr)))
    }
    const gr = xr.map((rr => new Set(mr.f.map(rr)).size));

    function Xr(rr) {
      const Wr = xr.map((Wr => new Set(rr.map(Wr)))),
        or = Wr.reduce(((rr, Wr) => rr * Wr.size), 1),
        mr = Wr.every(((rr, Wr) => 1 === rr.size || rr.size === gr[Wr]));
      if (or === rr.length && mr) return [xr.filter(((rr, or) => 1 === Wr[or].size)).map((Wr => Wr(rr[0])))];
      let Vr = null;
      for (let Zr = 0; Zr < xr.length; Zr++) {
        if (1 === Wr[Zr].size) continue;
        const or = nr(rr, xr[Zr]).flatMap(Xr);
        (null === Vr || or.length < Vr.length) && (Vr = or)
      }
      return Vr
    }

    function nr(rr, Wr) {
      const or = new Map;
      for (const xr of rr) {
        var mr;
        const rr = Wr(xr);
        or.set(rr, [...null !== (mr = or.get(rr)) && void 0 !== mr ? mr : [], xr])
      }
      return [...or.values()]
    }
  },
  7232: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return Zr(rr, Wr)
    }

    function xr(rr, Wr) {
      return Zr(Vr(rr), Vr(Wr))
    }

    function Vr(rr) {
      var Wr, or, mr, xr, Vr;
      return {
        textureOverrides: null !== (Wr = rr.textureOverrides) && void 0 !== Wr ? Wr : {},
        modelOverrides: null !== (or = rr.modelOverrides) && void 0 !== or ? or : {},
        skyBoxes: null !== (mr = rr.skyBoxes) && void 0 !== mr ? mr : {},
        customCss: null !== (xr = rr.customCss) && void 0 !== xr ? xr : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Vr = rr.animations) && void 0 !== Vr ? Vr : {}
      }
    }

    function Zr(rr, Wr) {
      if (rr === Wr) return !0;
      if ("object" !== typeof rr || "object" !== typeof Wr || null === rr || null === Wr || Array.isArray(rr) !== Array.isArray(Wr)) return !1;
      const or = rr,
        mr = Wr,
        xr = Object.keys(or);
      return xr.length === Object.keys(mr).length && xr.every((rr => Object.prototype.hasOwnProperty.call(mr, rr) && Zr(or[rr], mr[rr])))
    }
    or.d(Wr, {
      b: () => xr,
      c: () => mr
    })
  },
  7224: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      e: () => dr
    });
    var mr = or(2670),
      xr = or(7232);
    let Vr = null;

    function Zr(rr) {
      Vr = {
        pack: rr.metaData.id === mr.d ? null : rr
      }
    }

    function dr(rr) {
      return !(null === Vr || !(0, xr.c)(Vr.pack, rr)) && (Vr = null, !0)
    }
  },
  7133: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);