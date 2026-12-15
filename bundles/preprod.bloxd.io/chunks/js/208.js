export const id = 208;
export const ids = [208];
export const modules = {
  38229: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      EverythingMenu: () => Cx,
      preloadAchievementsBody: () => cx
    });
    var kD = FD(66),
      sD = FD(84),
      UD = FD(1385),
      xD = FD(1153),
      dD = FD(4150),
      uD = FD(105),
      pD = FD(1447),
      zD = FD(2711),
      jD = FD(6690),
      tD = FD(1819),
      eD = FD(18),
      yD = FD(1324),
      hD = FD(1334),
      rD = FD(1855),
      GD = FD(414),
      BD = FD(723),
      LD = FD(791),
      SD = FD(38239),
      fD = FD(2673),
      nD = FD(4905),
      qD = FD(1812),
      ID = FD(38233),
      cD = FD(861),
      CD = FD(1902);
    const ZD = /party\s*voice/i;
    let VD = !1;

    function bD(DD) {
      return Object.keys(DD).some((DD => DD.startsWith("__reactFiber$")))
    }
    const TD = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function iD(DD) {
      var JD;
      return (null !== (JD = DD.textContent) && void 0 !== JD ? JD : "").replace(/\s+/g, " ").trim()
    }

    function mD(DD) {
      for (const JD of function(DD) {
          const JD = new Set;
          for (const FD of DD.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) JD.add(FD);
          for (const FD of [DD, ...DD.querySelectorAll(TD)])
            for (const DD of FD.children) JD.add(DD);
          return [...JD]
        }(DD))
        if (!bD(JD) || !JD.matches(TD) && ZD.test(iD(JD))) return JD;
      return null
    }

    function KD(DD) {
      return DD.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const ED = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function YD(DD) {
      const JD = document.createTreeWalker(DD, NodeFilter.SHOW_TEXT, {
        acceptNode: DD => {
          var JD, FD;
          return ED.has(null !== (JD = null === (FD = DD.parentElement) || void 0 === FD ? void 0 : FD.tagName.toUpperCase()) && void 0 !== JD ? JD : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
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

    function MD(DD, JD) {
      const FD = KD(JD).slice(0, 40) || "blank";
      return `${(KD(DD.toLowerCase())||"none").slice(0,Math.max(23,cD.eb-1-FD.length))}:${FD}`.slice(0, cD.eb)
    }
    var ND = FD(38246),
      aD = FD(38268),
      RD = FD(38275),
      HD = FD(1862),
      oD = FD(1788),
      gD = FD(1875),
      vD = FD(2204),
      PD = FD(9546),
      lD = FD(38320),
      OD = FD(4358),
      QD = FD(1349);

    function XD(DD) {
      let {
        setApplySettingsCallback: JD
      } = DD;
      const {
        clientEscMenuOptions: FD
      } = (0, eD.p)(["clientEscMenuOptions"]), [sD, UD] = (0, kD.useState)(!1), [xD, dD] = (0, kD.useState)(!1), [uD, pD] = (0, kD.useState)(6400), [zD, jD] = (0, kD.useState)(3600), [tD, yD] = (0, kD.useState)(!1), [hD, rD] = (0, kD.useState)(!1);

      function GD(DD) {
        const JD = "screenshot" === DD ? dD : UD;
        JD(!0);
        const FD = tD ? "normals" : hD ? "depth" : null;
        lD.devTools.downloadScene(DD, {
          width: uD,
          height: zD,
          colouring: FD
        }).catch((DD => {
          console.error("Couldn't download the scene", DD)
        })).finally((() => {
          JD(!1)
        }))
      }
      return (0, QD.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, QD.jsxs)("div", {
          className: "SettingBox",
          children: [(0, QD.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, QD.jsx)(HD.h, {
            onClick: OD.g,
            children: "Open Console"
          })]
        }), (0, QD.jsx)(PD.d, {
          label: "Disable Ambient Occlusion",
          checked: FD.disableAmbientOcclusion,
          onClick: DD => {
            eD.e.setClientEscMenuOptions({
              disableAmbientOcclusion: DD
            }), JD(PD.g)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), lD.devTools.supports("ambientLight") && (0, QD.jsx)(PD.f, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: FD.ambientLightIntensity,
          onChange: DD => {
            lD.devTools.setAmbientLightIntensity(DD).then((() => {
              eD.e.setClientEscMenuOptions({
                ambientLightIntensity: DD
              })
            })).catch((DD => {
              console.error("Couldn't set the ambient light", DD)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), lD.devTools.supports("weaponRaycasts") && (0, QD.jsx)(PD.d, {
          label: "Show Weapon Raycasts",
          checked: FD.showWeaponRaycasts,
          onClick: DD => {
            eD.e.setClientEscMenuOptions({
              showWeaponRaycasts: DD
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, QD.jsx)(PD.d, {
          label: "Hide Nametags",
          checked: FD.hideNametags,
          onClick: DD => {
            eD.e.setClientEscMenuOptions({
              hideNametags: DD
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), lD.devTools.supports("sceneDownload") && (0, QD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, QD.jsx)(PD.d, {
            label: "Apply normal-based coloring",
            checked: tD,
            onClick: DD => {
              yD(DD), DD && rD(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, QD.jsx)(PD.d, {
            label: "Apply depth-based coloring",
            checked: hD,
            onClick: DD => {
              rD(DD), DD && yD(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, QD.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, QD.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, QD.jsx)(vD.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (DD, JD) => {
                const FD = parseInt(DD) || 6400;
                pD(FD)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: uD.toString()
            }), (0, QD.jsx)("span", {
              children: "X"
            }), (0, QD.jsx)(vD.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (DD, JD) => {
                const FD = parseInt(DD) || 3600;
                jD(FD)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: zD.toString()
            }), (0, QD.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, QD.jsxs)(HD.h, {
                onClick: () => {
                  GD("screenshot")
                },
                disabled: xD,
                children: [xD && (0, QD.jsx)(gD.c, {}), "Download Screenshot"]
              }), (0, QD.jsxs)(HD.h, {
                onClick: () => {
                  GD("glb")
                },
                disabled: sD,
                children: [sD && (0, QD.jsx)(gD.c, {}), "Download GLB"]
              })]
            })]
          }), (0, QD.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    FD(38330);
    var wD = FD(3876),
      WD = FD(5522),
      AD = FD(1393),
      DJ = FD(38335),
      JJ = FD(4661),
      FJ = FD(4674),
      kJ = FD(1942),
      sJ = FD(748),
      UJ = FD(2856),
      xJ = FD(2980),
      dJ = FD(38338),
      uJ = FD(1927),
      pJ = FD(424),
      zJ = FD(693),
      jJ = FD(4084),
      tJ = FD(2805),
      eJ = FD(6540),
      yJ = FD(38352),
      hJ = FD(38361),
      rJ = FD(6420),
      GJ = FD(4664),
      BJ = FD(38370),
      LJ = FD(2342),
      SJ = FD(4494),
      fJ = FD(2227),
      nJ = FD(38390),
      qJ = FD(38392),
      IJ = FD(1319),
      cJ = FD.n(IJ),
      CJ = FD(1530),
      ZJ = FD(1477),
      VJ = FD(38400),
      bJ = FD(5448),
      TJ = FD(2335),
      iJ = FD(4117);

    function mJ() {
      const {
        t: DD
      } = (0, pD.I)(), {
        data: JD,
        failed: FD
      } = (0, TJ.e)(bJ.g, !0);
      return 0 === (null === JD || void 0 === JD ? void 0 : JD.length) || null === JD && !FD ? null : (0, QD.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, QD.jsx)("div", {
          className: "AccountSettingsLabel",
          children: DD("paymentHistory:title")
        }), null === JD && FD && (0, QD.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: DD("paymentHistory:loadFailed")
        }), null !== JD && (0, QD.jsx)("ul", {
          className: "PaymentHistoryList",
          children: JD.map((JD => (0, QD.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, QD.jsx)(iJ.d, {
              entry: JD
            }), (0, QD.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, QD.jsx)("div", {
                children: (0, iJ.h)(DD, JD)
              }), (0, QD.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(JD.at).toLocaleDateString(), "number" === typeof JD.orderId && ` \xb7 ${DD("paymentHistory:order",{orderId:JD.orderId})}`]
              })]
            })]
          }, (0, bJ.e)(JD))))
        })]
      })
    }
    var KJ = FD(38404),
      EJ = FD(5100),
      YJ = FD(1490),
      MJ = FD(1517),
      NJ = FD(1748),
      aJ = FD(6962),
      RJ = FD(1104),
      HJ = FD(1455),
      oJ = FD(1710),
      gJ = FD(3016),
      vJ = FD(38374),
      PJ = FD(38451),
      lJ = FD(6986);

    function OJ() {
      const {
        userContext: DD,
        isUserContextUpdating: JD
      } = (0, UD.b)(), {
        t: FD
      } = (0, pD.I)(), [sD, xD] = (0, kD.useState)(!1), [dD, zD] = (0, kD.useState)(null), [jD, tD] = (0, kD.useState)(null), yD = (0, gJ.b)(), hD = JD || sD, rD = sD || JD && (null === jD || void 0 === jD ? void 0 : jD.account) === DD.whamm;
      return (0, QD.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, QD.jsxs)(HD.S, {
          onClick: async function() {
            if (!sD) {
              xD(!0);
              try {
                const JD = await async function() {
                  const [JD, kD] = await Promise.all([(0, vJ.d)(), XJ(DD)]);
                  if (!yD.current) return YJ.d.ok();
                  const sD = (0, MJ.d)(DD.getPlayerName(), !uD.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await NJ.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: sD
                        }
                      },
                      subtitle: (0, QD.jsx)(PJ.c, {
                        warning: QJ(DD.hasLogin(), kD),
                        subscriptions: JD
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: kD ? FD("auth:deleteAccountTypedConfirm", {
                        playerName: sD
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return YJ.d.ok();
                  const UD = await (0, AD.postJsonWithMetricsCookiesAndJsonResponse)(`${HJ.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: eD.e.get("gameState")
                  }, {
                    retries: 3
                  }, DD.getMetricsCookies());
                  if (UD.error) return YJ.d.error(UD.error);
                  const {
                    deletion: xD
                  } = UD;
                  return await NJ.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, QD.jsx)(PJ.b, {
                      deletion: xD
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, LD.isDiscordClient)() && (0, oJ.n)("User deleted their account"), lJ.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), tD({
                    account: DD.whamm
                  }), (0, aJ.h)(DD.whamm, {
                    keepStoredGuest: !0
                  }), YJ.d.ok()
                }(), kD = JD.isError() ? JD.asError().message : null;
                zD(kD)
              } catch (JD) {
                console.error("Failed to delete account:", JD), zD(FD("auth:genericDeleteAccountError"))
              }
              xD(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: hD,
          children: [rD && (0, QD.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, QD.jsx)(gD.c, {})
          }), FD("auth:deleteAccount")]
        }), dD && (0, QD.jsx)("div", {
          className: "DeleteAccountError",
          children: dD
        })]
      })
    }

    function QJ(DD, JD) {
      return (0, LD.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : DD ? "auth:deleteAccountLossWarning" : JD ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function XJ(DD) {
      try {
        const {
          accountCreatedAt: JD
        } = await (0, RJ.i)(uJ.b.getPlayerProfile(DD, {
          lowerCaseName: DD.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== JD && Date.now() - JD >= 7 * pJ.l
      } catch (JD) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", JD), !0
      }
    }
    FD(38455);
    var wJ = FD(5205),
      WJ = FD(6373),
      AJ = FD(6366);

    function DF() {
      const {
        t: DD
      } = (0, pD.I)(), {
        data: JD,
        failed: FD
      } = (0, TJ.e)(wJ.e, !0), kD = null === JD ? null : (0, wJ.f)(JD);
      return (0, QD.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, QD.jsx)("div", {
          className: "AccountSettingsLabel",
          children: DD("settingsMenu:blockedAndIgnoredPlayers")
        }), null === kD && !FD && (0, QD.jsx)(gD.c, {}), null === kD && FD && (0, QD.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [DD("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, QD.jsx)(HD.h, {
            className: "SmallTextLight",
            onClick: () => {
              wJ.e.refresh()
            },
            children: DD("general:tryAgain")
          })]
        }), 0 === (null === kD || void 0 === kD ? void 0 : kD.length) && (0, QD.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: DD("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== kD && kD.length > 0 && (0, QD.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: kD.map((JD => {
            let {
              name: FD,
              exclusion: kD
            } = JD;
            const sD = AJ.h[kD];
            return (0, QD.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, QD.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: FD
              }), (0, QD.jsx)(HD.l, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, WJ.d)(sD, FD, {
                    chatMessage: null
                  })
                },
                children: DD(AJ.i[sD].text)
              })]
            }, FD)
          }))
        })]
      })
    }
    const JF = (0, kD.memo)((function(DD) {
      var JD;
      let {
        inGame: FD
      } = DD;
      const {
        t: sD,
        selectedLanguage: xD
      } = (0, pD.I)(), {
        hideSocialLocationFrom: dD
      } = (0, eD.p)(["hideSocialLocationFrom"]), zD = (0, fJ.usePurchasesAllowed)(), jD = (0, EJ.j)();
      (0, GJ.k)();
      const tD = (0, wD.d)(),
        {
          userContext: hD,
          isUserContextUpdating: rD
        } = (0, UD.b)(),
        GD = (0, pJ.yc)((0, pD.s)(xD.code, "general:timeLeft"), hD.superRankInfo),
        BD = null === (JD = (0, nJ.c)(!0)) || void 0 === JD ? void 0 : JD.text,
        SD = Date.now(),
        fD = (0, tJ.i)(SD),
        nD = (0, jJ.s)(SD),
        qD = (0, tJ.f)(SD),
        ID = (0, jJ.j)(fD.id),
        {
          purchasing: cD,
          error: ZD,
          purchase: VD
        } = (0, JJ.e)(FJ.c),
        bD = qD && (0, QD.jsxs)(HD.q, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, SJ.e)({
              productId: nD.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, QD.jsx)(jJ.h, {}), sD(ID.giftKey)]
        }),
        TD = (0, jJ.i)(hD.getPlayerRanks(), SD),
        iD = (0, jJ.n)(hD.superRankInfo, SD),
        mD = (0, hJ.d)(),
        KD = (0, rJ.b)(null !== iD && void 0 !== iD ? iD : SD, "superRankEnds:settingsLine"),
        ED = fD.id !== zJ.r.id || (0, pJ.Qc)(hD.superRankInfo),
        YD = ED && !TD && (0, pJ.Qc)(hD.superRankInfo) ? hD.superRankInfo : null,
        MD = GD ? sD("general:timeLeft", {
          time: GD
        }) : !(ED && zD) && BD,
        [ND, aD] = (0, kD.useState)(!1),
        RD = (0, kD.useRef)(null);
      (0, WD.c)(RD, FD);
      const vD = (0, UJ.d)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        lD = hD !== AD.NULL_USER_CONTEXT && !hD.isLoggedIn(),
        OD = lD && 0 !== (null === vD || void 0 === vD ? void 0 : vD.length),
        XD = lD && !hD.hasLogin(),
        [IJ, bJ] = (0, kD.useState)([]),
        [TJ, iJ] = (0, kD.useState)(!1),
        YJ = hD.playerHasRank("youtuber"),
        MJ = (0, kD.useCallback)((() => uJ.b.getPlayerProfile(hD, {
          lowerCaseName: hD.getPlayerName().toLowerCase()
        }).then((DD => {
          bJ(DD.socialLinks)
        })).catch((DD => {
          console.error("Failed to refresh social links", DD)
        }))), [hD]);
      return (0, kD.useEffect)((() => {
        const DD = setInterval(tD, 1e3);
        return () => {
          clearInterval(DD)
        }
      }), [tD]), (0, kD.useEffect)((() => {
        if (!YJ || rD) return;
        let DD = !1;
        return iJ(!0), bJ([]), uJ.b.getPlayerProfile(hD, {
          lowerCaseName: hD.getPlayerName().toLowerCase()
        }).then((JD => {
          DD || bJ(JD.socialLinks)
        })).catch((DD => {
          console.error("Failed to load social links", DD)
        })).finally((() => {
          DD || iJ(!1)
        })), () => {
          DD = !0
        }
      }), [YJ, rD, hD]), (0, QD.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [FD && (0, QD.jsx)(CJ.e, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: sD("settingsMenu:accountSettingsInGameWarning")
        }), (0, QD.jsxs)("div", {
          ref: RD,
          className: cJ()("AccountSettingsLockable", {
            AccountSettingsLocked: FD
          }),
          "data-pad-ignore": FD || void 0,
          children: [(0, QD.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, QD.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [sD("homePage:discordNamePopupTitle"), (0, QD.jsxs)(kJ.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, sJ.k)({
                  name: hD.getPlayerName()
                }),
                onClick: () => {
                  yD.d.close()
                },
                children: [(0, QD.jsx)(oD.e, {
                  name: "arrow-up-right-from-square"
                }), " ", sD("profileCard:viewProfile")]
              })]
            }), (0, QD.jsx)(dJ.d, {})]
          }), (0, QD.jsx)(PD.d, {
            label: (() => {
              if ((0, ZJ.k)(dD)) {
                const DD = (0, pD.s)(xD.code, "general:timeLeft"),
                  JD = (0, pJ.hb)(DD, Date.now(), dD + ZJ.h);
                return `${sD("settingsMenu:hideSocialLocation")} (${sD("general:timeLeft",{time:JD})})`
              }
              return sD("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const DD = !(0, ZJ.k)(dD);
              (0, CD.reportAnalyticsClick)({
                id: "social.hide_location",
                value: DD ? "on" : "off"
              }), aD(!0), uJ.b.setHideSocialLocation(hD, DD).then((() => {
                eD.e.set({
                  hideSocialLocationFrom: DD ? Date.now() : null
                })
              })).finally((() => {
                aD(!1)
              }))
            },
            checked: (0, ZJ.k)(dD),
            disabled: ND
          }), YJ && (0, QD.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, QD.jsx)("div", {
              className: "AccountSettingsLabel",
              children: sD("settingsMenu:socialLinks")
            }), TJ && (0, QD.jsx)(gD.c, {}), !TJ && (0, QD.jsx)(VJ.c, {
              socialLinks: IJ,
              editable: !0,
              userContext: hD,
              onLinksUpdated: MJ
            })]
          }), (0, QD.jsxs)("div", {
            className: "SettingBox",
            children: [(0, QD.jsx)("div", {
              className: "AccountSettingsLabel",
              children: sD(OD ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, QD.jsx)(xJ.c, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), (0, DJ.f)(hD) && (0, QD.jsxs)(QD.Fragment, {
              children: [(0, QD.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, QD.jsx)(DJ.d, {
                className: "AccountSettingsSignedInButton"
              })]
            })]
          }), null !== YD && (0, QD.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, QD.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, QD.jsx)(jJ.e, {
                tierId: YD.tier
              })
            }), (0, QD.jsx)(BJ.b, {})]
          }), !TD && zD && (0, QD.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, QD.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, QD.jsx)(jJ.e, {
                tierId: fD.id
              })
            }), null !== iD && (0, QD.jsx)(eJ.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: iD,
              timeLeft: mD ? KD : void 0
            }), (0, QD.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, QD.jsxs)(HD.q, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, LJ.m)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, QD.jsx)(jJ.h, {}), sD(null !== iD ? "store:upgradeToHyperRank" : ID.getKey)]
              }), null !== iD && (0, QD.jsx)(yJ.e, {
                className: "AccountSettingsHyperRankProlong"
              }), bD]
            }), (0, QD.jsx)(EJ.d, {
              ...jD
            })]
          }), TD && (0, QD.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, QD.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, QD.jsx)(jJ.e, {
                tierId: fD.id
              }), MD && (0, QD.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", MD, ")"]
              })]
            }), ED && (0, QD.jsx)(BJ.b, {}), zD && qD && (0, QD.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, pJ.Qc)(hD.superRankInfo) && (0, QD.jsx)(qJ.b, {
                subscribable: fD.id === zJ.d.id,
                days: nD.product.days,
                price: nD.price,
                buying: cD,
                onBuyDays: () => {
                  VD(nD.id, "accountSettings")
                }
              }), bD]
            }), ZD && (0, QD.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: sD(ZD)
            }), (0, QD.jsx)(EJ.d, {
              ...jD
            })]
          }), (0, QD.jsx)(KJ.c, {}), (0, QD.jsx)(mJ, {}), uD.featureFlags.useSocialFeatures && (0, QD.jsx)(DF, {}), (0, QD.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, QD.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, QD.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: sD(FF(XD, OD))
              }), (0, LD.isDiscordClient)() && (0, QD.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: sD("auth:discordActivityKickWarning")
              }), (0, QD.jsx)(OJ, {})]
            }), (0, QD.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: sD(XD ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function FF(DD, JD) {
      return DD ? JD ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var kF = FD(38459);

    function sF(DD) {
      return `${Math.round(100*DD)}%`
    }
    const UF = (0, kD.memo)((function() {
      const {
        t: DD
      } = (0, pD.I)(), {
        soundVolume: JD,
        musicVolume: FD,
        clientEscMenuOptions: kD
      } = (0, eD.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, QD.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, QD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, QD.jsx)(PD.f, {
            name: DD("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: FD,
            onChange: DD => {
              eD.e.set({
                musicVolume: Math.round(100 * DD) / 100
              })
            },
            format: sF
          }), (0, QD.jsx)(PD.f, {
            name: DD("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: JD,
            onChange: DD => {
              eD.e.set({
                soundVolume: Math.round(100 * DD) / 100
              })
            },
            format: sF
          })]
        }), (0, QD.jsx)(PD.d, {
          label: DD("settingsMenu:showSoundDirections"),
          checked: kD.showSoundDirections,
          onClick: DD => {
            eD.e.setClientEscMenuOptions({
              showSoundDirections: DD
            })
          },
          circleInfoText: DD("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var xF = FD(1080),
      dF = FD(38516),
      uF = FD(4398),
      pF = FD(38524),
      zF = FD(3193);
    const jF = {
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
      tF = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function eF(DD) {
      let {
        setting: JD,
        value: FD
      } = DD;
      const {
        t: sD
      } = (0, pD.I)(), UD = (0, gJ.b)(), [xD, dD] = (0, kD.useState)(null), [uD, zD] = (0, kD.useState)(!1), [jD, tD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        "remindersOn" === JD && (0, zF.f)().then((DD => {
          UD.current && tD((() => DD))
        }), (DD => {
          console.error("Couldn't tell whether this device can take push notifications:", DD)
        }))
      }), [JD, UD]), (0, QD.jsx)(PD.d, {
        className: cJ()({
          DailyDropSettingFailed: uD
        }),
        label: sD(tF[JD].label),
        checked: null !== xD && void 0 !== xD ? xD : FD,
        note: uD ? sD("dailyDrop:settingFailed") : void 0,
        onClick: DD => {
          null === xD && (dD(DD), zD(!1), DD && null !== jD && jD().catch((DD => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", DD)
          })), (0, uF.t)("daily_drop.setting", `${tF[JD].reportAs}_${DD?"on":"off"}`), "remindersOn" === JD && (0, pF.i)(), (0, uF.v)("hidden" === JD ? {
            hidden: DD
          } : {
            remindersOn: DD
          }).catch((DD => {
            console.error(`Failed to save the Lucky Skin Block's ${JD} setting:`, DD), UD.current && zD(!0)
          })).finally((() => {
            UD.current && dD(null)
          })))
        }
      })
    }
    const yF = (0, kD.memo)((function() {
      const {
        t: DD
      } = (0, pD.I)(), {
        clientEscMenuOptions: JD
      } = (0, eD.p)(["clientEscMenuOptions"]), {
        userContext: FD
      } = (0, UD.b)(), kD = FD.dailyDrop;
      return (0, QD.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [uD.featureFlags.useSocialFeatures && (0, QD.jsx)(PD.e, {
          label: DD("notificationSettings:friendRequests"),
          options: xF.d.map((JD => ({
            value: JD,
            label: DD(jF[JD].label)
          }))),
          value: JD.friendRequestNotifications,
          onChange: DD => {
            eD.e.setClientEscMenuOptions({
              friendRequestNotifications: DD
            })
          },
          circleInfoText: (0, QD.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: xF.d.map((JD => (0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("b", {
                children: DD(jF[JD].label)
              }), ": ", DD(jF[JD].info)]
            }, JD)))
          })
        }), uD.featureFlags.useSocialFeatures && (0, QD.jsx)(PD.d, {
          label: DD("settingsMenu:showFriendOnlineToasts"),
          checked: JD.showFriendOnlineToasts,
          onClick: DD => {
            eD.e.setClientEscMenuOptions({
              showFriendOnlineToasts: DD
            })
          }
        }), null !== kD && (0, QD.jsxs)(QD.Fragment, {
          children: [(0, QD.jsx)(eF, {
            setting: "remindersOn",
            value: kD.remindersOn
          }), (0, QD.jsx)(eF, {
            setting: "hidden",
            value: kD.hidden
          })]
        }), (0, QD.jsx)(dF.d, {})]
      })
    }));
    var hF = FD(870),
      rF = FD(987),
      GF = FD(1040),
      BF = FD(5597),
      LF = FD(5589),
      SF = FD(22),
      fF = FD(38529),
      nF = FD(38535),
      qF = FD(38551),
      IF = FD(6695),
      cF = FD(38566),
      CF = FD(38573),
      ZF = FD(38580),
      VF = FD(27);

    function bF(DD) {
      var JD, sD, UD;
      let {
        minChunkAddDist: xD,
        getValue: zD,
        onChange: jD,
        setApplySettingsCallback: tD
      } = DD;
      const {
        t: yD
      } = (0, pD.I)(), {
        clientEscMenuOptions: hD
      } = (0, eD.p)(["clientEscMenuOptions", "showDistantNametags"]), [, LD] = (0, kD.useReducer)((DD => DD + 1), 0);
      (0, rD.f)("updatedChunkLoadDist", LD);
      const fD = (0, kD.useRef)(hD.antiAliasing),
        nD = (0, kD.useRef)(hD.useWebGpu),
        [qD, cD] = (0, kD.useState)(null),
        [CD, ZD] = (0, kD.useState)(!1),
        [VD, bD] = (0, kD.useState)((() => (0, LF.g)(uD.featureFlags.settings.canUseShaderPacks))),
        [TD] = (0, kD.useState)((() => eD.e.isWebGpuDefaultOff())),
        [iD] = (0, kD.useState)(rF.l),
        [mD] = (0, kD.useState)(GF.l),
        [KD] = (0, kD.useState)((() => !0 === VF.h.getItem(GD.sc)));
      (0, kD.useEffect)((() => {
        let DD = !1;
        return (0, uD.hasUsableWebGpuAdapter)().then((async JD => {
          const FD = !JD && await (0, ZF.i)();
          DD || (cD(JD || FD), ZD(FD))
        })), (0, LF.m)(uD.featureFlags.settings.canUseShaderPacks) && (0, BF.i)().then((async JD => {
          const kD = null !== JD && await async function(DD) {
            const [{
              isShaderPackActive: JD
            }, {
              loadPageShaderPackCompiler: kD
            }] = await Promise.all([FD.e(189).then((() => FD(9517))), Promise.all([FD.e(107), FD.e(182)]).then((() => FD(9478)))]);
            return JD(DD, await kD())
          }(JD);
          DD || bD(kD)
        })), () => {
          DD = !0
        }
      }), []);
      const ED = (!(VD && !KD) || !CD) && qD,
        YD = (0, nF.e)(hD.useWebGpu, ED, VD, TD, iD, mD),
        MD = (0, dD.n)("lightingOverride"),
        ND = !(0, BD.B)(MD);
      let aD = "settingsMenu:enableLighting";
      ND && (aD = MD ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const RD = DD => {
          var JD, FD;
          const kD = null !== (JD = DD.antiAliasing) && void 0 !== JD ? JD : hD.antiAliasing,
            sD = null !== (FD = DD.useWebGpu) && void 0 !== FD ? FD : hD.useWebGpu,
            UD = kD !== fD.current || sD !== nD.current;
          tD(UD ? PD.g : null)
        },
        HD = (0, dD.n)("fogChunkDistanceOverride"),
        oD = (0, dD.n)("fogBlockDistanceOverride"),
        gD = !(0, BD.B)(HD) || !(0, BD.B)(oD),
        vD = gD ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [OD, XD] = (0, SD.b)(xD),
        [wD, WD] = (0, CF.e)(xD),
        AD = yD("settingsMenu:chunkLoadDistanceDeviceLimit"),
        DJ = Math.min(null !== (JD = zD("chunkHorizAddDist")) && void 0 !== JD ? JD : xD[0], wD),
        [JJ] = (0, kD.useState)((() => (0, ID.n)("chunkHorizAddDist"))),
        [FJ] = (0, kD.useState)((() => (0, ID.n)("chunkVertAddDist"))),
        kJ = !gD && (0, ID.e)(hD, DJ);
      return (0, QD.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, QD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, QD.jsx)(PD.f, {
            name: yD("settingsMenu:horizontalChunkLoadDistance"),
            min: xD[0],
            max: OD,
            selectableMax: wD,
            cappedNote: AD,
            cappedNoteOnPush: !0,
            formatLabel: (0, ID.k)(wD, JJ, xD),
            step: 1,
            initValue: DJ,
            onChange: DD => {
              !0 === zD("showFog") && DD < zD("fogChunkDistance") && jD("fogChunkDistance", DD), jD("chunkHorizAddDist", DD, JJ.toSave(DD, wD, xD)), SF.h.zj("updatedChunkLoadDist")
            },
            circleInfoText: yD("settingsMenu:chunkLoadDistanceInfo")
          }), (0, QD.jsx)(PD.f, {
            name: yD("settingsMenu:verticalChunkLoadDistance"),
            min: xD[1],
            max: XD,
            selectableMax: WD,
            cappedNote: AD,
            cappedNoteOnPush: !0,
            formatLabel: (0, ID.k)(WD, FJ, xD),
            step: 1,
            initValue: Math.min(null !== (sD = zD("chunkVertAddDist")) && void 0 !== sD ? sD : xD[1], WD),
            onChange: DD => {
              jD("chunkVertAddDist", DD, FJ.toSave(DD, WD, xD)), SF.h.zj("updatedChunkLoadDist")
            },
            circleInfoText: yD("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, QD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, QD.jsx)(PD.d, {
            label: yD(vD),
            checked: hD.showFog,
            onClick: DD => {
              eD.e.setClientEscMenuOptions({
                showFog: DD
              })
            },
            disabled: gD,
            className: cJ()({
              SettingBoxWarning: kJ
            })
          }), (0, QD.jsx)(PD.f, {
            name: yD("settingsMenu:fogChunkDistance"),
            min: xD[0],
            max: hF.g.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (UD = hD.fogChunkDistance) && void 0 !== UD ? UD : xD[0],
            onChange: DD => {
              eD.e.setClientEscMenuOptions({
                fogChunkDistance: DD
              }), SF.h.zj("fogChunkDistanceChanged", DD)
            },
            circleInfoText: yD("settingsMenu:fogChunkDistanceInfo"),
            disabled: gD || !1 === zD("showFog"),
            className: cJ()({
              SettingBoxWarning: kJ
            })
          }), kJ && (0, QD.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: yD("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, QD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, QD.jsx)(fF.d, {}), (0, QD.jsx)(qF.b, {})]
        }), (0, QD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, QD.jsx)(PD.d, {
            label: yD("settingsMenu:chunkFadeIn"),
            checked: hD.chunkFadeIn,
            onClick: DD => {
              eD.e.setClientEscMenuOptions({
                chunkFadeIn: DD
              })
            },
            circleInfoText: yD("settingsMenu:chunkFadeInInfo")
          }), lD.devTools.supports("chunkBorders") && (0, QD.jsx)(PD.d, {
            label: yD("settingsMenu:showChunkBorders"),
            checked: hD.showChunkBorders,
            onClick: DD => {
              eD.e.setClientEscMenuOptions({
                showChunkBorders: DD
              })
            },
            circleInfoText: yD("settingsMenu:showChunkBordersInfo")
          }), (0, QD.jsx)(PD.d, {
            label: yD(aD),
            checked: hD.enableLighting,
            onClick: DD => {
              eD.e.setClientEscMenuOptions({
                enableLighting: DD
              })
            },
            disabled: ND
          }), (0, QD.jsx)(PD.d, {
            label: yD("settingsMenu:disableViewBobbing"),
            checked: hD.disableBobbing,
            onClick: DD => {
              eD.e.setClientEscMenuOptions({
                disableBobbing: DD
              })
            },
            circleInfoText: yD("settingsMenu:disableViewBobbingInfo")
          }), (0, QD.jsx)(PD.d, {
            label: yD("settingsMenu:antiAliasing"),
            checked: hD.antiAliasing,
            onClick: DD => {
              RD({
                antiAliasing: DD
              }), (0, IF.f)("antiAliasing"), eD.e.setClientEscMenuOptions({
                antiAliasing: DD
              })
            },
            circleInfoText: yD("settingsMenu:antiAliasingInfo")
          }), (0, QD.jsx)(PD.d, {
            label: yD("settingsMenu:pixelSmoothing"),
            checked: hD.pixelSmoothing,
            onClick: DD => {
              eD.e.setClientEscMenuOptions({
                pixelSmoothing: DD
              })
            },
            circleInfoText: yD("settingsMenu:pixelSmoothingInfo")
          }), (0, QD.jsx)(PD.d, {
            label: yD("settingsMenu:distantNametags"),
            checked: (0, cF.d)(),
            onClick: DD => {
              eD.e.set({
                showDistantNametags: DD
              })
            },
            circleInfoText: yD("settingsMenu:distantNametagsInfo")
          }), (0, QD.jsx)(PD.d, {
            label: yD(YD.translationKey),
            checked: YD.checked,
            onClick: DD => {
              RD({
                useWebGpu: DD
              }), eD.e.setWebGpuSettingByToggle(DD)
            },
            circleInfoText: yD("settingsMenu:newWebGpuInfo"),
            disabled: YD.disabled
          })]
        })]
      })
    }
    var TF = FD(12112),
      iF = (FD(38583), FD(38585)),
      mF = FD(12132),
      KF = FD(38587),
      EF = FD(38599),
      YF = FD(38608),
      MF = FD(38631),
      NF = FD(38636),
      aF = FD(38652);
    let RF = "sky";

    function HF() {
      const {
        t: DD
      } = (0, pD.I)(), {
        isTouchScreen: JD,
        gameState: FD,
        clientEscMenuOptions: sD
      } = (0, eD.p)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), UD = (0, aF.k)(), [xD, dD] = (0, kD.useState)(RF), uD = DD => {
        RF = DD, dD(DD)
      }, [zD, jD] = (0, kD.useState)(!1);
      return (0, QD.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, QD.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, QD.jsx)(MF.d, {
            className: "CrosshairPreviewStage",
            settings: UD,
            touch: JD,
            backdrop: xD,
            label: DD("crosshairSettings:preview"),
            children: (0, QD.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, QD.jsx)(YF.d, {
                backdrop: xD,
                onChange: uD
              }), (0, QD.jsxs)(HD.X, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  jD(!0)
                },
                children: [(0, QD.jsx)(oD.e, {
                  name: "expand"
                }), " ", DD("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, QD.jsx)("div", {
          className: "SettingBox",
          children: (0, QD.jsx)(YF.h, {
            settings: UD,
            touch: JD,
            backdrop: xD,
            onChange: aF.f
          })
        }), (0, QD.jsx)(NF.b, {
          settings: UD,
          onChange: aF.f
        }), JD && (0, QD.jsx)(mF.b, {
          note: (0, iF.d)(JD, sD.touchActionButtons) ? DD("crosshairSettings:touchNote") : void 0
        }), (0, QD.jsx)(KF.c, {
          settings: UD,
          onChange: aF.f
        }), zD && (0, QD.jsx)(EF.c, {
          settings: UD,
          touch: JD,
          backdrop: xD,
          onBackdrop: uD,
          inGame: "inGame" === FD,
          onChange: aF.f,
          onClose: () => {
            jD(!1)
          }
        })]
      })
    }
    var oF = FD(12124),
      gF = FD(7757),
      vF = FD(38654),
      PF = FD(38253),
      lF = (FD(38671), FD(38249)),
      OF = FD(2114),
      QF = FD(5051),
      XF = FD(4850),
      wF = FD(38678),
      WF = FD(38681),
      AF = FD(38683),
      Dk = FD(38685);

    function Jk(DD, JD, FD) {
      return DD.attachmentsRefused && JD > 0 ? "feedback:sentWithoutAttachments" : DD.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : WF.m[FD]
    }

    function Fk(DD) {
      let {
        onSent: JD
      } = DD;
      const {
        t: FD
      } = (0, pD.I)(), {
        gameState: sD
      } = (0, eD.p)(["gameState"]), UD = (0, lF.r)(), [xD] = (0, kD.useState)(wF.f), {
        opened: dD
      } = xD, [uD, zD] = (0, kD.useState)(dD.kind), [jD, tD] = (0, kD.useState)(dD.categories), [yD, hD] = (0, kD.useState)(dD.severities), [rD, GD] = (0, kD.useState)(dD.text), [BD, LD] = (0, kD.useState)(dD.game), [SD, fD] = (0, kD.useState)([]), [nD, qD] = (0, kD.useState)(!1), [ID, cD] = (0, kD.useState)(null), [CD, ZD] = (0, kD.useState)(0), VD = (0, kD.useRef)(!0), bD = (0, kD.useRef)(!1), TD = (0, kD.useRef)(dD);
      TD.current = {
        kind: uD,
        categories: jD,
        severities: yD,
        text: rD,
        game: BD
      }, (0, kD.useEffect)((() => () => {
        VD.current = !1, bD.current || (0, wF.j)(TD.current, xD)
      }), [xD]);
      const iD = "bug" === uD,
        mD = jD[uD],
        KD = yD[uD],
        ED = rD.trim(),
        YD = ED.length >= UD.minTextLength,
        MD = null !== mD && YD && !nD,
        ND = "inGame" !== sD,
        aD = (0, AF.e)(),
        RD = (0, WF.k)(UD),
        oD = async () => {
          if (null === mD || !MD) return;
          qD(!0), cD(null);
          const DD = BD.trim(),
            FD = {
              kind: uD,
              category: mD,
              ...null === KD ? {} : {
                severity: KD
              },
              text: ED,
              files: SD,
              ...ND && "" !== DD ? {
                game: DD
              } : {}
            },
            kD = TD.current;
          let sD;
          bD.current = !0, (0, wF.m)(kD, xD.owner);
          try {
            sD = await (0, lF.z)(FD)
          } catch (pD) {
            console.warn("The feedback form's report threw", pD), sD = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === sD.ok) return (0, wF.b)(kD), OF.h.showMessage({
            translationKey: Jk(sD, SD.length, uD)
          }), void JD();
          if (!VD.current) {
            const DD = "disabled" === sD.reason ? "feedback:disabled" : (0, wF.e)(kD) ? "feedback:failedKept" : "feedback:failed";
            return void OF.h.showMessage({
              translationKey: DD
            })
          }
          const dD = function(DD, JD) {
            switch (DD.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, WF.l)(DD.refusal, JD);
              default:
                return "feedback:failed"
            }
          }(sD, UD);
          bD.current = !1, qD(!1), cD(dD)
        }, gD = iD ? lF.i.map((DD => ({
          value: DD,
          label: FD(WF.d[DD])
        }))) : lF.l.map((DD => ({
          value: DD,
          label: FD(WF.g[DD])
        })));
      return (0, QD.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, QD.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: nD,
          children: (0, QD.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, QD.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, QD.jsx)(XF.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: FD("feedback:title"),
                options: lF.p.map((DD => ({
                  value: DD,
                  label: FD(WF.j[DD])
                }))),
                value: uD,
                onChange: zD
              })
            }), (0, QD.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, QD.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: FD("feedback:type")
              }), (0, QD.jsx)(QF.e, {
                options: gD,
                value: null !== mD && void 0 !== mD ? mD : "",
                placeholder: FD("feedback:chooseType"),
                disabled: nD,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: DD => {
                  if (iD && "social" === DD.value) return ZD(CD + 1), void(0, Dk.b)(sD);
                  tD(iD ? {
                    ...jD,
                    bug: DD.value
                  } : {
                    ...jD,
                    feedback: DD.value
                  })
                }
              }, `${uD}-${CD}`)]
            }), (0, QD.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, QD.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: FD(WF.r[uD])
              }), (0, QD.jsx)(XF.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: FD(WF.r[uD]),
                options: lF.u.map((DD => ({
                  value: DD,
                  label: FD(WF.q[uD][DD])
                }))),
                value: KD,
                onChange: DD => {
                  hD({
                    ...yD,
                    [uD]: DD
                  })
                }
              })]
            }), ND && (0, QD.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, QD.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: FD("general:game")
              }), (0, QD.jsx)(vD.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: dD.game,
                placeholderText: FD("feedback:gamePlaceholder"),
                ariaLabel: FD("feedback:gamePlaceholder"),
                onValueChange: LD
              })]
            }), (0, QD.jsx)(vD.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: UD.maxTextLength,
              defaultValue: dD.text,
              placeholderText: FD(WF.e[uD]),
              ariaLabel: FD(WF.e[uD]),
              onValueChange: GD
            }), (0, QD.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, QD.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!YD && FD("feedback:tooShort", RD), YD && null === mD && FD("feedback:chooseTypeToSend")]
              }), (0, QD.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${rD.length} / ${UD.maxTextLength}`
              })]
            }), aD && (0, QD.jsx)(AF.b, {
              files: SD,
              onChange: fD,
              limits: UD,
              disabled: nD
            }), iD && (0, QD.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: FD("feedback:playerReportNote")
            })]
          })
        }), null !== ID && (0, QD.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: FD(ID, RD)
        }), (0, QD.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, QD.jsx)(HD.h, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              oD()
            },
            disabled: !MD,
            loading: nD,
            children: FD("feedback:send")
          })
        })]
      })
    }

    function kk() {
      const [DD, JD] = (0, kD.useState)(0);
      return (0, kD.useEffect)((() => {
        (0, PF.b)()
      }), []), (0, QD.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, QD.jsx)(Fk, {
          onSent: () => {
            JD((DD => DD + 1))
          }
        }, DD)
      })
    }

    function sk() {
      return Promise.all([FD.e(107), FD.e(182), FD.e(181), FD.e(137), FD.e(190)]).then((() => FD(44731))).then((DD => ({
        default: DD.ShaderPackCategory
      })), (DD => (console.error("Failed to load the shader pack settings", DD), {
        default: Uk
      })))
    }

    function Uk() {
      const {
        t: DD
      } = (0, pD.I)();
      return (0, QD.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: DD("shaderPack:tabLoadFailed")
      })
    }
    const xk = (0, kD.lazy)((() => FD.e(354).then((() => FD(44722))).then((DD => ({
        default: DD.BloxdInformation
      }))))),
      dk = (0, kD.lazy)(sk);

    function uk() {
      const DD = new Date,
        JD = 6 * (DD.getMonth() + DD.getDate()) % GD.w.length;
      return [...GD.w, ...GD.w].slice(JD, JD + 6)
    }

    function pk() {
      const {
        t: DD
      } = (0, pD.I)(), [JD] = (0, kD.useState)(uk);
      return (0, QD.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, QD.jsxs)("div", {
          className: "SettingBox",
          children: [(0, QD.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: DD("settingsMenu:unblockedDomainsDescription")
          }), (0, QD.jsx)("div", {
            className: "AlternativeDomainsList",
            children: JD.map((DD => (0, QD.jsxs)(HD.h, {
              onClick: () => {
                window.open(`https://${DD}`)
              },
              children: [(0, QD.jsx)(oD.e, {
                name: "arrow-up-right-from-square"
              }), " ", DD]
            }, DD)))
          })]
        })
      })
    }
    const zk = (0, kD.memo)((function(DD) {
      let {
        tab: JD,
        inGame: FD,
        minChunkAddDist: sD,
        setApplySettingsCallback: UD
      } = DD;
      switch (JD) {
        case "account":
          return (0, QD.jsx)(JF, {
            inGame: FD
          });
        case "general":
          return (0, QD.jsx)(kF.d, {
            inGame: FD
          });
        case "audio":
          return (0, QD.jsx)(UF, {});
        case "notifications":
          return (0, QD.jsx)(yF, {});
        case "graphics":
          return (0, QD.jsx)(bF, {
            minChunkAddDist: sD,
            getValue: ID.g,
            onChange: ID.q,
            setApplySettingsCallback: UD
          });
        case "texturePack":
          return (0, QD.jsx)(gF.d, {});
        case "Ct":
          return (0, QD.jsx)(kD.Suspense, {
            fallback: (0, QD.jsx)(gD.c, {}),
            children: (0, QD.jsx)(dk, {
              setApplySettingsCallback: UD
            })
          });
        case "controls":
          return (0, QD.jsx)(TF.e, {});
        case "crosshair":
          return (0, QD.jsx)(HF, {});
        case "controller":
          return (0, QD.jsx)(oF.d, {});
        case "information":
          return (0, QD.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, QD.jsx)("div", {
              className: "SettingBox",
              children: (0, QD.jsx)(kD.Suspense, {
                fallback: null,
                children: (0, QD.jsx)(xk, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, QD.jsx)(pk, {});
        case "replayViewer":
          return (0, QD.jsx)(vF.b, {});
        case "developerTools":
          return (0, QD.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, QD.jsx)(XD, {
              setApplySettingsCallback: UD
            })
          });
        case "feedback":
          return (0, QD.jsx)(kk, {})
      }
    }));

    function jk(DD) {
      return DD ? "general" : "account"
    }
    const tk = new Map,
      ek = [2, 2],
      yk = (0, kD.memo)((function(DD) {
        let {
          show: JD
        } = DD;
        const {
          gameState: FD,
          openSettingsCategory: sD
        } = (0, eD.p)(["gameState", "openSettingsCategory"]), {
          userContext: cD
        } = (0, UD.b)(), {
          t: ZD
        } = (0, pD.I)(), bD = (0, ND.c)(), TD = (0, kD.useContext)(aD.i).tabs, [iD, KD] = (0, kD.useState)(null), ED = (0, kD.useRef)(null), oD = (0, dD.n)("minChunkAddDist"), gD = "inGame" === FD, [vD, PD] = (0, kD.useState)({
          tab: jk(gD),
          seq: 0
        }), lD = (0, kD.useRef)(0), [OD, XD] = (0, kD.useState)(null), wD = (0, kD.useRef)(OD);
        wD.current = OD;
        const [WD, AD] = (0, kD.useState)(!1), DJ = (0, kD.useRef)(null), JJ = (0, rD.i)(tD.j, (0, tD.b)()), FJ = (DD, JD, FD) => {
          switch (DD) {
            case "replayViewer":
              return gD;
            case "developerTools":
              return (0, xD.i)(cD);
            case "texturePack":
              return uD.featureFlags.settings.canChangeTexturePack;
            case "Ct":
              return uD.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return uD.featureFlags.useSocialFeatures || null !== cD.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== LD.siteUsed;
            case "controller":
              return uD.featureFlags.useControllerSupport && (JJ || "controller" === JD);
            case "feedback":
              return FD;
            default:
              return !0
          }
        }, kJ = vD.tab, sJ = Object.keys(nD.d).filter((DD => FJ(DD, kJ, bD || WD))), UJ = sJ.includes(kJ) ? kJ : jk(gD), [xJ, dJ] = (0, kD.useState)(!1);
        if (xJ !== JD && (dJ(JD), lD.current++, JD)) {
          const DD = eD.e.get("openSettingsCategory");
          DJ.current = DD, AD(bD);
          const JD = (0, qD.j)() ? tk.get(gD) : void 0,
            FD = null !== DD && void 0 !== DD ? DD : JD;
          PD({
            tab: void 0 !== FD && FJ(FD, FD, bD) ? FD : jk(gD),
            seq: vD.seq + 1
          }), XD(null)
        }(0, rD.f)("toggleFullCoordinateOverlay", (() => {
          const DD = (0, ID.g)("showCoordinates") && (0, ID.g)("showChunkCoordinates") && (0, ID.g)("showFPS");
          (0, ID.q)("showCoordinates", !DD), (0, ID.q)("showChunkCoordinates", !DD), (0, ID.q)("showFPS", !DD)
        }));
        const uJ = null !== iD && void 0 !== iD ? iD : TD;
        (0, kD.useEffect)((() => {
          if (JD && null !== uJ) return function(DD) {
            if (VD) return () => {};
            let JD = null,
              FD = null;
            const kD = () => {
                var DD;
                null !== FD && (clearTimeout(FD), FD = null), null === (DD = JD) || void 0 === DD || DD.disconnect(), JD = null
              },
              sD = () => {
                const JD = mD(DD);
                null !== JD && (VD = !0, kD(), (0, CD.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: MD(window.location.hostname, YD(JD))
                }))
              };
            return FD = setTimeout((() => {
              FD = null, sD(), VD || (JD = new MutationObserver(sD), JD.observe(DD, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), kD
          }(uJ)
        }), [JD, uJ]), (0, kD.useLayoutEffect)((() => {
          null !== ED.current && (ED.current.scrollTop = 0)
        }), [vD.seq]), (0, kD.useEffect)((() => {
          if ((0, BD.B)(oD)) return;
          const [DD, JD] = (0, jD.e)(), [FD, kD] = (0, SD.b)(oD), sD = (0, fD.h)(oD[0], DD, FD), UD = (0, fD.h)(oD[1], JD, kD);
          zD.gameBridge.send("setChunkAddDistance", {
            horizontal: sD,
            vertical: UD
          })
        }), [oD]);
        const pJ = (0, kD.useCallback)((DD => {
            XD((() => DD))
          }), []),
          zJ = (0, kD.useRef)(!1),
          jJ = (0, kD.useCallback)((async () => {
            const DD = wD.current;
            if (null !== DD) {
              wD.current = null, XD(null), zJ.current = !0;
              try {
                await DD()
              } finally {
                zJ.current = !1
              }
            }
          }), []),
          tJ = (0, kD.useCallback)((async DD => {
            tk.set(gD, DD);
            const JD = ++lD.current;
            DD !== UJ && await jJ(), JD === lD.current && PD((JD => ({
              tab: DD,
              seq: JD.seq + 1
            })))
          }), [gD, UJ, jJ]);
        return (0, kD.useEffect)((() => {
          if (null !== sD) {
            if (eD.e.set({
                openSettingsCategory: null
              }), DJ.current === sD) return DJ.current = null, void tk.set(gD, sD);
            tJ(sD)
          }
        }), [sD, gD, tJ]), (0, kD.useEffect)((() => {
          if (JD) return yD.d.registerStepBack((() => !!zJ.current || null !== wD.current && (jJ().then((() => {
            (0, hD.y)(yD.d.stack()) === GD.n.SETTINGS && yD.d.back()
          })), !0)))
        }), [JD, jJ]), JD ? (0, QD.jsx)(RD.g, {
          tabs: sJ.map((DD => ({
            value: DD,
            icon: nD.d[DD].icon,
            label: ZD(nD.d[DD].displayName)
          }))),
          value: UJ,
          ariaLabel: ZD("general:settings"),
          swipeable: !0,
          tabsRef: KD,
          tallTabs: !0,
          onChange: DD => {
            tJ(DD)
          },
          children: (0, QD.jsx)("div", {
            ref: ED,
            className: "SettingsMenu",
            children: (0, QD.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, QD.jsx)(zk, {
                tab: UJ,
                inGame: gD,
                minChunkAddDist: null !== oD && void 0 !== oD ? oD : ek,
                setApplySettingsCallback: pJ
              }, UJ), null !== OD && (0, QD.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, QD.jsx)(HD.h, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    jJ()
                  },
                  children: ZD("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var hk = FD(38694),
      rk = FD(38704),
      Gk = FD(6738),
      Bk = FD(6159),
      Lk = FD(6264),
      Sk = FD(38710),
      fk = FD(38792),
      nk = FD(2458),
      qk = FD(1331),
      Ik = (FD(38702), FD(38795)),
      ck = FD(4168),
      Ck = FD(38277);
    const Zk = (0, kD.lazy)((() => Promise.resolve().then((() => FD(6969))).then((DD => DD.inGameUiLoaded().then((() => ({
        default: DD.Lobbyleaderboard
      }))))))),
      Vk = (0, kD.lazy)((() => Promise.all([FD.e(324), FD.e(356), FD.e(351)]).then((() => FD(44755))).then((DD => ({
        default: DD.LobbyManageView
      })))));

    function bk(DD) {
      let {
        show: JD
      } = DD;
      return JD ? (0, QD.jsx)(Tk, {}) : null
    }

    function Tk() {
      const {
        t: DD
      } = (0, pD.I)(), JD = (0, ck.e)();
      return (0, QD.jsxs)(kD.Suspense, {
        fallback: (0, QD.jsx)("div", {
          className: "CharacterCustomisationLoading",
          children: (0, QD.jsx)(gD.c, {})
        }),
        children: [JD && (0, QD.jsx)(Vk, {
          leaderboard: (0, QD.jsx)(Zk, {})
        }), !JD && (0, QD.jsxs)(RD.e, {
          bleed: !0,
          children: [(0, QD.jsx)(Ck.b, {
            tabs: [{
              value: "lobby",
              icon: "trophy",
              label: DD("general:lobby")
            }],
            value: "lobby",
            ariaLabel: DD("general:lobby"),
            onChange: () => {}
          }), (0, QD.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            children: [(0, QD.jsx)(Ik.b, {}), (0, QD.jsx)(Zk, {})]
          })]
        })]
      })
    }
    var ik = FD(4325),
      mk = FD(1564),
      Kk = FD(4915),
      Ek = FD(5147),
      Yk = FD(38306),
      Mk = FD(702),
      Nk = FD(4682),
      ak = FD(5465),
      Rk = FD(4108),
      Hk = FD(1129),
      gk = FD(38802);
    const vk = {
      radius: 50,
      min: 36,
      max: 70
    };

    function Pk() {
      const {
        userContext: DD
      } = (0, UD.b)(), JD = (0, kD.useRef)(null), FD = (0, ak.e)("pauseMenu"), sD = (0, Hk.f)("(max-aspect-ratio: 2/3)"), [xD, dD] = (0, kD.useState)(!1), [uD, pD] = (0, kD.useState)(!1), [zD, jD] = (0, kD.useState)(!1), tD = (0, kD.useCallback)((DD => {
        JD.current = DD, dD(null !== DD), null === DD && pD(!1)
      }), []), eD = (0, kD.useMemo)((() => {
        var JD;
        return {
          name: DD === AD.NULL_USER_CONTEXT ? "" : DD.getPlayerName(),
          ranks: DD.getPlayerRanks(),
          nameColour: null !== (JD = DD.getPlayerCosmetics().nameColour) && void 0 !== JD ? JD : Mk.e
        }
      }), [DD]), yD = DD.getPlayerCosmetics(), hD = JSON.stringify(yD);
      (0, kD.useEffect)((() => {
        var DD;
        null !== (DD = JD.current) && void 0 !== DD && DD.isReady() && JD.current.setAllCosmetics(yD)
      }), [hD]);
      const rD = (0, QD.jsx)("div", {
          className: "PauseMenuCharacterFallback",
          children: (0, QD.jsx)(Rk.b, {
            cosmetics: yD
          })
        }),
        GD = (0, QD.jsx)("div", {
          className: "PauseMenuCharacterLoading",
          children: (0, QD.jsx)(gD.c, {})
        });
      if (FD || zD) return (0, QD.jsx)("div", {
        className: "PauseMenuCharacter",
        children: rD
      });
      const BD = xD && !uD;
      return (0, QD.jsx)("div", {
        className: cJ()("PauseMenuCharacter", {
          Undressed: BD
        }),
        children: (0, QD.jsxs)(kD.Suspense, {
          fallback: GD,
          children: [(0, QD.jsx)(Nk.b, {
            ref: tD,
            owner: "pauseMenu",
            nametag: eD,
            zoom: sD ? void 0 : vk,
            loadingCover: !1,
            still: !(0, gk.t)(yD),
            onReady: () => {
              JD.current.setAllCosmetics(yD)
            },
            onDrawn: () => {
              pD(!0)
            },
            onSetupFailed: () => {
              jD(!0)
            }
          }), BD && GD]
        })
      })
    }
    var lk = FD(2772),
      Ok = FD(4192),
      Qk = FD(38813);

    function Xk(DD) {
      let {
        canInvite: JD
      } = DD;
      const {
        t: FD
      } = (0, pD.I)(), {
        shownLobbyName: kD
      } = (0, lk.l)("connectedGame"), sD = (0, Qk.d)();
      return (0, QD.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, QD.jsx)(wk, {
          gameTitle: sD,
          lobbyName: kD
        }), JD && (0, QD.jsxs)(HD.X, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: Ok.l,
          children: [(0, QD.jsx)(oD.e, {
            name: "user-plus"
          }), FD("general:invite")]
        })]
      })
    }

    function wk(DD) {
      let {
        gameTitle: JD,
        lobbyName: FD
      } = DD;
      const sD = (0, kD.useRef)(null),
        [UD, xD] = (0, kD.useState)("closed"),
        [dD, uD] = (0, kD.useState)(!1);
      (0, kD.useLayoutEffect)((() => {
        const DD = sD.current,
          JD = new ResizeObserver((() => {
            const JD = Array.from(DD.children).some((DD => DD.scrollWidth > DD.clientWidth));
            uD(JD), JD || xD("closed")
          }));
        return JD.observe(DD), () => {
          JD.disconnect()
        }
      }), [JD, FD]);
      const pD = "closed" !== UD && dD;
      return (0, QD.jsxs)("div", {
        className: cJ()("PauseMenuGameNames", {
          Expandable: dD
        }),
        ...dD ? (0, HD.gb)() : {},
        "aria-expanded": dD ? "open" === UD : void 0,
        onClick: dD ? () => {
          xD("open" === UD ? "closing" : "open")
        } : void 0,
        children: [(0, QD.jsxs)("div", {
          ref: sD,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === UD || void 0,
          children: [(0, QD.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === JD && (0, QD.jsx)(gD.c, {}), JD]
          }), FD && (0, QD.jsxs)(QD.Fragment, {
            children: [(0, QD.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, QD.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: FD
            })]
          })]
        }), pD && (0, QD.jsxs)("div", {
          className: cJ()("PauseMenuGameNamesFull", {
            Closing: "closing" === UD
          }),
          onAnimationEnd: () => {
            "closing" === UD && xD("closed")
          },
          children: [(0, QD.jsxs)("div", {
            children: [null === JD && (0, QD.jsx)(gD.c, {}), JD]
          }), FD && (0, QD.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: FD
          })]
        })]
      })
    }
    var Wk = FD(1359),
      Ak = FD(121),
      Ds = FD(1341),
      Fs = FD(3945),
      ks = FD(4376);

    function ss() {
      const {
        t: DD
      } = (0, pD.I)();
      return (0, LD.isDiscordClient)() ? (0, QD.jsx)(HD.S, {
        onClick: () => {
          (0, oJ.n)()
        },
        children: (0, QD.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, QD.jsx)(oD.e, {
            name: "right-from-bracket"
          }), DD("settingsMenu:exitGame")]
        })
      }) : null
    }

    function Us() {
      const {
        t: DD
      } = (0, pD.I)(), {
        userContext: JD,
        isUserContextUpdating: FD
      } = (0, UD.b)(), kD = (0, UJ.e)({
        enabled: !FD && !JD.isLoggedIn()
      });
      return null === kD || 0 === kD.length ? null : (0, QD.jsx)(HD.h, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          yD.d.openAccountSettings()
        },
        children: (0, QD.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, QD.jsx)(oD.e, {
            name: "triangle-exclamation"
          }), DD("auth:login")]
        })
      })
    }

    function xs() {
      const {
        t: DD
      } = (0, pD.I)(), {
        userContext: JD,
        isUserContextUpdating: FD
      } = (0, UD.b)();
      if (FD) return null;
      const kD = (0, sJ.k)({
        name: JD.getPlayerName()
      });
      return (0, QD.jsx)(HD.h, {
        padKey: "pauseMenu-profile",
        href: Ak.currentUrl.mergeSearchParamsInto(kD),
        touchPressOn: "pointerup",
        onClick: () => {
          (0, ks.d)(JD)
        },
        children: (0, QD.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, QD.jsx)(oD.e, {
            name: "user"
          }), (0, QD.jsx)("span", {
            className: "PauseMenuIconName",
            children: DD("general:profile")
          })]
        })
      })
    }

    function ds() {
      const {
        userContext: DD
      } = (0, UD.b)(), JD = DD.getPlayerCosmetics().profileEffect, FD = JD ? Fs.h[JD] : void 0;
      return (0, QD.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [FD && (0, QD.jsx)(FD, {
          simple: !0
        }), (0, Wk.d)().motion && (0, QD.jsx)(Ds.b, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var us = FD(2679),
      ps = FD(38820),
      zs = FD(4381),
      ts = FD(4136),
      es = FD(11899);
    const ys = (0, ik.c)() ? {
      Label: (0, kD.lazy)((() => Promise.all([FD.e(250), FD.e(315), FD.e(249), FD.e(326), FD.e(352), FD.e(350), FD.e(349)]).then((() => FD(44551))).then((DD => ({
        default: DD.AchievementsTabLabel
      }))))),
      Shown: (0, kD.lazy)((() => Promise.all([FD.e(250), FD.e(315), FD.e(249), FD.e(326), FD.e(352), FD.e(350), FD.e(349)]).then((() => FD(44551))).then((DD => ({
        default: DD.AchievementsTabShown
      })))))
    } : null;

    function hs(DD) {
      let {
        action: JD
      } = DD;
      const {
        isTouchScreen: FD
      } = (0, eD.p)(["isTouchScreen"]), kD = (0, qD.w)();
      return FD && !kD ? null : (0, QD.jsx)(us.c, {
        className: "PauseMenuKey",
        noaAction: JD,
        padHidesKey: !0
      })
    }

    function rs(DD) {
      let {
        page: JD,
        icon: FD,
        Button: kD = HD.h,
        className: sD,
        title: UD,
        analyticsClick: xD,
        padDefaultFocus: dD,
        children: uD
      } = DD;
      return (0, QD.jsx)(kD, {
        className: sD,
        title: UD,
        analyticsClick: xD,
        padDefaultFocus: dD,
        padKey: `pauseMenu-${JD}`,
        touchPressOn: "pointerup",
        onClick: () => {
          yD.d.openPage(JD)
        },
        children: (0, QD.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, QD.jsx)(oD.e, {
            name: FD
          }), uD]
        })
      })
    }

    function Gs(DD) {
      let {
        icon: JD,
        name: FD,
        padKey: kD,
        className: sD,
        analyticsClick: UD,
        onClick: xD,
        children: dD
      } = DD;
      return (0, QD.jsxs)(HD.X, {
        className: cJ()("PauseMenuIconButton", sD),
        title: FD,
        analyticsClick: UD,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: kD,
        onClick: xD,
        children: [(0, QD.jsx)(oD.e, {
          name: JD
        }), FD && (0, QD.jsx)("span", {
          className: "VisuallyHidden",
          children: FD
        }), dD && (0, QD.jsx)("span", {
          className: "PauseMenuIconBadges",
          children: dD
        })]
      })
    }

    function Bs(DD) {
      let {
        page: JD,
        labelled: FD = !1,
        ...kD
      } = DD;
      return FD ? (0, QD.jsxs)(rs, {
        page: JD,
        icon: kD.icon,
        className: kD.className,
        title: kD.name,
        analyticsClick: kD.analyticsClick,
        children: [kD.name && (0, QD.jsx)("span", {
          className: "PauseMenuIconName",
          children: kD.name
        }), kD.children]
      }) : (0, QD.jsx)(Gs, {
        ...kD,
        padKey: `pauseMenu-${JD}`,
        onClick: () => {
          yD.d.openPage(JD)
        }
      })
    }

    function Ls(DD) {
      let {
        show: JD
      } = DD;
      const {
        t: FD
      } = (0, pD.I)(), {
        gameState: sD
      } = (0, eD.p)(["gameState"]), UD = (0, Ek.f)(), xD = (0, LJ.D)(), {
        view: zD
      } = (0, uF.x)(), jD = (0, ts.E)().length > 0, tD = !!(0, dD.n)("canCustomiseChar"), hD = (0, ts.D)(), rD = (0, dD.n)("lobbyLeaderboardInfo"), BD = (0, dD.n)("lobbyManage"), LD = (0, ts.B)(), SD = "dot" === xD || null === xD && "ready" === (null === zD || void 0 === zD ? void 0 : zD.kind), fD = "inGame" === sD, nD = !fD || tD, qD = ys && (0, QD.jsx)(Bs, {
        page: GD.u,
        icon: "trophy",
        labelled: !fD,
        className: "PauseMenuAchievements",
        children: (0, QD.jsx)(kD.Suspense, {
          fallback: null,
          children: (0, QD.jsx)(ys.Label, {
            labelled: !fD
          })
        })
      }), ID = qD && ys && (0, QD.jsx)(kD.Suspense, {
        fallback: qD,
        children: (0, QD.jsx)(ys.Shown, {
          children: qD
        })
      });
      return (0, QD.jsxs)("div", {
        className: cJ()("PauseMenuScroll", {
          PauseMenuHub: !fD
        }),
        style: JD ? void 0 : {
          display: "none"
        },
        children: [!fD && (0, QD.jsx)(ds, {}), (0, QD.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, QD.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, QD.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, QD.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, QD.jsx)(gD.c, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), fD && (0, QD.jsx)(Xk, {
                canInvite: jD
              })]
            }), fD && (0, QD.jsx)(HD.q, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                yD.d.close(), (0, mk.z)(mk.e)
              },
              children: (0, QD.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, QD.jsx)(oD.e, {
                  name: "play"
                }), FD("general:resume")]
              })
            }), (0, uF.p)(zD) && (0, QD.jsxs)(rs, {
              page: GD.n.COSMETIC_SHOP,
              icon: "store",
              Button: HD.K,
              children: [FD("store:title"), "new" === xD && (0, QD.jsx)(ps.d, {}), SD && (0, QD.jsx)("span", {
                className: "PauseMenuStoreDot"
              })]
            }), (0, QD.jsx)(rs, {
              page: GD.n.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !fD,
              children: FD("general:settings")
            }), fD && (0, QD.jsx)(Yk.c, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !fD && (0, QD.jsx)(Us, {}), !fD && (0, QD.jsx)(ss, {}), (0, QD.jsxs)("div", {
              className: cJ()("PauseMenuIconRow", {
                PauseMenuIconRowLabelled: !fD
              }),
              children: [!fD && ID, fD && uD.featureFlags.useSocialFeatures && (0, QD.jsx)(Bs, {
                page: GD.n.SOCIAL,
                icon: "user-group",
                name: FD("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                children: (0, QD.jsx)(zs.e, {})
              }), UD && (0, QD.jsx)(Bs, {
                page: GD.n.SEASON_PASS,
                icon: "ticket-perforated",
                name: fD ? (0, Kk.D)(FD, UD.seasonId) : FD("seasonPass:title"),
                className: cJ()({
                  PauseMenuChristmasButton: !fD && (0, Wk.d)().theme
                }),
                labelled: !fD
              }), fD && ID, !fD && (0, QD.jsx)(xs, {}), fD && (0, es.e)({
                lobbyLeaderboardInfo: rD,
                lobbyManage: BD
              }) && (0, QD.jsx)(Gs, {
                icon: ts.p.icon,
                name: FD("general:lobby"),
                padKey: `pauseMenu-${GD.n.LOBBY_LEADERBOARD}`,
                onClick: ts.p.open
              }), fD && hD && (0, QD.jsx)(Gs, {
                icon: ts.x.icon,
                name: FD("general:tasksAndLeaderboards"),
                padKey: "pauseMenu-tasks",
                onClick: ts.x.open
              }), fD && LD && (0, QD.jsx)(Gs, {
                icon: LD.icon,
                name: FD("general:codeEditor"),
                padKey: "pauseMenu-codeEditor",
                onClick: LD.open
              })]
            })]
          }), (0, QD.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [JD && (0, QD.jsx)(Pk, {}), nD && (0, QD.jsxs)(rs, {
              page: GD.n.CUSTOMISATION,
              icon: "shirt",
              children: [FD("general:customize"), (0, QD.jsx)(hs, {
                action: "OpenCharacterCustomization"
              })]
            })]
          })]
        })]
      })
    }
    FD(4498), FD(38823);
    var Ss = FD(4812),
      fs = FD(1978),
      ns = FD(4090),
      qs = FD(4514),
      Is = FD(4527),
      cs = FD(2326),
      Cs = FD(1870),
      Zs = FD(4655),
      Vs = FD(4518),
      bs = FD(4859),
      Ts = FD(2445),
      is = FD(5028),
      ms = FD(2441),
      Ks = FD(38832),
      Es = FD(2349),
      Ys = FD(5014),
      Ms = FD(5045),
      Ns = FD(4996),
      as = FD(38835),
      Rs = FD(38885),
      Hs = FD(4668),
      os = FD(38887),
      gs = FD(38898),
      vs = FD(5060),
      Ps = FD(4444),
      ls = FD(38907),
      Os = FD(38931);
    const Qs = {
        kind: "board"
      },
      Xs = {
        display: "none"
      };
    let ws = !1;
    (0, LJ.s)(Is.prefetchBillingOfferings);
    const Ws = (0, kD.memo)((function(DD) {
      var JD;
      let {
        show: FD
      } = DD;
      const {
        t: sD
      } = (0, pD.I)(), {
        userContext: xD
      } = (0, UD.b)(), dD = (0, fJ.usePurchasesAllowed)(), uD = xD !== AD.NULL_USER_CONTEXT, zD = (0, is.o)(xD, FD), [jD, tD] = (0, Ss.b)(), {
        page: hD,
        urlMode: rD,
        goTo: GD
      } = (0, ms.f)(), BD = function(DD) {
        return "superRank" === DD.kind ? "superRank" : "pack" === DD.kind ? DD.pack : null
      }(hD), {
        gameState: LD
      } = (0, eD.p)(["gameState"]), SD = (0, yD.g)(), fD = "landingPage" === LD;
      (0, Ks.c)(FD && SD && fD, "pack" === hD.kind), (0, GJ.k)(FD), (0, gs.c)(FD);
      const nD = (0, vs.n)();
      (0, kD.useEffect)((() => {
        SD && (0, Is.prefetchBillingOfferings)()
      }), [SD]), (0, kD.useEffect)((() => {
        SD && !FD && fD && (0, Es.H)()
      }), [SD, FD, fD]);
      const [qD, ID] = (0, kD.useState)(0), cD = (0, kD.useRef)(0), [ZD, VD] = (0, kD.useState)(null), [bD, TD] = (0, kD.useState)(null), [iD, mD] = (0, kD.useState)(null), [KD, ED] = (0, kD.useState)(null), [YD, MD] = (0, kD.useState)(0), ND = (0, kD.useRef)(null), HD = (0, kD.useRef)(null), [oD, gD] = (0, kD.useState)(!1), vD = (0, kD.useRef)(null), PD = (0, kD.useRef)(null), lD = (0, kD.useRef)(null), OD = (0, kD.useRef)(!1), XD = (0, LJ.C)(), wD = (0, kD.useRef)(0);

      function WD() {
        ID((DD => DD + 1))
      }(0, kD.useEffect)((() => {
        if (FD) {
          if (ws = !0, (0, LJ.k)(), XD && XD.seq !== wD.current) {
            var DD;
            wD.current = XD.seq, "loginResume" !== XD.source && (0, LJ.w)();
            const JD = (0, LJ.d)(XD);
            rD || GD(JD), ED(null !== (DD = XD.highlight) && void 0 !== DD ? DD : null);
            const FD = "newPlayerDeal" === XD.source || "loginResume" === XD.source && void 0 !== XD.highlight && (0, Ps.g)(xD).includes(XD.highlight);
            MD((DD => FD ? DD + 1 : 0)), TD(null), "gift" === XD.mode && XD.giftRecipientName ? zD.choose(XD.giftRecipientName, "prefilled") : zD.clear(), "gift" !== XD.mode || XD.giftRecipientName || WD()
          }
        } else MD(0)
      }), [FD, XD]), (0, LJ.A)(FD, XD, (DD => {
        (0, CD.reportAnalyticsClick)({
          id: "store.open",
          value: DD
        })
      }));
      const DJ = (0, Ps.Q)(),
        JJ = null !== KD && null === DJ && null === (0, Ps.h)((0, Ps.e)(xD)) && (0, Ps.g)(xD).includes(KD);
      (0, kD.useEffect)((() => {
        if (!KD) return;
        const DD = setTimeout((() => {
          ED(null)
        }), JJ ? 15e3 : 4e3);
        return () => {
          clearTimeout(DD)
        }
      }), [KD, JJ]), (0, kD.useLayoutEffect)((() => {
        if (!FD) return PD.current = null, void(lD.current = null);
        var DD, JD;
        if (BD) return PD.current = BD, void(null === (DD = HD.current) || void 0 === DD || null === (JD = DD.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === JD || JD.focus());
        const kD = ND.current;
        if (kD && PD.current) {
          const DD = lD.current;
          null !== DD && (kD.scrollTop = DD);
          const JD = kD.querySelector(`[data-store-item="${PD.current}"]`);
          if (JD) {
            const FD = JD.getBoundingClientRect(),
              sD = kD.getBoundingClientRect();
            JD.focus({
              preventScroll: null !== DD && FD.bottom > sD.top && FD.top < sD.bottom
            })
          }
          PD.current = null
        }
      }), [BD, FD]), (0, kD.useEffect)((() => {
        TD(null)
      }), [zD.query, BD]), (0, kD.useEffect)((() => {
        if (!iD) return;
        const DD = setTimeout((() => {
          mD(null)
        }), 8e3);
        return () => {
          clearTimeout(DD)
        }
      }), [iD]);
      const kJ = xD.superRankInfo,
        sJ = xD.getOwnedCosmeticPacks(),
        UJ = (0, Ts.n)(zD.query),
        xJ = (0, Ts.f)({
          mode: UJ,
          playerKnown: uD,
          superRankInfo: kJ,
          soldTierId: (0, jJ.s)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: sJ,
          packs: fs.t,
          recipient: zD.recipient
        }),
        dJ = xD.isLoggedIn();
      (0, kD.useEffect)((() => {
        if (!dJ || !FD) return;
        const DD = (0, Ps.g)(xD),
          JD = (0, LJ.w)((JD => !0 !== JD.newPlayerDeal && !DD.includes(JD.item))),
          kD = JD && (0, Ts.l)(JD, fs.t);
        JD && kD && ((0, CD.reportAnalyticsClick)({
          id: "store.login_resume",
          value: JD.item
        }), (0, LJ.m)(kD))
      }), [dJ, FD]);
      const uJ = FD && "gift" === UJ,
        pJ = (0, kD.useRef)(uJ);
      pJ.current = uJ;
      const zJ = "none" !== zD.recipient.status,
        tJ = (0, kD.useRef)(!1);
      (0, kD.useEffect)((() => {
        uJ ? zJ && !tJ.current && (tJ.current = !0, (0, Os.c)((() => pJ.current))) : tJ.current = !1
      }), [uJ, zJ]);
      const eJ = (0, Ts.p)({
        superRankDaysLeft: xJ.superRankDaysLeft,
        openedThisSession: ws || FD,
        seenNewItems: (0, LJ.j)()
      });
      (0, kD.useEffect)((() => {
        (0, LJ.v)(eJ)
      }), [eJ]);
      const yJ = "self" === UJ,
        hJ = (0, os.c)(FD, FD && yJ && "board" === hD.kind);
      if (!FD || !dD) return oD && gD(!1), null;
      const rJ = tD > jD,
        BJ = rJ && jD <= 700,
        SJ = !BJ && tD <= 420,
        nJ = "gift" === UJ ? (0, Ts.j)(zD.recipient) : null,
        qJ = null !== ZD,
        IJ = "gift" === UJ ? {
          name: nJ,
          cosmetics: zD.recipientCosmetics,
          gift: !0
        } : {
          name: uD && xD.getPlayerName() || null,
          cosmetics: xD.getPlayerCosmetics(),
          gift: !1
        };

      function ZJ(DD, JD) {
        (0, CD.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${JD?"gift":"self"}:${DD}`
        }), JD && (zD.recordGift(JD.name, DD), VJ(JD))
      }

      function VJ(DD) {
        (0, is.l)({
          name: DD.name,
          cosmetics: DD.cosmetics
        }), GD(Qs), mD((JD => {
          var FD;
          return {
            name: DD.name,
            seq: (null !== (FD = null === JD || void 0 === JD ? void 0 : JD.seq) && void 0 !== FD ? FD : 0) + 1
          }
        }))
      }
      async function bJ(DD) {
        var JD, FD;
        if (OD.current) return;
        TD(null), ED(null);
        const kD = "gift" === UJ ? {
          name: (0, Ts.j)(zD.recipient),
          cosmetics: zD.recipientCosmetics
        } : null;
        if (kD && !kD.name) return void WD();
        const sD = "superRank" === DD ? (0, jJ.s)(Date.now()).id : (0, ns.c)(DD),
          UD = (0, LJ.h)();
        OD.current = !0;
        const xD = await (0, Vs.i)(sD, null !== (JD = null === kD || void 0 === kD ? void 0 : kD.name) && void 0 !== JD ? JD : null, FJ.e, UD);
        if (OD.current = !1, !xD) return;
        VD(DD);
        const dD = await cs.premiumCurrencyWalletStore.purchase(sD, null !== (FD = null === kD || void 0 === kD ? void 0 : kD.name) && void 0 !== FD ? FD : null, xD, UD);
        if (VD(null), dD) return dD === qs.f.rankTierNotSold && (0, GJ.c)(sD), void TD(dD);
        ZJ(DD, kD), kD ? (0, bs.f)(xD) : (0, Hs.b)(sD)
      }
      const TJ = cJ()("Store", {
        StoreGift: "gift" === UJ,
        StorePortrait: BJ,
        StoreCompact: SJ
      });
      let iJ = null;
      if ("pack" === hD.kind) {
        const DD = hD.pack,
          JD = xJ.packs.find((JD => JD.pack === DD)),
          FD = "error" === zD.recipient.status ? zD.recipient.error : null,
          kD = null !== bD && void 0 !== bD ? bD : FD;
        iJ = (0, QD.jsx)(RD.e, {
          ref: HD,
          className: "CosmeticShopContainer",
          children: (0, QD.jsx)(Zs.b, {
            pack: DD,
            onBack: () => {
              GD(Qs)
            },
            onPurchased: () => {
              ZJ(DD, null)
            },
            giftCta: JD && (0, QD.jsx)(Ns.l, {
              state: "gift" === UJ ? JD.state : "needsRecipient",
              item: DD,
              price: (mJ = DD, "superRank" === mJ ? (0, jJ.s)(Date.now()).price : (0, ns.e)(mJ)),
              busy: qJ,
              onAct: () => {
                bJ(DD)
              },
              onNeedRecipient: () => {
                vD.current ? vD.current.focus() : (GD(Qs), WD())
              },
              highlight: KD === DD
            }),
            giftNote: kD && sD(kD),
            recipientInput: (0, QD.jsx)(Ms.e, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: sD("socialBar:enterPlayerName"),
              giftRecipient: zD,
              inputRef: vD,
              text: zD.query
            }),
            onBuyForYourself: zD.clear,
            ownedPacks: sJ,
            startAsGift: "gift" === UJ,
            highlightCta: KD === DD
          }, DD)
        })
      }
      var mJ;
      "superRank" === hD.kind && null !== xJ.superRank && (iJ = (0, QD.jsx)(RD.e, {
        ref: HD,
        className: cJ()(TJ, "StoreDetailView"),
        children: (0, QD.jsx)(Rs.e, {
          state: xJ.superRank.state,
          daysLeft: xJ.superRankDaysLeft,
          wearer: IJ,
          mode: UJ,
          giftName: nJ,
          busy: qJ,
          highlight: "superRank" === KD,
          purchaseError: bD,
          onBack: () => {
            GD(Qs)
          },
          onChooseRecipient: () => {
            GD(Qs), WD()
          },
          onAct: () => {
            bJ("superRank")
          }
        })
      }));
      const KJ = null === iJ;
      if (KJ && !oD && gD(!0), !KJ && !oD) return iJ;
      const EJ = (0, QD.jsx)(Ys.e, {
        selfName: uD ? xD.getPlayerName() : "",
        giftRecipient: zD,
        suggestionsVersion: null !== (JD = null === iD || void 0 === iD ? void 0 : iD.seq) && void 0 !== JD ? JD : 0,
        pulseSignal: KJ ? qD : 0,
        focusedSignalRef: cD,
        disabled: qJ || !uD,
        self: nD ? "menu" : "radio",
        onAskForName: WD
      });
      return (0, QD.jsxs)(QD.Fragment, {
        children: [iJ, (0, QD.jsx)(RD.e, {
          className: TJ,
          style: KJ ? void 0 : Xs,
          children: (0, QD.jsxs)("div", {
            ref: ND,
            className: "StoreScroller",
            onScroll: DD => {
              KJ && (lD.current = DD.currentTarget.scrollTop)
            },
            children: [rJ && EJ, !rJ && KJ && (0, QD.jsx)(aD.e, {
              children: (0, QD.jsx)("div", {
                className: cJ()("StoreBarControls", {
                  StoreCompact: SJ
                }),
                children: EJ
              })
            }), iD && (0, QD.jsxs)(CJ.e, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                mD(null)
              },
              children: [(0, QD.jsx)(Cs.c, {
                showSignal: iD.seq
              }), Ts.e, " ", sD("store:giftSent", {
                name: iD.name
              })]
            }, iD.seq), !iD && bD && (0, QD.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: sD(bD)
            }), yJ && hJ.claimFailed, (0, QD.jsx)(as.c, {
              layout: xJ,
              hidden: !KJ,
              mountAtOnce: null !== PD.current,
              bundleGift: "gift" === UJ ? {
                recipientName: nJ,
                lookingUp: "pending" === zD.recipient.status,
                busy: qJ,
                onNeedRecipient: WD,
                onSent: DD => {
                  (0, CD.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), VJ({
                    name: DD,
                    cosmetics: zD.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, Ts.q)(kJ),
              busy: qJ,
              highlightItem: KD,
              onOpen: function(DD) {
                (0, CD.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: DD
                }), GD((0, LJ.e)(DD))
              },
              onAct: bJ,
              onNeedRecipient: WD,
              dailyDropTile: yJ && hJ.tile,
              rankWearer: IJ,
              portrait: BJ,
              dealBanner: "self" === UJ && null !== DJ && (0, QD.jsx)(ls.e, {
                view: DJ,
                highlight: KD,
                scrollSignal: YD,
                onScrolledIntoView: () => {
                  MD(0)
                }
              })
            }), hJ.reveal]
          })
        })]
      })
    }));
    var As = FD(11850),
      DU = FD(5509),
      JU = FD(3116),
      FU = FD(2100),
      kU = FD(1761),
      sU = FD(5184),
      UU = FD(5331),
      xU = FD(5189),
      dU = FD(5361),
      uU = FD(5340),
      pU = FD(5436),
      zU = FD(5385),
      jU = FD(5213),
      tU = FD(5333),
      eU = FD(4100),
      yU = FD(3069),
      hU = FD(3170),
      rU = FD(2782),
      GU = FD(5316),
      BU = FD(5308),
      LU = FD(3218),
      SU = FD(1237),
      fU = FD(5439);

    function nU(DD) {
      let {
        friends: JD,
        loading: FD,
        followsLeader: kD,
        showHiddenLocationWarning: sD
      } = DD;
      const {
        t: xD
      } = (0, pD.I)(), {
        userContext: dD
      } = (0, UD.b)();
      return (0, QD.jsxs)(fU.d, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, QD.jsx)(uU.e, {
          label: (0, QD.jsxs)(QD.Fragment, {
            children: [(0, QD.jsx)(oD.e, {
              name: rU.d
            }), " ", xD("socialBar:friends")]
          }),
          meta: (0, QD.jsxs)(QD.Fragment, {
            children: [(0, QD.jsx)(uU.b, {
              count: JD.length
            }), JD.length >= (0, ZJ.b)(dD.getPlayerRanks()) && (0, QD.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: xD("socialBar:limitReached")
            })]
          })
        }), sD && (0, QD.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, QD.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, QD.jsx)(oD.e, {
              name: "info-circle"
            })
          }), (0, QD.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: xD("socialBar:locationIsHidden")
          })]
        }), FD && (0, QD.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, QD.jsx)(gD.c, {})
        }), !FD && 0 === JD.length && (0, QD.jsx)(pU.c, {
          icon: "user-plus",
          children: xD("socialBar:noFriends")
        }), !FD && JD.length > 0 && (0, QD.jsx)("div", {
          className: "PlayerRows",
          children: (0, QD.jsx)(tU.e, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [JD],
            children: JD.map(((DD, FD) => (0, QD.jsx)(xU.f, {
              playerSocialPreview: DD,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: DD => {
                FU.c.removeFriendFromState(DD)
              },
              zIndex: JD.length - FD,
              children: (0, QD.jsx)(xU.c, {
                friend: DD,
                followsLeader: kD,
                analyticsSurface: "social_menu"
              })
            }, `${DD.name}_${DD.isError}`)))
          })
        })]
      })
    }
    var qU = FD(5300);

    function IU(DD) {
      let {
        show: JD
      } = DD;
      return JD ? (0, QD.jsx)(cU, {}) : null
    }

    function cU() {
      const {
        t: DD
      } = (0, pD.I)(), {
        followsLeader: JD,
        partyInformation: FD
      } = (0, JU.i)(), {
        loading: sD,
        friends: UD,
        requests: xD,
        invites: dD,
        sameNetwork: uD
      } = (0, FU.j)(), {
        hideSocialLocationFrom: zD
      } = (0, eD.p)(["hideSocialLocationFrom"]), jD = SU.k && (0, ZJ.k)(zD), [tD, yD] = (0, kD.useState)(LU.k);
      (0, kD.useEffect)((() => {
        (0, LU.e)()
      }), []);
      const hD = xD.map((DD => DD.name)),
        {
          state: rD,
          recentRequesters: GD
        } = (0, jU.l)(),
        BD = new Map([...("loaded" === rD.status ? rD.recentPlayers : []).map((DD => [DD.preview.name, DD])), ...GD.map((DD => [DD.name, DD]))]);
      return (0, QD.jsx)(RD.e, {
        children: (0, QD.jsxs)("div", {
          className: "SocialMenu",
          children: [(0, QD.jsxs)("div", {
            className: "SocialMenuSide",
            children: [(0, QD.jsxs)(fU.d, {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, QD.jsx)(uU.e, {
                label: (0, QD.jsxs)(QD.Fragment, {
                  children: [(0, QD.jsx)(oD.e, {
                    name: "user-group"
                  }), " ", DD("socialBar:party")]
                })
              }), (0, QD.jsx)(sU.d, {}), !(0, qU.e)() && (0, QD.jsx)(UU.b, {
                title: DD("socialBar:inviteFriendsToParty"),
                players: (0, UU.g)(UD, FD),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })]
            }), (0, QD.jsxs)(fU.d, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, QD.jsx)(uU.e, {
                label: (0, QD.jsxs)(QD.Fragment, {
                  children: [(0, QD.jsx)(oD.e, {
                    name: "user-plus"
                  }), " ", DD("socialBar:addFriend")]
                })
              }), (0, QD.jsx)(BU.b, {
                analyticsValue: "social_menu"
              }), (0, QD.jsx)(GU.c, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), dD.length > 0 && (0, QD.jsxs)(fU.d, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, QD.jsx)(uU.e, {
                label: (0, QD.jsxs)(QD.Fragment, {
                  children: [(0, QD.jsx)(oD.e, {
                    name: "bell"
                  }), " ", DD("socialBar:invites")]
                }),
                meta: (0, QD.jsx)(uU.b, {
                  count: dD.length
                })
              }), dD.map((JD => (0, QD.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, QD.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, QD.jsx)(eU.e, {
                    invite: JD
                  })
                }), (0, QD.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, QD.jsx)(eU.h, {
                    invite: JD
                  })
                }), (0, QD.jsx)(HD.q, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, yU.i)(JD)
                  },
                  analyticsClick: (0, yU.k)(JD, !0, "social_menu"),
                  children: "playRequest" === JD.destination.kind ? DD("general:accept") : DD("general:join")
                }), (0, QD.jsx)(kU.f, {
                  tooltipInner: (0, QD.jsx)(QD.Fragment, {
                    children: DD("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, QD.jsx)(HD.l, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === tD || void 0 === tD ? void 0 : tD.kind) && tD.inviteId === JD.id,
                    onClick: () => {
                      FU.c.declineInvite(JD.id)
                    },
                    analyticsClick: (0, yU.k)(JD, !1, "social_menu"),
                    children: (0, QD.jsx)(oD.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, JD.id)))]
            }), (0, QD.jsxs)(fU.d, {
              className: "SocialMenuBox SocialMenuRequests",
              children: [(0, QD.jsx)(uU.e, {
                label: (0, QD.jsxs)(QD.Fragment, {
                  children: [(0, QD.jsx)(oD.e, {
                    name: rU.h
                  }), " ", DD("socialBar:requests")]
                }),
                meta: (0, QD.jsxs)(QD.Fragment, {
                  children: [(0, QD.jsx)(uU.b, {
                    count: xD.length
                  }), xD.length === ZJ.r && (0, QD.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: DD("socialBar:limitReached")
                  })]
                })
              }), sD && (0, QD.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, QD.jsx)(gD.c, {})
              }), !sD && 0 === xD.length && (0, QD.jsx)(pU.c, {
                icon: "user-check",
                children: DD("socialBar:noFriendRequests")
              }), !sD && xD.length > 0 && (0, QD.jsx)("div", {
                className: "PlayerRows",
                children: (0, QD.jsx)(tU.e, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [xD],
                  children: xD.map(((JD, FD) => {
                    const kD = BD.get(JD.name);
                    return (0, QD.jsxs)(xU.f, {
                      playerSocialPreview: JD,
                      zIndex: xD.length - FD,
                      padDefaultFocus: (0, LU.j)(tD, JD.name, FD),
                      status: kD && (0, QD.jsx)(zU.b, {
                        gameNameWithVariation: kD.gameNameWithVariation,
                        isPrivateLobby: kD.isPrivateLobby
                      }),
                      children: [(0, QD.jsx)(kU.f, {
                        tooltipInner: (0, QD.jsx)(QD.Fragment, {
                          children: DD("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, QD.jsx)(HD.h, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            yD((0, LU.g)(hD, FD)), (0, hU.e)(JD.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, QD.jsx)(oD.e, {
                            name: "check"
                          })
                        })
                      }), (0, QD.jsx)(kU.f, {
                        tooltipInner: (0, QD.jsx)(QD.Fragment, {
                          children: DD("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, QD.jsx)(HD.l, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            yD((0, LU.g)(hD, FD)), (0, hU.e)(JD.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, QD.jsx)(oD.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${JD.name}_${JD.isError}`)
                  }))
                })
              })]
            }), (0, QD.jsx)(zU.g, {}), (SU.k || (0, nk.c)()) && !sD && uD.length > 0 && (0, QD.jsxs)(fU.d, {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, QD.jsx)(uU.e, {
                label: (0, QD.jsxs)(QD.Fragment, {
                  children: [(0, QD.jsx)(oD.e, {
                    name: "wifi"
                  }), " ", DD("socialBar:sameNetwork")]
                }),
                meta: (0, QD.jsx)(uU.b, {
                  count: uD.length
                })
              }), (0, QD.jsx)(dU.c, {
                players: uD,
                friends: UD,
                followsLeader: JD
              })]
            })]
          }), (0, QD.jsx)("div", {
            className: "SocialMenuSide",
            children: (0, QD.jsx)(nU, {
              friends: UD,
              loading: sD,
              followsLeader: JD,
              showHiddenLocationWarning: jD
            })
          })]
        })
      })
    }
    var CU = FD(4956),
      ZU = FD(3221),
      VU = FD(5123),
      bU = FD(38939),
      TU = FD(38950),
      iU = FD(1158),
      mU = FD(4923),
      KU = FD(38942);

    function EU(DD) {
      let {
        view: JD,
        claiming: FD
      } = DD;
      const {
        t: kD
      } = (0, pD.I)(), {
        userContext: sD
      } = (0, UD.b)(), {
        config: xD,
        state: dD,
        tier: uD,
        xpIntoTier: zD,
        xpForNextTier: jD,
        placeholder: tD
      } = JD, eD = Date.now(), yD = (0, VU.o)(JD, eD), hD = uD >= xD.tierCount, rD = !tD && yD && !hD && jD > 0, GD = jD > 0 && !hD ? Math.min(100, zD / jD * 100) : 100, BD = (0, VU.h)(JD, eD);
      return (0, QD.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, QD.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, QD.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, QD.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: kD("seasonPass:titleSeason", {
                season: (0, Kk.D)(kD, dD.seasonId)
              })
            }), (0, QD.jsx)(kU.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, QD.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, QD.jsx)("li", {
                  children: kD("seasonPass:infoEarnXp", {
                    xp: TU.e
                  })
                }), (0, QD.jsx)("li", {
                  children: kD("seasonPass:infoTiers", {
                    xp: xD.xpPerTier,
                    tiers: xD.tierCount
                  })
                }), (0, QD.jsx)("li", {
                  children: kD("seasonPass:infoTracks")
                }), (0, QD.jsx)("li", {
                  children: kD("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, QD.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, QD.jsx)(oD.e, {
              name: "hourglass"
            }), " ", yD ? kD("seasonPass:endsIn", {
              time: (0, mU.c)((JD.endsAtMs - eD) / 6e4)
            }) : (0, Kk.d)(JD.claimEndsAtMs, kD, eD)]
          })]
        }), (0, QD.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, QD.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, QD.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: kD("seasonPass:tier"),
              "aria-label": tD ? void 0 : `${kD("seasonPass:tier")} ${uD}`,
              children: !tD && uD
            }), (0, QD.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": tD ? void 0 : Math.round(GD),
              "aria-busy": tD,
              children: [(0, QD.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${GD}%`
                }
              }), (0, QD.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!tD && hD && kD("seasonPass:passComplete"), rD && kD("seasonPass:xpProgress", {
                  xp: zD,
                  xpForNextTier: jD
                })]
              })]
            }), rD && (0, QD.jsxs)(QD.Fragment, {
              children: [(0, QD.jsx)(oD.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, QD.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: uD + 1
              })]
            })]
          }), (0, QD.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [yD && !hD && BD && (0, QD.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, QD.jsx)(oD.e, {
                name: "angles-up"
              }), " ", kD("seasonPass:xpBoostActive", {
                multiplier: BD.multiplier,
                time: (0, mU.c)(Math.ceil((BD.endsAtMs - eD) / 6e4))
              })]
            }), yD && !hD && !BD && (0, QD.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: kD("seasonPass:playToEarn")
            }), sD.type === iU.b.ANONYMOUS && (0, QD.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: kD("seasonPass:logInToKeep")
            })]
          })]
        }), (0, QD.jsx)(KU.d, {
          count: JD.claimable.length,
          claiming: FD
        })]
      })
    }
    var YU = FD(4975),
      MU = FD(4838),
      NU = FD(38955),
      aU = FD(38972),
      RU = FD(2449),
      HU = FD(38968);

    function oU(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: sD
      } = (0, pD.I)(), {
        config: UD,
        state: xD
      } = JD, dD = UD.tierCount, uD = (0, VU.o)(JD) ? (0, CU.j)(UD, xD.xp, dD) : null, [zD, jD] = (0, kD.useState)(null), tD = (0, kD.useRef)(!0);
      if ((0, kD.useEffect)((() => (tD.current = !0, () => {
          tD.current = !1
        })), []), null === uD && null === zD) return null;
      return (0, QD.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, QD.jsx)(kU.f, {
          tooltipInner: (0, QD.jsx)("div", {
            className: "CircleInfoTooltip",
            children: FD(xD.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, QD.jsx)(HD.q, {
            loading: null !== zD,
            onClick: () => {
              null !== uD && null === zD && (async DD => {
                const JD = (0, CU.g)(UD, {
                  tier: dD,
                  track: xD.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, HU.b)(FD, sD.code, JD, dD, DD)) return;
                jD(DD);
                const kD = await (0, HU.d)(dD, DD);
                tD.current && jD(null), null !== kD && OF.h.showMessage({
                  translationKey: kD
                })
              })(uD)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${dD}:${uD}`
            },
            children: (0, QD.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [FD("seasonPass:unlockAll"), (0, QD.jsx)("span", {
                children: "\xb7"
              }), (0, QD.jsx)(RU.d, {
                amount: null !== uD && void 0 !== uD ? uD : zD
              })]
            })
          })
        })
      })
    }
    var gU = FD(38975),
      vU = FD(1884),
      PU = FD(38292),
      lU = FD(6889),
      OU = FD(38983),
      QU = FD(38985);

    function XU(DD) {
      var JD, FD;
      let {
        view: sD,
        claimingKeys: xD,
        hyperWaitingCount: dD,
        onClaim: uD,
        hidden: zD = !1
      } = DD;
      const {
        t: jD
      } = (0, pD.I)(), tD = (0, kD.useRef)(null), eD = (0, kD.useRef)(null);
      (0, vU.b)(eD);
      const {
        config: yD,
        tier: hD,
        xpIntoTier: rD,
        xpForNextTier: GD,
        state: BD
      } = sD, LD = (0, UD.b)().userContext.getOwnedCosmeticPacks(), SD = (0, VU.o)(sD), fD = (0, aU.h)(BD.hasHyperRank, SD), nD = (0, kD.useRef)(!1);
      (0, kD.useLayoutEffect)((() => {
        sD.placeholder || (nD.current = !1)
      }), [sD.placeholder]);
      const qD = null !== (JD = null === (FD = sD.claimable[0]) || void 0 === FD ? void 0 : FD.tier) && void 0 !== JD ? JD : Math.min(hD + 1, yD.tierCount),
        {
          drawn: ID,
          allDrawn: cD,
          show: CD,
          showAll: ZD
        } = (0, lU.h)(yD.tierCount, wU, zD),
        VD = (0, kD.useRef)(null);
      (0, kD.useLayoutEffect)((() => {
        const DD = tD.current;
        if (!nD.current) {
          var JD;
          const FD = DD.querySelector(`[data-tier="${qD}"]`).getBoundingClientRect(),
            kD = DD.getBoundingClientRect(),
            sD = !0 === (null === (JD = (0, nk.g)()) || void 0 === JD ? void 0 : JD.blockPassTargetClearOfFinal) ? getComputedStyle(DD) : null,
            UD = null === sD ? 0 : parseFloat(sD.scrollPaddingRight),
            xD = null === sD ? 0 : parseFloat(sD.scrollPaddingBottom);
          DD.scrollLeft += FD.left - kD.left - .3 * (DD.clientWidth - UD), DD.scrollTop += FD.top - kD.top - .3 * (DD.clientHeight - xD), VD.current = {
            left: DD.scrollLeft,
            top: DD.scrollTop
          }
        }
        cD || CD((0, lU.c)(DD, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [qD, sD.placeholder]), (0, kD.useLayoutEffect)((() => {
        if (cD) return;
        const DD = tD.current;
        return (0, lU.e)(DD, (() => {
          CD((0, lU.c)(DD, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [cD, CD]), (0, PU.c)(tD, {
        onWheel: () => {
          nD.current = !0
        }
      });
      const bD = GD > 0 ? rD / GD : 1;
      return (0, QD.jsxs)("div", {
        className: cJ()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !BD.hasHyperRank
        }),
        style: zD ? OU.c : void 0,
        children: [(0, QD.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, QD.jsxs)("div", {
            className: cJ()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !BD.hasHyperRank || fD
            }),
            ref: eD,
            children: [(0, QD.jsx)(MU.e, {
              track: "hyper",
              name: jD("seasonPass:hyperTrack"),
              locked: !BD.hasHyperRank
            }), (0, QD.jsx)(aU.b, {
              waitingCount: dD,
              hasHyperRank: BD.hasHyperRank,
              accruing: SD
            })]
          }), (0, QD.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, QD.jsx)(MU.e, {
              track: "free",
              name: jD("seasonPass:freeTrack")
            })
          })]
        }), (0, QD.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: tD,
          onPointerDown: () => {
            nD.current = !0
          },
          onScroll: DD => {
            const JD = VD.current,
              {
                scrollLeft: FD,
                scrollTop: kD
              } = DD.currentTarget;
            cD || (null === JD || void 0 === JD ? void 0 : JD.left) === FD && JD.top === kD || ZD()
          },
          children: (0, QD.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [yD.tiers.map((DD => {
              const JD = DD.tier,
                FD = function(DD, JD, FD) {
                  if (DD <= JD) return "reached";
                  return FD && DD === JD + 1 ? "earning" : "locked"
                }(JD, hD, SD),
                kD = "earning" === FD,
                UD = JD === yD.tierCount,
                dD = (0, QU.d)(JD, hD, yD.tierCount, SD, bD);
              return (0, QD.jsx)(WU, {
                tierRewards: DD,
                final: UD,
                drawTiles: UD || JD >= ID.from && JD <= ID.to,
                nodeState: FD,
                roadFillLeft: dD.left,
                roadFillRight: dD.right,
                progress: kD ? bD : 0,
                freeState: sD.tileState({
                  tier: JD,
                  track: "free"
                }),
                hyperState: sD.tileState({
                  tier: JD,
                  track: "hyper"
                }),
                freeClaiming: xD.has((0, VU.s)({
                  tier: JD,
                  track: "free"
                })),
                hyperClaiming: xD.has((0, VU.s)({
                  tier: JD,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Kk.h)(yD, {
                  tier: JD,
                  track: "free"
                }, LD),
                hyperOwnedSuperGems: (0, Kk.h)(yD, {
                  tier: JD,
                  track: "hyper"
                }, LD),
                hasHyperRank: BD.hasHyperRank,
                onClaim: uD
              }, JD)
            })), !sD.placeholder && (0, QD.jsx)(oU, {
              view: sD
            })]
          })
        })]
      })
    }
    const wU = 2;
    const WU = (0, kD.memo)((function(DD) {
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
      return (0, QD.jsxs)("div", {
        className: cJ()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: FD
        }),
        "data-tier": rD,
        children: [(0, QD.jsx)(Jx, {
          tier: rD,
          track: "hyper",
          reward: kD ? JD.hyper : null,
          tileState: pD,
          claiming: jD,
          ownedSuperGems: eD,
          hyperMark: Dx(yD, pD),
          final: FD,
          onClaim: hD
        }), (0, QD.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, QD.jsx)(AU, {
            side: "left",
            fill: UD
          }), (0, QD.jsx)(AU, {
            side: "right",
            fill: xD
          }), (0, QD.jsx)(gU.e, {
            tier: rD,
            state: sD,
            progress: dD
          })]
        }), (0, QD.jsx)(Jx, {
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

    function AU(DD) {
      let {
        side: JD,
        fill: FD
      } = DD;
      return (0, QD.jsx)("span", {
        className: cJ()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === JD,
          SeasonPassTrackRoadRight: "right" === JD,
          SeasonPassTrackRoadFilled: FD >= 1
        }),
        children: FD > 0 && FD < 1 && (0, QD.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": FD
          }
        })
      })
    }

    function Dx(DD, JD) {
      return DD ? null : "claimed" === JD ? "bolt" : "padlock"
    }

    function Jx(DD) {
      let {
        tier: JD,
        track: FD,
        reward: kD,
        tileState: sD,
        claiming: UD,
        ownedSuperGems: xD,
        hyperMark: dD,
        final: uD,
        onClaim: zD
      } = DD;
      const {
        t: jD
      } = (0, pD.I)();
      return kD ? (0, QD.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${FD}`,
        children: (0, QD.jsx)(YU.f, {
          reward: kD,
          tileState: sD,
          track: FD,
          size: "large",
          onClaim: () => {
            zD({
              tier: JD,
              track: FD
            })
          },
          claiming: UD,
          hyperMark: dD,
          ownedSuperGems: xD,
          onPreview: () => {
            (0, NU.m)(kD, {
              tier: JD,
              track: FD
            })
          },
          children: uD && (0, QD.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: jD("seasonPass:finalReward")
          })
        })
      }) : (0, QD.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${FD}`
      })
    }
    var Fx = FD(5141),
      kx = FD(38991),
      sx = FD(39004);

    function Ux(DD) {
      let {
        show: JD
      } = DD;
      const {
        keys: FD,
        shownKey: kD
      } = (0, OU.e)(JD);
      return (0, QD.jsx)(QD.Fragment, {
        children: FD.map((DD => (0, QD.jsx)(xx, {
          show: DD === kD
        }, DD)))
      })
    }

    function xx(DD) {
      let {
        show: JD
      } = DD;
      const {
        t: FD
      } = (0, pD.I)(), sD = (0, Ek.d)();
      (0, kD.useEffect)((() => JD ? NU.h : void 0), [JD]);
      const [xD, dD] = (0, ZU.d)((DD => {
        (0, CD.reportAnalyticsClick)({
          id: "season_pass.open",
          value: DD
        })
      })), {
        userContext: uD
      } = (0, UD.b)(), zD = "loaded" === sD.status ? sD.view : "noSeason" === sD.status ? null : (0, bU.d)(uD.getPlayerRanks().includes("hyper"));
      return (0, QD.jsxs)(RD.e, {
        className: "SeasonPassScreen",
        style: JD ? void 0 : OU.c,
        bleed: !0,
        children: [null === zD && "loading" === sD.status && (0, QD.jsx)(gD.c, {}), null === zD && "error" === sD.status && (0, QD.jsx)(dx, {}), "noSeason" === sD.status && (0, QD.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, QD.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Kk.g)(FD)
          })
        }), null !== zD && (0, QD.jsx)(px, {
          show: JD,
          view: zD,
          claimingKeys: "loaded" === sD.status ? sD.claimingKeys : ux,
          loadFailed: "error" === sD.status,
          tab: xD,
          onTabChange: dD
        })]
      })
    }

    function dx() {
      const {
        t: DD
      } = (0, pD.I)();
      return (0, QD.jsx)(sx.d, {
        message: DD("seasonPass:errorLoad"),
        onRetry: () => {
          Ek.b.retry()
        }
      })
    }
    const ux = new Set;

    function px(DD) {
      let {
        show: JD,
        view: FD,
        claimingKeys: sD,
        loadFailed: UD,
        tab: xD,
        onTabChange: dD
      } = DD;
      const {
        t: uD
      } = (0, pD.I)(), zD = FD.config.gifting, jD = null !== zD && "gifting" === xD, tD = FD.config.tiers.filter((DD => "needsHyper" === FD.tileState({
        tier: DD.tier,
        track: "hyper"
      }))).length, eD = sD.size > 0, yD = (0, Fx.y)(), hD = (0, kD.useRef)({
        view: FD,
        itemsEnabled: yD
      });
      hD.current = {
        view: FD,
        itemsEnabled: yD
      };
      const rD = (0, kD.useCallback)((DD => {
          const {
            view: JD,
            itemsEnabled: FD
          } = hD.current, kD = (0, CU.g)(JD.config, DD);
          null !== kD && (0, VU.p)(kD, JD, FD) ? (0, NU.m)(kD, DD) : function(DD) {
            Ek.b.claim(DD).catch((DD => {
              console.error("Failed to claim season pass reward", DD)
            }))
          }(DD)
        }), []),
        {
          keys: GD,
          shownKey: BD
        } = (0, OU.e)(!jD && !UD);
      return (0, QD.jsxs)("div", {
        className: cJ()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: jD,
          SeasonPassScreenPlaceholder: FD.placeholder
        }),
        children: [(0, QD.jsx)(EU, {
          view: FD,
          claiming: eD
        }), JD && null !== zD && (0, QD.jsx)(Ck.b, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: uD("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: uD("seasonPass:giftingTab")
          }],
          value: xD,
          ariaLabel: uD("seasonPass:title"),
          onChange: dD,
          swipeable: !0
        }), jD && (0, QD.jsx)(kx.e, {
          seasonId: FD.state.seasonId,
          config: zD,
          accruing: (0, VU.o)(FD)
        }, FD.state.seasonId), !jD && UD && (0, QD.jsx)(dx, {}), GD.map((DD => {
          const UD = !JD || DD !== BD;
          return (0, QD.jsxs)(kD.Fragment, {
            children: [(0, QD.jsx)(XU, {
              view: FD,
              claimingKeys: sD,
              hyperWaitingCount: tD,
              onClaim: rD,
              hidden: UD
            }), (0, QD.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: UD ? OU.c : void 0,
              children: [(0, QD.jsx)(KU.d, {
                count: FD.claimable.length,
                claiming: eD
              }), (0, QD.jsx)(aU.b, {
                waitingCount: tD,
                hasHyperRank: FD.state.hasHyperRank,
                accruing: (0, VU.o)(FD)
              })]
            })]
          }, DD)
        }))]
      })
    }
    var zx = FD(38753),
      jx = FD(2317);

    function tx() {
      return (0, QD.jsx)(jx.b, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var ex = FD(4054),
      yx = FD(39006),
      hx = FD(39009),
      rx = FD(5755),
      Gx = FD(39011),
      Bx = FD(1339);
    const Lx = (0, kD.lazy)((() => Promise.all([FD.e(149), FD.e(261), FD.e(254)]).then((() => FD(42252))).then((DD => ({
      default: DD.CodeEditor
    })))));

    function Sx() {
      yD.d.openPage(GD.n.WORLD_CODE)
    }

    function fx() {
      null === yD.d.topDialog() ? yD.d.close() : yD.d.closePage(GD.n.WORLD_CODE)
    }
    const nx = (0, kD.memo)((function(DD) {
        let {
          show: JD
        } = DD;
        const {
          gameState: FD
        } = (0, eD.p)(["gameState"]);
        return "inGame" === FD && (0, QD.jsx)(kD.Suspense, {
          fallback: null,
          children: (0, QD.jsx)(Lx, {
            show: JD,
            onOpen: Sx,
            onClose: fx,
            isLobbyCode: !0
          })
        })
      })),
      qx = (0, ik.c)() ? (0, kD.lazy)((() => Promise.all([FD.e(250), FD.e(315), FD.e(249), FD.e(326), FD.e(352), FD.e(350), FD.e(349)]).then((() => FD(44551))))) : null;
    let Ix = null;

    function cx() {
      return (0, ik.c)() ? Promise.all([FD.e(250), FD.e(315), FD.e(249), FD.e(326), FD.e(352), FD.e(350), FD.e(349)]).then((() => FD(44551))).then((DD => {
        Ix = DD.default
      })) : Promise.resolve()
    }
    const Cx = (0, kD.memo)((function() {
      var DD, JD, FD;
      const {
        t: xD
      } = (0, pD.I)(), {
        gameState: dD,
        crosshairGameView: zD,
        everythingMenuOverLoadingScreen: jD,
        worldPanelHud: tD
      } = (0, eD.p)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), rD = (0, yD.h)(), BD = (0, Bx.b)(rD), SD = (0, hD.y)(BD), fD = (0, hD.n)(BD), nD = (0, hD.j)(rD), qD = "inGame" === dD, {
        userContext: ID
      } = (0, UD.b)(), cD = (0, fJ.usePurchasesAllowed)(), [ZD, VD] = (0, kD.useState)(null), bD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => {
        SD === GD.n.CUSTOMISATION && (0, CD.reportAnalyticsClick)({
          id: "customise.open",
          value: (0, ex.d)()
        })
      }), [SD]), (0, kD.useEffect)((() => {
        !nD && eD.e.get("everythingMenuOverLoadingScreen") && eD.e.set({
          everythingMenuOverLoadingScreen: !1
        })
      }), [nD]);
      const TD = SD === GD.n.SHOP,
        iD = null !== (DD = Ix) && void 0 !== DD ? DD : qx,
        mD = (0, kD.useRef)(null),
        KD = (0, kD.useCallback)((() => null !== mD.current && (0, As.e)(mD.current)), []);
      (0, kD.useEffect)((() => yD.d.registerStepBack(KD)), [KD]);
      const ED = nD && !zD && null === (0, hD.E)(rD),
        YD = !(0, uD.isMobileApp)() && (0, rx.k)() && (0, Lk.g)(ID.getPlayerRanks()) && !(qk.b && !qD && !0 === (null === (JD = (0, nk.g)()) || void 0 === JD || null === (FD = JD.ads) || void 0 === FD ? void 0 : FD.everyPage)),
        MD = YD && ED && SD !== GD.n.COSMETIC_SHOP && SD !== GD.n.WORLD_CODE;
      const ND = !qD,
        RD = ED && ND;
      let oD = ND || SD === GD.u ? "1" : "0.85";
      null !== tD && (oD = "0"), (0, kD.useLayoutEffect)((() => {
        if (RD) return eD.e.set({
          menuCoversPage: !0
        }), () => {
          eD.e.set({
            menuCoversPage: !1
          })
        }
      }), [RD]), (0, hx.c)("EverythingMenuShown", ED), (0, hx.c)("EverythingMenuCoversPage", RD);
      const gD = (0, kD.useRef)(null),
        vD = ED && qD;
      (0, yx.e)(gD, vD && fD, ".PauseMenuLeave", "leave"), (0, yx.e)(gD, vD, ".EverythingMenuBody", "menu");
      const PD = null !== SD && !TD,
        [lD, OD] = (0, kD.useState)(null),
        [XD, wD] = (0, kD.useState)(null),
        WD = (0, kD.useMemo)((() => ({
          page: lD,
          tabs: XD,
          body: mD
        })), [lD, XD]),
        [AD, DJ] = (0, kD.useState)(0),
        JJ = AD > 0;
      (0, yx.e)(gD, vD && PD, JJ ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
      const FJ = (0, QD.jsx)("div", {
        className: cJ()("EverythingMenuCloseButtonClickZone", {
          EverythingMenuCloseButtonInSlot: null !== ZD,
          EverythingMenuCloseButtonInBar: PD
        }),
        onClick: function() {
          var DD;
          const JD = qD || null === (DD = (0, nk.g)()) || void 0 === DD ? void 0 : DD.closeToHome;
          if (void 0 !== JD) {
            if (SD === GD.n.SETTINGS) {
              yD.d.back();
              const DD = yD.d.stack();
              if (DD.length > 0 && !(0, hD.n)(DD)) return
            }
            JD()
          } else yD.d.back()
        },
        children: (0, QD.jsx)(HD.m, {
          className: "EverythingMenuCloseButton",
          padBack: null === ZD
        })
      });
      return (0, QD.jsx)(rk.d, {
        showing: nD,
        globallyUniqueKey: mk.e,
        alwaysMountChildren: !0,
        keepsMovement: TD,
        doGameplayStartStopOnShow: qD && SD !== GD.n.WORLD_CODE,
        children: (0, QD.jsx)(Bk.c, {
          className: cJ()("EverythingMenuContainer", {
            EverythingMenuOverLoadingScreen: jD,
            EverythingMenuWorldTouchControl: "touchControls" === tD
          }),
          show: ED,
          children: (0, QD.jsx)(Gk.d, {
            close: () => {
              yD.d.back()
            },
            escDoesExit: SD !== GD.n.WORLD_CODE,
            togglePointerLock: !1,
            closeClassnameList: null !== ZD ? fk.b : void 0,
            closeOnPressBackground: fk.e,
            children: (0, QD.jsxs)("div", {
              className: cJ()("EverythingMenu", {
                EverythingMenuWithBar: PD && !JJ,
                EverythingMenuWithAd: MD
              }),
              ref: gD,
              style: {
                "--everythingMenuBodyBackgroundOpacity": oD
              },
              children: [(null !== SD && !PD || fD && !qD) && null === ZD && FJ, null !== SD && null !== ZD && (0, sD.createPortal)(FJ, ZD), (0, QD.jsx)("div", {
                ref: mD,
                className: "EverythingMenuBody",
                "data-pad-initial-area": !0,
                children: (0, QD.jsx)(aD.i.Provider, {
                  value: WD,
                  children: (0, QD.jsxs)(aD.c.Provider, {
                    value: DJ,
                    children: [rD.some((DD => "pause" === DD.kind)) && (0, QD.jsx)(Ls, {
                      show: fD
                    }), (0, QD.jsx)(yk, {
                      show: SD === GD.n.SETTINGS
                    }), (0, QD.jsx)(hk.b, {
                      show: SD === GD.n.CUSTOMISATION
                    }), (0, QD.jsx)(zx.d.Provider, {
                      value: VD,
                      children: (0, QD.jsx)(kD.Suspense, {
                        fallback: null,
                        children: (0, QD.jsx)(Sk.e, {
                          show: TD
                        })
                      })
                    }), (0, QD.jsx)(bk, {
                      show: SD === GD.n.LOBBY_LEADERBOARD
                    }), cD && (0, QD.jsx)(Ws, {
                      show: SD === GD.n.COSMETIC_SHOP
                    }), !cD && (0, QD.jsx)(os.b, {
                      show: SD === GD.n.COSMETIC_SHOP
                    }), (0, QD.jsx)(IU, {
                      show: SD === GD.n.SOCIAL
                    }), (0, QD.jsx)(Ux, {
                      show: SD === GD.n.SEASON_PASS
                    }), (0, QD.jsx)(nx, {
                      show: SD === GD.n.WORLD_CODE
                    }), iD && SD === GD.u && (0, QD.jsx)(kD.Suspense, {
                      fallback: null,
                      children: (0, QD.jsx)(iD, {})
                    })]
                  })
                })
              }), PD && (0, QD.jsxs)("div", {
                className: cJ()("EverythingMenuBar", {
                  EverythingMenuBarCornerOnly: JJ
                }),
                "data-taps-while-playing": "touchControls" === tD ? "" : void 0,
                children: [(0, QD.jsxs)("div", {
                  className: "EverythingMenuBarStart",
                  children: [!JJ && (0, QD.jsx)(Yk.d, {
                    place: "bar"
                  }), (0, QD.jsx)("div", {
                    className: "EverythingMenuBarPage",
                    ref: OD
                  })]
                }), (0, QD.jsx)("div", {
                  className: "EverythingMenuBarTabs",
                  ref: wD
                }), (0, QD.jsxs)("div", {
                  className: "EverythingMenuBarControls",
                  children: [!qD && (0, LD.isDiscordClient)() && (0, QD.jsx)(HD.S, {
                    className: "EverythingMenuDiscordExit",
                    onClick: () => {
                      (0, oJ.n)()
                    },
                    children: xD("settingsMenu:exitGame")
                  }), cD && (0, QD.jsx)(tx, {}), null === ZD && FJ]
                })]
              }), (0, QD.jsx)(kD.Suspense, {
                fallback: null,
                children: (0, QD.jsx)(Gx.c, {})
              }), YD && (0, QD.jsx)(Bk.c, {
                ref: bD,
                className: cJ()("EverythingMenuBannerDiv", {
                  EverythingMenuBannerDivShop: TD
                }),
                show: MD,
                "data-pad-hint-bar-avoid": !0,
                "data-pad-no-step-in": !0,
                children: (0, QD.jsx)(DU.c, {
                  info: {
                    adId: 2,
                    adType: "leaderboard",
                    adAlias: "banner_shop"
                  },
                  sizeInfo: {
                    parentRef: bD
                  },
                  showing: MD,
                  verticalAlign: "center",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })
          })
        })
      })
    }))
  },
  38802: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => yD,
      d: () => zD,
      h: () => jD,
      l: () => pD,
      n: () => hD,
      p: () => eD,
      q: () => tD,
      t: () => rD
    });
    var kD = FD(715),
      sD = FD(757),
      UD = FD(2428),
      xD = FD(38807),
      dD = FD(6220);
    const uD = 420,
      pD = 200,
      zD = .146,
      jD = 16;

    function tD(DD, JD) {
      const FD = (DD - 2 * jD) / dD.d,
        kD = Math.floor(Math.min(JD, uD, FD));
      return kD >= pD ? kD : 0
    }

    function eD(DD, JD) {
      const FD = DD.slice(-kD.b.length),
        sD = new Uint32Array(kD.b.length);
      for (let xD = 0; xD < kD.b.length; xD++) {
        var UD;
        const DD = null !== (UD = FD[xD]) && void 0 !== UD ? UD : null,
          kD = null === DD ? void 0 : JD(DD.name);
        void 0 !== kD && (sD[xD] = kD | GD(DD) << 16)
      }
      return sD
    }
    const yD = 15;

    function hD(DD) {
      return DD.some((DD => DD >>> 16 > 0))
    }

    function rD(DD) {
      return sD.s.some((JD => {
        var FD, kD;
        const sD = DD[JD],
          dD = void 0 === sD || null === (FD = (0, UD.m)(JD, sD)) || void 0 === FD ? void 0 : FD.attachments;
        return null !== (kD = null === dD || void 0 === dD ? void 0 : dD.some((DD => {
          var JD;
          return void 0 !== DD.animation || void 0 !== (0, xD.b)(null !== (JD = DD.texture) && void 0 !== JD ? JD : DD.modelGlb)
        }))) && void 0 !== kD && kD
      }))
    }

    function GD(DD) {
      var JD, FD;
      const kD = null === DD || void 0 === DD || null === (JD = DD.attributes) || void 0 === JD || null === (FD = JD.customAttributes) || void 0 === FD ? void 0 : FD.enchantmentTier,
        sD = "string" === typeof kD ? /^Tier ([1-5])$/.exec(kD) : null;
      return null === sD ? 0 : Number(sD[1])
    }
  },
  11899: (DD, JD, FD) => {
    function kD(DD) {
      return !(!DD.lobbyLeaderboardInfo && !DD.lobbyManage)
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  38813: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD
    });
    var kD = FD(734),
      sD = FD(2772),
      UD = FD(4150),
      xD = FD(4106);

    function dD() {
      const {
        requestedGameNameWithVariation: DD,
        gameNameWithVariation: JD,
        lobbyName: FD
      } = (0, sD.l)("connectedGame"), dD = (0, xD.d)(DD, FD, !1), uD = (0, UD.n)("customVariationTitle") || (0, kD.w)(JD || DD || "");
      return null !== dD && uD ? `${dD} ${uD}` : dD
    }
  },
  39009: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    var kD = FD(66);

    function sD(DD, JD) {
      (0, kD.useLayoutEffect)((() => {
        if (!JD) return;
        const FD = document.documentElement.classList;
        return FD.add(DD), () => {
          FD.remove(DD)
        }
      }), [DD, JD])
    }
  },
  38807: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD
    });
    var kD = FD(132);
    const sD = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function UD(DD) {
      return (0, kD.b)(sD, DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);