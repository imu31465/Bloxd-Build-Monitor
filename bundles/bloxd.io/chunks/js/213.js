export const id = 213;
export const ids = [213];
export const modules = {
  38584: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      EverythingMenu: () => FE,
      preloadAchievementsBody: () => CE
    });
    var pI = iI(66),
      rI = iI(88),
      mI = iI(1481),
      EI = iI(1220),
      gI = iI(4376),
      wI = iI(114),
      MI = iI(1566),
      uI = iI(2679),
      xI = iI(6986),
      kI = iI(1939),
      eI = iI(12),
      PI = iI(1429),
      DI = iI(1441),
      LI = iI(2002),
      XI = iI(453),
      HI = iI(784),
      qI = iI(870),
      hI = iI(38592),
      ZI = iI(2632),
      KI = iI(5205),
      yI = iI(1928),
      cI = iI(38586),
      nI = iI(946),
      CI = iI(2048);
    const FI = /party\s*voice/i;
    let NI = !1;

    function AI(II) {
      return Object.keys(II).some((II => II.startsWith("__reactFiber$")))
    }
    const VI = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function bI(II) {
      var JI;
      return (null !== (JI = II.textContent) && void 0 !== JI ? JI : "").replace(/\s+/g, " ").trim()
    }

    function WI(II) {
      for (const JI of function(II) {
          const JI = new Set;
          for (const iI of II.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) JI.add(iI);
          for (const iI of [II, ...II.querySelectorAll(VI)])
            for (const II of iI.children) JI.add(II);
          return [...JI]
        }(II))
        if (!AI(JI) || !JI.matches(VI) && FI.test(bI(JI))) return JI;
      return null
    }

    function GI(II) {
      return II.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const jI = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function oI(II) {
      const JI = document.createTreeWalker(II, NodeFilter.SHOW_TEXT, {
        acceptNode: II => {
          var JI, iI;
          return jI.has(null !== (JI = null === (iI = II.parentElement) || void 0 === iI ? void 0 : iI.tagName.toUpperCase()) && void 0 !== JI ? JI : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let mI = JI.nextNode(); null !== mI; mI = JI.nextNode()) {
        var iI;
        const II = (null !== (iI = mI.textContent) && void 0 !== iI ? iI : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== II) {
          var pI, rI;
          return (null !== (pI = null === (rI = II.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === rI ? void 0 : rI[0]) && void 0 !== pI ? pI : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function fI(II, JI) {
      const iI = GI(JI).slice(0, 40) || "blank";
      return `${(GI(II.toLowerCase())||"none").slice(0,Math.max(23,nI.mb-1-iI.length))}:${iI}`.slice(0, nI.mb)
    }
    var sI = iI(38596),
      tI = iI(38617),
      SI = iI(38624),
      TI = iI(2008),
      dI = iI(1908),
      aI = iI(2021),
      OI = iI(2346),
      YI = iI(9932),
      RI = iI(38668),
      QI = iI(4603),
      UI = iI(1453);

    function lI(II) {
      let {
        setApplySettingsCallback: JI
      } = II;
      const {
        clientEscMenuOptions: iI
      } = (0, eI.o)(["clientEscMenuOptions"]), [rI, mI] = (0, pI.useState)(!1), [EI, gI] = (0, pI.useState)(!1), [wI, MI] = (0, pI.useState)(6400), [uI, xI] = (0, pI.useState)(3600), [kI, PI] = (0, pI.useState)(!1), [DI, LI] = (0, pI.useState)(!1);

      function XI(II) {
        const JI = "screenshot" === II ? gI : mI;
        JI(!0);
        const iI = kI ? "normals" : DI ? "depth" : null;
        RI.devTools.downloadScene(II, {
          width: wI,
          height: uI,
          colouring: iI
        }).catch((II => {
          console.error("Couldn't download the scene", II)
        })).finally((() => {
          JI(!1)
        }))
      }
      return (0, UI.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, UI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, UI.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, UI.jsx)(TI.g, {
            onClick: QI.d,
            children: "Open Console"
          })]
        }), (0, UI.jsx)(YI.e, {
          label: "Disable Ambient Occlusion",
          checked: iI.disableAmbientOcclusion,
          onClick: II => {
            eI.d.setClientEscMenuOptions({
              disableAmbientOcclusion: II
            }), JI(YI.l)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), RI.devTools.supports("ambientLight") && (0, UI.jsx)(YI.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: iI.ambientLightIntensity,
          onChange: II => {
            RI.devTools.setAmbientLightIntensity(II).then((() => {
              eI.d.setClientEscMenuOptions({
                ambientLightIntensity: II
              })
            })).catch((II => {
              console.error("Couldn't set the ambient light", II)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), RI.devTools.supports("weaponRaycasts") && (0, UI.jsx)(YI.e, {
          label: "Show Weapon Raycasts",
          checked: iI.showWeaponRaycasts,
          onClick: II => {
            eI.d.setClientEscMenuOptions({
              showWeaponRaycasts: II
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, UI.jsx)(YI.e, {
          label: "Hide Nametags",
          checked: iI.hideNametags,
          onClick: II => {
            eI.d.setClientEscMenuOptions({
              hideNametags: II
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), RI.devTools.supports("sceneDownload") && (0, UI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, UI.jsx)(YI.e, {
            label: "Apply normal-based coloring",
            checked: kI,
            onClick: II => {
              PI(II), II && LI(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, UI.jsx)(YI.e, {
            label: "Apply depth-based coloring",
            checked: DI,
            onClick: II => {
              LI(II), II && PI(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, UI.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, UI.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, UI.jsx)(OI.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (II, JI) => {
                const iI = parseInt(II) || 6400;
                MI(iI)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: wI.toString()
            }), (0, UI.jsx)("span", {
              children: "X"
            }), (0, UI.jsx)(OI.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (II, JI) => {
                const iI = parseInt(II) || 3600;
                xI(iI)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: uI.toString()
            }), (0, UI.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, UI.jsxs)(TI.g, {
                onClick: () => {
                  XI("screenshot")
                },
                disabled: EI,
                children: [EI && (0, UI.jsx)(aI.d, {}), "Download Screenshot"]
              }), (0, UI.jsxs)(TI.g, {
                onClick: () => {
                  XI("glb")
                },
                disabled: rI,
                children: [rI && (0, UI.jsx)(aI.d, {}), "Download GLB"]
              })]
            })]
          }), (0, UI.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    iI(38682);
    var vI = iI(4056),
      zI = iI(5787),
      BI = iI(1488),
      IJ = iI(38687),
      JJ = iI(4956),
      iJ = iI(4972),
      pJ = iI(2083),
      rJ = iI(805),
      mJ = iI(2862),
      EJ = iI(2985),
      gJ = iI(38690),
      wJ = iI(2066),
      MJ = iI(468),
      uJ = iI(749),
      xJ = iI(4260),
      kJ = iI(2797),
      eJ = iI(6821),
      PJ = iI(38706),
      DJ = iI(38714),
      LJ = iI(6701),
      XJ = iI(4961),
      HJ = iI(38723),
      qJ = iI(3274),
      hJ = iI(4797),
      ZJ = iI(2771),
      KJ = iI(38737),
      yJ = iI(38740),
      cJ = iI(1427),
      nJ = iI.n(cJ),
      CJ = iI(1639),
      FJ = iI(1596),
      NJ = iI(38743),
      AJ = iI(5707),
      VJ = iI(4759),
      bJ = iI(4328);

    function WJ() {
      const {
        t: II
      } = (0, MI.D)(), {
        data: JI,
        failed: iI
      } = (0, VJ.h)(AJ.f, !0);
      return 0 === (null === JI || void 0 === JI ? void 0 : JI.length) || null === JI && !iI ? null : (0, UI.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, UI.jsx)("div", {
          className: "AccountSettingsLabel",
          children: II("paymentHistory:title")
        }), null === JI && iI && (0, UI.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: II("paymentHistory:loadFailed")
        }), null !== JI && (0, UI.jsx)("ul", {
          className: "PaymentHistoryList",
          children: JI.map((JI => (0, UI.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, UI.jsx)(bJ.c, {
              entry: JI
            }), (0, UI.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, UI.jsx)("div", {
                children: (0, bJ.j)(II, JI)
              }), (0, UI.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(JI.at).toLocaleDateString(), "number" === typeof JI.orderId && ` \xb7 ${II("paymentHistory:order",{orderId:JI.orderId})}`]
              })]
            })]
          }, (0, AJ.d)(JI))))
        })]
      })
    }
    var GJ = iI(38748),
      jJ = iI(5381),
      oJ = iI(1604),
      fJ = iI(1630),
      sJ = iI(1857),
      tJ = iI(7304),
      SJ = iI(1169),
      TJ = iI(1574),
      dJ = iI(1821),
      aJ = iI(3028),
      OJ = iI(38725),
      YJ = iI(38779),
      RJ = iI(7332);

    function QJ() {
      const {
        userContext: II,
        isUserContextUpdating: JI
      } = (0, mI.b)(), {
        t: iI
      } = (0, MI.D)(), [rI, EI] = (0, pI.useState)(!1), [gI, uI] = (0, pI.useState)(null), [xI, kI] = (0, pI.useState)(null), PI = (0, aJ.b)(), DI = JI || rI, LI = rI || JI && (null === xI || void 0 === xI ? void 0 : xI.account) === II.whamm;
      return (0, UI.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, UI.jsxs)(TI.Q, {
          onClick: async function() {
            if (!rI) {
              EI(!0);
              try {
                const JI = await async function() {
                  const [JI, pI] = await Promise.all([(0, OJ.c)(), lJ(II)]);
                  if (!PI.current) return oJ.c.ok();
                  const rI = (0, fJ.e)(II.getPlayerName(), !wI.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await sJ.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: rI
                        }
                      },
                      subtitle: (0, UI.jsx)(YJ.f, {
                        warning: UJ(II.hasLogin(), pI),
                        subscriptions: JI
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: pI ? iI("auth:deleteAccountTypedConfirm", {
                        playerName: rI
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return oJ.c.ok();
                  const mI = await (0, BI.postJsonWithMetricsCookiesAndJsonResponse)(`${TJ.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: eI.d.get("gameState")
                  }, {
                    retries: 3
                  }, II.getMetricsCookies());
                  if (mI.error) return oJ.c.error(mI.error);
                  const {
                    deletion: EI
                  } = mI;
                  return await sJ.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, UI.jsx)(YJ.d, {
                      deletion: EI
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, qI.isDiscordClient)() && (0, dJ.s)("User deleted their account"), RJ.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), kI({
                    account: II.whamm
                  }), (0, tJ.g)(II.whamm, {
                    keepStoredGuest: !0
                  }), oJ.c.ok()
                }(), pI = JI.isError() ? JI.asError().message : null;
                uI(pI)
              } catch (JI) {
                console.error("Failed to delete account:", JI), uI(iI("auth:genericDeleteAccountError"))
              }
              EI(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: DI,
          children: [LI && (0, UI.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, UI.jsx)(aI.d, {})
          }), iI("auth:deleteAccount")]
        }), gI && (0, UI.jsx)("div", {
          className: "DeleteAccountError",
          children: gI
        })]
      })
    }

    function UJ(II, JI) {
      return (0, qI.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : II ? "auth:deleteAccountLossWarning" : JI ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function lJ(II) {
      try {
        const {
          accountCreatedAt: JI
        } = await (0, SJ.i)(wJ.e.getPlayerProfile(II, {
          lowerCaseName: II.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== JI && Date.now() - JI >= 7 * MJ.i
      } catch (JI) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", JI), !0
      }
    }
    iI(38786);
    var vJ = iI(5489),
      zJ = iI(6662),
      BJ = iI(6660);

    function Ii() {
      const {
        t: II
      } = (0, MI.D)(), {
        data: JI,
        failed: iI
      } = (0, VJ.h)(vJ.c, !0), pI = null === JI ? null : (0, vJ.f)(JI);
      return (0, UI.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, UI.jsx)("div", {
          className: "AccountSettingsLabel",
          children: II("settingsMenu:blockedAndIgnoredPlayers")
        }), null === pI && !iI && (0, UI.jsx)(aI.d, {}), null === pI && iI && (0, UI.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [II("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, UI.jsx)(TI.g, {
            className: "SmallTextLight",
            onClick: () => {
              vJ.c.refresh()
            },
            children: II("general:tryAgain")
          })]
        }), 0 === (null === pI || void 0 === pI ? void 0 : pI.length) && (0, UI.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: II("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== pI && pI.length > 0 && (0, UI.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: pI.map((JI => {
            let {
              name: iI,
              exclusion: pI
            } = JI;
            const rI = BJ.g[pI];
            return (0, UI.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, UI.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: iI
              }), (0, UI.jsx)(TI.k, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, zJ.e)(rI, iI, {
                    chatMessage: null
                  })
                },
                children: II(BJ.i[rI].text)
              })]
            }, iI)
          }))
        })]
      })
    }
    const Ji = (0, pI.memo)((function(II) {
      var JI;
      let {
        inGame: iI
      } = II;
      const {
        t: rI,
        selectedLanguage: EI
      } = (0, MI.D)(), {
        hideSocialLocationFrom: gI
      } = (0, eI.o)(["hideSocialLocationFrom"]), uI = (0, ZJ.usePurchasesAllowed)(), xI = (0, jJ.g)();
      (0, XJ.j)();
      const kI = (0, vI.b)(),
        {
          userContext: DI,
          isUserContextUpdating: LI
        } = (0, mI.b)(),
        XI = (0, MJ.sc)((0, MI.m)(EI.code, "general:timeLeft"), DI.superRankInfo),
        HI = null === (JI = (0, KJ.c)(!0)) || void 0 === JI ? void 0 : JI.text,
        hI = Date.now(),
        ZI = (0, kJ.j)(hI),
        KI = (0, xJ.s)(hI),
        yI = (0, kJ.f)(hI),
        cI = (0, xJ.n)(ZI.id),
        {
          purchasing: nI,
          error: FI,
          purchase: NI
        } = (0, JJ.c)(iJ.e),
        AI = yI && (0, UI.jsxs)(TI.p, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, hJ.c)({
              productId: KI.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, UI.jsx)(xJ.h, {}), rI(cI.giftKey)]
        }),
        VI = (0, xJ.l)(DI.getPlayerRanks(), hI),
        bI = (0, xJ.p)(DI.superRankInfo, hI),
        WI = (0, DJ.e)(),
        GI = (0, LJ.e)(null !== bI && void 0 !== bI ? bI : hI, "superRankEnds:settingsLine"),
        jI = ZI.id !== uJ.s.id || (0, MJ.Ic)(DI.superRankInfo),
        oI = jI && !VI && (0, MJ.Ic)(DI.superRankInfo) ? DI.superRankInfo : null,
        fI = XI ? rI("general:timeLeft", {
          time: XI
        }) : !(jI && uI) && HI,
        [sI, tI] = (0, pI.useState)(!1),
        SI = (0, pI.useRef)(null);
      (0, zI.c)(SI, iI);
      const OI = (0, mJ.i)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        RI = DI !== BI.NULL_USER_CONTEXT && !DI.isLoggedIn(),
        QI = RI && 0 !== (null === OI || void 0 === OI ? void 0 : OI.length),
        lI = RI && !DI.hasLogin(),
        [cJ, AJ] = (0, pI.useState)([]),
        [VJ, bJ] = (0, pI.useState)(!1),
        oJ = DI.playerHasRank("youtuber"),
        fJ = (0, pI.useCallback)((() => wJ.e.getPlayerProfile(DI, {
          lowerCaseName: DI.getPlayerName().toLowerCase()
        }).then((II => {
          AJ(II.socialLinks)
        })).catch((II => {
          console.error("Failed to refresh social links", II)
        }))), [DI]);
      (0, pI.useEffect)((() => {
        const II = setInterval(kI, 1e3);
        return () => {
          clearInterval(II)
        }
      }), [kI]), (0, pI.useEffect)((() => {
        if (!oJ || LI) return;
        let II = !1;
        return bJ(!0), AJ([]), wJ.e.getPlayerProfile(DI, {
          lowerCaseName: DI.getPlayerName().toLowerCase()
        }).then((JI => {
          II || AJ(JI.socialLinks)
        })).catch((II => {
          console.error("Failed to load social links", II)
        })).finally((() => {
          II || bJ(!1)
        })), () => {
          II = !0
        }
      }), [oJ, LI, DI]);
      const sJ = (0, UI.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [rI("homePage:discordNamePopupTitle"), (0, UI.jsxs)(pJ.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, rJ.i)({
            name: DI.getPlayerName()
          }),
          onClick: iI ? void 0 : () => {
            PI.b.close()
          },
          children: [(0, UI.jsx)(dI.d, {
            name: "arrow-up-right-from-square"
          }), " ", rI(iI ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, UI.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [iI && (0, UI.jsx)(CJ.d, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: rI("settingsMenu:accountSettingsInGameWarning")
        }), iI && (0, UI.jsx)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: sJ
        }), (0, UI.jsxs)("div", {
          ref: SI,
          className: nJ()("AccountSettingsLockable", {
            AccountSettingsLocked: iI
          }),
          "data-pad-ignore": iI || void 0,
          children: [(0, UI.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [!iI && sJ, (0, UI.jsx)(gJ.d, {})]
          }), (0, UI.jsx)(YI.e, {
            label: (() => {
              if ((0, FJ.m)(gI)) {
                const II = (0, MI.m)(EI.code, "general:timeLeft"),
                  JI = (0, MJ.hb)(II, Date.now(), gI + FJ.k);
                return `${rI("settingsMenu:hideSocialLocation")} (${rI("general:timeLeft",{time:JI})})`
              }
              return rI("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const II = !(0, FJ.m)(gI);
              (0, CI.reportAnalyticsClick)({
                id: "social.hide_location",
                value: II ? "on" : "off"
              }), tI(!0), wJ.e.setHideSocialLocation(DI, II).then((() => {
                eI.d.set({
                  hideSocialLocationFrom: II ? Date.now() : null
                })
              })).finally((() => {
                tI(!1)
              }))
            },
            checked: (0, FJ.m)(gI),
            disabled: sI
          }), oJ && (0, UI.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, UI.jsx)("div", {
              className: "AccountSettingsLabel",
              children: rI("settingsMenu:socialLinks")
            }), VJ && (0, UI.jsx)(aI.d, {}), !VJ && (0, UI.jsx)(NJ.c, {
              socialLinks: cJ,
              editable: !0,
              userContext: DI,
              onLinksUpdated: fJ
            })]
          }), (0, UI.jsxs)("div", {
            className: "SettingBox",
            children: [(0, UI.jsx)("div", {
              className: "AccountSettingsLabel",
              children: rI(QI ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, UI.jsx)(EJ.b, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), (0, IJ.f)(DI) && (0, UI.jsxs)(UI.Fragment, {
              children: [(0, UI.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, UI.jsx)(IJ.b, {
                className: "AccountSettingsSignedInButton"
              })]
            })]
          }), null !== oI && (0, UI.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, UI.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, UI.jsx)(xJ.g, {
                tierId: oI.tier
              })
            }), (0, UI.jsx)(HJ.d, {})]
          }), !VI && uI && (0, UI.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, UI.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, UI.jsx)(xJ.g, {
                tierId: ZI.id
              })
            }), null !== bI && (0, UI.jsx)(eJ.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: bI,
              timeLeft: WI ? GI : void 0
            }), (0, UI.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, UI.jsxs)(TI.p, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, qJ.j)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, UI.jsx)(xJ.h, {}), rI(null !== bI ? "store:upgradeToHyperRank" : cI.getKey)]
              }), null !== bI && (0, UI.jsx)(PJ.c, {
                className: "AccountSettingsHyperRankProlong"
              }), AI]
            }), (0, UI.jsx)(jJ.d, {
              ...xI
            })]
          }), VI && (0, UI.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, UI.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, UI.jsx)(xJ.g, {
                tierId: ZI.id
              }), fI && (0, UI.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", fI, ")"]
              })]
            }), jI && (0, UI.jsx)(HJ.d, {}), uI && yI && (0, UI.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, MJ.Ic)(DI.superRankInfo) && (0, UI.jsx)(yJ.e, {
                subscribable: ZI.id === uJ.g.id,
                days: KI.product.days,
                price: KI.price,
                buying: nI,
                onBuyDays: () => {
                  NI(KI.id, "accountSettings")
                }
              }), AI]
            }), FI && (0, UI.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: rI(FI)
            }), (0, UI.jsx)(jJ.d, {
              ...xI
            })]
          }), (0, UI.jsx)(GJ.c, {}), (0, UI.jsx)(WJ, {}), wI.featureFlags.useSocialFeatures && (0, UI.jsx)(Ii, {}), (0, UI.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, UI.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, UI.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: rI(ii(lI, QI))
              }), (0, qI.isDiscordClient)() && (0, UI.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: rI("auth:discordActivityKickWarning")
              }), (0, UI.jsx)(QJ, {})]
            }), (0, UI.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: rI(lI ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function ii(II, JI) {
      return II ? JI ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var ri = iI(38795);

    function mi(II) {
      return `${Math.round(100*II)}%`
    }
    const Ei = (0, pI.memo)((function() {
      const {
        t: II
      } = (0, MI.D)(), {
        soundVolume: JI,
        musicVolume: iI,
        clientEscMenuOptions: pI
      } = (0, eI.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, UI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, UI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, UI.jsx)(YI.j, {
            name: II("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: iI,
            onChange: II => {
              eI.d.set({
                musicVolume: Math.round(100 * II) / 100
              })
            },
            format: mi
          }), (0, UI.jsx)(YI.j, {
            name: II("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: JI,
            onChange: II => {
              eI.d.set({
                soundVolume: Math.round(100 * II) / 100
              })
            },
            format: mi
          })]
        }), (0, UI.jsx)(YI.e, {
          label: II("settingsMenu:showSoundDirections"),
          checked: pI.showSoundDirections,
          onClick: II => {
            eI.d.setClientEscMenuOptions({
              showSoundDirections: II
            })
          },
          circleInfoText: II("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var gi = iI(1137),
      wi = iI(38852),
      Mi = iI(4667),
      ui = iI(38857),
      xi = iI(3229);
    const ki = {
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
      ei = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Pi(II) {
      let {
        setting: JI,
        value: iI
      } = II;
      const {
        t: rI
      } = (0, MI.D)(), mI = (0, aJ.b)(), [EI, gI] = (0, pI.useState)(null), [wI, uI] = (0, pI.useState)(!1), [xI, kI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        "remindersOn" === JI && (0, xi.h)().then((II => {
          mI.current && kI((() => II))
        }), (II => {
          console.error("Couldn't tell whether this device can take push notifications:", II)
        }))
      }), [JI, mI]), (0, UI.jsx)(YI.e, {
        className: nJ()({
          DailyDropSettingFailed: wI
        }),
        label: rI(ei[JI].label),
        checked: null !== EI && void 0 !== EI ? EI : iI,
        note: wI ? rI("dailyDrop:settingFailed") : void 0,
        onClick: II => {
          null === EI && (gI(II), uI(!1), II && null !== xI && xI().catch((II => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", II)
          })), (0, Mi.r)("daily_drop.setting", `${ei[JI].reportAs}_${II?"on":"off"}`), "remindersOn" === JI && (0, ui.k)(), (0, Mi.t)("hidden" === JI ? {
            hidden: II
          } : {
            remindersOn: II
          }).catch((II => {
            console.error(`Failed to save the Lucky Skin Block's ${JI} setting:`, II), mI.current && uI(!0)
          })).finally((() => {
            mI.current && gI(null)
          })))
        }
      })
    }
    const Di = (0, pI.memo)((function() {
      const {
        t: II
      } = (0, MI.D)(), {
        clientEscMenuOptions: JI
      } = (0, eI.o)(["clientEscMenuOptions"]), {
        userContext: iI
      } = (0, mI.b)(), pI = iI.dailyDrop;
      return (0, UI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [wI.featureFlags.useSocialFeatures && (0, UI.jsx)(YI.i, {
          label: II("notificationSettings:friendRequests"),
          options: gi.d.map((JI => ({
            value: JI,
            label: II(ki[JI].label)
          }))),
          value: JI.friendRequestNotifications,
          onChange: II => {
            eI.d.setClientEscMenuOptions({
              friendRequestNotifications: II
            })
          },
          circleInfoText: (0, UI.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: gi.d.map((JI => (0, UI.jsxs)("div", {
              children: [(0, UI.jsx)("b", {
                children: II(ki[JI].label)
              }), ": ", II(ki[JI].info)]
            }, JI)))
          })
        }), wI.featureFlags.useSocialFeatures && (0, UI.jsx)(YI.e, {
          label: II("settingsMenu:showFriendOnlineToasts"),
          checked: JI.showFriendOnlineToasts,
          onClick: II => {
            eI.d.setClientEscMenuOptions({
              showFriendOnlineToasts: II
            })
          }
        }), null !== pI && (0, UI.jsxs)(UI.Fragment, {
          children: [(0, UI.jsx)(Pi, {
            setting: "remindersOn",
            value: pI.remindersOn
          }), (0, UI.jsx)(Pi, {
            setting: "hidden",
            value: pI.hidden
          })]
        }), (0, UI.jsx)(wi.c, {})]
      })
    }));
    var Li = iI(955),
      Xi = iI(1042),
      Hi = iI(1098),
      qi = iI(5850),
      Zi = iI(5848),
      Ki = iI(19),
      yi = iI(38860),
      ci = iI(38869),
      ni = iI(38877),
      Ci = iI(6994),
      Fi = iI(38894),
      Ni = iI(38902),
      Ai = iI(38906),
      Vi = iI(32);

    function bi(II) {
      var JI, rI, mI;
      let {
        minChunkAddDist: EI,
        getValue: uI,
        onChange: xI,
        setApplySettingsCallback: kI
      } = II;
      const {
        t: PI
      } = (0, MI.D)(), {
        clientEscMenuOptions: DI
      } = (0, eI.o)(["clientEscMenuOptions", "showDistantNametags"]), [, qI] = (0, pI.useReducer)((II => II + 1), 0);
      (0, LI.d)("updatedChunkLoadDist", qI);
      const ZI = (0, pI.useRef)(DI.antiAliasing),
        KI = (0, pI.useRef)(DI.useWebGpu),
        [yI, nI] = (0, pI.useState)(null),
        [CI, FI] = (0, pI.useState)(!1),
        [NI, AI] = (0, pI.useState)((() => (0, Zi.f)(wI.featureFlags.settings.canUseShaderPacks))),
        [VI] = (0, pI.useState)((() => eI.d.isWebGpuDefaultOff())),
        [bI] = (0, pI.useState)(Xi.m),
        [WI] = (0, pI.useState)(Hi.n),
        [GI] = (0, pI.useState)((() => !0 === Vi.g.getItem(XI.Nc)));
      (0, pI.useEffect)((() => {
        let II = !1;
        return (0, wI.hasUsableWebGpuAdapter)().then((async JI => {
          const iI = !JI && await (0, Ai.g)();
          II || (nI(JI || iI), FI(iI))
        })), (0, Zi.j)(wI.featureFlags.settings.canUseShaderPacks) && (0, qi.i)().then((async JI => {
          const pI = null !== JI && await async function(II) {
            const [{
              isShaderPackActive: JI
            }, {
              loadPageShaderPackCompiler: pI
            }] = await Promise.all([iI.e(194).then((() => iI(9895))), Promise.all([iI.e(110), iI.e(187)]).then((() => iI(9864)))]);
            return JI(II, await pI())
          }(JI);
          II || AI(pI)
        })), () => {
          II = !0
        }
      }), []);
      const jI = (!(NI && !GI) || !CI) && yI,
        oI = (0, ci.d)(DI.useWebGpu, jI, NI, VI, bI, WI),
        fI = (0, gI.m)("lightingOverride"),
        sI = !(0, HI.G)(fI);
      let tI = "settingsMenu:enableLighting";
      sI && (tI = fI ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const SI = II => {
          var JI, iI;
          const pI = null !== (JI = II.antiAliasing) && void 0 !== JI ? JI : DI.antiAliasing,
            rI = null !== (iI = II.useWebGpu) && void 0 !== iI ? iI : DI.useWebGpu,
            mI = pI !== ZI.current || rI !== KI.current;
          kI(mI ? YI.l : null)
        },
        TI = (0, gI.m)("fogChunkDistanceOverride"),
        dI = (0, gI.m)("fogBlockDistanceOverride"),
        aI = !(0, HI.G)(TI) || !(0, HI.G)(dI),
        OI = aI ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [QI, lI] = (0, hI.e)(EI),
        [vI, zI] = (0, Ni.e)(EI),
        BI = PI("settingsMenu:chunkLoadDistanceDeviceLimit"),
        IJ = Math.min(null !== (JI = uI("chunkHorizAddDist")) && void 0 !== JI ? JI : EI[0], vI),
        [JJ] = (0, pI.useState)((() => (0, cI.l)("chunkHorizAddDist"))),
        [iJ] = (0, pI.useState)((() => (0, cI.l)("chunkVertAddDist"))),
        pJ = !aI && (0, cI.c)(DI, IJ);
      return (0, UI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, UI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, UI.jsx)(YI.j, {
            name: PI("settingsMenu:horizontalChunkLoadDistance"),
            min: EI[0],
            max: QI,
            selectableMax: vI,
            cappedNote: BI,
            cappedNoteOnPush: !0,
            formatLabel: (0, cI.i)(vI, JJ, EI),
            step: 1,
            initValue: IJ,
            onChange: II => {
              !0 === uI("showFog") && II < uI("fogChunkDistance") && xI("fogChunkDistance", II), xI("chunkHorizAddDist", II, JJ.toSave(II, vI, EI)), Ki.p.Mx("updatedChunkLoadDist")
            },
            circleInfoText: PI("settingsMenu:chunkLoadDistanceInfo")
          }), (0, UI.jsx)(YI.j, {
            name: PI("settingsMenu:verticalChunkLoadDistance"),
            min: EI[1],
            max: lI,
            selectableMax: zI,
            cappedNote: BI,
            cappedNoteOnPush: !0,
            formatLabel: (0, cI.i)(zI, iJ, EI),
            step: 1,
            initValue: Math.min(null !== (rI = uI("chunkVertAddDist")) && void 0 !== rI ? rI : EI[1], zI),
            onChange: II => {
              xI("chunkVertAddDist", II, iJ.toSave(II, zI, EI)), Ki.p.Mx("updatedChunkLoadDist")
            },
            circleInfoText: PI("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, UI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, UI.jsx)(YI.e, {
            label: PI(OI),
            checked: DI.showFog,
            onClick: II => {
              eI.d.setClientEscMenuOptions({
                showFog: II
              })
            },
            disabled: aI,
            className: nJ()({
              SettingBoxWarning: pJ
            })
          }), (0, UI.jsx)(YI.j, {
            name: PI("settingsMenu:fogChunkDistance"),
            min: EI[0],
            max: Li.g.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (mI = DI.fogChunkDistance) && void 0 !== mI ? mI : EI[0],
            onChange: II => {
              eI.d.setClientEscMenuOptions({
                fogChunkDistance: II
              }), Ki.p.Mx("fogChunkDistanceChanged", II)
            },
            circleInfoText: PI("settingsMenu:fogChunkDistanceInfo"),
            disabled: aI || !1 === uI("showFog"),
            className: nJ()({
              SettingBoxWarning: pJ
            })
          }), pJ && (0, UI.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: PI("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, UI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, UI.jsx)(yi.e, {}), (0, UI.jsx)(ni.c, {})]
        }), (0, UI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, UI.jsx)(YI.e, {
            label: PI("settingsMenu:chunkFadeIn"),
            checked: DI.chunkFadeIn,
            onClick: II => {
              eI.d.setClientEscMenuOptions({
                chunkFadeIn: II
              })
            },
            circleInfoText: PI("settingsMenu:chunkFadeInInfo")
          }), RI.devTools.supports("chunkBorders") && (0, UI.jsx)(YI.e, {
            label: PI("settingsMenu:showChunkBorders"),
            checked: DI.showChunkBorders,
            onClick: II => {
              eI.d.setClientEscMenuOptions({
                showChunkBorders: II
              })
            },
            circleInfoText: PI("settingsMenu:showChunkBordersInfo")
          }), (0, UI.jsx)(YI.e, {
            label: PI(tI),
            checked: DI.enableLighting,
            onClick: II => {
              eI.d.setClientEscMenuOptions({
                enableLighting: II
              })
            },
            disabled: sI
          }), (0, UI.jsx)(YI.e, {
            label: PI("settingsMenu:disableViewBobbing"),
            checked: DI.disableBobbing,
            onClick: II => {
              eI.d.setClientEscMenuOptions({
                disableBobbing: II
              })
            },
            circleInfoText: PI("settingsMenu:disableViewBobbingInfo")
          }), (0, UI.jsx)(YI.e, {
            label: PI("settingsMenu:antiAliasing"),
            checked: DI.antiAliasing,
            onClick: II => {
              SI({
                antiAliasing: II
              }), (0, Ci.h)("antiAliasing"), eI.d.setClientEscMenuOptions({
                antiAliasing: II
              })
            },
            circleInfoText: PI("settingsMenu:antiAliasingInfo")
          }), (0, UI.jsx)(YI.e, {
            label: PI("settingsMenu:pixelSmoothing"),
            checked: DI.pixelSmoothing,
            onClick: II => {
              eI.d.setClientEscMenuOptions({
                pixelSmoothing: II
              })
            },
            circleInfoText: PI("settingsMenu:pixelSmoothingInfo")
          }), (0, UI.jsx)(YI.e, {
            label: PI("settingsMenu:distantNametags"),
            checked: (0, Fi.b)(),
            onClick: II => {
              eI.d.set({
                showDistantNametags: II
              })
            },
            circleInfoText: PI("settingsMenu:distantNametagsInfo")
          }), (0, UI.jsx)(YI.e, {
            label: PI(oI.translationKey),
            checked: oI.checked,
            onClick: II => {
              SI({
                useWebGpu: II
              }), eI.d.setWebGpuSettingByToggle(II)
            },
            circleInfoText: PI("settingsMenu:newWebGpuInfo"),
            disabled: oI.disabled
          })]
        })]
      })
    }
    var Wi = iI(12477),
      Gi = (iI(38915), iI(38920)),
      ji = iI(12491),
      oi = iI(38923),
      fi = iI(38931),
      si = iI(38941),
      ti = iI(38960),
      Si = iI(38964),
      Ti = iI(38971);
    let di = "sky";

    function ai() {
      const {
        t: II
      } = (0, MI.D)(), {
        isTouchScreen: JI,
        gameState: iI,
        clientEscMenuOptions: rI
      } = (0, eI.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), mI = (0, Ti.j)(), [EI, gI] = (0, pI.useState)(di), wI = II => {
        di = II, gI(II)
      }, [uI, xI] = (0, pI.useState)(!1);
      return (0, UI.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, UI.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, UI.jsx)(ti.c, {
            className: "CrosshairPreviewStage",
            settings: mI,
            touch: JI,
            backdrop: EI,
            label: II("crosshairSettings:preview"),
            children: (0, UI.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, UI.jsx)(si.d, {
                backdrop: EI,
                onChange: wI
              }), (0, UI.jsxs)(TI.V, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  xI(!0)
                },
                children: [(0, UI.jsx)(dI.d, {
                  name: "expand"
                }), " ", II("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, UI.jsx)("div", {
          className: "SettingBox",
          children: (0, UI.jsx)(si.f, {
            settings: mI,
            touch: JI,
            backdrop: EI,
            onChange: Ti.e
          })
        }), (0, UI.jsx)(Si.b, {
          settings: mI,
          onChange: Ti.e
        }), JI && (0, UI.jsx)(ji.b, {
          note: (0, Gi.g)(JI, rI.touchActionButtons) ? II("crosshairSettings:touchNote") : void 0
        }), (0, UI.jsx)(oi.c, {
          settings: mI,
          onChange: Ti.e
        }), uI && (0, UI.jsx)(fi.c, {
          settings: mI,
          touch: JI,
          backdrop: EI,
          onBackdrop: wI,
          inGame: "inGame" === iI,
          onChange: Ti.e,
          onClose: () => {
            xI(!1)
          }
        })]
      })
    }
    var Oi = iI(12487),
      Yi = iI(8065),
      Ri = iI(38974),
      Qi = iI(38609),
      Ui = (iI(38995), iI(38601)),
      li = iI(2253),
      vi = iI(5349),
      zi = iI(5158),
      Bi = iI(39004),
      Ip = iI(39011),
      Jp = iI(39014),
      ip = iI(39016);

    function pp(II, JI, iI) {
      return II.attachmentsRefused && JI > 0 ? "feedback:sentWithoutAttachments" : II.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : Ip.y[iI]
    }

    function rp(II) {
      let {
        onSent: JI
      } = II;
      const {
        t: iI
      } = (0, MI.D)(), {
        gameState: rI
      } = (0, eI.o)(["gameState"]), mI = (0, Ui.m)(), [EI] = (0, pI.useState)(Bi.i), {
        opened: gI
      } = EI, [wI, uI] = (0, pI.useState)(gI.kind), [xI, kI] = (0, pI.useState)(gI.categories), [PI, DI] = (0, pI.useState)(gI.severities), [LI, XI] = (0, pI.useState)(gI.text), [HI, qI] = (0, pI.useState)(gI.game), [hI, ZI] = (0, pI.useState)([]), [KI, yI] = (0, pI.useState)(!1), [cI, nI] = (0, pI.useState)(null), [CI, FI] = (0, pI.useState)(0), NI = (0, pI.useRef)(!0), AI = (0, pI.useRef)(!1), VI = (0, pI.useRef)(gI);
      VI.current = {
        kind: wI,
        categories: xI,
        severities: PI,
        text: LI,
        game: HI
      }, (0, pI.useEffect)((() => () => {
        NI.current = !1, AI.current || (0, Bi.l)(VI.current, EI)
      }), [EI]);
      const bI = "bug" === wI,
        WI = xI[wI],
        GI = PI[wI],
        jI = LI.trim(),
        oI = jI.length >= mI.minTextLength,
        fI = null !== WI && oI && !KI,
        sI = "inGame" !== rI,
        tI = (0, Jp.d)(),
        SI = (0, Ip.t)(mI),
        dI = async () => {
          if (null === WI || !fI) return;
          yI(!0), nI(null);
          const II = HI.trim(),
            iI = {
              kind: wI,
              category: WI,
              ...null === GI ? {} : {
                severity: GI
              },
              text: jI,
              files: hI,
              ...sI && "" !== II ? {
                game: II
              } : {}
            },
            pI = VI.current;
          let rI;
          AI.current = !0, (0, Bi.p)(pI, EI.owner);
          try {
            rI = await (0, Ui.s)(iI)
          } catch (MI) {
            console.warn("The feedback form's report threw", MI), rI = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === rI.ok) return (0, Bi.e)(pI), li.k.showMessage({
            translationKey: pp(rI, hI.length, wI)
          }), void JI();
          if (!NI.current) {
            const II = "disabled" === rI.reason ? "feedback:disabled" : (0, Bi.f)(pI) ? "feedback:failedKept" : "feedback:failed";
            return void li.k.showMessage({
              translationKey: II
            })
          }
          const gI = function(II, JI) {
            switch (II.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, Ip.x)(II.refusal, JI);
              default:
                return "feedback:failed"
            }
          }(rI, mI);
          AI.current = !1, yI(!1), nI(gI)
        }, aI = bI ? Ui.f.map((II => ({
          value: II,
          label: iI(Ip.h[II])
        }))) : Ui.i.map((II => ({
          value: II,
          label: iI(Ip.n[II])
        })));
      return (0, UI.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, UI.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: KI,
          children: (0, UI.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, UI.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, UI.jsx)(zi.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: iI("feedback:title"),
                options: Ui.j.map((II => ({
                  value: II,
                  label: iI(Ip.q[II])
                }))),
                value: wI,
                onChange: uI
              })
            }), (0, UI.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, UI.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: iI("feedback:type")
              }), (0, UI.jsx)(vi.e, {
                options: aI,
                value: null !== WI && void 0 !== WI ? WI : "",
                placeholder: iI("feedback:chooseType"),
                disabled: KI,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: II => {
                  if (bI && "social" === II.value) return FI(CI + 1), void(0, ip.c)(rI);
                  kI(bI ? {
                    ...xI,
                    bug: II.value
                  } : {
                    ...xI,
                    feedback: II.value
                  })
                }
              }, `${wI}-${CI}`)]
            }), (0, UI.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, UI.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: iI(Ip.E[wI])
              }), (0, UI.jsx)(zi.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: iI(Ip.E[wI]),
                options: Ui.o.map((II => ({
                  value: II,
                  label: iI(Ip.B[wI][II])
                }))),
                value: GI,
                onChange: II => {
                  DI({
                    ...PI,
                    [wI]: II
                  })
                }
              })]
            }), sI && (0, UI.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, UI.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: iI("general:game")
              }), (0, UI.jsx)(OI.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: gI.game,
                placeholderText: iI("feedback:gamePlaceholder"),
                ariaLabel: iI("feedback:gamePlaceholder"),
                onValueChange: qI
              })]
            }), (0, UI.jsx)(OI.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: mI.maxTextLength,
              defaultValue: gI.text,
              placeholderText: iI(Ip.l[wI]),
              ariaLabel: iI(Ip.l[wI]),
              onValueChange: XI
            }), (0, UI.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, UI.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!oI && iI("feedback:tooShort", SI), oI && null === WI && iI("feedback:chooseTypeToSend")]
              }), (0, UI.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${LI.length} / ${mI.maxTextLength}`
              })]
            }), tI && (0, UI.jsx)(Jp.b, {
              files: hI,
              onChange: ZI,
              limits: mI,
              disabled: KI
            }), bI && (0, UI.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: iI("feedback:playerReportNote")
            })]
          })
        }), null !== cI && (0, UI.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: iI(cI, SI)
        }), (0, UI.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, UI.jsx)(TI.g, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              dI()
            },
            disabled: !fI,
            loading: KI,
            children: iI("feedback:send")
          })
        })]
      })
    }

    function mp() {
      const [II, JI] = (0, pI.useState)(0);
      return (0, pI.useEffect)((() => {
        (0, Qi.e)()
      }), []), (0, UI.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, UI.jsx)(rp, {
          onSent: () => {
            JI((II => II + 1))
          }
        }, II)
      })
    }

    function Ep() {
      return Promise.all([iI.e(110), iI.e(187), iI.e(186), iI.e(140), iI.e(195)]).then((() => iI(45142))).then((II => ({
        default: II.ShaderPackCategory
      })), (II => (console.error("Failed to load the shader pack settings", II), {
        default: gp
      })))
    }

    function gp() {
      const {
        t: II
      } = (0, MI.D)();
      return (0, UI.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: II("shaderPack:tabLoadFailed")
      })
    }
    const wp = (0, pI.lazy)((() => iI.e(360).then((() => iI(45134))).then((II => ({
        default: II.BloxdInformation
      }))))),
      Mp = (0, pI.lazy)(Ep);

    function xp() {
      const II = new Date,
        JI = 6 * (II.getMonth() + II.getDate()) % XI.D.length;
      return [...XI.D, ...XI.D].slice(JI, JI + 6)
    }

    function kp() {
      const {
        t: II
      } = (0, MI.D)(), [JI] = (0, pI.useState)(xp);
      return (0, UI.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, UI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, UI.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: II("settingsMenu:unblockedDomainsDescription")
          }), (0, UI.jsx)("div", {
            className: "AlternativeDomainsList",
            children: JI.map((II => (0, UI.jsxs)(TI.g, {
              onClick: () => {
                window.open(`https://${II}`)
              },
              children: [(0, UI.jsx)(dI.d, {
                name: "arrow-up-right-from-square"
              }), " ", II]
            }, II)))
          })]
        })
      })
    }
    const ep = (0, pI.memo)((function(II) {
      let {
        tab: JI,
        inGame: iI,
        minChunkAddDist: rI,
        setApplySettingsCallback: mI
      } = II;
      switch (JI) {
        case "account":
          return (0, UI.jsx)(Ji, {
            inGame: iI
          });
        case "general":
          return (0, UI.jsx)(ri.c, {
            inGame: iI
          });
        case "audio":
          return (0, UI.jsx)(Ei, {});
        case "notifications":
          return (0, UI.jsx)(Di, {});
        case "graphics":
          return (0, UI.jsx)(bi, {
            minChunkAddDist: rI,
            getValue: cI.f,
            onChange: cI.p,
            setApplySettingsCallback: mI
          });
        case "texturePack":
          return (0, UI.jsx)(Yi.e, {});
        case "jk":
          return (0, UI.jsx)(pI.Suspense, {
            fallback: (0, UI.jsx)(aI.d, {}),
            children: (0, UI.jsx)(Mp, {
              setApplySettingsCallback: mI
            })
          });
        case "controls":
          return (0, UI.jsx)(Wi.g, {});
        case "crosshair":
          return (0, UI.jsx)(ai, {});
        case "controller":
          return (0, UI.jsx)(Oi.c, {});
        case "information":
          return (0, UI.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, UI.jsx)("div", {
              className: "SettingBox",
              children: (0, UI.jsx)(pI.Suspense, {
                fallback: null,
                children: (0, UI.jsx)(wp, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, UI.jsx)(kp, {});
        case "replayViewer":
          return (0, UI.jsx)(Ri.d, {});
        case "developerTools":
          return (0, UI.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, UI.jsx)(lI, {
              setApplySettingsCallback: mI
            })
          });
        case "feedback":
          return (0, UI.jsx)(mp, {})
      }
    }));

    function Pp(II) {
      return II ? "general" : "account"
    }
    const Dp = new Map,
      Lp = [2, 2],
      Xp = (0, pI.memo)((function(II) {
        let {
          show: JI
        } = II;
        const {
          gameState: iI,
          openSettingsCategory: rI
        } = (0, eI.o)(["gameState", "openSettingsCategory"]), {
          userContext: nI
        } = (0, mI.b)(), {
          t: FI
        } = (0, MI.D)(), AI = (0, sI.b)(), VI = (0, pI.useContext)(tI.g).tabs, [bI, GI] = (0, pI.useState)(null), jI = (0, pI.useRef)(null), dI = (0, gI.m)("minChunkAddDist"), aI = "inGame" === iI, [OI, YI] = (0, pI.useState)({
          tab: Pp(aI),
          seq: 0
        }), RI = (0, pI.useRef)(0), [QI, lI] = (0, pI.useState)(null), vI = (0, pI.useRef)(QI);
        vI.current = QI;
        const [zI, BI] = (0, pI.useState)(!1), IJ = (0, pI.useRef)(null), JJ = (0, LI.h)(kI.h, (0, kI.c)()), iJ = (II, JI, iI) => {
          switch (II) {
            case "replayViewer":
              return aI;
            case "developerTools":
              return (0, EI.h)(nI);
            case "texturePack":
              return wI.featureFlags.settings.canChangeTexturePack;
            case "jk":
              return wI.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return wI.featureFlags.useSocialFeatures || null !== nI.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== qI.siteUsed;
            case "controller":
              return wI.featureFlags.useControllerSupport && (JJ || "controller" === JI);
            case "feedback":
              return iI;
            default:
              return !0
          }
        }, pJ = OI.tab, rJ = Object.keys(KI.d).filter((II => iJ(II, pJ, AI || zI))), mJ = rJ.includes(pJ) ? pJ : Pp(aI), [EJ, gJ] = (0, pI.useState)(!1);
        if (EJ !== JI && (gJ(JI), RI.current++, JI)) {
          const II = eI.d.get("openSettingsCategory");
          IJ.current = II, BI(AI);
          const JI = (0, yI.l)() ? Dp.get(aI) : void 0,
            iI = null !== II && void 0 !== II ? II : JI;
          YI({
            tab: void 0 !== iI && iJ(iI, iI, AI) ? iI : Pp(aI),
            seq: OI.seq + 1
          }), lI(null)
        }(0, LI.d)("toggleFullCoordinateOverlay", (() => {
          const II = (0, cI.f)("showCoordinates") && (0, cI.f)("showChunkCoordinates") && (0, cI.f)("showFPS");
          (0, cI.p)("showCoordinates", !II), (0, cI.p)("showChunkCoordinates", !II), (0, cI.p)("showFPS", !II)
        }));
        const wJ = null !== bI && void 0 !== bI ? bI : VI;
        (0, pI.useEffect)((() => {
          if (JI && null !== wJ) return function(II) {
            if (NI) return () => {};
            let JI = null,
              iI = null;
            const pI = () => {
                var II;
                null !== iI && (clearTimeout(iI), iI = null), null === (II = JI) || void 0 === II || II.disconnect(), JI = null
              },
              rI = () => {
                const JI = WI(II);
                null !== JI && (NI = !0, pI(), (0, CI.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: fI(window.location.hostname, oI(JI))
                }))
              };
            return iI = setTimeout((() => {
              iI = null, rI(), NI || (JI = new MutationObserver(rI), JI.observe(II, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), pI
          }(wJ)
        }), [JI, wJ]), (0, pI.useLayoutEffect)((() => {
          null !== jI.current && (jI.current.scrollTop = 0)
        }), [OI.seq]), (0, pI.useEffect)((() => {
          if ((0, HI.G)(dI)) return;
          const [II, JI] = (0, xI.d)(), [iI, pI] = (0, hI.e)(dI), rI = (0, ZI.f)(dI[0], II, iI), mI = (0, ZI.f)(dI[1], JI, pI);
          uI.gameBridge.send("setChunkAddDistance", {
            horizontal: rI,
            vertical: mI
          })
        }), [dI]);
        const MJ = (0, pI.useCallback)((II => {
            lI((() => II))
          }), []),
          uJ = (0, pI.useRef)(!1),
          xJ = (0, pI.useCallback)((async () => {
            const II = vI.current;
            if (null !== II) {
              vI.current = null, lI(null), uJ.current = !0;
              try {
                await II()
              } finally {
                uJ.current = !1
              }
            }
          }), []),
          kJ = (0, pI.useCallback)((async II => {
            Dp.set(aI, II);
            const JI = ++RI.current;
            II !== mJ && await xJ(), JI === RI.current && YI((JI => ({
              tab: II,
              seq: JI.seq + 1
            })))
          }), [aI, mJ, xJ]);
        return (0, pI.useEffect)((() => {
          if (null !== rI) {
            if (eI.d.set({
                openSettingsCategory: null
              }), IJ.current === rI) return IJ.current = null, void Dp.set(aI, rI);
            kJ(rI)
          }
        }), [rI, aI, kJ]), (0, pI.useEffect)((() => {
          if (JI) return PI.b.registerStepBack((() => !!uJ.current || null !== vI.current && (xJ().then((() => {
            (0, DI.r)(PI.b.stack()) === XI.r.SETTINGS && PI.b.back()
          })), !0)))
        }), [JI, xJ]), JI ? (0, UI.jsx)(SI.f, {
          tabs: rJ.map((II => ({
            value: II,
            icon: KI.d[II].icon,
            label: FI(KI.d[II].displayName)
          }))),
          value: mJ,
          ariaLabel: FI("general:settings"),
          swipeable: !0,
          tabsRef: GI,
          tallTabs: !0,
          onChange: II => {
            kJ(II)
          },
          children: (0, UI.jsx)("div", {
            ref: jI,
            className: "SettingsMenu",
            children: (0, UI.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, UI.jsx)(ep, {
                tab: mJ,
                inGame: aI,
                minChunkAddDist: null !== dI && void 0 !== dI ? dI : Lp,
                setApplySettingsCallback: MJ
              }, mJ), null !== QI && (0, UI.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, UI.jsx)(TI.g, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    xJ()
                  },
                  children: FI("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var Hp = iI(39023),
      qp = iI(39038),
      hp = iI(7080),
      Zp = iI(6452),
      Kp = iI(6548),
      yp = iI(39043),
      cp = iI(39133),
      np = iI(4646),
      Cp = iI(1432),
      Fp = (iI(39027), iI(39137)),
      Np = iI(4394),
      Ap = iI(38629);
    const Vp = (0, pI.lazy)((() => Promise.resolve().then((() => iI(7313))).then((II => II.inGameUiLoaded().then((() => ({
        default: II.Lobbyleaderboard
      }))))))),
      bp = (0, pI.lazy)((() => Promise.all([iI.e(331), iI.e(362), iI.e(357)]).then((() => iI(45178))).then((II => ({
        default: II.LobbyManageView
      })))));

    function Wp(II) {
      let {
        show: JI
      } = II;
      return JI ? (0, UI.jsx)(Gp, {}) : null
    }

    function Gp() {
      const {
        t: II
      } = (0, MI.D)(), JI = (0, Np.b)();
      return (0, UI.jsxs)(pI.Suspense, {
        fallback: (0, UI.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, UI.jsx)(aI.d, {})
        }),
        children: [JI && (0, UI.jsx)(bp, {
          leaderboard: (0, UI.jsx)(Vp, {})
        }), !JI && (0, UI.jsxs)(SI.e, {
          bleed: !0,
          children: [(0, UI.jsx)(Ap.c, {
            tabs: [{
              value: "lobby",
              icon: "trophy",
              label: II("general:lobby")
            }],
            value: "lobby",
            ariaLabel: II("general:lobby"),
            onChange: () => {}
          }), (0, UI.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            children: [(0, UI.jsx)(Fp.d, {}), (0, UI.jsx)(Vp, {})]
          })]
        })]
      })
    }
    var jp = iI(4581),
      op = iI(1680),
      fp = iI(5218),
      sp = iI(5426),
      tp = iI(38654),
      Sp = iI(756),
      Tp = iI(4975),
      dp = iI(5735),
      ap = iI(4325),
      Op = iI(1189),
      Yp = iI(39144);
    const Rp = {
      radius: 50,
      min: 36,
      max: 70
    };

    function Qp() {
      const {
        userContext: II
      } = (0, mI.b)(), JI = (0, pI.useRef)(null), iI = (0, dp.g)("pauseMenu"), rI = (0, Op.e)("(max-aspect-ratio: 2/3)"), [EI, gI] = (0, pI.useState)(!1), wI = (0, pI.useMemo)((() => {
        var JI;
        return {
          name: II === BI.NULL_USER_CONTEXT ? "" : II.getPlayerName(),
          ranks: II.getPlayerRanks(),
          nameColour: null !== (JI = II.getPlayerCosmetics().nameColour) && void 0 !== JI ? JI : Sp.e
        }
      }), [II]), MI = II.getPlayerCosmetics(), uI = JSON.stringify(MI);
      (0, pI.useEffect)((() => {
        var II;
        null !== (II = JI.current) && void 0 !== II && II.isReady() && JI.current.setAllCosmetics(MI)
      }), [uI]);
      const xI = (0, UI.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, UI.jsx)(ap.b, {
          cosmetics: MI
        })
      });
      return iI || EI ? (0, UI.jsx)("div", {
        className: "PauseMenuCharacter",
        children: xI
      }) : (0, UI.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, UI.jsx)(Tp.d, {
          ref: JI,
          owner: "pauseMenu",
          nametag: wI,
          zoom: rI ? void 0 : Rp,
          loadingOutfit: MI,
          still: !(0, Yp.p)(MI),
          onReady: () => {
            JI.current.setAllCosmetics(MI)
          },
          onSetupFailed: () => {
            gI(!0)
          }
        })
      })
    }
    var Up = iI(2734),
      lp = iI(4429),
      vp = iI(39158);

    function zp(II) {
      let {
        canInvite: JI
      } = II;
      const {
        t: iI
      } = (0, MI.D)(), {
        shownLobbyName: pI
      } = (0, Up.n)("connectedGame"), rI = (0, vp.d)();
      return (0, UI.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, UI.jsx)(Bp, {
          gameTitle: rI,
          lobbyName: pI
        }), JI && (0, UI.jsxs)(TI.V, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: lp.i,
          children: [(0, UI.jsx)(dI.d, {
            name: "user-plus"
          }), iI("general:invite")]
        })]
      })
    }

    function Bp(II) {
      let {
        gameTitle: JI,
        lobbyName: iI
      } = II;
      const rI = (0, pI.useRef)(null),
        [mI, EI] = (0, pI.useState)("closed"),
        [gI, wI] = (0, pI.useState)(!1);
      (0, pI.useLayoutEffect)((() => {
        const II = rI.current,
          JI = new ResizeObserver((() => {
            const JI = Array.from(II.children).some((II => II.scrollWidth > II.clientWidth));
            wI(JI), JI || EI("closed")
          }));
        return JI.observe(II), () => {
          JI.disconnect()
        }
      }), [JI, iI]);
      const MI = "closed" !== mI && gI;
      return (0, UI.jsxs)("div", {
        className: nJ()("PauseMenuGameNames", {
          Expandable: gI
        }),
        ...gI ? (0, TI.fb)() : {},
        "aria-expanded": gI ? "open" === mI : void 0,
        onClick: gI ? () => {
          EI("open" === mI ? "closing" : "open")
        } : void 0,
        children: [(0, UI.jsxs)("div", {
          ref: rI,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === mI || void 0,
          children: [(0, UI.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === JI && (0, UI.jsx)(aI.d, {}), JI]
          }), iI && (0, UI.jsxs)(UI.Fragment, {
            children: [(0, UI.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, UI.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: iI
            })]
          })]
        }), MI && (0, UI.jsxs)("div", {
          className: nJ()("PauseMenuGameNamesFull", {
            Closing: "closing" === mI
          }),
          onAnimationEnd: () => {
            "closing" === mI && EI("closed")
          },
          children: [(0, UI.jsxs)("div", {
            children: [null === JI && (0, UI.jsx)(aI.d, {}), JI]
          }), iI && (0, UI.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: iI
          })]
        })]
      })
    }
    var Ir = iI(1467),
      Jr = iI(121),
      ir = iI(1447),
      pr = iI(4122),
      rr = iI(4634);

    function mr() {
      const {
        t: II
      } = (0, MI.D)();
      return (0, qI.isDiscordClient)() ? (0, UI.jsx)(TI.Q, {
        onClick: () => {
          (0, dJ.s)()
        },
        children: (0, UI.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, UI.jsx)(dI.d, {
            name: "right-from-bracket"
          }), II("settingsMenu:exitGame")]
        })
      }) : null
    }

    function Er() {
      const {
        t: II
      } = (0, MI.D)(), {
        userContext: JI,
        isUserContextUpdating: iI
      } = (0, mI.b)(), pI = (0, mJ.j)({
        enabled: !iI && !JI.isLoggedIn()
      });
      return null === pI || 0 === pI.length ? null : (0, UI.jsx)(TI.g, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          PI.b.openAccountSettings()
        },
        children: (0, UI.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, UI.jsx)(dI.d, {
            name: "triangle-exclamation"
          }), II("auth:login")]
        })
      })
    }

    function gr() {
      const {
        t: II
      } = (0, MI.D)(), {
        userContext: JI,
        isUserContextUpdating: iI
      } = (0, mI.b)();
      if (iI) return null;
      const pI = (0, rJ.i)({
        name: JI.getPlayerName()
      });
      return (0, UI.jsx)(TI.g, {
        padKey: "pauseMenu-profile",
        href: Jr.currentUrl.mergeSearchParamsInto(pI),
        touchPressOn: "pointerup",
        onClick: () => {
          (0, rr.c)(JI)
        },
        children: (0, UI.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, UI.jsx)(dI.d, {
            name: "user"
          }), (0, UI.jsx)("span", {
            className: "PauseMenuIconName",
            children: II("general:profile")
          })]
        })
      })
    }

    function wr() {
      const {
        userContext: II
      } = (0, mI.b)(), JI = II.getPlayerCosmetics().profileEffect, iI = JI ? pr.g[JI] : void 0;
      return (0, UI.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [iI && (0, UI.jsx)(iI, {
          simple: !0
        }), (0, Ir.b)().motion && (0, UI.jsx)(ir.d, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var Mr = iI(2648),
      ur = iI(39162),
      xr = iI(4640),
      kr = iI(4366),
      er = iI(12250);
    const Pr = (0, jp.c)() ? {
      Label: (0, pI.lazy)((() => Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(321), iI.e(358), iI.e(356), iI.e(355)]).then((() => iI(44962))).then((II => ({
        default: II.AchievementsTabLabel
      }))))),
      Shown: (0, pI.lazy)((() => Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(321), iI.e(358), iI.e(356), iI.e(355)]).then((() => iI(44962))).then((II => ({
        default: II.AchievementsTabShown
      })))))
    } : null;

    function Dr(II) {
      let {
        action: JI
      } = II;
      const {
        isTouchScreen: iI
      } = (0, eI.o)(["isTouchScreen"]), pI = (0, yI.D)();
      return iI && !pI ? null : (0, UI.jsx)(Mr.d, {
        className: "PauseMenuKey",
        noaAction: JI,
        padHidesKey: !0
      })
    }

    function Lr(II) {
      let {
        page: JI,
        icon: iI,
        Button: pI = TI.g,
        className: rI,
        title: mI,
        analyticsClick: EI,
        padDefaultFocus: gI,
        children: wI
      } = II;
      return (0, UI.jsx)(pI, {
        className: rI,
        title: mI,
        analyticsClick: EI,
        padDefaultFocus: gI,
        padKey: `pauseMenu-${JI}`,
        touchPressOn: "pointerup",
        onClick: () => {
          PI.b.openPage(JI)
        },
        children: (0, UI.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, UI.jsx)(dI.d, {
            name: iI
          }), wI]
        })
      })
    }

    function Xr(II) {
      let {
        icon: JI,
        name: iI,
        padKey: pI,
        className: rI,
        analyticsClick: mI,
        onClick: EI,
        children: gI
      } = II;
      return (0, UI.jsxs)(TI.V, {
        className: nJ()("PauseMenuIconButton", rI),
        title: iI,
        analyticsClick: mI,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: pI,
        onClick: EI,
        children: [(0, UI.jsx)(dI.d, {
          name: JI
        }), iI && (0, UI.jsx)("span", {
          className: "VisuallyHidden",
          children: iI
        }), gI && (0, UI.jsx)("span", {
          className: "PauseMenuIconBadges",
          children: gI
        })]
      })
    }

    function Hr(II) {
      let {
        page: JI,
        labelled: iI = !1,
        ...pI
      } = II;
      return iI ? (0, UI.jsxs)(Lr, {
        page: JI,
        icon: pI.icon,
        className: pI.className,
        title: pI.name,
        analyticsClick: pI.analyticsClick,
        children: [pI.name && (0, UI.jsx)("span", {
          className: "PauseMenuIconName",
          children: pI.name
        }), pI.children]
      }) : (0, UI.jsx)(Xr, {
        ...pI,
        padKey: `pauseMenu-${JI}`,
        onClick: () => {
          PI.b.openPage(JI)
        }
      })
    }

    function qr(II) {
      let {
        show: JI
      } = II;
      const {
        t: iI
      } = (0, MI.D)(), {
        gameState: rI
      } = (0, eI.o)(["gameState"]), mI = (0, sp.e)(), EI = (0, qJ.C)(), {
        view: uI
      } = (0, Mi.w)(), xI = (0, kr.C)().length > 0, kI = !!(0, gI.m)("canCustomiseChar"), DI = (0, kr.y)(), LI = (0, gI.m)("lobbyLeaderboardInfo"), HI = (0, gI.m)("lobbyManage"), qI = (0, kr.u)(), hI = "dot" === EI || null === EI && "ready" === (null === uI || void 0 === uI ? void 0 : uI.kind), ZI = "inGame" === rI, KI = !ZI || kI, yI = Pr && (0, UI.jsx)(Hr, {
        page: XI.A,
        icon: "trophy",
        labelled: !ZI,
        className: "PauseMenuAchievements",
        children: (0, UI.jsx)(pI.Suspense, {
          fallback: null,
          children: (0, UI.jsx)(Pr.Label, {
            labelled: !ZI
          })
        })
      }), cI = yI && Pr && (0, UI.jsx)(pI.Suspense, {
        fallback: yI,
        children: (0, UI.jsx)(Pr.Shown, {
          children: yI
        })
      });
      return (0, UI.jsxs)("div", {
        className: nJ()("PauseMenuScroll", {
          PauseMenuHub: !ZI
        }),
        style: JI ? void 0 : {
          display: "none"
        },
        children: [!ZI && (0, UI.jsx)(wr, {}), (0, UI.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, UI.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, UI.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, UI.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, UI.jsx)(aI.d, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), ZI && (0, UI.jsx)(zp, {
                canInvite: xI
              })]
            }), ZI && (0, UI.jsx)(TI.p, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                PI.b.close(), (0, op.r)(op.b)
              },
              children: (0, UI.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, UI.jsx)(dI.d, {
                  name: "play"
                }), iI("general:resume")]
              })
            }), (0, Mi.o)(uI) && (0, UI.jsxs)(Lr, {
              page: XI.r.COSMETIC_SHOP,
              icon: "store",
              Button: TI.M,
              children: [iI("store:title"), "new" === EI && (0, UI.jsx)(ur.b, {}), hI && (0, UI.jsx)("span", {
                className: "PauseMenuStoreDot"
              })]
            }), (0, UI.jsx)(Lr, {
              page: XI.r.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !ZI,
              children: iI("general:settings")
            }), ZI && (0, UI.jsx)(tp.b, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !ZI && (0, UI.jsx)(Er, {}), !ZI && (0, UI.jsx)(mr, {}), (0, UI.jsxs)("div", {
              className: nJ()("PauseMenuIconRow", {
                PauseMenuIconRowLabelled: !ZI
              }),
              children: [!ZI && cI, ZI && wI.featureFlags.useSocialFeatures && (0, UI.jsx)(Hr, {
                page: XI.r.SOCIAL,
                icon: "user-group",
                name: iI("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                children: (0, UI.jsx)(xr.b, {})
              }), mI && (0, UI.jsx)(Hr, {
                page: XI.r.SEASON_PASS,
                icon: "ticket-perforated",
                name: ZI ? (0, fp.I)(iI, mI.seasonId) : iI("seasonPass:title"),
                className: nJ()({
                  PauseMenuChristmasButton: !ZI && (0, Ir.b)().theme
                }),
                labelled: !ZI
              }), ZI && cI, !ZI && (0, UI.jsx)(gr, {}), ZI && (0, er.b)({
                lobbyLeaderboardInfo: LI,
                lobbyManage: HI
              }) && (0, UI.jsx)(Xr, {
                icon: kr.n.icon,
                name: iI("general:lobby"),
                padKey: `pauseMenu-${XI.r.LOBBY_LEADERBOARD}`,
                onClick: kr.n.open
              }), ZI && DI && (0, UI.jsx)(Xr, {
                icon: kr.s.icon,
                name: iI("general:tasksAndLeaderboards"),
                padKey: "pauseMenu-tasks",
                onClick: kr.s.open
              }), ZI && qI && (0, UI.jsx)(Xr, {
                icon: qI.icon,
                name: iI("general:codeEditor"),
                padKey: "pauseMenu-codeEditor",
                onClick: qI.open
              })]
            })]
          }), (0, UI.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [JI && (0, UI.jsx)(Qp, {}), KI && (0, UI.jsxs)(Lr, {
              page: XI.r.CUSTOMISATION,
              icon: "shirt",
              children: [iI("general:customize"), (0, UI.jsx)(Dr, {
                action: "OpenCharacterCustomization"
              })]
            })]
          })]
        })]
      })
    }
    iI(4802), iI(39164);
    var hr = iI(5109),
      Zr = iI(2123),
      Kr = iI(4268),
      yr = iI(4824),
      cr = iI(4836),
      nr = iI(4752),
      Cr = iI(2014),
      Fr = iI(4948),
      Nr = iI(4832),
      Ar = iI(5166),
      Vr = iI(3386),
      br = iI(5334),
      Wr = iI(3382),
      Gr = iI(39168),
      jr = iI(3281),
      or = iI(5322),
      fr = iI(5340),
      sr = iI(5301),
      tr = iI(39174),
      Sr = iI(39257),
      Tr = iI(4969),
      dr = iI(39266),
      ar = iI(39279),
      Or = iI(4308),
      Yr = iI(4724),
      Rr = iI(39283),
      Qr = iI(39315);
    const Ur = {
        kind: "board"
      },
      lr = {
        display: "none"
      };
    let vr = !1;
    (0, qJ.s)(cr.prefetchBillingOfferings);
    const zr = (0, pI.memo)((function(II) {
      var JI;
      let {
        show: iI
      } = II;
      const {
        t: rI
      } = (0, MI.D)(), {
        userContext: EI
      } = (0, mI.b)(), gI = (0, ZJ.usePurchasesAllowed)(), wI = EI !== BI.NULL_USER_CONTEXT, uI = (0, br.l)(EI, iI), [xI, kI] = (0, hr.e)(), {
        page: DI,
        urlMode: LI,
        goTo: XI
      } = (0, Wr.f)(), HI = function(II) {
        return "superRank" === II.kind ? "superRank" : "pack" === II.kind ? II.pack : null
      }(DI), {
        gameState: qI
      } = (0, eI.o)(["gameState"]), hI = (0, PI.e)(), ZI = "landingPage" === qI;
      (0, Gr.b)(iI && hI && ZI, "pack" === DI.kind), (0, XJ.j)(iI), (0, ar.c)(iI);
      const KI = (0, Or.k)();
      (0, pI.useEffect)((() => {
        hI && (0, cr.prefetchBillingOfferings)()
      }), [hI]), (0, pI.useEffect)((() => {
        hI && !iI && ZI && (0, jr.v)()
      }), [hI, iI, ZI]);
      const [yI, cI] = (0, pI.useState)(0), nI = (0, pI.useRef)(0), [FI, NI] = (0, pI.useState)(null), [AI, VI] = (0, pI.useState)(null), [bI, WI] = (0, pI.useState)(null), [GI, jI] = (0, pI.useState)(null), [oI, fI] = (0, pI.useState)(0), sI = (0, pI.useRef)(null), TI = (0, pI.useRef)(null), [dI, aI] = (0, pI.useState)(!1), OI = (0, pI.useRef)(null), YI = (0, pI.useRef)(null), RI = (0, pI.useRef)(null), QI = (0, pI.useRef)(!1), lI = (0, qJ.B)(), vI = (0, pI.useRef)(0);

      function zI() {
        cI((II => II + 1))
      }(0, pI.useEffect)((() => {
        if (iI) {
          if (vr = !0, (0, qJ.i)(), lI && lI.seq !== vI.current) {
            var II;
            vI.current = lI.seq, "loginResume" !== lI.source && (0, qJ.x)();
            const JI = (0, qJ.b)(lI);
            LI || XI(JI), jI(null !== (II = lI.highlight) && void 0 !== II ? II : null);
            const iI = "newPlayerDeal" === lI.source || "loginResume" === lI.source && void 0 !== lI.highlight && (0, Yr.d)(EI).includes(lI.highlight);
            fI((II => iI ? II + 1 : 0)), VI(null), "gift" === lI.mode && lI.giftRecipientName ? uI.choose(lI.giftRecipientName, "prefilled") : uI.clear(), "gift" !== lI.mode || lI.giftRecipientName || zI()
          }
        } else fI(0)
      }), [iI, lI]), (0, qJ.z)(iI, lI, (II => {
        (0, CI.reportAnalyticsClick)({
          id: "store.open",
          value: II
        })
      }));
      const IJ = (0, Yr.J)(),
        JJ = null !== GI && null === IJ && null === (0, Yr.e)((0, Yr.b)(EI)) && (0, Yr.d)(EI).includes(GI);
      (0, pI.useEffect)((() => {
        if (!GI) return;
        const II = setTimeout((() => {
          jI(null)
        }), JJ ? 15e3 : 4e3);
        return () => {
          clearTimeout(II)
        }
      }), [GI, JJ]), (0, pI.useLayoutEffect)((() => {
        if (!iI) return YI.current = null, void(RI.current = null);
        var II, JI;
        if (HI) return YI.current = HI, void(null === (II = TI.current) || void 0 === II || null === (JI = II.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === JI || JI.focus());
        const pI = sI.current;
        if (pI && YI.current) {
          const II = RI.current;
          null !== II && (pI.scrollTop = II);
          const JI = pI.querySelector(`[data-store-item="${YI.current}"]`);
          if (JI) {
            const iI = JI.getBoundingClientRect(),
              rI = pI.getBoundingClientRect();
            JI.focus({
              preventScroll: null !== II && iI.bottom > rI.top && iI.top < rI.bottom
            })
          }
          YI.current = null
        }
      }), [HI, iI]), (0, pI.useEffect)((() => {
        VI(null)
      }), [uI.query, HI]), (0, pI.useEffect)((() => {
        if (!bI) return;
        const II = setTimeout((() => {
          WI(null)
        }), 8e3);
        return () => {
          clearTimeout(II)
        }
      }), [bI]);
      const pJ = EI.superRankInfo,
        rJ = EI.getOwnedCosmeticPacks(),
        mJ = (0, Vr.r)(uI.query),
        EJ = (0, Vr.f)({
          mode: mJ,
          playerKnown: wI,
          superRankInfo: pJ,
          soldTierId: (0, xJ.s)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: rJ,
          packs: Zr.r,
          recipient: uI.recipient
        }),
        gJ = EI.isLoggedIn();
      (0, pI.useEffect)((() => {
        if (!gJ || !iI) return;
        const II = (0, Yr.d)(EI),
          JI = (0, qJ.x)((JI => !0 !== JI.newPlayerDeal && !II.includes(JI.item))),
          pI = JI && (0, Vr.n)(JI, Zr.r);
        JI && pI && ((0, CI.reportAnalyticsClick)({
          id: "store.login_resume",
          value: JI.item
        }), (0, qJ.j)(pI))
      }), [gJ, iI]);
      const wJ = iI && "gift" === mJ,
        MJ = (0, pI.useRef)(wJ);
      MJ.current = wJ;
      const uJ = "none" !== uI.recipient.status,
        kJ = (0, pI.useRef)(!1);
      (0, pI.useEffect)((() => {
        wJ ? uJ && !kJ.current && (kJ.current = !0, (0, Qr.e)((() => MJ.current))) : kJ.current = !1
      }), [wJ, uJ]);
      const eJ = (0, Vr.t)({
        superRankDaysLeft: EJ.superRankDaysLeft,
        openedThisSession: vr || iI,
        seenNewItems: (0, qJ.h)()
      });
      (0, pI.useEffect)((() => {
        (0, qJ.t)(eJ)
      }), [eJ]);
      const PJ = "self" === mJ,
        DJ = (0, dr.f)(iI, iI && PJ && "board" === DI.kind);
      if (!iI || !gI) return dI && aI(!1), null;
      const LJ = kI > xI,
        HJ = LJ && xI <= 700,
        hJ = !HJ && kI <= 420,
        KJ = "gift" === mJ ? (0, Vr.j)(uI.recipient) : null,
        yJ = null !== FI,
        cJ = "gift" === mJ ? {
          name: KJ,
          cosmetics: uI.recipientCosmetics,
          gift: !0
        } : {
          name: wI && EI.getPlayerName() || null,
          cosmetics: EI.getPlayerCosmetics(),
          gift: !1
        };

      function FJ(II, JI) {
        (0, CI.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${JI?"gift":"self"}:${II}`
        }), JI && (uI.recordGift(JI.name, II), NJ(JI))
      }

      function NJ(II) {
        (0, br.h)({
          name: II.name,
          cosmetics: II.cosmetics
        }), XI(Ur), WI((JI => {
          var iI;
          return {
            name: II.name,
            seq: (null !== (iI = null === JI || void 0 === JI ? void 0 : JI.seq) && void 0 !== iI ? iI : 0) + 1
          }
        }))
      }
      async function AJ(II) {
        var JI, iI;
        if (QI.current) return;
        VI(null), jI(null);
        const pI = "gift" === mJ ? {
          name: (0, Vr.j)(uI.recipient),
          cosmetics: uI.recipientCosmetics
        } : null;
        if (pI && !pI.name) return void zI();
        const rI = "superRank" === II ? (0, xJ.s)(Date.now()).id : (0, Kr.e)(II),
          mI = (0, qJ.f)();
        QI.current = !0;
        const EI = await (0, Nr.g)(rI, null !== (JI = null === pI || void 0 === pI ? void 0 : pI.name) && void 0 !== JI ? JI : null, iJ.h, mI);
        if (QI.current = !1, !EI) return;
        NI(II);
        const gI = await nr.premiumCurrencyWalletStore.purchase(rI, null !== (iI = null === pI || void 0 === pI ? void 0 : pI.name) && void 0 !== iI ? iI : null, EI, mI);
        if (NI(null), gI) return gI === yr.h.rankTierNotSold && (0, XJ.e)(rI), void VI(gI);
        FJ(II, pI), pI ? (0, Ar.i)(EI) : (0, Tr.b)(rI)
      }
      const VJ = nJ()("Store", {
        StoreGift: "gift" === mJ,
        StorePortrait: HJ,
        StoreCompact: hJ
      });
      let bJ = null;
      if ("pack" === DI.kind) {
        const II = DI.pack,
          JI = EJ.packs.find((JI => JI.pack === II)),
          iI = "error" === uI.recipient.status ? uI.recipient.error : null,
          pI = null !== AI && void 0 !== AI ? AI : iI;
        bJ = (0, UI.jsx)(SI.e, {
          ref: TI,
          className: "CosmeticShopContainer",
          children: (0, UI.jsx)(Fr.c, {
            pack: II,
            onBack: () => {
              XI(Ur)
            },
            onPurchased: () => {
              FJ(II, null)
            },
            giftCta: JI && (0, UI.jsx)(sr.g, {
              state: "gift" === mJ ? JI.state : "needsRecipient",
              item: II,
              price: (WJ = II, "superRank" === WJ ? (0, xJ.s)(Date.now()).price : (0, Kr.f)(WJ)),
              busy: yJ,
              onAct: () => {
                AJ(II)
              },
              onNeedRecipient: () => {
                OI.current ? OI.current.focus() : (XI(Ur), zI())
              },
              highlight: GI === II
            }),
            giftNote: pI && rI(pI),
            recipientInput: (0, UI.jsx)(fr.e, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: rI("socialBar:enterPlayerName"),
              giftRecipient: uI,
              inputRef: OI,
              text: uI.query
            }),
            onBuyForYourself: uI.clear,
            ownedPacks: rJ,
            startAsGift: "gift" === mJ,
            highlightCta: GI === II
          }, II)
        })
      }
      var WJ;
      "superRank" === DI.kind && null !== EJ.superRank && (bJ = (0, UI.jsx)(SI.e, {
        ref: TI,
        className: nJ()(VJ, "StoreDetailView"),
        children: (0, UI.jsx)(Sr.e, {
          state: EJ.superRank.state,
          daysLeft: EJ.superRankDaysLeft,
          wearer: cJ,
          mode: mJ,
          giftName: KJ,
          busy: yJ,
          highlight: "superRank" === GI,
          purchaseError: AI,
          onBack: () => {
            XI(Ur)
          },
          onChooseRecipient: () => {
            XI(Ur), zI()
          },
          onAct: () => {
            AJ("superRank")
          }
        })
      }));
      const GJ = null === bJ;
      if (GJ && !dI && aI(!0), !GJ && !dI) return bJ;
      const jJ = (0, UI.jsx)(or.c, {
        selfName: wI ? EI.getPlayerName() : "",
        giftRecipient: uI,
        suggestionsVersion: null !== (JI = null === bI || void 0 === bI ? void 0 : bI.seq) && void 0 !== JI ? JI : 0,
        pulseSignal: GJ ? yI : 0,
        focusedSignalRef: nI,
        disabled: yJ || !wI,
        self: KI ? "menu" : "radio",
        onAskForName: zI
      });
      return (0, UI.jsxs)(UI.Fragment, {
        children: [bJ, (0, UI.jsx)(SI.e, {
          className: VJ,
          style: GJ ? void 0 : lr,
          children: (0, UI.jsxs)("div", {
            ref: sI,
            className: "StoreScroller",
            onScroll: II => {
              GJ && (RI.current = II.currentTarget.scrollTop)
            },
            children: [LJ && jJ, !LJ && GJ && (0, UI.jsx)(tI.e, {
              children: (0, UI.jsx)("div", {
                className: nJ()("StoreBarControls", {
                  StoreCompact: hJ
                }),
                children: jJ
              })
            }), bI && (0, UI.jsxs)(CJ.d, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                WI(null)
              },
              children: [(0, UI.jsx)(Cr.c, {
                showSignal: bI.seq
              }), Vr.e, " ", rI("store:giftSent", {
                name: bI.name
              })]
            }, bI.seq), !bI && AI && (0, UI.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: rI(AI)
            }), PJ && DJ.claimFailed, (0, UI.jsx)(tr.c, {
              layout: EJ,
              hidden: !GJ,
              mountAtOnce: null !== YI.current,
              bundleGift: "gift" === mJ ? {
                recipientName: KJ,
                lookingUp: "pending" === uI.recipient.status,
                busy: yJ,
                onNeedRecipient: zI,
                onSent: II => {
                  (0, CI.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), NJ({
                    name: II,
                    cosmetics: uI.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, Vr.u)(pJ),
              busy: yJ,
              highlightItem: GI,
              onOpen: function(II) {
                (0, CI.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: II
                }), XI((0, qJ.d)(II))
              },
              onAct: AJ,
              onNeedRecipient: zI,
              dailyDropTile: PJ && DJ.tile,
              rankWearer: cJ,
              portrait: HJ,
              dealBanner: "self" === mJ && null !== IJ && (0, UI.jsx)(Rr.d, {
                view: IJ,
                highlight: GI,
                scrollSignal: oI,
                onScrolledIntoView: () => {
                  fI(0)
                }
              })
            }), DJ.reveal]
          })
        })]
      })
    }));
    var Br = iI(12216),
      Im = iI(5775),
      Jm = (iI(38334), iI(3158)),
      im = iI(2243),
      pm = iI(1868),
      rm = iI(38342),
      mm = iI(5598),
      Em = iI(5473),
      gm = iI(5623),
      wm = iI(5605),
      Mm = iI(5692),
      um = iI(5649),
      xm = iI(5496),
      km = iI(5600),
      em = iI(4314),
      Pm = iI(3098),
      Dm = iI(3205),
      Lm = iI(2748),
      Xm = iI(5586),
      Hm = iI(5581),
      qm = iI(3263),
      hm = iI(1315),
      Zm = iI(5701);

    function Km(II) {
      let {
        friends: JI,
        loading: iI,
        followsLeader: pI,
        showHiddenLocationWarning: rI
      } = II;
      const {
        t: EI
      } = (0, MI.D)(), {
        userContext: gI
      } = (0, mI.b)();
      return (0, UI.jsxs)(Zm.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, UI.jsx)(wm.e, {
          label: (0, UI.jsxs)(UI.Fragment, {
            children: [(0, UI.jsx)(dI.d, {
              name: Lm.e
            }), " ", EI("socialBar:friends")]
          }),
          meta: (0, UI.jsxs)(UI.Fragment, {
            children: [(0, UI.jsx)(wm.d, {
              count: JI.length
            }), JI.length >= (0, FJ.b)(gI.getPlayerRanks()) && (0, UI.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: EI("socialBar:limitReached")
            })]
          })
        }), rI && (0, UI.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, UI.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, UI.jsx)(dI.d, {
              name: "info-circle"
            })
          }), (0, UI.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: EI("socialBar:locationIsHidden")
          })]
        }), iI && (0, UI.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, UI.jsx)(aI.d, {})
        }), !iI && 0 === JI.length && (0, UI.jsx)(Mm.d, {
          icon: "user-plus",
          children: EI("socialBar:noFriends")
        }), !iI && JI.length > 0 && (0, UI.jsx)("div", {
          className: "PlayerRows",
          children: (0, UI.jsx)(km.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [JI],
            children: JI.map(((II, iI) => (0, UI.jsx)(Em.f, {
              playerSocialPreview: II,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: II => {
                im.d.removeFriendFromState(II)
              },
              zIndex: JI.length - iI,
              children: (0, UI.jsx)(Em.b, {
                friend: II,
                followsLeader: pI,
                analyticsSurface: "social_menu"
              })
            }, `${II.name}_${II.isError}`)))
          })
        })]
      })
    }
    var ym = iI(5573);

    function cm(II) {
      let {
        show: JI
      } = II;
      return JI ? (0, UI.jsx)(nm, {}) : null
    }

    function nm() {
      const {
        t: II
      } = (0, MI.D)(), {
        followsLeader: JI,
        partyInformation: iI
      } = (0, Jm.n)(), {
        loading: rI,
        friends: mI,
        requests: EI,
        invites: gI,
        sameNetwork: wI
      } = (0, im.l)(), {
        hideSocialLocationFrom: uI
      } = (0, eI.o)(["hideSocialLocationFrom"]), xI = hm.l && (0, FJ.m)(uI), [kI, PI] = (0, pI.useState)(qm.j);
      (0, pI.useEffect)((() => {
        (0, qm.d)()
      }), []);
      const DI = EI.map((II => II.name)),
        {
          state: LI,
          recentRequesters: XI
        } = (0, xm.i)(),
        HI = new Map([...("loaded" === LI.status ? LI.recentPlayers : []).map((II => [II.preview.name, II])), ...XI.map((II => [II.name, II]))]);
      return (0, UI.jsx)(SI.e, {
        children: (0, UI.jsxs)("div", {
          className: "SocialMenu",
          children: [(0, UI.jsxs)("div", {
            className: "SocialMenuSide",
            children: [(0, UI.jsx)(rm.b, {
              children: !(0, ym.c)() && (0, UI.jsx)(mm.e, {
                title: II("socialBar:inviteFriendsToParty"),
                players: (0, mm.h)(mI, iI),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })
            }), (0, UI.jsxs)(Zm.c, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, UI.jsx)(wm.e, {
                label: (0, UI.jsxs)(UI.Fragment, {
                  children: [(0, UI.jsx)(dI.d, {
                    name: "user-plus"
                  }), " ", II("socialBar:addFriend")]
                })
              }), (0, UI.jsx)(Hm.e, {
                analyticsValue: "social_menu"
              }), (0, UI.jsx)(Xm.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), gI.length > 0 && (0, UI.jsxs)(Zm.c, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, UI.jsx)(wm.e, {
                label: (0, UI.jsxs)(UI.Fragment, {
                  children: [(0, UI.jsx)(dI.d, {
                    name: "bell"
                  }), " ", II("socialBar:invites")]
                }),
                meta: (0, UI.jsx)(wm.d, {
                  count: gI.length
                })
              }), gI.map((JI => (0, UI.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, UI.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, UI.jsx)(em.e, {
                    invite: JI
                  })
                }), (0, UI.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, UI.jsx)(em.h, {
                    invite: JI
                  })
                }), (0, UI.jsx)(TI.p, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Pm.d)(JI)
                  },
                  analyticsClick: (0, Pm.g)(JI, !0, "social_menu"),
                  children: "playRequest" === JI.destination.kind ? II("general:accept") : II("general:join")
                }), (0, UI.jsx)(pm.g, {
                  tooltipInner: (0, UI.jsx)(UI.Fragment, {
                    children: II("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, UI.jsx)(TI.k, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === kI || void 0 === kI ? void 0 : kI.kind) && kI.inviteId === JI.id,
                    onClick: () => {
                      im.d.declineInvite(JI.id)
                    },
                    analyticsClick: (0, Pm.g)(JI, !1, "social_menu"),
                    children: (0, UI.jsx)(dI.d, {
                      name: "xmark"
                    })
                  })
                })]
              }, JI.id)))]
            }), (0, UI.jsxs)(Zm.c, {
              className: "SocialMenuBox SocialMenuRequests",
              children: [(0, UI.jsx)(wm.e, {
                label: (0, UI.jsxs)(UI.Fragment, {
                  children: [(0, UI.jsx)(dI.d, {
                    name: Lm.i
                  }), " ", II("socialBar:requests")]
                }),
                meta: (0, UI.jsxs)(UI.Fragment, {
                  children: [(0, UI.jsx)(wm.d, {
                    count: EI.length
                  }), EI.length === FJ.q && (0, UI.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: II("socialBar:limitReached")
                  })]
                })
              }), rI && (0, UI.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, UI.jsx)(aI.d, {})
              }), !rI && 0 === EI.length && (0, UI.jsx)(Mm.d, {
                icon: "user-check",
                children: II("socialBar:noFriendRequests")
              }), !rI && EI.length > 0 && (0, UI.jsx)("div", {
                className: "PlayerRows",
                children: (0, UI.jsx)(km.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [EI],
                  children: EI.map(((JI, iI) => {
                    const pI = HI.get(JI.name);
                    return (0, UI.jsxs)(Em.f, {
                      playerSocialPreview: JI,
                      zIndex: EI.length - iI,
                      padDefaultFocus: (0, qm.g)(kI, JI.name, iI),
                      status: pI && (0, UI.jsx)(um.c, {
                        gameNameWithVariation: pI.gameNameWithVariation,
                        isPrivateLobby: pI.isPrivateLobby
                      }),
                      children: [(0, UI.jsx)(pm.g, {
                        tooltipInner: (0, UI.jsx)(UI.Fragment, {
                          children: II("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, UI.jsx)(TI.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            PI((0, qm.f)(DI, iI)), (0, Dm.f)(JI.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, UI.jsx)(dI.d, {
                            name: "check"
                          })
                        })
                      }), (0, UI.jsx)(pm.g, {
                        tooltipInner: (0, UI.jsx)(UI.Fragment, {
                          children: II("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, UI.jsx)(TI.k, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            PI((0, qm.f)(DI, iI)), (0, Dm.f)(JI.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, UI.jsx)(dI.d, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${JI.name}_${JI.isError}`)
                  }))
                })
              })]
            }), (0, UI.jsx)(um.f, {}), (hm.l || (0, np.j)()) && !rI && wI.length > 0 && (0, UI.jsxs)(Zm.c, {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, UI.jsx)(wm.e, {
                label: (0, UI.jsxs)(UI.Fragment, {
                  children: [(0, UI.jsx)(dI.d, {
                    name: "wifi"
                  }), " ", II("socialBar:sameNetwork")]
                }),
                meta: (0, UI.jsx)(wm.d, {
                  count: wI.length
                })
              }), (0, UI.jsx)(gm.d, {
                players: wI,
                friends: mI,
                followsLeader: JI
              })]
            })]
          }), (0, UI.jsx)("div", {
            className: "SocialMenuSide",
            children: (0, UI.jsx)(Km, {
              friends: mI,
              loading: rI,
              followsLeader: JI,
              showHiddenLocationWarning: xI
            })
          })]
        })
      })
    }
    var Cm = iI(5251),
      Fm = iI(3269),
      Nm = iI(5405),
      Am = iI(39323),
      Vm = iI(39331),
      bm = iI(1222),
      Wm = iI(5220),
      Gm = iI(39326);

    function jm(II) {
      let {
        view: JI,
        claiming: iI
      } = II;
      const {
        t: pI
      } = (0, MI.D)(), {
        userContext: rI
      } = (0, mI.b)(), {
        config: EI,
        state: gI,
        tier: wI,
        xpIntoTier: uI,
        xpForNextTier: xI,
        placeholder: kI
      } = JI, eI = Date.now(), PI = (0, Nm.s)(JI, eI), DI = wI >= EI.tierCount, LI = !kI && PI && !DI && xI > 0, XI = xI > 0 && !DI ? Math.min(100, uI / xI * 100) : 100, HI = (0, Nm.i)(JI, eI);
      return (0, UI.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, UI.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, UI.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, UI.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: pI("seasonPass:titleSeason", {
                season: (0, fp.I)(pI, gI.seasonId)
              })
            }), (0, UI.jsx)(pm.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, UI.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, UI.jsx)("li", {
                  children: pI("seasonPass:infoEarnXp", {
                    xp: Vm.d
                  })
                }), (0, UI.jsx)("li", {
                  children: pI("seasonPass:infoTiers", {
                    xp: EI.xpPerTier,
                    tiers: EI.tierCount
                  })
                }), (0, UI.jsx)("li", {
                  children: pI("seasonPass:infoTracks")
                }), (0, UI.jsx)("li", {
                  children: pI("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, UI.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, UI.jsx)(dI.d, {
              name: "hourglass"
            }), " ", PI ? pI("seasonPass:endsIn", {
              time: (0, Wm.d)((JI.endsAtMs - eI) / 6e4)
            }) : (0, fp.d)(JI.claimEndsAtMs, pI, eI)]
          })]
        }), (0, UI.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, UI.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, UI.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: pI("seasonPass:tier"),
              "aria-label": kI ? void 0 : `${pI("seasonPass:tier")} ${wI}`,
              children: !kI && wI
            }), (0, UI.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": kI ? void 0 : Math.round(XI),
              "aria-busy": kI,
              children: [(0, UI.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${XI}%`
                }
              }), (0, UI.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!kI && DI && pI("seasonPass:passComplete"), LI && pI("seasonPass:xpProgress", {
                  xp: uI,
                  xpForNextTier: xI
                })]
              })]
            }), LI && (0, UI.jsxs)(UI.Fragment, {
              children: [(0, UI.jsx)(dI.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, UI.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: wI + 1
              })]
            })]
          }), (0, UI.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [PI && !DI && HI && (0, UI.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, UI.jsx)(dI.d, {
                name: "angles-up"
              }), " ", pI("seasonPass:xpBoostActive", {
                multiplier: HI.multiplier,
                time: (0, Wm.d)(Math.ceil((HI.endsAtMs - eI) / 6e4))
              })]
            }), PI && !DI && !HI && (0, UI.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: pI("seasonPass:playToEarn")
            }), rI.type === bm.c.ANONYMOUS && (0, UI.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: pI("seasonPass:logInToKeep")
            })]
          })]
        }), (0, UI.jsx)(Gm.b, {
          count: JI.claimable.length,
          claiming: iI
        })]
      })
    }
    var om = iI(5273),
      fm = iI(5131),
      sm = iI(39336),
      tm = iI(39357),
      Sm = iI(4334),
      Tm = iI(39349);

    function dm(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: rI
      } = (0, MI.D)(), {
        config: mI,
        state: EI
      } = JI, gI = mI.tierCount, wI = (0, Nm.s)(JI) ? (0, Cm.h)(mI, EI.xp, gI) : null, [uI, xI] = (0, pI.useState)(null), kI = (0, pI.useRef)(!0);
      if ((0, pI.useEffect)((() => (kI.current = !0, () => {
          kI.current = !1
        })), []), null === wI && null === uI) return null;
      return (0, UI.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, UI.jsx)(pm.g, {
          tooltipInner: (0, UI.jsx)("div", {
            className: "CircleInfoTooltip",
            children: iI(EI.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, UI.jsx)(TI.p, {
            loading: null !== uI,
            onClick: () => {
              null !== wI && null === uI && (async II => {
                const JI = (0, Cm.f)(mI, {
                  tier: gI,
                  track: EI.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, Tm.d)(iI, rI.code, JI, gI, II)) return;
                xI(II);
                const pI = await (0, Tm.e)(gI, II);
                kI.current && xI(null), null !== pI && li.k.showMessage({
                  translationKey: pI
                })
              })(wI)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${gI}:${wI}`
            },
            children: (0, UI.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [iI("seasonPass:unlockAll"), (0, UI.jsx)("span", {
                children: "\xb7"
              }), (0, UI.jsx)(Sm.b, {
                amount: null !== wI && void 0 !== wI ? wI : uI
              })]
            })
          })
        })
      })
    }
    var am = iI(39366),
      Om = iI(2028),
      Ym = iI(38647),
      Rm = iI(7232),
      Qm = iI(39372),
      Um = iI(39379);

    function lm(II) {
      var JI, iI;
      let {
        view: rI,
        claimingKeys: EI,
        hyperWaitingCount: gI,
        onClaim: wI,
        hidden: uI = !1
      } = II;
      const {
        t: xI
      } = (0, MI.D)(), kI = (0, pI.useRef)(null), eI = (0, pI.useRef)(null);
      (0, Om.d)(eI);
      const {
        config: PI,
        tier: DI,
        xpIntoTier: LI,
        xpForNextTier: XI,
        state: HI
      } = rI, qI = (0, mI.b)().userContext.getOwnedCosmeticPacks(), hI = (0, Nm.s)(rI), ZI = (0, tm.l)(HI.hasHyperRank, hI), KI = (0, pI.useRef)(!1);
      (0, pI.useLayoutEffect)((() => {
        rI.placeholder || (KI.current = !1)
      }), [rI.placeholder]);
      const yI = null !== (JI = null === (iI = rI.claimable[0]) || void 0 === iI ? void 0 : iI.tier) && void 0 !== JI ? JI : Math.min(DI + 1, PI.tierCount),
        {
          drawn: cI,
          allDrawn: nI,
          show: CI,
          showAll: FI
        } = (0, Rm.j)(PI.tierCount, zm, uI),
        NI = (0, pI.useRef)(null);
      (0, pI.useLayoutEffect)((() => {
        const II = kI.current;
        if (!KI.current) {
          var JI;
          const iI = II.querySelector(`[data-tier="${yI}"]`).getBoundingClientRect(),
            pI = II.getBoundingClientRect(),
            rI = !0 === (null === (JI = (0, np.r)()) || void 0 === JI ? void 0 : JI.blockPassTargetClearOfFinal) ? getComputedStyle(II) : null,
            mI = null === rI ? 0 : parseFloat(rI.scrollPaddingRight),
            EI = null === rI ? 0 : parseFloat(rI.scrollPaddingBottom);
          II.scrollLeft += iI.left - pI.left - .3 * (II.clientWidth - mI), II.scrollTop += iI.top - pI.top - .3 * (II.clientHeight - EI), NI.current = {
            left: II.scrollLeft,
            top: II.scrollTop
          }
        }
        nI || CI((0, Rm.d)(II, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [yI, rI.placeholder]), (0, pI.useLayoutEffect)((() => {
        if (nI) return;
        const II = kI.current;
        return (0, Rm.g)(II, (() => {
          CI((0, Rm.d)(II, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [nI, CI]), (0, Ym.b)(kI, {
        onWheel: () => {
          KI.current = !0
        }
      });
      const AI = XI > 0 ? LI / XI : 1;
      return (0, UI.jsxs)("div", {
        className: nJ()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !HI.hasHyperRank
        }),
        style: uI ? Qm.d : void 0,
        children: [(0, UI.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, UI.jsxs)("div", {
            className: nJ()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !HI.hasHyperRank || ZI
            }),
            ref: eI,
            children: [(0, UI.jsx)(fm.e, {
              track: "hyper",
              name: xI("seasonPass:hyperTrack"),
              locked: !HI.hasHyperRank
            }), (0, UI.jsx)(tm.e, {
              waitingCount: gI,
              hasHyperRank: HI.hasHyperRank,
              accruing: hI
            })]
          }), (0, UI.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, UI.jsx)(fm.e, {
              track: "free",
              name: xI("seasonPass:freeTrack")
            })
          })]
        }), (0, UI.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: kI,
          onPointerDown: () => {
            KI.current = !0
          },
          onScroll: II => {
            const JI = NI.current,
              {
                scrollLeft: iI,
                scrollTop: pI
              } = II.currentTarget;
            nI || (null === JI || void 0 === JI ? void 0 : JI.left) === iI && JI.top === pI || FI()
          },
          children: (0, UI.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [PI.tiers.map((II => {
              const JI = II.tier,
                iI = function(II, JI, iI) {
                  if (II <= JI) return "reached";
                  return iI && II === JI + 1 ? "earning" : "locked"
                }(JI, DI, hI),
                pI = "earning" === iI,
                mI = JI === PI.tierCount,
                gI = (0, Um.b)(JI, DI, PI.tierCount, hI, AI);
              return (0, UI.jsx)(Bm, {
                tierRewards: II,
                final: mI,
                drawTiles: mI || JI >= cI.from && JI <= cI.to,
                nodeState: iI,
                roadFillLeft: gI.left,
                roadFillRight: gI.right,
                progress: pI ? AI : 0,
                freeState: rI.tileState({
                  tier: JI,
                  track: "free"
                }),
                hyperState: rI.tileState({
                  tier: JI,
                  track: "hyper"
                }),
                freeClaiming: EI.has((0, Nm.v)({
                  tier: JI,
                  track: "free"
                })),
                hyperClaiming: EI.has((0, Nm.v)({
                  tier: JI,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, fp.i)(PI, {
                  tier: JI,
                  track: "free"
                }, qI),
                hyperOwnedSuperGems: (0, fp.i)(PI, {
                  tier: JI,
                  track: "hyper"
                }, qI),
                hasHyperRank: HI.hasHyperRank,
                onClaim: wI
              }, JI)
            })), !rI.placeholder && (0, UI.jsx)(dm, {
              view: rI
            })]
          })
        })]
      })
    }
    const zm = 2;
    const Bm = (0, pI.memo)((function(II) {
      let {
        tierRewards: JI,
        final: iI,
        drawTiles: pI,
        nodeState: rI,
        roadFillLeft: mI,
        roadFillRight: EI,
        progress: gI,
        freeState: wI,
        hyperState: MI,
        freeClaiming: uI,
        hyperClaiming: xI,
        freeOwnedSuperGems: kI,
        hyperOwnedSuperGems: eI,
        hasHyperRank: PI,
        onClaim: DI
      } = II;
      const {
        tier: LI
      } = JI;
      return (0, UI.jsxs)("div", {
        className: nJ()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: iI
        }),
        "data-tier": LI,
        children: [(0, UI.jsx)(iE, {
          tier: LI,
          track: "hyper",
          reward: pI ? JI.hyper : null,
          tileState: MI,
          claiming: xI,
          ownedSuperGems: eI,
          hyperMark: JE(PI, MI),
          final: iI,
          onClaim: DI
        }), (0, UI.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, UI.jsx)(IE, {
            side: "left",
            fill: mI
          }), (0, UI.jsx)(IE, {
            side: "right",
            fill: EI
          }), (0, UI.jsx)(am.d, {
            tier: LI,
            state: rI,
            progress: gI
          })]
        }), (0, UI.jsx)(iE, {
          tier: LI,
          track: "free",
          reward: pI ? JI.free : null,
          tileState: wI,
          claiming: uI,
          ownedSuperGems: kI,
          hyperMark: null,
          final: iI,
          onClaim: DI
        })]
      })
    }));

    function IE(II) {
      let {
        side: JI,
        fill: iI
      } = II;
      return (0, UI.jsx)("span", {
        className: nJ()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === JI,
          SeasonPassTrackRoadRight: "right" === JI,
          SeasonPassTrackRoadFilled: iI >= 1
        }),
        children: iI > 0 && iI < 1 && (0, UI.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": iI
          }
        })
      })
    }

    function JE(II, JI) {
      return II ? null : "claimed" === JI ? "bolt" : "padlock"
    }

    function iE(II) {
      let {
        tier: JI,
        track: iI,
        reward: pI,
        tileState: rI,
        claiming: mI,
        ownedSuperGems: EI,
        hyperMark: gI,
        final: wI,
        onClaim: uI
      } = II;
      const {
        t: xI
      } = (0, MI.D)();
      return pI ? (0, UI.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${iI}`,
        children: (0, UI.jsx)(om.c, {
          reward: pI,
          tileState: rI,
          track: iI,
          size: "large",
          onClaim: () => {
            uI({
              tier: JI,
              track: iI
            })
          },
          claiming: mI,
          hyperMark: gI,
          ownedSuperGems: EI,
          onPreview: () => {
            (0, sm.n)(pI, {
              tier: JI,
              track: iI
            })
          },
          children: wI && (0, UI.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: xI("seasonPass:finalReward")
          })
        })
      }) : (0, UI.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${iI}`
      })
    }
    var pE = iI(5422),
      rE = iI(39388),
      mE = iI(39403);

    function EE(II) {
      let {
        show: JI
      } = II;
      const {
        keys: iI,
        shownKey: pI
      } = (0, Qm.e)(JI);
      return (0, UI.jsx)(UI.Fragment, {
        children: iI.map((II => (0, UI.jsx)(gE, {
          show: II === pI
        }, II)))
      })
    }

    function gE(II) {
      let {
        show: JI
      } = II;
      const {
        t: iI
      } = (0, MI.D)(), rI = (0, sp.d)();
      (0, pI.useEffect)((() => JI ? sm.h : void 0), [JI]);
      const [EI, gI] = (0, Fm.d)((II => {
        (0, CI.reportAnalyticsClick)({
          id: "season_pass.open",
          value: II
        })
      })), {
        userContext: wI
      } = (0, mI.b)(), uI = "loaded" === rI.status ? rI.view : "noSeason" === rI.status ? null : (0, Am.e)(wI.getPlayerRanks().includes("hyper"));
      return (0, UI.jsxs)(SI.e, {
        className: "SeasonPassScreen",
        style: JI ? void 0 : Qm.d,
        bleed: !0,
        children: [null === uI && "loading" === rI.status && (0, UI.jsx)(aI.d, {}), null === uI && "error" === rI.status && (0, UI.jsx)(wE, {}), "noSeason" === rI.status && (0, UI.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, UI.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, fp.e)(iI)
          })
        }), null !== uI && (0, UI.jsx)(uE, {
          show: JI,
          view: uI,
          claimingKeys: "loaded" === rI.status ? rI.claimingKeys : ME,
          loadFailed: "error" === rI.status,
          tab: EI,
          onTabChange: gI
        })]
      })
    }

    function wE() {
      const {
        t: II
      } = (0, MI.D)();
      return (0, UI.jsx)(mE.d, {
        message: II("seasonPass:errorLoad"),
        onRetry: () => {
          sp.c.retry()
        }
      })
    }
    const ME = new Set;

    function uE(II) {
      let {
        show: JI,
        view: iI,
        claimingKeys: rI,
        loadFailed: mI,
        tab: EI,
        onTabChange: gI
      } = II;
      const {
        t: wI
      } = (0, MI.D)(), uI = iI.config.gifting, xI = null !== uI && "gifting" === EI, kI = iI.config.tiers.filter((II => "needsHyper" === iI.tileState({
        tier: II.tier,
        track: "hyper"
      }))).length, eI = rI.size > 0, PI = (0, pE.x)(), DI = (0, pI.useRef)({
        view: iI,
        itemsEnabled: PI
      });
      DI.current = {
        view: iI,
        itemsEnabled: PI
      };
      const LI = (0, pI.useCallback)((II => {
          const {
            view: JI,
            itemsEnabled: iI
          } = DI.current, pI = (0, Cm.f)(JI.config, II);
          null !== pI && (0, Nm.t)(pI, JI, iI) ? (0, sm.n)(pI, II) : function(II) {
            sp.c.claim(II).catch((II => {
              console.error("Failed to claim season pass reward", II)
            }))
          }(II)
        }), []),
        {
          keys: XI,
          shownKey: HI
        } = (0, Qm.e)(!xI && !mI);
      return (0, UI.jsxs)("div", {
        className: nJ()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: xI,
          SeasonPassScreenPlaceholder: iI.placeholder
        }),
        children: [(0, UI.jsx)(jm, {
          view: iI,
          claiming: eI
        }), JI && null !== uI && (0, UI.jsx)(Ap.c, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: wI("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: wI("seasonPass:giftingTab")
          }],
          value: EI,
          ariaLabel: wI("seasonPass:title"),
          onChange: gI,
          swipeable: !0
        }), xI && (0, UI.jsx)(rE.d, {
          seasonId: iI.state.seasonId,
          config: uI,
          accruing: (0, Nm.s)(iI)
        }, iI.state.seasonId), !xI && mI && (0, UI.jsx)(wE, {}), XI.map((II => {
          const mI = !JI || II !== HI;
          return (0, UI.jsxs)(pI.Fragment, {
            children: [(0, UI.jsx)(lm, {
              view: iI,
              claimingKeys: rI,
              hyperWaitingCount: kI,
              onClaim: LI,
              hidden: mI
            }), (0, UI.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: mI ? Qm.d : void 0,
              children: [(0, UI.jsx)(Gm.b, {
                count: iI.claimable.length,
                claiming: eI
              }), (0, UI.jsx)(tm.e, {
                waitingCount: kI,
                hasHyperRank: iI.state.hasHyperRank,
                accruing: (0, Nm.s)(iI)
              })]
            })]
          }, II)
        }))]
      })
    }
    var xE = iI(39095),
      kE = iI(4746);

    function eE() {
      return (0, UI.jsx)(kE.c, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var PE = iI(4232),
      DE = iI(39406),
      LE = iI(39411),
      XE = iI(6003),
      HE = iI(39416),
      qE = iI(1445);
    const hE = (0, pI.lazy)((() => Promise.all([iI.e(152), iI.e(262), iI.e(256)]).then((() => iI(42605))).then((II => ({
      default: II.CodeEditor
    })))));

    function ZE() {
      PI.b.openPage(XI.r.WORLD_CODE)
    }

    function KE() {
      null === PI.b.topDialog() ? PI.b.close() : PI.b.closePage(XI.r.WORLD_CODE)
    }
    const yE = (0, pI.memo)((function(II) {
        let {
          show: JI
        } = II;
        const {
          gameState: iI
        } = (0, eI.o)(["gameState"]);
        return "inGame" === iI && (0, UI.jsx)(pI.Suspense, {
          fallback: null,
          children: (0, UI.jsx)(hE, {
            show: JI,
            onOpen: ZE,
            onClose: KE,
            isLobbyCode: !0
          })
        })
      })),
      cE = (0, jp.c)() ? (0, pI.lazy)((() => Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(321), iI.e(358), iI.e(356), iI.e(355)]).then((() => iI(44962))))) : null;
    let nE = null;

    function CE() {
      return (0, jp.c)() ? Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(321), iI.e(358), iI.e(356), iI.e(355)]).then((() => iI(44962))).then((II => {
        nE = II.default
      })) : Promise.resolve()
    }
    const FE = (0, pI.memo)((function() {
      var II, JI, iI;
      const {
        t: EI
      } = (0, MI.D)(), {
        gameState: gI,
        crosshairGameView: uI,
        everythingMenuOverLoadingScreen: xI,
        worldPanelHud: kI
      } = (0, eI.o)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), LI = (0, PI.f)(), HI = (0, qE.d)(LI), hI = (0, DI.r)(HI), ZI = (0, DI.l)(HI), KI = (0, DI.g)(LI), yI = "inGame" === gI, {
        userContext: cI
      } = (0, mI.b)(), nI = (0, ZJ.usePurchasesAllowed)(), [FI, NI] = (0, pI.useState)(null), AI = (0, pI.useRef)(null);
      (0, pI.useEffect)((() => {
        hI === XI.r.CUSTOMISATION && (0, CI.reportAnalyticsClick)({
          id: "customise.open",
          value: (0, PE.d)()
        })
      }), [hI]), (0, pI.useEffect)((() => {
        !KI && eI.d.get("everythingMenuOverLoadingScreen") && eI.d.set({
          everythingMenuOverLoadingScreen: !1
        })
      }), [KI]);
      const VI = hI === XI.r.SHOP,
        bI = null !== (II = nE) && void 0 !== II ? II : cE,
        WI = (0, pI.useRef)(null),
        GI = (0, pI.useCallback)((() => null !== WI.current && (0, Br.f)(WI.current)), []);
      (0, pI.useEffect)((() => PI.b.registerStepBack(GI)), [GI]);
      const jI = KI && !uI && null === (0, DI.A)(LI),
        oI = !(0, wI.isMobileApp)() && (0, XE.p)() && (0, Kp.f)(cI.getPlayerRanks()) && !(Cp.b && !yI && !0 === (null === (JI = (0, np.r)()) || void 0 === JI || null === (iI = JI.ads) || void 0 === iI ? void 0 : iI.everyPage)),
        fI = oI && jI && hI !== XI.r.COSMETIC_SHOP && hI !== XI.r.WORLD_CODE;
      const sI = !yI,
        SI = jI && sI;
      let dI = sI || hI === XI.A ? "1" : "0.85";
      null !== kI && (dI = "0"), (0, pI.useLayoutEffect)((() => {
        if (SI) return eI.d.set({
          menuCoversPage: !0
        }), () => {
          eI.d.set({
            menuCoversPage: !1
          })
        }
      }), [SI]), (0, LE.c)("EverythingMenuShown", jI), (0, LE.c)("EverythingMenuCoversPage", SI);
      const aI = (0, pI.useRef)(null),
        OI = jI && yI;
      (0, DE.g)(aI, OI && ZI, ".PauseMenuLeave", "leave"), (0, DE.g)(aI, OI, ".EverythingMenuBody", "menu");
      const YI = null !== hI && !VI,
        [RI, QI] = (0, pI.useState)(null),
        [lI, vI] = (0, pI.useState)(null),
        zI = (0, pI.useMemo)((() => ({
          page: RI,
          tabs: lI,
          body: WI
        })), [RI, lI]),
        [BI, IJ] = (0, pI.useState)(0),
        JJ = BI > 0;
      (0, DE.g)(aI, OI && YI, JJ ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
      const iJ = (0, UI.jsx)("div", {
        className: nJ()("EverythingMenuCloseButtonClickZone", {
          EverythingMenuCloseButtonInSlot: null !== FI,
          EverythingMenuCloseButtonInBar: YI
        }),
        onClick: function() {
          var II;
          const JI = yI || null === (II = (0, np.r)()) || void 0 === II ? void 0 : II.closeToHome;
          if (void 0 !== JI) {
            if (hI === XI.r.SETTINGS) {
              PI.b.back();
              const II = PI.b.stack();
              if (II.length > 0 && !(0, DI.l)(II)) return
            }
            JI()
          } else PI.b.back()
        },
        children: (0, UI.jsx)(TI.l, {
          className: "EverythingMenuCloseButton",
          padBack: null === FI
        })
      });
      return (0, UI.jsx)(qp.e, {
        showing: KI,
        globallyUniqueKey: op.b,
        alwaysMountChildren: !0,
        keepsMovement: VI,
        doGameplayStartStopOnShow: yI && hI !== XI.r.WORLD_CODE,
        children: (0, UI.jsx)(Zp.d, {
          className: nJ()("EverythingMenuContainer", {
            EverythingMenuOverLoadingScreen: xI,
            EverythingMenuWorldTouchControl: "touchControls" === kI
          }),
          show: jI,
          children: (0, UI.jsx)(hp.c, {
            close: () => {
              PI.b.back()
            },
            escDoesExit: hI !== XI.r.WORLD_CODE,
            togglePointerLock: !1,
            closeClassnameList: null !== FI ? cp.c : void 0,
            closeOnPressBackground: cp.f,
            children: (0, UI.jsxs)("div", {
              className: nJ()("EverythingMenu", {
                EverythingMenuWithBar: YI && !JJ,
                EverythingMenuWithAd: fI
              }),
              ref: aI,
              style: {
                "--everythingMenuBodyBackgroundOpacity": dI
              },
              children: [(null !== hI && !YI || ZI && !yI) && null === FI && iJ, null !== hI && null !== FI && (0, rI.createPortal)(iJ, FI), (0, UI.jsx)("div", {
                ref: WI,
                className: "EverythingMenuBody",
                "data-pad-initial-area": !0,
                children: (0, UI.jsx)(tI.g.Provider, {
                  value: zI,
                  children: (0, UI.jsxs)(tI.b.Provider, {
                    value: IJ,
                    children: [LI.some((II => "pause" === II.kind)) && (0, UI.jsx)(qr, {
                      show: ZI
                    }), (0, UI.jsx)(Xp, {
                      show: hI === XI.r.SETTINGS
                    }), (0, UI.jsx)(Hp.e, {
                      show: hI === XI.r.CUSTOMISATION
                    }), (0, UI.jsx)(xE.d.Provider, {
                      value: NI,
                      children: (0, UI.jsx)(pI.Suspense, {
                        fallback: null,
                        children: (0, UI.jsx)(yp.c, {
                          show: VI
                        })
                      })
                    }), (0, UI.jsx)(Wp, {
                      show: hI === XI.r.LOBBY_LEADERBOARD
                    }), nI && (0, UI.jsx)(zr, {
                      show: hI === XI.r.COSMETIC_SHOP
                    }), !nI && (0, UI.jsx)(dr.d, {
                      show: hI === XI.r.COSMETIC_SHOP
                    }), (0, UI.jsx)(cm, {
                      show: hI === XI.r.SOCIAL
                    }), (0, UI.jsx)(EE, {
                      show: hI === XI.r.SEASON_PASS
                    }), (0, UI.jsx)(yE, {
                      show: hI === XI.r.WORLD_CODE
                    }), bI && hI === XI.A && (0, UI.jsx)(pI.Suspense, {
                      fallback: null,
                      children: (0, UI.jsx)(bI, {})
                    })]
                  })
                })
              }), YI && (0, UI.jsxs)("div", {
                className: nJ()("EverythingMenuBar", {
                  EverythingMenuBarCornerOnly: JJ
                }),
                "data-taps-while-playing": "touchControls" === kI ? "" : void 0,
                children: [(0, UI.jsxs)("div", {
                  className: "EverythingMenuBarStart",
                  children: [!JJ && (0, UI.jsx)(tp.d, {
                    place: "bar"
                  }), (0, UI.jsx)("div", {
                    className: "EverythingMenuBarPage",
                    ref: QI
                  })]
                }), (0, UI.jsx)("div", {
                  className: "EverythingMenuBarTabs",
                  ref: vI
                }), (0, UI.jsxs)("div", {
                  className: "EverythingMenuBarControls",
                  children: [!yI && (0, qI.isDiscordClient)() && (0, UI.jsx)(TI.Q, {
                    className: "EverythingMenuDiscordExit",
                    onClick: () => {
                      (0, dJ.s)()
                    },
                    children: EI("settingsMenu:exitGame")
                  }), nI && (0, UI.jsx)(eE, {}), null === FI && iJ]
                })]
              }), (0, UI.jsx)(pI.Suspense, {
                fallback: null,
                children: (0, UI.jsx)(HE.d, {})
              }), oI && (0, UI.jsx)(Zp.d, {
                ref: AI,
                className: nJ()("EverythingMenuBannerDiv", {
                  EverythingMenuBannerDivShop: VI
                }),
                show: fI,
                "data-pad-hint-bar-avoid": !0,
                "data-pad-no-step-in": !0,
                children: (0, UI.jsx)(Im.b, {
                  info: {
                    adId: 2,
                    adType: "leaderboard",
                    adAlias: "banner_shop"
                  },
                  sizeInfo: {
                    parentRef: AI
                  },
                  showing: fI,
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
  39144: (II, JI, iI) => {
    iI.d(JI, {
      b: () => PI,
      c: () => uI,
      f: () => xI,
      g: () => MI,
      i: () => DI,
      m: () => eI,
      n: () => kI,
      p: () => LI
    });
    var pI = iI(773),
      rI = iI(813),
      mI = iI(3366),
      EI = iI(39151),
      gI = iI(6500);
    const wI = 420,
      MI = 200,
      uI = .146,
      xI = 16;

    function kI(II, JI) {
      const iI = (II - 2 * xI) / gI.d,
        pI = Math.floor(Math.min(JI, wI, iI));
      return pI >= MI ? pI : 0
    }

    function eI(II, JI) {
      const iI = II.slice(-pI.b.length),
        rI = new Uint32Array(pI.b.length);
      for (let EI = 0; EI < pI.b.length; EI++) {
        var mI;
        const II = null !== (mI = iI[EI]) && void 0 !== mI ? mI : null,
          pI = null === II ? void 0 : JI(II.name);
        void 0 !== pI && (rI[EI] = pI | XI(II) << 16)
      }
      return rI
    }
    const PI = 15;

    function DI(II) {
      return II.some((II => II >>> 16 > 0))
    }

    function LI(II) {
      return rI.s.some((JI => {
        var iI, pI;
        const rI = II[JI],
          gI = void 0 === rI || null === (iI = (0, mI.k)(JI, rI)) || void 0 === iI ? void 0 : iI.attachments;
        return null !== (pI = null === gI || void 0 === gI ? void 0 : gI.some((II => {
          var JI;
          return void 0 !== II.animation || void 0 !== (0, EI.c)(null !== (JI = II.texture) && void 0 !== JI ? JI : II.modelGlb)
        }))) && void 0 !== pI && pI
      }))
    }

    function XI(II) {
      var JI, iI;
      const pI = null === II || void 0 === II || null === (JI = II.attributes) || void 0 === JI || null === (iI = JI.customAttributes) || void 0 === iI ? void 0 : iI.enchantmentTier,
        rI = "string" === typeof pI ? /^Tier ([1-5])$/.exec(pI) : null;
      return null === rI ? 0 : Number(rI[1])
    }
  },
  12250: (II, JI, iI) => {
    function pI(II) {
      return !(!II.lobbyLeaderboardInfo && !II.lobbyManage)
    }
    iI.d(JI, {
      b: () => pI
    })
  },
  39158: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI
    });
    var pI = iI(792),
      rI = iI(2734),
      mI = iI(4376),
      EI = iI(4317);

    function gI() {
      const {
        requestedGameNameWithVariation: II,
        gameNameWithVariation: JI,
        lobbyName: iI
      } = (0, rI.n)("connectedGame"), gI = (0, EI.d)(II, iI, !1), wI = (0, mI.m)("customVariationTitle") || (0, pI.u)(JI || II || "");
      return null !== gI && wI ? `${gI} ${wI}` : gI
    }
  },
  39411: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(66);

    function rI(II, JI) {
      (0, pI.useLayoutEffect)((() => {
        if (!JI) return;
        const iI = document.documentElement.classList;
        return iI.add(II), () => {
          iI.remove(II)
        }
      }), [II, JI])
    }
  },
  39151: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI
    });
    var pI = iI(139);
    const rI = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function mI(II) {
      return (0, pI.b)(rI, II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);