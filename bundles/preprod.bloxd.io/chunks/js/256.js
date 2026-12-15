export const id = 256;
export const ids = [256];
export const modules = {
  39078: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      LegacyEverythingMenu: () => qx
    });
    var kD = FD(66),
      sD = FD(84),
      UD = FD(18),
      xD = FD(1862),
      dD = FD(1534),
      uD = FD(1896),
      pD = FD(38704),
      zD = FD(6738),
      jD = FD(1447),
      tD = FD(791),
      eD = FD(1710),
      yD = FD(6159),
      hD = FD(414),
      rD = FD(6264),
      GD = FD(38710),
      BD = FD(1319),
      LD = FD.n(BD),
      SD = FD(1788),
      fD = FD(2894),
      nD = FD(1377),
      qD = FD(1349);

    function ID(DD) {
      return !!DD.iconElement || !!DD.faIcon
    }

    function cD(DD) {
      let {
        items: JD,
        link: FD,
        onClick: kD,
        selectedItemId: sD,
        className: UD,
        padStartsOnTab: dD = !0
      } = DD;
      const {
        t: uD
      } = (0, jD.I)(), pD = (0, nD.m)(), zD = [];
      for (const xD of JD) {
        var tD;
        const DD = zD[zD.length - 1];
        var eD;
        if (DD && DD.title === (null !== (tD = xD.section) && void 0 !== tD ? tD : null)) DD.items.push(xD);
        else zD.push({
          title: null !== (eD = xD.section) && void 0 !== eD ? eD : null,
          items: [xD]
        })
      }
      const yD = pD && JD.every(ID);
      return (0, qD.jsxs)("div", {
        className: LD()("LegacyMenuSideBarBody", UD),
        "data-pad-tabs": "2",
        children: [zD.map(((DD, JD) => {
          var FD;
          return (0, qD.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [DD.title && (0, qD.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: uD(DD.title)
            }), DD.items.map((DD => {
              var JD;
              const FD = ID(DD);
              return (0, qD.jsxs)("div", {
                "data-pad-tab": !0,
                "data-menu-tab": DD.id,
                "data-pad-selected": sD === DD.id ? "true" : void 0,
                "data-pad-default-focus": dD && sD === DD.id || void 0,
                className: LD()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: sD === DD.id
                }),
                onClick: () => {
                  kD(DD.id)
                },
                children: [FD && (0, qD.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (JD = DD.iconElement) && void 0 !== JD ? JD : (0, qD.jsx)(SD.e, {
                    name: DD.faIcon
                  })
                }), (!pD || !FD) && (0, qD.jsx)("div", {
                  children: uD(DD.title)
                }), DD.redDot && (0, qD.jsx)(fD.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, DD.id)
            }))]
          }, null !== (FD = DD.title) && void 0 !== FD ? FD : JD)
        })), FD && (0, qD.jsxs)("div", {
          ...(0, xD.gb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": yD ? uD(FD.title) : void 0,
          title: yD ? uD(FD.title) : void 0,
          onClick: FD.onClick,
          children: [(0, qD.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, qD.jsx)(SD.e, {
              name: FD.faIcon
            })
          }), !yD && (0, qD.jsx)("div", {
            children: uD(FD.title)
          }), !yD && (0, qD.jsx)(SD.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var CD = FD(38792),
      ZD = FD(2342),
      VD = FD(2317),
      bD = FD(2679),
      TD = FD(1812),
      iD = FD(12098),
      mD = FD(11850),
      KD = FD(2227),
      ED = FD(5509),
      YD = FD(105),
      MD = FD(1385),
      ND = FD(3116),
      aD = FD(5178),
      RD = FD(5172),
      HD = FD(5300);

    function oD() {
      const {
        t: DD
      } = (0, jD.I)(), {
        partyInformation: JD
      } = (0, ND.i)();
      return (0, qD.jsx)(xD.G, {
        className: "PlayWithFriendsButton SmallTextLight PlayWithFriendsButtonIconOnly",
        showPress: !0,
        ariaLabel: DD("socialBar:playWithFriends"),
        title: DD("socialBar:playWithFriends"),
        analyticsClick: (0, RD.l)("in_game_menu", null !== JD),
        onClick: () => {
          (0, aD.g)()
        },
        children: (0, qD.jsx)(SD.e, {
          name: "user-group"
        })
      })
    }

    function gD() {
      const {
        gameState: DD
      } = (0, UD.p)(["gameState"]);
      return "inGame" !== DD || !YD.featureFlags.useSocialFeatures || (0, HD.e)() ? null : (0, qD.jsx)(oD, {})
    }
    var vD = FD(4381),
      PD = FD(1902),
      lD = FD(4915),
      OD = FD(38820),
      QD = FD(38753),
      XD = FD(4054),
      wD = FD(4398),
      WD = FD(39006);
    var AD = FD(5755),
      DJ = FD(39011),
      JJ = FD(4325),
      FJ = FD(5147),
      kJ = FD(1324),
      sJ = FD(1334),
      UJ = FD(1564),
      xJ = FD(6797);

    function dJ(DD) {
      let {
        columnRef: JD,
        shown: FD = !0,
        ...sD
      } = DD;
      const UD = (0, kD.useRef)(null),
        {
          before: xD,
          after: dD
        } = (0, xJ.f)(UD, "y");
      return (0, kD.useLayoutEffect)((() => {
        const DD = UD.current,
          JD = DD.querySelector(".ActiveMenuSideBarBodyTab");
        if (!JD || 0 === DD.clientHeight) return;
        const FD = parseFloat(getComputedStyle(DD).scrollPaddingTop) || 0,
          kD = DD.getBoundingClientRect(),
          sD = JD.getBoundingClientRect();
        sD.top < kD.top + FD ? DD.scrollTop -= kD.top + FD - sD.top : sD.bottom > kD.bottom - FD && (DD.scrollTop += sD.bottom - (kD.bottom - FD))
      }), [sD.selectedItemId, FD]), (0, qD.jsxs)("div", {
        ref: JD,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, qD.jsx)("div", {
          ref: UD,
          className: LD()("LegacyMenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: xD,
            MenuSidebarScrollMoreBelow: dD
          }),
          children: (0, qD.jsx)(cD, {
            ...sD
          })
        }), dD && (0, qD.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, qD.jsx)(SD.e, {
            name: "angle-down"
          })
        })]
      })
    }
    var uJ = FD(3876),
      pJ = FD(1153),
      zJ = FD(4150),
      jJ = FD(4812),
      tJ = FD(2711),
      eJ = FD(4068),
      yJ = FD(4075),
      hJ = FD(2204),
      rJ = FD(1875),
      GJ = FD(9546),
      BJ = FD(38320),
      LJ = FD(4358);

    function SJ(DD) {
      let {
        setApplySettingsCallback: JD
      } = DD;
      const {
        clientEscMenuOptions: FD
      } = (0, UD.p)(["clientEscMenuOptions"]), [sD, dD] = (0, kD.useState)(!1), [uD, pD] = (0, kD.useState)(!1), [zD, jD] = (0, kD.useState)(6400), [tD, eD] = (0, kD.useState)(3600), [yD, hD] = (0, kD.useState)(!1), [rD, GD] = (0, kD.useState)(!1);

      function BD(DD) {
        const JD = "screenshot" === DD ? pD : dD;
        JD(!0);
        const FD = yD ? "normals" : rD ? "depth" : null;
        BJ.devTools.downloadScene(DD, {
          width: zD,
          height: tD,
          colouring: FD
        }).catch((DD => {
          console.error("Couldn't download the scene", DD)
        })).finally((() => {
          JD(!1)
        }))
      }
      return (0, qD.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, qD.jsxs)("div", {
          className: "SettingBox",
          children: [(0, qD.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, qD.jsx)(xD.h, {
            onClick: LJ.g,
            children: "Open Console"
          })]
        }), (0, qD.jsx)(GJ.d, {
          label: "Disable Ambient Occlusion",
          checked: FD.disableAmbientOcclusion,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              disableAmbientOcclusion: DD
            }), JD((() => GJ.g))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), BJ.devTools.supports("ambientLight") && (0, qD.jsx)(GJ.f, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: FD.ambientLightIntensity,
          onChange: DD => {
            BJ.devTools.setAmbientLightIntensity(DD).then((() => {
              UD.e.setClientEscMenuOptions({
                ambientLightIntensity: DD
              })
            })).catch((DD => {
              console.error("Couldn't set the ambient light", DD)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), BJ.devTools.supports("weaponRaycasts") && (0, qD.jsx)(GJ.d, {
          label: "Show Weapon Raycasts",
          checked: FD.showWeaponRaycasts,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              showWeaponRaycasts: DD
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, qD.jsx)(GJ.d, {
          label: "Hide Nametags",
          checked: FD.hideNametags,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              hideNametags: DD
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), BJ.devTools.supports("sceneDownload") && (0, qD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, qD.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, qD.jsx)(GJ.d, {
              label: "Apply normal-based coloring",
              checked: yD,
              onClick: DD => {
                hD(DD), DD && GD(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, qD.jsx)(GJ.d, {
              label: "Apply depth-based coloring",
              checked: rD,
              onClick: DD => {
                GD(DD), DD && hD(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, qD.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, qD.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, qD.jsx)(hJ.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (DD, JD) => {
                  const FD = parseInt(DD) || 6400;
                  jD(FD)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: zD.toString()
              }), (0, qD.jsx)("span", {
                children: "X"
              }), (0, qD.jsx)(hJ.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (DD, JD) => {
                  const FD = parseInt(DD) || 3600;
                  eD(FD)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: tD.toString()
              })]
            }), (0, qD.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, qD.jsxs)(xD.h, {
                onClick: () => {
                  BD("screenshot")
                },
                disabled: uD,
                children: [uD && (0, qD.jsx)(rJ.c, {}), "Download Screenshot"]
              }), (0, qD.jsxs)(xD.h, {
                onClick: () => {
                  BD("glb")
                },
                disabled: sD,
                children: [sD && (0, qD.jsx)(rJ.c, {}), "Download GLB"]
              })]
            })]
          }), (0, qD.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    FD(38330);
    var fJ = FD(5522),
      nJ = FD(1393),
      qJ = FD(38335),
      IJ = FD(4661),
      cJ = FD(4674),
      CJ = FD(1942),
      ZJ = FD(748),
      VJ = FD(2856),
      bJ = FD(2980),
      TJ = FD(38338),
      iJ = FD(1927),
      mJ = FD(424),
      KJ = FD(693),
      EJ = FD(4084),
      YJ = FD(2805),
      MJ = FD(6540),
      NJ = FD(38352),
      aJ = FD(38361),
      RJ = FD(6420),
      HJ = FD(4664),
      oJ = FD(38370),
      gJ = FD(4494),
      vJ = FD(38390),
      PJ = FD(38392),
      lJ = FD(1530),
      OJ = FD(1477),
      QJ = FD(38400),
      XJ = FD(5448),
      wJ = FD(2335),
      WJ = FD(4117);

    function AJ(DD) {
      let {
        showing: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)(), {
        data: kD,
        failed: sD
      } = (0, wJ.e)(XJ.g, JD);
      return 0 === (null === kD || void 0 === kD ? void 0 : kD.length) || null === kD && !sD ? null : (0, qD.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, qD.jsx)("div", {
          className: "AccountSettingsLabel",
          children: FD("paymentHistory:title")
        }), null === kD && sD && (0, qD.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: FD("paymentHistory:loadFailed")
        }), null !== kD && (0, qD.jsx)("ul", {
          className: "PaymentHistoryList",
          children: kD.map((DD => (0, qD.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, qD.jsx)(WJ.d, {
              entry: DD
            }), (0, qD.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, qD.jsx)("div", {
                children: (0, WJ.h)(FD, DD)
              }), (0, qD.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(DD.at).toLocaleDateString(), "number" === typeof DD.orderId && ` \xb7 ${FD("paymentHistory:order",{orderId:DD.orderId})}`]
              })]
            })]
          }, (0, XJ.e)(DD))))
        })]
      })
    }
    var DF = FD(38404),
      JF = FD(5100),
      FF = FD(1490),
      kF = FD(1517),
      sF = FD(1748),
      UF = FD(6962),
      xF = FD(1104),
      dF = FD(1455),
      uF = FD(38374),
      pF = FD(38451),
      zF = FD(6986);

    function jF(DD) {
      let {
        showing: JD
      } = DD;
      const {
        userContext: FD,
        isUserContextUpdating: sD
      } = (0, MD.b)(), {
        t: dD
      } = (0, jD.I)(), [uD, pD] = (0, kD.useState)(!1), [zD, yD] = (0, kD.useState)(null), [hD, rD] = (0, kD.useState)(null), GD = (0, kD.useRef)(JD);
      (0, kD.useEffect)((() => (GD.current = JD, () => {
        GD.current = !1
      })), [JD]);
      const BD = sD || uD,
        LD = uD || sD && (null === hD || void 0 === hD ? void 0 : hD.account) === FD.whamm;
      return (0, qD.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, qD.jsxs)(xD.S, {
          onClick: async function() {
            if (!uD) {
              pD(!0);
              try {
                const DD = await async function() {
                  const [DD, JD] = await Promise.all([(0, uF.d)(), eF(FD)]);
                  if (!GD.current) return FF.d.ok();
                  const kD = (0, kF.d)(FD.getPlayerName(), !YD.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await sF.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: kD
                        }
                      },
                      subtitle: (0, qD.jsx)(pF.c, {
                        warning: tF(FD.hasLogin(), JD),
                        subscriptions: DD
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: JD ? dD("auth:deleteAccountTypedConfirm", {
                        playerName: kD
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return FF.d.ok();
                  const sD = await (0, nJ.postJsonWithMetricsCookiesAndJsonResponse)(`${dF.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: UD.e.get("gameState")
                  }, {
                    retries: 3
                  }, FD.getMetricsCookies());
                  if (sD.error) return FF.d.error(sD.error);
                  const {
                    deletion: xD
                  } = sD;
                  await sF.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, qD.jsx)(pF.b, {
                      deletion: xD
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, tD.isDiscordClient)() && (await eD.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return zF.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), rD({
                    account: FD.whamm
                  }), (0, UF.h)(FD.whamm, {
                    keepStoredGuest: !0
                  }), FF.d.ok()
                }(), JD = DD.isError() ? DD.asError().message : null;
                yD(JD)
              } catch (DD) {
                console.error("Failed to delete account:", DD), yD(dD("auth:genericDeleteAccountError"))
              }
              pD(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: BD,
          children: [LD && (0, qD.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, qD.jsx)(rJ.c, {})
          }), dD("auth:deleteAccount")]
        }), zD && (0, qD.jsx)("div", {
          className: "DeleteAccountError",
          children: zD
        })]
      })
    }

    function tF(DD, JD) {
      return (0, tD.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : DD ? "auth:deleteAccountLossWarning" : JD ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function eF(DD) {
      try {
        const {
          accountCreatedAt: JD
        } = await (0, xF.i)(iJ.b.getPlayerProfile(DD, {
          lowerCaseName: DD.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== JD && Date.now() - JD >= 7 * mJ.l
      } catch (JD) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", JD), !0
      }
    }
    FD(38455);
    var yF = FD(5205),
      hF = FD(6373),
      rF = FD(6366);

    function GF(DD) {
      let {
        showing: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)(), {
        data: kD,
        failed: sD
      } = (0, wJ.e)(yF.e, JD), UD = null === kD ? null : (0, yF.f)(kD);
      return (0, qD.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, qD.jsx)("div", {
          className: "AccountSettingsLabel",
          children: FD("settingsMenu:blockedAndIgnoredPlayers")
        }), null === UD && !sD && (0, qD.jsx)(rJ.c, {}), null === UD && sD && (0, qD.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [FD("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, qD.jsx)(xD.h, {
            className: "SmallTextLight",
            onClick: () => {
              yF.e.refresh()
            },
            children: FD("general:tryAgain")
          })]
        }), 0 === (null === UD || void 0 === UD ? void 0 : UD.length) && (0, qD.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: FD("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== UD && UD.length > 0 && (0, qD.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: UD.map((DD => {
            let {
              name: JD,
              exclusion: kD
            } = DD;
            const sD = rF.h[kD];
            return (0, qD.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, qD.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: JD
              }), (0, qD.jsx)(xD.l, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, hF.d)(sD, JD, {
                    chatMessage: null
                  })
                },
                children: FD(rF.i[sD].text)
              })]
            }, JD)
          }))
        })]
      })
    }
    const BF = (0, kD.memo)((function(DD) {
      var JD;
      let {
        showing: FD,
        inGame: sD
      } = DD;
      const {
        t: dD,
        selectedLanguage: uD
      } = (0, jD.I)(), {
        hideSocialLocationFrom: pD
      } = (0, UD.p)(["hideSocialLocationFrom"]), zD = (0, KD.usePurchasesAllowed)(), eD = (0, JF.j)();
      (0, HJ.k)();
      const yD = (0, uJ.d)(),
        {
          userContext: hD,
          isUserContextUpdating: rD
        } = (0, MD.b)(),
        GD = (0, mJ.yc)((0, jD.s)(uD.code, "general:timeLeft"), hD.superRankInfo),
        BD = null === (JD = (0, vJ.c)(FD)) || void 0 === JD ? void 0 : JD.text,
        fD = Date.now(),
        nD = (0, YJ.i)(fD),
        ID = (0, EJ.s)(fD),
        cD = (0, YJ.f)(fD),
        CD = (0, EJ.j)(nD.id),
        {
          purchasing: VD,
          error: bD,
          purchase: TD
        } = (0, IJ.e)(cJ.c),
        iD = cD && (0, qD.jsxs)(xD.q, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, gJ.e)({
              productId: ID.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, qD.jsx)(EJ.h, {}), dD(CD.giftKey)]
        }),
        mD = (0, EJ.i)(hD.getPlayerRanks(), fD),
        ED = (0, EJ.n)(hD.superRankInfo, fD),
        ND = (0, aJ.d)(),
        aD = (0, RJ.b)(null !== ED && void 0 !== ED ? ED : fD, "superRankEnds:settingsLine"),
        RD = nD.id !== KJ.r.id || (0, mJ.Qc)(hD.superRankInfo),
        HD = RD && !mD && (0, mJ.Qc)(hD.superRankInfo) ? hD.superRankInfo : null,
        oD = GD ? dD("general:timeLeft", {
          time: GD
        }) : !(RD && zD) && BD,
        [gD, vD] = (0, kD.useState)(!1),
        lD = (0, kD.useRef)(null);
      (0, fJ.c)(lD, sD);
      const OD = (0, kD.useRef)(null),
        QD = (0, VJ.d)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        XD = hD !== nJ.NULL_USER_CONTEXT && !hD.isLoggedIn(),
        wD = XD && 0 !== (null === QD || void 0 === QD ? void 0 : QD.length),
        WD = XD && !hD.hasLogin(),
        [AD, DJ] = (0, kD.useState)([]),
        [JJ, FJ] = (0, kD.useState)(!1),
        sJ = hD.playerHasRank("youtuber"),
        UJ = (0, kD.useCallback)((() => iJ.b.getPlayerProfile(hD, {
          lowerCaseName: hD.getPlayerName().toLowerCase()
        }).then((DD => {
          DJ(DD.socialLinks)
        })).catch((DD => {
          console.error("Failed to refresh social links", DD)
        }))), [hD]);
      return (0, kD.useEffect)((() => (!0 === FD ? (clearInterval(OD.current), OD.current = setInterval(yD, 1e3)) : clearInterval(OD.current), () => {
        clearInterval(OD.current)
      })), [FD, yD]), (0, kD.useEffect)((() => {
        if (!FD || !sJ || rD) return;
        let DD = !1;
        return FJ(!0), DJ([]), iJ.b.getPlayerProfile(hD, {
          lowerCaseName: hD.getPlayerName().toLowerCase()
        }).then((JD => {
          DD || DJ(JD.socialLinks)
        })).catch((DD => {
          console.error("Failed to load social links", DD)
        })).finally((() => {
          DD || FJ(!1)
        })), () => {
          DD = !0
        }
      }), [FD, sJ, rD, hD]), (0, qD.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [sD && (0, qD.jsx)(lJ.e, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: dD("settingsMenu:accountSettingsInGameWarning")
        }), (0, qD.jsxs)("div", {
          ref: lD,
          className: LD()("AccountSettingsLockable", {
            AccountSettingsLocked: sD
          }),
          "data-pad-ignore": sD || void 0,
          children: [(0, qD.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, qD.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [dD("homePage:discordNamePopupTitle"), (0, qD.jsxs)(CJ.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, ZJ.k)({
                  name: hD.getPlayerName()
                }),
                onClick: () => {
                  kJ.d.close()
                },
                children: [(0, qD.jsx)(SD.e, {
                  name: "arrow-up-right-from-square"
                }), " ", dD("profileCard:viewProfile")]
              })]
            }), (0, qD.jsx)(TJ.d, {})]
          }), (0, qD.jsx)(GJ.d, {
            label: (() => {
              if ((0, OJ.k)(pD)) {
                const DD = (0, jD.s)(uD.code, "general:timeLeft"),
                  JD = (0, mJ.hb)(DD, Date.now(), pD + OJ.h);
                return `${dD("settingsMenu:hideSocialLocation")} (${dD("general:timeLeft",{time:JD})})`
              }
              return dD("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const DD = !(0, OJ.k)(pD);
              (0, PD.reportAnalyticsClick)({
                id: "social.hide_location",
                value: DD ? "on" : "off"
              }), vD(!0), iJ.b.setHideSocialLocation(hD, DD).then((() => {
                UD.e.set({
                  hideSocialLocationFrom: DD ? Date.now() : null
                })
              })).finally((() => {
                vD(!1)
              }))
            },
            checked: (0, OJ.k)(pD),
            disabled: gD
          }), sJ && (0, qD.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, qD.jsx)("div", {
              className: "AccountSettingsLabel",
              children: dD("settingsMenu:socialLinks")
            }), JJ && (0, qD.jsx)(rJ.c, {}), !JJ && (0, qD.jsx)(QJ.c, {
              socialLinks: AD,
              editable: !0,
              userContext: hD,
              onLinksUpdated: UJ
            })]
          }), (0, qD.jsxs)("div", {
            className: "SettingBox",
            children: [(0, qD.jsx)("div", {
              className: "AccountSettingsLabel",
              children: dD(wD ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, qD.jsx)(bJ.c, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), (0, qJ.f)(hD) && (0, qD.jsxs)(qD.Fragment, {
              children: [(0, qD.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, qD.jsx)(qJ.d, {
                className: "AccountSettingsSignedInButton"
              })]
            })]
          }), null !== HD && (0, qD.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, qD.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, qD.jsx)(EJ.e, {
                tierId: HD.tier
              })
            }), (0, qD.jsx)(oJ.b, {
              showing: FD
            })]
          }), !mD && zD && (0, qD.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, qD.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, qD.jsx)(EJ.e, {
                tierId: nD.id
              })
            }), null !== ED && (0, qD.jsx)(MJ.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: ED,
              timeLeft: ND ? aD : void 0
            }), (0, qD.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, qD.jsxs)(xD.q, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, ZD.m)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, qD.jsx)(EJ.h, {}), dD(null !== ED ? "store:upgradeToHyperRank" : CD.getKey)]
              }), null !== ED && (0, qD.jsx)(NJ.e, {
                className: "AccountSettingsHyperRankProlong"
              }), iD]
            }), (0, qD.jsx)(JF.d, {
              ...eD
            })]
          }), mD && (0, qD.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, qD.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, qD.jsx)(EJ.e, {
                tierId: nD.id
              }), oD && (0, qD.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", oD, ")"]
              })]
            }), RD && (0, qD.jsx)(oJ.b, {
              showing: FD
            }), zD && cD && (0, qD.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, mJ.Qc)(hD.superRankInfo) && (0, qD.jsx)(PJ.b, {
                subscribable: nD.id === KJ.d.id,
                days: ID.product.days,
                price: ID.price,
                buying: VD,
                onBuyDays: () => {
                  TD(ID.id, "accountSettings")
                }
              }), iD]
            }), bD && (0, qD.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: dD(bD)
            }), (0, qD.jsx)(JF.d, {
              ...eD
            })]
          }), (0, qD.jsx)(DF.c, {}), (0, qD.jsx)(AJ, {
            showing: FD
          }), YD.featureFlags.useSocialFeatures && (0, qD.jsx)(GF, {
            showing: FD
          }), (0, qD.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, qD.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, qD.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: dD(LF(WD, wD))
              }), (0, tD.isDiscordClient)() && (0, qD.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: dD("auth:discordActivityKickWarning")
              }), (0, qD.jsx)(jF, {
                showing: FD
              })]
            }), (0, qD.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: dD(WD ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function LF(DD, JD) {
      return DD ? JD ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    FD(38463);
    var SF = FD(38470),
      fF = FD(5051),
      nF = FD(1495),
      qF = FD(1851),
      IF = FD(38486),
      cF = FD(38459),
      CF = FD(38491),
      ZF = FD(38511);
    const VF = [.8, .9, 1, 1.1, 1.25],
      bF = (0, kD.memo)((function(DD) {
        let {
          inGame: JD
        } = DD;
        const {
          t: FD,
          selectedLanguage: kD
        } = (0, jD.I)(), {
          clientEscMenuOptions: sD,
          showDebugOverlay: xD,
          isTouchScreen: dD
        } = (0, UD.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), uD = (0, zJ.n)("hideCoordinates"), pD = (0, IF.h)();
        let zD = "settingsMenu:showCoordinates",
          tD = "settingsMenu:showChunkCoordinates";

        function eD(DD) {
          const JD = new Intl.DisplayNames([DD], {
            type: "language"
          }).of(DD);
          return JD.charAt(0).toUpperCase() + JD.slice(1)
        }
        return uD && (zD = "settingsMenu:showCoordinatesHidden", tD = "settingsMenu:showChunkCoordinatesHidden"), (0, qD.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [JD && YD.featureFlags.canUseInviteLinks && (0, qD.jsxs)("div", {
            className: "SettingBox",
            children: [(0, qD.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: FD("settingsMenu:inviteLink")
            }), (0, qD.jsx)(SF.d, {})]
          }), (0, qD.jsxs)("div", {
            className: "SettingBox",
            children: [(0, qD.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: FD("settingsMenu:language")
            }), (0, qD.jsx)(fF.e, {
              options: Object.entries(jD.o).map((DD => {
                let [JD, FD] = DD;
                return {
                  label: (0, qD.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, qD.jsx)("img", {
                      src: FD.flagImg,
                      alt: "flag"
                    }), (0, qD.jsxs)("span", {
                      children: [eD(JD), " ", (0, qD.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", JD, ")"]
                      })]
                    })]
                  }),
                  value: JD
                }
              })),
              value: kD.code,
              onChange: DD => {
                nF.g.get().setCurrentLanguage(DD.value)
              }
            })]
          }), (0, qD.jsx)(GJ.e, {
            label: FD("settingsMenu:uiSize"),
            options: VF.map((DD => ({
              value: String(DD),
              label: `${Math.round(100*DD)}%`
            }))),
            value: String(sD.uiSize),
            onChange: DD => {
              UD.e.setClientEscMenuOptions({
                uiSize: Number(DD)
              })
            },
            circleInfoText: FD("settingsMenu:uiSizeInfo")
          }), JD && dD && (0, ZF.b)() && (0, qD.jsx)(CF.b, {}), !(0, YD.isMobileApp)() && (0, qF.i)() && YD.featureFlags.useForceRotateForceFullscreenOverlay && (0, qD.jsx)(GJ.d, {
            label: FD("settingsMenu:disableFullscreenMode"),
            checked: sD.disableFullscreen,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                disableFullscreen: DD
              })
            }
          }), (0, qD.jsx)(GJ.d, {
            label: FD(zD),
            checked: sD.showCoordinates,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showCoordinates: DD
              })
            },
            disabled: uD
          }), (0, qD.jsx)(GJ.d, {
            label: FD(tD),
            checked: sD.showChunkCoordinates,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showChunkCoordinates: DD
              })
            },
            disabled: uD
          }), (0, qD.jsx)(GJ.d, {
            label: FD("settingsMenu:showFps"),
            checked: sD.showFPS,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showFPS: DD
              })
            }
          }), (0, qD.jsx)(GJ.d, {
            label: FD("settingsMenu:disableBunnyHopping"),
            checked: sD.disableBunnyHopping,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                disableBunnyHopping: DD
              })
            }
          }), "site" !== pD && (0, qD.jsx)(GJ.d, {
            label: FD("settingsMenu:showChat"),
            checked: null === pD && sD.showChat,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showChat: DD
              })
            },
            disabled: null !== pD,
            note: (0, cF.h)(pD, FD)
          }), (0, qD.jsx)(GJ.d, {
            label: FD("settingsMenu:showDebugOverlay"),
            checked: xD,
            onClick: DD => {
              UD.e.set({
                showDebugOverlay: DD
              })
            }
          }), YD.featureFlags.useSocialFeatures && (0, qD.jsx)(GJ.d, {
            label: FD("settingsMenu:showFriendOnlineToasts"),
            checked: sD.showFriendOnlineToasts,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showFriendOnlineToasts: DD
              })
            }
          }), (0, qD.jsx)(GJ.d, {
            label: FD("settingsMenu:showNewItemIndicator"),
            checked: sD.showNewItemIndicator,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showNewItemIndicator: DD
              })
            }
          }), (0, qD.jsx)(GJ.d, {
            label: FD("settingsMenu:showTeamSymbols"),
            checked: sD.showTeamSymbols,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showTeamSymbols: DD
              })
            },
            circleInfoText: FD("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      TF = (0, kD.memo)((function() {
        const {
          t: DD
        } = (0, jD.I)(), {
          soundVolume: JD,
          musicVolume: FD,
          clientEscMenuOptions: kD
        } = (0, UD.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, qD.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, qD.jsx)(GJ.f, {
            name: DD("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: FD,
            onChange: DD => {
              UD.e.set({
                musicVolume: Math.round(100 * DD) / 100
              })
            },
            format: DD => DD.toFixed(2)
          }), (0, qD.jsx)(GJ.f, {
            name: DD("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: JD,
            onChange: DD => {
              UD.e.set({
                soundVolume: Math.round(100 * DD) / 100
              })
            },
            format: DD => DD.toFixed(2)
          }), (0, qD.jsx)(GJ.d, {
            label: DD("settingsMenu:showSoundDirections"),
            checked: kD.showSoundDirections,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showSoundDirections: DD
              })
            },
            circleInfoText: DD("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var iF = FD(1080),
      mF = FD(38516),
      KF = FD(3016),
      EF = FD(38524),
      YF = FD(3193);
    const MF = {
        toastAndTray: {
          label: "notificationSettings:friendRequestsAll",
          info: "notificationSettings:friendRequestsAllInfo"
        },
        trayOnly: {
          label: "notificationSettings:friendRequestsQuiet",
          info: "notificationSettings:friendRequestsQuietInfo"
        },
        off: {
          label: "notificationSettings:friendRequestsOff",
          info: "notificationSettings:friendRequestsOffInfo"
        }
      },
      NF = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function aF(DD) {
      let {
        setting: JD,
        value: FD
      } = DD;
      const {
        t: sD
      } = (0, jD.I)(), UD = (0, KF.b)(), [xD, dD] = (0, kD.useState)(null), [uD, pD] = (0, kD.useState)(!1), [zD, tD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        "remindersOn" === JD && (0, YF.f)().then((DD => {
          UD.current && tD((() => DD))
        }), (DD => {
          console.error("Couldn't tell whether this device can take push notifications:", DD)
        }))
      }), [JD, UD]), (0, qD.jsx)(GJ.d, {
        className: LD()({
          DailyDropSettingFailed: uD
        }),
        label: sD(NF[JD].label),
        checked: null !== xD && void 0 !== xD ? xD : FD,
        note: uD ? sD("dailyDrop:settingFailed") : void 0,
        onClick: DD => {
          null === xD && (dD(DD), pD(!1), DD && null !== zD && zD().catch((DD => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", DD)
          })), (0, wD.t)("daily_drop.setting", `${NF[JD].reportAs}_${DD?"on":"off"}`), "remindersOn" === JD && (0, EF.i)(), (0, wD.v)("hidden" === JD ? {
            hidden: DD
          } : {
            remindersOn: DD
          }).catch((DD => {
            console.error(`Failed to save the Lucky Skin Block's ${JD} setting:`, DD), UD.current && pD(!0)
          })).finally((() => {
            UD.current && dD(null)
          })))
        }
      })
    }
    const RF = (0, kD.memo)((function() {
      const {
        t: DD
      } = (0, jD.I)(), {
        clientEscMenuOptions: JD
      } = (0, UD.p)(["clientEscMenuOptions"]), {
        userContext: FD
      } = (0, MD.b)(), kD = FD.dailyDrop;
      return (0, qD.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [YD.featureFlags.useSocialFeatures && (0, qD.jsx)(GJ.e, {
          label: DD("notificationSettings:friendRequests"),
          options: iF.d.map((JD => ({
            value: JD,
            label: DD(MF[JD].label)
          }))),
          value: JD.friendRequestNotifications,
          onChange: DD => {
            UD.e.setClientEscMenuOptions({
              friendRequestNotifications: DD
            })
          },
          circleInfoText: (0, qD.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: iF.d.map((JD => (0, qD.jsxs)("div", {
              children: [(0, qD.jsx)("b", {
                children: DD(MF[JD].label)
              }), ": ", DD(MF[JD].info)]
            }, JD)))
          })
        }), null !== kD && (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsx)(aF, {
            setting: "remindersOn",
            value: kD.remindersOn
          }), (0, qD.jsx)(aF, {
            setting: "hidden",
            value: kD.hidden
          })]
        }), (0, qD.jsx)(mF.d, {})]
      })
    }));
    var HF = FD(38239),
      oF = FD(870),
      gF = FD(987),
      vF = FD(1040),
      PF = FD(5597),
      lF = FD(5589),
      OF = FD(723),
      QF = FD(22),
      XF = FD(38529),
      wF = FD(38535),
      WF = FD(38233),
      AF = FD(38551),
      Dk = FD(6695),
      Jk = FD(38566),
      Fk = FD(38573),
      kk = FD(38580),
      sk = FD(27);

    function Uk(DD) {
      var JD, sD, xD;
      let {
        minChunkAddDist: dD,
        getValue: uD,
        onChange: pD,
        setApplySettingsCallback: zD
      } = DD;
      const {
        t: tD
      } = (0, jD.I)(), {
        clientEscMenuOptions: eD
      } = (0, UD.p)(["clientEscMenuOptions", "showDistantNametags"]), yD = (0, kD.useRef)(eD.antiAliasing), rD = (0, kD.useRef)(eD.useWebGpu), [GD, BD] = (0, kD.useState)(null), [SD, fD] = (0, kD.useState)(!1), [nD, ID] = (0, kD.useState)((() => (0, lF.g)(YD.featureFlags.settings.canUseShaderPacks))), [cD] = (0, kD.useState)((() => UD.e.isWebGpuDefaultOff())), [CD] = (0, kD.useState)(gF.l), [ZD] = (0, kD.useState)(vF.l), [VD] = (0, kD.useState)((() => !0 === sk.h.getItem(hD.sc)));
      (0, kD.useEffect)((() => {
        let DD = !1;
        return (0, YD.hasUsableWebGpuAdapter)().then((async JD => {
          const FD = !JD && await (0, kk.i)();
          DD || (BD(JD || FD), fD(FD))
        })), (0, lF.m)(YD.featureFlags.settings.canUseShaderPacks) && (0, PF.i)().then((async JD => {
          const kD = null !== JD && await async function(DD) {
            const [{
              isShaderPackActive: JD
            }, {
              loadPageShaderPackCompiler: kD
            }] = await Promise.all([FD.e(189).then((() => FD(9517))), Promise.all([FD.e(107), FD.e(182)]).then((() => FD(9478)))]);
            return JD(DD, await kD())
          }(JD);
          DD || ID(kD)
        })), () => {
          DD = !0
        }
      }), []);
      const bD = (!(nD && !VD) || !SD) && GD,
        TD = (0, wF.e)(eD.useWebGpu, bD, nD, cD, CD, ZD),
        iD = (0, zJ.n)("lightingOverride"),
        mD = !(0, OF.B)(iD);
      let KD = "settingsMenu:enableLighting";
      mD && (KD = iD ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const ED = DD => {
          var JD, FD;
          const kD = null !== (JD = DD.antiAliasing) && void 0 !== JD ? JD : eD.antiAliasing,
            sD = null !== (FD = DD.useWebGpu) && void 0 !== FD ? FD : eD.useWebGpu,
            UD = kD !== yD.current || sD !== rD.current;
          zD(UD ? () => GJ.g : null)
        },
        MD = (0, zJ.n)("fogChunkDistanceOverride"),
        ND = (0, zJ.n)("fogBlockDistanceOverride"),
        aD = !(0, OF.B)(MD) || !(0, OF.B)(ND),
        RD = aD ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [HD, oD] = (0, HF.b)(dD),
        [gD, vD] = (0, Fk.e)(dD),
        PD = tD("settingsMenu:chunkLoadDistanceDeviceLimit"),
        lD = Math.min(null !== (JD = uD("chunkHorizAddDist")) && void 0 !== JD ? JD : dD[0], gD),
        [OD] = (0, kD.useState)((() => (0, WF.n)("chunkHorizAddDist"))),
        [QD] = (0, kD.useState)((() => (0, WF.n)("chunkVertAddDist"))),
        XD = !aD && (0, WF.e)(eD, lD);
      return (0, qD.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, qD.jsx)(GJ.f, {
          name: tD("settingsMenu:horizontalChunkLoadDistance"),
          min: dD[0],
          max: HD,
          selectableMax: gD,
          cappedNote: PD,
          cappedNoteOnPush: !0,
          formatLabel: (0, WF.k)(gD, OD, dD),
          step: 1,
          initValue: lD,
          onChange: DD => {
            !0 === uD("showFog") && DD < uD("fogChunkDistance") && pD("fogChunkDistance", DD), pD("chunkHorizAddDist", DD, OD.toSave(DD, gD, dD)), QF.h.zj("updatedChunkLoadDist")
          },
          circleInfoText: tD("settingsMenu:chunkLoadDistanceInfo")
        }), (0, qD.jsx)(GJ.f, {
          name: tD("settingsMenu:verticalChunkLoadDistance"),
          min: dD[1],
          max: oD,
          selectableMax: vD,
          cappedNote: PD,
          cappedNoteOnPush: !0,
          formatLabel: (0, WF.k)(vD, QD, dD),
          step: 1,
          initValue: Math.min(null !== (sD = uD("chunkVertAddDist")) && void 0 !== sD ? sD : dD[1], vD),
          onChange: DD => {
            pD("chunkVertAddDist", DD, QD.toSave(DD, vD, dD)), QF.h.zj("updatedChunkLoadDist")
          },
          circleInfoText: tD("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, qD.jsx)(GJ.d, {
          label: tD("settingsMenu:chunkFadeIn"),
          checked: eD.chunkFadeIn,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              chunkFadeIn: DD
            })
          },
          circleInfoText: tD("settingsMenu:chunkFadeInInfo")
        }), BJ.devTools.supports("chunkBorders") && (0, qD.jsx)(GJ.d, {
          label: tD("settingsMenu:showChunkBorders"),
          checked: eD.showChunkBorders,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              showChunkBorders: DD
            })
          },
          circleInfoText: tD("settingsMenu:showChunkBordersInfo")
        }), (0, qD.jsx)(GJ.d, {
          label: tD(KD),
          checked: eD.enableLighting,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              enableLighting: DD
            })
          },
          disabled: mD
        }), (0, qD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, qD.jsx)(GJ.d, {
            label: tD(RD),
            checked: eD.showFog,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showFog: DD
              })
            },
            disabled: aD,
            className: LD()({
              SettingBoxWarning: XD
            })
          }), (0, qD.jsx)(GJ.f, {
            name: tD("settingsMenu:fogChunkDistance"),
            min: dD[0],
            max: oF.g.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (xD = eD.fogChunkDistance) && void 0 !== xD ? xD : dD[0],
            onChange: DD => {
              UD.e.setClientEscMenuOptions({
                fogChunkDistance: DD
              }), QF.h.zj("fogChunkDistanceChanged", DD)
            },
            circleInfoText: tD("settingsMenu:fogChunkDistanceInfo"),
            disabled: aD || !1 === uD("showFog"),
            className: LD()({
              SettingBoxWarning: XD
            })
          }), XD && (0, qD.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: tD("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, qD.jsx)(XF.d, {}), (0, qD.jsx)(GJ.d, {
          label: tD("settingsMenu:disableViewBobbing"),
          checked: eD.disableBobbing,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              disableBobbing: DD
            })
          },
          circleInfoText: tD("settingsMenu:disableViewBobbingInfo")
        }), (0, qD.jsx)(GJ.d, {
          label: tD("settingsMenu:antiAliasing"),
          checked: eD.antiAliasing,
          onClick: DD => {
            ED({
              antiAliasing: DD
            }), (0, Dk.f)("antiAliasing"), UD.e.setClientEscMenuOptions({
              antiAliasing: DD
            })
          },
          circleInfoText: tD("settingsMenu:antiAliasingInfo")
        }), (0, qD.jsx)(AF.b, {}), (0, qD.jsx)(GJ.d, {
          label: tD("settingsMenu:pixelSmoothing"),
          checked: eD.pixelSmoothing,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              pixelSmoothing: DD
            })
          },
          circleInfoText: tD("settingsMenu:pixelSmoothingInfo")
        }), (0, qD.jsx)(GJ.d, {
          label: tD("settingsMenu:distantNametags"),
          checked: (0, Jk.d)(),
          onClick: DD => {
            UD.e.set({
              showDistantNametags: DD
            })
          },
          circleInfoText: tD("settingsMenu:distantNametagsInfo")
        }), (0, qD.jsx)(GJ.d, {
          label: tD(TD.translationKey),
          checked: TD.checked,
          onClick: DD => {
            ED({
              useWebGpu: DD
            }), UD.e.setWebGpuSettingByToggle(DD)
          },
          circleInfoText: tD("settingsMenu:newWebGpuInfo"),
          disabled: TD.disabled
        })]
      })
    }
    var xk = FD(6690),
      dk = (FD(12116), FD(2686)),
      uk = FD(2688),
      pk = FD(770),
      zk = FD(2696),
      jk = FD(2698),
      tk = FD(12124),
      ek = FD(12132),
      yk = FD(12141),
      hk = FD(12147),
      rk = FD(12159),
      Gk = FD(12172),
      Bk = FD(12675);

    function Lk() {
      var DD, JD, FD, kD;
      const sD = (0, Bk.l)(),
        UD = (0, Bk.d)();
      return (0, qD.jsx)(Gk.d, {
        legacyRow: {
          rowIcons: sD,
          pinnedIcons: {
            rightOfCamera: null !== (DD = null === (JD = UD.rightOfCamera) || void 0 === JD ? void 0 : JD.icon) && void 0 !== DD ? DD : null,
            leftEnd: null !== (FD = null === (kD = UD.leftEnd) || void 0 === kD ? void 0 : kD.icon) && void 0 !== FD ? FD : null
          }
        }
      })
    }
    const Sk = [function() {
      return (0, qD.jsx)(Gk.b, {
        Editor: Lk
      })
    }, hk.c, yk.d, function() {
      return (0, qD.jsx)(ek.b, {})
    }, rk.b];

    function fk() {
      return (0, qD.jsx)(qD.Fragment, {
        children: Sk.map(((DD, JD) => (0, qD.jsx)(DD, {}, JD)))
      })
    }
    var nk = FD(12257),
      qk = FD(6573);

    function Ik() {
      const {
        t: DD
      } = (0, jD.I)(), {
        isTouchScreen: JD,
        clientEscMenuOptions: FD,
        gameState: sD
      } = (0, UD.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), dD = (0, zJ.n)("ezBridging"), uD = (0, zJ.n)("ezTowering"), pD = "inGame" !== sD || !0 === dD, zD = "inGame" !== sD || !0 === uD, [, tD] = (0, kD.useReducer)((DD => DD + 1), 0), eD = (0, tk.e)(), [yD, hD] = (0, kD.useState)(qk.d);
      return (0, qD.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [eD && (0, qD.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, qD.jsx)("div", {
            children: DD("controller:settingsControlsNote")
          }), (0, qD.jsx)(xD.X, {
            onClick: () => {
              UD.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: DD("controller:settingsOpenController")
          })]
        }), (0, YD.isTouchscreen)() && !(0, YD.isMobile)() ? (0, qD.jsx)(qD.Fragment, {
          children: (0, qD.jsx)(GJ.d, {
            label: DD("settingsMenu:useTouchControls"),
            checked: yD,
            onClick: DD => {
              (0, qk.b)(DD), hD(DD)
            }
          })
        }) : null, JD && (0, qD.jsx)(fk, {}), (JD || eD) && (0, qD.jsx)(nk.b, {}), pD && (0, qD.jsx)(GJ.d, {
          label: DD("settingsMenu:ezBridging"),
          checked: FD.ezBridging,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              ezBridging: DD
            })
          },
          circleInfoText: DD("settingsMenu:ezBridgingInfo")
        }), zD && (0, qD.jsx)(GJ.d, {
          label: DD("settingsMenu:ezTowering"),
          checked: FD.ezTowering,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              ezTowering: DD
            })
          },
          circleInfoText: DD("settingsMenu:ezToweringInfo")
        }), (0, qD.jsx)(GJ.d, {
          label: DD("settingsMenu:crouchToggle"),
          checked: FD.crouchIsToggle,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              crouchIsToggle: DD
            })
          },
          circleInfoText: DD("settingsMenu:crouchToggleInfo")
        }), (0, qD.jsx)(GJ.d, {
          label: DD("settingsMenu:hideUiToggle"),
          checked: FD.hideUiIsToggle,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              hideUiIsToggle: DD
            })
          },
          circleInfoText: DD("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, pk.b)() && (0, qD.jsx)(GJ.f, {
          name: DD("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: FD.touchscreenSensitivity,
          onChange: DD => {
            UD.e.setClientEscMenuOptions({
              touchscreenSensitivity: DD
            })
          }
        }), !(0, YD.isMobile)() && (0, qD.jsx)(GJ.f, {
          name: DD("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: FD.mouseSensitivity,
          onChange: DD => {
            UD.e.setClientEscMenuOptions({
              mouseSensitivity: DD
            })
          }
        }), !(0, YD.isMobile)() && (0, qD.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, qD.jsx)("div", {
            className: "SliderText",
            children: DD("settingsMenu:keyBindings")
          }), dk.d.map((JD => (0, qD.jsx)(ck, {
            title: DD(JD.name.translationKey, JD.name.params),
            defaultOpen: dk.f.has(JD.id),
            children: JD.actions.map((DD => (0, qD.jsx)(Ck, {
              noaAction: DD,
              forceUpdate: tD,
              clashesWith: JD.clashesWith,
              showPadGlyph: eD
            }, DD)))
          }, JD.name.translationKey))), (0, qD.jsx)(xD.S, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, dk.C)(), tD()
            },
            children: DD("controls:resetBindings")
          })]
        })]
      })
    }

    function ck(DD) {
      let {
        title: JD,
        defaultOpen: FD,
        children: sD
      } = DD;
      const [UD, xD] = (0, kD.useState)(FD);
      return (0, qD.jsxs)("div", {
        className: LD()("ControlsSection", {
          Collapsed: !UD
        }),
        children: [(0, qD.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            xD(!UD)
          },
          children: [(0, qD.jsx)("div", {
            className: "ControlsSectionTitle",
            children: JD
          }), (0, qD.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), UD && (0, qD.jsx)("div", {
          className: "ControlsSectionRows",
          children: sD
        })]
      })
    }

    function Ck(DD) {
      let {
        noaAction: JD,
        forceUpdate: FD,
        clashesWith: sD,
        showPadGlyph: UD
      } = DD;
      const {
        t: dD
      } = (0, jD.I)(), uD = (0, jk.c)(JD), [pD, zD] = (0, kD.useState)(!1), [tD, eD] = (0, kD.useState)("controls:clickToEnterNewBinding"), [yD, hD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(null), BD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => {
        pD && BD.current && BD.current.focus()
      }), [pD]);
      const SD = dk.t[JD].filter((DD => uk.i[DD]));
      let fD = null;
      const nD = [],
        ID = sD.flatMap((DD => {
          var JD, FD;
          return null !== (JD = null === (FD = dk.d.find((JD => JD.id === DD))) || void 0 === FD ? void 0 : FD.actions) && void 0 !== JD ? JD : []
        }));
      for (const kD of ID) {
        if (kD === JD) continue;
        const DD = dk.t[kD];
        for (const JD of DD) SD.includes(JD) && nD.push(dD(dk.w[kD].translationKey, dk.w[kD].params))
      }
      nD.length > 0 && (fD = dD("controls:sharedBindingsWarning") + " ", fD += nD.join(", "));
      const cD = () => {
          zD(!1), hD(null), eD("controls:clickToEnterNewBinding"), GD(null)
        },
        CD = () => "BindingInput_" + JD;
      return (0, qD.jsxs)(lJ.e, {
        level: 3,
        surface: "panel",
        className: LD()("ControlRow", {
          WarningBorder: null !== fD
        }),
        children: [(0, qD.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, qD.jsxs)("div", {
            className: "ControlName",
            children: [dD(dk.w[JD].translationKey, dk.w[JD].params), UD && uD && (0, qD.jsx)(zk.e, {
              glyph: uD,
              className: "ControlPadGlyph"
            })]
          }), (0, qD.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, qD.jsxs)("div", {
              className: "ControlBindingsList",
              children: [SD.map((DD => (0, qD.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, qD.jsx)("div", {
                  children: (0, dk.k)(DD)
                }), (0, qD.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const kD = (0, dk.z)(JD, DD);
                    kD.isError() ? GD(kD.asError().message) : GD(null), FD()
                  },
                  children: "\xd7"
                })]
              }, DD))), !pD && (0, qD.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  zD(!0), GD(null)
                },
                children: (0, qD.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), pD && (0, qD.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, qD.jsxs)("div", {
                className: "InputContainer",
                children: [(0, qD.jsx)("div", {
                  className: "InputOverlay",
                  children: yD ? (0, dk.k)(yD) : (0, qD.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: dD(tD)
                  })
                }), (0, qD.jsx)("input", {
                  ref: BD,
                  id: CD(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: DD => {
                    if ("Escape" === DD.code) return cD(), DD.preventDefault(), void DD.stopPropagation();
                    const JD = DD.code;
                    uk.c.includes(JD) ? (GD(null), hD(JD)) : (GD("controls:keyIsReserved"), hD(null)), DD.preventDefault(), DD.stopPropagation()
                  },
                  onMouseDown: DD => {
                    const JD = "Mouse" + (DD.button + 1);
                    document.activeElement && document.activeElement.id === CD() ? uk.c.includes(JD) ? (GD(null), hD(JD)) : (GD("controls:keyIsReserved"), hD(null)) : eD("controls:enterNewBinding"), DD.stopPropagation()
                  },
                  onBlur: () => {
                    eD("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, qD.jsx)(xD.h, {
                onPointerDown: DD => {
                  DD.preventDefault()
                },
                onClick: () => {
                  (0, dk.b)(JD, yD), FD(), cD()
                },
                className: "ControlBindingAddButton",
                disabled: null === yD,
                children: dD("general:add")
              }), (0, qD.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  cD()
                },
                children: "\xd7"
              })]
            }), rD && (0, qD.jsx)("div", {
              className: "ControlBindingError",
              children: dD(rD)
            })]
          })]
        }), fD && (0, qD.jsx)("div", {
          className: "ControlRowWarning",
          children: fD
        })]
      })
    }
    FD(38583);
    var Zk = FD(38585),
      Vk = FD(38587),
      bk = FD(38599),
      Tk = FD(38608),
      ik = FD(38631),
      mk = FD(38636),
      Kk = FD(38652);
    let Ek = "sky";

    function Yk(DD) {
      let {
        showing: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)(), {
        isTouchScreen: sD,
        gameState: dD,
        clientEscMenuOptions: uD
      } = (0, UD.p)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), pD = (0, Kk.k)(), [zD, tD] = (0, kD.useState)(Ek), eD = DD => {
        Ek = DD, tD(DD)
      }, [yD, hD] = (0, kD.useState)(!1);
      return (0, kD.useEffect)((() => {
        JD || hD(!1)
      }), [JD]), (0, qD.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, qD.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, qD.jsx)(ik.d, {
            className: "CrosshairPreviewStage",
            settings: pD,
            touch: sD,
            backdrop: zD,
            label: FD("crosshairSettings:preview"),
            children: (0, qD.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, qD.jsx)(Tk.d, {
                backdrop: zD,
                onChange: eD
              }), (0, qD.jsxs)(xD.X, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  hD(!0)
                },
                children: [(0, qD.jsx)(SD.e, {
                  name: "expand"
                }), " ", FD("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, qD.jsx)("div", {
          className: "SettingBox",
          children: (0, qD.jsx)(Tk.h, {
            settings: pD,
            touch: sD,
            backdrop: zD,
            onChange: Kk.f
          })
        }), (0, qD.jsx)(mk.b, {
          settings: pD,
          onChange: Kk.f
        }), sD && (0, qD.jsx)(ek.b, {
          note: (0, Zk.d)(sD, uD.touchActionButtons) ? FD("crosshairSettings:touchNote") : void 0
        }), (0, qD.jsx)(Vk.c, {
          settings: pD,
          onChange: Kk.f
        }), yD && (0, qD.jsx)(bk.c, {
          settings: pD,
          touch: sD,
          backdrop: zD,
          onBackdrop: eD,
          inGame: "inGame" === dD,
          onChange: Kk.f,
          onClose: () => {
            hD(!1)
          }
        })]
      })
    }
    var Mk = FD(1819),
      Nk = FD(7757),
      ak = FD(38654),
      Rk = FD(1855),
      Hk = FD(2673);
    const gk = {
      account: {
        icon: "fa-solid fa-user",
        displayName: "homePage:account"
      },
      general: {
        icon: "fa-solid fa-gear",
        displayName: "settingsMenu:general"
      },
      audio: {
        icon: "fa-solid fa-volume",
        displayName: "settingsMenu:audio"
      },
      notifications: {
        icon: "fa-solid fa-bell",
        displayName: "notificationSettings:notifications"
      },
      graphics: {
        icon: "fa-solid fa-cube",
        displayName: "settingsMenu:graphics"
      },
      controls: {
        icon: FD(4909).e,
        displayName: "settingsMenu:controls"
      },
      crosshair: {
        icon: "fa-solid fa-crosshairs",
        displayName: "crosshairSettings:tab"
      },
      controller: {
        icon: "fa-solid fa-gamepad",
        displayName: "gamepadSettings:tab"
      },
      texturePack: {
        icon: "fa-solid fa-folder-image",
        displayName: "settingsMenu:texturePack"
      },
      Ct: {
        icon: "fa-solid fa-sparkle",
        displayName: "settingsMenu:shaderPack"
      },
      updateLog: {
        icon: "fa-solid fa-clock-rotate-left",
        displayName: "homePage:updateLog"
      },
      information: {
        icon: "fa-solid fa-circle-info",
        displayName: "homePage:info"
      },
      alternativeDomains: {
        icon: "fa-solid fa-globe",
        displayName: "settingsMenu:unblockedDomains"
      },
      replayViewer: {
        icon: "fa-solid fa-video",
        displayName: "Replay Mode"
      },
      developerTools: {
        icon: "fa-solid fa-terminal",
        displayName: "Developer Tools"
      },
      feedback: {
        icon: "fa-solid fa-bug",
        displayName: "feedback:entry"
      }
    };

    function vk() {
      return Promise.all([FD.e(107), FD.e(182), FD.e(181), FD.e(137), FD.e(361)]).then((() => FD(45796))).then((DD => ({
        default: DD.LegacyShaderPackCategory
      })), (DD => (console.error("Failed to load the shader pack settings", DD), {
        default: Pk
      })))
    }

    function Pk() {
      const {
        t: DD
      } = (0, jD.I)();
      return (0, qD.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: DD("shaderPack:tabLoadFailed")
      })
    }
    var lk = FD(861);
    const Ok = /party\s*voice/i;
    let Qk = !1;

    function Xk(DD) {
      return Object.keys(DD).some((DD => DD.startsWith("__reactFiber$")))
    }
    const wk = ".LegacyMenuSideBarBody, .MenuSideBarSection";

    function Wk(DD) {
      var JD;
      return (null !== (JD = DD.textContent) && void 0 !== JD ? JD : "").replace(/\s+/g, " ").trim()
    }

    function Ak(DD) {
      for (const JD of function(DD) {
          const JD = new Set;
          for (const FD of DD.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) JD.add(FD);
          for (const FD of [DD, ...DD.querySelectorAll(wk)])
            for (const DD of FD.children) JD.add(DD);
          return [...JD]
        }(DD))
        if (!Xk(JD) || !JD.matches(wk) && Ok.test(Wk(JD))) return JD;
      return null
    }

    function Ds(DD) {
      return DD.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Fs = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function ks(DD) {
      const JD = document.createTreeWalker(DD, NodeFilter.SHOW_TEXT, {
        acceptNode: DD => {
          var JD, FD;
          return Fs.has(null !== (JD = null === (FD = DD.parentElement) || void 0 === FD ? void 0 : FD.tagName.toUpperCase()) && void 0 !== JD ? JD : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let UD = JD.nextNode(); null !== UD; UD = JD.nextNode()) {
        var FD;
        const DD = (null !== (FD = UD.textContent) && void 0 !== FD ? FD : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== DD) {
          var kD, sD;
          return (null !== (kD = null === (sD = DD.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === sD ? void 0 : sD[0]) && void 0 !== kD ? kD : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function ss(DD, JD) {
      const FD = Ds(JD).slice(0, 40) || "blank";
      return `${(Ds(DD.toLowerCase())||"none").slice(0,Math.max(23,lk.eb-1-FD.length))}:${FD}`.slice(0, lk.eb)
    }
    var Us = FD(38253),
      xs = (FD(38671), FD(38249)),
      ds = FD(2114),
      us = FD(4850),
      ps = FD(38678),
      zs = FD(38681),
      ts = FD(38683),
      es = FD(38685);

    function ys(DD, JD, FD) {
      return DD.attachmentsRefused && JD > 0 ? "feedback:sentWithoutAttachments" : DD.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : zs.m[FD]
    }

    function hs(DD) {
      let {
        shown: JD,
        onSent: FD
      } = DD;
      const {
        t: sD
      } = (0, jD.I)(), {
        gameState: dD
      } = (0, UD.p)(["gameState"]), uD = (0, xs.r)(), [pD] = (0, kD.useState)(ps.f), {
        opened: zD
      } = pD, [tD, eD] = (0, kD.useState)(zD.kind), [yD, hD] = (0, kD.useState)(zD.categories), [rD, GD] = (0, kD.useState)(zD.severities), [BD, LD] = (0, kD.useState)(zD.text), [SD, fD] = (0, kD.useState)(zD.game), [nD, ID] = (0, kD.useState)([]), [cD, CD] = (0, kD.useState)(!1), [ZD, VD] = (0, kD.useState)(null), [bD, TD] = (0, kD.useState)(0), iD = (0, kD.useRef)(!0), mD = (0, kD.useRef)(JD);
      mD.current = JD;
      const KD = (0, kD.useRef)(!1),
        ED = (0, kD.useRef)(zD);
      ED.current = {
        kind: tD,
        categories: yD,
        severities: rD,
        text: BD,
        game: SD
      }, (0, kD.useEffect)((() => () => {
        iD.current = !1, KD.current || (0, ps.j)(ED.current, pD)
      }), [pD]);
      const YD = "bug" === tD,
        MD = yD[tD],
        ND = rD[tD],
        aD = BD.trim(),
        RD = aD.length >= uD.minTextLength,
        HD = null !== MD && RD && !cD,
        oD = "inGame" !== dD,
        gD = (0, ts.e)(),
        vD = (0, zs.k)(uD),
        PD = async () => {
          if (null === MD || !HD) return;
          CD(!0), VD(null);
          const DD = SD.trim(),
            JD = {
              kind: tD,
              category: MD,
              ...null === ND ? {} : {
                severity: ND
              },
              text: aD,
              files: nD,
              ...oD && "" !== DD ? {
                game: DD
              } : {}
            },
            kD = ED.current;
          let sD;
          KD.current = !0, (0, ps.m)(kD, pD.owner);
          try {
            sD = await (0, xs.z)(JD)
          } catch (xD) {
            console.warn("The feedback form's report threw", xD), sD = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === sD.ok) return (0, ps.b)(kD), ds.h.showMessage({
            translationKey: ys(sD, nD.length, tD)
          }), void FD();
          if (!iD.current || !mD.current) {
            const DD = "disabled" === sD.reason ? "feedback:disabled" : (0, ps.e)(kD) ? "feedback:failedKept" : "feedback:failed";
            ds.h.showMessage({
              translationKey: DD
            })
          }
          if (!iD.current) return;
          const UD = function(DD, JD) {
            switch (DD.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, zs.l)(DD.refusal, JD);
              default:
                return "feedback:failed"
            }
          }(sD, uD);
          KD.current = !1, CD(!1), VD(UD)
        }, lD = YD ? xs.i.map((DD => ({
          value: DD,
          label: sD(zs.d[DD])
        }))) : xs.l.map((DD => ({
          value: DD,
          label: sD(zs.g[DD])
        })));
      return (0, qD.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, qD.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: cD,
          children: (0, qD.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, qD.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, qD.jsx)(us.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: sD("feedback:title"),
                options: xs.p.map((DD => ({
                  value: DD,
                  label: sD(zs.j[DD])
                }))),
                value: tD,
                onChange: eD
              })
            }), (0, qD.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, qD.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: sD("feedback:type")
              }), (0, qD.jsx)(fF.e, {
                options: lD,
                value: null !== MD && void 0 !== MD ? MD : "",
                placeholder: sD("feedback:chooseType"),
                disabled: cD,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: DD => {
                  if (YD && "social" === DD.value) return TD(bD + 1), void(0, es.b)(dD);
                  hD(YD ? {
                    ...yD,
                    bug: DD.value
                  } : {
                    ...yD,
                    feedback: DD.value
                  })
                }
              }, `${tD}-${bD}`)]
            }), (0, qD.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, qD.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: sD(zs.r[tD])
              }), (0, qD.jsx)(us.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: sD(zs.r[tD]),
                options: xs.u.map((DD => ({
                  value: DD,
                  label: sD(zs.q[tD][DD])
                }))),
                value: ND,
                onChange: DD => {
                  GD({
                    ...rD,
                    [tD]: DD
                  })
                }
              })]
            }), oD && (0, qD.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, qD.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: sD("general:game")
              }), (0, qD.jsx)(hJ.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: zD.game,
                placeholderText: sD("feedback:gamePlaceholder"),
                ariaLabel: sD("feedback:gamePlaceholder"),
                onValueChange: fD
              })]
            }), (0, qD.jsx)(hJ.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: uD.maxTextLength,
              defaultValue: zD.text,
              placeholderText: sD(zs.e[tD]),
              ariaLabel: sD(zs.e[tD]),
              onValueChange: LD
            }), (0, qD.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, qD.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!RD && sD("feedback:tooShort", vD), RD && null === MD && sD("feedback:chooseTypeToSend")]
              }), (0, qD.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${BD.length} / ${uD.maxTextLength}`
              })]
            }), gD && (0, qD.jsx)(ts.b, {
              files: nD,
              onChange: ID,
              limits: uD,
              disabled: cD
            }), YD && (0, qD.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: sD("feedback:playerReportNote")
            })]
          })
        }), null !== ZD && (0, qD.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: sD(ZD, vD)
        }), (0, qD.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, qD.jsx)(xD.h, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              PD()
            },
            disabled: !HD,
            loading: cD,
            children: sD("feedback:send")
          })
        })]
      })
    }

    function rs(DD) {
      let {
        showing: JD
      } = DD;
      const [FD, sD] = (0, kD.useState)(0);
      return (0, kD.useEffect)((() => {
        JD && (0, Us.b)()
      }), [JD]), (0, qD.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, qD.jsx)(hs, {
          shown: JD,
          onSent: () => {
            sD((DD => DD + 1))
          }
        }, FD)
      })
    }
    var Gs = FD(38246);
    const Bs = (0, kD.lazy)((() => FD.e(354).then((() => FD(44722))).then((DD => ({
        default: DD.BloxdInformation
      }))))),
      Ls = (0, kD.lazy)(vk);

    function Ss(DD) {
      return DD ? "general" : "account"
    }
    const fs = new Map,
      ns = (0, kD.memo)((function(DD) {
        let {
          show: JD,
          setBeforeResumeCallback: FD
        } = DD;
        (0, jJ.b)();
        const {
          gameState: sD,
          openSettingsCategory: dD
        } = (0, UD.p)(["gameState", "openSettingsCategory"]), {
          userContext: uD
        } = (0, MD.b)(), {
          t: pD
        } = (0, jD.I)(), zD = (0, uJ.d)(), eD = (0, Gs.c)(), yD = (0, zJ.n)("minChunkAddDist"), rD = "inGame" === sD, [GD, BD] = (0, kD.useState)(Ss(rD)), [LD, fD] = (0, kD.useState)(null), [nD, ID] = (0, kD.useState)([]), cD = (0, kD.useRef)(function() {
          const DD = new Date,
            JD = 6 * (DD.getMonth() + DD.getDate()) % hD.w.length;
          return [...hD.w, ...hD.w].slice(JD, JD + 6)
        }()), CD = (0, kD.useRef)(null), ZD = (0, kD.useRef)(null), VD = (0, Rk.i)(Mk.j, (0, Mk.b)()), bD = Object.keys(gk).filter((DD => {
          switch (DD) {
            case "replayViewer":
              return rD;
            case "developerTools":
              return (0, pJ.i)(uD);
            case "texturePack":
              return YD.featureFlags.settings.canChangeTexturePack;
            case "Ct":
              return YD.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return YD.featureFlags.useSocialFeatures || null !== uD.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== tD.siteUsed;
            case "controller":
              return YD.featureFlags.useControllerSupport && (VD || "controller" === GD);
            case "feedback":
              return eD;
            default:
              return !0
          }
        }));
        (0, Rk.f)("toggleFullCoordinateOverlay", (() => {
          const DD = (0, WF.g)("showCoordinates") && (0, WF.g)("showChunkCoordinates") && (0, WF.g)("showFPS");
          (0, WF.q)("showCoordinates", !DD), (0, WF.q)("showChunkCoordinates", !DD), (0, WF.q)("showFPS", !DD), zD()
        })), (0, Rk.f)("updatedChunkLoadDist", (() => {
          zD()
        })), (0, kD.useEffect)((() => {
          if (fD(null), null === UD.e.get("openSettingsCategory")) {
            const DD = (0, TD.j)() ? fs.get(rD) : void 0;
            BD(DD && bD.includes(DD) ? DD : Ss(rD))
          }
        }), [JD]), (0, kD.useEffect)((() => {
          if (JD && ZD.current) return function(DD) {
            if (Qk) return () => {};
            let JD = null,
              FD = null;
            const kD = () => {
                var DD;
                null !== FD && (clearTimeout(FD), FD = null), null === (DD = JD) || void 0 === DD || DD.disconnect(), JD = null
              },
              sD = () => {
                const JD = Ak(DD);
                null !== JD && (Qk = !0, kD(), (0, PD.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: ss(window.location.hostname, ks(JD))
                }))
              };
            return FD = setTimeout((() => {
              FD = null, sD(), Qk || (JD = new MutationObserver(sD), JD.observe(DD, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), kD
          }(ZD.current)
        }), [JD]), (0, kD.useEffect)((() => {
          null !== dD && (BD(dD), fs.set(rD, dD), UD.e.set({
            openSettingsCategory: null
          }))
        }), [dD, rD]), (0, kD.useLayoutEffect)((() => {
          CD.current && (CD.current.scrollTop = 0)
        }), [GD, JD]), (0, kD.useEffect)((() => {
          "updateLog" === GD && (0, yJ.b)().then(ID)
        }), [GD]), (0, kD.useEffect)((() => {
          if ((0, OF.B)(yD)) return;
          const [DD, JD] = (0, xk.e)(), [FD, kD] = (0, HF.b)(yD), sD = (0, Hk.h)(yD[0], DD, FD), UD = (0, Hk.h)(yD[1], JD, kD);
          tJ.gameBridge.send("setChunkAddDistance", {
            horizontal: sD,
            vertical: UD
          })
        }), [yD]);
        const iD = (0, kD.useCallback)((async () => {
          LD && (await LD(), fD(null))
        }), [LD]);

        function mD() {
          kJ.d.close()
        }
        return (0, kD.useEffect)((() => {
          FD((() => iD))
        }), [iD, FD]), (0, qD.jsxs)("div", {
          className: "LegacySettingsMenu Menu",
          style: JD ? {} : {
            display: "none"
          },
          children: [(0, qD.jsx)(dJ, {
            columnRef: ZD,
            shown: JD,
            items: bD.map((DD => {
              const JD = gk[DD].icon;
              return {
                id: DD,
                faIcon: "string" === typeof JD ? JD : void 0,
                iconElement: "string" === typeof JD ? void 0 : (0, qD.jsx)(JD, {}),
                title: pD(gk[DD].displayName),
                redDot: !1
              }
            })),
            selectedItemId: GD,
            onClick: DD => {
              !async function(DD) {
                await iD(), BD(DD), fs.set(rD, DD)
              }(DD)
            }
          }), (0, qD.jsxs)("div", {
            ref: CD,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === GD && (0, qD.jsx)(BF, {
              showing: JD,
              inGame: rD
            }), "general" === GD && (0, qD.jsx)(bF, {
              inGame: rD
            }), "audio" === GD && (0, qD.jsx)(TF, {}), "notifications" === GD && (0, qD.jsx)(RF, {}), "graphics" === GD && (0, qD.jsx)(Uk, {
              minChunkAddDist: null !== yD && void 0 !== yD ? yD : [2, 2],
              getValue: WF.g,
              onChange: WF.q,
              setApplySettingsCallback: fD
            }), "controls" === GD && (0, qD.jsx)(Ik, {}), "crosshair" === GD && (0, qD.jsx)(Yk, {
              showing: JD
            }), "controller" === GD && YD.featureFlags.useControllerSupport && (0, qD.jsx)(tk.d, {}), YD.featureFlags.settings.canChangeTexturePack && "texturePack" === GD && (0, qD.jsx)(Nk.d, {}), YD.featureFlags.settings.canUseShaderPacks && "Ct" === GD && (0, qD.jsx)(kD.Suspense, {
              fallback: null,
              children: (0, qD.jsx)(Ls, {
                setApplySettingsCallback: fD
              })
            }), "updateLog" === GD && (0, qD.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, qD.jsx)("div", {
                className: "UpdateLogsContainer",
                children: nD.map(((DD, JD) => (0, qD.jsx)(eJ.b, {
                  updateLog: DD,
                  index: JD,
                  close: mD
                }, JD)))
              })
            }), "information" === GD && (0, qD.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, qD.jsx)(kD.Suspense, {
                fallback: null,
                children: (0, qD.jsx)(Bs, {})
              })
            }), "alternativeDomains" === GD && (0, qD.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, qD.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: pD("settingsMenu:unblockedDomainsDescription")
              }), (0, qD.jsx)("div", {
                className: "AlternativeDomainsList",
                children: cD.current.map((DD => (0, qD.jsxs)(xD.h, {
                  onClick: () => {
                    window.open(`https://${DD}`)
                  },
                  children: [(0, qD.jsx)(SD.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", DD]
                }, DD)))
              })]
            }), "replayViewer" === GD && (0, qD.jsx)(ak.b, {}), "developerTools" === GD && (0, qD.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, qD.jsx)(SJ, {
                setApplySettingsCallback: fD
              })
            }), "feedback" === GD && (0, qD.jsx)(rs, {
              showing: JD
            }), null !== LD && (0, qD.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, qD.jsx)(xD.h, {
                className: "SettingsMenuRightFooterButton",
                onClick: iD,
                children: pD("general:apply")
              })
            })]
          })]
        })
      }));
    var qs = FD(4688),
      Is = FD(2420);
    const cs = (0, kD.lazy)((() => (0, qs.c)((DD => DD.loadCharacterCustomisationUI()), (DD => DD.CharacterCustomisationUI))));

    function Cs(DD) {
      var JD, FD, sD;
      let {
        show: UD
      } = DD;
      const {
        userContext: xD
      } = (0, MD.b)(), dD = (0, KD.usePurchasesAllowed)(), uD = (0, kD.useRef)(null);
      var pD, zD;
      xD !== nJ.NULL_USER_CONTEXT && (null === (JD = uD.current) || void 0 === JD ? void 0 : JD.whamm) !== xD.whamm && (uD.current = {
        whamm: xD.whamm,
        mountKey: (null !== (pD = null === (zD = uD.current) || void 0 === zD ? void 0 : zD.mountKey) && void 0 !== pD ? pD : -1) + 1
      });
      const [jD, tD] = (0, kD.useState)("characters"), [eD, yD] = (0, kD.useState)({
        tab: "characters",
        seq: 0
      }), rD = DD => {
        yD((JD => ({
          tab: DD,
          seq: JD.seq + 1
        })))
      };
      (0, Rk.f)("openCustomisationTab", rD);
      const GD = null !== (0, FJ.f)(),
        BD = xD.getOwnedCosmeticPacks(),
        LD = hD.Xb.filter((DD => "pet" === DD || "aura" === DD || "hands" === DD || "walk" === DD ? GD || (0, Is.p)(DD).some((JD => JD !== `${DD}_none` && (0, Is.F)(DD, JD, BD))) : "cape" !== DD && "nameColour" !== DD || ((0, KJ.b)(xD.getPlayerRanks()) || dD || "cape" === DD && (0, Is.p)(DD).some((JD => !(0, Is.u)(DD, JD) && (0, Is.F)(DD, JD, BD)))))).join(),
        SD = (0, kD.useMemo)((() => LD.split(",")), [LD]);
      if (!UD) return null;
      const fD = SD.map((DD => ({
        id: DD,
        faIcon: hD.D[DD],
        title: hD.E[DD],
        redDot: !1
      })));
      return (0, qD.jsxs)("div", {
        className: "Menu LegacyCharCustomisation",
        children: [(0, qD.jsx)(dJ, {
          items: fD,
          selectedItemId: jD,
          onClick: DD => {
            rD(DD)
          }
        }), (0, qD.jsx)("div", {
          className: "MenuBody",
          children: (0, qD.jsx)(kD.Suspense, {
            fallback: (0, qD.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, qD.jsx)(rJ.c, {})
            }),
            children: (0, qD.jsx)(cs, {
              sections: SD,
              jump: eD,
              onSectionShown: tD
            }, null !== (FD = null === (sD = uD.current) || void 0 === sD ? void 0 : sD.mountKey) && void 0 !== FD ? FD : 0)
          })
        })]
      })
    }
    var Zs = FD(38795),
      Vs = FD(4168);
    const bs = (0, kD.lazy)((() => Promise.resolve().then((() => FD(6969))).then((DD => DD.inGameUiLoaded().then((() => FD.e(148).then((() => FD(45798))).then((DD => ({
        default: DD.LegacyLobbyLeaderboard
      }))))))))),
      Ts = (0, kD.lazy)((() => Promise.all([FD.e(324), FD.e(356), FD.e(362)]).then((() => FD(45800))).then((DD => ({
        default: DD.LegacyLobbyManageView
      })))));

    function is(DD) {
      let {
        show: JD
      } = DD;
      return JD ? (0, qD.jsx)(ms, {}) : null
    }

    function ms() {
      const DD = (0, Vs.e)();
      return (0, qD.jsxs)(qD.Fragment, {
        children: [(0, qD.jsx)(Zs.b, {}), (0, qD.jsxs)(kD.Suspense, {
          fallback: (0, qD.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, qD.jsx)(rJ.c, {})
          }),
          children: [DD && (0, qD.jsx)(Ts, {
            leaderboard: (0, qD.jsx)(bs, {})
          }), !DD && (0, qD.jsx)(bs, {})]
        })]
      })
    }
    FD(4498), FD(38823);
    var Ks = FD(1978),
      Es = FD(4090),
      Ys = FD(4514),
      Ms = FD(4527),
      Ns = FD(2326),
      as = FD(1870),
      Rs = FD(4655),
      Hs = FD(4518),
      os = FD(4859),
      gs = FD(2445),
      vs = FD(5028),
      Ps = FD(2441),
      ls = FD(38832),
      Os = FD(2349),
      Qs = FD(5014),
      Xs = FD(5045),
      ws = FD(4996),
      Ws = FD(38835),
      As = FD(38885),
      DU = FD(4668),
      JU = FD(38887),
      FU = FD(38898),
      kU = FD(5060),
      sU = FD(4444),
      UU = FD(38907),
      xU = FD(38931);
    const dU = {
        kind: "board"
      },
      uU = {
        display: "none"
      };
    let pU = !1;
    (0, ZD.s)(Ms.prefetchBillingOfferings);
    const zU = (0, kD.memo)((function(DD) {
      var JD;
      let {
        show: FD
      } = DD;
      const {
        t: sD
      } = (0, jD.I)(), {
        userContext: xD
      } = (0, MD.b)(), dD = (0, KD.usePurchasesAllowed)(), uD = xD !== nJ.NULL_USER_CONTEXT, pD = (0, vs.o)(xD, FD), [zD, tD] = (0, jJ.b)(), {
        page: eD,
        urlMode: yD,
        goTo: hD
      } = (0, Ps.f)(), rD = function(DD) {
        return "superRank" === DD.kind ? "superRank" : "pack" === DD.kind ? DD.pack : null
      }(eD), {
        gameState: GD
      } = (0, UD.p)(["gameState"]), BD = null !== (0, sJ.y)((0, kJ.h)()), SD = "landingPage" === GD;
      (0, ls.c)(FD && BD && SD, "pack" === eD.kind), (0, HJ.k)(FD), (0, FU.c)(FD);
      const fD = (0, kU.n)();
      (0, kD.useEffect)((() => {
        BD && (0, Ms.prefetchBillingOfferings)()
      }), [BD]), (0, kD.useEffect)((() => {
        BD && !FD && SD && (0, Os.H)()
      }), [BD, FD, SD]);
      const [nD, ID] = (0, kD.useState)(0), [cD, CD] = (0, kD.useState)(null), [VD, bD] = (0, kD.useState)(null), [TD, iD] = (0, kD.useState)(null), [mD, ED] = (0, kD.useState)(null), [YD, ND] = (0, kD.useState)(0), aD = (0, kD.useRef)(null), RD = (0, kD.useRef)(null), [HD, oD] = (0, kD.useState)(!1), gD = (0, kD.useRef)(null), vD = (0, kD.useRef)(null), lD = (0, kD.useRef)(null), OD = (0, kD.useRef)(!1), QD = (0, ZD.C)(), XD = (0, kD.useRef)(0);

      function wD() {
        ID((DD => DD + 1))
      }(0, kD.useEffect)((() => {
        if (FD) {
          if (pU = !0, (0, ZD.k)(), QD && QD.seq !== XD.current) {
            var DD;
            XD.current = QD.seq, "loginResume" !== QD.source && (0, ZD.w)();
            const JD = (0, ZD.d)(QD);
            yD || hD(JD), ED(null !== (DD = QD.highlight) && void 0 !== DD ? DD : null);
            const FD = "newPlayerDeal" === QD.source || "loginResume" === QD.source && void 0 !== QD.highlight && (0, sU.g)(xD).includes(QD.highlight);
            ND((DD => FD ? DD + 1 : 0)), bD(null), "gift" === QD.mode && QD.giftRecipientName ? pD.choose(QD.giftRecipientName, "prefilled") : pD.clear(), "gift" !== QD.mode || QD.giftRecipientName || wD()
          }
        } else ND(0)
      }), [FD, QD]), (0, ZD.A)(FD, QD, (DD => {
        (0, PD.reportAnalyticsClick)({
          id: "store.open",
          value: DD
        })
      }));
      const WD = (0, sU.Q)(),
        AD = null !== mD && null === WD && null === (0, sU.h)((0, sU.e)(xD)) && (0, sU.g)(xD).includes(mD);
      (0, kD.useEffect)((() => {
        if (!mD) return;
        const DD = setTimeout((() => {
          ED(null)
        }), AD ? 15e3 : 4e3);
        return () => {
          clearTimeout(DD)
        }
      }), [mD, AD]), (0, kD.useLayoutEffect)((() => {
        if (!FD) return vD.current = null, void(lD.current = null);
        var DD, JD;
        if (rD) return vD.current = rD, void(null === (DD = RD.current) || void 0 === DD || null === (JD = DD.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === JD || JD.focus());
        const kD = aD.current;
        if (kD && vD.current) {
          const DD = lD.current;
          null !== DD && (kD.scrollTop = DD);
          const JD = kD.querySelector(`[data-store-item="${vD.current}"]`);
          if (JD) {
            const FD = JD.getBoundingClientRect(),
              sD = kD.getBoundingClientRect();
            JD.focus({
              preventScroll: null !== DD && FD.bottom > sD.top && FD.top < sD.bottom
            })
          }
          vD.current = null
        }
      }), [rD, FD]), (0, kD.useEffect)((() => {
        bD(null)
      }), [pD.query, rD]), (0, kD.useEffect)((() => {
        if (!TD) return;
        const DD = setTimeout((() => {
          iD(null)
        }), 8e3);
        return () => {
          clearTimeout(DD)
        }
      }), [TD]);
      const DJ = xD.superRankInfo,
        JJ = xD.getOwnedCosmeticPacks(),
        FJ = (0, gs.n)(pD.query),
        UJ = (0, gs.f)({
          mode: FJ,
          playerKnown: uD,
          superRankInfo: DJ,
          soldTierId: (0, EJ.s)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: JJ,
          packs: Ks.t,
          recipient: pD.recipient
        }),
        xJ = xD.isLoggedIn();
      (0, kD.useEffect)((() => {
        if (!xJ || !FD) return;
        const DD = (0, sU.g)(xD),
          JD = (0, ZD.w)((JD => !0 !== JD.newPlayerDeal && !DD.includes(JD.item))),
          kD = JD && (0, gs.l)(JD, Ks.t);
        JD && kD && ((0, PD.reportAnalyticsClick)({
          id: "store.login_resume",
          value: JD.item
        }), (0, ZD.m)(kD))
      }), [xJ, FD]);
      const dJ = FD && "gift" === FJ,
        uJ = (0, kD.useRef)(dJ);
      uJ.current = dJ;
      const pJ = "none" !== pD.recipient.status,
        zJ = (0, kD.useRef)(!1);
      (0, kD.useEffect)((() => {
        dJ ? pJ && !zJ.current && (zJ.current = !0, (0, xU.c)((() => uJ.current))) : zJ.current = !1
      }), [dJ, pJ]);
      const tJ = (0, gs.p)({
        superRankDaysLeft: UJ.superRankDaysLeft,
        openedThisSession: pU || FD,
        seenNewItems: (0, ZD.j)()
      });
      (0, kD.useEffect)((() => {
        (0, ZD.v)(tJ)
      }), [tJ]);
      const eJ = "self" === FJ,
        yJ = (0, JU.c)(FD, FD && eJ && "board" === eD.kind);
      if (!FD || !dD) return HD && oD(!1), null;
      const hJ = tD > zD && zD <= 700,
        rJ = !hJ && tD <= 420,
        GJ = "gift" === FJ ? (0, gs.j)(pD.recipient) : null,
        BJ = null !== cD,
        LJ = "gift" === FJ ? {
          name: GJ,
          cosmetics: pD.recipientCosmetics,
          gift: !0
        } : {
          name: uD && xD.getPlayerName() || null,
          cosmetics: xD.getPlayerCosmetics(),
          gift: !1
        };

      function SJ(DD, JD) {
        (0, PD.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${JD?"gift":"self"}:${DD}`
        }), JD && (pD.recordGift(JD.name, DD), fJ(JD))
      }

      function fJ(DD) {
        (0, vs.l)({
          name: DD.name,
          cosmetics: DD.cosmetics
        }), hD(dU), iD((JD => {
          var FD;
          return {
            name: DD.name,
            seq: (null !== (FD = null === JD || void 0 === JD ? void 0 : JD.seq) && void 0 !== FD ? FD : 0) + 1
          }
        }))
      }
      async function qJ(DD) {
        var JD, FD;
        if (OD.current) return;
        bD(null), ED(null);
        const kD = "gift" === FJ ? {
          name: (0, gs.j)(pD.recipient),
          cosmetics: pD.recipientCosmetics
        } : null;
        if (kD && !kD.name) return void wD();
        const sD = "superRank" === DD ? (0, EJ.s)(Date.now()).id : (0, Es.c)(DD),
          UD = (0, ZD.h)();
        OD.current = !0;
        const xD = await (0, Hs.i)(sD, null !== (JD = null === kD || void 0 === kD ? void 0 : kD.name) && void 0 !== JD ? JD : null, cJ.e, UD);
        if (OD.current = !1, !xD) return;
        CD(DD);
        const dD = await Ns.premiumCurrencyWalletStore.purchase(sD, null !== (FD = null === kD || void 0 === kD ? void 0 : kD.name) && void 0 !== FD ? FD : null, xD, UD);
        if (CD(null), dD) return dD === Ys.f.rankTierNotSold && (0, HJ.c)(sD), void bD(dD);
        SJ(DD, kD), kD ? (0, os.f)(xD) : (0, DU.b)(sD)
      }
      const IJ = LD()("Store LegacyStore", {
        StoreGift: "gift" === FJ,
        StorePortrait: hJ,
        StoreCompact: rJ
      });
      let CJ = null;
      if ("pack" === eD.kind) {
        const DD = eD.pack,
          JD = UJ.packs.find((JD => JD.pack === DD)),
          FD = "error" === pD.recipient.status ? pD.recipient.error : null,
          kD = null !== VD && void 0 !== VD ? VD : FD;
        CJ = (0, qD.jsx)("div", {
          ref: RD,
          className: "CosmeticShopContainer LegacyCosmeticShopContainer",
          children: (0, qD.jsx)(Rs.b, {
            pack: DD,
            onBack: () => {
              hD(dU)
            },
            onPurchased: () => {
              SJ(DD, null)
            },
            giftCta: JD && (0, qD.jsx)(ws.l, {
              state: "gift" === FJ ? JD.state : "needsRecipient",
              item: DD,
              price: (ZJ = DD, "superRank" === ZJ ? (0, EJ.s)(Date.now()).price : (0, Es.e)(ZJ)),
              busy: BJ,
              onAct: () => {
                qJ(DD)
              },
              onNeedRecipient: () => {
                gD.current ? gD.current.focus() : (hD(dU), wD())
              },
              highlight: mD === DD
            }),
            giftNote: kD && sD(kD),
            recipientInput: (0, qD.jsx)(Xs.e, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: sD("socialBar:enterPlayerName"),
              giftRecipient: pD,
              inputRef: gD,
              text: pD.query
            }),
            onBuyForYourself: pD.clear,
            ownedPacks: JJ,
            startAsGift: "gift" === FJ,
            highlightCta: mD === DD
          }, DD)
        })
      }
      var ZJ;
      "superRank" === eD.kind && null !== UJ.superRank && (CJ = (0, qD.jsx)("div", {
        ref: RD,
        className: LD()(IJ, "StoreDetailView"),
        children: (0, qD.jsx)(As.e, {
          state: UJ.superRank.state,
          daysLeft: UJ.superRankDaysLeft,
          wearer: LJ,
          mode: FJ,
          giftName: GJ,
          busy: BJ,
          highlight: "superRank" === mD,
          purchaseError: VD,
          onBack: () => {
            hD(dU)
          },
          onChooseRecipient: () => {
            hD(dU), wD()
          },
          onAct: () => {
            qJ("superRank")
          }
        })
      }));
      const VJ = null === CJ;
      return VJ && !HD && oD(!0), VJ || HD ? (0, qD.jsxs)(qD.Fragment, {
        children: [CJ, (0, qD.jsxs)("div", {
          ref: aD,
          className: IJ,
          style: VJ ? void 0 : uU,
          onScroll: DD => {
            VJ && (lD.current = DD.currentTarget.scrollTop)
          },
          children: [(0, qD.jsx)("div", {
            className: "StoreTopRow",
            children: (0, qD.jsx)(Qs.e, {
              selfName: uD ? xD.getPlayerName() : "",
              giftRecipient: pD,
              suggestionsVersion: null !== (JD = null === TD || void 0 === TD ? void 0 : TD.seq) && void 0 !== JD ? JD : 0,
              pulseSignal: VJ ? nD : 0,
              disabled: BJ || !uD,
              self: fD ? "menu" : "radio",
              onAskForName: wD
            })
          }), TD && (0, qD.jsxs)(lJ.e, {
            level: 3,
            className: "StoreNotice StoreNoticeGiftSent",
            onClick: () => {
              iD(null)
            },
            children: [(0, qD.jsx)(as.c, {
              showSignal: TD.seq
            }), gs.e, " ", sD("store:giftSent", {
              name: TD.name
            })]
          }, TD.seq), !TD && VD && (0, qD.jsx)("div", {
            className: "StoreNotice StoreNoticeError",
            children: sD(VD)
          }), eJ && yJ.claimFailed, (0, qD.jsx)(Ws.c, {
            layout: UJ,
            hidden: !VJ,
            mountAtOnce: null !== vD.current,
            bundleGift: "gift" === FJ ? {
              recipientName: GJ,
              lookingUp: "pending" === pD.recipient.status,
              busy: BJ,
              onNeedRecipient: wD,
              onSent: DD => {
                (0, PD.reportAnalyticsClick)({
                  id: "store.purchase_done",
                  value: "gift:superGems"
                }), fJ({
                  name: DD,
                  cosmetics: pD.recipientCosmetics
                })
              }
            } : null,
            superRankTotalDays: (0, gs.q)(DJ),
            busy: BJ,
            highlightItem: mD,
            onOpen: function(DD) {
              (0, PD.reportAnalyticsClick)({
                id: "store.item_open",
                value: DD
              }), hD((0, ZD.e)(DD))
            },
            onAct: qJ,
            onNeedRecipient: wD,
            dailyDropTile: eJ && yJ.tile,
            rankWearer: LJ,
            portrait: hJ,
            dealBanner: "self" === FJ && null !== WD && (0, qD.jsx)(UU.e, {
              view: WD,
              highlight: mD,
              scrollSignal: YD,
              onScrolledIntoView: () => {
                ND(0)
              }
            })
          }), yJ.reveal]
        })]
      }) : CJ
    }));
    var jU = FD(38891);

    function tU(DD) {
      let {
        show: JD
      } = DD;
      const FD = (0, JU.c)(JD, JD);
      return (0, ZD.A)(JD && FD.shown, (0, ZD.C)(), (DD => {
        (0, wD.t)("daily_drop.store_only_open", DD)
      })), JD && FD.shown ? (0, qD.jsxs)("div", {
        className: "Store LegacyStore StoreDailyDropOnly",
        children: [FD.claimFailed, FD.tile && (0, qD.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [FD.tile, (0, qD.jsx)(jU.e, {})]
        }), FD.reveal]
      }) : null
    }
    var eU = FD(2100),
      yU = FD(1761),
      hU = FD(5184),
      rU = FD(5331),
      GU = FD(5189),
      BU = FD(5361),
      LU = FD(5340),
      SU = FD(5385),
      fU = FD(5213),
      nU = FD(5333),
      qU = FD(5439);

    function IU() {
      const {
        t: DD
      } = (0, jD.I)(), {
        state: JD
      } = (0, fU.l)(), FD = (0, SU.l)("loaded" === JD.status ? JD.recentPlayers : []), kD = (0, SU.p)(), sD = "loaded" === JD.status && 0 === FD.length;
      return (0, qD.jsxs)(qU.d, {
        className: LD()("SocialMenuBox SocialMenuRecentPlayers", {
          SocialMenuBoxEmpty: sD
        }),
        children: [(0, qD.jsx)(LU.e, {
          label: DD("recentPlayers:title"),
          meta: "loaded" === JD.status ? FD.length : void 0
        }), "loading" === JD.status && (0, qD.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, qD.jsx)(rJ.c, {})
        }), "error" === JD.status && (0, qD.jsx)("div", {
          className: "SocialMenuEmpty",
          children: DD("recentPlayers:loadFailed")
        }), sD && (0, qD.jsx)("div", {
          className: "SocialMenuEmpty",
          children: DD("recentPlayers:empty")
        }), FD.length > 0 && (0, qD.jsx)("div", {
          className: "PlayerRows",
          children: (0, qD.jsx)(nU.e, {
            lazyLoadedClassName: "SocialMenuRecentPlayersLazy",
            observerUpdateDeps: [FD],
            children: FD.map(((DD, JD) => (0, qD.jsx)(SU.e, {
              recentPlayer: DD,
              now: kD,
              zIndex: FD.length - JD,
              source: "recently_played"
            }, DD.preview.name)))
          })
        })]
      })
    }
    var cU = FD(4100),
      CU = FD(3069),
      ZU = FD(3170),
      VU = FD(2782),
      bU = FD(5316),
      TU = FD(5308),
      iU = FD(3218),
      mU = FD(1237),
      KU = FD(1129);

    function EU(DD) {
      let {
        friends: JD,
        loading: FD,
        followsLeader: kD,
        showHiddenLocationWarning: sD
      } = DD;
      const {
        t: UD
      } = (0, jD.I)(), {
        userContext: xD
      } = (0, MD.b)();
      return (0, qD.jsxs)(qU.d, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [sD && (0, qD.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, qD.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, qD.jsx)(SD.e, {
              name: "info-circle"
            })
          }), (0, qD.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: UD("socialBar:locationIsHidden")
          })]
        }), (0, qD.jsx)(LU.e, {
          label: (0, qD.jsxs)(qD.Fragment, {
            children: [(0, qD.jsx)(SD.e, {
              name: VU.d
            }), " ", UD("socialBar:friends")]
          }),
          meta: (0, qD.jsxs)(qD.Fragment, {
            children: [JD.length, JD.length >= (0, OJ.b)(xD.getPlayerRanks()) && (0, qD.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: UD("socialBar:limitReached")
            })]
          })
        }), FD && (0, qD.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, qD.jsx)(rJ.c, {})
        }), !FD && 0 === JD.length && (0, qD.jsx)("div", {
          className: "SocialMenuEmpty",
          children: UD("socialBar:noFriends")
        }), !FD && JD.length > 0 && (0, qD.jsx)("div", {
          className: "PlayerRows",
          children: (0, qD.jsx)(nU.e, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [JD],
            children: JD.map(((DD, FD) => (0, qD.jsx)(GU.f, {
              playerSocialPreview: DD,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: DD => {
                eU.c.removeFriendFromState(DD)
              },
              zIndex: JD.length - FD,
              children: (0, qD.jsx)(GU.c, {
                friend: DD,
                followsLeader: kD,
                analyticsSurface: "social_menu"
              })
            }, `${DD.name}_${DD.isError}`)))
          })
        })]
      })
    }

    function YU(DD) {
      let {
        show: JD
      } = DD;
      return JD ? (0, qD.jsx)(MU, {}) : null
    }

    function MU() {
      const {
        t: DD
      } = (0, jD.I)(), {
        followsLeader: JD,
        partyInformation: FD
      } = (0, ND.i)(), {
        loading: sD,
        friends: dD,
        requests: uD,
        invites: pD,
        sameNetwork: zD
      } = (0, eU.j)(), {
        hideSocialLocationFrom: tD
      } = (0, UD.p)(["hideSocialLocationFrom"]), eD = mU.k && (0, OJ.k)(tD), [yD, hD] = (0, kD.useState)(iU.k);
      (0, kD.useEffect)((() => {
        (0, iU.e)()
      }), []);
      const rD = uD.map((DD => DD.name)),
        {
          state: GD,
          recentRequesters: BD
        } = (0, fU.l)(),
        fD = new Map([...("loaded" === GD.status ? GD.recentPlayers : []).map((DD => [DD.preview.name, DD])), ...BD.map((DD => [DD.name, DD]))]),
        ID = (0, KU.f)("(min-width: 600px) and (orientation: landscape)") && (0, nD.h)() && !(0, HD.e)(),
        cD = (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsxs)(qU.d, {
            className: "SocialMenuBox SocialMenuParty",
            children: [(0, qD.jsx)(LU.e, {
              label: DD("socialBar:party")
            }), (0, qD.jsx)(hU.d, {}), !(0, HD.e)() && (0, qD.jsx)(rU.b, {
              title: DD("socialBar:inviteFriendsToParty"),
              players: (0, rU.g)(dD, FD),
              areFriends: !0,
              surface: "party_box",
              shownBeforeMore: 3
            })]
          }), mU.k && !sD && zD.length > 0 && (0, qD.jsxs)(qU.d, {
            className: "SocialMenuBox SocialMenuSameNetwork",
            children: [(0, qD.jsx)(LU.e, {
              label: (0, qD.jsxs)(qD.Fragment, {
                children: [(0, qD.jsx)(SD.e, {
                  name: "wifi"
                }), " ", DD("socialBar:sameNetwork")]
              }),
              meta: zD.length
            }), (0, qD.jsx)(BU.c, {
              players: zD,
              friends: dD,
              followsLeader: JD
            })]
          })]
        }),
        CD = (0, qD.jsx)(EU, {
          friends: dD,
          loading: sD,
          followsLeader: JD,
          showHiddenLocationWarning: eD
        });
      return (0, qD.jsx)("div", {
        className: "SocialMenu",
        children: (0, qD.jsxs)("div", {
          className: LD()("SocialMenuInner", {
            SocialMenuFriendsOwnColumn: ID
          }),
          children: [ID && (0, qD.jsx)("div", {
            className: "SocialMenuColumn",
            children: CD
          }), (0, qD.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [ID && cD, (0, qD.jsxs)(qU.d, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, qD.jsx)(LU.e, {
                label: DD("socialBar:addFriend")
              }), (0, qD.jsx)(TU.b, {
                analyticsValue: "social_menu"
              }), (0, qD.jsx)(bU.c, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), pD.length > 0 && (0, qD.jsxs)(qU.d, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, qD.jsx)(LU.e, {
                label: DD("socialBar:invites"),
                meta: pD.length
              }), pD.map((JD => (0, qD.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, qD.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, qD.jsx)(cU.e, {
                    invite: JD
                  })
                }), (0, qD.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, qD.jsx)(cU.h, {
                    invite: JD
                  })
                }), (0, qD.jsx)(xD.q, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, CU.i)(JD)
                  },
                  analyticsClick: (0, CU.k)(JD, !0, "social_menu"),
                  children: "playRequest" === JD.destination.kind ? DD("general:accept") : DD("general:join")
                }), (0, qD.jsx)(yU.f, {
                  tooltipInner: (0, qD.jsx)(qD.Fragment, {
                    children: DD("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, qD.jsx)(xD.l, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === yD || void 0 === yD ? void 0 : yD.kind) && yD.inviteId === JD.id,
                    onClick: () => {
                      eU.c.declineInvite(JD.id)
                    },
                    analyticsClick: (0, CU.k)(JD, !1, "social_menu"),
                    children: (0, qD.jsx)(SD.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, JD.id)))]
            }), (0, qD.jsxs)(qU.d, {
              className: LD()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !sD && 0 === uD.length
              }),
              children: [(0, qD.jsx)(LU.e, {
                label: (0, qD.jsxs)(qD.Fragment, {
                  children: [(0, qD.jsx)(SD.e, {
                    name: VU.h
                  }), " ", DD("socialBar:requests")]
                }),
                meta: (0, qD.jsxs)(qD.Fragment, {
                  children: [uD.length, uD.length === OJ.r && (0, qD.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: DD("socialBar:limitReached")
                  })]
                })
              }), sD && (0, qD.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, qD.jsx)(rJ.c, {})
              }), !sD && 0 === uD.length && (0, qD.jsx)("div", {
                className: "SocialMenuEmpty",
                children: DD("socialBar:noFriendRequests")
              }), !sD && uD.length > 0 && (0, qD.jsx)("div", {
                className: "PlayerRows",
                children: (0, qD.jsx)(nU.e, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [uD],
                  children: uD.map(((JD, FD) => {
                    const kD = fD.get(JD.name);
                    return (0, qD.jsxs)(GU.f, {
                      playerSocialPreview: JD,
                      zIndex: uD.length - FD,
                      padDefaultFocus: (0, iU.j)(yD, JD.name, FD),
                      status: kD && (0, qD.jsx)(SU.b, {
                        gameNameWithVariation: kD.gameNameWithVariation,
                        isPrivateLobby: kD.isPrivateLobby
                      }),
                      children: [(0, qD.jsx)(yU.f, {
                        tooltipInner: (0, qD.jsx)(qD.Fragment, {
                          children: DD("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, qD.jsx)(xD.h, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            hD((0, iU.g)(rD, FD)), (0, ZU.e)(JD.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, qD.jsx)(SD.e, {
                            name: "check"
                          })
                        })
                      }), (0, qD.jsx)(yU.f, {
                        tooltipInner: (0, qD.jsx)(qD.Fragment, {
                          children: DD("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, qD.jsx)(xD.l, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            hD((0, iU.g)(rD, FD)), (0, ZU.e)(JD.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, qD.jsx)(SD.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${JD.name}_${JD.isError}`)
                  }))
                })
              })]
            }), (0, qD.jsx)(IU, {})]
          }), !ID && (0, qD.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [cD, CD]
          })]
        })
      })
    }
    var NU = FD(4956),
      aU = FD(3221),
      RU = FD(5123),
      HU = FD(38939),
      oU = FD(38950),
      gU = FD(1158),
      vU = FD(4923),
      PU = FD(38942);

    function lU(DD) {
      let {
        view: JD,
        claiming: FD,
        tabs: kD
      } = DD;
      const {
        t: sD
      } = (0, jD.I)(), {
        userContext: UD
      } = (0, MD.b)(), {
        config: xD,
        state: dD,
        tier: uD,
        xpIntoTier: pD,
        xpForNextTier: zD,
        placeholder: tD
      } = JD, eD = Date.now(), yD = (0, RU.o)(JD, eD), hD = uD >= xD.tierCount, rD = !tD && yD && !hD && zD > 0, GD = zD > 0 && !hD ? Math.min(100, pD / zD * 100) : 100, BD = (0, RU.h)(JD, eD);
      return (0, qD.jsxs)("header", {
        className: LD()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== kD
        }),
        children: [(0, qD.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, qD.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, qD.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: sD("seasonPass:titleSeason", {
                season: (0, lD.D)(sD, dD.seasonId)
              })
            }), (0, qD.jsx)(yU.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, qD.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, qD.jsx)("li", {
                  children: sD("seasonPass:infoEarnXp", {
                    xp: oU.e
                  })
                }), (0, qD.jsx)("li", {
                  children: sD("seasonPass:infoTiers", {
                    xp: xD.xpPerTier,
                    tiers: xD.tierCount
                  })
                }), (0, qD.jsx)("li", {
                  children: sD("seasonPass:infoTracks")
                }), (0, qD.jsx)("li", {
                  children: sD("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, qD.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, qD.jsx)(SD.e, {
              name: "hourglass"
            }), " ", yD ? sD("seasonPass:endsIn", {
              time: (0, vU.c)((JD.endsAtMs - eD) / 6e4)
            }) : (0, lD.d)(JD.claimEndsAtMs, sD, eD)]
          })]
        }), (0, qD.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, qD.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, qD.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: sD("seasonPass:tier"),
              "aria-label": tD ? void 0 : `${sD("seasonPass:tier")} ${uD}`,
              children: !tD && uD
            }), (0, qD.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": tD ? void 0 : Math.round(GD),
              "aria-busy": tD,
              children: [(0, qD.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${GD}%`
                }
              }), (0, qD.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!tD && hD && sD("seasonPass:passComplete"), rD && sD("seasonPass:xpProgress", {
                  xp: pD,
                  xpForNextTier: zD
                })]
              })]
            }), rD && (0, qD.jsxs)(qD.Fragment, {
              children: [(0, qD.jsx)(SD.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, qD.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: uD + 1
              })]
            })]
          }), (0, qD.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [yD && !hD && BD && (0, qD.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, qD.jsx)(SD.e, {
                name: "angles-up"
              }), " ", sD("seasonPass:xpBoostActive", {
                multiplier: BD.multiplier,
                time: (0, vU.c)(Math.ceil((BD.endsAtMs - eD) / 6e4))
              })]
            }), yD && !hD && !BD && (0, qD.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: sD("seasonPass:playToEarn")
            }), UD.type === gU.b.ANONYMOUS && (0, qD.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: sD("seasonPass:logInToKeep")
            })]
          })]
        }), (0, qD.jsx)(PU.d, {
          count: JD.claimable.length,
          claiming: FD
        }), null !== kD && (0, qD.jsx)(us.c, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: sD("seasonPass:title"),
          options: [{
            value: "pass",
            label: sD("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${sD("seasonPass:giftingTab")}`
          }],
          value: kD.value,
          onChange: kD.onChange,
          padTabs: "2"
        })]
      })
    }
    var OU = FD(4975),
      QU = FD(4838),
      XU = FD(38955),
      wU = FD(38972),
      WU = FD(2449),
      AU = FD(38968);

    function Dx(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: sD
      } = (0, jD.I)(), {
        config: UD,
        state: dD
      } = JD, uD = UD.tierCount, pD = (0, RU.o)(JD) ? (0, NU.j)(UD, dD.xp, uD) : null, [zD, tD] = (0, kD.useState)(null), eD = (0, kD.useRef)(!0);
      if ((0, kD.useEffect)((() => (eD.current = !0, () => {
          eD.current = !1
        })), []), null === pD && null === zD) return null;
      return (0, qD.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, qD.jsx)(yU.f, {
          tooltipInner: (0, qD.jsx)("div", {
            className: "CircleInfoTooltip",
            children: FD(dD.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, qD.jsx)(xD.q, {
            loading: null !== zD,
            onClick: () => {
              null !== pD && null === zD && (async DD => {
                const JD = (0, NU.g)(UD, {
                  tier: uD,
                  track: dD.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, AU.b)(FD, sD.code, JD, uD, DD)) return;
                tD(DD);
                const kD = await (0, AU.d)(uD, DD);
                eD.current && tD(null), null !== kD && ds.h.showMessage({
                  translationKey: kD
                })
              })(pD)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${uD}:${pD}`
            },
            children: (0, qD.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [FD("seasonPass:unlockAll"), (0, qD.jsx)("span", {
                children: "\xb7"
              }), (0, qD.jsx)(WU.d, {
                amount: null !== pD && void 0 !== pD ? pD : zD
              })]
            })
          })
        })
      })
    }
    var Jx = FD(38975),
      Fx = FD(1884),
      kx = FD(6889),
      sx = FD(38983),
      Ux = FD(38985);

    function xx(DD) {
      var JD, FD;
      let {
        view: sD,
        claimingKeys: UD,
        hyperWaitingCount: xD,
        onClaim: dD,
        hidden: uD = !1
      } = DD;
      const {
        t: pD
      } = (0, jD.I)(), zD = (0, kD.useRef)(null), tD = (0, kD.useRef)(null);
      (0, Fx.b)(tD);
      const {
        config: eD,
        tier: yD,
        xpIntoTier: hD,
        xpForNextTier: rD,
        state: GD
      } = sD, BD = (0, MD.b)().userContext.getOwnedCosmeticPacks(), SD = (0, RU.o)(sD), fD = (0, wU.h)(GD.hasHyperRank, SD), nD = (0, kD.useRef)(!1);
      (0, kD.useLayoutEffect)((() => {
        sD.placeholder || (nD.current = !1)
      }), [sD.placeholder]);
      const ID = null !== (JD = null === (FD = sD.claimable[0]) || void 0 === FD ? void 0 : FD.tier) && void 0 !== JD ? JD : Math.min(yD + 1, eD.tierCount),
        {
          drawn: cD,
          allDrawn: CD,
          show: ZD,
          showAll: VD
        } = (0, kx.h)(eD.tierCount, dx, uD),
        bD = (0, kD.useRef)(null);
      (0, kD.useLayoutEffect)((() => {
        const DD = zD.current;
        if (!nD.current) {
          const JD = DD.querySelector(`[data-tier="${ID}"]`).getBoundingClientRect(),
            FD = DD.getBoundingClientRect();
          DD.scrollLeft += JD.left - FD.left - .3 * DD.clientWidth, DD.scrollTop += JD.top - FD.top - .3 * DD.clientHeight, bD.current = {
            left: DD.scrollLeft,
            top: DD.scrollTop
          }
        }
        CD || ZD((0, kx.c)(DD, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [ID, sD.placeholder]), (0, kD.useLayoutEffect)((() => {
        if (CD) return;
        const DD = zD.current;
        return (0, kx.e)(DD, (() => {
          ZD((0, kx.c)(DD, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [CD, ZD]), (0, kD.useEffect)((() => {
        const DD = zD.current;

        function JD(JD) {
          nD.current = !0, Math.abs(JD.deltaY) <= Math.abs(JD.deltaX) || DD.scrollWidth <= DD.clientWidth || (JD.preventDefault(), DD.scrollLeft += JD.deltaY)
        }
        return DD.addEventListener("wheel", JD, {
          passive: !1
        }), () => {
          DD.removeEventListener("wheel", JD)
        }
      }), []);
      const TD = rD > 0 ? hD / rD : 1;
      return (0, qD.jsxs)("div", {
        className: LD()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !GD.hasHyperRank
        }),
        style: uD ? sx.c : void 0,
        children: [(0, qD.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, qD.jsxs)("div", {
            className: LD()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !GD.hasHyperRank || fD
            }),
            ref: tD,
            children: [(0, qD.jsx)(QU.e, {
              track: "hyper",
              name: pD("seasonPass:hyperTrack"),
              locked: !GD.hasHyperRank
            }), (0, qD.jsx)(wU.b, {
              waitingCount: xD,
              hasHyperRank: GD.hasHyperRank,
              accruing: SD
            })]
          }), (0, qD.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, qD.jsx)(QU.e, {
              track: "free",
              name: pD("seasonPass:freeTrack")
            })
          })]
        }), (0, qD.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: zD,
          onPointerDown: () => {
            nD.current = !0
          },
          onScroll: DD => {
            const JD = bD.current,
              {
                scrollLeft: FD,
                scrollTop: kD
              } = DD.currentTarget;
            CD || (null === JD || void 0 === JD ? void 0 : JD.left) === FD && JD.top === kD || VD()
          },
          children: (0, qD.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [eD.tiers.map((DD => {
              const JD = DD.tier,
                FD = function(DD, JD, FD) {
                  if (DD <= JD) return "reached";
                  return FD && DD === JD + 1 ? "earning" : "locked"
                }(JD, yD, SD),
                kD = "earning" === FD,
                xD = JD === eD.tierCount,
                uD = (0, Ux.d)(JD, yD, eD.tierCount, SD, TD);
              return (0, qD.jsx)(ux, {
                tierRewards: DD,
                final: xD,
                drawTiles: xD || JD >= cD.from && JD <= cD.to,
                nodeState: FD,
                roadFillLeft: uD.left,
                roadFillRight: uD.right,
                progress: kD ? TD : 0,
                freeState: sD.tileState({
                  tier: JD,
                  track: "free"
                }),
                hyperState: sD.tileState({
                  tier: JD,
                  track: "hyper"
                }),
                freeClaiming: UD.has((0, RU.s)({
                  tier: JD,
                  track: "free"
                })),
                hyperClaiming: UD.has((0, RU.s)({
                  tier: JD,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, lD.h)(eD, {
                  tier: JD,
                  track: "free"
                }, BD),
                hyperOwnedSuperGems: (0, lD.h)(eD, {
                  tier: JD,
                  track: "hyper"
                }, BD),
                hasHyperRank: GD.hasHyperRank,
                onClaim: dD
              }, JD)
            })), !sD.placeholder && (0, qD.jsx)(Dx, {
              view: sD
            })]
          })
        })]
      })
    }
    const dx = 2;
    const ux = (0, kD.memo)((function(DD) {
      let {
        tierRewards: JD,
        final: FD,
        drawTiles: kD,
        nodeState: sD,
        roadFillLeft: UD,
        roadFillRight: xD,
        progress: dD,
        freeState: uD,
        hyperState: pD,
        freeClaiming: zD,
        hyperClaiming: jD,
        freeOwnedSuperGems: tD,
        hyperOwnedSuperGems: eD,
        hasHyperRank: yD,
        onClaim: hD
      } = DD;
      const {
        tier: rD
      } = JD;
      return (0, qD.jsxs)("div", {
        className: LD()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: FD
        }),
        "data-tier": rD,
        children: [(0, qD.jsx)(jx, {
          tier: rD,
          track: "hyper",
          reward: kD ? JD.hyper : null,
          tileState: pD,
          claiming: jD,
          ownedSuperGems: eD,
          hyperMark: zx(yD, pD),
          final: FD,
          onClaim: hD
        }), (0, qD.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, qD.jsx)(px, {
            side: "left",
            fill: UD
          }), (0, qD.jsx)(px, {
            side: "right",
            fill: xD
          }), (0, qD.jsx)(Jx.e, {
            tier: rD,
            state: sD,
            progress: dD
          })]
        }), (0, qD.jsx)(jx, {
          tier: rD,
          track: "free",
          reward: kD ? JD.free : null,
          tileState: uD,
          claiming: zD,
          ownedSuperGems: tD,
          hyperMark: null,
          final: FD,
          onClaim: hD
        })]
      })
    }));

    function px(DD) {
      let {
        side: JD,
        fill: FD
      } = DD;
      return (0, qD.jsx)("span", {
        className: LD()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === JD,
          SeasonPassTrackRoadRight: "right" === JD,
          SeasonPassTrackRoadFilled: FD >= 1
        }),
        children: FD > 0 && FD < 1 && (0, qD.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": FD
          }
        })
      })
    }

    function zx(DD, JD) {
      return DD ? null : "claimed" === JD ? "bolt" : "padlock"
    }

    function jx(DD) {
      let {
        tier: JD,
        track: FD,
        reward: kD,
        tileState: sD,
        claiming: UD,
        ownedSuperGems: xD,
        hyperMark: dD,
        final: uD,
        onClaim: pD
      } = DD;
      const {
        t: zD
      } = (0, jD.I)();
      return kD ? (0, qD.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${FD}`,
        children: (0, qD.jsx)(OU.f, {
          reward: kD,
          tileState: sD,
          track: FD,
          size: "large",
          onClaim: () => {
            pD({
              tier: JD,
              track: FD
            })
          },
          claiming: UD,
          hyperMark: dD,
          ownedSuperGems: xD,
          onPreview: () => {
            (0, XU.m)(kD, {
              tier: JD,
              track: FD
            })
          },
          children: uD && (0, qD.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: zD("seasonPass:finalReward")
          })
        })
      }) : (0, qD.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${FD}`
      })
    }
    var tx = FD(5141),
      ex = FD(38991),
      yx = FD(39004);

    function hx(DD) {
      let {
        show: JD
      } = DD;
      const {
        keys: FD,
        shownKey: kD
      } = (0, sx.e)(JD);
      return (0, qD.jsx)(qD.Fragment, {
        children: FD.map((DD => (0, qD.jsx)(rx, {
          show: DD === kD
        }, DD)))
      })
    }

    function rx(DD) {
      let {
        show: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)(), sD = (0, FJ.d)();
      (0, kD.useEffect)((() => JD ? XU.h : void 0), [JD]);
      const [UD, xD] = (0, aU.d)((DD => {
        (0, PD.reportAnalyticsClick)({
          id: "season_pass.open",
          value: DD
        })
      })), {
        userContext: dD
      } = (0, MD.b)(), uD = "loaded" === sD.status ? sD.view : "noSeason" === sD.status ? null : (0, HU.d)(dD.getPlayerRanks().includes("hyper"));
      return (0, qD.jsxs)("div", {
        className: "SeasonPassScreen",
        style: JD ? void 0 : sx.c,
        children: [null === uD && "loading" === sD.status && (0, qD.jsx)(rJ.c, {}), null === uD && "error" === sD.status && (0, qD.jsx)(Gx, {}), "noSeason" === sD.status && (0, qD.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, qD.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, lD.g)(FD)
          })
        }), null !== uD && (0, qD.jsx)(Lx, {
          show: JD,
          view: uD,
          claimingKeys: "loaded" === sD.status ? sD.claimingKeys : Bx,
          loadFailed: "error" === sD.status,
          tab: UD,
          onTabChange: xD
        })]
      })
    }

    function Gx() {
      const {
        t: DD
      } = (0, jD.I)();
      return (0, qD.jsx)(yx.d, {
        message: DD("seasonPass:errorLoad"),
        onRetry: () => {
          FJ.b.retry()
        }
      })
    }
    const Bx = new Set;

    function Lx(DD) {
      let {
        show: JD,
        view: FD,
        claimingKeys: sD,
        loadFailed: UD,
        tab: xD,
        onTabChange: dD
      } = DD;
      const uD = FD.config.gifting,
        pD = null !== uD && "gifting" === xD,
        zD = FD.config.tiers.filter((DD => "needsHyper" === FD.tileState({
          tier: DD.tier,
          track: "hyper"
        }))).length,
        jD = sD.size > 0,
        tD = (0, tx.y)(),
        eD = (0, kD.useRef)({
          view: FD,
          itemsEnabled: tD
        });
      eD.current = {
        view: FD,
        itemsEnabled: tD
      };
      const yD = (0, kD.useCallback)((DD => {
          const {
            view: JD,
            itemsEnabled: FD
          } = eD.current, kD = (0, NU.g)(JD.config, DD);
          null !== kD && (0, RU.p)(kD, JD, FD) ? (0, XU.m)(kD, DD) : function(DD) {
            FJ.b.claim(DD).catch((DD => {
              console.error("Failed to claim season pass reward", DD)
            }))
          }(DD)
        }), []),
        {
          keys: hD,
          shownKey: rD
        } = (0, sx.e)(!pD && !UD);
      return (0, qD.jsxs)("div", {
        className: LD()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: pD,
          SeasonPassScreenPlaceholder: FD.placeholder
        }),
        children: [(0, qD.jsx)(lU, {
          view: FD,
          claiming: jD,
          tabs: null !== uD ? {
            value: xD,
            onChange: dD
          } : null
        }), pD && (0, qD.jsx)(ex.e, {
          seasonId: FD.state.seasonId,
          config: uD,
          accruing: (0, RU.o)(FD)
        }, FD.state.seasonId), !pD && UD && (0, qD.jsx)(Gx, {}), hD.map((DD => {
          const UD = !JD || DD !== rD;
          return (0, qD.jsxs)(kD.Fragment, {
            children: [(0, qD.jsx)(xx, {
              view: FD,
              claimingKeys: sD,
              hyperWaitingCount: zD,
              onClaim: yD,
              hidden: UD
            }), (0, qD.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: UD ? sx.c : void 0,
              children: [(0, qD.jsx)(PU.d, {
                count: FD.claimable.length,
                claiming: jD
              }), (0, qD.jsx)(wU.b, {
                waitingCount: zD,
                hasHyperRank: FD.state.hasHyperRank,
                accruing: (0, RU.o)(FD)
              })]
            })]
          }, DD)
        }))]
      })
    }
    const Sx = () => Promise.all([FD.e(250), FD.e(315), FD.e(249), FD.e(326), FD.e(352), FD.e(360), FD.e(353)]).then((() => FD(45788))),
      fx = (0, JJ.c)() ? {
        Label: (0, kD.lazy)((() => Sx().then((DD => ({
          default: DD.LegacyAchievementsTabLabel
        }))))),
        Shown: (0, kD.lazy)((() => Sx().then((DD => ({
          default: DD.LegacyAchievementsTabShown
        }))))),
        Body: (0, kD.lazy)(Sx)
      } : null,
      nx = DD => {
        let {
          action: JD,
          padAction: FD
        } = DD;
        const {
          isTouchScreen: kD
        } = (0, UD.p)(["isTouchScreen"]), sD = (0, TD.w)();
        return kD && !sD ? null : (0, qD.jsx)(bD.c, {
          className: "EverythingMenuTabKey",
          noaAction: JD,
          padHidesKey: !0,
          padMenuShortcut: FD
        })
      },
      qx = (0, kD.memo)((function() {
        const {
          t: DD
        } = (0, jD.I)(), {
          gameState: JD,
          crosshairGameView: FD,
          everythingMenuOverLoadingScreen: BD
        } = (0, UD.p)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen"]), SD = (0, sJ.y)((0, kJ.h)()), {
          userContext: fD
        } = (0, MD.b)(), nD = (0, FJ.f)(), ID = (0, KD.usePurchasesAllowed)(), bD = (0, ZD.D)(), {
          view: TD
        } = (0, wD.x)(), ND = "dot" === bD || null === bD && "ready" === (null === TD || void 0 === TD ? void 0 : TD.kind), aD = (DD, JD) => (0, qD.jsx)(nx, {
          action: DD,
          padAction: JD
        }), [RD, HD] = (0, kD.useState)(null), [oD, JJ] = (0, kD.useState)(null), xJ = (0, kD.useRef)(null), [dJ, uJ] = (0, kD.useState)(null);
        var pJ;
        pJ = dJ, (0, kD.useLayoutEffect)((() => {
          const DD = null === pJ || void 0 === pJ ? void 0 : pJ.parentElement,
            JD = null === DD || void 0 === DD ? void 0 : DD.querySelector(":scope > .EverythingMenuTabListButtonContainerStart");
          if (!pJ || !DD || !JD) return;
          const FD = [JD, pJ],
            kD = () => {
              for (const JD of FD) JD.style.removeProperty("zoom");
              const DD = pJ.scrollWidth - pJ.clientWidth;
              if (DD > 1) {
                const kD = JD.offsetWidth + pJ.clientWidth;
                for (const JD of FD) JD.style.setProperty("zoom", String(kD / (kD + DD)))
              }
            };
          kD();
          const sD = new ResizeObserver(kD);
          for (const xD of [DD, ...DD.children]) xD !== pJ && sD.observe(xD);
          const UD = new MutationObserver(kD);
          return UD.observe(pJ, {
            childList: !0,
            subtree: !0,
            characterData: !0,
            attributeFilter: ["class"]
          }), () => {
            sD.disconnect(), UD.disconnect();
            for (const DD of FD) DD.style.removeProperty("zoom")
          }
        }), [pJ]), (0, kD.useEffect)((() => {
          var DD;
          null === dJ || void 0 === dJ || null === (DD = dJ.querySelector(".EverythingMenuTabActive")) || void 0 === DD || DD.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [SD, dJ]);
        const zJ = {
            ..."inGame" === JD ? {} : (0, xD.gb)({
              focusOnClick: !1
            }),
            ...dD.g
          },
          jJ = DD => {
            const JD = (0, uD.g)((JD => {
              (0, xD.bb)(JD.currentTarget), kJ.d.openPage(DD)
            }), "pointerup");
            return {
              ...zJ,
              onPointerDown: DD => {
                zJ.onPointerDown(DD), JD.onPointerDown(DD)
              },
              onPointerUp: DD => {
                zJ.onPointerUp(DD), JD.onPointerUp(DD)
              },
              onClick: JD.onClick
            }
          },
          tJ = fx && (0, qD.jsx)("div", {
            ...jJ(hD.u),
            "data-pad-tab": !0,
            "data-pad-selected": SD === hD.u ? "true" : void 0,
            className: LD()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: SD === hD.u
            }),
            children: (0, qD.jsx)(kD.Suspense, {
              fallback: null,
              children: (0, qD.jsx)(fx.Label, {})
            })
          }),
          eJ = null !== SD;
        (0, kD.useEffect)((() => {
          SD === hD.n.CUSTOMISATION ? (0, PD.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, XD.d)()
          }) : null === SD && UD.e.get("everythingMenuOverLoadingScreen") && UD.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [SD]);
        const yJ = SD !== hD.n.COSMETIC_SHOP && !FD,
          hJ = SD === hD.n.SHOP;
        async function rJ() {
          await async function() {
            if (!RD) return;
            await RD(), HD(null)
          }(), kJ.d.close()
        }
        const GJ = (0, kD.useRef)(null),
          BJ = (0, kD.useCallback)((() => null !== GJ.current && (0, mD.e)(GJ.current)), []);

        function LJ() {
          kJ.d.back()
        }(0, kD.useEffect)((() => kJ.d.registerStepBack((() => !!BJ() || !!RD && (rJ(), !0)))), [BJ, RD]);
        const SJ = (0, kD.useMemo)((() => "inGame" === JD ? {
            text: DD("settingsMenu:exitGame"),
            onClick: () => {
              (0, iD.e)()
            }
          } : (0, tD.isDiscordClient)() ? {
            text: DD("settingsMenu:exitGame"),
            onClick: () => {
              (0, eD.n)()
            }
          } : null), [JD, DD]),
          fJ = eJ && !FD,
          nJ = "inGame" !== JD,
          qJ = fJ && nJ,
          IJ = nJ || SD === hD.u;
        (0, kD.useLayoutEffect)((() => {
          if (qJ) return UD.e.set({
            menuCoversPage: !0
          }), () => {
            UD.e.set({
              menuCoversPage: !1
            })
          }
        }), [qJ]);
        const cJ = (0, kD.useRef)(null),
          CJ = fJ && !(0, sJ.f)(SD) && "inGame" === JD;
        (0, WD.e)(cJ, CJ, ".EverythingMenuBackButton", "leave"), (0, WD.e)(cJ, CJ, ".EverythingMenuBody", "menu");
        const ZJ = (0, qD.jsx)("div", {
          className: LD()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== oD
          }),
          onClick: LJ,
          children: (0, qD.jsx)(xD.m, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, qD.jsx)(pD.d, {
          showing: eJ,
          globallyUniqueKey: UJ.e,
          alwaysMountChildren: !0,
          keepsMovement: hJ,
          doGameplayStartStopOnShow: "inGame" === JD,
          children: (0, qD.jsx)(yD.c, {
            className: LD()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: BD
            }),
            show: fJ,
            children: (0, qD.jsx)(zD.d, {
              close: LJ,
              togglePointerLock: !1,
              closeClassnameList: null !== oD ? CD.b : void 0,
              closeOnPressBackground: CD.e,
              children: (0, qD.jsxs)("div", {
                className: "EverythingMenu",
                ref: cJ,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": IJ ? "1" : "0.85"
                },
                children: [!(0, sJ.f)(SD) && (0, qD.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, qD.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [SJ && (0, qD.jsx)(xD.e, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: SJ.onClick,
                      children: SJ.text
                    }), (0, qD.jsx)(gD, {}), eJ && ID && (0, qD.jsx)("div", {
                      ...zJ,
                      className: "EverythingMenuWallet",
                      title: DD("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, ZD.m)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, qD.jsx)(VD.d, {})
                    })]
                  }), (0, qD.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: uJ,
                    "data-pad-tabs": "1",
                    children: [(0, qD.jsxs)("div", {
                      ...jJ(hD.n.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": SD === hD.n.SETTINGS ? "true" : void 0,
                      className: LD()("EverythingMenuTab EverythingMenuTabSettings", {
                        EverythingMenuTabActive: SD === hD.n.SETTINGS
                      }),
                      children: [DD("general:settings"), aD("OpenSettings", "pause")]
                    }), (0, qD.jsxs)("div", {
                      ...jJ(hD.n.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": SD === hD.n.CUSTOMISATION ? "true" : void 0,
                      className: LD()("EverythingMenuTab", {
                        EverythingMenuTabActive: SD === hD.n.CUSTOMISATION
                      }),
                      children: [DD("general:player"), aD("OpenCharacterCustomization")]
                    }), YD.featureFlags.useSocialFeatures && (0, qD.jsxs)("div", {
                      ...jJ(hD.n.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": SD === hD.n.SOCIAL ? "true" : void 0,
                      className: LD()("EverythingMenuTab", {
                        EverythingMenuTabActive: SD === hD.n.SOCIAL
                      }),
                      ...(0, PD.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, SD === hD.n.SOCIAL),
                      children: [DD("socialBar:social"), (0, qD.jsx)(vD.e, {})]
                    }), nD && (0, qD.jsx)("div", {
                      ...jJ(hD.n.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": SD === hD.n.SEASON_PASS ? "true" : void 0,
                      className: LD()("EverythingMenuTab", {
                        EverythingMenuTabActive: SD === hD.n.SEASON_PASS
                      }),
                      children: (0, lD.D)(DD, nD.seasonId)
                    }), tJ && fx && (0, qD.jsx)(kD.Suspense, {
                      fallback: tJ,
                      children: (0, qD.jsx)(fx.Shown, {
                        children: tJ
                      })
                    }), (0, wD.p)(TD) && (0, qD.jsxs)("div", {
                      ...jJ(hD.n.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": SD === hD.n.COSMETIC_SHOP ? "true" : void 0,
                      className: LD()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: SD === hD.n.COSMETIC_SHOP
                      }),
                      children: [(0, qD.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: DD("store:title")
                      }), "new" === bD && (0, qD.jsx)(OD.d, {}), ND && (0, qD.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === JD && (0, qD.jsxs)("div", {
                      ...jJ(hD.n.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": SD === hD.n.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: LD()("EverythingMenuTab", {
                        EverythingMenuTabActive: SD === hD.n.LOBBY_LEADERBOARD
                      }),
                      children: [DD("general:lobby"), aD("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, qD.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: ZJ
                  })]
                }), (0, sJ.f)(SD) && null === oD && ZJ, (0, sJ.f)(SD) && null !== oD && (0, sD.createPortal)(ZJ, oD), (0, qD.jsxs)("div", {
                  ref: GJ,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, qD.jsx)(ns, {
                    show: SD === hD.n.SETTINGS,
                    setBeforeResumeCallback: HD
                  }), (0, qD.jsx)(Cs, {
                    show: SD === hD.n.CUSTOMISATION
                  }), (0, qD.jsx)(QD.d.Provider, {
                    value: JJ,
                    children: (0, qD.jsx)(kD.Suspense, {
                      fallback: null,
                      children: (0, qD.jsx)(GD.e, {
                        show: SD === hD.n.SHOP,
                        LegacySidebar: cD
                      })
                    })
                  }), (0, qD.jsx)(is, {
                    show: SD === hD.n.LOBBY_LEADERBOARD
                  }), ID && (0, qD.jsx)(zU, {
                    show: SD === hD.n.COSMETIC_SHOP
                  }), !ID && (0, qD.jsx)(tU, {
                    show: SD === hD.n.COSMETIC_SHOP
                  }), (0, qD.jsx)(YU, {
                    show: SD === hD.n.SOCIAL
                  }), (0, qD.jsx)(hx, {
                    show: SD === hD.n.SEASON_PASS
                  }), fx && SD === hD.u && (0, qD.jsx)(kD.Suspense, {
                    fallback: null,
                    children: (0, qD.jsx)(fx.Body, {})
                  })]
                }), (0, qD.jsx)(kD.Suspense, {
                  fallback: null,
                  children: (0, qD.jsx)(DJ.c, {})
                }), !(0, YD.isMobileApp)() && (0, AD.k)() && (0, rD.g)(fD.getPlayerRanks()) && (0, qD.jsx)(yD.c, {
                  ref: xJ,
                  className: LD()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: hJ
                  }),
                  show: yJ,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, qD.jsx)(ED.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: xJ
                    },
                    showing: eJ && yJ,
                    verticalAlign: "center",
                    horizontalAlign: hJ ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  12675: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => nD,
      h: () => SD,
      l: () => fD
    });
    var kD = FD(2711),
      sD = FD(2772),
      UD = FD(4192),
      xD = FD(4144),
      dD = FD(4203),
      uD = FD(4252),
      pD = FD(4136),
      zD = FD(4168),
      jD = FD(4150),
      tD = FD(4199);
    const eD = {
        ...pD.x,
        hudId: "tasks"
      },
      yD = {
        ...pD.i,
        hudId: "cosmetics"
      },
      hD = {
        ...pD.p,
        hudId: "scoreboard"
      },
      rD = {
        ...pD.l,
        hudId: "emotes"
      },
      GD = {
        ...pD.m,
        hudId: "invite"
      },
      BD = {
        ...pD.F,
        hudId: "invite"
      },
      LD = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, xD.l)(kD.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function SD() {
      return function(DD, JD) {
        const FD = [...DD, ...JD];
        return (0, uD.K)(dD.A).flatMap((DD => FD.filter((JD => JD.hudId === DD))))
      }(function() {
        const DD = !!(0, jD.n)("canCustomiseChar"),
          JD = [];
        return (0, pD.D)() && JD.push(eD), DD && JD.push(yD), JD.push(hD, rD), JD
      }(), function() {
        const DD = (0, sD.h)("connectedGame", tD.c);
        return (0, UD.d)() ? [GD] : DD ? [BD] : []
      }())
    }

    function fD() {
      const DD = SD();
      return dD.A.filter((JD => !uD.o.has(JD) || DD.some((DD => DD.hudId === JD))))
    }

    function nD() {
      return {
        rightOfCamera: (0, zD.e)() ? pD.t : null,
        leftEnd: null === (0, pD.B)() ? null : LD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);