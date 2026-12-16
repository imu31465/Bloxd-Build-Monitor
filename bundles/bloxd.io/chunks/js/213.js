export const id = 213;
export const ids = [213];
export const modules = {
  38246: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      EverythingMenu: () => dj,
      preloadAchievementsBody: () => lj
    });
    var Fw = Uw(76),
      Dw = Uw(97),
      uw = Uw(1455),
      jw = Uw(1206),
      pw = Uw(4325),
      ow = Uw(127),
      Lw = Uw(1527),
      Kw = Uw(2629),
      tw = Uw(6907),
      ew = Uw(1879),
      Qw = Uw(18),
      hw = Uw(1392),
      Ew = Uw(1409),
      Zw = Uw(1938),
      gw = Uw(459),
      Ww = Uw(797),
      nw = Uw(868),
      sw = Uw(38255),
      aw = Uw(2577),
      Aw = Uw(5115),
      lw = Uw(1869),
      dw = Uw(38251),
      Hw = Uw(943),
      qw = Uw(1972);
    const Mw = /party\s*voice/i;
    let mw = !1;

    function fw(ww) {
      return Object.keys(ww).some((ww => ww.startsWith("__reactFiber$")))
    }
    const Bw = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function zw(ww) {
      var Pw;
      return (null !== (Pw = ww.textContent) && void 0 !== Pw ? Pw : "").replace(/\s+/g, " ").trim()
    }

    function Yw(ww) {
      for (const Pw of function(ww) {
          const Pw = new Set;
          for (const Uw of ww.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) Pw.add(Uw);
          for (const Uw of [ww, ...ww.querySelectorAll(Bw)])
            for (const ww of Uw.children) Pw.add(ww);
          return [...Pw]
        }(ww))
        if (!fw(Pw) || !Pw.matches(Bw) && Mw.test(zw(Pw))) return Pw;
      return null
    }

    function Sw(ww) {
      return ww.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const iw = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function kw(ww) {
      const Pw = document.createTreeWalker(ww, NodeFilter.SHOW_TEXT, {
        acceptNode: ww => {
          var Pw, Uw;
          return iw.has(null !== (Pw = null === (Uw = ww.parentElement) || void 0 === Uw ? void 0 : Uw.tagName.toUpperCase()) && void 0 !== Pw ? Pw : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let uw = Pw.nextNode(); null !== uw; uw = Pw.nextNode()) {
        var Uw;
        const ww = (null !== (Uw = uw.textContent) && void 0 !== Uw ? Uw : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ww) {
          var Fw, Dw;
          return (null !== (Fw = null === (Dw = ww.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Dw ? void 0 : Dw[0]) && void 0 !== Fw ? Fw : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function xw(ww, Pw) {
      const Uw = Sw(Pw).slice(0, 40) || "blank";
      return `${(Sw(ww.toLowerCase())||"none").slice(0,Math.max(23,Hw.fb-1-Uw.length))}:${Uw}`.slice(0, Hw.fb)
    }
    var Gw = Uw(38259),
      vw = Uw(38281),
      Cw = Uw(38285),
      yw = Uw(1943),
      Rw = Uw(1853),
      Ow = Uw(1951),
      Tw = Uw(2289),
      Jw = Uw(9697),
      Vw = Uw(38318),
      rw = Uw(4532),
      Iw = Uw(1428);

    function Xw(ww) {
      let {
        setApplySettingsCallback: Pw
      } = ww;
      const {
        clientEscMenuOptions: Uw
      } = (0, Qw.p)(["clientEscMenuOptions"]), [Dw, uw] = (0, Fw.useState)(!1), [jw, pw] = (0, Fw.useState)(!1), [ow, Lw] = (0, Fw.useState)(6400), [Kw, tw] = (0, Fw.useState)(3600), [ew, hw] = (0, Fw.useState)(!1), [Ew, Zw] = (0, Fw.useState)(!1);

      function gw(ww) {
        const Pw = "screenshot" === ww ? pw : uw;
        Pw(!0);
        const Uw = ew ? "normals" : Ew ? "depth" : null;
        Vw.devTools.downloadScene(ww, {
          width: ow,
          height: Kw,
          colouring: Uw
        }).catch((ww => {
          console.error("Couldn't download the scene", ww)
        })).finally((() => {
          Pw(!1)
        }))
      }
      return (0, Iw.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Iw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Iw.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, Iw.jsx)(yw.g, {
            onClick: rw.i,
            children: "Open Console"
          })]
        }), (0, Iw.jsx)(Jw.e, {
          label: "Disable Ambient Occlusion",
          checked: Uw.disableAmbientOcclusion,
          onClick: ww => {
            Qw.d.setClientEscMenuOptions({
              disableAmbientOcclusion: ww
            }), Pw(Jw.n)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Vw.devTools.supports("ambientLight") && (0, Iw.jsx)(Jw.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Uw.ambientLightIntensity,
          onChange: ww => {
            Vw.devTools.setAmbientLightIntensity(ww).then((() => {
              Qw.d.setClientEscMenuOptions({
                ambientLightIntensity: ww
              })
            })).catch((ww => {
              console.error("Couldn't set the ambient light", ww)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Vw.devTools.supports("weaponRaycasts") && (0, Iw.jsx)(Jw.e, {
          label: "Show Weapon Raycasts",
          checked: Uw.showWeaponRaycasts,
          onClick: ww => {
            Qw.d.setClientEscMenuOptions({
              showWeaponRaycasts: ww
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, Iw.jsx)(Jw.e, {
          label: "Hide Nametags",
          checked: Uw.hideNametags,
          onClick: ww => {
            Qw.d.setClientEscMenuOptions({
              hideNametags: ww
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), Vw.devTools.supports("sceneDownload") && (0, Iw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Iw.jsx)(Jw.e, {
            label: "Apply normal-based coloring",
            checked: ew,
            onClick: ww => {
              hw(ww), ww && Zw(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, Iw.jsx)(Jw.e, {
            label: "Apply depth-based coloring",
            checked: Ew,
            onClick: ww => {
              Zw(ww), ww && hw(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, Iw.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, Iw.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, Iw.jsx)(Tw.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (ww, Pw) => {
                const Uw = parseInt(ww) || 6400;
                Lw(Uw)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: ow.toString()
            }), (0, Iw.jsx)("span", {
              children: "X"
            }), (0, Iw.jsx)(Tw.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (ww, Pw) => {
                const Uw = parseInt(ww) || 3600;
                tw(Uw)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: Kw.toString()
            }), (0, Iw.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Iw.jsxs)(yw.g, {
                onClick: () => {
                  gw("screenshot")
                },
                disabled: jw,
                children: [jw && (0, Iw.jsx)(Ow.d, {}), "Download Screenshot"]
              }), (0, Iw.jsxs)(yw.g, {
                onClick: () => {
                  gw("glb")
                },
                disabled: Dw,
                children: [Dw && (0, Iw.jsx)(Ow.d, {}), "Download GLB"]
              })]
            })]
          }), (0, Iw.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    Uw(38323);
    var Nw = Uw(4044),
      bw = Uw(5650),
      wP = Uw(1462),
      PP = Uw(38325),
      UP = Uw(4873),
      FP = Uw(4887),
      DP = Uw(2014),
      uP = Uw(821),
      jP = Uw(2834),
      pP = Uw(2958),
      oP = Uw(38331),
      LP = Uw(1998),
      KP = Uw(472),
      tP = Uw(756),
      eP = Uw(4232),
      QP = Uw(2758),
      hP = Uw(6742),
      EP = Uw(38348),
      ZP = Uw(38350),
      gP = Uw(6591),
      WP = Uw(4881),
      nP = Uw(38352),
      sP = Uw(3239),
      aP = Uw(4697),
      AP = Uw(2725),
      lP = Uw(38363),
      dP = Uw(38368),
      HP = Uw(1390),
      qP = Uw.n(HP),
      MP = Uw(1597),
      mP = Uw(1557),
      fP = Uw(38372),
      BP = Uw(5571),
      zP = Uw(4672),
      YP = Uw(4292);

    function SP() {
      const {
        t: ww
      } = (0, Lw.F)(), {
        data: Pw,
        failed: Uw
      } = (0, zP.i)(BP.e, !0);
      return 0 === (null === Pw || void 0 === Pw ? void 0 : Pw.length) || null === Pw && !Uw ? null : (0, Iw.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Iw.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ww("paymentHistory:title")
        }), null === Pw && Uw && (0, Iw.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: ww("paymentHistory:loadFailed")
        }), null !== Pw && (0, Iw.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Pw.map((Pw => (0, Iw.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Iw.jsx)(YP.e, {
              entry: Pw
            }), (0, Iw.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Iw.jsx)("div", {
                children: (0, YP.h)(ww, Pw)
              }), (0, Iw.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(Pw.at).toLocaleDateString(), "number" === typeof Pw.orderId && ` \xb7 ${ww("paymentHistory:order",{orderId:Pw.orderId})}`]
              })]
            })]
          }, (0, BP.d)(Pw))))
        })]
      })
    }
    var iP = Uw(38381),
      kP = Uw(5266),
      xP = Uw(1573),
      GP = Uw(1591),
      vP = Uw(1813),
      CP = Uw(7225),
      yP = Uw(1161),
      RP = Uw(1538),
      OP = Uw(1768),
      cP = Uw(3002),
      TP = Uw(38358),
      JP = Uw(38416),
      VP = Uw(7253);

    function rP() {
      const {
        userContext: ww,
        isUserContextUpdating: Pw
      } = (0, uw.b)(), {
        t: Uw
      } = (0, Lw.F)(), [Dw, jw] = (0, Fw.useState)(!1), [pw, Kw] = (0, Fw.useState)(null), [tw, ew] = (0, Fw.useState)(null), hw = (0, cP.b)(), Ew = Pw || Dw, Zw = Dw || Pw && (null === tw || void 0 === tw ? void 0 : tw.account) === ww.whamm;
      return (0, Iw.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, Iw.jsxs)(yw.P, {
          onClick: async function() {
            if (!Dw) {
              jw(!0);
              try {
                const Pw = await async function() {
                  const [Pw, Fw] = await Promise.all([(0, TP.e)(), XP(ww)]);
                  if (!hw.current) return xP.e.ok();
                  const Dw = (0, GP.d)(ww.getPlayerName(), !ow.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await vP.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Dw
                        }
                      },
                      subtitle: (0, Iw.jsx)(JP.h, {
                        warning: IP(ww.hasLogin(), Fw),
                        subscriptions: Pw
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Fw ? Uw("auth:deleteAccountTypedConfirm", {
                        playerName: Dw
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return xP.e.ok();
                  const uw = await (0, wP.postJsonWithMetricsCookiesAndJsonResponse)(`${RP.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Qw.d.get("gameState")
                  }, {
                    retries: 3
                  }, ww.getMetricsCookies());
                  if (uw.error) return xP.e.error(uw.error);
                  const {
                    deletion: jw
                  } = uw;
                  return await vP.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, Iw.jsx)(JP.e, {
                      deletion: jw
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, nw.isDiscordClient)() && (0, OP.n)("User deleted their account"), VP.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), ew({
                    account: ww.whamm
                  }), (0, CP.d)(ww.whamm, {
                    keepStoredGuest: !0
                  }), xP.e.ok()
                }(), Fw = Pw.isError() ? Pw.asError().message : null;
                Kw(Fw)
              } catch (Pw) {
                console.error("Failed to delete account:", Pw), Kw(Uw("auth:genericDeleteAccountError"))
              }
              jw(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Ew,
          children: [Zw && (0, Iw.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, Iw.jsx)(Ow.d, {})
          }), Uw("auth:deleteAccount")]
        }), pw && (0, Iw.jsx)("div", {
          className: "DeleteAccountError",
          children: pw
        })]
      })
    }

    function IP(ww, Pw) {
      return (0, nw.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ww ? "auth:deleteAccountLossWarning" : Pw ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function XP(ww) {
      try {
        const {
          accountCreatedAt: Pw
        } = await (0, yP.n)(LP.e.getPlayerProfile(ww, {
          lowerCaseName: ww.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Pw && Date.now() - Pw >= 7 * KP.f
      } catch (Pw) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Pw), !0
      }
    }
    Uw(38420);
    var NP = Uw(5367),
      bP = Uw(6545),
      wU = Uw(6542);

    function PU() {
      const {
        t: ww
      } = (0, Lw.F)(), {
        data: Pw,
        failed: Uw
      } = (0, zP.i)(NP.b, !0), Fw = null === Pw ? null : (0, NP.c)(Pw);
      return (0, Iw.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, Iw.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ww("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Fw && !Uw && (0, Iw.jsx)(Ow.d, {}), null === Fw && Uw && (0, Iw.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [ww("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Iw.jsx)(yw.g, {
            className: "SmallTextLight",
            onClick: () => {
              NP.b.refresh()
            },
            children: ww("general:tryAgain")
          })]
        }), 0 === (null === Fw || void 0 === Fw ? void 0 : Fw.length) && (0, Iw.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: ww("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Fw && Fw.length > 0 && (0, Iw.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Fw.map((Pw => {
            let {
              name: Uw,
              exclusion: Fw
            } = Pw;
            const Dw = wU.g[Fw];
            return (0, Iw.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, Iw.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Uw
              }), (0, Iw.jsx)(yw.k, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, bP.e)(Dw, Uw, {
                    chatMessage: null
                  })
                },
                children: ww(wU.h[Dw].text)
              })]
            }, Uw)
          }))
        })]
      })
    }
    const UU = (0, Fw.memo)((function(ww) {
      var Pw;
      let {
        inGame: Uw
      } = ww;
      const {
        t: Dw,
        selectedLanguage: jw
      } = (0, Lw.F)(), {
        hideSocialLocationFrom: pw
      } = (0, Qw.p)(["hideSocialLocationFrom"]), Kw = (0, AP.usePurchasesAllowed)(), tw = (0, kP.i)();
      (0, WP.h)();
      const ew = (0, Nw.e)(),
        {
          userContext: Ew,
          isUserContextUpdating: Zw
        } = (0, uw.b)(),
        gw = (0, KP.mc)((0, Lw.r)(jw.code, "general:timeLeft"), Ew.superRankInfo),
        Ww = null === (Pw = (0, lP.b)(!0)) || void 0 === Pw ? void 0 : Pw.text,
        sw = Date.now(),
        aw = (0, QP.k)(sw),
        Aw = (0, eP.q)(sw),
        lw = (0, QP.g)(sw),
        dw = (0, eP.l)(aw.id),
        {
          purchasing: Hw,
          error: Mw,
          purchase: mw
        } = (0, UP.e)(FP.b),
        fw = lw && (0, Iw.jsxs)(yw.n, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, aP.d)({
              productId: Aw.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, Iw.jsx)(eP.h, {}), Dw(dw.giftKey)]
        }),
        Bw = (0, eP.k)(Ew.getPlayerRanks(), sw),
        zw = (0, eP.o)(Ew.superRankInfo, sw),
        Yw = (0, ZP.d)(),
        Sw = (0, gP.c)(null !== zw && void 0 !== zw ? zw : sw, "superRankEnds:settingsLine"),
        iw = aw.id !== tP.o.id || (0, KP.Cc)(Ew.superRankInfo),
        kw = iw && !Bw && (0, KP.Cc)(Ew.superRankInfo) ? Ew.superRankInfo : null,
        xw = gw ? Dw("general:timeLeft", {
          time: gw
        }) : !(iw && Kw) && Ww,
        [Gw, vw] = (0, Fw.useState)(!1),
        Cw = (0, Fw.useRef)(null);
      (0, bw.d)(Cw, Uw);
      const Tw = (0, jP.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Vw = Ew !== wP.NULL_USER_CONTEXT && !Ew.isLoggedIn(),
        rw = Vw && 0 !== (null === Tw || void 0 === Tw ? void 0 : Tw.length),
        Xw = Vw && !Ew.hasLogin(),
        [HP, BP] = (0, Fw.useState)([]),
        [zP, YP] = (0, Fw.useState)(!1),
        xP = Ew.playerHasRank("youtuber"),
        GP = (0, Fw.useCallback)((() => LP.e.getPlayerProfile(Ew, {
          lowerCaseName: Ew.getPlayerName().toLowerCase()
        }).then((ww => {
          BP(ww.socialLinks)
        })).catch((ww => {
          console.error("Failed to refresh social links", ww)
        }))), [Ew]);
      (0, Fw.useEffect)((() => {
        const ww = setInterval(ew, 1e3);
        return () => {
          clearInterval(ww)
        }
      }), [ew]), (0, Fw.useEffect)((() => {
        if (!xP || Zw) return;
        let ww = !1;
        return YP(!0), BP([]), LP.e.getPlayerProfile(Ew, {
          lowerCaseName: Ew.getPlayerName().toLowerCase()
        }).then((Pw => {
          ww || BP(Pw.socialLinks)
        })).catch((ww => {
          console.error("Failed to load social links", ww)
        })).finally((() => {
          ww || YP(!1)
        })), () => {
          ww = !0
        }
      }), [xP, Zw, Ew]);
      const vP = (0, Iw.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [Dw("homePage:discordNamePopupTitle"), (0, Iw.jsxs)(DP.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, uP.j)({
            name: Ew.getPlayerName()
          }),
          onClick: Uw ? void 0 : () => {
            hw.b.close()
          },
          children: [(0, Iw.jsx)(Rw.b, {
            name: "arrow-up-right-from-square"
          }), " ", Dw(Uw ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, Iw.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Uw && (0, Iw.jsx)(MP.d, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: Dw("settingsMenu:accountSettingsInGameWarning")
        }), Uw && (0, Iw.jsx)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: vP
        }), (0, Iw.jsxs)("div", {
          ref: Cw,
          className: qP()("AccountSettingsLockable", {
            AccountSettingsLocked: Uw
          }),
          "data-pad-ignore": Uw || void 0,
          children: [(0, Iw.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [!Uw && vP, (0, Iw.jsx)(oP.b, {})]
          }), (0, Iw.jsx)(Jw.e, {
            label: (() => {
              if ((0, mP.m)(pw)) {
                const ww = (0, Lw.r)(jw.code, "general:timeLeft"),
                  Pw = (0, KP.fb)(ww, Date.now(), pw + mP.j);
                return `${Dw("settingsMenu:hideSocialLocation")} (${Dw("general:timeLeft",{time:Pw})})`
              }
              return Dw("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ww = !(0, mP.m)(pw);
              (0, qw.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ww ? "on" : "off"
              }), vw(!0), LP.e.setHideSocialLocation(Ew, ww).then((() => {
                Qw.d.set({
                  hideSocialLocationFrom: ww ? Date.now() : null
                })
              })).finally((() => {
                vw(!1)
              }))
            },
            checked: (0, mP.m)(pw),
            disabled: Gw
          }), xP && (0, Iw.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, Iw.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Dw("settingsMenu:socialLinks")
            }), zP && (0, Iw.jsx)(Ow.d, {}), !zP && (0, Iw.jsx)(fP.d, {
              socialLinks: HP,
              editable: !0,
              userContext: Ew,
              onLinksUpdated: GP
            })]
          }), (0, Iw.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Iw.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Dw(rw ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, Iw.jsx)(pP.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), (0, PP.f)(Ew) && (0, Iw.jsxs)(Iw.Fragment, {
              children: [(0, Iw.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, Iw.jsx)(PP.e, {
                className: "AccountSettingsSignedInButton"
              })]
            })]
          }), null !== kw && (0, Iw.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Iw.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Iw.jsx)(eP.g, {
                tierId: kw.tier
              })
            }), (0, Iw.jsx)(nP.b, {})]
          }), !Bw && Kw && (0, Iw.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Iw.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Iw.jsx)(eP.g, {
                tierId: aw.id
              })
            }), null !== zw && (0, Iw.jsx)(hP.c, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: zw,
              timeLeft: Yw ? Sw : void 0
            }), (0, Iw.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, Iw.jsxs)(yw.n, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, sP.t)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, Iw.jsx)(eP.h, {}), Dw(null !== zw ? "store:upgradeToHyperRank" : dw.getKey)]
              }), null !== zw && (0, Iw.jsx)(EP.b, {
                className: "AccountSettingsHyperRankProlong"
              }), fw]
            }), (0, Iw.jsx)(kP.d, {
              ...tw
            })]
          }), Bw && (0, Iw.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Iw.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, Iw.jsx)(eP.g, {
                tierId: aw.id
              }), xw && (0, Iw.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", xw, ")"]
              })]
            }), iw && (0, Iw.jsx)(nP.b, {}), Kw && lw && (0, Iw.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, KP.Cc)(Ew.superRankInfo) && (0, Iw.jsx)(dP.e, {
                subscribable: aw.id === tP.e.id,
                days: Aw.product.days,
                price: Aw.price,
                buying: Hw,
                onBuyDays: () => {
                  mw(Aw.id, "accountSettings")
                }
              }), fw]
            }), Mw && (0, Iw.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: Dw(Mw)
            }), (0, Iw.jsx)(kP.d, {
              ...tw
            })]
          }), (0, Iw.jsx)(iP.e, {}), (0, Iw.jsx)(SP, {}), ow.featureFlags.useSocialFeatures && (0, Iw.jsx)(PU, {}), (0, Iw.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, Iw.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, Iw.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: Dw(FU(Xw, rw))
              }), (0, nw.isDiscordClient)() && (0, Iw.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: Dw("auth:discordActivityKickWarning")
              }), (0, Iw.jsx)(rP, {})]
            }), (0, Iw.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: Dw(Xw ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function FU(ww, Pw) {
      return ww ? Pw ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var DU = Uw(38428);

    function uU(ww) {
      return `${Math.round(100*ww)}%`
    }
    const jU = (0, Fw.memo)((function() {
      const {
        t: ww
      } = (0, Lw.F)(), {
        soundVolume: Pw,
        musicVolume: Uw,
        clientEscMenuOptions: Fw
      } = (0, Qw.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, Iw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Iw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Iw.jsx)(Jw.j, {
            name: ww("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Uw,
            onChange: ww => {
              Qw.d.set({
                musicVolume: Math.round(100 * ww) / 100
              })
            },
            format: uU
          }), (0, Iw.jsx)(Jw.j, {
            name: ww("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Pw,
            onChange: ww => {
              Qw.d.set({
                soundVolume: Math.round(100 * ww) / 100
              })
            },
            format: uU
          })]
        }), (0, Iw.jsx)(Jw.e, {
          label: ww("settingsMenu:showSoundDirections"),
          checked: Fw.showSoundDirections,
          onClick: ww => {
            Qw.d.setClientEscMenuOptions({
              showSoundDirections: ww
            })
          },
          circleInfoText: ww("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var pU = Uw(1134),
      oU = Uw(38476),
      LU = Uw(4584),
      KU = Uw(38485),
      tU = Uw(3188);
    const eU = {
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
      QU = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function hU(ww) {
      let {
        setting: Pw,
        value: Uw
      } = ww;
      const {
        t: Dw
      } = (0, Lw.F)(), uw = (0, cP.b)(), [jw, pw] = (0, Fw.useState)(null), [ow, Kw] = (0, Fw.useState)(!1), [tw, ew] = (0, Fw.useState)(null);
      return (0, Fw.useEffect)((() => {
        "remindersOn" === Pw && (0, tU.g)().then((ww => {
          uw.current && ew((() => ww))
        }), (ww => {
          console.error("Couldn't tell whether this device can take push notifications:", ww)
        }))
      }), [Pw, uw]), (0, Iw.jsx)(Jw.e, {
        className: qP()({
          DailyDropSettingFailed: ow
        }),
        label: Dw(QU[Pw].label),
        checked: null !== jw && void 0 !== jw ? jw : Uw,
        note: ow ? Dw("dailyDrop:settingFailed") : void 0,
        onClick: ww => {
          null === jw && (pw(ww), Kw(!1), ww && null !== tw && tw().catch((ww => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ww)
          })), (0, LU.u)("daily_drop.setting", `${QU[Pw].reportAs}_${ww?"on":"off"}`), "remindersOn" === Pw && (0, KU.h)(), (0, LU.x)("hidden" === Pw ? {
            hidden: ww
          } : {
            remindersOn: ww
          }).catch((ww => {
            console.error(`Failed to save the Lucky Skin Block's ${Pw} setting:`, ww), uw.current && Kw(!0)
          })).finally((() => {
            uw.current && pw(null)
          })))
        }
      })
    }
    const EU = (0, Fw.memo)((function() {
      const {
        t: ww
      } = (0, Lw.F)(), {
        clientEscMenuOptions: Pw
      } = (0, Qw.p)(["clientEscMenuOptions"]), {
        userContext: Uw
      } = (0, uw.b)(), Fw = Uw.dailyDrop;
      return (0, Iw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [ow.featureFlags.useSocialFeatures && (0, Iw.jsx)(Jw.f, {
          label: ww("notificationSettings:friendRequests"),
          options: pU.d.map((Pw => ({
            value: Pw,
            label: ww(eU[Pw].label)
          }))),
          value: Pw.friendRequestNotifications,
          onChange: ww => {
            Qw.d.setClientEscMenuOptions({
              friendRequestNotifications: ww
            })
          },
          circleInfoText: (0, Iw.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: pU.d.map((Pw => (0, Iw.jsxs)("div", {
              children: [(0, Iw.jsx)("b", {
                children: ww(eU[Pw].label)
              }), ": ", ww(eU[Pw].info)]
            }, Pw)))
          })
        }), ow.featureFlags.useSocialFeatures && (0, Iw.jsx)(Jw.e, {
          label: ww("settingsMenu:showFriendOnlineToasts"),
          checked: Pw.showFriendOnlineToasts,
          onClick: ww => {
            Qw.d.setClientEscMenuOptions({
              showFriendOnlineToasts: ww
            })
          }
        }), null !== Fw && (0, Iw.jsxs)(Iw.Fragment, {
          children: [(0, Iw.jsx)(hU, {
            setting: "remindersOn",
            value: Fw.remindersOn
          }), (0, Iw.jsx)(hU, {
            setting: "hidden",
            value: Fw.hidden
          })]
        }), (0, Iw.jsx)(oU.c, {})]
      })
    }));
    var ZU = Uw(958),
      gU = Uw(1045),
      WU = Uw(1096),
      nU = Uw(5749),
      sU = Uw(5742),
      aU = Uw(25),
      AU = Uw(38493),
      lU = Uw(38497),
      dU = Uw(38510),
      HU = Uw(6915),
      qU = Uw(38521),
      MU = Uw(38527),
      mU = Uw(38533),
      fU = Uw(36);

    function BU(ww) {
      var Pw, Dw, uw;
      let {
        minChunkAddDist: jw,
        getValue: Kw,
        onChange: tw,
        setApplySettingsCallback: ew
      } = ww;
      const {
        t: hw
      } = (0, Lw.F)(), {
        clientEscMenuOptions: Ew
      } = (0, Qw.p)(["clientEscMenuOptions", "showDistantNametags"]), [, nw] = (0, Fw.useReducer)((ww => ww + 1), 0);
      (0, Zw.i)("updatedChunkLoadDist", nw);
      const aw = (0, Fw.useRef)(Ew.antiAliasing),
        Aw = (0, Fw.useRef)(Ew.useWebGpu),
        [lw, Hw] = (0, Fw.useState)(null),
        [qw, Mw] = (0, Fw.useState)(!1),
        [mw, fw] = (0, Fw.useState)((() => (0, sU.h)(ow.featureFlags.settings.canUseShaderPacks))),
        [Bw] = (0, Fw.useState)((() => Qw.d.isWebGpuDefaultOff())),
        [zw] = (0, Fw.useState)(gU.m),
        [Yw] = (0, Fw.useState)(WU.p),
        [Sw] = (0, Fw.useState)((() => !0 === fU.h.getItem(gw.Bc)));
      (0, Fw.useEffect)((() => {
        let ww = !1;
        return (0, ow.hasUsableWebGpuAdapter)().then((async Pw => {
          const Uw = !Pw && await (0, mU.d)();
          ww || (Hw(Pw || Uw), Mw(Uw))
        })), (0, sU.o)(ow.featureFlags.settings.canUseShaderPacks) && (0, nU.g)().then((async Pw => {
          const Fw = null !== Pw && await async function(ww) {
            const [{
              isShaderPackActive: Pw
            }, {
              loadPageShaderPackCompiler: Fw
            }] = await Promise.all([Uw.e(194).then((() => Uw(9664))), Promise.all([Uw.e(110), Uw.e(187)]).then((() => Uw(9641)))]);
            return Pw(ww, await Fw())
          }(Pw);
          ww || fw(Fw)
        })), () => {
          ww = !0
        }
      }), []);
      const iw = (!(mw && !Sw) || !qw) && lw,
        kw = (0, lU.e)(Ew.useWebGpu, iw, mw, Bw, zw, Yw),
        xw = (0, pw.n)("lightingOverride"),
        Gw = !(0, Ww.C)(xw);
      let vw = "settingsMenu:enableLighting";
      Gw && (vw = xw ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Cw = ww => {
          var Pw, Uw;
          const Fw = null !== (Pw = ww.antiAliasing) && void 0 !== Pw ? Pw : Ew.antiAliasing,
            Dw = null !== (Uw = ww.useWebGpu) && void 0 !== Uw ? Uw : Ew.useWebGpu,
            uw = Fw !== aw.current || Dw !== Aw.current;
          ew(uw ? Jw.n : null)
        },
        yw = (0, pw.n)("fogChunkDistanceOverride"),
        Rw = (0, pw.n)("fogBlockDistanceOverride"),
        Ow = !(0, Ww.C)(yw) || !(0, Ww.C)(Rw),
        Tw = Ow ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [rw, Xw] = (0, sw.c)(jw),
        [Nw, bw] = (0, MU.c)(jw),
        wP = hw("settingsMenu:chunkLoadDistanceDeviceLimit"),
        PP = Math.min(null !== (Pw = Kw("chunkHorizAddDist")) && void 0 !== Pw ? Pw : jw[0], Nw),
        [UP] = (0, Fw.useState)((() => (0, dw.i)("chunkHorizAddDist"))),
        [FP] = (0, Fw.useState)((() => (0, dw.i)("chunkVertAddDist"))),
        DP = !Ow && (0, dw.b)(Ew, PP);
      return (0, Iw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Iw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Iw.jsx)(Jw.j, {
            name: hw("settingsMenu:horizontalChunkLoadDistance"),
            min: jw[0],
            max: rw,
            selectableMax: Nw,
            cappedNote: wP,
            cappedNoteOnPush: !0,
            formatLabel: (0, dw.e)(Nw, UP, jw),
            step: 1,
            initValue: PP,
            onChange: ww => {
              !0 === Kw("showFog") && ww < Kw("fogChunkDistance") && tw("fogChunkDistance", ww), tw("chunkHorizAddDist", ww, UP.toSave(ww, Nw, jw)), aU.l.Kt("updatedChunkLoadDist")
            },
            circleInfoText: hw("settingsMenu:chunkLoadDistanceInfo")
          }), (0, Iw.jsx)(Jw.j, {
            name: hw("settingsMenu:verticalChunkLoadDistance"),
            min: jw[1],
            max: Xw,
            selectableMax: bw,
            cappedNote: wP,
            cappedNoteOnPush: !0,
            formatLabel: (0, dw.e)(bw, FP, jw),
            step: 1,
            initValue: Math.min(null !== (Dw = Kw("chunkVertAddDist")) && void 0 !== Dw ? Dw : jw[1], bw),
            onChange: ww => {
              tw("chunkVertAddDist", ww, FP.toSave(ww, bw, jw)), aU.l.Kt("updatedChunkLoadDist")
            },
            circleInfoText: hw("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, Iw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Iw.jsx)(Jw.e, {
            label: hw(Tw),
            checked: Ew.showFog,
            onClick: ww => {
              Qw.d.setClientEscMenuOptions({
                showFog: ww
              })
            },
            disabled: Ow,
            className: qP()({
              SettingBoxWarning: DP
            })
          }), (0, Iw.jsx)(Jw.j, {
            name: hw("settingsMenu:fogChunkDistance"),
            min: jw[0],
            max: ZU.h.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (uw = Ew.fogChunkDistance) && void 0 !== uw ? uw : jw[0],
            onChange: ww => {
              Qw.d.setClientEscMenuOptions({
                fogChunkDistance: ww
              }), aU.l.Kt("fogChunkDistanceChanged", ww)
            },
            circleInfoText: hw("settingsMenu:fogChunkDistanceInfo"),
            disabled: Ow || !1 === Kw("showFog"),
            className: qP()({
              SettingBoxWarning: DP
            })
          }), DP && (0, Iw.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: hw("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, Iw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Iw.jsx)(AU.c, {}), (0, Iw.jsx)(dU.c, {})]
        }), (0, Iw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Iw.jsx)(Jw.e, {
            label: hw("settingsMenu:chunkFadeIn"),
            checked: Ew.chunkFadeIn,
            onClick: ww => {
              Qw.d.setClientEscMenuOptions({
                chunkFadeIn: ww
              })
            },
            circleInfoText: hw("settingsMenu:chunkFadeInInfo")
          }), Vw.devTools.supports("chunkBorders") && (0, Iw.jsx)(Jw.e, {
            label: hw("settingsMenu:showChunkBorders"),
            checked: Ew.showChunkBorders,
            onClick: ww => {
              Qw.d.setClientEscMenuOptions({
                showChunkBorders: ww
              })
            },
            circleInfoText: hw("settingsMenu:showChunkBordersInfo")
          }), (0, Iw.jsx)(Jw.e, {
            label: hw(vw),
            checked: Ew.enableLighting,
            onClick: ww => {
              Qw.d.setClientEscMenuOptions({
                enableLighting: ww
              })
            },
            disabled: Gw
          }), (0, Iw.jsx)(Jw.e, {
            label: hw("settingsMenu:disableViewBobbing"),
            checked: Ew.disableBobbing,
            onClick: ww => {
              Qw.d.setClientEscMenuOptions({
                disableBobbing: ww
              })
            },
            circleInfoText: hw("settingsMenu:disableViewBobbingInfo")
          }), (0, Iw.jsx)(Jw.e, {
            label: hw("settingsMenu:antiAliasing"),
            checked: Ew.antiAliasing,
            onClick: ww => {
              Cw({
                antiAliasing: ww
              }), (0, HU.i)("antiAliasing"), Qw.d.setClientEscMenuOptions({
                antiAliasing: ww
              })
            },
            circleInfoText: hw("settingsMenu:antiAliasingInfo")
          }), (0, Iw.jsx)(Jw.e, {
            label: hw("settingsMenu:pixelSmoothing"),
            checked: Ew.pixelSmoothing,
            onClick: ww => {
              Qw.d.setClientEscMenuOptions({
                pixelSmoothing: ww
              })
            },
            circleInfoText: hw("settingsMenu:pixelSmoothingInfo")
          }), (0, Iw.jsx)(Jw.e, {
            label: hw("settingsMenu:distantNametags"),
            checked: (0, qU.b)(),
            onClick: ww => {
              Qw.d.set({
                showDistantNametags: ww
              })
            },
            circleInfoText: hw("settingsMenu:distantNametagsInfo")
          }), (0, Iw.jsx)(Jw.e, {
            label: hw(kw.translationKey),
            checked: kw.checked,
            onClick: ww => {
              Cw({
                useWebGpu: ww
              }), Qw.d.setWebGpuSettingByToggle(ww)
            },
            circleInfoText: hw("settingsMenu:newWebGpuInfo"),
            disabled: kw.disabled
          })]
        })]
      })
    }
    var zU = Uw(12265),
      YU = (Uw(38535), Uw(38538)),
      SU = Uw(12288),
      iU = Uw(38543),
      kU = Uw(38558),
      xU = Uw(38569),
      GU = Uw(38586),
      vU = Uw(38591),
      CU = Uw(38601);
    let yU = "sky";

    function RU() {
      const {
        t: ww
      } = (0, Lw.F)(), {
        isTouchScreen: Pw,
        gameState: Uw,
        clientEscMenuOptions: Dw
      } = (0, Qw.p)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), uw = (0, CU.n)(), [jw, pw] = (0, Fw.useState)(yU), ow = ww => {
        yU = ww, pw(ww)
      }, [Kw, tw] = (0, Fw.useState)(!1);
      return (0, Iw.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Iw.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Iw.jsx)(GU.d, {
            className: "CrosshairPreviewStage",
            settings: uw,
            touch: Pw,
            backdrop: jw,
            label: ww("crosshairSettings:preview"),
            children: (0, Iw.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Iw.jsx)(xU.b, {
                backdrop: jw,
                onChange: ow
              }), (0, Iw.jsxs)(yw.W, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  tw(!0)
                },
                children: [(0, Iw.jsx)(Rw.b, {
                  name: "expand"
                }), " ", ww("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Iw.jsx)("div", {
          className: "SettingBox",
          children: (0, Iw.jsx)(xU.e, {
            settings: uw,
            touch: Pw,
            backdrop: jw,
            onChange: CU.h
          })
        }), (0, Iw.jsx)(vU.e, {
          settings: uw,
          onChange: CU.h
        }), Pw && (0, Iw.jsx)(SU.c, {
          note: (0, YU.h)(Pw, Dw.touchActionButtons) ? ww("crosshairSettings:touchNote") : void 0
        }), (0, Iw.jsx)(iU.e, {
          settings: uw,
          onChange: CU.h
        }), Kw && (0, Iw.jsx)(kU.b, {
          settings: uw,
          touch: Pw,
          backdrop: jw,
          onBackdrop: ow,
          inGame: "inGame" === Uw,
          onChange: CU.h,
          onClose: () => {
            tw(!1)
          }
        })]
      })
    }
    var OU = Uw(12280),
      cU = Uw(7994),
      TU = Uw(38610),
      JU = Uw(38264),
      VU = (Uw(38624), Uw(38262)),
      rU = Uw(2191),
      IU = Uw(5241),
      XU = Uw(5074),
      NU = Uw(38631),
      bU = Uw(38634),
      wF = Uw(38643),
      PF = Uw(38652);

    function UF(ww, Pw, Uw) {
      return ww.attachmentsRefused && Pw > 0 ? "feedback:sentWithoutAttachments" : ww.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : bU.t[Uw]
    }

    function FF(ww) {
      let {
        onSent: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Lw.F)(), {
        gameState: Dw
      } = (0, Qw.p)(["gameState"]), uw = (0, VU.i)(), [jw] = (0, Fw.useState)(NU.j), {
        opened: pw
      } = jw, [ow, Kw] = (0, Fw.useState)(pw.kind), [tw, ew] = (0, Fw.useState)(pw.categories), [hw, Ew] = (0, Fw.useState)(pw.severities), [Zw, gw] = (0, Fw.useState)(pw.text), [Ww, nw] = (0, Fw.useState)(pw.game), [sw, aw] = (0, Fw.useState)([]), [Aw, lw] = (0, Fw.useState)(!1), [dw, Hw] = (0, Fw.useState)(null), [qw, Mw] = (0, Fw.useState)(0), mw = (0, Fw.useRef)(!0), fw = (0, Fw.useRef)(!1), Bw = (0, Fw.useRef)(pw);
      Bw.current = {
        kind: ow,
        categories: tw,
        severities: hw,
        text: Zw,
        game: Ww
      }, (0, Fw.useEffect)((() => () => {
        mw.current = !1, fw.current || (0, NU.n)(Bw.current, jw)
      }), [jw]);
      const zw = "bug" === ow,
        Yw = tw[ow],
        Sw = hw[ow],
        iw = Zw.trim(),
        kw = iw.length >= uw.minTextLength,
        xw = null !== Yw && kw && !Aw,
        Gw = "inGame" !== Dw,
        vw = (0, wF.g)(),
        Cw = (0, bU.o)(uw),
        Rw = async () => {
          if (null === Yw || !xw) return;
          lw(!0), Hw(null);
          const ww = Ww.trim(),
            Uw = {
              kind: ow,
              category: Yw,
              ...null === Sw ? {} : {
                severity: Sw
              },
              text: iw,
              files: sw,
              ...Gw && "" !== ww ? {
                game: ww
              } : {}
            },
            Fw = Bw.current;
          let Dw;
          fw.current = !0, (0, NU.q)(Fw, jw.owner);
          try {
            Dw = await (0, VU.s)(Uw)
          } catch (Lw) {
            console.warn("The feedback form's report threw", Lw), Dw = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Dw.ok) return (0, NU.c)(Fw), rU.d.showMessage({
            translationKey: UF(Dw, sw.length, ow)
          }), void Pw();
          if (!mw.current) {
            const ww = "disabled" === Dw.reason ? "feedback:disabled" : (0, NU.g)(Fw) ? "feedback:failedKept" : "feedback:failed";
            return void rU.d.showMessage({
              translationKey: ww
            })
          }
          const pw = function(ww, Pw) {
            switch (ww.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, bU.r)(ww.refusal, Pw);
              default:
                return "feedback:failed"
            }
          }(Dw, uw);
          fw.current = !1, lw(!1), Hw(pw)
        }, Ow = zw ? VU.e.map((ww => ({
          value: ww,
          label: Uw(bU.e[ww])
        }))) : VU.g.map((ww => ({
          value: ww,
          label: Uw(bU.j[ww])
        })));
      return (0, Iw.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, Iw.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Aw,
          children: (0, Iw.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Iw.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Iw.jsx)(XU.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: Uw("feedback:title"),
                options: VU.h.map((ww => ({
                  value: ww,
                  label: Uw(bU.k[ww])
                }))),
                value: ow,
                onChange: Kw
              })
            }), (0, Iw.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Iw.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Uw("feedback:type")
              }), (0, Iw.jsx)(IU.b, {
                options: Ow,
                value: null !== Yw && void 0 !== Yw ? Yw : "",
                placeholder: Uw("feedback:chooseType"),
                disabled: Aw,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ww => {
                  if (zw && "social" === ww.value) return Mw(qw + 1), void(0, PF.b)(Dw);
                  ew(zw ? {
                    ...tw,
                    bug: ww.value
                  } : {
                    ...tw,
                    feedback: ww.value
                  })
                }
              }, `${ow}-${qw}`)]
            }), (0, Iw.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Iw.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Uw(bU.z[ow])
              }), (0, Iw.jsx)(XU.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Uw(bU.z[ow]),
                options: VU.l.map((ww => ({
                  value: ww,
                  label: Uw(bU.w[ow][ww])
                }))),
                value: Sw,
                onChange: ww => {
                  Ew({
                    ...hw,
                    [ow]: ww
                  })
                }
              })]
            }), Gw && (0, Iw.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Iw.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Uw("general:game")
              }), (0, Iw.jsx)(Tw.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: pw.game,
                placeholderText: Uw("feedback:gamePlaceholder"),
                ariaLabel: Uw("feedback:gamePlaceholder"),
                onValueChange: nw
              })]
            }), (0, Iw.jsx)(Tw.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: uw.maxTextLength,
              defaultValue: pw.text,
              placeholderText: Uw(bU.i[ow]),
              ariaLabel: Uw(bU.i[ow]),
              onValueChange: gw
            }), (0, Iw.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Iw.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!kw && Uw("feedback:tooShort", Cw), kw && null === Yw && Uw("feedback:chooseTypeToSend")]
              }), (0, Iw.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Zw.length} / ${uw.maxTextLength}`
              })]
            }), vw && (0, Iw.jsx)(wF.e, {
              files: sw,
              onChange: aw,
              limits: uw,
              disabled: Aw
            }), zw && (0, Iw.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Uw("feedback:playerReportNote")
            })]
          })
        }), null !== dw && (0, Iw.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Uw(dw, Cw)
        }), (0, Iw.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, Iw.jsx)(yw.g, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Rw()
            },
            disabled: !xw,
            loading: Aw,
            children: Uw("feedback:send")
          })
        })]
      })
    }

    function DF() {
      const [ww, Pw] = (0, Fw.useState)(0);
      return (0, Fw.useEffect)((() => {
        (0, JU.b)()
      }), []), (0, Iw.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Iw.jsx)(FF, {
          onSent: () => {
            Pw((ww => ww + 1))
          }
        }, ww)
      })
    }

    function uF() {
      return Promise.all([Uw.e(110), Uw.e(187), Uw.e(186), Uw.e(140), Uw.e(195)]).then((() => Uw(44594))).then((ww => ({
        default: ww.ShaderPackCategory
      })), (ww => (console.error("Failed to load the shader pack settings", ww), {
        default: jF
      })))
    }

    function jF() {
      const {
        t: ww
      } = (0, Lw.F)();
      return (0, Iw.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ww("shaderPack:tabLoadFailed")
      })
    }
    const pF = (0, Fw.lazy)((() => Uw.e(360).then((() => Uw(44577))).then((ww => ({
        default: ww.BloxdInformation
      }))))),
      oF = (0, Fw.lazy)(uF);

    function LF() {
      const ww = new Date,
        Pw = 6 * (ww.getMonth() + ww.getDate()) % gw.E.length;
      return [...gw.E, ...gw.E].slice(Pw, Pw + 6)
    }

    function KF() {
      const {
        t: ww
      } = (0, Lw.F)(), [Pw] = (0, Fw.useState)(LF);
      return (0, Iw.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Iw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Iw.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: ww("settingsMenu:unblockedDomainsDescription")
          }), (0, Iw.jsx)("div", {
            className: "AlternativeDomainsList",
            children: Pw.map((ww => (0, Iw.jsxs)(yw.g, {
              onClick: () => {
                window.open(`https://${ww}`)
              },
              children: [(0, Iw.jsx)(Rw.b, {
                name: "arrow-up-right-from-square"
              }), " ", ww]
            }, ww)))
          })]
        })
      })
    }
    const tF = (0, Fw.memo)((function(ww) {
      let {
        tab: Pw,
        inGame: Uw,
        minChunkAddDist: Dw,
        setApplySettingsCallback: uw
      } = ww;
      switch (Pw) {
        case "account":
          return (0, Iw.jsx)(UU, {
            inGame: Uw
          });
        case "general":
          return (0, Iw.jsx)(DU.b, {
            inGame: Uw
          });
        case "audio":
          return (0, Iw.jsx)(jU, {});
        case "notifications":
          return (0, Iw.jsx)(EU, {});
        case "graphics":
          return (0, Iw.jsx)(BU, {
            minChunkAddDist: Dw,
            getValue: dw.d,
            onChange: dw.k,
            setApplySettingsCallback: uw
          });
        case "texturePack":
          return (0, Iw.jsx)(cU.c, {});
        case "me":
          return (0, Iw.jsx)(Fw.Suspense, {
            fallback: (0, Iw.jsx)(Ow.d, {}),
            children: (0, Iw.jsx)(oF, {
              setApplySettingsCallback: uw
            })
          });
        case "controls":
          return (0, Iw.jsx)(zU.e, {});
        case "crosshair":
          return (0, Iw.jsx)(RU, {});
        case "controller":
          return (0, Iw.jsx)(OU.c, {});
        case "information":
          return (0, Iw.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, Iw.jsx)("div", {
              className: "SettingBox",
              children: (0, Iw.jsx)(Fw.Suspense, {
                fallback: null,
                children: (0, Iw.jsx)(pF, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, Iw.jsx)(KF, {});
        case "replayViewer":
          return (0, Iw.jsx)(TU.e, {});
        case "developerTools":
          return (0, Iw.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, Iw.jsx)(Xw, {
              setApplySettingsCallback: uw
            })
          });
        case "feedback":
          return (0, Iw.jsx)(DF, {})
      }
    }));

    function eF(ww) {
      return ww ? "general" : "account"
    }
    const QF = new Map,
      hF = [2, 2],
      EF = (0, Fw.memo)((function(ww) {
        let {
          show: Pw
        } = ww;
        const {
          gameState: Uw,
          openSettingsCategory: Dw
        } = (0, Qw.p)(["gameState", "openSettingsCategory"]), {
          userContext: Hw
        } = (0, uw.b)(), {
          t: Mw
        } = (0, Lw.F)(), fw = (0, Gw.c)(), Bw = (0, Fw.useContext)(vw.k).tabs, [zw, Sw] = (0, Fw.useState)(null), iw = (0, Fw.useRef)(null), Rw = (0, pw.n)("minChunkAddDist"), Ow = "inGame" === Uw, [Tw, Jw] = (0, Fw.useState)({
          tab: eF(Ow),
          seq: 0
        }), Vw = (0, Fw.useRef)(0), [rw, Xw] = (0, Fw.useState)(null), Nw = (0, Fw.useRef)(rw);
        Nw.current = rw;
        const [bw, wP] = (0, Fw.useState)(!1), PP = (0, Fw.useRef)(null), UP = (0, Zw.m)(ew.h, (0, ew.e)()), FP = (ww, Pw, Uw) => {
          switch (ww) {
            case "replayViewer":
              return Ow;
            case "developerTools":
              return (0, jw.f)(Hw);
            case "texturePack":
              return ow.featureFlags.settings.canChangeTexturePack;
            case "me":
              return ow.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return ow.featureFlags.useSocialFeatures || null !== Hw.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== nw.siteUsed;
            case "controller":
              return ow.featureFlags.useControllerSupport && (UP || "controller" === Pw);
            case "feedback":
              return Uw;
            default:
              return !0
          }
        }, DP = Tw.tab, uP = Object.keys(Aw.e).filter((ww => FP(ww, DP, fw || bw))), jP = uP.includes(DP) ? DP : eF(Ow), [pP, oP] = (0, Fw.useState)(!1);
        if (pP !== Pw && (oP(Pw), Vw.current++, Pw)) {
          const ww = Qw.d.get("openSettingsCategory");
          PP.current = ww, wP(fw);
          const Pw = (0, lw.j)() ? QF.get(Ow) : void 0,
            Uw = null !== ww && void 0 !== ww ? ww : Pw;
          Jw({
            tab: void 0 !== Uw && FP(Uw, Uw, fw) ? Uw : eF(Ow),
            seq: Tw.seq + 1
          }), Xw(null)
        }(0, Zw.i)("toggleFullCoordinateOverlay", (() => {
          const ww = (0, dw.d)("showCoordinates") && (0, dw.d)("showChunkCoordinates") && (0, dw.d)("showFPS");
          (0, dw.k)("showCoordinates", !ww), (0, dw.k)("showChunkCoordinates", !ww), (0, dw.k)("showFPS", !ww)
        }));
        const LP = null !== zw && void 0 !== zw ? zw : Bw;
        (0, Fw.useEffect)((() => {
          if (Pw && null !== LP) return function(ww) {
            if (mw) return () => {};
            let Pw = null,
              Uw = null;
            const Fw = () => {
                var ww;
                null !== Uw && (clearTimeout(Uw), Uw = null), null === (ww = Pw) || void 0 === ww || ww.disconnect(), Pw = null
              },
              Dw = () => {
                const Pw = Yw(ww);
                null !== Pw && (mw = !0, Fw(), (0, qw.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: xw(window.location.hostname, kw(Pw))
                }))
              };
            return Uw = setTimeout((() => {
              Uw = null, Dw(), mw || (Pw = new MutationObserver(Dw), Pw.observe(ww, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Fw
          }(LP)
        }), [Pw, LP]), (0, Fw.useLayoutEffect)((() => {
          null !== iw.current && (iw.current.scrollTop = 0)
        }), [Tw.seq]), (0, Fw.useEffect)((() => {
          if ((0, Ww.C)(Rw)) return;
          const [ww, Pw] = (0, tw.e)(), [Uw, Fw] = (0, sw.c)(Rw), Dw = (0, aw.d)(Rw[0], ww, Uw), uw = (0, aw.d)(Rw[1], Pw, Fw);
          Kw.gameBridge.send("setChunkAddDistance", {
            horizontal: Dw,
            vertical: uw
          })
        }), [Rw]);
        const KP = (0, Fw.useCallback)((ww => {
            Xw((() => ww))
          }), []),
          tP = (0, Fw.useRef)(!1),
          eP = (0, Fw.useCallback)((async () => {
            const ww = Nw.current;
            if (null !== ww) {
              Nw.current = null, Xw(null), tP.current = !0;
              try {
                await ww()
              } finally {
                tP.current = !1
              }
            }
          }), []),
          QP = (0, Fw.useCallback)((async ww => {
            QF.set(Ow, ww);
            const Pw = ++Vw.current;
            ww !== jP && await eP(), Pw === Vw.current && Jw((Pw => ({
              tab: ww,
              seq: Pw.seq + 1
            })))
          }), [Ow, jP, eP]);
        return (0, Fw.useEffect)((() => {
          if (null !== Dw) {
            if (Qw.d.set({
                openSettingsCategory: null
              }), PP.current === Dw) return PP.current = null, void QF.set(Ow, Dw);
            QP(Dw)
          }
        }), [Dw, Ow, QP]), (0, Fw.useEffect)((() => {
          if (Pw) return hw.b.registerStepBack((() => !!tP.current || null !== Nw.current && (eP().then((() => {
            (0, Ew.p)(hw.b.stack()) === gw.p.SETTINGS && hw.b.back()
          })), !0)))
        }), [Pw, eP]), Pw ? (0, Iw.jsx)(Cw.e, {
          tabs: uP.map((ww => ({
            value: ww,
            icon: Aw.e[ww].icon,
            label: Mw(Aw.e[ww].displayName)
          }))),
          value: jP,
          ariaLabel: Mw("general:settings"),
          swipeable: !0,
          tabsRef: Sw,
          tallTabs: !0,
          onChange: ww => {
            QP(ww)
          },
          children: (0, Iw.jsx)("div", {
            ref: iw,
            className: "SettingsMenu",
            children: (0, Iw.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, Iw.jsx)(tF, {
                tab: jP,
                inGame: Ow,
                minChunkAddDist: null !== Rw && void 0 !== Rw ? Rw : hF,
                setApplySettingsCallback: KP
              }, jP), null !== rw && (0, Iw.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, Iw.jsx)(yw.g, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    eP()
                  },
                  children: Mw("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var ZF = Uw(38659),
      gF = Uw(38667),
      WF = Uw(6985),
      nF = Uw(6326),
      sF = Uw(6424),
      aF = Uw(38672),
      AF = Uw(38757),
      lF = Uw(4564),
      dF = Uw(1401),
      HF = (Uw(38662), Uw(38765)),
      qF = Uw(4334),
      MF = Uw(38293);
    const mF = (0, Fw.lazy)((() => Promise.resolve().then((() => Uw(7234))).then((ww => ww.inGameUiLoaded().then((() => ({
        default: ww.Lobbyleaderboard
      }))))))),
      fF = (0, Fw.lazy)((() => Promise.all([Uw.e(331), Uw.e(362), Uw.e(357)]).then((() => Uw(44629))).then((ww => ({
        default: ww.LobbyManageView
      })))));

    function BF(ww) {
      let {
        show: Pw
      } = ww;
      return Pw ? (0, Iw.jsx)(zF, {}) : null
    }

    function zF() {
      const {
        t: ww
      } = (0, Lw.F)(), Pw = (0, qF.d)();
      return (0, Iw.jsxs)(Fw.Suspense, {
        fallback: (0, Iw.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, Iw.jsx)(Ow.d, {})
        }),
        children: [Pw && (0, Iw.jsx)(fF, {
          leaderboard: (0, Iw.jsx)(mF, {})
        }), !Pw && (0, Iw.jsxs)(Cw.b, {
          bleed: !0,
          children: [(0, Iw.jsx)(MF.e, {
            tabs: [{
              value: "lobby",
              icon: "trophy",
              label: ww("general:lobby")
            }],
            value: "lobby",
            ariaLabel: ww("general:lobby"),
            onChange: () => {}
          }), (0, Iw.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            children: [(0, Iw.jsx)(HF.b, {}), (0, Iw.jsx)(mF, {})]
          })]
        })]
      })
    }
    var YF = Uw(4508),
      SF = Uw(1632),
      iF = Uw(5124),
      kF = Uw(5321),
      xF = Uw(38307),
      GF = Uw(769),
      vF = Uw(4891),
      CF = Uw(5600),
      yF = Uw(4290),
      RF = Uw(1185),
      OF = Uw(38768);
    const cF = {
      radius: 50,
      min: 36,
      max: 70
    };

    function TF() {
      const {
        userContext: ww
      } = (0, uw.b)(), Pw = (0, Fw.useRef)(null), Uw = (0, CF.c)("pauseMenu"), Dw = (0, RF.h)("(max-aspect-ratio: 2/3)"), [jw, pw] = (0, Fw.useState)(!1), ow = (0, Fw.useMemo)((() => {
        var Pw;
        return {
          name: ww === wP.NULL_USER_CONTEXT ? "" : ww.getPlayerName(),
          ranks: ww.getPlayerRanks(),
          nameColour: null !== (Pw = ww.getPlayerCosmetics().nameColour) && void 0 !== Pw ? Pw : GF.d
        }
      }), [ww]), Lw = ww.getPlayerCosmetics(), Kw = JSON.stringify(Lw);
      (0, Fw.useEffect)((() => {
        var ww;
        null !== (ww = Pw.current) && void 0 !== ww && ww.isReady() && Pw.current.setAllCosmetics(Lw)
      }), [Kw]);
      const tw = (0, Iw.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, Iw.jsx)(yF.d, {
          cosmetics: Lw
        })
      });
      return Uw || jw ? (0, Iw.jsx)("div", {
        className: "PauseMenuCharacter",
        children: tw
      }) : (0, Iw.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, Iw.jsx)(vF.c, {
          ref: Pw,
          owner: "pauseMenu",
          nametag: ow,
          zoom: Dw ? void 0 : cF,
          loadingOutfit: Lw,
          still: !(0, OF.u)(Lw),
          onReady: () => {
            Pw.current.setAllCosmetics(Lw)
          },
          onSetupFailed: () => {
            pw(!0)
          }
        })
      })
    }
    var JF = Uw(2683),
      VF = Uw(4357),
      rF = Uw(38777);

    function IF(ww) {
      let {
        canInvite: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Lw.F)(), {
        shownLobbyName: Fw
      } = (0, JF.i)("connectedGame"), Dw = (0, rF.b)();
      return (0, Iw.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, Iw.jsx)(XF, {
          gameTitle: Dw,
          lobbyName: Fw
        }), Pw && (0, Iw.jsxs)(yw.W, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: VF.h,
          children: [(0, Iw.jsx)(Rw.b, {
            name: "user-plus"
          }), Uw("general:invite")]
        })]
      })
    }

    function XF(ww) {
      let {
        gameTitle: Pw,
        lobbyName: Uw
      } = ww;
      const Dw = (0, Fw.useRef)(null),
        [uw, jw] = (0, Fw.useState)("closed"),
        [pw, ow] = (0, Fw.useState)(!1);
      (0, Fw.useLayoutEffect)((() => {
        const ww = Dw.current,
          Pw = new ResizeObserver((() => {
            const Pw = Array.from(ww.children).some((ww => ww.scrollWidth > ww.clientWidth));
            ow(Pw), Pw || jw("closed")
          }));
        return Pw.observe(ww), () => {
          Pw.disconnect()
        }
      }), [Pw, Uw]);
      const Lw = "closed" !== uw && pw;
      return (0, Iw.jsxs)("div", {
        className: qP()("PauseMenuGameNames", {
          Expandable: pw
        }),
        ...pw ? (0, yw.ib)() : {},
        "aria-expanded": pw ? "open" === uw : void 0,
        onClick: pw ? () => {
          jw("open" === uw ? "closing" : "open")
        } : void 0,
        children: [(0, Iw.jsxs)("div", {
          ref: Dw,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === uw || void 0,
          children: [(0, Iw.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === Pw && (0, Iw.jsx)(Ow.d, {}), Pw]
          }), Uw && (0, Iw.jsxs)(Iw.Fragment, {
            children: [(0, Iw.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, Iw.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: Uw
            })]
          })]
        }), Lw && (0, Iw.jsxs)("div", {
          className: qP()("PauseMenuGameNamesFull", {
            Closing: "closing" === uw
          }),
          onAnimationEnd: () => {
            "closing" === uw && jw("closed")
          },
          children: [(0, Iw.jsxs)("div", {
            children: [null === Pw && (0, Iw.jsx)(Ow.d, {}), Pw]
          }), Uw && (0, Iw.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: Uw
          })]
        })]
      })
    }
    var NF = Uw(1438),
      bF = Uw(142),
      wD = Uw(1419),
      PD = Uw(4118),
      UD = Uw(4549);

    function FD() {
      const {
        t: ww
      } = (0, Lw.F)();
      return (0, nw.isDiscordClient)() ? (0, Iw.jsx)(yw.P, {
        onClick: () => {
          (0, OP.n)()
        },
        children: (0, Iw.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Iw.jsx)(Rw.b, {
            name: "right-from-bracket"
          }), ww("settingsMenu:exitGame")]
        })
      }) : null
    }

    function DD() {
      const {
        t: ww
      } = (0, Lw.F)(), {
        userContext: Pw,
        isUserContextUpdating: Uw
      } = (0, uw.b)(), Fw = (0, jP.j)({
        enabled: !Uw && !Pw.isLoggedIn()
      });
      return null === Fw || 0 === Fw.length ? null : (0, Iw.jsx)(yw.g, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          hw.b.openAccountSettings()
        },
        children: (0, Iw.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Iw.jsx)(Rw.b, {
            name: "triangle-exclamation"
          }), ww("auth:login")]
        })
      })
    }

    function uD() {
      const {
        t: ww
      } = (0, Lw.F)(), {
        userContext: Pw,
        isUserContextUpdating: Uw
      } = (0, uw.b)();
      if (Uw) return null;
      const Fw = (0, uP.j)({
        name: Pw.getPlayerName()
      });
      return (0, Iw.jsx)(yw.g, {
        padKey: "pauseMenu-profile",
        href: bF.currentUrl.mergeSearchParamsInto(Fw),
        touchPressOn: "pointerup",
        onClick: () => {
          (0, UD.b)(Pw)
        },
        children: (0, Iw.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Iw.jsx)(Rw.b, {
            name: "user"
          }), (0, Iw.jsx)("span", {
            className: "PauseMenuIconName",
            children: ww("general:profile")
          })]
        })
      })
    }

    function jD() {
      const {
        userContext: ww
      } = (0, uw.b)(), Pw = ww.getPlayerCosmetics().profileEffect, Uw = Pw ? PD.i[Pw] : void 0;
      return (0, Iw.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [Uw && (0, Iw.jsx)(Uw, {
          simple: !0
        }), (0, NF.c)().motion && (0, Iw.jsx)(wD.e, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var pD = Uw(2590),
      oD = Uw(38783),
      LD = Uw(4557),
      KD = Uw(4314),
      tD = Uw(12047);
    const eD = (0, YF.b)() ? {
      Label: (0, Fw.lazy)((() => Promise.all([Uw.e(271), Uw.e(315), Uw.e(269), Uw.e(321), Uw.e(358), Uw.e(356), Uw.e(355)]).then((() => Uw(44413))).then((ww => ({
        default: ww.AchievementsTabLabel
      }))))),
      Shown: (0, Fw.lazy)((() => Promise.all([Uw.e(271), Uw.e(315), Uw.e(269), Uw.e(321), Uw.e(358), Uw.e(356), Uw.e(355)]).then((() => Uw(44413))).then((ww => ({
        default: ww.AchievementsTabShown
      })))))
    } : null;

    function QD(ww) {
      let {
        action: Pw
      } = ww;
      const {
        isTouchScreen: Uw
      } = (0, Qw.p)(["isTouchScreen"]), Fw = (0, lw.u)();
      return Uw && !Fw ? null : (0, Iw.jsx)(pD.e, {
        className: "PauseMenuKey",
        noaAction: Pw,
        padHidesKey: !0
      })
    }

    function hD(ww) {
      let {
        page: Pw,
        icon: Uw,
        Button: Fw = yw.g,
        className: Dw,
        title: uw,
        analyticsClick: jw,
        padDefaultFocus: pw,
        children: ow
      } = ww;
      return (0, Iw.jsx)(Fw, {
        className: Dw,
        title: uw,
        analyticsClick: jw,
        padDefaultFocus: pw,
        padKey: `pauseMenu-${Pw}`,
        touchPressOn: "pointerup",
        onClick: () => {
          hw.b.openPage(Pw)
        },
        children: (0, Iw.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Iw.jsx)(Rw.b, {
            name: Uw
          }), ow]
        })
      })
    }

    function ED(ww) {
      let {
        icon: Pw,
        name: Uw,
        padKey: Fw,
        className: Dw,
        analyticsClick: uw,
        onClick: jw,
        children: pw
      } = ww;
      return (0, Iw.jsxs)(yw.W, {
        className: qP()("PauseMenuIconButton", Dw),
        title: Uw,
        analyticsClick: uw,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: Fw,
        onClick: jw,
        children: [(0, Iw.jsx)(Rw.b, {
          name: Pw
        }), Uw && (0, Iw.jsx)("span", {
          className: "VisuallyHidden",
          children: Uw
        }), pw && (0, Iw.jsx)("span", {
          className: "PauseMenuIconBadges",
          children: pw
        })]
      })
    }

    function ZD(ww) {
      let {
        page: Pw,
        labelled: Uw = !1,
        ...Fw
      } = ww;
      return Uw ? (0, Iw.jsxs)(hD, {
        page: Pw,
        icon: Fw.icon,
        className: Fw.className,
        title: Fw.name,
        analyticsClick: Fw.analyticsClick,
        children: [Fw.name && (0, Iw.jsx)("span", {
          className: "PauseMenuIconName",
          children: Fw.name
        }), Fw.children]
      }) : (0, Iw.jsx)(ED, {
        ...Fw,
        padKey: `pauseMenu-${Pw}`,
        onClick: () => {
          hw.b.openPage(Pw)
        }
      })
    }

    function gD(ww) {
      let {
        show: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Lw.F)(), {
        gameState: Dw
      } = (0, Qw.p)(["gameState"]), uw = (0, kF.g)(), jw = (0, sP.L)(), {
        view: Kw
      } = (0, LU.y)(), tw = (0, KD.H)().length > 0, ew = !!(0, pw.n)("canCustomiseChar"), Ew = (0, KD.F)(), Zw = (0, pw.n)("lobbyLeaderboardInfo"), Ww = (0, pw.n)("lobbyManage"), nw = (0, KD.B)(), sw = "dot" === jw || null === jw && "ready" === (null === Kw || void 0 === Kw ? void 0 : Kw.kind), aw = "inGame" === Dw, Aw = !aw || ew, lw = eD && (0, Iw.jsx)(ZD, {
        page: gw.A,
        icon: "trophy",
        labelled: !aw,
        className: "PauseMenuAchievements",
        children: (0, Iw.jsx)(Fw.Suspense, {
          fallback: null,
          children: (0, Iw.jsx)(eD.Label, {
            labelled: !aw
          })
        })
      }), dw = lw && eD && (0, Iw.jsx)(Fw.Suspense, {
        fallback: lw,
        children: (0, Iw.jsx)(eD.Shown, {
          children: lw
        })
      });
      return (0, Iw.jsxs)("div", {
        className: qP()("PauseMenuScroll", {
          PauseMenuHub: !aw
        }),
        style: Pw ? void 0 : {
          display: "none"
        },
        children: [!aw && (0, Iw.jsx)(jD, {}), (0, Iw.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, Iw.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, Iw.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, Iw.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, Iw.jsx)(Ow.d, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), aw && (0, Iw.jsx)(IF, {
                canInvite: tw
              })]
            }), aw && (0, Iw.jsx)(yw.n, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                hw.b.close(), (0, SF.w)(SF.d)
              },
              children: (0, Iw.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, Iw.jsx)(Rw.b, {
                  name: "play"
                }), Uw("general:resume")]
              })
            }), (0, LU.q)(Kw) && (0, Iw.jsxs)(hD, {
              page: gw.p.COSMETIC_SHOP,
              icon: "store",
              Button: yw.L,
              children: [Uw("store:title"), "new" === jw && (0, Iw.jsx)(oD.b, {}), sw && (0, Iw.jsx)("span", {
                className: "PauseMenuStoreDot"
              })]
            }), (0, Iw.jsx)(hD, {
              page: gw.p.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !aw,
              children: Uw("general:settings")
            }), aw && (0, Iw.jsx)(xF.b, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !aw && (0, Iw.jsx)(DD, {}), !aw && (0, Iw.jsx)(FD, {}), (0, Iw.jsxs)("div", {
              className: qP()("PauseMenuIconRow", {
                PauseMenuIconRowLabelled: !aw
              }),
              children: [!aw && dw, aw && ow.featureFlags.useSocialFeatures && (0, Iw.jsx)(ZD, {
                page: gw.p.SOCIAL,
                icon: "user-group",
                name: Uw("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                children: (0, Iw.jsx)(LD.e, {})
              }), uw && (0, Iw.jsx)(ZD, {
                page: gw.p.SEASON_PASS,
                icon: "ticket-perforated",
                name: aw ? (0, iF.H)(Uw, uw.seasonId) : Uw("seasonPass:title"),
                className: qP()({
                  PauseMenuChristmasButton: !aw && (0, NF.c)().theme
                }),
                labelled: !aw
              }), aw && dw, !aw && (0, Iw.jsx)(uD, {}), aw && (0, tD.b)({
                lobbyLeaderboardInfo: Zw,
                lobbyManage: Ww
              }) && (0, Iw.jsx)(ED, {
                icon: KD.u.icon,
                name: Uw("general:lobby"),
                padKey: `pauseMenu-${gw.p.LOBBY_LEADERBOARD}`,
                onClick: KD.u.open
              }), aw && Ew && (0, Iw.jsx)(ED, {
                icon: KD.y.icon,
                name: Uw("general:tasksAndLeaderboards"),
                padKey: "pauseMenu-tasks",
                onClick: KD.y.open
              }), aw && nw && (0, Iw.jsx)(ED, {
                icon: nw.icon,
                name: Uw("general:codeEditor"),
                padKey: "pauseMenu-codeEditor",
                onClick: nw.open
              })]
            })]
          }), (0, Iw.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [Pw && (0, Iw.jsx)(TF, {}), Aw && (0, Iw.jsxs)(hD, {
              page: gw.p.CUSTOMISATION,
              icon: "shirt",
              children: [Uw("general:customize"), (0, Iw.jsx)(QD, {
                action: "OpenCharacterCustomization"
              })]
            })]
          })]
        })]
      })
    }
    Uw(4701), Uw(38790);
    var WD = Uw(5033),
      nD = Uw(2067),
      sD = Uw(4236),
      aD = Uw(4733),
      AD = Uw(4746),
      lD = Uw(4670),
      dD = Uw(1947),
      HD = Uw(4864),
      qD = Uw(4742),
      MD = Uw(5076),
      mD = Uw(3331),
      fD = Uw(5227),
      BD = Uw(3329),
      zD = Uw(38797),
      YD = Uw(3248),
      SD = Uw(5209),
      iD = Uw(5238),
      kD = Uw(5198),
      xD = Uw(38806),
      GD = Uw(38889),
      vD = Uw(4883),
      CD = Uw(38892),
      yD = Uw(38907),
      RD = Uw(4271),
      OD = Uw(4636),
      cD = Uw(38910),
      TD = Uw(38927);
    const JD = {
        kind: "board"
      },
      VD = {
        display: "none"
      };
    let rD = !1;
    (0, sP.C)(AD.prefetchBillingOfferings);
    const ID = (0, Fw.memo)((function(ww) {
      var Pw;
      let {
        show: Uw
      } = ww;
      const {
        t: Dw
      } = (0, Lw.F)(), {
        userContext: jw
      } = (0, uw.b)(), pw = (0, AP.usePurchasesAllowed)(), ow = jw !== wP.NULL_USER_CONTEXT, Kw = (0, fD.j)(jw, Uw), [tw, ew] = (0, WD.d)(), {
        page: Ew,
        urlMode: Zw,
        goTo: gw
      } = (0, BD.d)(), Ww = function(ww) {
        return "superRank" === ww.kind ? "superRank" : "pack" === ww.kind ? ww.pack : null
      }(Ew), {
        gameState: nw
      } = (0, Qw.p)(["gameState"]), sw = (0, hw.f)(), aw = "landingPage" === nw;
      (0, zD.d)(Uw && sw && aw, "pack" === Ew.kind), (0, WP.h)(Uw), (0, yD.b)(Uw);
      const Aw = (0, RD.p)();
      (0, Fw.useEffect)((() => {
        sw && (0, AD.prefetchBillingOfferings)()
      }), [sw]), (0, Fw.useEffect)((() => {
        sw && !Uw && aw && (0, YD.y)()
      }), [sw, Uw, aw]);
      const [lw, dw] = (0, Fw.useState)(0), Hw = (0, Fw.useRef)(0), [Mw, mw] = (0, Fw.useState)(null), [fw, Bw] = (0, Fw.useState)(null), [zw, Yw] = (0, Fw.useState)(null), [Sw, iw] = (0, Fw.useState)(null), [kw, xw] = (0, Fw.useState)(0), Gw = (0, Fw.useRef)(null), yw = (0, Fw.useRef)(null), [Rw, Ow] = (0, Fw.useState)(!1), Tw = (0, Fw.useRef)(null), Jw = (0, Fw.useRef)(null), Vw = (0, Fw.useRef)(null), rw = (0, Fw.useRef)(!1), Xw = (0, sP.I)(), Nw = (0, Fw.useRef)(0);

      function bw() {
        dw((ww => ww + 1))
      }(0, Fw.useEffect)((() => {
        if (Uw) {
          if (rD = !0, (0, sP.r)(), Xw && Xw.seq !== Nw.current) {
            var ww;
            Nw.current = Xw.seq, "loginResume" !== Xw.source && (0, sP.G)();
            const Pw = (0, sP.d)(Xw);
            Zw || gw(Pw), iw(null !== (ww = Xw.highlight) && void 0 !== ww ? ww : null);
            const Uw = "newPlayerDeal" === Xw.source || "loginResume" === Xw.source && void 0 !== Xw.highlight && (0, OD.f)(jw).includes(Xw.highlight);
            xw((ww => Uw ? ww + 1 : 0)), Bw(null), "gift" === Xw.mode && Xw.giftRecipientName ? Kw.choose(Xw.giftRecipientName, "prefilled") : Kw.clear(), "gift" !== Xw.mode || Xw.giftRecipientName || bw()
          }
        } else xw(0)
      }), [Uw, Xw]), (0, sP.H)(Uw, Xw, (ww => {
        (0, qw.reportAnalyticsClick)({
          id: "store.open",
          value: ww
        })
      }));
      const PP = (0, OD.M)(),
        UP = null !== Sw && null === PP && null === (0, OD.h)((0, OD.b)(jw)) && (0, OD.f)(jw).includes(Sw);
      (0, Fw.useEffect)((() => {
        if (!Sw) return;
        const ww = setTimeout((() => {
          iw(null)
        }), UP ? 15e3 : 4e3);
        return () => {
          clearTimeout(ww)
        }
      }), [Sw, UP]), (0, Fw.useLayoutEffect)((() => {
        if (!Uw) return Jw.current = null, void(Vw.current = null);
        var ww, Pw;
        if (Ww) return Jw.current = Ww, void(null === (ww = yw.current) || void 0 === ww || null === (Pw = ww.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Pw || Pw.focus());
        const Fw = Gw.current;
        if (Fw && Jw.current) {
          const ww = Vw.current;
          null !== ww && (Fw.scrollTop = ww);
          const Pw = Fw.querySelector(`[data-store-item="${Jw.current}"]`);
          if (Pw) {
            const Uw = Pw.getBoundingClientRect(),
              Dw = Fw.getBoundingClientRect();
            Pw.focus({
              preventScroll: null !== ww && Uw.bottom > Dw.top && Uw.top < Dw.bottom
            })
          }
          Jw.current = null
        }
      }), [Ww, Uw]), (0, Fw.useEffect)((() => {
        Bw(null)
      }), [Kw.query, Ww]), (0, Fw.useEffect)((() => {
        if (!zw) return;
        const ww = setTimeout((() => {
          Yw(null)
        }), 8e3);
        return () => {
          clearTimeout(ww)
        }
      }), [zw]);
      const DP = jw.superRankInfo,
        uP = jw.getOwnedCosmeticPacks(),
        jP = (0, mD.l)(Kw.query),
        pP = (0, mD.d)({
          mode: jP,
          playerKnown: ow,
          superRankInfo: DP,
          soldTierId: (0, eP.q)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: uP,
          packs: nD.t,
          recipient: Kw.recipient
        }),
        oP = jw.isLoggedIn();
      (0, Fw.useEffect)((() => {
        if (!oP || !Uw) return;
        const ww = (0, OD.f)(jw),
          Pw = (0, sP.G)((Pw => !0 !== Pw.newPlayerDeal && !ww.includes(Pw.item))),
          Fw = Pw && (0, mD.k)(Pw, nD.t);
        Pw && Fw && ((0, qw.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Pw.item
        }), (0, sP.t)(Fw))
      }), [oP, Uw]);
      const LP = Uw && "gift" === jP,
        KP = (0, Fw.useRef)(LP);
      KP.current = LP;
      const tP = "none" !== Kw.recipient.status,
        QP = (0, Fw.useRef)(!1);
      (0, Fw.useEffect)((() => {
        LP ? tP && !QP.current && (QP.current = !0, (0, TD.e)((() => KP.current))) : QP.current = !1
      }), [LP, tP]);
      const hP = (0, mD.n)({
        superRankDaysLeft: pP.superRankDaysLeft,
        openedThisSession: rD || Uw,
        seenNewItems: (0, sP.p)()
      });
      (0, Fw.useEffect)((() => {
        (0, sP.F)(hP)
      }), [hP]);
      const EP = "self" === jP,
        ZP = (0, CD.f)(Uw, Uw && EP && "board" === Ew.kind);
      if (!Uw || !pw) return Rw && Ow(!1), null;
      const gP = ew > tw,
        nP = gP && tw <= 700,
        aP = !nP && ew <= 420,
        lP = "gift" === jP ? (0, mD.h)(Kw.recipient) : null,
        dP = null !== Mw,
        HP = "gift" === jP ? {
          name: lP,
          cosmetics: Kw.recipientCosmetics,
          gift: !0
        } : {
          name: ow && jw.getPlayerName() || null,
          cosmetics: jw.getPlayerCosmetics(),
          gift: !1
        };

      function mP(ww, Pw) {
        (0, qw.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Pw?"gift":"self"}:${ww}`
        }), Pw && (Kw.recordGift(Pw.name, ww), fP(Pw))
      }

      function fP(ww) {
        (0, fD.i)({
          name: ww.name,
          cosmetics: ww.cosmetics
        }), gw(JD), Yw((Pw => {
          var Uw;
          return {
            name: ww.name,
            seq: (null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.seq) && void 0 !== Uw ? Uw : 0) + 1
          }
        }))
      }
      async function BP(ww) {
        var Pw, Uw;
        if (rw.current) return;
        Bw(null), iw(null);
        const Fw = "gift" === jP ? {
          name: (0, mD.h)(Kw.recipient),
          cosmetics: Kw.recipientCosmetics
        } : null;
        if (Fw && !Fw.name) return void bw();
        const Dw = "superRank" === ww ? (0, eP.q)(Date.now()).id : (0, sD.e)(ww),
          uw = (0, sP.l)();
        rw.current = !0;
        const jw = await (0, qD.f)(Dw, null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.name) && void 0 !== Pw ? Pw : null, FP.e, uw);
        if (rw.current = !1, !jw) return;
        mw(ww);
        const pw = await lD.premiumCurrencyWalletStore.purchase(Dw, null !== (Uw = null === Fw || void 0 === Fw ? void 0 : Fw.name) && void 0 !== Uw ? Uw : null, jw, uw);
        if (mw(null), pw) return pw === aD.f.rankTierNotSold && (0, WP.d)(Dw), void Bw(pw);
        mP(ww, Fw), Fw ? (0, MD.g)(jw) : (0, vD.b)(Dw)
      }
      const zP = qP()("Store", {
        StoreGift: "gift" === jP,
        StorePortrait: nP,
        StoreCompact: aP
      });
      let YP = null;
      if ("pack" === Ew.kind) {
        const ww = Ew.pack,
          Pw = pP.packs.find((Pw => Pw.pack === ww)),
          Uw = "error" === Kw.recipient.status ? Kw.recipient.error : null,
          Fw = null !== fw && void 0 !== fw ? fw : Uw;
        YP = (0, Iw.jsx)(Cw.b, {
          ref: yw,
          className: "CosmeticShopContainer",
          children: (0, Iw.jsx)(HD.d, {
            pack: ww,
            onBack: () => {
              gw(JD)
            },
            onPurchased: () => {
              mP(ww, null)
            },
            giftCta: Pw && (0, Iw.jsx)(kD.f, {
              state: "gift" === jP ? Pw.state : "needsRecipient",
              item: ww,
              price: (SP = ww, "superRank" === SP ? (0, eP.q)(Date.now()).price : (0, sD.h)(SP)),
              busy: dP,
              onAct: () => {
                BP(ww)
              },
              onNeedRecipient: () => {
                Tw.current ? Tw.current.focus() : (gw(JD), bw())
              },
              highlight: Sw === ww
            }),
            giftNote: Fw && Dw(Fw),
            recipientInput: (0, Iw.jsx)(iD.c, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Dw("socialBar:enterPlayerName"),
              giftRecipient: Kw,
              inputRef: Tw,
              text: Kw.query
            }),
            onBuyForYourself: Kw.clear,
            ownedPacks: uP,
            startAsGift: "gift" === jP,
            highlightCta: Sw === ww
          }, ww)
        })
      }
      var SP;
      "superRank" === Ew.kind && null !== pP.superRank && (YP = (0, Iw.jsx)(Cw.b, {
        ref: yw,
        className: qP()(zP, "StoreDetailView"),
        children: (0, Iw.jsx)(GD.e, {
          state: pP.superRank.state,
          daysLeft: pP.superRankDaysLeft,
          wearer: HP,
          mode: jP,
          giftName: lP,
          busy: dP,
          highlight: "superRank" === Sw,
          purchaseError: fw,
          onBack: () => {
            gw(JD)
          },
          onChooseRecipient: () => {
            gw(JD), bw()
          },
          onAct: () => {
            BP("superRank")
          }
        })
      }));
      const iP = null === YP;
      if (iP && !Rw && Ow(!0), !iP && !Rw) return YP;
      const kP = (0, Iw.jsx)(SD.c, {
        selfName: ow ? jw.getPlayerName() : "",
        giftRecipient: Kw,
        suggestionsVersion: null !== (Pw = null === zw || void 0 === zw ? void 0 : zw.seq) && void 0 !== Pw ? Pw : 0,
        pulseSignal: iP ? lw : 0,
        focusedSignalRef: Hw,
        disabled: dP || !ow,
        self: Aw ? "menu" : "radio",
        onAskForName: bw
      });
      return (0, Iw.jsxs)(Iw.Fragment, {
        children: [YP, (0, Iw.jsx)(Cw.b, {
          className: zP,
          style: iP ? void 0 : VD,
          children: (0, Iw.jsxs)("div", {
            ref: Gw,
            className: "StoreScroller",
            onScroll: ww => {
              iP && (Vw.current = ww.currentTarget.scrollTop)
            },
            children: [gP && kP, !gP && iP && (0, Iw.jsx)(vw.g, {
              children: (0, Iw.jsx)("div", {
                className: qP()("StoreBarControls", {
                  StoreCompact: aP
                }),
                children: kP
              })
            }), zw && (0, Iw.jsxs)(MP.d, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                Yw(null)
              },
              children: [(0, Iw.jsx)(dD.b, {
                showSignal: zw.seq
              }), mD.c, " ", Dw("store:giftSent", {
                name: zw.name
              })]
            }, zw.seq), !zw && fw && (0, Iw.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: Dw(fw)
            }), EP && ZP.claimFailed, (0, Iw.jsx)(xD.c, {
              layout: pP,
              hidden: !iP,
              mountAtOnce: null !== Jw.current,
              bundleGift: "gift" === jP ? {
                recipientName: lP,
                lookingUp: "pending" === Kw.recipient.status,
                busy: dP,
                onNeedRecipient: bw,
                onSent: ww => {
                  (0, qw.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), fP({
                    name: ww,
                    cosmetics: Kw.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, mD.q)(DP),
              busy: dP,
              highlightItem: Sw,
              onOpen: function(ww) {
                (0, qw.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: ww
                }), gw((0, sP.h)(ww))
              },
              onAct: BP,
              onNeedRecipient: bw,
              dailyDropTile: EP && ZP.tile,
              rankWearer: HP,
              portrait: nP,
              dealBanner: "self" === jP && null !== PP && (0, Iw.jsx)(cD.e, {
                view: PP,
                highlight: Sw,
                scrollSignal: kw,
                onScrolledIntoView: () => {
                  xw(0)
                }
              })
            }), ZP.reveal]
          })
        })]
      })
    }));
    var XD = Uw(12015),
      ND = Uw(5638),
      bD = (Uw(38013), Uw(3113)),
      wu = Uw(2180),
      Pu = Uw(1825),
      Uu = Uw(38022),
      Fu = Uw(5470),
      Du = Uw(5353),
      uu = Uw(5506),
      ju = Uw(5480),
      pu = Uw(5562),
      ou = Uw(5527),
      Lu = Uw(5371),
      Ku = Uw(5478),
      tu = Uw(4275),
      eu = Uw(3064),
      Qu = Uw(3167),
      hu = Uw(2695),
      Eu = Uw(5459),
      Zu = Uw(5450),
      gu = Uw(3222),
      Wu = Uw(1287),
      nu = Uw(5565);

    function su(ww) {
      let {
        friends: Pw,
        loading: Uw,
        followsLeader: Fw,
        showHiddenLocationWarning: Dw
      } = ww;
      const {
        t: jw
      } = (0, Lw.F)(), {
        userContext: pw
      } = (0, uw.b)();
      return (0, Iw.jsxs)(nu.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, Iw.jsx)(ju.e, {
          label: (0, Iw.jsxs)(Iw.Fragment, {
            children: [(0, Iw.jsx)(Rw.b, {
              name: hu.e
            }), " ", jw("socialBar:friends")]
          }),
          meta: (0, Iw.jsxs)(Iw.Fragment, {
            children: [(0, Iw.jsx)(ju.d, {
              count: Pw.length
            }), Pw.length >= (0, mP.d)(pw.getPlayerRanks()) && (0, Iw.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: jw("socialBar:limitReached")
            })]
          })
        }), Dw && (0, Iw.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, Iw.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, Iw.jsx)(Rw.b, {
              name: "info-circle"
            })
          }), (0, Iw.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: jw("socialBar:locationIsHidden")
          })]
        }), Uw && (0, Iw.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, Iw.jsx)(Ow.d, {})
        }), !Uw && 0 === Pw.length && (0, Iw.jsx)(pu.e, {
          icon: "user-plus",
          children: jw("socialBar:noFriends")
        }), !Uw && Pw.length > 0 && (0, Iw.jsx)("div", {
          className: "PlayerRows",
          children: (0, Iw.jsx)(Ku.e, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [Pw],
            children: Pw.map(((ww, Uw) => (0, Iw.jsx)(Du.e, {
              playerSocialPreview: ww,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: ww => {
                wu.d.removeFriendFromState(ww)
              },
              zIndex: Pw.length - Uw,
              children: (0, Iw.jsx)(Du.b, {
                friend: ww,
                followsLeader: Fw,
                analyticsSurface: "social_menu"
              })
            }, `${ww.name}_${ww.isError}`)))
          })
        })]
      })
    }
    var au = Uw(5443);

    function Au(ww) {
      let {
        show: Pw
      } = ww;
      return Pw ? (0, Iw.jsx)(lu, {}) : null
    }

    function lu() {
      const {
        t: ww
      } = (0, Lw.F)(), {
        followsLeader: Pw,
        partyInformation: Uw
      } = (0, bD.k)(), {
        loading: Dw,
        friends: uw,
        requests: jw,
        invites: pw,
        sameNetwork: ow
      } = (0, wu.l)(), {
        hideSocialLocationFrom: Kw
      } = (0, Qw.p)(["hideSocialLocationFrom"]), tw = Wu.m && (0, mP.m)(Kw), [ew, hw] = (0, Fw.useState)(gu.k);
      (0, Fw.useEffect)((() => {
        (0, gu.d)()
      }), []);
      const Ew = jw.map((ww => ww.name)),
        {
          state: Zw,
          recentRequesters: gw
        } = (0, Lu.m)(),
        Ww = new Map([...("loaded" === Zw.status ? Zw.recentPlayers : []).map((ww => [ww.preview.name, ww])), ...gw.map((ww => [ww.name, ww]))]);
      return (0, Iw.jsx)(Cw.b, {
        children: (0, Iw.jsxs)("div", {
          className: "SocialMenu",
          children: [(0, Iw.jsxs)("div", {
            className: "SocialMenuSide",
            children: [(0, Iw.jsx)(Uu.d, {
              children: !(0, au.b)() && (0, Iw.jsx)(Fu.c, {
                title: ww("socialBar:inviteFriendsToParty"),
                players: (0, Fu.j)(uw, Uw),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })
            }), (0, Iw.jsxs)(nu.c, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, Iw.jsx)(ju.e, {
                label: (0, Iw.jsxs)(Iw.Fragment, {
                  children: [(0, Iw.jsx)(Rw.b, {
                    name: "user-plus"
                  }), " ", ww("socialBar:addFriend")]
                })
              }), (0, Iw.jsx)(Zu.c, {
                analyticsValue: "social_menu"
              }), (0, Iw.jsx)(Eu.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), pw.length > 0 && (0, Iw.jsxs)(nu.c, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, Iw.jsx)(ju.e, {
                label: (0, Iw.jsxs)(Iw.Fragment, {
                  children: [(0, Iw.jsx)(Rw.b, {
                    name: "bell"
                  }), " ", ww("socialBar:invites")]
                }),
                meta: (0, Iw.jsx)(ju.d, {
                  count: pw.length
                })
              }), pw.map((Pw => (0, Iw.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, Iw.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, Iw.jsx)(tu.e, {
                    invite: Pw
                  })
                }), (0, Iw.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, Iw.jsx)(tu.i, {
                    invite: Pw
                  })
                }), (0, Iw.jsx)(yw.n, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, eu.e)(Pw)
                  },
                  analyticsClick: (0, eu.i)(Pw, !0, "social_menu"),
                  children: "playRequest" === Pw.destination.kind ? ww("general:accept") : ww("general:join")
                }), (0, Iw.jsx)(Pu.f, {
                  tooltipInner: (0, Iw.jsx)(Iw.Fragment, {
                    children: ww("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, Iw.jsx)(yw.k, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === ew || void 0 === ew ? void 0 : ew.kind) && ew.inviteId === Pw.id,
                    onClick: () => {
                      wu.d.declineInvite(Pw.id)
                    },
                    analyticsClick: (0, eu.i)(Pw, !1, "social_menu"),
                    children: (0, Iw.jsx)(Rw.b, {
                      name: "xmark"
                    })
                  })
                })]
              }, Pw.id)))]
            }), (0, Iw.jsxs)(nu.c, {
              className: "SocialMenuBox SocialMenuRequests",
              children: [(0, Iw.jsx)(ju.e, {
                label: (0, Iw.jsxs)(Iw.Fragment, {
                  children: [(0, Iw.jsx)(Rw.b, {
                    name: hu.f
                  }), " ", ww("socialBar:requests")]
                }),
                meta: (0, Iw.jsxs)(Iw.Fragment, {
                  children: [(0, Iw.jsx)(ju.d, {
                    count: jw.length
                  }), jw.length === mP.q && (0, Iw.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ww("socialBar:limitReached")
                  })]
                })
              }), Dw && (0, Iw.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Iw.jsx)(Ow.d, {})
              }), !Dw && 0 === jw.length && (0, Iw.jsx)(pu.e, {
                icon: "user-check",
                children: ww("socialBar:noFriendRequests")
              }), !Dw && jw.length > 0 && (0, Iw.jsx)("div", {
                className: "PlayerRows",
                children: (0, Iw.jsx)(Ku.e, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [jw],
                  children: jw.map(((Pw, Uw) => {
                    const Fw = Ww.get(Pw.name);
                    return (0, Iw.jsxs)(Du.e, {
                      playerSocialPreview: Pw,
                      zIndex: jw.length - Uw,
                      padDefaultFocus: (0, gu.i)(ew, Pw.name, Uw),
                      status: Fw && (0, Iw.jsx)(ou.d, {
                        gameNameWithVariation: Fw.gameNameWithVariation,
                        isPrivateLobby: Fw.isPrivateLobby
                      }),
                      children: [(0, Iw.jsx)(Pu.f, {
                        tooltipInner: (0, Iw.jsx)(Iw.Fragment, {
                          children: ww("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, Iw.jsx)(yw.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            hw((0, gu.h)(Ew, Uw)), (0, Qu.d)(Pw.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Iw.jsx)(Rw.b, {
                            name: "check"
                          })
                        })
                      }), (0, Iw.jsx)(Pu.f, {
                        tooltipInner: (0, Iw.jsx)(Iw.Fragment, {
                          children: ww("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, Iw.jsx)(yw.k, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            hw((0, gu.h)(Ew, Uw)), (0, Qu.d)(Pw.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Iw.jsx)(Rw.b, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Pw.name}_${Pw.isError}`)
                  }))
                })
              })]
            }), (0, Iw.jsx)(ou.i, {}), (Wu.m || (0, lF.f)()) && !Dw && ow.length > 0 && (0, Iw.jsxs)(nu.c, {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, Iw.jsx)(ju.e, {
                label: (0, Iw.jsxs)(Iw.Fragment, {
                  children: [(0, Iw.jsx)(Rw.b, {
                    name: "wifi"
                  }), " ", ww("socialBar:sameNetwork")]
                }),
                meta: (0, Iw.jsx)(ju.d, {
                  count: ow.length
                })
              }), (0, Iw.jsx)(uu.c, {
                players: ow,
                friends: uw,
                followsLeader: Pw
              })]
            })]
          }), (0, Iw.jsx)("div", {
            className: "SocialMenuSide",
            children: (0, Iw.jsx)(su, {
              friends: uw,
              loading: Dw,
              followsLeader: Pw,
              showHiddenLocationWarning: tw
            })
          })]
        })
      })
    }
    var du = Uw(5164),
      Hu = Uw(3228),
      qu = Uw(5299),
      Mu = Uw(38934),
      mu = Uw(38945),
      fu = Uw(1209),
      Bu = Uw(5127),
      zu = Uw(38938);

    function Yu(ww) {
      let {
        view: Pw,
        claiming: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Lw.F)(), {
        userContext: Dw
      } = (0, uw.b)(), {
        config: jw,
        state: pw,
        tier: ow,
        xpIntoTier: Kw,
        xpForNextTier: tw,
        placeholder: ew
      } = Pw, Qw = Date.now(), hw = (0, qu.u)(Pw, Qw), Ew = ow >= jw.tierCount, Zw = !ew && hw && !Ew && tw > 0, gw = tw > 0 && !Ew ? Math.min(100, Kw / tw * 100) : 100, Ww = (0, qu.l)(Pw, Qw);
      return (0, Iw.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, Iw.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, Iw.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, Iw.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Fw("seasonPass:titleSeason", {
                season: (0, iF.H)(Fw, pw.seasonId)
              })
            }), (0, Iw.jsx)(Pu.b, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, Iw.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Iw.jsx)("li", {
                  children: Fw("seasonPass:infoEarnXp", {
                    xp: mu.b
                  })
                }), (0, Iw.jsx)("li", {
                  children: Fw("seasonPass:infoTiers", {
                    xp: jw.xpPerTier,
                    tiers: jw.tierCount
                  })
                }), (0, Iw.jsx)("li", {
                  children: Fw("seasonPass:infoTracks")
                }), (0, Iw.jsx)("li", {
                  children: Fw("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, Iw.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, Iw.jsx)(Rw.b, {
              name: "hourglass"
            }), " ", hw ? Fw("seasonPass:endsIn", {
              time: (0, Bu.b)((Pw.endsAtMs - Qw) / 6e4)
            }) : (0, iF.b)(Pw.claimEndsAtMs, Fw, Qw)]
          })]
        }), (0, Iw.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Iw.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Iw.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Fw("seasonPass:tier"),
              "aria-label": ew ? void 0 : `${Fw("seasonPass:tier")} ${ow}`,
              children: !ew && ow
            }), (0, Iw.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": ew ? void 0 : Math.round(gw),
              "aria-busy": ew,
              children: [(0, Iw.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${gw}%`
                }
              }), (0, Iw.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!ew && Ew && Fw("seasonPass:passComplete"), Zw && Fw("seasonPass:xpProgress", {
                  xp: Kw,
                  xpForNextTier: tw
                })]
              })]
            }), Zw && (0, Iw.jsxs)(Iw.Fragment, {
              children: [(0, Iw.jsx)(Rw.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Iw.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: ow + 1
              })]
            })]
          }), (0, Iw.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [hw && !Ew && Ww && (0, Iw.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Iw.jsx)(Rw.b, {
                name: "angles-up"
              }), " ", Fw("seasonPass:xpBoostActive", {
                multiplier: Ww.multiplier,
                time: (0, Bu.b)(Math.ceil((Ww.endsAtMs - Qw) / 6e4))
              })]
            }), hw && !Ew && !Ww && (0, Iw.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Fw("seasonPass:playToEarn")
            }), Dw.type === fu.d.ANONYMOUS && (0, Iw.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Fw("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Iw.jsx)(zu.b, {
          count: Pw.claimable.length,
          claiming: Uw
        })]
      })
    }
    var Su = Uw(5183),
      iu = Uw(5062),
      ku = Uw(38953),
      xu = Uw(38972),
      Gu = Uw(4297),
      vu = Uw(38965);

    function Cu(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Dw
      } = (0, Lw.F)(), {
        config: uw,
        state: jw
      } = Pw, pw = uw.tierCount, ow = (0, qu.u)(Pw) ? (0, du.h)(uw, jw.xp, pw) : null, [Kw, tw] = (0, Fw.useState)(null), ew = (0, Fw.useRef)(!0);
      if ((0, Fw.useEffect)((() => (ew.current = !0, () => {
          ew.current = !1
        })), []), null === ow && null === Kw) return null;
      return (0, Iw.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, Iw.jsx)(Pu.f, {
          tooltipInner: (0, Iw.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Uw(jw.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, Iw.jsx)(yw.n, {
            loading: null !== Kw,
            onClick: () => {
              null !== ow && null === Kw && (async ww => {
                const Pw = (0, du.e)(uw, {
                  tier: pw,
                  track: jw.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, vu.e)(Uw, Dw.code, Pw, pw, ww)) return;
                tw(ww);
                const Fw = await (0, vu.g)(pw, ww);
                ew.current && tw(null), null !== Fw && rU.d.showMessage({
                  translationKey: Fw
                })
              })(ow)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${pw}:${ow}`
            },
            children: (0, Iw.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Uw("seasonPass:unlockAll"), (0, Iw.jsx)("span", {
                children: "\xb7"
              }), (0, Iw.jsx)(Gu.e, {
                amount: null !== ow && void 0 !== ow ? ow : Kw
              })]
            })
          })
        })
      })
    }
    var yu = Uw(38981),
      Ru = Uw(1955),
      Ou = Uw(38305),
      cu = Uw(7162),
      Tu = Uw(38984),
      Ju = Uw(38987);

    function Vu(ww) {
      var Pw, Uw;
      let {
        view: Dw,
        claimingKeys: jw,
        hyperWaitingCount: pw,
        onClaim: ow,
        hidden: Kw = !1
      } = ww;
      const {
        t: tw
      } = (0, Lw.F)(), ew = (0, Fw.useRef)(null), Qw = (0, Fw.useRef)(null);
      (0, Ru.c)(Qw);
      const {
        config: hw,
        tier: Ew,
        xpIntoTier: Zw,
        xpForNextTier: gw,
        state: Ww
      } = Dw, nw = (0, uw.b)().userContext.getOwnedCosmeticPacks(), sw = (0, qu.u)(Dw), aw = (0, xu.j)(Ww.hasHyperRank, sw), Aw = (0, Fw.useRef)(!1);
      (0, Fw.useLayoutEffect)((() => {
        Dw.placeholder || (Aw.current = !1)
      }), [Dw.placeholder]);
      const lw = null !== (Pw = null === (Uw = Dw.claimable[0]) || void 0 === Uw ? void 0 : Uw.tier) && void 0 !== Pw ? Pw : Math.min(Ew + 1, hw.tierCount),
        {
          drawn: dw,
          allDrawn: Hw,
          show: qw,
          showAll: Mw
        } = (0, cu.h)(hw.tierCount, ru, Kw),
        mw = (0, Fw.useRef)(null);
      (0, Fw.useLayoutEffect)((() => {
        const ww = ew.current;
        if (!Aw.current) {
          var Pw;
          const Uw = ww.querySelector(`[data-tier="${lw}"]`).getBoundingClientRect(),
            Fw = ww.getBoundingClientRect(),
            Dw = !0 === (null === (Pw = (0, lF.k)()) || void 0 === Pw ? void 0 : Pw.blockPassTargetClearOfFinal) ? getComputedStyle(ww) : null,
            uw = null === Dw ? 0 : parseFloat(Dw.scrollPaddingRight),
            jw = null === Dw ? 0 : parseFloat(Dw.scrollPaddingBottom);
          ww.scrollLeft += Uw.left - Fw.left - .3 * (ww.clientWidth - uw), ww.scrollTop += Uw.top - Fw.top - .3 * (ww.clientHeight - jw), mw.current = {
            left: ww.scrollLeft,
            top: ww.scrollTop
          }
        }
        Hw || qw((0, cu.b)(ww, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [lw, Dw.placeholder]), (0, Fw.useLayoutEffect)((() => {
        if (Hw) return;
        const ww = ew.current;
        return (0, cu.d)(ww, (() => {
          qw((0, cu.b)(ww, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [Hw, qw]), (0, Ou.d)(ew, {
        onWheel: () => {
          Aw.current = !0
        }
      });
      const fw = gw > 0 ? Zw / gw : 1;
      return (0, Iw.jsxs)("div", {
        className: qP()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Ww.hasHyperRank
        }),
        style: Kw ? Tu.c : void 0,
        children: [(0, Iw.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Iw.jsxs)("div", {
            className: qP()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Ww.hasHyperRank || aw
            }),
            ref: Qw,
            children: [(0, Iw.jsx)(iu.c, {
              track: "hyper",
              name: tw("seasonPass:hyperTrack"),
              locked: !Ww.hasHyperRank
            }), (0, Iw.jsx)(xu.d, {
              waitingCount: pw,
              hasHyperRank: Ww.hasHyperRank,
              accruing: sw
            })]
          }), (0, Iw.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, Iw.jsx)(iu.c, {
              track: "free",
              name: tw("seasonPass:freeTrack")
            })
          })]
        }), (0, Iw.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: ew,
          onPointerDown: () => {
            Aw.current = !0
          },
          onScroll: ww => {
            const Pw = mw.current,
              {
                scrollLeft: Uw,
                scrollTop: Fw
              } = ww.currentTarget;
            Hw || (null === Pw || void 0 === Pw ? void 0 : Pw.left) === Uw && Pw.top === Fw || Mw()
          },
          children: (0, Iw.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [hw.tiers.map((ww => {
              const Pw = ww.tier,
                Uw = function(ww, Pw, Uw) {
                  if (ww <= Pw) return "reached";
                  return Uw && ww === Pw + 1 ? "earning" : "locked"
                }(Pw, Ew, sw),
                Fw = "earning" === Uw,
                uw = Pw === hw.tierCount,
                pw = (0, Ju.b)(Pw, Ew, hw.tierCount, sw, fw);
              return (0, Iw.jsx)(Iu, {
                tierRewards: ww,
                final: uw,
                drawTiles: uw || Pw >= dw.from && Pw <= dw.to,
                nodeState: Uw,
                roadFillLeft: pw.left,
                roadFillRight: pw.right,
                progress: Fw ? fw : 0,
                freeState: Dw.tileState({
                  tier: Pw,
                  track: "free"
                }),
                hyperState: Dw.tileState({
                  tier: Pw,
                  track: "hyper"
                }),
                freeClaiming: jw.has((0, qu.z)({
                  tier: Pw,
                  track: "free"
                })),
                hyperClaiming: jw.has((0, qu.z)({
                  tier: Pw,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, iF.h)(hw, {
                  tier: Pw,
                  track: "free"
                }, nw),
                hyperOwnedSuperGems: (0, iF.h)(hw, {
                  tier: Pw,
                  track: "hyper"
                }, nw),
                hasHyperRank: Ww.hasHyperRank,
                onClaim: ow
              }, Pw)
            })), !Dw.placeholder && (0, Iw.jsx)(Cu, {
              view: Dw
            })]
          })
        })]
      })
    }
    const ru = 2;
    const Iu = (0, Fw.memo)((function(ww) {
      let {
        tierRewards: Pw,
        final: Uw,
        drawTiles: Fw,
        nodeState: Dw,
        roadFillLeft: uw,
        roadFillRight: jw,
        progress: pw,
        freeState: ow,
        hyperState: Lw,
        freeClaiming: Kw,
        hyperClaiming: tw,
        freeOwnedSuperGems: ew,
        hyperOwnedSuperGems: Qw,
        hasHyperRank: hw,
        onClaim: Ew
      } = ww;
      const {
        tier: Zw
      } = Pw;
      return (0, Iw.jsxs)("div", {
        className: qP()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Uw
        }),
        "data-tier": Zw,
        children: [(0, Iw.jsx)(bu, {
          tier: Zw,
          track: "hyper",
          reward: Fw ? Pw.hyper : null,
          tileState: Lw,
          claiming: tw,
          ownedSuperGems: Qw,
          hyperMark: Nu(hw, Lw),
          final: Uw,
          onClaim: Ew
        }), (0, Iw.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Iw.jsx)(Xu, {
            side: "left",
            fill: uw
          }), (0, Iw.jsx)(Xu, {
            side: "right",
            fill: jw
          }), (0, Iw.jsx)(yu.e, {
            tier: Zw,
            state: Dw,
            progress: pw
          })]
        }), (0, Iw.jsx)(bu, {
          tier: Zw,
          track: "free",
          reward: Fw ? Pw.free : null,
          tileState: ow,
          claiming: Kw,
          ownedSuperGems: ew,
          hyperMark: null,
          final: Uw,
          onClaim: Ew
        })]
      })
    }));

    function Xu(ww) {
      let {
        side: Pw,
        fill: Uw
      } = ww;
      return (0, Iw.jsx)("span", {
        className: qP()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === Pw,
          SeasonPassTrackRoadRight: "right" === Pw,
          SeasonPassTrackRoadFilled: Uw >= 1
        }),
        children: Uw > 0 && Uw < 1 && (0, Iw.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": Uw
          }
        })
      })
    }

    function Nu(ww, Pw) {
      return ww ? null : "claimed" === Pw ? "bolt" : "padlock"
    }

    function bu(ww) {
      let {
        tier: Pw,
        track: Uw,
        reward: Fw,
        tileState: Dw,
        claiming: uw,
        ownedSuperGems: jw,
        hyperMark: pw,
        final: ow,
        onClaim: Kw
      } = ww;
      const {
        t: tw
      } = (0, Lw.F)();
      return Fw ? (0, Iw.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Uw}`,
        children: (0, Iw.jsx)(Su.h, {
          reward: Fw,
          tileState: Dw,
          track: Uw,
          size: "large",
          onClaim: () => {
            Kw({
              tier: Pw,
              track: Uw
            })
          },
          claiming: uw,
          hyperMark: pw,
          ownedSuperGems: jw,
          onPreview: () => {
            (0, ku.h)(Fw, {
              tier: Pw,
              track: Uw
            })
          },
          children: ow && (0, Iw.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: tw("seasonPass:finalReward")
          })
        })
      }) : (0, Iw.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Uw}`
      })
    }
    var wj = Uw(5315),
      Pj = Uw(38991),
      Uj = Uw(39009);

    function Fj(ww) {
      let {
        show: Pw
      } = ww;
      const {
        keys: Uw,
        shownKey: Fw
      } = (0, Tu.e)(Pw);
      return (0, Iw.jsx)(Iw.Fragment, {
        children: Uw.map((ww => (0, Iw.jsx)(Dj, {
          show: ww === Fw
        }, ww)))
      })
    }

    function Dj(ww) {
      let {
        show: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Lw.F)(), Dw = (0, kF.f)();
      (0, Fw.useEffect)((() => Pw ? ku.e : void 0), [Pw]);
      const [jw, pw] = (0, Hu.e)((ww => {
        (0, qw.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ww
        })
      })), {
        userContext: ow
      } = (0, uw.b)(), Kw = "loaded" === Dw.status ? Dw.view : "noSeason" === Dw.status ? null : (0, Mu.c)(ow.getPlayerRanks().includes("hyper"));
      return (0, Iw.jsxs)(Cw.b, {
        className: "SeasonPassScreen",
        style: Pw ? void 0 : Tu.c,
        bleed: !0,
        children: [null === Kw && "loading" === Dw.status && (0, Iw.jsx)(Ow.d, {}), null === Kw && "error" === Dw.status && (0, Iw.jsx)(uj, {}), "noSeason" === Dw.status && (0, Iw.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Iw.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, iF.d)(Uw)
          })
        }), null !== Kw && (0, Iw.jsx)(pj, {
          show: Pw,
          view: Kw,
          claimingKeys: "loaded" === Dw.status ? Dw.claimingKeys : jj,
          loadFailed: "error" === Dw.status,
          tab: jw,
          onTabChange: pw
        })]
      })
    }

    function uj() {
      const {
        t: ww
      } = (0, Lw.F)();
      return (0, Iw.jsx)(Uj.e, {
        message: ww("seasonPass:errorLoad"),
        onRetry: () => {
          kF.d.retry()
        }
      })
    }
    const jj = new Set;

    function pj(ww) {
      let {
        show: Pw,
        view: Uw,
        claimingKeys: Dw,
        loadFailed: uw,
        tab: jw,
        onTabChange: pw
      } = ww;
      const {
        t: ow
      } = (0, Lw.F)(), Kw = Uw.config.gifting, tw = null !== Kw && "gifting" === jw, ew = Uw.config.tiers.filter((ww => "needsHyper" === Uw.tileState({
        tier: ww.tier,
        track: "hyper"
      }))).length, Qw = Dw.size > 0, hw = (0, wj.y)(), Ew = (0, Fw.useRef)({
        view: Uw,
        itemsEnabled: hw
      });
      Ew.current = {
        view: Uw,
        itemsEnabled: hw
      };
      const Zw = (0, Fw.useCallback)((ww => {
          const {
            view: Pw,
            itemsEnabled: Uw
          } = Ew.current, Fw = (0, du.e)(Pw.config, ww);
          null !== Fw && (0, qu.v)(Fw, Pw, Uw) ? (0, ku.h)(Fw, ww) : function(ww) {
            kF.d.claim(ww).catch((ww => {
              console.error("Failed to claim season pass reward", ww)
            }))
          }(ww)
        }), []),
        {
          keys: gw,
          shownKey: Ww
        } = (0, Tu.e)(!tw && !uw);
      return (0, Iw.jsxs)("div", {
        className: qP()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: tw,
          SeasonPassScreenPlaceholder: Uw.placeholder
        }),
        children: [(0, Iw.jsx)(Yu, {
          view: Uw,
          claiming: Qw
        }), Pw && null !== Kw && (0, Iw.jsx)(MF.e, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: ow("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: ow("seasonPass:giftingTab")
          }],
          value: jw,
          ariaLabel: ow("seasonPass:title"),
          onChange: pw,
          swipeable: !0
        }), tw && (0, Iw.jsx)(Pj.c, {
          seasonId: Uw.state.seasonId,
          config: Kw,
          accruing: (0, qu.u)(Uw)
        }, Uw.state.seasonId), !tw && uw && (0, Iw.jsx)(uj, {}), gw.map((ww => {
          const uw = !Pw || ww !== Ww;
          return (0, Iw.jsxs)(Fw.Fragment, {
            children: [(0, Iw.jsx)(Vu, {
              view: Uw,
              claimingKeys: Dw,
              hyperWaitingCount: ew,
              onClaim: Zw,
              hidden: uw
            }), (0, Iw.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: uw ? Tu.c : void 0,
              children: [(0, Iw.jsx)(zu.b, {
                count: Uw.claimable.length,
                claiming: Qw
              }), (0, Iw.jsx)(xu.d, {
                waitingCount: ew,
                hasHyperRank: Uw.state.hasHyperRank,
                accruing: (0, qu.u)(Uw)
              })]
            })]
          }, ww)
        }))]
      })
    }
    var oj = Uw(38718),
      Lj = Uw(4667);

    function Kj() {
      return (0, Iw.jsx)(Lj.c, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var tj = Uw(4214),
      ej = Uw(39015),
      Qj = Uw(39018),
      hj = Uw(5910),
      Ej = Uw(39025),
      Zj = Uw(1416);
    const gj = (0, Fw.lazy)((() => Promise.all([Uw.e(152), Uw.e(262), Uw.e(256)]).then((() => Uw(42132))).then((ww => ({
      default: ww.CodeEditor
    })))));

    function Wj() {
      hw.b.openPage(gw.p.WORLD_CODE)
    }

    function nj() {
      null === hw.b.topDialog() ? hw.b.close() : hw.b.closePage(gw.p.WORLD_CODE)
    }
    const sj = (0, Fw.memo)((function(ww) {
        let {
          show: Pw
        } = ww;
        const {
          gameState: Uw
        } = (0, Qw.p)(["gameState"]);
        return "inGame" === Uw && (0, Iw.jsx)(Fw.Suspense, {
          fallback: null,
          children: (0, Iw.jsx)(gj, {
            show: Pw,
            onOpen: Wj,
            onClose: nj,
            isLobbyCode: !0
          })
        })
      })),
      aj = (0, YF.b)() ? (0, Fw.lazy)((() => Promise.all([Uw.e(271), Uw.e(315), Uw.e(269), Uw.e(321), Uw.e(358), Uw.e(356), Uw.e(355)]).then((() => Uw(44413))))) : null;
    let Aj = null;

    function lj() {
      return (0, YF.b)() ? Promise.all([Uw.e(271), Uw.e(315), Uw.e(269), Uw.e(321), Uw.e(358), Uw.e(356), Uw.e(355)]).then((() => Uw(44413))).then((ww => {
        Aj = ww.default
      })) : Promise.resolve()
    }
    const dj = (0, Fw.memo)((function() {
      var ww, Pw, Uw;
      const {
        t: jw
      } = (0, Lw.F)(), {
        gameState: pw,
        crosshairGameView: Kw,
        everythingMenuOverLoadingScreen: tw,
        worldPanelHud: ew
      } = (0, Qw.p)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), Zw = (0, hw.i)(), Ww = (0, Zj.c)(Zw), sw = (0, Ew.p)(Ww), aw = (0, Ew.k)(Ww), Aw = (0, Ew.f)(Zw), lw = "inGame" === pw, {
        userContext: dw
      } = (0, uw.b)(), Hw = (0, AP.usePurchasesAllowed)(), [Mw, mw] = (0, Fw.useState)(null), fw = (0, Fw.useRef)(null);
      (0, Fw.useEffect)((() => {
        sw === gw.p.CUSTOMISATION && (0, qw.reportAnalyticsClick)({
          id: "customise.open",
          value: (0, tj.h)()
        })
      }), [sw]), (0, Fw.useEffect)((() => {
        !Aw && Qw.d.get("everythingMenuOverLoadingScreen") && Qw.d.set({
          everythingMenuOverLoadingScreen: !1
        })
      }), [Aw]);
      const Bw = sw === gw.p.SHOP,
        zw = null !== (ww = Aj) && void 0 !== ww ? ww : aj,
        Yw = (0, Fw.useRef)(null),
        Sw = (0, Fw.useCallback)((() => null !== Yw.current && (0, XD.d)(Yw.current)), []);
      (0, Fw.useEffect)((() => hw.b.registerStepBack(Sw)), [Sw]);
      const iw = Aw && !Kw && null === (0, Ew.x)(Zw),
        kw = !(0, ow.isMobileApp)() && (0, hj.m)() && (0, sF.h)(dw.getPlayerRanks()) && !(dF.b && !lw && !0 === (null === (Pw = (0, lF.k)()) || void 0 === Pw || null === (Uw = Pw.ads) || void 0 === Uw ? void 0 : Uw.everyPage)),
        xw = kw && iw && sw !== gw.p.COSMETIC_SHOP && sw !== gw.p.WORLD_CODE;
      const Gw = !lw,
        Cw = iw && Gw;
      let Rw = Gw || sw === gw.A ? "1" : "0.85";
      null !== ew && (Rw = "0"), (0, Fw.useLayoutEffect)((() => {
        if (Cw) return Qw.d.set({
          menuCoversPage: !0
        }), () => {
          Qw.d.set({
            menuCoversPage: !1
          })
        }
      }), [Cw]), (0, Qj.d)("EverythingMenuShown", iw), (0, Qj.d)("EverythingMenuCoversPage", Cw);
      const Ow = (0, Fw.useRef)(null),
        Tw = iw && lw;
      (0, ej.f)(Ow, Tw && aw, ".PauseMenuLeave", "leave"), (0, ej.f)(Ow, Tw, ".EverythingMenuBody", "menu");
      const Jw = null !== sw && !Bw,
        [Vw, rw] = (0, Fw.useState)(null),
        [Xw, Nw] = (0, Fw.useState)(null),
        bw = (0, Fw.useMemo)((() => ({
          page: Vw,
          tabs: Xw,
          body: Yw
        })), [Vw, Xw]),
        [wP, PP] = (0, Fw.useState)(0),
        UP = wP > 0;
      (0, ej.f)(Ow, Tw && Jw, UP ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
      const FP = (0, Iw.jsx)("div", {
        className: qP()("EverythingMenuCloseButtonClickZone", {
          EverythingMenuCloseButtonInSlot: null !== Mw,
          EverythingMenuCloseButtonInBar: Jw
        }),
        onClick: function() {
          var ww;
          const Pw = lw || null === (ww = (0, lF.k)()) || void 0 === ww ? void 0 : ww.closeToHome;
          if (void 0 !== Pw) {
            if (sw === gw.p.SETTINGS) {
              hw.b.back();
              const ww = hw.b.stack();
              if (ww.length > 0 && !(0, Ew.k)(ww)) return
            }
            Pw()
          } else hw.b.back()
        },
        children: (0, Iw.jsx)(yw.l, {
          className: "EverythingMenuCloseButton",
          padBack: null === Mw
        })
      });
      return (0, Iw.jsx)(gF.d, {
        showing: Aw,
        globallyUniqueKey: SF.d,
        alwaysMountChildren: !0,
        keepsMovement: Bw,
        doGameplayStartStopOnShow: lw && sw !== gw.p.WORLD_CODE,
        children: (0, Iw.jsx)(nF.c, {
          className: qP()("EverythingMenuContainer", {
            EverythingMenuOverLoadingScreen: tw,
            EverythingMenuWorldTouchControl: "touchControls" === ew
          }),
          show: iw,
          children: (0, Iw.jsx)(WF.e, {
            close: () => {
              hw.b.back()
            },
            escDoesExit: sw !== gw.p.WORLD_CODE,
            togglePointerLock: !1,
            closeClassnameList: null !== Mw ? AF.d : void 0,
            closeOnPressBackground: AF.h,
            children: (0, Iw.jsxs)("div", {
              className: qP()("EverythingMenu", {
                EverythingMenuWithBar: Jw && !UP,
                EverythingMenuWithAd: xw
              }),
              ref: Ow,
              style: {
                "--everythingMenuBodyBackgroundOpacity": Rw
              },
              children: [(null !== sw && !Jw || aw && !lw) && null === Mw && FP, null !== sw && null !== Mw && (0, Dw.createPortal)(FP, Mw), (0, Iw.jsx)("div", {
                ref: Yw,
                className: "EverythingMenuBody",
                "data-pad-initial-area": !0,
                children: (0, Iw.jsx)(vw.k.Provider, {
                  value: bw,
                  children: (0, Iw.jsxs)(vw.c.Provider, {
                    value: PP,
                    children: [Zw.some((ww => "pause" === ww.kind)) && (0, Iw.jsx)(gD, {
                      show: aw
                    }), (0, Iw.jsx)(EF, {
                      show: sw === gw.p.SETTINGS
                    }), (0, Iw.jsx)(ZF.d, {
                      show: sw === gw.p.CUSTOMISATION
                    }), (0, Iw.jsx)(oj.b.Provider, {
                      value: mw,
                      children: (0, Iw.jsx)(Fw.Suspense, {
                        fallback: null,
                        children: (0, Iw.jsx)(aF.e, {
                          show: Bw
                        })
                      })
                    }), (0, Iw.jsx)(BF, {
                      show: sw === gw.p.LOBBY_LEADERBOARD
                    }), Hw && (0, Iw.jsx)(ID, {
                      show: sw === gw.p.COSMETIC_SHOP
                    }), !Hw && (0, Iw.jsx)(CD.e, {
                      show: sw === gw.p.COSMETIC_SHOP
                    }), (0, Iw.jsx)(Au, {
                      show: sw === gw.p.SOCIAL
                    }), (0, Iw.jsx)(Fj, {
                      show: sw === gw.p.SEASON_PASS
                    }), (0, Iw.jsx)(sj, {
                      show: sw === gw.p.WORLD_CODE
                    }), zw && sw === gw.A && (0, Iw.jsx)(Fw.Suspense, {
                      fallback: null,
                      children: (0, Iw.jsx)(zw, {})
                    })]
                  })
                })
              }), Jw && (0, Iw.jsxs)("div", {
                className: qP()("EverythingMenuBar", {
                  EverythingMenuBarCornerOnly: UP
                }),
                "data-taps-while-playing": "touchControls" === ew ? "" : void 0,
                children: [(0, Iw.jsxs)("div", {
                  className: "EverythingMenuBarStart",
                  children: [!UP && (0, Iw.jsx)(xF.d, {
                    place: "bar"
                  }), (0, Iw.jsx)("div", {
                    className: "EverythingMenuBarPage",
                    ref: rw
                  })]
                }), (0, Iw.jsx)("div", {
                  className: "EverythingMenuBarTabs",
                  ref: Nw
                }), (0, Iw.jsxs)("div", {
                  className: "EverythingMenuBarControls",
                  children: [!lw && (0, nw.isDiscordClient)() && (0, Iw.jsx)(yw.P, {
                    className: "EverythingMenuDiscordExit",
                    onClick: () => {
                      (0, OP.n)()
                    },
                    children: jw("settingsMenu:exitGame")
                  }), Hw && (0, Iw.jsx)(Kj, {}), null === Mw && FP]
                })]
              }), (0, Iw.jsx)(Fw.Suspense, {
                fallback: null,
                children: (0, Iw.jsx)(Ej.d, {})
              }), kw && (0, Iw.jsx)(nF.c, {
                ref: fw,
                className: qP()("EverythingMenuBannerDiv", {
                  EverythingMenuBannerDivShop: Bw
                }),
                show: xw,
                "data-pad-hint-bar-avoid": !0,
                "data-pad-no-step-in": !0,
                children: (0, Iw.jsx)(ND.d, {
                  info: {
                    adId: 2,
                    adType: "leaderboard",
                    adAlias: "banner_shop"
                  },
                  sizeInfo: {
                    parentRef: fw
                  },
                  showing: xw,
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
  38768: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => hw,
      f: () => Kw,
      h: () => tw,
      l: () => Lw,
      m: () => Ew,
      o: () => Qw,
      q: () => ew,
      u: () => Zw
    });
    var Fw = Uw(785),
      Dw = Uw(824),
      uw = Uw(3313),
      jw = Uw(38773),
      pw = Uw(6376);
    const ow = 420,
      Lw = 200,
      Kw = .146,
      tw = 16;

    function ew(ww, Pw) {
      const Uw = (ww - 2 * tw) / pw.b,
        Fw = Math.floor(Math.min(Pw, ow, Uw));
      return Fw >= Lw ? Fw : 0
    }

    function Qw(ww, Pw) {
      const Uw = ww.slice(-Fw.b.length),
        Dw = new Uint32Array(Fw.b.length);
      for (let jw = 0; jw < Fw.b.length; jw++) {
        var uw;
        const ww = null !== (uw = Uw[jw]) && void 0 !== uw ? uw : null,
          Fw = null === ww ? void 0 : Pw(ww.name);
        void 0 !== Fw && (Dw[jw] = Fw | gw(ww) << 16)
      }
      return Dw
    }
    const hw = 15;

    function Ew(ww) {
      return ww.some((ww => ww >>> 16 > 0))
    }

    function Zw(ww) {
      return Dw.o.some((Pw => {
        var Uw, Fw;
        const Dw = ww[Pw],
          pw = void 0 === Dw || null === (Uw = (0, uw.n)(Pw, Dw)) || void 0 === Uw ? void 0 : Uw.attachments;
        return null !== (Fw = null === pw || void 0 === pw ? void 0 : pw.some((ww => {
          var Pw;
          return void 0 !== ww.animation || void 0 !== (0, jw.c)(null !== (Pw = ww.texture) && void 0 !== Pw ? Pw : ww.modelGlb)
        }))) && void 0 !== Fw && Fw
      }))
    }

    function gw(ww) {
      var Pw, Uw;
      const Fw = null === ww || void 0 === ww || null === (Pw = ww.attributes) || void 0 === Pw || null === (Uw = Pw.customAttributes) || void 0 === Uw ? void 0 : Uw.enchantmentTier,
        Dw = "string" === typeof Fw ? /^Tier ([1-5])$/.exec(Fw) : null;
      return null === Dw ? 0 : Number(Dw[1])
    }
  },
  12047: (ww, Pw, Uw) => {
    function Fw(ww) {
      return !(!ww.lobbyLeaderboardInfo && !ww.lobbyManage)
    }
    Uw.d(Pw, {
      b: () => Fw
    })
  },
  38777: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw
    });
    var Fw = Uw(810),
      Dw = Uw(2683),
      uw = Uw(4325),
      jw = Uw(4282);

    function pw() {
      const {
        requestedGameNameWithVariation: ww,
        gameNameWithVariation: Pw,
        lobbyName: Uw
      } = (0, Dw.i)("connectedGame"), pw = (0, jw.b)(ww, Uw, !1), ow = (0, uw.n)("customVariationTitle") || (0, Fw.q)(Pw || ww || "");
      return null !== pw && ow ? `${pw} ${ow}` : pw
    }
  },
  39018: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(76);

    function Dw(ww, Pw) {
      (0, Fw.useLayoutEffect)((() => {
        if (!Pw) return;
        const Uw = document.documentElement.classList;
        return Uw.add(ww), () => {
          Uw.remove(ww)
        }
      }), [ww, Pw])
    }
  },
  38773: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(166);
    const Dw = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function uw(ww) {
      return (0, Fw.e)(Dw, ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);