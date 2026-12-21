export const id = 155;
export const ids = [155];
export const modules = {
  7953: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ck,
      h: () => Ak,
      j: () => Ek
    });
    var rk = jk(1606),
      Yk = (jk(7957), jk(1528)),
      Qk = jk(1383),
      wk = jk.n(Qk),
      Tk = jk(1842),
      ck = (jk(76), jk(6816)),
      yk = jk(1867),
      Uk = jk(1413);

    function Ak(kk) {
      let {
        children: Rk,
        label: jk,
        className: Qk,
        circleInfoText: ck,
        disabled: Ak,
        onLabelClick: Ck
      } = kk;
      const {
        t: Ek
      } = (0, Yk.D)(), Gk = (0, Uk.jsxs)(rk.b, {
        level: 2,
        surface: "panel",
        className: wk()("Label", {
          ClickableLabel: void 0 !== Ck
        }),
        onClick: Ck,
        children: [Ek(jk), ck && (0, Uk.jsx)(yk.e, {
          name: "circle-info"
        })]
      });
      return (0, Uk.jsxs)("div", {
        className: wk()("LabeledInput", {
          [Qk]: Qk,
          DisabledLabelInput: Ak
        }),
        children: [ck && (0, Uk.jsx)(Tk.c, {
          tooltipInner: (0, Uk.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Ek(ck)
          }),
          children: Gk
        }), !ck && Gk, Rk]
      })
    }

    function Ck(kk) {
      let {
        checked: Rk,
        setChecked: jk,
        disabled: Yk = !1,
        ariaLabel: Qk
      } = kk;
      return (0, Uk.jsx)(rk.b, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Yk || void 0,
        onClick: kk => {
          Yk || jk(!Rk)
        },
        children: (0, Uk.jsx)(ck.c, {
          checked: Rk,
          onChange: kk => {
            jk(kk.target.checked)
          },
          disabled: Yk,
          ariaLabel: Qk
        })
      })
    }

    function Ek(kk) {
      let {
        checked: Rk,
        setChecked: jk,
        disabled: rk
      } = kk;
      return (0, Uk.jsx)("div", {
        className: wk()("SwitchContainer", {
          SwitchContainerDisabled: rk
        }),
        onClick: () => {
          rk || jk(!Rk)
        },
        children: (0, Uk.jsx)(ck.c, {
          checked: Rk,
          onChange: kk => {
            jk(kk.target.checked)
          },
          disabled: !!rk
        })
      })
    }
  },
  7960: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(7094),
      wk = jk(1528),
      Tk = jk(1606),
      ck = jk(1413);
    const yk = [...Qk.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Uk(kk) {
      const {
        disabled: Rk,
        hideWrapper: jk
      } = kk, {
        t: rk
      } = (0, wk.D)(), Yk = (kk.advancedMode ? yk.map((Rk => [Rk, kk.callbacks[Rk]])) : Qk.k.map((Rk => [Rk, kk.callbacks[Rk]]))).map((kk => {
        let [jk, rk] = kk;
        return (0, ck.jsx)(Ak, {
          plugin: jk,
          callbacks: rk,
          disabled: Rk
        }, jk)
      }));
      return jk ? (0, ck.jsx)("div", {
        className: "PluginsGrid",
        children: Yk
      }) : (0, ck.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, ck.jsx)("div", {
          className: "SectionTitle",
          children: rk("worldBuilder:pluginsSection")
        }), (0, ck.jsx)(Tk.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Yk
        })]
      })
    }

    function Ak(kk) {
      let {
        plugin: Rk,
        callbacks: {
          isEnabled: jk,
          zK: rk
        },
        disabled: Qk
      } = kk;
      const {
        t: yk
      } = (0, wk.D)(), Uk = jk();
      return (0, ck.jsxs)(Tk.b, {
        level: 2,
        className: Yk()("PluginCard", {
          PluginCardEnabled: Uk,
          PluginCardDisabledForm: Qk
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Qk || void 0,
        onClick: () => {
          Qk || rk(!Uk)
        },
        children: [(0, ck.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, ck.jsx)("img", {
            src: `/textures/games/classic/customGames/${Rk}.png`,
            alt: Rk
          })
        }), (0, ck.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, ck.jsx)("div", {
            className: "PluginCardTitle",
            children: yk(Ck[Rk])
          }), (0, ck.jsx)("div", {
            className: "PluginCardDescription",
            children: yk(Ek[Rk])
          })]
        }), (0, ck.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: yk(Uk ? "general:on" : "general:off")
        })]
      })
    }
    const Ck = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Ek = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7980: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1528),
      wk = jk(1867),
      Tk = jk(1413);

    function ck(kk) {
      let {
        textKey: Rk,
        allowed: jk
      } = kk;
      const {
        t: rk
      } = (0, Qk.D)();
      return (0, Tk.jsxs)("li", {
        className: Yk()("PolicyListItem", jk ? "Allowed" : "NotAllowed"),
        children: [(0, Tk.jsx)(wk.e, {
          name: jk ? "check" : "x"
        }), (0, Tk.jsx)("span", {
          children: rk(Rk)
        })]
      })
    }

    function yk(kk) {
      let {
        allowed: Rk,
        notAllowed: jk
      } = kk;
      return (0, Tk.jsxs)("ul", {
        className: "PolicyList",
        children: [Rk.map((kk => (0, Tk.jsx)(ck, {
          textKey: kk,
          allowed: !0
        }, kk))), jk.map((kk => (0, Tk.jsx)(ck, {
          textKey: kk,
          allowed: !1
        }, kk)))]
      })
    }
  },
  7971: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk,
      i: () => bk
    });
    var rk = jk(76),
      Yk = jk(4002),
      Qk = jk(1528),
      wk = jk(7953),
      Tk = jk(1867),
      ck = jk(1833),
      yk = jk(1970),
      Uk = jk(7975),
      Ak = jk(7980),
      Ck = jk(1413);
    const Ek = Yk.z.map((kk => `worldBuilder:publishingPolicy_${kk}`)),
      Gk = Object.keys(Yk.A).map((kk => `worldBuilder:publishingPolicy_${kk}`));

    function Lk(kk) {
      let {
        onScrolledToEnd: Rk
      } = kk;
      return (0, Ck.jsx)(Uk.e, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: Rk,
        children: (0, Ck.jsx)(Ak.c, {
          allowed: Ek,
          notAllowed: Gk
        })
      })
    }

    function Dk(kk) {
      let {
        onAnswer: Rk
      } = kk;
      const [jk, Yk] = (0, rk.useState)(!1), [Qk, Tk] = (0, rk.useState)(!1), yk = (0, rk.useCallback)((() => {
        Tk(!0)
      }), []);
      return (0, Ck.jsxs)(ck.h, {
        close: () => {
          Rk(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !jk,
          onClick: () => {
            Rk(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            Rk(!1)
          }
        },
        children: [(0, Ck.jsx)(Lk, {
          onScrolledToEnd: yk
        }), (0, Ck.jsx)(wk.h, {
          className: "PublishingPolicyAgree",
          label: Qk ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !Qk,
          onLabelClick: () => {
            Yk(!jk)
          },
          children: (0, Ck.jsx)(wk.e, {
            checked: jk,
            setChecked: Yk,
            disabled: !Qk
          })
        })]
      })
    }

    function bk() {
      const {
        t: kk
      } = (0, Qk.D)(), [Rk, jk] = (0, rk.useState)(!1);
      return (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsxs)(yk._, {
          className: "PublishingPolicyLink",
          onClick: () => {
            jk(!0)
          },
          children: [(0, Ck.jsx)(Tk.e, {
            name: "shield-halved"
          }), " ", kk("worldBuilder:publishingPolicy")]
        }), Rk && (0, Ck.jsx)(ck.h, {
          close: () => {
            jk(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, Ck.jsx)(Lk, {})
        })]
      })
    }
  },
  7949: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Lk,
      e: () => Dk,
      i: () => Bk
    });
    jk(76);
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(460),
      wk = jk(7094),
      Tk = jk(791),
      ck = jk(7953),
      yk = jk(5237),
      Uk = jk(1867),
      Ak = jk(1528),
      Ck = jk(7960),
      Ek = jk(1606),
      Gk = jk(1413);

    function Lk(kk) {
      let {
        icon: Rk,
        title: jk,
        disabled: rk,
        children: Qk
      } = kk;
      return (0, Gk.jsxs)(Ek.b, {
        level: 3,
        surface: "control",
        className: Yk()("ManageCard", {
          ManageCardDisabled: rk
        }),
        children: [(0, Gk.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Gk.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Gk.jsx)(Uk.e, {
              name: Rk
            })
          }), (0, Gk.jsx)("div", {
            children: (0, Gk.jsx)("h2", {
              className: "ManageCardTitle",
              children: jk
            })
          })]
        }), (0, Gk.jsxs)("div", {
          className: "ManageCardBody",
          children: [Qk, rk && (0, Gk.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Dk(kk) {
      let {
        label: Rk,
        caption: jk,
        problem: rk,
        children: Yk
      } = kk;
      return (0, Gk.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== Rk && (0, Gk.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Rk
        }), Yk, rk && (0, Gk.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: rk
        }), !rk && jk && (0, Gk.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: jk
        })]
      })
    }

    function bk(kk) {
      let {
        label: Rk,
        caption: jk,
        disabled: rk,
        children: Qk
      } = kk;
      return (0, Gk.jsxs)("div", {
        className: Yk()("ManageField", {
          ManageFieldDisabled: rk
        }),
        children: [(0, Gk.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Gk.jsx)("div", {
            className: "ManageFieldLabel",
            children: Rk
          }), (0, Gk.jsx)("div", {
            className: "ManageFieldCaption",
            children: jk
          })]
        }), (0, Gk.jsx)("div", {
          className: "ManageFieldControl",
          children: Qk
        })]
      })
    }

    function Bk(kk) {
      var Rk, jk;
      let {
        schematicData: rk,
        updateSchematicData: Yk,
        publishFormEnabled: Uk,
        formEnabled: Ek
      } = kk;
      const {
        t: Dk
      } = (0, Ak.D)(), Bk = !Uk, Ik = {
        tpRequests: {
          isEnabled: () => !rk.disableTpRequests,
          zK: kk => Yk("disableTpRequests", !kk)
        },
        spawnProtection: {
          isEnabled: () => !rk.disableSpawnProtection,
          zK: kk => Yk("disableSpawnProtection", !kk)
        },
        spawnReset: {
          isEnabled: () => !!rk.enableSpawnReset,
          zK: kk => Yk("enableSpawnReset", kk)
        },
        smpMarketplace: {
          isEnabled: () => !!rk.enableSmpMarketplace,
          zK: kk => Yk("enableSmpMarketplace", kk)
        },
        survivalGuns: {
          isEnabled: () => !!rk.enableSurvivalGuns,
          zK: kk => Yk("enableSurvivalGuns", kk)
        },
        fallDamage: {
          isEnabled: () => !rk.disableFallDamage,
          zK: kk => Yk("disableFallDamage", !kk)
        },
        dayNight: {
          isEnabled: () => !!rk.enableDayNight,
          zK: kk => Yk("enableDayNight", kk)
        }
      };
      return (0, Gk.jsxs)(Gk.Fragment, {
        children: [!1 === rk.schematicContainsSpawnBlock && (0, Gk.jsx)("div", {
          className: "ManageWarningBanner",
          children: Dk("worldBuilder:mustContainSpawnBlock")
        }), (0, Gk.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Gk.jsxs)(Lk, {
            icon: "globe",
            title: Dk("worldBuilder:worldRulesSection"),
            disabled: !Ek,
            children: [(0, Gk.jsx)(bk, {
              label: Dk("classic:defaultGamemode"),
              caption: Dk("classic:defaultGamemodeDescription"),
              disabled: Bk,
              children: (0, Gk.jsx)(yk.c, {
                controlClassName: "ManageDropdown",
                options: wk.K.map((kk => ({
                  value: kk,
                  label: Qk.x[kk]
                }))),
                value: rk.defaultGamemode,
                onChange: kk => Yk("defaultGamemode", kk.value)
              })
            }), (0, Gk.jsx)(bk, {
              label: Dk("classic:voidDeathHeight"),
              caption: Dk("classic:voidDeathHeightDescription"),
              disabled: Bk,
              children: (0, Gk.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Gk.jsx)("input", {
                  type: "number",
                  max: Tk.G,
                  value: null !== (Rk = rk.voidDeathHeight) && void 0 !== Rk ? Rk : "",
                  onChange: kk => {
                    const Rk = parseInt(kk.target.value);
                    Yk("voidDeathHeight", Rk)
                  }
                }), (0, Gk.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Dk("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Gk.jsx)(bk, {
              label: Dk("classic:worldBorder"),
              caption: Dk("classic:worldBorderDescription"),
              disabled: Bk,
              children: (0, Gk.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Gk.jsx)("input", {
                  type: "number",
                  min: Tk.P,
                  max: Tk.J,
                  placeholder: Dk("worldBuilder:noWorldBorderLimit"),
                  value: null !== (jk = rk.worldBorder) && void 0 !== jk ? jk : "",
                  onChange: kk => {
                    const Rk = parseInt(kk.target.value);
                    Yk("worldBorder", isNaN(Rk) ? null : Rk)
                  }
                }), (0, Gk.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Dk("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Gk.jsx)(bk, {
              label: Dk("classic:disableMobs"),
              caption: Dk("classic:disableMobsDescription"),
              disabled: Bk,
              children: (0, Gk.jsx)(ck.j, {
                checked: rk.disableMobs,
                setChecked: kk => Yk("disableMobs", kk),
                disabled: Bk
              })
            })]
          }), (0, Gk.jsxs)(Lk, {
            icon: "user-group",
            title: Dk("worldBuilder:playerAndLobbySection"),
            disabled: !Ek,
            children: [(0, Gk.jsx)(bk, {
              label: Dk("classic:disableKeepInventory"),
              caption: Dk("classic:disableKeepInventoryDescription"),
              disabled: Bk,
              children: (0, Gk.jsx)(ck.j, {
                checked: rk.disableKeepInventory,
                setChecked: kk => Yk("disableKeepInventory", kk),
                disabled: Bk
              })
            }), (0, Gk.jsx)(bk, {
              label: Dk("classic:persistInventory"),
              caption: Dk("classic:persistInventoryDescription"),
              disabled: Bk,
              children: (0, Gk.jsx)(yk.c, {
                controlClassName: "ManageDropdown",
                options: wk.l.map((kk => ({
                  value: kk,
                  label: Qk.i[kk]
                }))),
                value: rk.persistInventory,
                onChange: kk => Yk("persistInventory", kk.value)
              })
            }), (0, Gk.jsx)(bk, {
              label: Dk("classic:persistWorld"),
              caption: Dk("classic:persistWorldDescription"),
              disabled: Bk,
              children: (0, Gk.jsx)(ck.j, {
                checked: rk.persistWorld,
                setChecked: kk => Yk("persistWorld", kk),
                disabled: Bk
              })
            }), (0, Gk.jsx)(bk, {
              label: Dk("classic:disableLobbySpawn"),
              caption: Dk("classic:disableLobbySpawnDescription"),
              disabled: Bk,
              children: (0, Gk.jsx)(ck.j, {
                checked: rk.disableLobbySpawn,
                setChecked: kk => Yk("disableLobbySpawn", kk),
                disabled: Bk
              })
            }), (0, Gk.jsx)(bk, {
              label: Dk("classic:hideLobbyCode"),
              caption: Dk("classic:hideLobbyCodeDescription"),
              disabled: Bk,
              children: (0, Gk.jsx)(ck.j, {
                checked: rk.hideLobbyCode,
                setChecked: kk => Yk("hideLobbyCode", kk),
                disabled: Bk
              })
            })]
          })]
        }), (0, Gk.jsx)(Lk, {
          icon: "layer-group",
          title: Dk("worldBuilder:pluginsSection"),
          disabled: !Ek,
          children: (0, Gk.jsx)(Ck.c, {
            callbacks: Ik,
            disabled: Bk,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  7947: (kk, Rk, jk) => {
    jk.d(Rk, {
      i: () => bR,
      e: () => DR,
      f: () => LR,
      j: () => BR
    });
    var rk = jk(76),
      Yk = jk(1828),
      Qk = jk(1970),
      wk = jk(2307),
      Tk = jk(1528),
      ck = jk(1982),
      yk = jk(1842),
      Uk = jk(1867),
      Ak = jk(446),
      Ck = jk(7949),
      Ek = jk(7965),
      Gk = jk(1383),
      Lk = jk.n(Gk),
      Dk = jk(2107),
      bk = jk(2015),
      Bk = jk(3014),
      Ik = jk(1454),
      dk = jk(7920),
      lk = jk(7986),
      Sk = jk(6816),
      qk = jk(1973),
      nk = jk(7983),
      Kk = jk(7980),
      ak = jk(1642),
      pk = jk(2421),
      zk = jk(761),
      Fk = jk(2253);
    const Hk = 2048,
      Zk = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      tk = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class Xk extends Error {}
    class xk extends Error {}
    class Jk extends Error {}
    var Nk = jk(1413);
    const vk = 50,
      fk = .3;

    function ik(kk, Rk) {
      const jk = document.createElement("canvas"),
        {
          width: rk,
          height: Yk
        } = function(kk, Rk) {
          const jk = Math.min(1, Hk / Math.max(kk, Rk));
          return {
            width: Math.max(1, Math.round(kk * jk)),
            height: Math.max(1, Math.round(Rk * jk))
          }
        }(kk.naturalWidth, kk.naturalHeight);
      jk.width = rk, jk.height = Yk;
      const Qk = jk.getContext("2d");
      if (!Qk) throw new Error(`No 2d context for a ${rk}x${Yk} canvas`);
      Qk.imageSmoothingQuality = "high", Qk.drawImage(kk, 0, 0, rk, Yk);
      let wk = .92,
        Tk = jk.toDataURL("image/jpeg", wk);
      for (; .75 * Tk.length > Rk && wk > .05;) wk -= .05, Tk = jk.toDataURL("image/jpeg", wk);
      if (!Tk.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${rk}x${Yk} canvas`);
      return {
        dataUrl: Tk,
        finalQuality: wk
      }
    }
    async function Vk(kk) {
      const Rk = await
      function(kk) {
        return new Promise(((Rk, jk) => {
          const rk = new FileReader;
          rk.onload = () => Rk(rk.result), rk.onerror = () => {
            var kk;
            return jk(null !== (kk = rk.error) && void 0 !== kk ? kk : new Error("Couldn't read the file"))
          }, rk.readAsDataURL(kk)
        }))
      }(kk), jk = await
      function(kk) {
        return new Promise(((Rk, jk) => {
          const rk = new Image;
          rk.onload = () => Rk(rk), rk.onerror = () => jk(new Jk("Failed to load image")), rk.src = kk
        }))
      }(Rk);
      if (0 === jk.naturalWidth || 0 === jk.naturalHeight) throw new Jk(`Image has no size (${jk.naturalWidth}x${jk.naturalHeight})`);
      if (jk.naturalHeight > jk.naturalWidth) throw new Xk;
      const rk = 1024 * vk,
        {
          dataUrl: Yk,
          finalQuality: Qk
        } = ik(jk, rk);
      if (Math.ceil(.75 * Yk.length) > rk) throw new xk;
      return {
        base64Jpg: Yk,
        heavilyCompressed: Qk < fk
      }
    }

    function sk(kk) {
      var Rk;
      let {
        schematicId: jk,
        hasReadUploadPolicy: Yk,
        onPolicyValidationError: ck,
        onThumbnailReady: yk
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)(), [Ek, Gk] = (0, rk.useState)(null), [Dk, bk] = (0, rk.useState)(""), [Bk, Ik] = (0, rk.useState)(""), [dk, qk] = (0, rk.useState)(!0), [nk, Kk] = (0, rk.useState)(!1), ak = (0, rk.useRef)(!1), [Hk, vk] = (0, rk.useState)(null), [fk, ik] = (0, rk.useState)(!1), [sk, uk] = (0, rk.useState)(!1), Pk = (0, rk.useRef)(0), mk = kk => (vk(null), ik(!1), Gk(null), bk(kk), ++Pk.current), {
        getRootProps: hk,
        getInputProps: gk,
        isDragActive: ek
      } = (0, lk.e)({
        accept: {
          "image/*": Zk
        },
        multiple: !1,
        onDropRejected: kk => {
          kk.some((kk => kk.errors.some((kk => "file-invalid-type" === kk.code)))) && (mk(""), vk(Ck("feedback:fileTypeImages")))
        },
        onDrop: async kk => {
          if (0 === kk.length) return;
          const Rk = kk[0],
            jk = mk(Rk.name);
          try {
            const kk = await Vk(Rk);
            if (jk !== Pk.current) return;
            Gk(kk), ik(kk.heavilyCompressed)
          } catch (rk) {
            if (jk !== Pk.current) return;
            const kk = function(kk, Rk) {
              if (kk instanceof Xk) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (kk instanceof xk) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (kk instanceof Jk) {
                const kk = Rk.name.toLowerCase();
                return tk.has(Rk.type) || Zk.some((Rk => kk.endsWith(Rk))) ? {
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
            }(rk, Rk);
            null !== kk.reportCode && (0, pk.reportClientError)("uncaught", rk, kk.reportCode), vk(Ck(kk.key, kk.params))
          }
        },
        useFsAccessApi: !1
      }), Wk = Dk.length <= 30 ? Dk : `${Dk.slice(0,27)}...`, Ok = null !== (Rk = null === Ek || void 0 === Ek ? void 0 : Ek.base64Jpg) && void 0 !== Rk ? Rk : null, Mk = Bk.trim(), kR = Mk.length >= Ak.k && Mk.length <= Ak.h, RR = sk && !Ek && !Hk, jR = sk && !kR;
      return (0, Nk.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Nk.jsxs)("div", {
          ...hk({
            className: Lk()("ThumbnailUploadDropzone", {
              ActiveDrag: ek,
              ValidationError: RR
            })
          }),
          children: [(0, Nk.jsx)("input", {
            ...gk()
          }), !ek && Ok ? (0, Nk.jsxs)(Nk.Fragment, {
            children: [(0, Nk.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Nk.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Nk.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Nk.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Nk.jsx)("img", {
                    src: Ok,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Nk.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Nk.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Nk.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Nk.jsx)("img", {
                    src: Ok,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Nk.jsxs)("div", {
              children: [(0, Nk.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Wk
              }), (0, Nk.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: Ck("thumbnail:preview")
              })]
            })]
          }) : (0, Nk.jsxs)(Nk.Fragment, {
            children: [(0, Nk.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Nk.jsx)(Uk.e, {
                name: "image"
              })
            }), (0, Nk.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: Ck("thumbnail:dragImageHere")
            })]
          })]
        }), RR && (0, Nk.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ck("thumbnail:imageRequired")
        }), (0, Nk.jsx)(wk.d, {
          className: Lk()("ThumbnailUploadNameInput", {
            ValidationError: jR
          }),
          placeholderText: Ck("thumbnail:thumbnailName"),
          defaultValue: Bk,
          onValueChange: kk => {
            Ik(kk)
          },
          maxLength: Ak.h
        }), jR && (0, Nk.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Ck("thumbnail:nameRequired", {
            min: Ak.k,
            max: Ak.h
          })
        }), (0, Nk.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Nk.jsx)(Sk.c, {
            checked: dk,
            onChange: kk => {
              qk(kk.target.checked)
            }
          }), Ck("thumbnail:setAsThumbnailOnceApproved")]
        }), fk && (0, Nk.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: Ck("thumbnail:heavyCompressionWarning")
        }), Hk && (0, Nk.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Hk
        }), (0, Nk.jsx)(Qk.j, {
          disabled: nk,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (uk(!0), !ak.current && Ek && kR && Yk) {
              ak.current = !0, Kk(!0), vk(null);
              try {
                await yk(Ek.base64Jpg, Mk, dk ? jk : null)
              } catch (kk) {
                const Rk = function(kk) {
                  var Rk;
                  if (kk instanceof zk.d && kk.errorMessageForUser) return {
                    key: kk.errorMessageForUser,
                    params: null !== (Rk = kk.errorMessageTranslationParams) && void 0 !== Rk ? Rk : void 0,
                    reportCode: null
                  };
                  const jk = `thumbnail_upload_${(0,Fk.l)(kk)}`;
                  return kk instanceof zk.d && 429 === kk.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: jk
                  } : (0, Fk.e)(kk) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: jk
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: jk
                  }
                }(kk);
                null !== Rk.reportCode && (0, pk.reportClientError)("uncaught", kk, Rk.reportCode), vk(Ck(Rk.key, Rk.params))
              } finally {
                ak.current = !1, Kk(!1)
              }
            } else Yk || ck()
          },
          children: Ck(nk ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const uk = 2e3;

    function Pk(kk) {
      let {
        schematicId: Rk,
        ownedThumbnailCount: jk,
        onClose: Yk,
        onThumbnailReady: Qk
      } = kk;
      const {
        t: wk
      } = (0, Tk.D)(), {
        userContext: yk
      } = (0, Ik.d)(), [Ck, Ek] = (0, rk.useState)(!1), [Gk, Dk] = (0, rk.useState)(!1), [bk, Bk] = (0, rk.useState)(!1), dk = (0, rk.useRef)(), {
        loading: lk,
        eligibility: pk
      } = (0, nk.e)(), zk = (0, nk.g)();
      (0, rk.useEffect)((() => () => {
        clearTimeout(dk.current)
      }), []);
      const Fk = [];
      yk.isLoggedIn() || Fk.push(wk("thumbnail:mustBeLoggedInToUpload")), jk >= Ak.U && Fk.push(wk("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Ak.U
      }));
      const Hk = null === pk || void 0 === pk ? void 0 : pk.thumbnailUploadWait;
      if (Hk && Fk.push(zk("accountAge" === Hk.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Hk.until)), !Ck && Fk.length > 0) return (0, Nk.jsxs)(Nk.Fragment, {
        children: [(0, Nk.jsx)(ak.c, {
          role: "heading",
          "aria-level": 1,
          children: wk("thumbnail:cannotUploadThumbnail")
        }), (0, Nk.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: Fk.map((kk => (0, Nk.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, Nk.jsx)(Uk.e, {
              name: "triangle-exclamation"
            }), (0, Nk.jsx)("span", {
              children: kk
            })]
          }, kk)))
        })]
      });
      if (lk) return (0, Nk.jsxs)(Nk.Fragment, {
        children: [(0, Nk.jsx)(ak.c, {
          role: "heading",
          "aria-level": 1,
          children: wk("thumbnail:uploadThumbnail")
        }), (0, Nk.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, Nk.jsx)(ck.c, {})
        })]
      });
      return (0, Nk.jsxs)(Nk.Fragment, {
        children: [(0, Nk.jsx)(ak.c, {
          role: "heading",
          "aria-level": 1,
          children: wk("thumbnail:uploadThumbnail")
        }), (0, Nk.jsxs)("div", {
          className: Lk()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: Ck
          }),
          children: [Ck && (0, Nk.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, Nk.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, Nk.jsx)(Uk.e, {
                name: "check"
              }), (0, Nk.jsx)(qk.b, {})]
            }), (0, Nk.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: wk("thumbnail:thumbnailUploaded")
            })]
          }), (0, Nk.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, Nk.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, Nk.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: wk("thumbnail:chooseImage", {
                  maxSizeKb: vk
                })
              }), (0, Nk.jsx)(sk, {
                schematicId: Rk,
                hasReadUploadPolicy: Gk,
                onPolicyValidationError: () => {
                  Bk(!0)
                },
                onThumbnailReady: async (kk, Rk, jk) => {
                  await Qk(kk, Rk, jk), Ek(!0), dk.current = setTimeout(Yk, uk)
                }
              })]
            }), (0, Nk.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, Nk.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: wk("thumbnail:uploadPolicy")
              }), (0, Nk.jsx)(Kk.c, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, Nk.jsxs)("label", {
                className: Lk()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: bk && !Gk
                }),
                children: [(0, Nk.jsx)(Sk.c, {
                  checked: Gk,
                  onChange: kk => {
                    Dk(kk.target.checked)
                  }
                }), wk("thumbnail:agreeToUploadPolicy")]
              }), bk && !Gk && (0, Nk.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: wk("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var mk = jk(1606);

    function hk(kk) {
      let {
        imageUrl: Rk,
        thumbnailName: jk,
        onClose: rk
      } = kk;
      const {
        t: Yk
      } = (0, Tk.D)();
      return (0, Nk.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Nk.jsx)(ak.c, {
          children: Yk("thumbnail:deleteThumbnail")
        }), (0, Nk.jsxs)(mk.b, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Rk && (0, Nk.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Rk,
            alt: jk
          }), (0, Nk.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: jk
          })]
        }), (0, Nk.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Yk("thumbnail:deleteThumbnailConfirmation")
        }), (0, Nk.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Nk.jsxs)(Qk.T, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => rk(!0),
            children: [(0, Nk.jsx)(Uk.e, {
              name: "trash-can"
            }), " ", Yk("general:delete")]
          }), (0, Nk.jsx)(Qk.e, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => rk(!1),
            children: Yk("general:cancel")
          })]
        })]
      })
    }
    var gk = jk(163);
    const ek = ["thumbnail:policyFollowGuidelines"],
      Wk = {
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
          policyRows: ek,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: ek,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: ek,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Ok(kk) {
      let {
        rejectedThumbnails: Rk,
        isAcknowledging: jk,
        onAcknowledge: rk
      } = kk;
      const {
        t: Yk
      } = (0, Tk.D)();
      return (0, Nk.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Nk.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Yk("thumbnail:rejectedByModerators")
        }), Rk.map((kk => (0, Nk.jsx)(Mk, {
          rejected: kk
        }, kk.thumbnail.id))), (0, Nk.jsx)(Qk.j, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: rk,
          disabled: jk,
          children: jk ? (0, Nk.jsx)(ck.c, {}) : Yk("thumbnail:gotIt")
        })]
      })
    }

    function Mk(kk) {
      var Rk;
      let {
        rejected: {
          thumbnail: jk,
          rejection: rk
        }
      } = kk;
      const {
        t: Yk
      } = (0, Tk.D)(), Qk = null !== (Rk = (0, gk.b)(Wk, rk.policyId)) && void 0 !== Rk ? Rk : Wk["custom-game-bad-thumbnail"], wk = new Date(rk.at).toLocaleDateString();
      return (0, Nk.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Nk.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== jk.preview && (0, Nk.jsx)("img", {
            src: jk.preview,
            alt: jk.name
          }), null === jk.preview && (0, Nk.jsx)(Uk.e, {
            name: "image-slash"
          })]
        }), (0, Nk.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Nk.jsx)("div", {
            className: "RejectedThumbnailName",
            children: jk.name
          }), (0, Nk.jsx)("div", {
            children: null !== rk.gameName ? Yk("thumbnail:rejectedGameAndDate", {
              game: rk.gameName,
              date: wk
            }) : wk
          }), null !== rk.reason && (0, Nk.jsx)("div", {
            children: Yk("creatorModeration:moderatorNote", {
              reason: rk.reason
            })
          }), Qk.policyRows.length > 0 && (0, Nk.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Qk.policyRows.map((kk => (0, Nk.jsxs)("li", {
              children: [(0, Nk.jsx)(Uk.e, {
                name: "x"
              }), (0, Nk.jsx)("span", {
                children: Yk(kk)
              })]
            }, kk)))
          }), (0, Nk.jsxs)("div", {
            children: [null !== Qk.example && null === rk.reason && `${Yk(Qk.example)} `, Yk(Qk.fix)]
          })]
        })]
      })
    }
    var kR = jk(1543);

    function RR(kk) {
      return null !== kk.preview ? kk.preview : kk.approved ? `${kR.clientSideServerUrls.s3Url}/${(0,Dk.f)(kk.id)}` : null
    }

    function jR(kk) {
      return null !== kk.pendingKey ? {
        pendingKey: kk.pendingKey
      } : {
        thumbnailId: kk.id
      }
    }

    function rR(kk) {
      var Rk, jk;
      let {
        schematicData: wk,
        updateSchematicData: yk,
        publishFormEnabled: Ak,
        onClose: Ck
      } = kk;
      const {
        t: Ek
      } = (0, Tk.D)(), {
        userContext: Gk,
        isUserContextUpdating: Dk
      } = (0, Ik.d)(), lk = (0, Bk.e)(), [Sk, qk] = (0, rk.useState)([]), [nk, Kk] = (0, rk.useState)([]), [ak, pk] = (0, rk.useState)(!0), [zk, Fk] = (0, rk.useState)(!1), [Hk, Zk] = (0, rk.useState)(null !== (Rk = wk.customThumbnailId) && void 0 !== Rk ? Rk : null), [tk, Xk] = (0, rk.useState)(null), xk = (0, rk.useRef)(null !== (jk = wk.customThumbnailId) && void 0 !== jk ? jk : null), Jk = (0, rk.useRef)(0), vk = (0, rk.useRef)(null), fk = (0, rk.useRef)(null), ik = (0, rk.useRef)(null), Vk = (0, rk.useRef)(!1);

      function sk(kk, Rk) {
        ik.current && (clearTimeout(ik.current), ik.current = null), Xk(kk), null !== kk && Rk && (ik.current = setTimeout((() => {
          Xk(null), ik.current = null
        }), 5e3))
      }(0, rk.useEffect)((() => () => {
        clearTimeout(fk.current), clearTimeout(ik.current)
      }), []);
      const uk = (0, rk.useCallback)((() => {
        pk(!0), bk.d.getOwnedThumbnails(Gk).then((kk => {
          const Rk = [],
            jk = [];
          for (const rk of kk.thumbnails) rk.rejection ? Rk.push({
            thumbnail: rk,
            rejection: rk.rejection
          }) : jk.push(rk);
          Rk.sort(((kk, Rk) => Rk.rejection.at - kk.rejection.at)), jk.sort(((kk, Rk) => {
            const jk = kk.approved ? 1 : 0,
              rk = (Rk.approved ? 1 : 0) - jk;
            return 0 !== rk ? rk : Rk.lastUpdatedAt - kk.lastUpdatedAt
          })), Kk(Rk), qk(jk)
        })).catch((kk => {
          console.error("Failed to fetch thumbnails:", kk)
        })).finally((() => {
          pk(!1)
        }))
      }), [Gk]);
      async function gk(kk, Rk, jk) {
        return bk.d.uploadSchematicThumbnail(Gk, kk, Rk, jk).then((() => {
          sk({
            text: Ek("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), uk()
        }))
      }

      function ek() {
        Jk.current = Date.now(), fk.current = null;
        const kk = vk.current;
        vk.current = null, sk({
          text: Ek("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), bk.d.setSchematicThumbnail(Gk, wk.schematicId, kk).then((() => {
          lk.current && (sk({
            text: Ek("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), xk.current = kk, yk("customThumbnailId", kk), yk("customThumbnailBlurhash", void 0), yk("customThumbnailVariants", void 0))
        })).catch((kk => {
          lk.current && (sk({
            text: kk.errorMessageForUser ? Ek(kk.errorMessageForUser, kk.errorMessageTranslationParams) : Ek("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Zk(xk.current))
        }))
      }

      function Wk(kk) {
        Zk(kk), vk.current = kk;
        const Rk = Date.now() - Jk.current;
        Rk >= 1e3 ? ek() : (sk({
          text: Ek("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), fk.current || (fk.current = setTimeout((() => {
          ek()
        }), 1e3 - Rk)))
      }
      return (0, rk.useEffect)((() => {
        !1 === Dk && uk()
      }), [Dk, uk]), (0, Nk.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Nk.jsxs)("div", {
          className: "SectionTitle",
          children: [Ek("thumbnail:gameThumbnail"), tk && (0, Nk.jsx)("span", {
            className: Lk()("ThumbnailActionMsg", `ThumbnailActionMsg--${tk.type}`),
            children: tk.text
          })]
        }), (0, Nk.jsxs)(mk.b, {
          level: 2,
          className: "SectionBody",
          children: [nk.length > 0 && (0, Nk.jsx)(Ok, {
            rejectedThumbnails: nk,
            isAcknowledging: zk,
            onAcknowledge: async function() {
              Fk(!0);
              const kk = await Promise.allSettled(nk.map((kk => {
                let {
                  thumbnail: Rk
                } = kk;
                return bk.d.deleteSchematicThumbnail(Gk, jR(Rk))
              })));
              if (!lk.current) return;
              Fk(!1);
              const Rk = kk.filter((kk => "rejected" === kk.status));
              Rk.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Rk), sk({
                text: Ek("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), uk()
            }
          }), (0, Nk.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Nk.jsxs)(mk.b, {
              level: 3,
              surface: "raised",
              className: Lk()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Hk
              }),
              onClick: () => Wk(null),
              children: [(0, Nk.jsx)(dk.b, {
                game: {
                  schematicId: wk.schematicId,
                  imageBlurhash: wk.imageBlurhash
                }
              }), (0, Nk.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Ek("general:default")
              })]
            }), ak && (0, Nk.jsx)(ck.c, {}), Sk.map((kk => {
              var Rk;
              const jk = RR(kk);
              return (0, Nk.jsxs)(mk.b, {
                level: 3,
                surface: "raised",
                className: Lk()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: kk.approved && Hk === kk.id,
                  ThumbnailGridItemPending: !kk.approved
                }),
                onClick: () => {
                  kk.approved && Wk(kk.id)
                },
                children: [null !== jk && (0, Nk.jsx)("img", {
                  src: jk,
                  alt: kk.name
                }), (0, Nk.jsx)(Qk.T, {
                  className: "ThumbnailDeleteButton",
                  onClick: Rk => async function(kk, Rk) {
                    kk.stopPropagation();
                    const jk = await Yk.NotificationProvider.showCustomPopup({
                        body: kk => (0, Nk.jsx)(hk, {
                          imageUrl: RR(Rk),
                          thumbnailName: Rk.name,
                          onClose: Rk => {
                            Rk && (Vk.current = !0), kk()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: Ck
                      }).getResult(),
                      rk = Vk.current;
                    Vk.current = !1, rk && !0 === jk && (lk.current && sk({
                      text: Ek("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), bk.d.deleteSchematicThumbnail(Gk, jR(Rk)).then((() => {
                      lk.current && (sk({
                        text: Ek("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Rk.id && xk.current === Rk.id && Wk(null), uk())
                    })).catch((kk => {
                      lk.current && sk({
                        text: kk.errorMessageForUser ? Ek(kk.errorMessageForUser, kk.errorMessageTranslationParams) : Ek("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Rk, kk),
                  children: (0, Nk.jsx)(Uk.e, {
                    name: "trash-can"
                  })
                }), kk.approved && (0, Nk.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: kk.name
                }), !kk.approved && (0, Nk.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Nk.jsx)(Uk.e, {
                    name: "hourglass-clock"
                  })
                }), !kk.approved && (0, Nk.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [kk.name, (0, Nk.jsx)("br", {}), Ek("thumbnail:pendingApproval")]
                })]
              }, null !== (Rk = kk.id) && void 0 !== Rk ? Rk : kk.pendingKey)
            })), (0, Nk.jsxs)("div", {
              className: Lk()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Ak
              }),
              onClick: () => {
                Ak && function(kk) {
                  let {
                    schematicId: Rk,
                    ownedThumbnailCount: jk,
                    onThumbnailReady: rk,
                    onClose: Qk
                  } = kk;
                  Yk.NotificationProvider.showCustomPopup({
                    body: kk => (0, Nk.jsx)(Pk, {
                      schematicId: Rk,
                      ownedThumbnailCount: jk,
                      onClose: kk,
                      onThumbnailReady: rk
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Qk,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: wk.schematicId,
                  ownedThumbnailCount: Sk.length,
                  onThumbnailReady: gk,
                  onClose: Ck
                })
              },
              children: [(0, Nk.jsx)(Uk.e, {
                name: "plus"
              }), (0, Nk.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Ek("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var YR = jk(3046),
      QR = jk(8023),
      wR = jk(8030),
      TR = jk(8035);

    function cR(kk) {
      let {
        schematicData: Rk,
        setTexturePack: jk,
        initializeTexturePack: Yk,
        publishFormEnabled: Qk
      } = kk;
      const {
        t: wk
      } = (0, Tk.D)(), [ck, yk] = (0, rk.useState)(null), [Uk, Ak] = (0, rk.useState)(null), [Ck, Ek] = (0, rk.useState)(!1), Gk = (0, Bk.e)(), Dk = Qk && !Ck, bk = Rk.customTexturePackKey;

      function Ik(kk) {
        var Rk;
        yk(kk.metaData.id), Ak(null !== (Rk = kk.metaData.fromFolderName) && void 0 !== Rk ? Rk : null), (kk.metaData.id !== YR.r.CUSTOM || kk.metaData.fromFolderName) && jk(kk)
      }
      return (0, rk.useEffect)((() => {
        bk && (Ek(!0), (0, QR.c)(bk).then((kk => {
          var Rk;
          Gk.current && (kk ? (yk(kk.metaData.id), Ak(null !== (Rk = kk.metaData.fromFolderName) && void 0 !== Rk ? Rk : null), Yk(kk)) : console.error(`No texture pack at ${bk}`))
        })).catch((kk => {
          console.error("Error fetching texture pack: ", kk)
        })).finally((() => {
          Ek(!1)
        })))
      }), [bk, Yk, Gk]), (0, Nk.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Nk.jsx)("div", {
          className: "SectionTitle",
          children: wk("customTexturePack:customTexturePack")
        }), (0, Nk.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Nk.jsx)(mk.b, {
            level: 3,
            className: Lk()("TexturePack", {
              Selected: null === ck && !Ck,
              Disabled: !Dk
            }),
            onClick: () => {
              Dk && (yk(null), jk(null), Ak(null))
            },
            children: (0, Nk.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(YR.r).map((kk => (0, Nk.jsx)(wR.i, {
            id: kk,
            isSelected: kk === ck,
            setSelected: Ik,
            disabled: !Dk
          }, kk)))]
        }), ck === YR.r.CUSTOM && (0, Nk.jsx)(TR.d, {
          folderName: Uk,
          onTexturePackUpdated: Ik,
          disabled: !Dk,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var yR = jk(8067),
      UR = jk(460),
      AR = jk(7953),
      CR = jk(5237);

    function ER(kk) {
      var Rk;
      let {
        gameCategory: jk,
        setGameCategory: rk,
        disabled: Yk
      } = kk;
      const wk = null !== (Rk = (0, UR.tb)(jk)) && void 0 !== Rk ? Rk : "other";
      return (0, Nk.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Nk.jsx)(AR.h, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Yk,
          children: (0, Nk.jsx)(CR.c, {
            options: UR.ib.map((kk => ({
              value: kk,
              label: UR.gb[kk]
            }))),
            value: wk,
            onChange: kk => {
              kk.value !== wk && rk(UR.bb[kk.value][0])
            }
          })
        }), (0, Nk.jsx)(AR.h, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Yk,
          children: (0, Nk.jsx)(mk.b, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: UR.bb[wk].map((kk => (0, Nk.jsx)(Qk._, {
              active: kk === jk,
              onClick: () => {
                rk(kk)
              },
              children: (0, UR.sb)(kk)
            }, kk)))
          })
        })]
      })
    }
    var GR = jk(7971);

    function LR(kk) {
      let {
        editor: Rk,
        onClose: jk
      } = kk;
      const {
        t: rk
      } = (0, Tk.D)(), {
        schematicData: Yk,
        updateSchematicData: Qk,
        publishFormEnabled: ck,
        formEnabled: yk
      } = Rk;
      return (0, Nk.jsxs)(Nk.Fragment, {
        children: [(0, Nk.jsxs)(Ck.b, {
          icon: "pen-to-square",
          title: rk("worldBuilder:basicsSection"),
          disabled: !yk,
          children: [(0, Nk.jsx)(Ck.e, {
            label: rk("general:name"),
            caption: rk("worldBuilder:schematicNameTagsHint"),
            children: (0, Nk.jsx)(wk.d, {
              className: "SchematicPageName",
              defaultValue: Yk.name,
              onValueChange: kk => Qk("name", kk),
              placeholderText: rk("worldBuilder:schematicNamePlaceholder"),
              maxLength: Ak.qb
            })
          }), (0, Nk.jsx)(Ck.e, {
            label: rk("general:description"),
            children: (0, Nk.jsx)(wk.d, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Yk.description,
              onValueChange: kk => Qk("description", kk),
              placeholderText: rk("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Ak.mb
            })
          }), (0, Nk.jsx)(ER, {
            gameCategory: Yk.gameCategory,
            setGameCategory: kk => Qk("gameCategory", kk),
            disabled: !ck
          }), !0 === Yk.gamePublished && (0, Nk.jsx)(rR, {
            schematicData: Yk,
            updateSchematicData: Qk,
            publishFormEnabled: ck,
            onClose: function() {
              null === jk || void 0 === jk || jk()
            }
          }), (0, Nk.jsx)(GR.i, {})]
        }), (0, Nk.jsx)(Ck.i, {
          schematicData: Yk,
          updateSchematicData: Qk,
          publishFormEnabled: ck,
          formEnabled: yk
        }), !0 === Yk.gamePublished && (0, Nk.jsx)(Ck.b, {
          icon: "palette",
          title: rk("worldBuilder:texturePackSection"),
          disabled: !yk,
          children: (0, Nk.jsx)(cR, {
            schematicData: Yk,
            setTexturePack: Rk.setTexturePack,
            initializeTexturePack: Rk.initializeTexturePack,
            publishFormEnabled: ck
          })
        })]
      })
    }

    function DR(kk) {
      let {
        editor: Rk
      } = kk;
      const {
        t: jk
      } = (0, Tk.D)(), {
        schematicData: rk,
        formEnabled: Yk,
        hasUnsavedChanges: wk,
        publishSuspendedUntil: Ak
      } = Rk, Ck = (0, nk.h)(), Ek = !0 === rk.gamePublished ? Ak : null, Gk = Yk && wk && null === Ek;
      return (0, Nk.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Ek && (0, Nk.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: Ck(Ek)
        }), Yk && wk && null === Ek && (0, Nk.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Nk.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), jk("worldBuilder:unsavedChanges")]
        }), (0, Nk.jsx)(yk.c, {
          tooltipInner: (0, Nk.jsx)("div", {
            className: "SaveButtonTooltip",
            children: jk(Yk && !wk ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Nk.jsxs)(Qk.d, {
            className: "SaveChangesButton",
            onClick: () => Rk.saveSchematic(rk.gamePublished),
            disabled: !Gk,
            children: [(0, Nk.jsxs)("span", {
              className: Yk ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Nk.jsx)(Uk.e, {
                name: "wrench"
              }), " ", jk("worldBuilder:saveChanges")]
            }), !Yk && (0, Nk.jsx)(ck.c, {})]
          })
        })]
      })
    }

    function bR(kk) {
      let {
        schematic: Rk,
        onSchematicUpdate: jk,
        onClose: Yk,
        inSourceWorld: wk,
        presetGameCategory: ck
      } = kk;
      const {
        t: yk
      } = (0, Tk.D)();

      function Uk() {
        null === Yk || void 0 === Yk || Yk()
      }
      const Ak = (0, yR.e)(Rk, {
        onNavigateAway: Uk,
        inSourceWorld: wk,
        presetGameCategory: ck
      });
      return (0, rk.useEffect)((() => {
        null === jk || void 0 === jk || jk(Ak.schematicData)
      }), [Ak.schematicData, jk]), (0, Nk.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Nk.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Nk.jsx)(Qk.c, {
            onClick: Uk,
            children: yk("worldBuilder:back")
          }), (0, Nk.jsx)(Ck.b, {
            icon: "rocket-launch",
            title: yk("worldBuilder:actionsSection"),
            disabled: !Ak.formEnabled,
            children: (0, Nk.jsx)(Ek.e, {
              editor: Ak
            })
          }), (0, Nk.jsx)(LR, {
            editor: Ak,
            onClose: Uk
          })]
        }), (0, Nk.jsx)(DR, {
          editor: Ak
        })]
      })
    }

    function BR(kk) {
      let {
        schematic: Rk,
        onSchematicUpdate: jk,
        onClose: rk,
        inSourceWorld: Qk,
        presetGameCategory: wk
      } = kk;
      Yk.NotificationProvider.showCustomPopup({
        body: kk => (0, Nk.jsx)(bR, {
          schematic: Rk,
          onSchematicUpdate: jk,
          onClose: kk,
          inSourceWorld: Qk,
          presetGameCategory: wk
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: rk,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7965: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Lk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1528),
      Tk = jk(1867),
      ck = jk(1970),
      yk = jk(1842),
      Uk = jk(1982),
      Ak = jk(7971),
      Ck = jk(1833),
      Ek = jk(7983),
      Gk = jk(1413);

    function Lk(kk) {
      let {
        editor: Rk,
        className: jk,
        publishRefusal: Yk = null
      } = kk;
      const {
        t: Lk
      } = (0, wk.D)(), {
        schematicData: Dk,
        formEnabled: bk,
        publishFormEnabled: Bk,
        publishSuspendedUntil: Ik
      } = Rk, dk = !bk || !Bk, lk = (0, Ek.h)(), [Sk, qk] = (0, rk.useState)(!1), nk = () => {
        qk(!1)
      };
      return (0, Gk.jsxs)("div", {
        className: Qk()("PublishButtonContainer", jk),
        children: [Rk.canEditSourceWorld && (0, Gk.jsxs)(ck.d, {
          onClick: Rk.editSourceWorld,
          disabled: !bk,
          children: [(0, Gk.jsx)(Tk.e, {
            name: "edit"
          }), " ", Lk("worldBuilder:editSourceWorld")]
        }), !Dk.gamePublished && (0, Gk.jsx)(yk.c, {
          tooltipInner: (0, Gk.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Yk && void 0 !== Yk ? Yk : Lk("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Gk.jsxs)(ck.j, {
            onClick: () => {
              if (!0 !== Dk.isStarterAutoExport) return Rk.saveSchematic(!0);
              qk(!0)
            },
            disabled: dk || null !== Yk || null !== Ik,
            children: [(0, Gk.jsx)(Tk.e, {
              name: "rocket-launch"
            }), " ", Lk("worldBuilder:publishAsGame"), " ", (0, Gk.jsx)(Tk.e, {
              name: "info-circle"
            })]
          })
        }), !0 === Dk.gamePublished && (0, Gk.jsxs)(Gk.Fragment, {
          children: [(0, Gk.jsx)(yk.c, {
            tooltipInner: (0, Gk.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Lk("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Gk.jsxs)(ck.T, {
              onClick: Rk.unpublishSchematic,
              disabled: dk,
              children: [(0, Gk.jsx)(Tk.e, {
                name: "rocket-launch"
              }), " ", Lk("worldBuilder:unpublishAsGame"), " ", (0, Gk.jsx)(Tk.e, {
                name: "info-circle"
              })]
            })
          }), (0, Gk.jsxs)(ck.d, {
            onClick: Rk.playGame,
            disabled: dk,
            children: [(0, Gk.jsx)(Tk.e, {
              name: "joystick"
            }), " ", Lk("general:playGame")]
          })]
        }), !bk && (0, Gk.jsx)(Uk.c, {
          loaderType: "Secondary"
        }), !Dk.gamePublished && null !== Ik && (0, Gk.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: lk(Ik)
        }), Rk.askingPublishingPolicy && (0, Gk.jsx)(Ak.e, {
          onAnswer: Rk.answerPublishingPolicy
        }), Sk && (0, Gk.jsx)(Ck.h, {
          close: nk,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: nk
          }
        })]
      })
    }
  },
  8023: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      d: () => Qk
    });
    var rk = jk(1543),
      Yk = jk(2015);
    async function Qk(kk, Rk) {
      try {
        return await Yk.d.getGame(kk, Rk, !0)
      } catch (jk) {
        if ((0, Yk.e)(jk)) throw jk;
        return console.error("Failed to get game, asking again", jk), await Yk.d.getGame(kk, Rk, !0)
      }
    }
    async function wk(kk) {
      const Rk = await fetch(`${rk.clientSideServerUrls.s3Url}/${kk}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Rk.status || 403 === Rk.status) return null;
      if (!Rk.ok) throw new Error(`Failed to download the texture pack (${Rk.status})`);
      return await Rk.json()
    }
  },
  7983: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      g: () => ck,
      h: () => yk
    });
    var rk = jk(76),
      Yk = jk(2015),
      Qk = jk(1528),
      wk = jk(1454);

    function Tk() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Rk
      } = (0, wk.d)(), [jk, Qk] = (0, rk.useState)((() => ({
        loading: kk && Rk.isLoggedIn(),
        eligibility: null
      })));
      if ((0, rk.useEffect)((() => {
          if (!kk || !Rk.isLoggedIn()) return void Qk({
            loading: !1,
            eligibility: null
          });
          let jk = !1;
          return Yk.d.getCreatorEligibility(Rk).then((kk => {
            jk || Qk({
              loading: !1,
              eligibility: kk
            })
          })).catch((kk => {
            console.warn("Failed to load creator eligibility", kk), jk || Qk({
              loading: !1,
              eligibility: null
            })
          })), () => {
            jk = !0
          }
        }), [Rk, kk]), null === jk.eligibility) return jk;
      const Tk = Date.now(),
        {
          thumbnailUploadWait: ck,
          publishSuspendedUntil: yk
        } = jk.eligibility;
      return {
        loading: jk.loading,
        eligibility: {
          thumbnailUploadWait: null !== ck && ck.until > Tk ? ck : null,
          publishSuspendedUntil: null !== yk && yk > Tk ? yk : null
        }
      }
    }

    function ck() {
      const {
        t: kk,
        selectedLanguage: Rk
      } = (0, Qk.D)();
      return (jk, rk) => kk(jk, {
        date: (0, Qk.e)(Rk.code, jk, rk, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function yk() {
      const {
        t: kk,
        selectedLanguage: Rk
      } = (0, Qk.D)();
      return jk => {
        const rk = "worldBuilder:publishSuspended";
        return kk(rk, {
          date: (0, Qk.e)(Rk.code, rk, jk, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8067: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ik
    });
    var rk = jk(76),
      Yk = jk(138),
      Qk = jk(782),
      wk = jk(761),
      Tk = jk(4002),
      ck = jk(2069),
      yk = jk(21),
      Uk = jk(2604),
      Ak = jk(2015),
      Ck = jk(3089),
      Ek = jk(1828),
      Gk = jk(2220),
      Lk = jk(1454),
      Dk = jk(2034),
      bk = jk(7983);

    function Bk(kk, Rk) {
      return {
        schematicId: kk.schematicId,
        name: kk.name,
        description: kk.description,
        gamePublished: Rk,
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

    function Ik(kk) {
      var Rk, jk;
      let {
        onNavigateAway: Ik,
        inSourceWorld: dk = !1,
        canManage: lk = !0,
        presetGameCategory: Sk = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: qk
      } = (0, Lk.d)(), nk = (0, Dk.useNavigatePreserveSearch)(), [Kk, ak] = (0, rk.useState)({
        ...kk,
        gameCategory: null !== Sk && void 0 !== Sk ? Sk : kk.gameCategory
      }), [pk, zk] = (0, rk.useState)("Enter"), [Fk, Hk] = (0, rk.useState)(void 0), [Zk, tk] = (0, rk.useState)(!1), Xk = (0, rk.useRef)(Bk(kk, kk.gamePublished)), xk = (0, rk.useRef)(void 0), Jk = "Enter" === pk, Nk = null !== (Rk = null === (jk = (0, bk.e)(lk).eligibility) || void 0 === jk ? void 0 : jk.publishSuspendedUntil) && void 0 !== Rk ? Rk : null, vk = qk.playerHasRank("developer") || qk.playerHasRank("admin") || "Enter" === pk && !1 !== Kk.schematicContainsSpawnBlock, fk = void 0 !== Fk && Fk !== xk.current || JSON.stringify(Bk(Kk, Kk.gamePublished)) !== JSON.stringify(Xk.current);

      function ik(kk, Rk) {
        ak((jk => ({
          ...jk,
          [kk]: Rk
        })))
      }
      const Vk = (0, rk.useCallback)((kk => {
        xk.current = kk, Hk(kk)
      }), []);

      function sk() {
        return (0, ck.z)((0, Qk.B)(Kk.schematicId), Kk)
      }

      function uk(kk, Rk) {
        zk("Loading");
        const jk = Bk(Kk, kk),
          rk = Fk !== xk.current ? Fk : void 0;
        Ak.d.updateSchematic(qk, jk, rk, Rk).then((Rk => {
          let {
            customTexturePackKey: rk
          } = Rk;
          zk("Success"), ik("customTexturePackKey", rk), Xk.current = jk, xk.current = void 0, Hk(void 0), !kk || Kk.gamePublished || Ik || Gk.e.showGamePublished(Kk.name, sk()), setTimeout((() => {
            ik("gamePublished", kk), zk("Enter")
          }), 1e3)
        })).catch((kk => {
          if (kk instanceof wk.d && kk.errorMessageForUser === Tk.B && void 0 === Rk) return zk("Enter"), void tk(!0);
          var jk;
          (console.error("Failed to save schematic:", kk), zk("Error"), kk instanceof wk.d && kk.errorMessageForUser) && Ek.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: kk.errorMessageForUser,
            textOpts: {
              subtitle: null !== (jk = kk.errorMessageTranslationParams) && void 0 !== jk ? jk : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            zk("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Kk,
        updateSchematicData: ik,
        setTexturePack: Hk,
        initializeTexturePack: Vk,
        updateState: pk,
        formEnabled: Jk,
        publishFormEnabled: vk,
        hasUnsavedChanges: fk,
        publishSuspendedUntil: Nk,
        canEditSourceWorld: !dk,
        saveSchematic: uk,
        unpublishSchematic: function() {
          Ek.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((kk => {
            !0 === kk && uk(!1)
          }))
        },
        askingPublishingPolicy: Zk,
        answerPublishingPolicy: function(kk) {
          tk(!1), kk && uk(!0, Tk.D)
        },
        editSourceWorld: function() {
          zk("Loading"), Ck.c.getSourceWorld(Kk.schematicId).then((kk => {
            Uk.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, yk.m)("other"), nk((0, Yk.e)("classic", kk)), null === Ik || void 0 === Ik || Ik()
          })).catch((kk => {
            console.error("Failed to get source world:", kk), zk("Error"), setTimeout((() => {
              zk("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Uk.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), nk(sk()), null === Ik || void 0 === Ik || Ik()
        }
      }
    }
  },
  7975: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(7047),
      Tk = jk(1413);

    function ck(kk) {
      let {
        children: Rk,
        className: jk,
        padDefaultFocus: Yk = !1,
        onScrolledToEnd: ck
      } = kk;
      const yk = (0, rk.useRef)(null),
        {
          after: Uk
        } = (0, wk.g)(yk, "y");
      return (0, rk.useEffect)((() => {
        Uk || null === ck || void 0 === ck || ck()
      }), [Uk, ck]), (0, Tk.jsx)("div", {
        ref: yk,
        className: Qk()("ScrollToEndText", jk, {
          ScrollToEndTextMoreBelow: Uk
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": Yk || void 0,
        children: Rk
      })
    }
  },
  7957: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);