export const id = 124;
export const ids = [124];
export const modules = {
  6189: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Nr,
      f: () => Rr,
      j: () => yr
    });
    tr(6197);
    var pr = tr(1317),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(1595),
      br = (tr(72), tr(5429)),
      kr = tr(1554),
      Sr = tr(1423);

    function Rr(rr) {
      let {
        children: Lr,
        label: tr,
        className: sr,
        circleInfoText: br,
        disabled: Rr,
        onLabelClick: Nr
      } = rr;
      const {
        t: yr
      } = (0, pr.z)(), qr = (0, Sr.jsxs)("div", {
        className: Kr()("Label", {
          ClickableLabel: void 0 !== Nr
        }),
        onClick: Nr,
        children: [yr(tr), br && (0, Sr.jsx)(kr.d, {
          name: "circle-info"
        })]
      });
      return (0, Sr.jsxs)("div", {
        className: Kr()("LabeledInput", {
          [sr]: sr,
          DisabledLabelInput: Rr
        }),
        children: [br && (0, Sr.jsx)(Cr.i, {
          tooltipInner: (0, Sr.jsx)("div", {
            className: "LabeledInputTooltip",
            children: yr(br)
          }),
          children: qr
        }), !br && qr, Lr]
      })
    }

    function Nr(rr) {
      let {
        checked: Lr,
        setChecked: tr,
        disabled: pr = !1
      } = rr;
      return (0, Sr.jsx)("div", {
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": pr || void 0,
        onClick: rr => {
          pr || tr(!Lr)
        },
        children: (0, Sr.jsx)(br.b, {
          checked: Lr,
          onChange: rr => {
            tr(rr.target.checked)
          },
          disabled: pr
        })
      })
    }

    function yr(rr) {
      let {
        checked: Lr,
        setChecked: tr,
        disabled: pr
      } = rr;
      return (0, Sr.jsx)("div", {
        className: Kr()("SwitchContainer", {
          SwitchContainerDisabled: pr
        }),
        onClick: () => {
          pr || tr(!Lr)
        },
        children: (0, Sr.jsx)(br.b, {
          className: "SwitchCheckbox",
          checked: Lr,
          onChange: rr => {
            tr(rr.target.checked)
          },
          disabled: !!pr
        })
      })
    }
  },
  6200: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(5780),
      Cr = tr(1317),
      br = tr(1423);
    const kr = [...Kr.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Sr(rr) {
      const {
        disabled: Lr,
        hideWrapper: tr
      } = rr, {
        t: pr
      } = (0, Cr.z)(), Sr = rr.advancedMode ? kr.map((Lr => [Lr, rr.callbacks[Lr]])) : Kr.l.map((Lr => [Lr, rr.callbacks[Lr]])), Nr = (0, br.jsx)("div", {
        className: sr()("PluginsGrid", {
          SectionBody: !tr
        }),
        children: Sr.map((rr => {
          let [tr, pr] = rr;
          return (0, br.jsx)(Rr, {
            plugin: tr,
            callbacks: pr,
            disabled: Lr
          }, tr)
        }))
      });
      return tr ? Nr : (0, br.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, br.jsx)("div", {
          className: "SectionTitle",
          children: pr("worldBuilder:pluginsSection")
        }), Nr]
      })
    }

    function Rr(rr) {
      let {
        plugin: Lr,
        callbacks: {
          isEnabled: tr,
          UH: pr
        },
        disabled: Kr
      } = rr;
      const {
        t: kr
      } = (0, Cr.z)(), Sr = tr();
      return (0, br.jsxs)("div", {
        className: sr()("PluginCard", {
          PluginCardEnabled: Sr,
          PluginCardDisabledForm: Kr
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Kr || void 0,
        onClick: () => {
          Kr || pr(!Sr)
        },
        children: [(0, br.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, br.jsx)("img", {
            src: `/textures/games/classic/customGames/${Lr}.png`,
            alt: Lr
          })
        }), (0, br.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, br.jsx)("div", {
            className: "PluginCardTitle",
            children: kr(Nr[Lr])
          }), (0, br.jsx)("div", {
            className: "PluginCardDescription",
            children: kr(yr[Lr])
          })]
        }), (0, br.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: kr(Sr ? "general:on" : "general:off")
        })]
      })
    }
    const Nr = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      yr = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  6219: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1317),
      Cr = tr(1554),
      br = tr(1423);

    function kr(rr) {
      let {
        textKey: Lr,
        allowed: tr
      } = rr;
      const {
        t: pr
      } = (0, Kr.z)();
      return (0, br.jsxs)("li", {
        className: sr()("PolicyListItem", tr ? "Allowed" : "NotAllowed"),
        children: [(0, br.jsx)(Cr.d, {
          name: tr ? "check" : "x"
        }), (0, br.jsx)("span", {
          children: pr(Lr)
        })]
      })
    }

    function Sr(rr) {
      let {
        allowed: Lr,
        notAllowed: tr
      } = rr;
      return (0, br.jsxs)("ul", {
        className: "PolicyList",
        children: [Lr.map((rr => (0, br.jsx)(kr, {
          textKey: rr,
          allowed: !0
        }, rr))), tr.map((rr => (0, br.jsx)(kr, {
          textKey: rr,
          allowed: !1
        }, rr)))]
      })
    }
  },
  6214: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => xr,
      f: () => jr
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(88),
      br = tr(3199),
      kr = tr(1317),
      Sr = tr(6189),
      Rr = tr(1554),
      Nr = tr(1589),
      yr = tr(1678),
      qr = tr(5728),
      Br = tr(6219),
      ar = tr(1423);

    function er(rr) {
      return (0, Cr.createPortal)((0, ar.jsx)(Nr.c, {
        ...rr
      }), document.body)
    }
    const Zr = br.A.map((rr => `worldBuilder:publishingPolicy_${rr}`)),
      vr = Object.keys(br.E).map((rr => `worldBuilder:publishingPolicy_${rr}`));

    function wr(rr) {
      let {
        onScrolledToEnd: Lr
      } = rr;
      const tr = (0, pr.useRef)(null),
        {
          after: sr
        } = (0, qr.b)(tr, "y");
      return (0, pr.useEffect)((() => {
        sr || null === Lr || void 0 === Lr || Lr()
      }), [sr, Lr]), (0, ar.jsx)("div", {
        ref: tr,
        className: Kr()("PublishingPolicyRows", {
          PublishingPolicyRowsMoreBelow: sr
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        children: (0, ar.jsx)(Br.c, {
          allowed: Zr,
          notAllowed: vr
        })
      })
    }

    function xr(rr) {
      let {
        onAnswer: Lr
      } = rr;
      const [tr, sr] = (0, pr.useState)(!1), [Kr, Cr] = (0, pr.useState)(!1), br = (0, pr.useCallback)((() => {
        Cr(!0)
      }), []);
      return (0, ar.jsx)(er, {
        close: () => {
          Lr(!1)
        },
        disableExitButton: !0,
        body: (0, ar.jsxs)(Nr.e, {
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          padStartsOn: "content",
          confirm: {
            text: "worldBuilder:publishAsGame",
            disabled: !tr,
            onClick: () => {
              Lr(!0)
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: () => {
              Lr(!1)
            }
          },
          children: [(0, ar.jsx)(wr, {
            onScrolledToEnd: br
          }), (0, ar.jsx)(Sr.f, {
            className: "PublishingPolicyAgree",
            label: Kr ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
            disabled: !Kr,
            onLabelClick: () => {
              sr(!tr)
            },
            children: (0, ar.jsx)(Sr.b, {
              checked: tr,
              setChecked: sr,
              disabled: !Kr
            })
          })]
        })
      })
    }

    function jr() {
      const {
        t: rr
      } = (0, kr.z)(), [Lr, tr] = (0, pr.useState)(!1);
      return (0, ar.jsxs)(ar.Fragment, {
        children: [(0, ar.jsxs)(yr.I, {
          className: "PublishingPolicyLink",
          onClick: () => {
            tr(!0)
          },
          children: [(0, ar.jsx)(Rr.d, {
            name: "shield-halved"
          }), " ", rr("worldBuilder:publishingPolicy")]
        }), Lr && (0, ar.jsx)(er, {
          close: () => {
            tr(!1)
          },
          body: (0, ar.jsx)(Nr.e, {
            className: "PublishingPolicyPopup",
            title: "worldBuilder:publishingPolicy",
            children: (0, ar.jsx)(wr, {})
          })
        })]
      })
    }
  },
  6185: (rr, Lr, tr) => {
    tr.d(Lr, {
      h: () => NL,
      c: () => RL,
      g: () => SL,
      k: () => yL
    });
    var pr = tr(72),
      sr = tr(1583),
      Kr = tr(1678),
      Cr = tr(1920),
      br = tr(1317),
      kr = tr(1548),
      Sr = tr(1595),
      Rr = tr(1554),
      Nr = tr(1362),
      yr = tr(1218),
      qr = tr.n(yr),
      Br = tr(375),
      ar = tr(5780),
      er = tr(1378),
      Zr = tr(6189),
      vr = tr(4672),
      wr = tr(6200),
      xr = tr(1423);

    function jr(rr) {
      let {
        icon: Lr,
        title: tr,
        disabled: pr,
        children: sr
      } = rr;
      return (0, xr.jsxs)("div", {
        className: qr()("ManageCard", {
          ManageCardDisabled: pr
        }),
        children: [(0, xr.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, xr.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, xr.jsx)(Rr.d, {
              name: Lr
            })
          }), (0, xr.jsx)("div", {
            children: (0, xr.jsx)("h2", {
              className: "ManageCardTitle",
              children: tr
            })
          })]
        }), (0, xr.jsxs)("div", {
          className: "ManageCardBody",
          children: [sr, pr && (0, xr.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function gr(rr) {
      let {
        label: Lr,
        caption: tr,
        children: pr
      } = rr;
      return (0, xr.jsxs)("div", {
        className: "ManageStackedField",
        children: [(0, xr.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Lr
        }), pr, tr && (0, xr.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: tr
        })]
      })
    }

    function cr(rr) {
      let {
        label: Lr,
        caption: tr,
        disabled: pr,
        children: sr
      } = rr;
      return (0, xr.jsxs)("div", {
        className: qr()("ManageField", {
          ManageFieldDisabled: pr
        }),
        children: [(0, xr.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, xr.jsx)("div", {
            className: "ManageFieldLabel",
            children: Lr
          }), (0, xr.jsx)("div", {
            className: "ManageFieldCaption",
            children: tr
          })]
        }), (0, xr.jsx)("div", {
          className: "ManageFieldControl",
          children: sr
        })]
      })
    }

    function lr(rr) {
      var Lr, tr;
      let {
        schematicData: pr,
        updateSchematicData: sr,
        publishFormEnabled: Kr,
        formEnabled: Cr
      } = rr;
      const {
        t: kr
      } = (0, br.z)(), Sr = !Kr, Rr = {
        tpRequests: {
          isEnabled: () => !pr.disableTpRequests,
          UH: rr => sr("disableTpRequests", !rr)
        },
        spawnProtection: {
          isEnabled: () => !pr.disableSpawnProtection,
          UH: rr => sr("disableSpawnProtection", !rr)
        },
        spawnReset: {
          isEnabled: () => !!pr.enableSpawnReset,
          UH: rr => sr("enableSpawnReset", rr)
        },
        smpMarketplace: {
          isEnabled: () => !!pr.enableSmpMarketplace,
          UH: rr => sr("enableSmpMarketplace", rr)
        },
        survivalGuns: {
          isEnabled: () => !!pr.enableSurvivalGuns,
          UH: rr => sr("enableSurvivalGuns", rr)
        },
        fallDamage: {
          isEnabled: () => !pr.disableFallDamage,
          UH: rr => sr("disableFallDamage", !rr)
        },
        dayNight: {
          isEnabled: () => !!pr.enableDayNight,
          UH: rr => sr("enableDayNight", rr)
        }
      };
      return (0, xr.jsxs)(xr.Fragment, {
        children: [!1 === pr.schematicContainsSpawnBlock && (0, xr.jsx)("div", {
          className: "ManageWarningBanner",
          children: kr("worldBuilder:mustContainSpawnBlock")
        }), (0, xr.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, xr.jsxs)(jr, {
            icon: "globe",
            title: kr("worldBuilder:worldRulesSection"),
            disabled: !Cr,
            children: [(0, xr.jsx)(cr, {
              label: kr("classic:defaultGamemode"),
              caption: kr("classic:defaultGamemodeDescription"),
              disabled: Sr,
              children: (0, xr.jsx)(vr.b, {
                controlClassName: "ManageDropdown",
                options: ar.I.map((rr => ({
                  value: rr,
                  label: Br.q[rr]
                }))),
                value: pr.defaultGamemode,
                onChange: rr => sr("defaultGamemode", rr.value)
              })
            }), (0, xr.jsx)(cr, {
              label: kr("classic:voidDeathHeight"),
              caption: kr("classic:voidDeathHeightDescription"),
              disabled: Sr,
              children: (0, xr.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, xr.jsx)("input", {
                  type: "number",
                  max: er.F,
                  value: null !== (Lr = pr.voidDeathHeight) && void 0 !== Lr ? Lr : "",
                  onChange: rr => {
                    const Lr = parseInt(rr.target.value);
                    sr("voidDeathHeight", Lr)
                  }
                }), (0, xr.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: kr("worldBuilder:blocksUnit")
                })]
              })
            }), (0, xr.jsx)(cr, {
              label: kr("classic:worldBorder"),
              caption: kr("classic:worldBorderDescription"),
              disabled: Sr,
              children: (0, xr.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, xr.jsx)("input", {
                  type: "number",
                  min: er.L,
                  max: er.H,
                  placeholder: kr("worldBuilder:noWorldBorderLimit"),
                  value: null !== (tr = pr.worldBorder) && void 0 !== tr ? tr : "",
                  onChange: rr => {
                    const Lr = parseInt(rr.target.value);
                    sr("worldBorder", isNaN(Lr) ? null : Lr)
                  }
                }), (0, xr.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: kr("worldBuilder:blocksUnit")
                })]
              })
            }), (0, xr.jsx)(cr, {
              label: kr("classic:disableMobs"),
              caption: kr("classic:disableMobsDescription"),
              disabled: Sr,
              children: (0, xr.jsx)(Zr.j, {
                checked: pr.disableMobs,
                setChecked: rr => sr("disableMobs", rr),
                disabled: Sr
              })
            })]
          }), (0, xr.jsxs)(jr, {
            icon: "user-group",
            title: kr("worldBuilder:playerAndLobbySection"),
            disabled: !Cr,
            children: [(0, xr.jsx)(cr, {
              label: kr("classic:disableKeepInventory"),
              caption: kr("classic:disableKeepInventoryDescription"),
              disabled: Sr,
              children: (0, xr.jsx)(Zr.j, {
                checked: pr.disableKeepInventory,
                setChecked: rr => sr("disableKeepInventory", rr),
                disabled: Sr
              })
            }), (0, xr.jsx)(cr, {
              label: kr("classic:persistInventory"),
              caption: kr("classic:persistInventoryDescription"),
              disabled: Sr,
              children: (0, xr.jsx)(vr.b, {
                controlClassName: "ManageDropdown",
                options: ar.n.map((rr => ({
                  value: rr,
                  label: Br.i[rr]
                }))),
                value: pr.persistInventory,
                onChange: rr => sr("persistInventory", rr.value)
              })
            }), (0, xr.jsx)(cr, {
              label: kr("classic:persistWorld"),
              caption: kr("classic:persistWorldDescription"),
              disabled: Sr,
              children: (0, xr.jsx)(Zr.j, {
                checked: pr.persistWorld,
                setChecked: rr => sr("persistWorld", rr),
                disabled: Sr
              })
            }), (0, xr.jsx)(cr, {
              label: kr("classic:disableLobbySpawn"),
              caption: kr("classic:disableLobbySpawnDescription"),
              disabled: Sr,
              children: (0, xr.jsx)(Zr.j, {
                checked: pr.disableLobbySpawn,
                setChecked: rr => sr("disableLobbySpawn", rr),
                disabled: Sr
              })
            }), (0, xr.jsx)(cr, {
              label: kr("classic:hideLobbyCode"),
              caption: kr("classic:hideLobbyCodeDescription"),
              disabled: Sr,
              children: (0, xr.jsx)(Zr.j, {
                checked: pr.hideLobbyCode,
                setChecked: rr => sr("hideLobbyCode", rr),
                disabled: Sr
              })
            })]
          })]
        }), (0, xr.jsx)(jr, {
          icon: "layer-group",
          title: kr("worldBuilder:pluginsSection"),
          disabled: !Cr,
          children: (0, xr.jsx)(wr.d, {
            callbacks: Rr,
            disabled: Sr,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
    var fr = tr(6207),
      ur = tr(1802),
      Hr = tr(1716),
      Er = tr(5079),
      Yr = tr(1239),
      Fr = tr(6169),
      ir = tr(6224),
      nr = tr(1681),
      Dr = tr(6221),
      Tr = tr(6219);
    const Jr = 50,
      Wr = .3;
    async function Pr(rr) {
      const Lr = await
      function(rr) {
        return new Promise(((Lr, tr) => {
          const pr = new FileReader;
          pr.onload = () => Lr(pr.result), pr.onerror = tr, pr.readAsDataURL(rr)
        }))
      }(rr), tr = await
      function(rr) {
        return new Promise(((Lr, tr) => {
          const pr = new Image;
          pr.onload = () => Lr(pr), pr.onerror = () => tr(new Error("Failed to load image")), pr.src = rr
        }))
      }(Lr);
      if (tr.naturalHeight > tr.naturalWidth) throw new or;
      const pr = 1024 * Jr,
        {
          dataUrl: sr,
          finalQuality: Kr
        } = function(rr, Lr) {
          const tr = document.createElement("canvas");
          tr.width = rr.naturalWidth, tr.height = rr.naturalHeight, tr.getContext("2d").drawImage(rr, 0, 0);
          let pr = .92,
            sr = tr.toDataURL("image/jpeg", pr);
          for (; .75 * sr.length > Lr && pr > .05;) pr -= .05, sr = tr.toDataURL("image/jpeg", pr);
          return {
            dataUrl: sr,
            finalQuality: pr
          }
        }(tr, pr);
      if (Math.ceil(.75 * sr.length) > pr) throw new Or;
      return {
        base64Jpg: sr,
        heavilyCompressed: Kr < Wr
      }
    }
    class or extends Error {}
    class Or extends Error {}

    function Ar(rr) {
      var Lr;
      let {
        schematicId: tr,
        hasReadUploadPolicy: sr,
        onPolicyValidationError: kr,
        onThumbnailReady: Sr
      } = rr;
      const {
        t: yr
      } = (0, br.z)(), [Br, ar] = (0, pr.useState)(null), [er, Zr] = (0, pr.useState)(""), [vr, wr] = (0, pr.useState)(""), [jr, gr] = (0, pr.useState)(!0), [cr, lr] = (0, pr.useState)(!1), fr = (0, pr.useRef)(!1), [ur, Hr] = (0, pr.useState)(null), [Er, Yr] = (0, pr.useState)(!1), [Fr, nr] = (0, pr.useState)(!1), Dr = (0, pr.useRef)(0), {
        getRootProps: Tr,
        getInputProps: Jr,
        isDragActive: Wr
      } = (0, ir.e)({
        accept: {
          "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
        },
        multiple: !1,
        onDrop: async rr => {
          if (0 === rr.length) return;
          const Lr = rr[0],
            tr = ++Dr.current;
          Hr(null), Yr(!1), ar(null), Zr(Lr.name);
          try {
            const rr = await Pr(Lr);
            if (tr !== Dr.current) return;
            ar(rr), Yr(rr.heavilyCompressed)
          } catch (pr) {
            if (tr !== Dr.current) return;
            Hr(yr(pr instanceof or ? "thumbnail:portraitImagesNotAllowed" : pr instanceof Or ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
          }
        },
        useFsAccessApi: !1
      }), Ar = er.length <= 30 ? er : `${er.slice(0,27)}...`, dr = null !== (Lr = null === Br || void 0 === Br ? void 0 : Br.base64Jpg) && void 0 !== Lr ? Lr : null, Ir = vr.trim(), Xr = Ir.length >= Nr.m && Ir.length <= Nr.j, Mr = Fr && !Br && !ur, hr = Fr && !Xr;
      return (0, xr.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, xr.jsxs)("div", {
          ...Tr({
            className: qr()("ThumbnailUploadDropzone", {
              ActiveDrag: Wr,
              ValidationError: Mr
            })
          }),
          children: [(0, xr.jsx)("input", {
            ...Jr()
          }), !Wr && dr ? (0, xr.jsxs)(xr.Fragment, {
            children: [(0, xr.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, xr.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, xr.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, xr.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, xr.jsx)("img", {
                    src: dr,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, xr.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, xr.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, xr.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, xr.jsx)("img", {
                    src: dr,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, xr.jsxs)("div", {
              children: [(0, xr.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Ar
              }), (0, xr.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: yr("thumbnail:preview")
              })]
            })]
          }) : (0, xr.jsxs)(xr.Fragment, {
            children: [(0, xr.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, xr.jsx)(Rr.d, {
                name: "image"
              })
            }), (0, xr.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: yr("thumbnail:dragImageHere")
            })]
          })]
        }), Mr && (0, xr.jsx)("div", {
          className: "ThumbnailUploadError",
          children: yr("thumbnail:imageRequired")
        }), (0, xr.jsx)(Cr.b, {
          className: qr()("ThumbnailUploadNameInput", {
            ValidationError: hr
          }),
          placeholderText: yr("thumbnail:thumbnailName"),
          defaultValue: vr,
          onValueChange: rr => {
            wr(rr)
          },
          maxLength: Nr.j
        }), hr && (0, xr.jsx)("div", {
          className: "ThumbnailUploadError",
          children: yr("thumbnail:nameRequired", {
            min: Nr.m,
            max: Nr.j
          })
        }), (0, xr.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, xr.jsx)("input", {
            type: "checkbox",
            checked: jr,
            onChange: rr => {
              gr(rr.target.checked)
            }
          }), yr("thumbnail:setAsThumbnailOnceApproved")]
        }), Er && (0, xr.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: yr("thumbnail:heavyCompressionWarning")
        }), ur && (0, xr.jsx)("div", {
          className: "ThumbnailUploadError",
          children: ur
        }), (0, xr.jsx)(Kr.j, {
          disabled: cr,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (nr(!0), !fr.current && Br && Xr && sr) {
              fr.current = !0, lr(!0), Hr(null);
              try {
                await Sr(Br.base64Jpg, Ir, jr ? tr : null)
              } catch (rr) {
                Hr(rr.errorMessageForUser ? yr(rr.errorMessageForUser, rr.errorMessageTranslationParams) : yr("thumbnail:failedToUploadImage"))
              } finally {
                fr.current = !1, lr(!1)
              }
            } else sr || kr()
          },
          children: yr(cr ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const dr = 2e3;

    function Ir(rr) {
      let {
        schematicId: Lr,
        ownedThumbnailCount: tr,
        onClose: sr,
        onThumbnailReady: Kr
      } = rr;
      const {
        t: Cr
      } = (0, br.z)(), {
        userContext: Sr
      } = (0, Yr.b)(), [yr, Br] = (0, pr.useState)(!1), [ar, er] = (0, pr.useState)(!1), [Zr, vr] = (0, pr.useState)(!1), wr = (0, pr.useRef)(), {
        loading: jr,
        eligibility: gr
      } = (0, Dr.c)(), cr = (0, Dr.d)();
      (0, pr.useEffect)((() => () => {
        clearTimeout(wr.current)
      }), []);
      const lr = [];
      Sr.isLoggedIn() || lr.push(Cr("thumbnail:mustBeLoggedInToUpload")), tr >= Nr.T && lr.push(Cr("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Nr.T
      }));
      const fr = null === gr || void 0 === gr ? void 0 : gr.thumbnailUploadWait;
      if (fr && lr.push(cr("accountAge" === fr.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", fr.until)), !yr && lr.length > 0) return (0, xr.jsxs)("div", {
        className: "ThumbnailUploaderInner",
        children: [(0, xr.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Cr("thumbnail:cannotUploadThumbnail")
        }), lr.map((rr => (0, xr.jsxs)("div", {
          className: "CannotUploadThumbnailItem",
          children: [(0, xr.jsx)(Rr.d, {
            name: "triangle-exclamation"
          }), (0, xr.jsx)("span", {
            children: rr
          })]
        }, rr)))]
      });
      if (jr) return (0, xr.jsx)("div", {
        className: "ThumbnailUploaderInner",
        children: (0, xr.jsx)(kr.e, {})
      });
      return (0, xr.jsxs)("div", {
        className: qr()("ThumbnailUploaderInner", {
          ThumbnailUploaderSuccess: yr
        }),
        children: [yr && (0, xr.jsxs)("div", {
          className: "ThumbnailUploadSuccessOverlay",
          children: [(0, xr.jsxs)("div", {
            className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
            children: [(0, xr.jsx)(Rr.d, {
              name: "check"
            }), (0, xr.jsx)(nr.d, {})]
          }), (0, xr.jsx)("div", {
            className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
            children: Cr("thumbnail:thumbnailUploaded")
          })]
        }), (0, xr.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Cr("thumbnail:uploadThumbnail")
        }), (0, xr.jsxs)("div", {
          className: "ThumbnailUploaderBody",
          children: [(0, xr.jsxs)("div", {
            className: "ThumbnailUploaderLeft",
            children: [(0, xr.jsx)("h3", {
              className: "SchematicPopupSubtitle",
              children: Cr("thumbnail:chooseImage", {
                maxSizeKb: Jr
              })
            }), (0, xr.jsx)(Ar, {
              schematicId: Lr,
              hasReadUploadPolicy: ar,
              onPolicyValidationError: () => {
                vr(!0)
              },
              onThumbnailReady: async (rr, Lr, tr) => {
                await Kr(rr, Lr, tr), Br(!0), wr.current = setTimeout(sr, dr)
              }
            })]
          }), (0, xr.jsxs)("div", {
            className: "ThumbnailUploadPolicy",
            children: [(0, xr.jsx)("h3", {
              className: "ThumbnailUploadPolicyTitle",
              children: Cr("thumbnail:uploadPolicy")
            }), (0, xr.jsx)(Tr.c, {
              allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
              notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
            }), (0, xr.jsxs)("label", {
              className: qr()("ThumbnailUploadCheckbox Policy", {
                ValidationError: Zr && !ar
              }),
              children: [(0, xr.jsx)("input", {
                type: "checkbox",
                checked: ar,
                onChange: rr => {
                  er(rr.target.checked)
                }
              }), Cr("thumbnail:agreeToUploadPolicy")]
            }), Zr && !ar && (0, xr.jsx)("div", {
              className: "ThumbnailPolicyError",
              children: Cr("thumbnail:policyRequired")
            })]
          })]
        })]
      })
    }

    function Xr(rr) {
      let {
        imageUrl: Lr,
        thumbnailName: tr,
        onClose: pr
      } = rr;
      const {
        t: sr
      } = (0, br.z)();
      return (0, xr.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, xr.jsx)("div", {
          className: "ThumbnailDeleteConfirmTitle",
          children: sr("thumbnail:deleteThumbnail")
        }), (0, xr.jsxs)("div", {
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Lr && (0, xr.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Lr,
            alt: tr
          }), (0, xr.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: tr
          })]
        }), (0, xr.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: sr("thumbnail:deleteThumbnailConfirmation")
        }), (0, xr.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, xr.jsxs)(Kr.F, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => pr(!0),
            children: [(0, xr.jsx)(Rr.d, {
              name: "trash-can"
            }), " ", sr("general:delete")]
          }), (0, xr.jsx)(Kr.e, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => pr(!1),
            children: sr("general:cancel")
          })]
        })]
      })
    }
    var Mr = tr(205);
    const hr = ["thumbnail:policyFollowGuidelines"],
      mr = {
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
          policyRows: hr,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: hr,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: hr,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Gr(rr) {
      let {
        rejectedThumbnails: Lr,
        isAcknowledging: tr,
        onAcknowledge: pr
      } = rr;
      const {
        t: sr
      } = (0, br.z)();
      return (0, xr.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, xr.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: sr("thumbnail:rejectedByModerators")
        }), Lr.map((rr => (0, xr.jsx)(Qr, {
          rejected: rr
        }, rr.thumbnail.id))), (0, xr.jsx)(Kr.j, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: pr,
          disabled: tr,
          children: tr ? (0, xr.jsx)(kr.e, {}) : sr("thumbnail:gotIt")
        })]
      })
    }

    function Qr(rr) {
      var Lr;
      let {
        rejected: {
          thumbnail: tr,
          rejection: pr
        }
      } = rr;
      const {
        t: sr
      } = (0, br.z)(), Kr = null !== (Lr = (0, Mr.c)(mr, pr.policyId)) && void 0 !== Lr ? Lr : mr["custom-game-bad-thumbnail"], Cr = new Date(pr.at).toLocaleDateString();
      return (0, xr.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, xr.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== tr.preview && (0, xr.jsx)("img", {
            src: tr.preview,
            alt: tr.name
          }), null === tr.preview && (0, xr.jsx)(Rr.d, {
            name: "image-slash"
          })]
        }), (0, xr.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, xr.jsx)("div", {
            className: "RejectedThumbnailName",
            children: tr.name
          }), (0, xr.jsx)("div", {
            children: null !== pr.gameName ? sr("thumbnail:rejectedGameAndDate", {
              game: pr.gameName,
              date: Cr
            }) : Cr
          }), null !== pr.reason && (0, xr.jsx)("div", {
            children: sr("creatorModeration:moderatorNote", {
              reason: pr.reason
            })
          }), Kr.policyRows.length > 0 && (0, xr.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Kr.policyRows.map((rr => (0, xr.jsxs)("li", {
              children: [(0, xr.jsx)(Rr.d, {
                name: "x"
              }), (0, xr.jsx)("span", {
                children: sr(rr)
              })]
            }, rr)))
          }), (0, xr.jsxs)("div", {
            children: [null !== Kr.example && null === pr.reason && `${sr(Kr.example)} `, sr(Kr.fix)]
          })]
        })]
      })
    }
    var Vr = tr(1330);

    function zr(rr) {
      return null !== rr.preview ? rr.preview : rr.approved ? `${Vr.clientSideServerUrls.s3Url}/${(0,ur.f)(rr.id)}` : null
    }

    function Ur(rr) {
      return null !== rr.pendingKey ? {
        pendingKey: rr.pendingKey
      } : {
        thumbnailId: rr.id
      }
    }

    function rL(rr) {
      var Lr, tr;
      let {
        schematicData: Cr,
        updateSchematicData: Sr,
        publishFormEnabled: Nr,
        onClose: yr
      } = rr;
      const {
        t: Br
      } = (0, br.z)(), {
        userContext: ar,
        isUserContextUpdating: er
      } = (0, Yr.b)(), Zr = (0, Er.d)(), [vr, wr] = (0, pr.useState)([]), [jr, gr] = (0, pr.useState)([]), [cr, lr] = (0, pr.useState)(!0), [fr, ur] = (0, pr.useState)(!1), [ir, nr] = (0, pr.useState)(null !== (Lr = Cr.customThumbnailId) && void 0 !== Lr ? Lr : null), [Dr, Tr] = (0, pr.useState)(null), Jr = (0, pr.useRef)(null !== (tr = Cr.customThumbnailId) && void 0 !== tr ? tr : null), Wr = (0, pr.useRef)(0), Pr = (0, pr.useRef)(null), or = (0, pr.useRef)(null), Or = (0, pr.useRef)(null), Ar = (0, pr.useRef)(!1);

      function dr(rr, Lr) {
        Or.current && (clearTimeout(Or.current), Or.current = null), Tr(rr), null !== rr && Lr && (Or.current = setTimeout((() => {
          Tr(null), Or.current = null
        }), 5e3))
      }(0, pr.useEffect)((() => () => {
        clearTimeout(or.current), clearTimeout(Or.current)
      }), []);
      const Mr = (0, pr.useCallback)((() => {
        lr(!0), Hr.c.getOwnedThumbnails(ar).then((rr => {
          const Lr = [],
            tr = [];
          for (const pr of rr.thumbnails) pr.rejection ? Lr.push({
            thumbnail: pr,
            rejection: pr.rejection
          }) : tr.push(pr);
          Lr.sort(((rr, Lr) => Lr.rejection.at - rr.rejection.at)), tr.sort(((rr, Lr) => {
            const tr = rr.approved ? 1 : 0,
              pr = (Lr.approved ? 1 : 0) - tr;
            return 0 !== pr ? pr : Lr.lastUpdatedAt - rr.lastUpdatedAt
          })), gr(Lr), wr(tr)
        })).catch((rr => {
          console.error("Failed to fetch thumbnails:", rr)
        })).finally((() => {
          lr(!1)
        }))
      }), [ar]);
      async function hr(rr, Lr, tr) {
        return Hr.c.uploadSchematicThumbnail(ar, rr, Lr, tr).then((() => {
          dr({
            text: Br("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Mr()
        }))
      }

      function mr() {
        Wr.current = Date.now(), or.current = null;
        const rr = Pr.current;
        Pr.current = null, dr({
          text: Br("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Hr.c.setSchematicThumbnail(ar, Cr.schematicId, rr).then((() => {
          Zr.current && (dr({
            text: Br("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Jr.current = rr, Sr("customThumbnailId", rr), Sr("customThumbnailBlurhash", void 0), Sr("customThumbnailVariants", void 0))
        })).catch((rr => {
          Zr.current && (dr({
            text: rr.errorMessageForUser ? Br(rr.errorMessageForUser, rr.errorMessageTranslationParams) : Br("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), nr(Jr.current))
        }))
      }

      function Qr(rr) {
        nr(rr), Pr.current = rr;
        const Lr = Date.now() - Wr.current;
        Lr >= 1e3 ? mr() : (dr({
          text: Br("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), or.current || (or.current = setTimeout((() => {
          mr()
        }), 1e3 - Lr)))
      }
      return (0, pr.useEffect)((() => {
        !1 === er && Mr()
      }), [er, Mr]), (0, xr.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, xr.jsxs)("div", {
          className: "SectionTitle",
          children: [Br("thumbnail:gameThumbnail"), Dr && (0, xr.jsx)("span", {
            className: qr()("ThumbnailActionMsg", `ThumbnailActionMsg--${Dr.type}`),
            children: Dr.text
          })]
        }), (0, xr.jsxs)("div", {
          className: "SectionBody",
          children: [jr.length > 0 && (0, xr.jsx)(Gr, {
            rejectedThumbnails: jr,
            isAcknowledging: fr,
            onAcknowledge: async function() {
              ur(!0);
              const rr = await Promise.allSettled(jr.map((rr => {
                let {
                  thumbnail: Lr
                } = rr;
                return Hr.c.deleteSchematicThumbnail(ar, Ur(Lr))
              })));
              if (!Zr.current) return;
              ur(!1);
              const Lr = rr.filter((rr => "rejected" === rr.status));
              Lr.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Lr), dr({
                text: Br("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Mr()
            }
          }), (0, xr.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, xr.jsxs)("div", {
              className: qr()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === ir
              }),
              onClick: () => Qr(null),
              children: [(0, xr.jsx)(Fr.b, {
                game: {
                  schematicId: Cr.schematicId,
                  imageBlurhash: Cr.imageBlurhash
                }
              }), (0, xr.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Br("general:default")
              })]
            }), cr && (0, xr.jsx)(kr.e, {}), vr.map((rr => {
              var Lr;
              const tr = zr(rr);
              return (0, xr.jsxs)("div", {
                className: qr()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: rr.approved && ir === rr.id,
                  ThumbnailGridItemPending: !rr.approved
                }),
                onClick: () => {
                  rr.approved && Qr(rr.id)
                },
                children: [null !== tr && (0, xr.jsx)("img", {
                  src: tr,
                  alt: rr.name
                }), (0, xr.jsx)(Kr.F, {
                  className: "ThumbnailDeleteButton",
                  onClick: Lr => async function(rr, Lr) {
                    rr.stopPropagation();
                    const tr = await sr.NotificationProvider.showCustomPopup({
                        body: rr => (0, xr.jsx)(Xr, {
                          imageUrl: zr(Lr),
                          thumbnailName: Lr.name,
                          onClose: Lr => {
                            Lr && (Ar.current = !0), rr()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: yr
                      }).getResult(),
                      pr = Ar.current;
                    Ar.current = !1, pr && !0 === tr && (Zr.current && dr({
                      text: Br("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Hr.c.deleteSchematicThumbnail(ar, Ur(Lr)).then((() => {
                      Zr.current && (dr({
                        text: Br("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Lr.id && Jr.current === Lr.id && Qr(null), Mr())
                    })).catch((rr => {
                      Zr.current && dr({
                        text: rr.errorMessageForUser ? Br(rr.errorMessageForUser, rr.errorMessageTranslationParams) : Br("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Lr, rr),
                  children: (0, xr.jsx)(Rr.d, {
                    name: "trash-can"
                  })
                }), rr.approved && (0, xr.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: rr.name
                }), !rr.approved && (0, xr.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, xr.jsx)(Rr.d, {
                    name: "hourglass-clock"
                  })
                }), !rr.approved && (0, xr.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [rr.name, (0, xr.jsx)("br", {}), Br("thumbnail:pendingApproval")]
                })]
              }, null !== (Lr = rr.id) && void 0 !== Lr ? Lr : rr.pendingKey)
            })), (0, xr.jsxs)("div", {
              className: qr()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Nr
              }),
              onClick: () => {
                Nr && function(rr) {
                  let {
                    schematicId: Lr,
                    ownedThumbnailCount: tr,
                    onThumbnailReady: pr,
                    onClose: Kr
                  } = rr;
                  sr.NotificationProvider.showCustomPopup({
                    body: rr => (0, xr.jsx)(Ir, {
                      schematicId: Lr,
                      ownedThumbnailCount: tr,
                      onClose: rr,
                      onThumbnailReady: pr
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Kr,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Cr.schematicId,
                  ownedThumbnailCount: vr.length,
                  onThumbnailReady: hr,
                  onClose: yr
                })
              },
              children: [(0, xr.jsx)(Rr.d, {
                name: "plus"
              }), (0, xr.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Br("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var LL = tr(2531),
      tL = tr(6247),
      pL = tr(6253),
      sL = tr(6293);

    function KL(rr) {
      let {
        schematicData: Lr,
        setTexturePack: tr,
        initializeTexturePack: sr,
        publishFormEnabled: Kr
      } = rr;
      const {
        t: Cr
      } = (0, br.z)(), [kr, Sr] = (0, pr.useState)(null), [Rr, Nr] = (0, pr.useState)(null), [yr, Br] = (0, pr.useState)(!1), ar = (0, Er.d)(), er = Kr && !yr, Zr = Lr.customTexturePackKey;

      function vr(rr) {
        var Lr;
        Sr(rr.metaData.id), Nr(null !== (Lr = rr.metaData.fromFolderName) && void 0 !== Lr ? Lr : null), (rr.metaData.id !== LL.n.CUSTOM || rr.metaData.fromFolderName) && tr(rr)
      }
      return (0, pr.useEffect)((() => {
        Zr && (Br(!0), (0, tL.c)(Zr).then((rr => {
          var Lr;
          ar.current && (rr ? (Sr(rr.metaData.id), Nr(null !== (Lr = rr.metaData.fromFolderName) && void 0 !== Lr ? Lr : null), sr(rr)) : console.error(`No texture pack at ${Zr}`))
        })).catch((rr => {
          console.error("Error fetching texture pack: ", rr)
        })).finally((() => {
          Br(!1)
        })))
      }), [Zr, sr, ar]), (0, xr.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, xr.jsx)("div", {
          className: "SectionTitle",
          children: Cr("customTexturePack:customTexturePack")
        }), (0, xr.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, xr.jsx)("div", {
            className: qr()("TexturePack", {
              Selected: null === kr && !yr,
              Disabled: !er
            }),
            onClick: () => {
              er && (Sr(null), tr(null), Nr(null))
            },
            children: (0, xr.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(LL.n).map((rr => (0, xr.jsx)(pL.g, {
            id: rr,
            isSelected: rr === kr,
            setSelected: vr,
            disabled: !er
          }, rr)))]
        }), kr === LL.n.CUSTOM && (0, xr.jsx)(sL.e, {
          folderName: Rr,
          onTexturePackUpdated: vr,
          disabled: !er,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var CL = tr(6319);

    function bL(rr) {
      var Lr;
      let {
        gameCategory: tr,
        setGameCategory: pr,
        disabled: sr
      } = rr;
      const Cr = null !== (Lr = (0, Br.jb)(tr)) && void 0 !== Lr ? Lr : "other";
      return (0, xr.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, xr.jsx)(Zr.f, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: sr,
          children: (0, xr.jsx)(vr.b, {
            options: Br.db.map((rr => ({
              value: rr,
              label: Br.ab[rr]
            }))),
            value: Cr,
            onChange: rr => {
              rr.value !== Cr && pr(Br.V[rr.value][0])
            }
          })
        }), (0, xr.jsx)(Zr.f, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: sr,
          children: (0, xr.jsx)("div", {
            className: "GameCategoryOptions",
            children: Br.V[Cr].map((rr => (0, xr.jsx)(Kr.I, {
              active: rr === tr,
              onClick: () => {
                pr(rr)
              },
              children: (0, Br.hb)(rr)
            }, rr)))
          })
        })]
      })
    }
    var kL = tr(6214);

    function SL(rr) {
      let {
        editor: Lr,
        onClose: tr
      } = rr;
      const {
        t: pr
      } = (0, br.z)(), {
        schematicData: sr,
        updateSchematicData: Kr,
        publishFormEnabled: kr,
        formEnabled: Sr
      } = Lr;
      return (0, xr.jsxs)(xr.Fragment, {
        children: [(0, xr.jsxs)(jr, {
          icon: "pen-to-square",
          title: pr("worldBuilder:basicsSection"),
          disabled: !Sr,
          children: [(0, xr.jsx)(gr, {
            label: pr("general:name"),
            caption: pr("worldBuilder:schematicNameTagsHint"),
            children: (0, xr.jsx)(Cr.b, {
              className: "SchematicPageName",
              defaultValue: sr.name,
              onValueChange: rr => Kr("name", rr),
              placeholderText: pr("worldBuilder:schematicNamePlaceholder"),
              maxLength: Nr.kb
            })
          }), (0, xr.jsx)(gr, {
            label: pr("general:description"),
            children: (0, xr.jsx)(Cr.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: sr.description,
              onValueChange: rr => Kr("description", rr),
              placeholderText: pr("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Nr.ib
            })
          }), (0, xr.jsx)(bL, {
            gameCategory: sr.gameCategory,
            setGameCategory: rr => Kr("gameCategory", rr),
            disabled: !kr
          }), !0 === sr.gamePublished && (0, xr.jsx)(rL, {
            schematicData: sr,
            updateSchematicData: Kr,
            publishFormEnabled: kr,
            onClose: function() {
              null === tr || void 0 === tr || tr()
            }
          }), (0, xr.jsx)(kL.f, {})]
        }), (0, xr.jsx)(lr, {
          schematicData: sr,
          updateSchematicData: Kr,
          publishFormEnabled: kr,
          formEnabled: Sr
        }), !0 === sr.gamePublished && (0, xr.jsx)(jr, {
          icon: "palette",
          title: pr("worldBuilder:texturePackSection"),
          disabled: !Sr,
          children: (0, xr.jsx)(KL, {
            schematicData: sr,
            setTexturePack: Lr.setTexturePack,
            initializeTexturePack: Lr.initializeTexturePack,
            publishFormEnabled: kr
          })
        })]
      })
    }

    function RL(rr) {
      let {
        editor: Lr
      } = rr;
      const {
        t: tr
      } = (0, br.z)(), {
        schematicData: pr,
        formEnabled: sr,
        hasUnsavedChanges: Cr,
        publishSuspendedUntil: Nr
      } = Lr, yr = (0, Dr.e)(), qr = !0 === pr.gamePublished ? Nr : null, Br = sr && Cr && null === qr;
      return (0, xr.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== qr && (0, xr.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: yr(qr)
        }), sr && Cr && null === qr && (0, xr.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, xr.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), tr("worldBuilder:unsavedChanges")]
        }), (0, xr.jsx)(Sr.i, {
          tooltipInner: (0, xr.jsx)("div", {
            className: "SaveButtonTooltip",
            children: tr(sr && !Cr ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, xr.jsxs)(Kr.d, {
            className: "SaveChangesButton",
            onClick: () => Lr.saveSchematic(pr.gamePublished),
            disabled: !Br,
            children: [(0, xr.jsxs)("span", {
              className: sr ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, xr.jsx)(Rr.d, {
                name: "wrench"
              }), " ", tr("worldBuilder:saveChanges")]
            }), !sr && (0, xr.jsx)(kr.e, {})]
          })
        })]
      })
    }

    function NL(rr) {
      let {
        schematic: Lr,
        onSchematicUpdate: tr,
        onClose: sr,
        inSourceWorld: Cr,
        presetGameCategory: kr
      } = rr;
      const {
        t: Sr
      } = (0, br.z)();

      function Rr() {
        null === sr || void 0 === sr || sr()
      }
      const Nr = (0, CL.e)(Lr, {
        onNavigateAway: Rr,
        inSourceWorld: Cr,
        presetGameCategory: kr
      });
      return (0, pr.useEffect)((() => {
        null === tr || void 0 === tr || tr(Nr.schematicData)
      }), [Nr.schematicData, tr]), (0, xr.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, xr.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, xr.jsx)(Kr.b, {
            onClick: Rr,
            children: Sr("worldBuilder:back")
          }), (0, xr.jsx)(jr, {
            icon: "rocket-launch",
            title: Sr("worldBuilder:actionsSection"),
            disabled: !Nr.formEnabled,
            children: (0, xr.jsx)(fr.c, {
              editor: Nr
            })
          }), (0, xr.jsx)(SL, {
            editor: Nr,
            onClose: Rr
          })]
        }), (0, xr.jsx)(RL, {
          editor: Nr
        })]
      })
    }

    function yL(rr) {
      let {
        schematic: Lr,
        onSchematicUpdate: tr,
        onClose: pr,
        inSourceWorld: Kr,
        presetGameCategory: Cr
      } = rr;
      sr.NotificationProvider.showCustomPopup({
        body: rr => (0, xr.jsx)(NL, {
          schematic: Lr,
          onSchematicUpdate: tr,
          onClose: rr,
          inSourceWorld: Kr,
          presetGameCategory: Cr
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: pr,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  6207: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => qr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1317),
      Cr = tr(1554),
      br = tr(1678),
      kr = tr(1595),
      Sr = tr(1548),
      Rr = tr(6214),
      Nr = tr(6221),
      yr = tr(1423);

    function qr(rr) {
      let {
        editor: Lr,
        className: tr,
        publishRefusal: pr = null
      } = rr;
      const {
        t: qr
      } = (0, Kr.z)(), {
        schematicData: Br,
        formEnabled: ar,
        publishFormEnabled: er,
        publishSuspendedUntil: Zr
      } = Lr, vr = !ar || !er, wr = (0, Nr.e)();
      return (0, yr.jsxs)("div", {
        className: sr()("PublishButtonContainer", tr),
        children: [Lr.canEditSourceWorld && (0, yr.jsxs)(br.d, {
          onClick: Lr.editSourceWorld,
          disabled: vr,
          children: [(0, yr.jsx)(Cr.d, {
            name: "edit"
          }), " ", qr("worldBuilder:editSourceWorld")]
        }), !Br.gamePublished && (0, yr.jsx)(kr.i, {
          tooltipInner: (0, yr.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== pr && void 0 !== pr ? pr : qr("worldBuilder:publishAsGameDescription")
          }),
          children: (0, yr.jsxs)(br.j, {
            onClick: () => Lr.saveSchematic(!0),
            disabled: vr || null !== pr || null !== Zr,
            children: [(0, yr.jsx)(Cr.d, {
              name: "rocket-launch"
            }), " ", qr("worldBuilder:publishAsGame"), " ", (0, yr.jsx)(Cr.d, {
              name: "info-circle"
            })]
          })
        }), !0 === Br.gamePublished && (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsx)(kr.i, {
            tooltipInner: (0, yr.jsx)("div", {
              className: "PublishButtonTooltip",
              children: qr("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, yr.jsxs)(br.F, {
              onClick: Lr.unpublishSchematic,
              disabled: vr,
              children: [(0, yr.jsx)(Cr.d, {
                name: "rocket-launch"
              }), " ", qr("worldBuilder:unpublishAsGame"), " ", (0, yr.jsx)(Cr.d, {
                name: "info-circle"
              })]
            })
          }), (0, yr.jsxs)(br.d, {
            onClick: Lr.playGame,
            disabled: vr,
            children: [(0, yr.jsx)(Cr.d, {
              name: "joystick"
            }), " ", qr("general:playGame")]
          })]
        }), !ar && (0, yr.jsx)(Sr.e, {
          loaderType: "Secondary"
        }), !Br.gamePublished && null !== Zr && (0, yr.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: wr(Zr)
        }), Lr.askingPublishingPolicy && (0, yr.jsx)(Rr.e, {
          onAnswer: Lr.answerPublishingPolicy
        })]
      })
    }
  },
  6247: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      f: () => Kr
    });
    var pr = tr(1330),
      sr = tr(1716);
    async function Kr(rr, Lr) {
      try {
        return await sr.c.getGame(rr, Lr, !0)
      } catch (tr) {
        if ((0, sr.d)(tr)) throw tr;
        return console.error("Failed to get game, asking again", tr), await sr.c.getGame(rr, Lr, !0)
      }
    }
    async function Cr(rr) {
      const Lr = await fetch(`${pr.clientSideServerUrls.s3Url}/${rr}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Lr.status || 403 === Lr.status) return null;
      if (!Lr.ok) throw new Error(`Failed to download the texture pack (${Lr.status})`);
      return await Lr.json()
    }
  },
  6221: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      d: () => kr,
      e: () => Sr
    });
    var pr = tr(72),
      sr = tr(1716),
      Kr = tr(1317),
      Cr = tr(1239);

    function br() {
      let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Lr
      } = (0, Cr.b)(), [tr, Kr] = (0, pr.useState)((() => ({
        loading: rr && Lr.isLoggedIn(),
        eligibility: null
      })));
      if ((0, pr.useEffect)((() => {
          if (!rr || !Lr.isLoggedIn()) return void Kr({
            loading: !1,
            eligibility: null
          });
          let tr = !1;
          return sr.c.getCreatorEligibility(Lr).then((rr => {
            tr || Kr({
              loading: !1,
              eligibility: rr
            })
          })).catch((rr => {
            console.warn("Failed to load creator eligibility", rr), tr || Kr({
              loading: !1,
              eligibility: null
            })
          })), () => {
            tr = !0
          }
        }), [Lr, rr]), null === tr.eligibility) return tr;
      const br = Date.now(),
        {
          thumbnailUploadWait: kr,
          publishSuspendedUntil: Sr
        } = tr.eligibility;
      return {
        loading: tr.loading,
        eligibility: {
          thumbnailUploadWait: null !== kr && kr.until > br ? kr : null,
          publishSuspendedUntil: null !== Sr && Sr > br ? Sr : null
        }
      }
    }

    function kr() {
      const {
        t: rr,
        selectedLanguage: Lr
      } = (0, Kr.z)();
      return (tr, pr) => rr(tr, {
        date: (0, Kr.f)(Lr.code, tr, pr, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Sr() {
      const {
        t: rr,
        selectedLanguage: Lr
      } = (0, Kr.z)();
      return tr => {
        const pr = "worldBuilder:publishSuspended";
        return rr(pr, {
          date: (0, Kr.f)(Lr.code, pr, tr, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  6319: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => wr
    });
    var pr = tr(72),
      sr = tr(1534),
      Kr = tr(1190),
      Cr = tr(160),
      br = tr(3199),
      kr = tr(1764),
      Sr = tr(26),
      Rr = tr(2237),
      Nr = tr(1716),
      yr = tr(5741),
      qr = tr(1583),
      Br = tr(2157),
      ar = tr(1239),
      er = tr(1735),
      Zr = tr(6221);

    function vr(rr, Lr) {
      return {
        schematicId: rr.schematicId,
        name: rr.name,
        description: rr.description,
        gamePublished: Lr,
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

    function wr(rr) {
      var Lr, tr;
      let {
        onNavigateAway: wr,
        inSourceWorld: xr = !1,
        canManage: jr = !0,
        presetGameCategory: gr = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: cr
      } = (0, ar.b)(), lr = (0, er.useNavigatePreserveSearch)(), [fr, ur] = (0, pr.useState)({
        ...rr,
        gameCategory: null !== gr && void 0 !== gr ? gr : rr.gameCategory
      }), [Hr, Er] = (0, pr.useState)("Enter"), [Yr, Fr] = (0, pr.useState)(void 0), [ir, nr] = (0, pr.useState)(!1), Dr = (0, pr.useRef)(vr(rr, rr.gamePublished)), Tr = (0, pr.useRef)(void 0), Jr = "Enter" === Hr, Wr = null !== (Lr = null === (tr = (0, Zr.c)(jr).eligibility) || void 0 === tr ? void 0 : tr.publishSuspendedUntil) && void 0 !== Lr ? Lr : null, Pr = cr.playerHasRank("developer") || cr.playerHasRank("admin") || "Enter" === Hr && !1 !== fr.schematicContainsSpawnBlock, or = void 0 !== Yr && Yr !== Tr.current || JSON.stringify(vr(fr, fr.gamePublished)) !== JSON.stringify(Dr.current);

      function Or(rr, Lr) {
        ur((tr => ({
          ...tr,
          [rr]: Lr
        })))
      }
      const Ar = (0, pr.useCallback)((rr => {
        Tr.current = rr, Fr(rr)
      }), []);

      function dr() {
        return (0, kr.x)((0, Kr.s)(fr.schematicId), fr)
      }

      function Ir(rr, Lr) {
        Er("Loading");
        const tr = vr(fr, rr),
          pr = Yr !== Tr.current ? Yr : void 0;
        Nr.c.updateSchematic(cr, tr, pr, Lr).then((Lr => {
          let {
            customTexturePackKey: pr
          } = Lr;
          Er("Success"), Or("customTexturePackKey", pr), Dr.current = tr, Tr.current = void 0, Fr(void 0), !rr || fr.gamePublished || wr || Br.g.showGamePublished(fr.name, dr()), setTimeout((() => {
            Or("gamePublished", rr), Er("Enter")
          }), 1e3)
        })).catch((rr => {
          if (rr instanceof Cr.d && rr.errorMessageForUser === br.H && void 0 === Lr) return Er("Enter"), void nr(!0);
          var tr;
          (console.error("Failed to save schematic:", rr), Er("Error"), rr instanceof Cr.d && rr.errorMessageForUser) && qr.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: rr.errorMessageForUser,
            textOpts: {
              subtitle: null !== (tr = rr.errorMessageTranslationParams) && void 0 !== tr ? tr : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            Er("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: fr,
        updateSchematicData: Or,
        setTexturePack: Fr,
        initializeTexturePack: Ar,
        updateState: Hr,
        formEnabled: Jr,
        publishFormEnabled: Pr,
        hasUnsavedChanges: or,
        publishSuspendedUntil: Wr,
        canEditSourceWorld: !xr,
        saveSchematic: Ir,
        unpublishSchematic: function() {
          qr.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            destructive: !0,
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((rr => {
            !0 === rr && Ir(!1)
          }))
        },
        askingPublishingPolicy: ir,
        answerPublishingPolicy: function(rr) {
          nr(!1), rr && Ir(!0, br.J)
        },
        editSourceWorld: function() {
          Er("Loading"), yr.c.getSourceWorld(fr.schematicId).then((rr => {
            Rr.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Sr.o)("other"), lr((0, sr.d)("classic", rr)), null === wr || void 0 === wr || wr()
          })).catch((rr => {
            console.error("Failed to get source world:", rr), Er("Error"), setTimeout((() => {
              Er("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Rr.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), lr(dr()), null === wr || void 0 === wr || wr()
        }
      }
    }
  },
  6197: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);