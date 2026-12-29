export const id = 148;
export const ids = [148];
export const modules = {
  8756: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => uk,
      c: () => dk,
      e: () => Kk
    });
    var Xk = Ck(1579),
      Sk = (Ck(8765), Ck(1510)),
      Tk = Ck(1363),
      wk = Ck.n(Tk),
      ik = Ck(1884),
      Gk = (Ck(62), Ck(7495)),
      Vk = Ck(1917),
      Yk = Ck(1402);

    function dk(kk) {
      let {
        children: ek,
        label: Ck,
        className: Tk,
        circleInfoText: Gk,
        disabled: dk,
        onLabelClick: uk
      } = kk;
      const {
        t: Kk
      } = (0, Sk.D)(), Qk = (0, Yk.jsxs)(Xk.e, {
        level: 2,
        surface: "panel",
        className: wk()("Label", {
          ClickableLabel: void 0 !== uk
        }),
        "data-click-sound": void 0 === uk || dk ? void 0 : "on",
        onClick: uk,
        children: [Kk(Ck), Gk && (0, Yk.jsx)(Vk.c, {
          name: "circle-info"
        })]
      });
      return (0, Yk.jsxs)("div", {
        className: wk()("LabeledInput", {
          [Tk]: Tk,
          DisabledLabelInput: dk
        }),
        children: [Gk && (0, Yk.jsx)(ik.g, {
          tooltipInner: (0, Yk.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Kk(Gk)
          }),
          children: Qk
        }), !Gk && Qk, ek]
      })
    }

    function uk(kk) {
      let {
        checked: ek,
        setChecked: Ck,
        disabled: Sk = !1,
        ariaLabel: Tk
      } = kk;
      return (0, Yk.jsx)(Xk.e, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Sk || void 0,
        onClick: kk => {
          Sk || Ck(!ek)
        },
        children: (0, Yk.jsx)(Gk.b, {
          checked: ek,
          onChange: kk => {
            Ck(kk.target.checked)
          },
          disabled: Sk,
          ariaLabel: Tk
        })
      })
    }

    function Kk(kk) {
      let {
        checked: ek,
        setChecked: Ck,
        disabled: Xk
      } = kk;
      return (0, Yk.jsx)("div", {
        className: wk()("SwitchContainer", {
          SwitchContainerDisabled: Xk
        }),
        "data-click-sound": Xk ? void 0 : "on",
        onClick: () => {
          Xk || Ck(!ek)
        },
        children: (0, Yk.jsx)(Gk.b, {
          checked: ek,
          onChange: kk => {
            Ck(kk.target.checked)
          },
          disabled: !!Xk
        })
      })
    }
  },
  8773: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(8779),
      wk = Ck(1510),
      ik = Ck(1579),
      Gk = Ck(1402);
    const Vk = [...Tk.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Yk(kk) {
      const {
        disabled: ek,
        hideWrapper: Ck
      } = kk, {
        t: Xk
      } = (0, wk.D)(), Sk = (kk.advancedMode ? Vk.map((ek => [ek, kk.callbacks[ek]])) : Tk.h.map((ek => [ek, kk.callbacks[ek]]))).map((kk => {
        let [Ck, Xk] = kk;
        return (0, Gk.jsx)(dk, {
          plugin: Ck,
          callbacks: Xk,
          disabled: ek
        }, Ck)
      }));
      return Ck ? (0, Gk.jsx)("div", {
        className: "PluginsGrid",
        children: Sk
      }) : (0, Gk.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Gk.jsx)("div", {
          className: "SectionTitle",
          children: Xk("worldBuilder:pluginsSection")
        }), (0, Gk.jsx)(ik.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Sk
        })]
      })
    }

    function dk(kk) {
      let {
        plugin: ek,
        callbacks: {
          isEnabled: Ck,
          HZ: Xk
        },
        disabled: Tk
      } = kk;
      const {
        t: Vk
      } = (0, wk.D)(), Yk = Ck();
      return (0, Gk.jsxs)(ik.e, {
        level: 2,
        className: Sk()("PluginCard", {
          PluginCardEnabled: Yk,
          PluginCardDisabledForm: Tk
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Tk || void 0,
        onClick: () => {
          Tk || Xk(!Yk)
        },
        children: [(0, Gk.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Gk.jsx)("img", {
            src: `/textures/games/classic/customGames/${ek}.png`,
            alt: ek
          })
        }), (0, Gk.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Gk.jsx)("div", {
            className: "PluginCardTitle",
            children: Vk(uk[ek])
          }), (0, Gk.jsx)("div", {
            className: "PluginCardDescription",
            children: Vk(Kk[ek])
          })]
        }), (0, Gk.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Vk(Yk ? "general:on" : "general:off")
        })]
      })
    }
    const uk = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Kk = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8796: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1510),
      wk = Ck(1917),
      ik = Ck(1402);

    function Gk(kk) {
      let {
        textKey: ek,
        allowed: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Tk.D)();
      return (0, ik.jsxs)("li", {
        className: Sk()("PolicyListItem", Ck ? "Allowed" : "NotAllowed"),
        children: [(0, ik.jsx)(wk.c, {
          name: Ck ? "check" : "x"
        }), (0, ik.jsx)("span", {
          children: Xk(ek)
        })]
      })
    }

    function Vk(kk) {
      let {
        allowed: ek,
        notAllowed: Ck
      } = kk;
      return (0, ik.jsxs)("ul", {
        className: "PolicyList",
        children: [ek.map((kk => (0, ik.jsx)(Gk, {
          textKey: kk,
          allowed: !0
        }, kk))), Ck.map((kk => (0, ik.jsx)(Gk, {
          textKey: kk,
          allowed: !1
        }, kk)))]
      })
    }
  },
  8784: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Pk,
      f: () => xk
    });
    var Xk = Ck(62),
      Sk = Ck(4170),
      Tk = Ck(1510),
      wk = Ck(8756),
      ik = Ck(1917),
      Gk = Ck(1876),
      Vk = Ck(2007),
      Yk = Ck(8788),
      dk = Ck(8796),
      uk = Ck(1402);
    const Kk = Sk.B.map((kk => `worldBuilder:publishingPolicy_${kk}`)),
      Qk = Object.keys(Sk.C).map((kk => `worldBuilder:publishingPolicy_${kk}`));

    function Jk(kk) {
      let {
        onScrolledToEnd: ek
      } = kk;
      return (0, uk.jsx)(Yk.c, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: ek,
        children: (0, uk.jsx)(dk.c, {
          allowed: Kk,
          notAllowed: Qk
        })
      })
    }

    function Pk(kk) {
      let {
        onAnswer: ek
      } = kk;
      const [Ck, Sk] = (0, Xk.useState)(!1), [Tk, ik] = (0, Xk.useState)(!1), Vk = (0, Xk.useCallback)((() => {
        ik(!0)
      }), []);
      return (0, uk.jsxs)(Gk.j, {
        close: () => {
          ek(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !Ck,
          onClick: () => {
            ek(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            ek(!1)
          }
        },
        children: [(0, uk.jsx)(Jk, {
          onScrolledToEnd: Vk
        }), (0, uk.jsx)(wk.c, {
          className: "PublishingPolicyAgree",
          label: Tk ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !Tk,
          onLabelClick: () => {
            Sk(!Ck)
          },
          children: (0, uk.jsx)(wk.b, {
            checked: Ck,
            setChecked: Sk,
            disabled: !Tk
          })
        })]
      })
    }

    function xk() {
      const {
        t: kk
      } = (0, Tk.D)(), [ek, Ck] = (0, Xk.useState)(!1);
      return (0, uk.jsxs)(uk.Fragment, {
        children: [(0, uk.jsxs)(Vk._, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Ck(!0)
          },
          children: [(0, uk.jsx)(ik.c, {
            name: "shield-halved"
          }), " ", kk("worldBuilder:publishingPolicy")]
        }), ek && (0, uk.jsx)(Gk.j, {
          close: () => {
            Ck(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, uk.jsx)(Jk, {})
        })]
      })
    }
  },
  8749: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      f: () => Pk,
      j: () => ck
    });
    Ck(62);
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(447),
      wk = Ck(8779),
      ik = Ck(758),
      Gk = Ck(8756),
      Vk = Ck(5887),
      Yk = Ck(1917),
      dk = Ck(1510),
      uk = Ck(8773),
      Kk = Ck(1579),
      Qk = Ck(1402);

    function Jk(kk) {
      let {
        icon: ek,
        title: Ck,
        disabled: Xk,
        children: Tk
      } = kk;
      return (0, Qk.jsxs)(Kk.e, {
        level: 3,
        surface: "control",
        className: Sk()("ManageCard", {
          ManageCardDisabled: Xk
        }),
        children: [(0, Qk.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Qk.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Qk.jsx)(Yk.c, {
              name: ek
            })
          }), (0, Qk.jsx)("div", {
            children: (0, Qk.jsx)("h2", {
              className: "ManageCardTitle",
              children: Ck
            })
          })]
        }), (0, Qk.jsxs)("div", {
          className: "ManageCardBody",
          children: [Tk, Xk && (0, Qk.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Pk(kk) {
      let {
        label: ek,
        caption: Ck,
        problem: Xk,
        children: Sk
      } = kk;
      return (0, Qk.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== ek && (0, Qk.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: ek
        }), Sk, Xk && (0, Qk.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: Xk
        }), !Xk && Ck && (0, Qk.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Ck
        })]
      })
    }

    function xk(kk) {
      let {
        label: ek,
        caption: Ck,
        disabled: Xk,
        children: Tk
      } = kk;
      return (0, Qk.jsxs)("div", {
        className: Sk()("ManageField", {
          ManageFieldDisabled: Xk
        }),
        children: [(0, Qk.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Qk.jsx)("div", {
            className: "ManageFieldLabel",
            children: ek
          }), (0, Qk.jsx)("div", {
            className: "ManageFieldCaption",
            children: Ck
          })]
        }), (0, Qk.jsx)("div", {
          className: "ManageFieldControl",
          children: Tk
        })]
      })
    }

    function ck(kk) {
      var ek, Ck;
      let {
        schematicData: Xk,
        updateSchematicData: Sk,
        publishFormEnabled: Yk,
        formEnabled: Kk
      } = kk;
      const {
        t: Pk
      } = (0, dk.D)(), ck = !Yk, Ak = {
        tpRequests: {
          isEnabled: () => !Xk.disableTpRequests,
          HZ: kk => Sk("disableTpRequests", !kk)
        },
        spawnProtection: {
          isEnabled: () => !Xk.disableSpawnProtection,
          HZ: kk => Sk("disableSpawnProtection", !kk)
        },
        spawnReset: {
          isEnabled: () => !!Xk.enableSpawnReset,
          HZ: kk => Sk("enableSpawnReset", kk)
        },
        smpMarketplace: {
          isEnabled: () => !!Xk.enableSmpMarketplace,
          HZ: kk => Sk("enableSmpMarketplace", kk)
        },
        survivalGuns: {
          isEnabled: () => !!Xk.enableSurvivalGuns,
          HZ: kk => Sk("enableSurvivalGuns", kk)
        },
        fallDamage: {
          isEnabled: () => !Xk.disableFallDamage,
          HZ: kk => Sk("disableFallDamage", !kk)
        },
        dayNight: {
          isEnabled: () => !!Xk.enableDayNight,
          HZ: kk => Sk("enableDayNight", kk)
        }
      };
      return (0, Qk.jsxs)(Qk.Fragment, {
        children: [!1 === Xk.schematicContainsSpawnBlock && (0, Qk.jsx)("div", {
          className: "ManageWarningBanner",
          children: Pk("worldBuilder:mustContainSpawnBlock")
        }), (0, Qk.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Qk.jsxs)(Jk, {
            icon: "globe",
            title: Pk("worldBuilder:worldRulesSection"),
            disabled: !Kk,
            children: [(0, Qk.jsx)(xk, {
              label: Pk("classic:defaultGamemode"),
              caption: Pk("classic:defaultGamemodeDescription"),
              disabled: ck,
              children: (0, Qk.jsx)(Vk.c, {
                controlClassName: "ManageDropdown",
                options: wk.D.map((kk => ({
                  value: kk,
                  label: Tk.C[kk]
                }))),
                value: Xk.defaultGamemode,
                onChange: kk => Sk("defaultGamemode", kk.value)
              })
            }), (0, Qk.jsx)(xk, {
              label: Pk("classic:voidDeathHeight"),
              caption: Pk("classic:voidDeathHeightDescription"),
              disabled: ck,
              children: (0, Qk.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Qk.jsx)("input", {
                  type: "number",
                  max: ik.G,
                  value: null !== (ek = Xk.voidDeathHeight) && void 0 !== ek ? ek : "",
                  onChange: kk => {
                    const ek = parseInt(kk.target.value);
                    Sk("voidDeathHeight", ek)
                  }
                }), (0, Qk.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Pk("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Qk.jsx)(xk, {
              label: Pk("classic:worldBorder"),
              caption: Pk("classic:worldBorderDescription"),
              disabled: ck,
              children: (0, Qk.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Qk.jsx)("input", {
                  type: "number",
                  min: ik.O,
                  max: ik.J,
                  placeholder: Pk("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Ck = Xk.worldBorder) && void 0 !== Ck ? Ck : "",
                  onChange: kk => {
                    const ek = parseInt(kk.target.value);
                    Sk("worldBorder", isNaN(ek) ? null : ek)
                  }
                }), (0, Qk.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Pk("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Qk.jsx)(xk, {
              label: Pk("classic:disableMobs"),
              caption: Pk("classic:disableMobsDescription"),
              disabled: ck,
              children: (0, Qk.jsx)(Gk.e, {
                checked: Xk.disableMobs,
                setChecked: kk => Sk("disableMobs", kk),
                disabled: ck
              })
            })]
          }), (0, Qk.jsxs)(Jk, {
            icon: "user-group",
            title: Pk("worldBuilder:playerAndLobbySection"),
            disabled: !Kk,
            children: [(0, Qk.jsx)(xk, {
              label: Pk("classic:disableKeepInventory"),
              caption: Pk("classic:disableKeepInventoryDescription"),
              disabled: ck,
              children: (0, Qk.jsx)(Gk.e, {
                checked: Xk.disableKeepInventory,
                setChecked: kk => Sk("disableKeepInventory", kk),
                disabled: ck
              })
            }), (0, Qk.jsx)(xk, {
              label: Pk("classic:persistInventory"),
              caption: Pk("classic:persistInventoryDescription"),
              disabled: ck,
              children: (0, Qk.jsx)(Vk.c, {
                controlClassName: "ManageDropdown",
                options: wk.i.map((kk => ({
                  value: kk,
                  label: Tk.i[kk]
                }))),
                value: Xk.persistInventory,
                onChange: kk => Sk("persistInventory", kk.value)
              })
            }), (0, Qk.jsx)(xk, {
              label: Pk("classic:persistWorld"),
              caption: Pk("classic:persistWorldDescription"),
              disabled: ck,
              children: (0, Qk.jsx)(Gk.e, {
                checked: Xk.persistWorld,
                setChecked: kk => Sk("persistWorld", kk),
                disabled: ck
              })
            }), (0, Qk.jsx)(xk, {
              label: Pk("classic:disableLobbySpawn"),
              caption: Pk("classic:disableLobbySpawnDescription"),
              disabled: ck,
              children: (0, Qk.jsx)(Gk.e, {
                checked: Xk.disableLobbySpawn,
                setChecked: kk => Sk("disableLobbySpawn", kk),
                disabled: ck
              })
            }), (0, Qk.jsx)(xk, {
              label: Pk("classic:hideLobbyCode"),
              caption: Pk("classic:hideLobbyCodeDescription"),
              disabled: ck,
              children: (0, Qk.jsx)(Gk.e, {
                checked: Xk.hideLobbyCode,
                setChecked: kk => Sk("hideLobbyCode", kk),
                disabled: ck
              })
            })]
          })]
        }), (0, Qk.jsx)(Jk, {
          icon: "layer-group",
          title: Pk("worldBuilder:pluginsSection"),
          disabled: !Kk,
          children: (0, Qk.jsx)(uk.d, {
            callbacks: Ak,
            disabled: ck,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8741: (kk, ek, Ck) => {
    Ck.d(ek, {
      h: () => Pe,
      e: () => Je,
      g: () => Qe,
      j: () => xe
    });
    var Xk = Ck(62),
      Sk = Ck(1874),
      Tk = Ck(2007),
      wk = Ck(2391),
      ik = Ck(1510),
      Gk = Ck(2019),
      Vk = Ck(1884),
      Yk = Ck(1917),
      dk = Ck(745),
      uk = Ck(8749),
      Kk = Ck(8781),
      Qk = Ck(1363),
      Jk = Ck.n(Qk),
      Pk = Ck(2140),
      xk = Ck(2058),
      ck = Ck(3168),
      Ak = Ck(1414),
      yk = Ck(8708),
      Uk = Ck(8803),
      Rk = Ck(7495),
      lk = Ck(2013),
      pk = Ck(8800),
      nk = Ck(8796),
      fk = Ck(1618),
      Zk = Ck(2534),
      ak = Ck(417),
      qk = Ck(2334);
    const bk = 2048,
      rk = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      Mk = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class jk extends Error {}
    class Lk extends Error {}
    class zk extends Error {}
    var hk = Ck(1402);
    const Dk = 50,
      Ek = .3;

    function sk(kk, ek) {
      const Ck = document.createElement("canvas"),
        {
          width: Xk,
          height: Sk
        } = function(kk, ek) {
          const Ck = Math.min(1, bk / Math.max(kk, ek));
          return {
            width: Math.max(1, Math.round(kk * Ck)),
            height: Math.max(1, Math.round(ek * Ck))
          }
        }(kk.naturalWidth, kk.naturalHeight);
      Ck.width = Xk, Ck.height = Sk;
      const Tk = Ck.getContext("2d");
      if (!Tk) throw new Error(`No 2d context for a ${Xk}x${Sk} canvas`);
      Tk.imageSmoothingQuality = "high", Tk.drawImage(kk, 0, 0, Xk, Sk);
      let wk = .92,
        ik = Ck.toDataURL("image/jpeg", wk);
      for (; .75 * ik.length > ek && wk > .05;) wk -= .05, ik = Ck.toDataURL("image/jpeg", wk);
      if (!ik.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${Xk}x${Sk} canvas`);
      return {
        dataUrl: ik,
        finalQuality: wk
      }
    }
    async function Ik(kk) {
      const ek = await
      function(kk) {
        return new Promise(((ek, Ck) => {
          const Xk = new FileReader;
          Xk.onload = () => ek(Xk.result), Xk.onerror = () => {
            var kk;
            return Ck(null !== (kk = Xk.error) && void 0 !== kk ? kk : new Error("Couldn't read the file"))
          }, Xk.readAsDataURL(kk)
        }))
      }(kk), Ck = await
      function(kk) {
        return new Promise(((ek, Ck) => {
          const Xk = new Image;
          Xk.onload = () => ek(Xk), Xk.onerror = () => Ck(new zk("Failed to load image")), Xk.src = kk
        }))
      }(ek);
      if (0 === Ck.naturalWidth || 0 === Ck.naturalHeight) throw new zk(`Image has no size (${Ck.naturalWidth}x${Ck.naturalHeight})`);
      if (Ck.naturalHeight > Ck.naturalWidth) throw new jk;
      const Xk = 1024 * Dk,
        {
          dataUrl: Sk,
          finalQuality: Tk
        } = sk(Ck, Xk);
      if (Math.ceil(.75 * Sk.length) > Xk) throw new Lk;
      return {
        base64Jpg: Sk,
        heavilyCompressed: Tk < Ek
      }
    }

    function tk(kk) {
      var ek;
      let {
        schematicId: Ck,
        hasReadUploadPolicy: Sk,
        onPolicyValidationError: Gk,
        onThumbnailReady: Vk
      } = kk;
      const {
        t: uk
      } = (0, ik.D)(), [Kk, Qk] = (0, Xk.useState)(null), [Pk, xk] = (0, Xk.useState)(""), [ck, Ak] = (0, Xk.useState)(""), [yk, lk] = (0, Xk.useState)(!0), [pk, nk] = (0, Xk.useState)(!1), fk = (0, Xk.useRef)(!1), [bk, Dk] = (0, Xk.useState)(null), [Ek, sk] = (0, Xk.useState)(!1), [tk, Wk] = (0, Xk.useState)(!1), Hk = (0, Xk.useRef)(0), vk = kk => (Dk(null), sk(!1), Qk(null), xk(kk), ++Hk.current), {
        getRootProps: mk,
        getInputProps: Ok,
        isDragActive: gk
      } = (0, Uk.c)({
        accept: {
          "image/*": rk
        },
        multiple: !1,
        onDropRejected: kk => {
          kk.some((kk => kk.errors.some((kk => "file-invalid-type" === kk.code)))) && (vk(""), Dk(uk("feedback:fileTypeImages")))
        },
        onDrop: async kk => {
          if (0 === kk.length) return;
          const ek = kk[0],
            Ck = vk(ek.name);
          try {
            const kk = await Ik(ek);
            if (Ck !== Hk.current) return;
            Qk(kk), sk(kk.heavilyCompressed)
          } catch (Xk) {
            if (Ck !== Hk.current) return;
            const kk = function(kk, ek) {
              if (kk instanceof jk) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (kk instanceof Lk) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (kk instanceof zk) {
                const kk = ek.name.toLowerCase();
                return Mk.has(ek.type) || rk.some((ek => kk.endsWith(ek))) ? {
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
            }(Xk, ek);
            null !== kk.reportCode && (0, Zk.reportClientError)("uncaught", Xk, kk.reportCode), Dk(uk(kk.key, kk.params))
          }
        },
        useFsAccessApi: !1
      }), Nk = Pk.length <= 30 ? Pk : `${Pk.slice(0,27)}...`, Bk = null !== (ek = null === Kk || void 0 === Kk ? void 0 : Kk.base64Jpg) && void 0 !== ek ? ek : null, Fk = ck.trim(), ke = Fk.length >= dk.g && Fk.length <= dk.f, ee = tk && !Kk && !bk, Ce = tk && !ke;
      return (0, hk.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, hk.jsxs)("div", {
          ...mk({
            className: Jk()("ThumbnailUploadDropzone", {
              ActiveDrag: gk,
              ValidationError: ee
            })
          }),
          children: [(0, hk.jsx)("input", {
            ...Ok()
          }), !gk && Bk ? (0, hk.jsxs)(hk.Fragment, {
            children: [(0, hk.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, hk.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, hk.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, hk.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, hk.jsx)("img", {
                    src: Bk,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, hk.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, hk.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, hk.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, hk.jsx)("img", {
                    src: Bk,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, hk.jsxs)("div", {
              children: [(0, hk.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Nk
              }), (0, hk.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: uk("thumbnail:preview")
              })]
            })]
          }) : (0, hk.jsxs)(hk.Fragment, {
            children: [(0, hk.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, hk.jsx)(Yk.c, {
                name: "image"
              })
            }), (0, hk.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: uk("thumbnail:dragImageHere")
            })]
          })]
        }), ee && (0, hk.jsx)("div", {
          className: "ThumbnailUploadError",
          children: uk("thumbnail:imageRequired")
        }), (0, hk.jsx)(wk.c, {
          className: Jk()("ThumbnailUploadNameInput", {
            ValidationError: Ce
          }),
          placeholderText: uk("thumbnail:thumbnailName"),
          defaultValue: ck,
          onValueChange: kk => {
            Ak(kk)
          },
          maxLength: dk.f
        }), Ce && (0, hk.jsx)("div", {
          className: "ThumbnailUploadError",
          children: uk("thumbnail:nameRequired", {
            min: dk.g,
            max: dk.f
          })
        }), (0, hk.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, hk.jsx)(Rk.b, {
            checked: yk,
            onChange: kk => {
              lk(kk.target.checked)
            }
          }), uk("thumbnail:setAsThumbnailOnceApproved")]
        }), Ek && (0, hk.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: uk("thumbnail:heavyCompressionWarning")
        }), bk && (0, hk.jsx)("div", {
          className: "ThumbnailUploadError",
          children: bk
        }), (0, hk.jsx)(Tk.i, {
          disabled: pk,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (Wk(!0), !fk.current && Kk && ke && Sk) {
              fk.current = !0, nk(!0), Dk(null);
              try {
                await Vk(Kk.base64Jpg, Fk, yk ? Ck : null)
              } catch (kk) {
                const ek = function(kk) {
                  var ek;
                  if (kk instanceof ak.b && kk.errorMessageForUser) return {
                    key: kk.errorMessageForUser,
                    params: null !== (ek = kk.errorMessageTranslationParams) && void 0 !== ek ? ek : void 0,
                    reportCode: null
                  };
                  const Ck = `thumbnail_upload_${(0,qk.g)(kk)}`;
                  return kk instanceof ak.b && 429 === kk.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: Ck
                  } : (0, qk.b)(kk) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: Ck
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: Ck
                  }
                }(kk);
                null !== ek.reportCode && (0, Zk.reportClientError)("uncaught", kk, ek.reportCode), Dk(uk(ek.key, ek.params))
              } finally {
                fk.current = !1, nk(!1)
              }
            } else Sk || Gk()
          },
          children: uk(pk ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Wk = 2e3;

    function Hk(kk) {
      let {
        schematicId: ek,
        ownedThumbnailCount: Ck,
        onClose: Sk,
        onThumbnailReady: Tk
      } = kk;
      const {
        t: wk
      } = (0, ik.D)(), {
        userContext: Vk
      } = (0, Ak.b)(), [uk, Kk] = (0, Xk.useState)(!1), [Qk, Pk] = (0, Xk.useState)(!1), [xk, ck] = (0, Xk.useState)(!1), yk = (0, Xk.useRef)(), {
        loading: Uk,
        eligibility: Zk
      } = (0, pk.b)(), ak = (0, pk.d)();
      (0, Xk.useEffect)((() => () => {
        clearTimeout(yk.current)
      }), []);
      const qk = [];
      Vk.isLoggedIn() || qk.push(wk("thumbnail:mustBeLoggedInToUpload")), Ck >= dk.R && qk.push(wk("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: dk.R
      }));
      const bk = null === Zk || void 0 === Zk ? void 0 : Zk.thumbnailUploadWait;
      if (bk && qk.push(ak("accountAge" === bk.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", bk.until)), !uk && qk.length > 0) return (0, hk.jsxs)(hk.Fragment, {
        children: [(0, hk.jsx)(fk.c, {
          role: "heading",
          "aria-level": 1,
          children: wk("thumbnail:cannotUploadThumbnail")
        }), (0, hk.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: qk.map((kk => (0, hk.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, hk.jsx)(Yk.c, {
              name: "triangle-exclamation"
            }), (0, hk.jsx)("span", {
              children: kk
            })]
          }, kk)))
        })]
      });
      if (Uk) return (0, hk.jsxs)(hk.Fragment, {
        children: [(0, hk.jsx)(fk.c, {
          role: "heading",
          "aria-level": 1,
          children: wk("thumbnail:uploadThumbnail")
        }), (0, hk.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, hk.jsx)(Gk.b, {})
        })]
      });
      return (0, hk.jsxs)(hk.Fragment, {
        children: [(0, hk.jsx)(fk.c, {
          role: "heading",
          "aria-level": 1,
          children: wk("thumbnail:uploadThumbnail")
        }), (0, hk.jsxs)("div", {
          className: Jk()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: uk
          }),
          children: [uk && (0, hk.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, hk.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, hk.jsx)(Yk.c, {
                name: "check"
              }), (0, hk.jsx)(lk.d, {})]
            }), (0, hk.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: wk("thumbnail:thumbnailUploaded")
            })]
          }), (0, hk.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, hk.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, hk.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: wk("thumbnail:chooseImage", {
                  maxSizeKb: Dk
                })
              }), (0, hk.jsx)(tk, {
                schematicId: ek,
                hasReadUploadPolicy: Qk,
                onPolicyValidationError: () => {
                  ck(!0)
                },
                onThumbnailReady: async (kk, ek, Ck) => {
                  await Tk(kk, ek, Ck), Kk(!0), yk.current = setTimeout(Sk, Wk)
                }
              })]
            }), (0, hk.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, hk.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: wk("thumbnail:uploadPolicy")
              }), (0, hk.jsx)(nk.c, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, hk.jsxs)("label", {
                className: Jk()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: xk && !Qk
                }),
                children: [(0, hk.jsx)(Rk.b, {
                  checked: Qk,
                  onChange: kk => {
                    Pk(kk.target.checked)
                  }
                }), wk("thumbnail:agreeToUploadPolicy")]
              }), xk && !Qk && (0, hk.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: wk("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var vk = Ck(1579);

    function mk(kk) {
      let {
        imageUrl: ek,
        thumbnailName: Ck,
        onClose: Xk
      } = kk;
      const {
        t: Sk
      } = (0, ik.D)();
      return (0, hk.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, hk.jsx)(fk.c, {
          children: Sk("thumbnail:deleteThumbnail")
        }), (0, hk.jsxs)(vk.e, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== ek && (0, hk.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: ek,
            alt: Ck
          }), (0, hk.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Ck
          })]
        }), (0, hk.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Sk("thumbnail:deleteThumbnailConfirmation")
        }), (0, hk.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, hk.jsxs)(Tk.S, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Xk(!0),
            children: [(0, hk.jsx)(Yk.c, {
              name: "trash-can"
            }), " ", Sk("general:delete")]
          }), (0, hk.jsx)(Tk.g, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Xk(!1),
            children: Sk("general:cancel")
          })]
        })]
      })
    }
    var Ok = Ck(145);
    const gk = ["thumbnail:policyFollowGuidelines"],
      Nk = {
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
          policyRows: gk,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: gk,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: gk,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Bk(kk) {
      let {
        rejectedThumbnails: ek,
        isAcknowledging: Ck,
        onAcknowledge: Xk
      } = kk;
      const {
        t: Sk
      } = (0, ik.D)();
      return (0, hk.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, hk.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Sk("thumbnail:rejectedByModerators")
        }), ek.map((kk => (0, hk.jsx)(Fk, {
          rejected: kk
        }, kk.thumbnail.id))), (0, hk.jsx)(Tk.i, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Xk,
          disabled: Ck,
          children: Ck ? (0, hk.jsx)(Gk.b, {}) : Sk("thumbnail:gotIt")
        })]
      })
    }

    function Fk(kk) {
      var ek;
      let {
        rejected: {
          thumbnail: Ck,
          rejection: Xk
        }
      } = kk;
      const {
        t: Sk
      } = (0, ik.D)(), Tk = null !== (ek = (0, Ok.e)(Nk, Xk.policyId)) && void 0 !== ek ? ek : Nk["custom-game-bad-thumbnail"], wk = new Date(Xk.at).toLocaleDateString();
      return (0, hk.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, hk.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Ck.preview && (0, hk.jsx)("img", {
            src: Ck.preview,
            alt: Ck.name
          }), null === Ck.preview && (0, hk.jsx)(Yk.c, {
            name: "image-slash"
          })]
        }), (0, hk.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, hk.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Ck.name
          }), (0, hk.jsx)("div", {
            children: null !== Xk.gameName ? Sk("thumbnail:rejectedGameAndDate", {
              game: Xk.gameName,
              date: wk
            }) : wk
          }), null !== Xk.reason && (0, hk.jsx)("div", {
            children: Sk("creatorModeration:moderatorNote", {
              reason: Xk.reason
            })
          }), Tk.policyRows.length > 0 && (0, hk.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Tk.policyRows.map((kk => (0, hk.jsxs)("li", {
              children: [(0, hk.jsx)(Yk.c, {
                name: "x"
              }), (0, hk.jsx)("span", {
                children: Sk(kk)
              })]
            }, kk)))
          }), (0, hk.jsxs)("div", {
            children: [null !== Tk.example && null === Xk.reason && `${Sk(Tk.example)} `, Sk(Tk.fix)]
          })]
        })]
      })
    }
    var ke = Ck(1522);

    function ee(kk) {
      return null !== kk.preview ? kk.preview : kk.approved ? `${ke.clientSideServerUrls.s3Url}/${(0,Pk.f)(kk.id)}` : null
    }

    function Ce(kk) {
      return null !== kk.pendingKey ? {
        pendingKey: kk.pendingKey
      } : {
        thumbnailId: kk.id
      }
    }

    function Xe(kk) {
      var ek, Ck;
      let {
        schematicData: wk,
        updateSchematicData: Vk,
        publishFormEnabled: dk,
        onClose: uk
      } = kk;
      const {
        t: Kk
      } = (0, ik.D)(), {
        userContext: Qk,
        isUserContextUpdating: Pk
      } = (0, Ak.b)(), Uk = (0, ck.b)(), [Rk, lk] = (0, Xk.useState)([]), [pk, nk] = (0, Xk.useState)([]), [fk, Zk] = (0, Xk.useState)(!0), [ak, qk] = (0, Xk.useState)(!1), [bk, rk] = (0, Xk.useState)(null !== (ek = wk.customThumbnailId) && void 0 !== ek ? ek : null), [Mk, jk] = (0, Xk.useState)(null), Lk = (0, Xk.useRef)(null !== (Ck = wk.customThumbnailId) && void 0 !== Ck ? Ck : null), zk = (0, Xk.useRef)(0), Dk = (0, Xk.useRef)(null), Ek = (0, Xk.useRef)(null), sk = (0, Xk.useRef)(null), Ik = (0, Xk.useRef)(!1);

      function tk(kk, ek) {
        sk.current && (clearTimeout(sk.current), sk.current = null), jk(kk), null !== kk && ek && (sk.current = setTimeout((() => {
          jk(null), sk.current = null
        }), 5e3))
      }(0, Xk.useEffect)((() => () => {
        clearTimeout(Ek.current), clearTimeout(sk.current)
      }), []);
      const Wk = (0, Xk.useCallback)((() => {
        Zk(!0), xk.c.getOwnedThumbnails(Qk).then((kk => {
          const ek = [],
            Ck = [];
          for (const Xk of kk.thumbnails) Xk.rejection ? ek.push({
            thumbnail: Xk,
            rejection: Xk.rejection
          }) : Ck.push(Xk);
          ek.sort(((kk, ek) => ek.rejection.at - kk.rejection.at)), Ck.sort(((kk, ek) => {
            const Ck = kk.approved ? 1 : 0,
              Xk = (ek.approved ? 1 : 0) - Ck;
            return 0 !== Xk ? Xk : ek.lastUpdatedAt - kk.lastUpdatedAt
          })), nk(ek), lk(Ck)
        })).catch((kk => {
          console.error("Failed to fetch thumbnails:", kk)
        })).finally((() => {
          Zk(!1)
        }))
      }), [Qk]);
      async function Ok(kk, ek, Ck) {
        return xk.c.uploadSchematicThumbnail(Qk, kk, ek, Ck).then((() => {
          tk({
            text: Kk("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Wk()
        }))
      }

      function gk() {
        zk.current = Date.now(), Ek.current = null;
        const kk = Dk.current;
        Dk.current = null, tk({
          text: Kk("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), xk.c.setSchematicThumbnail(Qk, wk.schematicId, kk).then((() => {
          Uk.current && (tk({
            text: Kk("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Lk.current = kk, Vk("customThumbnailId", kk), Vk("customThumbnailBlurhash", void 0), Vk("customThumbnailVariants", void 0))
        })).catch((kk => {
          Uk.current && (tk({
            text: kk.errorMessageForUser ? Kk(kk.errorMessageForUser, kk.errorMessageTranslationParams) : Kk("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), rk(Lk.current))
        }))
      }

      function Nk(kk) {
        rk(kk), Dk.current = kk;
        const ek = Date.now() - zk.current;
        ek >= 1e3 ? gk() : (tk({
          text: Kk("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Ek.current || (Ek.current = setTimeout((() => {
          gk()
        }), 1e3 - ek)))
      }
      return (0, Xk.useEffect)((() => {
        !1 === Pk && Wk()
      }), [Pk, Wk]), (0, hk.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, hk.jsxs)("div", {
          className: "SectionTitle",
          children: [Kk("thumbnail:gameThumbnail"), Mk && (0, hk.jsx)("span", {
            className: Jk()("ThumbnailActionMsg", `ThumbnailActionMsg--${Mk.type}`),
            children: Mk.text
          })]
        }), (0, hk.jsxs)(vk.e, {
          level: 2,
          className: "SectionBody",
          children: [pk.length > 0 && (0, hk.jsx)(Bk, {
            rejectedThumbnails: pk,
            isAcknowledging: ak,
            onAcknowledge: async function() {
              qk(!0);
              const kk = await Promise.allSettled(pk.map((kk => {
                let {
                  thumbnail: ek
                } = kk;
                return xk.c.deleteSchematicThumbnail(Qk, Ce(ek))
              })));
              if (!Uk.current) return;
              qk(!1);
              const ek = kk.filter((kk => "rejected" === kk.status));
              ek.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", ek), tk({
                text: Kk("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Wk()
            }
          }), (0, hk.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, hk.jsxs)(vk.e, {
              level: 3,
              surface: "raised",
              className: Jk()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === bk
              }),
              "data-click-sound": "on",
              onClick: () => Nk(null),
              children: [(0, hk.jsx)(yk.e, {
                game: {
                  schematicId: wk.schematicId,
                  imageBlurhash: wk.imageBlurhash
                }
              }), (0, hk.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Kk("general:default")
              })]
            }), fk && (0, hk.jsx)(Gk.b, {}), Rk.map((kk => {
              var ek;
              const Ck = ee(kk);
              return (0, hk.jsxs)(vk.e, {
                level: 3,
                surface: "raised",
                className: Jk()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: kk.approved && bk === kk.id,
                  ThumbnailGridItemPending: !kk.approved
                }),
                "data-click-sound": kk.approved ? "on" : void 0,
                onClick: () => {
                  kk.approved && Nk(kk.id)
                },
                children: [null !== Ck && (0, hk.jsx)("img", {
                  src: Ck,
                  alt: kk.name
                }), (0, hk.jsx)(Tk.S, {
                  className: "ThumbnailDeleteButton",
                  onClick: ek => async function(kk, ek) {
                    kk.stopPropagation();
                    const Ck = await Sk.NotificationProvider.showCustomPopup({
                        body: kk => (0, hk.jsx)(mk, {
                          imageUrl: ee(ek),
                          thumbnailName: ek.name,
                          onClose: ek => {
                            ek && (Ik.current = !0), kk()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: uk
                      }).getResult(),
                      Xk = Ik.current;
                    Ik.current = !1, Xk && !0 === Ck && (Uk.current && tk({
                      text: Kk("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), xk.c.deleteSchematicThumbnail(Qk, Ce(ek)).then((() => {
                      Uk.current && (tk({
                        text: Kk("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== ek.id && Lk.current === ek.id && Nk(null), Wk())
                    })).catch((kk => {
                      Uk.current && tk({
                        text: kk.errorMessageForUser ? Kk(kk.errorMessageForUser, kk.errorMessageTranslationParams) : Kk("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(ek, kk),
                  children: (0, hk.jsx)(Yk.c, {
                    name: "trash-can"
                  })
                }), kk.approved && (0, hk.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: kk.name
                }), !kk.approved && (0, hk.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, hk.jsx)(Yk.c, {
                    name: "hourglass-clock"
                  })
                }), !kk.approved && (0, hk.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [kk.name, (0, hk.jsx)("br", {}), Kk("thumbnail:pendingApproval")]
                })]
              }, null !== (ek = kk.id) && void 0 !== ek ? ek : kk.pendingKey)
            })), (0, hk.jsxs)("div", {
              className: Jk()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !dk
              }),
              "data-click-sound": dk ? "on" : void 0,
              onClick: () => {
                dk && function(kk) {
                  let {
                    schematicId: ek,
                    ownedThumbnailCount: Ck,
                    onThumbnailReady: Xk,
                    onClose: Tk
                  } = kk;
                  Sk.NotificationProvider.showCustomPopup({
                    body: kk => (0, hk.jsx)(Hk, {
                      schematicId: ek,
                      ownedThumbnailCount: Ck,
                      onClose: kk,
                      onThumbnailReady: Xk
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Tk,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: wk.schematicId,
                  ownedThumbnailCount: Rk.length,
                  onThumbnailReady: Ok,
                  onClose: uk
                })
              },
              children: [(0, hk.jsx)(Yk.c, {
                name: "plus"
              }), (0, hk.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Kk("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var Se = Ck(3209),
      oe = Ck(8836),
      Te = Ck(8844),
      we = Ck(8851);

    function ie(kk) {
      let {
        schematicData: ek,
        setTexturePack: Ck,
        initializeTexturePack: Sk,
        publishFormEnabled: Tk
      } = kk;
      const {
        t: wk
      } = (0, ik.D)(), [Gk, Vk] = (0, Xk.useState)(null), [Yk, dk] = (0, Xk.useState)(null), [uk, Kk] = (0, Xk.useState)(!1), Qk = (0, ck.b)(), Pk = Tk && !uk, xk = ek.customTexturePackKey;

      function Ak(kk) {
        var ek;
        Vk(kk.metaData.id), dk(null !== (ek = kk.metaData.fromFolderName) && void 0 !== ek ? ek : null), (kk.metaData.id !== Se.s.CUSTOM || kk.metaData.fromFolderName) && Ck(kk)
      }
      return (0, Xk.useEffect)((() => {
        xk && (Kk(!0), (0, oe.e)(xk).then((kk => {
          var ek;
          Qk.current && (kk ? (Vk(kk.metaData.id), dk(null !== (ek = kk.metaData.fromFolderName) && void 0 !== ek ? ek : null), Sk(kk)) : console.error(`No texture pack at ${xk}`))
        })).catch((kk => {
          console.error("Error fetching texture pack: ", kk)
        })).finally((() => {
          Kk(!1)
        })))
      }), [xk, Sk, Qk]), (0, hk.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, hk.jsx)("div", {
          className: "SectionTitle",
          children: wk("customTexturePack:customTexturePack")
        }), (0, hk.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, hk.jsx)(vk.e, {
            level: 3,
            className: Jk()("TexturePack", {
              Selected: null === Gk && !uk,
              Disabled: !Pk
            }),
            "data-click-sound": Pk ? "on" : void 0,
            onClick: () => {
              Pk && (Vk(null), Ck(null), dk(null))
            },
            children: (0, hk.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(Se.s).map((kk => (0, hk.jsx)(Te.h, {
            id: kk,
            isSelected: kk === Gk,
            setSelected: Ak,
            disabled: !Pk
          }, kk)))]
        }), Gk === Se.s.CUSTOM && (0, hk.jsx)(we.d, {
          folderName: Yk,
          onTexturePackUpdated: Ak,
          disabled: !Pk,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Ge = Ck(8886),
      Ve = Ck(447),
      Ye = Ck(8756),
      de = Ck(5887);

    function ue(kk) {
      var ek;
      let {
        gameCategory: Ck,
        setGameCategory: Xk,
        disabled: Sk
      } = kk;
      const wk = null !== (ek = (0, Ve.Db)(Ck)) && void 0 !== ek ? ek : "other";
      return (0, hk.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, hk.jsx)(Ye.c, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Sk,
          children: (0, hk.jsx)(de.c, {
            options: Ve.kb.map((kk => ({
              value: kk,
              label: Ve.ib[kk]
            }))),
            value: wk,
            onChange: kk => {
              kk.value !== wk && Xk(Ve.cb[kk.value][0])
            }
          })
        }), (0, hk.jsx)(Ye.c, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Sk,
          children: (0, hk.jsx)(vk.e, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: Ve.cb[wk].map((kk => (0, hk.jsx)(Tk._, {
              active: kk === Ck,
              onClick: () => {
                Xk(kk)
              },
              children: (0, Ve.zb)(kk)
            }, kk)))
          })
        })]
      })
    }
    var Ke = Ck(8784);

    function Qe(kk) {
      let {
        editor: ek,
        onClose: Ck
      } = kk;
      const {
        t: Xk
      } = (0, ik.D)(), {
        schematicData: Sk,
        updateSchematicData: Tk,
        publishFormEnabled: Gk,
        formEnabled: Vk
      } = ek;
      return (0, hk.jsxs)(hk.Fragment, {
        children: [(0, hk.jsxs)(uk.b, {
          icon: "pen-to-square",
          title: Xk("worldBuilder:basicsSection"),
          disabled: !Vk,
          children: [(0, hk.jsx)(uk.f, {
            label: Xk("general:name"),
            caption: Xk("worldBuilder:schematicNameTagsHint"),
            children: (0, hk.jsx)(wk.c, {
              className: "SchematicPageName",
              defaultValue: Sk.name,
              onValueChange: kk => Tk("name", kk),
              placeholderText: Xk("worldBuilder:schematicNamePlaceholder"),
              maxLength: dk.$
            })
          }), (0, hk.jsx)(uk.f, {
            label: Xk("general:description"),
            children: (0, hk.jsx)(wk.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Sk.description,
              onValueChange: kk => Tk("description", kk),
              placeholderText: Xk("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: dk._
            })
          }), (0, hk.jsx)(ue, {
            gameCategory: Sk.gameCategory,
            setGameCategory: kk => Tk("gameCategory", kk),
            disabled: !Gk
          }), !0 === Sk.gamePublished && (0, hk.jsx)(Xe, {
            schematicData: Sk,
            updateSchematicData: Tk,
            publishFormEnabled: Gk,
            onClose: function() {
              null === Ck || void 0 === Ck || Ck()
            }
          }), (0, hk.jsx)(Ke.f, {})]
        }), (0, hk.jsx)(uk.j, {
          schematicData: Sk,
          updateSchematicData: Tk,
          publishFormEnabled: Gk,
          formEnabled: Vk
        }), !0 === Sk.gamePublished && (0, hk.jsx)(uk.b, {
          icon: "palette",
          title: Xk("worldBuilder:texturePackSection"),
          disabled: !Vk,
          children: (0, hk.jsx)(ie, {
            schematicData: Sk,
            setTexturePack: ek.setTexturePack,
            initializeTexturePack: ek.initializeTexturePack,
            publishFormEnabled: Gk
          })
        })]
      })
    }

    function Je(kk) {
      let {
        editor: ek
      } = kk;
      const {
        t: Ck
      } = (0, ik.D)(), {
        schematicData: Xk,
        formEnabled: Sk,
        hasUnsavedChanges: wk,
        publishSuspendedUntil: dk
      } = ek, uk = (0, pk.e)(), Kk = !0 === Xk.gamePublished ? dk : null, Qk = Sk && wk && null === Kk;
      return (0, hk.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Kk && (0, hk.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: uk(Kk)
        }), Sk && wk && null === Kk && (0, hk.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, hk.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Ck("worldBuilder:unsavedChanges")]
        }), (0, hk.jsx)(Vk.g, {
          tooltipInner: (0, hk.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Ck(Sk && !wk ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, hk.jsxs)(Tk.d, {
            className: "SaveChangesButton",
            onClick: () => ek.saveSchematic(Xk.gamePublished),
            disabled: !Qk,
            children: [(0, hk.jsxs)("span", {
              className: Sk ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, hk.jsx)(Yk.c, {
                name: "wrench"
              }), " ", Ck("worldBuilder:saveChanges")]
            }), !Sk && (0, hk.jsx)(Gk.b, {})]
          })
        })]
      })
    }

    function Pe(kk) {
      let {
        schematic: ek,
        onSchematicUpdate: Ck,
        onClose: Sk,
        inSourceWorld: wk,
        presetGameCategory: Gk
      } = kk;
      const {
        t: Vk
      } = (0, ik.D)();

      function Yk() {
        null === Sk || void 0 === Sk || Sk()
      }
      const dk = (0, Ge.e)(ek, {
        onNavigateAway: Yk,
        inSourceWorld: wk,
        presetGameCategory: Gk
      });
      return (0, Xk.useEffect)((() => {
        null === Ck || void 0 === Ck || Ck(dk.schematicData)
      }), [dk.schematicData, Ck]), (0, hk.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, hk.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, hk.jsx)(Tk.b, {
            onClick: Yk,
            children: Vk("worldBuilder:back")
          }), (0, hk.jsx)(uk.b, {
            icon: "rocket-launch",
            title: Vk("worldBuilder:actionsSection"),
            disabled: !dk.formEnabled,
            children: (0, hk.jsx)(Kk.b, {
              editor: dk
            })
          }), (0, hk.jsx)(Qe, {
            editor: dk,
            onClose: Yk
          })]
        }), (0, hk.jsx)(Je, {
          editor: dk
        })]
      })
    }

    function xe(kk) {
      let {
        schematic: ek,
        onSchematicUpdate: Ck,
        onClose: Xk,
        inSourceWorld: Tk,
        presetGameCategory: wk
      } = kk;
      Sk.NotificationProvider.showCustomPopup({
        body: kk => (0, hk.jsx)(Pe, {
          schematic: ek,
          onSchematicUpdate: Ck,
          onClose: kk,
          inSourceWorld: Tk,
          presetGameCategory: wk
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Xk,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8781: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(1917),
      Gk = Ck(2007),
      Vk = Ck(1884),
      Yk = Ck(2019),
      dk = Ck(8784),
      uk = Ck(1876),
      Kk = Ck(8800),
      Qk = Ck(1402);

    function Jk(kk) {
      let {
        editor: ek,
        className: Ck,
        publishRefusal: Sk = null
      } = kk;
      const {
        t: Jk
      } = (0, wk.D)(), {
        schematicData: Pk,
        formEnabled: xk,
        publishFormEnabled: ck,
        publishSuspendedUntil: Ak
      } = ek, yk = !xk || !ck, Uk = (0, Kk.e)(), [Rk, lk] = (0, Xk.useState)(!1), pk = () => {
        lk(!1)
      };
      return (0, Qk.jsxs)("div", {
        className: Tk()("PublishButtonContainer", Ck),
        children: [ek.canEditSourceWorld && (0, Qk.jsxs)(Gk.d, {
          onClick: ek.editSourceWorld,
          disabled: !xk,
          children: [(0, Qk.jsx)(ik.c, {
            name: "edit"
          }), " ", Jk("worldBuilder:editSourceWorld")]
        }), !Pk.gamePublished && (0, Qk.jsx)(Vk.g, {
          tooltipInner: (0, Qk.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Sk && void 0 !== Sk ? Sk : Jk("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Qk.jsxs)(Gk.i, {
            onClick: () => {
              if (!0 !== Pk.isStarterAutoExport) return ek.saveSchematic(!0);
              lk(!0)
            },
            disabled: yk || null !== Sk || null !== Ak,
            children: [(0, Qk.jsx)(ik.c, {
              name: "rocket-launch"
            }), " ", Jk("worldBuilder:publishAsGame"), " ", (0, Qk.jsx)(ik.c, {
              name: "info-circle"
            })]
          })
        }), !0 === Pk.gamePublished && (0, Qk.jsxs)(Qk.Fragment, {
          children: [(0, Qk.jsx)(Vk.g, {
            tooltipInner: (0, Qk.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Jk("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Qk.jsxs)(Gk.S, {
              onClick: ek.unpublishSchematic,
              disabled: yk,
              children: [(0, Qk.jsx)(ik.c, {
                name: "rocket-launch"
              }), " ", Jk("worldBuilder:unpublishAsGame"), " ", (0, Qk.jsx)(ik.c, {
                name: "info-circle"
              })]
            })
          }), (0, Qk.jsxs)(Gk.d, {
            onClick: ek.playGame,
            disabled: yk,
            children: [(0, Qk.jsx)(ik.c, {
              name: "joystick"
            }), " ", Jk("general:playGame")]
          })]
        }), !xk && (0, Qk.jsx)(Yk.b, {
          loaderType: "Secondary"
        }), !Pk.gamePublished && null !== Ak && (0, Qk.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Uk(Ak)
        }), ek.askingPublishingPolicy && (0, Qk.jsx)(dk.c, {
          onAnswer: ek.answerPublishingPolicy
        }), Rk && (0, Qk.jsx)(uk.j, {
          close: pk,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: pk
          }
        })]
      })
    }
  },
  8836: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      f: () => Tk
    });
    var Xk = Ck(1522),
      Sk = Ck(2058);
    async function Tk(kk, ek) {
      try {
        return await Sk.c.getGame(kk, ek, !0)
      } catch (Ck) {
        if ((0, Sk.e)(Ck)) throw Ck;
        return console.error("Failed to get game, asking again", Ck), await Sk.c.getGame(kk, ek, !0)
      }
    }
    async function wk(kk) {
      const ek = await fetch(`${Xk.clientSideServerUrls.s3Url}/${kk}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ek.status || 403 === ek.status) return null;
      if (!ek.ok) throw new Error(`Failed to download the texture pack (${ek.status})`);
      return await ek.json()
    }
  },
  8800: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      d: () => Gk,
      e: () => Vk
    });
    var Xk = Ck(62),
      Sk = Ck(2058),
      Tk = Ck(1510),
      wk = Ck(1414);

    function ik() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: ek
      } = (0, wk.b)(), [Ck, Tk] = (0, Xk.useState)((() => ({
        loading: kk && ek.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Xk.useEffect)((() => {
          if (!kk || !ek.isLoggedIn()) return void Tk({
            loading: !1,
            eligibility: null
          });
          let Ck = !1;
          return Sk.c.getCreatorEligibility(ek).then((kk => {
            Ck || Tk({
              loading: !1,
              eligibility: kk
            })
          })).catch((kk => {
            console.warn("Failed to load creator eligibility", kk), Ck || Tk({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Ck = !0
          }
        }), [ek, kk]), null === Ck.eligibility) return Ck;
      const ik = Date.now(),
        {
          thumbnailUploadWait: Gk,
          publishSuspendedUntil: Vk
        } = Ck.eligibility;
      return {
        loading: Ck.loading,
        eligibility: {
          thumbnailUploadWait: null !== Gk && Gk.until > ik ? Gk : null,
          publishSuspendedUntil: null !== Vk && Vk > ik ? Vk : null
        }
      }
    }

    function Gk() {
      const {
        t: kk,
        selectedLanguage: ek
      } = (0, Tk.D)();
      return (Ck, Xk) => kk(Ck, {
        date: (0, Tk.g)(ek.code, Ck, Xk, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Vk() {
      const {
        t: kk,
        selectedLanguage: ek
      } = (0, Tk.D)();
      return Ck => {
        const Xk = "worldBuilder:publishSuspended";
        return kk(Xk, {
          date: (0, Tk.g)(ek.code, Xk, Ck, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8886: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Ak
    });
    var Xk = Ck(62),
      Sk = Ck(132),
      Tk = Ck(149),
      wk = Ck(417),
      ik = Ck(4170),
      Gk = Ck(2106),
      Vk = Ck(21),
      Yk = Ck(2756),
      dk = Ck(2058),
      uk = Ck(3259),
      Kk = Ck(1874),
      Qk = Ck(2278),
      Jk = Ck(1414),
      Pk = Ck(2079),
      xk = Ck(8800);

    function ck(kk, ek) {
      return {
        schematicId: kk.schematicId,
        name: kk.name,
        description: kk.description,
        gamePublished: ek,
        gameCategory: kk.gameCategory,
        defaultGamemode: kk.defaultGamemode,
        voidDeathHeight: kk.voidDeathHeight,
        disableKeepInventory: kk.disableKeepInventory,
        disableTpRequests: kk.disableTpRequests,
        disableLobbySpawn: kk.disableLobbySpawn,
        disableMobs: kk.disableMobs,
        disableSpawnProtection: kk.disableSpawnProtection,
        disableFallDamage: kk.disableFallDamage,
        worldBorder: kk.worldBorder,
        hideLobbyCode: kk.hideLobbyCode,
        enableSmpMarketplace: kk.enableSmpMarketplace,
        enableSurvivalGuns: kk.enableSurvivalGuns,
        enableSpawnReset: kk.enableSpawnReset,
        enableDayNight: kk.enableDayNight,
        persistWorld: kk.persistWorld,
        persistInventory: kk.persistInventory
      }
    }

    function Ak(kk) {
      var ek, Ck;
      let {
        onNavigateAway: Ak,
        inSourceWorld: yk = !1,
        canManage: Uk = !0,
        presetGameCategory: Rk = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: lk
      } = (0, Jk.b)(), pk = (0, Pk.useNavigatePreserveSearch)(), [nk, fk] = (0, Xk.useState)({
        ...kk,
        gameCategory: null !== Rk && void 0 !== Rk ? Rk : kk.gameCategory
      }), [Zk, ak] = (0, Xk.useState)("Enter"), [qk, bk] = (0, Xk.useState)(void 0), [rk, Mk] = (0, Xk.useState)(!1), jk = (0, Xk.useRef)(ck(kk, kk.gamePublished)), Lk = (0, Xk.useRef)(void 0), zk = "Enter" === Zk, hk = null !== (ek = null === (Ck = (0, xk.b)(Uk).eligibility) || void 0 === Ck ? void 0 : Ck.publishSuspendedUntil) && void 0 !== ek ? ek : null, Dk = lk.playerHasRank("developer") || lk.playerHasRank("admin") || "Enter" === Zk && !1 !== nk.schematicContainsSpawnBlock, Ek = void 0 !== qk && qk !== Lk.current || JSON.stringify(ck(nk, nk.gamePublished)) !== JSON.stringify(jk.current);

      function sk(kk, ek) {
        fk((Ck => ({
          ...Ck,
          [kk]: ek
        })))
      }
      const Ik = (0, Xk.useCallback)((kk => {
        Lk.current = kk, bk(kk)
      }), []);

      function tk() {
        return (0, Gk.r)((0, Tk.y)(nk.schematicId), nk)
      }

      function Wk(kk, ek) {
        ak("Loading");
        const Ck = ck(nk, kk),
          Xk = qk !== Lk.current ? qk : void 0;
        dk.c.updateSchematic(lk, Ck, Xk, ek).then((ek => {
          let {
            customTexturePackKey: Xk
          } = ek;
          ak("Success"), sk("customTexturePackKey", Xk), jk.current = Ck, Lk.current = void 0, bk(void 0), !kk || nk.gamePublished || Ak || Qk.i.showGamePublished(nk.name, tk()), setTimeout((() => {
            sk("gamePublished", kk), ak("Enter")
          }), 1e3)
        })).catch((kk => {
          if (kk instanceof wk.b && kk.errorMessageForUser === ik.E && void 0 === ek) return ak("Enter"), void Mk(!0);
          var Ck;
          (console.error("Failed to save schematic:", kk), ak("Error"), kk instanceof wk.b && kk.errorMessageForUser) && Kk.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: kk.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Ck = kk.errorMessageTranslationParams) && void 0 !== Ck ? Ck : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            ak("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: nk,
        updateSchematicData: sk,
        setTexturePack: bk,
        initializeTexturePack: Ik,
        updateState: Zk,
        formEnabled: zk,
        publishFormEnabled: Dk,
        hasUnsavedChanges: Ek,
        publishSuspendedUntil: hk,
        canEditSourceWorld: !yk,
        saveSchematic: Wk,
        unpublishSchematic: function() {
          Kk.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((kk => {
            !0 === kk && Wk(!1)
          }))
        },
        askingPublishingPolicy: rk,
        answerPublishingPolicy: function(kk) {
          Mk(!1), kk && Wk(!0, ik.F)
        },
        editSourceWorld: function() {
          ak("Loading"), uk.d.getSourceWorld(nk.schematicId).then((kk => {
            Yk.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Vk.n)("other"), pk((0, Sk.d)("classic", kk)), null === Ak || void 0 === Ak || Ak()
          })).catch((kk => {
            console.error("Failed to get source world:", kk), ak("Error"), setTimeout((() => {
              ak("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Yk.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), pk(tk()), null === Ak || void 0 === Ak || Ak()
        }
      }
    }
  },
  8788: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(2409),
      ik = Ck(1402);

    function Gk(kk) {
      let {
        children: ek,
        className: Ck,
        padDefaultFocus: Sk = !1,
        onScrolledToEnd: Gk
      } = kk;
      const Vk = (0, Xk.useRef)(null),
        {
          after: Yk
        } = (0, wk.e)(Vk, "y");
      return (0, Xk.useEffect)((() => {
        Yk || null === Gk || void 0 === Gk || Gk()
      }), [Yk, Gk]), (0, ik.jsx)("div", {
        ref: Vk,
        className: Tk()("ScrollToEndText", Ck, {
          ScrollToEndTextMoreBelow: Yk
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": Sk || void 0,
        children: ek
      })
    }
  },
  8765: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);